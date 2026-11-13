/**
 * W6-A professional / corporate posts (1:1 and 4:5): KPI board, Swiss grid, announcement memo, team welcome,
 * webinar card, process steps, pricing plans, review score, roadmap, hiring board, service tiles, donut chart,
 * opening hours, case-study result. Clean grids, restrained colour, strong hierarchy. Original compositions.
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Obj } from '@art/schema';
import {
  E, an, loop, mix, withAlpha, circ, poly, NONE, ak, geo, by, sty, on, grad, hair, vhair, tt, lockup, block, btn, end, pic, star, type St,
} from './w6a-kit.ts';

const n1 = (v: number) => (Math.round(v * 10) / 10).toString();
const split = (x: string | undefined) => (x ?? '').split('|').map((p) => p.trim());
/** Annulus sector path centred in a D box, angles in degrees from 12 o'clock, clockwise. */
function sector(D: number, r0: number, r1: number, a0: number, a1: number): string {
  const c = D / 2, P = (r: number, a: number) => [c + Math.sin((a * Math.PI) / 180) * r, c - Math.cos((a * Math.PI) / 180) * r];
  const large = a1 - a0 > 180 ? 1 : 0;
  const [x0, y0] = P(r1, a0), [x1, y1] = P(r1, a1), [x2, y2] = P(r0, a1), [x3, y3] = P(r0, a0);
  return `M${n1(x0!)} ${n1(y0!)}A${n1(r1)} ${n1(r1)} 0 ${large} 1 ${n1(x1!)} ${n1(y1!)}L${n1(x2!)} ${n1(y2!)}A${n1(r0)} ${n1(r0)} 0 ${large} 0 ${n1(x3!)} ${n1(y3!)}Z`;
}
/** Top bar: lockup left, small label right; returns y below. */
function topbar(c: Ctx, s: St, k: Copy, x: number, y: number, w: number, col: string, right?: string) {
  const u = c.u;
  an(lockup(c, k.brand, x, y, col, s, { size: 2.3 }), E('fade', 0, 500));
  an(tt(c, right, { x: x + w * 0.45, y: y + 0.8 * u, w: w * 0.55, size: 2.3, face: s.y.l, color: col, name: 'Top label', align: 'right', lines: 1 }), E('fade', 100, 500));
  return y + 7 * u;
}

/** KPI board: headline, giant figure, three secondary stats on a hairline grid, mini bar chart, sample-data note. */
export function a6Kpi(c: Ctx, k: Copy) {
  const s = sty(c, k), { t } = s, { W, H, u } = c, g = geo(c, 7);
  c.bg(t.bg);
  const y0 = topbar(c, s, k, g.M, g.M, g.w, t.muted, k.date);
  const r = block(c, s, { kicker: k.kicker, head: k.head }, { x: g.M, w: g.w * 0.9, y0: y0 + 2 * u, y1: H * by(g, 0.36, 0.33, 0.33), hs: by(g, 5.6, 6.2, 6.6), lines: 3 });
  const big = tt(c, k.stats?.[0]?.v, { x: g.M, y: r.bottom + 3 * u, w: g.w * 0.6, size: by(g, 20, 23, 24), face: s.y.h, color: t.accent, name: 'Key figure', lines: 1 });
  an(big, E('rise', 800, 800));
  const bl = tt(c, k.stats?.[0]?.l, { x: g.M, y: (big ? big.y + big.h : r.bottom) + 0.5 * u, w: g.w * 0.55, size: 2.8, face: s.y.b, color: t.ink, name: 'Key figure label', lines: 2 });
  an(bl, E('fade', 1100, 500));
  // bars (sample data) at the right of the figure
  const bx = g.M + g.w * 0.62, bw = g.w * 0.38, bTop = r.bottom + 4 * u, bBot = (bl ? bl.y + bl.h : bTop + 20 * u);
  const vals = [0.42, 0.55, 0.5, 0.68, 0.74, 0.92];
  const bwid = (bw - 5 * 1.2 * u) / 6;
  vals.forEach((v, i) => {
    const hh = (bBot - bTop) * v;
    an(c.rect(bx + i * (bwid + 1.2 * u), bBot - hh, bwid, hh, i === 5 ? t.accent : mix(t.accent, t.bg, 0.65), `Bar ${i + 1}`, { radius: 0.4 * u }), E('rise', 900 + i * 90, 500));
  });
  const gy = bBot + 5 * u, rest = (k.stats ?? []).slice(1, 4), cw = g.w / Math.max(1, rest.length);
  an(hair(c, g.M, gy, g.w, t.line, 'Grid top'), E('wipe', 1400, 600));
  rest.forEach((st, i) => {
    const x = g.M + i * cw;
    if (i) an(vhair(c, x, gy, H - g.M - 6 * u - gy, t.line, `Grid rule ${i}`), E('fade', 1500, 400));
    const v = tt(c, st.v, { x: x + (i ? 2.4 * u : 0), y: gy + 2.4 * u, w: cw - 3 * u, size: by(g, 5.4, 6, 6), face: s.y.h, color: t.ink, name: `Stat ${i + 2}`, lines: 1 });
    an(v, E('rise', 1600 + i * 150, 500));
    an(tt(c, st.l, { x: x + (i ? 2.4 * u : 0), y: (v ? v.y + v.h : gy) + 0.8 * u, w: cw - 3 * u, size: 2.3, face: s.y.b, color: t.muted, name: `Stat label ${i + 2}`, lines: 2 }), E('fade', 1700 + i * 150, 500));
  });
  an(tt(c, k.note ?? 'Sample figures for illustration.', { x: g.M, y: H - g.M - 3 * u, w: g.w, size: 2.3, face: s.y.b, color: t.muted, name: 'Footnote', lines: 1 }), E('fade', 2200, 400));
  end(c, k, 7500);
}

/** Swiss grid: faint column lines, top index row, accent square, oversized headline set bottom-left. */
export function a6Swissgrid(c: Ctx, k: Copy) {
  const s = sty(c, k), { t } = s, { W, H, u } = c, g = geo(c, 5);
  c.bg(t.bg);
  const cols = 4, cw = g.w / cols;
  for (let i = 1; i < cols; i++) an(vhair(c, g.M + i * cw, g.M, H - 2 * g.M, withAlpha(t.ink, 0.12), `Column line ${i}`, 0.1), E('fade', 0, 600));
  an(hair(c, g.M, g.M + 9 * u, g.w, t.ink, 'Header rule', 0.2), E('wipe', 100, 700));
  const idx = (k.items ?? []).slice(0, 4);
  idx.forEach((it, i) => an(tt(c, `${String(i + 1).padStart(2, '0')}\n${it}`, { x: g.M + i * cw, y: g.M, w: cw - 2 * u, size: 2.3, face: s.y.l, color: t.ink, name: `Index ${i + 1}`, lines: 3 }), E('fade', 200 + i * 120, 500)));
  const sq = by(g, 18, 20, 22) * u;
  an(c.rect(g.M + cw, g.M + 16 * u, sq, sq, t.accent, 'Accent square'), E('pop', 600, 600));
  if (k.off) an(tt(c, k.off, { x: g.M + cw + 1.6 * u, y: g.M + 16 * u + sq - 6 * u, w: sq - 3.2 * u, size: 2.6, face: s.y.l, color: on(t.accent, t.onAccent), name: 'Square label', lines: 1 }), E('fade', 900, 400));
  const r = block(c, s, { head: k.head, sub: k.sub }, { x: g.M, w: g.w, y0: g.M + 18 * u + sq, y1: H - g.M - 6 * u, anchor: 'bottom', hs: by(g, 11, 12.5, 13), ss: 2.8, lines: 4, delay: 500 });
  void r;
  an(tt(c, [k.brand, k.web].filter(Boolean).join('   '), { x: g.M, y: H - g.M - 3 * u, w: g.w, size: 2.3, face: s.y.l, color: t.muted, name: 'Footer', lines: 1 }), E('fade', 1800, 400));
  end(c, k, 7000);
}

/** Announcement memo: top bar, label chip, headline, body, check-list of key points, contact footer on a band. */
export function a6Notice(c: Ctx, k: Copy) {
  const s = sty(c, k), { t } = s, { W, H, u } = c, g = geo(c, 7);
  c.bg(t.bg);
  an(c.rect(0, 0, W, 1.2 * u, t.accent, 'Top band'), E('wipe', 0, 600));
  const y0 = topbar(c, s, k, g.M, g.M, g.w, t.ink, k.date);
  const fb = H - 11 * u;
  const r = block(c, s, { kicker: k.kicker, head: k.head, sub: k.sub }, { x: g.M, w: g.w * 0.92, y0: y0 + 3 * u, y1: H * by(g, 0.55, 0.52, 0.52), hs: by(g, 8, 9, 9.4), ss: 3.2, lines: 3 });
  const pts = (k.items ?? []).slice(0, 4);
  const pstep = Math.min(14 * u, (fb - 4 * u - r.bottom - 5 * u) / Math.max(1, pts.length));
  let y = r.bottom + 5 * u;
  (k.items ?? []).slice(0, 4).forEach((it, i) => {
    if (y > fb - 8 * u) return;
    const D = 4.4 * u;
    const dot = c.circle(g.M + D / 2, y + D / 2, D / 2, t.accent, `Check disc ${i + 1}`);
    const ic = c.icon('lucide:check', g.M + D * 0.2, y + D * 0.2, D * 0.6, on(t.accent, t.onAccent), `Check ${i + 1}`);
    const o = tt(c, it, { x: g.M + D + 2 * u, y: y + 0.2 * u, w: g.w - D - 2 * u, size: 3.3, face: s.y.b, color: t.ink, name: `Point ${i + 1}`, lines: 2 });
    an([dot, ic, ...(o ? [o] : [])], E('fade', 1300 + i * 180, 500));
    y = Math.max(y + pstep, Math.max(y + D, o ? o.y + o.h : 0) + 2.2 * u);
  });
  an(c.rect(0, fb, W, H - fb, t.surface, 'Footer band'), E('fade', 1800, 500));
  an(tt(c, [k.email, k.phone, k.web].filter(Boolean).join('   ·   '), { x: g.M, y: fb + 3.6 * u, w: g.w, size: 2.4, face: s.y.b, color: t.ink, name: 'Contact', lines: 1 }), E('fade', 2000, 500));
  end(c, k, 7500);
}

/** Team welcome: rounded portrait frame (drop-in), offset accent block, welcome kicker, name, role, short bio. */
export function a6Welcome(c: Ctx, k: Copy) {
  const s = sty(c, k), { t } = s, { W, H, u } = c, g = geo(c, 7);
  c.bg(t.bg);
  const tall = g.tall;
  const pw = tall ? g.w * 0.62 : W * 0.4, phh = tall ? H * 0.44 : H - 2 * g.M - 8 * u, px = tall ? g.M : g.M, py = tall ? g.M + 8 * u : g.M + 8 * u;
  an(c.rect(px + 3 * u, py + 3 * u, pw, phh, t.accent2, 'Offset block', { radius: 2 * u }), E('rise', 0, 700));
  an(pic(c, k, 0, px, py, pw, phh, { radius: 2 * u, name: 'Portrait frame' }), E('rise', 200, 800));
  an(lockup(c, k.brand, g.M, g.M, t.ink, s, { size: 2.3 }), E('fade', 100, 500));
  const tx = tall ? g.M : px + pw + 8 * u, tw = tall ? g.w : W - g.M - tx;
  const ty0 = tall ? py + phh + 6 * u : py, ty1 = H - g.M;
  const r = block(c, s, { kicker: k.kicker, head: k.name, sub: k.role }, { x: tx, w: tw, y0: ty0, y1: ty1 - (k.sub ? 18 * u : 0), hs: by(g, 7, 8, 8.4), ss: 3, sColor: ak(s), lines: 2 });
  if (k.sub) {
    an(hair(c, tx, r.bottom + 3 * u, 8 * u, t.accent, 'Bio rule'), E('wipe', 1300, 500));
    an(tt(c, k.sub, { x: tx, y: r.bottom + 5.4 * u, w: tw, size: 2.7, face: s.y.b, color: t.muted, name: 'Bio', lines: 5, maxH: ty1 - r.bottom - 6 * u }), E('fade', 1500, 600));
  }
  end(c, k, 7000);
}

/** Webinar card: calendar block, title, speaker frames with names, time line and register button. */
export function a6Webinar(c: Ctx, k: Copy) {
  const s = sty(c, k), { t } = s, { W, H, u } = c, g = geo(c, 7);
  c.bg(grad(t.bg, t.bg2, 150));
  an(c.circle(W * 0.92, H * 0.08, W * 0.32, withAlpha(t.accent2, 0.35), 'Corner glow'), E('fade', 0, 900));
  const [day, mon] = split(k.date);
  const cbw = 16 * u, cbh = 18 * u;
  an(c.rect(g.M, g.M, cbw, cbh, t.surface, 'Calendar block', { radius: 1.6 * u, shadow: { c: withAlpha('#000000', 0.12), x: 0, y: 0.8 * u, blur: 2.4 * u } }), E('drop', 100, 700));
  an(c.rect(g.M, g.M, cbw, 5 * u, t.accent, 'Calendar top', { radius: 1.6 * u }), E('drop', 100, 700));
  an(tt(c, mon, { x: g.M, y: g.M + 1 * u, w: cbw, size: 2.3, face: s.y.l, color: on(t.accent, t.onAccent), name: 'Month', align: 'center', lines: 1 }), E('drop', 100, 700));
  an(tt(c, day, { x: g.M, y: g.M + 6.4 * u, w: cbw, size: 8, face: s.y.h, color: on(t.surface, t.ink), name: 'Day', align: 'center', lines: 1 }), E('drop', 100, 700));
  an(tt(c, k.kicker, { x: g.M + cbw + 4 * u, y: g.M + 2 * u, w: g.w - cbw - 4 * u, size: 2.6, face: s.y.l, color: ak(s, t.bg), name: 'Kicker', lines: 2 }), E('fade', 300, 500));
  an(tt(c, k.time, { x: g.M + cbw + 4 * u, y: g.M + 9 * u, w: g.w - cbw - 4 * u, size: 2.8, face: s.y.b, color: t.ink, name: 'Time', lines: 2 }), E('fade', 400, 500));
  const spk = (k.items ?? []).slice(0, 3);
  const sTop = H - g.M - 30 * u;
  const r = block(c, s, { head: k.head, sub: k.sub }, { x: g.M, w: g.w, y0: g.M + cbh + 5 * u, y1: sTop - 4 * u, hs: by(g, 7, 7.8, 8.4), lines: 3, delay: 600 });
  void r;
  const D = by(g, 12, 13, 13) * u, sw = g.w / Math.max(2, spk.length);
  spk.forEach((sp, i) => {
    const [nm, role] = split(sp);
    const x = g.M + i * sw;
    an(pic(c, k, i, x, sTop, D, D, { frame: 'circle', name: `Speaker ${i + 1} photo` }), E('pop', 1300 + i * 200, 500));
    const nmo = tt(c, nm, { x: x + D + 2 * u, y: sTop + 1.6 * u, w: sw - D - 3 * u, size: 2.6, face: s.y.l, color: t.ink, name: `Speaker ${i + 1}`, lines: 2 });
    an(nmo, E('fade', 1400 + i * 200, 500));
    an(tt(c, role, { x: x + D + 2 * u, y: (nmo ? nmo.y + nmo.h : sTop + 5 * u) + 0.6 * u, w: sw - D - 3 * u, size: 2.3, face: s.y.b, color: t.muted, name: `Speaker ${i + 1} role`, lines: 2 }), E('fade', 1500 + i * 200, 500));
  });
  btn(c, s, k.cta, g.M, H - g.M - 7 * u, { delay: 2100, radius: 0.8 * u });
  an(tt(c, k.web, { x: g.M + g.w * 0.5, y: H - g.M - 5 * u, w: g.w * 0.5, size: 2.3, face: s.y.l, color: t.muted, name: 'Website', align: 'right', lines: 1 }), E('fade', 2200, 400));
  end(c, k, 7500);
}

/** Process steps: numbered nodes on a vertical line, step title + text, header block on top. */
export function a6Steps(c: Ctx, k: Copy) {
  const s = sty(c, k), { t } = s, { W, H, u } = c, g = geo(c, 7);
  c.bg(t.bg);
  an(c.rect(W * 0.62, 0, W * 0.38, H, t.bg2, 'Side panel'), E('fade', 0, 600));
  const r = block(c, s, { kicker: k.kicker, head: k.head }, { x: g.M, w: g.w * 0.72, y0: g.M, y1: H * by(g, 0.3, 0.27, 0.27), hs: by(g, 7.4, 8.4, 8.8), lines: 3 });
  const list = (k.items ?? []).slice(0, 4);
  const y0 = r.bottom + 5 * u, y1 = H - g.M - 2 * u, step = (y1 - y0) / Math.max(1, list.length);
  const D = 7 * u, lx = g.M + D / 2;
  an(c.rect(lx - 0.15 * u, y0 + D / 2, 0.3 * u, step * (list.length - 1), withAlpha(t.accent, 0.4), 'Step line'), E('wipe', 700, 900));
  list.forEach((it, i) => {
    const [ti, tx0] = split(it);
    const y = y0 + i * step;
    const node = c.circle(lx, y + D / 2, D / 2, i === 0 ? t.accent : t.surface, `Step node ${i + 1}`, { stroke: { c: t.accent, w: Math.max(2, 0.25 * u) } });
    const nn = tt(c, String(i + 1), { x: g.M, y: y + D / 2 - 1.7 * u, w: D, size: 2.8, face: s.y.h, color: i === 0 ? on(t.accent, t.onAccent) : on(t.surface, t.accent, 3), name: `Step number ${i + 1}`, align: 'center', lines: 1 });
    const a = tt(c, ti, { x: g.M + D + 3 * u, y: y + 0.4 * u, w: g.w - D - 3 * u, size: by(g, 3.8, 4.2, 4.2), face: s.y.h, color: t.ink, name: `Step title ${i + 1}`, lines: 1 });
    const b = tt(c, tx0, { x: g.M + D + 3 * u, y: (a ? a.y + a.h : y) + 0.6 * u, w: g.w * 0.72, size: by(g, 2.9, 3.2, 3.2), face: s.y.b, color: t.muted, name: `Step text ${i + 1}`, lines: 2, maxH: step - 6 * u });
    an([node, ...(nn ? [nn] : []), ...(a ? [a] : []), ...(b ? [b] : [])], E('rise', 900 + i * 250, 600));
  });
  end(c, k, 7500);
}

/** Pricing plans: two or three cards (middle highlighted), price, three features with ticks, header. */
export function a6Plans(c: Ctx, k: Copy) {
  const s = sty(c, k), { t } = s, { W, H, u } = c, g = geo(c, 6);
  c.bg(t.bg);
  const r = block(c, s, { kicker: k.kicker, head: k.head }, { x: g.M, w: g.w, y0: g.M, y1: H * by(g, 0.26, 0.24, 0.24), align: 'center', anchor: 'middle', hs: by(g, 6, 6.8, 7.2), lines: 2 });
  const plans = (k.items ?? []).slice(0, 3);
  const n = plans.length, gap = 2 * u, cw = (g.w - gap * (n - 1)) / n;
  const top = r.bottom + 5 * u, bot = H - g.M - (k.note ? 5 * u : 0);
  plans.forEach((p, i) => {
    const [name, price, feats] = split(p);
    const hi = n === 3 ? i === 1 : i === n - 1;
    const x = g.M + i * (cw + gap), y = hi ? top : top + 3 * u, h = bot - y;
    const bg = hi ? t.accent : t.surface, ink = on(bg, hi ? t.onAccent : t.ink), mu = on(bg, hi ? t.onAccent : t.muted);
    const parts: Obj[] = [c.rect(x, y, cw, h, bg, `Plan card ${i + 1}`, { radius: 1.6 * u, ...(hi ? {} : { stroke: { c: t.line, w: 2 } }) })];
    const pad = 3 * u;
    const a = tt(c, name, { x: x + pad, y: y + pad, w: cw - 2 * pad, size: 2.6, face: s.y.l, color: ink, name: `Plan name ${i + 1}`, lines: 1 });
    const b = tt(c, price, { x: x + pad, y: (a ? a.y + a.h : y) + 1.6 * u, w: cw - 2 * pad, size: by(g, 6.4, 7, 7), face: s.y.h, color: ink, name: `Plan price ${i + 1}`, lines: 1 });
    parts.push(...(a ? [a] : []), ...(b ? [b] : []));
    let fy = (b ? b.y + b.h : y) + 3 * u;
    parts.push(hair(c, x + pad, fy - 1.4 * u, cw - 2 * pad, withAlpha(ink, 0.3), `Plan rule ${i + 1}`));
    (feats ?? '').split(';').map((f) => f.trim()).filter(Boolean).slice(0, 4).forEach((f, j) => {
      if (fy > y + h - 6 * u) return;
      parts.push(c.icon('lucide:check', x + pad, fy + 0.2 * u, 2.4 * u, ink, `Plan ${i + 1} tick ${j + 1}`));
      const o = tt(c, f, { x: x + pad + 3.4 * u, y: fy, w: cw - 2 * pad - 3.4 * u, size: 2.3, face: s.y.b, color: mu, name: `Plan ${i + 1} feature ${j + 1}`, lines: 2 });
      if (o) { parts.push(o); fy = o.y + o.h + 1.4 * u; }
    });
    an(parts, E('rise', 600 + i * 200, 700));
  });
  an(tt(c, k.note, { x: g.M, y: H - g.M - 3 * u, w: g.w, size: 2.3, face: s.y.b, color: t.muted, name: 'Note', align: 'center', lines: 1 }), E('fade', 1800, 400));
  end(c, k, 7500);
}

/** Review score: big rating, five stars, review text, reviewer line, platform label, soft quote shape. */
export function a6Review(c: Ctx, k: Copy) {
  const s = sty(c, k), { t } = s, { W, H, u } = c, g = geo(c, 8);
  c.bg(t.bg);
  const cardY = g.M + by(g, 4, 6, 6) * u, cardH = H - cardY - g.M;
  an(c.rect(g.M - 2 * u, cardY, g.w + 4 * u, cardH, t.surface, 'Review card', { radius: 2.4 * u, shadow: { c: withAlpha('#000000', 0.1), x: 0, y: 1 * u, blur: 4 * u } }), E('rise', 0, 700));
  const D = 12 * u;
  an(c.circle(W / 2, cardY, D / 2, t.accent, 'Score disc'), E('pop', 300, 600));
  an(tt(c, k.price ?? '5.0', { x: W / 2 - D / 2, y: cardY - 2.4 * u, w: D, size: 3.8, face: s.y.h, color: on(t.accent, t.onAccent), name: 'Score', align: 'center', lines: 1 }), E('pop', 300, 600));
  const sy = cardY + D / 2 + 4 * u, ss = 4 * u;
  const stars: Obj[] = [];
  for (let i = 0; i < 5; i++) stars.push(c.path(W / 2 - 2.5 * ss - 2 * u + i * (ss + u), sy, ss, ss, star(ss, ss, 5, 0.46), t.accent, `Star ${i + 1}`));
  an(stars, E('pop', 700, 500));
  const r = block(c, s, { head: k.quote ?? k.head }, { x: g.M + 2 * u, w: g.w - 4 * u, y0: sy + ss + 4 * u, y1: cardY + cardH - 16 * u, anchor: 'middle', align: 'center', hs: by(g, 4.6, 5, 5.4), italicHead: true, lines: 6, delay: 900 });
  an(hair(c, W / 2 - 4 * u, r.bottom + 3 * u, 8 * u, t.accent, 'Reviewer rule'), E('wipe', 1500, 400));
  an(tt(c, k.author, { x: g.M, y: r.bottom + 5 * u, w: g.w, size: 2.6, face: s.y.l, color: on(t.surface, t.ink), name: 'Reviewer', align: 'center', lines: 1 }), E('fade', 1600, 500));
  an(tt(c, [k.role, k.brand].filter(Boolean).join('  ·  '), { x: g.M, y: r.bottom + 8.6 * u, w: g.w, size: 2.3, face: s.y.b, color: on(t.surface, t.muted), name: 'Review source', align: 'center', lines: 1 }), E('fade', 1800, 500));
  end(c, k, 7000);
}

/** Roadmap: horizontal track with quarter nodes, alternating labels above / below, header block. */
export function a6Roadmap(c: Ctx, k: Copy) {
  const s = sty(c, k), { t } = s, { W, H, u } = c, g = geo(c, 6);
  c.bg(t.bg);
  an(lockup(c, k.brand, g.M, g.M, t.ink, s, { size: 2.3 }), E('fade', 0, 500));
  const r = block(c, s, { kicker: k.kicker, head: k.head }, { x: g.M, w: g.w, y0: g.M + 9 * u, y1: H * by(g, 0.36, 0.34, 0.34), hs: by(g, 8, 9, 9.4), lines: 3 });
  const items = (k.items ?? []).slice(0, 4), n = items.length;
  const ty = (r.bottom + H - g.M) / 2 + 2 * u, seg = g.w / n;
  an(c.rect(g.M, ty - 0.4 * u, g.w, 0.8 * u, mix(t.accent, t.bg, 0.6), 'Track'), E('wipe', 600, 900));
  an(c.rect(g.M, ty - 0.4 * u, seg * 1.5, 0.8 * u, t.accent, 'Track progress'), E('wipe', 900, 900));
  items.forEach((it, i) => {
    const [q, ti] = split(it);
    const cx = g.M + seg * (i + 0.5), up = i % 2 === 0, done = i < 2;
    const node = c.circle(cx, ty, 2.2 * u, done ? t.accent : t.bg, `Milestone ${i + 1}`, { stroke: { c: t.accent, w: Math.max(2, 0.3 * u) } });
    const stem = c.rect(cx - 0.12 * u, up ? ty - 9 * u : ty + 2.2 * u, 0.24 * u, 6.8 * u, t.line, `Stem ${i + 1}`);
    const qa = tt(c, q, { x: cx - seg / 2 + u, y: up ? ty - 19.6 * u : ty + 10 * u, w: seg - 2 * u, size: 3.2, face: s.y.l, color: ak(s), name: `Quarter ${i + 1}`, align: 'center', lines: 1 });
    const tb = tt(c, ti, { x: cx - seg / 2 + u, y: up ? ty - 15 * u : ty + 14.4 * u, w: seg - 2 * u, size: 3.1, face: s.y.b, color: t.ink, name: `Milestone text ${i + 1}`, align: 'center', lines: 2 });
    an([node, stem, ...(qa ? [qa] : []), ...(tb ? [tb] : [])], E('pop', 1100 + i * 250, 550));
  });
  end(c, k, 7500);
}

/** Hiring board: big headline, open roles as rows with location pills and arrows, apply button. */
export function a6Hiring(c: Ctx, k: Copy) {
  const s = sty(c, k), { t } = s, { W, H, u } = c, g = geo(c, 7);
  c.bg(t.bg);
  const y0 = topbar(c, s, k, g.M, g.M, g.w, t.muted, k.kicker);
  const r = block(c, s, { head: k.head, sub: k.sub }, { x: g.M, w: g.w, y0: y0 + 3 * u, y1: H * by(g, 0.42, 0.4, 0.4), hs: by(g, 9, 10, 11), lines: 2 });
  const roles = (k.items ?? []).slice(0, 4);
  const rh = Math.min(15 * u, Math.max(9 * u, (H - g.M - 11 * u - r.bottom - 4 * u) / Math.max(1, roles.length)));
  let y = r.bottom + 4 * u;
  roles.forEach((it, i) => {
    const [role, where] = split(it);
    if (y + rh > H - g.M - 10 * u) return;
    const box = c.rect(g.M, y, g.w, rh - 1.4 * u, t.surface, `Role row ${i + 1}`, { radius: 1.2 * u });
    const a = tt(c, role, { x: g.M + 3 * u, y: y + (rh - 1.4 * u) / 2 - 2 * u, w: g.w * 0.5, size: 3.4, face: s.y.h, color: on(t.surface, t.ink), name: `Role ${i + 1}`, lines: 1 });
    const b = tt(c, where, { x: g.M + g.w * 0.5, y: y + (rh - 1.4 * u) / 2 - 1.5 * u, w: g.w * 0.5 - 9 * u, size: 2.4, face: s.y.l, color: on(t.surface, t.muted), name: `Role location ${i + 1}`, align: 'right', lines: 1 });
    const ar = c.icon('lucide:arrow-up-right', g.M + g.w - 6.4 * u, y + (rh - 1.4 * u) / 2 - 1.8 * u, 3.6 * u, t.accent, `Role arrow ${i + 1}`);
    an([box, ar, ...(a ? [a] : []), ...(b ? [b] : [])], E('pan', 900 + i * 180, 600));
    y += rh;
  });
  btn(c, s, k.cta, g.M, H - g.M - 7 * u, { delay: 1900, radius: 0.8 * u });
  an(tt(c, k.web ?? k.email, { x: g.M + g.w * 0.45, y: H - g.M - 5 * u, w: g.w * 0.55, size: 2.3, face: s.y.l, color: t.muted, name: 'Website', align: 'right', lines: 1 }), E('fade', 2100, 400));
  end(c, k, 7500);
}

/** Service tiles: header left, 2 x 2 tiles with icon discs, service names and one-line descriptions. */
export function a6Services(c: Ctx, k: Copy) {
  const s = sty(c, k), { t } = s, { W, H, u } = c, g = geo(c, 6);
  c.bg(t.bg);
  const r = block(c, s, { kicker: k.kicker, head: k.head }, { x: g.M, w: g.w * 0.8, y0: g.M, y1: H * by(g, 0.3, 0.28, 0.28), hs: by(g, 6.4, 7.2, 7.6), lines: 3 });
  const list = (k.items ?? []).slice(0, 4), icons = k.icons ?? [];
  const gap = 2 * u, top = r.bottom + 4 * u, bot = H - g.M - (k.web ? 5 * u : 0);
  const tw = (g.w - gap) / 2, th = (bot - top - gap) / 2;
  list.forEach((it, i) => {
    const [name, desc] = split(it);
    const x = g.M + (i % 2) * (tw + gap), y = top + Math.floor(i / 2) * (th + gap);
    const hi = i === 0;
    const bg = hi ? t.accent : t.surface, ink = on(bg, hi ? t.onAccent : t.ink), mu = hi ? ink : on(bg, t.muted);
    const parts: Obj[] = [c.rect(x, y, tw, th, bg, `Tile ${i + 1}`, { radius: 1.6 * u })];
    const D = 7 * u;
    parts.push(c.circle(x + 3 * u + D / 2, y + 3 * u + D / 2, D / 2, hi ? withAlpha(ink, 0.15) : withAlpha(t.accent, 0.14), `Tile ${i + 1} disc`));
    parts.push(c.icon(icons[i] ?? 'lucide:sparkles', x + 3 * u + D * 0.22, y + 3 * u + D * 0.22, D * 0.56, hi ? ink : t.accent, `Tile ${i + 1} icon`));
    const a = tt(c, name, { x: x + 3 * u, y: y + th - 3 * u - 9.6 * u, w: tw - 6 * u, size: 3, face: s.y.h, color: ink, name: `Service ${i + 1}`, lines: 1 });
    const b = tt(c, desc, { x: x + 3 * u, y: (a ? a.y + a.h : y) + 0.8 * u, w: tw - 6 * u, size: 2.3, face: s.y.b, color: mu, name: `Service text ${i + 1}`, lines: 2 });
    parts.push(...(a ? [a] : []), ...(b ? [b] : []));
    an(parts, E('pop', 600 + i * 180, 550));
  });
  an(tt(c, k.web, { x: g.M, y: H - g.M - 3 * u, w: g.w, size: 2.3, face: s.y.l, color: t.muted, name: 'Website', lines: 1 }), E('fade', 1800, 400));
  end(c, k, 7000);
}

/** Donut chart: segmented ring with centre figure, legend with values, header and sample-data note. */
export function a6Donut(c: Ctx, k: Copy) {
  const s = sty(c, k), { t } = s, { W, H, u } = c, g = geo(c, 7);
  c.bg(t.bg);
  const r = block(c, s, { kicker: k.kicker, head: k.head }, { x: g.M, w: g.w, y0: g.M, y1: H * by(g, 0.27, 0.25, 0.25), hs: by(g, 6, 6.8, 7.2), lines: 2 });
  const stats = (k.stats ?? []).slice(0, 4);
  const tot = stats.reduce((a, b) => a + (parseFloat(b.v) || 0), 0) || 1;
  const tall = g.tall;
  const D = tall ? g.w * 0.62 : Math.min(g.w * 0.48, H - r.bottom - g.M - 8 * u);
  const dx = tall ? W / 2 - D / 2 : g.M, dy = r.bottom + 4 * u;
  const cols = [t.accent, mix(t.accent, t.bg, 0.35), t.accent2, mix(t.ink, t.bg, 0.55)];
  let a = 0;
  stats.forEach((st, i) => {
    const sweep = ((parseFloat(st.v) || 0) / tot) * 360;
    an(c.path(dx, dy, D, D, sector(D, D * 0.3, D / 2, a + 1, a + sweep - 1), cols[i]!, `Segment ${i + 1}`), E('pop', 600 + i * 200, 600));
    a += sweep;
  });
  an(tt(c, k.price, { x: dx + D * 0.2, y: dy + D / 2 - 4.6 * u, w: D * 0.6, size: 6, face: s.y.h, color: t.ink, name: 'Centre figure', align: 'center', lines: 1 }), E('fade', 1400, 500));
  const lx = tall ? g.M : dx + D + 6 * u, lw = tall ? g.w / 2 : W - g.M - lx;
  let ly = tall ? dy + D + 4 * u : dy + D / 2 - stats.length * 4.4 * u;
  stats.forEach((st, i) => {
    const x = tall ? g.M + (i % 2) * lw : lx, y = tall ? ly + Math.floor(i / 2) * 7 * u : ly + i * 8.8 * u;
    const sw = c.rect(x, y + 0.6 * u, 2.6 * u, 2.6 * u, cols[i]!, `Legend swatch ${i + 1}`, { radius: 0.5 * u });
    const o = tt(c, `${st.v}  ${st.l}`, { x: x + 4 * u, y, w: lw - 5 * u, size: 2.6, face: s.y.b, color: t.ink, name: `Legend ${i + 1}`, lines: 1 });
    an([sw, ...(o ? [o] : [])], E('fade', 1500 + i * 150, 500));
  });
  void ly;
  an(tt(c, k.note ?? 'Sample data for illustration.', { x: g.M, y: H - g.M - 3 * u, w: g.w, size: 2.3, face: s.y.b, color: t.muted, name: 'Footnote', lines: 1 }), E('fade', 2100, 400));
  end(c, k, 7500);
}

/** Opening hours: title block, day / time rows with dotted leaders, highlighted today, address footer. */
export function a6Hours(c: Ctx, k: Copy) {
  const s = sty(c, k), { t } = s, { W, H, u } = c, g = geo(c, 8);
  c.bg(t.bg);
  an(c.rect(3 * u, 3 * u, W - 6 * u, H - 6 * u, NONE, 'Border', { stroke: { c: t.line, w: Math.max(1.5, 0.15 * u) } }), E('fade', 0, 600));
  const rows = (k.items ?? []).slice(0, 7);
  const rh = Math.min(by(g, 10, 12, 12) * u, (H * 0.62) / Math.max(1, rows.length)), listH = rows.length * rh;
  const r = block(c, s, { kicker: k.kicker, head: k.head }, { x: g.M, w: g.w, y0: g.M, y1: H - g.M - listH - 10 * u, align: 'center', anchor: 'middle', hs: by(g, 8.4, 9.4, 9.6), lines: 2 });
  let y = r.bottom + 5 * u;
  rows.forEach((it, i) => {
    const [day, time] = split(it);
    const hi = i === Number(k.labels?.today ?? -1);
    const parts: Obj[] = [];
    if (hi) parts.push(c.rect(g.M - 2 * u, y - 1.4 * u, g.w + 4 * u, 3.3 * u * 1.3 + 2.8 * u, withAlpha(t.accent, 0.14), `Today highlight`, { radius: 0.8 * u }));
    const a = tt(c, day, { x: g.M, y, w: g.w * 0.45, size: 3.3, face: s.y.l, color: t.ink, name: `Day ${i + 1}`, lines: 1 });
    const b = tt(c, time, { x: g.M + g.w * 0.5, y, w: g.w * 0.5, size: 3.3, face: s.y.b, color: t.ink, name: `Hours ${i + 1}`, align: 'right', lines: 1 });
    if (a && b) {
      c.hug(a); c.hug(b);
      let dots = '';
      for (let x = a.x + a.w + 1.6 * u; x < b.x - 1.6 * u; x += 1.4 * u) dots += circ(x - g.M, 0.3 * u, 0.22 * u);
      if (dots) parts.push(c.path(g.M, y + a.h * 0.62, g.w, 0.6 * u, dots, t.line, `Leader ${i + 1}`));
      parts.push(a, b);
    }
    an(parts, E('fade', 700 + i * 120, 400));
    y += rh;
  });
  an(tt(c, k.place, { x: g.M, y: H - g.M - 4 * u, w: g.w, size: 2.4, face: s.y.l, color: t.muted, name: 'Address', align: 'center', lines: 1 }), E('fade', 1800, 400));
  end(c, k, 7000);
}

/** Case-study result: client lockup, before -> after metric with arrow, short story, quote line. */
export function a6Result(c: Ctx, k: Copy) {
  const s = sty(c, k), { t } = s, { W, H, u } = c, g = geo(c, 7);
  c.bg(t.bg);
  an(c.rect(0, H * 0.5, W, H * 0.5, t.bg2, 'Lower panel'), E('fade', 0, 600));
  const y0 = topbar(c, s, k, g.M, g.M, g.w, t.muted, k.kicker);
  const r = block(c, s, { head: k.head }, { x: g.M, w: g.w, y0: y0 + 2 * u, y1: H * 0.46, hs: by(g, 8, 9, 9.4), lines: 3, anchor: 'middle' });
  void r;
  const [b, a] = (k.stats ?? []);
  const my = H * 0.5 + 6 * u, half = (g.w - 12 * u) / 2;
  const before = tt(c, b?.v, { x: g.M, y: my, w: half, size: by(g, 11, 12, 12), face: s.y.h, color: t.muted, name: 'Before figure', lines: 1 });
  const after = tt(c, a?.v, { x: g.M + half + 12 * u, y: my, w: half, size: by(g, 11, 12, 12), face: s.y.h, color: ak(s, t.bg2, 3), name: 'After figure', lines: 1 });
  an(before, E('rise', 800, 600)); an(after, E('rise', 1300, 600));
  const ay = my + (before?.h ?? 10 * u) / 2 - 1.8 * u;
  an(c.path(g.M + half + 2 * u, ay, 8 * u, 3.6 * u, poly([[0, 1.3 * u], [5.6 * u, 1.3 * u], [5.6 * u, 0], [8 * u, 1.8 * u], [5.6 * u, 3.6 * u], [5.6 * u, 2.3 * u], [0, 2.3 * u]]), t.accent, 'Arrow'), E('pan', 1100, 500), loop('pulse', 2000));
  const ly = my + (before?.h ?? 10 * u) + 1 * u;
  an(tt(c, b?.l, { x: g.M, y: ly, w: half, size: 2.4, face: s.y.l, color: t.muted, name: 'Before label', lines: 2 }), E('fade', 1000, 400));
  an(tt(c, a?.l, { x: g.M + half + 12 * u, y: ly, w: half, size: 2.4, face: s.y.l, color: t.ink, name: 'After label', lines: 2 }), E('fade', 1400, 400));
  an(tt(c, k.sub, { x: g.M, y: ly + 8 * u, w: g.w, size: 3.2, face: s.y.b, color: t.ink, name: 'Story', lines: 3, maxH: H - g.M - 6 * u - (ly + 8 * u) }), E('fade', 1700, 500));
  an(tt(c, k.note, { x: g.M, y: H - g.M - 3 * u, w: g.w, size: 2.3, face: s.y.b, color: t.muted, name: 'Footnote', lines: 1 }), E('fade', 2000, 400));
  end(c, k, 7500);
}
void poly; void grad;
