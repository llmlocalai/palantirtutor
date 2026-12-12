'use client';
// "Pick the app" run: ten requests, a budget of build days, and every wrong pick costs days.
// Distractors are the documented alternatives, so feedback explains exactly when they would be right.
import { useEffect, useMemo, useRef, useState } from 'react';
import type { SolutionNeed } from '@/lib/types';
import { useGame } from '@/lib/store';
import { T } from '@/lib/i18n';

const ROUNDS = 10, BUDGET = 30, COST = 4;
const rng = (seed: number) => () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };

export default function PickGame({ needs, names, icons }: { needs: SolutionNeed[]; names: Record<string, string>; icons: Record<string, string> }) {
  const cappedXp = useGame((s) => s.cappedXp);
  const recordGame = useGame((s) => s.recordGame);
  const scored = useRef(-1);
  const [seed, setSeed] = useState(1);
  const [i, setI] = useState(0);
  const [days, setDays] = useState(BUDGET);
  const [wrong, setWrong] = useState<string[]>([]);
  const [solved, setSolved] = useState(false);
  const [log, setLog] = useState<{ need: string; ok: boolean }[]>([]);
  const run = useMemo(() => {
    const r = rng(seed * 7919);
    const pool = [...needs].sort(() => r() - 0.5).slice(0, ROUNDS);
    const picks = [...new Set(needs.map((n) => n.pick))];
    return pool.map((n) => {
      const opts = new Set<string>([n.pick, ...n.alt.map((a) => a.app)]);
      for (let k = 0; opts.size < 4 && k < 50; k++) opts.add(picks[Math.floor(r() * picks.length)]);
      return { n, opts: [...opts].slice(0, 4).sort(() => r() - 0.5) };
    });
  }, [seed, needs]);
  const done = i >= run.length || days <= 0;
  // Record the run and award its XP once, as soon as it ends, whether or not a new run is started.
  useEffect(() => {
    if (!done || scored.current === seed) return;
    scored.current = seed;
    const ok = log.filter((l) => l.ok).length;
    recordGame('pick', ok * 10 + Math.max(0, days));
    cappedXp('pick', ok * 3, 90, 'Pick-the-app run · 选应用');
  }, [done, seed, log, days, recordGame, cappedXp]);
  if (!needs.length) return null;
  if (done) {
    const ok = log.filter((l) => l.ok).length;
    return (
      <section className="card pad-lg">
        <h2><T v={{ en: 'Run complete', zh: '本轮结束' }} /></h2>
        <p><T v={{ en: `${ok} of ${log.length} first-pick right, ${Math.max(0, days)} build days left.`, zh: `首次选对 ${ok}/${log.length}，剩余 ${Math.max(0, days)} 个构建日。` }} /></p>
        <button className="btn primary" onClick={() => { setSeed(seed + 1); setI(0); setDays(BUDGET); setWrong([]); setSolved(false); setLog([]); }}><T v={{ en: 'New run', zh: '再来一轮' }} /></button>
      </section>
    );
  }
  const { n, opts } = run[i];
  const choose = (id: string) => {
    if (solved || wrong.includes(id)) return;
    if (id === n.pick) { setSolved(true); setLog([...log, { need: n.id, ok: wrong.length === 0 }]); }
    else { setWrong([...wrong, id]); setDays(days - COST); }
  };
  const altWhen = (id: string) => n.alt.find((a) => a.app === id)?.when;
  return (
    <section className="card pad-lg">
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <span className="eyebrow">{i + 1} / {run.length} · <T v={n.group} /></span>
        <span className={`chip ${days <= 10 ? 'warn' : ''}`}>🗓️ {days} <T v={{ en: 'build days', zh: '构建日' }} /></span>
      </div>
      <h2 style={{ margin: '8px 0 12px' }}><T v={n.need} /></h2>
      <div className="pick-grid">
        {opts.map((id) => {
          const st = solved && id === n.pick ? 'ok' : wrong.includes(id) ? 'bad' : '';
          return (
            <button key={id} className={`btn quiz-opt ${st}`} onClick={() => choose(id)} disabled={solved && id !== n.pick}>
              {icons[id] && <img src={icons[id]} alt="" className="app-icon sm" />}<span>{names[id] ?? id}</span>
            </button>
          );
        })}
      </div>
      {wrong.length > 0 && (
        <div className="col small" style={{ gap: 4, marginTop: 10 }}>
          {wrong.map((w) => <div key={w} className="callout bad">−{COST} · <b>{names[w] ?? w}</b>: {altWhen(w) ? <><T v={{ en: 'right only when ', zh: '只有在这种情况下才对：' }} /><T v={altWhen(w)!} /></> : <T v={{ en: 'not built for this job.', zh: '不是为这项工作设计的。' }} />}</div>)}
        </div>
      )}
      {solved && (
        <div className="callout ok" style={{ marginTop: 10 }}>
          <b>✅ {names[n.pick]} · <T v={n.feature} /></b>
          <p className="small"><T v={n.why} /></p>
          <p className="small">🛳️ <i><T v={n.example} /></i></p>
          <button className="btn primary sm" onClick={() => { setI(i + 1); setWrong([]); setSolved(false); }}><T v={{ en: 'Next request', zh: '下一个需求' }} /></button>
        </div>
      )}
    </section>
  );
}
