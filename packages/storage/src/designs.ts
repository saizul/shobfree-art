import { uid, type DesignDoc, type DesignRecord } from '@art/schema';
import { guard, type DB, type DesignSummary } from './db';
import { gc, internAssets, putAsset } from './assets';
import { StorageError } from './errors';

/** A version is written at most this often by plain saves (explicit snapshots always write). */
export const VERSION_INTERVAL_MS = 60_000;
/** Versions kept per design. */
export const MAX_VERSIONS = 20;
/** Trashed designs are purged after this long. */
export const TRASH_TTL_MS = 30 * 24 * 60 * 60 * 1000;

export type StoredDesign = DesignRecord & { bytes: number; trashedAt?: number };

export interface VersionSummary {
  designId: string;
  ts: number;
  name: string;
  pages: number;
  size: { w: number; h: number };
}

export interface SaveOptions {
  /** Always write a version (e.g. "Save version" button, before restore, on import). */
  snapshot?: boolean;
}

const vRange = (id: string) => IDBKeyRange.bound([id, -Infinity], [id, Infinity]);

/**
 * Upserts a design. Stores a copy: `dataUrl` assets are moved into the asset store, `updatedAt`
 * is set to now. Writes a version at most once per 60 s (or when `snapshot`), keeps the last 20.
 * Returns the stored summary. Throws StorageError('quota') when the browser is full.
 */
export async function saveDesign(doc: DesignDoc, thumb?: Blob, opts: SaveOptions = {}): Promise<DesignSummary> {
  if (!doc || typeof doc.id !== 'string' || !doc.id) throw new StorageError('invalid', 'doc.id missing');
  const interned = await internAssets(doc);
  const thumbKey = thumb ? (await putAsset(thumb)).key : undefined;
  return guard(async (db) => {
    const now = Date.now();
    const tx = db.transaction(['designs', 'docs', 'versions'], 'readwrite');
    tx.done.catch(() => {}); // avoid unhandled AbortError (WebKit); callers still await tx.done
    const designs = tx.objectStore('designs');
    const prev = await designs.get(doc.id);
    const stored: DesignDoc = { ...interned, updatedAt: now };
    const bytes = JSON.stringify(stored).length;
    const summary: DesignSummary = {
      id: doc.id,
      name: doc.name,
      createdAt: prev?.createdAt ?? doc.createdAt ?? now,
      updatedAt: now,
      size: { w: doc.size.w, h: doc.size.h },
      pages: doc.pages.length,
      thumbKey: thumbKey ?? prev?.thumbKey,
      bytes,
    };
    if (prev?.trashedAt) summary.trashedAt = prev.trashedAt;
    await designs.put(summary);
    await tx.objectStore('docs').put({ id: doc.id, doc: stored });
    const versions = tx.objectStore('versions');
    const last = await versions.openKeyCursor(vRange(doc.id), 'prev');
    const lastTs = last ? (last.primaryKey[1] as number) : undefined;
    if (opts.snapshot || lastTs === undefined || now - lastTs >= VERSION_INTERVAL_MS) {
      const ts = lastTs !== undefined && lastTs >= now ? lastTs + 1 : now;
      await versions.put({ designId: doc.id, ts, doc: stored });
      const keys = await versions.getAllKeys(vRange(doc.id));
      for (const k of keys.slice(0, Math.max(0, keys.length - MAX_VERSIONS))) await versions.delete(k);
    }
    await tx.done;
    return summary;
  });
}

/** Full design (summary + doc), or undefined. Trashed designs are returned too (see `trashedAt`). */
export async function getDesign(id: string): Promise<StoredDesign | undefined> {
  return guard(async (db) => {
    const tx = db.transaction(['designs', 'docs']);
    tx.done.catch(() => {}); // avoid unhandled AbortError (WebKit); callers still await tx.done
    const s = await tx.objectStore('designs').get(id);
    const d = await tx.objectStore('docs').get(id);
    await tx.done;
    return s && d ? { ...s, doc: d.doc } : undefined;
  });
}

export interface ListOptions {
  limit?: number;
  offset?: number;
  /** true = list only trashed designs; false (default) = only live ones. */
  trash?: boolean;
}

let purged = false;

/** Designs without their documents, newest `updatedAt` first. Purges expired trash once per session. */
export async function listDesigns(o: ListOptions = {}): Promise<DesignSummary[]> {
  if (!purged) {
    purged = true;
    await purgeExpiredTrash().catch(() => 0);
  }
  const limit = o.limit ?? 50;
  let skip = o.offset ?? 0;
  const wantTrash = !!o.trash;
  return guard(async (db) => {
    const out: DesignSummary[] = [];
    let cur = await db.transaction('designs').store.index('updatedAt').openCursor(null, 'prev');
    while (cur && out.length < limit) {
      if (!!cur.value.trashedAt === wantTrash) {
        if (skip > 0) skip--;
        else out.push(cur.value);
      }
      cur = await cur.continue();
    }
    return out;
  });
}

/** Number of live (or trashed) designs. */
export async function countDesigns(o: { trash?: boolean } = {}): Promise<number> {
  return guard(async (db) => (await db.getAll('designs')).filter((d) => !!d.trashedAt === !!o.trash).length);
}

async function patchSummary(db: DB, id: string, fn: (s: DesignSummary) => void): Promise<DesignSummary> {
  const tx = db.transaction('designs', 'readwrite');
  tx.done.catch(() => {}); // avoid unhandled AbortError (WebKit); callers still await tx.done
  const s = await tx.store.get(id);
  if (!s) throw new StorageError('not-found', id);
  fn(s);
  await tx.store.put(s);
  await tx.done;
  return s;
}

/**
 * Moves a design to the trash (kept 30 days, restorable with `restoreDesign`).
 * `{ permanent: true }` deletes it and its versions now (then runs `gc()`).
 */
export async function deleteDesign(id: string, o: { permanent?: boolean } = {}): Promise<void> {
  if (o.permanent) {
    await guard((db) => hardDelete(db, [id]));
    await gc();
    return;
  }
  await guard((db) => patchSummary(db, id, (s) => void (s.trashedAt = Date.now())));
}

/** Takes a design out of the trash. */
export async function restoreDesign(id: string): Promise<DesignSummary> {
  return guard((db) => patchSummary(db, id, (s) => void delete s.trashedAt));
}

async function hardDelete(db: DB, ids: string[]): Promise<void> {
  const tx = db.transaction(['designs', 'docs', 'versions'], 'readwrite');
  tx.done.catch(() => {}); // avoid unhandled AbortError (WebKit); callers still await tx.done
  for (const id of ids) {
    await tx.objectStore('designs').delete(id);
    await tx.objectStore('docs').delete(id);
    await tx.objectStore('versions').delete(vRange(id));
  }
  await tx.done;
}

/**
 * Permanently deletes trashed designs (all of them, or only those trashed more than
 * `olderThanMs` ago), their versions, and then unreferenced assets. Returns how many were deleted.
 */
export async function emptyTrash(o: { olderThanMs?: number } = {}): Promise<number> {
  const n = await guard(async (db) => {
    const cutoff = Date.now() - (o.olderThanMs ?? 0);
    const ids = (await db.getAll('designs')).filter((d) => d.trashedAt && d.trashedAt <= cutoff).map((d) => d.id);
    if (ids.length) await hardDelete(db, ids);
    return ids.length;
  });
  if (n) await gc();
  return n;
}

/** Deletes designs that have been in the trash for more than 30 days. */
export const purgeExpiredTrash = () => emptyTrash({ olderThanMs: TRASH_TTL_MS });

/** Copies a design (new id, name "<name> (copy)" unless given, no versions). Returns the new summary. */
export async function duplicateDesign(id: string, name?: string): Promise<DesignSummary> {
  const src = await getDesign(id);
  if (!src) throw new StorageError('not-found', id);
  const now = Date.now();
  const doc: DesignDoc = { ...structuredClone(src.doc), id: uid(), name: name ?? `${src.doc.name} (copy)`, createdAt: now };
  const s = await saveDesign(doc);
  if (src.thumbKey) return guard((db) => patchSummary(db, s.id, (x) => void (x.thumbKey = src.thumbKey)));
  return s;
}

/** Renames a design (summary and document). */
export async function renameDesign(id: string, name: string): Promise<DesignSummary> {
  return guard(async (db) => {
    const tx = db.transaction(['designs', 'docs'], 'readwrite');
    tx.done.catch(() => {}); // avoid unhandled AbortError (WebKit); callers still await tx.done
    const s = await tx.objectStore('designs').get(id);
    const d = await tx.objectStore('docs').get(id);
    if (!s || !d) throw new StorageError('not-found', id);
    const now = Date.now();
    s.name = name;
    s.updatedAt = now;
    d.doc = { ...d.doc, name, updatedAt: now };
    await tx.objectStore('designs').put(s);
    await tx.objectStore('docs').put(d);
    await tx.done;
    return s;
  });
}

/** Versions of a design, newest first (documents not included; use `getVersion`). */
export async function listVersions(id: string): Promise<VersionSummary[]> {
  return guard(async (db) => {
    const all = await db.getAll('versions', vRange(id));
    return all
      .reverse()
      .map((v) => ({ designId: v.designId, ts: v.ts, name: v.doc.name, pages: v.doc.pages.length, size: { w: v.doc.size.w, h: v.doc.size.h } }));
  });
}

export async function getVersion(id: string, ts: number): Promise<DesignDoc | undefined> {
  return guard(async (db) => (await db.get('versions', [id, ts]))?.doc);
}

/**
 * Makes version `ts` the current document. The current state is snapshotted first, so a restore
 * can itself be undone from the version list. Returns the restored document (load it in the engine).
 */
export async function restoreVersion(id: string, ts: number): Promise<DesignDoc> {
  const [cur, v] = await Promise.all([getDesign(id), getVersion(id, ts)]);
  if (!cur || !v) throw new StorageError('not-found', `${id}@${ts}`);
  await saveDesign(cur.doc, undefined, { snapshot: true });
  await saveDesign({ ...v, id }, undefined, { snapshot: true });
  return (await getDesign(id))!.doc;
}
