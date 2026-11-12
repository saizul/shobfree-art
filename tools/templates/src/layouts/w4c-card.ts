/**
 * W4-C business cards (front + back). Card presets: 89 x 51 mm / 85 x 55 mm at 300 dpi (u = 1 % of the height).
 * Print minimum text is 7.5 pt (~5.2 u), so cards carry few, large lines.
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { qr } from './print2-kit.ts';
import { P, bottom, brandCol, contactList, contacts, disc, dotsD, ellPts, hatchD, hole, initials, lin, lockup, logo, mix, onColor, paper, pp, readable, ringsD, tag, vc, withAlpha } from './w4c-kit.ts';

const S = (c: Ctx) => c.minFont * 1.04; // contact text size
const kindOf = (k: Copy) => (k.labels?.mark as 'circle' | 'square' | 'hex' | 'diamond' | 'ring' | 'leaf' | undefined) ?? 'circle';

function nameBlock(c: Ctx, k: Copy, x: number, w: number, y0: number, y1: number, ink: string, muted: string, align: 'left' | 'center' = 'left', anchor: 'top' | 'middle' | 'bottom' = 'top', big = 10.5, lines = 1) {
  const u = c.u;
  return c.fitStack((s) => [
    c.text(k.name ?? '', { x, y: 0, w, size: big * u * s, role: 'head', name: 'Name', color: ink, maxLines: lines, align }),
    k.role ? c.text(k.role, { x, y: 0, w, size: S(c), role: 'label', name: 'Role', color: muted, maxLines: 2, align }) : null,
  ], { y0, y1, gap: () => 1.6 * u, anchor });
}

/** Split card: colour panel with logo + brand on the left, name and contacts on white. Back: brand on colour with hatch. */
export function w4cCardSplit(c: Ctx, k: Copy) {
  const { W, H, u } = c;
  const pal = c.pal, pp2 = paper(pal), band = brandCol(pal), onB = onColor(band);
  c.bg('#ffffff');
  const pw = W * 0.36;
  c.rect(0, 0, pw, H, band, 'Colour panel');
  c.path(0, 0, pw, H, hatchD(pw, H, 7 * u, 0.5 * u), withAlpha(onB, 0.08), 'Panel hatch');
  const ls = 24 * u;
  logo(c, pw / 2 - ls / 2, H * 0.26, ls, { kind: kindOf(k), bg: onB, fg: band, icon: k.icon, text: k.icon ? undefined : initials(k.brand ?? '') });
  c.text(k.brand ?? '', { x: 5 * u, y: H * 0.26 + ls + 4 * u, w: pw - 10 * u, size: S(c), role: 'label', name: 'Brand', color: onB, align: 'center', maxLines: 2 });
  const x = pw + 9 * u, w = W - x - 7 * u;
  const nb = nameBlock(c, k, x, w, 9 * u, H * 0.42, pp2.ink, readable(pp2.accent, '#ffffff'), 'left', 'bottom');
  c.rect(x, nb.bottom + 4 * u, 12 * u, 0.9 * u, pal.accent2, 'Accent rule');
  contactList(c, contacts(k, false).slice(0, 3), x, nb.bottom + 9 * u, w, S(c), pp2.ink, readable(pp2.accent, '#ffffff', 3));
  c.newPage('Back', band);
  c.path(0, 0, W, H, hatchD(W, H, 9 * u, 0.5 * u), withAlpha(onB, 0.07), 'Back hatch');
  c.fitStack((s) => [
    logo(c, W / 2 - 11 * u, 0, 22 * u, { kind: kindOf(k), bg: onB, fg: band, icon: k.icon, text: k.icon ? undefined : initials(k.brand ?? '') }),
    c.text(k.brand ?? '', { x: W * 0.12, y: 0, w: W * 0.76, size: 11 * u * s, role: 'head', name: 'Brand', color: onB, align: 'center', maxLines: 1 }),
    k.sub ? c.text(k.sub, { x: W * 0.12, y: 0, w: W * 0.76, size: S(c), name: 'Tagline', color: onB, align: 'center', maxLines: 1 }) : null,
  ], { y0: 10 * u, y1: H - 10 * u, gap: () => 3 * u, anchor: 'middle' });
}

/** Corner card: stacked triangles in the top-right corner holding the logo; name top-left, contacts bottom-left.
 * Back: dark with centred lockup and a mirrored triangle. */
export function w4cCardCorner(c: Ctx, k: Copy) {
  const { W, H, u } = c;
  const pal = c.pal, pp2 = paper(pal);
  c.bg(pal.dark ? '#ffffff' : pal.bg);
  const ink = pal.dark ? pp2.ink : pal.ink, muted = pal.dark ? pp2.muted : pal.muted;
  const band = brandCol(pal);
  const t1 = H * 0.78;
  c.path(W - t1 * 1.15, 0, t1 * 1.15, t1, pp([[0, 0], [t1 * 1.15, 0], [t1 * 1.15, t1]]), band, 'Corner triangle');
  c.path(W - t1 * 0.62, 0, t1 * 0.62, t1 * 0.54, pp([[0, 0], [t1 * 0.62, 0], [t1 * 0.62, t1 * 0.54]]), pal.accent2, 'Corner triangle small');
  const ls = 15 * u;
  logo(c, W - ls - 7 * u, 7 * u, ls, { kind: kindOf(k), bg: onColor(pal.accent2), fg: pal.accent2, icon: k.icon, text: k.icon ? undefined : initials(k.brand ?? '') });
  const x = 8 * u, w = W * 0.47;
  nameBlock(c, k, x, w, 9 * u, H * 0.42, ink, readable(band, pal.dark ? '#ffffff' : pal.bg), 'left', 'top');
  const rows = contacts(k, false).slice(0, 3);
  const g = contactList(c, rows, x, 0, W * 0.62, S(c), ink, readable(band, pal.dark ? '#ffffff' : pal.bg, 3));
  const b = bottom(g), top = Math.min(...g.map((o) => o.y));
  for (const o of g) o.y = Math.round((o.y + (H - 8 * u - b)) * 100) / 100;
  void top; void muted;
  c.newPage('Back', pal.dark ? pal.bg : pal.ink);
  const bg2 = pal.dark ? pal.bg : pal.ink, on2 = onColor(bg2);
  c.path(0, H - t1 * 0.8, t1 * 0.92, t1 * 0.8, pp([[0, 0], [t1 * 0.92, t1 * 0.8], [0, t1 * 0.8]]), pal.dark ? pal.accent : pal.accent, 'Back triangle');
  const lk = lockup(c, k, 0, 0, 20 * u, { ink: on2, muted: withAlpha(on2, 0.8), markBg: pal.accent2, markFg: onColor(pal.accent2), kind: kindOf(k), maxW: W * 0.62, tagline: k.sub });
  const bb = { x: Math.min(...lk.map((o) => o.x)), w: 0 };
  void bb;
  const lx = W * 0.3, ly = H / 2 - 10 * u;
  for (const o of lk) { o.x = Math.round((o.x + lx) * 100) / 100; o.y = Math.round((o.y + ly) * 100) / 100; }
}

/** Classic centred card with inset frame: front = logo, brand, tagline; back = name, role, rule, contacts centred. */
export function w4cCardCenter(c: Ctx, k: Copy) {
  const { W, H, u } = c;
  const pal = c.pal;
  const bg = pal.bg, ink = pal.ink, acc = readable(pal.accent, bg, 3);
  c.bg(bg);
  const fr = (inset: number, t: number) => c.rect(inset, inset, W - 2 * inset, H - 2 * inset, { t: 'none' }, 'Frame', { stroke: { c: withAlpha(acc, 0.7), w: t } });
  fr(4.5 * u, 0.35 * u); fr(6 * u, 0.15 * u);
  c.fitStack((s) => [
    logo(c, W / 2 - 10 * u, 0, 20 * u, { kind: kindOf(k), bg: acc, fg: onColor(acc), icon: k.icon, text: k.icon ? undefined : initials(k.brand ?? '') }),
    c.text(k.brand ?? '', { x: W * 0.12, y: 0, w: W * 0.76, size: 10 * u * s, role: 'head', name: 'Brand', color: ink, align: 'center', maxLines: 1 }),
    k.sub ? c.text(k.sub, { x: W * 0.12, y: 0, w: W * 0.76, size: S(c), role: 'label', name: 'Tagline', color: pal.muted, align: 'center', maxLines: 2 }) : null,
  ], { y0: 12 * u, y1: H - 12 * u, gap: () => 3 * u, anchor: 'middle' });
  c.newPage('Back', pal.dark ? pal.bg2 : '#ffffff');
  const bg2 = pal.dark ? pal.bg2 : '#ffffff', ink2 = pal.dark ? pal.ink : paper(pal).ink;
  const acc2 = readable(pal.accent, bg2, 3);
  const top = nameBlock(c, k, W * 0.1, W * 0.8, 10 * u, H * 0.44, ink2, acc2, 'center', 'bottom', 9.5);
  c.rect(W / 2 - 8 * u, top.bottom + 3.5 * u, 16 * u, 0.5 * u, acc2, 'Divider');
  c.path(W / 2 - 1.4 * u, top.bottom + 2.35 * u, 2.8 * u, 2.8 * u, pp([[1.4 * u, 0], [2.8 * u, 1.4 * u], [1.4 * u, 2.8 * u], [0, 1.4 * u]]), acc2, 'Divider diamond');
  const rows = contacts(k).slice(0, 3);
  const line1 = [rows[0]?.text, rows[1]?.text].filter(Boolean).join('   ·   ');
  const t1 = c.text(line1, { x: W * 0.06, y: top.bottom + 8 * u, w: W * 0.88, size: S(c), name: 'Contact', color: ink2, align: 'center', maxLines: 1 });
  if (rows[2]) c.text(rows[2].text, { x: W * 0.06, y: t1.y + t1.h + 1.2 * u, w: W * 0.88, size: S(c), name: 'Contact', color: pal.dark ? pal.muted : paper(pal).muted, align: 'center', maxLines: 1 });
}

/** Band card: name large, role, diagonal bands at the right edge, colour footer band with web. Back: QR + scan text. */
export function w4cCardBands(c: Ctx, k: Copy) {
  const { W, H, u } = c;
  const pal = c.pal, pp2 = paper(pal), band = brandCol(pal), onB = onColor(band);
  c.bg('#ffffff');
  const fh = 17 * u;
  c.rect(0, H - fh, W, fh, band, 'Footer band');
  const bw = 7 * u;
  [pal.accent2, band, mix(band, '#ffffff', 0.35)].forEach((col, i) => {
    const x0 = W - 30 * u + i * (bw + 2.5 * u);
    c.path(x0, 0, bw + H * 0.35, H - fh, pp([[H * 0.35, 0], [H * 0.35 + bw, 0], [bw, H - fh], [0, H - fh]]), col, 'Diagonal band');
  });
  const x = 8 * u, w = W * 0.56;
  lockup(c, k, x, 7 * u, 9 * u, { ink: pp2.ink, muted: pp2.muted, markBg: band, markFg: onB, kind: kindOf(k), maxW: w });
  const nb = nameBlock(c, k, x, w, 22 * u, H - fh - 5 * u, pp2.ink, readable(pal.accent, '#ffffff'), 'left', 'middle', 9.5);
  void nb;
  const rows = contacts(k, false);
  const web = rows.find((r) => r.icon === 'lucide:globe') ?? rows[0];
  const ph = rows.find((r) => r.icon === 'lucide:phone');
  if (ph) { const t = c.text(ph.text, { x, y: 0, w: W * 0.45, size: S(c), name: 'Phone', color: onB, maxLines: 1 }); vc(t, H - fh / 2); }
  if (web && web !== ph) { const t = c.text(web.text, { x: W * 0.48, y: 0, w: W * 0.45, size: S(c), name: 'Website', color: onB, align: 'right', maxLines: 1 }); vc(t, H - fh / 2); }
  c.newPage('Back', band);
  c.path(0, 0, W, H, dotsD(W, H, 6 * u, 0.5 * u), withAlpha(onB, 0.12), 'Dot grid');
  const qs = 46 * u;
  c.rect(W - qs - 14 * u, H / 2 - qs / 2 - 3 * u, qs + 6 * u, qs + 6 * u, '#ffffff', 'QR card', { radius: 3 * u });
  qr(c, W - qs - 11 * u, H / 2 - qs / 2, qs, `https://${(web?.text ?? 'example.com').replace(/^https?:\/\//, '')}`, '#111111', '#ffffff');
  c.fitStack((s) => [
    c.text(k.brand ?? '', { x: 9 * u, y: 0, w: W * 0.48, size: 9 * u * s, role: 'head', name: 'Brand', color: onB, maxLines: 2 }),
    c.text(k.labels?.scan ?? 'Scan to save my contact', { x: 9 * u, y: 0, w: W * 0.48, size: S(c), name: 'Scan note', color: onB, maxLines: 2 }),
  ], { y0: 10 * u, y1: H - 10 * u, gap: () => 3 * u, anchor: 'middle' });
}

/** Monogram card: oversized outlined initials bleeding off the right; name + contacts left. Back: colour + initials badge. */
export function w4cCardMono(c: Ctx, k: Copy) {
  const { W, H, u } = c;
  const pal = c.pal;
  const bg = pal.dark ? pal.bg : '#ffffff', ink = pal.dark ? pal.ink : paper(pal).ink, muted = pal.dark ? pal.muted : paper(pal).muted;
  const acc = readable(pal.dark ? pal.accent : pal.accent, bg, 3);
  c.bg(bg);
  const ini = initials(k.name ?? k.brand ?? '');
  const m = c.text(ini.slice(0, 1), { x: W * 0.56, y: 0, w: W * 0.42, size: 74 * u, role: 'head', name: 'Monogram', color: acc, maxLines: 1, lineH: 0.9, minSize: 1, extra: { hollow: true, stroke: { c: withAlpha(acc, 0.55), w: 0.5 * u } } });
  vc(m, H * 0.5);
  c.overlapOk.add(m.id);
  const x = 8 * u, w = W * 0.56;
  c.rect(x, 9 * u, 1.2 * u, 30 * u, acc, 'Name bar');
  nameBlock(c, k, x + 4.5 * u, w - 4.5 * u, 7 * u, 42 * u, ink, muted, 'left', 'middle', 9);
  contactList(c, contacts(k, false).slice(0, 3), x, H * 0.5, w, S(c), ink, acc);
  c.newPage('Back', pal.dark ? pal.bg2 : brandCol(pal));
  const b2 = pal.dark ? pal.bg2 : brandCol(pal), on2 = onColor(b2);
  c.path(W / 2 - 40 * u, H / 2 - 40 * u, 80 * u, 80 * u, ringsD(80 * u, 4, 0.25 * u), withAlpha(on2, 0.18), 'Rings');
  c.circle(W / 2, H * 0.42, 15 * u, on2, 'Badge');
  vc(c.text(ini, { x: W / 2 - 13 * u, y: 0, w: 26 * u, size: 11 * u, role: 'head', name: 'Badge initials', color: b2, align: 'center', maxLines: 1 }), H * 0.42);
  c.text(k.brand ?? k.name ?? '', { x: W * 0.15, y: H * 0.42 + 19 * u, w: W * 0.7, size: S(c) * 1.1, role: 'label', name: 'Brand', color: on2, align: 'center', maxLines: 1 });
}

/** Photo card: photo on the right half (CC0), name and contacts left. Back: palette colour, brand + three services. */
export function w4cCardPhoto(c: Ctx, k: Copy) {
  const { W, H, u } = c;
  const pal = c.pal;
  const bg = pal.dark ? pal.bg : pal.bg, ink = pal.ink;
  c.bg(bg);
  const pw = W * 0.37;
  c.photo(W - pw, 0, pw, H, 'none', undefined, {}, k.labels?.photo);
  c.rect(W - pw - 1.2 * u, 0, 1.2 * u, H, pal.accent, 'Photo edge');
  const x = 8 * u, w = W - pw - 15 * u;
  lockup(c, k, x, 7 * u, 8.5 * u, { ink, muted: pal.muted, markBg: pal.accent, markFg: pal.onAccent, kind: kindOf(k), maxW: w });
  const nb = nameBlock(c, k, x, w, 21 * u, H * 0.52, ink, readable(pal.accent, bg), 'left', 'middle', 8.5);
  contactList(c, contacts(k, false).slice(0, 3), x, nb.bottom + 4 * u, w, S(c), ink, readable(pal.accent, bg, 3));
  c.newPage('Back', pal.accent);
  const on2 = pal.onAccent;
  c.path(W - 50 * u, -20 * u, 70 * u, 70 * u, ringsD(70 * u, 3, 0.3 * u), withAlpha(on2, 0.2), 'Rings');
  const items = k.items?.length ? k.items : [];
  c.fitStack((s) => [
    c.text(k.brand ?? '', { x: 9 * u, y: 0, w: W * 0.8, size: 11 * u * s, role: 'head', name: 'Brand', color: on2, maxLines: 1 }),
    c.text(items.slice(0, 3).join('  ·  ') || (k.sub ?? ''), { x: 9 * u, y: 0, w: W * 0.82, size: S(c), role: 'label', name: 'Services', color: on2, maxLines: 2 }),
  ], { y0: 10 * u, y1: H - 10 * u, gap: () => 4 * u, anchor: 'middle' });
}

/** Dot-gradient card: halftone corner, vertical accent bar, name left; contacts in a right column. Back: full dots + lockup. */
export function w4cCardDots(c: Ctx, k: Copy) {
  const { W, H, u } = c;
  const pal = c.pal;
  const bg = pal.bg, ink = pal.ink, acc = readable(pal.accent, bg, 3);
  c.bg(bg);
  c.path(0, H * 0.45, W * 0.45, H * 0.55, K2halftone(W * 0.45, H * 0.55, 1.5 * u, 5 * u), withAlpha(pal.accent, 0.35), 'Halftone');
  const x = 8 * u;
  c.rect(x, 10 * u, 1.4 * u, 32 * u, acc, 'Accent bar');
  nameBlock(c, k, x + 5 * u, W * 0.34, 8 * u, 44 * u, ink, pal.muted, 'left', 'middle', 8.5, 2);
  const cx = W * 0.47, cw = W - cx - 6 * u;
  c.rect(cx - 4 * u, 12 * u, 0.25 * u, H - 24 * u, withAlpha(ink, 0.25), 'Column rule');
  const rows = contacts(k).slice(0, 4);
  const g = contactList(c, rows, cx, 0, cw, S(c), ink, acc, 2.2 * u);
  const top = Math.min(...g.map((o) => o.y)), b = bottom(g);
  for (const o of g) o.y = Math.round((o.y + H / 2 - (top + b) / 2) * 100) / 100;
  c.newPage('Back', pal.dark ? pal.bg2 : pal.ink);
  const b2 = pal.dark ? pal.bg2 : pal.ink, on2 = onColor(b2);
  c.path(0, 0, W, H, K2halftone(W, H, 2 * u, 6 * u, true), withAlpha(pal.accent, 0.4), 'Halftone');
  const lk = lockup(c, k, 0, 0, 18 * u, { ink: on2, muted: withAlpha(on2, 0.85), markBg: pal.accent, markFg: pal.onAccent, kind: kindOf(k), maxW: W * 0.8, tagline: k.sub });
  const minX = Math.min(...lk.map((o) => o.x)), maxX = Math.max(...lk.map((o) => o.x + o.w));
  const dx = W / 2 - (minX + maxX) / 2;
  for (const o of lk) { o.x = Math.round((o.x + dx) * 100) / 100; o.y = Math.round((o.y + H / 2 - 9 * u) * 100) / 100; }
  void P; void disc; void ellPts; void hole; void lin; void tag;
}

/** Halftone dots growing toward one corner (bottom-left, or radial from the centre-left when `wide`). */
function K2halftone(w: number, h: number, rmax: number, gap: number, wide = false): string {
  let d = '';
  for (let y = gap / 2; y < h; y += gap)
    for (let x = gap / 2; x < w; x += gap) {
      const t = wide ? Math.max(0, 1 - Math.hypot(x / w - 0.1, y / h - 0.9) * 1.1) : Math.max(0, 1 - Math.hypot(x / w, 1 - y / h) * 0.95);
      const r = rmax * t;
      if (r > rmax * 0.12) d += disc(x, y, r, 10);
    }
  return d;
}
