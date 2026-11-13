/**
 * W6-E document layouts (A4): nine letterheads with a full sample letter and nine invoices / estimates with computed
 * totals. None re-skins the W4-C / W5-N / WP5 document sets.
 * Letterheads: atelier crest, rotated margin name, foil band + watermark, Swiss info grid, cropped corner mark,
 * footer band, gradient mesh corner, brutalist frame, side tab.
 * Invoices: centred luxe, amount-due hero, dark summary panel, Swiss numbered rows, timesheet, milestone schedule,
 * estimate with acceptance, giant outline number, glass header.
 * Letter copy: brand, sub, phone, email, web, place, name, role, items = paragraphs, labels.{date,to,re,greet,close,sig,mark}.
 * Invoice copy: items "desc|qty|rate[|note]", labels.{num,date,due,billto,disc,tax,taxName,cur,paid,pay,status,valid,terms}.
 */
import type { Obj, TextObj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Face } from '../fonts.ts';
import {
  sty6, L, word, rd, NOF, gold, centerV, tt, hair, vhair, grain, mesh, symbol6, drawMark, initials, ring, totals6, money, qty,
  withAlpha, mix, contrast, T, type St,
} from './w6e-kit.ts';

const r2 = (v: number) => Math.round(v * 100) / 100;
const SZ = 2.3; // body size (u)

/* ---------------- letter body ---------------- */
/** Date, recipient, subject, greeting, paragraphs, closing, signature, name / role; fitted into [y0, y1]. */
function letter(c: Ctx, k: Copy, s: St, x: number, w: number, y0: number, y1: number, o: { ink?: string; mut?: string; acc?: string } = {}) {
  const { t, y } = s, u = c.u;
  const ink = o.ink ?? t.ink, mut = o.mut ?? t.muted, ac = o.acc ?? rd(t.bg, t.accent);
  const to = (L(k, 'to') || '').split('|').filter(Boolean).join('\n');
  const sigF: Face = L(k, 'sig') ? { font: L(k, 'sig'), weight: 400, lineH: 1.1 } : y.s;
  let gaps: number[] = [];
  return c.fitStack((sc) => {
    const S = (v: number) => Math.max(v * sc, 2.25) * u;
    const g: Obj[] = [];
    gaps = [];
    const add = (o: Obj, gap: number) => { g.push(o); gaps.push(gap * u * sc); };
    add(T(c, L(k, 'date', '14 March 2027'), { x, y: 0, w, size: S(SZ), face: y.b, color: mut, name: 'Date', maxLines: 1 }), 3.2);
    if (to) add(T(c, to, { x, y: 0, w: w * 0.6, size: S(SZ), face: y.b, color: ink, name: 'Recipient', maxLines: 5 }), 3);
    if (L(k, 're')) add(T(c, L(k, 're'), { x, y: 0, w, size: S(SZ * 1.08), face: { ...y.b, weight: 700 }, color: ink, name: 'Subject', maxLines: 2 }), 2.6);
    add(T(c, L(k, 'greet', 'Dear friend,'), { x, y: 0, w, size: S(SZ), face: y.b, color: ink, name: 'Greeting', maxLines: 1 }), 2.2);
    (k.items ?? []).forEach((p, i) => add(T(c, p, { x, y: 0, w, size: S(SZ), face: { ...y.b, lineH: 1.55 }, color: ink, name: `Paragraph ${i + 1}`, maxLines: 8 }), 2.2));
    add(T(c, L(k, 'close', 'Kind regards,'), { x, y: 0, w, size: S(SZ), face: y.b, color: ink, name: 'Closing', maxLines: 1 }), 1.2);
    add(T(c, k.name ?? '', { x, y: 0, w: w * 0.6, size: S(SZ * 2.4), face: sigF, color: ac, name: 'Signature', maxLines: 1 }), 0.8);
    add(T(c, [k.name, k.role].filter(Boolean).join('\n'), { x, y: 0, w: w * 0.6, size: S(SZ), face: y.b, color: ink, name: 'Signer', maxLines: 2 }), 0);
    return g;
  }, { y0, y1, gap: () => gaps.slice(0, -1), anchor: 'top' });
}
/** Contacts as plain list. */
const contactList = (k: Copy) => [k.place, k.phone, k.email, k.web].filter(Boolean) as string[];
const acc = (s: St, bg?: string) => rd(bg ?? s.t.bg, s.t.accent);

/* =========================== LETTERHEADS =========================== */

/** L1. Atelier: centred crest (double ring + monogram or mark), spaced caps brand, foil double rule, centred footer. */
export function e6LhAtelier(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t, y } = s, { W, H, u } = c, cx = W / 2;
  c.bg(t.bg);
  if (L(k, 'grain')) grain(c, t.ink, 1600, 0.035);
  const R = 6 * u, cy = 11 * u;
  c.path(cx - R, cy - R, 2 * R, 2 * R, ring(R, R, R, 0.2 * u) + ring(R, R, R - 0.8 * u, 0.1 * u), acc(s), 'Crest ring');
  if (L(k, 'mark')) drawMark(c, L(k, 'mark'), cx - 3 * u, cy - 3 * u, 6 * u, t.accent, t.ink);
  else { const m = T(c, initials(k.brand ?? 'A'), { x: cx - R, y: 0, w: 2 * R, size: 4.6 * u, face: y.h, color: t.ink, name: 'Monogram', align: 'center', maxLines: 1 }); m.y = r2(cy - m.h / 2); }
  const b = word(c, (k.brand ?? '').toUpperCase(), cx, 19.4 * u, 84 * u, 3.6 * u, y.h, t.ink, 'Brand name', { ls: 0.24 });
  const sub = word(c, k.sub, cx, (b ? b.y + b.h : 23 * u) + 0.8 * u, 84 * u, 2.25 * u, y.l, t.muted, 'Tagline', { ls: 0.2 });
  const ry = (sub ?? b)!.y + (sub ?? b)!.h + 2.4 * u;
  c.rect(12 * u, ry, W - 24 * u, 0.22 * u, gold(t.accent, 90), 'Foil rule');
  c.rect(12 * u, ry + 0.6 * u, W - 24 * u, 0.08 * u, t.accent, 'Fine rule');
  const fy = H - 9 * u;
  c.rect(30 * u, fy - 2.2 * u, W - 60 * u, 0.1 * u, t.accent, 'Footer rule');
  const ft = word(c, contactList(k).join('   ·   '), cx, fy, 88 * u, 2.25 * u, y.b, t.muted, 'Contacts', { lines: 2 });
  void ft;
  letter(c, k, s, 14 * u, W - 28 * u, ry + 7 * u, fy - 5 * u);
}

/** L2. Margin name: brand set vertically huge in the left margin, contacts stacked at the margin foot, letter right. */
export function e6LhMargin(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t, y } = s, { W, H, u } = c;
  c.bg(t.bg);
  const mw = 30 * u;
  c.rect(mw, 8 * u, 0.12 * u, H - 16 * u, t.line, 'Margin rule');
  const nm = T(c, k.brand ?? '', { x: 0, y: 0, w: H - 50 * u, size: 7.4 * u, face: y.h, color: acc(s), name: 'Vertical brand', maxLines: 1, extra: { rot: -90 } });
  c.hug(nm);
  // rotated -90 about its centre: place the visual box in the margin, top part
  const vh = nm.w, vw = nm.h, vx = 8 * u, vy = 8 * u;
  nm.x = r2(vx + vw / 2 - nm.w / 2); nm.y = r2(vy + vh / 2 - nm.h / 2);
  c.overlapOk.add(nm.id);
  const cl = contactList(k);
  const ctext = T(c, cl.join('\n'), { x: 7 * u, y: 0, w: mw - 10 * u, size: 2.25 * u, face: { ...y.b, lineH: 1.5 }, color: t.muted, name: 'Contacts', maxLines: 8 });
  ctext.y = r2(H - 8 * u - ctext.h);
  if (k.sub) { const sb = T(c, k.sub, { x: 7 * u, y: 0, w: mw - 10 * u, size: 2.25 * u, face: y.l, color: t.ink, name: 'Tagline', maxLines: 4 }); sb.y = r2(ctext.y - sb.h - 3 * u); }
  letter(c, k, s, mw + 8 * u, W - mw - 16 * u, 14 * u, H - 12 * u);
}

/** L3. Foil band: deep header band with mark + name, foil rule beneath, oversized faint watermark mark bottom right. */
export function e6LhFoil(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t, y } = s, { W, H, u } = c;
  c.bg(t.bg);
  const deep = L(k, 'band') || t.ink, bh = 20 * u;
  c.rect(0, 0, W, bh, deep, 'Header band');
  c.rect(0, bh, W, 0.7 * u, gold(t.accent, 0), 'Foil rule');
  const onB = rd(deep, '#ffffff');
  const ms = 9 * u;
  symbol6(c, k, 10 * u, (bh - ms) / 2, ms, rd(deep, t.accent, 3), onB, s);
  const b = word(c, k.brand, 23 * u, 0, 50 * u, 4.2 * u, y.h, onB, 'Brand name', { anchor: 'left' });
  const sb = word(c, k.sub, 23 * u, 0, 50 * u, 2.25 * u, y.l, rd(deep, mix(onB, deep, 0.25)), 'Tagline', { anchor: 'left' });
  if (b) { b.y = 0; if (sb) sb.y = r2(b.h + 0.8 * u); centerV([b, sb], 0, bh); }
  const cl = T(c, [k.phone, k.email, k.web].filter(Boolean).join('\n'), { x: W - 38 * u, y: 0, w: 28 * u, size: 2.25 * u, face: { ...y.b, lineH: 1.45 }, color: onB, name: 'Contacts', align: 'right', maxLines: 3 });
  cl.y = r2((bh - cl.h) / 2);
  const wm = 46 * u;
  if (L(k, 'mark')) for (const o of drawMark(c, L(k, 'mark'), W - wm - 6 * u, H - wm - 10 * u, wm, withAlpha(t.accent, 0.08), withAlpha(t.accent, 0.06), 'Watermark')) o.opacity = 1;
  if (k.place) word(c, k.place, W / 2, H - 7 * u, 80 * u, 2.25 * u, y.l, t.muted, 'Address', { ls: 0.16 });
  letter(c, k, s, 12 * u, W - 24 * u, bh + 9 * u, H - 13 * u);
}

/** L4. Ledger: Swiss info grid — brand left, four labelled contact columns, field rows (date / ref / to), letter. */
export function e6LhLedger(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t, y } = s, { W, H, u } = c, m = 9 * u;
  c.bg(t.bg);
  const ms = 6 * u;
  symbol6(c, k, m, 8 * u, ms, t.accent, t.ink, s);
  const b = word(c, k.brand, m + ms + 2 * u, 0, 50 * u, 3.6 * u, y.h, t.ink, 'Brand name', { anchor: 'left' });
  if (b) b.y = r2(8 * u + (ms - b.h) / 2);
  if (k.sub) word(c, k.sub, W - m, 0, 40 * u, 2.25 * u, y.l, t.muted, 'Tagline', { anchor: 'right' })!.y = r2(8 * u + (ms - 2.25 * u * 1.3) / 2);
  const gy = 18 * u;
  hair(c, m, gy, W - 2 * m, t.ink, 'Grid rule', 0.14);
  const cols: [string, string | undefined][] = [['Address', k.place], ['Phone', k.phone], ['Email', k.email], ['Web', k.web]];
  const cw = (W - 2 * m) / 4;
  cols.forEach(([lab, v], i) => {
    const x = m + i * cw;
    if (i) vhair(c, x, gy, 9 * u, t.line, 'Grid divider', 0.1);
    tt(c, lab, { x: x + (i ? 1.6 : 0) * u, y: gy + 1.6 * u, w: cw - 3 * u, size: 2.25, face: y.l, color: acc(s), name: `${lab} label`, lines: 1 });
    tt(c, v, { x: x + (i ? 1.6 : 0) * u, y: gy + 4.6 * u, w: cw - 3 * u, size: 2.25, face: y.b, color: t.ink, name: lab, lines: 2 });
  });
  hair(c, m, gy + 10.5 * u, W - 2 * m, t.ink, 'Grid rule', 0.14);
  if (L(k, 'ref')) {
    tt(c, 'Our ref.', { x: W - m - 30 * u, y: gy + 14 * u, w: 12 * u, size: 2.25, face: y.l, color: t.muted, name: 'Ref label', lines: 1 });
    tt(c, L(k, 'ref'), { x: W - m - 17 * u, y: gy + 14 * u, w: 17 * u, size: 2.25, face: y.b, color: t.ink, name: 'Reference', align: 'right', lines: 1 });
  }
  hair(c, m, H - 9 * u, W - 2 * m, t.line, 'Footer rule', 0.1);
  tt(c, `${k.brand ?? ''}`, { x: m, y: H - 7.4 * u, w: 50 * u, size: 2.25, face: y.l, color: t.muted, name: 'Footer brand', lines: 1 });
  tt(c, 'Page 1 of 1', { x: W - m - 30 * u, y: H - 7.4 * u, w: 30 * u, size: 2.25, face: y.l, color: t.muted, name: 'Page number', align: 'right', lines: 1 });
  letter(c, k, s, m + cw, W - 2 * m - cw, gy + 14 * u, H - 13 * u);
}

/** L5. Corner mark: the brand mark huge and cropped at the top-right corner, brand + tagline top-left. */
export function e6LhCorner(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t, y } = s, { W, H, u } = c, m = 11 * u;
  c.bg(t.bg);
  const S = 42 * u;
  const a2 = contrast(t.accent2, t.bg) > 1.3 ? t.accent2 : mix(t.accent, '#ffffff', 0.5);
  drawMark(c, L(k, 'mark', 'quarters'), W - S * 0.62, -S * 0.38, S, t.accent, a2, 'Corner mark');
  const b = word(c, k.brand, m, 11 * u, 52 * u, 4.6 * u, y.h, t.ink, 'Brand name', { anchor: 'left', lines: 2 });
  const sb = word(c, k.sub, m, (b ? b.y + b.h : 16 * u) + 0.8 * u, 52 * u, 2.25 * u, y.l, acc(s), 'Tagline', { anchor: 'left' });
  void sb;
  const fy = H - 11 * u;
  c.rect(m, fy - 2 * u, 12 * u, 0.4 * u, t.accent, 'Footer accent');
  const cl = contactList(k);
  const cw = (W - 2 * m) / Math.max(1, cl.length);
  cl.forEach((v, i) => tt(c, v, { x: m + i * cw, y: fy, w: cw - 2 * u, size: 2.25, face: y.b, color: t.muted, name: `Contact ${i + 1}`, lines: 2 }));
  letter(c, k, s, m, W - 2 * m - 6 * u, 30 * u, fy - 6 * u);
}

/** L6. Footer band: minimal top (mark + name left, tagline right) and a coloured footer band with icon contacts. */
export function e6LhBand(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t, y } = s, { W, H, u } = c, m = 10 * u;
  c.bg(t.bg);
  const ms = 7 * u;
  symbol6(c, k, m, 9 * u, ms, t.accent, t.ink, s);
  const b = word(c, k.brand, m + ms + 2.4 * u, 0, 50 * u, 3.8 * u, y.h, t.ink, 'Brand name', { anchor: 'left' });
  if (b) b.y = r2(9 * u + (ms - b.h) / 2);
  const sb = word(c, k.sub, W - m, 0, 40 * u, 2.25 * u, y.b, t.muted, 'Tagline', { anchor: 'right', lines: 2 });
  if (sb) sb.y = r2(9 * u + (ms - sb.h) / 2);
  c.rect(m, 19.4 * u, 6 * u, 0.4 * u, t.accent, 'Accent');
  const bh = 12 * u, by0 = H - bh;
  c.rect(0, by0, W, bh, t.accent, 'Footer band');
  const onA = rd(t.accent, t.onAccent);
  const rows: [string, string | undefined][] = [['lucide:phone', k.phone], ['lucide:mail', k.email], ['lucide:globe', k.web], ['lucide:map-pin', k.place]];
  const live = rows.filter(([, v]) => v);
  const cw = (W - 2 * m) / live.length;
  live.forEach(([ic, v], i) => {
    const x = m + i * cw;
    c.icon(ic, x, by0 + bh / 2 - 1.3 * u, 2.6 * u, onA, `Icon ${i + 1}`);
    const tx = tt(c, v, { x: x + 3.6 * u, y: 0, w: cw - 5 * u, size: 2.25, face: y.b, color: onA, name: `Contact ${i + 1}`, lines: 2 });
    if (tx) tx.y = r2(by0 + (bh - tx.h) / 2);
  });
  letter(c, k, s, m, W - 2 * m, 27 * u, by0 - 7 * u);
}

/** L7. Mesh corner: soft gradient mesh glow in the top-left corner, lower-case wordmark, pill contacts. */
export function e6LhMesh(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t, y } = s, { W, H, u } = c, m = 11 * u;
  c.bg(t.bg);
  mesh(c, [t.accent, t.accent2, mix(t.accent, t.accent2, 0.5)], [[-0.05, -0.02, 0.32], [0.25, -0.06, 0.22], [1.04, 1.02, 0.26]]);
  const b = word(c, (k.brand ?? '').toLowerCase(), m, 10 * u, 60 * u, 6 * u, y.h, t.ink, 'Brand name', { anchor: 'left' });
  const sb = word(c, k.sub, m, (b ? b.y + b.h : 16 * u) + 1 * u, 60 * u, 2.25 * u, y.b, t.ink, 'Tagline', { anchor: 'left' });
  void sb;
  let x = m;
  const py = H - 11 * u;
  for (const [i, v] of [k.phone, k.email, k.web].filter(Boolean).entries()) {
    const tx = tt(c, v, { x: 0, y: py + 1 * u, w: 40 * u, size: 2.25, face: y.b, color: t.ink, name: `Contact ${i + 1}`, lines: 1 });
    if (!tx) continue;
    c.hug(tx);
    c.rect(x, py, tx.w + 4 * u, tx.h + 2 * u, withAlpha(t.accent, 0.1), `Pill ${i + 1}`, { radius: (tx.h + 2 * u) / 2, stroke: { c: withAlpha(t.accent, 0.35), w: Math.max(2, 0.1 * u) } });
    tx.x = r2(x + 2 * u); c.front(tx);
    x += tx.w + 6 * u;
  }
  letter(c, k, s, m, W - 2 * m, 30 * u, py - 6 * u);
}

/** L8. Brutalist frame: heavy inset border, header box with heavy brand + mono contacts. */
export function e6LhBrutal(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t, y } = s, { W, H, u } = c, f = 5 * u, bw = 0.9 * u;
  c.bg(t.bg);
  c.rect(f, f, W - 2 * f, H - 2 * f, NOF, 'Frame', { stroke: { c: t.ink, w: bw } });
  const hh = 22 * u;
  c.rect(f, f, W - 2 * f, hh, t.accent, 'Header box', { stroke: { c: t.ink, w: bw } });
  const onA = rd(t.accent, t.onAccent);
  const b = T(c, (k.brand ?? '').toUpperCase(), { x: f + 5 * u, y: 0, w: 56 * u, size: 6.4 * u, face: y.h, color: onA, name: 'Brand name', maxLines: 2 });
  b.y = r2(f + (hh - b.h) / 2);
  const cl = T(c, [k.phone, k.email, k.web].filter(Boolean).join('\n'), { x: W - f - 33 * u, y: 0, w: 28 * u, size: 2.25 * u, face: y.l, color: onA, name: 'Contacts', align: 'right', maxLines: 3 });
  cl.y = r2(f + (hh - cl.h) / 2);
  c.rect(f, H - f - 9 * u, W - 2 * f, bw, t.ink, 'Footer rule');
  tt(c, k.place, { x: f + 5 * u, y: H - f - 6 * u, w: 60 * u, size: 2.25, face: y.l, color: t.ink, name: 'Address', lines: 1 });
  tt(c, k.sub, { x: W - f - 40 * u, y: H - f - 6 * u, w: 35 * u, size: 2.25, face: y.l, color: t.ink, name: 'Tagline', align: 'right', lines: 1 });
  letter(c, k, s, f + 7 * u, W - 2 * f - 14 * u, f + hh + 8 * u, H - f - 14 * u);
}

/** L9. Side tab: coloured vertical tab on the right edge carrying the brand sideways, clean letter left. */
export function e6LhTab(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t, y } = s, { W, H, u } = c, m = 11 * u;
  c.bg(t.bg);
  const tw = 14 * u, tx0 = W - tw, th = 60 * u;
  c.rect(tx0, 0, tw, th, t.accent, 'Side tab', { radius: 0 });
  const onA = rd(t.accent, t.onAccent);
  const nm = T(c, (k.brand ?? '').toUpperCase(), { x: 0, y: 0, w: th - 14 * u, size: 3.6 * u, face: y.h, color: onA, name: 'Tab brand', maxLines: 1, ls: 0.16, extra: { rot: 90 } });
  c.hug(nm);
  nm.x = r2(tx0 + tw / 2 - nm.w / 2); nm.y = r2(8 * u + (th - 16 * u) / 2 - nm.h / 2 + 4 * u);
  c.overlapOk.add(nm.id);
  symbol6(c, k, tx0 + (tw - 7 * u) / 2, 5 * u, 7 * u, onA, onA, s);
  const b = word(c, k.brand, m, 11 * u, 60 * u, 4.2 * u, y.h, t.ink, 'Brand name', { anchor: 'left' });
  const sb = word(c, k.sub, m, (b ? b.y + b.h : 15 * u) + 0.8 * u, 60 * u, 2.25 * u, y.b, t.muted, 'Tagline', { anchor: 'left' });
  void sb;
  const fy = H - 10 * u;
  const cls = contactList(k);
  const cw = (W - tw - 2 * m) / Math.max(1, cls.length);
  hair(c, m, fy - 2.4 * u, W - tw - 2 * m, t.line, 'Footer rule', 0.1);
  cls.forEach((v, i) => tt(c, v, { x: m + i * cw, y: fy, w: cw - 2 * u, size: 2.25, face: y.b, color: t.muted, name: `Contact ${i + 1}`, lines: 2 }));
  letter(c, k, s, m, W - tw - 2 * m - 4 * u, 26 * u, fy - 6 * u);
}

/* =========================== INVOICES =========================== */

interface TblO { x: number; y: number; w: number; head?: string; headInk?: string; zebra?: string; num?: boolean; rule?: string; date?: boolean; hours?: boolean; ink?: string; mut?: string; size?: number; pad?: number }
/** Line-item table: header row, rows (optionally numbered / zebra / dated), amounts right. Returns bottom. */
function table(c: Ctx, k: Copy, s: St, o: TblO): number {
  const { t, y } = s, u = c.u, sz = o.size ?? SZ;
  const tot = totals6(k);
  const ink = o.ink ?? t.ink, mut = o.mut ?? t.muted;
  const wNum = o.num ? 6 * u : 0, wDate = o.date ? 13 * u : 0, wQ = 10 * u, wR = 15 * u, wA = 17 * u;
  const xD = o.x + wNum + wDate, wD = o.w - wNum - wDate - wQ - wR - wA;
  const pad = (o.pad ?? 2) * u;
  let yy = o.y;
  const hh = 6 * u;
  const hbg = o.head;
  if (hbg) c.rect(o.x, yy, o.w, hh, hbg, 'Table header');
  const hInk = o.headInk ?? (hbg ? rd(hbg, '#ffffff') : mut);
  const hy = yy + (hh - sz * 1.3 * u) / 2;
  const lab = (s0: string, x: number, w: number, a: TextObj['align'], nm: string) => tt(c, s0, { x, y: hy, w, size: sz * 0.98, face: y.l, color: hInk, name: nm, align: a, lines: 1 });
  if (o.num) lab('No.', o.x + 1.4 * u, wNum, 'left', 'Head no');
  if (o.date) lab('Date', o.x + wNum + 1.4 * u, wDate, 'left', 'Head date');
  lab('Description', xD + 1.4 * u, wD - 2 * u, 'left', 'Head description');
  lab(o.hours ? 'Hours' : 'Qty', xD + wD, wQ, 'right', 'Head qty');
  lab('Rate', xD + wD + wQ, wR, 'right', 'Head rate');
  lab('Amount', xD + wD + wQ + wR, wA - 1.4 * u, 'right', 'Head amount');
  yy += hh;
  if (!hbg) { c.rect(o.x, yy - 0.1 * u, o.w, Math.max(2, 0.14 * u), o.rule ?? t.ink, 'Header rule'); }
  tot.ls.forEach((l, i) => {
    const bg = o.zebra && i % 2 === 0 ? o.zebra : null;
    const d = T(c, l.d, { x: xD + 1.4 * u, y: 0, w: wD - 2.4 * u, size: sz * u, face: { ...y.b, weight: 600 }, color: bg ? rd(bg, ink) : ink, name: `Item ${i + 1}`, maxLines: 2 });
    const n = l.n ? T(c, l.n, { x: xD + 1.4 * u, y: 0, w: wD - 2.4 * u, size: sz * 0.92 * u, face: y.b, color: bg ? rd(bg, mut) : mut, name: `Item ${i + 1} note`, maxLines: 2 }) : null;
    const rh = d.h + (n ? n.h + 0.4 * u : 0) + 2 * pad;
    if (bg) { const z = c.rect(o.x, yy, o.w, rh, bg, `Row ${i + 1} fill`); c.drop(z); c.page.objects.splice(c.page.objects.indexOf(d), 0, z); }
    d.y = r2(yy + pad); if (n) n.y = r2(d.y + d.h + 0.4 * u);
    const rowT = (s0: string, x: number, w: number, nm: string) => { const o2 = T(c, s0, { x, y: yy + pad, w, size: sz * u, face: y.b, color: bg ? rd(bg, ink) : ink, name: nm, align: 'right', maxLines: 1 }); return o2; };
    if (o.num) T(c, String(i + 1).padStart(2, '0'), { x: o.x + 1.4 * u, y: yy + pad, w: wNum - 1.4 * u, size: sz * u, face: y.l, color: bg ? rd(bg, acc(s)) : acc(s), name: `Row ${i + 1} no`, maxLines: 1 });
    if (o.date) T(c, l.n ?? '', { x: o.x + wNum + 1.4 * u, y: yy + pad, w: wDate - 1.4 * u, size: sz * u, face: y.b, color: bg ? rd(bg, mut) : mut, name: `Row ${i + 1} date`, maxLines: 1 });
    if (o.date && n) c.drop(n);
    rowT(qty(l.q), xD + wD, wQ, `Row ${i + 1} qty`);
    rowT(money(l.r, tot.cur), xD + wD + wQ, wR, `Row ${i + 1} rate`);
    rowT(money(l.amt, tot.cur), xD + wD + wQ + wR, wA - 1.4 * u, `Row ${i + 1} amount`);
    const rh2 = o.date && n ? d.h + 2 * pad : rh;
    yy += rh2;
    if (!bg) c.rect(o.x, yy, o.w, Math.max(1.5, 0.06 * u), o.rule ?? t.line, `Row ${i + 1} rule`);
  });
  return yy;
}
/** Totals (subtotal, discount, tax, total, paid, due). Right aligned block of width w ending at xr. Returns bottom. */
function totalsBlock(c: Ctx, k: Copy, s: St, xr: number, y0: number, w: number, o: { totBg?: string; ink?: string; mut?: string; big?: number; label?: string } = {}): number {
  const { t, y } = s, u = c.u;
  const tot = totals6(k);
  const ink = o.ink ?? t.ink, mut = o.mut ?? t.muted;
  let yy = y0;
  const row = (l: string, v: string, nm: string) => {
    tt(c, l, { x: xr - w, y: yy, w: w * 0.55, size: SZ, face: y.b, color: mut, name: `${nm} label`, lines: 1 });
    tt(c, v, { x: xr - w * 0.45, y: yy, w: w * 0.45, size: SZ, face: y.b, color: ink, name: nm, align: 'right', lines: 1 });
    yy += 4.4 * u;
  };
  row('Subtotal', money(tot.sub, tot.cur), 'Subtotal');
  if (tot.discP) row(`Discount (${tot.discP}%)`, money(-tot.disc, tot.cur), 'Discount');
  if (tot.taxP) row(`${L(k, 'taxName', 'Tax')} (${tot.taxP}%)`, money(tot.tax, tot.cur), 'Tax');
  if (tot.paid) row('Paid', money(-tot.paid, tot.cur), 'Paid');
  yy += 1 * u;
  const bg = o.totBg ?? t.accent, on = rd(bg, t.onAccent);
  const bh = (o.big ?? 3.4) * 1.3 * u + 4 * u;
  c.rect(xr - w, yy, w, bh, bg, 'Total box', { radius: 0.8 * u });
  const tl = tt(c, o.label ?? (tot.paid ? 'Balance due' : 'Total due'), { x: xr - w + 2 * u, y: yy + (bh - SZ * 1.3 * u) / 2, w: w * 0.5, size: SZ, face: y.l, color: on, name: 'Total label', lines: 1 });
  if (tl) c.hug(tl);
  const tv = tt(c, money(tot.due, tot.cur), { x: xr - w * 0.55, y: 0, w: w * 0.55 - 2 * u, size: o.big ?? 3.4, face: y.h, color: on, name: 'Total', align: 'right', lines: 1 });
  if (tv) { c.hug(tv); if (tl && tv.x < tl.x + tl.w + 1 * u) { tv.size = Math.round(tv.size * 0.85); c.remeasure(tv); c.hug(tv); tv.x = Math.round((xr - 2 * u - tv.w) * 100) / 100; } }
  if (tv) tv.y = r2(yy + (bh - tv.h) / 2);
  return yy + bh;
}
/** Bill-to + meta (number / date / due). */
function billTo(c: Ctx, k: Copy, s: St, x: number, y0: number, w: number, o: { ink?: string; mut?: string; lab?: string } = {}): number {
  const { t, y } = s, u = c.u;
  const lab = tt(c, L(k, 'billLabel', 'Billed to'), { x, y: y0, w, size: SZ, face: y.l, color: o.lab ?? acc(s), name: 'Bill to label', lines: 1 })!;
  const v = tt(c, (L(k, 'billto') || '').split('|').join('\n'), { x, y: lab.y + lab.h + 1 * u, w, size: SZ, face: { ...y.b, lineH: 1.45 }, color: o.ink ?? t.ink, name: 'Bill to', lines: 5 });
  return v ? v.y + v.h : lab.y + lab.h;
}
function metaCol(c: Ctx, k: Copy, s: St, x: number, y0: number, w: number, o: { ink?: string; mut?: string; align?: TextObj['align']; rows?: [string, string][] } = {}): number {
  const { t, y } = s, u = c.u;
  const rows = o.rows ?? ([['Invoice no.', L(k, 'num')], ['Issue date', L(k, 'date')], [L(k, 'dueLabel', 'Due date'), L(k, 'due')]] as [string, string][]);
  let yy = y0;
  for (const [l, v] of rows) {
    if (!v) continue;
    tt(c, l, { x, y: yy, w: w * 0.5, size: SZ, face: y.l, color: o.mut ?? t.muted, name: `${l} label`, lines: 1 });
    tt(c, v, { x: x + w * 0.45, y: yy, w: w * 0.55, size: SZ, face: y.b, color: o.ink ?? t.ink, name: l, align: 'right', lines: 1 });
    yy += 4.2 * u;
  }
  return yy;
}
function payNote(c: Ctx, k: Copy, s: St, x: number, y0: number, w: number, o: { ink?: string; lab?: string } = {}): number {
  const { t, y } = s, u = c.u;
  if (!L(k, 'pay')) return y0;
  const a = tt(c, L(k, 'payLabel', 'Payment details'), { x, y: y0, w, size: SZ, face: y.l, color: o.lab ?? acc(s), name: 'Payment label', lines: 1 })!;
  const b = tt(c, L(k, 'pay').split('|').join('\n'), { x, y: a.y + a.h + 1 * u, w, size: SZ, face: { ...y.b, lineH: 1.45 }, color: o.ink ?? t.ink, name: 'Payment details', lines: 5 });
  return b ? b.y + b.h : a.y + a.h;
}
function brandBlock(c: Ctx, k: Copy, s: St, x: number, y0: number, o: { col?: string; size?: number; align?: 'left' | 'right'; mut?: string; maxW?: number } = {}): number {
  const { t, y } = s, u = c.u;
  const ms = (o.size ?? 3.6) * 1.8 * u;
  const col = o.col ?? t.ink;
  symbol6(c, k, x, y0, ms, rd(t.bg, t.accent, 3) === t.accent ? t.accent : col, col, s);
  const b = word(c, k.brand, x + ms + 2 * u, 0, (o.maxW ?? 48 * u) - ms - 2 * u, (o.size ?? 3.6) * u, y.h, col, 'Brand name', { anchor: 'left' });
  if (b) b.y = r2(y0 + (ms - b.h) / 2);
  const ad = tt(c, [k.place, k.email, k.phone].filter(Boolean).join('\n'), { x, y: y0 + ms + 2 * u, w: Math.min(44 * u, o.maxW ?? 44 * u), size: SZ, face: { ...y.b, lineH: 1.45 }, color: o.mut ?? t.muted, name: 'Sender details', lines: 4 });
  return ad ? ad.y + ad.h : y0 + ms;
}

/** I1. Luxe: centred mark + brand, italic serif "Invoice", centred meta row, hairline table, script thank-you. */
export function e6InvLuxe(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t, y } = s, { W, H, u } = c, m = 11 * u, cx = W / 2;
  c.bg(t.bg);
  if (L(k, 'grain')) grain(c, t.ink, 1600, 0.035);
  symbol6(c, k, cx - 3.5 * u, 8 * u, 7 * u, t.accent, t.ink, s);
  word(c, (k.brand ?? '').toUpperCase(), cx, 17 * u, 80 * u, 3 * u, y.h, t.ink, 'Brand name', { ls: 0.24 });
  const title = word(c, L(k, 'title', 'Invoice'), cx, 23 * u, 80 * u, 10 * u, y.i, acc(s), 'Title');
  const ry = (title ? title.y + title.h : 34 * u) + 2 * u;
  c.rect(m, ry, W - 2 * m, 0.1 * u, t.accent, 'Rule');
  const meta = [['No.', L(k, 'num')], ['Issued', L(k, 'date')], ['Due', L(k, 'due')]].filter(([, v]) => v);
  const mw = (W - 2 * m) / meta.length;
  meta.forEach(([l, v], i) => {
    word(c, l!.toUpperCase(), m + mw * (i + 0.5), ry + 2 * u, mw, 2.25 * u, y.l, t.muted, `${l} label`, { ls: 0.2 });
    word(c, v, m + mw * (i + 0.5), ry + 5.4 * u, mw, 2.6 * u, y.b, t.ink, `${l}`);
  });
  c.rect(m, ry + 10 * u, W - 2 * m, 0.1 * u, t.accent, 'Rule');
  const bt = billTo(c, k, s, m, ry + 14 * u, 50 * u);
  const fromY = metaCol(c, k, s, W - m - 40 * u, ry + 14 * u, 40 * u, { rows: [['From', k.brand ?? ''], ['Email', k.email ?? ''], ['Phone', k.phone ?? '']] });
  const tb = table(c, k, s, { x: m, y: Math.max(bt, fromY) + 6 * u, w: W - 2 * m, rule: t.accent });
  const tot = totalsBlock(c, k, s, W - m, tb + 5 * u, 42 * u, { totBg: t.ink });
  payNote(c, k, s, m, tb + 5 * u, 34 * u);
  if (tot + 8 * u < H - 21 * u) word(c, L(k, 'thanks', 'Thank you'), cx, H - 21 * u, 70 * u, 7 * u, y.s, acc(s), 'Thank you');
  if (tot < H - 11 * u) word(c, k.web, cx, H - 8 * u, 70 * u, 2.25 * u, y.l, t.muted, 'Website', { ls: 0.2 });
}

/** I2. Amount-due hero: brand left, accent hero card top right with the amount due and due date, table below. */
export function e6InvHero(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t, y } = s, { W, H, u } = c, m = 9 * u;
  c.bg(t.bg);
  const tot = totals6(k);
  const hw = 42 * u, hh = 30 * u, hx = W - m - hw, hy = 8 * u;
  const by0 = brandBlock(c, k, s, m, 9 * u, { maxW: hx - m - 4 * u });
  c.rect(hx, hy, hw, hh, t.accent, 'Hero card', { radius: 2 * u });
  const on = rd(t.accent, t.onAccent);
  tt(c, 'Amount due', { x: hx + 4 * u, y: hy + 4 * u, w: hw - 8 * u, size: SZ, face: y.l, color: on, name: 'Hero label', lines: 1 });
  const big = tt(c, money(tot.due, tot.cur), { x: hx + 4 * u, y: hy + 8.4 * u, w: hw - 8 * u, size: 7, face: y.h, color: on, name: 'Hero amount', lines: 1 });
  tt(c, `Due ${L(k, 'due')}`, { x: hx + 4 * u, y: (big ? big.y + big.h : hy + 18 * u) + 1.6 * u, w: hw - 8 * u, size: SZ, face: y.b, color: on, name: 'Hero due', lines: 1 });
  tt(c, `Invoice ${L(k, 'num')}  ·  ${L(k, 'date')}`, { x: hx + 4 * u, y: hy + hh - 6 * u, w: hw - 8 * u, size: SZ, face: y.b, color: on, name: 'Hero meta', lines: 1 });
  const y1 = Math.max(by0, hy + hh) + 7 * u;
  const bt = billTo(c, k, s, m, y1, 50 * u);
  const tb = table(c, k, s, { x: m, y: bt + 6 * u, w: W - 2 * m, head: t.bg2, headInk: rd(t.bg2, t.ink) });
  totalsBlock(c, k, s, W - m, tb + 5 * u, 42 * u, { totBg: t.ink });
  payNote(c, k, s, m, tb + 5 * u, 34 * u);
  hair(c, m, H - 10 * u, W - 2 * m, t.line, 'Footer rule', 0.1);
  tt(c, L(k, 'terms', 'Payment due within 14 days. Thank you for your business.'), { x: m, y: H - 8 * u, w: W - 2 * m, size: SZ, face: y.b, color: t.muted, name: 'Terms', lines: 1 });
}

/** I3. Summary panel: light top half with brand, meta and table; dark full-width panel at the foot with payment + totals. */
export function e6InvPanel(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t, y } = s, { W, H, u } = c, m = 10 * u;
  c.bg(t.bg);
  const dark = L(k, 'panel') || t.ink;
  brandBlock(c, k, s, m, 9 * u);
  word(c, L(k, 'title', 'Invoice').toUpperCase(), W - m, 9 * u, 50 * u, 6 * u, y.h, t.ink, 'Title', { anchor: 'right', ls: 0.1 });
  metaCol(c, k, s, W - m - 40 * u, 19 * u, 40 * u);
  const bt = billTo(c, k, s, m, 36 * u, 50 * u);
  const tb = table(c, k, s, { x: m, y: Math.max(bt, 46 * u) + 5 * u, w: W - 2 * m, zebra: t.bg2 });
  const ph = Math.max(36 * u, H - tb - 12 * u);
  const py = H - ph;
  c.rect(0, py, W, ph, dark, 'Summary panel');
  const onD = rd(dark, '#ffffff'), muD = rd(dark, mix(onD, dark, 0.3));
  const ay = py + 9 * u;
  payNote(c, k, s, m, ay, 34 * u, { ink: onD, lab: rd(dark, t.accent) });
  totalsBlock(c, k, s, W - m, ay, 42 * u, { ink: onD, mut: muD, totBg: t.accent, big: 4 });
  tt(c, L(k, 'terms', 'Thank you for your business.'), { x: m, y: H - 9 * u, w: W - 2 * m, size: SZ, face: y.b, color: muD, name: 'Terms', lines: 1 });
}

/** I4. Swiss numbered: heavy grotesk title, red rule, numbered rows, three-column header facts. */
export function e6InvSwiss(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t, y } = s, { W, H, u } = c, m = 9 * u;
  c.bg(t.bg);
  const title = tt(c, L(k, 'title', 'Invoice'), { x: m, y: 8 * u, w: 70 * u, size: 13, face: y.h, color: t.ink, name: 'Title', lines: 1 })!;
  c.rect(m, title.y + title.h + 2 * u, W - 2 * m, 0.9 * u, t.accent, 'Accent rule');
  const top = title.y + title.h + 6 * u;
  const cw = (W - 2 * m) / 3;
  const col = (i: number, lab: string, v: string) => {
    tt(c, lab, { x: m + i * cw, y: top, w: cw - 3 * u, size: SZ, face: y.l, color: acc(s), name: `${lab} label`, lines: 1 });
    tt(c, v, { x: m + i * cw, y: top + 4 * u, w: cw - 3 * u, size: SZ, face: { ...y.b, lineH: 1.45 }, color: t.ink, name: lab, lines: 6 });
  };
  col(0, 'From', [k.brand, k.place, k.email].filter(Boolean).join('\n'));
  col(1, 'Billed to', (L(k, 'billto') || '').split('|').join('\n'));
  col(2, 'Details', [`No. ${L(k, 'num')}`, `Issued ${L(k, 'date')}`, `Due ${L(k, 'due')}`].join('\n'));
  const tb = table(c, k, s, { x: m, y: top + 26 * u, w: W - 2 * m, num: true, rule: t.ink });
  totalsBlock(c, k, s, W - m, tb + 5 * u, 44 * u, { totBg: t.ink });
  payNote(c, k, s, m, tb + 5 * u, 34 * u);
  tt(c, k.web, { x: m, y: H - 8 * u, w: 50 * u, size: SZ, face: y.l, color: t.muted, name: 'Website', lines: 1 });
}

/** I5. Timesheet: dated hourly rows, hours total chip, brand bar on top. */
export function e6InvHours(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t, y } = s, { W, H, u } = c, m = 9 * u;
  c.bg(t.bg);
  c.rect(0, 0, W, 2 * u, t.accent, 'Top bar');
  const bb = brandBlock(c, k, s, m, 9 * u);
  word(c, L(k, 'title', 'Timesheet invoice'), W - m, 9.6 * u, 52 * u, 4.6 * u, y.h, t.ink, 'Title', { anchor: 'right' });
  metaCol(c, k, s, W - m - 40 * u, 17 * u, 40 * u);
  const tot = totals6(k);
  const hrs = tot.ls.reduce((a, l) => a + l.q, 0);
  const bt = billTo(c, k, s, m, Math.max(bb, 33 * u) + 3 * u, 50 * u);
  const chip = tt(c, `${qty(hrs)} hours logged`, { x: 0, y: 0, w: 40 * u, size: SZ, face: y.l, color: rd(t.bg2, t.ink), name: 'Hours chip text', lines: 1 })!;
  c.hug(chip);
  const cxr = W - m - chip.w - 4 * u, cyy = bt - chip.h - 2 * u;
  c.rect(cxr, cyy - 1 * u, chip.w + 4 * u, chip.h + 2 * u, t.bg2, 'Hours chip', { radius: 3 * u });
  chip.x = r2(cxr + 2 * u); chip.y = r2(cyy); c.front(chip);
  const tb = table(c, k, s, { x: m, y: bt + 6 * u, w: W - 2 * m, date: true, hours: true, head: t.accent });
  totalsBlock(c, k, s, W - m, tb + 5 * u, 42 * u);
  payNote(c, k, s, m, tb + 5 * u, 34 * u);
  tt(c, L(k, 'terms', 'Hours rounded to the nearest quarter hour.'), { x: m, y: H - 8 * u, w: W - 2 * m, size: SZ, face: y.b, color: t.muted, name: 'Terms', lines: 1 });
}

/** I6. Milestone: payment schedule bar (paid / this invoice / remaining) above the table. */
export function e6InvMilestone(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t, y } = s, { W, H, u } = c, m = 9 * u;
  c.bg(t.bg);
  const bb = brandBlock(c, k, s, m, 9 * u);
  word(c, L(k, 'title', 'Invoice'), W - m, 9 * u, 50 * u, 6.4 * u, y.h, t.ink, 'Title', { anchor: 'right' });
  metaCol(c, k, s, W - m - 40 * u, 19 * u, 40 * u);
  const sy = Math.max(bb, 34 * u) + 4 * u;
  tt(c, L(k, 'project', 'Project schedule'), { x: m, y: sy, w: 60 * u, size: SZ, face: y.l, color: acc(s), name: 'Schedule label', lines: 1 });
  const steps = (L(k, 'steps') || 'Deposit|30|paid;Design|40|this;Delivery|30|next').split(';').map((x) => x.split('|'));
  let x = m;
  const bw = W - 2 * m, by0 = sy + 5 * u, bh = 3 * u;
  steps.forEach(([nm, pct, st0], i) => {
    const w = (bw * Number(pct)) / 100;
    const col = st0 === 'paid' ? t.ink : st0 === 'this' ? t.accent : t.bg2;
    c.rect(x + (i ? 0.4 * u : 0), by0, w - (i ? 0.4 * u : 0), bh, col, `Stage ${i + 1} bar`, { radius: 0.4 * u });
    tt(c, `${nm} · ${pct}%`, { x: x + (i ? 0.4 * u : 0), y: by0 + bh + 1.4 * u, w: w - 1 * u, size: SZ, face: { ...y.b, weight: 600 }, color: t.ink, name: `Stage ${i + 1}`, lines: 1 });
    tt(c, st0 === 'paid' ? 'Paid' : st0 === 'this' ? 'This invoice' : 'Upcoming', { x: x + (i ? 0.4 * u : 0), y: by0 + bh + 5.2 * u, w: w - 1 * u, size: SZ, face: y.b, color: st0 === 'this' ? acc(s) : t.muted, name: `Stage ${i + 1} status`, lines: 1 });
    x += w;
  });
  const bt = billTo(c, k, s, m, by0 + 16 * u, 50 * u);
  const tb = table(c, k, s, { x: m, y: bt + 5 * u, w: W - 2 * m, rule: t.ink });
  totalsBlock(c, k, s, W - m, tb + 5 * u, 42 * u);
  payNote(c, k, s, m, tb + 5 * u, 34 * u);
  tt(c, L(k, 'terms', 'Thank you — the next stage begins on receipt of payment.'), { x: m, y: H - 8 * u, w: W - 2 * m, size: SZ, face: y.b, color: t.muted, name: 'Terms', lines: 1 });
}

/** I7. Estimate: validity note, line items, totals and an acceptance box with signature / date lines. */
export function e6InvQuote(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t, y } = s, { W, H, u } = c, m = 9 * u;
  c.bg(t.bg);
  c.rect(0, 0, 2.4 * u, H, t.accent, 'Edge');
  const bb = brandBlock(c, k, s, m, 9 * u);
  word(c, L(k, 'title', 'Estimate'), W - m, 9 * u, 50 * u, 6.4 * u, y.h, t.ink, 'Title', { anchor: 'right' });
  metaCol(c, k, s, W - m - 40 * u, 19 * u, 40 * u, { rows: [['Estimate no.', L(k, 'num')], ['Date', L(k, 'date')], ['Valid until', L(k, 'valid')]] });
  const bt = billTo(c, k, s, m, Math.max(bb, 34 * u) + 4 * u, 50 * u, {});
  const tb = table(c, k, s, { x: m, y: bt + 6 * u, w: W - 2 * m, head: t.ink });
  totalsBlock(c, k, s, W - m, tb + 5 * u, 42 * u, { label: 'Estimate total' });
  const ay = tb + 5 * u, aw = W - 2 * m - 48 * u, ah = 30 * u;
  c.rect(m, ay, aw, ah, t.bg2, 'Acceptance box', { radius: 1.2 * u });
  tt(c, 'Acceptance', { x: m + 3 * u, y: ay + 3 * u, w: aw - 6 * u, size: SZ, face: y.l, color: rd(t.bg2, t.accent), name: 'Acceptance label', lines: 1 });
  tt(c, L(k, 'accept', 'To accept this estimate, sign below and return a copy. Prices are fixed until the date shown.'), { x: m + 3 * u, y: ay + 7 * u, w: aw - 6 * u, size: SZ, face: y.b, color: rd(t.bg2, t.ink), name: 'Acceptance text', lines: 3, maxH: 10 * u });
  for (const [i, lab] of ['Signature', 'Date'].entries()) {
    const ly = ay + 20 * u + i * 0 , x = m + 3 * u + i * ((aw - 6 * u) * 0.62);
    const lw = i ? (aw - 6 * u) * 0.38 : (aw - 6 * u) * 0.56;
    c.rect(x, ly, lw, Math.max(2, 0.1 * u), rd(t.bg2, t.ink), `${lab} line`);
    tt(c, lab, { x, y: ly + 1 * u, w: lw, size: SZ, face: y.b, color: rd(t.bg2, t.muted), name: `${lab} label`, lines: 1 });
  }
}

/** I8. Big number: giant invoice number in accent, status pill, mono table. */
export function e6InvNumber(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t, y } = s, { W, H, u } = c, m = 9 * u;
  c.bg(t.bg);
  tt(c, L(k, 'title', 'Invoice'), { x: m, y: 8 * u, w: 40 * u, size: 2.6, face: y.l, color: t.ink, name: 'Title', lines: 1 });
  const num = tt(c, L(k, 'num'), { x: m, y: 12 * u, w: W - 2 * m - 30 * u, size: 17, face: y.h, color: acc(s), name: 'Invoice number', lines: 1 })!;
  const st0 = L(k, 'status', 'Due');
  const pt = tt(c, st0.toUpperCase(), { x: 0, y: 0, w: 30 * u, size: SZ, face: y.l, color: rd(t.ink, t.bg), name: 'Status text', lines: 1 })!;
  c.hug(pt);
  const px = W - m - pt.w - 5 * u, py = num.y + (num.h - pt.h) / 2 - 1.2 * u;
  c.rect(px, py, pt.w + 5 * u, pt.h + 2.4 * u, t.ink, 'Status pill', { radius: (pt.h + 2.4 * u) / 2 });
  pt.x = r2(px + 2.5 * u); pt.y = r2(py + 1.2 * u); c.front(pt);
  const top = num.y + num.h + 6 * u;
  hair(c, m, top - 2 * u, W - 2 * m, t.ink, 'Rule', 0.2);
  const cw = (W - 2 * m) / 3;
  const col = (i: number, lab: string, v: string) => {
    tt(c, lab, { x: m + i * cw, y: top + 1 * u, w: cw - 3 * u, size: SZ, face: y.l, color: t.muted, name: `${lab} label`, lines: 1 });
    tt(c, v, { x: m + i * cw, y: top + 5 * u, w: cw - 3 * u, size: SZ, face: { ...y.b, lineH: 1.45 }, color: t.ink, name: lab, lines: 6 });
  };
  col(0, 'From', [k.brand, k.place, k.email].filter(Boolean).join('\n'));
  col(1, 'To', (L(k, 'billto') || '').split('|').join('\n'));
  col(2, 'Dates', [`Issued ${L(k, 'date')}`, `Due ${L(k, 'due')}`].join('\n'));
  const tb = table(c, k, s, { x: m, y: top + 27 * u, w: W - 2 * m, zebra: t.bg2 });
  totalsBlock(c, k, s, W - m, tb + 5 * u, 42 * u, { totBg: t.accent });
  payNote(c, k, s, m, tb + 5 * u, 34 * u);
  tt(c, k.web, { x: m, y: H - 8 * u, w: 50 * u, size: SZ, face: y.l, color: t.muted, name: 'Website', lines: 1 });
}

/** I9. Glass header: gradient mesh header band with frosted meta cards, clean table below. */
export function e6InvGlass(c: Ctx, k: Copy) {
  const s = sty6(c, k), { t, y } = s, { W, H, u } = c, m = 9 * u;
  c.bg(t.bg);
  const hh = 42 * u;
  c.rect(0, 0, W, hh, { t: 'linear', angle: 120, stops: [{ o: 0, c: mix(t.accent, '#000000', 0.12) }, { o: 1, c: mix(t.accent, '#000000', 0.3) }] }, 'Header');
  c.ellipse(W * 0.62, -hh * 0.4, hh * 1.1, hh * 1.1, { t: 'radial', cx: 0.5, cy: 0.5, r: 0.5, stops: [{ o: 0, c: withAlpha(mix(t.accent, '#000000', 0.4), 0.6) }, { o: 1, c: withAlpha(t.accent, 0) }] }, 'Glow');
  const on = '#ffffff';
  const b = word(c, k.brand, m, 9 * u, 60 * u, 4.4 * u, y.h, on, 'Brand name', { anchor: 'left' });
  word(c, L(k, 'title', 'Invoice'), W - m, 8 * u, 50 * u, 7 * u, y.h, on, 'Title', { anchor: 'right' });
  void b;
  const glass = withAlpha('#000000', 0.18);
  const cards: [string, string][] = [['Invoice no.', L(k, 'num')], ['Issued', L(k, 'date')], ['Due', L(k, 'due')]];
  const cw = (W - 2 * m - 8 * u) / 3;
  cards.forEach(([l, v], i) => {
    const x = m + i * (cw + 4 * u), yy = 22 * u;
    c.rect(x, yy, cw, 14 * u, glass, `Glass card ${i + 1}`, { radius: 2 * u, stroke: { c: withAlpha('#ffffff', 0.5), w: Math.max(2, 0.12 * u) } });
    tt(c, l, { x: x + 3 * u, y: yy + 2.6 * u, w: cw - 6 * u, size: SZ, face: y.l, color: on, name: `${l} label`, lines: 1 });
    tt(c, v, { x: x + 3 * u, y: yy + 7 * u, w: cw - 6 * u, size: 3.4, face: y.h, color: on, name: l, lines: 1 });
  });
  const bt = billTo(c, k, s, m, hh + 8 * u, 50 * u);
  metaCol(c, k, s, W - m - 44 * u, hh + 8 * u, 44 * u, { rows: [['From', k.brand ?? ''], ['Email', k.email ?? ''], ['Phone', k.phone ?? '']] });
  const tb = table(c, k, s, { x: m, y: bt + 7 * u, w: W - 2 * m, head: t.bg2, headInk: rd(t.bg2, t.ink) });
  totalsBlock(c, k, s, W - m, tb + 5 * u, 42 * u);
  payNote(c, k, s, m, tb + 5 * u, 34 * u);
  tt(c, L(k, 'terms', 'Thank you for your business.'), { x: m, y: H - 8 * u, w: W - 2 * m, size: SZ, face: y.b, color: t.muted, name: 'Terms', lines: 1 });
}
void centerV; void vhair; void NOF;
