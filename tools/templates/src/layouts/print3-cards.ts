/**
 * WP13-C card layouts: invitations, wedding cards, greeting cards and postcards.
 * 5 x 7 in portrait (u = 1 % of the width) and 6 x 4 in postcards (u = 1 % of the height).
 */
import type { Ctx } from '../kit.ts';
import { lin, rad, shadow } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { withAlpha, mix } from '../color.ts';
import * as A from '../art.ts';
import { iconList, pill } from './common.ts';
import * as B from './print2-art.ts';
import { detailRows, initials, parts, qr, vcenter } from './print2-kit.ts';
import { cstack, leafy, petals, readable, rules, scallopCircle } from './print3-kit.ts';
import { chips } from './social2kit.ts';

const ph = (k: Copy) => k.labels?.photo;

/* ================= invitations ================= */

/** Photo in a tall arch at the top, thin offset arch line, sprigs, centred details and RSVP line. */
export function c3InvPhotoArch(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(lin(180, pal.bg, pal.bg2));
  const aw = W * 0.62, ah = H * 0.4, ax = (W - aw) / 2, ay = 7 * u;
  c.path(ax - 2.2 * u, ay - 2.2 * u, aw + 4.4 * u, ah + 2.2 * u, B.archTop(aw + 4.4 * u, ah + 2.2 * u), { t: 'none' }, 'Arch outline', { stroke: { c: pal.accent, w: 0.3 * u } });
  const ry = (aw / 2 / ah).toFixed(4);
  c.photo(ax, ay, aw, ah, 'arch', undefined, { mask: { d: `M0 1V${ry}A.5 ${ry} 0 0 1 1 ${ry}V1Z` } }, ph(k));
  if (c.lastPhotoArt) c.lastPhotoArt.mask = { d: `M0 1V${ry}A.5 ${ry} 0 0 1 1 ${ry}V1Z` };
  const sw = 14 * u, sh = 30 * u;
  c.path(ax - sw * 0.75, ay + ah - sh * 0.8, sw, sh, leafy(sw, sh, 7), pal.accent2, 'Sprig left', { rot: -18 });
  c.path(ax + aw - sw * 0.25, ay + ah - sh * 0.8, sw, sh, leafy(sw, sh, 7), pal.accent2, 'Sprig right', { rot: 18, flipX: true });
  const st = cstack(c, { ...k, brand: undefined }, ay + ah + 5 * u, H - 20 * u, { x: 11 * u, head: 9.5, headRole: k.labels?.script ? 'script' : 'head' });
  const fy = Math.max(st.bottom + 3 * u, H - 15 * u);
  c.line(W / 2 - 18 * u, fy, 36 * u, withAlpha(pal.accent, 0.6), 0.15 * u, 'Divider');
  if (k.brand) c.text(k.brand, { x: 10 * u, y: fy + 2 * u, w: W - 20 * u, size: 2.8 * u, role: 'label', name: 'RSVP', color: pal.accent, align: 'center', maxLines: 2 });
}

/** Modern block: colour field with huge day numeral, details in three columns with icons, RSVP pill. */
export function c3InvDateBlock(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const bh = H * 0.5;
  c.rect(0, 0, W, bh, lin(160, pal.accent, mix(pal.accent, '#000000', 0.25)), 'Colour field');
  c.path(0, 0, W, bh, A.dotGrid(W, bh, 18, 13, 0.25 * u), withAlpha(pal.onAccent, 0.12), 'Dot texture');
  const big = k.labels?.day ?? '';
  if (big) {
    const t = c.text(big, { x: W * 0.36, y: bh * 0.06, w: W * 0.62, size: 52 * u, role: 'head', name: 'Day numeral', color: withAlpha(pal.onAccent, 0.16), align: 'right', maxLines: 1, lineH: 0.9 });
    c.overlapOk.add(t.id);
  }
  const M = 9 * u;
  const st = c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x: M, y: 0, w: W - 2 * M, size: 3 * u, role: 'label', name: 'Kicker', color: pal.onAccent, maxLines: 2 }) : null,
      c.text(k.head, { x: M, y: 0, w: W * 0.8, size: 11 * u * s, role: 'head', name: 'Headline', color: pal.onAccent, maxLines: 4 }),
    ],
    { y0: M, y1: bh - 7 * u, gap: () => 3 * u, anchor: 'bottom' },
  );
  for (const o of c.objs) if (o.type === 'text' && o.name === 'Headline') c.overlapOk.add(o.id);
  void st;
  c.rect(M, bh - 2 * u, 22 * u, 4 * u, pal.accent2, 'Accent bar', { radius: 2 * u });
  const sub = k.sub ? c.text(k.sub, { x: M, y: bh + 6 * u, w: W - 2 * M, size: 3.3 * u, name: 'Message', color: pal.ink, maxH: 18 * u }) : null;
  const top0 = (sub ? sub.y + sub.h : bh + 4 * u) + 5 * u;
  const y0 = top0 + Math.max(0, (H - 20 * u - top0 - 30 * u) / 2);
  const cols = [
    { icon: 'lucide:calendar', l: k.labels?.date ?? 'Date', v: k.date ?? '' },
    { icon: 'lucide:clock', l: k.labels?.time ?? 'Time', v: k.time ?? '' },
    { icon: 'lucide:map-pin', l: k.labels?.place ?? 'Venue', v: k.place ?? '' },
  ];
  const cw = (W - 2 * M) / 3;
  cols.forEach((col, i) => {
    const x = M + i * cw;
    if (i) c.rect(x - 0.1 * u, y0, 0.2 * u, 26 * u, withAlpha(pal.ink, 0.15), 'Column rule');
    c.circle(x + (i ? 3 * u : 0) + 4.5 * u, y0 + 4.5 * u, 4.5 * u, withAlpha(pal.accent, 0.14), 'Icon disc');
    c.icon(col.icon, x + (i ? 3 * u : 0) + 2.2 * u, y0 + 2.2 * u, 4.6 * u, pal.accent, 'Icon');
    c.text(col.l, { x: x + (i ? 3 * u : 0), y: y0 + 11 * u, w: cw - 4 * u, size: 2.4 * u, role: 'label', name: 'Detail label', color: pal.muted, maxLines: 1 });
    c.text(col.v, { x: x + (i ? 3 * u : 0), y: y0 + 15.5 * u, w: cw - 4 * u, size: 3.6 * u, role: 'head', weight: 700, name: 'Detail', color: pal.ink, maxLines: 3 });
  });
  if (k.cta) pill(c, k.cta, { x: M, y: H - 15 * u, size: 2.9 * u, bg: pal.ink, color: pal.bg, name: 'RSVP' });
  if (k.brand) c.text(k.brand, { x: W * 0.45, y: H - 14.5 * u, w: W * 0.55 - M, size: 2.6 * u, name: 'Host', color: pal.muted, align: 'right', maxLines: 2 });
}

/** Botanical: leafy sprigs in two corners, petal flowers, script headline, thin double divider. */
export function c3InvBotanical(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(rad(0.5, 0.45, 0.8, pal.surface, pal.bg));
  const corner = (x: number, y: number, flip: boolean, name: string) => {
    const g = flip ? -1 : 1;
    [[0, 0, 0], [6, -2, 30], [-3, 7, -32]].forEach(([dx, dy, rot], i) => {
      const sw = 22 * u, sh = 50 * u;
      c.path(x + g * dx! * u - sw / 2, y + g * dy! * u - sh / 2, sw, sh, leafy(sw, sh, 8), i === 1 ? pal.accent2 : mix(pal.accent2, pal.ink, 0.25), `${name} sprig ${i + 1}`, { rot: (flip ? 180 : 0) + rot! - 40, opacity: 0.9 });
    });
    const fr = 9 * u;
    c.path(x + g * 4 * u - fr, y + g * 4 * u - fr, 2 * fr, 2 * fr, petals(2 * fr, 2 * fr, 5, 0.55), pal.accent, `${name} flower`);
    c.circle(x + g * 4 * u, y + g * 4 * u, fr * 0.25, pal.surface, `${name} flower centre`);
  };
  corner(10 * u, 10 * u, false, 'Top');
  corner(W - 10 * u, H - 10 * u, true, 'Bottom');
  c.path(5 * u, 5 * u, W - 10 * u, H - 10 * u, B.frameD2(W - 10 * u, H - 10 * u, 0.2 * u), withAlpha(pal.accent, 0.5), 'Frame');
  const st = cstack(c, { ...k, date: undefined, place: undefined, brand: undefined }, H * 0.18, H * 0.56, { x: 13 * u, head: 12, headRole: 'script' });
  const dy = Math.max(st.bottom + 4 * u, H * 0.58);
  c.line(W / 2 - 16 * u, dy, 32 * u, pal.accent, 0.15 * u, 'Divider top');
  c.circle(W / 2, dy, 0.9 * u, pal.accent, 'Divider dot');
  c.fitStack(
    (s) => [
      k.date ? c.text(k.date, { x: 12 * u, y: 0, w: W - 24 * u, size: 4.2 * u * s, role: 'head', name: 'Date', color: pal.ink, align: 'center' }) : null,
      k.time ? c.text(k.time, { x: 12 * u, y: 0, w: W - 24 * u, size: 3.2 * u, name: 'Time', color: pal.accent, align: 'center', role: 'label' }) : null,
      k.place ? c.text(k.place, { x: 14 * u, y: 0, w: W - 28 * u, size: 3 * u * s, name: 'Venue', color: pal.muted, align: 'center' }) : null,
      k.brand ? c.text(k.brand, { x: 14 * u, y: 0, w: W - 28 * u, size: 2.7 * u, role: 'label', name: 'Host', color: pal.accent, align: 'center', maxLines: 2 }) : null,
    ],
    { y0: dy + 4 * u, y1: H - 22 * u, gap: (s) => [1.5 * u, 2.5 * u * s, 4 * u * s], anchor: 'top' },
  );
}

/** Party: confetti, cluster of balloons, playful headline, white detail card and a pill. */
export function c3InvConfetti(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  c.bg(lin(170, pal.bg, pal.bg2));
  c.path(0, 0, W, H * 0.55, A.confetti(W, H * 0.55, r, 70, 1.4 * u), withAlpha(pal.accent2, 0.75), 'Confetti');
  c.path(0, H * 0.5, W, H * 0.5, A.confetti(W, H * 0.5, r, 30, 1.2 * u), withAlpha(pal.accent, 0.35), 'Confetti low');
  const cols = [pal.accent, pal.accent2, mix(pal.accent, pal.accent2, 0.5)];
  [[0.68, 8, 17], [0.82, 3, 19], [0.93, 13, 15]].forEach(([fx, y, s], i) => {
    const bw = s! * u, bh = bw * 1.25, x = W * fx! - bw / 2, yy = y! * u;
    c.path(x + bw * 0.25, yy + bh, bw * 0.5, 22 * u, A.stringLine(bw * 0.5, 22 * u), { t: 'none' }, `Balloon string ${i + 1}`, { stroke: { c: withAlpha(pal.ink, 0.45), w: 0.2 * u } });
    c.path(x, yy, bw, bh, A.balloon(bw, bh), cols[i]!, `Balloon ${i + 1}`);
    c.ellipse(x + bw * 0.22, yy + bh * 0.14, bw * 0.18, bh * 0.22, withAlpha('#ffffff', 0.45), `Balloon shine ${i + 1}`);
  });
  const M = 9 * u;
  const st = c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x: M, y: 0, w: W * 0.55, size: 3.1 * u, role: 'label', name: 'Kicker', color: pal.accent, maxLines: 2 }) : null,
      c.text(k.head, { x: M, y: 0, w: W - 2 * M, size: 13 * u * s, role: 'head', name: 'Headline', color: pal.ink, maxLines: 4 }),
      k.sub ? c.text(k.sub, { x: M, y: 0, w: W - 2 * M - 4 * u, size: 3.3 * u * s, name: 'Message', color: pal.muted }) : null,
    ],
    { y0: H * 0.24, y1: H * 0.6, gap: (s) => [3 * u, 4 * u * s], anchor: 'bottom' },
  );
  const cy = Math.max(st.bottom + 5 * u, H * 0.62), ch = H - cy - 9 * u;
  c.rect(M, cy, W - 2 * M, ch, pal.surface, 'Detail card', { radius: 3 * u, shadow: shadow(withAlpha('#000000', 0.12), 0, 0.8 * u, 3 * u) });
  c.rect(M, cy, 2 * u, ch, pal.accent, 'Card edge', { radius: 1 * u });
  c.fitStack(
    (s) => [
      iconList(c, detailRows(k, true), { x: M + 6 * u, y: 0, w: W - 2 * M - 12 * u, size: 3.2 * u * s, color: pal.ink, iconColor: pal.accent, gap: 2 * u * s }).objs,
      k.brand ? c.text(k.brand, { x: M + 6 * u, y: 0, w: W - 2 * M - 12 * u, size: 2.7 * u, role: 'label', name: 'Host', color: pal.accent, maxLines: 2 }) : null,
    ],
    { y0: cy + 4 * u, y1: cy + ch - 4 * u, gap: () => 3 * u, anchor: 'middle' },
  );
}

/* ================= wedding ================= */

/** Monogram wedding card: petal ring around initials, script names, ampersand, family lines, details. */
export function c3WedMonogram(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  c.path(4 * u, 4 * u, W - 8 * u, H - 8 * u, B.frameD2(W - 8 * u, H - 8 * u, 0.25 * u), pal.accent, 'Outer frame');
  c.path(6 * u, 6 * u, W - 12 * u, H - 12 * u, B.frameD2(W - 12 * u, H - 12 * u, 0.12 * u), withAlpha(pal.accent, 0.6), 'Inner frame');
  const R = 15 * u, cx = W / 2, cy = 24 * u;
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    const s = 3.6 * u;
    c.path(cx + Math.cos(a) * R * 1.1 - s / 2, cy + Math.sin(a) * R * 1.1 - s / 2, s, s, petals(s, s, 1, 0.5).replace(/^M/, 'M'), i % 2 ? pal.accent2 : pal.accent, `Ring petal ${i + 1}`, { rot: (a * 180) / Math.PI + 90, opacity: 0.85 });
  }
  c.circle(cx, cy, R * 0.86, pal.surface, 'Monogram disc', { stroke: { c: pal.accent, w: 0.3 * u } });
  const mono = k.note ?? initials(k.head ?? '');
  const mt = c.text(mono, { x: cx - R * 0.8, y: 0, w: R * 1.6, size: 10 * u, role: 'script', name: 'Monogram', color: pal.accent, align: 'center', maxLines: 1, lineH: 1.05 });
  vcenter(mt, cy);
  const names = parts(k.head ?? '');
  const st = c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x: 12 * u, y: 0, w: W - 24 * u, size: 2.9 * u, role: 'label', name: 'Kicker', color: pal.muted, align: 'center', maxLines: 3 }) : null,
      c.text(names[0], { x: 10 * u, y: 0, w: W - 20 * u, size: 11 * u * s, role: 'script', name: 'Name one', color: pal.ink, align: 'center', maxLines: 1 }),
      c.text(k.labels?.amp ?? '&', { x: 10 * u, y: 0, w: W - 20 * u, size: 6 * u * s, role: 'script', name: 'Ampersand', color: pal.accent, align: 'center', maxLines: 1 }),
      c.text(names[1] ?? '', { x: 10 * u, y: 0, w: W - 20 * u, size: 11 * u * s, role: 'script', name: 'Name two', color: pal.ink, align: 'center', maxLines: 1 }),
      k.sub ? c.text(k.sub, { x: 14 * u, y: 0, w: W - 28 * u, size: 3 * u * s, name: 'Message', color: pal.muted, align: 'center' }) : null,
    ],
    { y0: cy + R + 6 * u, y1: H * 0.7, gap: (s) => [3 * u * s, 0.5 * u, 0.5 * u, 3 * u * s], anchor: 'middle' },
  );
  const y = Math.max(st.bottom + 3 * u, H * 0.71);
  c.path(W / 2 - 15 * u, y, 30 * u, 3 * u, B.starBand(30 * u, 3 * u, 5), pal.accent, 'Divider');
  c.fitStack(
    (s) => [
      c.text([k.date, k.time].filter(Boolean).join(' · '), { x: 12 * u, y: 0, w: W - 24 * u, size: 3.6 * u * s, role: 'head', weight: 700, name: 'Date', color: pal.ink, align: 'center' }),
      k.place ? c.text(k.place, { x: 14 * u, y: 0, w: W - 28 * u, size: 2.9 * u * s, name: 'Venue', color: pal.muted, align: 'center' }) : null,
      k.brand ? c.text(k.brand, { x: 14 * u, y: 0, w: W - 28 * u, size: 2.6 * u, role: 'label', name: 'Family', color: pal.accent, align: 'center', maxLines: 2 }) : null,
    ],
    { y0: y + 5 * u, y1: H - 11 * u, gap: () => 2 * u, anchor: 'middle' },
  );
}

/** Couple photo in a circle with a petal garland, full-width date band, venue and families. */
export function c3WedPhotoBand(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(lin(180, pal.bg2, pal.bg));
  c.path(0, 0, W, H * 0.45, B.starLattice(W, H * 0.45, 14 * u, 0.2 * u), withAlpha(pal.accent, 0.12), 'Lattice');
  const R = 25 * u, cx = W / 2, cy = 33 * u;
  c.circle(cx, cy, R + 3.2 * u, pal.surface, 'Photo mat', { shadow: shadow(withAlpha('#000000', 0.15), 0, 0.6 * u, 3 * u) });
  c.photo(cx - R, cy - R, 2 * R, 2 * R, 'circle', undefined, {}, ph(k) ?? 'wedding');
  c.path(cx - R - 3.2 * u, cy - R - 3.2 * u, 2 * R + 6.4 * u, 2 * R + 6.4 * u, A.ring(2 * R + 6.4 * u, 2 * R + 6.4 * u, 0.35 * u), pal.accent, 'Photo ring');
  for (let i = 0; i < 9; i++) {
    const a = Math.PI * (0.62 + i * 0.03);
    const s = 5 * u;
    const px = cx + Math.cos(a) * (R + 3 * u), py = cy + Math.sin(a) * (R + 3 * u);
    c.path(px - s / 2, py - s / 2, s, s, petals(s, s, 5, 0.6), i % 2 ? pal.accent : pal.accent2, `Garland flower ${i + 1}`);
  }
  const names = k.head ?? '';
  c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x: 10 * u, y: 0, w: W - 20 * u, size: 2.9 * u, role: 'label', name: 'Kicker', color: pal.accent, align: 'center', maxLines: 2 }) : null,
      c.text(names, { x: 8 * u, y: 0, w: W - 16 * u, size: 11 * u * s, role: 'script', name: 'Names', color: pal.ink, align: 'center', maxLines: 2 }),
      k.sub ? c.text(k.sub, { x: 13 * u, y: 0, w: W - 26 * u, size: 3 * u * s, name: 'Message', color: pal.muted, align: 'center' }) : null,
    ],
    { y0: cy + R + 7 * u, y1: H * 0.7, gap: (s) => [2.5 * u, 3 * u * s], anchor: 'middle' },
  );
  const by = H * 0.72, bh = 11 * u;
  c.rect(0, by, W, bh, pal.accent, 'Date band');
  const dt = c.text([k.date, k.time].filter(Boolean).join('  ·  '), { x: 6 * u, y: 0, w: W - 12 * u, size: 4 * u, role: 'head', weight: 700, name: 'Date', color: pal.onAccent, align: 'center', maxLines: 1 });
  vcenter(dt, by + bh / 2);
  c.fitStack(
    (s) => [
      k.place ? c.text(k.place, { x: 12 * u, y: 0, w: W - 24 * u, size: 3 * u * s, name: 'Venue', color: pal.ink, align: 'center' }) : null,
      k.brand ? c.text(k.brand, { x: 12 * u, y: 0, w: W - 24 * u, size: 2.6 * u, role: 'label', name: 'Family', color: pal.accent, align: 'center', maxLines: 2 }) : null,
    ],
    { y0: by + bh + 3 * u, y1: H - 6 * u, gap: () => 2.5 * u, anchor: 'middle' },
  );
}

/** Bengali wedding: alpana rosettes in the corners, scalloped arch panel, paisley pair, shubho bibaho line. */
export function c3WedAlpanaArch(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.accent);
  c.path(0, 0, W, H, B.hatch(W, H, 3 * u, 0.25 * u), withAlpha(pal.onAccent, 0.06), 'Texture');
  const R = 30 * u;
  ([[0, 0], [W, 0], [0, H], [W, H]] as const).forEach(([x, y], i) => {
    const [m, a] = A.rosette(2 * R, 2 * R, 14);
    c.path(x - R, y - R, 2 * R, 2 * R, m, withAlpha(pal.onAccent, 0.9), `Alpana ${i + 1}`);
    c.path(x - R, y - R, 2 * R, 2 * R, a, pal.accent2, `Alpana accent ${i + 1}`);
  });
  const pw = W * 0.76, phh = H * 0.8, px = (W - pw) / 2, py = H * 0.12;
  c.path(px - 1.5 * u, py - 1.5 * u, pw + 3 * u, phh + 3 * u, B.archTop(pw + 3 * u, phh + 3 * u), pal.accent2, 'Panel edge');
  c.path(px, py, pw, phh, B.archTop(pw, phh), pal.bg, 'Panel');
  c.path(px + 2 * u, py + 2 * u, pw - 4 * u, phh - 4 * u, B.archTop(pw - 4 * u, phh - 4 * u), { t: 'none' }, 'Panel line', { stroke: { c: pal.accent, w: 0.2 * u, dash: [1 * u, 0.8 * u] } });
  const mr = 9 * u, my = py + 22 * u;
  const [rm, ra] = A.rosette(2 * mr, 2 * mr, 12);
  c.path(W / 2 - mr, my - mr, 2 * mr, 2 * mr, rm, pal.accent, 'Medallion');
  c.path(W / 2 - mr, my - mr, 2 * mr, 2 * mr, ra, pal.accent2, 'Medallion accent');
  c.path(W / 2 - 25 * u, my - 1.5 * u, 13 * u, 3 * u, B.starBand(13 * u, 3 * u, 2), withAlpha(pal.accent, 0.7), 'Medallion wing left');
  c.path(W / 2 + 12 * u, my - 1.5 * u, 13 * u, 3 * u, B.starBand(13 * u, 3 * u, 2), withAlpha(pal.accent, 0.7), 'Medallion wing right');
  cstack(c, k, my + mr + 4 * u, py + phh - 6 * u, { x: px + 6 * u, w: pw - 12 * u, head: 10, sub: 3.4 });
}

/* ================= greeting cards ================= */

/** Big stacked word (one word per line, alternating colours), sparkles, short message and sender. */
export function c3GreetBigWord(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  c.bg(pal.bg);
  c.path(0, 0, W, H, A.sparkleField(W, H, r, 16, 1.2 * u, 3.6 * u), withAlpha(pal.accent2, 0.6), 'Sparkles');
  const land = W > H;
  const M = (land ? 7 : 9) * u;
  const words = (k.head ?? '').split(' ');
  const cols = [pal.accent, pal.ink, mix(pal.accent, pal.ink, 0.45)];
  const runs = words.map((w, i) => ({ text: w + (i < words.length - 1 ? '\n' : ''), fill: cols[i % 3]! }));
  const tw = land ? W * 0.55 : W - 2 * M;
  const st = c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x: M, y: 0, w: tw, size: (land ? 4 : 3) * u, role: 'label', name: 'Kicker', color: pal.muted, maxLines: 1 }) : null,
      c.text(words.join('\n'), { x: M, y: 0, w: tw, size: (land ? 30 : 18) * u * s, role: 'head', name: 'Big word', color: pal.ink, runs, lineH: 0.98 }),
    ],
    { y0: M, y1: land ? H - M : H * 0.68, gap: () => 3 * u, anchor: land ? 'middle' : 'bottom' },
  );
  const x2 = land ? W * 0.62 : M, w2 = land ? W * 0.38 - M : W - 2 * M;
  const y2 = land ? H * 0.2 : st.bottom + 5 * u;
  c.rect(x2, y2, 12 * u, 1.2 * u, pal.accent, 'Rule');
  c.fitStack(
    (s) => [
      k.sub ? c.text(k.sub, { x: x2, y: 0, w: w2, size: (land ? 5 : 3.4) * u * s, name: 'Message', color: pal.ink }) : null,
      k.name ? c.text(k.name, { x: x2, y: 0, w: w2, size: (land ? 6 : 4.2) * u * s, role: 'script', name: 'Sender', color: pal.accent, maxLines: 2 }) : null,
    ],
    { y0: y2 + 4 * u, y1: H - M, gap: () => 3 * u, anchor: land ? 'middle' : 'top' },
  );
}

/** Bouquet of petal flowers with leaves and a ribbon bow, headline and message below. */
export function c3GreetBouquet(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(lin(180, pal.bg, pal.bg2));
  const cx = W / 2, top = 7 * u, bh = H * 0.47;
  c.circle(cx, top + bh * 0.4, bh * 0.5, withAlpha(pal.accent2, 0.2), 'Halo');
  c.path(cx - bh * 0.62, top + bh * 0.4 - bh * 0.62, bh * 1.24, bh * 1.24, A.ring(bh * 1.24, bh * 1.24, 0.2 * u), withAlpha(pal.accent, 0.35), 'Halo ring');
  const stems = [-34, 34, -22, 22, -10, 10, 0];
  stems.forEach((deg, i) => {
    const a = ((deg - 90) * Math.PI) / 180;
    const L = bh * (deg === 0 ? 0.8 : Math.abs(deg) > 30 ? 0.58 : Math.abs(deg) > 20 ? 0.74 : 0.66);
    const bx = cx, by = top + bh;
    const tx = bx + Math.cos(a) * L, ty = by + Math.sin(a) * L;
    c.path(Math.min(bx, tx) - 0.3 * u, Math.min(by, ty), Math.abs(tx - bx) + 0.6 * u, Math.abs(ty - by), deg < 0 ? `M${Math.abs(tx - bx) + 0.3 * u} ${Math.abs(ty - by)}L0.3 0` : `M0.3 ${Math.abs(ty - by)}L${Math.abs(tx - bx) + 0.3 * u} 0`, { t: 'none' }, `Stem ${i + 1}`, { stroke: { c: mix(pal.accent2, '#1f3d2b', 0.5), w: 0.5 * u } });
    const lw = 10 * u, lh = 22 * u;
    if (i < 4) c.path((bx + tx) / 2 - lw / 2, (by + ty) / 2 - lh / 2, lw, lh, leafy(lw, lh, 4), mix(pal.accent2, '#2f6b45', 0.55), `Leaves ${i + 1}`, { rot: deg * 1.4 });
    const fs = (deg === 0 ? 24 : Math.abs(deg) > 30 ? 17 : 20) * u;
    const fc = [pal.accent, mix(pal.accent, '#ffffff', 0.35), pal.accent2][i % 3]!;
    c.path(tx - fs / 2, ty - fs / 2, fs, fs, petals(fs, fs, 6, 0.6), fc, `Flower ${i + 1}`, { rot: i * 17 });
    c.path(tx - fs * 0.32, ty - fs * 0.32, fs * 0.64, fs * 0.64, petals(fs * 0.64, fs * 0.64, 6, 0.6), mix(fc, '#ffffff', 0.35), `Flower inner ${i + 1}`, { rot: i * 17 + 30 });
    c.circle(tx, ty, fs * 0.1, mix(pal.accent2, '#7a4b00', 0.4), `Flower centre ${i + 1}`);
  });
  const bw = 16 * u;
  c.path(cx - bw / 2, top + bh - 3 * u, bw, 7 * u, `M0 0L${bw / 2} ${3.5 * u}L0 ${7 * u}ZM${bw} 0L${bw / 2} ${3.5 * u}L${bw} ${7 * u}Z`, pal.accent, 'Bow');
  c.circle(cx, top + bh + 0.5 * u, 1.6 * u, mix(pal.accent, '#000000', 0.2), 'Bow knot');
  cstack(c, k, top + bh + 8 * u, H - 7 * u, { x: 10 * u, head: 12, headRole: 'script', sub: 3.5 });
}

/** Photo-led card: portrait = photo top with a wave edge; landscape = photo right. Headline + message on the colour side. */
export function c3GreetPhoto(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const land = W > H;
  if (land) {
    const px = W * 0.48;
    c.photo(px, 0, W - px, H, 'none', undefined, {}, ph(k));
    c.path(px - 6 * u, 0, 12 * u, H, `M${6 * u} 0C${12 * u} ${H * 0.3} 0 ${H * 0.6} ${6 * u} ${H}L0 ${H}L0 0Z`, pal.bg, 'Wave edge');
    const M = 8 * u;
    c.icon(k.icon ?? 'lucide:heart', M, M, 7 * u, pal.accent, 'Icon');
    cstack(c, k, M + 9 * u, H - M, { x: M, w: px - 2 * M, align: 'left', head: 15, sub: 4.4 });
  } else {
    const phh = H * 0.56;
    c.photo(0, 0, W, phh, 'none', undefined, {}, ph(k));
    c.path(0, phh - 8 * u, W, 9 * u, A.waveBand(W, 9 * u, 2.5 * u, 2), pal.bg, 'Wave edge');
    const s = 12 * u;
    c.circle(W / 2, phh - 2 * u, s * 0.75, pal.accent, 'Badge');
    c.icon(k.icon ?? 'lucide:heart', W / 2 - s * 0.35, phh - 2 * u - s * 0.35, s * 0.7, pal.onAccent, 'Badge icon');
    cstack(c, k, phh + 9 * u, H - 8 * u, { x: 10 * u, head: 10 });
  }
}

/** Two-page folded card: front with a pattern and a framed title medallion; inside page with message and signature. */
export function c3GreetFolded(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.page.name = 'Front';
  c.bg(pal.accent);
  c.path(0, 0, W, H, B.starLattice(W, H, 18 * u, 0.35 * u), withAlpha(pal.onAccent, 0.18), 'Pattern');
  const R = Math.min(W, H) * 0.36;
  c.path(W / 2 - R * 1.08, H * 0.46 - R * 1.08, R * 2.16, R * 2.16, scallopCircle(R * 2.16, R * 2.16, 22, 0.05), pal.accent2, 'Medallion edge');
  c.circle(W / 2, H * 0.46, R, pal.bg, 'Medallion');
  c.path(W / 2 - R * 0.9, H * 0.46 - R * 0.9, R * 1.8, R * 1.8, A.ring(R * 1.8, R * 1.8, 0.25 * u), pal.accent, 'Medallion ring');
  c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x: W / 2 - R * 0.7, y: 0, w: R * 1.4, size: 3 * u, role: 'label', name: 'Kicker', color: pal.accent, align: 'center', maxLines: 2 }) : null,
      c.text(k.head, { x: W / 2 - R * 0.75, y: 0, w: R * 1.5, size: 10 * u * s, role: 'script', name: 'Headline', color: pal.ink, align: 'center', maxLines: 3 }),
    ],
    { y0: H * 0.46 - R * 0.7, y1: H * 0.46 + R * 0.7, gap: () => 2 * u, anchor: 'middle' },
  );
  c.newPage('Inside', pal.bg);
  c.rect(0, 0, W, 3 * u, pal.accent, 'Top bar');
  c.path(W / 2 - 15 * u, 12 * u, 30 * u, 3 * u, B.starBand(30 * u, 3 * u, 5), pal.accent, 'Ornament');
  c.fitStack(
    (s) => [
      k.sub ? c.text(k.sub, { x: 12 * u, y: 0, w: W - 24 * u, size: 4 * u * s, name: 'Message', color: pal.ink, align: 'center', lineH: 1.6 }) : null,
      k.name ? c.text(k.name, { x: 12 * u, y: 0, w: W - 24 * u, size: 6 * u * s, role: 'script', name: 'Signature', color: pal.accent, align: 'center', maxLines: 2 }) : null,
    ],
    { y0: 22 * u, y1: H - 14 * u, gap: () => 6 * u, anchor: 'middle' },
  );
  c.path(W / 2 - 15 * u, H - 12 * u, 30 * u, 3 * u, B.starBand(30 * u, 3 * u, 5), pal.accent, 'Ornament bottom');
}

/* ================= postcards (6 x 4 in, u = 1 % of the height) ================= */

/** Back of a postcard: message lines left, stamp box, postmark, address lines right. */
function postBack(c: Ctx, k: Copy, ink: string, muted: string, acc0: string) {
  const { W, H, u } = c;
  const acc = readable(acc0, '#fbfaf6');
  c.newPage('Back', '#fbfaf6');
  const M = 7 * u;
  c.rect(W / 2 - 0.15 * u, M + 4 * u, 0.3 * u, H - 2 * M - 8 * u, withAlpha(ink, 0.35), 'Centre rule');
  c.text(k.labels?.msg ?? 'Message', { x: M, y: M, w: W / 2 - 2 * M, size: 3 * u, role: 'label', name: 'Message label', color: acc, maxLines: 1 });
  if (k.body) c.text(k.body, { x: M, y: M + 7 * u, w: W / 2 - 2 * M, size: 4.6 * u, name: 'Message', color: ink, maxH: H - 2 * M - 14 * u, lineH: 1.5 });
  const sx = W - M - 18 * u, sy = M;
  c.rect(sx, sy, 18 * u, 22 * u, { t: 'none' }, 'Stamp box', { stroke: { c: muted, w: 0.25 * u, dash: [1 * u, 0.7 * u] } });
  c.icon(k.icon ?? 'lucide:stamp', sx + 5 * u, sy + 6 * u, 8 * u, withAlpha(acc, 0.7), 'Stamp icon');
  c.path(sx - 22 * u, sy + 2 * u, 20 * u, 20 * u, A.ring(20 * u, 20 * u, 0.3 * u) + A.shift(A.ring(14 * u, 14 * u, 0.25 * u), 3 * u, 3 * u), withAlpha(acc, 0.45), 'Postmark');
  c.path(sx - 30 * u, sy + 8 * u, 26 * u, 8 * u, A.waveBand(26 * u, 8 * u, 1 * u, 3).replace(/Z/g, ''), { t: 'none' }, 'Postmark waves', { stroke: { c: withAlpha(acc, 0.45), w: 0.25 * u } });
  const ay = H * 0.5;
  c.text(k.labels?.to ?? 'To', { x: W / 2 + M, y: ay - 8 * u, w: 30 * u, size: 3 * u, role: 'label', name: 'Address label', color: acc, maxLines: 1 });
  rules(c, W / 2 + M, ay + 2 * u, W / 2 - 2 * M, 4, 9 * u, withAlpha(ink, 0.45), 0.15 * u, 'Address line');
  if (k.web) c.text(k.web, { x: M, y: H - M - 3 * u, w: W / 2 - 2 * M, size: 2.6 * u, name: 'Credit', color: muted, maxLines: 1 });
}

/** Classic travel postcard: full-bleed photo, "greetings from" plate with big place name. Back with address. */
export function c3PostClassic(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.page.name = 'Front';
  c.bg(pal.ink);
  c.photo(0, 0, W, H, 'none', undefined, {}, ph(k));
  c.rect(3 * u, 3 * u, W - 6 * u, H - 6 * u, { t: 'none' }, 'White border', { stroke: { c: '#ffffff', w: 1.2 * u } });
  const pw = W * 0.62, phh = 34 * u, px = 9 * u, py = H - phh - 10 * u;
  c.rect(px, py, pw, phh, withAlpha(pal.bg, 0.94), 'Title plate', { radius: 1.5 * u, shadow: shadow(withAlpha('#000000', 0.25), 0, 0.6 * u, 2 * u) });
  c.text(k.kicker ?? 'Greetings from', { x: px + 5 * u, y: py + 4 * u, w: pw - 10 * u, size: 5.5 * u, role: 'script', name: 'Greeting', color: pal.accent, maxLines: 1 });
  c.text(k.head, { x: px + 5 * u, y: py + 13 * u, w: pw - 10 * u, size: 14 * u, role: 'head', name: 'Place', color: pal.ink, maxLines: 1, maxH: 18 * u });
  postBack(c, k, '#27272a', '#52525b', pal.accent);
}

/** Collage postcard: three photos in a grid with a colour title tile; back with address. */
export function c3PostCollage(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.page.name = 'Front';
  c.bg(pal.bg);
  const g = 2 * u, M = 3 * u;
  const cw = (W - 2 * M - 2 * g) / 3;
  c.photo(M, M, cw * 2 + g, H - 2 * M, 'none', undefined, {}, ph(k));
  c.photo(M + 2 * (cw + g), M, cw, (H - 2 * M - g) / 2, 'none', undefined, {}, ph(k));
  const ty = M + (H - 2 * M - g) / 2 + g, th = (H - 2 * M - g) / 2;
  c.rect(M + 2 * (cw + g), ty, cw, th, pal.accent, 'Title tile');
  c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x: M + 2 * (cw + g) + 4 * u, y: 0, w: cw - 8 * u, size: 3 * u, role: 'label', name: 'Kicker', color: pal.onAccent, maxLines: 2 }) : null,
      c.text(k.head, { x: M + 2 * (cw + g) + 4 * u, y: 0, w: cw - 8 * u, size: 9 * u * s, role: 'head', name: 'Place', color: pal.onAccent, maxLines: 3 }),
      k.sub ? c.text(k.sub, { x: M + 2 * (cw + g) + 4 * u, y: 0, w: cw - 8 * u, size: 3 * u, name: 'Caption', color: pal.onAccent, maxLines: 2 }) : null,
    ],
    { y0: ty + 4 * u, y1: ty + th - 4 * u, gap: () => 2 * u, anchor: 'middle' },
  );
  postBack(c, k, '#27272a', '#52525b', pal.accent);
}

/** Vector travel poster postcard: sun, layered hills, river with a boat, big place letters, stripes. */
export function c3PostScenic(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.page.name = 'Front';
  c.bg(lin(180, pal.bg, pal.bg2));
  c.circle(W * 0.72, H * 0.38, 18 * u, pal.accent2, 'Sun');
  c.path(W * 0.72 - 32 * u, H * 0.38 - 32 * u, 64 * u, 64 * u, B.sunRays(64 * u, 64 * u, 20, 0.62), withAlpha(pal.accent2, 0.35), 'Sun rays');
  const [far, near] = A.hills(W, H * 0.6);
  c.path(0, H * 0.4, W, H * 0.6, far, mix(pal.accent, pal.bg, 0.45), 'Far hills');
  c.path(0, H * 0.4, W, H * 0.6, near, pal.accent, 'Near hills');
  c.rect(0, H * 0.82, W, H * 0.18, mix(pal.accent, '#000000', 0.3), 'River');
  c.path(0, H * 0.84, W, 4 * u, A.waveBand(W, 4 * u, 0.8 * u, 9), withAlpha('#ffffff', 0.25), 'River ripples');
  const [hull, sail] = B.boat(34 * u, 24 * u);
  c.path(W * 0.14, H * 0.66, 34 * u, 24 * u, hull, '#1c1917', 'Boat');
  c.path(W * 0.14, H * 0.66, 34 * u, 24 * u, sail, mix(pal.accent2, '#ffffff', 0.3), 'Sail');
  c.text(k.kicker ?? '', { x: 7 * u, y: 7 * u, w: W * 0.5, size: 3.4 * u, role: 'label', name: 'Kicker', color: pal.ink, maxLines: 1 });
  c.text(k.head, { x: 6 * u, y: 12 * u, w: W * 0.6, size: 16 * u, role: 'head', name: 'Place', color: pal.ink, maxLines: 2, maxH: 30 * u });
  postBack(c, k, '#27272a', '#52525b', mix(pal.accent, '#000000', 0.2));
}

/** Business promo postcard: colour panel with offer chips and QR, photo on the right; back with address + contact. */
export function c3PostPromo(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.page.name = 'Front';
  c.bg(pal.bg);
  const px = W * 0.5;
  c.photo(px, 0, W - px, H, 'none', undefined, {}, ph(k));
  c.path(px - 10 * u, 0, 20 * u, H, `M0 0L${20 * u} 0L${8 * u} ${H}L0 ${H}Z`, pal.bg, 'Diagonal cut');
  const M = 8 * u;
  const st = c.fitStack(
    (s) => [
      k.brand ? c.text(k.brand, { x: M, y: 0, w: px - 2 * M, size: 3.2 * u, role: 'label', name: 'Brand', color: pal.accent, maxLines: 1 }) : null,
      c.text(k.head, { x: M, y: 0, w: px - 2 * M, size: 11 * u * s, role: 'head', name: 'Headline', color: pal.ink, maxLines: 3 }),
      k.sub ? c.text(k.sub, { x: M, y: 0, w: px - 2 * M - 4 * u, size: 3.4 * u * s, name: 'Message', color: pal.muted, maxLines: 3 }) : null,
    ],
    { y0: M, y1: H * 0.68, gap: (s) => [2.5 * u, 3 * u * s], anchor: 'middle' },
  );
  if (k.off) {
    const R = 11 * u;
    c.path(px - 4 * u - R, H - M - 2 * R, 2 * R, 2 * R, B.burst(2 * R, 2 * R, 24, 0.86), pal.accent, 'Offer burst');
    const t = c.text(k.off, { x: px - 4 * u - R * 0.8, y: 0, w: R * 1.6, size: 3.6 * u, role: 'head', name: 'Offer', color: pal.onAccent, align: 'center', maxLines: 3 });
    vcenter(t, H - M - R);
  }
  if (k.items?.length) chips(c, k.items.slice(0, 3), { x: M, y: Math.max(st.bottom + 4 * u, H * 0.72), maxW: px - 2 * M - 26 * u, size: 2.8 * u, bg: withAlpha(pal.accent, 0.14), color: pal.ink });
  // back: address side with contact block
  c.newPage('Back', '#ffffff');
  const ink = '#27272a';
  c.rect(0, 0, 3 * u, H, pal.accent, 'Edge bar');
  c.text(k.brand ?? '', { x: M, y: M, w: W * 0.4, size: 5 * u, role: 'head', name: 'Brand', color: ink, maxLines: 1 });
  iconList(c, [k.phone && { icon: 'lucide:phone', text: k.phone }, k.web && { icon: 'lucide:globe', text: k.web }, k.place && { icon: 'lucide:map-pin', text: k.place }].filter(Boolean) as { icon: string; text: string }[], { x: M, y: M + 12 * u, w: W * 0.4, size: 3.2 * u, color: ink, iconColor: pal.accent, gap: 2.5 * u });
  if (k.web) qr(c, M, H - M - 22 * u, 22 * u, `https://${k.web}`, ink, '#ffffff');
  if (k.cta) c.text(k.cta, { x: M + 26 * u, y: H - M - 16 * u, w: W * 0.4 - 26 * u, size: 3 * u, name: 'QR caption', color: '#52525b', maxLines: 3 });
  c.rect(W - M - 18 * u, M, 18 * u, 22 * u, { t: 'none' }, 'Stamp box', { stroke: { c: '#71717a', w: 0.25 * u, dash: [1 * u, 0.7 * u] } });
  c.text(k.labels?.stamp ?? 'Postage', { x: W - M - 18 * u, y: M + 8 * u, w: 18 * u, size: 2.6 * u, role: 'label', name: 'Stamp label', color: '#71717a', align: 'center', maxLines: 1 });
  rules(c, W * 0.52, H * 0.52, W * 0.48 - M, 4, 9 * u, '#a1a1aa', 0.15 * u, 'Address line');
}
