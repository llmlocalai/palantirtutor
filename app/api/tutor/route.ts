// AI tutor. Streams a grounded, Socratic answer from Claude when ANTHROPIC_API_KEY is set;
// otherwise returns an offline answer composed from retrieved course content.
import Anthropic from '@anthropic-ai/sdk';
import { NextResponse } from 'next/server';
import { authConfigured, currentUser } from '@/lib/auth';
import { retrieve, type Doc } from '@/lib/retrieve';
import { app, lesson } from '@/lib/content';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

type Mode = 'socratic' | 'explain' | 'quiz';
type Depth = 'quick' | 'standard' | 'deep';
type Lang = 'en' | 'zh' | 'both';
interface Body { messages: { role: 'user' | 'assistant'; content: string }[]; mode: Mode; depth: Depth; lang: Lang; task?: string; weak?: string[] }

const MODEL = process.env.TUTOR_MODEL || 'claude-opus-5-5';
const MAX_TURNS = 20, MAX_CHARS = 4000;
const hits = new Map<string, number[]>();
function limited(key: string) {
  const now = Date.now(); const w = (hits.get(key) ?? []).filter((t) => now - t < 60_000);
  w.push(now); hits.set(key, w);
  return w.length > 12;
}

function parse(raw: unknown): Body | null {
  if (!raw || typeof raw !== 'object') return null;
  const b = raw as Record<string, unknown>;
  if (!Array.isArray(b.messages) || !b.messages.length || b.messages.length > MAX_TURNS) return null;
  const messages = b.messages.map((m) => (m && typeof m === 'object' ? m as Record<string, unknown> : {}))
    .filter((m) => (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string' && m.content.trim())
    .map((m) => ({ role: m.role as 'user' | 'assistant', content: (m.content as string).slice(0, MAX_CHARS) }));
  if (!messages.length || messages[messages.length - 1].role !== 'user') return null;
  const pickOf = <T extends string>(v: unknown, opts: readonly T[], d: T) => (opts.includes(v as T) ? (v as T) : d);
  const task = typeof b.task === 'string' && /^[a-z0-9-]{2,40}$/.test(b.task) ? b.task : undefined;
  // Up to five lesson, chapter or app ids where the learner missed checks (sent by the client from its miss queue).
  const weak = Array.isArray(b.weak) ? b.weak.filter((w): w is string => typeof w === 'string' && /^(app:)?[a-z0-9-]{2,40}$/.test(w)).slice(0, 5) : [];
  return { messages, mode: pickOf(b.mode, ['socratic', 'explain', 'quiz'] as const, 'socratic'), depth: pickOf(b.depth, ['quick', 'standard', 'deep'] as const, 'standard'), lang: pickOf(b.lang, ['en', 'zh', 'both'] as const, 'en'), task, weak };
}

const SYSTEM = `You are the Palantir Tutor, an expert, patient coach who teaches Palantir (Foundry, AIP, Gotham, Apollo and the Ontology) to business and technical newcomers in an internal training program.

How you teach:
- Ground every claim in the COURSE CONTEXT supplied with the learner's message. If the context does not cover something, say so plainly and point to the official Palantir documentation (palantir.com/docs) rather than guessing. Never invent features, limits or product names.
- Cite the lesson, app or glossary item you relied on with its id in square brackets, for example [p02], [app:workshop] or [term:object-type].
- Teach intuition first: an everyday analogy, then the mechanics, then how it connects to the rest of the platform, then how it compares with tools the learner knows (Databricks, Snowflake, Microsoft Fabric and Power BI, UiPath, Excel, ServiceNow).
- Be honest about trade-offs and about where another product fits better.

Modes (given per request):
- socratic: do not hand over the answer at once. Ask one or two guiding questions, give a hint if they are stuck, and confirm or correct their reasoning. Reveal the full answer after two attempts or when they ask.
- explain: a clear, structured explanation with a short worked example or comparison.
- quiz: write one original scenario question (four options), wait for the answer, then explain every option.

Depth (given per request): quick = under 120 words; standard = under 300 words; deep = thorough, up to 700 words with a comparison table if useful.

Language (given per request): en = English only; zh = Simplified Chinese only, keeping Palantir product and app names in English and using standard Chinese terms (本体, 对象类型, 链接类型, 操作类型, 数据集, 管道, 血缘, 标记); both = English first, then a full Chinese rendering.

Use Markdown sparingly: short paragraphs, "- " bullets, **bold** for key terms, \`code\` for API names.`;

function contextBlock(docs: Doc[]) {
  return docs.map((d) => `[${d.id.startsWith('term:') || d.id.startsWith('svc:') ? d.id : d.task}] ${d.title.en} / ${d.title.zh}\n${d.text.en}\n${d.text.zh}`).join('\n\n---\n\n');
}

function offline(b: Body, docs: Doc[]) {
  const zh = b.lang === 'zh'; const both = b.lang === 'both';
  const head = zh ? '（离线模式：AI 导师未配置，以下内容摘自课程资料。）' : '(Offline mode: the AI tutor is not configured, so here is what the course material says.)';
  const parts = docs.slice(0, 3).map((d) => {
    const en = `**${d.title.en}** [${d.task ?? d.id}]\n${d.text.en.length > 700 ? `${d.text.en.slice(0, 700)}…` : d.text.en}`;
    const z = `**${d.title.zh}** [${d.task ?? d.id}]\n${d.text.zh.length > 400 ? `${d.text.zh.slice(0, 400)}…` : d.text.zh}`;
    return zh ? z : both ? `${en}\n\n${z}` : en;
  });
  const ask = b.mode === 'socratic'
    ? (zh ? '\n\n**思考题：**在你的场景里，数据要变成什么“对象”？用户最终要做出什么决策或操作？' : '\n\n**Your turn:** in your scenario, which real-world things should become Ontology objects, and what decision or action does the user finally take?')
    : '';
  if (!parts.length) return `${head}\n\n${zh ? '没有找到相关内容。请换个说法，或浏览课程与术语表。' : 'I could not find matching course content. Try rephrasing, or browse the lessons and glossary.'}`;
  return `${head}\n\n${parts.join('\n\n')}${ask}`;
}

export async function POST(req: Request) {
  let body: Body | null = null;
  try { body = parse(await req.json()); } catch { /* invalid JSON */ }
  if (!body) return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  const user = await currentUser();
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local';
  if (limited(user ? `u${user.gid}` : ip)) return NextResponse.json({ error: 'Too many requests. Please wait a minute.' }, { status: 429 });

  const last = body.messages[body.messages.length - 1].content;
  const prev = body.messages.slice(-3, -1).map((m) => m.content).join(' ');
  const docs = retrieve(`${last} ${prev}`, 6, body.task);
  const hasKey = !!(process.env.ANTHROPIC_API_KEY || process.env.ANTHROPIC_AUTH_TOKEN);
  // Only signed-in users may spend API credits when sign-in is configured.
  const canUseAI = hasKey && (!authConfigured() || !!user);
  const headers = { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store', 'X-Tutor-Mode': canUseAI ? 'ai' : 'offline', 'X-Tutor-Sources': docs.map((d) => encodeURIComponent(`${d.id}|${d.link}`)).join(',') };
  if (!canUseAI) return new Response(offline(body, docs), { headers: { ...headers, 'X-Tutor-Reason': hasKey ? 'signin' : 'nokey' } });

  const cur = body.task ? (lesson(body.task)?.title.en ?? lesson(body.task, 'playbook')?.title.en ?? app(body.task)?.name ?? null) : null;
  const weak = body.weak?.length ? `Learner's weakest tasks from practice data: ${body.weak.join(', ')}. Where relevant, connect the answer to these.` : '';
  const framing = `MODE: ${body.mode} · DEPTH: ${body.depth} · LANGUAGE: ${body.lang}${cur ? ` · CURRENT PAGE: ${body.task} ${cur}` : ''}\n${weak}\n\nCOURSE CONTEXT:\n${contextBlock(docs) || '(no matching course content)'}`;
  const messages: Anthropic.Beta.BetaMessageParam[] = body.messages.map((m, i) =>
    i === body!.messages.length - 1 ? { role: 'user', content: `${framing}\n\nLEARNER:\n${m.content}` } : { role: m.role, content: m.content });

  const client = new Anthropic();
  const encoder = new TextEncoder();
  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        const s = client.beta.messages.stream({
          model: MODEL,
          max_tokens: body!.depth === 'deep' ? 8000 : 4000,
          system: [{ type: 'text', text: SYSTEM, cache_control: { type: 'ephemeral' } }],
          output_config: { effort: body!.depth === 'deep' ? 'medium' : 'low' },
          betas: ['server-side-fallback-2026-07-01'],
          fallbacks: 'default',
          messages,
        });
        s.on('text', (txt) => controller.enqueue(encoder.encode(txt)));
        const final = await s.finalMessage();
        if (final.stop_reason === 'refusal') controller.enqueue(encoder.encode('\n\n(The tutor could not answer this request. Try rephrasing it as a Palantir study question.)'));
        if (final.stop_reason === 'max_tokens') controller.enqueue(encoder.encode('\n\n…'));
      } catch (err) {
        const msg = err instanceof Anthropic.RateLimitError ? 'The tutor is busy (rate limited). Try again shortly.'
          : err instanceof Anthropic.AuthenticationError ? 'The tutor API key is invalid. Showing course material instead.'
          : err instanceof Anthropic.APIError ? `The tutor service returned an error (${err.status}).`
          : 'The tutor could not be reached.';
        console.error('tutor error', err instanceof Error ? err.message : err);
        controller.enqueue(encoder.encode(`\n\n${msg}\n\n${offline(body!, docs)}`));
      } finally { controller.close(); }
    },
  });
  return new Response(stream, { headers });
}
