import { describe, expect, it } from 'vitest';
import { gzipSync, zipSync } from 'fflate';
import { gunzipCapped, unzipCapped } from '../src/unzip';
import { importPptx } from '../src/pptx';

describe('decompression limits (security)', () => {
  it('svgz bomb: gunzip stops at the limit', () => {
    const gz = gzipSync(new Uint8Array(3_000_000));
    expect(() => gunzipCapped(gz, 1_000_000)).toThrow(/50 MB|too/i);
    expect(gunzipCapped(gz).length).toBe(3_000_000);
  });
  it('pptx zip bomb: oversized entries are refused before inflating', () => {
    const zip = zipSync({ 'ppt/presentation.xml': new Uint8Array(10), 'ppt/media/big.bin': new Uint8Array(201 * 1024 * 1024) }, { level: 1 });
    expect(zip.length).toBeLessThan(2_000_000);
    expect(() => unzipCapped(zip)).toThrow();
    return expect(importPptx(zip)).rejects.toMatchObject({ code: 'too-big' });
  }, 60_000);
  it('too many entries are refused', () => {
    const files: Record<string, Uint8Array> = {};
    for (let i = 0; i < 10_050; i++) files[`f${i}.xml`] = new Uint8Array(1);
    expect(() => unzipCapped(zipSync(files))).toThrow();
  });
});
