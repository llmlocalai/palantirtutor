'use client';
// One app page, written as a book chapter: hook and memory card, analogy, the problem it solves, what it is,
// an illustrated step-by-step walkthrough, how it works, where it fits, what it combines with, how to choose,
// a story, the production checklist, pitfalls, comparisons and practice.
import Lightbox from './Lightbox';
import Link from 'next/link';
import { useEffect, useState, useCallback } from 'react';
import type { App, AppMeta, Category, LauncherRef } from '@/lib/types';
import { useGame } from '@/lib/store';
import { T, useLang, pick } from '@/lib/i18n';
import { shot } from '@/lib/media';
import { BiRich } from './ui';
import Diagram from './Diagram';
import Flashcards from './Flashcards';
import { Checks } from './LessonClient';
import { AUDIENCE, LEVEL, STATUS } from './AppsClient';
import { BeforeAfter, Decide, LayerStrip, LooseShots, MemoryCard, Pairs, Production, Walkthrough } from './AppParts';

const SECTIONS = [
  ['problem', { en: 'The problem it solves', zh: '它解决的问题' }], ['what', { en: 'What it is', zh: '它是什么' }],
  ['walkthrough', { en: 'Step by step', zh: '一步一步' }], ['how', { en: 'How it works', zh: '工作原理' }], ['map', { en: 'Where it fits', zh: '所处位置' }],
  ['pairs', { en: 'Works with', zh: '常见组合' }], ['when', { en: 'When to use it', zh: '何时使用' }], ['decide', { en: 'This or that?', zh: '如何选择' }],
  ['story', { en: 'A story', zh: '案例故事' }], ['production', { en: 'Production ready', zh: '上生产清单' }], ['pitfalls', { en: 'Pitfalls', zh: '常见误区' }],
  ['shots', { en: 'More screens', zh: '更多界面' }], ['compare', { en: 'Compared with', zh: '对比' }], ['related', { en: 'Related apps', zh: '相关应用' }],
  ['practice', { en: 'Practice', zh: '练习' }], ['sources', { en: 'Sources', zh: '来源' }],
] as const;
const label = (k: string) => SECTIONS.find(([x]) => x === k)![1];

export default function AppClient({ app: a, meta, cat, names, prev, next, launch }: { app: App; meta: AppMeta[]; cat?: Category; names: Record<string, string>; prev?: AppMeta; next?: AppMeta; launch?: LauncherRef }) {
  const lang = useLang(); const seeApp = useGame((s) => s.seeApp);
  const [zoom, setZoom] = useState<string | null>(null);
  const closeZoom = useCallback(() => setZoom(null), []);
  useEffect(() => { const t = setTimeout(() => seeApp(a.id), 4000); return () => clearTimeout(t); }, [a.id, seeApp]);
  const color = cat?.color ?? 'var(--brand)';
  const used = new Set((a.walkthrough ?? []).map((w) => w.image));
  const has = (k: string) => ({ map: !!a.diagram?.nodes?.length, shots: (a.images ?? []).some((s) => !used.has(s.src)), problem: !!a.problem, walkthrough: !!a.walkthrough?.length,
    pairs: !!a.pairs?.length, decide: !!a.decide?.length, production: !!a.production?.length } as Record<string, boolean>)[k] ?? true;
  return (
    <div style={{ ['--c' as string]: color }}>
      <header className="world" style={{ minHeight: 0, marginBottom: 16 }}>
        <div className="w-orb" />
        <div className="row tiny">
          <Link href={`/apps/?cat=${a.category}`} className="chip dchip" style={{ ['--c' as string]: color }}>🧩 {cat ? <T v={cat} /> : a.category}</Link>
          <span className={`chip ${a.status === 'legacy' ? 'warn' : ''}`}><T v={STATUS[a.status] ?? STATUS.ga} /></span>
          <span className="chip"><T v={LEVEL[a.level] ?? LEVEL[2]} /></span>
          {a.audience.map((k) => <span key={k} className="chip"><T v={AUDIENCE[k]} /></span>)}
        </div>
        {launch && <Link href={`/launcher/#${launch.section}`} className="chip launch-chip" title="Where it sits in the Foundry app launcher">🚀 <T v={{ en: 'Launcher', zh: '启动器' }} /> › <T v={launch.sectionName} /></Link>}
        <h1 style={{ margin: '6px 0 0', display: 'flex', alignItems: 'center', gap: 12 }}>{launch && <img src={launch.icon} alt="" className="app-icon lg" />}<span>{a.name}{a.zh && a.zh !== a.name && <span className="muted" style={{ fontSize: '.6em', marginLeft: 10 }}>{a.zh}</span>}</span></h1>
        <p className="muted" style={{ fontSize: '1.08rem', margin: '6px 0 0' }}><T v={a.tagline} /></p>
        <LayerStrip layer={a.layer} />
      </header>

      <div className="lesson-layout">
        <div className="col" style={{ gap: 16, minWidth: 0 }}>
          <MemoryCard a={a} />
          <div className="card analogy">
            <div className="eyebrow">💡 <T v={{ en: 'Think of it like this', zh: '可以这样理解' }} /></div>
            <BiRich v={a.analogy} />
          </div>
          <BeforeAfter a={a} />
          <section id="what" className="card"><h2>📘 <T v={label('what')} /></h2><BiRich v={a.what} />
            {a.features?.length > 0 && <><h3><T v={{ en: 'What you get', zh: '主要功能' }} /></h3><ul className="feat">{a.features.map((f, i) => <li key={i}><T v={f} /></li>)}</ul></>}
          </section>
          <Walkthrough a={a} onZoom={setZoom} />
          <section id="how" className="card"><h2>⚙️ <T v={a.walkthrough?.length ? { en: 'Under the hood', zh: '底层原理' } : label('how')} /></h2><BiRich v={a.how} />
            {a.aip && <div className="callout" style={{ marginTop: 12 }}><b>✨ AIP</b> · <T v={a.aip} /></div>}
          </section>
          {has('map') && <section id="map" className="card"><h2>🗺️ <T v={a.diagram!.title} /></h2><Diagram d={a.diagram!} names={names} /></section>}
          <Pairs a={a} names={names} />
          <section id="when" className="grid g2">
            <div className="card"><h3>✅ <T v={{ en: 'Use it when', zh: '适合使用' }} /></h3><BiRich v={a.useWhen} /></div>
            <div className="card"><h3>🚫 <T v={{ en: 'Reach for something else when', zh: '以下情况请换用其他工具' }} /></h3><BiRich v={a.notWhen} /></div>
          </section>
          <Decide a={a} names={names} />
          <section id="story" className="card pad-lg"><div className="eyebrow">📖 <T v={label('story')} /></div><h3><T v={a.example.title} /></h3><BiRich v={a.example.story} /></section>
          <Production a={a} />
          <section id="pitfalls" className="card"><h2>⚠️ <T v={label('pitfalls')} /></h2>
            <div className="col" style={{ gap: 8 }}>{a.pitfalls.map((p, i) => <div key={i} className="kp trap"><span className="n" style={{ ['--c' as string]: 'var(--bad)' }}>!</span><span><T v={p} /></span></div>)}</div>
          </section>
          <LooseShots a={a} onZoom={setZoom} />
          <section id="compare" className="card">
            <h2>⚖️ <T v={label('compare')} /></h2>
            <div className="table-wrap"><table className="cmp"><tbody>
              <tr><th style={{ width: 160 }}>Databricks</th><td><BiRich v={a.equivalents.databricks} /></td></tr>
              <tr><th><T v={{ en: 'Other tools', zh: '其他工具' }} /></th><td><BiRich v={a.equivalents.others} /></td></tr>
            </tbody></table></div>
            <Link className="small" href="/compare/" style={{ color: 'var(--accent)' }}><T v={{ en: 'Full platform comparison →', zh: '完整平台对比 →' }} /></Link>
          </section>
          <section id="related" className="card"><h2>🧩 <T v={label('related')} /></h2>
            <div className="col" style={{ gap: 8 }}>{a.related.map((r) => (
              <Link key={r.id} href={`/apps/${r.id}/`} className="kp"><span className="n" style={{ ['--c' as string]: color }}>→</span><span><b>{names[r.id] ?? r.id}</b> · <span className="muted"><T v={r.why} /></span></span></Link>
            ))}</div>
          </section>
          <section id="practice" className="col" style={{ gap: 14 }}>
            {a.cards?.length > 0 && <div className="card pad-lg"><h2>🃏 <T v={{ en: 'Flashcards', zh: '抽认卡' }} /></h2><Flashcards cards={a.cards} /></div>}
            {a.checks?.length > 0 && <Checks checks={a.checks} progKey={`app:${a.id}`} />}
          </section>
          <section id="sources" className="card">
            <h3>📚 <T v={label('sources')} /></h3>
            <ul className="small">{[{ title: `${a.name} · Palantir docs`, url: a.docs }, ...a.sources.filter((x) => x.url !== a.docs)].map((x, i) => <li key={i}><a href={x.url} target="_blank" rel="noreferrer" style={{ textDecoration: 'underline' }}>{x.title}</a></li>)}</ul>
          </section>
          <div className="row between">
            {prev ? <Link className="btn" href={`/apps/${prev.id}/`}>← {prev.name}</Link> : <span />}
            {next ? <Link className="btn primary" href={`/apps/${next.id}/`}>{next.name} →</Link> : <Link className="btn primary" href="/usecases/"><T v={{ en: 'See the use cases', zh: '查看用例' }} /> →</Link>}
          </div>
        </div>
        <aside className="lesson-aside">
          <div className="card">
            <div className="eyebrow"><T v={{ en: 'On this page', zh: '本页内容' }} /></div>
            <div className="col" style={{ gap: 4, marginTop: 8 }}>{SECTIONS.filter(([k]) => has(k)).map(([k, l]) => <a key={k} href={`#${k}`} className="small" style={{ color: 'var(--text-2)' }}><T v={l} /></a>)}</div>
          </div>
          <div className="card">
            <div className="eyebrow"><T v={{ en: 'Same family', zh: '同类应用' }} /></div>
            <div className="row" style={{ marginTop: 8, gap: 6 }}>{meta.filter((m) => m.category === a.category && m.id !== a.id).map((m) => <Link key={m.id} href={`/apps/${m.id}/`} className="chip">{m.name}</Link>)}</div>
          </div>
          <a className="btn block" href={a.docs} target="_blank" rel="noreferrer">📄 <T v={{ en: 'Open the Palantir docs', zh: '打开 Palantir 文档' }} /></a>
          <Link className="btn block" href={`/tutor/?task=${a.id}`}>🤖 <T v={{ en: `Ask the tutor about ${a.name}`, zh: `就 ${a.name} 请教导师` }} /></Link>
        </aside>
      </div>
      {zoom && <Lightbox src={shot(zoom)} alt={`${a.name} screenshot`} onClose={closeZoom} />}
    </div>
  );
}
