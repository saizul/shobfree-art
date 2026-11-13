/**
 * W5-F blog graphics (1200x628 feature images / blog banners). Ten compositions: photo split, photo overlay, listicle
 * number, how-to steps, pull quote, floating card, code window, case-study stat, podcast episode, photo mosaic.
 * Static by default (fin() strips motion when labels.still is set, which the pack does); animation-ready otherwise.
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { fin, photoIn, scrim, an, E, LP, T, col, F, hface, mix, alpha, on, pp, rrect, disc, lab, parts, frame, dots, slashes, sparkle, barsD, browserDots, starRow, blob, squiggle, gridD, type Box } from './w5f-kit.ts';
import { pill } from './common.ts';

const meta = (k: Copy) => [k.name, k.date, k.time].filter(Boolean).join('  ·  ');
function tag(c: Ctx, s: string | undefined, x: number, y: number, bg: string, fg: string, size?: number): Obj[] {
  if (!s) return [];
  const [r, t] = pill(c, s, { x, y, size: size ?? 2.8 * c.u, bg, color: fg, name: 'Category', radius: 0.8 * c.u, padX: 1.6 * c.u, padY: 0.8 * c.u });
  return [r, t];
}
/** Title block: category tag, title, dek, meta line — fitted in [y0, y1]. */
function block(c: Ctx, k: Copy, x: number, w: number, y0: number, y1: number, o: { ink: string; muted: string; accent: string; onAccent: string; head?: ReturnType<typeof hface>; size?: number; align?: 'left' | 'center'; anchor?: 'top' | 'middle' | 'bottom'; tagStyle?: 'pill' | 'text'; lines?: number }) {
  const u = c.u;
  const al = o.align ?? 'left';
  const items = [
    o.tagStyle === 'text'
      ? { s: k.kicker, size: 2.9 * u, color: o.accent, role: 'label' as const, name: 'Category', lines: 1 }
      : (kk: number) => { void kk; const t = tag(c, k.kicker, x, 0, o.accent, o.onAccent); if (al === 'center' && t.length) { const dx = x + (w - t[0]!.w) / 2 - t[0]!.x; for (const q of t) q.x += dx; } return t; },
    { s: k.head, size: o.size ?? 11 * u, color: o.ink, face: o.head ?? hface(c, k), name: 'Title', lines: o.lines ?? 3, mark: o.accent, gap: 2.2 },
    { s: k.sub, size: 3.4 * u, color: o.muted, name: 'Dek', lines: 2, gap: 1.8 },
    { s: meta(k), size: 2.6 * u, color: o.muted, role: 'label' as const, name: 'Byline', lines: 1, gap: 2.4 },
  ];
  return col(c, x, w, y0, y1, k.kicker ? items : items.slice(1), { align: al, anchor: o.anchor ?? 'middle' });
}
const brandLine = (c: Ctx, k: Copy, x: number, y: number, w: number, col_: string, align: 'left' | 'right' = 'left') => (k.brand || k.web ? T(c, k.web ?? k.brand, x, y, w, 2.5 * c.u, col_, { name: 'Site', role: 'label', align, lines: 1 }) : null);

/* 1 */
/** Photo on the right (slanted edge), title left in a big headline face, category pill, byline. */
export function f5BlogSplit(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.surface);
  const pw = W * 0.46;
  an(photoIn(c, { x: W - pw, y: 0, w: pw, h: H }, k, { shape: 'M0.12 0H1V1H0Z' }), E('fade', 0, 600));
  c.rect(W - pw - 1.2 * u, H * 0.18, 1.2 * u, H * 0.64, pal.accent, 'Accent bar');
  block(c, k, 7 * u, W - pw - 14 * u, 8 * u, H - 12 * u, { ink: on(pal.ink, pal.surface), muted: on(pal.muted, pal.surface), accent: pal.accent, onAccent: pal.onAccent });
  brandLine(c, k, 7 * u, H - 7 * u, W * 0.4, on(pal.muted, pal.surface));
  fin(c, k, 6000);
}

/* 2 */
/** Full-bleed photo, deep bottom scrim, white title, category tag top-left, site bottom-right. */
export function f5BlogOverlay(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const dark = pal.dark ? pal.bg : mix(pal.ink, '#000000', 0.3);
  c.bg(dark);
  photoIn(c, { x: 0, y: 0, w: W, h: H }, k);
  scrim(c, { x: 0, y: H * 0.2, w: W, h: H * 0.8 }, dark, 0, 0.96, 0);
  tag(c, k.kicker, 6 * u, 6 * u, on(pal.accent, dark, 3), on(pal.onAccent, on(pal.accent, dark, 3)));
  block(c, { ...k, kicker: undefined }, 6 * u, W * 0.78, H * 0.42, H - 10 * u, { ink: '#ffffff', muted: mix('#ffffff', dark, 0.2), accent: on(pal.accent, dark, 4.6), onAccent: pal.onAccent, anchor: 'bottom' });
  brandLine(c, k, W * 0.6, H - 6 * u, W * 0.4 - 6 * u, mix('#ffffff', dark, 0.2), 'right');
  fin(c, k, 6000);
}

/* 3 */
/** Listicle: giant outlined number (labels.n), title, icon chips (k.icons) along the bottom. */
export function f5BlogList(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg({ t: 'linear', angle: 120, stops: [{ o: 0, c: pal.bg }, { o: 1, c: pal.bg2 }] });
  const n = lab(k, 'n') || '7';
  const nw = W * 0.36;
  c.ellipse(nw * 0.5 - H * 0.42, H * 0.08, H * 0.84, H * 0.84, alpha(pal.accent2, 0.35), 'Number disc');
  const nt = T(c, n, 2 * u, 0, nw, H * 0.72, pal.accent, { name: 'Number', face: F.black(), align: 'center', lines: 1 });
  nt.y = (H - nt.h) / 2 - 2 * u;
  block(c, k, nw + 4 * u, W - nw - 11 * u, 7 * u, H - 20 * u, { ink: on(pal.ink, pal.bg), muted: on(pal.muted, pal.bg), accent: on(pal.accent, pal.bg, 4.6), onAccent: pal.onAccent, tagStyle: 'text' });
  const icons = k.icons ?? [];
  const s = 6.4 * u;
  icons.slice(0, 5).forEach((ic, i) => {
    const x = nw + 4 * u + i * (s + 2.4 * u), y = H - 7 * u - s;
    c.rect(x, y, s, s, pal.surface, `Icon tile ${i + 1}`, { radius: 1.6 * u, shadow: { c: alpha('#000000', 0.12), x: 0, y: 0.4 * u, blur: 1.4 * u } });
    c.icon(ic, x + s * 0.22, y + s * 0.22, s * 0.56, pal.accent, `Icon ${i + 1}`);
  });
  brandLine(c, k, W * 0.6, H - 5.4 * u, W * 0.4 - 6 * u, on(pal.muted, pal.bg2), 'right');
  fin(c, k, 6000);
}

/* 4 */
/** How-to: three numbered steps on a dashed path (labels.steps "a|b|c") on the right, title left. */
export function f5BlogHowTo(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const ax = W * 0.56;
  c.rect(ax, 0, W - ax, H, pal.deco, 'Steps panel');
  c.path(ax, 0, W - ax, H, dots(W - ax, H, 18, 10, 0.25 * u), alpha(pal.ink, 0.12), 'Dot grid');
  const steps = parts(lab(k, 'steps') || 'Plan|Build|Share');
  const D = 12 * u;
  const pts: [number, number][] = [[ax + 9 * u, H * 0.2], [ax + (W - ax) * 0.5 - D / 2, H * 0.44], [W - 9 * u - D, H * 0.68]];
  // dashed connectors
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, y0] = pts[i]!, [x1, y1] = pts[i + 1]!;
    const n = 9; let d = '';
    for (let j = 0; j < n; j++) { const t0 = j / n, t1 = (j + 0.5) / n; const X = (t: number) => x0 + D / 2 + (x1 - x0) * t, Y = (t: number) => y0 + D / 2 + (y1 - y0) * t; const w2 = 0.35 * u; d += pp([[X(t0) - w2, Y(t0) - w2], [X(t1) + w2, Y(t1) - w2], [X(t1) + w2, Y(t1) + w2], [X(t0) - w2, Y(t0) + w2]]); }
    c.path(0, 0, W, H, d, alpha(pal.accent, 0.7), `Connector ${i + 1}`);
  }
  steps.slice(0, 3).forEach((s, i) => {
    const [x, y] = pts[i]!;
    c.ellipse(x, y, D, D, i === 2 ? pal.accent : pal.surface, `Step ${i + 1} disc`, { stroke: { c: pal.accent, w: 0.5 * u }, shadow: { c: alpha('#000000', 0.12), x: 0, y: 0.5 * u, blur: 1.4 * u } });
    const nt = T(c, String(i + 1), x, 0, D, 5 * u, i === 2 ? pal.onAccent : on(pal.accent, pal.surface, 3), { name: `Step ${i + 1} number`, face: F.black(), align: 'center', lines: 1 });
    nt.y = y + (D - nt.h) / 2;
    const lt = T(c, s, x - 6 * u, y + D + 1.4 * u, D + 12 * u, 3 * u, on(pal.ink, pal.deco), { name: `Step ${i + 1} label`, role: 'label', align: 'center', lines: 1 });
    void lt;
  });
  block(c, k, 7 * u, ax - 14 * u, 8 * u, H - 12 * u, { ink: on(pal.ink, pal.bg), muted: on(pal.muted, pal.bg), accent: pal.accent, onAccent: pal.onAccent });
  brandLine(c, k, 7 * u, H - 7 * u, ax - 14 * u, on(pal.muted, pal.bg));
  fin(c, k, 6000);
}

/* 5 */
/** Opinion / pull quote: oversized quote marks, quote as the headline, author line, thin inset frame. */
export function f5BlogQuote(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  c.rect(3 * u, 3 * u, W - 6 * u, H - 6 * u, { t: 'none' } as never, 'Inset frame', { stroke: { c: alpha(pal.accent, 0.6), w: 0.3 * u } });
  const qm = T(c, '“', 8 * u, 4 * u, 30 * u, 44 * u, alpha(pal.accent, 0.9), { name: 'Quote mark', face: F.serif(), lines: 1 });
  c.overlapOk.add(qm.id);
  const items = [
    { s: k.kicker, size: 2.9 * u, color: on(pal.accent, pal.bg, 4.6), role: 'label' as const, name: 'Category', lines: 1 },
    { s: k.quote ?? k.head, size: 12.5 * u, color: on(pal.ink, pal.bg), face: hface(c, k, F.serifI()), name: 'Quote', lines: 4, gap: 2 },
    { s: k.author ? `— ${k.author}` : undefined, size: 3.2 * u, color: on(pal.muted, pal.bg), name: 'Author', lines: 1, gap: 2.4 },
  ];
  col(c, 22 * u, W - 34 * u, 12 * u, H - 14 * u, items, { anchor: 'middle' });
  c.line(22 * u, H - 9 * u, 12 * u, pal.accent, 0.4 * u, 'Rule');
  brandLine(c, k, W * 0.5, H - 10.2 * u, W * 0.5 - 10 * u, on(pal.muted, pal.bg), 'right');
  fin(c, k, 6000);
}

/* 6 */
/** Floating card: patterned background, centred white card with title, photo strip on the card top. */
export function f5BlogCard(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.accent);
  c.path(0, 0, W, H, slashes(W, H, 40, 0.18), alpha(pal.onAccent, 0.1), 'Stripes');
  const cw = W * 0.64, ch = H * 0.8, cx = (W - cw) / 2, cy = (H - ch) / 2;
  c.rect(cx, cy, cw, ch, '#ffffff', 'Card', { radius: 2 * u, shadow: { c: alpha('#000000', 0.25), x: 0, y: 1.2 * u, blur: 4 * u } });
  const ph = ch * 0.32;
  photoIn(c, { x: cx, y: cy, w: cw, h: ph }, k, { name: 'Card photo' });
  block(c, k, cx + 6 * u, cw - 12 * u, cy + ph + 3 * u, cy + ch - 4 * u, { ink: '#141414', muted: '#4b4b4b', accent: on(pal.accent, '#ffffff', 4.6), onAccent: on('#ffffff', on(pal.accent, '#ffffff', 4.6)), align: 'center', size: 9 * u, lines: 2 });
  fin(c, k, 6000);
}

/* 7 */
/** Tech / dev post: code window with syntax-coloured bars on the right, title left on a dark background. */
export function f5BlogCode(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = pal.dark ? pal.bg : '#0f172a';
  c.bg(bg);
  c.path(0, 0, W, H, gridD(W, H, 24, 12, 1), alpha('#ffffff', 0.04), 'Grid');
  const wx = W * 0.56, wy = 9 * u, ww = W - wx - 6 * u, wh = H - 18 * u;
  c.rect(wx, wy, ww, wh, mix(bg, '#ffffff', 0.07), 'Code window', { radius: 1.6 * u, shadow: { c: alpha('#000000', 0.4), x: 0, y: 1 * u, blur: 3 * u } });
  c.path(wx + 2 * u, wy + 1.6 * u, 10 * u, 3 * u, browserDots(3 * u), alpha('#ffffff', 0.4), 'Window dots');
  const cols = [pal.accent, pal.accent2, '#a3e635', '#fbbf24', alpha('#ffffff', 0.5)];
  let y = wy + 7 * u;
  let d: string[] = cols.map(() => '');
  for (let i = 0; i < 11 && y < wy + wh - 4 * u; i++) {
    let x = wx + 4 * u + (i % 4 === 0 ? 0 : i % 3 === 0 ? 6 * u : 3 * u);
    const segs = 1 + Math.floor(c.r() * 3);
    for (let s = 0; s < segs; s++) { const w = (4 + c.r() * 14) * u; if (x + w > wx + ww - 3 * u) break; const ci = Math.floor(c.r() * cols.length); d[ci] += pp(rrect(x, y, w, 1.6 * u, 0.8 * u)); x += w + 1.6 * u; }
    y += 3.4 * u;
  }
  d.forEach((p, i) => { if (p) c.path(0, 0, W, H, p, cols[i]!, `Code ${i + 1}`); });
  block(c, k, 7 * u, wx - 14 * u, 8 * u, H - 12 * u, { ink: '#ffffff', muted: mix('#ffffff', bg, 0.25), accent: on(pal.accent, bg, 4.6), onAccent: on(bg, on(pal.accent, bg, 4.6)), head: hface(c, k, F.sora()) });
  brandLine(c, k, 7 * u, H - 7 * u, wx - 14 * u, mix('#ffffff', bg, 0.3));
  d = [];
  fin(c, k, 6000);
}

/* 8 */
/** Case study: big stat (labels.stat + labels.statLabel) with a bar chart on a colour panel, title left. */
export function f5BlogStat(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.surface);
  const px = W * 0.58;
  c.rect(px, 0, W - px, H, pal.accent, 'Stat panel');
  const ink = pal.onAccent;
  c.path(px + 6 * u, H * 0.55, W - px - 12 * u, H * 0.32, barsD(W - px - 12 * u, H * 0.32, [0.25, 0.32, 0.3, 0.45, 0.6, 0.78, 1], 0.45), alpha(ink, 0.3), 'Bars');
  const st = T(c, lab(k, 'stat') || '3x', px + 6 * u, 9 * u, W - px - 12 * u, 22 * u, ink, { name: 'Stat', face: F.black(), lines: 1 });
  T(c, lab(k, 'statLabel'), px + 6 * u, st.y + st.h + 1 * u, W - px - 12 * u, 3 * u, ink, { name: 'Stat label', role: 'label', lines: 2 });
  block(c, k, 7 * u, px - 14 * u, 8 * u, H - 12 * u, { ink: on(pal.ink, pal.surface), muted: on(pal.muted, pal.surface), accent: pal.accent, onAccent: pal.onAccent, tagStyle: 'text' });
  brandLine(c, k, 7 * u, H - 7 * u, px - 14 * u, on(pal.muted, pal.surface));
  fin(c, k, 6000);
}

/* 9 */
/** Podcast episode: episode badge (labels.ep), guest drop-in circle frame, waveform, title. */
export function f5BlogPodcast(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg({ t: 'radial', cx: 0.8, cy: 0.4, r: 0.9, stops: [{ o: 0, c: pal.bg2 }, { o: 1, c: pal.bg }] });
  const D = H * 0.56, gx = W - D - 10 * u, gy = (H - D) / 2 - 2 * u;
  c.ellipse(gx - 2 * u, gy - 2 * u, D + 4 * u, D + 4 * u, pal.accent, 'Guest ring');
  frame(c, gx, gy, D, D, 'circle', lab(k, 'photo') || 'none', { name: 'Guest photo frame' });
  const eb = 13 * u;
  c.ellipse(gx - eb * 0.2, gy + D - eb * 0.9, eb, eb, pal.accent2, 'Episode badge');
  const ep = T(c, lab(k, 'ep') || 'EP 12', gx - eb * 0.2, 0, eb, 2.6 * u, on(pal.onAccent2 ?? pal.ink, pal.accent2), { name: 'Episode', role: 'label', align: 'center', lines: 1 });
  ep.y = gy + D - eb * 0.9 + (eb - ep.h) / 2;
  // waveform
  const n = 46, ww = W * 0.5, wh = 8 * u, wx = 7 * u, wy = H - 7 * u - wh;
  let d = '';
  for (let i = 0; i < n; i++) { const hgt = wh * (0.2 + 0.8 * Math.abs(Math.sin(i * 0.7) * Math.cos(i * 0.23))); const bw = ww / n * 0.55; d += pp(rrect(wx + i * (ww / n), wy + (wh - hgt) / 2, bw, hgt, bw / 2)); }
  c.path(0, 0, W, H, d, on(pal.accent, pal.bg, 3), 'Waveform');
  block(c, k, 7 * u, W - D - 26 * u, 7 * u, wy - 4 * u, { ink: on(pal.ink, [pal.bg, pal.bg2]), muted: on(pal.muted, [pal.bg, pal.bg2]), accent: on(pal.accent, [pal.bg, pal.bg2], 4.6), onAccent: pal.onAccent, tagStyle: 'text' });
  fin(c, k, 6000);
}

/* 10 */
/** Photo mosaic: one tall + two small photos (left), title on a soft panel (right). */
export function f5BlogMosaic(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const g = 1.2 * u, mw = W * 0.5;
  const big: Box = { x: 0, y: 0, w: mw * 0.6 - g / 2, h: H };
  photoIn(c, big, k, { name: 'Photo 1', hint: lab(k, 'photo') || undefined });
  photoIn(c, { x: mw * 0.6 + g / 2, y: 0, w: mw * 0.4 - g / 2, h: H / 2 - g / 2 }, k, { name: 'Photo 2', hint: lab(k, 'photo2') || lab(k, 'photo') || undefined });
  photoIn(c, { x: mw * 0.6 + g / 2, y: H / 2 + g / 2, w: mw * 0.4 - g / 2, h: H / 2 - g / 2 }, k, { name: 'Photo 3', hint: lab(k, 'photo3') || lab(k, 'photo') || undefined });
  c.path(mw + 4 * u, 5 * u, 16 * u, 4 * u, squiggle(16 * u, 4 * u, 0.7 * u, 3), pal.accent, 'Squiggle');
  block(c, k, mw + 6 * u, W - mw - 12 * u, 12 * u, H - 12 * u, { ink: on(pal.ink, pal.bg), muted: on(pal.muted, pal.bg), accent: on(pal.accent, pal.bg, 4.6), onAccent: pal.onAccent });
  brandLine(c, k, mw + 6 * u, H - 7 * u, W - mw - 12 * u, on(pal.muted, pal.bg));
  fin(c, k, 6000);
}

void disc; void sparkle; void starRow; void blob; void LP;
