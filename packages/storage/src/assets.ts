import type { DesignDoc } from '@art/schema';
import { guard } from './db';
import { dataUrlToBlob, sha256Hex } from './blob';

export interface AssetInfo {
  key: string;
  size: number;
  type: string;
}

/** Assets newer than this are never garbage-collected (they may belong to a doc not saved yet). */
export const GC_GRACE_MS = 10 * 60 * 1000;

/** Stores a blob content-addressed (SHA-256). Same bytes + type -> same key, stored once. */
export async function putAsset(blob: Blob): Promise<AssetInfo> {
  const buf = await blob.arrayBuffer(); // hash outside the transaction (awaits would auto-commit it)
  const key = `sha256-${await sha256Hex(buf)}`;
  const type = blob.type || 'application/octet-stream';
  await guard(async (db) => {
    const tx = db.transaction('assets', 'readwrite');
    tx.done.catch(() => {}); // avoid unhandled AbortError (WebKit); callers still await tx.done
    const row = await tx.store.get(key);
    // On a dedupe hit refresh createdAt so a concurrent gc() keeps it (grace period).
    if (row) await tx.store.put({ ...row, createdAt: Date.now() });
    // WP19: bytes, not a Blob — Safari private windows (and Playwright WebKit) reject Blobs in IndexedDB
    else await tx.store.put({ key, buf, type, size: buf.byteLength, createdAt: Date.now() });
    await tx.done;
  });
  return { key, size: buf.byteLength, type };
}

export async function getAsset(key: string): Promise<Blob | undefined> {
  return guard(async (db) => {
    const row = await db.get('assets', key);
    if (!row) return undefined;
    return row.blob ?? (row.buf ? new Blob([row.buf], { type: row.type }) : undefined);
  });
}

export async function hasAsset(key: string): Promise<boolean> {
  return guard(async (db) => (await db.getKey('assets', key)) !== undefined);
}

/** All blob keys a document references. */
export function assetKeysOf(doc: DesignDoc): string[] {
  const s = new Set<string>();
  for (const a of Object.values(doc.assets ?? {})) if (a?.blobKey) s.add(a.blobKey);
  return [...s];
}

/**
 * Returns a copy of `doc` where every asset that only has a `dataUrl` is moved into the asset
 * store (`blobKey` set, `dataUrl` removed). Assets with a `url` (templates) are left alone.
 */
export async function internAssets(doc: DesignDoc): Promise<DesignDoc> {
  const entries = Object.entries(doc.assets ?? {});
  if (!entries.some(([, a]) => a.dataUrl)) return doc;
  const assets: DesignDoc['assets'] = {};
  for (const [id, a] of entries) {
    if (a.dataUrl) {
      const { key } = await putAsset(dataUrlToBlob(a.dataUrl));
      const { dataUrl: _drop, ...rest } = a;
      assets[id] = { ...rest, blobKey: key };
    } else assets[id] = a;
  }
  return { ...doc, assets };
}

export interface GcResult {
  removed: number;
  bytes: number;
  kept: number;
}

/**
 * Deletes assets no design (incl. trashed ones), document or version references.
 * Runs in a single transaction so it cannot race a save. `graceMs` protects fresh uploads.
 */
export async function gc(opts: { graceMs?: number } = {}): Promise<GcResult> {
  const grace = opts.graceMs ?? GC_GRACE_MS;
  return guard(async (db) => {
    const tx = db.transaction(['designs', 'docs', 'versions', 'assets'], 'readwrite');
    tx.done.catch(() => {}); // avoid unhandled AbortError (WebKit); callers still await tx.done
    const used = new Set<string>();
    for (const d of await tx.objectStore('designs').getAll()) if (d.thumbKey) used.add(d.thumbKey);
    for (const r of await tx.objectStore('docs').getAll()) for (const k of assetKeysOf(r.doc)) used.add(k);
    for (const v of await tx.objectStore('versions').getAll()) for (const k of assetKeysOf(v.doc)) used.add(k);
    const cutoff = Date.now() - grace;
    let removed = 0;
    let bytes = 0;
    let kept = 0;
    let cur = await tx.objectStore('assets').openCursor();
    while (cur) {
      const a = cur.value;
      if (!used.has(a.key) && a.createdAt <= cutoff) {
        removed++;
        bytes += a.size;
        await cur.delete();
      } else kept++;
      cur = await cur.continue();
    }
    await tx.done;
    return { removed, bytes, kept };
  });
}
