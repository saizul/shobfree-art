import { defineConfig } from '@playwright/test';

/**
 * WP9 e2e (storage wiring + start screen) against the production build with the REAL engine.
 * First: `cd art && npm run assets && npm run build && python3 -m http.server 4339 -d dist`.
 * Then:  `cd art/packages/ui && npx playwright test -c playwright.storage.config.ts`
 * WP9_SHOTS=1 also writes screenshots to docs/art/shots/WP9/.
 */
export default defineConfig({
  testDir: './e2e',
  testMatch: /storage\.spec\.ts$/,
  timeout: 120_000,
  workers: 1,
  use: { baseURL: 'http://localhost:4339', browserName: 'chromium', headless: true, acceptDownloads: true },
  projects: [
    { name: 'desktop', use: { viewport: { width: 1440, height: 900 } }, grep: /@desktop/ },
    { name: 'mobile', use: { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }, grep: /@mobile/ },
  ],
});
