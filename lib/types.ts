// Content types. Schema documented in docs/CONTENT-SPEC.md.
export interface Bi { en: string; zh: string }
export interface Source { title: string; url: string }

export type NodeKind = 'data' | 'app' | 'user' | 'decision' | 'external' | 'ai';
export interface DiagramNode { id: string; label: Bi; x: number; y: number; kind?: NodeKind | string; app?: string; note?: Bi }
export interface DiagramStep { nodes: string[]; text: Bi }
export interface DiagramGroup { label: Bi; x: number; y: number; w: number; h: number; dashed?: boolean; tone?: string }
export interface Diagram { title: Bi; caption?: Bi; nodes: DiagramNode[]; edges: { from: string; to: string; label?: Bi; dashed?: boolean }[]; groups?: DiagramGroup[]; steps?: DiagramStep[]; source?: string }

export interface Flashcard { id: string; front: Bi; back: Bi }
export interface Check { q: Bi; options: Bi[]; answer: number; why: Bi }
export interface PodLine { speaker: 'A' | 'B'; en: string; zh: string }
export interface Comparison { title: Bi; columns: Bi[]; rows: { cells: Bi[] }[] }
export interface Section { id: string; heading: Bi; body: Bi; image?: string; caption?: Bi }

export type Status = 'ga' | 'beta' | 'legacy';
export type Audience = 'business' | 'analyst' | 'data-engineer' | 'data-scientist' | 'app-builder' | 'developer' | 'admin';
export interface Shot { src: string; caption: Bi }

export interface App {
  id: string; name: string; zh: string; category: string; status: Status; level: 1 | 2 | 3; audience: Audience[];
  tagline: Bi; analogy: Bi; what: Bi; how: Bi; features: Bi[]; useWhen: Bi; notWhen: Bi;
  related: { id: string; why: Bi }[];
  equivalents: { databricks: Bi; others: Bi };
  example: { title: Bi; story: Bi };
  aip?: Bi; pitfalls: Bi[]; diagram?: Diagram; images?: Shot[];
  cards: Flashcard[]; checks: Check[]; docs: string; sources: Source[];
  // Chapter v2 fields (see docs/CONTENT-SPEC.md 1b). Optional in the type so half-migrated content still renders.
  layer?: Layer; hook?: Bi; remember?: Bi[];
  problem?: { before: Bi; after: Bi };
  walkthrough?: { title: Bi; body: Bi; image?: string; tip?: Bi }[];
  pairs?: { apps: string[]; label: Bi; why: Bi }[];
  decide?: { if: Bi; then: string; why: Bi }[];
  production?: Bi[];
}
export type Layer = 'foundation' | 'connect' | 'transform' | 'ontology' | 'logic' | 'apps' | 'analytics' | 'models' | 'ai' | 'devtools' | 'govern' | 'ship';
// Light descriptor for lists, search and the app map.
export interface AppMeta { id: string; name: string; zh: string; category: string; status: Status; level: number; audience: Audience[]; tagline: Bi; analogy: Bi; related: string[]; written: boolean; hook?: Bi; layer?: Layer; icon?: string }
export interface Category { id: string; en: string; zh: string; color: string }

export interface Lesson {
  id: string; order: number; title: Bi; summary: Bi; minutes: number; objectives: Bi[];
  sections: Section[]; keyPoints: Bi[]; traps: Bi[]; comparisons: Comparison[];
  diagram: Diagram; maps?: Diagram[];
  scenario: { title: Bi; context: Bi; walkthrough: Bi[] };
  flashcards: Flashcard[]; checks: Check[]; match: { term: Bi; def: Bi }[];
  podcast: PodLine[]; apps: string[]; sources: Source[];
}
export interface LessonMeta { id: string; order: number; title: Bi; summary: Bi; minutes: number; sections: number; cards: number; podcast: number; apps: string[] }

export interface Vendor { id: string; name: string; kind: Bi; oneLiner: Bi; strengths: Bi[]; weaker: Bi[]; bestFor: Bi; pricing: Bi }
export interface CompareData {
  vendors: Vendor[];
  dimensions: { id: string; label: Bi; why: Bi; cells: Record<string, Bi> }[];
  mapping: ({ palantir: string } & Record<string, Bi | string>)[];
  decision: { need: Bi; pick: Bi; why: Bi }[];
  together: { title: Bi; body: Bi }[];
}

export interface UseCase {
  id: string; industry: Bi; title: Bi; summary: Bi; problem: Bi;
  data: { name: Bi; system: string; via: string }[];
  objects: { name: string; props: string[]; links: string[]; actions: string[] }[];
  steps: { app: string; title: Bi; body: Bi }[];
  diagram: Diagram; aip: Bi; outcomes: Bi[];
  elsewhere: Record<string, Bi>; apps: string[];
}

export interface Term { id: string; term: Bi; def: Bi; apps: string[] }

// ---- Launcher atlas, solution picker, field guide (content/launcher.json, solutions.json, fieldguide.json) ----
export interface LauncherApp { launcher: string; name: string; app: string; desc: Bi; analogy: Bi; iconCue: Bi; useFor: Bi; spot: Bi }
export interface LauncherSection { id: string; name: Bi; count: number; shots: string[]; analogy: Bi; job: Bi; depth: Bi; mnemonic: Bi; apps: LauncherApp[] }
export interface LauncherData { intro: Bi; iconFamilies: { name: Bi; rule: Bi; apps: string[] }[]; sections: LauncherSection[] }
export interface SolutionNeed { id: string; group: Bi; need: Bi; pick: string; feature: Bi; why: Bi; alt: { app: string; when: Bi }[]; example: Bi }
export interface FieldCard { id: string; title: Bi; kind: 'table' | 'steps' | 'list'; intro: Bi; head?: [Bi, Bi]; rows: { a: Bi; b: Bi }[] }
// Where an app sits in the real Foundry launcher, and its icon.
export interface LauncherRef { section: string; sectionName: Bi; icon: string; name: string }

// ---- Quest path (content/quest.json) and decision games (content/incidents.json) ----
export interface OfficialLink { title: string; kind: 'path' | 'speedrun' | 'course' | 'deepdive' | 'cert' | 'doc' | 'package'; url: string; foundry: boolean; note?: Bi }
export interface Lab {
  id: string; title: Bi; brief: Bi; minutes: number; apps: string[];
  steps: Bi[]; accept: Bi[]; evidence: Bi; field?: string[]; hint?: Bi;
}
export interface Act {
  id: string; n: number; name: Bi; zone: Bi; story: Bi; goal: Bi; week: string;
  main: string[]; layers: string[]; launcher: string[]; field: string[];
  boss: string | null; capstone?: string[]; labs: Lab[]; official: OfficialLink[];
  skills: Bi[];
}
export interface Cert { id: string; name: string; level: Bi; format: Bi; acts: string[]; focus: Bi[]; prep: Bi[]; url: string }
export interface QuestData { intro: Bi; acts: Act[]; certs: Cert[] }

export interface GameRule { id: string; statement: Bi; misconception: Bi; source: string }
export interface Incident {
  id: string; act: string; title: Bi; page: Bi; budget: number;
  evidence: { id: string; label: Bi; cost: number; reveal: Bi }[];
  options: { id: string; t: Bi; ok: boolean; rule: string; why: Bi }[];
  takeaway: Bi; apps: string[];
}
export interface IncidentData { rules: GameRule[]; incidents: Incident[] }

export interface QuestUnit { id: string; track: 'lessons' | 'playbook'; title: Bi; minutes: number; sections: number; checks: number; match: boolean; podcast: boolean }
export interface QuestApp { id: string; name: string; icon?: string; checks: number; tagline: Bi }
export interface QuestIndex { units: Record<string, QuestUnit>; apps: Record<string, QuestApp[]>; games: Record<string, string[]> }
