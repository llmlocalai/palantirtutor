// Server-only content loaders. Content is JSON under content/ (see docs/CONTENT-SPEC.md).
import fs from 'node:fs';
import path from 'node:path';
import type { App, AppMeta, Category, CompareData, FieldCard, IncidentData, LauncherData, LauncherRef, Lesson, LessonMeta, QuestData, QuestIndex, SolutionNeed, Term, UseCase } from './types';

const dir = (...p: string[]) => path.join(process.cwd(), 'content', ...p);
const cache = new Map<string, unknown>();
function readJson<T>(file: string, fallback: T): T {
  // Cache only in production builds; in dev, re-read so content edits show without a restart.
  if (process.env.NODE_ENV === 'production' && cache.has(file)) return cache.get(file) as T;
  let v = fallback;
  try { v = JSON.parse(fs.readFileSync(file, 'utf8')) as T; } catch { /* missing or invalid file: fall back */ }
  cache.set(file, v);
  return v;
}
const listJson = (d: string) => { try { return fs.readdirSync(d).filter((f) => f.endsWith('.json')).sort(); } catch { return []; } };

// ---- App atlas -------------------------------------------------------------
interface AppIndex { categories: Category[]; apps: [string, string, string, string][] }
const appIndex = () => readJson<AppIndex>(dir('app-index.json'), { categories: [], apps: [] });
export const categories = () => appIndex().categories;
export const docsPathOf = (id: string) => appIndex().apps.find((a) => a[0] === id)?.[3];

export function app(id: string): App | null {
  const f = dir('apps', `${id}.json`);
  return fs.existsSync(f) ? readJson<App | null>(f, null) : null;
}
// Every app in the index, in index order. Apps not yet written get a stub so lists and maps stay complete.
export function appMetas(): AppMeta[] {
  return appIndex().apps.map(([id, name, category]) => {
    const a = app(id);
    if (!a) return { id, name, zh: name, category, status: 'ga', level: 2, audience: [], tagline: { en: '', zh: '' }, analogy: { en: '', zh: '' }, related: [], written: false };
    return { id, name: a.name || name, zh: a.zh || name, category, status: a.status, level: a.level, audience: a.audience ?? [], tagline: a.tagline, analogy: a.analogy, related: (a.related ?? []).map((r) => r.id), written: true, hook: a.hook, layer: a.layer, icon: launcherRefs()[id]?.icon };
  });
}
export const apps = (): App[] => appIndex().apps.map(([id]) => app(id)).filter((a): a is App => !!a);
export function appNames(): Record<string, string> {
  return Object.fromEntries(appIndex().apps.map(([id, name]) => [id, app(id)?.name || name]));
}

// ---- Lessons: Palantir 101 (content/lessons) and the Builder's Playbook (content/playbook) ----
export type Track = 'lessons' | 'playbook';
export function lesson(id: string, track: Track = 'lessons'): Lesson | null {
  const f = dir(track, `${id}.json`);
  return fs.existsSync(f) ? readJson<Lesson | null>(f, null) : null;
}
export function lessons(track: Track = 'lessons'): Lesson[] {
  const d = dir(track);
  if (!fs.existsSync(d)) return [];
  return listJson(d).map((f) => lesson(f.replace(/\.json$/, ''), track)).filter((l): l is Lesson => !!l).sort((a, b) => a.order - b.order);
}
export function lessonMetas(track: Track = 'lessons'): LessonMeta[] {
  return lessons(track).map((l) => ({ id: l.id, order: l.order, title: l.title, summary: l.summary, minutes: l.minutes, sections: l.sections.length, cards: l.flashcards.length, podcast: l.podcast.length, apps: l.apps }));
}

// ---- Comparisons, use cases, glossary ---------------------------------------
export const compare = () => readJson<CompareData>(dir('compare.json'), { vendors: [], dimensions: [], mapping: [], decision: [], together: [] });
export function useCase(id: string): UseCase | null {
  const f = dir('usecases', `${id}.json`);
  return fs.existsSync(f) ? readJson<UseCase | null>(f, null) : null;
}
export const useCases = (): UseCase[] => listJson(dir('usecases')).map((f) => useCase(f.replace(/\.json$/, ''))).filter((u): u is UseCase => !!u);
export const glossary = () => readJson<Term[]>(dir('glossary.json'), []);

// Every flashcard id with where it lives, for the global review queue.
export function cardIndex() {
  return [
    ...lessons().flatMap((l) => l.flashcards.map((c) => ({ id: c.id, where: `101:${l.id}` }))),
    ...lessons('playbook').flatMap((l) => l.flashcards.map((c) => ({ id: c.id, where: `playbook:${l.id}` }))),
    ...apps().flatMap((a) => (a.cards ?? []).map((c) => ({ id: c.id, where: `app:${a.id}` }))),
  ];
}

// ---- Launcher atlas, solution picker, field guide ---------------------------
export const launcher = () => readJson<LauncherData>(dir('launcher.json'), { intro: { en: '', zh: '' }, iconFamilies: [], sections: [] });
export const solutions = () => readJson<{ needs: SolutionNeed[] }>(dir('solutions.json'), { needs: [] }).needs;
export const fieldGuide = () => readJson<{ cards: FieldCard[] }>(dir('fieldguide.json'), { cards: [] }).cards;
// Tutor app id -> its launcher section and icon (first launcher entry wins, e.g. Code Workspaces over Jupyter).
export function launcherRefs(): Record<string, LauncherRef> {
  const out: Record<string, LauncherRef> = {};
  for (const s of launcher().sections) for (const a of s.apps) {
    if (!out[a.app]) out[a.app] = { section: s.id, sectionName: s.name, icon: `/icons/${a.launcher}.png`, name: a.name };
  }
  return out;
}

// ---- Quest path and decision games -------------------------------------------
export const quest = () => readJson<QuestData>(dir('quest.json'), { intro: { en: '', zh: '' }, acts: [], certs: [] });
export const incidents = () => readJson<IncidentData>(dir('incidents.json'), { rules: [], incidents: [] });
// Compact facts the client needs to score mastery and plan the next quest, without shipping full content.
export function questIndex(): QuestIndex {
  const q = quest();
  const refs = launcherRefs();
  const unit = (l: Lesson, track: Track) => ({ id: l.id, track, title: l.title, minutes: l.minutes, sections: l.sections.length, checks: l.checks.length, match: l.match.length > 0, podcast: l.podcast.length > 0 });
  const units = Object.fromEntries([...lessons().map((l) => [l.id, unit(l, 'lessons')]), ...lessons('playbook').map((l) => [l.id, unit(l, 'playbook')])]);
  const appsByAct: QuestIndex['apps'] = {};
  const all = apps();
  for (const act of q.acts) {
    appsByAct[act.id] = all.filter((a) => a.layer && act.layers.includes(a.layer)).map((a) => ({ id: a.id, name: a.name, icon: refs[a.id]?.icon, checks: (a.checks ?? []).length, tagline: a.tagline }));
  }
  const inc = incidents().incidents;
  const games = Object.fromEntries(q.acts.map((a) => [a.id, inc.filter((i) => i.act === a.id).map((i) => i.id)]));
  return { units, apps: appsByAct, games };
}
