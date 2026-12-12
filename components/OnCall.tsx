'use client';
// "On-call" decision game (Game-Anything style): the knowledge is in the rules. Inspect evidence against a
// time budget, choose a fix, and the feedback names the rule that decided the outcome.
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import type { Act, Incident, IncidentData } from '@/lib/types';
import { useGame, today } from '@/lib/store';
import { useHydrated } from '@/lib/useHydrated';
import { T } from '@/lib/i18n';

// Stable per-incident order so the right answer is not always in the same slot.
const order = <X,>(xs: X[], seed: string) => {
  let h = 0; for (const ch of seed) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return xs.map((x, i) => ({ x, k: ((h ^ (i * 2654435761)) >>> 0) % 1000 })).sort((a, b) => a.k - b.k).map((o) => o.x);
};

function Play({ inc, rules, names, onExit }: { inc: Incident; rules: IncidentData['rules']; names: Record<string, string>; onExit: () => void }) {
  const finishGame = useGame((s) => s.finishGame);
  const prev = useGame((s) => s.games[inc.id]);
  // Snapshot at mount: a miss earlier today means a right answer now is practice, not a solve.
  const [practice] = useState(() => !!prev && prev.missDay === today() && !prev.solved);
  const [missedNow, setMissedNow] = useState(false);
  const [seen, setSeen] = useState<string[]>([]);
  const [choice, setChoice] = useState<string | null>(null);
  const spent = inc.evidence.filter((e) => seen.includes(e.id)).reduce((n, e) => n + e.cost, 0);
  const left = inc.budget - spent;
  const options = useMemo(() => order(inc.options, inc.id), [inc]);
  const picked = inc.options.find((o) => o.id === choice);
  const right = inc.options.find((o) => o.ok)!;
  const rule = (id: string) => rules.find((r) => r.id === id);
  const choose = (id: string) => {
    if (choice) return;
    setChoice(id);
    const ok = !!inc.options.find((o) => o.id === id)?.ok;
    if (!ok) setMissedNow(true);
    finishGame(inc.id, ok ? Math.max(40, Math.round((100 * left) / inc.budget)) : 0, ok);
  };
  return (
    <div className="col" style={{ gap: 12 }}>
      <section className="card oncall-page">
        <div className="row" style={{ justifyContent: 'space-between' }}>
          <span className="eyebrow">🚨 <T v={{ en: 'Page', zh: '告警' }} /></span>
          <span className={`chip ${left < inc.budget * 0.3 ? 'warn' : ''}`}>⏱ {left} / {inc.budget} min</span>
        </div>
        <h2 style={{ margin: '6px 0' }}><T v={inc.title} /></h2>
        <p><T v={inc.page} /></p>
      </section>
      <section className="card">
        <h3 style={{ marginTop: 0 }}>🔎 <T v={{ en: 'Investigate (each look costs time)', zh: '排查（每次查看都要花时间）' }} /></h3>
        <div className="col" style={{ gap: 6 }}>
          {inc.evidence.map((e) => {
            const open = seen.includes(e.id);
            const can = !open && !choice && e.cost <= left;
            return (
              <div key={e.id} className={`evidence ${open ? 'open' : ''}`}>
                <button className="btn sm" disabled={!can} onClick={() => setSeen([...seen, e.id])}>{open ? '✓' : `−${e.cost} min`}</button>
                <div style={{ flex: 1 }}><b className="small"><T v={e.label} /></b>{open && <div className="small"><T v={e.reveal} /></div>}</div>
              </div>
            );
          })}
        </div>
      </section>
      <section className="card">
        <h3 style={{ marginTop: 0 }}>🧯 <T v={{ en: 'Your call', zh: '你的决定' }} /></h3>
        <div className="col" style={{ gap: 6 }}>
          {options.map((o) => {
            const st = !choice ? '' : o.ok ? 'ok' : o.id === choice ? 'bad' : 'dim';
            return <button key={o.id} className={`btn quiz-opt ${st}`} style={{ textAlign: 'left' }} disabled={!!choice} onClick={() => choose(o.id)}><T v={o.t} /></button>;
          })}
        </div>
        {picked && (
          <div className={`callout ${picked.ok ? 'ok' : 'bad'}`} style={{ marginTop: 12 }}>
            <b>{picked.ok ? <T v={{ en: '✅ Resolved', zh: '✅ 已解决' }} /> : <T v={{ en: '❌ Not fixed', zh: '❌ 没有修好' }} />}</b>
            <p className="small"><T v={picked.why} /></p>
            {picked.ok && (practice || missedNow) && <p className="small muted"><T v={{ en: 'Practice run: the answer was revealed earlier today, so this does not count as solved yet. Come back tomorrow and solve it cold to lock it in.', zh: '练习局：今天早些时候已看过答案，所以这次还不算解决。明天回来凭记忆再解一次，才算真正拿下。' }} /></p>}
            {!picked.ok && <p className="small"><b><T v={{ en: 'The fix: ', zh: '正确做法：' }} /></b><T v={right.t} /> · <T v={right.why} /></p>}
            {rule(right.rule) && (
              <div className="small rule-box">
                <b>📏 <T v={{ en: 'Rule that decided it', zh: '决定结果的规则' }} />:</b> <T v={rule(right.rule)!.statement} />
                <div className="muted"><T v={{ en: 'Common misconception: ', zh: '常见误解：' }} /><T v={rule(right.rule)!.misconception} /></div>
                <a href={rule(right.rule)!.source} target="_blank" rel="noreferrer" className="tiny">docs ↗</a>
              </div>
            )}
            <p className="small"><b>💡</b> <T v={inc.takeaway} /></p>
            <div className="row" style={{ gap: 6 }}>
              {inc.apps.map((a) => <Link key={a} href={`/apps/${a}/`} className="chip">{names[a] ?? a}</Link>)}
            </div>
            <div className="row" style={{ marginTop: 10, gap: 8 }}>
              <button className="btn primary sm" onClick={onExit}><T v={{ en: 'Next incident', zh: '下一个事件' }} /></button>
              <button className="btn sm" onClick={() => { setSeen([]); setChoice(null); }}><T v={{ en: 'Replay', zh: '重玩' }} /></button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

export default function OnCall({ data, acts, names = {} }: { data: IncidentData; acts: Pick<Act, 'id' | 'n' | 'name'>[]; names?: Record<string, string> }) {
  const h = useHydrated();
  const games = useGame((s) => s.games);
  const [act, setAct] = useState('');
  const [cur, setCur] = useState<string | null>(null);
  useEffect(() => { const a = new URLSearchParams(window.location.search).get('act'); if (a) setAct(a); }, []);
  if (!data.incidents.length) return <p className="muted"><T v={{ en: 'Incidents are being written.', zh: '事件正在编写中。' }} /></p>;
  const list = data.incidents.filter((i) => !act || i.act === act);
  const inc = data.incidents.find((i) => i.id === cur);
  if (inc) return <Play key={inc.id} inc={inc} rules={data.rules} names={names} onExit={() => { const k = list.findIndex((i) => i.id === inc.id); setCur(list[(k + 1) % list.length]?.id ?? null); }} />;
  const solved = (id: string) => h && games?.[id]?.solved;
  return (
    <div className="col" style={{ gap: 12 }}>
      <div className="row" style={{ gap: 6 }}>
        <button className={`chip ${!act ? 'on' : ''}`} onClick={() => setAct('')}><T v={{ en: 'All acts', zh: '全部篇章' }} /> · {data.incidents.length}</button>
        {acts.filter((a) => data.incidents.some((i) => i.act === a.id)).map((a) => <button key={a.id} className={`chip ${act === a.id ? 'on' : ''}`} onClick={() => setAct(a.id)}>{a.n}. <T v={a.name} /></button>)}
      </div>
      <div className="fg-grid">
        {list.map((i) => (
          <button key={i.id} className="tile" style={{ textAlign: 'left', alignItems: 'flex-start' }} onClick={() => setCur(i.id)}>
            <span className="row" style={{ justifyContent: 'space-between', width: '100%' }}>
              <span className="tiny muted">{acts.find((a) => a.id === i.act)?.n !== undefined && <><T v={{ en: `Act ${acts.find((a) => a.id === i.act)!.n}`, zh: `第 ${acts.find((a) => a.id === i.act)!.n} 篇` }} /> · </>}⏱ {i.budget} min</span>
              {solved(i.id) && <span className="chip on">✓ {games[i.id].best}</span>}
            </span>
            <b><T v={i.title} /></b>
          </button>
        ))}
      </div>
    </div>
  );
}
