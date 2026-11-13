/**
 * W6-J quote cards (1080 x 1080 and 1080 x 1920 story): editorial serif with drawn marks, arch photo, bold type with
 * squiggle, open book, gilded double frame, postage stamp with drawn landscape, frosted glass on mesh, giant brutal
 * marks, minimal sun and horizon, polaroid with handwriting. Every composition adapts square / story.
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Obj } from '@art/schema';
import {
  E, an, loop, withAlpha, mix, NONE, ak, sj, gj, bj, tt, rich, bt, end, grain, hair, badge, pic, mesh, push, on,
  lbl, deep, dots, qmarkD, perfD, hillD, laurel, spark, archM, ribbon, type Pt,
} from './w6j-kit.ts';

const n1 = (v: number) => (Math.round(v * 10) / 10).toString();
/** Author line "— Name" + optional source under it. */
function author(c: Ctx, s: ReturnType<typeof sj>, k: Copy, x: number, y: number, w: number, col: string, mut: string, align: 'left' | 'center' | 'right' = 'left', delay = 1400) {
  const a = tt(c, k.author ? `— ${k.author}` : undefined, { x, y, w, size: 2.8, face: { ...s.y.b, weight: 700 }, color: col, name: 'Author', align, lines: 1 });
  const b = tt(c, k.note, { x, y: bt(a, y) + 0.6 * c.u, w, size: 2.3, face: s.y.l, color: mut, name: 'Source', align, lines: 1 });
  an([a, b].filter(Boolean) as Obj[], E('fade', delay, 500));
  return bt(b ?? a, y);
}

/** Editorial: drawn quote marks, big italic serif quote, rule, author, handle. */
export function q6Serif(c: Ctx, k: Copy) {
  const s = sj(c, k), { t } = s, { W, H, u } = c, g = gj(c, 9);
  c.bg(t.bg);
  an(grain(c, t.ink, 1200, 0.05), E('fade', 0, 500));
  const mw = 16 * u, mh = 10 * u, fy = g.bot - 10 * u;
  const q = rich(c, k.quote, { x: g.M, y: 0, w: g.w, size: bj(g, 9.4, 9.4, 10), face: s.y.i, color: t.ink, name: 'Quote', lines: g.story ? 9 : 6, maxH: fy - 24 * u - g.top }, { color: push(t.accent, t.bg, 3), face: s.y.h });
  const blockH = mh + 4 * u + (q?.h ?? 0) + 5 * u + 10 * u;
  const my = Math.max(g.top, g.top + (fy - g.top - blockH) / 2);
  an(c.path(g.M, my, mw, mh, qmarkD(mw, mh), push(t.accent, t.bg, 2), 'Quote mark'), E('pop', 100, 600));
  const qy = my + mh + 4 * u;
  if (q) q.y = Math.round(qy * 100) / 100;
  an(q, E('words', 400, 1600));
  const ry = bt(q, qy + 30 * u) + 5 * u;
  an(c.rect(g.M, ry, 10 * u, Math.max(2, 0.35 * u), t.accent, 'Author rule'), E('wipe', 1300, 500));
  author(c, s, k, g.M, ry + 3 * u, g.w, t.ink, t.muted);
  an(tt(c, k.handle, { x: g.M, y: g.bot - 3 * u, w: g.w, size: 2.3, face: s.y.l, color: t.muted, name: 'Handle', align: 'right', lines: 1 }), E('fade', 1700, 400));
  end(c, k, 7000);
}

/** Arch photo: photo in an arch window (top in story, right in square), quote and author beside / below it. */
export function q6Arch(c: Ctx, k: Copy) {
  const s = sj(c, k), { t } = s, { W, H, u } = c, g = gj(c, 8);
  c.bg(t.bg);
  const aw = g.story ? g.w * 0.72 : W * 0.4, ah = g.story ? H * 0.38 : H - 2 * g.M - 6 * u;
  const ax = g.story ? (W - aw) / 2 : W - g.M - aw, ay = g.story ? g.top + 4 * u : g.M + 3 * u;
  an(c.path(ax - 2 * u, ay - 2 * u, aw + 4 * u, ah + 4 * u, `M0 ${n1(ah + 4 * u)}V${n1(aw / 2 + 2 * u)}A${n1(aw / 2 + 2 * u)} ${n1(aw / 2 + 2 * u)} 0 0 1 ${n1(aw + 4 * u)} ${n1(aw / 2 + 2 * u)}V${n1(ah + 4 * u)}Z`, NONE, 'Arch outline', { stroke: { c: withAlpha(t.accent, 0.7), w: Math.max(2, 0.2 * u) } }), E('fade', 200, 800));
  an(pic(c, k, 0, ax, ay, aw, ah, { mask: archM(aw, ah), name: 'Arch photo' }), E('rise', 300, 900));
  const tx = g.M, tw = g.story ? g.w : ax - g.M - 6 * u, ty = g.story ? ay + ah + 6 * u : g.M + 4 * u, tb = g.story ? g.bot - 4 * u : H - g.M;
  const kick = tt(c, k.kicker, { x: tx, y: ty, w: tw, size: 2.4, face: s.y.l, color: ak(s), name: 'Kicker', align: g.story ? 'center' : 'left', lines: 1 });
  an(kick, E('fade', 500, 400));
  const q = rich(c, k.quote, { x: tx, y: bt(kick, ty) + 3 * u, w: tw, size: bj(g, 6.4, 6.4, 7.4), face: s.y.h, color: t.ink, name: 'Quote', align: g.story ? 'center' : 'left', lines: 7, maxH: tb - 14 * u - (bt(kick, ty) + 3 * u) }, { color: push(t.accent, t.bg, 3), face: s.y.i });
  an(q, E('rise', 700, 800));
  author(c, s, k, tx, bt(q, ty + 30 * u) + 4 * u, tw, t.ink, t.muted, g.story ? 'center' : 'left');
  end(c, k, 7000);
}

/** Bold type: oversized grotesk quote, accent words, squiggle under it, a "reminder" pill and handle. */
export function q6Bold(c: Ctx, k: Copy) {
  const s = sj(c, k), { t } = s, { W, H, u } = c, g = gj(c, 8);
  c.bg(t.bg);
  an(c.path(0, 0, W, H, dots(W, H, 4 * u, 0.25 * u), withAlpha(t.ink, 0.1), 'Dot grid'), E('fade', 0, 500));
  const pl = badge(c, s, k.kicker, g.M, g.top, { bg: t.ink });
  an(pl, E('pop', 100, 500));
  const q = rich(c, k.quote, { x: g.M, y: 0, w: g.w, size: bj(g, 9.6, 9.6, 11), face: s.y.h, color: t.ink, name: 'Quote', lines: g.story ? 8 : 5, maxH: g.bot - g.top - 30 * u }, { color: push(t.accent, t.bg, 3), face: s.y.i });
  if (q) q.y = Math.round((g.top + (g.bot - g.top - q.h) / 2 - 2 * u) * 100) / 100;
  an(q, E('words-rise', 400, 1400));
  if (q) {
    const ww = Math.min(q.w * 0.4, 34 * u), amp = 1 * u, th = Math.max(3, 0.7 * u), pts: Pt[] = [];
    for (let i = 0; i <= 40; i++) pts.push([(i / 40) * ww, amp + Math.sin((i / 40) * Math.PI * 6) * amp + th / 2]);
    an(c.path(g.M, q.y + q.h + 2 * u, ww, 2 * amp + th, ribbon(pts, th), t.accent, 'Squiggle'), E('wipe', 1500, 600));
  }
  author(c, s, k, g.M, g.bot - 7 * u, g.w * 0.7, t.ink, t.muted, 'left', 1700);
  an(c.path(W - g.M - 7 * u, g.bot - 7 * u, 7 * u, 7 * u, spark(7 * u), t.accent, 'Sparkle'), E('pop', 1800, 500), loop('spin', 9000));
  end(c, k, 7000);
}

/** Open book: two pages with a soft spine shadow, quote on the right page, chapter label and page numbers. */
export function q6Book(c: Ctx, k: Copy) {
  const s = sj(c, k), { t } = s, { W, H, u } = c, g = gj(c, 6);
  c.bg(t.bg);
  an(grain(c, t.ink, 900, 0.06), E('fade', 0, 500));
  const bw = g.w, bh = g.story ? H * 0.5 : H * 0.66, bx = g.M, by = g.story ? (H - bh) / 2 - 2 * u : (H - bh) / 2 + 3 * u;
  const pw = bw / 2, paper = '#fbf7ee', ink = '#2a241d', mut = '#6b5f50';
  an(c.rect(bx - 1.2 * u, by + 1.4 * u, bw + 2.4 * u, bh, mix(t.accent, '#000000', 0.25), 'Book cover', { radius: 1.2 * u }), E('rise', 100, 700));
  const lp = `M0 ${n1(1.6 * u)}Q${n1(pw * 0.5)} 0 ${n1(pw)} ${n1(1.6 * u)}V${n1(bh)}Q${n1(pw * 0.5)} ${n1(bh - 1.6 * u)} 0 ${n1(bh)}Z`;
  const rp = `M0 ${n1(1.6 * u)}Q${n1(pw * 0.5)} 0 ${n1(pw)} ${n1(1.6 * u)}V${n1(bh)}Q${n1(pw * 0.5)} ${n1(bh - 1.6 * u)} 0 ${n1(bh)}Z`;
  an(c.path(bx, by, pw, bh, lp, paper, 'Left page'), E('rise', 200, 700));
  an(c.path(bx + pw, by, pw, bh, rp, paper, 'Right page'), E('rise', 200, 700));
  an(c.rect(bx + pw - 3 * u, by, 6 * u, bh, { t: 'linear', angle: 90, stops: [{ o: 0, c: withAlpha('#000000', 0) }, { o: 0.5, c: withAlpha('#000000', 0.16) }, { o: 1, c: withAlpha('#000000', 0) }] }, 'Spine shadow'), E('fade', 300, 600));
  const P = 4.5 * u;
  const lines: Obj[] = [];
  for (let i = 0; i < Math.floor((bh - 2 * P - 10 * u) / (3.4 * u)); i++) lines.push(c.rect(bx + P, by + P + 8 * u + i * 3.4 * u, (pw - 2 * P) * (i % 5 === 4 ? 0.6 : 1), Math.max(1.5, 0.5 * u), withAlpha(ink, 0.12), `Text line ${i + 1}`, { radius: 0.25 * u }));
  an(lines, E('fade', 500, 600));
  an(tt(c, k.kicker, { x: bx + P, y: by + P, w: pw - 2 * P, size: 2.3, face: s.y.l, color: mut, name: 'Chapter', lines: 1 }), E('fade', 500, 400));
  const qx = bx + pw + P, qw = pw - 2 * P;
  const q = rich(c, k.quote, { x: qx, y: by + P + 2 * u, w: qw, size: bj(g, 4.6, 4.6, 5), face: s.y.i, color: ink, name: 'Quote', lines: 9, maxH: bh - 2 * P - 14 * u }, { color: push(t.accent, paper, 3), face: s.y.h });
  an(q, E('fade', 800, 900));
  author(c, s, k, qx, bt(q, by + 20 * u) + 2.4 * u, qw, ink, mut, 'left', 1500);
  an(tt(c, lbl(k, 'pages', '42'), { x: bx + P, y: by + bh - P - 1 * u, w: 10 * u, size: 2.3, face: s.y.b, color: mut, name: 'Page left', lines: 1 }), E('fade', 900, 400));
  an(tt(c, String(Number(lbl(k, 'pages', '42')) + 1), { x: bx + bw - P - 10 * u, y: by + bh - P - 1 * u, w: 10 * u, size: 2.3, face: s.y.b, color: mut, name: 'Page right', align: 'right', lines: 1 }), E('fade', 900, 400));
  const capY = by + bh + 6 * u;
  if (capY + 6 * u < g.bot) an(tt(c, k.handle, { x: g.M, y: capY, w: g.w, size: 2.4, face: s.y.l, color: on(t.bg, t.muted), name: 'Handle', align: 'center', lines: 1 }), E('fade', 1700, 400));
  if (g.story) an(tt(c, k.head, { x: g.M, y: g.top + 2 * u, w: g.w, size: 6, face: s.y.h, color: t.ink, name: 'Title', align: 'center', lines: 2, maxH: by - g.top - 6 * u }), E('rise', 200, 700));
  end(c, k, 7000);
}

/** Gilded frame: double frame with corner laurels, centred serif quote, small caps author. */
export function q6Frame(c: Ctx, k: Copy) {
  const s = sj(c, k), { t } = s, { W, H, u } = c, g = gj(c, 6);
  c.bg(t.bg);
  const gold = t.accent;
  const o = g.M, o2 = g.M + 2 * u;
  an(c.rect(o, o, W - 2 * o, H - 2 * o, NONE, 'Outer frame', { stroke: { c: gold, w: Math.max(2, 0.35 * u) } }), E('fade', 0, 800));
  an(c.rect(o2, o2, W - 2 * o2, H - 2 * o2, NONE, 'Inner frame', { stroke: { c: withAlpha(gold, 0.6), w: Math.max(1.5, 0.15 * u) } }), E('fade', 100, 800));
  const D2 = 8 * u;
  for (const [x, y, n] of [[o2 + 2 * u, o2 + 2 * u, 'TL'], [W - o2 - 2 * u - D2, o2 + 2 * u, 'TR'], [o2 + 2 * u, H - o2 - 2 * u - D2, 'BL'], [W - o2 - 2 * u - D2, H - o2 - 2 * u - D2, 'BR']] as const)
    an(c.path(x, y, D2, D2, spark(D2, 0.1), withAlpha(gold, 0.8), `Corner ${n}`), E('pop', 400, 500));
  const ix = o2 + 9 * u, iw = W - 2 * ix;
  const kick = tt(c, k.kicker, { x: ix, y: 0, w: iw, size: 2.4, face: s.y.l, color: ak(s), name: 'Kicker', align: 'center', lines: 1 });
  const q = rich(c, k.quote, { x: ix, y: 0, w: iw, size: bj(g, 7, 7, 7.4), face: s.y.h, color: t.ink, name: 'Quote', align: 'center', lines: g.story ? 9 : 6, maxH: H - 2 * o2 - 50 * u }, { color: push(t.accent, t.bg, 3), face: s.y.i });
  const tot = (kick?.h ?? 0) + 3 * u + (q?.h ?? 0) + 14 * u;
  let y = (H - tot) / 2 + 2 * u;
  if (kick) { kick.y = Math.round(y * 100) / 100; y += kick.h + 3 * u; an(kick, E('fade', 500, 500)); }
  if (q) { q.y = Math.round(y * 100) / 100; y += q.h + 4 * u; an(q, E('fade', 700, 1000)); }
  an(c.rect(W / 2 - 3 * u, y, 6 * u, Math.max(2, 0.25 * u), gold, 'Divider'), E('wipe', 1300, 500));
  author(c, s, k, ix, y + 3 * u, iw, t.ink, t.muted, 'center');
  end(c, k, 7500);
}

/** Postage stamp: perforated stamp with a drawn landscape and value, quote set beneath, postmark rings. */
export function q6Stamp(c: Ctx, k: Copy) {
  const s = sj(c, k), { t } = s, { W, H, u } = c, g = gj(c, 8);
  c.bg(t.bg);
  const sw = g.story ? g.w * 0.84 : W * 0.42, sh = sw * 1.2, sx = g.story ? (W - sw) / 2 : g.M, sy = g.story ? g.top + 4 * u : g.M;
  const P = 2.6 * u, paper = '#fffaf0';
  const st: Obj[] = [];
  st.push(c.rect(sx, sy, sw, sh, paper, 'Stamp paper', { shadow: { c: withAlpha('#000000', 0.15), x: 0, y: 0.8 * u, blur: 2.4 * u } }));
  st.push(c.path(sx, sy, sw, sh, perfD(sw, sh, 0.9 * u, 2.6 * u), t.bg, 'Perforation'));
  const ix = sx + P, iy = sy + P, iw = sw - 2 * P, ih = sh - 2 * P - 7 * u;
  st.push(c.rect(ix, iy, iw, ih, mix(t.accent2, '#ffffff', 0.35), 'Stamp sky'));
  st.push(c.circle(ix + iw * 0.68, iy + ih * 0.36, iw * 0.14, mix(t.accent, '#ffffff', 0.15), 'Stamp sun'));
  st.push(c.path(ix, iy + ih * 0.45, iw, ih * 0.55, hillD(iw, ih * 0.55, ih * 0.08, 1.2, 0.4), mix(t.accent, '#000000', 0.1), 'Far hills'));
  st.push(c.path(ix, iy + ih * 0.62, iw, ih * 0.38, hillD(iw, ih * 0.38, ih * 0.06, 0.8, 2.1), mix(t.accent, '#000000', 0.35), 'Near hills'));
  an(st, E('drop', 100, 800));
  const val = tt(c, lbl(k, 'value', '2c'), { x: ix, y: iy + ih + 1.6 * u, w: iw * 0.4, size: 3, face: s.y.h, color: '#2a241d', name: 'Stamp value', lines: 1 });
  const cap = tt(c, k.kicker, { x: ix + iw * 0.4, y: iy + ih + 2 * u, w: iw * 0.6, size: 2.3, face: s.y.l, color: '#5a5045', name: 'Stamp caption', align: 'right', lines: 1 });
  an([val, cap].filter(Boolean) as Obj[], E('drop', 100, 800));
  const R = sw * 0.3, pmx = sx + sw - R * 0.4, pmy = sy + sh - R * 0.5;
  an([c.circle(pmx, pmy, R, NONE, 'Postmark ring', { stroke: { c: withAlpha(t.ink, 0.35), w: Math.max(2, 0.25 * u) } }), c.circle(pmx, pmy, R * 0.78, NONE, 'Postmark ring 2', { stroke: { c: withAlpha(t.ink, 0.35), w: Math.max(1.5, 0.15 * u) } })], E('fade', 900, 600));
  const tx = g.story ? g.M : sx + sw + 7 * u, tw = g.story ? g.w : W - g.M - tx, ty = g.story ? sy + sh + 10 * u : g.M + 2 * u;
  const q = rich(c, k.quote, { x: tx, y: ty, w: tw, size: bj(g, 6, 6, 7), face: s.y.h, color: t.ink, name: 'Quote', align: g.story ? 'center' : 'left', lines: 8, maxH: (g.story ? g.bot - 12 * u : sy + sh) - ty }, { color: push(t.accent, t.bg, 3), face: s.y.i });
  an(q, E('rise', 600, 800));
  if (!g.story && q && q.y + q.h < sy + sh) q.y = Math.round((sy + (sh - q.h) / 2 - 4 * u) * 100) / 100;
  author(c, s, k, tx, bt(q, ty + 20 * u) + 3 * u, tw, t.ink, t.muted, g.story ? 'center' : 'left');
  if (!g.story) an(tt(c, k.handle, { x: g.M, y: H - g.M - 3 * u, w: g.w, size: 2.4, face: s.y.l, color: t.muted, name: 'Handle', lines: 1 }), E('fade', 1700, 400));
  end(c, k, 7000);
}

/** Frosted glass: gradient mesh, glass card with quote, author chip row. */
export function q6Glass(c: Ctx, k: Copy) {
  const s = sj(c, k), { t } = s, { W, H, u } = c, g = gj(c, 8);
  c.bg(t.bg);
  an(mesh(c, [t.accent, t.accent2, mix(t.accent, '#ffffff', 0.3)], g.story ? [[0.1, 0.15, 0.6], [0.9, 0.4, 0.55], [0.3, 0.85, 0.6], [0.9, 0.95, 0.4]] : undefined).map((m) => { m.opacity = 0.85; return m; }), E('fade', 0, 1000));
  const cw = g.w, ch = g.story ? H * 0.56 : H * 0.7, cx = g.M, cy = (H - ch) / 2;
  const glass = t.dark ? '#121212' : '#ffffff', ink = t.dark ? '#f5f5f2' : '#141414', mut = t.dark ? '#c8c8c4' : '#4a4a4a';
  an(c.rect(cx, cy, cw, ch, withAlpha(glass, 0.72), 'Glass card', { radius: 3.2 * u, stroke: { c: withAlpha('#ffffff', 0.55), w: Math.max(2, 0.18 * u) }, shadow: { c: withAlpha('#000000', 0.12), x: 0, y: 1 * u, blur: 4 * u } }), E('rise', 200, 900));
  const P = 6 * u;
  an(c.path(cx + P, cy + P, 10 * u, 6.2 * u, qmarkD(10 * u, 6.2 * u), push(t.accent, glass, 3), 'Quote mark'), E('pop', 500, 500));
  const q = rich(c, k.quote, { x: cx + P, y: cy + P + 10 * u, w: cw - 2 * P, size: bj(g, 7.2, 7.2, 8.4), face: s.y.h, color: ink, name: 'Quote', lines: 7, maxH: ch - 2 * P - 22 * u }, { color: push(t.accent, glass, 3), face: s.y.i });
  if (q) { const top = cy + P + 10 * u, bot = cy + ch - P - 9 * u; q.y = Math.round((top + Math.max(0, (bot - top - q.h) / 2)) * 100) / 100; }
  an(q, E('blur-in', 700, 900));
  author(c, s, k, cx + P, cy + ch - P - 7 * u, cw - 2 * P, ink, mut, 'left', 1500);
  an(tt(c, k.handle, { x: g.M, y: g.bot - 3 * u, w: g.w, size: 2.4, face: s.y.l, color: on(t.bg, t.ink), name: 'Handle', align: 'center', lines: 1, extra: { bgBox: { c: withAlpha(glass, 0.85), pad: 0.8 * u, radius: 0.8 * u } } }), E('fade', 1700, 400));
  end(c, k, 7000);
}

/** Giant marks: oversized accent quote marks, heavy sans quote at the bottom, mono author. */
export function q6Giant(c: Ctx, k: Copy) {
  const s = sj(c, k), { t } = s, { W, H, u } = c, g = gj(c, 7);
  const bg = deep(t.accent), ink = on(bg, '#ffffff');
  c.bg(bg);
  const mw = g.w * 0.6, mh = mw * 0.62;
  an(c.path(g.M - 2 * u, g.top - 2 * u, mw, mh, qmarkD(mw, mh), withAlpha(ink, 0.16), 'Giant quote mark'), E('drop', 0, 800));
  an(tt(c, k.kicker, { x: W / 2, y: g.top, w: W / 2 - g.M, size: 2.4, face: s.y.l, color: ink, name: 'Kicker', align: 'right', lines: 1 }), E('fade', 200, 400));
  const fy = g.bot - 8 * u;
  const q = rich(c, k.quote, { x: g.M, y: 0, w: g.w, size: bj(g, 8, 8, 9.4), face: s.y.h, color: ink, name: 'Quote', lines: g.story ? 8 : 5, maxH: fy - 4 * u - (g.top + mh * 0.7) }, { color: ink, face: s.y.i });
  if (q) q.y = Math.round((fy - 4 * u - q.h) * 100) / 100;
  an(q, E('mask-up', 500, 900));
  an(c.rect(g.M, fy - 1 * u, g.w, Math.max(2, 0.3 * u), ink, 'Rule'), E('wipe', 1200, 500));
  author(c, s, k, g.M, fy + 1.6 * u, g.w, ink, ink, 'left', 1400);
  end(c, k, 7000);
}

/** Minimal sun: soft sun disc over a horizon line, small centred quote, wide margins. */
export function q6Sun(c: Ctx, k: Copy) {
  const s = sj(c, k), { t } = s, { W, H, u } = c, g = gj(c, 12);
  c.bg({ t: 'linear', angle: 180, stops: [{ o: 0, c: t.bg }, { o: 1, c: t.bg2 }] });
  const hy = g.story ? H * 0.52 : H * 0.46, R = bj(g, 15, 15, 22) * u;
  an(c.circle(W / 2, hy - R * 0.25, R, { t: 'radial', cx: 0.5, cy: 0.4, r: 0.6, stops: [{ o: 0, c: mix(t.accent, '#ffffff', 0.25) }, { o: 1, c: t.accent }] }, 'Sun'), E('rise', 100, 1400), loop('breathe', 4000));
  an(c.rect(0, hy, W, H - hy, withAlpha(t.bg2, 0.96), 'Ground'), E('fade', 0, 500));
  for (let i = 0; i < 4; i++) an(c.rect(W / 2 - R * (1 - i * 0.2), hy + 1.8 * u + i * 1.6 * u, 2 * R * (1 - i * 0.2), Math.max(1.5, 0.22 * u), withAlpha(t.accent, 0.5 - i * 0.1), `Reflection ${i + 1}`, { radius: 0.2 * u }), E('wipe', 600 + i * 120, 500));
  an(c.rect(g.M, hy, g.w, Math.max(1.5, 0.15 * u), withAlpha(t.ink, 0.4), 'Horizon'), E('wipe', 300, 900));
  const qy = hy + 12 * u;
  const q = rich(c, k.quote, { x: g.M, y: qy, w: g.w, size: bj(g, 5.8, 5.8, 7), face: s.y.h, color: t.ink, name: 'Quote', align: 'center', lines: 6, maxH: g.bot - 12 * u - qy }, { color: push(t.accent, t.bg2, 3), face: s.y.i });
  an(q, E('fade', 900, 1100));
  author(c, s, k, g.M, bt(q, qy + 12 * u) + 3 * u, g.w, t.ink, t.muted, 'center', 1600);
  an(tt(c, k.kicker, { x: g.M, y: g.top, w: g.w, size: 2.3, face: s.y.l, color: on(t.bg, t.muted), name: 'Kicker', align: 'center', lines: 1 }), E('fade', 300, 500));
  end(c, k, 8000);
}

/** Polaroid: slightly turned photo print with tape and a handwritten caption, quote typed below / beside. */
export function q6Polaroid(c: Ctx, k: Copy) {
  const s = sj(c, k), { t } = s, { W, H, u } = c, g = gj(c, 8);
  c.bg(t.bg);
  an(grain(c, t.ink, 1000, 0.05), E('fade', 0, 500));
  const pw = g.story ? g.w * 0.8 : W * 0.46, ph = pw * 1.18, px = g.story ? (W - pw) / 2 : g.M, py = g.story ? g.top + 4 * u : (H - ph) / 2;
  const rot = -3;
  const pol: Obj[] = [];
  pol.push(c.rect(px, py, pw, ph, '#fdfcf8', 'Print', { rot, shadow: { c: withAlpha('#000000', 0.2), x: 0.4 * u, y: 1 * u, blur: 3 * u } }));
  const P = pw * 0.06;
  const ph0 = pic(c, k, 0, px + P, py + P, pw - 2 * P, pw - 2 * P, { name: 'Print photo' });
  (ph0 as { rot: number }).rot = rot;
  pol.push(ph0);
  const capT = tt(c, k.kicker, { x: px + P, y: py + pw - P + 1.6 * u, w: pw - 2 * P, size: 4.4, face: s.y.s, color: '#2b2b33', name: 'Handwritten caption', align: 'center', lines: 1, extra: { rot } });
  if (capT) { capT.y = Math.round((py + pw + (ph - pw - capT.h) / 2 - P * 0.3) * 100) / 100; pol.push(capT); c.overlapOk.add(capT.id); }
  pol.push(c.rect(px + pw / 2 - 7 * u, py - 2 * u, 14 * u, 4.4 * u, withAlpha(mix(t.accent, '#ffffff', 0.4), 0.75), 'Tape', { rot: 4 }));
  an(pol, E('drop', 100, 900));
  const tx = g.story ? g.M : px + pw + 7 * u, tw = g.story ? g.w : W - g.M - tx, ty = g.story ? py + ph + 9 * u : g.M + 4 * u, tb = g.story ? g.bot - 10 * u : H - g.M - 12 * u;
  const q = rich(c, k.quote, { x: tx, y: ty, w: tw, size: bj(g, 5.8, 5.8, 6.6), face: s.y.h, color: t.ink, name: 'Quote', align: g.story ? 'center' : 'left', lines: 8, maxH: tb - ty }, { color: push(t.accent, t.bg, 3), face: s.y.i });
  if (q && !g.story) q.y = Math.round(((H - q.h) / 2 - 4 * u) * 100) / 100;
  an(q, E('fade', 800, 900));
  author(c, s, k, tx, bt(q, ty) + 3 * u, tw, t.ink, t.muted, g.story ? 'center' : 'left');
  end(c, k, 7000);
}
void hair; void dots; void laurel;
