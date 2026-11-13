/**
 * W5-Q menus (A4, DL). items: "#Section" starts a section; other rows "Name|Price|Description" (or "Name|Description"
 * for set menus); tiles use "icon|Name|Price|Description". Copy: brand, kicker, head, sub, note, phone, web, place,
 * time, price; labels: photo, hours, per.
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Face } from '../fonts.ts';
import {
  th, T, vs, box, outline, hr, lab, mix, frame, vmid, withAlpha, sp,
  dfc, fz, hint, mg, ic, leader, fanD, secHead, type Th,
} from './w5q-kit.ts';

interface Sec { title: string; rows: string[] }
let lastSz = 0;
/** Two (or more) columns rendered at one shared size (the smallest that fits every column). */
function cols2(c: Ctx, groups: { secs: Sec[]; x: number; w: number; y0: number; y1: number; head: (s: string, y: number, sz: number) => number }[], size: number, o: Omit<Parameters<typeof secList>[7], 'head'>) {
  let best = Infinity;
  for (const g of groups) { secList(c, g.secs, g.x, g.w, g.y0, g.y1, size, { ...o, head: g.head, probe: true }); best = Math.min(best, lastSz); }
  for (const g of groups) secList(c, g.secs, g.x, g.w, g.y0, g.y1, size, { ...o, head: g.head, fixed: best });
}
const sections = (k: Copy): Sec[] => {
  const out: Sec[] = [];
  for (const it of k.items ?? []) {
    if (it.startsWith('#')) out.push({ title: it.slice(1).trim(), rows: [] });
    else { if (!out.length) out.push({ title: '', rows: [] }); out[out.length - 1]!.rows.push(it); }
  }
  return out;
};
const tallOf = (c: Ctx) => c.H > c.W * 1.8;
/** Split index so both columns carry about the same number of lines (headers count 1.5, rows 1). */
const balance = (secs: Sec[], bias = 0) => {
  const w = secs.map((x) => 1.5 + x.rows.reduce((n, r) => n + (sp(r)[2] ? 1.7 : 1), 0)), tot = w.reduce((a, b) => a + b, 0) + bias;
  let acc = 0, best = 1, diff = Infinity;
  for (let i = 1; i < secs.length; i++) { acc += w[i - 1]!; const d = Math.abs(acc - (tot - acc)); if (d < diff) { diff = d; best = i; } }
  return best;
};

/** Sections with leader rows in one column, shrinking to fit [y0, y1]. Returns bottom. */
function secList(c: Ctx, secs: Sec[], x: number, w: number, y0: number, y1: number, size: number, o: { t: Th; head: (s: string, y: number, sz: number) => number; face: Face; center?: boolean; pf?: Face; grow?: number; fixed?: number; probe?: boolean }) {
  let k = o.grow ?? 1.8;
  for (let i = 0; i < 30; i++) {
    const before = new Set(c.page.objects), np = c.problems.length;
    const sz = o.fixed ?? Math.max(size * k, c.minFont);
    lastSz = sz;
    let y = y0;
    secs.forEach((s, si) => {
      if (s.title) y = o.head(s.title, y + (si ? sz * 1.2 : 0), sz) + sz * 0.7;
      s.rows.forEach((r, ri) => {
        const [n, p, d] = sp(r);
        if (o.center) {
          const a = T(c, n, x, y, w, sz, o.t.ink, { name: `Item ${si + 1}-${ri + 1}`, face: o.face, lines: 2, align: 'center' });
          y = a.y + a.h;
          if (d) { const b = T(c, d, x, y + sz * 0.15, w, sz * 0.74, o.t.mut, { name: `Item ${si + 1}-${ri + 1} description`, face: o.t.bf, lines: 2, align: 'center' }); y = b.y + b.h; }
          if (p) { const q = T(c, p, x, y + sz * 0.15, w, sz * 0.86, o.t.acc, { name: `Item ${si + 1}-${ri + 1} price`, face: o.pf ?? o.face, lines: 1, align: 'center' }); y = q.y + q.h; }
          y += sz * 0.75;
        } else {
          y = leader(c, x, y, w, n!, p || undefined, d || undefined, { size: sz, ink: o.t.ink, mut: o.t.mut, acc: o.t.acc, face: o.face, bf: o.t.bf, name: `Item ${si + 1}-${ri + 1}`, ...(o.pf ? { pf: o.pf } : {}) }) + sz * 0.6;
        }
      });
    });
    if (o.fixed || y <= y1 + 0.5 || sz <= c.minFont) { if (o.probe) { c.page.objects = c.page.objects.filter((x2) => before.has(x2)); c.problems.length = np; } return y; }
    c.page.objects = c.page.objects.filter((x2) => before.has(x2));
    c.problems.length = np;
    k *= 0.94;
  }
  return y1;
}

/* 1. Columns: header band with an overlapping round photo, two columns of sections, hours footer. */
export function q5MnColumns(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H, m = mg(c, 7), tall = tallOf(c);
  const bh = H * (tall ? 0.27 : 0.24);
  box(c, 0, 0, W, bh, t.fill, 'Header band');
  const d = tall ? W * 0.4 : W * 0.3;
  const px = tall ? (W - d) / 2 : W - m - d, py = bh - d * 0.55;
  c.circle(px + d / 2, py + d / 2, d / 2 + 1.6 * u, c.pal.bg, 'Photo ring');
  frame(c, px, py, d, d, 'circle', hint(k, 0), { name: 'Photo' });
  vs(c, m, tall ? W - 2 * m : W - 3 * m - d, m, tall ? py - 3 * u : bh - 4 * u, [
    { s: k.kicker, size: fz(c, 2.6 * u), color: t.onFill, face: t.lf, name: 'Kicker', lines: 1 },
    { s: k.head, size: 9 * u, color: t.onFill, face: dfc(k, t), name: 'Menu title', lines: 2, gap: 1 },
    { s: k.brand, size: fz(c, 2.8 * u), color: t.onFill, face: t.bf, name: 'Brand', lines: 1, gap: 1 },
  ], { anchor: tall ? 'middle' : 'middle', align: tall ? 'center' : 'left' });
  const fh = 12 * u, fy = H - m - fh;
  const y0 = (tall ? py + d : bh) + 6 * u;
  const secs = sections(k);
  const head = (s: string, y: number, sz: number) => { const h = secHead(c, s, xcur, y, wcur, sz * 1.1, t.acc, t.line, t.lf, `Section ${s}`); return h.y + h.h; };
  let xcur = m, wcur = W - 2 * m;
  if (tall) secList(c, secs, m, W - 2 * m, y0, fy - 4 * u, fz(c, 3.2 * u), { t, head, face: { ...t.hf, weight: Math.min(700, t.hf.weight) } });
  else {
    const half = balance(secs, 3), cw = (W - 2 * m - 6 * u) / 2;
    const hd2 = (x: number) => (s: string, y: number, sz: number) => { const h = secHead(c, s, x, y, cw, sz * 1.1, t.acc, t.line, t.lf, `Section ${s}`); return h.y + h.h; };
    cols2(c, [0, 1].map((i) => ({ secs: i ? secs.slice(half) : secs.slice(0, half), x: m + i * (cw + 6 * u), w: cw, y0: i ? Math.max(y0, py + d + 4 * u) : y0, y1: fy - 4 * u, head: hd2(m + i * (cw + 6 * u)) })), fz(c, 2.8 * u), { t, face: { ...t.hf, weight: Math.min(700, t.hf.weight) }, grow: 2.4 });
  }
  box(c, m, fy, W - 2 * m, fh, c.pal.bg2, 'Footer', fh / 2);
  const ft = th(c, k, c.pal.bg2);
  const tt = T(c, [lab(k, 'hours'), k.phone, k.web].filter(Boolean).join('   ·   '), m + 4 * u, 0, W - 2 * m - 8 * u, fz(c, 2.6 * u), ft.ink, { name: 'Footer text', face: { ...t.bf, weight: 600 }, lines: 2, align: 'center' });
  vmid(tt, fy + fh / 2);
}

/* 2. Deco: art-deco fan, double gold rules, centred items with prices. Works best on dark palettes. */
export function q5MnDeco(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H, m = mg(c, 7), tall = tallOf(c);
  const gold = t.fill, sw = Math.max(3, 0.25 * u);
  outline(c, m * 0.5, m * 0.5, W - m, H - m, gold, sw, 'Frame outer');
  outline(c, m * 0.5 + 1.2 * u, m * 0.5 + 1.2 * u, W - m - 2.4 * u, H - m - 2.4 * u, gold, sw * 0.5, 'Frame inner');
  const fw = W * (tall ? 0.7 : 0.46), fh = fw / 2;
  c.path((W - fw) / 2, m + 2 * u, fw, fh, fanD(fw, fh, Math.max(3, 0.35 * u), 4, 11), gold, 'Deco fan');
  const hd = vs(c, m * 1.5, W - 3 * m, m + fh + 4 * u, m + fh + H * 0.2, [
    { s: k.kicker, size: fz(c, 2.6 * u), color: t.acc, face: t.lf, name: 'Kicker', lines: 2 },
    { s: k.head, size: (tall ? 12 : 9) * u, color: t.ink, face: dfc(k, t), name: 'Menu title', lines: 2, gap: 1, upper: true },
  ], { anchor: 'top', align: 'center' });
  const ry = hd.bottom + 3 * u;
  hr(c, W * 0.3, ry, W * 0.4, gold, sw, 'Title rule');
  c.path(W / 2 - 1.6 * u, ry - 1.6 * u, 3.2 * u, 3.2 * u, `M${1.6 * u} 0L${3.2 * u} ${1.6 * u}L${1.6 * u} ${3.2 * u}L0 ${1.6 * u}Z`, gold, 'Title diamond');
  const fy = H - m - 8 * u;
  const secs = sections(k);
  const head = (s: string, y: number, sz: number) => { const h = T(c, s, m * 1.5, y, W - 3 * m, sz * 1.05, t.acc, { name: `Section ${s}`, face: t.lf, lines: 1, align: 'center' }); return h.y + h.h; };
  if (tall || secs.length < 3) secList(c, secs, m * 1.5, W - 3 * m, ry + 5 * u, fy - 3 * u, fz(c, (tall ? 3.6 : 3) * u), { t, head, face: { ...dfc(k, t) }, center: true });
  else {
    const half = balance(secs), cw = (W - 3 * m - 4 * u) / 2;
    const h2 = (x: number) => (s: string, y: number, sz: number) => { const h = T(c, s, x, y, cw, sz * 1.05, t.acc, { name: `Section ${s}`, face: t.lf, lines: 1, align: 'center' }); return h.y + h.h; };
    cols2(c, [0, 1].map((i) => ({ secs: i ? secs.slice(half) : secs.slice(0, half), x: m * 1.5 + i * (cw + 4 * u), w: cw, y0: ry + 5 * u, y1: fy - 3 * u, head: h2(m * 1.5 + i * (cw + 4 * u)) })), fz(c, 3 * u), { t, face: { ...dfc(k, t) }, center: true });
    void head;
  }
  T(c, [k.place, k.web].filter(Boolean).join('  ·  '), m * 1.5, fy, W - 3 * m, fz(c, 2.4 * u), t.mut, { name: 'Footer', face: t.bf, lines: 2, align: 'center' });
}

/* 3. Chalkboard: dark board, chalk-script section heads, wavy chalk dividers, doodle icons. */
export function q5MnChalk(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H, m = mg(c, 7), tall = tallOf(c);
  const board = lab(k, 'board', '#26302b');
  c.bg(board);
  const t = th(c, k, board);
  const chalk = '#f4f1e8', chalk2 = mix(c.pal.accent2, '#ffffff', 0.35);
  const tt: Th = { ...t, ink: chalk, mut: mix(chalk, board, 0.25), acc: chalk2, line: withAlpha(chalk, 0.4) };
  const script: Face = { font: lab(k, 'chalk', 'caveat'), weight: 700, lineH: 1.05 };
  outline(c, m * 0.45, m * 0.45, W - m * 0.9, H - m * 0.9, '#8b5e3c', 2.2 * u, 'Board frame');
  const doodles = sp(lab(k, 'doodles', 'coffee|croissant|sandwich|cake-slice'));
  doodles.slice(0, 2).forEach((d, i) => c.icon(ic(d), i % 2 ? W - m * 1.4 - 9 * u : m * 1.4, m * 1.6, 9 * u, withAlpha(chalk, 0.35), `Doodle ${i + 1}`));
  const hd = vs(c, m * 1.6 + 10 * u, W - 3.2 * m - 20 * u, m * 1.5, H * 0.22, [
    { s: k.brand, size: fz(c, 2.8 * u), color: tt.acc, face: t.lf, name: 'Brand', lines: 1 },
    { s: k.head, size: (tall ? 15 : 13) * u, color: chalk, face: script, name: 'Menu title', lines: 2, gap: 0.6 },
    { s: k.sub, size: fz(c, 3 * u), color: tt.mut, face: script, name: 'Subtitle', lines: 2, gap: 0.4 },
  ], { anchor: 'top', align: 'center' });
  const wave = (y: number, nm: string) => { const w = W * 0.5, pts: string[] = []; for (let i = 0; i <= 40; i++) pts.push(`${i ? 'L' : 'M'}${((i / 40) * w).toFixed(1)} ${(1.2 * u + Math.sin(i * 0.9) * 1.1 * u).toFixed(1)}`); c.path(W / 2 - w / 2, y, w, 2.4 * u, pts.join(''), { t: 'none' }, nm, { stroke: { c: withAlpha(chalk, 0.7), w: Math.max(3, 0.3 * u), cap: 'round' } }); };
  wave(hd.bottom + 2 * u, 'Chalk divider');
  const fy = H - m * 1.5 - 7 * u;
  const secs = sections(k);
  const mkHead = (x: number, w: number) => (s: string, y: number, sz: number) => { const h = T(c, s, x, y, w, sz * 1.6, chalk2, { name: `Section ${s}`, face: script, lines: 1, align: 'center' }); return h.y + h.h; };
  const y0 = hd.bottom + 8 * u;
  if (tall) secList(c, secs, m * 1.6, W - 3.2 * m, y0, fy - 3 * u, fz(c, 3.4 * u), { t: tt, head: mkHead(m * 1.6, W - 3.2 * m), face: { ...script, weight: 700 }, pf: script, grow: 2 });
  else {
    const half = balance(secs), cw = (W - 3.2 * m - 6 * u) / 2;
    cols2(c, [0, 1].map((i) => ({ secs: i ? secs.slice(half) : secs.slice(0, half), x: m * 1.6 + i * (cw + 6 * u), w: cw, y0, y1: fy - 3 * u, head: mkHead(m * 1.6 + i * (cw + 6 * u), cw) })), fz(c, 3.6 * u), { t: tt, face: { ...script, weight: 700 }, pf: script, grow: 1.6 });
  }
  T(c, [k.note, k.web].filter(Boolean).join('  ·  '), m * 1.6, fy, W - 3.2 * m, fz(c, 2.6 * u), tt.mut, { name: 'Footer', face: t.bf, lines: 2, align: 'center' });
}

/* 4. Set menu: centred courses with "or" separators, date line, price per person. Rows "Name|Description". */
export function q5MnCourses(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H, m = mg(c, 9), tall = tallOf(c);
  const sw = Math.max(2, 0.15 * u);
  hr(c, m, m, W - 2 * m, t.ink, sw, 'Top rule');
  const hd = vs(c, m, W - 2 * m, m + 4 * u, m + H * 0.22, [
    { s: k.brand, size: fz(c, 2.6 * u), color: t.acc, face: t.lf, name: 'Brand', lines: 1 },
    { s: k.head, size: (tall ? 12 : 10) * u, color: t.ink, face: dfc(k, t), name: 'Menu title', lines: 2, gap: 1.2 },
    { s: [k.kicker, k.time].filter(Boolean).join('  ·  '), size: fz(c, 2.8 * u), color: t.mut, face: { ...t.bf, italic: true }, name: 'Occasion', lines: 2, gap: 1.2 },
  ], { anchor: 'top', align: 'center' });
  const pY = H - m - 16 * u;
  const secs = sections(k);
  let kf = 1.6;
  for (let it = 0; it < 26; it++) {
    const before = new Set(c.page.objects), np = c.problems.length;
    let y = hd.bottom + 7 * u;
    const sz = Math.max(fz(c, (tall ? 3.8 : 3.3) * u) * kf, c.minFont);
    secs.forEach((s, si) => {
      const ct = T(c, s.title, m, y, W - 2 * m, sz * 0.82, t.acc, { name: `Course ${si + 1}`, face: t.lf, lines: 1, align: 'center' });
      y = ct.y + ct.h + sz * 0.6;
      s.rows.forEach((r, ri) => {
        const [n, d] = sp(r);
        if (ri) { const o = T(c, 'or', m, y, W - 2 * m, sz * 0.8, t.mut, { name: `Course ${si + 1} or ${ri}`, face: { ...dfc(k, t), italic: true }, lines: 1, align: 'center' }); y = o.y + o.h + sz * 0.3; }
        const a = T(c, n, m, y, W - 2 * m, sz * 1.15, t.ink, { name: `Course ${si + 1} dish ${ri + 1}`, face: dfc(k, t), lines: 2, align: 'center' });
        y = a.y + a.h;
        if (d) { const b = T(c, d, m + 4 * u, y + sz * 0.15, W - 2 * m - 8 * u, sz * 0.78, t.mut, { name: `Course ${si + 1} dish ${ri + 1} description`, face: t.bf, lines: 2, align: 'center' }); y = b.y + b.h; }
        y += sz * 0.5;
      });
      if (si < secs.length - 1) { c.path(W / 2 - 1.2 * u, y + sz * 0.5, 2.4 * u, 2.4 * u, `M${1.2 * u} 0L${2.4 * u} ${1.2 * u}L${1.2 * u} ${2.4 * u}L0 ${1.2 * u}Z`, t.fill, `Divider ${si + 1}`); y += sz * 0.5 + 2.4 * u + sz * 0.9; }
    });
    if (y <= pY - 3 * u || sz <= c.minFont) break;
    c.page.objects = c.page.objects.filter((x2) => before.has(x2));
    c.problems.length = np;
    kf *= 0.94;
  }
  hr(c, W * 0.35, pY, W * 0.3, t.fill, Math.max(3, 0.3 * u), 'Price rule');
  vs(c, m, W - 2 * m, pY + 2 * u, H - m, [
    { s: k.price, size: 5 * u, color: t.ink, face: dfc(k, t), name: 'Price', lines: 1 },
    { s: lab(k, 'per', 'per person'), size: fz(c, 2.4 * u), color: t.mut, face: t.bf, name: 'Price note', lines: 2, gap: 0.4 },
    { s: k.note, size: fz(c, 2.2 * u), color: t.mut, face: t.bf, name: 'Note', lines: 2, gap: 1 },
  ], { anchor: 'middle', align: 'center' });
}

/* 5. Tiles: header band, grid of item tiles with icon, name, price and description. items "icon|Name|Price|Description". */
export function q5MnTiles(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H, m = mg(c, 6), tall = tallOf(c);
  const hh = H * (tall ? 0.16 : 0.17);
  box(c, 0, 0, W, hh, t.fill, 'Header');
  const hd = vs(c, m, W - 2 * m, m * 0.8, hh - 3 * u, [
    { s: k.brand, size: fz(c, 2.6 * u), color: t.onFill, face: t.lf, name: 'Brand', lines: 1 },
    { s: k.head, size: 9 * u, color: t.onFill, face: dfc(k, t), name: 'Menu title', lines: 2, gap: 0.8 },
  ], { anchor: 'middle', align: 'center' });
  void hd;
  const items = (k.items ?? []).filter((s) => !s.startsWith('#')).map((s) => sp(s));
  const cols = tall ? 2 : 3, g = 2.4 * u;
  const rowsN = Math.ceil(items.length / cols);
  const fy = H - m - 8 * u, y0 = hh + 5 * u;
  const tw = (W - 2 * m - g * (cols - 1)) / cols, th0 = (fy - 4 * u - y0 - g * (rowsN - 1)) / rowsN;
  const tints = [c.pal.surface, mix(t.fill, c.pal.bg, 0.86), c.pal.bg2];
  items.forEach(([icn, nm, pr, ds], i) => {
    const x = m + (i % cols) * (tw + g), y = y0 + Math.floor(i / cols) * (th0 + g);
    const bg = tints[(i + Math.floor(i / cols)) % 3]!;
    const bt = th(c, k, bg);
    box(c, x, y, tw, th0, bg, `Tile ${i + 1}`, 1.8 * u);
    const is = Math.min(th0 * 0.26, tw * 0.3);
    c.icon(ic(icn), x + 2.4 * u, y + 2.4 * u, is, bt.acc, `Tile ${i + 1} icon`);
    const p = T(c, pr, x + tw * 0.4, y + 2.4 * u, tw * 0.6 - 2.4 * u, fz(c, 4 * u), bt.ink, { name: `Tile ${i + 1} price`, face: dfc(k, t), lines: 1, align: 'right' });
    void p;
    vs(c, x + 2.4 * u, tw - 4.8 * u, y + 2.4 * u + is + 1.6 * u, y + th0 - 2 * u, [
      { s: nm, size: fz(c, 3.2 * u), color: bt.ink, face: { ...t.hf }, name: `Tile ${i + 1} name`, lines: 2 },
      { s: ds, size: fz(c, 2.3 * u), color: bt.mut, face: t.bf, name: `Tile ${i + 1} text`, lines: 3, gap: 0.6 },
    ], { anchor: 'bottom' });
  });
  T(c, [lab(k, 'hours'), k.web, k.phone].filter(Boolean).join('   ·   '), m, fy + 1.4 * u, W - 2 * m, fz(c, 2.5 * u), t.mut, { name: 'Footer', face: { ...t.bf, weight: 600 }, lines: 2, align: 'center' });
}
