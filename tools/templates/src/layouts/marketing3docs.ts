/** WP13-B: coupons & gift vouchers (DL envelope / postcard), letterheads and invoices (A4). u = 1 % of the short side. */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import { lin, rad, shadow } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { mix, withAlpha } from '../color.ts';
import { perforation, pill } from './common.ts';
import * as B from './print2-art.ts';
import { couponD } from './social2kit.ts';
import * as K from './marketing3kit.ts';

/* ---------------- coupons ---------------- */

function codeBox(c: Ctx, code: string, x: number, y: number, w: number, size: number, ink: string, name = 'Code') {
  const { u } = c;
  const t = c.text(code, { x: x + 2 * u, y: 0, w: w - 4 * u, size, role: 'head', weight: 700, name, color: ink, align: 'center', maxLines: 1, ls: 0.08 });
  const h = t.h + 2.4 * u;
  const r = c.rect(x, y, w, h, { t: 'none' }, `${name} box`, { radius: 1 * u, stroke: { c: ink, w: 0.3 * u, dash: [1.2 * u, 0.8 * u] } });
  t.y = y + 1.2 * u;
  c.front(t);
  return [r, t] as Obj[];
}

/** Ticket coupon: notched card, value panel, perforation, stub with rotated label, code and barcode. */
export function m3CouponStub(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(lin(135, pal.bg, pal.bg2));
  c.path(0, 0, W, H, B.hatch(W, H, 3 * u, 0.15 * u), withAlpha(pal.ink, 0.05), 'Texture');
  const ins = 6 * u, cw = W - 2 * ins, ch = H - 2 * ins, cut = cw * 0.73;
  c.path(ins, ins, cw, ch, couponD(cw, ch, 4 * u, 2.5 * u, cut), pal.surface, 'Coupon card', { shadow: shadow(withAlpha('#000000', 0.18), 0, 0.8 * u, 3 * u) });
  c.path(ins, ins, cut - 4 * u, ch, `M${2.5 * u} 0L${cut - 4 * u} 0L${cut - 4 * u} ${ch}L${2.5 * u} ${ch}Q0 ${ch} 0 ${ch - 2.5 * u}L0 ${2.5 * u}Q0 0 ${2.5 * u} 0Z`, pal.accent, 'Value panel');
  c.path(ins, ins, cut * 0.55, ch, B.hatch(cut * 0.55, ch, 4 * u, 0.4 * u), withAlpha(pal.onAccent, 0.07), 'Panel texture');
  perforation(c, ins + cut, ins + 5 * u, ch - 10 * u, withAlpha(pal.ink, 0.45), 0.3 * u);
  const px = ins + 6 * u, pw = cut - 16 * u;
  const [num, unit] = splitVal(k.off ?? '');
  c.fitStack((s) => [
    k.brand ? c.text(k.brand, { x: px, y: 0, w: pw, size: 3.2 * u, role: 'label', name: 'Brand', color: pal.onAccent, maxLines: 1 }) : null,
    [
      c.hug(c.text(num, { x: px, y: 0, w: pw * 0.6, size: 30 * u * s, role: 'num', name: 'Value', color: pal.onAccent, maxLines: 1, lineH: 0.92 })),
    ],
    unit ? c.text(unit, { x: px, y: 0, w: pw, size: 6 * u * s, role: 'head', name: 'Value unit', color: pal.onAccent, maxLines: 1 }) : null,
    c.text(k.head, { x: px, y: 0, w: pw, size: 4.6 * u * s, role: 'head', name: 'Headline', color: pal.onAccent, maxLines: 2 }),
    k.note ? c.text(k.note, { x: px, y: 0, w: pw, size: 2.5 * u, name: 'Terms', color: pal.onAccent, maxLines: 2 }) : null,
  ], { y0: ins + 5 * u, y1: ins + ch - 5 * u, gap: (s) => [2 * u, 0.5 * u, 2 * u * s, 2.5 * u], anchor: 'middle' });
  // stub
  const sx = ins + cut + 4 * u, sw = cw - cut - 8 * u;
  const lab = c.text(k.kicker ?? 'COUPON', { x: 0, y: 0, w: ch - 12 * u, size: 3 * u, role: 'label', name: 'Stub label', color: pal.muted, align: 'center', maxLines: 1 });
  lab.rot = -90; lab.x = sx - (ch - 12 * u) / 2 + 1 * u; lab.y = ins + ch / 2 - lab.h / 2; c.overlapOk.add(lab.id);
  const ix = sx + 7 * u, iw = sw - 7 * u;
  c.fitStack((s) => [
    c.text(k.labels?.code ?? 'Code', { x: ix, y: 0, w: iw, size: 2.4 * u, role: 'label', name: 'Code label', color: pal.muted, maxLines: 1 }),
    codeBox(c, k.cta ?? 'SAVE20', ix, 0, iw, 3.4 * u * s, pal.ink),
    k.date ? c.text(k.date, { x: ix, y: 0, w: iw, size: 2.6 * u, name: 'Validity', color: pal.ink, maxLines: 2 }) : null,
    c.path(ix, 0, iw, 9 * u, K.barsD(iw, 9 * u, k.cta ?? 'code'), pal.ink, 'Barcode'),
    k.web ? c.text(k.web, { x: ix, y: 0, w: iw, size: 2.4 * u, name: 'Website', color: pal.muted, maxLines: 1 }) : null,
  ], { y0: ins + 4 * u, y1: ins + ch - 4 * u, gap: () => 1.8 * u, anchor: 'middle' });
}
function splitVal(s: string): [string, string] {
  const m = /^([৳$€£]?[\d০-৯.,]+%?)\s*(.*)$/.exec(s.trim());
  return m && !m[2]!.startsWith('+') ? [m[1]!, m[2]!] : [s, ''];
}

/** Gift voucher: diagonal ribbons crossing a corner with a bow, script title, amount, To / From lines, number. */
export function m3GiftVoucher(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(rad(0.7, 0.4, 1, pal.surface, pal.bg));
  const ins = 3.5 * u;
  c.rect(ins, ins, W - 2 * ins, H - 2 * ins, { t: 'none' }, 'Frame', { stroke: { c: withAlpha(pal.accent, 0.6), w: 0.25 * u } });
  const rw = 7 * u, rx = W * 0.27;
  c.rect(rx - rw / 2, 0, rw, H, pal.accent, 'Ribbon vertical');
  c.rect(0, H * 0.3 - rw / 2, rx + rw / 2, rw, pal.accent, 'Ribbon horizontal');
  c.rect(rx - rw / 2 + 1.2 * u, 0, 0.3 * u, H, withAlpha(pal.onAccent, 0.4), 'Ribbon stitch');
  const bs = 26 * u;
  c.path(rx - bs / 2, H * 0.3 - bs * 0.42, bs, bs, K.bowD(bs, bs), mix(pal.accent, '#000000', 0.15), 'Bow', { shadow: shadow(withAlpha('#000000', 0.2), 0, 0.4 * u, 1.2 * u) });
  const lx = 6 * u, lw = rx - rw / 2 - 9 * u;
  c.fitStack((s) => [
    c.text(k.labels?.value ?? 'Value', { x: lx, y: 0, w: lw, size: 2.6 * u, role: 'label', name: 'Value label', color: pal.muted, maxLines: 1 }),
    c.text(k.price ?? '', { x: lx, y: 0, w: lw, size: 9 * u * s, role: 'num', name: 'Amount', color: pal.ink, maxLines: 1 }),
  ], { y0: H * 0.48, y1: H - 9 * u, gap: () => 1 * u, anchor: 'middle' });
  const x = rx + rw / 2 + 8 * u, w = W - x - 8 * u;
  const top = c.fitStack((s) => [
    k.brand ? c.text(k.brand, { x, y: 0, w, size: 3 * u, role: 'label', name: 'Brand', color: pal.accent, maxLines: 1 }) : null,
    c.text(k.head, { x, y: 0, w, size: 13 * u * s, role: 'script', name: 'Headline', color: pal.ink, maxLines: 1 }),
    k.sub ? c.text(k.sub, { x, y: 0, w, size: 2.8 * u, name: 'Subheading', color: pal.muted, maxLines: 2 }) : null,
  ], { y0: 9 * u, y1: H * 0.48, gap: () => 1.4 * u, anchor: 'middle' });
  const L = k.labels ?? {};
  const fields = [L.to ?? 'To', L.from ?? 'From'];
  let y = top.bottom + 5 * u;
  fields.forEach((f, i) => {
    const t = c.text(f, { x, y, w: 14 * u, size: 2.8 * u, role: 'label', name: `Field ${i + 1}`, color: pal.muted, maxLines: 1 });
    c.line(x + 15 * u, t.y + t.h - 0.3 * u, w - 15 * u, withAlpha(pal.ink, 0.45), 0.12 * u, `Field line ${i + 1}`);
    y = t.y + t.h + 4 * u;
  });
  const fy = H - 10 * u;
  c.text([k.note, k.date].filter(Boolean).join('  ·  '), { x, y: fy, w: w * 0.68, size: 2.4 * u, name: 'Terms', color: pal.muted, maxLines: 2 });
  if (k.cta) c.text(k.cta, { x: x + w * 0.7, y: fy, w: w * 0.3, size: 2.6 * u, role: 'head', weight: 700, name: 'Voucher number', color: pal.ink, align: 'right', maxLines: 1 });
}

/** Photo coupon: photo panel left with wave edge, big offer and dashed code box right, validity + barcode. */
export function m3CouponPhoto(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const pw = W * 0.42;
  c.rect(0, 0, pw, H, pal.deco, 'Photo backing');
  c.photo(0, 0, pw, H, 'none', undefined, {}, k.labels?.photo);
  c.path(pw - 4 * u, 0, 8 * u, H, waveV(8 * u, H, 2 * u, 3), pal.bg, 'Wave edge');
  if (k.kicker) pill(c, k.kicker, { x: 5 * u, y: 5 * u, size: 2.8 * u, bg: pal.accent, color: pal.onAccent, name: 'Tag' });
  const x = pw + 8 * u, w = W - x - 7 * u;
  const [num, unit] = splitVal(k.off ?? '');
  c.fitStack((s) => [
    k.brand ? c.text(k.brand, { x, y: 0, w, size: 3 * u, role: 'label', name: 'Brand', color: pal.muted, maxLines: 1 }) : null,
    c.text(num + (unit ? ' ' + unit : ''), { x, y: 0, w, size: 17 * u * s, role: 'num', name: 'Offer', color: pal.accent, maxLines: 1, lineH: 0.95 }),
    c.text(k.head, { x, y: 0, w, size: 5 * u * s, role: 'head', name: 'Headline', color: pal.ink, maxLines: 2 }),
    [
      ...codeBox(c, k.cta ?? 'CODE', x, 0, w * 0.5, 3.6 * u * s, pal.ink),
      c.text(k.date ?? '', { x: x + w * 0.54, y: 0.8 * u, w: w * 0.46, size: 2.6 * u, name: 'Validity', color: pal.muted, maxLines: 2 }),
    ],
    k.note ? c.text(k.note, { x, y: 0, w, size: 2.4 * u, name: 'Terms', color: pal.muted, maxLines: 2 }) : null,
  ], { y0: 7 * u, y1: H - 7 * u, gap: (s) => [1.5 * u, 1.5 * u * s, 3.5 * u * s, 3 * u], anchor: 'middle' });
}
function waveV(w: number, h: number, amp: number, waves: number) {
  const n = 40;
  let d = `M${w} 0`;
  for (let i = 0; i <= n; i++) { const y = (i / n) * h; d += `L${(w / 2 + Math.sin((i / n) * waves * Math.PI * 2) * amp).toFixed(1)} ${y.toFixed(1)}`; }
  return d + `L${w} ${h}Z`;
}

/** Stamp-edge coupon: scalloped panel on a bold ground, sunburst behind the offer, code strip. */
export function m3CouponScallop(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.accent);
  const RR = H * 0.9;
  c.path(-RR * 0.35, H - RR * 0.65, RR, RR, B.sunRays(RR, RR, 24, 0.2), withAlpha(pal.onAccent, 0.08), 'Rays');
  const ins = 5 * u, pw = W - 2 * ins, ph = H - 2 * ins;
  c.path(ins, ins, pw, ph, K.stampRect(pw, ph, 1.6 * u), pal.surface, 'Stamp panel', { shadow: shadow(withAlpha('#000000', 0.2), 0, 0.6 * u, 2 * u) });
  c.rect(ins + 3 * u, ins + 3 * u, pw - 6 * u, ph - 6 * u, { t: 'none' }, 'Inner rule', { stroke: { c: withAlpha(pal.accent, 0.5), w: 0.2 * u, dash: [1 * u, 0.7 * u] } });
  const R = ph * 0.36, cx = ins + 8 * u + R, cy = H / 2;
  c.path(cx - R * 1.15, cy - R * 1.15, R * 2.3, R * 2.3, B.burst(R * 2.3, R * 2.3, 30, 0.88), pal.accent2, 'Burst');
  c.circle(cx, cy, R * 0.92, pal.accent, 'Offer disc');
  const [num, unit] = splitVal(k.off ?? '');
  c.fitStack((s) => [
    c.text(num, { x: cx - R * 0.8, y: 0, w: R * 1.6, size: 14 * u * s, role: 'num', name: 'Offer', color: pal.onAccent, align: 'center', maxLines: 1, lineH: 0.95 }),
    unit ? c.text(unit, { x: cx - R * 0.7, y: 0, w: R * 1.4, size: 4 * u * s, role: 'head', name: 'Offer unit', color: pal.onAccent, align: 'center', maxLines: 1 }) : null,
  ], { y0: cy - R * 0.7, y1: cy + R * 0.7, gap: () => 0.5 * u, anchor: 'middle' });
  const x = cx + R * 1.2 + 4 * u, w = ins + pw - 7 * u - x;
  c.fitStack((s) => [
    k.brand ? c.text(k.brand, { x, y: 0, w, size: 3 * u, role: 'label', name: 'Brand', color: pal.muted, maxLines: 1 }) : null,
    c.text(k.head, { x, y: 0, w, size: 7 * u * s, role: 'head', name: 'Headline', color: pal.ink, maxLines: 2 }),
    k.sub ? c.text(k.sub, { x, y: 0, w, size: 2.8 * u, name: 'Subheading', color: pal.muted, maxLines: 2 }) : null,
    [
      c.rect(x, 0, w, 7 * u, pal.ink, 'Code strip', { radius: 3.5 * u }),
      K.vc(c.text([k.labels?.code, k.cta].filter(Boolean).join(': '), { x: x + 2 * u, y: 0, w: w - 4 * u, size: 2.8 * u, role: 'label', name: 'Code', color: pal.bg, align: 'center', maxLines: 1 }), 3.5 * u),
    ],
    k.date || k.note ? c.text([k.date, k.note].filter(Boolean).join(' · '), { x, y: 0, w, size: 2.4 * u, name: 'Terms', color: pal.muted, maxLines: 2 }) : null,
  ], { y0: ins + 6 * u, y1: ins + ph - 6 * u, gap: (s) => [1.2 * u, 1.8 * u * s, 3 * u * s, 2 * u], anchor: 'middle' });
}

/* ---------------- letterheads ---------------- */

type Letter = { to: string; date: string; subject: string; body: string[]; close: string; name: string; role: string };
function letterOf(k: Copy): Letter {
  return { to: k.labels?.to ?? '', date: k.date ?? '', subject: k.head ?? '', body: (k.body ?? '').split('\n\n'), close: k.labels?.close ?? 'Sincerely,', name: k.name ?? '', role: k.role ?? '' };
}
/** The sample letter (date, recipient, subject, paragraphs, sign-off) in the box [x, y0, w, y1]. */
function letterBody(c: Ctx, k: Copy, x: number, y0: number, w: number, y1: number, accent: string) {
  const { u } = c; const pal = K.paper(c.pal);
  const L = letterOf(k);
  c.fitStack((s) => [
    L.date ? c.text(L.date, { x, y: 0, w, size: 2 * u * s, name: 'Date', color: pal.ink, maxLines: 1 }) : null,
    L.to ? c.text(L.to, { x, y: 0, w: w * 0.6, size: 2 * u * s, name: 'Recipient', color: pal.ink, maxLines: 5 }) : null,
    c.text(L.subject, { x, y: 0, w, size: 2.1 * u * s, role: 'head', weight: 700, name: 'Subject', color: pal.ink, maxLines: 2 }),
    ...L.body.map((p, i) => c.text(p, { x, y: 0, w, size: 2 * u * s, name: `Paragraph ${i + 1}`, color: pal.ink, lineH: 1.6 })),
    c.text(L.close, { x, y: 0, w, size: 2 * u * s, name: 'Closing', color: pal.ink, maxLines: 1 }),
    [
      c.line(x, 0, 22 * u, accent, 0.08 * u, 'Signature line'),
      c.text(L.name, { x, y: 1.2 * u, w: w * 0.5, size: 2.1 * u * s, role: 'head', weight: 700, name: 'Signatory', color: pal.ink, maxLines: 1 }),
    ],
    L.role ? c.text(L.role, { x, y: 0, w: w * 0.6, size: 1.8 * u * s, name: 'Signatory role', color: pal.muted, maxLines: 2 }) : null,
  ], { y0, y1, gap: (s) => [3.5 * u * s, 4 * u * s, 3 * u * s, ...L.body.map(() => 2.4 * u * s), 8 * u * s, 0.4 * u], anchor: 'top' });
}
const contacts = (k: Copy) => [
  k.phone && { icon: 'lucide:phone', text: k.phone },
  k.email && { icon: 'lucide:mail', text: k.email },
  k.web && { icon: 'lucide:globe', text: k.web },
  k.place && { icon: 'lucide:map-pin', text: k.place },
].filter(Boolean) as { icon: string; text: string }[];

/** Letterhead: logo + brand left, contact column right with icons, accent rule, coloured footer band, watermark. */
export function m3LetterBand(c: Ctx, k: Copy) {
  const { W, H, u } = c; const pal = K.paper(c.pal);
  c.bg('#ffffff');
  const M = 8 * u;
  const ms = 9 * u;
  K.mark(c, M, M, ms, { kind: 'hex', bg: pal.accent, fg: pal.onAccent, icon: k.icon, text: k.icon ? undefined : K.initials(k.brand ?? '') });
  c.fitStack((s) => [
    c.text(k.brand ?? '', { x: M + ms + 2.5 * u, y: 0, w: W * 0.45, size: 3.6 * u * s, role: 'head', name: 'Brand', color: pal.ink, maxLines: 2 }),
    k.sub ? c.text(k.sub, { x: M + ms + 2.5 * u, y: 0, w: W * 0.45, size: 1.5 * u, name: 'Tagline', color: pal.muted, maxLines: 2 }) : null,
  ], { y0: M - 1 * u, y1: M + ms + 1 * u, gap: () => 0.6 * u, anchor: 'middle' });
  let y = M;
  for (const r of contacts(k).slice(0, 3)) {
    const t = c.text(r.text, { x: W * 0.6, y, w: W * 0.4 - M - 3.5 * u, size: 1.5 * u, name: 'Contact', color: pal.ink, align: 'right', maxLines: 2 });
    c.icon(r.icon, W - M - 2.2 * u, y + (t.h - 2.2 * u) / 2, 2.2 * u, pal.accent, 'Contact icon');
    y = t.y + t.h + 1 * u;
  }
  const ry = Math.max(M + ms, y) + 3 * u;
  c.rect(M, ry, W * 0.3, 0.45 * u, pal.accent, 'Rule accent');
  c.rect(M + W * 0.3, ry + 0.15 * u, W - 2 * M - W * 0.3, 0.15 * u, withAlpha(pal.ink, 0.25), 'Rule');
  const fh = 6 * u;
  c.rect(0, H - fh, W, fh, pal.accent, 'Footer band');
  c.path(W * 0.68, H - fh - 1.4 * u, W * 0.32, 1.4 * u, `M${1.4 * u} 0L${W * 0.32} 0L${W * 0.32} ${1.4 * u}L0 ${1.4 * u}Z`, pal.accent2, 'Footer accent');
  const ft = c.text([k.place, k.note].filter(Boolean).join('   ·   '), { x: M, y: 0, w: W - 2 * M, size: 1.4 * u, name: 'Footer', color: pal.onAccent, align: 'center', maxLines: 1 });
  K.vc(ft, H - fh / 2);
  letterBody(c, k, M + 2 * u, ry + 7 * u, W - 2 * M - 4 * u, H - fh - 8 * u, pal.accent);
}

/** Letterhead with a tinted side column: logo top, contacts listed at the bottom, letter on the right. */
export function m3LetterSide(c: Ctx, k: Copy) {
  const { W, H, u } = c; const pal = K.paper(c.pal);
  c.bg('#ffffff');
  const sw = W * 0.27;
  c.rect(0, 0, sw, H, mix(pal.bg, pal.deco, 0.6), 'Side column');
  c.rect(sw - 0.5 * u, 0, 0.5 * u, H, pal.accent, 'Side rule');
  c.path(0, H * 0.55, sw - 0.5 * u, 30 * u, B.starLattice(sw, 30 * u, 6 * u, 0.12 * u), withAlpha(pal.accent, 0.18), 'Pattern');
  const ms = 12 * u, sx = 5 * u;
  K.mark(c, sx, 7 * u, ms, { kind: 'circle', bg: pal.accent, fg: pal.onAccent, icon: k.icon, text: k.icon ? undefined : K.initials(k.brand ?? '') });
  c.fitStack((s) => [
    c.text(k.brand ?? '', { x: sx, y: 0, w: sw - 9 * u, size: 3.2 * u * s, role: 'head', name: 'Brand', color: pal.ink, maxLines: 3 }),
    k.sub ? c.text(k.sub, { x: sx, y: 0, w: sw - 9 * u, size: 1.5 * u, name: 'Tagline', color: pal.muted, maxLines: 3 }) : null,
  ], { y0: 7 * u + ms + 3 * u, y1: H * 0.35, gap: () => 1 * u, anchor: 'top' });
  c.fitStack(() => contacts(k).map((r) => [
    c.icon(r.icon, sx, 0.2 * u, 2.2 * u, pal.accent, 'Contact icon'),
    c.text(r.text, { x: sx + 3.4 * u, y: 0, w: sw - 12 * u, size: 1.45 * u, name: 'Contact', color: pal.ink, maxLines: 3 }),
  ]), { y0: H * 0.72, y1: H - 7 * u, gap: () => 2 * u, anchor: 'bottom' });
  const x = sw + 8 * u;
  if (k.note) c.text(k.note, { x, y: 7 * u, w: W - x - 7 * u, size: 1.4 * u, name: 'Reference', color: pal.muted, align: 'right', maxLines: 1 });
  letterBody(c, k, x, 14 * u, W - x - 7 * u, H - 9 * u, pal.accent);
}

/** Classic letterhead: centred crest, serif brand, double rules; footer contacts between rules. */
export function m3LetterClassic(c: Ctx, k: Copy) {
  const { W, H, u } = c; const pal = K.paper(c.pal);
  c.bg(pal.bg);
  const M = 9 * u, ms = 11 * u;
  c.circle(W / 2, M + ms / 2, ms / 2 + 1 * u, { t: 'none' }, 'Crest ring', { stroke: { c: pal.accent, w: 0.2 * u } });
  K.mark(c, W / 2 - ms / 2, M, ms, { kind: 'circle', bg: pal.accent, fg: pal.onAccent, icon: k.icon, text: k.icon ? undefined : K.initials(k.brand ?? '') });
  const hd = c.fitStack((s) => [
    c.text(k.brand ?? '', { x: M, y: 0, w: W - 2 * M, size: 4.2 * u * s, role: 'head', name: 'Brand', color: pal.ink, align: 'center', maxLines: 1 }),
    k.sub ? c.text(k.sub, { x: M, y: 0, w: W - 2 * M, size: 1.6 * u, role: 'label', name: 'Tagline', color: pal.muted, align: 'center', maxLines: 1 }) : null,
  ], { y0: M + ms + 3 * u, y1: M + ms + 14 * u, gap: () => 1 * u, anchor: 'top' });
  const ry = hd.bottom + 3 * u;
  c.rect(M, ry, W - 2 * M, 0.3 * u, pal.accent, 'Rule 1');
  c.rect(M, ry + 0.8 * u, W - 2 * M, 0.1 * u, pal.accent, 'Rule 2');
  const fy = H - 10 * u;
  c.rect(M, fy, W - 2 * M, 0.1 * u, pal.accent, 'Footer rule 1');
  c.rect(M, fy + 0.5 * u, W - 2 * M, 0.25 * u, pal.accent, 'Footer rule 2');
  c.text(contacts(k).map((r) => r.text).join('   |   '), { x: M, y: fy + 2 * u, w: W - 2 * M, size: 1.4 * u, name: 'Footer contacts', color: pal.muted, align: 'center', maxLines: 2 });
  if (k.note) c.text(k.note, { x: M, y: ry + 2 * u, w: W - 2 * M, size: 1.4 * u, name: 'Reference', color: pal.muted, align: 'right', maxLines: 1 });
  letterBody(c, k, M + 3 * u, ry + 7 * u, W - 2 * M - 6 * u, fy - 5 * u, pal.accent);
}

/** Geometric letterhead: overlapping quarter circles / triangles in two corners, brand top-left, contact row. */
export function m3LetterGeo(c: Ctx, k: Copy) {
  const { W, H, u } = c; const pal = K.paper(c.pal);
  c.bg('#ffffff');
  const s1 = 30 * u, s2 = 20 * u;
  c.path(W - s1, 0, s1, s1, K.quarterD(s1, 1), pal.accent, 'Corner quarter');
  c.path(W - s1 - s2 * 0.5, 0, s2, s2, K.poly([[0, 0], [s2, 0], [s2 / 2, s2 * 0.8]]), withAlpha(pal.accent2, 0.85), 'Corner triangle');
  c.path(W - s2 * 0.9, s1 - s2 * 0.2, s2 * 0.6, s2 * 0.6, K.ringsD(s2 * 0.6, s2 * 0.6, 3, 0.18 * u), withAlpha(pal.ink, 0.35), 'Corner rings');
  c.path(0, H - s1, s1, s1, K.quarterD(s1, 3), pal.accent, 'Bottom quarter');
  c.path(s1 * 0.6, H - s2 * 0.8, s2 * 0.8, s2 * 0.8, K.poly([[0, s2 * 0.8], [s2 * 0.8, s2 * 0.8], [s2 * 0.4, 0]]), withAlpha(pal.accent2, 0.85), 'Bottom triangle');
  const M = 8 * u, ms = 8 * u;
  K.mark(c, M, M, ms, { kind: 'square', bg: pal.ink, fg: '#ffffff', icon: k.icon, text: k.icon ? undefined : K.initials(k.brand ?? '') });
  const hd = c.fitStack((s) => [
    c.text(k.brand ?? '', { x: M + ms + 2.5 * u, y: 0, w: W - M - ms - s1 - 6 * u, size: 3.6 * u * s, role: 'head', name: 'Brand', color: pal.ink, maxLines: 1 }),
    k.sub ? c.text(k.sub, { x: M + ms + 2.5 * u, y: 0, w: W - M - ms - s1 - 6 * u, size: 1.5 * u, role: 'label', name: 'Tagline', color: pal.muted, maxLines: 1 }) : null,
  ], { y0: M - 1 * u, y1: M + ms + 1 * u, gap: () => 0.5 * u, anchor: 'middle' });
  const cy = Math.max(hd.bottom, M + ms) + 3 * u;
  let x = M;
  for (const r of contacts(k).slice(0, 3)) {
    c.icon(r.icon, x, cy, 2 * u, pal.accent, 'Contact icon');
    const t = c.hug(c.text(r.text, { x: x + 2.8 * u, y: cy - 0.1 * u, w: W * 0.3, size: 1.4 * u, name: 'Contact', color: pal.ink, maxLines: 1 }));
    x = t.x + t.w + 3.5 * u;
  }
  c.rect(M, cy + 4.5 * u, W - 2 * M - s1 * 0.4, 0.12 * u, withAlpha(pal.ink, 0.3), 'Rule');
  const addr = [k.place, k.note].filter(Boolean).join('  ·  ');
  if (addr) c.text(addr, { x: s1 + 3 * u, y: H - 6 * u, w: W - s1 - 3 * u - M, size: 1.4 * u, name: 'Address', color: pal.muted, align: 'right', maxLines: 1 });
  letterBody(c, k, M, cy + 10 * u, W - 2 * M, H - s1 * 0.75 - 4 * u, pal.accent);
}

/* ---------------- invoices ---------------- */

interface Inv { rows: { d: string; q: number; r: number; a: number }[]; sub: number; vat: number; disc: number; total: number; bn: boolean; cur: string }
function invOf(k: Copy): Inv {
  const bn = K.isBn(k);
  const rows = K.rowsOf(k).map(([d, q, r]) => { const qq = K.num(q), rr = K.num(r); return { d: d ?? '', q: qq, r: rr, a: qq * rr }; });
  const sub = rows.reduce((a, x) => a + x.a, 0);
  const vat = Math.round((sub * K.num(k.off)) / 100);
  const disc = K.num(k.old);
  return { rows, sub, vat, disc, total: sub + vat - disc, bn, cur: k.labels?.cur ?? '৳' };
}
const fm = (v: Inv, n: number) => v.cur + K.money(n, v.bn);
const fq = (v: Inv, n: number) => K.money(n, v.bn);
const LBL = (k: Copy, key: string, def: string) => k.labels?.[key] ?? def;

/** Item table; returns the bottom y. */
function invTable(c: Ctx, k: Copy, v: Inv, x: number, y: number, w: number, o: { head: string; headInk: string; zebra?: string; rule?: string; size: number; maxY: number }) {
  const { u } = c; const pal = K.paper(c.pal);
  const fr = [0.52, 0.12, 0.17, 0.19];
  const cols = [LBL(k, 'c1', 'Description'), LBL(k, 'c2', 'Qty'), LBL(k, 'c3', 'Rate'), LBL(k, 'c4', 'Amount')];
  const hh = o.size * 2.6;
  if (o.head !== 'none') c.rect(x, y, w, hh, o.head, 'Table head', { radius: 0.6 * u });
  else c.rect(x, y + hh - 0.1 * u, w, 0.2 * u, o.headInk, 'Table head rule');
  let cx = x;
  cols.forEach((t, i) => {
    const cw = w * fr[i]!;
    K.vc(c.text(t, { x: cx + 1.5 * u, y: 0, w: cw - 3 * u, size: o.size * 0.85, role: 'label', name: `Column ${i + 1}`, color: o.headInk, align: i ? 'right' : 'left', maxLines: 1 }), y + hh / 2);
    cx += cw;
  });
  let ry = y + hh;
  const rh = Math.min(o.size * 3.6, (o.maxY - ry) / Math.max(v.rows.length, 1));
  v.rows.forEach((r, i) => {
    if (o.zebra && i % 2 === 1) c.rect(x, ry, w, rh, o.zebra, 'Row shade');
    if (o.rule) c.rect(x, ry + rh - 0.05 * u, w, 0.1 * u, o.rule, 'Row rule');
    const vals = [r.d, fq(v, r.q), fq(v, r.r), fq(v, r.a)];
    let xx = x;
    vals.forEach((t, j) => {
      const cw = w * fr[j]!;
      K.vc(c.text(t, { x: xx + 1.5 * u, y: 0, w: cw - 3 * u, size: o.size, role: j === 3 ? 'head' : 'body', weight: j === 3 ? 700 : 400, name: j ? `Cell ${j + 1}` : 'Item', color: pal.ink, align: j ? 'right' : 'left', maxLines: 1 }), ry + rh / 2);
      xx += cw;
    });
    ry += rh;
  });
  return ry;
}
/** Totals block (right aligned). Returns objects; highlight = total row background. */
function invTotals(c: Ctx, k: Copy, v: Inv, x: number, y: number, w: number, size: number, hi: { bg: string; ink: string }) {
  const { u } = c; const pal = K.paper(c.pal);
  const lines: [string, number][] = [[LBL(k, 'sub', 'Subtotal'), v.sub]];
  if (v.vat) lines.push([LBL(k, 'vat', 'VAT'), v.vat]);
  if (v.disc) lines.push([LBL(k, 'disc', 'Discount'), -v.disc]);
  let yy = y;
  for (const [l, n] of lines) {
    c.text(l, { x, y: yy, w: w * 0.55, size, name: 'Total label', color: pal.muted, maxLines: 1 });
    c.text(fm(v, n), { x: x + w * 0.45, y: yy, w: w * 0.55 - 1.5 * u, size, role: 'head', weight: 600, name: 'Total value', color: pal.ink, align: 'right', maxLines: 1 });
    yy += size * 2;
  }
  const th = size * 3;
  c.rect(x - 1.5 * u, yy, w + 1.5 * u, th, hi.bg, 'Total bar', { radius: 0.6 * u });
  K.vc(c.text(LBL(k, 'total', 'Total'), { x, y: 0, w: w * 0.5, size: size * 1.1, role: 'label', name: 'Grand total label', color: hi.ink, maxLines: 1 }), yy + th / 2);
  K.vc(c.text(fm(v, v.total), { x: x + w * 0.4, y: 0, w: w * 0.6 - 1.5 * u, size: size * 1.3, role: 'head', name: 'Grand total', color: hi.ink, align: 'right', maxLines: 1 }), yy + th / 2);
  return yy + th;
}
function invMeta(c: Ctx, k: Copy, x: number, y: number, w: number, size: number, labelColor: string, ink: string, align: 'left' | 'right' = 'left') {
  const items: [string, string][] = [[LBL(k, 'noL', 'Invoice no.'), LBL(k, 'no', '')], [LBL(k, 'dateL', 'Date'), k.date ?? ''], [LBL(k, 'dueL', 'Due date'), LBL(k, 'due', '')]].filter(([, v]) => v) as [string, string][];
  let yy = y;
  for (const [l, v] of items) {
    const a = c.text(l, { x, y: yy, w: w * 0.45, size: size * 0.9, role: 'label', name: 'Meta label', color: labelColor, align, maxLines: 1 });
    c.text(v, { x: x + w * 0.45, y: yy - (size - a.h) / 4, w: w * 0.55, size, role: 'head', weight: 600, name: 'Meta value', color: ink, align: 'right', maxLines: 1 });
    yy += size * 2;
  }
  return yy;
}
function billTo(c: Ctx, k: Copy, x: number, y: number, w: number, size: number, labelColor: string, ink: string) {
  const a = c.text(LBL(k, 'toL', 'Bill to'), { x, y, w, size: size * 0.85, role: 'label', name: 'Bill to label', color: labelColor, maxLines: 1 });
  const b = c.text(LBL(k, 'to', ''), { x, y: a.y + a.h + 0.6 * c.u, w, size, name: 'Bill to', color: ink, maxLines: 5 });
  return b.y + b.h;
}
function payInfo(c: Ctx, k: Copy, x: number, y: number, w: number, size: number, labelColor: string, ink: string) {
  const a = c.text(LBL(k, 'payL', 'Payment details'), { x, y, w, size: size * 0.85, role: 'label', name: 'Payment label', color: labelColor, maxLines: 1 });
  const b = c.text(LBL(k, 'pay', ''), { x, y: a.y + a.h + 0.6 * c.u, w, size, name: 'Payment details', color: ink, maxLines: 6 });
  return b.y + b.h;
}

/** Classic invoice: brand left + big title right, meta grid, bill-to, ink table head, totals, payment + thanks. */
export function m3InvoiceClassic(c: Ctx, k: Copy) {
  const { W, H, u } = c; const pal = K.paper(c.pal);
  c.bg('#ffffff');
  const M = 8 * u, v = invOf(k), fs = 1.9 * u;
  c.rect(0, 0, W, 1.2 * u, pal.accent, 'Top rule');
  const ms = 8 * u;
  K.mark(c, M, M, ms, { kind: 'square', bg: pal.accent, fg: pal.onAccent, icon: k.icon, text: k.icon ? undefined : K.initials(k.brand ?? '') });
  c.text(k.brand ?? '', { x: M + ms + 2.4 * u, y: M + 0.5 * u, w: W * 0.4, size: 3 * u, role: 'head', name: 'Brand', color: pal.ink, maxLines: 1 });
  c.text([k.place, k.phone, k.email].filter(Boolean).join('\n'), { x: M + ms + 2.4 * u, y: M + 5 * u, w: W * 0.4, size: 1.4 * u, name: 'Seller details', color: pal.muted, maxLines: 4 });
  c.text(k.head ?? 'INVOICE', { x: W * 0.5, y: M, w: W * 0.5 - M, size: 6 * u, role: 'head', name: 'Title', color: pal.accent, align: 'right', maxLines: 1, ls: 0.04 });
  const my = invMeta(c, k, W * 0.58, M + 9 * u, W * 0.42 - M, fs, pal.muted, pal.ink);
  const by = billTo(c, k, M, Math.max(my, M + 16 * u) + 3 * u, W * 0.45, fs, pal.accent, pal.ink);
  const ty = by + 5 * u;
  const tb = invTable(c, k, v, M, ty, W - 2 * M, { head: pal.ink, headInk: '#ffffff', rule: withAlpha(pal.ink, 0.12), size: fs, maxY: H * 0.68 });
  const tt = invTotals(c, k, v, W * 0.6, tb + 3 * u, W * 0.4 - M, fs, { bg: pal.accent, ink: pal.onAccent });
  payInfo(c, k, M, tb + 3 * u, W * 0.44, fs * 0.95, pal.accent, pal.ink);
  const sy = Math.max(tt + 9 * u, H - 22 * u);
  c.line(W - M - 24 * u, sy, 24 * u, pal.ink, 0.08 * u, 'Signature line');
  c.text(LBL(k, 'sign', 'Authorised signature'), { x: W - M - 30 * u, y: sy + 1 * u, w: 30 * u, size: 1.4 * u, name: 'Signature label', color: pal.muted, align: 'right', maxLines: 1 });
  if (k.note) c.text(k.note, { x: M, y: sy - 2 * u, w: W * 0.5, size: 1.4 * u, name: 'Terms', color: pal.muted, maxLines: 4 });
  c.rect(0, H - 7 * u, W, 7 * u, mix('#ffffff', pal.accent, 0.1), 'Footer');
  K.vc(c.text([LBL(k, 'thanks', 'Thank you for your business!'), k.web].filter(Boolean).join('   ·   '), { x: M, y: 0, w: W - 2 * M, size: 1.5 * u, role: 'head', weight: 600, name: 'Thanks', color: pal.ink, align: 'center', maxLines: 1 }), H - 3.5 * u);
}

/** Banded invoice: full accent header band, zebra table, highlighted total bar, payment card. */
export function m3InvoiceBand(c: Ctx, k: Copy) {
  const { W, H, u } = c; const pal = K.paper(c.pal);
  c.bg('#ffffff');
  const M = 7 * u, v = invOf(k), fs = 1.9 * u, hh = 22 * u;
  c.rect(0, 0, W, hh, pal.accent, 'Header band');
  c.path(W * 0.55, 0, W * 0.45, hh, B.hatch(W * 0.45, hh, 2.4 * u, 0.15 * u), withAlpha(pal.onAccent, 0.09), 'Header texture');
  c.path(0, hh, W, 3 * u, K.waveFill(W, 3 * u, 1 * u, 2, 0), pal.accent, 'Header wave', { flipY: true });
  K.mark(c, M, M, 8 * u, { kind: 'circle', bg: pal.onAccent, fg: pal.accent, icon: k.icon, text: k.icon ? undefined : K.initials(k.brand ?? '') });
  c.fitStack((s) => [
    c.text(k.brand ?? '', { x: M + 10.5 * u, y: 0, w: W * 0.42, size: 3 * u * s, role: 'head', name: 'Brand', color: pal.onAccent, maxLines: 2 }),
    k.sub ? c.text(k.sub, { x: M + 10.5 * u, y: 0, w: W * 0.42, size: 1.4 * u, name: 'Tagline', color: pal.onAccent, maxLines: 2 }) : null,
  ], { y0: M - 1 * u, y1: M + 9 * u, gap: () => 0.5 * u, anchor: 'middle' });
  c.text([k.place, k.phone, k.email].filter(Boolean).join('  ·  '), { x: M, y: M + 10.5 * u, w: W * 0.55, size: 1.4 * u, name: 'Seller details', color: pal.onAccent, maxLines: 2 });
  c.text(k.head ?? 'Invoice', { x: W * 0.55, y: M - 1 * u, w: W * 0.45 - M, size: 6.5 * u, role: 'head', name: 'Title', color: pal.onAccent, align: 'right', maxLines: 1 });
  c.text(LBL(k, 'no', ''), { x: W * 0.55, y: M + 8 * u, w: W * 0.45 - M, size: 2 * u, role: 'label', name: 'Invoice number', color: pal.onAccent, align: 'right', maxLines: 1 });
  const y0 = hh + 7 * u;
  const by = billTo(c, k, M, y0, W * 0.42, fs, pal.muted, pal.ink);
  c.rect(W * 0.55, y0 - 1.5 * u, W * 0.45 - M, 11 * u, mix('#ffffff', pal.accent, 0.08), 'Meta card', { radius: 1 * u });
  const my = invMeta(c, k, W * 0.57, y0, W * 0.41 - M, fs, pal.muted, pal.ink);
  const tb = invTable(c, k, v, M, Math.max(by, my) + 5 * u, W - 2 * M, { head: pal.ink, headInk: '#ffffff', zebra: mix('#ffffff', pal.accent, 0.07), size: fs, maxY: H * 0.7 });
  const tt = invTotals(c, k, v, W * 0.58, tb + 3 * u, W * 0.42 - M, fs, { bg: pal.ink, ink: '#ffffff' });
  const pc = payInfo(c, k, M + 2 * u, tb + 4.5 * u, W * 0.42, fs * 0.95, pal.muted, pal.ink);
  c.rect(M, tb + 3 * u, 0.5 * u, pc - tb - 3 * u, pal.accent, 'Payment mark');
  const ny = Math.max(tt, pc) + 6 * u;
  if (k.note) c.text(k.note, { x: M, y: ny, w: W - 2 * M, size: 1.4 * u, name: 'Terms', color: pal.muted, maxLines: 4 });
  c.text(LBL(k, 'thanks', 'Thank you!'), { x: M, y: H - 14 * u, w: W * 0.6, size: 3.4 * u, role: 'script', name: 'Thanks', color: pal.accent, maxLines: 1 });
  c.rect(0, H - 3 * u, W, 3 * u, pal.accent, 'Bottom band');
  if (k.web) c.text(k.web, { x: W * 0.5, y: H - 9 * u, w: W * 0.5 - M, size: 1.5 * u, name: 'Website', color: pal.muted, align: 'right', maxLines: 1 });
}

/** Minimal invoice: amount due as the hero number, hairline rules, generous white space. */
export function m3InvoiceMinimal(c: Ctx, k: Copy) {
  const { W, H, u } = c; const pal = K.paper(c.pal);
  c.bg('#ffffff');
  const M = 10 * u, v = invOf(k), fs = 1.9 * u;
  c.text(k.brand ?? '', { x: M, y: M, w: W * 0.5, size: 2.8 * u, role: 'head', name: 'Brand', color: pal.ink, maxLines: 1 });
  c.text([k.place, k.email, k.phone].filter(Boolean).join('\n'), { x: M, y: M + 4.5 * u, w: W * 0.4, size: 1.4 * u, name: 'Seller details', color: pal.muted, maxLines: 4 });
  c.text(k.head ?? 'Invoice', { x: W * 0.5, y: M, w: W * 0.5 - M, size: 2.2 * u, role: 'label', name: 'Title', color: pal.muted, align: 'right', maxLines: 1 });
  c.text(LBL(k, 'no', ''), { x: W * 0.5, y: M + 3.6 * u, w: W * 0.5 - M, size: 2.2 * u, role: 'head', name: 'Invoice number', color: pal.ink, align: 'right', maxLines: 1 });
  const hy = M + 20 * u;
  c.rect(M, hy, W - 2 * M, 0.08 * u, pal.ink, 'Hairline 1');
  c.text(LBL(k, 'dueAmt', 'Amount due'), { x: M, y: hy + 3 * u, w: W * 0.4, size: 1.6 * u, role: 'label', name: 'Amount due label', color: pal.muted, maxLines: 1 });
  c.text(fm(v, v.total), { x: M, y: hy + 6 * u, w: W * 0.55, size: 7 * u, role: 'num', name: 'Amount due', color: pal.accent, maxLines: 1 });
  invMeta(c, k, W * 0.6, hy + 3.5 * u, W * 0.4 - M, fs, pal.muted, pal.ink);
  const by = billTo(c, k, M, hy + 19 * u, W * 0.5, fs, pal.muted, pal.ink);
  const tb = invTable(c, k, v, M, by + 6 * u, W - 2 * M, { head: 'none', headInk: pal.ink, rule: withAlpha(pal.ink, 0.12), size: fs, maxY: H * 0.72 });
  invTotals(c, k, v, W * 0.6, tb + 3 * u, W * 0.4 - M, fs, { bg: mix('#ffffff', pal.accent, 0.12), ink: pal.ink });
  payInfo(c, k, M, tb + 3 * u, W * 0.42, fs * 0.95, pal.muted, pal.ink);
  c.rect(M, H - 16 * u, W - 2 * M, 0.08 * u, pal.ink, 'Hairline 2');
  c.text([LBL(k, 'thanks', 'Thank you.'), k.note].filter(Boolean).join('  '), { x: M, y: H - 14 * u, w: W * 0.62, size: 1.45 * u, name: 'Terms', color: pal.muted, maxLines: 3 });
  if (k.web) c.text(k.web, { x: W * 0.66, y: H - 14 * u, w: W * 0.34 - M, size: 1.45 * u, role: 'head', weight: 600, name: 'Website', color: pal.ink, align: 'right', maxLines: 1 });
}

/** Sidebar invoice: tall accent column with logo, amount due, due date and payment info; table on the right. */
export function m3InvoiceSide(c: Ctx, k: Copy) {
  const { W, H, u } = c; const pal = K.paper(c.pal);
  c.bg('#ffffff');
  const v = invOf(k), fs = 1.8 * u, sw = W * 0.3;
  c.rect(0, 0, sw, H, pal.accent, 'Sidebar');
  c.path(0, H * 0.6, sw, H * 0.4, K.waveFill(sw, H * 0.4, 1.5 * u, 1, 0), withAlpha('#000000', 0.12), 'Sidebar wave');
  const sx = 5 * u, sww = sw - 10 * u;
  K.mark(c, sx, 7 * u, 10 * u, { kind: 'arch', bg: pal.onAccent, fg: pal.accent, icon: k.icon, text: k.icon ? undefined : K.initials(k.brand ?? '') });
  c.fitStack((s) => [
    c.text(k.brand ?? '', { x: sx, y: 0, w: sww, size: 3 * u * s, role: 'head', name: 'Brand', color: pal.onAccent, maxLines: 3 }),
    c.text([k.place, k.phone, k.email, k.web].filter(Boolean).join('\n'), { x: sx, y: 0, w: sww, size: 1.4 * u, name: 'Seller details', color: pal.onAccent, maxLines: 6 }),
    c.line(sx, 0, 10 * u, withAlpha(pal.onAccent, 0.6), 0.1 * u, 'Side rule'),
    c.text(LBL(k, 'dueAmt', 'Amount due'), { x: sx, y: 0, w: sww, size: 1.5 * u, role: 'label', name: 'Amount due label', color: pal.onAccent, maxLines: 1 }),
    c.text(fm(v, v.total), { x: sx, y: 0, w: sww, size: 5 * u * s, role: 'num', name: 'Amount due', color: pal.onAccent, maxLines: 1 }),
    c.text([LBL(k, 'dueL', 'Due date'), LBL(k, 'due', '')].join(': '), { x: sx, y: 0, w: sww, size: 1.5 * u, name: 'Due date', color: pal.onAccent, maxLines: 1 }),
    c.line(sx, 0, 10 * u, withAlpha(pal.onAccent, 0.6), 0.1 * u, 'Side rule 2'),
    c.text(LBL(k, 'payL', 'Payment details'), { x: sx, y: 0, w: sww, size: 1.4 * u, role: 'label', name: 'Payment label', color: pal.onAccent, maxLines: 1 }),
    c.text(LBL(k, 'pay', ''), { x: sx, y: 0, w: sww, size: 1.45 * u, name: 'Payment details', color: pal.onAccent, maxLines: 6 }),
  ], { y0: 20 * u, y1: H - 8 * u, gap: (s) => [1.5 * u, 4 * u * s, 4 * u * s, 0.6 * u, 0.6 * u, 4 * u * s, 4 * u * s, 0.6 * u], anchor: 'top' });
  const x = sw + 6 * u, w = W - x - 6 * u;
  c.text(k.head ?? 'INVOICE', { x, y: 7 * u, w, size: 5.5 * u, role: 'head', name: 'Title', color: pal.ink, maxLines: 1, ls: 0.06 });
  c.text([LBL(k, 'no', ''), k.date].filter(Boolean).join('   ·   '), { x, y: 14 * u, w, size: 1.7 * u, role: 'label', name: 'Invoice number', color: pal.muted, maxLines: 1 });
  const by = billTo(c, k, x, 21 * u, w * 0.6, fs, pal.muted, pal.ink);
  const tb = invTable(c, k, v, x, by + 5 * u, w, { head: mix('#ffffff', pal.accent, 0.14), headInk: pal.ink, rule: withAlpha(pal.ink, 0.1), size: fs, maxY: H * 0.74 });
  const tt = invTotals(c, k, v, x + w * 0.42, tb + 3 * u, w * 0.58, fs, { bg: pal.ink, ink: '#ffffff' });
  if (k.note) c.text(k.note, { x, y: tt + 6 * u, w, size: 1.4 * u, name: 'Terms', color: pal.muted, maxLines: 4 });
  c.text(LBL(k, 'thanks', 'Thank you for your business'), { x, y: H - 10 * u, w, size: 2 * u, role: 'head', name: 'Thanks', color: pal.ink, maxLines: 1 });
}
