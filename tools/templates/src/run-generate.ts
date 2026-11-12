/**
 * npm run gen -w @art/tool-templates
 * Builds every catalog entry in the harness (real fonts) and writes art/templates/<category>/<id>.json
 * plus art/templates/qa-allow.json (text ids allowed to overlap by design). Stale files are removed.
 */
import { mkdirSync, readdirSync, rmSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import type { Built } from './generate.ts';
import { TEMPLATES, openHarness } from './harness.ts';

const only = process.argv.slice(2);
const { page, close } = await openHarness();
try {
  const built: Built[] = await page.evaluate((ids) => window.__gen(ids.length ? ids : undefined), only);
  const keep = new Set<string>();
  const allow: Record<string, string[]> = {};
  let problems = 0;
  for (const b of built) {
    const dir = join(TEMPLATES, b.file.category);
    mkdirSync(dir, { recursive: true });
    const file = join(dir, `${b.file.id}.json`);
    writeFileSync(file, JSON.stringify(b.file, null, 1) + '\n');
    keep.add(file);
    if (b.overlapOk.length) allow[b.file.id] = b.overlapOk;
    for (const p of b.problems) {
      problems++;
      console.log(`  ! ${b.file.id}: ${p.msg}`);
    }
  }
  if (!only.length) {
    for (const cat of existsSync(TEMPLATES) ? readdirSync(TEMPLATES, { withFileTypes: true }) : [])
      if (cat.isDirectory())
        for (const f of readdirSync(join(TEMPLATES, cat.name)))
          if (!keep.has(join(TEMPLATES, cat.name, f))) rmSync(join(TEMPLATES, cat.name, f));
    writeFileSync(join(TEMPLATES, 'qa-allow.json'), JSON.stringify(allow, null, 1) + '\n');
  }
  console.log(`generated ${built.length} templates, ${problems} generator warnings`);
} finally {
  await close();
}
