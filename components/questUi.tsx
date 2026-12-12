'use client';
// Shared quest widgets: progress hook, mastery bar, band chip.
import { useGame } from '@/lib/store';
import { useHydrated } from '@/lib/useHydrated';
import type { Band, Progress } from '@/lib/mastery';
import { T } from '@/lib/i18n';

const EMPTY: Progress = { lessons: {}, first: {}, labs: {}, games: {}, seenApps: {} };
export function useProgress(): Progress {
  const h = useHydrated();
  const lessons = useGame((s) => s.lessons); const first = useGame((s) => s.first);
  const labs = useGame((s) => s.labs); const games = useGame((s) => s.games); const seenApps = useGame((s) => s.seenApps);
  return h ? { lessons, first: first ?? {}, labs: labs ?? {}, games: games ?? {}, seenApps } : EMPTY;
}

export function Bar({ v, label }: { v: number; label?: React.ReactNode }) {
  return (
    <div className="qbar" title={`${Math.round(v * 100)}%`}>
      {label && <span className="tiny muted">{label}</span>}
      <div className="qbar-track"><div className="qbar-fill" style={{ width: `${Math.round(v * 100)}%` }} /></div>
    </div>
  );
}

const BANDS: Record<Band, { en: string; zh: string }> = {
  new: { en: 'Not started', zh: '未开始' }, learning: { en: 'Learning', zh: '学习中' },
  practised: { en: 'Practised', zh: '已练习' }, sme: { en: 'SME', zh: '专家' },
};
export const BandChip = ({ b }: { b: Band }) => <span className={`chip band-${b}`}><T v={BANDS[b]} /></span>;
