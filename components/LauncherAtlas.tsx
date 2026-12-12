'use client';
// The Foundry app launcher as a study map: sections in launcher order, real icons, memory aids and an icon quiz.
import Link from 'next/link';
import { useMemo, useState } from 'react';
import type { LauncherApp, LauncherData } from '@/lib/types';
import { T, pick, useLang } from '@/lib/i18n';
import { shot } from '@/lib/media';
import { BiRich } from './ui';

const icon = (a: LauncherApp) => `/icons/${a.launcher}.png`;

function IconQuiz({ apps }: { apps: LauncherApp[] }) {
  const lang = useLang();
  const [seed, setSeed] = useState(0);
  const [chosen, setChosen] = useState<string | null>(null);
  const [score, setScore] = useState({ right: 0, total: 0 });
  const round = useMemo(() => {
    const r = (n: number) => Math.floor(((Math.sin(seed * 9301 + n * 49297) + 1) / 2) * 1e6) % apps.length;
    const answer = apps[r(1)];
    const opts = new Set([answer.launcher]);
    for (let k = 2; opts.size < 4 && k < 40; k++) opts.add(apps[r(k)].launcher);
    const list = [...opts].map((id) => apps.find((a) => a.launcher === id)!);
    return { answer, options: list.sort((a, b) => a.name.localeCompare(b.name)) };
  }, [seed, apps]);
  const answer = (id: string) => {
    if (chosen) return;
    setChosen(id);
    setScore((s) => ({ right: s.right + (id === round.answer.launcher ? 1 : 0), total: s.total + 1 }));
  };
  return (
    <section className="card" id="quiz">
      <h2>🎯 <T v={{ en: 'Icon quiz: name that app', zh: '图标测验：说出应用名' }} /></h2>
      <p className="small muted"><T v={{ en: 'In production you often see only an icon in a project or a breadcrumb. Train your eye until every icon names itself.', zh: '在生产环境中，你常常只能在项目或路径中看到一个图标。练到每个图标一眼就能叫出名字。' }} /></p>
      <div className="quiz-row">
        <img src={icon(round.answer)} alt="" className="app-icon xl" />
        <div className="col" style={{ gap: 8, flex: 1 }}>
          {round.options.map((o) => {
            const state = !chosen ? '' : o.launcher === round.answer.launcher ? 'ok' : o.launcher === chosen ? 'bad' : '';
            return <button key={o.launcher} className={`btn quiz-opt ${state}`} onClick={() => answer(o.launcher)}>{o.name}</button>;
          })}
        </div>
      </div>
      {chosen && (
        <div className="callout" style={{ marginTop: 10 }}>
          <b>{round.answer.name}</b> · <T v={round.answer.iconCue} />
          <div className="row" style={{ marginTop: 8 }}>
            <button className="btn primary sm" onClick={() => { setChosen(null); setSeed((s) => s + 1); }}><T v={{ en: 'Next icon', zh: '下一个' }} /></button>
            <span className="small muted">{score.right}/{score.total}</span>
          </div>
        </div>
      )}
      <span className="sr-only">{pick({ en: 'quiz', zh: '测验' }, lang)}</span>
    </section>
  );
}

export default function LauncherAtlas({ data, names }: { data: LauncherData; names: Record<string, string> }) {
  const all = data.sections.flatMap((s) => s.apps);
  const byLauncher = Object.fromEntries(all.map((a) => [a.launcher, a]));
  if (!data.sections.length) return <p className="muted"><T v={{ en: 'The launcher atlas is being written.', zh: '启动器图鉴正在编写中。' }} /></p>;
  return (
    <div className="launcher">
      <aside className="launcher-nav no-print">
        <div className="eyebrow"><T v={{ en: 'Platform apps', zh: '平台应用' }} /></div>
        {data.sections.map((s) => (
          <a key={s.id} href={`#${s.id}`} className="launcher-link"><T v={s.name} /><span className="muted">{s.apps.length}</span></a>
        ))}
        <a href="#families" className="launcher-link"><T v={{ en: 'Icon families', zh: '图标家族' }} /></a>
        <a href="#quiz" className="launcher-link"><T v={{ en: 'Icon quiz', zh: '图标测验' }} /></a>
      </aside>
      <div className="col" style={{ gap: 16, minWidth: 0 }}>
        <section className="card"><BiRich v={data.intro} /></section>
        {data.sections.map((s, i) => (
          <section key={s.id} id={s.id} className="card launcher-section">
            <div className="eyebrow">{i + 1} / {data.sections.length}</div>
            <h2 style={{ marginTop: 4 }}><T v={s.name} /> <span className="muted small">· {s.apps.length}</span></h2>
            <div className="memory" style={{ margin: '8px 0' }}>
              <div className="la-analogy"><T v={s.analogy} /></div>
              <div className="small" style={{ marginTop: 6 }}>🧠 <b><T v={{ en: 'Remember the section: ', zh: '分区记忆：' }} /></b><T v={s.mnemonic} /></div>
            </div>
            <div className="launcher-shots">
              {s.shots.map((src) => (
                <a key={src} href={shot(src)} target="_blank" rel="noreferrer" className="shot"><img src={shot(src)} alt={`${pick(s.name, 'en')} in the Foundry app launcher`} loading="lazy" /></a>
              ))}
            </div>
            <details className="launcher-depth" open={i === 0}>
              <summary><T v={{ en: 'In depth: how this section works', zh: '深入：这个分区如何运作' }} /></summary>
              <BiRich v={s.depth} />
            </details>
            <div className="launcher-apps">
              {s.apps.map((a) => (
                <div key={a.launcher} className="launcher-app">
                  <img src={icon(a)} alt="" className="app-icon" />
                  <div style={{ minWidth: 0 }}>
                    <div className="row" style={{ gap: 8, alignItems: 'baseline' }}>
                      <Link href={`/apps/${a.app}/`} className="la-name">{a.name}</Link>
                      {names[a.app] && names[a.app] !== a.name && <span className="tiny muted">→ {names[a.app]}</span>}
                    </div>
                    <div className="small muted"><T v={a.desc} /></div>
                    <dl className="la-facts">
                      <dt>💡</dt><dd><T v={a.analogy} /></dd>
                      <dt>👁️</dt><dd><T v={a.iconCue} /></dd>
                      <dt>🛠️</dt><dd><T v={a.useFor} /></dd>
                      <dt>🔎</dt><dd><T v={a.spot} /></dd>
                    </dl>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
        <section className="card" id="families">
          <h2>🎨 <T v={{ en: 'Icon families: remember icons by colour and shape', zh: '图标家族：按颜色和形状记图标' }} /></h2>
          {data.iconFamilies.map((f, k) => (
            <div key={k} className="family">
              <div><b><T v={f.name} /></b> · <span className="small muted"><T v={f.rule} /></span></div>
              <div className="row" style={{ gap: 10, marginTop: 6 }}>
                {f.apps.filter((id) => byLauncher[id]).map((id) => (
                  <Link key={id} href={`/apps/${byLauncher[id].app}/`} className="family-icon" title={byLauncher[id].name}>
                    <img src={`/icons/${id}.png`} alt="" className="app-icon sm" /><span className="tiny">{byLauncher[id].name}</span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </section>
        <IconQuiz apps={all} />
        <section className="card">
          <h3><T v={{ en: 'All 66 icons at a glance', zh: '66 个图标一览' }} /></h3>
          <div className="icon-wall">
            {all.map((a) => <Link key={a.launcher} href={`/apps/${a.app}/`} title={a.name} className="family-icon"><img src={icon(a)} alt="" className="app-icon sm" /><span className="tiny">{a.name}</span></Link>)}
          </div>
        </section>
      </div>
    </div>
  );
}
