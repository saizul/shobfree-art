import { openDB, type DBSchema, type IDBPDatabase } from 'idb';
import type { DesignDoc, DesignRecord, VersionRecord } from '@art/schema';
import { StorageError, toStorageError } from './errors';

export const DB_NAME = 'shobfree-art';
export const DB_VERSION = 1;

/** A design without its document (what the dashboard lists). */
export interface DesignSummary extends Omit<DesignRecord, 'doc'> {
  /** Approximate size of the stored document JSON in bytes (assets excluded). */
  bytes: number;
  /** Set when the design is in the trash (epoch ms). Purged after 30 days. */
  trashedAt?: number;
}

export interface AssetRow {
  key: string; // 'sha256-<hex>'
  /** Older rows: the Blob itself. New rows store `buf` (WebKit private/ephemeral sessions cannot put Blobs in IndexedDB). */
  blob?: Blob;
  buf?: ArrayBuffer;
  type: string;
  size: number;
  createdAt: number;
}

export interface ArtDB extends DBSchema {
  /** Summaries (listing never loads documents). */
  designs: { key: string; value: DesignSummary; indexes: { updatedAt: number } };
  /** Full documents, keyed by design id. */
  docs: { key: string; value: { id: string; doc: DesignDoc } };
  versions: { key: [string, number]; value: VersionRecord };
  assets: { key: string; value: AssetRow };
  prefs: { key: string; value: unknown };
  recent: { key: string; value: string[] };
}

export type DB = IDBPDatabase<ArtDB>;

let dbp: Promise<DB> | null = null;

/** Opens (once) the `shobfree-art` v1 database. Rejects with StorageError('unavailable'|'blocked'). */
export function openStore(): Promise<DB> {
  if (dbp) return dbp;
  if (typeof indexedDB === 'undefined') return Promise.reject(new StorageError('unavailable', 'indexedDB missing'));
  const p = openDB<ArtDB>(DB_NAME, DB_VERSION, {
    upgrade(db) {
      const d = db.createObjectStore('designs', { keyPath: 'id' });
      d.createIndex('updatedAt', 'updatedAt');
      db.createObjectStore('docs', { keyPath: 'id' });
      db.createObjectStore('versions', { keyPath: ['designId', 'ts'] });
      db.createObjectStore('assets', { keyPath: 'key' });
      db.createObjectStore('prefs');
      db.createObjectStore('recent');
    },
    blocked() {
      /* an older connection in another tab; it closes itself on versionchange */
    },
    blocking() {
      // A newer version wants to open in another tab: let it.
      void p.then((db) => db.close());
      dbp = null;
    },
    terminated() {
      dbp = null;
    },
  }).catch((e) => {
    dbp = null;
    const err = toStorageError(e);
    throw err.code === 'unknown' ? new StorageError('unavailable', err.message, [], { cause: e }) : err;
  });
  dbp = p;
  return p;
}

/** Closes the shared connection (tests, or before deleting the database). */
export async function closeStore(): Promise<void> {
  const p = dbp;
  dbp = null;
  if (p) (await p.catch(() => null))?.close();
}

/** Runs fn and converts failures (quota etc.) into StorageError. */
export async function guard<T>(fn: (db: DB) => Promise<T>): Promise<T> {
  const db = await openStore();
  try {
    return await fn(db);
  } catch (e) {
    throw toStorageError(e);
  }
}
