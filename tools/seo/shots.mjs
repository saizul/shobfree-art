#!/usr/bin/env node
// Screenshots of key pages at desktop (1440x900) and mobile (390x844) widths.
// Usage (from art/, with `npm run preview` running): node tools/seo/shots.mjs <outDir> [baseUrl]
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';

const out = resolve(process.argv[2] ?? 'shots');
const base = process.argv[3] ?? 'http://localhost:4334';
const pages = [
  ['home', '/'],
  ['maker-facebook-post', '/facebook-post-maker/'],
  ['bn-home', '/bn/'],
];
const sizes = [
  ['desktop', { width: 1440, height: 900 }],
  ['mobile', { width: 390, height: 844 }],
];
mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
for (const [vname, viewport] of sizes) {
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  for (const [name, path] of pages) {
    await page.goto(base + path, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: join(out, `${name}-${vname}.png`), fullPage: false });
  }
  await ctx.close();
}
await browser.close();
console.log('shots written to', out);
