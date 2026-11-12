#!/usr/bin/env node
// Screenshots for visual review. Usage (from art/, dist served on :4345):
//   node apps/site/e2e/shots.mjs <outDir> [name=path ...] [--full] [--base=http://localhost:4345]
// Without page args it shoots the WP12 set (home EN/BN, templates p1/p2) at 1440x900 and 390x844.
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';

const args = process.argv.slice(2);
const out = resolve(args.find((a) => !a.startsWith('--') && !a.includes('=')) ?? 'shots');
const base = (args.find((a) => a.startsWith('--base='))?.slice(7)) ?? 'http://localhost:4345';
const full = args.includes('--full');
const only = args.find((a) => a.startsWith('--only='))?.slice(7);
let pages = args.filter((a) => a.includes('=') && !a.startsWith('--')).map((a) => a.split('='));
if (!pages.length) pages = [['home', '/'], ['home-bn', '/bn/'], ['templates', '/templates/'], ['templates-p2', '/templates/page/2/']];
const sizes = [['desktop', { width: 1440, height: 900 }], ['mobile', { width: 390, height: 844 }]].filter(([n]) => !only || n === only);
mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
for (const [vname, viewport] of sizes) {
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: 1, isMobile: vname === 'mobile', hasTouch: vname === 'mobile' });
  const page = await ctx.newPage();
  for (const [name, path] of pages) {
    await page.goto(base + path, { waitUntil: 'networkidle' });
    await page.evaluate(async () => {
      await document.fonts.ready;
      // force lazy images in for full-page shots
      for (const img of document.querySelectorAll('img[loading="lazy"]')) img.loading = 'eager';
    });
    await page.waitForTimeout(400);
    // --open=N opens the N-th header menu (0-based; on mobile the drawer + its first accordion)
    const open = args.find((a) => a.startsWith('--open='))?.slice(7);
    if (open !== undefined) {
      await page.evaluate((i) => {
        const vis = [...document.querySelectorAll('details[data-mm]')].filter((d) => d.offsetParent !== null);
        const d = vis[Number(i)] ?? vis[0];
        d.open = true;
        const acc = d.querySelector('details.acc');
        if (acc) { acc.open = true; acc.querySelector('details.acc')?.setAttribute('open', ''); }
      }, open);
      await page.waitForTimeout(300);
    }
    await page.screenshot({ path: join(out, `${name}-${vname}.png`), fullPage: full });
  }
  await ctx.close();
}
await browser.close();
console.log('shots written to', out);
