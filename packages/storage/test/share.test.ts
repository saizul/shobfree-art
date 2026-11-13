import { describe, expect, it } from 'vitest';
import { clone, uid, validateDoc, walk, type DesignDoc, type Obj } from '@art/schema';
import sample from '@art/schema/samples/sample-doc.json';
import { decodeShare, deflate, encodeShare, fromBase64Url, inflate, parseShareHash, shareHash, toBase64Url } from '../src/share';
import { gunzip } from '../src/blob';

/** 10-page design built from the schema sample (fresh ids on every page/object). */
function tenPages(): DesignDoc {
  const d = clone(sample as unknown as DesignDoc);
  const base = d.pages[0]!;
  const reid = (o: Obj): Obj => ({ ...o, id: uid(), ...(o.type === 'group' ? { children: o.children.map(reid) } : {}) } as Obj);
  d.pages = Array.from({ length: 10 }, (_, i) => ({ ...clone(base), id: 'p' + i, objects: base.objects.map(reid) }));
  return d;
}

describe('share link codec', () => {
  it('base64url round-trips arbitrary bytes', () => {
    const b = new Uint8Array(70_000).map((_, i) => (i * 7919) % 256);
    expect(fromBase64Url(toBase64Url(b))).toEqual(b);
    expect(toBase64Url(b)).toMatch(/^[A-Za-z0-9_-]+$/);
  });

  it('round-trips a 10-page design (same content, new id) and stays small', async () => {
    const d = tenPages();
    expect(validateDoc(d)).toEqual([]);
    const enc = await encodeShare(d);
    expect(enc.tooBig).toBe(false);
    expect(enc.payload).toMatch(/^1[A-Za-z0-9_-]+$/);
    const back = await decodeShare(enc.payload);
    expect(back.id).not.toBe(d.id);
    expect(back.pages).toEqual(d.pages);
    expect(back.size).toEqual(d.size);
    expect(back.name).toBe(d.name);
    const objs = d.pages.reduce((n, p) => n + [...walk(p.objects)].length, 0);
    // deflate makes repeated pages cheap: far below the 1.5 MB limit
    expect(enc.bytes).toBeLessThan(JSON.stringify(d).length / 3);
    console.info(`10 pages, ${objs} objects: JSON ${JSON.stringify(d).length} B -> link payload ${enc.bytes} chars`);
  });

  it('keeps site assets as URLs and embeds uploads (downscaled), dropping them when too big', async () => {
    const d = tenPages();
    d.assets = {
      site: { id: 'site', mime: 'image/webp', w: 800, h: 600, url: '/templates/assets/x.webp' },
      up: { id: 'up', mime: 'image/jpeg', w: 4000, h: 3000, blobKey: 'sha256-abc' },
    };
    const calls: number[] = [];
    const shrink = async (_b: Blob, max: number) => { calls.push(max); return { dataUrl: 'data:image/webp;base64,' + 'A'.repeat(max * 100), w: 1, h: 1 }; };
    const resolveBlob = async () => new Blob(['x'], { type: 'image/jpeg' });
    const ok = await encodeShare(d, { shrink, resolveBlob, maxBytes: 1_500_000 });
    expect(ok.embedded).toBe(1);
    expect(ok.imageMax).toBe(1600);
    const back = await decodeShare(ok.payload);
    expect(back.assets.site).toEqual({ id: 'site', mime: 'image/webp', w: 800, h: 600, url: '/templates/assets/x.webp' });
    expect(back.assets.up!.dataUrl).toMatch(/^data:image\/webp;base64,/);
    expect(back.assets.up!.blobKey).toBeUndefined();
    // tiny limit: tries every size, then drops the upload (doc still valid)
    calls.length = 0;
    const small = await encodeShare(d, { shrink: async (_b, max) => ({ dataUrl: 'data:image/webp;base64,' + toBase64Url(crypto.getRandomValues(new Uint8Array(max * 40))), w: 1, h: 1 }), resolveBlob, maxBytes: 20_000 });
    expect(small.dropped).toEqual(['up']);
    expect(small.embedded).toBe(0);
    const b2 = await decodeShare(small.payload);
    expect(b2.assets.up!.dataUrl).toBeUndefined();
    expect(validateDoc(b2)).toEqual([]);
  });

  it('parses hashes and rejects garbage', async () => {
    expect(parseShareHash(shareHash('1abc', 'edit'))).toEqual({ mode: 'edit', payload: '1abc' });
    expect(parseShareHash('#v=1xyz')).toEqual({ mode: 'view', payload: '1xyz' });
    expect(parseShareHash('#d=bad payload')).toBeNull();
    expect(parseShareHash('')).toBeNull();
    await expect(decodeShare('1notdeflate')).rejects.toThrow('invalid share link');
    await expect(decodeShare('2abc')).rejects.toThrow('invalid share link');
  });
});

describe('decompression limits (security)', () => {
  it('a share link that inflates past the limit is rejected, not allocated', async () => {
    const big = new Uint8Array(30 * 1024 * 1024).fill(32); // 30 MB of spaces deflates to ~30 KB
    const packed = await deflate(big);
    expect(packed.length).toBeLessThan(100_000);
    await expect(inflate(packed)).rejects.toThrow(/too large/);
    await expect(decodeShare('1' + toBase64Url(packed))).rejects.toThrow('invalid share link');
    expect((await inflate(packed, 40 * 1024 * 1024)).length).toBe(big.length);
  });
  it('gunzip stops at its limit', async () => {
    const gz = new Blob([await new Response(new Blob([new Uint8Array(2_000_000)]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer()]);
    await expect(gunzip(gz, 1_000_000)).rejects.toThrow(/too large/);
    expect((await gunzip(gz)).size).toBe(2_000_000);
  });
});
