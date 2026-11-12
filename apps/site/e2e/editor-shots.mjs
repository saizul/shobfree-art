#!/usr/bin/env node
// Editor screenshots for visual review: empty, text selected, panel open (desktop) + mobile sheet.
// Usage (from art/, dist served on :4345): node apps/site/e2e/editor-shots.mjs <outDir> [--base=...]
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';

const args = process.argv.slice(2);
const out = resolve(args.find((a) => !a.startsWith('--')) ?? 'shots');
const base = args.find((a) => a.startsWith('--base='))?.slice(7) ?? 'http://localhost:4345';
mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
const settle = (p, ms = 1500) => p.waitForTimeout(ms);

// desktop
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const p = await ctx.newPage();
  await p.goto(`${base}/editor/?size=fb-post`, { waitUntil: 'networkidle' });
  await settle(p, 2500);
  await p.screenshot({ path: join(out, 'editor-empty-desktop.png') });
  // add a heading via the Text panel, then it is selected
  await p.locator('.sf-rail__btn').nth(2).click();
  await settle(p, 800);
  await p.locator('.sf-textstyle').first().click();
  await settle(p, 1200);
  await p.screenshot({ path: join(out, 'editor-text-desktop.png') });
  await p.locator('.sf-rail__btn').first().click();
  await settle(p, 2500);
  await p.screenshot({ path: join(out, 'editor-panel-desktop.png') });
  await ctx.close();
}
// mobile
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const p = await ctx.newPage();
  await p.goto(`${base}/bn/editor/?size=fb-post`, { waitUntil: 'networkidle' });
  await settle(p, 2500);
  await p.locator('.sf-tabs__btn').first().tap();
  await settle(p, 2500);
  await p.screenshot({ path: join(out, 'editor-sheet-mobile.png') });
  await ctx.close();
}
await browser.close();
console.log('editor shots ->', out);
