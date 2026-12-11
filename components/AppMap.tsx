'use client';
// App connection map: every app in its category box; lines are "related" links.
// Hover or tap an app to light up its neighbours; click the name in the panel to open the app page.
import Link from 'next/link';
import { useMemo, useState } from 'react';
import type { AppMeta, Category } from '@/lib/types';
import { T, useLang, pick } from '@/lib/i18n';

// Category boxes in a grid; each box lists its apps in two columns (dot + label) so labels never collide.
const COLS = 4, BOX_W = 340, GAP = 20, ROW_H = 26, HEAD = 44, W = COLS * BOX_W + (COLS + 1) * GAP;

export default function AppMap({ apps, cats }: { apps: AppMeta[]; cats: Category[] }) {
  const lang = useLang();
  const [sel, setSel] = useState<string | null>(null);
  const [cat, setCat] = useState<string | null>(null);
  const { pos, boxes, H } = useMemo(() => {
    const out: Record<string, { x: number; y: number; c: string }> = {};
    const used = cats.filter((c) => apps.some((a) => a.category === c.id));
    const heights = used.map((c) => HEAD + Math.ceil(apps.filter((a) => a.category === c.id).length / 2) * ROW_H + 12);
    const rows = Math.ceil(used.length / COLS);
    const rowH = Array.from({ length: rows }, (_, r) => Math.max(...heights.slice(r * COLS, r * COLS + COLS)));
    const rowY = rowH.map((_, r) => GAP + rowH.slice(0, r).reduce((t, h) => t + h + GAP, 0));
    const bx = used.map((c, ci) => {
      const r = Math.floor(ci / COLS), col = ci % COLS;
      const x = GAP + col * (BOX_W + GAP), y = rowY[r];
      apps.filter((a) => a.category === c.id).forEach((a, i) => {
        out[a.id] = { x: x + 18 + (i % 2) * (BOX_W / 2), y: y + HEAD + Math.floor(i / 2) * ROW_H, c: c.color };
      });
      return { c, x, y, h: rowH[r] };
    });
    return { pos: out, boxes: bx, H: rowY[rows - 1] + rowH[rows - 1] + GAP };
  }, [apps, cats]);
  const edges = useMemo(() => {
    const seen = new Set<string>(); const out: [string, string][] = [];
    for (const a of apps) for (const r of a.related) {
      if (!pos[r]) continue; const k = [a.id, r].sort().join('|');
      if (!seen.has(k)) { seen.add(k); out.push([a.id, r]); }
    }
    return out;
  }, [apps, pos]);
  const nbr = new Set(sel ? edges.flatMap(([a, b]) => (a === sel ? [b] : b === sel ? [a] : [])) : []);
  const s = sel ? apps.find((a) => a.id === sel) : null;
  const lit = (id: string) => (sel ? id === sel || nbr.has(id) : cat ? apps.find((a) => a.id === id)?.category === cat : true);

  return (
    <div className="lesson-layout">
      <div className="card" style={{ padding: 8, minWidth: 0 }}>
        <div className="dg-scroll" style={{ ['--dg-min' as string]: '900px' }}>
          <svg viewBox={`0 0 ${W} ${H}`} className="diagram" role="img" aria-label="Palantir app connection map" onClick={(e) => { if (e.target === e.currentTarget) setSel(null); }}>
            {boxes.map(({ c, x, y, h }) => (
              <g key={c.id} style={{ cursor: 'pointer' }} onClick={() => { setSel(null); setCat(cat === c.id ? null : c.id); }}>
                <rect x={x} y={y} width={BOX_W} height={h} rx={14} fill={c.color} fillOpacity={cat === c.id ? 0.16 : 0.06} stroke={c.color} strokeOpacity={0.45} />
                <text x={x + 16} y={y + 26} fill={c.color} style={{ fontWeight: 800, fontSize: 15 }}>{pick(c, lang)}</text>
              </g>
            ))}
            {edges.map(([a, b], i) => {
              const on = sel ? a === sel || b === sel : cat ? lit(a) || lit(b) : true;
              const p = pos[a], q = pos[b], mx = (p.x + q.x) / 2, my = (p.y + q.y) / 2 - Math.min(80, Math.abs(p.x - q.x) / 6);
              return <path key={i} d={`M${p.x},${p.y} Q${mx},${my} ${q.x},${q.y}`} fill="none" stroke={on && sel ? 'var(--brand)' : 'var(--text-3)'} strokeOpacity={sel ? (on ? 0.9 : 0.03) : cat ? (on ? 0.35 : 0.03) : 0.07} strokeWidth={on && sel ? 2 : 1} />;
            })}
            {apps.map((a) => {
              const p = pos[a.id]; if (!p) return null; const on = lit(a.id);
              return (
                <g key={a.id} transform={`translate(${p.x},${p.y})`} style={{ cursor: 'pointer' }} opacity={on ? 1 : 0.2} onMouseEnter={() => setSel(a.id)} onClick={() => setSel(a.id)} tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter') setSel(a.id); }}>
                  <circle r={a.id === sel ? 8 : 6} fill={p.c} stroke="var(--bg)" strokeWidth={2} />
                  <text x={12} y={4.5} style={{ fontSize: 13, fontWeight: a.id === sel ? 800 : 500 }} fill="var(--text)">{((n) => n.length > 20 ? n.slice(0, 19) + '…' : n)(a.name.replace(/ \(.*\)$/, ''))}</text>
                </g>
              );
            })}
          </svg>
        </div>
        <p className="tiny dim" style={{ margin: 6 }}><T v={{ en: `${apps.length} apps, ${edges.length} connections. Hover or tap an app to see what it connects to; click a category name to highlight it.`, zh: `${apps.length} 个应用，${edges.length} 条连接。悬停或点击应用查看其连接；点击类别名称可高亮该类别。` }} /></p>
      </div>
      <aside className="lesson-aside">
        {s ? <div className="card">
          <div className="eyebrow">{pick(cats.find((c) => c.id === s.category) ?? { en: '', zh: '' }, lang)}</div>
          <h3 style={{ margin: '4px 0' }}>{s.name}</h3>
          <p className="small"><T v={s.tagline} /></p>
          {s.analogy.en && <p className="tiny muted">💡 <T v={s.analogy} /></p>}
          <Link className="btn sm primary" href={`/apps/${s.id}/`}><T v={{ en: 'Open app page', zh: '打开应用页面' }} /> →</Link>
          <div className="eyebrow" style={{ marginTop: 12 }}><T v={{ en: 'Connects to', zh: '连接到' }} /></div>
          <div className="row" style={{ gap: 6, marginTop: 6 }}>{[...nbr].map((id) => <button key={id} className="chip" onClick={() => setSel(id)}>{apps.find((a) => a.id === id)?.name ?? id}</button>)}</div>
        </div> : <div className="card small muted"><T v={{ en: 'Pick an app on the map.', zh: '请在图中选择一个应用。' }} /></div>}
      </aside>
    </div>
  );
}
