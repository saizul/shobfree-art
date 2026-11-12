import { defineConfig } from '@playwright/test';

/** WP14 e2e on the real engine: `cd art/apps/site && npx astro dev --port 4361` first (or UI_BASE=<static build>). */
export default defineConfig({
  testDir: './e2e',
  testMatch: /wp14\.spec\.ts/,
  timeout: 90_000,
  workers: 1,
  use: { baseURL: process.env.UI_BASE ?? 'http://127.0.0.1:4361', browserName: 'chromium', headless: true, permissions: ['clipboard-read', 'clipboard-write'] },
  projects: [
    { name: 'desktop', use: { viewport: { width: 1440, height: 900 } }, grep: /@desktop/ },
    { name: 'mobile', use: { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }, grep: /@mobile/ },
  ],
});
