/**
 * W6-L video invitations (9:16 video-vertical and 4:5): arch window (2 pages, iris), wax-seal card, theatre marquee,
 * watercolour botanical, cinematic title cards (3 pages, dip to black), corporate agenda (2 pages, slide up),
 * launch summit grid, kinetic word pages (push up), glass party card, postage stamp + postmark.
 * Original compositions; motion moods from labels.mv (WP25 presets + transitions).
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Obj } from '@art/schema';
import {
  sty6, geo, by, mo, EN, EX, LP, fin6, tm, blk, ak6, rdx, grain, mesh, pic, spark, sprig, hair, vhair, btn, lockup, withAlpha, mix, NONE, grad, parts, tt, on,
  zf, archM, archBand, waxD, bulbsRect, beadsD, ringD6, stampD, cornersD, petalD, raysD, toward, centerSince, circ, rr, n1, type S6,
} from './w6l-kit.ts';

/** Shared detail stack: date (big), time + place, note, RSVP button. Returns bottom y. */
function details(c: Ctx, s: S6, k: Copy, x: number, w: number, y: number, o: { align?: 'left' | 'center'; bg?: string; delay?: number; ink?: string; mu?: string; size?: number } = {}) {
  const { t } = s, u = c.u, d = o.delay ?? 1200, al = o.align ?? 'center', Z = zf(c);
  const bg = o.bg ?? t.bg, ink = o.ink ?? rdx(bg, t.ink), mu = o.mu ?? rdx(bg, t.muted);
  let yy = y;
  const dt = tm(c, k.date, { x, y: yy, w, size: Z * (o.size ?? 4.4), face: s.y.h, color: ink, name: 'Date', align: al, lines: 2 }, s.m.t(d));
  if (dt) yy = dt.y + dt.h + 1.4 * u;
  const tp = tm(c, [k.time, k.place].filter(Boolean).join('  ·  '), { x, y: yy, w, size: Z * 3, face: s.y.b, color: mu, name: 'Time and place', align: al, lines: 2 }, s.m.t(d + 200));
  if (tp) yy = tp.y + tp.h + 1.2 * u;
  const nt = tm(c, k.note, { x, y: yy, w, size: Z * 2.5, face: s.y.l, color: mu, name: 'Note', align: al, lines: 2 }, s.m.t(d + 350));
  if (nt) yy = nt.y + nt.h + 3 * u;
  if (k.cta) { btn(c, s, k.cta, al === 'center' ? x + w / 2 : x, yy, { anchor: al === 'center' ? 'center' : 'left', delay: d + 600, bg: toward(t.accent, bg, 3) }); yy += 8 * u; }
  return yy;
}

/** Arch window: page 1 arch photo + script names; page 2 (iris) details framed by an outline arch. */
export function i6Arch(c: Ctx, k: Copy) {
  const s = sty6(c, k, 'luxe'), { t } = s, { W, H, u } = c, g = geo(c, 9);
  const Z = zf(c);
  c.bg(t.bg);
  mo(grain(c, t.ink, 900, 0.05), EN('fade', 0, 400));
  tm(c, k.kicker, { x: g.M, y: g.top + 2 * u, w: g.w, size: Z * 2.4, face: s.y.l, color: ak6(s), name: 'Kicker', align: 'center', lines: 2 }, s.m.t(100));
  const aw = W * by(g, 0.6, 0.62, 0.7), ah = H * by(g, 0.5, 0.44, 0.48), ax = (W - aw) / 2, ay = g.top + 9 * u;
  mo(c.path(ax - 2 * u, ay - 2 * u, aw + 4 * u, ah + 4 * u, archBand(aw + 4 * u, ah + 4 * u, Math.max(2, 0.22 * u)), t.accent, 'Arch outline'), EN('iris', 300, 1000));
  mo(pic(c, k, 0, ax, ay, aw, ah, { mask: archM(aw, ah), name: 'Arch photo' }), EN('blur-in', 100, 1100));
  const ny = ay + ah + 5 * u;
  const n1t = tm(c, k.head, { x: g.M, y: ny, w: g.w, size: Z * by(g, 9, 10, 11), face: s.y.s, color: t.ink, name: 'Names', align: 'center', lines: 2 }, s.m.h(900), s.m.em);
  tm(c, k.sub, { x: g.M + 4 * u, y: (n1t ? n1t.y + n1t.h : ny) + 2 * u, w: g.w - 8 * u, size: Z * 2.8, face: s.y.b, color: t.muted, name: 'Invite line', align: 'center', lines: 3 }, s.m.t(1400));
  c.newPage('Details', t.bg2);
  mo(grain(c, t.ink, 900, 0.05), EN('fade', 0, 300));
  const fw = g.w, fh = (g.bot - g.top) * 0.86, fx = g.M, fy = g.top + (g.bot - g.top - fh) / 2;
  mo(c.path(fx, fy, fw, fh, archBand(fw, fh, Math.max(2, 0.22 * u)), t.accent, 'Detail arch'), EN('mask-up', 200, 900));
  const S = 6 * u;
  mo(c.path(W / 2 - S / 2, fy + fw * 0.18, S, S, `M${S / 2} 0L${S} ${S / 2}L${S / 2} ${S}L0 ${S / 2}Z`, t.accent, 'Diamond'), EN('scale-down', 400, 600), LP('shimmer', 2600));
  const mark = c.objs.length;
  const ll = tm(c, k.head2 ?? 'Together with their families', { x: fx + 8 * u, y: 0, w: fw - 16 * u, size: Z * 2.4, face: s.y.l, color: ak6(s, t.bg2), name: 'Lead line', align: 'center', lines: 2 }, s.m.t(500));
  const ttl = tm(c, k.head, { x: fx + 6 * u, y: (ll ? ll.y + ll.h : 0) + 2 * u, w: fw - 12 * u, size: Z * by(g, 7, 8, 9), face: s.y.h, color: rdx(t.bg2, t.ink), name: 'Names again', align: 'center', lines: 3 }, s.m.h(700));
  details(c, s, k, fx + 8 * u, fw - 16 * u, (ttl ? ttl.y + ttl.h : 10 * u) + 5 * u, { bg: t.bg2, delay: 1100 });
  centerSince(c, mark, fy + fw * 0.3, fy + fh - 6 * u);
  fin6(c, [7500, 8500], { type: 'iris', ms: 900 });
}

/** Wax seal: linen card with deckle shadow, seal drops and bounces, initials, names, details below a rule. */
export function i6Seal(c: Ctx, k: Copy) {
  const s = sty6(c, k, 'party'), { t } = s, { W, H, u } = c, g = geo(c, 8);
  const Z = zf(c);
  c.bg(t.bg2);
  mo(grain(c, t.ink, 1200, 0.06), EN('fade', 0, 300));
  const cw = g.w, chh = (g.bot - g.top) * by(g, 0.9, 0.94, 1.04), cx = g.M, cy = g.top + (g.bot - g.top - chh) / 2;
  mo(c.rect(cx, cy, cw, chh, t.surface, 'Card', { shadow: { c: withAlpha('#000000', 0.18), x: 0, y: 1.4 * u, blur: 5 * u } }), EN('rise', 0, 800));
  mo(c.rect(cx + 3 * u, cy + 3 * u, cw - 6 * u, chh - 6 * u, NONE, 'Card border', { stroke: { c: withAlpha(t.accent, 0.6), w: Math.max(2, 0.18 * u) } }), EN('fade', 400, 600));
  const D = by(g, 22, 22, 26) * u, sx = W / 2 - D / 2, sy = cy + by(g, 7, 8, 10) * u;
  const wax = mix(t.accent, '#5a0f12', 0.25);
  mo([c.path(sx, sy, D, D, waxD(D, c.r), { t: 'radial', cx: 0.4, cy: 0.35, r: 0.7, stops: [{ o: 0, c: mix(wax, '#ffffff', 0.25) }, { o: 1, c: mix(wax, '#000000', 0.25) }] }, 'Wax seal', { shadow: { c: withAlpha('#000000', 0.3), x: 0, y: 0.8 * u, blur: 2 * u } }), c.path(sx + D * 0.14, sy + D * 0.14, D * 0.72, D * 0.72, ringD6(D * 0.72, 0.4 * u), withAlpha(mix(wax, '#000000', 0.35), 0.7), 'Seal ring')], EN('drop-bounce', 300, 1100));
  const ini = (k.labels?.ini ?? (k.head ?? 'A').replace(/[^A-Z&]/g, '').slice(0, 3)) || 'A';
  tm(c, ini, { x: sx, y: sy + D * 0.3, w: D, size: Z * 6, face: s.y.h, color: on(wax, '#f6e7d0'), name: 'Seal initials', align: 'center', lines: 1 }, EN('drop-bounce', 300, 1100));
  const mark = c.objs.length;
  const kk = tm(c, k.kicker, { x: cx + 7 * u, y: 0, w: cw - 14 * u, size: Z * 2.4, face: s.y.l, color: ak6(s, t.surface), name: 'Kicker', align: 'center', lines: 2 }, s.m.t(900));
  const nm = tm(c, k.head, { x: cx + 6 * u, y: (kk ? kk.y + kk.h : 0) + 2 * u, w: cw - 12 * u, size: Z * by(g, 8, 8.6, 9), face: s.y.s, color: rdx(t.surface, t.ink), name: 'Names', align: 'center', lines: 2, maxH: (g.bot - g.top) * 0.18 }, s.m.h(1100), s.m.em);
  const ry = (nm ? nm.y + nm.h : 15 * u) + 3 * u;
  mo(hair(c, W / 2 - 10 * u, ry, 20 * u, t.accent, 'Rule'), EN('wipe', 1400, 500));
  const sb = tm(c, k.sub, { x: cx + 8 * u, y: ry + 3 * u, w: cw - 16 * u, size: Z * 2.6, face: s.y.b, color: rdx(t.surface, t.muted), name: 'Invite line', align: 'center', lines: 3 }, s.m.t(1500));
  details(c, s, k, cx + 8 * u, cw - 16 * u, (sb ? sb.y + sb.h : ry) + 4 * u, { bg: t.surface, delay: 1700, size: 3.2 });
  centerSince(c, mark, sy + D + 3 * u, cy + chh - 6 * u);
  fin6(c, 9000);
}

/** Theatre marquee: sign panel ringed with bulbs (neon flicker), title in the panel, star bursts, details below. */
export function i6Marquee(c: Ctx, k: Copy) {
  const s = sty6(c, k, 'party'), { t } = s, { W, H, u } = c, g = geo(c, 7);
  const Z = zf(c);
  c.bg(grad(t.bg2, t.bg, 180));
  mo(c.path(-W / 2, -W * 0.75, W * 2, W * 2, raysD(W * 2, 28, 0.35, 0.02), withAlpha(t.accent, 0.08), 'Rays'), EN('fade', 0, 800), LP('spin', 40000));
  tm(c, k.kicker, { x: g.M, y: g.top + 1 * u, w: g.w, size: Z * 2.6, face: s.y.l, color: ak6(s, t.bg2), name: 'Kicker', align: 'center', lines: 2 }, s.m.t(100));
  const pw = g.w, ph = H * by(g, 0.3, 0.32, 0.26), px = g.M, py = g.top + 8 * u;
  mo(c.rect(px, py, pw, ph, t.accent, 'Marquee frame', { radius: 2 * u, shadow: { c: withAlpha('#000000', 0.35), x: 0, y: 1.2 * u, blur: 4 * u } }), EN('zoom-out', 200, 700));
  const pad = 4 * u, ip = mix(t.bg, '#000000', 0.25);
  mo(c.rect(px + pad, py + pad, pw - 2 * pad, ph - 2 * pad, ip, 'Marquee panel', { radius: 1 * u }), EN('fade', 400, 500));
  mo(c.path(px + 0.9 * u, py + 0.9 * u, pw - 1.8 * u, ph - 1.8 * u, bulbsRect(pw - 1.8 * u, ph - 1.8 * u, 4.6 * u, 1.1 * u), '#fff6d6', 'Bulbs', { shadow: { c: withAlpha('#ffd56a', 0.9), x: 0, y: 0, blur: 1.6 * u } }), EN('neon', 500, 900), LP('neon', 1600));
  const hd = tt(c, k.head, { x: px + pad + 3 * u, y: py + pad + 2 * u, w: pw - 2 * pad - 6 * u, size: Z * by(g, 9, 10, 11), face: s.y.h, color: '#fff6d6', name: 'Headline', align: 'center', lines: 3, maxH: ph - 2 * pad - 4 * u });
  if (hd) { hd.y = Math.round((py + (ph - hd.h) / 2) * 100) / 100; mo(hd, s.m.h(800), s.m.em); }
  const S = 7 * u;
  [[px - S * 0.4, py - S * 0.5], [px + pw - S * 0.6, py + ph - S * 0.5]].forEach(([x, y], i) => mo(c.path(x!, y!, S, S, spark(S), '#ffd56a', `Sparkle ${i + 1}`), EN('spin-in', 1000 + i * 200, 700), LP('float', 2600 + i * 500)));
  const mark = c.objs.length;
  const sbm = tm(c, k.sub, { x: g.M + 4 * u, y: 0, w: g.w - 8 * u, size: Z * 3, face: s.y.b, color: rdx(t.bg, t.ink), name: 'Invite line', align: 'center', lines: 3 }, s.m.t(1300));
  details(c, s, k, g.M + 4 * u, g.w - 8 * u, (sbm ? sbm.y + sbm.h : 0) + 4 * u, { bg: t.bg, delay: 1500, size: Z * 4.2 });
  centerSince(c, mark, py + ph + 4 * u, g.bot);
  fin6(c, 8500);
}

/** Watercolour botanical: soft overlapping colour washes, leaf sprigs in two corners, script head, details. */
export function i6Botanic(c: Ctx, k: Copy) {
  const s = sty6(c, k, 'dreamy'), { t } = s, { W, H, u } = c, g = geo(c, 10);
  const Z = zf(c);
  c.bg(t.bg);
  const wash = (x: number, y: number, w: number, h: number, col: string, i: number) => mo(c.ellipse(x, y, w, h, { t: 'radial', cx: 0.5, cy: 0.5, r: 0.5, stops: [{ o: 0, c: withAlpha(col, 0.55) }, { o: 0.7, c: withAlpha(col, 0.25) }, { o: 1, c: withAlpha(col, 0) }] }, `Wash ${i}`), EN('blur-in', i * 150, 1100), LP('breathe', 3600 + i * 400));
  wash(-W * 0.25, -H * 0.06, W * 0.8, W * 0.7, t.accent2, 1); wash(W * 0.35, -H * 0.02, W * 0.8, W * 0.6, t.accent, 2);
  wash(W * 0.45, H - W * 0.55, W * 0.8, W * 0.7, t.accent2, 3); wash(-W * 0.3, H - W * 0.45, W * 0.75, W * 0.6, t.accent, 4);
  const sw = 16 * u, sh = 30 * u, lc = toward(mix(t.accent, t.ink, 0.35), t.bg, 3);
  mo(c.path(g.M - 6 * u, g.top - 2 * u, sw, sh, sprig(sw, sh, 7), lc, 'Sprig left', { rot: -28 }), EN('float-in', 600, 1100), LP('float', 3400));
  mo(c.path(W - g.M - sw + 6 * u, g.bot - sh + 4 * u, sw, sh, sprig(sw, sh, 7), lc, 'Sprig right', { rot: 152 }), EN('float-in', 800, 1100), LP('float', 3800));
  const P = 7 * u;
  const pts: [number, number][] = [[0.7, 0.05], [0.86, 0.1], [0.62, 0.15], [0.12, 0.72], [0.24, 0.84], [0.9, 0.62]];
  pts.forEach(([px, py], i) => mo(c.path(W * px, H * py, P * 0.5, P, petalD(P * 0.5, P), withAlpha(i % 2 ? t.accent : t.accent2, 0.75), `Petal ${i + 1}`, { rot: Math.round(c.r() * 300) }), EN('float-in', 900 + i * 120, 900), LP('float', 3000 + i * 300)));
  const mark = c.objs.length;
  const kk = tm(c, k.kicker, { x: g.M, y: 0, w: g.w, size: Z * 2.5, face: s.y.l, color: t.ink, name: 'Kicker', align: 'center', lines: 2 }, s.m.t(600));
  const hd = tm(c, k.head, { x: g.M, y: (kk ? kk.y + kk.h : 0) + 2 * u, w: g.w, size: Z * by(g, 10, 11, 12), face: s.y.s, color: t.ink, name: 'Headline', align: 'center', lines: 3 }, s.m.h(900), s.m.em);
  const sb = tm(c, k.sub, { x: g.M + 4 * u, y: (hd ? hd.y + hd.h : 20 * u) + 2.4 * u, w: g.w - 8 * u, size: Z * 2.8, face: s.y.b, color: t.muted, name: 'Invite line', align: 'center', lines: 3 }, s.m.t(1300));
  const ry = (sb ? sb.y + sb.h : 30 * u) + 3.4 * u;
  mo(hair(c, W / 2 - 8 * u, ry, 16 * u, t.accent, 'Rule'), EN('wipe', 1500, 500));
  details(c, s, k, g.M, g.w, ry + 4 * u, { delay: 1600 });
  centerSince(c, mark, g.top + 8 * u, g.bot - 6 * u);
  fin6(c, 9000);
}

/** Cinematic title cards: 3 pages with letterbox bars and dips to black — presenter line, names, details. */
export function i6Cinema(c: Ctx, k: Copy) {
  const s = sty6(c, k, 'cinematic'), { t } = s, { W, H, u } = c, g = geo(c, 9);
  const Z = zf(c);
  const bars = (i: number) => { const bh = H * 0.12; mo([c.rect(0, 0, W, bh, '#000000', `Letterbox top ${i}`), c.rect(0, H - bh, W, bh, '#000000', `Letterbox bottom ${i}`)], EN('fade', 0, 300)); };
  const dust = () => mo(grain(c, '#ffffff', 600, 0.06), EN('fade', 0, 300), LP('flash', 1600));
  c.bg(t.bg);
  dust(); bars(1);
  const [pre, pre2] = parts(k.kicker);
  tm(c, pre, { x: g.M, y: H * 0.4, w: g.w, size: Z * 3.2, face: s.y.l, color: t.muted, name: 'Presenter', align: 'center', lines: 2 }, EN('mask-up', 400, 900));
  tm(c, pre2, { x: g.M, y: H * 0.46, w: g.w, size: Z * by(g, 6.4, 7, 7.6), face: s.y.i, color: t.ink, name: 'Presents', align: 'center', lines: 2 }, EN('mask-up', 1100, 900));
  c.newPage('Names', t.bg);
  dust(); bars(2);
  const [a, b] = parts(k.head);
  const mark = c.objs.length;
  const na = tm(c, a, { x: g.M, y: 0, w: g.w, size: Z * by(g, 11, 12, 13), face: s.y.h, color: t.ink, name: 'Name one', align: 'center', lines: 2 }, s.m.h(300));
  const am = tm(c, '&', { x: g.M, y: (na ? na.y + na.h : 0) + 1 * u, w: g.w, size: Z * by(g, 8, 8, 9), face: s.y.i, color: ak6(s, t.bg, 3), name: 'Ampersand', align: 'center', lines: 1 }, EN('blur-in', 900, 800));
  tm(c, b, { x: g.M, y: (am ? am.y + am.h : 0) + 1 * u, w: g.w, size: Z * by(g, 11, 12, 13), face: s.y.h, color: t.ink, name: 'Name two', align: 'center', lines: 2 }, s.m.h(1300));
  centerSince(c, mark, H * 0.14, H * 0.86);
  c.newPage('Details', t.bg2);
  dust(); bars(3);
  const m2 = c.objs.length;
  const sbc = tm(c, k.sub, { x: g.M, y: 0, w: g.w, size: Z * 3.8, face: s.y.i, color: rdx(t.bg2, t.ink), name: 'Invite line', align: 'center', lines: 3 }, EN('mask-up', 300, 800));
  details(c, s, k, g.M, g.w, (sbc ? sbc.y + sbc.h : 0) + 4 * u, { bg: t.bg2, delay: 800, size: Z * 4.4 });
  centerSince(c, m2, H * 0.14, H * 0.86);
  fin6(c, [5000, 6000, 7000], { type: 'dip-black', ms: 1200 });
}

/** Corporate agenda: page 1 brand + title + date tile; page 2 (slide up) agenda rows with times, venue + RSVP. */
export function i6Agenda(c: Ctx, k: Copy) {
  const s = sty6(c, k, 'flip'), { t } = s, { W, H, u } = c, g = geo(c, 8);
  const Z = zf(c), mid = H * by(g, 0.5, 0.52, 0.6);
  c.bg(t.bg);
  for (let i = 1; i < 6; i++) mo(hair(c, 0, (H * i) / 6, W, withAlpha(t.ink, 0.07), `Grid ${i}`), EN('mask-up', i * 60, 600));
  mo(lockup(c, k.brand, g.M, g.top, t.ink, s, { size: Z * 2.6 }) as Obj[], EN('fade', 100, 500));
  mo(c.rect(0, mid, W * 0.72, by(g, 1.4, 1.4, 1.2) * u, t.accent, 'Accent bar'), EN('wipe', 300, 800));
  blk(c, s, { kicker: k.kicker, head: k.head, sub: k.sub }, { x: g.M, w: g.w, y0: g.top + 10 * u, y1: mid - 4 * u, anchor: 'bottom', hs: Z * by(g, 9, 10.4, 12), lines: 4, delay: 400 });
  const [d1, d2] = parts(k.date);
  const tw = 30 * u, th = 20 * u, ty = mid + 6 * u;
  mo(c.rect(g.M, ty, tw, th, t.ink, 'Date tile', { radius: 1.6 * u }), s.m.o(900));
  tm(c, d1, { x: g.M, y: ty + 2.4 * u, w: tw, size: Z * 8, face: s.y.h, color: t.bg, name: 'Date day', align: 'center', lines: 1 }, s.m.h(1000));
  tm(c, d2, { x: g.M + 1 * u, y: ty + th - 6 * u, w: tw - 2 * u, size: Z * 2.2, face: s.y.l, color: t.bg, name: 'Date month', align: 'center', lines: 1 }, s.m.t(1100));
  tm(c, [k.time, k.place].filter(Boolean).join('\n'), { x: g.M + tw + 4 * u, y: ty + 3 * u, w: g.w - tw - 4 * u, size: Z * 2.8, face: s.y.b, color: t.ink, name: 'Time and place', lines: 3 }, s.m.t(1200));
  c.newPage('Agenda', t.bg2);
  tm(c, k.labels?.ag ?? 'Agenda', { x: g.M, y: g.top + 2 * u, w: g.w, size: Z * by(g, 7, 8, 9), face: s.y.h, color: rdx(t.bg2, t.ink), name: 'Agenda title', lines: 1 }, s.m.h(200));
  const rows = (k.items ?? []).slice(0, 6);
  const y0 = g.top + 16 * u, rh = Math.min(by(g, 11, 12, 14) * u, (g.bot - 26 * u - y0) / Math.max(1, rows.length));
  rows.forEach((r, i) => {
    const [tm0, it] = parts(r);
    const y = y0 + i * rh;
    mo(hair(c, g.M, y, g.w, withAlpha(rdx(t.bg2, t.ink), 0.3), `Row rule ${i + 1}`), EN('wipe', 400 + i * 150, 500));
    tm(c, tm0, { x: g.M, y: y + 2.4 * u, w: 22 * u, size: Z * 2.6, face: s.y.l, color: ak6(s, t.bg2), name: `Row ${i + 1} time`, lines: 1 }, s.m.t(450 + i * 150));
    tm(c, it, { x: g.M + 24 * u, y: y + 2 * u, w: g.w - 24 * u, size: Z * 3, face: s.y.b, color: rdx(t.bg2, t.ink), name: `Row ${i + 1}`, lines: 2, maxH: rh - 3 * u }, s.m.t(500 + i * 150));
  });
  const by1 = y0 + rows.length * rh + 6 * u;
  btn(c, s, k.cta, g.M, by1, { delay: 1500, bg: toward(t.accent, t.bg2, 3) });
  tm(c, k.web, { x: g.M, y: by1 + 9 * u, w: g.w, size: Z * 2.3, face: s.y.l, color: rdx(t.bg2, t.muted), name: 'Website', lines: 1 }, s.m.t(1600));
  fin6(c, [7000, 8000], { type: 'slide-up', ms: 800 });
}

/** Launch summit: concentric line rings from a corner, giant date numerals, title block, stat row, CTA. */
export function i6Summit(c: Ctx, k: Copy) {
  const s = sty6(c, k, 'energetic'), { t } = s, { W, H, u } = c, g = geo(c, 8);
  const Z = zf(c);
  c.bg(t.bg);
  for (let i = 0; i < 7; i++) {
    const D = W * (0.5 + i * 0.28);
    mo(c.path(W - D * 0.62, -D * 0.38, D, D, ringD6(D, Math.max(2, 0.16 * u)), withAlpha(t.accent, 0.5 - i * 0.05), `Ring ${i + 1}`), EN('iris', i * 90, 900));
  }
  mo(c.circle(W * 0.86, H * 0.08, 3.6 * u, t.accent, 'Orb'), EN('elastic', 600, 1000), LP('heartbeat', 1400));
  const [d1, d2] = parts(k.date);
  const big = tm(c, d1, { x: g.M, y: g.top + by(g, 8, 14, 22) * u, w: g.w, size: Z * by(g, 20, 24, 28), face: s.y.h, color: ak6(s, t.bg, 3), name: 'Date numerals', lines: 1 }, s.m.h(400));
  tm(c, d2, { x: g.M, y: (big ? big.y + big.h : 30 * u) + 0.6 * u, w: g.w, size: Z * 2.6, face: s.y.l, color: t.muted, name: 'Date label', lines: 1 }, s.m.t(700));
  const r = blk(c, s, { kicker: k.kicker, head: k.head, sub: k.sub }, { x: g.M, w: g.w, y0: H * by(g, 0.44, 0.46, 0.46), y1: H * by(g, 0.72, 0.72, 0.68), hs: Z * by(g, 7.4, 8.4, 9.4), lines: 3, delay: 800 });
  const st = (k.stats ?? []).slice(0, 3), sw = g.w / Math.max(1, st.length), sy = r.bottom + 5 * u;
  st.forEach((x, i) => {
    tm(c, x.v, { x: g.M + i * sw, y: sy, w: sw - 2 * u, size: Z * 5.4, face: s.y.h, color: t.ink, name: `Stat ${i + 1}`, lines: 1 }, EN('elastic', 1200 + i * 150, 900));
    tm(c, x.l, { x: g.M + i * sw, y: sy + 7 * u, w: sw - 2 * u, size: Z * 2.2, face: s.y.l, color: t.muted, name: `Stat ${i + 1} label`, lines: 2 }, s.m.t(1300 + i * 150));
    if (i) mo(vhair(c, g.M + i * sw - 2 * u, sy, 10 * u, t.line, `Stat rule ${i}`), EN('fade', 1200, 400));
  });
  btn(c, s, k.cta, g.M, Math.min(g.bot - 8 * u, sy + 16 * u), { delay: 1700 });
  tm(c, k.place, { x: W / 2, y: Math.min(g.bot - 6.4 * u, sy + 17.6 * u), w: W / 2 - g.M, size: Z * 2.3, face: s.y.l, color: t.muted, name: 'Place', align: 'right', lines: 2 }, s.m.t(1800));
  fin6(c, 8500);
}

/** Kinetic word pages: 3 colour-block pages joined by push-up transitions — big word, big word, details. */
export function i6Kinetic(c: Ctx, k: Copy) {
  const s = sty6(c, k, 'wordplay'), { t } = s, { W, H, u } = c, g = geo(c, 8);
  const Z = zf(c);
  const words = parts(k.head, 2);
  const cols = [t.accent, t.ink, t.bg];
  words.slice(0, 2).forEach((w, i) => {
    if (i) c.newPage(`Word ${i + 1}`, cols[i]); else c.bg(cols[0]!);
    const bg = cols[i]!, ink = on(bg, i === 0 ? t.onAccent : t.bg);
    tm(c, i === 0 ? k.kicker : k.date, { x: g.M, y: g.top + 2 * u, w: g.w, size: Z * 2.6, face: s.y.l, color: ink, name: i === 0 ? 'Kicker' : 'Date', lines: 1 }, EN('fade', 100, 400));
    const o = tt(c, w, { x: g.M, y: 0, w: g.w, size: Z * by(g, 22, 26, 30), face: s.y.h, color: ink, name: `Word ${i + 1}`, lines: 3, maxH: H * 0.6 });
    if (o) { o.y = Math.round(((H - o.h) / 2) * 100) / 100; mo(o, i === 0 ? s.m.h(300) : EN('words-rise', 300, 1300), s.m.em); }
    const S = 9 * u;
    mo(c.path(W - g.M - S, g.bot - S, S, S, spark(S), toward(i === 0 ? t.ink : t.accent, bg, 3), `Spark ${i + 1}`), EN('spin-in', 900, 700), LP('spin', 6000));
  });
  c.newPage('Details', t.bg);
  const mark = c.objs.length;
  const sbk = tm(c, k.sub, { x: g.M, y: 0, w: g.w, size: Z * by(g, 6.6, 7.6, 8.6), face: s.y.h, color: t.ink, name: 'Invite line', lines: 4 }, EN('words-rise', 200, 1200));
  const r = details(c, s, k, g.M, g.w, (sbk ? sbk.y + sbk.h : 0) + 5 * u, { align: 'left', delay: 900, size: 5.6 });
  void r;
  centerSince(c, mark, g.top + 6 * u, g.bot - 6 * u);
  mo(c.rect(0, g.bot + 2 * u, W * 0.4, 1.4 * u, t.accent, 'Accent bar'), EN('wipe', 300, 700));
  fin6(c, [4500, 4500, 7500], { type: 'push-up', ms: 700 });
}

/** Glass party card: gradient mesh, floating orbs, frosted card with confetti dots, big title, details. */
export function i6Glass(c: Ctx, k: Copy) {
  const s = sty6(c, k, 'dreamy'), { t } = s, { W, H, u } = c, g = geo(c, 8);
  const Z = zf(c);
  c.bg(t.bg);
  mo(mesh(c, [t.accent, t.accent2, mix(t.accent, t.accent2, 0.5), t.bg2], [[0.1, 0.12, 0.6], [0.9, 0.3, 0.55], [0.3, 0.9, 0.7], [0.95, 0.95, 0.45]]), EN('fade', 0, 1000));
  const orb = (x: number, y: number, D: number, i: number) => mo(c.ellipse(x, y, D, D, { t: 'radial', cx: 0.35, cy: 0.3, r: 0.75, stops: [{ o: 0, c: withAlpha('#ffffff', 0.9) }, { o: 0.5, c: withAlpha(t.accent2, 0.7) }, { o: 1, c: withAlpha(t.accent, 0.6) }] }, `Orb ${i}`), EN('float-in', 200 + i * 150, 1000), LP('float', 2800 + i * 500));
  orb(W * 0.68, g.top - 2 * u, W * 0.28, 1); orb(-W * 0.06, H * 0.62, W * 0.22, 2); orb(W * 0.8, g.bot - W * 0.12, W * 0.16, 3);
  const cx = g.M, cw = g.w, cy = g.top + by(g, 10, 12, 18) * u, ch = g.bot - cy - by(g, 4, 6, 10) * u;
  const glass = t.dark ? withAlpha(mix(t.bg, '#000000', 0.3), 0.66) : withAlpha('#ffffff', 0.6);
  mo(c.rect(cx, cy, cw, ch, glass, 'Glass card', { radius: 4 * u, stroke: { c: withAlpha('#ffffff', 0.6), w: Math.max(2, 0.2 * u) }, shadow: { c: withAlpha('#000000', 0.16), x: 0, y: 2 * u, blur: 6 * u } }), EN('blur-in', 500, 900));
  const bg = t.dark ? mix(t.bg, '#000000', 0.2) : '#f4f2f8';
  const ink = rdx(bg, t.ink, 6), mu = rdx(bg, t.muted, 6);
  const mark = c.objs.length;
  const kk = tm(c, k.kicker, { x: cx + 6 * u, y: 0, w: cw - 12 * u, size: Z * 2.5, face: s.y.l, color: ink, name: 'Kicker', align: 'center', lines: 2 }, s.m.t(800));
  const hd = tm(c, k.head, { x: cx + 5 * u, y: (kk ? kk.y + kk.h : 0) + 2 * u, w: cw - 10 * u, size: Z * by(g, 10, 12, 13), face: s.y.h, color: ink, name: 'Headline', align: 'center', lines: 3 }, s.m.h(1000), s.m.em);
  const sb = tm(c, k.sub, { x: cx + 7 * u, y: (hd ? hd.y + hd.h : 20 * u) + 2 * u, w: cw - 14 * u, size: Z * 2.8, face: s.y.b, color: mu, name: 'Invite line', align: 'center', lines: 3 }, s.m.t(1300));
  details(c, s, k, cx + 7 * u, cw - 14 * u, (sb ? sb.y + sb.h : 30 * u) + 4 * u, { bg, ink, mu, delay: 1500, size: Z * 4 });
  centerSince(c, mark, cy + 5 * u, cy + ch - 5 * u);
  fin6(c, 8500);
}

/** Postage stamp: airmail-striped border, perforated stamp with a photo, round postmark with the date, details. */
export function i6Stamp(c: Ctx, k: Copy) {
  const s = sty6(c, k, 'swing'), { t } = s, { W, H, u } = c, g = geo(c, 8);
  const Z = zf(c);
  c.bg(t.bg);
  const sw = 2.6 * u;
  let d = '';
  for (let x = -H; x < W + H; x += sw * 2.4) d += `M${n1(x)} 0L${n1(x + sw)} 0L${n1(x + sw + 3 * u)} ${n1(3 * u)}L${n1(x + 3 * u)} ${n1(3 * u)}Z`;
  mo([c.path(0, 0, W, 3 * u, d, t.accent, 'Airmail stripes top'), c.path(0, H - 3 * u, W, 3 * u, d, t.accent2, 'Airmail stripes bottom')], EN('wipe', 0, 800));
  const stw = W * by(g, 0.36, 0.4, 0.52), sth = stw * 1.22, stx = g.M + 2 * u, sty = g.top + 6 * u;
  mo(c.path(stx, sty, stw, sth, stampD(stw, sth, 1.2 * u), '#ffffff', 'Stamp', { shadow: { c: withAlpha('#000000', 0.18), x: 0, y: 1 * u, blur: 3 * u } }), EN('swing-in', 300, 900));
  mo(pic(c, k, 0, stx + 3 * u, sty + 3 * u, stw - 6 * u, sth - 12 * u, { name: 'Stamp photo' }), EN('swing-in', 450, 900));
  tm(c, k.price ?? 'Postage', { x: stx + 3 * u, y: sty + sth - 7.6 * u, w: stw - 6 * u, size: Z * 2.4, face: s.y.l, color: '#2b2622', name: 'Stamp label', lines: 1 }, EN('fade', 900, 400));
  const PD = by(g, 24, 26, 28) * u, pmx = Math.min(W - g.M - PD, stx + stw - PD * 0.18), pmy = sty + sth * 0.5;
  const pm = toward(t.ink, t.bg, 4.5);
  mo([c.path(pmx, pmy, PD, PD, ringD6(PD, 0.5 * u), withAlpha(pm, 0.85), 'Postmark ring'), c.path(pmx + PD * 0.08, pmy + PD * 0.08, PD * 0.84, PD * 0.84, ringD6(PD * 0.84, 0.25 * u), withAlpha(pm, 0.85), 'Postmark inner')], EN('drop-bounce', 1000, 1000));
  tm(c, k.date?.replace('|', '\n'), { x: pmx + PD * 0.16, y: pmy + PD * 0.36, w: PD * 0.68, size: Z * 2.8, face: s.y.h, color: pm, name: 'Postmark date', align: 'center', lines: 2 }, EN('drop-bounce', 1000, 1000));
  let wv = '';
  for (let i = 0; i < 4; i++) wv += `M0 ${n1(i * 2 * u)}Q${n1(5 * u)} ${n1(i * 2 * u - 1.2 * u)} ${n1(10 * u)} ${n1(i * 2 * u)}T${n1(20 * u)} ${n1(i * 2 * u)}V${n1(i * 2 * u + 0.4 * u)}Q${n1(15 * u)} ${n1(i * 2 * u + 1.6 * u)} ${n1(10 * u)} ${n1(i * 2 * u + 0.4 * u)}T0 ${n1(i * 2 * u + 0.4 * u)}Z`;
  mo(c.path(pmx - 16 * u, pmy + PD * 0.35, 20 * u, 8 * u, wv, withAlpha(pm, 0.6), 'Cancel lines'), EN('wipe', 1300, 600));
  const ty0 = sty + sth + 8 * u;
  const r = blk(c, s, { kicker: k.kicker, head: k.head, sub: k.sub }, { x: g.M, w: g.w, y0: ty0, y1: g.bot - 20 * u, hs: Z * by(g, 7.4, 8.4, 10), lines: 3, delay: 1300, emph: true });
  const tp = tm(c, [k.time, k.place].filter(Boolean).join('  ·  '), { x: g.M, y: r.bottom + 3 * u, w: g.w, size: Z * 2.6, face: s.y.b, color: t.ink, name: 'Time and place', lines: 2 }, s.m.t(1900));
  btn(c, s, k.cta, g.M, (tp ? tp.y + tp.h : r.bottom) + 4 * u, { delay: 2100, bg: toward(t.accent, t.bg, 3) });
  fin6(c, 9000);
}
