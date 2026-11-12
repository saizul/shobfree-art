/** WP13-B: logos (500 x 500) and business cards (front + back). u = 1 % of the short side. */
import type { Ctx } from '../kit.ts';
import { lin } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { withAlpha } from '../color.ts';
import { qr } from './print2-kit.ts';
import * as B from './print2-art.ts';
import * as K from './marketing3kit.ts';

/* ---------------- logos ---------------- */

/** Hexagon badge: icon in a hexagon with an inner outline, wordmark and tagline stacked below. */
export function m3LogoHex(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const s = W * 0.4, x = (W - s) / 2, y = H * 0.1;
  c.path(x, y, s, s, K.hexD(s, s), pal.accent, 'Hexagon');
  const i = s * 0.84;
  c.path(x + (s - i) / 2, y + (s - i) / 2, i, i, K.hexD(i, i), { t: 'none' }, 'Hexagon outline', { stroke: { c: withAlpha(pal.onAccent, 0.55), w: 0.6 * u } });
  c.icon(k.icon ?? 'lucide:leaf', x + s * 0.27, y + s * 0.27, s * 0.46, pal.onAccent, 'Logo icon');
  c.fitStack((sc) => [
    c.text(k.brand ?? k.head ?? '', { x: 8 * u, y: 0, w: W - 16 * u, size: 12 * u * sc, role: 'head', name: 'Wordmark', color: pal.ink, align: 'center', maxLines: 2 }),
    k.sub ? [
      c.rect(W / 2 - 22 * u, 1.6 * u, 6 * u, 0.5 * u, pal.accent, 'Rule left'),
      c.text(k.sub, { x: W / 2 - 14 * u, y: 0, w: 28 * u, size: 3.4 * u, role: 'label', name: 'Tagline', color: pal.muted, align: 'center', maxLines: 1 }),
      c.rect(W / 2 + 16 * u, 1.6 * u, 6 * u, 0.5 * u, pal.accent, 'Rule right'),
    ] : null,
  ], { y0: y + s + 5 * u, y1: H - 7 * u, gap: () => 2.5 * u, anchor: 'middle' });
}

/** Monogram logo: initials in a double ring, wordmark with tracked tagline between hairlines. */
export function m3LogoMonogram(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(lin(180, pal.bg, pal.bg2));
  const R = W * 0.22, cx = W / 2, cy = H * 0.34;
  c.circle(cx, cy, R, pal.accent, 'Monogram disc');
  c.path(cx - R - 3 * u, cy - R - 3 * u, 2 * R + 6 * u, 2 * R + 6 * u, K.ringsD(2 * R + 6 * u, 2 * R + 6 * u, 1, 0.5 * u), pal.accent, 'Outer ring');
  c.path(cx - R * 0.86, cy - R * 0.86, R * 1.72, R * 1.72, K.ringsD(R * 1.72, R * 1.72, 1, 0.35 * u), withAlpha(pal.onAccent, 0.5), 'Inner ring');
  K.vc(c.text(k.head ?? K.initials(k.brand ?? ''), { x: cx - R * 0.8, y: 0, w: R * 1.6, size: 16 * u, role: 'head', name: 'Monogram', color: pal.onAccent, align: 'center', maxLines: 1 }), cy);
  c.fitStack((s) => [
    c.text(k.brand ?? '', { x: 6 * u, y: 0, w: W - 12 * u, size: 10 * u * s, role: 'head', name: 'Wordmark', color: pal.ink, align: 'center', maxLines: 2 }),
    k.sub ? [
      c.rect(10 * u, 0, W - 20 * u, 0.3 * u, withAlpha(pal.ink, 0.4), 'Hairline top'),
      c.text(k.sub, { x: 10 * u, y: 1.6 * u, w: W - 20 * u, size: 3.2 * u, role: 'label', name: 'Tagline', color: pal.muted, align: 'center', maxLines: 1 }),
    ] : null,
  ], { y0: cy + R + 7 * u, y1: H - 7 * u, gap: () => 3 * u, anchor: 'middle' });
}

/** Horizontal lockup: rounded icon tile with a corner accent, two-line wordmark right, tagline under a rule. */
export function m3LogoLockup(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const ts = W * 0.3, tx = 8 * u, ty = H / 2 - ts / 2 - 4 * u;
  c.rect(tx, ty, ts, ts, pal.accent, 'Icon tile', { radius: ts * 0.26 });
  c.path(tx + ts * 0.62, ty - ts * 0.08, ts * 0.46, ts * 0.46, K.leafD(ts * 0.46, ts * 0.46), pal.accent2, 'Leaf accent');
  c.icon(k.icon ?? 'lucide:sparkles', tx + ts * 0.24, ty + ts * 0.24, ts * 0.52, pal.onAccent, 'Logo icon');
  const x = tx + ts + 6 * u, w = W - x - 7 * u;
  const g = c.fitStack((s) => [
    c.text(k.brand ?? '', { x, y: 0, w, size: 11 * u * s, role: 'head', name: 'Wordmark', color: pal.ink, maxLines: 2, lineH: 1 }),
    k.head ? c.text(k.head, { x, y: 0, w, size: 4.5 * u * s, role: 'label', name: 'Descriptor', color: pal.accent, maxLines: 1 }) : null,
  ], { y0: ty - 2 * u, y1: ty + ts + 2 * u, gap: () => 1.5 * u, anchor: 'middle' });
  void g;
  if (k.sub) {
    c.rect(tx, ty + ts + 9 * u, W - 2 * tx, 0.3 * u, withAlpha(pal.ink, 0.25), 'Rule');
    c.text(k.sub, { x: tx, y: ty + ts + 11.5 * u, w: W - 2 * tx, size: 3.4 * u, name: 'Tagline', color: pal.muted, align: 'center', maxLines: 1 });
  }
}

/* ---------------- business cards ---------------- */

const contacts = (k: Copy) => [
  k.phone && { icon: 'lucide:phone', text: k.phone },
  k.email && { icon: 'lucide:mail', text: k.email },
  k.web && { icon: 'lucide:globe', text: k.web },
  k.place && { icon: 'lucide:map-pin', text: k.place },
].filter(Boolean) as { icon: string; text: string }[];

function contactStack(c: Ctx, k: Copy, x: number, w: number, y0: number, y1: number, ink: string, iconC: string, n = 4) {
  const { u } = c;
  return c.fitStack((s) => contacts(k).slice(0, n).map((r) => [
    c.icon(r.icon, x, 0.4 * u, 4.4 * u * s, iconC, 'Contact icon'),
    c.text(r.text, { x: x + 6.5 * u, y: 0, w: w - 6.5 * u, size: 4.8 * u * s, name: 'Contact', color: ink, maxLines: 1 }),
  ]), { y0, y1, gap: (s) => 2 * u * s, anchor: 'middle' });
}

/** Stripe card: tall accent stripe with mark on the left, name / role / contacts right. Back: brand on accent with lattice. */
export function m3CardStripe(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg('#ffffff');
  const sw = W * 0.3;
  c.rect(0, 0, sw, H, pal.accent, 'Stripe');
  c.rect(sw, 0, 2 * u, H, pal.accent2, 'Stripe edge');
  K.mark(c, sw / 2 - 11 * u, H / 2 - 11 * u, 22 * u, { kind: 'circle', bg: pal.onAccent, fg: pal.accent, icon: k.icon, text: k.icon ? undefined : K.initials(k.brand ?? '') });
  const x = sw + 9 * u, w = W - x - 7 * u;
  const pal2 = K.paper(pal);
  c.fitStack((s) => [
    c.text(k.name ?? '', { x, y: 0, w, size: 9 * u * s, role: 'head', name: 'Name', color: pal2.ink, maxLines: 1 }),
    k.role ? c.text(k.role, { x, y: 0, w, size: 4.8 * u, role: 'label', name: 'Role', color: pal2.muted, maxLines: 1 }) : null,
  ], { y0: 9 * u, y1: H * 0.42, gap: () => 1.5 * u, anchor: 'middle' });
  c.rect(x, H * 0.47, 14 * u, 0.6 * u, pal.accent2, 'Rule');
  contactStack(c, k, x, w, H * 0.53, H - 7 * u, pal2.ink, pal2.accent, 3);
  c.newPage('Back', pal.accent);
  c.path(0, 0, W, H, B.starLattice(W, H, 16 * u, 0.25 * u), withAlpha(pal.onAccent, 0.14), 'Lattice');
  c.rect(W * 0.18, H * 0.25, W * 0.64, H * 0.5, pal.accent, 'Name plate');
  c.fitStack((s) => [
    c.text(k.brand ?? '', { x: W * 0.2, y: 0, w: W * 0.6, size: 11 * u * s, role: 'head', name: 'Brand', color: pal.onAccent, align: 'center', maxLines: 2 }),
    k.sub ? c.text(k.sub, { x: W * 0.2, y: 0, w: W * 0.6, size: 4.8 * u, role: 'label', name: 'Tagline', color: pal.onAccent, align: 'center', maxLines: 1 }) : null,
  ], { y0: H * 0.27, y1: H * 0.73, gap: () => 2 * u, anchor: 'middle' });
}

/** Minimal card: white, big name top-left, hairline, contact row along the bottom. Back: oversized monogram. */
export function m3CardMinimal(c: Ctx, k: Copy) {
  const { W, H, u } = c;
  const pal = K.paper(c.pal);
  c.bg('#ffffff');
  const M = 9 * u;
  c.fitStack((s) => [
    c.text(k.name ?? '', { x: M, y: 0, w: W - 2 * M, size: 10 * u * s, role: 'head', name: 'Name', color: pal.ink, maxLines: 1 }),
    k.role ? c.text(k.role, { x: M, y: 0, w: W - 2 * M, size: 4.8 * u, name: 'Role', color: pal.muted, maxLines: 1 }) : null,
  ], { y0: M, y1: H * 0.45, gap: () => 1.5 * u, anchor: 'top' });
  c.rect(M, H * 0.52, W - 2 * M, 0.3 * u, pal.ink, 'Hairline');
  c.circle(W - M - 2 * u, H * 0.52 + 0.15 * u, 2 * u, pal.accent, 'Accent dot');
  const items = contacts(k).slice(0, 4);
  const cw = (W - 2 * M) / 2;
  items.forEach((r, i) => c.text(r.text, { x: M + (i % 2) * cw, y: H * 0.6 + Math.floor(i / 2) * 10 * u, w: cw - 3 * u, size: 4.8 * u, name: 'Contact', color: pal.ink, maxLines: 1 }));
  c.newPage('Back', '#ffffff');
  const mono = K.initials(k.name ?? k.brand ?? '');
  K.vc(c.text(mono, { x: 7 * u, y: 0, w: W * 0.7, size: 60 * u, role: 'head', name: 'Monogram', color: pal.accent, maxLines: 1, lineH: 0.9 }), H * 0.48);
  c.text(k.brand ?? '', { x: W * 0.35, y: H - M - 6 * u, w: W * 0.65 - M, size: 4.8 * u, role: 'label', name: 'Brand', color: pal.ink, align: 'right', maxLines: 1 });
}

/** Geometric card: overlapping quarter circles in a corner, name and contacts. Back: brand, tagline and QR. */
export function m3CardGeo(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const s1 = H * 0.62, s2 = H * 0.42;
  c.path(W - s1, H - s1, s1, s1, K.quarterD(s1, 2), pal.accent, 'Quarter large');
  c.path(W - s2, H - s1 - s2 * 0.15, s2, s2, K.quarterD(s2, 1), pal.accent2, 'Quarter small');
  c.path(W - s1 - 10 * u, H - 14 * u, 12 * u, 12 * u, K.ringsD(12 * u, 12 * u, 2, 0.4 * u), withAlpha(pal.ink, 0.4), 'Rings');
  const M = 8 * u;
  c.fitStack((s) => [
    c.text(k.name ?? '', { x: M, y: 0, w: W * 0.62, size: 9 * u * s, role: 'head', name: 'Name', color: pal.ink, maxLines: 2 }),
    k.role ? c.text(k.role, { x: M, y: 0, w: W * 0.6, size: 4.8 * u, role: 'label', name: 'Role', color: pal.muted, maxLines: 1 }) : null,
  ], { y0: M, y1: H * 0.4, gap: () => 1.5 * u, anchor: 'top' });
  contactStack(c, k, M, W * 0.58, H * 0.46, H - M, pal.ink, pal.ink, 3);
  c.newPage('Back', pal.ink);
  c.path(-s2 * 0.5, -s2 * 0.5, s2, s2, K.circ(s2 / 2, s2 / 2, s2 / 2), pal.accent, 'Corner disc');
  const qs = H * 0.42;
  c.rect(W - M - qs - 2 * u, H / 2 - qs / 2 - 2 * u, qs + 4 * u, qs + 4 * u, '#ffffff', 'QR backing', { radius: 2 * u });
  qr(c, W - M - qs, H / 2 - qs / 2, qs, `https://${k.web ?? 'example.com'}`, '#111111', '#ffffff');
  c.fitStack((s) => [
    c.text(k.brand ?? '', { x: M + 6 * u, y: 0, w: W - 3 * M - qs - 6 * u, size: 9 * u * s, role: 'head', name: 'Brand', color: pal.bg, maxLines: 2 }),
    k.sub ? c.text(k.sub, { x: M + 6 * u, y: 0, w: W - 3 * M - qs - 6 * u, size: 4.8 * u, name: 'Tagline', color: pal.bg, maxLines: 2 }) : null,
  ], { y0: M, y1: H - M, gap: () => 2 * u, anchor: 'middle' });
}

/** Wave card: soft wave band along the bottom, mark + brand top, name and contacts. Back: big mark on the wave colour. */
export function m3CardWave(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  c.path(0, H * 0.72, W, H * 0.28, K.waveFill(W, H * 0.28, 3 * u, 1.2, 0.5), withAlpha(pal.accent, 0.35), 'Wave back');
  c.path(0, H * 0.8, W, H * 0.2, K.waveFill(W, H * 0.2, 2.5 * u, 1, 2), pal.accent, 'Wave front');
  const M = 8 * u;
  K.mark(c, M, M, 12 * u, { kind: 'leaf', bg: pal.accent, fg: pal.onAccent, icon: k.icon, text: k.icon ? undefined : K.initials(k.brand ?? '') });
  K.vc(c.text(k.brand ?? '', { x: M + 15 * u, y: 0, w: W * 0.45, size: 4.8 * u, role: 'label', name: 'Brand', color: pal.ink, maxLines: 1 }), M + 6 * u);
  c.fitStack((s) => [
    c.text(k.name ?? '', { x: M, y: 0, w: W * 0.4, size: 8 * u * s, role: 'head', name: 'Name', color: pal.ink, maxLines: 3 }),
    k.role ? c.text(k.role, { x: M, y: 0, w: W * 0.4, size: 4.8 * u, name: 'Role', color: pal.muted, maxLines: 3 }) : null,
  ], { y0: M + 16 * u, y1: H * 0.74, gap: () => 1.2 * u, anchor: 'middle' });
  contactStack(c, k, W * 0.47, W * 0.53 - M + 3 * u, M + 14 * u, H * 0.72, pal.ink, pal.accent, 3);
  c.newPage('Back', pal.accent);
  c.path(0, H * 0.62, W, H * 0.38, K.waveFill(W, H * 0.38, 3 * u, 1.2, 0.5), withAlpha('#000000', 0.12), 'Back wave');
  K.mark(c, W / 2 - 13 * u, H * 0.18, 26 * u, { kind: 'leaf', bg: pal.onAccent, fg: pal.accent, icon: k.icon, text: k.icon ? undefined : K.initials(k.brand ?? '') });
  c.text(k.brand ?? '', { x: 10 * u, y: H * 0.18 + 30 * u, w: W - 20 * u, size: 7 * u, role: 'head', name: 'Back brand', color: pal.onAccent, align: 'center', maxLines: 1 });
}
