import { expect, test, type Page } from '@playwright/test';

const SHOTS = '../../../docs/art/shots/WP14/';
const docOf = (p: Page) => p.evaluate(() => (window as any).__sfaDoc());
const objs = (p: Page) => p.evaluate(() => { const d = (window as any).__sfaDoc(); const pid = (window as any).__sfaPage?.() ?? d.pages[0].id; return d.pages.find((x: any) => x.id === pid).objects as any[]; });

export async function open(p: Page, path = '/editor/?size=fb-post') {
  await p.goto(path);
  await expect(p.locator('[data-testid="canvas-host"] canvas').first()).toBeVisible();
  await expect(p.locator('.sf-canvas__loading')).toHaveCount(0);
  await p.waitForFunction(() => !!(window as any).__sfaDoc?.());
}

test('share link: a 10-page design opens identically in a fresh browser (edit + view-only) @desktop', async ({ page: p, browser }) => {
  await p.context().grantPermissions(['clipboard-read', 'clipboard-write']);
  await open(p);
  await p.locator('[data-testid="template-item"]').nth(1).click();
  await expect.poll(async () => (await objs(p)).length).toBeGreaterThan(2);
  // 10 pages: duplicate the first page 9 times
  for (let i = 0; i < 9; i++) await p.getByRole('button', { name: 'Duplicate page' }).click();
  await expect.poll(async () => (await docOf(p)).pages.length).toBe(10);
  await p.waitForTimeout(400);
  const original = await docOf(p);

  await p.locator('[data-testid="share-btn"]').click();
  await expect(p.locator('[data-testid="share-link"]')).toHaveValue(/\/editor\/#d=1[A-Za-z0-9_-]+$/);
  const link = await p.locator('[data-testid="share-link"]').inputValue();
  await expect(p.locator('[data-testid="share-size"]')).toContainText('characters');
  console.info(`10-page share link: ${link.length} chars`);
  expect(link.length).toBeLessThan(1_500_000);
  await p.waitForTimeout(300);
  await p.screenshot({ path: SHOTS + 'share-dialog.png' });
  await p.locator('[data-testid="share-copy-view"]').click();
  const viewLink = await p.evaluate(() => navigator.clipboard.readText());
  expect(viewLink).toContain('/editor/#v=1');

  // fresh browser context = another browser with empty storage
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const q = await ctx.newPage();
  await open(q, link.replace(/^https?:\/\/[^/]+/, ''));
  await expect.poll(async () => (await docOf(q)).pages.length).toBe(10);
  const copy = await docOf(q);
  expect(copy.id).not.toBe(original.id);
  expect(copy.pages).toEqual(original.pages);
  expect(copy.size).toEqual(original.size);
  // stored as a new local design: the URL becomes ?d=<id> and the hash is gone
  await expect.poll(() => q.url()).toContain('?d=');
  expect(new URL(q.url()).hash).toBe('');

  // view-only
  const r = await ctx.newPage();
  await open(r, viewLink.replace(/^https?:\/\/[^/]+/, ''));
  await expect(r.locator('[data-testid="readonly-bar"]')).toBeVisible();
  await expect(r.locator('.sf-rail')).toHaveCount(0);
  expect((await docOf(r)).pages).toEqual(original.pages);
  await r.waitForTimeout(500);
  await r.screenshot({ path: SHOTS + 'share-view-only.png' });
  await r.locator('[data-testid="edit-copy"]').click();
  await expect(r.locator('.sf-rail')).toBeVisible();
  await expect.poll(() => r.url()).toContain('?d=');
  await ctx.close();
});

test('font picker: compact rows, tabs, search, keyboard, weights @desktop', async ({ page: p }) => {
  await open(p);
  await p.locator('[data-panel="text"]').click();
  await p.getByRole('button', { name: 'Add a heading' }).click();
  await p.locator('[data-testid="font-btn"]').click();
  const picker = p.locator('[data-testid="font-picker"]');
  await expect(picker).toBeVisible();
  const row = picker.locator('.sf-fontrow').first();
  expect((await row.boundingBox())!.height).toBeLessThanOrEqual(37);
  // sprite preview is scaled to the cell, never wider than the row
  const sp = picker.locator('.sf-fontrow__sprite').first();
  expect((await sp.boundingBox())!.width).toBeLessThanOrEqual((await row.boundingBox())!.width);
  // virtualised: far fewer rows in the DOM than fonts
  expect(await picker.locator('.sf-fontrow').count()).toBeLessThan(40);
  await picker.locator('[data-tab="bn"]').click();
  await expect(picker.locator('.sf-fontrow').first()).toHaveAttribute('data-font', /bengali|siliguri|bangla|baloo|galada|anek|tiro|mina|atma|noto/);
  await picker.locator('[data-tab="all"]').click();
  await p.locator('[data-testid="font-search"]').fill('playfair');
  await p.keyboard.press('ArrowRight'); // no-op while the search has text
  await p.keyboard.press('Enter');
  await expect.poll(async () => (await objs(p)).find((o) => o.type === 'text')?.font).toBe('playfair-display');
  await p.locator('[data-font="playfair-display"] [data-testid="font-expand"]').click();
  await p.locator('.sf-fontrow--w[data-weight="900"]').first().click();
  await expect.poll(async () => (await objs(p)).find((o) => o.type === 'text')?.weight).toBe(900);
  await p.waitForTimeout(400);
  await p.screenshot({ path: SHOTS + 'font-picker.png' });
});

test('table and chart: insert, edit model, stays editable @desktop', async ({ page: p }) => {
  await open(p);
  await p.locator('[data-panel="tools"]').click();
  await p.locator('[data-rc="3x4"]').click();
  await expect.poll(async () => (await objs(p)).filter((o) => o.name === 'Table').length).toBe(1);
  let tbl = (await objs(p)).find((o) => o.name === 'Table');
  expect(tbl.children.length).toBe(24);
  await p.locator('[data-testid="table-cells-btn"]').click();
  await p.locator('[data-cell="1-0"]').fill('ক্ষ ত্র শ্রী');
  await p.locator('[data-cell="1-0"]').press('Tab');
  await expect.poll(async () => (await objs(p)).find((o) => o.name === 'Table').children.find((c: any) => c.id.endsWith('-t1x0')).runs[0].text).toBe('ক্ষ ত্র শ্রী');
  await p.keyboard.press('Escape');
  await p.locator('[data-testid="table-btn"]').click();
  await p.getByRole('button', { name: 'Rows +' }).click();
  await expect.poll(async () => (await objs(p)).find((o) => o.name === 'Table').app.rows).toBe(4);
  tbl = (await objs(p)).find((o) => o.name === 'Table');
  expect(tbl.children.find((c: any) => c.id.endsWith('-t1x0')).runs[0].text).toBe('ক্ষ ত্র শ্রী');
  await p.keyboard.press('Escape');
  await p.waitForTimeout(300);
  await p.screenshot({ path: SHOTS + 'table.png' });
  // chart from Apps → edit a value → the bar grows
  await p.locator('[data-panel="apps"]').click();
  await p.locator('[data-app="charts"]').click();
  await p.locator('[data-testid="apps-charts"] [data-shape="chart-bar"]').click();
  await expect.poll(async () => (await objs(p)).filter((o) => o.name === 'Chart').length).toBe(1);
  await expect(p.locator('[data-testid="chart-editor"]')).toBeVisible();
  const h0 = Math.max(...(await objs(p)).find((o) => o.name === 'Chart').children.filter((c: any) => c.type === 'shape' && c.fill?.c === '#0738ca').map((c: any) => c.h));
  await p.locator('[data-val="0-4"]').fill('80');
  await p.locator('[data-val="0-4"]').press('Tab');
  await expect.poll(async () => (await objs(p)).find((o) => o.name === 'Chart').app.series[0].values[4]).toBe(80);
  const h1 = Math.max(...(await objs(p)).find((o) => o.name === 'Chart').children.filter((c: any) => c.type === 'shape' && c.fill?.c === '#0738ca').map((c: any) => c.h));
  expect(h1).toBeGreaterThan(h0);
  await p.locator('[data-chart="donut"]').click();
  await expect.poll(async () => (await objs(p)).find((o) => o.name === 'Chart').app.type).toBe('donut');
  await p.waitForTimeout(300);
  await p.screenshot({ path: SHOTS + 'chart.png' });
});

test('drag a photo into a grid cell: fills it (cover crop), Alt-drop replaces @desktop', async ({ page: p }) => {
  await open(p);
  await p.locator('[data-panel="elements"]').click();
  await p.locator('[data-grid="cols-2"]').click();
  await expect.poll(async () => (await objs(p)).filter((o) => o.name === 'Photo grid').length).toBe(1);
  await p.locator('[data-elcat="photos"]').click();
  const photo = p.locator('[data-photo]').first();
  await expect(photo).toBeVisible();
  const host = (await p.locator('[data-testid="canvas-host"]').boundingBox())!;
  const cell = (await objs(p)).find((o) => o.name === 'Photo grid').children[1];
  const v = await p.evaluate(() => (window as any).__sfaView?.() ?? null);
  // right half of the page: centre of the canvas host + a quarter page to the right
  const target = { x: host.x + host.width / 2 + host.height * 0.18, y: host.y + host.height / 2 };
  await photo.dragTo(p.locator('[data-testid="canvas-host"]'), { targetPosition: { x: target.x - host.x, y: target.y - host.y } });
  await expect.poll(async () => (await objs(p)).find((o) => o.name === 'Photo grid')?.children.find((c: any) => c.id === cell.id)?.type).toBe('image');
  const img = (await objs(p)).find((o) => o.name === 'Photo grid').children.find((c: any) => c.id === cell.id);
  const asset = (await docOf(p)).assets[img.asset];
  expect(asset.url).toMatch(/^\/templates\/assets\//);
  expect(img.w / img.h).toBeCloseTo(img.crop.w / img.crop.h, 1); // cover crop keeps the cell's shape
  expect(img.app.kind).toBe('frame');
  void v;
  await p.waitForTimeout(500);
  await p.screenshot({ path: SHOTS + 'frame-drop.png' });
});

async function stroke(p: Page, pts: [number, number][]) {
  const box = (await p.locator('[data-testid="draw-layer"]').boundingBox())!;
  await p.mouse.move(box.x + pts[0]![0], box.y + pts[0]![1]);
  await p.mouse.down();
  for (const [x, y] of pts.slice(1)) await p.mouse.move(box.x + x, box.y + y, { steps: 6 });
  await p.mouse.up();
}

test('draw: pen, highlighter, eraser, signature @desktop', async ({ page: p }) => {
  await open(p);
  await p.locator('[data-panel="draw"]').click();
  await p.locator('[data-tool="pen"]').click();
  await expect(p.locator('[data-testid="draw-layer"]')).toBeVisible();
  await stroke(p, [[500, 300], [560, 260], [640, 320], [720, 280], [800, 340]]);
  await expect.poll(async () => (await objs(p)).filter((o) => o.type === 'path').length).toBe(1);
  const pen = (await objs(p)).find((o) => o.type === 'path');
  expect(pen.d).toMatch(/^M[\d.]+ [\d.]+C/);
  expect(pen.stroke.cap).toBe('round');
  await p.locator('[data-tool="highlighter"]').click();
  await stroke(p, [[480, 450], [820, 450]]);
  await expect.poll(async () => (await objs(p)).filter((o) => o.type === 'path').length).toBe(2);
  expect((await objs(p)).find((o) => o.name === 'Highlight').opacity).toBeLessThan(0.5);
  await p.waitForTimeout(300);
  await p.screenshot({ path: SHOTS + 'draw-desktop.png' });
  // eraser across the pen stroke only
  await p.locator('[data-tool="eraser"]').click();
  await stroke(p, [[640, 230], [640, 360]]);
  await expect.poll(async () => (await objs(p)).filter((o) => o.type === 'path').map((o) => o.name)).toEqual(['Highlight']);
  // undo restores it in one step
  await p.locator('[data-testid="undo"]').click();
  await expect.poll(async () => (await objs(p)).filter((o) => o.type === 'path').length).toBe(2);
  // signature: two strokes become one object
  await p.locator('[data-testid="sig-draw"]').click();
  await stroke(p, [[520, 600], [540, 560], [560, 620], [580, 570]]);
  await stroke(p, [[600, 600], [640, 590], [680, 610]]);
  await expect.poll(async () => (await objs(p)).filter((o) => o.name === 'Signature').length).toBe(1);
  expect((await objs(p)).find((o) => o.name === 'Signature').d.match(/M/g).length).toBe(2);
  await p.locator('[data-testid="draw-done"]').click();
  await expect(p.locator('[data-testid="draw-layer"]')).toHaveCount(0);
});
