/**
 * W5-K back-to-school layouts (1:1 posts, 9:16 stories, A4 printables): ruled notebook page, chalkboard, pencil row,
 * school bus, supply checklist, weekly timetable. Static by default; animated when labels.anim = '1'.
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  an, E, LP, T, F, SF, KF, on, mix, alpha, grad, pp, ellPts, disc, hole, rrect, dk, lt, lc, lab, parts, ak, bk, fin, hf, sf, tb, ft, st,
  ruled, spiral, pencil, ruler, bus, apple, star, thick, rectP, rotAll, shift, type Pt,
} from './w5k-kit.ts';
import { boxD } from './w4m-kit.ts';

/** Ruled notebook page with margin + spiral, handwritten headline and doodles. */
export function k5SchoolNotebook(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const a = ak(c);
  c.bg(lc(k, 'desk', pal.accent2));
  const px = bk(c, { tall: 6, sq: 5 }) * u, py = px;
  const pw = W - 2 * px, ph = H - 2 * py;
  an(c.rect(px + 1 * u, py + 1.4 * u, pw, ph, alpha('#000000', 0.15), 'Page shadow', { radius: 1.2 * u }), E('rise', 0, 700));
  an(c.rect(px, py, pw, ph, '#fffdf6', 'Notebook page', { radius: 1.2 * u }), E('rise', 0, 700));
  const lines = bk(c, { tall: 26, port: 22, sq: 15 });
  const rl = ruled(pw, ph, lines, Math.max(1.5, 0.18 * u), 0.14);
  an(c.path(px, py, pw, ph, rl.lines, '#bcd3ea', 'Ruled lines'), E('wipe', 200, 700));
  an(c.path(px, py, pw, ph, rl.margin, '#e98a8a', 'Margin line'), E('wipe', 300, 700));
  an(c.path(px - 1.6 * u, py, 4 * u, ph, spiral(4 * u, ph, bk(c, { tall: 18, port: 15, sq: 11 })), '#8a8f99', 'Spiral'), E('fade', 100));
  const ink = lc(k, 'ink', '#1f3a6b'), red = lc(k, 'pen', '#c2412d');
  const x0 = px + pw * 0.18, w = pw * 0.76;
  const ds = bk(c, { tall: 9, sq: 7 }) * u;
  an(c.path(px + pw - ds * 1.6, py + ds * 0.5, ds, ds, star(ds, 5, 0.45), alpha(lc(k, 'doodle', '#f2b134'), 0.9), 'Star doodle', { rot: 12 }), E('pop', 1600), LP('spin', 8000));
  const ap = apple(ds * 1.1);
  an(c.path(px + pw - ds * 1.8, py + ph - ds * 1.7, ds * 1.1, ds * 1.1, ap.fruit, '#e5484d', 'Apple doodle'), E('pop', 1800), LP('hop', 2600));
  an(c.path(px + pw - ds * 1.8, py + ph - ds * 1.7, ds * 1.1, ds * 1.1, ap.leaf + ap.stem, '#3f8f4f', 'Apple leaf'), E('pop', 1800), LP('hop', 2600));
  tb(c, k, { x: x0, w: w - ds * 1.4, y0: py + 4 * u, y1: py + ph - 4 * u, align: 'left', anchor: 'middle', ink, muted: mix(ink, '#ffffff', 0.15), acc: red, head: hf(k, F.marker), hs: bk(c, { tall: 13, port: 11, sq: 10.5 }), h2: sf(k, KF.arch), h2s: bk(c, { tall: 7, port: 6, sq: 5.6 }), kf: KF.arch(), ks: 3.6, t0: 400, ctaBg: red, ctaFg: '#ffffff' });
  void a;
  fin(c, k, 7000);
}

/** Chalkboard in a wooden frame: chalk headline, doodles (ABC, 1+2, sun), chalk tray. */
export function k5SchoolChalk(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const board = lc(k, 'board', '#24453a');
  const wood = lc(k, 'wood', '#a06a3c');
  c.bg(wood);
  const f = bk(c, { tall: 4, sq: 4 }) * u;
  an(c.rect(f, f, W - 2 * f, H - 2 * f, board, 'Chalkboard', { radius: 0.6 * u }), E('fade', 0, 600));
  let smear = '';
  for (let i = 0; i < 6; i++) smear += pp(ellPts(c.r() * W, c.r() * H, (8 + c.r() * 12) * u, (2 + c.r() * 3) * u, c.r() * 3, 24));
  an(c.path(0, 0, W, H, smear, alpha('#ffffff', 0.05), 'Chalk smudges'), E('fade', 100));
  an(c.rect(f, H - f - 2.2 * u, W - 2 * f, 2.2 * u, dk(wood, 0.15), 'Chalk tray'), E('fade', 100));
  an(c.rect(W * 0.62, H - f - 3.6 * u, 6 * u, 1.4 * u, '#f5f1e6', 'Chalk stick', { radius: 0.6 * u }), E('rise', 300));
  an(c.rect(W * 0.72, H - f - 4.4 * u, 9 * u, 2.2 * u, '#3a4256', 'Eraser', { radius: 0.5 * u }), E('rise', 400));
  const chalk = '#f5f1e6', yellow = lc(k, 'chalk2', '#f6d76b'), pink = lc(k, 'chalk3', '#f3a6c0');
  const t = Math.max(2, 0.45 * u);
  const ds = bk(c, { tall: 14, sq: 11 }) * u;
  const sun = disc(ds / 2, ds / 2, ds * 0.18) + Array.from({ length: 8 }, (_, i) => { const aa = (i / 8) * Math.PI * 2; return thick([[ds / 2 + Math.cos(aa) * ds * 0.28, ds / 2 + Math.sin(aa) * ds * 0.28], [ds / 2 + Math.cos(aa) * ds * 0.44, ds / 2 + Math.sin(aa) * ds * 0.44]], t); }).join('');
  an(c.path(f + 4 * u, f + 4 * u, ds, ds, sun, yellow, 'Sun doodle'), E('fade', 1500), LP('spin', 10000));
  const ax = W - f - ds - 4 * u, ay = f + 4 * u;
  an(T(c, lab(k, 'doodle', 'A B C'), ax - ds * 0.4, ay + ds * 0.2, ds * 1.4, ds * 0.32, pink, { name: 'Chalk doodle', face: KF.shadows(), align: 'center', lines: 1 }), E('fade', 1700));
  an(T(c, lab(k, 'doodle2', '1 + 2 = 3'), ax - ds * 0.4, ay + ds * 0.62, ds * 1.4, ds * 0.26, yellow, { name: 'Chalk sum', face: KF.shadows(), align: 'center', lines: 1 }), E('fade', 1900));
  tb(c, k, { x: f + 8 * u, w: W - 2 * f - 16 * u, y0: f + ds + 6 * u, y1: H - f - 8 * u, anchor: 'middle', ink: chalk, muted: '#d8d4c8', acc: yellow, head: hf(k, F.hand), hs: bk(c, { tall: 16, port: 13, sq: 12 }), h2: sf(k, KF.shadows), h2s: bk(c, { tall: 8, sq: 6.4 }), kf: KF.shadows(), ks: 4, t0: 300, ctaBg: yellow, ctaFg: '#24453a' });
  void pal;
  fin(c, k, 7000);
}

/** Row of colour pencils fanning in diagonally; bold headline and offer. */
export function k5SchoolPencils(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const a = ak(c);
  c.bg(pal.bg);
  const cols = (lab(k, 'pencils', '#ef4444,#f59e0b,#facc15,#22c55e,#3b82f6,#8b5cf6')).split(',');
  const n = cols.length;
  const pl = bk(c, { tall: W * 1.1, sq: W * 0.95 }), ph = bk(c, { tall: 6.4, sq: 5.4 }) * u;
  const ox = -W * 0.08, oy = bk(c, { tall: H * 0.06, sq: H * 0.06 });
  cols.forEach((col, i) => {
    const y = oy + i * ph * 1.35;
    const p = pencil(pl, ph);
    const g = [
      c.path(ox + i * 2 * u, y, pl, ph, p.body, col, `Pencil ${i + 1}`, { rot: -12 }),
      c.path(ox + i * 2 * u, y, pl, ph, p.stripe, alpha('#ffffff', 0.22), `Pencil ${i + 1} shine`, { rot: -12 }),
      c.path(ox + i * 2 * u, y, pl, ph, p.wood, '#f3d3a1', `Pencil ${i + 1} wood`, { rot: -12 }),
      c.path(ox + i * 2 * u, y, pl, ph, p.tip, dk(col, 0.35), `Pencil ${i + 1} tip`, { rot: -12 }),
      c.path(ox + i * 2 * u, y, pl, ph, p.eraser, '#f4a3b4', `Pencil ${i + 1} eraser`, { rot: -12 }),
      c.path(ox + i * 2 * u, y, pl, ph, p.band, '#b8bcc6', `Pencil ${i + 1} band`, { rot: -12 }),
    ];
    an(g, E('pan-right', i * 140, 700));
  });
  const top = oy + n * ph * 1.35 + bk(c, { tall: 14, sq: 12 }) * u;
  tb(c, k, { x: 8 * u, w: W - 16 * u, y0: top, y1: H - 8 * u, align: a === 'sq' ? 'left' : 'center', anchor: 'middle', ink: pal.ink, muted: pal.muted, acc: on(pal.accent, pal.bg, 3.2), head: hf(k, KF.rubik), hs: bk(c, { tall: 14, port: 12, sq: 10 }), h2s: bk(c, { tall: 8, sq: 6 }), upper: true, kf: KF.lato9(), t0: 1000, ctaBg: pal.accent, ctaFg: pal.onAccent });
  ft(c, k, 8 * u, W - 16 * u, H - 5.5 * u, 2.5 * u, pal.muted, a === 'sq' ? 'left' : 'center');
  fin(c, k, 7000);
}

/** Side-view school bus driving in on a road under a bright sky; headline above. */
export function k5SchoolBus(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const a = ak(c);
  const sky = lc(k, 'sky', pal.bg);
  c.bg(grad(180, sky, pal.bg2));
  const roadY = bk(c, { tall: H * 0.7, port: H * 0.72, sq: H * 0.74 });
  an(c.rect(0, roadY, W, H - roadY, lc(k, 'road', '#3f4450'), 'Road'), E('fade', 0));
  let dash = '';
  for (let x = 2 * u; x < W; x += 12 * u) dash += pp(rectP(x, roadY + (H - roadY) * 0.48, 6 * u, 0.9 * u));
  an(c.path(0, 0, W, H, dash, '#f5f5f5', 'Road lines'), E('wipe', 100));
  an(c.rect(0, roadY - 1.6 * u, W, 1.6 * u, lc(k, 'grass', '#6cbf5a'), 'Grass'), E('fade', 0));
  const bw = bk(c, { tall: W * 0.84, sq: W * 0.6 }), bh = bw * 0.46;
  const bx = (W - bw) / 2, byy = roadY - bh * 0.92;
  const b = bus(bw, bh);
  const yel = lc(k, 'bus', '#f6b51e');
  an([c.path(bx, byy, bw, bh, b.body, yel, 'Bus body'), c.path(bx, byy, bw, bh, b.stripe, '#1f1f1f', 'Bus stripe'), c.path(bx, byy, bw, bh, b.windows, '#bfe3f5', 'Bus windows'), c.path(bx, byy, bw, bh, b.wheels, '#222222', 'Bus wheels'), c.path(bx, byy, bw, bh, b.hubs, '#c7c9cf', 'Bus hubs')], E('pan-right', 200, 1100), LP('hop', 1400));
  const busTxt = T(c, lab(k, 'busword', 'SCHOOL BUS'), bx + bw * 0.06, byy + bh * 0.395, bw * 0.6, bh * 0.08, '#1f1f1f', { name: 'Bus label', face: KF.lato9(), lines: 1, ls: 0.1 });
  an(busTxt, E('pan-right', 200, 1100), LP('hop', 1400));
  const sunS = bk(c, { tall: 18, sq: 14 }) * u;
  an(c.circle(W - sunS - 4 * u, sunS * 0.5 + 6 * u, sunS / 2, lc(k, 'sun', '#ffd23f'), 'Sun'), E('pop', 100), LP('breathe', 3000));
  tb(c, k, { x: 8 * u, w: W - 16 * u - (a === 'sq' ? sunS : 0), y0: 6 * u, y1: byy - 4 * u, align: a === 'sq' ? 'left' : 'center', anchor: 'middle', ink: pal.ink, muted: pal.muted, acc: on(pal.accent, [sky, pal.bg2], 3.2), head: hf(k, SF.lilita), hs: bk(c, { tall: 14, port: 12, sq: 10 }), h2: sf(k, SF.pacifico), h2s: bk(c, { tall: 8, sq: 6 }), t0: 1300, ctaBg: pal.accent, ctaFg: pal.onAccent });
  fin(c, k, 7000);
}

/** School supply checklist with tick boxes (printable A4 or story), ruler header. */
export function k5SchoolList(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const a = ak(c);
  c.bg(pal.bg);
  const m = bk(c, { tall: 7, port: 7, sq: 6 }) * u;
  const rh = bk(c, { tall: 6, port: 5, sq: 5 }) * u;
  const r = ruler(W - 2 * m, rh, 30);
  const rc = lc(k, 'ruler', pal.accent2);
  an(c.path(m, m, W - 2 * m, rh, r.body, rc, 'Ruler'), E('wipe', 0, 700));
  an(c.path(m, m, W - 2 * m, rh, r.ticks, on(dk(rc, 0.5), rc, 3), 'Ruler ticks'), E('wipe', 100, 700));
  const head = st(c, m, W - 2 * m, m + rh + 3 * u, m + rh + bk(c, { tall: 34, port: 30, sq: 22 }) * u, [
    { s: k.kicker, size: 3 * u, color: on(pal.accent, pal.bg, 3.2), role: 'label', name: 'Kicker', lines: 1, fx: 'fade' },
    { s: k.head, size: bk(c, { tall: 11, port: 10, sq: 7.6 }) * u, color: pal.ink, face: hf(k, KF.rubik), name: 'Headline', lines: 2, gap: 1 },
    { s: k.sub, size: bk(c, { tall: 3.6, port: 3.4, sq: 3 }) * u, color: pal.muted, name: 'Body', lines: 2, gap: 1, fx: 'fade' },
  ], { align: 'left', anchor: 'middle', t0: 300 });
  const items = k.items ?? ['Notebooks', 'Pencils', 'Erasers', 'Glue stick', 'Ruler', 'Scissors', 'Crayons', 'Backpack'];
  const colsN = a === 'sq' ? 2 : a === 'port' && items.length > 12 ? 2 : 1;
  const y0 = head.bottom + 4 * u, y1 = H - m - 6 * u;
  const perCol = Math.ceil(items.length / colsN);
  const rowH = Math.min((y1 - y0) / perCol, bk(c, { tall: 13, port: 12, sq: 9 }) * u);
  const cw = (W - 2 * m) / colsN;
  const bs = rowH * 0.5;
  const boxes: Obj[] = [], labels: Obj[] = [];
  items.forEach((it, i) => {
    const col = Math.floor(i / perCol), row = i % perCol;
    const x = m + col * cw, y = y0 + row * rowH;
    boxes.push(c.path(x, y + (rowH - bs) / 2, bs, bs, boxD(bs, Math.max(2, bs * 0.12)), pal.accent, `Box ${i + 1}`));
    const t = T(c, it, x + bs + 2.4 * u, y, cw - bs - 4 * u, rowH * 0.42, pal.ink, { name: `Item ${i + 1}`, lines: 1 });
    t.y = y + (rowH - t.h) / 2;
    labels.push(t);
    boxes.push(c.rect(x + bs + 2.4 * u, y + rowH - 0.2 * u, cw - bs - 5 * u, Math.max(1.5, 0.15 * u), alpha(pal.muted, 0.35), `Item line ${i + 1}`));
  });
  boxes.forEach((b, i) => an(b, E('pop', 800 + Math.floor(i / 2) * 90)));
  labels.forEach((l, i) => an(l, E('fade', 850 + i * 90)));
  ft(c, k, m, W - 2 * m, H - m - 2 * u, bk(c, { tall: 2.6, port: 2, sq: 2.4 }) * u, pal.muted, 'left', 1800);
  fin(c, k, 7000);
}

/** Weekly class timetable grid (days × periods) with a coloured header row. */
export function k5SchoolTimetable(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const a = ak(c);
  c.bg(pal.bg);
  const m = bk(c, { tall: 6, port: 7, sq: 6 }) * u;
  const days = parts(lab(k, 'days', 'Mon|Tue|Wed|Thu|Fri'));
  const subj = k.items ?? ['Math', 'English', 'Science', 'Art', 'History', 'Music', 'P.E.', 'Reading'];
  const periods = Number(lab(k, 'periods', a === 'sq' ? '5' : '7'));
  const times = parts(lab(k, 'times', '8:00|9:00|10:00|11:00|12:30|1:30|2:30'));
  const head = st(c, m, W - 2 * m, m, m + bk(c, { tall: 26, port: 20, sq: 18 }) * u, [
    { s: k.kicker, size: 3 * u, color: on(pal.accent, pal.bg, 3.2), role: 'label', name: 'Kicker', lines: 1, fx: 'fade' },
    { s: k.head, size: bk(c, { tall: 10, port: 9, sq: 7 }) * u, color: pal.ink, face: hf(k, KF.rubik), name: 'Headline', lines: 2, gap: 1 },
    { s: k.name, size: 3 * u, color: pal.muted, name: 'Student', lines: 1, gap: 1 },
  ], { align: 'left', anchor: 'middle', t0: 200 });
  const gy = head.bottom + 3 * u, gh = H - gy - m - 4 * u, gx = m, gw = W - 2 * m;
  const tc = gw * 0.16, dc = (gw - tc) / days.length, hr = Math.min(gh / (periods + 1), bk(c, { tall: 15, port: 15, sq: 14 }) * u);
  const hdr = c.rect(gx, gy, gw, hr, pal.accent, 'Header row', { radius: 1 * u });
  an(hdr, E('wipe', 400, 600));
  const tints = [pal.accent2, mix(pal.accent, '#ffffff', 0.75), pal.deco, mix(pal.accent2, '#ffffff', 0.5)];
  const cells: Obj[] = [];
  days.forEach((d, i) => cells.push(T(c, d, gx + tc + i * dc, gy + hr * 0.25, dc, hr * 0.42, on(pal.onAccent, pal.accent, 4.6), { name: `Day ${i + 1}`, role: 'label', align: 'center', lines: 1 })));
  for (let p = 0; p < periods; p++) {
    const y = gy + hr * (p + 1);
    cells.push(T(c, times[p] ?? '', gx, y + hr * 0.28, tc - 1 * u, hr * 0.36, pal.muted, { name: `Time ${p + 1}`, align: 'left', lines: 1 }));
    days.forEach((_, i) => {
      const s = subj[(p * 3 + i * 2) % subj.length]!;
      const bg = tints[(p + i) % tints.length]!;
      cells.push(c.rect(gx + tc + i * dc + 0.4 * u, y + 0.4 * u, dc - 0.8 * u, hr - 0.8 * u, bg, `Cell ${p + 1}-${i + 1}`, { radius: 0.8 * u }));
      cells.push(T(c, s, gx + tc + i * dc + 1 * u, y + hr * 0.3, dc - 2 * u, hr * 0.32, on(pal.ink, bg, 4.6), { name: `Subject ${p + 1}-${i + 1}`, align: 'center', lines: 1 }));
    });
  }
  cells.forEach((o, i) => an(o, E('fade', 600 + Math.min(1600, i * 25), 400)));
  ft(c, k, m, W - 2 * m, H - m - 1.5 * u, bk(c, { tall: 2.6, port: 2, sq: 2.4 }) * u, pal.muted, 'left', 2400);
  fin(c, k, 7500);
}
void ([rrect, hole, disc, rotAll, shift, lt] as unknown[]); void ([] as Pt[]);
