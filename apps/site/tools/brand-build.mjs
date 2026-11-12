#!/usr/bin/env node
/**
 * Builds the "ShobFree Art" brand files from the owner's own ShobFree brand masters (brand-v2/svg, vector, ~140 KB each):
 *   - keeps the S-bag icon and the "shobfree" wordmark (drops ".com"),
 *   - simplifies the traced outlines (sampled + Ramer–Douglas–Peucker, integer relative coordinates) to a few KB,
 *   - adds the word "Art" (outlines of Nunito Black, OFL-1.1, via harfbuzzjs) and a paint brush with a colourful stroke
 *     drawn here (our own artwork, brand colours),
 *   - writes art/apps/site/public/brand/*.svg, favicon.svg and the PNG icon set.
 * Usage (from art/): node apps/site/tools/brand-build.mjs
 */
import { chromium } from 'playwright';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { decompress } from 'wawoff2';
import * as hb from 'harfbuzzjs';

const here = dirname(fileURLToPath(import.meta.url));
const art = resolve(here, '../../..');
const master = readFileSync(resolve(art, '../brand-v2/svg/shobfree-logo-horizontal-color.svg'), 'utf8');
const pub = join(art, 'apps/site/public');
const outDir = join(pub, 'brand');
mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage();

// ---------- 1. simplify master paths in the browser (local coordinates, gradients untouched) ----------
await page.setContent(master);
const parts = await page.evaluate((EPS) => {
  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.querySelector('svg');
  const rdp = (pts, eps) => {
    if (pts.length < 3) return pts;
    const [a, b] = [pts[0], pts[pts.length - 1]];
    let idx = -1, max = 0;
    const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1e-9;
    for (let i = 1; i < pts.length - 1; i++) {
      const d = Math.abs(dy * pts[i][0] - dx * pts[i][1] + b[0] * a[1] - b[1] * a[0]) / L;
      if (d > max) { max = d; idx = i; }
    }
    if (max <= eps) return [a, b];
    return [...rdp(pts.slice(0, idx + 1), eps).slice(0, -1), ...rdp(pts.slice(idx), eps)];
  };
  const out = [];
  document.querySelectorAll('path').forEach((el, i) => {
    const g = el.parentElement;
    const subs = el.getAttribute('d').split(/(?=M)/).map((s) => s.trim()).filter(Boolean);
    let d = '';
    for (const s of subs) {
      const tmp = document.createElementNS(NS, 'path');
      tmp.setAttribute('d', s);
      g.appendChild(tmp);
      const len = tmp.getTotalLength();
      const n = Math.max(8, Math.ceil(len / 1.5));
      const pts = [];
      for (let k = 0; k < n; k++) { const p = tmp.getPointAtLength((len * k) / n); pts.push([p.x, p.y]); }
      tmp.remove();
      // closed ring: split at the farthest point so RDP keeps both halves
      let far = 0, fd = 0;
      pts.forEach((p, k) => { const dd = Math.hypot(p[0] - pts[0][0], p[1] - pts[0][1]); if (dd > fd) { fd = dd; far = k; } });
      const ring = [...rdp(pts.slice(0, far + 1), EPS).slice(0, -1), ...rdp([...pts.slice(far), pts[0]], EPS).slice(0, -1)];
      if (ring.length < 3) continue;
      let px = Math.round(ring[0][0]), py = Math.round(ring[0][1]);
      d += `M${px} ${py}l`;
      const segs = [];
      for (const p of ring.slice(1)) {
        const x = Math.round(p[0]), y = Math.round(p[1]);
        if (x === px && y === py) continue;
        segs.push(`${x - px} ${y - py}`.replace(/ -/g, '-'));
        px = x; py = y;
      }
      d += segs.join(' ').replace(/ -/g, '-') + 'z';
    }
    const bb = el.getBBox();
    out.push({ i, group: g.getAttribute('transform'), fill: el.getAttribute('fill'), x: bb.x, d });
  });
  return out;
}, 2.4);

const grad = (id) => {
  const m = master.match(new RegExp(`<linearGradient id="${id}"[\\s\\S]*?</linearGradient>`));
  return m ? m[0] : '';
};
const iconParts = parts.filter((p) => p.group === 'translate(-17,-46) scale(0.33333)');
const wordParts = parts.filter((p) => p.group !== 'translate(-17,-46) scale(0.33333)' && p.x < 4250); // drop ".com" (dot + letters)
const used = [...new Set([...iconParts, ...wordParts].map((p) => p.fill).filter((f) => f.startsWith('url(')).map((f) => f.slice(5, -1)))];
const defs = used.map(grad).join('').replace(/(\d+\.\d)\d+/g, '$1');
const pathEl = (p) => `<path fill="${p.fill}" fill-rule="evenodd" d="${p.d}"/>`;
const ICON = `<g transform="translate(85.7 50) scale(.6983)"><g transform="translate(-17 -46) scale(.33333)">${iconParts.map(pathEl).join('')}</g></g>`;
const WORD = `<g transform="translate(654.3 201.1) scale(.65049) translate(-12 -39) scale(.33333)">${wordParts.map(pathEl).join('')}</g>`;

// ---------- 2. "Art" outlines (Nunito Black, OFL) ----------
const ttf = await decompress(readFileSync(join(pub, 'fonts/nunito/900-latin.woff2')));
const face = new hb.Face(new hb.Blob(ttf));
const font = new hb.Font(face);
const upem = face.upem ?? 1000;
const buf = new hb.Buffer();
buf.addText('Art');
buf.guessSegmentProperties();
hb.shape(font, buf);
const SIZE = 262; // cap height ≈ wordmark ascender height
const k = SIZE / upem;
let pen = 0;
let artD = '';
const glyphs = buf.getGlyphInfosAndPositions();
if (process.env.BRAND_DEBUG) console.log(glyphs[0]);
for (const g of glyphs) {
  const gp = font.glyphToPath(g.codepoint);
  artD += gp.replace(/(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/g, (_, x, y) => `${Math.round(Number(x) + pen)} ${Math.round(-Number(y))}`).replace(/ -/g, '-');
  pen += (g.x_advance ?? g.ax ?? g.xAdvance) - 6;
}
const ART_X = 1608, BASE = 397;
const ART = `<path fill="url(#artg)" transform="translate(${ART_X} ${BASE}) scale(${k.toFixed(4)})" d="${artD}"/>`;
const artW = pen * k;

// ---------- 3. brush + paint stroke (drawn for this logo) ----------
const bx = ART_X + artW + 26; // left of the brush area
const BRUSH = `
<path fill="url(#strokeg)" d="M${bx - 6} ${BASE - 4}c40-34 96-46 146-30 38 12 66 10 98-8-18 40-58 62-104 58-44-4-80-14-140-20z"/>
<g transform="translate(${bx + 128} ${BASE - 70}) rotate(-38)">
  <rect x="-15" y="-232" width="30" height="190" rx="15" fill="url(#handleg)"/>
  <rect x="-19" y="-52" width="38" height="44" rx="6" fill="#c9d3e3"/>
  <rect x="-19" y="-40" width="38" height="8" fill="#9fb0c8"/>
  <path fill="url(#tipg)" d="M-19-10h38c2 30-6 58-19 78-13-20-21-48-19-78z"/>
</g>`;
const EXTRA_DEFS = `
<linearGradient id="artg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#031434"/><stop offset="1" stop-color="#0b2a5c"/></linearGradient>
<linearGradient id="strokeg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0696FF"/><stop offset=".5" stop-color="#08CABF"/><stop offset="1" stop-color="#A7DA55"/></linearGradient>
<linearGradient id="handleg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#12ACFF"/><stop offset="1" stop-color="#06185A"/></linearGradient>
<linearGradient id="tipg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0738CA"/><stop offset="1" stop-color="#08CABF"/></linearGradient>`;

const W = Math.ceil(bx + 260 - 60);
const logo = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="60 40 ${W} 520"><title>ShobFree Art</title><defs>${defs}${EXTRA_DEFS}</defs>${ICON}${WORD}${ART}${BRUSH}</svg>\n`;
writeFileSync(join(outDir, 'shobfree-art-logo.svg'), logo);

// icon only (S bag) + a small brush accent, square
const ICON_ONLY = `<g transform="translate(-17 -46) scale(.33333)">${iconParts.map(pathEl).join('')}</g>`;
// Square icon: S-bag top-left, a small brush + paint stroke in the bottom-right corner (white outline keeps it legible at 16 px).
const ACCENT = `<g stroke="#fff" stroke-width="14" paint-order="stroke" stroke-linejoin="round">
<path fill="url(#strokeg)" d="M520 742c50-40 120-54 182-34 30 10 52 8 82-6-14 44-62 72-118 66-56-6-92-20-146-26z"/>
<g transform="translate(700 610) rotate(-38) scale(1.35)"><rect x="-15" y="-170" width="30" height="128" rx="15" fill="url(#handleg)"/><rect x="-19" y="-52" width="38" height="44" rx="6" fill="#c9d3e3"/><path fill="url(#tipg)" d="M-19-10h38c2 30-6 58-19 78-13-20-21-48-19-78z"/></g></g>`;
const iconSvg = (bg) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800"><title>ShobFree Art</title><defs>${defs}${EXTRA_DEFS}</defs>${bg ? `<rect width="800" height="800" rx="${bg === 'mask' ? 0 : 150}" fill="#fff"/>` : ''}<g transform="${bg === 'mask' ? 'translate(120 100) scale(.78)' : bg ? 'translate(60 40) scale(.84)' : 'translate(0 0) scale(.92)'}"><g transform="${bg === 'mask' ? 'translate(0 0)' : ''}">${ICON_ONLY}</g></g><g transform="${bg === 'mask' ? 'translate(100 80) scale(.8)' : bg ? 'translate(40 30) scale(.9)' : ''}">${ACCENT}</g></svg>\n`;
writeFileSync(join(outDir, 'shobfree-art-icon.svg'), iconSvg(false));
writeFileSync(join(pub, 'favicon.svg'), iconSvg(false));

// ---------- 4. PNG icon set ----------
const png = async (svg, size, file) => {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(`<body style="margin:0">${svg.replace('<svg', `<svg width="${size}" height="${size}"`)}</body>`);
  await page.locator('svg').screenshot({ path: join(pub, file), omitBackground: true });
};
await png(iconSvg(false), 32, 'favicon-32.png');
await png(iconSvg(true), 180, 'apple-touch-icon.png');
await png(iconSvg(true), 192, 'icon-192.png');
await png(iconSvg(true), 512, 'icon-512.png');
await png(iconSvg('mask'), 512, 'icon-maskable-512.png');
await browser.close();
console.log(`brand: logo ${logo.length} B, icon ${iconSvg(false).length} B -> ${outDir}`);
