'use client';
// "Which app do I use?": searchable list of needs, each with the pick, the feature, why, and alternatives.
import Link from 'next/link';
import { useMemo, useState } from 'react';
import type { SolutionNeed } from '@/lib/types';
import { T, pick, useLang } from '@/lib/i18n';

export default function SolvePicker({ needs, names, icons }: { needs: SolutionNeed[]; names: Record<string, string>; icons: Record<string, string> }) {
  const lang = useLang();
  const [q, setQ] = useState('');
  const [group, setGroup] = useState('');
  const groups = useMemo(() => [...new Map(needs.map((n) => [n.group.en, n.group])).values()], [needs]);
  const s = q.trim().toLowerCase();
  const list = needs.filter((n) => (!group || n.group.en === group)
    && (!s || [n.need.en, n.need.zh, n.feature.en, n.why.en, names[n.pick] ?? n.pick].join(' ').toLowerCase().includes(s)));
  const AppTag = ({ id }: { id: string }) => (
    <Link href={`/apps/${id}/`} className="chip on" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
      {icons[id] && <img src={icons[id]} alt="" style={{ width: 20, height: 20, borderRadius: 5 }} />}{names[id] ?? id}
    </Link>
  );
  if (!needs.length) return <p className="muted"><T v={{ en: 'The picker is being written.', zh: '选择器正在编写中。' }} /></p>;
  return (
    <div className="col" style={{ gap: 14 }}>
      <div className="row" style={{ gap: 8 }}>
        <input className="input" style={{ flex: 1, minWidth: 220 }} value={q} onChange={(e) => setQ(e.target.value)}
          placeholder={pick({ en: 'Search a need, e.g. "PDF", "search", "approve"', zh: '搜索需求，例如“PDF”“搜索”“审批”' }, lang)} />
      </div>
      <div className="row" style={{ gap: 6 }}>
        <button className={`chip ${!group ? 'on' : ''}`} onClick={() => setGroup('')}><T v={{ en: 'All', zh: '全部' }} /> · {needs.length}</button>
        {groups.map((g) => <button key={g.en} className={`chip ${group === g.en ? 'on' : ''}`} onClick={() => setGroup(g.en)}><T v={g} /></button>)}
      </div>
      <section className="card">
        {list.map((n) => (
          <div key={n.id} id={n.id} className="need">
            <div className="tiny muted"><T v={n.group} /></div>
            <div style={{ fontWeight: 800, fontSize: '1.05rem' }}><T v={n.need} /></div>
            <div className="need-pick"><span className="small">→</span><AppTag id={n.pick} /><span className="small"><b><T v={n.feature} /></b></span></div>
            <div className="small"><T v={n.why} /></div>
            {n.alt.length > 0 && (
              <div className="small muted">
                <T v={{ en: 'Instead, use ', zh: '改用 ' }} />
                {n.alt.map((a, k) => <span key={k}>{k > 0 && ' · '}<b>{names[a.app] ?? a.app}</b> <T v={{ en: 'when', zh: '当' }} /> <T v={a.when} /></span>)}
              </div>
            )}
            <div className="small">🛳️ <i><T v={n.example} /></i></div>
          </div>
        ))}
        {!list.length && <p className="muted"><T v={{ en: 'No match. Try a shorter word.', zh: '没有匹配项，试试更短的关键词。' }} /></p>}
      </section>
    </div>
  );
}
