/**
 * W5-Q web banners (1200 × 628 web banner, 1640 × 624 Facebook cover). Copy: kicker, head, sub, cta, price, old,
 * date, time, web, brand, name, role, items; labels: photo, offer, code, timer ("02|14|36|09"), units, field, speakers.
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  th, T, vs, box, outline, lab, mix, frame, vmid, withAlpha, sp, pp, rrect, ellPts,
  bigWord, dfc, fz, hint, btn, MASK, burst, browserD, envD2, starPts, type Th,
} from './w5q-kit.ts';
import { polaroid } from './w4m-kit.ts';

/** Wide covers (fb-cover) get larger type. */
const Z = (c: Ctx) => (c.W > c.H * 2.2 ? 1.22 : 1);

/** Left copy block (kicker, head, sub, CTA) fitted to [y0, y1]. */
function copyBlock(c: Ctx, k: Copy, t: Th, x: number, w: number, y0: number, y1: number, o: { head?: number; align?: 'left' | 'center'; ctaBg?: string; ctaFg?: string; anchor?: 'top' | 'middle' } = {}) {
  const u = c.u * Z(c), al = o.align ?? 'left';
  return vs(c, x, w, y0, y1, [
    { s: k.kicker, size: fz(c, 2.6 * u), color: t.acc, face: t.lf, name: 'Kicker', lines: 2 },
    { s: k.head, size: (o.head ?? 10) * u, color: t.ink, face: dfc(k, t), name: 'Headline', lines: 3, gap: 1.2, lineH: 1.0 },
    { s: k.sub, size: fz(c, 3.2 * u), color: t.mut, face: t.bf, name: 'Subhead', lines: 3, gap: 2 },
    (kk: number) => { const b = btn(c, k.cta, al === 'center' ? x + w / 2 : x, 0, fz(c, 3.2 * u * kk), o.ctaBg ?? t.fill, o.ctaFg ?? t.onFill, { anchor: al === 'center' ? 'center' : 'left', face: { ...t.bf, weight: 700 } }); return b ? [b.b, b.t] : null; },
  ], { anchor: o.anchor ?? 'middle', align: al, gap: 3 });
}

/* 1. Slash: photo on the right with a slanted edge and accent stripe, copy left. */
export function q5BnSlash(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u * Z(c), W = c.W, H = c.H, m = 7 * u;
  const px = W * 0.48;
  { const sw = W - px + 3 * u; c.path(px - 3 * u, 0, sw, H, `M${(0.18 * (W - px)).toFixed(1)} 0H${sw.toFixed(1)}V${H}H0Z`, t.fill, 'Accent stripe'); }
  frame(c, px, 0, W - px, H, MASK.slantL, hint(k, 0), { name: 'Photo' });
  T(c, k.brand, m, m * 0.8, px - 2 * m, fz(c, 2.6 * u), t.ink, { name: 'Brand', face: { ...t.bf, weight: 700 }, lines: 1 });
  copyBlock(c, k, t, m, px - m * 1.6, m * 0.8 + 6 * u, H - m * 0.8);
}

/* 2. Float: centred headline with floating geometric confetti around the edges. */
export function q5BnFloat(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u * Z(c), W = c.W, H = c.H;
  const cols = [t.fill, t.fill2, mix(t.fill, c.pal.bg, 0.6)];
  const spots: [number, number, number, string][] = [[0.06, 0.18, 7, 'circle'], [0.14, 0.78, 5, 'ring'], [0.24, 0.12, 3, 'plus'], [0.84, 0.16, 6, 'ring'], [0.93, 0.62, 8, 'circle'], [0.78, 0.86, 4, 'plus'], [0.04, 0.5, 3, 'dot'], [0.97, 0.3, 3, 'dot'], [0.3, 0.9, 3, 'squig'], [0.7, 0.08, 3, 'squig']];
  spots.forEach(([fx, fy, s, kind], i) => {
    const x = fx * W, y = fy * H, r = s * u, col = cols[i % 3]!, nm = `Float ${i + 1}`;
    if (kind === 'circle') c.circle(x, y, r, col, nm);
    else if (kind === 'ring') c.circle(x, y, r, { t: 'none' }, nm, { stroke: { c: col, w: 1.2 * u } });
    else if (kind === 'dot') c.circle(x, y, r * 0.6, col, nm);
    else if (kind === 'plus') c.path(x - r, y - r, 2 * r, 2 * r, pp([[r * 0.7, 0], [r * 1.3, 0], [r * 1.3, r * 0.7], [2 * r, r * 0.7], [2 * r, r * 1.3], [r * 1.3, r * 1.3], [r * 1.3, 2 * r], [r * 0.7, 2 * r], [r * 0.7, r * 1.3], [0, r * 1.3], [0, r * 0.7], [r * 0.7, r * 0.7]]), col, nm);
    else { const pts: [number, number][] = []; for (let j = 0; j <= 24; j++) pts.push([j * r * 0.25, r * 0.6 + Math.sin(j * 0.8) * r * 0.5]); c.path(x - 3 * r, y - r, 6 * r, 2 * r, pts.map(([a, b], j) => `${j ? 'L' : 'M'}${a.toFixed(1)} ${b.toFixed(1)}`).join(''), { t: 'none' }, nm, { stroke: { c: col, w: 0.9 * u, cap: 'round' } }); }
  });
  copyBlock(c, k, t, W * 0.16, W * 0.68, 6 * u, H - 6 * u, { align: 'center', head: 14 });
}

/* 3. Webinar: date tile, title + time, two speaker frames with names, register button. labels.speakers "Name|Role;Name|Role". */
export function q5BnWebinar(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u * Z(c), W = c.W, H = c.H, m = 7 * u;
  box(c, 0, 0, W, H, c.pal.bg, 'Background');
  const ts = H * 0.34;
  box(c, m, m, ts, ts, t.fill, 'Date tile', 1.6 * u);
  const mo = T(c, lab(k, 'month', 'May'), m, m + ts * 0.1, ts, fz(c, ts * 0.17), t.onFill, { name: 'Month', face: t.lf, lines: 1, align: 'center' });
  bigWord(c, lab(k, 'day', '21'), m, mo.y + mo.h, ts, ts * 0.52, t.onFill, dfc(k, t), { name: 'Day' });
  const sp0 = (lab(k, 'speakers') || '').split(';').map((s) => sp(s)).filter((x) => x[0]);
  const rw = W * 0.34, rx = W - m - rw;
  const tx = m, tw = rx - m - 4 * u;
  vs(c, tx, tw, m + ts + 4 * u, H - m, [
    { s: k.head, size: 11 * u, color: t.ink, face: dfc(k, t), name: 'Headline', lines: 3, lineH: 1.0 },
    { s: [k.date, k.time].filter(Boolean).join('  ·  '), size: fz(c, 3 * u), color: t.acc, face: { ...t.bf, weight: 700 }, name: 'Date and time', lines: 2, gap: 2 },
  ], { anchor: 'top' });
  vs(c, m + ts + 4 * u, rx - (m + ts + 8 * u), m, m + ts, [
    { s: k.kicker, size: fz(c, 2.6 * u), color: t.acc, face: t.lf, name: 'Kicker', lines: 2 },
    { s: k.sub, size: fz(c, 3 * u), color: t.mut, face: t.bf, name: 'Subhead', lines: 3, gap: 1.2 },
  ], { anchor: 'middle' });
  box(c, rx, 0, rw + m, H, c.pal.bg2, 'Speaker panel');
  const st = th(c, k, c.pal.bg2);
  const n = Math.max(1, sp0.length), cw = rw / n, d = Math.min(cw * 0.7, H * 0.38);
  sp0.forEach(([nm, role], i) => {
    const cx = rx + cw * (i + 0.5);
    c.circle(cx, m + d / 2 + 2 * u, d / 2 + 1.2 * u, t.fill, `Speaker ${i + 1} ring`);
    frame(c, cx - d / 2, m + 2 * u, d, d, 'circle', 'none', { name: `Speaker ${i + 1} photo` });
    vs(c, cx - cw / 2 + u, cw - 2 * u, m + d + 5 * u, H - m - 12 * u, [
      { s: nm, size: fz(c, 3 * u), color: st.ink, face: { ...t.hf }, name: `Speaker ${i + 1} name`, lines: 2 },
      { s: role, size: fz(c, 2.4 * u), color: st.mut, face: t.bf, name: `Speaker ${i + 1} role`, lines: 2, gap: 0.4 },
    ], { anchor: 'top', align: 'center' });
  });
  btn(c, k.cta, rx + rw / 2, H - m - 7 * u, fz(c, 3 * u), t.fill, t.onFill, { anchor: 'center', face: { ...t.bf, weight: 700 } });
}

/* 4. Percent: giant offer on an accent block, copy + code chip, round product photo with burst. */
export function q5BnPercent(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u * Z(c), W = c.W, H = c.H, m = 6 * u;
  const bw = Math.min(W * 0.27, H * 0.62);
  box(c, 0, 0, bw, H, t.fill, 'Offer block');
  const off = sp(lab(k, 'offer', '40%|OFF'));
  const a = bigWord(c, off[0]!, m * 0.7, 0, bw - 1.4 * m, H * 0.4, t.onFill, dfc(k, t), { name: 'Offer value' });
  const b = bigWord(c, off[1] ?? 'OFF', m * 0.7, 0, bw - 1.4 * m, H * 0.2, t.onFill, dfc(k, t), { name: 'Offer word' });
  const tot = a.h + b.h; a.y = Math.round((H - tot) / 2); b.y = Math.round(a.y + a.h);
  const d = H * 0.66, cx = W - m - d / 2, cy = H / 2;
  c.circle(cx, cy, d / 2 + 2.4 * u, mix(t.fill2, c.pal.bg, 0.4), 'Photo halo');
  frame(c, cx - d / 2, cy - d / 2, d, d, 'circle', hint(k, 0), { name: 'Photo' });
  if (k.price) burst(c, cx + d * 0.36, cy - d * 0.34, H * 0.14, t.fill2, k.price, k.old ? `was ${k.old}` : undefined, dfc(k, t), { ink: t.onFill2 });
  const x = bw + m, w = cx - d / 2 - 5 * u - x;
  vs(c, x, w, m, H - m, [
    { s: k.kicker, size: fz(c, 2.6 * u), color: t.acc, face: t.lf, name: 'Kicker', lines: 2 },
    { s: k.head, size: 9 * u, color: t.ink, face: dfc(k, t), name: 'Headline', lines: 3, gap: 1.2, lineH: 1.0 },
    { s: k.sub, size: fz(c, 3 * u), color: t.mut, face: t.bf, name: 'Subhead', lines: 2, gap: 1.6 },
    (kk: number) => { if (!lab(k, 'code')) return null; const ch = btn(c, `Code ${lab(k, 'code')}`, x, 0, fz(c, 3 * u * kk), c.pal.bg, t.acc, { outline: true, face: { ...t.bf, weight: 700 }, name: 'Code' }); return ch ? [ch.b, ch.t] : null; },
    (kk: number) => { const bb = btn(c, k.cta, x, 0, fz(c, 3.2 * u * kk), t.ink, contrastOk(t.ink) ? '#ffffff' : '#111111', { face: { ...t.bf, weight: 700 } }); return bb ? [bb.b, bb.t] : null; },
  ], { anchor: 'middle', gap: 2.4 });
}
const contrastOk = (ink: string) => { const v = parseInt(ink.slice(1), 16); const r = (v >> 16) & 255, g = (v >> 8) & 255, b = v & 255; return r * 0.3 + g * 0.59 + b * 0.11 < 140; };

/* 5. Timer: headline with countdown tiles (days, hours, minutes, seconds) and CTA. labels.timer "02|14|36|09". */
export function q5BnTimer(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u * Z(c), W = c.W, H = c.H, m = 7 * u;
  c.path(0, 0, W, H, pp([[W * 0.55, 0], [W, 0], [W, H], [W * 0.45, H]]), mix(c.pal.bg2, c.pal.bg, 0.2), 'Diagonal panel');
  const lw = W * 0.46;
  copyBlock(c, k, t, m, lw - m, m, H - m, { head: 9.5 });
  const vals = sp(lab(k, 'timer', '02|14|36|09')), units = sp(lab(k, 'units', 'Days|Hours|Mins|Secs'));
  const n = vals.length, g = 2.4 * u, x0 = lw + 4 * u, tw = (W - m - x0 - g * (n - 1)) / n, th0 = Math.min(tw * 1.15, H * 0.5);
  const y0 = (H - th0) / 2 - 3 * u;
  T(c, lab(k, 'ends', 'Offer ends in'), x0, y0 - 7 * u, W - m - x0, fz(c, 2.8 * u), t.ink, { name: 'Timer label', face: t.lf, lines: 1, align: 'center' });
  vals.forEach((v, i) => {
    const x = x0 + i * (tw + g);
    box(c, x, y0, tw, th0, t.ink, `Timer tile ${i + 1}`, 1.6 * u);
    box(c, x, y0 + th0 / 2 - 0.15 * u, tw, 0.3 * u, withAlpha(c.pal.bg, 0.25), `Timer split ${i + 1}`);
    const ink = contrastOk(t.ink) ? '#ffffff' : '#111111';
    const vt = bigWord(c, v, x + 1.4 * u, 0, tw - 2.8 * u, th0 * 0.56, ink, dfc(k, t), { name: `Timer value ${i + 1}` });
    vmid(vt, y0 + th0 / 2);
    T(c, units[i], x - g / 2, y0 + th0 + 1.6 * u, tw + g, fz(c, 2.4 * u), t.mut, { name: `Timer unit ${i + 1}`, face: t.lf, lines: 1, align: 'center' });
  });
}

/* 6. Device: browser window with skeleton UI and chart, feature chips, copy left. items = chip labels. */
export function q5BnDevice(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u * Z(c), W = c.W, H = c.H, m = 7 * u;
  const bx = W * 0.5, by = m * 1.2, bw = W - bx + 6 * u, bh = H - by + 6 * u, bar = 6 * u;
  c.circle(bx + bw * 0.55, H * 0.5, H * 0.55, mix(t.fill, c.pal.bg, 0.85), 'Glow');
  const [fr, dots] = browserD(bw, bh, bar);
  c.path(bx, by, bw, bh, fr, '#ffffff', 'Browser window', { shadow: { c: withAlpha('#0f172a', 0.18), x: 0, y: 1 * u, blur: 4 * u } });
  c.path(bx, by, bw, bar, dots, mix(t.fill, '#ffffff', 0.4), 'Browser dots');
  box(c, bx, by + bar, bw, 0.25 * u, '#e5e7eb', 'Browser rule');
  const ix = bx + 4 * u, iy = by + bar + 4 * u, iw = bw - 8 * u;
  box(c, ix, iy, iw * 0.24, bh - bar - 8 * u, '#f1f5f9', 'Sidebar', 1 * u);
  for (let i = 0; i < 4; i++) box(c, ix + 2 * u, iy + 3 * u + i * 5 * u, iw * 0.24 - 4 * u, 2 * u, i === 0 ? t.fill : '#dbe2ea', `Menu bar ${i + 1}`, 1 * u);
  const cx0 = ix + iw * 0.28, cw = iw * 0.72;
  [0, 1, 2].forEach((i) => { box(c, cx0 + i * (cw / 3), iy, cw / 3 - 2 * u, 12 * u, '#f8fafc', `Stat card ${i + 1}`, 1 * u, { stroke: { c: '#e5e7eb', w: 0.2 * u } }); box(c, cx0 + i * (cw / 3) + 2 * u, iy + 3 * u, cw / 6, 2.4 * u, i === 1 ? t.fill2 : t.fill, `Stat card ${i + 1} value`, 0.6 * u); box(c, cx0 + i * (cw / 3) + 2 * u, iy + 7 * u, cw / 4, 1.4 * u, '#dbe2ea', `Stat card ${i + 1} label`, 0.6 * u); });
  const chY = iy + 16 * u, chH = by + bh - chY - 6 * u;
  const bars = [0.4, 0.55, 0.45, 0.7, 0.62, 0.85, 0.78];
  bars.forEach((v, i) => box(c, cx0 + i * (cw / bars.length) + 1 * u, chY + chH * (1 - v), cw / bars.length - 2.4 * u, chH * v, i === bars.length - 2 ? t.fill : mix(t.fill, '#ffffff', 0.6), `Chart bar ${i + 1}`, 0.8 * u));
  const lw = bx - m - 4 * u;
  vs(c, m, lw, m, H - m, [
    { s: k.kicker, size: fz(c, 2.6 * u), color: t.acc, face: t.lf, name: 'Kicker', lines: 2 },
    { s: k.head, size: 9 * u, color: t.ink, face: dfc(k, t), name: 'Headline', lines: 3, gap: 1.2, lineH: 1.0 },
    { s: k.sub, size: fz(c, 3 * u), color: t.mut, face: t.bf, name: 'Subhead', lines: 2, gap: 1.6 },
    (kk: number) => { const out: ReturnType<typeof box>[] = []; let x = m; const objs: (typeof out[number] | ReturnType<typeof T>)[] = []; (k.items ?? []).slice(0, 3).forEach((s, i) => { const cbg = mix(t.fill, c.pal.bg, 0.85); const ch = btn(c, s, x, 0, fz(c, 2.4 * u * kk), cbg, th(c, k, cbg).acc, { face: { ...t.bf, weight: 700 }, name: `Feature ${i + 1}` }); if (ch) { if (x + ch.w > m + lw) { c.drop(ch.b); c.drop(ch.t); return; } objs.push(ch.b, ch.t); x += ch.w + 1.4 * u; } }); return objs.length ? objs : null; },
    (kk: number) => { const b = btn(c, k.cta, m, 0, fz(c, 3.2 * u * kk), t.fill, t.onFill, { face: { ...t.bf, weight: 700 } }); return b ? [b.b, b.t] : null; },
  ], { anchor: 'middle', gap: 2.6 });
}

/* 7. Subscribe: envelope with a letter card, headline, faux email field + button. labels.field placeholder. */
export function q5BnSubscribe(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u * Z(c), W = c.W, H = c.H, m = 7 * u;
  const ew = W * 0.3, eh = ew * 0.62, ex = m, ey = H * 0.55 - eh / 2;
  c.circle(ex + ew / 2, H / 2, ew * 0.62, mix(t.fill, c.pal.bg, 0.82), 'Envelope halo');
  const lc = c.rect(ex + ew * 0.12, ey - eh * 0.45, ew * 0.76, eh * 0.9, '#ffffff', 'Letter', { radius: 1 * u, shadow: { c: withAlpha('#000000', 0.12), x: 0, y: 0.4 * u, blur: 1.6 * u } });
  for (let i = 0; i < 3; i++) box(c, lc.x + 3 * u, lc.y + 3 * u + i * 3.2 * u, (lc.w - 6 * u) * (i === 2 ? 0.6 : 1), 1.4 * u, i === 0 ? t.fill : '#e2e8f0', `Letter line ${i + 1}`, 0.6 * u);
  const [body, flap] = envD2(ew, eh);
  c.path(ex, ey, ew, eh, body, t.fill, 'Envelope');
  c.path(ex, ey, ew, eh, flap, mix(t.fill, '#000000', 0.15), 'Envelope flap');
  c.path(ex + ew * 0.78, ey - eh * 0.6, H * 0.12, H * 0.12, pp(starPts(H * 0.06, H * 0.06, H * 0.06, 4, 0.35)), t.fill2, 'Sparkle');
  const x = ex + ew + 7 * u, w = W - m - x;
  const hd = vs(c, x, w, m, H - m - 16 * u, [
    { s: k.kicker, size: fz(c, 2.6 * u), color: t.acc, face: t.lf, name: 'Kicker', lines: 2 },
    { s: k.head, size: 9 * u, color: t.ink, face: dfc(k, t), name: 'Headline', lines: 3, gap: 1.2, lineH: 1.0 },
    { s: k.sub, size: fz(c, 3 * u), color: t.mut, face: t.bf, name: 'Subhead', lines: 2, gap: 1.6 },
  ], { anchor: 'middle' });
  const fy = hd.bottom + 4 * u, fh = 10 * u;
  box(c, x, fy, w, fh, '#ffffff', 'Email field', fh / 2, { stroke: { c: mix(t.ink, c.pal.bg, 0.7), w: 0.3 * u } });
  const b = btn(c, k.cta, x + w - 1.2 * u, fy + fh / 2 - fz(c, 3 * u) * 0.95, fz(c, 3 * u), t.fill, t.onFill, { anchor: 'right', face: { ...t.bf, weight: 700 } });
  const ph = T(c, lab(k, 'field', 'your@email.example'), x + 4 * u, 0, w - (b ? b.w : 0) - 7 * u, fz(c, 2.8 * u), '#5b6472', { name: 'Field placeholder', face: t.bf, lines: 1 });
  vmid(ph, fy + fh / 2);
  void rrect; void ellPts;
}

/* 8. Polaroids: three tilted photo prints with tape, copy left. */
export function q5BnPolaroid(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u * Z(c), W = c.W, H = c.H, m = 7 * u;
  c.bg(c.pal.bg2);
  const pw = H * 0.5, base = W * 0.55;
  const spots: [number, number, number][] = [[base + pw * 0.45, H * 0.45, -8], [base + pw * 1.2, H * 0.58, 5], [base + pw * 1.95, H * 0.42, -4]];
  spots.forEach(([x, y, r], i) => {
    if (x + pw * 0.5 > W + pw * 0.2) return;
    polaroid(c, x, y, pw, r, hint(k, i));
  });
  const bt = th(c, k, c.pal.bg2);
  copyBlock(c, k, bt, m, base - m - 2 * u, m, H - m, { head: 9.5 });
  outline(c, 2 * u, 2 * u, W - 4 * u, H - 4 * u, mix(bt.ink, c.pal.bg2, 0.8), 0.3 * u, 'Border');
}
