/** WP10-C print layouts: posters, flyers, notices, menus, price boards (portrait A3/A4/A5; u = 1 % of the width). */
import type { Ctx } from '../kit.ts';
import { lin, rad, shadow } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { withAlpha, mix } from '../color.ts';
import { pill, iconList } from './common.ts';
import * as B from './print2-art.ts';
import { detailRows, parts, qr, vcenter } from './print2-kit.ts';

/** Bold type poster: giant stacked headline, hatch block and circle, 3-column info grid, CTA. */
export function p2PosterBlock(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 7 * u;
  c.bg(pal.bg);
  c.circle(W * 0.92, H * 0.06, W * 0.34, pal.accent, 'Circle');
  c.path(W * 0.55, H * 0.5, W * 0.45, H * 0.2, B.hatch(W * 0.45, H * 0.2, 2.2 * u, 0.5 * u), withAlpha(pal.ink, 0.12), 'Hatch block');
  c.rect(0, H * 0.72, W * 0.38, 1.6 * u, pal.accent2, 'Accent bar');
  const head = c.fitStack(
    (s) => [
      k.kicker ? pill(c, k.kicker, { x: M, y: 0, size: 2.6 * u, bg: pal.ink, color: pal.bg, maxW: W * 0.6 }) : null,
      c.text(k.head, { x: M, y: 0, w: W - 2 * M, size: 17 * u * s, role: 'head', name: 'Headline', color: pal.ink, lineH: 0.98 }),
      k.sub ? c.text(k.sub, { x: M, y: 0, w: W * 0.58, size: 3.2 * u * s, name: 'Subheading', color: pal.muted }) : null,
    ],
    { y0: H * 0.16, y1: H * 0.7, gap: (s) => [4 * u * s, 4 * u * s], anchor: 'top' },
  );
  void head;
  const cells = [
    k.date && [k.labels?.date ?? 'When', k.date],
    k.time && [k.labels?.time ?? 'Time', k.time],
    k.place && [k.labels?.place ?? 'Where', k.place],
  ].filter(Boolean) as [string, string][];
  const gy = H * 0.76, cw = (W - 2 * M) / Math.max(cells.length, 1);
  c.line(M, gy, W - 2 * M, pal.ink, 0.35 * u, 'Rule');
  cells.forEach(([l, v], i) => {
    const x = M + i * cw;
    if (i) c.rect(x - 0.08 * u, gy + 2 * u, 0.16 * u, 10 * u, withAlpha(pal.ink, 0.25), 'Column divider');
    const lt = c.text(l, { x: x + (i ? 2.5 * u : 0), y: gy + 2.5 * u, w: cw - 4 * u, size: 2.2 * u, role: 'label', name: `Label ${i + 1}`, color: pal.accent, maxLines: 1 });
    c.text(v, { x: lt.x, y: lt.y + lt.h + 1 * u, w: cw - 4 * u, size: 3 * u, role: 'head', weight: 700, name: `Info ${i + 1}`, color: pal.ink, maxLines: 3 });
  });
  const by = H - M - 6 * u;
  if (k.cta) pill(c, k.cta, { x: M, y: by, size: 2.8 * u, bg: pal.accent, color: pal.onAccent });
  if (k.web || k.brand) c.text([k.brand, k.web].filter(Boolean).join('  ·  '), { x: W * 0.45, y: by + 1.2 * u, w: W * 0.55 - M, size: 2.3 * u, name: 'Footer', color: pal.muted, align: 'right', maxLines: 1 });
}

/** Night concert / seminar poster: glowing orbs, ring, big centred headline, line-up row, date block. */
export function p2PosterOrbs(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  c.bg(lin(180, pal.bg, pal.bg2));
  c.circle(W * 0.3, H * 0.22, W * 0.42, rad(0.5, 0.5, 0.5, withAlpha(pal.accent, 0.75), withAlpha(pal.accent, 0)), 'Glow 1');
  c.circle(W * 0.75, H * 0.3, W * 0.36, rad(0.5, 0.5, 0.5, withAlpha(pal.accent2, 0.7), withAlpha(pal.accent2, 0)), 'Glow 2');
  c.circle(W * 0.52, H * 0.2, W * 0.2, lin(150, pal.accent, pal.accent2), 'Orb');
  c.path(W * 0.52 - W * 0.31, H * 0.2 - W * 0.31, W * 0.62, W * 0.62, B.circ(W * 0.31, W * 0.31, W * 0.31) + B.circHole(W * 0.31, W * 0.31, W * 0.305), withAlpha(pal.ink, 0.5), 'Ring');
  const sp = Array.from({ length: 14 }, () => [r() * W, r() * H * 0.42, (0.3 + r() * 0.5) * u] as const);
  c.path(0, 0, W, H, sp.map(([x, y, s]) => B.circ(x, y, s)).join(''), withAlpha(pal.ink, 0.7), 'Stars');
  c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x: 8 * u, y: 0, w: W - 16 * u, size: 2.8 * u, role: 'label', name: 'Kicker', color: pal.muted, align: 'center', maxLines: 1 }) : null,
      c.text(k.head, { x: 6 * u, y: 0, w: W - 12 * u, size: 15 * u * s, role: 'head', name: 'Headline', color: pal.ink, align: 'center', lineH: 1 }),
      k.sub ? c.text(k.sub, { x: 12 * u, y: 0, w: W - 24 * u, size: 3.2 * u * s, name: 'Subheading', color: pal.muted, align: 'center' }) : null,
    ],
    { y0: H * 0.44, y1: H * 0.72, gap: (s) => [3 * u * s, 3.5 * u * s], anchor: 'middle' },
  );
  const items = (k.items ?? []).slice(0, 4);
  if (items.length) {
    c.line(8 * u, H * 0.75, W - 16 * u, withAlpha(pal.ink, 0.35), 0.12 * u, 'Rule top');
    c.fitStack((s) => [c.text(items.join('   ✦   '), { x: 8 * u, y: 0, w: W - 16 * u, size: 3.1 * u * s, role: 'head', weight: 600, name: 'Line-up', color: pal.ink, align: 'center', maxLines: 2 })], { y0: H * 0.765, y1: H * 0.83, gap: () => 0, anchor: 'middle' });
    c.line(8 * u, H * 0.845, W - 16 * u, withAlpha(pal.ink, 0.35), 0.12 * u, 'Rule bottom');
  }
  const bw = W - 16 * u, bx = 8 * u, by = H * 0.87, bh = H * 0.1;
  c.rect(bx, by, bw, bh, pal.accent, 'Info bar', { radius: 1.5 * u });
  const cells = [k.date, k.time, k.place].filter(Boolean) as string[];
  const cw = bw / cells.length;
  cells.forEach((t, i) => {
    if (i) c.rect(bx + i * cw - 0.1 * u, by + 2 * u, 0.2 * u, bh - 4 * u, withAlpha(pal.onAccent, 0.4), 'Bar divider');
    const tt = c.text(t, { x: bx + i * cw + 2 * u, y: 0, w: cw - 4 * u, size: 2.8 * u, role: 'head', weight: 700, name: `Info ${i + 1}`, color: pal.onAccent, align: 'center', maxLines: 2 });
    vcenter(tt, by + bh / 2);
  });
}

/** Tournament poster (cricket / football): diagonal band, stumps art, fixtures table, prize burst. */
export function p2PosterTournament(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 7 * u;
  c.bg(lin(170, pal.bg, pal.bg2));
  c.path(0, 0, W, H * 0.5, `M0 0L${W} 0L${W} ${H * 0.32}L0 ${H * 0.5}Z`, pal.accent, 'Diagonal band');
  c.path(0, H * 0.3, W, H * 0.24, `M0 ${H * 0.2}L${W} ${H * 0.02}L${W} ${H * 0.05}L0 ${H * 0.23}Z`, pal.accent2, 'Diagonal stripe');
  c.path(0, 0, W, H * 0.45, B.hatch(W, H * 0.45, 3 * u, 0.25 * u), withAlpha(pal.onAccent, 0.08), 'Band texture');
  const sw0 = 22 * u, sh0 = 26 * u;
  const st = B.stumps(sw0, sh0);
  const sx = W - M - sw0, sy = H * 0.05;
  c.path(sx, sy, sw0, sh0, st.stumps, pal.onAccent, 'Stumps', { opacity: 0.9 });
  c.path(sx, sy, sw0, sh0, st.ball, pal.accent2, 'Ball');
  c.path(sx, sy, sw0, sh0, st.seam, pal.onAccent, 'Ball seam');
  c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x: M, y: 0, w: W * 0.55, size: 3 * u, role: 'label', name: 'Kicker', color: pal.onAccent, maxLines: 2 }) : null,
      c.text(k.head, { x: M, y: 0, w: W - 2 * M - sw0 - 3 * u, size: 13 * u * s, role: 'head', name: 'Headline', color: pal.onAccent, lineH: 0.98 }),
    ],
    { y0: M, y1: H * 0.3, gap: () => 2.5 * u, anchor: 'top' },
  );
  // prize burst
  const R = 13 * u, cx = W - M - R, cy = H * 0.46;
  c.path(cx - R, cy - R, 2 * R, 2 * R, B.burst(2 * R, 2 * R, 28, 0.86), pal.accent2, 'Prize burst', { shadow: shadow(withAlpha('#000000', 0.25), 0, 0.6 * u, 2 * u) });
  if (k.price) { const pt = c.text(k.price, { x: cx - R * 0.72, y: 0, w: R * 1.44, size: 3.2 * u, role: 'head', name: 'Prize', color: pal.onAccent2 ?? pal.ink, align: 'center', maxLines: 3 }); vcenter(pt, cy); }
  // fixtures table
  const items = (k.items ?? []).slice(0, 5);
  const ty = H * 0.6, tw = W - 2 * M;
  if (k.sub) c.text(k.sub, { x: M, y: ty - 6 * u, w: W * 0.6, size: 2.8 * u, role: 'label', name: 'Table title', color: pal.ink, maxLines: 1 });
  const rh = Math.min(10 * u, (H - 16 * u - ty) / Math.max(items.length, 1) - 1.4 * u);
  items.forEach((it, i) => {
    const [a, b, d] = parts(it);
    const y = ty + i * (rh + 1.4 * u);
    c.rect(M, y, tw, rh, i % 2 ? pal.surface : mix(pal.surface, pal.deco, 0.5), 'Fixture row', { radius: 1 * u });
    c.rect(M, y, 1 * u, rh, pal.accent, 'Row marker');
    const ta = c.text(a ?? '', { x: M + 3 * u, y: 0, w: tw * 0.3, size: 2.8 * u, role: 'head', weight: 700, name: 'Team A', color: pal.ink, align: 'right', maxLines: 1 });
    vcenter(ta, y + rh / 2);
    c.circle(M + 3 * u + tw * 0.3 + 4 * u, y + rh / 2, 2.6 * u, pal.accent, 'VS disc');
    const vs = c.text('VS', { x: M + 3 * u + tw * 0.3 + 1.4 * u, y: 0, w: 5.2 * u, size: 1.9 * u, role: 'label', name: 'VS', color: pal.onAccent, align: 'center', maxLines: 1, minSize: 1 });
    vcenter(vs, y + rh / 2);
    const tb = c.text(b ?? '', { x: M + tw * 0.3 + 10 * u, y: 0, w: tw * 0.3, size: 2.8 * u, role: 'head', weight: 700, name: 'Team B', color: pal.ink, maxLines: 1 });
    vcenter(tb, y + rh / 2);
    if (d) { const td = c.text(d, { x: M + tw * 0.66, y: 0, w: tw * 0.32, size: 2.3 * u, name: 'Match time', color: pal.muted, align: 'right', maxLines: 1 }); vcenter(td, y + rh / 2); }
  });
  const fy = H - 12 * u;
  c.rect(0, fy, W, 12 * u, pal.ink, 'Footer');
  const ft = c.text([k.place, k.phone].filter(Boolean).join('   ·   '), { x: M, y: 0, w: W - 2 * M, size: 2.4 * u, role: 'label', name: 'Footer text', color: pal.bg, align: 'center', maxLines: 1 });
  vcenter(ft, fy + 6 * u);
}

/** Admission / coaching poster: header block, grid of course cards with icons, fee badge, contact bar + QR. */
export function p2PosterAdmission(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 6 * u;
  c.bg(pal.bg);
  const hh = H * 0.3;
  c.rect(0, 0, W, hh, lin(135, pal.accent, mix(pal.accent, '#000000', 0.3)), 'Header');
  c.path(W * 0.55, -W * 0.15, W * 0.6, W * 0.6, B.circ(W * 0.3, W * 0.3, W * 0.3) + B.circHole(W * 0.3, W * 0.3, W * 0.22), withAlpha(pal.onAccent, 0.1), 'Header ring');
  c.path(0, hh - 3 * u, W, 6 * u, B.chevrons(W, 3 * u, 24, 1.1 * u), withAlpha(pal.onAccent, 0.18), 'Chevrons', { opacity: 1 });
  c.fitStack(
    (s) => [
      k.brand ? c.text(k.brand, { x: M, y: 0, w: W * 0.7, size: 2.8 * u, role: 'label', name: 'Institution', color: pal.onAccent, maxLines: 1 }) : null,
      c.text(k.head, { x: M, y: 0, w: W * 0.72, size: 12 * u * s, role: 'head', name: 'Headline', color: pal.onAccent, lineH: 1 }),
      k.sub ? c.text(k.sub, { x: M, y: 0, w: W * 0.66, size: 3 * u * s, name: 'Subheading', color: pal.onAccent }) : null,
    ],
    { y0: M, y1: hh - 6 * u, gap: (s) => [2 * u, 2.5 * u * s], anchor: 'middle' },
  );
  if (k.off) {
    const R = 11 * u, cx = W - M - R, cy = hh - 1 * u;
    c.path(cx - R, cy - R, 2 * R, 2 * R, B.burst(2 * R, 2 * R, 24, 0.88), pal.accent2, 'Offer burst', { shadow: shadow(withAlpha('#000000', 0.3), 0, 0.5 * u, 1.5 * u) });
    const t = c.text(k.off, { x: cx - R * 0.7, y: 0, w: R * 1.4, size: 3.4 * u, role: 'head', name: 'Offer', color: pal.onAccent2 ?? pal.ink, align: 'center', maxLines: 3 });
    vcenter(t, cy);
  }
  const items = (k.items ?? []).slice(0, 6);
  const cols = 2, gap = 3 * u;
  const gy = hh + 7 * u, cw = (W - 2 * M - gap) / cols;
  const rowsN = Math.ceil(items.length / cols);
  const ch = Math.min(19 * u, (H * 0.44 - (rowsN - 1) * gap) / rowsN);
  items.forEach((it, i) => {
    const [name, det] = parts(it);
    const x = M + (i % cols) * (cw + gap), y = gy + Math.floor(i / cols) * (ch + gap);
    c.rect(x, y, cw, ch, pal.surface, 'Course card', { radius: 2 * u, shadow: shadow(withAlpha('#000000', 0.08), 0, 0.4 * u, 1.5 * u) });
    c.rect(x, y + 2 * u, 0.8 * u, ch - 4 * u, pal.accent, 'Card marker', { radius: 0.4 * u });
    const ir = 4.4 * u;
    c.circle(x + 3 * u + ir, y + ch / 2, ir, withAlpha(pal.accent, 0.14), 'Icon disc');
    c.icon(k.icons?.[i] ?? 'lucide:book-open', x + 3 * u + ir * 0.4, y + ch / 2 - ir * 0.6, ir * 1.2, pal.accent, 'Course icon');
    const tx = x + 4 * u + 2 * ir, tw = cw - (tx - x) - 2 * u;
    const g = c.fitStack(
      (s) => [
        c.text(name ?? '', { x: tx, y: 0, w: tw, size: 3 * u * s, role: 'head', weight: 700, name: 'Course', color: pal.ink, maxLines: 2 }),
        det ? c.text(det, { x: tx, y: 0, w: tw, size: 2.2 * u * s, name: 'Course detail', color: pal.muted, maxLines: 2 }) : null,
      ],
      { y0: y + 1.5 * u, y1: y + ch - 1.5 * u, gap: () => 0.6 * u, anchor: 'middle' },
    );
    void g;
  });
  const by = H - 17 * u;
  c.rect(0, by, W, 17 * u, pal.ink, 'Contact bar');
  const rows = [k.phone && { icon: 'lucide:phone', text: k.phone }, k.place && { icon: 'lucide:map-pin', text: k.place }, k.time && { icon: 'lucide:clock', text: k.time }].filter(Boolean) as { icon: string; text: string }[];
  c.fitStack((s) => [iconList(c, rows, { x: M, y: 0, w: W - 2 * M - 16 * u, size: 2.5 * u * s, color: pal.bg, iconColor: pal.accent2, gap: 1 * u }).objs], { y0: by + 2 * u, y1: H - 2 * u, gap: () => 0, anchor: 'middle' });
  c.rect(W - M - 13 * u, by + 2 * u, 13 * u, 13 * u, '#ffffff', 'QR background', { radius: 1 * u });
  qr(c, W - M - 12 * u, by + 3 * u, 11 * u, k.web ? `https://${k.web}` : 'https://example.com', '#111111', '#ffffff');
}

/** Formal notice (school / office): letterhead with emblem, notice pill, ref + date, subject, body, signature. */
export function p2Notice(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 9 * u;
  c.bg(pal.bg);
  // watermark emblem
  c.path(W / 2 - 30 * u, H * 0.42, 60 * u, 60 * u, B.guillocheRosette(60 * u, 60 * u, 3, 16), { t: 'none' }, 'Watermark', { stroke: { c: withAlpha(pal.accent, 0.12), w: 0.25 * u } });
  c.rect(0, 0, W, 2 * u, pal.accent, 'Top bar');
  const er = 7 * u;
  c.circle(M + er, 7 * u + er, er, pal.accent, 'Emblem');
  c.circle(M + er, 7 * u + er, er - 0.9 * u, { t: 'none' }, 'Emblem ring', { stroke: { c: pal.onAccent, w: 0.25 * u } });
  c.icon(k.icon ?? 'lucide:school', M + er * 0.45, 7 * u + er * 0.45, er * 1.1, pal.onAccent, 'Emblem icon');
  const hx = M + 2 * er + 4 * u, hw = W - hx - M;
  const lh = c.fitStack(
    (s) => [
      c.text(k.brand ?? '', { x: hx, y: 0, w: hw, size: 5 * u * s, role: 'head', name: 'Institution', color: pal.ink, maxLines: 2 }),
      k.place ? c.text(k.place, { x: hx, y: 0, w: hw, size: 2.2 * u, name: 'Address', color: pal.muted, maxLines: 2 }) : null,
      [k.phone, k.email, k.web].some(Boolean) ? c.text([k.phone, k.email, k.web].filter(Boolean).join('  ·  '), { x: hx, y: 0, w: hw, size: 2 * u, name: 'Contact', color: pal.muted, maxLines: 2 }) : null,
    ],
    { y0: 6 * u, y1: 7 * u + 2 * er + 3 * u, gap: () => 0.8 * u, anchor: 'middle' },
  );
  let y = Math.max(lh.bottom, 7 * u + 2 * er) + 3 * u;
  c.rect(M, y, W - 2 * M, 0.5 * u, pal.accent, 'Rule thick');
  c.rect(M, y + 1 * u, W - 2 * M, 0.15 * u, pal.accent, 'Rule thin');
  y += 5 * u;
  const [pr] = pill(c, k.kicker ?? 'NOTICE', { x: W / 2, y, size: 3.4 * u, bg: pal.accent, color: pal.onAccent, anchor: 'center', role: 'head', padX: 5 * u, padY: 1.2 * u });
  y = pr.y + pr.h + 4 * u;
  if (k.note) c.text(k.note, { x: M, y, w: (W - 2 * M) * 0.6, size: 2.3 * u, name: 'Reference', color: pal.ink, maxLines: 1 });
  if (k.date) c.text(k.date, { x: W / 2, y, w: W / 2 - M, size: 2.3 * u, name: 'Date', color: pal.ink, align: 'right', maxLines: 1 });
  y += 6 * u;
  const subj = c.text(k.head, { x: M, y, w: W - 2 * M, size: 3.8 * u, role: 'head', weight: 700, name: 'Subject', color: pal.ink, maxLines: 3 });
  y = subj.y + subj.h + 3 * u;
  const end = H - 34 * u;
  const body = c.fitStack(
    (s) => [
      k.sub ? c.text(k.sub, { x: M, y: 0, w: W - 2 * M, size: 3.2 * u * s, name: 'Body', color: pal.ink, lineH: 1.7 }) : null,
      ...(k.items ?? []).slice(0, 6).map((it, i) => {
        const n = c.text(`${i + 1}.`, { x: M + 2 * u, y: 0, w: 5 * u, size: 3.2 * u * s, role: 'head', weight: 700, name: 'Point number', color: pal.accent, maxLines: 1 });
        const t = c.text(it, { x: M + 7 * u, y: 0, w: W - 2 * M - 7 * u, size: 3.2 * u * s, name: 'Point', color: pal.ink, lineH: 1.6 });
        return [n, t];
      }),
      k.body ? c.text(k.body, { x: M, y: 0, w: W - 2 * M, size: 3.2 * u * s, name: 'Closing', color: pal.ink, lineH: 1.7 }) : null,
    ],
    { y0: y, y1: end, gap: (s) => [5 * u * s, ...(k.items ?? []).slice(0, 6).map((_, i, a) => (i === a.length - 1 ? 5 * u * s : 2.6 * u * s))], anchor: 'top' },
  );
  void body;
  const sx = W - M - 42 * u, sy = H - 24 * u;
  c.line(sx, sy, 42 * u, pal.ink, 0.12 * u, 'Signature line');
  c.text(k.name ?? '', { x: sx, y: sy + 1.5 * u, w: 42 * u, size: 2.5 * u, role: 'head', weight: 700, name: 'Signatory', color: pal.ink, align: 'center', maxLines: 1 });
  if (k.role) c.text(k.role, { x: sx, y: sy + 5.5 * u, w: 42 * u, size: 2.2 * u, name: 'Signatory role', color: pal.muted, align: 'center', maxLines: 2 });
  c.rect(0, H - 2 * u, W, 2 * u, pal.accent, 'Bottom bar');
}

/** Menu card: ornate header, sections (items starting with '#') in two columns with prices, hours footer. */
export function p2MenuBoard(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 7 * u;
  c.bg(lin(180, pal.bg, pal.bg2));
  c.path(3 * u, 3 * u, W - 6 * u, H - 6 * u, B.frameD2(W - 6 * u, H - 6 * u, 0.3 * u), pal.accent, 'Frame');
  ([[0, 0, false, false], [1, 0, true, false], [0, 1, false, true], [1, 1, true, true]] as const).forEach(([fx, fy, a, b], i) =>
    c.path(fx ? W - 4.5 * u - 12 * u : 4.5 * u, fy ? H - 4.5 * u - 12 * u : 4.5 * u, 12 * u, 12 * u, B.cornerBracket(12 * u, 12 * u), { t: 'none' }, `Corner ${i + 1}`, { flipX: a, flipY: b, stroke: { c: pal.accent, w: 0.35 * u, cap: 'round' } }),
  );
  const top = c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x: M * 2, y: 0, w: W - 4 * M, size: 2.6 * u, role: 'label', name: 'Brand', color: pal.accent, align: 'center', maxLines: 1 }) : null,
      c.text(k.head, { x: M * 2, y: 0, w: W - 4 * M, size: 11 * u * s, role: 'script', name: 'Headline', color: pal.ink, align: 'center', maxLines: 2 }),
      k.sub ? c.text(k.sub, { x: M * 2, y: 0, w: W - 4 * M, size: 2.5 * u, name: 'Tagline', color: pal.muted, align: 'center', maxLines: 2 }) : null,
    ],
    { y0: 10 * u, y1: H * 0.24, gap: () => 1.5 * u, anchor: 'middle' },
  );
  c.path(W / 2 - 14 * u, top.bottom + 1.5 * u, 28 * u, 3 * u, B.starBand(28 * u, 3 * u, 5), pal.accent, 'Divider ornament');
  // sections
  const all = k.items ?? [];
  const secs: { title: string; rows: string[] }[] = [];
  for (const it of all) if (it.startsWith('#')) secs.push({ title: it.slice(1), rows: [] }); else secs.at(-1)?.rows.push(it);
  const colW = (W - 2 * M - 5 * u) / 2;
  const y0 = top.bottom + 8 * u, y1 = H - 15 * u;
  const total = secs.reduce((a, x) => a + x.rows.length + 1.5, 0);
  let acc = 0, half = secs.length;
  for (let i = 0; i < secs.length; i++) { acc += secs[i]!.rows.length + 1.5; if (acc >= total / 2) { half = i + 1; break; } }
  if (half >= secs.length && secs.length > 1) half = secs.length - 1;
  [secs.slice(0, half), secs.slice(half)].forEach((col, ci) => {
    const x = M + 1 * u + ci * (colW + 5 * u);
    const g = c.fitStack(
      (s) =>
        col.flatMap((sec) => [
          [c.text(sec.title, { x, y: 0, w: colW, size: 4.6 * u * s, role: 'head', name: 'Section', color: pal.accent, maxLines: 1 })],
          ...sec.rows.map((rw) => {
            const [name, price, desc] = parts(rw);
            const pt = c.text(price ?? '', { x: x + colW - 14 * u, y: 0, w: 14 * u, size: 3.3 * u * s, role: 'head', weight: 700, name: 'Price', color: pal.ink, align: 'right', maxLines: 1 });
            const nt = c.text(name ?? '', { x, y: 0, w: colW - 15 * u, size: 3.3 * u * s, role: 'head', weight: 600, name: 'Item', color: pal.ink, maxLines: 2 });
            const out = [pt, nt];
            if (desc) { const dt = c.text(desc, { x, y: nt.h + 0.3 * u, w: colW - 15 * u, size: 2.4 * u * s, name: 'Item note', color: pal.muted, maxLines: 2 }); out.push(dt); }
            return out;
          }),
        ]),
      { y0, y1, gap: (s) => col.flatMap((sec) => [2.4 * u * s, ...sec.rows.map(() => 2.6 * u * s).slice(0, -1), 6 * u * s]), anchor: 'top' },
    );
    void g;
  });
  c.rect(W / 2 - 0.08 * u, y0, 0.16 * u, y1 - y0 - 4 * u, withAlpha(pal.accent, 0.4), 'Column divider');
  const foot = [k.time, k.phone, k.place].filter(Boolean).join('   ·   ');
  if (foot) c.text(foot, { x: M * 1.5, y: H - 12 * u, w: W - 3 * M, size: 2.2 * u, name: 'Footer', color: pal.muted, align: 'center', maxLines: 2 });
}

/** Price board / rate chart: header, table with labelled columns and zebra rows, note + footer strip. */
export function p2PriceTable(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 6 * u;
  c.bg(pal.bg);
  const hh = H * 0.2;
  c.rect(0, 0, W, hh, pal.accent, 'Header');
  c.path(0, 0, W, hh, B.hatch(W, hh, 3.2 * u, 0.3 * u), withAlpha(pal.onAccent, 0.08), 'Header texture');
  c.rect(0, hh, W, 1.2 * u, pal.accent2, 'Header line');
  const ic = 13 * u;
  c.rect(W - M - ic, (hh - ic) / 2, ic, ic, withAlpha(pal.onAccent, 0.16), 'Icon tile', { radius: 2.5 * u });
  c.icon(k.icon ?? 'lucide:smartphone', W - M - ic * 0.8, (hh - ic) / 2 + ic * 0.2, ic * 0.6, pal.onAccent, 'Header icon');
  c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x: M, y: 0, w: W - 3 * M - ic, size: 2.6 * u, role: 'label', name: 'Kicker', color: pal.onAccent, maxLines: 1 }) : null,
      c.text(k.head, { x: M, y: 0, w: W - 3 * M - ic, size: 8 * u * s, role: 'head', name: 'Headline', color: pal.onAccent, maxLines: 2 }),
    ],
    { y0: 3 * u, y1: hh - 3 * u, gap: () => 1.2 * u, anchor: 'middle' },
  );
  const L = k.labels ?? {};
  const cols = [L.c1 ?? 'Service', L.c2 ?? 'Rate', L.c3].filter(Boolean) as string[];
  const fr = cols.length === 3 ? [0.5, 0.25, 0.25] : [0.65, 0.35];
  const tx = M, tw = W - 2 * M;
  let y = hh + 6 * u;
  if (k.sub) { const st = c.text(k.sub, { x: M, y: y - 1 * u, w: tw, size: 2.5 * u, name: 'Intro', color: pal.muted, maxLines: 2 }); y = st.y + st.h + 2.5 * u; }
  const thh = 7 * u;
  c.rect(tx, y, tw, thh, pal.ink, 'Table head', { radius: 1 * u });
  let x = tx;
  cols.forEach((t, i) => {
    const cw = tw * fr[i]!;
    const tt = c.text(t, { x: x + 2.5 * u, y: 0, w: cw - 5 * u, size: 2.3 * u, role: 'label', name: `Column ${i + 1}`, color: pal.bg, align: i ? 'right' : 'left', maxLines: 1 });
    vcenter(tt, y + thh / 2);
    x += cw;
  });
  y += thh + 0.8 * u;
  const rows = (k.items ?? []).slice(0, 12);
  const avail = H - 14 * u - y - (k.note ? 10 * u : 2 * u);
  const rh = Math.min(10 * u, avail / Math.max(rows.length, 1));
  rows.forEach((rw, i) => {
    const cells = parts(rw);
    const ry = y + i * rh;
    if (i % 2 === 0) c.rect(tx, ry, tw, rh, pal.surface, 'Row shade', { radius: 0.8 * u });
    let xx = tx;
    cells.slice(0, cols.length).forEach((t, j) => {
      const cw = tw * fr[j]!;
      const tt = c.text(t, { x: xx + 2.5 * u, y: 0, w: cw - 5 * u, size: 2.9 * u, role: j ? 'head' : 'body', weight: j ? 700 : 400, name: j ? `Rate ${j}` : 'Service', color: j === 1 ? pal.accent : pal.ink, align: j ? 'right' : 'left', maxLines: 1 });
      vcenter(tt, ry + rh / 2);
      xx += cw;
    });
  });
  y += rows.length * rh + 2.5 * u;
  if (k.note) { c.icon('lucide:info', M, y + 0.2 * u, 3 * u, pal.accent, 'Note icon'); c.text(k.note, { x: M + 4.5 * u, y, w: tw - 4.5 * u, size: 2.3 * u, name: 'Note', color: pal.muted, maxLines: 3 }); }
  const fy = H - 12 * u;
  c.rect(0, fy, W, 12 * u, pal.ink, 'Footer');
  const ft = c.text([k.brand, k.phone, k.place].filter(Boolean).join('   ·   '), { x: M, y: 0, w: W - 2 * M, size: 2.5 * u, role: 'label', name: 'Footer text', color: pal.bg, align: 'center', maxLines: 1 });
  vcenter(ft, fy + 6 * u);
}

/** Hero flyer: big layered circle with icon, headline over left, feature checklist, price burst, CTA bar. */
export function p2FlyerHero(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 7 * u;
  c.bg(rad(0.8, 0.2, 1.1, pal.surface, pal.bg));
  const R = W * 0.29, cx = W * 0.82, cy = H * 0.19;
  c.circle(cx, cy, R * 1.25, withAlpha(pal.accent, 0.08), 'Halo outer');
  c.circle(cx, cy, R * 1.1, withAlpha(pal.accent, 0.12), 'Halo inner');
  c.circle(cx, cy, R, lin(140, pal.accent, mix(pal.accent, '#000000', 0.25)), 'Hero circle');
  c.path(cx - R * 0.95, cy - R * 0.95, R * 1.9, R * 1.9, B.arcs(R * 1.9, R * 1.9, 5, 0.6 * u), withAlpha(pal.onAccent, 0.12), 'Arcs');
  c.icon(k.icon ?? 'lucide:house', cx - R * 0.42, cy - R * 0.42, R * 0.84, pal.onAccent, 'Hero icon');
  c.path(-6 * u, H * 0.52, 30 * u, 30 * u, B.starLattice(30 * u, 30 * u, 7.5 * u, 0.25 * u), withAlpha(pal.accent2, 0.5), 'Pattern');
  c.fitStack(
    (s) => [
      k.kicker ? pill(c, k.kicker, { x: M, y: 0, size: 2.4 * u, bg: pal.accent2, color: pal.onAccent2 ?? pal.ink, maxW: W * 0.4 }) : null,
      c.text(k.head, { x: M, y: 0, w: W * 0.47, size: 9 * u * s, role: 'head', name: 'Headline', color: pal.ink }),
    ],
    { y0: M + 2 * u, y1: H * 0.46, gap: () => 3 * u, anchor: 'bottom' },
  );
  const items = (k.items ?? []).slice(0, 6);
  c.fitStack(
    (s) => [
      k.sub ? c.text(k.sub, { x: M, y: 0, w: W - 2 * M - 26 * u, size: 2.9 * u * s, name: 'Intro', color: pal.muted }) : null,
      iconList(c, items.map((t, i) => ({ icon: k.icons?.[i] ?? 'lucide:circle-check', text: t })), { x: M, y: 0, w: W - 2 * M - 26 * u, size: 2.9 * u * s, color: pal.ink, iconColor: pal.accent, gap: 1.6 * u * s }).objs,
    ],
    { y0: H * 0.5, y1: H - 22 * u, gap: (s) => [3.5 * u * s], anchor: 'top' },
  );
  if (k.price) {
    const PR = 11 * u, px = W - M - PR, py = H * 0.62;
    c.path(px - PR, py - PR, 2 * PR, 2 * PR, B.lobes(2 * PR, 2 * PR, 12), pal.accent2, 'Price badge');
    const g = c.fitStack(
      (s) => [
        k.old ? c.text(k.old, { x: px - PR * 0.7, y: 0, w: PR * 1.4, size: 2.2 * u, name: 'Price label', color: pal.onAccent2 ?? pal.ink, align: 'center', maxLines: 1 }) : null,
        c.text(k.price!, { x: px - PR * 0.75, y: 0, w: PR * 1.5, size: 4.6 * u * s, role: 'num', name: 'Price', color: pal.onAccent2 ?? pal.ink, align: 'center', maxLines: 2 }),
      ],
      { y0: py - PR * 0.7, y1: py + PR * 0.7, gap: () => 0.4 * u, anchor: 'middle' },
    );
    void g;
  }
  const by = H - 15 * u;
  c.rect(M * 0.6, by, W - 1.2 * M, 11 * u, pal.ink, 'CTA bar', { radius: 5.5 * u });
  if (k.cta) { const t = c.text(k.cta, { x: M * 0.6 + 4 * u, y: 0, w: W * 0.4, size: 2.6 * u, role: 'label', name: 'CTA', color: pal.accent2, maxLines: 1 }); vcenter(t, by + 5.5 * u); }
  const ct = c.text([k.phone, k.web].filter(Boolean).join('  ·  '), { x: W * 0.42, y: 0, w: W * 0.58 - M * 0.6 - 4 * u, size: 2.5 * u, role: 'head', weight: 600, name: 'Contact', color: pal.bg, align: 'right', maxLines: 1 });
  vcenter(ct, by + 5.5 * u);
}

/** Steps flyer: header band, three numbered steps / features with big numerals, testimonial or note, footer. */
export function p2FlyerSteps(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 7 * u;
  c.bg(pal.bg);
  c.rect(0, 0, W, H * 0.34, pal.ink, 'Header');
  c.path(W * 0.5, 0, W * 0.5, H * 0.34, B.hatch(W * 0.5, H * 0.34, 2.6 * u, 0.25 * u), withAlpha(pal.bg, 0.08), 'Header texture');
  c.circle(W * 0.9, H * 0.08, 10 * u, pal.accent, 'Accent dot');
  c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x: M, y: 0, w: W - 2 * M, size: 2.6 * u, role: 'label', name: 'Kicker', color: pal.dark ? pal.bg : pal.accent2, maxLines: 1 }) : null,
      c.text(k.head, { x: M, y: 0, w: W * 0.8, size: 10 * u * s, role: 'head', name: 'Headline', color: pal.bg }),
      k.sub ? c.text(k.sub, { x: M, y: 0, w: W * 0.75, size: 2.8 * u * s, name: 'Subheading', color: mix(pal.bg, pal.ink, 0.2) }) : null,
    ],
    { y0: M, y1: H * 0.34 - 5 * u, gap: (s) => [2 * u, 3 * u * s], anchor: 'middle' },
  );
  const items = (k.items ?? []).slice(0, 4);
  const y0 = H * 0.34 + 6 * u, y1 = H - 20 * u;
  const step = (y1 - y0) / Math.max(items.length, 1);
  items.forEach((it, i) => {
    const [t, d] = parts(it);
    const y = y0 + i * step;
    c.text(String(i + 1).padStart(2, '0'), { x: M, y: y - 1 * u, w: 18 * u, size: 11 * u, role: 'num', name: 'Step number', color: pal.accent, maxLines: 1, lineH: 1 });
    if (i < items.length - 1) c.rect(M + 7 * u, y + 13 * u, 0.3 * u, step - 15 * u, withAlpha(pal.accent, 0.4), 'Step line');
    c.fitStack(
      (s) => [
        c.text(t ?? '', { x: M + 21 * u, y: 0, w: W - 2 * M - 21 * u, size: 3.4 * u * s, role: 'head', weight: 700, name: 'Step title', color: pal.ink, maxLines: 2 }),
        d ? c.text(d, { x: M + 21 * u, y: 0, w: W - 2 * M - 21 * u, size: 2.5 * u * s, name: 'Step text', color: pal.muted, maxLines: 3 }) : null,
      ],
      { y0: y, y1: y + step - 3 * u, gap: () => 1 * u, anchor: 'top' },
    );
  });
  const fy = H - 15 * u;
  c.rect(M * 0.6, fy, W - 1.2 * M, 11 * u, pal.accent, 'Footer', { radius: 2 * u });
  const ft = c.text([k.cta, k.phone, k.web].filter(Boolean).join('   ·   '), { x: M, y: 0, w: W - 2 * M, size: 2.6 * u, role: 'head', weight: 700, name: 'Footer text', color: pal.onAccent, align: 'center', maxLines: 1 });
  vcenter(ft, fy + 5.5 * u);
}

void detailRows;
