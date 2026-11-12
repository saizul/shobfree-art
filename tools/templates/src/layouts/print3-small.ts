/**
 * WP13-C small print layouts: certificates, ID cards, labels & stickers, bookmarks, envelopes, T-shirt prints.
 * u = 1 % of the short side (ID card 54 mm wide: the 7.5 pt minimum is ~4.9 u, so ID text stays >= 5 u).
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import { lin, rad, shadow } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { withAlpha, mix } from '../color.ts';
import * as A from '../art.ts';
import * as B from './print2-art.ts';
import { initials, parts, qr, vcenter } from './print2-kit.ts';
import { P, leafy, petals, readable, rr, rules, scallopCircle } from './print3-kit.ts';
import { halftone, starD } from './social2kit.ts';

const ph = (k: Copy) => k.labels?.photo;

/* ================= certificates (A4 landscape) ================= */

function signatures(c: Ctx, items: string[], y: number, xs: number[], w: number, ink: string, muted: string) {
  const { u } = c;
  items.slice(0, xs.length).forEach((sg, i) => {
    const [name, role] = P(sg);
    c.line(xs[i]!, y, w, ink, 0.12 * u, 'Signature line');
    c.text(name ?? '', { x: xs[i]!, y: y + 1.5 * u, w, size: 2.5 * u, role: 'head', weight: 700, name: 'Signatory', color: ink, align: 'center', maxLines: 1 });
    if (role) c.text(role, { x: xs[i]!, y: y + 5.4 * u, w, size: 2 * u, name: 'Signatory role', color: muted, align: 'center', maxLines: 1 });
  });
}

/** Side band certificate: patterned colour band with a medal, content on the right, two signatures. */
export function c3CertSide(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.surface);
  const bw = W * 0.27;
  c.rect(0, 0, bw, H, lin(160, pal.accent, mix(pal.accent, '#000000', 0.3)), 'Side band');
  c.path(0, 0, bw, H, B.starLattice(bw, H, 10 * u, 0.18 * u), withAlpha(pal.onAccent, 0.14), 'Band pattern');
  c.rect(bw, 0, 1.2 * u, H, pal.accent2, 'Band edge');
  const R = 13 * u, cx = bw / 2, cy = H * 0.42;
  c.path(cx - R * 0.9, cy + R * 0.4, R * 0.7, R * 1.8, A.ribbon(R * 0.7, R * 1.8, 0), mix(pal.accent2, '#000000', 0.15), 'Medal tail left', { rot: 12 });
  c.path(cx + R * 0.2, cy + R * 0.4, R * 0.7, R * 1.8, A.ribbon(R * 0.7, R * 1.8, 0), mix(pal.accent2, '#000000', 0.15), 'Medal tail right', { rot: -12 });
  c.path(cx - R, cy - R, 2 * R, 2 * R, A.scallop(2 * R, 2 * R, 30), pal.accent2, 'Medal');
  c.circle(cx, cy, R * 0.72, pal.surface, 'Medal face');
  c.circle(cx, cy, R * 0.62, { t: 'none' }, 'Medal ring', { stroke: { c: pal.accent2, w: 0.25 * u } });
  c.icon(k.icon ?? 'lucide:award', cx - R * 0.38, cy - R * 0.38, R * 0.76, pal.accent, 'Medal icon');
  if (k.brand) c.text(k.brand, { x: 3 * u, y: H - 22 * u, w: bw - 6 * u, size: 2.6 * u, role: 'label', name: 'Organisation', color: pal.onAccent, align: 'center', maxLines: 3 });
  const M = bw + 10 * u, w = W - M - 10 * u;
  const st = c.fitStack(
    (s) => [
      c.text(k.head, { x: M, y: 0, w, size: 9 * u * s, role: 'head', name: 'Title', color: pal.ink, maxLines: 2 }),
      k.head2 ? c.text(k.head2, { x: M, y: 0, w, size: 3.2 * u, role: 'label', name: 'Subtitle', color: readable(pal.accent, pal.surface), maxLines: 1 }) : null,
      c.text(k.kicker ?? '', { x: M, y: 0, w, size: 2.6 * u, name: 'Presented to', color: pal.muted, maxLines: 1 }),
      c.text(k.name ?? '', { x: M, y: 0, w, size: 9 * u * s, role: 'script', name: 'Recipient', color: pal.ink, maxLines: 1 }),
      c.rect(M, 0, w * 0.7, 0.25 * u, pal.accent2, 'Name rule'),
      k.sub ? c.text(k.sub, { x: M, y: 0, w: w * 0.9, size: 2.7 * u * s, name: 'Description', color: pal.muted, maxLines: 4 }) : null,
    ],
    { y0: 10 * u, y1: H * 0.7, gap: (s) => [1.5 * u, 6 * u * s, 1.5 * u, 2 * u, 4 * u * s], anchor: 'middle' },
  );
  void st;
  signatures(c, k.items ?? [], H * 0.8, [M, M + w - 36 * u], 36 * u, pal.ink, pal.muted);
  if (k.date) c.text(k.date, { x: M, y: H - 8 * u, w, size: 2.2 * u, name: 'Date', color: pal.muted, maxLines: 1 });
}

/** Kids' certificate: rainbow arcs, star border, big emoji badge, playful title, teacher signature. */
export function c3CertKids(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const cols = ['#ef4444', '#f59e0b', '#facc15', '#22c55e', '#3b82f6', '#8b5cf6'];
  const R0 = 34 * u;
  cols.forEach((col, i) => {
    const R = 22 * u - i * 2 * u;
    c.path(-R, H - R, 2 * R, 2 * R, A.ring(2 * R, 2 * R, 2 * u), withAlpha(col, 0.85), `Rainbow ${i + 1}`);
  });
  cols.forEach((col, i) => {
    const R = R0 * 0.8 - i * 2.4 * u;
    c.path(W - R, -R, 2 * R, 2 * R, A.ring(2 * R, 2 * R, 2.4 * u), withAlpha(col, 0.85), `Rainbow top ${i + 1}`);
  });
  c.rect(4 * u, 4 * u, W - 8 * u, H - 8 * u, { t: 'none' }, 'Dashed border', { radius: 4 * u, stroke: { c: pal.accent, w: 0.5 * u, dash: [2 * u, 1.4 * u], cap: 'round' } });
  const sr = 3 * u;
  for (let i = 0; i < 9; i++) {
    const x = W * (0.22 + i * 0.07);
    c.path(x - sr, 8 * u, 2 * sr, 2 * sr, starD(2 * sr, 2 * sr), cols[i % 6]!, `Star ${i + 1}`);
  }
  const bx = W * 0.8, by = H * 0.5, R = 15 * u;
  c.path(bx - R, by - R, 2 * R, 2 * R, B.burst(2 * R, 2 * R, 28, 0.86), pal.accent2, 'Badge burst');
  c.circle(bx, by, R * 0.7, pal.surface, 'Badge face');
  c.icon(k.icon ?? 'noto:trophy', bx - R * 0.48, by - R * 0.5, R * 0.96, pal.accent, 'Badge emoji');
  const M = 16 * u, w = W * 0.56;
  c.fitStack(
    (s) => [
      k.brand ? c.text(k.brand, { x: M, y: 0, w, size: 2.8 * u, role: 'label', name: 'School', color: pal.muted, maxLines: 1 }) : null,
      c.text(k.head, { x: M, y: 0, w, size: 10 * u * s, role: 'head', name: 'Title', color: pal.accent, maxLines: 2 }),
      c.text(k.kicker ?? '', { x: M, y: 0, w, size: 2.8 * u, name: 'Presented to', color: pal.muted, maxLines: 1 }),
      c.text(k.name ?? '', { x: M, y: 0, w, size: 8 * u * s, role: 'head', name: 'Recipient', color: pal.ink, maxLines: 1 }),
      k.sub ? c.text(k.sub, { x: M, y: 0, w, size: 2.9 * u * s, name: 'Description', color: pal.ink, maxLines: 3 }) : null,
    ],
    { y0: 16 * u, y1: H * 0.74, gap: (s) => [2 * u, 4 * u * s, 1.5 * u, 3 * u * s], anchor: 'middle' },
  );
  signatures(c, k.items ?? [], H * 0.84, [30 * u, 76 * u], 38 * u, pal.ink, pal.muted);
  if (k.date) c.text(k.date, { x: W * 0.68, y: H * 0.84 + 1.5 * u, w: W * 0.24, size: 2.3 * u, name: 'Date', color: pal.muted, align: 'center', maxLines: 1 });
}

/** Minimal certificate: logo mark, huge left-aligned word, thin rules, footer row with date, signature and QR. */
export function c3CertMinimal(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  c.path(W * 0.62, 0, W * 0.38, H, halftone(W * 0.38, H, 18, 26, 0.55 * u, 'x'), withAlpha(pal.accent, 0.18), 'Halftone');
  c.rect(0, 0, W, 1.6 * u, pal.accent, 'Top rule');
  const M = 12 * u;
  c.rect(M, 10 * u, 7 * u, 7 * u, pal.accent, 'Logo mark', { radius: 1.5 * u });
  c.icon(k.icon ?? 'lucide:sparkles', M + 1.5 * u, 11.5 * u, 4 * u, pal.onAccent, 'Logo icon');
  c.text(k.brand ?? '', { x: M + 10 * u, y: 11.3 * u, w: 90 * u, size: 3 * u, role: 'head', weight: 700, name: 'Organisation', color: pal.ink, maxLines: 1 });
  c.fitStack(
    (s) => [
      c.text(k.head, { x: M, y: 0, w: W * 0.8, size: 13 * u * s, role: 'head', name: 'Title', color: pal.ink, maxLines: 1 }),
      k.head2 ? c.text(k.head2, { x: M, y: 0, w: W * 0.7, size: 3.2 * u, role: 'label', name: 'Subtitle', color: readable(pal.accent, pal.bg), maxLines: 1 }) : null,
      c.line(M, 0, 30 * u, pal.ink, 0.15 * u, 'Rule'),
      c.text(k.kicker ?? '', { x: M, y: 0, w: W * 0.6, size: 2.6 * u, name: 'Presented to', color: pal.muted, maxLines: 1 }),
      c.text(k.name ?? '', { x: M, y: 0, w: W * 0.7, size: 7.5 * u * s, role: 'head', name: 'Recipient', color: readable(pal.accent, pal.bg, 3.2), maxLines: 1 }),
      k.sub ? c.text(k.sub, { x: M, y: 0, w: W * 0.55, size: 2.7 * u * s, name: 'Description', color: pal.muted, maxLines: 4 }) : null,
    ],
    { y0: 24 * u, y1: H * 0.76, gap: (s) => [2 * u, 5 * u * s, 3 * u, 1.5 * u, 3 * u * s], anchor: 'middle' },
  );
  const fy = H * 0.84;
  c.line(M, fy - 3 * u, W - 2 * M, withAlpha(pal.ink, 0.25), 0.1 * u, 'Footer rule');
  const [sn, sr] = P((k.items ?? [])[0]);
  c.text(k.labels?.date ?? 'Date', { x: M, y: fy, w: 40 * u, size: 2 * u, role: 'label', name: 'Date label', color: pal.muted, maxLines: 1 });
  c.text(k.date ?? '', { x: M, y: fy + 3.5 * u, w: 50 * u, size: 2.8 * u, role: 'head', weight: 700, name: 'Date', color: pal.ink, maxLines: 1 });
  c.text(sn ?? '', { x: 46 * u, y: fy, w: 36 * u, size: 4 * u, role: 'script', name: 'Signature', color: pal.ink, maxLines: 1 });
  c.text(sr ?? '', { x: 46 * u, y: fy + 6.5 * u, w: 36 * u, size: 2.2 * u, name: 'Signatory role', color: pal.muted, maxLines: 1 });
  if (k.web) {
    qr(c, W - M - 11 * u, fy - 1 * u, 11 * u, `https://${k.web}`, pal.ink, 'transparent');
    c.text(k.note ?? '', { x: 86 * u, y: fy + 1 * u, w: W - M - 14 * u - 86 * u, size: 2.1 * u, name: 'Verify', color: pal.muted, align: 'right', maxLines: 3 });
  }
}

/* ================= ID cards (54 x 86 mm portrait) ================= */

function idRows(c: Ctx, rows: string[], x: number, y: number, w: number, ink: string, muted: string, size: number) {
  const out: Obj[] = [];
  let yy = y;
  for (const r of rows) {
    const [l, v] = P(r);
    const lt = c.text(l ?? '', { x, y: yy, w: w * 0.36, size, name: 'Field label', color: muted, maxLines: 1 });
    const vt = c.text(v ?? '', { x: x + w * 0.38, y: yy, w: w * 0.62, size, name: 'Field value', color: ink, maxLines: 1, weight: 700 });
    out.push(lt, vt);
    yy += Math.max(lt.h, vt.h) + size * 0.25;
  }
  return { objs: out, bottom: yy };
}

/** Employee ID: colour header band with logo, round photo overlapping, name, role, rows and a barcode. */
export function c3IdBand(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  c.bg(pal.surface);
  const bh = H * 0.3;
  c.rect(0, 0, W, bh, lin(150, pal.accent, mix(pal.accent, '#000000', 0.25)), 'Header band');
  c.path(0, bh - 8 * u, W, 16 * u, A.waveBand(W, 16 * u, 3 * u, 1), pal.surface, 'Header wave');
  c.icon(k.icon ?? 'lucide:hexagon', 8 * u, 7 * u, 10 * u, pal.onAccent, 'Logo');
  c.text(k.brand ?? '', { x: 21 * u, y: 7.5 * u, w: W - 28 * u, size: 5.6 * u, role: 'head', name: 'Organisation', color: pal.onAccent, maxLines: 2 });
  const R = 21 * u, cy = bh + 10 * u;
  c.circle(W / 2, cy, R + 2 * u, pal.accent2, 'Photo ring');
  c.photo(W / 2 - R, cy - R, 2 * R, 2 * R, 'circle', undefined, {}, ph(k) ?? 'none');
  const st = c.fitStack(
    (s) => [
      c.text(k.name ?? '', { x: 6 * u, y: 0, w: W - 12 * u, size: 8 * u * s, role: 'head', name: 'Name', color: pal.ink, align: 'center', maxLines: 2 }),
      c.text(k.role ?? '', { x: 6 * u, y: 0, w: W - 12 * u, size: 5.2 * u, role: 'label', name: 'Role', color: readable(pal.accent, pal.surface), align: 'center', maxLines: 1 }),
    ],
    { y0: cy + R + 4 * u, y1: cy + R + 26 * u, gap: () => 1.5 * u, anchor: 'top' },
  );
  idRows(c, k.items ?? [], 8 * u, st.bottom + 4 * u, W - 16 * u, pal.ink, pal.muted, 5 * u);
  const bw = W * 0.62;
  c.path(W / 2 - bw / 2, H - 15 * u, bw, 9 * u, A.barcode(bw, 9 * u, r), pal.ink, 'Barcode');
  c.rect(0, H - 3 * u, W, 3 * u, pal.accent, 'Bottom bar');
}

/** School ID: crest + school name header, rounded square photo, name, class/roll table, guardian phone, signature line. */
export function c3IdStudent(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  c.rect(0, 0, W, 30 * u, pal.accent, 'Header');
  c.path(0, 0, W, 30 * u, B.hatch(W, 30 * u, 3 * u, 0.3 * u), withAlpha(pal.onAccent, 0.08), 'Header texture');
  c.circle(W / 2, 30 * u, 9 * u, pal.accent2, 'Crest');
  c.icon(k.icon ?? 'lucide:school', W / 2 - 5 * u, 25 * u, 10 * u, pal.onAccent2 ?? pal.ink, 'Crest icon');
  c.fitStack((s) => [c.text(k.brand ?? '', { x: 5 * u, y: 0, w: W - 10 * u, size: 6.2 * u * s, role: 'head', name: 'School', color: pal.onAccent, align: 'center', maxLines: 2 })], { y0: 3 * u, y1: 20 * u, gap: () => 0, anchor: 'middle' });
  const pw = 40 * u, phh = 46 * u, py = 43 * u;
  c.rect(W / 2 - pw / 2 - 1.2 * u, py - 1.2 * u, pw + 2.4 * u, phh + 2.4 * u, pal.surface, 'Photo mat', { radius: 3 * u, stroke: { c: pal.accent, w: 0.5 * u } });
  c.photo(W / 2 - pw / 2, py, pw, phh, 'rounded', undefined, {}, ph(k) ?? 'none');
  c.text(k.head ?? 'STUDENT ID', { x: 5 * u, y: py + phh + 4 * u, w: W - 10 * u, size: 4.9 * u, role: 'label', name: 'Card type', color: readable(pal.accent, pal.bg), align: 'center', maxLines: 1 });
  const nt = c.text(k.name ?? '', { x: 5 * u, y: py + phh + 11 * u, w: W - 10 * u, size: 7.5 * u, role: 'head', name: 'Name', color: pal.ink, align: 'center', maxLines: 2 });
  const tb = nt.y + nt.h + 3 * u;
  const rows = (k.items ?? []).slice(0, 4);
  const cw = (W - 12 * u) / 2;
  rows.forEach((it, i) => {
    const [l, v] = P(it);
    const x = 6 * u + (i % 2) * cw, y = tb + Math.floor(i / 2) * 19 * u;
    c.rect(x + 0.6 * u, y, cw - 1.2 * u, 17.5 * u, pal.surface, 'Info cell', { radius: 1.5 * u });
    c.text(l ?? '', { x: x + 2.5 * u, y: y + 1 * u, w: cw - 5 * u, size: 4.9 * u, name: 'Field label', color: pal.muted, maxLines: 1 });
    c.text(v ?? '', { x: x + 2.5 * u, y: y + 8.8 * u, w: cw - 5 * u, size: 5.2 * u, role: 'head', weight: 700, name: 'Field value', color: pal.ink, maxLines: 1 });
  });
  c.rect(0, H - 4 * u, W, 4 * u, pal.accent2, 'Bottom bar');
}

/** Event pass: lanyard slot, event name, attendee, large role band, QR code. */
export function c3IdPass(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(lin(170, pal.bg, pal.bg2));
  c.path(0, 0, W, H * 0.6, A.dotGrid(W, H * 0.6, 12, 18, 0.5 * u), withAlpha(pal.accent, 0.25), 'Dots');
  c.rect(W / 2 - 10 * u, 5 * u, 20 * u, 4 * u, pal.surface, 'Lanyard slot', { radius: 2 * u, stroke: { c: withAlpha(pal.ink, 0.3), w: 0.4 * u } });
  c.fitStack(
    (s) => [
      c.text(k.kicker ?? '', { x: 8 * u, y: 0, w: W - 16 * u, size: 5 * u, role: 'label', name: 'Kicker', color: pal.accent, maxLines: 1 }),
      c.text(k.brand ?? '', { x: 8 * u, y: 0, w: W - 16 * u, size: 11 * u * s, role: 'head', name: 'Event', color: pal.ink, maxLines: 3 }),
      k.date ? c.text(k.date, { x: 8 * u, y: 0, w: W - 16 * u, size: 5 * u, name: 'Date', color: pal.muted, maxLines: 2 }) : null,
    ],
    { y0: 14 * u, y1: H * 0.5, gap: () => 2.5 * u, anchor: 'top' },
  );
  c.fitStack(
    (s) => [
      c.text(k.name ?? '', { x: 8 * u, y: 0, w: W - 16 * u, size: 8.5 * u * s, role: 'head', name: 'Name', color: pal.ink, maxLines: 2 }),
      k.role ? c.text(k.role, { x: 8 * u, y: 0, w: W - 16 * u, size: 5 * u, name: 'Organisation', color: pal.muted, maxLines: 2 }) : null,
    ],
    { y0: H * 0.52, y1: H * 0.72, gap: () => 1.5 * u, anchor: 'bottom' },
  );
  const by = H * 0.76, bh = H - by;
  c.rect(0, by, W, bh, pal.accent, 'Role band');
  const t = c.text(k.head ?? '', { x: 6 * u, y: 0, w: W - 34 * u, size: 13 * u, role: 'head', name: 'Pass type', color: pal.onAccent, maxLines: 1 });
  vcenter(t, by + bh / 2);
  qr(c, W - 26 * u, by + bh / 2 - 10 * u, 20 * u, k.web ? `https://${k.web}` : 'PASS', pal.onAccent, 'transparent');
}

/** Diagonal ID: angled colour shape, square photo, name with role pill, contact rows, QR. */
export function c3IdDiagonal(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.surface);
  c.path(0, 0, W, H * 0.36, `M0 0H${W}V${H * 0.22}L0 ${H * 0.36}Z`, pal.accent, 'Angled shape');
  c.path(0, 0, W, H * 0.4, `M0 ${H * 0.36}L${W} ${H * 0.22}V${H * 0.26}L0 ${H * 0.4}Z`, pal.accent2, 'Angle stripe');
  c.text(k.brand ?? '', { x: 7 * u, y: 6 * u, w: W - 14 * u, size: 6 * u, role: 'head', name: 'Organisation', color: pal.onAccent, maxLines: 1 });
  const s = 44 * u, py = 18 * u;
  c.rect(W / 2 - s / 2 - 1.5 * u, py - 1.5 * u, s + 3 * u, s + 3 * u, pal.surface, 'Photo mat', { radius: 4 * u, shadow: shadow(withAlpha('#000000', 0.2), 0, 0.8 * u, 2 * u) });
  c.photo(W / 2 - s / 2, py, s, s, 'rounded', undefined, {}, ph(k) ?? 'none');
  const nt = c.text(k.name ?? '', { x: 6 * u, y: py + s + 6 * u, w: W - 12 * u, size: 8 * u, role: 'head', name: 'Name', color: pal.ink, align: 'center', maxLines: 2 });
  const [, pt] = (() => { const p = c.text(k.role ?? '', { x: 0, y: 0, w: W - 16 * u, size: 5 * u, role: 'label', name: 'Role', color: pal.onAccent, align: 'center', maxLines: 1 }); c.hug(p); const pw = p.w + 6 * u; const rect = c.rect(W / 2 - pw / 2, nt.y + nt.h + 2 * u, pw, p.h + 2 * u, pal.accent, 'Role pill', { radius: (p.h + 2 * u) / 2 }); p.x = W / 2 - p.w / 2; p.y = rect.y + 1 * u; c.front(p); return [rect, p]; })();
  const ry = pt.y + pt.h + 5 * u;
  idRows(c, k.items ?? [], 7 * u, ry, W - 34 * u, pal.ink, pal.muted, 4.9 * u);
  qr(c, W - 25 * u, H - 25 * u, 19 * u, k.web ? `https://${k.web}` : k.name ?? 'ID', pal.ink, 'transparent');
}

/* ================= labels & stickers (4 x 4 in) ================= */

/** Jar label: scalloped round badge, ribbon banner with product name, weight + small print. */
export function c3LabelJar(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg2);
  const R = 47 * u;
  c.path(W / 2 - R, H / 2 - R, 2 * R, 2 * R, scallopCircle(2 * R, 2 * R, 26, 0.04), pal.accent, 'Scallop edge');
  c.circle(W / 2, H / 2, R * 0.9, pal.bg, 'Label face');
  c.circle(W / 2, H / 2, R * 0.84, { t: 'none' }, 'Inner ring', { stroke: { c: pal.accent, w: 0.4 * u, dash: [1.2 * u, 0.9 * u] } });
  c.icon(k.icon ?? 'noto:honeybee', W / 2 - 8 * u, 13 * u, 16 * u, pal.accent, 'Product icon');
  c.text(k.kicker ?? '', { x: 20 * u, y: 31 * u, w: W - 40 * u, size: 4 * u, role: 'label', name: 'Kicker', color: readable(pal.accent, pal.bg), align: 'center', maxLines: 1 });
  const rw = W * 0.96, rh = 20 * u, ry = H / 2 - rh / 2 + 2 * u;
  c.path((W - rw) / 2, ry + 2 * u, rw, rh, A.ribbon(rw, rh, 0.07), mix(pal.accent, '#000000', 0.3), 'Ribbon back');
  c.rect(W * 0.14, ry, W * 0.72, rh, pal.accent, 'Ribbon');
  const t = c.text(k.head, { x: W * 0.15, y: 0, w: W * 0.7, size: 11 * u, role: 'head', name: 'Product', color: pal.onAccent, align: 'center', maxLines: 1 });
  vcenter(t, ry + rh / 2);
  c.fitStack(
    (s) => [
      k.sub ? c.text(k.sub, { x: 22 * u, y: 0, w: W - 44 * u, size: 3.8 * u * s, name: 'Description', color: pal.ink, align: 'center', maxLines: 2 }) : null,
      k.price ? c.text(k.price, { x: 22 * u, y: 0, w: W - 44 * u, size: 5.5 * u, role: 'head', name: 'Weight', color: readable(pal.accent, pal.bg), align: 'center', maxLines: 1 }) : null,
      k.brand ? c.text(k.brand, { x: 26 * u, y: 0, w: W - 52 * u, size: 3.2 * u, role: 'label', name: 'Brand', color: pal.muted, align: 'center', maxLines: 1 }) : null,
    ],
    { y0: ry + rh + 4 * u, y1: H - 8 * u, gap: () => 1.6 * u, anchor: 'top' },
  );
}

/** Kraft-style product label: frame, big name with stamped icon, details rows (weight, date, price), handmade line. */
export function c3LabelKraft(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  c.path(0, 0, W, H, B.hatch(W, H, 2.4 * u, 0.12 * u), withAlpha(pal.ink, 0.04), 'Texture');
  c.rect(5 * u, 5 * u, W - 10 * u, H - 10 * u, { t: 'none' }, 'Frame', { radius: 3 * u, stroke: { c: pal.ink, w: 0.5 * u } });
  c.rect(7 * u, 7 * u, W - 14 * u, H - 14 * u, { t: 'none' }, 'Frame inner', { radius: 2 * u, stroke: { c: pal.ink, w: 0.15 * u } });
  const lw = 14 * u, lh = 30 * u;
  c.path(W / 2 - lw - 4 * u, 10 * u, lw, lh, leafy(lw, lh, 6), pal.accent2, 'Sprig left', { rot: -35 });
  c.path(W / 2 + 4 * u, 10 * u, lw, lh, leafy(lw, lh, 6), pal.accent2, 'Sprig right', { rot: 35, flipX: true });
  c.circle(W / 2, 22 * u, 7 * u, pal.accent, 'Icon disc');
  c.icon(k.icon ?? 'lucide:leaf', W / 2 - 4 * u, 18 * u, 8 * u, pal.onAccent, 'Icon');
  c.fitStack(
    (s) => [
      c.text(k.head, { x: 12 * u, y: 0, w: W - 24 * u, size: 12 * u * s, role: 'head', name: 'Product', color: pal.ink, align: 'center', maxLines: 2 }),
      k.sub ? c.text(k.sub, { x: 14 * u, y: 0, w: W - 28 * u, size: 4 * u, role: 'script', name: 'Variety', color: readable(pal.accent, pal.bg), align: 'center', maxLines: 2 }) : null,
    ],
    { y0: 33 * u, y1: 60 * u, gap: () => 2 * u, anchor: 'middle' },
  );
  const rows = (k.items ?? []).slice(0, 3);
  const cw = (W - 24 * u) / Math.max(rows.length, 1);
  rows.forEach((it, i) => {
    const [l, v] = P(it);
    const x = 12 * u + i * cw;
    if (i) c.rect(x - 0.1 * u, 66 * u, 0.2 * u, 14 * u, withAlpha(pal.ink, 0.35), 'Column rule');
    c.text(l ?? '', { x: x + 1 * u, y: 66 * u, w: cw - 2 * u, size: 3 * u, role: 'label', name: 'Detail label', color: pal.muted, align: 'center', maxLines: 1 });
    c.text(v ?? '', { x: x + 1 * u, y: 71.5 * u, w: cw - 2 * u, size: 4.6 * u, role: 'head', name: 'Detail', color: pal.ink, align: 'center', maxLines: 1 });
  });
  c.rect(W / 2 - 34 * u, 84 * u, 68 * u, 7 * u, pal.ink, 'Footer band', { radius: 3.5 * u });
  const ft = c.text(k.brand ?? '', { x: W / 2 - 32 * u, y: 0, w: 64 * u, size: 3.2 * u, role: 'label', name: 'Brand', color: pal.bg, align: 'center', maxLines: 1 });
  vcenter(ft, 87.5 * u);
}

/** Shipping label: sender / receiver boxes, order number, barcode, handling icons. */
export function c3LabelShip(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  c.bg('#ffffff');
  const ink = '#111111';
  c.rect(4 * u, 4 * u, W - 8 * u, H - 8 * u, { t: 'none' }, 'Border', { stroke: { c: ink, w: 0.5 * u } });
  c.rect(4 * u, 4 * u, W - 8 * u, 14 * u, pal.accent, 'Header');
  c.icon(k.icon ?? 'lucide:package', 7 * u, 6.5 * u, 9 * u, pal.onAccent, 'Header icon');
  c.text(k.brand ?? '', { x: 19 * u, y: 7 * u, w: W * 0.4, size: 5.5 * u, role: 'head', name: 'Shop', color: pal.onAccent, maxLines: 1 });
  c.text(k.kicker ?? '', { x: W * 0.62, y: 8 * u, w: W * 0.38 - 8 * u, size: 3.6 * u, role: 'label', name: 'Service', color: pal.onAccent, align: 'right', maxLines: 1 });
  const lbl = k.labels ?? {};
  const box = (y: number, h: number, label: string, text: string, big: boolean) => {
    c.text(label, { x: 8 * u, y, w: 40 * u, size: 3 * u, role: 'label', name: 'Box label', color: '#52525b', maxLines: 1 });
    c.text(text, { x: 8 * u, y: y + 5 * u, w: W - 16 * u, size: (big ? 5 : 3.6) * u, role: big ? 'head' : 'body', name: big ? 'Receiver' : 'Sender', color: ink, maxH: h - 6 * u, lineH: 1.35 });
    c.line(4 * u, y + h, W - 8 * u, ink, 0.25 * u, 'Box rule');
  };
  box(21 * u, 17 * u, lbl.from ?? 'FROM', k.place ?? '', false);
  box(41 * u, 27 * u, lbl.to ?? 'SHIP TO', k.sub ?? '', true);
  c.text(lbl.order ?? 'ORDER', { x: 8 * u, y: 71 * u, w: 30 * u, size: 3 * u, role: 'label', name: 'Order label', color: '#52525b', maxLines: 1 });
  c.text(k.note ?? '', { x: 8 * u, y: 75 * u, w: 40 * u, size: 4.6 * u, role: 'head', name: 'Order number', color: ink, maxLines: 1 });
  if (k.price) {
    c.rect(W - 40 * u, 71 * u, 32 * u, 11 * u, ink, 'COD box', { radius: 1 * u });
    const t = c.text(k.price, { x: W - 39 * u, y: 0, w: 30 * u, size: 3.8 * u, role: 'head', name: 'COD amount', color: '#ffffff', align: 'center', maxLines: 1 });
    vcenter(t, 76.5 * u);
  }
  c.path(8 * u, 84 * u, W * 0.6, 9 * u, A.barcode(W * 0.6, 9 * u, r), ink, 'Barcode');
  ['lucide:wine', 'lucide:umbrella', 'lucide:arrow-up'].forEach((ic, i) => c.icon(ic, W - 33 * u + i * 9.5 * u, 85 * u, 7 * u, ink, 'Handling icon'));
}

/** Round thank-you sticker: sunburst ring, heart, curved-feel stacked text, brand handle. */
export function c3LabelSticker(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const R = 48 * u;
  c.circle(W / 2, H / 2, R, pal.accent, 'Sticker');
  c.path(W / 2 - R, H / 2 - R, 2 * R, 2 * R, B.sunRays(2 * R, 2 * R, 36, 0.78), withAlpha(pal.onAccent, 0.12), 'Rays');
  c.circle(W / 2, H / 2, R * 0.78, pal.surface, 'Centre');
  c.path(W / 2 - R * 0.72, H / 2 - R * 0.72, R * 1.44, R * 1.44, A.ring(R * 1.44, R * 1.44, 0.3 * u), pal.accent2, 'Ring');
  c.icon(k.icon ?? 'noto:red-heart', W / 2 - 7 * u, 22 * u, 14 * u, pal.accent, 'Icon');
  c.fitStack(
    (s) => [
      c.text(k.head, { x: 22 * u, y: 0, w: W - 44 * u, size: 11 * u * s, role: 'script', name: 'Headline', color: pal.ink, align: 'center', maxLines: 3 }),
      k.sub ? c.text(k.sub, { x: 24 * u, y: 0, w: W - 48 * u, size: 3.8 * u * s, name: 'Message', color: pal.muted, align: 'center', maxLines: 3 }) : null,
      k.brand ? c.text(k.brand, { x: 24 * u, y: 0, w: W - 48 * u, size: 3.6 * u, role: 'label', name: 'Brand', color: readable(pal.accent, pal.surface), align: 'center', maxLines: 1 }) : null,
    ],
    { y0: 38 * u, y1: 80 * u, gap: () => 2.5 * u, anchor: 'middle' },
  );
}

/* ================= bookmarks (2 x 6 in, u = 1 % of the width) ================= */

/** Quote bookmark: tassel hole, patterned top, big quote, author, small brand. */
export function c3BmQuote(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  c.rect(0, 0, W, H * 0.22, pal.accent, 'Top block');
  c.path(0, 0, W, H * 0.22, B.starLattice(W, H * 0.22, 26 * u, 0.6 * u), withAlpha(pal.onAccent, 0.2), 'Pattern');
  c.circle(W / 2, 14 * u, 6 * u, pal.bg, 'Tassel hole', { stroke: { c: pal.accent2, w: 1.2 * u } });
  c.path(10 * u, H * 0.27, 22 * u, 16 * u, A.quoteMarks(22 * u, 16 * u), pal.accent, 'Quote marks');
  c.fitStack(
    (s) => [
      c.text(k.quote ?? '', { x: 10 * u, y: 0, w: W - 20 * u, size: 13 * u * s, role: 'head', name: 'Quote', color: pal.ink, lineH: 1.3 }),
      c.rect(10 * u, 0, 20 * u, 1.2 * u, pal.accent, 'Rule'),
      k.author ? c.text(k.author, { x: 10 * u, y: 0, w: W - 20 * u, size: 6.5 * u, role: 'label', name: 'Author', color: pal.muted, maxLines: 2 }) : null,
    ],
    { y0: H * 0.27 + 22 * u, y1: H - 26 * u, gap: () => 6 * u, anchor: 'middle' },
  );
  c.rect(0, H - 16 * u, W, 16 * u, pal.accent2, 'Bottom band');
  if (k.brand) { const t = c.text(k.brand, { x: 6 * u, y: 0, w: W - 12 * u, size: 5.5 * u, role: 'label', name: 'Brand', color: pal.onAccent2 ?? pal.ink, align: 'center', maxLines: 1 }); vcenter(t, H - 8 * u); }
}

/** Photo bookmark: photo top with arch bottom, title, short text, small icon row. */
export function c3BmPhoto(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const phh = H * 0.48;
  c.photo(0, 0, W, phh, 'none', undefined, { mask: { d: 'M0 0H1V.88Q.5 1.04 0 .88Z' } }, ph(k));
  if (c.lastPhotoArt) c.lastPhotoArt.mask = { d: 'M0 0H1V.88Q.5 1.04 0 .88Z' };
  c.circle(W / 2, 12 * u, 5.5 * u, pal.bg, 'Tassel hole', { stroke: { c: pal.accent, w: 1 * u } });
  c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x: 10 * u, y: 0, w: W - 20 * u, size: 5.5 * u, role: 'label', name: 'Kicker', color: readable(pal.accent, pal.bg), align: 'center', maxLines: 2 }) : null,
      c.text(k.head, { x: 8 * u, y: 0, w: W - 16 * u, size: 14 * u * s, role: 'head', name: 'Title', color: pal.ink, align: 'center', maxLines: 4 }),
      k.sub ? c.text(k.sub, { x: 10 * u, y: 0, w: W - 20 * u, size: 6 * u * s, name: 'Text', color: pal.muted, align: 'center' }) : null,
    ],
    { y0: phh + 8 * u, y1: H - 24 * u, gap: (s) => [4 * u, 6 * u * s], anchor: 'middle' },
  );
  c.path(W / 2 - 30 * u, H - 18 * u, 60 * u, 6 * u, B.starBand(60 * u, 6 * u, 5), pal.accent, 'Ornament');
}

/** Reading-log bookmark: title, numbered entries with book / date lines, page tracker dots. */
export function c3BmLog(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  c.rect(0, 0, 4 * u, H, pal.accent, 'Edge');
  c.circle(W / 2, 12 * u, 5.5 * u, pal.bg2, 'Tassel hole', { stroke: { c: pal.accent, w: 1 * u } });
  c.icon(k.icon ?? 'lucide:book-open', 10 * u, 24 * u, 14 * u, pal.accent, 'Icon');
  c.text(k.head, { x: 10 * u, y: 41 * u, w: W - 18 * u, size: 11 * u, role: 'head', name: 'Title', color: pal.ink, maxLines: 2 });
  const n = 5, y0 = 75 * u, step = (H - y0 - 30 * u) / n;
  const lab = P(k.labels?.fields ?? 'Book|Started|Finished');
  for (let i = 0; i < n; i++) {
    const y = y0 + i * step;
    c.circle(15 * u, y + 5 * u, 5 * u, pal.accent, 'Entry number disc');
    const t = c.text(String(i + 1), { x: 10 * u, y: 0, w: 10 * u, size: 5.5 * u, role: 'head', name: 'Entry number', color: pal.onAccent, align: 'center', maxLines: 1 });
    vcenter(t, y + 5 * u);
    c.text(lab[0] ?? '', { x: 24 * u, y: y + 1 * u, w: W - 32 * u, size: 5.2 * u, role: 'label', name: 'Field label', color: pal.muted, maxLines: 1 });
    c.line(24 * u, y + 13 * u, W - 32 * u, withAlpha(pal.ink, 0.4), 0.3 * u, 'Book line');
    c.text(`${lab[1] ?? ''}  /  ${lab[2] ?? ''}`, { x: 24 * u, y: y + 16 * u, w: W - 32 * u, size: 5.2 * u, name: 'Dates label', color: pal.muted, maxLines: 1 });
    c.line(24 * u, y + 28 * u, W - 32 * u, withAlpha(pal.ink, 0.4), 0.3 * u, 'Date line');
  }
  c.text(k.brand ?? '', { x: 10 * u, y: H - 18 * u, w: W - 18 * u, size: 5.2 * u, role: 'label', name: 'Brand', color: readable(pal.accent, pal.bg), maxLines: 1 });
}

/** Patterned bookmark: full alpana/lattice pattern with a centred plaque ("this book belongs to"). */
export function c3BmPattern(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.accent);
  const R = W * 0.42;
  for (let i = 0; i < 4; i++) {
    const cy = H * (0.12 + i * 0.255);
    const [m, a] = A.rosette(2 * R, 2 * R, 12);
    c.path(W / 2 - R, cy - R, 2 * R, 2 * R, m, withAlpha(pal.onAccent, 0.22), `Rosette ${i + 1}`);
    c.path(W / 2 - R, cy - R, 2 * R, 2 * R, a, withAlpha(pal.accent2, 0.6), `Rosette accent ${i + 1}`);
  }
  c.circle(W / 2, 12 * u, 5.5 * u, pal.bg, 'Tassel hole');
  const py = H * 0.4, phh = H * 0.32;
  c.rect(8 * u, py, W - 16 * u, phh, pal.bg, 'Plaque', { radius: 6 * u, shadow: shadow(withAlpha('#000000', 0.25), 0, 1 * u, 3 * u) });
  c.rect(11 * u, py + 3 * u, W - 22 * u, phh - 6 * u, { t: 'none' }, 'Plaque line', { radius: 4 * u, stroke: { c: pal.accent, w: 0.5 * u } });
  c.fitStack(
    (s) => [
      c.text(k.kicker ?? '', { x: 14 * u, y: 0, w: W - 28 * u, size: 5.4 * u, role: 'label', name: 'Kicker', color: readable(pal.accent, pal.bg), align: 'center', maxLines: 2 }),
      c.text(k.head, { x: 14 * u, y: 0, w: W - 28 * u, size: 10 * u * s, role: 'script', name: 'Title', color: pal.ink, align: 'center', maxLines: 3 }),
      c.line(20 * u, 0, W - 40 * u, withAlpha(pal.ink, 0.5), 0.3 * u, 'Name line'),
      k.sub ? c.text(k.sub, { x: 14 * u, y: 0, w: W - 28 * u, size: 5.2 * u, name: 'Text', color: pal.muted, align: 'center', maxLines: 3 }) : null,
    ],
    { y0: py + 8 * u, y1: py + phh - 8 * u, gap: () => 4 * u, anchor: 'middle' },
  );
}

/* ================= envelopes (DL 220 x 110 mm, u = 1 % of the height) ================= */

function addressLines(c: Ctx, x: number, y: number, w: number, color: string, label?: string, lc?: string) {
  const { u } = c;
  if (label) c.text(label, { x, y: y - 9 * u, w, size: 3 * u, role: 'label', name: 'Address label', color: lc ?? color, maxLines: 1 });
  return rules(c, x, y + 4 * u, w, 4, 10 * u, color, 0.15 * u, 'Address line');
}

/** Corporate envelope: logo + return address top-left, colour strip along the bottom, address lines. */
export function c3EnvCorporate(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.surface);
  const M = 8 * u;
  c.rect(M, M, 10 * u, 10 * u, pal.accent, 'Logo mark', { radius: 2 * u });
  c.icon(k.icon ?? 'lucide:hexagon', M + 2 * u, M + 2 * u, 6 * u, pal.onAccent, 'Logo icon');
  c.text(k.brand ?? '', { x: M + 13 * u, y: M - 0.5 * u, w: W * 0.4, size: 4.6 * u, role: 'head', name: 'Company', color: pal.ink, maxLines: 1 });
  c.text([k.place, k.phone, k.web].filter(Boolean).join('\n'), { x: M + 13 * u, y: M + 6.5 * u, w: W * 0.4, size: 2.6 * u, name: 'Return address', color: pal.muted, lineH: 1.45 });
  c.rect(0, H - 9 * u, W, 9 * u, pal.accent, 'Bottom strip');
  c.rect(0, H - 11 * u, W * 0.35, 2 * u, pal.accent2, 'Accent strip');
  if (k.sub) { const t = c.text(k.sub, { x: M, y: 0, w: W * 0.6, size: 2.6 * u, role: 'label', name: 'Tagline', color: pal.onAccent, maxLines: 1 }); vcenter(t, H - 4.5 * u); }
  addressLines(c, W * 0.5, H * 0.46, W * 0.42, withAlpha(pal.ink, 0.4), k.labels?.to, pal.muted);
}

/** Wedding envelope: double frame, floral corners, centred recipient lines, monogram seal on the flap side. */
export function c3EnvWedding(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  c.path(4 * u, 4 * u, W - 8 * u, H - 8 * u, B.frameD2(W - 8 * u, H - 8 * u, 0.4 * u), pal.accent, 'Frame');
  c.path(6.5 * u, 6.5 * u, W - 13 * u, H - 13 * u, B.frameD2(W - 13 * u, H - 13 * u, 0.15 * u), pal.accent, 'Frame inner');
  const corner = (x: number, y: number, rot: number, n: string) => {
    const sw = 14 * u, sh = 30 * u;
    c.path(x - sw / 2, y - sh / 2, sw, sh, leafy(sw, sh, 6), pal.accent2, `${n} leaves`, { rot });
    const fr = 6 * u;
    c.path(x - fr, y - fr, 2 * fr, 2 * fr, petals(2 * fr, 2 * fr, 5, 0.55), pal.accent, `${n} flower`);
  };
  corner(14 * u, 16 * u, -45, 'Top left');
  corner(W - 14 * u, H - 16 * u, 135, 'Bottom right');
  c.text(k.kicker ?? '', { x: W * 0.25, y: 14 * u, w: W * 0.5, size: 3.4 * u, role: 'label', name: 'Kicker', color: readable(pal.accent, pal.bg), align: 'center', maxLines: 1 });
  c.text(k.head, { x: W * 0.2, y: 22 * u, w: W * 0.6, size: 9 * u, role: 'script', name: 'Recipient', color: pal.ink, align: 'center', maxLines: 1 });
  rules(c, W * 0.3, H * 0.58, W * 0.4, 3, 10 * u, withAlpha(pal.ink, 0.35), 0.15 * u, 'Address line');
  const R = 7 * u;
  c.path(W - 26 * u - R, 14 * u - R + 4 * u, 2 * R, 2 * R, B.lobes(2 * R, 2 * R, 10), pal.accent, 'Wax seal');
  const t = c.text(k.note ?? initials(k.head ?? ''), { x: W - 26 * u - R, y: 0, w: 2 * R, size: 4.2 * u, role: 'script', name: 'Seal monogram', color: pal.onAccent, align: 'center', maxLines: 1 });
  vcenter(t, 18 * u);
}

/** Band envelope: patterned vertical band on the left with the brand, address block on the right. */
export function c3EnvBand(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const bw = W * 0.3;
  c.rect(0, 0, bw, H, pal.accent, 'Band');
  c.path(0, 0, bw, H, halftone(bw, H, 14, 9, 1.4 * u, 'xy'), withAlpha(pal.onAccent, 0.08), 'Band dots');
  c.fitStack(
    (s) => [
      c.icon(k.icon ?? 'lucide:feather', 8 * u, 0, 10 * u, pal.onAccent, 'Logo'),
      c.text(k.brand ?? '', { x: 8 * u, y: 0, w: bw - 16 * u, size: 6.5 * u * s, role: 'head', name: 'Brand', color: pal.onAccent, maxLines: 2 }),
      k.sub ? c.text(k.sub, { x: 8 * u, y: 0, w: bw - 16 * u, size: 2.8 * u, name: 'Tagline', color: pal.onAccent, maxLines: 2 }) : null,
      c.text([k.place, k.web].filter(Boolean).join('\n'), { x: 8 * u, y: 0, w: bw - 16 * u, size: 2.6 * u, name: 'Return address', color: pal.onAccent, lineH: 1.45 }),
    ],
    { y0: 9 * u, y1: H - 9 * u, gap: (s) => [3 * u, 2 * u, 6 * u * s], anchor: 'middle' },
  );
  c.rect(W - 26 * u, 9 * u, 17 * u, 20 * u, { t: 'none' }, 'Stamp box', { stroke: { c: withAlpha(pal.ink, 0.4), w: 0.2 * u, dash: [1 * u, 0.7 * u] } });
  addressLines(c, bw + 18 * u, H * 0.5, W - bw - 36 * u, withAlpha(pal.ink, 0.4), k.labels?.to, pal.muted);
}

/** Eid salami / gift envelope: festive pattern, crescent + lanterns, big wish, To / From lines. */
export function c3EnvGift(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(lin(120, pal.bg, pal.bg2));
  c.path(0, 0, W, H, B.starLattice(W, H, 16 * u, 0.25 * u), withAlpha(pal.accent, 0.16), 'Lattice');
  [0.08, 0.17, 0.83, 0.92].forEach((fx, i) => {
    const x = W * fx, len = (i % 2 ? 22 : 12) * u, lw = 8 * u, lh = 20 * u;
    c.rect(x - 0.12 * u, 0, 0.24 * u, len, pal.accent, `Lantern cord ${i + 1}`);
    c.path(x - lw / 2, len, lw, lh, A.lantern(lw, lh), pal.accent, `Lantern ${i + 1}`);
  });
  const cr = 16 * u;
  c.path(W / 2 - cr / 2, 8 * u, cr, cr, A.crescent(cr, cr, 0.5, -30), pal.accent, 'Crescent');
  c.fitStack(
    (s) => [
      c.text(k.head, { x: W * 0.25, y: 0, w: W * 0.5, size: 13 * u * s, role: 'head', name: 'Headline', color: pal.ink, align: 'center', maxLines: 1 }),
      k.sub ? c.text(k.sub, { x: W * 0.25, y: 0, w: W * 0.5, size: 3.6 * u, name: 'Wish', color: pal.muted, align: 'center', maxLines: 2 }) : null,
    ],
    { y0: 26 * u, y1: 62 * u, gap: () => 2 * u, anchor: 'middle' },
  );
  const lab = P(k.labels?.fields ?? 'To|From');
  [0, 1].forEach((i) => {
    const x = W * 0.25 + i * W * 0.26, y = 74 * u;
    c.text(lab[i] ?? '', { x, y, w: W * 0.08, size: 3.4 * u, role: 'label', name: 'Field label', color: readable(pal.accent, pal.bg), maxLines: 1 });
    c.line(x + W * 0.07, y + 5 * u, W * 0.17, withAlpha(pal.ink, 0.5), 0.15 * u, 'Field line');
  });
}

/* ================= T-shirt prints (12 x 16 in, u = 1 % of the width) ================= */

/** Circular club emblem: double ring, top label, big icon, name band, year. */
export function c3TeeBadge(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const cx = W / 2, cy = H * 0.45, R = 40 * u;
  c.circle(cx, cy, R, pal.accent, 'Emblem');
  c.circle(cx, cy, R * 0.92, { t: 'none' }, 'Emblem ring', { stroke: { c: pal.onAccent, w: 0.6 * u } });
  c.circle(cx, cy, R * 0.66, pal.bg, 'Emblem centre');
  c.path(cx - R * 0.6, cy - R * 0.6, R * 1.2, R * 1.2, B.sunRays(R * 1.2, R * 1.2, 24, 0.82), withAlpha(pal.accent, 0.2), 'Centre rays');
  c.icon(k.icon ?? 'lucide:bike', cx - R * 0.36, cy - R * 0.48, R * 0.72, pal.accent, 'Emblem icon');
  const kt = c.text(k.kicker ?? '', { x: cx - R * 0.7, y: 0, w: R * 1.4, size: 4 * u, role: 'label', name: 'Top label', color: pal.onAccent, align: 'center', maxLines: 1 });
  vcenter(kt, cy - R * 0.79);
  const yt = c.text(k.note ?? '', { x: cx - R * 0.5, y: 0, w: R, size: 3.6 * u, role: 'label', name: 'Year', color: pal.onAccent, align: 'center', maxLines: 1 });
  vcenter(yt, cy + R * 0.79);
  const bw = R * 2.3, bh = 14 * u, by = cy + R * 0.18;
  c.path(cx - bw / 2, by + 2 * u, bw, bh, A.ribbon(bw, bh, 0.08), mix(pal.accent2, '#000000', 0.3), 'Banner back');
  c.rect(cx - bw * 0.42, by, bw * 0.84, bh, pal.accent2, 'Banner');
  const t = c.text(k.head, { x: cx - bw * 0.4, y: 0, w: bw * 0.8, size: 8 * u, role: 'head', name: 'Club name', color: pal.onAccent2 ?? pal.ink, align: 'center', maxLines: 1 });
  vcenter(t, by + bh / 2);
  if (k.sub) c.text(k.sub, { x: 10 * u, y: cy + R + 8 * u, w: W - 20 * u, size: 5 * u, role: 'label', name: 'Tagline', color: pal.ink, align: 'center', maxLines: 2 });
}

/** Stacked type: one solid word between hollow outline repeats, small caption bar. */
export function c3TeeStack(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const word = k.head ?? '';
  let size = 24 * u;
  const mk = (y: number, hollow: boolean, i: number) => c.text(word, { x: 8 * u, y, w: W - 16 * u, size, role: 'head', name: hollow ? `Outline copy ${i}` : 'Word', color: hollow ? pal.bg : pal.accent, align: 'center', maxLines: 1, lineH: 1, ...(hollow ? { extra: { hollow: true, stroke: { c: pal.ink, w: 0.5 * u } } } : {}) });
  let probe = mk(0, false, 0);
  for (let g = 0; g < 12 && probe.h * 5 > H * 0.62; g++) { c.drop(probe); size *= 0.9; probe = mk(0, false, 0); }
  size = probe.size;
  const lh = probe.h * 0.98;
  c.drop(probe);
  const y0 = (H - lh * 5) / 2 - 2 * u;
  for (let i = 0; i < 5; i++) {
    const t = mk(y0 + i * lh, i !== 2, i);
    c.overlapOk.add(t.id);
  }
  const cy = y0 + 5 * lh + 8 * u;
  c.rect(W / 2 - 34 * u, cy, 68 * u, 10 * u, pal.ink, 'Caption bar');
  const t = c.text(k.sub ?? '', { x: W / 2 - 32 * u, y: 0, w: 64 * u, size: 4.2 * u, role: 'label', name: 'Caption', color: pal.bg, align: 'center', maxLines: 1 });
  vcenter(t, cy + 5 * u);
  if (k.kicker) c.text(k.kicker, { x: 10 * u, y: y0 - 12 * u, w: W - 20 * u, size: 4.4 * u, role: 'label', name: 'Kicker', color: pal.ink, align: 'center', maxLines: 1 });
}

/** Retro sunset: striped sun disc over waves, script word across, small caption. */
export function c3TeeSunset(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const cx = W / 2, cy = H * 0.4, R = 36 * u;
  const cols = [pal.accent2, mix(pal.accent2, pal.accent, 0.35), mix(pal.accent2, pal.accent, 0.7), pal.accent];
  c.circle(cx, cy, R, lin(180, cols[0]!, cols[3]!), 'Sun');
  for (let i = 0; i < 5; i++) {
    const y = cy + R * (0.15 + i * 0.17);
    c.rect(cx - R, y, 2 * R, (1.2 + i * 0.7) * u, pal.bg, `Sun stripe ${i + 1}`);
  }
  c.path(cx - R * 1.4, cy + R * 0.92, R * 2.8, 16 * u, A.waveBand(R * 2.8, 16 * u, 3 * u, 3), pal.ink, 'Waves');
  c.path(cx - R * 1.4, cy + R * 0.92 + 7 * u, R * 2.8, 12 * u, A.waveBand(R * 2.8, 12 * u, 2.5 * u, 4), mix(pal.ink, pal.bg, 0.4), 'Waves back');
  const t = c.text(k.head, { x: 4 * u, y: 0, w: W - 8 * u, size: 20 * u, role: 'script', name: 'Word', color: pal.ink, align: 'center', maxLines: 1, extra: { bgBox: { c: pal.bg, pad: 1.5 * u, radius: 2 * u } } });
  vcenter(t, cy + R * 0.1);
  c.overlapOk.add(t.id);
  if (k.sub) c.text(k.sub, { x: 10 * u, y: cy + R + 26 * u, w: W - 20 * u, size: 5 * u, role: 'label', name: 'Caption', color: pal.ink, align: 'center', maxLines: 2 });
}

/** Varsity: arched-feel stacked college letters, huge number with outline shadow, stars and est. line. */
export function c3TeeVarsity(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const top = c.text(k.kicker ?? '', { x: 8 * u, y: H * 0.14, w: W - 16 * u, size: 12 * u, role: 'head', name: 'College word', color: pal.accent, align: 'center', maxLines: 1 });
  const num = k.note ?? '27';
  const back = c.text(num, { x: 8 * u + 1.6 * u, y: top.y + top.h + 2 * u + 1.6 * u, w: W - 16 * u, size: 46 * u, role: 'head', name: 'Number shadow', color: pal.bg, align: 'center', maxLines: 1, lineH: 1, extra: { hollow: true, stroke: { c: pal.ink, w: 0.6 * u } } });
  const front = c.text(num, { x: 8 * u, y: top.y + top.h + 2 * u, w: W - 16 * u, size: 46 * u, role: 'head', name: 'Number', color: pal.accent, align: 'center', maxLines: 1, lineH: 1, extra: { stroke: { c: pal.ink, w: 0.6 * u } } });
  c.overlapOk.add(back.id).add(front.id);
  const sy = front.y + front.h + 4 * u;
  for (let i = 0; i < 3; i++) c.path(W / 2 - 15 * u + i * 11 * u, sy, 8 * u, 8 * u, starD(8 * u, 8 * u), pal.accent, `Star ${i + 1}`);
  c.text(k.head, { x: 8 * u, y: sy + 13 * u, w: W - 16 * u, size: 10 * u, role: 'head', name: 'Team', color: pal.ink, align: 'center', maxLines: 1 });
  if (k.sub) c.text(k.sub, { x: 10 * u, y: sy + 28 * u, w: W - 20 * u, size: 4.6 * u, role: 'label', name: 'Est', color: pal.muted, align: 'center', maxLines: 1 });
  void rad;
}
