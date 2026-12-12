// Validates content/ JSON against docs/CONTENT-SPEC.md. Usage: node scripts/validate.mjs [path-filter]
// Exit code 1 on errors; warnings are printed but do not fail.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const C = (...p) => path.join(root, 'content', ...p);
const SHOTS = path.join(root, 'references', 'screenshots', 'docs');
const filter = process.argv.slice(2).find((a) => !a.startsWith('-')) || '';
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
    else if (fs.statSync(path.join(SHOTS, im.src)).size > 4 * 1048576) err(f, `images[${i}] over 4 MB: ${im.src}`);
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
  // Chapter v2 (CONTENT-SPEC 1b). Missing v2 fields are warnings until every app is migrated, malformed ones are errors.
  const LAYERS = ['foundation', 'connect', 'transform', 'ontology', 'logic', 'apps', 'analytics', 'models', 'ai', 'devtools', 'govern', 'ship'];
  if (A.layer === undefined) warn(f, 'v2: no layer'); else if (!LAYERS.includes(A.layer)) err(f, `bad layer ${A.layer}`);
  if (A.hook !== undefined) bi(f, 'hook', A.hook); else warn(f, 'v2: no hook');
  if (A.remember !== undefined) biList(f, 'remember', A.remember, 3);
  if (A.problem !== undefined) { bi(f, 'problem.before', A.problem.before); bi(f, 'problem.after', A.problem.after); }
  if (A.walkthrough !== undefined) {
    if (A.walkthrough.length < 4) err(f, 'walkthrough needs 4+ steps');
    const imgs = new Set((A.images || []).map((x) => x.src)); const used = new Set();
    A.walkthrough.forEach((w, i) => { bi(f, `walkthrough[${i}].title`, w.title); bi(f, `walkthrough[${i}].body`, w.body); bi(f, `walkthrough[${i}].tip`, w.tip, false);
      if (w.image) { if (!imgs.has(w.image)) err(f, `walkthrough[${i}].image not in images: ${w.image}`); if (used.has(w.image)) err(f, `walkthrough image used twice: ${w.image}`); used.add(w.image); } });
    for (const s of imgs) if (!used.has(s)) warn(f, `image not placed in walkthrough: ${s}`);
  }
  (A.pairs || []).forEach((p, i) => { appRefs(f, `pairs[${i}].apps`, p.apps); if (!p.apps?.includes(A.id)) err(f, `pairs[${i}] must include ${A.id}`); bi(f, `pairs[${i}].label`, p.label); bi(f, `pairs[${i}].why`, p.why); });
  (A.decide || []).forEach((d, i) => { bi(f, `decide[${i}].if`, d.if); bi(f, `decide[${i}].why`, d.why); if (!appIds.has(d.then)) err(f, `decide[${i}].then unknown app ${d.then}`); });
  if (A.production !== undefined) biList(f, 'production', A.production, 4);
}

// Lessons
for (const track of ['lessons', 'playbook']) for (const fn of files(C(track))) {
  const f = `${track}/${fn}`; if (filter && !f.includes(filter)) continue;
  const L = load(C(track), fn); if (!L) continue;
  if (`${L.id}.json` !== fn) err(f, `id "${L.id}" does not match file name`);
  bi(f, 'title', L.title); bi(f, 'summary', L.summary);
  biList(f, 'objectives', L.objectives, 2);
  if (!Array.isArray(L.sections) || L.sections.length < 3) err(f, 'needs 3+ sections');
  (L.sections || []).forEach((s, i) => { if (!s.id) err(f, `sections[${i}] no id`); bi(f, `sections[${i}].heading`, s.heading); bi(f, `sections[${i}].body`, s.body);
    if (s.image) { if (!fs.existsSync(path.join(SHOTS, s.image))) err(f, `sections[${i}].image missing file ${s.image}`); bi(f, `sections[${i}].caption`, s.caption); } });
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

// Launcher atlas, solution picker, field guide
if (!filter || 'launcher'.includes(filter)) {
  const f = 'launcher.json';
  if (fs.existsSync(C(f))) {
    const X = load(C(''), f);
    if (X) {
      bi(f, 'intro', X.intro);
      const seen = new Set();
      (X.sections || []).forEach((s, i) => {
        const w = `sections[${i}]`;
        ['name', 'analogy', 'job', 'depth', 'mnemonic'].forEach((k) => bi(f, `${w}.${k}`, s[k]));
        (s.shots || []).forEach((src) => { if (!fs.existsSync(path.join(SHOTS, src))) err(f, `${w} missing shot ${src}`); });
        (s.apps || []).forEach((a, j) => {
          const aw = `${w}.apps[${j}] ${a.launcher}`;
          if (seen.has(a.launcher)) err(f, `${aw} duplicate`); seen.add(a.launcher);
          if (!appIds.has(a.app)) err(f, `${aw} unknown app ${a.app}`);
          if (!fs.existsSync(path.join(root, 'public', 'icons', `${a.launcher}.png`))) err(f, `${aw} no icon public/icons/${a.launcher}.png`);
          ['desc', 'analogy', 'iconCue', 'useFor', 'spot'].forEach((k) => bi(f, `${aw}.${k}`, a[k]));
        });
      });
      if (seen.size !== 66) warn(f, `${seen.size} launcher apps (expected 66)`);
      (X.iconFamilies || []).forEach((fam, i) => { bi(f, `iconFamilies[${i}].name`, fam.name); bi(f, `iconFamilies[${i}].rule`, fam.rule); fam.apps.forEach((id) => { if (!seen.has(id)) err(f, `iconFamilies[${i}] unknown launcher id ${id}`); }); });
    }
  } else warn(f, 'missing');
}
if (!filter || 'solutions'.includes(filter)) {
  const f = 'solutions.json';
  if (fs.existsSync(C(f))) {
    const X = load(C(''), f);
    const ids = new Set();
    (X?.needs || []).forEach((n, i) => {
      const w = `needs[${i}] ${n.id}`;
      if (ids.has(n.id)) err(f, `${w} duplicate id`); ids.add(n.id);
      ['group', 'need', 'feature', 'why', 'example'].forEach((k) => bi(f, `${w}.${k}`, n[k]));
      if (!appIds.has(n.pick)) err(f, `${w} unknown pick ${n.pick}`);
      (n.alt || []).forEach((a, j) => { if (!appIds.has(a.app)) err(f, `${w}.alt[${j}] unknown app ${a.app}`); bi(f, `${w}.alt[${j}].when`, a.when); });
    });
  } else warn(f, 'missing');
}
if (!filter || 'fieldguide'.includes(filter)) {
  const f = 'fieldguide.json';
  if (fs.existsSync(C(f))) {
    const X = load(C(''), f);
    (X?.cards || []).forEach((c, i) => {
      const w = `cards[${i}] ${c.id}`;
      bi(f, `${w}.title`, c.title); bi(f, `${w}.intro`, c.intro);
      if (!['table', 'steps', 'list'].includes(c.kind)) err(f, `${w} bad kind ${c.kind}`);
      if (c.kind === 'table' && !(c.head && c.head.length === 2)) err(f, `${w} table needs head`);
      (c.rows || []).forEach((r, j) => { bi(f, `${w}.rows[${j}].a`, r.a); if (!r.b || typeof r.b.en !== 'string') err(f, `${w}.rows[${j}].b missing`); });
    });
  } else warn(f, 'missing');
}

// Quest path and on-call incidents
if (!filter || 'quest'.includes(filter)) {
  const f = 'quest.json';
  if (fs.existsSync(C(f))) {
    const X = load(C(''), f);
    const units = new Set([...files(C('lessons')), ...files(C('playbook'))].map((x) => x.replace(/\.json$/, '')));
    const fg = new Set((load(C(''), 'fieldguide.json')?.cards || []).map((c) => c.id));
    const ls = new Set((load(C(''), 'launcher.json')?.sections || []).map((x) => x.id));
    const uc = new Set(files(C('usecases')).map((x) => x.replace(/\.json$/, '')));
    const labIds = new Set();
    bi(f, 'intro', X?.intro);
    (X?.acts || []).forEach((a, i) => {
      const w = `acts[${i}] ${a.id}`;
      ['name', 'zone', 'story', 'goal'].forEach((k) => bi(f, `${w}.${k}`, a[k]));
      [...a.main, ...(a.capstone || [])].forEach((m) => { if (!units.has(m)) err(f, `${w} unknown quest ${m}`); });
      a.field.forEach((x) => { if (!fg.has(x)) err(f, `${w} unknown field card ${x}`); });
      a.launcher.forEach((x) => { if (!ls.has(x)) err(f, `${w} unknown launcher section ${x}`); });
      if (a.boss && !uc.has(a.boss)) err(f, `${w} unknown boss ${a.boss}`);
      (a.skills || []).forEach((x, k) => bi(f, `${w}.skills[${k}]`, x));
      (a.labs || []).forEach((l, k) => {
        const lw = `${w}.labs[${k}] ${l.id}`;
        if (labIds.has(l.id)) err(f, `${lw} duplicate`); labIds.add(l.id);
        ['title', 'brief', 'evidence'].forEach((x) => bi(f, `${lw}.${x}`, l[x]));
        if (!(l.steps || []).length || !(l.accept || []).length) err(f, `${lw} needs steps and accept`);
        [...(l.steps || []), ...(l.accept || [])].forEach((x, j) => bi(f, `${lw}[${j}]`, x));
        appRefs(f, lw, l.apps);
      });
      (a.official || []).forEach((o, k) => { if (!/^https:\/\//.test(o.url)) err(f, `${w}.official[${k}] bad url`); });
    });
    (X?.certs || []).forEach((c, i) => { bi(f, `certs[${i}].level`, c.level); bi(f, `certs[${i}].format`, c.format); });
  } else warn(f, 'missing');
}
if (!filter || 'incidents'.includes(filter)) {
  const f = 'incidents.json';
  if (fs.existsSync(C(f))) {
    const X = load(C(''), f);
    const rules = new Set((X?.rules || []).map((r) => r.id));
    (X?.rules || []).forEach((r, i) => { bi(f, `rules[${i}].statement`, r.statement); bi(f, `rules[${i}].misconception`, r.misconception); });
    const ids = new Set();
    (X?.incidents || []).forEach((n, i) => {
      const w = `incidents[${i}] ${n.id}`;
      if (ids.has(n.id)) err(f, `${w} duplicate`); ids.add(n.id);
      ['title', 'page', 'takeaway'].forEach((k) => bi(f, `${w}.${k}`, n[k]));
      if ((n.options || []).filter((o) => o.ok).length !== 1) err(f, `${w} needs exactly one ok option`);
      (n.options || []).forEach((o, j) => { if (!rules.has(o.rule)) err(f, `${w}.options[${j}] unknown rule ${o.rule}`); bi(f, `${w}.options[${j}].t`, o.t); bi(f, `${w}.options[${j}].why`, o.why); });
      (n.evidence || []).forEach((e, j) => { bi(f, `${w}.evidence[${j}].label`, e.label); bi(f, `${w}.evidence[${j}].reveal`, e.reveal); });
      appRefs(f, w, n.apps);
    });
  } else warn(f, 'missing');
}

const written = files(C('apps')).length;
console.log(`apps written: ${written}/${appIds.size} · lessons: ${files(C('lessons')).length} · playbook: ${files(C('playbook')).length} · use cases: ${files(C('usecases')).length}`);
if (warns.length) console.log(`\n${warns.length} warning(s)` + (process.argv.includes('-v') ? ':\n' + warns.join('\n') : ' (run with -v to list)'));
if (errors.length) { console.log(`\n${errors.length} error(s):\n` + errors.join('\n')); process.exit(1); }
console.log('\nOK');
