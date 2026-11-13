/**
 * W5-N letterheads (A4, with a sample letter) and invoices (A4; totals computed from `items: "desc|qty|rate"`).
 * Letterheads: side rail, wave header, centred crest, corner circles, solid header block, Swiss margin labels.
 * Invoices: header band, side column, minimal big number, card panels, receipt strip, paid stamp.
 * Letter copy: name/role (signer), labels.{date, to ("a|b|c"), re, greet, close}, items = paragraphs.
 * Invoice copy: head (Invoice / Quote / Receipt), items, labels.{num, date, due, billto, tax, disc, cur, terms, pay, stamp}.
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import { lin } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  nt as nt0, paper, lab, sp, tx, wd, vmid, bot, stack, symbol, mcol, mone, contactItems, contactCol, pp, ellPts, mix, withAlpha, ok, r2, waveFill, ringD, faceOf, type NT,
} from './w5n-kit.ts';

const nt = (c: Ctx, k: Copy) => paper(nt0(c, k));
const B = (c: Ctx) => 1.72 * c.u; // body size (≈ 10 pt)
const SM = (c: Ctx) => Math.max(1.4 * c.u, c.minFont * 1.02);

/* ---------------- sample letter ---------------- */
function letter(c: Ctx, k: Copy, t: NT, x: number, w: number, y0: number, y1: number, o: { ink?: string; mut?: string; acc?: string; dateRight?: boolean } = {}) {
  const u = c.u, ink = o.ink ?? t.ink, mut = o.mut ?? t.mut, acc = o.acc ?? t.acc;
  const paras = k.items ?? [];
  return stack(c, y0, y1, (sc) => [
    tx(c, lab(k, 'date', '14 March 2027'), x, 0, w, B(c) * sc, mut, t.bf, { name: 'Date', lines: 1, align: o.dateRight ? 'right' : 'left' }),
    tx(c, sp(lab(k, 'to')).join('\n'), x, 0, w * 0.6, B(c) * sc, ink, t.bf, { name: 'Recipient', lines: 5, lineH: 1.4 }),
    lab(k, 're') ? tx(c, lab(k, 're'), x, 0, w, B(c) * 1.05 * sc, ink, { ...t.bf, weight: 700 }, { name: 'Subject', lines: 2 }) : null,
    tx(c, lab(k, 'greet', 'Dear reader,'), x, 0, w, B(c) * sc, ink, t.bf, { name: 'Greeting', lines: 1 }),
    ...paras.map((p, i) => tx(c, p, x, 0, w, B(c) * sc, ink, t.bf, { name: `Paragraph ${i + 1}`, lineH: 1.55 })),
    tx(c, lab(k, 'close', 'Kind regards,'), x, 0, w, B(c) * sc, ink, t.bf, { name: 'Closing', lines: 1 }),
    lab(k, 'sig') ? tx(c, k.name, x, 0, w * 0.6, B(c) * 2.4 * sc, acc, faceOf(lab(k, 'sig'), 400), { name: 'Signature', lines: 1 }) : null,
    (kk: number) => [
      tx(c, k.name, x, 0, w, B(c) * kk, ink, { ...t.bf, weight: 700 }, { name: 'Signer name', lines: 1 }),
    ],
    k.role ? tx(c, k.role, x, 0, w, B(c) * sc, mut, t.bf, { name: 'Signer title', lines: 1 }) : null,
  ].map((it) => (typeof it === 'function' ? it(sc) : it)), [3.2 * u, 3 * u, 2.4 * u, 2 * u, ...paras.map(() => 1.8 * u), 1.2 * u, 0.6 * u, 0.4 * u], 'top');
}

/** 1. Side rail: tinted full-height rail with brand at the top and contacts at the foot; letter on the right. */
export function n5LhRail(c: Ctx, k: Copy) {
  const { W, H, u } = c; const t = nt(c, k); c.bg(t.bg);
  const rw = W * 0.3, dark = lab(k, 'rail') === 'fill', rb = dark ? t.fill : t.soft;
  const ri = dark ? t.onFill : ok(t.ink, rb), rm = dark ? t.onFill : ok(t.mut, rb), ra = dark ? t.onFill : ok(t.fill, rb);
  c.rect(0, 0, rw, H, rb, 'Side rail');
  const M = 5.5 * u, s = 9 * u;
  symbol(c, k, t, M, M + 2 * u, s, dark ? mone(t.onFill, t.fill) : mcol(t, rb));
  stack(c, M + s + 5 * u, H * 0.4, () => [
    tx(c, k.brand, M, 0, rw - 2 * M, 3.4 * u, ri, t.hf, { name: 'Brand', lines: 3, lineH: 1.08 }),
    k.sub ? tx(c, k.sub, M, 0, rw - 2 * M, SM(c), rm, t.bf, { name: 'Tagline', lines: 3 }) : null,
  ], [1.4 * u], 'top');
  const g = contactCol(c, contactItems(k), M, 0, rw - 2 * M, SM(c), ri, ra, t.bf, { gap: 1.2 * u, icons: false });
  const b = Math.max(...g.map(bot)); for (const o of g) o.y = r2(o.y + (H - M - 2 * u - b));
  letter(c, k, t, rw + 8 * u, W - rw - 16 * u, 14 * u, H - 10 * u);
}

/** 2. Wave header: colour wave across the top with brand and contacts; thin wave at the foot. */
export function n5LhWave(c: Ctx, k: Copy) {
  const { W, H, u } = c; const t = nt(c, k); c.bg(t.bg);
  const hh = 15 * u, M = 9 * u;
  c.path(0, 0, W, hh + 4 * u, pp([[0, 0], [W, 0], ...Array.from({ length: 41 }, (_, i) => [W - (W * i) / 40, hh + Math.sin((i / 40) * Math.PI * 2 * 1.2 + 0.4) * 2.2 * u] as [number, number])]), t.fill, 'Header wave');
  c.path(0, 0, W, hh + 6 * u, pp([[0, 0], [W, 0], ...Array.from({ length: 41 }, (_, i) => [W - (W * i) / 40, hh + 2 * u + Math.sin((i / 40) * Math.PI * 2 * 1.2 + 1.2) * 2.2 * u] as [number, number])]), withAlpha(t.fill2, 0.5), 'Header wave shadow');
  c.front(c.objs[c.objs.length - 2]!);
  const s = 7 * u;
  symbol(c, k, t, M, hh / 2 - s / 2, s, mone(t.onFill, t.fill));
  const br = tx(c, k.brand, M + s + 2.4 * u, 0, W * 0.45, 3.2 * u, t.onFill, t.hf, { name: 'Brand', lines: 1 }); vmid(br, hh / 2);
  const g = contactCol(c, contactItems(k, false), W * 0.58, 0, W * 0.42 - M, SM(c), t.onFill, t.onFill, t.bf, { gap: 0.6 * u, align: 'right' });
  const top = Math.min(...g.map((o) => o.y)), b = Math.max(...g.map(bot)); for (const o of g) o.y = r2(o.y + (hh / 2 - (b - top) / 2 - top));
  c.path(0, H - 6 * u, W, 6 * u, waveFill(W, 6 * u, 2.6 * u, 1.2 * u, 1.4), t.fill, 'Footer wave');
  if (k.place) { const p = wd(c, k.place, W / 2, 0, W - 2 * M, SM(c), t.mut, t.bf, { name: 'Address' }); p.y = r2(H - 6 * u - 2 * u - p.h); }
  letter(c, k, t, M + 4 * u, W - 2 * M - 8 * u, hh + 12 * u, H - 14 * u, { dateRight: true });
}

/** 3. Centred crest: symbol, brand and tagline centred between double rules; contact line centred at the foot. */
export function n5LhCrest(c: Ctx, k: Copy) {
  const { W, H, u } = c; const t = nt(c, k); c.bg(t.bg);
  const M = 12 * u, s = 9 * u;
  symbol(c, k, t, W / 2 - s / 2, 8 * u, s, mcol(t));
  const br = wd(c, k.brand, W / 2, 8 * u + s + 2 * u, W - 2 * M, 3.6 * u, t.ink, t.hf, { name: 'Brand', ls: 0.06 });
  let y = bot(br) + 1 * u;
  if (k.sub) { const sb = wd(c, k.sub, W / 2, y, W - 2 * M, SM(c), t.acc, t.lf, { name: 'Tagline' }); y = bot(sb); }
  y += 2.4 * u;
  c.rect(M, y, W - 2 * M, Math.max(2, 0.12 * u), t.fill, 'Rule'); c.rect(M, y + 0.7 * u, W - 2 * M, Math.max(2, 0.06 * u), t.fill, 'Rule thin');
  const fy = H - 9 * u;
  c.rect(M, fy - 2.4 * u, W - 2 * M, Math.max(2, 0.06 * u), t.fill, 'Footer rule');
  wd(c, [k.place, k.phone, k.email, k.web].filter(Boolean).join('   ·   '), W / 2, fy - 0.6 * u, W - 2 * M, SM(c), t.mut, t.bf, { name: 'Contact line' });
  letter(c, k, t, M + 4 * u, W - 2 * M - 8 * u, y + 8 * u, fy - 6 * u);
}

/** 4. Corner circles: quarter discs in two corners, lockup top-left, contacts in a footer row. */
export function n5LhCorners(c: Ctx, k: Copy) {
  const { W, H, u } = c; const t = nt(c, k); c.bg(t.bg);
  const R = 22 * u, M = 9 * u;
  c.path(W - R, 0, R, R, pp([[R, 0], ...ellPts(R, 0, R, R, 0, 30, Math.PI / 2, Math.PI)]), t.fill, 'Corner disc');
  c.path(W - R * 1.45, -R * 0.45, R * 1.45 * 2, R * 1.45 * 2, ringD(R * 1.45, R * 1.45, R * 1.45, 0.35 * u), withAlpha(t.fill2, 0.8), 'Corner ring');
  c.path(0, H - R * 0.8, R * 0.8, R * 0.8, pp([[0, R * 0.8], ...ellPts(0, R * 0.8, R * 0.8, R * 0.8, 0, 30, -Math.PI / 2, 0)]), t.fill2, 'Corner disc 2');
  const s = 7.5 * u;
  symbol(c, k, t, M, M, s, mcol(t));
  stack(c, M - 0.5 * u, M + s + 0.5 * u, () => [
    tx(c, k.brand, M + s + 2.6 * u, 0, W * 0.5, 3.2 * u, t.ink, t.hf, { name: 'Brand', lines: 1 }),
    k.sub ? tx(c, k.sub, M + s + 2.6 * u, 0, W * 0.5, SM(c), t.mut, t.bf, { name: 'Tagline', lines: 1 }) : null,
  ], [0.4 * u], 'middle');
  const items = contactItems(k);
  const fy = H - 11 * u, cw = (W - R * 0.8 - M - 4 * u) / 2;
  items.forEach((it, i) => {
    const x = R * 0.8 + 4 * u + (i % 2) * cw, y = fy + Math.floor(i / 2) * 3.4 * u;
    c.icon(it.icon, x, y, SM(c) * 1.1, t.acc, 'Contact icon');
    vmid(tx(c, it.text, x + SM(c) * 1.6, 0, cw - SM(c) * 2, SM(c), t.ink, t.bf, { name: 'Contact', lines: 1 }), y + SM(c) * 0.55);
  });
  letter(c, k, t, M + 3 * u, W - 2 * M - 6 * u, M + s + 12 * u, fy - 6 * u);
}

/** 5. Solid header block with brand and contact grid; large faint watermark mark at the lower right. */
export function n5LhBlock(c: Ctx, k: Copy) {
  const { W, H, u } = c; const t = nt(c, k); c.bg(t.bg);
  const hh = 19 * u, M = 9 * u;
  c.rect(0, 0, W, hh, lab(k, 'grad') ? lin(100, t.fill, mix(t.fill, t.fill2, 0.4)) : t.fill, 'Header block');
  c.rect(0, hh, W, 1.2 * u, t.fill2, 'Header stripe');
  const ws = 46 * u;
  symbol(c, k, t, W - ws * 0.8, H - ws * 0.9, ws, mone(withAlpha(t.fill, 0.07), t.bg), { name: 'Watermark' });
  const s = 8 * u;
  symbol(c, k, t, M, hh / 2 - s / 2, s, mone(t.onFill, t.fill));
  stack(c, 0, hh, () => [
    tx(c, k.brand, M + s + 2.6 * u, 0, W * 0.36, 3.4 * u, t.onFill, t.hf, { name: 'Brand', lines: 2, lineH: 1.05 }),
    k.sub ? tx(c, k.sub, M + s + 2.6 * u, 0, W * 0.36, SM(c), t.onFill, t.bf, { name: 'Tagline', lines: 1 }) : null,
  ], [0.6 * u], 'middle');
  const g = contactCol(c, contactItems(k), W * 0.55, 0, W * 0.45 - M, SM(c), t.onFill, t.onFill, t.bf, { gap: 0.7 * u, align: 'right' });
  const gt = Math.min(...g.map((o) => o.y)), gb = Math.max(...g.map(bot)); for (const o of g) o.y = r2(o.y + (hh / 2 - (gb - gt) / 2 - gt));
  letter(c, k, t, M + 3 * u, W - 2 * M - 6 * u, hh + 12 * u, H - 10 * u);
}

/** 6. Swiss margin labels: big lower-case wordmark, margin column with Date / To / Subject labels, hairline, labelled footer columns. */
export function n5LhSwiss(c: Ctx, k: Copy) {
  const { W, H, u } = c; const t = nt(c, k); c.bg(t.bg);
  const M = 9 * u, lx = M, vx = W * 0.27;
  const wm = tx(c, (k.brand ?? '').toLowerCase(), M, 9 * u, W * 0.7, 6 * u, t.ink, t.hf, { name: 'Brand', lines: 1 });
  const s = 6 * u; symbol(c, k, t, W - M - s, 9 * u + (wm.h - s) / 2, s, mcol(t));
  c.rect(vx - 3 * u, bot(wm) + 6 * u, Math.max(2, 0.08 * u), H - bot(wm) - 22 * u, t.line, 'Margin line');
  const y0 = bot(wm) + 8 * u;
  const lbl = (s2: string, y: number) => tx(c, s2, lx, y, vx - lx - 6 * u, SM(c), t.acc, t.lf, { name: 'Margin label', lines: 1 });
  const res = letter(c, k, t, vx, W - vx - M, y0, H - 18 * u);
  // align margin labels with the letter blocks
  const find = (n: string) => c.objs.find((o) => o.name === n);
  const d = find('Date'), r = find('Recipient'), sj = find('Subject');
  if (d) lbl('Date', d.y); if (r) lbl('To', r.y); if (sj) lbl('Subject', sj.y);
  void res;
  const fy = H - 11 * u;
  c.rect(M, fy - 2.4 * u, W - 2 * M, Math.max(2, 0.08 * u), t.line, 'Footer rule');
  const cols: [string, string | undefined][] = [['Phone', k.phone], ['Email', k.email], ['Web', k.web], ['Address', k.place]];
  const live = cols.filter(([, v]) => v);
  const cw = (W - 2 * M) / live.length;
  live.forEach(([l, v], i) => {
    tx(c, l, M + i * cw, fy, cw - 2 * u, SM(c), t.acc, t.lf, { name: 'Footer label', lines: 1 });
    tx(c, v, M + i * cw, fy + 2.2 * u, cw - 2 * u, SM(c), t.ink, t.bf, { name: 'Footer value', lines: 2 });
  });
}

/* ---------------- invoices ---------------- */
interface Row { d: string; q: number; r: number; note?: string }
const rows = (k: Copy): Row[] => (k.items ?? []).map((s) => { const p = sp(s); return { d: p[0] ?? '', q: Number(p[1] ?? 1) || 1, r: Number(p[2] ?? 0) || 0, note: p[3] }; });
const money = (n: number, cur: string) => `${cur}${n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
function sums(k: Copy) {
  const rs = rows(k), sub = rs.reduce((s, r) => s + r.q * r.r, 0), disc = Number(lab(k, 'disc', '0')), tax = Number(lab(k, 'tax', '0'));
  const after = sub - (sub * disc) / 100, taxV = (after * tax) / 100;
  return { rs, sub, disc, discV: (sub * disc) / 100, tax, taxV, total: after + taxV, cur: lab(k, 'cur', '$') };
}
/** Items table; returns bottom y. */
function itemTable(c: Ctx, k: Copy, t: NT, x: number, y: number, w: number, o: { head: string; headInk: string; ink: string; mut: string; zebra?: string; line: string; radius?: number; rowH?: number }) {
  const u = c.u, S = sums(k), fr = [0.45, 0.11, 0.2, 0.24], rh = o.rowH ?? 4.6 * u;
  const xs = fr.reduce<number[]>((a, f, i) => [...a, (a[i] ?? 0) + f * w], [0]);
  const cell = (s2: string, i: number, yy: number, col: string, bold: boolean, name: string, h = rh) => {
    const right = i > 0;
    vmid(tx(c, s2, x + xs[i]! + 1.4 * u, yy, fr[i]! * w - 2.8 * u, B(c), col, bold ? { ...t.bf, weight: 700 } : t.bf, { name, lines: 1, align: right ? 'right' : 'left' }), yy + h / 2);
  };
  c.rect(x, y, w, rh, o.head, 'Table header', o.radius ? { radius: o.radius } : {});
  ['Description', 'Qty', 'Rate', 'Amount'].forEach((h, i) => cell(lab(k, `col${i}`, h), i, y, o.headInk, true, `Column ${i + 1}`));
  let yy = y + rh;
  S.rs.forEach((r, ri) => {
    const h = r.note ? rh * 1.45 : rh;
    if (o.zebra && ri % 2 === 1) c.rect(x, yy, w, h, o.zebra, 'Row band');
    if (r.note) {
      tx(c, r.d, x + 1.4 * u, yy + 0.9 * u, fr[0]! * w - 2.8 * u, B(c), o.ink, { ...t.bf, weight: 600 }, { name: `Item ${ri + 1}`, lines: 1 });
      tx(c, r.note, x + 1.4 * u, yy + 0.9 * u + B(c) * 1.4, fr[0]! * w - 2.8 * u, SM(c), o.mut, t.bf, { name: `Item ${ri + 1} note`, lines: 1 });
    } else cell(r.d, 0, yy, o.ink, false, `Item ${ri + 1}`, h);
    cell(String(r.q), 1, yy, o.mut, false, `Item ${ri + 1} qty`, h);
    cell(money(r.r, S.cur), 2, yy, o.mut, false, `Item ${ri + 1} rate`, h);
    cell(money(r.q * r.r, S.cur), 3, yy, o.ink, false, `Item ${ri + 1} amount`, h);
    yy += h;
    c.rect(x, yy - Math.max(1, 0.05 * u), w, Math.max(2, 0.08 * u), o.line, 'Row line');
  });
  return yy;
}
/** Totals block, right-aligned at x1; returns objects bottom. */
function totals(c: Ctx, k: Copy, t: NT, x1: number, y: number, w: number, o: { ink: string; mut: string; totBg: string; totInk: string; radius?: number }) {
  const u = c.u, S = sums(k), lh = 3.4 * u;
  const lines: [string, string][] = [['Subtotal', money(S.sub, S.cur)]];
  if (S.disc) lines.push([`Discount ${S.disc}%`, `−${money(S.discV, S.cur)}`]);
  if (S.tax) lines.push([`${lab(k, 'taxName', 'Tax')} ${S.tax}%`, money(S.taxV, S.cur)]);
  let yy = y;
  for (const [l, v] of lines) {
    tx(c, l, x1 - w, yy, w * 0.55, B(c), o.mut, t.bf, { name: 'Totals label', lines: 1 });
    tx(c, v, x1 - w * 0.45, yy, w * 0.45, B(c), o.ink, t.bf, { name: 'Totals value', lines: 1, align: 'right' });
    yy += lh;
  }
  const th = 6 * u;
  c.rect(x1 - w, yy + 0.6 * u, w, th, o.totBg, 'Total box', o.radius ? { radius: o.radius } : {});
  vmid(tx(c, lab(k, 'totLabel', 'Total due'), x1 - w + 2 * u, 0, w * 0.5, B(c) * 1.1, o.totInk, { ...t.bf, weight: 700 }, { name: 'Total label', lines: 1 }), yy + 0.6 * u + th / 2);
  vmid(tx(c, money(S.total, S.cur), x1 - w * 0.55, 0, w * 0.55 - 2 * u, B(c) * 1.5, o.totInk, t.hf, { name: 'Total', lines: 1, align: 'right' }), yy + 0.6 * u + th / 2);
  return yy + 0.6 * u + th;
}
const metaList = (k: Copy): [string, string][] => [
  [`${k.head ?? 'Invoice'} no.`, lab(k, 'num', 'INV-0042')], ['Issued', lab(k, 'date', '1 March 2027')], [lab(k, 'dueLabel', 'Due'), lab(k, 'due', '31 March 2027')],
];
function block(c: Ctx, k: Copy, t: NT, title: string, linesS: string, x: number, y: number, w: number, o: { ink: string; mut: string; acc: string }) {
  const a = tx(c, title, x, y, w, SM(c), o.acc, t.lf, { name: `${title} label`, lines: 1 });
  const lines = sp(linesS);
  const n = tx(c, lines[0], x, bot(a) + 0.8 * c.u, w, B(c) * 1.05, o.ink, { ...t.bf, weight: 700 }, { name: `${title} name`, lines: 1 });
  const r = tx(c, lines.slice(1).join('\n'), x, bot(n) + 0.4 * c.u, w, B(c), o.mut, t.bf, { name: `${title} details`, lines: 4, lineH: 1.4 });
  return bot(r);
}
const fromLines = (k: Copy) => [k.brand ?? '', ...sp(lab(k, 'addr')), k.email ?? '', k.phone ?? ''].filter(Boolean).join('|');
function footNote(c: Ctx, k: Copy, t: NT, x: number, y: number, w: number, ink: string, mut: string, acc: string): number {
  let yy = y;
  if (lab(k, 'pay')) { const a = tx(c, 'Payment', x, yy, w, SM(c), acc, t.lf, { name: 'Payment label', lines: 1 }); const p = tx(c, sp(lab(k, 'pay')).join('\n'), x, bot(a) + 0.6 * c.u, w, B(c), ink, t.bf, { name: 'Payment details', lines: 4, lineH: 1.4 }); yy = bot(p) + 2.4 * c.u; }
  if (k.note) { const n = tx(c, k.note, x, yy, w, B(c), mut, t.bf, { name: 'Note', lines: 3, italic: true }); yy = bot(n); }
  return yy;
}

/** 1. Header band: brand band with a big document title, three meta boxes, from / bill-to, table and boxed total. */
export function n5InvBand(c: Ctx, k: Copy) {
  const { W, H, u } = c; const t = nt(c, k); c.bg(t.bg);
  const M = 9 * u, hh = 22 * u;
  c.rect(0, 0, W, hh, t.fill, 'Header band');
  const s = 8 * u;
  symbol(c, k, t, M, hh / 2 - s / 2, s, mone(t.onFill, t.fill));
  vmid(tx(c, k.brand, M + s + 2.4 * u, 0, W * 0.4, 3.2 * u, t.onFill, t.hf, { name: 'Brand', lines: 2, lineH: 1.05 }), hh / 2);
  vmid(tx(c, (k.head ?? 'Invoice').toUpperCase(), W * 0.45, 0, W * 0.55 - M, 7.5 * u, t.onFill, t.hf, { name: 'Document title', lines: 1, align: 'right', ls: 0.04 }), hh / 2);
  const ml = metaList(k), bw = (W - 2 * M - 4 * u) / 3, my = hh + 6 * u;
  ml.forEach(([l, v], i) => {
    const x = M + i * (bw + 2 * u);
    c.rect(x, my, bw, 9 * u, t.surf, 'Meta box', { radius: 1 * u, stroke: { c: t.line, w: Math.max(2, 0.08 * u) } });
    tx(c, l, x + 2 * u, my + 1.6 * u, bw - 4 * u, SM(c), ok(t.fill, t.surf), t.lf, { name: 'Meta label', lines: 1 });
    tx(c, v, x + 2 * u, my + 4.4 * u, bw - 4 * u, B(c) * 1.1, ok(t.ink, t.surf), { ...t.bf, weight: 700 }, { name: 'Meta value', lines: 1 });
  });
  const iy = my + 15 * u;
  const b1 = block(c, k, t, 'From', fromLines(k), M, iy, W * 0.4, { ink: t.ink, mut: t.mut, acc: t.acc });
  const b2 = block(c, k, t, 'Bill to', lab(k, 'billto'), W * 0.52, iy, W * 0.4, { ink: t.ink, mut: t.mut, acc: t.acc });
  const ty = Math.max(b1, b2) + 7 * u;
  const tb = itemTable(c, k, t, M, ty, W - 2 * M, { head: t.ink, headInk: t.bg, ink: t.ink, mut: t.mut, line: t.line });
  const tot = totals(c, k, t, W - M, tb + 3 * u, W * 0.38, { ink: t.ink, mut: t.mut, totBg: t.fill, totInk: t.onFill });
  footNote(c, k, t, M, tb + 4 * u, W * 0.5 - 2 * M, t.ink, t.mut, t.acc);
  void tot;
  c.rect(0, H - 2 * u, W, 2 * u, t.fill2, 'Footer stripe');
  wd(c, lab(k, 'thanks', 'Thank you for your business.'), W / 2, H - 8 * u, W - 2 * M, B(c), t.mut, t.bf, { name: 'Thank you' });
}

/** 2. Side column: coloured column with brand, addresses and payment details; title, meta, table and totals on the right. */
export function n5InvSide(c: Ctx, k: Copy) {
  const { W, H, u } = c; const t = nt(c, k); c.bg(t.bg);
  const cw = W * 0.33, M = 6 * u;
  c.rect(0, 0, cw, H, t.fill, 'Side column');
  const fg = t.onFill;
  const s = 9 * u;
  symbol(c, k, t, M, 9 * u, s, mone(fg, t.fill));
  const br = tx(c, k.brand, M, 9 * u + s + 3 * u, cw - 2 * M, 3.2 * u, fg, t.hf, { name: 'Brand', lines: 2, lineH: 1.05 });
  let y = bot(br) + 9 * u;
  y = block(c, k, t, 'From', fromLines(k), M, y, cw - 2 * M, { ink: fg, mut: fg, acc: fg }) + 6 * u;
  y = block(c, k, t, 'Bill to', lab(k, 'billto'), M, y, cw - 2 * M, { ink: fg, mut: fg, acc: fg }) + 6 * u;
  footNote(c, k, t, M, y, cw - 2 * M, fg, fg, fg);
  const x = cw + 8 * u, w = W - x - 8 * u;
  const ti = tx(c, k.head ?? 'Invoice', x, 9 * u, w, 7.5 * u, t.ink, t.hf, { name: 'Document title', lines: 1 });
  let my = bot(ti) + 4 * u;
  for (const [l, v] of metaList(k)) {
    tx(c, l, x, my, w * 0.4, B(c), t.mut, t.bf, { name: 'Meta label', lines: 1 });
    tx(c, v, x + w * 0.4, my, w * 0.6, B(c), t.ink, { ...t.bf, weight: 700 }, { name: 'Meta value', lines: 1, align: 'right' });
    my += 3.2 * u;
  }
  const tb = itemTable(c, k, t, x, my + 6 * u, w, { head: mix(t.fill, t.bg, 0.85), headInk: ok(t.ink, mix(t.fill, t.bg, 0.85)), ink: t.ink, mut: t.mut, line: t.line, zebra: withAlpha(t.fill, 0.04) });
  totals(c, k, t, x + w, tb + 4 * u, w * 0.62, { ink: t.ink, mut: t.mut, totBg: t.ink, totInk: t.bg });
  const ty = wd(c, lab(k, 'thanks', 'Thank you for your business.'), x, 0, w, B(c), t.mut, t.bf, { name: 'Thank you', anchor: 'left', italic: true }); ty.y = r2(H - 10 * u);
}

/** 3. Minimal: huge document number, hairline table, oversized total; brand line at the foot. */
export function n5InvMinimal(c: Ctx, k: Copy) {
  const { W, H, u } = c; const t = nt(c, k); c.bg(t.bg);
  const M = 11 * u;
  tx(c, (k.head ?? 'Invoice').toUpperCase(), M, 10 * u, W * 0.5, SM(c), t.acc, t.lf, { name: 'Document title', lines: 1, ls: 0.3 });
  const num = tx(c, lab(k, 'num', '0042'), M, 13 * u, W - 2 * M, 13 * u, t.ink, t.hf, { name: 'Document number', lines: 1, lineH: 1 });
  let y = bot(num) + 6 * u;
  const colW = (W - 2 * M) / 3;
  const ml = metaList(k).slice(1);
  ml.forEach(([l, v], i) => {
    tx(c, l, M + i * colW, y, colW - 2 * u, SM(c), t.mut, t.lf, { name: 'Meta label', lines: 1 });
    tx(c, v, M + i * colW, y + 2.4 * u, colW - 2 * u, B(c), t.ink, t.bf, { name: 'Meta value', lines: 1 });
  });
  block(c, k, t, 'Bill to', lab(k, 'billto'), M + 2 * colW, y, colW, { ink: t.ink, mut: t.mut, acc: t.mut });
  y += 20 * u;
  const tb = itemTable(c, k, t, M, y, W - 2 * M, { head: t.bg, headInk: t.mut, ink: t.ink, mut: t.mut, line: t.line, rowH: 5.2 * u });
  const S = sums(k);
  let yy = tb + 4 * u;
  const sm: [string, string][] = [['Subtotal', money(S.sub, S.cur)], ...(S.disc ? [[`Discount ${S.disc}%`, `−${money(S.discV, S.cur)}`] as [string, string]] : []), ...(S.tax ? [[`Tax ${S.tax}%`, money(S.taxV, S.cur)] as [string, string]] : [])];
  for (const [l, v] of sm) { tx(c, l, W * 0.5, yy, W * 0.2, B(c), t.mut, t.bf, { name: 'Totals label', lines: 1 }); tx(c, v, W * 0.7, yy, W * 0.3 - M, B(c), t.ink, t.bf, { name: 'Totals value', lines: 1, align: 'right' }); yy += 3.2 * u; }
  tx(c, lab(k, 'totLabel', 'Total due'), W * 0.5, yy + 3 * u, W * 0.2, B(c), t.acc, t.lf, { name: 'Total label', lines: 1 });
  tx(c, money(S.total, S.cur), W * 0.5, yy + 6 * u, W * 0.5 - M, 7 * u, t.ink, t.hf, { name: 'Total', lines: 1, align: 'right' });
  footNote(c, k, t, M, tb + 4 * u, W * 0.36, t.ink, t.mut, t.mut);
  const fy = H - 10 * u;
  c.rect(M, fy - 2 * u, W - 2 * M, Math.max(2, 0.08 * u), t.line, 'Footer rule');
  const s = 4.4 * u; symbol(c, k, t, M, fy, s, mcol(t));
  vmid(tx(c, k.brand, M + s + 1.6 * u, 0, W * 0.35, B(c) * 1.1, t.ink, t.hf, { name: 'Brand', lines: 1 }), fy + s / 2);
  vmid(tx(c, [k.email, k.web].filter(Boolean).join('   '), W * 0.42, 0, W * 0.58 - M, SM(c), t.mut, t.bf, { name: 'Contact line', lines: 1, align: 'right' }), fy + s / 2);
}

/** 4. Card panels: rounded panels on a tinted page — header, two info cards, table panel and totals panel. */
export function n5InvCards(c: Ctx, k: Copy) {
  const { W, H, u } = c; const t = nt(c, k); c.bg(t.bg2);
  const M = 7 * u, R = 2.4 * u, surf = t.surf, ink = ok(t.ink, surf), mut = ok(t.mut, surf), acc = ok(t.fill, surf);
  const panel = (x: number, y: number, w: number, h: number, nm: string, fill = surf) => c.rect(x, y, w, h, fill, nm, { radius: R, shadow: { c: withAlpha('#000000', 0.06), x: 0, y: 0.3 * u, blur: 1.2 * u } });
  panel(M, M, W - 2 * M, 20 * u, 'Header panel', t.fill);
  const s = 8 * u;
  symbol(c, k, t, M + 5 * u, M + 10 * u - s / 2, s, mone(t.onFill, t.fill));
  vmid(tx(c, k.brand, M + 5 * u + s + 2.4 * u, 0, W * 0.4, 3.2 * u, t.onFill, t.hf, { name: 'Brand', lines: 2, lineH: 1.05 }), M + 10 * u);
  const ti = tx(c, k.head ?? 'Invoice', W * 0.5, 0, W * 0.5 - M - 5 * u, 6 * u, t.onFill, t.hf, { name: 'Document title', lines: 1, align: 'right' });
  vmid(ti, M + 7.6 * u);
  vmid(tx(c, lab(k, 'num', 'INV-0042'), W * 0.5, 0, W * 0.5 - M - 5 * u, B(c), t.onFill, t.bf, { name: 'Document number', lines: 1, align: 'right' }), M + 14 * u);
  const py = M + 24 * u, pw = (W - 2 * M - 3 * u) / 2, ph = 24 * u;
  panel(M, py, pw, ph, 'Bill to panel');
  block(c, k, t, 'Bill to', lab(k, 'billto'), M + 4 * u, py + 3.6 * u, pw - 8 * u, { ink, mut, acc });
  panel(M + pw + 3 * u, py, pw, ph, 'Details panel');
  let my = py + 3.6 * u;
  for (const [l, v] of metaList(k).slice(1)) {
    tx(c, l, M + pw + 7 * u, my, pw * 0.4, SM(c), acc, t.lf, { name: 'Meta label', lines: 1 });
    tx(c, v, M + pw + 7 * u, my + 2.4 * u, pw - 8 * u, B(c) * 1.05, ink, { ...t.bf, weight: 700 }, { name: 'Meta value', lines: 1 });
    my += 7.6 * u;
  }
  const ty = py + ph + 3 * u;
  const nRows = rows(k).reduce((s2, r) => s2 + (r.note ? 1.45 : 1), 0);
  const tph = (nRows + 1) * 4.6 * u + 8 * u;
  panel(M, ty, W - 2 * M, tph, 'Items panel');
  itemTable(c, k, t, M + 4 * u, ty + 4 * u, W - 2 * M - 8 * u, { head: mix(t.fill, surf, 0.86), headInk: ok(t.ink, mix(t.fill, surf, 0.86)), ink, mut, line: mix(ink, surf, 0.85), radius: 1 * u });
  const by = ty + tph + 3 * u, bh = 36 * u;
  panel(M, by, pw, bh, 'Notes panel');
  footNote(c, k, t, M + 4 * u, by + 4 * u, pw - 8 * u, ink, mut, acc);
  panel(M + pw + 3 * u, by, pw, bh, 'Totals panel');
  totals(c, k, t, W - M - 4 * u, by + 4 * u, pw - 8 * u, { ink, mut, totBg: t.fill, totInk: t.onFill, radius: 1.2 * u });
  wd(c, [k.phone, k.email, k.web].filter(Boolean).join('   ·   '), W / 2, H - M - 3 * u, W - 2 * M, SM(c), ok(t.mut, t.bg2), t.bf, { name: 'Contact line' });
}

/** 5. Receipt strip: narrow zig-zag edged paper strip on a tinted page with dotted leaders. */
export function n5InvReceipt(c: Ctx, k: Copy) {
  const { W, H, u } = c; const t = nt(c, k); c.bg(t.soft);
  const pw = W * 0.6, px = (W - pw) / 2, py = 8 * u, ph = H - 16 * u, z = 1.6 * u;
  const pts: [number, number][] = [];
  const n = Math.round(pw / (2 * z));
  for (let i = 0; i <= n; i++) pts.push([(pw * i) / n, i % 2 ? z : 0]);
  for (let i = n; i >= 0; i--) pts.push([(pw * i) / n, ph - (i % 2 ? z : 0)]);
  const paper = '#ffffff', ink = ok(t.ink, paper), mut = ok(t.mut, paper), acc = ok(t.fill, paper);
  c.path(px, py, pw, ph, pp(pts), paper, 'Receipt paper', { shadow: { c: withAlpha('#000000', 0.12), x: 0, y: 0.5 * u, blur: 2 * u } });
  const mono = faceOf(lab(k, 'mono', 'ibm-plex-mono'), 400, { lineH: 1.35 });
  const x = px + 6 * u, w = pw - 12 * u, cx = W / 2;
  const s = 8 * u;
  symbol(c, k, t, cx - s / 2, py + 7 * u, s, mcol(t, paper));
  const br = wd(c, k.brand, cx, py + 7 * u + s + 2 * u, w, 3.2 * u, ink, t.hf, { name: 'Brand' });
  let y = bot(br) + 1 * u;
  for (const ln of [k.place, k.phone].filter(Boolean)) { const l = wd(c, ln, cx, y, w, SM(c), mut, mono, { name: 'Shop details' }); y = bot(l) + 0.4 * u; }
  y += 3 * u;
  const dash = (yy: number) => c.shape('line', x, yy, w, Math.max(2, 0.1 * u), mut, 'Dashed rule', { stroke: { c: mut, w: Math.max(2, 0.1 * u), dash: [0.8 * u, 0.6 * u] } });
  dash(y); y += 2.4 * u;
  const ti = wd(c, (k.head ?? 'Receipt').toUpperCase(), cx, y, w, 3 * u, acc, t.hf, { name: 'Document title', ls: 0.2 }); y = bot(ti) + 1.6 * u;
  for (const [l, v] of metaList(k).slice(0, 2)) {
    tx(c, l, x, y, w * 0.5, B(c), mut, mono, { name: 'Meta label', lines: 1 });
    tx(c, v, x + w * 0.4, y, w * 0.6, B(c), ink, mono, { name: 'Meta value', lines: 1, align: 'right' });
    y += 3 * u;
  }
  y += 1 * u; dash(y); y += 2.4 * u;
  const S = sums(k);
  for (const [i, r] of S.rs.entries()) {
    const d = tx(c, r.q > 1 ? `${r.q} × ${r.d}` : r.d, x, y, w * 0.68, B(c), ink, mono, { name: `Item ${i + 1}`, lines: 2 });
    tx(c, money(r.q * r.r, S.cur), x + w * 0.68, y, w * 0.32, B(c), ink, mono, { name: `Item ${i + 1} amount`, lines: 1, align: 'right' });
    y = bot(d) + 1.4 * u;
  }
  dash(y); y += 2.4 * u;
  const tl: [string, string][] = [['Subtotal', money(S.sub, S.cur)], ...(S.disc ? [[`Discount ${S.disc}%`, `−${money(S.discV, S.cur)}`] as [string, string]] : []), ...(S.tax ? [[`${lab(k, 'taxName', 'Tax')} ${S.tax}%`, money(S.taxV, S.cur)] as [string, string]] : [])];
  for (const [l, v] of tl) { tx(c, l, x, y, w * 0.5, B(c), mut, mono, { name: 'Totals label', lines: 1 }); tx(c, v, x + w * 0.5, y, w * 0.5, B(c), ink, mono, { name: 'Totals value', lines: 1, align: 'right' }); y += 3 * u; }
  y += 1 * u;
  tx(c, 'TOTAL', x, y, w * 0.5, 3 * u, ink, { ...mono, weight: 700 }, { name: 'Total label', lines: 1 });
  tx(c, money(S.total, S.cur), x + w * 0.4, y, w * 0.6, 3 * u, ink, { ...mono, weight: 700 }, { name: 'Total', lines: 1, align: 'right' });
  y += 6 * u;
  if (lab(k, 'pay')) { const p = tx(c, sp(lab(k, 'pay')).join('\n'), x, y, w, B(c), mut, mono, { name: 'Payment details', lines: 3, align: 'center' }); y = bot(p) + 3 * u; }
  // barcode-like bars
  let bx = x + w * 0.15, bars = '';
  while (bx < x + w * 0.85) { const bw = (0.2 + c.r() * 0.6) * u; bars += pp([[bx - x, 0], [bx - x + bw, 0], [bx - x + bw, 7 * u], [bx - x, 7 * u]]); bx += bw + (0.2 + c.r() * 0.5) * u; }
  c.path(x, y, w, 7 * u, bars, ink, 'Decorative barcode');
  y += 9 * u;
  wd(c, lab(k, 'thanks', 'Thank you, come again!'), cx, Math.min(y, py + ph - 9 * u), w, B(c), ink, mono, { name: 'Thank you' });
}

/** 6. Paid stamp: classic ruled header, zebra table and a rotated rubber stamp (PAID / DUE / DRAFT). */
export function n5InvStamp(c: Ctx, k: Copy) {
  const { W, H, u } = c; const t = nt(c, k); c.bg(t.bg);
  const M = 10 * u;
  const s = 9 * u;
  symbol(c, k, t, M, 10 * u, s, mcol(t));
  stack(c, 10 * u - 1 * u, 10 * u + s + 1 * u, () => [
    tx(c, k.brand, M + s + 2.6 * u, 0, W * 0.45, 3.4 * u, t.ink, t.hf, { name: 'Brand', lines: 1 }),
    tx(c, sp(lab(k, 'addr')).join(' · '), M + s + 2.6 * u, 0, W * 0.45, SM(c), t.mut, t.bf, { name: 'Address', lines: 2 }),
  ], [0.4 * u], 'middle');
  tx(c, k.head ?? 'Invoice', W * 0.5, 9 * u, W * 0.5 - M, 6.5 * u, t.acc, t.hf, { name: 'Document title', lines: 1, align: 'right' });
  vmid(tx(c, lab(k, 'num', 'INV-0042'), W * 0.5, 0, W * 0.5 - M, B(c), t.mut, t.bf, { name: 'Document number', lines: 1, align: 'right' }), 19.5 * u);
  const ry = 10 * u + s + 5 * u;
  c.rect(M, ry, W - 2 * M, Math.max(3, 0.3 * u), t.ink, 'Header rule');
  const iy = ry + 6 * u;
  const b1 = block(c, k, t, 'Bill to', lab(k, 'billto'), M, iy, W * 0.42, { ink: t.ink, mut: t.mut, acc: t.acc });
  let my = iy;
  for (const [l, v] of metaList(k).slice(1)) {
    tx(c, l, W * 0.56, my, W * 0.16, B(c), t.mut, t.bf, { name: 'Meta label', lines: 1 });
    tx(c, v, W * 0.72, my, W * 0.28 - M, B(c), t.ink, { ...t.bf, weight: 700 }, { name: 'Meta value', lines: 1, align: 'right' });
    my += 3.4 * u;
  }
  const tb = itemTable(c, k, t, M, Math.max(b1, my) + 7 * u, W - 2 * M, { head: t.fill, headInk: t.onFill, ink: t.ink, mut: t.mut, line: withAlpha(t.ink, 0.08), zebra: withAlpha(t.fill, 0.07) });
  const tot = totals(c, k, t, W - M, tb + 3 * u, W * 0.4, { ink: t.ink, mut: t.mut, totBg: t.ink, totInk: t.bg });
  footNote(c, k, t, M, tb + 4 * u, W * 0.42 - M, t.ink, t.mut, t.acc);
  // stamp
  const word = lab(k, 'stamp', 'PAID'), sc = word === 'DUE' || word === 'OVERDUE' ? ok('#c62828', t.bg, 3) : word === 'DRAFT' ? t.mut : ok('#2e7d32', t.bg, 3);
  const sw = 34 * u, sh = 13 * u, sx = W * 0.56, sy = tot + 8 * u;
  if (sy + sh < H - 14 * u) {
    c.rect(sx, sy, sw, sh, { t: 'none' }, 'Stamp border', { rot: -10, radius: 1.6 * u, stroke: { c: withAlpha(sc, 0.85), w: Math.max(4, 0.55 * u) } });
    c.rect(sx + 1.2 * u, sy + 1.2 * u, sw - 2.4 * u, sh - 2.4 * u, { t: 'none' }, 'Stamp inner border', { rot: -10, radius: 1 * u, stroke: { c: withAlpha(sc, 0.85), w: Math.max(2, 0.2 * u) } });
    const st = tx(c, word, sx, 0, sw, 7 * u, sc, t.hf, { name: 'Stamp', lines: 1, align: 'center', ls: 0.12 });
    vmid(st, sy + sh / 2); st.rot = -10; c.overlapOk.add(st.id);
  }
  const fy = H - 9 * u;
  c.rect(M, fy - 2.4 * u, W - 2 * M, Math.max(2, 0.08 * u), t.line, 'Footer rule');
  wd(c, [k.phone, k.email, k.web].filter(Boolean).join('   ·   '), W / 2, fy - 0.6 * u, W - 2 * M, SM(c), t.mut, t.bf, { name: 'Contact line' });
}

void (null as unknown as Obj);
