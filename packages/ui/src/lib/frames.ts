/**
 * Photo frames, collage grids and "drop a picture into it" (WP14).
 * A frame placeholder is a shape with a diagonal-stripe fill + `app.kind === 'frame'`; dropping an image turns it
 * into an image object with the same box and mask, cover-fitted with `crop`. Double-click (engine crop mode)
 * repositions the picture inside. Pure helpers here; `dropImageOn` issues the commands.
 */
import { uid, type Asset, type Command, type GroupObj, type ImageObj, type Obj, type Page, type ShapeObj } from '@art/schema';
import { appKind, withApp, type FrameApp } from './app';
import { toLocal, type P } from './draw';

export const FRAME_IDS = ['rect', 'rounded', 'circle', 'squircle', 'heart', 'star', 'hexagon', 'triangle', 'diamond', 'arch', 'blob', 'leaf', 'pentagon', 'octagon'];

export function placeholder(box: { x: number; y: number; w: number; h: number }, frame: string, id = uid(), radius = 0): ShapeObj {
  const o: ShapeObj = {
    id, type: 'shape', shape: 'rect', name: 'Frame', ...box, rot: 0, opacity: 1,
    fill: { t: 'pattern', id: 'diagonal', c1: '#e2e8f0', c2: '#cbd5e1', scale: Math.max(0.5, Math.min(box.w, box.h) / 400) },
    ...(radius ? { radius } : {}),
    ...(frame && frame !== 'rect' ? { mask: { frame } } : {}),
  };
  return withApp(o, { kind: 'frame', frame });
}

/** Source-pixel crop that cover-fits an image of (aw × ah) into a w × h box, centred (fx, fy = focus 0..1). */
export function coverCrop(aw: number, ah: number, w: number, h: number, fx = 0.5, fy = 0.5) {
  const boxA = w / h, imgA = aw / ah;
  let cw = aw, ch = ah;
  if (imgA > boxA) cw = ah * boxA;
  else ch = aw / boxA;
  return { x: Math.round((aw - cw) * fx), y: Math.round((ah - ch) * fy), w: Math.round(cw), h: Math.round(ch) };
}

/** Image object filling `target`'s box (keeps id, mask, rotation, flips, opacity, radius). */
export function imageInto(target: Obj, a: Asset, frame?: string): ImageObj {
  const img: ImageObj = {
    id: target.id, type: 'image', name: target.name === 'Frame' ? 'Photo' : target.name, asset: a.id,
    x: target.x, y: target.y, w: target.w, h: target.h, rot: target.rot, opacity: target.opacity,
    ...(target.flipX ? { flipX: true } : {}), ...(target.flipY ? { flipY: true } : {}),
    ...(target.mask ? { mask: target.mask } : {}), ...(target.shadow ? { shadow: target.shadow } : {}),
    ...((target as ShapeObj | ImageObj).radius ? { radius: (target as ShapeObj).radius } : {}),
    ...(target.type === 'image' && target.stroke ? { stroke: target.stroke } : {}),
    ...(target.type === 'image' && target.filters ? { filters: target.filters } : {}),
    crop: coverCrop(a.w, a.h, target.w, target.h),
  };
  const fr = frame ?? appKind(target, 'frame')?.frame;
  return fr !== undefined ? withApp(img, { kind: 'frame', frame: fr }) : img;
}

export const isFrame = (o: Obj) => !!appKind(o, 'frame');

function contains(o: Obj, p: P) {
  const l = toLocal(o, p);
  return l.x >= 0 && l.y >= 0 && l.x <= o.w && l.y <= o.h;
}

/** Topmost drop target under a page point: frames (placeholder or filled) win, then images. Looks inside groups. */
export function dropTargetAt(page: Page, p: P, wantImages: boolean): { obj: Obj; group?: GroupObj } | null {
  const scan = (objs: Obj[], group?: GroupObj): { obj: Obj; group?: GroupObj } | null => {
    for (let i = objs.length - 1; i >= 0; i--) {
      const o = objs[i]!;
      if (o.hidden || o.locked) continue;
      if (o.type === 'group') { if (contains(o, p)) { const r = scan(o.children, o); if (r) return r; } continue; }
      if (!contains(o, p)) continue;
      if (isFrame(o)) return { obj: o, group };
      if (wantImages && o.type === 'image') return { obj: o, group };
    }
    return null;
  };
  return scan(page.objects);
}

/** Commands that put asset `a` into `target` (asset.add first when the doc does not have it). */
export function fillCommands(pageId: string, page: Page, target: { obj: Obj; group?: GroupObj }, a: Asset, hasAsset: boolean): Command {
  const img = imageInto(target.obj, a);
  const cmds: Command[] = hasAsset ? [] : [{ type: 'asset.add', asset: a }];
  if (target.group) {
    const children = target.group.children.map((c) => (c.id === target.obj.id ? img : c));
    cmds.push({ type: 'obj.update', pageId, id: target.group.id, patch: { children } as Partial<Obj> });
  } else {
    const index = page.objects.findIndex((o) => o.id === target.obj.id);
    cmds.push({ type: 'obj.remove', pageId, ids: [target.obj.id] }, { type: 'obj.add', pageId, obj: img, index });
  }
  return { type: 'batch', label: 'fill frame', cmds };
}

/* ---------- collage grids (unit-space cells, gap added at build time) ---------- */
export const GRIDS: Record<string, [number, number, number, number][]> = {
  'cols-2': [[0, 0, 0.5, 1], [0.5, 0, 0.5, 1]],
  'rows-2': [[0, 0, 1, 0.5], [0, 0.5, 1, 0.5]],
  'grid-4': [[0, 0, 0.5, 0.5], [0.5, 0, 0.5, 0.5], [0, 0.5, 0.5, 0.5], [0.5, 0.5, 0.5, 0.5]],
  'cols-3': [[0, 0, 1 / 3, 1], [1 / 3, 0, 1 / 3, 1], [2 / 3, 0, 1 / 3, 1]],
  'big-left': [[0, 0, 0.6, 1], [0.6, 0, 0.4, 0.5], [0.6, 0.5, 0.4, 0.5]],
  'big-top': [[0, 0, 1, 0.6], [0, 0.6, 0.5, 0.4], [0.5, 0.6, 0.5, 0.4]],
  'grid-6': [[0, 0, 1 / 3, 0.5], [1 / 3, 0, 1 / 3, 0.5], [2 / 3, 0, 1 / 3, 0.5], [0, 0.5, 1 / 3, 0.5], [1 / 3, 0.5, 1 / 3, 0.5], [2 / 3, 0.5, 1 / 3, 0.5]],
  'mosaic-5': [[0, 0, 0.5, 0.6], [0.5, 0, 0.5, 0.3], [0.5, 0.3, 0.5, 0.3], [0, 0.6, 0.5, 0.4], [0.5, 0.6, 0.5, 0.4]],
};

export function buildGrid(layout: string, box: { x: number; y: number; w: number; h: number }, gap: number, radius = 0): GroupObj {
  const cells = GRIDS[layout] ?? GRIDS['grid-4']!;
  const children = cells.map(([x, y, w, h]) => {
    const cx = box.x + x * box.w + (x > 0 ? gap / 2 : 0), cy = box.y + y * box.h + (y > 0 ? gap / 2 : 0);
    const cw = w * box.w - (x > 0 ? gap / 2 : 0) - (x + w < 0.999 ? gap / 2 : 0);
    const ch = h * box.h - (y > 0 ? gap / 2 : 0) - (y + h < 0.999 ? gap / 2 : 0);
    return placeholder({ x: r2(cx), y: r2(cy), w: r2(cw), h: r2(ch) }, 'rect', uid(), radius);
  });
  return { id: uid(), type: 'group', name: 'Photo grid', ...box, rot: 0, opacity: 1, children };
}
const r2 = (v: number) => Math.round(v * 100) / 100;

export type { FrameApp };
