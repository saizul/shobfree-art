#!/usr/bin/env node
// WP15 screenshots: home (viewport), gallery, topic page, preview modal (multi-page template), at 1440x900 and 390x844.
// Usage (from art/, dist served on :4362): node apps/site/e2e/wp15-shots.mjs <outDir> [--base=http://localhost:4362]
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';

const args = process.argv.slice(2);
const out = resolve(args.find((a) => !a.startsWith('--')) ?? 'shots');
const base = args.find((a) => a.startsWith('--base='))?.slice(7) ?? 'http://localhost:4362';
mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
const settle = async (page) => {
  await page.evaluate(async () => { await document.fonts.ready; });
  await page.waitForTimeout(500);
};
for (const [v, viewport] of [['desktop', { width: 1440, height: 900 }], ['mobile', { width: 390, height: 844 }]]) {
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: 1, isMobile: v === 'mobile', hasTouch: v === 'mobile', reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto(`${base}/`, { waitUntil: 'networkidle' });
  await settle(page);
  await page.screenshot({ path: join(out, `home-${v}.png`) });
  if (v === 'desktop') {
    await page.locator('#tools-h').scrollIntoViewIfNeeded();
    await page.evaluate(() => window.scrollBy(0, -80));
    await settle(page);
    await page.screenshot({ path: join(out, `home-tools-${v}.png`) });
  }
  await page.goto(`${base}/templates/topic/celebration/`, { waitUntil: 'networkidle' });
  await settle(page);
  await page.screenshot({ path: join(out, `topic-${v}.png`) });
  await page.goto(`${base}/templates/search/?q=biday`, { waitUntil: 'networkidle' });
  await settle(page);
  await page.screenshot({ path: join(out, `search-${v}.png`) });
  // modal: a multi-page template
  await page.goto(`${base}/templates/presentation/`, { waitUntil: 'networkidle' });
  await page.locator('[data-tpl-card]').first().click();
  await page.locator('.tpm [data-tpv]').waitFor();
  await page.locator('.tpm [data-step="1"]').first().click().catch(() => {});
  await settle(page);
  await page.screenshot({ path: join(out, `modal-${v}.png`) });
  await ctx.close();
}
await browser.close();
console.log(`shots -> ${out}`);
