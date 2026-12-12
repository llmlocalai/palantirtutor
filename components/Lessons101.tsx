'use client';
import Link from 'next/link';
import type { LessonMeta } from '@/lib/types';
import { useGame } from '@/lib/store';
import { useHydrated } from '@/lib/useHydrated';
import { T } from '@/lib/i18n';
import { Bar } from './ui';

export default function Lessons101({ lessons, names, base = "/101/" }: { lessons: LessonMeta[]; names: Record<string, string>; base?: string }) {
  const h = useHydrated(); const prog = useGame((s) => s.lessons);
  if (!lessons.length) return <div className="card"><T v={{ en: 'Lessons are being written.', zh: '课程正在编写中。' }} /></div>;
  return (
    <div className="col" style={{ gap: 12 }}>
      {lessons.map((l) => {
        const read = h ? prog[l.id]?.read.length ?? 0 : 0;
        return (
          <Link key={l.id} href={`${base}${l.id}/`} className="card lesson-row">
            <div className="row between" style={{ alignItems: 'flex-start' }}>
              <div style={{ flex: '1 1 520px' }}>
                <div className="row tiny"><span className="pill">{l.order}</span><span className="chip">⏱ {l.minutes} min</span><span className="chip">📖 {l.sections}</span><span className="chip">🃏 {l.cards}</span>{l.podcast > 0 && <span className="chip">🎧</span>}</div>
                <h3 style={{ margin: '6px 0 4px' }}><T v={l.title} /></h3>
                <p className="small muted" style={{ margin: 0 }}><T v={l.summary} /></p>
                <div className="row tiny" style={{ marginTop: 6, gap: 4 }}>{l.apps.slice(0, 8).map((a) => <span key={a} className="chip">{names[a] ?? a}</span>)}{l.apps.length > 8 && <span className="tiny dim">+{l.apps.length - 8}</span>}</div>
              </div>
              <div style={{ width: 140 }}><Bar value={l.sections ? read / l.sections : 0} /><div className="tiny dim" style={{ marginTop: 4 }}>{read}/{l.sections} <T v={{ en: 'read', zh: '已读' }} /></div></div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
