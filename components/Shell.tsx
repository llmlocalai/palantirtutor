'use client';
// App chrome: top bar (brand, four dropdown menus, one compact progress chip, language, theme, account),
// breadcrumbs, a slide-down menu on tablets and phones, a phone tab bar, and toasts.
// The top bar measures itself and steps down to a more compact layout whenever its contents would not fit,
// so it never overflows at any window width, zoom level or language.
import Link from 'next/link';
import SiteSearch from './SiteSearch';
import { usePathname } from 'next/navigation';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useGame, levelOf } from '@/lib/store';
import { useHydrated } from '@/lib/useHydrated';
import { T, UI, useLang } from '@/lib/i18n';
import { getMe, type Me } from '@/lib/sync';
import type { Bi } from '@/lib/types';

type NavItem = { href: string; ico: string; label: Bi; desc: Bi };
type NavGroup = { group: Bi; ico: string; items: NavItem[] };
// Four groups that follow the learner's path: where you are, what to learn (in order), how to train, what to look up.
export const NAV: NavGroup[] = [
  { group: { en: 'Start', zh: '开始' }, ico: '🧭', items: [
    { href: '/', ico: '🏠', label: UI.home, desc: { en: 'Where you are and where to begin', zh: '当前进度与起点' } },
    { href: '/quest/', ico: '🗺️', label: { en: 'The SME quest', zh: '专家之路' }, desc: { en: 'Nine acts from newcomer to hands-on Foundry SME, with labs and bosses', zh: '从新手到动手型 Foundry 专家的九个篇章，含实验与 Boss 关' } },
    { href: '/progress/', ico: '📈', label: UI.progress, desc: { en: 'What you have read, reviewed and explored', zh: '已读、已复习和已探索的内容' } },
  ] },
  { group: { en: 'Learn', zh: '学习' }, ico: '📚', items: [
    { href: '/101/', ico: '🧱', label: { en: 'Palantir 101', zh: 'Palantir 入门 101' }, desc: { en: '12 lessons from "what is Palantir" to production', zh: '12 节课，从“Palantir 是什么”到上线' } },
    { href: '/playbook/', ico: '🏗️', label: { en: "Builder's Playbook", zh: '构建者手册' }, desc: { en: '14 chapters: how Palantir builders think, two capstones, AI FDE, FDE habits', zh: '14 章：Palantir 构建者如何思考、两个毕业项目、AI FDE、FDE 习惯' } },
    { href: '/launcher/', ico: '🚀', label: { en: 'Launcher atlas', zh: '启动器图鉴' }, desc: { en: "Foundry's own app launcher, section by section, with real icons", zh: '按 Foundry 自带启动器的分区逐一讲解，配真实图标' } },
    { href: '/apps/', ico: '🧩', label: { en: 'App atlas', zh: '应用图鉴' }, desc: { en: 'Every app as a chapter: what, how, with what, production', zh: '每个应用一章：是什么、怎么用、与谁搭配、如何上生产' } },
    { href: '/usecases/', ico: '🏭', label: { en: 'Use cases', zh: '用例' }, desc: { en: 'End-to-end stories with process maps (the quest bosses)', zh: '端到端案例与流程图（任务的 Boss 关）' } },
    { href: '/compare/', ico: '⚖️', label: { en: 'Compare', zh: '对比' }, desc: { en: 'Palantir vs Databricks, UiPath, Snowflake, Fabric and more', zh: 'Palantir 与 Databricks、UiPath、Snowflake、Fabric 等对比' } },
    { href: '/listen/', ico: '🎧', label: UI.listen, desc: { en: 'Two-host audio lessons', zh: '双人对话音频课' } },
    { href: '/tutor/', ico: '🤖', label: UI.tutor, desc: { en: 'Ask the AI tutor', zh: '向 AI 导师提问' } },
  ] },
  { group: { en: 'Practice', zh: '练习' }, ico: '🎯', items: [
    { href: '/review/', ico: '🔁', label: { en: 'Practice and review', zh: '练习与复习' }, desc: { en: 'Missed checks, due cards and the games in one place', zh: '错题、到期卡片和游戏都在这里' } },
    { href: '/oncall/', ico: '🚨', label: { en: 'On-call incidents', zh: '值班事件' }, desc: { en: 'Diagnose broken builds, access and AI problems against the clock', zh: '限时诊断构建失败、权限和 AI 问题' } },
    { href: '/pick/', ico: '🎲', label: { en: 'Pick the app', zh: '选对应用' }, desc: { en: 'Ten requests, 30 build days, every wrong pick costs', zh: '十个需求、30 个构建日，选错就扣天数' } },
    { href: '/flashcards/', ico: '🃏', label: UI.cards, desc: { en: 'Spaced-repetition cards from lessons, playbook and apps', zh: '来自课程、手册和应用的间隔重复卡片' } },
    { href: '/solve/', ico: '🧭', label: { en: 'Which app do I use?', zh: '该用哪个应用？' }, desc: { en: 'Start from a need, get the app and the exact feature', zh: '从需求出发，得到应用和具体功能' } },
    { href: '/quiz/', ico: '✅', label: { en: 'Quiz', zh: '测验' }, desc: { en: 'Scenario checks from lessons, playbook and apps', zh: '来自课程、手册和应用的场景题' } },
  ] },
  { group: { en: 'Reference', zh: '参考' }, ico: '📖', items: [
    { href: '/field-guide/', ico: '🗂️', label: { en: 'Field guide', zh: '实战手册' }, desc: { en: 'Cheat cards for production: files, finding things, reverse-engineering, go-live', zh: '生产环境速查卡：文件、查找、逆向、上线' } },
    { href: '/cheatsheet/', ico: '🧠', label: { en: 'Cheat sheet', zh: '速记表' }, desc: { en: 'Every app on one page with its memory hook', zh: '一页看全所有应用及其记忆口诀' } },
    { href: '/map/', ico: '🕸️', label: UI.map, desc: { en: 'How every app connects', zh: '所有应用如何相互连接' } },
    { href: '/glossary/', ico: '📖', label: UI.glossary, desc: { en: 'Bilingual Palantir terms', zh: '双语 Palantir 术语' } },
    { href: '/sources/', ico: '🔗', label: UI.sources, desc: { en: 'Palantir documentation and references used', zh: '使用的 Palantir 文档与参考资料' } },
  ] },
];
const isActive = (path: string, href: string) => (href === '/' ? path === '/' : path === href.replace(/\/$/, '') || path.startsWith(href));
// Routes that belong to a section without being a menu item (for breadcrumbs and the active menu).
const ALIAS: { prefix: string; href: string }[] = [{ prefix: '/quest/a', href: '/quest/' }];
function sectionOf(path: string): { group: NavGroup; item: NavItem } | null {
  const p = ALIAS.find((a) => path.startsWith(a.prefix))?.href ?? path;
  for (const g of NAV) for (const it of g.items) if (it.href !== '/' && isActive(p, it.href)) return { group: g, item: it };
  return null;
}
const MOBILE: { href: string; ico: string; label: Bi }[] = [
  { href: '/', ico: '🏠', label: UI.home }, { href: '/quest/', ico: '🗺️', label: { en: 'Quest', zh: '任务' } },
  { href: '/review/', ico: '🎯', label: UI.practice }, { href: '/progress/', ico: '📈', label: UI.progress },
];

export default function Shell({ children }: { children: React.ReactNode }) {
  const path = usePathname() || '/';
  const [drawer, setDrawer] = useState(false);
  useEffect(() => setDrawer(false), [path]);
  useEffect(() => {
    if (!drawer) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setDrawer(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [drawer]);
  return (
    <div className="app">
      <a className="sr-only" href="#main">Skip to content</a>
      <TopBar path={path} drawer={drawer} onMenu={() => setDrawer((o) => !o)} />
      {drawer && (
        <>
          <div className="scrim" onClick={() => setDrawer(false)} />
          <nav className="drawer" aria-label="Main navigation">
            {NAV.map((g) => (
              <div key={g.group.en} className="drawer-group">
                <div className="nav-group"><span aria-hidden>{g.ico}</span> <T v={g.group} /></div>
                <div className="drawer-items">
                  {g.items.map((it) => <NavLinkItem key={it.href} it={it} path={path} />)}
                </div>
              </div>
            ))}
            <DrawerTheme />
          </nav>
        </>
      )}
      <main className="content" id="main">
        <Crumbs path={path} />
        {children}
      </main>
      <footer className="foot">
        <nav className="sitemap" aria-label="Site map">
          {NAV.map((g) => (
            <div key={g.group.en}>
              <div className="nav-group"><span aria-hidden>{g.ico}</span> <T v={g.group} /></div>
              <ul>{g.items.map((it) => <li key={it.href}><Link href={it.href}>{it.ico} <T v={it.label} /></Link></li>)}</ul>
            </div>
          ))}
        </nav>
        <p className="tiny dim">Internal training aid. Not affiliated with or endorsed by Palantir Technologies. Built from public Palantir documentation. · 内部培训工具，与 Palantir 无隶属关系，内容基于 Palantir 公开文档。</p>
      </footer>
      <nav className="bottomnav" aria-label="Quick navigation">
        {MOBILE.map((it) => (
          <Link key={it.href} href={it.href} className={isActive(path, it.href) ? 'active' : ''}><span className="ico" aria-hidden>{it.ico}</span><T v={it.label} /></Link>
        ))}
        <button type="button" className={drawer ? 'active' : ''} onClick={() => setDrawer((o) => !o)} aria-expanded={drawer}><span className="ico" aria-hidden>{drawer ? '✕' : '☰'}</span><T v={{ en: 'Menu', zh: '菜单' }} /></button>
      </nav>
      <Toasts />
      <ThemeApplier />
    </div>
  );
}

// "Home › Learn › Hands-on labs": where this page sits, with a link back to its section's index page.
function Crumbs({ path }: { path: string }) {
  const sec = sectionOf(path);
  if (!sec) return null;
  const atIndex = path === sec.item.href || path === sec.item.href.replace(/\/$/, '');
  return (
    <nav className="crumbs tiny" aria-label="Breadcrumb">
      <Link href="/"><T v={UI.home} /></Link><span aria-hidden>›</span>
      <span className="dim"><T v={sec.group.group} /></span><span aria-hidden>›</span>
      {atIndex ? <span aria-current="page">{sec.item.ico} <T v={sec.item.label} /></span> : <Link href={sec.item.href}>{sec.item.ico} <T v={sec.item.label} /></Link>}
    </nav>
  );
}

// Theme switch inside the menu drawer, for phones where the top bar has no room for it.
function DrawerTheme() {
  const theme = useGame((s) => s.theme); const set = useGame((s) => s.set); const h = useHydrated();
  return <button className="btn sm drawer-theme" onClick={() => set({ theme: theme === 'dark' ? 'light' : 'dark' })}>{h && theme === 'light' ? '🌙' : '☀️'} <T v={{ en: 'Light / dark', zh: '浅色 / 深色' }} /></button>;
}

function NavLinkItem({ it, path, onPick, menu }: { it: NavItem; path: string; onPick?: () => void; menu?: boolean }) {
  const on = isActive(path, it.href) || sectionOf(path)?.item.href === it.href;
  return (
    <Link href={it.href} className={`menu-item ${on ? 'active' : ''}`} aria-current={on ? 'page' : undefined} onClick={onPick} role={menu ? "menuitem" : undefined}>
      <span className="ico" aria-hidden>{it.ico}</span>
      <span className="menu-text"><b><T v={it.label} /></b><small><T v={it.desc} /></small></span>
    </Link>
  );
}

function NavMenus({ path }: { path: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => setOpen(null), [path]);
  useEffect(() => {
    const onDown = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(null); };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      // Return focus to the menu's button when Escape closes a menu that had focus.
      const btn = ref.current?.querySelector<HTMLElement>('.dd.open .dd-btn');
      if (btn && ref.current?.contains(document.activeElement)) btn.focus();
      setOpen(null);
    };
    document.addEventListener('mousedown', onDown); document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('mousedown', onDown); document.removeEventListener('keydown', onKey); };
  }, []);
  const hover = (i: number | null) => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(i), i === null ? 160 : 60);
  };
  const sec = sectionOf(path);
  return (
    <div className="topnav" ref={ref} role="menubar" aria-label="Main navigation"
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(null); }}>
      {NAV.map((g, i) => {
        const active = path === '/' ? i === 0 : sec?.group === g;
        return (
          <div key={g.group.en} className={`dd ${open === i ? 'open' : ''}`} onMouseEnter={() => hover(i)} onMouseLeave={() => hover(null)}>
            <button className={`dd-btn ${active ? 'active' : ''}`} aria-haspopup="menu" aria-expanded={open === i}
              onClick={() => setOpen(open === i ? null : i)}
              onKeyDown={(e) => { if (e.key === 'ArrowDown') { e.preventDefault(); setOpen(i); setTimeout(() => ref.current?.querySelector<HTMLElement>('.dd.open .menu-item')?.focus(), 0); } }}>
              <T v={g.group} /><span className="caret" aria-hidden>▾</span>
            </button>
            {open === i && (
              <div className={`dd-menu ${i >= NAV.length - 1 ? 'right' : ''} ${g.items.length > 5 ? 'cols' : ''}`} role="menu"
                onKeyDown={(e) => {
                  const items = Array.from(e.currentTarget.querySelectorAll<HTMLElement>('.menu-item'));
                  const k = items.indexOf(document.activeElement as HTMLElement);
                  if (e.key === 'ArrowDown') { e.preventDefault(); items[(k + 1) % items.length]?.focus(); }
                  if (e.key === 'ArrowUp') { e.preventDefault(); items[(k - 1 + items.length) % items.length]?.focus(); }
                }}>
                {g.items.map((it) => <NavLinkItem key={it.href} it={it} path={path} menu onPick={() => setOpen(null)} />)}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

// Steps the top bar down (fit 0 → 4) until nothing overflows: 1 drops the level name and bar, 2 drops the brand
// subtitle and XP label, 3 folds the menus into the ☰ button, 4 drops the brand name. Re-measured on resize and language change.
const MAX_FIT = 5;
function useFit(ref: React.RefObject<HTMLElement | null>, deps: unknown[]) {
  useLayoutEffect(() => {
    const el = ref.current; if (!el) return;
    const measure = () => {
      let f = 0; el.dataset.fit = '0';
      while (f < MAX_FIT && el.scrollWidth > el.clientWidth + 1) { f += 1; el.dataset.fit = String(f); }
    };
    measure();
    const ro = new ResizeObserver(() => measure());
    ro.observe(el);
    return () => ro.disconnect();
  }, deps); // eslint-disable-line react-hooks/exhaustive-deps
}

function TopBar({ path, drawer, onMenu }: { path: string; drawer: boolean; onMenu: () => void }) {
  const h = useHydrated();
  const { xp, streak, lang, theme, set, touchDay } = useGame();
  const [me, setMe] = useState<Me | null>(null);
  useEffect(() => { touchDay(); getMe().then(setMe); }, [touchDay]);
  const lv = levelOf(h ? xp : 0);
  const L = useLang();
  const ref = useRef<HTMLElement>(null);
  useFit(ref, [L, me?.user?.login, me?.configured, h]);
  return (
    <header className="topbar" ref={ref} data-fit="0">
      <button className="btn ghost sm menu-toggle" onClick={onMenu} aria-label={drawer ? 'Close menu' : 'Open menu'} aria-expanded={drawer}>{drawer ? '✕' : '☰'}</button>
      <Link href="/" className="brand" aria-label="Palantir Tutor home">
        <img src="/logo.svg" alt="" width={32} height={32} className="brand-logo" />
        <span className="brand-name">Palantir Tutor<small>Foundry · AIP · Ontology</small></span>
      </Link>
      <NavMenus path={path} />
      <div className="spacer" />
      <SiteSearch />
      <Link href="/progress/" className="hud" title={`${lv.en} · ${lv.zh} · ${h ? xp : 0} XP · 🔥 ${h ? streak : 0}`} aria-label="Your progress">
        <b>Lv {lv.level}</b>
        <span className="hud-name">{L === 'zh' ? lv.zh : lv.en}</span>
        <span className="lvl-bar hud-bar" aria-hidden><i style={{ width: `${Math.round(lv.pct * 100)}%` }} /></span>
        <span className="hud-sep" aria-hidden />
        <span className="hud-xp">✦ {h ? xp.toLocaleString() : 0}<span className="hud-xpl">&nbsp;XP</span></span>
        <span className="hud-streak">🔥 {h ? streak : 0}</span>
      </Link>
      <div className="seg" role="group" aria-label="Language · 语言">
        {(['en', 'zh', 'both'] as const).map((k) => (
          <button key={k} className={h && lang === k ? 'on' : ''} onClick={() => set({ lang: k })} aria-pressed={h && lang === k} title={k === 'both' ? 'English + 中文' : undefined}>{k === 'en' ? 'EN' : k === 'zh' ? '中文' : 'EN+中'}</button>
        ))}
      </div>
      <button className="btn ghost sm icon-btn theme-btn" onClick={() => set({ theme: theme === 'dark' ? 'light' : 'dark' })} aria-label="Toggle theme" title="Theme · 主题">{h && theme === 'light' ? '🌙' : '☀️'}</button>
      {me?.user ? (
        <Link href="/progress/" title={`Signed in as ${me.user.login}`} className="acct"><img className="avatar" src={me.user.avatar} alt={me.user.login} /></Link>
      ) : me?.configured ? (
        <a className="btn sm acct" href="/api/auth/login/" title="Sign in with GitHub to sync progress · 使用 GitHub 登录以同步进度">GitHub</a>
      ) : null}
    </header>
  );
}

function ThemeApplier() {
  const theme = useGame((s) => s.theme);
  const h = useHydrated();
  useEffect(() => { if (h) document.documentElement.dataset.theme = theme; }, [theme, h]);
  const lang = useGame((s) => s.lang);
  useEffect(() => { if (h) document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en'; }, [lang, h]);
  return null;
}

function Toasts() {
  const { toasts, dismissToast } = useGame();
  useEffect(() => {
    if (!toasts.length) return;
    const t = setTimeout(() => dismissToast(toasts[0].id), 3200);
    return () => clearTimeout(t);
  }, [toasts, dismissToast]);
  return (
    <div className="toasts" role="status" aria-live="polite">
      {toasts.map((t) => <div key={t.id} className={`toast ${t.kind}`} onClick={() => dismissToast(t.id)}>{t.text}</div>)}
    </div>
  );
}
