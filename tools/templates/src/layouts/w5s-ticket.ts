/**
 * W5-S event tickets (200 × 70 mm). Copy: kicker (presenter), head (event), sub (tagline / line-up), date, time,
 * place, price, brand; labels: type (admission type), no (ticket number), sec/row/seat, gate, team1/team2, days
 * ("FRI|SAT|SUN"), on (index of active days "0,1,2"), film/screen, df (display font).
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  th, T, vs, box, outline, hr, vr, lab, on, mix, vmid, r2, withAlpha, pp, rrect, ellPts, hole, disc, thick, starPts,
  qr, fz, L, F, lf, rd, dark, fieldRow, ticketNotchD, rollTicketD, sprocketsD, barsD, hillsD, raysD, annulus, star,
  wavesD, type Th, type Face,
} from './w5s-kit.ts';

/** Dashed vertical perforation at x. */
function perf(c: Ctx, x: number, y0: number, y1: number, col: string) {
  const u = c.u;
  return c.shape('line', x - u, y0, 2 * u, y1 - y0, col, 'Perforation', { stroke: { c: col, w: Math.max(3, 0.35 * u), dash: [1.6 * u, 1.2 * u] }, rot: 0 } as never);
}
/** Vertical perforation as a thin rotated line (a line shape spans its width, so draw it as a rotated box). */
function perfV(c: Ctx, x: number, y0: number, y1: number, col: string) {
  const u = c.u, h = y1 - y0;
  const o = c.shape('line', x - h / 2, y0 + h / 2 - u, h, 2 * u, col, 'Perforation', { stroke: { c: col, w: Math.max(3, 0.35 * u), dash: [1.6 * u, 1.2 * u] } });
  o.rot = 90;
  return o;
}
void perf;
/** Rotated text centred on (cx, cy) with rotation deg (-90 / 90). */
function rotText(c: Ctx, s: string, cx: number, cy: number, len: number, size: number, col: string, face: Face, deg = -90, name = 'Vertical text') {
  const t = T(c, s, 0, 0, len, size, col, { face, name, align: 'center', lines: 1 });
  t.rot = deg; t.x = r2(cx - t.w / 2); t.y = r2(cy - t.h / 2);
  c.overlapOk.add(t.id);
  return t;
}
const seat = (k: Copy) => [`Sec|${lab(k, 'sec', 'A')}`, `Row|${lab(k, 'row', '12')}`, `Seat|${lab(k, 'seat', '07')}`];

/** 1. Classic roll ticket: scalloped ends, double frame, huge ADMIT ONE, serials both ends. */
export function s5TkRoll(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H;
  c.bg(lab(k, 'back', c.pal.dark ? '#f4efe4' : mix(c.pal.bg, '#ffffff', 0.5)));
  const tc = c.pal.accent;
  c.path(0, 0, W, H, rollTicketD(W, H, 6), tc, 'Ticket body');
  const ink = on(c, tc);
  const t = th(c, k, tc);
  outline(c, 12 * u, 5 * u, W - 24 * u, H - 10 * u, ink, Math.max(3, 0.4 * u), 'Frame', 1.2 * u);
  outline(c, 14 * u, 7 * u, W - 28 * u, H - 14 * u, ink, Math.max(2, 0.18 * u), 'Frame inner', 0.8 * u);
  const sn = lab(k, 'no', 'No 004127');
  const mono = F('courier-prime', 700);
  rotText(c, sn, 7 * u, H / 2, H * 0.8, fz(c, 3.9 * u), ink, mono, -90, 'Serial left');
  rotText(c, sn, W - 7 * u, H / 2, H * 0.8, fz(c, 3.9 * u), ink, mono, 90, 'Serial right');
  const df = lf(k, 'df', F('alfa-slab-one'), 400);
  const top = T(c, k.kicker, 18 * u, 10 * u, W - 36 * u, fz(c, 4 * u), ink, { face: t.lf, name: 'Presenter', align: 'center', lines: 1 });
  const big = T(c, lab(k, 'big', 'Admit One'), 18 * u, 0, W - 36 * u, 30 * u, ink, { face: df, name: 'Admit', align: 'center', lines: 1, upper: true });
  vmid(big, H * 0.45);
  const st = (x: number) => c.path(x, H * 0.45 - 4 * u, 8 * u, 8 * u, star(8 * u), ink, 'Star');
  const hb = c.hug(big, 0);
  st(hb.x - 13 * u); st(hb.x + hb.w + 5 * u);
  const ev = T(c, [k.head, k.date, k.price].filter(Boolean).join('  ·  '), 18 * u, 0, W - 36 * u, fz(c, 4.6 * u), ink, { face: t.hf, name: 'Event line', align: 'center', lines: 1 });
  ev.y = r2(H - 10 * u - ev.h);
  void top;
}

/** 2. Vinyl: half record on the left, line-up, stub with price. */
export function s5TkVinyl(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H;
  const bg = c.pal.dark ? c.pal.bg : '#141414';
  const sx = W * 0.78, nr = 4 * u;
  c.bg(lab(k, 'back', mix(c.pal.bg, '#ffffff', 0.6)));
  c.path(0, 0, W, H, ticketNotchD(W, H, [sx], nr, 3 * u), bg, 'Ticket body');
  const t = th(c, k, bg);
  // record
  const R = H * 0.47, cx = 0, cy = H / 2;
  const rec = c.path(cx - R, cy - R, 2 * R, 2 * R, pp(ellPts(R, R, R, R, 0, 96)), '#0b0b0b', 'Record');
  void rec;
  let grooves = '';
  for (let i = 1; i < 7; i++) { const r = R * (0.42 + i * 0.08); grooves += pp(ellPts(R, R, r, r, 0, 96)) + hole(ellPts(R, R, r - Math.max(2, 0.18 * u), r - Math.max(2, 0.18 * u), 0, 96)); }
  const gr = c.path(cx - R, cy - R, 2 * R, 2 * R, grooves, '#2a2a2a', 'Record grooves');
  void gr;
  const lr = R * 0.36;
  const lbl = c.path(cx - lr, cy - lr, 2 * lr, 2 * lr, pp(ellPts(lr, lr, lr, lr, 0, 64)), c.pal.accent, 'Record label');
  void lbl;
  c.circle(cx, cy, 1.4 * u, bg, 'Spindle hole');
  const x = R + 8 * u, w = sx - x - 8 * u;
  vs(c, x, w, 8 * u, H - 8 * u, [
    { s: k.kicker, size: fz(c, 4 * u), color: rd(c.pal.accent, bg), face: t.lf, name: 'Presenter', lines: 1 },
    { s: k.head, size: 17 * u, color: '#ffffff', face: lf(k, 'df', t.hf, 700), name: 'Event', lines: 1, gap: 1 },
    { s: k.sub, size: fz(c, 4.4 * u), color: rd('#cfcfcf', bg), face: t.bf, name: 'Line-up', lines: 2, gap: 1.2 },
    (kk: number) => { const y = 0; const items = [`Date|${k.date ?? ''}`, `Doors|${k.time ?? ''}`, `Venue|${k.place ?? ''}`]; const b = fieldRow(c, items, x, y, w, fz(c, 3.8 * u * kk), fz(c, 4.6 * u * kk), rd(c.pal.accent, bg), '#ffffff', t.lf, t.hf); void b; return c.objs.slice(-6); },
  ], { anchor: 'middle' });
  perfV(c, sx, 6 * u, H - 6 * u, mix('#ffffff', bg, 0.5));
  const stx = sx + 6 * u, stw = W - stx - 6 * u;
  vs(c, stx, stw, 8 * u, H - 8 * u, [
    { s: lab(k, 'type', 'General admission'), size: fz(c, 3.8 * u), color: rd(c.pal.accent, bg), face: t.lf, name: 'Admission type', lines: 2 },
    { s: k.price, size: 14 * u, color: '#ffffff', face: t.hf, name: 'Price', lines: 1, gap: 1 },
    { s: lab(k, 'no', 'No. 0417'), size: fz(c, 3.8 * u), color: rd('#bdbdbd', bg), face: F('ibm-plex-mono', 500), name: 'Ticket number', lines: 1, gap: 1.6 },
  ], { anchor: 'middle' });
}

/** 3. Festival multi-day pass: gradient band, day tiles, wristband stripes. */
export function s5TkDays(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H;
  const t = th(c, k);
  c.rect(0, 0, W * 0.36, H, { t: 'linear', angle: 135, stops: [{ o: 0, c: c.pal.accent }, { o: 1, c: c.pal.accent2 }] }, 'Gradient panel');
  c.path(0, 0, W * 0.36, H, wavesD(W * 0.36, H, 7, Math.max(3, 0.4 * u), 0.4, 3), withAlpha('#ffffff', 0.2), 'Panel waves');
  const pc = mix(c.pal.accent, c.pal.accent2, 0.5);
  const pin = on(c, pc);
  const df = lf(k, 'df', F('bungee'), 400);
  vs(c, 8 * u, W * 0.36 - 16 * u, 8 * u, H - 8 * u, [
    { s: k.kicker, size: fz(c, 4 * u), color: pin, face: t.lf, name: 'Presenter', lines: 1 },
    { s: k.head, size: 16 * u, color: pin, face: df, name: 'Event', lines: 2, gap: 1, lineH: 1 },
    { s: k.date, size: fz(c, 4.4 * u), color: pin, face: t.hf, name: 'Dates', lines: 1, gap: 1.4 },
  ], { anchor: 'middle' });
  const days = L(lab(k, 'days', 'FRI|SAT|SUN'));
  const act = new Set(lab(k, 'on', days.map((_, i) => i).join(',')).split(',').map(Number));
  const x0 = W * 0.36 + 10 * u, tw = 22 * u, gap = 3 * u;
  const ty = 12 * u;
  T(c, lab(k, 'type', 'Weekend pass'), x0, 7 * u, W * 0.4, fz(c, 3.9 * u), t.acc, { face: t.lf, name: 'Admission type', lines: 1 });
  days.forEach((d, i) => {
    const x = x0 + i * (tw + gap), a = act.has(i);
    const f = a ? t.fill : 'transparent';
    box(c, x, ty + 6 * u, tw, 24 * u, a ? f : t.bg, `Day ${i + 1} tile`, 2 * u, a ? {} : { stroke: { c: t.line, w: Math.max(3, 0.3 * u) } });
    const tt = T(c, d, x, 0, tw, 8 * u, a ? t.onFill : t.mut, { face: t.hf, name: `Day ${i + 1}`, align: 'center', lines: 1 });
    vmid(tt, ty + 6 * u + 12 * u);
  });
  const fy = ty + 36 * u;
  fieldRow(c, [`Gates|${k.time ?? ''}`, `Where|${k.place ?? ''}`], x0, fy, W * 0.42, fz(c, 3.8 * u), fz(c, 4.6 * u), t.acc, t.ink, t.lf, t.hf);
  // wristband stub
  const sx = W * 0.84;
  perfV(c, sx, 4 * u, H - 4 * u, t.line);
  for (let i = 0; i < 5; i++) c.rect(sx + 4 * u + i * 3.2 * u, 0, 1.6 * u, H, withAlpha(i % 2 ? c.pal.accent2 : c.pal.accent, 0.35), `Stub stripe ${i + 1}`);
  const qs = 20 * u;
  qr(c, W - 7 * u - qs, H / 2 - qs / 2 - 4 * u, qs);
  T(c, lab(k, 'no', 'No. 2027-0193'), sx + 3 * u, H / 2 + qs / 2 - 2 * u, W - sx - 6 * u, fz(c, 3.8 * u), t.ink, { face: F('ibm-plex-mono', 700), name: 'Ticket number', align: 'right', lines: 1, bgBox: { c: t.bg, pad: 4, radius: 4 } });
}

/** 4. Cinema film strip: sprocket bands top and bottom, frames, title and screen/seat fields. */
export function s5TkFilm(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H;
  const film = '#111111';
  c.bg(film);
  const band = 11 * u;
  c.path(0, 0, W, band, sprocketsD(W, band, 34), mix(c.pal.accent, '#ffffff', 0.85), 'Sprockets top');
  c.path(0, H - band, W, band, sprocketsD(W, band, 34), mix(c.pal.accent, '#ffffff', 0.85), 'Sprockets bottom');
  const fy = band + 2 * u, fh = H - 2 * band - 4 * u;
  const panel = c.pal.accent;
  box(c, 4 * u, fy, W * 0.62, fh, panel, 'Frame main', 1.4 * u);
  box(c, W * 0.62 + 7 * u, fy, W * 0.38 - 11 * u, fh, mix(panel, '#ffffff', 0.86), 'Frame stub', 1.4 * u);
  const t = th(c, k, panel), ink = on(c, panel);
  vs(c, 11 * u, W * 0.62 - 14 * u, fy + 4 * u, fy + fh - 4 * u, [
    { s: k.kicker, size: fz(c, 4 * u), color: ink, face: t.lf, name: 'Presenter', lines: 1 },
    { s: k.head, size: 15 * u, color: ink, face: lf(k, 'df', t.hf, 700), name: 'Film title', lines: 2, gap: 0.8, lineH: 1.05 },
    { s: k.sub, size: fz(c, 4.2 * u), color: ink, face: t.bf, name: 'Tagline', lines: 1, gap: 1 },
  ], { anchor: 'middle' });
  const sb = mix(panel, '#ffffff', 0.86), st = th(c, k, sb);
  const x = W * 0.62 + 12 * u, w = W - x - 11 * u;
  vs(c, x, w, fy + 4 * u, fy + fh - 4 * u, [
    (kk: number) => { fieldRow(c, [`Date|${k.date ?? ''}`, `Time|${k.time ?? ''}`], x, 0, w, fz(c, 3.8 * u * kk), fz(c, 4.6 * u * kk), st.acc, st.ink, st.lf, st.hf); return c.objs.slice(-4); },
    (kk: number) => { fieldRow(c, [`Screen|${lab(k, 'screen', '3')}`, `Row|${lab(k, 'row', 'F')}`, `Seat|${lab(k, 'seat', '14')}`], x, 0, w, fz(c, 3.8 * u * kk), fz(c, 6 * u * kk), st.acc, st.ink, st.lf, st.hf); return c.objs.slice(-6); },
    { s: [k.price, lab(k, 'no', '')].filter(Boolean).join('  ·  '), size: fz(c, 3.9 * u), color: st.mut, face: F('ibm-plex-mono', 500), name: 'Price and number', lines: 1, gap: 2 },
  ], { anchor: 'middle' });
}

/** 5. Theatre: draped curtains with valance, spotlight, elegant title, mini seat map. */
export function s5TkTheatre(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H;
  const t = th(c, k);
  const cw = W * 0.3, cur = c.pal.accent;
  c.rect(0, 0, cw, H, mix(cur, '#000000', 0.55), 'Stage');
  c.path(cw * 0.15, H * 0.2, cw * 0.7, H * 0.8, pp([[cw * 0.25, 0], [cw * 0.45, 0], [cw * 0.7, H * 0.8], [0, H * 0.8]]), withAlpha('#fff6d8', 0.22), 'Spotlight');
  // curtains: folds via vertical gradient strips
  const drape = (x0: number, dir: 1 | -1) => {
    const n = 5, w = cw * 0.36;
    for (let i = 0; i < n; i++) {
      const x = dir > 0 ? x0 + (i * w) / n : x0 - ((i + 1) * w) / n, sw = w / n;
      const tie = H * 0.62;
      c.path(x, 0, sw * 1.05, H, pp([[0, 0], [sw, 0], [sw + dir * sw * 0.3 * (n - i) * 0.2, tie], [sw, H], [0, H], [dir * sw * 0.3 * (n - i) * 0.2, tie]]), { t: 'linear', angle: 90, stops: [{ o: 0, c: mix(cur, '#000000', 0.3) }, { o: 0.5, c: cur }, { o: 1, c: mix(cur, '#000000', 0.25) }] }, `Curtain fold ${dir > 0 ? 'L' : 'R'}${i + 1}`);
    }
  };
  drape(0, 1); drape(cw, -1);
  // valance scallops
  let d = '';
  const n = 6, sw = cw / n;
  for (let i = 0; i < n; i++) d += pp(ellPts(i * sw + sw / 2, 4 * u, sw / 2, 7 * u, 0, 24, 0, Math.PI).concat([[i * sw, 0], [i * sw + sw, 0]]));
  c.rect(0, 0, cw, 4 * u, mix(cur, '#000000', 0.2), 'Valance band');
  c.path(0, 0, cw, 12 * u, d, mix(cur, '#000000', 0.2), 'Valance');
  const gold = mix(c.pal.accent2, '#e3c27a', 0.5);
  c.rect(0, 4 * u, cw, Math.max(3, 0.4 * u), gold, 'Valance trim');
  const x = cw + 10 * u, w = W * 0.42;
  vs(c, x, w, 8 * u, H - 8 * u, [
    { s: k.kicker, size: fz(c, 4 * u), color: t.acc, face: t.lf, name: 'Presenter', lines: 1 },
    { s: k.head, size: 14 * u, color: t.ink, face: lf(k, 'df', F('playfair-display', 700, { italic: true }), 700), name: 'Show title', lines: 2, gap: 0.8, lineH: 1.05 },
    (kk: number) => { fieldRow(c, [`Date|${k.date ?? ''}`, `Curtain|${k.time ?? ''}`, `Venue|${k.place ?? ''}`], x, 0, w, fz(c, 3.8 * u * kk), fz(c, 4.4 * u * kk), t.acc, t.ink, t.lf, t.hf); return c.objs.slice(-6); },
  ], { anchor: 'middle' });
  // seat map
  const mx = cw + w + 18 * u, mw = W - mx - 8 * u;
  T(c, lab(k, 'type', 'Stalls'), mx, 8 * u, mw, fz(c, 3.8 * u), t.acc, { face: t.lf, name: 'Section', align: 'center', lines: 1 });
  box(c, mx + mw * 0.2, 15 * u, mw * 0.6, 2.4 * u, t.line, 'Stage mark', 1.2 * u);
  const rows = 5, cols = 9, cs = Math.min(mw / cols, 6 * u), r0 = cs * 0.32;
  const hr_ = Number(lab(k, 'hr', '2')), hc = Number(lab(k, 'hc', '5'));
  let dd = '';
  for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) if (!(i === hr_ && j === hc)) dd += pp(ellPts(mx + (mw - cols * cs) / 2 + j * cs + cs / 2, 22 * u + i * cs + cs / 2, r0, r0, 0, 16));
  c.path(0, 0, W, H, dd, mix(t.ink, t.bg, 0.75), 'Seat map');
  c.circle(mx + (mw - cols * cs) / 2 + hc * cs + cs / 2, 22 * u + hr_ * cs + cs / 2, r0 * 1.5, t.fill, 'Your seat');
  fieldRow(c, seat(k), mx, 22 * u + rows * cs + 3 * u, mw, fz(c, 3.8 * u), fz(c, 5 * u), t.acc, t.ink, t.lf, t.hf, { align: 'center' });
}

/** 6. Versus: diagonal team colours, VS disc, match info, gate stub. */
export function s5TkVersus(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H;
  const a = lab(k, 'c1', c.pal.accent), b = lab(k, 'c2', c.pal.accent2);
  const mw = W * 0.7;
  c.path(0, 0, mw, H, pp([[0, 0], [mw * 0.56, 0], [mw * 0.44, H], [0, H]]), a, 'Team 1 field');
  c.path(0, 0, mw, H, pp([[mw * 0.56, 0], [mw, 0], [mw, H], [mw * 0.44, H]]), b, 'Team 2 field');
  const t = th(c, k);
  const df = lf(k, 'df', F('anton'), 400);
  const t1 = T(c, lab(k, 'team1', 'Riverton'), 6 * u, 0, mw * 0.38, 13 * u, on(c, a), { face: df, name: 'Team 1', lines: 2, upper: true, lineH: 1 });
  vmid(t1, H * 0.42);
  const t2 = T(c, lab(k, 'team2', 'Lakeview'), mw * 0.6, 0, mw * 0.38, 13 * u, on(c, b), { face: df, name: 'Team 2', align: 'right', lines: 2, upper: true, lineH: 1 });
  vmid(t2, H * 0.58);
  const R = 12 * u;
  c.circle(mw / 2, H / 2, R, t.ink, 'VS disc', { stroke: { c: t.bg, w: Math.max(4, 0.6 * u) } });
  const vsT = T(c, 'VS', mw / 2 - R, 0, 2 * R, 9 * u, on(c, t.ink), { face: df, name: 'VS', align: 'center', lines: 1 });
  vmid(vsT, H / 2);
  T(c, k.kicker, 6 * u, 6 * u, mw * 0.45, fz(c, 3.9 * u), on(c, a), { face: t.lf, name: 'Competition', lines: 1 });
  const ml = T(c, [k.date, k.time].filter(Boolean).join(' · '), mw * 0.5, 0, mw * 0.47, fz(c, 3.9 * u), on(c, b), { face: t.lf, name: 'Kick-off', align: 'right', lines: 1 });
  ml.y = r2(H - 6 * u - ml.h);
  const x = mw + 8 * u, w = W - x - 7 * u;
  vs(c, x, w, 7 * u, H - 7 * u, [
    { s: k.place, size: fz(c, 4.4 * u), color: t.ink, face: t.hf, name: 'Stadium', lines: 2 },
    (kk: number) => { fieldRow(c, [`Gate|${lab(k, 'gate', 'C')}`, ...seat(k)], x, 0, w, fz(c, 3.8 * u * kk), fz(c, 6 * u * kk), t.acc, t.ink, t.lf, t.hf); return c.objs.slice(-8); },
    { s: [k.price, lab(k, 'no', '')].filter(Boolean).join('  ·  '), size: fz(c, 3.8 * u), color: t.mut, face: F('ibm-plex-mono', 500), name: 'Price and number', lines: 1, gap: 1.6 },
  ], { anchor: 'middle' });
}

/** 7. Museum / exhibition minimal: giant outlined number, hairlines, vertical stub text. */
export function s5TkMuseum(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H;
  const t = th(c, k);
  const sx = W * 0.8;
  const num = c.text(lab(k, 'big', '01'), { x: 4 * u, y: 0, w: W * 0.3, size: H * 0.9, face: lf(k, 'df', F('bodoni-moda', 900), 900), color: c.pal.accent, name: 'Big number', align: 'left', maxLines: 1, maxH: H * 0.86, lineH: 1, extra: { hollow: true, stroke: { c: rd(c.pal.accent, t.bg, 3), w: Math.max(3, 0.35 * u) } } });
  vmid(num, H / 2);
  c.overlapOk.add(num.id);
  const x = W * 0.33, w = sx - x - 8 * u;
  hr(c, x, 9 * u, w, t.ink, Math.max(2, 0.2 * u), 'Top hairline');
  hr(c, x, H - 9 * u, w, t.ink, Math.max(2, 0.2 * u), 'Bottom hairline');
  T(c, k.kicker, x, 11 * u, w * 0.6, fz(c, 3.8 * u), t.acc, { face: t.lf, name: 'Presenter', lines: 1 });
  T(c, lab(k, 'type', 'Adult'), x + w * 0.6, 11 * u, w * 0.4, fz(c, 3.8 * u), t.mut, { face: t.lf, name: 'Admission type', align: 'right', lines: 1 });
  vs(c, x, w, 18 * u, H - 22 * u, [
    { s: k.head, size: 13 * u, color: t.ink, face: lf(k, 'hf', t.hf, 700), name: 'Exhibition', lines: 2, lineH: 1.05 },
    { s: k.sub, size: fz(c, 4.2 * u), color: t.mut, face: t.bf, name: 'Subtitle', lines: 1, gap: 1 },
  ], { anchor: 'middle' });
  const fl = T(c, [k.date, k.time, k.place].filter(Boolean).join('   /   '), x, 0, w, fz(c, 3.9 * u), t.ink, { face: t.bf, name: 'Details', lines: 1 });
  fl.y = r2(H - 11 * u - fl.h);
  perfV(c, sx, 3 * u, H - 3 * u, t.line);
  c.rect(sx + 3 * u, 0, W - sx - 3 * u, H, mix(c.pal.accent, t.bg, 0.86), 'Stub tint');
  const sb = mix(c.pal.accent, t.bg, 0.86), st = th(c, k, sb);
  rotText(c, k.head ?? '', sx + 10 * u, H / 2, H * 0.84, fz(c, 3.9 * u), st.ink, st.lf, -90, 'Stub title');
  const bx = sx + 18 * u, bw = W - bx - 6 * u;
  vs(c, bx, bw, 8 * u, H - 8 * u, [
    { s: k.price, size: 10 * u, color: st.ink, face: st.hf, name: 'Price', lines: 1 },
    { s: k.date, size: fz(c, 3.9 * u), color: st.mut, face: st.bf, name: 'Stub date', lines: 1, gap: 1 },
    (kk: number) => c.path(bx, 0, bw, 14 * u * kk, barsD(bw, 14 * u * kk, c.r), st.ink, 'Barcode'),
    { s: lab(k, 'no', 'No. 001942'), size: fz(c, 3.8 * u), color: st.mut, face: F('ibm-plex-mono', 500), name: 'Ticket number', lines: 1, gap: 0.8 },
  ], { anchor: 'middle' });
}

/** 8. Sunset outdoor: striped sun over hills on the left, warm copy, round price badge. */
export function s5TkSunset(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H;
  const t = th(c, k);
  const aw = W * 0.32;
  const sky = { t: 'linear' as const, angle: 180, stops: [{ o: 0, c: mix(c.pal.accent2, '#ffffff', 0.55) }, { o: 1, c: mix(c.pal.accent, '#ffffff', 0.45) }] };
  c.rect(0, 0, aw, H, sky, 'Sky');
  const R = aw * 0.3, scx = aw * 0.5, scy = H * 0.56;
  const sun = c.path(scx - R, scy - R, 2 * R, 2 * R, pp(ellPts(R, R, R, R, 0, 64)), c.pal.accent, 'Sun');
  void sun;
  for (let i = 0; i < 4; i++) c.rect(scx - R, scy + R * (0.15 + i * 0.2), 2 * R, R * (0.04 + i * 0.025), mix(c.pal.accent2, '#ffffff', 0.5), `Sun stripe ${i + 1}`);
  c.path(0, H * 0.6, aw, H * 0.4, hillsD(aw, H * 0.4, 0.2, 0.5), mix(c.pal.accent2, '#000000', 0.15), 'Hills back');
  c.path(0, H * 0.72, aw, H * 0.28, hillsD(aw, H * 0.28, 1.4, 0.45), mix(c.pal.accent2, '#000000', 0.35), 'Hills front');
  const x = aw + 10 * u, w = W * 0.4;
  vs(c, x, w, 8 * u, H - 8 * u, [
    { s: k.kicker, size: fz(c, 4 * u), color: t.acc, face: t.lf, name: 'Presenter', lines: 1 },
    { s: k.head, size: 15 * u, color: t.ink, face: lf(k, 'df', F('shrikhand'), 400), name: 'Event', lines: 2, gap: 0.8, lineH: 1.05 },
    { s: k.sub, size: fz(c, 4.2 * u), color: t.mut, face: t.bf, name: 'Tagline', lines: 2, gap: 1 },
  ], { anchor: 'middle' });
  const fx = x + w + 8 * u, fw = W - fx - 32 * u;
  vr(c, fx - 4 * u, 10 * u, H - 20 * u, t.line, Math.max(2, 0.2 * u), 'Divider');
  vs(c, fx, fw, 8 * u, H - 8 * u, [
    (kk: number) => { fieldRow(c, [`Date|${k.date ?? ''}`], fx, 0, fw, fz(c, 3.8 * u * kk), fz(c, 4.8 * u * kk), t.acc, t.ink, t.lf, t.hf); return c.objs.slice(-2); },
    (kk: number) => { fieldRow(c, [`Time|${k.time ?? ''}`], fx, 0, fw, fz(c, 3.8 * u * kk), fz(c, 4.8 * u * kk), t.acc, t.ink, t.lf, t.hf); return c.objs.slice(-2); },
    (kk: number) => { fieldRow(c, [`Where|${k.place ?? ''}`], fx, 0, fw, fz(c, 3.8 * u * kk), fz(c, 4.8 * u * kk), t.acc, t.ink, t.lf, t.hf); return c.objs.slice(-2); },
  ], { anchor: 'middle', gap: 2 });
  const BR = 12 * u, bcx = W - 16 * u, bcy = H / 2;
  c.path(bcx - BR, bcy - BR, 2 * BR, 2 * BR, raysD(BR, BR, BR, 28), withAlpha(c.pal.accent, 0.35), 'Badge rays');
  c.circle(bcx, bcy, BR * 0.78, t.fill, 'Price badge');
  const pr = T(c, k.price, bcx - BR * 0.7, 0, BR * 1.4, 6 * u, t.onFill, { face: t.hf, name: 'Price', align: 'center', lines: 1 });
  vmid(pr, bcy);
}

export type { Th };
void [ellPts, disc, thick, starPts, rrect, dark, annulus, hr];
