/** WP13-B: flyers (A5 / A4) and posters (A3 / A4), portrait. u = 1 % of the width. */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import { lin, shadow } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { mix, withAlpha } from '../color.ts';
import { pill } from './common.ts';
import { qr } from './print2-kit.ts';
import * as B from './print2-art.ts';
import * as K from './marketing3kit.ts';

const contactBits = (k: Copy) => [k.phone, k.web, k.place].filter(Boolean) as string[];

/* ---------------- flyers ---------------- */

/** Photo-top flyer: photo with curved edge, offer badge, headline, two-column icon features, contact bar + QR. */
export function m3FlyerPhotoTop(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 7 * u, ph = H * 0.42;
  c.bg(pal.bg);
  c.rect(0, 0, W, ph, pal.deco, 'Photo backing');
  c.photo(0, 0, W, ph, 'none', undefined, {}, k.labels?.photo);
  c.path(0, ph - 9 * u, W, 10 * u, `M0 ${10 * u}L0 ${6 * u}Q${W / 2} ${-6 * u} ${W} ${6 * u}L${W} ${10 * u}Z`, pal.bg, 'Photo curve');
  if (k.brand) { c.rect(M, M, W * 0.5, 9 * u, pal.surface, 'Brand chip', { radius: 4.5 * u, shadow: shadow(withAlpha('#000000', 0.2), 0, 0.4 * u, 1.5 * u) }); K.vc(c.text(k.brand, { x: M + 3 * u, y: 0, w: W * 0.5 - 6 * u, size: 2.8 * u, role: 'label', name: 'Brand', color: pal.ink, align: 'center', maxLines: 1 }), M + 4.5 * u); }
  if (k.off) {
    const R = 12 * u, cx = W - M - R, cy = ph - 4 * u;
    c.circle(cx, cy, R + 1 * u, pal.bg, 'Badge ring');
    c.circle(cx, cy, R, pal.accent, 'Badge');
    c.fitStack(() => [c.text(k.off!, { x: cx - R * 0.8, y: 0, w: R * 1.6, size: 4.8 * u, role: 'num', name: 'Badge text', color: pal.onAccent, align: 'center', maxLines: 3, lineH: 0.95 })], { y0: cy - R * 0.7, y1: cy + R * 0.7, gap: () => 0, anchor: 'middle' });
  }
  const fh = 15 * u;
  const hd = c.fitStack((s) => [
    k.kicker ? c.text(k.kicker, { x: M, y: 0, w: W * 0.66, size: 2.6 * u, role: 'label', name: 'Kicker', color: pal.muted, maxLines: 1 }) : null,
    c.text(k.head, { x: M, y: 0, w: W - 2 * M - (k.off ? 24 * u : 0), size: 9.5 * u * s, role: 'head', name: 'Headline', color: pal.ink, maxLines: 3 }),
    k.sub ? c.text(k.sub, { x: M, y: 0, w: W - 2 * M, size: 3 * u * s, name: 'Subheading', color: pal.muted, maxLines: 3 }) : null,
  ], { y0: ph + 3 * u, y1: H * 0.66, gap: () => 2 * u, anchor: 'top' });
  const items = (k.items ?? []).slice(0, 6);
  const cw = (W - 2 * M - 4 * u) / 2;
  c.fitStack((s) => {
    const rows: Obj[][] = [];
    for (let r = 0; r < Math.ceil(items.length / 2); r++) rows.push(items.slice(r * 2, r * 2 + 2).flatMap((t, j) => {
      const x = M + j * (cw + 4 * u), i = r * 2 + j, rr = 3.6 * u * s;
      return [
        c.circle(x + rr, rr, rr, withAlpha(pal.accent, 0.14), 'Feature disc'),
        c.icon(k.icons?.[i] ?? 'lucide:check', x + rr * 0.45, rr * 0.45, rr * 1.1, pal.accent, 'Feature icon'),
        c.text(t, { x: x + 2 * rr + 2 * u, y: 0.4 * u, w: cw - 2 * rr - 2 * u, size: 3 * u * s, name: 'Feature', color: pal.ink, maxLines: 3 }),
      ];
    }));
    return rows;
  }, { y0: hd.bottom + 5 * u, y1: H - fh - 4 * u, gap: (s) => 3 * u * s, anchor: 'top' });
  c.rect(0, H - fh, W, fh, pal.ink, 'Contact bar');
  const qs = fh - 4 * u;
  c.rect(W - M - qs - 1 * u, H - fh + 1 * u, qs + 2 * u, qs + 2 * u, '#ffffff', 'QR backing', { radius: 0.8 * u });
  qr(c, W - M - qs, H - fh + 2 * u, qs, `https://${k.web ?? 'example.com'}`, '#111111', '#ffffff');
  c.fitStack(() => [
    k.cta ? c.text(k.cta, { x: M, y: 0, w: W - 3 * M - qs, size: 3.4 * u, role: 'head', name: 'Call to action', color: pal.bg, maxLines: 1 }) : null,
    c.text(contactBits(k).join('  ·  '), { x: M, y: 0, w: W - 3 * M - qs, size: 2.6 * u, name: 'Contact', color: pal.bg, maxLines: 2 }),
  ], { y0: H - fh + 2 * u, y1: H - 2 * u, gap: () => 1 * u, anchor: 'middle' });
}

/** Event flyer: big day number tile, title, schedule timeline, speaker chips, register bar with QR. */
export function m3FlyerEvent(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 7 * u;
  c.bg(lin(170, pal.bg, pal.bg2));
  c.path(W * 0.45, -10 * u, 70 * u, 70 * u, K.ringsD(70 * u, 70 * u, 7, 0.25 * u), withAlpha(pal.accent, 0.25), 'Rings');
  const [d, m] = K.parts(k.date ?? '');
  c.rect(M, M, 24 * u, 28 * u, pal.accent, 'Date tile', { radius: 2 * u });
  K.vc(c.text(d ?? '', { x: M, y: 0, w: 24 * u, size: 13 * u, role: 'num', name: 'Day', color: pal.onAccent, align: 'center', maxLines: 1 }), M + 11 * u);
  c.text(m ?? '', { x: M + 1 * u, y: M + 20 * u, w: 22 * u, size: 2.8 * u, role: 'label', name: 'Month', color: pal.onAccent, align: 'center', maxLines: 1 });
  c.text(k.brand ?? '', { x: M + 30 * u, y: M + 1 * u, w: W - 2 * M - 30 * u, size: 2.8 * u, role: 'label', name: 'Organiser', color: pal.muted, maxLines: 2 });
  c.text([k.time, k.place].filter(Boolean).join('\n'), { x: M + 30 * u, y: M + 12 * u, w: W - 2 * M - 30 * u, size: 3 * u, role: 'head', weight: 600, name: 'When and where', color: pal.ink, maxLines: 4 });
  const hd = c.fitStack((s) => [
    k.kicker ? c.text(k.kicker, { x: M, y: 0, w: W - 2 * M, size: 2.8 * u, role: 'label', name: 'Kicker', color: pal.accent, maxLines: 1 }) : null,
    c.text(k.head, { x: M, y: 0, w: W - 2 * M, size: 10 * u * s, role: 'head', name: 'Headline', color: pal.ink, maxLines: 3 }),
    k.sub ? c.text(k.sub, { x: M, y: 0, w: W - 2 * M, size: 3 * u * s, name: 'Subheading', color: pal.muted, maxLines: 3 }) : null,
  ], { y0: M + 34 * u, y1: H * 0.46, gap: () => 2 * u, anchor: 'top' });
  const items = K.rowsOf(k).slice(0, 6);
  const fh = 15 * u;
  c.fitStack((s) => items.map(([t, ti], i) => [
    c.circle(M + 2 * u, 2 * u * s, 1.4 * u, i === 0 ? pal.accent : pal.bg, 'Timeline dot', { stroke: { c: pal.accent, w: 0.4 * u } }),
    ...(i < items.length - 1 ? [c.rect(M + 1.85 * u, 3.6 * u * s, 0.3 * u, 7 * u * s, withAlpha(pal.accent, 0.4), 'Timeline line')] : []),
    c.text(t ?? '', { x: M + 6 * u, y: 0, w: 20 * u, size: 3 * u * s, role: 'head', weight: 700, name: 'Time', color: pal.ink, maxLines: 1 }),
    c.text(ti ?? '', { x: M + 28 * u, y: 0, w: W - 2 * M - 28 * u, size: 3 * u * s, name: 'Session', color: pal.ink, maxLines: 2 }),
  ]), { y0: hd.bottom + 5 * u, y1: H - fh - 14 * u, gap: (s) => 3 * u * s, anchor: 'top' });
  const sp = (k.labels?.speakers ?? '').split(';').filter(Boolean);
  if (sp.length) {
    let x = M; const y = H - fh - 11 * u;
    sp.slice(0, 3).forEach((n) => {
      c.circle(x + 3.5 * u, y + 3.5 * u, 3.5 * u, pal.accent2, 'Speaker disc');
      K.vc(c.text(K.initials(n), { x, y: 0, w: 7 * u, size: 2.4 * u, role: 'head', name: 'Speaker initials', color: pal.onAccent2 ?? pal.ink, align: 'center', maxLines: 1 }), y + 3.5 * u);
      const t = c.hug(c.text(n, { x: x + 8.5 * u, y: 0, w: (W - 2 * M) / 3 - 9 * u, size: 2.4 * u, name: 'Speaker', color: pal.ink, maxLines: 2 }));
      K.vc(t, y + 3.5 * u);
      x = t.x + t.w + 3 * u;
    });
  }
  c.rect(0, H - fh, W, fh, pal.accent, 'Register bar');
  const qs = fh - 4 * u;
  c.rect(W - M - qs - 1 * u, H - fh + 1 * u, qs + 2 * u, qs + 2 * u, '#ffffff', 'QR backing', { radius: 0.8 * u });
  qr(c, W - M - qs, H - fh + 2 * u, qs, `https://${k.web ?? 'example.com'}`, '#111111', '#ffffff');
  c.fitStack(() => [
    c.text(k.cta ?? '', { x: M, y: 0, w: W - 3 * M - qs, size: 3.8 * u, role: 'head', name: 'Call to action', color: pal.onAccent, maxLines: 1 }),
    c.text([k.web, k.phone].filter(Boolean).join('  ·  '), { x: M, y: 0, w: W - 3 * M - qs, size: 2.6 * u, name: 'Contact', color: pal.onAccent, maxLines: 1 }),
  ], { y0: H - fh + 2 * u, y1: H - 2 * u, gap: () => 1 * u, anchor: 'middle' });
}

/** Service flyer: accent sidebar listing services with icons, headline + intro + price-from + testimonial on the right. */
export function m3FlyerService(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const sw = W * 0.36;
  c.rect(0, 0, sw, H, pal.accent, 'Sidebar');
  c.path(0, 0, sw, H, B.hatch(sw, H, 3 * u, 0.2 * u), withAlpha(pal.onAccent, 0.07), 'Sidebar texture');
  K.mark(c, 6 * u, 7 * u, 13 * u, { kind: 'circle', bg: pal.onAccent, fg: pal.accent, icon: k.icon });
  c.text(k.brand ?? '', { x: 6 * u, y: 23 * u, w: sw - 11 * u, size: 4 * u, role: 'head', name: 'Brand', color: pal.onAccent, maxLines: 3 });
  const items = (k.items ?? []).slice(0, 7);
  c.fitStack((s) => items.map((t, i) => [
    c.icon(k.icons?.[i] ?? 'lucide:check', 6 * u, 0, 4.4 * u * s, pal.onAccent, 'Service icon'),
    c.text(t, { x: 13 * u, y: 0.2 * u, w: sw - 18 * u, size: 2.8 * u * s, role: 'head', weight: 600, name: 'Service', color: pal.onAccent, maxLines: 2 }),
  ]), { y0: H * 0.3, y1: H - 22 * u, gap: (s) => 3.4 * u * s, anchor: 'top' });
  c.text(contactBits(k).join('\n'), { x: 6 * u, y: H - 20 * u, w: sw - 11 * u, size: 2.4 * u, name: 'Contact', color: pal.onAccent, maxLines: 5 });
  const x = sw + 7 * u, w = W - x - 7 * u;
  const hd = c.fitStack((s) => [
    k.kicker ? c.text(k.kicker, { x, y: 0, w, size: 2.6 * u, role: 'label', name: 'Kicker', color: pal.muted, maxLines: 2 }) : null,
    c.text(k.head, { x, y: 0, w, size: 10 * u * s, role: 'head', name: 'Headline', color: pal.ink, maxLines: 4 }),
    c.rect(x, 0, 12 * u, 1 * u, pal.accent, 'Headline rule'),
    k.sub ? c.text(k.sub, { x, y: 0, w, size: 3.1 * u * s, name: 'Intro', color: pal.muted, maxLines: 7, lineH: 1.5 }) : null,
  ], { y0: 9 * u, y1: H * 0.56, gap: (s) => [2 * u, 3 * u * s, 3 * u * s], anchor: 'top' });
  let y = hd.bottom + 6 * u;
  if (k.price) {
    c.rect(x, y, w, 18 * u, mix(pal.bg, pal.accent, 0.1), 'Price card', { radius: 2 * u });
    c.text(k.labels?.from ?? 'Starting from', { x: x + 4 * u, y: y + 3 * u, w: w - 8 * u, size: 2.6 * u, role: 'label', name: 'Price label', color: pal.muted, maxLines: 1 });
    c.text(k.price, { x: x + 4 * u, y: y + 7 * u, w: w - 8 * u, size: 7 * u, role: 'num', name: 'Price', color: pal.ink, maxLines: 1 });
    y += 24 * u;
  }
  if (k.quote) {
    c.fitStack((s) => [
      c.text('“', { x, y: 0, w: 10 * u, size: 12 * u, role: 'head', name: 'Quote mark', color: pal.accent, maxLines: 1, lineH: 0.8 }),
      c.text(k.quote!, { x, y: 0, w, size: 3.2 * u * s, italic: true, name: 'Testimonial', color: pal.ink, maxLines: 5 }),
      k.author ? c.text(k.author, { x, y: 0, w, size: 2.4 * u, role: 'label', name: 'Author', color: pal.muted, maxLines: 1 }) : null,
    ], { y0: y, y1: H - 18 * u, gap: () => 1.5 * u, anchor: 'top' });
  }
  if (k.cta) pill(c, k.cta, { x, y: H - 14 * u, size: 3 * u, bg: pal.ink, color: pal.bg, name: 'Call to action', maxW: w });
}

/** Tear-off flyer: headline, details list, and a row of perforated tabs with rotated phone numbers. */
export function m3FlyerTearOff(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 7 * u, tabH = H * 0.2;
  c.bg(pal.bg);
  c.rect(0, 0, W, 2.4 * u, pal.accent, 'Top bar');
  const R = 10 * u;
  c.circle(W - M - R, M + R + 2 * u, R, pal.accent, 'Icon disc');
  c.icon(k.icon ?? 'lucide:info', W - M - R * 1.55, M + R * 0.45 + 2 * u, R * 1.1, pal.onAccent, 'Icon');
  const hd = c.fitStack((s) => [
    k.kicker ? pill(c, k.kicker, { x: M, y: 0, size: 2.8 * u, bg: pal.ink, color: pal.bg, name: 'Tag' }) : null,
    c.text(k.head, { x: M, y: 0, w: W - 2 * M - 2 * R - 4 * u, size: 11 * u * s, role: 'head', name: 'Headline', color: pal.ink, maxLines: 4, lineH: 1 }),
    k.sub ? c.text(k.sub, { x: M, y: 0, w: W - 2 * M, size: 3.4 * u * s, name: 'Subheading', color: pal.muted, maxLines: 4 }) : null,
  ], { y0: M + 2 * u, y1: H * 0.42, gap: (s) => [3 * u, 3 * u * s], anchor: 'top' });
  const items = (k.items ?? []).slice(0, 6);
  c.fitStack((s) => items.map((t, i) => [
    c.rect(M, 0, 2.6 * u * s, 2.6 * u * s, i % 2 ? pal.accent2 : pal.accent, 'Bullet', { radius: 0.6 * u, rot: 45 }),
    c.text(t, { x: M + 6 * u, y: -0.6 * u * s, w: W - 2 * M - 6 * u, size: 3.4 * u * s, name: 'Detail', color: pal.ink, maxLines: 2 }),
  ]), { y0: hd.bottom + 5 * u, y1: H - tabH - 12 * u, gap: (s) => 2.6 * u * s, anchor: 'top' });
  const cy = H - tabH - 8 * u;
  if (k.phone) K.vc(c.text(`${k.labels?.call ?? 'Call'}: ${k.phone}`, { x: M, y: 0, w: W - 2 * M, size: 4 * u, role: 'head', name: 'Phone', color: pal.accent, maxLines: 1 }), cy);
  c.shape('line', 0, H - tabH - 0.2 * u, W, 0.4 * u, pal.muted, 'Tear line', { stroke: { c: withAlpha(pal.ink, 0.5), w: 0.3 * u, dash: [1.2 * u, 0.9 * u] } });
  const n = 8, tw = W / n;
  for (let i = 0; i < n; i++) {
    if (i) c.shape('line', i * tw - tabH / 2, H - tabH / 2 - 0.15 * u, tabH, 0.3 * u, pal.muted, 'Tab cut', { rot: 90, stroke: { c: withAlpha(pal.ink, 0.35), w: 0.25 * u, dash: [1 * u, 0.8 * u] } });
    const t = c.text([k.brand, k.phone].filter(Boolean).join('  '), { x: 0, y: 0, w: tabH - 4 * u, size: 2.4 * u, role: 'head', weight: 600, name: 'Tab text', color: pal.ink, align: 'center', maxLines: 2 });
    t.rot = -90; t.x = i * tw + tw / 2 - t.w / 2; t.y = H - tabH / 2 - t.h / 2;
    c.overlapOk.add(t.id);
  }
}

/** Property flyer: wide photo, price ribbon, spec tiles from stats, highlights list, agent strip with QR. */
export function m3FlyerProperty(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 6 * u;
  c.bg(pal.bg);
  const hd = c.fitStack((s) => [
    k.kicker ? c.text(k.kicker, { x: M, y: 0, w: W - 2 * M, size: 2.8 * u, role: 'label', name: 'Kicker', color: pal.accent, maxLines: 1 }) : null,
    c.text(k.head, { x: M, y: 0, w: W - 2 * M, size: 8.5 * u * s, role: 'head', name: 'Headline', color: pal.ink, maxLines: 2 }),
    k.place ? c.text(k.place, { x: M, y: 0, w: W - 2 * M, size: 3 * u, name: 'Location', color: pal.muted, maxLines: 1 }) : null,
  ], { y0: M, y1: H * 0.19, gap: () => 1.2 * u, anchor: 'middle' });
  const py = hd.bottom + 3 * u, ph = H * 0.34;
  c.rect(M, py, W - 2 * M, ph, pal.deco, 'Photo backing', { radius: 2 * u });
  c.photo(M, py, W - 2 * M, ph, 'rounded', undefined, {}, k.labels?.photo);
  if (k.price) {
    const t = c.hug(c.text(k.price, { x: 0, y: 0, w: W * 0.6, size: 5 * u, role: 'num', name: 'Price', color: pal.onAccent, maxLines: 1 }));
    const rw = t.w + 8 * u, ry = py + ph - 7 * u;
    c.path(W - M - rw, ry, rw + M, 11 * u, `M${3 * u} 0L${rw + M} 0L${rw + M} ${11 * u}L${3 * u} ${11 * u}L0 ${5.5 * u}Z`, pal.accent, 'Price ribbon', { shadow: shadow(withAlpha('#000000', 0.25), 0, 0.4 * u, 1.2 * u) });
    t.x = W - M - rw + 5 * u; K.vc(t, ry + 5.5 * u); c.front(t);
  }
  const st = (k.stats ?? []).slice(0, 4);
  const sy = py + ph + 7 * u, tw = (W - 2 * M - 3 * 2 * u) / 4;
  st.forEach((x, i) => {
    const tx = M + i * (tw + 2 * u);
    c.rect(tx, sy, tw, 16 * u, pal.surface, 'Spec tile', { radius: 1.5 * u, stroke: { c: withAlpha(pal.ink, 0.1), w: 0.15 * u } });
    c.icon(k.icons?.[i] ?? 'lucide:house', tx + tw / 2 - 2.4 * u, sy + 2 * u, 4.8 * u, pal.accent, 'Spec icon');
    c.text(x.v, { x: tx + 1 * u, y: sy + 7.5 * u, w: tw - 2 * u, size: 3.4 * u, role: 'head', name: 'Spec value', color: pal.ink, align: 'center', maxLines: 1 });
    c.text(x.l, { x: tx + 1 * u, y: sy + 11.6 * u, w: tw - 2 * u, size: 2.2 * u, name: 'Spec label', color: pal.muted, align: 'center', maxLines: 1 });
  });
  const fh = 16 * u;
  c.fitStack((s) => (k.items ?? []).slice(0, 6).map((t) => [
    c.icon('lucide:circle-check', M, 0.2 * u, 3.2 * u * s, pal.accent, 'Tick'),
    c.text(t, { x: M + 5 * u, y: 0, w: W - 2 * M - 5 * u, size: 3 * u * s, name: 'Highlight', color: pal.ink, maxLines: 2 }),
  ]), { y0: sy + 21 * u, y1: H - fh - 4 * u, gap: (s) => 2 * u * s, anchor: 'top' });
  c.rect(0, H - fh, W, fh, pal.ink, 'Agent strip');
  K.mark(c, M, H - fh + 3 * u, fh - 6 * u, { kind: 'circle', bg: pal.accent, fg: pal.onAccent, text: K.initials(k.name ?? k.brand ?? '') });
  const qs = fh - 4 * u;
  c.rect(W - M - qs - 1 * u, H - fh + 1 * u, qs + 2 * u, qs + 2 * u, '#ffffff', 'QR backing', { radius: 0.8 * u });
  qr(c, W - M - qs, H - fh + 2 * u, qs, `https://${k.web ?? 'example.com'}`, '#111111', '#ffffff');
  c.fitStack(() => [
    c.text([k.name, k.role].filter(Boolean).join(' · '), { x: M + fh - 3 * u, y: 0, w: W - 3 * M - qs - fh + 3 * u, size: 3 * u, role: 'head', name: 'Agent', color: pal.bg, maxLines: 1 }),
    c.text([k.phone, k.brand].filter(Boolean).join('  ·  '), { x: M + fh - 3 * u, y: 0, w: W - 3 * M - qs - fh + 3 * u, size: 2.5 * u, name: 'Agent contact', color: pal.bg, maxLines: 1 }),
  ], { y0: H - fh + 2 * u, y1: H - 2 * u, gap: () => 0.8 * u, anchor: 'middle' });
}

/* ---------------- posters ---------------- */

/** Typographic poster: the headline stacked as hollow echoes behind a solid copy, details grid, footer. */
export function m3PosterEcho(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 7 * u;
  c.bg(pal.bg);
  const word = k.head2 ?? k.head ?? '';
  const size = 30 * u;
  const solid = c.text(word, { x: M - 1 * u, y: H * 0.3, w: W - 2 * M + 2 * u, size, role: 'head', name: 'Echo word', color: pal.accent, maxLines: 1, lineH: 0.9 });
  const step = solid.h * 0.95;
  for (let i = 1; i <= 3; i++) {
    for (const dir of [-1, 1]) {
      const e = c.text(word, { x: solid.x, y: solid.y + dir * i * step, w: solid.w, size: solid.size, role: 'head', name: `Echo outline ${dir * i}`, color: pal.accent, maxLines: 1, lineH: 0.9, extra: { hollow: true, stroke: { c: withAlpha(pal.accent, 0.55 - i * 0.12), w: 0.3 * u } } });
      c.overlapOk.add(e.id);
      if (e.y < 14 * u || e.y + e.h > H * 0.74) c.drop(e);
    }
  }
  c.front(solid);
  c.text(k.kicker ?? '', { x: M, y: M, w: W * 0.6, size: 2.6 * u, role: 'label', name: 'Kicker', color: pal.ink, maxLines: 2 });
  if (k.brand) c.text(k.brand, { x: W * 0.5, y: M, w: W * 0.5 - M, size: 2.6 * u, role: 'label', name: 'Organiser', color: pal.ink, align: 'right', maxLines: 2 });
  const y0 = H * 0.76;
  c.rect(M, y0, W - 2 * M, 0.4 * u, pal.ink, 'Rule');
  c.fitStack((s) => [
    k.head2 ? c.text(k.head ?? '', { x: M, y: 0, w: W - 2 * M, size: 6 * u * s, role: 'head', name: 'Headline', color: pal.ink, maxLines: 2 }) : null,
    k.sub ? c.text(k.sub, { x: M, y: 0, w: W * 0.7, size: 2.8 * u * s, name: 'Subheading', color: pal.muted, maxLines: 3 }) : null,
    (() => {
      const cells = [k.date, k.time, k.place].filter(Boolean) as string[];
      const cw = (W - 2 * M) / Math.max(cells.length, 1);
      return cells.map((t, i) => c.text(t, { x: M + i * cw, y: 0, w: cw - 3 * u, size: 3 * u * s, role: 'head', weight: 700, name: `Info ${i + 1}`, color: pal.ink, maxLines: 2 }));
    })(),
  ], { y0: y0 + 3 * u, y1: H - M, gap: (s) => [2 * u * s, 4 * u * s], anchor: 'top' });
}

/** Full-photo poster: photo bleed, strong bottom scrim, headline, icon detail row, footer line. */
export function m3PosterPhoto(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 7 * u;
  c.bg(pal.ink === '#ffffff' ? pal.bg : '#141414');
  c.photoBg(0, 0, W, H, k.labels?.photo);
  c.rect(0, H * 0.35, W, H * 0.65, { t: 'linear', angle: 180, stops: [{ o: 0, c: withAlpha('#0b0b0b', 0) }, { o: 0.35, c: withAlpha('#0b0b0b', 0.75) }, { o: 1, c: withAlpha('#0b0b0b', 0.96) }] }, 'Scrim');
  c.rect(0, 0, W, 22 * u, lin(180, withAlpha('#0b0b0b', 0.85), withAlpha('#0b0b0b', 0)), 'Top shade');
  c.text(k.brand ?? '', { x: M, y: M, w: W - 2 * M, size: 2.8 * u, role: 'label', name: 'Organiser', color: '#ffffff', maxLines: 1 });
  c.fitStack((s) => [
    k.kicker ? pill(c, k.kicker, { x: M, y: 0, size: 2.6 * u, bg: pal.accent, color: pal.onAccent, name: 'Tag' }) : null,
    c.text(k.head, { x: M, y: 0, w: W - 2 * M, size: 12 * u * s, role: 'head', name: 'Headline', color: '#ffffff', maxLines: 3, lineH: 1 }),
    k.sub ? c.text(k.sub, { x: M, y: 0, w: W * 0.8, size: 3 * u * s, name: 'Subheading', color: '#e8e8e8', maxLines: 3 }) : null,
    (() => {
      const rows = [k.date && ['lucide:calendar', k.date], k.time && ['lucide:clock', k.time], k.place && ['lucide:map-pin', k.place]].filter(Boolean) as [string, string][];
      const cw = (W - 2 * M) / Math.max(rows.length, 1);
      return rows.flatMap(([ic, t], i) => [c.icon(ic, M + i * cw, 0, 4 * u, pal.accent2, 'Detail icon'), c.text(t, { x: M + i * cw + 5.5 * u, y: 0, w: cw - 7 * u, size: 2.8 * u * s, role: 'head', weight: 600, name: 'Detail', color: '#ffffff', maxLines: 2 })]);
    })(),
    c.line(M, 0, W - 2 * M, withAlpha('#ffffff', 0.35), 0.1 * u, 'Footer rule'),
    c.text([k.cta, k.web ?? k.phone].filter(Boolean).join('   ·   '), { x: M, y: 0, w: W - 2 * M, size: 2.6 * u, name: 'Footer', color: '#e8e8e8', maxLines: 1 }),
  ], { y0: H * 0.5, y1: H - M, gap: (s) => [3 * u, 3 * u * s, 5 * u * s, 4 * u, 2 * u], anchor: 'bottom' });
}

/** Swiss geometric poster: colour field grid with circle, half-circle and bars, big headline bottom-left, info column. */
export function m3PosterSwiss(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 6 * u;
  c.bg(pal.bg);
  const g = (W - 2 * M) / 4;
  c.rect(M, M, g * 2, g * 2, pal.accent, 'Block');
  c.circle(M + g * 2, M + g * 2, g * 1.2, pal.accent2, 'Circle');
  c.path(M + g * 2, M, g * 2, g, K.halfD(g * 2), pal.ink, 'Half circle', { flipY: true });
  c.rect(M + g * 3, M + g * 2.2, g, g * 0.5, pal.ink, 'Bar');
  c.path(M, M + g * 2.6, g * 1.2, g * 1.2, K.quarterD(g * 1.2, 0), pal.ink, 'Quarter');
  c.path(M + g * 2.2, M + g * 3, g * 1.8, g * 0.4, B.hatch(g * 1.8, g * 0.4, 1.4 * u, 0.4 * u), pal.ink, 'Hatch');
  const top = M + g * 4 + 3 * u;
  c.fitStack((s) => [
    c.text(k.head, { x: M, y: 0, w: W - 2 * M, size: 13 * u * s, role: 'head', name: 'Headline', color: pal.ink, maxLines: 3, lineH: 0.95 }),
    [
      c.text(k.sub ?? '', { x: M, y: 0, w: g * 2 - 3 * u, size: 2.6 * u * s, name: 'Subheading', color: pal.muted, maxLines: 6 }),
      c.text([k.date, k.time, k.place].filter(Boolean).join('\n'), { x: M + g * 2, y: 0, w: g * 2, size: 2.8 * u * s, role: 'head', weight: 700, name: 'Info', color: pal.ink, maxLines: 6 }),
    ],
    c.text([k.brand, k.web].filter(Boolean).join('  /  '), { x: M, y: 0, w: W - 2 * M, size: 2.4 * u, role: 'label', name: 'Footer', color: pal.ink, maxLines: 1 }),
  ], { y0: top, y1: H - M, gap: (s) => [4 * u * s, 5 * u * s], anchor: 'bottom' });
}

/** Awareness poster: icon in a target, headline, 2 x 3 grid of do / don't cards, hotline bar. */
export function m3PosterAware(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 6 * u;
  c.bg(lin(180, pal.bg, pal.bg2));
  const R = 13 * u, cx = W - M - R, cy = M + R;
  c.path(cx - R * 1.4, cy - R * 1.4, R * 2.8, R * 2.8, K.ringsD(R * 2.8, R * 2.8, 4, 0.8 * u), withAlpha(pal.accent, 0.3), 'Target');
  c.circle(cx, cy, R, pal.accent, 'Icon disc');
  c.icon(k.icon ?? 'lucide:shield-check', cx - R * 0.55, cy - R * 0.55, R * 1.1, pal.onAccent, 'Main icon');
  const hd = c.fitStack((s) => [
    k.kicker ? pill(c, k.kicker, { x: M, y: 0, size: 2.4 * u, bg: pal.ink, color: pal.bg, name: 'Tag' }) : null,
    c.text(k.head, { x: M, y: 0, w: W - 2 * M - 2.6 * R, size: 8.5 * u * s, role: 'head', name: 'Headline', color: pal.ink, maxLines: 4 }),
    k.sub ? c.text(k.sub, { x: M, y: 0, w: W - 2 * M - 2.6 * R, size: 2.8 * u * s, name: 'Subheading', color: pal.muted, maxLines: 3 }) : null,
  ], { y0: M, y1: H * 0.27, gap: () => 2 * u, anchor: 'top' });
  const items = K.rowsOf(k).slice(0, 6);
  const gap = 3 * u, cw = (W - 2 * M - gap) / 2, y0 = Math.max(hd.bottom, cy + R * 1.4) + 5 * u, y1 = H - 17 * u;
  const rows = Math.ceil(items.length / 2), ch = (y1 - y0 - gap * (rows - 1)) / Math.max(rows, 1);
  items.forEach(([t, d], i) => {
    const x = M + (i % 2) * (cw + gap), y = y0 + Math.floor(i / 2) * (ch + gap);
    c.rect(x, y, cw, ch, pal.surface, 'Tip card', { radius: 2 * u, shadow: shadow(withAlpha('#000000', 0.06), 0, 0.3 * u, 1 * u) });
    c.rect(x, y, 1.2 * u, ch, i % 2 ? pal.accent2 : pal.accent, 'Card edge', { radius: 0.6 * u });
    c.icon(k.icons?.[i] ?? 'lucide:check', x + 4 * u, y + 3 * u, 7 * u, pal.accent, 'Tip icon');
    c.fitStack((s) => [
      c.text(t ?? '', { x: x + 4 * u, y: 0, w: cw - 7 * u, size: 3.6 * u * s, role: 'head', name: 'Tip', color: pal.ink, maxLines: 2 }),
      d ? c.text(d, { x: x + 4 * u, y: 0, w: cw - 7 * u, size: 2.6 * u * s, name: 'Tip text', color: pal.muted, maxLines: 4 }) : null,
    ], { y0: y + 12 * u, y1: y + ch - 2.5 * u, gap: () => 1 * u, anchor: 'top' });
  });
  c.rect(M, H - 14 * u, W - 2 * M, 10 * u, pal.accent, 'Hotline bar', { radius: 5 * u });
  c.icon('lucide:phone-call', M + 3 * u, H - 12 * u, 6 * u, pal.onAccent, 'Hotline icon');
  K.vc(c.text([k.cta, k.phone].filter(Boolean).join('  ·  '), { x: M + 11 * u, y: 0, w: W - 2 * M - 14 * u, size: 3.4 * u, role: 'head', name: 'Hotline', color: pal.onAccent, maxLines: 1 }), H - 9 * u);
}

/** Seminar poster: topic, monogram speaker discs with names/roles, schedule strip, venue + registration QR. */
export function m3PosterSeminar(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 7 * u;
  c.bg(pal.bg);
  c.rect(0, 0, W, H * 0.44, pal.accent, 'Header');
  c.path(0, 0, W, H * 0.44, B.starLattice(W, H * 0.44, 10 * u, 0.12 * u), withAlpha(pal.onAccent, 0.12), 'Header pattern');
  c.path(0, H * 0.44 - 1, W, 6 * u, K.waveFill(W, 6 * u, 2 * u, 1.2, 0), pal.accent, 'Header wave', { flipY: true });
  c.fitStack((s) => [
    k.brand ? c.text(k.brand, { x: M, y: 0, w: W - 2 * M, size: 2.8 * u, role: 'label', name: 'Organiser', color: pal.onAccent, maxLines: 2 }) : null,
    k.kicker ? c.text(k.kicker, { x: M, y: 0, w: W - 2 * M, size: 3.2 * u, role: 'head', weight: 600, name: 'Kicker', color: pal.onAccent, maxLines: 1 }) : null,
    c.text(k.head, { x: M, y: 0, w: W - 2 * M, size: 10 * u * s, role: 'head', name: 'Headline', color: pal.onAccent, maxLines: 3 }),
    k.sub ? c.text(k.sub, { x: M, y: 0, w: W - 2 * M, size: 3 * u * s, name: 'Subheading', color: pal.onAccent, maxLines: 3 }) : null,
  ], { y0: M, y1: H * 0.41, gap: (s) => [3 * u, 2 * u, 3 * u * s], anchor: 'middle' });
  const sp = K.rowsOf(k).slice(0, 3);
  const cw = (W - 2 * M) / Math.max(sp.length, 1), R = 9 * u, sy = H * 0.5;
  if (k.labels?.speakers) c.text(k.labels.speakers, { x: M, y: sy - 4 * u, w: W - 2 * M, size: 2.8 * u, role: 'label', name: 'Speakers title', color: pal.muted, align: 'center', maxLines: 1 });
  sp.forEach(([n, r], i) => {
    const cx = M + cw * i + cw / 2;
    c.circle(cx, sy + 3 * u + R, R + 1 * u, { t: 'none' }, 'Speaker ring', { stroke: { c: pal.accent, w: 0.3 * u } });
    c.circle(cx, sy + 3 * u + R, R, i % 2 ? pal.accent2 : pal.accent, 'Speaker disc');
    K.vc(c.text(K.initials(n ?? ''), { x: cx - R, y: 0, w: 2 * R, size: 5 * u, role: 'head', name: 'Speaker initials', color: i % 2 ? pal.onAccent2 ?? pal.ink : pal.onAccent, align: 'center', maxLines: 1 }), sy + 3 * u + R);
    const nt = c.text(n ?? '', { x: cx - cw / 2 + 2 * u, y: sy + 6 * u + 2 * R, w: cw - 4 * u, size: 3 * u, role: 'head', name: 'Speaker name', color: pal.ink, align: 'center', maxLines: 2 });
    if (r) c.text(r, { x: cx - cw / 2 + 2 * u, y: nt.y + nt.h + 0.6 * u, w: cw - 4 * u, size: 2.3 * u, name: 'Speaker role', color: pal.muted, align: 'center', maxLines: 3 });
  });
  const by = H * 0.76;
  const cells = [[k.labels?.dateL ?? 'Date', k.date], [k.labels?.timeL ?? 'Time', k.time], [k.labels?.placeL ?? 'Venue', k.place]].filter(([, v]) => v) as [string, string][];
  const bw = (W - 2 * M) / cells.length;
  cells.forEach(([l, v], i) => {
    const x = M + i * bw;
    c.rect(x + 1 * u, by, bw - 2 * u, 15 * u, pal.surface, 'Info card', { radius: 1.5 * u, stroke: { c: withAlpha(pal.ink, 0.1), w: 0.15 * u } });
    c.text(l, { x: x + 3 * u, y: by + 2.5 * u, w: bw - 6 * u, size: 2.3 * u, role: 'label', name: 'Info label', color: pal.muted, maxLines: 1 });
    c.text(v, { x: x + 3 * u, y: by + 6.5 * u, w: bw - 6 * u, size: 2.8 * u, role: 'head', weight: 700, name: 'Info value', color: pal.ink, maxLines: 2 });
  });
  const qs = 13 * u, fy = H - M - qs;
  qr(c, W - M - qs, fy, qs, `https://${k.web ?? 'example.com'}`, '#111111', '#ffffff');
  c.fitStack(() => [
    c.text(k.cta ?? '', { x: M, y: 0, w: W - 3 * M - qs, size: 3.8 * u, role: 'head', name: 'Call to action', color: pal.ink, maxLines: 2 }),
    c.text([k.web, k.phone].filter(Boolean).join('  ·  '), { x: M, y: 0, w: W - 3 * M - qs, size: 2.6 * u, name: 'Contact', color: pal.muted, maxLines: 2 }),
  ], { y0: fy, y1: H - M, gap: () => 1 * u, anchor: 'middle' });
}
