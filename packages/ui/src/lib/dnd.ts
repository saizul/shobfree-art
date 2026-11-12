/**
 * Drag & drop from the side panels onto the page (WP14): photos/uploads drop INTO frames, grid cells and photo
 * placeholders (cover-fit, mask kept) — or replace an image when Alt/⌥ is held — and land at the drop point
 * otherwise. Elements (shapes, icons…) are placed centred on the drop point. OS files use the same rules.
 */
import { signal } from '@preact/signals';
import type { Asset, Obj } from '@art/schema';
import { doc, engine, exec, page, pageId, selected, update, viewport } from '../state/store';
import { dropTargetAt, fillCommands } from './frames';
import { toPagePt, type P } from './draw';
import { addImage } from './actions';

export type DragPayload = { kind: 'asset'; asset: Asset } | { kind: 'el'; run: () => void };
let payload: DragPayload | null = null;
/** Highlighted drop target (screen box relative to the canvas host). */
export const dropHint = signal<{ x: number; y: number; w: number; h: number; rot: number; replace: boolean } | null>(null);

export function dragStart(e: DragEvent, p: DragPayload) {
  payload = p;
  e.dataTransfer?.setData('application/x-shobfree-art', p.kind);
  if (e.dataTransfer) e.dataTransfer.effectAllowed = 'copy';
}
export function dragEnd() {
  payload = null;
  dropHint.value = null;
}
export const hasPayload = () => payload !== null;

function hostPoint(e: DragEvent): P | null {
  const host = (e.currentTarget as HTMLElement | null);
  if (!host) return null;
  const r = host.getBoundingClientRect();
  return toPagePt(viewport.value, e.clientX - r.left, e.clientY - r.top);
}

const isImageDrag = (e: DragEvent) => payload?.kind === 'asset' || (!payload && !!e.dataTransfer?.types.includes('Files'));

/** dragover on the canvas host: highlights the frame/image under the pointer. Returns true when the drop is ours. */
export function onDragOver(e: DragEvent): boolean {
  const ours = !!payload || !!e.dataTransfer?.types.includes('Files');
  if (!ours) return false;
  e.preventDefault();
  if (e.dataTransfer) e.dataTransfer.dropEffect = 'copy';
  const p = hostPoint(e);
  const pg = page.value;
  if (!p || !pg || !isImageDrag(e)) { dropHint.value = null; return true; }
  const tgt = dropTargetAt(pg, p, e.altKey);
  if (!tgt) { dropHint.value = null; return true; }
  const v = viewport.value, o = tgt.obj;
  dropHint.value = { x: o.x * v.zoom + v.panX, y: o.y * v.zoom + v.panY, w: o.w * v.zoom, h: o.h * v.zoom, rot: o.rot, replace: o.type === 'image' };
  return true;
}

/** Puts an asset into the frame/image under page point p (or places it there). */
export function dropAsset(a: Asset, p: P, replace: boolean) {
  const pg = page.value, d = doc.value;
  if (!pg || !d) return;
  const tgt = dropTargetAt(pg, p, replace);
  if (tgt) {
    exec(fillCommands(pageId.value, pg, tgt, a, !!d.assets[a.id]));
    engine.value?.select([tgt.group?.id ?? tgt.obj.id]);
    return;
  }
  addImage(a);
  centreSelectionOn(p);
}

function centreSelectionOn(p: P) {
  const o = selected.value[0] as Obj | undefined;
  if (o) update(o.id, { x: Math.round(p.x - o.w / 2), y: Math.round(p.y - o.h / 2) });
}

/** drop on the canvas host. `files` = images from the OS (already turned into assets by the caller). */
export async function onDrop(e: DragEvent, filesToAssets: (f: File[]) => Promise<Asset[]>) {
  const p = hostPoint(e);
  const pl = payload;
  dragEnd();
  if (!p) return;
  if (pl?.kind === 'el') {
    e.preventDefault();
    pl.run();
    centreSelectionOn(p);
    return;
  }
  if (pl?.kind === 'asset') { e.preventDefault(); dropAsset(pl.asset, p, e.altKey); return; }
  const files = [...(e.dataTransfer?.files ?? [])];
  if (!files.length) return;
  e.preventDefault();
  const assets = await filesToAssets(files);
  assets.forEach((a, i) => (i === 0 ? dropAsset(a, p, e.altKey) : addImage(a)));
}
