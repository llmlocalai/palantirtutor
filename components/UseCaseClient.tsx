'use client';
import Link from 'next/link';
import type { Bi, UseCase } from '@/lib/types';
import { T } from '@/lib/i18n';
import { BiRich } from './ui';
import Diagram from './Diagram';

export function UseCaseCards({ items, names }: { items: { id: string; industry: Bi; title: Bi; summary: Bi; apps: string[] }[]; names: Record<string, string> }) {
  return (
    <div className="grid g2">
      {items.map((u) => (
        <Link key={u.id} href={`/usecases/${u.id}/`} className="card app-card">
          <span className="chip" style={{ alignSelf: 'flex-start' }}><T v={u.industry} /></span>
          <h3 style={{ margin: '6px 0 4px' }}><T v={u.title} /></h3>
          <p className="small muted" style={{ margin: 0 }}><T v={u.summary} /></p>
          <div className="row tiny" style={{ marginTop: 8, gap: 4 }}>{u.apps.slice(0, 7).map((a) => <span key={a} className="chip">{names[a] ?? a}</span>)}</div>
        </Link>
      ))}
    </div>
  );
}

export default function UseCaseClient({ uc, names }: { uc: UseCase; names: Record<string, string> }) {
  return (
    <div className="stack">
      <header className="world" style={{ minHeight: 0 }}>
        <div className="w-orb" />
        <div className="row tiny"><Link href="/usecases/" className="chip dchip">🏭 <T v={{ en: 'Use cases', zh: '用例' }} /></Link><span className="chip"><T v={uc.industry} /></span></div>
        <h1 style={{ margin: '6px 0 0' }}><T v={uc.title} /></h1>
        <p className="muted"><T v={uc.summary} /></p>
      </header>
      <section className="card"><h2>❓ <T v={{ en: 'The problem', zh: '问题' }} /></h2><BiRich v={uc.problem} /></section>
      <section className="card"><h2>🗺️ <T v={uc.diagram.title} /></h2><Diagram d={uc.diagram} names={names} /></section>
      <section className="grid g2">
        <div className="card"><h3>🔌 <T v={{ en: 'Data coming in', zh: '接入的数据' }} /></h3>
          <div className="table-wrap"><table className="cmp"><thead><tr><th><T v={{ en: 'Data', zh: '数据' }} /></th><th><T v={{ en: 'System', zh: '系统' }} /></th><th><T v={{ en: 'Via', zh: '接入方式' }} /></th></tr></thead>
          <tbody>{uc.data.map((d, i) => <tr key={i}><td><T v={d.name} /></td><td className="small">{d.system}</td><td className="small"><Link href={`/apps/${d.via}/`} style={{ color: 'var(--accent)' }}>{names[d.via] ?? d.via}</Link></td></tr>)}</tbody></table></div>
        </div>
        <div className="card"><h3>🧱 <T v={{ en: 'Ontology objects', zh: '本体对象' }} /></h3>
          <div className="col" style={{ gap: 8 }}>{uc.objects.map((o) => (
            <div key={o.name} className="small"><b>{o.name}</b><div className="tiny muted"><T v={{ en: 'Properties', zh: '属性' }} />: {o.props.join(', ')}</div><div className="tiny muted"><T v={{ en: 'Links', zh: '链接' }} />: {o.links.join(', ')}</div><div className="tiny" style={{ color: 'var(--brand)' }}><T v={{ en: 'Actions', zh: '操作' }} />: {o.actions.join(', ')}</div></div>
          ))}</div>
        </div>
      </section>
      <section className="card"><h2>🪜 <T v={{ en: 'Step by step', zh: '逐步构建' }} /></h2>
        <ol className="col" style={{ paddingLeft: 0, listStyle: 'none', gap: 10 }}>{uc.steps.map((s, i) => (
          <li key={i} className="kp"><span className="n">{i + 1}</span><span><b><T v={s.title} /></b> · <Link href={`/apps/${s.app}/`} className="chip">{names[s.app] ?? s.app}</Link><div className="small"><BiRich v={s.body} /></div></span></li>
        ))}</ol>
      </section>
      <section className="grid g2">
        <div className="card"><h3>✨ AIP</h3><BiRich v={uc.aip} /></div>
        <div className="card"><h3>📈 <T v={{ en: 'Outcomes', zh: '成效' }} /></h3><ul>{uc.outcomes.map((o, i) => <li key={i}><T v={o} /></li>)}</ul></div>
      </section>
      <section className="card"><h2>⚖️ <T v={{ en: 'How you would build it elsewhere', zh: '换用其他平台该如何构建' }} /></h2>
        <div className="table-wrap"><table className="cmp"><tbody>{Object.entries(uc.elsewhere).map(([k, v]) => <tr key={k}><th style={{ width: 140, textTransform: 'capitalize' }}>{k}</th><td><BiRich v={v} /></td></tr>)}</tbody></table></div>
      </section>
    </div>
  );
}
