import { describe, expect, it } from 'vitest';
import { budget, cacheName, clipPlan, clipSize, isOldCacheEntry, shard } from '../scripts/clip-plan';

describe('clipPlan (WP22 hover clips)', () => {
  it('squeezes the entrance window into ~2.6 s and ends on the poster frame', () => {
    const p = clipPlan(6000, 3000);
    expect(p.srcStart).toBe(0);
    expect(p.srcEnd).toBe(3000);
    expect(p.speed).toBeCloseTo(3000 / 2600, 5);
    expect(p.times[0]).toBe(0);
    expect(p.times.at(-1)).toBe(3000);
    expect(p.times).toHaveLength(Math.round(2.6 * 12) + 1);
    // delays sum to moving part + hold, all integers >= 1, hold on the last frame
    expect(p.totalMs).toBe(2600 + 600);
    expect(p.delays.every((d) => Number.isInteger(d) && d >= 1)).toBe(true);
    expect(p.delays.at(-1)).toBeGreaterThanOrEqual(600);
  });

  it('never plays in slow motion: short windows run at real speed', () => {
    const p = clipPlan(5000, 1500);
    expect(p.speed).toBe(1);
    expect(p.totalMs).toBe(1500 + 600);
    expect(p.times.at(-1)).toBe(1500);
  });

  it('caps the speed-up; long windows start later but still end at the poster', () => {
    const p = clipPlan(30_000, 20_000, { maxSpeed: 4 });
    expect(p.speed).toBeCloseTo(4, 5);
    expect(p.srcEnd).toBe(20_000);
    expect(p.srcStart).toBe(20_000 - 4 * 2600);
  });

  it('falls back to the first seconds when the poster comes very early', () => {
    const p = clipPlan(5000, 0);
    expect(p.srcEnd).toBe(2600);
    const q = clipPlan(800, 0);
    expect(q.srcEnd).toBe(800);
  });

  it('times are monotonic and the frame count follows fps', () => {
    const p = clipPlan(8000, 4000, { fps: 15 });
    for (let i = 1; i < p.times.length; i++) expect(p.times[i]!).toBeGreaterThanOrEqual(p.times[i - 1]!);
    expect(p.times).toHaveLength(Math.round(2.6 * 15) + 1);
  });
});

describe('clip helpers', () => {
  it('clipSize: long side 320, even dimensions', () => {
    expect(clipSize(1080, 1920)).toMatchObject({ w: 180, h: 320 });
    expect(clipSize(1920, 1080)).toMatchObject({ w: 320, h: 180 });
    const s = clipSize(1000, 333);
    expect(s.w % 2 + s.h % 2).toBe(0);
  });

  it('cache names and old-entry detection', () => {
    const n = cacheName('rl5a-x', 'abcdef0123456789ffff', 'webp');
    expect(n).toBe('rl5a-x-abcdef0123456789.webp');
    expect(isOldCacheEntry(n, 'rl5a-x', 'webp')).toBe(true);
    expect(isOldCacheEntry('rl5a-x-long-abcdef0123456789.webp', 'rl5a-x', 'webp')).toBe(false);
    expect(isOldCacheEntry('measure-rl5a-x.webp', 'rl5a-x', 'webp')).toBe(false);
  });

  it('shard: round robin, no empty shards', () => {
    expect(shard([1, 2, 3, 4, 5], 2)).toEqual([[1, 3, 5], [2, 4]]);
    expect(shard([1], 6)).toEqual([[1]]);
  });

  it('budget: avg / max / over cap', () => {
    const b = budget({ a: 50_000, b: 100_000, c: 160_000 });
    expect(b.avg).toBeCloseTo(103_333.3, 0);
    expect(b.max).toBe(160_000);
    expect(b.over).toEqual(['c']);
  });
});
