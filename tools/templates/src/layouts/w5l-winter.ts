/**
 * W5-L winter occasions: Christmas (no characters — trees, gifts, cookies, cabins, stockings, tags, peppermint, plaid)
 * and New Year (digit balloons, tear-off calendar, confetti numerals, party poster, year in review, hourglass,
 * sparkler script, intentions). 1:1 posts + 9:16 stories. Original geometry only.
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  an, E, LP, T, on, alpha, grad, radial, pp, ellPts, disc, rrect, hole, sparkles, lab, parts, thick, by, asp, dk, lt, lc,
  rectP, qpts, fin, G, gf, tb, mv, inks, LIGHT, SF, star, dots, type Pt,
} from './w5l-kit.ts';
import { stocking, firTree, snowD, holly, confettiD, streamer, hillsD } from './w4d-kit.ts';

const sq = (c: Ctx) => asp(c) === 'sq';
const tri = (x: number, y: number, s: number, up: boolean): Pt[] => (up ? [[x, y + s * 0.87], [x + s / 2, y], [x + s, y + s * 0.87]] : [[x, y], [x + s, y], [x + s / 2, y + s * 0.87]]);

/* ============================== CHRISTMAS ============================== */

/** Tree assembled from a triangle mosaic in mixed greens; star on top; greeting beside / below. */
export function l5XmGeoTree(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = lc(k, 'bg', pal.dark ? pal.bg : '#fbf7f0');
  c.bg(bg);
  const s = sq(c);
  const rows = s ? 6 : 8, ts = by(c, 10, 9, 7.6) * u, th = ts * 0.87;
  const tw = rows * ts, tx = s ? 7 * u : (W - tw) / 2, ty = by(c, H * 0.12, H * 0.1, 18 * u);
  const greens = [lc(k, 'g1', '#1f6f4a'), lc(k, 'g2', '#2f8f5b'), lc(k, 'g3', '#145a3c'), lc(k, 'g4', '#6fbf73')];
  const sets = ['', '', '', ''];
  let n = 0;
  for (let r = 0; r < rows; r++) {
    const count = r + 1, x0 = tx + (tw - count * ts) / 2;
    for (let i = 0; i < count; i++) { sets[(n * 7 + r) % 4] += pp(tri(x0 + i * ts, ty + r * th, ts, true)); n++; }
    for (let i = 0; i < count - 1; i++) { sets[(n * 5 + r + 1) % 4] += pp(tri(x0 + i * ts + ts / 2, ty + r * th, ts, false)); n++; }
  }
  sets.forEach((d, i) => an(c.path(0, 0, W, H, d, greens[i]!, `Tree tiles ${i + 1}`), E('pop', 200 + i * 220, 700)));
  an(c.rect(tx + tw / 2 - ts * 0.35, ty + rows * th, ts * 0.7, ts * 0.8, lc(k, 'trunk', '#7a4a2a'), 'Trunk'), E('rise', 100));
  const sS = ts * 1.5;
  an(c.path(tx + tw / 2 - sS / 2, ty - sS * 0.75, sS, sS, star(sS, 5, 0.45), lc(k, 'star', '#e8b931'), 'Tree star'), E('pop', 1100), LP('pulse', 1800));
  let orn = '';
  for (let i = 0; i < 9; i++) { const r = 1 + Math.floor(c.r() * (rows - 1)), off = (c.r() - 0.5) * (r * ts * 0.8); orn += disc(tx + tw / 2 + off, ty + r * th + th * 0.6, ts * 0.12, 12); }
  an(c.path(0, 0, W, H, orn, lc(k, 'orn', '#d9343a'), 'Ornament dots'), E('pop', 1000), LP('neon', 2200));
  const { ink, muted } = inks(c, bg), acc = on(lc(k, 'acc', '#c0262d'), bg, 3);
  if (s) tb(c, k, { x: tx + tw + 6 * u, w: W - tx - tw - 13 * u, y0: 8 * u, y1: H - 8 * u, ink, muted, acc, head: gf(k, 'hf', G.dms), hs: 9, h2: gf(k, 'sf', G.vibes), h2s: 8, align: 'left', t0: 1300, cta: !!k.cta });
  else tb(c, k, { x: 9 * u, w: W - 18 * u, y0: ty + rows * th + ts + 5 * u, y1: H - 8 * u, ink, muted, acc, head: gf(k, 'hf', G.dms), hs: 11, h2: gf(k, 'sf', G.vibes), h2s: 9, t0: 1300, cta: !!k.cta });
  fin(c, k, 7500);
}

/** Tower of stacked gift boxes with ribbons and bows; a hanging tag carries the brand. */
export function l5XmGifts(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = lc(k, 'bg', pal.dark ? pal.bg : '#c62b35');
  c.bg(radial(lt(bg, 0.1), dk(bg, 0.2), 0.5, 0.4, 1));
  an(c.path(0, 0, W, H, snowD(W, H, c.r, 50, 0.6 * u), alpha('#ffffff', 0.35), 'Snow dots'), E('fade', 0), LP('hop', 3600));
  const s = sq(c);
  const base = by(c, 64, 56, 46) * u, cx = s ? W * 0.7 : W / 2, by0 = H - by(c, 8, 7, 6) * u;
  const boxes: [number, number, string, string][] = [[1, 0.42, lc(k, 'b1', '#1f6f4a'), lc(k, 'r1', '#f2c14e')], [0.78, 0.36, lc(k, 'b2', '#ffffff'), lc(k, 'r2', '#d9343a')], [0.56, 0.32, lc(k, 'b3', '#f2c14e'), lc(k, 'r3', '#1f6f4a')]];
  let y = by0;
  boxes.forEach(([wk, hk, col, rib], i) => {
    const w = base * wk, h = base * hk, x = cx - w / 2 + (i === 1 ? base * 0.05 : 0);
    y -= h;
    const objs: Obj[] = [c.rect(x, y, w, h, col, `Gift ${i + 1}`, { radius: 0.6 * u, shadow: { c: alpha('#000000', 0.2), x: 0, y: 0.5 * u, blur: 1.4 * u } }), c.rect(x + w / 2 - w * 0.06, y, w * 0.12, h, rib, `Gift ribbon ${i + 1}`), c.rect(x, y + h * 0.4, w, h * 0.14, rib, `Gift band ${i + 1}`)];
    if (i === 2) { const bw = w * 0.5; objs.push(c.path(x + w / 2 - bw / 2, y - bw * 0.36, bw, bw * 0.4, pp(ellPts(bw * 0.27, bw * 0.2, bw * 0.26, bw * 0.16, -0.3, 20)) + pp(ellPts(bw * 0.73, bw * 0.2, bw * 0.26, bw * 0.16, 0.3, 20)) + disc(bw / 2, bw * 0.3, bw * 0.08), rib, 'Bow')); }
    an(objs, E('drop', 200 + (2 - i) * 0 + i * 260, 800));
  });
  const tg = lab(k, 'tag', 'To: you');
  const tagW = base * 0.42, tagH = tagW * 0.5, tgx = cx + base * 0.32, tgy = by0 - base * 0.42 * 0.6;
  an([c.path(tgx, tgy, tagW, tagH, pp([[tagH * 0.4, 0], [tagW, 0], [tagW, tagH], [tagH * 0.4, tagH], [0, tagH / 2]]) + hole(ellPts(tagH * 0.42, tagH / 2, tagH * 0.1, tagH * 0.1, 0, 12)), '#f4e3c3', 'Gift tag', { rot: -12 })], E('pop', 1000), LP('wobble', 2600));
  const tt = T(c, tg, tgx + tagH * 0.6, tgy + tagH * 0.2, tagW - tagH * 0.7, tagH * 0.42, '#5b3a1f', { name: 'Tag text', face: G.caveat(), align: 'center', lines: 1 });
  tt.rot = -12; c.overlapOk.add(tt.id); an(tt, E('pop', 1000), LP('wobble', 2600));
  const ink = on('#ffffff', bg), muted = on('#ffe3e3', bg), acc = on(lc(k, 'acc', '#ffe08a'), bg, 3);
  if (s) tb(c, k, { x: 8 * u, w: W * 0.4, y0: 8 * u, y1: H - 8 * u, ink, muted, acc, head: gf(k, 'hf', G.dms), hs: 9, h2: gf(k, 'sf', G.vibes), h2s: 8, align: 'left', t0: 1200, cta: !!k.cta, ctaBg: '#ffffff', ctaFg: dk(bg, 0.2) });
  else tb(c, k, { x: 9 * u, w: W - 18 * u, y0: 9 * u, y1: y - base * 0.3, ink, muted, acc, head: gf(k, 'hf', G.dms), hs: 11, h2: gf(k, 'sf', G.vibes), h2s: 9, t0: 1200, cta: !!k.cta, ctaBg: '#ffffff', ctaFg: dk(bg, 0.2) });
  fin(c, k, 7500);
}

/** Baking tray of iced cookies (stars, trees, hearts, rounds) beside a little recipe-style card. */
export function l5XmCookies(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = lc(k, 'bg', pal.dark ? pal.bg : '#f3e9dc');
  c.bg(bg);
  const s = sq(c);
  const trW = by(c, 86, 80, 48) * u, trH = by(c, 58, 52, 86) * u, trX = s ? W - trW - 6 * u : (W - trW) / 2, trY = s ? (H - trH) / 2 : H - trH - 8 * u;
  an(c.rect(trX, trY, trW, trH, lc(k, 'tray', '#b9c1c9'), 'Baking tray', { radius: 2 * u, shadow: { c: alpha('#000000', 0.18), x: 0, y: 0.8 * u, blur: 2 * u } }), E('rise', 0, 800));
  an(c.rect(trX + 2 * u, trY + 2 * u, trW - 4 * u, trH - 4 * u, lc(k, 'paper', '#fbf6ee'), 'Baking paper', { radius: 1 * u }), E('rise', 0, 800));
  const dough = lc(k, 'dough', '#c98a4b'), icing = '#ffffff';
  const cs = by(c, 16, 15, 12.5) * u;
  const cols = s ? 3 : 4, rowsN = s ? 5 : 3;
  const shapes = ['star', 'tree', 'heart', 'round'];
  let n = 0;
  for (let r = 0; r < rowsN; r++) for (let i = 0; i < cols; i++) {
    const gx = trX + 4 * u + (i + 0.5) * ((trW - 8 * u) / cols) - cs / 2, gy = trY + 4 * u + (r + 0.5) * ((trH - 8 * u) / rowsN) - cs / 2;
    const kind = shapes[(n + r) % 4]!;
    let body = '', ice = '';
    if (kind === 'star') { body = star(cs, 5, 0.5); ice = mv(star(cs * 0.7, 5, 0.5), cs * 0.15, cs * 0.17); }
    else if (kind === 'tree') { const [t] = firTree(cs, cs, 3); body = t + pp(rectP(cs * 0.42, cs * 0.82, cs * 0.16, cs * 0.18)); ice = thick([[cs * 0.3, cs * 0.6], [cs * 0.7, cs * 0.5]], cs * 0.05) + thick([[cs * 0.35, cs * 0.35], [cs * 0.62, cs * 0.28]], cs * 0.05); }
    else if (kind === 'heart') { body = pp(heartLike(cs)); ice = mv(pp(heartLike(cs * 0.62)), cs * 0.19, cs * 0.2); }
    else { body = disc(cs / 2, cs / 2, cs * 0.46, 32); ice = pp(ellPts(cs / 2, cs / 2, cs * 0.34, cs * 0.34, 0, 32)) + hole(ellPts(cs / 2, cs / 2, cs * 0.28, cs * 0.28, 0, 32)); }
    const icol = ['#ffffff', '#ffb3c1', '#b8e6c8', '#ffffff'][(n + r) % 4]!;
    an([c.path(gx, gy, cs, cs, body, dough, `Cookie ${n + 1}`), c.path(gx, gy, cs, cs, ice, icol === '#ffffff' ? icing : icol, `Icing ${n + 1}`)], E('pop', 300 + n * 90, 500));
    n++;
  }
  const { ink, muted } = inks(c, bg), acc = on(lc(k, 'acc', '#b3261e'), bg, 3);
  const [hl, hb] = holly(12 * u, 9 * u);
  const hx = s ? 8 * u : 8 * u, hy = 6 * u;
  an([c.path(hx, hy, 12 * u, 9 * u, hl, '#2f6b45', 'Holly'), c.path(hx, hy, 12 * u, 9 * u, hb, '#c0262d', 'Holly berries')], E('pop', 200));
  if (s) tb(c, k, { x: 8 * u, w: W - trW - 18 * u, y0: 18 * u, y1: H - 8 * u, ink, muted, acc, head: gf(k, 'hf', G.dms), hs: 8, h2: gf(k, 'sf', G.caveat), h2s: 6.4, align: 'left', anchor: 'top', t0: 1200, cta: !!k.cta });
  else tb(c, k, { x: 9 * u, w: W - 18 * u, y0: 18 * u, y1: trY - 5 * u, ink, muted, acc, head: gf(k, 'hf', G.dms), hs: 11, h2: gf(k, 'sf', G.caveat), h2s: 8, t0: 1200, cta: !!k.cta });
  fin(c, k, 7500);
}
const heartLike = (s: number): Pt[] => Array.from({ length: 48 }, (_, i) => { const t = (i / 48) * Math.PI * 2; const x = 16 * Math.sin(t) ** 3, y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t); return [s / 2 + (x / 34) * s, s / 2 - ((y + 2.5) / 32) * s] as Pt; });

/** Log cabin among snowy pines at night: chimney smoke, glowing windows, falling snow. */
export function l5XmCabin(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const sky = lc(k, 'sky', pal.dark ? pal.bg : '#14213d');
  c.bg(grad(180, dk(sky, 0.2), lt(sky, 0.15)));
  an(c.path(0, 0, W, H * 0.6, sparkles(W, H * 0.6, c.r, 18, 0.5 * u, 1.4 * u), alpha('#ffffff', 0.6), 'Stars'), E('fade', 0), LP('neon', 3000));
  const s = sq(c);
  const gy = by(c, H * 0.66, H * 0.64, H * 0.66);
  an(c.path(0, gy - 6 * u, W, H - gy + 6 * u, hillsD(W, H - gy + 6 * u, 0.8, 0.12), '#e9eff6', 'Snow ground'), E('rise', 0, 800));
  const cw = by(c, 48, 44, 36) * u, ch = cw * 0.62, cx = s ? W * 0.58 : (W - cw) / 2, cy = gy - ch + 1 * u;
  const logs = lc(k, 'logs', '#7a4a2a');
  let lines = '';
  for (let y = ch * 0.38; y < ch; y += ch * 0.1) lines += pp(rectP(cw * 0.06, y, cw * 0.88, ch * 0.012));
  const objs: Obj[] = [
    c.path(cx, cy, cw, ch, pp(rectP(cw * 0.06, ch * 0.36, cw * 0.88, ch * 0.64)), logs, 'Cabin walls'),
    c.path(cx, cy, cw, ch, lines, dk(logs, 0.25), 'Log lines'),
    c.path(cx, cy, cw, ch, pp([[0, ch * 0.4], [cw / 2, 0], [cw, ch * 0.4]]), dk(logs, 0.35), 'Roof'),
    c.path(cx, cy, cw, ch, pp([[0, ch * 0.4], [cw / 2, 0], [cw, ch * 0.4], [cw * 0.94, ch * 0.42], [cw / 2, ch * 0.08], [cw * 0.06, ch * 0.42]]), '#ffffff', 'Roof snow'),
    c.path(cx, cy, cw, ch, pp(rectP(cw * 0.7, -ch * 0.08, cw * 0.1, ch * 0.3)), '#5b3a29', 'Chimney'),
    c.path(cx, cy, cw, ch, pp(rectP(cw * 0.16, ch * 0.52, cw * 0.18, ch * 0.2)) + pp(rectP(cw * 0.66, ch * 0.52, cw * 0.18, ch * 0.2)), '#ffcf5c', 'Cabin windows', { shadow: { c: alpha('#ffb020', 0.9), x: 0, y: 0, blur: 1.4 * u } }),
    c.path(cx, cy, cw, ch, pp(rectP(cw * 0.42, ch * 0.56, cw * 0.16, ch * 0.44)), '#4a2c1a', 'Cabin door'),
  ];
  an(objs, E('rise', 300, 900));
  const smoke = [0, 1, 2].map((i) => disc(cw * 0.75 + i * cw * 0.05, -ch * 0.18 - i * ch * 0.16, ch * (0.06 + i * 0.03), 16)).join('');
  an(c.path(cx, cy, cw, ch, smoke, alpha('#ffffff', 0.4), 'Chimney smoke'), E('rise', 1100), LP('breathe', 2400));
  const pines: [number, number][] = s ? [[0.94, 24], [0.86, 15], [0.99, 16]] : [[0.06, 28], [0.82, 32], [0.68, 20]];
  pines.forEach(([fx, sz], i) => { const w = sz * u, h = w * 1.5; const [t] = firTree(w, h, 4); an([c.path(W * fx - w / 2, gy - h + 2 * u, w, h, t, i % 2 ? '#1f5a43' : '#174a37', `Pine ${i + 1}`), c.path(W * fx - w / 2, gy - h + 2 * u, w, h, snowCaps(w, h), '#ffffff', `Pine snow ${i + 1}`)], E('rise', 500 + i * 150)); });
  an(c.path(0, 0, W, H, snowD(W, H, c.r, 60, 0.7 * u), alpha('#ffffff', 0.85), 'Snowfall'), E('drop', 800, 1000), LP('hop', 3000));
  if (s) tb(c, k, { x: 8 * u, w: W * 0.5, y0: 8 * u, y1: cy - 2 * u, ...LIGHT, acc: lc(k, 'acc', '#ffcf5c'), head: gf(k, 'hf', G.dms), hs: 9, h2: gf(k, 'sf', G.vibes), h2s: 8, align: 'left', t0: 1300 });
  else tb(c, k, { x: 9 * u, w: W - 18 * u, y0: 10 * u, y1: cy - 14 * u, ...LIGHT, acc: lc(k, 'acc', '#ffcf5c'), head: gf(k, 'hf', G.dms), hs: 11, h2: gf(k, 'sf', G.vibes), h2s: 9, t0: 1300 });
  if (!s && k.note) { const t = T(c, k.note, 9 * u, gy + 12 * u, W - 18 * u, 4 * u, on('#334155', '#e9eff6'), { name: 'Note', align: 'center', lines: 2 }); an(t, E('fade', 1800)); }
  fin(c, k, 7500);
}
const snowCaps = (w: number, h: number) => { let d = ''; for (let i = 0; i < 4; i++) { const t0 = (i / 4) * 0.78, hw = w * (0.22 + 0.28 * ((i + 1) / 4)) * 0.5; d += pp([[w / 2, h * t0], [w / 2 + hw * 0.5, h * (t0 + 0.08)], [w / 2 - hw * 0.5, h * (t0 + 0.08)]]); } return d; };

/** Mantel shelf with a garland and a row of stockings (initials on the cuffs). */
export function l5XmMantel(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const wall = lc(k, 'wall', pal.dark ? pal.bg : '#f1e7da');
  c.bg(wall);
  an(c.path(0, 0, W, H, dots(W, H, 12, Math.round(12 * H / W), 0.3 * u), alpha(pal.dark ? '#ffffff' : '#7a4a2a', 0.08), 'Wallpaper dots'), E('fade', 0));
  const s = sq(c);
  const my = by(c, H * 0.6, H * 0.5, H * 0.44), mh = 5 * u;
  const wood = lc(k, 'wood', '#6b4226');
  an(c.rect(0, my, W, mh, wood, 'Mantel shelf', { shadow: { c: alpha('#000000', 0.2), x: 0, y: 0.6 * u, blur: 1.4 * u } }), E('fade', 0));
  // garland
  let leaves = '';
  for (let i = 0; i <= 26; i++) { const x = (i / 26) * W, y = my - 1 * u + Math.sin(i * 1.3) * 0.6 * u; leaves += pp(ellPts(x, y, 3 * u, 1.2 * u, (i % 2 ? 0.5 : -0.5), 12)); }
  an(c.path(0, 0, W, H, leaves, '#2f6b45', 'Garland'), E('wipe', 200, 900));
  let berries = '';
  for (let i = 0; i < 14; i++) berries += disc((i + 0.5) / 14 * W, my - 1.5 * u + (i % 2) * 1.2 * u, 0.8 * u, 10);
  an(c.path(0, 0, W, H, berries, lc(k, 'berry', '#d9343a'), 'Garland berries'), E('pop', 900));
  const names = parts(lab(k, 'names', 'M|J|L|R'));
  const n = names.length, sw = Math.min(by(c, 26, 20, 16) * u, (W - 8 * u) / (n * 1.25)), sh = sw * 1.5, gap = (W - n * sw) / (n + 1);
  const cols = [lc(k, 's1', '#c0262d'), lc(k, 's2', '#1f6f4a'), lc(k, 's3', '#c0262d'), lc(k, 's4', '#1f6f4a'), '#c9a24a'];
  names.forEach((nm, i) => {
    const x = gap + i * (sw + gap), y = my + mh;
    const [sock, cuff] = stocking(sw, sh);
    const objs: Obj[] = [c.rect(x + sw * 0.38, my + mh * 0.5, sw * 0.04, mh, '#c9a24a', `Hook ${i + 1}`), c.path(x, y, sw, sh, sock, cols[i % cols.length]!, `Stocking ${i + 1}`), c.path(x, y, sw, sh, cuff, '#ffffff', `Cuff ${i + 1}`)];
    const t = T(c, nm, x + sw * 0.14, y + sh * 0.01, sw * 0.54, sh * 0.15, on(dk(cols[i % cols.length]!, 0.1), '#ffffff', 3.2), { name: `Initial ${i + 1}`, face: G.caveat(), align: 'center', lines: 1 });
    objs.push(t);
    an(objs, E('drop', 400 + i * 200, 800), LP('wobble', 2600 + i * 300));
  });
  const { ink, muted } = inks(c, wall), acc = on(lc(k, 'acc', '#b3261e'), wall, 3);
  tb(c, k, { x: 9 * u, w: W - 18 * u, y0: 8 * u, y1: my - 6 * u, ink, muted, acc, head: gf(k, 'hf', G.dms), hs: by(c, 11, 10, 9), h2: gf(k, 'sf', G.vibes), h2s: by(c, 9, 8, 7), t0: 1300, cta: !!k.cta });
  if (!s && k.note) { const t = T(c, k.note, 9 * u, H - 14 * u, W - 18 * u, 4 * u, muted, { name: 'Note', align: 'center', lines: 2 }); an(t, E('fade', 1800)); }
  fin(c, k, 7500);
}

/** Oversized kraft gift tag on a twine loop, plaid ribbon tied through the hole; message on the tag. */
export function l5XmTag(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = lc(k, 'bg', pal.dark ? pal.bg : '#1f4d3a');
  c.bg(bg);
  an(c.path(0, 0, W, H, snowD(W, H, c.r, 40, 0.5 * u), alpha('#ffffff', 0.25), 'Snow'), E('fade', 0), LP('hop', 3400));
  const s = sq(c);
  const tw = by(c, 72, 66, 70) * u, th = by(c, H * 0.72, H * 0.74, H * 0.62), tx = (W - tw) / 2, ty = by(c, H * 0.18, H * 0.16, H * 0.22);
  const cut = tw * 0.22;
  const kraft = lc(k, 'kraft', '#e2c49a');
  const hr = tw * 0.06, hcx = tx + tw / 2, hcy = ty + cut * 0.75;
  an(c.path(hcx - 0.2 * u, 0, 0.4 * u, hcy, pp(rectP(0, 0, 0.4 * u, hcy)), alpha('#f4e3c3', 0.9), 'Twine'), E('drop', 0, 700));
  an(c.path(tx, ty, tw, th, pp([[cut, 0], [tw - cut, 0], [tw, cut], [tw, th], [0, th], [0, cut]]) + hole(ellPts(tw / 2, cut * 0.75, hr, hr, 0, 24)), kraft, 'Gift tag', { shadow: { c: alpha('#000000', 0.3), x: 0, y: 1 * u, blur: 2.6 * u } }), E('drop', 100, 900), LP('wobble', 4000));
  an(c.path(hcx - hr * 1.6, hcy - hr * 1.6, hr * 3.2, hr * 3.2, pp(ellPts(hr * 1.6, hr * 1.6, hr * 1.6, hr * 1.6, 0, 28)) + hole(ellPts(hr * 1.6, hr * 1.6, hr * 1.1, hr * 1.1, 0, 24)), lt(kraft, 0.35), 'Hole ring'), E('drop', 100, 900), LP('wobble', 4000));
  const rib = lc(k, 'ribbon', '#c0262d');
  an(c.path(hcx - tw * 0.3, hcy - tw * 0.05, tw * 0.6, tw * 0.28, pp(ellPts(tw * 0.15, tw * 0.07, tw * 0.15, tw * 0.07, -0.25, 20)) + pp(ellPts(tw * 0.45, tw * 0.07, tw * 0.15, tw * 0.07, 0.25, 20)) + pp([[tw * 0.27, tw * 0.07], [tw * 0.18, tw * 0.27], [tw * 0.24, tw * 0.28], [tw * 0.3, tw * 0.1]]) + pp([[tw * 0.33, tw * 0.07], [tw * 0.42, tw * 0.27], [tw * 0.36, tw * 0.28], [tw * 0.3, tw * 0.1]]) + disc(tw * 0.3, tw * 0.07, tw * 0.035), rib, 'Ribbon bow'), E('pop', 900), LP('wobble', 4000));
  an(c.rect(tx + 3 * u, ty + cut + 4 * u, tw - 6 * u, th - cut - 7 * u, { t: 'none' }, 'Tag stitch', { radius: 1 * u, stroke: { c: alpha('#7a4a2a', 0.5), w: 0.25 * u, dash: [1.2 * u, 0.8 * u] } }), E('fade', 700));
  const ink = on('#3b2314', kraft), muted = on('#6b4a32', kraft), acc = on(rib, kraft, 4.6);
  tb(c, k, { x: tx + 8 * u, w: tw - 16 * u, y0: hcy + tw * 0.25 + 3 * u, y1: ty + th - 7 * u, ink, muted, acc, head: gf(k, 'hf', G.dms), hs: by(c, 11, 10, s ? 8 : 9), h2: gf(k, 'sf', G.caveat), h2s: 7.4, t0: 1200, scale: 1, detail: G.caveat(), cta: !!k.cta });
  fin(c, k, 7500);
}

/** Peppermint stripes sweep diagonally; a round candy badge holds bold holiday type. */
export function l5XmCandy(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const red = lc(k, 'red', '#d62839'), white = lc(k, 'white', '#fff6f2');
  c.bg(white);
  let d = '';
  for (let i = -H; i < W + H; i += 14 * u) d += pp([[i, 0], [i + 7 * u, 0], [i + 7 * u + H * 0.6, H], [i + H * 0.6, H]]);
  an(c.path(0, 0, W, H, d, red, 'Candy stripes'), E('wipe', 0, 1000));
  const s = sq(c);
  const R = by(c, 42, 40, 38) * u, cx = W / 2, cy = by(c, H * 0.42, H * 0.44, H / 2);
  let sw = '';
  for (let i = 0; i < 8; i++) { const a0 = (i / 8) * Math.PI * 2; sw += pp([[R, R], ...ellPts(R, R, R * 1.02, R * 1.02, 0, 10, a0, a0 + Math.PI / 8)]); }
  an([c.circle(cx, cy, R * 1.06, '#ffffff', 'Candy edge', { shadow: { c: alpha('#000000', 0.2), x: 0, y: 1 * u, blur: 3 * u } }), c.path(cx - R, cy - R, 2 * R, 2 * R, sw, alpha(red, 0.9), 'Candy swirl')], E('pop', 300, 900), LP('spin', 30000));
  an(c.circle(cx, cy, R * 0.72, white, 'Candy centre'), E('pop', 500, 800));
  const ink = on(lc(k, 'ink', '#7a0f1c'), white), acc = on(lc(k, 'acc', '#1f6f4a'), white, 3);
  tb(c, { kicker: k.kicker, head: k.head, head2: k.head2, sub: k.sub }, { x: cx - R * 0.58, w: R * 1.16, y0: cy - R * 0.56, y1: cy + R * 0.56, ink, muted: on('#5b3a3a', white), acc, head: gf(k, 'hf', G.luck), hs: 9, h2: gf(k, 'sf', G.yellow), h2s: 7, t0: 1000, scale: 1 });
  if (!s && (k.date || k.place || k.note || k.cta)) {
    const yb = cy + R * 1.2;
    an(c.rect(9 * u, yb, W - 18 * u, H - yb - 8 * u, '#ffffff', 'Info card', { radius: 3 * u, shadow: { c: alpha('#000000', 0.15), x: 0, y: 0.6 * u, blur: 2 * u } }), E('rise', 900));
    tb(c, { date: k.date, time: k.time, place: k.place, note: k.note, cta: k.cta }, { x: 14 * u, w: W - 28 * u, y0: yb + 4 * u, y1: H - 12 * u, ink: '#3b1d1d', muted: '#6b4a4a', acc: on(red, '#ffffff', 3), head: G.fred(), hs: 4, t0: 1400, cta: !!k.cta, ctaBg: red, ctaFg: '#ffffff' });
  }
  fin(c, k, 7000);
}

/** Tartan plaid background with an ivory label card and a holly sprig. */
export function l5XmPlaid(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const base = lc(k, 'base', pal.dark ? pal.bg : '#a4161a'), l1 = lc(k, 'line1', '#1b4332'), l2 = lc(k, 'line2', '#f2c14e');
  c.bg(base);
  let A = '', B = '', C = '';
  const st = 18 * u;
  for (let x = 0; x < W + st; x += st) { A += pp(rectP(x, 0, st * 0.32, H)); C += pp(rectP(x + st * 0.55, 0, st * 0.04, H)); }
  for (let y = 0; y < H + st; y += st) { B += pp(rectP(0, y, W, st * 0.32)); C += pp(rectP(0, y + st * 0.55, W, st * 0.04)); }
  an([c.path(0, 0, W, H, A, alpha(l1, 0.55), 'Plaid bands vertical'), c.path(0, 0, W, H, B, alpha(l1, 0.55), 'Plaid bands horizontal'), c.path(0, 0, W, H, C, alpha(l2, 0.8), 'Plaid fine lines')], E('fade', 0, 800));
  const s = sq(c);
  const card = lc(k, 'card', '#fbf6ea');
  const cw = by(c, 72, 70, 66) * u, chh = by(c, H * 0.52, H * 0.6, H * 0.62), cx = (W - cw) / 2, cy = (H - chh) / 2;
  an(c.rect(cx, cy, cw, chh, card, 'Label card', { radius: 2 * u, shadow: { c: alpha('#000000', 0.3), x: 0, y: 1 * u, blur: 3 * u } }), E('pop', 300, 800));
  an(c.rect(cx + 2.4 * u, cy + 2.4 * u, cw - 4.8 * u, chh - 4.8 * u, { t: 'none' }, 'Card border', { radius: 1.4 * u, stroke: { c: alpha(base, 0.6), w: 0.3 * u } }), E('fade', 600));
  const [hl, hb] = holly(16 * u, 12 * u);
  an([c.path(cx + cw - 12 * u, cy - 5 * u, 16 * u, 12 * u, hl, '#1f5a3a', 'Holly sprig'), c.path(cx + cw - 12 * u, cy - 5 * u, 16 * u, 12 * u, hb, '#d9343a', 'Holly berries')], E('pop', 900), LP('wobble', 2800));
  const ink = on(lc(k, 'ink', '#2b1a12'), card), acc = on(base, card, 3);
  tb(c, k, { x: cx + 8 * u, w: cw - 16 * u, y0: cy + 7 * u, y1: cy + chh - 7 * u, ink, muted: on('#5b4636', card), acc, head: gf(k, 'hf', SF.cinzel), hs: by(c, 10, 9, 11), h2: gf(k, 'sf', G.vibes), h2s: 9, t0: 1100, kf: SF.cinzelR(), scale: 1, cta: !!k.cta });
  fin(c, k, 7500);
}

/* ============================== NEW YEAR ============================== */

/** Foil number balloons spell the year, strings trail down; greeting below. */
export function l5NyBalloons(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = lc(k, 'bg', pal.dark ? pal.bg : '#101828');
  c.bg(radial(lt(bg, 0.12), dk(bg, 0.25), 0.5, 0.35, 0.9));
  const yr = lab(k, 'year', '2027');
  const foil = [lc(k, 'f1', '#f2c14e'), lc(k, 'f2', '#e9b8c8'), lc(k, 'f3', '#f2c14e'), lc(k, 'f4', '#e9b8c8')];
  const s = sq(c);
  const n = yr.length, bw = Math.min(by(c, 22, 20, 18) * u, (W - 12 * u) / n), bh = bw * 1.25, gap = (W - n * bw) / (n + 1);
  const top = by(c, H * 0.12, H * 0.1, 8 * u);
  for (let i = 0; i < n; i++) {
    const x = gap + i * (bw + gap), y = top + (i % 2 ? bh * 0.12 : 0);
    const col = foil[i % foil.length]!;
    const str = c.path(x + bw / 2 - 0.15 * u, y + bh, 0.3 * u, by(c, 26, 20, 14) * u, pp(rectP(0, 0, 0.3 * u, by(c, 26, 20, 14) * u)), alpha('#ffffff', 0.5), `String ${i + 1}`);
    const b = c.path(x, y, bw, bh, pp(ellPts(bw / 2, bh * 0.46, bw / 2, bh * 0.46, 0, 40)) + pp([[bw * 0.45, bh * 0.9], [bw * 0.55, bh * 0.9], [bw * 0.5, bh * 0.98]]), grad(135, lt(col, 0.3), dk(col, 0.15)), `Balloon ${i + 1}`, { shadow: { c: alpha('#000000', 0.25), x: 0, y: 0.6 * u, blur: 1.6 * u } });
    const sh = c.path(x, y, bw, bh, pp(ellPts(bw * 0.32, bh * 0.28, bw * 0.08, bh * 0.14, 0.5, 16)), alpha('#ffffff', 0.6), `Balloon shine ${i + 1}`);
    const t = T(c, yr[i], x, 0, bw, bh * 0.62, dk(col, 0.55), { name: `Digit ${i + 1}`, face: gf(k, 'nf', G.outfit), align: 'center', lines: 1 });
    t.y = y + bh * 0.46 - t.h / 2;
    an([str, b, sh, t], E('rise', 200 + i * 180, 900), LP('hop', 2400 + i * 300));
  }
  an(c.path(0, 0, W, H, confettiD(W, H * 0.9, c.r, 26, 1.2 * u), alpha('#ffffff', 0.25), 'Confetti'), E('drop', 800, 900));
  const yb = top + bh + by(c, 30, 24, 16) * u;
  tb(c, k, { x: 9 * u, w: W - 18 * u, y0: yb, y1: H - 8 * u, ...LIGHT, acc: foil[0]!, head: gf(k, 'hf', G.dms), hs: by(c, 11, 10, 8.4), h2: gf(k, 'sf', G.vibes), h2s: 8, t0: 1300, cta: !!k.cta, ctaBg: foil[0], ctaFg: '#1a1408' });
  fin(c, k, 7500);
}

/** Tear-off desk calendar page for January 1 with spiral rings; note lines for resolutions. */
export function l5NyCalendar(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = lc(k, 'bg', pal.dark ? pal.bg : '#e7eef5');
  c.bg(bg);
  const s = sq(c);
  const pw = by(c, 72, 64, 52) * u, ph = pw * 1.1, px = s ? 8 * u : (W - pw) / 2, py = s ? (H - ph) / 2 : by(c, H * 0.1, H * 0.08, 0);
  const head = lc(k, 'head', pal.accent);
  an(c.rect(px + 1 * u, py + 1.5 * u, pw, ph, alpha('#000000', 0.08), 'Page under'), E('fade', 0));
  const pg = c.rect(px, py, pw, ph, '#ffffff', 'Calendar page', { radius: 1.6 * u, shadow: { c: alpha('#000000', 0.15), x: 0, y: 0.6 * u, blur: 2 * u } });
  const hd = c.rect(px, py, pw, ph * 0.24, head, 'Calendar header', { radius: 1.6 * u });
  const hd2 = c.rect(px, py + ph * 0.12, pw, ph * 0.12, head, 'Header base');
  let rings = '';
  for (let i = 0; i < 7; i++) rings += pp(rrect(px + pw * (0.12 + i * 0.127) - 0.6 * u, py - 2.4 * u, 1.2 * u, 4.8 * u, 0.6 * u));
  const rg = c.path(0, 0, W, H, rings, '#8a96a3', 'Spiral rings');
  const mo = T(c, lab(k, 'month', 'January'), px, py + ph * 0.06, pw, ph * 0.1, on('#ffffff', head), { name: 'Month', role: 'label', align: 'center', lines: 1 });
  mo.y = py + ph * 0.12 - mo.h / 2;
  const dn = T(c, lab(k, 'day', '1'), px, py + ph * 0.28, pw, ph * 0.5, on(pal.ink, '#ffffff'), { name: 'Day number', face: gf(k, 'nf', G.dms), align: 'center', lines: 1 });
  const yr = T(c, lab(k, 'year', '2027'), px, dn.y + dn.h * 0.96, pw, ph * 0.08, on(head, '#ffffff', 3), { name: 'Year', role: 'label', align: 'center', lines: 1 });
  an([pg, hd, hd2, rg], E('drop', 0, 900));
  an([mo, dn, yr], E('stomp', 700, 600));
  const { ink, muted } = inks(c, bg), acc = on(head, bg, 4.6);
  if (s) tb(c, k, { x: px + pw + 6 * u, w: W - px - pw - 13 * u, y0: 8 * u, y1: H - 8 * u, ink, muted, acc, head: gf(k, 'hf', G.dms), hs: 9, h2: gf(k, 'sf', G.vibes), h2s: 8, align: 'left', t0: 1200, cta: !!k.cta });
  else tb(c, k, { x: 9 * u, w: W - 18 * u, y0: py + ph + 7 * u, y1: H - 8 * u, ink, muted, acc, head: gf(k, 'hf', G.dms), hs: 11, h2: gf(k, 'sf', G.vibes), h2s: 9, t0: 1200, cta: !!k.cta });
  fin(c, k, 7000);
}

/** Giant year numerals with streamers curling around them and confetti falling. */
export function l5NyConfetti(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = lc(k, 'bg', pal.dark ? pal.bg : '#fff4e6');
  c.bg(bg);
  const cols = [lc(k, 'c1', '#ff4d6d'), lc(k, 'c2', '#ffbe0b'), lc(k, 'c3', '#3a86ff'), lc(k, 'c4', '#06d6a0')];
  cols.forEach((col, i) => an(c.path(0, 0, W, H, confettiD(W, H, c.r, 18, 1.4 * u), col, `Confetti ${i + 1}`), E('drop', 100 + i * 150, 1000)));
  const s = sq(c);
  const yr = lab(k, 'year', '2027');
  const ink = on(lc(k, 'ink', '#1d1d2c'), bg);
  const big = T(c, yr, 5 * u, by(c, H * 0.18, H * 0.16, 14 * u), W - 10 * u, by(c, 44, 40, 34) * u, ink, { name: 'Year', face: gf(k, 'nf', G.black), align: 'center', lines: 1 });
  an(big, E('stomp', 700, 600));
  for (let i = 0; i < 3; i++) {
    const sw = W * 0.9, sh = 10 * u;
    an(c.path(W * 0.05, big.y + big.h * 0.86 + i * 2.6 * u, sw, sh, streamer(sw, sh, 0.9 * u, 2 + i * 0.5, i), alpha(cols[i]!, 0.85), `Streamer ${i + 1}`), E('wipe', 1000 + i * 200, 800));
  }
  const { muted } = inks(c, bg), acc = on(cols[0]!, bg, 3);
  tb(c, k, { x: 9 * u, w: W - 18 * u, y0: big.y + big.h + by(c, 12, 11, 10) * u, y1: H - 8 * u, ink, muted, acc, head: gf(k, 'hf', G.black), hs: by(c, 9, 8, 7), h2: gf(k, 'sf', G.yellow), h2s: 7, t0: 1500, cta: !!k.cta, scale: 1 });
  void s;
  fin(c, k, 7000);
}

/** New Year's Eve party poster: art-deco line frame, starburst sparks, info rows. */
export function l5NyParty(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = lc(k, 'bg', pal.dark ? pal.bg : '#0b0b12');
  c.bg(bg);
  const gold = lc(k, 'gold', '#e6c47a');
  const m = 5 * u;
  an(c.rect(m, m, W - 2 * m, H - 2 * m, { t: 'none' }, 'Frame', { stroke: { c: gold, w: 0.35 * u } }), E('fade', 0, 700));
  an(c.rect(m + 1.6 * u, m + 1.6 * u, W - 2 * m - 3.2 * u, H - 2 * m - 3.2 * u, { t: 'none' }, 'Frame inner', { stroke: { c: alpha(gold, 0.5), w: 0.2 * u } }), E('fade', 200, 700));
  let fan = '';
  const R = by(c, 40, 34, 26) * u, fcx = W / 2, fcy = m + 1.6 * u;
  for (let i = 0; i <= 12; i++) { const a = (i / 12) * Math.PI; fan += thick([[fcx, fcy], [fcx + Math.cos(a) * R, fcy + Math.sin(a) * R]], 0.25 * u, false); }
  an(c.path(0, 0, W, H, fan, alpha(gold, 0.6), 'Deco rays'), E('wipe', 300, 900));
  const sp = (x: number, y: number, r: number) => { let d = ''; for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; d += thick([[x + Math.cos(a) * r * 0.3, y + Math.sin(a) * r * 0.3], [x + Math.cos(a) * r, y + Math.sin(a) * r]], r * 0.08, true); } return d; };
  const s = sq(c);
  const sparks: [number, number, number][] = s ? [[0.14, 0.2, 5], [0.86, 0.24, 6], [0.12, 0.8, 4]] : [[0.16, 0.24, 7], [0.84, 0.3, 8], [0.2, 0.86, 5], [0.82, 0.88, 6]];
  sparks.forEach(([fx, fy, r], i) => an(c.path(0, 0, W, H, sp(W * fx, H * fy, r * u), gold, `Sparkle burst ${i + 1}`), E('pop', 800 + i * 150), LP('neon', 1600 + i * 300)));
  const rowsS = parts(lab(k, 'rows', ''));
  const head = tb(c, { kicker: k.kicker, head: k.head, head2: k.head2, sub: k.sub }, { x: 12 * u, w: W - 24 * u, y0: R * 0.8 + m, y1: by(c, H * 0.62, H * 0.6, H * 0.64), ...LIGHT, acc: gold, head: gf(k, 'hf', SF.cinzel), hs: by(c, 11, 10, 9), h2: gf(k, 'sf', G.vibes), h2s: 8, t0: 600, kf: SF.cinzelR(), scale: 1 });
  let y = head.bottom + by(c, 6, 5, 3) * u;
  const rowH = by(c, 8, 7, 6) * u;
  rowsS.forEach((r0, i) => {
    const ci = r0.indexOf(': '), a = ci < 0 ? r0 : r0.slice(0, ci), b = ci < 0 ? '' : r0.slice(ci + 2);
    const l = T(c, a, 14 * u, y, (W - 28 * u) * 0.4, 3.2 * u, gold, { name: `Row label ${i + 1}`, role: 'label', lines: 1 });
    const v = T(c, b, 14 * u + (W - 28 * u) * 0.4, y, (W - 28 * u) * 0.6, by(c, 4.6, 4.2, 3.8) * u, '#fffaf0', { name: `Row value ${i + 1}`, face: G.outfitM(), align: 'right', lines: 1 });
    l.y = y + (rowH - l.h) / 2; v.y = y + (rowH - v.h) / 2;
    const ln = c.rect(14 * u, y + rowH, W - 28 * u, 0.15 * u, alpha(gold, 0.4), `Row rule ${i + 1}`);
    an([l, v, ln], E('fade', 1200 + i * 200));
    y += rowH + 1 * u;
  });
  if (k.cta) tb(c, { cta: k.cta, note: k.note }, { x: 12 * u, w: W - 24 * u, y0: y + 3 * u, y1: H - 9 * u, ...LIGHT, acc: gold, head: G.lora(), hs: 4, cta: true, ctaBg: gold, ctaFg: '#14100a', t0: 2000 });
  fin(c, k, 7500);
}

/** Year in review: stat tiles in a grid (numbers count in), title above. */
export function l5NyReview(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = lc(k, 'bg', pal.bg);
  c.bg(bg);
  const s = sq(c);
  const { ink, muted } = inks(c, bg);
  const tiles = [lc(k, 't1', pal.accent), lc(k, 't2', pal.dark ? pal.surface : '#ffffff'), lc(k, 't3', pal.accent2), lc(k, 't4', pal.dark ? pal.surface : '#ffffff')];
  const head = tb(c, { kicker: k.kicker, head: k.head, head2: k.head2 }, { x: 8 * u, w: W - 16 * u, y0: 8 * u, y1: by(c, H * 0.3, H * 0.3, H * 0.3), ink, muted, acc: on(pal.accent, bg, 3), head: gf(k, 'hf', G.urban), hs: by(c, 11, 10, 9), h2: gf(k, 'sf', G.caveat), h2s: 7, align: 'left', anchor: 'top', t0: 200, scale: 1 });
  const stats = k.stats ?? [];
  const colsN = 2, rowsN = Math.ceil(stats.length / colsN), g = 2.4 * u;
  const y0 = head.bottom + by(c, 6, 5, 4) * u, y1 = H - by(c, 14, 10, 8) * u;
  const tw = (W - 16 * u - g) / colsN, th = Math.min((y1 - y0 - (rowsN - 1) * g) / rowsN, tw * 0.9);
  stats.forEach((st0, i) => {
    const x = 8 * u + (i % colsN) * (tw + g), y = y0 + Math.floor(i / colsN) * (th + g), col = tiles[i % tiles.length]!;
    const r = c.rect(x, y, tw, th, col, `Tile ${i + 1}`, { radius: 2.4 * u, ...(col === '#ffffff' ? { stroke: { c: alpha(pal.ink, 0.1), w: 0.25 * u } } : {}) });
    const v = T(c, st0.v, x + 4 * u, y + 4 * u, tw - 8 * u, th * 0.42, on(pal.ink, col), { name: `Stat value ${i + 1}`, face: gf(k, 'nf', G.urban), lines: 1 });
    const l = T(c, st0.l, x + 4 * u, y + th - 4 * u - th * 0.3, tw - 8 * u, by(c, 4.4, 4, 3.4) * u, on(pal.ink, col), { name: `Stat label ${i + 1}`, lines: 2 });
    l.y = y + th - 3.6 * u - l.h;
    an([r, v, l], E('pop', 600 + i * 180, 600));
  });
  const foot = [k.sub, k.note].filter(Boolean).join(' · ');
  if (foot) { const t = T(c, foot, 8 * u, H - by(c, 10, 8, 6) * u, W - 16 * u, 3.4 * u, muted, { name: 'Footer', lines: 1 }); an(t, E('fade', 1800)); }
  void s;
  fin(c, k, 7500);
}

/** Minimal hourglass with sand settled in the bottom; "time for a fresh start" type. */
export function l5NyHourglass(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = lc(k, 'bg', pal.dark ? pal.bg : '#f4efe7');
  c.bg(bg);
  const s = sq(c);
  const hw = by(c, 40, 36, 30) * u, hh = hw * 1.7, hx = s ? W * 0.76 - hw / 2 : (W - hw) / 2, hy = by(c, H * 0.1, H * 0.08, (H - hw * 1.7) / 2);
  const frameC = lc(k, 'frame', pal.dark ? '#d6c3a0' : '#3b2a1a'), sand = lc(k, 'sand', '#e0a94a');
  const neck = hw * 0.07, gt = hh * 0.06;
  const glass: Pt[] = [[hw * 0.1, gt], [hw * 0.9, gt], [hw * 0.9, gt + hh * 0.08], [hw / 2 + neck, hh / 2], [hw * 0.9, hh - gt - hh * 0.08], [hw * 0.9, hh - gt], [hw * 0.1, hh - gt], [hw * 0.1, hh - gt - hh * 0.08], [hw / 2 - neck, hh / 2], [hw * 0.1, gt + hh * 0.08]];
  an(c.path(hx, hy, hw, hh, pp(glass), alpha(pal.dark ? '#ffffff' : '#ffffff', pal.dark ? 0.12 : 0.7), 'Glass'), E('fade', 200));
  an(c.path(hx, hy, hw, hh, pp([[hw * 0.12, hh - gt - 0.5], [hw * 0.12, hh - gt - hh * 0.08], [hw / 2 - neck * 4, hh * 0.68], [hw / 2, hh * 0.6], [hw / 2 + neck * 4, hh * 0.68], [hw * 0.88, hh - gt - hh * 0.08], [hw * 0.88, hh - gt - 0.5]]), sand, 'Sand bottom'), E('rise', 700, 900));
  an(c.path(hx, hy, hw, hh, pp([[hw / 2 - neck * 0.3, hh / 2], [hw / 2 + neck * 0.3, hh / 2], [hw / 2 + neck * 0.3, hh * 0.62], [hw / 2 - neck * 0.3, hh * 0.62]]), sand, 'Sand stream'), E('fade', 1100), LP('breathe', 1400));
  an(c.path(hx, hy, hw, hh, pp([[hw * 0.3, hh * 0.36], [hw * 0.7, hh * 0.36], [hw / 2, hh * 0.47]]), sand, 'Sand top'), E('fade', 500));
  an(c.path(hx, hy, hw, hh, pp(rrect(0, 0, hw, gt, gt * 0.3)) + pp(rrect(0, hh - gt, hw, gt, gt * 0.3)) + pp(rectP(hw * 0.02, gt, hw * 0.04, hh - 2 * gt)) + pp(rectP(hw * 0.94, gt, hw * 0.04, hh - 2 * gt)), frameC, 'Hourglass frame'), E('drop', 0, 900));
  const { ink, muted } = inks(c, bg), acc = on(sand, bg, 3);
  if (s) tb(c, k, { x: 8 * u, w: W * 0.5, y0: 8 * u, y1: H - 8 * u, ink, muted, acc, head: gf(k, 'hf', G.dms), hs: 9, h2: gf(k, 'sf', G.vibes), h2s: 8, align: 'left', t0: 1200, cta: !!k.cta });
  else tb(c, k, { x: 9 * u, w: W - 18 * u, y0: hy + hh + 6 * u, y1: H - 8 * u, ink, muted, acc, head: gf(k, 'hf', G.dms), hs: 11, h2: gf(k, 'sf', G.vibes), h2s: 9, t0: 1200, cta: !!k.cta });
  fin(c, k, 7500);
}

/** A sparkler trail loops across the night sky (wipes in), sparks at the tip; script greeting. */
export function l5NySparkler(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = lc(k, 'bg', pal.dark ? pal.bg : '#120d26');
  c.bg(radial(lt(bg, 0.1), dk(bg, 0.3), 0.5, 0.4, 1));
  const glow = lc(k, 'glow', '#ffd27a');
  const s = sq(c);
  const cy = by(c, H * 0.3, H * 0.3, H * 0.34), amp = by(c, 12, 11, 10) * u;
  const pts: Pt[] = [];
  for (let i = 0; i <= 120; i++) { const t = i / 120, x = W * 0.06 + t * W * 0.88; const loop = Math.sin(t * Math.PI * 6) * amp * 0.9, rise = -Math.sin(t * Math.PI) * amp * 0.6; pts.push([x + Math.cos(t * Math.PI * 6) * amp * 0.35, cy + loop + rise]); }
  an(c.path(0, 0, W, H, thick(pts, 0.7 * u, false), glow, 'Sparkler trail', { shadow: { c: alpha(glow, 0.9), x: 0, y: 0, blur: 1.6 * u } }), E('wipe', 100, 1600));
  const tip = pts[pts.length - 1]!;
  let sparks = '';
  for (let i = 0; i < 14; i++) { const a = (i / 14) * Math.PI * 2, r0 = 1.2 * u, r1 = (3 + (i % 3) * 1.6) * u; sparks += thick([[tip[0] + Math.cos(a) * r0, tip[1] + Math.sin(a) * r0], [tip[0] + Math.cos(a) * r1, tip[1] + Math.sin(a) * r1]], 0.25 * u, true); }
  an(c.path(0, 0, W, H, sparks, '#fff3c4', 'Sparks'), E('pop', 1500), LP('neon', 900));
  an(c.path(0, 0, W, H, sparkles(W, H, c.r, 18, 0.5 * u, 1.4 * u), alpha('#ffffff', 0.45), 'Stars'), E('fade', 0), LP('neon', 2600));
  tb(c, k, { x: 9 * u, w: W - 18 * u, y0: cy + amp * 1.6, y1: H - 8 * u, ...LIGHT, acc: glow, head: gf(k, 'hf', G.vibes), hs: by(c, 14, 13, 11), h2: gf(k, 'sf', G.outfitM), h2s: 4.6, t0: 1700, cta: !!k.cta, ctaBg: glow, ctaFg: '#1a1408' });
  void s;
  fin(c, k, 7500);
}

/** Fresh start: outlined year behind three numbered intention cards. */
export function l5NyResolve(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = lc(k, 'bg', pal.bg);
  c.bg(bg);
  const s = sq(c);
  const { ink, muted } = inks(c, bg), acc = on(lc(k, 'acc', pal.accent), bg, 3);
  const yr = T(c, lab(k, 'year', '2027'), 4 * u, by(c, 6, 5, 3) * u, W - 8 * u, by(c, 36, 32, 26) * u, alpha(acc, 0.18), { name: 'Year backdrop', face: gf(k, 'nf', G.black), align: 'center', lines: 1 });
  c.overlapOk.add(yr.id);
  an(yr, E('fade', 0, 900));
  const head = tb(c, { kicker: k.kicker, head: k.head, head2: k.head2 }, { x: 8 * u, w: W - 16 * u, y0: yr.y + yr.h * 0.35, y1: yr.y + yr.h + by(c, 18, 14, 12) * u, ink, muted, acc, head: gf(k, 'hf', G.dms), hs: by(c, 11, 10, 9), h2: gf(k, 'sf', G.vibes), h2s: 8, t0: 400, scale: 1 });
  const items = (k.items ?? []).slice(0, 3);
  const card = pal.dark ? pal.surface : '#ffffff';
  const y0 = head.bottom + by(c, 6, 4, 3) * u, y1 = H - by(c, 10, 8, 6) * u;
  {
    const chh = Math.min((y1 - y0 - 2 * 3 * u) / 3, 26 * u);
    items.forEach((it, i) => {
      const y = y0 + i * (chh + 3 * u);
      const r = c.rect(8 * u, y, W - 16 * u, chh, card, `Card ${i + 1}`, { radius: 2.4 * u, shadow: { c: alpha('#000000', 0.08), x: 0, y: 0.5 * u, blur: 1.6 * u } });
      const nTxt = T(c, String(i + 1).padStart(2, '0'), 13 * u, y, 16 * u, chh * 0.5, acc, { name: `Card number ${i + 1}`, face: G.urban(), lines: 1 });
      nTxt.y = y + (chh - nTxt.h) / 2;
      const t = T(c, it, 32 * u, y, W - 46 * u, by(c, 5.4, 5, 4.6) * u, on(pal.ink, card), { name: `Intention ${i + 1}`, role: 'head', lines: 2 });
      t.y = y + (chh - t.h) / 2;
      an([r, nTxt, t], E('pan-right', 1000 + i * 220));
    });
  }
  fin(c, k, 7500);
}

void [rrect, hole, disc, dots, LIGHT, star, qpts, mv];
