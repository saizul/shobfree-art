/**
 * Font pipeline step 2: renders every family's name in its own font into WebP sprites
 * (Playwright + canvas), so the picker never loads 100 fonts. Updates FontFamily.preview.
 * Sprite cells are CELL_W x CELL_H CSS px drawn at 2x: show with
 *   background: url(sprite) 0 -{y}px / {CELL_W}px auto;  width: CELL_W; height: {h}
 */
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { chromium } from '@playwright/test';
import type { FontsManifest } from '@art/schema';
import { contentHash } from '../../icons/src/lib.ts';
import { ORIGIN, PUB, servePublic } from './serve.ts';
import { writeManifest } from './build.ts';

export const CELL_W = 300;
export const CELL_H = 40;
const PER_SPRITE = 50;
const SCALE = 2;

const manifest = JSON.parse(readFileSync(join(PUB, 'data', 'fonts.json'), 'utf8')) as FontsManifest;
const ranges = JSON.parse(readFileSync(join(PUB, 'data', 'fonts-ranges.json'), 'utf8')) as { subsets: Record<string, string>; overrides: Record<string, string> };
const outDir = join(PUB, 'fonts', '_preview');
rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage();
await servePublic(page, { '/blank.html': '<!doctype html><meta charset="utf-8"><body></body>' });
await page.goto(`${ORIGIN}/blank.html`);

for (let start = 0; start < manifest.families.length; start += PER_SPRITE) {
  const fams = manifest.families.slice(start, start + PER_SPRITE).map((f) => {
    const w = f.weights.includes(400) ? 400 : f.weights[0]!;
    const files = Object.entries(f.files[String(w)]!).map(([sub, url]) => ({ url, range: ranges.overrides[`${f.id}:${sub}`] ?? ranges.subsets[sub]! }));
    return { id: f.id, label: f.script === 'bn' ? `${f.name} · বাংলা` : f.name, w, files };
  });
  const dataUrl = await page.evaluate(
    async ({ fams, CELL_W, CELL_H, SCALE }) => {
      await Promise.all(
        fams.flatMap((f) =>
          f.files.map(async ({ url, range }) => {
            const face = new FontFace(`pv-${f.id}`, `url(${url})`, { weight: String(f.w), unicodeRange: range });
            (document.fonts as unknown as { add(f: FontFace): void }).add(await face.load());
          }),
        ),
      );
      const c = document.createElement('canvas');
      c.width = CELL_W * SCALE;
      c.height = CELL_H * SCALE * fams.length;
      const ctx = c.getContext('2d')!;
      ctx.scale(SCALE, SCALE);
      ctx.fillStyle = '#1f2328';
      ctx.textBaseline = 'middle';
      fams.forEach((f, i) => {
        let size = 24;
        ctx.font = `${f.w} ${size}px "pv-${f.id}"`;
        const width = ctx.measureText(f.label).width;
        if (width > CELL_W - 8) {
          size = Math.floor((size * (CELL_W - 8)) / width);
          ctx.font = `${f.w} ${size}px "pv-${f.id}"`;
        }
        ctx.fillText(f.label, 4, i * CELL_H + CELL_H / 2);
      });
      return c.toDataURL('image/webp', 0.85);
    },
    { fams, CELL_W, CELL_H, SCALE },
  );
  const buf = Buffer.from(dataUrl.split(',')[1]!, 'base64');
  if (!dataUrl.startsWith('data:image/webp')) throw new Error('browser did not produce webp');
  const n = start / PER_SPRITE;
  const file = `sprite-${n}-${contentHash(buf)}.webp`;
  writeFileSync(join(outDir, file), buf);
  fams.forEach((f, i) => {
    const fam = manifest.families.find((x) => x.id === f.id)!;
    fam.preview = { sprite: `/fonts/_preview/${file}`, y: i * CELL_H, h: CELL_H };
  });
  console.log(file, buf.length, 'bytes', fams.length, 'families');
}
await browser.close();
writeManifest(manifest);
