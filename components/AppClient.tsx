'use client';
// One app page: the analogy first, then what it is, how it works, where it sits (process map), screenshots,
// when to use it, comparisons, a story, pitfalls, related apps, flashcards and knowledge checks.
import Link from 'next/link';
import { useEffect, useState } from 'react';
import type { App, AppMeta, Category } from '@/lib/types';
import { useGame } from '@/lib/store';
import { T, useLang, pick } from '@/lib/i18n';
import { shot } from '@/lib/media';
import { BiRich } from './ui';
import Diagram from './Diagram';
import Flashcards from './Flashcards';
import { Checks } from './LessonClient';
import { AUDIENCE, LEVEL, STATUS } from './AppsClient';

const SECTIONS = [
  ['what', { en: 'What it is', zh: '它是什么' }], ['how', { en: 'How it works', zh: '工作原理' }], ['map', { en: 'Where it fits', zh: '所处位置' }],
  ['shots', { en: 'Screenshots', zh: '截图' }], ['when', { en: 'When to use it', zh: '何时使用' }], ['compare', { en: 'Compared with', zh: '对比' }],
  ['story', { en: 'A story', zh: '案例故事' }], ['pitfalls', { en: 'Pitfalls', zh: '常见误区' }], ['related', { en: 'Related apps', zh: '相关应用' }],
  ['practice', { en: 'Practice', zh: '练习' }], ['sources', { en: 'Sources', zh: '来源' }],
] as const;

export default function AppClient({ app: a, meta, cat, names, prev, next }: { app: App; meta: AppMeta[]; cat?: Category; names: Record<string, string>; prev?: AppMeta; next?: AppMeta }) {
  const lang = useLang(); const seeApp = useGame((s) => s.seeApp);
  const [zoom, setZoom] = useState<string | null>(null);
  useEffect(() => { const t = setTimeout(() => seeApp(a.id), 4000); return () => clearTimeout(t); }, [a.id, seeApp]);
  const color = cat?.color ?? 'var(--brand)';
  const has = (k: string) => k === 'map' ? !!a.diagram?.nodes?.length : k === 'shots' ? !!a.images?.length : true;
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
        <h1 style={{ margin: '6px 0 0' }}>{a.name}{a.zh && a.zh !== a.name && <span className="muted" style={{ fontSize: '.6em', marginLeft: 10 }}>{a.zh}</span>}</h1>
        <p className="muted" style={{ fontSize: '1.08rem', margin: '6px 0 0' }}><T v={a.tagline} /></p>
      </header>

      <div className="lesson-layout">
        <div className="col" style={{ gap: 16, minWidth: 0 }}>
          <div className="card analogy">
            <div className="eyebrow">💡 <T v={{ en: 'Think of it like this', zh: '可以这样理解' }} /></div>
            <BiRich v={a.analogy} />
          </div>
          <section id="what" className="card"><h2>📘 <T v={SECTIONS[0][1]} /></h2><BiRich v={a.what} />
            {a.features?.length > 0 && <><h3><T v={{ en: 'Key features', zh: '主要功能' }} /></h3><ul>{a.features.map((f, i) => <li key={i}><T v={f} /></li>)}</ul></>}
          </section>
          <section id="how" className="card"><h2>⚙️ <T v={SECTIONS[1][1]} /></h2><BiRich v={a.how} />
            {a.aip && <div className="callout" style={{ marginTop: 12 }}><b>✨ AIP</b> · <T v={a.aip} /></div>}
          </section>
          {has('map') && <section id="map" className="card"><h2>🗺️ <T v={a.diagram!.title} /></h2><Diagram d={a.diagram!} names={names} /></section>}
          {has('shots') && <section id="shots" className="card">
            <h2>🖼️ <T v={SECTIONS[3][1]} /></h2>
            <div className="grid g2">{a.images!.map((im) => (
              <figure key={im.src} className="shot" style={{ margin: 0 }}>
                <button className="shot-btn" onClick={() => setZoom(im.src)} aria-label="Enlarge screenshot"><img src={shot(im.src)} alt={pick(im.caption, lang)} loading="lazy" /></button>
                <figcaption className="tiny muted"><T v={im.caption} /></figcaption>
              </figure>
            ))}</div>
            <p className="tiny dim"><T v={{ en: 'Screenshots from the public Palantir documentation.', zh: '截图来自 Palantir 公开文档。' }} /></p>
          </section>}
          <section id="when" className="grid g2">
            <div className="card"><h3>✅ <T v={{ en: 'Use it when', zh: '适合使用' }} /></h3><BiRich v={a.useWhen} /></div>
            <div className="card"><h3>🚫 <T v={{ en: 'Reach for something else when', zh: '以下情况请换用其他工具' }} /></h3><BiRich v={a.notWhen} /></div>
          </section>
          <section id="compare" className="card">
            <h2>⚖️ <T v={SECTIONS[5][1]} /></h2>
            <div className="table-wrap"><table className="cmp"><tbody>
              <tr><th style={{ width: 160 }}>Databricks</th><td><BiRich v={a.equivalents.databricks} /></td></tr>
              <tr><th><T v={{ en: 'Other tools', zh: '其他工具' }} /></th><td><BiRich v={a.equivalents.others} /></td></tr>
            </tbody></table></div>
            <Link className="small" href="/compare/" style={{ color: 'var(--accent)' }}><T v={{ en: 'Full platform comparison →', zh: '完整平台对比 →' }} /></Link>
          </section>
          <section id="story" className="card pad-lg"><div className="eyebrow">📖 <T v={SECTIONS[6][1]} /></div><h3><T v={a.example.title} /></h3><BiRich v={a.example.story} /></section>
          <section id="pitfalls" className="card"><h2>⚠️ <T v={SECTIONS[7][1]} /></h2>
            <div className="col" style={{ gap: 8 }}>{a.pitfalls.map((p, i) => <div key={i} className="kp trap"><span className="n" style={{ ['--c' as string]: 'var(--bad)' }}>!</span><span><T v={p} /></span></div>)}</div>
          </section>
          <section id="related" className="card"><h2>🔗 <T v={SECTIONS[8][1]} /></h2>
            <div className="col" style={{ gap: 8 }}>{a.related.map((r) => (
              <Link key={r.id} href={`/apps/${r.id}/`} className="kp"><span className="n" style={{ ['--c' as string]: color }}>→</span><span><b>{names[r.id] ?? r.id}</b> · <span className="muted"><T v={r.why} /></span></span></Link>
            ))}</div>
          </section>
          <section id="practice" className="col" style={{ gap: 14 }}>
            {a.cards?.length > 0 && <div className="card pad-lg"><h2>🃏 <T v={{ en: 'Flashcards', zh: '抽认卡' }} /></h2><Flashcards cards={a.cards} /></div>}
            {a.checks?.length > 0 && <Checks checks={a.checks} progKey={`app:${a.id}`} />}
          </section>
          <section id="sources" className="card">
            <h3>🔗 <T v={SECTIONS[10][1]} /></h3>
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
      {zoom && <div className="lightbox" onClick={() => setZoom(null)} role="dialog" aria-label="Screenshot"><img src={shot(zoom)} alt="" /></div>}
    </div>
  );
}
