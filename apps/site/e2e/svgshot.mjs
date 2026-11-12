// Render an SVG file to PNG for visual review: node apps/site/e2e/svgshot.mjs out.png file.svg [width] [bg]
import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';
const [out, file, w = '800', bg = '#fff'] = process.argv.slice(2);
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: Number(w) + 40, height: 400 } });
const svg = readFileSync(file, 'utf8').replace('<svg', '<svg style="width:100%;height:auto;display:block"');
await p.setContent(`<body style="margin:0;background:${bg}"><div style="width:${w}px;padding:10px">${svg}</div></body>`);
await p.locator('div').screenshot({ path: out });
await b.close();
