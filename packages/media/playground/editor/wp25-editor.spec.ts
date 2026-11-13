/**
 * WP25 in the real editor: pick a new font (style-tag search), add a new graphic + a new frame mask,
 * apply a new animation + page style, export GIF and MP4.
 * Needs the site dev server: `cd art/apps/site && npx astro dev --port 4406`, then
 * `UI_BASE=http://127.0.0.1:4406 npx playwright test -c playground/playwright.editor.config.ts wp25`.
 */
import { expect, test, type Page } from '@playwright/test';
import { readFileSync } from 'node:fs';

const SHOTS = '../../../docs/art/shots/WP25/';
const objs = (p: Page) => p.evaluate(() => (window as any).__sfaDoc().pages[0].objects as any[]);

async function open(p: Page) {
  await p.goto('/editor/?size=ig-post');
  await expect(p.locator('[data-testid="canvas-host"] canvas').first()).toBeVisible({ timeout: 90000 });
  await p.addStyleTag({ content: 'astro-dev-toolbar{display:none!important}' });
  await p.waitForFunction(() => typeof (window as any).__sfaDoc === 'function' && (window as any).__sfaDoc());
}

test('new font, graphic, frame mask, animation and GIF/MP4 export', async ({ page: p }) => {
  const errors: string[] = [];
  p.on('pageerror', (e) => errors.push(e.message));
  await open(p);

  // 1) font: search a style tag, pick a new family
  await p.locator('[data-panel="text"]').click();
  await p.getByRole('button', { name: 'Add a heading' }).click();
  await p.locator('[data-testid="font-btn"]').click();
  const picker = p.locator('[data-testid="font-picker"]');
  await expect(picker).toBeVisible();
  await p.locator('[data-testid="font-search"]').fill('condensed');
  await expect(picker.locator('[data-font="archivo-narrow"]')).toBeVisible();
  await p.waitForTimeout(300);
  await p.screenshot({ path: SHOTS + 'font-picker-condensed.png' });
  await p.locator('[data-testid="font-search"]').fill('league');
  await picker.locator('[data-font="league-gothic"]').first().click();
  await expect.poll(async () => (await objs(p)).find((o) => o.type === 'text')?.font).toBe('league-gothic');
  await expect.poll(() => p.evaluate(() => [...(document as any).fonts].some((f: FontFace) => f.family.replace(/"/g, '') === 'league-gothic' && f.status === 'loaded')), { timeout: 15000 }).toBe(true);
  await p.keyboard.press('Escape');

  // 2) graphics library: device mockup with a drop-in photo slot + a searched ribbon
  await p.locator('[data-panel="elements"]').click();
  await p.locator('[data-elcat="graphics"]').click();
  await expect(p.locator('[data-testid="el-graphics"]')).toBeVisible({ timeout: 20000 });
  await p.locator('[data-libcat="frames"]').click();
  await p.locator('[data-lib="frame-phone"]').click();
  await expect.poll(async () => (await objs(p)).some((o) => o.type === 'group' && o.name === 'Phone mockup')).toBe(true);
  const phone = (await objs(p)).find((o) => o.name === 'Phone mockup');
  expect(phone.children.some((c: any) => c.app?.kind === 'frame')).toBe(true);
  await p.locator('[data-libcat="badges"]').click();
  await p.locator('[data-lib="badge-rosette-0"]').click();
  await expect.poll(async () => (await objs(p)).some((o) => o.name === 'Rosette 1')).toBe(true);
  await p.waitForTimeout(300);
  await p.screenshot({ path: SHOTS + 'elements-graphics.png' });

  // 3) extra frame mask
  await p.locator('[data-elcat="frames"]').click();
  await p.locator('[data-xframe="x-flower5"]').click();
  await expect.poll(async () => (await objs(p)).some((o) => o.name === 'Frame: Flower' && !!o.mask?.d)).toBe(true);

  // 4) animation: new enter + emphasis on the selected frame, then a new page style
  await p.locator('[data-testid="media-animate"]').click();
  await expect(p.locator('[data-testid="animate-panel"]')).toBeVisible();
  await p.locator('[data-testid="anim-enter-blur-in"]').click();
  await p.locator('[data-testid="anim-emphasis-shimmer"]').click();
  await expect.poll(async () => (await objs(p)).find((o) => o.name === 'Frame: Flower')?.anim?.enter?.type).toBe('blur-in');
  await p.locator('[data-testid="anim-tab-page"]').click();
  await p.locator('[data-testid="style-dreamy"]').click();
  await expect.poll(async () => (await objs(p)).find((o) => o.type === 'text')?.anim?.enter?.type).toBe('blur-in');
  await p.locator('[data-testid="page-duration"]').fill('2000');
  await p.waitForTimeout(300);
  await p.screenshot({ path: SHOTS + 'animate-panel-dreamy.png' });

  // 5) export GIF + MP4
  await p.locator('[data-testid="anim-export"]').click();
  await expect(p.locator('[data-testid="video-dialog"]')).toBeVisible({ timeout: 30000 });
  await p.locator('[data-testid="vfmt-gif"]').check({ force: true });
  await expect(p.locator('[data-testid="video-estimate"]')).toContainText('≈', { timeout: 20000 });
  const [gif] = await Promise.all([p.waitForEvent('download', { timeout: 90000 }), p.locator('[data-testid="video-go"]').click()]);
  const gb = readFileSync(await gif.path());
  expect(gb.subarray(0, 6).toString('latin1')).toBe('GIF89a');
  await p.locator('[data-testid="vfmt-mp4"]').check({ force: true });
  const [mp4] = await Promise.all([p.waitForEvent('download', { timeout: 90000 }), p.locator('[data-testid="video-go"]').click()]);
  const mb = readFileSync(await mp4.path());
  expect(mb.subarray(4, 8).toString('latin1')).toBe('ftyp');
  console.log(`WP25 editor export: GIF ${gb.length} B, MP4 ${mb.length} B`);
  expect(errors).toEqual([]);
});
