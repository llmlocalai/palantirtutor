'use client';
import { useState } from 'react';
import Link from 'next/link';
import type { Bi, PodLine } from '@/lib/types';
import { useGame } from '@/lib/store';
import { useHydrated } from '@/lib/useHydrated';
import { T } from '@/lib/i18n';
import AudioLesson from './AudioLesson';

const mins = (ls: PodLine[]) => Math.max(1, Math.round(ls.reduce((a, l) => a + l.en.split(' ').length, 0) / 150));

export default function ListenClient({ eps }: { eps: { id: string; title: Bi; lines: PodLine[]; track: 'lessons' | 'playbook'; n: number }[] }) {
  const [cur, setCur] = useState(eps[0]?.id);
  const h = useHydrated(); const lessons = useGame((s) => s.lessons); const setLesson = useGame((s) => s.setLesson); const addXp = useGame((s) => s.addXp);
  const ep = eps.find((e) => e.id === cur);
  return (
    <div className="grid listen-grid">
      <div className="card col" style={{ gap: 4, maxHeight: '75vh', overflow: 'auto' }}>
        {eps.map((e) => { const done = h && lessons[e.id]?.podcast; return (
          <button key={e.id} className={`tile ${cur === e.id ? 'sel' : ''}`} onClick={() => setCur(e.id)}>
            <span><b style={{ color: 'var(--brand)' }}>{e.track === 'playbook' ? '🏗️' : '🧱'} {e.n}</b> {done ? '✅' : ''}</span><span className="small"><T v={e.title} /></span><span className="tiny dim"><T v={{ en: `${e.lines.length} lines · ~${mins(e.lines)} min`, zh: `${e.lines.length} 句 · 约 ${mins(e.lines)} 分钟` }} /></span>
          </button>); })}
      </div>
      <div className="card pad-lg">
        {ep && <>
          <div className="row between" style={{ marginBottom: 10 }}><h3 style={{ margin: 0 }}><T v={ep.title} /></h3><Link className="btn sm" href={`/${ep.track === 'playbook' ? 'playbook' : '101'}/${ep.id}/`}>📘 <T v={ep.track === 'playbook' ? { en: 'Chapter', zh: '章节' } : { en: 'Lesson', zh: '课程' }} /></Link></div>
          <AudioLesson key={ep.id} id={ep.id} lines={ep.lines} onComplete={() => { if (!lessons[ep.id]?.podcast) addXp(20, 'Episode finished · 收听完成'); setLesson(ep.id, { podcast: true }); }} />
        </>}
      </div>
    </div>
  );
}
