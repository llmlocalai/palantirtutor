'use client';
// App atlas: every Palantir app as a card, searchable in English or Chinese and filterable by category, role and level.
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import type { AppMeta, Audience, Category } from '@/lib/types';
import { useGame } from '@/lib/store';
import { useHydrated } from '@/lib/useHydrated';
import { T, useLang, pick } from '@/lib/i18n';

export const AUDIENCE: Record<Audience, { en: string; zh: string }> = {
  business: { en: 'Business user', zh: '业务用户' }, analyst: { en: 'Analyst', zh: '分析师' }, 'data-engineer': { en: 'Data engineer', zh: '数据工程师' },
  'data-scientist': { en: 'Data scientist', zh: '数据科学家' }, 'app-builder': { en: 'App builder', zh: '应用构建者' }, developer: { en: 'Developer', zh: '开发者' }, admin: { en: 'Administrator', zh: '管理员' },
};
export const LEVEL = { 1: { en: 'Everyone', zh: '人人必知' }, 2: { en: 'Builders', zh: '构建者' }, 3: { en: 'Specialists', zh: '专家' } } as Record<number, { en: string; zh: string }>;
export const STATUS = { ga: { en: 'GA', zh: '正式版' }, beta: { en: 'Beta', zh: '测试版' }, legacy: { en: 'Legacy', zh: '旧版' } };

export default function AppsClient({ apps, cats }: { apps: AppMeta[]; cats: Category[] }) {
  const lang = useLang(); const h = useHydrated(); const seen = useGame((s) => s.seenApps);
  const [q, setQ] = useState(''); const [cat, setCat] = useState('all'); const [aud, setAud] = useState<string>('all'); const [lvl, setLvl] = useState(0);
  useEffect(() => { const p = new URL(location.href).searchParams; const c = p.get('cat'); if (c) setCat(c); const qq = p.get('q'); if (qq) setQ(qq); }, []);
  const s = q.trim().toLowerCase();
  const shown = useMemo(() => apps.filter((a) => (cat === 'all' || a.category === cat) && (aud === 'all' || a.audience.includes(aud as Audience)) && (!lvl || a.level === lvl)
    && (!s || a.name.toLowerCase().includes(s) || a.zh.includes(q.trim()) || a.id.includes(s) || a.tagline.en.toLowerCase().includes(s) || a.tagline.zh.includes(q.trim()) || a.analogy.en.toLowerCase().includes(s) || !!a.hook?.en.toLowerCase().includes(s))), [apps, cat, aud, lvl, s, q]);
  const groups = cats.filter((c) => shown.some((a) => a.category === c.id));
  return (
    <div className="stack">
      <div className="card col sticky-filter" style={{ gap: 10 }}>
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={lang === 'zh' ? '搜索应用、用途或类比（中英文均可）…' : 'Search apps, what they do, or their analogy (English or 中文)…'} aria-label="Search apps" />
        <div className="row tiny">
          <button className={`chip ${cat === 'all' ? 'on' : ''}`} onClick={() => setCat('all')}><T v={{ en: `All (${apps.length})`, zh: `全部（${apps.length}）` }} /></button>
          {cats.map((c) => <button key={c.id} className={`chip ${cat === c.id ? 'on' : ''}`} style={{ borderColor: c.color }} onClick={() => setCat(c.id)}><T v={c} /> · {apps.filter((a) => a.category === c.id).length}</button>)}
        </div>
        <div className="row tiny">
          <span className="muted"><T v={{ en: 'Role', zh: '角色' }} />:</span>
          <button className={`chip ${aud === 'all' ? 'on' : ''}`} onClick={() => setAud('all')}><T v={{ en: 'Any', zh: '不限' }} /></button>
          {(Object.keys(AUDIENCE) as Audience[]).map((k) => <button key={k} className={`chip ${aud === k ? 'on' : ''}`} onClick={() => setAud(k)}><T v={AUDIENCE[k]} /></button>)}
          <span className="muted" style={{ marginLeft: 8 }}><T v={{ en: 'Level', zh: '层级' }} />:</span>
          {[0, 1, 2, 3].map((n) => <button key={n} className={`chip ${lvl === n ? 'on' : ''}`} onClick={() => setLvl(n)}>{n ? <T v={LEVEL[n]} /> : <T v={{ en: 'Any', zh: '不限' }} />}</button>)}
          <span className="muted">· {shown.length} / {apps.length}</span>
        </div>
      </div>
      {groups.map((c) => (
        <section key={c.id} className="stack" id={`cat-${c.id}`}>
          <h2 style={{ margin: '6px 0 0', borderLeft: `4px solid ${c.color}`, paddingLeft: 10 }}><T v={c} /></h2>
          <div className="grid g3">
            {shown.filter((a) => a.category === c.id).map((a) => (
              <Link key={a.id} href={`/apps/${a.id}/`} className="card app-card" style={{ ['--c' as string]: c.color }}>
                <div className="row between">
                  <b>{a.name}</b>
                  <span className="row tiny" style={{ gap: 4 }}>
                    {a.status !== 'ga' && <span className={`chip ${a.status === 'legacy' ? 'warn' : ''}`}><T v={STATUS[a.status]} /></span>}
                    {h && seen[a.id] && <span className="chip ok">✓</span>}
                  </span>
                </div>
                {lang !== 'en' && a.zh !== a.name && <div className="tiny muted">{a.zh}</div>}
                {a.written ? <>
                  {a.icon && <img src={a.icon} alt="" className="app-icon sm" style={{ float: 'right', marginLeft: 8 }} />}
                  {a.hook && <div className="app-hook"><T v={a.hook} /></div>}
                  <p className="small" style={{ margin: '6px 0' }}><T v={a.tagline} /></p>
                  <p className="tiny muted" style={{ margin: 0 }}>💡 {pick(a.analogy, lang).split(/(?<=[.。!！?？])\s*/)[0]}</p>
                </> : <p className="tiny dim" style={{ margin: '6px 0' }}><T v={{ en: 'Being written…', zh: '编写中……' }} /></p>}
                <div className="row tiny" style={{ marginTop: 'auto', paddingTop: 8, gap: 4 }}><span className="chip"><T v={LEVEL[a.level] ?? LEVEL[2]} /></span>{a.audience.slice(0, 2).map((k) => <span key={k} className="chip"><T v={AUDIENCE[k]} /></span>)}</div>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
