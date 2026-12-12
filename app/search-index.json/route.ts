// Static search index for the site-wide search box: one row per page or section a learner may want to jump to.
import { NextResponse } from 'next/server';
import { appMetas, fieldGuide, glossary, lessons, quest, solutions, useCases } from '@/lib/content';
import type { Bi } from '@/lib/types';

export const dynamic = 'force-static';

type Row = { k: string; t: Bi; s?: Bi; h: string };
const cut = (b: Bi, n = 120): Bi => ({ en: b.en.replace(/[*_`#>]/g, '').slice(0, n), zh: b.zh.replace(/[*_`#>]/g, '').slice(0, n) });

export function GET() {
  const rows: Row[] = [];
  for (const [track, base] of [['lessons', '101'], ['playbook', 'playbook']] as const) {
    for (const l of lessons(track)) {
      rows.push({ k: base === '101' ? 'lesson' : 'chapter', t: l.title, s: cut(l.summary), h: `/${base}/${l.id}/` });
      for (const s of l.sections) rows.push({ k: 'section', t: s.heading, s: l.title, h: `/${base}/${l.id}/#${s.id}` });
    }
  }
  for (const a of appMetas()) rows.push({ k: 'app', t: { en: a.name, zh: a.zh || a.name }, s: cut(a.tagline), h: `/apps/${a.id}/` });
  for (const act of quest().acts) {
    rows.push({ k: 'act', t: act.name, s: cut(act.goal), h: `/quest/${act.id}/` });
    for (const lab of act.labs) rows.push({ k: 'lab', t: lab.title, s: act.name, h: `/quest/${act.id}/#${lab.id}` });
  }
  for (const u of useCases()) rows.push({ k: 'usecase', t: u.title, s: cut(u.summary), h: `/usecases/${u.id}/` });
  for (const n of solutions()) rows.push({ k: 'need', t: n.need, s: cut(n.feature), h: `/solve/#${n.id}` });
  for (const c of fieldGuide()) rows.push({ k: 'field', t: c.title, s: cut(c.intro), h: `/field-guide/#${c.id}` });
  for (const g of glossary()) rows.push({ k: 'term', t: g.term, s: cut(g.def), h: `/glossary/?q=${encodeURIComponent(g.term.en)}` });
  return NextResponse.json(rows, { headers: { 'cache-control': 'public, max-age=3600' } });
}
