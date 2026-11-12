import type { Obj } from '@art/schema';
import { aabb, r3, union, type Rect } from './geom';

export type AlignTo = 'left' | 'hcenter' | 'right' | 'top' | 'vcenter' | 'bottom';

export interface MovePatch {
  id: string;
  patch: { x?: number; y?: number };
}

/**
 * Compute position patches that align objects (by their rotated bounds).
 * relativeTo 'page' aligns to the page rect; 'selection' to the union of the objects' bounds.
 * A single object always aligns to the page. Locked objects are not moved.
 */
export function alignPatches(
  objs: Obj[],
  to: AlignTo,
  relativeTo: 'selection' | 'page',
  page: { w: number; h: number },
): MovePatch[] {
  const movable = objs.filter((o) => !o.locked);
  if (!movable.length) return [];
  const target: Rect =
    relativeTo === 'page' || objs.length === 1 ? { x: 0, y: 0, w: page.w, h: page.h } : union(objs.map(aabb))!;
  const out: MovePatch[] = [];
  for (const o of movable) {
    const b = aabb(o);
    let dx = 0,
      dy = 0;
    switch (to) {
      case 'left': dx = target.x - b.x; break;
      case 'hcenter': dx = target.x + target.w / 2 - (b.x + b.w / 2); break;
      case 'right': dx = target.x + target.w - (b.x + b.w); break;
      case 'top': dy = target.y - b.y; break;
      case 'vcenter': dy = target.y + target.h / 2 - (b.y + b.h / 2); break;
      case 'bottom': dy = target.y + target.h - (b.y + b.h); break;
    }
    if (Math.abs(dx) < 1e-9 && Math.abs(dy) < 1e-9) continue;
    out.push({ id: o.id, patch: dx ? { x: r3(o.x + dx) } : { y: r3(o.y + dy) } });
  }
  return out;
}

/**
 * Distribute objects so the gaps between their rotated bounds are equal along an axis.
 * The first and last object (by position) stay put. Needs >= 3 objects.
 */
export function distributePatches(objs: Obj[], axis: 'h' | 'v'): MovePatch[] {
  if (objs.length < 3) return [];
  const items = objs.map((o) => ({ o, b: aabb(o) }));
  const pos = (b: Rect) => (axis === 'h' ? b.x : b.y);
  const size = (b: Rect) => (axis === 'h' ? b.w : b.h);
  items.sort((a, b) => pos(a.b) + size(a.b) / 2 - (pos(b.b) + size(b.b) / 2));
  const first = items[0]!,
    last = items[items.length - 1]!;
  const span = pos(last.b) + size(last.b) - pos(first.b);
  const total = items.reduce((s, it) => s + size(it.b), 0);
  const gap = (span - total) / (items.length - 1);
  const out: MovePatch[] = [];
  let cur = pos(first.b) + size(first.b) + gap;
  for (let i = 1; i < items.length - 1; i++) {
    const it = items[i]!;
    const d = cur - pos(it.b);
    cur += size(it.b) + gap;
    if (it.o.locked || Math.abs(d) < 1e-9) continue;
    out.push({ id: it.o.id, patch: axis === 'h' ? { x: r3(it.o.x + d) } : { y: r3(it.o.y + d) } });
  }
  return out;
}
