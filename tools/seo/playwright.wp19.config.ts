import { defineConfig, devices } from '@playwright/test';

/**
 * WP19 pre-deploy smoke tests on the real site + editor (symbols/emoji typing + PNG/PDF/SVG export,
 * no console errors on home / gallery / editor / template open / PNG export, cold cache).
 * Serve the built site first: `cd art/apps/site && npx astro preview --port 4390` (python http.server resets
 * aborted thumbnail requests -> spurious ERR_CONNECTION_RESET console errors),
 * then `npx playwright test -c tools/seo/playwright.wp19.config.ts` from art/ (SITE_BASE overrides the URL).
 * Browsers: chromium, webkit, firefox (`npx playwright install webkit firefox` once).
 */
export default defineConfig({
  testDir: './e2e',
  testMatch: /wp19\.spec\.ts/,
  timeout: 120_000,
  workers: 1,
  reporter: [['list']],
  use: { baseURL: process.env.SITE_BASE ?? 'http://127.0.0.1:4390', headless: true, acceptDownloads: true },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } } },
    { name: 'webkit', use: { ...devices['Desktop Safari'], viewport: { width: 1440, height: 900 } } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'], viewport: { width: 1440, height: 900 } } },
  ],
});
