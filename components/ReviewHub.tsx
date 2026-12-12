'use client';
// Practice hub: the checks you missed on the first try come back here until you answer them right,
// next to due flashcards and the two decision games.
import Link from 'next/link';
import { useMemo, useState } from 'react';
import type { Bi, Check } from '@/lib/types';
import { useGame } from '@/lib/store';
import { useHydrated } from '@/lib/useHydrated';
import { T } from '@/lib/i18n';

export interface ReviewCheck extends Check { id: string; src: Bi; href: string }

function Item({ c }: { c: ReviewCheck }) {
  const setCheck = useGame((s) => s.setCheck);
  const [pick, setPick] = useState<number | null>(null);
  const [key, idx] = c.id.split('#');
  return (
    <div className="card">
      <div className="tiny muted"><Link href={c.href}><T v={c.src} /></Link></div>
      <p style={{ fontWeight: 700 }}><T v={c.q} /></p>
      <div className="col" style={{ gap: 6 }}>
        {c.options.map((o: Bi, oi: number) => {
          const st = pick === null ? '' : oi === c.answer ? 'ok' : oi === pick ? 'bad' : '';
          return <button key={oi} className={`btn quiz-opt ${st}`} style={{ textAlign: 'left' }} disabled={pick !== null} onClick={() => { setPick(oi); if (oi === c.answer) setTimeout(() => setCheck(key, idx, true), 1800); }}><T v={o} /></button>;
        })}
      </div>
      {pick !== null && <p className="small" style={{ marginTop: 8 }}>{pick === c.answer ? '✅ ' : '❌ '}<T v={c.why} /></p>}
      {pick !== null && pick !== c.answer && <button className="btn sm" onClick={() => setPick(null)}>↺ <T v={{ en: 'Try again', zh: '再试一次' }} /></button>}
    </div>
  );
}

export default function ReviewHub({ checks, cards }: { checks: ReviewCheck[]; cards: string[] }) {
  const h = useHydrated();
  const misses = useGame((s) => s.misses);
  const srs = useGame((s) => s.srs);
  const byId = useMemo(() => Object.fromEntries(checks.map((c) => [c.id, c])), [checks]);
  const queue = h ? Object.entries(misses ?? {}).sort((a, b) => a[1] - b[1]).map(([id]) => byId[id]).filter(Boolean) : [];
  const now = Date.now();
  const due = h ? cards.filter((id) => srs[id] && srs[id].reps > 0 && new Date(srs[id].due).getTime() <= now).length : 0;
  return (
    <div className="col" style={{ gap: 14 }}>
      <div className="grid g4">
        <Link href="/flashcards/" className="tile"><b>🃏 <T v={{ en: 'Flashcards due', zh: '到期抽认卡' }} /></b><span className="muted">{due}</span></Link>
        <Link href="/oncall/" className="tile"><b>🚨 <T v={{ en: 'On-call incidents', zh: '值班事件' }} /></b><span className="small muted"><T v={{ en: 'Diagnose and fix', zh: '诊断与修复' }} /></span></Link>
        <Link href="/pick/" className="tile"><b>🧭 <T v={{ en: 'Pick the app', zh: '选对应用' }} /></b><span className="small muted"><T v={{ en: '30 build days, 10 requests', zh: '30 个构建日，10 个需求' }} /></span></Link>
        <Link href="/quiz/" className="tile"><b>✅ <T v={{ en: 'Mixed quiz', zh: '综合测验' }} /></b><span className="small muted">{checks.length}</span></Link>
      </div>
      <section className="card">
        <h2>🔁 <T v={{ en: `Missed checks to win back · ${queue.length}`, zh: `需要补回的错题 · ${queue.length}` }} /></h2>
        <p className="small muted"><T v={{ en: 'Any check you get wrong lands here, oldest first. Answer it right and it leaves the queue. Mastery still counts your first try, so this is for learning, not for points.', zh: '答错的检测题都会出现在这里，按时间从早到晚排列。答对后就会移出队列。掌握度仍按第一次作答计算，所以这里是为了学会，不是为了刷分。' }} /></p>
        {!queue.length && <p className="muted"><T v={{ en: 'Nothing to win back. Take a quest or an incident.', zh: '没有错题。去做一个任务或值班事件吧。' }} /></p>}
      </section>
      {queue.slice(0, 10).map((c) => <Item key={c.id} c={c} />)}
    </div>
  );
}
