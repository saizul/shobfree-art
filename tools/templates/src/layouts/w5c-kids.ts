/** W5-C animated posts: kids + nonprofit (1:1 and 4:5). Original drawings: toy blocks, crayon scribbles, rocket trail, storybook, goal bar, people ring, impact tiles, water drop. */
import type { Ctx } from '../kit.ts';
import { lin, rad } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Obj } from '@art/schema';
import * as A from '../art.ts';
import {
  E, an, loop, timing, done, T, hf, F, mix, withAlpha, contrast, rr, circ, poly, twinkle, dashes, curvePts, heartD,
  pf, group, line, curve, kick, foot, heads, cta, badgeIcon, inkOn, dropD, type Pt,
} from './w5c-kit.ts';

const inkS = (c: Ctx, bg: string) => (contrast(c.pal.ink, bg) >= 4.5 ? c.pal.ink : inkOn(c, bg));
/** Row of info chips (date / time / place), centred or left. */
function infoRow(c: Ctx, items: (string | undefined)[], x0: number, y: number, o: { center?: boolean; delay?: number; bg?: string; color?: string } = {}) {
  const list = items.filter(Boolean) as string[];
  const u = c.u;
  const out: Obj[][] = [];
  let x = x0;
  for (const s of list) {
    const t = T(c, s, { x: 0, y: 0, w: c.W * 0.8, size: 2.6 * u, role: 'label', name: `Info ${out.length + 1}`, color: o.color ?? inkS(c, o.bg ?? c.pal.surface), maxLines: 1 });
    c.hug(t);
    const r = c.rect(x, y, t.w + 3.2 * u, t.h + 1.8 * u, o.bg ?? c.pal.surface, `Info chip ${out.length + 1}`, { radius: (t.h + 1.8 * u) / 2 });
    c.front(t);
    t.x = Math.round(x + 1.6 * u); t.y = Math.round(y + 0.9 * u);
    out.push([r, t]);
    x += r.w + 1.6 * u;
  }
  const tot = x - 1.6 * u - x0;
  if (o.center) for (const p of out) for (const ob of p) ob.x = Math.round((ob.x + (c.W - tot) / 2 - x0) * 100) / 100;
  out.forEach((p, i) => an(p, E('pop', (o.delay ?? 2000) + i * 180, 450)));
  return out.length ? y + out[0]![0]!.h : y;
}

/* ================= kids ================= */

/** Toy blocks with letters drop and bounce; headline, info chips, CTA. */
export function p5Blocks(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const g = pf(c);
  c.bg(lin(180, pal.bg, pal.bg2));
  an(c.path(0, 0, W, H, A.confetti(W, H, r, 40, 1.2 * u), withAlpha(pal.accent2, 0.45), 'Confetti'), E('fade', 0, 700));
  const letters = (k.labels?.letters ?? 'ABC').split('');
  const S = 19 * u, gap = 3 * u, tot = letters.length * S + (letters.length - 1) * gap, x0 = W / 2 - tot / 2, y0 = g.M + 6 * u;
  const cols = [pal.accent, pal.accent2, k.labels?.c3 ?? '#3fae5a', '#3d8bd9'];
  const rots = [-7, 5, -3, 6];
  letters.forEach((L, i) => {
    const col = cols[i % cols.length]!;
    const x = x0 + i * (S + gap), y = y0 + (i % 2 ? 3 * u : 0);
    const p: Obj[] = [c.rect(x, y, S, S, mix(col, '#000000', 0.22), `Block side ${i + 1}`, { radius: 2 * u })];
    p.push(c.rect(x, y, S, S - 1.6 * u, col, `Block ${i + 1}`, { radius: 2 * u }));
    p.push(c.rect(x + 2 * u, y + 2 * u, S - 4 * u, S - 5.6 * u, { t: 'none' }, `Block inset ${i + 1}`, { radius: 1.4 * u, stroke: { c: withAlpha('#ffffff', 0.55), w: 0.35 * u } }));
    const t = T(c, L, { x: x + 2 * u, y: 0, w: S - 4 * u, size: 12 * u, name: `Block letter ${i + 1}`, color: inkOn(c, col), face: F('lilita-one', 400, { lineH: 1.0 }), align: 'center', maxLines: 1 });
    t.y = Math.round(y + (S - 1.6 * u - t.h) / 2);
    p.push(t);
    const gr = group(c, p, `Toy block ${i + 1}`);
    void rots;
    an(gr, E('drop', i * 250, 800, 'bounce-out'), i === 1 ? loop('hop', 1600) : undefined);
  });
  const ty = y0 + S + 9 * u;
  kick(c, k.kicker, g.M, ty, g.w, pal.accent, { align: 'center', delay: 900 });
  const hb = heads(c, k.head, { x: g.M, w: g.w, y0: ty + 4.5 * u, y1: H - g.M - 18 * u, face: hf(c, k.labels?.hf, 'fredoka'), align: 'center', sub: k.sub, size: 8.5, delay: 1100 });
  const iy = infoRow(c, [k.date, k.time, k.place], g.M, hb.bottom + 4 * u, { center: true, delay: 2000 });
  cta(c, k.cta, W / 2, Math.min(iy + 3 * u, H - g.M - 6 * u), { anchor: 'center', delay: 2700 });
  timing(c, 7000);
  done(c);
}

/** Crayon scribbles draw across; marker headline; crayons pop in a corner. */
export function p5Crayon(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const g = pf(c);
  c.bg(pal.bg);
  const cols = (k.labels?.cols ?? '#ef476f,#ffd166,#06d6a0,#118ab2').split(',');
  cols.slice(0, 3).forEach((col, i) => {
    const pts: Pt[] = [];
    const y = [H * 0.045, H * 0.88, H * 0.95][i]!;
    for (let j = 0; j <= 8; j++) pts.push([(j / 8) * W * (0.9 + r() * 0.1), y + (j % 2 ? -1 : 1) * (2 + r() * 4) * u]);
    an(line(c, 0, 0, W, H, curve(pts), withAlpha(col, 0.85), 1.8 * u, `Scribble ${i + 1}`), E('wipe', i * 300, 900));
  });
  const spiral: Pt[] = [];
  for (let t = 0; t < 26; t++) { const a = t * 0.55, rr0 = 1.2 * u + t * 0.42 * u; spiral.push([W - g.M - 14 * u + Math.cos(a) * rr0, g.M + 16 * u + Math.sin(a) * rr0]); }
  an(line(c, 0, 0, W, H, curve(spiral), cols[3] ?? pal.accent, 1.1 * u, 'Spiral doodle'), E('wipe', 700, 900), loop('spin', 9000));
  kick(c, k.kicker, g.M, g.M + 6 * u, g.w * 0.62, pal.accent, { delay: 500, face: F('caveat', 700, { lineH: 1.0, scale: 1.3 }), size: 4.5 * u });
  const hb = heads(c, k.head, { x: g.M, w: g.w * 0.72, y0: g.M + 13 * u, y1: H * (g.tall ? 0.6 : 0.58), face: hf(c, k.labels?.hf, 'marker'), sub: k.sub, size: 9.5, delay: 800 });
  const iy = infoRow(c, [k.date, k.time, k.place], g.M, hb.bottom + 4 * u, { delay: 1900 });
  cta(c, k.cta, g.M, Math.min(iy + 3 * u, H - g.M - 14 * u), { delay: 2500 });
  const cw = 4.4 * u, chh = 24 * u;
  cols.forEach((col, i) => {
    const x = W - g.M - 26 * u + i * 6 * u, y = H - g.M - chh - 6 * u + (i % 2) * 2 * u;
    const p: Obj[] = [c.rect(x, y + 4 * u, cw, chh - 4 * u, col, `Crayon ${i + 1}`, { radius: 0.6 * u }), c.path(x, y, cw, 4.4 * u, poly([[cw * 0.5, 0], [cw, 4.4 * u], [0, 4.4 * u]]), mix(col, '#000000', 0.12), `Crayon tip ${i + 1}`), c.rect(x, y + 8 * u, cw, 2 * u, withAlpha('#000000', 0.18), `Crayon band ${i + 1}`)];
    const gr = group(c, p, `Crayon ${i + 1} group`);
    an(gr, E('rise', 1200 + i * 150, 600));
  });
  foot(c, k.handle, { delay: 2800, w: g.w * 0.6, y: H - g.M - 12 * u });
  timing(c, 7000);
  done(c);
}

/** Rocket rises along a dashed trail between planets; headline + CTA. */
export function p5Rocket(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const g = pf(c);
  const top = pal.dark ? pal.bg : '#13235b', bot = pal.dark ? pal.bg2 : '#2b3f8f';
  c.bg(lin(180, top, bot));
  let field = '';
  for (let i = 0; i < 40; i++) field += circ(r() * W, r() * H, (0.15 + r() * 0.25) * u);
  an(c.path(0, 0, W, H, field, withAlpha('#ffffff', 0.6), 'Stars'), E('fade', 0, 700));
  an(c.ellipse(-10 * u, H - 18 * u, 30 * u, 30 * u, rad(0.4, 0.35, 0.8, '#ffb4a2', '#e5687a'), 'Planet A'), E('rise', 200, 800));
  an(c.ellipse(W - g.M - 12 * u, g.M, 12 * u, 12 * u, rad(0.4, 0.35, 0.8, '#b8f2e6', '#3fb5a3'), 'Planet B'), E('pop', 400));
  const rx = W - g.M - 22 * u, ry = H * (g.tall ? 0.5 : 0.44);
  const trail = curvePts([g.M + 6 * u, H - 4 * u], [W * 0.45, H * 0.98], [rx - 2 * u, ry + 32 * u], 30);
  an(c.path(0, 0, W, H, dashes(trail, 2.4 * u, 1.8 * u, 0.6 * u), withAlpha('#ffffff', 0.7), 'Dashed trail'), E('wipe', 500, 1100));
  const rw = 14 * u, rh = 30 * u;
  const body = `M${rw / 2} 0C${rw * 1.05} ${rh * 0.22} ${rw} ${rh * 0.62} ${rw * 0.82} ${rh * 0.82}H${rw * 0.18}C0 ${rh * 0.62} ${-rw * 0.05} ${rh * 0.22} ${rw / 2} 0Z`;
  const p: Obj[] = [];
  const flame = c.path(rx + rw * 0.28, ry + rh * 0.8, rw * 0.44, rh * 0.3, dropD(rw * 0.44, rh * 0.3), lin(0, '#ffd166', '#ff7b39'), 'Flame', { rot: 180 });
  p.push(c.path(rx - rw * 0.25, ry + rh * 0.52, rw * 1.5, rh * 0.36, poly([[0, rh * 0.36], [rw * 0.3, 0], [rw * 0.36, rh * 0.3]]) + poly([[rw * 1.5, rh * 0.36], [rw * 1.2, 0], [rw * 1.14, rh * 0.3]]), pal.accent2 ?? '#ef476f', 'Fins'));
  p.push(c.path(rx, ry, rw, rh, body, lin(90, '#dfe6f2', '#ffffff', '#c3cde0'), 'Rocket body'));
  p.push(c.ellipse(rx + rw * 0.28, ry + rh * 0.3, rw * 0.44, rw * 0.44, '#4cc9f0', 'Window', { stroke: { c: '#6b7a99', w: 0.6 * u } }));
  p.push(c.path(rx + rw * 0.18, ry, rw * 0.64, rh * 0.16, `M${rw * 0.32} 0C${rw * 0.5} ${rh * 0.06} ${rw * 0.6} ${rh * 0.12} ${rw * 0.64} ${rh * 0.16}H0C${rw * 0.04} ${rh * 0.12} ${rw * 0.14} ${rh * 0.06} ${rw * 0.32} 0Z`, pal.accent, 'Nose'));
  const rk = group(c, p, 'Rocket');
  flame.rot = 180;
  an(rk, E('rise', 900, 900), loop('hop', 1800));
  an(flame, E('fade', 1500), loop('pulse', 500));
  for (let i = 0; i < 4; i++) { const s = (2 + r() * 2) * u; an(c.path(W * 0.6 + r() * W * 0.32, g.M + r() * H * 0.3, s, s, twinkle(s), '#fff3c4', `Twinkle ${i + 1}`), E('pop', 600 + i * 150), loop('breathe', 1600 + i * 300)); }
  const acc = contrast(pal.accent, top) >= 3 ? pal.accent : '#ffd166';
  kick(c, k.kicker, g.M, g.M, g.w * 0.62, acc, { delay: 1300 });
  const hb = heads(c, k.head, { x: g.M, w: g.w * 0.62, y0: g.M + 5 * u, y1: H * (g.tall ? 0.56 : 0.54), face: hf(c, k.labels?.hf, 'fredoka'), color: '#ffffff', sub: k.sub, subColor: '#d9e2ff', size: 9, delay: 1500 });
  cta(c, k.cta, g.M, hb.bottom + 3.5 * u, { delay: 2600, bg: acc, color: inkOn(c, acc) });
  timing(c, 7000);
  done(c);
}

/** Open storybook with stars and a moon popping out above it. */
export function p5Book(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const g = pf(c);
  c.bg(rad(0.5, 0.75, 0.9, mix(pal.bg2, pal.accent2, 0.2), pal.bg));
  kick(c, k.kicker, g.M, g.M, g.w, pal.accent, { align: 'center', delay: 0 });
  const bw = g.w * 0.8, bh = bw * 0.36, bx = W / 2 - bw / 2, by = H - g.M - bh - 12 * u;
  heads(c, k.head, { x: g.M, w: g.w, y0: g.M + 5 * u, y1: Math.min(H * (g.tall ? 0.4 : 0.34), by - 33 * u), face: hf(c, k.labels?.hf, 'shrikhand'), align: 'center', sub: k.sub, size: 8, delay: 200, maxLines: 2 });
  const page = (left: boolean) => left
    ? `M${bw / 2} ${bh * 0.12}C${bw * 0.36} 0 ${bw * 0.14} 0 0 ${bh * 0.08}V${bh}C${bw * 0.14} ${bh * 0.92} ${bw * 0.36} ${bh * 0.92} ${bw / 2} ${bh}Z`
    : `M${bw / 2} ${bh * 0.12}C${bw * 0.64} 0 ${bw * 0.86} 0 ${bw} ${bh * 0.08}V${bh}C${bw * 0.86} ${bh * 0.92} ${bw * 0.64} ${bh * 0.92} ${bw / 2} ${bh}Z`;
  const bp: Obj[] = [c.rect(bx - 1.5 * u, by + 2 * u, bw + 3 * u, bh, pal.accent, 'Book cover', { radius: 1.5 * u })];
  bp.push(c.path(bx, by, bw, bh, page(true), '#fffdf6', 'Left page', { stroke: { c: mix(pal.accent, '#ffffff', 0.5), w: 0.2 * u } }));
  bp.push(c.path(bx, by, bw, bh, page(false), '#fffaf0', 'Right page', { stroke: { c: mix(pal.accent, '#ffffff', 0.5), w: 0.2 * u } }));
  let lines = '';
  for (let i = 0; i < 4; i++) { const y = bh * (0.32 + i * 0.15); lines += rr(bw * 0.08, y, bw * 0.34, 0.5 * u, 0.25 * u) + rr(bw * 0.58, y, bw * 0.34, 0.5 * u, 0.25 * u); }
  bp.push(c.path(bx, by, bw, bh, lines, withAlpha('#57534e', 0.25), 'Text lines'));
  an(group(c, bp, 'Open book'), E('rise', 500, 800));
  const mD = 14 * u;
  an(c.path(W / 2 - mD / 2, by - 30 * u, mD, mD, `M${mD * 0.62} 0A${mD / 2} ${mD / 2} 0 1 0 ${mD} ${mD * 0.62}A${mD * 0.4} ${mD * 0.4} 0 1 1 ${mD * 0.62} 0Z`, '#ffd86b', 'Moon'), E('rise', 1100, 700), loop('hop', 2600));
  for (let i = 0; i < 7; i++) {
    const s = (2.4 + r() * 3) * u, a = Math.PI * (0.1 + 0.8 * (i / 6)), R = bw * 0.38;
    an(c.path(W / 2 - Math.cos(a) * R - s / 2, by - Math.sin(a) * R * 0.5 - s, s, s, twinkle(s), i % 2 ? pal.accent2 : '#ffd86b', `Star ${i + 1}`), E('pop', 1300 + i * 120), loop('breathe', 1600 + i * 200));
  }
  infoRow(c, [k.date, k.time, k.place], g.M, by + bh + 5 * u, { center: true, delay: 2300 });
  timing(c, 7000);
  done(c);
}

/* ================= nonprofit ================= */

/** Fundraising goal: big percent, progress bar fills, raised / goal, donate CTA. */
export function p5Goal(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = pf(c);
  c.bg(lin(180, pal.bg, pal.bg2));
  kick(c, k.kicker, g.M, g.M, g.w, pal.accent, { delay: 0 });
  const hb = heads(c, k.head, { x: g.M, w: g.w, y0: g.M + 5 * u, y1: H * (g.tall ? 0.4 : 0.36), face: hf(c, k.labels?.hf, 'dm'), sub: k.sub, size: 8, delay: 200 });
  const pct = Math.max(5, Math.min(100, Number(k.labels?.pct ?? 72)));
  const by = hb.bottom + (g.tall ? 26 : 21) * u;
  const big = an(T(c, `${pct}%`, { x: g.M, y: by - 17 * u, w: g.w * 0.6, size: 15 * u, name: 'Percent', color: pal.accent, face: hf(c, k.labels?.vf, 'archivo'), maxLines: 1 }), E('pop', 1100, 600));
  big.y = Math.round(by - big.h - 1.5 * u);
  an(T(c, k.labels?.of ?? 'of our goal', { x: g.M + g.w * 0.62, y: by - 6 * u, w: g.w * 0.38, size: 2.8 * u, name: 'Percent label', color: pal.muted, align: 'right', maxLines: 1 }), E('fade', 1300));
  const bh = 4.4 * u;
  an(c.rect(g.M, by, g.w, bh, withAlpha(pal.ink, 0.1), 'Bar track', { radius: bh / 2 }), E('fade', 900));
  an(c.rect(g.M, by, (g.w * pct) / 100, bh, lin(90, mix(pal.accent, '#ffffff', 0.15), pal.accent), 'Bar fill', { radius: bh / 2 }), E('wipe', 1300, 1200));
  an(c.path(g.M + (g.w * pct) / 100 - 3.5 * u, by - 1.3 * u, 7 * u, 6.4 * u, heartD(7 * u, 6.4 * u), pal.accent2, 'Heart marker', { stroke: { c: '#ffffff', w: 0.4 * u } }), E('pop', 2400), loop('pulse', 1100));
  if (k.labels?.raised) an(T(c, k.labels.raised, { x: g.M, y: by + bh + 2 * u, w: g.w / 2, size: 3 * u, name: 'Raised', color: pal.ink, face: { ...c.fp.body, weight: 700 }, maxLines: 1 }), E('fade', 2300));
  if (k.labels?.goal) an(T(c, k.labels.goal, { x: g.M + g.w / 2, y: by + bh + 2 * u, w: g.w / 2, size: 3 * u, name: 'Goal', color: pal.muted, align: 'right', maxLines: 1 }), E('fade', 2400));
  cta(c, k.cta, g.M, Math.min(by + bh + 10 * u, H - g.M - 12 * u), { delay: 2600 });
  foot(c, k.handle, { delay: 2800 });
  timing(c, 7000);
  done(c);
}

/** Ring of people figures pops around a centre number; headline + CTA below. */
export function p5Ring(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = pf(c);
  c.bg(pal.bg);
  const D = (g.tall ? 56 : 50) * u, cx = W / 2, cy = g.M + D / 2 + 2 * u;
  const n = 12, R = D / 2 - 4 * u;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2, x = cx + Math.cos(a) * R, y = cy + Math.sin(a) * R;
    const col = i % 3 === 0 ? pal.accent : i % 3 === 1 ? pal.accent2 : mix(pal.accent, pal.ink, 0.4);
    const p = [c.ellipse(x - 1.8 * u, y - 4.4 * u, 3.6 * u, 3.6 * u, col, `Head ${i + 1}`), c.path(x - 3.2 * u, y - 0.4 * u, 6.4 * u, 5 * u, `M0 ${5 * u}C0 ${1.2 * u} ${1.6 * u} 0 ${3.2 * u} 0C${4.8 * u} 0 ${6.4 * u} ${1.2 * u} ${6.4 * u} ${5 * u}Z`, col, `Body ${i + 1}`)];
    an(group(c, p, `Person ${i + 1}`), E('pop', 200 + i * 110, 450));
  }
  an(c.ellipse(cx - R + 6 * u, cy - R + 6 * u, (R - 6 * u) * 2, (R - 6 * u) * 2, withAlpha(pal.accent, 0.12), 'Centre disc'), E('pop', 100, 600), loop('breathe', 3600));
  const st = k.stats?.[0];
  if (st) {
    const v = T(c, st.v, { x: cx - R + 8 * u, y: 0, w: (R - 8 * u) * 2, size: 11 * u, name: 'Centre number', color: pal.accent, face: hf(c, k.labels?.vf, 'archivo'), align: 'center', maxLines: 1 });
    const l = T(c, st.l, { x: cx - R + 8 * u, y: 0, w: (R - 8 * u) * 2, size: 2.6 * u, role: 'label', name: 'Centre label', color: pal.ink, align: 'center', maxLines: 2 });
    v.y = Math.round(cy - (v.h + l.h) / 2); l.y = Math.round(v.y + v.h);
    an(v, E('pop', 1500, 550)); an(l, E('fade', 1700));
  }
  const ty = cy + D / 2 + 4 * u;
  const hb = heads(c, k.head, { x: g.M, w: g.w, y0: ty, y1: H - g.M - 11 * u, face: hf(c, k.labels?.hf, 'jakarta'), align: 'center', sub: k.sub, size: 7, delay: 1800, maxLines: 2 });
  cta(c, k.cta, W / 2, Math.min(hb.bottom + 3 * u, H - g.M - 6 * u), { anchor: 'center', delay: 2700 });
  timing(c, 7000);
  done(c);
}

/** Impact report: three stat rows with icons rise in turn. */
export function p5Impact(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = pf(c);
  c.bg(pal.dark ? lin(160, pal.bg, pal.bg2) : lin(160, pal.bg2, pal.bg));
  kick(c, k.kicker, g.M, g.M, g.w, pal.accent, { delay: 0 });
  const hb = heads(c, k.head, { x: g.M, w: g.w, y0: g.M + 5 * u, y1: H * (g.tall ? 0.34 : 0.3), face: hf(c, k.labels?.hf, 'play'), size: 8.5, delay: 200, maxLines: 2 });
  const stats = (k.stats ?? []).slice(0, 3);
  const y0 = hb.bottom + 4 * u, y1 = H - g.M - 8 * u, gap = 2.4 * u, rh = Math.min(20 * u, (y1 - y0 - gap * (stats.length - 1)) / Math.max(1, stats.length));
  const tile = pal.dark ? mix(pal.surface, '#ffffff', 0.06) : pal.surface;
  stats.forEach((s, i) => {
    const y = y0 + i * (rh + gap);
    const p: Obj[] = [c.rect(g.M, y, g.w, rh, tile, `Impact row ${i + 1}`, { radius: 2.5 * u })];
    p.push(...badgeIcon(c, k.icons?.[i] ?? 'lucide:heart-handshake', g.M + 2.5 * u, y + (rh - 11 * u) / 2, 11 * u, i % 2 ? pal.accent2 : pal.accent, i % 2 ? inkOn(c, pal.accent2) : pal.onAccent, `Impact icon ${i + 1}`));
    const v = T(c, s.v, { x: g.M + 16 * u, y: 0, w: g.w * 0.36, size: 7 * u, name: `Impact value ${i + 1}`, color: contrast(pal.accent, tile) >= 3 ? pal.accent : inkS(c, tile), face: hf(c, k.labels?.vf, 'archivo'), maxLines: 1, maxH: rh - 2 * u });
    v.y = Math.round(y + (rh - v.h) / 2);
    c.hug(v);
    const l = T(c, s.l, { x: v.x + v.w + 3 * u, y: 0, w: g.M + g.w - v.x - v.w - 5.5 * u, size: 2.8 * u, name: `Impact label ${i + 1}`, color: inkS(c, tile), maxLines: 3, maxH: rh - 2 * u });
    l.y = Math.round(y + (rh - l.h) / 2);
    p.push(v, l);
    an(group(c, p, `Impact ${i + 1}`), E('rise', 900 + i * 350, 650));
  });
  foot(c, k.handle, { delay: 2700 });
  timing(c, 7000);
  done(c);
}

/** Big water drop fills with a wave; headline and stat beside it. */
export function p5Drop(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = pf(c);
  c.bg(pal.bg);
  const dw = W * 0.42, dh = dw * 1.3, dx = g.M - 2 * u, dy = H / 2 - dh / 2 + 2 * u;
  const water = k.labels?.water ?? '#2f8fd8';
  an(c.path(dx, dy, dw, dh, dropD(dw, dh), withAlpha(water, 0.14), 'Drop outline', { stroke: { c: water, w: 0.5 * u } }), E('pop', 0, 700));
  const lv = 0.52;
  an(c.path(dx, dy, dw, dh, dropD(dw, dh), { t: 'linear', angle: 180, stops: [{ o: 0, c: withAlpha(water, 0) }, { o: lv, c: withAlpha(water, 0) }, { o: lv + 0.002, c: mix(water, '#ffffff', 0.25) }, { o: 1, c: water }] }, 'Water'), E('fade', 600, 900), loop('breathe', 3000));
  const wv: Pt[] = [];
  for (let i = 0; i <= 8; i++) wv.push([dw * (0.14 + (i / 8) * 0.72), dh * lv + Math.sin(i * 1.4) * 0.9 * u]);
  an(line(c, dx, dy, dw, dh, curve(wv), mix(water, '#ffffff', 0.5), 0.6 * u, 'Wave line'), E('wipe', 1100, 800));
  an(c.ellipse(dx + dw * 0.24, dy + dh * 0.48, dw * 0.1, dh * 0.14, withAlpha('#ffffff', 0.5), 'Drop shine', { rot: 20 }), E('fade', 1300));
  const tx = dx + dw + 6 * u, tw = W - g.M - tx;
  kick(c, k.kicker, tx, g.M + 4 * u, tw, pal.accent, { delay: 500 });
  const hb = heads(c, k.head, { x: tx, w: tw, y0: g.M + 10 * u, y1: H * 0.66, face: hf(c, k.labels?.hf, 'dm'), sub: k.sub, size: 7.5, delay: 700 });
  const st = k.stats?.[0];
  let y = hb.bottom + 4 * u;
  if (st) {
    const v = an(T(c, st.v, { x: tx, y, w: tw, size: 8 * u, name: 'Stat value', color: contrast(water, pal.bg) >= 3 ? water : pal.accent, face: hf(c, k.labels?.vf, 'archivo'), maxLines: 1 }), E('pop', 1900));
    const l = an(T(c, st.l, { x: tx, y: v.y + v.h, w: tw, size: 2.6 * u, name: 'Stat label', color: pal.muted, maxLines: 3 }), E('fade', 2100));
    y = l.y + l.h + 3 * u;
  }
  cta(c, k.cta, tx, Math.min(y, H - g.M - 11 * u), { delay: 2500 });
  foot(c, k.handle, { x: tx, w: tw, delay: 2800 });
  timing(c, 7000);
  done(c);
}
