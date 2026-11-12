/** Node side: start the Vite harness (port 4335) and a headless Chromium page on it. */
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium, type Page } from '@playwright/test';
import { createServer } from 'vite';

export const HERE = dirname(fileURLToPath(import.meta.url));
export const TOOL = join(HERE, '..');
export const ART = join(TOOL, '..', '..');
export const TEMPLATES = join(ART, 'templates');
export const PUBLIC = join(ART, 'apps', 'site', 'public');
export const OUT = join(PUBLIC, 'templates');
export const REPO = join(ART, '..');
export const SHOTS = join(REPO, 'docs', 'art', 'shots', process.env.TPL_SHOTS ?? 'WP5');
/** Harness port (override with TPL_PORT so parallel builders do not clash). */
export const PORT = Number(process.env.TPL_PORT ?? 4335);

export async function openHarness(): Promise<{ page: Page; close: () => Promise<void> }> {
  const server = await createServer({ configFile: join(TOOL, 'vite.config.ts') });
  await server.listen(PORT);
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 900 } });
  page.on('console', (m) => {
    if (m.type() === 'error' || m.type() === 'warning') console.log(`[page ${m.type()}]`, m.text().slice(0, 300));
  });
  page.on('pageerror', (e) => console.log('[page error]', e.message));
  await page.goto(`http://localhost:${PORT}/`, { waitUntil: 'load' });
  await page.waitForFunction(() => !!(window as any).__ready, null, { timeout: 120_000 });
  await page.evaluate(() => (window as any).__ready);
  return {
    page,
    close: async () => {
      await browser.close();
      await server.close();
    },
  };
}
