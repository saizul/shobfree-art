/**
 * W6-F professional + modern flyers (A5 / A4 / DL). Professional: corporate services, seminar with speakers + agenda,
 * clinic services grid + hours, course modules timeline, Swiss 12-column grid, pricing checklist, community day with
 * drawn village. Modern: brutalist boxes, glass card on gradient mesh, duotone photo, echo type, halftone + burst.
 * Original compositions; photos from the CC0 set or drop-in frames.
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { ImageObj, Obj } from '@art/schema';
import {
  E, an, loop, withAlpha, mix, circ, rr, poly, NONE, ak, sf, gp, bd, fu, grain, hair, vhair, tt, lockup, block, btn, end, pic, mesh, spark, seal,
  facts, irows6, qr6, pair, semi, lb, inkOn, rd6, halftone, dots, n1, scrim,
} from './w6f-kit.ts';

/** Corporate services: header band, corner-cut photo, three benefit columns with icon tiles, stats strip, CTA band. */
export function f6Corporate(c: Ctx, k: Copy) {
  const s = sf(c, k), { t } = s, { W, H, u } = c, g = gp(c, 6);
  c.bg(t.bg);
  const hb = bd(g, 9, 12) * u;
  an(c.rect(0, 0, W, hb, t.ink, 'Header band'), E('fade', 0, 500));
  an(lockup(c, k.brand, g.M, hb / 2 - bd(g, 2.1, 2.7) * 0.95 * u, inkOn(t.ink), s, { size: fu(c, bd(g, 2.2, 2.8)) }), E('fade', 100, 500));
  if (!g.dl) an(tt(c, k.web, { x: W / 2, y: hb / 2 - 1.2 * u, w: W / 2 - g.M, size: fu(c, 2), face: s.y.l, color: inkOn(t.ink), name: 'Header web', align: 'right', lines: 1 }), E('fade', 200, 500));
  const py = hb, ph = H * bd(g, 0.32, 0.26), cut = 10 * u;
  an(pic(c, k, 0, 0, py, W, ph, { name: 'Photo', mask: `M0 0H1V1H${(cut / W).toFixed(3)}L0 ${(1 - cut / ph).toFixed(3)}Z` }), E('fade', 200, 900));
  an(c.path(W - 30 * u, py + ph - 2.4 * u, 30 * u, 2.4 * u, rr(0, 0, 30 * u, 2.4 * u, 0), t.accent, 'Accent bar'), E('wipe', 600, 600));
  const r = block(c, s, { kicker: k.kicker, head: k.head, sub: k.sub }, { x: g.M, w: g.w, y0: py + ph + 5 * u, y1: H * bd(g, 0.62, 0.56), hs: bd(g, 7.2, 8.6), ss: fu(c, bd(g, 2.4, 3)), lines: 3, delay: 500 });
  const it = (k.items ?? []).map((x) => x.split('|').map((y) => y.trim()));
  const cols = g.dl ? 1 : Math.min(3, it.length), gap = 4 * u, cw = (g.w - gap * (cols - 1)) / cols;
  let y = r.bottom + 4 * u, rowB = y;
  it.forEach(([ic, h, d], i) => {
    const x = g.M + (i % cols) * (cw + gap), yy = g.dl ? rowB + (i ? 2.4 * u : 0) : y;
    const D = bd(g, 6, 8) * u;
    const o: Obj[] = [c.rect(x, yy, D, D, t.accent, `Benefit ${i + 1} tile`, { radius: 1.2 * u }), c.icon(`lucide:${ic}`, x + D * 0.22, yy + D * 0.22, D * 0.56, inkOn(t.accent), `Benefit ${i + 1} icon`)];
    const tx = g.dl ? x + D + 2.4 * u : x, tw = g.dl ? cw - D - 2.4 * u : cw;
    const a = tt(c, h, { x: tx, y: g.dl ? yy : yy + D + 1.8 * u, w: tw, size: fu(c, bd(g, 2.6, 3.4)), face: { ...s.y.b, weight: 700 }, color: t.ink, name: `Benefit ${i + 1}`, lines: 2 });
    const b = tt(c, d, { x: tx, y: (a ? a.y + a.h : yy) + 0.6 * u, w: tw, size: fu(c, bd(g, 2, 2.7)), face: s.y.b, color: t.muted, name: `Benefit ${i + 1} text`, lines: 3 });
    o.push(...([a, b].filter(Boolean) as Obj[]));
    an(o, E('rise', 1000 + i * 150, 600));
    rowB = Math.max(rowB, b ? b.y + b.h : yy + D);
  });
  const fb = bd(g, 12, 16) * u;
  const st = k.stats ?? [];
  if (st.length) {
    const sy = Math.max(rowB + 4 * u, H - fb - 16 * u), sw = g.w / st.length;
    an(hair(c, g.M, sy, g.w, t.line, 'Stats rule'), E('wipe', 1500, 600));
    st.forEach((x, i) => {
      const v = tt(c, x.v, { x: g.M + i * sw, y: sy + 2 * u, w: sw - 2 * u, size: bd(g, 5, 6), face: s.y.h, color: ak(s), name: `Stat ${i + 1}`, lines: 1 });
      const l = tt(c, x.l, { x: g.M + i * sw, y: (v ? v.y + v.h : sy) + 0.4 * u, w: sw - 2 * u, size: fu(c, 1.9), face: s.y.l, color: t.muted, name: `Stat ${i + 1} label`, lines: 2 });
      an([v, l].filter(Boolean) as Obj[], E('pop', 1600 + i * 150, 500));
    });
  }
  an(c.rect(0, H - fb, W, fb, t.accent, 'CTA band'), E('rise', 1700, 600));
  const ca = inkOn(t.accent);
  an(tt(c, k.cta, { x: g.M, y: H - fb / 2 - bd(g, 1.8, 2.2) * u, w: g.w * 0.55, size: bd(g, 3.2, 4), face: { ...s.y.h }, color: ca, name: 'CTA', lines: 1 }), E('fade', 1900, 500));
  an(tt(c, k.phone, { x: W / 2, y: H - fb / 2 - 1.6 * u, w: g.w / 2, size: fu(c, bd(g, 2.4, 2.6)), face: { ...s.y.b, weight: 700 }, color: ca, name: 'Phone', align: 'right', lines: 1 }), E('fade', 2000, 500));
  end(c, k, 8000);
}

/** Seminar: date tile, headline, speaker drop-in portraits, agenda with times, registration band with QR. */
export function f6Seminar(c: Ctx, k: Copy) {
  const s = sf(c, k), { t } = s, { W, H, u } = c, g = gp(c, 6);
  c.bg(t.bg);
  an(c.path(0, 0, W, H * 0.42, poly([[0, 0], [W, 0], [W, H * 0.32], [0, H * 0.42]]), t.bg2, 'Header field'), E('fade', 0, 600));
  an(c.path(W * 0.55, 0, W * 0.45, W * 0.45, dots(W * 0.45, W * 0.45, 3 * u, 0.32 * u), withAlpha(t.accent, 0.35), 'Dot grid'), E('fade', 200, 800));
  const [day, mon] = pair(lb(k, 'day', '14|May'));
  const tw = bd(g, 17, 22) * u;
  const tile = c.rect(g.M, g.M, tw, tw * 1.08, t.accent, 'Date tile', { radius: 1.2 * u });
  const d1 = tt(c, day, { x: g.M, y: g.M + tw * 0.12, w: tw, size: tw / u * 0.48, face: s.y.h, color: inkOn(t.accent), name: 'Day', align: 'center', lines: 1 });
  const d2 = tt(c, mon, { x: g.M, y: (d1 ? d1.y + d1.h : g.M) + 0.2 * u, w: tw, size: fu(c, bd(g, 2.2, 2.8)), face: s.y.l, color: inkOn(t.accent), name: 'Month', align: 'center', lines: 1 });
  an([tile, d1, d2].filter(Boolean) as Obj[], E('pop', 200, 600));
  an(lockup(c, k.brand, W - g.M, g.M, t.ink, s, { size: fu(c, bd(g, 2, 2.6)), align: 'right' }), E('fade', 100, 500));
  const r = block(c, s, { kicker: k.kicker, head: k.head, sub: k.sub }, { x: g.M, w: g.w, y0: g.M + tw * 1.08 + 4 * u, y1: H * bd(g, 0.42, 0.4), hs: bd(g, 7, 8.4), ss: fu(c, bd(g, 2.3, 2.8)), lines: 3, delay: 400 });
  const sp = semi(lb(k, 'speakers')).map(pair);
  let y = r.bottom + 5 * u;
  if (sp.length) {
    const n = Math.min(sp.length, g.dl ? 2 : 3), sw = g.w / n, D = Math.min(sw * 0.42, bd(g, 13, 16) * u);
    let b = y;
    sp.slice(0, n).forEach(([nm, ro], i) => {
      const x = g.M + i * sw;
      const ph0 = pic(c, k, 9, x, y, D, D, { frame: 'circle', name: `Speaker ${i + 1} photo` });
      const a = tt(c, nm, { x: x + D + 2 * u, y: y + D * 0.2, w: sw - D - 3 * u, size: fu(c, bd(g, 2.3, 2.8)), face: { ...s.y.b, weight: 700 }, color: t.ink, name: `Speaker ${i + 1}`, lines: 2 });
      const bb = tt(c, ro, { x: x + D + 2 * u, y: (a ? a.y + a.h : y) + 0.4 * u, w: sw - D - 3 * u, size: fu(c, bd(g, 1.9, 2.3)), face: s.y.b, color: t.muted, name: `Speaker ${i + 1} role`, lines: 2 });
      an([ph0, a, bb].filter(Boolean) as Obj[], E('rise', 900 + i * 150, 600));
      b = Math.max(b, y + D, bb ? bb.y + bb.h : 0);
    });
    y = b + 5 * u;
  }
  const ag = (k.items ?? []).map(pair);
  const bandH = bd(g, 17, 22) * u;
  const bot = H - bandH - 4 * u;
  an(tt(c, lb(k, 'agenda', 'Programme'), { x: g.M, y, w: g.w, size: fu(c, bd(g, 2.2, 2.8)), face: s.y.l, color: ak(s), name: 'Agenda title', lines: 1 }), E('fade', 1200, 500));
  y += bd(g, 4.4, 6) * u;
  const per = Math.min(bd(g, 7, 9) * u, (bot - y) / Math.max(1, ag.length));
  const sz = Math.min(bd(g, 2.8, 3.6), Math.max(fu(c, 2), per / u / 2.6));
  ag.forEach(([tm, what], i) => {
    an(hair(c, g.M, y, g.w, t.line, `Agenda rule ${i + 1}`), E('wipe', 1300 + i * 100, 400));
    const a = tt(c, tm, { x: g.M, y: y + 1.2 * u, w: g.w * 0.26, size: sz, face: { ...s.y.l, upper: false }, color: ak(s), name: `Time ${i + 1}`, lines: 1 });
    const b = tt(c, what, { x: g.M + g.w * 0.28, y: y + 1.2 * u, w: g.w * 0.72, size: sz, face: s.y.b, color: t.ink, name: `Session ${i + 1}`, lines: 2 });
    an([a, b].filter(Boolean) as Obj[], E('fade', 1350 + i * 100, 500));
    y = Math.max(a ? a.y + a.h : y, b ? b.y + b.h : y) + Math.max(1.2 * u, per - sz * u * 1.5 - 1.2 * u) * 0.9;
  });
  an(c.rect(0, H - bandH, W, bandH, t.ink, 'Register band'), E('rise', 1700, 600));
  const bi = inkOn(t.ink), S = bandH - 6 * u;
  const lw = g.w - S - 4 * u;
  const a = tt(c, k.cta, { x: g.M, y: H - bandH + 3 * u, w: lw, size: bd(g, 3.4, 3.8), face: s.y.h, color: bi, name: 'Register', lines: 1 });
  const b = tt(c, [k.place, k.time, k.price].filter(Boolean).join('  ·  '), { x: g.M, y: (a ? a.y + a.h : H - bandH) + 1 * u, w: lw, size: fu(c, bd(g, 2, 2.4)), face: s.y.b, color: bi, name: 'Details', lines: 2 });
  const w2 = tt(c, k.web, { x: g.M, y: (b ? b.y + b.h : H - bandH) + 0.8 * u, w: lw, size: fu(c, 2), face: s.y.l, color: rd6(t.accent, t.ink), name: 'Website', lines: 1 });
  an([a, b, w2].filter(Boolean) as Obj[], E('fade', 1900, 500));
  an(c.rect(W - g.M - S - 1 * u, H - bandH + 2 * u, S + 2 * u, S + 2 * u, '#ffffff', 'QR card', { radius: 0.6 * u }), E('pop', 2000, 400));
  an(qr6(c, s, W - g.M - S, H - bandH + 3 * u, S, undefined, bi), E('pop', 2000, 400));
  end(c, k, 8000);
}

/** Clinic: soft field, rounded photo, services grid of icon cards, opening hours table, phone pill. */
export function f6Clinic(c: Ctx, k: Copy) {
  const s = sf(c, k), { t } = s, { W, H, u } = c, g = gp(c, 6);
  c.bg(t.bg);
  an(c.ellipse(W * 0.45, -W * 0.25, W * 0.9, W * 0.9, withAlpha(t.accent2, 0.35), 'Soft circle'), E('pop', 0, 900));
  an(lockup(c, k.brand, g.M, g.M, t.ink, s, { size: fu(c, bd(g, 2.2, 2.8)) }), E('fade', 100, 500));
  const pw = g.dl ? g.w : W * 0.42, phh = bd(g, H * 0.28, H * 0.22), px = W - g.M - pw, py = g.M + 8 * u;
  an(pic(c, k, 0, px, py, pw, phh, { name: 'Photo', radius: 3 * u }), E('rise', 200, 900));
  const r = block(c, s, { kicker: k.kicker, head: k.head, sub: k.sub }, g.dl
    ? { x: g.M, w: g.w, y0: py + phh + 4 * u, y1: H * 0.5, hs: 8.4, ss: fu(c, 3), lines: 4, delay: 400 }
    : { x: g.M, w: px - g.M - 4 * u, y0: py, y1: py + phh + 6 * u, anchor: 'middle', hs: 6.8, ss: fu(c, 2.3), lines: 5, delay: 400 });
  const it = (k.items ?? []).map(pair);
  const cols = 2, gap = 2.4 * u, cw = (g.w - gap) / cols, ch = bd(g, 9, 12) * u;
  let y = Math.max(r.bottom, g.dl ? 0 : py + phh) + 5 * u;
  it.forEach(([ic, v], i) => {
    const x = g.M + (i % cols) * (cw + gap), yy = y + Math.floor(i / cols) * (ch + gap);
    const card = c.rect(x, yy, cw, ch, t.surface, `Service ${i + 1} card`, { radius: 1.6 * u, shadow: { c: withAlpha('#000000', 0.06), x: 0, y: 0.5 * u, blur: 2 * u } });
    const D = ch * 0.56;
    const disc = c.circle(x + 2 * u + D / 2, yy + ch / 2, D / 2, withAlpha(t.accent, 0.14), `Service ${i + 1} disc`);
    const icn = c.icon(`lucide:${ic}`, x + 2 * u + D * 0.22, yy + ch / 2 - D * 0.28, D * 0.56, ak(s, t.surface), `Service ${i + 1} icon`);
    const tx = tt(c, v, { x: x + D + 4 * u, y: yy, w: cw - D - 5.5 * u, size: fu(c, bd(g, 2.3, 2.8)), face: { ...s.y.b, weight: 700 }, color: t.ink, name: `Service ${i + 1}`, lines: 2 })!;
    tx.y = Math.round((yy + ch / 2 - tx.h / 2) * 100) / 100;
    an([card, disc, icn, tx], E('rise', 900 + i * 110, 500));
  });
  y += Math.ceil(it.length / cols) * (ch + gap) + 3 * u;
  const hrs = semi(lb(k, 'hours')).map(pair);
  const pillH = bd(g, 9, 11) * u;
  if (hrs.length) {
    an(tt(c, 'Opening hours', { x: g.M, y, w: g.w, size: fu(c, bd(g, 2.1, 2.6)), face: s.y.l, color: ak(s), name: 'Hours title', lines: 1 }), E('fade', 1400, 500));
    y += bd(g, 4.2, 5.2) * u;
    hrs.forEach(([d, h], i) => {
      const a = tt(c, d, { x: g.M, y, w: g.w * 0.5, size: fu(c, bd(g, 2.2, 2.7)), face: s.y.b, color: t.ink, name: `Day ${i + 1}`, lines: 1 });
      const b = tt(c, h, { x: g.M + g.w * 0.5, y, w: g.w * 0.5, size: fu(c, bd(g, 2.2, 2.7)), face: { ...s.y.b, weight: 700 }, color: t.ink, name: `Hours ${i + 1}`, align: 'right', lines: 1 });
      y = (a ? a.y + a.h : y) + 0.8 * u;
      an([a, b, hair(c, g.M, y, g.w, t.line, `Hours rule ${i + 1}`)].filter(Boolean) as Obj[], E('fade', 1500 + i * 100, 400));
      y += 1 * u;
    });
  }
  const py2 = Math.max(y + 3 * u, H - g.M - pillH);
  an(c.rect(g.M, py2, g.w, pillH, t.accent, 'Phone pill', { radius: pillH / 2 }), E('rise', 1800, 500));
  an(c.icon('lucide:phone', g.M + pillH * 0.35, py2 + pillH * 0.28, pillH * 0.44, inkOn(t.accent), 'Phone icon'), E('fade', 1900, 400));
  an(tt(c, [k.phone, k.web].filter(Boolean).join('   ·   '), { x: g.M + pillH, y: py2 + pillH / 2 - bd(g, 1.6, 1.9) * u, w: g.w - pillH * 1.3, size: fu(c, bd(g, 2.4, 2.8)), face: { ...s.y.b, weight: 700 }, color: inkOn(t.accent), name: 'Contact', lines: 1 }), E('fade', 1900, 400));
  end(c, k, 8000);
}

/** Course: rounded photo with accent blob, headline, numbered module timeline, facts, price card + enrol button. */
export function f6Course(c: Ctx, k: Copy) {
  const s = sf(c, k), { t } = s, { W, H, u } = c, g = gp(c, 7);
  c.bg(t.bg);
  const pw = g.dl ? g.w : W * 0.44, ph = H * bd(g, 0.3, 0.22), px = W - g.M - pw, py = g.M;
  an(c.ellipse(px - 6 * u, py + ph * 0.3, pw * 0.8, pw * 0.8, withAlpha(t.accent2, 0.6), 'Accent blob'), E('pop', 0, 800));
  an(pic(c, k, 0, px, py, pw, ph, { name: 'Photo', radius: 4 * u }), E('rise', 200, 900));
  if (!g.dl) an(lockup(c, k.brand, g.M, g.M, t.ink, s, { size: fu(c, 2.3) }), E('fade', 100, 500));
  const r = block(c, s, { kicker: k.kicker, head: k.head, sub: k.sub }, g.dl
    ? { x: g.M, w: g.w, y0: py + ph + 4 * u, y1: H * 0.46, hs: 8.4, ss: fu(c, 3), lines: 3, delay: 400 }
    : { x: g.M, w: px - g.M - 4 * u, y0: g.M + 8 * u, y1: py + ph + 4 * u, anchor: 'bottom', hs: 7.4, ss: fu(c, 2.4), lines: 4, delay: 400 });
  const it = (k.items ?? []).map(pair);
  let y = Math.max(r.bottom, g.dl ? 0 : py + ph) + 6 * u;
  const cardH = bd(g, 17, 22) * u;
  const bot = H - g.M - cardH - 5 * u;
  const per = (bot - y) / Math.max(1, it.length);
  const D = bd(g, 5.6, 7) * u;
  an(c.rect(g.M + D / 2 - 0.15 * u, y + D / 2, Math.max(2, 0.3 * u), Math.max(0, per * (it.length - 1)), withAlpha(t.accent, 0.4), 'Timeline'), E('wipe', 900, 900));
  it.forEach(([h, d], i) => {
    const yy = y + i * per;
    const disc = c.circle(g.M + D / 2, yy + D / 2, D / 2, t.accent, `Module ${i + 1} disc`);
    const n = tt(c, String(i + 1).padStart(2, '0'), { x: g.M, y: yy, w: D, size: D / u * 0.4, face: { ...s.y.b, weight: 700 }, color: inkOn(t.accent), name: `Module ${i + 1} number`, align: 'center', lines: 1 })!;
    n.y = Math.round((yy + D / 2 - n.h / 2) * 100) / 100;
    const a = tt(c, h, { x: g.M + D + 3 * u, y: yy + 0.2 * u, w: g.w - D - 3 * u, size: fu(c, bd(g, 2.7, 3.4)), face: { ...s.y.b, weight: 700 }, color: t.ink, name: `Module ${i + 1}`, lines: 1 });
    const b = tt(c, d, { x: g.M + D + 3 * u, y: (a ? a.y + a.h : yy) + 0.3 * u, w: g.w - D - 3 * u, size: fu(c, bd(g, 2.1, 2.6)), face: s.y.b, color: t.muted, name: `Module ${i + 1} text`, lines: 2, maxH: per - 4.5 * u });
    an([disc, n, a, b].filter(Boolean) as Obj[], E('rise', 1000 + i * 120, 500));
  });
  const cy = H - g.M - cardH;
  an(c.rect(g.M, cy, g.w, cardH, t.ink, 'Price card', { radius: 2 * u }), E('rise', 1700, 600));
  const ci = inkOn(t.ink);
  const fx = facts(c, s, [['Starts', k.date], ['Length', k.time], ['Fee', k.price]], g.M + 4 * u, cy + 3 * u, g.dl ? g.w - 8 * u : g.w * 0.6, { cols: 3, size: fu(c, bd(g, 1.8, 2.2)), lab: withAlpha(ci, 0.85).slice(0, 7), val: ci, gap: 2, delay: 1800 });
  void fx;
  btn(c, s, k.cta, g.dl ? W / 2 : W - g.M - 4 * u, g.dl ? cy + cardH - 9.5 * u : cy + cardH / 2 - 3.6 * u, { anchor: g.dl ? 'center' : 'right', size: fu(c, bd(g, 2.4, 2.6)), delay: 2000 });
  if (g.dl) { /* web below the facts */ } else an(tt(c, k.web, { x: g.M + 4 * u, y: cy + cardH - 5.4 * u, w: g.w * 0.6, size: fu(c, 2), face: s.y.l, color: rd6(t.accent, t.ink), name: 'Website', lines: 1 }), E('fade', 2100, 400));
  end(c, k, 8000);
}

/** Swiss grid: 12-column hairlines, large flush-left headline, photo locked to the grid, tabular info rows. */
export function f6Swiss(c: Ctx, k: Copy) {
  const s = sf(c, k), { t } = s, { W, H, u } = c, g = gp(c, 6);
  c.bg(t.bg);
  const cols = g.dl ? 6 : 12, cw = g.w / cols;
  let gd = '';
  for (let i = 0; i <= cols; i++) gd += rr(i * cw, 0, Math.max(1.2, 0.07 * u), H - 2 * g.M, 0);
  an(c.path(g.M, g.M, g.w + 2, H - 2 * g.M, gd, withAlpha(t.ink, 0.08), 'Grid'), E('fade', 0, 600));
  const top = tt(c, k.kicker, { x: g.M, y: g.M, w: cw * (g.dl ? 4 : 6), size: fu(c, bd(g, 2, 2.6)), face: s.y.l, color: t.ink, name: 'Kicker', lines: 2 });
  an(top, E('fade', 100, 400));
  an(tt(c, k.brand, { x: g.M + cw * (g.dl ? 4 : 8), y: g.M, w: cw * (g.dl ? 2 : 4), size: fu(c, bd(g, 2, 2.6)), face: s.y.l, color: t.ink, name: 'Brand', align: 'right', lines: 2 }), E('fade', 150, 400));
  an(c.rect(g.M, g.M + bd(g, 6, 9) * u, cw * 2, 1.2 * u, t.accent, 'Red rule'), E('wipe', 200, 500));
  const r = block(c, s, { head: k.head }, { x: g.M, w: g.w, y0: g.M + bd(g, 10, 14) * u, y1: H * bd(g, 0.42, 0.38), hs: bd(g, 12, 13), lines: 4, delay: 300, gap: 0 });
  const py = r.bottom + 4 * u, ph = H * bd(g, 0.26, 0.2);
  const pxc = g.dl ? 0 : 4;
  an(pic(c, k, 0, g.M + cw * pxc, py, cw * (cols - pxc), ph, { name: 'Photo' }), E('fade', 700, 900));
  if (!g.dl) an(tt(c, k.sub, { x: g.M, y: py, w: cw * 4 - 3 * u, size: fu(c, 2.4), face: s.y.b, color: t.ink, name: 'Subheading', lines: 9 }), E('fade', 900, 500));
  let y = py + ph + 4 * u;
  if (g.dl) { const sb = tt(c, k.sub, { x: g.M, y, w: g.w, size: fu(c, 3), face: s.y.b, color: t.ink, name: 'Subheading', lines: 5 }); an(sb, E('fade', 900, 500)); y = (sb ? sb.y + sb.h : y) + 4 * u; }
  const rows: [string, string | undefined][] = [['Date', k.date], ['Time', k.time], ['Place', k.place], ['Entry', k.price], ['Info', k.web]];
  const live = rows.filter(([, v]) => v);
  const per = Math.min(bd(g, 7, 10) * u, (H - g.M - y) / Math.max(1, live.length));
  live.forEach(([l, v], i) => {
    const yy = y + i * per;
    an(c.rect(g.M, yy, g.w, Math.max(2, 0.18 * u), t.ink, `Row rule ${i + 1}`), E('wipe', 1100 + i * 100, 500));
    const a = tt(c, l, { x: g.M, y: yy + 1.2 * u, w: cw * (g.dl ? 2 : 3), size: fu(c, bd(g, 2.1, 2.6)), face: s.y.l, color: ak(s), name: `${l} label`, lines: 1 });
    const b = tt(c, v, { x: g.M + cw * (g.dl ? 2 : 4), y: yy + 1 * u, w: cw * (g.dl ? 4 : 8), size: fu(c, bd(g, 2.6, 3.2)), face: { ...s.y.b, weight: 700 }, color: t.ink, name: l, lines: 1 });
    an([a, b].filter(Boolean) as Obj[], E('fade', 1200 + i * 100, 400));
  });
  end(c, k, 8000);
}

/** Pricing checklist: headline, two-column tick list, price card with old price, CTA and contact footer. */
export function f6Checklist(c: Ctx, k: Copy) {
  const s = sf(c, k), { t } = s, { W, H, u } = c, g = gp(c, 7);
  c.bg(t.bg);
  an(c.rect(0, 0, W, H * bd(g, 0.46, 0.4), t.bg2, 'Top field'), E('fade', 0, 500));
  an(lockup(c, k.brand, g.M, g.M, t.ink, s, { size: fu(c, bd(g, 2.2, 2.8)) }), E('fade', 100, 500));
  const pw = g.dl ? g.w : W * 0.4, ph = H * bd(g, 0.32, 0.22), px = W - g.M - pw, py = g.M + 8 * u;
  an(pic(c, k, 0, px, py, pw, ph, { name: 'Photo', radius: pw / 2 > ph ? 3 * u : 3 * u, frame: g.dl ? undefined : undefined }), E('rise', 200, 900));
  const r = block(c, s, { kicker: k.kicker, head: k.head, sub: k.sub }, g.dl
    ? { x: g.M, w: g.w, y0: py + ph + 4 * u, y1: H * 0.56, hs: 8.4, ss: fu(c, 3), lines: 3, delay: 400 }
    : { x: g.M, w: px - g.M - 4 * u, y0: py, y1: py + ph, anchor: 'middle', hs: 7.6, ss: fu(c, 2.4), lines: 4, delay: 400, bg: t.bg2 });
  const it = k.items ?? [];
  const cols = g.dl ? 1 : 2, cw = (g.w - 4 * u) / cols;
  let y = Math.max(r.bottom, g.dl ? 0 : py + ph) + bd(g, 8, 6) * u;
  const rowsN = Math.ceil(it.length / cols);
  const rh = bd(g, 6.4, 6.4) * u;
  it.forEach((v, i) => {
    const x = g.M + (i % cols) * (cw + 4 * u), yy = y + Math.floor(i / cols) * rh;
    const D = bd(g, 3.6, 4.6) * u;
    const o: Obj[] = [c.circle(x + D / 2, yy + D / 2, D / 2, t.accent, `Tick ${i + 1} disc`), c.icon('lucide:check', x + D * 0.2, yy + D * 0.2, D * 0.6, inkOn(t.accent), `Tick ${i + 1}`)];
    const tx = tt(c, v, { x: x + D + 2 * u, y: yy, w: cw - D - 2 * u, size: fu(c, bd(g, 2.4, 2.9)), face: s.y.b, color: t.ink, name: `Item ${i + 1}`, lines: 1 });
    if (tx) { tx.y = Math.round((yy + D / 2 - tx.h / 2) * 100) / 100; o.push(tx); }
    an(o, E('fade', 900 + i * 90, 400));
  });
  y += rowsN * rh + 3 * u;
  const cardH = bd(g, 20, 30) * u, cy = Math.max(y, H - g.M - cardH - 7 * u);
  an(c.rect(g.M, cy, g.w, cardH, t.accent, 'Price card', { radius: 2.4 * u }), E('rise', 1500, 600));
  const ca = inkOn(t.accent);
  const pl = tt(c, lb(k, 'plan', 'Starting at'), { x: g.M + 4 * u, y: cy + 3 * u, w: g.w * 0.5, size: fu(c, bd(g, 2.1, 2.6)), face: s.y.l, color: ca, name: 'Plan label', lines: 1 });
  const pr = tt(c, k.price, { x: g.M + 4 * u, y: (pl ? pl.y + pl.h : cy) + 0.6 * u, w: g.w * 0.5, size: bd(g, 8, 10), face: s.y.h, color: ca, name: 'Price', lines: 1 });
  const ol = k.old ? tt(c, `Usually ${k.old}`, { x: g.M + 4 * u, y: (pr ? pr.y + pr.h : cy) + 0.4 * u, w: g.w * 0.5, size: fu(c, bd(g, 2, 2.4)), face: s.y.b, color: ca, name: 'Old price', lines: 1, extra: { strike: true } }) : null;
  an([pl, pr, ol].filter(Boolean) as Obj[], E('pop', 1700, 500));
  btn(c, s, k.cta, g.dl ? g.M + 4 * u : W - g.M - 4 * u, g.dl ? cy + cardH - 9 * u : cy + cardH / 2 - 3.4 * u, { anchor: g.dl ? 'left' : 'right', bg: t.ink, color: inkOn(t.ink), size: fu(c, bd(g, 2.4, 2.6)), delay: 1900 });
  an(tt(c, [k.phone, k.web].filter(Boolean).join('   ·   '), { x: g.M, y: H - g.M - 3 * u, w: g.w, size: fu(c, 2.1), face: s.y.l, color: t.muted, name: 'Contact', align: 'center', lines: 1 }), E('fade', 2000, 400));
  end(c, k, 8000);
}

/** Community day: drawn village with sun and trees, headline, schedule rows, organiser footer. */
export function f6Community(c: Ctx, k: Copy) {
  const s = sf(c, k), { t } = s, { W, H, u } = c, g = gp(c, 7);
  c.bg(t.bg);
  const ah = H * bd(g, 0.34, 0.26);
  an(c.rect(0, 0, W, ah, t.bg2, 'Sky'), E('fade', 0, 500));
  const SR = W * 0.14;
  an(c.circle(W * 0.74, ah * 0.42, SR, t.accent2, 'Sun'), E('pop', 100, 900), s.anim ? loop('breathe', 3000) : undefined);
  // hills + houses + trees, one layer each
  an(c.path(0, ah * 0.62, W, ah * 0.38 + 1, `M0 ${n1(ah * 0.2)}C${n1(W * 0.3)} 0 ${n1(W * 0.6)} ${n1(ah * 0.3)} ${n1(W)} ${n1(ah * 0.08)}V${n1(ah * 0.38 + 1)}H0Z`, mix(t.accent, t.bg2, 0.55), 'Hill'), E('rise', 200, 800));
  let hd = '', rf = '', tr = '';
  const n = g.dl ? 4 : 6, hw = W / (n + 1.5);
  for (let i = 0; i < n; i++) {
    const x = hw * 0.4 + i * hw * 1.18, h = hw * (0.7 + ((i * 37) % 5) * 0.08), y = ah - h;
    hd += rr(x, y, hw * 0.82, h, 0);
    rf += poly([[x - hw * 0.08, y + 1], [x + hw * 0.41, y - hw * 0.42], [x + hw * 0.9, y + 1]]);
    hd += '';
    tr += circ(x + hw * 1.0, ah - hw * 0.5, hw * 0.16);
  }
  an(c.path(0, 0, W, ah, hd, t.surface, 'Houses'), E('rise', 300, 800));
  an(c.path(0, 0, W, ah, rf, t.accent, 'Roofs'), E('rise', 400, 800));
  an(c.path(0, 0, W, ah, tr, mix(t.accent, '#1d4d2b', 0.6), 'Trees'), E('pop', 600, 600));
  let win = '';
  for (let i = 0; i < n; i++) { const x = hw * 0.4 + i * hw * 1.18, h = hw * (0.7 + ((i * 37) % 5) * 0.08); win += rr(x + hw * 0.18, ah - h + h * 0.3, hw * 0.18, hw * 0.18, 0) + rr(x + hw * 0.46, ah - h + h * 0.3, hw * 0.18, hw * 0.18, 0) + rr(x + hw * 0.3, ah - hw * 0.34, hw * 0.22, hw * 0.34, 0); }
  an(c.path(0, 0, W, ah, win, withAlpha(t.ink, 0.6), 'Windows'), E('fade', 700, 500));
  an(c.rect(0, ah, W, 1.2 * u, t.ink, 'Ground line'), E('wipe', 500, 600));
  const r = block(c, s, { kicker: k.kicker, head: k.head, sub: k.sub }, { x: g.M, w: g.w, y0: ah + 6 * u, y1: H * bd(g, 0.66, 0.6), align: 'center', hs: bd(g, 9, 10.5), ss: fu(c, bd(g, 2.5, 3)), lines: 3, delay: 600 });
  const it = (k.items ?? []).map(pair);
  let y = r.bottom + 5 * u;
  const foot = 10 * u;
  const per = Math.min(bd(g, 6.5, 8.5) * u, (H - g.M - foot - y) / Math.max(1, it.length));
  it.forEach(([tm, what], i) => {
    const yy = y + i * per;
    const pill = tt(c, tm, { x: g.M, y: yy, w: g.w * 0.3, size: fu(c, bd(g, 2.3, 2.7)), face: { ...s.y.b, weight: 700 }, color: inkOn(t.accent), name: `Time ${i + 1}`, lines: 1, align: 'center', extra: { bgBox: { c: t.accent, pad: 0.8 * u, radius: 1.6 * u } } });
    const b = tt(c, what, { x: g.M + g.w * 0.34, y: yy, w: g.w * 0.66, size: fu(c, bd(g, 2.4, 2.8)), face: s.y.b, color: t.ink, name: `Event ${i + 1}`, lines: 1 });
    an([pill, b].filter(Boolean) as Obj[], E('fade', 1100 + i * 110, 400));
  });
  an(hair(c, g.M, H - g.M - foot + 2 * u, g.w, t.line, 'Footer rule'), E('wipe', 1700, 500));
  an(tt(c, [k.place, k.web].filter(Boolean).join('   ·   '), { x: g.M, y: H - g.M - foot + 4.4 * u, w: g.w, size: fu(c, bd(g, 2.1, 2.5)), face: s.y.l, color: t.muted, name: 'Footer', align: 'center', lines: 2 }), E('fade', 1800, 400));
  end(c, k, 8000);
}

/* ---------------- modern ---------------- */

/** Brutalist: thick outlined boxes with hard offset shadows, mono labels, sticker, info cells. */
export function f6Brutal(c: Ctx, k: Copy) {
  const s = sf(c, k), { t } = s, { W, H, u } = c, g = gp(c, 6);
  c.bg(t.bg);
  const sw = Math.max(3, 0.5 * u), sh = 1.6 * u;
  const box = (x: number, y: number, w: number, h: number, fill: string, name: string, d: number) => {
    an([c.rect(x + sh, y + sh, w, h, t.ink, `${name} shadow`), c.rect(x, y, w, h, fill, name, { stroke: { c: t.ink, w: sw } })], E('drop', d, 600));
  };
  const top = tt(c, [k.brand, k.kicker].filter(Boolean).join('  //  '), { x: g.M, y: g.M, w: g.w, size: fu(c, bd(g, 2, 2.6)), face: s.y.l, color: t.ink, name: 'Top line', lines: 2 });
  an(top, E('fade', 100, 400));
  const hy = (top ? top.y + top.h : g.M) + 3 * u, hh = H * bd(g, 0.34, 0.32);
  box(g.M, hy, g.w - sh, hh, t.accent, 'Headline box', 200);
  const ia = inkOn(t.accent);
  const r = block(c, s, { head: k.head }, { x: g.M + 4 * u, w: g.w - sh - 8 * u, y0: hy + 4 * u, y1: hy + hh - 4 * u, anchor: 'bottom', hs: bd(g, 14, 15), hColor: ia, lines: 5, delay: 400, gap: 0 });
  void r;
  const py = hy + hh + 5 * u, ph = H * bd(g, 0.2, 0.16);
  box(g.M, py, g.w - sh, ph, t.surface, 'Photo box', 500);
  an(pic(c, k, 0, g.M + sw, py + sw, g.w - sh - 2 * sw, ph - 2 * sw, { name: 'Photo' }), E('fade', 700, 700));
  if (k.off) {
    const D = bd(g, 18, 24) * u, sx = W - g.M - D * 0.9, sy = py - D * 0.45;
    const sf2 = mix(t.accent2, inkOn(t.accent2) === '#ffffff' ? '#000000' : '#ffffff', 0.18);
    const st = c.path(sx, sy, D, D, seal(D, 14, 0.8), sf2, 'Sticker', { stroke: { c: t.ink, w: sw }, rot: 12 });
    const tx = tt(c, k.off, { x: sx + D * 0.18, y: 0, w: D * 0.64, size: fu(c, bd(g, 2.6, 3.4)), face: { ...s.y.l, upper: true }, color: inkOn(sf2), name: 'Sticker text', align: 'center', lines: 3 })!;
    tx.y = Math.round((sy + D / 2 - tx.h / 2) * 100) / 100;
    an([st, tx], E('pop', 1300, 500), s.anim ? loop('wobble', 2400) : undefined);
  }
  const cy = py + ph + 5 * u;
  const cells: [string, string | undefined][] = [['When', k.date], ['Time', k.time], ['Where', k.place], ['Entry', k.price]].filter(([, v]) => v) as [string, string][];
  const cols = 2, cw = (g.w - sh - 2 * u) / cols, chh = Math.min(bd(g, 14, 20) * u, (H - g.M - 8 * u - cy) / Math.ceil(cells.length / cols) - 2.6 * u);
  cells.forEach(([l, v], i) => {
    const x = g.M + (i % cols) * (cw + 2 * u), y = cy + Math.floor(i / cols) * (chh + 2 * u);
    box(x, y, cw, chh, i % 3 === 0 ? t.surface : t.bg2, `${l} cell`, 900 + i * 100);
    const a = tt(c, l, { x: x + 2.4 * u, y: y + 2 * u, w: cw - 4.8 * u, size: fu(c, bd(g, 1.9, 2.4)), face: s.y.l, color: t.muted, name: `${l} label`, lines: 1 });
    an(a, E('fade', 1000 + i * 100, 400));
    an(tt(c, v, { x: x + 2.4 * u, y: (a ? a.y + a.h : y) + 0.6 * u, w: cw - 4.8 * u, size: fu(c, bd(g, 2.5, 3)), face: { ...s.y.b, weight: 700 }, color: t.ink, name: l, lines: 2, maxH: chh - 6 * u }), E('fade', 1100 + i * 100, 400));
  });
  an(tt(c, k.web, { x: g.M, y: H - g.M - 3 * u, w: g.w, size: fu(c, bd(g, 2.1, 2.5)), face: s.y.l, color: t.ink, name: 'Website', lines: 1 }), E('fade', 1600, 400));
  end(c, k, 7000);
}

/** Glass: gradient mesh field, floating orb, frosted card with headline, chips and details, sparkles. */
export function f6Glass(c: Ctx, k: Copy) {
  const s = sf(c, k), { t } = s, { W, H, u } = c, g = gp(c, 7);
  c.bg(t.bg);
  an(mesh(c, [t.accent, t.accent2, mix(t.accent, t.accent2, 0.5), t.bg2]), E('fade', 0, 1000));
  an(c.circle(W * 0.8, H * 0.14, W * 0.17, { t: 'linear', angle: 135, stops: [{ o: 0, c: t.accent2 }, { o: 1, c: t.accent }] }, 'Orb'), E('pop', 300, 800), s.anim ? loop('breathe', 3600) : undefined);
  const S = 6 * u;
  an([c.path(W * 0.12, H * 0.1, S, S, spark(S), '#ffffff', 'Sparkle 1'), c.path(W * 0.62, H * 0.28, S * 0.6, S * 0.6, spark(S * 0.6), '#ffffff', 'Sparkle 2')], E('pop', 600, 500), s.anim ? loop('pulse', 2000) : undefined);
  const glass = t.dark ? withAlpha(mix(t.bg, '#000000', 0.35), 0.66) : withAlpha('#ffffff', 0.62);
  const cx = g.M, cy = H * bd(g, 0.26, 0.4), cw = g.w, ch = H - cy - g.M;
  an(c.rect(cx, cy, cw, ch, glass, 'Glass card', { radius: 3 * u, stroke: { c: withAlpha('#ffffff', 0.6), w: Math.max(2, 0.2 * u) }, shadow: { c: withAlpha('#000000', 0.16), x: 0, y: 2 * u, blur: 6 * u } }), E('rise', 400, 800));
  const ink = t.dark ? '#ffffff' : t.ink;
  an(lockup(c, k.brand, cx + 5 * u, cy + 5 * u, ink, s, { size: fu(c, bd(g, 2.1, 2.6)) }), E('fade', 500, 400));
  const r = block(c, s, { kicker: k.kicker, head: k.head, sub: k.sub }, { x: cx + 5 * u, w: cw - 10 * u, y0: cy + 12 * u, y1: cy + ch * 0.62, hs: bd(g, 10, 11), hColor: ink, sColor: ink, kColor: ink, lines: 4, delay: 700 });
  let x = cx + 5 * u, yy = r.bottom + 3.6 * u;
  (k.items ?? []).forEach((v, i) => {
    const o = tt(c, v, { x: 0, y: 0, w: cw, size: fu(c, bd(g, 2.1, 2.6)), face: s.y.l, color: ink, name: `Chip ${i + 1} text`, lines: 1 })!;
    c.hug(o);
    if (x + o.w + 4 * u > cx + cw - 5 * u) { x = cx + 5 * u; yy += o.h + 3.4 * u; }
    const pill = c.rect(x, yy, o.w + 4 * u, o.h + 1.8 * u, withAlpha('#ffffff', t.dark ? 0.14 : 0.55), `Chip ${i + 1}`, { radius: (o.h + 1.8 * u) / 2, stroke: { c: withAlpha(ink, 0.35), w: 2 } });
    o.x = x + 2 * u; o.y = yy + 0.9 * u; c.front(o);
    an([pill, o], E('pop', 1200 + i * 100, 400));
    x += o.w + 6 * u;
  });
  const fy = g.dl ? yy + 10 * u : Math.max(yy + 9 * u, cy + ch - 20 * u);
  an(hair(c, cx + 5 * u, fy, cw - 10 * u, withAlpha(ink, 0.3), 'Card rule'), E('wipe', 1500, 500));
  facts(c, s, [['When', k.date], ['Where', k.place], ['Price', k.price]], cx + 5 * u, fy + 2.6 * u, cw - 10 * u, { cols: g.dl ? 1 : 3, size: fu(c, bd(g, 1.9, 2.4)), lab: ink, val: ink, delay: 1600 });
  end(c, k, 7000);
}

/** Duotone: grayscale photo tinted with the accent, giant headline over it, info strip at the bottom. */
export function f6Duo(c: Ctx, k: Copy) {
  const s = sf(c, k), { t } = s, { W, H, u } = c, g = gp(c, 6);
  c.bg(t.accent);
  const p = pic(c, k, 0, 0, 0, W, H, { name: 'Duotone photo' });
  if (p.type === 'image') (p as ImageObj).filters = { grayscale: true, contrast: 0.3, brightness: 0.05 };
  an(p, E('fade', 0, 900));
  an(c.rect(0, 0, W, H, t.accent, 'Duotone tint', { blend: 'multiply' }), E('fade', 0, 600));
  an(scrim(c, 0, H * 0.3, W, H * 0.7, mix(t.accent, '#000000', 0.65), 0.92, 'up', 'Bottom shade'), E('fade', 0, 600));
  an(tt(c, k.kicker, { x: g.M, y: g.M, w: g.w * 0.62, size: fu(c, bd(g, 2.2, 2.7)), face: s.y.l, color: '#ffffff', name: 'Kicker', lines: 1, extra: { bgBox: { c: withAlpha('#000000', 0.55), pad: 0.6 * u, radius: 0.3 * u } } }), E('fade', 200, 500));
  an(tt(c, k.brand, { x: W / 2, y: g.M, w: g.w / 2, size: fu(c, bd(g, 2.2, 2.7)), face: s.y.l, color: '#ffffff', name: 'Brand', align: 'right', lines: 1, extra: { bgBox: { c: withAlpha('#000000', 0.55), pad: 0.6 * u, radius: 0.3 * u } } }), E('fade', 300, 500));
  const stripH = bd(g, 16, 42) * u;
  const r = block(c, s, { head: k.head, sub: k.sub }, { x: g.M, w: g.w, y0: H * 0.36, y1: H - g.M - stripH - 3 * u, anchor: 'bottom', hs: bd(g, 15, 15), ss: fu(c, bd(g, 2.6, 3.2)), hColor: '#ffffff', sColor: '#ffffff', lines: 4, delay: 400, gap: 1 });
  void r;
  const sy = H - g.M - stripH;
  an(c.rect(g.M, sy, g.w, Math.max(2, 0.25 * u), '#ffffff', 'Strip rule'), E('wipe', 1200, 500));
  facts(c, s, [['When', [k.date, k.time].filter(Boolean).join(', ')], ['Where', k.place], ['Tickets', k.price ?? k.web]], g.M, sy + 2.4 * u, g.w, { cols: g.dl ? 1 : 3, size: fu(c, bd(g, 2, 2.6)), lab: '#ffffff', val: '#ffffff', delay: 1300 });
  end(c, k, 7000);
}

/** Echo type: the headline word repeated in outline rows with one solid row, details below. */
export function f6Echo(c: Ctx, k: Copy) {
  const s = sf(c, k), { t } = s, { W, H, u } = c, g = gp(c, 6);
  c.bg(t.bg);
  grain(c, t.dark ? '#ffffff' : t.ink, 900, 0.06);
  const word = lb(k, 'word', (k.head ?? '').split(' ')[0] ?? '');
  const probe = tt(c, word, { x: 0, y: 0, w: W * 4, size: 20, face: s.y.h, color: t.ink, name: 'Probe', lines: 1 })!;
  c.hug(probe);
  const big = Math.min(bd(g, 40, 30), (20 * g.w * 0.98) / probe.w, (H * bd(g, 0.52, 0.56) / 4) / (probe.h / 20 * 0.86));
  const lh = probe.h * big / 20 * 0.86;
  c.drop(probe);
  const rows = Math.max(3, Math.min(9, Math.floor((H * bd(g, 0.52, 0.56)) / lh)));
  let y = g.M + bd(g, 5, 7) * u;
  const solid = Math.floor(rows / 2);
  for (let i = 0; i < rows; i++) {
    const o = tt(c, word, { x: g.M, y, w: g.w, size: big, face: s.y.h, color: i === solid ? t.accent : t.ink, name: `Echo ${i + 1}`, lines: 1, extra: i === solid ? {} : { hollow: true, stroke: { c: withAlpha(t.ink, 0.55), w: Math.max(2, 0.18 * u) } } });
    if (!o) break;
    c.overlapOk.add(o.id);
    an(o, E(i === solid ? 'stomp' : 'fade', 100 + i * 140, 600));
    y = o.y + o.h * 0.86;
  }
  an(tt(c, k.kicker, { x: g.M, y: g.M, w: g.w, size: fu(c, bd(g, 2.1, 2.6)), face: s.y.l, color: t.ink, name: 'Kicker', lines: 1 }), E('fade', 0, 400));
  const r = block(c, s, { head: k.head2 ?? k.head, sub: k.sub }, { x: g.M, w: g.w, y0: y + 6 * u, y1: H * bd(g, 0.82, 0.8), hs: bd(g, 6.4, 7.4), ss: fu(c, bd(g, 2.4, 3)), lines: 3, delay: 900 });
  facts(c, s, [['When', k.date], ['Where', k.place], ['Entry', k.price]], g.M, r.bottom + 4 * u, g.w, { cols: g.dl ? 1 : 3, size: fu(c, bd(g, 1.9, 2.5)), lab: ak(s), delay: 1300 });
  btn(c, s, k.web, g.M, H - g.M - bd(g, 6, 8) * u, { size: fu(c, bd(g, 2.1, 2.6)), delay: 1700, bg: t.ink, color: inkOn(t.ink) });
  end(c, k, 7000);
}

/** Halftone: big dot gradient corner, condensed stacked headline, starburst offer, bold info bar. */
export function f6Halftone(c: Ctx, k: Copy) {
  const s = sf(c, k), { t } = s, { W, H, u } = c, g = gp(c, 6);
  c.bg(t.bg);
  const hw = W * 0.7, hh = H * 0.4;
  an(c.path(W - hw, 0, hw, hh, halftone(hw, hh, 12, Math.round(12 * hh / hw), (hw / 12) * 0.48), withAlpha(t.accent, 0.7), 'Halftone'), E('fade', 0, 900));
  an(pic(c, k, 0, g.M, g.M + bd(g, 6, 9) * u, g.w * bd(g, 0.66, 1), H * bd(g, 0.44, 0.34), { name: 'Photo', radius: 1 * u }), E('rise', 200, 800));
  an(tt(c, k.brand, { x: g.M, y: g.M, w: g.w * 0.6, size: fu(c, bd(g, 2.2, 2.7)), face: s.y.l, color: t.ink, name: 'Brand', lines: 1, extra: { bgBox: { c: t.bg, pad: 0.6 * u, radius: 0.3 * u } } }), E('fade', 100, 400));
  const top = g.M + bd(g, 6, 9) * u + H * bd(g, 0.44, 0.34) + 4 * u;
  const r = block(c, s, { kicker: k.kicker, head: k.head, sub: k.sub }, { x: g.M, w: g.w, y0: top, y1: H - g.M - bd(g, 14, 22) * u, anchor: 'middle', hs: bd(g, 16, 17), ss: fu(c, bd(g, 2.8, 3.4)), lines: 3, delay: 400, gap: 1.4 });
  void r;
  if (k.off) {
    const D = bd(g, 24, 30) * u, bx = W - g.M - D, by0 = g.M + bd(g, 6, 9) * u + H * bd(g, 0.44, 0.34) - D * 0.6;
    const b = c.path(bx, by0, D, D, seal(D, 20, 0.82), t.accent2, 'Burst');
    const tx = tt(c, k.off, { x: bx + D * 0.17, y: 0, w: D * 0.66, size: bd(g, 4, 4.6), face: s.y.h, color: inkOn(t.accent2), name: 'Burst text', align: 'center', lines: 3 })!;
    tx.y = Math.round((by0 + D / 2 - tx.h / 2) * 100) / 100;
    an([b, tx], E('pop', 1200, 500), s.anim ? loop('pulse', 1800) : undefined);
  }
  const bh = bd(g, 10, 16) * u;
  an(c.rect(0, H - bh, W, bh, t.ink, 'Info bar'), E('rise', 1400, 500));
  an(tt(c, [k.date, k.place, k.web].filter(Boolean).join('   ·   '), { x: g.M, y: H - bh / 2 - bd(g, 1.7, 3.6) * u, w: g.w, size: fu(c, bd(g, 2.3, 2.6)), face: { ...s.y.b, weight: 700 }, color: inkOn(t.ink), name: 'Info', align: 'center', lines: 2 }), E('fade', 1500, 400));
  end(c, k, 7000);
}
