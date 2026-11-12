/**
 * W4-L small print: postcards (front + back), bookmarks, ID badges, gift tags & certificates, labels/stickers,
 * coupons, T-shirt prints, roll-up banners and podcast covers. Original compositions for ShobFree Art.
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { lf, FX, fx, foil, foilSolid, duo, duoCols, D, ink, gridD, issueLine, postmark, stamp, addressLines, rows, on, chip, hollow, pp, rectP, ellPts, disc, thick, hole, mix, withAlpha, read, onColor, ringD, halftone, diagStripes, pair, parts, soft, seal, photo, OVAL, ticks, type Box, type Pt } from './w4l-kit.ts';
import { motifFill, motifLine } from './w4l-help.ts';
import { barcodeD } from './w4d-kit.ts';

const f1 = (v: number) => (Math.round(v * 10) / 10).toString();
const X = (b: Box) => b.x + b.w;
const Y = (b: Box) => b.y + b.h;
const kinds = (k: Copy, fb: string) => (k.labels?.motif ?? fb).split(',');

/* ---------------- postcards ---------------- */
/** Shared postcard back: message (handwritten) | stamp box + address lines. */
function postBack(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.newPage('Back', '#fdfbf6');
  const M = 6 * u, mid = W * 0.56;
  c.rect(mid, M, 0.15 * u, H - 2 * M, withAlpha('#1c1917', 0.4), 'Divider');
  c.text(k.labels?.backTitle ?? 'Post card', { x: M, y: M * 0.6, w: mid - 2 * M, size: 3 * u, face: FX.didoneIt(), color: '#1c1917', maxLines: 1, name: 'Back title' });
  rows(c, { x: M, y: M + 6 * u, w: mid - 2 * M, h: H - 2 * M - 12 * u }, [[k.body ?? '', 5.6 * u, FX.handR(), '#2b2b2b', 'Message', 7]], { anchor: 'top' });
  c.text([k.brand, k.web].filter(Boolean).join(' · '), { x: M, y: H - M - 3 * u, w: mid - 2 * M, size: 2.6 * u, role: 'label', color: '#57534e', maxLines: 2, name: 'Credit line' });
  const sw = 14 * u;
  c.rect(W - M - sw, M, sw, sw * 1.15, { t: 'none' }, 'Stamp box', { stroke: { c: withAlpha('#1c1917', 0.5), w: 0.15 * u, dash: [0.8 * u, 0.6 * u] } });
  c.text(k.labels?.stamp ?? 'Place stamp', { x: W - M - sw + 1 * u, y: M + sw * 0.4, w: sw - 2 * u, size: 2.6 * u, role: 'label', color: '#57534e', align: 'center', maxLines: 2, name: 'Stamp note' });
  addressLines(c, mid + 5 * u, H * 0.5, W - mid - 5 * u - M, 4, 9 * u, withAlpha('#1c1917', 0.45), 0.14 * u);
  c.text(k.labels?.to ?? 'To:', { x: mid + 5 * u, y: H * 0.5 - 8 * u, w: 20 * u, size: 3 * u, face: FX.didoneIt(), color: '#1c1917', maxLines: 1, name: 'To label' });
}

/* P1 — Editorial postcard: photo with masthead "Greetings from" band; classic back. */
export function l4PostEditorial(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c, M = 5 * u;
  c.bg(pal.bg);
  const [dark, light] = duoCols(c, k);
  const bandH = H * 0.3;
  if (k.labels?.duo) duo(c, 0, 0, W, H - bandH, dark, light, k.labels?.photo); else photo(c, 0, 0, W, H - bandH, 'none', k.labels?.photo);
  c.rect(0, H - bandH, W, bandH, pal.bg, 'Masthead band');
  c.rect(0, H - bandH, W, 0.6 * u, pal.ink, 'Band rule');
  const k1 = c.text(k.kicker ?? 'Greetings from', { x: M, y: H - bandH + 3 * u, w: W * 0.4, size: 3.2 * u, face: FX.didoneIt(), color: read(pal.accent, [pal.bg]), maxLines: 1, name: 'Kicker' });
  const hd = c.text(k.head ?? '', { x: M, y: k1.y + k1.h, w: W - 2 * M - 22 * u, size: 13 * u, face: fx(k.labels?.hf, FX.didoneBlack()), color: pal.ink, maxLines: 1, name: 'Place name', lineH: 0.95 });
  void hd;
  c.text(k.sub ?? '', { x: W - M - 26 * u, y: H - bandH + 4 * u, w: 26 * u, size: 2.6 * u, face: FX.monoB(), color: pal.muted, align: 'right', maxLines: 4, name: 'Coordinates' });
  postBack(c, k);
}

/* P2 — Swiss postcard: grid, giant word, square photo, numbered facts; classic back. */
export function l4PostSwiss(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c, M = 5 * u;
  c.bg(pal.bg);
  c.path(0, 0, W, H, gridD(W, H, 12, 8, 0.08 * u), withAlpha(pal.ink, 0.1), 'Grid');
  const ps = H - 2 * M;
  photo(c, W - M - ps * 0.9, M, ps * 0.9, ps, 'none', k.labels?.photo);
  c.rect(W - M - ps * 0.9, M, 4 * u, 4 * u, pal.accent, 'Accent square');
  const lb: Box = { x: M, y: M, w: W - 2 * M - ps * 0.9 - 4 * u, h: ps };
  rows(c, lb, [
    [k.kicker, 2.8 * u, FX.monoB(), pal.muted, 'Kicker', 1],
    [k.head, 14 * u, FX.swiss(), pal.ink, 'Headline', 2, 0.6],
    [k.sub, 3 * u, FX.swissR(), pal.muted, 'Subheading', 3, 1],
  ], { anchor: 'top' });
  const items = (k.items ?? []).slice(0, 3).map(pair);
  const iy = H - M - 14 * u, iw = lb.w / Math.max(items.length, 1);
  items.forEach(([a, b], i) => {
    c.rect(lb.x + i * iw, iy, iw - 2 * u, 0.2 * u, pal.ink, 'Fact rule');
    rows(c, { x: lb.x + i * iw, y: iy + 1 * u, w: iw - 3 * u, h: 13 * u }, [[a, 4.4 * u, FX.swiss(), read(pal.accent, [pal.bg], 3.2), 'Fact value', 1], [b, 2.6 * u, FX.swissR(), pal.muted, 'Fact label', 2, 0.3]], { anchor: 'top' });
  });
  postBack(c, k);
}

/* P3 — Doodle map postcard: hand-drawn route map with landmarks; classic back. */
export function l4PostMap(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c, M = 5 * u;
  const paper = pal.dark ? pal.bg : '#f3ead8';
  c.bg(paper);
  const inkC = on(paper, pal.ink), sw = 0.45 * u;
  // coast / water
  c.path(0, H * 0.72, W, H * 0.28, `M0 ${f1(H * 0.06)}C${f1(W * 0.2)} 0 ${f1(W * 0.35)} ${f1(H * 0.12)} ${f1(W * 0.55)} ${f1(H * 0.05)}S${f1(W * 0.85)} ${f1(H * 0.1)} ${f1(W)} ${f1(H * 0.02)}V${f1(H * 0.28)}H0Z`, withAlpha(pal.accent2, 0.35), 'Water');
  for (let i = 0; i < 4; i++) ink(c, W * (0.1 + i * 0.22), H * 0.86, 10 * u, 2.4 * u, D.squiggle(10 * u, 2.4 * u, 2), withAlpha(inkC, 0.5), sw * 0.8, 'Waves');
  const stops = (k.items ?? []).slice(0, 5).map(pair);
  const pts: Pt[] = ([[0.12, 0.55], [0.3, 0.3], [0.5, 0.52], [0.68, 0.26], [0.86, 0.5]] as Pt[]).map(([x, y]) => [W * x, H * y]);
  const route = 'M' + pts.slice(0, Math.max(stops.length, 2)).map((p) => `${f1(p[0])} ${f1(p[1])}`).join('L');
  ink(c, 0, 0, W, H, route, pal.accent, sw * 1.2, 'Route', { stroke: { c: pal.accent, w: sw * 1.2, dash: [1.4 * u, 1 * u], cap: 'round', join: 'round' } });
  const icons = parts(k.labels?.icons ?? 'house|pine|cup|star|sun');
  stops.forEach(([a, b], i) => {
    const [x, y] = pts[i]!, s = 9 * u, kind = icons[i % icons.length]!;
    ink(c, x - s / 2, y - s - 1.5 * u, s, s, motifLine(kind, s, s, c.r), inkC, sw, `Landmark ${kind}`);
    c.circle(x, y, 1.1 * u, pal.accent, 'Stop dot');
    rows(c, { x: x - 13 * u, y: y + 2 * u, w: 26 * u, h: 10 * u }, [[a, 3.4 * u, FX.hand(), inkC, 'Stop name', 1], [b, 2.6 * u, FX.print(), withAlpha(inkC, 0.85), 'Stop note', 1, 0]], { align: 'center', anchor: 'top' });
    for (const o of c.objs.slice(-2)) if (o.type === 'text') o.bgBox = { c: paper, pad: 0.6 * u, radius: 0.4 * u };
  });
  rows(c, { x: M, y: M * 0.6, w: W * 0.6, h: H * 0.18 }, [[k.kicker, 3 * u, FX.hand(), read(pal.accent, [paper]), 'Kicker', 1], [k.head, 7.5 * u, FX.hand(), inkC, 'Headline', 1, 0]], { anchor: 'top' });
  // compass
  const cs = 9 * u, cx = W - M - cs, cy = M;
  ink(c, cx, cy, cs, cs, `M${f1(cs / 2)} 0L${f1(cs * 0.62)} ${f1(cs / 2)}L${f1(cs / 2)} ${f1(cs)}L${f1(cs * 0.38)} ${f1(cs / 2)}ZM0 ${f1(cs / 2)}H${f1(cs)}`, inkC, sw, 'Compass');
  c.text('N', { x: cx, y: cy - 4 * u, w: cs, size: 2.8 * u, face: FX.hand(), color: inkC, align: 'center', maxLines: 1, name: 'Compass N' });
  postBack(c, k);
}

/* P4 — Foil postcard: luxury thank-you / announcement, foil frame and script. */
export function l4PostFoil(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const dark = pal.dark, tone = (k.labels?.tone ?? 'gold') as 'gold';
  c.bg(pal.bg);
  const G = foil(tone, dark, 110);
  c.path(0, 0, W, H, pp(rectP(4 * u, 4 * u, W - 8 * u, H - 8 * u)) + hole(rectP(4.4 * u, 4.4 * u, W - 8.8 * u, H - 8.8 * u)) + pp(rectP(5.4 * u, 5.4 * u, W - 10.8 * u, H - 10.8 * u)) + hole(rectP(5.6 * u, 5.6 * u, W - 11.2 * u, H - 11.2 * u)), G, 'Foil frame');
  const ms = 14 * u, kind = kinds(k, 'sparkle')[0]!;
  c.path(W / 2 - ms / 2, 9 * u, ms, ms, motifFill(kind, ms, ms), G, 'Foil motif');
  rows(c, { x: W * 0.15, y: 9 * u + ms + 2 * u, w: W * 0.7, h: H - 18 * u - ms - 4 * u }, [
    [k.kicker, 2.8 * u, FX.cinzel(), dark ? foilSolid(tone, true) : read(foilSolid(tone, false), [pal.bg]), 'Kicker', 1],
    [k.head, 13 * u, FX.vibes(), pal.ink, 'Headline', 1, 0.4],
    [k.sub, 3.2 * u, FX.serifIt(), pal.muted, 'Message', 2, 0.8],
  ], { align: 'center' });
  postBack(c, k);
}

/* ---------------- bookmarks (2 × 6 in) ---------------- */
/* B1 — Swiss ruler bookmark: tick ruler on one edge, giant vertical numeral, short text. */
export function l4BmRuler(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  let d = '';
  for (let i = 0; i <= 60; i++) { const y = H * 0.04 + (i / 60) * H * 0.92, l = i % 10 === 0 ? 12 * u : i % 5 === 0 ? 8 * u : 4.5 * u; d += pp(rectP(0, y - 0.25 * u, l, 0.5 * u)); }
  c.path(0, 0, W, H, d, pal.ink, 'Ruler ticks');
  for (let i = 0; i <= 6; i++) c.text(String(i), { x: 13 * u, y: H * 0.04 + (i / 6) * H * 0.92 - 3 * u, w: 10 * u, size: 5.4 * u, face: FX.monoB(), color: pal.ink, maxLines: 1, name: 'Ruler number' });
  const n = c.text(k.labels?.num ?? '01', { x: 26 * u, y: H * 0.05, w: W - 30 * u, size: 46 * u, face: FX.swiss(), color: pal.accent, maxLines: 1, name: 'Numeral', lineH: 0.86 });
  rows(c, { x: 28 * u, y: n.y + n.h + 6 * u, w: W - 34 * u, h: H * 0.62 - n.h }, [
    [k.kicker, 5.4 * u, FX.monoB(), pal.muted, 'Kicker', 2],
    [k.head, 11 * u, FX.swiss(), pal.ink, 'Headline', 6, 1],
    [k.sub, 5.4 * u, FX.swissR(), pal.muted, 'Subheading', 6, 2],
  ], { anchor: 'top' });
  if (k.brand) c.text(k.brand, { x: 28 * u, y: H - 14 * u, w: W - 34 * u, size: 5.4 * u, role: 'label', color: pal.ink, maxLines: 2, name: 'Brand' });
}

/* B2 — Foil bookmark: tassel hole, foil border, script phrase. */
export function l4BmFoil(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const dark = pal.dark, tone = (k.labels?.tone ?? 'gold') as 'gold';
  c.bg(pal.bg);
  const G = foil(tone, dark, 100);
  c.path(0, 0, W, H, pp(rectP(5 * u, 5 * u, W - 10 * u, H - 10 * u)) + hole(rectP(6 * u, 6 * u, W - 12 * u, H - 12 * u)), G, 'Foil border');
  c.path(W / 2 - 6 * u, 12 * u, 12 * u, 12 * u, ringD(6 * u, 6 * u, 6 * u, 1.2 * u, 32), G, 'Tassel ring');
  c.circle(W / 2, 18 * u, 4.8 * u, dark ? mix(pal.bg, '#000000', 0.3) : mix(pal.bg, pal.deco, 0.8), 'Tassel hole');
  const ms = 30 * u, kind = kinds(k, 'leaf')[0]!;
  c.path(W / 2 - ms / 2, H - ms - 18 * u, ms, ms, motifFill(kind, ms, ms), withAlpha(foilSolid(tone, dark), 0.85), 'Foil motif');
  rows(c, { x: 12 * u, y: 34 * u, w: W - 24 * u, h: H - 34 * u - ms - 26 * u }, [
    [k.kicker, 5.4 * u, FX.cinzel(), dark ? foilSolid(tone, true) : read(foilSolid(tone, false), [pal.bg]), 'Kicker', 2],
    [k.head, 18 * u, FX.vibes(), pal.ink, 'Headline', 4, 1],
    [k.sub, 5.6 * u, FX.serifIt(), pal.muted, 'Subheading', 6, 2],
  ], { align: 'center' });
}

/* B3 — Duotone bookmark: duotone photo top, solid lower half with title and reading line. */
export function l4BmDuotone(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const [dark, light] = duoCols(c, k);
  const ph = H * 0.52;
  duo(c, 0, 0, W, ph, dark, light, k.labels?.photo);
  c.path(0, ph - 8 * u, W, 16 * u, `M0 ${f1(8 * u)}Q${f1(W * 0.5)} ${f1(-4 * u)} ${f1(W)} ${f1(8 * u)}V${f1(16 * u)}H0Z`, pal.bg, 'Curve');
  rows(c, { x: 10 * u, y: ph + 8 * u, w: W - 20 * u, h: H - ph - 20 * u }, [
    [k.kicker, 5.4 * u, 'label', read(pal.accent, [pal.bg]), 'Kicker', 2],
    [k.head, 12 * u, fx(k.labels?.hf, FX.grot()), pal.ink, 'Headline', 5, 1],
    [k.sub, 5.4 * u, 'body', pal.muted, 'Subheading', 5, 2],
    [k.brand, 5.2 * u, 'label', pal.ink, 'Brand', 2, 3],
  ], { anchor: 'middle' });
}

/* B4 — Memorial bookmark: name, dates, a short original verse, line-art candle and olive sprig. */
export function l4BmMemorial(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  c.rect(0, 0, W, H, { t: 'linear', angle: 180, stops: [{ o: 0, c: pal.bg }, { o: 1, c: pal.bg2 }] }, 'Background');
  c.rect(4 * u, 4 * u, W - 8 * u, H - 8 * u, { t: 'none' }, 'Frame', { stroke: { c: withAlpha(pal.ink, 0.35), w: 0.4 * u } });
  const lc = withAlpha(pal.ink, 0.65), cs = 34 * u;
  const kind = kinds(k, 'candle')[0]!;
  ink(c, W / 2 - cs * 0.3, 12 * u, cs * 0.6, cs, motifLine(kind, cs * 0.6, cs, c.r), lc, 0.8 * u, 'Line art');
  rows(c, { x: 10 * u, y: 12 * u + cs + 6 * u, w: W - 20 * u, h: H - cs - 40 * u }, [
    [k.kicker ?? 'In loving memory', 5.4 * u, FX.cinzel(), pal.muted, 'Kicker', 2],
    [k.head, 14 * u, fx(k.labels?.hf, FX.gar()), pal.ink, 'Name', 3, 1.2],
    [k.head2, 6 * u, FX.cinzel(), read(pal.accent, [pal.bg, pal.bg2]), 'Dates', 2, 1],
    [k.sub, 6 * u, FX.serifIt(), pal.ink, 'Verse', 8, 4],
    [k.note, 5.2 * u, 'body', pal.muted, 'Service note', 3, 3],
  ], { align: 'center', anchor: 'middle' });
}

/* ---------------- ID badges (54 × 86 mm) ---------------- */
/* I1 — Press pass: condensed PRESS band, photo slot (placeholder), name, outlet, barcode. */
export function l4IdPress(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.surface);
  c.rect(W / 2 - 9 * u, 4 * u, 18 * u, 4 * u, withAlpha(pal.ink, 0.25), 'Lanyard slot', { radius: 2 * u });
  const band = H * 0.2;
  c.rect(0, 12 * u, W, band, pal.accent, 'Role band');
  const rt = c.text(k.labels?.role ?? 'Press', { x: 6 * u, y: 0, w: W - 12 * u, size: band * 0.78, face: FX.cond(), color: pal.onAccent, upper: true, align: 'center', maxLines: 1, name: 'Role' });
  rt.y = 12 * u + (band - rt.h) / 2;
  const ps = W * 0.46, py = 12 * u + band + 6 * u;
  photo(c, (W - ps) / 2, py, ps, ps * 1.15, 'none', 'none');
  rows(c, { x: 6 * u, y: py + ps * 1.15 + 4 * u, w: W - 12 * u, h: H - (py + ps * 1.15 + 4 * u) - 24 * u }, [
    [k.name, 9 * u, FX.franklin(), pal.ink, 'Name', 2],
    [k.role, 5.2 * u, 'body', pal.muted, 'Title', 2, 0.8],
    [k.brand, 5.2 * u, FX.monoB(), read(pal.accent, [pal.surface]), 'Outlet', 2, 0.8],
  ], { align: 'center' });
  const bw = W * 0.7;
  c.path((W - bw) / 2, H - 18 * u, bw, 9 * u, barcodeD(bw, 9 * u, c.r), pal.ink, 'Bar code (decorative)');
  c.text(k.labels?.no ?? 'ID 00427', { x: 0, y: H - 9 * u, w: W, size: 4.9 * u, face: FX.monoB(), color: pal.ink, align: 'center', maxLines: 1, name: 'ID number' });
}

/* I2 — Esports player card: neon frame, gamertag, team, rank pips, pixel pattern. */
export function l4IdGamer(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = pal.dark ? pal.bg : '#0d0f1a', neon = pal.dark ? pal.accent : '#38f2c8', n2 = pal.dark ? pal.accent2 : '#ff4fd8';
  c.bg(bg);
  c.path(0, 0, W, H, halftone(W, H, 5 * u, 'y', 0.22), withAlpha(n2, 0.18), 'Pixel dust');
  const cc = 8 * u, i = 4 * u, t = 0.8 * u;
  const P = (o: number): Pt[] => [[i + cc + o, i + o], [W - i - o, i + o], [W - i - o, H - i - cc - o], [W - i - cc - o, H - i - o], [i + o, H - i - o], [i + o, i + cc + o]];
  c.path(0, 0, W, H, pp(P(0)) + hole(P(t)), neon, 'Neon frame');
  c.rect(W / 2 - 9 * u, 8 * u, 18 * u, 3.6 * u, withAlpha('#ffffff', 0.3), 'Lanyard slot', { radius: 1.8 * u });
  const ps = W * 0.56;
  c.path((W - ps) / 2, 17 * u, ps, ps, pp([[ps * 0.2, 0], [ps, 0], [ps, ps * 0.8], [ps * 0.8, ps], [0, ps], [0, ps * 0.2]]), withAlpha(neon, 0.15), 'Avatar plate');
  ink(c, (W - ps * 0.7) / 2, 17 * u + ps * 0.2, ps * 0.7, ps * 0.5, D.pad(ps * 0.7, ps * 0.5), neon, 0.9 * u, 'Controller doodle');
  rows(c, { x: 8 * u, y: 17 * u + ps + 5 * u, w: W - 16 * u, h: H - 17 * u - ps - 30 * u }, [
    [k.name, 9 * u, FX.orbit(), '#ffffff', 'Gamertag', 2],
    [k.brand, 5.2 * u, FX.monoB(), neon, 'Team', 2, 0.8],
    [k.role, 4.9 * u, FX.mono(), '#d7dcef', 'Role', 2, 0.6],
  ], { align: 'center' });
  const rank = Number(k.labels?.rank ?? 4);
  for (let j = 0; j < 5; j++) c.path(W / 2 - 22 * u + j * 9 * u, H - 20 * u, 7 * u, 7 * u, pp([[3.5 * u, 0], [7 * u, 3.5 * u], [3.5 * u, 7 * u], [0, 3.5 * u]]), j < rank ? n2 : withAlpha('#ffffff', 0.2), 'Rank pip');
}

/* I3 — Role badge (volunteer / poll worker / crew): giant role word band, name, event, colour code. */
export function l4IdRole(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  c.path(0, 0, W, H, gridD(W, H, 4, 6, 0.3 * u), withAlpha(pal.ink, 0.06), 'Grid');
  c.rect(W / 2 - 9 * u, 4 * u, 18 * u, 4 * u, withAlpha(pal.ink, 0.25), 'Lanyard slot', { radius: 2 * u });
  rows(c, { x: 7 * u, y: 12 * u, w: W - 14 * u, h: H * 0.2 }, [
    [k.kicker, 4.9 * u, FX.monoB(), pal.muted, 'Event', 2],
    [k.date, 4.9 * u, FX.monoB(), pal.ink, 'Date', 1, 0.5],
  ], { anchor: 'top' });
  const by = H * 0.36, bh = H * 0.3;
  c.rect(0, by, W, bh, pal.accent, 'Role band');
  rows(c, { x: 6 * u, y: by + 3 * u, w: W - 12 * u, h: bh - 6 * u }, [[k.labels?.role ?? 'Volunteer', 16 * u, FX.swiss(), pal.onAccent, 'Role', 2]], { align: 'left' });
  rows(c, { x: 7 * u, y: by + bh + 5 * u, w: W - 14 * u, h: H - by - bh - 22 * u }, [
    [k.name, 10 * u, FX.swissB(), pal.ink, 'Name', 2],
    [k.role, 5 * u, FX.swissR(), pal.muted, 'Title', 2, 0.8],
  ], { anchor: 'top' });
  c.rect(7 * u, H - 13 * u, 9 * u, 9 * u, pal.accent2, 'Colour code');
  c.text(k.labels?.zone ?? 'All areas', { x: 18 * u, y: H - 12.5 * u, w: W - 25 * u, size: 4.9 * u, role: 'label', color: pal.ink, maxLines: 1, name: 'Access zone' });
}

/* ---------------- gift tags & certificates ---------------- */
/* G1 — Foil gift tag: notched tag shape with eyelet, foil motif, To / From lines. */
export function l4GiftTag(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const dark = pal.dark, tone = (k.labels?.tone ?? 'gold') as 'gold';
  c.bg(pal.bg);
  const G = foil(tone, dark, 120);
  c.path(0, 0, W, H, pp(rectP(5 * u, 5 * u, W - 10 * u, H - 10 * u)) + hole(rectP(6 * u, 6 * u, W - 12 * u, H - 12 * u)), G, 'Foil border');
  c.path(W / 2 - 8 * u, 10 * u, 16 * u, 16 * u, ringD(8 * u, 8 * u, 8 * u, 1.6 * u, 32), G, 'Eyelet');
  c.circle(W / 2, 18 * u, 6.4 * u, dark ? mix(pal.bg, '#000000', 0.35) : '#ffffff', 'Eyelet hole');
  const ms = 34 * u, kind = kinds(k, 'gift')[0]!;
  c.path(W / 2 - ms / 2, 34 * u, ms, ms, motifFill(kind, ms, ms), G, 'Foil motif');
  rows(c, { x: 10 * u, y: 34 * u + ms + 6 * u, w: W - 20 * u, h: H * 0.3 }, [
    [k.head, 16 * u, FX.vibes(), pal.ink, 'Headline', 2],
    [k.sub, 5.4 * u, FX.serifIt(), pal.muted, 'Message', 3, 1],
  ], { align: 'center', anchor: 'top' });
  const ly = H - 40 * u;
  for (const [i, l] of [k.labels?.to ?? 'To', k.labels?.from ?? 'From'].entries()) {
    const y = ly + i * 14 * u;
    c.text(l, { x: 10 * u, y, w: 22 * u, size: 5.4 * u, face: FX.cinzel(), color: pal.ink, maxLines: 1, name: `${l} label` });
    c.rect(32 * u, y + 7 * u, W - 42 * u, 0.4 * u, withAlpha(pal.ink, 0.5), 'Write line');
  }
}

/* G2 — Gift certificate (postcard landscape): editorial amount, code, terms and perforated stub. */
export function l4GiftCert(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c, M = 5 * u;
  c.bg(pal.bg);
  const stubX = W * 0.74;
  c.rect(stubX, 0, W - stubX, H, pal.accent, 'Stub');
  let d = '';
  for (let y = 2 * u; y < H; y += 3 * u) d += disc(0, y, 0.5 * u, 10);
  c.path(stubX - 0.5 * u, 0, 1 * u, H, d, pal.bg, 'Perforation');
  const mast = c.text(k.brand ?? '', { x: M, y: M, w: stubX - 2 * M, size: 6 * u, face: FX.didoneBlack(), color: pal.ink, maxLines: 1, name: 'Brand' });
  issueLine(c, k.kicker ?? 'Gift certificate', M, mast.y + mast.h + 0.6 * u, stubX - 2 * M, 2.6 * u, pal.muted, pal.ink, FX.monoB(), 'left');
  const amt = c.text(k.price ?? '$50', { x: M, y: H * 0.36, w: stubX * 0.5, size: 24 * u, face: FX.didoneIt(), color: read(pal.accent, [pal.bg], 3), maxLines: 1, name: 'Amount', lineH: 0.9 });
  rows(c, { x: M + stubX * 0.5, y: H * 0.38, w: stubX * 0.5 - 2 * M, h: H * 0.34 }, [
    [k.head, 5 * u, FX.playIt(), pal.ink, 'Headline', 2],
    [k.sub, 2.8 * u, FX.serifBody(), pal.muted, 'Message', 3, 0.8],
  ], { anchor: 'middle' });
  void amt;
  const fl = (k.labels?.fields ?? 'To|From|Valid until').split('|');
  fl.forEach((f, i) => {
    const x = M + i * ((stubX - 2 * M) / fl.length), w = (stubX - 2 * M) / fl.length - 3 * u;
    c.text(f, { x, y: H - M - 7 * u, w, size: 2.6 * u, role: 'label', color: pal.muted, maxLines: 1, name: `Field ${f}` });
    c.rect(x, H - M - 0.4 * u, w, 0.15 * u, pal.ink, 'Field line');
  });
  rows(c, { x: stubX + 3 * u, y: M, w: W - stubX - 6 * u, h: H - 2 * M }, [
    [k.labels?.codeLabel ?? 'Code', 2.6 * u, 'label', pal.onAccent, 'Code label', 1],
    [k.labels?.code ?? 'GIFT-0000', 4 * u, FX.monoB(), pal.onAccent, 'Code', 2, 0.4],
    [k.note, 2.6 * u, 'body', pal.onAccent, 'Terms', 6, 3],
  ], { align: 'center' });
}

/* ---------------- labels & stickers (4 × 4 in) ---------------- */
/* L1 — Round foil seal label: scalloped foil seal with centred text and a motif. */
export function l4LabelSeal(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const dark = pal.dark, tone = (k.labels?.tone ?? 'gold') as 'gold';
  const R = W * 0.46;
  seal(c, W / 2, H / 2, R, foil(tone, true, 130), withAlpha('#5c4314', 0.4), 'Foil seal');
  const inner = R * 0.74;
  c.circle(W / 2, H / 2, inner, dark ? pal.bg : pal.surface, 'Seal centre');
  c.path(W / 2 - inner, H / 2 - inner, inner * 2, inner * 2, ringD(inner, inner, inner * 0.92, 0.3 * u, 64), foil(tone, dark), 'Inner ring');
  const ms = inner * 0.4, kind = kinds(k, 'star')[0]!;
  c.path(W / 2 - ms / 2, H / 2 - inner * 0.72, ms, ms, motifFill(kind, ms, ms), foil(tone, dark), 'Seal motif');
  rows(c, { x: W / 2 - inner * 0.75, y: H / 2 - inner * 0.22, w: inner * 1.5, h: inner * 0.95 }, [
    [k.kicker, 3 * u, FX.cinzel(), pal.muted, 'Kicker', 1],
    [k.head, 8 * u, fx(k.labels?.hf, FX.cinzelB()), pal.ink, 'Headline', 2, 0.4],
    [k.sub, 3 * u, FX.serifIt(), pal.muted, 'Subheading', 2, 0.6],
  ], { align: 'center', anchor: 'top' });
}

/* L2 — Civic sticker ("I voted" style): round sticker with stripes, check mark, bold words. */
export function l4LabelSticker(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg2);
  const R = W * 0.46, cx = W / 2, cy = H / 2;
  c.circle(cx, cy, R, '#ffffff', 'Sticker die-cut', { shadow: soft(c, 0.18) });
  c.circle(cx, cy, R * 0.94, pal.accent, 'Sticker face');
  const mask = `M.5 0A.5 .5 0 1 1 .5 1A.5 .5 0 1 1 .5 0Z`;
  c.path(cx - R * 0.94, cy - R * 0.94, R * 1.88, R * 1.88, diagStripes(R * 1.88, R * 1.88, 12, 0.3, 1), withAlpha(pal.accent2, 0.5), 'Stripes', { mask: { d: mask } });
  const bs = R * 0.5;
  c.circle(cx, cy - R * 0.42, bs * 0.62, pal.onAccent, 'Check plate');
  ink(c, cx - bs * 0.4, cy - R * 0.42 - bs * 0.4, bs * 0.8, bs * 0.8, `M${f1(bs * 0.1)} ${f1(bs * 0.45)}L${f1(bs * 0.33)} ${f1(bs * 0.68)}L${f1(bs * 0.72)} ${f1(bs * 0.12)}`, pal.accent, 1.6 * u, 'Check mark');
  const pb: Box = { x: cx - R * 0.72, y: cy - R * 0.02, w: R * 1.44, h: R * 0.66 };
  c.rect(pb.x - 2 * u, pb.y, pb.w + 4 * u, pb.h, pal.onAccent, 'Word plate', { radius: 2 * u });
  rows(c, pb, [
    [k.head, 13 * u, fx(k.labels?.hf, FX.cond()), pal.accent, 'Headline', 2],
    [k.sub, 3.2 * u, FX.condB(), on(pal.onAccent, pal.ink), 'Subheading', 1, 0.3],
  ], { align: 'center' });
}

/* L3 — Apothecary product label: Swiss/editorial rectangle with name, batch table and ingredients. */
export function l4LabelApothecary(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const M = 7 * u;
  c.rect(M * 0.6, M * 0.6, W - M * 1.2, H - M * 1.2, { t: 'none' }, 'Border', { stroke: { c: pal.ink, w: 0.35 * u } });
  c.rect(M, M, W - 2 * M, 0.18 * u, pal.ink, 'Rule');
  const t = rows(c, { x: M, y: M + 2 * u, w: W - 2 * M, h: H * 0.34 }, [
    [k.brand, 3 * u, FX.monoB(), pal.muted, 'Brand', 1],
    [k.head, 11 * u, fx(k.labels?.hf, FX.didoneBlack()), pal.ink, 'Product name', 2, 0.6],
    [k.sub, 3.6 * u, FX.didoneIt(), read(pal.accent, [pal.bg]), 'Variant', 1, 0.4],
  ], { anchor: 'top' });
  const items = (k.items ?? []).slice(0, 4).map(pair);
  const ty = t.bottom + 4 * u, rh = 6.5 * u;
  items.forEach(([a, b], i) => {
    const y = ty + i * rh;
    c.rect(M, y, W - 2 * M, 0.12 * u, withAlpha(pal.ink, 0.5), 'Table rule');
    c.text(a, { x: M, y: y + 1.2 * u, w: (W - 2 * M) * 0.45, size: 2.8 * u, face: FX.monoB(), color: pal.ink, maxLines: 1, name: 'Row label' });
    c.text(b, { x: M + (W - 2 * M) * 0.45, y: y + 1.2 * u, w: (W - 2 * M) * 0.55, size: 2.8 * u, face: FX.swissR(), color: pal.ink, align: 'right', maxLines: 1, name: 'Row value' });
  });
  const by = ty + items.length * rh + 3 * u;
  if (k.note) c.text(k.note, { x: M, y: by, w: W - 2 * M, size: 2.7 * u, face: FX.swissR(), color: pal.muted, maxH: H - M - by - 8 * u, name: 'Ingredients' });
  c.rect(M, H - M - 6 * u, W - 2 * M, 6 * u, pal.ink, 'Footer bar');
  c.text(k.price ?? k.labels?.net ?? '', { x: M + 2 * u, y: H - M - 5 * u, w: W - 2 * M - 4 * u, size: 3 * u, role: 'label', color: pal.bg, maxLines: 1, name: 'Net weight', align: 'center' });
}

/* ---------------- coupons ---------------- */
/* C1 — Swiss coupon: giant percentage, grid, dashed cut line with scissors doodle, code. */
export function l4CouponSwiss(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c, M = 5 * u;
  c.bg(pal.bg);
  c.path(0, 0, W, H, gridD(W, H, 12, 6, 0.08 * u), withAlpha(pal.ink, 0.1), 'Grid');
  const cut = 2.4 * u;
  c.rect(cut, cut, W - 2 * cut, H - 2 * cut, { t: 'none' }, 'Cut line', { stroke: { c: pal.ink, w: 0.2 * u, dash: [1.2 * u, 0.8 * u] } });
  c.rect(cut + 3 * u, cut - 2 * u, 8 * u, 4 * u, pal.bg, 'Scissors gap');
  ink(c, cut + 4 * u, cut - 2 * u, 6 * u, 4 * u, `M${f1(1.6 * u)} ${f1(0.8 * u)}L${f1(6 * u)} ${f1(3.2 * u)}M${f1(1.6 * u)} ${f1(3.2 * u)}L${f1(6 * u)} ${f1(0.8 * u)}`, pal.ink, 0.3 * u, 'Scissors blades');
  c.path(cut + 3 * u, cut - 2 * u, 2.4 * u, 4 * u, ringD(0.8 * u, 0.8 * u, 0.8 * u, 0.25 * u, 16) + ringD(0.8 * u, 3.2 * u, 0.8 * u, 0.25 * u, 16), pal.ink, 'Scissors loops');
  const big = c.text(k.off ?? '25%', { x: M, y: M, w: W * 0.5, size: H * 0.62, face: FX.swiss(), color: pal.accent, maxLines: 1, name: 'Discount', lineH: 0.86 });
  c.hug(big, 0);
  const rx = Math.max(big.x + big.w + 4 * u, W * 0.48);
  rows(c, { x: rx, y: M, w: W - rx - M, h: H - 2 * M }, [
    [k.kicker, 3.2 * u, FX.monoB(), pal.muted, 'Kicker', 1],
    [k.head, 9.5 * u, FX.swiss(), pal.ink, 'Headline', 3, 0.6],
    [k.sub, 3.6 * u, FX.swissR(), pal.muted, 'Terms', 3, 0.8],
  ], { anchor: 'middle', extra: [(kk: number) => chip(c, k.labels?.code ?? 'CODE', rx, 0, Math.max(3.2 * u * kk, c.minFont), pal.ink, pal.bg, 'left', 'Code')] });
  if (k.brand) c.text(k.brand, { x: M, y: H - M - 4 * u, w: W * 0.4, size: 2.6 * u, role: 'label', color: pal.ink, maxLines: 1, name: 'Brand' });
}

/* ---------------- T-shirt prints ---------------- */
/* T1 — Doodle tee: hand-drawn badge circle with doodles, hand lettering on a curve-free stack. */
export function l4TeeDoodle(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const R = W * 0.38, cx = W / 2, cy = H * 0.42;
  ink(c, cx - R, cy - R, 2 * R, 2 * R, D.loop(2 * R, 2 * R, c.r), pal.ink, 1.2 * u, 'Hand-drawn ring');
  const list = kinds(k, 'star,sparkle,heart,sun');
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 - Math.PI / 2, s = 10 * u, x = cx + Math.cos(a) * R * 1.12 - s / 2, y = cy + Math.sin(a) * R * 1.12 - s / 2, kind = list[i % list.length]!;
    if (kind === 'sparkle') c.path(x, y, s, s, D.sparkle(s), pal.accent, 'Doodle sparkle');
    else ink(c, x, y, s, s, motifLine(kind, s, s, c.r), i % 2 ? pal.accent : pal.ink, 0.7 * u, `Doodle ${kind}`);
  }
  rows(c, { x: cx - R * 0.78, y: cy - R * 0.7, w: R * 1.56, h: R * 1.4 }, [
    [k.kicker, 4 * u, FX.hand(), read(pal.accent, [pal.bg]), 'Kicker', 1],
    [k.head, 18 * u, fx(k.labels?.hf, FX.hand()), pal.ink, 'Headline', 3, 0.4],
    [k.sub, 4.4 * u, FX.print(), pal.muted, 'Subheading', 2, 1],
  ], { align: 'center' });
  if (k.brand) c.text(k.brand, { x: W * 0.2, y: cy + R * 1.35, w: W * 0.6, size: 4.4 * u, face: FX.marker(), color: pal.ink, align: 'center', maxLines: 1, name: 'Brand' });
}

/* T2 — Swiss tee: stacked heavy type with index numbers, rules and a red square. */
export function l4TeeSwiss(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const x0 = W * 0.14, w = W * 0.72;
  c.rect(x0, H * 0.12, 8 * u, 8 * u, pal.accent, 'Accent square');
  const words = (k.head ?? '').split(' ');
  let y = H * 0.12 + 12 * u;
  words.slice(0, 5).forEach((wd, i) => {
    c.rect(x0, y, w, 0.5 * u, pal.ink, 'Rule');
    c.text(String(i + 1).padStart(2, '0'), { x: x0, y: y + 1.5 * u, w: 10 * u, size: 3 * u, face: FX.monoB(), color: pal.muted, maxLines: 1, name: 'Index' });
    const t = c.text(wd, { x: x0 + 11 * u, y: y + 0.5 * u, w: w - 11 * u, size: 15 * u, face: FX.swiss(), color: pal.ink, maxLines: 1, name: 'Word' });
    y += t.h + 2 * u;
  });
  c.rect(x0, y, w, 0.5 * u, pal.ink, 'Rule');
  rows(c, { x: x0, y: y + 3 * u, w, h: H * 0.2 }, [[k.sub, 3.6 * u, FX.monoB(), pal.ink, 'Subheading', 3], [k.brand, 3 * u, FX.mono(), pal.muted, 'Brand', 1, 1]], { anchor: 'top' });
}

/* T3 — Pixel tee: 8-bit pixel art icon, pixel-font headline, scanline bar. */
export function l4TeePixel(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const art = k.labels?.pix ?? 'heart';
  const P: Record<string, string[]> = {
    heart: ['.##.##.', '#######', '#######', '.#####.', '..###..', '...#...'],
    pad: ['.#######.', '##.###.##', '#...#.#.#', '##.###.##', '#########', '##.....##'],
    sword: ['......##', '.....###', '....###.', '#..###..', '.####...', '..##....', '.#.#....', '#.......'],
    coin: ['..####..', '.#....#.', '#..##..#', '#..##..#', '#..##..#', '.#....#.', '..####..'],
  };
  const rowsP = P[art] ?? P.heart!;
  const s = W * 0.5 / rowsP[0]!.length;
  let d = '';
  rowsP.forEach((r, j) => { for (let i = 0; i < r.length; i++) if (r[i] === '#') d += pp(rectP(i * s, j * s, s + 0.5, s + 0.5)); });
  const aw = rowsP[0]!.length * s, ah = rowsP.length * s;
  c.path((W - aw) / 2 + s * 0.4, H * 0.14 + s * 0.4, aw, ah, d, pal.accent2, 'Pixel shadow');
  c.path((W - aw) / 2, H * 0.14, aw, ah, d, pal.accent, 'Pixel art');
  rows(c, { x: W * 0.1, y: H * 0.14 + ah + 6 * u, w: W * 0.8, h: H * 0.32 }, [
    [k.head, 10 * u, FX.pixel(), pal.ink, 'Headline', 3],
    [k.sub, 3.6 * u, FX.monoB(), pal.muted, 'Subheading', 2, 2],
  ], { align: 'center', anchor: 'top' });
  for (let i = 0; i < 3; i++) c.rect(W * 0.3, H * 0.86 + i * 2.4 * u, W * 0.4, 1.2 * u, withAlpha(pal.accent, 1 - i * 0.3), 'Scan bar');
}

/* ---------------- roll-up banners (850 × 2000 mm) ---------------- */
/* R1 — Editorial roll-up: masthead, framed photo, italic headline, cover lines, footer. */
export function l4RollEditorial(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c, M = 8 * u;
  c.bg(pal.bg);
  const mast = c.text(k.labels?.mast ?? k.brand ?? '', { x: M, y: M, w: W - 2 * M, size: 30 * u, face: FX.didoneBlack(), color: pal.ink, align: 'center', maxLines: 1, name: 'Masthead' });
  issueLine(c, k.kicker ?? '', M, mast.y + mast.h + 2 * u, W - 2 * M, 4.4 * u, pal.muted, pal.ink, FX.monoB());
  const py = mast.y + mast.h + 16 * u, ph = H * 0.34;
  const [dark, light] = duoCols(c, k);
  if (k.labels?.duo) duo(c, M, py, W - 2 * M, ph, dark, light, k.labels?.photo); else photo(c, M, py, W - 2 * M, ph, 'none', k.labels?.photo);
  const r = rows(c, { x: M, y: py + ph + 10 * u, w: W - 2 * M, h: H * 0.2 }, [
    [k.head, 20 * u, fx(k.labels?.hf, FX.playIt()), pal.ink, 'Headline', 3],
    [k.sub, 6 * u, FX.serifBody(), pal.muted, 'Subheading', 3, 2],
  ], { align: 'center', anchor: 'top' });
  const items = (k.items ?? []).slice(0, 4).map(pair);
  const y0 = r.bottom + 10 * u, rh = Math.min(18 * u, (H - 26 * u - y0) / Math.max(items.length, 1));
  items.forEach(([a, b], i) => {
    const y = y0 + i * rh;
    c.rect(M, y, W - 2 * M, 0.3 * u, pal.ink, 'Row rule');
    c.text(a, { x: M, y: y + 3 * u, w: (W - 2 * M) * 0.3, size: 5 * u, face: FX.monoB(), color: read(pal.accent, [pal.bg]), maxLines: 1, name: 'Row label' });
    c.text(b, { x: M + (W - 2 * M) * 0.3, y: y + 2 * u, w: (W - 2 * M) * 0.7, size: Math.min(8 * u, rh * 0.5), face: FX.didone(), color: pal.ink, maxLines: 1, name: 'Row text' });
  });
  c.rect(0, H - 22 * u, W, 22 * u, pal.ink, 'Footer');
  c.text([k.web, k.handle].filter(Boolean).join('  ·  '), { x: M, y: H - 15 * u, w: W - 2 * M, size: 6 * u, face: FX.monoB(), color: pal.bg, align: 'center', maxLines: 1, name: 'Web' });
}

/* R2 — Swiss roll-up: grid, giant numeral, headline, numbered facts, QR-style square. */
export function l4RollSwiss(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c, M = 8 * u;
  c.bg(pal.bg);
  c.path(0, 0, W, H, gridD(W, H, 6, 14, 0.15 * u), withAlpha(pal.ink, 0.08), 'Grid');
  c.rect(M, M, 14 * u, 14 * u, pal.accent, 'Accent square');
  c.text(k.brand ?? '', { x: M + 18 * u, y: M + 3 * u, w: W - 2 * M - 18 * u, size: 6 * u, face: FX.swissB(), color: pal.ink, maxLines: 1, name: 'Brand' });
  const n = c.text(k.labels?.num ?? '01', { x: M - 3 * u, y: M + 20 * u, w: W - 2 * M, size: 110 * u, face: FX.swiss(), color: pal.accent, maxLines: 1, name: 'Giant numeral', lineH: 0.86 });
  const r = rows(c, { x: M, y: n.y + n.h + 6 * u, w: W - 2 * M, h: H * 0.24 }, [
    [k.kicker, 5 * u, FX.monoB(), pal.muted, 'Kicker', 2],
    [k.head, 20 * u, FX.swiss(), pal.ink, 'Headline', 4, 1.2],
    [k.sub, 6 * u, FX.swissR(), pal.muted, 'Subheading', 4, 2],
  ], { anchor: 'top' });
  const qs0 = 36 * u, y0 = r.bottom + 12 * u, avail = H - M - qs0 - 6 * u - y0;
  const items = (k.items ?? []).slice(0, Math.max(0, Math.min(4, Math.floor(avail / (16 * u))))).map(pair);
  const rh = Math.min(22 * u, avail / Math.max(items.length, 1));
  items.forEach(([a, b], i) => {
    const y = y0 + i * rh;
    c.rect(M, y, W - 2 * M, 0.4 * u, pal.ink, 'Fact rule');
    c.text(String(i + 1).padStart(2, '0'), { x: M, y: y + 3 * u, w: 16 * u, size: 6 * u, face: FX.monoB(), color: read(pal.accent, [pal.bg], 4.5), maxLines: 1, name: 'Fact number' });
    rows(c, { x: M + 18 * u, y: y + 2 * u, w: W - 2 * M - 18 * u, h: rh - 4 * u }, [[a, 8 * u, FX.swissB(), pal.ink, 'Fact', 1], [b, 5 * u, FX.swissR(), pal.muted, 'Fact detail', 2, 0.4]], { anchor: 'top' });
  });
  const qs = 36 * u, qx = W - M - qs, qy = H - M - qs;
  let d = '';
  for (let j = 0; j < 9; j++) for (let i = 0; i < 9; i++) if (((i * 7 + j * 13 + i * j) % 3 === 0) || (i < 3 && j < 3) || (i > 5 && j < 3) || (i < 3 && j > 5)) d += pp(rectP(i * qs / 9, j * qs / 9, qs / 9 + 0.3, qs / 9 + 0.3));
  c.path(qx, qy, qs, qs, d, pal.ink, 'QR placeholder (decorative)');
  c.text(k.web ?? '', { x: M, y: qy + qs - 8 * u, w: qx - M - 4 * u, size: 6 * u, face: FX.monoB(), color: pal.ink, maxLines: 1, name: 'Web' });
}

/* R3 — Duotone roll-up: duotone photo upper half, slanted solid band with text and CTA. */
export function l4RollDuotone(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c, M = 9 * u;
  c.bg(pal.bg);
  const [dark, light] = duoCols(c, k);
  duo(c, 0, 0, W, H * 0.56, dark, light, k.labels?.photo);
  const by = H * 0.5;
  c.path(0, by, W, H - by, pp([[0, 12 * u], [W, 0], [W, H - by], [0, H - by]]), dark, 'Band');
  c.path(0, by - 2 * u, W, 16 * u, pp([[0, 14 * u], [W, 2 * u], [W, 4.5 * u], [0, 16.5 * u]]), pal.accent, 'Band accent');
  const fg = onColor(dark);
  c.text(k.brand ?? '', { x: M, y: M, w: W - 2 * M, size: 8 * u, face: FX.grot(), color: '#ffffff', maxLines: 1, name: 'Brand', extra: { bgBox: { c: dark, pad: 2 * u, radius: 0 } } });
  rows(c, { x: M, y: by + 22 * u, w: W - 2 * M, h: H - by - 60 * u }, [
    [k.kicker, 5.4 * u, 'label', on(dark, mix(pal.accent, '#ffffff', 0.4)), 'Kicker', 2],
    [k.head, 22 * u, fx(k.labels?.hf, FX.grot()), fg, 'Headline', 4, 1.2],
    [k.sub, 6.4 * u, 'body', withAlpha(fg, 0.88), 'Subheading', 4, 2],
  ], { anchor: 'top' });
  if (k.cta) chip(c, k.cta, M, H - 46 * u, 7 * u, pal.accent, pal.onAccent, 'left', 'Call to action');
  c.text([k.web, k.phone].filter(Boolean).join('  ·  '), { x: M, y: H - 22 * u, w: W - 2 * M, size: 5.6 * u, face: FX.monoB(), color: fg, maxLines: 1, name: 'Contact' });
}

/* R4 — Civic roll-up: stripe header, condensed name, issue list with check boxes, date block. */
export function l4RollCivic(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c, M = 9 * u;
  c.bg(pal.bg);
  const sh = H * 0.16;
  c.path(0, 0, W, sh, diagStripes(W, sh, 14, 0.5, 0.8), pal.accent, 'Stripes');
  c.path(0, 0, W, sh, diagStripes(W, sh, 14, 0.15, 0.8), pal.accent2, 'Stripes accent');
  const bs = sh * 0.7;
  c.rect(W / 2 - bs * 0.6, sh * 0.15 - bs * 0.1, bs * 1.2, bs * 1.2, pal.bg, 'Check plate', { radius: 3 * u });
  ink(c, W / 2 - bs / 2, sh * 0.15, bs, bs, D.ballot(bs), pal.accent, 2.4 * u, 'Ballot check');
  const r = rows(c, { x: M, y: sh + 14 * u, w: W - 2 * M, h: H * 0.26 }, [
    [k.kicker, 6 * u, 'label', read(pal.accent, [pal.bg], 4.5), 'Kicker', 2],
    [k.head, 34 * u, FX.cond(), pal.ink, 'Headline', 3, 1],
    [k.sub, 7 * u, 'body', pal.muted, 'Subheading', 3, 2],
  ], { align: 'center', anchor: 'top' });
  const items = (k.items ?? []).slice(0, 4);
  const y0 = r.bottom + 14 * u, rh = 20 * u;
  items.forEach((it, i) => {
    const y = y0 + i * rh, s = 10 * u;
    c.rect(M + 6 * u, y, s, s, { t: 'none' }, 'Check box', { stroke: { c: pal.ink, w: 0.6 * u } });
    ink(c, M + 6 * u, y - 1 * u, s * 1.1, s, `M${f1(s * 0.15)} ${f1(s * 0.5)}L${f1(s * 0.42)} ${f1(s * 0.8)}L${f1(s)} ${f1(s * 0.05)}`, pal.accent, 1.4 * u, 'Check');
    c.text(it, { x: M + 22 * u, y: y - 1 * u, w: W - 2 * M - 26 * u, size: 8.5 * u, face: FX.condB(), color: pal.ink, maxLines: 2, name: 'Issue' });
  });
  c.rect(0, H - 50 * u, W, 50 * u, pal.accent, 'Date block');
  rows(c, { x: M, y: H - 46 * u, w: W - 2 * M, h: 42 * u }, [[k.date, 14 * u, FX.cond(), pal.onAccent, 'Date', 1], [k.web, 5.6 * u, FX.monoB(), pal.onAccent, 'Web', 1, 1.6]], { align: 'center' });
}

/* R5 — Faith welcome roll-up: tall arch window with rays, welcome text, service times list. */
export function l4RollFaith(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c, M = 9 * u;
  c.bg(pal.bg);
  const aw = W * 0.62, ah = aw * 1.5, ax = (W - aw) / 2, ay = M + 6 * u;
  const arch = (x: number, y: number, w: number, h: number): Pt[] => [...ellPts(x + w / 2, y + w / 2, w / 2, w / 2, 0, 32, Math.PI, Math.PI * 2), [x + w, y + h], [x, y + h]];
  c.path(ax, ay, aw, ah, pp(arch(0, 0, aw, ah)), { t: 'linear', angle: 180, stops: [{ o: 0, c: withAlpha(pal.accent, 0.35) }, { o: 1, c: withAlpha(pal.accent, 0.08) }] }, 'Arch glass');
  const t = 1.4 * u;
  c.path(ax, ay, aw, ah, pp(arch(0, 0, aw, ah)) + hole(arch(t, t, aw - 2 * t, ah - 2 * t)), pal.accent, 'Arch frame');
  c.rect(ax + aw / 2 - t / 2, ay + aw * 0.5, t, ah - aw * 0.5, pal.accent, 'Mullion');
  c.rect(ax, ay + ah * 0.62, aw, t, pal.accent, 'Transom');
  const ms = aw * 0.3, kind = kinds(k, 'dove')[0]!;
  c.path(ax + aw / 2 - ms / 2, ay + aw * 0.28, ms, ms * 0.75, motifFill(kind, ms, ms * 0.75), pal.accent, 'Motif');
  const r = rows(c, { x: M, y: ay + ah + 12 * u, w: W - 2 * M, h: H * 0.22 }, [
    [k.kicker, 6 * u, FX.cinzel(), read(pal.accent, [pal.bg], 4.5), 'Kicker', 2],
    [k.head, 22 * u, fx(k.labels?.hf, FX.garIt()), pal.ink, 'Headline', 3, 1],
    [k.sub, 6.4 * u, 'body', pal.muted, 'Subheading', 3, 2],
  ], { align: 'center', anchor: 'top' });
  const items = (k.items ?? []).slice(0, 4).map(pair);
  const y0 = r.bottom + 10 * u, rh = Math.min(16 * u, (H - M - 10 * u - y0) / Math.max(items.length, 1));
  items.forEach(([a, b], i) => {
    const y = y0 + i * rh;
    c.text(a, { x: M, y, w: (W - 2 * M) * 0.5, size: 6.4 * u, face: FX.cinzel(), color: pal.ink, maxLines: 1, name: 'Service' });
    c.text(b, { x: W / 2, y, w: (W - 2 * M) * 0.5, size: 6.4 * u, face: FX.serifIt(), color: pal.ink, align: 'right', maxLines: 1, name: 'Time' });
    c.rect(M, y + 11 * u, W - 2 * M, 0.2 * u, withAlpha(pal.ink, 0.3), 'Row rule');
  });
  c.text(k.web ?? '', { x: M, y: H - M - 6 * u, w: W - 2 * M, size: 5.6 * u, face: FX.monoB(), color: pal.muted, align: 'center', maxLines: 1, name: 'Web' });
}

/* ---------------- podcast covers ---------------- */
/* Pc1 — Editorial podcast cover: duotone circle photo, huge serif title, episode ruler. */
export function l4PodRing(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c, M = 7 * u;
  c.bg(pal.bg);
  const [dark, light] = duoCols(c, k);
  const R = W * 0.24, cx = W - M - R, cy = M + R;
  duo(c, cx - R, cy - R, 2 * R, 2 * R, dark, light, k.labels?.photo, { mask: 'M.5 0A.5 .5 0 1 1 .5 1A.5 .5 0 1 1 .5 0Z' });
  c.path(cx - R * 1.08, cy - R * 1.08, R * 2.16, R * 2.16, ringD(R * 1.08, R * 1.08, R * 1.08, 0.5 * u, 72), pal.accent, 'Ring');
  rows(c, { x: M, y: H * 0.6, w: W - 2 * M, h: H * 0.19 }, [
    [k.kicker, 3 * u, FX.monoB(), read(pal.accent, [pal.bg]), 'Kicker', 1],
    [k.head, 14 * u, fx(k.labels?.hf, FX.didoneBlack()), pal.ink, 'Title', 2, 0.6],
    [k.sub, 3.4 * u, FX.serifIt(), pal.muted, 'Subheading', 2, 1],
  ], { anchor: 'bottom' });
  let d = '';
  for (let i = 0; i < 40; i++) { const h = (1 + Math.abs(Math.sin(i * 1.7) * 3 + Math.cos(i * 0.6) * 2)) * u; d += pp(rectP(i * 2 * u, 6 * u - h, 1.1 * u, h * 2)); }
  c.path(M, H - M - 12 * u, 80 * u, 12 * u, d, pal.ink, 'Waveform');
  void [postmark, stamp, hollow, thick, OVAL, ticks, halftone];
}
void [Y, X, motifLine];
