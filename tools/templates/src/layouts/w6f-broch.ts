/**
 * W6-F brochures. Tri-fold A4 landscape (page 1 Outside: flap | back | cover, page 2 Inside: left | middle | right):
 * luxe spa crest, corporate services, modern gradient glass, education courses, travel itinerary. Bi-fold A4 (4 pages):
 * annual impact, editorial magazine. DL (front + back): bold service card. Original compositions.
 * Copy: brand, kicker, head, head2, sub, body, quote, author, items, stats, cta, phone, email, web, place, date, price;
 * labels: hours ("Day|time;…"), prices ("Name|$|note;…"), steps ("a;b;c"), feat ("icon|title|text;…"), about, inside.
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  E, an, withAlpha, mix, circ, NONE, ak, sf, gp, fu, grain, hair, vhair, tt, block, btn, end, pic, mesh, sprig, laurel, scrim,
  facts, irows6, leader6, qr6, pair, semi, lb, inkOn, rd6, dots, n1, lockup, type St,
} from './w6f-kit.ts';

const P = (c: Ctx, i: number) => ({ x: (i * c.W) / 3, w: c.W / 3 });
const folds = (c: Ctx, col: string) => { for (const i of [1, 2]) c.rect((i * c.W) / 3 - 1, 0, 2, c.H, col, `Fold guide ${i}`); };
/** Section title with a short accent rule. Returns bottom. */
function sec(c: Ctx, s: St, txt: string | undefined, x: number, y: number, w: number, col?: string, size = 3.4): number {
  const u = c.u;
  const a = tt(c, txt, { x, y, w, size, face: s.y.h, color: col ?? s.t.ink, name: `${txt ?? 'Section'} title`, lines: 2 });
  if (!a) return y;
  c.rect(x, a.y + a.h + 1.2 * u, 6 * u, Math.max(2, 0.35 * u), s.t.accent, `${txt} rule`);
  return a.y + a.h + 3.4 * u;
}
/** Hours table. Returns bottom. */
function hoursT(c: Ctx, s: St, rows: [string, string][], x: number, y: number, w: number, col: string, size = 2.1): number {
  const u = c.u;
  let yy = y;
  rows.forEach(([d, h], i) => {
    const a = tt(c, d, { x, y: yy, w: w * 0.5, size, face: s.y.b, color: col, name: `Hours day ${i + 1}`, lines: 1 });
    tt(c, h, { x: x + w * 0.45, y: yy, w: w * 0.55, size, face: { ...s.y.b, weight: 700 }, color: col, name: `Hours ${i + 1}`, align: 'right', lines: 1 });
    yy = (a ? a.y + a.h : yy) + 0.7 * u;
    c.rect(x, yy, w, Math.max(1.5, 0.1 * u), withAlpha(col, 0.25), `Hours rule ${i + 1}`);
    yy += 1 * u;
  });
  return yy;
}
const contactRows = (k: Copy): [string, string | undefined][] => [['phone', k.phone], ['mail', k.email], ['globe', k.web], ['map-pin', k.place]];

/* ---------------- tri-fold ---------------- */

/** Luxe spa / hotel: crest cover over photo, quote flap, contact + hours back; inside welcome, treatments, packages. */
export function b6TriLuxe(c: Ctx, k: Copy) {
  const s = sf(c, k), { t } = s, { H, u } = c, p = 5 * u;
  c.page.name = 'Outside';
  c.bg(t.bg);
  grain(c, t.ink, 1200, 0.04);
  // flap
  let { x, w } = P(c, 0);
  an(pic(c, k, 1, x + p, p, w - 2 * p, H * 0.46, { name: 'Flap photo', radius: (w - 2 * p) / 2 > 0 ? 0 : 0, mask: `M0 1V.32A.5 .32 0 0 1 1 .32V1Z` }), E('fade', 0, 600));
  const q = tt(c, k.quote ? `“${k.quote}”` : undefined, { x: x + p, y: H * 0.46 + p + 5 * u, w: w - 2 * p, size: 3.4, face: s.y.i, color: t.ink, name: 'Quote', align: 'center', lines: 6 });
  tt(c, k.author, { x: x + p, y: (q ? q.y + q.h : H * 0.6) + 2 * u, w: w - 2 * p, size: 1.8, face: s.y.l, color: ak(s), name: 'Quote author', align: 'center', lines: 1 });
  // back
  ({ x, w } = P(c, 1));
  let y = sec(c, s, lb(k, 'contact', 'Visit us'), x + p, p, w - 2 * p);
  y = irows6(c, s, contactRows(k), x + p, y, w - 2 * p, { size: 2.1, lines: 2 });
  const hr = semi(lb(k, 'hours')).map(pair);
  if (hr.length) { y = sec(c, s, 'Opening hours', x + p, y + 4 * u, w - 2 * p, undefined, 2.6); y = hoursT(c, s, hr, x + p, y, w - 2 * p, t.ink); }
  const D = 20 * u;
  c.path(x + w / 2 - D / 2, H - p - D, D, D, laurel(D, 7), withAlpha(t.accent, 0.6), 'Back laurel');
  // cover
  ({ x, w } = P(c, 2));
  pic(c, k, 0, x, 0, w, H, { name: 'Cover photo' });
  c.rect(x, 0, w, H, withAlpha(t.bg, 0.15), 'Cover tint');
  const cw = w - 12 * u, ch = H * 0.5, cx = x + 6 * u, cy = H * 0.25;
  c.rect(cx, cy, cw, ch, withAlpha(t.bg, 0.92), 'Cover card');
  c.rect(cx + 1.4 * u, cy + 1.4 * u, cw - 2.8 * u, ch - 2.8 * u, NONE, 'Cover card line', { stroke: { c: t.accent, w: Math.max(1.5, 0.15 * u) } });
  const L = 12 * u;
  c.path(x + w / 2 - L / 2, cy + 3 * u, L, L, laurel(L, 6), t.accent, 'Cover laurel');
  const ini = tt(c, (k.brand ?? 'A').replace(/[^A-Za-z]/g, '').slice(0, 1), { x: x + w / 2 - L / 2, y: cy + 4.6 * u, w: L, size: 4.4, face: s.y.h, color: t.accent, name: 'Monogram', align: 'center', lines: 1 });
  void ini;
  block(c, s, { kicker: k.brand, head: k.head, sub: k.sub }, { x: cx + 4 * u, w: cw - 8 * u, y0: cy + 16 * u, y1: cy + ch - 3 * u, anchor: 'middle', align: 'center', hs: 5.6, ss: 2, lines: 3 });
  // inside
  c.newPage('Inside', t.bg);
  folds(c, withAlpha(t.ink, 0.06));
  ({ x, w } = P(c, 0));
  tt(c, k.head2, { x: x + p, y: p, w: w - 2 * p, size: 5, face: s.y.s, color: ak(s), name: 'Welcome script', lines: 1 });
  block(c, s, { head: lb(k, 'welcome', 'Welcome'), sub: k.body }, { x: x + p, w: w - 2 * p, y0: p + 8 * u, y1: H * 0.66, hs: 5, ss: 2.1, lines: 2 });
  pic(c, k, 2, x + p, H * 0.68, w - 2 * p, H * 0.32 - p, { name: 'Inside photo 1' });
  ({ x, w } = P(c, 1));
  y = sec(c, s, lb(k, 'menu', 'Treatments'), x + p, p, w - 2 * p);
  const pr = semi(lb(k, 'prices')).map((r) => r.split('|').map((z) => z.trim()));
  const per = (H - p - y) / Math.max(1, pr.length);
  pr.forEach(([n, v, d], i) => { leader6(c, s, n ?? '', v, d, x + p, y + i * per, w - 2 * p, { size: 2.3, idx: i, acc: ak(s) }); });
  ({ x, w } = P(c, 2));
  c.rect(x, 0, w, H, t.bg2, 'Packages panel');
  pic(c, k, 3, x + p, p, w - 2 * p, H * 0.36, { name: 'Inside photo 2' });
  y = sec(c, s, lb(k, 'pack', 'Packages'), x + p, H * 0.36 + p + 4 * u, w - 2 * p);
  (k.items ?? []).forEach((v, i) => {
    const [h, d] = pair(v);
    const a = tt(c, h, { x: x + p, y, w: w - 2 * p, size: 2.5, face: { ...s.y.b, weight: 700 }, color: t.ink, name: `Package ${i + 1}`, lines: 1 });
    const b = tt(c, d, { x: x + p, y: (a ? a.y + a.h : y) + 0.4 * u, w: w - 2 * p, size: 1.9, face: s.y.b, color: t.muted, name: `Package ${i + 1} text`, lines: 2 });
    y = (b ? b.y + b.h : y) + 2.6 * u;
  });
  btn(c, s, k.cta, x + w / 2, H - p - 7 * u, { anchor: 'center', size: 2.1 });
  end(c, k);
}

/** Corporate: cover with angled photo, about + stats flap, contact + QR back; inside services, process, testimonial. */
export function b6TriCorp(c: Ctx, k: Copy) {
  const s = sf(c, k), { t } = s, { H, u } = c, p = 5 * u;
  c.page.name = 'Outside';
  c.bg(t.bg);
  let { x, w } = P(c, 0);
  let y = sec(c, s, lb(k, 'about', 'About us'), x + p, p, w - 2 * p);
  const ab = tt(c, k.body, { x: x + p, y, w: w - 2 * p, size: 2.1, face: s.y.b, color: t.ink, name: 'About text', lines: 12 });
  y = (ab ? ab.y + ab.h : y) + 5 * u;
  (k.stats ?? []).slice(0, 3).forEach((st, i) => {
    const v = tt(c, st.v, { x: x + p, y, w: w - 2 * p, size: 5.4, face: s.y.h, color: ak(s), name: `Stat ${i + 1}`, lines: 1 });
    const l = tt(c, st.l, { x: x + p, y: (v ? v.y + v.h : y) + 0.2 * u, w: w - 2 * p, size: 1.8, face: s.y.l, color: t.muted, name: `Stat ${i + 1} label`, lines: 1 });
    y = (l ? l.y + l.h : y) + 3 * u;
  });
  ({ x, w } = P(c, 1));
  c.rect(x, 0, w, H, t.ink, 'Back panel');
  const bi = inkOn(t.ink);
  y = sec(c, s, lb(k, 'contact', 'Talk to us'), x + p, p, w - 2 * p, bi);
  y = irows6(c, s, contactRows(k), x + p, y, w - 2 * p, { size: 2.1, col: bi, icol: rd6(t.accent, t.ink, 3), lines: 2 });
  const S = 16 * u;
  c.rect(x + w / 2 - S / 2 - 1.4 * u, H - p - S - 7 * u, S + 2.8 * u, S + 2.8 * u, '#ffffff', 'QR card', { radius: 0.8 * u });
  qr6(c, s, x + w / 2 - S / 2, H - p - S - 5.6 * u, S, undefined, bi);
  tt(c, lb(k, 'qr', 'Scan to book a call'), { x: x + p, y: H - p - 2.6 * u, w: w - 2 * p, size: 1.8, face: s.y.l, color: bi, name: 'QR caption', align: 'center', lines: 1 });
  ({ x, w } = P(c, 2));
  c.rect(x, 0, w, H * 0.5, t.accent, 'Cover block');
  pic(c, k, 0, x, H * 0.3, w, H * 0.42, { name: 'Cover photo', mask: 'M0 .25L1 0V1H0Z' });
  lockup(c, k.brand, x + p, p, inkOn(t.accent), s, { size: 2.2 });
  block(c, s, { kicker: k.kicker, head: k.head, sub: k.sub }, { x: x + p, w: w - 2 * p, y0: H * 0.72, y1: H - p, anchor: 'middle', hs: 5, ss: 2, lines: 3 });
  block(c, s, { head: k.head2 }, { x: x + p, w: w - 2 * p, y0: p + 8 * u, y1: H * 0.3, hs: 4.2, hColor: inkOn(t.accent), lines: 3, bg: t.accent });
  // inside
  c.newPage('Inside', t.bg);
  folds(c, withAlpha(t.ink, 0.06));
  ({ x, w } = P(c, 0));
  y = sec(c, s, lb(k, 'services', 'What we do'), x + p, p, w - 2 * p);
  const ft = semi(lb(k, 'feat')).map((r) => r.split('|').map((z) => z.trim()));
  const per = (H - p - y) / Math.max(1, ft.length);
  ft.forEach(([ic, h, d], i) => {
    const yy = y + i * per, D = 6 * u;
    c.rect(x + p, yy, D, D, withAlpha(t.accent, 0.14), `Service ${i + 1} tile`, { radius: 1 * u });
    c.icon(`lucide:${ic}`, x + p + D * 0.2, yy + D * 0.2, D * 0.6, ak(s), `Service ${i + 1} icon`);
    const a = tt(c, h, { x: x + p + D + 2.4 * u, y: yy, w: w - 2 * p - D - 2.4 * u, size: 2.4, face: { ...s.y.b, weight: 700 }, color: t.ink, name: `Service ${i + 1}`, lines: 1 });
    tt(c, d, { x: x + p + D + 2.4 * u, y: (a ? a.y + a.h : yy) + 0.4 * u, w: w - 2 * p - D - 2.4 * u, size: 1.9, face: s.y.b, color: t.muted, name: `Service ${i + 1} text`, lines: 3 });
  });
  ({ x, w } = P(c, 1));
  c.rect(x, 0, w, H, t.bg2, 'Process panel');
  y = sec(c, s, lb(k, 'process', 'How it works'), x + p, p, w - 2 * p);
  const st = semi(lb(k, 'steps'));
  const sp = (H - p - y) / Math.max(1, st.length);
  c.rect(x + p + 3 * u - 1, y + 3 * u, 2, Math.max(0, sp * (st.length - 1)), withAlpha(t.accent, 0.5), 'Process line');
  st.forEach((v, i) => {
    const yy = y + i * sp, D = 6 * u;
    c.circle(x + p + D / 2, yy + D / 2, D / 2, t.accent, `Step ${i + 1} disc`);
    const n = tt(c, String(i + 1), { x: x + p, y: yy, w: D, size: 2.4, face: { ...s.y.b, weight: 700 }, color: inkOn(t.accent), name: `Step ${i + 1} number`, align: 'center', lines: 1 })!;
    n.y = Math.round((yy + D / 2 - n.h / 2) * 100) / 100;
    const [h, d] = pair(v);
    const a = tt(c, h, { x: x + p + D + 2.4 * u, y: yy + 0.6 * u, w: w - 2 * p - D - 2.4 * u, size: 2.4, face: { ...s.y.b, weight: 700 }, color: t.ink, name: `Step ${i + 1}`, lines: 1 });
    tt(c, d, { x: x + p + D + 2.4 * u, y: (a ? a.y + a.h : yy) + 0.4 * u, w: w - 2 * p - D - 2.4 * u, size: 1.9, face: s.y.b, color: t.muted, name: `Step ${i + 1} text`, lines: 3 });
  });
  ({ x, w } = P(c, 2));
  pic(c, k, 1, x, 0, w, H * 0.42, { name: 'Inside photo' });
  y = H * 0.42 + p;
  const qq = tt(c, k.quote ? `“${k.quote}”` : undefined, { x: x + p, y, w: w - 2 * p, size: 2.9, face: s.y.i ?? s.y.b, color: t.ink, name: 'Testimonial', lines: 6 });
  const au = tt(c, k.author, { x: x + p, y: (qq ? qq.y + qq.h : y) + 1.6 * u, w: w - 2 * p, size: 1.8, face: s.y.l, color: ak(s), name: 'Testimonial author', lines: 2 });
  const by = Math.max((au ? au.y + au.h : y) + 5 * u, H - p - 16 * u);
  c.rect(x + p, by, w - 2 * p, 16 * u, t.accent, 'CTA card', { radius: 1.4 * u });
  tt(c, k.cta, { x: x + p + 3 * u, y: by + 3 * u, w: w - 2 * p - 6 * u, size: 3, face: s.y.h, color: inkOn(t.accent), name: 'CTA', lines: 2 });
  tt(c, k.phone, { x: x + p + 3 * u, y: by + 11 * u, w: w - 2 * p - 6 * u, size: 2, face: { ...s.y.b, weight: 700 }, color: inkOn(t.accent), name: 'CTA phone', lines: 1 });
  end(c, k);
}

/** Modern gradient: mesh cover with big title + chips, glass panels inside with features, pricing and FAQ. */
export function b6TriMod(c: Ctx, k: Copy) {
  const s = sf(c, k), { t } = s, { W, H, u } = c, p = 5 * u;
  const ink = t.dark ? '#ffffff' : t.ink;
  const glass = t.dark ? withAlpha(mix(t.bg, '#000000', 0.3), 0.66) : withAlpha('#ffffff', 0.62);
  const card = (x: number, y: number, w: number, h: number, nm: string) => c.rect(x, y, w, h, glass, nm, { radius: 2.4 * u, stroke: { c: withAlpha('#ffffff', 0.55), w: 2 } });
  const meshBg = () => { c.bg(t.bg); mesh(c, [mix(t.accent, t.bg, 0.35), mix(t.accent2, t.bg, 0.35), mix(t.accent, t.bg2, 0.5), t.bg2], [[0.1, 0.2, 0.4], [0.5, 0.9, 0.45], [0.85, 0.25, 0.42], [0.98, 0.95, 0.3]]); };
  c.page.name = 'Outside';
  meshBg();
  let { x, w } = P(c, 0);
  card(x + p, p, w - 2 * p, H - 2 * p, 'Flap card');
  let y = sec(c, s, lb(k, 'about', 'Why us'), x + p + 3 * u, p + 3 * u, w - 2 * p - 6 * u, ink);
  const ab = tt(c, k.body, { x: x + p + 3 * u, y, w: w - 2 * p - 6 * u, size: 2.1, face: s.y.b, color: ink, name: 'About text', lines: 10 });
  y = (ab ? ab.y + ab.h : y) + 4 * u;
  facts(c, s, (k.stats ?? []).map((z) => [z.l, z.v] as [string, string]), x + p + 3 * u, y, w - 2 * p - 6 * u, { cols: 1, size: 1.8, vSize: 4.4, lab: ink, val: ink, vFace: s.y.h });
  ({ x, w } = P(c, 1));
  card(x + p, p, w - 2 * p, H - 2 * p, 'Back card');
  y = sec(c, s, lb(k, 'contact', 'Say hello'), x + p + 3 * u, p + 3 * u, w - 2 * p - 6 * u, ink);
  irows6(c, s, contactRows(k), x + p + 3 * u, y, w - 2 * p - 6 * u, { size: 2.1, col: ink, icol: ink, lines: 2 });
  const S = 15 * u;
  c.rect(x + w / 2 - S / 2 - 1.2 * u, H - p - S - 8 * u, S + 2.4 * u, S + 2.4 * u, '#ffffff', 'QR card', { radius: 0.8 * u });
  qr6(c, s, x + w / 2 - S / 2, H - p - S - 6.8 * u, S, undefined, ink);
  ({ x, w } = P(c, 2));
  c.circle(x + w * 0.72, H * 0.2, w * 0.2, { t: 'linear', angle: 135, stops: [{ o: 0, c: t.accent2 }, { o: 1, c: t.accent }] }, 'Orb');
  lockup(c, k.brand, x + p, p, ink, s, { size: 2.2 });
  const r = block(c, s, { kicker: k.kicker, head: k.head, sub: k.sub }, { x: x + p, w: w - 2 * p, y0: H * 0.38, y1: H * 0.82, anchor: 'bottom', hs: 7, ss: 2.1, hColor: ink, sColor: ink, kColor: ink, lines: 4 });
  let cx = x + p;
  (k.items ?? []).slice(0, 3).forEach((v, i) => {
    const o = tt(c, v, { x: 0, y: 0, w, size: 1.8, face: s.y.l, color: ink, name: `Chip ${i + 1} text`, lines: 1 })!;
    c.hug(o);
    if (cx + o.w + 3 * u > x + w - p) { c.drop(o); return; }
    const pill = c.rect(cx, r.bottom + 3 * u, o.w + 3 * u, o.h + 1.4 * u, withAlpha('#ffffff', t.dark ? 0.15 : 0.55), `Chip ${i + 1}`, { radius: (o.h + 1.4 * u) / 2, stroke: { c: withAlpha(ink, 0.35), w: 2 } });
    o.x = cx + 1.5 * u; o.y = r.bottom + 3.7 * u; c.front(o); void pill;
    cx += o.w + 4.4 * u;
  });
  // inside
  c.newPage('Inside');
  meshBg();
  const cols = [0, 1, 2].map((i) => P(c, i));
  cols.forEach((pp, i) => card(pp.x + p, p, pp.w - 2 * p, H - 2 * p, `Inside card ${i + 1}`));
  ({ x, w } = cols[0]!);
  y = sec(c, s, lb(k, 'services', 'Features'), x + p + 3 * u, p + 3 * u, w - 2 * p - 6 * u, ink);
  const ft = semi(lb(k, 'feat')).map((z) => z.split('|').map((q) => q.trim()));
  const per = (H - 2 * p - 3 * u - (y - p)) / Math.max(1, ft.length);
  ft.forEach(([ic, h, d], i) => {
    const yy = y + i * per;
    c.icon(`lucide:${ic}`, x + p + 3 * u, yy, 4.6 * u, ink, `Feature ${i + 1} icon`);
    const a = tt(c, h, { x: x + p + 9.6 * u, y: yy, w: w - 2 * p - 12.6 * u, size: 2.3, face: { ...s.y.b, weight: 700 }, color: ink, name: `Feature ${i + 1}`, lines: 1 });
    tt(c, d, { x: x + p + 9.6 * u, y: (a ? a.y + a.h : yy) + 0.4 * u, w: w - 2 * p - 12.6 * u, size: 1.9, face: s.y.b, color: ink, name: `Feature ${i + 1} text`, lines: 3 });
  });
  ({ x, w } = cols[1]!);
  y = sec(c, s, lb(k, 'pricing', 'Plans'), x + p + 3 * u, p + 3 * u, w - 2 * p - 6 * u, ink);
  const pr = semi(lb(k, 'prices')).map((z) => z.split('|').map((q) => q.trim()));
  const ph = (H - 2 * p - 3 * u - (y - p)) / Math.max(1, pr.length);
  pr.forEach(([n, v, d], i) => {
    const yy = y + i * ph, bh = ph - 2.4 * u;
    c.rect(x + p + 3 * u, yy, w - 2 * p - 6 * u, bh, i === 1 ? t.accent : withAlpha('#ffffff', t.dark ? 0.1 : 0.6), `Plan ${i + 1} card`, { radius: 1.6 * u });
    const col = i === 1 ? inkOn(t.accent) : ink;
    tt(c, n, { x: x + p + 5.5 * u, y: yy + 2 * u, w: w * 0.4, size: 2, face: s.y.l, color: col, name: `Plan ${i + 1}`, lines: 1 });
    tt(c, v, { x: x + p + 5.5 * u, y: yy + 5 * u, w: w * 0.5, size: 4.6, face: s.y.h, color: col, name: `Plan ${i + 1} price`, lines: 1 });
    tt(c, d, { x: x + p + 5.5 * u, y: yy + bh - 4.4 * u, w: w - 2 * p - 11 * u, size: 1.8, face: s.y.b, color: col, name: `Plan ${i + 1} note`, lines: 1 });
  });
  ({ x, w } = cols[2]!);
  y = sec(c, s, lb(k, 'faq', 'Good to know'), x + p + 3 * u, p + 3 * u, w - 2 * p - 6 * u, ink);
  semi(lb(k, 'know')).map(pair).forEach(([q, a], i) => {
    const qa = tt(c, q, { x: x + p + 3 * u, y, w: w - 2 * p - 6 * u, size: 2.2, face: { ...s.y.b, weight: 700 }, color: ink, name: `Question ${i + 1}`, lines: 2 });
    const aa = tt(c, a, { x: x + p + 3 * u, y: (qa ? qa.y + qa.h : y) + 0.5 * u, w: w - 2 * p - 6 * u, size: 1.9, face: s.y.b, color: ink, name: `Answer ${i + 1}`, lines: 3 });
    y = (aa ? aa.y + aa.h : y) + 3 * u;
  });
  btn(c, s, k.cta, x + w / 2, H - p - 9 * u, { anchor: 'center', size: 2.1, bg: t.ink, color: inkOn(t.ink) });
  void W;
  end(c, k);
}

/** Education: arch cover photo, flap welcome + quote, back enrol steps; inside course cards, timetable, fees. */
export function b6TriEdu(c: Ctx, k: Copy) {
  const s = sf(c, k), { t } = s, { H, u } = c, p = 5 * u;
  c.page.name = 'Outside';
  c.bg(t.bg);
  let { x, w } = P(c, 0);
  c.rect(x, 0, w, H, t.bg2, 'Flap panel');
  let y = sec(c, s, lb(k, 'about', 'Welcome'), x + p, p, w - 2 * p);
  const ab = tt(c, k.body, { x: x + p, y, w: w - 2 * p, size: 2.1, face: s.y.b, color: t.ink, name: 'Welcome text', lines: 12 });
  y = (ab ? ab.y + ab.h : y) + 5 * u;
  c.path(x + p, y, 5 * u, 4 * u, `M0 ${n1(4 * u)}V${n1(2 * u)}Q0 0 ${n1(2 * u)} 0V${n1(1.2 * u)}Q${n1(1 * u)} ${n1(1.2 * u)} ${n1(1 * u)} ${n1(2 * u)}H${n1(2 * u)}V${n1(4 * u)}ZM${n1(3 * u)} ${n1(4 * u)}V${n1(2 * u)}Q${n1(3 * u)} 0 ${n1(5 * u)} 0V${n1(1.2 * u)}Q${n1(4 * u)} ${n1(1.2 * u)} ${n1(4 * u)} ${n1(2 * u)}H${n1(5 * u)}V${n1(4 * u)}Z`, t.accent, 'Quote mark');
  const q = tt(c, k.quote, { x: x + p, y: y + 6 * u, w: w - 2 * p, size: 2.7, face: s.y.i, color: t.ink, name: 'Quote', lines: 6 });
  tt(c, k.author, { x: x + p, y: (q ? q.y + q.h : y) + 1.6 * u, w: w - 2 * p, size: 1.8, face: s.y.l, color: ak(s, t.bg2), name: 'Quote author', lines: 2 });
  ({ x, w } = P(c, 1));
  y = sec(c, s, lb(k, 'enrol', 'How to enrol'), x + p, p, w - 2 * p);
  semi(lb(k, 'steps')).forEach((v, i) => {
    const D = 5.4 * u;
    c.circle(x + p + D / 2, y + D / 2, D / 2, t.accent, `Enrol ${i + 1} disc`);
    const n = tt(c, String(i + 1), { x: x + p, y, w: D, size: 2.2, face: { ...s.y.b, weight: 700 }, color: inkOn(t.accent), name: `Enrol ${i + 1} number`, align: 'center', lines: 1 })!;
    n.y = Math.round((y + D / 2 - n.h / 2) * 100) / 100;
    const a = tt(c, v, { x: x + p + D + 2 * u, y: y + 0.8 * u, w: w - 2 * p - D - 2 * u, size: 2.1, face: s.y.b, color: t.ink, name: `Enrol ${i + 1}`, lines: 3 });
    y = Math.max(y + D, a ? a.y + a.h : y) + 2.6 * u;
  });
  y = sec(c, s, lb(k, 'contact', 'Contact'), x + p, y + 3 * u, w - 2 * p, undefined, 2.6);
  irows6(c, s, contactRows(k), x + p, y, w - 2 * p, { size: 2, lines: 2 });
  ({ x, w } = P(c, 2));
  const aw = w - 2 * p, ah = H * 0.56;
  c.rect(x, 0, w, H, t.accent, 'Cover colour');
  pic(c, k, 0, x + p, p, aw, ah, { name: 'Cover photo', mask: `M0 1V${((aw / 2) / ah).toFixed(3)}A.5 ${((aw / 2) / ah).toFixed(3)} 0 0 1 1 ${((aw / 2) / ah).toFixed(3)}V1Z` });
  const ia = inkOn(t.accent);
  lockup(c, k.brand, x + p, ah + p + 4 * u, ia, s, { size: 2.1, disc: ia });
  block(c, s, { kicker: k.kicker, head: k.head, sub: k.sub }, { x: x + p, w: w - 2 * p, y0: ah + p + 10 * u, y1: H - p, anchor: 'middle', hs: 5.4, ss: 2, kColor: ia, hColor: ia, sColor: ia, lines: 3, bg: t.accent });
  // inside
  c.newPage('Inside', t.bg);
  folds(c, withAlpha(t.ink, 0.06));
  const cards = (k.items ?? []).map((z) => z.split('|').map((q) => q.trim()));
  const first = cards.slice(0, 3), second = cards.slice(3, 6);
  [first, second].forEach((list, ci) => {
    ({ x, w } = P(c, ci));
    y = sec(c, s, ci ? lb(k, 'inside2', 'More courses') : lb(k, 'inside', 'Our courses'), x + p, p, w - 2 * p);
    const per = (H - p - y) / Math.max(1, list.length);
    list.forEach(([h, d, meta], i) => {
      const yy = y + i * per, bh = per - 2.4 * u;
      c.rect(x + p, yy, w - 2 * p, bh, i % 2 ? t.surface : withAlpha(t.accent, 0.1), `Course ${ci * 3 + i + 1} card`, { radius: 1.4 * u });
      c.rect(x + p, yy, 1 * u, bh, t.accent, `Course ${ci * 3 + i + 1} bar`);
      const cb = i % 2 ? t.surface : mix(t.accent, t.bg, 0.9);
      const a = tt(c, h, { x: x + p + 3.4 * u, y: yy + 2 * u, w: w - 2 * p - 5 * u, size: 2.6, face: { ...s.y.b, weight: 700 }, color: rd6(t.ink, cb), name: `Course ${ci * 3 + i + 1}`, lines: 1 });
      tt(c, d, { x: x + p + 3.4 * u, y: (a ? a.y + a.h : yy) + 0.5 * u, w: w - 2 * p - 5 * u, size: 1.9, face: s.y.b, color: rd6(t.muted, cb), name: `Course ${ci * 3 + i + 1} text`, lines: 3, maxH: bh - 9 * u });
      tt(c, meta, { x: x + p + 3.4 * u, y: yy + bh - 3.8 * u, w: w - 2 * p - 5 * u, size: 1.8, face: s.y.l, color: rd6(ak(s, cb), cb), name: `Course ${ci * 3 + i + 1} meta`, lines: 1 });
    });
  });
  ({ x, w } = P(c, 2));
  c.rect(x, 0, w, H, t.bg2, 'Timetable panel');
  y = sec(c, s, lb(k, 'table', 'Term dates'), x + p, p, w - 2 * p);
  y = hoursT(c, s, semi(lb(k, 'hours')).map(pair), x + p, y, w - 2 * p, t.ink, 2.1);
  y = sec(c, s, lb(k, 'fees', 'Fees'), x + p, y + 4 * u, w - 2 * p, undefined, 2.8);
  const fe = tt(c, k.price, { x: x + p, y, w: w - 2 * p, size: 6, face: s.y.h, color: ak(s, t.bg2), name: 'Fee', lines: 1 });
  tt(c, k.note, { x: x + p, y: (fe ? fe.y + fe.h : y) + 0.6 * u, w: w - 2 * p, size: 1.9, face: s.y.b, color: t.muted, name: 'Fee note', lines: 3 });
  btn(c, s, k.cta, x + w / 2, H - p - 8 * u, { anchor: 'center', size: 2.2 });
  end(c, k);
}

/** Travel: full-bleed cover with title, flap highlights, back booking; inside itinerary route across panels, inclusions. */
export function b6TriTour(c: Ctx, k: Copy) {
  const s = sf(c, k), { t } = s, { W, H, u } = c, p = 5 * u;
  c.page.name = 'Outside';
  c.bg(t.bg);
  let { x, w } = P(c, 0);
  pic(c, k, 1, x, 0, w, H * 0.5, { name: 'Flap photo' });
  let y = sec(c, s, lb(k, 'about', 'Highlights'), x + p, H * 0.5 + p, w - 2 * p);
  (k.items ?? []).forEach((v, i) => {
    c.icon('lucide:check', x + p, y + 0.2 * u, 2.8 * u, ak(s), `Highlight ${i + 1} icon`);
    const a = tt(c, v, { x: x + p + 4 * u, y, w: w - 2 * p - 4 * u, size: 2.1, face: s.y.b, color: t.ink, name: `Highlight ${i + 1}`, lines: 2 });
    y = (a ? a.y + a.h : y) + 1.6 * u;
  });
  ({ x, w } = P(c, 1));
  c.rect(x, 0, w, H, t.bg2, 'Back panel');
  y = sec(c, s, lb(k, 'contact', 'Book your place'), x + p, p, w - 2 * p);
  y = irows6(c, s, contactRows(k), x + p, y, w - 2 * p, { size: 2.1, lines: 2 });
  const ft = tt(c, lb(k, 'small', ''), { x: x + p, y: y + 4 * u, w: w - 2 * p, size: 1.7, face: s.y.b, color: t.muted, name: 'Small print', lines: 8 });
  void ft;
  lockup(c, k.brand, x + p, H - p - 5 * u, t.ink, s, { size: 2.2 });
  ({ x, w } = P(c, 2));
  pic(c, k, 0, x, 0, w, H, { name: 'Cover photo' });
  scrim(c, x, H * 0.35, w, H * 0.65, '#000000', 0.82, 'up', 'Cover shade');
  scrim(c, x, 0, w, H * 0.22, '#000000', 0.75, 'down', 'Cover top shade');
  tt(c, k.brand, { x: x + p, y: p, w: w - 2 * p, size: 2, face: s.y.l, color: '#ffffff', name: 'Brand', lines: 1 });
  block(c, s, { kicker: k.kicker, head: k.head, sub: k.sub }, { x: x + p, w: w - 2 * p, y0: H * 0.5, y1: H - p - 8 * u, anchor: 'bottom', hs: 6.4, ss: 2.1, kColor: '#ffffff', hColor: '#ffffff', sColor: '#ffffff', lines: 3 });
  tt(c, [k.date, k.price].filter(Boolean).join('  ·  '), { x: x + p, y: H - p - 3 * u, w: w - 2 * p, size: 2.1, face: { ...s.y.b, weight: 700 }, color: '#ffffff', name: 'Dates and price', lines: 1 });
  // inside
  c.newPage('Inside', t.bg);
  grain(c, t.ink, 1200, 0.04);
  const days = semi(lb(k, 'days')).map(pair);
  const n = days.length;
  const ry = H * 0.3;
  let d = '';
  for (let xx = p; xx < W - p; xx += 2.4 * u) d += `M${n1(xx)} ${n1(Math.sin(xx / W * Math.PI * 3) * 3 * u + 4 * u)}h${n1(1.4 * u)}v${n1(Math.max(2, 0.3 * u))}h${n1(-1.4 * u)}Z`;
  c.path(0, ry - 4 * u, W, 8 * u, d, t.accent, 'Route');
  tt(c, lb(k, 'inside', 'Your journey'), { x: p, y: p, w: W / 3 - 2 * p, size: 4.4, face: s.y.h, color: t.ink, name: 'Itinerary title', lines: 1 });
  tt(c, k.head2, { x: W / 3 + p, y: p + 0.6 * u, w: W * 2 / 3 - 2 * p, size: 3.6, face: s.y.s, color: ak(s), name: 'Script line', align: 'right', lines: 1 });
  const cw = (W - 2 * p) / Math.max(1, n);
  days.forEach(([h, txt], i) => {
    const cx = p + cw * (i + 0.5), cy = ry + Math.sin(cx / W * Math.PI * 3) * 3 * u;
    c.circle(cx, cy, 2.2 * u, t.surface, `Stop ${i + 1}`, { stroke: { c: t.accent, w: 0.5 * u } });
    tt(c, `Day ${i + 1}`, { x: cx - cw / 2 + 1 * u, y: ry - 12 * u, w: cw - 2 * u, size: 1.9, face: s.y.l, color: ak(s), name: `Day ${i + 1} label`, align: 'center', lines: 1 });
    const a = tt(c, h, { x: cx - cw / 2 + 1 * u, y: ry + 6 * u, w: cw - 2 * u, size: 2.4, face: { ...s.y.b, weight: 700 }, color: t.ink, name: `Day ${i + 1}`, align: 'center', lines: 2 });
    tt(c, txt, { x: cx - cw / 2 + 1 * u, y: (a ? a.y + a.h : ry) + 0.6 * u, w: cw - 2 * u, size: 1.8, face: s.y.b, color: t.muted, name: `Day ${i + 1} text`, align: 'center', lines: 4 });
  });
  const py = H * 0.62, ph = H - py - p;
  pic(c, k, 2, p, py, W / 3 - 1.5 * p, ph, { name: 'Inside photo 1', radius: 1 * u });
  pic(c, k, 3, W / 3 + p * 0.5, py, W / 3 - p, ph, { name: 'Inside photo 2', radius: 1 * u });
  ({ x, w } = P(c, 2));
  c.rect(x + p * 0.5, py, w - 1.5 * p, ph, t.accent, 'Inclusions card', { radius: 1 * u });
  const ia = inkOn(t.accent);
  y = sec(c, s, lb(k, 'incl', 'Included'), x + p * 0.5 + 3 * u, py + 3 * u, w - 1.5 * p - 6 * u, ia, 2.8);
  semi(lb(k, 'incl_list')).forEach((v, i) => {
    const a = tt(c, `·  ${v}`, { x: x + p * 0.5 + 3 * u, y, w: w - 1.5 * p - 6 * u, size: 1.9, face: s.y.b, color: ia, name: `Included ${i + 1}`, lines: 1 });
    y = (a ? a.y + a.h : y) + 0.6 * u;
  });
  end(c, k);
}

/* ---------------- bi-fold A4 (4 pages) ---------------- */

/** Annual impact: big year cover with photo, letter + stats, programmes grid + bars, back contact. */
export function b6BiAnnual(c: Ctx, k: Copy) {
  const s = sf(c, k), { t } = s, { W, H, u } = c, g = gp(c, 8);
  c.page.name = 'Cover';
  c.bg(t.accent);
  const ia = inkOn(t.accent);
  pic(c, k, 0, 0, H * 0.44, W, H * 0.56, { name: 'Cover photo', mask: 'M0 .12L1 0V1H0Z' });
  lockup(c, k.brand, g.M, g.M, ia, s, { size: 2.4, disc: ia });
  const yr = tt(c, lb(k, 'year', '2027'), { x: g.M, y: g.M + 8 * u, w: g.w, size: 26, face: s.y.h, color: ia, name: 'Year', lines: 1 });
  block(c, s, { kicker: k.kicker, head: k.head }, { x: g.M, w: g.w * 0.8, y0: (yr ? yr.y + yr.h : g.M) + 2 * u, y1: H * 0.44, hs: 6, kColor: ia, hColor: ia, lines: 3, bg: t.accent });
  // page 2
  c.newPage('Inside left', t.bg);
  let y = sec(c, s, lb(k, 'letter', 'A note from our director'), g.M, g.M, g.w);
  const bd0 = tt(c, k.body, { x: g.M, y, w: g.w, size: 3.1, face: s.y.b, color: t.ink, name: 'Letter', lines: 16 });
  y = (bd0 ? bd0.y + bd0.h : y) + 3 * u;
  const sg = tt(c, k.name, { x: g.M, y, w: g.w * 0.6, size: 6, face: s.y.s, color: ak(s), name: 'Signature', lines: 1 });
  const rl = tt(c, k.role, { x: g.M, y: (sg ? sg.y + sg.h : y) + 0.4 * u, w: g.w, size: 1.9, face: s.y.l, color: t.muted, name: 'Signature role', lines: 1 });
  const st = (k.stats ?? []).slice(0, 4);
  const sy = H - g.M - 30 * u, sw = g.w / 2;
  const py0 = (rl ? rl.y + rl.h : y) + 5 * u;
  if (sy - 4 * u - py0 > 20 * u) pic(c, k, 1, g.M, py0, g.w, sy - 4 * u - py0, { name: 'Letter photo', radius: 1.2 * u });
  st.forEach((x0, i) => {
    const xx = g.M + (i % 2) * sw, yy = sy + Math.floor(i / 2) * 15 * u;
    c.rect(xx, yy, sw - 2 * u, 13 * u, i % 3 === 0 ? t.accent : t.bg2, `Stat ${i + 1} tile`, { radius: 1.2 * u });
    const col = i % 3 === 0 ? inkOn(t.accent) : t.ink;
    tt(c, x0.v, { x: xx + 2.4 * u, y: yy + 1.6 * u, w: sw - 6 * u, size: 5, face: s.y.h, color: col, name: `Stat ${i + 1}`, lines: 1 });
    tt(c, x0.l, { x: xx + 2.4 * u, y: yy + 8.4 * u, w: sw - 6 * u, size: 1.8, face: s.y.l, color: col, name: `Stat ${i + 1} label`, lines: 1 });
  });
  // page 3
  c.newPage('Inside right', t.bg);
  y = sec(c, s, lb(k, 'inside', 'Our programmes'), g.M, g.M, g.w);
  const ft = semi(lb(k, 'feat')).map((z) => z.split('|').map((q) => q.trim()));
  const cw = (g.w - 3 * u) / 2, ch = 21 * u;
  ft.slice(0, 4).forEach(([ic, h, d], i) => {
    const xx = g.M + (i % 2) * (cw + 3 * u), yy = y + Math.floor(i / 2) * (ch + 3 * u);
    c.rect(xx, yy, cw, ch, t.surface, `Programme ${i + 1} card`, { radius: 1.4 * u, stroke: { c: t.line, w: 2 } });
    c.icon(`lucide:${ic}`, xx + 2.4 * u, yy + 2.4 * u, 4.4 * u, ak(s, t.surface), `Programme ${i + 1} icon`);
    const a = tt(c, h, { x: xx + 2.4 * u, y: yy + 8 * u, w: cw - 4.8 * u, size: 2.5, face: { ...s.y.b, weight: 700 }, color: t.ink, name: `Programme ${i + 1}`, lines: 1 });
    tt(c, d, { x: xx + 2.4 * u, y: (a ? a.y + a.h : yy) + 0.5 * u, w: cw - 4.8 * u, size: 1.8, face: s.y.b, color: t.muted, name: `Programme ${i + 1} text`, lines: 3 });
  });
  y += 2 * (ch + 3 * u) + 3 * u;
  y = sec(c, s, lb(k, 'chart', 'Growth'), g.M, y, g.w, undefined, 2.8);
  const bars = semi(lb(k, 'bars')).map(pair);
  const mxv = Math.max(1, ...bars.map(([, v]) => Number(v) || 0));
  const bh = H - g.M - 6 * u - y, bw = g.w / Math.max(1, bars.length);
  bars.forEach(([l, v], i) => {
    const hh = (bh - 6 * u) * ((Number(v) || 0) / mxv);
    c.rect(g.M + i * bw + bw * 0.18, y + bh - hh, bw * 0.64, hh, i === bars.length - 1 ? t.accent : mix(t.accent, t.bg, 0.55), `Bar ${i + 1}`, { radius: 0.6 * u });
    tt(c, v, { x: g.M + i * bw, y: y + bh - hh - 3.4 * u, w: bw, size: 1.9, face: { ...s.y.b, weight: 700 }, color: t.ink, name: `Bar ${i + 1} value`, align: 'center', lines: 1 });
    tt(c, l, { x: g.M + i * bw, y: y + bh + 1 * u, w: bw, size: 1.8, face: s.y.l, color: t.muted, name: `Bar ${i + 1} label`, align: 'center', lines: 1 });
  });
  // page 4
  c.newPage('Back', t.ink);
  const bi = inkOn(t.ink);
  y = sec(c, s, lb(k, 'contact', 'Get involved'), g.M, g.M, g.w, bi, 4);
  const sb = tt(c, k.sub, { x: g.M, y, w: g.w, size: 3.4, face: s.y.b, color: bi, name: 'Back text', lines: 6 });
  y = irows6(c, s, contactRows(k), g.M, (sb ? sb.y + sb.h : y) + 6 * u, g.w, { size: 3, col: bi, icol: rd6(t.accent, t.ink, 3), lines: 2 });
  const S = 22 * u;
  const qy = H - g.M - S - 9 * u;
  if (qy - 5 * u - (y + 3 * u) > 20 * u) pic(c, k, 2, g.M, y + 3 * u, g.w, qy - 5 * u - (y + 3 * u), { name: 'Back photo', radius: 1.2 * u });
  c.rect(W / 2 - S / 2 - 1.6 * u, H - g.M - S - 9 * u, S + 3.2 * u, S + 3.2 * u, '#ffffff', 'QR card', { radius: 1 * u });
  qr6(c, s, W / 2 - S / 2, H - g.M - S - 7.4 * u, S, undefined, bi);
  btn(c, s, k.cta, W / 2, H - g.M - 3.6 * u, { anchor: 'center', size: 2.2 });
  end(c, k);
}

/** Editorial magazine: masthead cover photo, feature story with drop cap + pull quote, photo grid + features, back map. */
export function b6BiMag(c: Ctx, k: Copy) {
  const s = sf(c, k), { t } = s, { W, H, u } = c, g = gp(c, 8);
  c.page.name = 'Cover';
  c.bg(t.bg);
  pic(c, k, 0, 0, 0, W, H, { name: 'Cover photo' });
  scrim(c, 0, 0, W, H * 0.24, '#000000', 0.65, 'down', 'Top shade');
  scrim(c, 0, H * 0.5, W, H * 0.5, '#000000', 0.85, 'up', 'Bottom shade');
  tt(c, k.brand, { x: g.M, y: g.M * 0.8, w: g.w, size: 10, face: s.y.h, color: '#ffffff', name: 'Masthead', align: 'center', lines: 1, ls: 0.06 });
  block(c, s, { kicker: k.kicker, head: k.head, sub: k.sub }, { x: g.M, w: g.w, y0: H * 0.56, y1: H - g.M, anchor: 'bottom', hs: 8, ss: 2.6, italicHead: true, kColor: '#ffffff', hColor: '#ffffff', sColor: '#ffffff', lines: 3 });
  // page 2
  c.newPage('Story', t.bg);
  grain(c, t.ink, 1000, 0.04);
  tt(c, k.head2, { x: g.M, y: g.M, w: g.w, size: 2, face: s.y.l, color: ak(s), name: 'Section kicker', lines: 1 });
  const r = block(c, s, { head: lb(k, 'story', 'The story') }, { x: g.M, w: g.w, y0: g.M + 5 * u, y1: H * 0.24, hs: 7, lines: 2 });
  const body = k.body ?? '';
  const cap = body.slice(0, 1), rest = body.slice(1);
  const dc = tt(c, cap, { x: g.M, y: r.bottom + 4 * u, w: 10 * u, size: 9, face: s.y.h, color: ak(s), name: 'Drop cap', lines: 1 });
  if (dc) c.overlapOk.add(dc.id);
  const colW = (g.w - 4 * u) / 2;
  const b1 = tt(c, rest, { x: g.M + (dc ? 9 * u : 0), y: r.bottom + 4.4 * u, w: colW - (dc ? 9 * u : 0), size: 2.9, face: s.y.b, color: t.ink, name: 'Story text', lines: 24, maxH: H * 0.62 });
  void b1;
  const qx = g.M + colW + 4 * u;
  c.rect(qx, r.bottom + 4 * u, Math.max(2, 0.5 * u), 30 * u, t.accent, 'Pull quote rule');
  const pq = tt(c, k.quote, { x: qx + 3 * u, y: r.bottom + 4 * u, w: colW - 3 * u, size: 4.6, face: s.y.i, color: t.ink, name: 'Pull quote', lines: 6 });
  tt(c, k.author, { x: qx + 3 * u, y: (pq ? pq.y + pq.h : r.bottom) + 1.6 * u, w: colW - 3 * u, size: 1.8, face: s.y.l, color: ak(s), name: 'Pull quote author', lines: 2 });
  pic(c, k, 1, qx, H * 0.48, colW, H * 0.52 - g.M, { name: 'Story photo' });
  // page 3
  c.newPage('Features', t.bg);
  const gh = H * 0.5;
  pic(c, k, 2, 0, 0, W * 0.6, gh, { name: 'Grid photo 1' });
  pic(c, k, 3, W * 0.6 + 1 * u, 0, W * 0.4 - 1 * u, gh / 2 - 0.5 * u, { name: 'Grid photo 2' });
  pic(c, k, 1, W * 0.6 + 1 * u, gh / 2 + 0.5 * u, W * 0.4 - 1 * u, gh / 2 - 0.5 * u, { name: 'Grid photo 3' });
  let y = sec(c, s, lb(k, 'inside', 'What you will find'), g.M, gh + 5 * u, g.w);
  const ft = semi(lb(k, 'feat')).map((z) => z.split('|').map((q) => q.trim()));
  const cw = g.w / 2;
  ft.slice(0, 6).forEach(([ic, h, d], i) => {
    const xx = g.M + (i % 2) * cw, yy = y + Math.floor(i / 2) * 11 * u;
    c.icon(`lucide:${ic}`, xx, yy, 4 * u, ak(s), `Feature ${i + 1} icon`);
    const a = tt(c, h, { x: xx + 6 * u, y: yy, w: cw - 8 * u, size: 2.3, face: { ...s.y.b, weight: 700 }, color: t.ink, name: `Feature ${i + 1}`, lines: 1 });
    tt(c, d, { x: xx + 6 * u, y: (a ? a.y + a.h : yy) + 0.4 * u, w: cw - 8 * u, size: 1.8, face: s.y.b, color: t.muted, name: `Feature ${i + 1} text`, lines: 2 });
  });
  // page 4
  c.newPage('Back', t.bg2);
  y = sec(c, s, lb(k, 'contact', 'Find us'), g.M, g.M, g.w, undefined, 4);
  y = irows6(c, s, contactRows(k), g.M, y, g.w, { size: 3, lines: 2 });
  const mh = H * 0.42, my = H - g.M - mh - 10 * u;
  c.rect(g.M, my, g.w, mh, mix(t.bg2, t.bg, 0.5), 'Map', { radius: 1 * u });
  c.path(g.M, my, g.w, mh, dots(g.w, mh, 3 * u, 0.25 * u), withAlpha(t.ink, 0.15), 'Map dots');
  c.path(g.M, my + mh * 0.5, g.w, 3 * u, `M0 ${n1(1.5 * u)}C${n1(g.w * 0.3)} ${n1(-4 * u)} ${n1(g.w * 0.6)} ${n1(7 * u)} ${n1(g.w)} 0V${n1(1.2 * u)}C${n1(g.w * 0.6)} ${n1(8.2 * u)} ${n1(g.w * 0.3)} ${n1(-2.8 * u)} 0 ${n1(2.7 * u)}Z`, withAlpha(t.ink, 0.35), 'Map road');
  c.path(g.M + g.w * 0.55 - 3 * u, my + mh * 0.36, 6 * u, 8 * u, `M${n1(3 * u)} ${n1(8 * u)}C${n1(3 * u)} ${n1(8 * u)} 0 ${n1(4.6 * u)} 0 ${n1(3 * u)}A${n1(3 * u)} ${n1(3 * u)} 0 1 1 ${n1(6 * u)} ${n1(3 * u)}C${n1(6 * u)} ${n1(4.6 * u)} ${n1(3 * u)} ${n1(8 * u)} ${n1(3 * u)} ${n1(8 * u)}Z`, t.accent, 'Map pin');
  c.circle(g.M + g.w * 0.55, my + mh * 0.36 + 3 * u, 1.1 * u, t.surface, 'Map pin dot');
  btn(c, s, k.cta, W / 2, H - g.M - 6 * u, { anchor: 'center', size: 2.2 });
  end(c, k);
}

/* ---------------- DL (front + back) ---------------- */

/** DL card: bold front with photo + colour band + title; back with price list, contact and QR. */
export function b6DLCard(c: Ctx, k: Copy) {
  const s = sf(c, k), { t } = s, { W, H, u } = c, g = gp(c, 7);
  c.page.name = 'Front';
  c.bg(t.accent);
  const ia = inkOn(t.accent);
  pic(c, k, 0, 0, 0, W, H * 0.52, { name: 'Front photo', mask: 'M0 0H1V.86Q.5 1.04 0 .86Z' });
  lockup(c, k.brand, g.M, H * 0.56, ia, s, { size: 3, disc: ia });
  block(c, s, { kicker: k.kicker, head: k.head, sub: k.sub }, { x: g.M, w: g.w, y0: H * 0.62, y1: H - g.M - 10 * u, anchor: 'middle', hs: 11, ss: 3.2, kColor: ia, hColor: ia, sColor: ia, lines: 4, bg: t.accent });
  tt(c, k.web, { x: g.M, y: H - g.M - 3.6 * u, w: g.w, size: 2.8, face: s.y.l, color: ia, name: 'Website', lines: 1 });
  c.newPage('Back', t.bg);
  let y = sec(c, s, lb(k, 'menu', 'Prices'), g.M, g.M, g.w, undefined, 5);
  const pr = semi(lb(k, 'prices')).map((r) => r.split('|').map((z) => z.trim()));
  const per = Math.min(22 * u, (H * 0.6 - y) / Math.max(1, pr.length));
  pr.forEach(([n, v, d], i) => { leader6(c, s, n ?? '', v, d, g.M, y + i * per, g.w, { size: 3.8, idx: i, acc: ak(s) }); });
  y = H * 0.64;
  c.rect(0, y, W, H - y, t.bg2, 'Contact panel');
  y = irows6(c, s, contactRows(k), g.M, y + 5 * u, g.w, { size: 3, lines: 2 });
  const S = 22 * u;
  c.rect(W / 2 - S / 2 - 1.6 * u, H - g.M - S - 3.2 * u, S + 3.2 * u, S + 3.2 * u, '#ffffff', 'QR card', { radius: 1 * u });
  qr6(c, s, W / 2 - S / 2, H - g.M - S - 1.6 * u, S, undefined, t.ink);
  end(c, k);
}

void [hair, vhair, sprig, circ, fu];
