/**
 * W4-C office documents on A4 (u = 1 % of the width, H = 141 u): letterheads (with a full sample letter) and
 * invoices / quotes / receipts (amounts computed from `items: "desc|qty|rate"`, tax % from labels.tax).
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { P, initials, logo, bottom, brandCol, contacts, dotsD, hatchD, lockup, mix, num, onColor, paper, pp, readable, ringsD, usd, vc, withAlpha, ellPts } from './w4c-kit.ts';

const kindOf = (k: Copy) => (k.labels?.mark as 'circle' | 'square' | 'hex' | 'diamond' | 'ring' | 'leaf' | undefined) ?? 'circle';

/* ================= letter body ================= */
function letter(c: Ctx, k: Copy, x: number, y0: number, w: number, y1: number, ink: string, muted: string, acc: string) {
  const { u } = c;
  for (let s = 1; ; s -= 0.05) {
    const mark = c.page.objects.length;
    const size = 1.72 * u * s;
    let y = y0;
    const t = (str: string, o: { size?: number; color?: string; role?: 'body' | 'head' | 'label'; gap?: number; name?: string; align?: 'left' | 'right' } = {}) => {
      const tt = c.text(str, { x, y, w, size: o.size ?? size, role: o.role ?? 'body', name: o.name ?? 'Letter text', color: o.color ?? ink, align: o.align ?? 'left', lineH: 1.55 });
      y = tt.y + tt.h + (o.gap ?? size * 0.9);
      return tt;
    };
    if (k.date) t(k.date, { color: muted, gap: size * 1.6, name: 'Date', align: 'left' });
    if (k.labels?.to) t(k.labels.to, { gap: size * 1.8, name: 'Recipient' });
    if (k.head) t(k.head, { role: 'head', size: size * 1.08, gap: size * 1.3, name: 'Subject', color: ink });
    for (const p of (k.body ?? '').split('\n\n')) t(p, { gap: size * 1.0, name: 'Paragraph' });
    y += size * 0.6;
    t(k.labels?.close ?? 'Kind regards,', { gap: size * 3.6, name: 'Closing' });
    const sg = t(k.name ?? '', { role: 'head', size: size * 1.05, gap: size * 0.2, name: 'Signer name' });
    void sg;
    if (k.role) t(k.role, { color: acc, gap: 0, name: 'Signer role' });
    if (y <= y1 || s < 0.75) return;
    c.page.objects.length = mark;
  }
}

/* ================= letterheads ================= */
/** Top colour band with lockup (left) and contacts (right), letter, thin footer band with address. */
export function w4cLhBand(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg('#ffffff');
  const band = brandCol(pal), onB = onColor(band);
  const hh = 20 * u;
  c.rect(0, 0, W, hh, band, 'Header band');
  c.path(W * 0.45, 0, W * 0.55, hh, hatchD(W * 0.55, hh, 2.2 * u, 0.12 * u), withAlpha(onB, 0.08), 'Header hatch');
  lockup(c, k, 8 * u, hh / 2 - 4.5 * u, 9 * u, { ink: onB, muted: withAlpha(onB, 0.85), markBg: pal.dark ? pal.accent : onB, markFg: pal.dark ? pal.onAccent : band, kind: kindOf(k), maxW: W * 0.5, tagline: k.sub });
  const rows = contacts(k, false);
  const g: Obj[] = [];
  let y = 0;
  for (const r of rows) { const t = c.text(r.text, { x: W * 0.55, y, w: W * 0.45 - 8 * u - 3 * u, size: 1.55 * u, name: 'Contact', color: onB, align: 'right', maxLines: 1 }); c.hug(t); g.push(t, c.icon(r.icon, t.x - 2.6 * u, y + 0.15 * u, 1.8 * u, onB, 'Contact icon')); y = t.y + t.h + 0.6 * u; }
  const top = Math.min(...g.map((o) => o.y)), bt = bottom(g);
  for (const o of g) { o.x = Math.round((o.x + (W - 8 * u) - Math.max(...g.map((q) => q.x + q.w))) * 100) / 100; o.y = Math.round((o.y + hh / 2 - (top + bt) / 2) * 100) / 100; }
  c.rect(0, hh, W, 0.7 * u, pal.accent2, 'Accent rule');
  const pp2 = paper(pal);
  c.rect(0, H - 6 * u, W, 6 * u, band, 'Footer band');
  vc(c.text(k.place ?? '', { x: 8 * u, y: 0, w: W - 16 * u, size: 1.5 * u, name: 'Address', color: onB, align: 'center', maxLines: 1 }), H - 3 * u);
  letter(c, k, 12 * u, hh + 12 * u, W - 24 * u, H - 12 * u, pp2.ink, pp2.muted, readable(pal.accent, '#ffffff'));
}

/** Left rail: coloured strip + vertical brand name; contacts listed low in a narrow left column; letter on the right. */
export function w4cLhRail(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg('#ffffff');
  const band = brandCol(pal), onB = onColor(band);
  const rw = 7 * u;
  c.rect(0, 0, rw, H, band, 'Rail');
  c.rect(rw, 0, 0.6 * u, H, pal.accent2, 'Rail edge');
  const vt = c.text((k.brand ?? '').toUpperCase(), { x: 0, y: 0, w: H * 0.5, size: 2.2 * u, role: 'label', name: 'Vertical brand', color: onB, maxLines: 1 });
  c.hug(vt);
  vt.rot = -90; c.overlapOk.add(vt.id); vt.x = Math.round((rw / 2 - vt.w / 2) * 100) / 100; vt.y = Math.round((H - 12 * u - vt.w / 2 - vt.h / 2) * 100) / 100;
  const pp2 = paper(pal), acc = readable(pal.accent, '#ffffff');
  const lx = rw + 7 * u;
  lockup(c, k, lx, 8 * u, 8 * u, { ink: pp2.ink, muted: pp2.muted, markBg: band, markFg: onB, kind: kindOf(k), maxW: W * 0.6, tagline: k.sub });
  const colW = 26 * u;
  c.rect(lx, 21 * u, W - lx - 8 * u, 0.15 * u, withAlpha(pp2.ink, 0.25), 'Header rule');
  let y = H - 34 * u;
  for (const r of contacts(k)) {
    c.icon(r.icon, lx, y, 1.8 * u, acc, 'Contact icon');
    const t = c.text(r.text, { x: lx, y: y + 2.4 * u, w: colW - 2 * u, size: 1.45 * u, name: 'Contact', color: pp2.muted, maxLines: 2 });
    y = t.y + t.h + 1.6 * u;
  }
  letter(c, k, lx + colW + 2 * u, 30 * u, W - lx - colW - 10 * u, H - 10 * u, pp2.ink, pp2.muted, acc);
}

/** Geometric corners: arcs top-right and bottom-left, lockup top-left, icon contact row in the footer. */
export function w4cLhCorner(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg('#ffffff');
  const band = brandCol(pal), onB = onColor(band);
  const s1 = 34 * u;
  c.path(W - s1, 0, s1, s1, pp([[0, 0], [s1, 0], [s1, s1]]), band, 'Corner triangle');
  c.path(W - s1 * 0.62, 0, s1 * 0.62, s1 * 0.62, pp([[0, 0], [s1 * 0.62, 0], [s1 * 0.62, s1 * 0.62]]), pal.accent2, 'Corner triangle small');
  c.path(-s1 * 0.4, H - s1 * 0.6, s1, s1, ringsD(s1, 5, 0.18 * u), withAlpha(band, 0.35), 'Corner rings');
  const pp2 = paper(pal), acc = readable(pal.accent, '#ffffff');
  lockup(c, k, 9 * u, 9 * u, 9 * u, { ink: pp2.ink, muted: pp2.muted, markBg: band, markFg: onB, kind: kindOf(k), maxW: W * 0.58, tagline: k.sub });
  const fy = H - 11 * u;
  c.rect(9 * u, fy - 2 * u, W - 18 * u, 0.15 * u, withAlpha(pp2.ink, 0.2), 'Footer rule');
  const rows = contacts(k, false);
  const cw = (W - 18 * u) / Math.max(rows.length, 1);
  rows.forEach((r, i) => {
    c.circle(9 * u + i * cw + 1.6 * u, fy + 1.6 * u, 1.6 * u, band, 'Contact disc');
    c.icon(r.icon, 9 * u + i * cw + 0.75 * u, fy + 0.75 * u, 1.7 * u, onB, 'Contact icon');
    vc(c.text(r.text, { x: 9 * u + i * cw + 4.2 * u, y: 0, w: cw - 5 * u, size: 1.4 * u, name: 'Contact', color: pp2.ink, maxLines: 2 }), fy + 1.6 * u);
  });
  letter(c, k, 12 * u, 34 * u, W - 24 * u, fy - 6 * u, pp2.ink, pp2.muted, acc);
}

/** Classic centred letterhead: logo, brand, tagline and double rule; centred footer address line. */
export function w4cLhClassic(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bgc = pal.dark ? '#fffdf8' : pal.bg === '#ffffff' ? '#ffffff' : mix(pal.bg, '#ffffff', 0.6);
  c.bg(bgc);
  const pp2 = paper(pal), acc = readable(pal.dark ? pal.bg : pal.accent, bgc);
  const ls = 8 * u;
  const lg = c.circle(W / 2, 8 * u + ls / 2, ls / 2, { t: 'none' }, 'Seal ring', { stroke: { c: acc, w: 0.25 * u } });
  void lg;
  if (k.icon) c.icon(k.icon, W / 2 - ls * 0.27, 8 * u + ls * 0.23, ls * 0.54, acc, 'Seal icon');
  const b = c.text(k.brand ?? '', { x: 10 * u, y: 18 * u, w: W - 20 * u, size: 3.6 * u, role: 'head', name: 'Brand', color: pp2.ink, align: 'center', maxLines: 1 });
  const t = k.sub ? c.text(k.sub, { x: 10 * u, y: b.y + b.h + 0.8 * u, w: W - 20 * u, size: 1.5 * u, role: 'label', name: 'Tagline', color: acc, align: 'center', maxLines: 1 }) : b;
  const ry = t.y + t.h + 2.6 * u;
  c.rect(10 * u, ry, W - 20 * u, 0.25 * u, acc, 'Rule');
  c.rect(10 * u, ry + 0.8 * u, W - 20 * u, 0.08 * u, acc, 'Rule fine');
  c.rect(10 * u, H - 13 * u, W - 20 * u, 0.08 * u, acc, 'Footer rule fine');
  c.rect(10 * u, H - 12.2 * u, W - 20 * u, 0.25 * u, acc, 'Footer rule');
  c.text([k.place, k.phone, k.email, k.web].filter(Boolean).join('   ·   '), { x: 8 * u, y: H - 9.6 * u, w: W - 16 * u, size: 1.45 * u, name: 'Footer contacts', color: pp2.muted, align: 'center', maxLines: 2 });
  letter(c, k, 14 * u, ry + 9 * u, W - 28 * u, H - 17 * u, pp2.ink, pp2.muted, acc);
}

/* ================= invoices ================= */
interface Calc { rows: string[][]; sub: number; tax: number; disc: number; total: number; rate: number }
function calc(k: Copy): Calc {
  const rows = (k.items ?? []).map(P);
  const sub = rows.reduce((s, r) => s + num(r[1]) * num(r[2]), 0);
  const rate = num(k.labels?.tax);
  const disc = num(k.labels?.discount);
  const tax = Math.round((sub - disc) * rate) / 100;
  return { rows, sub, tax, disc, total: sub - disc + tax, rate };
}
const cur = (k: Copy) => k.labels?.currency ?? '$';
const docType = (k: Copy) => k.head ?? 'Invoice';

/** Items table: Description | Qty | Rate | Amount. Returns bottom y. */
function itemsTable(c: Ctx, k: Copy, x: number, y: number, w: number, o: { headBg: string; headFg: string; ink: string; muted: string; zebra?: string; rule: string; rowH?: number; size?: number; headRole?: 'label' | 'head' }) {
  const { u } = c;
  const C = calc(k);
  const size = o.size ?? 1.65 * u, rh = o.rowH ?? 5.2 * u;
  const cx = [x, x + w * 0.52, x + w * 0.64, x + w * 0.81, x + w];
  const heads = P(k.labels?.cols ?? 'Description|Qty|Rate|Amount');
  c.rect(x, y, w, rh, o.headBg, 'Table header', { radius: 0.3 * u });
  heads.forEach((h, i) => vc(c.text(h, { x: cx[i]! + 1.4 * u, y: 0, w: cx[i + 1]! - cx[i]! - 2.8 * u, size: size * 0.92, role: o.headRole ?? 'label', name: 'Column head', color: o.headFg, align: i ? 'right' : 'left', maxLines: 1 }), y + rh / 2));
  let yy = y + rh;
  C.rows.forEach((r, j) => {
    const q = num(r[1]), rt = num(r[2]);
    const rowH = r[3] ? rh * 1.45 : rh;
    if (o.zebra && j % 2) c.rect(x, yy, w, rowH, o.zebra, 'Table stripe');
    c.rect(x, yy + rowH - 0.08 * u, w, 0.08 * u, o.rule, 'Row rule');
    const d = c.text(r[0] ?? '', { x: cx[0]! + 1.4 * u, y: 0, w: cx[1]! - cx[0]! - 2.8 * u, size, role: 'head', name: 'Item', color: o.ink, maxLines: 1 });
    if (r[3]) { d.y = yy + rowH * 0.18; c.text(r[3], { x: cx[0]! + 1.4 * u, y: d.y + d.h + 0.1 * u, w: cx[1]! - cx[0]! - 2.8 * u, size: size * 0.85, name: 'Item note', color: o.muted, maxLines: 1 }); } else vc(d, yy + rowH / 2);
    [String(q), usd(rt, cur(k)), usd(q * rt, cur(k))].forEach((v, i) => vc(c.text(v, { x: cx[i + 1]! + 1 * u, y: 0, w: cx[i + 2]! - cx[i + 1]! - 2.4 * u, size, name: 'Cell', color: o.ink, align: 'right', maxLines: 1 }), yy + rowH / 2));
    yy += rowH;
  });
  return { bottom: yy, C };
}
/** Totals block (label | value lines) right-aligned in [x, x + w]. */
function totals(c: Ctx, k: Copy, C: Calc, x: number, y: number, w: number, o: { ink: string; muted: string; totalBg: string; totalFg: string; size?: number }) {
  const { u } = c;
  const size = o.size ?? 1.65 * u;
  const lines: [string, string][] = [[k.labels?.subLabel ?? 'Subtotal', usd(C.sub, cur(k))]];
  if (C.disc) lines.push([k.labels?.discLabel ?? 'Discount', `−${usd(C.disc, cur(k))}`]);
  if (C.rate) lines.push([`${k.labels?.taxLabel ?? 'Tax'} (${C.rate}%)`, usd(C.tax, cur(k))]);
  let yy = y;
  for (const [l, v] of lines) {
    c.text(l, { x, y: yy, w: w * 0.55, size, name: 'Total label', color: o.muted, maxLines: 1 });
    const t = c.text(v, { x: x + w * 0.45, y: yy, w: w * 0.55 - 1.4 * u, size, name: 'Total value', color: o.ink, align: 'right', maxLines: 1 });
    yy = t.y + t.h + 1 * u;
  }
  const th = 6.4 * u;
  c.rect(x - 1.4 * u, yy + 0.4 * u, w + 1.4 * u, th, o.totalBg, 'Total band', { radius: 0.4 * u });
  vc(c.text(k.labels?.totalLabel ?? (docType(k) === 'Quote' ? 'Total estimate' : 'Total due'), { x, y: 0, w: w * 0.5, size: size * 1.02, role: 'label', name: 'Total due label', color: o.totalFg, maxLines: 1 }), yy + 0.4 * u + th / 2);
  vc(c.text(usd(C.total, cur(k)), { x: x + w * 0.4, y: 0, w: w * 0.6 - 1.4 * u, size: size * 1.4, role: 'head', name: 'Total due', color: o.totalFg, align: 'right', maxLines: 1 }), yy + 0.4 * u + th / 2);
  return yy + 0.4 * u + th;
}
function meta(k: Copy): [string, string][] {
  const out: [string, string][] = [];
  if (k.labels?.no) out.push([`${docType(k)} no.`, k.labels.no]);
  if (k.date) out.push(['Date', k.date]);
  if (k.labels?.due) out.push([docType(k) === 'Quote' ? 'Valid until' : 'Due date', k.labels.due]);
  return out;
}
function block(c: Ctx, title: string, text: string, x: number, y: number, w: number, ink: string, muted: string, acc: string): Obj[] {
  const { u } = c;
  const a = c.text(title, { x, y, w, size: 1.4 * u, role: 'label', name: 'Block label', color: acc, maxLines: 1 });
  const b = c.text(text, { x, y: a.y + a.h + 0.8 * u, w, size: 1.6 * u, name: 'Block text', color: ink, lineH: 1.45 });
  void muted;
  return [a, b];
}

/** Bold invoice: giant document word, colour panel with the amount due, from/to blocks, table, totals, notes. */
export function w4cInvBold(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg('#ffffff');
  const band = brandCol(pal), onB = onColor(band);
  const pp2 = paper(pal), acc = readable(pal.accent, '#ffffff');
  const M = 8 * u;
  lockup(c, k, M, 8 * u, 7 * u, { ink: pp2.ink, muted: pp2.muted, markBg: band, markFg: onB, kind: kindOf(k), maxW: W * 0.5 });
  c.text(docType(k).toUpperCase(), { x: M, y: 19 * u, w: W * 0.55, size: 7.5 * u, role: 'head', name: 'Document title', color: pp2.ink, maxLines: 1 });
  const pw = W * 0.36, px = W - pw;
  c.rect(px, 0, pw, 36 * u, band, 'Amount panel');
  c.path(px, 0, pw, 36 * u, dotsD(pw, 36 * u, 2.2 * u, 0.25 * u), withAlpha(onB, 0.12), 'Panel dots');
  const C = calc(k);
  c.fitStack(() => [
    c.text(docType(k) === 'Quote' ? 'Estimate total' : 'Amount due', { x: px + 4 * u, y: 0, w: pw - 8 * u, size: 1.5 * u, role: 'label', name: 'Amount label', color: onB, maxLines: 1 }),
    c.text(usd(C.total, cur(k)), { x: px + 4 * u, y: 0, w: pw - 8 * u, size: 4.6 * u, role: 'head', name: 'Amount', color: onB, maxLines: 1 }),
    c.text(meta(k).map(([a, b]) => `${a}: ${b}`).join('\n'), { x: px + 4 * u, y: 0, w: pw - 8 * u, size: 1.5 * u, name: 'Meta', color: onB, lineH: 1.6 }),
  ], { y0: 6 * u, y1: 32 * u, gap: () => 1.4 * u, anchor: 'middle' });
  const by = 42 * u;
  block(c, 'From', [k.brand, k.place, k.email, k.phone].filter(Boolean).join('\n'), M, by, W * 0.4, pp2.ink, pp2.muted, acc);
  block(c, docType(k) === 'Quote' ? 'Prepared for' : 'Bill to', k.labels?.to ?? '', W * 0.52, by, W * 0.4, pp2.ink, pp2.muted, acc);
  const tb = itemsTable(c, k, M, 62 * u, W - 2 * M, { headBg: pp2.ink, headFg: '#ffffff', ink: pp2.ink, muted: pp2.muted, rule: withAlpha(pp2.ink, 0.12) });
  const tEnd = totals(c, k, tb.C, W * 0.58, tb.bottom + 3 * u, W * 0.42 - M, { ink: pp2.ink, muted: pp2.muted, totalBg: band, totalFg: onB });
  const ny = Math.max(tEnd + 6 * u, H - 30 * u);
  if (k.labels?.pay) block(c, 'Payment details', k.labels.pay, M, ny, W * 0.42, pp2.ink, pp2.muted, acc);
  if (k.note) block(c, 'Notes', k.note, W * 0.52, ny, W * 0.4, pp2.ink, pp2.muted, acc);
  c.rect(0, H - 2 * u, W, 2 * u, band, 'Bottom band');
  c.text(k.sub ?? 'Thank you for your business.', { x: M, y: H - 7 * u, w: W - 2 * M, size: 1.6 * u, role: 'head', name: 'Thank you', color: acc, maxLines: 1 });
}

/** Stripe invoice: header band with lockup + title, meta strip, zebra table, totals card, payment terms. */
export function w4cInvStripe(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg('#ffffff');
  const band = brandCol(pal), onB = onColor(band);
  const pp2 = paper(pal), acc = readable(pal.accent, '#ffffff');
  const M = 8 * u, hh = 22 * u;
  c.rect(0, 0, W, hh, band, 'Header band');
  c.path(0, hh - 3 * u, W, 3 * u, pp([[0, 3 * u], [W, 0], [W, 3 * u]]), '#ffffff', 'Header cut');
  lockup(c, k, M, 6 * u, 8 * u, { ink: onB, muted: withAlpha(onB, 0.85), markBg: pal.dark ? pal.accent : onB, markFg: pal.dark ? pal.onAccent : band, kind: kindOf(k), maxW: W * 0.5, tagline: k.sub });
  c.text(docType(k), { x: W * 0.5, y: 5.5 * u, w: W * 0.5 - M, size: 5.5 * u, role: 'head', name: 'Document title', color: onB, align: 'right', maxLines: 1 });
  const m = meta(k);
  const mw = (W - 2 * M) / 3;
  const my = hh + 4 * u;
  m.forEach(([a, b], i) => {
    c.text(a, { x: M + i * mw, y: my, w: mw - 2 * u, size: 1.4 * u, role: 'label', name: 'Meta label', color: acc, maxLines: 1 });
    c.text(b, { x: M + i * mw, y: my + 2.6 * u, w: mw - 2 * u, size: 1.8 * u, role: 'head', name: 'Meta value', color: pp2.ink, maxLines: 1 });
  });
  const by = my + 9 * u;
  c.rect(M, by - 2 * u, W - 2 * M, 0.1 * u, withAlpha(pp2.ink, 0.15), 'Rule');
  block(c, docType(k) === 'Quote' ? 'Prepared for' : 'Billed to', k.labels?.to ?? '', M, by, W * 0.42, pp2.ink, pp2.muted, acc);
  block(c, 'From', [k.brand, k.place, k.email].filter(Boolean).join('\n'), W * 0.52, by, W * 0.4, pp2.ink, pp2.muted, acc);
  const tb = itemsTable(c, k, M, by + 18 * u, W - 2 * M, { headBg: withAlpha(band, 0.12), headFg: pp2.ink, ink: pp2.ink, muted: pp2.muted, zebra: withAlpha(band, 0.05), rule: withAlpha(pp2.ink, 0.1) });
  const tEnd = totals(c, k, tb.C, W * 0.58, tb.bottom + 4 * u, W * 0.42 - M, { ink: pp2.ink, muted: pp2.muted, totalBg: band, totalFg: onB });
  if (k.labels?.pay) block(c, 'Payment', k.labels.pay, M, tb.bottom + 4 * u, W * 0.42, pp2.ink, pp2.muted, acc);
  const fy = Math.max(tEnd + 8 * u, H - 16 * u);
  c.rect(M, fy, W - 2 * M, 0.1 * u, withAlpha(pp2.ink, 0.15), 'Rule');
  c.text(k.note ?? 'Payment is due within 14 days. Thank you!', { x: M, y: fy + 2 * u, w: W - 2 * M, size: 1.5 * u, name: 'Terms', color: pp2.muted, maxLines: 3 });
  c.text([k.phone, k.web].filter(Boolean).join('  ·  '), { x: M, y: H - 6 * u, w: W - 2 * M, size: 1.4 * u, name: 'Footer', color: acc, align: 'center', maxLines: 1 });
}

/** Minimal invoice: hairlines, small caps labels, big total at the bottom right. */
export function w4cInvMinimal(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.dark ? '#ffffff' : pal.bg);
  const bgc = pal.dark ? '#ffffff' : pal.bg;
  const pp2 = paper(pal), acc = readable(pal.dark ? pal.bg : pal.accent, bgc);
  const ink = pal.dark ? pp2.ink : pal.ink, muted = pal.dark ? pp2.muted : pal.muted;
  const M = 10 * u;
  c.text(k.brand ?? '', { x: M, y: 10 * u, w: W * 0.5, size: 3.4 * u, role: 'head', name: 'Brand', color: ink, maxLines: 1 });
  if (k.sub) c.text(k.sub, { x: M, y: 15 * u, w: W * 0.5, size: 1.45 * u, role: 'label', name: 'Tagline', color: acc, maxLines: 1 });
  c.text(docType(k).toLowerCase(), { x: W * 0.5, y: 9 * u, w: W * 0.5 - M, size: 5.6 * u, role: 'head', name: 'Document title', color: acc, align: 'right', maxLines: 1 });
  c.rect(M, 22 * u, W - 2 * M, 0.08 * u, ink, 'Hairline');
  const m = meta(k);
  m.forEach(([a, b], i) => {
    c.text(a.toUpperCase(), { x: W * 0.55, y: 25 * u + i * 3.2 * u, w: W * 0.17, size: 1.3 * u, role: 'label', name: 'Meta label', color: muted, maxLines: 1 });
    c.text(b, { x: W * 0.72, y: 25 * u + i * 3.2 * u - 0.2 * u, w: W * 0.28 - M, size: 1.6 * u, name: 'Meta value', color: ink, align: 'right', maxLines: 1 });
  });
  block(c, docType(k) === 'Quote' ? 'FOR' : 'BILL TO', k.labels?.to ?? '', M, 25 * u, W * 0.38, ink, muted, acc);
  const tb = itemsTable(c, k, M, 44 * u, W - 2 * M, { headBg: withAlpha(ink, 0), headFg: muted, ink, muted, rule: withAlpha(ink, 0.15), rowH: 5.6 * u });
  c.rect(M, 44 * u + 5.6 * u - 0.1 * u, W - 2 * M, 0.12 * u, ink, 'Header rule');
  const tEnd = totals(c, k, tb.C, W * 0.6, tb.bottom + 3 * u, W * 0.4 - M, { ink, muted, totalBg: withAlpha(acc, 0.12), totalFg: ink });
  const fy = Math.max(tEnd + 8 * u, H - 24 * u);
  c.rect(M, fy, W - 2 * M, 0.08 * u, ink, 'Hairline');
  if (k.labels?.pay) block(c, 'PAYMENT', k.labels.pay, M, fy + 2.4 * u, W * 0.4, ink, muted, acc);
  block(c, 'CONTACT', [k.email, k.phone, k.web].filter(Boolean).join('\n'), W * 0.55, fy + 2.4 * u, W * 0.35, ink, muted, acc);
  void ellPts;
}

/** Side-panel invoice: coloured left panel with brand, document meta and amount due; content on the right. */
export function w4cInvSide(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg('#ffffff');
  const band = brandCol(pal), onB = onColor(band);
  const pp2 = paper(pal), acc = readable(pal.accent, '#ffffff');
  const pw = W * 0.3;
  c.rect(0, 0, pw, H, band, 'Side panel');
  c.path(0, H - pw, pw, pw, ringsD(pw * 1.3, 6, 0.15 * u), withAlpha(onB, 0.15), 'Panel rings');
  const px = 6 * u, pww = pw - 12 * u;
  logo(c, px, 8 * u, 9 * u, { kind: kindOf(k), bg: pal.dark ? pal.accent : onB, fg: pal.dark ? pal.onAccent : band, icon: k.icon, text: k.icon ? undefined : initials(k.brand ?? '') });
  c.text(k.brand ?? '', { x: px, y: 19 * u, w: pww, size: 2.6 * u, role: 'head', name: 'Brand', color: onB, maxLines: 2 });
  let y = 32 * u;
  for (const [a, b] of meta(k)) {
    const l = c.text(a.toUpperCase(), { x: px, y, w: pww, size: 1.3 * u, role: 'label', name: 'Meta label', color: withAlpha(onB, 0.85), maxLines: 1 });
    const v = c.text(b, { x: px, y: l.y + l.h + 0.4 * u, w: pww, size: 1.75 * u, role: 'head', name: 'Meta value', color: onB, maxLines: 1 });
    y = v.y + v.h + 2.4 * u;
  }
  const C = calc(k);
  const l = c.text(docType(k) === 'Quote' ? 'TOTAL ESTIMATE' : 'AMOUNT DUE', { x: px, y: y + 2 * u, w: pww, size: 1.3 * u, role: 'label', name: 'Amount label', color: withAlpha(onB, 0.85), maxLines: 1 });
  c.text(usd(C.total, cur(k)), { x: px, y: l.y + l.h + 0.4 * u, w: pww, size: 3.6 * u, role: 'head', name: 'Amount', color: onB, maxLines: 1 });
  let cy = H * 0.62;
  for (const r of contacts(k)) { const t = c.text(r.text, { x: px, y: cy, w: pww, size: 1.4 * u, name: 'Contact', color: onB, maxLines: 2 }); cy = t.y + t.h + 1 * u; }
  const x = pw + 6 * u, w = W - x - 6 * u;
  c.text(docType(k), { x, y: 8 * u, w, size: 6 * u, role: 'head', name: 'Document title', color: pp2.ink, maxLines: 1 });
  block(c, docType(k) === 'Quote' ? 'Prepared for' : 'Bill to', k.labels?.to ?? '', x, 20 * u, w * 0.5, pp2.ink, pp2.muted, acc);
  if (k.labels?.project) block(c, 'Project', k.labels.project, x + w * 0.52, 20 * u, w * 0.48, pp2.ink, pp2.muted, acc);
  const tb = itemsTable(c, k, x, 38 * u, w, { headBg: band, headFg: onB, ink: pp2.ink, muted: pp2.muted, rule: withAlpha(pp2.ink, 0.12), zebra: withAlpha(band, 0.05) });
  const tEnd = totals(c, k, tb.C, x + w * 0.45, tb.bottom + 3 * u, w * 0.55, { ink: pp2.ink, muted: pp2.muted, totalBg: pp2.ink, totalFg: '#ffffff' });
  const ny = Math.max(tEnd + 6 * u, H - 28 * u);
  if (k.labels?.pay) block(c, 'Payment details', k.labels.pay, x, ny, w * 0.5, pp2.ink, pp2.muted, acc);
  if (k.note) block(c, 'Terms', k.note, x + w * 0.52, ny, w * 0.48, pp2.ink, pp2.muted, acc);
  c.text(k.labels?.thanks ?? 'Thank you!', { x, y: H - 9 * u, w, size: 2.4 * u, role: 'head', name: 'Thank you', color: acc, maxLines: 1 });
}
