# Palantir Tutor

A bilingual (English / 中文) interactive tutor for Palantir Foundry, AIP and the Ontology, for internal study.
Built on the same stack and lessons learned as the dbgenai, ccdvp and awscip tutors.

**Not affiliated with Palantir.** Screenshots and excerpts come from Palantir's public documentation and are used for internal training only.

## What is inside

| Area | Route | Content |
|---|---|---|
| Palantir 101 | `/101/` | 12 deep lessons: what Palantir is, the Ontology, data integration, AIP, app building, security, delivery, competitors. Each has sections, process maps, a scenario, a two-host podcast script, flashcards, checks and a matching game |
| App atlas | `/apps/` | Every Foundry / AIP / platform app (86 entries in `content/app-index.json`): analogy, what and how, features, when to use and not, Databricks and other equivalents, a worked story, pitfalls, process map, real doc screenshots, flashcards and checks |
| Use cases | `/usecases/` | End-to-end scenarios (supply chain, hospital ops, defense logistics, budget execution, ...) showing which apps work together |
| Compare | `/compare/` | Palantir vs Databricks, Snowflake, Microsoft Fabric, UiPath, AWS: dimension matrix, app-to-app mapping, decision guide, "use them together" patterns |
| Knowledge map | `/map/` | Interactive map of all apps by category and their relationships |
| Practice | `/quiz/`, `/flashcards/` | Shuffled app quiz and FSRS spaced-repetition flashcards |
| AI tutor | `/tutor/` | Claude-backed tutor grounded on this content (offline retrieval fallback when no key is set) |

Progress (XP, streak, cards) is stored in the browser; sign-in with GitHub plus Neon syncs it across devices (optional).

## Develop

```powershell
npm install
npm run dev
```

| Script | What it does |
|---|---|
| `npm run validate` | Checks every JSON file in `content/` against `docs/CONTENT-SPEC.md` (runs before every build) |
| `npm run shots` | Copies only the referenced screenshots from `references/screenshots/docs/` into `public/shots/` |
| `npm run fetch-docs` | Re-downloads the Palantir doc pages listed in `references/doc-pages.txt` as Markdown plus images |
| `npm run typecheck` | `tsc --noEmit` |

## Content

All learning content is JSON under `content/`, written to `docs/CONTENT-SPEC.md`. Add an app by writing `content/apps/<id>.json`
for an id already listed in `content/app-index.json`; until then the app shows as a stub that links to the official docs.

`references/` holds the downloaded doc pages (`palantir-docs/*.md`) and converted study notes (`notes/*.md`). Large images there are git-ignored and can be regenerated.

## Deploy and media

See `docs/DEPLOYMENT.md`. In short: Vercel hosts the app; audio and video live on Cloudflare R2 behind `NEXT_PUBLIC_MEDIA_BASE` (media is never committed — the dbgenai repo hit 549 MB of MP3s); Neon, GitHub OAuth and the Anthropic key are optional env vars.
