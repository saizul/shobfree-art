/** "Tidy up": arrange the selected objects in a neat grid with equal gaps (reading order kept). */
import type { Obj } from '@art/schema';

export function tidyPatches(objs: Obj[]): { id: string; patch: Partial<Obj> }[] {
  const list = objs.filter((o) => !o.locked);
  if (list.length < 2) return [];
  const sorted = [...list].sort((a, b) => (Math.abs(a.y - b.y) > Math.min(a.h, b.h) / 2 ? a.y - b.y : a.x - b.x));
  const x0 = Math.min(...list.map((o) => o.x)), y0 = Math.min(...list.map((o) => o.y));
  const spanX = Math.max(...list.map((o) => o.x + o.w)) - x0, spanY = Math.max(...list.map((o) => o.y + o.h)) - y0;
  const n = list.length;
  // keep a row (or a column) when the objects already sit that way, else a near-square grid
  const cols = spanX > spanY * 2.5 ? n : spanY > spanX * 2.5 ? 1 : Math.ceil(Math.sqrt(n));
  const cw = Math.max(...list.map((o) => o.w)), ch = Math.max(...list.map((o) => o.h));
  const gap = Math.round(Math.min(cw, ch) * 0.12);
  return sorted.map((o, i) => {
    const c = i % cols, r = Math.floor(i / cols);
    return { id: o.id, patch: { x: Math.round(x0 + c * (cw + gap) + (cw - o.w) / 2), y: Math.round(y0 + r * (ch + gap) + (ch - o.h) / 2) } };
  });
}
