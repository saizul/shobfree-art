import { describe, expect, it } from 'vitest';
import { gifWriter, inspectGif } from '../src/video/gif';
import { defaultBitrate, estimateVideoBytes, frameCount, outputSize } from '../src/video/estimate';

function frame(w: number, h: number, k: number) {
  const a = new Uint8Array(w * h * 4);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      const on = x >= k * 4 && x < k * 4 + 8;
      a[i] = on ? 230 : 20; a[i + 1] = on ? 40 : 120; a[i + 2] = (x * 7 + y * 3) % 255; a[i + 3] = 255;
    }
  return a;
}

describe('GIF encoder', () => {
  it('writes a valid looping GIF89a with the right frame count and total delay', () => {
    const g = gifWriter(32, 24);
    for (let k = 0; k < 6; k++) g.add({ rgba: frame(32, 24, k), delay: 1000 / 15 });
    const b = g.finish();
    const info = inspectGif(b);
    expect(String.fromCharCode(...b.slice(0, 6))).toBe('GIF89a');
    expect(b[b.length - 1]).toBe(0x3b);
    expect(info).toMatchObject({ w: 32, h: 24, frames: 6, loop: 0 });
    expect(info.delay).toBe(400); // 6 frames at 15 fps, no rounding drift
  });
  it('merges identical frames and can play once', () => {
    const g = gifWriter(16, 16, { loop: false });
    const still = frame(16, 16, 0);
    for (let i = 0; i < 10; i++) g.add({ rgba: still, delay: 100 });
    g.add({ rgba: frame(16, 16, 2), delay: 100 });
    const info = inspectGif(g.finish());
    expect(info.frames).toBe(2);
    expect(info.delay).toBe(1100);
    expect(info.loop).toBeNull(); // no NETSCAPE loop block = play once
  });
  it('keeps exact delays for odd fps over long runs', () => {
    const g = gifWriter(8, 8);
    for (let k = 0; k < 72; k++) g.add({ rgba: frame(8, 8, k % 2), delay: 1000 / 24 });
    expect(inspectGif(g.finish()).delay).toBe(3000);
  });
});

describe('video sizes and estimates', () => {
  it('even output sizes for video, exact for gif', () => {
    expect(outputSize(1080, 1920, 1280, 'mp4')).toEqual({ w: 720, h: 1280 });
    expect(outputSize(1000, 333, 1281, 'mp4').w % 2).toBe(0);
    expect(outputSize(1000, 333, 1281, 'mp4').h % 2).toBe(0);
    expect(outputSize(1000, 333, 481, 'gif')).toEqual({ w: 481, h: 160 });
  });
  it('bitrate scales with pixels and fps; estimate = bitrate x duration', () => {
    const b = defaultBitrate('mp4', 1920, 1080, 30);
    expect(b).toBeGreaterThan(4e6);
    expect(b).toBeLessThan(9e6);
    expect(defaultBitrate('mp4', 1280, 720, 30)).toBeLessThan(b);
    expect(defaultBitrate('webm', 1920, 1080, 30)).toBeLessThan(b);
    const e = estimateVideoBytes({ format: 'mp4', w: 1920, h: 1080, fps: 30, durationMs: 10_000, bitrate: 8e6 });
    expect(e.bytes).toBeGreaterThan(10e6);
    expect(e.bytes).toBeLessThan(10.2e6);
    expect(e.low).toBeLessThan(e.bytes);
  });
  it('gif estimate counts only moving frames when told', () => {
    const full = estimateVideoBytes({ format: 'gif', w: 480, h: 480, fps: 15, durationMs: 10_000, gifBytesPerFrame: 20_000 });
    const part = estimateVideoBytes({ format: 'gif', w: 480, h: 480, fps: 15, durationMs: 10_000, gifBytesPerFrame: 20_000, motionFraction: 0.2 });
    expect(full.bytes).toBeCloseTo(150 * 20_000 + 800, -3);
    expect(part.bytes).toBeLessThan(full.bytes / 3);
    expect(frameCount(5000, 15)).toBe(75);
    expect(frameCount(1000 / 3, 30)).toBe(10);
  });
});
