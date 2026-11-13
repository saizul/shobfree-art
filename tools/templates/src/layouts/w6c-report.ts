/**
 * W6-C report covers (A4): Glass, Year, Mesh, Strips, Stairs, Arch, Sunburst, Index, Ribbon, Mosaic, Diagonal, Crest.
 * Copy: kicker = report type, head = title, sub, brand = organisation, date, labels.by (prepared by), labels.ed (edition),
 * labels.photo (photo theme), labels.n (index number), labels.th / labels.st (theme + type style).
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  type Th, th, on, read, H, B, L, N, T, rr, ring, frame, mix, withAlpha, hr, vr, lab, mesh, ribbonD, ringsD, raysD, stairsD, archD, dotsD, lin, softShadow, vmid, initials, r2,
} from './w6c-kit.ts';

const hint = (k: Copy) => lab(k, 'photo') || undefined;
/** Meta row: three label/value pairs (organisation, prepared by, date). */
function meta(c: Ctx, t: Th, k: Copy, x: number, y: number, w: number, o: { col?: string; mut?: string; rule?: string; align?: 'left' | 'center' } = {}) {
  const u = c.u, cw = w / 3;
  if (o.rule !== 'none') hr(c, x, y, w, o.rule ?? t.line, Math.max(3, 0.12 * u));
  [['Organisation', k.brand], ['Prepared by', lab(k, 'by')], ['Date', k.date]].forEach(([a, b], i) => {
    L(c, t, a, x + i * cw, y + 1.6 * u, cw - 2 * u, 1.3 * u, o.mut ?? t.mut, { name: 'Meta label', align: o.align ?? 'left' });
    T(c, b ?? '', x + i * cw, y + 4 * u, cw - 2 * u, 1.7 * u, o.col ?? t.ink, { face: t.bb, lines: 2, name: 'Meta value', align: o.align ?? 'left' });
  });
}
function mark(c: Ctx, t: Th, k: Copy, x: number, y: number, col: string, mk: string, align: 'left' | 'right' | 'center' = 'left') {
  const u = c.u, s = 2.6 * u;
  const tx = T(c, k.brand ?? '', 0, 0, c.W * 0.5, 1.8 * u, col, { face: t.bb, lines: 1, name: 'Organisation' });
  c.hug(tx, 2);
  const total = s * 1.5 + tx.w, x0 = align === 'right' ? x - total : align === 'center' ? x - total / 2 : x;
  c.drop(tx);
  c.path(x0, y, s, s, `M${r2(s / 2)} 0L${r2(s)} ${r2(s / 2)}L${r2(s / 2)} ${r2(s)}L0 ${r2(s / 2)}Z`, mk, 'Logo mark');
  tx.x = r2(x0 + s * 1.5); tx.y = r2(y + s / 2 - tx.h / 2);
  c.add(tx);
}

/* Glass — full-bleed photo, frosted glass title panel. */
export function r6Glass(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u;
  const p = c.photoBg(0, 0, c.W, c.H, hint(k));
  if (!p) mesh(c, 0, 0, c.W, c.H, [t.acc, t.acc2], { a: 0.8 });
  rr(c, 0, 0, c.W, 18 * u, lin(180, withAlpha('#000000', 0.55), withAlpha('#000000', 0)), 'Top shade');
  mark(c, t, k, 8 * u, 7 * u, '#ffffff', '#ffffff');
  const pw = c.W - 16 * u, py = c.H * 0.5;
  const f = t.dark ? mix(t.bg, '#000000', 0.1) : mix(t.bg, '#ffffff', 0.4);
  rr(c, 8 * u, py, pw, c.H - py - 8 * u, withAlpha(f, 0.9), 'Glass panel', 2.4 * u, { stroke: { c: withAlpha('#ffffff', 0.7), w: 0.12 * u }, ...softShadow(c, 0.2, 1.4) });
  const tg = on(t, f);
  L(c, tg, k.kicker, 14 * u, py + 7 * u, pw - 12 * u, 1.5 * u, tg.accT, { name: 'Kicker' });
  const h = H(c, tg, k.head, 14 * u, py + 11 * u, pw - 12 * u, 6.4 * u, tg.ink, { lines: 3, name: 'Title' });
  if (k.sub) B(c, tg, k.sub, 14 * u, h.y + h.h + 2.4 * u, pw - 24 * u, 1.9 * u, tg.mut, { lines: 3, name: 'Subtitle' });
  meta(c, tg, k, 14 * u, c.H - 26 * u, pw - 12 * u);
}

/* Year — giant stacked year, half outline; thin editorial rules. */
export function r6Year(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, yr = (k.date ?? '2027').replace(/\D/g, '').slice(-4) || '2027';
  mark(c, t, k, 8 * u, 8 * u, t.ink, t.acc);
  L(c, t, lab(k, 'ed'), c.W * 0.5, 8.6 * u, c.W * 0.5 - 8 * u, 1.4 * u, t.mut, { align: 'right', name: 'Edition' });
  const a = N(c, t, yr.slice(0, 2), 6 * u, 16 * u, c.W - 12 * u, 46 * u, t.ink, { name: 'Year top' });
  const b = N(c, t, yr.slice(2), 6 * u, a.y + a.h * 0.86, c.W - 12 * u, 46 * u, t.accT, { name: 'Year bottom' });
  a.hollow = true; a.stroke = { c: t.ink, w: 0.22 * u };
  c.overlapOk.add(a.id); c.overlapOk.add(b.id);
  const y0 = Math.max(b.y + b.h + 4 * u, c.H * 0.66);
  hr(c, 8 * u, y0, c.W - 16 * u, t.ink, 0.3 * u);
  L(c, t, k.kicker, 8 * u, y0 + 3 * u, c.W * 0.35, 1.5 * u, t.accT, { name: 'Kicker' });
  const h = H(c, t, k.head, c.W * 0.38, y0 + 2.4 * u, c.W * 0.62 - 8 * u, 4.6 * u, t.ink, { lines: 3, name: 'Title' });
  if (k.sub) B(c, t, k.sub, c.W * 0.38, h.y + h.h + 2 * u, c.W * 0.62 - 8 * u, 1.8 * u, t.mut, { lines: 3, name: 'Subtitle' });
  meta(c, t, k, 8 * u, c.H - 18 * u, c.W - 16 * u);
}

/* Mesh — gradient-mesh field, big title top, glass meta strip. */
export function r6Mesh(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u;
  mesh(c, 0, 0, c.W, c.H, [t.acc, t.acc2, t.acc3], { a: 0.9, k: 0.85, dim: t.bg, dimK: t.dark ? 0.55 : 0.3 });
  c.circle(c.W * 0.72, c.H * 0.52, 16 * u, lin(135, withAlpha('#ffffff', 0.55), withAlpha('#ffffff', 0.05)), 'Glass orb', { stroke: { c: withAlpha('#ffffff', 0.6), w: 0.12 * u } });
  mark(c, t, k, 8 * u, 8 * u, t.ink, t.ink);
  L(c, t, k.kicker, 8 * u, 22 * u, c.W - 16 * u, 1.5 * u, t.ink, { name: 'Kicker' });
  const h = H(c, t, k.head, 8 * u, 26 * u, c.W - 20 * u, 8 * u, t.ink, { lines: 3, name: 'Title' });
  if (k.sub) B(c, t, k.sub, 8 * u, h.y + h.h + 2.6 * u, c.W * 0.62, 2 * u, t.ink, { lines: 3, name: 'Subtitle' });
  const f = t.dark ? mix(t.bg, '#000000', 0.2) : mix(t.bg, '#ffffff', 0.55);
  rr(c, 8 * u, c.H - 26 * u, c.W - 16 * u, 18 * u, withAlpha(f, 0.85), 'Glass strip', 2 * u, { stroke: { c: withAlpha('#ffffff', 0.7), w: 0.1 * u } });
  meta(c, on(t, f), k, 12 * u, c.H - 23.5 * u, c.W - 24 * u, { rule: 'none' });
}

/* Strips — one photo sliced into staggered vertical strips. */
export function r6Strips(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, n = 4, g = 1.2 * u, x0 = 8 * u, w = c.W - 16 * u, sw = (w - (n - 1) * g) / n;
  c.bg(t.acc3);
  const tb = on(t, t.acc3);
  mark(c, tb, k, 8 * u, 8 * u, tb.ink, t.acc);
  for (let i = 0; i < n; i++) {
    const off = [6, 0, 10, 3][i]! * u;
    frame(c, x0 + i * (sw + g), 18 * u + off, sw, 58 * u, 'rect', hint(k), { name: 'Photo strip' });
  }
  L(c, tb, k.kicker, 8 * u, 92 * u, w, 1.5 * u, tb.accT, { name: 'Kicker' });
  const h = H(c, tb, k.head, 8 * u, 96 * u, w, 5.6 * u, tb.ink, { lines: 2, name: 'Title' });
  if (k.sub) B(c, tb, k.sub, 8 * u, h.y + h.h + 2 * u, w * 0.8, 1.8 * u, tb.mut, { lines: 2, name: 'Subtitle' });
  meta(c, tb, k, 8 * u, c.H - 17 * u, w);
}

/* Stairs — rising bar skyline with top faces (an abstract growth chart). */
export function r6Stairs(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u;
  mark(c, t, k, 8 * u, 8 * u, t.ink, t.acc);
  L(c, t, k.kicker, 8 * u, 20 * u, c.W - 16 * u, 1.5 * u, t.accT, { name: 'Kicker' });
  const h = H(c, t, k.head, 8 * u, 24 * u, c.W - 20 * u, 6 * u, t.ink, { lines: 3, name: 'Title' });
  if (k.sub) B(c, t, k.sub, 8 * u, h.y + h.h + 2.4 * u, c.W * 0.7, 1.9 * u, t.mut, { lines: 3, name: 'Subtitle' });
  const vals = [0.22, 0.3, 0.36, 0.48, 0.55, 0.7, 0.86, 1];
  const bx = 8 * u, bw = c.W - 16 * u, bh = 52 * u, by = c.H - 24 * u - bh, n = vals.length, gap = 0.25, cw = bw / (n + (n - 1) * gap), d = cw * 0.35;
  vals.forEach((v, i) => {
    const x = bx + i * cw * (1 + gap), hh = v * (bh - d), y = by + bh - hh;
    const col = mix(t.acc, t.bg, 0.55 - (i / n) * 0.55);
    c.path(x, y - d, cw + d, d, `M0 ${r2(d)}L${r2(d)} 0H${r2(cw + d)}L${r2(cw)} ${r2(d)}Z`, mix(col, '#ffffff', 0.35), 'Column top');
    c.path(x + cw, y - d, d, hh + d, `M0 ${r2(d)}L${r2(d)} 0V${r2(hh)}L0 ${r2(hh + d)}Z`, mix(col, '#000000', 0.25), 'Column side');
    c.rect(x, y, cw, hh, col, 'Column');
  });
  meta(c, t, k, 8 * u, c.H - 18 * u, c.W - 16 * u);
}

/* Arch — editorial arch window photo, serif title above. */
export function r6Arch(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u;
  mark(c, t, k, c.W / 2, 8 * u, t.ink, t.acc, 'center');
  L(c, t, k.kicker, 8 * u, 18 * u, c.W - 16 * u, 1.5 * u, t.accT, { align: 'center', name: 'Kicker' });
  const h = H(c, t, k.head, 10 * u, 22 * u, c.W - 20 * u, 7.2 * u, t.ink, { lines: 3, align: 'center', name: 'Title' });
  const aw = c.W * 0.56, ay = h.y + h.h + 6 * u, ah = c.H - 30 * u - ay;
  c.path((c.W - aw) / 2 - 2 * u, ay - 2 * u, aw + 4 * u, ah + 4 * u, archD(aw + 4 * u, ah + 4 * u), { t: 'none' }, 'Arch outline', { stroke: { c: t.acc, w: 0.16 * u } });
  frame(c, (c.W - aw) / 2, ay, aw, ah, 'arch', hint(k), { name: 'Cover photo' });
  if (k.sub) B(c, t, k.sub, 14 * u, c.H - 26 * u, c.W - 28 * u, 1.8 * u, t.mut, { lines: 2, align: 'center', name: 'Subtitle' });
  L(c, t, [lab(k, 'by'), k.date].filter(Boolean).join('   ·   '), 8 * u, c.H - 14 * u, c.W - 16 * u, 1.3 * u, t.mut, { align: 'center', name: 'Meta' });
}

/* Sunburst — concentric rings over fine rays, gold on deep colour. */
export function r6Sunburst(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, R = 34 * u, cy = 46 * u;
  c.path(0, 0, c.W, cy + R * 0.2, raysD(c.W, cy + R * 0.2, 28, 0.35), withAlpha(t.acc, 0.12), 'Rays');
  c.path(c.W / 2 - R, cy - R, 2 * R, 2 * R, ringsD(R, 8, 0.25 * u), withAlpha(t.acc, 0.8), 'Rings');
  c.circle(c.W / 2, cy, R * 0.32, t.acc, 'Sun');
  mark(c, t, k, c.W / 2, 7 * u, t.ink, t.acc, 'center');
  L(c, t, k.kicker, 8 * u, cy + R + 8 * u, c.W - 16 * u, 1.5 * u, t.accT, { align: 'center', name: 'Kicker' });
  const h = H(c, t, k.head, 10 * u, cy + R + 12 * u, c.W - 20 * u, 6 * u, t.ink, { lines: 3, align: 'center', name: 'Title' });
  if (k.sub) B(c, t, k.sub, 16 * u, h.y + h.h + 2.4 * u, c.W - 32 * u, 1.8 * u, t.mut, { lines: 2, align: 'center', name: 'Subtitle' });
  meta(c, t, k, 8 * u, c.H - 17 * u, c.W - 16 * u, { align: 'center', rule: withAlpha(t.acc, 0.6) });
}

/* Index — brutalist: giant index number, black slab, mono meta table. */
export function r6Index(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u;
  rr(c, 0, 0, c.W, c.H * 0.46, t.ink, 'Slab');
  const ts = on(t, t.ink);
  N(c, ts, lab(k, 'n', '01'), 6 * u, 2 * u, c.W - 12 * u, 50 * u, read(t.acc === t.ink ? t.acc2 : t.acc, t.ink, 3.2), { name: 'Index number' });
  L(c, ts, k.brand, 6 * u, c.H * 0.46 - 6 * u, c.W * 0.5, 1.4 * u, ts.ink, { name: 'Organisation' });
  L(c, ts, lab(k, 'ed'), c.W * 0.5, c.H * 0.46 - 6 * u, c.W * 0.5 - 6 * u, 1.4 * u, ts.ink, { align: 'right', name: 'Edition' });
  L(c, t, k.kicker, 6 * u, c.H * 0.46 + 6 * u, c.W - 12 * u, 1.5 * u, t.ink, { name: 'Kicker' });
  const h = H(c, t, k.head, 6 * u, c.H * 0.46 + 10 * u, c.W - 12 * u, 7.4 * u, t.ink, { lines: 3, name: 'Title' });
  if (k.sub) B(c, t, k.sub, 6 * u, h.y + h.h + 2.4 * u, c.W * 0.7, 1.9 * u, t.mut, { lines: 3, name: 'Subtitle' });
  const ty = c.H - 22 * u;
  rr(c, 6 * u, ty, c.W - 12 * u, 16 * u, { t: 'none' }, 'Meta box', 0, { stroke: { c: t.ink, w: 0.3 * u } });
  vr(c, c.W / 2, ty, 16 * u, t.ink, 0.3 * u);
  L(c, t, 'Prepared by', 9 * u, ty + 3 * u, c.W / 2 - 15 * u, 1.3 * u, t.mut, { name: 'Meta label' });
  T(c, lab(k, 'by'), 9 * u, ty + 6.4 * u, c.W / 2 - 15 * u, 1.8 * u, t.ink, { face: t.bb, lines: 2, name: 'Meta value' });
  L(c, t, 'Date', c.W / 2 + 3 * u, ty + 3 * u, c.W / 2 - 12 * u, 1.3 * u, t.mut, { name: 'Meta label' });
  T(c, k.date, c.W / 2 + 3 * u, ty + 6.4 * u, c.W / 2 - 12 * u, 1.8 * u, t.ink, { face: t.bb, lines: 2, name: 'Meta value' });
}

/* Ribbon — silk ribbons sweep across the middle of the page. */
export function r6Ribbon(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u;
  mark(c, t, k, 8 * u, 8 * u, t.ink, t.acc);
  L(c, t, k.kicker, 8 * u, 20 * u, c.W - 16 * u, 1.5 * u, t.accT, { name: 'Kicker' });
  const h = H(c, t, k.head, 8 * u, 24 * u, c.W - 18 * u, 6.6 * u, t.ink, { lines: 3, name: 'Title' });
  if (k.sub) B(c, t, k.sub, 8 * u, h.y + h.h + 2.4 * u, c.W * 0.7, 1.9 * u, t.mut, { lines: 3, name: 'Subtitle' });
  const y = Math.max(h.y + h.h + 16 * u, 66 * u);
  c.path(-4 * u, y, c.W + 8 * u, 50 * u, ribbonD(c.W + 8 * u, 50 * u, 14 * u, 14 * u, 0.3, 0.9), lin(0, t.acc, mix(t.acc, t.acc2, 0.7)), 'Ribbon');
  c.path(-4 * u, y + 8 * u, c.W + 8 * u, 46 * u, ribbonD(c.W + 8 * u, 46 * u, 6 * u, 15 * u, 1.5, 0.9), lin(0, t.acc2, mix(t.acc2, t.acc3, 0.5)), 'Ribbon', { opacity: 0.92 });
  c.path(-4 * u, y + 14 * u, c.W + 8 * u, 40 * u, ribbonD(c.W + 8 * u, 40 * u, 2.4 * u, 13 * u, 2.4, 0.9), withAlpha(t.ink, 0.5), 'Ribbon thread');
  meta(c, t, k, 8 * u, c.H - 18 * u, c.W - 16 * u);
}

/* Mosaic — 2×3 grid of photos and colour tiles with an inset stat. */
export function r6Mosaic(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, g = 1.2 * u, x0 = 8 * u, w = c.W - 16 * u, y0 = 8 * u, gh = c.H * 0.56, cw = (w - g) / 2, ch = (gh - 2 * g) / 3;
  const kinds = ['p', 'a', 's', 'p', 'p', 'b'];
  kinds.forEach((kd, i) => {
    const x = x0 + (i % 2) * (cw + g), y = y0 + Math.floor(i / 2) * (ch + g);
    if (kd === 'p') frame(c, x, y, cw, ch, 'rect', hint(k), { name: 'Photo tile' });
    else if (kd === 'a') { rr(c, x, y, cw, ch, t.acc, 'Colour tile'); const ta = on(t, t.acc); mark(c, ta, k, x + 4 * u, y + 4 * u, ta.ink, ta.ink); }
    else if (kd === 's') { rr(c, x, y, cw, ch, t.acc3, 'Colour tile'); const ts = on(t, t.acc3); N(c, ts, lab(k, 'stat', '2027'), x + 4 * u, y + 3 * u, cw - 8 * u, 7 * u, ts.ink, { name: 'Big figure' }); L(c, ts, lab(k, 'statl', 'edition'), x + 4 * u, y + ch - 6 * u, cw - 8 * u, 1.3 * u, ts.ink, { name: 'Figure label' }); }
    else { rr(c, x, y, cw, ch, t.acc2, 'Colour tile'); c.path(x + 3 * u, y + 3 * u, cw - 6 * u, ch - 6 * u, dotsD(cw - 6 * u, ch - 6 * u, 2.6 * u, 0.4 * u), withAlpha(on(t, t.acc2).ink, 0.45), 'Dot grid'); }
  });
  const ty = y0 + gh + 6 * u;
  L(c, t, k.kicker, 8 * u, ty, w, 1.5 * u, t.accT, { name: 'Kicker' });
  const h = H(c, t, k.head, 8 * u, ty + 4 * u, w, 6.6 * u, t.ink, { lines: 2, name: 'Title' });
  if (k.sub) B(c, t, k.sub, 8 * u, h.y + h.h + 2 * u, w * 0.8, 1.8 * u, t.mut, { lines: 2, name: 'Subtitle' });
  meta(c, t, k, 8 * u, c.H - 17 * u, w);
}

/* Diagonal — page split on a steep diagonal: photo above, colour field below. */
export function r6Diagonal(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, y1 = c.H * 0.42, y2 = c.H * 0.56;
  frame(c, 0, 0, c.W, y2, `M0 0H1V${r2(y1 / y2)}L0 1Z`, hint(k), { name: 'Cover photo' });
  c.path(0, y1, c.W, c.H - y1, `M0 ${r2(y2 - y1)}L${r2(c.W)} 0V${r2(c.H - y1)}H0Z`, t.acc, 'Colour field');
  c.path(0, y1 - 1.6 * u, c.W, y2 - y1, `M0 ${r2(y2 - y1)}L${r2(c.W)} 0V${r2(1.6 * u)}L0 ${r2(y2 - y1 + 1.6 * u)}Z`, t.acc2, 'Accent stripe');
  const ta = on(t, t.acc);
  rr(c, 0, 0, c.W, 16 * u, t.ink, 'Top band');
  const tk = on(t, t.ink);
  mark(c, tk, k, 8 * u, 6.7 * u, tk.ink, t.acc2);
  L(c, ta, k.kicker, 8 * u, y2 + 6 * u, c.W - 16 * u, 1.5 * u, ta.ink, { name: 'Kicker' });
  const h = H(c, ta, k.head, 8 * u, y2 + 10 * u, c.W - 16 * u, 6 * u, ta.ink, { lines: 3, name: 'Title' });
  if (k.sub) B(c, ta, k.sub, 8 * u, h.y + h.h + 2.4 * u, c.W * 0.75, 1.9 * u, ta.mut, { lines: 2, name: 'Subtitle' });
  meta(c, ta, k, 8 * u, c.H - 18 * u, c.W - 16 * u, { rule: withAlpha(ta.ink, 0.4) });
}

/* Crest — quiet luxury: double hairline frame, monogram crest, centred serif. */
export function r6Crest(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u;
  rr(c, 5 * u, 5 * u, c.W - 10 * u, c.H - 10 * u, { t: 'none' }, 'Frame', 0, { stroke: { c: t.acc, w: 0.2 * u } });
  rr(c, 6.4 * u, 6.4 * u, c.W - 12.8 * u, c.H - 12.8 * u, { t: 'none' }, 'Frame inner', 0, { stroke: { c: t.acc, w: 0.08 * u } });
  const R = 11 * u, cy = 34 * u;
  ring(c, c.W / 2, cy, R, t.acc, 0.16 * u, 'Crest ring');
  ring(c, c.W / 2, cy, R - 1.4 * u, t.acc, 0.06 * u, 'Crest ring');
  vmid(N(c, t, initials(k.brand ?? ''), c.W / 2 - R, 0, 2 * R, 7 * u, t.accT, { align: 'center', name: 'Crest monogram' }), cy);
  L(c, t, k.brand, 10 * u, cy + R + 4 * u, c.W - 20 * u, 1.5 * u, t.ink, { align: 'center', name: 'Organisation' });
  hr(c, c.W / 2 - 6 * u, 60 * u, 12 * u, t.acc, 0.12 * u);
  L(c, t, k.kicker, 10 * u, 66 * u, c.W - 20 * u, 1.5 * u, t.accT, { align: 'center', name: 'Kicker' });
  const h = H(c, t, k.head, 12 * u, 71 * u, c.W - 24 * u, 6.6 * u, t.ink, { lines: 3, align: 'center', name: 'Title' });
  if (k.sub) B(c, t, k.sub, 18 * u, h.y + h.h + 3 * u, c.W - 36 * u, 1.9 * u, t.mut, { lines: 3, align: 'center', name: 'Subtitle' });
  L(c, t, [lab(k, 'by'), k.date].filter(Boolean).join('   ·   '), 10 * u, c.H - 17 * u, c.W - 20 * u, 1.3 * u, t.mut, { align: 'center', name: 'Meta' });
}
