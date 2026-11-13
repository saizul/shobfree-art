import { defineConfig, devices } from '@playwright/test';

/**
 * WP22 browser tests: hover-preview clips on template cards (desktop hover swap, reduced motion, touch autoplay).
 * Serve the built site first (with clips: `npm run video-clips -w @art/media` before `npm run build`):
 * `cd art/apps/site && npx astro preview --port 4392 --host 127.0.0.1`,
 * then from art/: `npx playwright test -c tools/seo/playwright.wp22.config.ts` (SITE_BASE overrides the URL).
 */
export default defineConfig({
  testDir: './e2e',
  testMatch: /wp22\.spec\.ts/,
  timeout: 60_000,
  workers: 2,
  reporter: [['list']],
  use: { baseURL: process.env.SITE_BASE ?? 'http://127.0.0.1:4392', headless: true },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } } },
    { name: 'mobile', use: { ...devices['Pixel 7'], viewport: { width: 390, height: 844 } } },
  ],
});
