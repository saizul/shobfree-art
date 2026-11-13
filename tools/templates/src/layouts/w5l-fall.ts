/**
 * W5-L autumn occasions: friendly Halloween (no gore, no scary faces) and Thanksgiving. 1:1 posts + 9:16 stories.
 * All art is original geometry (houses, pails, cauldrons, plates, fields, tiles) written for ShobFree Art.
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  an, E, LP, T, on, mix, alpha, grad, radial, pp, ellPts, disc, rrect, hole, sparkles, dots, lab, parts, thick, SF, asp, by, dk, lt, lc,
  rectP, qpts, sparkAt, fin, G, gf, tb, mv, rr, inks, LIGHT, dotField, star, type Pt,
} from './w5l-kit.ts';
import { pumpkin, jackFace, bat, ghost, candy, maple, oak, acorn, wheat, pie, leafPts, hillsD, branch, starPts } from './w4d-kit.ts';

const sq = (c: Ctx) => asp(c) === 'sq';

/* ---------------- art ---------------- */
/** Crooked friendly house on a hill: { walls, roofs, windows, door } in w x h. */
function crookedHouse(w: number, h: number) {
  const walls = pp([[w * 0.12, h * 0.42], [w * 0.62, h * 0.4], [w * 0.64, h], [w * 0.1, h]]) + pp([[w * 0.62, h * 0.22], [w * 0.86, h * 0.24], [w * 0.88, h], [w * 0.62, h]]);
  const roofs = pp([[w * 0.04, h * 0.46], [w * 0.36, h * 0.12], [w * 0.7, h * 0.43]]) + pp([[w * 0.58, h * 0.26], [w * 0.76, h * 0.0], [w * 0.92, h * 0.27]]) + pp(rectP(w * 0.44, h * 0.16, w * 0.06, h * 0.14));
  const windows = pp(rrect(w * 0.18, h * 0.55, w * 0.12, h * 0.12, w * 0.01)) + pp(rrect(w * 0.42, h * 0.53, w * 0.12, h * 0.12, w * 0.01)) + pp(rrect(w * 0.69, h * 0.34, w * 0.12, h * 0.1, w * 0.01)) + pp(rrect(w * 0.69, h * 0.56, w * 0.12, h * 0.1, w * 0.01)) + disc(w * 0.36, h * 0.33, w * 0.04);
  const door = pp([[w * 0.3, h], [w * 0.3, h * 0.8], ...ellPts(w * 0.36, h * 0.8, w * 0.06, w * 0.06, 0, 12, Math.PI, Math.PI * 2).slice(1), [w * 0.42, h]]);
  const frames = pp(rectP(w * 0.235, h * 0.55, w * 0.01, h * 0.12)) + pp(rectP(w * 0.18, h * 0.605, w * 0.12, h * 0.01)) + pp(rectP(w * 0.475, h * 0.53, w * 0.01, h * 0.12)) + pp(rectP(w * 0.42, h * 0.585, w * 0.12, h * 0.01));
  return { walls, roofs, windows, door, frames };
}
/** Pumpkin pail with handle: { body, ribs, handle, face } in w x h (handle above). */
function pail(w: number, h: number) {
  const top = h * 0.3;
  const body = pp([...ellPts(w / 2, top + (h - top) * 0.5, w * 0.48, (h - top) * 0.5, 0, 48)]);
  const rim = pp(ellPts(w / 2, top + h * 0.02, w * 0.36, h * 0.06, 0, 32)) + hole(ellPts(w / 2, top + h * 0.02, w * 0.31, h * 0.035, 0, 28));
  const hd = ellPts(w / 2, top + h * 0.02, w * 0.34, top * 0.95, 0, 30, Math.PI, Math.PI * 2);
  const handle = thick(hd, w * 0.025, true);
  let ribs = '';
  for (const o of [-0.3, 0, 0.3]) { const x = w / 2 + o * w; ribs += thick(qpts([x, top + h * 0.08], [x, h * 0.97], [x + o * w * 0.35, top + (h - top) * 0.55]), w * 0.012); }
  const cy = top + (h - top) * 0.5;
  const face = pp([[w * 0.3, cy - h * 0.02], [w * 0.4, cy - h * 0.02], [w * 0.35, cy - h * 0.12]]) + pp([[w * 0.6, cy - h * 0.02], [w * 0.7, cy - h * 0.02], [w * 0.65, cy - h * 0.12]]) +
    pp([...ellPts(w / 2, cy + h * 0.06, w * 0.2, h * 0.12, 0, 24, 0, Math.PI)]);
  return { body, rim, handle, ribs, face };
}
/** Lollipop (swirl disc + stick) in w x h: [candy, stick, swirl]. */
function lolly(w: number, h: number): [string, string, string] {
  const r = w / 2;
  const sw: Pt[] = [];
  for (let i = 0; i <= 50; i++) { const t = i / 50, a = t * Math.PI * 5, rr = r * 0.9 * t; sw.push([r + Math.cos(a) * rr, r + Math.sin(a) * rr]); }
  return [disc(r, r, r, 36), pp(rectP(r - w * 0.05, r, w * 0.1, h - r)), thick(sw, w * 0.07, false)];
}
/** Cauldron: { pot, rim, legs, brew } in w x h. */
function cauldron(w: number, h: number) {
  const rimY = h * 0.22;
  const pot = pp([...ellPts(w / 2, h * 0.55, w * 0.48, h * 0.4, 0, 48, -0.25, Math.PI + 0.25)]) + pp([[w * 0.06, rimY], [w * 0.94, rimY], [w * 0.98, h * 0.5], [w * 0.02, h * 0.5]]);
  const rim = pp(rrect(0, rimY - h * 0.06, w, h * 0.1, h * 0.05));
  const legs = pp([[w * 0.2, h * 0.85], [w * 0.3, h * 0.85], [w * 0.24, h], [w * 0.16, h]]) + pp([[w * 0.7, h * 0.85], [w * 0.8, h * 0.85], [w * 0.84, h], [w * 0.76, h]]);
  const brew: Pt[] = [[w * 0.05, rimY - h * 0.02]];
  for (let i = 0; i <= 40; i++) { const t = i / 40; brew.push([w * 0.05 + t * w * 0.9, rimY - h * 0.03 - Math.abs(Math.sin(t * Math.PI * 4)) * h * 0.09]); }
  return { pot, rim, legs, brew: pp([...brew, [w * 0.95, rimY + h * 0.02], [w * 0.05, rimY + h * 0.02]]) };
}
/** Round potion flask: { glass, liquid, cork } in w x h. */
function flask(w: number, h: number) {
  const r = w / 2, cy = h - r;
  const glass = disc(r, cy, r, 40) + pp(rectP(w * 0.36, h * 0.12, w * 0.28, cy - h * 0.12 - r * 0.6));
  const liquid = pp(ellPts(r, cy, r * 0.86, r * 0.86, 0, 36, 0.15, Math.PI - 0.15));
  const cork = pp(rrect(w * 0.33, 0, w * 0.34, h * 0.14, w * 0.04));
  return { glass, liquid, cork };
}
/** Fork + knife side by side (w x h). */
function cutlery(w: number, h: number): [string, string] {
  const fork = pp(rrect(w * 0.1, h * 0.36, w * 0.12, h * 0.64, w * 0.05)) + pp([[w * 0.0, h * 0.0], [w * 0.32, h * 0.0], [w * 0.32, h * 0.3], [w * 0.22, h * 0.4], [w * 0.1, h * 0.4], [w * 0.0, h * 0.3]]) +
    hole(rectP(w * 0.07, 0, w * 0.04, h * 0.18)) + hole(rectP(w * 0.21, 0, w * 0.04, h * 0.18));
  const knife = pp([[w * 0.7, h * 0.0], [w * 0.88, h * 0.03], [w * 0.92, h * 0.45], [w * 0.74, h * 0.45]]) + pp(rrect(w * 0.73, h * 0.42, w * 0.16, h * 0.58, w * 0.06));
  return [fork, knife];
}
/** Wooden sign on a post: [board, post, nails] in w x h. */
function sign(w: number, h: number): [string, string, string] {
  const bh = h * 0.62;
  return [pp(rrect(0, 0, w, bh, w * 0.03)), pp(rectP(w * 0.45, bh - 1, w * 0.1, h - bh + 1)), disc(w * 0.05, bh * 0.12, w * 0.012) + disc(w * 0.95, bh * 0.12, w * 0.012) + disc(w * 0.05, bh * 0.88, w * 0.012) + disc(w * 0.95, bh * 0.88, w * 0.012)];
}

/* ============================== HALLOWEEN ============================== */

/** Crooked friendly house on a hill under a huge moon, bats flutter across; text in the sky. */
export function l5HwHouse(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const sky = lc(k, 'sky', pal.dark ? pal.bg : '#2a1b4a');
  c.bg(grad(180, dk(sky, 0.25), lt(sky, 0.12)));
  an(c.path(0, 0, W, H * 0.6, sparkles(W, H * 0.6, c.r, 16, 0.6 * u, 1.6 * u), alpha('#ffffff', 0.55), 'Stars'), E('fade', 0), LP('neon', 3200));
  const s = sq(c);
  const mR = by(c, 26, 22, 17) * u, mx = s ? W * 0.8 : W * 0.68, my = s ? H * 0.22 : H * 0.42;
  const moon = lc(k, 'moon', '#fde9b0');
  an(c.circle(mx, my, mR * 1.5, radial(alpha(moon, 0.35), alpha(moon, 0)), 'Moon glow'), E('fade', 200), LP('breathe', 3400));
  an(c.circle(mx, my, mR, moon, 'Moon'), E('rise', 200, 900));
  an(c.path(mx - mR * 0.5, my - mR * 0.3, mR, mR, disc(mR * 0.2, mR * 0.2, mR * 0.12) + disc(mR * 0.62, mR * 0.5, mR * 0.08) + disc(mR * 0.3, mR * 0.75, mR * 0.06), alpha('#d9b56b', 0.45), 'Moon craters'), E('fade', 500));
  const hillH = by(c, H * 0.3, H * 0.3, H * 0.32), hill = lc(k, 'hill', dk(sky, 0.55));
  const hw = by(c, 52, 48, 36) * u, hh = hw * 0.9, hx = s ? W * 0.52 : W * 0.4, hy = H - hillH * 0.82 - hh;
  const hs = crookedHouse(hw, hh);
  an([c.path(hx, hy, hw, hh, hs.walls, dk(sky, 0.45), 'House walls'), c.path(hx, hy, hw, hh, hs.roofs, dk(sky, 0.62), 'House roofs'), c.path(hx, hy, hw, hh, hs.door, '#8a4b2a', 'Door'), c.path(hx, hy, hw, hh, hs.windows, '#ffcf5c', 'Lit windows', { shadow: { c: alpha('#ffb020', 0.9), x: 0, y: 0, blur: 1.4 * u } }), c.path(hx, hy, hw, hh, hs.frames, dk(sky, 0.45), 'Window bars')], E('rise', 400, 900));
  an(c.path(0, H - hillH, W, hillH, pp([[0, hillH * 0.45], ...qpts([0, hillH * 0.45], [W, hillH * 0.25], [W * 0.55, -hillH * 0.1]).slice(1), [W, hillH], [0, hillH]]), hill, 'Hill'), E('rise', 100, 800));
  const pk = pumpkin(9 * u, 8 * u);
  an([c.path(hx + hw * 0.52, hy + hh - 6 * u, 9 * u, 8 * u, pk.body, '#f28c28', 'Porch pumpkin'), c.path(hx + hw * 0.52, hy + hh - 6 * u, 9 * u, 8 * u, jackFace(9 * u, 8 * u), '#ffe08a', 'Pumpkin smile')], E('pop', 1000), LP('breathe', 2400));
  const bats: [number, number, number][] = s ? [[0.6, 0.18, 9], [0.82, 0.12, 7], [0.9, 0.34, 6]] : [[0.55, 0.32, 11], [0.8, 0.28, 8], [0.88, 0.48, 7]];
  bats.forEach(([fx, fy, sz], i) => an(c.path(W * fx, H * fy, sz * u, sz * u * 0.6, bat(sz * u, sz * u * 0.6), '#1b1030', `Bat ${i + 1}`), E('pan', 600 + i * 200, 900), LP('hop', 1800 + i * 300)));
  const { ink, muted } = LIGHT;
  const acc = lc(k, 'acc', '#ffb347');
  if (s) tb(c, k, { x: 7 * u, w: W * 0.54, y0: 7 * u, y1: H - hillH - 2 * u, ink, muted, acc, head: gf(k, 'hf', G.luck), hs: 8.2, h2: gf(k, 'sf', G.yellow), h2s: 6.4, align: 'left', anchor: 'top', t0: 1100 });
  else tb(c, k, { x: 8 * u, w: W - 16 * u, y0: 8 * u, y1: my - mR - 3 * u, ink, muted, acc, head: gf(k, 'hf', G.luck), hs: 11, h2: gf(k, 'sf', G.yellow), h2s: 8.4, align: 'left', anchor: 'top', t0: 1100 });
  fin(c, k, 7500);
}

/** Pumpkin pail overflowing with candy (pops out one by one) on a polka-dot ground; big bouncy headline. */
export function l5HwBucket(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = lc(k, 'bg', pal.dark ? pal.bg : '#5b2a86');
  c.bg(bg);
  an(c.path(0, 0, W, H, dots(W, H, 9, Math.round(9 * H / W), 0.9 * u), alpha('#ffffff', 0.08), 'Polka dots'), E('fade', 0));
  const s = sq(c);
  const pw = by(c, 62, 52, 46) * u, ph = pw * 0.95, px = s ? W - pw - 6 * u : (W - pw) / 2, py = H - ph - by(c, 10, 8, 6) * u;
  const p = pail(pw, ph);
  const orange = lc(k, 'pail', '#f7931e');
  const cols = ['#ff5fa2', '#7be0ff', '#ffe066', '#9bf27a', '#ffffff'];
  const top = py + ph * 0.36;
  const sweets: [number, number, number, number][] = [[0.02, -0.14, 13, -0.4], [0.24, -0.3, 12, 0.3], [0.42, -0.12, 14, 0], [0.62, -0.28, 12, 0.5], [0.72, -0.1, 12, -0.2]];
  sweets.forEach(([fx, fy, sz, rot], i) => {
    const x = px + pw * fx, y = top + ph * fy, sw = sz * u;
    if (i % 2) {
      const [cd, stick, swirl] = lolly(sw * 0.7, sw * 1.4);
      an([c.path(x, y - sw * 0.4, sw * 0.7, sw * 1.4, stick, '#fff7e8', `Lolly stick ${i + 1}`, { rot: rot * 30 }), c.path(x, y - sw * 0.4, sw * 0.7, sw * 1.4, cd, cols[i % cols.length]!, `Lollipop ${i + 1}`, { rot: rot * 30 }), c.path(x, y - sw * 0.4, sw * 0.7, sw * 1.4, swirl, alpha('#ffffff', 0.7), `Lolly swirl ${i + 1}`, { rot: rot * 30 })], E('bounce', 800 + i * 160, 900));
    } else {
      const cy0 = candy(sw * 1.3, sw * 0.6);
      an([c.path(x, y, sw * 1.3, sw * 0.6, cy0.ends, lt(cols[i % cols.length]!, 0.3), `Wrapper ${i + 1}`, { rot: rot * 30 }), c.path(x, y, sw * 1.3, sw * 0.6, cy0.body, cols[i % cols.length]!, `Candy ${i + 1}`, { rot: rot * 30 })], E('bounce', 800 + i * 160, 900));
    }
  });
  an([c.path(px, py, pw, ph, p.handle, '#2b1840', 'Pail handle'), c.path(px, py, pw, ph, p.body, orange, 'Pumpkin pail'), c.path(px, py, pw, ph, p.ribs, dk(orange, 0.15), 'Pail ribs'), c.path(px, py, pw, ph, p.rim, dk(orange, 0.3), 'Pail rim'), c.path(px, py, pw, ph, p.face, '#2b1840', 'Pail face')], E('rise', 200, 900), LP('hop', 2600));
  const ink = '#ffffff', acc = lc(k, 'acc', '#ffd23f');
  const big = parts(lab(k, 'stack', 'Trick|or treat!'));
  const HF = gf(k, 'hf', G.luck);
  const x0 = 7 * u, wT = s ? W - pw - 16 * u : W - 14 * u;
  let y = by(c, 9, 8, 7) * u;
  big.forEach((wd, i) => {
    const t = T(c, wd, x0, y, wT, by(c, 17, 15, 13) * u, i % 2 ? acc : ink, { name: `Headline ${i + 1}`, face: HF, align: s ? 'left' : 'center', lines: 1, extra: { shadow: { c: alpha('#1b0b2e', 0.55), x: 0, y: 0.6 * u, blur: 0 } } });
    an(t, E('pop', 200 + i * 250, 600));
    y += t.h;
  });
  tb(c, { kicker: undefined, sub: k.sub, date: k.date, time: k.time, place: k.place, note: k.note, cta: k.cta }, { x: x0, w: wT, y0: y + 2 * u, y1: s ? H - 7 * u : py - 2 * u, ink, muted: '#ead9ff', acc, head: G.fred(), hs: 5, align: s ? 'left' : 'center', anchor: 'top', t0: 1000, cta: true, ctaBg: acc, ctaFg: '#2b1840' });
  fin(c, k, 7000);
}

/** Pumpkin patch at sunset: striped field rows, pumpkins on vines, a wooden sign carrying the headline. */
export function l5HwPatch(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const s1 = lc(k, 'sky1', '#ffb15c'), s2 = lc(k, 'sky2', '#e2565b');
  c.bg(grad(180, s2, s1));
  const sunR = by(c, 22, 20, 16) * u;
  an(c.circle(W * 0.5, by(c, H * 0.5, H * 0.46, H * 0.5), sunR, alpha('#fff3c4', 0.85), 'Sun'), E('rise', 100, 1000));
  const fy = by(c, H * 0.52, H * 0.5, H * 0.55);
  an(c.path(0, fy - 4 * u, W, H - fy + 4 * u, hillsD(W, H - fy + 4 * u, 0.6, 0.12), '#6b3f2a', 'Field'), E('rise', 0, 800));
  let rows = '';
  for (let i = 0; i < 7; i++) { const y = (i / 7) * (H - fy) + 3 * u, a = 1.4 * u * (1 + i * 0.3); rows += thick(qpts([0, y + 6 * u], [W, y + 6 * u], [W / 2, y - 2 * u]), a, false); }
  an(c.path(0, fy, W, H - fy, rows, alpha('#3e2216', 0.55), 'Field rows'), E('wipe', 300, 900));
  const spots: [number, number, number][] = sq(c) ? [[0.08, 0.66, 16], [0.3, 0.8, 22], [0.72, 0.74, 18], [0.86, 0.88, 13]] : [[0.06, 0.62, 18], [0.6, 0.66, 14], [0.22, 0.8, 26], [0.68, 0.86, 22]];
  spots.forEach(([fx, fy2, sz], i) => {
    const w = sz * u, h = w * 0.85, pk = pumpkin(w, h);
    const b = c.path(W * fx, H * fy2, w, h, pk.body, i % 2 ? '#f39c34' : '#e8771b', `Pumpkin ${i + 1}`);
    an([c.path(W * fx, H * fy2, w, h, pk.leaf, '#4f7a3a', `Pumpkin leaf ${i + 1}`), b, c.path(W * fx, H * fy2, w, h, pk.ribs, alpha('#9c4a10', 0.6), `Pumpkin ribs ${i + 1}`), c.path(W * fx, H * fy2, w, h, pk.stem, '#5a3b1e', `Pumpkin stem ${i + 1}`)], E('pop', 600 + i * 180));
  });
  const sw = by(c, 84, 76, 76) * u, sh = by(c, 58, 50, 42) * u, sx = (W - sw) / 2, sy = by(c, H * 0.1, H * 0.1, 5 * u);
  const [board, post, nails] = sign(sw, sh * 1.35);
  const wood = lc(k, 'wood', '#f4e2c4');
  an(c.path(sx, sy, sw, sh * 1.35, post, '#7a4a2a', 'Sign post'), E('rise', 200));
  an(c.path(sx, sy, sw, sh * 1.35, board, wood, 'Sign board', { shadow: { c: alpha('#000000', 0.25), x: 0, y: 0.8 * u, blur: 1.6 * u } }), E('drop', 300, 800));
  an(c.path(sx, sy, sw, sh * 1.35, nails, '#7a4a2a', 'Sign nails'), E('fade', 700));
  const ink = on(pal.dark ? '#3b2314' : pal.ink, wood), muted = on('#6b4a32', wood), acc = on(lc(k, 'acc', '#c2410c'), wood, 4.6);
  tb(c, k, { x: sx + 6 * u, w: sw - 12 * u, y0: sy + 4 * u, y1: sy + sh * 0.62 * 1.35 - 4 * u, ink, muted, acc, head: gf(k, 'hf', G.slab), hs: 8, h2: gf(k, 'sf', G.caveat), h2s: 6.4, t0: 900, scale: 1 });
  fin(c, k, 7500);
}

/** Bubbling cauldron with glowing brew, potion flasks; "potion party" type above. */
export function l5HwPotion(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = lc(k, 'bg', pal.dark ? pal.bg : '#103b3a');
  c.bg(radial(lt(bg, 0.12), dk(bg, 0.35), 0.5, 0.75, 0.9));
  const brew = lc(k, 'brew', '#8bf05a');
  const s = sq(c);
  const cw = by(c, 60, 52, 40) * u, ch = cw * 0.82, cx = s ? W - cw - 6 * u : (W - cw) / 2, cy = H - ch - by(c, 9, 8, 6) * u;
  const cd = cauldron(cw, ch);
  an(c.ellipse(cx - cw * 0.1, cy - ch * 0.3, cw * 1.2, ch * 0.8, radial(alpha(brew, 0.35), alpha(brew, 0)), 'Brew glow'), E('fade', 300), LP('breathe', 2400));
  let bub = '';
  for (let i = 0; i < 9; i++) { const r = (0.8 + c.r() * 1.8) * u, x = cw * 0.15 + c.r() * cw * 0.7, y = -c.r() * ch * 0.7; bub += pp(ellPts(x, y + ch * 0.1, r, r, 0, 16)) + hole(ellPts(x, y + ch * 0.1, r * 0.7, r * 0.7, 0, 12)); }
  an(c.path(cx, cy - ch * 0.6, cw, ch * 0.8, bub, alpha(brew, 0.85), 'Bubbles'), E('rise', 900, 900), LP('hop', 1600));
  an(c.path(cx, cy, cw, ch, cd.brew, brew, 'Brew'), E('rise', 600));
  an([c.path(cx, cy, cw, ch, cd.legs, '#0b0f14', 'Cauldron legs'), c.path(cx, cy, cw, ch, cd.pot, '#161b22', 'Cauldron'), c.path(cx, cy, cw, ch, cd.rim, '#2a323d', 'Cauldron rim')], E('rise', 200, 900));
  an(c.path(cx + cw * 0.18, cy + ch * 0.35, cw * 0.14, ch * 0.3, pp(ellPts(cw * 0.07, ch * 0.15, cw * 0.05, ch * 0.13, -0.3, 20)), alpha('#ffffff', 0.12), 'Cauldron shine'), E('fade', 900));
  const fl: [number, number, string][] = s ? [[0.42, 0.72, '#ff6bd6'], [0.86, 0.12, '#ffd23f']] : [[0.08, 0.7, '#ff6bd6'], [0.76, 0.72, '#ffd23f']];
  fl.forEach(([fx, fy, col], i) => {
    const w = by(c, 16, 14, 12) * u, h = w * 1.5, f = flask(w, h);
    an([c.path(W * fx, H * fy, w, h, f.glass, alpha('#ffffff', 0.25), `Flask ${i + 1}`), c.path(W * fx, H * fy, w, h, f.liquid, col, `Potion ${i + 1}`), c.path(W * fx, H * fy, w, h, f.cork, '#b07a4a', `Cork ${i + 1}`)], E('pop', 1100 + i * 200), LP('wobble', 2600 + i * 400));
  });
  an(c.path(0, 0, W, H * 0.5, sparkles(W, H * 0.5, c.r, 10, 0.8 * u, 2 * u), alpha(brew, 0.5), 'Sparkles'), E('fade', 200), LP('neon', 2800));
  const acc = brew;
  if (s) tb(c, k, { x: 7 * u, w: W * 0.5, y0: 7 * u, y1: H * 0.7, ...LIGHT, acc, head: gf(k, 'hf', G.shrik), hs: 9, h2: gf(k, 'sf', G.marker), h2s: 6, align: 'left', anchor: 'middle', t0: 1200, cta: !!k.cta, ctaBg: acc, ctaFg: '#0b1f1f' });
  else tb(c, k, { x: 8 * u, w: W - 16 * u, y0: 9 * u, y1: cy - ch * 0.62, ...LIGHT, acc, head: gf(k, 'hf', G.shrik), hs: 11, h2: gf(k, 'sf', G.marker), h2s: 6.4, t0: 1200, cta: !!k.cta, ctaBg: acc, ctaFg: '#0b1f1f' });
  fin(c, k, 7500);
}

/** Giant stacked type with a friendly ghost peeking up from the bottom edge; event details on a ticket strip. */
export function l5HwPeek(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = lc(k, 'bg', pal.dark ? pal.bg : '#ff7a1a');
  c.bg(bg);
  const ink = on(lc(k, 'ink', '#1a1022'), bg), acc = on(lc(k, 'acc2', '#ffffff'), bg, 3);
  const words = parts(lab(k, 'stack', 'Boo|Bash'));
  const HF = gf(k, 'hf', G.bang);
  let y = by(c, 8, 7, 6) * u;
  words.forEach((wd, i) => {
    const t = T(c, wd, 6 * u, y, W - 12 * u, by(c, 34, 30, 21) * u, i % 2 ? acc : ink, { name: `Big word ${i + 1}`, face: HF, align: 'center', lines: 1 });
    an(t, E(i % 2 ? 'stomp' : 'drop', 100 + i * 300, 600));
    y += t.h * 0.92;
  });
  const gw = by(c, 56, 48, 30) * u, gh = gw * 1.1, gx = (W - gw) / 2, gy = H - gh * 0.62;
  const g = ghost(gw, gh);
  an([c.path(gx, gy, gw, gh, g.body, '#ffffff', 'Ghost', { shadow: { c: alpha('#000000', 0.18), x: 0, y: -0.6 * u, blur: 2 * u } }), c.path(gx, gy, gw, gh, g.face, '#1a1022', 'Ghost face')], E('rise', 600, 1000), LP('hop', 2600));
  an(c.path(gx + gw * 0.18, gy + gh * 0.44, gw * 0.64, gh * 0.08, disc(gw * 0.06, gh * 0.04, gw * 0.05) + disc(gw * 0.58, gh * 0.04, gw * 0.05), alpha('#ff8fb1', 0.6), 'Ghost cheeks'), E('fade', 1000));
  const card = lc(k, 'card', '#1a1022');
  const ty = y + 2 * u, th = gy - ty - 3 * u;
  const tk = an(c.rect(10 * u, ty, W - 20 * u, th, card, 'Ticket', { radius: 2 * u }), E('rise', 700));
  const nt = an(c.path(10 * u, ty + th / 2 - 2 * u, W - 20 * u, 4 * u, disc(0, 2 * u, 2 * u) + disc(W - 20 * u, 2 * u, 2 * u), bg, 'Ticket notches'), E('rise', 700));
  const cI = on('#ffffff', card), cA = on(lc(k, 'acc', '#ffb347'), card, 3);
  const res = tb(c, { kicker: k.kicker, head: k.head, sub: k.sub, date: k.date, time: k.time, place: k.place, note: k.note }, { x: 15 * u, w: W - 30 * u, y0: ty + 3 * u, y1: ty + th - 3 * u, ink: cI, muted: on('#d9cde6', card), acc: cA, head: G.fred(), hs: 7, t0: 1100, scale: 1 });
  const t0 = Math.max(ty, res.top - 5 * u), t1 = Math.min(ty + th, res.bottom + 5 * u);
  tk.y = t0; tk.h = t1 - t0; nt.y = (t0 + t1) / 2 - 2 * u;
  fin(c, k, 7000);
}

/** Sticker sheet: round die-cut stickers (pumpkin, bat, candy, ghost, moon, star) around a label. */
export function l5HwSticker(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = lc(k, 'bg', pal.dark ? pal.bg : '#efe6ff');
  c.bg(bg);
  an(c.path(0, 0, W, H, dots(W, H, 16, Math.round(16 * H / W), 0.25 * u), alpha(pal.dark ? '#ffffff' : '#5b2a86', 0.12), 'Dot grid'), E('fade', 0));
  const s = sq(c);
  const R = by(c, 13, 12, 10.5) * u;
  const ring: [number, number][] = s
    ? [[0.15, 0.15], [0.5, 0.11], [0.85, 0.15], [0.12, 0.85], [0.5, 0.89], [0.88, 0.85]]
    : [[0.2, 0.1], [0.78, 0.09], [0.14, 0.3], [0.86, 0.3], [0.22, 0.9], [0.78, 0.89]];
  const art = ['pumpkin', 'bat', 'candy', 'ghost', 'moon', 'star'];
  const fills = [lc(k, 's1', '#ff8a3d'), lc(k, 's2', '#2b1840'), lc(k, 's3', '#ff5fa2'), lc(k, 's4', '#7fd8ff'), lc(k, 's5', '#ffd23f'), lc(k, 's6', '#8bdc6a')];
  ring.forEach(([fx, fy], i) => {
    const x = W * fx, y = H * fy, kind = art[i % art.length]!;
    const objs = [c.circle(x, y, R, '#ffffff', `Sticker ${i + 1}`, { shadow: { c: alpha('#2b1840', 0.18), x: 0, y: 0.5 * u, blur: 1.2 * u } }), c.circle(x, y, R * 0.84, fills[i]!, `Sticker fill ${i + 1}`)];
    const a = R * 1.1, ax = x - a / 2, ay = y - a / 2;
    if (kind === 'pumpkin') { const p = pumpkin(a, a * 0.9); objs.push(c.path(ax, ay, a, a * 0.9, p.body, '#ffffff', 'Pumpkin art'), c.path(ax, ay, a, a * 0.9, jackFace(a, a * 0.9), fills[i]!, 'Pumpkin smile')); }
    else if (kind === 'bat') objs.push(c.path(ax, ay + a * 0.2, a, a * 0.6, bat(a, a * 0.6), '#ffffff', 'Bat art'));
    else if (kind === 'candy') { const cd = candy(a, a * 0.5); objs.push(c.path(ax, ay + a * 0.25, a, a * 0.5, cd.ends + cd.body, '#ffffff', 'Candy art')); }
    else if (kind === 'ghost') { const g = ghost(a * 0.8, a * 0.9); objs.push(c.path(ax + a * 0.1, ay, a * 0.8, a * 0.9, g.body, '#ffffff', 'Ghost art'), c.path(ax + a * 0.1, ay, a * 0.8, a * 0.9, g.face, fills[i]!, 'Ghost eyes')); }
    else if (kind === 'moon') objs.push(c.path(ax, ay, a, a, pp(ellPts(a / 2, a / 2, a * 0.42, a * 0.42, 0, 36)) + hole(ellPts(a * 0.66, a * 0.4, a * 0.34, a * 0.34, 0, 30)), '#ffffff', 'Moon art'));
    else objs.push(c.path(ax, ay, a, a, star(a, 5, 0.45), '#ffffff', 'Star art'));
    an(objs, E('pop', 200 + i * 160, 600), i % 2 ? LP('wobble', 2400 + i * 200) : undefined);
  });
  const cardC = pal.dark ? pal.surface : '#ffffff';
  const cy0 = s ? H * 0.26 : H * 0.42, cy1 = s ? H * 0.74 : H * 0.78;
  an(c.rect(10 * u, cy0, W - 20 * u, cy1 - cy0, cardC, 'Label card', { radius: 4 * u, stroke: { c: alpha('#2b1840', 0.15), w: 0.3 * u } }), E('rise', 300, 800));
  const { ink, muted, acc } = inks(c, cardC);
  tb(c, k, { x: 15 * u, w: W - 30 * u, y0: cy0 + 4 * u, y1: cy1 - 4 * u, ink, muted, acc: on(lc(k, 'acc', '#7a2fc2'), cardC, 3), head: gf(k, 'hf', G.fred), hs: 7, h2: gf(k, 'sf', G.caveat), h2s: 6, t0: 1300, cta: !!k.cta, scale: 1 });
  void acc;
  fin(c, k, 7000);
}

/* ============================== THANKSGIVING ============================== */

/** Top-down place setting: checked tablecloth, plate with the greeting, fork & knife, scattered leaves. */
export function l5TgPlate(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const cloth = lc(k, 'cloth', pal.dark ? pal.bg : '#f3e6d3');
  c.bg(cloth);
  const stripe = lc(k, 'stripe', pal.dark ? alpha('#ffffff', 0.06) : alpha('#b5562a', 0.12));
  let gx = '', gy = '';
  const st = 9 * u;
  for (let x = 0; x < W; x += st * 2) gx += pp(rectP(x, 0, st, H));
  for (let y = 0; y < H; y += st * 2) gy += pp(rectP(0, y, W, st));
  an([c.path(0, 0, W, H, gx, stripe, 'Cloth stripes'), c.path(0, 0, W, H, gy, stripe, 'Cloth bands')], E('fade', 0, 600));
  const R = by(c, 40, 38, 33) * u, cx = W / 2, cy = by(c, H * 0.42, H * 0.46, H / 2);
  const leafCols = ['#c2410c', '#d97706', '#a16207', '#9a3412', '#65a30d'];
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2 + 0.3, d = R * (1.28 + c.r() * 0.18), s0 = (7 + c.r() * 5) * u;
    const x = cx + Math.cos(a) * d - s0 / 2, y = cy + Math.sin(a) * d * by(c, 1.5, 1.2, 1) - s0 / 2;
    if (x < -s0 * 0.3 || x > W - s0 * 0.7 || y < -s0 * 0.3 || y > H - s0 * 0.7 || (!sq(c) && y > cy + R * 1.15)) continue;
    an(c.path(x, y, s0, s0, i % 3 === 2 ? oak(s0 * 0.7, s0) : maple(s0, s0), leafCols[i % leafCols.length]!, `Leaf ${i + 1}`, { rot: Math.round(c.r() * 360) }), E('drop', 100 + i * 90, 800));
  }
  const plateC = '#ffffff';
  an(c.circle(cx, cy, R, plateC, 'Plate', { shadow: { c: alpha('#5b3a1f', 0.25), x: 0, y: 0.8 * u, blur: 2.4 * u } }), E('pop', 200, 800));
  an(c.circle(cx, cy, R * 0.8, { t: 'none' }, 'Plate rim', { stroke: { c: alpha(lc(k, 'rim', '#b5562a'), 0.5), w: 0.35 * u } }), E('fade', 500));
  const [fork, knife] = cutlery(R * 0.42, R * 1.6);
  an(c.path(cx - R - R * 0.38, cy - R * 0.8, R * 0.42, R * 1.6, fork, '#9aa1a8', 'Fork'), E('pan', 500));
  an(c.path(cx + R - R * 0.04, cy - R * 0.8, R * 0.42, R * 1.6, knife, '#9aa1a8', 'Knife'), E('pan-right', 500));
  const ink = '#3b2314', acc = on(lc(k, 'acc', '#b5562a'), plateC, 3);
  tb(c, { kicker: k.kicker, head: k.head, head2: k.head2, sub: k.sub }, { x: cx - R * 0.66, w: R * 1.32, y0: cy - R * 0.62, y1: cy + R * 0.62, ink, muted: '#6b4a32', acc, head: gf(k, 'hf', G.dms), hs: 6.4, h2: gf(k, 'sf', G.vibes), h2s: 5.6, t0: 1000, scale: 1 });
  if (H - (cy + R * 1.1) > 14 * u) {
    const { ink: i2, muted: m2, acc: a2 } = inks(c, cloth);
    tb(c, { date: k.date, time: k.time, place: k.place, note: k.note }, { x: 9 * u, w: W - 18 * u, y0: cy + R + 9 * u, y1: H - 6 * u, ink: i2, muted: m2, acc: a2, head: G.lora(), hs: 4, t0: 1500 });
  }
  fin(c, k, 7500);
}

/** "Grateful for…" list on a lined kraft note, pinned by a leaf; handwritten items appear one by one. */
export function l5TgGrateful(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = lc(k, 'bg', pal.dark ? pal.bg : '#7c2d12');
  c.bg(grad(160, bg, dk(bg, 0.2)));
  an(c.path(0, 0, W, H, dots(W, H, 12, Math.round(12 * H / W), 0.3 * u), alpha('#ffffff', 0.08), 'Dots'), E('fade', 0));
  const s = sq(c);
  const nx = by(c, 9, 10, 10) * u, ny = by(c, 9, 9, 8) * u, nw = W - 2 * nx, nh = H - ny - by(c, 9, 9, 8) * u;
  const paper = lc(k, 'paper', '#fbf3e4');
  an(c.rect(nx, ny, nw, nh, paper, 'Note paper', { rot: s ? -1.2 : -0.8, shadow: { c: alpha('#000000', 0.3), x: 0, y: 1 * u, blur: 3 * u } }), E('rise', 100, 800));
  const lineGap = by(c, 10.5, 8, 6.8) * u;
  const ink = '#2a1a10', acc = on(lc(k, 'acc', '#b45309'), paper, 3);
  const head = T(c, k.head ?? 'Grateful for', nx + 15 * u, ny + 7 * u, nw - 28 * u, by(c, 12, 10, 9) * u, acc, { name: 'Headline', face: gf(k, 'hf', G.caveat), lines: 2 });
  an(head, E('wipe', 400, 900));
  const l0 = head.y + head.h + lineGap * 0.9;
  let lines = '';
  for (let y = l0; y < ny + nh - 4 * u; y += lineGap) lines += pp(rectP(nx + 4 * u, y, nw - 8 * u, 0.18 * u));
  an(c.path(0, 0, W, H, lines, alpha('#7c9cc4', 0.45), 'Ruled lines'), E('fade', 300));
  an(c.rect(nx + 12 * u, ny, 0.25 * u, nh, alpha('#e05a5a', 0.5), 'Margin line'), E('fade', 300));
  const lf = 13 * u;
  an(c.path(nx + nw - lf * 0.9, ny - lf * 0.35, lf, lf, maple(lf, lf), lc(k, 'leaf', '#d97706'), 'Pin leaf', { rot: 20 }), E('drop', 500), LP('wobble', 2800));
  c.front(head);
  const items = k.items ?? parts(lab(k, 'list', 'Family|Friends|Good food'));
  let y = l0 - lineGap;
  const fs = by(c, 7.4, 6, 5.2) * u, bs = fs * 0.55;
  items.forEach((it, i) => {
    if (y + lineGap > ny + nh - 18 * u) return;
    const bl = c.path(nx + 13.5 * u, y, bs, bs, maple(bs, bs), ['#c2410c', '#d97706', '#65a30d'][i % 3]!, `Bullet ${i + 1}`);
    const t = T(c, it, nx + 15 * u + bs, y, nw - 21 * u - bs, fs, ink, { name: `Item ${i + 1}`, face: G.caveat(), lines: 1 });
    t.y = y + lineGap - t.h * 0.86;
    bl.y = t.y + t.h / 2 - bs / 2;
    an([bl, t], E('pan-right', 800 + i * 260, 600));
    y += lineGap;
  });
  const foot = [k.sub, k.note].filter(Boolean).join(' — ');
  if (foot) { const t = T(c, foot, nx + 15 * u, ny + nh - 13 * u, nw - 22 * u, 3.8 * u, '#5b4636', { name: 'Signature', face: G.loraI(), lines: 2 }); an(t, E('fade', 2200)); }
  fin(c, k, 8000);
}

/** Harvest landscape: low sun, striped crop fields, wheat in the foreground, little barn; greeting in the sky. */
export function l5TgFields(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const sky = lc(k, 'sky', '#fde1b4');
  c.bg(grad(180, lt(sky, 0.2), sky));
  const s = sq(c);
  const hz = by(c, H * 0.55, H * 0.52, H * 0.56);
  an(c.circle(W * 0.7, hz - 2 * u, by(c, 20, 18, 15) * u, lc(k, 'sun', '#f59e0b'), 'Sun'), E('rise', 100, 1000), LP('breathe', 3600));
  const layers: [string, number, number][] = [[lc(k, 'f1', '#d4a24c'), 0, 0.0], [lc(k, 'f2', '#b7791f'), 0.18, 1.5], [lc(k, 'f3', '#8a5a1a'), 0.38, 3], [lc(k, 'f4', '#5f3d14'), 0.6, 4.5]];
  layers.forEach(([col, off, ph], i) => {
    const y0 = hz + (H - hz) * off - 3 * u, h = H - y0;
    an(c.path(0, y0, W, h, hillsD(W, h, ph, 0.08), col, `Field ${i + 1}`), E('rise', 150 + i * 150, 800));
    let rows = '';
    for (let j = 1; j < 6; j++) rows += thick(qpts([0, h * 0.12 + j * h * 0.06 * (1 + i * 0.3)], [W, h * 0.1 + j * h * 0.05 * (1 + i * 0.3)], [W * (0.3 + i * 0.15), h * 0.06 + j * h * 0.07]), (0.3 + i * 0.12) * u, false);
    if (i < 3) an(c.path(0, y0, W, h, rows, alpha(dk(col, 0.25), 0.6), `Crop rows ${i + 1}`), E('fade', 400 + i * 150));
  });
  const bw = by(c, 18, 16, 13) * u, bx = W * 0.14, byy = hz + (H - hz) * 0.12 - bw * 0.9;
  an([c.path(bx, byy, bw, bw, pp([[0, bw * 0.4], [bw * 0.5, 0], [bw, bw * 0.4], [bw, bw], [0, bw]]), lc(k, 'barn', '#a3321f'), 'Barn'), c.path(bx, byy, bw, bw, pp(rectP(bw * 0.36, bw * 0.55, bw * 0.28, bw * 0.45)) + pp([[bw * 0.38, bw * 0.3], [bw * 0.5, bw * 0.18], [bw * 0.62, bw * 0.3], [bw * 0.62, bw * 0.42], [bw * 0.38, bw * 0.42]]), '#fbe8c8', 'Barn trim')], E('pop', 900));
  for (let i = 0; i < 5; i++) {
    const ww = by(c, 9, 8, 7) * u, wh = ww * 4.4, x = (s ? W * 0.62 : W * 0.04) + i * ww * 0.8, y = H - wh * (0.8 + (i % 2) * 0.1);
    an(c.path(x, y, ww, wh, wheat(ww, wh), lc(k, 'wheat', '#f2c46d'), `Wheat ${i + 1}`, { rot: (i - 2) * 4 }), E('rise', 700 + i * 120), LP('wobble', 3000 + i * 300));
  }
  const ink = on('#3b2314', [sky, lt(sky, 0.2)]), muted = on('#6b4a32', [sky, lt(sky, 0.2)]), acc = on(lc(k, 'acc', '#b45309'), sky, 3);
  tb(c, k, { x: 8 * u, w: s ? W * 0.6 : W - 16 * u, y0: 7 * u, y1: hz - by(c, 22, 20, 4) * u, ink, muted, acc, head: gf(k, 'hf', G.voll), hs: by(c, 9, 8, 8), h2: gf(k, 'sf', G.sacr), h2s: 7, align: s ? 'left' : 'center', anchor: 'top', t0: 1000 });
  fin(c, k, 7500);
}

/** Dinner menu / invitation: leafy garland arch at the top, courses with dotted leaders, date and RSVP. */
export function l5TgMenu(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = lc(k, 'bg', pal.dark ? pal.bg : '#fbf6ee');
  c.bg(bg);
  const { ink, muted } = inks(c, bg), acc = on(lc(k, 'acc', pal.accent), bg, 3);
  const m = 5 * u;
  an(c.rect(m, m, W - 2 * m, H - 2 * m, { t: 'none' }, 'Border', { stroke: { c: alpha(acc, 0.5), w: 0.3 * u }, radius: 2 * u }), E('fade', 0));
  const gw = W * 0.9, gh = by(c, 34, 30, 26) * u, gx = (W - gw) / 2, gy = 2 * u;
  const L = branch([0, gh * 0.75], [gw * 0.5, gh * 0.25], gh * 0.15, 8, gh * 0.32, gh * 0.12, 0.35 * u);
  const R = branch([gw, gh * 0.75], [gw * 0.5, gh * 0.25], -gh * 0.15, 8, gh * 0.32, gh * 0.12, 0.35 * u);
  const leafC = [lc(k, 'l1', '#b45309'), lc(k, 'l2', '#65a30d'), lc(k, 'l3', '#c2410c')];
  an([c.path(gx, gy, gw, gh, L.stem + R.stem, '#7a4a2a', 'Garland stems'), c.path(gx, gy, gw, gh, L.leaves, leafC[0]!, 'Garland leaves left'), c.path(gx, gy, gw, gh, R.leaves, leafC[1]!, 'Garland leaves right')], E('wipe', 100, 1000));
  const ac = acorn(6 * u, 7 * u);
  an([c.path(W / 2 - 3 * u, gy + gh * 0.12, 6 * u, 7 * u, ac[1], '#c08a4a', 'Acorn'), c.path(W / 2 - 3 * u, gy + gh * 0.12, 6 * u, 7 * u, ac[0], '#7a4a2a', 'Acorn cap')], E('pop', 800));
  const top = tb(c, { kicker: k.kicker, head: k.head, head2: k.head2 }, { x: 10 * u, w: W - 20 * u, y0: gy + gh + 1 * u, y1: by(c, H * 0.4, H * 0.42, H * 0.46), ink, muted, acc, head: gf(k, 'hf', G.dms), hs: 7.4, h2: gf(k, 'sf', G.vibes), h2s: 6, anchor: 'top', t0: 700, scale: 1 });
  const items = (k.items ?? []).map((s0) => s0.split('|'));
  const foot = tb(c, { date: k.date, time: k.time, place: k.place, note: k.note }, { x: 10 * u, w: W - 20 * u, y0: H * 0.7, y1: H - 8 * u, ink, muted, acc, head: G.lora(), hs: 4, anchor: 'bottom', t0: 1900, scale: 0.95 });
  const yTop = top.bottom + by(c, 6, 4, 3) * u, yBot = (k.date || k.place || k.note ? foot.top : H - 8 * u) - by(c, 6, 4, 3) * u;
  let y = yTop;
  const fs = by(c, 5.4, 4.6, 3.6) * u, x0 = 14 * u, x1 = W - 14 * u, gap = by(c, 6, 4, 2.4) * u;
  const before = new Set(c.objs);
  items.forEach(([course, dish], i) => {
    const a = T(c, course ?? '', x0, y, (x1 - x0) * 0.42, fs, acc, { name: `Course ${i + 1}`, role: 'label', lines: 1 });
    const b = T(c, dish ?? '', x0 + (x1 - x0) * 0.44, y, (x1 - x0) * 0.56, fs * 1.05, ink, { name: `Dish ${i + 1}`, face: G.loraI(), align: 'right', lines: 2 });
    a.y = y + (b.h - a.h) / 2;
    const ld = c.path(x0, y + b.h - 0.6 * u, x1 - x0, 0.6 * u, dotsRow(x1 - x0, 0.6 * u, 0.12 * u, 1.2 * u), alpha(muted, 0.5), `Leader ${i + 1}`);
    an([a, b, ld], E('fade', 1100 + i * 220, 600));
    y += b.h + gap;
  });
  const used = y - gap - yTop, dy = Math.max(0, (yBot - yTop - used) / 2);
  for (const o of c.objs) if (!before.has(o)) o.y += dy;
  fin(c, k, 8000);
}
const appleD = (a: number) => disc(a * 0.36, a * 0.58, a * 0.3) + disc(a * 0.64, a * 0.58, a * 0.3) + pp(ellPts(a / 2, a * 0.72, a * 0.36, a * 0.24, 0, 24)) + pp(rectP(a * 0.47, a * 0.08, a * 0.06, a * 0.26)) + pp(leafPts(a * 0.53, a * 0.2, -0.5, a * 0.28, a * 0.13));
const dotsRow = (w: number, h: number, r: number, gap: number) => { let d = ''; for (let x = r; x < w; x += gap) d += disc(x, h / 2, r, 8); return d; };

/** Swiss grid of autumn tiles (leaf, acorn, pumpkin, wheat, pie, maple) with one big text tile. */
export function l5TgMosaic(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = lc(k, 'bg', pal.dark ? pal.bg : '#fff8ef');
  c.bg(bg);
  const s = sq(c);
  const cols = 3, rows = s ? 3 : 5, g = 1.4 * u, m = 5 * u;
  const cw = (W - 2 * m - (cols - 1) * g) / cols, chh = (H - 2 * m - (rows - 1) * g) / rows;
  const tileC = [lc(k, 't1', '#c2410c'), lc(k, 't2', '#f59e0b'), lc(k, 't3', '#65a30d'), lc(k, 't4', '#7c2d12'), lc(k, 't5', '#fde68a'), lc(k, 't6', '#a16207')];
  const textCell = s ? { c0: 0, r0: 0, cs: 2, rs: 2 } : { c0: 0, r0: 1, cs: 3, rs: 2 };
  let n = 0;
  for (let r = 0; r < rows; r++) for (let cc = 0; cc < cols; cc++) {
    if (cc >= textCell.c0 && cc < textCell.c0 + textCell.cs && r >= textCell.r0 && r < textCell.r0 + textCell.rs) continue;
    const x = m + cc * (cw + g), y = m + r * (chh + g), col = tileC[n % tileC.length]!;
    const ic = on('#ffffff', col, 1.4) === '#ffffff' ? alpha('#ffffff', 0.92) : alpha('#3b2314', 0.85);
    const kind = n % 6, a = Math.min(cw, chh) * 0.62, ax = x + (cw - a) / 2, ay = y + (chh - a) / 2;
    const objs = [c.rect(x, y, cw, chh, col, `Tile ${n + 1}`, { radius: 1.6 * u })];
    if (kind === 0) objs.push(c.path(ax, ay, a, a, maple(a, a), ic, 'Maple leaf'));
    else if (kind === 1) { const ac = acorn(a * 0.7, a); objs.push(c.path(ax + a * 0.15, ay, a * 0.7, a, ac[0] + ac[1], ic, 'Acorn')); }
    else if (kind === 2) { const p = pumpkin(a, a * 0.9); objs.push(c.path(ax, ay, a, a * 0.9, p.body + p.stem, ic, 'Pumpkin')); }
    else if (kind === 3) objs.push(c.path(ax + a * 0.2, ay, a * 0.6, a, wheat(a * 0.6, a), ic, 'Wheat'));
    else if (kind === 4) objs.push(c.path(ax, ay, a, a, appleD(a), ic, 'Apple'));
    else objs.push(c.path(ax + a * 0.15, ay, a * 0.7, a, oak(a * 0.7, a), ic, 'Oak leaf'));
    an(objs, E('pop', 100 + n * 90, 500));
    n++;
  }
  const tx = m + textCell.c0 * (cw + g), ty = m + textCell.r0 * (chh + g), tw = textCell.cs * cw + (textCell.cs - 1) * g, th = textCell.rs * chh + (textCell.rs - 1) * g;
  const card = lc(k, 'card', pal.dark ? pal.surface : '#fffaf2');
  an(c.rect(tx, ty, tw, th, card, 'Text tile', { radius: 1.6 * u, stroke: { c: alpha('#7c2d12', 0.2), w: 0.3 * u } }), E('fade', 0));
  const { ink, muted } = inks(c, card);
  tb(c, k, { x: tx + 5 * u, w: tw - 10 * u, y0: ty + 4 * u, y1: ty + th - 4 * u, ink, muted, acc: on(lc(k, 'acc', '#c2410c'), card, 3), head: gf(k, 'hf', G.urban), hs: by(c, 8, 7.4, 6.6), h2: gf(k, 'sf', G.vollI), h2s: 5, align: 'left', anchor: 'bottom', t0: 900, scale: 1 });
  fin(c, k, 7500);
}

void [mix, rr, mv, sparkAt, starPts, leafPts, dotField, SF, rrect];
