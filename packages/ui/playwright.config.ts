import { defineConfig } from '@playwright/test';

/** WP2 e2e: run the site dev server on 4332 first (`npm run dev -w @art/ui`). */
export default defineConfig({
  testDir: './e2e',
  timeout: 60_000,
  workers: 1,
  use: { baseURL: process.env.UI_BASE ?? 'http://localhost:4332', browserName: 'chromium', headless: true },
  projects: [
    { name: 'desktop', use: { viewport: { width: 1440, height: 900 } }, grep: /@desktop/ },
    { name: 'mobile', use: { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }, grep: /@mobile/ },
  ],
});
