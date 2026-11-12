/** WP10-C invitation and wedding layouts (5 x 7 in portrait; u = 1 % of the width). */
import type { Ctx } from '../kit.ts';
import { lin, rad, shadow } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { withAlpha, mix } from '../color.ts';
import * as A from '../art.ts';
import { iconList } from './common.ts';
import * as B from './print2-art.ts';
import { detailRows, parts, vcenter } from './print2-kit.ts';

/** Centred invitation text stack used by several layouts. */
function inviteStack(c: Ctx, k: Copy, y0: number, y1: number, o: { x?: number; w?: number; ink?: string; muted?: string; acc?: string; headRole?: 'head' | 'script'; head?: number } = {}) {
  const { W, u, pal } = c;
  const x = o.x ?? 12 * u, w = o.w ?? W - 2 * x;
  const ink = o.ink ?? pal.ink, muted = o.muted ?? pal.muted, acc = o.acc ?? pal.accent;
  return c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x, y: 0, w, size: 3.1 * u, role: 'label', name: 'Kicker', color: acc, align: 'center', maxLines: 2 }) : null,
      c.text(k.head, { x, y: 0, w, size: (o.head ?? 10) * u * s, role: o.headRole ?? 'head', name: 'Headline', color: ink, align: 'center' }),
      k.head2 ? c.text(k.head2, { x, y: 0, w, size: 4.6 * u * s, role: 'head', name: 'Second line', color: acc, align: 'center' }) : null,
      k.sub ? c.text(k.sub, { x, y: 0, w, size: 3.2 * u * s, name: 'Message', color: muted, align: 'center' }) : null,
      k.date ? c.text([k.date, k.time].filter(Boolean).join(' · '), { x, y: 0, w, size: 3.5 * u * s, role: 'head', weight: 700, name: 'Date', color: ink, align: 'center' }) : null,
      k.place ? c.text(k.place, { x, y: 0, w, size: 3 * u * s, name: 'Venue', color: muted, align: 'center' }) : null,
      k.brand ? c.text(k.brand, { x, y: 0, w, size: 2.9 * u * s, role: 'label', name: 'Host', color: acc, align: 'center', maxLines: 2 }) : null,
    ],
    { y0, y1, gap: (s) => [2.5 * u * s, 2 * u * s, 3 * u * s, 4 * u * s, 1.2 * u * s, 4 * u * s], anchor: 'middle' },
  );
}

/** Iftar / Islamic evening: hanging lanterns, Mughal arch window with star lattice, crescent, schedule rows. */
export function p2InviteIftar(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(lin(180, pal.bg, pal.bg2));
  c.path(0, 0, W, H, B.starLattice(W, H, 16 * u, 0.25 * u), withAlpha(pal.accent, 0.08), 'Star lattice');
  const lamps: [number, number][] = [[0.1, 16], [0.24, 26], [0.76, 22], [0.9, 13]];
  lamps.forEach(([fx, len], i) => {
    const x = W * fx, lw = 8 * u, lh = 21 * u;
    c.rect(x - 0.12 * u, 0, 0.24 * u, len * u, pal.accent, `Lantern cord ${i + 1}`);
    c.circle(x, len * u + lh * 0.55, lw * 1.1, rad(0.5, 0.5, 0.5, withAlpha(pal.accent, 0.35), withAlpha(pal.accent, 0)), `Lantern glow ${i + 1}`);
    c.path(x - lw / 2, len * u, lw, lh, A.lantern(lw, lh), pal.accent, `Lantern ${i + 1}`);
    c.path(x - lw * 0.12, len * u + lh * 0.5, lw * 0.24, lh * 0.18, A.flame(lw * 0.24, lh * 0.18), pal.accent2, `Lantern flame ${i + 1}`);
  });
  const fw = W * 0.82, fx0 = (W - fw) / 2, fy0 = H * 0.13, fh = H * 0.82;
  c.path(fx0, fy0, fw, fh, B.mughalArch(fw, fh), withAlpha(pal.surface, 0.75), 'Arch panel');
  c.path(fx0, fy0, fw, fh, B.mughalArchFrame(fw, fh, 0.6 * u), pal.accent, 'Arch frame');
  c.path(fx0 + 2 * u, fy0 + 2.6 * u, fw - 4 * u, fh - 2.6 * u, B.mughalArchFrame(fw - 4 * u, fh - 2.6 * u, 0.2 * u), pal.accent, 'Arch inner line');
  const cr = 16 * u;
  c.path(W / 2 - cr / 2, fy0 + 10 * u, cr, cr, A.crescent(cr, cr, 0.5, -40), pal.accent, 'Crescent');
  c.path(W / 2 + cr * 0.12, fy0 + 13 * u, cr * 0.26, cr * 0.26, B.starN(cr * 0.26, cr * 0.26, 5, 0.45), pal.accent2, 'Star');
  const x = fx0 + 8 * u, w = fw - 16 * u;
  const top = c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x, y: 0, w, size: 3.2 * u, role: 'label', name: 'Kicker', color: pal.accent, align: 'center', maxLines: 2 }) : null,
      c.text(k.head, { x, y: 0, w, size: 10 * u * s, role: 'head', name: 'Headline', color: pal.ink, align: 'center' }),
      k.sub ? c.text(k.sub, { x, y: 0, w, size: 3.1 * u * s, name: 'Message', color: pal.muted, align: 'center' }) : null,
    ],
    { y0: fy0 + 30 * u, y1: H * 0.62, gap: (s) => [2.5 * u * s, 3 * u * s], anchor: 'middle' },
  );
  const rows = (k.items ?? []).slice(0, 4);
  const ry0 = Math.max(top.bottom + 4 * u, H * 0.62), rh = 8.5 * u;
  rows.forEach((it, i) => {
    const [l, v] = parts(it);
    const y = ry0 + i * (rh + 1.2 * u);
    c.rect(x, y, w, rh, withAlpha(pal.accent, 0.12), 'Schedule row', { radius: rh / 2 });
    const lt = c.text(l ?? '', { x: x + 4 * u, y: 0, w: w * 0.42, size: 2.6 * u, role: 'label', name: 'Schedule label', color: pal.accent, maxLines: 1 });
    vcenter(lt, y + rh / 2);
    const vt = c.text(v ?? '', { x: x + w * 0.42, y: 0, w: w * 0.58 - 4 * u, size: 3 * u, role: 'head', weight: 700, name: 'Schedule value', color: pal.ink, align: 'right', maxLines: 1 });
    vcenter(vt, y + rh / 2);
  });
  const by = ry0 + rows.length * (rh + 1.2 * u) + 2.5 * u;
  c.fitStack(
    (s) => [
      k.place ? c.text(k.place, { x, y: 0, w, size: 3 * u * s, name: 'Venue', color: pal.ink, align: 'center', maxLines: 2 }) : null,
      k.brand ? c.text(k.brand, { x, y: 0, w, size: 2.7 * u * s, role: 'label', name: 'Host', color: pal.accent, align: 'center', maxLines: 2 }) : null,
    ],
    { y0: by, y1: H - 6 * u, gap: () => 1.5 * u, anchor: 'middle' },
  );
}

/** Aqiqah / baby welcome: clouds, moon and stars, big name, parents, details card. */
export function p2InviteBaby(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  c.bg(lin(180, pal.bg2, pal.bg));
  c.path(0, 0, W, H * 0.4, A.sparkleField(W, H * 0.4, r, 18, 1.2 * u, 3 * u), pal.accent2, 'Stars', { opacity: 0.8 });
  const cr = 26 * u;
  c.circle(W * 0.72, 22 * u, cr * 0.75, withAlpha(pal.accent2, 0.25), 'Moon glow');
  c.path(W * 0.72 - cr / 2, 22 * u - cr / 2, cr, cr, A.crescent(cr, cr, 0.48, -25), pal.accent, 'Moon');
  c.path(-6 * u, 30 * u, 44 * u, 16 * u, B.cloud(44 * u, 16 * u), pal.surface, 'Cloud left');
  c.path(W * 0.55, 40 * u, 52 * u, 18 * u, B.cloud(52 * u, 18 * u), pal.surface, 'Cloud right', { flipX: true });
  c.path(W * 0.05, H - 26 * u, W * 0.9, 30 * u, B.cloud(W * 0.9, 30 * u), withAlpha(pal.surface, 0.9), 'Cloud bottom');
  c.path(W * 0.3, H - 16 * u, W * 0.85, 22 * u, B.cloud(W * 0.85, 22 * u), pal.surface, 'Cloud bottom front');
  inviteStack(c, k, H * 0.3, H * 0.86, { headRole: 'script', head: 12 });
}

/** Geometric Islamic invitation: lattice background, centred card with star bands, 8-point medallion. */
export function p2InviteGeo(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  c.path(0, 0, W, H, B.starLattice(W, H, 12 * u, 0.3 * u), withAlpha(pal.accent, 0.22), 'Star lattice');
  const cx0 = 9 * u, cy0 = 10 * u, cw = W - 18 * u, ch = H - 20 * u;
  c.rect(cx0, cy0, cw, ch, pal.surface, 'Card', { radius: 1 * u, shadow: shadow(withAlpha('#000000', 0.18), 0, 0.8 * u, 3 * u) });
  c.rect(cx0 + 2 * u, cy0 + 2 * u, cw - 4 * u, ch - 4 * u, { t: 'none' }, 'Card line', { stroke: { c: pal.accent, w: 0.25 * u } });
  c.path(cx0 + 6 * u, cy0 + 5 * u, cw - 12 * u, 4.5 * u, B.starBand(cw - 12 * u, 4.5 * u, 9), pal.accent, 'Star band top');
  c.path(cx0 + 6 * u, cy0 + ch - 9.5 * u, cw - 12 * u, 4.5 * u, B.starBand(cw - 12 * u, 4.5 * u, 9), pal.accent, 'Star band bottom');
  const R = 11 * u, my = cy0 + 22 * u;
  c.path(W / 2 - R, my - R, 2 * R, 2 * R, B.star8(2 * R, 2 * R, 0.78), pal.accent, 'Medallion');
  c.path(W / 2 - R * 0.72, my - R * 0.72, R * 1.44, R * 1.44, B.star8(R * 1.44, R * 1.44, 0.78), pal.surface, 'Medallion inner');
  c.icon(k.icon ?? 'lucide:moon', W / 2 - R * 0.42, my - R * 0.42, R * 0.84, pal.accent, 'Medallion icon');
  inviteStack(c, k, my + R + 4 * u, cy0 + ch - 13 * u, { x: cx0 + 7 * u, w: cw - 14 * u, ink: pal.ink, head: 9 });
}

/** Wreath invitation: laurel wreath around an icon/monogram at the top, centred details. */
export function p2InviteWreath(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(rad(0.5, 0.3, 1, pal.surface, pal.bg));
  c.path(4 * u, 4 * u, W - 8 * u, H - 8 * u, B.frameD2(W - 8 * u, H - 8 * u, 0.25 * u), pal.accent, 'Frame');
  const wh = 40 * u, ww = wh * 0.55, cy = 8 * u + wh / 2;
  c.path(W / 2 - ww - 1 * u, cy - wh / 2, ww, wh, B.laurelHalf(ww, wh, 9), pal.accent2, 'Wreath left');
  c.path(W / 2 + 1 * u, cy - wh / 2, ww, wh, B.laurelHalf(ww, wh, 9), pal.accent2, 'Wreath right', { flipX: true });
  const R = 9 * u;
  c.circle(W / 2, cy, R, pal.accent, 'Badge');
  if (k.note) { const t = c.text(k.note, { x: W / 2 - R, y: 0, w: 2 * R, size: 7 * u, role: 'head', name: 'Monogram', color: pal.onAccent, align: 'center', maxLines: 1, lineH: 1 }); vcenter(t, cy); }
  else c.icon(k.icon ?? 'lucide:heart', W / 2 - R * 0.5, cy - R * 0.5, R, pal.onAccent, 'Badge icon');
  const rows = detailRows(k);
  const st = c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x: 12 * u, y: 0, w: W - 24 * u, size: 3 * u, role: 'label', name: 'Kicker', color: pal.accent, align: 'center', maxLines: 2 }) : null,
      c.text(k.head, { x: 10 * u, y: 0, w: W - 20 * u, size: 11 * u * s, role: 'script', name: 'Headline', color: pal.ink, align: 'center' }),
      k.sub ? c.text(k.sub, { x: 14 * u, y: 0, w: W - 28 * u, size: 3.2 * u * s, name: 'Message', color: pal.muted, align: 'center' }) : null,
    ],
    { y0: cy + wh / 2 + 3 * u, y1: H * 0.66, gap: (s) => [2.5 * u * s, 3.5 * u * s], anchor: 'middle' },
  );
  const py = Math.max(st.bottom + 4 * u, H * 0.66);
  c.rect(12 * u, py, W - 24 * u, H - py - 12 * u, withAlpha(pal.accent, 0.08), 'Details panel', { radius: 2 * u });
  c.fitStack(
    (s) => [
      iconList(c, rows, { x: 18 * u, y: 0, w: W - 36 * u, size: 3.1 * u * s, color: pal.ink, iconColor: pal.accent, gap: 1.6 * u * s }).objs,
      k.brand ? c.text(k.brand, { x: 18 * u, y: 0, w: W - 36 * u, size: 2.7 * u, role: 'label', name: 'Host', color: pal.accent, maxLines: 2 }) : null,
    ],
    { y0: py + 3 * u, y1: H - 15 * u, gap: () => 2.5 * u, anchor: 'middle' },
  );
}

/** Wedding programme: names in script, vertical timeline of ceremonies with icons, RSVP footer. */
export function p2WeddingProgramme(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(lin(180, pal.bg, pal.bg2));
  const sw = W * 0.5, sh = sw * 0.3;
  c.path(-3 * u, 3 * u, sw, sh, A.sprig(sw, sh, 7), pal.accent2, 'Sprig left', { rot: 12 });
  c.path(W - sw + 3 * u, 3 * u, sw, sh, A.sprig(sw, sh, 7), pal.accent2, 'Sprig right', { rot: -12, flipX: true });
  const top = c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x: 10 * u, y: 0, w: W - 20 * u, size: 3 * u, role: 'label', name: 'Kicker', color: pal.accent, align: 'center', maxLines: 2 }) : null,
      c.text(k.head, { x: 8 * u, y: 0, w: W - 16 * u, size: 10 * u * s, role: 'script', name: 'Names', color: pal.ink, align: 'center', maxLines: 2 }),
      k.sub ? c.text(k.sub, { x: 12 * u, y: 0, w: W - 24 * u, size: 3 * u * s, name: 'Message', color: pal.muted, align: 'center' }) : null,
    ],
    { y0: sh + 6 * u, y1: H * 0.36, gap: (s) => [2 * u * s, 2.5 * u * s], anchor: 'middle' },
  );
  const items = (k.items ?? []).slice(0, 5);
  const y0 = top.bottom + 7 * u, y1 = H - 14 * u;
  const step = (y1 - y0) / Math.max(items.length, 1);
  const lx = W * 0.3;
  c.rect(lx - 0.15 * u, y0 + 3 * u, 0.3 * u, step * (items.length - 1), withAlpha(pal.accent, 0.5), 'Timeline');
  items.forEach((it, i) => {
    const [ev, when, where] = parts(it);
    const y = y0 + i * step;
    c.circle(lx, y + 3 * u, 4.2 * u, pal.accent, 'Timeline dot');
    c.icon(k.icons?.[i] ?? 'lucide:heart', lx - 2.4 * u, y + 0.6 * u, 4.8 * u, pal.onAccent, 'Event icon');
    const wt = c.text(when ?? '', { x: 8 * u, y: y + 0.5 * u, w: lx - 15 * u, size: 2.7 * u, role: 'head', weight: 700, name: 'Event time', color: pal.accent, align: 'right', maxLines: 3 });
    void wt;
    c.fitStack(
      (s) => [
        c.text(ev ?? '', { x: lx + 7 * u, y: 0, w: W - lx - 15 * u, size: 4.2 * u * s, role: 'head', name: 'Event', color: pal.ink, maxLines: 2 }),
        where ? c.text(where, { x: lx + 7 * u, y: 0, w: W - lx - 15 * u, size: 2.7 * u * s, name: 'Event place', color: pal.muted, maxLines: 2 }) : null,
      ],
      { y0: y, y1: y + step - 2 * u, gap: () => 0.8 * u, anchor: 'top' },
    );
  });
  if (k.note) c.text(k.note, { x: 10 * u, y: H - 10 * u, w: W - 20 * u, size: 2.6 * u, name: 'RSVP', color: pal.muted, align: 'center', maxLines: 1 });
}

/** Gaye holud: marigold strands hanging from the top, garland, half alpana at the bottom. */
export function p2WeddingHolud(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(rad(0.5, 0.45, 0.9, pal.surface, pal.bg));
  const R = W * 0.9;
  const [m, a] = A.rosette(R, R, 16);
  c.path(W / 2 - R / 2, H - R * 0.32, R, R, m, withAlpha(pal.accent, 0.85), 'Alpana');
  c.path(W / 2 - R / 2, H - R * 0.32, R, R, a, pal.accent2, 'Alpana accent');
  const strands: [number, number][] = [[0.05, 26], [0.14, 34], [0.23, 20], [0.77, 20], [0.86, 34], [0.95, 26]];
  strands.forEach(([fx, len], i) => {
    const sw = 6 * u;
    const [fl, ce] = B.marigoldStrand(sw, len * u, Math.round(len / 5.2));
    c.path(W * fx - sw / 2, -1 * u, sw, len * u, fl, i % 2 ? pal.accent2 : mix(pal.accent2, pal.accent, 0.45), `Marigold strand ${i + 1}`);
    c.path(W * fx - sw / 2, -1 * u, sw, len * u, ce, pal.accent, `Marigold centres ${i + 1}`);
  });
  const [g1, g2] = B.garland(W * 0.5, 12 * u, 16);
  c.path(W * 0.25, 4 * u, W * 0.5, 12 * u, g1, pal.accent2, 'Garland');
  c.path(W * 0.25, 4 * u, W * 0.5, 12 * u, g2, pal.accent, 'Garland beads');
  inviteStack(c, k, 36 * u, H - R * 0.36 - 4 * u, { x: 14 * u, head: 12 });
}

/** Save the date: huge date numerals, names, a month calendar with the day circled (labels: month, start, days, day). */
export function p2WeddingSaveDate(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  c.rect(0, 0, W, H * 0.46, pal.accent, 'Top block');
  c.path(0, H * 0.46 - 5 * u, W, 10 * u, A.waveBand(W, 10 * u, 2 * u, 3), pal.bg, 'Wave');
  const L = k.labels ?? {};
  const top = c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x: 10 * u, y: 0, w: W - 20 * u, size: 3.2 * u, role: 'label', name: 'Kicker', color: pal.onAccent, align: 'center', maxLines: 1 }) : null,
      c.text(k.note ?? '12.12.26', { x: 6 * u, y: 0, w: W - 12 * u, size: 20 * u * s, role: 'num', name: 'Big date', color: pal.onAccent, align: 'center', maxLines: 1, lineH: 1 }),
      c.text(k.head, { x: 8 * u, y: 0, w: W - 16 * u, size: 9 * u * s, role: 'script', name: 'Names', color: pal.onAccent, align: 'center', maxLines: 2 }),
    ],
    { y0: 8 * u, y1: H * 0.42, gap: (s) => [2 * u * s, 2 * u * s], anchor: 'middle' },
  );
  void top;
  const month = L.month ?? '', start = Number(L.start ?? 0), days = Number(L.days ?? 31), day = Number(L.day ?? 12);
  const wd = (L.week ?? 'S M T W T F S').split(' ');
  const gx = 14 * u, gw = W - 28 * u, cs = gw / 7, gy = H * 0.5;
  const mt = c.text(month, { x: gx, y: gy, w: gw, size: 4 * u, role: 'head', name: 'Month', color: pal.ink, align: 'center', maxLines: 1 });
  const hy = mt.y + mt.h + 2.5 * u;
  wd.forEach((d, i) => c.text(d, { x: gx + i * cs, y: hy, w: cs, size: 2.4 * u, role: 'label', name: 'Weekday', color: pal.accent, align: 'center', maxLines: 1 }));
  const dy0 = hy + 5.5 * u, rowH = Math.min(7 * u, (H - 22 * u - dy0) / 6);
  const nums = Array.from({ length: days }, (_, i) => i + 1);
  const digits = /[০-৯]/.test(month) ? '০১২৩৪৫৬৭৮৯' : '0123456789';
  const loc = (n: number) => String(n).replace(/\d/g, (d) => digits[Number(d)]!);
  // one text per row keeps the object count low
  const rowsTxt: string[][] = [];
  nums.forEach((n) => { const p = start + n - 1; (rowsTxt[Math.floor(p / 7)] ??= Array(7).fill(''))[p % 7] = loc(n); });
  rowsTxt.forEach((row, ri) => row.forEach((t, ci) => {
    if (!t) return;
    const n = ri * 7 + ci - start + 1;
    const cx = gx + ci * cs + cs / 2, cy = dy0 + ri * rowH + rowH / 2;
    if (n === day) {
      c.path(cx - 3.6 * u, cy - 3.3 * u, 7.2 * u, 6.6 * u, B.heart(7.2 * u, 6.6 * u), pal.accent, 'Heart');
    }
    const tt = c.text(t, { x: gx + ci * cs, y: 0, w: cs, size: 2.6 * u, role: n === day ? 'head' : 'body', weight: n === day ? 700 : 400, name: 'Day', color: n === day ? pal.onAccent : pal.ink, align: 'center', maxLines: 1 });
    vcenter(tt, cy - (n === day ? 0.4 * u : 0));
  }));
  const by = H - 13 * u;
  c.text([k.place, k.sub].filter(Boolean).join(' · '), { x: 10 * u, y: by, w: W - 20 * u, size: 3 * u, name: 'Venue', color: pal.muted, align: 'center', maxLines: 2 });
}

/** Mughal arch wedding card: deep colour, double arch frame, paisley pair, corner rosettes. */
export function p2WeddingMughal(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(lin(180, pal.bg, pal.bg2));
  c.path(0, 0, W, H, B.starLattice(W, H, 14 * u, 0.2 * u), withAlpha(pal.accent, 0.12), 'Lattice');
  const fw = W - 16 * u, fh = H - 14 * u, fx = 8 * u, fy = 7 * u;
  c.path(fx, fy, fw, fh, B.mughalArch(fw, fh), withAlpha(pal.bg2, 0.9), 'Arch panel');
  c.path(fx, fy, fw, fh, B.mughalArchFrame(fw, fh, 1 * u), pal.accent, 'Arch frame');
  c.path(fx + 2.6 * u, fy + 3.6 * u, fw - 5.2 * u, fh - 3.6 * u, B.mughalArchFrame(fw - 5.2 * u, fh - 3.6 * u, 0.25 * u), pal.accent, 'Arch inner line');
  const mr = 16 * u;
  const [mm, ma] = A.rosette(mr, mr, 12);
  c.path(W / 2 - mr / 2, fy + 12 * u, mr, mr, mm, pal.accent, 'Medallion');
  c.path(W / 2 - mr / 2, fy + 12 * u, mr, mr, ma, pal.accent2, 'Medallion accent');
  const R = 22 * u;
  const [m, a] = A.rosette(R, R, 12);
  ([[fx - R * 0.3, H - R * 0.7], [W - fx - R * 0.7, H - R * 0.7]] as const).forEach(([x, y], i) => {
    c.path(x, y, R, R, m, pal.accent, `Corner rosette ${i + 1}`);
    c.path(x, y, R, R, a, pal.accent2, `Corner rosette accent ${i + 1}`);
  });
  inviteStack(c, k, fy + 33 * u, H - 22 * u, { x: fx + 9 * u, w: fw - 18 * u, head: 10, acc: pal.accent });
}

void mix;
