/**
 * W4-H stationery and multi-page documents (A4 / A4 landscape tri-fold). Original compositions:
 *   letterheads h4LetterEdge (vertical colour edge + contact column), h4LetterCorner (geometric corner + footer bar),
 *               h4LetterMono (centred monogram, hairline footer)
 *   invoices    h4InvoiceBold (amount-due tile), h4InvoiceSide (details column), h4InvoiceLine (minimal, ruled)
 *               — totals, tax and amount due are computed from items 'description|qty|rate'
 *   reports     h4ReportAnnual, h4Proposal, h4ReportSchool (cover + contents + section pages from slides[])
 *   brochures   h4BroService, h4BroSchool, h4BroClinic (2 pages × 3 panels: outside = flap | back | cover)
 */
import type { Ctx } from '../kit.ts';
import { lin } from '../kit.ts';
import type { Copy, Slide } from '../copy.ts';
import * as H from './w4h-kit.ts';

const { pp, disc, withAlpha, mix, onColor, rectP, T, cell } = H;
type Ink = H.Ink;
const paras = (s?: string) => (s ?? '').split('\n').filter(Boolean);

/* ---------------- letter body shared by letterheads ---------------- */
function letterBody(c: Ctx, k: Copy, I: Ink, x: number, y: number, w: number, yMax: number) {
  const u = c.u;
  if (k.date) { T(c, k.date, x, y, w, 1.6 * u, I.muted, 'Date', { lines: 1, align: 'right' }); }
  y += 4 * u;
  const to = H.parts(k.labels?.to).filter(Boolean);
  to.forEach((l, i) => { T(c, l, x, y + i * 2.6 * u, w * 0.6, 1.6 * u, I.ink, i ? 'Recipient line' : 'Recipient', { lines: 1, role: i ? 'body' : 'head' }); });
  y += to.length * 2.6 * u + 3.4 * u;
  if (k.head) { const s = T(c, k.head, x, y, w, 1.8 * u, I.ink, 'Subject', { role: 'head', lines: 2 }); y = s.y + s.h + 2.6 * u; }
  const b = T(c, paras(k.body).join('\n\n'), x, y, w, 1.6 * u, I.ink, 'Letter text', { lineH: 1.55, maxH: yMax - y - 14 * u });
  y = b.y + b.h + 4 * u;
  T(c, k.labels?.close ?? 'Kind regards,', x, y, w, 1.6 * u, I.ink, 'Closing', { lines: 1 });
  const sig = H.faceOf('great-vibes', 400);
  T(c, k.name, x, y + 3.2 * u, w * 0.5, 3.4 * u, I.ink, 'Signature', { face: sig, lines: 1 });
  T(c, k.name, x, y + 8.6 * u, w * 0.6, 1.6 * u, I.ink, 'Sender', { role: 'head', lines: 1 });
  T(c, k.role, x, y + 11 * u, w * 0.6, 1.4 * u, I.muted, 'Sender role', { lines: 1 });
}
const contactRows = (k: Copy) => ([['lucide:map-pin', k.place], ['lucide:phone', k.phone], ['lucide:mail', k.email], ['lucide:globe', k.web]] as [string, string | undefined][]).filter(([, v]) => !!v) as [string, string][];

/* L1. Edge letterhead: colour edge strip, logo + brand top-left, contact column on the right. */
export function h4LetterEdge(c: Ctx, k: Copy) {
  const { W, H: Hh, u } = c, I = H.inks(c, k), M = 10 * u;
  c.bg(I.paper);
  c.rect(0, 0, 3 * u, Hh, I.band, 'Edge strip');
  c.rect(3 * u, 0, 0.8 * u, Hh, I.band2, 'Edge accent');
  H.badge(c, M, M, 9 * u, I.band, I.onBand, k.icon ?? 'lucide:leaf', 'Logo');
  T(c, k.brand, M + 11.5 * u, M + 1.2 * u, W * 0.45, 3 * u, I.ink, 'Company', { role: 'head', lines: 1 });
  T(c, k.kicker, M + 11.5 * u, M + 5.2 * u, W * 0.45, 1.4 * u, I.accT, 'Tagline', { role: 'label', lines: 1 });
  contactRows(k).forEach(([ic, v], i) => {
    const y = M + i * 2.6 * u;
    c.icon(ic, W - M - 2 * u, y + 0.1 * u, 1.8 * u, I.acc, 'Contact icon');
    T(c, v, W * 0.5, y, W * 0.5 - M - 3 * u, 1.4 * u, I.muted, 'Contact', { align: 'right', lines: 1 });
  });
  c.rect(M, M + 12 * u, W - 2 * M, 0.14 * u, I.line, 'Header rule');
  letterBody(c, k, I, M, M + 17 * u, W - 2 * M, Hh - M);
  T(c, k.labels?.legal, M, Hh - 6 * u, W - 2 * M, 1.25 * u, I.muted, 'Legal line', { align: 'center', lines: 1 });
}

/* L2. Corner letterhead: layered geometric corner top-right, brand left, solid footer bar with contacts. */
export function h4LetterCorner(c: Ctx, k: Copy) {
  const { W, H: Hh, u } = c, I = H.inks(c, k), M = 10 * u;
  c.bg(I.paper);
  const s = 34 * u;
  c.path(W - s, 0, s, s, pp([[0, 0], [s, 0], [s, s]]), I.band, 'Corner triangle');
  c.path(W - s * 0.62, 0, s * 0.62, s * 0.62, pp([[0, 0], [s * 0.62, 0], [s * 0.62, s * 0.62]]), I.band2, 'Corner triangle 2');
  c.path(W - s * 1.3, 0, s * 0.6, s * 0.6, disc(s * 0.3, 0, s * 0.3, 32) + '', withAlpha(I.band, 0.12), 'Corner circle', {});
  T(c, H.initials(k.brand), M, M, 12 * u, 6 * u, I.accT, 'Monogram', { role: 'head', lines: 1 });
  T(c, k.brand, M, M + 7.4 * u, W * 0.55, 2.8 * u, I.ink, 'Company', { role: 'head', lines: 1 });
  T(c, k.kicker, M, M + 11 * u, W * 0.55, 1.4 * u, I.muted, 'Tagline', { lines: 1 });
  letterBody(c, k, I, M, M + 18 * u, W - 2 * M, Hh - 14 * u);
  c.rect(0, Hh - 9 * u, W, 9 * u, I.band, 'Footer bar');
  const rows = contactRows(k), cw = (W - 2 * M) / Math.max(rows.length, 1);
  rows.forEach(([ic, v], i) => {
    c.icon(ic, M + i * cw, Hh - 5.6 * u, 1.8 * u, I.onBand, 'Contact icon');
    T(c, v, M + i * cw + 2.6 * u, Hh - 5.7 * u, cw - 3.4 * u, 1.3 * u, I.onBand, 'Contact', { lines: 1 });
  });
}

/* L3. Monogram letterhead: centred circular monogram and name, double hairline footer with centred contacts. */
export function h4LetterMono(c: Ctx, k: Copy) {
  const { W, H: Hh, u } = c, I = H.inks(c, k), M = 12 * u;
  c.bg(I.paper);
  const r = 5.4 * u;
  c.circle(W / 2, M + r - 2 * u, r, { t: 'none' } as never, 'Monogram ring', { stroke: { c: I.acc, w: 0.2 * u } });
  cell(c, H.initials(k.brand), W / 2 - r, M - 2 * u, 2 * r, 2 * r, 3.4 * u, I.accT, 'Monogram', { face: H.faceOf(k.labels?.hf ?? 'cormorant-garamond', 600), align: 'center', lines: 1 });
  T(c, k.brand, M, M + 2 * r, W - 2 * M, 2.6 * u, I.ink, 'Company', { role: 'head', align: 'center', lines: 1, upper: true, ls: 0.2 });
  T(c, k.kicker, M, M + 2 * r + 4 * u, W - 2 * M, 1.35 * u, I.muted, 'Tagline', { align: 'center', lines: 1, role: 'label' });
  letterBody(c, k, I, M, M + 2 * r + 10 * u, W - 2 * M, Hh - 14 * u);
  c.rect(M, Hh - 10 * u, W - 2 * M, 0.12 * u, I.acc, 'Footer rule');
  c.rect(M, Hh - 9.4 * u, W - 2 * M, 0.06 * u, I.acc, 'Footer rule 2');
  T(c, contactRows(k).map(([, v]) => v).join('   ·   '), M, Hh - 7.6 * u, W - 2 * M, 1.3 * u, I.muted, 'Contact', { align: 'center', lines: 2 });
}

/* ---------------- invoices ---------------- */
interface Inv { rows: string[][]; sub: number; tax: number; disc: number; total: number; cur: string; taxPct: number }
function invCalc(k: Copy): Inv {
  const cur = k.labels?.cur ?? '$', taxPct = Number(k.labels?.tax ?? 0), discPct = Number(k.labels?.disc ?? 0);
  let sub = 0;
  const rows = (k.items ?? []).map((s) => { const [d, q, r] = H.parts(s); const amt = H.num(q) * H.num(r); sub += amt; return [d ?? '', q ?? '', H.money(H.num(r), cur), H.money(amt, cur)]; });
  const disc = sub * discPct / 100, tax = (sub - disc) * taxPct / 100;
  return { rows, sub, tax, disc, total: sub - disc + tax, cur, taxPct };
}
function invTotals(c: Ctx, v: Inv, k: Copy, x: number, y: number, w: number, I: Ink, strong: string, onStrong: string): number {
  const u = c.u;
  const lines: [string, string][] = [['Subtotal', H.money(v.sub, v.cur)]];
  if (v.disc) lines.push([`Discount (${k.labels?.disc}%)`, '−' + H.money(v.disc, v.cur)]);
  if (v.taxPct) lines.push([`${k.labels?.taxName ?? 'Tax'} (${v.taxPct}%)`, H.money(v.tax, v.cur)]);
  lines.forEach(([a, b], i) => {
    T(c, a, x, y + i * 3.4 * u, w * 0.55, 1.5 * u, I.muted, 'Total label', { lines: 1 });
    T(c, b, x + w * 0.45, y + i * 3.4 * u, w * 0.55, 1.5 * u, I.ink, 'Total value', { align: 'right', lines: 1 });
  });
  y += lines.length * 3.4 * u + 1 * u;
  c.rect(x, y, w, 5.4 * u, strong, 'Amount due band', { radius: 1 * u });
  cell(c, 'Total due', x + 1.6 * u, y, w * 0.5, 5.4 * u, 1.6 * u, onStrong, 'Total due label', { role: 'label', lines: 1 });
  cell(c, H.money(v.total, v.cur), x + w * 0.4, y, w * 0.6 - 1.6 * u, 5.4 * u, 2.2 * u, onStrong, 'Total due', { role: 'head', align: 'right', lines: 1 });
  return y + 5.4 * u;
}
function billTo(c: Ctx, k: Copy, I: Ink, x: number, y: number, w: number, label = 'Bill to'): number {
  const u = c.u;
  T(c, label, x, y, w, 1.35 * u, I.accT, 'Bill to label', { role: 'label', lines: 1 });
  const to = H.parts(k.labels?.to).filter(Boolean);
  to.forEach((l, i) => T(c, l, x, y + 2.8 * u + i * 2.4 * u, w, 1.5 * u, i ? I.muted : I.ink, i ? 'Client detail' : 'Client', { role: i ? 'body' : 'head', lines: 1 }));
  return y + 2.8 * u + to.length * 2.4 * u;
}
const metaRows = (k: Copy): [string, string][] => ([['Invoice no.', k.labels?.no], ['Date', k.date], ['Due date', k.labels?.due]] as [string, string | undefined][]).filter(([, v]) => !!v) as [string, string][];

/* I1. Bold invoice: colour header with big INVOICE, amount-due tile, striped item table, payment box. */
export function h4InvoiceBold(c: Ctx, k: Copy) {
  const { W, H: Hh, u } = c, I = H.inks(c, k), M = 8 * u, v = invCalc(k);
  c.bg(I.paper);
  c.rect(0, 0, W, 26 * u, I.band, 'Header band');
  T(c, 'INVOICE', M, M, W * 0.5, 6.4 * u, I.onBand, 'Document title', { role: 'head', lines: 1, ls: 0.06 });
  T(c, k.brand, M, M + 8.4 * u, W * 0.5, 2 * u, I.onBand, 'Company', { role: 'head', lines: 1 });
  T(c, [k.place, k.email].filter(Boolean).join('  ·  '), M, M + 11.4 * u, W * 0.55, 1.3 * u, I.onBand, 'Company details', { lines: 2 });
  const tw = 40 * u;
  c.rect(W - M - tw, 6 * u, tw, 24 * u, '#ffffff', 'Amount tile', { radius: 1.6 * u, shadow: { c: withAlpha('#000000', 0.15), x: 0, y: 0.6 * u, blur: 2 * u } as never });
  T(c, 'Amount due', W - M - tw + 2.4 * u, 8.4 * u, tw - 4.8 * u, 1.4 * u, I.muted, 'Amount label', { role: 'label', lines: 1 });
  T(c, H.money(v.total, v.cur), W - M - tw + 2.4 * u, 11.4 * u, tw - 4.8 * u, 4.4 * u, I.ink, 'Amount due', { role: 'head', lines: 1 });
  metaRows(k).forEach(([a, b], i) => {
    T(c, a, W - M - tw + 2.4 * u, 18.4 * u + i * 3 * u, tw * 0.45, 1.3 * u, I.muted, 'Meta label', { lines: 1 });
    T(c, b, W - M - tw * 0.55, 18.4 * u + i * 3 * u, tw * 0.55 - 2.4 * u, 1.3 * u, I.ink, 'Meta value', { align: 'right', lines: 1, role: 'head' });
  });
  let y = billTo(c, k, I, M, 34 * u, W * 0.5) + 5 * u;
  y = H.table(c, { x: M, y, w: W - 2 * M, cols: [0.5, 0.12, 0.18, 0.2], head: ['Description', 'Qty', 'Rate', 'Amount'], rows: v.rows, rowH: 5 * u, headH: 4.6 * u, size: 1.5 * u, ink: I.ink, muted: I.muted, headBg: I.ink, headInk: '#ffffff', zebra: I.soft, align: ['left', 'center', 'right', 'right'], radius: 0.8 * u, lines: 2 }) + 4 * u;
  invTotals(c, v, k, W - M - 50 * u, y, 50 * u, I, I.band, I.onBand);
  const py = Math.max(y, Hh - 34 * u);
  c.rect(M, py, W * 0.42, 20 * u, I.soft, 'Payment box', { radius: 1.4 * u });
  T(c, 'Payment details', M + 2 * u, py + 2 * u, W * 0.4, 1.4 * u, I.accT, 'Payment title', { role: 'label', lines: 1 });
  T(c, (k.labels?.bank ?? '').split('|').join('\n'), M + 2 * u, py + 5 * u, W * 0.42 - 4 * u, 1.4 * u, I.ink, 'Payment details', { lines: 5, lineH: 1.5 });
  T(c, k.note, M, Hh - 10 * u, W - 2 * M, 1.4 * u, I.muted, 'Terms', { lines: 2 });
  T(c, k.labels?.thanks ?? 'Thank you for your business!', M, Hh - 6 * u, W - 2 * M, 1.6 * u, I.accT, 'Thank you', { role: 'head', lines: 1, align: 'right' });
}

/* I2. Side-column invoice: tinted left column with brand, meta, bill-to and payment; items and totals right. */
export function h4InvoiceSide(c: Ctx, k: Copy) {
  const { W, H: Hh, u } = c, I = H.inks(c, k), v = invCalc(k);
  c.bg(I.paper);
  const sw = W * 0.32, M = 6 * u;
  c.rect(0, 0, sw, Hh, I.soft, 'Side column');
  c.rect(sw, 0, 0.5 * u, Hh, I.band, 'Column edge');
  H.badge(c, M, M, 9 * u, I.band, I.onBand, k.icon ?? 'lucide:pen-tool', 'Logo', 'square');
  let y = M + 11 * u;
  const bt = T(c, k.brand, M, y, sw - 2 * M, 2.4 * u, I.ink, 'Company', { role: 'head', lines: 2 });
  y = bt.y + bt.h + 1 * u;
  contactRows(k).forEach(([, val]) => { const t = T(c, val, M, y, sw - 2 * M, 1.3 * u, I.muted, 'Company details', { lines: 2 }); y = t.y + t.h + 0.6 * u; });
  y += 4 * u;
  metaRows(k).forEach(([a, b]) => {
    T(c, a, M, y, sw - 2 * M, 1.3 * u, I.accT, 'Meta label', { role: 'label', lines: 1 });
    T(c, b, M, y + 2.2 * u, sw - 2 * M, 1.7 * u, I.ink, 'Meta value', { role: 'head', lines: 1 });
    y += 6 * u;
  });
  y = billTo(c, k, I, M, y + 2 * u, sw - 2 * M) + 5 * u;
  T(c, 'Payment', M, y, sw - 2 * M, 1.3 * u, I.accT, 'Payment title', { role: 'label', lines: 1 });
  T(c, (k.labels?.bank ?? '').split('|').join('\n'), M, y + 2.6 * u, sw - 2 * M, 1.35 * u, I.ink, 'Payment details', { lines: 6, lineH: 1.5 });
  const x = sw + 5 * u, w = W - x - M;
  T(c, 'Invoice', x, M, w, 7 * u, I.ink, 'Document title', { role: 'head', lines: 1 });
  T(c, k.head, x, M + 8.6 * u, w, 1.7 * u, I.muted, 'Project', { lines: 2 });
  y = H.table(c, { x, y: M + 15 * u, w, cols: [0.48, 0.12, 0.2, 0.2], head: ['Item', 'Qty', 'Rate', 'Total'], rows: v.rows, rowH: 5.4 * u, headH: 4.4 * u, size: 1.45 * u, ink: I.ink, muted: I.muted, headBg: I.band, headInk: I.onBand, line: I.line, align: ['left', 'center', 'right', 'right'], frame: false, lines: 2 }) + 4 * u;
  invTotals(c, v, k, x + w * 0.4, y, w * 0.6, I, I.ink, '#ffffff');
  T(c, k.note, x, Hh - 12 * u, w, 1.35 * u, I.muted, 'Terms', { lines: 3 });
}

/* I3. Line invoice: minimal, big amount headline, hairline-ruled table, signature line. */
export function h4InvoiceLine(c: Ctx, k: Copy) {
  const { W, H: Hh, u } = c, I = H.inks(c, k), M = 10 * u, v = invCalc(k);
  c.bg(I.paper);
  T(c, k.brand, M, M, W * 0.5, 2.2 * u, I.ink, 'Company', { role: 'head', lines: 1 });
  T(c, contactRows(k).map(([, x]) => x).join('\n'), M, M + 3.4 * u, W * 0.45, 1.3 * u, I.muted, 'Company details', { lines: 4, lineH: 1.45 });
  T(c, 'Invoice', W * 0.5, M, W * 0.5 - M, 1.6 * u, I.accT, 'Document title', { role: 'label', lines: 1, align: 'right' });
  T(c, metaRows(k).map(([a, b]) => `${a}  ${b}`).join('\n'), W * 0.5, M + 3 * u, W * 0.5 - M, 1.35 * u, I.ink, 'Meta', { lines: 3, align: 'right', lineH: 1.5 });
  let y = M + 14 * u;
  c.rect(M, y, W - 2 * M, 0.2 * u, I.ink, 'Top rule');
  y += 4 * u;
  const yb = billTo(c, k, I, M, y, W * 0.45);
  T(c, 'Amount due', W * 0.5, y, W * 0.5 - M, 1.35 * u, I.accT, 'Amount label', { role: 'label', lines: 1, align: 'right' });
  T(c, H.money(v.total, v.cur), W * 0.4, y + 2.6 * u, W * 0.6 - M, 7 * u, I.ink, 'Amount due', { role: 'head', lines: 1, align: 'right' });
  if (k.labels?.due) T(c, `Due ${k.labels.due}`, W * 0.5, y + 11.4 * u, W * 0.5 - M, 1.4 * u, I.muted, 'Due', { lines: 1, align: 'right' });
  y = Math.max(yb, y + 14 * u) + 5 * u;
  y = H.table(c, { x: M, y, w: W - 2 * M, cols: [0.52, 0.12, 0.18, 0.18], head: ['Description', 'Qty', 'Unit price', 'Amount'], rows: v.rows, rowH: 5.2 * u, headH: 4 * u, size: 1.45 * u, ink: I.ink, muted: I.muted, headInk: I.muted, line: I.line, align: ['left', 'center', 'right', 'right'], frame: false, lines: 2 }) + 2 * u;
  c.rect(M, y, W - 2 * M, 0.2 * u, I.ink, 'Table rule');
  invTotals(c, v, k, W - M - 48 * u, y + 3 * u, 48 * u, I, I.band, I.onBand);
  const sy = Hh - 24 * u;
  T(c, 'Notes', M, sy, W * 0.45, 1.35 * u, I.accT, 'Notes title', { role: 'label', lines: 1 });
  T(c, [k.note, (k.labels?.bank ?? '').split('|').join(' · ')].filter(Boolean).join('\n'), M, sy + 2.6 * u, W * 0.48, 1.35 * u, I.ink, 'Notes', { lines: 6, lineH: 1.5 });
  c.rect(W - M - 40 * u, sy + 10 * u, 40 * u, 0.14 * u, I.ink, 'Signature line');
  T(c, k.name ?? 'Authorised signature', W - M - 40 * u, sy + 11.2 * u, 40 * u, 1.35 * u, I.muted, 'Signatory', { lines: 1 });
}

/* ---------------- reports ---------------- */
function sectionPage(c: Ctx, s: Slide, k: Copy, I: Ink, x: number, y: number, w: number, yMax: number) {
  let b = y;
  H.grow(c, yMax, (z) => (b = sectionPage0(c, s, k, I, x, y, w, yMax, z)), 1.55);
  const u = c.u, free = yMax - b - 2 * u;
  if (free < 36 * u || k.labels?.fill === 'none') return b;
  if (k.labels?.fill === 'lines') {
    c.rect(x, b + 2 * u, w, free, I.soft, 'Notes box', { radius: 1.4 * u });
    T(c, k.labels?.notesHead ?? 'Notes & observations', x + 2.4 * u, b + 4.4 * u, w - 4.8 * u, 1.5 * u, I.accT, 'Notes title', { role: 'label', lines: 1 });
    H.rules(c, x + 2.4 * u, b + 11 * u, w - 4.8 * u, Math.max(1, Math.floor((free - 12 * u) / (4 * u))), 4 * u, I.line);
  } else {
    const ph = Math.min(free, w * 0.62);
    c.photo(x, yMax - ph, w, ph, 'rounded', undefined, { radius: 1.6 * u } as never, k.labels?.photo);
  }
  return yMax;
}
function sectionPage0(c: Ctx, s: Slide, k: Copy, I: Ink, x: number, y: number, w: number, yMax: number, z: number): number {
  const u = c.u * z;
  if (s.sub) { const p = T(c, s.sub, x, y, w, 1.65 * u, I.ink, 'Body text', { lineH: 1.6, maxH: (yMax - y) * 0.45 }); y = p.y + p.h + 3 * u; }
  const st = s.stats ?? [];
  if (st.length) {
    const max = Math.max(...st.map((q) => H.num(q.v)), 1), bw = (w - (st.length - 1) * 3 * u) / st.length, ch = Math.min(34 * u, (yMax - y) * 0.55);
    c.rect(x, y, w, ch, I.soft, 'Chart panel', { radius: 1.4 * u });
    st.forEach((q, i) => {
      const bx = x + 3 * u + i * ((w - 6 * u) / st.length), bwi = (w - 6 * u) / st.length - 3 * u, bh = (ch - 14 * u) * (H.num(q.v) / max);
      c.rect(bx, y + ch - 6 * u - bh, bwi, bh, i === st.length - 1 ? I.band : mix(I.band, '#ffffff', 0.45), 'Chart bar', { radius: 0.6 * u });
      T(c, q.v, bx, y + ch - 6 * u - bh - 3.4 * u, bwi, 1.7 * u, I.ink, 'Bar value', { role: 'head', align: 'center', lines: 1 });
      T(c, q.l, bx - 1 * u, y + ch - 4.4 * u, bwi + 2 * u, 1.3 * u, I.muted, 'Bar label', { align: 'center', lines: 2 });
    });
    void bw;
    y += ch + 4 * u;
  }
  if (s.items?.length) {
    if ((s.kind as string) === 'steps') {
      s.items.forEach((it, i) => {
        const [a, b] = H.parts(it);
        c.circle(x + 2.2 * u, y + 2.2 * u, 2.2 * u, I.band, 'Step dot');
        cell(c, String(i + 1), x, y, 4.4 * u, 4.4 * u, 1.6 * u, I.onBand, 'Step number', { role: 'head', align: 'center', lines: 1 });
        const t1 = T(c, a, x + 6.4 * u, y + 0.2 * u, w - 6.4 * u, 1.75 * u, I.ink, 'Step title', { role: 'head', lines: 1 });
        const t2 = T(c, b, x + 6.4 * u, t1.y + t1.h + 0.4 * u, w - 6.4 * u, 1.45 * u, I.muted, 'Step text', { lines: 2 });
        y = Math.max(y + 4.4 * u, t2.y + t2.h) + 2.4 * u;
      });
    } else if ((s.kind as string) === 'table') {
      const rows = s.items.map((r) => H.parts(r));
      const head = rows.shift()!;
      y = H.table(c, { x, y, w, cols: head.map((_, i) => (i === 0 ? 0.5 : 0.5 / (head.length - 1))), head, rows, rowH: 4.8 * u, headH: 4.6 * u, size: 1.45 * u, ink: I.ink, muted: I.muted, headBg: I.band, headInk: I.onBand, line: I.line, zebra: I.soft, align: head.map((_, i) => (i ? 'right' : 'left')), radius: 0.8 * u, firstBold: true }) + 3 * u;
    } else y = H.bullets(c, s.items, x, y, w, 1.6 * u, I.ink, I.band, 1.4 * u, { lines: 3 }) + 3 * u;
  }
  if ((s.kind as string) === 'quote' && s.head) { /* handled by caller */ }
  return y;
}

/* R1. Annual report: full-bleed photo cover with panel; contents page; section pages with number rail + KPIs. */
export function h4ReportAnnual(c: Ctx, k: Copy) {
  const { W, H: Hh, u } = c, I = H.inks(c, k), M = 9 * u;
  const sl = k.slides ?? [];
  c.page.name = 'Cover';
  c.bg(I.band);
  c.photo(0, 0, W, Hh * 0.62, 'none', undefined, {}, k.labels?.photo);
  c.rect(0, Hh * 0.62, W, Hh * 0.38, I.band, 'Cover panel');
  c.rect(M, Hh * 0.62 - 1 * u, 30 * u, 2 * u, I.band2, 'Cover accent');
  H.stack(c, M, W - 2 * M, Hh * 0.66, Hh - M, [
    { s: k.kicker, size: 1.8 * u, role: 'label', color: I.onBand, name: 'Kicker', lines: 1 },
    { s: k.head, size: 7 * u, role: 'head', color: I.onBand, name: 'Title', lines: 2, gap: 1.4 },
    { s: k.sub, size: 2 * u, color: I.onBand, name: 'Subtitle', lines: 2, gap: 1.6 },
    { s: [k.brand, k.date].filter(Boolean).join('  ·  '), size: 1.5 * u, role: 'label', color: I.onBand, name: 'Organisation', lines: 1, gap: 4 },
  ], { align: 'left', anchor: 'middle' });
  // contents
  c.newPage('Contents');
  c.bg(I.paper);
  T(c, 'Contents', M, M, W - 2 * M, 5 * u, I.ink, 'Contents title', { role: 'head', lines: 1 });
  sl.forEach((s, i) => {
    const y = M + 12 * u + i * 9 * u;
    T(c, String(i + 1).padStart(2, '0'), M, y, 10 * u, 4 * u, I.accT, 'Contents number', { role: 'head', lines: 1 });
    T(c, s.head, M + 12 * u, y + 0.6 * u, W - 2 * M - 24 * u, 2.2 * u, I.ink, 'Contents entry', { role: 'head', lines: 1 });
    T(c, String(i + 3), W - M - 10 * u, y + 0.6 * u, 10 * u, 2.2 * u, I.muted, 'Contents page', { align: 'right', lines: 1 });
    c.rect(M + 12 * u, y + 5.6 * u, W - 2 * M - 12 * u, 0.12 * u, I.line, 'Contents rule');
  });
  if (k.quote) {
    const qy = Hh - 46 * u;
    c.rect(M, qy, W - 2 * M, 30 * u, I.soft, 'Message box', { radius: 1.6 * u });
    T(c, '“', M + 3 * u, qy + 1 * u, 8 * u, 9 * u, I.accT, 'Quote mark', { role: 'head', lines: 1 });
    T(c, k.quote, M + 4 * u, qy + 8 * u, W - 2 * M - 8 * u, 2.1 * u, I.ink, 'Message', { lines: 5, italic: true, lineH: 1.45 });
    T(c, k.author, M + 4 * u, qy + 24 * u, W - 2 * M - 8 * u, 1.5 * u, I.muted, 'Message author', { role: 'label', lines: 1 });
    c.overlapOk.add(c.page.objects.find((o) => o.name === 'Quote mark')!.id);
  }
  sl.forEach((s, i) => {
    c.newPage(s.head.slice(0, 30));
    c.bg(I.paper);
    c.rect(0, 0, 16 * u, Hh, I.soft, 'Number rail');
    T(c, String(i + 1).padStart(2, '0'), 2 * u, M, 12 * u, 6 * u, I.accT, 'Section number', { role: 'head', align: 'center', lines: 1 });
    const x = 22 * u, w = W - x - M;
    const ht = T(c, s.head, x, M, w, 4.4 * u, I.ink, 'Section title', { role: 'head', lines: 2 });
    c.rect(x, ht.y + ht.h + 1.6 * u, 14 * u, 0.6 * u, I.band, 'Title accent');
    sectionPage(c, s, k, I, x, ht.y + ht.h + 6 * u, w, Hh - 12 * u);
    T(c, `${k.brand ?? ''}  ·  ${k.head ?? ''}`, x, Hh - 6 * u, w * 0.8, 1.25 * u, I.muted, 'Running footer', { lines: 1 });
    T(c, String(i + 3), W - M - 8 * u, Hh - 6 * u, 8 * u, 1.25 * u, I.muted, 'Page number', { align: 'right', lines: 1 });
  });
}

/* R2. Proposal: diagonal colour cover with logo + prepared-for block; section pages with top band. */
export function h4Proposal(c: Ctx, k: Copy) {
  const { W, H: Hh, u } = c, I = H.inks(c, k), M = 9 * u;
  const sl = k.slides ?? [];
  c.page.name = 'Cover';
  c.bg(I.paper);
  c.path(0, 0, W, Hh, pp([[0, 0], [W, 0], [W, Hh * 0.46], [0, Hh * 0.62]]), I.band, 'Cover block');
  c.path(0, 0, W, Hh, pp([[0, Hh * 0.62], [W, Hh * 0.46], [W, Hh * 0.49], [0, Hh * 0.65]]), I.band2, 'Cover stripe');
  H.badge(c, M, M, 10 * u, '#ffffff', I.band, k.icon ?? 'lucide:briefcase', 'Logo', 'square');
  T(c, k.brand, M + 13 * u, M + 3 * u, W * 0.6, 2.2 * u, I.onBand, 'Company', { role: 'head', lines: 1 });
  H.stack(c, M, W * 0.8, Hh * 0.16, Hh * 0.44, [
    { s: k.kicker ?? 'Proposal', size: 2 * u, role: 'label', color: I.onBand, name: 'Kicker', lines: 1 },
    { s: k.head, size: 7.4 * u, role: 'head', color: I.onBand, name: 'Title', lines: 3, gap: 1.4 },
    { s: k.sub, size: 2 * u, color: I.onBand, name: 'Subtitle', lines: 2, gap: 1.6 },
  ], { align: 'left', anchor: 'middle' });
  const fy = Hh * 0.74;
  ([['Prepared for', k.labels?.client], ['Prepared by', k.name], ['Date', k.date], ['Reference', k.labels?.ref]] as [string, string | undefined][]).filter(([, v]) => v).forEach(([a, b], i) => {
    const x = M + (i % 2) * (W - 2 * M) / 2, y = fy + Math.floor(i / 2) * 9 * u;
    T(c, a, x, y, (W - 2 * M) / 2 - 2 * u, 1.35 * u, I.accT, 'Field label', { role: 'label', lines: 1 });
    T(c, b, x, y + 2.6 * u, (W - 2 * M) / 2 - 2 * u, 2 * u, I.ink, 'Field value', { role: 'head', lines: 1 });
  });
  sl.forEach((s, i) => {
    c.newPage(s.head.slice(0, 30));
    c.bg(I.paper);
    c.rect(0, 0, W, 14 * u, I.band, 'Top band');
    T(c, `${String(i + 1).padStart(2, '0')}  ${s.head}`, M, 4.6 * u, W - 2 * M - 20 * u, 3.4 * u, I.onBand, 'Section title', { role: 'head', lines: 1 });
    T(c, k.brand, W - M - 30 * u, 5.6 * u, 30 * u, 1.3 * u, I.onBand, 'Band brand', { role: 'label', align: 'right', lines: 1 });
    sectionPage(c, s, k, I, M, 22 * u, W - 2 * M, Hh - 14 * u);
    c.rect(M, Hh - 8 * u, W - 2 * M, 0.12 * u, I.line, 'Footer rule');
    T(c, `${k.head ?? ''} · page ${i + 2}`, M, Hh - 6.4 * u, W - 2 * M, 1.25 * u, I.muted, 'Running footer', { lines: 1, align: 'right' });
  });
}

/* R3. School research report: framed title-page with fields; numbered sections with chart / steps. */
export function h4ReportSchool(c: Ctx, k: Copy) {
  const { W, H: Hh, u } = c, I = H.inks(c, k), M = 10 * u;
  const sl = k.slides ?? [];
  c.page.name = 'Title page';
  c.bg(I.paper);
  H.box(c, 5 * u, 5 * u, W - 10 * u, Hh - 10 * u, I.band, 1 * u, 'Page frame', 0.3);
  c.rect(5 * u, 5 * u, W - 10 * u, 3 * u, I.band, 'Frame top');
  H.badge(c, W / 2 - 7 * u, 16 * u, 14 * u, I.soft2, I.ink, k.icon ?? 'noto:microscope', 'Subject icon');
  T(c, k.brand, M, 34 * u, W - 2 * M, 1.8 * u, I.accT, 'School', { role: 'label', align: 'center', lines: 1 });
  T(c, k.kicker, M, 38 * u, W - 2 * M, 1.6 * u, I.muted, 'Subject', { align: 'center', lines: 1 });
  const ht = T(c, k.head, M + 4 * u, 46 * u, W - 2 * M - 8 * u, 6 * u, I.ink, 'Title', { role: 'head', align: 'center', lines: 3 });
  T(c, k.sub, M + 6 * u, ht.y + ht.h + 2 * u, W - 2 * M - 12 * u, 2 * u, I.muted, 'Research question', { align: 'center', lines: 3, italic: true });
  const fields: [string, string | undefined][] = [['Student', k.name], ['Class', k.labels?.cls], ['Teacher', k.labels?.teacher], ['Date', k.date]];
  fields.forEach(([a, b], i) => {
    const y = Hh - 50 * u + i * 8 * u;
    T(c, a, W * 0.2, y, 18 * u, 1.6 * u, I.accT, 'Field label', { role: 'label', lines: 1 });
    T(c, b ?? ' ', W * 0.2 + 20 * u, y - 0.4 * u, W * 0.6 - 20 * u, 2 * u, I.ink, 'Field value', { role: 'head', lines: 1 });
    c.rect(W * 0.2 + 20 * u, y + 2.6 * u, W * 0.6 - 20 * u, 0.12 * u, I.line, 'Field line');
  });
  sl.forEach((s, i) => {
    c.newPage(s.head.slice(0, 30));
    c.bg(I.paper);
    c.rect(M, M, W - 2 * M, 0.12 * u, I.line, 'Header rule');
    T(c, [k.head, k.name].filter(Boolean).join(' — '), M, M - 3 * u, W - 2 * M, 1.25 * u, I.muted, 'Running header', { lines: 1 });
    const ht2 = T(c, `${i + 1}. ${s.head}`, M, M + 4 * u, W - 2 * M, 3.6 * u, I.ink, 'Section title', { role: 'head', lines: 2 });
    sectionPage(c, s, k, I, M, ht2.y + ht2.h + 3 * u, W - 2 * M, Hh - 12 * u);
    cell(c, String(i + 2), W / 2 - 4 * u, Hh - 8 * u, 8 * u, 3 * u, 1.3 * u, I.muted, 'Page number', { align: 'center', lines: 1 });
  });
}

/* ---------------- tri-fold brochures ---------------- */
interface BI { ink: string; muted: string; acc: string; band: string; on: string; soft: string; paper: string }
const bi = (c: Ctx, k: Copy): BI => { const I = H.inks(c, k); return { ink: I.ink, muted: H.read(I.muted, I.soft, 4.6), acc: H.read(I.accT, I.soft, 4.6), band: I.band, on: I.onBand, soft: I.soft, paper: I.paper }; };
function services(c: Ctx, k: Copy, B: BI, x: number, y: number, w: number, yMax: number, iconBg?: string) {
  const u = c.u;
  const its = (k.items ?? []).map((s) => H.parts(s));
  const rh = Math.min(16 * u, (yMax - y) / Math.max(its.length, 1));
  its.forEach(([ic, t, d], i) => {
    const yy = y + i * rh, s = Math.min(6 * u, rh * 0.5);
    c.rect(x, yy, s, s, iconBg ?? B.soft, 'Service icon tile', { radius: s * 0.25 });
    c.icon(ic ?? 'lucide:check', x + s * 0.2, yy + s * 0.2, s * 0.6, B.acc, 'Service icon');
    const tt = T(c, t, x + s + 2 * u, yy, w - s - 2 * u, 1.75 * u, B.ink, 'Service', { role: 'head', lines: 1 });
    if (d) T(c, d, x + s + 2 * u, tt.y + tt.h + 0.4 * u, w - s - 2 * u, 1.4 * u, B.muted, 'Service text', { lines: 3, maxH: rh - tt.h - 2 * u });
  });
}
function backPanel(c: Ctx, k: Copy, B: BI, x: number, w: number, top: number, onDark = false) {
  const u = c.u, ink = onDark ? B.on : B.ink, muted = onDark ? B.on : B.muted;
  let y = top;
  T(c, k.labels?.contactHead ?? 'Get in touch', x, y, w, 2.6 * u, ink, 'Contact title', { role: 'head', lines: 1 });
  y += 6 * u;
  contactRows(k).forEach(([ic, v]) => {
    c.icon(ic, x, y, 2.2 * u, onDark ? B.on : B.acc, 'Contact icon');
    const t = T(c, v, x + 3.6 * u, y, w - 3.6 * u, 1.5 * u, ink, 'Contact', { lines: 2 });
    y = t.y + t.h + 2 * u;
  });
  if (k.labels?.hours) {
    y += 2 * u;
    T(c, 'Opening hours', x, y, w, 1.4 * u, onDark ? B.on : B.acc, 'Hours title', { role: 'label', lines: 1 });
    const hs = k.labels.hours.split(';');
    hs.forEach((h, i) => { const [a, b] = H.parts(h); T(c, a, x, y + 3 * u + i * 2.6 * u, w * 0.5, 1.4 * u, ink, 'Hours day', { lines: 1 }); T(c, b, x + w * 0.45, y + 3 * u + i * 2.6 * u, w * 0.55, 1.4 * u, muted, 'Hours time', { lines: 1, align: 'right' }); });
  }
}

/* B1. Service brochure: photo cover with colour foot, photo flap, inside with services / why us / CTA panel. */
export function h4BroService(c: Ctx, k: Copy) {
  const { W, H: Hh, u } = c, B = bi(c, k), pw = W / 3, M = 6 * u;
  const photos = H.parts(k.labels?.photos);
  c.page.name = 'Outside';
  c.bg(B.paper);
  // panel 1 (flap): about + quote over photo
  c.photo(0, 0, pw, Hh * 0.45, 'none', undefined, {}, photos[1] || k.labels?.photo);
  T(c, k.labels?.aboutHead ?? 'About us', M, Hh * 0.45 + 5 * u, pw - 2 * M, 2.6 * u, B.ink, 'About title', { role: 'head', lines: 1 });
  T(c, k.labels?.about, M, Hh * 0.45 + 10 * u, pw - 2 * M, 1.5 * u, B.muted, 'About text', { lines: 9, lineH: 1.55 });
  if (k.quote) { c.rect(M, Hh - 30 * u, pw - 2 * M, 24 * u, B.soft, 'Testimonial card', { radius: 1.4 * u }); T(c, `“${k.quote}”`, M + 2 * u, Hh - 28 * u, pw - 2 * M - 4 * u, 1.5 * u, B.ink, 'Testimonial', { lines: 5, italic: true }); T(c, k.author, M + 2 * u, Hh - 10.6 * u, pw - 2 * M - 4 * u, 1.3 * u, B.acc, 'Testimonial author', { role: 'label', lines: 1 }); }
  // panel 2 (back)
  c.rect(pw, 0, pw, Hh, B.soft, 'Back panel');
  backPanel(c, k, B, pw + M, pw - 2 * M, M + 4 * u);
  c.rect(pw + M, Hh - 26 * u, pw - 2 * M, 18 * u, B.band, 'Back brand block', { radius: 1.4 * u });
  cell(c, k.brand, pw + M + 2 * u, Hh - 26 * u, pw - 2 * M - 4 * u, 18 * u, 2.6 * u, B.on, 'Back brand', { role: 'head', align: 'center', lines: 2 });
  // panel 3 (cover)
  c.photo(2 * pw, 0, pw, Hh * 0.6, 'none', undefined, {}, photos[0] || k.labels?.photo);
  c.rect(2 * pw, Hh * 0.6, pw, Hh * 0.4, B.band, 'Cover block');
  c.path(2 * pw, Hh * 0.6 - 4 * u, pw, 4 * u, pp([[0, 4 * u], [pw, 0], [pw, 4 * u]]), B.band, 'Cover slant');
  H.stack(c, 2 * pw + M, pw - 2 * M, Hh * 0.62, Hh - M, [
    { s: k.kicker, size: 1.6 * u, role: 'label', color: B.on, name: 'Kicker', lines: 2 },
    { s: k.head, size: 5 * u, role: 'head', color: B.on, name: 'Title', lines: 3, gap: 1.2 },
    { s: k.sub, size: 1.6 * u, color: B.on, name: 'Subtitle', lines: 3, gap: 1.4 },
    { s: k.brand, size: 1.5 * u, role: 'label', color: B.on, name: 'Brand', lines: 1, gap: 3 },
  ], { align: 'left', anchor: 'middle' });
  // inside
  c.newPage('Inside');
  c.bg(B.paper);
  T(c, k.labels?.servHead ?? 'What we do', M, M, pw - 2 * M, 3.4 * u, B.ink, 'Services title', { role: 'head', lines: 1 });
  services(c, k, B, M, M + 8 * u, pw - 2 * M, Hh - M);
  c.rect(pw, 0, 0.12 * u, Hh, withAlpha(B.ink, 0.12), 'Fold line');
  c.photo(pw + M, M, pw - 2 * M, Hh * 0.36, 'rounded', undefined, { radius: 1.6 * u } as never, photos[2] || k.labels?.photo);
  T(c, k.labels?.whyHead ?? 'Why choose us', pw + M, Hh * 0.36 + M + 4 * u, pw - 2 * M, 2.8 * u, B.ink, 'Why title', { role: 'head', lines: 1 });
  H.bullets(c, k.skills ?? [], pw + M, Hh * 0.36 + M + 10 * u, pw - 2 * M, 1.6 * u, B.ink, B.band, 1.6 * u, { lines: 2 });
  c.rect(2 * pw, 0, pw, Hh, B.band, 'CTA panel');
  const st = (k.stats ?? []).slice(0, 3);
  st.forEach((s, i) => {
    const y = M + 4 * u + i * 16 * u;
    T(c, s.v, 2 * pw + M, y, pw - 2 * M, 6 * u, B.on, 'Stat value', { role: 'head', lines: 1 });
    T(c, s.l, 2 * pw + M, y + 8 * u, pw - 2 * M, 1.5 * u, B.on, 'Stat label', { lines: 2 });
  });
  H.stack(c, 2 * pw + M, pw - 2 * M, Hh * 0.6, Hh - M, [
    { s: k.cta, size: 3.4 * u, role: 'head', color: B.on, name: 'Call to action', lines: 3 },
    { s: k.phone, size: 2.6 * u, role: 'head', color: B.on, name: 'Phone', lines: 1, gap: 2 },
    { s: k.web, size: 1.5 * u, color: B.on, name: 'Website', lines: 1, gap: 0.8 },
  ], { align: 'left', anchor: 'bottom' });
}

/* B2. School brochure: colour-block cover with rounded photo, programme cards inside, enrolment steps. */
export function h4BroSchool(c: Ctx, k: Copy) {
  const { W, H: Hh, u, pal } = c, B = bi(c, k), pw = W / 3, M = 6 * u;
  const photos = H.parts(k.labels?.photos);
  const c2 = pal.dark ? pal.accent : pal.accent2;
  c.page.name = 'Outside';
  c.bg(B.paper);
  // flap: steps to enrol
  T(c, k.labels?.stepsHead ?? 'How to enrol', M, M, pw - 2 * M, 3 * u, B.ink, 'Steps title', { role: 'head', lines: 1 });
  sectionPage(c, { kind: 'steps' as never, head: '', items: H.parts(k.labels?.steps).filter(Boolean) }, k, H.inks(c, k), M, M + 7 * u, pw - 2 * M, Hh * 0.6);
  c.photo(M, Hh * 0.6, pw - 2 * M, Hh * 0.4 - M, 'rounded', undefined, { radius: 2 * u } as never, photos[1] || k.labels?.photo);
  // back
  c.rect(pw, 0, pw, Hh, mix(B.paper, c2, 0.16), 'Back panel');
  backPanel(c, k, B, pw + M, pw - 2 * M, M + 4 * u);
  // cover
  c.rect(2 * pw, 0, pw, Hh, B.band, 'Cover');
  c.circle(2 * pw + pw * 0.85, Hh * 0.08, pw * 0.3, withAlpha(c2, 0.9), 'Cover circle');
  c.rect(2 * pw - 0.01, Hh * 0.88, pw * 0.4, Hh * 0.12, withAlpha(c2, 0.9), 'Cover block', { radius: 0 });
  c.photo(2 * pw + M, Hh * 0.14, pw - 2 * M, pw - 2 * M, 'circle', undefined, { stroke: { c: '#ffffff', w: 0.8 * u } } as never, photos[0] || k.labels?.photo);
  H.stack(c, 2 * pw + M, pw - 2 * M, Hh * 0.14 + pw - 2 * M + 3 * u, Hh * 0.86, [
    { s: k.kicker, size: 1.6 * u, role: 'label', color: B.on, name: 'Kicker', lines: 2 },
    { s: k.head, size: 4.8 * u, role: 'head', color: B.on, name: 'Title', lines: 3, gap: 1 },
    { s: k.brand, size: 1.6 * u, color: B.on, name: 'School', lines: 2, gap: 1.6 },
  ], { align: 'left', anchor: 'middle' });
  // inside: welcome | programmes | facts
  c.newPage('Inside');
  c.bg(B.paper);
  T(c, k.labels?.welcomeHead ?? 'Welcome', M, M, pw - 2 * M, 3.4 * u, B.ink, 'Welcome title', { role: 'head', lines: 1 });
  T(c, k.labels?.about, M, M + 6 * u, pw - 2 * M, 1.55 * u, B.muted, 'Welcome text', { lines: 12, lineH: 1.6 });
  if (k.quote) { c.rect(M, Hh - 32 * u, pw - 2 * M, 26 * u, B.band, 'Quote card', { radius: 2 * u }); T(c, `“${k.quote}”`, M + 2.4 * u, Hh - 29.6 * u, pw - 2 * M - 4.8 * u, 1.6 * u, B.on, 'Quote', { lines: 5, italic: true }); T(c, k.author, M + 2.4 * u, Hh - 11 * u, pw - 2 * M - 4.8 * u, 1.3 * u, B.on, 'Quote author', { role: 'label', lines: 1 }); }
  T(c, k.labels?.servHead ?? 'Our programmes', pw + M, M, pw - 2 * M, 3.4 * u, B.ink, 'Programmes title', { role: 'head', lines: 1 });
  const its = (k.items ?? []).map((s) => H.parts(s));
  const ch = (Hh - M - 9 * u - M - (its.length - 1) * 2 * u) / Math.max(its.length, 1);
  its.forEach(([ic, t, d], i) => {
    const y = M + 8 * u + i * (ch + 2 * u), col = i % 2 ? mix(B.paper, c2, 0.22) : B.soft;
    c.rect(pw + M, y, pw - 2 * M, ch, col, 'Programme card', { radius: 2 * u });
    c.icon(ic ?? 'noto:books', pw + M + 2 * u, y + 2 * u, Math.min(7 * u, ch - 4 * u), B.ink, 'Programme icon');
    const tt = T(c, t, pw + M + 11 * u, y + 2 * u, pw - 2 * M - 13 * u, 1.8 * u, B.ink, 'Programme', { role: 'head', lines: 1 });
    if (d) T(c, d, pw + M + 11 * u, tt.y + tt.h + 0.4 * u, pw - 2 * M - 13 * u, 1.35 * u, B.muted, 'Programme text', { lines: 3, maxH: ch - tt.h - 4 * u });
  });
  c.rect(2 * pw, 0, pw, Hh, B.soft, 'Facts panel');
  T(c, k.labels?.factsHead ?? 'At a glance', 2 * pw + M, M, pw - 2 * M, 3.4 * u, B.ink, 'Facts title', { role: 'head', lines: 1 });
  (k.stats ?? []).slice(0, 4).forEach((s, i) => {
    const x = 2 * pw + M + (i % 2) * ((pw - 2 * M) / 2), y = M + 9 * u + Math.floor(i / 2) * 18 * u;
    c.circle(x + 7 * u, y + 7 * u, 7 * u, i % 3 === 0 ? B.band : c2, 'Fact circle');
    cell(c, s.v, x, y + 2 * u, 14 * u, 10 * u, 2.8 * u, onColor(i % 3 === 0 ? B.band : c2), 'Fact value', { role: 'head', align: 'center', lines: 1 });
    T(c, s.l, x - 1 * u, y + 15 * u, 16 * u, 1.3 * u, B.ink, 'Fact label', { align: 'center', lines: 2 });
  });
  H.bullets(c, k.skills ?? [], 2 * pw + M, M + 47 * u, pw - 2 * M, 1.55 * u, B.ink, B.band, 1.4 * u, { lines: 2 });
  if (k.cta) H.pill(c, k.cta, { x: 2 * pw + pw / 2, y: Hh - M - 6 * u, size: 1.8 * u, bg: B.band, color: B.on, anchor: 'center', name: 'Call to action', role: 'head' });
}

/* B3. Clinic brochure: clean white, wave dividers, line icons, team photo, services grid and hours. */
export function h4BroClinic(c: Ctx, k: Copy) {
  const { W, H: Hh, u } = c, B = bi(c, k), pw = W / 3, M = 6 * u;
  const photos = H.parts(k.labels?.photos);
  c.page.name = 'Outside';
  c.bg(B.paper);
  // flap: FAQ / what to expect
  T(c, k.labels?.flapHead ?? 'Your first visit', M, M, pw - 2 * M, 3 * u, B.ink, 'Flap title', { role: 'head', lines: 1 });
  H.checks(c, H.parts(k.labels?.flap).filter(Boolean), M, M + 7 * u, pw - 2 * M, 1.55 * u, B.ink, B.acc, 2 * u, 'Visit item');
  c.path(0, Hh - 26 * u, pw, 26 * u, H.waveBand(pw, 26 * u, 2 * u, 1.2), B.soft, 'Flap wave');
  T(c, k.quote ? `“${k.quote}”` : '', M, Hh - 19 * u, pw - 2 * M, 1.5 * u, B.ink, 'Testimonial', { lines: 4, italic: true });
  T(c, k.author, M, Hh - 7 * u, pw - 2 * M, 1.3 * u, B.acc, 'Testimonial author', { role: 'label', lines: 1 });
  // back
  backPanel(c, k, B, pw + M, pw - 2 * M, M + 2 * u);
  c.rect(pw, 0, 0.12 * u, Hh, withAlpha(B.ink, 0.1), 'Fold line');
  c.rect(2 * pw, 0, 0.12 * u, Hh, withAlpha(B.ink, 0.1), 'Fold line');
  // cover
  c.photo(2 * pw, Hh * 0.4, pw, Hh * 0.6, 'none', undefined, {}, photos[0] || k.labels?.photo);
  c.path(2 * pw, 0, pw, Hh * 0.46, pp([[0, 0], [pw, 0], [pw, Hh * 0.4], [0, Hh * 0.46]]), B.paper, 'Cover top');
  H.badge(c, 2 * pw + M, M, 9 * u, B.band, B.on, k.icon ?? 'lucide:heart-pulse', 'Logo');
  H.stack(c, 2 * pw + M, pw - 2 * M, M + 11 * u, Hh * 0.4, [
    { s: k.brand, size: 1.6 * u, role: 'label', color: B.acc, name: 'Clinic', lines: 2 },
    { s: k.head, size: 4.8 * u, role: 'head', color: B.ink, name: 'Title', lines: 3, gap: 1 },
    { s: k.sub, size: 1.6 * u, color: B.muted, name: 'Subtitle', lines: 3, gap: 1.4 },
  ], { align: 'left', anchor: 'middle' });
  // inside: intro + team photo | services grid | hours + CTA
  c.newPage('Inside');
  c.bg(B.paper);
  c.photo(M, M, pw - 2 * M, Hh * 0.38, 'rounded', undefined, { radius: 2 * u } as never, photos[1] || k.labels?.photo);
  T(c, k.labels?.aboutHead ?? 'Care you can trust', M, Hh * 0.38 + M + 3 * u, pw - 2 * M, 2.8 * u, B.ink, 'About title', { role: 'head', lines: 2 });
  T(c, k.labels?.about, M, Hh * 0.38 + M + 11 * u, pw - 2 * M, 1.5 * u, B.muted, 'About text', { lines: 10, lineH: 1.6 });
  c.rect(pw, 0, pw, Hh, B.soft, 'Services panel');
  T(c, k.labels?.servHead ?? 'Our services', pw + M, M, pw - 2 * M, 3 * u, B.ink, 'Services title', { role: 'head', lines: 1 });
  const its = (k.items ?? []).map((s) => H.parts(s)).slice(0, 6);
  const gw = (pw - 2 * M - 2 * u) / 2, gh = (Hh - M - 8 * u - M - 2 * 2 * u) / 3;
  its.forEach(([ic, t, d], i) => {
    const x = pw + M + (i % 2) * (gw + 2 * u), y = M + 7 * u + Math.floor(i / 2) * (gh + 2 * u);
    c.rect(x, y, gw, gh, '#ffffff', 'Service card', { radius: 1.6 * u });
    c.icon(ic ?? 'lucide:plus', x + 2 * u, y + 2 * u, 4.4 * u, B.acc, 'Service icon');
    const tt = T(c, t, x + 2 * u, y + 8 * u, gw - 4 * u, 1.65 * u, B.ink, 'Service', { role: 'head', lines: 2 });
    if (d) T(c, d, x + 2 * u, tt.y + tt.h + 0.4 * u, gw - 4 * u, 1.3 * u, B.muted, 'Service text', { lines: 4, maxH: gh - tt.h - 11 * u });
  });
  T(c, 'Opening hours', 2 * pw + M, M, pw - 2 * M, 3 * u, B.ink, 'Hours title', { role: 'head', lines: 1 });
  (k.labels?.hours ?? '').split(';').filter(Boolean).forEach((h, i) => {
    const [a, b] = H.parts(h), y = M + 7 * u + i * 5 * u;
    c.rect(2 * pw + M, y, pw - 2 * M, 4.4 * u, i % 2 ? '#ffffff' : B.soft, 'Hours row', { radius: 0.8 * u });
    cell(c, a, 2 * pw + M + 1.4 * u, y, (pw - 2 * M) / 2, 4.4 * u, 1.45 * u, B.ink, 'Hours day', { role: 'head', lines: 1 });
    cell(c, b, 2 * pw + pw / 2, y, (pw - 2 * M) / 2 - 1.4 * u, 4.4 * u, 1.45 * u, B.muted, 'Hours time', { align: 'right', lines: 1 });
  });
  c.rect(2 * pw + M, Hh - 34 * u, pw - 2 * M, 28 * u, B.band, 'CTA card', { radius: 2 * u });
  H.stack(c, 2 * pw + M + 3 * u, pw - 2 * M - 6 * u, Hh - 32 * u, Hh - 8 * u, [
    { s: k.cta, size: 2.8 * u, role: 'head', color: B.on, name: 'Call to action', lines: 3 },
    { s: k.phone, size: 2.4 * u, role: 'head', color: B.on, name: 'Phone', lines: 1, gap: 1.6 },
    { s: k.web, size: 1.4 * u, color: B.on, name: 'Website', lines: 1, gap: 0.6 },
  ], { align: 'left', anchor: 'middle' });
  void lin;
}
