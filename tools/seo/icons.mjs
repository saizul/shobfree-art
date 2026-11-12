// Renders the favicon set (PNG) from apps/site/public/favicon.svg. Rerunnable; outputs are committed.
// Usage (from art/): node tools/seo/icons.mjs
import sharp from 'sharp';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const pub = join(dirname(fileURLToPath(import.meta.url)), '../../apps/site/public');
const svg = readFileSync(join(pub, 'favicon.svg'));
const out = [
  ['favicon-32.png', 32],
  ['apple-touch-icon.png', 180],
  ['icon-192.png', 192],
  ['icon-512.png', 512],
];
for (const [name, size] of out) {
  await sharp(svg, { density: 72 * (size / 32) }).resize(size, size).png({ compressionLevel: 9 }).toFile(join(pub, name));
}
// Maskable: full-bleed accent square with the mark inside the 80% safe zone.
const inner = await sharp(svg, { density: 72 * (360 / 32) }).resize(360, 360).png().toBuffer();
await sharp({ create: { width: 512, height: 512, channels: 4, background: '#4f46e5' } })
  .composite([{ input: inner, left: 76, top: 76 }])
  .png({ compressionLevel: 9 })
  .toFile(join(pub, 'icon-maskable-512.png'));
console.log('icons written to', pub);
