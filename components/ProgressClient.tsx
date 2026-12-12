'use client';
// Progress & profile: account and sync, level, lessons read, apps explored by family, recent activity, data export.
import Link from 'next/link';
import { useEffect, useState } from 'react';
import type { Act, AppMeta, Category, LessonMeta, QuestIndex } from '@/lib/types';
import ProgressQuest from './ProgressQuest';
import { useGame, levelOf, today } from '@/lib/store';
import { useHydrated } from '@/lib/useHydrated';
import { T } from '@/lib/i18n';
import { getMe, onStatus, type Me, type SyncStatus } from '@/lib/sync';
import { Bar, Ring } from './ui';

const AUTH_MSG: Record<string, { en: string; zh: string }> = {
  ok: { en: 'Signed in. Your progress now syncs to your account.', zh: '已登录，学习进度将同步到你的账户。' },
  out: { en: 'Signed out. Progress stays in this browser.', zh: '已退出，进度保留在此浏览器中。' },
  'not-configured': { en: 'GitHub sign-in is not configured on this deployment yet.', zh: '此部署尚未配置 GitHub 登录。' },
  denied: { en: 'This GitHub account is not on the allow-list.', zh: '该 GitHub 账户不在允许名单中。' },
  'not-allowed': { en: 'This GitHub account is not on the allow-list.', zh: '该 GitHub 账户不在允许名单中。' },
};

const SYNC: Record<string, { en: string; zh: string }> = {
  idle: { en: 'synced', zh: '已同步' }, saving: { en: 'saving…', zh: '保存中…' }, saved: { en: 'saved', zh: '已保存' },
  error: { en: 'sync unavailable', zh: '同步不可用' }, offline: { en: 'offline', zh: '离线' },
};

function Account() {
  const [me, setMe] = useState<Me | null>(null); const [st, setSt] = useState<SyncStatus>('idle'); const [msg, setMsg] = useState<string | null>(null);
  useEffect(() => { getMe().then(setMe); const off = onStatus(setSt); setMsg(new URL(location.href).searchParams.get('auth')); return off; }, []);
  const m = msg ? AUTH_MSG[msg] ?? { en: `Sign-in did not complete (${msg}).`, zh: `登录未完成（${msg}）。` } : null;
  return (
    <div className="card col" style={{ gap: 10 }}>
      <h3 style={{ margin: 0 }}>👤 <T v={{ en: 'Account & sync', zh: '账户与同步' }} /></h3>
      {m && <div className={`chip ${msg === 'ok' || msg === 'out' ? 'ok' : 'warn'}`} style={{ whiteSpace: 'normal' }}><T v={m} /></div>}
      {me?.user ? <>
        <div className="row">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={me.user.avatar} alt="" width={40} height={40} style={{ borderRadius: 999 }} /><div><b>@{me.user.login}</b><div className="tiny muted"><T v={{ en: 'Signed in with GitHub', zh: '已通过 GitHub 登录' }} /> · <T v={SYNC[st] ?? { en: st, zh: st }} /></div></div></div>
        <a className="btn sm" href="/api/auth/logout/"><T v={{ en: 'Sign out', zh: '退出登录' }} /></a>
      </> : <>
        <p className="small muted" style={{ margin: 0 }}><T v={{ en: 'Progress is saved in this browser. Sign in with GitHub to keep it on your account across devices.', zh: '进度保存在当前浏览器。使用 GitHub 登录即可在多设备间同步。' }} /></p>
        {me?.configured === false ? <span className="tiny dim"><T v={{ en: 'Sign-in is not configured on this deployment.', zh: '此部署未配置登录。' }} /></span> : <a className="btn primary sm" href="/api/auth/login/">🐙 <T v={{ en: 'Sign in with GitHub', zh: '使用 GitHub 登录' }} /></a>}
      </>}
    </div>
  );
}


const KEY = 'palantir-tutor';
export default function ProgressClient({ lessons, apps, cats, acts, ix, playbook }: { lessons: LessonMeta[]; apps: AppMeta[]; cats: Category[]; acts: Act[]; ix: QuestIndex; playbook: LessonMeta[] }) {
  const h = useHydrated(); const s = useGame();
  const lv = levelOf(h ? s.xp : 0);
  const days: { date: string; v: number }[] = [];
  // Dates come from the visitor's clock, so the grid is built only after hydration (the page is prerendered).
  if (h) for (let i = 83; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); const k = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; const r = k === today() ? s.day : s.history[k]; days.push({ date: k, v: h && r ? r.cards + r.checks + r.sections * 2 : 0 }); }
  const seen = h ? s.seenApps : {};
  const exportData = () => { const b = new Blob([localStorage.getItem(KEY) ?? '{}'], { type: 'application/json' }); const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = `palantir-tutor-progress-${today()}.json`; a.click(); };
  const importData = (f: File) => f.text().then((t) => { JSON.parse(t); localStorage.setItem(KEY, t); location.reload(); }).catch(() => alert('Invalid file · 文件无效'));
  return (
    <div className="stack">
      <div className="grid prog-top">
        <div className="card pad-lg row" style={{ gap: 24, alignItems: 'center' }}>
          <Ring value={lv.pct} size={140} stroke={12}><b style={{ fontSize: '1.7rem' }}>Lv {lv.level}</b><span className="tiny muted">{h ? s.xp : 0} XP</span></Ring>
          <div className="col" style={{ gap: 6 }}>
            <h3 style={{ margin: 0 }}><T v={{ en: lv.en, zh: lv.zh }} /></h3>
            {lv.next && <span className="small muted"><T v={{ en: `${lv.next.xp - (h ? s.xp : 0)} XP to ${lv.next.en}`, zh: `距离「${lv.next.zh}」还差 ${lv.next.xp - (h ? s.xp : 0)} 经验` }} /></span>}
            <span className="chip">🔥 <T v={{ en: `${h ? s.streak : 0}-day streak (best ${h ? s.best : 0})`, zh: `连续学习 ${h ? s.streak : 0} 天（最佳 ${h ? s.best : 0}）` }} /></span>
          </div>
        </div>
        <Account />
      </div>
      <ProgressQuest acts={acts} ix={ix} playbook={playbook} />
      <div className="card">
        <h3>🧱 <T v={{ en: 'Palantir 101 lessons', zh: 'Palantir 101 课程' }} /></h3>
        <div className="col" style={{ gap: 8 }}>{lessons.map((l) => { const r = h ? s.lessons[l.id]?.read.length ?? 0 : 0; return (
          <Link key={l.id} href={`/101/${l.id}/`} className="prog-row"><span className="prog-label small">{l.order}. <T v={l.title} /></span><span className="prog-bar"><Bar value={l.sections ? r / l.sections : 0} /></span><span className="prog-meta tiny dim">{r}/{l.sections}</span></Link>); })}</div>
      </div>
      <div className="card">
        <h3>🧩 <T v={{ en: 'Apps explored, by family', zh: '按类别统计已探索的应用' }} /></h3>
        <div className="col" style={{ gap: 8 }}>{cats.map((c) => { const all = apps.filter((a) => a.category === c.id); const n = all.filter((a) => seen[a.id]).length; return (
          <Link key={c.id} href={`/apps/?cat=${c.id}`} className="prog-row"><span className="prog-label small"><T v={c} /></span><span className="prog-bar"><Bar value={all.length ? n / all.length : 0} color={c.color} /></span><span className="prog-meta tiny dim">{n}/{all.length}</span></Link>); })}</div>
      </div>
      <div className="card">
        <h3>📅 <T v={{ en: 'Last 12 weeks', zh: '最近 12 周' }} /></h3>
        <div className="heat">{days.map((d) => <i key={d.date} title={`${d.date}: ${d.v}`} style={{ opacity: d.v ? Math.min(1, 0.25 + d.v / 30) : 0.08 }} />)}</div>
      </div>
      <div className="card row">
        <button className="btn sm" onClick={exportData}>⬇ <T v={{ en: 'Export progress', zh: '导出进度' }} /></button>
        <label className="btn sm">⬆ <T v={{ en: 'Import', zh: '导入' }} /><input type="file" accept="application/json" hidden onChange={(e) => e.target.files?.[0] && importData(e.target.files[0])} /></label>
        <button className="btn sm ghost" onClick={() => { if (confirm(s.lang === 'zh' ? '确定重置此浏览器中的全部进度？' : 'Reset all progress in this browser?')) s.reset(); }}>↺ <T v={{ en: 'Reset', zh: '重置' }} /></button>
      </div>
    </div>
  );
}
