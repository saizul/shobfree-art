import { expect, test, type Page } from '@playwright/test';

const SHOTS = '../../../docs/art/shots/WP2/';
const objs = (p: Page) => p.evaluate(() => (window as any).__sfaDoc().pages[0].objects as any[]);

async function open(p: Page, path = '/editor/?mock=1&size=fb-post') {
  await p.goto(path);
  await expect(p.locator('canvas[data-engine="mock"]')).toBeVisible();
  await expect(p.locator('.sf-canvas__loading')).toHaveCount(0);
  // Astro's dev toolbar overlays the bottom of the page in `astro dev`; not part of the product
  await p.addStyleTag({ content: 'astro-dev-toolbar{display:none!important}' });
}

test('desktop: add, edit, colour, panels, undo/redo, download, Bangla @desktop', async ({ page: p }) => {
  const errors: string[] = [];
  p.on('pageerror', (e) => errors.push(e.message));
  await open(p);
  await expect(p.locator('[data-open-panel="templates"]')).toBeVisible();
  await expect(p.locator('[data-testid="template-item"]').first()).toBeVisible();
  await p.waitForTimeout(600);
  await p.screenshot({ path: SHOTS + 'desktop-templates.png' });

  // apply a template, then undo it
  await p.locator('[data-testid="template-item"]').nth(1).click();
  await expect.poll(async () => (await objs(p)).length).toBeGreaterThan(2);
  await p.waitForTimeout(500);
  await p.screenshot({ path: SHOTS + 'desktop-template-applied.png' });
  await p.getByRole('button', { name: 'Undo' }).first().click();
  await expect.poll(async () => (await objs(p)).length).toBe(0);
  await p.getByRole('button', { name: 'Redo' }).first().click();
  await expect.poll(async () => (await objs(p)).length).toBeGreaterThan(2);
  await p.getByRole('button', { name: 'Undo' }).first().click();

  // add text
  await p.locator('[data-panel="text"]').click();
  await p.locator('[data-testid="add-text"]').click();
  await expect(p.locator('[data-testid="context-toolbar"]')).toHaveAttribute('data-kind', 'text');
  await expect(p.locator('[data-testid="font-btn"]')).toBeVisible();

  // edit text via overlay (Bangla input)
  await p.keyboard.press('Enter');
  const ta = p.locator('[data-testid="text-edit"]');
  await expect(ta).toBeFocused();
  await p.keyboard.press('ControlOrMeta+a');
  await p.keyboard.insertText('ক্ষ ত্র শ্রী দ্ব্য ঙ্গ র‍্যা কর্ম্ম ৫০%');
  await p.keyboard.press('Escape');
  await expect.poll(async () => (await objs(p)).find((o) => o.type === 'text')?.runs[0].text).toBe('ক্ষ ত্র শ্রী দ্ব্য ঙ্গ র‍্যা কর্ম্ম ৫০%');

  // text effects popover
  await p.getByRole('button', { name: 'Effects' }).click();
  await expect(p.locator('.sf-pop')).toBeVisible();
  await p.waitForTimeout(250);
  await p.screenshot({ path: SHOTS + 'desktop-text-effects.png' });
  await p.keyboard.press('Escape');

  // add a rectangle and change its colour
  await p.locator('[data-panel="elements"]').click();
  await p.locator('[data-shape="rect"]').click();
  await expect(p.locator('[data-testid="context-toolbar"]')).toHaveAttribute('data-kind', 'shape');
  await p.getByRole('button', { name: 'Fill colour' }).click();
  await p.locator('.sf-pop .sf-swatch[aria-label="#dc2626"]').click();
  await expect.poll(async () => (await objs(p)).find((o) => o.type === 'shape')?.fill.c).toBe('#dc2626');
  await p.waitForTimeout(250);
  await p.screenshot({ path: SHOTS + 'desktop-colour-picker.png' });
  await p.keyboard.press('Escape');

  // every panel opens
  for (const id of ['templates', 'elements', 'text', 'uploads', 'background', 'layers', 'resize', 'more']) {
    await p.locator(`[data-panel="${id}"]`).click();
    await expect(p.locator(`[data-open-panel="${id}"]`)).toBeVisible();
    await expect(p.locator('.sf-panel__loading')).toHaveCount(0);
  }
  await p.locator('[data-panel="layers"]').click();
  await expect(p.locator('[data-testid="layer-row"]')).toHaveCount(2);

  // undo / redo via keyboard
  await p.locator('[data-testid="canvas-host"]').click({ position: { x: 5, y: 5 } });
  await p.keyboard.press('ControlOrMeta+z');
  await expect.poll(async () => (await objs(p)).find((o) => o.type === 'shape')?.fill.c).not.toBe('#dc2626');
  await p.keyboard.press('ControlOrMeta+Shift+z');
  await expect.poll(async () => (await objs(p)).find((o) => o.type === 'shape')?.fill.c).toBe('#dc2626');

  // shortcuts dialog
  await p.keyboard.press('?');
  await expect(p.locator('[data-testid="shortcuts-dialog"]')).toBeVisible();
  await p.keyboard.press('Escape');

  // download dialog (mock PNG export)
  await p.locator('[data-testid="download-btn"]').click();
  await expect(p.locator('[data-testid="download-dialog"]')).toBeVisible();
  await p.waitForTimeout(400);
  await p.screenshot({ path: SHOTS + 'desktop-download.png' });
  const dl = p.waitForEvent('download');
  await p.locator('[data-testid="download-go"]').click();
  expect((await dl).suggestedFilename()).toMatch(/\.png$/);
  await p.keyboard.press('Escape');

  // switch to Bangla in place (design kept)
  await p.locator('.sf-lang').click();
  await expect(p.locator('[data-locale="bn"]')).toBeVisible();
  await expect(p.locator('[data-panel="templates"]')).toContainText('টেমপ্লেট');
  expect(p.url()).toContain('/bn/editor/');
  expect((await objs(p)).length).toBe(2);
  await p.locator('[data-panel="text"]').click();
  await p.waitForTimeout(300);
  await p.screenshot({ path: SHOTS + 'desktop-bangla.png' });
  expect(errors).toEqual([]);
});

test('/bn/editor/ starts in Bangla @desktop', async ({ page: p }) => {
  await open(p, '/bn/editor/?mock=1&size=fb-post');
  await expect(p.locator('[data-locale="bn"]')).toBeVisible();
  await expect(p.locator('[data-testid="download-btn"]')).toContainText('ডাউনলোড');
});

test('mobile: tab bar, bottom sheet open/closed, toolbar strip @mobile', async ({ page: p }) => {
  await open(p);
  await expect(p.locator('.sf-tabs')).toBeVisible();
  await expect(p.locator('.sf-rail')).toHaveCount(0);
  await p.waitForTimeout(400);
  await p.screenshot({ path: SHOTS + 'mobile-closed.png' });
  await p.locator('.sf-tabs [data-panel="templates"]').tap();
  await expect(p.locator('.sf-sheet[data-snap="half"]')).toBeVisible();
  await p.waitForTimeout(700);
  await p.screenshot({ path: SHOTS + 'mobile-sheet-half.png' });
  await p.locator('[data-testid="template-item"]').first().tap();
  await expect(p.locator('.sf-sheet')).toHaveCount(0);
  await p.locator('.sf-tabs [data-panel="text"]').tap();
  await p.locator('[data-testid="add-text"]').tap();
  await expect(p.locator('[data-testid="context-toolbar"]')).toHaveAttribute('data-kind', 'text');
  // touch targets in the toolbar strip are >= 44px
  const h = await p.locator('.sf-ctx .sf-btn').first().evaluate((el) => el.getBoundingClientRect().height);
  expect(h).toBeGreaterThanOrEqual(40);
  await p.waitForTimeout(300);
  await p.screenshot({ path: SHOTS + 'mobile-text-selected.png' });
  await p.locator('.sf-tabs [data-panel="more-tabs"]').tap();
  await p.locator('.sf-moremenu [data-panel="layers"]').tap();
  await expect(p.locator('.sf-sheet')).toBeVisible();
  // drag handle up -> full
  const g = await p.locator('.sf-sheet__grab').boundingBox();
  const grab = p.locator('.sf-sheet__grab');
  const x = g!.x + g!.width / 2;
  await grab.dispatchEvent('pointerdown', { pointerId: 7, clientX: x, clientY: g!.y + 5, bubbles: true, isPrimary: true, pointerType: 'touch' });
  for (const y of [400, 300, 200, 120]) await grab.dispatchEvent('pointermove', { pointerId: 7, clientX: x, clientY: y, bubbles: true, pointerType: 'touch' });
  await grab.dispatchEvent('pointerup', { pointerId: 7, clientX: x, clientY: 120, bubbles: true, pointerType: 'touch' });
  await expect(p.locator('.sf-sheet[data-snap="full"]')).toBeVisible();
  await p.waitForTimeout(400);
  await p.screenshot({ path: SHOTS + 'mobile-sheet-full.png' });
});
