/**
 * Step 2 (after looking at the review sheets): add reviewed candidates to art/data/photos-credits.json.
 *   node tools/templates/scripts/photos-pick.mjs coffee:0,1,6 food:3,8 [--as theme2,theme3]
 * `theme:indexes` refer to the numbered review sheet of that theme. Already-recorded files are skipped.
 * Only candidates whose licence check passed are accepted (re-checked again by photos-build.mjs).
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { CACHE, CREDITS } from './photos-lib.mjs';

const cand = JSON.parse(readFileSync(join(CACHE, 'candidates.json'), 'utf8'));
const credits = existsSync(CREDITS) ? JSON.parse(readFileSync(CREDITS, 'utf8')) : { photos: [] };
const have = new Set(credits.photos.map((p) => p.key));
let added = 0;
for (const arg of process.argv.slice(2)) {
  const [spec, extra] = arg.split('+');
  const [theme, idx] = spec.split(':');
  const themes = [theme === 'food2' ? 'food' : theme, ...(extra ? extra.split(',') : [])];
  const base = themes[0];
  for (const i of idx.split(',').map(Number)) {
    const c = cand[theme]?.[i];
    if (!c) { console.log(`  ! ${theme}:${i} not found`); continue; }
    if (!c.licence.ok) { console.log(`  ! ${theme}:${i} licence failed`); continue; }
    if (have.has(c.key)) { console.log(`  = ${theme}:${i} already recorded`); continue; }
    let n = 1;
    while (credits.photos.some((p) => p.id === `${base}-${String(n).padStart(2, '0')}`)) n++;
    credits.photos.push({
      id: `${base}-${String(n).padStart(2, '0')}`,
      themes: [...new Set(themes)],
      provider: c.provider,
      key: c.key,
      title: c.title.slice(0, 140),
      creator: c.creator.slice(0, 120),
      license: c.licence.license,
      licenseUrl: c.licence.licenseUrl,
      source: c.source,
    });
    have.add(c.key);
    added++;
  }
}
credits.photos.sort((a, b) => a.id.localeCompare(b.id, 'en', { numeric: true }));
writeFileSync(CREDITS, JSON.stringify({ ...credits, total: credits.photos.length }, null, 1) + '\n');
console.log(`added ${added}, total ${credits.photos.length}`);
