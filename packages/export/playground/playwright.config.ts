import { defineConfig, devices } from '@playwright/test';
import { fileURLToPath } from 'node:url';

const pkgDir = fileURLToPath(new URL('..', import.meta.url));

export default defineConfig({
  testDir: './e2e',
  timeout: 120_000,
  workers: 1,
  reporter: [['list']],
  use: { baseURL: 'http://127.0.0.1:4336', ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 },
  webServer: {
    command: 'npx vite --config playground/vite.config.ts',
    cwd: pkgDir,
    url: 'http://127.0.0.1:4336',
    reuseExistingServer: true,
    timeout: 60_000,
  },
});
