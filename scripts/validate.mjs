// Validates content/ JSON against docs/CONTENT-SPEC.md. Usage: node scripts/validate.mjs [path-filter]
// Exit code 1 on errors; warnings are printed but do not fail.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const C = (...p) => path.join(root, 'content', ...p);
const SHOTS = path.join(root, 'references', 'screenshots', 'docs');
const filter = process.argv[2] || '';
const errors = [];
const warns = [];
const err = (f, m) => errors.push(`${f}: ${m}`);
const warn = (f, m) => warns.push(`${f}: ${m}`);

const index = JSON.parse(fs.readFileSync(C('app-index.json'), 'utf8'));
const appIds = new Set(index.apps.map((a) => a[0]));
const catIds = new Set(index.categories.map((c) => c.id));

const isBi = (o) => o && typeof o.en === 'string' && typeof o.zh === 'string' && o.en.trim() && o.zh.trim();
const hasZh = (s) => /[一-鿿]/.test(s);
function bi(f, where, o, required = true) {
  if (o === undefined && !required) return;
  if (!isBi(o)) return err(f, `${where}: not a bilingual {en,zh}`);
  if (!hasZh(o.zh) && !/[、，。（）：]/.test(o.zh) && o.zh.length > 48) err(f, `${where}: zh has no Chinese`);
  if (o.en.length > 120 && o.zh.length / o.en.length < 0.18) warn(f, `${where}: zh much shorter than en (${o.zh.length} vs ${o.en.length})`);
}
const biList = (f, where, a, min = 0) => {
  if (!Array.isArray(a)) return err(f, `${where}: not an array`);
  if (a.length < min) err(f, `${where}: needs at least ${min}`);
  a.forEach((x, i) => bi(f, `${where}[${i}]`, x));
};
function sources(f, where, s) {
  if (!Array.isArray(s) || !s.length) return err(f, `${where}: sources missing`);
  s.forEach((x, i) => { if (!x?.url?.startsWith('https://') || !x.title) err(f, `${where}[${i}] bad source`); });
}
function cards(f, where, a, min) {
  if (!Array.isArray(a)) return err(f, `${where}: missing`);
  if (a.length < min) warn(f, `${where}: only ${a.length} (want ${min}+)`);
  const ids = new Set();
  a.forEach((c, i) => { if (!c.id) err(f, `${where}[${i}] no id`); if (ids.has(c.id)) err(f, `${where}: duplicate id ${c.id}`); ids.add(c.id); bi(f, `${where}[${i}].front`, c.front); bi(f, `${where}[${i}].back`, c.back); });
}
function checks(f, where, a, min) {
  if (!Array.isArray(a)) return err(f, `${where}: missing`);
  if (a.length < min) warn(f, `${where}: only ${a.length} (want ${min}+)`);
  a.forEach((q, i) => {
    bi(f, `${where}[${i}].q`, q.q); bi(f, `${where}[${i}].why`, q.why);
    if (!Array.isArray(q.options) || q.options.length < 2) return err(f, `${where}[${i}]: needs 2+ options`);
    q.options.forEach((o, j) => bi(f, `${where}[${i}].options[${j}]`, o));
    if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= q.options.length) err(f, `${where}[${i}]: answer out of range`);
  });
}
function diagram(f, where, d) {
  if (!d) return;
  bi(f, `${where}.title`, d.title);
  const ids = new Set();
  (d.nodes || []).forEach((n, i) => {
    if (!n.id) err(f, `${where}.nodes[${i}] no id`); ids.add(n.id); bi(f, `${where}.nodes[${i}].label`, n.label);
    if (![n.x, n.y].every((v) => typeof v === 'number' && v >= 0 && v <= 1000)) err(f, `${where}.nodes[${i}] x/y out of 0..1000`);
    if (n.app && !appIds.has(n.app)) err(f, `${where}.nodes[${i}] unknown app "${n.app}"`);
  });
  if (!(d.nodes || []).length) err(f, `${where}: no nodes`);
  (d.edges || []).forEach((e, i) => { if (!ids.has(e.from) || !ids.has(e.to)) err(f, `${where}.edges[${i}] dangling ${e.from}->${e.to}`); });
}
function images(f, a) {
  (a || []).forEach((im, i) => {
    if (!im.src) return err(f, `images[${i}] no src`);
    if (!fs.existsSync(path.join(SHOTS, im.src))) err(f, `images[${i}] missing file references/screenshots/docs/${im.src}`);
    bi(f, `images[${i}].caption`, im.caption);
  });
}
const appRefs = (f, where, a) => (a || []).forEach((id) => { if (!appIds.has(id)) err(f, `${where}: unknown app "${id}"`); });
const load = (dir, fn) => { try { return JSON.parse(fs.readFileSync(path.join(dir, fn), 'utf8')); } catch (e) { err(fn, 'invalid JSON ' + e.message); return null; } };
const files = (dir) => (fs.existsSync(dir) ? fs.readdirSync(dir).filter((x) => x.endsWith('.json')) : []);

// Apps
for (const fn of files(C('apps'))) {
  const f = `apps/${fn}`; if (filter && !f.includes(filter)) continue;
  const A = load(C('apps'), fn); if (!A) continue;
  if (`${A.id}.json` !== fn) err(f, `id "${A.id}" does not match file name`);
  if (!appIds.has(A.id)) err(f, `id not in app-index.json`);
  if (!catIds.has(A.category)) err(f, `unknown category ${A.category}`);
  if (!['ga', 'beta', 'legacy'].includes(A.status)) err(f, `bad status ${A.status}`);
  if (![1, 2, 3].includes(A.level)) err(f, `bad level ${A.level}`);
  for (const k of ['tagline', 'analogy', 'what', 'how', 'useWhen', 'notWhen']) bi(f, k, A[k]);
  bi(f, 'aip', A.aip, false);
  biList(f, 'features', A.features, 3);
  biList(f, 'pitfalls', A.pitfalls, 1);
  (A.related || []).forEach((r, i) => { if (!appIds.has(r.id)) err(f, `related[${i}] unknown app "${r.id}"`); bi(f, `related[${i}].why`, r.why); });
  if (A.equivalents) { bi(f, 'equivalents.databricks', A.equivalents.databricks); bi(f, 'equivalents.others', A.equivalents.others, false); } else err(f, 'equivalents missing');
  if (A.example) { bi(f, 'example.title', A.example.title); bi(f, 'example.story', A.example.story); } else err(f, 'example missing');
  diagram(f, 'diagram', A.diagram);
  images(f, A.images);
  cards(f, 'cards', A.cards, 2);
  checks(f, 'checks', A.checks, 2);
  sources(f, 'sources', A.sources);
}

// Lessons
for (const fn of files(C('lessons'))) {
  const f = `lessons/${fn}`; if (filter && !f.includes(filter)) continue;
  const L = load(C('lessons'), fn); if (!L) continue;
  if (`${L.id}.json` !== fn) err(f, `id "${L.id}" does not match file name`);
  bi(f, 'title', L.title); bi(f, 'summary', L.summary);
  biList(f, 'objectives', L.objectives, 2);
  if (!Array.isArray(L.sections) || L.sections.length < 3) err(f, 'needs 3+ sections');
  (L.sections || []).forEach((s, i) => { if (!s.id) err(f, `sections[${i}] no id`); bi(f, `sections[${i}].heading`, s.heading); bi(f, `sections[${i}].body`, s.body); });
  biList(f, 'keyPoints', L.keyPoints, 3); biList(f, 'traps', L.traps, 1);
  diagram(f, 'diagram', L.diagram);
  (L.maps || []).forEach((d, i) => diagram(f, `maps[${i}]`, d));
  cards(f, 'flashcards', L.flashcards, 6);
  checks(f, 'checks', L.checks, 4);
  (L.podcast || []).forEach((p, i) => { if (!['A', 'B'].includes(p.speaker) || !p.en || !p.zh) err(f, `podcast[${i}] bad line`); });
  if (!(L.podcast || []).length) warn(f, 'no podcast script');
  appRefs(f, 'apps', L.apps);
  sources(f, 'sources', L.sources);
}

// Use cases
for (const fn of files(C('usecases'))) {
  const f = `usecases/${fn}`; if (filter && !f.includes(filter)) continue;
  const U = load(C('usecases'), fn); if (!U) continue;
  if (`${U.id}.json` !== fn) err(f, `id "${U.id}" does not match file name`);
  bi(f, 'title', U.title); bi(f, 'summary', U.summary); bi(f, 'problem', U.problem);
  diagram(f, 'diagram', U.diagram);
  appRefs(f, 'apps', U.apps);
}

// Compare + glossary
if (!filter || 'compare'.includes(filter)) {
  const f = 'compare.json';
  if (fs.existsSync(C(f))) {
    const X = load(C(''), f);
    if (X) { if (!(X.vendors || []).length) err(f, 'no vendors'); if (!(X.dimensions || []).length) err(f, 'no dimensions'); (X.mapping || []).forEach((m, i) => { if (m.app && !appIds.has(m.app)) err(f, `mapping[${i}] unknown app ${m.app}`); }); }
  } else warn(f, 'missing');
}
if (!filter || 'glossary'.includes(filter)) {
  const f = 'glossary.json';
  if (fs.existsSync(C(f))) {
    const G = load(C(''), f) || [];
    const ids = new Set();
    G.forEach((t, i) => { if (ids.has(t.id)) err(f, `duplicate id ${t.id}`); ids.add(t.id); bi(f, `[${i}].term`, t.term); bi(f, `[${i}].def`, t.def); appRefs(f, `[${i}].apps`, t.apps); });
  } else warn(f, 'missing');
}

const written = files(C('apps')).length;
console.log(`apps written: ${written}/${appIds.size} · lessons: ${files(C('lessons')).length} · use cases: ${files(C('usecases')).length}`);
if (warns.length) console.log(`\n${warns.length} warning(s):\n` + warns.slice(0, 80).join('\n'));
if (errors.length) { console.log(`\n${errors.length} error(s):\n` + errors.join('\n')); process.exit(1); }
console.log('\nOK');
