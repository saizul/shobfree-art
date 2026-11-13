#!/usr/bin/env node
// Synthetic large catalogue for scale tests (WP20). Writes a templates folder (index.json, <cat>/index.json,
// motion.json) with the real templates plus deterministic variants until `--target` (default 10000) is reached.
// Variants reuse the original thumbnails/JSON URLs, get a style word in title + id, and keep tags and animation.
// Nothing here is committed or deployed: point the site build at it with ART_TEMPLATES_DIR=<outDir>.
//   node tools/seo/synth-catalog.mjs /tmp/synth10k --target=10000
//   ART_TEMPLATES_DIR=/tmp/synth10k npm run build && node tools/seo/check.mjs
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const art = join(here, '../..');
const src = join(art, 'apps/site/public/templates');
const args = process.argv.slice(2);
const out = resolve(args.find((a) => !a.startsWith('--')) ?? join(here, '.cache/synth'));
const target = Number(args.find((a) => a.startsWith('--target='))?.slice(9) ?? 10000);

const STYLE = ['Modern', 'Bold', 'Minimal', 'Classic', 'Bright', 'Soft', 'Elegant', 'Fresh', 'Vintage', 'Neon', 'Pastel', 'Retro', 'Clean', 'Playful', 'Golden', 'Dark', 'Sunny', 'Floral', 'Geometric', 'Watercolor', 'Urban', 'Cozy', 'Luxury', 'Simple'];
const idx = JSON.parse(readFileSync(join(src, 'index.json'), 'utf8'));
const byCat = idx.categories.map((c) => ({ c, list: JSON.parse(readFileSync(join(art, 'apps/site/public', c.index), 'utf8')) }));
const real = byCat.reduce((n, x) => n + x.list.length, 0);

// motion ids: from motion.json if the template build wrote it, else from the template JSON files
let motion = {};
if (existsSync(join(src, 'motion.json'))) motion = JSON.parse(readFileSync(join(src, 'motion.json'), 'utf8')).ids;
else {
  const tdir = join(art, 'templates');
  for (const cat of readdirSync(tdir, { withFileTypes: true })) {
    if (!cat.isDirectory()) continue;
    for (const f of readdirSync(join(tdir, cat.name))) {
      if (!f.endsWith('.json')) continue;
      const t = JSON.parse(readFileSync(join(tdir, cat.name, f), 'utf8'));
      if (t.doc.pages.some((p) => (p.transition && p.transition.type !== 'none') || p.objects.some((o) => o.anim))) motion[t.id] = t.doc.pages.reduce((n, p) => n + (p.durationMs ?? 5000), 0);
    }
  }
}

const outMotion = { ...motion };
let k = 0;
while (byCat.reduce((n, x) => n + x.list.length, 0) < target) {
  const style = STYLE[k % STYLE.length];
  let added = 0;
  for (const x of byCat) {
    const base = x.list.slice(0, Math.min(x.list.length, real)); // originals first
    for (const m of base.filter((m) => !m.id.includes('--'))) {
      if (byCat.reduce((n, y) => n + y.list.length, 0) + added >= target) break;
      const id = `${m.id}--${style.toLowerCase()}`;
      if (x.list.some((y) => y.id === id)) continue;
      x.add ??= [];
      x.add.push({ ...m, id, title: { ...m.title, en: `${style} ${m.title.en.charAt(0).toLowerCase()}${m.title.en.slice(1)}` }, tags: [...m.tags, style.toLowerCase()] });
      if (motion[m.id]) outMotion[id] = motion[m.id];
      added++;
    }
  }
  for (const x of byCat) { x.list.push(...(x.add ?? [])); x.add = []; }
  k++;
  if (!added) break;
}

mkdirSync(out, { recursive: true });
const cats = byCat.map(({ c, list }) => {
  mkdirSync(join(out, c.id), { recursive: true });
  writeFileSync(join(out, c.id, 'index.json'), JSON.stringify(list));
  return { ...c, index: `/templates/${c.id}/index.json`, count: list.length };
});
const total = cats.reduce((n, c) => n + c.count, 0);
writeFileSync(join(out, 'index.json'), JSON.stringify({ ...idx, total, categories: cats }));
writeFileSync(join(out, 'motion.json'), JSON.stringify({ v: 1, ids: outMotion }));
console.log(`synthetic catalogue: ${total} templates (${real} real), ${Object.keys(outMotion).length} animated -> ${out}`);
