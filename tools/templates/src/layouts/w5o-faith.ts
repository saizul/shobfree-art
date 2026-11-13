/**
 * W5-O faith posts / stories (1:1, 4:5, 9:16), multi-faith and respectful: service times under an arch, candle row,
 * geometric glass window, unity circle of simple figures, open book reflection. No deities, no faces, no sacred texts quoted.
 */
import type { Ctx } from '../kit.ts';
import { lin, rad } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Obj } from '@art/schema';
import {
  E, an, loop, T, mix, withAlpha, rr, poly, circ,
  geo, by, fin, rd, push, tx, of, heads, sign, group, cta, flameD, personD, frameD, rrH, type Pt,
} from './w5o-kit.ts';

const archD = (w: number, h: number) => `M0 ${h}V${w / 2}A${w / 2} ${w / 2} 0 0 1 ${w} ${w / 2}V${h}Z`;
const archHole = (x: number, y: number, w: number, h: number) => `M${x} ${y + h}H${x + w}V${y + w / 2}A${w / 2} ${w / 2} 0 0 0 ${x} ${y + w / 2}Z`;

/** Service times: arch-topped card with weekday rows, a soft ornament and the address. */
export function o5Service(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = geo(c, 7);
  c.bg(lin(180, pal.bg2, pal.bg));
  const aw = g.w, ax = g.M, ay = g.top, ah = g.bot - g.top - (k.handle ? 5 * u : 0);
  const surf = pal.surface;
  an(c.path(ax, ay, aw, ah, archD(aw, ah), surf, 'Arch card', { shadow: { c: withAlpha('#000000', 0.12), x: 0, y: 1 * u, blur: 3.5 * u } }), E('rise', 0, 800));
  const inset = 2.4 * u;
  an(c.path(ax, ay, aw, ah, archD(aw, ah) + archHole(inset, inset, aw - 2 * inset, ah - 2 * inset), withAlpha(pal.accent, 0.5), 'Arch line'), E('fade', 300, 600));
  const ink = rd(surf, pal.ink);
  // ornament: small eight-point star in the arch head
  const S = 7 * u;
  const pts: Pt[] = [];
  for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2, r = (i % 2 ? 0.42 : 1) * S / 2; pts.push([S / 2 + Math.cos(a) * r, S / 2 + Math.sin(a) * r]); }
  an(c.path(g.cx - S / 2, ay + 7 * u, S, S, poly(pts), push(pal.accent, surf, 3), 'Ornament'), E('pop', 500, 500), loop('spin', 12000));
  const kk = tx(c, k.kicker, { x: ax + 10 * u, y: ay + 16 * u, w: aw - 20 * u, size: 2.5 * u, name: 'Kicker', color: push(pal.accent, surf), align: 'center', role: 'label', maxLines: 1 });
  an(kk, E('fade', 600, 400));
  const hb = heads(c, k.head, { x: ax + 8 * u, w: aw - 16 * u, y0: ay + 21 * u, y1: ay + by(g, 40, 46, 56) * u, align: 'center', face: of(c, k.labels?.hf, 'cinzel'), size: by(g, 6, 6.6, 7.4), color: ink, sub: k.sub, subColor: rd(surf, pal.muted), delay: 700, maxLines: 3 });
  const rows0 = (k.items ?? []).slice(0, g.story ? 6 : g.tall ? 5 : 3);
  const y0 = hb.bottom + 4 * u, y1 = ay + ah - (k.place ? 12 * u : 6 * u);
  const rh = Math.min(by(g, 8, 10, 12) * u, (y1 - y0) / Math.max(1, rows0.length));
  const rx = ax + 8 * u, rw = aw - 16 * u;
  rows0.forEach((r, i) => {
    const [day, time, what] = r.split('|');
    const y = y0 + i * rh;
    const p: Obj[] = [];
    if (i) p.push(c.rect(rx, y, rw, 0.2 * u, withAlpha(pal.ink, 0.15), `Row rule ${i + 1}`));
    const dt = T(c, day ?? '', { x: rx, y: y + 1 * u, w: rw * 0.3, size: 2.6 * u, role: 'label', name: `Day ${i + 1}`, color: push(pal.accent, surf), maxLines: 1 });
    const wt = T(c, what ?? '', { x: rx + rw * 0.3, y: y + 0.8 * u, w: rw * 0.46, size: by(g, 2.9, 3.1, 3.3) * u, name: `Gathering ${i + 1}`, color: ink, maxLines: 2 });
    const tt = T(c, time ?? '', { x: rx + rw * 0.76, y: y + 0.8 * u, w: rw * 0.24, size: by(g, 2.9, 3.1, 3.3) * u, name: `Time ${i + 1}`, color: ink, align: 'right', face: { ...c.fp.body, weight: 700 }, maxLines: 1 });
    p.push(dt, wt, tt);
    an(group(c, p, `Service row ${i + 1}`), E('fade', 1100 + i * 200, 400));
  });
  const pl = tx(c, k.place, { x: rx, y: ay + ah - 9 * u, w: rw, size: 2.6 * u, name: 'Address', color: rd(surf, pal.muted), align: 'center', maxLines: 2 });
  an(pl, E('fade', 2200, 400));
  sign(c, g, k.handle, { align: 'center', delay: 2400 });
  fin(c, k, 7500);
}

/** Candle row: candles of different heights with glowing flames on a dusky background. */
export function o5Candles(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = geo(c, 7);
  const bg = pal.dark ? pal.bg : mix(pal.ink, '#000000', 0.35);
  c.bg(rad(0.5, 0.65, 0.9, mix(bg, pal.accent, 0.2), bg));
  const ink = '#fff7e8';
  const kk = tx(c, k.kicker, { x: g.M, y: g.top, w: g.w, size: 2.6 * u, name: 'Kicker', color: rd(bg, pal.accent, 3), align: 'center', role: 'label', maxLines: 1 });
  an(kk, E('fade', 0, 500));
  const hb = heads(c, k.head, { x: g.M, w: g.w, y0: g.top + 5 * u, y1: g.top + by(g, 26, 30, 40) * u, align: 'center', face: of(c, k.labels?.hf, 'garIt'), size: by(g, 8, 8.6, 9.6), color: ink, sub: k.sub, subColor: '#e9dfcf', delay: 300, maxLines: 3 });
  const n = Number(k.labels?.n ?? 5);
  const baseY = g.bot - by(g, 25, 29, 38) * u;
  const zoneTop = hb.bottom + 8 * u;
  const maxH = Math.max(12 * u, baseY - zoneTop - 12 * u);
  const cw = Math.min(9 * u, (g.w * 0.8) / n * 0.6);
  const span = g.w * by(g, 0.78, 0.8, 0.84);
  const hs = [0.62, 0.86, 1, 0.74, 0.55, 0.9, 0.68];
  an(c.ellipse(g.cx - span / 2 - 4 * u, baseY - 2 * u, span + 8 * u, 6 * u, withAlpha('#000000', 0.35), 'Candle shadow'), E('fade', 500, 500));
  for (let i = 0; i < n; i++) {
    const x = g.cx - span / 2 + (span / (n - 1 || 1)) * i - cw / 2;
    const h = maxH * hs[i % hs.length]!;
    const y = baseY - h;
    const p: Obj[] = [];
    const G = cw * 4.2;
    p.push(c.ellipse(x + cw / 2 - G / 2, y - G * 0.62, G, G, { t: 'radial', cx: 0.5, cy: 0.5, r: 0.5, stops: [{ o: 0, c: withAlpha('#ffd27a', 0.55) }, { o: 1, c: withAlpha('#ffd27a', 0) }] }, `Glow ${i + 1}`));
    p.push(c.rect(x, y, cw, h, lin(90, mix(pal.accent2, '#ffffff', 0.55), mix(pal.accent2, '#ffffff', 0.2), mix(pal.accent2, '#000000', 0.1)), `Candle ${i + 1}`, { radius: cw * 0.18 }));
    p.push(c.rect(x + cw / 2 - 0.15 * u, y - 1.4 * u, 0.3 * u, 1.6 * u, '#3b2a1a', `Wick ${i + 1}`));
    const fw = cw * 0.62, fh = cw * 1.25;
    p.push(c.path(x + cw / 2 - fw / 2, y - 1.2 * u - fh, fw, fh, flameD(fw, fh), lin(180, '#fff3c4', '#ffb547', '#ff7a1a'), `Flame ${i + 1}`));
    an(group(c, p, `Candle group ${i + 1}`), E('rise', 700 + i * 220, 600), loop('breathe', 1800 + i * 230));
  }
  const det = [k.date, k.time, k.place].filter(Boolean);
  let y = baseY + 5 * u;
  det.forEach((d, i) => {
    const t = T(c, d!, { x: g.M, y, w: g.w, size: by(g, 2.9, 3.1, 3.4) * u, name: `Detail ${i + 1}`, color: ink, align: 'center', role: i === 0 ? 'label' : 'body', maxLines: 2 });
    an(t, E('fade', 1800 + i * 200, 400));
    y = t.y + t.h + 1.2 * u;
  });
  sign(c, g, k.handle, { align: 'center', delay: 2400, color: '#e9dfcf' });
  fin(c, k, 7500);
}

/** Geometric glass window: arch of coloured panes radiating from a rose, reflection text beneath. */
export function o5Window(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = geo(c, 7);
  c.bg(pal.bg);
  const ww = by(g, 46, 56, 66) * u, wh = ww * by(g, 1.15, 1.25, 1.4);
  const wx = g.cx - ww / 2, wy = g.top + 2 * u;
  const lead = mix(pal.ink, '#000000', 0.2);
  const jewel = ['#2f6fb5', '#c8463a', '#e2b33c', '#2f8a5f', '#7a4aa0', '#e07b39'];
  const cols = jewel.map((j, i) => mix(j, i % 2 ? pal.accent2 : pal.accent, 0.18));
  const p: Obj[] = [];
  p.push(c.path(wx - 1.6 * u, wy - 1.6 * u, ww + 3.2 * u, wh + 3.2 * u, archD(ww + 3.2 * u, wh + 3.2 * u), lead, 'Window frame'));
  // radiating panes in the arch head + vertical panes below
  const R = ww / 2, cx = ww / 2, cy = ww / 2;
  const N = 8;
  for (let i = 0; i < N; i++) {
    const a0 = Math.PI + (i / N) * Math.PI, a1 = Math.PI + ((i + 1) / N) * Math.PI;
    const r0 = R * 0.3, r1 = R - 0.6 * u;
    const P: Pt[] = [[cx + Math.cos(a0) * r0, cy + Math.sin(a0) * r0], [cx + Math.cos(a0) * r1, cy + Math.sin(a0) * r1], [cx + Math.cos((a0 + a1) / 2) * r1, cy + Math.sin((a0 + a1) / 2) * r1], [cx + Math.cos(a1) * r1, cy + Math.sin(a1) * r1], [cx + Math.cos(a1) * r0, cy + Math.sin(a1) * r0]];
    const shrink = P.map(([x, y]) => [x + (cx - x) * 0.03, y + (cy - y) * 0.03] as Pt);
    p.push(c.path(wx, wy, ww, wh, poly(shrink), cols[i % cols.length]!, `Pane ${i + 1}`));
  }
  p.push(c.ellipse(wx + cx - R * 0.26, wy + cy - R * 0.26, R * 0.52, R * 0.52, mix(pal.accent2, '#ffffff', 0.55), 'Rose centre', { stroke: { c: lead, w: 0.8 * u } }));
  const lowY = cy + 1 * u, nV = 3, pw = (ww - 2.4 * u) / nV;
  for (let i = 0; i < nV; i++) for (let j = 0; j < 2; j++) {
    const ph = (wh - lowY - 1.6 * u) / 2;
    p.push(c.rect(wx + 0.8 * u + i * pw + 0.4 * u, wy + lowY + j * ph + 0.4 * u, pw - 0.8 * u, ph - 0.8 * u, cols[(i + j * 2 + 1) % cols.length]!, `Lower pane ${i * 2 + j + 1}`, { radius: 0.4 * u }));
  }
  an(group(c, p, 'Glass window'), E('fade', 200, 900), loop('breathe', 4200));
  an(c.ellipse(wx - ww * 0.3, wy + wh * 0.2, ww * 1.6, wh * 0.9, { t: 'radial', cx: 0.5, cy: 0.5, r: 0.5, stops: [{ o: 0, c: withAlpha(pal.accent2, 0.18) }, { o: 1, c: withAlpha(pal.accent2, 0) }] }, 'Light wash'), E('fade', 800, 900));
  const kk = tx(c, k.kicker, { x: g.M, y: wy + wh + 5 * u, w: g.w, size: 2.6 * u, name: 'Kicker', color: push(pal.accent, pal.bg), align: 'center', role: 'label', maxLines: 1 });
  an(kk, E('fade', 1000, 400));
  heads(c, k.quote ?? k.head, { x: g.M, w: g.w, y0: wy + wh + 10 * u, y1: g.bot - (k.author ? 9 * u : 4 * u), align: 'center', face: of(c, k.labels?.hf, 'garIt'), size: by(g, 6, 6.6, 7.6), delay: 1200, maxLines: 4, anchor: 'top' });
  an(tx(c, k.author, { x: g.M, y: g.bot - 7.4 * u, w: g.w, size: 2.6 * u, name: 'Attribution', color: pal.muted, align: 'center', role: 'label', maxLines: 1 }), E('fade', 2000, 400));
  sign(c, g, k.handle, { align: 'center', delay: 2300 });
  void rr; void circ; void frameD; void rrH;
  fin(c, k, 7500);
}

/** Unity circle: simple figures of many colours around a central light; interfaith or community message. */
export function o5Unity(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = geo(c, 7);
  c.bg(pal.bg);
  const kk = tx(c, k.kicker, { x: g.M, y: g.top, w: g.w, size: 2.6 * u, name: 'Kicker', color: push(pal.accent, pal.bg), align: 'center', role: 'label', maxLines: 1 });
  an(kk, E('fade', 0, 400));
  const D = by(g, 48, 58, 74) * u, cx = g.cx, cy = g.top + 6 * u + D / 2;
  an(c.ellipse(cx - D * 0.36, cy - D * 0.36, D * 0.72, D * 0.72, { t: 'radial', cx: 0.5, cy: 0.5, r: 0.5, stops: [{ o: 0, c: withAlpha(pal.accent2, 0.7) }, { o: 1, c: withAlpha(pal.accent2, 0) }] }, 'Centre glow'), E('pop', 200, 800), loop('breathe', 3600));
  const hd = D * 0.12;
  an(c.path(cx - hd / 2, cy - hd * 0.55, hd, hd * 1.4, flameD(hd, hd * 1.4), lin(180, '#fff3c4', '#ffb547', '#ff7a1a'), 'Centre flame'), E('pop', 500, 500), loop('pulse', 1600));
  const n = 10;
  const skins = ['#f2c9a0', '#c98e5d', '#8d5a3b', '#e8b48a', '#5c3a24', '#f0d2b4', '#a86b45', '#d9a074', '#7a4a2e', '#ecc29b'];
  const shirts = [pal.accent, pal.accent2, mix(pal.accent, '#ffffff', 0.35), mix(pal.accent2, '#000000', 0.2), mix(pal.accent, pal.accent2, 0.5)];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    const fw = D * 0.17, fh = fw * 1.25;
    const x = cx + Math.cos(a) * D * 0.42 - fw / 2, y = cy + Math.sin(a) * D * 0.42 - fh / 2;
    const p: Obj[] = [];
    p.push(c.path(x, y + fh * 0.48, fw, fh * 0.52, `M0 ${fh * 0.52}C0 ${fh * 0.12} ${fw * 0.2} 0 ${fw / 2} 0C${fw * 0.8} 0 ${fw} ${fh * 0.12} ${fw} ${fh * 0.52}Z`, shirts[i % shirts.length]!, `Figure body ${i + 1}`));
    p.push(c.ellipse(x + fw * 0.28, y + fh * 0.04, fw * 0.44, fw * 0.44, skins[i]!, `Figure head ${i + 1}`));
    an(group(c, p, `Figure ${i + 1}`), E('pop', 700 + i * 120, 400));
  }
  void personD;
  const hb = heads(c, k.head, { x: g.M, w: g.w, y0: cy + D / 2 + 5 * u, y1: g.bot - (k.date || k.place ? 12 * u : 5 * u), align: 'center', face: of(c, k.labels?.hf, 'dm'), size: by(g, 6.4, 7, 8), sub: k.sub, delay: 1900, maxLines: 3 });
  const det = [k.date, k.place].filter(Boolean).join('  ·  ');
  an(tx(c, det, { x: g.M, y: Math.min(hb.bottom + 3 * u, g.bot - 8 * u), w: g.w, size: 2.8 * u, name: 'Details', color: push(pal.accent, pal.bg), align: 'center', role: 'label', maxLines: 2 }), E('fade', 2300, 400));
  sign(c, g, k.handle, { align: 'center', delay: 2500 });
  fin(c, k, 7500);
}

/** Open book reflection: drawn open book with a ribbon, an original reflection line above, gathering details below. */
export function o5Reflect(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = geo(c, 7);
  c.bg(lin(180, pal.bg, pal.bg2));
  const kk = tx(c, k.kicker, { x: g.M, y: g.top, w: g.w, size: 2.6 * u, name: 'Kicker', color: push(pal.accent, pal.bg), align: 'center', role: 'label', maxLines: 1 });
  an(kk, E('fade', 0, 400));
  const bw = by(g, 56, 72, 84) * u, bh = bw * 0.42;
  const qb = heads(c, k.quote ?? k.head, { x: g.M + 2 * u, w: g.w - 4 * u, y0: g.top + 6 * u, y1: g.bot - bh - by(g, 22, 26, 34) * u, align: 'center', face: of(c, k.labels?.hf, 'lora'), size: by(g, 5.8, 6.4, 7.4), delay: 200, maxLines: 6, anchor: 'middle' });
  const bx = g.cx - bw / 2, byy = qb.bottom + by(g, 6, 8, 12) * u;
  const page = (w: number, h: number, right: boolean) => right
    ? `M0 ${h * 0.12}C${w * 0.3} 0 ${w * 0.7} 0 ${w} ${h * 0.06}V${h}C${w * 0.7} ${h * 0.92} ${w * 0.3} ${h * 0.92} 0 ${h}Z`
    : `M${w} ${h * 0.12}C${w * 0.7} 0 ${w * 0.3} 0 0 ${h * 0.06}V${h}C${w * 0.3} ${h * 0.92} ${w * 0.7} ${h * 0.92} ${w} ${h}Z`;
  const paper = pal.dark ? '#f6efe0' : '#ffffff';
  const p: Obj[] = [];
  p.push(c.path(bx - 1.5 * u, byy + 2 * u, bw + 3 * u, bh, rr(0, 0, bw + 3 * u, bh, 1.5 * u), mix(pal.accent, '#000000', 0.25), 'Book cover'));
  p.push(c.path(bx, byy, bw / 2, bh, page(bw / 2, bh, false), paper, 'Left page', { stroke: { c: withAlpha(pal.ink, 0.15), w: 0.2 * u } }));
  p.push(c.path(bx + bw / 2, byy, bw / 2, bh, page(bw / 2, bh, true), paper, 'Right page', { stroke: { c: withAlpha(pal.ink, 0.15), w: 0.2 * u } }));
  let lines = '';
  for (let i = 0; i < 5; i++) {
    const y = bh * (0.3 + i * 0.12);
    lines += rr(bw * 0.06, y, bw * 0.36, 0.35 * u, 0.2 * u) + rr(bw * 0.58, y, bw * (i === 4 ? 0.2 : 0.36), 0.35 * u, 0.2 * u);
  }
  p.push(c.path(bx, byy, bw, bh, lines, withAlpha(pal.ink, 0.18), 'Text lines'));
  p.push(c.path(bx + bw * 0.62, byy + bh * 0.04, 3 * u, bh * 1.06, `M0 0H${3 * u}V${bh * 1.06}L${1.5 * u} ${bh * 0.98}L0 ${bh * 1.06}Z`, pal.accent, 'Ribbon'));
  an(group(c, p, 'Open book'), E('rise', 800, 800));
  const hb = heads(c, k.quote ? k.head : k.sub, { x: g.M, w: g.w, y0: byy + bh + 6 * u, y1: g.bot - (k.handle ? 9 * u : 4 * u), align: 'center', face: of(c, k.labels?.hf2, 'cinzel'), size: by(g, 4.4, 4.8, 5.4), sub: [k.date, k.time, k.place].filter(Boolean).join('  ·  ') || null, delay: 1500, maxLines: 2 });
  void hb;
  if (k.cta) cta(c, k.cta, g.cx, g.bot - 11 * u, { anchor: 'center', delay: 2200 });
  sign(c, g, k.handle, { align: 'center', delay: 2400 });
  fin(c, k, 7500);
}
