import { defineConfig, devices } from '@playwright/test';
import { fileURLToPath } from 'node:url';

/**
 * WP11 cross-browser run of the EDITOR suites (WP2 editor.spec + WP9 storage.spec, owned by @art/ui) on
 * WebKit and Firefox (and Chromium for reference), against the static build:
 *   cd art && npm run build && python3 -m http.server 4344 -d dist
 *   cd packages/engine && UI_BASE=http://127.0.0.1:4344 npx playwright test -c playground/playwright.ui-xb.config.ts
 * editor.spec.ts rewrites docs/art/shots/WP2 — restore with `git checkout -- docs/art/shots/WP2`.
 */
const base = process.env.UI_BASE ?? 'http://127.0.0.1:4344';
const desktop = { viewport: { width: 1440, height: 900 } };
const mobile = { viewport: { width: 390, height: 844 }, hasTouch: true };

export default defineConfig({
  testDir: fileURLToPath(new URL('../../ui/e2e', import.meta.url)),
  testMatch: /(editor|storage)\.spec\.ts$/,
  timeout: 120_000,
  workers: 1,
  reporter: [['list']],
  use: { baseURL: base, headless: true, acceptDownloads: true },
  projects: [
    { name: 'chromium-desktop', use: { ...devices['Desktop Chrome'], ...desktop }, grep: /@desktop/ },
    { name: 'chromium-mobile', use: { ...devices['Desktop Chrome'], ...mobile, isMobile: true }, grep: /@mobile/ },
    { name: 'webkit-desktop', use: { ...devices['Desktop Safari'], ...desktop }, grep: /@desktop/ },
    { name: 'webkit-mobile', use: { ...devices['Desktop Safari'], ...mobile, isMobile: true }, grep: /@mobile/ },
    { name: 'firefox-desktop', use: { ...devices['Desktop Firefox'], ...desktop }, grep: /@desktop/ },
    // Firefox has no isMobile emulation in Playwright
    { name: 'firefox-mobile', use: { ...devices['Desktop Firefox'], ...mobile }, grep: /@mobile/ },
    // WP11's own checks of the real engine in the built editor (Bangla in WebKit etc.)
    ...(['chromium', 'webkit', 'firefox'] as const).map((b) => ({
      name: `${b}-real-engine`,
      testDir: fileURLToPath(new URL('./e2e-editor', import.meta.url)),
      testMatch: /\.spec\.ts$/,
      use: { ...devices[b === 'chromium' ? 'Desktop Chrome' : b === 'webkit' ? 'Desktop Safari' : 'Desktop Firefox'], ...desktop },
    })),
  ],
});
