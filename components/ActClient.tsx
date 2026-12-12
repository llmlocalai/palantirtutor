'use client';
// One act of the quest: story, main quests with stage-by-stage mastery, labs, side quests, boss and official path.
import Link from 'next/link';
import type { Act, Bi, QuestIndex } from '@/lib/types';
import { actMastery, band, href, unitMastery } from '@/lib/mastery';
import { T } from '@/lib/i18n';
import { BiRich, Ring } from './ui';
import { BandChip, Bar, useProgress } from './questUi';
import LabCard from './LabCard';

interface Props {
  act: Act; ix: QuestIndex; names: Record<string, string>; prev?: Act; next?: Act;
  field: { id: string; title: Bi }[]; launcher: { id: string; name: Bi }[];
  boss: { id: string; title: Bi; summary: Bi } | null; traps: Bi[]; capstones: { id: string; title: Bi }[];
}
const STAGE = [['read', { en: 'Learn', zh: '学习' }], ['audio', { en: 'Brief', zh: '音频' }], ['match', { en: 'Recall', zh: '回忆' }], ['combat', { en: 'Checks', zh: '检测' }]] as const;

export default function ActClient({ act, ix, names, prev, next, field, launcher, boss, traps, capstones }: Props) {
  const p = useProgress();
  const m = actMastery(p, act, ix);
  const apps = ix.apps[act.id] ?? [];
  const games = ix.games[act.id] ?? [];
  return (
    <div className="col" style={{ gap: 16 }}>
      <section className="card pad-lg quest-hero">
        <Ring value={m.total} size={110} color="var(--accent)"><b>{Math.round(m.total * 100)}%</b><div className="tiny muted"><BandChip b={band(m)} /></div></Ring>
        <div style={{ flex: 1, minWidth: 240 }}>
          <div className="eyebrow">{act.week} · <T v={act.zone} /></div>
          <BiRich v={act.story} />
          <p><b>🎯 <T v={act.goal} /></b></p>
          <ul className="small">{act.skills.map((s, i) => <li key={i}><T v={s} /></li>)}</ul>
        </div>
      </section>

      <section className="card">
        <h2>📜 <T v={{ en: 'Main quests', zh: '主线任务' }} /> <span className="small muted">· 50%</span></h2>
        <p className="small muted"><T v={{ en: 'A quest is mastered at 70%: read every section, play the audio brief, finish the match game, and get the checks right on the first try (checks are half the score).', zh: '任务达到 70% 即为掌握：读完所有小节、听完音频、完成配对游戏，并在第一次作答时答对检测题（检测题占一半分数）。' }} /></p>
        {act.main.map((id) => {
          const u = ix.units[id]; if (!u) return <div key={id} className="small muted">{id} · <T v={{ en: 'coming soon', zh: '即将上线' }} /></div>;
          const um = unitMastery(p, u);
          return (
            <Link key={id} href={href(u)} className="quest-unit">
              <span className="chip">{u.track === 'playbook' ? '🏗️' : '🧱'} {id.toUpperCase()}</span>
              <span style={{ flex: 1, minWidth: 180 }}><b><T v={u.title} /></b> <span className="tiny muted">· {u.minutes} min</span></span>
              <span className="row" style={{ gap: 4 }}>{STAGE.map(([k, l]) => <span key={k} className={`stage ${um[k] >= 0.999 ? 'on' : um[k] > 0 ? 'half' : ''}`}><T v={l} /></span>)}</span>
              <span style={{ width: 90 }}><Bar v={um.total} /></span>
            </Link>
          );
        })}
        {capstones.length > 0 && (
          <div style={{ marginTop: 10 }}>
            <b>🏆 <T v={{ en: 'Capstones', zh: '毕业项目' }} /></b>
            {capstones.map((c) => { const u = ix.units[c.id]; return u ? <Link key={c.id} href={href(u)} className="quest-unit"><span className="chip">🏆 {c.id.toUpperCase()}</span><b style={{ flex: 1 }}><T v={c.title} /></b><span style={{ width: 90 }}><Bar v={unitMastery(p, u).total} /></span></Link> : null; })}
          </div>
        )}
      </section>

      <section className="card">
        <h2>🛠️ <T v={{ en: 'Hands-on labs', zh: '动手实验' }} /> <span className="small muted">· 20%</span></h2>
        <p className="small muted"><T v={{ en: 'Build it for real in your Foundry enrollment or developer tier. Tick each acceptance criterion and paste your evidence. The SME band needs every lab in the act.', zh: '在你的 Foundry 环境或开发者账户中真正动手构建。逐条勾选完成标准并粘贴证据。要达到“专家”级别，需完成本篇的全部实验。' }} /></p>
      </section>
      {act.labs.map((l) => <LabCard key={l.id} lab={l} names={names} />)}

      <section className="card">
        <h2>⚔️ <T v={{ en: 'Boss', zh: 'Boss 关' }} /> <span className="small muted">· 15%</span></h2>
        {boss && (
          <p><Link href={`/usecases/${boss.id}/`}><b><T v={boss.title} /></b></Link> · <span className="small muted"><T v={boss.summary} /></span></p>
        )}
        {games.length > 0 ? (
          <p><Link className="btn primary" href={`/oncall/?act=${act.id}`}>🚨 <T v={{ en: `Take ${games.length} on-call incidents`, zh: `处理 ${games.length} 个值班事件` }} /></Link> <span className="small muted">{games.filter((g) => p.games[g]?.solved).length}/{games.length} <T v={{ en: 'resolved', zh: '已解决' }} /></span></p>
        ) : <p className="small muted"><T v={{ en: 'Study the use case end to end: which app at each step, which object, which action.', zh: '端到端研究这个用例：每一步用哪个应用、哪个对象、哪个操作。' }} /></p>}
      </section>

      {apps.length > 0 && (
        <section className="card">
          <h2>🧩 <T v={{ en: 'Side quests: the apps of this act', zh: '支线任务：本篇的应用' }} /> <span className="small muted">· 15%</span></h2>
          <div className="side-grid">
            {apps.map((a) => {
              const seen = !!p.seenApps[a.id];
              return (
                <Link key={a.id} href={`/apps/${a.id}/`} className={`side-app ${seen ? 'seen' : ''}`}>
                  {a.icon ? <img src={a.icon} alt="" className="app-icon sm" /> : <span className="app-icon sm side-ph">{a.name[0]}</span>}
                  <span style={{ minWidth: 0 }}><b className="small">{a.name}</b><span className="tiny muted" style={{ display: 'block' }}><T v={a.tagline} /></span></span>
                  {seen && <span className="tiny">✓</span>}
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {traps.length > 0 && (
        <section className="card">
          <h2>🪤 <T v={{ en: 'Traps to avoid in this act', zh: '本篇要避开的陷阱' }} /></h2>
          <ul className="small">{traps.map((t, i) => <li key={i}><T v={t} /></li>)}</ul>
        </section>
      )}

      {(launcher.length > 0 || field.length > 0) && (
        <section className="card">
          <h2>🗺️ <T v={{ en: 'Reference for this act', zh: '本篇参考' }} /></h2>
          <div className="row" style={{ gap: 6 }}>
            {launcher.map((l) => <Link key={l.id} href={`/launcher/#${l.id}`} className="chip">🚀 <T v={l.name} /></Link>)}
            {field.map((f) => <Link key={f.id} href={`/field-guide/#${f.id}`} className="chip">🗂️ <T v={f.title} /></Link>)}
            <Link href="/solve/" className="chip">🧭 <T v={{ en: 'Which app do I use?', zh: '该用哪个应用？' }} /></Link>
          </div>
        </section>
      )}

      {act.official.length > 0 && (
        <section className="card">
          <h2>🎓 <T v={{ en: 'Official Palantir training for this act', zh: '本篇对应的 Palantir 官方培训' }} /></h2>
          <div className="col" style={{ gap: 6 }}>
            {act.official.map((o, i) => (
              <a key={i} href={o.url} target="_blank" rel="noreferrer" className="quest-unit">
                <span className="chip">{o.kind}</span><b style={{ flex: 1 }}>{o.title}</b>
                {o.note && <span className="small muted"><T v={o.note} /></span>}
                <span className="tiny muted">{o.foundry ? <T v={{ en: 'needs Foundry', zh: '需要 Foundry' }} /> : <T v={{ en: 'no Foundry needed', zh: '无需 Foundry' }} />} ↗</span>
              </a>
            ))}
          </div>
        </section>
      )}

      <div className="row" style={{ justifyContent: 'space-between' }}>
        {prev ? <Link className="btn" href={`/quest/${prev.id}/`}>← <T v={prev.name} /></Link> : <Link className="btn" href="/quest/">← <T v={{ en: 'Quest map', zh: '任务地图' }} /></Link>}
        {next && <Link className="btn primary" href={`/quest/${next.id}/`}><T v={next.name} /> →</Link>}
      </div>
    </div>
  );
}
