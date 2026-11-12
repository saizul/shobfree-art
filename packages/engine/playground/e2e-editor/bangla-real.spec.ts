import { expect, test } from '@playwright/test';

/**
 * WP11: the REAL engine inside the built editor (no ?mock): Bangla font loading, canvas shaping and Bangla
 * typing through the textarea overlay. Meant for WebKit (Safari) but runs on every browser project.
 */
test('real editor: Bangla font loads, canvas shapes conjuncts, Bangla typing commits @desktop', async ({ page: p }) => {
  const errors: string[] = [];
  p.on('pageerror', (e) => errors.push(e.message));
  await p.goto('/bn/editor/?size=fb-post');
  await p.locator('.sf-rail [data-panel="text"]').click();
  await p.locator('.sf-textstyle[lang="bn"]').click();
  const doc = () => p.evaluate(() => (window as any).__sfaDoc?.());
  await expect.poll(async () => (await doc())?.pages[0].objects.length, { timeout: 15_000 }).toBe(1);
  const o = (await doc()).pages[0].objects[0];
  expect(o.font).toBe('hind-siliguri');
  // the face is registered and usable for Bangla
  await expect
    .poll(() => p.evaluate(() => document.fonts.check('700 40px "hind-siliguri"', 'ক্ষ')), { timeout: 15_000 })
    .toBe(true);
  // canvas text shaping in this browser: conjunct narrower than its parts, and = DOM width
  const m = await p.evaluate(async () => {
    await document.fonts.load('700 40px "hind-siliguri"', 'ক্ষ');
    const c = document.createElement('canvas').getContext('2d')!;
    c.font = '700 40px "hind-siliguri"';
    const w = (s: string) => c.measureText(s).width;
    // every cluster of the test string: canvas width = DOM width (spaces excluded: Firefox's canvas
    // space is 0.67 px wider than its DOM space with this font, see notes/WP11.md)
    let maxDiff = 0;
    for (const s of 'ক্ষ ত্র শ্রী দ্ব্য ঙ্গ র‍্যা কর্ম্ম ৫০%'.split(' ')) {
      const span = document.createElement('span');
      span.style.cssText = 'position:fixed;left:-9999px;font:700 40px "hind-siliguri";white-space:pre';
      span.textContent = s;
      document.body.appendChild(span);
      maxDiff = Math.max(maxDiff, Math.abs(span.getBoundingClientRect().width - w(s)));
      span.remove();
    }
    return { conj: w('ক্ষ'), parts: w('ক') + w('ষ'), maxDiff };
  });
  expect(m.conj).toBeLessThan(m.parts * 0.9);
  expect(m.maxDiff).toBeLessThan(0.5);
  // edit on the canvas: double-click the text, type Bangla, Escape commits
  const host = await p.locator('[data-testid="canvas-host"]').boundingBox();
  const sr = await p.evaluate((id) => {
    const d = (window as any).__sfaDoc();
    const t = d.pages[0].objects.find((x: any) => x.id === id);
    return { cx: t.x + t.w / 2, cy: t.y + t.h / 2, W: d.size.w, H: d.size.h };
  }, o.id);
  // page is fitted & centred in the host
  const z = Math.min((host!.width - 2 * Math.min(48, Math.round(Math.min(host!.width, host!.height) * 0.06))) / sr.W, (host!.height - 2 * Math.min(48, Math.round(Math.min(host!.width, host!.height) * 0.06))) / sr.H);
  const x = host!.x + host!.width / 2 + (sr.cx - sr.W / 2) * z,
    y = host!.y + host!.height / 2 + (sr.cy - sr.H / 2) * z;
  await p.mouse.click(x, y);
  await p.mouse.dblclick(x, y);
  const ta = p.locator('[data-testid="text-edit"]');
  await expect(ta).toBeVisible();
  // the overlay fills itself in an effect after it appears (keys typed before that are lost: UI note)
  await expect(ta).toHaveValue(o.runs[0].text);
  await ta.press('ArrowRight'); // collapse the select-all to the end (End does not move the caret on macOS WebKit)
  await ta.pressSequentially(' ক্ষ ত্র শ্রী');
  await ta.press('Escape');
  await expect
    .poll(async () => (await doc()).pages[0].objects[0].runs.map((r: any) => r.text).join(''), { timeout: 5_000 })
    .toMatch(/ ক্ষ ত্র শ্রী$/);
  await p.screenshot({ path: test.info().outputPath('bangla-real.png') });
  expect(errors.filter((e) => !/AbortError/.test(e))).toEqual([]);
});
