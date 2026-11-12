/** Recently used colours, fonts, icons and templates, kept in IndexedDB by @art/storage (no cookies). */
import { signal } from '@preact/signals';
import { getRecents, pushRecent, type RecentKind } from '@art/storage';

export const recentColors = signal<string[]>([]);
export const recentFonts = signal<string[]>([]);
export const recentIcons = signal<string[]>([]);
export const recentTemplates = signal<string[]>([]);

const SIG: Record<RecentKind, typeof recentColors> = { color: recentColors, font: recentFonts, icon: recentIcons, template: recentTemplates };

let loaded = false;
/** Loads all recents once (call at editor start). Old localStorage colours are migrated. */
export async function loadRecents(): Promise<void> {
  if (loaded) return;
  loaded = true;
  try {
    const legacy = (() => { try { return JSON.parse(localStorage.getItem('sfa.recentColors') ?? '[]') as string[]; } catch { return []; } })();
    if (legacy.length) {
      for (const c of [...legacy].reverse()) await pushRecent('color', c);
      try { localStorage.removeItem('sfa.recentColors'); } catch { /* ignore */ }
    }
    const kinds = Object.keys(SIG) as RecentKind[];
    const vals = await Promise.all(kinds.map((k) => getRecents(k)));
    kinds.forEach((k, i) => (SIG[k].value = vals[i]!));
  } catch {
    /* storage unavailable: recents stay in memory */
  }
}

/** Remember a value: updates the signal at once, then persists. */
export function remember(kind: RecentKind, value: string): void {
  const s = SIG[kind];
  const v = kind === 'color' ? value.toLowerCase() : value;
  s.value = [v, ...s.value.filter((x) => x !== v)].slice(0, 24);
  pushRecent(kind, value).catch(() => {});
}
