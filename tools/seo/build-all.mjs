#!/usr/bin/env node
/**
 * One-command build of art.shobfree.com (WP19): `npm run build:all` from art/.
 *
 *   1. assets         icons + fonts (npm run assets)
 *   2. photos         CC0 template photos (tools/templates/scripts/photos-build.mjs) — skipped when every
 *                     photo in data/photos-credits.json is already built; network only when files are missing
 *   3. templates      gen (art/templates/*.json, deterministic) + build (thumbnails, index) --no-sheets
 *   4. video thumbs   poster-frame thumbnails of video templates (npm run video-thumbs -w @art/media)
 *   5. video clips    hover-preview clips of animated templates (npm run video-clips -w @art/media, WP22, cached)
 *   6. page thumbs    pages 2..N of multi-page templates (tools/seo/page-thumbs.mjs, cached)
 *   7. site           astro build + OG images (npm run build)
 *   8. seo check      tools/seo/check.mjs on dist/
 *
 * Flags: --from=<step> start at a step (e.g. --from=site), --skip=<step,step>, --qa (full template QA after gen).
 * Env: TPL_PORT (template harness, default 4335), MEDIA_PORT (video thumbs + clips, default 4363).
 * Needs once per machine: `npx playwright install chromium`. Exit code != 0 on the first failing step.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ART = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const args = process.argv.slice(2);
const opt = (k) => args.find((a) => a.startsWith(`--${k}=`))?.split('=')[1];
const from = opt('from');
const skip = new Set((opt('skip') ?? '').split(',').filter(Boolean));
const qa = args.includes('--qa');

const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';
const run = (cmd, argv, env = {}) => execFileSync(cmd, argv, { cwd: ART, stdio: 'inherit', env: { ...process.env, ...env } });

function photosMissing() {
  const credits = JSON.parse(readFileSync(join(ART, 'data', 'photos-credits.json'), 'utf8'));
  const dir = join(ART, 'apps', 'site', 'public', 'templates', 'assets');
  return credits.photos.filter((p) => !existsSync(join(dir, `${p.id}.webp`)) || !existsSync(join(dir, `${p.id}-s.webp`))).length;
}

const STEPS = [
  ['assets', () => run(npm, ['run', 'assets'])],
  ['photos', () => {
    const missing = photosMissing();
    if (!missing) return console.log('all photos present, skipped (network not needed)');
    console.log(`${missing} photo(s) missing -> downloading (network)`);
    run('node', ['tools/templates/scripts/photos-build.mjs']);
  }],
  ['templates', () => {
    run(npm, ['run', 'gen', '-w', '@art/tool-templates']);
    if (qa) run(npm, ['run', 'qa', '-w', '@art/tool-templates']);
    run(npm, ['run', 'build', '-w', '@art/tool-templates', '--', '--no-sheets']);
  }],
  ['video-thumbs', () => run(npm, ['run', 'video-thumbs', '-w', '@art/media'])],
  ['video-clips', () => run(npm, ['run', 'video-clips', '-w', '@art/media'])],
  ['page-thumbs', () => run('node', ['tools/seo/page-thumbs.mjs'], { TPL_PORT: process.env.TPL_PORT ?? '4363' })],
  ['site', () => { run(npm, ['run', 'build']); run('node', ['tools/seo/cache-bust.mjs']); }],
  ['seo-check', () => run('node', ['tools/seo/check.mjs'])],
];

if (from && !STEPS.some(([n]) => n === from)) {
  console.error(`unknown step "${from}" (steps: ${STEPS.map(([n]) => n).join(', ')})`);
  process.exit(2);
}
const t0 = Date.now();
const times = [];
let on = !from;
for (const [name, fn] of STEPS) {
  if (name === from) on = true;
  if (!on || skip.has(name)) continue;
  console.log(`\n\x1b[1m== build:all ${name}\x1b[0m`);
  const t = Date.now();
  try {
    fn();
  } catch (e) {
    console.error(`\nbuild:all failed at step "${name}" (${e.status ?? e.message}). Resume with: npm run build:all -- --from=${name}`);
    process.exit(typeof e.status === 'number' && e.status ? e.status : 1);
  }
  times.push([name, (Date.now() - t) / 1000]);
}
const total = (Date.now() - t0) / 1000;
console.log('\n== build:all done');
for (const [n, s] of times) console.log(`  ${n.padEnd(13)} ${s.toFixed(1)} s`);
console.log(`  ${'total'.padEnd(13)} ${total.toFixed(1)} s (${(total / 60).toFixed(1)} min)`);
