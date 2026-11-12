/** Building blocks shared by layouts. */
import type { Obj, TextObj } from '@art/schema';
import { type Ctx, type TextOpts, bbox, moveX } from '../kit.ts';
import { rectD } from '../art.ts';

/** Button / tag: rounded rect hugging its text. Returns [rect, text]. */
export function pill(
  c: Ctx,
  str: string,
  o: { x: number; y: number; size: number; bg: string; color: string; anchor?: 'left' | 'center' | 'right'; padX?: number; padY?: number; radius?: number; role?: TextOpts['role']; name?: string; maxW?: number; stroke?: string },
): [Obj, TextObj] {
  const padX = o.padX ?? o.size * 0.9, padY = o.padY ?? o.size * 0.5;
  const t = c.text(str, { x: 0, y: 0, w: o.maxW ?? c.W * 0.8, size: o.size, role: o.role ?? 'label', name: o.name ?? 'Button text', color: o.color, align: 'center', maxLines: 1 });
  c.hug(t);
  const w = t.w + padX * 2, h = t.h + padY * 2;
  const x = o.anchor === 'center' ? o.x - w / 2 : o.anchor === 'right' ? o.x - w : o.x;
  const r = c.rect(x, o.y, w, h, o.stroke ? { t: 'none' } : o.bg, (o.name ?? 'Button') + ' shape', { radius: o.radius ?? h / 2, ...(o.stroke ? { stroke: { c: o.stroke, w: Math.max(2, o.size * 0.08) } } : {}) });
  t.x = x + padX;
  t.y = o.y + padY;
  c.front(t);
  return [r, t];
}

/** Brand line at the bottom: brand (left) + handle/web (right) on one baseline. */
export function footer(c: Ctx, o: { y: number; x0: number; x1: number; size: number; color: string; left?: string; right?: string; rule?: string }): Obj[] {
  const out: Obj[] = [];
  if (o.rule) out.push(c.line(o.x0, o.y, o.x1 - o.x0, o.rule, Math.max(1.5, o.size * 0.06), 'Divider'));
  const ty = o.y + o.size * 0.9;
  const half = (o.x1 - o.x0) / 2 - o.size;
  if (o.left) out.push(c.text(o.left, { x: o.x0, y: ty, w: half, size: o.size, role: 'label', name: 'Brand', color: o.color, maxLines: 1 }));
  if (o.right) out.push(c.text(o.right, { x: o.x1 - half, y: ty, w: half, size: o.size, name: 'Contact', color: o.color, align: 'right', maxLines: 1 }));
  return out;
}

/** Row of icon + text items laid out horizontally and centred (or from x0). */
export function iconRow(c: Ctx, items: { icon: string; text: string }[], o: { y: number; x0: number; x1: number; size: number; color: string; iconColor: string; gap?: number; center?: boolean }): Obj[] {
  const out: Obj[] = [];
  const gap = o.gap ?? o.size * 1.6;
  let x = o.x0;
  for (const it of items) {
    const ic = c.icon(it.icon, x, o.y, o.size * 1.15, o.iconColor, `Icon ${it.text.slice(0, 12)}`);
    const t = c.text(it.text, { x: x + o.size * 1.55, y: o.y - o.size * 0.05, w: (o.x1 - o.x0) * 0.6, size: o.size, name: 'Detail', color: o.color, maxLines: 1 });
    c.hug(t);
    t.y = o.y + (o.size * 1.15 - t.h) / 2;
    out.push(ic, t);
    x = t.x + t.w + gap;
  }
  if (o.center) {
    const b = bbox(out);
    moveX(out, (o.x0 + o.x1) / 2 - (b.x + b.w / 2));
  }
  return out;
}

/** Vertical list of icon + text rows. Returns objects and the bottom y. */
export function iconList(c: Ctx, items: { icon: string; text: string }[], o: { x: number; y: number; w: number; size: number; color: string; iconColor: string; gap?: number; iconBg?: string }): { objs: Obj[]; bottom: number } {
  const out: Obj[] = [];
  let y = o.y;
  const s = o.size * 1.25;
  for (const it of items) {
    if (o.iconBg) out.push(c.circle(o.x + s * 0.8, y + s * 0.8, s * 0.8, o.iconBg, 'Icon background'));
    out.push(c.icon(it.icon, o.x + (o.iconBg ? s * 0.35 : 0), y + (o.iconBg ? s * 0.35 : 0), o.iconBg ? s * 0.9 : s, o.iconColor, 'Icon'));
    const tx = o.x + (o.iconBg ? s * 2.1 : s * 1.6);
    const t = c.text(it.text, { x: tx, y, w: o.w - (tx - o.x), size: o.size, name: 'List item', color: o.color, maxLines: 2 });
    const rowH = Math.max(o.iconBg ? s * 1.6 : s, t.h);
    t.y = y + (rowH - t.h) / 2;
    out.push(t);
    y += rowH + (o.gap ?? o.size * 0.8);
  }
  return { objs: out, bottom: y };
}

/** Dashed perforation line (vertical). */
export function perforation(c: Ctx, x: number, y: number, h: number, color: string, w: number) {
  return c.shape('line', x - h / 2, y + h / 2 - w, h, w * 2, color, 'Perforation', { rot: 90, stroke: { c: color, w, dash: [w * 3, w * 2.5], cap: 'round' } });
}

/** Thin double frame inset from the page edge. */
export function doubleFrame(c: Ctx, inset: number, gap: number, color: string, weight: number, name = 'Frame') {
  const { W, H } = c;
  const t = weight;
  const outer = rectD(inset, inset, W - 2 * inset, H - 2 * inset);
  const d =
    outer + holeRect(inset + t, inset + t, W - 2 * (inset + t), H - 2 * (inset + t)) +
    rectD(inset + gap, inset + gap, W - 2 * (inset + gap), H - 2 * (inset + gap)) +
    holeRect(inset + gap + t / 2, inset + gap + t / 2, W - 2 * (inset + gap) - t, H - 2 * (inset + gap) - t);
  return c.path(0, 0, W, H, d, color, name);
}
function holeRect(x: number, y: number, w: number, h: number) {
  return `M${x} ${y}L${x} ${y + h}L${x + w} ${y + h}L${x + w} ${y}Z`;
}
