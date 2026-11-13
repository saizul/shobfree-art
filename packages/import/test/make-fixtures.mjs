/**
 * Writes the self-made fixtures to a folder for browser tests / manual checks:
 *   node packages/import/test/make-fixtures.mjs <outDir>
 * (sample.pptx from the DrawingML fixture, sample.pdf built with pdf-lib, sample.svg)
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';
import { buildPptx, sampleSlides, PNG2x1 } from './pptx-fixture.ts';

const out = process.argv[2];
if (!out) throw new Error('usage: make-fixtures.mjs <outDir>');
mkdirSync(out, { recursive: true });

writeFileSync(join(out, 'sample.pptx'), await buildPptx(sampleSlides()));

const doc = await PDFDocument.create();
const helvB = await doc.embedFont(StandardFonts.HelveticaBold);
const helv = await doc.embedFont(StandardFonts.Helvetica);
const times = await doc.embedFont(StandardFonts.TimesRoman);
const png = await doc.embedPng(Buffer.from(PNG2x1, 'base64'));
for (let n = 1; n <= 3; n++) {
  const p = doc.addPage([595, 842]);
  p.drawRectangle({ x: 0, y: 642, width: 595, height: 200, color: rgb(0.04, 0.34, 0.84) });
  p.drawText(`Quarterly Report ${n}`, { x: 48, y: 760, size: 34, font: helvB, color: rgb(1, 1, 1) });
  p.drawText('Prepared for the board, November 2026', { x: 48, y: 728, size: 14, font: helv, color: rgb(0.85, 0.9, 1) });
  p.drawCircle({ x: 500, y: 742, size: 60, color: rgb(0.08, 0.72, 0.65), opacity: 0.8 });
  ['Sales grew in every region this quarter, led by', 'online orders and two new shops. Costs stayed', 'flat, so profit rose faster than revenue.'].forEach((l, i) =>
    p.drawText(l, { x: 48, y: 580 - i * 20, size: 14, font: times, color: rgb(0.1, 0.1, 0.1) }),
  );
  [120, 180, 90, 220].forEach((v, i) => p.drawRectangle({ x: 70 + i * 110, y: 200, width: 70, height: v, color: rgb(0.04 + i * 0.2, 0.34, 0.84 - i * 0.15) }));
  p.drawLine({ start: { x: 48, y: 196 }, end: { x: 547, y: 196 }, thickness: 1.5, color: rgb(0.3, 0.3, 0.3) });
  p.drawText('Revenue by quarter', { x: 48, y: 160, size: 12, font: helv, color: rgb(0.4, 0.4, 0.4) });
  p.drawImage(png, { x: 400, y: 60, width: 120, height: 60 });
}
writeFileSync(join(out, 'sample.pdf'), await doc.save());

writeFileSync(
  join(out, 'sample.svg'),
  `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1080" viewBox="0 0 540 540">
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0a57d6"/><stop offset="1" stop-color="#14b8a6"/></linearGradient>
<radialGradient id="r"><stop offset="0" stop-color="#fff59d"/><stop offset="1" stop-color="#ff7043"/></radialGradient>
<clipPath id="c"><circle cx="420" cy="420" r="70"/></clipPath></defs>
<rect width="540" height="540" fill="url(#g)"/>
<circle cx="120" cy="120" r="70" fill="url(#r)"/>
<g transform="rotate(-12 270 270)"><rect x="170" y="230" width="200" height="80" rx="16" fill="#ffffff" opacity=".9"/>
<text x="270" y="282" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="34" fill="#0a57d6">Big Sale</text></g>
<text x="40" y="440" font-family="Georgia" font-size="22" fill="#fff"><tspan x="40" y="440">Every item</tspan><tspan x="40" y="468">half price</tspan></text>
<g clip-path="url(#c)"><rect x="330" y="330" width="180" height="180" fill="#ffd54f"/><path d="M330 330L510 510" stroke="#e91e63" stroke-width="20"/></g>
<path fill-rule="evenodd" d="M400 60h100v100h-100z M425 85h50v50h-50z" fill="#fff"/>
</svg>`,
);
console.log('fixtures written to', out);
