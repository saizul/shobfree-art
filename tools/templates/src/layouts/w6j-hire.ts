/**
 * W6-J hiring posts (1200 / 1080 square and 1080 x 1920 story): split-flap departures board, newspaper classified,
 * perks bento, hiring-process route, org chart with an open seat, tear-off notice. Original compositions.
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Obj } from '@art/schema';
import {
  E, an, loop, withAlpha, mix, NONE, ak, sj, gj, bj, tt, rich, bt, end, grain, hair, vhair, badge, btn, push, on,
  parts, lbl, deep, dots, poly, circ, rr,
} from './w6j-kit.ts';

const n1 = (v: number) => (Math.round(v * 10) / 10).toString();
const apply = (k: Copy) => [k.email, k.web].filter(Boolean).join('   ·   ');

/** Departures board: dark board, header, rows of role / place / status set on split-flap cells. */
export function h6Board(c: Ctx, k: Copy) {
  const s = sj(c, k), { t } = s, { W, H, u } = c, g = gj(c, 6);
  c.bg(t.bg);
  const yel = '#ffd23f', board = '#141519', cell = '#23252b', ink = '#f4f1e8';
  const by0 = g.story ? g.top + 34 * u : g.M + 26 * u, by1 = g.story ? g.bot - 16 * u : H - g.M - 10 * u;
  const head = rich(c, k.head, { x: g.M, y: g.story ? g.top + 6 * u : g.M, w: g.w, size: bj(g, 8.4, 8.4, 9.6), face: s.y.h, color: t.ink, name: 'Headline', lines: 2, maxH: (by0 - 4 * u) - (g.story ? g.top + 6 * u : g.M) - 7 * u }, { color: push(t.accent, t.bg, 3), face: s.y.i });
  an(head, E('rise', 100, 700));
  an(tt(c, k.sub, { x: g.M, y: bt(head, g.M + 10 * u) + 1.6 * u, w: g.w, size: 2.6, face: s.y.b, color: t.muted, name: 'Subheading', lines: 2, maxH: by0 - 3 * u - (bt(head, g.M + 10 * u) + 1.6 * u) }), E('fade', 400, 500));
  an(c.rect(g.M, by0, g.w, by1 - by0, board, 'Board', { radius: 1.6 * u, shadow: { c: withAlpha('#000000', 0.25), x: 0, y: 1 * u, blur: 3 * u } }), E('rise', 300, 700));
  const P = 2.6 * u, cols = [0.5, 0.3, 0.2];
  const hy = by0 + P;
  const labs = parts(lbl(k, 'cols', 'Role|Where|Status'));
  let x = g.M + P;
  cols.forEach((cw, i) => { an(tt(c, labs[i], { x, y: hy, w: (g.w - 2 * P) * cw - 1 * u, size: 2.3, face: s.y.l, color: yel, name: `Column ${i + 1}`, lines: 1 }), E('fade', 500, 400)); x += (g.w - 2 * P) * cw; });
  const its = (k.items ?? []).slice(0, g.story ? 8 : 6), top = hy + 5 * u, rh = Math.min(bj(g, 10, 10, 12) * u, (by1 - P - top) / Math.max(1, its.length));
  its.forEach((it, i) => {
    const vals = parts(it);
    const y = top + i * rh;
    let xx = g.M + P;
    const objs: Obj[] = [];
    cols.forEach((cw, j) => {
      const w = (g.w - 2 * P) * cw - 1 * u;
      objs.push(c.rect(xx, y, w, rh - 1.2 * u, cell, `Row ${i + 1} cell ${j + 1}`, { radius: 0.5 * u }));
      objs.push(c.rect(xx, y + (rh - 1.2 * u) / 2, w, Math.max(1.5, 0.18 * u), withAlpha('#000000', 0.6), `Row ${i + 1} flap ${j + 1}`));
      const col = j === 2 ? (/(open|now|new)/i.test(vals[j] ?? '') ? '#5ee08a' : yel) : ink;
      const tx = tt(c, vals[j], { x: xx + 1.2 * u, y, w: w - 2.4 * u, size: bj(g, 2.6, 2.6, 3), face: { font: 'jetbrains-mono', weight: 700, lineH: 1.2, upper: true }, color: col, name: `Row ${i + 1} ${labs[j] ?? 'cell'}`, lines: 1 });
      if (tx) { tx.y = Math.round((y + (rh - 1.2 * u) / 2 - tx.h / 2) * 100) / 100; objs.push(tx); }
      xx += (g.w - 2 * P) * cw;
    });
    an(objs, E('flip-up', 600 + i * 140, 500));
  });
  const fy = by1 + 3 * u;
  an(tt(c, apply(k), { x: g.M, y: fy, w: g.w * 0.7, size: 2.5, face: { ...s.y.b, weight: 700 }, color: t.ink, name: 'Apply', lines: 2 }), E('fade', 1600, 400));
  an(tt(c, k.brand, { x: W / 2, y: fy, w: W / 2 - g.M, size: 2.4, face: s.y.l, color: ak(s), name: 'Company', align: 'right', lines: 1 }), E('fade', 1600, 400));
  end(c, k, 7500);
}

/** Classified ad: masthead, date line, column rules, a boxed ad with role, requirements and how to apply. */
export function h6Classified(c: Ctx, k: Copy) {
  const s = sj(c, k), { t } = s, { W, H, u } = c, g = gj(c, 6);
  const paper = '#f3efe4', ink = '#1b1a17', mut = '#5c564c';
  c.bg(paper);
  an(grain(c, '#5c4a2f', 1400, 0.07), E('fade', 0, 400));
  const mast = tt(c, lbl(k, 'paper', 'The Careers Gazette'), { x: g.M, y: g.top, w: g.w, size: bj(g, 7.4, 7.4, 8), face: { font: 'libre-caslon-display', weight: 400, lineH: 1.05, scale: 1.1 }, color: ink, name: 'Masthead', align: 'center', lines: 1 });
  an(mast, E('fade', 0, 600));
  const dl = bt(mast, g.top + 8 * u) + 1.4 * u;
  an(hair(c, g.M, dl, g.w, ink, 'Masthead rule', 0.3), E('wipe', 200, 600));
  an(tt(c, k.date, { x: g.M, y: dl + 1 * u, w: g.w, size: 2.3, face: { font: 'newsreader', weight: 700, ls: 0.14, upper: true, lineH: 1.3 }, color: mut, name: 'Date line', align: 'center', lines: 1 }), E('fade', 300, 400));
  an(hair(c, g.M, dl + 5 * u, g.w, ink, 'Date rule', 0.15), E('wipe', 300, 600));
  const top = dl + 8 * u, bot = g.bot - 2 * u;
  const colW = g.w / 3;
  // filler classified columns (greyed lines) on both sides of the ad
  const fill: Obj[] = [];
  for (let col = 0; col < 3; col++) {
    if (col) fill.push(vhair(c, g.M + col * colW, top, bot - top, withAlpha(ink, 0.3), `Column rule ${col}`, 0.1));
    for (let y = top; y < bot - 2 * u; y += 2.6 * u) fill.push(c.rect(g.M + col * colW + 1.4 * u, y, colW - 2.8 * u - ((y / u) % 7 < 1 ? colW * 0.4 : 0), Math.max(1.2, 0.5 * u), withAlpha(ink, 0.13), 'Filler line', { radius: 0.2 * u }));
  }
  an(fill, E('fade', 400, 600));
  const ax = g.M + colW * 0.3, aw = g.w - colW * 0.6, ay = top + bj(g, 4, 4, 12) * u, ah = bot - ay - bj(g, 4, 4, 14) * u;
  an(c.rect(ax - 1 * u, ay - 1 * u, aw + 2 * u, ah + 2 * u, paper, 'Ad clearing'), E('fade', 500, 400));
  an(c.rect(ax, ay, aw, ah, NONE, 'Ad box', { stroke: { c: ink, w: Math.max(2, 0.35 * u) } }), E('pop', 600, 500));
  an(c.rect(ax + 1 * u, ay + 1 * u, aw - 2 * u, ah - 2 * u, NONE, 'Ad inner box', { stroke: { c: ink, w: Math.max(1.2, 0.12 * u) } }), E('pop', 600, 500));
  const P = 4 * u, ix = ax + P, iw = aw - 2 * P;
  const kk = tt(c, k.kicker, { x: ix, y: ay + P, w: iw, size: 2.6, face: { font: 'newsreader', weight: 700, ls: 0.2, upper: true, lineH: 1.3 }, color: deep(t.accent), name: 'Kicker', align: 'center', lines: 1 });
  const hd = tt(c, k.role, { x: ix, y: bt(kk, ay + P) + 1.6 * u, w: iw, size: bj(g, 7, 7, 8), face: s.y.h, color: ink, name: 'Role', align: 'center', lines: 2 });
  const co = tt(c, k.brand, { x: ix, y: bt(hd, ay + 20 * u) + 1 * u, w: iw, size: 2.8, face: { font: 'newsreader', weight: 400, italic: true, lineH: 1.3 }, color: mut, name: 'Company', align: 'center', lines: 1 });
  an([kk, hd, co].filter(Boolean) as Obj[], E('fade', 800, 600));
  const ly = bt(co, ay + 30 * u) + 2.4 * u;
  an(c.rect(ax + aw / 2 - 5 * u, ly, 10 * u, Math.max(1.5, 0.2 * u), ink, 'Ad divider'), E('wipe', 1000, 400));
  let y = ly + 3 * u;
  (k.items ?? []).slice(0, 5).forEach((it, i) => {
    const o = tt(c, `•  ${it}`, { x: ix + 2 * u, y, w: iw - 4 * u, size: 2.6, face: { font: 'newsreader', weight: 400, lineH: 1.35, scale: 1.05 }, color: ink, name: `Requirement ${i + 1}`, lines: 2 });
    if (o && o.y + o.h < ay + ah - 12 * u) { an(o, E('fade', 1100 + i * 120, 400)); y = o.y + o.h + 1 * u; } else if (o) c.drop(o);
  });
  an(tt(c, apply(k), { x: ix, y: ay + ah - P - 3.4 * u, w: iw, size: 2.4, face: { font: 'newsreader', weight: 700, lineH: 1.3 }, color: ink, name: 'Apply', align: 'center', lines: 2 }), E('fade', 1700, 400));
  end(c, k, 7500);
}

/** Perks bento: headline + role chips, a grid of perk tiles with icons (one hero tile), apply bar. */
export function h6Perks(c: Ctx, k: Copy) {
  const s = sj(c, k), { t } = s, { W, H, u } = c, g = gj(c, 6);
  c.bg(t.bg);
  const kk = badge(c, s, k.kicker, g.M, g.top, { bg: deep(t.accent) });
  an(kk, E('pop', 0, 500));
  an(tt(c, k.brand, { x: W / 2, y: g.top + 0.6 * u, w: W / 2 - g.M, size: 2.4, face: s.y.l, color: t.muted, name: 'Company', align: 'right', lines: 1 }), E('fade', 100, 400));
  const head = rich(c, k.head, { x: g.M, y: g.top + 8 * u, w: g.w, size: bj(g, 7.4, 7.4, 8.8), face: s.y.h, color: t.ink, name: 'Headline', lines: 2, maxH: bj(g, 18, 18, 24) * u }, { color: push(t.accent, t.bg, 3), face: s.y.i });
  an(head, E('rise', 200, 700));
  // role chips
  let cx = g.M, cy = bt(head, g.top + 24 * u) + 2.4 * u;
  (parts(k.role, ',')).filter(Boolean).forEach((r, i) => {
    const ch = badge(c, s, r, cx, cy, { bg: t.ink, outline: true, size: 2.3 });
    if (ch[0] && ch[0].x + ch[0].w > W - g.M) { for (const o of ch) c.drop(o); return; }
    an(ch, E('fade', 500 + i * 100, 400));
    cx += (ch[0]?.w ?? 0) + 1.4 * u;
  });
  const top = cy + 8 * u, bot = g.bot - 10 * u, gap = 1.6 * u;
  const perks = (k.items ?? []).slice(0, g.story ? 6 : 5);
  const ICON = (k.icons ?? []);
  // layout: hero tile left (2 rows), small tiles right (2 cols)
  const rows = g.story ? 3 : 2, hw = (g.w - gap) * 0.42, sw = (g.w - gap) - hw, sh = (bot - top - gap * (rows - 1)) / rows;
  perks.forEach((p, i) => {
    const [ti, de] = parts(p);
    let x: number, y: number, w: number, h: number;
    if (i === 0) { x = g.M; y = top; w = hw; h = g.story ? sh * 2 + gap : bot - top; }
    else if (g.story && i === 5) { x = g.M; y = top + 2 * (sh + gap); w = hw; h = sh; }
    else { const j = i - 1; x = g.M + hw + gap + (j % 2) * ((sw - gap) / 2 + gap); y = top + Math.floor(j / 2) * (sh + gap); w = (sw - gap) / 2; h = sh; }
    const hero = i === 0;
    const bg = hero ? deep(t.accent) : i % 3 === 1 ? t.surface : mix(t.surface, t.accent2, 0.35);
    const ink = on(bg, hero ? '#ffffff' : t.ink);
    const r = c.rect(x, y, w, h, bg, `Perk ${i + 1} tile`, { radius: 1.8 * u, ...(hero ? {} : { stroke: { c: t.line, w: Math.max(1.2, 0.1 * u) } }) });
    const D = (hero ? 9 : 6) * u;
    const ic = c.icon(ICON[i] ?? 'lucide:star', x + 2.6 * u, y + 2.6 * u, D, hero ? ink : push(t.accent, bg, 3), `Perk ${i + 1} icon`);
    const a = tt(c, ti, { x: x + 2.6 * u, y: y + h - 2.6 * u - (de ? 9 * u : 4 * u), w: w - 5.2 * u, size: hero ? 4.4 : 2.9, face: hero ? s.y.h : { ...s.y.b, weight: 700 }, color: ink, name: `Perk ${i + 1}`, lines: 2 });
    const b = tt(c, de, { x: x + 2.6 * u, y: bt(a, y + h - 6 * u) + 0.4 * u, w: w - 5.2 * u, size: 2.3, face: s.y.b, color: ink, name: `Perk ${i + 1} note`, lines: 2 });
    if (a && b) { const over = b.y + b.h - (y + h - 2.4 * u); if (over > 0) { a.y = Math.round((a.y - over) * 100) / 100; b.y = Math.round((b.y - over) * 100) / 100; } }
    else if (a) a.y = Math.round((y + h - 2.6 * u - a.h) * 100) / 100;
    an([r, ic, a, b].filter(Boolean) as Obj[], E(hero ? 'pop' : 'rise', 700 + i * 140, 500));
  });
  const fy = g.bot - 6 * u;
  btn(c, s, k.cta, g.M, fy, { bg: t.ink, delay: 1600, size: 2.4 });
  an(tt(c, apply(k), { x: W / 2 - 4 * u, y: fy + 1.4 * u, w: W / 2 - g.M + 4 * u, size: 2.3, face: s.y.b, color: t.muted, name: 'Apply', align: 'right', lines: 1 }), E('fade', 1700, 400));
  end(c, k, 7500);
}

/** Hiring process route: role headline, dashed route with four numbered stops (icon, step, timing), apply line. */
export function h6Steps(c: Ctx, k: Copy) {
  const s = sj(c, k), { t } = s, { W, H, u } = c, g = gj(c, 7);
  c.bg(t.bg);
  an(c.path(0, 0, W, H, dots(W, H, 4 * u, 0.25 * u), withAlpha(t.ink, 0.08), 'Dot grid'), E('fade', 0, 500));
  const kk = tt(c, k.kicker, { x: g.M, y: g.top, w: g.w, size: 2.5, face: s.y.l, color: ak(s), name: 'Kicker', lines: 1 });
  an(kk, E('fade', 0, 400));
  const head = rich(c, k.head, { x: g.M, y: bt(kk, g.top) + 2 * u, w: g.w, size: bj(g, 7.4, 7.4, 8.6), face: s.y.h, color: t.ink, name: 'Headline', lines: 3, maxH: bj(g, 24, 24, 30) * u }, { color: push(t.accent, t.bg, 3), face: s.y.i });
  an(head, E('rise', 200, 700));
  const sub = tt(c, k.sub, { x: g.M, y: bt(head, g.top + 30 * u) + 2 * u, w: g.w * 0.85, size: 2.7, face: s.y.b, color: t.muted, name: 'Subheading', lines: 2 });
  an(sub, E('fade', 400, 500));
  const its = (k.items ?? []).slice(0, 4), n = Math.max(1, its.length);
  const t0 = bt(sub, H * 0.4) + bj(g, 7, 7, 10) * u, bot = g.bot - 10 * u;
  const D = bj(g, 14, 14, 13) * u;
  const top = g.story ? t0 : t0 + Math.max(0, (bot - t0 - D - 16 * u) / 2);
  const acc = deep(t.accent), ai = on(acc, '#ffffff');
  const pts: [number, number][] = [];
  if (g.story) for (let i = 0; i < n; i++) pts.push([i % 2 ? W - g.M - D / 2 - 6 * u : g.M + D / 2 + 6 * u, top + D / 2 + (i * (bot - top - D)) / Math.max(1, n - 1)]);
  else for (let i = 0; i < n; i++) pts.push([g.M + g.w / n * (i + 0.5), top + D / 2]);
  // dashed route
  let dd = '';
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, y0] = pts[i]!, [x1, y1] = pts[i + 1]!, L = Math.hypot(x1 - x0, y1 - y0), steps = Math.floor(L / (2.4 * u));
    for (let j = 0; j < steps; j += 2) { const a = j / steps, b = Math.min(1, (j + 1) / steps); dd += poly([[x0 + (x1 - x0) * a, y0 + (y1 - y0) * a - 0.3 * u], [x0 + (x1 - x0) * b, y0 + (y1 - y0) * b - 0.3 * u], [x0 + (x1 - x0) * b, y0 + (y1 - y0) * b + 0.3 * u], [x0 + (x1 - x0) * a, y0 + (y1 - y0) * a + 0.3 * u]]); }
  }
  an(c.path(0, 0, W, H, dd || 'M0 0Z', withAlpha(t.ink, 0.45), 'Route'), E('wipe', 600, 1200));
  its.forEach((it, i) => {
    const [ti, de, ic] = parts(it);
    const [px, py] = pts[i]!;
    const last = i === n - 1;
    const disc = c.circle(px, py, D / 2, last ? acc : t.surface, `Stop ${i + 1}`, { stroke: { c: acc, w: Math.max(2, 0.4 * u) } });
    const icn = c.icon(ic || 'lucide:circle-check', px - D * 0.27, py - D * 0.27, D * 0.54, last ? ai : push(t.accent, t.surface, 3), `Stop ${i + 1} icon`);
    const lw = g.story ? g.w - D - 16 * u : g.w / n - 1.6 * u;
    const lx = g.story ? (i % 2 ? px - D / 2 - 3 * u - lw : px + D / 2 + 3 * u) : Math.max(g.M, Math.min(W - g.M - lw, px - lw / 2));
    const ly = g.story ? py - 4 * u : py + D / 2 + 2.4 * u;
    const al = g.story ? (i % 2 ? 'right' : 'left') : 'center';
    const a = tt(c, `${String(i + 1).padStart(2, '0')}  ${ti}`, { x: lx, y: ly, w: lw, size: bj(g, 2.8, 2.8, 3.2), face: { ...s.y.b, weight: 700 }, color: t.ink, name: `Step ${i + 1}`, align: al, lines: 1 });
    const b = tt(c, de, { x: lx, y: bt(a, ly) + 0.6 * u, w: lw, size: 2.4, face: s.y.b, color: t.muted, name: `Step ${i + 1} note`, align: al, lines: 3 });
    an([disc, icn], E('pop', 900 + i * 250, 500));
    an([a, b].filter(Boolean) as Obj[], E('fade', 1000 + i * 250, 400));
  });
  const fy = g.bot - 4 * u;
  an(hair(c, g.M, fy - 2.4 * u, g.w, t.line, 'Footer rule'), E('wipe', 1800, 400));
  an(tt(c, apply(k), { x: g.M, y: fy, w: g.w * 0.7, size: 2.5, face: { ...s.y.b, weight: 700 }, color: t.ink, name: 'Apply', lines: 1 }), E('fade', 1900, 400));
  an(tt(c, k.brand, { x: W / 2, y: fy, w: W / 2 - g.M, size: 2.4, face: s.y.l, color: ak(s), name: 'Company', align: 'right', lines: 1 }), E('fade', 1900, 400));
  end(c, k, 8000);
}

/** Org chart: lead node, connector lines, team nodes, one dashed open seat highlighted with the role. */
export function h6Seat(c: Ctx, k: Copy) {
  const s = sj(c, k), { t } = s, { W, H, u } = c, g = gj(c, 7);
  c.bg(t.bg);
  an(grain(c, t.ink, 900, 0.05), E('fade', 0, 400));
  const kk = tt(c, k.kicker, { x: g.M, y: g.top, w: g.w, size: 2.5, face: s.y.l, color: ak(s), name: 'Kicker', align: 'center', lines: 1 });
  an(kk, E('fade', 0, 400));
  const head = rich(c, k.head, { x: g.M, y: bt(kk, g.top) + 2 * u, w: g.w, size: bj(g, 7.4, 7.4, 8.6), face: s.y.h, color: t.ink, name: 'Headline', align: 'center', lines: 2, maxH: bj(g, 18, 18, 24) * u }, { color: push(t.accent, t.bg, 3), face: s.y.i });
  an(head, E('rise', 200, 700));
  const nodes = (k.items ?? []).slice(0, 4);
  const n = Math.max(1, nodes.length), open = Number(lbl(k, 'open', String(n - 1)));
  const cols = g.story ? 2 : n, rowsN = Math.ceil(n / cols), gapX = 2 * u;
  const NH = bj(g, 11, 11, 13) * u;
  const nw = Math.min(bj(g, 30, 30, 40) * u, (g.w - gapX * (cols - 1)) / cols);
  const chartH = NH + bj(g, 9, 9, 12) * u + rowsN * NH + (rowsN - 1) * 4 * u;
  const hb = bt(head, g.top + 24 * u), avail = g.bot - 26 * u - hb;
  const ly = hb + Math.max(5 * u, (avail - chartH) / 2);
  const nodeBox = (x: number, y: number, w: number, a: string | undefined, b: string | undefined, isOpen: boolean, i: number) => {
    const bg = isOpen ? mix(t.bg, t.accent, 0.12) : t.surface;
    const r = c.rect(x, y, w, NH, bg, isOpen ? 'Open seat' : `Node ${i}`, { radius: 1.4 * u, stroke: { c: isOpen ? deep(t.accent) : t.line, w: Math.max(2, (isOpen ? 0.35 : 0.12) * u), ...(isOpen ? { dash: [1.2 * u, 0.8 * u] } : {}) } });
    const at = tt(c, a, { x: x + 1.4 * u, y: y + 1.8 * u, w: w - 2.8 * u, size: bj(g, 3, 3, 3.4), face: { ...s.y.b, weight: 700 }, color: isOpen ? push(t.accent, bg, 4.5) : on(bg, t.ink), name: `${isOpen ? 'Open seat' : 'Node ' + i} title`, align: 'center', lines: 2, maxH: NH * 0.64 });
    const b2 = tt(c, b, { x: x + 1.4 * u, y: bt(at, y + 5 * u) + 0.3 * u, w: w - 2.8 * u, size: 2.4, face: s.y.b, color: isOpen ? push(t.ink, bg, 4.6) : push(t.muted, bg, 4.6), name: `${isOpen ? 'Open seat' : 'Node ' + i} note`, align: 'center', lines: 1 });
    const objs = [at, b2].filter(Boolean) as Obj[];
    const th = Math.max(0, ...objs.map((o) => o.y + o.h)) - (at?.y ?? y);
    const dy = y + (NH - th) / 2 - (at?.y ?? y);
    for (const o of objs) o.y = Math.round((o.y + dy) * 100) / 100;
    return [r, ...objs];
  };
  const lead = parts(lbl(k, 'lead', 'Head of Design|Team lead'));
  const lw = Math.min(nw * 1.1, g.w);
  an(nodeBox(W / 2 - lw / 2, ly, lw, lead[0], lead[1], false, 0), E('drop', 400, 600));
  const rowY = ly + NH + bj(g, 9, 9, 12) * u;
  const totalW = cols * nw + (cols - 1) * gapX, x0 = W / 2 - totalW / 2;
  const lineC = withAlpha(t.ink, 0.4), lt = Math.max(2, 0.25 * u);
  const midY = ly + NH + (rowY - ly - NH) / 2;
  an(c.rect(W / 2 - lt / 2, ly + NH, lt, midY - ly - NH, lineC, 'Connector stem'), E('wipe', 600, 400));
  an(c.rect(x0 + nw / 2, midY, totalW - nw, lt, lineC, 'Connector bar'), E('wipe', 700, 400));
  nodes.forEach((nd, i) => {
    const [a, b] = parts(nd);
    const col = i % cols, row = Math.floor(i / cols);
    const x = x0 + col * (nw + gapX), y = rowY + row * (NH + 4 * u);
    if (row === 0) an(c.rect(x + nw / 2 - lt / 2, midY, lt, rowY - midY, lineC, `Connector ${i + 1}`), E('wipe', 800, 300));
    const isOpen = i === open;
    an(nodeBox(x, y, nw, isOpen ? k.role : a, isOpen ? lbl(k, 'openNote', 'Could be you') : b, isOpen, i + 1), E(isOpen ? 'pop' : 'drop', 900 + i * 150, 500), isOpen ? loop('pulse', 1800) : undefined);
  });
  const by = rowY + rowsN * NH + (rowsN - 1) * 4 * u + 5 * u;
  const sub = tt(c, k.sub, { x: g.M + 4 * u, y: by, w: g.w - 8 * u, size: bj(g, 2.8, 2.8, 3.2), face: s.y.b, color: t.muted, name: 'Subheading', align: 'center', lines: 3, maxH: g.bot - 15 * u - by });
  an(sub, E('fade', 1500, 500));
  btn(c, s, k.cta, W / 2, g.bot - 13 * u, { bg: deep(t.accent), anchor: 'center', delay: 1700, size: 2.4 });
  an(tt(c, apply(k), { x: g.M, y: g.bot - 3 * u, w: g.w, size: 2.3, face: s.y.b, color: t.muted, name: 'Apply', align: 'center', lines: 1 }), E('fade', 1800, 400));
  end(c, k, 7500);
}

/** Tear-off notice: pinned paper with big "hiring" type, role and details, cut tabs with the contact at the bottom. */
export function h6Notice(c: Ctx, k: Copy) {
  const s = sj(c, k), { t } = s, { W, H, u } = c, g = gj(c, 6);
  c.bg(t.bg);
  an(c.path(0, 0, W, H, dots(W, H, 2.4 * u, 0.3 * u), withAlpha(t.ink, 0.08), 'Board texture'), E('fade', 0, 400));
  const px = g.M + 2 * u, pw = g.w - 4 * u, py = g.top + 2 * u, tabsH = bj(g, 21, 21, 24) * u, ph = g.bot - py - tabsH - 1 * u;
  const paper = '#fffdf6', ink = '#1d1b18', mut = '#5f594f';
  an(c.rect(px, py, pw, ph + tabsH, paper, 'Paper', { shadow: { c: withAlpha('#000000', 0.18), x: 0, y: 1 * u, blur: 3 * u } }), E('drop', 0, 700));
  an(c.circle(W / 2, py + 2.4 * u, 1.6 * u, deep(t.accent), 'Pin', { shadow: { c: withAlpha('#000000', 0.3), x: 0.3 * u, y: 0.5 * u, blur: 0.8 * u } }), E('pop', 500, 400));
  const P = 5 * u, ix = px + P, iw = pw - 2 * P;
  const big = tt(c, k.head, { x: ix, y: py + 6 * u, w: iw, size: bj(g, 14, 14, 16), face: s.y.h, color: deep(t.accent), name: 'Headline', align: 'center', lines: 2, maxH: ph * 0.34 });
  an(big, E('stomp', 600, 500));
  const role = tt(c, k.role, { x: ix, y: bt(big, py + 20 * u) + 2 * u, w: iw, size: bj(g, 4.6, 4.6, 5.4), face: { ...s.y.b, weight: 700 }, color: ink, name: 'Role', align: 'center', lines: 2 });
  an(role, E('fade', 900, 500));
  const sub = tt(c, k.sub, { x: ix, y: bt(role, py + 30 * u) + 1.6 * u, w: iw, size: bj(g, 2.8, 2.8, 3.6), face: s.y.b, color: mut, name: 'Details', align: 'center', lines: 5, maxH: py + ph - 8 * u - (bt(role, py + 30 * u) + 1.6 * u) });
  an(sub, E('fade', 1100, 500));
  an(tt(c, k.brand, { x: ix, y: py + ph - 5 * u, w: iw, size: 2.4, face: s.y.l, color: ink, name: 'Company', align: 'center', lines: 1 }), E('fade', 1200, 400));
  // tabs
  const n = g.story ? 6 : 7, tw = pw / n, ty = py + ph;
  let cut = '';
  for (let i = 1; i < n; i++) cut += rr(px + i * tw - 0.15 * u, ty, Math.max(1.5, 0.3 * u), tabsH, 0);
  let dash = '';
  for (let x = px; x < px + pw; x += 1.6 * u) dash += rr(x, ty, 0.8 * u, Math.max(1.2, 0.15 * u), 0);
  an(c.path(0, 0, W, H, cut + dash, t.bg, 'Tab cuts'), E('fade', 1300, 400));
  const contact = lbl(k, 'tab', k.phone ?? '');
  for (let i = 0; i < n; i++) {
    const tx = tt(c, contact, { x: 0, y: 0, w: tabsH - 2 * u, size: 2.3, face: { ...s.y.b, weight: 700 }, color: ink, name: `Tab ${i + 1}`, align: 'center', lines: 1, extra: { rot: -90 } });
    if (tx) { tx.x = Math.round((px + i * tw + tw / 2 - tx.w / 2) * 100) / 100; tx.y = Math.round((ty + tabsH / 2 - tx.h / 2) * 100) / 100; c.overlapOk.add(tx.id); an(tx, E('fade', 1400 + i * 60, 300)); }
  }
  end(c, k, 7000);
}
void vhair; void circ; void n1; void mix;
