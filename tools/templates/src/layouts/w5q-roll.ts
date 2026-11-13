/**
 * W5-Q roll-up banners (850 × 2000 mm). The bottom ~6 % stays calm (stand foot). Copy: brand, kicker, head, sub,
 * items ("icon|title|text"), stats, cta, phone, web, email, place; labels: photo, word (side word), mark.
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  th, T, vs, box, vr, lab, mix, frame, vmid, withAlpha, sp,
  bigWord, dfc, hint, qr, rows, ic, btn, irows, detailRows, MASK, statsRow, mark, wavesD, type Th,
} from './w5q-kit.ts';

const foot = (c: Ctx) => c.H * 0.94;
/** Brand row: mark + name. */
function brandRow(c: Ctx, k: Copy, t: Th, x: number, y: number, s: number, col: string, ink: string, align: 'left' | 'center' = 'left', maxW = c.W * 0.84) {
  const nm = T(c, k.brand, 0, y, Math.min(c.W * 0.7, maxW - s * 1.4), s * 0.55, ink, { name: 'Brand name', face: t.lf, lines: 1 });
  c.hug(nm, 1);
  const tw = s + s * 0.4 + nm.w;
  const x0 = align === 'center' ? (c.W - tw) / 2 : x;
  mark(c, x0, y, s, col, Number(lab(k, 'mark', '0')));
  nm.x = Math.round(x0 + s * 1.4); vmid(nm, y + s / 2);
  c.front(nm);
  return y + s;
}
/** Benefit rows with big icons in discs; returns bottom. */
function benefits(c: Ctx, k: Copy, t: Th, x: number, y: number, w: number, y1: number, disc: string, icol: string) {
  const items = rows(k), u = c.u;
  const rh = Math.min(26 * u, (y1 - y) / Math.max(1, items.length));
  items.forEach(([icn, ttl, txt], i) => {
    const yy = y + i * rh, d = Math.min(rh * 0.7, 16 * u);
    c.circle(x + d / 2, yy + rh / 2, d / 2, disc, `Benefit ${i + 1} disc`);
    c.icon(ic(icn), x + d * 0.22, yy + rh / 2 - d * 0.28, d * 0.56, icol, `Benefit ${i + 1} icon`);
    vs(c, x + d + 5 * u, w - d - 5 * u, yy, yy + rh, [
      { s: ttl, size: 6 * u, color: t.ink, face: { ...t.hf }, name: `Benefit ${i + 1} title`, lines: 2 },
      { s: txt, size: 3.6 * u, color: t.mut, face: t.bf, name: `Benefit ${i + 1} text`, lines: 2, gap: 0.6 },
    ], { anchor: 'middle' });
  });
  return y + rh * items.length;
}
/** Contact band with QR at the right; returns nothing. */
function contactBand(c: Ctx, k: Copy, t: Th, y: number, h: number, bg: string, ink: string) {
  const u = c.u, W = c.W, m = 8 * u;
  box(c, 0, y, W, h, bg, 'Contact band');
  const qs = Math.min(h - 10 * u, W * 0.3);
  qr(c, W - m - qs, y + (h - qs) / 2, qs);
  vs(c, m, W - 3 * m - qs, y + 4 * u, y + h - 4 * u, [
    { s: k.cta, size: 7 * u, color: ink, face: dfc(k, t), name: 'Call to action', lines: 2 },
    { s: k.web, size: 4.4 * u, color: ink, face: { ...t.bf, weight: 700 }, name: 'Website', lines: 1, gap: 2 },
    { s: [k.phone, k.email].filter(Boolean).join('  ·  '), size: 3.6 * u, color: ink, face: t.bf, name: 'Contact', lines: 2, gap: 1 },
  ], { anchor: 'middle' });
}

/* 1. Stack: brand, huge headline, full-width photo band, benefit rows, contact band with QR. */
export function q5RuStack(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, m = 9 * u;
  const by = brandRow(c, k, t, m, m, 9 * u, t.fill, t.ink);
  const hd = vs(c, m, W - 2 * m, by + 8 * u, by + 62 * u, [
    { s: k.kicker, size: 4.4 * u, color: t.acc, face: t.lf, name: 'Kicker', lines: 2 },
    { s: k.head, size: 13 * u, color: t.ink, face: dfc(k, t), name: 'Headline', lines: 4, gap: 2, lineH: 0.98 },
    { s: k.sub, size: 4.6 * u, color: t.mut, face: t.bf, name: 'Subhead', lines: 3, gap: 3 },
  ], { anchor: 'top' });
  const py = hd.bottom + 7 * u, ph = 50 * u;
  frame(c, 0, py, W, ph, MASK.slantB, hint(k, 0), { name: 'Photo' });
  box(c, m, py + ph - 3 * u, 30 * u, 3 * u, t.fill, 'Accent bar');
  const bandH = 36 * u, bandY = foot(c) - bandH;
  benefits(c, k, t, m, py + ph + 6 * u, W - 2 * m, bandY - 6 * u, mix(t.fill, c.pal.bg, 0.85), t.acc);
  contactBand(c, k, t, bandY, bandH, t.fill, t.onFill);
  box(c, 0, foot(c), c.W, c.H - foot(c), mix(t.fill, '#000000', 0.25), 'Base');
}

/* 2. Sweep: circle photo with ring, headline, stats, big S-curve colour sweep carrying CTA and contacts. */
export function q5RuSweep(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H, m = 9 * u;
  brandRow(c, k, t, m, m, 9 * u, t.fill, t.ink, 'center');
  const R = W * 0.24, cy = m + 17 * u + R;
  c.circle(W / 2, cy, R + 4 * u, { t: 'none' }, 'Photo ring', { stroke: { c: t.fill2, w: 1.2 * u } });
  frame(c, W / 2 - R, cy - R, 2 * R, 2 * R, 'circle', hint(k, 0), { name: 'Photo' });
  const maxTop = foot(c) - 46 * u;
  const hd = vs(c, m, W - 2 * m, cy + R + 8 * u, maxTop - 58 * u, [
    { s: k.kicker, size: 4.4 * u, color: t.acc, face: t.lf, name: 'Kicker', lines: 2 },
    { s: k.head, size: 12 * u, color: t.ink, face: dfc(k, t), name: 'Headline', lines: 3, gap: 2, lineH: 1.0 },
    { s: k.sub, size: 4.4 * u, color: t.mut, face: t.bf, name: 'Subhead', lines: 3, gap: 3 },
  ], { anchor: 'top', align: 'center' });
  const st = k.stats ?? [];
  let cb = hd.bottom;
  if (st.length) cb = statsRow(c, st, m, hd.bottom + 7 * u, W - 2 * m, 22 * u, { vcol: t.acc, lcol: t.ink, face: dfc(k, t), bf: t.bf, rule: t.line });
  const sweepTop = Math.min(maxTop, cb + 30 * u);
  const sh = foot(c) - sweepTop + 30 * u;
  const d = `M0 ${30 * u}C${W * 0.35} ${-10 * u} ${W * 0.6} ${60 * u} ${W} ${14 * u}V${sh}H0Z`;
  c.path(0, sweepTop - 30 * u, W, sh, d, t.fill, 'Sweep');
  c.path(0, sweepTop - 36 * u, W, 40 * u, `M0 ${36 * u}C${W * 0.35} ${-4 * u} ${W * 0.6} ${66 * u} ${W} ${20 * u}`, { t: 'none' }, 'Sweep line', { stroke: { c: t.fill2, w: 1 * u } });
  const y0 = sweepTop + 14 * u;
  vs(c, m, W - 2 * m, y0, foot(c) - 6 * u, [
    { s: k.cta, size: 9 * u, color: t.onFill, face: dfc(k, t), name: 'Call to action', lines: 3, lineH: 1.0 },
    (kk: number) => { const n = detailRows(k, ['web', 'phone', 'place']).filter((r) => r[1]).length; irows(c, detailRows(k, ['web', 'phone', 'place']), m, 0, W - 2 * m, 4.6 * u * kk, t.onFill, t.onFill, { lines: 2, face: { ...t.bf, weight: 600 }, gap: 2.4 * u }); return c.page.objects.slice(-n * 2); },
  ], { anchor: 'middle', gap: 6 });
  box(c, 0, foot(c), W, H - foot(c), mix(t.fill, '#000000', 0.25), 'Base');
}

/* 3. Side word: giant rotated word in a colour column, content column with photo, list and QR. */
export function q5RuSide(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H;
  const cw = W * 0.26;
  box(c, 0, 0, cw, H, t.fill, 'Side column');
  const word = lab(k, 'word', 'HELLO');
  const L = foot(c) - 20 * u;
  const tw = bigWord(c, word, 0, 0, L, cw * 0.8, t.onFill, dfc(k, t), { name: 'Side word' });
  tw.rot = -90;
  tw.x = Math.round(cw / 2 - tw.w / 2); tw.y = Math.round(10 * u + L / 2 - tw.h / 2);
  c.overlapOk.add(tw.id);
  const x = cw + 8 * u, w = W - x - 8 * u;
  brandRow(c, k, t, x, 9 * u, 8 * u, t.fill, t.ink, 'left', w);
  const hd = vs(c, x, w, 26 * u, 90 * u, [
    { s: k.kicker, size: 4 * u, color: t.acc, face: t.lf, name: 'Kicker', lines: 2 },
    { s: k.head, size: 11 * u, color: t.ink, face: dfc(k, t), name: 'Headline', lines: 4, gap: 2 },
    { s: k.sub, size: 4 * u, color: t.mut, face: t.bf, name: 'Subhead', lines: 4, gap: 2.6 },
  ], { anchor: 'top' });
  const py = hd.bottom + 7 * u, ph = w * 1.05;
  frame(c, x, py, w, ph, MASK.portal, hint(k, 0), { name: 'Photo' });
  const qs = w * 0.42, qy = foot(c) - 6 * u - qs;
  const items = rows(k);
  let y = py + ph + 7 * u;
  const rh = Math.min(16 * u, (qy - 6 * u - y) / Math.max(1, items.length));
  items.forEach(([icn, ttl], i) => {
    c.icon(ic(icn), x, y + rh / 2 - 3.5 * u, 7 * u, t.acc, `Point ${i + 1} icon`);
    const tt = T(c, ttl, x + 10 * u, 0, w - 10 * u, 4.4 * u, t.ink, { name: `Point ${i + 1}`, face: { ...t.bf, weight: 600 }, lines: 2 });
    vmid(tt, y + rh / 2);
    y += rh;
  });
  qr(c, x, qy, qs);
  vs(c, x + qs + 5 * u, w - qs - 5 * u, qy, qy + qs, [
    { s: k.cta, size: 5 * u, color: t.ink, face: { ...t.hf }, name: 'Call to action', lines: 3 },
    { s: k.web, size: 3.6 * u, color: t.acc, face: { ...t.bf, weight: 700 }, name: 'Website', lines: 2, gap: 1.6 },
    { s: k.phone, size: 3.4 * u, color: t.mut, face: t.bf, name: 'Phone', lines: 1, gap: 0.6 },
  ], { anchor: 'middle' });
}

/* 4. Steps: header block, vertical numbered timeline with icons and connector, CTA pill and web. */
export function q5RuSteps(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H, m = 9 * u;
  const hh = 78 * u;
  box(c, 0, 0, W, hh, t.fill, 'Header');
  c.path(0, hh - 1, W, 14 * u, wavesD(W, 14 * u, 4 * u, 1.2, 0).replace(/^/, ''), t.fill, 'Header wave', { flipY: true });
  const bt = th(c, k, t.fill);
  brandRow(c, k, bt, m, m, 8 * u, t.onFill, t.onFill);
  vs(c, m, W - 2 * m, 24 * u, hh - 4 * u, [
    { s: k.kicker, size: 4.2 * u, color: t.onFill, face: t.lf, name: 'Kicker', lines: 2 },
    { s: k.head, size: 12 * u, color: t.onFill, face: dfc(k, t), name: 'Headline', lines: 3, gap: 2, lineH: 1.0 },
  ], { anchor: 'middle' });
  const items = rows(k);
  const y0 = hh + 20 * u, y1 = foot(c) - 40 * u;
  const rh = (y1 - y0) / Math.max(1, items.length);
  const d = Math.min(rh * 0.5, 20 * u), lx = m + d / 2;
  vr(c, lx, y0 + rh / 2, rh * (items.length - 1), mix(t.fill, c.pal.bg, 0.5), 1 * u, 'Timeline');
  items.forEach(([icn, ttl, txt], i) => {
    const cy = y0 + i * rh + rh / 2;
    c.circle(lx, cy, d / 2, t.fill, `Step ${i + 1} disc`, { stroke: { c: c.pal.bg, w: 1.2 * u } });
    const n = T(c, String(i + 1), lx - d / 2, 0, d, d * 0.5, t.onFill, { name: `Step ${i + 1} number`, face: dfc(k, t), lines: 1, align: 'center' });
    vmid(n, cy);
    const is = 8 * u;
    c.icon(ic(icn), W - m - is, cy - is / 2, is, t.acc, `Step ${i + 1} icon`);
    vs(c, m + d + 6 * u, W - 2 * m - d - 6 * u - is - 4 * u, cy - rh / 2 + 2 * u, cy + rh / 2 - 2 * u, [
      { s: ttl, size: 6.4 * u, color: t.ink, face: { ...t.hf }, name: `Step ${i + 1} title`, lines: 2 },
      { s: txt, size: 3.8 * u, color: t.mut, face: t.bf, name: `Step ${i + 1} text`, lines: 3, gap: 0.8 },
    ], { anchor: 'middle' });
  });
  vs(c, m, W - 2 * m, y1 + 4 * u, foot(c) - 4 * u, [
    (kk: number) => { const b = btn(c, k.cta, W / 2, 0, 5.4 * u * kk, t.fill, t.onFill, { anchor: 'center', face: { ...t.bf, weight: 700 } }); return b ? [b.b, b.t] : null; },
    { s: k.web, size: 4.6 * u, color: t.ink, face: { ...t.bf, weight: 700 }, name: 'Website', lines: 1, gap: 3 },
    { s: [k.phone, k.place].filter(Boolean).join('  ·  '), size: 3.6 * u, color: t.mut, face: t.bf, name: 'Contact', lines: 2, gap: 1 },
  ], { anchor: 'middle', align: 'center' });
  box(c, 0, foot(c), W, H - foot(c), t.fill, 'Base');
}

/* 5. Mosaic: 2 × 2 grid (three photos + a colour tile with the brand mark), statement, stats, footer band. */
export function q5RuMosaic(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H, m = 6 * u, g = 2.4 * u;
  const cs = (W - 2 * m - g) / 2;
  [[0, 0], [1, 0], [0, 1]].forEach(([i, j], n) => frame(c, m + i! * (cs + g), m + j! * (cs + g), cs, cs, n === 0 ? MASK.blob : 'rect', hint(k, n), { name: `Photo ${n + 1}` }));
  const tx = m + cs + g, ty = m + cs + g;
  box(c, tx, ty, cs, cs, t.fill, 'Brand tile');
  mark(c, tx + cs * 0.3, ty + cs * 0.18, cs * 0.4, t.onFill, Number(lab(k, 'mark', '2')));
  T(c, k.brand, tx + 3 * u, ty + cs * 0.66, cs - 6 * u, 4.4 * u, t.onFill, { name: 'Brand name', face: t.lf, lines: 2, align: 'center' });
  const y0 = m + 2 * cs + g + 10 * u;
  const fh = 30 * u, fy = foot(c) - fh;
  const hd = vs(c, 9 * u, W - 18 * u, y0, fy - 50 * u, [
    { s: k.kicker, size: 4.4 * u, color: t.acc, face: t.lf, name: 'Kicker', lines: 2 },
    { s: k.head, size: 14 * u, color: t.ink, face: dfc(k, t), name: 'Headline', lines: 4, gap: 2, lineH: 0.98 },
    { s: k.sub, size: 4.4 * u, color: t.mut, face: t.bf, name: 'Subhead', lines: 4, gap: 3 },
  ], { anchor: 'top' });
  statsRow(c, k.stats ?? [], 9 * u, Math.max(hd.bottom + 10 * u, fy - 44 * u), W - 18 * u, 32 * u, { vcol: t.acc, lcol: t.ink, face: dfc(k, t), bf: t.bf, rule: t.line });
  box(c, 0, fy, W, H - fy, c.pal.bg2, 'Footer band');
  const ft = th(c, k, c.pal.bg2);
  vs(c, 9 * u, W - 18 * u, fy + 4 * u, foot(c) - 3 * u, [
    { s: k.cta, size: 6 * u, color: ft.ink, face: dfc(k, t), name: 'Call to action', lines: 2 },
    { s: [k.web, k.phone].filter(Boolean).join('   ·   '), size: 4 * u, color: ft.acc, face: { ...t.bf, weight: 700 }, name: 'Contact', lines: 2, gap: 1.6 },
  ], { anchor: 'middle', align: 'center' });
  void withAlpha; void sp;
}
