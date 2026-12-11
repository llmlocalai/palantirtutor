// Download public Palantir documentation pages as Markdown into references/palantir-docs/.
// Usage: node scripts/fetch_docs.mjs [listFile]   (default: references/doc-pages.txt, one docs path per line)
// Each page is saved as references/palantir-docs/<path-with-dashes>.md with its source URL on top.
import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'node-html-parser';
import TurndownService from 'turndown';

const ROOT = 'https://www.palantir.com';
const OUT = path.join('references', 'palantir-docs');
const listFile = process.argv[2] || path.join('references', 'doc-pages.txt');
const td = new TurndownService({ headingStyle: 'atx', codeBlockStyle: 'fenced' });
td.remove(['script', 'style', 'nav', 'button', 'svg']);

const slug = (p) => p.replace(/^\/docs\//, '').replace(/\/+$/, '').replace(/[^a-z0-9-]+/gi, '__') || 'index';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function fetchPage(p) {
  const url = ROOT + (p.startsWith('/') ? p : `/${p}`);
  const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (study-notes fetcher)' } });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  const html = await res.text();
  const doc = parse(html);
  const main = doc.querySelector('article') || doc.querySelector('main') || doc.querySelector('body');
  const title = doc.querySelector('title')?.text?.trim() ?? p;
  const links = [...new Set(doc.querySelectorAll('a[href^="/docs/foundry/"]').map((a) => a.getAttribute('href').split('#')[0]))];
  const images = [...new Set((main?.querySelectorAll('img') ?? []).map((i) => i.getAttribute('src')).filter((s) => s && s.startsWith('/docs/resources/')))];
  return { url, title, md: td.turndown(main?.innerHTML ?? ''), links, images };
}

// Documentation screenshots: references/screenshots/docs/<path under /docs/resources/>.
const IMG_OUT = path.join('references', 'screenshots', 'docs');
async function saveImages(images) {
  let n = 0;
  for (const src of images) {
    const clean = src.split('?')[0];
    const file = path.join(IMG_OUT, clean.replace(/^\/docs\/resources\//, ''));
    if (fs.existsSync(file)) continue;
    try {
      const res = await fetch(ROOT + clean, { headers: { 'User-Agent': 'Mozilla/5.0 (study-notes fetcher)' } });
      if (!res.ok) continue;
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(file, Buffer.from(await res.arrayBuffer()));
      n++;
    } catch { /* skip one image */ }
  }
  return n;
}

async function main() {
  fs.mkdirSync(OUT, { recursive: true });
  const pages = fs.readFileSync(listFile, 'utf8').split(/\r?\n/).map((s) => s.trim()).filter((s) => s && !s.startsWith('#'));
  const index = [];
  for (const p of pages) {
    const file = path.join(OUT, `${slug(p)}.md`);
    if (fs.existsSync(file)) { index.push({ p, file, cached: true }); continue; }
    try {
      const { url, title, md, links, images } = await fetchPage(p);
      // Drop the site chrome before the page heading (the docs nav repeats on every page).
      const body = md.includes('\n# ') ? md.slice(md.indexOf('\n# ') + 1) : md;
      fs.writeFileSync(file, `<!-- source: ${url} | fetched: ${new Date().toISOString().slice(0, 10)} -->\n${body}\n`);
      fs.writeFileSync(file.replace(/\.md$/, '.links.txt'), links.join('\n'));
      const n = await saveImages(images);
      index.push({ p, file, title, images: images.length });
      console.log('ok  ', p, `(${images.length} images, ${n} new)`);
    } catch (e) {
      console.error('fail', p, e.message);
    }
    await sleep(400);
  }
  fs.writeFileSync(path.join(OUT, '_index.json'), JSON.stringify(index, null, 1));
}
main().catch((e) => { console.error(e); process.exit(1); });
