import type { DesignDoc } from '@art/schema';
import { saveDesign } from './designs';
import { requestPersist } from './persist';
import { toStorageError, type StorageError } from './errors';

export type SaveStatus = 'idle' | 'pending' | 'saving' | 'saved' | 'error';

export interface AutosaverOptions {
  /** Quiet time after the last change before writing. Default 800. */
  debounceMs?: number;
  /** getThumb is called at most this often (thumbnails are costly). Final flushes always refresh it. Default 5000. */
  thumbIntervalMs?: number;
  /** Status callback for the "Saving… / Saved / Not saved" indicator. */
  onStatus?: (status: SaveStatus, error?: StorageError) => void;
  /** Call navigator.storage.persist() once after the first successful save. Default true. */
  persistAfterFirstSave?: boolean;
  /** Flush on visibilitychange(hidden) / pagehide. Default true. */
  flushOnHide?: boolean;
}

export interface Autosaver {
  /** Call after every document change. */
  notifyChange(): void;
  /**
   * Writes pending changes now; resolves when nothing is pending (rejects with StorageError on failure).
   * Refreshes the thumbnail unless `{ thumb: false }` (used on page hide, where time is short).
   */
  flush(o?: { thumb?: boolean }): Promise<void>;
  /** Removes listeners and timers (does not flush; call flush() first if needed). */
  dispose(): void;
  readonly status: SaveStatus;
  readonly lastSavedAt: number | undefined;
}

/**
 * Debounced autosave. Never more than one write in flight: changes made during a write are
 * coalesced into one follow-up write.
 */
export function createAutosaver(
  getDoc: () => DesignDoc | null | undefined,
  getThumb?: () => Blob | undefined | null | Promise<Blob | undefined | null>,
  o: AutosaverOptions = {},
): Autosaver {
  const debounceMs = o.debounceMs ?? 800;
  const thumbEvery = o.thumbIntervalMs ?? 5000;
  let status: SaveStatus = 'idle';
  let dirty = false;
  let timer: ReturnType<typeof setTimeout> | undefined;
  let inflight: Promise<void> | null = null;
  let lastThumbAt = 0;
  let lastSavedAt: number | undefined;
  let persisted = !(o.persistAfterFirstSave ?? true);
  let disposed = false;

  const set = (s: SaveStatus, e?: StorageError) => {
    status = s;
    o.onStatus?.(s, e);
  };

  async function writeOnce(forceThumb: boolean): Promise<void> {
    dirty = false;
    const doc = getDoc();
    if (!doc) return;
    set('saving');
    try {
      let thumb: Blob | undefined;
      if (getThumb && (forceThumb || Date.now() - lastThumbAt >= thumbEvery)) {
        thumb = (await getThumb()) ?? undefined;
        if (thumb) lastThumbAt = Date.now();
      }
      await saveDesign(doc, thumb);
      lastSavedAt = Date.now();
      if (!persisted) {
        persisted = true;
        void requestPersist();
      }
      if (!dirty) set('saved');
    } catch (e) {
      dirty = true; // keep the change pending so a later flush retries
      const err = toStorageError(e);
      set('error', err);
      throw err;
    }
  }

  function run(forceThumb = false): Promise<void> {
    if (inflight) return inflight;
    inflight = (async () => {
      try {
        do await writeOnce(forceThumb);
        while (dirty && !disposed);
      } finally {
        inflight = null;
      }
    })();
    return inflight;
  }

  function notifyChange() {
    if (disposed) return;
    dirty = true;
    if (status !== 'saving') set('pending');
    clearTimeout(timer);
    timer = setTimeout(() => {
      timer = undefined;
      run().catch(() => {});
    }, debounceMs);
  }

  async function flush(fo: { thumb?: boolean } = {}): Promise<void> {
    clearTimeout(timer);
    timer = undefined;
    if (inflight) await inflight.catch(() => {});
    if (dirty) await run(fo.thumb ?? true);
  }

  const onHide = () => {
    if (document.visibilityState === 'hidden' && dirty) flush({ thumb: false }).catch(() => {});
  };
  const onPageHide = () => {
    if (dirty) flush({ thumb: false }).catch(() => {});
  };
  const listen = (o.flushOnHide ?? true) && typeof document !== 'undefined' && typeof addEventListener === 'function';
  if (listen) {
    document.addEventListener('visibilitychange', onHide);
    addEventListener('pagehide', onPageHide);
  }

  return {
    notifyChange,
    flush,
    dispose() {
      disposed = true;
      clearTimeout(timer);
      if (listen) {
        document.removeEventListener('visibilitychange', onHide);
        removeEventListener('pagehide', onPageHide);
      }
    },
    get status() {
      return status;
    },
    get lastSavedAt() {
      return lastSavedAt;
    },
  };
}
