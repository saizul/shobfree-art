/**
 * W5-R t-shirt prints (12x16 in, transparent background, centred print area). Six compositions: crate stamp,
 * circle scene (sunset + mountains / waves / cactus), checklist, mock-official seal, racing checker band,
 * wavy echo word. Inks stay readable on a light shirt (QA renders transparent pages on white).
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  T, col, G, hface, mix, alpha, on, pp, hole, ellPts, lab, parts, fin, sunStripes, peaksD, waveRows, cactusD, checker, checkD, starPts, vc, read,
  waveLine, thick, centerY,
} from './w5r-kit.ts';

const clear = (c: Ctx) => { c.page.bg = { t: 'none' }; };
/** Centre the whole print vertically on the shirt, then finish. */
const done = (c: Ctx, k: Copy) => { centerY(c, new Set(), c.H * 0.06, c.H * 0.94); fin(c, k, 6000); };
/** Ink colours that read on a white / light shirt. */
function inks(c: Ctx) {
  const p = c.pal;
  const ink = p.dark ? (contrastW(p.bg) ? p.bg : '#161616') : p.ink;
  const acc = read(p.accent, '#ffffff', 3.2);
  const acc2 = read(p.accent2, '#ffffff', 2.2);
  return { ink, acc, acc2 };
}
const contrastW = (c: string) => { const n = parseInt(c.slice(1, 7), 16); const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255; return 0.299 * r + 0.587 * g + 0.114 * b < 110; };
/** Print area (centred, 80 % width). */
const area = (c: Ctx) => ({ x: c.W * 0.1, y: c.H * 0.12, w: c.W * 0.8, h: c.H * 0.72 });

/* 1 */
/** Crate stamp: double-ruled box, small caps top line, big slab word, rule, est. line; star corners. */
export function r5TeeStamp(c: Ctx, k: Copy) {
  clear(c);
  const { u } = c;
  const { ink, acc } = inks(c);
  const A = area(c);
  const bh = A.w * 0.78, by = A.y + (A.h - bh) / 2;
  const t = 1.2 * u;
  c.rect(A.x, by, A.w, bh, { t: 'none' }, 'Stamp border', { stroke: { c: ink, w: t } });
  c.rect(A.x + 2.4 * u, by + 2.4 * u, A.w - 4.8 * u, bh - 4.8 * u, { t: 'none' }, 'Stamp inner border', { stroke: { c: ink, w: t * 0.4 } });
  for (const [sx, sy] of [[A.x + 6 * u, by + 6 * u], [A.x + A.w - 10 * u, by + 6 * u], [A.x + 6 * u, by + bh - 10 * u], [A.x + A.w - 10 * u, by + bh - 10 * u]] as [number, number][])
    c.path(sx, sy, 4 * u, 4 * u, pp(starPts(2 * u, 2 * u, 2 * u)), acc, 'Corner star');
  col(c, A.x + 12 * u, A.w - 24 * u, by + 8 * u, by + bh - 8 * u, [
    { s: k.kicker, size: 3.4 * u, color: ink, role: 'label', name: 'Top line', lines: 1, align: 'center', ls: 0.3 },
    (kk: number) => [c.rect(A.x + A.w * 0.3, 0, A.w * 0.4, t * 0.6 * kk + 2, ink, 'Top rule')],
    { s: k.head, size: 20 * u, color: acc, face: hface(c, k, G.slab()), name: 'Main word', lines: 2, gap: 1.6, align: 'center' },
    (kk: number) => [c.rect(A.x + A.w * 0.3, 0, A.w * 0.4, t * 0.6 * kk + 2, ink, 'Bottom rule')],
    { s: k.sub, size: 3.4 * u, color: ink, role: 'label', name: 'Bottom line', lines: 2, gap: 1.6, align: 'center', ls: 0.24 },
  ], { anchor: 'middle', align: 'center', gap: 1.6 });
  if (k.date) {
    const e = T(c, k.date, A.x, by + bh + 3 * u, A.w, 3 * u, ink, { name: 'Est line', role: 'label', align: 'center', lines: 1, ls: 0.4 });
    void e;
  }
  done(c, k);
}

/* 2 */
/** Circle scene: striped sunset over mountains / waves / cactus inside a disc, script word + caps line below. */
export function r5TeeScene(c: Ctx, k: Copy) {
  clear(c);
  const { u, pal } = c;
  const { ink, acc, acc2 } = inks(c);
  const A = area(c);
  const D = A.w * 0.8, cx = A.x + A.w / 2, top = A.y;
  const x0 = cx - D / 2;
  const scene = lab(k, 'scene', 'mountains');
  const sky = mix(pal.accent2, '#ffffff', 0.55);
  // disc pieces: sky disc, sun stripes, ground silhouette (masked by drawing within the disc shape)
  c.circle(cx, top + D / 2, D / 2, sky, 'Scene sky');
  const sw = D * 0.6, sh = D * 0.34;
  c.path(cx - sw / 2, top + D * 0.16, sw, sh, sunStripes(sw, sh, 4), acc, 'Sun stripes');
  const gy = top + D * 0.5;
  // ground clipped to the lower half of the disc
  const lower = (d: string, h: number) => d + '';
  void lower;
  const half = pp([...ellPts(D / 2, 0, D / 2, D / 2, 0, 48, 0, Math.PI)]);
  if (scene === 'waves') {
    c.path(x0, gy, D, D / 2, half, mix(pal.accent, pal.ink, 0.25), 'Sea');
    c.path(x0 + D * 0.12, gy + D * 0.06, D * 0.76, D * 0.28, waveRows(D * 0.76, D * 0.28, 4, 1.2 * u, 3), alpha('#ffffff', 0.75), 'Wave lines');
  } else if (scene === 'cactus') {
    c.path(x0, gy, D, D / 2, half, mix(pal.accent2, pal.ink, 0.45), 'Desert');
    c.path(cx - D * 0.12, gy - D * 0.3, D * 0.24, D * 0.42, cactusD(D * 0.24, D * 0.42), mix('#2f6b3a', pal.ink, 0.2), 'Cactus');
  } else {
    c.path(x0 + D * 0.03, gy - D * 0.22, D * 0.94, D * 0.26, peaksD(D * 0.94, D * 0.26), mix(pal.accent, pal.ink, 0.45), 'Far peaks');
    c.path(x0, gy, D, D / 2, half, mix(pal.accent, pal.ink, 0.6), 'Hills');
  }
  c.circle(cx, top + D / 2, D / 2, { t: 'none' }, 'Scene ring', { stroke: { c: ink, w: 1.2 * u } });
  col(c, A.x, A.w, top + D + 4 * u, A.y + A.h, [
    { s: k.head, size: 17 * u, color: ink, face: hface(c, k, G.script()), name: 'Script word', lines: 2, align: 'center' },
    { s: k.sub, size: 3.6 * u, color: acc, role: 'label', name: 'Caps line', lines: 2, gap: 1.6, align: 'center', ls: 0.3 },
  ], { anchor: 'top', align: 'center' });
  void acc2;
  done(c, k);
}

/* 3 */
/** Checklist: title, hand-drawn checkboxes with ticks, the last item struck through. */
export function r5TeeList(c: Ctx, k: Copy) {
  clear(c);
  const { u } = c;
  const { ink, acc } = inks(c);
  const A = area(c);
  const items = parts(lab(k, 'items', 'Coffee|Dogs|Naps|People'));
  const strike = lab(k, 'strike', 'last');
  col(c, A.x + A.w * 0.08, A.w * 0.84, A.y + A.h * 0.08, A.y + A.h * 0.94, [
    { s: k.head, size: 9 * u, color: ink, face: hface(c, k, G.black()), name: 'Title', lines: 2 },
    ...items.slice(0, 5).map((it, i) => (kk: number) => {
      const s = 8 * u * kk;
      const box = c.rect(A.x + A.w * 0.08, 0, s, s, { t: 'none' }, `Box ${i + 1}`, { radius: s * 0.12, stroke: { c: ink, w: 0.8 * u } });
      const t = T(c, it, A.x + A.w * 0.08 + s * 1.5, 0, A.w * 0.84 - s * 1.5, s * 1.05, ink, { name: `Item ${i + 1}`, face: G.marker(), lines: 1 });
      box.y = t.y + (t.h - s) / 2;
      const out: Obj[] = [box, t];
      const isLast = i === items.length - 1;
      if (isLast && strike === 'last') {
        c.hug(t);
        t.opacity = 0.45;
        out.push(c.path(t.x - 1 * u, t.y + t.h * 0.42, t.w + 2 * u, 1.4 * u, waveLine(t.w + 2 * u, 1.4 * u, 2, 0.9 * u), acc, `Strike ${i + 1}`));
      } else out.push(c.path(box.x + s * 0.05, box.y - s * 0.25, s * 1.15, s * 1.15, checkD(s * 1.15), acc, `Tick ${i + 1}`));
      return out;
    }),
    { s: k.sub, size: 3.4 * u, color: ink, role: 'label', name: 'Footer line', lines: 2, gap: 3, ls: 0.24 },
  ], { anchor: 'middle', gap: 2.4 });
  done(c, k);
}

/* 4 */
/** Mock-official seal: double ring, curved text top and bottom, central icon, ribbon banner with the big word. */
export function r5TeeDept(c: Ctx, k: Copy) {
  clear(c);
  const { u, pal } = c;
  const { ink, acc } = inks(c);
  const A = area(c);
  const D = A.w * 0.86, cx = A.x + A.w / 2, cy = A.y + A.h * 0.42;
  const R = D / 2;
  c.path(cx - R, cy - R, D, D, pp(ellPts(R, R, R, R, 0, 96)) + hole(ellPts(R, R, R * 0.7, R * 0.7, 0, 96)), ink, 'Seal band');
  c.path(cx - R, cy - R, D, D, pp(ellPts(R, R, R - 1.2 * u, R - 1.2 * u, 0, 96)) + hole(ellPts(R, R, R - 1.6 * u, R - 1.6 * u, 0, 96)), '#ffffff', 'Seal band rule');
  const tt = T(c, (k.kicker ?? 'Department of').toUpperCase(), cx - R * 0.82, cy - R * 0.94, R * 1.64, 5 * u, '#ffffff', { name: 'Ring text top', role: 'label', align: 'center', lines: 1, ls: 0.2, extra: { curve: 60 } });
  void tt;
  const bt = T(c, (k.sub ?? 'Est. 2027').toUpperCase(), cx - R * 0.7, cy + R * 0.74, R * 1.4, 4 * u, '#ffffff', { name: 'Ring text bottom', role: 'label', align: 'center', lines: 1, ls: 0.2, extra: { curve: -45 } });
  void bt;
  for (const a of [Math.PI, 0]) c.path(cx + Math.cos(a) * R * 0.86 - 2 * u, cy - 2 * u, 4 * u, 4 * u, pp(starPts(2 * u, 2 * u, 2 * u)), '#ffffff', 'Side star');
  const ic = k.icon ?? 'lucide:coffee';
  c.icon(ic, cx - R * 0.32, cy - R * 0.5, R * 0.64, acc, 'Seal icon');
  // ribbon banner
  const bw = A.w, bh = 14 * u, by = cy + R * 0.12;
  const tail = 8 * u;
  c.path(A.x - tail * 0.4, by + 3 * u, tail * 1.6, bh, pp([[0, 0], [tail * 1.6, 0], [tail * 1.6, bh], [0, bh], [tail * 0.6, bh / 2]]), mix(acc, '#000000', 0.25), 'Ribbon tail left');
  c.path(A.x + A.w - tail * 1.2, by + 3 * u, tail * 1.6, bh, pp([[0, 0], [tail * 1.6, 0], [tail, bh / 2], [tail * 1.6, bh], [0, bh]]), mix(acc, '#000000', 0.25), 'Ribbon tail right');
  c.rect(A.x + tail * 0.6, by, bw - tail * 1.2, bh, acc, 'Ribbon');
  const word = T(c, k.head, A.x + tail, 0, bw - tail * 2, 9 * u, on('#ffffff', acc, 4.6) === '#ffffff' ? '#ffffff' : '#161616', { name: 'Ribbon word', face: hface(c, k, G.black()), align: 'center', lines: 1, maxH: bh * 0.8 });
  vc(word, by + bh / 2);
  if (k.note) T(c, k.note, A.x, cy + R + 5 * u, A.w, 3.6 * u, ink, { name: 'Tagline', role: 'label', align: 'center', lines: 2, ls: 0.24 });
  void pal;
  done(c, k);
}

/* 5 */
/** Racing checker: checker bands top and bottom, heavy italic word with speed lines, number roundel, subtitle. */
export function r5TeeChecker(c: Ctx, k: Copy) {
  clear(c);
  const { u } = c;
  const { ink, acc } = inks(c);
  const A = area(c);
  const ch = 7 * u;
  const y0 = A.y + A.h * 0.16;
  c.path(A.x, y0, A.w, ch, checker(A.w, ch, 18, 2), ink, 'Checker top');
  c.rect(A.x, y0, A.w, ch, { t: 'none' }, 'Checker top frame', { stroke: { c: ink, w: 0.4 * u } });
  const res = col(c, A.x, A.w, y0 + ch + 5 * u, A.y + A.h * 0.78, [
    { s: k.kicker, size: 3.6 * u, color: ink, role: 'label', name: 'Top line', lines: 1, align: 'center', ls: 0.3 },
    { s: k.head, size: 22 * u, color: acc, face: hface(c, k, G.black()), name: 'Main word', lines: 2, align: 'center', gap: 1, italic: true },
    { s: k.sub, size: 4 * u, color: ink, role: 'label', name: 'Subtitle', lines: 2, gap: 1.4, align: 'center', ls: 0.2 },
  ], { anchor: 'middle', align: 'center' });
  const mw = res.o['Main word'];
  if (mw) for (let i = 0; i < 3; i++) {
    const ly = mw.y + mw.h * (0.3 + i * 0.18), lw = A.w * (0.12 - i * 0.025);
    c.path(A.x - 2 * u, ly, lw, 1.2 * u, thick([[0, 0.6 * u], [lw, 0.6 * u]], 1.2 * u), ink, `Speed line ${i + 1}`);
  }
  const yb = Math.max(res.bottom + 5 * u, A.y + A.h * 0.8);
  c.path(A.x, yb, A.w, ch, checker(A.w, ch, 18, 2), ink, 'Checker bottom');
  c.rect(A.x, yb, A.w, ch, { t: 'none' }, 'Checker bottom frame', { stroke: { c: ink, w: 0.4 * u } });
  if (k.date) T(c, k.date, A.x, yb + ch + 3 * u, A.w, 3.4 * u, ink, { name: 'Year', role: 'label', align: 'center', lines: 1, ls: 0.4 });
  done(c, k);
}

/* 6 */
/** Wavy echo: the word set big with three outline echoes stepping down behind it, wavy rule + tagline. */
export function r5TeeWave(c: Ctx, k: Copy) {
  clear(c);
  const { u } = c;
  const { ink, acc, acc2 } = inks(c);
  const A = area(c);
  const word = k.head ?? 'Hello';
  const size = 26 * u;
  const main = T(c, word, A.x, 0, A.w, size, ink, { name: 'Main word', face: hface(c, k, G.black()), align: 'center', lines: 2 });
  const total = main.h + 3 * size * 0.22;
  const yTop = A.y + (A.h - total - 20 * u) / 2;
  main.y = yTop;
  const echoes: Obj[] = [];
  [acc, acc2, acc].forEach((col_, i) => {
    const e = T(c, word, A.x, yTop + (i + 1) * size * 0.22, A.w, main.size, col_, { name: `Echo ${i + 1}`, face: hface(c, k, G.black()), align: 'center', lines: 2, minSize: main.size, extra: { hollow: true, stroke: { c: col_, w: 0.5 * u } } });
    c.overlapOk.add(e.id);
    echoes.push(e);
  });
  for (const e of echoes.reverse()) c.front(e);
  c.front(main);
  c.overlapOk.add(main.id);
  const wy = yTop + total + 6 * u;
  c.path(A.x + A.w * 0.2, wy, A.w * 0.6, 4 * u, waveLine(A.w * 0.6, 4 * u, 5, 1 * u), acc, 'Wavy rule');
  if (k.sub) T(c, k.sub, A.x, wy + 7 * u, A.w, 4 * u, ink, { name: 'Tagline', role: 'label', align: 'center', lines: 2, ls: 0.3 });
  done(c, k);
}
