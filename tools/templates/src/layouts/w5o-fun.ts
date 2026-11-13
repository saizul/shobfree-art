/** W5-O humor posts / stories (1:1, 4:5, 9:16): joke Venn diagram, joke flowchart, mood forecast, caution sign, relatable tick-grid. All jokes and drawings original. */
import type { Ctx } from '../kit.ts';
import { lin } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Obj } from '@art/schema';
import {
  E, an, loop, T, mix, withAlpha, rr, circ, poly, slashes, checkD, dots,
  geo, by, fin, rd, rdAll, push, tx, pill, of, OF, heads, sign, group, line, shiftSince, bottomSince,
} from './w5o-kit.ts';

/** Two or three translucent circles with labels; the overlap holds the punchline. */
export function o5Venn(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = geo(c, 7);
  c.bg(pal.bg);
  an(c.path(0, 0, W, H, dots(W, H, 24, Math.round((24 * H) / W), 0.16 * u), withAlpha(pal.ink, 0.1), 'Dot paper'), E('fade', 0, 500));
  const kk = tx(c, k.kicker, { x: g.M, y: g.top, w: g.w, size: 2.5 * u, name: 'Kicker', color: push(pal.accent, pal.bg), align: 'center', role: 'label', maxLines: 1 });
  an(kk, E('fade', 0, 500));
  const hb = heads(c, k.head, { x: g.M, w: g.w, y0: g.top + 5 * u, y1: g.top + by(g, 22, 26, 30) * u, align: 'center', face: of(c, k.labels?.hf, 'marker'), size: by(g, 7, 7.6, 8.4), delay: 150, maxLines: 3 });
  const labels = (k.items ?? []).slice(0, 3);
  const three = labels.length === 3;
  const capH = k.sub ? 10 * u : 4 * u;
  const y0 = hb.bottom + 4 * u, y1 = g.bot - capH - 4 * u;
  const cols = [pal.accent, pal.accent2, mix(pal.accent, pal.accent2, 0.5)];
  const a = 0.62;
  let D: number, centers: [number, number][];
  if (three) {
    D = Math.min(g.w * 0.62, (y1 - y0) / 1.5);
    const cy = y0 + (y1 - y0 - D * 1.5) / 2;
    centers = [[g.cx - D * 0.3, cy + D / 2], [g.cx + D * 0.3, cy + D / 2], [g.cx, cy + D]];
  } else {
    D = Math.min(g.w * 0.6, y1 - y0);
    const cy = y0 + (y1 - y0) / 2;
    centers = [[g.cx - D * 0.3, cy], [g.cx + D * 0.3, cy]];
  }
  centers.forEach(([x, y], i) => an(c.ellipse(x - D / 2, y - D / 2, D, D, withAlpha(cols[i]!, a), `Circle ${i + 1}`, { stroke: { c: mix(cols[i]!, pal.ink, 0.3), w: 0.35 * u } }), E('pop', 500 + i * 300, 600)));
  const blend = (i: number) => mix(pal.bg, cols[i]!, a);
  labels.forEach((l, i) => {
    const [x, y] = centers[i]!;
    const lw = D * 0.42;
    const lx = three ? (i === 0 ? x - D * 0.46 : i === 1 ? x + D * 0.04 : x - lw / 2) : i === 0 ? x - D * 0.45 : x + D * 0.03;
    const ly = three ? (i === 2 ? y + D * 0.16 : y - D * 0.2) : y - 3 * u;
    const t = T(c, l, { x: lx, y: ly, w: lw, size: by(g, 3.3, 3.4, 3.6) * u, name: `Label ${i + 1}`, color: rd(blend(i), pal.ink), align: 'center', face: { ...c.fp.body, weight: 700 }, maxLines: 3 });
    if (!three) t.y = Math.round(y - t.h / 2);
    an(t, E('fade', 900 + i * 300, 500));
  });
  const mid = k.labels?.mid ?? 'Me';
  const [mx, my] = three ? [g.cx, centers[0]![1] + D * 0.2] : [g.cx, centers[0]![1]];
  const mbg = pal.ink;
  const mt = T(c, mid, { x: 0, y: 0, w: D * 0.36, size: 3.2 * u, name: 'Overlap label', color: rd(mbg, pal.bg), align: 'center', face: of(c, k.labels?.hf, 'marker'), maxLines: 2 });
  c.hug(mt, 2);
  const mw = mt.w + 3 * u, mh = mt.h + 1.6 * u;
  const mr = c.rect(mx - mw / 2, my - mh / 2, mw, mh, mbg, 'Overlap tag', { radius: 1.2 * u, rot: -4 });
  mt.x = Math.round(mx - mt.w / 2); mt.y = Math.round(my - mt.h / 2); mt.rot = -4;
  c.front(mt);
  an([mr, mt], E('stomp', 1900, 500), loop('wobble', 2400));
  if (k.sub) an(tx(c, k.sub, { x: g.M, y: g.bot - capH, w: g.w, size: 3 * u, name: 'Caption', color: pal.muted, align: 'center', maxLines: 2 }), E('fade', 2300, 500));
  sign(c, g, k.handle, { align: 'center', delay: 2500, y: g.bot - 3.2 * u + (k.sub ? 0 : 0) });
  fin(c, k, 7000);
}

/** Joke flowchart: a question diamond with two branches that end in the same box. */
export function o5Flow(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = geo(c, 7);
  c.bg(lin(180, pal.bg, pal.bg2));
  an(c.path(0, 0, W, H, gridD(W, H, 5.4 * u), withAlpha(pal.ink, 0.06), 'Grid'), E('fade', 0, 500));
  const hb = heads(c, k.head, { x: g.M, w: g.w, y0: g.top, y1: g.top + by(g, 18, 22, 26) * u, align: 'center', face: of(c, k.labels?.hf, 'archivoB'), size: by(g, 6.6, 7.2, 8), delay: 0, maxLines: 2 });
  const [q, yes, no, end] = [k.items?.[0] ?? '', k.items?.[1] ?? '', k.items?.[2] ?? '', k.items?.[3] ?? ''];
  const y0 = hb.bottom + by(g, 4, 6, 9) * u, y1 = g.bot - by(g, 6, 7, 8) * u;
  const span = y1 - y0;
  const dW = by(g, 44, 48, 60) * u, dH = by(g, 24, 26, 32) * u;
  const ink = withAlpha(pal.ink, 0.7), lw = 0.4 * u;
  const node = (x: number, y: number, w: number, h: number, s: string, bg: string, name: string, delay: number, shape: 'box' | 'pill' | 'diamond') => {
    const d = shape === 'diamond' ? poly([[w / 2, 0], [w, h / 2], [w / 2, h], [0, h / 2]]) : rr(0, 0, w, h, shape === 'pill' ? h / 2 : 1.6 * u);
    const sh = c.path(x, y, w, h, d, bg, `${name} shape`, { stroke: { c: pal.ink, w: 0.35 * u }, shadow: { c: withAlpha('#000000', 0.12), x: 0.6 * u, y: 0.8 * u, blur: 0 } });
    const inset = shape === 'diamond' ? w * 0.2 : 2.4 * u;
    const t = T(c, s, { x: x + inset, y: 0, w: w - 2 * inset, size: by(g, 3.1, 3.2, 3.5) * u, name, color: rd(bg, pal.ink), align: 'center', face: { ...c.fp.body, weight: 700 }, maxLines: shape === 'diamond' ? 3 : 3, maxH: h * (shape === 'diamond' ? 0.5 : 0.8) });
    t.y = Math.round(y + (h - t.h) / 2);
    an(group(c, [sh, t], `${name} node`), E('pop', delay, 500));
    return { x, y, w, h };
  };
  const qn = node(g.cx - dW / 2, y0, dW, dH, q, pal.surface, 'Question', 400, 'diamond');
  const bw = by(g, 34, 36, 38) * u, bh = by(g, 13, 14, 16) * u;
  const by0 = y0 + dH + span * 0.12;
  const ln = node(g.M, by0, bw, bh, yes, mix(pal.accent2, pal.surface, 0.55), 'Yes branch', 1100, 'box');
  const rn = node(W - g.M - bw, by0, bw, bh, no, mix(pal.accent2, pal.surface, 0.55), 'No branch', 1300, 'box');
  const ew = by(g, 52, 56, 64) * u, eh = by(g, 13, 15, 18) * u;
  const ey = Math.max(by0 + bh + span * 0.12, y1 - eh);
  const en = node(g.cx - ew / 2, ey, ew, eh, end, pal.accent, 'Ending', 2000, 'box');
  // connectors with arrowheads
  const ah = 1.8 * u;
  const arrow = (x: number, y: number) => poly([[x - ah, y - ah * 1.3], [x + ah, y - ah * 1.3], [x, y]]);
  const lxm = ln.x + ln.w / 2, rxm = rn.x + rn.w / 2, qy = qn.y + qn.h / 2;
  const d1 = `M${qn.x} ${qy}H${lxm}V${ln.y - ah}M${qn.x + qn.w} ${qy}H${rxm}V${rn.y - ah}`;
  const d2 = `M${lxm} ${ln.y + ln.h}V${en.y + en.h / 2}H${en.x - ah}M${rxm} ${rn.y + rn.h}V${en.y + en.h / 2}H${en.x + en.w + ah}`;
  an(line(c, 0, 0, W, H, d1, ink, lw, 'Connectors top'), E('wipe', 800, 500));
  an(c.path(0, 0, W, H, arrow(lxm, ln.y) + arrow(rxm, rn.y), ink, 'Arrowheads top'), E('fade', 1000, 300));
  an(line(c, 0, 0, W, H, d2, ink, lw, 'Connectors bottom'), E('wipe', 1700, 500));
  const side = (x: number, y: number, l: boolean) => poly(l ? [[x - ah * 1.3, y - ah], [x, y], [x - ah * 1.3, y + ah]] : [[x + ah * 1.3, y - ah], [x, y], [x + ah * 1.3, y + ah]]);
  an(c.path(0, 0, W, H, side(en.x, en.y + en.h / 2, true) + side(en.x + en.w, en.y + en.h / 2, false), ink, 'Arrowheads bottom'), E('fade', 1900, 300));
  const yl = T(c, k.labels?.yes ?? 'Yes', { x: lxm, y: qy - 5 * u, w: 14 * u, size: 2.6 * u, role: 'label', name: 'Yes label', color: push(pal.accent, pal.bg), maxLines: 1 });
  const nl = T(c, k.labels?.no ?? 'No', { x: rxm - 14 * u, y: qy - 5 * u, w: 14 * u, size: 2.6 * u, role: 'label', name: 'No label', color: push(pal.accent, pal.bg), align: 'right', maxLines: 1 });
  an([yl, nl], E('fade', 900, 400));
  sign(c, g, k.handle, { align: 'center', delay: 2400 });
  fin(c, k, 7000);
}
function gridD(w: number, h: number, s: number): string {
  let d = '';
  for (let x = s; x < w; x += s) d += rr(x, 0, 1.5, h, 0);
  for (let y = s; y < h; y += s) d += rr(0, y, w, 1.5, 0);
  return d;
}

/** Mood forecast: weather-app card with a big percentage and day tiles with joke conditions. */
export function o5Forecast(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = geo(c, 7);
  const sky1 = pal.dark ? mix(pal.bg, pal.accent, 0.25) : mix(pal.accent2, '#ffffff', 0.35), sky2 = pal.dark ? pal.bg : mix(pal.accent2, pal.accent, 0.25);
  c.bg(lin(170, sky1, sky2));
  an(c.ellipse(W * 0.62, -W * 0.12, W * 0.6, W * 0.6, withAlpha('#ffffff', 0.16), 'Sun glow'), E('pop', 0, 800), loop('breathe', 4000));
  const ink = rdAll([sky1, sky2, mix(sky1, sky2, 0.5)], pal.ink);
  const city = tx(c, k.kicker ?? 'My Desk, Today', { x: g.M, y: g.top, w: g.w, size: 2.6 * u, name: 'Location', color: ink, role: 'label', maxLines: 1 });
  an(city, E('fade', 100, 500));
  const big = T(c, k.price ?? '98%', { x: g.M, y: g.top + 5 * u, w: g.w * 0.62, size: by(g, 20, 22, 26) * u, name: 'Big number', color: ink, face: of(c, k.labels?.nf, 'sora'), maxLines: 1 });
  an(big, E('rise', 300, 700));
  const icD = by(g, 22, 24, 28) * u;
  an(c.icon(k.icon ?? 'lucide:cloud-sun', W - g.M - icD, g.top + 5 * u, icD, ink, 'Weather icon'), E('pop', 600, 600), loop('hop', 2400));
  const hb = heads(c, k.head, { x: g.M, w: g.w, y0: big.y + big.h + 1 * u, y1: big.y + big.h + by(g, 18, 22, 28) * u, face: of(c, k.labels?.hf, 'pair'), size: by(g, 5.4, 6, 6.8), color: ink, sub: k.sub, subColor: ink, delay: 800, maxLines: 2 });
  // day tiles card
  const days = (k.items ?? []).slice(0, g.story ? 5 : g.tall ? 4 : 4);
  const nD = Math.max(1, days.length), cwD = (g.w - 4 * u) / nD, sD = Math.min(cwD * 0.42, by(g, 11, 13, 13) * u);
  const want = g.story ? nD * 16 * u + 6 * u : sD + by(g, 23, 25, 25) * u;
  const cardH = Math.min(g.bot - 6 * u - hb.bottom - 4 * u, want);
  const cardY = g.bot - 6 * u - cardH;
  const surf = pal.dark ? mix(pal.surface, '#ffffff', 0.06) : '#ffffff';
  an(c.rect(g.M, cardY, g.w, cardH, withAlpha(surf, 0.92), 'Forecast card', { radius: 3 * u, shadow: { c: withAlpha('#000000', 0.15), x: 0, y: 1 * u, blur: 4 * u } }), E('rise', 1200, 600));
  const vertical = g.story;
  const n = Math.max(1, days.length);
  days.forEach((d0, i) => {
    const [day, icon, cond] = d0.split('|');
    const parts: Obj[] = [];
    const col = rd(surf, pal.ink);
    if (vertical) {
      const rh = (cardH - 6 * u) / n, y = cardY + 3 * u + i * rh;
      const dt = T(c, day ?? '', { x: g.M + 4 * u, y: y + rh / 2 - 2 * u, w: 16 * u, size: 3 * u, role: 'label', name: `Day ${i + 1}`, color: col, maxLines: 1 });
      dt.y = Math.round(y + (rh - dt.h) / 2);
      parts.push(dt);
      parts.push(c.icon(icon || 'lucide:cloud', g.M + 22 * u, y + rh / 2 - 3.2 * u, 6.4 * u, push(pal.accent, surf, 3), `Day icon ${i + 1}`));
      const ct = T(c, cond ?? '', { x: g.M + 32 * u, y, w: g.w - 36 * u, size: 3.2 * u, name: `Condition ${i + 1}`, color: col, align: 'right', maxLines: 2 });
      ct.y = Math.round(y + (rh - ct.h) / 2);
      parts.push(ct);
      if (i < n - 1) parts.push(c.rect(g.M + 4 * u, y + rh - 0.1 * u, g.w - 8 * u, 0.2 * u, withAlpha(pal.ink, 0.12), `Divider ${i + 1}`));
    } else {
      const cw = (g.w - 4 * u) / n, x = g.M + 2 * u + i * cw;
      parts.push(T(c, day ?? '', { x, y: cardY + 3 * u, w: cw, size: 2.6 * u, role: 'label', name: `Day ${i + 1}`, color: col, align: 'center', maxLines: 1 }));
      const s = sD;
      parts.push(c.icon(icon || 'lucide:cloud', x + cw / 2 - s / 2, cardY + 8 * u, s, push(pal.accent, surf, 3), `Day icon ${i + 1}`));
      parts.push(T(c, cond ?? '', { x: x + 1 * u, y: cardY + 10 * u + s, w: cw - 2 * u, size: 2.4 * u, name: `Condition ${i + 1}`, color: col, align: 'center', maxLines: 3, maxH: cardH - s - 13 * u }));
      if (i < n - 1) parts.push(c.rect(x + cw - 0.1 * u, cardY + 3 * u, 0.2 * u, cardH - 6 * u, withAlpha(pal.ink, 0.12), `Divider ${i + 1}`));
    }
    an(group(c, parts, `Day tile ${i + 1}`), E(vertical ? 'pan' : 'rise', 1500 + i * 180, 500));
  });
  sign(c, g, k.handle, { align: 'center', delay: 2600, color: ink, y: Math.min(g.bot - 3.2 * u, cardY + cardH + 2 * u) });
  fin(c, k, 7000);
}

/** Caution sign: hazard stripe bands, a rounded warning triangle and a deadpan line. */
export function o5Caution(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = geo(c, 7);
  const sign0 = k.labels?.sign ?? '#ffcc00', dark = '#16130f';
  const bgc = pal.dark ? pal.bg : pal.bg;
  c.bg(bgc);
  const bh = by(g, 8, 9, 10) * u;
  const band = (y: number, name: string, d: number) => {
    an(c.rect(0, y, W, bh, sign0, `${name} base`), E('pan', d, 600));
    an(c.path(0, y, W, bh, slashes(W, bh, 14, 0.5), dark, `${name} stripes`), E('pan', d, 600));
  };
  band(g.story ? g.top - bh - 2 * u : 0, 'Top band', 0);
  band(g.story ? g.bot + 2 * u : H - bh, 'Bottom band', 150);
  const top = (g.story ? g.top : bh) + by(g, 6, 8, 6) * u;
  const bottom = (g.story ? g.bot : H - bh) - by(g, 5, 6, 6) * u;
  const TS = by(g, 34, 44, 62) * u, th = TS * 0.88;
  const tx0 = g.cx - TS / 2;
  const tri = (w: number, h: number, r: number) => `M${w / 2 - r} ${r * 0.7}Q${w / 2} ${-r * 0.3} ${w / 2 + r} ${r * 0.7}L${w - r * 0.3} ${h - r * 1.2}Q${w} ${h} ${w - r * 1.4} ${h}H${r * 1.4}Q0 ${h} ${r * 0.3} ${h - r * 1.2}Z`;
  const mark = c.page.objects.length;
  const p: Obj[] = [];
  p.push(c.path(tx0, top, TS, th, tri(TS, th, TS * 0.06), dark, 'Sign rim'));
  const ins = TS * 0.09;
  p.push(c.path(tx0 + ins, top + ins * 1.25, TS - 2 * ins, th - ins * 1.75, tri(TS - 2 * ins, th - ins * 1.75, TS * 0.04), sign0, 'Sign face'));
  const ew = TS * 0.09;
  p.push(c.path(g.cx - ew / 2, top + th * 0.33, ew, th * 0.34, rr(0, 0, ew, th * 0.34, ew / 2), dark, 'Exclamation bar'));
  p.push(c.ellipse(g.cx - ew * 0.6, top + th * 0.72, ew * 1.2, ew * 1.2, dark, 'Exclamation dot'));
  an(group(c, p, 'Warning sign'), E('drop', 300, 700, 'bounce-out'), loop('wobble', 2600));
  const kk = tx(c, k.kicker ?? 'Caution', { x: g.M, y: top + th + by(g, 4, 5, 6) * u, w: g.w, size: by(g, 4.2, 4.6, 5) * u, name: 'Kicker', color: rd(bgc, pal.ink), align: 'center', face: OF.ops(), maxLines: 1, extra: { letterSp: 0.12 } });
  an(kk, E('stomp', 1000, 500));
  const y0 = (kk ? kk.y + kk.h : top + th) + 2.4 * u;
  heads(c, k.head, { x: g.M, w: g.w, y0, y1: bottom - (k.handle ? 5 * u : 0), align: 'center', face: of(c, k.labels?.hf, 'anton'), size: by(g, 8, 8.6, 9.4), color: rd(bgc, pal.ink), sub: k.sub, delay: 1300, maxLines: 3 });
  const free = bottom - (k.handle ? 5 * u : 0) - bottomSince(c, mark);
  if (free > 2 * u) shiftSince(c, mark, free / 2);
  sign(c, g, k.handle, { align: 'center', delay: 2300, y: bottom - 3 * u });
  fin(c, k, 6500);
}

/** Relatable tick-grid: a 3 x 3 (story 3 x 4) card of everyday moments, some marked with a dauber circle. */
export function o5Grid(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = geo(c, 6);
  c.bg(pal.bg2);
  const hb = heads(c, k.head, { x: g.M, w: g.w, y0: g.top, y1: g.top + by(g, 16, 20, 24) * u, align: 'center', face: of(c, k.labels?.hf, 'lucky'), size: by(g, 6.8, 7.4, 8.4), sub: k.sub, delay: 0, maxLines: 2 });
  const cells = (k.items ?? []).slice(0, g.story ? 12 : 9);
  const colsN = 3, rowsN = Math.ceil(cells.length / colsN);
  const top = hb.bottom + 3 * u, bottom = g.bot - (k.handle ? 6 * u : 2 * u);
  const cardPad = 2 * u;
  const gw = g.w, gh = Math.min(bottom - top, gw * (rowsN / colsN) * by(g, 0.82, 1, 1.15));
  const gy = top + (bottom - top - gh) / 2;
  an(c.rect(g.M, gy, gw, gh, pal.surface, 'Card', { radius: 2.4 * u, shadow: { c: withAlpha('#000000', 0.14), x: 0, y: 1 * u, blur: 3 * u } }), E('rise', 200, 600));
  const cw = (gw - 2 * cardPad) / colsN, ch = (gh - 2 * cardPad) / rowsN;
  const marked = new Set((k.labels?.marked ?? '0,4,5,7').split(',').map(Number));
  let mi = 0;
  cells.forEach((s, i) => {
    const col = i % colsN, row = Math.floor(i / colsN);
    const x = g.M + cardPad + col * cw, y = gy + cardPad + row * ch;
    const free = /^free/i.test(s);
    const cellBg = free ? pal.accent : (col + row) % 2 ? mix(pal.surface, pal.bg2, 0.5) : pal.surface;
    const parts: Obj[] = [c.rect(x + 0.4 * u, y + 0.4 * u, cw - 0.8 * u, ch - 0.8 * u, cellBg, `Cell ${i + 1}`, { radius: 1.2 * u })];
    const t = T(c, s, { x: x + 1.6 * u, y: 0, w: cw - 3.2 * u, size: by(g, 2.8, 3, 3.1) * u, name: `Cell text ${i + 1}`, color: rd(cellBg, pal.ink), align: 'center', face: { ...c.fp.body, weight: 700 }, maxLines: 4, maxH: ch - 3 * u });
    t.y = Math.round(y + (ch - t.h) / 2);
    parts.push(t);
    an(group(c, parts, `Cell group ${i + 1}`), E('fade', 500 + i * 90, 400));
    if (marked.has(i) && !free) {
      const D = Math.min(cw, ch) * 0.86;
      an(c.ellipse(x + cw / 2 - D / 2, y + ch / 2 - D / 2, D, D, withAlpha(pal.accent, 0.3), `Dauber ${i + 1}`, { stroke: { c: withAlpha(pal.accent, 0.7), w: 0.4 * u } }), E('pop', 1500 + mi * 220, 400));
      const s2 = D * 0.32;
      an(c.path(x + cw - s2 - 1 * u, y + 0.8 * u, s2, s2, checkD(s2, s2), push(pal.accent, pal.surface, 3), `Tick ${i + 1}`), E('pop', 1600 + mi * 220, 400));
      mi++;
    }
  });
  const h1 = sign(c, g, k.handle, { align: 'center', delay: 2600, y: gy + gh + 2 * u });
  void h1; void circ;
  fin(c, k, 7000);
}
