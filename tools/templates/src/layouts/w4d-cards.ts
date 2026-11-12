/**
 * W4-D greeting cards, parents' days, anniversaries, birthdays and respectful memorial / condolence designs.
 * Original drawings only. Memorial portrait slots stay intentional placeholders (no faces).
 */
import type { Ctx } from '../kit.ts';
import { lin, rad } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { cake } from './print2-art.ts';
import { lily } from './print2-art.ts';
import * as D from './w4d-kit.ts';

const { pp, hole, disc, rectP, withAlpha } = D;
type Box = { x: number; y: number; w: number; h: number };

function tb(c: Ctx, k: Copy, b: Box, o: Partial<D.IB> = {}) {
  const F = D.fm(c), u = c.u, big = F.sq ? 1 : F.tall ? 1.45 : F.wide ? 0.95 : 1.3, bs = F.sq ? 1 : F.tall ? 1.3 : F.wide ? 0.95 : 1.25;
  return D.invBlock(c, k, { x: b.x, w: b.w, y0: b.y, y1: b.y + b.h, ink: c.pal.ink, muted: c.pal.muted, accent: c.pal.accent, joinDetails: true, ...o, head: (o.head ?? 8.5 * u) * big, sub: (o.sub ?? 3 * u) * bs, detail: (o.detail ?? 2.6 * u) * bs });
}
/** Art box + text box: square/wide -> side by side, tall/card -> stacked. */
function split(c: Ctx, frac: number, side: 'left' | 'right' = 'left'): { art: Box; txt: Box } {
  const F = D.fm(c), { W, H, u } = c, M = 7 * u;
  if (F.sq || F.wide) {
    const aw = W * frac;
    return side === 'left'
      ? { art: { x: 0, y: 0, w: aw, h: H }, txt: { x: aw + 2 * u, y: M, w: W - aw - 2 * u - M, h: H - 2 * M } }
      : { art: { x: W - aw, y: 0, w: aw, h: H }, txt: { x: M, y: M, w: W - aw - 2 * u - M, h: H - 2 * M } };
  }
  const ah = H * frac * (F.tall ? 0.9 : 1);
  return { art: { x: 0, y: 0, w: W, h: ah }, txt: { x: M, y: ah + 2 * u, w: W - 2 * M, h: H - ah - M - 2 * u } };
}
/** Small motif drawn in a square box (for card fronts). kind: heart | star | balloon | bloom | cake | gift | sun | leaf | baby | cap */
function motif(c: Ctx, kind: string, x: number, y: number, s: number, cols?: { a: string; b: string }) {
  const { u } = c;
  const pal = cols ? { ...c.pal, accent: cols.a, accent2: cols.b } : c.pal;
  if (kind === 'heart') { c.path(x, y + s * 0.05, s, s * 0.92, D.heart(s, s * 0.92), pal.accent, 'Heart'); return; }
  if (kind === 'star') { c.path(x, y, s, s, pp(D.starPts(s / 2, s / 2, s / 2, 5, 0.46)), pal.accent, 'Star'); c.path(x, y, s, s, pp(D.starPts(s * 0.85, s * 0.15, s * 0.12, 4, 0.3)) + pp(D.starPts(s * 0.1, s * 0.8, s * 0.09, 4, 0.3)), pal.accent2, 'Sparkles'); return; }
  if (kind === 'balloon') { [[0.18, pal.accent2, 0.6], [0.5, pal.accent, 0], [0.82, D.lt(pal.accent, 0.35), 1.2]].forEach(([fx, col, ph], i) => { const bw = s * 0.36, b = D.balloon(bw, s * 0.95, 0.3 * u, ph as number); const bx = x + s * (fx as number) - bw / 2, by = y + (i === 1 ? 0 : s * 0.1); c.path(bx, by, bw, s * 0.95 - (i === 1 ? 0 : s * 0.1), b.string, withAlpha(pal.ink, 0.35), 'Balloon string'); c.path(bx, by, bw, s * 0.95, b.balloon, col as string, 'Balloon'); c.path(bx, by, bw, s * 0.95, b.shine, withAlpha('#ffffff', 0.5), 'Shine'); }); return; }
  if (kind === 'bloom') { const [p, ce] = D.bloom(x + s / 2, y + s / 2, s / 2, 8, 0.2, 0.55); c.path(0, 0, c.W, c.H, p, pal.accent, 'Flower'); c.path(0, 0, c.W, c.H, ce, pal.accent2, 'Flower centre'); return; }
  if (kind === 'cake') { const k = cake(s, s); c.path(x, y, s, s, k.plate, D.dk(pal.deco, 0.15), 'Plate'); c.path(x, y, s, s, k.body, pal.accent, 'Cake'); c.path(x, y, s, s, k.icing, pal.surface === pal.bg ? '#ffffff' : pal.surface, 'Icing'); c.path(x, y, s, s, k.candles, pal.accent2, 'Candles'); c.path(x, y, s, s, k.flames, '#f6b73c', 'Flames'); return; }
  if (kind === 'sun') { c.path(x, y, s, s, pp(D.starPts(s / 2, s / 2, s / 2, 14, 0.78)), '#f39a2b', 'Sun rays'); c.circle(x + s / 2, y + s / 2, s * 0.32, '#ffc93c', 'Sun'); return; }
  if (kind === 'leaf') { const b = D.branch([x + s * 0.1, y + s * 0.95], [x + s * 0.9, y + s * 0.05], s * 0.12, 7, s * 0.28, s * 0.11, s * 0.02); const g = D.greens(pal.dark); c.path(0, 0, c.W, c.H, b.stem, g.stem, 'Stem'); c.path(0, 0, c.W, c.H, b.leaves, g.leaf, 'Leaves'); return; }
  if (kind === 'baby') { c.path(x + s * 0.08, y + s * 0.05, s * 0.84, s * 0.84, D.onesie(s * 0.84, s * 0.84), pal.accent, 'Onesie'); c.path(x + s * 0.3, y + s * 0.4, s * 0.4, s * 0.36, D.heart(s * 0.4, s * 0.36), pal.accent2, 'Heart'); return; }
  if (kind === 'cap') { const m = D.mortarboard(s, s * 0.8); c.path(x, y + s * 0.1, s, s * 0.8, m.cap, D.dk(pal.ink, 0.05), 'Cap'); c.path(x, y + s * 0.1, s, s * 0.8, m.board, pal.ink, 'Mortarboard'); c.path(x, y + s * 0.1, s, s * 0.8, m.tassel, pal.accent2, 'Tassel'); return; }
  const [box, rib] = [D.pp(rectP(s * 0.1, s * 0.45, s * 0.8, s * 0.5)) + D.pp(rectP(0, s * 0.3, s, s * 0.18)), D.pp(rectP(s * 0.44, s * 0.3, s * 0.12, s * 0.65)) + pp(D.ellPts(s * 0.36, s * 0.24, s * 0.14, s * 0.08, 0.5, 18)) + pp(D.ellPts(s * 0.64, s * 0.24, s * 0.14, s * 0.08, -0.5, 18))];
  c.path(x, y, s, s, box, pal.accent, 'Gift'); c.path(x, y, s, s, rib, pal.accent2, 'Ribbon');
}

/* C1. Bouquet: hand-tied bouquet illustration beside or above the message. */
export function d4Bouquet(c: Ctx, k: Copy) {
  const F = D.fm(c), { W, H, u, pal } = c;
  c.bg(lin(180, pal.bg, pal.bg2));
  const L = split(c, F.sq || F.wide ? 0.46 : 0.5);
  const a = L.art, s = Math.min(a.w * 0.86, a.h * 0.9), x = a.x + (a.w - s) / 2, y = a.y + (a.h - s) / 2 + (F.sq || F.wide ? 0 : 3 * u);
  const b = D.bouquet(s, s), g = D.greens(pal.dark);
  c.path(x, y, s, s, b.stems, g.stem, 'Stems');
  c.path(x, y, s, s, b.leaves, g.leaf, 'Leaves');
  c.path(x, y, s, s, b.wrap, pal.dark ? D.lt(pal.bg, 0.2) : '#e9dcc8', 'Wrapping paper');
  c.path(x, y, s, s, b.petals, pal.accent, 'Flowers');
  c.path(x, y, s, s, b.centres, D.dk(pal.accent, 0.25), 'Flower centres');
  c.path(x, y, s, s, b.tie, pal.accent2, 'Ribbon');
  tb(c, k, L.txt, { script: !!k.labels?.script, align: F.sq || F.wide ? 'left' : 'center' });
}

/* C2. Folded card (2 pages): motif + headline on the front, handwritten-style message inside. labels.motif */
export function d4FoldCard(c: Ctx, k: Copy) {
  const F = D.fm(c), { W, H, u, pal } = c;
  const front = k.labels?.front ?? 'accent';
  const bg = front === 'accent' ? pal.accent : pal.bg, fg = front === 'accent' ? pal.onAccent : pal.ink;
  c.bg(bg);
  c.path(0, 0, W, H, D.confettiD(W, H, c.r, 26, 2.4 * u, { x: W * 0.1, y: H * 0.18, w: W * 0.8, h: H * 0.7 }), withAlpha(front === 'accent' ? pal.onAccent : pal.accent2, 0.3), 'Confetti');
  const ms = Math.min(W, H) * (F.wide ? 0.4 : 0.5);
  const mx = F.wide ? W * 0.08 : (W - ms) / 2, my = F.wide ? (H - ms) / 2 : H * 0.14;
  if (front === 'accent') { c.circle(mx + ms / 2, my + ms / 2, ms * 0.62, withAlpha(pal.onAccent, 0.14), 'Halo'); }
  motif(c, k.labels?.motif ?? 'heart', mx, my, ms, front === 'accent' ? { a: pal.onAccent, b: D.contrast(pal.accent2, pal.accent) > 1.6 ? pal.accent2 : D.mix(pal.onAccent, pal.accent, 0.4) } : undefined);
  const tx = F.wide ? mx + ms + 6 * u : 8 * u, tw = F.wide ? W - tx - 7 * u : W - 16 * u;
  D.stack(c, tx, tw, F.wide ? 8 * u : my + ms + 5 * u, H - 7 * u, [
    { s: k.kicker, size: 3 * u, role: 'label', color: fg, lines: 2, name: 'Kicker' },
    { s: k.head, size: (F.wide ? 10 : 13) * u, face: D.scriptFace(c, k), color: fg, lines: 3, name: 'Headline' },
  ], { align: F.wide ? 'left' : 'center', anchor: 'middle' });
  c.newPage('Inside', pal.bg);
  c.rect(0, 0, W, 1.6 * u, pal.accent, 'Top edge');
  const s2 = 10 * u;
  motif(c, k.labels?.motif ?? 'heart', (W - s2) / 2, 8 * u, s2);
  const hand = k.labels?.sf ? D.scriptFace(c, k) : D.faceOf('caveat', 400);
  D.stack(c, 10 * u, W - 20 * u, 8 * u + s2 + 4 * u, H - 9 * u, [
    { s: k.labels?.dear, size: 6 * u, face: hand, color: pal.ink, lines: 1, name: 'Greeting' },
    { s: k.body ?? k.sub, size: (F.wide ? 4.4 : 5.4) * u, face: D.faceOf('caveat', 400), color: pal.ink, lines: 9, name: 'Message', gap: 2.6 },
    { s: k.author, size: 6 * u, face: hand, color: D.read(pal.accent, pal.bg), lines: 1, name: 'Sign-off', gap: 3.4 },
  ], { align: 'center', anchor: 'middle' });
}

/* C3. Type & stickers: oversized headline surrounded by sticker shapes with white outlines. */
export function d4TypeStickers(c: Ctx, k: Copy) {
  const F = D.fm(c), { W, H, u, pal } = c;
  c.bg(pal.bg);
  const s = Math.min(W, H) * 0.16;
  const items: [string, number, number, number, string, number][] = [
    [pp(D.starPts(s / 2, s / 2, s / 2, 5, 0.48)), 0.08, 0.07, 1, pal.accent2, -12],
    [D.heart(s, s * 0.92), 0.76, 0.06, 0.9, pal.accent, 10],
    [pp(D.starPts(s / 2, s / 2, s / 2, 12, 0.72)), 0.8, F.tall ? 0.8 : 0.74, 0.95, D.lt(pal.accent, 0.3), 0],
    [disc(s / 2, s / 2, s / 2), 0.06, F.tall ? 0.84 : 0.78, 0.7, pal.accent2, 0],
    [pp(D.starPts(s / 2, s / 2, s / 2, 4, 0.32)), 0.45, F.tall ? 0.9 : 0.86, 0.6, pal.accent, 15],
    [D.heart(s, s * 0.92), 0.1, 0.42, 0.55, D.lt(pal.accent, 0.3), -15],
  ];
  for (const [d, fx, fy, k0, col, rot] of items) { const sz = s * k0; c.path(W * fx, H * fy, sz, sz, scaleD(d, k0), col, 'Sticker', { rot, stroke: { c: '#ffffff', w: 1.2 * u, join: 'round' }, shadow: { c: withAlpha('#000000', 0.15), x: 0, y: 0.5 * u, blur: 1.4 * u } }); }
  const big = F.sq ? 1 : 1.3;
  D.stack(c, 12 * u, W - 24 * u, H * 0.2, H * 0.8, [
    { s: k.kicker, size: 3 * u * big, role: 'label', color: D.read(pal.accent, pal.bg), lines: 2, name: 'Kicker' },
    { s: k.head, size: (F.sq ? 14 : 17) * u, face: D.headFace(c, k), color: pal.ink, lines: 4, name: 'Headline', lineH: 0.95, mark: pal.accent, upper: !!k.labels?.upper },
    { s: k.sub, size: 3.2 * u * big, color: pal.muted, lines: 3, name: 'Message', gap: 3 },
    { s: [k.date, k.time, k.place].filter(Boolean).join('  ·  '), size: 2.7 * u * big, role: 'label', color: pal.ink, lines: 2, name: 'Details' },
    k.cta && ((kk: number) => D.rsvp(c, k.cta, W / 2, 0, 2.6 * u * big * Math.max(kk, 0.9), pal.accent, pal.onAccent)),
  ], { anchor: 'middle' });
}
/** Scale a pp() path about the origin. */
const scaleD = (d: string, k: number) => (k === 1 ? d : d.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (_m, a: string, b: string) => `${Math.round(Number(a) * k * 10) / 10} ${Math.round(Number(b) * k * 10) / 10}`));

/* C4. Parent badge: award rosette with a short title inside, ribbon tails, message below. labels.badge */
export function d4ParentBadge(c: Ctx, k: Copy) {
  const F = D.fm(c), { W, H, u, pal } = c;
  c.bg(lin(180, pal.bg, pal.bg2));
  c.path(0, 0, W, H, D.starField(W, H, c.r, 18, 2.4 * u), withAlpha(pal.accent2, 0.5), 'Sparkles');
  const L = split(c, F.sq ? 0.46 : 0.46);
  const s = Math.min(L.art.w, L.art.h) * 0.66, x = L.art.x + (L.art.w - s) / 2, y = L.art.y + (L.art.h - s * 1.35) / 2 + (F.sq ? 0 : 3 * u);
  const rs = D.rosetteSeal(s, s * 1.35, 30);
  c.path(x, y, s, s * 1.35, rs.tails, D.dk(pal.accent, 0.12), 'Ribbon tails');
  c.path(x, y, s, s * 1.35, rs.outer, pal.accent, 'Rosette');
  const cen = pal.dark ? '#ffffff' : pal.surface === pal.bg ? '#ffffff' : pal.surface;
  c.path(x, y, s, s * 1.35, rs.inner, cen, 'Badge centre');
  c.path(x, y, s, s * 1.35, disc(s / 2, s / 2, s * 0.64, 40) + hole(D.ellPts(s / 2, s / 2, s * 0.61, s * 0.61, 0, 40)), withAlpha(pal.accent, 0.6), 'Badge ring');
  D.stack(c, x + s * 0.2, s * 0.6, y + s * 0.2, y + s * 0.8, [
    { s: k.labels?.badgeTop, size: s * 0.06, role: 'label', color: D.read(pal.accent, cen), lines: 1, name: 'Badge label' },
    { s: k.labels?.badge ?? 'No. 1', size: s * 0.2, face: D.headFace(c, k), color: D.read(pal.dark ? pal.bg : pal.ink, cen), lines: 2, name: 'Badge title', lineH: 0.95 },
  ], { anchor: 'middle' });
  tb(c, k, L.txt, { script: !!k.labels?.script, align: F.sq ? 'left' : 'center' });
}

/* C5. Collar & tie: a shirt front band with collar and tie, message below (Father's Day, graduation, office). */
export function d4Collar(c: Ctx, k: Copy) {
  const F = D.fm(c), { W, H, u, pal } = c;
  c.bg(pal.bg);
  const bh = H * (F.sq ? 0.42 : 0.38);
  c.rect(0, 0, W, bh, pal.accent2, 'Shirt');
  let stripes = '';
  for (let x = 0; x < W; x += 3.2 * u) stripes += pp(rectP(x, 0, 0.5 * u, bh));
  c.path(0, 0, W, bh, stripes, withAlpha(pal.surface === '#ffffff' ? '#ffffff' : pal.surface, 0.35), 'Shirt stripes');
  const cw = Math.min(W * 0.5, bh * 1.1), ch = cw * 0.42, cx0 = (W - cw) / 2;
  c.path(cx0, 0, cw, ch, D.collarD(cw, ch), '#ffffff', 'Collar', { shadow: { c: withAlpha('#000000', 0.15), x: 0, y: 0.4 * u, blur: 1.2 * u } });
  const tw = cw * 0.3, th = bh * 0.92;
  const [tie, knot] = D.tieD(tw, th);
  c.path((W - tw) / 2, ch * 0.08, tw, th, tie, pal.accent, 'Tie');
  c.path((W - tw) / 2, ch * 0.08, tw, th, knot, D.dk(pal.accent, 0.2), 'Tie knot');
  let dots = '';
  for (let i = 0; i < 9; i++) dots += disc((W - tw) / 2 + tw * (0.3 + (i % 3) * 0.2), ch * 0.08 + th * (0.32 + Math.floor(i / 3) * 0.16), tw * 0.035, 10);
  c.path(0, 0, W, H, dots, withAlpha(pal.onAccent, 0.5), 'Tie dots');
  c.rect(0, bh, W, 1.2 * u, D.dk(pal.accent2, 0.15), 'Hem');
  tb(c, k, { x: 8 * u, y: bh + 5 * u, w: W - 16 * u, h: H - bh - 11 * u }, { script: !!k.labels?.script });
}

/* C6. Anniversary years: big number in a laurel wreath, linked rings below. labels.years */
export function d4AnnivYears(c: Ctx, k: Copy) {
  const F = D.fm(c), { W, H, u, pal } = c;
  c.bg(pal.dark ? rad(0.5, 0.3, 0.9, pal.bg2, pal.bg) : lin(180, pal.bg, pal.bg2));
  const R = Math.min(W, H) * (F.sq ? 0.2 : 0.24), cx = W / 2, cy = (F.sq ? 6 : 10) * u + R * 1.15;
  c.path(0, 0, W, H, D.wreathRing(cx, cy, R * 1.05, 30, R * 0.3, R * 0.11, 14, 16), pal.accent, 'Laurel');
  const yt = c.text(k.labels?.years ?? '25', { x: cx - R * 0.8, y: 0, w: R * 1.6, size: R * 0.95, face: D.headFace(c, k), name: 'Years', color: pal.ink, align: 'center', maxLines: 1, lineH: 1 });
  D.vc(yt, cy - R * 0.08);
  const yl = c.text(k.labels?.unit ?? 'years', { x: cx - R * 0.7, y: yt.y + yt.h - R * 0.04, w: R * 1.4, size: Math.max(R * 0.13, c.minFont), role: 'label', name: 'Years label', color: D.read(pal.accent, [pal.bg, pal.bg2]), align: 'center', maxLines: 1 });
  void yl;
  const rw = R * 0.7, rh = rw * 0.5;
  c.path(cx - rw / 2, cy + R * 1.18, rw, rh, D.pp(D.ellPts(rw * 0.34, rh / 2, rh * 0.48, rh * 0.48, 0, 32)) + hole(D.ellPts(rw * 0.34, rh / 2, rh * 0.36, rh * 0.36, 0, 32)), pal.accent, 'Ring');
  c.path(cx - rw / 2, cy + R * 1.18, rw, rh, D.pp(D.ellPts(rw * 0.66, rh / 2, rh * 0.48, rh * 0.48, 0, 32)) + hole(D.ellPts(rw * 0.66, rh / 2, rh * 0.36, rh * 0.36, 0, 32)), D.lt(pal.accent, 0.3), 'Ring');
  tb(c, k, { x: 9 * u, y: cy + R * 1.18 + rh + 3 * u, w: W - 18 * u, h: H - (cy + R * 1.18 + rh + 3 * u) - 6 * u }, { script: !!k.labels?.script, head: 7.5 * u });
}

/* C7. Then & now: two tilted photo prints with year captions and a heart between. labels.then/now/photo/photo2 */
export function d4ThenNow(c: Ctx, k: Copy) {
  const F = D.fm(c), { W, H, u, pal } = c;
  c.bg(pal.bg);
  c.path(0, 0, W, H, D.heartsField(W, H * 0.5, c.r, 10, 1.8 * u, 3 * u), withAlpha(pal.accent, 0.25), 'Hearts');
  const pw = W * (F.sq ? 0.38 : 0.4), ph = pw * 1.18, top = (F.sq ? 7 : 10) * u;
  const prints: [number, number, string, string | undefined, string | undefined][] = [[W * 0.08, -5, k.labels?.then ?? '2017', k.labels?.photo, 'Then'], [W - pw - W * 0.08, 5, k.labels?.now ?? '2027', k.labels?.photo2 ?? k.labels?.photo, 'Now']];
  for (const [x, rot, cap, ph0] of prints) {
    c.rect(x, top, pw, ph, '#ffffff', 'Photo print', { rot, shadow: { c: withAlpha('#000000', 0.18), x: 0, y: 0.8 * u, blur: 2.4 * u } });
    D.photo(c, x + pw * 0.06, top + pw * 0.06, pw * 0.88, pw * 0.88, 'none', ph0, { rot });
    const t = c.text(cap, { x: x + pw * 0.06, y: top + pw * 0.96, w: pw * 0.88, size: Math.min(ph - pw * 0.98, 6 * u), face: D.faceOf('caveat', 700), name: 'Caption', color: '#2b2b2b', align: 'center', maxLines: 1 });
    t.rot = rot;
  }
  const hs = 9 * u;
  c.path(W / 2 - hs / 2, top + ph * 0.42, hs, hs * 0.92, D.heart(hs, hs * 0.92), pal.accent, 'Heart', { shadow: { c: withAlpha('#000000', 0.15), x: 0, y: 0.4 * u, blur: 1 * u } });
  tb(c, k, { x: 9 * u, y: top + ph + 5 * u, w: W - 18 * u, h: H - top - ph - 10 * u }, { script: !!k.labels?.script, head: 7.5 * u });
}

/* C8. Memorial candle: dark, a glowing candle, name, dates and a short verse. */
export function d4MemorialCandle(c: Ctx, k: Copy) {
  const F = D.fm(c), { W, H, u, pal } = c;
  c.bg(rad(0.5, 0.25, 0.95, pal.bg2, pal.bg));
  const cw = Math.min(W, H) * (F.sq ? 0.16 : 0.2), ch = cw * 2.6, cx = W / 2, top = (F.sq ? 6 : 9) * u;
  const ca = D.candleArt(cw, ch);
  c.path(cx - cw / 2, top, cw, ch, ca.glow, { t: 'radial', cx: 0.5, cy: 0.5, r: 0.5, stops: [{ o: 0, c: withAlpha('#ffd98a', 0.55) }, { o: 1, c: withAlpha('#ffd98a', 0) }] }, 'Candle glow');
  c.path(cx - cw / 2, top, cw, ch, ca.wax, lin(90, '#efe6d2', '#fbf6ea', '#e2d6bd'), 'Candle');
  c.path(cx - cw / 2, top, cw, ch, ca.wick, '#3a2f25', 'Wick');
  c.path(cx - cw / 2, top, cw, ch, ca.flame, lin(180, '#fff3c4', '#f7b733'), 'Flame');
  D.stack(c, 9 * u, W - 18 * u, top + ch + 4 * u, H - 6 * u, [
    { s: k.kicker, size: 2.6 * u * (F.sq ? 1 : 1.3), role: 'label', color: pal.muted, lines: 2, name: 'Kicker' },
    { s: k.name ?? k.head, size: (F.sq ? 8 : 10) * u, face: k.labels?.script ? D.scriptFace(c, k) : D.headFace(c, k), color: pal.ink, lines: 2, name: 'Name' },
    { s: k.labels?.dates, size: 3.2 * u * (F.sq ? 1 : 1.3), role: 'label', color: pal.accent, lines: 1, name: 'Dates', gap: 1.4 },
    (kk: number) => D.divider(c, W / 2, 0, 24 * u * Math.max(kk, 0.8), withAlpha(pal.accent, 0.8)),
    { s: k.quote ?? k.sub, size: 3 * u * (F.sq ? 1 : 1.3), color: pal.muted, lines: 4, name: 'Verse' },
    { s: [k.date, k.time, k.place].filter(Boolean).join(' · '), size: 2.6 * u * (F.sq ? 1 : 1.3), color: pal.ink, lines: 3, name: 'Service details', gap: 3 },
  ], { anchor: 'middle' });
}

/* C9. Memorial dove: light card, dove carrying an olive branch, gentle serif text. */
export function d4MemorialDove(c: Ctx, k: Copy) {
  const F = D.fm(c), { W, H, u, pal } = c;
  c.bg(lin(180, pal.bg, pal.bg2));
  D.frameRing(c, 4 * u, 0.2 * u, withAlpha(pal.accent, 0.5), 'Frame');
  const dw = Math.min(W, H) * (F.sq ? 0.36 : F.wide ? 0.3 : 0.48), dh = dw * 0.7, dx = (W - dw) / 2, dy = (F.sq ? 7 : 10) * u;
  const g = D.greens(pal.dark);
  const br = D.branch([dx + dw * 0.86, dy + dh * 0.52], [dx + dw * 1.08, dy + dh * 0.95], dw * 0.04, 6, dw * 0.1, dw * 0.04, dw * 0.012);
  c.path(0, 0, W, H, br.stem, g.stem, 'Olive branch');
  c.path(0, 0, W, H, br.leaves, g.leaf, 'Olive leaves');
  c.path(dx, dy, dw, dh, D.dove(dw, dh), pal.dark ? '#f4f1ea' : '#ffffff', 'Dove', { stroke: { c: withAlpha(pal.ink, 0.45), w: 0.25 * u, join: 'round' } });
  c.circle(dx + dw * 0.82, dy + dh * 0.46, dw * 0.012, pal.ink, 'Eye');
  D.stack(c, 10 * u, W - 20 * u, dy + dh + 4 * u, H - 7 * u, [
    { s: k.kicker, size: 2.6 * u * (F.sq ? 1 : 1.3), role: 'label', color: D.read(pal.accent, [pal.bg, pal.bg2]), lines: 2, name: 'Kicker' },
    { s: k.name ?? k.head, size: (F.sq ? 8.5 : 10.5) * u, face: k.labels?.script === '0' ? D.headFace(c, k) : D.scriptFace(c, k), color: pal.ink, lines: 2, name: 'Name' },
    { s: k.labels?.dates, size: 3 * u * (F.sq ? 1 : 1.3), role: 'label', color: pal.muted, lines: 1, name: 'Dates' },
    { s: k.quote ?? k.sub, size: 3 * u * (F.sq ? 1 : 1.3), color: pal.muted, lines: 4, name: 'Verse', gap: 3 },
    { s: [k.date, k.time, k.place].filter(Boolean).join(' · '), size: 2.6 * u * (F.sq ? 1 : 1.3), color: pal.ink, lines: 3, name: 'Service details', gap: 3 },
    { s: k.note, size: 2.5 * u * (F.sq ? 1 : 1.3), color: pal.muted, lines: 2, name: 'Note' },
  ], { anchor: 'middle' });
}

/* C10. Memorial portrait (tribute poster): oval portrait placeholder in a double ring, lilies, name, dates, service. */
export function d4MemorialPortrait(c: Ctx, k: Copy) {
  const F = D.fm(c), { W, H, u, pal } = c;
  c.bg(pal.bg);
  const ow = W * (F.sq ? 0.34 : 0.5), oh = ow * 1.26, ox = F.sq ? 8 * u : (W - ow) / 2, oy = F.sq ? (H - oh) / 2 : 10 * u;
  c.path(ox - 2 * u, oy - 2 * u, ow + 4 * u, oh + 4 * u, pp(D.ellPts(ow / 2 + 2 * u, oh / 2 + 2 * u, ow / 2 + 2 * u, oh / 2 + 2 * u, 0, 64)) + hole(D.ellPts(ow / 2 + 2 * u, oh / 2 + 2 * u, ow / 2 + 1.5 * u, oh / 2 + 1.5 * u, 0, 64)), pal.accent, 'Portrait ring');
  c.photo(ox, oy, ow, oh, 'none', lin(160, D.mix(pal.bg, pal.ink, 0.1), D.mix(pal.bg, pal.ink, 0.22)), { mask: { d: D.OVAL } }, 'none');
  if (c.lastPhotoArt) c.lastPhotoArt.mask = { d: D.OVAL };
  const ls = ow * 0.42;
  for (const [fx, rot] of [[-0.12, -20], [0.7, 20]] as [number, number][]) {
    const [p, s2] = lily(ls, ls);
    c.path(ox + ow * fx, oy + oh - ls * 0.62, ls, ls, p, pal.dark ? '#f6f2ea' : '#ffffff', 'Lily', { rot, stroke: { c: withAlpha(pal.ink, 0.35), w: 0.2 * u } });
    c.path(ox + ow * fx, oy + oh - ls * 0.62, ls, ls, s2, '#d9a441', 'Lily stamens', { rot });
  }
  const tx = F.sq ? ox + ow + 8 * u : 9 * u, tw = F.sq ? W - tx - 7 * u : W - 18 * u;
  const big = F.sq ? 1 : F.tall ? 1.35 : 1.25;
  D.stack(c, tx, tw, F.sq ? 7 * u : oy + oh + 6 * u, H - 7 * u, [
    { s: k.kicker, size: 2.7 * u * big, role: 'label', color: D.read(pal.accent, pal.bg), lines: 2, name: 'Kicker' },
    { s: k.name ?? k.head, size: 8.5 * u * big, face: k.labels?.script ? D.scriptFace(c, k) : D.headFace(c, k), color: pal.ink, lines: 2, name: 'Name' },
    { s: k.labels?.dates, size: 3.2 * u * big, role: 'label', color: pal.muted, lines: 1, name: 'Dates' },
    { s: k.quote ?? k.sub, size: 3 * u * big, color: pal.muted, lines: 4, name: 'Verse', gap: 3 },
    (kk: number) => D.divider(c, F.sq ? tx + 12 * u : W / 2, 0, 24 * u * Math.max(kk, 0.8), withAlpha(pal.accent, 0.7)),
    { s: k.labels?.service, size: 2.6 * u * big, role: 'label', color: D.read(pal.accent, pal.bg), lines: 1, name: 'Service label' },
    { s: [k.date, k.time].filter(Boolean).join(' · '), size: 2.9 * u * big, color: pal.ink, lines: 2, name: 'Service time', gap: 1 },
    { s: k.place, size: 2.9 * u * big, color: pal.ink, lines: 2, name: 'Service place', gap: 0.6 },
    { s: k.note, size: 2.5 * u * big, color: pal.muted, lines: 3, name: 'Note', gap: 2.4 },
  ], { align: F.sq ? 'left' : 'center', anchor: 'middle' });
}

/* C11. Sympathy card: fine line-art branch, quiet message. */
export function d4Sympathy(c: Ctx, k: Copy) {
  const F = D.fm(c), { W, H, u, pal } = c;
  c.bg(pal.bg);
  const s = Math.min(W, H);
  const line = { stroke: { c: withAlpha(pal.accent, 0.85), w: 0.22 * u, join: 'round' as const } };
  const b1 = D.branch([W * 0.12, H * (F.wide ? 0.85 : 0.42)], [W * (F.wide ? 0.36 : 0.62), H * (F.wide ? 0.12 : 0.1)], s * 0.08, 9, s * 0.12, s * 0.045, s * 0.004);
  const b2 = D.branch([W * 0.2, H * (F.wide ? 0.88 : 0.44)], [W * (F.wide ? 0.08 : 0.06), H * (F.wide ? 0.3 : 0.16)], -s * 0.05, 5, s * 0.1, s * 0.04, s * 0.004);
  c.path(0, 0, W, H, b1.stem + b2.stem, withAlpha(pal.accent, 0.85), 'Branch');
  c.path(0, 0, W, H, b1.leaves + b2.leaves, { t: 'none' }, 'Leaf outlines', line);
  c.path(0, 0, W, H, b1.leaves, withAlpha(pal.accent, 0.08), 'Leaf tint');
  const box = F.wide ? { x: W * 0.42, y: 8 * u, w: W * 0.52, h: H - 16 * u } : { x: 10 * u, y: H * 0.46, w: W - 20 * u, h: H * 0.48 };
  tb(c, k, box, { script: !!k.labels?.script, align: F.wide ? 'left' : 'center', head: 8 * u });
}

/* C12. Postcard scene (2 pages): illustrated landscape front with a greeting; back with message and address lines. labels.scene */
export function d4PostcardScene(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const scene = k.labels?.scene ?? 'spring';
  const sky: Record<string, [string, string]> = { winter: ['#cfe3f4', '#f3f8fd'], autumn: ['#f6c9a0', '#fbe7d2'], spring: ['#cdeaf2', '#f2fbf6'], sea: ['#a9d8ee', '#e9f6fb'], night: ['#1d2547', '#3b3f72'] };
  const [s1, s2] = sky[scene] ?? sky.spring!;
  c.bg(lin(180, s1, s2));
  const night = scene === 'night';
  if (night) c.path(0, 0, W, H * 0.6, D.starField(W, H * 0.6, c.r, 40, 1.8 * u), withAlpha('#ffffff', 0.7), 'Stars');
  c.circle(W * 0.78, H * 0.26, H * 0.1, night ? '#f4e7b8' : scene === 'autumn' ? '#f39a4a' : '#ffd76a', night ? 'Moon' : 'Sun');
  const hills: Record<string, string[]> = { winter: ['#e6eef6', '#ffffff'], autumn: ['#d98a4a', '#b8612e'], spring: ['#9cc98a', '#6fae6a'], sea: ['#3d8fb8', '#2c6f93'], night: ['#2c315c', '#1d2145'] };
  const [h1, h2] = (hills[scene] ?? hills.spring!) as [string, string];
  c.path(0, H * 0.5, W, H * 0.5, D.hillsD(W, H * 0.5, 0.8, 0.45), h1, scene === 'sea' ? 'Far waves' : 'Far hills');
  c.path(0, H * 0.64, W, H * 0.36, D.hillsD(W, H * 0.36, 2.4, 0.4), h2, scene === 'sea' ? 'Near waves' : 'Near hills');
  if (scene === 'winter' || scene === 'night') {
    let firs = '';
    [[0.08, 1], [0.15, 0.8], [0.86, 0.9], [0.93, 0.7]].forEach(([fx, k0]) => { const tw = H * 0.16 * k0!, th = tw * 1.7; firs += D.shiftPath(D.firTree(tw, th, 3)[0], W * fx! - tw / 2, H * 0.84 - th); });
    c.path(0, 0, W, H, firs, night ? '#14183a' : '#3f7a5a', 'Fir trees');
    if (scene === 'winter') c.path(0, 0, W, H, D.snowD(W, H, c.r, 60, 0.5 * u), withAlpha('#ffffff', 0.9), 'Snow');
  }
  if (scene === 'autumn') for (let i = 0; i < 8; i++) { const ls = (3 + (i % 3)) * u; c.path(W * (0.05 + i * 0.12), H * (0.1 + ((i * 37) % 30) / 100), ls, ls, D.maple(ls, ls), ['#d9773a', '#b8482e', '#e2a93b'][i % 3]!, 'Leaf', { rot: i * 40 }); }
  if (scene === 'spring') { let fl = ''; for (let i = 0; i < 14; i++) fl += D.bloom(W * (0.04 + i * 0.07), H * (0.86 + ((i * 17) % 10) / 100), 1.4 * u, 5)[0]; c.path(0, 0, W, H, fl, '#f7f3fb', 'Wildflowers'); }
  if (scene === 'sea') { let sails = ''; sails += pp([[W * 0.22, H * 0.6], [W * 0.26, H * 0.42], [W * 0.27, H * 0.6]]) + pp(rectP(W * 0.2, H * 0.6, W * 0.09, H * 0.025)); c.path(0, 0, W, H, sails, '#ffffff', 'Sailboat'); }
  const ink = night ? '#ffffff' : '#1f2a37';
  D.stack(c, 7 * u, W * 0.62, 7 * u, H * 0.5, [
    { s: k.kicker, size: 3.8 * u, role: 'label', color: ink, lines: 1, name: 'Kicker' },
    { s: k.head, size: 17 * u, face: D.scriptFace(c, k), color: ink, lines: 2, name: 'Greeting' },
  ], { align: 'left', anchor: 'middle' });
  c.newPage('Back', '#fffdf8');
  c.rect(W * 0.58, 8 * u, 0.25 * u, H - 16 * u, '#d6cfc2', 'Divider');
  c.rect(W - 22 * u, 7 * u, 15 * u, 18 * u, { t: 'none' }, 'Stamp box', { stroke: { c: '#b9b2a5', w: 0.25 * u, dash: [u, 0.7 * u] } });
  c.text(k.labels?.stamp ?? 'Stamp', { x: W - 22 * u, y: 14 * u, w: 15 * u, size: 2.6 * u, role: 'label', name: 'Stamp label', color: '#6b6457', align: 'center', maxLines: 1 });
  for (let i = 0; i < 4; i++) c.rect(W * 0.63, H * 0.44 + i * 10 * u, W * 0.31, 0.2 * u, '#cfc7b8', 'Address line');
  D.stack(c, 7 * u, W * 0.48, 8 * u, H - 8 * u, [
    { s: k.body ?? k.sub, size: 5 * u, face: D.faceOf('caveat', 400), color: '#2b2b2b', lines: 8, name: 'Message' },
    { s: k.author, size: 5.4 * u, face: D.faceOf('caveat', 700), color: D.read(pal.accent, '#fffdf8'), lines: 1, name: 'Sign-off', gap: 3 },
  ], { align: 'left', anchor: 'middle' });
}

/* C13. Cake card: a layered cake with candles, confetti and the birthday wish. */
export function d4CakeCard(c: Ctx, k: Copy) {
  const F = D.fm(c), { W, H, u, pal } = c;
  c.bg(lin(180, pal.bg, pal.bg2));
  const L = split(c, F.sq ? 0.48 : 0.5, 'right');
  const s = Math.min(L.art.w, L.art.h) * 0.78, x = L.art.x + (L.art.w - s) / 2, y = L.art.y + (L.art.h - s) / 2 + (F.sq ? 0 : 3 * u);
  c.path(L.art.x, L.art.y, L.art.w, L.art.h, D.confettiD(L.art.w, L.art.h, c.r, 22, 2.2 * u, { x: x - L.art.x, y: y - L.art.y, w: s, h: s }), withAlpha(pal.accent2, 0.7), 'Confetti');
  motif(c, 'cake', x, y, s);
  tb(c, k, L.txt, { script: !!k.labels?.script, align: F.sq ? 'left' : 'center' });
}
