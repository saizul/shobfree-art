import { expect, test, type Page } from '@playwright/test';
import { readFileSync } from 'node:fs';

/** WP9: autosave, ?d=, start screen, file menu, trash, project files, versions (real engine, static build). */
const SHOTS = process.env.WP9_SHOTS ? '../../../docs/art/shots/WP9/' : null;
const shot = async (p: Page, name: string) => { if (SHOTS) { await p.waitForTimeout(350); await p.screenshot({ path: SHOTS + name }); } };
const objs = (p: Page) => p.evaluate(() => ((window as any).__sfaDoc?.()?.pages[0]?.objects ?? []) as any[]);
const docName = (p: Page) => p.evaluate(() => (window as any).__sfaDoc?.()?.name as string);
const idFromUrl = (p: Page) => new URL(p.url()).searchParams.get('d');

async function ready(p: Page) {
  await expect(p.locator('.sf-canvas__loading')).toHaveCount(0, { timeout: 30_000 });
  await expect.poll(() => p.evaluate(() => !!(window as any).__sfaDoc?.())).toBe(true);
}
async function saved(p: Page) {
  await expect(p.locator('.sf-top [data-testid="save-status"]')).toHaveAttribute('data-state', 'saved', { timeout: 15_000 });
}
const cards = (p: Page) => p.locator('[data-testid="design-card"]');
async function cardMenu(p: Page, i: number, item: string) {
  await cards(p).nth(i).locator('[data-testid="design-menu"]').click();
  await p.locator(`[data-testid="${item}"]`).click();
}
async function fileMenu(p: Page, item: string) {
  await p.locator('[data-testid="file-menu-btn"]').click();
  await p.locator(`[data-testid="${item}"]`).click();
}

test('create → autosave → reload → home → rename/duplicate/trash/restore → project file → versions @desktop', async ({ page: p }, info) => {
  const errors: string[] = [];
  p.on('pageerror', (e) => errors.push(e.message));

  // start screen when /editor/ has no params
  await p.goto('/editor/');
  await expect(p.locator('[data-testid="home"]')).toBeVisible();
  await expect(p.locator('.sf-home__empty')).toBeVisible();
  await ready(p);

  // pick a size → blank design, not stored yet
  await p.locator('[data-preset="fb-post"]').click();
  await expect(p.locator('[data-testid="home"]')).toHaveCount(0);
  expect(p.url()).toContain('size=fb-post');
  await expect(p.locator('.sf-top [data-testid="save-status"]')).toHaveAttribute('data-state', 'idle');

  // edit → autosaved, URL gets ?d=
  await p.locator('[data-panel="text"]').click();
  await p.locator('[data-testid="add-text"]').click();
  await expect.poll(async () => (await objs(p)).length).toBe(1);
  await saved(p);
  await expect.poll(() => idFromUrl(p)).toBeTruthy();
  const id = idFromUrl(p)!;
  await p.locator('[data-testid="save-status"]').click();
  await expect(p.locator('.sf-pop [data-testid="storage-notice"]')).toContainText('only in this browser');
  await p.keyboard.press('Escape');

  // reload → same design
  await p.reload();
  await ready(p);
  await expect(p.locator('[data-testid="home"]')).toHaveCount(0);
  expect(idFromUrl(p)).toBe(id);
  expect((await objs(p)).length).toBe(1);
  await expect(p.locator('.sf-top [data-testid="save-status"]')).toHaveAttribute('data-state', 'saved');

  // file menu screenshot, then Show in "Your designs"
  await p.locator('[data-testid="file-menu-btn"]').click();
  await expect(p.locator('[data-testid="file-menu"]')).toBeVisible();
  await shot(p, 'filemenu-desktop.png');
  await p.locator('[data-testid="file-home"]').click();
  await expect(p.locator('[data-testid="home"]')).toBeVisible();
  await expect(cards(p)).toHaveCount(1);
  const img = cards(p).first().locator('img');
  await expect(img).toBeVisible();
  await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(50);
  expect(await img.evaluate((el: HTMLImageElement) => Math.max(el.naturalWidth, el.naturalHeight))).toBeLessThanOrEqual(400);

  // rename (Bangla)
  await cardMenu(p, 0, 'menu-rename');
  const input = p.locator('[data-testid="rename-dialog"] input');
  await input.fill('ঈদ পোস্টার ক্ষ');
  await input.press('Enter');
  await expect(cards(p).first().locator('.sf-dcard__name')).toHaveText('ঈদ পোস্টার ক্ষ');

  // duplicate
  await cardMenu(p, 0, 'menu-duplicate');
  await expect(cards(p)).toHaveCount(2);
  await expect(p.locator('.sf-dcard__name', { hasText: 'ঈদ পোস্টার ক্ষ (copy)' })).toHaveCount(1);

  // trash the copy → trash tab → restore
  const copyCard = p.locator('[data-testid="design-card"]', { hasText: '(copy)' });
  await copyCard.locator('[data-testid="design-menu"]').click();
  await p.locator('[data-testid="menu-trash"]').click();
  await expect(cards(p)).toHaveCount(1);
  await p.locator('[data-testid="tab-trash"]').click();
  await expect(cards(p)).toHaveCount(1);
  await shot(p, 'trash-desktop.png');
  await cardMenu(p, 0, 'menu-restore');
  await expect(cards(p)).toHaveCount(0);
  await p.locator('[data-testid="tab-designs"]').click();
  await expect(cards(p)).toHaveCount(2);

  // trash + delete forever (confirm)
  await p.locator('[data-testid="design-card"]', { hasText: '(copy)' }).locator('[data-testid="design-menu"]').click();
  await p.locator('[data-testid="menu-trash"]').click();
  await p.locator('[data-testid="tab-trash"]').click();
  await cardMenu(p, 0, 'menu-delete');
  await p.locator('[data-testid="confirm-go"]').click();
  await expect(p.locator('.sf-home__empty')).toBeVisible();
  await p.locator('[data-testid="tab-designs"]').click();
  await expect(cards(p)).toHaveCount(1);

  // open via the card → ?d=
  await cards(p).first().locator('.sf-dcard__thumb').click();
  await expect(p.locator('[data-testid="home"]')).toHaveCount(0);
  expect(idFromUrl(p)).toBe(id);
  expect(await docName(p)).toBe('ঈদ পোস্টার ক্ষ');

  // save project file to device
  const dl = p.waitForEvent('download');
  await fileMenu(p, 'file-save');
  const file = await dl;
  expect(file.suggestedFilename()).toBe('ঈদ-পোস্টার-ক্ষ.shobfree.json');
  const path = info.outputPath('project.shobfree.json');
  await file.saveAs(path);
  const pf = JSON.parse(readFileSync(path, 'utf8'));
  expect(pf.format).toBe('shobfree-art');
  expect(pf.doc.pages[0].objects.length).toBe(1);

  // import it again (same id exists → stored as a new design and opened)
  await p.locator('[data-testid="file-open-input"]').setInputFiles(path);
  await expect.poll(() => idFromUrl(p)).not.toBe(id);
  const importedId = idFromUrl(p)!;
  await ready(p);
  expect((await objs(p)).length).toBe(1);
  await fileMenu(p, 'file-home');
  await expect(cards(p)).toHaveCount(2);
  // also through the start screen's "Open project file"
  await p.locator('[data-testid="open-file-input"]').setInputFiles(path);
  await expect(p.locator('[data-testid="home"]')).toHaveCount(0);
  await expect.poll(() => idFromUrl(p)).not.toBe(importedId);
  await fileMenu(p, 'file-home');
  await expect(cards(p)).toHaveCount(3);
  await expect(p.locator('[data-testid="design-card"] img')).toHaveCount(3, { timeout: 10_000 }); // imports get a thumbnail on open
  await p.waitForTimeout(3500); // toasts fade before the screenshot
  await shot(p, 'home-desktop.png');

  // versions: snapshot, edit, restore
  await p.locator(`[data-testid="design-card"][data-id="${id}"] .sf-dcard__thumb`).click();
  await ready(p);
  await fileMenu(p, 'file-versions');
  await expect(p.locator('[data-testid="versions-dialog"]')).toBeVisible();
  await p.locator('[data-testid="version-save"]').click();
  await expect.poll(() => p.locator('[data-testid="version-item"]').count()).toBeGreaterThan(0);
  await p.locator('[data-testid="versions-dialog"] .sf-modal__x').click();
  await p.locator('[data-panel="elements"]').click();
  await p.locator('[data-shape="rect"]').click();
  await expect.poll(async () => (await objs(p)).length).toBe(2);
  await saved(p);
  await fileMenu(p, 'file-versions');
  await expect.poll(() => p.locator('[data-testid="version-item"]').count()).toBeGreaterThan(0);
  await shot(p, 'versions-desktop.png');
  await p.locator('[data-testid="version-restore"]').first().click();
  await expect.poll(async () => (await objs(p)).length).toBe(1);
  await saved(p);
  await p.reload();
  await ready(p);
  expect((await objs(p)).length).toBe(1);

  // unknown id → start screen with a message
  await p.goto('/editor/?d=doesnotexist1');
  await expect(p.locator('[data-testid="home"]')).toBeVisible();
  await expect(p.locator('.sf-toast')).toContainText('not in this browser');
  expect(errors).toEqual([]);
});

test('uploaded image is stored by blobKey and survives reload; prefs + recents persist @desktop', async ({ page: p }) => {
  await p.goto('/editor/?size=ig-post&panel=uploads');
  await ready(p);
  await expect(p.locator('[data-open-panel="uploads"]')).toBeVisible();
  // a tiny PNG made in the page
  const png = await p.evaluate(async () => {
    const c = document.createElement('canvas'); c.width = 64; c.height = 48;
    const x = c.getContext('2d')!; x.fillStyle = '#e11d48'; x.fillRect(0, 0, 64, 48);
    const b: Blob = await new Promise((ok) => c.toBlob((b) => ok(b!), 'image/png'));
    return Array.from(new Uint8Array(await b.arrayBuffer()));
  });
  await p.locator('[data-testid="upload-input"]').setInputFiles({ name: 'red.png', mimeType: 'image/png', buffer: Buffer.from(png) });
  await expect.poll(async () => (await objs(p)).filter((o) => o.type === 'image').length).toBe(1);
  await saved(p);
  const asset = await p.evaluate(() => Object.values((window as any).__sfaDoc().assets)[0] as any);
  expect(asset.blobKey).toMatch(/^sha256-/);
  expect(asset.dataUrl).toBeUndefined();

  // snap off → stored pref
  await p.locator('[data-panel="more"]').click();
  await p.locator('label.sf-toggle', { hasText: 'Snap' }).click();
  await expect(p.getByRole('switch', { name: /snap/i })).not.toBeChecked();
  await p.locator('[data-panel="elements"]').click();
  await p.locator('[data-testid="icon-item"]').first().click();
  await expect(p.locator('[data-testid="recent-icons"] [data-testid="icon-item"]')).toHaveCount(1);
  await p.waitForTimeout(500); // prefs + recents writes commit
  await p.reload();
  await ready(p);
  expect((await objs(p)).filter((o) => o.type === 'image').length).toBe(1);
  await p.locator('[data-panel="uploads"]').click();
  await expect(p.locator('.sf-upcell img')).toHaveCount(1);
  await expect.poll(() => p.locator('.sf-upcell img').evaluate((el: HTMLImageElement) => el.naturalWidth)).toBe(64);
  await p.locator('[data-panel="more"]').click();
  await expect(p.getByRole('switch', { name: /snap/i })).not.toBeChecked();
  await p.locator('[data-panel="elements"]').click();
  await expect(p.locator('[data-testid="recent-icons"] [data-testid="icon-item"]')).toHaveCount(1);
});

test('start screen in Bangla + desktop screenshot @desktop', async ({ page: p }) => {
  await p.goto('/bn/editor/');
  await expect(p.locator('[data-testid="home"]')).toBeVisible();
  await expect(p.locator('.sf-home__hero h1')).toHaveText('নতুন ডিজাইন তৈরি করুন');
  await ready(p);
  await shot(p, 'home-bn-desktop.png');
  // a private-window warning stays visible even after "Got it"; the plain notice is remembered as dismissed
  const warn = await p.locator('[data-testid="home-notice"]').evaluate((el) => el.classList.contains('is-warn'));
  await p.locator('[data-testid="notice-dismiss"]').click();
  await expect(p.locator('[data-testid="home-notice"]')).toHaveCount(0);
  await p.waitForTimeout(500); // prefs write (IndexedDB) commits
  await p.reload();
  await expect(p.locator('[data-testid="home"]')).toBeVisible();
  await expect(p.locator('[data-testid="home-notice"]')).toHaveCount(warn ? 1 : 0);
});

test('mobile: start screen, create, autosave, menu with file items @mobile', async ({ page: p }) => {
  await p.goto('/editor/');
  await expect(p.locator('[data-testid="home"]')).toBeVisible();
  await ready(p);
  await shot(p, 'home-mobile.png');
  await p.locator('[data-preset="story"]').click();
  await expect(p.locator('[data-testid="home"]')).toHaveCount(0);
  await p.locator('.sf-tabs [data-panel="text"]').click();
  await p.locator('[data-testid="add-text"]').click();
  await expect.poll(() => idFromUrl(p), { timeout: 15_000 }).toBeTruthy();
  await p.getByRole('button', { name: 'Menu' }).click();
  await expect(p.locator('[data-testid="mobile-menu"]')).toBeVisible();
  await expect(p.locator('[data-testid="mobile-menu"] [data-testid="save-status"]')).toHaveAttribute('data-state', 'saved');
  await shot(p, 'filemenu-mobile.png');
  await p.locator('[data-testid="mobile-menu"] [data-testid="file-home"]').click();
  await expect(p.locator('[data-testid="home"]')).toBeVisible();
  await expect(cards(p)).toHaveCount(1);
  await expect.poll(() => cards(p).first().locator('img').evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(20);
  await p.goto('/bn/editor/');
  await expect(cards(p)).toHaveCount(1);
  await expect(cards(p).first().locator('.sf-dcard__time')).toContainText('শেষ এডিট');
  await shot(p, 'home-bn-mobile.png');
});
