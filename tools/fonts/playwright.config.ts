import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'test',
  testMatch: '*.spec.ts',
  timeout: 180_000,
  reporter: [['list']],
  use: { browserName: 'chromium', deviceScaleFactor: 1, viewport: { width: 1440, height: 900 } },
  webServer: {
    command: 'npx vite --config test/vite.config.ts --port 4333 --strictPort',
    url: 'http://localhost:4333/loader.html',
    reuseExistingServer: true,
    timeout: 60_000,
  },
});
