/**
 * W5-F product images (2000x2000 e-commerce listing images). Twelve compositions with drop-in product frames
 * (`app: { kind: 'frame' }`): listing hero, feature callouts, size chart, before/after, bundle, spec sheet, lifestyle
 * sticker, comparison, sale burst, ingredients ring, review card, dimensions. Static (labels.still from the pack).
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { fin, photoIn, an, E, T, col, F, hface, mix, alpha, on, pp, rrect, ellPts, lab, parts, frame, burst, starRow, checkD, sparkle, dots, slashes, rulerD, type Box } from './w5f-kit.ts';
import { pill } from './common.ts';

const P = (c: Ctx) => 6 * c.u;
/** Product drop-in frame (rounded) with a soft floor shadow. */
function product(c: Ctx, k: Copy, b: Box, o: { shape?: string; radius?: number; shadow?: boolean; name?: string; hint?: string } = {}) {
  const u = c.u;
  if (o.shadow !== false) c.ellipse(b.x + b.w * 0.1, b.y + b.h - b.h * 0.03, b.w * 0.8, b.h * 0.08, alpha('#000000', 0.14), 'Floor shadow');
  return photoIn(c, b, k, { shape: o.shape ?? 'rect', radius: o.radius ?? 3 * u, name: o.name ?? 'Product frame', ...(o.hint ? { hint: o.hint } : {}) });
}
function brandTop(c: Ctx, k: Copy, x: number, y: number, w: number, col_: string, align: 'left' | 'center' | 'right' = 'left') {
  return k.brand ? T(c, k.brand, x, y, w, 2.6 * c.u, col_, { name: 'Brand', role: 'label', align, lines: 1 }) : null;
}
function badge(c: Ctx, s: string | undefined, x: number, y: number, bg: string, fg: string, size?: number): Obj[] {
  if (!s) return [];
  const [r, t] = pill(c, s, { x, y, size: size ?? 2.6 * c.u, bg, color: fg, name: 'Badge' });
  return [r, t];
}
const priceLine = (c: Ctx, k: Copy, x: number, y: number, w: number, ink: string, muted: string, size: number, align: 'left' | 'center' = 'left') => {
  const out: Obj[] = [];
  if (!k.price) return out;
  const pr = T(c, k.price, x, y, w, size, ink, { name: 'Price', face: F.black(), align, lines: 1 });
  c.hug(pr); out.push(pr);
  if (k.old) {
    const ol = T(c, k.old, pr.x + pr.w + 1.6 * c.u, 0, w * 0.4, size * 0.45, muted, { name: 'Old price', lines: 1, extra: { strike: true } });
    c.hug(ol); ol.y = pr.y + pr.h * 0.6 - ol.h / 2;
    out.push(ol);
    if (align === 'center') { const wAll = ol.x + ol.w - pr.x; const dx = x + (w - wAll) / 2 - pr.x; for (const q of out) q.x += dx; }
  }
  return out;
};

/* 1 */
/** Listing hero: product centred on a soft gradient stage, brand top, name + price below, corner badge. */
export function f5ProdHero(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg({ t: 'radial', cx: 0.5, cy: 0.42, r: 0.75, stops: [{ o: 0, c: mix(pal.bg, '#ffffff', 0.5) }, { o: 1, c: pal.bg2 }] });
  c.ellipse(W * 0.18, H * 0.12, W * 0.64, W * 0.64, alpha(pal.deco, 0.8), 'Stage disc');
  brandTop(c, k, P(c), P(c), W - 2 * P(c), on(pal.ink, pal.bg), 'center');
  product(c, k, { x: W * 0.22, y: H * 0.16, w: W * 0.56, h: H * 0.56 }, { radius: 4 * u });
  { const bd = badge(c, lab(k, 'badge'), W - P(c), P(c) + 6 * u, pal.accent, pal.onAccent, 3 * u); if (bd.length) { const dx = W - P(c) - (bd[0]!.x + bd[0]!.w); for (const q of bd) q.x += dx; } }
  col(c, P(c), W - 2 * P(c), H * 0.76, H - P(c), [
    { s: k.head, size: 6 * u, color: on(pal.ink, pal.bg2), face: hface(c, k), name: 'Product name', lines: 1, align: 'center' },
    { s: k.sub, size: 2.8 * u, color: on(pal.muted, pal.bg2), name: 'Description', lines: 1, align: 'center', gap: 1 },
    (kk: number) => priceLine(c, k, P(c), 0, W - 2 * P(c), on(pal.ink, pal.bg2), on(pal.muted, pal.bg2), 5.4 * u * kk, 'center'),
  ], { align: 'center', anchor: 'middle' });
  fin(c, k, 6000);
}

/* 2 */
/** Feature callouts: product centre, four features (labels.f "a|b|c|d") with leader lines and dots. */
export function f5ProdCallouts(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.surface);
  c.path(0, 0, W, H, dots(W, H, 26, 26, 0.18 * u), alpha(pal.ink, 0.08), 'Dot grid');
  const t = T(c, k.head, P(c), P(c), W - 2 * P(c), 5.6 * u, on(pal.ink, pal.surface), { name: 'Product name', face: hface(c, k), align: 'center', lines: 1 });
  const pb = { x: W * 0.3, y: H * 0.24, w: W * 0.4, h: H * 0.56 };
  product(c, k, pb, { radius: 3 * u });
  const fs = parts(lab(k, 'f') || 'Feature one|Feature two|Feature three|Feature four');
  const pos: [number, number, 'left' | 'right', number, number][] = [
    [P(c), H * 0.3, 'left', pb.x + pb.w * 0.18, pb.y + pb.h * 0.2],
    [W - P(c) - W * 0.22, H * 0.3, 'right', pb.x + pb.w * 0.82, pb.y + pb.h * 0.25],
    [P(c), H * 0.6, 'left', pb.x + pb.w * 0.15, pb.y + pb.h * 0.7],
    [W - P(c) - W * 0.22, H * 0.6, 'right', pb.x + pb.w * 0.85, pb.y + pb.h * 0.72],
  ];
  fs.slice(0, 4).forEach((f, i) => {
    const [x, y, side, dx, dy] = pos[i]!;
    const lt = T(c, f, x, y, W * 0.22, 2.6 * u, on(pal.ink, pal.surface), { name: `Feature ${i + 1}`, role: 'label', align: side === 'left' ? 'right' : 'left', lines: 3 });
    const ly = lt.y + lt.h / 2;
    const lx0 = side === 'left' ? x + W * 0.22 + 1 * u : dx;
    const lx1 = side === 'left' ? dx : x - 1 * u;
    c.rect(Math.min(lx0, lx1), ly - 0.15 * u, Math.abs(lx1 - lx0), 0.3 * u, pal.accent, `Leader ${i + 1}`);
    c.rect(dx - 0.15 * u, Math.min(ly, dy), 0.3 * u, Math.abs(dy - ly), pal.accent, `Leader drop ${i + 1}`);
    c.ellipse(dx - 1.2 * u, dy - 1.2 * u, 2.4 * u, 2.4 * u, pal.accent, `Dot ${i + 1}`, { stroke: { c: '#ffffff', w: 0.5 * u } });
  });
  T(c, k.sub ?? k.brand, P(c), H - P(c) - 3.6 * u, W - 2 * P(c), 2.8 * u, on(pal.muted, pal.surface), { name: 'Footer', align: 'center', lines: 1 });
  void t;
  fin(c, k, 6000);
}

/* 3 */
/** Size chart: table (labels.cols "Size|Chest|Length", labels.rows "S:36:27|M:38:28|…"), small product, ruler. */
export function f5ProdSize(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  T(c, k.kicker ?? 'Size guide', P(c), P(c), W * 0.5, 3 * u, on(pal.accent, pal.bg, 4.6), { name: 'Kicker', role: 'label', lines: 1 });
  T(c, k.head, P(c), P(c) + 5 * u, W * 0.55, 6.4 * u, on(pal.ink, pal.bg), { name: 'Title', face: hface(c, k), lines: 2 });
  product(c, k, { x: W * 0.64, y: P(c), w: W * 0.3, h: W * 0.3 }, { radius: 3 * u, shadow: false });
  const cols = parts(lab(k, 'cols') || 'Size|Chest|Length');
  const rows = parts(lab(k, 'rows') || 'S:36:27|M:38:28|L:40:29|XL:42:30').map((r) => r.split(':'));
  const tx = P(c), ty = H * 0.4, tw = W - 2 * P(c), rh = Math.min(9 * u, (H * 0.48) / (rows.length + 1));
  const cw = tw / cols.length;
  c.rect(tx, ty, tw, rh, pal.accent, 'Table header', { radius: 1.6 * u });
  cols.forEach((h, j) => { const t = T(c, h, tx + j * cw, 0, cw, 3 * u, pal.onAccent, { name: `Header ${j + 1}`, role: 'label', align: 'center', lines: 1 }); t.y = ty + (rh - t.h) / 2; });
  rows.forEach((r, i) => {
    const y = ty + (i + 1) * rh;
    if (i % 2 === 0) c.rect(tx, y, tw, rh, alpha(pal.deco, 0.9), `Row ${i + 1} band`);
    r.forEach((v, j) => { const t = T(c, v, tx + j * cw, 0, cw, 3.4 * u, on(pal.ink, pal.bg), { name: `Cell ${i + 1}-${j + 1}`, align: 'center', lines: 1, ...(j === 0 ? { face: F.black() } : {}) }); t.y = y + (rh - t.h) / 2; });
  });
  const ry = ty + (rows.length + 1) * rh + 3 * u;
  if (ry + 4 * u < H - P(c) - 4 * u) c.path(tx, ry, tw, 4 * u, rulerD(tw, 4 * u, 40), alpha(pal.ink, 0.35), 'Ruler');
  T(c, k.note ?? 'Measurements in inches.', tx, H - P(c) - 3.4 * u, tw, 2.6 * u, on(pal.muted, pal.bg), { name: 'Note', lines: 1 });
  fin(c, k, 6000);
}

/* 4 */
/** Before / after: two frames split by a handle with arrows, labels, title band at the bottom. */
export function f5ProdBeforeAfter(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const band = pal.dark ? pal.bg : pal.ink;
  c.bg(band);
  const ph = H * 0.8;
  frame(c, 0, 0, W / 2, ph, 'rect', lab(k, 'photo') || undefined, { name: 'Before frame' });
  frame(c, W / 2, 0, W / 2, ph, 'rect', lab(k, 'photo2') || lab(k, 'photo') || undefined, { name: 'After frame' });
  c.rect(W / 2 - 0.4 * u, 0, 0.8 * u, ph, '#ffffff', 'Divider');
  const D = 10 * u;
  c.ellipse(W / 2 - D / 2, ph / 2 - D / 2, D, D, '#ffffff', 'Handle', { shadow: { c: alpha('#000000', 0.3), x: 0, y: 0.5 * u, blur: 2 * u } });
  c.path(W / 2 - D * 0.32, ph / 2 - D * 0.16, D * 0.64, D * 0.32, pp([[0, D * 0.16], [D * 0.2, 0], [D * 0.2, D * 0.32]]) + pp([[D * 0.64, D * 0.16], [D * 0.44, 0], [D * 0.44, D * 0.32]]), pal.ink, 'Handle arrows');
  badge(c, lab(k, 'before') || 'Before', P(c), P(c), alpha('#000000', 0.72), '#ffffff');
  const ab = badge(c, lab(k, 'after') || 'After', W - P(c), P(c), pal.accent, pal.onAccent);
  if (ab.length) { const dx = W - P(c) - (ab[0]!.x + ab[0]!.w); for (const q of ab) q.x += dx; }
  col(c, P(c), W - 2 * P(c), ph + 2 * u, H - 2 * u, [
    { s: k.head, size: 5.6 * u, color: on('#ffffff', band), face: hface(c, k), name: 'Title', lines: 1 },
    { s: k.sub, size: 2.8 * u, color: mix('#ffffff', band, 0.25), name: 'Description', lines: 1, gap: 0.6 },
  ], { align: 'center', anchor: 'middle' });
  fin(c, k, 6000);
}

/* 5 */
/** Bundle: one large + two small product frames joined by plus signs, bundle price tag. */
export function f5ProdBundle(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  c.rect(0, H * 0.62, W, H * 0.38, pal.deco, 'Floor band');
  T(c, k.kicker ?? 'Bundle', P(c), P(c), W - 2 * P(c), 3 * u, on(pal.accent, pal.bg, 4.6), { name: 'Kicker', role: 'label', align: 'center', lines: 1 });
  T(c, k.head, P(c), P(c) + 5 * u, W - 2 * P(c), 6.4 * u, on(pal.ink, pal.bg), { name: 'Title', face: hface(c, k), align: 'center', lines: 1 });
  const s = W * 0.235, gy = H * 0.3;
  const xs = [P(c) + 1 * u, (W - s) / 2, W - P(c) - 1 * u - s];
  const hints = [lab(k, 'photo'), lab(k, 'photo2') || lab(k, 'photo'), lab(k, 'photo3') || lab(k, 'photo')];
  xs.forEach((x, i) => {
    c.rect(x - 1 * u, gy - 1 * u, s + 2 * u, s + 2 * u, '#ffffff', `Tile ${i + 1}`, { radius: 3 * u, shadow: { c: alpha('#000000', 0.12), x: 0, y: 0.8 * u, blur: 2.4 * u } });
    product(c, k, { x, y: gy, w: s, h: s }, { radius: 2.4 * u, shadow: false, name: `Product ${i + 1} frame`, hint: hints[i] || undefined });
    if (i < 2) {
      const px = x + s + ((xs[i + 1]! - x - s) - 6 * u) / 2;
      c.path(px, gy + s / 2 - 3 * u, 6 * u, 6 * u, plus(6 * u), pal.accent, `Plus ${i + 1}`);
    }
  });
  const names = parts(lab(k, 'names'));
  names.slice(0, 3).forEach((n, i) => T(c, n, xs[i]! - 1 * u, gy + s + 2.4 * u, s + 2 * u, 2.6 * u, on(pal.ink, pal.deco), { name: `Item ${i + 1}`, align: 'center', lines: 2 }));
  const ty = H - P(c) - 12 * u;
  const pl = priceLine(c, k, P(c), ty, W - 2 * P(c), on(pal.ink, pal.deco), on(pal.muted, pal.deco), 7 * u, 'center');
  void pl;
  const sv = lab(k, 'save');
  if (sv) { const bd = badge(c, sv, W - P(c), ty - 9 * u, pal.accent, pal.onAccent, 3 * u); const dx = W - P(c) - (bd[0]!.x + bd[0]!.w); for (const q of bd) q.x += dx; }
  fin(c, k, 6000);
}
const plus = (s: number) => { const t = s * 0.28; return pp([[(s - t) / 2, 0], [(s + t) / 2, 0], [(s + t) / 2, (s - t) / 2], [s, (s - t) / 2], [s, (s + t) / 2], [(s + t) / 2, (s + t) / 2], [(s + t) / 2, s], [(s - t) / 2, s], [(s - t) / 2, (s + t) / 2], [0, (s + t) / 2], [0, (s - t) / 2], [(s - t) / 2, (s - t) / 2]]); };

/* 6 */
/** Spec sheet: product left on a tinted panel, spec rows right (labels.specs "Battery:30 h|…", k.icons). */
export function f5ProdSpecs(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.surface);
  c.rect(0, 0, W * 0.48, H, pal.deco, 'Product panel');
  product(c, k, { x: W * 0.06, y: H * 0.22, w: W * 0.36, h: W * 0.36 * 1.2 }, { radius: 3 * u });
  const x = W * 0.54, w = W - x - P(c);
  T(c, k.kicker, x, P(c) + 2 * u, w, 3 * u, on(pal.accent, pal.surface, 4.6), { name: 'Kicker', role: 'label', lines: 1 });
  const ht = T(c, k.head, x, P(c) + 7 * u, w, 6.4 * u, on(pal.ink, pal.surface), { name: 'Title', face: hface(c, k), lines: 2 });
  const specs = parts(lab(k, 'specs')).map((s) => s.split(':'));
  const icons = k.icons ?? [];
  let y = ht.y + ht.h + 5 * u;
  const rh = Math.min(13 * u, (H - P(c) - 12 * u - y) / Math.max(1, specs.length));
  specs.forEach(([l, v], i) => {
    c.rect(x, y, w, 0.25 * u, alpha(pal.ink, 0.12), `Spec rule ${i + 1}`);
    if (icons[i]) c.icon(icons[i]!, x, y + (rh - 5 * u) / 2, 5 * u, pal.accent, `Spec icon ${i + 1}`);
    const tx = x + (icons[i] ? 7.4 * u : 0);
    const lt = T(c, l, tx, 0, w * 0.5, 2.6 * u, on(pal.muted, pal.surface), { name: `Spec label ${i + 1}`, role: 'label', lines: 1 });
    const vt = T(c, v, tx, 0, w - (tx - x), 4 * u, on(pal.ink, pal.surface), { name: `Spec value ${i + 1}`, face: F.black(), lines: 1 });
    lt.y = y + (rh - lt.h - vt.h) / 2; vt.y = lt.y + lt.h;
    y += rh;
  });
  priceLine(c, k, x, H - P(c) - 7 * u, w, on(pal.ink, pal.surface), on(pal.muted, pal.surface), 6 * u);
  brandTop(c, k, P(c), P(c), W * 0.4, on(pal.ink, pal.deco));
  fin(c, k, 6000);
}

/* 7 */
/** Lifestyle: full photo with a round price sticker and a name card in the corner. */
export function f5ProdLifestyle(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.ink);
  photoIn(c, { x: 0, y: 0, w: W, h: H }, k, { name: 'Product photo frame' });
  const D = 26 * u;
  c.path(W - P(c) - D, P(c), D, D, burst(D, D, 24, 0.92), pal.accent, 'Price sticker', { shadow: { c: alpha('#000000', 0.3), x: 0, y: 0.6 * u, blur: 2 * u } });
  const pt = T(c, k.price, W - P(c) - D + D * 0.12, 0, D * 0.76, 7.2 * u, pal.onAccent, { name: 'Price', face: F.black(), align: 'center', lines: 1 });
  const pk = lab(k, 'priceLabel') ? T(c, lab(k, 'priceLabel'), W - P(c) - D + D * 0.15, 0, D * 0.7, 2.4 * u, pal.onAccent, { name: 'Price label', role: 'label', align: 'center', lines: 1 }) : null;
  const hh = pt.h + (pk ? pk.h : 0); pt.y = P(c) + (D - hh) / 2; if (pk) pk.y = pt.y + pt.h;
  const cw = W * 0.56, cx = P(c), cyB = H - P(c);
  const card = c.rect(cx, cyB - 30 * u, cw, 30 * u, pal.surface, 'Name card', { radius: 2.4 * u, shadow: { c: alpha('#000000', 0.25), x: 0, y: 0.8 * u, blur: 3 * u } });
  const res = col(c, cx + 4 * u, cw - 8 * u, cyB - 27 * u, cyB - 3 * u, [
    { s: k.brand, size: 2.6 * u, color: on(pal.accent, pal.surface, 4.6), role: 'label', name: 'Brand', lines: 1 },
    { s: k.head, size: 6 * u, color: on(pal.ink, pal.surface), face: hface(c, k), name: 'Product name', lines: 2, gap: 0.6 },
    { s: k.sub, size: 2.8 * u, color: on(pal.muted, pal.surface), name: 'Description', lines: 2, gap: 0.8 },
  ], { anchor: 'middle' });
  card.y = res.top - 3 * u; card.h = res.bottom - res.top + 6 * u;
  fin(c, k, 6000);
}

/* 8 */
/** Comparison: product top, "ours vs others" checklist (labels.rows "Feature:1:0|…"). */
export function f5ProdCompare(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  T(c, k.head, P(c), P(c), W - 2 * P(c), 6 * u, on(pal.ink, pal.bg), { name: 'Title', face: hface(c, k), align: 'center', lines: 1 });
  product(c, k, { x: W * 0.36, y: P(c) + 10 * u, w: W * 0.28, h: W * 0.28 }, { radius: 3 * u });
  const rows = parts(lab(k, 'rows')).map((r) => r.split(':'));
  const tx = P(c) + 2 * u, tw = W - 2 * tx, ty = H * 0.46;
  const c1 = tw * 0.56, c2 = tw * 0.22;
  const rh = Math.min(9 * u, (H - P(c) - 9 * u - ty) / (rows.length + 1));
  const heads = [lab(k, 'us') || 'Ours', lab(k, 'them') || 'Others'];
  c.rect(tx + c1, ty - 2 * u, c2, (rows.length + 1) * rh + 2 * u, pal.accent, 'Our column', { radius: 2.4 * u });
  heads.forEach((h, j) => { const t = T(c, h, tx + c1 + j * c2, ty, c2, 3 * u, j ? on(pal.muted, pal.bg) : pal.onAccent, { name: `Column ${j + 1}`, role: 'label', align: 'center', lines: 1 }); void t; });
  rows.forEach(([f, a, b2], i) => {
    const y = ty + (i + 1) * rh;
    c.rect(tx, y - 0.8 * u, c1, 0.25 * u, alpha(pal.ink, 0.15), `Row rule ${i + 1}`);
    T(c, f, tx, y + 1 * u, c1 - 2 * u, 3.2 * u, on(pal.ink, pal.bg), { name: `Feature ${i + 1}`, lines: 1 });
    [a, b2].forEach((v, j) => {
      const s = 4.6 * u, x = tx + c1 + j * c2 + (c2 - s) / 2;
      const ok = v === '1';
      c.path(x, y + 0.6 * u, s, s, ok ? checkD(s) : crossD(s), j === 0 ? pal.onAccent : ok ? on(pal.accent, pal.bg, 3) : alpha(pal.muted, 0.7), `Mark ${i + 1}-${j + 1}`);
    });
  });
  brandTop(c, k, P(c), H - P(c) - 3.6 * u, W - 2 * P(c), on(pal.muted, pal.bg), 'center');
  fin(c, k, 6000);
}
const crossD = (s: number, t = 0.14) => { const a = s * t; return pp([[a, 0], [s / 2, s / 2 - a], [s - a, 0], [s, a], [s / 2 + a, s / 2], [s, s - a], [s - a, s], [s / 2, s / 2 + a], [a, s], [0, s - a], [s / 2 - a, s / 2], [0, a]]); };

/* 9 */
/** Sale: product on a bold colour with stripes, discount burst, old/new price, name. */
export function f5ProdSale(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = pal.accent, ink = pal.onAccent;
  c.bg(bg);
  c.path(0, 0, W, H, slashes(W, H, 30, 0.12), alpha(ink, 0.08), 'Stripes');
  c.ellipse(W * 0.14, H * 0.1, W * 0.72, W * 0.72, alpha(mix(bg, '#ffffff', 0.5), 0.35), 'Halo');
  product(c, k, { x: W * 0.24, y: H * 0.14, w: W * 0.52, h: W * 0.52 }, { radius: 4 * u });
  const D = 30 * u;
  c.path(W - P(c) - D, P(c), D, D, burst(D, D, 18, 0.84), pal.ink === ink ? pal.bg : pal.ink, 'Discount burst', { rot: 8 });
  const ot = T(c, k.off, W - P(c) - D + D * 0.14, 0, D * 0.72, 9 * u, on(pal.bg, pal.ink === ink ? pal.bg : pal.ink), { name: 'Discount', face: F.black(), align: 'center', lines: 1, extra: { rot: 8 } });
  ot.y = P(c) + (D - ot.h) / 2;
  col(c, P(c), W - 2 * P(c), H * 0.74, H - P(c), [
    { s: k.head, size: 6.4 * u, color: ink, face: hface(c, k, F.black()), name: 'Product name', lines: 1, align: 'center' },
    (kk: number) => priceLine(c, k, P(c), 0, W - 2 * P(c), ink, ink, 6.4 * u * kk, 'center'),
  ], { align: 'center', anchor: 'middle' });
  fin(c, k, 6000);
}

/* 10 */
/** Ingredients / materials ring: product centre, items around it (labels.ing "Aloe|Oat|…", k.icons). */
export function f5ProdIngredients(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  T(c, k.head, P(c), P(c), W - 2 * P(c), 6 * u, on(pal.ink, pal.bg), { name: 'Title', face: hface(c, k), align: 'center', lines: 1 });
  const cx = W / 2, cy = H * 0.5, R = W * 0.28;
  c.ellipse(cx - R, cy - R, 2 * R, 2 * R, { t: 'none' } as never, 'Orbit', { stroke: { c: alpha(pal.accent, 0.45), w: 0.4 * u, dash: [2 * u, 1.6 * u] } as never });
  const pb = { x: cx - W * 0.17, y: cy - W * 0.2, w: W * 0.34, h: W * 0.4 };
  product(c, k, pb, { radius: 3 * u });
  const ing = parts(lab(k, 'ing'));
  const icons = k.icons ?? [];
  const n = Math.min(6, ing.length);
  for (let i = 0; i < n; i++) {
    const a = -Math.PI / 2 + (i / n) * Math.PI * 2 + Math.PI / n;
    const x = cx + Math.cos(a) * R, y = cy + Math.sin(a) * R;
    const D = 11 * u;
    c.ellipse(x - D / 2, y - D / 2, D, D, pal.surface, `Ingredient disc ${i + 1}`, { stroke: { c: pal.accent, w: 0.4 * u }, shadow: { c: alpha('#000000', 0.12), x: 0, y: 0.5 * u, blur: 1.6 * u } });
    if (icons[i]) c.icon(icons[i]!, x - D * 0.28, y - D * 0.28, D * 0.56, pal.accent, `Ingredient icon ${i + 1}`);
    const below = Math.sin(a) > -0.2;
    const lbl = T(c, ing[i], x - 15 * u, below ? y + D / 2 + 0.8 * u : y - D / 2 - 4.4 * u, 30 * u, 2.6 * u, on(pal.ink, pal.surface), { name: `Ingredient ${i + 1}`, role: 'label', align: 'center', lines: 1, extra: { bgBox: { c: pal.surface, pad: 0.8 * u, radius: 0.8 * u } } });
    c.hug(lbl, 1);
  }
  T(c, k.sub, P(c), H - P(c) - 3.4 * u, W - 2 * P(c), 2.8 * u, on(pal.muted, pal.bg), { name: 'Description', align: 'center', lines: 1 });
  fin(c, k, 6000);
}

/* 11 */
/** Review: product left, stars + rating number, review quote card, reviewer. */
export function f5ProdReview(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg2);
  product(c, k, { x: P(c), y: H * 0.14, w: W * 0.44, h: H * 0.6 }, { radius: 4 * u });
  const x = W * 0.54, w = W - x - P(c);
  const s = 5 * u;
  c.path(x, H * 0.16, s * 5 + s * 0.3 * 4, s, starRow(5, s, s * 0.3), on(pal.accent2, pal.bg2, 2.4), 'Stars');
  const rt = T(c, lab(k, 'rating') || '4.9', x, H * 0.16 + s + 2 * u, w, 16 * u, on(pal.ink, pal.bg2), { name: 'Rating', face: F.black(), lines: 1 });
  T(c, lab(k, 'count'), x, rt.y + rt.h, w, 2.6 * u, on(pal.muted, pal.bg2), { name: 'Review count', role: 'label', lines: 1 });
  const cy = H * 0.52, ch = H * 0.3;
  const card = c.rect(x - 2 * u, cy, w + 2 * u, ch, pal.surface, 'Review card', { radius: 2.4 * u, shadow: { c: alpha('#000000', 0.12), x: 0, y: 0.6 * u, blur: 2 * u } });
  const res = col(c, x + 2 * u, w - 4 * u, cy + 3 * u, cy + ch - 3 * u, [
    { s: k.quote ? `“${k.quote}”` : undefined, size: 3.6 * u, color: on(pal.ink, pal.surface), face: hface(c, k, F.serifI()), name: 'Quote', lines: 4 },
    { s: k.author, size: 2.6 * u, color: on(pal.muted, pal.surface), role: 'label', name: 'Reviewer', lines: 1, gap: 1.4 },
  ], { anchor: 'middle' });
  card.y = res.top - 3 * u; card.h = res.bottom - res.top + 6 * u;
  col(c, P(c), W - 2 * P(c), H * 0.82, H - P(c), [
    { s: k.head, size: 5 * u, color: on(pal.ink, pal.bg2), face: hface(c, k), name: 'Product name', lines: 1 },
    { s: k.brand, size: 2.6 * u, color: on(pal.muted, pal.bg2), role: 'label', name: 'Brand', lines: 1, gap: 0.6 },
  ], { anchor: 'middle' });
  fin(c, k, 6000);
}

/* 12 */
/** Dimensions: product frame with width / height / depth lines (labels.w, labels.h, labels.d). */
export function f5ProdDims(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.surface);
  c.path(0, 0, W, H, gridD2(W, H, 20, alpha(pal.ink, 0.05), c), alpha(pal.ink, 0.06), 'Blueprint grid');
  T(c, k.head, P(c), P(c), W - 2 * P(c), 5.6 * u, on(pal.ink, pal.surface), { name: 'Title', face: hface(c, k), lines: 1 });
  const pb = { x: W * 0.22, y: H * 0.2, w: W * 0.5, h: H * 0.56 };
  product(c, k, pb, { radius: 2 * u, shadow: false });
  const ink = on(pal.accent, pal.surface, 4.6), t = 0.3 * u;
  // width line under
  const wy = pb.y + pb.h + 4 * u;
  c.rect(pb.x, wy, pb.w, t, ink, 'Width line');
  c.rect(pb.x, wy - 1.5 * u, t, 3 * u, ink, 'Width tick 1'); c.rect(pb.x + pb.w - t, wy - 1.5 * u, t, 3 * u, ink, 'Width tick 2');
  const wt = T(c, lab(k, 'w') || '40 cm', pb.x, wy + 1.4 * u, pb.w, 3.2 * u, ink, { name: 'Width', role: 'label', align: 'center', lines: 1 });
  void wt;
  // height line right
  const hx = pb.x + pb.w + 4 * u;
  c.rect(hx, pb.y, t, pb.h, ink, 'Height line');
  c.rect(hx - 1.5 * u, pb.y, 3 * u, t, ink, 'Height tick 1'); c.rect(hx - 1.5 * u, pb.y + pb.h - t, 3 * u, t, ink, 'Height tick 2');
  T(c, lab(k, 'h') || '60 cm', hx + 2 * u, pb.y + pb.h / 2 - 2 * u, W - hx - 2 * u - P(c), 3.2 * u, ink, { name: 'Height', role: 'label', lines: 1 });
  if (lab(k, 'd')) T(c, `Depth ${lab(k, 'd')}`, P(c), H - P(c) - 9 * u, W * 0.5, 2.8 * u, on(pal.muted, pal.surface), { name: 'Depth', role: 'label', lines: 1 });
  T(c, k.sub ?? k.brand, P(c), H - P(c) - 4 * u, W - 2 * P(c), 2.8 * u, on(pal.muted, pal.surface), { name: 'Description', lines: 1 });
  fin(c, k, 6000);
}
function gridD2(w: number, h: number, n: number, _c: string, c: Ctx) { let d = ''; const s = w / n, t = Math.max(2, c.u * 0.12); for (let i = 1; i < n; i++) { d += pp([[i * s, 0], [i * s + t, 0], [i * s + t, h], [i * s, h]]); d += pp([[0, i * s], [w, i * s], [w, i * s + t], [0, i * s + t]]); } return d; }

void an; void E; void rrect; void ellPts; void sparkle;
