import { defineConfig, devices } from '@playwright/test';

/**
 * WP19: the main editor suites (packages/ui/e2e editor + wp14 + storage, desktop) on WebKit and Firefox (and Chromium for
 * comparison). Needs `astro dev` (the suites use ?mock=1 and dev-only hooks): `cd art/apps/site && npx astro dev --port 4390`,
 * then from art/: `npx playwright test -c tools/seo/playwright.browsers.config.ts [--project webkit]`.
 * The suites write screenshots into docs/art/shots/WP2|WP14 — `git checkout -- docs/art/shots` afterwards.
 */
const base = process.env.UI_BASE ?? 'http://127.0.0.1:4390';
const desk = { viewport: { width: 1440, height: 900 }, baseURL: base };
export default defineConfig({
  testDir: '../../packages/ui/e2e',
  testMatch: /(editor|wp14|storage)\.spec\.ts/,
  grep: /@desktop/,
  timeout: 120_000,
  workers: 1,
  reporter: [['list']],
  use: { headless: true },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'], ...desk, permissions: ['clipboard-read', 'clipboard-write'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'], ...desk } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'], ...desk } },
  ],
});
