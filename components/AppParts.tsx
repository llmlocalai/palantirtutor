'use client';
// Building blocks of an app chapter: build-stack strip, memory card, before/after, illustrated walkthrough,
// works-with chains, pick-this-or-that table and the production checklist.
import Link from 'next/link';
import { useState } from 'react';
import type { App, Shot } from '@/lib/types';
import { LAYERS } from '@/lib/layers';
import { useGame } from '@/lib/store';
import { useHydrated } from '@/lib/useHydrated';
import { T, useLang, pick } from '@/lib/i18n';
import { shot } from '@/lib/media';
import { BiRich } from './ui';

export function LayerStrip({ layer }: { layer?: string }) {
  if (!layer) return null;
  return (
    <nav className="stack-strip" aria-label="Build stack">
      {LAYERS.map((l) => (
        <Link key={l.id} href={`/cheatsheet/#${l.id}`} className={`stack-step ${l.id === layer ? 'on' : ''}`} title={l.job.en}>
          <span aria-hidden>{l.icon}</span> <T v={l.name} />
        </Link>
      ))}
    </nav>
  );
}

export function MemoryCard({ a }: { a: App }) {
  if (!a.hook && !a.remember?.length) return null;
  return (
    <div className="card memory">
      <div className="eyebrow">🧠 <T v={{ en: 'Remember it in 10 seconds', zh: '10 秒记住它' }} /></div>
      {a.hook && <div className="hook"><T v={a.hook} /></div>}
      {a.remember && <ol className="remember">{a.remember.map((r, i) => <li key={i}><T v={r} /></li>)}</ol>}
    </div>
  );
}

export function BeforeAfter({ a }: { a: App }) {
  if (!a.problem) return null;
  return (
    <section id="problem" className="grid g2 before-after">
      <div className="card ba before"><div className="eyebrow">😩 <T v={{ en: 'Without it', zh: '没有它的时候' }} /></div><BiRich v={a.problem.before} /></div>
      <div className="card ba after"><div className="eyebrow">🙌 <T v={{ en: 'With it', zh: '有了它之后' }} /></div><BiRich v={a.problem.after} /></div>
    </section>
  );
}

export function Walkthrough({ a, onZoom }: { a: App; onZoom: (src: string) => void }) {
  const lang = useLang();
  if (!a.walkthrough?.length) return null;
  const byId = new Map<string, Shot>((a.images ?? []).map((s) => [s.src, s]));
  return (
    <section id="walkthrough" className="card pad-lg">
      <h2>🛠️ <T v={{ en: 'How you use it, step by step', zh: '一步一步怎么用' }} /></h2>
      <ol className="steps">
        {a.walkthrough.map((w, i) => {
          const im = w.image ? byId.get(w.image) : undefined;
          return (
            <li key={i} className={`wstep ${im ? 'has-img' : ''}`}>
              <div className="wtext">
                <h3><span className="wnum">{i + 1}</span><T v={w.title} /></h3>
                <BiRich v={w.body} />
                {w.tip && <div className="callout tiny">💡 <T v={w.tip} /></div>}
              </div>
              {im && (
                <figure className="shot wimg">
                  <button className="shot-btn" onClick={() => onZoom(im.src)} aria-label="Enlarge screenshot"><img src={shot(im.src)} alt={pick(im.caption, lang)} loading="lazy" /></button>
                  <figcaption className="tiny muted"><T v={im.caption} /></figcaption>
                </figure>
              )}
            </li>
          );
        })}
      </ol>
      <p className="tiny dim"><T v={{ en: 'Screenshots from the public Palantir documentation. Click to enlarge.', zh: '截图来自 Palantir 公开文档，点击可放大。' }} /></p>
    </section>
  );
}

// Images not tied to a walkthrough step (older content) still show, as a small gallery.
export function LooseShots({ a, onZoom }: { a: App; onZoom: (src: string) => void }) {
  const lang = useLang();
  const used = new Set((a.walkthrough ?? []).map((w) => w.image).filter(Boolean));
  const loose = (a.images ?? []).filter((s) => !used.has(s.src));
  if (!loose.length) return null;
  return (
    <section id="shots" className="card">
      <h2>🖼️ <T v={{ en: 'More screens', zh: '更多界面' }} /></h2>
      <div className="grid g2">{loose.map((im) => (
        <figure key={im.src} className="shot" style={{ margin: 0 }}>
          <button className="shot-btn" onClick={() => onZoom(im.src)} aria-label="Enlarge screenshot"><img src={shot(im.src)} alt={pick(im.caption, lang)} loading="lazy" /></button>
          <figcaption className="tiny muted"><T v={im.caption} /></figcaption>
        </figure>
      ))}</div>
    </section>
  );
}

export function Pairs({ a, names }: { a: App; names: Record<string, string> }) {
  if (!a.pairs?.length) return null;
  return (
    <section id="pairs" className="card">
      <h2>🔗 <T v={{ en: 'Works with: the combinations that matter', zh: '常见组合：与谁搭配' }} /></h2>
      <div className="col" style={{ gap: 12 }}>{a.pairs.map((p, i) => (
        <div key={i} className="pair">
          <div className="pair-label"><T v={p.label} /></div>
          <div className="chain">{p.apps.map((id, j) => (
            <span key={j} className="chain-item">
              {id === a.id ? <b className="chip on">{names[id] ?? id}</b> : <Link className="chip" href={`/apps/${id}/`}>{names[id] ?? id}</Link>}
              {j < p.apps.length - 1 && <span className="arrow" aria-hidden>→</span>}
            </span>
          ))}</div>
          <p className="small muted" style={{ margin: '6px 0 0' }}><T v={p.why} /></p>
        </div>
      ))}</div>
    </section>
  );
}

export function Decide({ a, names }: { a: App; names: Record<string, string> }) {
  if (!a.decide?.length) return null;
  return (
    <section id="decide" className="card">
      <h2>🧭 <T v={{ en: 'This one or that one?', zh: '选它还是选别的？' }} /></h2>
      <div className="table-wrap"><table className="cmp"><thead><tr>
        <th><T v={{ en: 'If you need…', zh: '如果你需要……' }} /></th><th><T v={{ en: 'Use', zh: '选用' }} /></th><th><T v={{ en: 'Because', zh: '原因' }} /></th>
      </tr></thead><tbody>{a.decide.map((d, i) => (
        <tr key={i}><td><T v={d.if} /></td>
          <td>{d.then === a.id ? <b>{names[d.then] ?? d.then}</b> : <Link href={`/apps/${d.then}/`} style={{ color: 'var(--accent)' }}>{names[d.then] ?? d.then}</Link>}</td>
          <td className="small"><T v={d.why} /></td></tr>
      ))}</tbody></table></div>
    </section>
  );
}

export function Production({ a }: { a: App }) {
  const key = `prod:${a.id}`;
  const h = useHydrated();
  const stored = useGame((s) => s.ticks[key]);
  const ticks = h && stored ? stored : [];
  const setTicks = useGame((s) => s.setTicks);
  const done: Record<number, boolean> = Object.fromEntries(ticks.map((i) => [i, true]));
  const toggle = (i: number) => setTicks(key, done[i] ? ticks.filter((x) => x !== i) : [...ticks, i]);
  if (!a.production?.length) return null;
  return (
    <section id="production" className="card">
      <h2>🚀 <T v={{ en: 'Make it production ready', zh: '上生产前的检查清单' }} /></h2>
      <div className="col" style={{ gap: 6 }}>{a.production.map((p, i) => (
        <label key={i} className={`prod-item ${done[i] ? 'done' : ''}`}>
          <input type="checkbox" checked={!!done[i]} onChange={() => toggle(i)} />
          <span><T v={p} /></span>
        </label>
      ))}</div>
    </section>
  );
}
