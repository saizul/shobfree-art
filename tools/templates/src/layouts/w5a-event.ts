/** W5-A reels: countdowns and event teasers (9:16, animated). Original layouts. */
import type { Ctx } from '../kit.ts';
import { lin, rad } from '../kit.ts';
import type { Copy } from '../copy.ts';
import * as A from '../art.ts';
import { E, an, loop, timing, done, rf, T, chip, frame, hf, brandLine, mix, withAlpha, arcBand, rr, circH, dashes, F, onC } from './w5a-kit.ts';

/** Flip clock: 2 x 2 split-flap tiles (days / hours / minutes / seconds) drop in turn; title, date, CTA. */
export function r5FlipClock(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = rf(c);
  const head = hf(c, k.labels?.hf, 'archivo');
  c.bg(rad(0.5, 0.3, 1, pal.bg2, pal.bg));
  c.fitStack((s) => [
    k.kicker ? an(T(c, k.kicker, { x: g.M, y: 0, w: g.w, size: 3.3 * u, role: 'label', name: 'Kicker', color: pal.accent, align: 'center', maxLines: 1 }), E('fade', 0)) : null,
    an(T(c, k.head, { x: g.M, y: 0, w: g.w, size: 9.5 * u * s, name: 'Headline', color: pal.ink, face: head, align: 'center', maxLines: 3 }), E('rise', 200)),
  ], { y0: g.safeT + 3 * u, y1: H * 0.3, gap: () => 2 * u, anchor: 'middle' });
  const vals = (k.time ?? '12:08:45:30').split(':');
  const labs = (k.labels?.units ?? 'days|hours|minutes|seconds').split('|');
  const tw = 38 * u, th = 34 * u, gx = 5 * u, gy = 9 * u;
  const x0 = W / 2 - tw - gx / 2, y0 = H * 0.33;
  const tile = mix(pal.surface, pal.ink, pal.dark ? 0.05 : 0.0);
  vals.slice(0, 4).forEach((v, i) => {
    const x = x0 + (i % 2) * (tw + gx), y = y0 + Math.floor(i / 2) * (th + gy), d = 600 + i * 250;
    an(c.rect(x, y, tw, th, tile, `Tile ${i + 1}`, { radius: 2.5 * u, shadow: { c: withAlpha('#000000', 0.25), x: 0, y: 0.8 * u, blur: 2.5 * u } }), E('drop', d, 600, 'bounce-out'));
    an(T(c, v, { x, y: y + 5 * u, w: tw, size: 20 * u, role: 'num', name: `Tile ${i + 1} value`, color: pal.ink, face: F('oswald', 700, { lineH: 1.0 }), align: 'center', maxLines: 1, maxH: th - 9 * u }), E('drop', d, 600, 'bounce-out'), i === 3 ? loop('pulse', 1000) : undefined);
    an(c.rect(x, y + th / 2 - 0.25 * u, tw, 0.5 * u, withAlpha(pal.bg, 0.8), `Tile ${i + 1} hinge`), E('drop', d, 600, 'bounce-out'));
    an(T(c, labs[i] ?? '', { x, y: y + th + 1.6 * u, w: tw, size: 2.8 * u, role: 'label', name: `Tile ${i + 1} unit`, color: pal.muted, align: 'center', maxLines: 1 }), E('fade', d + 300));
  });
  const yb = y0 + 2 * th + 2 * gy;
  if (k.date) an(T(c, k.date, { x: g.M, y: yb, w: g.w, size: 4.4 * u, name: 'Date', color: pal.ink, face: F('montserrat', 800), align: 'center', maxLines: 1 }), E('rise', 1800));
  if (k.place) an(T(c, k.place, { x: g.M, y: yb + 7 * u, w: g.w, size: 3.2 * u, name: 'Place', color: pal.muted, align: 'center', maxLines: 1 }), E('fade', 2000));
  if (k.cta) an(chip(c, k.cta, { x: W / 2, y: yb + 14 * u, size: 3.2 * u, bg: pal.accent, color: pal.onAccent, anchor: 'center' }), E('pop', 2300), loop('pulse', 1600));
  timing(c, 6000);
  done(c);
}

/** Desk calendar page: binder rings, month band, giant date circled by a marker, event details. */
export function r5CalPage(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = rf(c);
  const head = hf(c, k.labels?.hf, 'dm');
  c.bg(lin(160, pal.accent, mix(pal.accent, pal.ink, 0.3)));
  const px = g.M, pw = g.w, py = g.safeT + 6 * u, ph = H * 0.5;
  an(c.rect(px, py, pw, ph, '#ffffff', 'Calendar page', { radius: 3 * u, shadow: { c: withAlpha('#000000', 0.3), x: 0, y: 1.2 * u, blur: 4 * u } }), E('drop', 0, 700, 'back-out'));
  const band = pal.ink;
  an(c.rect(px, py, pw, 15 * u, band, 'Month band', { radius: 3 * u }), E('drop', 0, 700, 'back-out'));
  an(c.rect(px, py + 10 * u, pw, 5 * u, band, 'Month band base'), E('drop', 0, 700, 'back-out'));
  for (const fx of [0.25, 0.75]) an(c.rect(px + pw * fx - 1.5 * u, py - 4 * u, 3 * u, 9 * u, '#d4d4d8', `Ring ${fx < 0.5 ? 1 : 2}`, { radius: 1.5 * u }), E('drop', 100, 600));
  an(T(c, k.labels?.month ?? 'June', { x: px, y: py + 3.6 * u, w: pw, size: 5.5 * u, role: 'label', name: 'Month', color: onC(band), align: 'center', maxLines: 1 }), E('fade', 400));
  const num = T(c, k.labels?.day ?? '14', { x: px, y: py + 18 * u, w: pw, size: 38 * u, name: 'Day', color: '#18181b', face: F('archivo', 900, { lineH: 1.0, ls: -0.04 }), align: 'center', maxLines: 1 });
  an(num, E('pop', 600, 600));
  const D = 46 * u;
  an(c.path(W / 2 - D / 2 - 2 * u, num.y + num.h / 2 - D * 0.42, D + 4 * u, D * 0.84, ringish(D + 4 * u, D * 0.84, 0.9 * u), pal.accent, 'Marker circle', { rot: -6 }), E('wipe', 1200, 700));
  an(T(c, k.labels?.weekday ?? 'Saturday', { x: px, y: py + ph - 11 * u, w: pw, size: 4 * u, role: 'label', name: 'Weekday', color: '#52525b', align: 'center', maxLines: 1 }), E('fade', 900));
  const on = pal.onAccent;
  c.fitStack((s) => [
    an(T(c, k.head, { x: g.M, y: 0, w: g.w, size: 8.5 * u * s, name: 'Headline', color: on, face: head, align: 'center', maxLines: 2 }), E('rise', 1500)),
    [k.time, k.place].some(Boolean) ? an(T(c, [k.time, k.place].filter(Boolean).join('  ·  '), { x: g.M, y: 0, w: g.w, size: 3.6 * u * s, name: 'Time and place', color: on, align: 'center', maxLines: 2 }), E('fade', 1800)) : null,
    k.cta ? an(chip(c, k.cta, { x: W / 2, y: 0, size: 3.2 * u * s, bg: on, color: pal.accent, anchor: 'center' }), E('pop', 2100), loop('pulse', 1600)) : null,
  ], { y0: py + ph + 6 * u, y1: H * 0.86, gap: () => 3 * u, anchor: 'top' });
  timing(c, 6000);
  done(c);
}
/** Hand-drawn oval outline (two offset ellipses) in a w x h box, stroke thickness t. */
function ringish(w: number, h: number, t: number): string {
  const e = (cx: number, cy: number, rx: number, ry: number, ccw: boolean) => `M${(cx - rx).toFixed(1)} ${cy.toFixed(1)}A${rx.toFixed(1)} ${ry.toFixed(1)} 0 1 ${ccw ? 0 : 1} ${(cx + rx).toFixed(1)} ${cy.toFixed(1)}A${rx.toFixed(1)} ${ry.toFixed(1)} 0 1 ${ccw ? 0 : 1} ${(cx - rx).toFixed(1)} ${cy.toFixed(1)}Z`;
  return e(w / 2, h / 2, w / 2, h / 2, false) + e(w / 2 + t * 0.4, h / 2 - t * 0.2, w / 2 - t, h / 2 - t, true);
}

/** Ticket: vertical ticket with notches, a perforated stub with barcode; event, date, seat. */
export function r5Ticket(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const g = rf(c);
  const head = hf(c, k.labels?.hf, 'bebas');
  c.bg(pal.bg);
  an(c.path(-10 * u, H * 0.05, W + 20 * u, H * 0.9, A.sunburst(W + 20 * u, H * 0.9, 28), withAlpha(pal.accent2, 0.18), 'Rays'), E('fade', 0, 900), loop('spin', 60000));
  const tw = 70 * u, th = H * 0.66, tx = W / 2 - tw / 2, ty = H * 0.12, stubY = ty + th * 0.7, nr = 5 * u;
  const tick = pal.accent;
  const d = rr(0, 0, tw, th, 4 * u) + circH(0, th * 0.7, nr) + circH(tw, th * 0.7, nr);
  an(c.path(tx, ty, tw, th, d, tick, 'Ticket', { shadow: { c: withAlpha('#000000', 0.25), x: 0, y: 1.2 * u, blur: 4 * u } }), E('rise', 200, 800, 'back-out'), undefined);
  const on = pal.onAccent;
  an(c.path(tx + nr + 2 * u, stubY - 0.3 * u, tw - 2 * nr - 4 * u, 0.6 * u, dashes([[0, 0.3 * u], [tw - 2 * nr - 4 * u, 0.3 * u]], 2 * u, 1.4 * u, 0.6 * u), withAlpha(on, 0.6), 'Perforation'), E('fade', 900));
  c.fitStack((s) => [
    k.kicker ? an(T(c, k.kicker, { x: tx + 7 * u, y: 0, w: tw - 14 * u, size: 3.2 * u, role: 'label', name: 'Kicker', color: on, align: 'center', maxLines: 1 }), E('fade', 700)) : null,
    an(T(c, k.head, { x: tx + 6 * u, y: 0, w: tw - 12 * u, size: 13 * u * s, name: 'Headline', color: on, face: head, align: 'center', maxLines: 3 }), E('rise', 900)),
    k.sub ? an(T(c, k.sub, { x: tx + 7 * u, y: 0, w: tw - 14 * u, size: 3.5 * u * s, name: 'Subheading', color: on, align: 'center', maxLines: 2 }), E('fade', 1200)) : null,
  ], { y0: ty + 8 * u, y1: ty + th * 0.48, gap: () => 2.4 * u, anchor: 'middle' });
  const facts: [string, string | undefined][] = [[k.labels?.dateLabel ?? 'Date', k.date], [k.labels?.timeLabel ?? 'Doors', k.time], [k.labels?.seatLabel ?? 'Entry', k.labels?.seat]];
  const fw = (tw - 12 * u) / 3;
  facts.forEach(([l, v], i) => {
    if (!v) return;
    const x = tx + 6 * u + i * fw, y = ty + th * 0.52;
    an(T(c, l, { x, y, w: fw - 1 * u, size: 2.4 * u, role: 'label', name: `Fact ${i + 1} label`, color: on, align: 'center', maxLines: 1 }), E('fade', 1400 + i * 150));
    an(T(c, v, { x, y: y + 4 * u, w: fw - 1 * u, size: 4 * u, name: `Fact ${i + 1}`, color: on, face: F('montserrat', 800), align: 'center', maxLines: 2, maxH: 10 * u }), E('rise', 1400 + i * 150));
  });
  an(c.path(tx + 12 * u, stubY + 6 * u, tw - 24 * u, th * 0.3 - 16 * u, A.barcode(tw - 24 * u, th * 0.3 - 16 * u, r), on, 'Barcode'), E('wipe', 1900, 700));
  if (k.place) an(T(c, k.place, { x: tx + 6 * u, y: ty + th - 7.5 * u, w: tw - 12 * u, size: 2.6 * u, role: 'label', name: 'Place', color: on, align: 'center', maxLines: 1 }), E('fade', 2200));
  if (k.cta) an(chip(c, k.cta, { x: W / 2, y: ty + th + 5 * u, size: 3.3 * u, bg: pal.ink, color: pal.bg, anchor: 'center' }), E('pop', 2500), loop('pulse', 1600));
  timing(c, 6500);
  done(c);
}

/** Festival lineup: stage light beams, festival name, artists rising in descending size, date + venue. */
export function r5Lineup(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = rf(c);
  const head = hf(c, k.labels?.hf, 'monoton');
  c.bg(lin(180, pal.bg, mix(pal.bg, pal.accent, 0.25)));
  const beams = [[0.15, -14], [0.5, 0], [0.85, 14]] as const;
  beams.forEach(([fx, rot], i) => {
    const bw = 40 * u, bh = H * 0.75;
    an(c.path(W * fx - bw / 2, -2 * u, bw, bh, `M${bw * 0.42} 0L${bw * 0.58} 0L${bw} ${bh}L0 ${bh}Z`, { t: 'linear', angle: 180, stops: [{ o: 0, c: withAlpha(i === 1 ? pal.accent : pal.accent2, 0.5) }, { o: 1, c: withAlpha(i === 1 ? pal.accent : pal.accent2, 0) }] }, `Beam ${i + 1}`, { rot }), E('fade', i * 200, 700), loop('breathe', 3000 + i * 500));
  });
  an(T(c, k.head, { x: g.M - 2 * u, y: g.safeT + 6 * u, w: g.w + 4 * u, size: 12 * u, name: 'Headline', color: pal.ink, face: head, align: 'center', maxLines: 2, extra: { glow: { c: pal.accent, blur: 2 * u } } }), E('neon', 300));
  if (k.kicker) an(T(c, k.kicker, { x: g.M, y: g.safeT + 1 * u, w: g.w, size: 3 * u, role: 'label', name: 'Kicker', color: pal.ink, align: 'center', maxLines: 1 }), E('fade', 100));
  const artists = (k.items ?? []).slice(0, 7);
  c.fitStack((s) => artists.map((a, i) => an(T(c, a, { x: g.M, y: 0, w: g.w, size: Math.max(4, 9.5 - i * 1.1) * u * s, name: `Artist ${i + 1}`, color: i === 0 ? pal.accent : pal.ink, face: i < 2 ? F('oswald', 700, { upper: true, ls: 0.02 }) : F('oswald', 500, { upper: true, ls: 0.06 }), align: 'center', maxLines: 1 }), E('rise', 900 + i * 220, 600))), { y0: H * 0.32, y1: H * 0.7, gap: () => 2.2 * u, anchor: 'middle' });
  an(c.rect(g.M + 12 * u, H * 0.73, g.w - 24 * u, 0.4 * u, withAlpha(pal.ink, 0.5), 'Rule'), E('wipe', 2300, 500));
  if (k.date) an(T(c, k.date, { x: g.M, y: H * 0.75, w: g.w, size: 4.6 * u, name: 'Date', color: pal.ink, face: F('oswald', 700, { upper: true, ls: 0.04 }), align: 'center', maxLines: 1 }), E('fade', 2400));
  if (k.place) an(T(c, k.place, { x: g.M, y: H * 0.8, w: g.w, size: 3.2 * u, role: 'label', name: 'Place', color: pal.muted, align: 'center', maxLines: 1 }), E('fade', 2500));
  timing(c, 6500);
  done(c);
}

/** Webinar / live session: LIVE pill with pulsing dot, speaker in a ring frame, title, date + time chips, register. */
export function r5Webinar(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = rf(c);
  const head = hf(c, k.labels?.hf, 'jakarta');
  c.bg(pal.bg);
  an(c.rect(0, H * 0.55, W, H * 0.45, pal.bg2, 'Lower panel'), E('fade', 0, 500));
  const live = '#e11d48';
  const [lb, lt] = chip(c, k.kicker ?? 'Live webinar', { x: g.M + 6 * u, y: g.safeT + 3 * u, size: 3 * u, bg: live, color: '#ffffff', padX: 2.6 * u });
  lb.x -= 4 * u; lb.w += 4 * u; lt.x += 0.5 * u;
  an([lb, lt], E('pan', 0));
  an(c.circle(lb.x + 3 * u, lb.y + lb.h / 2, 1.1 * u, '#ffffff', 'Live dot'), E('pan', 0), loop('pulse', 900));
  const D = 50 * u, cx = W / 2, cy = H * 0.31;
  an(c.path(cx - D / 2 - 4 * u, cy - D / 2 - 4 * u, D + 8 * u, D + 8 * u, arcBand(D + 8 * u, 1.4 * u, 20, 300), pal.accent, 'Speaker ring'), E('fade', 300, 600), loop('spin', 14000));
  an(frame(c, cx - D / 2, cy - D / 2, D, D, 'circle', 'none', { name: 'Speaker photo' }), E('pop', 300, 700));
  const res = c.fitStack((s) => [
    an(T(c, k.head, { x: g.M, y: 0, w: g.w, size: 8 * u * s, name: 'Headline', color: pal.ink, face: head, align: 'center', maxLines: 3 }), E('rise', 800)),
    k.name ? an(T(c, [k.name, k.role].filter(Boolean).join(' · '), { x: g.M, y: 0, w: g.w, size: 3.4 * u * s, name: 'Speaker', color: pal.muted, align: 'center', maxLines: 2 }), E('fade', 1100)) : null,
  ], { y0: cy + D / 2 + 7 * u, y1: H * 0.62, gap: () => 2.5 * u, anchor: 'top' });
  const y = Math.max(res.bottom + 5 * u, H * 0.64);
  const chipsIn: [string, string | undefined][] = [['lucide:calendar', k.date], ['lucide:clock', k.time]];
  chipsIn.forEach(([ic, v], i) => {
    if (!v) return;
    const bx = i ? W / 2 + 1.5 * u : g.M, bw = g.w / 2 - 1.5 * u;
    an(c.rect(bx, y, bw, 12 * u, pal.surface, `Info ${i + 1} card`, { radius: 2.5 * u }), E('rise', 1400 + i * 200));
    an(c.icon(ic, bx + 3 * u, y + 3.5 * u, 5 * u, pal.accent, `Info ${i + 1} icon`), E('rise', 1400 + i * 200));
    an(T(c, v, { x: bx + 10 * u, y: y + 3.6 * u, w: bw - 12 * u, size: 3.4 * u, name: `Info ${i + 1}`, color: pal.ink, face: F('montserrat', 700), maxLines: 1, maxH: 6 * u }), E('rise', 1400 + i * 200));
  });
  if (k.cta) an(chip(c, k.cta, { x: W / 2, y: y + 17 * u, size: 3.4 * u, bg: pal.accent, color: pal.onAccent, anchor: 'center' }), E('pop', 2000), loop('pulse', 1600));
  brandLine(c, k.web, { delay: 2300, y: y + 29 * u });
  timing(c, 6000);
  done(c);
}

/** Days to go: segmented ring (filled segments = days passed), big number, event name, date, progress bar. */
export function r5DaysLeft(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = rf(c);
  const head = hf(c, k.labels?.hf, 'unbounded');
  c.bg(pal.accent);
  const on = pal.onAccent;
  const left = parseInt(k.labels?.left ?? '7', 10) || 7, total = Math.max(left, parseInt(k.labels?.total ?? '30', 10) || 30);
  if (k.kicker) an(T(c, k.kicker, { x: g.M, y: g.safeT + 3 * u, w: g.w, size: 3.2 * u, role: 'label', name: 'Kicker', color: on, align: 'center', maxLines: 1 }), E('fade', 0));
  const D = 76 * u, cx = W / 2, cy = H * 0.34, segs = 30;
  let dim = '', lit = '';
  const done0 = Math.round(((total - left) / total) * segs);
  for (let i = 0; i < segs; i++) { const a0 = (i / segs) * 360 + 1.5, a1 = ((i + 1) / segs) * 360 - 1.5; (i < done0 ? (lit += arcBand(D, 4 * u, a0, a1)) : (dim += arcBand(D, 4 * u, a0, a1))); }
  an(c.path(cx - D / 2, cy - D / 2, D, D, dim, withAlpha(on, 0.25), 'Ring track'), E('fade', 100, 600));
  if (lit) an(c.path(cx - D / 2, cy - D / 2, D, D, lit, on, 'Ring progress'), E('wipe', 400, 900));
  an(T(c, String(left), { x: cx - D * 0.38, y: cy - 15 * u, w: D * 0.76, size: 28 * u, name: 'Days', color: on, face: F('archivo', 900, { lineH: 0.95, ls: -0.04 }), align: 'center', maxLines: 1, maxH: 26 * u }), E('stomp', 900), loop('pulse', 2000));
  an(T(c, k.labels?.unit ?? 'days to go', { x: cx - D * 0.35, y: cy + 11 * u, w: D * 0.7, size: 3.4 * u, role: 'label', name: 'Unit', color: on, align: 'center', maxLines: 1 }), E('fade', 1200));
  c.fitStack((s) => [
    an(T(c, k.head, { x: g.M, y: 0, w: g.w, size: 8.5 * u * s, name: 'Headline', color: on, face: head, align: 'center', maxLines: 3 }), E('rise', 1400)),
    k.date ? an(T(c, k.date, { x: g.M, y: 0, w: g.w, size: 3.8 * u * s, name: 'Date', color: on, align: 'center', maxLines: 2 }), E('fade', 1700)) : null,
  ], { y0: cy + D / 2 + 7 * u, y1: H * 0.76, gap: () => 2.5 * u, anchor: 'top' });
  if (k.cta) an(chip(c, k.cta, { x: W / 2, y: H * 0.78, size: 3.2 * u, bg: pal.ink, color: pal.bg, anchor: 'center' }), E('pop', 2100));
  timing(c, 6000);
  done(c);
}

