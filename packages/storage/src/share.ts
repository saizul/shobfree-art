/**
 * Share links without a server (WP14): the whole DesignDoc travels in the URL *fragment*
 * (`/editor/#d=<payload>` to edit a copy, `#v=<payload>` view only). The fragment is never sent to any server.
 *
 * payload = "1" + base64url(deflate-raw(JSON(doc')))  where doc' is the doc with:
 *  - site assets (template photos, `url`) kept as URL references,
 *  - user uploads (blobKey / dataUrl) downscaled and embedded as WebP data URLs while the payload stays under
 *    `maxBytes`; otherwise they are dropped and reported in `dropped` (the UI then offers a project file).
 */
import { migrate, uid, validateDoc, type Asset, type DesignDoc } from '@art/schema';
import { blobToDataUrl, dataUrlToBlob } from './blob';
import { getAsset } from './assets';

export const SHARE_VERSION = '1';
/** Keep links below ~1.5 MB (Chromium accepts 2 MB URLs; other apps truncate much earlier). */
export const SHARE_MAX_BYTES = 1_500_000;
/** Longest image side tried for embedded uploads, in order (then: dropped). */
export const SHARE_IMAGE_STEPS = [1600, 1024, 640];

export interface EncodeShareOptions {
  maxBytes?: number;
  /** Returns the original bytes of an uploaded asset (default: dataUrl, else IndexedDB by blobKey). */
  resolveBlob?: (a: Asset) => Promise<Blob | undefined>;
  /** Downscales an image so its longest side is ≤ max and returns a data URL (default: canvas → WebP 0.82). */
  shrink?: (blob: Blob, max: number, a: Asset) => Promise<{ dataUrl: string; w: number; h: number } | undefined>;
}

export interface EncodedShare {
  payload: string;
  /** Payload length in characters (= bytes, it is ASCII). */
  bytes: number;
  /** Uploaded images that could not be embedded (link still works, those images show as missing). */
  dropped: string[];
  /** Uploaded images embedded in the link. */
  embedded: number;
  /** Image size used for embedded uploads (0 = none needed). */
  imageMax: number;
  tooBig: boolean;
}

/* ---------- base64url ---------- */
export function toBase64Url(bytes: Uint8Array): string {
  let bin = '';
  const CH = 0x8000;
  for (let i = 0; i < bytes.length; i += CH) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + CH) as unknown as number[]);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
export function fromBase64Url(s: string): Uint8Array {
  const b = s.replace(/-/g, '+').replace(/_/g, '/');
  const bin = atob(b + '='.repeat((4 - (b.length % 4)) % 4));
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

/** Largest decompressed share payload (JSON text). Real designs are far below this; it stops "zip bomb" links. */
export const MAX_SHARE_JSON = 20 * 1024 * 1024;

async function pipe(data: Uint8Array, t: CompressionStream | DecompressionStream, max = Infinity): Promise<Uint8Array> {
  const s = new Blob([data as BlobPart]).stream().pipeThrough(t as unknown as ReadableWritablePair<Uint8Array, Uint8Array>);
  const rd = s.getReader();
  const parts: Uint8Array[] = [];
  let n = 0;
  for (;;) {
    const { done, value } = await rd.read();
    if (done) break;
    n += value.length;
    if (n > max) {
      await rd.cancel().catch(() => {});
      throw new Error('share data too large');
    }
    parts.push(value);
  }
  const out = new Uint8Array(n);
  let o = 0;
  for (const p of parts) (out.set(p, o), (o += p.length));
  return out;
}
export const deflate = (d: Uint8Array) => pipe(d, new CompressionStream('deflate-raw'));
export const inflate = (d: Uint8Array, max = MAX_SHARE_JSON) => pipe(d, new DecompressionStream('deflate-raw'), max);

export async function packDoc(doc: DesignDoc): Promise<string> {
  return SHARE_VERSION + toBase64Url(await deflate(new TextEncoder().encode(JSON.stringify(doc))));
}

/* ---------- assets ---------- */
const isUpload = (a: Asset) => !a.url && (!!a.blobKey || !!a.dataUrl);

async function defaultResolve(a: Asset): Promise<Blob | undefined> {
  if (a.dataUrl) return dataUrlToBlob(a.dataUrl);
  if (a.blobKey) return getAsset(a.blobKey).catch(() => undefined);
  return undefined;
}

async function defaultShrink(blob: Blob, max: number, a: Asset): Promise<{ dataUrl: string; w: number; h: number } | undefined> {
  if (blob.type === 'image/svg+xml' || a.mime === 'image/svg+xml') {
    // vector uploads stay vector when they are small
    return blob.size < 200_000 ? { dataUrl: await blobToDataUrl(blob), w: a.w, h: a.h } : undefined;
  }
  if (typeof createImageBitmap !== 'function') return undefined;
  const bmp = await createImageBitmap(blob);
  const k = Math.min(1, max / Math.max(bmp.width, bmp.height));
  const w = Math.max(1, Math.round(bmp.width * k)), h = Math.max(1, Math.round(bmp.height * k));
  let out: Blob;
  if (typeof OffscreenCanvas !== 'undefined') {
    const c = new OffscreenCanvas(w, h);
    c.getContext('2d')!.drawImage(bmp, 0, 0, w, h);
    out = await c.convertToBlob({ type: 'image/webp', quality: 0.82 });
  } else {
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    c.getContext('2d')!.drawImage(bmp, 0, 0, w, h);
    out = await new Promise<Blob>((ok, bad) => c.toBlob((b) => (b ? ok(b) : bad(new Error('toBlob'))), 'image/webp', 0.82));
  }
  bmp.close?.();
  return { dataUrl: await blobToDataUrl(out), w: a.w, h: a.h };
}

/** Doc copy for a link: no blob keys, site assets by URL, uploads replaced by `embed` (or dropped). */
function linkDoc(doc: DesignDoc, embed: Record<string, string>): DesignDoc {
  const assets: Record<string, Asset> = {};
  for (const [id, a] of Object.entries(doc.assets)) {
    const base: Asset = { id: a.id, mime: a.mime, w: a.w, h: a.h, ...(a.name ? { name: a.name } : {}) };
    if (a.url) assets[id] = { ...base, url: a.url };
    else if (embed[id]) assets[id] = { ...base, mime: embed[id]!.slice(5, embed[id]!.indexOf(';')) || a.mime, dataUrl: embed[id] };
    else assets[id] = { ...base, url: '' }; // dropped upload: keeps the doc valid, renders as a missing image
  }
  return { ...doc, assets };
}

/** Encodes a design for a share link (see file comment). */
export async function encodeShare(doc: DesignDoc, o: EncodeShareOptions = {}): Promise<EncodedShare> {
  const max = o.maxBytes ?? SHARE_MAX_BYTES;
  const resolve = o.resolveBlob ?? defaultResolve;
  const shrink = o.shrink ?? defaultShrink;
  const uploads = Object.values(doc.assets).filter(isUpload);
  const plain = await packDoc(linkDoc(doc, {}));
  if (!uploads.length) return { payload: plain, bytes: plain.length, dropped: [], embedded: 0, imageMax: 0, tooBig: plain.length > max };
  const blobs = new Map<string, Blob>();
  for (const a of uploads) {
    const b = await resolve(a).catch(() => undefined);
    if (b) blobs.set(a.id, b);
  }
  for (const step of SHARE_IMAGE_STEPS) {
    const embed: Record<string, string> = {};
    for (const a of uploads) {
      const b = blobs.get(a.id);
      if (!b) continue;
      const r = await shrink(b, step, a).catch(() => undefined);
      if (r) embed[a.id] = r.dataUrl;
    }
    const payload = await packDoc(linkDoc(doc, embed));
    if (payload.length <= max) {
      const embedded = Object.keys(embed).length;
      return { payload, bytes: payload.length, dropped: uploads.filter((a) => !embed[a.id]).map((a) => a.id), embedded, imageMax: step, tooBig: false };
    }
  }
  return { payload: plain, bytes: plain.length, dropped: uploads.map((a) => a.id), embedded: 0, imageMax: 0, tooBig: plain.length > max };
}

/** Decodes a payload into a fresh local copy (new id, timestamps now). Throws Error('invalid share link'). */
export async function decodeShare(payload: string): Promise<DesignDoc> {
  if (!payload || payload[0] !== SHARE_VERSION) throw new Error('invalid share link');
  let raw: unknown;
  try {
    raw = JSON.parse(new TextDecoder().decode(await inflate(fromBase64Url(payload.slice(1)))));
  } catch {
    throw new Error('invalid share link');
  }
  const doc = migrate(raw);
  const errs = validateDoc(doc);
  if (errs.length) throw Object.assign(new Error('invalid share link'), { details: errs });
  const now = Date.now();
  return { ...doc, id: uid(), createdAt: now, updatedAt: now };
}

export type ShareMode = 'edit' | 'view';
/** `#d=` (edit a copy) or `#v=` (view only). */
export function shareHash(payload: string, mode: ShareMode): string {
  return `#${mode === 'view' ? 'v' : 'd'}=${payload}`;
}
export function parseShareHash(hash: string): { mode: ShareMode; payload: string } | null {
  const m = /^#?([dv])=([A-Za-z0-9_-]+)$/.exec(hash);
  return m ? { mode: m[1] === 'v' ? 'view' : 'edit', payload: m[2]! } : null;
}
