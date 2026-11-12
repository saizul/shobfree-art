#!/usr/bin/env node
// Page thumbnails for multi-page templates (template preview modal "pages strip").
// Renders pages 2..N of every multi-page template through the real engine (the templates harness, WP5) and writes
// apps/site/public/templates/pages/<id>-p<N>.webp (400 px long side, <= 20 KB), cached by content hash in
// tools/seo/.cache/pages/. Page 1 is the normal thumbnail. Run after `npm run build -w @art/tool-templates`
// (that build clears public/templates/, re-run this; cached pages are copied back instantly).
// Usage (from art/): node tools/seo/page-thumbs.mjs   (TPL_PORT defaults to 4363 here to avoid clashes)
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

process.env.TPL_PORT ??= '4363';
const here = dirname(fileURLToPath(import.meta.url));
const art = join(here, '../..');
const tplDir = join(art, 'apps/site/public/templates');
const out = join(tplDir, 'pages');
const cache = join(here, '.cache/pages');
mkdirSync(out, { recursive: true });
mkdirSync(cache, { recursive: true });

const idx = JSON.parse(readFileSync(join(tplDir, 'index.json'), 'utf8'));
const metas = idx.categories.flatMap((c) => JSON.parse(readFileSync(join(art, 'apps/site/public', c.index), 'utf8')));
const multi = metas.filter((m) => m.pages > 1);
const jobs = [];
for (const m of multi) {
  const json = readFileSync(join(art, 'apps/site/public', m.src), 'utf8');
  const hash = createHash('sha256').update(json).digest('hex').slice(0, 12);
  for (let p = 2; p <= m.pages; p++) {
    const name = `${m.id}-p${p}.webp`;
    const cached = join(cache, `${m.id}-p${p}-${hash}.webp`);
    if (existsSync(cached)) writeFileSync(join(out, name), readFileSync(cached));
    else jobs.push({ m, p, json, cached, name });
  }
}
console.log(`page thumbs: ${multi.length} multi-page templates, ${jobs.length} pages to render`);
if (jobs.length) {
  const { openHarness } = await import('../templates/src/harness.ts');
  const { page, close } = await openHarness();
  try {
    let i = 0;
    for (const j of jobs) {
      const file = JSON.parse(j.json);
      const r = await page.evaluate(([f, pg]) => window.__render(f, { long: 400, maxBytes: 20000, page: pg }), [file, j.p - 1]);
      const buf = Buffer.from(r.webp.split(',')[1], 'base64');
      writeFileSync(j.cached, buf);
      writeFileSync(join(out, j.name), buf);
      if (++i % 25 === 0) console.log(`  ${i}/${jobs.length}`);
    }
  } finally {
    await close();
  }
}
console.log(`page thumbs -> ${out}`);
