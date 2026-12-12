// Mastery scoring and the "next quest" planner. Pure functions over the persisted learner state.
// Performance outweighs reading: first-try checks count most, then labs and incidents (the boss).
import type { Act, QuestIndex, QuestUnit } from './types';
import type { GameProg, LabProg, LessonProg } from './store';

export interface Progress { lessons: Record<string, LessonProg>; first: Record<string, boolean>; labs: Record<string, LabProg>; games: Record<string, GameProg>; seenApps: Record<string, number> }

const frac = (n: number, d: number) => (d > 0 ? Math.min(1, n / d) : 1);
export const href = (u: QuestUnit) => `/${u.track === 'playbook' ? 'playbook' : '101'}/${u.id}/`;

// Share of a unit's checks answered correctly on the first attempt.
export function firstTry(p: Progress, key: string, checks: number) {
  let ok = 0;
  for (let i = 0; i < checks; i++) if (p.first[`${key}#${i}`]) ok++;
  return frac(ok, checks);
}

// One main quest (a lesson or playbook chapter): read 25%, audio 15%, match 10%, first-try checks 50%.
export function unitMastery(p: Progress, u: QuestUnit) {
  const lp = p.lessons[u.id];
  const read = frac(lp?.read.length ?? 0, u.sections);
  const audio = !u.podcast || lp?.podcast ? 1 : 0;
  const match = !u.match || (lp?.match ?? 0) > 0 ? 1 : 0;
  const combat = firstTry(p, u.id, u.checks);
  return { read, audio, match, combat, total: read * 0.25 + audio * 0.15 + match * 0.1 + combat * 0.5 };
}

export const labDone = (p: Progress, labId: string, accept: number) => {
  const l = p.labs[labId];
  return !!l && l.done.length >= accept && l.evidence.trim().length > 0;
};

// One act: main quests 50%, side quests (apps seen + first-try checks) 15%, labs 20%, incidents 15%.
export function actMastery(p: Progress, act: Act, ix: QuestIndex) {
  const units = act.main.map((id) => ix.units[id]).filter(Boolean);
  const main = units.length ? units.reduce((n, u) => n + unitMastery(p, u).total, 0) / units.length : 0;
  const apps = ix.apps[act.id] ?? [];
  const side = apps.length ? apps.reduce((n, a) => n + (p.seenApps[a.id] ? 0.4 : 0) + 0.6 * firstTry(p, `app:${a.id}`, a.checks), 0) / apps.length : 0;
  const labs = act.labs.length ? act.labs.filter((l) => labDone(p, l.id, l.accept.length)).length / act.labs.length : 0;
  const games = ix.games[act.id] ?? [];
  const boss = games.length ? games.filter((g) => p.games[g]?.solved).length / games.length : 0;
  // Weights apply only to parts the act actually has, so an empty part never counts as done.
  const parts: [number, number, boolean][] = [[main, 0.5, units.length > 0], [side, 0.15, apps.length > 0], [labs, 0.2, act.labs.length > 0], [boss, 0.15, games.length > 0]];
  const w = parts.filter((x) => x[2]).reduce((n, x) => n + x[1], 0);
  const total = w ? parts.filter((x) => x[2]).reduce((n, x) => n + x[0] * x[1], 0) / w : 0;
  return { main, side, labs: act.labs.length ? labs : 1, boss, total };
}

export type Band = 'new' | 'learning' | 'practised' | 'sme';
// SME needs mastery and every lab in the act, so reading alone never reaches it.
export function band(m: ReturnType<typeof actMastery>): Band {
  if (m.total >= 0.8 && m.labs >= 1) return 'sme';
  if (m.total >= 0.55) return 'practised';
  if (m.total > 0.02) return 'learning';
  return 'new';
}

export interface NextStep { act: Act; kind: 'unit' | 'lab' | 'boss' | 'side'; id: string; href: string; title: string }
// The first act below 70%, then within it: the weakest-first main quest in order, labs, the boss, side quests.
export function nextStep(p: Progress, acts: Act[], ix: QuestIndex, lang: (b: { en: string; zh: string }) => string): NextStep | null {
  for (const act of acts) {
    const m = actMastery(p, act, ix);
    if (m.total >= 0.7 && m.labs >= 1) continue;
    for (const id of act.main) {
      const u = ix.units[id];
      if (u && unitMastery(p, u).total < 0.7) return { act, kind: 'unit', id, href: href(u), title: lang(u.title) };
    }
    const lab = act.labs.find((l) => !labDone(p, l.id, l.accept.length));
    if (lab) return { act, kind: 'lab', id: lab.id, href: `/quest/${act.id}/#${lab.id}`, title: lang(lab.title) };
    const g = (ix.games[act.id] ?? []).find((id) => !p.games[id]?.solved);
    if (g) return { act, kind: 'boss', id: g, href: `/oncall/?act=${act.id}`, title: '' };
    const side = (ix.apps[act.id] ?? []).find((a) => !p.seenApps[a.id]);
    if (side) return { act, kind: 'side', id: side.id, href: `/apps/${side.id}/`, title: side.name };
  }
  return null;
}
