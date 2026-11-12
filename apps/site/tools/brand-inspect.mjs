// Lists every path of an SVG with its fill, bounding box and size (to find parts like ".com").
// node apps/site/tools/brand-inspect.mjs file.svg
import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';
const b = await chromium.launch();
const p = await b.newPage();
await p.setContent(readFileSync(process.argv[2], 'utf8'));
const rows = await p.evaluate(() => [...document.querySelectorAll('path')].map((el, i) => {
  const bb = el.getBBox();
  const g = el.closest('g');
  return { i, fill: el.getAttribute('fill'), g: g?.getAttribute('transform') ?? '', x: Math.round(bb.x), y: Math.round(bb.y), w: Math.round(bb.width), h: Math.round(bb.height), len: el.getAttribute('d').length };
}));
console.table(rows);
await b.close();
