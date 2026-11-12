/** Serves art/apps/site/public (and tools/fonts/qa) to a Playwright page via request interception: no port needed. */
import { existsSync, readFileSync, statSync } from 'node:fs';
import { dirname, extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { Page } from '@playwright/test';

const HERE = dirname(fileURLToPath(import.meta.url));
export const ART = join(HERE, '..', '..', '..');
export const PUB = join(ART, 'apps', 'site', 'public');
export const ORIGIN = 'http://art.test';
const TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.json': 'application/json',
  '.woff2': 'font/woff2',
  '.webp': 'image/webp',
  '.txt': 'text/plain; charset=utf-8',
  '.js': 'text/javascript',
};

export async function servePublic(page: Page, extra: Record<string, string> = {}): Promise<void> {
  await page.route(`${ORIGIN}/**`, async (route) => {
    const path = decodeURIComponent(new URL(route.request().url()).pathname);
    if (extra[path] !== undefined) return route.fulfill({ status: 200, contentType: TYPES[extname(path)] ?? 'text/html', body: extra[path] });
    const file = normalize(join(PUB, path));
    if (!file.startsWith(PUB) || !existsSync(file) || !statSync(file).isFile()) return route.fulfill({ status: 404, body: 'not found' });
    return route.fulfill({ status: 200, contentType: TYPES[extname(file)] ?? 'application/octet-stream', body: readFileSync(file) });
  });
}
