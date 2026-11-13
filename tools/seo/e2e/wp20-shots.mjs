#!/usr/bin/env node
// WP20 screenshots (desktop 1440x900 + mobile 390x844) against a served dist (astro preview).
// Usage (from art/): node tools/seo/e2e/wp20-shots.mjs [outDir]   SITE_BASE defaults to http://127.0.0.1:4391
import { mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { chromium } from 'playwright';

const base = process.env.SITE_BASE ?? 'http://127.0.0.1:4391';
const out = resolve(process.argv[2] ?? join(import.meta.dirname, '../../../../docs/art/shots/WP20'));
const only = process.argv.slice(3);
mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
const want = (n) => !only.length || only.includes(n);
try {
  const d = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  if (want('menu')) {
    await d.goto(`${base}/templates/`);
    await d.click('.mnav details.mm:first-of-type > summary');
    await d.waitForTimeout(300);
    await d.screenshot({ path: join(out, 'menu-desktop.png') });
  }
  if (want('animated')) {
    await d.goto(`${base}/templates/animated/`);
    await d.screenshot({ path: join(out, 'animated-desktop.png') });
  }
  if (want('play')) {
    await d.goto(`${base}/templates/animated/`);
    await d.click('.tgrid a[data-tpl]');
    await d.waitForSelector('dialog[open] [data-play]');
    await d.click('dialog[open] [data-play]');
    await d.waitForSelector('dialog[open] .tpv.is-playing', { timeout: 60_000 });
    await d.waitForTimeout(1200);
    await d.screenshot({ path: join(out, 'play-modal-desktop.png') });
  }
  if (want('maker')) {
    await d.goto(`${base}/video-maker/`);
    await d.screenshot({ path: join(out, 'video-maker-desktop.png') });
  }
  const m = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  if (want('menu')) {
    await m.goto(`${base}/templates/`);
    await m.click('details.menu > summary');
    await m.click('details.menu .acc > summary');
    await m.click('details.menu .acc--sub:last-of-type > summary');
    await m.waitForTimeout(300);
    await m.screenshot({ path: join(out, 'menu-mobile.png') });
  }
  if (want('animated')) {
    await m.goto(`${base}/templates/animated/`);
    await m.evaluate(() => scrollTo(0, 520));
    await m.screenshot({ path: join(out, 'animated-mobile.png') });
  }
  if (want('play')) {
    await m.goto(`${base}/templates/animated/`);
    const id = await m.getAttribute('.tgrid a[data-tpl]', 'data-tpl');
    await m.goto(`${base}/templates/t/${id}/`);
    await m.click('[data-play]');
    await m.waitForSelector('.tpv.is-playing', { timeout: 60_000 });
    await m.waitForTimeout(1200);
    await m.screenshot({ path: join(out, 'play-page-mobile.png') });
  }
} finally {
  await browser.close();
}
console.log(`shots -> ${out}`);
