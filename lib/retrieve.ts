// Server-only keyword retrieval over 101 lessons, app pages, use cases and the glossary. Used to ground the AI tutor
// and as the offline fallback when no Anthropic credentials are configured.
import { apps, glossary, lessons, useCases } from './content';
import type { Bi } from './types';

export interface Doc { id: string; kind: 'section' | 'keypoint' | 'trap' | 'term' | 'app' | 'usecase'; task?: string; title: Bi; text: Bi; link: string }
let docs: Doc[] | null = null;
let df: Map<string, number> | null = null;

const STOP = new Set('the a an and or of to in on for with is are be by as at it this that which what how why when use using from your you can does do i me my vs versus between'.split(' '));
export function tokens(s: string): string[] {
  const out: string[] = [];
  const lower = s.toLowerCase();
  for (const w of lower.match(/[a-z0-9][a-z0-9.+-]*/g) ?? []) if (w.length > 1 && !STOP.has(w)) out.push(w);
  const han = lower.match(/[一-鿿]+/g) ?? [];
  for (const run of han) for (let i = 0; i < run.length - 1; i++) out.push(run.slice(i, i + 2));
  return out;
}

function build() {
  if (docs) return docs;
  const d: Doc[] = [];
  // 101 lessons and Builder's Playbook chapters share one shape; only the route differs.
  for (const [l, base] of [...lessons().map((x) => [x, '101'] as const), ...lessons('playbook').map((x) => [x, 'playbook'] as const)]) {
    for (const s of l.sections) d.push({ id: `${l.id}#${s.id}`, kind: 'section', task: l.id, title: s.heading, text: s.body, link: `/${base}/${l.id}/#${s.id}` });
    l.keyPoints.forEach((k, i) => d.push({ id: `${l.id}#kp${i}`, kind: 'keypoint', task: l.id, title: { en: `Key point · ${l.title.en}`, zh: `要点 · ${l.title.zh}` }, text: k, link: `/${base}/${l.id}/?tab=compare` }));
    l.traps.forEach((k, i) => d.push({ id: `${l.id}#trap${i}`, kind: 'trap', task: l.id, title: { en: `Common confusion · ${l.title.en}`, zh: `常见困惑 · ${l.title.zh}` }, text: k, link: `/${base}/${l.id}/?tab=compare` }));
  }
  for (const a of apps()) {
    const j = (f: (x: { en: string; zh: string }) => string) => [a.tagline, a.analogy, a.what, a.how, a.useWhen, a.notWhen, a.equivalents?.databricks].filter(Boolean).map((x) => f(x!)).join(' ');
    d.push({ id: `app:${a.id}`, kind: 'app', task: a.id, title: { en: a.name, zh: a.zh || a.name }, text: { en: j((x) => x.en), zh: j((x) => x.zh) }, link: `/apps/${a.id}/` });
  }
  for (const u of useCases()) d.push({ id: `uc:${u.id}`, kind: 'usecase', title: u.title, text: { en: `${u.summary.en} ${u.problem.en}`, zh: `${u.summary.zh} ${u.problem.zh}` }, link: `/usecases/${u.id}/` });
  for (const t of glossary()) d.push({ id: `term:${t.id}`, kind: 'term', title: t.term, text: t.def, link: `/glossary/?q=${encodeURIComponent(t.term.en)}` });
  df = new Map();
  for (const x of d) for (const t of new Set(tokens(`${x.title.en} ${x.title.zh} ${x.text.en} ${x.text.zh}`))) df.set(t, (df.get(t) ?? 0) + 1);
  docs = d;
  return d;
}

export function retrieve(query: string, k = 5, task?: string): Doc[] {
  const d = build(); const q = [...new Set(tokens(query))];
  if (!q.length) return task ? d.filter((x) => x.task === task).slice(0, k) : [];
  const N = d.length;
  const scored = d.map((x) => {
    const title = tokens(`${x.title.en} ${x.title.zh}`); const body = tokens(`${x.text.en} ${x.text.zh}`);
    let s = 0;
    for (const t of q) {
      const idf = Math.log(1 + N / (1 + (df!.get(t) ?? 0)));
      const tf = body.filter((b) => b === t).length;
      if (tf) s += idf * (1 + Math.log(tf));
      if (title.includes(t)) s += idf * 1.5;
    }
    if (task && x.task === task) s *= 1.4;
    return { x, s };
  });
  return scored.filter((a) => a.s > 0).sort((a, b) => b.s - a.s).slice(0, k).map((a) => a.x);
}
