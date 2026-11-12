import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  timeout: 30_000,
  reporter: 'list',
  use: { ...devices['Desktop Chrome'], baseURL: 'http://127.0.0.1:4338' },
  webServer: {
    command: 'npx vite --config playground/vite.config.ts',
    url: 'http://127.0.0.1:4338',
    reuseExistingServer: true,
    timeout: 60_000,
  },
});
