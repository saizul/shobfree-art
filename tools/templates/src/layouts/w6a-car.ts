/**
 * W6-A carousels (multi-page, 5–8 slides; 4:5, 1:1 and LinkedIn square): editorial magazine, Swiss index,
 * seamless panorama (one wave and ring crossing every slide edge), data report, arch luxe, numbered tips,
 * brutalist, brand-story timeline, quote series, checklist guide. Slides come from `k.slides`
 * (title = cover, bullets / stats / quote / split = inner, end = call to action). Original compositions.
 */
import type { Ctx } from '../kit.ts';
import type { Copy, Slide } from '../copy.ts';
import type { Obj } from '@art/schema';
import {
  E, an, loop, mix, withAlpha, circ, poly, NONE, ak, geo, by, sty, on, grad, grain, mesh, hair, vhair, tt, lockup, block, btn, end, pic,
  chrome6, swipe6, archM, seal, type St, type O,
} from './w6a-kit.ts';

type R = (c: Ctx, s: St, k: Copy, sl: Slide, i: number, n: number, g: O) => void;
function deck(c: Ctx, k: Copy, render: R, ms = 6000, tr: { type: string; ms: number } = { type: 'slide', ms: 600 }) {
  const s = sty(c, k), sl = k.slides ?? [];
  sl.forEach((x, i) => { if (i) c.newPage(`Slide ${i + 1}`); else c.page.name = 'Slide 1'; render(c, s, k, x, i, sl.length, geo(c, 7)); });
  end(c, k, ms, tr);
}
const split = (x: string | undefined) => (x ?? '').split('|').map((p) => p.trim());

/** Bulleted list (numbered or ticked) inside [y0, y1]; returns bottom. */
function list(c: Ctx, s: St, items: string[], x: number, w: number, y0: number, y1: number, o: { color: string; mark: string; num?: boolean; size?: number; delay?: number; rule?: string }) {
  const u = c.u, n = items.length || 1, step = Math.min(14 * u, (y1 - y0) / n);
  let y = y0;
  items.forEach((it, i) => {
    const parts: Obj[] = [];
    if (o.num) parts.push(...[tt(c, String(i + 1).padStart(2, '0'), { x, y: y + 0.2 * u, w: 7 * u, size: 2.8, face: s.y.l, color: o.mark, name: `Item number ${i + 1}`, lines: 1 })!]);
    else parts.push(c.circle(x + 1 * u, y + 1.9 * u, 0.9 * u, o.mark, `Item mark ${i + 1}`));
    const tx0 = tt(c, it, { x: x + (o.num ? 8 * u : 3.6 * u), y, w: w - (o.num ? 8 * u : 3.6 * u), size: o.size ?? 3.2, face: s.y.b, color: o.color, name: `Item ${i + 1}`, lines: 3, maxH: step - 2 * u });
    if (tx0) parts.push(tx0);
    if (o.rule) parts.push(hair(c, x, y + step - 1.4 * u, w, o.rule, `Item rule ${i + 1}`));
    an(parts, E('fade', (o.delay ?? 500) + i * 180, 500));
    y += step;
  });
  return y;
}

/* 1. editorial magazine */
const magR: R = (c, s, k, sl, i, n, g) => {
  const { t } = s, { W, H, u } = c;
  if (sl.kind === 'title') {
    c.bg(t.bg);
    an(pic(c, k, 0, 0, 0, W, H, { name: 'Cover photo' }), E('fade', 0, 900));
    an(c.rect(0, H * 0.4, W, H * 0.6, { t: 'linear', angle: 180, stops: [{ o: 0, c: withAlpha('#000000', 0) }, { o: 1, c: withAlpha('#000000', 0.85) }] }, 'Shade'), E('fade', 0, 500));
    an(tt(c, k.brand, { x: g.M, y: g.M, w: g.w, size: 2.6, face: s.y.l, color: '#ffffff', name: 'Masthead', lines: 1, extra: { bgBox: { c: withAlpha('#000000', 0.45), pad: 0.6 * u, radius: 0.3 * u } } }), E('fade', 200, 500));
    block(c, s, { kicker: k.kicker, head: sl.head, sub: sl.sub }, { x: g.M, w: g.w, y0: H * 0.45, y1: H - g.M - 8 * u, anchor: 'bottom', hs: by(g, 8.4, 9.6, 10), italicHead: true, hColor: '#ffffff', sColor: '#f2eee8', kColor: '#ffffff', lines: 4 });
    swipe6(c, s, 'Swipe to read', '#ffffff');
    return;
  }
  c.bg(i % 2 ? t.bg : t.bg2);
  const top = chrome6(c, s, i, n, { brand: k.brand });
  if (sl.kind === 'end') {
    block(c, s, { kicker: 'Thank you for reading', head: sl.head, sub: sl.sub }, { x: g.M, w: g.w, y0: top + 6 * u, y1: H - g.M - 14 * u, anchor: 'middle', align: 'center', hs: by(g, 8, 9, 9.6), italicHead: true, lines: 4 });
    btn(c, s, k.cta, W / 2, H - g.M - 11 * u, { anchor: 'center', delay: 1200 });
    return;
  }
  const num = tt(c, String(i).padStart(2, '0'), { x: g.M, y: top + 2 * u, w: g.w * 0.4, size: by(g, 18, 22, 22), face: s.y.h, color: ak(s, i % 2 ? t.bg : t.bg2, 3), name: 'Chapter number', lines: 1 });
  an(num, E('rise', 100, 700));
  const photo = i % 2 === 1 && (ph0(k));
  const pw = g.w * 0.46;
  if (photo) an(pic(c, k, i, W - g.M - pw, top + 2 * u, pw, pw * 1.25, { name: 'Chapter photo' }), E('fade', 200, 800));
  const ty0 = (num ? num.y + num.h : top) + 3 * u;
  const has = !!sl.items?.length;
  const pb = photo ? top + 2 * u + pw * 1.25 : 0;
  if (!has) {
    block(c, s, { head: sl.head, sub: sl.sub }, { x: g.M, w: g.w * 0.9, y0: Math.max(ty0, pb + 4 * u), y1: H - g.M - 4 * u, anchor: 'bottom', hs: by(g, 7.4, 8.4, 9), ss: 3.5, italicHead: true, lines: 4, delay: 300 });
    return;
  }
  const r = block(c, s, { head: sl.head, sub: sl.sub }, { x: g.M, w: photo ? g.w - pw - 5 * u : g.w, y0: ty0, y1: photo ? Math.max(ty0 + 30 * u, pb) : H * 0.55, hs: by(g, 6.4, 7.4, 7.8), ss: 3.4, lines: 4, delay: 300 });
  list(c, s, sl.items!, g.M, g.w, Math.max(r.bottom, pb) + 5 * u, H - g.M - 2 * u, { color: t.ink, mark: t.accent, rule: t.line, delay: 900, size: 3.6 });
};
const ph0 = (k: Copy) => !!k.labels?.ph && k.labels.ph !== 'none';
export function c6Mag(c: Ctx, k: Copy) { deck(c, k, magR, 6000, { type: 'push', ms: 600 }); }

/* 2. Swiss index */
const swissR: R = (c, s, k, sl, i, n, g) => {
  const { t } = s, { W, H, u } = c;
  c.bg(t.bg);
  const cw = g.w / 4;
  for (let j = 1; j < 4; j++) vhair(c, g.M + j * cw, g.M, H - 2 * g.M, withAlpha(t.ink, 0.1), `Column ${j}`, 0.1);
  an(tt(c, `${String(i + 1).padStart(2, '0')}`, { x: g.M, y: g.M, w: cw, size: 2.6, face: s.y.l, color: t.ink, name: 'Index', lines: 1 }), E('fade', 0, 400));
  an(tt(c, k.brand, { x: g.M + cw, y: g.M, w: cw * 2, size: 2.6, face: s.y.l, color: t.ink, name: 'Brand', lines: 1 }), E('fade', 0, 400));
  an(tt(c, `${i + 1}/${n}`, { x: g.M + cw * 3, y: g.M, w: cw, size: 2.6, face: s.y.l, color: t.ink, name: 'Count', align: 'right', lines: 1 }), E('fade', 0, 400));
  hair(c, g.M, g.M + 5 * u, g.w, t.ink, 'Top rule', 0.2);
  const sq = by(g, 14, 16, 16) * u;
  an(c.rect(g.M + cw * (i % 4), g.M + 9 * u, sq, sq, t.accent, 'Accent square'), E('pop', 300, 500));
  if (sl.kind === 'title' || sl.kind === 'end') {
    block(c, s, { head: sl.head, sub: sl.sub }, { x: g.M, w: g.w, y0: g.M + 12 * u + sq, y1: H - g.M - (sl.kind === 'end' ? 12 : 6) * u, anchor: 'bottom', hs: by(g, 11, 12.5, 13), lines: 4 });
    if (sl.kind === 'end') btn(c, s, k.cta, g.M, H - g.M - 8 * u, { radius: 0, delay: 1200 });
    else swipe6(c, s, 'Swipe', t.ink, H - g.M - 3 * u);
    return;
  }
  if (!sl.items?.length) {
    block(c, s, { head: sl.head, sub: sl.sub }, { x: g.M, w: g.w, y0: g.M + 13 * u + sq, y1: H - g.M - 2 * u, anchor: 'bottom', hs: by(g, 9.6, 11, 11.6), ss: 3.5, lines: 4 });
    return;
  }
  const r = block(c, s, { head: sl.head, sub: sl.sub }, { x: g.M, w: g.w, y0: g.M + 13 * u + sq, y1: H * 0.5, hs: by(g, 8.4, 9.6, 10), ss: 3.4, lines: 3 });
  list(c, s, sl.items, g.M + cw, g.w - cw, r.bottom + 5 * u, H - g.M, { color: t.ink, mark: t.accent, num: true, rule: withAlpha(t.ink, 0.2), delay: 900, size: 3.6 });
};
export function c6Swiss(c: Ctx, k: Copy) { deck(c, k, swissR, 5500); }

/* 3. seamless panorama */
const flowR: R = (c, s, k, sl, i, n, g) => {
  const { t } = s, { W, H, u } = c;
  c.bg(grad(t.bg, t.bg2, 180));
  // one continuous wave across every slide: sample its global x range for this slide
  const P = (X: number) => H * 0.7 + Math.sin(X / (W * 0.62)) * H * 0.07 + Math.sin(X / (W * 0.23)) * H * 0.02;
  const pts: [number, number][] = [];
  for (let x = 0; x <= W; x += W / 40) pts.push([x, P(i * W + x)]);
  an(c.path(0, 0, W, H, poly([...pts, [W, H], [0, H]]), withAlpha(t.accent, 0.85), 'Wave'), E('fade', 0, 600));
  const pts2 = pts.map(([x]) => [x, P(i * W + x + W * 0.4) + H * 0.06] as [number, number]);
  an(c.path(0, 0, W, H, poly([...pts2, [W, H], [0, H]]), t.accent2, 'Wave front'), E('fade', 0, 600));
  // a ring sitting on every slide edge (half on this slide, half on the next)
  const R0 = H * 0.1, ry = H * 0.86;
  if (i < n - 1) an(c.circle(W, ry, R0, NONE, 'Edge ring', { stroke: { c: t.bg, w: Math.max(3, 0.5 * u) } }), E('pop', 300, 600));
  if (i > 0) an(c.circle(0, ry, R0, NONE, 'Edge ring left', { stroke: { c: t.bg, w: Math.max(3, 0.5 * u) } }), E('pop', 300, 600));
  const top = chrome6(c, s, i, n, { brand: k.brand, col: t.muted });
  const yw = Math.min(...pts.map((p) => p[1])) - 4 * u;
  if (sl.kind === 'title') {
    block(c, s, { kicker: k.kicker, head: sl.head, sub: sl.sub }, { x: g.M, w: g.w * 0.8, y0: top + 6 * u, y1: yw, anchor: 'middle', hs: by(g, 8.4, 9.4, 10), lines: 4 });
    return;
  }
  if (sl.kind === 'end') {
    block(c, s, { head: sl.head, sub: sl.sub }, { x: g.M, w: g.w * 0.8, y0: top + 6 * u, y1: yw - 10 * u, anchor: 'middle', hs: by(g, 7.6, 8.4, 9), lines: 4 });
    btn(c, s, k.cta, g.M, yw - 8 * u, { delay: 1200 });
    return;
  }
  const big = tt(c, sl.stats?.[0]?.v ?? String(i).padStart(2, '0'), { x: g.M, y: top + 3 * u, w: g.w * 0.6, size: by(g, 16, 20, 20), face: s.y.h, color: ak(s, t.bg, 3), name: 'Big figure', lines: 1 });
  an(big, E('rise', 200, 600));
  block(c, s, { head: sl.head, sub: sl.sub ?? sl.stats?.[0]?.l }, { x: g.M, w: g.w * 0.82, y0: (big ? big.y + big.h : top) + 2 * u, y1: yw, hs: by(g, 7, 8.4, 8.8), ss: 3.4, lines: 4, delay: 400 });
};
export function c6Flow(c: Ctx, k: Copy) { deck(c, k, flowR, 6000, { type: 'slide', ms: 700 }); }

/* 4. data report */
const dataR: R = (c, s, k, sl, i, n, g) => {
  const { t } = s, { W, H, u } = c;
  c.bg(t.bg);
  const top = chrome6(c, s, i, n, { brand: k.brand });
  if (sl.kind === 'title' || sl.kind === 'end') {
    const r = block(c, s, { kicker: k.kicker, head: sl.head, sub: sl.sub }, { x: g.M, w: g.w, y0: top + 8 * u, y1: H * 0.6, hs: by(g, 8, 9, 9.6), lines: 4 });
    const vals = [0.3, 0.45, 0.4, 0.62, 0.7, 0.88];
    const bw = (g.w - 5 * 2 * u) / 6, base = H - g.M - 6 * u, hmax = base - r.bottom - 8 * u;
    vals.forEach((v, j) => an(c.rect(g.M + j * (bw + 2 * u), base - hmax * v, bw, hmax * v, j === 5 ? t.accent : mix(t.accent, t.bg, 0.7), `Bar ${j + 1}`, { radius: 0.6 * u }), E('rise', 600 + j * 90, 500)));
    if (sl.kind === 'end') btn(c, s, k.cta, g.M, r.bottom + 3 * u, { delay: 1400 });
    an(tt(c, sl.kind === 'end' ? k.web : 'Swipe for the numbers', { x: g.M, y: H - g.M - 3 * u, w: g.w, size: 2.3, face: s.y.l, color: t.muted, name: 'Footer', lines: 1 }), E('fade', 1300, 400));
    return;
  }
  const st = sl.stats ?? [];
  const r = block(c, s, { head: sl.head }, { x: g.M, w: g.w, y0: top + 4 * u, y1: H * 0.3, hs: by(g, 6, 6.8, 7.2), lines: 3 });
  if (st.length === 1) {
    const vals = [0.35, 0.5, 0.42, 0.66, 0.58, 0.8, 0.72, 0.95];
    const bw = (g.w - 7 * 1.6 * u) / 8, base = H - g.M - 7 * u, hm = H * 0.2;
    vals.forEach((f, j) => an(c.rect(g.M + j * (bw + 1.6 * u), base - hm * f, bw, hm * f, j === 7 ? t.accent : withAlpha(t.accent, 0.22), `Spark bar ${j + 1}`, { radius: 0.5 * u }), E('rise', 900 + j * 70, 500)));
    const v = tt(c, st[0]!.v, { x: g.M, y: Math.max(r.bottom + 6 * u, H * by(g, 0.3, 0.33, 0.33)), w: g.w, size: by(g, 24, 28, 28), face: s.y.h, color: ak(s, t.bg, 3), name: 'Figure', lines: 1 });
    an(v, E('rise', 500, 700));
    an(tt(c, st[0]!.l, { x: g.M, y: (v ? v.y + v.h : r.bottom) + 1 * u, w: g.w * 0.8, size: 3.2, face: s.y.b, color: t.ink, name: 'Figure label', lines: 3 }), E('fade', 800, 500));
  } else {
    const max = Math.max(...st.map((x) => parseFloat(x.v) || 0), 1);
    const y0 = r.bottom + 6 * u, rowH = Math.min(20 * u, (H - g.M - 8 * u - y0) / Math.max(1, st.length));
    st.forEach((x, j) => {
      const y = y0 + j * rowH, f = (parseFloat(x.v) || 0) / max;
      const a = tt(c, x.l, { x: g.M, y, w: g.w * 0.7, size: 3.3, face: s.y.b, color: t.ink, name: `Row label ${j + 1}`, lines: 1 });
      const b = tt(c, x.v, { x: g.M + g.w * 0.7, y, w: g.w * 0.3, size: 3.3, face: s.y.l, color: t.ink, name: `Row value ${j + 1}`, align: 'right', lines: 1 });
      const ty = y + 6 * u;
      const tr = c.rect(g.M, ty, g.w, 2.4 * u, withAlpha(t.ink, 0.08), `Track ${j + 1}`, { radius: 1.2 * u });
      const fl = c.rect(g.M, ty, Math.max(2.4 * u, g.w * f), 2.4 * u, j === 0 ? t.accent : mix(t.accent, t.bg, 0.4), `Fill ${j + 1}`, { radius: 1.2 * u });
      an([...(a ? [a] : []), ...(b ? [b] : []), tr], E('fade', 500 + j * 150, 400));
      an(fl, E('wipe', 700 + j * 150, 700));
    });
  }
  an(tt(c, sl.sub ?? 'Sample figures for illustration.', { x: g.M, y: H - g.M - 3 * u, w: g.w, size: 2.3, face: s.y.b, color: t.muted, name: 'Source', lines: 1 }), E('fade', 1400, 400));
};
export function c6Data(c: Ctx, k: Copy) { deck(c, k, dataR, 6000); }

/* 5. arch luxe */
const luxeR: R = (c, s, k, sl, i, n, g) => {
  const { t } = s, { W, H, u } = c;
  c.bg(t.bg);
  grain(c, t.ink, 500, 0.05);
  an(tt(c, k.brand, { x: g.M, y: g.M, w: g.w, size: 2.4, face: s.y.l, color: t.ink, name: 'Brand', align: 'center', lines: 1 }), E('fade', 0, 400));
  const aw = g.w * by(g, 0.5, 0.62, 0.64), ah = H * by(g, 0.5, 0.54, 0.52), ax = W / 2 - aw / 2, ay = g.M + 6 * u;
  if (sl.kind !== 'end') {
    an(c.path(ax - 1.6 * u, ay - 1.6 * u, aw + 3.2 * u, ah + 3.2 * u, `M0 ${ah + 3.2 * u}V${(aw + 3.2 * u) / 2}A${(aw + 3.2 * u) / 2} ${(aw + 3.2 * u) / 2} 0 0 1 ${aw + 3.2 * u} ${(aw + 3.2 * u) / 2}V${ah + 3.2 * u}Z`, NONE, 'Arch line', { stroke: { c: t.accent, w: Math.max(1.5, 0.15 * u) } }), E('fade', 300, 600));
    an(pic(c, k, i, ax, ay, aw, ah, { mask: archM(aw, ah), name: 'Arch photo' }), E('rise', 100, 800));
  }
  const y0 = sl.kind === 'end' ? H * 0.25 : ay + ah + 4 * u;
  const r = block(c, s, { kicker: sl.kind === 'title' ? k.kicker : sl.kind === 'end' ? undefined : `${String(i).padStart(2, '0')}`, head: sl.head, sub: sl.sub }, { x: g.M, w: g.w, y0, y1: H - g.M - (sl.kind === 'end' ? 16 : 7) * u, anchor: sl.kind === 'end' ? 'middle' : 'top', align: 'center', hs: by(g, 6.4, 8, 8.4), ss: 3.3, lines: 3 });
  void r;
  if (sl.kind === 'end') btn(c, s, k.cta, W / 2, H - g.M - 13 * u, { anchor: 'center', outline: true, color: t.ink, delay: 1200 });
  const dots: Obj[] = [];
  for (let j = 0; j < n; j++) dots.push(c.circle(W / 2 + (j - (n - 1) / 2) * 3 * u, H - g.M - 1 * u, j === i ? 0.8 * u : 0.5 * u, j === i ? t.accent : withAlpha(t.ink, 0.3), `Dot ${j + 1}`));
  an(dots, E('fade', 900, 400));
};
export function c6Luxe(c: Ctx, k: Copy) { deck(c, k, luxeR, 6000, { type: 'dissolve', ms: 700 }); }

/* 6. numbered tips */
const tipsR: R = (c, s, k, sl, i, n, g) => {
  const { t } = s, { W, H, u } = c;
  const alt = i % 2 === 1;
  const bg = sl.kind === 'title' || sl.kind === 'end' ? t.accent : alt ? t.bg2 : t.bg;
  c.bg(bg);
  const ink = on(bg, sl.kind === 'title' || sl.kind === 'end' ? t.onAccent : t.ink), acc = sl.kind === 'title' || sl.kind === 'end' ? ink : ak(s, bg, 3);
  const top = chrome6(c, s, i, n, { brand: k.brand, col: ink });
  if (sl.kind === 'title' || sl.kind === 'end') {
    const r = block(c, s, { kicker: sl.kind === 'title' ? k.kicker : undefined, head: sl.head, sub: sl.sub }, { x: g.M, w: g.w, y0: top + 6 * u, y1: H - g.M - 14 * u, anchor: 'middle', hs: by(g, 9.6, 11, 11.6), hColor: ink, sColor: ink, kColor: ink, lines: 4, bg });
    void r;
    if (sl.kind === 'end') btn(c, s, k.cta, g.M, H - g.M - 10 * u, { bg: ink, color: bg, delay: 1200 });
    else swipe6(c, s, 'Swipe for the tips', ink);
    return;
  }
  const num = tt(c, String(i), { x: g.M - 1 * u, y: top, w: g.w, size: by(g, 30, 36, 38), face: s.y.h, color: acc, name: 'Tip number', lines: 1 });
  an(num, E('pop', 100, 600));
  const has = !!sl.items?.length;
  const r = block(c, s, { head: sl.head, sub: sl.sub }, { x: g.M, w: g.w, y0: (num ? num.y + num.h : top) + 2 * u, y1: H - g.M - (has ? 26 : 4) * u, anchor: has ? 'top' : 'bottom', hs: has ? by(g, 6.6, 7.4, 7.8) : by(g, 8.6, 10, 10.6), ss: has ? 3.2 : 3.6, hColor: ink, sColor: ink, lines: 4, delay: 300 });
  if (sl.items?.length) {
    const y = r.bottom + 4 * u;
    an(c.rect(g.M, y, g.w, H - g.M - y, withAlpha(ink, 0.07), 'Example box', { radius: 1.6 * u }), E('rise', 800, 500));
    list(c, s, sl.items, g.M + 3 * u, g.w - 6 * u, y + 3 * u, H - g.M - 2 * u, { color: ink, mark: acc, size: 2.9, delay: 1000 });
  }
};
export function c6Tips(c: Ctx, k: Copy) { deck(c, k, tipsR, 5500, { type: 'push', ms: 500 }); }

/* 7. brutalist */
const brutR: R = (c, s, k, sl, i, n, g) => {
  const { t } = s, { W, H, u } = c;
  c.bg(t.bg);
  const bw = Math.max(4, 0.6 * u), hard = { c: t.ink, x: 1.4 * u, y: 1.4 * u, blur: 0 };
  const box = (x: number, y: number, w: number, h: number, fill: string, name: string) => c.rect(x, y, w, h, fill, name, { stroke: { c: t.ink, w: bw }, shadow: hard });
  an(box(g.M, g.M, g.w - 1.4 * u, 8 * u, t.ink, 'Header bar'), E('drop', 0, 400));
  an(tt(c, `${k.brand ?? ''}`, { x: g.M + 2.4 * u, y: g.M + 2.4 * u, w: g.w * 0.6, size: 2.6, face: s.y.l, color: on(t.ink, t.bg), name: 'Brand', lines: 1 }), E('fade', 100, 400));
  an(tt(c, `[${i + 1}/${n}]`, { x: g.M + g.w * 0.6, y: g.M + 2.4 * u, w: g.w * 0.4 - 4 * u, size: 2.6, face: s.y.l, color: on(t.ink, t.bg), name: 'Count', align: 'right', lines: 1 }), E('fade', 100, 400));
  const y0 = g.M + 13 * u, mainH = H * by(g, 0.5, 0.48, 0.48);
  const fill = sl.kind === 'title' || sl.kind === 'end' ? t.accent : t.surface;
  an(box(g.M, y0, g.w - 1.4 * u, mainH, fill, 'Main box'), E('rise', 200, 500));
  block(c, s, { head: sl.head, sub: sl.kind === 'title' || sl.kind === 'end' ? undefined : sl.sub }, { x: g.M + 4 * u, w: g.w - 9.4 * u, y0: y0 + 4 * u, y1: y0 + mainH - 4 * u, anchor: 'bottom', hs: by(g, 8, 9, 9.4), hColor: on(fill, t.ink), sColor: on(fill, t.ink), lines: 4, bg: fill });
  const ly = y0 + mainH + 5 * u, lh = H - g.M - ly - 1.4 * u;
  if (sl.kind === 'end' || sl.kind === 'title') {
    an(box(g.M, ly, g.w - 1.4 * u, lh, t.ink, 'Lower box'), E('rise', 500, 500));
    an(tt(c, sl.kind === 'end' ? `> ${k.cta ?? ''}` : `> ${sl.sub ?? 'swipe'}`, { x: g.M + 3 * u, y: ly + 3 * u, w: g.w - 8 * u, size: 3.4, face: s.y.l, color: on(t.ink, t.bg), name: 'Prompt', lines: 3, maxH: lh - 6 * u }), E('typewriter', 800, 900));
    return;
  }
  an(box(g.M, ly, g.w - 1.4 * u, lh, t.surface, 'List box'), E('rise', 500, 500));
  let y = ly + 3 * u;
  const lines = sl.items?.length ? sl.items : sl.sub ? [sl.sub] : [];
  lines.slice(0, 4).forEach((it, j) => {
    const o = tt(c, `> ${it}`, { x: g.M + 3 * u, y, w: g.w - 8 * u, size: sl.items?.length ? 2.9 : 3.8, face: s.y.l, color: on(t.surface, t.ink), name: `Item ${j + 1}`, lines: 2, maxH: ly + lh - y - 2 * u });
    if (o) { an(o, E('fade', 900 + j * 150, 400)); y = o.y + o.h + 1.6 * u; }
  });
};
export function c6Brutal(c: Ctx, k: Copy) { deck(c, k, brutR, 5500, { type: 'wipe', ms: 500 }); }

/* 8. brand story timeline (line continues across slides) */
const storyR: R = (c, s, k, sl, i, n, g) => {
  const { t } = s, { W, H, u } = c;
  c.bg(t.bg);
  const ly = H * 0.56;
  an(c.rect(i === 0 ? W * 0.5 : 0, ly - 0.25 * u, i === n - 1 ? W * 0.5 : (i === 0 ? W * 0.5 : W), 0.5 * u, t.accent, 'Timeline'), E('wipe', 0, 800));
  const top = chrome6(c, s, i, n, { brand: k.brand });
  if (sl.kind === 'title' || sl.kind === 'end') {
    block(c, s, { kicker: sl.kind === 'title' ? k.kicker : undefined, head: sl.head }, { x: g.M, w: g.w, y0: top + 4 * u, y1: ly - 8 * u, anchor: 'bottom', hs: by(g, 8, 9, 9.6), lines: 3 });
    an(c.circle(W * 0.5, ly, 2.4 * u, t.accent, 'Start dot'), E('pop', 500, 400));
    an(tt(c, sl.sub, { x: g.M, y: ly + 6 * u, w: g.w, size: 3, face: s.y.b, color: t.muted, name: 'Subheading', lines: 3 }), E('fade', 800, 500));
    if (sl.kind === 'end') btn(c, s, k.cta, g.M, H - g.M - 8 * u, { delay: 1200 });
    else swipe6(c, s, 'Our story', t.muted);
    return;
  }
  const yr = sl.stats?.[0]?.v ?? '';
  an(c.circle(W / 2, ly, 3 * u, t.bg, 'Year node', { stroke: { c: t.accent, w: Math.max(3, 0.5 * u) } }), E('pop', 300, 500));
  const y = tt(c, yr, { x: g.M, y: ly - 6 * u - by(g, 16, 18, 18) * u, w: g.w, size: by(g, 14, 16, 16), face: s.y.h, color: ak(s, t.bg, 3), name: 'Year', align: 'center', lines: 1 });
  an(y, E('rise', 200, 600));
  const ph = ph0(k);
  if (ph) an(pic(c, k, i, W / 2 - g.w * 0.3, top + 2 * u, g.w * 0.6, Math.max(10 * u, (y ? y.y : ly) - top - 3 * u), { radius: 1.6 * u, name: 'Story photo' }), E('fade', 100, 700));
  block(c, s, { head: sl.head, sub: sl.sub }, { x: g.M, w: g.w, y0: ly + 7 * u, y1: H - g.M - 2 * u, anchor: 'middle', align: 'center', hs: by(g, 7, 8.4, 8.8), ss: 3.4, lines: 3, delay: 500 });
};
export function c6Story(c: Ctx, k: Copy) { deck(c, k, storyR, 6000); }

/* 9. quote series */
const quoteR: R = (c, s, k, sl, i, n, g) => {
  const { t } = s, { W, H, u } = c;
  const fields = [t.bg, t.accent, t.bg2, t.ink];
  const bg = sl.kind === 'title' ? t.ink : sl.kind === 'end' ? t.bg : fields[i % fields.length]!;
  c.bg(bg);
  const ink = on(bg, bg === t.accent ? t.onAccent : t.ink), acc = bg === t.accent ? ink : ak(s, bg, 3);
  const top = chrome6(c, s, i, n, { brand: k.brand, col: ink });
  if (sl.kind === 'title' || sl.kind === 'end') {
    block(c, s, { kicker: sl.kind === 'title' ? k.kicker : undefined, head: sl.head, sub: sl.sub }, { x: g.M, w: g.w, y0: top + 6 * u, y1: H - g.M - 14 * u, anchor: 'middle', align: 'center', hs: by(g, 8.4, 9.4, 10), italicHead: true, hColor: ink, sColor: ink, kColor: bg === t.accent ? ink : ak(s, bg), lines: 4, bg });
    if (sl.kind === 'end') btn(c, s, k.cta, W / 2, H - g.M - 10 * u, { anchor: 'center', bg: t.accent, delay: 1200 });
    else swipe6(c, s, 'Swipe', ink);
    return;
  }
  const mark = tt(c, '“', { x: g.M - 1 * u, y: top - 2 * u, w: 20 * u, size: 24, face: s.y.h, color: acc, name: 'Quote mark', lines: 1 });
  if (mark) { c.overlapOk.add(mark.id); an(mark, E('pop', 100, 500)); }
  const r = block(c, s, { head: sl.head }, { x: g.M, w: g.w, y0: top + 16 * u, y1: H - g.M - 14 * u, anchor: 'middle', hs: by(g, 7.6, 8.8, 9.4), italicHead: true, hColor: ink, lines: 7, delay: 300 });
  an(hair(c, g.M, r.bottom + 4 * u, 10 * u, acc, 'Rule'), E('wipe', 1100, 400));
  an(tt(c, sl.sub, { x: g.M, y: r.bottom + 6 * u, w: g.w, size: 2.6, face: s.y.l, color: ink, name: 'Author', lines: 2 }), E('fade', 1300, 400));
};
export function c6Quote(c: Ctx, k: Copy) { deck(c, k, quoteR, 6000, { type: 'dissolve', ms: 600 }); }

/* 10. checklist guide (glass over mesh) */
const guideR: R = (c, s, k, sl, i, n, g) => {
  const { t } = s, { W, H, u } = c;
  c.bg(t.bg);
  an(mesh(c, [t.accent2, t.accent, t.bg2], [[0.1 + (i % 2) * 0.8, 0.15, 0.7], [0.9 - (i % 2) * 0.8, 0.85, 0.7], [0.5, 0.5, 0.5]]), E('fade', 0, 800));
  const glass = t.dark ? withAlpha(mix(t.bg, '#000000', 0.35), 0.62) : withAlpha('#ffffff', 0.62);
  const ink = t.dark ? '#ffffff' : t.ink;
  const cy = g.M + 9 * u;
  an(c.rect(g.M - 2 * u, cy, g.w + 4 * u, H - cy - g.M, glass, 'Glass card', { radius: 3 * u, stroke: { c: withAlpha('#ffffff', 0.6), w: 2 }, shadow: { c: withAlpha('#000000', 0.12), x: 0, y: 1.6 * u, blur: 5 * u } }), E('rise', 200, 700));
  an(tt(c, k.brand, { x: g.M, y: g.M, w: g.w * 0.6, size: 2.5, face: s.y.l, color: ink, name: 'Brand', lines: 1, extra: { bgBox: { c: t.dark ? withAlpha('#000000', 0.5) : withAlpha('#ffffff', 0.7), pad: 0.6 * u, radius: 0.4 * u } } }), E('fade', 0, 400));
  an(tt(c, `${i + 1} of ${n}`, { x: g.M + g.w * 0.6, y: g.M, w: g.w * 0.4, size: 2.5, face: s.y.l, color: ink, name: 'Count', align: 'right', lines: 1, extra: { bgBox: { c: t.dark ? withAlpha('#000000', 0.5) : withAlpha('#ffffff', 0.7), pad: 0.6 * u, radius: 0.4 * u } } }), E('fade', 0, 400));
  const ix = g.M + 3 * u, iw = g.w - 6 * u;
  if (sl.kind === 'title' || sl.kind === 'end') {
    block(c, s, { kicker: sl.kind === 'title' ? k.kicker : undefined, head: sl.head, sub: sl.sub }, { x: ix, w: iw, y0: cy + 6 * u, y1: H - g.M - 16 * u, anchor: 'middle', hs: by(g, 8.4, 9.4, 10), hColor: ink, sColor: ink, kColor: ink, lines: 4, delay: 500 });
    if (sl.kind === 'end') btn(c, s, k.cta, ix, H - g.M - 12 * u, { bg: ink, color: t.dark ? '#111111' : '#ffffff', delay: 1200 });
    else an(tt(c, 'Save this guide for later', { x: ix, y: H - g.M - 9 * u, w: iw, size: 2.5, face: s.y.l, color: ink, name: 'Save cue', lines: 1 }), E('fade', 1200, 400));
    return;
  }
  const r = block(c, s, { kicker: `Step ${i}`, head: sl.head, sub: sl.sub }, { x: ix, w: iw, y0: cy + 5 * u, y1: H * 0.5, hs: by(g, 7.4, 8.4, 8.8), ss: 3.3, hColor: ink, sColor: ink, kColor: ink, lines: 3, delay: 400 });
  let y = r.bottom + 5 * u;
  const items = (sl.items ?? []).slice(0, 5), step = Math.min(14 * u, (H - g.M - 4 * u - y) / Math.max(1, items.length));
  items.forEach((it, j) => {
    const bx = c.rect(ix, y + 0.2 * u, 4.6 * u, 4.6 * u, j < 2 ? t.accent : NONE, `Checkbox ${j + 1}`, { radius: 0.8 * u, stroke: { c: t.accent, w: Math.max(2, 0.3 * u) } });
    const ck = j < 2 ? c.icon('lucide:check', ix + 0.7 * u, y + 0.9 * u, 3.2 * u, on(t.accent, t.onAccent), `Check ${j + 1}`) : null;
    const o = tt(c, it, { x: ix + 7.4 * u, y: y + 0.3 * u, w: iw - 7.4 * u, size: 3.6, face: s.y.b, color: ink, name: `Check item ${j + 1}`, lines: 2, maxH: step - 1.6 * u });
    an([bx, ...(ck ? [ck] : []), ...(o ? [o] : [])], E('pop', 900 + j * 160, 400));
    y += step;
  });
};
export function c6Guide(c: Ctx, k: Copy) { deck(c, k, guideR, 6000, { type: 'slide', ms: 600 }); }
void loop; void circ; void lockup; void seal;
