/**
 * W5-H helpers (NOT a layout module, never spread into LAYOUTS): theme colours/faces for business documents and
 * diagrams, fitted text, editable diagram parts (nodes, straight arrows with line heads, elbow connectors with the
 * WP14 `app: { kind: 'connector' }` model, tree lines), document blocks (paragraph stacks, tables, signature lines)
 * and drop-in photo frames (re-uses W4-M `frame()` read-only). All geometry is original.
 */
import type { Obj, ShapeObj, TextObj } from '@art/schema';
import type { Ctx, Role } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Face } from '../fonts.ts';
import { faceOf, read, onColor, mix, withAlpha, contrast, pp, rrect, hole, ellPts, type Pt } from './w4d-kit.ts';
import { frame } from './w4m-kit.ts';

export { faceOf, read, onColor, mix, withAlpha, contrast, pp, rrect, hole, ellPts, frame };
export type { Pt };

export const lab = (k: Copy, key: string, d = '') => k.labels?.[key] ?? d;
export const sp = (s: string | undefined, sep = '|') => (s ?? '').split(sep).map((x) => x.trim());
export const r2 = (v: number) => Math.round(v * 100) / 100;

/* ---------------- theme ---------------- */
export interface Th {
  bg: string; ink: string; mut: string;
  /** accent usable as text on bg */ acc: string;
  /** accent for shapes */ fill: string; onFill: string;
  fill2: string; onFill2: string;
  soft: string; surf: string; line: string; dark: boolean;
  hf: Face; bf: Face; lf: Face; nf: Face;
}
export function th(c: Ctx, k: Copy, bg = c.pal.bg): Th {
  const p = c.pal;
  const dark = contrast('#ffffff', bg) > contrast('#111111', bg);
  const ink = contrast(p.ink, bg) >= 4.6 ? p.ink : onColor(bg);
  const mut = contrast(p.muted, bg) >= 4.6 ? p.muted : read(mix(ink, bg, 0.3), bg);
  const hf = k.labels?.hf ? faceOf(k.labels.hf, Number(k.labels.hw ?? 700)) : c.fp.head;
  const bf = k.labels?.bf ? faceOf(k.labels.bf, 400, { lineH: 1.5 }) : c.fp.body;
  const lf = k.labels?.lf ? faceOf(k.labels.lf, Number(k.labels.lw ?? 700), { ls: 0.12, upper: true }) : c.fp.label ?? { ...bf, weight: 700, ls: 0.12, upper: true };
  const nf = k.labels?.nf ? faceOf(k.labels.nf, Number(k.labels.nw ?? 700)) : hf;
  const fill2 = p.accent2;
  return {
    bg, ink, mut, acc: read(p.accent, bg, 4.6), fill: p.accent, onFill: contrast(p.onAccent, p.accent) >= 4.6 ? p.onAccent : onColor(p.accent),
    fill2, onFill2: p.onAccent2 && contrast(p.onAccent2, fill2) >= 4.6 ? p.onAccent2 : onColor(fill2),
    soft: p.deco, surf: p.surface, line: mix(ink, bg, 0.78), dark, hf, bf, lf, nf,
  };
}
/** Readable text colour on an arbitrary fill. */
export const on = (c: Ctx, fill: string) => (contrast(c.pal.ink, fill) >= 4.6 ? c.pal.ink : contrast(c.pal.surface, fill) >= 4.6 ? c.pal.surface : onColor(fill));
/** A tint of the accent (light) or a shade (dark bgs) used for node fills. */
export const tint = (col: string, bg: string, t = 0.82) => mix(col, bg, t);

/* ---------------- text ---------------- */
export interface TO {
  name?: string; face?: Face; role?: Role; align?: 'left' | 'center' | 'right' | 'justify'; lines?: number; maxH?: number;
  weight?: number; ls?: number; upper?: boolean; italic?: boolean; lineH?: number; minSize?: number; bgBox?: { c: string; pad: number; radius: number };
}
export function T(c: Ctx, s: string | undefined, x: number, y: number, w: number, size: number, color: string, o: TO = {}): TextObj {
  return c.text(s ?? '', {
    x, y, w, size, color, name: o.name ?? 'Text', align: o.align ?? 'left',
    ...(o.face ? { face: o.face } : { role: o.role ?? 'body' }),
    ...(o.lines ? { maxLines: o.lines } : {}), ...(o.maxH ? { maxH: o.maxH } : {}), ...(o.weight ? { weight: o.weight } : {}),
    ...(o.ls !== undefined ? { ls: o.ls } : {}), ...(o.upper !== undefined ? { upper: o.upper } : {}), ...(o.italic ? { italic: true } : {}),
    ...(o.lineH ? { lineH: o.lineH } : {}), ...(o.minSize ? { minSize: o.minSize } : {}), ...(o.bgBox ? { extra: { bgBox: o.bgBox } } : {}),
  });
}
/** Move a text box so it is vertically centred on cy. */
export const vmid = (t: TextObj, cy: number) => { t.y = r2(cy - t.h / 2); return t; };
/** Bottom of an object. */
export const bot = (o: Obj) => o.y + o.h;

/** Vertical stack of text/objects built at scale k, fitted to [y0, y1]. */
export interface SL { s?: string; size: number; color: string; name: string; face?: Face; role?: Role; lines?: number; gap?: number; upper?: boolean; ls?: number; italic?: boolean; lineH?: number; weight?: number }
export type SI = SL | ((k: number) => Obj | Obj[] | null) | null | undefined | false;
export function vs(c: Ctx, x: number, w: number, y0: number, y1: number, items: SI[], o: { align?: 'left' | 'center' | 'right' | 'justify'; anchor?: 'top' | 'middle' | 'bottom'; gap?: number } = {}) {
  const u = c.u;
  const L = items.filter((l): l is SL | ((k: number) => Obj | Obj[] | null) => !!l && (typeof l === 'function' || !!l.s));
  return c.fitStack((k) => L.map((l) => {
    if (typeof l === 'function') return l(k);
    return T(c, l.s, x, 0, w, l.size * k, l.color, { name: l.name, align: o.align ?? 'left', ...(l.face ? { face: l.face } : { role: l.role ?? 'body' }), ...(l.lines ? { lines: l.lines } : {}), ...(l.upper !== undefined ? { upper: l.upper } : {}), ...(l.ls !== undefined ? { ls: l.ls } : {}), ...(l.italic ? { italic: true } : {}), ...(l.lineH ? { lineH: l.lineH } : {}), ...(l.weight ? { weight: l.weight } : {}) });
  }), { y0, y1, anchor: o.anchor ?? 'top', gap: (k) => L.slice(1).map((l) => (typeof l !== 'function' && l.gap !== undefined ? l.gap : o.gap ?? 1.6) * u * k) });
}

/* ---------------- shapes ---------------- */
export const box = (c: Ctx, x: number, y: number, w: number, h: number, fill: string, name: string, r = 0, extra: Partial<ShapeObj> = {}) =>
  c.rect(x, y, w, h, fill, name, { ...(r ? { radius: r } : {}), ...extra });
export const outline = (c: Ctx, x: number, y: number, w: number, h: number, col: string, sw: number, name: string, r = 0, dash?: number[]) =>
  c.rect(x, y, w, h, { t: 'none' }, name, { ...(r ? { radius: r } : {}), stroke: { c: col, w: sw, ...(dash ? { dash } : {}) } });
export const hr = (c: Ctx, x: number, y: number, w: number, col: string, t: number, name = 'Rule') => c.rect(x, y - t / 2, w, t, col, name);
export const vr = (c: Ctx, x: number, y: number, h: number, col: string, t: number, name = 'Rule') => c.rect(x - t / 2, y, t, h, col, name);
export const dot = (c: Ctx, cx: number, cy: number, r: number, col: string, name = 'Dot') => c.circle(cx, cy, r, col, name);

/** Straight line/arrow from p1 to p2 (a `line` shape rotated; heads are editable in the Line type popover). */
export function arrow(c: Ctx, x1: number, y1: number, x2: number, y2: number, col: string, sw: number, o: { start?: 'none' | 'arrow' | 'circle' | 'bar'; end?: 'none' | 'arrow' | 'circle' | 'bar'; dash?: number[]; name?: string } = {}) {
  const L = Math.hypot(x2 - x1, y2 - y1), a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
  const hh = Math.max(sw * 2.4, 8) * 2 + 2;
  const cx = (x1 + x2) / 2, cy = (y1 + y2) / 2;
  return c.shape('line', cx - L / 2, cy - hh / 2, L, hh, col, o.name ?? 'Arrow', {
    rot: r2(Math.abs(a) < 0.01 ? 0 : a), stroke: { c: col, w: sw, cap: 'round', ...(o.dash ? { dash: o.dash } : {}) },
    heads: { start: o.start ?? 'none', end: o.end ?? 'arrow' },
  });
}

/**
 * Elbow connector from (x1, y1) to (x2, y2): horizontal - vertical - horizontal with the bend at mid x, like the
 * editor's elbow line (`app.kind = 'connector'`, normalised bottom-left -> top-right, mirrored with flips).
 */
export function elbow(c: Ctx, x1: number, y1: number, x2: number, y2: number, col: string, sw: number, end: 'none' | 'arrow' = 'arrow', name = 'Connector') {
  const w = Math.abs(x2 - x1), h = Math.abs(y2 - y1);
  if (h < 2) return arrow(c, x1, y1, x2, y2, col, sw, { end, name });
  const head = Math.max(sw * 3.2, 10);
  const mx = w / 2;
  let d = `M0 ${r2(h)}L${r2(mx)} ${r2(h)}L${r2(mx)} 0L${r2(w)} 0`;
  if (end === 'arrow') d += `M${r2(w - head)} ${r2(-head * 0.6)}L${r2(w)} 0L${r2(w - head)} ${r2(head * 0.6)}`;
  const o = c.path(Math.min(x1, x2), Math.min(y1, y2), w, h, d, { t: 'none' }, name, {
    stroke: { c: col, w: sw, cap: 'round', join: 'round' }, ...(x2 < x1 ? { flipX: true } : {}), ...(y2 > y1 ? { flipY: true } : {}),
  });
  (o as Obj).app = { kind: 'connector', style: 'elbow', start: 'none', end };
  return o;
}
/** Curved connector (cubic), same model with style 'curved'. */
export function curve(c: Ctx, x1: number, y1: number, x2: number, y2: number, col: string, sw: number, end: 'none' | 'arrow' = 'none', name = 'Connector') {
  const w = Math.max(2, Math.abs(x2 - x1)), h = Math.max(2, Math.abs(y2 - y1));
  let d = `M0 ${r2(h)}C${r2(w * 0.55)} ${r2(h)} ${r2(w * 0.45)} 0 ${r2(w)} 0`;
  if (end === 'arrow') { const s = Math.max(sw * 3.2, 10); d += `M${r2(w - s)} ${r2(-s * 0.6)}L${r2(w)} 0L${r2(w - s)} ${r2(s * 0.6)}`; }
  const o = c.path(Math.min(x1, x2), Math.min(y1, y2), w, h, d, { t: 'none' }, name, {
    stroke: { c: col, w: sw, cap: 'round', join: 'round' }, ...(x2 < x1 ? { flipX: true } : {}), ...(y2 > y1 ? { flipY: true } : {}),
  });
  (o as Obj).app = { kind: 'connector', style: 'curved', start: 'none', end };
  return o;
}
/** Open polyline (stroke only) through page points, as one path object. */
export function poly(c: Ctx, pts: Pt[], col: string, sw: number, name = 'Connector lines', dash?: number[]) {
  const x0 = Math.min(...pts.map((p) => p[0])), y0 = Math.min(...pts.map((p) => p[1]));
  const x1 = Math.max(...pts.map((p) => p[0])), y1 = Math.max(...pts.map((p) => p[1]));
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${r2(p[0] - x0)} ${r2(p[1] - y0)}`).join('');
  return c.path(x0, y0, Math.max(1, x1 - x0), Math.max(1, y1 - y0), d, { t: 'none' }, name, { stroke: { c: col, w: sw, cap: 'round', join: 'round', ...(dash ? { dash } : {}) } });
}
/** Several open segments in one path object (tree lines). */
export function segs(c: Ctx, lines: Pt[][], col: string, sw: number, name = 'Connector lines') {
  const all = lines.flat();
  const x0 = Math.min(...all.map((p) => p[0])), y0 = Math.min(...all.map((p) => p[1]));
  const x1 = Math.max(...all.map((p) => p[0])), y1 = Math.max(...all.map((p) => p[1]));
  const d = lines.map((l) => l.map((p, i) => `${i ? 'L' : 'M'}${r2(p[0] - x0)} ${r2(p[1] - y0)}`).join('')).join('');
  return c.path(x0, y0, Math.max(1, x1 - x0), Math.max(1, y1 - y0), d, { t: 'none' }, name, { stroke: { c: col, w: sw, cap: 'round', join: 'round' } });
}

/** Diagram node: shape + centred label (+ optional small second line). Returns the shape and texts. */
export function node(c: Ctx, x: number, y: number, w: number, h: number, fill: string, label: string, size: number, o: {
  shape?: 'rect' | 'ellipse' | 'diamond' | 'hex' | 'pill'; r?: number; stroke?: { c: string; w: number; dash?: number[] }; face?: Face; color?: string;
  sub?: string; subSize?: number; name?: string; lines?: number; shadow?: boolean; pad?: number; align?: 'left' | 'center'; inL?: number;
} = {}) {
  const u = c.u, nm = o.name ?? 'Node';
  const fillV = fill === 'none' ? { t: 'none' as const } : fill;
  const ex: Partial<ShapeObj> = { ...(o.stroke ? { stroke: o.stroke } : {}), ...(o.shadow ? { shadow: { c: withAlpha('#0f172a', 0.14), x: 0, y: 0.5 * u, blur: 1.6 * u } } : {}) };
  let sh: ShapeObj;
  const kind = o.shape ?? 'rect';
  if (kind === 'ellipse') sh = c.ellipse(x, y, w, h, fillV, nm, ex);
  else if (kind === 'diamond') sh = c.path(x, y, w, h, `M${r2(w / 2)} 0L${r2(w)} ${r2(h / 2)}L${r2(w / 2)} ${r2(h)}L0 ${r2(h / 2)}Z`, fillV, nm, ex);
  else if (kind === 'hex') { const i = Math.min(w * 0.18, h * 0.45); sh = c.path(x, y, w, h, `M${r2(i)} 0H${r2(w - i)}L${r2(w)} ${r2(h / 2)}L${r2(w - i)} ${r2(h)}H${r2(i)}L0 ${r2(h / 2)}Z`, fillV, nm, ex); }
  else sh = c.rect(x, y, w, h, fillV, nm, { radius: kind === 'pill' ? h / 2 : o.r ?? 0, ...ex });
  const bgc = fill === 'none' ? c.pal.bg : fill;
  const col = o.color ?? on(c, bgc);
  const inset = kind === 'diamond' ? 0.2 : kind === 'ellipse' ? 0.15 : kind === 'hex' ? 0.16 : 0;
  const pad = o.pad ?? Math.min(w, h) * 0.1;
  const inL = o.inL ?? 0;
  const tw = w * (1 - 2 * inset) - 2 * pad - inL;
  const th0 = h * (kind === 'diamond' ? 0.5 : 1) - 2 * pad * 0.6;
  const texts: TextObj[] = [];
  const align = o.align ?? 'center';
  const t = T(c, label, x + w * inset + pad + inL, 0, tw, size, col, { name: `${nm} label`, align, lines: o.lines ?? 3, maxH: o.sub ? th0 * 0.6 : th0, ...(o.face ? { face: o.face } : { role: 'head' }) });
  texts.push(t);
  if (o.sub) {
    const s = T(c, o.sub, x + w * inset + pad + inL, 0, tw, o.subSize ?? size * 0.7, col, { name: `${nm} detail`, align, lines: 3, maxH: th0 * 0.45 });
    const gap = size * 0.25, tot = t.h + gap + s.h;
    t.y = r2(y + (h - tot) / 2); s.y = r2(t.y + t.h + gap);
    texts.push(s);
  } else vmid(t, y + h / 2);
  return { sh, texts };
}

/* ---------------- document blocks ---------------- */
/** Paragraph stack (body copy split on '\n'), fitted to [y0, y1]. */
export function paras(c: Ctx, text: string | string[], x: number, w: number, y0: number, y1: number, size: number, color: string, face: Face, o: { gap?: number; anchor?: 'top' | 'middle'; name?: string; align?: 'left' | 'justify' } = {}) {
  const ps = (Array.isArray(text) ? text : text.split('\n')).filter(Boolean);
  return vs(c, x, w, y0, y1, ps.map((s, i) => ({ s, size, color, face, name: `${o.name ?? 'Paragraph'} ${i + 1}`, gap: o.gap ?? 1.4 })), { anchor: o.anchor ?? 'top', align: o.align ?? 'left' });
}
/** Simple table: header row + rows ("a|b|c"), column fractions; returns bottom y. */
export function table(c: Ctx, x: number, y: number, w: number, cols: string[], rows: string[][], fr: number[], th_: Th, o: { size: number; head?: string; headInk?: string; zebra?: string; rowH?: number; line?: string; alignLast?: 'right' | 'left'; bold?: number[] }) {
  const u = c.u, rh = o.rowH ?? o.size * 2.3;
  let cy = y;
  const xs = fr.reduce<number[]>((a, f, i) => [...a, (a[i] ?? 0) + f * w], [0]);
  const pad = 1.4 * u;
  const cell = (s: string, i: number, yy: number, col: string, face: Face, name: string) => {
    const right = i === cols.length - 1 && (o.alignLast ?? 'right') === 'right' && i > 0;
    const t = T(c, s, x + xs[i]! + pad, yy, fr[i]! * w - 2 * pad, o.size, col, { name, face, lines: 1, align: right ? 'right' : 'left' });
    return vmid(t, yy + rh / 2);
  };
  if (o.head) { box(c, x, cy, w, rh, o.head, 'Table header'); }
  const hInk = o.headInk ?? (o.head ? on(c, o.head) : th_.ink);
  cols.forEach((s, i) => cell(s, i, cy, hInk, { ...th_.bf, weight: 700 }, `Column ${i + 1}`));
  cy += rh;
  rows.forEach((r, ri) => {
    if (o.zebra && ri % 2 === 1) box(c, x, cy, w, rh, o.zebra, 'Row band');
    r.forEach((s, i) => cell(s, i, cy, (o.bold ?? []).includes(ri) ? th_.ink : i === 0 ? th_.ink : th_.mut, (o.bold ?? []).includes(ri) ? { ...th_.bf, weight: 700 } : th_.bf, `Row ${ri + 1} cell ${i + 1}`));
    cy += rh;
    hr(c, x, cy, w, o.line ?? th_.line, Math.max(2, 0.12 * u), 'Row line');
  });
  return cy;
}
/** Signature line with caption. */
export function signLine(c: Ctx, x: number, y: number, w: number, cap: string, th_: Th, size: number) {
  hr(c, x, y, w, th_.ink, Math.max(2, 0.12 * c.u), 'Signature line');
  return T(c, cap, x, y + 0.8 * c.u, w, size, th_.mut, { name: 'Signature caption', lines: 1 });
}
/** Icon + text contact row items; returns the texts. */
export function contacts(c: Ctx, k: Copy, x: number, y: number, w: number, size: number, col: string, icol: string, o: { dir?: 'row' | 'col'; gap?: number; align?: 'left' | 'center' } = {}) {
  const items = [
    k.phone ? ['lucide:phone', k.phone] : null, k.email ? ['lucide:mail', k.email] : null,
    k.web ? ['lucide:globe', k.web] : null, k.place ? ['lucide:map-pin', k.place] : null,
  ].filter((v): v is string[] => !!v);
  const out: Obj[] = [];
  const s = size * 1.05, g = o.gap ?? size * 0.6;
  if (o.dir === 'row') {
    const cw = w / Math.max(1, items.length);
    items.forEach(([ic, t], i) => {
      const xx = x + i * cw;
      out.push(c.icon(ic!, xx, y, s, icol, 'Contact icon'));
      out.push(vmid(T(c, t, xx + s + g, y, cw - s - 2 * g, size, col, { name: 'Contact', lines: 1 }), y + s / 2));
    });
    return out;
  }
  let yy = y;
  for (const [ic, t] of items) {
    out.push(c.icon(ic!, x, yy, s, icol, 'Contact icon'));
    const tt = T(c, t, x + s + g, yy, w - s - g, size, col, { name: 'Contact', lines: 2 });
    vmid(tt, yy + s / 2);
    if (tt.h > s) tt.y = yy;
    out.push(tt);
    yy += Math.max(s, tt.h) + g;
  }
  return out;
}
/** Logo-like lockup: small geometric mark + brand name. */
export function mark(c: Ctx, x: number, y: number, s: number, col: string, kind = 0, name = 'Brand mark') {
  const d = [
    pp(rrect(0, 0, s, s, s * 0.24)) + hole(ellPts(s / 2, s / 2, s * 0.22, s * 0.22, 0, 28)),
    pp([[0, s], [s * 0.5, 0], [s, s]]) + hole([[s * 0.3, s * 0.82], [s * 0.7, s * 0.82], [s * 0.5, s * 0.44]]),
    pp(ellPts(s * 0.36, s / 2, s * 0.36, s * 0.36, 0, 28)) + pp(ellPts(s * 0.64, s / 2, s * 0.36, s * 0.36, 0, 28)),
    pp([[0, 0], [s, 0], [s, s * 0.3], [s * 0.3, s * 0.3], [s * 0.3, s], [0, s]]) + pp([[s * 0.45, s * 0.45], [s, s * 0.45], [s, s], [s * 0.45, s]]),
    pp([[s / 2, 0], [s, s / 2], [s / 2, s], [0, s / 2]]) + hole([[s / 2, s * 0.28], [s * 0.72, s / 2], [s / 2, s * 0.72], [s * 0.28, s / 2]]),
  ][kind % 5]!;
  return c.path(x, y, s, s, d, col, name);
}
export function brandLockup(c: Ctx, k: Copy, x: number, y: number, s: number, col: string, ink: string, face: Face, kind = 0) {
  const m = mark(c, x, y, s, col, kind);
  const t = T(c, k.brand ?? '', x + s * 1.35, y, c.W * 0.4, s * 0.62, ink, { name: 'Brand name', face, lines: 1 });
  c.hug(t);
  vmid(t, y + s / 2);
  return [m, t];
}
/** Seeded pick. */
export const pick = <T>(c: Ctx, a: T[]): T => a[Math.floor(c.r() * a.length) % a.length]!;
