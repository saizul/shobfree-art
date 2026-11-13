// Decompression with hard limits so a small crafted .pptx / .svgz ("zip bomb") cannot exhaust memory.
import { Gunzip, unzipSync } from 'fflate';
import { ImportError } from './types';

/** Total unpacked bytes allowed for one imported file. */
export const MAX_UNPACKED = 400 * 1024 * 1024;
/** Largest single entry inside a .pptx. */
export const MAX_ENTRY = 200 * 1024 * 1024;
/** Most entries a .pptx may contain. */
export const MAX_ENTRIES = 10_000;

/** unzipSync that refuses archives whose declared sizes or entry count exceed the limits. */
export function unzipCapped(bytes: Uint8Array): Record<string, Uint8Array> {
  let total = 0;
  let count = 0;
  let over = false;
  const files = unzipSync(bytes, {
    filter: (f) => {
      count++;
      total += f.originalSize;
      if (count > MAX_ENTRIES || f.originalSize > MAX_ENTRY || total > MAX_UNPACKED) over = true;
      return !over;
    },
  });
  if (over) throw new ImportError('too-big', 'archive unpacks too large');
  // declared sizes can lie: check what was actually produced as well
  let real = 0;
  for (const k in files) real += files[k]!.length;
  if (real > MAX_UNPACKED) throw new ImportError('too-big', 'archive unpacks too large');
  return files;
}

/** gunzip that stops as soon as the output passes `max` bytes. */
export function gunzipCapped(bytes: Uint8Array, max = MAX_UNPACKED): Uint8Array<ArrayBuffer> {
  const parts: Uint8Array[] = [];
  let n = 0;
  const g = new Gunzip((chunk) => {
    n += chunk.length;
    if (n > max) throw new ImportError('too-big', 'file unpacks too large');
    parts.push(chunk);
  });
  g.push(bytes, true);
  const out = new Uint8Array(n);
  let o = 0;
  for (const p of parts) (out.set(p, o), (o += p.length));
  return out;
}
