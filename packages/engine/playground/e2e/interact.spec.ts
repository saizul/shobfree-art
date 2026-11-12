import { expect, test, type Page } from '@playwright/test';
import { SHOTS, obj, open, screenOf } from './util';

const sel = (page: Page) => page.evaluate(() => (window as any).engine.getSelection());
const zoom = (page: Page) => page.evaluate(() => (window as any).engine.getViewport().zoom);

async function drag(page: Page, from: { x: number; y: number }, dx: number, dy: number, steps = 10) {
  await page.mouse.move(from.x, from.y);
  await page.mouse.down();
  for (let i = 1; i <= steps; i++) await page.mouse.move(from.x + (dx * i) / steps, from.y + (dy * i) / steps);
  await page.mouse.up();
}

test.describe('mouse interaction', () => {
  test('select, drag, resize, rotate, undo/redo', async ({ page }) => {
    await open(page, 'features');
    await page.evaluate(() => (window as any).engine.setGuides({ snap: false }));
    const z = await zoom(page);
    const before = await obj(page, 'r1');

    const c = await screenOf(page, 140, 100);
    await page.mouse.click(c.x, c.y);
    expect(await sel(page)).toEqual(['r1']);

    // drag moves
    await drag(page, c, 100, 50);
    const moved = await obj(page, 'r1');
    expect(moved.x).toBeCloseTo(before.x + 100 / z, 0);
    expect(moved.y).toBeCloseTo(before.y + 50 / z, 0);
    expect(moved.w).toBe(before.w);

    // corner resize keeps aspect ratio
    const br = await screenOf(page, moved.x + moved.w, moved.y + moved.h);
    await drag(page, br, 64, 40, 8);
    const resized = await obj(page, 'r1');
    expect(resized.w).toBeGreaterThan(moved.w + 20);
    expect(resized.h / resized.w).toBeCloseTo(moved.h / moved.w, 2);

    // side handle changes width only
    const mr = await screenOf(page, resized.x + resized.w, resized.y + resized.h / 2);
    await drag(page, mr, 40, 0, 5);
    const wider = await obj(page, 'r1');
    expect(wider.w).toBeGreaterThan(resized.w + 20);
    expect(wider.h).toBeCloseTo(resized.h, 1);

    // rotate with the top handle (40 screen px above the box)
    const top = await screenOf(page, wider.x + wider.w / 2, wider.y);
    await drag(page, { x: top.x, y: top.y - 40 }, 150, 60, 10);
    const rotated = await obj(page, 'r1');
    expect(rotated.rot).toBeGreaterThan(20);
    expect(rotated.rot).toBeLessThan(180);

    // each gesture is one undo step
    await page.evaluate(() => {
      const e = (window as any).engine;
      for (let i = 0; i < 4; i++) e.undo();
    });
    expect(await obj(page, 'r1')).toEqual(before);
    await page.evaluate(() => {
      const e = (window as any).engine;
      for (let i = 0; i < 4; i++) e.redo();
    });
    expect(await obj(page, 'r1')).toEqual(rotated);
  });

  test('marquee and shift multi-select, group drag', async ({ page }) => {
    await open(page, 'features');
    await page.evaluate(() => (window as any).engine.setGuides({ snap: false }));
    const a = await screenOf(page, -20, 20);
    const b = await screenOf(page, 450, 170);
    await page.mouse.move(a.x, a.y);
    await page.mouse.down();
    await page.mouse.move((a.x + b.x) / 2, (a.y + b.y) / 2, { steps: 4 });
    await page.mouse.move(b.x, b.y, { steps: 4 });
    await page.mouse.up();
    expect((await sel(page)).sort()).toEqual(['r1', 'r2']);
    const r3 = await screenOf(page, 550, 120);
    await page.keyboard.down('Shift');
    await page.mouse.click(r3.x, r3.y);
    await page.keyboard.up('Shift');
    expect((await sel(page)).sort()).toEqual(['r1', 'r2', 'r3']);
    // drag the multi-selection: all move by the same amount, one undo step
    const z = await zoom(page);
    const before = await Promise.all(['r1', 'r2', 'r3'].map((id) => obj(page, id)));
    const c = await screenOf(page, 140, 100);
    await drag(page, c, 0, 80);
    const after = await Promise.all(['r1', 'r2', 'r3'].map((id) => obj(page, id)));
    for (let i = 0; i < 3; i++) {
      expect(after[i].y - before[i].y).toBeCloseTo(80 / z, 0);
      expect(after[i].x).toBeCloseTo(before[i].x, 1);
    }
    await page.evaluate(() => (window as any).engine.undo());
    expect(await Promise.all(['r1', 'r2', 'r3'].map((id) => obj(page, id)))).toEqual(before);
  });

  test('snapping to page centre shows a smart guide', async ({ page }) => {
    await open(page, 'features');
    const z = await zoom(page);
    const r = await obj(page, 'r1'); // 40,40 200x120 -> centre x 140; page centre 540
    const c = await screenOf(page, 140, 100);
    await page.mouse.move(c.x, c.y);
    await page.mouse.down();
    const target = c.x + (540 - 140) * z + 3; // 3 screen px off -> snaps
    for (let i = 1; i <= 10; i++) await page.mouse.move(c.x + ((target - c.x) * i) / 10, c.y);
    const guides = await page.evaluate(() => (window as any).engine.getGuides().active);
    await page.screenshot({ path: SHOTS + 'drag-smart-guides-desktop.png' });
    await page.mouse.up();
    const after = await obj(page, 'r1');
    expect(after.x + after.w / 2).toBeCloseTo(540, 1);
    expect(guides.some((g: any) => g.axis === 'x' && Math.abs(g.pos - 540) < 0.01)).toBe(true);
    expect(after.y).toBeCloseTo(r.y, 0);
  });

  test('locked objects do not move; hidden are not drawn/selectable', async ({ page }) => {
    await open(page, 'features');
    await page.evaluate(() => {
      const e = (window as any).engine;
      e.exec({ type: 'obj.update', pageId: e.getActivePage(), id: 'r1', patch: { locked: true } });
      e.exec({ type: 'obj.update', pageId: e.getActivePage(), id: 'r2', patch: { hidden: true } });
    });
    const before = await obj(page, 'r1');
    const c = await screenOf(page, 140, 100);
    await page.mouse.click(c.x, c.y);
    expect(await sel(page)).toEqual(['r1']); // selectable so it can be unlocked
    await drag(page, c, 80, 0);
    expect(await obj(page, 'r1')).toEqual(before);
    const c2 = await screenOf(page, 360, 100);
    await page.mouse.click(c2.x, c2.y);
    expect(await sel(page)).toEqual([]);
  });

  test('keyboard-level helpers: nudge, duplicate, delete, copy/paste, group/ungroup', async ({ page }) => {
    await open(page, 'features');
    const r = await page.evaluate(() => {
      const e = (window as any).engine;
      const pid = e.getActivePage();
      e.select(['r1']);
      e.nudge(1, 0);
      e.nudge(1, 0);
      e.nudge(10, 0); // rapid nudges coalesce into one undo step
      const x1 = e.getObject('r1').x;
      e.undo();
      const x0 = e.getObject('r1').x;
      e.duplicateSelection();
      const dup = e.getSelection()[0];
      const dupObj = e.getObject(dup);
      e.select(['r1', 'r2']);
      const gid = e.groupSelection();
      const g = e.getObject(gid);
      e.ungroupSelection();
      const afterUngroup = e.getSelection().slice().sort();
      e.select([dup]);
      e.deleteSelection();
      const gone = e.getObject(dup) === undefined;
      e.select(['r3']);
      const clip = e.copy();
      e.paste(clip, 30);
      const pasted = e.getObject(e.getSelection()[0]);
      return { x1, x0, dupObj, g, afterUngroup, gone, pasted, pid };
    });
    expect(r.x1).toBe(52);
    expect(r.x0).toBe(40);
    expect(r.dupObj).toMatchObject({ x: 60, y: 60, w: 200, shape: 'rect' });
    expect(r.g).toMatchObject({ type: 'group', x: 40, y: 40 });
    expect(r.g.children.length).toBe(2);
    expect(r.afterUngroup).toEqual(['r1', 'r2']);
    expect(r.gone).toBe(true);
    expect(r.pasted).toMatchObject({ x: 510, y: 70, shape: 'tri' });
  });

  test('Bangla text editing through the textarea overlay', async ({ page }) => {
    await open(page, 'sample');
    const states: any[] = [];
    await page.exposeFunction('__te', (s: any) => states.push(s));
    await page.evaluate(() => (window as any).engine.on('textedit', (s: any) => (window as any).__te(s)));
    const p = await screenOf(page, 300, 480);
    await page.mouse.dblclick(p.x, p.y);
    await expect(page.locator('#ta')).toBeVisible();
    expect(states[0]?.id).toBe('txt0000000001');
    expect(states[0].rect.w).toBeGreaterThan(100);
    await page.keyboard.type(' ক্ষমা');
    await page.waitForTimeout(100);
    await page.screenshot({ path: test.info().outputPath('editing.png') });
    await page.keyboard.press('Escape');
    const o = await obj(page, 'txt0000000001');
    expect(o.runs.map((r: any) => r.text).join('')).toBe('ঈদ মোবারক ক্ষমা');
    expect(states[states.length - 1]).toBeNull();
    // autoH grew the box to two lines? (900px wide box: still one line) — height follows layout
    expect(o.h).toBeGreaterThan(100);
    await page.evaluate(() => (window as any).engine.undo());
    expect((await obj(page, 'txt0000000001')).runs[0].text).toBe('ঈদ মোবারক');
  });

  test('text: side handle re-wraps (autoH), corner handle scales the font', async ({ page }) => {
    await open(page, 'sample');
    await page.evaluate(() => (window as any).engine.setGuides({ snap: false }));
    const id = 'txt0000000002';
    const t0 = await obj(page, id); // 90,620 900 wide, 40px, 2 paragraphs (3 lines)
    await page.evaluate((id) => (window as any).engine.select([id]), id);
    const mr = await screenOf(page, t0.x + t0.w, t0.y + t0.h / 2);
    await drag(page, mr, -250, 0, 10);
    const t1 = await obj(page, id);
    expect(t1.w).toBeLessThan(t0.w - 200);
    expect(t1.size).toBe(t0.size);
    expect(t1.h).toBeGreaterThan(t0.h + 30); // more lines
    expect(t1.x).toBeCloseTo(t0.x, 1); // left edge fixed
    expect(t1.y).toBeCloseTo(t0.y, 1); // top edge fixed
    const br = await screenOf(page, t1.x + t1.w, t1.y + t1.h);
    await drag(page, br, 60, 60, 10);
    const t2 = await obj(page, id);
    const s = t2.w / t1.w;
    expect(s).toBeGreaterThan(1.1);
    expect(t2.size).toBeCloseTo(t1.size * s, 1);
    expect(t2.runs[1].size ?? null).toBeNull(); // run without size stays inherited
    await page.evaluate(() => (window as any).engine.undo());
    await page.evaluate(() => (window as any).engine.undo());
    expect(await obj(page, id)).toEqual(t0);
  });

  test('caret never lands inside a grapheme cluster', async ({ page }) => {
    await open(page, 'sample');
    const r = await page.evaluate(() => {
      const e = (window as any).engine;
      e.beginTextEdit('txt0000000001');
      // "ঈদ মোবারক": offset 5 is inside "মো" (ম + ো)
      e.updateTextEdit('ঈদ মোবারক', 5, 5);
      return true;
    });
    expect(r).toBe(true);
    // snapping is verified in unit tests (snapToGrapheme); here we just ensure no exception + commit unchanged
    await page.evaluate(() => (window as any).engine.endTextEdit(true));
    expect((await obj(page, 'txt0000000001')).runs[0].text).toBe('ঈদ মোবারক');
  });
});
