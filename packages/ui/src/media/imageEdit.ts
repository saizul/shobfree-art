/** Shared helpers for the background remover and the eraser: source pixels and "replace image" as one undo step. */
import type { Asset, ImageObj, Obj } from '@art/schema';
import { doc, exec, pageId, toast } from '../state/store';
import { addFiles, loadAsset } from '../lib/assets';

export async function sourceOf(o: ImageObj): Promise<{ img: ImageBitmap | HTMLImageElement; asset: Asset }> {
  const asset = doc.value?.assets[o.asset];
  if (!asset) throw new Error('image not found');
  return { img: await loadAsset(asset), asset };
}

/** Page that holds an object (selection can be inside a group). */
function pageOf(id: string): string {
  const d = doc.value;
  for (const p of d?.pages ?? []) {
    const stack: Obj[] = [...p.objects];
    while (stack.length) {
      const o = stack.pop()!;
      if (o.id === id) return p.id;
      if (o.type === 'group') stack.push(...o.children);
    }
  }
  return pageId.value;
}

/**
 * Store the edited PNG as a new asset and point the image at it (one undo step: the original asset stays
 * in the document, so Undo brings it back). Crop rectangles are rescaled to the new pixel size.
 */
export async function replaceImage(o: ImageObj, from: Asset, canvas: HTMLCanvasElement, suffix: string, label: string) {
  const blob = await new Promise<Blob>((ok, bad) => canvas.toBlob((b) => (b ? ok(b) : bad(new Error('encode failed'))), 'image/png'));
  const base = (from.name ?? 'image').replace(/\.[a-z0-9]+$/i, '');
  const { ok } = await addFiles([new File([blob], `${base}-${suffix}.png`, { type: 'image/png' })]);
  const a = ok[0];
  if (!a) throw new Error('could not store the image');
  const k = a.w / (from.w || a.w);
  const crop = o.crop ? { x: Math.round(o.crop.x * k), y: Math.round(o.crop.y * k), w: Math.round(o.crop.w * k), h: Math.round(o.crop.h * k) } : undefined;
  exec({ type: 'batch', label, cmds: [{ type: 'asset.add', asset: a }, { type: 'obj.update', pageId: pageOf(o.id), id: o.id, patch: { asset: a.id, ...(crop ? { crop } : {}) } as Partial<Obj> }] });
  toast(`${label}. Undo brings the original back.`);
  return a;
}
