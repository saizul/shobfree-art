/**
 * W6-F professional + modern posters (A3 / A4). Professional: conference network, public-information steps, campus
 * open day photo grid, charity run route + goal meter, science fair orbits, wellbeing week timetable. Modern: giant
 * cropped numeral, acid wireframe + chrome blob, gradient mesh type, cut-paper collage, kinetic stacked lines, groovy
 * retro arcs. Original vector art and compositions.
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Obj } from '@art/schema';
import {
  E, an, loop, withAlpha, mix, circ, rr, poly, NONE, ak, sf, gp, grain, hair, tt, block, btn, end, pic, mesh, spark, seal, orbit,
  facts, pair, semi, lb, inkOn, rd6, network, dots, arcs, wavyBands, tapeD, n1, lockup, scrim,
} from './w6f-kit.ts';

/** Conference: network art header, headline, date/venue facts, speaker grid, partner boxes. */
export function p6Conference(c: Ctx, k: Copy) {
  const s = sf(c, k), { t } = s, { W, H, u } = c, g = gp(c, 7);
  c.bg(t.bg);
  const nh = H * 0.42;
  const [L, N] = network(W, nh, c.r, 26, Math.max(1.5, 0.14 * u), 1.1 * u);
  an(c.path(0, 0, W, nh, L, withAlpha(t.accent, 0.35), 'Network links'), E('fade', 0, 1200));
  an(c.path(0, 0, W, nh, N, t.accent, 'Network nodes'), E('pop', 300, 900), s.anim ? loop('pulse', 2600) : undefined);
  an(scrim(c, 0, nh * 0.4, W, nh * 0.6, t.bg, 1, 'up', 'Network fade'), E('fade', 0, 300));
  an(lockup(c, k.brand, g.M, g.M, t.ink, s, { size: 2.2 }), E('fade', 100, 500));
  const r = block(c, s, { kicker: k.kicker, head: k.head, sub: k.sub }, { x: g.M, w: g.w, y0: nh * 0.62, y1: H * 0.6, hs: 10, ss: 2.6, lines: 3, delay: 400 });
  let y = facts(c, s, [['Date', k.date], ['Venue', k.place], ['Tickets', k.price]], g.M, r.bottom + 4 * u, g.w, { cols: 3, size: 1.9, vSize: 2.6, rule: t.line, lab: ak(s), delay: 1000 });
  const sp = semi(lb(k, 'speakers')).map(pair);
  y += 5 * u;
  an(tt(c, 'Speakers', { x: g.M, y, w: g.w, size: 1.9, face: s.y.l, color: t.muted, name: 'Speakers title', lines: 1 }), E('fade', 1200, 400));
  y += 4 * u;
  const n = Math.min(4, sp.length), sw = g.w / Math.max(1, n), D = Math.min(sw * 0.6, 16 * u);
  sp.slice(0, 4).forEach(([nm, ro], i) => {
    const x = g.M + i * sw;
    const p = pic(c, k, 9, x, y, D, D, { frame: 'circle', name: `Speaker ${i + 1} photo` });
    const a = tt(c, nm, { x, y: y + D + 1.6 * u, w: sw - 2 * u, size: 2, face: { ...s.y.b, weight: 700 }, color: t.ink, name: `Speaker ${i + 1}`, lines: 2 });
    const b = tt(c, ro, { x, y: (a ? a.y + a.h : y + D) + 0.3 * u, w: sw - 2 * u, size: 1.6, face: s.y.b, color: t.muted, name: `Speaker ${i + 1} role`, lines: 2 });
    an([p, a, b].filter(Boolean) as Obj[], E('rise', 1300 + i * 120, 500));
  });
  const fy = H - g.M - 8 * u;
  an(hair(c, g.M, fy - 2 * u, g.w, t.line, 'Partners rule'), E('wipe', 1700, 500));
  const parts = semi(lb(k, 'partners'));
  const pw = g.w / Math.max(1, parts.length);
  parts.forEach((p, i) => an(tt(c, p, { x: g.M + i * pw, y: fy, w: pw - 2 * u, size: 1.9, face: { ...s.y.h, upper: true }, color: t.muted, name: `Partner ${i + 1}`, align: 'center', lines: 1 }), E('fade', 1800 + i * 100, 400)));
  an(tt(c, k.web, { x: g.M, y: H - g.M - 2 * u, w: g.w, size: 1.8, face: s.y.l, color: ak(s), name: 'Website', align: 'center', lines: 1 }), E('fade', 2000, 400));
  end(c, k, 9000);
}

/** Public information: bold statement, numbered steps with icon discs and short text, source footer. */
export function p6Steps(c: Ctx, k: Copy) {
  const s = sf(c, k), { t } = s, { W, H, u } = c, g = gp(c, 7);
  c.bg(t.bg);
  const hh = H * 0.3;
  an(c.rect(0, 0, W, hh, t.accent, 'Header block'), E('fade', 0, 600));
  const ia = inkOn(t.accent);
  block(c, s, { kicker: k.kicker, head: k.head }, { x: g.M, w: g.w, y0: g.M, y1: hh - 4 * u, anchor: 'bottom', hs: 9.5, kColor: ia, hColor: ia, lines: 3, delay: 200, bg: t.accent });
  const it = (k.items ?? []).map((x) => x.split('|').map((y) => y.trim()));
  const top = hh + 6 * u, bot = H - g.M - 12 * u;
  const per = (bot - top) / Math.max(1, it.length);
  const D = Math.min(per * 0.62, 13 * u);
  it.forEach(([ic, h, d], i) => {
    const y = top + i * per;
    const disc = c.circle(g.M + D / 2, y + D / 2, D / 2, withAlpha(t.accent, 0.14), `Step ${i + 1} disc`);
    const icn = c.icon(`lucide:${ic}`, g.M + D * 0.25, y + D * 0.25, D * 0.5, ak(s), `Step ${i + 1} icon`);
    const num = tt(c, String(i + 1), { x: g.M + D + 3 * u, y: y - 0.4 * u, w: 10 * u, size: 6, face: s.y.h, color: ak(s), name: `Step ${i + 1} number`, lines: 1 });
    const tx = g.M + D + 12 * u, tw = g.w - D - 12 * u;
    const a = tt(c, h, { x: tx, y: y + 0.4 * u, w: tw, size: 3.2, face: { ...s.y.b, weight: 700 }, color: t.ink, name: `Step ${i + 1}`, lines: 2 });
    const b = tt(c, d, { x: tx, y: (a ? a.y + a.h : y) + 0.6 * u, w: tw, size: 2.2, face: s.y.b, color: t.muted, name: `Step ${i + 1} text`, lines: 3 });
    an([disc, icn, num, a, b].filter(Boolean) as Obj[], E('rise', 700 + i * 180, 600));
    if (i < it.length - 1) an(hair(c, tx, y + per - 2.4 * u, tw, t.line, `Step ${i + 1} rule`), E('wipe', 800 + i * 180, 500));
  });
  const fy = H - g.M - 8 * u;
  an(c.rect(g.M, fy, g.w, 8 * u, t.bg2, 'Footer card', { radius: 1 * u }), E('fade', 1600, 500));
  an(tt(c, [k.note, k.web].filter(Boolean).join('   ·   '), { x: g.M + 3 * u, y: fy + 2.4 * u, w: g.w - 6 * u, size: 2, face: s.y.b, color: t.ink, name: 'Footer', lines: 2 }), E('fade', 1700, 400));
  end(c, k, 9000);
}

/** Campus open day: three-photo grid, headline band, timetable rows, address footer. */
export function p6Campus(c: Ctx, k: Copy) {
  const s = sf(c, k), { t } = s, { W, H, u } = c, g = gp(c, 6);
  c.bg(t.bg);
  const gh = H * 0.42, gap = 1.4 * u;
  an(pic(c, k, 0, 0, 0, W * 0.6 - gap / 2, gh, { name: 'Photo 1' }), E('fade', 0, 900));
  an(pic(c, k, 1, W * 0.6 + gap / 2, 0, W * 0.4 - gap / 2, gh / 2 - gap / 2, { name: 'Photo 2' }), E('fade', 200, 900));
  an(pic(c, k, 2, W * 0.6 + gap / 2, gh / 2 + gap / 2, W * 0.4 - gap / 2, gh / 2 - gap / 2, { name: 'Photo 3' }), E('fade', 400, 900));
  const bh = 20 * u;
  an(c.rect(0, gh, W, bh, t.accent, 'Title band'), E('wipe', 600, 700));
  const ia = inkOn(t.accent);
  block(c, s, { kicker: k.kicker, head: k.head }, { x: g.M, w: g.w, y0: gh + 2.6 * u, y1: gh + bh - 2.6 * u, anchor: 'middle', hs: 8, kColor: ia, hColor: ia, lines: 2, delay: 700, bg: t.accent });
  const sub = tt(c, k.sub, { x: g.M, y: gh + bh + 5 * u, w: g.w, size: 2.8, face: s.y.b, color: t.ink, name: 'Subheading', lines: 3 });
  an(sub, E('fade', 1000, 500));
  const it = (k.items ?? []).map(pair);
  let y = (sub ? sub.y + sub.h : gh + bh) + 5 * u;
  const per = Math.min(8 * u, (H - g.M - 12 * u - y) / Math.max(1, it.length));
  it.forEach(([tm, what], i) => {
    const yy = y + i * per;
    an(hair(c, g.M, yy, g.w, t.line, `Row rule ${i + 1}`), E('wipe', 1100 + i * 100, 400));
    an([tt(c, tm, { x: g.M, y: yy + 1.6 * u, w: g.w * 0.22, size: 2.4, face: { ...s.y.b, weight: 700 }, color: ak(s), name: `Time ${i + 1}`, lines: 1 }), tt(c, what, { x: g.M + g.w * 0.24, y: yy + 1.6 * u, w: g.w * 0.76, size: 2.4, face: s.y.b, color: t.ink, name: `Session ${i + 1}`, lines: 1 })].filter(Boolean) as Obj[], E('fade', 1150 + i * 100, 400));
  });
  const fy = H - g.M - 6 * u;
  an(tt(c, [k.date, k.place].filter(Boolean).join('   ·   '), { x: g.M, y: fy, w: g.w * 0.7, size: 2.2, face: { ...s.y.b, weight: 700 }, color: t.ink, name: 'When and where', lines: 2 }), E('fade', 1600, 400));
  btn(c, s, k.cta, W - g.M, fy - 1 * u, { anchor: 'right', size: 2.2, delay: 1700 });
  end(c, k, 9000);
}

/** Charity run: dashed route with km markers and finish flag, headline, goal meter, details. */
export function p6Charity(c: Ctx, k: Copy) {
  const s = sf(c, k), { t } = s, { W, H, u } = c, g = gp(c, 7);
  c.bg(t.bg);
  const rh = H * 0.4;
  an(c.rect(0, 0, W, rh, t.bg2, 'Map field'), E('fade', 0, 500));
  an(c.path(0, 0, W, rh, dots(W, rh, 4 * u, 0.3 * u), withAlpha(t.ink, 0.1), 'Map dots'), E('fade', 0, 500));
  const P = [[0.08, 0.8], [0.3, 0.55], [0.22, 0.25], [0.55, 0.18], [0.7, 0.5], [0.92, 0.3]].map(([x, y]) => [x! * W, y! * rh] as [number, number]);
  let d = `M${n1(P[0]![0])} ${n1(P[0]![1])}`;
  for (let i = 1; i < P.length; i++) { const a = P[i - 1]!, b = P[i]!; d += `C${n1((a[0] + b[0]) / 2)} ${n1(a[1])} ${n1((a[0] + b[0]) / 2)} ${n1(b[1])} ${n1(b[0])} ${n1(b[1])}`; }
  an(c.path(0, 0, W, rh, d, NONE, 'Route', { stroke: { c: t.accent, w: 1 * u, dash: [2.4 * u, 1.6 * u], cap: 'round' } }), E('wipe', 300, 1500));
  P.forEach((p, i) => {
    if (i === 0 || i === P.length - 1) return;
    an([c.circle(p[0], p[1], 2.6 * u, t.surface, `Marker ${i}`, { stroke: { c: t.accent, w: 0.4 * u } }), tt(c, `${i * 2}k`, { x: p[0] - 2.6 * u, y: p[1] - 1.1 * u, w: 5.2 * u, size: 1.5, face: { ...s.y.b, weight: 700 }, color: t.ink, name: `Marker ${i} km`, align: 'center', lines: 1 })!], E('pop', 800 + i * 150, 400));
  });
  const f = P[P.length - 1]!;
  an([c.rect(f[0], f[1] - 7 * u, 0.4 * u, 7 * u, t.ink, 'Flag pole'), c.path(f[0] + 0.4 * u, f[1] - 7 * u, 5 * u, 3.4 * u, poly([[0, 0], [5 * u, 1.7 * u], [0, 3.4 * u]]), t.accent, 'Finish flag')], E('drop', 1600, 500), s.anim ? loop('hop', 1800) : undefined);
  an(c.circle(P[0]![0], P[0]![1], 1.6 * u, t.ink, 'Start dot'), E('pop', 300, 400));
  const r = block(c, s, { kicker: k.kicker, head: k.head, sub: k.sub }, { x: g.M, w: g.w, y0: rh + 5 * u, y1: H * 0.68, hs: 10, ss: 2.6, lines: 3, delay: 500 });
  const [raised, goal] = pair(lb(k, 'goal', '$0|$0'));
  const pct = Math.max(0.05, Math.min(1, Number(lb(k, 'pct', '0.6'))));
  const my = r.bottom + 5 * u, mw = g.w;
  an(tt(c, `${raised} raised`, { x: g.M, y: my, w: mw / 2, size: 2.6, face: { ...s.y.b, weight: 700 }, color: t.ink, name: 'Raised', lines: 1 }), E('fade', 1200, 400));
  an(tt(c, `Goal ${goal}`, { x: g.M + mw / 2, y: my, w: mw / 2, size: 2.2, face: s.y.l, color: t.muted, name: 'Goal', align: 'right', lines: 1 }), E('fade', 1200, 400));
  an(c.rect(g.M, my + 5 * u, mw, 2.6 * u, withAlpha(t.accent, 0.18), 'Meter track', { radius: 1.3 * u }), E('fade', 1300, 400));
  an(c.rect(g.M, my + 5 * u, mw * pct, 2.6 * u, t.accent, 'Meter fill', { radius: 1.3 * u }), E('wipe', 1400, 900));
  facts(c, s, [['Date', k.date], ['Start', k.place], ['Entry', k.price]], g.M, my + 12 * u, g.w, { cols: 3, size: 1.9, vSize: 2.5, rule: t.line, delay: 1600 });
  const fy = H - g.M - 6 * u;
  an(tt(c, k.web, { x: g.M, y: fy + 1 * u, w: g.w * 0.6, size: 2, face: s.y.l, color: ak(s), name: 'Website', lines: 1 }), E('fade', 1900, 400));
  btn(c, s, k.cta, W - g.M, fy, { anchor: 'right', size: 2.2, delay: 1900 });
  end(c, k, 9000);
}

/** Science fair: atom orbits art, headline, category tiles grid, details. */
export function p6Science(c: Ctx, k: Copy) {
  const s = sf(c, k), { t } = s, { W, H, u } = c, g = gp(c, 7);
  c.bg(t.bg);
  an(c.path(0, 0, W, H, dots(W, H, 3.6 * u, 0.22 * u), withAlpha(t.ink, 0.08), 'Dot paper'), E('fade', 0, 400));
  const D = W * 0.56, cx = W * 0.68, cy = H * 0.2;
  for (let i = 0; i < 3; i++) {
    an(c.ellipse(cx - D / 2, cy - D * 0.16, D, D * 0.32, NONE, `Orbit ${i + 1}`, { rot: i * 60, stroke: { c: withAlpha(t.accent, 0.8), w: Math.max(2, 0.3 * u) } }), E('fade', 200 + i * 200, 900), s.anim && i === 0 ? loop('spin', 20000) : undefined);
  }
  an(c.circle(cx, cy, 3.6 * u, t.accent2, 'Nucleus'), E('pop', 700, 600), s.anim ? loop('pulse', 1600) : undefined);
  an(c.circle(cx + D / 2 - 1 * u, cy, 1.4 * u, t.accent, 'Electron'), E('pop', 900, 400));
  an(lockup(c, k.brand, g.M, g.M, t.ink, s, { size: 2.2 }), E('fade', 100, 500));
  const r = block(c, s, { kicker: k.kicker, head: k.head, sub: k.sub }, { x: g.M, w: g.w, y0: H * 0.4, y1: H * 0.62, hs: 11, ss: 2.6, lines: 3, delay: 400 });
  const it = (k.items ?? []).map(pair);
  const cols = 3, gap = 2 * u, cw = (g.w - gap * 2) / cols, ch = 11 * u;
  const y0 = r.bottom + 5 * u;
  it.slice(0, 6).forEach(([ic, v], i) => {
    const x = g.M + (i % cols) * (cw + gap), y = y0 + Math.floor(i / cols) * (ch + gap);
    const card = c.rect(x, y, cw, ch, i % 2 ? t.surface : withAlpha(t.accent, 0.12), `Category ${i + 1} card`, { radius: 1.2 * u, stroke: { c: t.line, w: 2 } });
    const icn = c.icon(`lucide:${ic}`, x + 2 * u, y + ch / 2 - 2.4 * u, 4.8 * u, ak(s, t.surface), `Category ${i + 1} icon`);
    const tx = tt(c, v, { x: x + 8 * u, y, w: cw - 9.5 * u, size: 2.2, face: { ...s.y.b, weight: 700 }, color: t.ink, name: `Category ${i + 1}`, lines: 2 })!;
    tx.y = Math.round((y + ch / 2 - tx.h / 2) * 100) / 100;
    an([card, icn, tx], E('pop', 1000 + i * 100, 400));
  });
  facts(c, s, [['When', [k.date, k.time].filter(Boolean).join(', ')], ['Where', k.place], ['Entry', k.price]], g.M, H - g.M - 8 * u, g.w, { cols: 3, size: 1.9, vSize: 2.4, rule: t.line, lab: ak(s), delay: 1600 });
  end(c, k, 9000);
}

/** Wellbeing week: headline, Monday-to-Friday timetable with day chips, footer note. */
export function p6Week(c: Ctx, k: Copy) {
  const s = sf(c, k), { t } = s, { W, H, u } = c, g = gp(c, 7);
  c.bg(t.bg);
  an(c.ellipse(-W * 0.25, -W * 0.3, W * 0.7, W * 0.7, withAlpha(t.accent2, 0.3), 'Corner circle'), E('pop', 0, 900));
  an(lockup(c, k.brand, W - g.M, g.M, t.ink, s, { size: 2.1, align: 'right' }), E('fade', 100, 400));
  const r = block(c, s, { kicker: k.kicker, head: k.head, sub: k.sub }, { x: g.M, w: g.w, y0: H * 0.12, y1: H * 0.38, anchor: 'bottom', hs: 11, ss: 2.6, lines: 3, delay: 300 });
  const it = (k.items ?? []).map((x) => x.split('|').map((y) => y.trim()));
  const top = r.bottom + 6 * u, bot = H - g.M - 10 * u;
  const per = (bot - top) / Math.max(1, it.length);
  it.forEach(([day, ev, tm], i) => {
    const y = top + i * per, h = per - 2 * u;
    const card = c.rect(g.M, y, g.w, h, i % 2 ? t.surface : t.bg2, `Day ${i + 1} card`, { radius: 1.6 * u });
    const chip = c.rect(g.M, y, 16 * u, h, t.accent, `Day ${i + 1} chip`, { radius: 1.6 * u });
    const dt = tt(c, day, { x: g.M, y, w: 16 * u, size: 3, face: s.y.h, color: inkOn(t.accent), name: `Day ${i + 1}`, align: 'center', lines: 1 })!;
    dt.y = Math.round((y + h / 2 - dt.h / 2) * 100) / 100;
    const a = tt(c, ev, { x: g.M + 20 * u, y, w: g.w - 42 * u, size: 2.8, face: { ...s.y.b, weight: 700 }, color: t.ink, name: `Event ${i + 1}`, lines: 2 })!;
    a.y = Math.round((y + h / 2 - a.h / 2) * 100) / 100;
    const b = tt(c, tm, { x: W - g.M - 22 * u, y, w: 19 * u, size: 2.2, face: s.y.l, color: ak(s, i % 2 ? t.surface : t.bg2), name: `Time ${i + 1}`, align: 'right', lines: 2 })!;
    b.y = Math.round((y + h / 2 - b.h / 2) * 100) / 100;
    an([card, chip, dt, a, b], E('rise', 700 + i * 130, 500));
  });
  an(tt(c, [k.note, k.web].filter(Boolean).join('   ·   '), { x: g.M, y: H - g.M - 4 * u, w: g.w, size: 2, face: s.y.b, color: t.muted, name: 'Footer', align: 'center', lines: 2 }), E('fade', 1600, 400));
  end(c, k, 9000);
}

/* ---------------- modern ---------------- */

/** Giant numeral: a huge cropped number bleeding off the page, flush-left info column, thin rules. */
export function p6Numeral(c: Ctx, k: Copy) {
  const s = sf(c, k), { t } = s, { W, H, u } = c, g = gp(c, 6);
  c.bg(t.bg);
  const num = lb(k, 'num', '27');
  const pr = tt(c, num, { x: 0, y: 0, w: W * 4, size: 20, face: s.y.h, color: t.accent, name: 'Probe', lines: 1 })!;
  c.hug(pr);
  const sz = Math.min(80, (20 * W * 0.96) / pr.w);
  c.drop(pr);
  const bn = tt(c, num, { x: 0, y: H * 0.06, w: W, size: sz, face: s.y.h, color: t.accent, name: 'Giant number', align: 'center', lines: 1 });
  if (bn) { c.overlapOk.add(bn.id); an(bn, E('rise', 0, 1200)); }
  an(tt(c, k.brand, { x: g.M, y: g.M * 0.6, w: g.w / 2, size: 2.1, face: s.y.l, color: t.ink, name: 'Brand', lines: 1 }), E('fade', 100, 400));
  an(tt(c, k.kicker, { x: W / 2, y: g.M * 0.6, w: g.w / 2, size: 2.1, face: s.y.l, color: t.ink, name: 'Kicker', align: 'right', lines: 1 }), E('fade', 200, 400));
  const y0 = H * 0.6;
  an(c.rect(g.M, y0, g.w, Math.max(2, 0.3 * u), t.ink, 'Rule'), E('wipe', 600, 700));
  const r = block(c, s, { head: k.head, sub: k.sub }, { x: g.M, w: g.w * 0.66, y0: y0 + 3 * u, y1: H - g.M - 4 * u, hs: 8.4, ss: 2.4, lines: 4, delay: 700 });
  void r;
  facts(c, s, [['Date', k.date], ['Time', k.time], ['Place', k.place], ['Entry', k.price], ['Info', k.web]], g.M + g.w * 0.7, y0 + 3.4 * u, g.w * 0.3, { cols: 1, size: 1.8, vSize: 2.1, lab: ak(s), delay: 1000, lines: 2 });
  end(c, k, 8000);
}

/** Acid: dark field, perspective wireframe floor, chrome gradient blob, sparkles, stretched title. */
export function p6Acid(c: Ctx, k: Copy) {
  const s = sf(c, k), { t } = s, { W, H, u } = c, g = gp(c, 6);
  c.bg(t.bg);
  const hz = H * 0.62;
  let d = '';
  const th = Math.max(1.5, 0.12 * u);
  for (let i = 0; i <= 16; i++) { const x = (i / 16) * W * 3 - W; d += poly([[W / 2 - th, hz], [W / 2 + th, hz], [x + th * 3, H], [x - th * 3, H]]); }
  for (let j = 1; j <= 9; j++) { const y = hz + (H - hz) * Math.pow(j / 9, 1.8); d += rr(0, y, W, th * (1 + j * 0.2), 0); }
  an(c.path(0, 0, W, H, d, withAlpha(t.accent, 0.55), 'Wireframe floor'), E('rise', 0, 1200));
  const R = W * 0.3;
  an(c.ellipse(W / 2 - R, H * 0.2 - R * 0.8, 2 * R, 1.6 * R, { t: 'linear', angle: 120, stops: [{ o: 0, c: '#ffffff' }, { o: 0.35, c: t.accent2 }, { o: 0.6, c: '#c8c8d8' }, { o: 1, c: t.accent }] }, 'Chrome blob'), E('pop', 300, 1100), s.anim ? loop('breathe', 3200) : undefined);
  [[0.12, 0.12, 7], [0.82, 0.2, 5], [0.7, 0.48, 4], [0.2, 0.44, 3.5]].forEach(([x, y, sz], i) => an(c.path(x! * W, y! * H, sz! * u, sz! * u, spark(sz! * u), '#ffffff', `Sparkle ${i + 1}`), E('pop', 600 + i * 150, 400), s.anim ? loop('pulse', 1400 + i * 300) : undefined));
  an(tt(c, k.kicker, { x: g.M, y: g.M, w: g.w, size: 2.1, face: s.y.l, color: t.ink, name: 'Kicker', align: 'center', lines: 1, extra: { bgBox: { c: t.bg, pad: 0.8 * u, radius: 0.4 * u } } }), E('fade', 200, 400));
  const r = block(c, s, { head: k.head }, { x: g.M, w: g.w, y0: H * 0.42, y1: hz + 4 * u, anchor: 'bottom', align: 'center', hs: 13, lines: 3, delay: 500, gap: 0, hColor: t.ink });
  void r;
  const bh = 16 * u;
  an(c.rect(g.M, H - g.M - bh, g.w, bh, withAlpha(t.bg, 0.82), 'Info card', { radius: bh / 2, stroke: { c: t.accent, w: Math.max(2, 0.2 * u) } }), E('rise', 1200, 600));
  an(tt(c, [k.date, k.time].filter(Boolean).join('  ·  '), { x: g.M + 6 * u, y: H - g.M - bh + 3 * u, w: g.w - 12 * u, size: 3, face: s.y.h, color: t.accent, name: 'When', align: 'center', lines: 1 }), E('fade', 1400, 400));
  an(tt(c, [k.place, k.price, k.web].filter(Boolean).join('  ·  '), { x: g.M + 6 * u, y: H - g.M - bh + 8.6 * u, w: g.w - 12 * u, size: 2, face: s.y.l, color: t.ink, name: 'Where', align: 'center', lines: 1 }), E('fade', 1500, 400));
  end(c, k, 8000);
}

/** Mesh type: gradient mesh with grain, huge two-tone title (solid over outline), small details grid. */
export function p6Mesh(c: Ctx, k: Copy) {
  const s = sf(c, k), { t } = s, { W, H, u } = c, g = gp(c, 7);
  c.bg(t.bg);
  an(mesh(c, [mix(t.accent, t.bg, 0.4), mix(t.accent2, t.bg, 0.4), mix(t.accent, t.bg2, 0.6), t.bg2], [[0.1, 0.15, 0.7], [0.9, 0.35, 0.65], [0.3, 0.85, 0.7], [0.95, 0.95, 0.5]]), E('fade', 0, 1200));
  grain(c, t.dark ? '#ffffff' : t.ink, 1600, 0.07);
  const ink = t.dark ? '#ffffff' : t.ink;
  an(tt(c, k.brand, { x: g.M, y: g.M, w: g.w / 2, size: 2.1, face: s.y.l, color: ink, name: 'Brand', lines: 1 }), E('fade', 100, 400));
  an(tt(c, k.date, { x: W / 2, y: g.M, w: g.w / 2, size: 2.1, face: s.y.l, color: ink, name: 'Date top', align: 'right', lines: 1 }), E('fade', 200, 400));
  const words = (k.head ?? '').split(' ');
  let y = H * 0.16;
  words.slice(0, 4).forEach((w0, i) => {
    const o = tt(c, w0, { x: g.M, y, w: g.w, size: 16, face: s.y.h, color: ink, name: `Title word ${i + 1}`, align: i % 2 ? 'right' : 'left', lines: 1, extra: i % 2 ? { hollow: true, stroke: { c: ink, w: Math.max(2, 0.3 * u) } } : {} });
    if (!o) return;
    an(o, E(i % 2 ? 'fade' : 'rise', 300 + i * 200, 700));
    y = o.y + o.h * 0.92;
  });
  const r = block(c, s, { sub: k.sub }, { x: g.M, w: g.w * 0.7, y0: y + 4 * u, y1: H * 0.78, ss: 2.8, sColor: ink, hs: 8, delay: 1100 });
  facts(c, s, [['Where', k.place], ['Time', k.time], ['Tickets', k.price]], g.M, Math.max(r.bottom + 5 * u, H * 0.8), g.w, { cols: 3, size: 1.9, vSize: 2.4, lab: ink, val: ink, rule: withAlpha(ink, 0.4), delay: 1300 });
  an(tt(c, k.web, { x: g.M, y: H - g.M - 2.6 * u, w: g.w, size: 2, face: s.y.l, color: ink, name: 'Website', lines: 1 }), E('fade', 1600, 400));
  end(c, k, 8000);
}

/** Cut-paper collage: tilted photo cut-outs with tape, scribble loop, sticker label title, notes. */
export function p6Collage(c: Ctx, k: Copy) {
  const s = sf(c, k), { t } = s, { W, H, u } = c, g = gp(c, 6);
  c.bg(t.bg);
  grain(c, t.ink, 1400, 0.06);
  const P: [number, number, number, number, number][] = [[0.06, 0.08, 0.5, 0.3, -4], [0.46, 0.14, 0.46, 0.26, 5], [0.16, 0.36, 0.42, 0.22, 3]];
  P.forEach(([x, y, w, h, rot], i) => {
    const X = x * W, Y = y * H, Wd = w * W, Hd = h * H;
    an(c.rect(X - 1.2 * u, Y - 1.2 * u, Wd + 2.4 * u, Hd + 2.4 * u, t.surface, `Cut-out ${i + 1} paper`, { rot, shadow: { c: withAlpha('#000000', 0.2), x: 0.6 * u, y: 1 * u, blur: 2 * u } }), E('drop', 100 + i * 200, 700));
    const p = pic(c, k, i, X, Y, Wd, Hd, { name: `Photo ${i + 1}` });
    p.rot = rot;
    an(p, E('drop', 150 + i * 200, 700));
    an(c.path(X + Wd * 0.35, Y - 2.6 * u, Wd * 0.3, 4.2 * u, tapeD(Wd * 0.3, 4.2 * u), withAlpha(t.accent2, 0.75), `Tape ${i + 1}`, { rot: rot * -2 }), E('fade', 500 + i * 200, 400));
  });
  let sc = 'M0 0';
  for (let i = 0; i <= 40; i++) { const a = (i / 40) * Math.PI * 4.4; sc += `L${n1(W * 0.12 + Math.cos(a) * W * 0.1 + i * 0.25 * u)} ${n1(H * 0.06 + Math.sin(a) * H * 0.035)}`; }
  void sc;
  const yT = H * 0.62;
  const head = tt(c, k.head, { x: g.M + 3 * u, y: yT + 2 * u, w: g.w - 6 * u, size: 9.5, face: s.y.h, color: inkOn(t.accent), name: 'Headline', lines: 3 })!;
  c.hug(head);
  const lab = c.rect(head.x - 3 * u, yT, head.w + 6 * u, head.h + 4 * u, t.accent, 'Title label', { rot: -2 });
  c.front(head);
  an([lab, head], E('pop', 900, 600));
  const kk = tt(c, k.kicker, { x: g.M, y: yT - 6 * u, w: g.w, size: 3.6, face: s.y.s, color: ak(s), name: 'Hand note', lines: 1 });
  an(kk, E('fade', 1100, 500));
  const sub = tt(c, k.sub, { x: g.M, y: yT + head.h + 8 * u, w: g.w * 0.8, size: 2.6, face: s.y.b, color: t.ink, name: 'Subheading', lines: 3 });
  an(sub, E('fade', 1200, 500));
  facts(c, s, [['When', k.date], ['Where', k.place], ['Entry', k.price]], g.M, Math.max((sub ? sub.y + sub.h : yT) + 4 * u, H - g.M - 11 * u), g.w, { cols: 3, size: 1.9, vSize: 2.4, lab: ak(s), delay: 1400 });
  an(tt(c, k.web, { x: g.M, y: H - g.M - 2.4 * u, w: g.w, size: 1.9, face: s.y.l, color: t.muted, name: 'Website', align: 'right', lines: 1 }), E('fade', 1600, 400));
  end(c, k, 8000);
}

/** Kinetic stack: title lines on alternating colour bars stepping left and right, details footer. */
export function p6Kinetic(c: Ctx, k: Copy) {
  const s = sf(c, k), { t } = s, { W, H, u } = c, g = gp(c, 5);
  c.bg(t.bg);
  const lines = semi(lb(k, 'lines', (k.head ?? '').split(' ').join(';')));
  an(tt(c, k.kicker, { x: g.M, y: g.M, w: g.w, size: 2.2, face: s.y.l, color: t.ink, name: 'Kicker', lines: 1 }), E('fade', 0, 400));
  let y = g.M + 7 * u;
  const bars = [t.accent, t.ink, t.accent2, t.surface];
  lines.slice(0, 5).forEach((ln, i) => {
    const bg = bars[i % bars.length]!;
    const tx = tt(c, ln, { x: 0, y: 0, w: g.w - 6 * u, size: Math.min(26, (H * 0.62) / (Math.min(5, lines.length) * 1.25) / u), face: s.y.h, color: inkOn(bg), name: `Line ${i + 1}`, lines: 1 })!;
    c.hug(tx);
    const bw = tx.w + 6 * u, bh = tx.h + 2 * u;
    const bx = i % 2 ? W - g.M - bw : g.M;
    const bar = c.rect(bx, y, bw, bh, bg, `Bar ${i + 1}`);
    tx.x = Math.round((bx + 3 * u) * 100) / 100; tx.y = Math.round((y + 1 * u) * 100) / 100;
    c.front(tx);
    an([bar, tx], E(i % 2 ? 'pan-right' : 'pan', 200 + i * 220, 600));
    y += bh + 1.2 * u;
  });
  const r = block(c, s, { sub: k.sub }, { x: g.M, w: g.w * 0.8, y0: y + 5 * u, y1: H * 0.82, ss: 3, hs: 8, delay: 1400 });
  facts(c, s, [['When', [k.date, k.time].filter(Boolean).join(', ')], ['Where', k.place], ['Tickets', k.price]], g.M, Math.max(r.bottom + 5 * u, H * 0.84), g.w, { cols: 3, size: 1.9, vSize: 2.5, lab: ak(s), rule: t.line, delay: 1600 });
  an(tt(c, k.web, { x: g.M, y: H - g.M - 2.4 * u, w: g.w, size: 2, face: s.y.l, color: t.ink, name: 'Website', align: 'right', lines: 1 }), E('fade', 1800, 400));
  end(c, k, 8000);
}

/** Groovy retro: rainbow half-arcs rising from the bottom, wavy ribbons, rounded display title, details. */
export function p6Groovy(c: Ctx, k: Copy) {
  const s = sf(c, k), { t } = s, { W, H, u } = c, g = gp(c, 7);
  c.bg(t.bg);
  const cols = [t.accent, mix(t.accent, t.accent2, 0.5), t.accent2, mix(t.accent2, t.bg, 0.4), mix(t.accent, '#000000', 0.2)];
  const ah = H * 0.36;
  arcs(W * 1.1, ah, 5, 0).forEach((d, i) => an(c.path(-W * 0.05, H - ah, W * 1.1, ah, d, cols[i % cols.length]!, `Arc ${i + 1}`), E('rise', i * 150, 900)));
  wavyBands(W, H * 0.16, 3, 1.8 * u, 1.6 * u, 2, 0).forEach((d, i) => an(c.path(0, g.M + 6 * u, W, H * 0.16, d, cols[(i + 1) % cols.length]!, `Wave ${i + 1}`), E('wipe', 200 + i * 150, 800)));
  an(tt(c, k.brand, { x: g.M, y: g.M, w: g.w, size: 2.2, face: s.y.l, color: t.ink, name: 'Brand', align: 'center', lines: 1 }), E('fade', 100, 400));
  const r = block(c, s, { kicker: k.kicker, head: k.head, sub: k.sub }, { x: g.M, w: g.w, y0: g.M + 6 * u + H * 0.18, y1: H - ah - 14 * u, anchor: 'middle', align: 'center', hs: 12, ss: 2.8, lines: 3, delay: 500 });
  void r;
  const by = H - ah - 11 * u;
  an(tt(c, [k.date, k.time].filter(Boolean).join('  ·  '), { x: g.M, y: by, w: g.w, size: 3, face: s.y.h, color: ak(s), name: 'When', align: 'center', lines: 1 }), E('fade', 1200, 400));
  an(tt(c, [k.place, k.price].filter(Boolean).join('  ·  '), { x: g.M, y: by + 5.4 * u, w: g.w, size: 2.2, face: { ...s.y.b, weight: 700 }, color: t.ink, name: 'Where', align: 'center', lines: 1 }), E('fade', 1300, 400));
  an(tt(c, k.web, { x: g.M, y: H - g.M - 2.6 * u, w: g.w, size: 2, face: { ...s.y.l }, color: '#ffffff', name: 'Website', align: 'center', lines: 1, extra: { bgBox: { c: withAlpha('#000000', 0.55), pad: 0.6 * u, radius: 0.4 * u } } }), E('fade', 1500, 400));
  end(c, k, 8000);
}

void [circ, seal, orbit, rd6];
