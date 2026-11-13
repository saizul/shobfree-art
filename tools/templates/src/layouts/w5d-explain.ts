/**
 * W5-D video layouts (16:9): explainer scenes (steps, stats, compare, timeline, multi-page explainer) and lower thirds.
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  an, E, LP, done, scr, lab, on, T, col, cta, hface, mix, alpha, frame, grad, radial, dashRing, dots, slashes, checkD, crossD,
  parts, inkOn, pp, rrect, vc, plusField, scan, brackets, triField,
} from './w5d-kit.ts';

/** Section header (kicker + headline) at the top; returns the bottom y. */
function header(c: Ctx, k: Copy, x: number, w: number, y: number, align: 'left' | 'center' = 'left', bg: string | string[] = c.pal.bg) {
  const { u, pal } = c;
  const res = col(c, x, w, y, y + 18 * u, [
    { s: k.kicker, size: 3.2 * u, color: on(pal.accent, bg, 4.6), role: 'label', name: 'Kicker', lines: 1, align },
    { s: k.head, size: 7.5 * u, color: pal.ink, face: hface(c, k), name: 'Headline', lines: 1, align, gap: 1 },
  ], { anchor: 'top', align });
  an(res.o.Kicker, E('fade', 0));
  an(res.o.Headline, E('rise', 150));
  return res.bottom;
}

/* ============================== EXPLAINERS ============================== */

/** Three step cards with number discs on a dashed connector; icons hop in turn. */
export function d5Steps(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const { M } = scr(c, 6);
  c.bg(grad(180, pal.bg, pal.bg2));
  const hb = header(c, k, M, W - 2 * M, M, 'center', [pal.bg, pal.bg2]);
  const its = (k.items ?? []).slice(0, 3).map((s) => { const [a, b] = s.split('|'); return { t: a!.trim(), s: (b ?? '').trim() }; });
  const ics = k.icons ?? ['lucide:search', 'lucide:pencil', 'lucide:send'];
  const n = its.length, g = 4 * u, cw = (W - 2 * M - (n - 1) * g) / n;
  const ch = Math.min(H - M - hb - 10 * u, H * 0.56), cy = hb + 6 * u + (H - M - hb - 6 * u - ch) / 2;
  const D = 9 * u;
  let dash = '';
  for (let x = M + cw / 2; x < W - M - cw / 2; x += 3 * u) dash += pp(rrect(x, 0, 1.6 * u, 0.5 * u, 0.25 * u));
  an(c.path(0, cy - 0.25 * u, W, 0.5 * u, dash, pal.accent, 'Connector'), E('wipe', 400, 900));
  its.forEach((it, i) => {
    const x = M + i * (cw + g);
    const card = c.rect(x, cy, cw, ch, pal.surface, `Step ${i + 1} card`, { radius: 2 * u, shadow: { c: alpha('#000000', 0.12), x: 0, y: 0.6 * u, blur: 2.4 * u } });
    const disc = c.circle(x + cw / 2, cy, D / 2, pal.accent, `Step ${i + 1} disc`);
    const num = T(c, String(i + 1), x + cw / 2 - D / 2, 0, D, 4.4 * u, pal.onAccent, { name: `Step ${i + 1} number`, face: hface(c, k), lines: 1, align: 'center' });
    vc(num, cy);
    const ink = inkOn(c, pal.surface);
    const ic = c.icon(ics[i] ?? 'lucide:check', x + cw / 2 - 4.5 * u, cy + D / 2 + 4 * u, 9 * u, on(pal.accent, pal.surface, 3), `Step ${i + 1} icon`);
    const body = col(c, x + 3 * u, cw - 6 * u, cy + D / 2 + 16 * u, cy + ch - 3 * u, [
      { s: it.t, size: 5.6 * u, color: ink, face: hface(c, k), name: `Step ${i + 1} title`, lines: 2, align: 'center' },
      { s: it.s, size: 3.5 * u, color: on(pal.muted, pal.surface), name: `Step ${i + 1} text`, lines: 3, align: 'center', gap: 1.2 },
    ], { anchor: 'top', align: 'center' });
    an(card, E('rise', 700 + i * 250, 600));
    an([disc, num], E('pop', 850 + i * 250));
    an(ic, E('pop', 950 + i * 250), LP('hop', 2400 + i * 300));
    an(body.all, E('fade', 1050 + i * 250));
  });
  done(c, 9000);
}

/** Big stat on the left, bar chart with rising bars on the right. */
export function d5StatBars(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const { M } = scr(c, 7);
  c.bg(pal.bg);
  an(c.path(0, 0, W * 0.4, H, dots(W * 0.4, H, 14, 14, 0.2 * u), alpha(pal.deco, 0.9), 'Dots'), E('fade', 0));
  const st = (k.stats ?? [])[0];
  const lw = W * 0.36;
  const res = col(c, M, lw, M, H - M, [
    { s: k.kicker, size: 3.2 * u, color: on(pal.accent, pal.bg, 4.6), role: 'label', name: 'Kicker', lines: 1 },
    { s: st?.v ?? k.price, size: 22 * u, color: pal.accent, face: hface(c, k), name: 'Stat', lines: 1, gap: 1 },
    { s: st?.l ?? k.head, size: 4.6 * u, color: pal.ink, face: hface(c, k), name: 'Stat label', lines: 3, gap: 1 },
    { s: k.note, size: 2.4 * u, color: pal.muted, name: 'Source', lines: 2, gap: 2.4 },
  ]);
  an(res.o.Kicker, E('fade', 100));
  an(res.o.Stat, E('pop', 300, 700), LP('pulse', 2600));
  an(res.o['Stat label'], E('rise', 700));
  an(res.o.Source, E('fade', 1000));
  const vals = parts(lab(k, 'vals', '30|45|55|70|90')).map(Number);
  const names = k.items ?? [];
  const cx0 = W * 0.48, cw = W - M - cx0, base = H - M - 7 * u, top = M + 8 * u;
  if (k.head && st) an(T(c, k.head, cx0, M, cw, 3.6 * u, pal.ink, { name: 'Chart title', role: 'label', lines: 1 }), E('fade', 400));
  an(c.line(cx0, base, cw, pal.ink, Math.max(1.5, 0.2 * u), 'Axis'), E('wipe', 500, 700));
  const n = vals.length, g = 3 * u, bw = (cw - (n - 1) * g) / n, mx = Math.max(...vals, 1);
  vals.forEach((v, i) => {
    const bh = ((base - top - 6 * u) * v) / mx, x = cx0 + i * (bw + g);
    const last = i === n - 1;
    const bar = c.rect(x, base - bh, bw, bh, last ? pal.accent : mix(pal.accent, pal.bg, 0.55), `Bar ${i + 1}`, { radius: 1 * u });
    const vt = T(c, `${v}${lab(k, 'unit')}`, x, base - bh - 5 * u, bw, 3 * u, pal.ink, { name: `Bar ${i + 1} value`, role: 'label', lines: 1, align: 'center' });
    const nt = T(c, names[i] ?? '', x, base + 1.6 * u, bw, 2.6 * u, pal.muted, { name: `Bar ${i + 1} label`, lines: 1, align: 'center' });
    an(bar, E('rise', 800 + i * 150, 600));
    an([vt, nt], E('fade', 950 + i * 150));
  });
  done(c, 8000);
}

/** Two option cards (cross list vs check list) with a VS disc that pops between them. */
export function d5Compare(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const { M } = scr(c, 6);
  c.bg(pal.dark ? pal.bg : grad(180, pal.bg, pal.bg2));
  const hb = header(c, k, M, W - 2 * M, M, 'center', [pal.bg, pal.bg2]);
  const g = 8 * u, cw = (W - 2 * M - g) / 2, cy = hb + 5 * u, ch = H - M - cy;
  const sides = [
    { t: lab(k, 'left', 'Before'), list: parts(lab(k, 'leftItems')), good: false },
    { t: lab(k, 'right', 'After'), list: parts(lab(k, 'rightItems')), good: true },
  ];
  sides.forEach((s, i) => {
    const x = M + i * (cw + g);
    const bg = s.good ? pal.accent : pal.surface;
    const fg = s.good ? pal.onAccent : inkOn(c, pal.surface);
    const card = c.rect(x, cy, cw, ch, bg, `Card ${i + 1}`, { radius: 2.4 * u, ...(s.good ? {} : { stroke: { c: pal.deco, w: 3 } }) });
    an(card, E(i ? 'pan-right' : 'pan', 300 + i * 200, 700));
    const tt = T(c, s.t, x + 5 * u, cy + 4 * u, cw - 10 * u, 5 * u, fg, { name: `Card ${i + 1} title`, face: hface(c, k), lines: 1 });
    an(tt, E('fade', 600 + i * 200));
    const rh = (ch - tt.h - 12 * u) / Math.max(4, s.list.length);
    s.list.slice(0, 5).forEach((it, j) => {
      const y = tt.y + tt.h + 4 * u + j * rh;
      const is = 4 * u;
      const mk = c.path(x + 5 * u, y, is, is, s.good ? checkD(is) : crossD(is), s.good ? fg : on(pal.muted, pal.surface, 3), `Card ${i + 1} mark ${j + 1}`);
      const t = T(c, it, x + 5 * u + is + 2 * u, 0, cw - 12 * u - is, 4 * u, fg, { name: `Card ${i + 1} item ${j + 1}`, lines: 1 });
      vc(t, y + is / 2);
      an([mk, t], E('fade', 1000 + i * 500 + j * 120));
    });
  });
  const D = 12 * u, vx = W / 2, vy = cy + ch / 2;
  an(c.circle(vx, vy, D / 2, pal.ink, 'VS disc'), E('stomp', 900), LP('pulse', 2000));
  an(T(c, lab(k, 'vs', 'VS'), vx - D / 2, vy - 2.6 * u, D, 4 * u, on(pal.bg, pal.ink), { name: 'VS', face: hface(c, k), lines: 1, align: 'center' }), E('pop', 1000));
  done(c, 9000);
}

/** Horizontal timeline: line wipes, milestone dots pop in order with year above and text below (alternating). */
export function d5Timeline(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const { M } = scr(c, 6);
  c.bg(pal.bg);
  an(c.path(W - M - 12 * u, H - M - 12 * u, 12 * u, 12 * u, plusField(12 * u, 12 * u, r, 4, 2.4 * u), alpha(pal.accent2, 0.9), 'Plus marks'), E('fade', 200));
  const hb = header(c, k, M, W - 2 * M, M, 'left');
  const its = (k.items ?? []).slice(0, 5).map((s) => { const [a, b] = s.split('|'); return { y: a!.trim(), t: (b ?? '').trim() }; });
  const ly = hb + (H - hb - M) / 2;
  an(c.rect(M, ly - 0.4 * u, W - 2 * M, 0.8 * u, pal.ink, 'Timeline line', { radius: 0.4 * u }), E('wipe', 400, 1200));
  const n = its.length, step = (W - 2 * M) / n;
  its.forEach((it, i) => {
    const x = M + step * i + step / 2;
    const up = i % 2 === 0;
    const dot = c.circle(x, ly, 2.4 * u, pal.accent, `Milestone ${i + 1} dot`, { stroke: { c: pal.bg, w: 0.6 * u } });
    const yr = T(c, it.y, x - step / 2 + u, 0, step - 2 * u, 9 * u, up ? pal.accent : pal.ink, { name: `Milestone ${i + 1} year`, face: hface(c, k), lines: 1, align: 'center' });
    const tx = T(c, it.t, x - step / 2 + 1.5 * u, 0, step - 3 * u, 3.8 * u, pal.muted, { name: `Milestone ${i + 1} text`, lines: 3, align: 'center' });
    if (up) { yr.y = ly - 5 * u - yr.h; tx.y = ly + 5 * u; } else { tx.y = ly - 5 * u - tx.h; yr.y = ly + 5 * u; }
    const stem = c.rect(x - 0.15 * u, up ? ly - 4.4 * u : ly + 2.4 * u, 0.3 * u, 2 * u, pal.deco, `Milestone ${i + 1} stem`);
    an(dot, E('pop', 700 + i * 220));
    an([yr, stem], E(up ? 'drop' : 'rise', 800 + i * 220, 600));
    an(tx, E('fade', 900 + i * 220));
  });
  done(c, 9000);
}

/** Three-page explainer: problem -> idea -> result, each with a big icon disc and number; push transitions, CTA on the last page. */
export function d5Explain3(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const { M } = scr(c, 8);
  const its = (k.items ?? []).slice(0, 3).map((s) => { const [a, b] = s.split('|'); return { t: a!.trim(), s: (b ?? '').trim() }; });
  const ics = k.icons ?? ['lucide:circle-help', 'lucide:lightbulb', 'lucide:trophy'];
  const labels = parts(lab(k, 'steps', 'The problem|The idea|The result'));
  its.forEach((it, i) => {
    if (i) c.newPage(`Scene ${i + 1}`);
    const bgs = [pal.bg, pal.bg2, pal.bg];
    c.bg(bgs[i]!);
    if (i === 1) an(c.path(0, 0, W, H, slashes(W, H, 26, 0.08), alpha(pal.deco, 0.7), 'Slashes'), E('fade', 0));
    else an(c.path(W * 0.05, H * 0.1, W * 0.35, H * 0.8, triField(W * 0.35, H * 0.8, r, 8, 3 * u), alpha(pal.accent2, 0.5), 'Triangles'), E('fade', 0));
    const D = H * 0.5, cx = W * 0.27, cy = H / 2;
    an(c.path(cx - D * 0.62, cy - D * 0.62, D * 1.24, D * 1.24, dashRing(D * 1.24, 0.6 * u, 50, 0.5), pal.accent, 'Dashed ring'), E('fade', 300), LP('spin', 26000));
    an(c.circle(cx, cy, D / 2, pal.accent, 'Icon disc'), E('pop', 200, 650));
    an(c.icon(ics[i] ?? 'lucide:star', cx - D * 0.25, cy - D * 0.25, D * 0.5, pal.onAccent, 'Icon'), E('pop', 450), LP('hop', 2600));
    const x0 = W * 0.52, w = W - M - x0;
    const res = col(c, x0, w, M, H - M, [
      { s: `${String(i + 1).padStart(2, '0')}  ${labels[i] ?? ''}`, size: 3.4 * u, color: on(pal.accent, bgs[i]!, 4.6), role: 'label', name: 'Scene label', lines: 1 },
      { s: it.t, size: 8.5 * u, color: pal.ink, face: hface(c, k), name: 'Title', lines: 3, gap: 1.2 },
      { s: it.s, size: 3.6 * u, color: pal.muted, name: 'Text', lines: 4, gap: 2 },
      i === its.length - 1 && k.cta ? (kk: number) => cta(c, k.cta, x0, 0, 3.2 * u * Math.max(kk, 0.85), pal.ink, pal.bg, 'left') : null,
    ], { gap: 2.6 });
    an(res.o['Scene label'], E('typewriter', 600, 700));
    an(res.o.Title, E('rise', 800));
    an(res.o.Text, E('fade', 1150));
    an(res.all.filter((o) => o.name?.startsWith('Call to action')), E('pop', 1500), LP('pulse', 1800));
    done(c, 5500, i ? { type: 'push', ms: 650 } : undefined);
  });
}

/* ============================== LOWER THIRDS ============================== */

/** Background "your footage" layer: CC0 photo if a theme is given, else a drop-in frame. */
function footage(c: Ctx, k: Copy): Obj {
  const img = c.photoBg(0, 0, c.W, c.H, lab(k, 'photo') || 'none');
  return img ?? frame(c, 0, 0, c.W, c.H, 'rect', 'none', { name: 'Your video frame' });
}

/** Lower third: accent block wipes in, name card slides after it, role under the name; small channel bug top-right. */
export function d5LowerBar(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const { M } = scr(c, 6);
  c.bg(pal.bg2);
  an(footage(c, k), E('fade', 0, 500));
  const nt = T(c, k.name, 0, 0, W * 0.5, 5.4 * u, inkOn(c, pal.surface), { name: 'Name', face: hface(c, k), lines: 1 });
  c.hug(nt, 2);
  const rt = T(c, k.role, 0, 0, W * 0.5, 3 * u, pal.onAccent, { name: 'Role', role: 'label', lines: 1 });
  c.hug(rt, 2);
  const bw = Math.max(nt.w, W * 0.22) + 8 * u, bh = nt.h + 4 * u, bx = M + 2 * u, by = H - M - bh - rt.h - 3 * u;
  const block = c.rect(M, by, 1.6 * u, bh + rt.h + 3 * u, pal.accent, 'Accent block');
  const card = c.rect(bx, by, bw, bh, pal.surface, 'Name card');
  const rb = c.rect(bx, by + bh, rt.w + 6 * u, rt.h + 3 * u, pal.accent, 'Role card');
  c.front(nt); c.front(rt);
  nt.x = bx + 4 * u; nt.y = by + 2 * u;
  rt.x = bx + 3 * u; rt.y = by + bh + 1.5 * u;
  an(block, E('wipe', 400, 500));
  an(card, E('wipe', 600, 600));
  an(nt, E('pan', 800, 600));
  an(rb, E('wipe', 900, 500));
  an(rt, E('fade', 1100));
  if (k.brand) an(cta(c, k.brand, W - M, M, 2.4 * u, alpha(pal.ink, 0.8), on(pal.bg, pal.ink), 'right', { name: 'Channel bug' }), E('fade', 700));
  done(c, 6000);
}

/** Stacked lower third: name in a dark box, role in an offset accent box, thin vertical rule; topic chip top-left. */
export function d5LowerStack(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const { M } = scr(c, 6);
  c.bg(pal.bg2);
  an(footage(c, k), E('fade', 0, 500));
  const box1 = pal.dark ? pal.surface : pal.ink;
  const nt = T(c, k.name, 0, 0, W * 0.5, 5 * u, on('#ffffff', box1), { name: 'Name', face: hface(c, k), lines: 1 });
  c.hug(nt, 2);
  const rt = T(c, k.role, 0, 0, W * 0.5, 3.2 * u, pal.onAccent, { name: 'Role', lines: 1 });
  c.hug(rt, 2);
  const x = M + 4 * u;
  const h1 = nt.h + 3.6 * u, h2 = rt.h + 2.6 * u;
  const y2 = H - M - h2, y1 = y2 - h1 - 0.8 * u;
  const rule = c.rect(M, y1, 0.8 * u, h1 + h2 + 0.8 * u, pal.accent2, 'Rule');
  const b1 = c.rect(x, y1, nt.w + 6 * u, h1, box1, 'Name box', { radius: 0.6 * u });
  const b2 = c.rect(x + 4 * u, y2, rt.w + 5 * u, h2, pal.accent, 'Role box', { radius: 0.6 * u });
  c.front(nt); c.front(rt);
  nt.x = x + 3 * u; nt.y = y1 + 1.8 * u;
  rt.x = x + 6.5 * u; rt.y = y2 + 1.3 * u;
  an(rule, E('drop', 300, 500));
  an([b1, nt], E('pan', 500, 600));
  an([b2, rt], E('pan', 750, 600));
  if (k.kicker) an(cta(c, k.kicker, M, M, 2.4 * u, pal.accent, pal.onAccent, 'left', { name: 'Topic chip', radius: 0.6 * u }), E('pop', 900), LP('pulse', 2200));
  an(c.path(W - M - 10 * u, M, 10 * u, 6 * u, brackets(10 * u, 6 * u, 2 * u, 0.4 * u), alpha('#ffffff', 0.85), 'Corner marks'), E('fade', 1000));
  done(c, 6000);
}

/** News-style lower band: channel label, headline box, ticker strip and clock box (fictional, neutral local news). */
export function d5LowerNews(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg2);
  an(footage(c, k), E('fade', 0, 500));
  an(c.path(0, 0, W, H * 0.12, scan(W, H * 0.12, 0.8 * u, 1), alpha('#000000', 0.15), 'Scanlines'), E('fade', 100));
  const bandH = 15 * u, tickH = 5.4 * u, by = H - bandH - tickH;
  const lw = 22 * u;
  const lbl = c.rect(0, by, lw, bandH, pal.accent, 'Channel label');
  const lt = T(c, lab(k, 'label', 'LIVE'), 1.5 * u, 0, lw - 3 * u, 4 * u, pal.onAccent, { name: 'Label text', face: hface(c, k), lines: 2, align: 'center' });
  vc(lt, by + bandH / 2);
  const hb = c.rect(lw, by, W - lw, bandH, pal.surface, 'Headline box');
  const hres = col(c, lw + 3 * u, W - lw - 30 * u, by + 1.5 * u, by + bandH - 1.5 * u, [
    { s: k.kicker, size: 2.4 * u, color: on(pal.accent, pal.surface, 4.6), role: 'label', name: 'Kicker', lines: 1 },
    { s: k.head, size: 5 * u, color: inkOn(c, pal.surface), face: hface(c, k), name: 'Headline', lines: 1, gap: 0.4 },
  ]);
  const tk = c.rect(0, H - tickH, W, tickH, pal.dark ? pal.bg : pal.ink, 'Ticker strip');
  const tkCol = on('#ffffff', pal.dark ? pal.bg : pal.ink);
  const tt = T(c, (k.items ?? []).join('     •     '), 3 * u, 0, W - 30 * u, 2.6 * u, tkCol, { name: 'Ticker text', lines: 1 });
  vc(tt, H - tickH / 2);
  const ck = c.rect(W - 24 * u, by + 2 * u, 21 * u, bandH - 4 * u, pal.dark ? pal.bg : pal.ink, 'Clock box', { radius: 0.6 * u });
  const ct = T(c, k.time ?? '10:30', W - 24 * u, 0, 21 * u, 4.4 * u, tkCol, { name: 'Clock', face: hface(c, k), lines: 1, align: 'center' });
  vc(ct, by + bandH / 2);
  an([lbl, lt], E('pan', 300, 600));
  an(hb, E('wipe', 500, 700));
  an(hres.o.Kicker, E('fade', 900));
  an(hres.o.Headline, E('rise', 1000));
  an(tk, E('rise', 700, 500));
  an(tt, E('pan-right', 1100, 900));
  an([ck, ct], E('pop', 1300));
  if (k.brand) an(cta(c, k.brand, W - 3 * u, 3 * u, 2.4 * u, alpha(pal.ink, 0.8), on(pal.bg, pal.ink), 'right', { name: 'Channel bug' }), E('fade', 600));
  done(c, 7000);
}

void radial;
