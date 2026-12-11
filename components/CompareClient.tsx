'use client';
// Platform comparison: vendor cards, a dimension matrix with selectable vendors, an app-by-app mapping,
// a "which should I pick" decision table, and patterns for using them together.
import Link from 'next/link';
import { useState } from 'react';
import type { Bi, CompareData } from '@/lib/types';
import { T } from '@/lib/i18n';
import { BiRich } from './ui';

const MAP_COLS: [string, string][] = [['databricks', 'Databricks'], ['snowflake', 'Snowflake'], ['fabric', 'Microsoft Fabric'], ['uipath', 'UiPath'], ['aws', 'AWS']];

export default function CompareClient({ data, names }: { data: CompareData; names: Record<string, string> }) {
  const [pickd, setPick] = useState<string[]>(['palantir', 'databricks', 'snowflake', 'uipath']);
  const [open, setOpen] = useState<string | null>(null);
  const toggle = (id: string) => setPick((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  const vs = data.vendors.filter((v) => pickd.includes(v.id));
  if (!data.vendors.length) return <div className="card"><T v={{ en: 'The comparison is being written.', zh: '对比内容正在编写中。' }} /></div>;
  return (
    <div className="stack">
      <section className="card">
        <div className="eyebrow"><T v={{ en: 'Choose platforms to compare', zh: '选择要对比的平台' }} /></div>
        <div className="row" style={{ marginTop: 8 }}>{data.vendors.map((v) => <button key={v.id} className={`chip ${pickd.includes(v.id) ? 'on' : ''}`} onClick={() => toggle(v.id)}>{v.name}</button>)}</div>
      </section>

      <section className="grid g3">
        {vs.map((v) => (
          <div key={v.id} className="card col" style={{ gap: 6 }}>
            <div className="row between"><h3 style={{ margin: 0 }}>{v.name}</h3><span className="chip"><T v={v.kind} /></span></div>
            <p className="small" style={{ margin: 0 }}><T v={v.oneLiner} /></p>
            <button className="btn ghost sm" onClick={() => setOpen(open === v.id ? null : v.id)}>{open === v.id ? '▾' : '▸'} <T v={{ en: 'Strengths, gaps, best for', zh: '优势、短板、最适合' }} /></button>
            {open === v.id && <div className="small col" style={{ gap: 6 }}>
              <div><b>💪 <T v={{ en: 'Strengths', zh: '优势' }} /></b><ul>{v.strengths.map((x, i) => <li key={i}><T v={x} /></li>)}</ul></div>
              <div><b>🕳️ <T v={{ en: 'Weaker at', zh: '相对薄弱' }} /></b><ul>{v.weaker.map((x, i) => <li key={i}><T v={x} /></li>)}</ul></div>
              <div><b>🎯 <T v={{ en: 'Best for', zh: '最适合' }} /></b> <T v={v.bestFor} /></div>
              <div><b>💲 <T v={{ en: 'Pricing model', zh: '定价模式' }} /></b> <T v={v.pricing} /></div>
            </div>}
          </div>
        ))}
      </section>

      <section className="card">
        <h2>🧮 <T v={{ en: 'Side by side', zh: '并排对比' }} /></h2>
        <div className="table-wrap"><table className="cmp">
          <thead><tr><th><T v={{ en: 'Dimension', zh: '维度' }} /></th>{vs.map((v) => <th key={v.id}>{v.name}</th>)}</tr></thead>
          <tbody>{data.dimensions.map((d) => (
            <tr key={d.id}><th title={d.why.en}><T v={d.label} /><div className="tiny dim" style={{ fontWeight: 400 }}><T v={d.why} /></div></th>{vs.map((v) => <td key={v.id} className="small">{d.cells[v.id] ? <T v={d.cells[v.id]} /> : '—'}</td>)}</tr>
          ))}</tbody>
        </table></div>
      </section>

      <section className="card">
        <h2>🔁 <T v={{ en: 'App by app: what is the equivalent?', zh: '逐个应用：对应的是什么？' }} /></h2>
        <div className="table-wrap"><table className="cmp">
          <thead><tr><th>Palantir</th>{MAP_COLS.map(([k, n]) => <th key={k}>{n}</th>)}</tr></thead>
          <tbody>{data.mapping.map((m, i) => (
            <tr key={i}><th><Link href={`/apps/${m.palantir}/`} style={{ color: 'var(--accent)' }}>{names[m.palantir] ?? m.palantir}</Link></th>{MAP_COLS.map(([k]) => <td key={k} className="small">{m[k] ? <T v={m[k] as Bi} /> : '—'}</td>)}</tr>
          ))}</tbody>
        </table></div>
      </section>

      <section className="card">
        <h2>🧭 <T v={{ en: 'Which should I pick?', zh: '我该选哪个？' }} /></h2>
        <div className="col" style={{ gap: 8 }}>{data.decision.map((d, i) => (
          <div key={i} className="kp"><span className="n">{i + 1}</span><span><b><T v={d.need} /></b> → <b style={{ color: 'var(--brand)' }}><T v={d.pick} /></b><div className="small muted"><T v={d.why} /></div></span></div>
        ))}</div>
      </section>

      <section className="grid g2">
        {data.together.map((t, i) => <div key={i} className="card"><h3>🤝 <T v={t.title} /></h3><BiRich v={t.body} /></div>)}
      </section>
    </div>
  );
}
