/** WP10-C shared helpers for the print2 / occasions2 layouts (NOT registered as layouts). */
import type { Obj, TextObj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { bbox, moveY } from '../kit.ts';

export type Row = { icon: string; text: string };

export function detailRows(k: Copy, withPhone = false): Row[] {
  return [
    k.date && { icon: 'lucide:calendar', text: k.date },
    k.time && { icon: 'lucide:clock', text: k.time },
    k.place && { icon: 'lucide:map-pin', text: k.place },
    withPhone && k.phone && { icon: 'lucide:phone', text: k.phone },
  ].filter(Boolean) as Row[];
}

export function contactRows(k: Copy): Row[] {
  return [k.phone && { icon: 'lucide:phone', text: k.phone }, k.email && { icon: 'lucide:mail', text: k.email }, k.web && { icon: 'lucide:globe', text: k.web }, k.place && { icon: 'lucide:map-pin', text: k.place }].filter(Boolean) as Row[];
}

export const initials = (s: string) => s.replace(/^(মোঃ|মো\.|Md\.?|Dr\.?|ডা\.)\s*/, '').split(/\s+/).filter((w) => /\p{L}/u.test(w)).slice(0, 2).map((w) => [...w][0]).join('').toUpperCase();

export function qr(c: Ctx, x: number, y: number, s: number, text: string, fg: string, bg = 'transparent') {
  return c.add({ id: c.nid(), type: 'qr', name: 'QR code', x, y, w: s, h: s, rot: 0, opacity: 1, text, fg, bg, ecc: 'M' } as Obj);
}

/** Split "a|b|c" */
export const parts = (s: string) => s.split('|').map((x) => x.trim());

/**
 * Distribute the extra vertical space between groups (already stacked from y0) so the last group ends near y1.
 * Gaps grow at most by `maxExtra` each. Used to fill documents (resumes) without empty bottoms.
 */
export function spread(groups: Obj[][], y1: number, maxExtra: number) {
  const gs = groups.filter((g) => g.length);
  if (gs.length < 2) return;
  const bottom = Math.max(...gs.map((g) => bbox(g).y + bbox(g).h));
  const extra = Math.min((y1 - bottom) / (gs.length - 1), maxExtra);
  if (extra <= 0) return;
  gs.forEach((g, i) => moveY(g, extra * i));
}

/** Objects added to the page since `mark` (use with c.page.objects.length). */
export const since = (c: Ctx, mark: number): Obj[] => c.page.objects.slice(mark);

/** Centre a text vertically on y. */
export function vcenter(t: TextObj, cy: number) { t.y = Math.round((cy - t.h / 2) * 100) / 100; return t; }
