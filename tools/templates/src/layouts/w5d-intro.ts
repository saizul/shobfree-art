/**
 * W5-D video layouts (16:9): channel intros, outros / end screens, title cards, podcast clip.
 * Every layout animates its top-level objects and calls `done()` (50 % rule: entrances end and exits start by mid-page).
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  an, E, X, LP, ONE, done, scr, lab, on, T, col, cta, F, hface, mix, alpha, frame, grad, radial, dashRing, ringD, dots, sparkles, slashes,
  parts, initials, dk, lt, inkOn, videoCard, followPill, chevrons, wave, arcD, dotRing, mono, vc, pp, rrect, plusField, triField, waveTop, star,
} from './w5d-kit.ts';

/* ============================== INTROS ============================== */

/** Vertical colour shutters drop / rise in, a centre card pops with the channel name; exits fade at the end. */
export function d5IntroShutter(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const cols = [pal.accent, pal.bg2, pal.accent2, pal.deco, pal.accent, pal.bg2, pal.accent2, pal.deco, pal.accent];
  const n = cols.length;
  let x = 0;
  const ws = Array.from({ length: n }, (_, i) => 0.7 + ((i * 37) % 5) * 0.15);
  const sum = ws.reduce((a, b) => a + b, 0);
  cols.forEach((col0, i) => {
    const bw = (ws[i]! / sum) * W;
    an(c.rect(x, 0, bw + 1, H, col0, `Shutter ${i + 1}`), E(i % 2 ? 'rise' : 'drop', i * 70, 600), undefined, X('fade', 500, 0));
    x += bw;
  });
  const cw = W * 0.54, ch = H * 0.5, cx = (W - cw) / 2, cy = (H - ch) / 2;
  const card = c.rect(cx, cy, cw, ch, pal.surface, 'Card', { radius: 2 * u, shadow: { c: alpha('#000000', 0.3), x: 0, y: 1.2 * u, blur: 5 * u } });
  an(card, E('pop', 750, 600), undefined, X('fade', 450, 0));
  const ink = inkOn(c, pal.surface), acc = on(pal.accent, pal.surface, 3.2), mut = on(pal.muted, pal.surface);
  const res = col(c, cx + 6 * u, cw - 12 * u, cy + 6 * u, cy + ch - 6 * u, [
    { s: k.kicker, size: 3.2 * u, color: acc, role: 'label', name: 'Kicker', lines: 1, align: 'center' },
    { s: k.head, size: 11 * u, color: ink, face: hface(c, k), name: 'Headline', lines: 2, align: 'center', gap: 1.6 },
    { s: k.sub, size: 3.6 * u, color: mut, name: 'Subheading', lines: 2, align: 'center', gap: 1.8 },
  ], { align: 'center' });
  an(res.o.Kicker, E('fade', 1100), undefined, X('fade', 400, 0));
  an(res.o.Headline, E('rise', 1250, 700), undefined, X('fade', 400, 0));
  an(res.o.Subheading, E('fade', 1600), undefined, X('fade', 400, 0));
  if (k.brand) {
    const ep = lab(k, 'ep');
    const s = [k.brand, ep].filter(Boolean).join('  ·  ');
    const p = cta(c, s, W / 2, cy + ch + 3 * u, 2.4 * u, pal.ink, pal.bg, 'center');
    an(p, E('pop', 1800), undefined, X('fade', 400, 0));
  }
  done(c, 6500);
}

/** Kinetic stacked type: outline echo / solid / outline echo of the name, accent bar wipes behind; round host frame. */
export function d5IntroStack(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const { M } = scr(c, 7);
  c.bg(grad(120, pal.bg, pal.bg2));
  an(c.path(W * 0.5, 0, W * 0.5, H, dots(W * 0.5, H, 22, 12, 0.22 * u), alpha(pal.deco, 0.9), 'Dot field'), E('fade', 0, 900));
  const tw = W * 0.55;
  const face = hface(c, k);
  const name = k.head ?? '';
  const size = 13 * u;
  const mid = T(c, name, M, 0, tw, size, pal.onAccent, { name: 'Headline', face, lines: 1 });
  const hh = mid.h;
  const y1 = H * 0.5 - hh / 2 - 2 * u;
  mid.y = y1;
  const echoA = T(c, name, M, y1 - hh * 0.98, tw, mid.size / (face.scale ?? 1), pal.accent, { name: 'Echo top', face, lines: 1, extra: { hollow: true, stroke: { c: pal.accent, w: Math.max(2, 0.25 * u) } } });
  const echoB = T(c, name, M, y1 + hh * 0.98, tw, mid.size / (face.scale ?? 1), pal.accent, { name: 'Echo bottom', face, lines: 1, extra: { hollow: true, stroke: { c: pal.accent, w: Math.max(2, 0.25 * u) } } });
  c.overlapOk.add(echoA.id); c.overlapOk.add(echoB.id);
  const bar = c.rect(M - 2 * u, y1 + hh * 0.18, Math.min(tw, c.hug(T(c, name, 0, 0, tw, mid.size / (face.scale ?? 1), pal.ink, { name: 'measure', face, lines: 1 })).w) + 4 * u, hh * 0.7, pal.accent, 'Highlight bar');
  c.drop(c.objs.find((o) => o.name === 'measure')!);
  c.front(mid);
  an(bar, E('wipe', 600, 700));
  an(echoA, E('pan', 200, 700), undefined, X('fade', 500, 0));
  an(mid, E('pan', 350, 700));
  an(echoB, E('pan', 500, 700), undefined, X('fade', 500, 0));
  const sub = T(c, k.sub, M, Math.min(H - M - 12 * u, echoB.y + echoB.h + 4 * u), tw * 0.85, 3.2 * u, pal.muted, { name: 'Subheading', lines: 2 });
  an(sub, E('fade', 1300));
  if (k.handle) an(T(c, k.handle, M, H - M - 3 * u, tw, 2.5 * u, on(pal.accent, pal.bg, 3.2), { name: 'Handle', role: 'label', lines: 1 }), E('fade', 1500));
  const D = H * 0.52, fx = W * 0.62 + (W * 0.38 - M - D) / 2, fy = H / 2 - D / 2;
  const R2 = D + 8 * u;
  an(c.path(fx - 4 * u, fy - 4 * u, R2, R2, dashRing(R2, 0.5 * u, 48, 0.5), pal.accent, 'Spinning ring'), E('fade', 700), LP('spin', 24000));
  an(frame(c, fx, fy, D, D, 'circle', lab(k, 'photo', 'none'), { name: 'Host photo frame' }), E('pop', 800, 700));
  an(c.path(W - M - 10 * u, M, 10 * u, 10 * u, plusField(10 * u, 10 * u, r, 4, 2 * u), pal.accent2, 'Plus marks'), E('pop', 1100), LP('breathe', 3000));
  done(c, 6000);
}

/** Mosaic of tiles around a centre panel; tiles pop in four colour waves, then the channel name rises. */
export function d5IntroTiles(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const s = 9 * u, g = 1.2 * u, cols = Math.ceil(W / (s + g)), rowsN = Math.ceil(H / (s + g));
  const pw = W * 0.56, ph = H * 0.5, px = (W - pw) / 2, py = (H - ph) / 2;
  const layers = ['', '', '', ''];
  const ox = (W - (cols * (s + g) - g)) / 2, oy = (H - (rowsN * (s + g) - g)) / 2;
  for (let i = 0; i < cols; i++) for (let j = 0; j < rowsN; j++) {
    const x = ox + i * (s + g), y = oy + j * (s + g);
    if (x + s > px - g && x < px + pw + g && y + s > py - g && y < py + ph + g) continue;
    const L = (i * 7 + j * 3 + ((i * j) % 5)) % 4;
    const shape = (i + j) % 3 === 0 ? pp(rrect(x, y, s, s, s / 2)) : pp(rrect(x, y, s, s, s * 0.18));
    layers[L] += shape;
  }
  const lc = [pal.accent, pal.accent2, pal.bg2, pal.deco];
  layers.forEach((d, i) => { if (d) an(c.path(0, 0, W, H, d, lc[i]!, `Tiles ${i + 1}`), E(i % 2 ? 'pop' : 'fade', i * 180, 600)); });
  const panel = c.rect(px, py, pw, ph, pal.dark ? pal.surface : pal.ink, 'Centre panel', { radius: 2.4 * u });
  an(panel, E('pop', 800, 600));
  const pb = pal.dark ? pal.surface : pal.ink;
  const res = col(c, px + 6 * u, pw - 12 * u, py + 5 * u, py + ph - 5 * u, [
    { s: k.kicker, size: 3.2 * u, color: on(pal.accent, pb, 4.6), role: 'label', name: 'Kicker', lines: 1, align: 'center' },
    { s: k.head, size: 11 * u, color: on('#ffffff', pb), face: hface(c, k), name: 'Headline', lines: 2, align: 'center', gap: 1.4 },
    { s: k.sub, size: 3.6 * u, color: on(mix(pal.bg, '#ffffff', 0.4), pb), name: 'Subheading', lines: 2, align: 'center', gap: 1.6 },
  ], { align: 'center' });
  an(res.o.Kicker, E('typewriter', 1150, 700));
  an(res.o.Headline, E('rise', 1350));
  an(res.o.Subheading, E('fade', 1750));
  done(c, 6000);
}

/** Concentric rings pop outward around an icon disc (left), name and tagline wipe in on the right. */
export function d5IntroAperture(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const { M } = scr(c, 7);
  c.bg(radial(pal.bg2, pal.bg, 0.3, 0.5, 0.9));
  const cx = W * 0.3, cy = H / 2;
  const ringC = [pal.accent, pal.deco, pal.accent2, pal.deco, pal.accent];
  ringC.forEach((rc, i) => {
    const D = H * (0.26 + i * 0.145), t = (i === 2 ? 0.4 : 1.2) * u;
    const d = i === 3 ? dashRing(D, t, 60, 0.45) : ringD(D, t);
    an(c.path(cx - D / 2, cy - D / 2, D, D, d, rc, `Ring ${i + 1}`, { opacity: i > 2 ? 0.55 : 0.9 }), E('pop', i * 140, 600), i === 3 ? LP('spin', 30000) : undefined);
  });
  const Dd = H * 0.24;
  an(c.circle(cx, cy, Dd / 2, pal.accent, 'Icon disc'), E('pop', 700, 600), LP('pulse', 2400));
  an(c.icon(k.icon ?? 'lucide:play', cx - Dd * 0.27, cy - Dd * 0.27, Dd * 0.54, pal.onAccent, 'Icon'), E('pop', 850));
  const x0 = W * 0.57, w = W - M - x0;
  const res = col(c, x0, w, M, H - M, [
    { s: k.kicker, size: 3.2 * u, color: on(pal.accent, [pal.bg, pal.bg2], 4.6), role: 'label', name: 'Kicker', lines: 1 },
    { s: k.head, size: 12 * u, color: pal.ink, face: hface(c, k), name: 'Headline', lines: 3, gap: 1.4 },
    { s: k.sub, size: 3.6 * u, color: pal.muted, name: 'Subheading', lines: 3, gap: 2 },
    (kk: number) => (k.handle ? cta(c, k.handle, x0, 0, 2.6 * u * Math.max(kk, 0.85), pal.ink, pal.bg, 'left', { outline: false }) : []),
  ], { gap: 2.4 });
  an(res.o.Kicker, E('fade', 1000));
  an(res.o.Headline, E('wipe', 1150, 800));
  an(res.o.Subheading, E('fade', 1550));
  an(res.all.filter((o) => o.name?.startsWith('Call to action')), E('pop', 1800));
  done(c, 6000);
}

/** Diagonal colour panel pans in from the left with the name; a slanted photo frame comes from the right. */
export function d5IntroDiagonal(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const { M } = scr(c, 7);
  c.bg(pal.bg);
  const fx = W * 0.42;
  an(frame(c, fx, 0, W - fx, H, 'M0.18 0L1 0L1 1L0 1Z', lab(k, 'photo') || undefined, { name: 'Photo frame' }), E('pan-right', 100, 900));
  const panel = c.path(0, 0, W * 0.62, H, pp([[0, 0], [W * 0.62, 0], [W * 0.5, H], [0, H]]), pal.accent, 'Colour panel');
  an(panel, E('pan', 0, 800));
  an(c.path(W * 0.5, 0, W * 0.14, H, pp([[W * 0.12, 0], [W * 0.14, 0], [W * 0.02, H], [0, H]]), pal.accent2, 'Edge stripe'), E('pan', 250, 800));
  an(c.path(M, M, 16 * u, 16 * u, triField(16 * u, 16 * u, r, 6, 3 * u), alpha(pal.onAccent, 0.35), 'Triangles'), E('fade', 900), LP('breathe', 3200));
  const tw = W * 0.4;
  const res = col(c, M, tw, M + 6 * u, H - M - 12 * u, [
    { s: k.kicker, size: 3.2 * u, color: pal.onAccent, role: 'label', name: 'Kicker', lines: 1 },
    { s: k.head, size: 12 * u, color: pal.onAccent, face: hface(c, k), name: 'Headline', lines: 3, gap: 1.2 },
    { s: k.sub, size: 3.6 * u, color: pal.onAccent, name: 'Subheading', lines: 3, gap: 2 },
  ]);
  an(res.o.Kicker, E('fade', 800));
  an(res.o.Headline, E('rise', 950));
  an(res.o.Subheading, E('fade', 1300));
  const note = lab(k, 'note') || k.date;
  if (note) {
    const t = T(c, note, M, 0, tw, 2.5 * u, pal.bg, { name: 'Schedule note', role: 'label', lines: 1 });
    c.hug(t, 2);
    const bw = t.w + 4 * u, bh = t.h + 2 * u, by = H - M - bh;
    const bb = c.rect(M, by, bw, bh, pal.ink, 'Schedule bar', { radius: bh / 2 });
    c.front(t); t.x = M + 2 * u; t.y = by + 1 * u;
    an([bb, t], E('pop', 1600));
  }
  done(c, 6000);
}

/* ============================== OUTROS / END SCREENS ============================== */

/** End screen: heading, round avatar frame + follow pill, two "watch next" video cards. */
export function d5EndTwo(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const { M } = scr(c, 6);
  c.bg(grad(160, pal.bg, pal.bg2));
  an(c.path(0, H * 0.72, W, H * 0.28, waveTop(W, H * 0.28, 2.4 * u, 2, 0.6), alpha(pal.deco, 0.7), 'Wave'), E('rise', 0, 800));
  an(c.path(W - 18 * u, M * 0.6, 14 * u, 14 * u, sparkles(14 * u, 14 * u, r, 4, 2 * u, 4 * u), pal.accent2, 'Sparkles'), E('pop', 300), LP('breathe', 2800));
  const head = col(c, M, W * 0.7, M, M + 16 * u, [
    { s: k.kicker, size: 3.2 * u, color: on(pal.accent, [pal.bg, pal.bg2], 4.6), role: 'label', name: 'Kicker', lines: 1 },
    { s: k.head, size: 7 * u, color: pal.ink, face: hface(c, k), name: 'Headline', lines: 1, gap: 1 },
  ], { anchor: 'top' });
  an(head.o.Kicker, E('fade', 100));
  an(head.o.Headline, E('rise', 250));
  const gy = head.bottom + 7 * u;
  const colW = W * 0.22;
  const D = colW * 0.8, ax = M + (colW - D) / 2;
  an(c.path(ax - 1.4 * u, gy - 1.4 * u, D + 2.8 * u, D + 2.8 * u, ringD(D + 2.8 * u, 0.6 * u), pal.accent, 'Avatar ring'), E('pop', 500), LP('pulse', 2600));
  an(frame(c, ax, gy, D, D, 'circle', 'none', { name: 'Avatar frame' }), E('pop', 550));
  an(followPill(c, k.cta ?? 'Subscribe', M + colW / 2, gy + D + 4 * u, 2.6 * u, pal.accent, pal.onAccent, 'center'), E('pop', 900), LP('pulse', 1600));
  const cards = parts(lab(k, 'videos', 'Latest video|Watch next'));
  const cw = (W - 2 * M - colW - 8 * u) / 2;
  cards.slice(0, 2).forEach((s, i) => {
    const x = M + colW + 4 * u + i * (cw + 4 * u);
    an(videoCard(c, x, gy, cw, s, { ink: pal.ink, accent: pal.accent, onAccent: pal.onAccent, name: `Video ${i + 1}`, capSize: 2.8 * u }), E('rise', 650 + i * 200, 700));
  });
  if (k.brand) an(T(c, k.brand, M, H - M - 3 * u, W - 2 * M, 2.4 * u, pal.muted, { name: 'Brand', role: 'label', lines: 1, align: 'right' }), E('fade', 1300));
  done(c, 10000);
}

/** Thank-you outro: script "thank you", sub line, row of contact items with icons that hop in turn. */
export function d5EndThanks(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const { M } = scr(c, 7);
  c.bg(radial(pal.bg2, pal.bg, 0.5, 0.4, 0.8));
  an(c.path(0, 0, W, H * 0.7, sparkles(W, H * 0.7, r, 16, 1.2 * u, 3 * u), alpha(pal.accent2, 0.8), 'Sparkles'), E('fade', 0, 900), LP('breathe', 3600));
  const res = col(c, M, W - 2 * M, M, H * 0.66, [
    { s: k.head, size: 20 * u, color: on(pal.accent, [pal.bg, pal.bg2], 3.2), face: F.script(), name: 'Headline', lines: 1, align: 'center' },
    { s: k.sub, size: 4 * u, color: pal.ink, face: hface(c, k), name: 'Subheading', lines: 2, align: 'center', gap: 0 },
  ], { align: 'center' });
  an(res.o.Headline, E('wipe', 200, 1100));
  an(res.o.Subheading, E('rise', 900));
  const its = (k.items ?? []).slice(0, 4);
  const ics = k.icons ?? ['lucide:globe', 'lucide:mail', 'lucide:at-sign', 'lucide:mic'];
  const iw = (W - 2 * M) / Math.max(1, its.length);
  its.forEach((s, i) => {
    const x = M + i * iw, y = H * 0.74;
    const disc0 = c.circle(x + iw / 2, y, 4.6 * u, pal.accent, `Item ${i + 1} disc`);
    const ic = c.icon(ics[i] ?? 'lucide:link', x + iw / 2 - 2.6 * u, y - 2.6 * u, 5.2 * u, pal.onAccent, `Item ${i + 1} icon`);
    const t = T(c, s, x + u, y + 6 * u, iw - 2 * u, 3 * u, pal.ink, { name: `Item ${i + 1}`, lines: 1, align: 'center' });
    an([disc0, ic], E('pop', 1300 + i * 180), LP('hop', 2400 + i * 200));
    an(t, E('fade', 1400 + i * 180));
  });
  done(c, 8000);
}

/** "Up next" screen: kicker + title on the left with moving chevrons and a timer bar; big video card right. */
export function d5EndNext(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const { M } = scr(c, 7);
  c.bg(pal.bg);
  an(c.rect(W * 0.5, 0, W * 0.5, H, pal.bg2, 'Right panel'), E('pan-right', 0, 700));
  const tw = W * 0.38;
  const res = col(c, M, tw, M, H - M - 14 * u, [
    { s: k.kicker, size: 3.2 * u, color: on(pal.accent, pal.bg, 4.6), role: 'label', name: 'Kicker', lines: 1 },
    { s: k.head, size: 8 * u, color: pal.ink, face: hface(c, k), name: 'Headline', lines: 3, gap: 1.2 },
    { s: k.sub, size: 3 * u, color: pal.muted, name: 'Subheading', lines: 3, gap: 2 },
  ]);
  an(res.o.Kicker, E('typewriter', 200, 700));
  an(res.o.Headline, E('rise', 450));
  an(res.o.Subheading, E('fade', 800));
  an(c.path(M, H - M - 12 * u, 18 * u, 6 * u, chevrons(18 * u, 6 * u, 3), pal.accent, 'Chevrons'), E('pan', 1000), LP('hop', 1400));
  an(c.rect(M, H - M - 2 * u, tw, 1 * u, pal.deco, 'Timer track', { radius: 0.5 * u }), E('fade', 1000));
  an(c.rect(M, H - M - 2 * u, tw * 0.62, 1 * u, pal.accent, 'Timer bar', { radius: 0.5 * u }), E('wipe', 1100, 1400));
  const cw = W * 0.42, cx = W - M - cw, cy = H / 2 - (cw * 9 / 16) / 2 - 2 * u;
  an(c.rect(cx + 2 * u, cy + 2 * u, cw, cw * 9 / 16, alpha(pal.accent, 0.5), 'Card shadow', { radius: 1.6 * u }), E('fade', 600));
  an(videoCard(c, cx, cy, cw, lab(k, 'video', ''), { ink: on(pal.ink, pal.bg2), accent: pal.accent, onAccent: pal.onAccent, name: 'Next video', radius: 1.6 * u, capSize: 2.8 * u }), E('pop', 700, 700));
  done(c, 8000);
}

/** Playlist end screen: heading with arrow on the left, follow pill, 2 x 2 grid of video cards. */
export function d5EndGrid(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const { M } = scr(c, 6);
  c.bg(pal.dark ? grad(135, pal.bg, dk(pal.bg, 0.3)) : grad(135, pal.bg, pal.bg2));
  an(c.path(-H * 0.2, H * 0.55, H * 0.7, H * 0.7, ringD(H * 0.7, 6 * u), alpha(pal.accent2, 0.5), 'Corner ring'), E('fade', 0), LP('breathe', 4000));
  const tw = W * 0.3;
  const res = col(c, M, tw, M, H - M - 12 * u, [
    { s: k.kicker, size: 3.2 * u, color: on(pal.accent, [pal.bg, pal.bg2], 4.6), role: 'label', name: 'Kicker', lines: 1 },
    { s: k.head, size: 7.5 * u, color: pal.ink, face: hface(c, k), name: 'Headline', lines: 3, gap: 1 },
    { s: k.sub, size: 2.8 * u, color: pal.muted, name: 'Subheading', lines: 3, gap: 2 },
  ]);
  an(res.o.Kicker, E('fade', 100));
  an(res.o.Headline, E('rise', 250));
  an(res.o.Subheading, E('fade', 600));
  an(followPill(c, k.cta ?? 'Subscribe', M, H - M - 8 * u, 2.6 * u, pal.accent, pal.onAccent), E('pop', 1600), LP('pulse', 1800));
  const gx = M + tw + 6 * u, gw = W - M - gx, cw = (gw - 3 * u) / 2;
  const ch = cw * 9 / 16 + 5 * u;
  const gy = (H - (2 * ch + 2 * u)) / 2;
  const names = parts(lab(k, 'videos', 'Episode 1|Episode 2|Episode 3|Episode 4'));
  for (let i = 0; i < 4; i++) {
    const x = gx + (i % 2) * (cw + 3 * u), y = gy + Math.floor(i / 2) * (ch + 2 * u);
    an(videoCard(c, x, y, cw, names[i], { ink: pal.ink, accent: pal.accent, onAccent: pal.onAccent, name: `Video ${i + 1}`, capSize: 2.5 * u }), E('pop', 700 + i * 160));
  }
  done(c, 10000);
}

/** Centre avatar with a spinning dashed ring and follow pill, flanked by two labelled video cards. */
export function d5EndCircle(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const { M } = scr(c, 6);
  c.bg(pal.bg);
  an(c.path(0, 0, W, H, slashes(W, H, 30, 0.12), alpha(pal.deco, 0.6), 'Slashes'), E('fade', 0, 800));
  const head = T(c, k.head, M, M, W - 2 * M, 8.5 * u, pal.ink, { name: 'Headline', face: hface(c, k), lines: 1, align: 'center' });
  an(head, E('drop', 150));
  const D = H * 0.4, cx = W / 2, cy = H * 0.53;
  const R = D + 6 * u;
  an(c.path(cx - R / 2, cy - R / 2, R, R, dashRing(R, 0.7 * u, 40, 0.55), pal.accent, 'Dashed ring'), E('fade', 500), LP('spin', 16000));
  an(frame(c, cx - D / 2, cy - D / 2, D, D, 'circle', 'none', { name: 'Avatar frame' }), E('pop', 450, 650));
  an(followPill(c, k.cta ?? 'Subscribe', cx, cy + R / 2 + 3 * u, 2.6 * u, pal.accent, pal.onAccent, 'center'), E('pop', 1000), LP('pulse', 1600));
  const cw = W * 0.29;
  const names = parts(lab(k, 'videos', 'Latest upload|Most watched'));
  [0, 1].forEach((i) => {
    const x = i ? W - M - cw : M, y = cy - (cw * 9 / 16) / 2;
    const tag = T(c, lab(k, i ? 'tag2' : 'tag1', i ? 'Popular' : 'New'), x, y - 5 * u, cw, 2.4 * u, on(pal.accent, pal.bg, 5.5), { name: `Video ${i + 1} tag`, role: 'label', lines: 1, align: i ? 'right' : 'left' });
    an(tag, E('fade', 800 + i * 150));
    an(videoCard(c, x, y, cw, names[i], { ink: pal.ink, accent: pal.ink, onAccent: pal.bg, name: `Video ${i + 1}`, capSize: 2.6 * u }), E(i ? 'pan-right' : 'pan', 650 + i * 150, 800));
  });
  done(c, 10000);
}

/* ============================== TITLE CARDS ============================== */

/** Chapter title: giant outline numeral, thin rules wipe, title + sub (documentary / course style). */
export function d5TitleChapter(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const { M } = scr(c, 8);
  c.bg(pal.bg);
  const num = lab(k, 'num', '01');
  const nt = T(c, num, M, 0, W * 0.36, 40 * u, pal.accent, { name: 'Chapter number', face: hface(c, k), lines: 1, extra: { hollow: true, stroke: { c: pal.accent, w: Math.max(3, 0.35 * u) } } });
  vc(nt, H / 2);
  an(nt, E('fade', 0, 1000), LP('breathe', 4000));
  const x0 = W * 0.44, w = W - M - x0;
  an(c.line(x0, H * 0.28, w, pal.ink, Math.max(1.5, 0.15 * u), 'Top rule'), E('wipe', 300, 900));
  an(c.line(x0, H * 0.72, w, pal.ink, Math.max(1.5, 0.15 * u), 'Bottom rule'), E('wipe', 450, 900));
  const res = col(c, x0, w, H * 0.3, H * 0.7, [
    { s: k.kicker, size: 2.8 * u, color: on(pal.accent, pal.bg, 4.6), role: 'label', name: 'Kicker', lines: 1 },
    { s: k.head, size: 10 * u, color: pal.ink, face: hface(c, k), name: 'Headline', lines: 3, gap: 1.2 },
    { s: k.sub, size: 3 * u, color: pal.muted, name: 'Subheading', lines: 2, gap: 1.8 },
  ]);
  an(res.o.Kicker, E('typewriter', 800, 700));
  an(res.o.Headline, E('rise', 1000, 800));
  an(res.o.Subheading, E('fade', 1400));
  if (k.brand) an(T(c, k.brand, x0, H * 0.72 + 2.5 * u, w, 2.3 * u, pal.muted, { name: 'Brand', role: 'label', lines: 1, align: 'right' }), E('fade', 1700));
  done(c, 5000);
}

/** Quote title card: big quote marks, quote rises line block, author with a short bar. */
export function d5TitleQuote(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const { M } = scr(c, 9);
  c.bg(grad(90, pal.bg, pal.bg2));
  an(c.path(W - M - 30 * u, H - M - 30 * u, 30 * u, 30 * u, dots(30 * u, 30 * u, 8, 8, 0.35 * u), alpha(pal.accent2, 0.9), 'Dots'), E('fade', 0));
  const qs = 30 * u;
  const q = T(c, '“', M - 2 * u, M - 6 * u, qs * 1.2, qs * 1.6, pal.accent, { name: 'Quote mark', face: F.serif(), lines: 1 });
  c.overlapOk.add(q.id);
  an(q, E('drop', 100, 700));
  void r;
  const res = col(c, M + 14 * u, W * 0.64, M + 6 * u, H - M - 4 * u, [
    { s: k.quote ?? k.head, size: 9.5 * u, color: pal.ink, face: lab(k, 'qf') === 'sans' ? hface(c, k) : F.serifI(), name: 'Quote', lines: 4 },
    (kk: number) => [c.rect(M + 14 * u, 0, 8 * u, 0.7 * u * Math.max(kk, 0.8), pal.accent, 'Author bar')],
    { s: k.author, size: 3 * u, color: pal.muted, role: 'label', name: 'Author', lines: 1, gap: 1.6 },
  ], { gap: 3.2 });
  an(res.o.Quote, E('rise', 400, 900));
  an(res.o['Author bar'], E('wipe', 1200));
  an(res.o.Author, E('fade', 1350));
  done(c, 7000);
}

/* ============================== PODCAST CLIP ============================== */

/** Podcast clip: two round guest frames, breathing waveform between them, episode title and chip. */
export function d5Podcast(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const { M } = scr(c, 6);
  c.bg(pal.dark ? pal.bg : grad(180, pal.bg, pal.bg2));
  const D = H * 0.34, y = H * 0.16;
  [0, 1].forEach((i) => {
    const x = i ? W - M - D - 6 * u : M + 6 * u;
    an(c.path(x - 1.6 * u, y - 1.6 * u, D + 3.2 * u, D + 3.2 * u, ringD(D + 3.2 * u, 0.7 * u), i ? pal.accent2 : pal.accent, `Guest ${i + 1} ring`), E('pop', 200 + i * 150), LP('pulse', 2000 + i * 400));
    an(frame(c, x, y, D, D, 'circle', 'none', { name: `Guest ${i + 1} frame` }), E('pop', 250 + i * 150));
    const nm = parts(lab(k, 'guests', 'Host|Guest'))[i] ?? '';
    an(T(c, nm, x - 4 * u, y + D + 3 * u, D + 8 * u, 2.8 * u, pal.ink, { name: `Guest ${i + 1} name`, role: 'label', lines: 1, align: 'center' }), E('fade', 600 + i * 150));
  });
  const ww = W - 2 * (M + D + 16 * u), wh = D * 0.6;
  an(c.path(W / 2 - ww / 2, y + D / 2 - wh / 2, ww, wh, wave(ww, wh, 34, r), pal.accent, 'Waveform'), E('wipe', 700, 900), LP('breathe', 1600));
  const res = col(c, M, W - 2 * M, H * 0.66, H - M, [
    (kk: number) => cta(c, lab(k, 'ep', 'Episode 1'), W / 2, 0, 2.4 * u * Math.max(kk, 0.85), pal.ink, pal.bg, 'center', { name: 'Episode chip' }),
    { s: k.head, size: 6.5 * u, color: pal.ink, face: hface(c, k), name: 'Headline', lines: 2, align: 'center', gap: 2 },
    { s: k.brand, size: 2.6 * u, color: pal.muted, role: 'label', name: 'Show name', lines: 1, align: 'center', gap: 1.6 },
  ], { align: 'center' });
  an(res.all.filter((o) => o.name?.startsWith('Episode chip')), E('pop', 1000));
  an(res.o.Headline, E('rise', 1150));
  an(res.o['Show name'], E('fade', 1450));
  done(c, 9000);
}
