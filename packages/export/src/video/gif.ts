/** Animated GIF via gifenc (MIT): per-frame 256-colour palette (rgb565 quantiser), loop forever or once. */
import { GIFEncoder, applyPalette, quantize } from 'gifenc';

export interface GifFrame {
  rgba: Uint8Array | Uint8ClampedArray;
  /** Delay in ms (GIF stores 1/100 s). */
  delay: number;
}

export interface GifWriter {
  add(f: GifFrame): void;
  finish(): Uint8Array;
  /** Bytes written so far. */
  size(): number;
}

/**
 * Streaming GIF writer. Identical consecutive frames are merged (their delays add up), which keeps
 * still parts of a design tiny.
 */
export function gifWriter(w: number, h: number, o: { loop?: boolean; colors?: number; transparent?: boolean } = {}): GifWriter {
  const enc = GIFEncoder();
  let pending: GifFrame | null = null;
  let first = true;
  // GIF delays are 1/100 s: place frame edges on the exact timeline so rounding never drifts
  let tIdeal = 0, tWritten = 0;
  const flush = () => {
    if (!pending) return;
    const tr = !!o.transparent;
    // Transparent stickers: 1-bit alpha palette, fully transparent pixels mapped to one palette entry.
    const palette = tr
      ? quantize(pending.rgba, (o.colors ?? 256) - 1, { format: 'rgba4444', oneBitAlpha: 128 })
      : quantize(pending.rgba, o.colors ?? 256, { format: 'rgb565' });
    let ti = -1;
    if (tr) { ti = palette.findIndex((c) => c[3] === 0); if (ti < 0) { palette.push([0, 0, 0, 0]); ti = palette.length - 1; } }
    const index = applyPalette(pending.rgba, palette, tr ? 'rgba4444' : 'rgb565');
    tIdeal += pending.delay;
    const cs = Math.max(2, Math.round(tIdeal / 10) - tWritten);
    tWritten += cs;
    enc.writeFrame(index, w, h, { palette, delay: cs * 10, ...(tr ? { transparent: true, transparentIndex: ti, dispose: 2 } : {}), ...(first ? { repeat: o.loop === false ? -1 : 0 } : {}) });
    first = false;
    pending = null;
  };
  const same = (a: GifFrame['rgba'], b: GifFrame['rgba']) => {
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; i += 4) if (a[i] !== b[i] || a[i + 1] !== b[i + 1] || a[i + 2] !== b[i + 2] || a[i + 3] !== b[i + 3]) return false;
    return true;
  };
  return {
    add(f) {
      if (pending && same(pending.rgba, f.rgba)) { pending.delay += f.delay; return; }
      flush();
      pending = { rgba: f.rgba.slice(), delay: f.delay };
    },
    finish() {
      flush();
      enc.finish();
      return enc.bytes();
    },
    size: () => enc.bytesView().length,
  };
}

export { inspectGif } from './inspect';
