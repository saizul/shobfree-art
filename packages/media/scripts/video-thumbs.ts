/**
 * Thumbnails for animated templates = the poster frame (50 % of the timeline, nudged to a settled moment),
 * rendered by @art/media's FrameRenderer with the real engine. Run AFTER the template build:
 *   npm run build -w @art/tool-templates && npm run video-thumbs -w @art/media
 * Overwrites apps/site/public/templates/thumbs/<id>.webp for every template whose doc has motion
 * (400 px long side, WebP <= 20 KB, like the template harness). Port: MEDIA_PORT (default 4363).
 */
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';
import { createServer } from 'vite';

const PKG = fileURLToPath(new URL('..', import.meta.url));
const ART = join(PKG, '..', '..');
const TEMPLATES = join(ART, 'templates');
const THUMBS = join(ART, 'apps', 'site', 'public', 'templates', 'thumbs');
const PORT = Number(process.env.MEDIA_PORT || 4363);

const hasMotion = (d: any) => d.pages.some((p: any) => (p.transition && p.transition.type !== 'none') || p.objects.some((o: any) => o.anim));

const files: string[] = [];
for (const cat of readdirSync(TEMPLATES, { withFileTypes: true }))
  if (cat.isDirectory()) for (const f of readdirSync(join(TEMPLATES, cat.name))) if (f.endsWith('.json')) files.push(join(TEMPLATES, cat.name, f));
const only = process.argv.slice(2);
const todo = files.map((f) => JSON.parse(readFileSync(f, 'utf8'))).filter((t) => hasMotion(t.doc) && (!only.length || only.includes(t.id)));
if (!existsSync(THUMBS)) throw new Error(`${THUMBS} missing — run the template build first`);

const server = await createServer({ configFile: join(PKG, 'playground', 'vite.config.ts'), server: { port: PORT } });
await server.listen(PORT);
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  page.on('pageerror', (e) => console.log('[page error]', e.message));
  await page.goto(`http://127.0.0.1:${PORT}/thumbs.html`);
  await page.waitForFunction(() => (window as any).__ready, null, { timeout: 120_000 });
  let max = 0;
  for (const t of todo) {
    const r = await page.evaluate((doc) => (window as any).__thumb(doc), t.doc);
    writeFileSync(join(THUMBS, `${t.id}.webp`), Buffer.from(r.webp.split(',')[1], 'base64'));
    max = Math.max(max, r.bytes);
    console.log(`${t.id}: poster at ${(r.t / 1000).toFixed(2)} / ${(r.total / 1000).toFixed(1)} s, ${r.bytes} B`);
  }
  console.log(`video thumbs: ${todo.length} written, max ${max} bytes`);
} finally {
  await browser.close();
  await server.close();
}
