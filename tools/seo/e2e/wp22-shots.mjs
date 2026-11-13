// WP22 screenshots: hover clip on desktop, touch autoplay on mobile. Needs `astro preview --port 4392`.
// node tools/seo/e2e/wp22-shots.mjs <outDir>
import { chromium, devices } from '@playwright/test';

const out = process.argv[2] ?? '.';
const base = process.env.SITE_BASE ?? 'http://127.0.0.1:4392';
const b = await chromium.launch();
const d = await b.newPage({ viewport: { width: 1440, height: 900 } });
await d.goto(`${base}/templates/animated/`);
await d.locator('a.tcard[data-clip]').nth(1).hover();
await d.locator('img.clip').waitFor();
await d.waitForTimeout(1200);
await d.screenshot({ path: `${out}/desktop-hover.png` });
const ctx = await b.newContext({ ...devices['Pixel 7'], viewport: { width: 390, height: 844 } });
const m = await ctx.newPage();
await m.goto(`${base}/templates/animated/`);
await m.locator('a.tcard[data-clip]').nth(2).evaluate((e) => e.scrollIntoView({ block: 'center' }));
await m.locator('img.clip').waitFor();
await m.waitForTimeout(1200);
await m.screenshot({ path: `${out}/mobile-touch.png` });
await b.close();
