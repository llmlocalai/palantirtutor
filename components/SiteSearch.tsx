'use client';
// Site-wide search (Ctrl+K or /): lessons, sections, Playbook chapters, apps, quest acts and labs, use cases,
// "which app" needs, field-guide cards and glossary terms, in English and Chinese. The index loads on first open.
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { Bi } from '@/lib/types';
import { T, pick, useLang } from '@/lib/i18n';

type Row = { k: string; t: Bi; s?: Bi; h: string };
const KIND: Record<string, { ico: string; l: Bi }> = {
  lesson: { ico: '🧱', l: { en: 'Lesson', zh: '课程' } }, chapter: { ico: '🏗️', l: { en: 'Playbook', zh: '手册' } },
  section: { ico: '§', l: { en: 'Section', zh: '小节' } }, app: { ico: '🧩', l: { en: 'App', zh: '应用' } },
  act: { ico: '🗺️', l: { en: 'Quest act', zh: '篇章' } }, lab: { ico: '🛠️', l: { en: 'Lab', zh: '实验' } },
  usecase: { ico: '🏭', l: { en: 'Use case', zh: '用例' } }, need: { ico: '🧭', l: { en: 'Which app', zh: '选应用' } },
  field: { ico: '🗂️', l: { en: 'Field guide', zh: '实战手册' } }, term: { ico: '📖', l: { en: 'Term', zh: '术语' } },
};
const WEIGHT: Record<string, number> = { app: 6, lesson: 5, chapter: 5, act: 4, usecase: 4, term: 3, need: 3, field: 3, lab: 3, section: 2 };

function score(r: Row, words: string[]) {
  const t = `${r.t.en} ${r.t.zh}`.toLowerCase(), s = r.s ? `${r.s.en} ${r.s.zh}`.toLowerCase() : '';
  let n = 0;
  for (const w of words) {
    if (t.startsWith(w)) n += 6; else if (t.includes(w)) n += 4; else if (s.includes(w)) n += 1; else return 0;
  }
  return n * 10 + (WEIGHT[r.k] ?? 1);
}

export default function SiteSearch() {
  const lang = useLang();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const [rows, setRows] = useState<Row[] | null>(null);
  const [sel, setSel] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const back = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      const typing = !!t?.closest('input,textarea,select,[contenteditable=true]');
      if ((e.key === 'k' && (e.ctrlKey || e.metaKey)) || (e.key === '/' && !typing)) { e.preventDefault(); setOpen(true); }
    };
    document.addEventListener('keydown', onKey); return () => document.removeEventListener('keydown', onKey);
  }, []);
  useEffect(() => {
    if (!open) return;
    back.current = document.activeElement as HTMLElement | null;
    setTimeout(() => input.current?.focus(), 0);
    if (!rows) fetch('/search-index.json').then((r) => r.json()).then(setRows).catch(() => setRows([]));
    return () => { back.current?.focus?.(); };
  }, [open, rows]);

  const hits = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!rows || !words.length) return [];
    return rows.map((r) => ({ r, n: score(r, words) })).filter((x) => x.n > 0).sort((a, b) => b.n - a.n).slice(0, 30).map((x) => x.r);
  }, [rows, q]);
  useEffect(() => setSel(0), [q]);

  const go = (r: Row) => { setOpen(false); setQ(''); router.push(r.h); };
  return (
    <>
      <button className="btn ghost sm icon-btn search-btn" onClick={() => setOpen(true)} aria-label="Search · 搜索" title="Search · 搜索 (Ctrl+K)">🔍</button>
      {open && (
        <div className="search-wrap" onMouseDown={(e) => { if (e.target === e.currentTarget) setOpen(false); }} role="dialog" aria-modal="true" aria-label="Search · 搜索">
          <div className="search-box card">
            <input ref={input} className="input" value={q} onChange={(e) => setQ(e.target.value)}
              placeholder={pick({ en: 'Search lessons, apps, labs, terms…', zh: '搜索课程、应用、实验、术语…' }, lang)}
              aria-label="Search" role="combobox" aria-expanded={hits.length > 0} aria-controls="search-list"
              onKeyDown={(e) => {
                if (e.key === 'Escape') setOpen(false);
                if (e.key === 'ArrowDown') { e.preventDefault(); setSel((x) => Math.min(hits.length - 1, x + 1)); }
                if (e.key === 'ArrowUp') { e.preventDefault(); setSel((x) => Math.max(0, x - 1)); }
                if (e.key === 'Enter' && hits[sel]) go(hits[sel]);
              }} />
            <ul id="search-list" className="search-list" role="listbox">
              {!rows && <li className="tiny muted">…</li>}
              {rows && q && !hits.length && <li className="tiny muted"><T v={{ en: 'No matches.', zh: '没有匹配结果。' }} /></li>}
              {hits.map((r, i) => (
                <li key={`${r.h}-${i}`} role="option" aria-selected={i === sel} className={i === sel ? 'on' : ''} onMouseEnter={() => setSel(i)} onClick={() => go(r)}>
                  <span className="search-kind tiny">{KIND[r.k]?.ico} <T v={KIND[r.k]?.l ?? { en: r.k, zh: r.k }} /></span>
                  <span className="search-text"><b className="small"><T v={r.t} /></b>{r.s && <span className="tiny muted"><T v={r.s} /></span>}</span>
                </li>
              ))}
            </ul>
            <div className="tiny dim"><span className="kbd">↑</span><span className="kbd">↓</span> <T v={{ en: 'move', zh: '移动' }} /> · <span className="kbd">Enter</span> <T v={{ en: 'open', zh: '打开' }} /> · <span className="kbd">Esc</span> <T v={{ en: 'close', zh: '关闭' }} /></div>
          </div>
        </div>
      )}
    </>
  );
}
