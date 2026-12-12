'use client';
// Chat UI for the AI tutor: Socratic / explain / quiz modes, adjustable depth, weak-area context.
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { T, pick, useLang } from '@/lib/i18n';
import { track } from '@/lib/events';
import { useGame } from '@/lib/store';
import { Rich } from './ui';

type Msg = { role: 'user' | 'assistant'; content: string; sources?: { id: string; link: string }[]; offline?: string };
type Mode = 'socratic' | 'explain' | 'quiz';
type Depth = 'quick' | 'standard' | 'deep';
const STORE = 'pt-tutor-chat';
const MODES: { id: Mode; icon: string; label: { en: string; zh: string } }[] = [
  { id: 'socratic', icon: '🧭', label: { en: 'Socratic', zh: '苏格拉底式' } },
  { id: 'explain', icon: '📖', label: { en: 'Explain', zh: '讲解' } },
  { id: 'quiz', icon: '❓', label: { en: 'Quiz me', zh: '考考我' } },
];
const DEPTHS: { id: Depth; label: { en: string; zh: string } }[] = [
  { id: 'quick', label: { en: 'Quick', zh: '简要' } }, { id: 'standard', label: { en: 'Standard', zh: '标准' } }, { id: 'deep', label: { en: 'Deep dive', zh: '深入' } },
];
const STARTERS = [
  { en: 'Explain the Ontology to me like I run a warehouse. Why is it more than a data model?', zh: '假设我管理一个仓库，请向我解释本体。为什么它不只是一个数据模型？' },
  { en: 'When should I use Pipeline Builder instead of Code Repositories?', zh: '什么时候应该用 Pipeline Builder，而不是 Code Repositories？' },
  { en: 'Contour, Quiver or Insight: which one should an analyst open first, and why?', zh: 'Contour、Quiver 还是 Insight：分析师应该先打开哪个？为什么？' },
  { en: 'We already have Databricks. What would Palantir add, and what would overlap?', zh: '我们已经有 Databricks 了。Palantir 能额外带来什么？哪些会重叠？' },
];

export default function TutorClient({ topics }: { topics: { id: string; label: { en: string; zh: string } }[] }) {
  const lang = useLang(); const L = lang === 'zh' ? 'zh' : 'en';
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState(''); const [busy, setBusy] = useState(false);
  const [mode, setMode] = useState<Mode>('socratic'); const [depth, setDepth] = useState<Depth>('standard');
  const [task, setTask] = useState('');
  const endRef = useRef<HTMLDivElement>(null);
  // Weak areas: the lessons, chapters and apps behind the checks still in the miss queue, most recent first.
  const misses = useGame((s) => s.misses);
  const weak = [...new Set(Object.entries(misses ?? {}).sort((a, b) => b[1] - a[1]).map(([k]) => k.split('#')[0]))].slice(0, 5);

  useEffect(() => {
    try { const saved = sessionStorage.getItem(STORE); if (saved) setMsgs(JSON.parse(saved)); } catch { /* ignore */ }
    const p = new URL(location.href).searchParams; const t = p.get('task'); const q = p.get('q');
    if (t && /^[a-z0-9-]{2,40}$/.test(t)) setTask(t);
    if (q) setInput(q.slice(0, 1500));
  }, []);
  useEffect(() => { try { sessionStorage.setItem(STORE, JSON.stringify(msgs.slice(-30))); } catch { /* ignore */ } endRef.current?.scrollIntoView({ block: 'end', behavior: 'smooth' }); }, [msgs]);

  async function send(text: string) {
    const content = text.trim(); if (!content || busy) return;
    const next: Msg[] = [...msgs, { role: 'user', content }];
    setMsgs([...next, { role: 'assistant', content: '' }]); setInput(''); setBusy(true);
    track('tutor', task || undefined, { mode, depth });
    try {
      const r = await fetch('/api/tutor/', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ messages: next.slice(-12).map(({ role, content: c }) => ({ role, content: c })), mode, depth, lang, task: task || undefined, weak }) });
      if (!r.ok || !r.body) { const e = await r.json().catch(() => ({ error: `HTTP ${r.status}` })); throw new Error(e.error || `HTTP ${r.status}`); }
      const sources = (r.headers.get('X-Tutor-Sources') || '').split(',').filter(Boolean).map((s) => { const [id, link] = decodeURIComponent(s).split('|'); return { id, link }; });
      const offline = r.headers.get('X-Tutor-Mode') === 'offline' ? r.headers.get('X-Tutor-Reason') || 'nokey' : undefined;
      const reader = r.body.getReader(); const dec = new TextDecoder(); let acc = '';
      for (;;) { const { done, value } = await reader.read(); if (done) break; acc += dec.decode(value, { stream: true }); setMsgs([...next, { role: 'assistant', content: acc, sources, offline }]); }
    } catch (e) {
      setMsgs([...next, { role: 'assistant', content: `⚠️ ${L === 'zh' ? '导师暂时无法回答：' : 'The tutor could not answer: '}${e instanceof Error ? e.message : 'Request failed'}` }]);
    } finally { setBusy(false); }
  }

  return (
    <div className="grid" style={{ gridTemplateColumns: 'minmax(0,1fr) minmax(240px,300px)', gap: 16, alignItems: 'start' }}>
      <div className="card col" style={{ gap: 14, minHeight: '65vh' }}>
        <div className="chat" style={{ flex: 1 }} aria-live="polite">
          {!msgs.length && (
            <div className="col" style={{ gap: 10 }}>
              <p className="muted"><T v={{ en: 'Ask anything about Palantir: the Ontology, any app, AIP, or how it compares with Databricks, UiPath and others. In Socratic mode I guide you with questions instead of telling you straight away.', zh: '可以就 Palantir 提出任何问题：本体、任意应用、AIP，或与 Databricks、UiPath 等的对比。在苏格拉底模式下，我会用提问引导你，而不是直接给出答案。' }} /></p>
              <div className="grid g2">{STARTERS.map((s, i) => <button key={i} className="tile small" onClick={() => send(pick(s, L))}><T v={s} /></button>)}</div>
            </div>
          )}
          {msgs.map((m, i) => (
            <div key={i} className={`msg ${m.role === 'user' ? 'user' : 'bot'}`} style={{ whiteSpace: m.role === 'user' ? 'pre-wrap' : 'normal' }}>
              {m.role === 'user' ? m.content : m.content ? <Rich text={m.content} /> : <span className="muted">…</span>}
              {m.offline && <div className="tiny warn" style={{ marginTop: 6 }}><T v={m.offline === 'signin' ? { en: 'Sign in with GitHub to use the AI tutor; showing course material instead.', zh: '登录 GitHub 后可使用 AI 导师；当前显示课程资料。' } : { en: 'AI tutor not configured on this deployment (no API key); showing course material instead.', zh: '此部署未配置 AI 导师（无 API 密钥）；当前显示课程资料。' }} /></div>}
              {!!m.sources?.length && <div className="row tiny" style={{ marginTop: 8 }}>{m.sources.slice(0, 5).map((s) => <Link key={s.id} className="chip" href={s.link}>{s.id}</Link>)}</div>}
            </div>
          ))}
          <div ref={endRef} />
        </div>
        <form className="row" onSubmit={(e) => { e.preventDefault(); send(input); }} style={{ alignItems: 'flex-end' }}>
          <textarea value={input} onChange={(e) => setInput(e.target.value)} rows={2} maxLength={3000} placeholder={L === 'zh' ? '输入你的问题，或粘贴一道题…' : 'Type a question, or paste a scenario…'} aria-label="Message"
            onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(input); } }} style={{ flex: 1, minWidth: 200, resize: 'vertical' }} />
          <button className="btn primary" disabled={busy || !input.trim()}>{busy ? '…' : '➤'}</button>
        </form>
      </div>
      <aside className="stack">
        <div className="card col" style={{ gap: 10 }}>
          <b className="small"><T v={{ en: 'Teaching style', zh: '教学方式' }} /></b>
          <div className="row">{MODES.map((m) => <button key={m.id} className={`chip ${mode === m.id ? 'on' : ''}`} onClick={() => setMode(m.id)}>{m.icon} <T v={m.label} /></button>)}</div>
          <b className="small"><T v={{ en: 'Depth', zh: '深度' }} /></b>
          <div className="row">{DEPTHS.map((d) => <button key={d.id} className={`chip ${depth === d.id ? 'on' : ''}`} onClick={() => setDepth(d.id)}><T v={d.label} /></button>)}</div>
          <b className="small"><T v={{ en: 'Focus on', zh: '聚焦主题' }} /></b>
          <select value={task} onChange={(e) => setTask(e.target.value)} aria-label="Focus topic">
            <option value="">{L === 'zh' ? '任意' : 'Any'}</option>
            {topics.map((t) => <option key={t.id} value={t.id}>{pick(t.label, lang).slice(0, 70)}</option>)}
          </select>
          {msgs.length > 0 && <button className="btn sm ghost" onClick={() => setMsgs([])}>🧹 <T v={{ en: 'New conversation', zh: '新对话' }} /></button>}
        </div>
        <p className="tiny dim"><T v={{ en: 'Answers are grounded in this course’s lessons and cite them. AI can make mistakes: check important details in the Palantir documentation.', zh: '回答基于本课程内容并标注出处。AI 可能出错：重要细节请在 Palantir 文档中核实。' }} /></p>
      </aside>
    </div>
  );
}
