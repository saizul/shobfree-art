/** WP25 — library element -> editor objects (pure; unit tested). */
import { uid, type GroupObj, type Obj, type ShapeObj } from '@art/schema';
import { mapPath } from '@art/engine/core';
import { placeholder } from '../../lib/frames';
import type { LibEl, Part } from './catalog';

type Box = { x: number; y: number; w: number; h: number };

function partObj(p: Part, k: number, b: Box, name: string): ShapeObj {
  const o: ShapeObj = {
    id: uid(), type: 'shape', shape: 'path', name, x: b.x, y: b.y, w: b.w, h: b.h, rot: 0, opacity: p.o ?? 1,
    d: mapPath(p.d, k, k), fill: p.c ? { t: 'solid', c: p.c } : { t: 'none' },
  };
  if (p.s) o.stroke = { c: p.s, w: Math.max(0.5, (p.sw ?? 2) * k), cap: p.cap ?? 'round', join: 'round', ...(p.dash ? { dash: p.dash.map((x) => x * k) } : {}) };
  return o;
}

/** Element -> object(s) fitted into `box` (aspect kept). Photo slots become drop-in frame placeholders. */
export function libObj(el: LibEl, box: Box): Obj {
  const k = Math.min(box.w / el.w, box.h / el.h);
  const w = Math.round(el.w * k), h = Math.round(el.h * k);
  const b = { x: Math.round(box.x + (box.w - w) / 2), y: Math.round(box.y + (box.h - h) / 2), w, h };
  const kids: Obj[] = el.parts.map((p, i) => partObj(p, k, b, el.parts.length > 1 ? `${el.name} ${i + 1}` : el.name));
  for (const s of el.slots ?? []) {
    const ph = placeholder({ x: Math.round(b.x + s.x * k), y: Math.round(b.y + s.y * k), w: Math.round(s.w * k), h: Math.round(s.h * k) }, 'rect', uid(), s.radius ? Math.round(s.radius * k) : 0);
    if (s.mask) ph.mask = { d: s.mask };
    kids.push(ph);
  }
  for (const p of el.over ?? []) kids.push(partObj(p, k, b, `${el.name} detail`));
  if (kids.length === 1) return kids[0]!;
  const g: GroupObj = { id: uid(), type: 'group', name: el.name, ...b, rot: 0, opacity: 1, children: kids };
  return g;
}

