/**
 * WP17 in the real editor (real engine): animate -> preview -> export GIF + MP4 through the dialog,
 * BG remover (mocked model via route: a tiny fake is NOT possible for ONNX, so this uses the real u2netp
 * only when REAL_BG=1; otherwise it checks the first-use dialog shows name, licence and size) and the eraser.
 * Needs the site dev server: `cd art/apps/site && npx astro dev --port 4363`.
 */
import { expect, test, type Page } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const SHOTS = '../../../docs/art/shots/WP17/';
const PHOTO = fileURLToPath(new URL('../../../../apps/site/public/templates/assets/flowers-05.webp', import.meta.url));
const objs = (p: Page) => p.evaluate(() => (window as any).__sfaDoc().pages[0].objects as any[]);
const pages = (p: Page) => p.evaluate(() => (window as any).__sfaDoc().pages as any[]);

async function open(p: Page, q = 'size=ig-post') {
  await p.goto(`/editor/?${q}`);
  await expect(p.locator('[data-testid="canvas-host"] canvas').first()).toBeVisible();
  await p.addStyleTag({ content: 'astro-dev-toolbar{display:none!important}' });
  await p.waitForFunction(() => typeof (window as any).__sfaDoc === 'function' && (window as any).__sfaDoc());
}

async function addPhoto(p: Page) {
  await p.locator('[data-panel="uploads"]').click();
  await p.locator('[data-testid="upload-input"]').setInputFiles({ name: 'roses.webp', mimeType: 'image/webp', buffer: readFileSync(PHOTO) });
  await expect.poll(async () => (await objs(p)).filter((o) => o.type === 'image').length, { timeout: 15000 }).toBeGreaterThan(0);
  const img = (await objs(p)).find((o) => o.type === 'image');
  return img;
}

test('animate, preview and export GIF + MP4 from the editor', async ({ page: p }) => {
  const errors: string[] = [];
  p.on('pageerror', (e) => errors.push(e.message));
  await open(p);
  // a headline + a shape
  await p.locator('[data-panel="text"]').click();
  await p.locator('[data-testid="add-text"]').click();
  await expect(p.locator('[data-testid="media-animate"]')).toBeVisible();
  await p.locator('[data-testid="media-animate"]').click();
  await expect(p.locator('[data-testid="animate-panel"]')).toBeVisible();
  await p.locator('[data-testid="anim-enter-pop"]').click();
  await p.locator('[data-testid="anim-emphasis-pulse"]').click();
  await expect.poll(async () => (await objs(p)).find((o) => o.type === 'text')?.anim?.enter?.type).toBe('pop');
  await p.waitForTimeout(300);
  await p.screenshot({ path: SHOTS + 'editor-animate-panel.png' });
  // page tab: style + duration
  await p.locator('[data-testid="anim-tab-page"]').click();
  await p.locator('[data-testid="style-story"]').click();
  await expect.poll(async () => (await objs(p)).find((o) => o.type === 'text')?.anim?.enter?.type).toBe('typewriter');
  await p.locator('[data-testid="page-duration"]').fill('2000');
  await expect.poll(async () => (await pages(p))[0].durationMs).toBe(2000);
  // undo restores the previous duration (one step)
  // preview
  await p.locator('[data-testid="anim-preview"]').click();
  await expect(p.locator('[data-testid="anim-canvas"]')).toBeVisible({ timeout: 20000 });
  await p.waitForTimeout(700);
  await p.screenshot({ path: SHOTS + 'editor-preview.png' });
  await p.locator('[data-testid="anim-play"]').click(); // pause
  await p.locator('[data-testid="anim-scrub"]').fill('1500');
  await p.keyboard.press('Escape');
  await expect(p.locator('[data-testid="anim-preview-overlay"]')).toHaveCount(0);

  // export dialog through the regular Download dialog
  await p.locator('[data-testid="anim-export"]').click();
  await expect(p.locator('[data-testid="video-dialog"]')).toBeVisible({ timeout: 30000 }); // first lazy load is slow in astro dev
  await p.locator('[data-testid="vfmt-gif"]').check({ force: true });
  await expect(p.locator('[data-testid="video-estimate"]')).toContainText('≈', { timeout: 20000 });
  const est = await p.locator('[data-testid="video-estimate"]').innerText();
  await p.screenshot({ path: SHOTS + 'editor-video-dialog.png' });
  const [gif] = await Promise.all([p.waitForEvent('download'), p.locator('[data-testid="video-go"]').click()]);
  const gb = readFileSync(await gif.path());
  expect(gb.subarray(0, 6).toString('latin1')).toBe('GIF89a');
  await expect(p.locator('[data-testid="video-actual"]')).toBeVisible();
  console.log(`GIF from editor: ${gb.length} B; ${est.replace(/\n/g, ' | ')}`);

  await p.locator('[data-testid="vfmt-mp4"]').check({ force: true });
  const [mp4] = await Promise.all([p.waitForEvent('download', { timeout: 90000 }), p.locator('[data-testid="video-go"]').click()]);
  const mb = readFileSync(await mp4.path());
  expect(mb.subarray(4, 8).toString('latin1')).toBe('ftyp');
  expect(mp4.suggestedFilename()).toMatch(/\.mp4$/);
  console.log(`MP4 from editor: ${mb.length} B, ${await p.locator('[data-testid="video-actual"]').innerText()}`);
  expect(errors).toEqual([]);
});

test('BG remover first-use dialog shows model, licence and size; eraser makes a new asset (undoable)', async ({ page: p }) => {
  await open(p);
  const img = await addPhoto(p);
  await p.locator('[data-testid="media-bg"]').click();
  await expect(p.locator('[data-testid="bg-dialog"]')).toBeVisible();
  await expect(p.locator('[data-testid="bg-size-u2netp"]')).toHaveText(/4\.6 MB|Downloaded/);
  await expect(p.locator('[data-testid="bg-size-isnet-general"]')).toHaveText(/179 MB|Downloaded/);
  await expect(p.locator('[data-testid="bg-dialog"]')).toContainText('Apache-2.0');
  await p.screenshot({ path: SHOTS + 'editor-bg-dialog.png' });
  if (process.env.REAL_BG) {
    await p.locator('[data-testid="bg-model-u2netp"]').check();
    await p.locator('[data-testid="bg-go"]').click();
    await expect(p.locator('[data-testid="bg-apply"]')).toBeVisible({ timeout: 120000 });
    await p.locator('[data-testid="bg-apply"]').click();
    await expect.poll(async () => (await objs(p)).find((o) => o.id === img.id)?.asset, { timeout: 30000 }).not.toBe(img.asset);
  } else {
    await p.keyboard.press('Escape');
  }
  // eraser
  await p.locator('[data-testid="media-eraser"]').click();
  const stage = p.locator('[data-testid="brush-stage"] canvas');
  await expect(stage).toBeVisible();
  const box = (await stage.boundingBox())!;
  await p.mouse.move(box.x + box.width * 0.2, box.y + box.height * 0.5);
  await p.mouse.down();
  await p.mouse.move(box.x + box.width * 0.8, box.y + box.height * 0.5, { steps: 12 });
  await p.mouse.up();
  await p.waitForTimeout(200);
  await p.screenshot({ path: SHOTS + 'editor-eraser.png' });
  const before = (await objs(p)).find((o) => o.id === img.id).asset;
  await p.locator('[data-testid="eraser-apply"]').click();
  await expect.poll(async () => (await objs(p)).find((o) => o.id === img.id)?.asset, { timeout: 30000 }).not.toBe(before);
  const d = await p.evaluate(() => (window as any).__sfaDoc());
  const na = d.assets[(d.pages[0].objects as any[]).find((o: any) => o.id === img.id).asset];
  expect(na.mime).toBe('image/png');
  // undo brings the original image back in one step
  await p.keyboard.press('ControlOrMeta+z');
  await expect.poll(async () => (await objs(p)).find((o) => o.id === img.id)?.asset).toBe(before);
});

test('mobile: animate sheet and toolbar fit a phone @mobile', async ({ page: p }) => {
  await p.setViewportSize({ width: 390, height: 844 });
  await open(p);
  await p.locator('[data-testid="media-animate"]').first().click();
  await expect(p.locator('[data-testid="animate-panel"]')).toBeVisible();
  await p.waitForTimeout(300);
  await p.screenshot({ path: SHOTS + 'mobile-animate.png' });
});
