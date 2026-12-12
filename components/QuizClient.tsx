'use client';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import type { Category, Check } from '@/lib/types';
import { useGame } from '@/lib/store';
import { T } from '@/lib/i18n';
import { LETTERS } from './ui';

type Item = Check & { key: string; src: string; href: string; cat: string };
export default function QuizClient({ items, cats }: { items: Item[]; cats: Category[] }) {
  const setCheck = useGame((s) => s.setCheck);
  const [cat, setCat] = useState('all'); const [seed, setSeed] = useState(0);
  const [i, setI] = useState(0); const [pickd, setPick] = useState<number | null>(null); const [score, setScore] = useState({ ok: 0, n: 0 });
  useEffect(() => setSeed(Math.random()), []);
  const deck = useMemo(() => {
    const list = items.filter((x) => cat === 'all' || x.cat === cat);
    let s = seed * 9973 + 1; const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
    return [...list].sort(() => rnd() - 0.5);
  }, [items, cat, seed]);
  const q = deck[i % Math.max(1, deck.length)];
  if (!q) return <div className="card"><T v={{ en: 'No questions yet.', zh: '暂无题目。' }} /></div>;
  const answer = (oi: number) => { setPick(oi); setScore((sc) => ({ ok: sc.ok + (oi === q.answer ? 1 : 0), n: sc.n + 1 })); const [k, ...r] = q.key.split(':'); setCheck(k === 'app' ? `app:${r[0]}` : k, r[r.length - 1], oi === q.answer); };
  return (
    <div className="stack" style={{ maxWidth: 900 }}>
      <div className="row tiny">
        <button className={`chip ${cat === 'all' ? 'on' : ''}`} onClick={() => { setCat('all'); setI(0); setPick(null); }}><T v={{ en: 'Everything', zh: '全部' }} /></button>
        <button className={`chip ${cat === '101' ? 'on' : ''}`} onClick={() => { setCat('101'); setI(0); setPick(null); }}>Palantir 101</button>
        <button className={`chip ${cat === 'playbook' ? 'on' : ''}`} onClick={() => { setCat('playbook'); setI(0); setPick(null); }}><T v={{ en: "Builder's Playbook", zh: '构建者手册' }} /></button>
        {cats.map((c) => <button key={c.id} className={`chip ${cat === c.id ? 'on' : ''}`} onClick={() => { setCat(c.id); setI(0); setPick(null); }}><T v={c} /></button>)}
        <span className="muted">· {score.ok}/{score.n} ✓</span>
      </div>
      <div className="card pad-lg">
        <div className="row between tiny"><span className="muted">{(i % deck.length) + 1} / {deck.length}</span><Link href={q.href} className="chip">{q.src}</Link></div>
        <h3><T v={q.q} /></h3>
        <div className="col" style={{ gap: 8 }}>{q.options.map((o, oi) => (
          <button key={oi} className={`opt ${pickd != null ? (oi === q.answer ? 'right' : oi === pickd ? 'wrong' : '') : ''}`} disabled={pickd != null} onClick={() => answer(oi)}><span className="letter">{LETTERS[oi]}</span><span><T v={o} /></span></button>
        ))}</div>
        {pickd != null && <><div className={`feedback ${pickd === q.answer ? 'ok' : 'bad'}`} style={{ marginTop: 10 }}><T v={q.why} /></div>
          <button className="btn primary" style={{ marginTop: 10 }} onClick={() => { setI(i + 1); setPick(null); }}><T v={{ en: 'Next question', zh: '下一题' }} /> →</button></>}
      </div>
    </div>
  );
}
