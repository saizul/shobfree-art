/** Freehand drawing → `path` objects (pure, no DOM). */
import { uid, type BlendMode, type Obj, type PathObj } from '@art/schema';
import { distToPath, mapPath, pathBounds, smoothPathD } from '@art/engine/core';

export type P = { x: number; y: number };
export type DrawKind = 'pen' | 'marker' | 'highlighter' | 'signature';

export const DRAW_KINDS: Record<DrawKind, { mul: number; opacity: number; blend?: BlendMode; name: string; eps: number }> = {
  pen: { mul: 1, opacity: 1, name: 'Drawing', eps: 0.6 },
  marker: { mul: 2.6, opacity: 0.92, name: 'Marker', eps: 0.9 },
  highlighter: { mul: 5, opacity: 0.4, blend: 'multiply', name: 'Highlight', eps: 1.2 },
  signature: { mul: 0.6, opacity: 1, name: 'Signature', eps: 0.4 },
};

/** Screen px (relative to the canvas host) → page px. */
export const toPagePt = (v: { zoom: number; panX: number; panY: number }, sx: number, sy: number): P => ({ x: (sx - v.panX) / v.zoom, y: (sy - v.panY) / v.zoom });

/** Absolute page-space path data of several strokes → a path object with box-space `d`. */
export function pathObjFrom(dAbs: string, kind: DrawKind, c: string, w: number, id = uid()): PathObj | null {
  if (!dAbs) return null;
  const k = DRAW_KINDS[kind];
  const b = pathBounds(dAbs);
  const bw = Math.max(1, b.w), bh = Math.max(1, b.h);
  return {
    id, type: 'path', name: k.name, x: Math.round(b.x * 100) / 100, y: Math.round(b.y * 100) / 100, w: Math.round(bw * 100) / 100, h: Math.round(bh * 100) / 100,
    rot: 0, opacity: k.opacity, ...(k.blend ? { blend: k.blend } : {}),
    d: mapPath(dAbs, 1, 1, -b.x, -b.y), fill: { t: 'none' },
    stroke: { c, w: Math.max(0.5, Math.round(w * k.mul * 10) / 10), cap: 'round', join: 'round' },
  };
}

/** One freehand stroke (page points) → path object. */
export function strokeObj(points: P[], kind: DrawKind, c: string, w: number): PathObj | null {
  if (!points.length) return null;
  return pathObjFrom(smoothPathD(points, DRAW_KINDS[kind].eps), kind, c, w);
}

/** Several strokes in one object (signatures). */
export function strokesObj(strokes: P[][], kind: DrawKind, c: string, w: number, id?: string): PathObj | null {
  const d = strokes.filter((s) => s.length).map((s) => smoothPathD(s, DRAW_KINDS[kind].eps)).join('');
  return pathObjFrom(d, kind, c, w, id);
}

/** Page point → the object's unrotated, unflipped box space. */
export function toLocal(o: Obj, p: P): P {
  const cx = o.x + o.w / 2, cy = o.y + o.h / 2;
  const a = (-o.rot * Math.PI) / 180;
  let x = (p.x - cx) * Math.cos(a) - (p.y - cy) * Math.sin(a);
  let y = (p.x - cx) * Math.sin(a) + (p.y - cy) * Math.cos(a);
  if (o.flipX) x = -x;
  if (o.flipY) y = -y;
  return { x: x + o.w / 2, y: y + o.h / 2 };
}

/** Drawings (path objects) touched by an eraser of radius r at page point p. */
export function erasedBy(objs: Obj[], p: P, r: number): string[] {
  const out: string[] = [];
  for (const o of objs) {
    if (o.type !== 'path' || o.locked || o.hidden) continue;
    const sw = (o.stroke?.w ?? 0) / 2;
    const pad = r + sw;
    if (p.x < o.x - pad || p.x > o.x + o.w + pad || p.y < o.y - pad || p.y > o.y + o.h + pad) {
      if (!o.rot) continue;
    }
    if (distToPath(o.d, toLocal(o, p), 2) <= pad) out.push(o.id);
  }
  return out;
}
