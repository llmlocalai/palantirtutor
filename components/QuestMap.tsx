'use client';
// The quest map: nine acts along the Foundry build stack, mastery per act, the next step, and certification prep.
import Link from 'next/link';
import type { QuestData, QuestIndex } from '@/lib/types';
import { actMastery, band, nextStep } from '@/lib/mastery';
import { T, pick, useLang } from '@/lib/i18n';
import { Ring, BiRich } from './ui';
import { BandChip, Bar, useProgress } from './questUi';

const KIND = { unit: { en: 'Main quest', zh: '主线任务' }, lab: { en: 'Hands-on lab', zh: '动手实验' }, boss: { en: 'Boss: on-call incidents', zh: 'Boss：值班事件' }, side: { en: 'Side quest', zh: '支线任务' } };

export default function QuestMap({ data, ix }: { data: QuestData; ix: QuestIndex }) {
  const lang = useLang();
  const p = useProgress();
  if (!data.acts.length) return <p className="muted"><T v={{ en: 'The quest map is being written.', zh: '任务地图正在编写中。' }} /></p>;
  const next = nextStep(p, data.acts, ix, (b) => pick(b, lang));
  const ms = data.acts.map((a) => actMastery(p, a, ix));
  const overall = ms.reduce((n, m) => n + m.total, 0) / ms.length;
  return (
    <div className="col" style={{ gap: 16 }}>
      <section className="card pad-lg quest-hero">
        <Ring value={overall} size={110} color="var(--accent)"><b>{Math.round(overall * 100)}%</b><div className="tiny muted"><T v={{ en: 'to SME', zh: '迈向专家' }} /></div></Ring>
        <div style={{ flex: 1, minWidth: 240 }}>
          <div className="eyebrow">🧭 <T v={{ en: 'Your next step', zh: '下一步' }} /></div>
          {next ? (
            <>
              <h2 style={{ margin: '6px 0' }}><T v={next.act.name} /> · <T v={KIND[next.kind]} /></h2>
              {next.title && <p style={{ margin: '0 0 10px' }}>{next.title}</p>}
              <Link href={next.href} className="btn primary">▶ <T v={{ en: 'Continue the quest', zh: '继续任务' }} /></Link>
            </>
          ) : <p><T v={{ en: 'Every act is at SME level. Book the Specialist exam.', zh: '所有篇章都已达到专家水平。去预约 Specialist 考试吧。' }} /></p>}
        </div>
      </section>

      <section className="card"><BiRich v={data.intro} /></section>

      <div className="quest-acts">
        {data.acts.map((a, i) => {
          const m = ms[i];
          return (
            <Link key={a.id} href={`/quest/${a.id}/`} className={`quest-act tile band-${band(m)}`}>
              <div className="row" style={{ justifyContent: 'space-between', width: '100%' }}>
                <span className="eyebrow"><T v={{ en: `Act ${a.n}`, zh: `第 ${a.n} 篇` }} /> · {a.week}</span>
                <BandChip b={band(m)} />
              </div>
              <b style={{ fontSize: '1.1rem' }}><T v={a.name} /></b>
              <span className="small muted"><T v={a.zone} /></span>
              <span className="small"><T v={a.goal} /></span>
              <div className="col" style={{ gap: 4, width: '100%', marginTop: 6 }}>
                <Bar v={m.main} label={<T v={{ en: `Main quests · ${a.main.length}`, zh: `主线 · ${a.main.length}` }} />} />
                <Bar v={m.side} label={<T v={{ en: `Side quests · ${(ix.apps[a.id] ?? []).length} apps`, zh: `支线 · ${(ix.apps[a.id] ?? []).length} 个应用` }} />} />
                <Bar v={m.labs} label={<T v={{ en: `Labs · ${a.labs.length}`, zh: `实验 · ${a.labs.length}` }} />} />
                <Bar v={m.boss} label={<T v={{ en: `Boss incidents · ${(ix.games[a.id] ?? []).length}`, zh: `Boss 事件 · ${(ix.games[a.id] ?? []).length}` }} />} />
              </div>
            </Link>
          );
        })}
      </div>

      <section className="card" id="certs">
        <h2>🎓 <T v={{ en: 'Prove it: Palantir certifications', zh: '证明实力：Palantir 认证' }} /></h2>
        <p className="small muted"><T v={{ en: 'The quiz questions on this site are self-made practice, not exam questions. Exams and fees change: check certification.palantir.com.', zh: '本站的测验题是自编练习题，不是考试真题。考试与费用会变化，请以 certification.palantir.com 为准。' }} /></p>
        <div className="fg-grid">
          {data.certs.map((c) => (
            <div key={c.id} className="card fg-card" style={{ boxShadow: 'none' }}>
              <h3 style={{ marginTop: 0 }}>{c.name} <span className="chip"><T v={c.level} /></span></h3>
              <p className="small muted"><T v={c.format} /></p>
              <div className="row" style={{ gap: 6 }}>{c.acts.map((id) => { const a = data.acts.find((x) => x.id === id); return a ? <Link key={id} href={`/quest/${id}/`} className="chip on"><T v={a.name} /></Link> : null; })}</div>
              <b className="small"><T v={{ en: 'Focus', zh: '重点' }} /></b>
              <ul>{c.focus.map((f, k) => <li key={k} className="small"><T v={f} /></li>)}</ul>
              <b className="small"><T v={{ en: 'How to prepare', zh: '如何准备' }} /></b>
              <ol>{c.prep.map((f, k) => <li key={k} className="small"><T v={f} /></li>)}</ol>
              <a href={c.url} target="_blank" rel="noreferrer" className="small">{c.url.replace('https://', '')} ↗</a>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
