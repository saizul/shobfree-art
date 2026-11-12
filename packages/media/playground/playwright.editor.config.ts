import { defineConfig, devices } from '@playwright/test';

// Editor tests run against a running site dev server (default http://127.0.0.1:4363, set UI_BASE to change).
export default defineConfig({
  testDir: './editor',
  timeout: 240_000,
  workers: 1,
  reporter: [['list']],
  use: { baseURL: process.env.UI_BASE || 'http://127.0.0.1:4363', ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, acceptDownloads: true },
});
