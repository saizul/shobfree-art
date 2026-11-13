/**
 * Step 3 (reproducible): download every photo listed in art/data/photos-credits.json, re-verify its licence from the
 * API metadata, and write WebP files into apps/site/public/templates/assets/ (gitignored):
 *   <id>.webp    long side <= 1600 px, <= 150 KB
 *   <id>-s.webp  long side <= 400 px (thumbnails / quick previews)
 * Also writes w/h/bytes back into the credits file. Originals are cached in tools/templates/.cache/photos/src/.
 *   node tools/templates/scripts/photos-build.mjs [--force]
 * Exit code 1 if any photo fails the licence check or download.
 */
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';
import { ASSETS, CACHE, CREDITS, commonsFile, getBuffer, openverseImage, sleep } from './photos-lib.mjs';

const force = process.argv.includes('--force');
const credits = JSON.parse(readFileSync(CREDITS, 'utf8'));
mkdirSync(ASSETS, { recursive: true });
const SRC = join(CACHE, 'src');
mkdirSync(SRC, { recursive: true });
const LONG = 1600, SMALL = 400, MAX = 150_000;
let failed = 0, total = 0;

for (const p of credits.photos) {
  const out = join(ASSETS, `${p.id}.webp`), outS = join(ASSETS, `${p.id}-s.webp`);
  const srcFile = join(SRC, `${p.id}.img`);
  try {
    // licence re-check from the API every run (cheap) unless the asset is already built and verified
    if (force || !existsSync(srcFile) || !p.verified) {
      let url;
      if (p.provider === 'wikimedia-commons') {
        const r = await commonsFile(p.key, LONG);
        if (!r) throw new Error('file not found');
        if (!r.licence.ok) throw new Error(`licence check failed: ${r.licence.why}`);
        url = r.thumb;
        p.license = r.licence.license;
        p.licenseUrl = r.licence.licenseUrl;
      } else if (p.provider === 'openverse') {
        const r = await openverseImage(p.key);
        if (!['cc0', 'pdm'].includes(r.license)) throw new Error(`licence check failed: ${r.license}`);
        url = r.url;
      } else throw new Error(`unknown provider ${p.provider}`);
      if (force || !existsSync(srcFile)) writeFileSync(srcFile, await getBuffer(url));
      p.verified = new Date().toISOString().slice(0, 10);
      await sleep(250);
    }
    if (force || !existsSync(out) || !existsSync(outS)) {
      const src = readFileSync(srcFile);
      const big = sharp(src).rotate().resize(LONG, LONG, { fit: 'inside', withoutEnlargement: true });
      let q = 80, buf;
      for (; q >= 40; q -= 5) {
        buf = await big.clone().webp({ quality: q, effort: 5 }).toBuffer();
        if (buf.length <= MAX) break;
      }
      // still too big (busy textures): step the size down before giving up on the byte budget
      for (const side of [1280, 1100, 960]) {
        if (buf.length <= MAX) break;
        for (q = 70; q >= 40; q -= 10) {
          buf = await big.clone().resize(side, side, { fit: 'inside' }).webp({ quality: q, effort: 5 }).toBuffer();
          if (buf.length <= MAX) break;
        }
      }
      writeFileSync(out, buf);
      writeFileSync(outS, await sharp(src).rotate().resize(SMALL, SMALL, { fit: 'inside' }).webp({ quality: 70, effort: 5 }).toBuffer());
    }
    const m = await sharp(out).metadata();
    p.w = m.width;
    p.h = m.height;
    p.bytes = statSync(out).size;
    total += p.bytes + statSync(outS).size;
  } catch (e) {
    failed++;
    console.log(`  ! ${p.id} (${p.key}): ${e.message}`);
  }
}
credits.generated = new Date().toISOString().slice(0, 10);
credits.note = 'CC0 / public-domain photos used by ShobFree Art templates. Licence verified per file from the source API (Wikimedia Commons extmetadata License = cc0 / pd, no restrictions; Openverse license = cc0 / pdm). No attribution is required; credits are kept as a courtesy.';
const ordered = { generated: credits.generated, note: credits.note, total: credits.photos.length, photos: credits.photos };
writeFileSync(CREDITS, JSON.stringify(ordered, null, 1) + '\n');
console.log(`photos: ${credits.photos.length}, failed ${failed}, assets ${(total / 1e6).toFixed(2)} MB -> ${ASSETS}`);
if (failed) process.exit(1);
