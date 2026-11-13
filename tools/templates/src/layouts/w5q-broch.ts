/**
 * W5-Q brochures: tri-fold (A4 landscape, outside + inside pages, panels ordered flap | back | cover and
 * left | middle | right), bi-fold A4 (4 pages: cover, inside left, inside right, back) and DL (front + back).
 * Copy: brand, kicker, head, sub, body, quote, author, items, stats, cta, phone, email, web, place, name, role;
 * labels: photo, hours ("Mon–Fri|8–6;Sat|9–1"), prices ("Name|$9|note;…"), steps ("a;b;c"), know ("a;b"),
 * rows ("Mon|Class|6 pm;…"), bars ("2024|40;…"), about, services, contact, ini.
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  th, T, vs, box, outline, hr, vr, lab, on, mix, frame, vmid, withAlpha, sp,
  bigWord, dfc, fz, hint, qr, mg, rows, ic, btn, irows, detailRows, MASK, statsRow, fitFeatures, secHead, leaders,
  streetMap, planD, wavesD, brandLockup, mark, fitList, snap, settle, type Th,
} from './w5q-kit.ts';
import { lin } from '../kit.ts';

const semi = (s?: string) => (s ?? '').split(';').map((x) => x.trim()).filter(Boolean);
/** Hours table rows "Day|time;…" → returns bottom. */
function hours(c: Ctx, k: Copy, t: Th, x: number, y: number, w: number, size: number) {
  let yy = y;
  semi(lab(k, 'hours')).forEach((r, i) => {
    const [d, h] = sp(r);
    const a = T(c, d, x, yy, w * 0.55, size, t.ink, { name: `Hours ${i + 1} day`, face: t.bf, lines: 1 });
    T(c, h, x + w * 0.5, yy, w * 0.5, size, t.ink, { name: `Hours ${i + 1}`, face: { ...t.bf, weight: 700 }, lines: 1, align: 'right' });
    yy = a.y + a.h + size * 0.35;
    hr(c, x, yy, w, t.line, Math.max(2, 0.1 * c.u), `Hours line ${i + 1}`);
    yy += size * 0.45;
  });
  return yy;
}
const P = (c: Ctx, i: number) => ({ x: (i * c.W) / 3, w: c.W / 3 });
const fold = (c: Ctx, col: string) => { for (const i of [1, 2]) vr(c, (i * c.W) / 3, 0, c.H, col, Math.max(2, 0.08 * c.u), `Fold guide ${i}`); };

/* 1. Tri-fold photo: cover photo with colour band, about + quote flap, contact back with map; inside welcome/stats, services, prices + CTA. */
export function q5BroTriPhoto(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, H = c.H, p = 5 * u;
  c.page.name = 'Outside';
  // flap
  let { x, w } = P(c, 0);
  frame(c, x + p, p, w - 2 * p, H * 0.36, 'rounded', hint(k, 1), { name: 'Flap photo', radius: 2 * u });
  const ah = secHead(c, lab(k, 'about', 'About us'), x + p, p + H * 0.36 + 4 * u, w - 2 * p, fz(c, 3 * u), t.acc, t.line, t.lf, 'About title');
  const qh = k.quote ? H * 0.24 : 0;
  T(c, k.body, x + p, ah.y + ah.h + 2.4 * u, w - 2 * p, fz(c, 2.4 * u), t.ink, { name: 'About text', face: t.bf, maxH: H - p - qh - (ah.y + ah.h + 4 * u), lineH: 1.5 });
  if (k.quote) {
    box(c, x + p, H - p - qh + 2 * u, w - 2 * p, qh - 2 * u, c.pal.bg2, 'Quote card', 2 * u);
    const qt = th(c, k, c.pal.bg2);
    vs(c, x + p + 3 * u, w - 2 * p - 6 * u, H - p - qh + 4 * u, H - p - 2 * u, [
      { s: `“${k.quote}”`, size: fz(c, 3 * u), color: qt.ink, face: { ...dfc(k, t), italic: true }, name: 'Quote', lines: 5 },
      { s: k.author, size: fz(c, 2 * u), color: qt.acc, face: t.lf, name: 'Quote author', lines: 1, gap: 1 },
    ], { anchor: 'middle' });
  }
  // back
  ({ x, w } = P(c, 1));
  const ct = secHead(c, lab(k, 'contact', 'Get in touch'), x + p, p, w - 2 * p, fz(c, 3 * u), t.acc, t.line, t.lf, 'Contact title');
  let y = irows(c, detailRows(k, ['phone', 'email', 'web', 'place']), x + p, ct.y + ct.h + 3 * u, w - 2 * p, fz(c, 2.4 * u), t.ink, t.acc, { lines: 2, face: t.bf, gap: 1.2 * u });
  if (lab(k, 'hours')) { const hh = secHead(c, 'Opening hours', x + p, y + 4 * u, w - 2 * p, fz(c, 2.6 * u), t.acc, t.line, t.lf, 'Hours title'); y = hours(c, k, t, x + p, hh.y + hh.h + 2 * u, w - 2 * p, fz(c, 2.3 * u)); }
  const mh = Math.min(H - p - y - 4 * u, H * 0.34);
  const land = mix(c.pal.bg2, c.pal.bg, 0.2);
  if (mh > 20 * u) streetMap(c, x + p, H - p - mh, w - 2 * p, mh, { land, block: mix(land, t.ink, 0.1), road: c.pal.surface, water: mix('#7cc4e8', land, 0.35), park: mix('#8fc48a', land, 0.3), pin: t.fill, pinInk: t.onFill }, { label: k.brand?.split(' ')[0] });
  // cover
  ({ x, w } = P(c, 2));
  frame(c, x, 0, w, H * 0.62, 'rect', hint(k, 0), { name: 'Cover photo' });
  box(c, x, H * 0.62, w, H * 0.38, t.fill, 'Cover band');
  mark(c, x + p, H * 0.62 + 4 * u, 4 * u, t.onFill, Number(lab(k, 'mark', '0')));
  vmid(T(c, k.brand, x + p + 5.4 * u, 0, w - 2 * p - 5.4 * u, fz(c, 2.5 * u), t.onFill, { name: 'Brand name', face: t.lf, lines: 1 }), H * 0.62 + 6 * u);
  vs(c, x + p, w - 2 * p, H * 0.62 + 11 * u, H - p, [
    { s: k.head, size: 6.5 * u, color: t.onFill, face: dfc(k, t), name: 'Cover headline', lines: 3, lineH: 1.0 },
    { s: k.sub, size: fz(c, 2.6 * u), color: t.onFill, face: t.bf, name: 'Cover subhead', lines: 3, gap: 1.4 },
  ], { anchor: 'middle' });
  // inside
  c.newPage('Inside');
  fold(c, t.line);
  ({ x, w } = P(c, 0));
  const hd = vs(c, x + p, w - 2 * p, p, H * 0.55, [
    { s: k.kicker, size: fz(c, 2.4 * u), color: t.acc, face: t.lf, name: 'Welcome kicker', lines: 1 },
    { s: lab(k, 'welcome', 'Welcome'), size: 6 * u, color: t.ink, face: dfc(k, t), name: 'Welcome title', lines: 2, gap: 1 },
    { s: k.sub, size: fz(c, 2.5 * u), color: t.mut, face: t.bf, name: 'Welcome text', lines: 6, gap: 1.6 },
  ], { anchor: 'top' });
  const st = k.stats ?? [];
  const sh = (H - p - hd.bottom - 6 * u) / Math.max(1, st.length);
  st.forEach((s, i) => {
    const yy = hd.bottom + 6 * u + i * sh;
    hr(c, x + p, yy, w - 2 * p, t.line, Math.max(2, 0.12 * u), `Stat ${i + 1} rule`);
    const v = bigWord(c, s.v, x + p, yy + 1.5 * u, w * 0.5, Math.min(sh * 0.6, 9 * u), t.acc, dfc(k, t), { align: 'left', name: `Stat ${i + 1} value` });
    const l = T(c, s.l, x + p + w * 0.5, 0, w * 0.5 - 2 * p, fz(c, 2.3 * u), t.ink, { name: `Stat ${i + 1} label`, face: t.bf, lines: 3 });
    vmid(l, v.y + v.h / 2);
  });
  ({ x, w } = P(c, 1));
  box(c, x, 0, w, H, c.pal.bg2, 'Services panel');
  const tt = th(c, k, c.pal.bg2);
  const sv = secHead(c, lab(k, 'services', 'What we do'), x + p, p, w - 2 * p, fz(c, 3 * u), tt.acc, tt.line, t.lf, 'Services title');
  fitFeatures(c, k.items ?? [], x + p, sv.y + sv.h + 4 * u, H - p, w - 2 * p, 2, { size: fz(c, 2.5 * u), ink: tt.ink, mut: tt.mut, icol: t.fill, face: { ...t.hf }, bf: t.bf, gapY: 4 * u, lines: 3 });
  ({ x, w } = P(c, 2));
  const pr = secHead(c, lab(k, 'pricesTitle', 'Prices'), x + p, p, w - 2 * p, fz(c, 3 * u), t.acc, t.line, t.lf, 'Prices title');
  const cH = H * 0.3;
  leaders(c, semi(lab(k, 'prices')), x + p, w - 2 * p, pr.y + pr.h + 3 * u, H - p - cH - 4 * u, fz(c, 2.6 * u), { ink: t.ink, mut: t.mut, acc: t.acc, face: { ...t.hf }, bf: t.bf, gap: 2 * u });
  box(c, x + p, H - p - cH, w - 2 * p, cH, t.fill, 'CTA box', 2 * u);
  vs(c, x + p + 3 * u, w - 2 * p - 6 * u, H - p - cH + 3 * u, H - p - 3 * u, [
    { s: k.cta, size: 4.5 * u, color: t.onFill, face: dfc(k, t), name: 'Call to action', lines: 3 },
    { s: k.phone, size: fz(c, 2.8 * u), color: t.onFill, face: { ...t.bf, weight: 700 }, name: 'CTA phone', lines: 1, gap: 1.4 },
    { s: k.web, size: fz(c, 2.3 * u), color: t.onFill, face: t.bf, name: 'CTA website', lines: 1, gap: 0.4 },
  ], { anchor: 'middle' });
}

/* 2. Tri-fold route: wave cover, good-to-know flap, price/QR back; inside a dashed route across all panels with day stops. items "Day 1|Title|Text". */
export function q5BroTriRoute(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H, p = 5 * u;
  c.page.name = 'Outside';
  let { x, w } = P(c, 0);
  const d = w * 0.62;
  frame(c, x + (w - d) / 2, p, d, d, 'circle', hint(k, 1), { name: 'Flap photo' });
  const kh = secHead(c, lab(k, 'knowTitle', 'Good to know'), x + p, p + d + 4 * u, w - 2 * p, fz(c, 3 * u), t.acc, t.line, t.lf, 'Know title');
  fitList(c, semi(lab(k, 'know')), x + p, w - 2 * p, kh.y + kh.h + 3 * u, H - p, fz(c, 2.4 * u), t.ink, t.fill, { gap: 1.2 * u, name: 'Know item' });
  ({ x, w } = P(c, 1));
  box(c, x + p, p, w - 2 * p, H * 0.34, c.pal.bg2, 'Price card', 2 * u);
  const pt = th(c, k, c.pal.bg2);
  vs(c, x + 2 * p, w - 4 * p, p + 2 * u, p + H * 0.34 - 2 * u, [
    { s: lab(k, 'from', 'Trips from'), size: fz(c, 2.4 * u), color: pt.acc, face: t.lf, name: 'Price label', lines: 1 },
    { s: k.price, size: 9 * u, color: pt.ink, face: dfc(k, t), name: 'Price', lines: 1, gap: 0.6 },
    { s: lab(k, 'per', 'per person'), size: fz(c, 2.3 * u), color: pt.mut, face: t.bf, name: 'Price note', lines: 2, gap: 0.4 },
  ], { anchor: 'middle', align: 'center' });
  const qs = w * 0.36;
  irows(c, detailRows(k, ['phone', 'email', 'web', 'place']), x + p, p + H * 0.34 + 5 * u, w - 2 * p, fz(c, 2.4 * u), t.ink, t.acc, { lines: 2, face: t.bf, gap: 1.2 * u });
  qr(c, x + (w - qs) / 2, H - p - qs, qs);
  ({ x, w } = P(c, 2));
  box(c, x, 0, w, H, t.fill, 'Cover');
  frame(c, x, 0, w, H * 0.58, MASK.wave, hint(k, 0), { name: 'Cover photo' });
  c.path(x, H * 0.5, w, H * 0.12, wavesD(w, H * 0.12, H * 0.02, 1.5, 1), withAlpha(t.onFill, 0.18), 'Cover wave');
  vs(c, x + p, w - 2 * p, H * 0.6, H - p, [
    { s: k.kicker, size: fz(c, 2.4 * u), color: t.onFill, face: t.lf, name: 'Cover kicker', lines: 2 },
    { s: k.head, size: 7 * u, color: t.onFill, face: dfc(k, t), name: 'Cover headline', lines: 3, gap: 1, lineH: 1.0 },
    { s: k.brand, size: fz(c, 2.6 * u), color: t.onFill, face: { ...t.bf, weight: 700 }, name: 'Brand', lines: 1, gap: 2.4 },
  ], { anchor: 'middle' });
  // inside
  c.newPage('Inside');
  c.bg(lin(180, c.pal.bg, c.pal.bg2));
  const hd = vs(c, p, W * 0.6, p, H * 0.2, [
    { s: lab(k, 'insideKicker', 'Your journey'), size: fz(c, 2.4 * u), color: t.acc, face: t.lf, name: 'Inside kicker', lines: 1 },
    { s: k.sub, size: 5 * u, color: t.ink, face: dfc(k, t), name: 'Inside title', lines: 2, gap: 0.8 },
  ], { anchor: 'top' });
  const items = rows(k);
  const ry = hd.bottom + 9 * u;
  const pts: [number, number][] = [];
  for (let i = 0; i <= 60; i++) { const xx = p + (i / 60) * (W - 2 * p); pts.push([xx, ry + Math.sin((i / 60) * Math.PI * 3) * 3 * u]); }
  const dpath = pts.map(([a, b], i) => `${i ? 'L' : 'M'}${Math.round(a - p)} ${Math.round(b - ry + 4 * u)}`).join('');
  c.path(p, ry - 4 * u, W - 2 * p, 8 * u, dpath, { t: 'none' }, 'Route line', { stroke: { c: t.fill, w: Math.max(4, 0.4 * u), dash: [1.4 * u, 1 * u], cap: 'round' } });
  const n = Math.max(1, items.length), cw = (W - 2 * p) / n;
  items.forEach(([day, ttl, txt], i) => {
    const cx = p + cw * (i + 0.5);
    const yy = ry + Math.sin(((cx - p) / (W - 2 * p)) * Math.PI * 3) * 3 * u;
    c.circle(cx, yy, 4.2 * u, t.fill, `Stop ${i + 1}`, { stroke: { c: c.pal.bg, w: Math.max(3, 0.4 * u) } });
    const dn = T(c, String(i + 1), cx - 4 * u, 0, 8 * u, 3.4 * u, t.onFill, { name: `Stop ${i + 1} number`, face: dfc(k, t), lines: 1, align: 'center' });
    vmid(dn, yy);
    const x0 = p + cw * i + 1.5 * u, ww = cw - 3 * u;
    const ty = ry + 9 * u;
    const minPh = H * 0.22;
    const tb = vs(c, x0, ww, ty, H - p - minPh - 3 * u, [
      { s: day, size: fz(c, 2.2 * u), color: t.acc, face: t.lf, name: `Stop ${i + 1} day`, lines: 1 },
      { s: ttl, size: 3.4 * u, color: t.ink, face: { ...t.hf }, name: `Stop ${i + 1} title`, lines: 2, gap: 0.6 },
      { s: txt, size: fz(c, 2.2 * u), color: t.mut, face: t.bf, name: `Stop ${i + 1} text`, lines: 6, gap: 0.8 },
    ], { anchor: 'top' });
    const py = Math.max(tb.bottom + 4 * u, H * 0.52);
    frame(c, x0, py, ww, H - p - py, 'rounded', hint(k, (i % 3) + 2), { name: `Stop ${i + 1} photo`, radius: 1.6 * u });
  });
}

/* 3. Tri-fold luxury: hairline frames, monogram cover with arched photo; inside tall photo, intro + stats, floor plan + specs. */
export function q5BroTriLux(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H, p = 6 * u;
  const hw = Math.max(2, 0.12 * u);
  const frames = () => { for (let i = 0; i < 3; i++) outline(c, (i * W) / 3 + 2.4 * u, 2.4 * u, W / 3 - 4.8 * u, H - 4.8 * u, mix(t.fill, c.pal.bg, 0.3), hw, `Panel frame ${i + 1}`); };
  c.page.name = 'Outside';
  frames();
  const mono = (cx: number, cy: number, r: number) => {
    c.circle(cx, cy, r, { t: 'none' }, 'Monogram ring', { stroke: { c: t.fill, w: Math.max(3, 0.25 * u) } });
    const m = bigWord(c, lab(k, 'ini', (k.brand ?? 'A').slice(0, 1)), cx - r * 0.7, 0, r * 1.4, r * 0.9, t.acc, dfc(k, t), { name: 'Monogram' });
    vmid(m, cy);
  };
  let { x, w } = P(c, 0);
  const am = vs(c, x + p, w - 2 * p, p, H * 0.3, [
    { s: lab(k, 'amenTitle', 'Amenities'), size: fz(c, 2.4 * u), color: t.acc, face: t.lf, name: 'Amenities kicker', lines: 1 },
    { s: lab(k, 'amenHead', 'Every detail considered'), size: 4.6 * u, color: t.ink, face: dfc(k, t), name: 'Amenities title', lines: 3, gap: 1 },
  ], { anchor: 'top', align: 'center' });
  const list = semi(lab(k, 'amen'));
  const rh = (H - p - am.bottom - 4 * u) / Math.max(1, list.length);
  list.forEach((s, i) => {
    const yy = am.bottom + 4 * u + i * rh;
    const tt = T(c, s, x + p, 0, w - 2 * p, fz(c, 2.6 * u), t.ink, { name: `Amenity ${i + 1}`, face: t.bf, lines: 2, align: 'center' });
    vmid(tt, yy + rh / 2);
    if (i) hr(c, x + w * 0.4, yy, w * 0.2, t.fill, hw, `Amenity rule ${i}`);
  });
  ({ x, w } = P(c, 1));
  mono(x + w / 2, H * 0.26, w * 0.16);
  vs(c, x + p, w - 2 * p, H * 0.42, H - p, [
    { s: k.brand, size: 3.6 * u, color: t.ink, face: dfc(k, t), name: 'Brand', lines: 2 },
    { s: k.place, size: fz(c, 2.4 * u), color: t.mut, face: t.bf, name: 'Address', lines: 3, gap: 2 },
    { s: k.phone, size: fz(c, 2.6 * u), color: t.ink, face: { ...t.bf, weight: 700 }, name: 'Phone', lines: 1, gap: 2 },
    { s: k.email, size: fz(c, 2.3 * u), color: t.ink, face: t.bf, name: 'Email', lines: 1, gap: 0.8 },
    { s: k.web, size: fz(c, 2.3 * u), color: t.acc, face: t.bf, name: 'Website', lines: 1, gap: 0.8 },
  ], { anchor: 'middle', align: 'center' });
  ({ x, w } = P(c, 2));
  mono(x + w / 2, p + w * 0.14, w * 0.11);
  const ch = vs(c, x + p, w - 2 * p, p + w * 0.3, H * 0.42, [
    { s: k.kicker, size: fz(c, 2.4 * u), color: t.acc, face: t.lf, name: 'Cover kicker', lines: 1 },
    { s: k.head, size: 5.6 * u, color: t.ink, face: dfc(k, t), name: 'Cover headline', lines: 3, gap: 1 },
  ], { anchor: 'middle', align: 'center' });
  const aw = w * 0.66;
  frame(c, x + (w - aw) / 2, ch.bottom + 4 * u, aw, H - p - ch.bottom - 4 * u, 'arch', hint(k, 0), { name: 'Cover photo' });
  // inside
  c.newPage('Inside');
  ({ x, w } = P(c, 0));
  frame(c, x, 0, w, H, 'rect', hint(k, 1), { name: 'Inside photo' });
  frames();
  c.drop(c.page.objects.find((o) => o.name === 'Panel frame 1')!);
  ({ x, w } = P(c, 1));
  const ih = vs(c, x + p, w - 2 * p, p, H * 0.6, [
    { s: lab(k, 'introKicker', 'The residence'), size: fz(c, 2.4 * u), color: t.acc, face: t.lf, name: 'Intro kicker', lines: 1 },
    { s: k.sub, size: 4.6 * u, color: t.ink, face: dfc(k, t), name: 'Intro title', lines: 3, gap: 1 },
    { s: k.body, size: fz(c, 2.4 * u), color: t.mut, face: t.bf, name: 'Intro text', lines: 9, gap: 2, lineH: 1.55 },
  ], { anchor: 'top' });
  statsRow(c, (k.stats ?? []).slice(0, 3), x + p, Math.max(ih.bottom + 6 * u, H * 0.7), w - 2 * p, H - p - Math.max(ih.bottom + 6 * u, H * 0.7), { vcol: t.acc, lcol: t.ink, face: dfc(k, t), bf: t.bf, rule: t.line });
  ({ x, w } = P(c, 2));
  const fp = secHead(c, lab(k, 'planTitle', 'Floor plan'), x + p, p, w - 2 * p, fz(c, 2.6 * u), t.acc, t.line, t.lf, 'Plan title');
  const pw = w - 2 * p, ph = pw * 0.72;
  c.path(x + p, fp.y + fp.h + 3 * u, pw, ph, planD(pw, ph, Math.max(4, 0.5 * u)), t.ink, 'Floor plan');
  let yy = fp.y + fp.h + 3 * u + ph + 5 * u;
  for (const [i, r] of semi(lab(k, 'specs')).entries()) {
    const [a, b] = sp(r);
    const l = T(c, a, x + p, yy, pw * 0.55, fz(c, 2.4 * u), t.mut, { name: `Spec ${i + 1} label`, face: t.bf, lines: 1 });
    T(c, b, x + p + pw * 0.45, yy, pw * 0.55, fz(c, 2.4 * u), t.ink, { name: `Spec ${i + 1}`, face: { ...t.bf, weight: 700 }, lines: 1, align: 'right' });
    yy = l.y + l.h + 1 * u;
    hr(c, x + p, yy, pw, t.line, hw, `Spec line ${i + 1}`);
    yy += 1.4 * u;
  }
  if (k.price) T(c, k.price, x + p, H - p - 6 * u, pw, 4.4 * u, t.acc, { name: 'Price', face: dfc(k, t), lines: 1, align: 'center' });
}

/* 4. Tri-fold course guide: geometric cover, enrol steps flap, contact + QR back; inside welcome/quote, module cards, timetable + CTA. */
export function q5BroTriCourse(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, H = c.H, p = 5 * u;
  c.page.name = 'Outside';
  let { x, w } = P(c, 0);
  const sh = secHead(c, lab(k, 'stepsTitle', 'How to enrol'), x + p, p, w - 2 * p, fz(c, 3 * u), t.acc, t.line, t.lf, 'Steps title');
  fitList(c, semi(lab(k, 'steps')), x + p, w - 2 * p, sh.y + sh.h + 5 * u, H * 0.6, fz(c, 3.3 * u), t.ink, t.fill, { num: true, numFace: dfc(k, t), numBg: t.fill, numFg: t.onFill, gap: 3.4 * u, name: 'Step' });
  frame(c, x + p, H * 0.64, w - 2 * p, H * 0.36 - p, 'rounded', hint(k, 1), { name: 'Flap photo', radius: 2 * u });
  ({ x, w } = P(c, 1));
  const ct = secHead(c, lab(k, 'contact', 'Contact'), x + p, p, w - 2 * p, fz(c, 3 * u), t.acc, t.line, t.lf, 'Contact title');
  irows(c, detailRows(k, ['phone', 'email', 'web', 'place']), x + p, ct.y + ct.h + 3 * u, w - 2 * p, fz(c, 2.4 * u), t.ink, t.acc, { lines: 2, face: t.bf, gap: 1.4 * u });
  const qs = w * 0.4;
  qr(c, x + (w - qs) / 2, H - p - qs - 7 * u, qs);
  T(c, lab(k, 'scan', 'Scan to apply online'), x + p, H - p - 5 * u, w - 2 * p, fz(c, 2.3 * u), t.mut, { name: 'Scan note', face: t.bf, lines: 1, align: 'center' });
  ({ x, w } = P(c, 2));
  box(c, x, 0, w, H, t.fill, 'Cover');
  const R = w * 0.38;
  c.circle(x + w, 0, R * 1.3, withAlpha(t.onFill, 0.12), 'Cover circle');
  c.circle(x + w * 0.2, H * 0.45, R * 0.45, t.fill2, 'Cover dot');
  frame(c, x + w - R * 1.75, H * 0.12, R * 1.5, R * 1.5, 'circle', hint(k, 0), { name: 'Cover photo' });
  vs(c, x + p, w - 2 * p, H * 0.58, H - p, [
    { s: k.kicker, size: fz(c, 2.4 * u), color: t.onFill, face: t.lf, name: 'Cover kicker', lines: 2 },
    { s: k.head, size: 6.4 * u, color: t.onFill, face: dfc(k, t), name: 'Cover headline', lines: 3, gap: 1, lineH: 1.0 },
    { s: k.brand, size: fz(c, 2.6 * u), color: t.onFill, face: { ...t.bf, weight: 700 }, name: 'Brand', lines: 2, gap: 2.4 },
  ], { anchor: 'middle' });
  // inside
  c.newPage('Inside');
  fold(c, t.line);
  ({ x, w } = P(c, 0));
  const wl = vs(c, x + p, w - 2 * p, p, H * 0.62, [
    { s: lab(k, 'welcome', 'Welcome'), size: 5.6 * u, color: t.ink, face: dfc(k, t), name: 'Welcome title', lines: 2 },
    { s: k.body, size: fz(c, 3 * u), color: t.mut, face: t.bf, name: 'Welcome text', lines: 12, gap: 2.4, lineH: 1.5 },
  ], { anchor: 'top' });
  if (k.quote) {
    const qy = Math.max(wl.bottom + 5 * u, H * 0.64);
    box(c, x + p, qy, w - 2 * p, H - p - qy, t.fill, 'Quote card', 2 * u);
    vs(c, x + p + 3 * u, w - 2 * p - 6 * u, qy + 3 * u, H - p - 3 * u, [
      { s: `“${k.quote}”`, size: fz(c, 3 * u), color: t.onFill, face: { ...dfc(k, t), italic: true }, name: 'Quote', lines: 5 },
      { s: k.author, size: fz(c, 2.1 * u), color: t.onFill, face: t.lf, name: 'Quote author', lines: 1, gap: 1.2 },
    ], { anchor: 'middle' });
  }
  ({ x, w } = P(c, 1));
  const mt = secHead(c, lab(k, 'services', 'Courses'), x + p, p, w - 2 * p, fz(c, 3 * u), t.acc, t.line, t.lf, 'Courses title');
  const items = rows(k);
  const y0 = mt.y + mt.h + 3 * u, gap = 2.4 * u, chh = (H - p - y0 - gap * (items.length - 1)) / Math.max(1, items.length);
  items.forEach(([icn, ttl, txt], i) => {
    const yy = y0 + i * (chh + gap);
    const bg = [c.pal.bg2, mix(t.fill, c.pal.bg, 0.86), c.pal.surface][i % 3]!;
    box(c, x + p, yy, w - 2 * p, chh, bg, `Course ${i + 1} card`, 1.6 * u);
    const tt = th(c, k, bg);
    const is = Math.min(chh * 0.4, 5 * u);
    c.icon(ic(icn), x + p + 2.4 * u, yy + (chh - is) / 2, is, tt.acc, `Course ${i + 1} icon`);
    vs(c, x + p + 4.8 * u + is, w - 2 * p - 7 * u - is, yy + 1.4 * u, yy + chh - 1.4 * u, [
      { s: ttl, size: fz(c, 3 * u), color: tt.ink, face: { ...t.hf }, name: `Course ${i + 1} title`, lines: 2 },
      { s: txt, size: fz(c, 2.1 * u), color: tt.mut, face: t.bf, name: `Course ${i + 1} text`, lines: 3, gap: 0.5 },
    ], { anchor: 'middle' });
  });
  ({ x, w } = P(c, 2));
  const tb = secHead(c, lab(k, 'rowsTitle', 'Timetable'), x + p, p, w - 2 * p, fz(c, 3 * u), t.acc, t.line, t.lf, 'Timetable title');
  let yy = tb.y + tb.h + 3 * u;
  const rr = semi(lab(k, 'rows'));
  rr.forEach((r, i) => {
    const [a, b, d2] = sp(r);
    if (i % 2 === 0) box(c, x + p, yy - 0.6 * u, w - 2 * p, 8.4 * u, c.pal.bg2, `Row ${i + 1} band`);
    const rt = th(c, k, i % 2 === 0 ? c.pal.bg2 : c.pal.bg);
    const l = T(c, a, x + p + 1.4 * u, yy + 1.4 * u, (w - 2 * p) * 0.25, fz(c, 2.7 * u), rt.acc, { name: `Row ${i + 1} day`, face: { ...t.bf, weight: 700 }, lines: 1 });
    T(c, b, x + p + (w - 2 * p) * 0.26, yy + 1.4 * u, (w - 2 * p) * 0.48, fz(c, 2.7 * u), rt.ink, { name: `Row ${i + 1} class`, face: t.bf, lines: 1 });
    T(c, d2, x + p + (w - 2 * p) * 0.74, yy + 1.4 * u, (w - 2 * p) * 0.26 - 1.4 * u, fz(c, 2.7 * u), rt.ink, { name: `Row ${i + 1} time`, face: t.bf, lines: 1, align: 'right' });
    yy = l.y + 7.8 * u;
  });
  const cH = H * 0.26;
  box(c, x + p, H - p - cH, w - 2 * p, cH, c.pal.bg2, 'CTA box', 2 * u);
  const ctt = th(c, k, c.pal.bg2);
  vs(c, x + p + 3 * u, w - 2 * p - 6 * u, H - p - cH + 3 * u, H - p - 3 * u, [
    { s: k.cta, size: 4 * u, color: ctt.ink, face: dfc(k, t), name: 'Call to action', lines: 2 },
    (kk: number) => { const b = btn(c, k.price, x + p + 3 * u, 0, fz(c, 2.6 * u * kk), t.fill, t.onFill, { face: { ...t.bf, weight: 700 } }); return b ? [b.b, b.t] : null; },
  ], { anchor: 'middle' });
}

/* 5. Bi-fold A4 (4 pages): slanted photo cover; intro + stats; services grid + photo; contact back with hours, map and QR. */
export function q5BroBiFold(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H, m = mg(c, 7);
  c.page.name = 'Cover';
  frame(c, 0, 0, W, H * 0.6, MASK.slantB, hint(k, 0), { name: 'Cover photo' });
  brandLockup(c, k, m, H * 0.62, 5 * u, t.fill, t.ink, t.lf, Number(lab(k, 'mark', '1')));
  vs(c, m, W - 2 * m, H * 0.62 + 9 * u, H - m - 8 * u, [
    { s: k.kicker, size: fz(c, 2.8 * u), color: t.acc, face: t.lf, name: 'Cover kicker', lines: 2 },
    { s: k.head, size: 11 * u, color: t.ink, face: dfc(k, t), name: 'Cover headline', lines: 3, gap: 1, lineH: 0.98 },
    { s: k.sub, size: fz(c, 3.2 * u), color: t.mut, face: t.bf, name: 'Cover subhead', lines: 3, gap: 1.8 },
  ], { anchor: 'middle' });
  box(c, 0, H - 4 * u, W, 4 * u, t.fill, 'Cover bar');
  // page 2
  c.newPage('Inside left');
  const hd = vs(c, m, W - 2 * m, m, H * 0.62, [
    { s: lab(k, 'introKicker', 'Who we are'), size: fz(c, 2.8 * u), color: t.acc, face: t.lf, name: 'Intro kicker', lines: 1 },
    { s: lab(k, 'introHead', 'Welcome'), size: 8 * u, color: t.ink, face: dfc(k, t), name: 'Intro title', lines: 3, gap: 1 },
    { s: k.body, size: fz(c, 3.5 * u), color: t.mut, face: t.bf, name: 'Intro text', lines: 14, gap: 2.4, lineH: 1.55 },
  ], { anchor: 'top' });
  let qb = hd.bottom;
  if (k.quote) {
    const qy = hd.bottom + 6 * u;
    vr(c, m + 0.4 * u, qy, 16 * u, t.fill, Math.max(5, 0.8 * u), 'Quote bar');
    qb = qy + 16 * u;
    vs(c, m + 5 * u, W - 2 * m - 5 * u, qy, qy + 18 * u, [
      { s: k.quote, size: 4 * u, color: t.ink, face: { ...dfc(k, t), italic: true }, name: 'Quote', lines: 3 },
      { s: k.author, size: fz(c, 2.6 * u), color: t.mut, face: t.lf, name: 'Quote author', lines: 1, gap: 1.2 },
    ], { anchor: 'top' });
  }
  const sy = H - m - 24 * u;
  if (sy - 10 * u - (qb + 6 * u) > 14 * u) frame(c, m, qb + 6 * u, W - 2 * m, sy - 10 * u - (qb + 6 * u), 'rounded', hint(k, 2), { name: 'Intro photo', radius: 2.4 * u });
  box(c, 0, sy - 5 * u, W, H - sy + 5 * u, c.pal.bg2, 'Stats band');
  const stt = th(c, k, c.pal.bg2);
  statsRow(c, k.stats ?? [], m, sy, W - 2 * m, 20 * u, { vcol: stt.acc, lcol: stt.ink, face: dfc(k, t), bf: t.bf, rule: stt.line });
  // page 3
  c.newPage('Inside right');
  const sv = vs(c, m, W - 2 * m, m, H * 0.2, [
    { s: lab(k, 'svcKicker', 'What we offer'), size: fz(c, 2.8 * u), color: t.acc, face: t.lf, name: 'Services kicker', lines: 1 },
    { s: lab(k, 'services', 'Our services'), size: 8 * u, color: t.ink, face: dfc(k, t), name: 'Services title', lines: 2, gap: 1 },
  ], { anchor: 'top' });
  const ph = H * 0.3;
  fitFeatures(c, k.items ?? [], m, sv.bottom + 6 * u, H - m - ph - 6 * u, W - 2 * m, 2, { size: fz(c, 3.2 * u), ink: t.ink, mut: t.mut, icol: t.fill, disc: mix(t.fill, c.pal.bg, 0.86), face: { ...t.hf }, bf: t.bf, gapY: 5 * u, lines: 3 });
  frame(c, m, H - m - ph, W - 2 * m, ph, 'rounded', hint(k, 1), { name: 'Services photo', radius: 2.4 * u });
  // page 4
  c.newPage('Back', t.fill);
  const bi = t.onFill;
  const bh = vs(c, m, W - 2 * m, m, H * 0.3, [
    { s: lab(k, 'contact', 'Visit us'), size: 9 * u, color: bi, face: dfc(k, t), name: 'Back title', lines: 2 },
    { s: k.cta, size: fz(c, 3.4 * u), color: bi, face: t.bf, name: 'Back text', lines: 3, gap: 1.6 },
  ], { anchor: 'top' });
  const tb = th(c, k, t.fill);
  let y = irows(c, detailRows(k, ['phone', 'email', 'web', 'place']), m, bh.bottom + 6 * u, W - 2 * m, fz(c, 3.2 * u), bi, bi, { lines: 2, face: t.bf, gap: 1.8 * u });
  if (lab(k, 'hours')) y = hours(c, k, { ...tb, ink: bi, line: withAlpha(bi, 0.35) }, m, y + 6 * u, (W - 2 * m) * 0.6, fz(c, 3 * u));
  const mh = Math.min(H - m - y - 6 * u, H * 0.32), mw = (W - 2 * m) * 0.62;
  const land = mix(c.pal.surface, c.pal.bg, 0.3);
  if (mh > 30 * u) streetMap(c, m, H - m - mh, mw, mh, { land, block: mix(land, t.ink, 0.1), road: '#ffffff', water: mix('#7cc4e8', land, 0.35), park: mix('#8fc48a', land, 0.3), pin: t.fill2, pinInk: t.onFill2 }, { label: lab(k, 'pin', 'Find us') });
  const qs = (W - 2 * m) * 0.3;
  qr(c, W - m - qs, H - m - qs, qs);
}

/* 6. Bi-fold impact report (4 pages): colour-block cover with big year, director's letter, impact tiles + bar chart, get-involved back. */
export function q5BroBiImpact(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H, m = mg(c, 7);
  c.page.name = 'Cover';
  box(c, 0, 0, W, H * 0.55, t.fill, 'Cover block');
  c.circle(W * 0.84, H * 0.58, W * 0.2, t.fill2, 'Cover circle');
  box(c, 0, H * 0.55, W * 0.32, H * 0.45, c.pal.bg2, 'Cover tile');
  frame(c, W * 0.32, H * 0.55, W * 0.68, H * 0.45, 'rect', hint(k, 0), { name: 'Cover photo' });
  c.front(c.page.objects.find((o) => o.name === 'Cover circle')!);
  vs(c, m, W * 0.6, m, H * 0.55 - 6 * u, [
    { s: k.brand, size: fz(c, 2.8 * u), color: t.onFill, face: t.lf, name: 'Brand', lines: 2 },
    { s: lab(k, 'year', '2027'), size: 20 * u, color: t.onFill, face: dfc(k, t), name: 'Year', lines: 1, gap: 2 },
    { s: k.head, size: 7 * u, color: t.onFill, face: dfc(k, t), name: 'Cover headline', lines: 3, gap: 1 },
  ], { anchor: 'bottom' });
  // page 2 letter
  c.newPage('Letter');
  const lh = vs(c, m, W - 2 * m, m, H * 0.75, [
    { s: lab(k, 'letterKicker', 'A note from our director'), size: fz(c, 2.8 * u), color: t.acc, face: t.lf, name: 'Letter kicker', lines: 1 },
    { s: k.sub, size: 7 * u, color: t.ink, face: dfc(k, t), name: 'Letter title', lines: 3, gap: 1 },
    { s: k.body, size: fz(c, 3.8 * u), color: t.ink, face: t.bf, name: 'Letter text', lines: 18, gap: 3, lineH: 1.6 },
  ], { anchor: 'top' });
  const sy = Math.max(lh.bottom + 8 * u, H * 0.72);
  T(c, k.name, m, sy, W * 0.6, 6 * u, t.acc, { name: 'Signature', face: { font: 'caveat', weight: 700 }, lines: 1 });
  vs(c, m, W * 0.6, sy + 8 * u, H - m, [
    { s: k.name, size: fz(c, 3 * u), color: t.ink, face: { ...t.bf, weight: 700 }, name: 'Director name', lines: 1 },
    { s: k.role, size: fz(c, 2.6 * u), color: t.mut, face: t.bf, name: 'Director role', lines: 2, gap: 0.4 },
  ], { anchor: 'top' });
  const fy0 = lh.bottom + 6 * u, fy1 = sy - 6 * u;
  if (fy1 - fy0 > 18 * u) frame(c, m, fy0, W - 2 * m, fy1 - fy0, 'rounded', hint(k, 1), { name: 'Letter photo', radius: 2.4 * u });
  else frame(c, W - m - W * 0.28, H - m - W * 0.28, W * 0.28, W * 0.28, 'circle', hint(k, 1), { name: 'Letter photo' });
  // page 3 impact
  c.newPage('Impact');
  const ih = vs(c, m, W - 2 * m, m, H * 0.2, [
    { s: lab(k, 'impactKicker', 'Our year in numbers'), size: fz(c, 2.8 * u), color: t.acc, face: t.lf, name: 'Impact kicker', lines: 1 },
    { s: lab(k, 'impactHead', 'What you made possible'), size: 7 * u, color: t.ink, face: dfc(k, t), name: 'Impact title', lines: 2, gap: 1 },
  ], { anchor: 'top' });
  const st = (k.stats ?? []).slice(0, 4);
  const g = 3 * u, tw = (W - 2 * m - g) / 2, thh = H * 0.17;
  st.forEach((s, i) => {
    const xx = m + (i % 2) * (tw + g), yy = ih.bottom + 5 * u + Math.floor(i / 2) * (thh + g);
    const bg = [t.fill, c.pal.bg2, c.pal.bg2, t.ink][i]!;
    box(c, xx, yy, tw, thh, bg, `Impact tile ${i + 1}`, 2 * u);
    const ink = on(c, bg);
    const v = bigWord(c, s.v, xx + 3 * u, yy + 3 * u, tw - 6 * u, thh * 0.42, i === 0 || i === 3 ? ink : th(c, k, bg).acc, dfc(k, t), { align: 'left', name: `Impact ${i + 1} value` });
    T(c, s.l, xx + 3 * u, v.y + v.h + 1.4 * u, tw - 6 * u, fz(c, 2.6 * u), ink, { name: `Impact ${i + 1} label`, face: t.bf, lines: 3 });
  });
  const by0 = ih.bottom + 5 * u + 2 * (thh + g) + 4 * u;
  const bars = semi(lab(k, 'bars')).map((r) => sp(r));
  const bt = secHead(c, lab(k, 'barsTitle', 'Growth'), m, by0, W - 2 * m, fz(c, 2.8 * u), t.acc, t.line, t.lf, 'Chart title');
  const cy0 = bt.y + bt.h + 4 * u, cy1 = H - m - 6 * u;
  const max = Math.max(1, ...bars.map((b) => Number(b[1]) || 0));
  const bw = (W - 2 * m) / Math.max(1, bars.length);
  bars.forEach(([lbl, v], i) => {
    const hh = ((Number(v) || 0) / max) * (cy1 - cy0 - 6 * u);
    const xx = m + i * bw + bw * 0.18;
    box(c, xx, cy1 - hh, bw * 0.64, hh, i === bars.length - 1 ? t.fill : mix(t.fill, c.pal.bg, 0.55), `Bar ${i + 1}`, 1 * u);
    T(c, v, xx, cy1 - hh - 4.4 * u, bw * 0.64, fz(c, 2.6 * u), t.ink, { name: `Bar ${i + 1} value`, face: { ...t.bf, weight: 700 }, lines: 1, align: 'center' });
    T(c, lbl, xx, cy1 + 1 * u, bw * 0.64, fz(c, 2.4 * u), t.mut, { name: `Bar ${i + 1} label`, face: t.bf, lines: 1, align: 'center' });
  });
  // page 4 back
  c.newPage('Get involved');
  const gh = vs(c, m, W - 2 * m, m, H * 0.2, [
    { s: lab(k, 'helpKicker', 'Get involved'), size: fz(c, 2.8 * u), color: t.acc, face: t.lf, name: 'Back kicker', lines: 1 },
    { s: lab(k, 'helpHead', 'Join us next year'), size: 7 * u, color: t.ink, face: dfc(k, t), name: 'Back title', lines: 2, gap: 1 },
  ], { anchor: 'top' });
  const cH = H * 0.24;
  fitFeatures(c, k.items ?? [], m, gh.bottom + 5 * u, H - m - cH - 22 * u, W - 2 * m, 1, { size: fz(c, 3.2 * u), ink: t.ink, mut: t.mut, icol: t.fill, face: { ...t.hf }, bf: t.bf, gapY: 4 * u, lines: 2 });
  const cy = H - m - cH - 16 * u;
  irows(c, detailRows(k, ['web', 'email', 'phone']), m, cy, W - 2 * m, fz(c, 2.8 * u), t.ink, t.acc, { lines: 1, face: t.bf, gap: 1.2 * u });
  box(c, m, H - m - cH, W - 2 * m, cH, t.fill, 'Donate box', 2.4 * u);
  const qs = cH - 8 * u;
  qr(c, W - m - 4 * u - qs, H - m - cH + 4 * u, qs);
  vs(c, m + 5 * u, W - 2 * m - qs - 14 * u, H - m - cH + 4 * u, H - m - 4 * u, [
    { s: k.cta, size: 6 * u, color: t.onFill, face: dfc(k, t), name: 'Donate headline', lines: 2 },
    { s: k.note, size: fz(c, 2.8 * u), color: t.onFill, face: t.bf, name: 'Donate text', lines: 3, gap: 1.2 },
  ], { anchor: 'middle' });
}

/* 7. DL two-sided: photo + title + icon bullets front; price list, hours, contact and QR back. */
export function q5BroDLCard(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H, m = mg(c, 7);
  c.page.name = 'Front';
  const ph = H * 0.5;
  frame(c, 0, 0, W, ph, MASK.portal, hint(k, 0), { name: 'Photo' });
  const b0 = snap(c);
  vs(c, m, W - 2 * m, ph + 5 * u, H - m, [
    { s: k.kicker, size: fz(c, 3.6 * u), color: t.acc, face: t.lf, name: 'Kicker', lines: 2 },
    { s: k.head, size: 17 * u, color: t.ink, face: dfc(k, t), name: 'Headline', lines: 3, gap: 1, lineH: 1.0 },
    { s: k.sub, size: fz(c, 4.4 * u), color: t.mut, face: t.bf, name: 'Subhead', lines: 4, gap: 2 },
    (kk: number) => { const n = (k.items ?? []).length; if (!n) return null; irows(c, rows(k).map((r) => [r[0]!, r[1]]), m, 0, W - 2 * m, fz(c, 4.2 * u * kk), t.ink, t.acc, { lines: 2, face: t.bf, gap: 1.6 * u }); return c.page.objects.slice(-n * 2); },
  ], { anchor: 'top', gap: 3 });
  settle(c, b0, ph + 5 * u, H - m, 0.2);
  c.newPage('Back', c.pal.bg2);
  const bt = th(c, k, c.pal.bg2);
  const pr = secHead(c, lab(k, 'pricesTitle', 'Prices'), m, m, W - 2 * m, fz(c, 4 * u), bt.acc, bt.line, t.lf, 'Prices title');
  const qs = W * 0.34;
  const hy = lab(k, 'hours') ? H * 0.56 : H - m - qs - 8 * u;
  leaders(c, semi(lab(k, 'prices')), m, W - 2 * m, pr.y + pr.h + 5 * u, hy - 5 * u, fz(c, 5 * u), { ink: bt.ink, mut: bt.mut, acc: bt.acc, face: { ...t.hf }, bf: t.bf, gap: 4 * u });
  if (lab(k, 'hours')) { const hh = secHead(c, 'Opening hours', m, hy, W - 2 * m, fz(c, 4 * u), bt.acc, bt.line, t.lf, 'Hours title'); hours(c, k, bt, m, hh.y + hh.h + 3 * u, W - 2 * m, fz(c, 3.9 * u)); }
  qr(c, m, H - m - qs, qs);
  vs(c, m + qs + 4 * u, W - 2 * m - qs - 4 * u, H - m - qs, H - m, [
    { s: k.brand, size: fz(c, 3.4 * u), color: bt.ink, face: { ...t.hf }, name: 'Brand', lines: 2 },
    { s: k.phone, size: fz(c, 2.9 * u), color: bt.ink, face: { ...t.bf, weight: 700 }, name: 'Phone', lines: 1, gap: 1 },
    { s: k.web, size: fz(c, 2.7 * u), color: bt.acc, face: t.bf, name: 'Website', lines: 1, gap: 0.6 },
  ], { anchor: 'middle' });
}

