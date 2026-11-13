import { defineConfig, devices } from '@playwright/test';

/**
 * WP20 browser tests: 6-group mega menu, "Animated" badges, /templates/animated/, Play preview in the modal and on
 * the template page (lazy iframe player), search synonyms and the two-shard search index.
 * Serve the built site first: `cd art/apps/site && npx astro preview --port 4391 --host 127.0.0.1`,
 * then from art/: `npx playwright test -c tools/seo/playwright.wp20.config.ts` (SITE_BASE overrides the URL).
 */
export default defineConfig({
  testDir: './e2e',
  testMatch: /wp20\.spec\.ts/,
  timeout: 90_000,
  workers: 2,
  reporter: [['list']],
  use: { baseURL: process.env.SITE_BASE ?? 'http://127.0.0.1:4391', headless: true },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } } },
    { name: 'mobile', use: { ...devices['Pixel 7'], viewport: { width: 390, height: 844 } } },
  ],
});
