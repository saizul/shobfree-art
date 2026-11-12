import { defineConfig } from '@playwright/test';

/** WP12 e2e against the static build served on :4345 (see e2e/wp12.spec.ts). */
export default defineConfig({
  testDir: './e2e',
  testMatch: /wp12\.spec\.ts$/,
  timeout: 120_000,
  workers: 1,
  use: { baseURL: process.env.SITE_BASE ?? 'http://localhost:4345', browserName: 'chromium', headless: true },
  projects: [
    { name: 'desktop', use: { viewport: { width: 1440, height: 900 } } },
    { name: 'mobile', use: { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true } },
  ],
});
