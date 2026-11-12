import { guard } from './db';

export interface Prefs {
  locale: 'en' | 'bn';
  grid: boolean;
  snap: boolean;
  /** Last size preset id picked (presets.ts). */
  lastPreset?: string;
  /** Free room for UI flags (e.g. "noticeSeen"). Values must be structured-cloneable. */
  [k: string]: unknown;
}

export const DEFAULT_PREFS: Readonly<Prefs> = Object.freeze({ locale: 'en', grid: false, snap: true });

export async function getPrefs(): Promise<Prefs> {
  const stored = await guard((db) => db.get('prefs', 'prefs'));
  return { ...DEFAULT_PREFS, ...((stored as Partial<Prefs> | undefined) ?? {}) };
}

/** Merges `patch` into the stored prefs (keys set to undefined are removed). Returns the result. */
export async function setPrefs(patch: Partial<Prefs>): Promise<Prefs> {
  return guard(async (db) => {
    const tx = db.transaction('prefs', 'readwrite');
    tx.done.catch(() => {}); // avoid unhandled AbortError (WebKit); callers still await tx.done
    const cur = ((await tx.store.get('prefs')) as Partial<Prefs> | undefined) ?? {};
    const next: Record<string, unknown> = { ...cur, ...patch };
    for (const k of Object.keys(next)) if (next[k] === undefined) delete next[k];
    await tx.store.put(next, 'prefs');
    await tx.done;
    return { ...DEFAULT_PREFS, ...next } as Prefs;
  });
}

export type RecentKind = 'color' | 'font' | 'icon' | 'template';
export const MAX_RECENTS = 24;

/** Puts `value` first in the recents list of `kind` (unique, max 24). Returns the new list. */
export async function pushRecent(kind: RecentKind, value: string): Promise<string[]> {
  const v = kind === 'color' ? value.trim().toLowerCase() : value;
  if (!v) return getRecents(kind);
  return guard(async (db) => {
    const tx = db.transaction('recent', 'readwrite');
    tx.done.catch(() => {}); // avoid unhandled AbortError (WebKit); callers still await tx.done
    const cur = (await tx.store.get(kind)) ?? [];
    const next = [v, ...cur.filter((x) => x !== v)].slice(0, MAX_RECENTS);
    await tx.store.put(next, kind);
    await tx.done;
    return next;
  });
}

/** Most recent first. */
export async function getRecents(kind: RecentKind): Promise<string[]> {
  return guard(async (db) => (await db.get('recent', kind)) ?? []);
}

export async function clearRecents(kind?: RecentKind): Promise<void> {
  await guard(async (db) => {
    if (kind) await db.delete('recent', kind);
    else await db.clear('recent');
  });
}
