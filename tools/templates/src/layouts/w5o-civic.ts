/**
 * W5-O news + neutral civic posts / stories (1:1, 4:5, 9:16). News: developing-story wire card, "what we know" explainer,
 * pull quote, by-the-numbers chart, mini front page. Civic: sample ballot, town hall facade, yard sign, days-left calendar,
 * priorities cards. Fictional outlets, officials and candidates only; no real politicians, parties or flags.
 */
import type { Ctx } from '../kit.ts';
import { lin } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Obj } from '@art/schema';
import {
  E, an, loop, T, mix, withAlpha, rr, poly, circ, checkD, star, swoosh,
  geo, by, fin, rd, push, tx, pill, of, OF, heads, sign, group, line, frame, cta, shiftSince, bottomSince,
} from './w5o-kit.ts';

/** Developing story: red category tag over a photo, timestamp strip, serif headline and dateline paragraph. */
export function o5Wire(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = geo(c, 6);
  c.bg(pal.bg);
  const red = k.labels?.tag ? k.labels.tag : '#c81e1e';
  // top strip
  const sy = g.story ? g.top - 2 * u : 0, sh = 7.5 * u;
  an(c.rect(0, sy, W, sh, pal.ink, 'Top strip'), E('pan', 0, 500));
  const live = pill(c, k.kicker ?? 'Developing', g.M, sy + (sh - 5 * u) / 2, red, { size: 2.3 * u, color: '#ffffff', radius: 0.6 * u });
  an(live, E('pop', 200, 400), loop('pulse', 1400));
  an(tx(c, k.time, { x: g.cx, y: sy + 2.2 * u, w: g.w / 2, size: 2.4 * u, name: 'Timestamp', color: rd(pal.ink, pal.bg), align: 'right', role: 'label', maxLines: 1 }), E('fade', 300, 400));
  // photo
  const py = sy + sh + 3 * u, ph = by(g, 36, 52, 74) * u;
  an(frame(c, g.M, py, g.w, ph, 'rect', k.labels?.photo ?? 'city', { radius: 1.2 * u, name: 'News photo' }), E('fade', 500, 700));
  const cap = tx(c, k.labels?.credit, { x: g.M + 2 * u, y: py + ph - 5 * u, w: g.w - 4 * u, size: 2.2 * u, name: 'Photo credit', color: '#ffffff', align: 'right', role: 'label', maxLines: 1, extra: { bgBox: { c: withAlpha('#000000', 0.6), pad: 0.6 * u, radius: 0.4 * u } } });
  an(cap, E('fade', 900, 400));
  const hb = heads(c, k.head, { x: g.M, w: g.w, y0: py + ph + 3 * u, y1: g.bot - by(g, 14, 18, 22) * u, face: of(c, k.labels?.hf, 'merri'), size: by(g, 5.8, 6.4, 7.2), sub: k.sub, delay: 800, maxLines: 4, gap: 2 });
  const body = tx(c, k.body, { x: g.M, y: hb.bottom + 2 * u, w: g.w, size: 2.8 * u, name: 'Dateline', color: pal.muted, maxLines: by(g, 2, 3, 5), maxH: g.bot - 6 * u - hb.bottom - 2 * u });
  an(body, E('fade', 1500, 600));
  an(c.rect(g.M, g.bot - 5 * u, g.w, 0.25 * u, withAlpha(pal.ink, 0.25), 'Rule'), E('wipe', 1700, 500));
  an(tx(c, k.brand, { x: g.M, y: g.bot - 3.6 * u, w: g.w * 0.6, size: 2.5 * u, name: 'Outlet', color: pal.ink, face: OF.franklin(), maxLines: 1 }), E('fade', 1900, 400));
  an(tx(c, k.web, { x: g.cx, y: g.bot - 3.6 * u, w: g.w / 2, size: 2.4 * u, name: 'Web', color: pal.muted, align: 'right', role: 'label', maxLines: 1 }), E('fade', 2000, 400));
  fin(c, k, 7000);
}

/** "What we know": numbered questions with short answers along a vertical rule. */
export function o5Explain(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = geo(c, 7);
  c.bg(pal.bg);
  an(c.rect(0, 0, W, by(g, 30, 32, 34) * u + (g.story ? g.top - g.M : 0), pal.bg2, 'Header panel'), E('fade', 0, 500));
  const kk = pill(c, k.kicker ?? 'Explainer', g.M, g.top, pal.accent, { size: 2.4 * u, color: pal.onAccent });
  an(kk, E('pop', 100, 400));
  const hb = heads(c, k.head, { x: g.M, w: g.w, y0: g.top + 7 * u, y1: by(g, 27, 29, 31) * u + (g.story ? g.top - g.M : 0), face: of(c, k.labels?.hf, 'franklin'), size: by(g, 6.6, 7, 7.6), delay: 200, maxLines: 3 });
  void hb;
  const qs = (k.items ?? []).slice(0, g.story ? 5 : g.tall ? 4 : 3);
  const y0 = by(g, 30, 32, 34) * u + (g.story ? g.top - g.M : 0) + 5 * u;
  const y1 = g.bot - (k.handle ? 7 * u : 2 * u);
  const rowH = (y1 - y0) / Math.max(1, qs.length);
  an(c.rect(g.M + 2.6 * u, y0 + 2 * u, 0.3 * u, Math.max(0, rowH * (qs.length - 1)), withAlpha(pal.ink, 0.2), 'Timeline rule'), E('wipe', 700, 800));
  qs.forEach((s, i) => {
    const [q, a] = s.split('|');
    const y = y0 + i * rowH;
    const D = 5.6 * u;
    const parts: Obj[] = [c.ellipse(g.M, y, D, D, pal.accent, `Number disc ${i + 1}`)];
    const nt = T(c, String(i + 1), { x: g.M, y, w: D, size: 2.8 * u, name: `Number ${i + 1}`, color: pal.onAccent, align: 'center', face: OF.franklin(), maxLines: 1 });
    nt.y = Math.round(y + (D - nt.h) / 2);
    parts.push(nt);
    const qt = T(c, q ?? '', { x: g.M + D + 3 * u, y: y + 0.4 * u, w: g.w - D - 3 * u, size: by(g, 3.5, 3.6, 3.9) * u, name: `Question ${i + 1}`, color: pal.ink, face: { ...c.fp.body, weight: 700 }, maxLines: 2 });
    parts.push(qt);
    if (a) parts.push(T(c, a, { x: g.M + D + 3 * u, y: qt.y + qt.h + 0.8 * u, w: g.w - D - 3 * u, size: by(g, 2.9, 3, 3.2) * u, name: `Answer ${i + 1}`, color: pal.muted, maxLines: 3, maxH: rowH - qt.h - 3 * u }));
    an(group(c, parts, `Point ${i + 1}`), E('rise', 900 + i * 300, 500));
  });
  sign(c, g, k.handle, { delay: 2300 });
  fin(c, k, 7500);
}

/** Pull quote: oversized drawn quote marks, serif quote, speaker frame with name and role, outlet bar. */
export function o5PullQuote(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = geo(c, 8);
  c.bg(lin(160, pal.bg, pal.bg2));
  const Q = by(g, 16, 18, 22) * u;
  const qm = (w: number, h: number) => {
    const one = (x: number) => `M${x} ${h * 0.55}C${x} ${h * 0.2} ${x + w * 0.12} 0 ${x + w * 0.42} 0V${h * 0.16}C${x + w * 0.26} ${h * 0.2} ${x + w * 0.2} ${h * 0.3} ${x + w * 0.2} ${h * 0.45}H${x + w * 0.42}V${h}H${x}Z`;
    return one(0) + one(w * 0.55);
  };
  an(c.path(g.M, g.top, Q, Q * 0.8, qm(Q, Q * 0.8), pal.accent, 'Quote marks'), E('pop', 0, 600));
  const kk = tx(c, k.kicker, { x: g.M + Q + 3 * u, y: g.top + 1 * u, w: g.w - Q - 3 * u, size: 2.5 * u, name: 'Kicker', color: push(pal.accent, pal.bg), role: 'label', maxLines: 2 });
  an(kk, E('fade', 200, 400));
  const qb = heads(c, k.quote, { x: g.M, w: g.w, y0: g.top + Q * 0.8 + 4 * u, y1: g.bot - by(g, 20, 22, 26) * u, face: of(c, k.labels?.hf, 'dm'), size: by(g, 7, 7.8, 8.6), delay: 400, maxLines: 7, anchor: 'middle' });
  const ay = Math.max(qb.bottom + 4 * u, g.bot - by(g, 15, 16, 18) * u);
  const D = by(g, 11, 12, 13) * u;
  an(frame(c, g.M, ay, D, D, 'circle', k.labels?.photo ?? 'none', { name: 'Speaker photo frame' }), E('pop', 1500, 500));
  const nm = tx(c, k.author, { x: g.M + D + 3 * u, y: ay + 1 * u, w: g.w - D - 3 * u, size: 3.4 * u, name: 'Speaker', color: pal.ink, face: { ...c.fp.body, weight: 700 }, maxLines: 1 });
  an(nm, E('fade', 1700, 400));
  an(tx(c, k.role, { x: g.M + D + 3 * u, y: (nm ? nm.y + nm.h : ay) + 0.6 * u, w: g.w - D - 3 * u, size: 2.6 * u, name: 'Speaker role', color: pal.muted, maxLines: 2 }), E('fade', 1800, 400));
  an(c.rect(0, H - 1.6 * u, W, 1.6 * u, pal.accent, 'Bottom bar'), E('wipe', 2000, 500));
  an(tx(c, k.brand, { x: g.M, y: g.story ? g.bot + 2 * u : H - 6 * u, w: g.w, size: 2.4 * u, name: 'Outlet', color: pal.muted, align: 'right', role: 'label', maxLines: 1 }), E('fade', 2100, 400));
  fin(c, k, 7000);
}

/** By the numbers: giant figure, label and a small bar chart with the latest bar highlighted. */
export function o5ByNumbers(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = geo(c, 7);
  c.bg(pal.bg);
  const kk = tx(c, k.kicker ?? 'By the numbers', { x: g.M, y: g.top, w: g.w, size: 2.6 * u, name: 'Kicker', color: push(pal.accent, pal.bg), role: 'label', maxLines: 1 });
  an(kk, E('fade', 0, 400));
  an(c.rect(g.M, g.top + 4.6 * u, 12 * u, 0.6 * u, pal.accent, 'Kicker rule'), E('wipe', 100, 400));
  const big = T(c, k.price ?? '0', { x: g.M, y: g.top + 7 * u, w: g.w, size: by(g, 22, 24, 28) * u, name: 'Big figure', color: pal.ink, face: of(c, k.labels?.nf, 'franklin'), maxLines: 1 });
  an(big, E('rise', 200, 700));
  const hb = heads(c, k.head, { x: g.M, w: g.w, y0: big.y + big.h + 1 * u, y1: big.y + big.h + by(g, 18, 22, 28) * u, face: { ...c.fp.body, weight: 700 }, size: by(g, 4.4, 4.8, 5.4), sub: k.sub, delay: 600, maxLines: 3 });
  const vals = (k.items ?? []).slice(0, g.story ? 6 : 5).map((s) => { const [l, v] = s.split('|'); return { l: l!, v: Number(v) || 0 }; });
  const max = Math.max(1, ...vals.map((v) => v.v));
  const cy0 = hb.bottom + by(g, 5, 7, 10) * u, cy1 = g.bot - by(g, 10, 11, 12) * u;
  const n = Math.max(1, vals.length), gap = 2.4 * u, bw = (g.w - gap * (n - 1)) / n, chH = cy1 - cy0 - 6 * u;
  an(c.rect(g.M, cy1 - 5 * u, g.w, 0.25 * u, withAlpha(pal.ink, 0.35), 'Axis'), E('wipe', 900, 500));
  vals.forEach((v, i) => {
    const h = Math.max(1.5 * u, (chH * v.v) / max), x = g.M + i * (bw + gap), last = i === n - 1;
    const col = last ? pal.accent : mix(pal.ink, pal.bg, 0.75);
    an(c.rect(x, cy1 - 5 * u - h, bw, h, col, `Bar ${i + 1}`, { radius: 0.8 * u }), E('rise', 1000 + i * 150, 500));
    an(T(c, v.l, { x, y: cy1 - 4 * u, w: bw, size: 2.4 * u, role: 'label', name: `Bar label ${i + 1}`, color: last ? pal.ink : pal.muted, align: 'center', maxLines: 1 }), E('fade', 1100 + i * 150, 400));
  });
  an(tx(c, k.note, { x: g.M, y: g.bot - 4 * u, w: g.w, size: 2.3 * u, name: 'Source', color: pal.muted, maxLines: 1 }), E('fade', 2200, 400));
  fin(c, k, 7000);
}

/** Mini front page: masthead, dateline rules, lead headline, photo, two text columns and an "inside" list. */
export function o5Edition(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = geo(c, 6);
  const paper = pal.dark ? '#f4efe4' : pal.surface;
  const ink = '#1a1714';
  c.bg(pal.bg);
  const px = g.M * 0.6, pw = W - 2 * px, py = g.story ? g.top - 2 * u : g.M * 0.6, ph = (g.story ? g.bot + 2 * u : H - g.M * 0.6) - py;
  an(c.rect(px, py, pw, ph, paper, 'Paper', { shadow: { c: withAlpha('#000000', 0.25), x: 0, y: 1 * u, blur: 4 * u } }), E('rise', 0, 700));
  const ix = px + 4 * u, iw = pw - 8 * u;
  const mast = T(c, k.brand ?? 'The Riverton Ledger', { x: ix, y: py + 3 * u, w: iw, size: by(g, 7, 7.4, 8) * u, name: 'Masthead', color: ink, align: 'center', face: of(c, k.labels?.mf, 'play'), maxLines: 1 });
  an(mast, E('fade', 300, 600));
  const ry = mast.y + mast.h + 1.4 * u;
  an(c.rect(ix, ry, iw, 0.5 * u, ink, 'Rule top'), E('wipe', 500, 400));
  const dl = T(c, [k.date, k.labels?.edition ?? 'Morning edition', k.price].filter(Boolean).join('   |   '), { x: ix, y: ry + 1.2 * u, w: iw, size: 2.2 * u, role: 'label', name: 'Dateline', color: ink, align: 'center', maxLines: 1 });
  an(dl, E('fade', 600, 400));
  an(c.rect(ix, dl.y + dl.h + 1 * u, iw, 0.2 * u, ink, 'Rule bottom'), E('wipe', 700, 400));
  const hy = dl.y + dl.h + 3.4 * u;
  const hb = heads(c, k.head, { x: ix, w: iw, y0: hy, y1: hy + by(g, 18, 22, 28) * u, align: 'center', face: of(c, k.labels?.hf, 'baskerville'), size: by(g, 6, 6.4, 7.2), color: ink, sub: k.sub, subColor: '#4a443d', delay: 800, maxLines: 3, gap: 1.6 });
  const phY = hb.bottom + 2.4 * u;
  const colW = (iw - 3 * u) / 2;
  const nInside = Math.min((k.items ?? []).length, g.story ? 4 : g.tall ? 3 : 2);
  const insideH = nInside ? 7 * u + nInside * 4.4 * u : 0;
  const availP = py + ph - 3 * u - insideH - phY - 3 * u;
  const photoH = g.story ? availP * 0.6 : availP;
  const photoW = g.story ? iw : colW;
  an(frame(c, ix, phY, photoW, photoH, 'rect', k.labels?.photo ?? 'city', { name: 'Lead photo' }), E('fade', 1100, 600));
  // text column(s)
  const tx0 = g.story ? ix : ix + colW + 3 * u, ty0 = g.story ? phY + photoH + 2.4 * u : phY, tw = g.story ? iw : colW;
  const bodyH = (py + ph - 4 * u) - ty0 - (g.story ? 0 : 0);
  const body = tx(c, k.body, { x: tx0, y: ty0, w: tw, size: by(g, 2.5, 2.8, 3) * u, name: 'Lead story', color: '#2b2722', maxLines: 12, maxH: g.story ? availP - photoH - 2.4 * u : photoH, face: OF.lora() });
  an(body, E('fade', 1400, 600));
  // inside list below
  const insideY = Math.max(phY + (g.story ? photoH : photoH), body ? body.y + body.h : 0) + 3 * u;
  const list = (k.items ?? []).slice(0, g.story ? 4 : g.tall ? 3 : 2);
  if (list.length && insideY + 8 * u < py + ph - 3 * u) {
    an(c.rect(ix, insideY, iw, 0.2 * u, ink, 'Inside rule'), E('wipe', 1700, 400));
    an(T(c, k.labels?.inside ?? 'Inside today', { x: ix, y: insideY + 1.2 * u, w: iw, size: 2.4 * u, role: 'label', name: 'Inside label', color: '#7a1f1f', maxLines: 1 }), E('fade', 1800, 400));
    let yy = insideY + 5.4 * u;
    list.forEach((s, i) => {
      if (yy + 4 * u > py + ph - 3 * u) return;
      const [t, pg] = s.split('|');
      const lt = T(c, t ?? '', { x: ix, y: yy, w: iw - 12 * u, size: 2.7 * u, name: `Inside ${i + 1}`, color: ink, face: OF.baskerville(), maxLines: 1 });
      const pt = T(c, pg ?? '', { x: ix + iw - 10 * u, y: yy, w: 10 * u, size: 2.4 * u, role: 'label', name: `Inside page ${i + 1}`, color: '#4a443d', align: 'right', maxLines: 1 });
      an([lt, pt], E('fade', 1900 + i * 150, 400));
      yy = lt.y + lt.h + 1.2 * u;
    });
  }
  fin(c, k, 7000);
}

/** Sample ballot: paper card with contest header, candidate rows and ovals, one oval filled as an example. */
export function o5Ballot(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = geo(c, 7);
  c.bg(pal.bg);
  an(c.path(0, 0, W, H, stars(W, H, u, c), withAlpha(pal.accent2, 0.18), 'Star scatter'), E('fade', 0, 600));
  const hb = heads(c, k.head, { x: g.M, w: g.w, y0: g.top, y1: g.top + by(g, 22, 26, 32) * u, align: 'center', face: of(c, k.labels?.hf, 'franklin'), size: by(g, 7, 7.6, 8.6), sub: k.sub, delay: 0, maxLines: 3 });
  const items = (k.items ?? []).slice(0, g.story ? 5 : 4);
  const mark = c.page.objects.length;
  const bx = g.M + by(g, 6, 4, 2) * u, bw = W - 2 * bx;
  const by0 = hb.bottom + 4 * u;
  const rowH = by(g, 8.4, 10.5, 12.5) * u;
  const bh = 14 * u + items.length * rowH + 4 * u;
  const paper = '#fffdf7', ink = '#1f2328';
  const parts: Obj[] = [c.rect(bx, by0, bw, bh, paper, 'Ballot paper', { radius: 1 * u, shadow: { c: withAlpha('#000000', 0.2), x: 0, y: 1 * u, blur: 3.5 * u } })];
  parts.push(c.rect(bx, by0, bw, 6.4 * u, ink, 'Ballot header', { radius: 1 * u }));
  parts.push(T(c, k.labels?.ballot ?? 'Sample ballot', { x: bx + 3 * u, y: by0 + 1.6 * u, w: bw - 6 * u, size: 2.5 * u, role: 'label', name: 'Ballot title', color: '#ffffff', maxLines: 1 }));
  parts.push(T(c, k.kicker ?? 'City Council, Ward 3', { x: bx + 3 * u, y: by0 + 8 * u, w: bw - 6 * u, size: 2.9 * u, name: 'Contest', color: ink, face: { ...c.fp.body, weight: 700 }, maxLines: 1 }));
  an(group(c, parts, 'Ballot'), E('rise', 400, 600));
  items.forEach((s, i) => {
    const y = by0 + 14 * u + i * rowH;
    const p: Obj[] = [c.rect(bx + 3 * u, y - 0.6 * u, bw - 6 * u, 0.15 * u, withAlpha(ink, 0.25), `Row rule ${i + 1}`)];
    const ow = 6 * u, oh = 3.4 * u;
    p.push(c.ellipse(bx + 3 * u, y + (rowH - oh) / 2 - 0.6 * u, ow, oh, '#ffffff', `Oval ${i + 1}`, { stroke: { c: ink, w: 0.3 * u } }));
    const t = T(c, s, { x: bx + 3 * u + ow + 2.4 * u, y, w: bw - ow - 9 * u, size: 2.9 * u, name: `Choice ${i + 1}`, color: ink, maxLines: 1 });
    t.y = Math.round(y + (rowH - t.h) / 2 - 0.6 * u);
    p.push(t);
    an(group(c, p, `Choice row ${i + 1}`), E('fade', 900 + i * 200, 400));
  });
  // example fill
  const ey = by0 + 14 * u + (rowH - 3.4 * u) / 2 - 0.6 * u;
  an(c.ellipse(bx + 3.4 * u, ey + 0.4 * u, 5.2 * u, 2.6 * u, pal.accent === '#111111' ? '#1f2328' : mix(pal.accent, '#000000', 0.2), 'Oval filled'), E('pop', 1900, 400));
  const after = by0 + bh + 3 * u;
  const tipY = Math.min(after, g.bot - 12 * u);
  an(tx(c, k.note, { x: g.M, y: tipY, w: g.w, size: 2.8 * u, name: 'Tip', color: pal.muted, align: 'center', maxLines: 2 }), E('fade', 2100, 400));
  const freeB = g.bot - 9.4 * u - bottomSince(c, mark);
  if (freeB > 2 * u) shiftSince(c, mark, freeB / 2);
  cta(c, k.cta, g.cx, g.bot - 6.4 * u, { anchor: 'center', delay: 2300 });
  void star;
  fin(c, k, 7000);
}
function stars(W: number, H: number, u: number, c: Ctx): string {
  let d = '';
  for (let i = 0; i < 14; i++) {
    const s = (2 + c.r() * 3) * u, x = c.r() * (W - s), y = c.r() * (H - s);
    d += star(s, s).replace(/([ML])([-\d.]+) ([-\d.]+)/g, (_m, p, a, b) => `${p}${(Number(a) + x).toFixed(1)} ${(Number(b) + y).toFixed(1)}`);
  }
  return d;
}

/** Town hall: drawn civic building (pediment, columns, steps) with date, time and venue chips. */
export function o5TownHall(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = geo(c, 7);
  c.bg(lin(180, pal.bg, pal.bg2));
  const kk = tx(c, k.kicker, { x: g.M, y: g.top, w: g.w, size: 2.6 * u, name: 'Kicker', color: push(pal.accent, pal.bg), align: 'center', role: 'label', maxLines: 1 });
  an(kk, E('fade', 0, 400));
  const hb = heads(c, k.head, { x: g.M, w: g.w, y0: g.top + 5 * u, y1: g.top + by(g, 22, 26, 34) * u, align: 'center', face: of(c, k.labels?.hf, 'cinzel'), size: by(g, 6.8, 7.4, 8.4), sub: k.sub, delay: 150, maxLines: 3 });
  // building
  const bw = by(g, 56, 64, 74) * u, bh = bw * 0.62;
  const bx = g.cx - bw / 2, byy = hb.bottom + by(g, 4, 6, 10) * u;
  const col = pal.dark ? mix(pal.surface, '#ffffff', 0.18) : '#ffffff';
  const shade = mix(col, pal.ink, 0.18);
  const parts: Obj[] = [];
  parts.push(c.path(bx, byy, bw, bh * 0.26, poly([[bw / 2, 0], [bw, bh * 0.26], [0, bh * 0.26]]), col, 'Pediment', { stroke: { c: shade, w: 0.3 * u } }));
  parts.push(c.rect(bx, byy + bh * 0.26, bw, bh * 0.07, shade, 'Entablature'));
  const nCol = 5, colW = bw * 0.08, span = (bw - colW * nCol) / (nCol + 1);
  for (let i = 0; i < nCol; i++) parts.push(c.rect(bx + span + i * (colW + span), byy + bh * 0.33, colW, bh * 0.5, col, `Column ${i + 1}`, { stroke: { c: shade, w: 0.25 * u } }));
  parts.push(c.rect(bx - bw * 0.03, byy + bh * 0.83, bw * 1.06, bh * 0.06, shade, 'Step 1'));
  parts.push(c.rect(bx - bw * 0.06, byy + bh * 0.89, bw * 1.12, bh * 0.06, mix(shade, pal.ink, 0.15), 'Step 2'));
  parts.push(c.ellipse(bx + bw / 2 - bh * 0.06, byy + bh * 0.11, bh * 0.12, bh * 0.12, pal.accent, 'Pediment disc'));
  an(group(c, parts, 'Civic building'), E('rise', 600, 800));
  // details chips
  let y = byy + bh + by(g, 5, 6, 9) * u;
  const det = [
    { icon: 'lucide:calendar', text: k.date }, { icon: 'lucide:clock', text: k.time }, { icon: 'lucide:map-pin', text: k.place },
  ].filter((d) => d.text);
  const chipW = g.story ? g.w : g.w;
  det.forEach((d, i) => {
    const t = T(c, d.text!, { x: g.M + 7 * u, y: y + 1.6 * u, w: chipW - 10 * u, size: 2.9 * u, name: `Detail ${i + 1}`, color: pal.ink, maxLines: 1 });
    const hh = t.h + 3.2 * u;
    const r = c.rect(g.M, y, chipW, hh, withAlpha(pal.surface, 0.9), `Detail chip ${i + 1}`, { radius: hh / 2 });
    const ic = c.icon(d.icon, g.M + 2.4 * u, y + hh / 2 - 1.6 * u, 3.2 * u, push(pal.accent, pal.surface, 3), `Detail icon ${i + 1}`);
    c.front(t);
    an([r, ic, t], E('pan', 1500 + i * 200, 500));
    y += hh + 1.4 * u;
  });
  if (k.cta && y + 8 * u < g.bot) cta(c, k.cta, g.cx, Math.max(y + 2 * u, g.bot - 7 * u), { anchor: 'center', delay: 2300 });
  fin(c, k, 7000);
}

/** Yard sign on two stakes over a grass strip: big sign message, details below. */
export function o5YardSign(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = geo(c, 7);
  const sky = pal.dark ? pal.bg : mix(pal.bg, '#ffffff', 0.3);
  c.bg(lin(180, sky, pal.bg2));
  const kk = tx(c, k.kicker, { x: g.M, y: g.top, w: g.w, size: 2.6 * u, name: 'Kicker', color: push(pal.accent, sky), align: 'center', role: 'label', maxLines: 1 });
  an(kk, E('fade', 0, 400));
  const sw = by(g, 58, 70, 80) * u, sh = sw * 0.62;
  const sx = g.cx - sw / 2, sy = g.top + by(g, 8, 12, 22) * u;
  const grassY = sy + sh + by(g, 10, 14, 18) * u;
  an(c.path(0, grassY, W, H - grassY, wave(W, H - grassY, u), mix(pal.accent2, '#2f7d32', pal.dark ? 0.2 : 0.55), 'Grass'), E('rise', 0, 600));
  const stake = '#8a6a48';
  an(c.rect(sx + sw * 0.22, sy + sh - 2 * u, 1.6 * u, grassY - sy - sh + 6 * u, stake, 'Stake left'), E('rise', 300, 500));
  an(c.rect(sx + sw * 0.78 - 1.6 * u, sy + sh - 2 * u, 1.6 * u, grassY - sy - sh + 6 * u, stake, 'Stake right'), E('rise', 300, 500));
  const signBg = k.labels?.sign ?? pal.accent;
  const sp: Obj[] = [c.rect(sx, sy, sw, sh, signBg, 'Sign board', { radius: 1.4 * u, stroke: { c: '#ffffff', w: 1.2 * u }, shadow: { c: withAlpha('#000000', 0.25), x: 0, y: 1.2 * u, blur: 3 * u } })];
  const on = rd(signBg, '#ffffff');
  const top = T(c, k.labels?.top ?? '', { x: sx + 4 * u, y: sy + 4 * u, w: sw - 8 * u, size: 3 * u, role: 'label', name: 'Sign top line', color: on, align: 'center', maxLines: 1 });
  sp.push(top);
  const main = T(c, k.head, { x: sx + 4 * u, y: 0, w: sw - 8 * u, size: sw * 0.13, name: 'Headline', color: on, align: 'center', face: of(c, k.labels?.hf, 'franklin'), maxLines: 2, maxH: sh * 0.5 });
  main.y = Math.round(sy + (sh - main.h) / 2 + (k.labels?.top ? 1 * u : 0));
  sp.push(main);
  if (k.labels?.bottom) sp.push(T(c, k.labels.bottom, { x: sx + 4 * u, y: sy + sh - 7.4 * u, w: sw - 8 * u, size: 2.8 * u, role: 'label', name: 'Sign bottom line', color: on, align: 'center', maxLines: 1 }));
  sp.push(c.path(sx + sw / 2 - 8 * u, sy + sh - 3.6 * u, 16 * u, 2 * u, swoosh(16 * u, 2 * u), withAlpha(on, 0.6), 'Sign swoosh'));
  an(group(c, sp, 'Yard sign'), E('drop', 600, 800, 'bounce-out'));
  // details on the grass
  const gy0 = grassY + by(g, 6, 7, 9) * u;
  const ink = rd(mix(pal.accent2, '#2f7d32', pal.dark ? 0.2 : 0.55), '#ffffff');
  const sb = heads(c, k.sub, { x: g.M, w: g.w, y0: gy0, y1: g.bot - 8 * u, align: 'center', face: { ...c.fp.body, weight: 700 }, size: by(g, 3.6, 4.2, 5), color: ink, delay: 1500, maxLines: 3, sub: [k.date, k.place].filter(Boolean).join('  ·  ') || null, subColor: ink });
  void sb;
  sign(c, g, k.handle, { align: 'center', delay: 2300, color: ink });
  fin(c, k, 6500);
}
function wave(w: number, h: number, u: number): string {
  const pts: [number, number][] = [];
  for (let i = 0; i <= 40; i++) { const x = (i / 40) * w; pts.push([x, 2 * u + Math.sin(i * 0.7) * 1.4 * u]); }
  return poly([...pts, [w, h], [0, h]]);
}

/** Days left: flip-calendar number, label, checklist with ticks and a CTA. */
export function o5DaysLeft(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = geo(c, 7);
  c.bg(pal.bg);
  an(c.rect(0, 0, W, by(g, 58, 66, 84) * u + (g.story ? g.top - g.M : 0), pal.bg2, 'Top panel'), E('fade', 0, 500));
  const kk = tx(c, k.kicker, { x: g.M, y: g.top, w: g.w, size: 2.6 * u, name: 'Kicker', color: push(pal.accent, pal.bg2), align: 'center', role: 'label', maxLines: 1 });
  an(kk, E('fade', 0, 400));
  const cw = by(g, 26, 32, 44) * u, ch = cw * 0.95, cx0 = g.cx - cw / 2, cy0 = g.top + 6 * u;
  const cp: Obj[] = [];
  cp.push(c.rect(cx0, cy0, cw, ch, pal.surface, 'Calendar card', { radius: 2.4 * u, shadow: { c: withAlpha('#000000', 0.18), x: 0, y: 1 * u, blur: 3 * u } }));
  cp.push(c.rect(cx0, cy0, cw, ch * 0.22, pal.accent, 'Calendar top', { radius: 2.4 * u }));
  cp.push(c.rect(cx0, cy0 + ch * 0.12, cw, ch * 0.1, pal.accent, 'Calendar top fill'));
  cp.push(c.rect(cx0, cy0 + ch * 0.6 - 0.15 * u, cw, 0.3 * u, withAlpha(pal.ink, 0.15), 'Flip line'));
  for (const fx of [0.28, 0.72]) cp.push(c.rect(cx0 + cw * fx - 0.8 * u, cy0 - 1.8 * u, 1.6 * u, 4.6 * u, mix(pal.ink, pal.surface, 0.3), 'Ring', { radius: 0.8 * u }));
  cp.push(T(c, k.labels?.unit ?? 'Days left', { x: cx0, y: cy0 + ch * 0.05, w: cw, size: 2.4 * u, role: 'label', name: 'Calendar label', color: pal.onAccent, align: 'center', maxLines: 1 }));
  const num = T(c, k.price ?? '7', { x: cx0, y: 0, w: cw, size: ch * 0.52, name: 'Days number', color: pal.ink, align: 'center', face: of(c, k.labels?.nf, 'franklin'), maxLines: 1 });
  num.y = Math.round(cy0 + ch * 0.22 + (ch * 0.78 - num.h) / 2);
  cp.push(num);
  an(group(c, cp, 'Flip calendar'), E('drop', 200, 700, 'bounce-out'), loop('hop', 2800));
  const panelBottom = by(g, 58, 66, 84) * u + (g.story ? g.top - g.M : 0);
  heads(c, k.head, { x: g.M, w: g.w, y0: cy0 + ch + 3 * u, y1: panelBottom - 3 * u, align: 'center', face: of(c, k.labels?.hf, 'pair'), size: by(g, 5.6, 6, 6.8), delay: 700, maxLines: 2 });
  const list = (k.items ?? []).slice(0, g.story ? 4 : 3);
  const ctaY = g.bot - 6.4 * u;
  const lt = panelBottom + 4 * u, lb = (k.cta ? ctaY - 4 * u : g.bot);
  const step = Math.min((lb - lt) / Math.max(1, list.length), by(g, 8, 12, 14) * u);
  let y = lt + ((lb - lt) - step * list.length) / 2;
  list.forEach((s, i) => {
    const D = by(g, 4.6, 5.2, 5.8) * u;
    const d = c.ellipse(g.M, y, D, D, pal.accent, `Tick disc ${i + 1}`);
    const ck = c.path(g.M + D * 0.2, y + D * 0.2, D * 0.6, D * 0.6, checkD(D * 0.6, D * 0.6), pal.onAccent, `Tick ${i + 1}`);
    const t = T(c, s, { x: g.M + D + 2.6 * u, y: y + 0.3 * u, w: g.w - D - 2.6 * u, size: by(g, 3.1, 3.6, 4) * u, name: `Step ${i + 1}`, color: pal.ink, face: { ...c.fp.body, weight: 600 }, maxLines: 2 });
    t.y = Math.round(y + (D - t.h) / 2);
    an([d, ck], E('pop', 1300 + i * 250, 400));
    an(t, E('fade', 1350 + i * 250, 400));
    y += step;
  });
  if (k.cta) cta(c, k.cta, g.cx, ctaY, { anchor: 'center', delay: 2300 });
  fin(c, k, 7000);
}

/** Priorities: three or four issue cards with an icon, title and one line; neutral civic or fictional campaign. */
export function o5Issues(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const g = geo(c, 7);
  c.bg(pal.bg);
  an(c.rect(0, 0, 1.6 * u, H, pal.accent, 'Edge bar'), E('wipe', 0, 500));
  const kk = tx(c, k.kicker, { x: g.M, y: g.top, w: g.w, size: 2.6 * u, name: 'Kicker', color: push(pal.accent, pal.bg), role: 'label', maxLines: 1 });
  an(kk, E('fade', 0, 400));
  const hb = heads(c, k.head, { x: g.M, w: g.w, y0: g.top + 5 * u, y1: g.top + by(g, 22, 26, 32) * u, face: of(c, k.labels?.hf, 'pair'), size: by(g, 6.6, 7, 8), sub: k.sub, delay: 150, maxLines: 3 });
  const list = (k.items ?? []).slice(0, g.story ? 4 : 3);
  const icons = k.icons ?? [];
  const y0 = hb.bottom + 4 * u, y1 = g.bot - (k.handle ? 7 * u : 2 * u), gap = 2 * u;
  const ch = Math.min(by(g, 18, 22, 24) * u, (y1 - y0 - gap * (list.length - 1)) / Math.max(1, list.length));
  list.forEach((s, i) => {
    const [t, d] = s.split('|');
    const y = y0 + i * (ch + gap);
    const p: Obj[] = [c.rect(g.M, y, g.w, ch, pal.surface, `Card ${i + 1}`, { radius: 2 * u, shadow: { c: withAlpha('#000000', 0.1), x: 0, y: 0.6 * u, blur: 2 * u } })];
    const D = Math.min(ch - 5 * u, 11 * u);
    const discBg = i % 2 ? mix(pal.accent2, pal.surface, 0.5) : mix(pal.accent, pal.surface, 0.82);
    p.push(c.ellipse(g.M + 2.6 * u, y + (ch - D) / 2, D, D, discBg, `Icon disc ${i + 1}`));
    p.push(c.icon(icons[i] ?? 'lucide:star', g.M + 2.6 * u + D * 0.25, y + (ch - D) / 2 + D * 0.25, D * 0.5, push(pal.accent, discBg, 3), `Icon ${i + 1}`));
    const tx0 = g.M + D + 6 * u, tw = g.w - D - 8.6 * u;
    const tt = T(c, t ?? '', { x: tx0, y: 0, w: tw, size: by(g, 3.6, 3.8, 4) * u, name: `Issue ${i + 1}`, color: pal.ink, face: { ...c.fp.body, weight: 800 }, maxLines: 1 });
    const dd = d ? T(c, d, { x: tx0, y: 0, w: tw, size: 2.7 * u, name: `Issue line ${i + 1}`, color: pal.muted, maxLines: 2, maxH: ch - tt.h - 4 * u }) : null;
    const tot = tt.h + (dd ? dd.h + 0.8 * u : 0);
    tt.y = Math.round(y + (ch - tot) / 2);
    if (dd) dd.y = Math.round(tt.y + tt.h + 0.8 * u);
    p.push(tt);
    if (dd) p.push(dd);
    an(group(c, p, `Issue card ${i + 1}`), E('pan', 800 + i * 250, 500));
  });
  sign(c, g, k.handle, { delay: 2300 });
  void circ; void rr; void line; void OF; void shiftSince; void bottomSince;
  fin(c, k, 7000);
}
