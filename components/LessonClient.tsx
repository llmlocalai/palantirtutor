'use client';
// One Palantir 101 lesson: tabs for the lesson text, process maps, key points and comparisons,
// a worked scenario, the two-host audio lesson, flashcards, knowledge checks and a matching game.
import Link from 'next/link';
import { useEffect, useState } from 'react';
import type { Bi, Check, Lesson, LessonMeta } from '@/lib/types';
import { shot } from '@/lib/media';
import { useGame } from '@/lib/store';
import { useHydrated } from '@/lib/useHydrated';
import { T, useLang, pick } from '@/lib/i18n';
import { track as logEvent } from '@/lib/events';
import { BiRich, Ring, LETTERS } from './ui';
import Diagram from './Diagram';
import AudioLesson from './AudioLesson';
import Flashcards from './Flashcards';
import MatchGame from './MatchGame';

type Tab = 'learn' | 'visual' | 'compare' | 'scenario' | 'audio' | 'cards' | 'check' | 'match';
const TABS: { id: Tab; ico: string; label: { en: string; zh: string } }[] = [
  { id: 'learn', ico: '📖', label: { en: 'Lesson', zh: '课程' } },
  { id: 'visual', ico: '🗺️', label: { en: 'Process maps', zh: '流程图' } },
  { id: 'compare', ico: '⚖️', label: { en: 'Key points & comparisons', zh: '要点与对比' } },
  { id: 'scenario', ico: '🧭', label: { en: 'Worked scenario', zh: '实战场景' } },
  { id: 'audio', ico: '🎧', label: { en: 'Audio lesson', zh: '音频课' } },
  { id: 'cards', ico: '🃏', label: { en: 'Flashcards', zh: '抽认卡' } },
  { id: 'check', ico: '✅', label: { en: 'Knowledge check', zh: '知识检查' } },
  { id: 'match', ico: '🧩', label: { en: 'Match game', zh: '配对游戏' } },
];

export interface TrackInfo { base: string; icon: string; name: Bi; unit: Bi; nextHref: string; nextLabel: Bi }
export const TRACK_101: TrackInfo = { base: '/101/', icon: '🧱', name: { en: 'Palantir 101', zh: 'Palantir 入门 101' }, unit: { en: 'Lesson', zh: '第' }, nextHref: '/playbook/', nextLabel: { en: "Continue to the Builder's Playbook", zh: '继续学习构建者手册' } };

export default function LessonClient({ lesson, names, all, track = TRACK_101 }: { lesson: Lesson; names: Record<string, string>; all: LessonMeta[]; track?: TrackInfo }) {
  const h = useHydrated();
  const lang = useLang();
  const s = useGame();
  const [tab, setTab] = useState<Tab>('learn');
  const prog = h ? s.lessons[lesson.id] : undefined;
  const read = prog?.read ?? [];
  const idx = all.findIndex((l) => l.id === lesson.id);
  const prev = all[idx - 1]; const next = all[idx + 1];
  useEffect(() => { s.setLesson(lesson.id, {}); logEvent('lesson-open', lesson.id); }, [lesson.id]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { const t = new URL(location.href).searchParams.get('tab') as Tab | null; if (t && TABS.some((x) => x.id === t)) setTab(t); }, []);
  useEffect(() => { const hs = decodeURIComponent(location.hash.slice(1)); if (!hs) return; const t = setTimeout(() => document.getElementById(hs)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 350); return () => clearTimeout(t); }, [tab]);
  const checksOk = Object.values(prog?.checks ?? {}).filter(Boolean).length;
  const pct = lesson.sections.length ? read.length / lesson.sections.length : 0;
  const maps = [lesson.diagram, ...(lesson.maps ?? [])].filter((d) => d?.nodes?.length);

  return (
    <div>
      <header className="world" style={{ minHeight: 0, marginBottom: 16 }}>
        <div className="w-orb" />
        <div className="row tiny">
          <Link href={track.base} className="chip dchip">{track.icon} <T v={track.name} /></Link>
          <span className="chip"><T v={{ en: `${track.unit.en} ${lesson.order} of ${all.length}`, zh: `第 ${lesson.order} 章，共 ${all.length} 章` }} /></span>
          <span className="chip">⏱ <T v={{ en: `${lesson.minutes} min`, zh: `${lesson.minutes} 分钟` }} /></span>
          <span className="chip">{lesson.sections.length} <T v={{ en: 'sections', zh: '个小节' }} /></span>
        </div>
        <h1 style={{ margin: '6px 0 0' }}><T v={lesson.title} /></h1>
        <div className="muted"><BiRich v={lesson.summary} /></div>
      </header>

      <div className="lesson-layout">
        <div className="col" style={{ gap: 16, minWidth: 0 }}>
          <div className="tabs" role="tablist" aria-label="Lesson sections"
            onKeyDown={(e) => {
              // Arrow keys move between tabs, as screen-reader users expect from a tablist.
              if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
              const tabs = Array.from(e.currentTarget.querySelectorAll<HTMLButtonElement>('[role=tab]'));
              const k = tabs.indexOf(document.activeElement as HTMLButtonElement); if (k < 0) return;
              const n = tabs[(k + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length]; n.focus(); n.click();
            }}>
            {TABS.filter((t) => t.id !== 'audio' || lesson.podcast.length).map((t) => <button key={t.id} role="tab" aria-selected={tab === t.id} className={`tab ${tab === t.id ? 'on' : ''}`} onClick={() => { setTab(t.id); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>{t.ico} <T v={t.label} /></button>)}
          </div>

          {tab === 'learn' && <>
            <div className="card">
              <div className="eyebrow">🎯 <T v={{ en: 'You will be able to', zh: '学完你将能够' }} /></div>
              <ul style={{ margin: '8px 0 0', paddingLeft: 18 }}>{lesson.objectives.map((o, i) => <li key={i}><T v={o} /></li>)}</ul>
            </div>
            {lesson.sections.map((sec, i) => {
              const done = read.includes(sec.id);
              return (
                <section key={sec.id} id={sec.id} className={`card sec-card ${done ? 'read' : ''}`}>
                  <div className="row between" style={{ marginBottom: 8 }}>
                    <h2 style={{ margin: 0 }}>{i + 1}. <T v={sec.heading} /></h2>
                    {done && <span className="chip ok">✓ <T v={{ en: 'Read', zh: '已读' }} /></span>}
                  </div>
                  <BiRich v={sec.body} />
                  {sec.image && <figure className="shot sec-fig">
                    <a href={shot(sec.image)} target="_blank" rel="noreferrer"><img src={shot(sec.image)} alt={sec.caption ? pick(sec.caption, lang) : ''} loading="lazy" /></a>
                    {sec.caption && <figcaption className="tiny muted"><T v={sec.caption} /></figcaption>}
                  </figure>}
                  {!done && <button className="btn sm" onClick={() => s.readSection(lesson.id, sec.id)}>✓ <T v={{ en: 'Got it (+10 XP)', zh: '已掌握（+10 经验）' }} /></button>}
                </section>
              );
            })}
          </>}

          {tab === 'visual' && <div className="col" style={{ gap: 16 }}>
            {maps.map((m, mi) => (
              <div key={mi} className="card">
                <h2><T v={m.title} /></h2>
                <Diagram d={m} names={names} />
              </div>
            ))}
            <Link className="small" href="/map/" style={{ color: 'var(--accent)' }}><T v={{ en: 'See how all the apps connect on the app map →', zh: '在应用关系图中查看所有应用如何连接 →' }} /></Link>
          </div>}

          {tab === 'compare' && <>
            <div className="card">
              <h2>🔑 <T v={{ en: 'Key points to remember', zh: '必须记住的要点' }} /></h2>
              <div className="col" style={{ gap: 8 }}>{lesson.keyPoints.map((k, i) => <div key={i} className="kp"><span className="n">{i + 1}</span><span><T v={k} /></span></div>)}</div>
            </div>
            {lesson.comparisons.map((c, ci) => (
              <div key={ci} className="card">
                <h3>⚖️ <T v={c.title} /></h3>
                <div className="table-wrap"><table className="cmp">
                  <thead><tr>{c.columns.map((col, i) => <th key={i}><T v={col} /></th>)}</tr></thead>
                  <tbody>{c.rows.map((r, ri) => <tr key={ri}>{r.cells.map((cell, i) => <td key={i}><T v={cell} /></td>)}</tr>)}</tbody>
                </table></div>
              </div>
            ))}
            <div className="card">
              <h2>⚠️ <T v={{ en: 'Common confusions, cleared up', zh: '常见困惑与澄清' }} /></h2>
              <div className="col" style={{ gap: 8 }}>{lesson.traps.map((t, i) => <div key={i} className="kp trap"><span className="n" style={{ ['--c' as string]: 'var(--bad)' }}>!</span><span><T v={t} /></span></div>)}</div>
            </div>
          </>}

          {tab === 'scenario' && <div className="card pad-lg">
            <div className="eyebrow">🧭 <T v={{ en: 'Worked scenario', zh: '实战场景' }} /></div>
            <h2><T v={lesson.scenario.title} /></h2>
            <BiRich v={lesson.scenario.context} />
            <ol className="col" style={{ paddingLeft: 0, listStyle: 'none', gap: 10, marginTop: 14 }}>
              {lesson.scenario.walkthrough.map((st, i) => <li key={i} className="kp"><span className="n">{i + 1}</span><span><T v={st} /></span></li>)}
            </ol>
          </div>}

          {tab === 'audio' && <div className="card pad-lg"><AudioLesson id={lesson.id} lines={lesson.podcast} onComplete={() => { if (!prog?.podcast) s.addXp(20, 'Episode finished · 收听完成'); s.setLesson(lesson.id, { podcast: true }); }} /></div>}
          {tab === 'cards' && <div className="card pad-lg"><Flashcards cards={lesson.flashcards} /></div>}
          {tab === 'check' && <Checks checks={lesson.checks} progKey={lesson.id} />}
          {tab === 'match' && <div className="card pad-lg"><MatchGame pairs={lesson.match} onFinish={(sc) => s.setLesson(lesson.id, { match: Math.max(1, sc, prog?.match ?? 0) })} /></div>}

          <div className="row between" style={{ marginTop: 6 }}>
            {prev ? <Link className="btn" href={`${track.base}${prev.id}/`}>← <T v={prev.title} /></Link> : <span />}
            {next ? <Link className="btn primary" href={`${track.base}${next.id}/`}><T v={next.title} /> →</Link> : <Link className="btn primary" href={track.nextHref}><T v={track.nextLabel} /> →</Link>}
          </div>
        </div>

        <aside className="lesson-aside">
          <div className="card" style={{ textAlign: 'center' }}>
            <Ring value={pct} size={110}><b style={{ fontSize: '1.3rem' }}>{Math.round(pct * 100)}%</b><div className="tiny muted"><T v={{ en: 'read', zh: '已读' }} /></div></Ring>
            <div className="row tiny" style={{ justifyContent: 'center', marginTop: 10 }}>
              <span className="chip">📖 {read.length}/{lesson.sections.length}</span>
              <span className="chip">✅ {checksOk}/{lesson.checks.length}</span>
              <span className={`chip ${prog?.podcast ? 'ok' : ''}`}>🎧 {prog?.podcast ? '✓' : '—'}</span>
              <span className={`chip ${prog?.match ? 'ok' : ''}`}>🧩 {prog?.match ?? '—'}</span>
            </div>
          </div>
          {tab === 'learn' && <div className="card">
            <div className="eyebrow"><T v={{ en: 'Sections', zh: '小节' }} /></div>
            <div className="col" style={{ gap: 4, marginTop: 8 }}>{lesson.sections.map((sec, i) => <a key={sec.id} href={`#${sec.id}`} className="small" style={{ color: read.includes(sec.id) ? 'var(--ok)' : 'var(--text-2)' }}>{read.includes(sec.id) ? '✓' : `${i + 1}.`} {pick(sec.heading, lang)}</a>)}</div>
          </div>}
          <div className="card">
            <div className="eyebrow">🧩 <T v={{ en: 'Apps in this lesson', zh: '本课涉及的应用' }} /></div>
            <div className="row" style={{ marginTop: 8, gap: 6 }}>{lesson.apps.map((id) => <Link key={id} href={`/apps/${id}/`} className="chip">{names[id] ?? id}</Link>)}</div>
          </div>
          <details className="card">
            <summary className="eyebrow" style={{ cursor: 'pointer' }}><T v={{ en: `Sources (${lesson.sources.length})`, zh: `来源（${lesson.sources.length}）` }} /></summary>
            <ul className="tiny" style={{ paddingLeft: 16, margin: '8px 0 0' }}>{lesson.sources.map((x, i) => <li key={i}><a href={x.url} target="_blank" rel="noreferrer" style={{ textDecoration: 'underline' }}>{x.title}</a></li>)}</ul>
          </details>
          <Link className="btn block" href={`/tutor/?task=${lesson.id}`}>🤖 <T v={{ en: 'Ask the tutor about this lesson', zh: '就本课请教 AI 导师' }} /></Link>
        </aside>
      </div>
    </div>
  );
}

export function Checks({ checks, progKey }: { checks: Check[]; progKey: string }) {
  const setCheck = useGame((s) => s.setCheck);
  const [picks, setPicks] = useState<Record<number, number>>({});
  return (
    <div className="col" style={{ gap: 14 }}>
      {checks.map((c, i) => {
        const p = picks[i]; const shown = p != null;
        return (
          <div key={i} className="card">
            <div className="eyebrow"><T v={{ en: `Check ${i + 1}`, zh: `检查 ${i + 1}` }} /></div>
            <h3 style={{ marginTop: 6 }}><T v={c.q} /></h3>
            <div className="col" style={{ gap: 8 }}>
              {c.options.map((o, oi) => (
                <button key={oi} className={`opt ${shown ? (oi === c.answer ? 'right' : oi === p ? 'wrong' : '') : ''}`} disabled={shown}
                  onClick={() => { setPicks({ ...picks, [i]: oi }); setCheck(progKey, String(i), oi === c.answer); }}>
                  <span className="letter">{LETTERS[oi]}</span><span><T v={o} /></span>
                </button>
              ))}
            </div>
            {shown && <div className={`feedback ${p === c.answer ? 'ok' : 'bad'}`} style={{ marginTop: 10 }}><T v={c.why} /></div>}
            {shown && <button className="btn ghost sm" style={{ marginTop: 8 }} onClick={() => { const n = { ...picks }; delete n[i]; setPicks(n); }}>↺ <T v={{ en: 'Try again', zh: '再试一次' }} /></button>}
          </div>
        );
      })}
    </div>
  );
}
