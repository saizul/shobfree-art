import { defineConfig } from '@playwright/test';

/**
 * WP23 import e2e on the real editor. Start the site first:
 *   cd art/apps/site && npx astro dev --port 4405
 * then from art/packages/import:  npx playwright test   (IMPORT_BASE overrides the URL)
 */
export default defineConfig({
  testDir: './e2e',
  timeout: 120_000,
  workers: 1,
  reporter: [['list']],
  use: { baseURL: process.env.IMPORT_BASE ?? 'http://127.0.0.1:4405', browserName: 'chromium', headless: true, acceptDownloads: true },
  projects: [
    { name: 'desktop', use: { viewport: { width: 1440, height: 900 } }, grep: /@desktop/ },
    { name: 'mobile', use: { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }, grep: /@mobile/ },
  ],
});
