/**
 * W6-L professional + modern animated posts (1:1 and 4:5): big-number stat with rising bars, event date block with
 * speaker frames, connected steps, testimonial with word-by-word quote, plan comparison, month calendar with popping
 * dates, horizontal milestones; mixed-type kinetic headline, RGB-split glitch, floating glossy bubbles, sticker bomb,
 * Swiss grid poster. Original compositions; motion moods from labels.mv (WP25 presets).
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Obj, TextObj } from '@art/schema';
import {
  sty6, geo, by, mo, EN, LP, fin6, tm, blk, ak6, rdx, grain, mesh, pic, spark, hair, vhair, btn, lockup, withAlpha, mix, NONE, grad, parts, tt, on,
  star, checkD, seal, burst, toward, contrast, circ, rr, arrowD, ringD6, scribbleD, n1,
} from './w6l-kit.ts';

const nums = (s: string) => parseFloat(s.replace(/[^0-9.]/g, '')) || 0;

/** Big number: giant figure with its label, a row of rising bars with values, caption and a sample-data note. */
export function p6Stat(c: Ctx, k: Copy) {
  const s = sty6(c, k, 'energetic'), { t } = s, { W, H, u } = c, g = geo(c, 7);
  c.bg(t.bg);
  mo(lockup(c, k.brand, g.M, g.M, t.ink, s, { size: 2.2 }) as Obj[], EN('fade', 0, 500));
  tm(c, k.kicker, { x: W / 2, y: g.M + 0.6 * u, w: W / 2 - g.M, size: 2.2, face: s.y.l, color: ak6(s), name: 'Kicker', align: 'right', lines: 1 }, s.m.t(100));
  const st = k.stats ?? [];
  const big = st[0];
  const top = g.M + 9 * u;
  const n = tm(c, big?.v, { x: g.M, y: top, w: g.w, size: by(g, 24, 26, 28), face: s.y.h, color: ak6(s, t.bg, 3), name: 'Big number', lines: 1 }, s.m.h(300), s.m.em);
  const lab = tm(c, k.head, { x: g.M, y: (n ? n.y + n.h : top) + 1 * u, w: g.w * 0.86, size: by(g, 4.4, 5, 5.4), face: s.y.h, color: t.ink, name: 'Headline', lines: 3 }, s.m.t(700));
  const by0 = (lab ? lab.y + lab.h : top) + 5 * u, by1 = H - g.M - 9 * u;
  const bars = st.slice(1, 7);
  const max = Math.max(1, ...bars.map((b) => nums(b.v)));
  const bw = g.w / Math.max(1, bars.length), gap = bw * 0.28;
  bars.forEach((b, i) => {
    const h = Math.max(4 * u, (by1 - by0 - 7 * u) * (nums(b.v) / max)), x = g.M + i * bw;
    const hi = i === bars.length - 1;
    mo(c.rect(x, by1 - h, bw - gap, h, hi ? t.accent : mix(t.accent, t.bg, 0.6), `Bar ${i + 1}`, { radius: 0.6 * u }), EN('mask-up', 900 + i * 120, 600));
    tm(c, b.v, { x, y: by1 - h - 3.6 * u, w: bw - gap, size: 2.2, face: s.y.l, color: t.ink, name: `Bar ${i + 1} value`, align: 'center', lines: 1 }, EN('fade', 1100 + i * 120, 400));
    tm(c, b.l, { x, y: by1 + 1.4 * u, w: bw - gap, size: 2, face: s.y.b, color: t.muted, name: `Bar ${i + 1} label`, align: 'center', lines: 1 }, EN('fade', 1000 + i * 120, 400));
  });
  mo(hair(c, g.M, by1, g.w, t.line, 'Baseline'), EN('mask-up', 800, 500));
  tm(c, k.note ?? 'Sample data', { x: g.M, y: H - g.M - 2.4 * u, w: g.w, size: 1.9, face: s.y.l, color: t.muted, name: 'Source note', lines: 1 }, s.m.t(1600));
  fin6(c, 8000);
}

/** Event date block: accent block with month / big day / weekday, title block, speaker frames, time + place, CTA. */
export function p6Event(c: Ctx, k: Copy) {
  const s = sty6(c, k, 'cinematic'), { t } = s, { W, H, u } = c, g = geo(c, 7);
  c.bg(t.bg);
  mo(grain(c, t.ink, 500, 0.04), EN('fade', 0, 400));
  const [mon, day, wd] = parts(k.date, 3);
  const bw = 22 * u, bh = by(g, 30, 32, 34) * u;
  mo(c.rect(g.M, g.M, bw, bh, t.accent, 'Date block', { radius: 1.2 * u }), s.m.o(0));
  const ink = on(t.accent, t.onAccent);
  tm(c, mon, { x: g.M, y: g.M + 3 * u, w: bw, size: 2.6, face: s.y.l, color: ink, name: 'Month', align: 'center', lines: 1 }, s.m.t(300));
  tm(c, day, { x: g.M, y: g.M + 7 * u, w: bw, size: 15, face: s.y.h, color: ink, name: 'Day', align: 'center', lines: 1 }, s.m.h(400));
  tm(c, wd, { x: g.M, y: g.M + bh - 6 * u, w: bw, size: 2.4, face: s.y.l, color: ink, name: 'Weekday', align: 'center', lines: 1 }, s.m.t(500));
  const x0 = g.M + bw + 5 * u, w0 = W - x0 - g.M;
  blk(c, s, { kicker: k.kicker, head: k.head, sub: k.sub }, { x: x0, w: w0, y0: g.M, y1: g.M + bh, anchor: 'middle', hs: by(g, 5.4, 6, 6.4), lines: 3, delay: 500 });
  const sp = (k.items ?? []).slice(0, 3);
  const sy = g.M + bh + by(g, 6, 9, 10) * u, D = by(g, 15, 17, 18) * u, cw = g.w / Math.max(1, sp.length);
  sp.forEach((it, i) => {
    const [nm, rl] = parts(it);
    const cx = g.M + i * cw + cw / 2;
    mo(pic(c, k, i, cx - D / 2, sy, D, D, { frame: 'circle', name: `Speaker ${i + 1} photo` }), EN('scale-down', 900 + i * 160, 600));
    mo(c.path(cx - D / 2 - 0.8 * u, sy - 0.8 * u, D + 1.6 * u, D + 1.6 * u, ringD6(D + 1.6 * u, Math.max(2, 0.22 * u)), t.accent, `Speaker ${i + 1} ring`), EN('fade', 1000 + i * 160, 500));
    tm(c, nm, { x: cx - cw / 2 + 1 * u, y: sy + D + 2 * u, w: cw - 2 * u, size: 2.6, face: s.y.h, color: t.ink, name: `Speaker ${i + 1}`, align: 'center', lines: 1 }, s.m.t(1100 + i * 160));
    tm(c, rl, { x: cx - cw / 2 + 1 * u, y: sy + D + 5.6 * u, w: cw - 2 * u, size: 2, face: s.y.b, color: t.muted, name: `Speaker ${i + 1} role`, align: 'center', lines: 1 }, s.m.t(1200 + i * 160));
  });
  const fy = H - g.M - 6 * u;
  mo(hair(c, g.M, fy - 3 * u, g.w, t.line, 'Footer rule'), EN('mask-up', 1300, 500));
  mo(c.icon('lucide:clock', g.M, fy + 0.4 * u, 3.2 * u, ak6(s, t.bg, 3), 'Time icon'), EN('fade', 1400, 400));
  tm(c, [k.time, k.place].filter(Boolean).join('  ·  '), { x: g.M + 4.6 * u, y: fy + 0.6 * u, w: g.w * 0.55, size: 2.3, face: s.y.b, color: t.ink, name: 'Time and place', lines: 1 }, s.m.t(1450));
  btn(c, s, k.cta, W - g.M, fy - 0.6 * u, { anchor: 'right', delay: 1600 });
  fin6(c, 8500);
}

/** Connected steps: numbered discs joined by a vertical line that draws down, title + text per step, CTA. */
export function p6Steps(c: Ctx, k: Copy) {
  const s = sty6(c, k, 'swing'), { t } = s, { W, H, u } = c, g = geo(c, 7);
  c.bg(t.bg);
  mo(c.rect(0, 0, W, by(g, 32, 36, 36) * u, t.bg2, 'Header band'), EN('fade', 0, 400));
  const r = blk(c, s, { kicker: k.kicker, head: k.head }, { x: g.M, w: g.w, y0: g.M - 1 * u, y1: by(g, 32, 36, 36) * u - 4 * u, anchor: "middle", hs: by(g, 6.6, 7.4, 8), lines: 2, delay: 100, bg: t.bg2 });
  void r;
  const items = (k.items ?? []).slice(0, 4);
  const y0 = by(g, 32, 36, 36) * u + 6 * u, y1 = H - g.M - (k.cta ? 11 : 2) * u;
  const step = (y1 - y0) / Math.max(1, items.length), D = Math.min(9 * u, step * 0.55);
  mo(c.rect(g.M + D / 2 - 0.2 * u, y0 + D / 2, 0.4 * u, step * (items.length - 1), t.line, 'Connector'), EN('mask-down', 600, 1100));
  items.forEach((it, i) => {
    const [a, b] = parts(it);
    const y = y0 + i * step;
    mo(c.circle(g.M + D / 2, y + D / 2, D / 2, t.accent, `Step ${i + 1} disc`), s.m.o(700 + i * 250), i === items.length - 1 ? s.m.em : undefined);
    tm(c, String(i + 1), { x: g.M, y: y + D * 0.2, w: D, size: D / u * 0.5, face: s.y.h, color: on(t.accent, t.onAccent), name: `Step ${i + 1} number`, align: 'center', lines: 1 }, s.m.o(750 + i * 250));
    const ta = tm(c, a, { x: g.M + D + 4 * u, y: y + 0.2 * u, w: g.w - D - 4 * u, size: 3.2, face: s.y.h, color: t.ink, name: `Step ${i + 1} title`, lines: 1 }, s.m.t(800 + i * 250));
    tm(c, b, { x: g.M + D + 4 * u, y: (ta ? ta.y + ta.h : y) + 0.6 * u, w: g.w - D - 4 * u, size: 2.3, face: s.y.b, color: t.muted, name: `Step ${i + 1} text`, lines: 2, maxH: step - 6 * u }, s.m.t(850 + i * 250));
  });
  btn(c, s, k.cta, g.M, H - g.M - 7 * u, { delay: 1900, bg: t.ink, color: t.bg });
  tm(c, k.web, { x: W / 2, y: H - g.M - 5.4 * u, w: W / 2 - g.M, size: 2.1, face: s.y.l, color: t.muted, name: 'Website', align: 'right', lines: 1 }, s.m.t(2000));
  fin6(c, 8500);
}

/** Testimonial: oversized quote mark, word-by-word quote, star row, avatar frame + name, brand. */
export function p6Quote(c: Ctx, k: Copy) {
  const s = sty6(c, k, 'wordplay'), { t } = s, { W, H, u } = c, g = geo(c, 8);
  c.bg(t.bg);
  mo(c.circle(W - g.M, g.M + 4 * u, W * 0.32, withAlpha(t.accent2, 0.35), 'Soft circle'), EN('blur-in', 0, 900), LP('breathe', 4000));
  const Q = 13 * u;
  const qd = (x: number) => circ(x + Q * 0.22, Q * 0.62, Q * 0.22) + `M${n1(x)} ${n1(Q * 0.6)}C${n1(x)} ${n1(Q * 0.2)} ${n1(x + Q * 0.18)} ${n1(Q * 0.04)} ${n1(x + Q * 0.42)} 0L${n1(x + Q * 0.44)} ${n1(Q * 0.1)}C${n1(x + Q * 0.28)} ${n1(Q * 0.18)} ${n1(x + Q * 0.2)} ${n1(Q * 0.32)} ${n1(x + Q * 0.22)} ${n1(Q * 0.42)}Z`;
  mo(c.path(g.M, g.M, Q, Q * 0.86, qd(0) + qd(Q * 0.52), ak6(s, t.bg, 3), 'Quote mark'), EN('scale-down', 0, 700));
  const sy = g.M + 17 * u;
  const S = 4.2 * u;
  for (let i = 0; i < 5; i++) mo(c.path(g.M + i * (S + 1 * u), sy, S, S, star(S, S, 5, 0.45), t.accent, `Star ${i + 1}`), EN('pop', 300 + i * 90, 450));
  const ay = H - g.M - 12 * u, D = 11 * u;
  const q = tm(c, k.quote, { x: g.M, y: sy + S + 4 * u, w: g.w, size: by(g, 6.4, 7.4, 8), face: s.y.i, color: t.ink, name: 'Quote', lines: 7, maxH: ay - sy - S - 10 * u }, s.m.h(700));
  if (q) q.y = Math.round((sy + S + 3 * u + (ay - 4 * u - sy - S - 3 * u - q.h) / 2) * 100) / 100;
  mo(pic(c, k, 0, g.M, ay, D, D, { frame: 'circle', name: 'Avatar' }), EN('scale-down', 1300, 500));
  const [nm, rl] = parts(k.author);
  tm(c, nm, { x: g.M + D + 3 * u, y: ay + 1.6 * u, w: g.w * 0.5, size: 3, face: s.y.h, color: t.ink, name: 'Author', lines: 1 }, s.m.t(1400));
  tm(c, rl, { x: g.M + D + 3 * u, y: ay + 6 * u, w: g.w * 0.5, size: 2.2, face: s.y.b, color: t.muted, name: 'Author role', lines: 1 }, s.m.t(1500));
  mo(lockup(c, k.brand, W - g.M, ay + D / 2 - 2 * u, t.ink, s, { size: 2.3, align: 'right' }) as Obj[], EN('fade', 1600, 500));
  fin6(c, 9000);
}

/** Plan comparison: two cards, the right one highlighted with a chip, prices, check / dash rows that pop in. */
export function p6Compare(c: Ctx, k: Copy) {
  const s = sty6(c, k, 'flip'), { t } = s, { W, H, u } = c, g = geo(c, 6);
  c.bg(t.bg);
  const r = blk(c, s, { kicker: k.kicker, head: k.head }, { x: g.M, w: g.w, y0: g.M, y1: H * by(g, 0.26, 0.24, 0.24), align: 'center', anchor: 'middle', hs: by(g, 5.4, 6, 6.6), lines: 2, delay: 0 });
  const [n1t, n2t] = parts(k.head2), [p1, p2] = parts(k.price);
  const cy = r.bottom + 4 * u, ch = H - g.M - cy - (k.note ? 5 : 0) * u, gap = 3 * u, cw = (g.w - gap) / 2;
  const col = (i: number, title: string, price: string, rows: string[], hi: boolean) => {
    const x = g.M + i * (cw + gap);
    const bg = hi ? t.ink : t.surface, ink = rdx(bg, hi ? t.bg : t.ink), mu = rdx(bg, hi ? mix(t.bg, t.ink, 0.25) : t.muted);
    mo(c.rect(x, cy, cw, ch, bg, `Card ${i + 1}`, { radius: 2 * u, ...(hi ? { shadow: { c: withAlpha('#000000', 0.22), x: 0, y: 1.4 * u, blur: 4 * u } } : { stroke: { c: t.line, w: 2 } }) }), s.m.o(400 + i * 250));
    if (hi && k.off) {
      const ct = tt(c, k.off, { x: 0, y: 0, w: cw, size: 2, face: s.y.l, color: on(t.accent, t.onAccent), name: 'Popular chip text', lines: 1 });
      if (ct) { c.hug(ct); const pw = ct.w + 3 * u, ph = ct.h + 1.4 * u; const px = x + cw - pw - 2.4 * u, py = cy - ph / 2; ct.x = px + 1.5 * u; ct.y = py + 0.7 * u; mo([c.rect(px, py, pw, ph, t.accent, 'Popular chip', { radius: ph / 2 }), ct], EN('pop', 1200, 450)); c.front(ct); }
    }
    tm(c, title, { x: x + 3 * u, y: cy + 3 * u, w: cw * 0.55, size: 2.6, face: s.y.l, color: mu, name: `Card ${i + 1} title`, lines: 1 }, s.m.t(600 + i * 250));
    tm(c, price, { x: x + 3 * u, y: cy + 7.4 * u, w: cw - 6 * u, size: by(g, 6.4, 7, 7.4), face: s.y.h, color: ink, name: `Card ${i + 1} price`, lines: 1 }, s.m.h(700 + i * 250));
    let y = cy + by(g, 18, 19, 20) * u;
    rows.slice(0, 5).forEach((rw, j) => {
      const no = rw.startsWith('-');
      const txt = no ? rw.slice(1).trim() : rw;
      const S = 2.8 * u;
      mo(c.path(x + 3 * u, y + 0.2 * u, S, S, no ? rr(0, S * 0.42, S, S * 0.16, S * 0.08) : checkD(S, S), no ? mu : toward(t.accent, bg, 3), `Card ${i + 1} mark ${j + 1}`), EN('pop', 1000 + i * 250 + j * 120, 400));
      const o = tm(c, txt, { x: x + 3 * u + S + 1.6 * u, y, w: cw - 7.6 * u - S, size: 2.3, face: s.y.b, color: no ? mu : ink, name: `Card ${i + 1} row ${j + 1}`, lines: 2 }, EN('fade', 1050 + i * 250 + j * 120, 400));
      y = (o ? o.y + o.h : y) + 1.8 * u;
    });
  };
  col(0, n1t ?? "", p1 ?? "", k.items ?? [], false);
  col(1, n2t ?? "", p2 ?? "", k.skills ?? [], true);
  tm(c, k.note, { x: g.M, y: H - g.M - 2.6 * u, w: g.w, size: 2, face: s.y.l, color: t.muted, name: 'Note', align: 'center', lines: 1 }, s.m.t(1800));
  fin6(c, 8500);
}

/** Month calendar: header, weekday row, day grid; highlighted dates pop in with a ring, legend line. */
export function p6Calendar(c: Ctx, k: Copy) {
  const s = sty6(c, k, 'party'), { t } = s, { W, H, u } = c, g = geo(c, 6);
  c.bg(t.bg);
  const [mon, off0, days0] = parts(k.date, 3);
  const off = Number(off0) || 0, days = Number(days0) || 31;
  const hi = new Set((k.labels?.days ?? '').split(',').map((x) => Number(x.trim())).filter(Boolean));
  const r = blk(c, s, { kicker: k.kicker, head: k.head }, { x: g.M, w: g.w * 0.7, y0: g.M, y1: H * by(g, 0.25, 0.24, 0.24), anchor: 'bottom', hs: by(g, 5.6, 6.4, 7), lines: 2, delay: 0 });
  tm(c, mon, { x: W / 2, y: r.top, w: W / 2 - g.M, size: 2.4, face: s.y.l, color: t.muted, name: 'Month', align: 'right', lines: 1 }, s.m.t(200));
  const gy = r.bottom + 4 * u, cw = g.w / 7;
  const rows = Math.ceil((off + days) / 7);
  const ch = Math.min(cw * 0.86, (H - g.M - 10 * u - gy - 4 * u) / rows);
  mo(c.rect(g.M - 1.5 * u, gy - 1.5 * u, g.w + 3 * u, ch * rows + 7.5 * u, t.surface, 'Calendar card', { radius: 2 * u }), EN('fade', 200, 500));
  'MTWTFSS'.split('').forEach((d, i) => tm(c, d, { x: g.M + i * cw, y: gy, w: cw, size: 2, face: s.y.l, color: t.muted, name: `Weekday ${i + 1}`, align: 'center', lines: 1 }, EN('fade', 300 + i * 30, 300)));
  const y0 = gy + 4.6 * u;
  for (let d = 1; d <= days; d++) {
    const p = off + d - 1, cx = g.M + (p % 7) * cw, cy = y0 + Math.floor(p / 7) * ch;
    const on1 = hi.has(d);
    if (on1) mo(c.circle(cx + cw / 2, cy + ch / 2, Math.min(cw, ch) * 0.42, t.accent, `Date ${d} mark`), s.m.o(900 + [...hi].indexOf(d) * 140), LP('pulse', 1800));
    tm(c, String(d), { x: cx, y: cy + ch / 2 - 1.5 * u, w: cw, size: 2.3, face: on1 ? s.y.h : s.y.b, color: on1 ? on(t.accent, t.onAccent) : rdx(t.surface, t.ink), name: `Date ${d}`, align: 'center', lines: 1 }, on1 ? EN('pop', 950 + [...hi].indexOf(d) * 140, 400) : EN('fade', 400 + d * 12, 300));
  }
  const ly = H - g.M - 4.4 * u;
  mo(c.circle(g.M + 1.2 * u, ly + 1.6 * u, 1.2 * u, t.accent, 'Legend dot'), EN('pop', 1600, 300));
  tm(c, k.sub, { x: g.M + 3.6 * u, y: ly, w: g.w * 0.62, size: 2.4, face: s.y.b, color: t.ink, name: 'Legend', lines: 1 }, s.m.t(1600));
  tm(c, k.web, { x: W / 2, y: ly + 0.2 * u, w: W / 2 - g.M, size: 2.1, face: s.y.l, color: t.muted, name: 'Website', align: 'right', lines: 1 }, s.m.t(1700));
  fin6(c, 8000);
}

/** Horizontal milestones: line that draws across, dots pop in order, year labels and short notes alternate. */
export function p6Milestone(c: Ctx, k: Copy) {
  const s = sty6(c, k, 'cinematic'), { t } = s, { W, H, u } = c, g = geo(c, 7);
  c.bg(t.bg);
  mo(grain(c, t.ink, 500, 0.04), EN('fade', 0, 300));
  blk(c, s, { kicker: k.kicker, head: k.head }, { x: g.M, w: g.w, y0: g.M, y1: H * by(g, 0.32, 0.34, 0.34), hs: by(g, 7, 8.4, 9), lines: 3, delay: 0 });
  const items = (k.items ?? []).slice(0, 5);
  const ly = H * by(g, 0.6, 0.58, 0.58);
  mo(c.rect(g.M, ly - 0.2 * u, g.w, 0.4 * u, t.ink, 'Timeline'), EN('wipe', 500, 1200));
  const step = g.w / Math.max(1, items.length);
  items.forEach((it, i) => {
    const [yr, tx] = parts(it);
    const cx = g.M + step * i + step / 2, up = i % 2 === 0;
    const last = i === items.length - 1;
    mo(c.circle(cx, ly, (last ? 2.4 : 1.6) * u, last ? t.accent : t.ink, `Dot ${i + 1}`), EN('pop', 700 + i * 220, 400), last ? LP('pulse', 1600) : undefined);
    const yy = up ? ly - 13 * u : ly + 4 * u;
    const yo = tm(c, yr, { x: cx - step / 2 + 0.5 * u, y: yy, w: step - 1 * u, size: 4.2, face: s.y.h, color: last ? ak6(s) : t.ink, name: `Year ${i + 1}`, align: 'center', lines: 1 }, s.m.t(750 + i * 220));
    const no = tm(c, tx, { x: cx - step / 2 + 0.5 * u, y: yy + 5.6 * u, w: step - 1 * u, size: 2.3, face: s.y.b, color: t.muted, name: `Milestone ${i + 1}`, align: 'center', lines: 3 }, s.m.t(800 + i * 220));
    if (up && no && yo) { no.y = Math.round((ly - 4 * u - no.h) * 100) / 100; yo.y = Math.round((no.y - yo.h - 0.6 * u) * 100) / 100; }
  });
  tm(c, k.sub, { x: g.M, y: H - g.M - 6 * u, w: g.w * 0.7, size: 2.4, face: s.y.b, color: t.muted, name: 'Subheading', lines: 2 }, s.m.t(1900));
  mo(lockup(c, k.brand, W - g.M, H - g.M - 4.5 * u, t.ink, s, { size: 2.2, align: 'right' }) as Obj[], EN('fade', 2000, 400));
  fin6(c, 9000);
}

/** Mixed-type kinetic headline: one line per |, italic serif swap on *word* lines, marker bar, spinning sticker. */
export function p6Kinetic(c: Ctx, k: Copy) {
  const s = sty6(c, k, 'wordplay'), { t } = s, { W, H, u } = c, g = geo(c, 6);
  c.bg(t.bg);
  tm(c, k.kicker, { x: g.M, y: g.M, w: g.w * 0.6, size: 2.3, face: s.y.l, color: t.ink, name: 'Kicker', lines: 1 }, EN('fade', 0, 400));
  tm(c, k.date, { x: W / 2, y: g.M, w: W / 2 - g.M, size: 2.3, face: s.y.l, color: t.ink, name: 'Date', align: 'right', lines: 1 }, EN('fade', 100, 400));
  const lines = (k.head ?? '').split('|').map((x) => x.trim()).filter(Boolean).slice(0, 5);
  const Ds = 17 * u, sy0 = H - g.M - 10 * u - Ds;
  const top = g.M + 8 * u, bot = k.off ? sy0 - 1 * u : H - g.M - 16 * u, lh = (bot - top) / Math.max(3, lines.length);
  let y = top;
  lines.forEach((ln, i) => {
    const ital = ln.startsWith('*');
    const txt = ln.replace(/\*/g, '');
    const o = tt(c, txt, { x: g.M, y, w: g.w, size: Math.min(lh / u / 1.05, 18), face: ital ? s.y.i : s.y.h, color: ital ? ak6(s, t.bg, 3) : t.ink, name: `Line ${i + 1}`, lines: 1 });
    if (!o) return;
    if (ital && k.labels?.bar === '1') {
      c.hug(o);
      const bc = toward(mix(t.accent, t.bg, 0.6), t.ink, 4.8);
      o.fill = { t: 'solid', c: t.ink };
      const bar = c.rect(o.x - 1 * u, o.y + o.h * 0.55, o.w + 2 * u, o.h * 0.38, bc, `Marker ${i + 1}`);
      mo(bar, EN('wipe', 300 + i * 300, 600));
      c.front(o);
    }
    mo(o, i === 0 ? s.m.h(200) : EN(ital ? 'mask-up' : 'words-rise', 200 + i * 320, ital ? 700 : 900));
    y = o.y + o.h + 0.6 * u;
  });
  if (k.off) {
    const D = Ds, x = W - g.M - D, yy = sy0;
    mo(c.path(x, yy, D, D, seal(D, 22, 0.88), t.accent, 'Sticker'), EN('spin-in', 1400, 800), LP('spin', 9000));
    tm(c, k.off, { x: x + D * 0.12, y: yy + D * 0.36, w: D * 0.76, size: 2.4, face: s.y.l, color: on(t.accent, t.onAccent), name: 'Sticker text', align: 'center', lines: 2 }, EN('pop', 1600, 400));
  }
  mo(hair(c, g.M, H - g.M - 9 * u, g.w, t.ink, 'Rule', 0.25), EN('wipe', 1500, 600));
  tm(c, k.sub, { x: g.M, y: H - g.M - 6.6 * u, w: g.w * 0.62, size: 2.4, face: s.y.b, color: t.muted, name: 'Subheading', lines: 2 }, s.m.t(1700));
  tm(c, k.web, { x: W / 2, y: H - g.M - 2.6 * u, w: W / 2 - g.M, size: 2.1, face: s.y.l, color: t.ink, name: 'Website', align: 'right', lines: 1 }, s.m.t(1800));
  fin6(c, 7500);
}

/** RGB-split glitch: scanlines, corner brackets, headline with two offset colour echoes, terminal chips, CTA. */
export function p6Glitch(c: Ctx, k: Copy) {
  const s = sty6(c, k, 'glitch'), { t } = s, { W, H, u } = c, g = geo(c, 7);
  c.bg(t.bg);
  let d = '';
  for (let y = 0; y < H; y += 0.9 * u) d += rr(0, y, W, 0.18 * u, 0);
  mo(c.path(0, 0, W, H, d, withAlpha('#ffffff', 0.04), 'Scanlines'), EN('fade', 0, 300));
  mo(c.ellipse(-W * 0.2, H * 0.4, W * 1.4, H * 0.9, { t: 'radial', cx: 0.5, cy: 0.5, r: 0.5, stops: [{ o: 0, c: withAlpha(t.accent2, 0.3) }, { o: 1, c: withAlpha(t.accent2, 0) }] }, 'Glow'), EN('fade', 0, 800), LP('breathe', 3000));
  const a = 6 * u, tk = 0.5 * u;
  const br = (x: number, y: number, fx: number, fy: number, i: number) => mo(c.path(x, y, a, a, `M0 0H${n1(a)}V${n1(tk)}H${n1(tk)}V${n1(a)}H0Z`, t.accent, `Bracket ${i}`, { ...(fx || fy ? { flipX: !!fx, flipY: !!fy } : {}) }), EN('zoom-out', 100 + i * 80, 500));
  br(g.M, g.M, 0, 0, 1); br(W - g.M - a, g.M, 1, 0, 2); br(g.M, H - g.M - a, 0, 1, 3); br(W - g.M - a, H - g.M - a, 1, 1, 4);
  tm(c, k.kicker, { x: g.M + 3 * u, y: g.M + 8 * u, w: g.w - 6 * u, size: 2.4, face: s.y.l, color: t.accent, name: 'Kicker', lines: 1 }, EN('glitch', 300, 700));
  const hy = g.M + 13 * u, hw = g.w - 6 * u, hs = by(g, 9, 10, 11);
  const base = { x: g.M + 3 * u, y: hy, w: hw, size: hs, face: s.y.h, lines: 3, maxH: H * 0.42 } as const;
  const e1 = tt(c, k.head, { ...base, color: '#ff3fb4', name: 'Headline echo pink' });
  const e2 = tt(c, k.head, { ...base, color: '#2ef2ff', name: 'Headline echo aqua' });
  const h = tt(c, k.head, { ...base, color: t.ink, name: 'Headline' });
  if (e1 && e2 && h) {
    e1.x -= 0.7 * u; e2.x += 0.7 * u; e1.size = h.size; e2.size = h.size; e1.h = h.h; e2.h = h.h;
    for (const o of [e1, e2, h]) c.overlapOk.add(o.id);
    mo(e1, EN('glitch', 500, 700), LP('glitch', 1700));
    mo(e2, EN('glitch', 550, 700), LP('glitch', 2100));
    mo(h, EN('glitch', 600, 700));
  }
  const yb = (h ? h.y + h.h : hy) + 4 * u;
  tm(c, k.sub, { x: g.M + 3 * u, y: yb, w: hw, size: 2.7, face: s.y.b, color: t.muted, name: 'Subheading', lines: 3 }, s.m.t(900));
  let x = g.M + 3 * u;
  const cy = H - g.M - 15 * u;
  (k.items ?? []).slice(0, 3).forEach((it, i) => {
    const o = tt(c, `> ${it}`, { x: 0, y: cy + 1 * u, w: g.w, size: 2.2, face: s.y.l, color: t.accent, name: `Chip ${i + 1} text`, lines: 1 });
    if (!o) return;
    c.hug(o);
    if (x + o.w + 3 * u > W - g.M - 3 * u) { c.drop(o); return; }
    const b = c.rect(x, cy, o.w + 3 * u, o.h + 2 * u, NONE, `Chip ${i + 1}`, { stroke: { c: t.accent, w: Math.max(2, 0.18 * u) } });
    o.x = x + 1.5 * u; c.front(o);
    mo([b, o], EN('skid', 1100 + i * 140, 600));
    x += o.w + 5 * u;
  });
  btn(c, s, k.cta, g.M + 3 * u, H - g.M - 8 * u, { delay: 1500, radius: 0 });
  fin6(c, 7000);
}

/** Glossy bubbles: soft gradient, floating spheres of different sizes, rounded headline on a clear centre, CTA. */
export function p6Bubbles(c: Ctx, k: Copy) {
  const s = sty6(c, k, 'dreamy'), { t } = s, { W, H, u } = c, g = geo(c, 8);
  c.bg(grad(t.bg, t.bg2, 160));
  const sph = (x: number, y: number, D: number, col: string, i: number) => {
    const o = c.ellipse(x, y, D, D, { t: 'radial', cx: 0.35, cy: 0.3, r: 0.75, stops: [{ o: 0, c: mix(col, '#ffffff', 0.75) }, { o: 0.45, c: col }, { o: 1, c: mix(col, '#000000', 0.25) }] }, `Bubble ${i}`, { shadow: { c: withAlpha(mix(col, '#000000', 0.4), 0.3), x: 0, y: D * 0.06, blur: D * 0.12 } });
    mo(o, EN('float-in', 100 + i * 140, 1000), LP('float', 2600 + i * 400));
  };
  const spots: [number, number, number, string][] = [[-0.06, 0.06, 0.3, t.accent], [0.74, -0.04, 0.24, t.accent2], [0.8, 0.7, 0.3, t.accent], [-0.04, 0.78, 0.18, t.accent2], [0.62, 0.32, 0.08, t.accent], [0.18, 0.36, 0.06, t.accent2]];
  spots.forEach(([x, y, d, col], i) => sph(x * W, y * H, d * W, col, i + 1));
  const bgc = mix(t.bg, t.bg2, 0.5);
  const r = blk(c, s, { kicker: k.kicker, head: k.head, sub: k.sub }, { x: g.M + 6 * u, w: g.w - 12 * u, y0: H * 0.28, y1: H * 0.7, align: 'center', anchor: 'middle', hs: by(g, 7.4, 8.4, 9), lines: 3, delay: 600, emph: true, bg: bgc, hColor: rdx(bgc, t.ink, 4.5), sColor: rdx(bgc, t.muted, 4.5) });
  btn(c, s, k.cta, W / 2, r.bottom + 4 * u, { anchor: 'center', delay: 1600, bg: t.ink, color: t.bg });
  tm(c, k.web, { x: g.M, y: H - g.M - 2.6 * u, w: g.w, size: 2.1, face: s.y.l, color: rdx(bgc, t.ink), name: 'Website', align: 'center', lines: 1 }, s.m.t(1800));
  fin6(c, 7500);
}

/** Sticker bomb: chunky headline, tilted pill stickers, burst with the offer, arrow doodle, scribble circle. */
export function p6Sticker(c: Ctx, k: Copy) {
  const s = sty6(c, k, 'party'), { t } = s, { W, H, u } = c, g = geo(c, 7);
  c.bg(t.bg);
  mo(c.path(0, 0, W, H, (() => { let d = ''; for (let i = 0; i < 70; i++) d += circ(c.r() * W, c.r() * H, (0.3 + c.r() * 0.5) * u); return d; })(), withAlpha(t.accent2, 0.35), 'Confetti dots'), EN('fade', 0, 500));
  const r = blk(c, s, { kicker: k.kicker, head: k.head }, { x: g.M, w: g.w * 0.86, y0: g.M + 3 * u, y1: H * 0.5, hs: by(g, 13, 14, 15), lines: 3, delay: 100, emph: true });
  const items = (k.items ?? []).slice(0, 3);
  const rots = [-8, 6, -4];
  let y = r.bottom + 4 * u;
  items.forEach((it, i) => {
    const bg = [t.accent, t.ink, t.accent2][i]!;
    const o = tt(c, it, { x: 0, y: 0, w: g.w * 0.7, size: 3.8, face: s.y.l, color: on(bg, i === 1 ? t.bg : t.onAccent), name: `Sticker ${i + 1} text`, lines: 1 });
    if (!o) return;
    c.hug(o);
    const pw = o.w + 5 * u, ph = o.h + 2.6 * u, x = g.M + (i % 2) * 8 * u;
    const p = c.rect(x, y, pw, ph, bg, `Sticker ${i + 1}`, { radius: ph / 2, rot: rots[i]!, stroke: { c: '#ffffff', w: 0.6 * u } });
    o.x = x + 2.5 * u; o.y = y + 1.3 * u; o.rot = rots[i]!;
    c.front(o); c.overlapOk.add(o.id);
    mo([p, o], EN('drop-bounce', 900 + i * 200, 900));
    y += ph + 2.6 * u;
  });
  if (k.off) {
    const D = by(g, 26, 28, 30) * u, x = W - g.M - D, yy = H - g.M - D;
    mo(c.path(x, yy, D, D, burst(D, 16, 0.82), t.accent, 'Offer burst', { stroke: { c: t.ink, w: 0.5 * u } }), EN('spin-in', 1300, 800), LP('tada', 2200));
    const [o1, o2] = parts(k.off);
    tm(c, o1, { x: x + D * 0.15, y: yy + D * 0.28, w: D * 0.7, size: 7, face: s.y.h, color: on(t.accent, t.onAccent), name: 'Offer', align: 'center', lines: 1 }, EN('pop', 1500, 500));
    tm(c, o2, { x: x + D * 0.15, y: yy + D * 0.58, w: D * 0.7, size: 2.2, face: s.y.l, color: on(t.accent, t.onAccent), name: 'Offer label', align: 'center', lines: 1 }, EN('pop', 1550, 500));
    const A = 12 * u;
    mo(c.path(x - A - 2 * u, yy + D * 0.2, A, A * 0.5, arrowD(A, A * 0.5), t.ink, 'Arrow', { rot: 20 }), EN('skid', 1700, 600));
  }
  tm(c, k.web ?? k.handle, { x: g.M, y: H - g.M - 2.6 * u, w: g.w * 0.5, size: 2.2, face: s.y.l, color: t.ink, name: 'Website', lines: 1 }, s.m.t(1900));
  fin6(c, 7000);
}

/** Swiss grid poster: column grid lines, big circle off the edge, giant numeral, rotated side label, info columns. */
export function p6Swiss(c: Ctx, k: Copy) {
  const s = sty6(c, k, 'energetic'), { t } = s, { W, H, u } = c, g = geo(c, 6);
  c.bg(t.bg);
  for (let i = 1; i < 4; i++) mo(vhair(c, g.M + (g.w * i) / 4, 0, H, withAlpha(t.ink, 0.12), `Grid ${i}`), EN('mask-down', i * 80, 700));
  const D = W * by(g, 0.56, 0.62, 0.66);
  mo(c.circle(W - D * 0.36, H * by(g, 0.2, 0.22, 0.22), D / 2, t.accent, 'Big circle'), s.m.o(200), LP('breathe', 3600));
  const nm = tm(c, k.date, { x: g.M, y: g.M, w: g.w * 0.46, size: by(g, 22, 26, 28), face: s.y.h, color: t.ink, name: 'Numeral', lines: 1 }, s.m.h(300));
  tm(c, k.kicker, { x: g.M, y: (nm ? nm.y + nm.h : g.M + 20 * u) + 1 * u, w: g.w * 0.4, size: 2.3, face: s.y.l, color: t.ink, name: 'Side label', lines: 2 }, EN('fade', 600, 500));
  const hy = H * by(g, 0.52, 0.54, 0.56);
  const h = tm(c, k.head, { x: g.M, y: hy, w: g.w * 0.86, size: by(g, 10, 11, 12), face: s.y.h, color: t.ink, name: 'Headline', lines: 3, maxH: H - hy - 18 * u }, s.m.t(700), s.m.em);
  const iy = Math.max((h ? h.y + h.h : hy) + 4 * u, H - g.M - 12 * u);
  mo(hair(c, g.M, iy - 2 * u, g.w, t.ink, 'Info rule', 0.3), EN('wipe', 1100, 600));
  (k.items ?? []).slice(0, 3).forEach((it, i) => {
    const [a, b] = parts(it);
    const x = g.M + (g.w * i) / 3;
    tm(c, a, { x, y: iy, w: g.w / 3 - 2 * u, size: 2.2, face: s.y.l, color: t.muted, name: `Info ${i + 1} label`, lines: 1 }, EN('fade', 1200 + i * 120, 400));
    tm(c, b, { x, y: iy + 3.8 * u, w: g.w / 3 - 2 * u, size: 3.2, face: s.y.h, color: t.ink, name: `Info ${i + 1}`, lines: 2 }, s.m.t(1250 + i * 120));
  });
  fin6(c, 7500);
}
