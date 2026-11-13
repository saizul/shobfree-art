/**
 * W5-Q flyers (A5, A4 and DL). Every layout adapts to tall DL (99 × 210 mm) as well as the A-series ratio.
 * Copy: kicker, head, sub, body, quote, author, cta, date, time, place, price, old, phone, web, email, brand, name, role,
 * items, stats; labels: photo (themes per slot), day/month, word, offer, code, until, lines, cards, df/hf/bf/lf fonts.
 */
import { lin, type Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  th, T, vs, box, outline, hr, vr, lab, on, mix, frame, vmid, withAlpha, pp, ellPts, sp,
  bigWord, dfc, fz, L, hint, qr, mg, rows, ic, btn, irows, detailRows, burst, slantD, sunsetD, peaksD,
  streetMap, MASK, fitFeatures, snap, settle, hollowWord, bannerD, fitList, secHead,
} from './w5q-kit.ts';

const tallOf = (c: Ctx) => c.H > c.W * 1.8;

/* 1. Swiss grid: hairline columns, circle + block composition, day number, three info columns. */
export function q5FlySwiss(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H, m = mg(c, 7), tall = tallOf(c);
  const gl = mix(t.ink, c.pal.bg, 0.86), hw = Math.max(2, 0.12 * u);
  for (let i = 1; i < 4; i++) vr(c, m + ((W - 2 * m) * i) / 4, 0, H, gl, hw, `Grid line ${i}`);
  hr(c, 0, H * 0.13, W, gl, hw, 'Grid row 1');
  const top = T(c, k.kicker, m, m, (W - 2 * m) * 0.62, fz(c, 2.8 * u), t.acc, { name: 'Kicker', face: t.lf, lines: 2 });
  T(c, k.brand, m + (W - 2 * m) * 0.62, m, (W - 2 * m) * 0.38, fz(c, 2.6 * u), t.ink, { name: 'Brand', face: { ...t.bf, weight: 700 }, lines: 2, align: 'right' });
  void top;
  // composition (text-free except the day block)
  const y0 = H * 0.16, ch = H * (tall ? 0.34 : 0.36);
  const R = Math.min(W * 0.34, ch * 0.5);
  c.circle(m + R, y0 + R, R, t.fill, 'Circle');
  c.path(m + R * 0.25, y0 + ch - R * 0.7, R * 1.1, R * 0.55, pp(ellPts(R * 0.55, 0, R * 0.55, R * 0.55, 0, 40).filter((p) => p[1] >= -0.01)), t.fill2, 'Half disc');
  const bw = (W - 2 * m) * 0.5, bh = ch * 0.62, bx = W - m - bw, by = y0 + ch - bh;
  box(c, bx, by, bw, bh, t.ink, 'Date block');
  const bi = on(c, t.ink);
  const mo = T(c, lab(k, 'month', 'June'), bx + 3 * u, by + 3 * u, bw - 6 * u, fz(c, 3 * u), bi, { name: 'Month', face: t.lf, lines: 1 });
  bigWord(c, lab(k, 'day', '14'), bx + 3 * u, mo.y + mo.h + u, bw - 6 * u, bh - (mo.h + 8 * u), bi, dfc(k, t), { align: 'left', name: 'Day' });
  box(c, bx + bw * 0.62, y0, bw * 0.38, bw * 0.38, t.fill2, 'Small square');
  // headline
  const hy = y0 + ch + 5 * u, iy = H * (tall ? 0.76 : 0.79);
  vs(c, m, W - 2 * m, hy, iy - 4 * u, [
    { s: k.head, size: (tall ? 12 : 11) * u, color: t.ink, face: dfc(k, t), name: 'Headline', lines: 4, lineH: 0.98 },
    { s: k.sub, size: fz(c, 3.1 * u), color: t.mut, face: t.bf, name: 'Subhead', lines: 4, gap: 2.4 },
  ], { anchor: 'top' });
  // info columns
  hr(c, m, iy, W - 2 * m, t.ink, Math.max(3, 0.4 * u), 'Info rule');
  const info: [string, string | undefined][] = [[lab(k, 'l1', 'When'), [k.date, k.time].filter(Boolean).join(', ')], [lab(k, 'l2', 'Where'), k.place], [lab(k, 'l3', 'Entry'), k.price ?? k.cta]];
  const cols = tall ? 1 : 3, cw = (W - 2 * m) / cols;
  let yy = iy + 2.4 * u;
  info.forEach(([l, v], i) => {
    if (!v) return;
    const x = m + (i % cols) * cw;
    const y = tall ? yy : iy + 2.4 * u;
    const a = T(c, l, x, y, cw - 2 * u, fz(c, 2.4 * u), t.acc, { name: `Info ${i + 1} label`, face: t.lf, lines: 1 });
    const b = T(c, v, x, a.y + a.h + 0.6 * u, cw - 2 * u, fz(c, 2.9 * u), t.ink, { name: `Info ${i + 1}`, face: { ...t.bf, weight: 600 }, lines: 3 });
    yy = b.y + b.h + 2 * u;
  });
  T(c, k.web, m, H - m * 0.6 - fz(c, 2.4 * u) * 1.4, W - 2 * m, fz(c, 2.4 * u), t.mut, { name: 'Website', face: t.bf, lines: 1, align: 'right' });
}

/* 2. Slanted photo top, slanted kicker band, uppercase headline, 2-column checklist, burst with the offer. */
export function q5FlySlant(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H, m = mg(c, 7), tall = tallOf(c);
  const ph = H * (tall ? 0.4 : 0.47);
  frame(c, 0, 0, W, ph, MASK.slantB, hint(k, 0), { name: 'Photo' });
  // kicker band
  const bh = 7 * u, bw = W * 0.72, by = ph * 0.82 - bh * 0.2;
  c.path(-bh * 0.5, by, bw, bh, slantD(bw, bh, bh * 0.5), t.fill, 'Kicker band');
  const kt = T(c, k.kicker, m, 0, bw - m - bh, fz(c, 3 * u), t.onFill, { name: 'Kicker', face: t.lf, lines: 1 });
  vmid(kt, by + bh / 2);
  // headline
  const y1 = ph + 4 * u;
  const footY = H - m - 9 * u;
  const b0 = snap(c);
  const hd = vs(c, m, W - 2 * m - (tall ? 0 : W * 0.06), y1, y1 + H * 0.24, [
    { s: k.head, size: (tall ? 11 : 10) * u, color: t.ink, face: dfc(k, t), name: 'Headline', lines: 3, upper: true, lineH: 0.95 },
    { s: k.sub, size: fz(c, 3.1 * u), color: t.mut, face: t.bf, name: 'Subhead', lines: 3, gap: 1.8 },
  ], { anchor: 'top' });
  // checklist
  const items = k.items ?? [];
  const cols = tall ? 1 : 2, cw = (W - 2 * m) / cols, size = fz(c, 3 * u);
  const per = Math.ceil(items.length / cols);
  let bottom = hd.bottom;
  for (let col = 0; col < cols; col++) {
    const list = items.slice(col * per, col * per + per);
    let y = hd.bottom + 4 * u;
    list.forEach((s, i) => {
      const d = size * 1.3;
      c.circle(m + col * cw + d / 2, y + d / 2, d / 2, t.fill, `Check ${col + 1}-${i + 1} disc`);
      c.icon('lucide:check', m + col * cw + d * 0.18, y + d * 0.18, d * 0.64, t.onFill, `Check ${col + 1}-${i + 1}`);
      const tt = T(c, s, m + col * cw + d * 1.5, y, cw - d * 1.5 - 2 * u, size, t.ink, { name: `Item ${col * per + i + 1}`, face: t.bf, lines: 2 });
      if (tt.h < d) vmid(tt, y + d / 2);
      y = Math.max(y + d, tt.y + tt.h) + 1.8 * u;
    });
    bottom = Math.max(bottom, y);
  }
  void bottom;
  settle(c, b0, y1, footY - 4 * u, 0.4);
  // footer: CTA + phone
  const b = btn(c, k.cta, m, footY, fz(c, 3.2 * u), t.ink, on(c, t.ink), { face: { ...t.bf, weight: 700 } });
  const px = b ? m + b.w + 3 * u : m;
  const pt = T(c, [k.phone, k.web].filter(Boolean).join('  ·  '), px, footY, W - m - px, fz(c, 3 * u), t.ink, { name: 'Contact', face: { ...t.bf, weight: 600 }, lines: 2 });
  if (b) vmid(pt, footY + b.h / 2);
  // burst
  if (k.price || lab(k, 'offer')) {
    const R = W * (tall ? 0.18 : 0.13);
    burst(c, W - m - R, ph - R * 0.55, R, t.fill2 === c.pal.bg ? t.fill : t.fill2, k.price ?? lab(k, 'offer'), lab(k, 'per', 'only'), dfc(k, t), { n: 22, inner: 0.86, ink: t.onFill2 });
  }
}

/* 3. Orbit: big circle photo bleeding off the top with orbit rings, centred copy, feature trio, contact band. */
export function q5FlyOrbit(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H, m = mg(c, 7), tall = tallOf(c);
  box(c, 0, 0, W, H * 0.3, c.pal.bg2, 'Top tint');
  const r = W * (tall ? 0.42 : 0.33), cx = W / 2, cy = H * (tall ? 0.15 : 0.2);
  c.circle(cx, cy, r + 5.5 * u, { t: 'none' }, 'Orbit ring outer', { stroke: { c: t.fill2, w: Math.max(2, 0.25 * u), dash: [1.2 * u, 1.2 * u] } });
  c.circle(cx, cy, r + 2.4 * u, { t: 'none' }, 'Orbit ring', { stroke: { c: t.fill, w: Math.max(3, 0.5 * u) } });
  frame(c, cx - r, cy - r, 2 * r, 2 * r, 'circle', hint(k, 0), { name: 'Photo' });
  const a = -0.5, ox = cx + Math.cos(a) * (r + 5.5 * u), oy = cy + Math.sin(a) * (r + 5.5 * u);
  c.circle(ox, oy, 2.2 * u, t.fill, 'Orbit dot');
  c.circle(cx - Math.cos(0.3) * (r + 2.4 * u), cy + Math.sin(0.3) * (r + 2.4 * u), 1.4 * u, t.fill2, 'Orbit dot 2');
  const bandH = tall ? 22 * u : 13 * u, bandY = H - bandH;
  const y0 = cy + r + 9 * u;
  const feats = k.items ?? [];
  const fy1 = bandY - 5 * u;
  const b0 = snap(c);
  const hd = vs(c, m, W - 2 * m, y0, y0 + H * 0.26, [
    { s: k.kicker, size: fz(c, 2.8 * u), color: t.acc, face: t.lf, name: 'Kicker', lines: 2 },
    { s: k.head, size: 9 * u, color: t.ink, face: dfc(k, t), name: 'Headline', lines: 3, gap: 1.2 },
    { s: k.sub, size: fz(c, 3 * u), color: t.mut, face: t.bf, name: 'Subhead', lines: 3, gap: 1.8 },
  ], { align: 'center', anchor: 'top' });
  fitFeatures(c, feats, m, hd.bottom + 5 * u, fy1, W - 2 * m, tall ? 2 : Math.min(3, feats.length), { size: fz(c, 3 * u), ink: t.ink, mut: t.mut, icol: t.fill, disc: mix(t.fill, c.pal.bg, 0.86), face: { ...t.hf, weight: t.hf.weight }, bf: t.bf, align: 'center' });
  settle(c, b0, y0 - 3 * u, fy1, 0.5);
  box(c, 0, bandY, W, bandH, t.fill, 'Contact band');
  const bi = t.onFill;
  if (tall) {
    vs(c, m, W - 2 * m, bandY + 3 * u, H - 3 * u, [
      { s: k.cta, size: fz(c, 3.6 * u), color: bi, face: { ...t.bf, weight: 700 }, name: 'Call to action', lines: 2 },
      { s: k.phone, size: fz(c, 3 * u), color: bi, face: t.bf, name: 'Phone', lines: 1, gap: 1 },
      { s: k.web, size: fz(c, 3 * u), color: bi, face: t.bf, name: 'Website', lines: 1, gap: 0.6 },
    ], { align: 'center', anchor: 'middle' });
  } else {
    const ct = T(c, k.cta, m, 0, (W - 2 * m) * 0.42, fz(c, 3.4 * u), bi, { name: 'Call to action', face: { ...t.bf, weight: 700 }, lines: 2 });
    vmid(ct, bandY + bandH / 2);
    const cs = irows(c, detailRows(k, ['phone', 'web']), W / 2, bandY + 2.5 * u, W / 2 - m, fz(c, 2.8 * u), bi, bi, { gap: 1.2 * u, lines: 1, face: t.bf });
    void cs;
  }
}

/* 4. Editorial: masthead with double rule, big serif headline, drop cap body, pull quote, tall photo column. */
export function q5FlyEditorial(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H, m = mg(c, 7), tall = tallOf(c);
  const br = T(c, k.brand, m, m, (W - 2 * m) * 0.5, fz(c, 2.8 * u), t.ink, { name: 'Masthead', face: t.lf, lines: 1 });
  T(c, k.kicker, W / 2, m, W / 2 - m, fz(c, 2.6 * u), t.mut, { name: 'Issue line', face: t.bf, lines: 1, align: 'right' });
  const ry = br.y + br.h + 1.6 * u;
  hr(c, m, ry, W - 2 * m, t.ink, Math.max(3, 0.35 * u), 'Masthead rule');
  hr(c, m, ry + 1.1 * u, W - 2 * m, t.ink, Math.max(2, 0.12 * u), 'Masthead rule thin');
  const detY = H - m - (tall ? 22 : 13) * u;
  const hd = vs(c, m, W - 2 * m, ry + 4 * u, ry + H * (tall ? 0.26 : 0.24), [
    { s: k.head, size: (tall ? 11 : 10.5) * u, color: t.ink, face: dfc(k, t), name: 'Headline', lines: 3, lineH: 1.0 },
    { s: k.sub, size: fz(c, 3.4 * u), color: t.acc, face: { ...t.bf, italic: true }, name: 'Standfirst', lines: 3, gap: 1.6 },
  ], { anchor: 'top' });
  const y0 = hd.bottom + 4 * u;
  const colW = tall ? W - 2 * m : (W - 2 * m) * 0.54;
  const px = tall ? m : m + colW + 4 * u, pw = tall ? W - 2 * m : W - m - px;
  const ph = tall ? (detY - y0) * 0.5 : detY - 5 * u - y0;
  frame(c, px, y0, pw, ph, 'rect', hint(k, 0), { name: 'Photo' });
  const ty0 = tall ? y0 + ph + 3 * u : y0;
  // drop cap + body
  const body = k.body ?? '';
  const first = body.charAt(0), rest = body.slice(1);
  const ds = 9 * u;
  const dc = T(c, first, m, ty0 - ds * 0.1, ds * 0.9, ds, t.fill, { name: 'Drop cap', face: dfc(k, t), lines: 1, lineH: 0.9 });
  c.hug(dc, 1);
  const bsize = fz(c, 2.9 * u);
  const qh = k.quote ? 22 * u : 0;
  const b1 = T(c, rest, m + dc.w + 1.6 * u, ty0, colW - dc.w - 1.6 * u, bsize, t.ink, { name: 'Body', face: t.bf, maxH: Math.max(dc.h * 1.6, detY - 5 * u - ty0 - qh), lineH: 1.45 });
  let qy = Math.max(b1.y + b1.h, dc.y + dc.h) + 4 * u;
  if (k.quote) {
    T(c, '“', m, qy - 3 * u, 10 * u, 14 * u, t.fill, { name: 'Quote mark', face: dfc(k, t), lines: 1, lineH: 1 });
    c.overlapOk.add(c.page.objects[c.page.objects.length - 1]!.id);
    vs(c, m + 9 * u, colW - 9 * u, qy, detY - 4 * u, [
      { s: k.quote, size: 4 * u, color: t.ink, face: { ...dfc(k, t), italic: true }, name: 'Pull quote', lines: 4 },
      { s: k.author, size: fz(c, 2.5 * u), color: t.mut, face: t.lf, name: 'Quote author', lines: 1, gap: 1.2 },
    ], { anchor: 'top' });
  }
  // details row
  hr(c, m, detY, W - 2 * m, t.ink, Math.max(3, 0.3 * u), 'Details rule');
  const info: [string, string | undefined][] = [['calendar', [k.date, k.time].filter(Boolean).join(' · ')], ['map-pin', k.place], ['ticket', [k.price, k.web].filter(Boolean).join(' · ')]];
  if (tall) irows(c, info, m, detY + 3 * u, W - 2 * m, fz(c, 2.8 * u), t.ink, t.acc, { gap: 1.2 * u, lines: 1, face: t.bf });
  else {
    const cw = (W - 2 * m) / 3;
    info.forEach((r, i) => irows(c, [r], m + i * cw, detY + 3 * u, cw - 2 * u, fz(c, 2.6 * u), t.ink, t.acc, { lines: 3, face: t.bf, name: `Detail ${i + 1}` }));
  }
  qy = 0; void qy;
}

/* 5. Retro sunset: cut-stripe sun with gradient, stacked display title, hills, detail tiles on the ground band. */
export function q5FlyRetro(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H, m = mg(c, 7), tall = tallOf(c);
  const gy = H * (tall ? 0.64 : 0.7);
  const hillsH = H * 0.12;
  const lines = L(lab(k, 'lines')).length ? L(lab(k, 'lines')) : [k.head ?? ''];
  const df = dfc(k, t);
  const hy0 = m * 1.2;
  const kk = T(c, k.kicker, m, hy0, W - 2 * m, fz(c, 2.8 * u), t.acc, { name: 'Kicker', face: t.lf, lines: 1, align: 'center' });
  const lh = Math.min((tall ? 22 : 14) * u, (H * (tall ? 0.36 : 0.3) - kk.y - kk.h) / lines.length);
  let y = kk.y + kk.h + 2 * u;
  const titles = lines.map((w, i) => { const b = bigWord(c, w, m, y, W - 2 * m, lh * 0.92, i === lines.length - 1 ? t.acc : t.ink, df, { name: `Title line ${i + 1}` }); y = b.y + b.h + lh * 0.06; return b; });
  const sy = y + 3 * u;
  const s = Math.min(W * (tall ? 0.9 : 0.8), Math.max(W * 0.4, (gy - sy) * 1.55));
  const sun = c.path(W / 2 - s / 2, sy, s, s, sunsetD(s, 6), lin(180, t.fill2, t.fill), 'Sunset');
  c.path(0, gy - hillsH, W, hillsH + 2, peaksD(W, hillsH + 2, c.r, 5, 0.5), mix(c.pal.bg2, t.ink, 0.12), 'Far hills');
  c.path(0, gy - hillsH * 0.55, W, hillsH * 0.55 + 2, peaksD(W, hillsH * 0.55 + 2, c.r, 3, 0.45), c.pal.surface, 'Near hills');
  box(c, 0, gy, W, H - gy, c.pal.surface, 'Ground');
  // titles stay on top of the art
  for (const o of [kk, ...titles]) c.front(o);
  void sun;
  // ground copy
  const gt = th(c, k, c.pal.surface);
  const tiles: [string, string | undefined][] = [[lab(k, 'l1', 'Date'), k.date], [lab(k, 'l2', 'Time'), k.time], [lab(k, 'l3', 'Place'), k.place]];
  const n = tiles.filter((x) => x[1]).length, cols = tall ? 1 : n, cw = (W - 2 * m) / Math.max(1, cols);
  const ty = gy + 3 * u;
  let yy = ty;
  tiles.filter((x) => x[1]).forEach(([l, v], i) => {
    const x = m + (i % cols) * cw, y2 = tall ? yy : ty;
    if (!tall && i) vr(c, x, y2, 10 * u, gt.line, Math.max(2, 0.15 * u), `Tile divider ${i}`);
    const a = T(c, l, x + (i && !tall ? 2.4 * u : 0), y2, cw - 3 * u, fz(c, 2.4 * u), gt.acc, { name: `Tile ${i + 1} label`, face: gt.lf, lines: 1, align: tall ? 'center' : 'left' });
    const b = T(c, v, a.x, a.y + a.h + 0.6 * u, cw - 3 * u, fz(c, 3.1 * u), gt.ink, { name: `Tile ${i + 1}`, face: { ...gt.bf, weight: 700 }, lines: 2, align: tall ? 'center' : 'left' });
    if (tall) { a.x = m; a.w = W - 2 * m; b.x = m; b.w = W - 2 * m; c.remeasure(a); c.remeasure(b); }
    yy = b.y + b.h + 2 * u;
  });
  vs(c, m, W - 2 * m, (tall ? yy : ty + 13 * u) + 2 * u, H - m * 0.8, [
    { s: k.sub, size: fz(c, 3 * u), color: gt.mut, face: gt.bf, name: 'Subhead', lines: 3 },
    (kk2: number) => { const b = btn(c, [k.price, k.cta].filter(Boolean).join('  ·  '), W / 2, 0, fz(c, 3.2 * u * kk2), t.fill, t.onFill, { anchor: 'center', face: { ...t.bf, weight: 700 } }); return b ? [b.b, b.t] : null; },
    { s: k.web, size: fz(c, 2.6 * u), color: gt.mut, face: gt.bf, name: 'Website', lines: 1, gap: 1.6 },
  ], { align: 'center', anchor: 'bottom' });
}

/* 6. Price tiers: three package cards (middle one highlighted), CTA strip. labels.cards = "Name|Price|unit|f1;f2;f3" per item. */
export function q5FlyTiers(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H, m = mg(c, 7), tall = tallOf(c);
  c.circle(W - m * 0.5, m * 0.5, W * 0.22, c.pal.bg2, 'Corner disc');
  const hd = vs(c, m, W - 2 * m - W * 0.1, m, H * (tall ? 0.28 : 0.3), [
    { s: k.kicker, size: fz(c, 2.8 * u), color: t.acc, face: t.lf, name: 'Kicker', lines: 2 },
    { s: k.head, size: 9.5 * u, color: t.ink, face: dfc(k, t), name: 'Headline', lines: 3, gap: 1 },
    { s: k.sub, size: fz(c, 3 * u), color: t.mut, face: t.bf, name: 'Subhead', lines: 3, gap: 1.8 },
  ], { anchor: 'top' });
  const cards = rows(k);
  const footH = 12 * u, cy0 = hd.bottom + 6 * u, cy1 = H - m - footH - 4 * u;
  const n = cards.length, hi = Number(lab(k, 'hi', '1'));
  cards.forEach(([name, price, unit, feats], i) => {
    const on1 = i === hi;
    let x: number, y: number, w: number, h: number;
    if (tall) { const ch = (cy1 - cy0 - (n - 1) * 3 * u) / n; x = m; y = cy0 + i * (ch + 3 * u); w = W - 2 * m; h = ch; }
    else { const cw = (W - 2 * m - (n - 1) * 3 * u) / n; x = m + i * (cw + 3 * u); w = cw; y = cy0 + (on1 ? 0 : 3 * u); h = cy1 - cy0 - (on1 ? 0 : 3 * u); }
    const bg = on1 ? t.fill : c.pal.surface;
    const ct = th(c, k, bg);
    box(c, x, y, w, h, bg, `Card ${i + 1}`, 2 * u, on1 ? { shadow: { c: withAlpha('#000000', 0.18), x: 0, y: 0.8 * u, blur: 2.6 * u } } : { stroke: { c: t.line, w: Math.max(2, 0.15 * u) } });
    const ink = on1 ? t.onFill : ct.ink, mut = on1 ? t.onFill : ct.mut, accc = on1 ? t.onFill : ct.acc;
    const p = 3 * u;
    const fl = (feats ?? '').split(';').map((s) => s.trim()).filter(Boolean);
    if (tall) {
      const lw = w * 0.42;
      vs(c, x + p, lw - p, y + p, y + h - p, [
        { s: name, size: fz(c, 2.8 * u), color: accc, face: t.lf, name: `Card ${i + 1} name`, lines: 2 },
        { s: price, size: 9 * u, color: ink, face: dfc(k, t), name: `Card ${i + 1} price`, lines: 1, gap: 0.6 },
        { s: unit, size: fz(c, 2.5 * u), color: mut, face: t.bf, name: `Card ${i + 1} unit`, lines: 2, gap: 0.4 },
      ], { anchor: 'middle' });
      vr(c, x + lw, y + p, h - 2 * p, on1 ? withAlpha(t.onFill, 0.4) : t.line, Math.max(2, 0.15 * u), `Card ${i + 1} divider`);
      fitList(c, fl, x + lw + p, w - lw - 2 * p, y + p, y + h - p, fz(c, 2.7 * u), ink, on1 ? t.onFill : t.fill, { gap: 0.8 * u, name: `Card ${i + 1} feature` });
    } else {
      if (on1 && lab(k, 'badge')) { const b = btn(c, lab(k, 'badge'), x + w / 2, y - 2.2 * u, fz(c, 2.4 * u), t.ink, on(c, t.ink), { anchor: 'center', face: t.lf }); void b; }
      const top = vs(c, x + p, w - 2 * p, y + p + (on1 ? 2 * u : 0), y + h * 0.45, [
        { s: name, size: fz(c, 2.6 * u), color: accc, face: t.lf, name: `Card ${i + 1} name`, lines: 2 },
        { s: price, size: 8 * u, color: ink, face: dfc(k, t), name: `Card ${i + 1} price`, lines: 1, gap: 1 },
        { s: unit, size: fz(c, 2.4 * u), color: mut, face: t.bf, name: `Card ${i + 1} unit`, lines: 2, gap: 0.4 },
      ], { anchor: 'top', align: 'center' });
      hr(c, x + p, top.bottom + 2.5 * u, w - 2 * p, on1 ? withAlpha(t.onFill, 0.45) : t.line, Math.max(2, 0.15 * u), `Card ${i + 1} rule`);
      fitList(c, fl, x + p, w - 2 * p, top.bottom + 5 * u, y + h - p, fz(c, 2.5 * u), ink, on1 ? t.onFill : t.fill, { gap: 1 * u, name: `Card ${i + 1} feature` });
    }
  });
  // foot
  const fy = H - m - footH;
  box(c, m, fy, W - 2 * m, footH, c.pal.bg2, 'CTA strip', footH / 2);
  const ft = th(c, k, c.pal.bg2);
  const b = btn(c, k.cta, W - m - 1.5 * u, fy + footH / 2 - fz(c, 3 * u) * 0.95, fz(c, 3 * u), t.fill, t.onFill, { anchor: 'right', face: { ...t.bf, weight: 700 } });
  const tw = W - 2 * m - (b ? b.w : 0) - 7 * u;
  const tt = T(c, [k.phone, k.web].filter(Boolean).join('  ·  '), m + 4 * u, 0, tw, fz(c, 2.8 * u), ft.ink, { name: 'Contact', face: { ...ft.bf, weight: 600 }, lines: 2 });
  vmid(tt, fy + footH / 2);
}

/* 7. Map: headline, drawn street map with a labelled pin, schedule list, address line. items "time|activity". */
export function q5FlyMap(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H, m = mg(c, 7), tall = tallOf(c);
  box(c, 0, 0, W, H * (tall ? 0.24 : 0.3), t.fill, 'Header band');
  const hd = vs(c, m, W - 2 * m, m, H * (tall ? 0.24 : 0.3) - 4 * u, [
    { s: k.kicker, size: fz(c, 2.8 * u), color: t.onFill, face: t.lf, name: 'Kicker', lines: 2 },
    { s: k.head, size: 10 * u, color: t.onFill, face: dfc(k, t), name: 'Headline', lines: 3, gap: 1 },
    { s: [k.date, k.time].filter(Boolean).join('  ·  '), size: fz(c, 3.2 * u), color: t.onFill, face: { ...t.bf, weight: 600 }, name: 'Date and time', lines: 2, gap: 1.6 },
  ], { anchor: 'middle' });
  void hd;
  const y0 = H * (tall ? 0.24 : 0.3) + 5 * u;
  const mw = tall ? W - 2 * m : (W - 2 * m) * 0.54, mh = tall ? H * 0.26 : H * 0.4;
  const land = mix(c.pal.bg2, c.pal.bg, 0.2);
  streetMap(c, m, y0, mw, mh, { land, block: mix(land, t.ink, 0.1), road: c.pal.surface, water: mix('#7cc4e8', land, 0.35), park: mix('#8fc48a', land, 0.3), pin: t.fill, pinInk: t.onFill }, { label: lab(k, 'pin', 'We are here'), px: 0.62, py: 0.46 });
  const sx = tall ? m : m + mw + 5 * u, sw = tall ? W - 2 * m : W - m - sx;
  const sy = tall ? y0 + mh + 5 * u : y0;
  const s1 = tall ? H - m - 18 * u : y0 + mh;
  const sh = secHead(c, lab(k, 'schedule', 'Programme'), sx, sy, sw, fz(c, 3 * u), t.acc, t.line, t.lf, 'Schedule title');
  const items = rows(k);
  let y = sh.y + sh.h + 3 * u;
  const size = fz(c, 2.8 * u);
  const avail = s1 - y, per = Math.min(size * 4.2, avail / Math.max(1, items.length));
  items.forEach(([tm, act], i) => {
    const a = T(c, tm, sx, y, sw * 0.3, Math.min(size * 1.05, per * 0.42), t.acc, { name: `Time ${i + 1}`, face: { ...t.bf, weight: 700 }, lines: 1 });
    T(c, act, sx + sw * 0.32, y, sw * 0.68, Math.min(size, per * 0.4), t.ink, { name: `Activity ${i + 1}`, face: t.bf, lines: 2 });
    y = a.y + per;
    if (i < items.length - 1) hr(c, sx, y - per * 0.25, sw, t.line, Math.max(2, 0.12 * u), `Schedule line ${i + 1}`);
  });
  const fy = tall ? H - m - 14 * u : y0 + mh + 6 * u;
  vs(c, m, W - 2 * m, fy, H - m, [
    (kk: number) => { if (!k.place) return null; irows(c, detailRows(k, ['place']), m, 0, W - 2 * m, fz(c, 3.2 * u * kk), t.ink, t.acc, { face: { ...t.bf, weight: 700 }, lines: 2 }); return c.page.objects.slice(-2); },
    { s: k.sub, size: fz(c, 2.8 * u), color: t.mut, face: t.bf, name: 'Note', lines: 3, gap: 1.6 },
    { s: [k.web, k.phone].filter(Boolean).join('  ·  '), size: fz(c, 2.6 * u), color: t.acc, face: { ...t.bf, weight: 600 }, name: 'Contact', lines: 1, gap: 1.6 },
  ], { anchor: 'top' });
}

/* 8. Rack card: wave-cut photo, brand pill, ribbon banner, highlights with icons, price tile and QR. items "icon|text". */
export function q5FlyRack(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H, m = mg(c, 7), tall = tallOf(c);
  const ph = H * (tall ? 0.38 : 0.42);
  frame(c, 0, 0, W, ph, MASK.wave, hint(k, 0), { name: 'Photo' });
  btn(c, k.brand, m, m, fz(c, 2.7 * u), c.pal.surface, th(c, k, c.pal.surface).ink, { face: t.lf, name: 'Brand' });
  // ribbon
  const rw = W - 2 * m + 6 * u, rh = 8 * u, ry = ph - rh * 0.6;
  c.path(m - 3 * u, ry, rw, rh, bannerD(rw, rh, rh * 0.5), t.fill, 'Ribbon');
  const kt = T(c, k.kicker, m + 3 * u, 0, rw - 12 * u, fz(c, 3 * u), t.onFill, { name: 'Ribbon text', face: t.lf, lines: 1, align: 'center' });
  vmid(kt, ry + rh / 2);
  const qs = W * (tall ? 0.28 : 0.2);
  const fy = H - m - qs;
  const hd = vs(c, m, W - 2 * m, ry + rh + 4 * u, ry + rh + H * 0.2, [
    { s: k.head, size: 9 * u, color: t.ink, face: dfc(k, t), name: 'Headline', lines: 3 },
    { s: k.sub, size: fz(c, 3 * u), color: t.mut, face: t.bf, name: 'Subhead', lines: 3, gap: 1.4 },
  ], { anchor: 'top', align: tall ? 'left' : 'left' });
  const items = rows(k);
  const listBottom = fy - 6 * u;
  let k2 = 1, b = 0;
  for (let i = 0; i < 12; i++) {
    const before = new Set(c.page.objects);
    b = irows(c, items.map((r) => [r[0]!, r[1]]), m, hd.bottom + 4 * u, W - 2 * m, fz(c, 3 * u * k2), t.ink, t.acc, { gap: 1.6 * u * k2, face: t.bf, name: 'Highlight' });
    if (b <= listBottom || 3 * u * k2 <= c.minFont) break;
    c.page.objects = c.page.objects.filter((x) => before.has(x));
    k2 *= 0.93;
  }
  // price tile + QR
  if (k.price) {
    const pw = W - 2 * m - qs - 4 * u;
    box(c, m, fy, pw, qs, c.pal.bg2, 'Price tile', 1.6 * u);
    const pt = th(c, k, c.pal.bg2);
    vs(c, m + 3 * u, pw - 6 * u, fy + 2 * u, fy + qs - 2 * u, [
      { s: lab(k, 'from', 'From'), size: fz(c, 2.5 * u), color: pt.acc, face: t.lf, name: 'Price label', lines: 1 },
      { s: k.price, size: 8 * u, color: pt.ink, face: dfc(k, t), name: 'Price', lines: 1, gap: 0.4 },
      { s: k.web ?? k.phone, size: fz(c, 2.5 * u), color: pt.mut, face: t.bf, name: 'Website', lines: 1, gap: 0.4 },
    ], { anchor: 'middle' });
  }
  qr(c, W - m - qs, fy, qs);
}

/* 9. Property collage: three photos with offset colour blocks, listing price, fact icons, agent card. */
export function q5FlyCollage(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H, m = mg(c, 6), tall = tallOf(c);
  const top = vs(c, m, W - 2 * m, m, H * 0.2, [
    (kk: number) => { const b = btn(c, k.kicker, m, 0, fz(c, 2.6 * u * kk), t.fill, t.onFill, { face: t.lf }); return b ? [b.b, b.t] : null; },
    { s: k.head, size: 8.5 * u, color: t.ink, face: dfc(k, t), name: 'Headline', lines: 2, gap: 2 },
    { s: k.place, size: fz(c, 3 * u), color: t.mut, face: t.bf, name: 'Address', lines: 2, gap: 1 },
  ], { anchor: 'top' });
  const py = top.bottom + 5 * u, gh = H * (tall ? 0.42 : 0.38);
  const g = 2 * u;
  if (tall) {
    box(c, m + 2 * u, py + 2 * u, W - 2 * m, gh * 0.6, t.fill2, 'Offset block');
    frame(c, m, py, W - 2 * m - 2 * u, gh * 0.6, 'rect', hint(k, 0, 'homes'), { name: 'Photo 1' });
    const sw = (W - 2 * m - g) / 2;
    frame(c, m, py + gh * 0.6 + g + 2 * u, sw, gh * 0.4 - g - 2 * u, 'rect', hint(k, 1, 'interior'), { name: 'Photo 2' });
    frame(c, m + sw + g, py + gh * 0.6 + g + 2 * u, sw, gh * 0.4 - g - 2 * u, 'rect', hint(k, 2, 'interior'), { name: 'Photo 3' });
  } else {
    const bw = (W - 2 * m) * 0.64;
    box(c, m + 2.4 * u, py + 2.4 * u, bw, gh, t.fill2, 'Offset block');
    frame(c, m, py, bw, gh, 'rect', hint(k, 0, 'homes'), { name: 'Photo 1' });
    const sx = m + bw + g + 2.4 * u, sw = W - m - sx, sh = (gh - g) / 2;
    frame(c, sx, py, sw, sh, 'rect', hint(k, 1, 'interior'), { name: 'Photo 2' });
    frame(c, sx, py + sh + g, sw, sh, 'rect', hint(k, 2, 'interior'), { name: 'Photo 3' });
  }
  // price + facts
  const fy = py + gh + 6 * u;
  const pr = T(c, k.price, m, fy, (W - 2 * m) * (tall ? 1 : 0.42), 7.5 * u, t.acc, { name: 'Price', face: dfc(k, t), lines: 1 });
  const facts = (k.stats ?? []);
  const fx = tall ? m : m + (W - 2 * m) * 0.44, fw = tall ? W - 2 * m : W - m - fx;
  const fyy = tall ? pr.y + pr.h + 3 * u : fy;
  const icons = sp(lab(k, 'icons', 'bed-double|bath|ruler|car'));
  const cw = fw / Math.max(1, facts.length);
  let factsB = fyy;
  facts.forEach((s, i) => {
    const x = fx + i * cw, s0 = 4.2 * u;
    c.icon(ic(icons[i]), x, fyy, s0, t.acc, `Fact ${i + 1} icon`);
    const v = T(c, s.v, x, fyy + s0 + 1 * u, cw - u, fz(c, 3.4 * u), t.ink, { name: `Fact ${i + 1} value`, face: { ...t.hf }, lines: 1 });
    const l = T(c, s.l, x, v.y + v.h, cw - u, fz(c, 2.3 * u), t.mut, { name: `Fact ${i + 1} label`, face: t.bf, lines: 1 });
    factsB = Math.max(factsB, l.y + l.h);
  });
  // agent card
  const ay0 = Math.max(factsB, pr.y + pr.h) + 5 * u, ah = Math.min(H - m - ay0, (tall ? 34 : 30) * u), ay = H - m - ah;
  box(c, m, ay, W - 2 * m, ah, c.pal.surface, 'Agent card', 2 * u, { stroke: { c: t.line, w: Math.max(2, 0.15 * u) } });
  const at = th(c, k, c.pal.surface);
  const d = Math.min(ah - 6 * u, W * 0.2);
  frame(c, m + 3 * u, ay + (ah - d) / 2, d, d, 'circle', 'none', { name: 'Agent photo' });
  const qs = Math.min(ah - 6 * u, W * (tall ? 0.18 : 0.16));
  if (!tall) qr(c, W - m - 3 * u - qs, ay + (ah - qs) / 2, qs);
  const tx = m + 6 * u + d, tw = W - m - tx - (tall ? 3 * u : qs + 6 * u);
  vs(c, tx, tw, ay + 2 * u, ay + ah - 2 * u, [
    { s: k.name, size: fz(c, 3.4 * u), color: at.ink, face: { ...t.hf }, name: 'Agent name', lines: 1 },
    { s: k.role, size: fz(c, 2.5 * u), color: at.acc, face: t.lf, name: 'Agent role', lines: 1, gap: 0.4 },
    { s: k.phone, size: fz(c, 2.7 * u), color: at.ink, face: t.bf, name: 'Phone', lines: 1, gap: 0.8 },
    { s: k.web, size: fz(c, 2.5 * u), color: at.mut, face: t.bf, name: 'Website', lines: 1, gap: 0.3 },
  ], { anchor: 'middle' });
}

/* 10. Outline type: echoing hollow word, solid headline, minimal details column, thin frame. */
export function q5FlyOutline(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H, m = mg(c, 7), tall = tallOf(c);
  outline(c, m * 0.5, m * 0.5, W - m, H - m, t.line, Math.max(2, 0.15 * u), 'Frame');
  const word = lab(k, 'word', 'OPEN');
  const df = dfc(k, t);
  const wh = H * (tall ? 0.09 : 0.12);
  const wy = m * 1.3;
  const sw = Math.max(3, 0.32 * u);
  for (let i = 0; i < 3; i++) {
    const w = hollowWord(c, word, m, wy + i * wh * 0.92, W - 2 * m, wh, i === 2 ? t.fill : mix(t.fill, c.pal.bg, 0.25 + 0.25 * (2 - i)), df, sw, { name: `Outline word ${i + 1}` });
    if (i === 2) { w.hollow = false; w.stroke = undefined; w.fill = { t: 'solid', c: t.fill }; }
    c.overlapOk.add(w.id);
  }
  const y0 = wy + wh * 3 + 4 * u;
  const detY = H - m - (tall ? 30 : 20) * u;
  const b0 = snap(c);
  vs(c, m, W - 2 * m, y0, detY - 4 * u, [
    { s: k.kicker, size: fz(c, 2.8 * u), color: t.acc, face: t.lf, name: 'Kicker', lines: 2 },
    { s: k.head, size: 8 * u, color: t.ink, face: t.hf, name: 'Headline', lines: 3, gap: 1 },
    { s: k.sub, size: fz(c, 3.1 * u), color: t.mut, face: t.bf, name: 'Subhead', lines: 4, gap: 2 },
  ], { anchor: 'top' });
  settle(c, b0, y0, detY - 4 * u, 0.4);
  hr(c, m, detY, W * 0.25, t.fill, Math.max(3, 0.5 * u), 'Accent rule');
  const cols = tall ? 1 : 2, cw = (W - 2 * m) / cols;
  const a = irows(c, detailRows(k, ['date', 'time']), m, detY + 3 * u, cw - 2 * u, fz(c, 2.8 * u), t.ink, t.acc, { lines: 2, face: t.bf, name: 'When' });
  irows(c, detailRows(k, ['place', 'web']), tall ? m : m + cw, tall ? a + 1.6 * u : detY + 3 * u, cw - 2 * u, fz(c, 2.8 * u), t.ink, t.acc, { lines: 2, face: t.bf, name: 'Where' });
}

/* 11. Coupon flyer: blob photo, promo copy, dashed tear-off coupon with scissors, big offer, code and expiry. */
export function q5FlyCoupon(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H, m = mg(c, 7), tall = tallOf(c);
  const cH = H * (tall ? 0.26 : 0.27), cY = H - m - cH;
  const ps = tall ? W * 0.8 : W * 0.5;
  c.circle(W - m - ps * 0.42, m + ps * 0.55, ps * 0.5, c.pal.bg2, 'Photo backdrop');
  frame(c, tall ? (W - ps) / 2 : W - m - ps * 0.92, m + ps * 0.1, ps * 0.9, ps * 0.9, MASK.blob, hint(k, 0), { name: 'Photo' });
  const y0 = tall ? m + ps + 4 * u : m + 2 * u;
  const tw = tall ? W - 2 * m : W - 2 * m - ps * 0.95;
  const b0 = snap(c);
  const hd = vs(c, m, tw, y0, tall ? cY - 18 * u : m + ps, [
    { s: k.kicker, size: fz(c, 2.8 * u), color: t.acc, face: t.lf, name: 'Kicker', lines: 2 },
    { s: k.head, size: 9.5 * u, color: t.ink, face: dfc(k, t), name: 'Headline', lines: 4, gap: 1 },
    { s: k.sub, size: fz(c, 3.1 * u), color: t.mut, face: t.bf, name: 'Subhead', lines: 4, gap: 1.8 },
  ], { anchor: tall ? 'top' : 'middle' });
  const ly = Math.max(hd.bottom, tall ? hd.bottom : m + ps) + 5 * u;
  irows(c, detailRows(k, ['place', 'time', 'phone']), m, ly, W - 2 * m, fz(c, 3 * u), t.ink, t.acc, { lines: 2, face: t.bf, gap: 1.2 * u });
  if (tall) settle(c, b0, y0, cY - 6 * u, 0.5);
  // coupon
  const cx0 = m, cw = W - 2 * m;
  box(c, cx0, cY, cw, cH, c.pal.surface, 'Coupon', 2 * u);
  outline(c, cx0 + 1.4 * u, cY + 1.4 * u, cw - 2.8 * u, cH - 2.8 * u, t.fill, Math.max(3, 0.3 * u), 'Coupon border', 1.4 * u, [1.6 * u, 1.1 * u]);
  c.icon('lucide:scissors', cx0 + 4 * u, cY - 2.2 * u, 4.4 * u, t.mut, 'Scissors', { rot: 0 });
  const ct = th(c, k, c.pal.surface);
  const lw = tall ? cw : cw * 0.46;
  vs(c, cx0 + 4 * u, lw - 6 * u, cY + 4 * u, tall ? cY + cH * 0.55 : cY + cH - 4 * u, [
    { s: lab(k, 'ctitle', 'Coupon'), size: fz(c, 2.6 * u), color: ct.acc, face: t.lf, name: 'Coupon label', lines: 1 },
    { s: lab(k, 'offer', '20% off'), size: 9 * u, color: ct.ink, face: dfc(k, t), name: 'Coupon offer', lines: 2, gap: 0.6, lineH: 0.95 },
  ], { anchor: 'middle', align: tall ? 'center' : 'left' });
  if (!tall) vr(c, cx0 + lw, cY + 4 * u, cH - 8 * u, ct.line, Math.max(2, 0.15 * u), 'Coupon divider');
  vs(c, tall ? cx0 + 4 * u : cx0 + lw + 4 * u, tall ? cw - 8 * u : cw - lw - 8 * u, tall ? cY + cH * 0.55 : cY + 4 * u, cY + cH - 4 * u, [
    (kk: number) => { const b = btn(c, lab(k, 'code') ? `Code: ${lab(k, 'code')}` : undefined, tall ? cx0 + cw / 2 : cx0 + lw + 4 * u, 0, fz(c, 3 * u * kk), t.fill, t.onFill, { anchor: tall ? 'center' : 'left', face: { ...t.bf, weight: 700 } }); return b ? [b.b, b.t] : null; },
    { s: lab(k, 'until'), size: fz(c, 2.7 * u), color: ct.ink, face: { ...t.bf, weight: 600 }, name: 'Valid until', lines: 2, gap: 1.4 },
    { s: k.note, size: fz(c, 2.3 * u), color: ct.mut, face: t.bf, name: 'Terms', lines: 3, gap: 0.8 },
  ], { anchor: 'middle', align: tall ? 'center' : 'left' });
}

