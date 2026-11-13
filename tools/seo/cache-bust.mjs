#!/usr/bin/env node
/**
 * Cache-bust /site-js/*.js (served with a 10-year max-age by the server and cached by the CDN).
 * After the site build, every reference to /site-js/<name>.js in dist HTML and in the site-js files
 * themselves gets ?v=<content hash>, so a changed script always gets a new URL.
 * Run by build:all after the site step: node tools/seo/cache-bust.mjs
 */
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIST = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'dist');
const JS = join(DIST, 'site-js');
const REF = /\/site-js\/([a-z0-9-]+)\.js(\?v=[0-9a-f]+)?/g;
// Inside scripts only quoted URLs are real loads (comments mention other files too).
const QREF = /(['"`])\/site-js\/([a-z0-9-]+)\.js(\?v=[0-9a-f]+)?/g;

const files = readdirSync(JS).filter((f) => f.endsWith('.js'));
const hash = new Map();
const h8 = (s) => createHash('sha256').update(s).digest('hex').slice(0, 8);

// Scripts may load other scripts (tpl.js -> play.js): resolve leaves first, then rewrite and hash dependents.
const src = new Map(files.map((f) => [f.slice(0, -3), readFileSync(join(JS, f), 'utf8')]));
const deps = (name) => [...src.get(name).matchAll(QREF)].map((m) => m[2]).filter((d) => d !== name && src.has(d));
const visit = (name, seen = new Set()) => {
  if (hash.has(name)) return hash.get(name);
  if (seen.has(name)) throw new Error(`site-js import cycle at ${name}`);
  seen.add(name);
  for (const d of deps(name)) visit(d, seen);
  const out = src.get(name).replace(QREF, (m, q, n) => (n !== name && hash.has(n) ? `${q}/site-js/${n}.js?v=${hash.get(n)}` : m));
  if (out !== src.get(name)) writeFileSync(join(JS, `${name}.js`), out);
  hash.set(name, h8(out));
  return hash.get(name);
};
for (const n of src.keys()) visit(n);

let pages = 0;
const walk = (dir) => {
  for (const e of readdirSync(dir)) {
    const p = join(dir, e);
    if (statSync(p).isDirectory()) { walk(p); continue; }
    if (!e.endsWith('.html')) continue;
    const s = readFileSync(p, 'utf8');
    if (!s.includes('/site-js/')) continue;
    const out = s.replace(REF, (m, n) => (hash.has(n) ? `/site-js/${n}.js?v=${hash.get(n)}` : m));
    if (out !== s) { writeFileSync(p, out); pages++; }
  }
};
walk(DIST);
console.log(`cache-bust: ${hash.size} site-js files hashed, ${pages} pages rewritten`);
