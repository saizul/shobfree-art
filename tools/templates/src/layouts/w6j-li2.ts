/**
 * W6-J LinkedIn posts II (1200 x 1200): report launch with drawn document stack, live session window, award seal with
 * ribbons, case study columns, funnel diagram, poll with result bars, guide cover on gradient mesh, full-bleed photo
 * story. Original compositions.
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Obj } from '@art/schema';
import {
  E, an, loop, withAlpha, mix, NONE, ak, sj, gj, tt, rich, bt, lockup, end, grain, hair, badge, byline, pic, btn, mesh,
  seal, win, push, on, parts, lbl, deep, poly, dots, scrim, stripes, arrowD, chevD, circ,
} from './w6j-kit.ts';

const n1 = (v: number) => (Math.round(v * 10) / 10).toString();

/** Report launch: stacked drawn report pages (cover with pattern + title), headline, summary, download button. */
export function j6Report(c: Ctx, k: Copy) {
  const s = sj(c, k), { t } = s, { W, H, u } = c, g = gj(c, 7);
  c.bg(t.bg);
  an(c.rect(W * 0.46, 0, W * 0.54, H, t.bg2, 'Side field'), E('fade', 0, 600));
  an(c.path(W * 0.46, 0, W * 0.54, H, dots(W * 0.54, H, 3.2 * u, 0.22 * u), withAlpha(t.ink, 0.12), 'Dot texture'), E('fade', 100, 800));
  const dw = W * 0.38, dh = dw * 1.36, dx = W * 0.54, dy = (H - dh) / 2 + 2 * u;
  const cv = deep(t.accent), ci = on(cv, t.onAccent);
  an(c.rect(dx + 4.4 * u, dy - 3.2 * u, dw, dh, mix(t.surface, t.bg2, 0.5), 'Back page', { radius: 0.8 * u, shadow: { c: withAlpha('#000000', 0.12), x: 0, y: 0.6 * u, blur: 2 * u } }), E('rise', 200, 700));
  an(c.rect(dx + 2.2 * u, dy - 1.6 * u, dw, dh, t.surface, 'Middle page', { radius: 0.8 * u, shadow: { c: withAlpha('#000000', 0.12), x: 0, y: 0.6 * u, blur: 2 * u } }), E('rise', 300, 700));
  const cover = c.rect(dx, dy, dw, dh, cv, 'Report cover', { radius: 0.8 * u, shadow: { c: withAlpha('#000000', 0.25), x: 0, y: 1.4 * u, blur: 4 * u } });
  const pat = c.path(dx, dy + dh * 0.46, dw, dh * 0.54, stripes(dw, dh * 0.54, 3 * u, 0.9 * u, 0.6), withAlpha(ci, 0.12), 'Cover pattern');
  const ct = tt(c, k.off, { x: dx + 3.4 * u, y: dy + 4 * u, w: dw - 6.8 * u, size: 2.3, face: s.y.l, color: ci, name: 'Cover label', lines: 1 });
  const cTitle = tt(c, lbl(k, 'cover', 'Annual Report'), { x: dx + 3.4 * u, y: bt(ct, dy + 6 * u) + 2 * u, w: dw - 6.8 * u, size: 5.2, face: s.y.h, color: ci, name: 'Cover title', lines: 3 });
  const cb = tt(c, k.brand, { x: dx + 3.4 * u, y: dy + dh - 6 * u, w: dw - 6.8 * u, size: 2.3, face: s.y.l, color: ci, name: 'Cover brand', lines: 1 });
  an([cover, pat, ct, cTitle, cb].filter(Boolean) as Obj[], E('rise', 450, 800));
  an(lockup(c, k.brand, g.M, g.M, t.ink, s, { size: 2.4 }), E('fade', 0, 500));
  const kick = tt(c, k.kicker, { x: g.M, y: H * 0.3, w: W * 0.4, size: 2.5, face: s.y.l, color: ak(s), name: 'Kicker', lines: 2 });
  an(kick, E('fade', 600, 500));
  const head = rich(c, k.head, { x: g.M, y: bt(kick, H * 0.3) + 2 * u, w: W * 0.4 - 2 * u, size: 6.6, face: s.y.h, color: t.ink, name: 'Headline', lines: 4, maxH: 32 * u }, { color: push(t.accent, t.bg, 3), face: s.y.i });
  an(head, E('rise', 800, 700));
  const sub = tt(c, k.sub, { x: g.M, y: bt(head, H * 0.6) + 2.4 * u, w: W * 0.38 - 2 * u, size: 2.6, face: s.y.b, color: t.muted, name: 'Summary', lines: 5 });
  an(sub, E('fade', 1100, 500));
  btn(c, s, k.cta, g.M, Math.min(bt(sub, H * 0.7) + 4 * u, H - g.M - 8 * u), { bg: deep(t.accent), delay: 1400 });
  an(tt(c, k.web, { x: g.M, y: H - g.M - 3 * u, w: W * 0.46 - g.M - 1 * u, size: 2.3, face: s.y.b, color: t.muted, name: 'Website', lines: 1 }), E('fade', 1600, 400));
  end(c, k, 7500);
}

/** Live session: window with photo + LIVE badge + lower-third name bar, title, date / time row. */
export function j6Live(c: Ctx, k: Copy) {
  const s = sj(c, k), { t } = s, { W, H, u } = c, g = gj(c, 7);
  c.bg({ t: 'linear', angle: 160, stops: [{ o: 0, c: t.bg }, { o: 1, c: t.bg2 }] });
  an(mesh(c, [t.accent2, t.accent], [[0.9, 0.05, 0.45], [0.05, 0.95, 0.4]]).map((m) => { m.opacity = t.dark ? 0.35 : 0.5; return m; }), E('fade', 0, 900));
  const wx = g.M, wy = g.M, ww = g.w, wh = H * 0.56;
  const w0 = win(c, wx, wy, ww, wh, t.surface, mix(t.surface, t.ink, 0.08), withAlpha(t.ink, 0.35), 'Video window');
  an(w0.objs, E('rise', 100, 700));
  const P = 1.6 * u;
  an(pic(c, k, 0, wx + P, w0.top + P * 0.4, ww - 2 * P, wy + wh - P - (w0.top + P * 0.4), { radius: 1 * u, name: 'Session photo' }), E('fade', 300, 800));
  const red = '#d92d20';
  const lv = badge(c, s, lbl(k, 'live', 'Live'), wx + P + 2.4 * u, w0.top + 2.4 * u, { bg: red, color: '#ffffff', radius: 0.6 * u });
  an(lv, E('pop', 600, 500), loop('pulse', 1400));
  const lw = ww * 0.56, lh = 9.5 * u, lx = wx + P + 2.4 * u, ly = wy + wh - P - 2.4 * u - lh;
  an(c.rect(lx, ly, lw, lh, withAlpha('#0d0d10', 0.82), 'Lower third', { radius: 0.8 * u }), E('pan', 800, 600));
  an(c.rect(lx, ly, 0.8 * u, lh, t.accent, 'Lower third accent'), E('pan', 800, 600));
  const nm = tt(c, k.name, { x: lx + 3 * u, y: ly + 1.6 * u, w: lw - 5 * u, size: 2.9, face: { ...s.y.b, weight: 700 }, color: '#ffffff', name: 'Host name', lines: 1 });
  an(nm, E('fade', 1000, 500));
  an(tt(c, k.role, { x: lx + 3 * u, y: bt(nm, ly + 4 * u) + 0.4 * u, w: lw - 5 * u, size: 2.3, face: s.y.b, color: '#d9d9e0', name: 'Host role', lines: 1 }), E('fade', 1100, 500));
  const kick = tt(c, k.kicker, { x: g.M, y: wy + wh + 5 * u, w: g.w * 0.6, size: 2.5, face: s.y.l, color: ak(s, t.bg2), name: 'Kicker', lines: 1 });
  an(kick, E('fade', 1200, 500));
  const head = rich(c, k.head, { x: g.M, y: bt(kick, wy + wh + 6 * u) + 1.6 * u, w: g.w, size: 5.8, face: s.y.h, color: t.ink, name: 'Session title', lines: 2, maxH: 16 * u }, { color: push(t.accent, t.bg2, 3), face: s.y.i });
  an(head, E('rise', 1300, 700));
  const fy = H - g.M - 3.4 * u;
  an(tt(c, [k.date, k.time].filter(Boolean).join('   ·   '), { x: g.M, y: fy, w: g.w * 0.6, size: 2.6, face: { ...s.y.b, weight: 700 }, color: t.ink, name: 'When', lines: 1 }), E('fade', 1600, 500));
  an(tt(c, k.web, { x: W / 2, y: fy, w: W / 2 - g.M, size: 2.4, face: s.y.l, color: ak(s, t.bg2), name: 'Link', align: 'right', lines: 1 }), E('fade', 1700, 500));
  end(c, k, 7000);
}

/** Award: burst seal with ribbon tails and stars, award name, headline, thanks, brand footer. */
export function j6Award(c: Ctx, k: Copy) {
  const s = sj(c, k), { t } = s, { W, H, u } = c, g = gj(c, 8);
  c.bg(t.bg);
  an(grain(c, t.ink, 900, 0.04), E('fade', 0, 500));
  an(c.rect(g.M * 0.6, g.M * 0.6, W - g.M * 1.2, H - g.M * 1.2, NONE, 'Border', { stroke: { c: withAlpha(t.accent, 0.5), w: Math.max(2, 0.2 * u) } }), E('fade', 0, 700));
  const D = 28 * u, sx = W / 2 - D / 2, sy = g.M + 4 * u;
  const gold = t.accent, deepG = mix(gold, '#000000', 0.25);
  const tl = poly([[W / 2 - D * 0.28, sy + D * 0.6], [W / 2 - D * 0.06, sy + D * 0.7], [W / 2 - D * 0.18, sy + D * 1.18], [W / 2 - D * 0.26, sy + D * 1.06], [W / 2 - D * 0.38, sy + D * 1.12]]);
  const tr = poly([[W / 2 + D * 0.28, sy + D * 0.6], [W / 2 + D * 0.38, sy + D * 1.12], [W / 2 + D * 0.26, sy + D * 1.06], [W / 2 + D * 0.18, sy + D * 1.18], [W / 2 + D * 0.06, sy + D * 0.7]]);
  an(c.path(0, 0, W, H, tl + tr, deepG, 'Ribbon tails'), E('drop', 300, 700));
  an(c.path(sx, sy, D, D, seal(D, 28, 0.9), gold, 'Seal burst'), E('pop', 200, 700), loop('spin', 24000));
  an(c.circle(W / 2, sy + D / 2, D * 0.36, deepG, 'Seal disc'), E('pop', 300, 700));
  an(c.circle(W / 2, sy + D / 2, D * 0.32, NONE, 'Seal ring', { stroke: { c: withAlpha('#ffffff', 0.6), w: Math.max(2, 0.18 * u) } }), E('pop', 300, 700));
  const sw = on(deepG, '#ffffff', 3);
  const yr = tt(c, k.off, { x: sx + D * 0.18, y: 0, w: D * 0.64, size: 6, face: s.y.h, color: sw, name: 'Seal text', align: 'center', lines: 1 });
  if (yr) { yr.y = Math.round((sy + D / 2 - yr.h / 2) * 100) / 100; an(yr, E('pop', 500, 600)); }
  const ay = sy + D * 1.22 + 3 * u;
  const an1 = tt(c, k.kicker, { x: g.M, y: ay, w: g.w, size: 2.6, face: s.y.l, color: ak(s), name: 'Award name', align: 'center', lines: 2 });
  an(an1, E('fade', 700, 500));
  const head = rich(c, k.head, { x: g.M + 2 * u, y: bt(an1, ay) + 2 * u, w: g.w - 4 * u, size: 7, face: s.y.h, color: t.ink, name: 'Headline', align: 'center', lines: 3, maxH: 24 * u }, { color: push(t.accent, t.bg, 3), face: s.y.i });
  an(head, E('rise', 900, 700));
  const sub = tt(c, k.sub, { x: g.M + 8 * u, y: bt(head, H * 0.7) + 2.4 * u, w: g.w - 16 * u, size: 2.7, face: s.y.b, color: t.muted, name: 'Thanks', align: 'center', lines: 3, maxH: H - g.M - 6.5 * u - (bt(head, H * 0.7) + 2.4 * u) });
  an(sub, E('fade', 1200, 500));
  an(lockup(c, k.brand, W / 2, H - g.M - 3.6 * u, t.ink, s, { size: 2.1, align: 'center' }), E('fade', 1400, 500));
  end(c, k, 7500);
}

/** Case study: header, result band with big metric, three columns (challenge / approach / result) with index chips. */
export function j6Case(c: Ctx, k: Copy) {
  const s = sj(c, k), { t } = s, { W, H, u } = c, g = gj(c, 7);
  c.bg(t.bg);
  an(tt(c, k.kicker, { x: g.M, y: g.M, w: g.w * 0.6, size: 2.4, face: s.y.l, color: ak(s), name: 'Kicker', lines: 1 }), E('fade', 0, 500));
  an(tt(c, k.brand, { x: W / 2, y: g.M, w: W / 2 - g.M, size: 2.4, face: s.y.l, color: t.muted, name: 'Brand', align: 'right', lines: 1 }), E('fade', 0, 500));
  const head = rich(c, k.head, { x: g.M, y: g.M + 6 * u, w: g.w * 0.92, size: 6.6, face: s.y.h, color: t.ink, name: 'Headline', lines: 3, maxH: 24 * u }, { color: push(t.accent, t.bg, 3), face: s.y.i });
  an(head, E('rise', 200, 700));
  const by0 = bt(head, g.M + 30 * u) + 4 * u, bh = 22 * u, band = deep(t.accent), bi = on(band, t.onAccent);
  an(c.rect(0, by0, W, bh, band, 'Result band'), E('wipe', 400, 800));
  an(c.path(W * 0.62, by0, W * 0.38, bh, stripes(W * 0.38, bh, 2.6 * u, 0.5 * u, 0.8), withAlpha(bi, 0.1), 'Band texture'), E('fade', 600, 600));
  const st = k.stats?.[0];
  const v = tt(c, st?.v, { x: g.M, y: 0, w: g.w * 0.45, size: 12, face: s.y.h, color: bi, name: 'Result figure', lines: 1 });
  if (v) { v.y = Math.round((by0 + bh / 2 - v.h / 2) * 100) / 100; an(v, E('rise', 700, 700)); }
  const vl = tt(c, st?.l, { x: g.M + g.w * 0.48, y: 0, w: g.w * 0.5, size: 3, face: { ...s.y.b, weight: 700 }, color: bi, name: 'Result label', lines: 3 });
  if (vl) { vl.y = Math.round((by0 + bh / 2 - vl.h / 2) * 100) / 100; an(vl, E('fade', 900, 500)); }
  const its = (k.items ?? []).slice(0, 3), cy = by0 + bh + 6 * u, cw = (g.w - 6 * u) / 3;
  its.forEach((it, i) => {
    const [a, b] = parts(it);
    const x = g.M + i * (cw + 3 * u);
    const chip = badge(c, s, String(i + 1).padStart(2, '0'), x, cy, { bg: i === 2 ? band : t.ink, size: 2.3 });
    const ti = tt(c, a, { x, y: cy + 6.4 * u, w: cw, size: 3.2, face: { ...s.y.b, weight: 700 }, color: t.ink, name: `Column ${i + 1} title`, lines: 1 });
    const de = tt(c, b, { x, y: bt(ti, cy + 10 * u) + 1 * u, w: cw, size: 2.4, face: s.y.b, color: t.muted, name: `Column ${i + 1} text`, lines: 6, maxH: H - g.M - 6 * u - (bt(ti, cy + 10 * u) + 1 * u) });
    an([...chip, ti, de].filter(Boolean) as Obj[], E('rise', 1100 + i * 200, 600));
  });
  an(tt(c, k.web, { x: g.M, y: H - g.M - 3 * u, w: g.w, size: 2.3, face: s.y.l, color: t.muted, name: 'Footer', lines: 1 }), E('fade', 1800, 400));
  end(c, k, 7500);
}

/** Funnel: headline left, four stacked trapezoid stages narrowing downward with values, conversion notes. */
export function j6Funnel(c: Ctx, k: Copy) {
  const s = sj(c, k), { t } = s, { W, H, u } = c, g = gj(c, 7);
  c.bg(t.bg);
  an(tt(c, k.kicker, { x: g.M, y: g.M, w: g.w, size: 2.4, face: s.y.l, color: ak(s), name: 'Kicker', lines: 1 }), E('fade', 0, 500));
  const head = rich(c, k.head, { x: g.M, y: g.M + 5 * u, w: g.w, size: 6, face: s.y.h, color: t.ink, name: 'Headline', lines: 2, maxH: 16 * u }, { color: push(t.accent, t.bg, 3), face: s.y.i });
  an(head, E('rise', 200, 700));
  const its = (k.items ?? []).slice(0, 4), n = Math.max(1, its.length);
  const top = bt(head, g.M + 20 * u) + 5 * u, bot = H - g.M - 7 * u, gap = 1.4 * u, sh = (bot - top - gap * (n - 1)) / n;
  const fw = g.w * 0.62, fx = g.M, cx = fx + fw / 2;
  its.forEach((it, i) => {
    const [name, val, note] = parts(it);
    const y = top + i * (sh + gap);
    const w0 = fw * (1 - i * 0.17), w1 = fw * (1 - (i + 1) * 0.17);
    const col = mix(deep(t.accent), t.bg, i * 0.16);
    const fill = i === 0 ? deep(t.accent) : col;
    const ink = on(fill, '#ffffff');
    const sh0 = c.path(cx - w0 / 2, y, w0, sh, poly([[0, 0], [w0, 0], [w0 / 2 + w1 / 2, sh], [w0 / 2 - w1 / 2, sh]]), fill, `Stage ${i + 1}`);
    const a = tt(c, name, { x: cx - w0 * 0.45, y: y + sh * 0.14, w: w0 * 0.9, size: 2.6, face: s.y.l, color: ink, name: `Stage ${i + 1} name`, align: 'center', lines: 1 });
    const b = tt(c, val, { x: cx - w1 / 2 + 1 * u, y: bt(a, y + sh * 0.3) + 0.4 * u, w: w1 - 2 * u, size: 4.6, face: s.y.h, color: ink, name: `Stage ${i + 1} value`, align: 'center', lines: 1, maxH: y + sh - bt(a, y + sh * 0.3) - 1 * u });
    const nx = fx + fw + 4 * u;
    const nt = tt(c, note, { x: nx, y: y + sh * 0.3, w: W - g.M - nx, size: 2.5, face: s.y.b, color: t.muted, name: `Stage ${i + 1} note`, lines: 2 });
    const ln = c.rect(cx + w0 / 2 + 1 * u, y + sh * 0.3 + 1.2 * u, Math.max(0, nx - (cx + w0 / 2) - 2 * u), Math.max(1.5, 0.12 * u), t.line, `Stage ${i + 1} leader`);
    an([sh0, a, b, ln, nt].filter(Boolean) as Obj[], E('drop', 500 + i * 220, 600));
  });
  an(tt(c, [k.brand, k.note ?? 'Sample figures'].filter(Boolean).join('  ·  '), { x: g.M, y: H - g.M - 3 * u, w: g.w, size: 2.3, face: s.y.b, color: t.muted, name: 'Footer', lines: 1 }), E('fade', 1700, 400));
  end(c, k, 7500);
}

/** Poll: question card, four option rows with result bars (one leading), vote cue. */
export function j6Poll(c: Ctx, k: Copy) {
  const s = sj(c, k), { t } = s, { W, H, u } = c, g = gj(c, 7);
  c.bg(t.bg);
  an(c.path(0, 0, W, H, dots(W, H, 4 * u, 0.25 * u), withAlpha(t.ink, 0.1), 'Dot grid'), E('fade', 0, 700));
  an(badge(c, s, k.kicker, g.M, g.M, { bg: t.ink }), E('pop', 0, 500));
  an(tt(c, k.brand, { x: W / 2, y: g.M + 0.6 * u, w: W / 2 - g.M, size: 2.4, face: s.y.l, color: t.muted, name: 'Brand', align: 'right', lines: 1 }), E('fade', 100, 500));
  const head = rich(c, k.head, { x: g.M, y: g.M + 9 * u, w: g.w, size: 7.4, face: s.y.h, color: t.ink, name: 'Question', lines: 3, maxH: 27 * u }, { color: push(t.accent, t.bg, 3), face: s.y.i });
  an(head, E('rise', 200, 700));
  const its = (k.items ?? []).slice(0, 4), top = bt(head, g.M + 36 * u) + 5 * u, bot = H - g.M - 8 * u;
  const rh = Math.min(13 * u, (bot - top) / Math.max(1, its.length)), bh = rh - 2.4 * u;
  const vals = its.map((it) => Number(parts(it)[1]) || 0), mx = Math.max(...vals);
  its.forEach((it, i) => {
    const [opt, pc] = parts(it);
    const y = top + i * rh, lead = vals[i] === mx;
    const track = c.rect(g.M, y, g.w, bh, t.surface, `Option ${i + 1} track`, { radius: bh / 2, stroke: { c: t.line, w: Math.max(1.5, 0.12 * u) } });
    const fillC = lead ? deep(t.accent) : mix(t.accent, t.surface, 0.72);
    const bar = c.rect(g.M, y, Math.max(bh, (g.w * (vals[i] ?? 0)) / 100), bh, fillC, `Option ${i + 1} bar`, { radius: bh / 2 });
    const ink = on(lead ? fillC : mix(fillC, t.surface, 0.3), t.ink);
    const ot = tt(c, opt, { x: g.M + 3 * u, y: y + bh / 2 - 1.7 * u, w: g.w * 0.7, size: 2.8, face: { ...s.y.b, weight: lead ? 700 : 500 }, color: ink, name: `Option ${i + 1}`, lines: 1 });
    const pt = tt(c, `${pc}%`, { x: g.M + g.w * 0.75, y: y + bh / 2 - 1.7 * u, w: g.w * 0.25 - 3 * u, size: 2.8, face: { ...s.y.b, weight: 700 }, color: on(t.surface, t.ink), name: `Option ${i + 1} result`, align: 'right', lines: 1 });
    if (ot) ot.y = Math.round((y + bh / 2 - ot.h / 2) * 100) / 100;
    if (pt) pt.y = Math.round((y + bh / 2 - pt.h / 2) * 100) / 100;
    an(track, E('fade', 600 + i * 150, 400));
    an(bar, E('wipe', 900 + i * 150, 900));
    an([ot, pt].filter(Boolean) as Obj[], E('fade', 800 + i * 150, 400));
  });
  an(tt(c, k.cta, { x: g.M, y: H - g.M - 3.4 * u, w: g.w * 0.6, size: 2.6, face: s.y.l, color: ak(s), name: 'Vote cue', lines: 1 }), E('fade', 1700, 400), loop('pulse', 1800));
  an(tt(c, k.note ?? 'Sample results', { x: W / 2, y: H - g.M - 3.2 * u, w: W / 2 - g.M, size: 2.3, face: s.y.b, color: t.muted, name: 'Footnote', align: 'right', lines: 1 }), E('fade', 1800, 400));
  end(c, k, 7500);
}

/** Guide cover (document post): gradient mesh, frosted card, contents list with page numbers, swipe cue. */
export function j6Guide(c: Ctx, k: Copy) {
  const s = sj(c, k), { t } = s, { W, H, u } = c, g = gj(c, 7);
  c.bg(t.bg);
  an(mesh(c, [t.accent, t.accent2, mix(t.accent, t.bg, 0.5)]).map((m) => { m.opacity = 0.75; return m; }), E('fade', 0, 1000));
  const cx0 = g.M, cy0 = g.M, cw = g.w, ch = H - 2 * g.M;
  const card = t.dark ? '#141414' : '#ffffff';
  an(c.rect(cx0, cy0, cw, ch, withAlpha(card, 0.78), 'Frosted card', { radius: 3 * u, stroke: { c: withAlpha('#ffffff', 0.5), w: Math.max(2, 0.15 * u) } }), E('rise', 200, 800));
  const ink = t.dark ? '#f4f4f2' : '#141414', mut = t.dark ? '#c9c9c4' : '#4a4a4a';
  const P = 6 * u, ix = cx0 + P, iw = cw - 2 * P;
  an(lockup(c, k.brand, ix, cy0 + P, ink, s, { size: 2.3 }), E('fade', 300, 500));
  an(tt(c, k.off, { x: ix + iw / 2, y: cy0 + P + 0.6 * u, w: iw / 2, size: 2.3, face: s.y.l, color: mut, name: 'Guide label', align: 'right', lines: 1 }), E('fade', 300, 500));
  const head = rich(c, k.head, { x: ix, y: cy0 + P + 12 * u, w: iw, size: 8.4, face: s.y.h, color: ink, name: 'Guide title', lines: 3, maxH: 32 * u }, { color: push(t.accent, card, 3), face: s.y.i });
  an(head, E('rise', 500, 800));
  const sub = tt(c, k.sub, { x: ix, y: bt(head, H * 0.45) + 2 * u, w: iw * 0.8, size: 2.8, face: s.y.b, color: mut, name: 'Summary', lines: 2 });
  an(sub, E('fade', 800, 500));
  const its = (k.items ?? []).slice(0, 4), top = bt(sub, H * 0.55) + 5 * u, bot = cy0 + ch - P - 6 * u;
  const rh = Math.min(7.5 * u, (bot - top) / Math.max(1, its.length));
  its.forEach((it, i) => {
    const y = top + i * rh;
    const r = hair(c, ix, y, iw, withAlpha(ink, 0.25), `Contents rule ${i + 1}`);
    const n = tt(c, String(i + 1).padStart(2, '0'), { x: ix, y: y + rh * 0.24, w: 8 * u, size: 2.4, face: s.y.l, color: push(t.accent, card, 4.5), name: `Chapter ${i + 1} number`, lines: 1 });
    const a = tt(c, it, { x: ix + 9 * u, y: y + rh * 0.2, w: iw - 20 * u, size: 2.9, face: { ...s.y.b, weight: 600 }, color: ink, name: `Chapter ${i + 1}`, lines: 1 });
    const p = tt(c, `p. ${String(3 + i * 4).padStart(2, '0')}`, { x: ix + iw - 10 * u, y: y + rh * 0.24, w: 10 * u, size: 2.3, face: s.y.l, color: mut, name: `Chapter ${i + 1} page`, align: 'right', lines: 1 });
    an([r, n, a, p].filter(Boolean) as Obj[], E('fade', 1000 + i * 150, 500));
  });
  const sw = tt(c, k.cta, { x: ix + iw / 2, y: cy0 + ch - P - 3 * u, w: iw / 2 - 6 * u, size: 2.4, face: s.y.l, color: ink, name: 'Swipe cue', align: 'right', lines: 1 });
  if (sw) {
    an(sw, E('fade', 1700, 400));
    an(c.path(ix + iw - 4 * u, sw.y + sw.h / 2 - 1.3 * u, 4 * u, 2.6 * u, arrowD(4 * u, 2.6 * u, 0.22), ink, 'Swipe arrow'), E('pan', 1800, 400), loop('float', 2200));
  }
  end(c, k, 7000);
}

/** Photo story: full-bleed photo, dark scrim, brand chip, headline + byline set over the photo. */
export function j6Photo(c: Ctx, k: Copy) {
  const s = sj(c, k), { t } = s, { W, H, u } = c, g = gj(c, 7);
  c.bg('#111111');
  an(pic(c, k, 0, 0, 0, W, H, { name: 'Background photo' }), E('fade', 0, 900));
  an(scrim(c, 0, H * 0.3, W, H * 0.7, '#0b0b0d', 0.92), E('fade', 0, 600));
  an(scrim(c, 0, 0, W, H * 0.24, '#0b0b0d', 0.78, 'down', 'Top shade'), E('fade', 0, 600));
  an(lockup(c, k.brand, g.M, g.M, '#ffffff', s, { size: 2.4 }), E('fade', 200, 500));
  an(badge(c, s, k.kicker, W - g.M, g.M - 0.4 * u, { bg: deep(t.accent), anchor: 'right' }), E('pop', 300, 500));
  const fy = H - g.M - 8 * u;
  const sub = tt(c, k.sub, { x: g.M, y: 0, w: g.w * 0.8, size: 2.8, face: s.y.b, color: '#e6e6e6', name: 'Subheading', lines: 3 });
  const head = rich(c, k.head, { x: g.M, y: 0, w: g.w * 0.94, size: 8, face: s.y.h, color: '#ffffff', name: 'Headline', lines: 3, maxH: 30 * u }, { color: on('#0b0b0d', mix(t.accent, '#ffffff', 0.35), 4.5), face: s.y.i });
  if (sub) sub.y = Math.round((fy - 5 * u - sub.h) * 100) / 100;
  if (head) head.y = Math.round(((sub ? sub.y : fy - 5 * u) - 2.4 * u - head.h) * 100) / 100;
  an(head, E('rise', 500, 800));
  an(sub, E('fade', 900, 500));
  an(hair(c, g.M, fy - 2.4 * u, g.w, withAlpha('#ffffff', 0.35), 'Byline rule'), E('wipe', 1000, 600));
  an(byline(c, s, k.name, k.role, g.M, fy, g.w * 0.6, { D: 7, ink: '#ffffff', mut: '#d6d6d6', size: 2.6 }).objs, E('fade', 1200, 500));
  an(tt(c, k.date, { x: W / 2, y: fy + 2.2 * u, w: W / 2 - g.M, size: 2.3, face: s.y.l, color: '#e0e0e0', name: 'Date', align: 'right', lines: 1 }), E('fade', 1300, 500));
  end(c, k, 7000);
}
void chevD; void circ; void n1; void ak;
