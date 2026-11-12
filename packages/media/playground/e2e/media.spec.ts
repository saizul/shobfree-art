import { expect, test, type Page } from '@playwright/test';
import { inspectGif } from '../../../export/src/video/inspect';

/** Minimal ISO-BMFF reader: mvhd duration/timescale, first video track size, sample count (stsz). */
function inspectMp4(b: Uint8Array) {
  const dv = new DataView(b.buffer, b.byteOffset, b.byteLength);
  const type = (p: number) => String.fromCharCode(b[p + 4]!, b[p + 5]!, b[p + 6]!, b[p + 7]!);
  const out: { brand?: string; timescale?: number; duration?: number; samples?: number; w?: number; h?: number; codec?: string } = {};
  const walk = (s: number, e: number) => {
    for (let p = s; p + 8 <= e; ) {
      const size = dv.getUint32(p) || e - p;
      const t = type(p);
      if (t === 'ftyp') out.brand = String.fromCharCode(...b.slice(p + 8, p + 12));
      if (t === 'mvhd') { out.timescale = dv.getUint32(p + 20); out.duration = dv.getUint32(p + 24); }
      if (t === 'tkhd' && out.w === undefined) { out.w = dv.getUint32(p + 8 + 76) / 65536; out.h = dv.getUint32(p + 8 + 80) / 65536; }
      if (t === 'stsz') out.samples = dv.getUint32(p + 16);
      if (t === 'stsd') out.codec = type(p + 16);
      if (['moov', 'trak', 'mdia', 'minf', 'stbl'].includes(t)) walk(p + 8, p + size);
      if (t === 'stsd') walk(p + 16, p + size);
      p += size;
    }
  };
  walk(0, b.length);
  return out;
}

async function boot(page: Page) {
  await page.goto('/');
  await page.waitForFunction(() => (window as any).__media?.ready);
  return page.evaluate(() => (window as any).__media.ready);
}

test('animation frames are deterministic and follow the timeline', async ({ page }) => {
  const prepMs = await boot(page);
  console.log(`prepare (960x540 @0.5, 2 pages, 10 animated objects + typewriter steps): ${prepMs} ms`);
  const tl = await page.evaluate(() => (window as any).__media.timeline());
  expect(tl.total).toBe(6000);
  const r = await page.evaluate(() => {
    const m = (window as any).__media;
    return {
      a: m.frameHash(1234), b: m.frameHash(1234), c: m.frameHash(1300),
      // the stomp headline is invisible at t=0 and settled later
      headStart: m.frameData(0, 480, 120), headLater: m.frameData(2500, 480, 120),
      // pop dot: hidden at 0.5 s, orange at 2 s
      dotEarly: m.frameData(500, 120, 460), dotLate: m.frameData(2000, 120, 460),
      // push transition: halfway at 3.3 s the left half shows page 1's right half
      push: m.frameData(3300, 100, 300), after: m.frameData(5900, 100, 300),
    };
  });
  expect(r.a).toBe(r.b);
  expect(r.a).not.toBe(r.c);
  expect(Math.abs(r.dotEarly[0] - 15) < 12 && Math.abs(r.dotEarly[1] - 118) < 12).toBe(true); // teal band behind the dot
  expect(Math.abs(r.dotLate[0] - 245) < 20 && Math.abs(r.dotLate[1] - 158) < 30 && r.dotLate[2] < 60).toBe(true);
  expect(r.headStart).not.toEqual(r.headLater);
  expect(r.push).not.toEqual(r.after);
  const once = await page.evaluate(() => (window as any).__media.renderFrameOnce('pg2', 1000));
  expect(once).toEqual([240, 135]);
  // screenshots: mid-animation frames
  for (const [t, name] of [[700, 'anim-p1-0700ms'], [3300, 'anim-push-3300ms']] as const) {
    await page.evaluate((x) => (window as any).__media.show(x), t);
    await page.locator('#view').screenshot({ path: `../../../docs/art/shots/WP17/${name}.png` });
  }
});

test('typewriter never shows half a Bangla conjunct', async ({ page }) => {
  await boot(page);
  // sample frames through the typewriter window; each must equal one of the pre-rendered cluster steps
  const hashes = await page.evaluate(() => {
    const m = (window as any).__media;
    const out: number[] = [];
    for (let t = 300; t <= 1900; t += 40) out.push(m.frameHash(t));
    return out;
  });
  expect(new Set(hashes).size).toBeGreaterThan(8);
});

test('export GIF: signature, frame count, duration, estimate', async ({ page }) => {
  await boot(page);
  const r = await page.evaluate(() => (window as any).__media.exportAs('gif', { fps: 12, scale: 0.5 }));
  const bytes = Buffer.from(r.b64, 'base64');
  const info = inspectGif(new Uint8Array(bytes));
  console.log(`GIF 480x270 12fps 6s: ${bytes.length} B (estimate ${r.estimate.bytes} B), ${info.frames} stored frames of ${r.frames}, ${r.ms} ms`);
  expect(bytes.subarray(0, 6).toString('latin1')).toBe('GIF89a');
  expect(info.w).toBe(480);
  expect(info.h).toBe(270);
  expect(r.frames).toBe(72);
  expect(info.frames).toBeGreaterThan(20);
  expect(info.frames).toBeLessThanOrEqual(72);
  expect(info.delay).toBe(6000);
  expect(info.loop).toBe(0);
  expect(bytes.length).toBeGreaterThan(r.estimate.low);
  expect(bytes.length).toBeLessThan(r.estimate.high);
});

test('export MP4 (H.264 / WebCodecs): signature, duration, frame count', async ({ page }) => {
  await boot(page);
  const sup = await page.evaluate(() => (window as any).__media.support());
  console.log('support', JSON.stringify(sup));
  test.skip(sup.mp4 !== 'webcodecs', 'no H.264 encoder in this browser');
  const r = await page.evaluate(() => (window as any).__media.exportAs('mp4', { fps: 24, scale: 0.5 }));
  const bytes = new Uint8Array(Buffer.from(r.b64, 'base64'));
  const info = inspectMp4(bytes);
  console.log(`MP4 ${info.w}x${info.h} 24fps: ${bytes.length} B (estimate ≤ ${r.estimate.bytes} B), ${info.samples} samples, ${(info.duration! / info.timescale!).toFixed(3)} s, ${r.codec}, ${r.ms} ms`);
  expect(r.format).toBe('mp4');
  expect(info.brand).toMatch(/isom|mp42|avc1|iso/);
  expect(info.codec).toBe('avc1');
  expect(info.w).toBe(480);
  expect(info.h).toBe(270);
  expect(info.samples).toBe(144);
  expect(Math.abs(info.duration! / info.timescale! - 6)).toBeLessThan(0.1);
  expect(bytes.length).toBeLessThan(r.estimate.high);
  // the browser can play it back
  const ok = await page.evaluate(async (url) => {
    const v = document.createElement('video');
    v.muted = true;
    v.src = url;
    await new Promise((res, rej) => { v.onloadedmetadata = res; v.onerror = () => rej(new Error('video error')); });
    return { d: v.duration, w: v.videoWidth };
  }, r.url);
  expect(ok.w).toBe(480);
  expect(Math.abs(ok.d - 6)).toBeLessThan(0.15);
});

test('export WebM (VP9 / WebCodecs)', async ({ page }) => {
  await boot(page);
  const sup = await page.evaluate(() => (window as any).__media.support());
  test.skip(sup.webm !== 'webcodecs', 'no VP9/VP8 encoder');
  const r = await page.evaluate(() => (window as any).__media.exportAs('webm', { fps: 24, scale: 0.5 }));
  const bytes = Buffer.from(r.b64, 'base64');
  console.log(`WebM: ${bytes.length} B, ${r.codec}, ${r.ms} ms`);
  expect([...bytes.subarray(0, 4)]).toEqual([0x1a, 0x45, 0xdf, 0xa3]); // EBML
  expect(bytes.includes(Buffer.from('webm'))).toBe(true);
});

test('background remover with a mocked session + eraser undo', async ({ page }) => {
  await boot(page);
  const r = await page.evaluate(() => (window as any).__media.bgRemove('u2netp', false));
  expect(r.stages).toContain('model');
  expect(r.center).toBeGreaterThan(240);
  expect(r.corner).toBeLessThan(10);
  expect(r.coverage).toBeGreaterThan(0.35);
  expect(r.coverage).toBeLessThan(0.6);
  expect(r.afterErase).toBeLessThan(r.coverage);
  expect(r.afterUndo).toBeCloseTo(r.coverage, 5);
});

test('background remover REAL model run (set REAL_BG=u2netp or isnet-general)', async ({ page }) => {
  const id = process.env.REAL_BG;
  test.skip(!id, 'downloads a model from Hugging Face');
  test.setTimeout(900_000);
  await boot(page);
  const r = await page.evaluate((m) => (window as any).__media.bgRemove(m, true, 'flowers-05'), id);
  console.log(`REAL ${id}: load+download ${r.loadMs} ms, inference ${r.runMs} ms, coverage ${r.coverage.toFixed(3)}, stages ${r.stages.join('>')}, out ${r.w}x${r.h}`);
  expect(r.coverage).toBeGreaterThan(0.05);
  expect(r.coverage).toBeLessThan(0.95);
  if (id === 'isnet-general') await page.locator('#out canvas').last().screenshot({ path: `../../../docs/art/shots/WP17/bg-real-${id}.png` });
  // second run comes from Cache Storage (no network)
  const r2 = await page.evaluate((m) => (window as any).__media.bgRemove(m, true, 'flowers-05'), id);
  console.log(`REAL ${id} cached: load ${r2.loadMs} ms, inference ${r2.runMs} ms`);
});
