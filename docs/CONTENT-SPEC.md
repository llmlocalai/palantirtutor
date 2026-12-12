# Content specification

All content is JSON under `content/`. Every learner-facing string is bilingual: `{"en": "...", "zh": "..."}` (type `Bi`). Chinese is a full, natural Simplified Chinese rendering with the same depth as the English, not a summary. Keep product, app and API names in English inside Chinese text (for example "Pipeline Builder 是……"). Markdown is allowed in fields marked *md* (bold, lists, tables, `code`). `npm run validate` checks every file against this spec.

Audience: smart business and technical people who are new to Palantir. Teach intuition first (analogy, the problem it solves), then mechanics, then how it connects to the rest of the platform, then how it compares with tools they already know (Databricks, Snowflake, UiPath, Power BI, Excel, SharePoint, Jira, ServiceNow, Tableau, AWS, Azure).

## Sources and facts

- Ground every fact in the downloaded docs under `references/palantir-docs/` (file names mirror the docs path, for example `foundry__workshop__overview.md`) and in the user's notes. Do not invent features, limits or names. If something is uncertain, say so plainly or leave it out.
- Status words: `ga`, `beta`, `legacy` as the docs say (for example Slate and Code Workbook are legacy).
- Cite with `docs` (main URL) and `sources` (`[{ "title", "url" }]`, full `https://www.palantir.com/docs/...` URLs).

## Screenshots

Documentation images were downloaded to `references/screenshots/docs/<path>` where `<path>` is the part of the image URL after `/docs/resources/` (for example `/docs/resources/foundry/workshop/overview.png` → `foundry/workshop/overview.png`). In the Markdown files they appear as `![alt](/docs/resources/foundry/...png?width=...)`. Reference an image by that `<path>` (no query string) and only if the file exists. The build copies referenced images into `public/shots/`.

## 1. Apps: `content/apps/<id>.json`

One file per app, holding one app object (not an array). The master list of ids, names, categories and docs pages is `content/app-index.json`: use exactly those ids; every id there must have one entry.

```json
{
  "id": "pipeline-builder",
  "name": "Pipeline Builder",
  "zh": "Pipeline Builder（管道构建器）",
  "category": "data",
  "status": "ga",
  "level": 1,
  "audience": ["data-engineer", "analyst"],
  "tagline": { "en": "One sentence: what it is and why you would open it.", "zh": "……" },
  "analogy": { "en": "2-4 sentences. An everyday analogy that makes the idea click (a kitchen, a factory line, a city map, a control tower...). Say where the analogy stops working.", "zh": "……" },
  "what": { "en": "md, 120-250 words. What it is, the main things you create in it, who uses it, where it sits in the platform.", "zh": "……" },
  "how": { "en": "md, 150-300 words. How it works: the key concepts and the typical steps from start to finish. Use a numbered list for steps.", "zh": "……" },
  "features": [ { "en": "Short feature line (max ~20 words)", "zh": "……" } ],
  "useWhen": { "en": "When to choose it.", "zh": "……" },
  "notWhen": { "en": "When to choose something else, naming the alternative app ids in prose.", "zh": "……" },
  "related": [ { "id": "code-repositories", "why": { "en": "The code-first alternative for the same job.", "zh": "……" } } ],
  "equivalents": {
    "databricks": { "en": "Closest Databricks feature(s) and the key difference.", "zh": "……" },
    "others": { "en": "Closest tools elsewhere (Snowflake, Microsoft Fabric/Power BI, UiPath, AWS, Alteryx...) and the difference.", "zh": "……" }
  },
  "example": { "title": { "en": "...", "zh": "..." }, "story": { "en": "md, 80-160 words. A concrete use case told as a short story with a named fictional organization.", "zh": "……" } },
  "aip": { "en": "Optional: how AIP/LLM features show up in this app.", "zh": "……" },
  "pitfalls": [ { "en": "A common mistake or misconception and the fix.", "zh": "……" } ],
  "diagram": { "...": "optional Diagram (section 5), 4-7 nodes showing where the app sits in a flow" },
  "images": [ { "src": "foundry/pipeline-builder/overview.png", "caption": { "en": "...", "zh": "..." } } ],
  "cards": [ { "id": "pipeline-builder-c1", "front": { "en": "...", "zh": "..." }, "back": { "en": "...", "zh": "..." } } ],
  "checks": [ { "q": { "en": "...", "zh": "..." }, "options": [ {"en":"","zh":""}, {"en":"","zh":""}, {"en":"","zh":""}, {"en":"","zh":""} ], "answer": 2, "why": { "en": "...", "zh": "..." } } ],
  "docs": "https://www.palantir.com/docs/foundry/pipeline-builder/overview/",
  "sources": [ { "title": "Pipeline Builder overview", "url": "https://www.palantir.com/docs/foundry/pipeline-builder/overview/" } ]
}
```

Counts per app: 4-8 features, 1-6 related (ids from app-index), 2-4 pitfalls, 3-5 images (fewer only when the docs have none), 2-3 cards, 2 checks. `level`: 1 = everyone should know, 2 = builders, 3 = specialists. `audience` values: `business`, `analyst`, `data-engineer`, `data-scientist`, `app-builder`, `developer`, `admin`. Knowledge-check distractors must be plausible (real Palantir apps misapplied), answer positions spread across 0-3.

### 1b. App chapter fields (v2, required)

Each app page reads like a chapter of a best-selling technical book: hook first, then the problem, then a guided walkthrough where the screenshots sit next to the step they illustrate, then how it combines with other apps, then how to make it production ready. These fields sit alongside the ones above.

```json
{
  "layer": "apps",
  "hook": { "en": "Workshop = the cockpit you click together", "zh": "Workshop = 拼装出来的驾驶舱" },
  "remember": [ { "en": "Three short bullets, each one idea a reader must never forget (max ~18 words).", "zh": "……" } ],
  "problem": {
    "before": { "en": "md, 50-90 words. Life without this app: the concrete pain (spreadsheets emailed around, a Jira ticket per change...).", "zh": "……" },
    "after": { "en": "md, 50-90 words. Life with it: the same people and data, what changes, measurable where possible.", "zh": "……" }
  },
  "walkthrough": [
    { "title": { "en": "Verb-first step title", "zh": "……" }, "body": { "en": "md, 50-110 words. What you do, what you see on screen, what to decide.", "zh": "……" }, "image": "foundry/workshop/overview.png", "tip": { "en": "Optional pro tip from practice.", "zh": "……" } }
  ],
  "pairs": [
    { "apps": ["data-connection", "pipeline-builder", "ontology-manager", "workshop"], "label": { "en": "Name of the pattern", "zh": "……" }, "why": { "en": "One or two sentences: what flows from one to the next.", "zh": "……" } }
  ],
  "decide": [
    { "if": { "en": "You need pixel-perfect custom UI or a public-facing site", "zh": "……" }, "then": "osdk-react", "why": { "en": "Why that app wins in that situation.", "zh": "……" } }
  ],
  "production": [ { "en": "A production-readiness check for this app (permissions, branching, testing, monitoring, naming, performance, release).", "zh": "……" } ]
}
```

- `layer` places the app in the build stack, one of: `foundation` (platform-wide: Foundry, AIP, Apollo, Gotham, Projects), `connect` (getting data in), `transform` (cleaning and pipelines), `ontology` (objects, links, the nouns), `logic` (actions, functions, rules, the verbs), `apps` (screens people work in), `analytics` (analysis and reporting), `models` (ML models), `ai` (LLMs and agents), `devtools` (pro-code building), `govern` (security and compliance), `ship` (release, admin, operate).
- `hook`: max ~8 words; an image or comparison that sticks ("X = ..."). `remember`: exactly 3.
- `walkthrough`: 4-7 steps in the order a builder actually works. Every image in `images` must be used by exactly one step's `image` (keep the strongest images; drop weak ones from `images`); steps without a fitting screenshot omit `image`. The step body must explain what the screenshot shows.
- `pairs`: 2-4 chains, each 2-5 app ids from app-index including this app, in data-flow order.
- `decide`: 2-4 rows contrasting this app with its nearest neighbours (`then` is an app id; it may be this app's own id for the "use this" row).
- `production`: 4-6 checks.

## 2. Palantir 101 lessons: `content/lessons/p01.json` … `p12.json`

```json
{
  "id": "p02", "order": 2,
  "title": Bi, "summary": Bi, "minutes": 25,
  "objectives": [Bi],
  "sections": [ { "id": "s-kebab", "heading": Bi, "body": Bi /* md, 200-500 words each */ } ],
  "keyPoints": [Bi], "traps": [Bi],
  "comparisons": [ { "title": Bi, "columns": [Bi], "rows": [ { "cells": [Bi] } ] } ],
  "diagram": Diagram,
  "maps": [Diagram],
  "scenario": { "title": Bi, "context": Bi, "walkthrough": [Bi] },
  "flashcards": [ { "id": "p02-c1", "front": Bi, "back": Bi } ],
  "checks": [Check], "match": [ { "term": Bi, "def": Bi } ],
  "podcast": [ { "speaker": "A", "en": "...", "zh": "..." } ],
  "apps": ["ontology-manager", "workshop"],
  "sources": [ { "title": "...", "url": "..." } ]
}
```

Counts: 5-8 sections, 5-8 key points, 3-5 traps, 1-3 comparisons, 1 diagram plus 1-3 extra process `maps`, 8-12 flashcards, 4-6 checks, 6-8 match pairs, 30-50 podcast lines (two hosts: A is the curious learner, B the expert; natural spoken style, no markdown, spell out symbols; Chinese lines are natural spoken Mandarin), `apps` lists the app ids taught.

## 3. Comparisons: `content/compare.json`

```json
{
  "vendors": [ { "id": "databricks", "name": "Databricks", "kind": Bi, "oneLiner": Bi, "strengths": [Bi], "weaker": [Bi], "bestFor": Bi, "pricing": Bi } ],
  "dimensions": [ { "id": "semantic-layer", "label": Bi, "why": Bi, "cells": { "palantir": Bi, "databricks": Bi } } ],
  "mapping": [ { "palantir": "pipeline-builder", "databricks": Bi, "snowflake": Bi, "fabric": Bi, "uipath": Bi, "aws": Bi } ],
  "decision": [ { "need": Bi, "pick": Bi, "why": Bi } ],
  "together": [ { "title": Bi, "body": Bi } ]
}
```

Vendors: palantir, databricks, snowflake, fabric (Microsoft Fabric + Power BI), uipath, servicenow, c3ai, aws (SageMaker/Bedrock/QuickSight), google (BigQuery/Vertex), salesforce (Data Cloud/Agentforce), alteryx, dataiku. Facts about competitors must be stable, well-known capabilities; avoid prices unless public and stable (describe the pricing model instead).

## 4. Use cases: `content/usecases/<id>.json`

```json
{
  "id": "supply-chain", "industry": Bi, "title": Bi, "summary": Bi,
  "problem": Bi /* md */, "data": [ { "name": Bi, "system": "SAP S/4HANA", "via": "data-connection" } ],
  "objects": [ { "name": "Shipment", "props": ["ETA", "status"], "links": ["Supplier", "Plant"], "actions": ["Reroute shipment"] } ],
  "steps": [ { "app": "pipeline-builder", "title": Bi, "body": Bi } ],
  "diagram": Diagram,
  "aip": Bi, "outcomes": [Bi],
  "elsewhere": { "databricks": Bi, "uipath": Bi },
  "apps": ["..."]
}
```

## 5. Diagram (process map)

```json
{ "title": Bi, "caption": Bi,
  "nodes": [ { "id": "src", "label": Bi, "x": 120, "y": 300, "kind": "data|app|user|decision|external|ai", "app": "data-connection", "note": Bi } ],
  "edges": [ { "from": "src", "to": "pb", "label": Bi, "dashed": false } ],
  "groups": [ { "label": Bi, "x": 40, "y": 60, "w": 300, "h": 480, "tone": "blue|brand" } ],
  "steps": [ { "nodes": ["src"], "text": Bi } ] }
```

Canvas is about 1000 × 600 (x 80-920, y 60-540). Boxes are 176 px wide, so keep nodes at least 200 px apart horizontally or 90 px vertically. Labels at most ~32 characters. `app` links a node to an app page. `steps` (3-7) give a guided walk-through.

## 6. Glossary: `content/glossary.json`

`[ { "id": "object-type", "term": Bi, "def": Bi, "apps": ["ontology-manager"] } ]`, 80-140 terms.
