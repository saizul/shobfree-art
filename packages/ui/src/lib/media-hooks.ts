/**
 * Hooks for the media package (WP17): background remover, image eraser and animation live in
 * `ui/src/media/**` (owned by WP17). Any `ui/src/media/index.ts` that exists is loaded lazily at start and may call
 * `registerMedia({ bgRemove, eraser, animate })`; the image toolbar then shows those buttons. Nothing to edit here.
 */
import { signal } from '@preact/signals';
import type { ImageObj, Obj } from '@art/schema';

export interface MediaHooks {
  /** "BG Remover" button in the image toolbar. */
  bgRemove?: (img: ImageObj) => void | Promise<void>;
  /** "Eraser" (erase parts of a photo) button in the image toolbar. */
  eraser?: (img: ImageObj) => void | Promise<void>;
  /** "Animate" button for any selected object (and the page when nothing is selected). */
  animate?: (o: Obj | null) => void | Promise<void>;
}

export const media = signal<MediaHooks>({});
export function registerMedia(h: MediaHooks): void {
  media.value = { ...media.value, ...h };
}

declare global {
  interface ImportMeta { glob(pattern: string): Record<string, () => Promise<unknown>> }
}

/** Loads ui/src/media/index.ts when WP17 has added it (Vite resolves the glob at build time; empty otherwise). */
export async function loadMediaHooks(): Promise<void> {
  const mods = import.meta.glob('../media/index.ts');
  for (const load of Object.values(mods)) {
    try { await load(); } catch (e) { console.warn('[ui] media hooks failed to load', e); }
  }
}
