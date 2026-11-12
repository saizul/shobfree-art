import { defineConfig, devices } from '@playwright/test';
import { fileURLToPath } from 'node:url';

const engineDir = fileURLToPath(new URL('..', import.meta.url));
const port = Number(process.env.ENGINE_PORT ?? 4331);
const desktop = { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 };

/** Projects: chromium, webkit, firefox. Run one with `--project=webkit`. */
export default defineConfig({
  testDir: './e2e',
  timeout: 60_000,
  workers: 1,
  reporter: [['list']],
  use: { baseURL: `http://127.0.0.1:${port}` },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'], ...desktop } },
    { name: 'webkit', use: { ...devices['Desktop Safari'], ...desktop } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'], ...desktop } },
  ],
  webServer: {
    command: 'npx vite --config playground/vite.config.ts',
    cwd: engineDir,
    url: `http://127.0.0.1:${port}`,
    env: { ENGINE_PORT: String(port) },
    reuseExistingServer: true,
    timeout: 60_000,
  },
});
