/** W5-C animated posts: health + finance (1:1 and 4:5). Original drawings: heartbeat line, water glasses, breathing orb, plate, footprints, coins, budget donut, card, growth line, receipt. */
import type { Ctx } from '../kit.ts';
import { lin, rad } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Obj } from '@art/schema';
import * as A from '../art.ts';
import {
  E, an, loop, timing, done, T, hf, F, mix, withAlpha, contrast, poly, circ, arcBand, rings, checkD, arrowD,
  pf, group, line, pl, kick, foot, heads, cta, badgeIcon, inkOn, coinD, type Pt,
} from './w5c-kit.ts';

const inkS = (c: Ctx, bg: string) => (contrast(c.pal.ink, bg) >= 4.5 ? c.pal.ink : inkOn(c, bg));
const mutS = (c: Ctx, bg: string) => (contrast(c.pal.muted, bg) >= 4.5 ? c.pal.muted : inkS(c, bg));

/* ================= health ================= */

/** Heartbeat line draws across; vitals tiles rise below. */
export function p5Ecg(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = pf(c);
  c.bg(lin(180, pal.bg, pal.bg2));
  kick(c, k.kicker, g.M, g.M, g.w, pal.accent, { delay: 0 });
  const hb = heads(c, k.head, { x: g.M, w: g.w, y0: g.M + 5 * u, y1: H * (g.tall ? 0.36 : 0.33), face: hf(c, k.labels?.hf, 'jakarta'), size: 8, delay: 200, maxLines: 3 });
  const ly = hb.bottom + (g.tall ? 15 : 11) * u, lh = 14 * u;
  const pts: Pt[] = [[0, ly + lh / 2]];
  for (const sx of [0.18, 0.56]) {
    const x = W * sx;
    pts.push([x, ly + lh / 2], [x + 2 * u, ly + lh * 0.38], [x + 4 * u, ly + lh / 2], [x + 6 * u, ly + lh / 2], [x + 8 * u, ly - lh * 0.6], [x + 10.5 * u, ly + lh * 1.25], [x + 12.5 * u, ly + lh / 2], [x + 16 * u, ly + lh / 2], [x + 19 * u, ly + lh * 0.3], [x + 22 * u, ly + lh / 2]);
  }
  pts.push([W, ly + lh / 2]);
  an(line(c, 0, 0, W, H, pl(pts), withAlpha(pal.accent, 0.25), 2.4 * u, 'Heartbeat glow'), E('wipe', 600, 1200));
  an(line(c, 0, 0, W, H, pl(pts), pal.accent, 0.8 * u, 'Heartbeat line'), E('wipe', 600, 1200));
  const hd = 13 * u;
  an(badgeIcon(c, k.icon ?? 'lucide:heart-pulse', W - g.M - hd, ly - hd - 2 * u, hd, pal.accent, pal.onAccent, 'Heart icon'), E('pop', 1600), loop('pulse', 1000));
  const items = (k.items ?? []).slice(0, 3);
  const ty = ly + lh + 10 * u, gap = 2.4 * u, tw = (g.w - gap * (items.length - 1)) / Math.max(1, items.length), th = 17 * u;
  const tile = pal.dark ? mix(pal.surface, '#ffffff', 0.06) : pal.surface;
  items.forEach((it, i) => {
    const [lab, val] = it.split('|');
    const x = g.M + i * (tw + gap);
    const p: Obj[] = [c.rect(x, ty, tw, th, tile, `Tile ${i + 1}`, { radius: 2.5 * u, shadow: { c: withAlpha('#000000', 0.07), x: 0, y: 0.6 * u, blur: 2.5 * u } })];
    p.push(T(c, val, { x: x + 2.5 * u, y: ty + 2.5 * u, w: tw - 5 * u, size: 5.6 * u, name: `Tile value ${i + 1}`, color: pal.accent && contrast(pal.accent, tile) >= 3 ? pal.accent : inkS(c, tile), face: hf(c, k.labels?.vf, 'archivo'), maxLines: 1 }));
    p.push(T(c, lab, { x: x + 2.5 * u, y: ty + 10.5 * u, w: tw - 5 * u, size: 2.4 * u, name: `Tile label ${i + 1}`, color: mutS(c, tile), maxLines: 2 }));
    an(group(c, p, `Vital ${i + 1}`), E('rise', 1900 + i * 220, 600));
  });
  if (k.note) an(T(c, k.note, { x: g.M, y: Math.min(ty + th + 3 * u, H - g.M - 7 * u), w: g.w, size: 2.4 * u, name: 'Note', color: pal.muted, maxLines: 2 }), E('fade', 2800));
  foot(c, k.handle, { delay: 2800 });
  timing(c, 7000);
  done(c);
}

/** Water glasses fill one by one; big count + tip. */
export function p5Water(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = pf(c);
  c.bg(lin(180, pal.bg, mix(pal.bg2, pal.accent, 0.12)));
  kick(c, k.kicker, g.M, g.M, g.w, pal.accent, { align: 'center', delay: 0 });
  const hb = heads(c, k.head, { x: g.M, w: g.w, y0: g.M + 5 * u, y1: H * (g.tall ? 0.34 : 0.3), face: hf(c, k.labels?.hf, 'fredoka'), align: 'center', size: 8, delay: 200, maxLines: 2 });
  const n = Number(k.labels?.n ?? 8), cols = 4, rows = Math.ceil(n / cols);
  const gw = 11 * u, gh = 15 * u, gx = 4 * u, gy = 4 * u, tot = cols * gw + (cols - 1) * gx;
  const x0 = W / 2 - tot / 2, y0 = hb.bottom + (g.tall ? 9 : 5) * u;
  const water = pal.accent;
  const glass = (w: number, h: number) => poly([[0, 0], [w, 0], [w * 0.86, h], [w * 0.14, h]]);
  const fillD = (w: number, h: number) => poly([[w * 0.05, h * 0.3], [w * 0.95, h * 0.3], [w * 0.85, h * 0.94], [w * 0.15, h * 0.94]]);
  const filled = Number(k.labels?.filled ?? n);
  for (let i = 0; i < n; i++) {
    const cx = x0 + (i % cols) * (gw + gx), cy = y0 + Math.floor(i / cols) * (gh + gy);
    an(c.path(cx, cy, gw, gh, glass(gw, gh), withAlpha('#ffffff', pal.dark ? 0.08 : 0.55), `Glass ${i + 1}`, { stroke: { c: mix(pal.ink, pal.bg, 0.35), w: 0.4 * u, join: 'round' } }), E('fade', 500 + i * 60, 400));
    if (i < filled) an(c.path(cx, cy, gw, gh, fillD(gw, gh), lin(180, mix(water, '#ffffff', 0.3), water), `Water ${i + 1}`), E('rise', 900 + i * 200, 500));
  }
  const by = y0 + rows * (gh + gy) + 2 * u;
  const st = k.stats?.[0];
  if (st) {
    const v = an(T(c, st.v, { x: g.M, y: by, w: g.w, size: 7 * u, name: 'Count', color: pal.accent, face: hf(c, k.labels?.vf, 'fredoka'), align: 'center', maxLines: 1 }), E('pop', 2600, 500));
    an(T(c, st.l, { x: g.M, y: v.y + v.h + 0.5 * u, w: g.w, size: 3.2 * u, name: 'Count label', color: pal.ink, align: 'center', maxLines: 2 }), E('fade', 2900));
  }
  foot(c, k.handle, { align: 'center', delay: 3100 });
  timing(c, 8000);
  done(c);
}

/** Breathing orb (inhale / hold / exhale chips appear in turn). */
export function p5Breath(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = pf(c);
  c.bg(rad(0.5, 0.5, 0.8, mix(pal.bg, '#ffffff', pal.dark ? 0.06 : 0.4), pal.bg2));
  kick(c, k.kicker, g.M, g.M, g.w, pal.accent, { align: 'center', delay: 0 });
  const hb = heads(c, k.head, { x: g.M, w: g.w, y0: g.M + 5 * u, y1: H * (g.tall ? 0.3 : 0.26), face: hf(c, k.labels?.hf, 'garIt'), align: 'center', size: 8.5, delay: 200, maxLines: 2 });
  const D = (g.tall ? 62 : 44) * u, cx = W / 2, cy = hb.bottom + 4 * u + D / 2;
  an(c.path(cx - D / 2, cy - D / 2, D, D, rings(D, 3, 0.25 * u), withAlpha(pal.accent, 0.35), 'Rings'), E('fade', 500, 700), loop('breathe', 8000));
  an(c.ellipse(cx - D * 0.36, cy - D * 0.36, D * 0.72, D * 0.72, rad(0.45, 0.4, 0.7, mix(pal.accent2, '#ffffff', 0.45), withAlpha(pal.accent, 0.85)), 'Breathing orb'), E('pop', 700, 800), loop('breathe', 8000));
  const lbl = k.labels?.word ?? 'breathe';
  const lt = T(c, lbl, { x: cx - D * 0.3, y: 0, w: D * 0.6, size: 5 * u, name: 'Orb word', color: inkOn(c, mix(pal.accent2, pal.accent, 0.5)), face: hf(c, k.labels?.wf, 'garIt'), align: 'center', maxLines: 1 });
  lt.y = Math.round(cy - lt.h / 2);
  an(lt, E('fade', 1200));
  const items = (k.items ?? []).slice(0, 3);
  const iy = cy + D / 2 + 4 * u;
  const chipsAll: Obj[][] = [];
  let x = 0;
  items.forEach((it) => {
    const p = cta(c, it, x, iy, { bg: pal.surface, color: inkS(c, pal.surface), pulse: false, size: 2.7 * u })!;
    chipsAll.push(p as Obj[]);
    x = (p[0] as Obj).x + (p[0] as Obj).w + 2 * u;
  });
  const tot = x - 2 * u, dx = W / 2 - tot / 2;
  chipsAll.forEach((p, i) => { for (const o of p) { o.x = Math.round((o.x + dx) * 100) / 100; o.anim = { enter: { type: 'rise', ms: 600, delayMs: 1700 + i * 500 } }; } });
  if (k.sub) an(T(c, k.sub, { x: g.M + 6 * u, y: Math.min(iy + 9 * u, H - g.M - 9 * u), w: g.w - 12 * u, size: 2.9 * u, name: 'Subheading', color: pal.muted, align: 'center', maxLines: 2 }), E('fade', 3300));
  foot(c, k.handle, { align: 'center', delay: 3400 });
  timing(c, 9000);
  done(c);
}

/** Balanced plate: four segments pop around a plate with a legend. */
export function p5Plate(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = pf(c);
  c.bg(pal.bg);
  an(c.rect(0, H * 0.62, W, H * 0.38, pal.bg2, 'Table band'), E('fade', 0, 600));
  kick(c, k.kicker, g.M, g.M, g.w, pal.accent, { delay: 0 });
  const hb = heads(c, k.head, { x: g.M, w: g.w, y0: g.M + 5 * u, y1: H * (g.tall ? 0.33 : 0.28), face: hf(c, k.labels?.hf, 'dm'), size: 8, delay: 200, maxLines: 2 });
  const D = Math.min(52 * u, H - hb.bottom - g.M - 6 * u), px = g.M, py = hb.bottom + 4 * u;
  an(c.ellipse(px, py, D, D, '#ffffff', 'Plate', { shadow: { c: withAlpha('#000000', 0.15), x: 0, y: 1 * u, blur: 4 * u }, stroke: { c: mix(pal.ink, '#ffffff', 0.85), w: 0.3 * u } }), E('pop', 500, 600));
  const segs = (k.items ?? ['Vegetables|40', 'Whole grains|25', 'Protein|25', 'Fruit|10']).slice(0, 4).map((s) => { const [l, v] = s.split('|'); return { l: l!, v: Number(v ?? 25) }; });
  const cols = [k.labels?.c1 ?? '#3fae5a', k.labels?.c2 ?? '#e0a63b', k.labels?.c3 ?? '#d9573f', k.labels?.c4 ?? '#a35fd0'];
  const iD = D * 0.84, ix = px + (D - iD) / 2, iy = py + (D - iD) / 2;
  let a = 0;
  segs.forEach((s, i) => {
    const a1 = a + (s.v / 100) * 360;
    an(c.path(ix, iy, iD, iD, arcBand(iD, iD * 0.5 - 0.1, a + 1, a1 - 1), cols[i]!, `Segment ${i + 1}`), E('pop', 900 + i * 260, 500));
    a = a1;
  });
  const lx = px + D + 5 * u, lw = W - g.M - lx;
  let y = py + 2 * u;
  segs.forEach((s, i) => {
    an(c.ellipse(lx, y + 0.8 * u, 3 * u, 3 * u, cols[i]!, `Legend dot ${i + 1}`), E('pop', 1000 + i * 260));
    const t = an(T(c, `${s.l}`, { x: lx + 4.5 * u, y, w: lw - 4.5 * u, size: 3 * u, name: `Legend ${i + 1}`, color: pal.ink, face: { ...c.fp.body, weight: 700 }, maxLines: 2 }), E('fade', 1050 + i * 260));
    const v = an(T(c, `${s.v}% of the plate`, { x: lx + 4.5 * u, y: t.y + t.h + 0.3 * u, w: lw - 4.5 * u, size: 2.4 * u, name: `Legend value ${i + 1}`, color: pal.muted, maxLines: 1 }), E('fade', 1100 + i * 260));
    y = v.y + v.h + 2.6 * u;
  });
  foot(c, k.handle, { x: lx, w: lw, delay: 2600 });
  timing(c, 7000);
  done(c);
}

/** Footprints walk up the post; big step goal and challenge details. */
export function p5Steps(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = pf(c);
  c.bg(lin(150, pal.bg, pal.bg2));
  const sole: Pt[] = [[0.42, 0.1], [0.5, 0.26], [0.47, 0.45], [0.41, 0.62], [0.44, 0.8], [0.36, 0.98], [0.18, 0.98], [0.1, 0.82], [0.14, 0.62], [0.11, 0.45], [0.04, 0.28], [0.12, 0.1], [0.27, 0.05]];
  const foot1 = (x: number, y: number, s: number, rot: number, i: number, left: boolean) => {
    const col = withAlpha(pal.accent, 0.88);
    let d = A.smoothClosed(sole.map(([px, py]) => [px * s, (py + 0.08) * s] as Pt));
    const toes: [number, number, number][] = [[0.12, 0.0, 0.085], [0.24, -0.03, 0.07], [0.34, -0.01, 0.06], [0.42, 0.03, 0.05], [0.48, 0.09, 0.042]];
    for (const [tx, ty, tr] of toes) d += circ(tx * s, (ty + 0.1) * s, tr * s);
    return c.path(x, y, s * 0.56, s * 1.08, d, col, `Footprint ${i}`, { rot, ...(left ? { flipX: true } : {}) });
  };
  const n = 6;
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1), s = 10 * u, left = i % 2 === 0;
    const x = W * 0.6 + t * W * 0.22 + (left ? -3.5 * u : 3.5 * u), y = H * 0.8 - t * H * 0.66;
    an(foot1(x, y, s, 18, i + 1, left), E('pop', 200 + i * 230, 400));
  }
  kick(c, k.kicker, g.M, g.M, W * 0.5, pal.accent, { delay: 0 });
  const st = k.stats?.[0];
  let y = g.M + 6 * u;
  if (st) {
    const v = an(T(c, st.v, { x: g.M, y, w: W * 0.56, size: 15 * u, name: 'Goal number', color: pal.accent, face: hf(c, k.labels?.vf, 'archivo'), maxLines: 1 }), E('pop', 900, 600), loop('pulse', 2200));
    const l = an(T(c, st.l, { x: g.M, y: v.y + v.h, w: W * 0.5, size: 3.2 * u, role: 'label', name: 'Goal label', color: pal.ink, maxLines: 2 }), E('fade', 1300));
    y = l.y + l.h + 5 * u;
  }
  const hb = heads(c, k.head, { x: g.M, w: W * 0.5, y0: y, y1: H - g.M - 14 * u, face: hf(c, k.labels?.hf, 'jakarta'), sub: k.sub, size: 6.5, delay: 1600 });
  cta(c, k.cta, g.M, Math.min(hb.bottom + 4 * u, H - g.M - 11 * u), { delay: 2700 });
  foot(c, k.handle, { w: W * 0.5, delay: 2900 });
  timing(c, 7000);
  done(c);
}

/* ================= finance ================= */

/** Coin stacks grow left to right; headline + tip. */
export function p5Coins(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = pf(c);
  c.bg(lin(180, pal.bg, pal.bg2));
  kick(c, k.kicker, g.M, g.M, g.w, pal.accent, { delay: 0 });
  const hb = heads(c, k.head, { x: g.M, w: g.w, y0: g.M + 5 * u, y1: H * (g.tall ? 0.42 : 0.38), face: hf(c, k.labels?.hf, 'dm'), sub: k.sub, size: 8, delay: 200 });
  const gold = k.labels?.coin ?? '#e8b64c';
  const cw = 17 * u, ch = 3.4 * u, base = H - g.M - 8 * u;
  const hs = (k.labels?.stacks ?? '3,5,8,11').split(',').map(Number);
  const gap = (g.w - hs.length * cw) / (hs.length - 1);
  hs.forEach((n, j) => {
    const x = g.M + j * (cw + gap);
    const p: Obj[] = [];
    for (let i = 0; i < n; i++) {
      const y = base - (i + 1) * ch * 0.8;
      p.push(c.path(x, y, cw, ch, coinD(cw, ch), lin(90, mix(gold, '#000000', 0.18), mix(gold, '#ffffff', 0.25), mix(gold, '#000000', 0.12)), `Coin ${j + 1}-${i + 1}`, { stroke: { c: mix(gold, '#000000', 0.35), w: 0.2 * u } }));
    }
    an(group(c, p, `Stack ${j + 1}`), E('rise', 1000 + j * 280, 600));
  });
  const last = hs.length - 1, tx = g.M + last * (cw + gap) + cw / 2, ty = base - hs[last]! * ch * 0.8 - 12 * u;
  an(c.path(tx - 4.5 * u, ty, 9 * u, 9 * u, arrowD(9 * u, 9 * u), pal.accent, 'Up arrow', { rot: -90 }), E('pop', 2300), loop('hop', 1400));
  if (k.labels?.tag) {
    const t = an(T(c, k.labels.tag, { x: g.M, y: base + 2 * u, w: g.w, size: 2.6 * u, role: 'label', name: 'Axis note', color: pal.muted, maxLines: 1 }), E('fade', 2500));
    void t;
  } else foot(c, k.handle, { y: base + 2 * u, delay: 2500 });
  timing(c, 7000);
  done(c);
}

/** Budget split donut (e.g. 50 / 30 / 20) with a legend. */
export function p5Split(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = pf(c);
  c.bg(pal.bg);
  kick(c, k.kicker, g.M, g.M, g.w, pal.accent, { delay: 0 });
  const hb = heads(c, k.head, { x: g.M, w: g.w, y0: g.M + 5 * u, y1: H * (g.tall ? 0.32 : 0.27), face: hf(c, k.labels?.hf, 'grotesk'), size: 7.5, delay: 200, maxLines: 2 });
  const segs = (k.items ?? ['Needs|50|Rent, food, bills', 'Wants|30|Fun, eating out', 'Savings|20|Future you']).slice(0, 4).map((s) => { const [l, v, d] = s.split('|'); return { l: l!, v: Number(v), d }; });
  const cols = [pal.accent, pal.accent2, mix(pal.accent, pal.ink, 0.45), mix(pal.accent2, pal.bg, 0.4)];
  const D = Math.min(46 * u, H - hb.bottom - g.M - 8 * u), dx = g.M, dy = hb.bottom + 5 * u;
  an(c.ellipse(dx, dy, D, D, withAlpha(pal.ink, 0.06), 'Donut track'), E('fade', 400));
  let a = 0;
  segs.forEach((s, i) => { const a1 = a + (s.v / 100) * 360; an(c.path(dx, dy, D, D, arcBand(D, D * 0.24, a + 0.8, a1 - 0.8), cols[i]!, `Slice ${i + 1}`), E('pop', 700 + i * 300, 500)); a = a1; });
  const ct = T(c, k.labels?.center ?? segs.map((s) => s.v).join('/'), { x: dx + D * 0.24, y: 0, w: D * 0.52, size: 6 * u, name: 'Donut centre', color: pal.ink, face: hf(c, k.labels?.vf, 'archivo'), align: 'center', maxLines: 1 });
  ct.y = Math.round(dy + D / 2 - ct.h / 2);
  an(ct, E('fade', 1800));
  const lx = dx + D + 5 * u, lw = W - g.M - lx;
  let y = dy + 1 * u;
  segs.forEach((s, i) => {
    const v = an(T(c, `${s.v}%`, { x: lx, y, w: lw, size: 6 * u, name: `Share ${i + 1}`, color: contrast(cols[i]!, pal.bg) >= 3 ? cols[i]! : pal.ink, face: hf(c, k.labels?.vf, 'archivo'), maxLines: 1 }), E('rise', 800 + i * 300));
    const l = an(T(c, s.l + (s.d ? ` - ${s.d}` : ''), { x: lx, y: v.y + v.h, w: lw, size: 2.6 * u, name: `Share label ${i + 1}`, color: pal.ink, maxLines: 2 }), E('fade', 900 + i * 300));
    y = l.y + l.h + 2.5 * u;
  });
  if (k.note) an(T(c, k.note, { x: g.M, y: H - g.M - 3 * u, w: g.w, size: 2.3 * u, name: 'Disclaimer', color: pal.muted, maxLines: 1 }), E('fade', 2600));
  timing(c, 7000);
  done(c);
}

/** Fictional bank card glides in at an angle; feature list with checks. */
export function p5Card(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = pf(c);
  c.bg(pal.dark ? rad(0.7, 0.35, 0.9, mix(pal.bg2, pal.accent, 0.2), pal.bg) : lin(170, pal.bg, pal.bg2));
  const cw = g.w * 0.72, chh = cw * 0.63, cx = W - g.M - cw + 4 * u, cy = g.M + 2 * u;
  const c1 = k.labels?.card ?? pal.accent, c2 = mix(c1, '#000000', 0.45);
  const on = inkOn(c, mix(c1, c2, 0.5));
  const p: Obj[] = [c.rect(cx, cy, cw, chh, lin(125, mix(c1, '#ffffff', 0.12), c2), 'Card', { radius: 3.5 * u, shadow: { c: withAlpha('#000000', 0.35), x: 0, y: 2 * u, blur: 6 * u } })];
  p.push(c.ellipse(cx + cw * 0.45, cy - chh * 0.3, cw * 0.8, cw * 0.8, withAlpha('#ffffff', 0.08), 'Card sheen'));
  p.push(c.rect(cx + 5 * u, cy + chh * 0.36, 9 * u, 7 * u, lin(135, '#f6dd8b', '#c9a24a'), 'Card chip', { radius: 1.2 * u }));
  p.push(line(c, cx + 5 * u, cy + chh * 0.36, 9 * u, 7 * u, `M0 ${2.3 * u}H${9 * u}M0 ${4.7 * u}H${9 * u}M${4.5 * u} 0V${7 * u}`, withAlpha('#7a5a1d', 0.6), 0.2 * u, 'Chip lines'));
  for (let i = 0; i < 3; i++) p.push(line(c, cx + 17 * u + i * 1.6 * u, cy + chh * 0.36 + 0.5 * u, 3 * u, 6 * u, `M0 0Q${2.4 * u} ${3 * u} 0 ${6 * u}`, withAlpha(on, 0.7), 0.35 * u, `Contactless ${i + 1}`));
  p.push(T(c, k.brand ?? 'Nimbus', { x: cx + 5 * u, y: cy + 4 * u, w: cw - 10 * u, size: 4.2 * u, name: 'Card brand', color: on, face: hf(c, k.labels?.bf, 'grotesk'), maxLines: 1 }));
  p.push(T(c, k.labels?.num ?? '4821  0937  2205  6614', { x: cx + 5 * u, y: cy + chh - 12 * u, w: cw - 10 * u, size: 3.2 * u, name: 'Card number', color: on, face: F('space-mono', 700, { lineH: 1.2 }), maxLines: 1 }));
  p.push(T(c, k.name ?? 'ALEX RIVERA', { x: cx + 5 * u, y: cy + chh - 6.5 * u, w: cw - 10 * u, size: 2.4 * u, role: 'label', name: 'Card name', color: withAlpha(on, 0.85).slice(0, 7), maxLines: 1 }));
  const cg = group(c, p, 'Bank card');
  an(cg, E('pan-right', 200, 900), loop('hop', 3600));
  kick(c, k.kicker, g.M, cy + chh + 8 * u, g.w, pal.accent, { delay: 900 });
  const hb = heads(c, k.head, { x: g.M, w: g.w, y0: cy + chh + 13 * u, y1: H - g.M - 18 * u, face: hf(c, k.labels?.hf, 'jakarta'), size: g.tall ? 8.5 : 7, delay: 1100, maxLines: 3, anchor: g.tall ? 'middle' : 'top' });
  const items = (k.items ?? []).slice(0, 3);
  let y = hb.bottom + 3 * u;
  const colW = g.w / Math.max(1, items.length);
  items.forEach((it, i) => {
    const x = g.M + i * colW;
    an(c.path(x, y + 0.2 * u, 3.4 * u, 3.4 * u, checkD(3.4 * u, 3.4 * u), pal.accent, `Check ${i + 1}`), E('pop', 2000 + i * 250));
    an(T(c, it, { x: x + 4.4 * u, y, w: colW - 5.5 * u, size: 2.7 * u, name: `Feature ${i + 1}`, color: pal.ink, maxLines: 2 }), E('fade', 2050 + i * 250));
  });
  foot(c, k.handle, { delay: 2800 });
  timing(c, 7000);
  done(c);
}

/** Growth line draws over a soft area; endpoint pulses with a value; disclaimer. */
export function p5Growth(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = pf(c);
  c.bg(pal.bg);
  kick(c, k.kicker, g.M, g.M, g.w, pal.accent, { delay: 0 });
  const hb = heads(c, k.head, { x: g.M, w: g.w, y0: g.M + 5 * u, y1: H * (g.tall ? 0.42 : 0.38), face: hf(c, k.labels?.hf, 'play'), sub: k.sub, size: 8, delay: 200 });
  const x0 = g.M, x1 = W - g.M, y0 = hb.bottom + 10 * u, y1 = H - g.M - 9 * u;
  const vals = (k.labels?.pts ?? '10,14,13,19,24,23,31,38,46').split(',').map(Number);
  const mx = Math.max(...vals), mn = Math.min(...vals);
  const pts: Pt[] = vals.map((v, i) => [x0 + (i / (vals.length - 1)) * (x1 - x0), y1 - ((v - mn) / (mx - mn)) * (y1 - y0)]);
  for (let i = 0; i < 4; i++) an(c.rect(x0, y0 + ((y1 - y0) * i) / 3, x1 - x0, 0.15 * u, withAlpha(pal.ink, 0.1), `Grid ${i + 1}`), E('fade', 500));
  an(c.path(0, 0, W, H, pl(pts) + `L${x1} ${y1}L${x0} ${y1}Z`, lin(180, withAlpha(pal.accent, 0.35), withAlpha(pal.accent, 0)), 'Area'), E('wipe', 900, 1100));
  an(line(c, 0, 0, W, H, pl(pts), pal.accent, 0.9 * u, 'Growth line'), E('wipe', 900, 1100));
  const [ex, ey] = pts[pts.length - 1]!;
  an(c.ellipse(ex - 2 * u, ey - 2 * u, 4 * u, 4 * u, pal.accent, 'End dot', { stroke: { c: pal.bg, w: 0.6 * u } }), E('pop', 2000), loop('pulse', 1300));
  if (k.labels?.val) {
    const t = T(c, k.labels.val, { x: 0, y: 0, w: 30 * u, size: 3 * u, name: 'End value', color: pal.onAccent, face: { ...c.fp.body, weight: 700 }, align: 'center', maxLines: 1 });
    c.hug(t);
    const bx = Math.min(ex - t.w / 2 - 1.5 * u, x1 - t.w - 3 * u), by = ey - t.h - 6 * u;
    const b = c.rect(bx, by, t.w + 3 * u, t.h + 1.6 * u, pal.accent, 'Value bubble', { radius: 1.2 * u });
    c.front(t);
    t.x = Math.round(bx + 1.5 * u); t.y = Math.round(by + 0.8 * u);
    an([b, t], E('pop', 2200));
  }
  if (k.note) an(T(c, k.note, { x: g.M, y: H - g.M - 3 * u, w: g.w, size: 2.3 * u, name: 'Disclaimer', color: pal.muted, maxLines: 1 }), E('fade', 2600));
  timing(c, 7000);
  done(c);
}

/** Receipt slides up with spending rows and a total. */
export function p5Receipt(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = pf(c);
  c.bg(lin(160, pal.bg, pal.bg2));
  const rw = W * 0.5, rx = W - g.M - rw, ry = g.M - 1 * u;
  const rows = (k.items ?? []).slice(0, 6);
  const rh = 9 * u + rows.length * 5.6 * u + 13 * u;
  const zig: Pt[] = [[0, 0], [rw, 0], [rw, rh]];
  const teeth = 14;
  for (let i = teeth; i >= 0; i--) zig.push([(i / teeth) * rw, rh - (i % 2 ? 1.6 * u : 0)]);
  const paper = '#fffdf8';
  const rp: Obj[] = [c.path(rx, ry, rw, rh, poly(zig), paper, 'Receipt', { shadow: { c: withAlpha('#000000', 0.18), x: 0, y: 1 * u, blur: 4 * u } })];
  const mono = F('space-mono', 700, { lineH: 1.2 }), monoR = F('space-mono', 400, { lineH: 1.2 });
  rp.push(T(c, k.labels?.title ?? 'MONTHLY SPEND', { x: rx + 3 * u, y: ry + 3 * u, w: rw - 6 * u, size: 2.8 * u, name: 'Receipt title', color: '#1c1917', face: mono, align: 'center', maxLines: 1 }));
  rp.push(line(c, rx + 3 * u, ry + 8 * u, rw - 6 * u, 0.2 * u, `M0 0H${rw - 6 * u}`, '#78716c', 0.2 * u, 'Rule', { stroke: { c: '#78716c', w: 0.2 * u, dash: [0.8 * u, 0.6 * u] } }));
  an(group(c, rp, 'Receipt paper'), E('rise', 200, 800));
  let y = ry + 10 * u;
  rows.forEach((r0, i) => {
    const [l, v] = r0.split('|');
    an(T(c, l, { x: rx + 3 * u, y, w: rw * 0.6, size: 2.6 * u, name: `Row ${i + 1}`, color: '#292524', face: monoR, maxLines: 1 }), E('fade', 900 + i * 220, 400));
    an(T(c, v, { x: rx + rw * 0.55, y, w: rw * 0.45 - 3 * u, size: 2.6 * u, name: `Amount ${i + 1}`, color: '#292524', face: monoR, align: 'right', maxLines: 1 }), E('fade', 900 + i * 220, 400));
    y += 5.6 * u;
  });
  an(c.rect(rx + 3 * u, y + 0.5 * u, rw - 6 * u, 0.3 * u, '#292524', 'Total rule'), E('wipe', 900 + rows.length * 220));
  if (k.price) {
    an(T(c, 'TOTAL', { x: rx + 3 * u, y: y + 2 * u, w: rw * 0.4, size: 3 * u, name: 'Total label', color: '#1c1917', face: mono, maxLines: 1 }), E('fade', 1100 + rows.length * 220));
    an(T(c, k.price, { x: rx + rw * 0.4, y: y + 2 * u, w: rw * 0.6 - 3 * u, size: 3 * u, name: 'Total', color: '#b91c1c', face: mono, align: 'right', maxLines: 1 }), E('pop', 1200 + rows.length * 220));
  }
  const tw = rx - g.M - 4 * u;
  kick(c, k.kicker, g.M, g.M, tw, pal.accent, { delay: 300 });
  const hb = heads(c, k.head, { x: g.M, w: tw, y0: g.M + 5 * u, y1: H - g.M - 14 * u, face: hf(c, k.labels?.hf, 'dm'), sub: k.sub, size: 7, delay: 500 });
  cta(c, k.cta, g.M, Math.min(hb.bottom + 4 * u, H - g.M - 11 * u), { delay: 2700 });
  foot(c, k.handle, { w: tw, delay: 2900 });
  timing(c, 8000);
  done(c);
}
