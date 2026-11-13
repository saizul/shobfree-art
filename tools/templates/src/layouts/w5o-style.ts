/** W5-O fashion posts / stories (1:1, 4:5, 9:16): runway show, sewing pattern pieces, dress form + alterations list, outfit formula, vertical word editorial. Original drawings, photos only from the CC0 set. */
import type { Ctx } from '../kit.ts';
import { lin, rad } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Obj } from '@art/schema';
import {
  E, an, loop, T, mix, withAlpha, rr, poly, dashes, arrowD,
  geo, by, fin, rd, rdAll, push, tx, pill, of, OF, heads, sign, group, line, frame, cta, curve, shiftSince, bottomSince, type Pt,
} from './w5o-kit.ts';

/** Runway: spotlight cones over a perspective catwalk, show title on a backdrop, date / venue on the runway edges. */
export function o5Runway(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = geo(c, 7);
  const bg = pal.dark ? pal.bg : mix(pal.ink, pal.bg, 0.1);
  c.bg(lin(180, mix(bg, '#000000', 0.2), bg));
  const floorY = H * by(g, 0.56, 0.58, 0.62);
  // spotlights
  for (const [i, fx] of [[0, 0.22], [1, 0.5], [2, 0.78]] as const) {
    const topX = W * fx, spread = W * 0.2;
    an(c.path(0, 0, W, floorY + 4 * u, poly([[topX - 1.5 * u, 0], [topX + 1.5 * u, 0], [W * 0.5 + (fx - 0.5) * W * 0.4 + spread / 2, floorY + 4 * u], [W * 0.5 + (fx - 0.5) * W * 0.4 - spread / 2, floorY + 4 * u]]), { t: 'linear', angle: 180, stops: [{ o: 0, c: withAlpha('#ffffff', 0.22) }, { o: 1, c: withAlpha('#ffffff', 0.02) }] }, `Spotlight ${i + 1}`), E('fade', 200 + i * 250, 700), loop('breathe', 3000 + i * 400));
  }
  // runway
  const rwTop = W * 0.16, rwBot = W * 0.8;
  const runway = poly([[g.cx - rwTop / 2, floorY], [g.cx + rwTop / 2, floorY], [g.cx + rwBot / 2, H], [g.cx - rwBot / 2, H]]);
  an(c.path(0, 0, W, H, runway, lin(180, mix(pal.accent, '#ffffff', 0.1), mix(pal.accent, '#000000', 0.25)), 'Runway'), E('rise', 0, 700));
  const centre: Pt[] = [[g.cx, floorY + 2 * u], [g.cx, H]];
  an(c.path(0, 0, W, H, dashes(centre, 3 * u, 2.4 * u, 0.5 * u), withAlpha('#ffffff', 0.5), 'Runway centre line'), E('wipe', 600, 700));
  // edge lights
  let d = '';
  for (let i = 0; i < 8; i++) {
    const t = i / 7, y = floorY + t * (H - floorY) * 0.96, half = (rwTop + (rwBot - rwTop) * t) / 2, r = (0.5 + t * 0.8) * u;
    d += `M${g.cx - half - r * 3} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z` + `M${g.cx + half + r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
  }
  an(c.path(0, 0, W, H, d, withAlpha(pal.accent2, 0.9), 'Edge lights'), E('fade', 900, 500), loop('pulse', 1600));
  const ink = '#ffffff';
  const kk = tx(c, k.kicker, { x: g.M, y: g.top, w: g.w, size: 2.6 * u, name: 'Kicker', color: rd(bg, pal.accent2, 3), align: 'center', role: 'label', maxLines: 1 });
  an(kk, E('fade', 100, 400));
  heads(c, k.head, { x: g.M, w: g.w, y0: g.top + 5 * u, y1: floorY - 11 * u, align: 'center', face: of(c, k.labels?.hf, 'bodoni'), size: by(g, 10, 11, 12), color: ink, sub: k.sub, subColor: '#e5e7eb', delay: 300, maxLines: 3, anchor: 'middle' });
  const det = [k.date, k.place].filter(Boolean).join('  ·  ');
  const dl = tx(c, det, { x: g.M, y: floorY - 7.5 * u, w: g.w, size: 2.8 * u, name: 'Date and venue', color: ink, align: 'center', role: 'label', maxLines: 1, extra: { bgBox: { c: withAlpha('#000000', 0.55), pad: 0.8 * u, radius: 0.6 * u } } });
  an(dl, E('rise', 1500, 500));
  const hd = tx(c, k.handle, { x: g.M, y: g.bot - 3.4 * u, w: g.w, size: 2.5 * u, name: 'Handle', color: ink, align: 'center', role: 'label', maxLines: 1, extra: { bgBox: { c: withAlpha('#000000', 0.55), pad: 0.6 * u, radius: 0.5 * u } } });
  an(hd, E('fade', 2100, 400));
  fin(c, k, 7000);
}

/** Sewing pattern: kraft paper, dashed pattern pieces with cut labels and grain arrows, a tape measure strip. */
export function o5Pattern(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = geo(c, 7);
  const paper = pal.dark ? '#d9c4a0' : mix('#e9d7b5', pal.bg, 0.25);
  c.bg(paper);
  const ink = rd(paper, pal.ink);
  // tape measure along the left edge
  const tw = 6 * u;
  an(c.rect(0, 0, tw, H, '#f3d14b', 'Tape measure'), E('drop', 0, 600));
  let ticks = '';
  for (let y = 0, i = 0; y < H; y += 1.5 * u, i++) ticks += rr(0, y, i % 4 ? 1.6 * u : 3 * u, 0.25 * u, 0);
  an(c.path(0, 0, tw, H, ticks, '#3b2f1a', 'Tape ticks'), E('drop', 0, 600));
  const x0 = tw + g.M * 0.8, w0 = W - x0 - g.M;
  const kk = tx(c, k.kicker, { x: x0, y: g.top, w: w0, size: 2.6 * u, name: 'Kicker', color: push(pal.accent, paper), role: 'label', maxLines: 1 });
  an(kk, E('fade', 100, 400));
  const hb = heads(c, k.head, { x: x0, w: w0, y0: g.top + 5 * u, y1: g.top + by(g, 24, 28, 36) * u, face: of(c, k.labels?.hf, 'dm'), size: by(g, 7.6, 8.2, 9.2), color: ink, sub: k.sub, subColor: ink, delay: 200, maxLines: 3 });
  // pattern pieces
  const zy0 = hb.bottom + 4 * u, zy1 = g.bot - by(g, 16, 20, 26) * u;
  const zh = zy1 - zy0, zw = w0;
  const pc = withAlpha(pal.accent, 0.85);
  const piece = (pts: Pt[], x: number, y: number, s: number, name: string, label: string, delay: number) => {
    const P = pts.map(([a, b]) => [x + a * s, y + b * s] as Pt);
    const closed = [...P, P[0]!];
    const p: Obj[] = [];
    p.push(c.path(0, 0, W, H, poly(P), withAlpha('#ffffff', 0.35), `${name} fill`));
    p.push(c.path(0, 0, W, H, dashes(closed, 1.6 * u, 1 * u, 0.4 * u), pc, `${name} outline`));
    const cx = P.reduce((a, q) => a + q[0], 0) / P.length, cy = P.reduce((a, q) => a + q[1], 0) / P.length;
    p.push(c.path(cx - 0.3 * u, cy - s * 0.18, 0.6 * u, s * 0.28, rr(0, 0, 0.6 * u, s * 0.28, 0.2 * u), withAlpha(ink, 0.6), `${name} grain line`));
    p.push(T(c, label, { x: cx - s * 0.3, y: cy + s * 0.12, w: s * 0.6, size: 2.4 * u, role: 'label', name: `${name} label`, color: ink, align: 'center', maxLines: 2 }));
    an(group(c, p, name), E('pop', delay, 600));
  };
  const s1 = Math.min(zw * 0.55, zh * 0.95);
  // bodice (front) and sleeve
  piece([[0.1, 0], [0.42, 0], [0.5, 0.12], [0.62, 0.1], [0.72, 0.3], [0.7, 1], [0, 1], [0, 0.22]], x0, zy0 + (zh - s1) / 2, s1, 'Bodice piece', k.labels?.p1 ?? 'Front, cut 1', 700);
  const s2 = Math.min(zw * 0.42, zh * 0.62);
  piece([[0.5, 0], [0.95, 0.38], [0.85, 1], [0.15, 1], [0.05, 0.38]], x0 + zw - s2, zy0 + (zh - s2) * 0.25, s2, 'Sleeve piece', k.labels?.p2 ?? 'Sleeve, cut 2', 1000);
  an(c.icon('lucide:scissors', x0 + zw - 9 * u, zy0 + zh - 9 * u, 8 * u, push(pal.accent, paper, 3), 'Scissors'), E('pop', 1400, 500), loop('wobble', 2200));
  // details
  const det = [k.date, k.time, k.place].filter(Boolean).join('  ·  ');
  const dt = tx(c, det, { x: x0, y: zy1 + 3 * u, w: w0, size: 2.9 * u, name: 'Details', color: ink, face: { ...c.fp.body, weight: 700 }, maxLines: 2 });
  an(dt, E('fade', 1700, 400));
  if (k.cta) cta(c, k.cta, x0, (dt ? dt.y + dt.h : zy1) + 2.4 * u, { delay: 2100 });
  sign(c, g, k.handle, { x: x0, w: w0, delay: 2300, color: ink, align: 'right' });
  fin(c, k, 7000);
}

/** Dress form with a draped tape measure next to an alterations price list. */
export function o5DressForm(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = geo(c, 7);
  c.bg(lin(180, pal.bg, pal.bg2));
  const kk = tx(c, k.kicker, { x: g.M, y: g.top, w: g.w, size: 2.6 * u, name: 'Kicker', color: push(pal.accent, pal.bg), role: 'label', maxLines: 1 });
  an(kk, E('fade', 0, 400));
  const hb = heads(c, k.head, { x: g.M, w: g.w, y0: g.top + 5 * u, y1: g.top + by(g, 22, 26, 32) * u, face: of(c, k.labels?.hf, 'playIt'), size: by(g, 8, 8.6, 9.6), sub: k.sub, delay: 150, maxLines: 3 });
  // dress form on the left (story: centred on top)
  const fh = g.story ? 52 * u : Math.min(g.bot - hb.bottom - 6 * u, by(g, 56, 74, 60) * u), fw = fh * 0.56;
  const fx = g.story ? g.cx - fw / 2 : g.M, fy = hb.bottom + 4 * u;
  const torso = (w: number, h: number) => `M${w * 0.18} 0H${w * 0.82}C${w * 0.95} ${h * 0.05} ${w} ${h * 0.12} ${w * 0.96} ${h * 0.22}C${w * 0.86} ${h * 0.36} ${w * 0.8} ${h * 0.42} ${w * 0.84} ${h * 0.5}C${w * 0.92} ${h * 0.6} ${w * 0.9} ${h * 0.66} ${w * 0.8} ${h * 0.7}H${w * 0.2}C${w * 0.1} ${h * 0.66} ${w * 0.08} ${h * 0.6} ${w * 0.16} ${h * 0.5}C${w * 0.2} ${h * 0.42} ${w * 0.14} ${h * 0.36} ${w * 0.04} ${h * 0.22}C0 ${h * 0.12} ${w * 0.05} ${h * 0.05} ${w * 0.18} 0Z`;
  const p: Obj[] = [];
  p.push(c.rect(fx + fw * 0.47, fy + fh * 0.68, fw * 0.06, fh * 0.26, mix(pal.ink, pal.bg, 0.35), 'Stand pole'));
  p.push(c.path(fx + fw * 0.2, fy + fh * 0.93, fw * 0.6, fh * 0.07, poly([[fw * 0.3, 0], [fw * 0.6, fh * 0.07], [0, fh * 0.07]]), mix(pal.ink, pal.bg, 0.35), 'Stand base'));
  p.push(c.path(fx, fy, fw, fh, torso(fw, fh), lin(90, mix(pal.accent, '#ffffff', 0.25), pal.accent, mix(pal.accent, '#000000', 0.2)), 'Dress form'));
  p.push(c.rect(fx + fw * 0.4, fy - fh * 0.04, fw * 0.2, fh * 0.05, mix(pal.ink, pal.bg, 0.35), 'Neck cap', { radius: fh * 0.02 }));
  const tape = curve([[fw * 0.05, fh * 0.18], [fw * 0.3, fh * 0.26], [fw * 0.6, fh * 0.2], [fw * 0.78, fh * 0.34], [fw * 0.72, fh * 0.56], [fw * 0.86, fh * 0.74]]);
  p.push(line(c, fx, fy, fw, fh, tape, '#f3d14b', 1.6 * u, 'Tape measure'));
  an(group(c, p, 'Dress form group'), E('rise', 400, 800));
  // price list
  const lx = g.story ? g.M : fx + fw + 5 * u, lw = g.story ? g.w : W - g.M - lx;
  let y = g.story ? fy + fh + 5 * u : fy + 2 * u;
  const rows0 = (k.items ?? []).slice(0, g.story ? 6 : g.tall ? 6 : 4);
  const yStop = g.bot - (k.handle ? 7 * u : 2 * u) - (k.cta ? 9 * u : 0);
  rows0.forEach((r, i) => {
    if (y + 5 * u > yStop) return;
    const [name, price] = r.split('|');
    const nt = T(c, name ?? '', { x: lx, y, w: lw - 14 * u, size: by(g, 3, 3.2, 3.6) * u, name: `Service ${i + 1}`, color: pal.ink, maxLines: 2 });
    const pt = T(c, price ?? '', { x: lx + lw - 13 * u, y, w: 13 * u, size: by(g, 3, 3.2, 3.6) * u, name: `Price ${i + 1}`, color: push(pal.accent, pal.bg), align: 'right', face: { ...c.fp.body, weight: 800 }, maxLines: 1 });
    const ry = Math.max(nt.y + nt.h, pt.y + pt.h) + 1.4 * u;
    const rl = c.path(lx, ry, lw, 0.4 * u, dashes([[0, 0.2 * u], [lw, 0.2 * u]], 0.8 * u, 0.6 * u, 0.25 * u), withAlpha(pal.ink, 0.35), `Leader ${i + 1}`);
    an([nt, pt, rl], E('fade', 1100 + i * 200, 400));
    y = ry + 2 * u;
  });
  if (k.cta) cta(c, k.cta, lx, Math.min(y + 1 * u, g.bot - 13 * u), { delay: 2300 });
  sign(c, g, k.handle, { delay: 2400, align: g.story ? 'center' : 'right' });
  fin(c, k, 7000);
}

/** Outfit formula: item + item + item = look, with icon cards and a highlighted result card. */
export function o5Formula(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = geo(c, 7);
  c.bg(pal.bg);
  an(c.ellipse(-W * 0.2, H * 0.55, W * 0.7, W * 0.7, withAlpha(pal.accent2, 0.3), 'Blob left'), E('pop', 0, 800), loop('breathe', 4200));
  an(c.ellipse(W * 0.6, -W * 0.15, W * 0.55, W * 0.55, withAlpha(pal.accent, 0.12), 'Blob right'), E('pop', 100, 800));
  const kk = tx(c, k.kicker, { x: g.M, y: g.top, w: g.w, size: 2.6 * u, name: 'Kicker', color: push(pal.accent, pal.bg), align: 'center', role: 'label', maxLines: 1 });
  an(kk, E('fade', 100, 400));
  const hb = heads(c, k.head, { x: g.M, w: g.w, y0: g.top + 5 * u, y1: g.top + by(g, 20, 24, 30) * u, align: 'center', face: of(c, k.labels?.hf, 'josefin'), size: by(g, 7.4, 8, 9), delay: 200, maxLines: 2 });
  const items = (k.items ?? []).slice(0, 3);
  const icons = k.icons ?? ['lucide:shirt', 'lucide:shopping-bag', 'lucide:glasses'];
  const vertical = g.story;
  const surf = pal.surface;
  const card = (x: number, y: number, w: number, h: number, i: number, s: string) => {
    const p: Obj[] = [c.rect(x, y, w, h, surf, `Item card ${i + 1}`, { radius: 2.4 * u, shadow: { c: withAlpha('#000000', 0.1), x: 0, y: 0.8 * u, blur: 2.6 * u } })];
    const D = Math.min(w, h) * 0.46;
    const disc = mix(i % 2 ? pal.accent2 : pal.accent, surf, 0.8);
    p.push(c.ellipse(x + w / 2 - D / 2, y + h * 0.12, D, D, disc, `Item disc ${i + 1}`));
    p.push(c.icon(icons[i] ?? 'lucide:shirt', x + w / 2 - D * 0.28, y + h * 0.12 + D * 0.22, D * 0.56, push(pal.accent, disc, 3), `Item icon ${i + 1}`));
    p.push(T(c, s, { x: x + 1.5 * u, y: y + h * 0.12 + D + 2 * u, w: w - 3 * u, size: by(g, 2.8, 3, 3.4) * u, name: `Item ${i + 1}`, color: pal.ink, align: 'center', face: { ...c.fp.body, weight: 700 }, maxLines: 2, maxH: h - D - h * 0.12 - 3 * u }));
    an(group(c, p, `Item ${i + 1} group`), E('pop', 700 + i * 350, 500));
  };
  const op = (x: number, y: number, s: string, i: number) => {
    const t = T(c, s, { x: x - 4 * u, y: y - 4 * u, w: 8 * u, size: 6 * u, name: `Operator ${i + 1}`, color: push(pal.accent, pal.bg, 3), align: 'center', face: OF.jost(), maxLines: 1 });
    t.y = Math.round(y - t.h / 2);
    an(t, E('pop', 850 + i * 350, 400));
  };
  const markF = c.page.objects.length;
  const y0 = hb.bottom + by(g, 5, 7, 6) * u;
  const resH = by(g, 18, 20, 22) * u;
  const y1 = g.bot - resH - by(g, 6, 8, 8) * u - (k.handle ? 4 * u : 0);
  if (vertical) {
    const ch = (y1 - y0 - 2 * 7 * u) / 3, cw = g.w * 0.72;
    items.forEach((s, i) => { card(g.cx - cw / 2, y0 + i * (ch + 7 * u), cw, ch, i, s); if (i < items.length - 1) op(g.cx, y0 + i * (ch + 7 * u) + ch + 3.5 * u, '+', i); });
  } else {
    const gap = 6 * u, cw = (g.w - 2 * gap) / 3, ch = Math.min(y1 - y0, cw * by(g, 1.25, 1.5, 1.5));
    const yy = y0 + (y1 - y0 - ch) / 2;
    items.forEach((s, i) => { card(g.M + i * (cw + gap), yy, cw, ch, i, s); if (i < items.length - 1) op(g.M + (i + 1) * cw + i * gap + gap / 2, yy + ch / 2, '+', i); });
  }
  const lastCard = bottomSince(c, markF);
  const ry = Math.min(y1 + by(g, 6, 8, 8) * u, lastCard + by(g, 9, 10, 10) * u);
  op(g.cx, ry - by(g, 3, 4, 4) * u, '=', 2);
  const rp: Obj[] = [c.rect(g.M, ry, g.w, resH, pal.accent, 'Result card', { radius: 2.4 * u })];
  const rt = T(c, k.sub ?? '', { x: g.M + 4 * u, y: 0, w: g.w - 8 * u, size: by(g, 5.4, 5.8, 6.4) * u, name: 'Result', color: pal.onAccent, align: 'center', face: of(c, k.labels?.hf, 'josefin'), maxLines: 2, maxH: resH - 4 * u });
  rt.y = Math.round(ry + (resH - rt.h) / 2);
  rp.push(rt);
  an(group(c, rp, 'Result group'), E('stomp', 2000, 500), loop('pulse', 2000));
  const freeF = g.bot - (k.handle ? 5 * u : 1 * u) - bottomSince(c, markF);
  if (freeF > 2 * u) shiftSince(c, markF, freeF / 2);
  sign(c, g, k.handle, { align: 'center', delay: 2400 });
  void arrowD;
  fin(c, k, 7000);
}

/** Vertical word editorial: an oversized rotated word on the left edge, tall photo, caption and price. */
export function o5Vertical(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = geo(c, 6);
  c.bg(pal.bg);
  const stripW = by(g, 20, 20, 22) * u;
  an(c.rect(0, 0, stripW, H, pal.accent, 'Word strip'), E('wipe', 0, 700));
  const word = T(c, k.labels?.word ?? k.kicker ?? 'New season', { x: 0, y: 0, w: H * 0.9, size: stripW * 0.62, name: 'Vertical word', color: pal.onAccent, align: 'center', face: of(c, k.labels?.wf, 'bebas'), maxLines: 1 });
  word.x = Math.round(stripW / 2 - word.w / 2);
  word.y = Math.round(H / 2 - word.h / 2);
  word.rot = -90;
  an(word, E('fade', 300, 700));
  const x0 = stripW + 5 * u, w0 = W - x0 - g.M;
  const ph = by(g, 50, 66, 92) * u;
  const py = g.top + 1 * u;
  an(frame(c, x0, py, w0, ph, by(g, 0, 1, 1) ? 'arch' : 'rect', k.labels?.photo ?? 'fashion', { name: 'Fashion photo' }), E('rise', 500, 700));
  const hb = heads(c, k.head, { x: x0, w: w0, y0: py + ph + 3 * u, y1: g.bot - (k.price ? 10 * u : 4 * u), face: of(c, k.labels?.hf, 'bodoniIt'), size: by(g, 6.2, 7, 8), sub: k.sub, delay: 900, maxLines: 3 });
  const pr = k.price ? pill(c, k.price, x0, Math.min(hb.bottom + 2 * u, g.bot - 7 * u), pal.ink, { size: 2.6 * u, color: pal.bg }) : null;
  an(pr, E('pop', 1600, 400));
  sign(c, g, k.handle, { x: x0, w: w0, align: 'right', delay: 2000, y: g.bot - 3 * u });
  void rad; void rdAll; void OF;
  fin(c, k, 6500);
}
