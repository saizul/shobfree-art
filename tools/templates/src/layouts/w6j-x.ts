/**
 * W6-J X posts (1600 x 900 and 1080 x 1080): news card with ticker, thread cover, product launch in a drawn browser,
 * ranked bar chart, layered post card, release notes, photo split, countdown tiles, code tip window, stat row,
 * duotone photo. Each composition adapts between landscape and square. Original compositions.
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Obj } from '@art/schema';
import {
  E, an, loop, withAlpha, mix, NONE, ak, sj, gj, bj, tt, rich, bt, lockup, end, grain, hair, vhair, badge, byline, pic,
  btn, mesh, win, push, on, parts, lbl, deep, dots, scrim, stripes, arrowD, avatar, qmarkD, gridD, rr, waveTop,
} from './w6j-kit.ts';

/** News card: category bar, headline + standfirst, photo, ticker band with source + time. */
export function x6News(c: Ctx, k: Copy) {
  const s = sj(c, k), { t } = s, { W, H, u } = c, g = gj(c, 6);
  c.bg(t.bg);
  const red = deep(t.accent), ri = on(red, '#ffffff');
  const tb = 9 * u, ty0 = H - tb;
  if (g.wide) an(pic(c, k, 0, W * 0.55, 0, W * 0.45, ty0, { name: 'News photo' }), E('fade', 200, 800));
  else an(pic(c, k, 0, 0, 0, W, H * 0.42, { name: 'News photo' }), E('fade', 200, 800));
  const tx = g.M, tw = g.wide ? W * 0.55 - 2 * g.M : g.w, y0 = g.wide ? g.M : H * 0.42 + 4 * u;
  const cat = badge(c, s, k.kicker, tx, y0, { bg: red, radius: 0.4 * u });
  an(cat, E('pan', 300, 500));
  an(tt(c, k.date, { x: tx + tw / 2, y: y0 + 0.6 * u, w: tw / 2, size: 2.3, face: s.y.l, color: t.muted, name: 'Time', align: 'right', lines: 1 }), E('fade', 300, 400));
  const head = rich(c, k.head, { x: tx, y: bt(cat[0], y0 + 5 * u) + 3 * u, w: tw, size: bj(g, 6.2, 9.4), face: s.y.h, color: t.ink, name: 'Headline', lines: g.wide ? 4 : 3, maxH: g.wide ? 46 * u : 22 * u }, { color: push(t.accent, t.bg, 3), face: s.y.i });
  an(head, E('rise', 500, 700));
  const sub = tt(c, k.sub, { x: tx, y: bt(head, y0 + 20 * u) + 2.4 * u, w: tw, size: bj(g, 2.7, 3.3), face: s.y.b, color: t.muted, name: 'Standfirst', lines: 3, maxH: ty0 - 3 * u - (bt(head, y0 + 20 * u) + 2.4 * u) });
  an(sub, E('fade', 800, 500));
  an(c.rect(0, ty0, W, tb, t.ink, 'Ticker band'), E('pan', 900, 600));
  const lab = badge(c, s, lbl(k, 'tick', 'Latest'), 0, ty0, { bg: red, radius: 0, size: 2.4 });
  if (lab.length) { const [r0, t0] = lab as [Obj, Obj]; const dy = (tb - r0.h) / 2; r0.h = Math.round(tb * 100) / 100; r0.y = ty0; t0.y = Math.round((t0.y + dy) * 100) / 100; }
  an(lab, E('pan', 1000, 500));
  const lw = lab[0] ? lab[0].w : 0;
  const tk = tt(c, (k.items ?? []).join('   •   '), { x: lw + 2.5 * u, y: ty0, w: W - lw - 5 * u - 36 * u, size: 2.4, face: s.y.b, color: on(t.ink, t.bg), name: 'Ticker', lines: 1 });
  if (tk) { tk.y = Math.round((ty0 + tb / 2 - tk.h / 2) * 100) / 100; an(tk, E('fade', 1200, 500)); }
  const br = tt(c, k.brand, { x: W - g.M - 32 * u, y: ty0, w: 32 * u, size: 2.4, face: s.y.l, color: on(t.ink, t.bg), name: 'Source', align: 'right', lines: 1 });
  if (br) { br.y = Math.round((ty0 + tb / 2 - br.h / 2) * 100) / 100; an(br, E('fade', 1200, 500)); }
  void ri;
  end(c, k, 7000);
}

/** Thread cover: thread counter chip, oversized headline with wavy underline, author row, "read on" arrow. */
export function x6Thread(c: Ctx, k: Copy) {
  const s = sj(c, k), { t } = s, { W, H, u } = c, g = gj(c, 7);
  c.bg(t.bg);
  an(c.path(0, 0, W, H, dots(W, H, 3.6 * u, 0.22 * u), withAlpha(t.ink, 0.1), 'Dot grid'), E('fade', 0, 600));
  const chip = badge(c, s, lbl(k, 'count', '1 / 8'), g.M, g.M, { bg: t.ink, size: 2.4 });
  an(chip, E('pop', 100, 500));
  an(tt(c, k.kicker, { x: g.M + (chip[0]?.w ?? 0) + 2 * u, y: g.M + 0.8 * u, w: g.w * 0.6, size: 2.4, face: s.y.l, color: ak(s), name: 'Kicker', lines: 1 }), E('fade', 200, 400));
  const fy = H - g.M - 8 * u;
  const head = rich(c, k.head, { x: g.M, y: g.M + 10 * u, w: bj(g, g.w, g.w * 0.9), size: bj(g, 9.4, 13), face: s.y.h, color: t.ink, name: 'Headline', lines: 3, maxH: fy - 6 * u - (g.M + 10 * u) }, { color: push(t.accent, t.bg, 3), face: s.y.i });
  if (head) head.y = Math.round((g.M + 7 * u + (fy - 6 * u - g.M - 7 * u - head.h) / 2) * 100) / 100;
  an(head, E('rise', 300, 800));
  if (head) {
    const ww = Math.min(head.w * 0.42, 40 * u), wy = head.y + head.h + 1 * u;
    let d = '';
    const amp = 0.9 * u, th = Math.max(3, 0.6 * u);
    const top: [number, number][] = [], bot: [number, number][] = [];
    for (let i = 0; i <= 40; i++) { const x = (i / 40) * ww, y = amp + Math.sin((i / 40) * Math.PI * 6) * amp; top.push([x, y]); bot.unshift([x, y + th]); }
    d = [...top, ...bot].map(([x, y], i) => `${i ? 'L' : 'M'}${Math.round(x * 10) / 10} ${Math.round(y * 10) / 10}`).join('') + 'Z';
    an(c.path(head.x, wy, ww, 2 * amp + th, d, t.accent, 'Squiggle underline'), E('wipe', 1000, 700));
  }
  an(hair(c, g.M, fy - 2.5 * u, g.w, t.line, 'Footer rule'), E('wipe', 1100, 500));
  const by = byline(c, s, k.name, k.handle, g.M, fy, g.w * 0.6, { D: 7 });
  an(by.objs, E('fade', 1200, 500));
  const cta = tt(c, k.cta, { x: W / 2, y: fy + 2 * u, w: W / 2 - g.M - 6 * u, size: 2.5, face: s.y.l, color: ak(s), name: 'Read on', align: 'right', lines: 1 });
  if (cta) {
    an(cta, E('fade', 1400, 400));
    an(c.path(W - g.M - 4 * u, cta.y + cta.h / 2 - 1.3 * u, 4 * u, 2.6 * u, arrowD(4 * u, 2.6 * u, 0.22), ak(s), 'Arrow'), E('pan', 1500, 400), loop('float', 2200));
  }
  end(c, k, 6500);
}

/** Product launch: headline + version badge + CTA beside / above a drawn browser with a mini dashboard UI. */
export function x6Launch(c: Ctx, k: Copy) {
  const s = sj(c, k), { t } = s, { W, H, u } = c, g = gj(c, 6);
  c.bg({ t: 'linear', angle: 140, stops: [{ o: 0, c: t.bg }, { o: 1, c: t.bg2 }] });
  an(mesh(c, [t.accent, t.accent2], [[0.85, 0.85, 0.5], [0.1, 0.1, 0.35]]).map((m) => { m.opacity = 0.35; return m; }), E('fade', 0, 900));
  const tw = g.wide ? W * 0.4 : g.w;
  const vb = badge(c, s, k.off, g.M, g.M, { bg: deep(t.accent) });
  an(vb, E('pop', 100, 500));
  an(lockup(c, k.brand, g.M + (vb[0]?.w ?? 0) + 2.4 * u, g.M + 0.2 * u, t.ink, s, { size: 2.3 }), E('fade', 100, 400));
  const head = rich(c, k.head, { x: g.M, y: g.M + 9 * u, w: tw, size: bj(g, 6.4, 8.8), face: s.y.h, color: t.ink, name: 'Headline', lines: 3, maxH: bj(g, 20, 40) * u }, { color: push(t.accent, t.bg, 3), face: s.y.i });
  an(head, E('rise', 300, 700));
  const sub = tt(c, k.sub, { x: g.M, y: bt(head, g.M + 30 * u) + 2 * u, w: tw, size: bj(g, 2.6, 3.2), face: s.y.b, color: t.muted, name: 'Subheading', lines: g.wide ? 4 : 2 });
  an(sub, E('fade', 600, 500));
  const by0 = g.wide ? H - g.M - 6 * u : bt(sub, H * 0.4) + 2.6 * u;
  btn(c, s, k.cta, g.M, by0, { bg: deep(t.accent), delay: 900, size: 2.3 });
  const bx = g.wide ? W * 0.48 : g.M, bw = g.wide ? W - bx + 4 * u : g.w + g.M, byy = g.wide ? g.M + 4 * u : by0 + 9 * u, bh = H - byy + 4 * u;
  const w0 = win(c, bx, byy, bw, bh, t.surface, mix(t.surface, t.ink, 0.07), withAlpha(t.ink, 0.3), 'Browser');
  an(w0.objs, E('rise', 500, 800));
  const ui: Obj[] = [];
  const sideW = bw * 0.2, cx0 = bx + sideW + 2 * u, top = w0.top + 2.4 * u;
  ui.push(c.rect(bx, w0.top, sideW, bh - (w0.top - byy), mix(t.surface, t.ink, 0.04), 'Sidebar'));
  for (let i = 0; i < 5; i++) ui.push(c.rect(bx + 2 * u, top + i * 4.6 * u, sideW * (i ? 0.6 : 0.75), 1.6 * u, i === 1 ? deep(t.accent) : withAlpha(t.ink, 0.15), `Nav item ${i + 1}`, { radius: 0.8 * u }));
  const cw = (bw - sideW - 6 * u) / 3;
  for (let i = 0; i < 3; i++) {
    const x = cx0 + i * (cw + 1.4 * u);
    ui.push(c.rect(x, top, cw, 11 * u, i === 0 ? deep(t.accent) : mix(t.surface, t.bg2, 0.6), `Stat tile ${i + 1}`, { radius: 1 * u }));
    ui.push(c.rect(x + 1.6 * u, top + 2 * u, cw * 0.4, 1.2 * u, withAlpha(i === 0 ? '#ffffff' : t.ink, 0.45), `Tile label ${i + 1}`, { radius: 0.6 * u }));
    ui.push(c.rect(x + 1.6 * u, top + 5.4 * u, cw * 0.6, 3 * u, withAlpha(i === 0 ? '#ffffff' : t.ink, 0.8), `Tile value ${i + 1}`, { radius: 0.6 * u }));
  }
  const chY = top + 14 * u, chH = Math.max(10 * u, (byy + bh - 4 * u) - chY - 6 * u);
  const vals = [0.3, 0.45, 0.38, 0.6, 0.52, 0.72, 0.66, 0.85];
  const bwid = (bw - sideW - 6 * u) / vals.length;
  vals.forEach((v, i) => ui.push(c.rect(cx0 + i * bwid + bwid * 0.2, chY + chH * (1 - v), bwid * 0.6, chH * v, i === vals.length - 1 ? deep(t.accent) : withAlpha(t.accent, 0.35), `Chart bar ${i + 1}`, { radius: 0.5 * u })));
  an(ui, E('fade', 900, 600));
  end(c, k, 7000);
}

/** Ranked bars: headline, horizontal bars with labels and values, the leader in the accent, source note. */
export function x6Bars(c: Ctx, k: Copy) {
  const s = sj(c, k), { t } = s, { W, H, u } = c, g = gj(c, 6);
  c.bg(t.bg);
  an(tt(c, k.kicker, { x: g.M, y: g.M, w: g.w * 0.6, size: 2.4, face: s.y.l, color: ak(s), name: 'Kicker', lines: 1 }), E('fade', 0, 400));
  an(tt(c, k.brand, { x: W / 2, y: g.M, w: W / 2 - g.M, size: 2.4, face: s.y.l, color: t.muted, name: 'Brand', align: 'right', lines: 1 }), E('fade', 0, 400));
  const lw = g.wide ? W * 0.34 : g.w;
  const head = rich(c, k.head, { x: g.M, y: g.M + 5 * u, w: lw, size: bj(g, 6, 8.4), face: s.y.h, color: t.ink, name: 'Headline', lines: g.wide ? 4 : 2, maxH: g.wide ? 48 * u : 16 * u }, { color: push(t.accent, t.bg, 3), face: s.y.i });
  an(head, E('rise', 200, 700));
  if (g.wide) an(tt(c, k.sub, { x: g.M, y: bt(head, H * 0.4) + 2.4 * u, w: lw, size: 3, face: s.y.b, color: t.muted, name: 'Subheading', lines: 4 }), E('fade', 500, 500));
  const bx = g.wide ? W * 0.43 : g.M, bw = W - g.M - bx, top = g.wide ? g.M + 5 * u : bt(head, g.M + 20 * u) + 5 * u, bot = H - g.M - 5 * u;
  const its = (k.items ?? []).slice(0, 6), rh = (bot - top) / Math.max(1, its.length);
  const vals = its.map((it) => Number(parts(it)[1]?.replace(/[^\d.]/g, '')) || 0), mx = Math.max(...vals, 1);
  its.forEach((it, i) => {
    const [name, val] = parts(it);
    const y = top + i * rh, lead = i === 0;
    const l = tt(c, name, { x: bx, y, w: bw * 0.7, size: bj(g, 2.5, 3), face: { ...s.y.b, weight: lead ? 700 : 500 }, color: t.ink, name: `Bar ${i + 1} label`, lines: 1 });
    const v = tt(c, val, { x: bx + bw * 0.7, y, w: bw * 0.3, size: bj(g, 2.5, 3), face: { ...s.y.b, weight: 700 }, color: lead ? push(t.accent, t.bg, 4.5) : t.ink, name: `Bar ${i + 1} value`, align: 'right', lines: 1 });
    const yb = bt(l, y + 3 * u) + 0.8 * u, bh = Math.max(1.6 * u, rh - (yb - y) - 1.8 * u);
    const tr = c.rect(bx, yb, bw, bh, withAlpha(t.ink, 0.07), `Bar ${i + 1} track`, { radius: bh / 2 });
    const b = c.rect(bx, yb, Math.max(bh, (bw * (vals[i] ?? 0)) / mx), bh, lead ? deep(t.accent) : mix(t.accent, t.bg, 0.55), `Bar ${i + 1}`, { radius: bh / 2 });
    an([l, v, tr].filter(Boolean) as Obj[], E('fade', 500 + i * 120, 400));
    an(b, E('wipe', 700 + i * 120, 800));
  });
  an(tt(c, k.note ?? 'Sample data for illustration.', { x: g.M, y: H - g.M - 2.6 * u, w: g.wide ? lw : g.w, size: 2.3, face: s.y.b, color: t.muted, name: 'Source', lines: 1 }), E('fade', 1500, 400));
  end(c, k, 7000);
}

/** Layered post card: a second card offset behind, our own neutral post UI (avatar, name, handle, text, meta row). */
export function x6Card(c: Ctx, k: Copy) {
  const s = sj(c, k), { t } = s, { W, H, u } = c, g = gj(c, 7);
  c.bg(t.bg);
  an(mesh(c, [t.accent, t.accent2]).map((m) => { m.opacity = 0.55; return m; }), E('fade', 0, 900));
  an(grain(c, t.ink, 900, 0.05), E('fade', 0, 500));
  const cw = bj(g, g.w * 0.92, W * 0.68), ch = bj(g, H * 0.58, H * 0.74), cx = (W - cw) / 2, cy = (H - ch) / 2 + bj(g, 2, 0) * u;
  const card = '#ffffff', ink = '#121417', mut = '#5b6170';
  an(c.rect(cx + 3 * u, cy - 3 * u, cw, ch, withAlpha('#ffffff', 0.45), 'Back card', { radius: 2.4 * u }), E('rise', 200, 700));
  an(c.rect(cx, cy, cw, ch, card, 'Post card', { radius: 2.4 * u, shadow: { c: withAlpha('#000000', 0.18), x: 0, y: 1.2 * u, blur: 4 * u } }), E('rise', 300, 800));
  const P = 4.5 * u;
  const by = byline(c, s, k.name, k.handle, cx + P, cy + P, cw - 2 * P, { D: bj(g, 7, 8.5), ink, mut, size: bj(g, 2.7, 3.2) });
  an(by.objs, E('fade', 600, 500));
  an(c.path(cx + cw - P - 6 * u, cy + P, 6 * u, 3.8 * u, qmarkD(6 * u, 3.8 * u), withAlpha(t.accent, 0.8), 'Quote mark'), E('pop', 700, 500));
  const metaY = cy + ch - P - 3 * u;
  const q = rich(c, k.quote, { x: cx + P, y: by.bottom + 3 * u, w: cw - 2 * P, size: bj(g, 4.6, 6.2), face: s.y.h, color: ink, name: 'Post text', lines: 5, maxH: metaY - 3 * u - (by.bottom + 3 * u) }, { color: push(t.accent, card, 3), face: s.y.i });
  an(q, E('fade', 900, 700));
  an(hair(c, cx + P, metaY - 1.6 * u, cw - 2 * P, '#e3e5ea', 'Meta rule'), E('fade', 1100, 400));
  an(tt(c, k.date, { x: cx + P, y: metaY, w: (cw - 2 * P) * 0.5, size: 2.3, face: s.y.b, color: mut, name: 'Post date', lines: 1 }), E('fade', 1200, 400));
  an(tt(c, k.note, { x: cx + cw / 2, y: metaY, w: cw / 2 - P, size: 2.3, face: { ...s.y.b, weight: 700 }, color: mut, name: 'Post stats', align: 'right', lines: 1 }), E('fade', 1300, 400));
  if (g.sq) an(badge(c, s, k.brand, W / 2, cy + ch + 3.4 * u, { bg: '#141414', anchor: 'center' }), E('fade', 1400, 400));
  end(c, k, 6500);
}

/** Release notes: big version number, date, list of changes with New / Fixed / Improved tags. */
export function x6Release(c: Ctx, k: Copy) {
  const s = sj(c, k), { t } = s, { W, H, u } = c, g = gj(c, 6);
  c.bg(t.bg);
  an(c.path(0, 0, W, H, gridD(W, H, Math.round(W / (8 * u)), Math.round(H / (8 * u)), Math.max(1.2, 0.08 * u)), withAlpha(t.ink, 0.06), 'Grid'), E('fade', 0, 600));
  const lw = g.wide ? W * 0.38 : g.w;
  an(lockup(c, k.brand, g.M, g.M, t.ink, s, { size: 2.3 }), E('fade', 0, 400));
  const kick = tt(c, k.kicker, { x: g.M, y: g.M + 8 * u, w: lw, size: 2.4, face: s.y.l, color: ak(s), name: 'Kicker', lines: 1 });
  an(kick, E('fade', 100, 400));
  const ver = tt(c, k.off, { x: g.M - 0.6 * u, y: bt(kick, g.M + 10 * u) + 0.6 * u, w: lw, size: bj(g, 16, 26), face: s.y.h, color: t.ink, name: 'Version', lines: 1 });
  an(ver, E('rise', 200, 800));
  const head = rich(c, k.head, { x: g.M, y: bt(ver, g.M + 30 * u) + 1 * u, w: lw, size: bj(g, 4, 6), face: s.y.h, color: t.ink, name: 'Headline', lines: 3 }, { color: push(t.accent, t.bg, 3), face: s.y.i });
  an(head, E('rise', 400, 600));
  an(tt(c, k.date, { x: g.M, y: bt(head, H * 0.6) + 1.6 * u, w: lw, size: 2.3, face: s.y.b, color: t.muted, name: 'Release date', lines: 1 }), E('fade', 600, 400));
  const lx = g.wide ? W * 0.46 : g.M, lw2 = W - g.M - lx;
  const its = (k.items ?? []).slice(0, 5);
  const top = g.wide ? g.M + 2 * u : bt(c.page.objects[c.page.objects.length - 1], H * 0.5) + 4 * u, bot = H - g.M;
  const rh = Math.min(bj(g, 12, 17) * u, (bot - top) / Math.max(1, its.length));
  const TAG: Record<string, string> = { new: deep(t.accent), fixed: '#b42318', improved: '#1f6f43' };
  its.forEach((it, i) => {
    const [tag, txt] = parts(it);
    const y = top + i * rh;
    const card = c.rect(lx, y, lw2, rh - 1.4 * u, t.surface, `Change ${i + 1} card`, { radius: 1.2 * u, stroke: { c: t.line, w: Math.max(1.5, 0.1 * u) } });
    const b = badge(c, s, tag, lx + 2.4 * u, y + (rh - 1.4 * u) / 2 - 1.8 * u, { bg: TAG[(tag ?? '').toLowerCase()] ?? t.ink, size: 2.3, radius: 0.5 * u });
    if (b[0]) { const dy = y + (rh - 1.4 * u) / 2 - b[0].h / 2 - b[0].y; for (const o of b) o.y = Math.round((o.y + dy) * 100) / 100; }
    const bx2 = (b[0] ? b[0].x + b[0].w : lx + 12 * u) + 2.4 * u;
    const tx2 = tt(c, txt, { x: bx2, y, w: lx + lw2 - bx2 - 2.4 * u, size: bj(g, 2.6, 3), face: s.y.b, color: on(t.surface, t.ink), name: `Change ${i + 1}`, lines: 2, maxH: rh - 2.6 * u });
    if (tx2) tx2.y = Math.round((y + (rh - 1.4 * u) / 2 - tx2.h / 2) * 100) / 100;
    an([card, ...b, tx2].filter(Boolean) as Obj[], E('rise', 600 + i * 150, 500));
  });
  end(c, k, 7000);
}

/** Photo split: photo half with a caption chip, colour half with headline, a key stat and handle. */
export function x6Split(c: Ctx, k: Copy) {
  const s = sj(c, k), { t } = s, { W, H, u } = c, g = gj(c, 6);
  const pc = deep(t.accent), pi = on(pc, '#ffffff');
  c.bg(pc);
  if (g.wide) an(pic(c, k, 0, 0, 0, W / 2, H, { name: 'Photo' }), E('fade', 0, 900));
  else an(pic(c, k, 0, 0, 0, W, H * 0.48, { name: 'Photo' }), E('fade', 0, 900));
  const tx = g.wide ? W / 2 + g.M : g.M, tw = g.wide ? W / 2 - 2 * g.M : g.w, y0 = g.wide ? g.M : H * 0.48 + 4 * u;
  const kick = tt(c, k.kicker, { x: tx, y: y0, w: tw, size: 2.4, face: s.y.l, color: pi, name: 'Kicker', lines: 1 });
  an(kick, E('fade', 300, 400));
  const head = rich(c, k.head, { x: tx, y: bt(kick, y0 + 3 * u) + 2 * u, w: tw, size: bj(g, 5.8, 9), face: s.y.h, color: pi, name: 'Headline', lines: 4, maxH: bj(g, 18, 44) * u }, { color: pi, face: s.y.i });
  an(head, E('rise', 500, 700));
  const st = k.stats?.[0];
  const fy = H - g.M - 3 * u;
  const v = tt(c, st?.v, { x: tx, y: 0, w: tw * 0.45, size: bj(g, 7, 9), face: s.y.h, color: pi, name: 'Stat', lines: 1 });
  const vl = tt(c, st?.l, { x: tx + tw * 0.48, y: 0, w: tw * 0.52, size: 2.4, face: s.y.b, color: pi, name: 'Stat label', lines: 3 });
  const sy = fy - 3 * u - Math.max(v?.h ?? 0, vl?.h ?? 0);
  if (v) v.y = Math.round(sy * 100) / 100;
  if (vl) vl.y = Math.round((sy + ((v?.h ?? 0) - vl.h) / 2) * 100) / 100;
  an(hair(c, tx, sy - 2 * u, tw, withAlpha(pi, 0.35), 'Stat rule'), E('wipe', 800, 500));
  an([v, vl].filter(Boolean) as Obj[], E('rise', 900, 600));
  an(tt(c, [k.brand, k.handle].filter(Boolean).join('  ·  '), { x: tx, y: fy, w: tw, size: 2.3, face: s.y.l, color: pi, name: 'Handle', lines: 1 }), E('fade', 1100, 400));
  end(c, k, 6500);
}

/** Countdown: event name, headline, four flip-style tiles (days / hours / min / sec), date + place line. */
export function x6Count(c: Ctx, k: Copy) {
  const s = sj(c, k), { t } = s, { W, H, u } = c, g = gj(c, 6);
  c.bg({ t: 'radial', cx: 0.5, cy: 0.4, r: 0.9, stops: [{ o: 0, c: t.bg2 }, { o: 1, c: t.bg }] });
  an(c.path(0, H * 0.72, W, H * 0.28, waveTop(W, H * 0.28, 3, 1.2 * u), withAlpha(t.accent, 0.12), 'Wave'), E('fade', 0, 800));
  an(lockup(c, k.brand, W / 2, g.M, t.ink, s, { size: 2.3, align: 'center' }), E('fade', 0, 400));
  const head = rich(c, k.head, { x: g.M, y: g.M + 7 * u, w: g.w, size: bj(g, 6.4, 8.6), face: s.y.h, color: t.ink, name: 'Headline', align: 'center', lines: 2, maxH: bj(g, 18, 20) * u }, { color: push(t.accent, t.bg, 3), face: s.y.i });
  an(head, E('rise', 200, 700));
  const vals = parts(lbl(k, 'count', '12|08|45|30')), labs = parts(lbl(k, 'units', 'Days|Hours|Minutes|Seconds'));
  const n = 4, gap = 2.4 * u, tw = Math.min(bj(g, 19, 30) * u, (g.w - gap * 3) / n), th = tw * 1.1;
  const x0 = W / 2 - (n * tw + (n - 1) * gap) / 2, ty = bt(head, g.M + 25 * u) + bj(g, 6, 5) * u;
  const tile = t.dark ? mix(t.surface, '#ffffff', 0.06) : t.ink, ti = on(tile, '#ffffff', 3);
  vals.slice(0, n).forEach((v, i) => {
    const x = x0 + i * (tw + gap);
    const r = c.rect(x, ty, tw, th, tile, `Tile ${i + 1}`, { radius: 1.4 * u, shadow: { c: withAlpha('#000000', 0.2), x: 0, y: 0.8 * u, blur: 2 * u } });
    const sp = c.rect(x, ty + th / 2 - 0.15 * u, tw, Math.max(1.5, 0.3 * u), withAlpha(t.bg, 0.6), `Tile ${i + 1} split`);
    const tv = tt(c, v, { x, y: 0, w: tw, size: bj(g, 9, 14), face: s.y.h, color: ti, name: `Tile ${i + 1} value`, align: 'center', lines: 1 });
    if (tv) tv.y = Math.round((ty + th / 2 - tv.h / 2) * 100) / 100;
    const tl = tt(c, labs[i], { x: x - 1 * u, y: ty + th + 1.6 * u, w: tw + 2 * u, size: 2.3, face: s.y.l, color: t.muted, name: `Tile ${i + 1} label`, align: 'center', lines: 1 });
    an([r, tv].filter(Boolean) as Obj[], E('flip-up', 600 + i * 150, 600));
    an([sp, tl].filter(Boolean) as Obj[], E('fade', 700 + i * 150, 400));
  });
  an(tt(c, [k.date, k.place].filter(Boolean).join('   ·   '), { x: g.M, y: H - g.M - 3 * u, w: g.w, size: 2.6, face: { ...s.y.b, weight: 700 }, color: t.ink, name: 'When and where', align: 'center', lines: 1 }), E('fade', 1400, 400));
  end(c, k, 6000);
}

/** Code tip: headline + explanation, a code window with numbered lines and coloured tokens. */
export function x6Code(c: Ctx, k: Copy) {
  const s = sj(c, k), { t } = s, { W, H, u } = c, g = gj(c, 6);
  c.bg(t.bg);
  an(c.path(0, 0, W, H, dots(W, H, 3.4 * u, 0.2 * u), withAlpha(t.ink, 0.1), 'Dot grid'), E('fade', 0, 500));
  const lw = g.wide ? W * 0.36 : g.w;
  const kb = badge(c, s, k.kicker, g.M, g.M, { bg: deep(t.accent) });
  an(kb, E('pop', 100, 400));
  const head = rich(c, k.head, { x: g.M, y: g.M + 8 * u, w: lw, size: bj(g, 5.4, 8), face: s.y.h, color: t.ink, name: 'Headline', lines: g.wide ? 4 : 2, maxH: bj(g, 15, 40) * u }, { color: push(t.accent, t.bg, 3), face: s.y.i });
  an(head, E('rise', 300, 700));
  const sub = tt(c, k.sub, { x: g.M, y: bt(head, g.M + 24 * u) + 2 * u, w: lw, size: bj(g, 2.5, 3.1), face: s.y.b, color: t.muted, name: 'Explanation', lines: g.wide ? 5 : 2 });
  an(sub, E('fade', 600, 500));
  an(tt(c, k.handle, { x: g.M, y: H - g.M - 2.6 * u, w: lw, size: 2.3, face: s.y.l, color: t.muted, name: 'Handle', lines: 1 }), E('fade', 900, 400));
  const wx = g.wide ? W * 0.43 : g.M, wy = g.wide ? g.M : bt(sub, H * 0.36) + 4 * u, ww = W - g.M - wx, wh = (g.wide ? H - g.M : H - g.M - 5 * u) - wy;
  const ed = '#16181d', bar = '#22252c';
  const w0 = win(c, wx, wy, ww, wh, ed, bar, '#5c616d', 'Editor');
  an(w0.objs, E('rise', 400, 700));
  an(tt(c, lbl(k, 'file', 'example.ts'), { x: wx + 14 * u, y: wy + 0.8 * u, w: ww - 18 * u, size: 2.3, face: s.y.l, color: '#a7adba', name: 'File name', lines: 1 }), E('fade', 500, 400));
  const code = (k.body ?? '').split('\n').slice(0, 9);
  const lh = Math.min(bj(g, 5.2, 7) * u, (wy + wh - w0.top - 4 * u) / Math.max(1, code.length));
  const mono = { font: 'jetbrains-mono', weight: 500, lineH: 1.35 };
  const kw = '#ff9e64', str = '#9ece6a', cm = '#8a90a0', fn = '#7aa2ff', base = '#e6e8ee';
  code.forEach((ln, i) => {
    const y = w0.top + 2.4 * u + i * lh;
    const num = tt(c, String(i + 1), { x: wx + 1.6 * u, y, w: 4 * u, size: bj(g, 2.3, 2.6), face: mono, color: '#7c8293', name: `Line ${i + 1} number`, align: 'right', lines: 1 });
    const tokens = ln.split(/(\/\/.*$|'[^']*'|\b(?:const|let|return|function|if|else|await|async|import|from|export|for|of|def|print|in)\b|\b[a-zA-Z_]+(?=\())/);
    const runs = tokens.filter(Boolean).map((tk) => ({ text: tk, fill: tk.startsWith('//') ? cm : tk.startsWith("'") ? str : /^(const|let|return|function|if|else|await|async|import|from|export|for|of|def|print|in)$/.test(tk) ? kw : /^[a-zA-Z_]+$/.test(tk) && ln.includes(tk + '(') ? fn : base }));
    const tx2 = runs.length ? c.text(ln, { x: wx + 7 * u, y, w: ww - 9 * u, size: bj(g, 2.5, 3.2) * u, face: mono, color: base, name: `Code line ${i + 1}`, maxLines: 1, runs }) : null;
    an([num, tx2].filter(Boolean) as Obj[], E('fade', 700 + i * 120, 300));
  });
  end(c, k, 7000);
}

/** Stat row: headline, three big stats separated by rules, each with a label, brand footer. */
export function x6Stats(c: Ctx, k: Copy) {
  const s = sj(c, k), { t } = s, { W, H, u } = c, g = gj(c, 6);
  c.bg(t.bg);
  an(grain(c, t.ink, 900, 0.05), E('fade', 0, 500));
  an(tt(c, k.kicker, { x: g.M, y: g.M, w: g.w * 0.6, size: 2.4, face: s.y.l, color: ak(s), name: 'Kicker', lines: 1 }), E('fade', 0, 400));
  an(tt(c, k.date, { x: W / 2, y: g.M, w: W / 2 - g.M, size: 2.4, face: s.y.l, color: t.muted, name: 'Period', align: 'right', lines: 1 }), E('fade', 0, 400));
  const head = rich(c, k.head, { x: g.M, y: g.M + 6 * u, w: bj(g, g.w, g.w * 0.8), size: bj(g, 6.4, 9.6), face: s.y.h, color: t.ink, name: 'Headline', lines: 3, maxH: bj(g, 22, 32) * u }, { color: push(t.accent, t.bg, 3), face: s.y.i });
  an(head, E('rise', 200, 700));
  const sts = (k.stats ?? []).slice(0, 3), n = Math.max(1, sts.length);
  const fy = H - g.M - 3 * u;
  if (g.wide) {
    const cw = g.w / n, top = Math.max(bt(head, H * 0.4) + 8 * u, H * 0.5);
    an(hair(c, g.M, top - 3 * u, g.w, t.ink, 'Stats rule', 0.25), E('wipe', 500, 700));
    sts.forEach((st, i) => {
      const x = g.M + i * cw;
      if (i) an(vhair(c, x, top - 1 * u, fy - 4 * u - top, t.line, `Divider ${i}`), E('fade', 700, 400));
      const v = tt(c, st.v, { x: x + (i ? 3 * u : 0), y: top, w: cw - 5 * u, size: 16, face: s.y.h, color: i === 0 ? push(t.accent, t.bg, 3) : t.ink, name: `Stat ${i + 1}`, lines: 1 });
      const l = tt(c, st.l, { x: x + (i ? 3 * u : 0), y: bt(v, top + 14 * u) + 1 * u, w: cw - 6 * u, size: 3, face: s.y.b, color: t.muted, name: `Stat ${i + 1} label`, lines: 2 });
      an([v, l].filter(Boolean) as Obj[], E('rise', 700 + i * 200, 600));
    });
  } else {
    const top = bt(head, g.M + 24 * u) + 5 * u, rh = (fy - 3 * u - top) / n;
    sts.forEach((st, i) => {
      const y = top + i * rh;
      const r = hair(c, g.M, y, g.w, i ? t.line : t.ink, `Stat ${i + 1} rule`, i ? 0.16 : 0.25);
      const v = tt(c, st.v, { x: g.M, y: y + 2 * u, w: g.w * 0.48, size: 9, face: s.y.h, color: i === 0 ? push(t.accent, t.bg, 3) : t.ink, name: `Stat ${i + 1}`, lines: 1, maxH: rh - 3 * u });
      const l = tt(c, st.l, { x: g.M + g.w * 0.52, y: y + 3 * u, w: g.w * 0.48, size: 2.6, face: s.y.b, color: t.muted, name: `Stat ${i + 1} label`, lines: 3 });
      an([r, v, l].filter(Boolean) as Obj[], E('rise', 600 + i * 200, 600));
    });
  }
  an(tt(c, [k.brand, k.note ?? 'Sample figures'].filter(Boolean).join('  ·  '), { x: g.M, y: fy, w: g.w, size: 2.3, face: s.y.b, color: t.muted, name: 'Footer', lines: 1 }), E('fade', 1400, 400));
  end(c, k, 7000);
}

/** Duotone: grayscale photo under a multiply tint, giant headline, small kicker and handle. */
export function x6Duo(c: Ctx, k: Copy) {
  const s = sj(c, k), { t } = s, { W, H, u } = c, g = gj(c, 6);
  const tintC = t.dark ? t.bg : deep(t.accent);
  c.bg(tintC);
  const p = pic(c, k, 0, 0, 0, W, H, { name: 'Duotone photo' });
  if (p.type === 'image') (p as import('@art/schema').ImageObj).filters = { grayscale: true, contrast: 0.2 };
  an(p, E('fade', 0, 900));
  an(c.rect(0, 0, W, H, withAlpha(tintC, 0.82), 'Colour tint'), E('fade', 0, 600));
  const ink = on(tintC, '#ffffff', 4.5);
  an(tt(c, k.kicker, { x: g.M, y: g.M, w: g.w * 0.6, size: 2.5, face: s.y.l, color: ink, name: 'Kicker', lines: 1 }), E('fade', 300, 400));
  an(tt(c, k.handle, { x: W / 2, y: g.M, w: W / 2 - g.M, size: 2.5, face: s.y.l, color: ink, name: 'Handle', align: 'right', lines: 1 }), E('fade', 300, 400));
  const head = rich(c, k.head, { x: g.M, y: 0, w: g.w, size: bj(g, 12, 16), face: s.y.h, color: ink, name: 'Headline', lines: 3, maxH: H * 0.62 }, { color: on(tintC, t.accent, 3), face: s.y.i });
  const sub = tt(c, k.sub, { x: g.M, y: 0, w: g.w * 0.7, size: 2.7, face: s.y.b, color: ink, name: 'Subheading', lines: 2 });
  if (sub) sub.y = Math.round((H - g.M - sub.h) * 100) / 100;
  if (head) head.y = Math.round(((sub ? sub.y : H - g.M) - 3 * u - head.h) * 100) / 100;
  an(head, E('words-rise', 400, 1200));
  an(sub, E('fade', 1200, 500));
  end(c, k, 6500);
}
void NONE; void avatar; void stripes; void scrim; void rr; void loop; void mix;
