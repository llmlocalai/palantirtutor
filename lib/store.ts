'use client';
// Learner state: persisted in the browser (localStorage) and synced to Postgres by lib/sync.ts.
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { createEmptyCard, fsrs, generatorParameters, type Card as FCard, type Grade } from 'ts-fsrs';
import { track } from './events';

const scheduler = fsrs(generatorParameters({ enable_fuzz: true, request_retention: 0.9, maximum_interval: 60 }));

export type Lang = 'en' | 'zh' | 'both';
export type Theme = 'dark' | 'light' | 'system';
// Progress for one lesson (key "p01") or app page (key "app:workshop").
export interface LessonProg { read: string[]; checks: Record<string, boolean>; match?: number; podcast?: boolean; visitedAt?: number }
export interface DayLog { date: string; cards: number; sections: number; checks: number; seconds: number }
export interface Toast { id: number; text: string; kind: 'xp' | 'level' | 'info' }

interface State {
  lang: Lang; theme: Theme; sfx: boolean; speed: number;
  xp: number; streak: number; best: number; lastDay: string;
  day: DayLog; history: Record<string, Omit<DayLog, 'date'>>;
  lessons: Record<string, LessonProg>; srs: Record<string, FCard>; seenApps: Record<string, number>;
  toasts: Toast[];

  set: (p: Partial<State>) => void;
  addXp: (n: number, why?: string) => void;
  touchDay: () => void;
  bump: (k: 'cards' | 'sections' | 'checks' | 'seconds', n?: number) => void;
  readSection: (key: string, sec: string) => void;
  setCheck: (key: string, check: string, ok: boolean) => void;
  setLesson: (key: string, patch: Partial<LessonProg>) => void;
  seeApp: (id: string) => void;
  ensureCards: (ids: string[]) => void;
  reviewCard: (id: string, grade: Grade) => void;
  dueIds: (ids: string[]) => string[];
  dismissToast: (id: number) => void;
  reset: () => void;
}

export const LEVELS = [
  { xp: 0, en: 'Newcomer', zh: '新人' },
  { xp: 200, en: 'Dataset Explorer', zh: '数据集探索者' },
  { xp: 600, en: 'Pipeline Apprentice', zh: '管道学徒' },
  { xp: 1200, en: 'Ontology Modeler', zh: '本体建模者' },
  { xp: 2000, en: 'Workshop Builder', zh: 'Workshop 构建者' },
  { xp: 3200, en: 'AIP Practitioner', zh: 'AIP 实践者' },
  { xp: 4800, en: 'Forward Deployed Engineer', zh: '前线部署工程师' },
  { xp: 7000, en: 'Platform Architect', zh: '平台架构师' },
  { xp: 10000, en: 'Palantir Master', zh: 'Palantir 大师' },
];
export function levelOf(xp: number) {
  let i = 0;
  for (let k = 0; k < LEVELS.length; k++) if (xp >= LEVELS[k].xp) i = k;
  const next = LEVELS[i + 1];
  return { i, level: i + 1, ...LEVELS[i], next, pct: next ? (xp - LEVELS[i].xp) / (next.xp - LEVELS[i].xp) : 1 };
}

export const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const daysBetween = (a: string, b: string) => Math.round((Date.parse(b) - Date.parse(a)) / 86400000);
const emptyDay = (date: string): DayLog => ({ date, cards: 0, sections: 0, checks: 0, seconds: 0 });
const emptyLesson = (): LessonProg => ({ read: [], checks: {} });
let toastSeq = 1;

const initial = () => ({
  lang: 'en' as Lang, theme: 'dark' as Theme, sfx: true, speed: 1,
  xp: 0, streak: 0, best: 0, lastDay: '',
  day: emptyDay(''), history: {}, lessons: {}, srs: {}, seenApps: {}, toasts: [] as Toast[],
});

export const useGame = create<State>()(
  persist(
    (set, get) => {
      const toast = (text: string, kind: Toast['kind']) => set({ toasts: [...get().toasts, { id: toastSeq++, text, kind }].slice(-4) });
      return {
        ...initial(),
        set: (p) => set(p),

        touchDay: () => {
          const t = today(); const s = get();
          if (s.day.date !== t) {
            const { date, ...rest } = s.day;
            set({ history: date ? { ...s.history, [date]: rest } : s.history, day: emptyDay(t) });
          }
          if (s.lastDay === t) return;
          const streak = s.lastDay && daysBetween(s.lastDay, t) === 1 ? s.streak + 1 : 1;
          set({ lastDay: t, streak, best: Math.max(s.best, streak) });
        },

        bump: (k, n = 1) => { get().touchDay(); set({ day: { ...get().day, [k]: get().day[k] + n } }); },

        addXp: (n, why) => {
          get().touchDay();
          const before = levelOf(get().xp).i;
          const xp = Math.max(0, get().xp + n);
          set({ xp });
          if (n > 0 && why) toast(`+${n} XP · ${why}`, 'xp');
          const after = levelOf(xp);
          if (after.i > before) toast(`⬆ Level ${after.level}: ${after.en} · ${after.zh}`, 'level');
        },

        readSection: (key, sec) => {
          const p = get().lessons[key] ?? emptyLesson();
          if (p.read.includes(sec)) return;
          track('section', key, { sec });
          set({ lessons: { ...get().lessons, [key]: { ...p, read: [...p.read, sec], visitedAt: Date.now() } } });
          get().bump('sections');
          get().addXp(10, 'Section read · 阅读完成');
        },
        setCheck: (key, check, ok) => {
          const p = get().lessons[key] ?? emptyLesson();
          const first = !(check in p.checks);
          set({ lessons: { ...get().lessons, [key]: { ...p, checks: { ...p.checks, [check]: ok || !!p.checks[check] } } } });
          track('check', key, { check, ok });
          get().bump('checks');
          if (first && ok) get().addXp(8, 'Knowledge check · 知识检查');
        },
        setLesson: (key, patch) => {
          const p = get().lessons[key] ?? emptyLesson();
          set({ lessons: { ...get().lessons, [key]: { ...p, ...patch, visitedAt: Date.now() } } });
        },
        seeApp: (id) => {
          if (get().seenApps[id]) return;
          set({ seenApps: { ...get().seenApps, [id]: Date.now() } });
          get().addXp(5, 'New app explored · 新应用');
        },

        ensureCards: (ids) => {
          const srs = { ...get().srs }; let changed = false;
          for (const id of ids) if (!srs[id]) { srs[id] = createEmptyCard(new Date()); changed = true; }
          if (changed) set({ srs });
        },
        reviewCard: (id, grade) => {
          const card = get().srs[id] ?? createEmptyCard(new Date());
          const next = scheduler.next(card, new Date(), grade).card;
          set({ srs: { ...get().srs, [id]: next } });
          track('card', id, { grade });
          get().bump('cards');
          get().addXp(grade >= 3 ? 4 : 2);
        },
        dueIds: (ids) => {
          const now = Date.now(); const srs = get().srs;
          return ids.filter((id) => { const c = srs[id]; return !c || new Date(c.due).getTime() <= now; });
        },
        dismissToast: (id) => set({ toasts: get().toasts.filter((t) => t.id !== id) }),
        reset: () => set(initial()),
      };
    },
    {
      name: 'palantir-tutor',
      version: 1,
      partialize: (s) => { const { toasts, ...rest } = s; void toasts; return rest as unknown as State; },
    },
  ),
);
