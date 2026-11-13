import { describe, expect, it } from 'vitest';
import { gifWriter } from '../src/video/gif';

/** Graphic Control Extensions in the file: [packed byte, transparent index] for each frame. */
function gces(b: Uint8Array) {
  const out: [number, number][] = [];
  for (let i = 0; i + 7 < b.length; i++) if (b[i] === 0x21 && b[i + 1] === 0xf9 && b[i + 2] === 0x04) out.push([b[i + 3]!, b[i + 6]!]);
  return out;
}

describe('GIF transparency', () => {
  const frame = (alpha: number) => {
    const rgba = new Uint8ClampedArray(8 * 8 * 4);
    for (let p = 0; p < 64; p++) { rgba.set([200, 30, 60, p < 32 ? 255 : alpha], p * 4); }
    return rgba;
  };
  it('transparent option marks a transparent index and disposes frames', () => {
    const g = gifWriter(8, 8, { transparent: true });
    g.add({ rgba: frame(0), delay: 100 });
    g.add({ rgba: frame(255), delay: 100 });
    const ext = gces(g.finish());
    expect(ext.length).toBe(2);
    for (const [packed] of ext) {
      expect(packed & 1).toBe(1); // transparent colour flag
      expect((packed >> 2) & 7).toBe(2); // dispose: restore to background
    }
  });
  it('default stays opaque', () => {
    const g = gifWriter(8, 8);
    g.add({ rgba: frame(0), delay: 100 });
    for (const [packed] of gces(g.finish())) expect(packed & 1).toBe(0);
  });
});
