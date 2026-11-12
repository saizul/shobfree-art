/**
 * WP17 media UI state + glue. Everything media-related in the editor opens through `openMedia()`;
 * the only mount points in WP14-owned files are <MediaHost/> (EditorApp) and <MediaToolbar/> (ContextToolbar).
 */
import { signal } from '@preact/signals';
import type { DesignDoc, Engine, ImageObj } from '@art/schema';
import { doc, engine } from '../state/store';

export type MediaView = 'animate' | 'preview' | 'video' | 'bg' | 'eraser';
export const mediaView = signal<MediaView | null>(null);
/** Object the dialog works on (image for bg/eraser). */
export const mediaTarget = signal<string | null>(null);
/** Animate panel tab. */
export const animTab = signal<'object' | 'page'>('object');

/** Preview / export opened from the Animate panel return to it when closed. */
let back: MediaView | null = null;
export function openMedia(v: MediaView, target?: string | null) {
  back = mediaView.value === 'animate' && v !== 'animate' ? 'animate' : null;
  if (target !== undefined || v !== 'animate') mediaTarget.value = target ?? null;
  mediaView.value = v;
}
export function closeMedia() {
  mediaView.value = back;
  back = null;
}

/** Hooks WP14 can call by name (image toolbar slots `media.bgRemove`, `media.eraser`, `media.animate`). */
export const media = {
  bgRemove: (id: string) => openMedia('bg', id),
  eraser: (id: string) => openMedia('eraser', id),
  animate: (id?: string) => { animTab.value = id ? 'object' : 'page'; openMedia('animate', id ?? null); },
  preview: () => openMedia('preview'),
  exportVideo: () => openMedia('video'),
};
if (typeof window !== 'undefined') (window as any).__sfaMedia = media;

/** Second, never-mounted engine used only to render animation sprites (the editor's engine is untouched). */
let helper: Promise<Engine> | null = null;
export function helperEngine(): Promise<Engine> {
  helper ??= (async () => {
    const [{ loadFont, loadIcon }, { loadAsset }] = await Promise.all([import('../lib/content'), import('../lib/assets')]);
    const mock = import.meta.env.DEV && new URLSearchParams(location.search).get('mock') === '1';
    if (!mock) {
      try {
        const m = await import('@art/engine');
        return m.createEngine({ loadFont, loadIcon, loadAsset }) as Engine;
      } catch (e) {
        // WP19: no mock renderer in production builds (Vite drops the branch below)
        if (!import.meta.env.DEV) throw e;
      }
    }
    const mm = await import('../mock/mockEngine');
    return mm.createMockEngine({ loadFont, loadIcon, loadAsset });
  })();
  return helper;
}

/** Fresh copy of the current document (autoH heights settled by the engine). */
export const currentDoc = (): DesignDoc | null => engine.value?.toDoc() ?? doc.value;

export function imageObj(id: string | null): ImageObj | null {
  const d = doc.value;
  if (!d || !id) return null;
  for (const p of d.pages) {
    const stack = [...p.objects];
    while (stack.length) {
      const o = stack.pop()!;
      if (o.id === id) return o.type === 'image' ? o : null;
      if (o.type === 'group') stack.push(...o.children);
    }
  }
  return null;
}

export const fmtMs = (ms: number) => `${(ms / 1000).toFixed(ms % 1000 === 0 ? 0 : 1)} s`;
