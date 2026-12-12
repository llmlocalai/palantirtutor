// Copies only the screenshots that content/ actually references from references/screenshots/docs/
// into public/shots/, so the site ships a small, curated image set instead of the whole 200 MB docs dump.
// Files over MAX_MB are skipped with a warning: host those on R2 (NEXT_PUBLIC_MEDIA_BASE) instead.
// Usage: node scripts/copy_shots.mjs [--clean]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(root, 'references', 'screenshots', 'docs');
const DST = path.join(root, 'public', 'shots');
const MAX_MB = 4;

function jsonFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? jsonFiles(p) : e.name.endsWith('.json') ? [p] : [];
  });
}

function referenced() {
  const out = new Set();
  for (const f of jsonFiles(path.join(root, 'content'))) {
    const text = fs.readFileSync(f, 'utf8');
    for (const m of text.matchAll(/"(?:src|image)"\s*:\s*"([^"]+\.(?:png|jpe?g|gif|webp|svg))"/gi)) out.add(m[1]);
  }
  return [...out].sort();
}

function main() {
  if (process.argv.includes('--clean')) fs.rmSync(DST, { recursive: true, force: true });
  let copied = 0, bytes = 0;
  const missing = [], big = [];
  for (const rel of referenced()) {
    const from = path.join(SRC, rel);
    if (!fs.existsSync(from)) { missing.push(rel); continue; }
    const size = fs.statSync(from).size;
    if (size > MAX_MB * 1024 * 1024) { big.push(`${rel} (${(size / 1048576).toFixed(1)} MB)`); continue; }
    const to = path.join(DST, rel);
    fs.mkdirSync(path.dirname(to), { recursive: true });
    fs.copyFileSync(from, to);
    copied++; bytes += size;
  }
  console.log(`copied ${copied} screenshots (${(bytes / 1048576).toFixed(1)} MB) to public/shots/`);
  if (missing.length) console.log(`missing (${missing.length}):\n  ${missing.join('\n  ')}`);
  if (big.length) console.log(`skipped, over ${MAX_MB} MB — upload to R2 (${big.length}):\n  ${big.join('\n  ')}`);
}

main();
