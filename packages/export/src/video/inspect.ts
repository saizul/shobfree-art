/** Minimal GIF reader for tests/QA: frame count, size, loop flag and total delay (ms). */
export function inspectGif(b: Uint8Array) {
  const sig = String.fromCharCode(...b.slice(0, 6));
  if (sig !== 'GIF89a' && sig !== 'GIF87a') throw new Error('not a GIF');
  const w = b[6]! | (b[7]! << 8), h = b[8]! | (b[9]! << 8);
  let p = 13;
  if (b[10]! & 0x80) p += 3 * (1 << ((b[10]! & 7) + 1));
  let frames = 0, delay = 0, loop: number | null = null;
  const skipSub = () => { while (b[p]) p += b[p]! + 1; p++; };
  while (p < b.length) {
    const t = b[p++];
    if (t === 0x3b) break;
    if (t === 0x21) {
      const label = b[p++];
      if (label === 0xf9) { delay += (b[p + 2]! | (b[p + 3]! << 8)) * 10; }
      if (label === 0xff && String.fromCharCode(...b.slice(p + 1, p + 12)) === 'NETSCAPE2.0') loop = b[p + 14]! | (b[p + 15]! << 8);
      skipSub();
    } else if (t === 0x2c) {
      frames++;
      const flags = b[p + 8]!;
      p += 9;
      if (flags & 0x80) p += 3 * (1 << ((flags & 7) + 1));
      p++; // LZW min code size
      skipSub();
    } else throw new Error(`bad block 0x${t?.toString(16)} at ${p - 1}`);
  }
  return { w, h, frames, delay, loop };
}
