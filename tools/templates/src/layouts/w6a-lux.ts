/**
 * W6-A premium brand / lifestyle posts (1:1 and 4:5): magazine cover, arch window, monogram crest, product plinth,
 * botanical card, triptych, gallery mat, colour swatches, ingredient drop, editorial quote, evening invitation,
 * lookbook grid. Original compositions; photos from the CC0 set or drop-in frames.
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Obj } from '@art/schema';
import {
  E, an, loop, mix, withAlpha, rr, circ, poly, dropD, NONE, archD, archM, ak, geo, by, sty, on, grad, grain, hair, vhair, sprig, seal, tt, lockup, block, btn, end, pic, type Pt,
} from './w6a-kit.ts';

const n1 = (v: number) => (Math.round(v * 10) / 10).toString();
const sc = (c: Ctx, y0: number, y1: number, a: number, top = false) =>
  c.rect(0, y0, c.W, y1 - y0, { t: 'linear', angle: 180, stops: top ? [{ o: 0, c: withAlpha('#000000', a) }, { o: 1, c: withAlpha('#000000', 0) }] : [{ o: 0, c: withAlpha('#000000', 0) }, { o: 0.5, c: withAlpha('#000000', a * 0.7) }, { o: 1, c: withAlpha('#000000', a) }] }, top ? 'Top shade' : 'Bottom shade');

/** Magazine cover: full-bleed photo, wide serif masthead, issue line, italic cover story at the bottom, cover lines. */
export function a6Cover(c: Ctx, k: Copy) {
  const s = sty(c, k), { t } = s, { W, H, u } = c, g = geo(c, 6);
  c.bg(t.bg);
  an(pic(c, k, 0, 0, 0, W, H, { name: 'Cover photo' }), E('fade', 0, 1000));
  an(sc(c, 0, H * 0.3, 0.62, true), E('fade', 0, 600));
  an(sc(c, H * 0.36, H, 0.86), E('fade', 0, 600));
  const mast = tt(c, k.brand, { x: g.M, y: g.M * 0.8, w: g.w, size: by(g, 12.5, 13.5, 14), face: s.y.h, color: '#ffffff', name: 'Masthead', align: 'center', lines: 1, ls: 0.06 });
  an(mast, E('drop', 100, 800));
  const issue = tt(c, k.kicker, { x: g.M, y: (mast ? mast.y + mast.h : g.M) + 1.2 * u, w: g.w, size: 2.4, face: s.y.l, color: '#ffffff', name: 'Issue line', align: 'center', lines: 1, extra: { bgBox: { c: withAlpha('#000000', 0.55), pad: 0.7 * u, radius: 0.4 * u } } });
  an(issue, E('fade', 500, 600));
  if (k.off) {
    const D = by(g, 15, 16, 16) * u, x = W - g.M - D, y = H * by(g, 0.3, 0.3, 0.3);
    an([c.ellipse(x, y, D, D, t.accent, 'Sticker'), tt(c, k.off, { x: x + D * 0.12, y: y + D * 0.3, w: D * 0.76, size: 2.6, face: s.y.l, color: on(t.accent, t.onAccent), name: 'Sticker text', align: 'center', lines: 2 })!], E('pop', 1300, 550), loop('pulse', 2400));
  }
  const lines = (k.items ?? []).slice(0, 3).join('   ·   ');
  const r = block(c, s, { head: k.head, sub: k.sub }, { x: g.M, w: g.w * 0.86, y0: H * 0.5, y1: H - g.M - (lines ? 7 * u : 0), anchor: 'bottom', hs: by(g, 8.6, 9.4, 10), ss: 3, hColor: '#ffffff', sColor: '#f1ece4', italicHead: true, delay: 500, lines: 3 });
  if (lines) {
    an(hair(c, g.M, r.bottom + 2.4 * u, g.w, withAlpha('#ffffff', 0.6), 'Cover rule'), E('wipe', 1200, 700));
    an(tt(c, lines, { x: g.M, y: r.bottom + 3.6 * u, w: g.w, size: 2.3, face: s.y.l, color: '#ffffff', name: 'Cover lines', lines: 1 }), E('fade', 1500, 600));
  }
  end(c, k, 7000);
}

/** Arch window: textured paper, tall arch photo with an offset outline, serif copy column, detail rows, lockup. */
export function a6Arch(c: Ctx, k: Copy) {
  const s = sty(c, k), { t } = s, { W, H, u } = c, g = geo(c, 7);
  c.bg(grad(t.bg, t.bg2, 170));
  grain(c, t.ink, 700, 0.06);
  const aw = W * by(g, 0.42, 0.45, 0.5), ah = H - 2 * g.M, ax = W - g.M - aw, ay = g.M;
  an(c.path(ax - 2.4 * u, ay + 2.4 * u, aw, ah, archD(aw, ah), NONE, 'Arch outline', { stroke: { c: t.accent, w: Math.max(2, 0.25 * u) } }), E('fade', 600, 800));
  an(pic(c, k, 0, ax, ay, aw, ah, { mask: archM(aw, ah), name: 'Arch photo' }), E('rise', 0, 900));
  const cw = ax - g.M - 6 * u;
  an(lockup(c, k.brand, g.M, g.M, t.ink, s, { size: 2.3 }), E('fade', 100, 500));
  const r = block(c, s, k, { x: g.M, w: cw, y0: g.M + 9 * u, y1: H * by(g, 0.62, 0.6, 0.6), hs: by(g, 7.6, 8.4, 9), ss: 2.9, lines: 5 });
  let y = r.bottom + 4 * u;
  [k.date, k.place, k.price].filter(Boolean).forEach((v, i) => {
    an(hair(c, g.M, y, cw, t.line, `Detail rule ${i + 1}`), E('wipe', 1300 + i * 150, 500));
    const o = tt(c, v, { x: g.M, y: y + 1.4 * u, w: cw, size: 2.5, face: s.y.l, color: t.ink, name: `Detail ${i + 1}`, lines: 2 });
    an(o, E('fade', 1400 + i * 150, 500));
    y = (o ? o.y + o.h : y) + 2 * u;
  });
  btn(c, s, k.cta, g.M, Math.min(y + 2 * u, H - g.M - 7 * u), { delay: 2100 });
  end(c, k, 7500);
}

/** Monogram crest: radial glow, double inset frame, giant outlined initial behind centred serif copy and a script line. */
export function a6Monogram(c: Ctx, k: Copy) {
  const s = sty(c, k), { t } = s, { W, H, u } = c, g = geo(c, 9);
  c.bg({ t: 'radial', cx: 0.5, cy: 0.45, r: 0.75, stops: [{ o: 0, c: t.bg2 }, { o: 1, c: t.bg }] });
  an([c.rect(3.6 * u, 3.6 * u, W - 7.2 * u, H - 7.2 * u, NONE, 'Outer frame', { stroke: { c: t.accent, w: Math.max(2, 0.3 * u) } }), c.rect(5 * u, 5 * u, W - 10 * u, H - 10 * u, NONE, 'Inner frame', { stroke: { c: withAlpha(t.accent, 0.6), w: Math.max(1.5, 0.12 * u) } })], E('fade', 0, 800));
  const ini = k.labels?.mono ?? (k.brand ?? 'A').replace(/[^A-Za-z]/g, '').slice(0, 1);
  const big = tt(c, ini, { x: 0, y: 0, w: W, size: by(g, 70, 76, 80), face: s.y.h, color: t.accent2, name: 'Monogram', align: 'center', lines: 1, extra: { hollow: true, stroke: { c: withAlpha(t.accent, 0.5), w: Math.max(2, 0.22 * u) } } });
  if (big) { big.y = Math.round((H * 0.47 - big.h / 2) * 100) / 100; c.overlapOk.add(big.id); an(big, E('fade', 200, 1400)); }
  const kk = tt(c, k.kicker, { x: g.M, y: g.M, w: g.w, size: 2.4, face: s.y.l, color: ak(s, t.bg2), name: 'Kicker', align: 'center', lines: 1 });
  an(kk, E('fade', 300, 500));
  const r = block(c, s, { head: k.head, sub: k.sub }, { x: g.M, w: g.w, y0: H * 0.3, y1: H * by(g, 0.7, 0.68, 0.68), anchor: 'middle', align: 'center', hs: by(g, 8, 9, 9.5), delay: 700, lines: 3 });
  const scr = tt(c, k.head2, { x: g.M, y: 0, w: g.w, size: by(g, 6.5, 7, 7), face: s.y.s, color: t.accent, name: 'Script line', align: 'center', lines: 1 });
  if (scr) { scr.y = Math.round((r.top - scr.h - 0.6 * u) * 100) / 100; an(scr, E('fade', 500, 800)); }
  btn(c, s, k.cta, W / 2, r.bottom + 4 * u, { anchor: 'center', outline: true, color: t.ink, delay: 1900 });
  an(tt(c, k.web, { x: g.M, y: H - g.M - 2.8 * u, w: g.w, size: 2.3, face: s.y.l, color: t.muted, name: 'Website', align: 'center', lines: 1 }), E('fade', 2200, 500));
  end(c, k, 7000);
}

/** Product plinth: gradient studio, sun disc, two cylinders, round product photo, price seal, copy top-left. */
export function a6Plinth(c: Ctx, k: Copy) {
  const s = sty(c, k), { t } = s, { W, H, u } = c, g = geo(c, 7);
  c.bg(grad(t.bg, t.bg2, 180));
  const cx = W * 0.64, sunR = W * 0.27;
  an(c.circle(cx, H * by(g, 0.46, 0.5, 0.5), sunR, withAlpha(t.accent2, 0.55), 'Sun disc'), E('pop', 0, 900));
  const cyl = (x: number, w: number, top: number, col: string, name: string, delay: number) => {
    const eh = w * 0.16;
    const body = c.rect(x, top + eh / 2, w, H - top, grad(mix(col, '#000000', 0.04), mix(col, '#000000', 0.16), 90), `${name} body`);
    const lid = c.ellipse(x, top, w, eh, mix(col, '#ffffff', 0.18), `${name} top`);
    an([body, lid], E('rise', delay, 800));
    return top;
  };
  const base = t.dark ? mix(t.surface, '#ffffff', 0.06) : mix(t.surface, t.bg2, 0.3);
  const topA = H * by(g, 0.7, 0.7, 0.72), wA = W * 0.4;
  cyl(cx - wA / 2, wA, topA, base, 'Tall plinth', 200);
  const D = W * 0.32;
  an(pic(c, k, 0, cx - D / 2, topA - D * 0.92, D, D, { frame: 'circle', name: 'Product photo', shadow: true }), E('drop', 600, 800));
  const wB = W * 0.26, topB = H * by(g, 0.84, 0.84, 0.86);
  cyl(g.M * 0.6, wB, topB, mix(base, t.accent2, 0.25), 'Low plinth', 350);
  const r = block(c, s, k, { x: g.M, w: W * 0.44, y0: g.M, y1: topB - by(g, 22, 24, 24) * u, hs: by(g, 7.4, 8, 8.6), lines: 4 });
  if (k.price) {
    const SD = by(g, 14, 15, 15) * u, sx = g.M * 0.6 + wB / 2 - SD / 2, sy = topB - SD - 1 * u;
    an([c.path(sx, sy, SD, SD, seal(SD), t.accent, 'Price seal'), tt(c, k.price, { x: sx + SD * 0.12, y: sy + SD * 0.33, w: SD * 0.76, size: 3.2, face: s.y.h, color: on(t.accent, t.onAccent, 3), name: 'Price', align: 'center', lines: 1 })!], E('pop', 1500, 550), loop('pulse', 2200));
  }
  btn(c, s, k.cta, g.M, r.bottom + 3.4 * u, { delay: 1800 });
  end(c, k, 7000);
}

/** Botanical card: line-art sprigs at two corners, centred paper card with hairline, serif copy, detail lines. */
export function a6Botanic(c: Ctx, k: Copy) {
  const s = sty(c, k), { t } = s, { W, H, u } = c, g = geo(c, 7);
  c.bg(t.bg);
  const sw = W * 0.34, sh = W * 0.6;
  an(c.path(-W * 0.04, H - sh * 0.86, sw, sh, sprig(sw, sh, 7), withAlpha(t.accent, 0.55), 'Sprig left', { rot: -24 }), E('rise', 0, 1000));
  an(c.path(W - sw * 0.92, -sh * 0.12, sw, sh, sprig(sw, sh, 6), withAlpha(t.accent, 0.4), 'Sprig right', { rot: 156 }), E('drop', 200, 1000));
  const cw = W * 0.7, ch = H * by(g, 0.68, 0.64, 0.6), cx0 = (W - cw) / 2, cy0 = (H - ch) / 2;
  an(c.rect(cx0, cy0, cw, ch, t.surface, 'Card', { radius: 0.8 * u, shadow: { c: withAlpha('#000000', 0.12), x: 0, y: 1.2 * u, blur: 4 * u } }), E('rise', 300, 800));
  an(c.rect(cx0 + 2 * u, cy0 + 2 * u, cw - 4 * u, ch - 4 * u, NONE, 'Card hairline', { stroke: { c: withAlpha(t.accent, 0.5), w: Math.max(1.5, 0.14 * u) } }), E('fade', 700, 600));
  const ix = cx0 + 6 * u, iw = cw - 12 * u;
  const det = [k.date, k.place].filter(Boolean).join('  ·  ');
  const r = block(c, s, { kicker: k.kicker, head: k.head, sub: k.sub }, { x: ix, w: iw, y0: cy0 + 6 * u, y1: cy0 + ch - (det ? 14 : 8) * u, anchor: 'middle', align: 'center', bg: t.surface, hs: by(g, 7.2, 7.8, 8.2), delay: 700, lines: 4 });
  const dy = r.bottom + 3 * u;
  if (det) {
    an([hair(c, W / 2 - 8 * u, dy, 16 * u, t.accent, 'Divider'), c.path(W / 2 - 0.9 * u, dy - 0.9 * u, 1.8 * u, 1.8 * u, poly([[0.9 * u, 0], [1.8 * u, 0.9 * u], [0.9 * u, 1.8 * u], [0, 0.9 * u]]), t.accent, 'Divider diamond')], E('wipe', 1500, 600));
    an(tt(c, det, { x: ix, y: dy + 2.4 * u, w: iw, size: 2.4, face: s.y.l, color: t.ink, name: 'Details', align: 'center', lines: 2 }), E('fade', 1700, 500));
  }
  an(tt(c, k.web ?? k.handle, { x: g.M, y: H - g.M * 0.75 - 2.8 * u, w: g.w, size: 2.3, face: s.y.l, color: t.muted, name: 'Website', align: 'center', lines: 1 }), E('fade', 2000, 500));
  end(c, k, 7000);
}

/** Triptych: centred serif header, three photo panels (soft tabs + a taller arch in the middle), captions. */
export function a6Triptych(c: Ctx, k: Copy) {
  const s = sty(c, k), { t } = s, { W, H, u } = c, g = geo(c, 6);
  c.bg(t.bg);
  const r = block(c, s, { kicker: k.kicker, head: k.head }, { x: g.M, w: g.w, y0: g.M, y1: H * by(g, 0.27, 0.27, 0.27), align: 'center', anchor: 'middle', hs: by(g, 6.8, 7.6, 8), lines: 2 });
  const gap = 2.2 * u, pw = (g.w - 2 * gap) / 3;
  const y0 = r.bottom + 4 * u, y1 = H - g.M - 6 * u;
  for (let i = 0; i < 3; i++) {
    const x = g.M + i * (pw + gap), mid = i === 1;
    const py = mid ? y0 : y0 + 7 * u, phh = y1 - py;
    an(pic(c, k, i, x, py, pw, phh, { mask: mid ? archM(pw, phh) : 'M0 1V.08Q0 0 .08 0H.92Q1 0 1 .08V1Z', name: `Panel ${i + 1}` }), E('rise', 300 + i * 220, 800));
    an(tt(c, k.items?.[i], { x, y: y1 + 1.8 * u, w: pw, size: 2.3, face: s.y.l, color: t.muted, name: `Caption ${i + 1}`, align: 'center', lines: 1 }), E('fade', 1100 + i * 200, 500));
  }
  end(c, k, 7000);
}

/** Gallery mat: framed photo on a wall, museum label card and headline in the right column. */
export function a6Gallery(c: Ctx, k: Copy) {
  const s = sty(c, k), { t } = s, { W, H, u } = c, g = geo(c, 7);
  c.bg(grad(t.bg, t.bg2, 180));
  const fw = W * by(g, 0.5, 0.54, 0.6), fh = fw * 1.24, fx = g.M, fy = (H - fh) / 2;
  const wood = t.dark ? '#c9ae78' : '#2b2622';
  an(c.rect(fx, fy, fw, fh, wood, 'Frame', { shadow: { c: withAlpha('#000000', 0.3), x: 1.2 * u, y: 2 * u, blur: 4 * u } }), E('fade', 0, 700));
  const mat = 2.4 * u, inner = 6 * u;
  an(c.rect(fx + mat, fy + mat, fw - 2 * mat, fh - 2 * mat, '#fbf8f2', 'Mat'), E('fade', 100, 700));
  an(pic(c, k, 0, fx + mat + inner, fy + mat + inner, fw - 2 * (mat + inner), fh - 2 * (mat + inner), { name: 'Artwork photo' }), E('fade', 300, 1000));
  const rx = fx + fw + 6 * u, rw = W - g.M - rx;
  const r = block(c, s, { kicker: k.kicker, head: k.head }, { x: rx, w: rw, y0: fy, y1: H * 0.56, hs: by(g, 6.4, 7, 7.6), lines: 5 });
  const ly = Math.max(r.bottom + 4 * u, H * 0.58), lh = fy + fh - ly;
  const card = an(c.rect(rx, ly, rw, lh, t.surface, 'Label card', { shadow: { c: withAlpha('#000000', 0.1), x: 0, y: 0.6 * u, blur: 2 * u } }), E('rise', 1200, 600));
  const lab = [k.head2, k.sub, [k.date, k.place].filter(Boolean).join(' · ')].filter(Boolean);
  let y = ly + 3 * u;
  lab.forEach((v, i) => {
    const o = tt(c, v, { x: rx + 3 * u, y, w: rw - 6 * u, size: i === 0 ? 3.2 : 2.4, face: i === 0 ? s.y.i : i === 1 ? s.y.b : { ...s.y.l, ls: 0.08 }, color: i === 1 ? t.muted : t.ink, name: `Label line ${i + 1}`, lines: i === 1 ? 4 : 3 });
    if (o) { an(o, E('fade', 1500 + i * 200, 500)); y = o.y + o.h + 1.6 * u; }
  });
  card.h = Math.round((Math.max(y + 1.4 * u, ly + lh) - ly) * 100) / 100;
  if (card.y + card.h > H - g.M * 0.5) card.y = Math.round((H - g.M * 0.5 - card.h) * 100) / 100;
  end(c, k, 7000);
}

/** Colour swatches: brand palette reveal, staggered tall chips with names and hex codes, headline above. */
export function a6Swatch(c: Ctx, k: Copy) {
  const s = sty(c, k), { t } = s, { W, H, u } = c, g = geo(c, 7);
  c.bg(t.bg);
  grain(c, t.ink, 500, 0.05);
  an(lockup(c, k.brand, g.M, g.M, t.ink, s, { size: 2.3 }), E('fade', 100, 500));
  const r = block(c, s, { kicker: k.kicker, head: k.head, sub: k.sub }, { x: g.M, w: g.w * 0.8, y0: g.M + 9 * u, y1: H * by(g, 0.42, 0.42, 0.42), hs: by(g, 7, 7.8, 8.4), lines: 3 });
  const list = (k.items ?? []).slice(0, 5).map((x) => { const m = x.match(/^(.*?)\s*(#[0-9a-fA-F]{6})$/); return m ? { n: m[1]!, c: m[2]!.toLowerCase() } : { n: x, c: t.accent }; });
  const n = list.length || 1, gap = 1.8 * u, sw = (g.w - gap * (n - 1)) / n;
  const bot = H - g.M - 9 * u, top0 = r.bottom + 5 * u;
  list.forEach((it, i) => {
    const hh = (bot - top0) * [0.88, 1, 0.8, 0.94, 0.86][i % 5]!, x = g.M + i * (sw + gap);
    an(c.rect(x, bot - hh, sw, hh, it.c, `Swatch ${i + 1}`, { radius: 0.8 * u, ...(it.c === t.bg ? { stroke: { c: t.line, w: 2 } } : {}) }), E('rise', 600 + i * 160, 700));
    const nm = tt(c, it.n, { x, y: bot + 1.6 * u, w: sw, size: 2.3, face: { ...s.y.l, ls: 0.06 }, color: t.ink, name: `Swatch name ${i + 1}`, lines: 2 });
    an(nm, E('fade', 1200 + i * 120, 400));
    an(tt(c, it.c.toUpperCase(), { x, y: (nm ? nm.y + nm.h : bot + 4.6 * u) + 0.6 * u, w: sw, size: 2.3, face: s.y.b, color: t.muted, name: `Swatch code ${i + 1}`, lines: 1 }), E('fade', 1300 + i * 120, 400));
  });
  end(c, k, 7000);
}

/** Ingredient drop: big tinted disc, glossy drop, three callouts with leader lines, header and footnote. */
export function a6Drop(c: Ctx, k: Copy) {
  const s = sty(c, k), { t } = s, { W, H, u } = c, g = geo(c, 7);
  c.bg(t.bg);
  const r = block(c, s, { kicker: k.kicker, head: k.head }, { x: g.M, w: g.w, y0: g.M, y1: H * by(g, 0.27, 0.27, 0.27), align: 'center', anchor: 'middle', hs: by(g, 6.6, 7.4, 7.8), lines: 2 });
  const cy = (r.bottom + H - g.M - 8 * u) / 2 + 2 * u, R = Math.min(W * 0.27, (H - g.M - 8 * u - r.bottom) * 0.5);
  an(c.circle(W / 2, cy, R, t.bg2, 'Disc'), E('pop', 200, 800));
  an(c.circle(W / 2, cy, R * 1.18, NONE, 'Disc ring', { stroke: { c: t.line, w: Math.max(1.5, 0.14 * u) } }), E('fade', 500, 800));
  const dw = R * 0.82, dh = R * 1.16, dx = W / 2 - dw / 2, dy = cy - dh * 0.55;
  an(c.path(dx, dy, dw, dh, dropD(dw, dh), grad(mix(t.accent, '#ffffff', 0.25), t.accent, 160), 'Drop'), E('drop', 600, 900), loop('breathe', 3200));
  an(c.ellipse(dx + dw * 0.22, dy + dh * 0.48, dw * 0.16, dh * 0.22, withAlpha('#ffffff', 0.45), 'Drop shine', { rot: -18 }), E('fade', 1200, 500));
  const cwid = W * 0.24;
  const spots: [number, number, boolean][] = [[g.M, cy - R * 0.62, false], [W - g.M - cwid, cy - R * 0.1, true], [g.M, cy + R * 0.48, false]];
  (k.items ?? []).slice(0, 3).forEach((it, i) => {
    const [x, y, right] = spots[i]!;
    const tx0 = tt(c, it, { x, y, w: cwid, size: 2.6, face: s.y.l, color: t.ink, name: `Callout ${i + 1}`, align: right ? 'right' : 'left', lines: 3 });
    if (!tx0) return;
    const ly = tx0.y + tx0.h / 2, lx0 = right ? W / 2 + dw * 0.48 : x + cwid + 1.5 * u, lx1 = right ? x - 1.5 * u : W / 2 - dw * 0.48;
    const line = hair(c, Math.min(lx0, lx1), ly, Math.abs(lx1 - lx0), t.accent, `Leader ${i + 1}`);
    const dot = c.circle(right ? lx0 : lx1, ly + 0.08 * u, 0.7 * u, t.accent, `Leader dot ${i + 1}`);
    an([tx0, line, dot], E('fade', 1400 + i * 250, 500));
  });
  an(tt(c, k.sub, { x: g.M, y: H - g.M - 5.6 * u, w: g.w, size: 2.6, face: s.y.b, color: t.muted, name: 'Footnote', align: 'center', lines: 2 }), E('fade', 2200, 500));
  end(c, k, 7000);
}

/** Editorial quote: accent spine with a rotated brand, oversized quote mark, italic serif quote, attribution rule. */
export function a6Quote(c: Ctx, k: Copy) {
  const s = sty(c, k), { t } = s, { W, H, u } = c, g = geo(c, 7);
  c.bg(t.bg);
  const sp = W * 0.1;
  an(c.rect(0, 0, sp, H, t.accent, 'Spine'), E('wipe', 0, 700));
  const vb = tt(c, k.brand, { x: sp / 2 - H * 0.35, y: H / 2 - 1.6 * u, w: H * 0.7, size: 2.4, face: s.y.l, color: on(t.accent, t.onAccent), name: 'Spine brand', align: 'center', lines: 1, extra: { rot: -90 } });
  if (vb) c.overlapOk.add(vb.id);
  an(vb, E('fade', 500, 600));
  const x = sp + 7 * u, w = W - x - g.M;
  const mark = tt(c, '“', { x: x - 1 * u, y: g.M - 4 * u, w: 20 * u, size: 26, face: s.y.h, color: t.accent2, name: 'Quote mark', lines: 1 });
  if (mark) mark.fill = { t: 'solid', c: on(t.bg, t.accent, 3) };
  if (mark) { c.overlapOk.add(mark.id); an(mark, E('pop', 200, 600)); }
  const r = block(c, s, { head: k.quote ?? k.head }, { x, w, y0: g.M + 14 * u, y1: H - g.M - 16 * u, anchor: 'middle', hs: by(g, 7, 7.6, 8), italicHead: true, lines: 7, delay: 500 });
  an(hair(c, x, r.bottom + 4 * u, 10 * u, t.accent, 'Attribution rule'), E('wipe', 1500, 500));
  an(tt(c, k.author, { x, y: r.bottom + 6 * u, w, size: 2.6, face: s.y.l, color: t.ink, name: 'Author', lines: 1 }), E('fade', 1700, 500));
  an(tt(c, k.role, { x, y: r.bottom + 9.6 * u, w, size: 2.4, face: s.y.b, color: t.muted, name: 'Author role', lines: 1 }), E('fade', 1900, 500));
  end(c, k, 7000);
}

/** Evening invitation: glow, double gold frame, script line, serif title, divider, three detail columns, RSVP. */
export function a6Invite(c: Ctx, k: Copy) {
  const s = sty(c, k), { t } = s, { W, H, u } = c, g = geo(c, 11);
  c.bg({ t: 'radial', cx: 0.5, cy: 0.35, r: 0.8, stops: [{ o: 0, c: t.bg2 }, { o: 1, c: t.bg }] });
  an([c.rect(4 * u, 4 * u, W - 8 * u, H - 8 * u, NONE, 'Frame outer', { stroke: { c: t.accent, w: Math.max(2, 0.24 * u) } }), c.rect(5.4 * u, 5.4 * u, W - 10.8 * u, H - 10.8 * u, NONE, 'Frame inner', { stroke: { c: withAlpha(t.accent, 0.55), w: Math.max(1.5, 0.12 * u) } })], E('fade', 0, 800));
  for (const [x, y] of [[4, 4], [96, 4], [4, 96], [96, 96]] as const) an(c.path(x * W / 100 - 1.4 * u, y * H / 100 - 1.4 * u, 2.8 * u, 2.8 * u, poly([[1.4 * u, 0], [2.8 * u, 1.4 * u], [1.4 * u, 2.8 * u], [0, 1.4 * u]]), t.accent, 'Corner diamond'), E('pop', 300, 400));
  const colsY = H * by(g, 0.68, 0.7, 0.7);
  const scr = tt(c, k.head2, { x: g.M, y: g.M + 4 * u, w: g.w, size: by(g, 6.4, 7, 7.4), face: s.y.s, color: t.accent, name: 'Script line', align: 'center', lines: 1 });
  an(scr, E('fade', 300, 900));
  const r = block(c, s, { kicker: k.kicker, head: k.head, sub: k.sub }, { x: g.M, w: g.w, y0: (scr ? scr.y + scr.h : g.M) + 2 * u, y1: colsY - 7 * u, align: 'center', anchor: 'middle', hs: by(g, 7, 7.8, 8.4), delay: 700, lines: 3 });
  const dy = r.bottom + 3.4 * u;
  an([hair(c, W / 2 - 14 * u, dy, 11 * u, t.accent, 'Divider left'), hair(c, W / 2 + 3 * u, dy, 11 * u, t.accent, 'Divider right'), c.path(W / 2 - 1.2 * u, dy - 1.2 * u, 2.4 * u, 2.4 * u, poly([[1.2 * u, 0], [2.4 * u, 1.2 * u], [1.2 * u, 2.4 * u], [0, 1.2 * u]]), t.accent, 'Divider diamond')], E('wipe', 1500, 600));
  const vals = [k.date, k.time, k.place].filter(Boolean) as string[];
  const cw = g.w / Math.max(1, vals.length);
  vals.forEach((v, i) => {
    const x = g.M + i * cw;
    if (i) an(vhair(c, x, colsY, 7 * u, withAlpha(t.accent, 0.6), `Column rule ${i}`), E('fade', 1700, 400));
    an(tt(c, v, { x: x + 1.5 * u, y: colsY + 0.6 * u, w: cw - 3 * u, size: 2.5, face: s.y.l, color: t.ink, name: `Detail ${i + 1}`, align: 'center', lines: 2 }), E('fade', 1800 + i * 150, 500));
  });
  btn(c, s, k.cta, W / 2, colsY + 11 * u, { anchor: 'center', delay: 2300 });
  end(c, k, 7500);
}

/** Lookbook: 2 x 2 photo grid with numbered tabs, serif headline and numbered piece list. */
export function a6Lookbook(c: Ctx, k: Copy) {
  const s = sty(c, k), { t } = s, { W, H, u } = c, g = geo(c, 6);
  c.bg(t.bg);
  const tall = g.tall;
  const gx = tall ? g.M : W * 0.42, gy = tall ? H * 0.31 : g.M, gw = tall ? g.w : W - g.M - gx, gh = tall ? H - g.M - gy - 7 * u : H - 2 * g.M;
  const gap = 1.4 * u, cw = (gw - gap) / 2, ch = (gh - gap) / 2;
  for (let i = 0; i < 4; i++) {
    const x = gx + (i % 2) * (cw + gap), y = gy + Math.floor(i / 2) * (ch + gap);
    an(pic(c, k, i, x, y, cw, ch, { name: `Look ${i + 1}` }), E('fade', 200 + i * 200, 800));
    const tab = c.rect(x, y, 6.4 * u, 4.6 * u, t.surface, `Look tab ${i + 1}`);
    an([tab, tt(c, `0${i + 1}`, { x, y: y + 1.1 * u, w: 6.4 * u, size: 2.3, face: s.y.l, color: t.ink, name: `Look number ${i + 1}`, align: 'center', lines: 1 })!], E('pop', 900 + i * 150, 400));
  }
  const lx = g.M, lw = tall ? g.w : gx - g.M - 4 * u;
  const r = block(c, s, { kicker: k.kicker, head: k.head }, { x: lx, w: lw, y0: g.M, y1: tall ? gy - 3 * u : H * 0.52, hs: by(g, 6.6, 8, 8), lines: 4 });
  if (!tall) {
    let y = r.bottom + 4 * u;
    (k.items ?? []).slice(0, 4).forEach((it, i) => {
      an(hair(c, lx, y, lw, t.line, `List rule ${i + 1}`), E('wipe', 1300 + i * 120, 400));
      const o = tt(c, `0${i + 1}  ${it}`, { x: lx, y: y + 1.2 * u, w: lw, size: 2.4, face: s.y.l, color: t.ink, name: `Piece ${i + 1}`, lines: 1 });
      an(o, E('fade', 1400 + i * 120, 400));
      y += 5.6 * u;
    });
  }
  const foot = tall ? [k.web ?? k.handle, k.cta].filter(Boolean).join('   ·   ') : (k.web ?? k.handle);
  an(tt(c, foot, { x: tall ? g.M : lx, y: H - g.M - 3 * u, w: tall ? g.w : lw, size: 2.3, face: { ...s.y.l, ls: 0.04 }, color: t.muted, name: 'Footer', lines: tall ? 1 : 2, align: tall ? 'center' : 'left', extra: tall ? {} : { y: H - g.M - 6 * u } }), E('fade', 2000, 500));
  end(c, k, 7000);
}
void rr; void circ; void ([] as Pt[]); void ([] as Obj[]);
