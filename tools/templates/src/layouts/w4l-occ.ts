/**
 * W4-L occasions (Thanksgiving, Halloween, Christmas, New Year, anniversary, parents' days, greeting cards) in the
 * editorial / Swiss / foil / doodle / duotone style sets. Square posts, stories and 5×7 cards.
 * Motifs: labels.motif (pumpkin, maple, oak, acorn, wheat, ornament, fir, holly, bat, heart, flute, candle, star,
 * flower, gift, leaf, dove, moon, sparkle). Original compositions for ShobFree Art.
 */
import type { Fill, Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { contrast } from '../color.ts';
import { lf, FX, fx, foil, foilSolid, duo, duoCols, D, ink, gridD, issueLine, postmark, stamp, rows, on, chip, hollow, pp, rectP, ellPts, disc, thick, hole, mix, withAlpha, read, onColor, ringD, halftone, pair, parts, soft, heartPts, photo, ARCH, leader, type Box, type Pt } from './w4l-kit.ts';
import { barcodeD } from './w4d-kit.ts';
import { motifFill, motifLine } from './w4l-help.ts';

const f1 = (v: number) => (Math.round(v * 10) / 10).toString();
const kinds = (k: Copy, fb: string) => (k.labels?.motif ?? fb).split(',');
/** Readable accent for text on given grounds. */
const acc = (c: Ctx, bgs: string[], need = 4.6) => read(c.pal.accent, bgs, need);
/** Details line from copy. */
const det = (k: Copy) => [k.date, k.time, k.place].filter(Boolean).join('  ·  ');

/* 1 — Magazine cover: masthead, framed photo, italic cover headline, cover lines, issue line. */
export function l4OccCover(c: Ctx, k: Copy) {
  const L = lf(c, 6.5), { W, H, u, pal } = c, M = L.M;
  c.bg(pal.bg);
  const mast = c.text(k.labels?.mast ?? 'Season', { x: M, y: M * 0.7, w: W - 2 * M, size: (L.tall ? 17 : 15) * u, face: FX.didoneBlack(), color: pal.ink, align: 'center', maxLines: 1, name: 'Masthead' });
  const iy = mast.y + mast.h + 0.6 * u;
  issueLine(c, k.kicker ?? '', M, iy, W - 2 * M, 2.4 * u, pal.muted, pal.ink, FX.monoB());
  const py = iy + 6 * u;
  const ph = (L.tall ? 0.42 : L.port ? 0.4 : 0.36) * H;
  const [dark, light] = duoCols(c, k);
  if (k.labels?.duo) duo(c, M, py, W - 2 * M, ph, dark, light, k.labels?.photo);
  else photo(c, M, py, W - 2 * M, ph, 'none', k.labels?.photo);
  // corner flash
  if (k.labels?.flash) {
    const r = 11 * u, cx = W - M - r * 0.6, cy = py + r * 0.6;
    c.circle(cx, cy, r, pal.accent, 'Cover flash');
    c.text(k.labels.flash, { x: cx - r * 0.75, y: 0, w: r * 1.5, size: 2.8 * u, role: 'label', color: pal.onAccent, align: 'center', maxLines: 3, name: 'Flash text' }).y = cy - 2.6 * u;
  }
  const items = (k.items ?? []).slice(0, L.tall ? 3 : 2).map(pair);
  const bt = py + ph + 3 * u, bb = H - M * 0.8;
  const split = !L.tall && items.length > 0;
  const hb: Box = split ? { x: M, y: bt, w: (W - 2 * M) * 0.6, h: bb - bt } : { x: M, y: bt, w: W - 2 * M, h: (bb - bt) * (items.length ? 0.55 : 1) };
  rows(c, hb, [
    [k.head, (L.tall ? 9 : 7.6) * u, fx(k.labels?.hf, FX.playIt()), pal.ink, 'Headline', 3],
    [k.sub, 2.8 * u, FX.serifBody(), pal.muted, 'Subheading', 3, 1],
  ], { align: split ? 'left' : 'center', anchor: 'top' });
  if (items.length) {
    const cb: Box = split ? { x: M + (W - 2 * M) * 0.64, y: bt, w: (W - 2 * M) * 0.36, h: bb - bt } : { x: M, y: bt + (bb - bt) * 0.58, w: W - 2 * M, h: (bb - bt) * 0.42 };
    if (split) c.rect(cb.x - 2 * u, cb.y, 0.15 * u, cb.h * 0.9, pal.ink, 'Column rule');
    else c.rect(cb.x, cb.y, cb.w, 0.15 * u, pal.ink, 'Cover rule');
    const rh = cb.h / items.length;
    items.forEach(([a, b], i) => rows(c, { x: cb.x, y: cb.y + i * rh + 0.8 * u, w: cb.w, h: rh - 1.6 * u }, [[a, 2.4 * u, FX.monoB(), acc(c, [pal.bg]), 'Cover line kicker', 1], [b, 3.4 * u, FX.didone(), pal.ink, 'Cover line', 2, 0.4]], { align: split ? 'left' : 'center', anchor: 'top' }));
  }
}

/* 2 — Swiss numeral: giant date numeral, hairline grid, motif disc, flush-left text and detail table. */
export function l4OccSwiss(c: Ctx, k: Copy) {
  const L = lf(c, 6.5), { W, H, u, pal } = c, M = L.M;
  c.bg(pal.bg);
  c.path(0, 0, W, H, gridD(W, H, 6, L.tall ? 12 : L.port ? 8 : 6, 0.08 * u), withAlpha(pal.ink, 0.09), 'Grid');
  const num = k.labels?.num ?? '25';
  const n = c.text(num, { x: M - 1.5 * u, y: M * 0.4, w: W - 2 * M, size: (L.tall ? 62 : L.port ? 52 : 46) * u, face: FX.swiss(), color: pal.accent, maxLines: 1, name: 'Giant numeral', lineH: 0.86 });
  c.hug(n, 0);
  const ds = (L.tall ? 26 : 22) * u;
  const clash = n.x + n.w > W - M - ds - 2 * u;
  const dx = W - M - ds, dy = clash ? n.y + n.h + 2 * u : n.y + n.h - ds * (L.tall ? 0.2 : 0.55);
  c.circle(dx + ds / 2, dy + ds / 2, ds / 2, pal.ink, 'Motif disc');
  const kind = kinds(k, 'star')[0]!;
  ink(c, dx + ds * 0.22, dy + ds * 0.2, ds * 0.56, ds * 0.6, motifLine(kind, ds * 0.56, ds * 0.6, c.r), pal.bg, 0.55 * u, 'Motif line art');
  const ty = Math.max(n.y + n.h + 4 * u, dy + ds + 3 * u);
  const tb: Box = { x: M, y: ty, w: W - 2 * M, h: H - M - ty - (k.date || k.place ? 13 * u : 0) };
  rows(c, tb, [
    [k.kicker, 2.6 * u, FX.monoB(), pal.muted, 'Kicker', 1],
    [k.head, (L.tall ? 13 : 8) * u, FX.swiss(), pal.ink, 'Headline', 4, 0.8],
    [k.sub, (L.tall ? 3.6 : 2.9) * u, FX.swissR(), pal.muted, 'Subheading', 4, 1.2],
  ], { anchor: L.tall ? 'middle' : 'top' });
  const dl = [k.date, k.time, k.place].filter(Boolean) as string[];
  if (dl.length) {
    const y0 = H - M - 11 * u, cw = (W - 2 * M) / dl.length;
    c.rect(M, y0, W - 2 * M, 0.2 * u, pal.ink, 'Table rule');
    dl.forEach((d, i) => c.text(d, { x: M + i * cw, y: y0 + 1.6 * u, w: cw - 2 * u, size: 2.6 * u, face: FX.swissB(), color: pal.ink, maxLines: 2, name: ['Date', 'Time', 'Place'][i] ?? 'Detail' }));
  }
}

/* 3 — Foil deco: dark ground, foil sunburst, foil-filled motif, foil gradient headline and double frame. */
export function l4OccFoil(c: Ctx, k: Copy) {
  const L = lf(c, 8), { W, H, u, pal } = c, M = L.M;
  const dark = pal.dark, tone = (k.labels?.tone ?? 'gold') as 'gold';
  c.bg(pal.bg);
  c.rect(0, 0, W, H, { t: 'radial', cx: 0.5, cy: 0.35, r: 0.75, stops: [{ o: 0, c: pal.bg2 }, { o: 1, c: pal.bg }] }, 'Glow');
  const G = foil(tone, dark, 120);
  const fr = (i: number, t: number) => pp(rectP(i, i, W - 2 * i, H - 2 * i)) + hole(rectP(i + t, i + t, W - 2 * i - 2 * t, H - 2 * i - 2 * t));
  c.path(0, 0, W, H, fr(3 * u, 0.35 * u) + fr(4.3 * u, 0.12 * u), G, 'Foil frame');
  const cy = H * (L.tall ? 0.3 : L.port ? 0.3 : 0.32), R = Math.min(W * 0.36, H * 0.26);
  let rays = '';
  for (let i = 0; i < 36; i++) { const a = (i / 36) * Math.PI * 2, b = a + Math.PI / 72; rays += pp([[W / 2 + Math.cos(a) * R * 0.62, cy + Math.sin(a) * R * 0.62], [W / 2 + Math.cos(a) * R, cy + Math.sin(a) * R], [W / 2 + Math.cos(b) * R, cy + Math.sin(b) * R], [W / 2 + Math.cos(b) * R * 0.62, cy + Math.sin(b) * R * 0.62]]); }
  c.path(0, 0, W, H, rays, withAlpha(foilSolid(tone, dark), 0.5), 'Foil sunburst');
  c.path(W / 2 - R * 0.6, cy - R * 0.6, R * 1.2, R * 1.2, ringD(R * 0.6, R * 0.6, R * 0.58, 0.3 * u, 64), G, 'Foil ring');
  const ms = R * 0.78, kind = kinds(k, 'star')[0]!;
  c.path(W / 2 - ms / 2, cy - ms / 2, ms, ms, motifFill(kind, ms, ms), foil(tone, dark, 135), 'Foil motif');
  const tb: Box = { x: M + 2 * u, y: cy + R + 4 * u, w: W - 2 * M - 4 * u, h: H - M - 3 * u - (cy + R + 4 * u) };
  const hcol: Fill = foil(tone, dark, 90);
  rows(c, tb, [
    [k.kicker, 2.6 * u, FX.cinzel(), dark ? foilSolid(tone, true) : read(foilSolid(tone, false), [pal.bg], 4.6), 'Kicker', 2],
    [k.head, (L.tall ? 11 : 9) * u, fx(k.labels?.hf, FX.cinzelB()), pal.ink, 'Headline', 3, 1],
    [k.head2, (L.tall ? 8 : 6.5) * u, FX.vibes(), dark ? foilSolid(tone, true) : read(foilSolid(tone, false), [pal.bg], 3.2), 'Script line', 1, 0.6],
    [k.sub, 2.8 * u, FX.serifIt(), pal.muted, 'Message', 3, 1.2],
    [det(k) || undefined, 2.4 * u, FX.cinzel(), pal.ink, 'Details', 2, 1.4],
  ], { align: 'center' });
  const hd = c.objs.filter((o) => o.name === 'Headline').pop();
  if (hd && hd.type === 'text') hd.fill = hcol;
}

/* 4 — Doodle: hand-drawn motifs around hand lettering, scribble underline, arrow to the CTA. */
export function l4OccDoodle(c: Ctx, k: Copy) {
  const L = lf(c, 7), { W, H, u, pal } = c, M = L.M;
  c.bg(pal.bg);
  const list = kinds(k, 'heart,star,sparkle,flower');
  const s = (L.tall ? 14 : 12) * u, sw = 0.5 * u;
  const tb: Box = { x: M + 2 * u, y: H * (L.tall ? 0.3 : 0.26), w: W - 2 * M - 4 * u, h: H * (L.tall ? 0.42 : 0.5) };
  // ring of doodles around the text block
  const ring: Pt[] = L.tall
    ? [[0.08, 0.06], [0.42, 0.04], [0.74, 0.08], [0.12, 0.18], [0.62, 0.18], [0.06, 0.8], [0.4, 0.86], [0.72, 0.8], [0.2, 0.92], [0.78, 0.92]]
    : [[0.05, 0.05], [0.36, 0.04], [0.68, 0.06], [0.85, 0.2], [0.04, 0.4], [0.86, 0.5], [0.06, 0.78], [0.3, 0.84], [0.62, 0.86], [0.84, 0.8]];
  ring.forEach(([px, py], i) => {
    const kind = list[i % list.length]!, x = W * px, y = H * py, col = i % 3 === 0 ? pal.accent : i % 3 === 1 ? withAlpha(pal.ink, 0.7) : pal.accent2;
    if (kind === 'sparkle') c.path(x + s * 0.2, y + s * 0.2, s * 0.6, s * 0.6, D.sparkle(s * 0.6), col, 'Doodle sparkle');
    else ink(c, x, y, s, s, motifLine(kind, s, s, c.r), col, sw, `Doodle ${kind}`);
  });
  rows(c, tb, [
    [k.kicker, 3.6 * u, FX.hand(), acc(c, [pal.bg]), 'Kicker', 2],
    [k.head, (L.tall ? 15 : 12.5) * u, fx(k.labels?.hf, FX.hand()), pal.ink, 'Headline', 3, 0.4],
    [k.sub, 3.2 * u, FX.print(), pal.muted, 'Message', 4, 3],
    [det(k) || undefined, 2.9 * u, FX.print(), pal.ink, 'Details', 2, 1.2],
  ], { align: 'center' });
  const hd = c.objs.filter((o) => o.name === 'Headline').pop();
  if (hd && hd.type === 'text') {
    const w = Math.min(hd.w * 0.7, W * 0.5);
    ink(c, W / 2 - w / 2, hd.y + hd.h * 0.98, w, 2.6 * u, D.underline(w, 2.6 * u, c.r), pal.accent, sw * 1.3, 'Underline scribble');
  }
  if (k.cta) {
    const t = c.text(k.cta, { x: M, y: 0, w: W - 2 * M, size: 4.4 * u, face: FX.marker(), color: acc(c, [pal.bg], 4.6), align: 'center', maxLines: 1, name: 'Call to action' });
    t.y = H - M - t.h - (L.tall ? 10 * u : 1 * u);
    c.hug(t, 0);
    ink(c, t.x - 11 * u, t.y - 4 * u, 9 * u, 6 * u, D.arrow(9 * u, 6 * u, c.r, 1), pal.ink, sw, 'Arrow doodle');
  }
}

/* 5 — Duotone photo with a solid text band and thin line-art motifs over the photo. */
export function l4OccDuotone(c: Ctx, k: Copy) {
  const L = lf(c, 7), { W, H, u, pal } = c, M = L.M;
  c.bg(pal.bg);
  const [dark, light] = duoCols(c, k);
  const ph = H * (L.tall ? 0.58 : L.port ? 0.56 : 0.54);
  duo(c, 0, 0, W, ph, dark, light, k.labels?.photo);
  const kind = kinds(k, 'leaf')[0]!, s = 10 * u;
  for (let i = 0; i < 3; i++) ink(c, W - M - s - i * s * 1.2, M + (i % 2) * s * 0.5, s, s, motifLine(kind, s, s, c.r), withAlpha('#ffffff', 0.85), 0.4 * u, 'Motif line art');
  const band = pal.dark ? pal.bg : dark;
  c.rect(0, ph, W, H - ph, band, 'Text band');
  c.rect(M, ph - 1.1 * u, 22 * u, 2.2 * u, pal.accent, 'Accent bar');
  const fg = onColor(band), mu = withAlpha(fg, 0.86);
  rows(c, { x: M, y: ph + 4 * u, w: W - 2 * M, h: H - ph - 4 * u - M }, [
    [k.kicker, 2.6 * u, 'label', on(band, mix(pal.accent, '#ffffff', 0.35)), 'Kicker', 2],
    [k.head, (L.tall ? 10 : 8.2) * u, fx(k.labels?.hf, FX.grot()), fg, 'Headline', 3, 0.8],
    [k.sub, 2.9 * u, 'body', mu, 'Message', 3, 1],
    [det(k) || undefined, 2.5 * u, FX.monoB(), fg, 'Details', 2, 1.4],
  ], { anchor: 'middle' });
}

/* 6 — Stamp: big perforated postage stamp with motif + value, postmark, editorial caption. */
export function l4OccStamp(c: Ctx, k: Copy) {
  const L = lf(c, 7), { W, H, u, pal } = c, M = L.M;
  c.bg(pal.bg);
  const kind = kinds(k, 'star')[0]!;
  // faint motif scatter
  let d = '';
  const ts = 6 * u;
  for (let y = M * 0.4; y < H; y += ts * 2.6) for (let x = (Math.round(y / ts) % 2) * ts * 1.3; x < W; x += ts * 2.6) d += motifLine(kind, ts, ts, c.r).replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (_m, a: string, b: string) => `${f1(Number(a) + x)} ${f1(Number(b) + y)}`);
  ink(c, 0, 0, W, H, d, withAlpha(pal.ink, 0.08), 0.25 * u, 'Motif scatter');
  const sw = W * (L.tall ? 0.6 : 0.5), sh = sw * 1.2, sx = L.tall ? M + 2 * u : (W - sw) / 2, sy = L.tall ? H * 0.12 : M;
  const ib = stamp(c, sx, sy, sw, sh, '#fffdf8', pal.accent);
  const ms = ib.w * 0.62;
  c.path(ib.x + (ib.w - ms) / 2, ib.y + ib.h * 0.12, ms, ms, motifFill(kind, ms, ms), pal.onAccent, 'Stamp motif');
  c.text(k.labels?.value ?? '2026', { x: ib.x + 2 * u, y: ib.y + ib.h - 7 * u, w: ib.w - 4 * u, size: 3.6 * u, face: FX.didone(), color: pal.onAccent, maxLines: 1, name: 'Stamp value' });
  postmark(c, sx + sw + 9.5 * u, sy + sh * 0.82, 8.5 * u, pal.ink, k.labels?.pm ?? 'Greetings', k.labels?.year ?? 'Season', { waves: false });
  rows(c, { x: M, y: sy + sh + 5 * u, w: W - 2 * M, h: H - (sy + sh + 5 * u) - M * 0.8 }, [
    [k.kicker, 2.6 * u, FX.monoB(), acc(c, [pal.bg]), 'Kicker', 1],
    [k.head, (L.tall ? 9.5 : 7.2) * u, fx(k.labels?.hf, FX.playIt()), pal.ink, 'Headline', 2, 0.6],
    [k.sub, 2.8 * u, FX.serifBody(), pal.muted, 'Message', 3, 0.8],
  ], { align: 'center' });
}

/* 7 — Pattern + card: tiled line motifs with a centred Swiss card. */
export function l4OccPattern(c: Ctx, k: Copy) {
  const L = lf(c, 7), { W, H, u, pal } = c, M = L.M;
  c.bg(pal.bg2);
  const list = kinds(k, 'heart,star');
  const ts = (L.tall ? 11 : 10) * u, step = ts * 1.7;
  list.forEach((kind, ki) => {
    let d = '';
    for (let j = 0, y = -ts * 0.3; y < H; y += step, j++) for (let i = 0, x = -ts * 0.2 + (j % 2) * step / 2; x < W; x += step, i++) {
      if ((i + j) % list.length !== ki) continue;
      d += motifLine(kind, ts, ts, c.r).replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (_m, a: string, b: string) => `${f1(Number(a) + x)} ${f1(Number(b) + y)}`);
    }
    ink(c, 0, 0, W, H, d, withAlpha(ki % 2 ? pal.accent2 : pal.accent, 0.5), 0.35 * u, `Pattern ${kind}`);
  });
  const cw = W - 2 * M - (L.tall ? 0 : 8 * u), ch = H * (L.tall ? 0.42 : L.port ? 0.56 : 0.62);
  const cx = (W - cw) / 2, cy = (H - ch) / 2;
  c.rect(cx, cy, cw, ch, pal.surface, 'Card', { shadow: soft(c, 0.14) });
  c.rect(cx, cy, cw, 1.6 * u, pal.accent, 'Card top bar');
  const p = 6 * u;
  rows(c, { x: cx + p, y: cy + p, w: cw - 2 * p, h: ch - 2 * p }, [
    [k.kicker, 2.6 * u, FX.monoB(), read(pal.accent, [pal.surface]), 'Kicker', 2],
    [k.head, (L.tall ? 12.5 : 8) * u, fx(k.labels?.hf, FX.swiss()), pal.ink, 'Headline', 4, 0.8],
    [k.sub, (L.tall ? 3.6 : 2.9) * u, FX.swissR(), pal.muted, 'Message', 5, 1.2],
    [det(k) || undefined, 2.5 * u, FX.monoB(), pal.ink, 'Details', 2, 1.6],
    [k.brand, 2.4 * u, 'label', pal.muted, 'Brand', 1, 1.6],
  ], { anchor: 'middle' });
}

/* 8 — Letter: typed note on ruled paper with tape, handwritten signature, a doodle in the corner. */
export function l4OccLetter(c: Ctx, k: Copy) {
  const L = lf(c, 7), { W, H, u, pal } = c, M = L.M;
  c.bg(pal.bg);
  const top: Box = { x: M, y: M * 0.8, w: W - 2 * M, h: H * (L.tall ? 0.18 : 0.17) };
  rows(c, top, [
    [k.kicker, 2.6 * u, 'label', acc(c, [pal.bg]), 'Kicker', 1],
    [k.head, (L.tall ? 9 : 7.4) * u, fx(k.labels?.hf, FX.playIt()), pal.ink, 'Headline', 2, 0.6],
  ], { align: 'center', anchor: 'middle' });
  const sx = M + 2 * u, sw = W - 2 * M - 4 * u;
  const sy0 = top.y + top.h + 3 * u, sh = Math.min(H - sy0 - M, sw * 1.15), sy = L.tall ? sy0 + (H - sy0 - M - sh) * 0.35 : sy0;
  c.rect(sx, sy, sw, sh, '#fffdf7', 'Paper sheet', { shadow: soft(c, 0.16) });
  c.rect(sx + 9 * u, sy, 0.2 * u, sh, withAlpha('#c0392b', 0.45), 'Margin line');
  const lg = 5.4 * u;
  let d = '';
  for (let y = sy + 9 * u; y < sy + sh - 3 * u; y += lg) d += pp(rectP(sx + 3 * u, y, sw - 6 * u, 0.1 * u));
  c.path(0, 0, W, H, d, withAlpha('#5b7fbf', 0.3), 'Ruled lines');
  c.rect(sx + sw * 0.4, sy - 1.8 * u, sw * 0.2, 3.6 * u, withAlpha(pal.accent2, 0.75), 'Tape', { rot: -3 });
  const body = k.body ?? k.sub ?? '';
  const bt = c.text(body, { x: sx + 11 * u, y: sy + 9 * u - lg * 0.78, w: sw - 15 * u, size: lg * 0.56, face: { font: 'courier-prime', weight: 400, lineH: lg / (lg * 0.56) }, color: '#2b2b2b', maxH: sh - 24 * u, name: 'Letter text' });
  const sig = c.text(k.labels?.sign ?? k.author ?? '', { x: sx + 11 * u, y: bt.y + bt.h + 1 * u, w: sw - 15 * u, size: 7 * u, face: FX.vibes(), color: read(pal.accent, ['#fffdf7']), maxLines: 1, name: 'Signature' });
  void sig;
  const kind = kinds(k, 'heart')[0]!, s = 10 * u;
  ink(c, sx + sw - s - 3 * u, sy + sh - s - 3 * u, s, s, motifLine(kind, s, s, c.r), pal.accent, 0.45 * u, 'Corner doodle');
}

/* 9 — Menu / programme card: editorial index with dotted leaders and a line-art ornament. */
export function l4OccMenu(c: Ctx, k: Copy) {
  const L = lf(c, 8), { W, H, u, pal } = c, M = L.M;
  c.bg(pal.bg);
  c.rect(2.6 * u, 2.6 * u, W - 5.2 * u, H - 5.2 * u, { t: 'none' }, 'Frame', { stroke: { c: pal.ink, w: 0.14 * u } });
  const kind = kinds(k, 'wheat')[0]!, s = 9 * u;
  ink(c, W / 2 - s / 2, M * 0.7, s, s, motifLine(kind, s, s, c.r), pal.accent, 0.4 * u, 'Ornament');
  const hb: Box = { x: M, y: M * 0.7 + s + 1.5 * u, w: W - 2 * M, h: H * (L.tall ? 0.15 : 0.18) };
  const r = rows(c, hb, [
    [k.kicker, 2.5 * u, FX.monoB(), acc(c, [pal.bg]), 'Kicker', 1],
    [k.head, (L.tall ? 9 : 7.4) * u, fx(k.labels?.hf, FX.didoneIt()), pal.ink, 'Headline', 2, 0.6],
  ], { align: 'center', anchor: 'top' });
  const items = (k.items ?? []).map(pair).slice(0, L.tall ? 8 : 6);
  const ya = r.bottom + 4 * u, yb = H - M - (det(k) ? 8 * u : 2 * u), rh = Math.min((yb - ya) / Math.max(items.length, 1), 11 * u);
  const y0 = ya + ((yb - ya) - rh * items.length) / 2;
  const lx = M + 2 * u, lw = W - 2 * M - 4 * u;
  items.forEach(([a, b], i) => {
    const y = y0 + i * rh;
    const ta = c.text(a, { x: lx, y, w: lw * 0.42, size: Math.min(2.6 * u, rh * 0.32), face: FX.cinzel(), color: acc(c, [pal.bg]), maxLines: 1, name: 'Item label' });
    c.hug(ta, 0);
    const tb = c.text(b, { x: lx + lw * 0.4, y: 0, w: lw * 0.6, size: Math.min(3.4 * u, rh * 0.4), face: FX.serifIt(), color: pal.ink, align: 'right', maxLines: 1, name: 'Item' });
    c.hug(tb, 0);
    tb.y = y + ta.h - tb.h * 0.9;
    const gx = ta.x + ta.w + 1.2 * u, gw = tb.x - gx - 1.2 * u;
    if (gw > 3 * u) c.path(gx, y + ta.h * 0.62, gw, 0.5 * u, leader(gw, 0.18 * u, 1.1 * u), withAlpha(pal.ink, 0.45), 'Leader dots');
  });
  if (det(k)) c.text(det(k), { x: M, y: H - M - 4 * u, w: W - 2 * M, size: 2.4 * u, role: 'label', color: pal.muted, align: 'center', maxLines: 2, name: 'Details' });
}

/* 10 — Polaroids: taped instant photos with handwritten captions, hand-lettered headline, doodle hearts. */
export function l4OccPolaroids(c: Ctx, k: Copy) {
  const L = lf(c, 6.5), { W, H, u, pal } = c, M = L.M;
  c.bg(pal.bg);
  const caps = parts(k.labels?.caps ?? 'then|now|always');
  const hints = parts(k.labels?.photos ?? '');
  const n = L.tall ? 3 : 2;
  const pw = L.tall ? W * 0.56 : W * 0.4, phh = pw * 1.18;
  const spots: [number, number, number][] = L.tall ? [[0.08, 0.05, -5], [0.38, 0.22, 4], [0.1, 0.4, -2]] : [[0.07, 0.07, -6], [0.5, 0.11, 5]];
  for (let i = 0; i < n; i++) {
    const [px, py, rot] = spots[i]!;
    const x = W * px, y = H * py;
    c.rect(x, y, pw, phh, '#ffffff', 'Polaroid', { rot, shadow: soft(c, 0.2) });
    photo(c, x + pw * 0.06, y + pw * 0.06, pw * 0.88, pw * 0.88, 'none', hints[i] || k.labels?.photo, { rot });
    c.rect(x + pw * 0.36, y - 1.5 * u, pw * 0.28, 3 * u, withAlpha(pal.accent2, 0.8), 'Tape', { rot: rot - 4 });
    const t = c.text(caps[i] ?? '', { x: x + pw * 0.08, y: y + pw * 0.96, w: pw * 0.84, size: 4.2 * u, face: FX.hand(), color: '#2b2b2b', align: 'center', maxLines: 1, name: 'Caption', extra: { rot } });
    void t;
  }
  const ty = L.tall ? H * 0.68 : H * 0.62;
  rows(c, { x: M, y: ty, w: W - 2 * M, h: H - ty - M * 0.8 }, [
    [k.kicker, 3.2 * u, FX.hand(), acc(c, [pal.bg]), 'Kicker', 1],
    [k.head, (L.tall ? 11 : 9) * u, fx(k.labels?.hf, FX.hand()), pal.ink, 'Headline', 2, 0.3],
    [k.sub, 2.9 * u, FX.print(), pal.muted, 'Message', 3, 0.8],
  ], { align: 'center' });
  const s = 7 * u;
  ink(c, W - M - s, ty - s * 0.4, s, s, D.heart(s, c.r), pal.accent, 0.45 * u, 'Heart doodle');
  c.path(M, ty + s * 0.2, s * 0.7, s * 0.7, D.sparkle(s * 0.7), pal.accent2, 'Sparkle doodle');
}

/* 11 — Admit-one ticket: notched ticket with stub, number, barcode and details. */
export function l4OccTicket(c: Ctx, k: Copy) {
  const L = lf(c, 7), { W, H, u, pal } = c, M = L.M;
  c.bg(pal.bg);
  c.path(0, 0, W, H, halftone(W, H, 4 * u, 'radial', 0.3), withAlpha(pal.accent2, 0.18), 'Dot screen');
  const vertical = L.tall || L.port;
  const tw = vertical ? W * 0.74 : W - 2 * M, th = vertical ? H * 0.78 : H * 0.6;
  const tx0 = (W - tw) / 2, ty0 = (H - th) / 2;
  const nr = 4 * u, stubAt = vertical ? th * 0.74 : tw * 0.72;
  const body: Pt[] = rectP(0, 0, tw, th);
  let d = pp(body);
  // notches at the stub line
  d += vertical ? hole(ellPts(0, stubAt, nr, nr, 0, 20)) + hole(ellPts(tw, stubAt, nr, nr, 0, 20)) : hole(ellPts(stubAt, 0, nr, nr, 0, 20)) + hole(ellPts(stubAt, th, nr, nr, 0, 20));
  c.path(tx0, ty0, tw, th, d, pal.surface, 'Ticket', { shadow: soft(c, 0.2) });
  // perforation
  let p = '';
  if (vertical) for (let x = nr * 1.6; x < tw - nr * 1.6; x += 2.2 * u) p += pp(rectP(x, stubAt - 0.12 * u, 1.1 * u, 0.24 * u));
  else for (let y = nr * 1.6; y < th - nr * 1.6; y += 2.2 * u) p += pp(rectP(stubAt - 0.12 * u, y, 0.24 * u, 1.1 * u));
  c.path(tx0, ty0, tw, th, p, withAlpha(pal.ink, 0.5), 'Perforation');
  const main: Box = vertical ? { x: tx0 + 5 * u, y: ty0 + 5 * u, w: tw - 10 * u, h: stubAt - 9 * u } : { x: tx0 + 5 * u, y: ty0 + 5 * u, w: stubAt - 10 * u, h: th - 10 * u };
  c.rect(main.x - 5 * u, main.y - 5 * u, vertical ? tw : stubAt, 1.8 * u, pal.accent, 'Ticket band');
  rows(c, main, [
    [k.kicker ?? 'Admit one', 2.6 * u, FX.monoB(), read(pal.accent, [pal.surface]), 'Kicker', 1],
    [k.head, (vertical ? 9 : 8) * u, fx(k.labels?.hf, FX.cond()), pal.ink, 'Headline', 3, 0.6],
    [k.sub, 2.8 * u, 'body', pal.muted, 'Message', 2, 0.8],
    [det(k) || undefined, 2.6 * u, FX.monoB(), pal.ink, 'Details', 3, 1.4],
  ], { anchor: 'middle' });
  const stub: Box = vertical ? { x: tx0 + 5 * u, y: ty0 + stubAt + 4 * u, w: tw - 10 * u, h: th - stubAt - 8 * u } : { x: tx0 + stubAt + 4 * u, y: ty0 + 5 * u, w: tw - stubAt - 8 * u, h: th - 10 * u };
  const no = c.text(k.labels?.no ?? 'No. 0031', { x: stub.x, y: stub.y, w: stub.w, size: 3.4 * u, face: FX.monoB(), color: pal.ink, maxLines: 1, align: 'center', name: 'Ticket number' });
  const bh = Math.min(stub.h - no.h - 3 * u, 12 * u), bw = Math.min(stub.w, 34 * u);
  if (bh > 3 * u) c.path(stub.x + (stub.w - bw) / 2, stub.y + stub.h - bh, bw, bh, barcodeD(bw, bh, c.r), pal.ink, 'Bar code (decorative)');
}

/* 12 — Arch window: deep-coloured arch holding a stacked motif scene, centred serif text below. */
export function l4OccArch(c: Ctx, k: Copy) {
  const L = lf(c, 7), { W, H, u, pal } = c, M = L.M;
  c.bg(pal.bg);
  const aw = W * (L.tall ? 0.7 : L.port ? 0.62 : 0.5), ah = Math.min(aw * 1.35, H * (L.tall ? 0.52 : 0.5)), ax = (W - aw) / 2, ay = L.tall ? H * 0.08 : M * 0.8;
  const deep = pal.dark ? mix(pal.bg, '#000000', 0.25) : contrast(pal.accent, pal.bg) > 10 ? mix(pal.accent, pal.bg, 0.4) : pal.accent;
  c.path(ax, ay, aw, ah, pp([...ellPts(aw / 2, aw / 2, aw / 2, aw / 2, 0, 40, Math.PI, Math.PI * 2), [aw, ah], [0, ah]]), deep, 'Arch');
  const tt = 0.5 * u;
  c.path(ax - 1.5 * u, ay - 1.5 * u, aw + 3 * u, ah + 1.5 * u, pp([...ellPts(aw / 2 + 1.5 * u, aw / 2 + 1.5 * u, aw / 2 + 1.5 * u, aw / 2 + 1.5 * u, 0, 40, Math.PI, Math.PI * 2), [aw + 3 * u, ah + 1.5 * u], [0, ah + 1.5 * u]]) + hole([...ellPts(aw / 2 + 1.5 * u, aw / 2 + 1.5 * u, aw / 2 + 1.5 * u - tt, aw / 2 + 1.5 * u - tt, 0, 40, Math.PI, Math.PI * 2), [aw + 3 * u - tt, ah + 1.5 * u], [tt, ah + 1.5 * u]]), foil('gold', pal.dark), 'Arch rim');
  // scene: ground hills + motifs
  const sceneC = pal.dark ? pal.accent : pal.onAccent;
  c.path(ax, ay + ah * 0.78, aw, ah * 0.22, `M0 ${f1(ah * 0.1)}Q${f1(aw * 0.3)} 0 ${f1(aw * 0.55)} ${f1(ah * 0.08)}T${f1(aw)} ${f1(ah * 0.04)}V${f1(ah * 0.22)}H0Z`, withAlpha(sceneC, 0.3), 'Ground');
  const list = kinds(k, 'fir,star');
  const big = aw * 0.34;
  c.path(ax + aw / 2 - big / 2, ay + ah * 0.78 - big * 1.1, big, big * 1.1, motifFill(list[0]!, big, big * 1.1), sceneC, 'Scene motif');
  const sm = aw * 0.17;
  c.path(ax + aw * 0.14, ay + ah * 0.78 - sm * 1.05, sm, sm * 1.1, motifFill(list[0]!, sm, sm * 1.1), withAlpha(sceneC, 0.7), 'Scene motif small');
  c.path(ax + aw * 0.69, ay + ah * 0.78 - sm * 1.05, sm, sm * 1.1, motifFill(list[0]!, sm, sm * 1.1), withAlpha(sceneC, 0.7), 'Scene motif small');
  const st = aw * 0.09;
  c.path(ax + aw / 2 - st / 2, ay + aw * 0.14, st, st, motifFill(list[1] ?? 'star', st, st), foil('gold', true), 'Sky motif');
  rows(c, { x: M, y: ay + ah + 4 * u, w: W - 2 * M, h: H - (ay + ah + 4 * u) - M * 0.8 }, [
    [k.kicker, 2.5 * u, FX.cinzel(), acc(c, [pal.bg]), 'Kicker', 1],
    [k.head, (L.tall ? 9.5 : 7.5) * u, fx(k.labels?.hf, FX.gar()), pal.ink, 'Headline', 2, 0.6],
    [k.sub, 2.8 * u, FX.serifIt(), pal.muted, 'Message', 3, 0.8],
    [det(k) || undefined, 2.4 * u, 'label', pal.ink, 'Details', 2, 1.2],
  ], { align: 'center' });
}
void [chip, hollow, disc, thick, halftone, ARCH, mix];
export type { Obj };
