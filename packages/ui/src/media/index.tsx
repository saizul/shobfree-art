/**
 * WP17 media UI entry. Mount points (the only lines in WP14 files):
 *   EditorApp.tsx     <MediaHost />                       — renders whichever media dialog/panel is open (lazy chunks)
 *   ContextToolbar    <MediaToolbar objs={objs} />        — Animate (any selection or page), BG remover + Eraser (image)
 *   Download dialog   media.exportVideo()                 — opens the MP4 / WebM / GIF dialog
 * Hooks for WP14's own buttons: `media.bgRemove(id)`, `media.eraser(id)`, `media.animate(id?)` (also window.__sfaMedia).
 */
import './media.css';
import type { ComponentType } from 'preact';
import { useEffect, useState } from 'preact/hooks';
import type { Obj } from '@art/schema';
import { media, mediaView, type MediaView } from './state';
import { MIcon } from './icons';
import { isMobile } from '../state/store';

export { media, openMedia, mediaView } from './state';

const LOAD: Record<MediaView, () => Promise<ComponentType>> = {
  animate: () => import('./AnimatePanel').then((m) => m.AnimatePanel),
  preview: () => import('./Preview').then((m) => m.Preview),
  video: () => import('./VideoDialog').then((m) => m.VideoDialog),
  bg: () => import('./BgRemoveDialog').then((m) => m.BgRemoveDialog),
  eraser: () => import('./EraserDialog').then((m) => m.EraserDialog),
};

export function MediaHost() {
  const v = mediaView.value;
  const [C, setC] = useState<{ v: MediaView; C: ComponentType } | null>(null);
  useEffect(() => {
    if (!v) return;
    let dead = false;
    LOAD[v]().then((Comp) => { if (!dead) setC({ v, C: Comp }); });
    return () => { dead = true; };
  }, [v]);
  if (!v || !C || C.v !== v) return null;
  return <C.C key={v} />;
}

/** Toolbar buttons: Animate (always), Remove BG + Eraser (single unlocked image). */
export function MediaToolbar({ objs }: { objs: Obj[] }) {
  const o = objs.length === 1 ? objs[0]! : null;
  const img = o && o.type === 'image' && !o.locked ? o : null;
  const txt = !isMobile.value;
  return (
    <>
      {img && (
        <>
          <button type="button" class="sf-btn sf-btn--ghost has-text sfm-tb" onClick={() => media.bgRemove(img.id)} data-tip="Remove background (AI, in your browser)" aria-label="Remove background" data-testid="media-bg">
            <MIcon name="magic" />{txt && <span>BG remover</span>}
          </button>
          <button type="button" class="sf-btn sf-btn--ghost has-text sfm-tb" onClick={() => media.eraser(img.id)} data-tip="Eraser" aria-label="Eraser" data-testid="media-eraser">
            <MIcon name="eraser" />{txt && <span>Eraser</span>}
          </button>
        </>
      )}
      <button type="button" class={`sf-btn sf-btn--ghost has-text sfm-tb${mediaView.value === 'animate' ? ' is-active' : ''}`} onClick={() => media.animate(objs[0]?.id)} data-tip="Animate" aria-label="Animate" data-testid="media-animate">
        <MIcon name="animate" />{txt && <span>Animate</span>}
      </button>
    </>
  );
}
