import { expect, test, type Page } from '@playwright/test';
import { SHOTS11, obj, open, screenOf } from './util';
/** Only one browser writes the docs screenshots. */
const shot = async (page: Page, name: string, browser: string) => {
  if (browser === 'chromium' && !process.env.NO_SHOTS) await page.screenshot({ path: SHOTS11 + name });
};

const E = (page: Page) => page.evaluate.bind(page);
const sel = (page: Page) => page.evaluate(() => (window as any).engine.getSelection());
const zoom = (page: Page) => page.evaluate(() => (window as any).engine.getViewport().zoom);

async function drag(page: Page, from: { x: number; y: number }, dx: number, dy: number, steps = 10, release = true) {
  await page.mouse.move(from.x, from.y);
  await page.mouse.down();
  for (let i = 1; i <= steps; i++) await page.mouse.move(from.x + (dx * i) / steps, from.y + (dy * i) / steps);
  if (release) await page.mouse.up();
}

test.describe('WP11 interaction', () => {
  test('equal-spacing guides while dragging among 3 objects', async ({ page, browserName }) => {
    await open(page, 'polish');
    const z = await zoom(page);
    const c = await screenOf(page, 660, 550); // centre of s3 (600,500 120x100)
    await page.mouse.click(c.x, c.y);
    // s1 80..200, s2 280..400 (gap 80) -> s3.x 480 gives the same gap; land 3 page px off
    await drag(page, c, (483 - 600) * z, 0, 12, false);
    const g = await E(page)(() => (window as any).engine.getGuides());
    await shot(page, 'spacing-guides-desktop.png', browserName);
    await page.mouse.up();
    const s3 = await obj(page, 's3');
    expect(s3.x).toBeCloseTo(480, 1);
    expect(g.spacing.length).toBe(1);
    expect(g.spacing[0].axis).toBe('x');
    expect(Math.round(g.spacing[0].gap)).toBe(80);
    expect(g.spacing[0].segs.length).toBe(2);
    expect((await E(page)(() => (window as any).engine.getGuides())).spacing).toEqual([]);
  });

  test('edit inside a group: double-click selects a child in place, Esc returns to the group', async ({ page, browserName }) => {
    await open(page, 'polish');
    await E(page)(() => (window as any).engine.setGuides({ snap: false }));
    const z = await zoom(page);
    const g0 = await obj(page, 'grp');
    const dot = await screenOf(page, 610, 150);
    await page.mouse.click(dot.x, dot.y);
    expect(await sel(page)).toEqual(['grp']);
    await page.mouse.dblclick(dot.x, dot.y);
    expect(await E(page)(() => (window as any).engine.getEditingGroup())).toBe('grp');
    expect(await sel(page)).toEqual(['g-dot']);
    await shot(page, 'group-edit-desktop.png', browserName);
    // drag the child: only it moves; the group box grows to keep it inside
    await drag(page, dot, 300 * z, 0);
    const d1 = await obj(page, 'g-dot');
    expect(d1.x).toBeCloseTo(870, 0);
    const g1 = await obj(page, 'grp');
    expect(g1.children.find((c: any) => c.id === 'g-bg')).toEqual(g0.children.find((c: any) => c.id === 'g-bg'));
    expect(g1.x).toBeCloseTo(540, 1);
    expect(g1.x + g1.w).toBeCloseTo(d1.x + d1.w, 1);
    expect(await sel(page)).toEqual(['g-dot']);
    // Esc -> back to the whole group
    await page.keyboard.press('Escape');
    expect(await E(page)(() => (window as any).engine.getEditingGroup())).toBeNull();
    expect(await sel(page)).toEqual(['grp']);
    // one undo step restores child + group box
    await E(page)(() => (window as any).engine.undo());
    expect(await obj(page, 'grp')).toEqual(g0);
    // double-click the child text, then double-click again -> text editing inside the group
    const t = await screenOf(page, 650, 235);
    await page.mouse.dblclick(t.x, t.y);
    expect(await sel(page)).toEqual(['g-txt']);
    await page.mouse.dblclick(t.x, t.y);
    await expect(page.locator('#ta')).toBeVisible();
    await page.keyboard.press('End');
    await page.keyboard.type(' ২');
    await page.keyboard.press('Escape');
    expect((await obj(page, 'g-txt')).runs[0].text).toBe('গ্রুপ Group ২');
    // clicking another object leaves the group
    const s1 = await screenOf(page, 140, 530);
    await page.mouse.click(s1.x, s1.y);
    await page.waitForTimeout(50);
    expect(await sel(page)).toEqual(['s1']);
    expect(await E(page)(() => (window as any).engine.getEditingGroup())).toBeNull();
    // selecting a child through the API (layers panel) enters the group
    await E(page)(() => (window as any).engine.select(['g-bg']));
    expect(await E(page)(() => (window as any).engine.getEditingGroup())).toBe('grp');
    expect(await sel(page)).toEqual(['g-bg']);
    await E(page)(() => (window as any).engine.select([]));
    expect(await E(page)(() => (window as any).engine.getEditingGroup())).toBeNull();
  });

  test('image crop mode: side + corner handles, pan, Enter commits, Esc cancels, one undo step', async ({ page, browserName }) => {
    await open(page, 'polish');
    const z = await zoom(page);
    const o0 = await obj(page, 'img1'); // 80,80 400x300, crop 100,75 600x450 of 800x600
    const c = await screenOf(page, 280, 230);
    await page.mouse.dblclick(c.x, c.y);
    expect(await E(page)(() => (window as any).engine.getCrop())).toEqual({ id: 'img1' });
    // left edge +60 page px
    await drag(page, await screenOf(page, 80, 230), 60 * z, 0, 6);
    // top-right corner (-40, +30)
    await drag(page, await screenOf(page, 480, 80), -40 * z, 30 * z, 6, false);
    await shot(page, 'crop-mode-desktop.png', browserName);
    await page.mouse.up();
    expect((await obj(page, 'img1')).x).toBe(80); // nothing committed yet
    await page.keyboard.press('Enter');
    expect(await E(page)(() => (window as any).engine.getCrop())).toBeNull();
    const o1 = await obj(page, 'img1');
    expect(o1.x).toBeCloseTo(140, 0);
    expect(o1.y).toBeCloseTo(110, 0);
    expect(o1.w).toBeCloseTo(300, 0);
    expect(o1.h).toBeCloseTo(270, 0);
    expect(o1.crop.x).toBeCloseTo(190, 0);
    expect(o1.crop.y).toBeCloseTo(120, 0);
    expect(o1.crop.w).toBeCloseTo(450, 0);
    expect(o1.crop.h).toBeCloseTo(405, 0);
    expect(await sel(page)).toEqual(['img1']);
    await E(page)(() => (window as any).engine.undo());
    expect(await obj(page, 'img1')).toEqual(o0);

    // pan the image inside the frame (drag inside), then Enter
    await E(page)(() => (window as any).engine.beginCrop('img1'));
    await drag(page, c, 50 * z, 0, 6);
    await page.keyboard.press('Enter');
    const o2 = await obj(page, 'img1');
    expect(o2).toMatchObject({ x: 80, y: 80, w: 400, h: 300 });
    expect(o2.crop.x).toBeCloseTo(25, 0); // 100 - 50 * 1.5
    await E(page)(() => (window as any).engine.undo());

    // Esc cancels
    await page.mouse.dblclick(c.x, c.y);
    await drag(page, await screenOf(page, 480, 230), -100 * z, 0, 6);
    await page.keyboard.press('Escape');
    expect(await obj(page, 'img1')).toEqual(o0);
    expect(await E(page)(() => (window as any).engine.canUndo())).toBe(false);

    // frame/mask images crop too (mask follows the new box)
    const m = await screenOf(page, 960, 160);
    await page.mouse.dblclick(m.x, m.y);
    expect(await E(page)(() => (window as any).engine.getCrop())).toEqual({ id: 'img2' });
    await drag(page, await screenOf(page, 960, 240), 0, -40 * z, 6);
    // clicking outside the image commits
    const out = await screenOf(page, 700, 950);
    await page.mouse.click(out.x, out.y);
    const m1 = await obj(page, 'img2');
    expect(m1.h).toBeCloseTo(120, 0);
    expect(m1.mask).toEqual({ frame: 'circle' });
    expect(m1.crop.h).toBeCloseTo(300, 0);
  });
});
