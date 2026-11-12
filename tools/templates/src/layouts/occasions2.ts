/** WP10-C occasion layouts (square fb-post and tall story; u = 1 % of the short side). */
import type { Ctx } from '../kit.ts';
import { lin, rad } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { withAlpha, mix, contrast } from '../color.ts';
import * as A from '../art.ts';
import * as B from './print2-art.ts';

/** Centred greeting block. */
function greet(c: Ctx, k: Copy, y0: number, y1: number, o: { x?: number; w?: number; ink?: string; muted?: string; acc?: string; head?: number; align?: 'center' | 'left'; anchor?: 'top' | 'middle' | 'bottom' } = {}) {
  const { W, H, u, pal } = c;
  const tall = H / W > 1.4 ? 1.25 : 1;
  const x = o.x ?? 9 * u, w = o.w ?? W - 2 * x, al = o.align ?? 'center';
  const ink = o.ink ?? pal.ink, muted = o.muted ?? pal.muted, acc = o.acc ?? pal.accent;
  return c.fitStack(
    (s) => [
      k.kicker ? c.text(k.kicker, { x, y: 0, w, size: 3.3 * u * tall, role: 'label', name: 'Kicker', color: acc, align: al, maxLines: 2 }) : null,
      c.text(k.head, { x, y: 0, w, size: (o.head ?? 12) * u * s * tall, role: 'head', name: 'Headline', color: ink, align: al }),
      k.head2 ? c.text(k.head2, { x, y: 0, w, size: 5.4 * u * s * tall, role: 'script', name: 'Second line', color: acc, align: al }) : null,
      k.sub ? c.text(k.sub, { x, y: 0, w, size: 3.8 * u * s * tall, name: 'Message', color: muted, align: al }) : null,
      k.brand ? c.text(k.brand, { x, y: 0, w, size: 3 * u * tall * Math.max(s, 0.9), role: 'label', name: 'Sender', color: ink, align: al, maxLines: 2 }) : null,
    ],
    { y0, y1, gap: (s) => [2.5 * u * s, 2 * u * s, 3 * u * s, 4 * u * s], anchor: o.anchor ?? 'middle' },
  );
}

/** Eid: faint star lattice, layered 8-point medallion with crescent, star band at the bottom. */
export function o2EidGeo(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(rad(0.5, 0.3, 1, pal.bg2, pal.bg));
  c.path(0, 0, W, H, B.starLattice(W, H, 14 * u, 0.25 * u), withAlpha(pal.accent, 0.14), 'Lattice');
  const R = Math.min(W, H) * 0.2, cy = H * 0.26;
  c.circle(W / 2, cy, R * 1.5, rad(0.5, 0.5, 0.5, withAlpha(pal.accent, 0.3), withAlpha(pal.accent, 0)), 'Glow');
  c.path(W / 2 - R, cy - R, 2 * R, 2 * R, B.star8(2 * R, 2 * R, 0.8), pal.accent, 'Medallion');
  c.path(W / 2 - R * 0.86, cy - R * 0.86, R * 1.72, R * 1.72, B.star8(R * 1.72, R * 1.72, 0.8), pal.bg, 'Medallion inner');
  c.path(W / 2 - R * 0.7, cy - R * 0.7, R * 1.4, R * 1.4, B.star8(R * 1.4, R * 1.4, 0.8), withAlpha(pal.accent, 0.25), 'Medallion core');
  const cr = R * 1.05;
  c.path(W / 2 - cr / 2, cy - cr / 2, cr, cr, A.crescent(cr, cr, 0.48, -35), pal.accent, 'Crescent');
  c.path(W / 2 + cr * 0.06, cy - cr * 0.2, cr * 0.3, cr * 0.3, B.starN(cr * 0.3, cr * 0.3, 5, 0.45), pal.accent2, 'Star');
  c.path(6 * u, H - 9 * u, W - 12 * u, 5 * u, B.starBand(W - 12 * u, 5 * u, 11), pal.accent, 'Star band');
  greet(c, k, cy + R + 4 * u, H - 12 * u, { head: 11 });
}

/** Eid / Ramadan: row of hanging lanterns at varied heights with glows, greeting below, arches at the bottom. */
export function o2EidLanterns(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(lin(180, pal.bg, pal.bg2));
  const tall = H / W > 1.4;
  const lens = [0.16, 0.3, 0.2, 0.36, 0.24];
  lens.forEach((len, i) => {
    const x = W * (0.12 + i * 0.19), lw = 11 * u, lh = 28 * u, ly = len * (tall ? H * 0.6 : H) * 0.7;
    c.rect(x - 0.15 * u, 0, 0.3 * u, ly, withAlpha(pal.accent, 0.8), `Cord ${i + 1}`);
    c.circle(x, ly + lh * 0.55, lw * 1.3, rad(0.5, 0.5, 0.5, withAlpha(pal.accent, 0.35), withAlpha(pal.accent, 0)), `Glow ${i + 1}`);
    c.path(x - lw / 2, ly, lw, lh, A.lantern(lw, lh), i % 2 ? pal.accent2 : pal.accent, `Lantern ${i + 1}`);
    c.path(x - lw * 0.12, ly + lh * 0.5, lw * 0.24, lh * 0.18, A.flame(lw * 0.24, lh * 0.18), pal.ink, `Flame ${i + 1}`, { opacity: 0.85 });
  });
  const aw = W / 5;
  for (let i = 0; i < 5; i++) c.path(i * aw + aw * 0.08, H - 14 * u, aw * 0.84, 16 * u, B.mughalArch(aw * 0.84, 16 * u), withAlpha(mix(pal.bg, '#000000', 0.3), 0.8), `Arch ${i + 1}`);
  greet(c, k, (tall ? H * 0.42 : H * 0.48), H - 17 * u, { head: 10 });
}

/** Pohela Boishakh: two rows of bunting, sun with rays, river with a sail boat. */
export function o2BoishakhMela(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const sr = Math.min(W, H) * 0.5;
  c.path(W / 2 - sr / 2, H * 0.28 - sr / 2, sr, sr, B.sunRays(sr, sr, 20, 0.55), withAlpha(pal.accent2, 0.35), 'Sun');
  [[0, 22, 9], [5 * u, 34, 11]].forEach(([y, hh, n], j) => {
    const b = B.bunting(W, hh! * u, n!, 3);
    c.path(0, y!, W, hh! * u, b.cord, pal.ink, `Bunting cord ${j + 1}`, { opacity: 0.6 });
    [pal.accent, pal.accent2, mix(pal.accent, '#1b7a3a', 0.85)].forEach((col, i) => c.path(0, y!, W, hh! * u, b.flags[i]!, col, `Bunting flags ${j + 1}.${i + 1}`));
  });
  const wh = 18 * u;
  c.path(0, H - wh, W, wh, A.waveBand(W, wh, 2 * u, 3), withAlpha(pal.accent, 0.18), 'River back');
  c.path(0, H - wh * 0.6, W, wh * 0.6, A.waveBand(W, wh * 0.6, 1.5 * u, 4, 1), withAlpha(pal.accent, 0.3), 'River front');
  const [hull, sail] = B.boat(22 * u, 16 * u);
  c.path(W * 0.68, H - wh - 9 * u, 22 * u, 16 * u, sail, pal.accent2, 'Sail');
  c.path(W * 0.68, H - wh - 9 * u, 22 * u, 16 * u, hull, pal.ink, 'Boat');
  greet(c, k, 36 * u, H - wh - 2 * u, { head: 12 });
}

/** Composition variant per template id (families must not look like re-colours of one card). */
const VARIANT: Record<string, number> = {
  'ek2-letters-bn': 0, 'ek2-letters-intl': 1, 'ek2-letters-org-bn': 2, 'ek2-letters-prog-bn': 3,
  'vd2-numeral-bn': 0, 'vd2-numeral-en': 1, 'vd2-numeral-light-bn': 2, 'vd2-numeral-office-bn': 3,
  'id2-numeral-dark-bn': 0, 'id2-numeral-bn': 1, 'id2-numeral-light-bn': 2, 'id2-numeral-en': 3,
  'bd2-cake-bn': 0, 'bd2-cake-kid-story': 0, 'bd2-cake-en': 1, 'bd2-cake-office': 2, 'bd2-cake-wife-bn': 3,
  'cd2-lily-bn': 0, 'cd2-lily-en': 1, 'cd2-lily-office': 2, 'cd2-lily-shok-bn': 3,
};
const variant = (c: Ctx) => VARIANT[c.id] ?? 0;

/**
 * Ekushey. v0: faint letters, red sun, Shaheed Minar at the bottom. v1: minar left on a red sun, text right.
 * v2: a band of large letters across the middle, text above, small minar below. v3: text top-left, sun top-right,
 * wide minar silhouette along the bottom.
 */
export function o2EkusheyLetters(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  c.bg(lin(180, pal.bg, pal.bg2));
  const v = variant(c);
  const letters = 'অ আ ই ঈ উ ক খ গ ঘ চ ছ জ ত থ দ ন প ব ম র ল স হ'.split(' ');
  const S = Math.min(W, H);
  const letter = (x: number, y: number, size: number, op: number) => {
    const t = c.text(letters[Math.floor(r() * letters.length)]!, { x, y, w: size * 1.4, size, role: 'head', name: 'Letter', color: pal.ink, align: 'center', maxLines: 1, extra: { opacity: op } });
    c.overlapOk.add(t.id);
  };
  if (v === 1) {
    for (let i = 0; i < 10; i++) letter(W * 0.48 + r() * (W * 0.36), r() * H * 0.85, (5 + r() * 6) * u, 0.06 + r() * 0.05);
    c.rect(0, 0, W * 0.44, H, withAlpha(pal.accent, 0.1), 'Side wash');
    const sr = W * 0.17;
    c.circle(W * 0.22, H * 0.42, sr, pal.accent, 'Red sun');
    const mw = W * 0.4, mh = mw * 0.62;
    c.path(W * 0.02, H - mh - 4 * u, mw, mh, A.shaheedMinar(mw, mh), pal.ink, 'Shaheed Minar');
    c.rect(0, H - 4 * u, W * 0.44, 4 * u, pal.ink, 'Ground');
    c.rect(W * 0.46, 10 * u, 0.5 * u, H - 20 * u, pal.accent, 'Divider');
    greet(c, k, 9 * u, H - 9 * u, { x: W * 0.5, w: W * 0.44, head: 9, align: 'left', acc: pal.accent });
    return;
  }
  if (v === 2) {
    const by = H * 0.5, bh = S * 0.22;
    c.rect(0, by, W, bh, pal.accent, 'Letter band');
    for (let i = 0; i < 7; i++) {
      const t = c.text(letters[(i * 5) % letters.length]!, { x: (i / 7) * W, y: by + bh * 0.04, w: W / 7, size: bh * 0.66, role: 'head', name: 'Band letter', color: pal.onAccent, align: 'center', maxLines: 1, extra: { opacity: 0.22 } });
      c.overlapOk.add(t.id);
    }
    const mw = S * 0.34, mh = mw * 0.5;
    c.path(W / 2 - mw / 2, by + bh + 4 * u, mw, mh, A.shaheedMinar(mw, mh), pal.ink, 'Shaheed Minar');
    c.rect(W / 2 - mw * 0.7, by + bh + 4 * u + mh, mw * 1.4, 0.6 * u, pal.ink, 'Ground line');
    greet(c, k, 8 * u, by - 4 * u, { head: 10, acc: pal.accent, anchor: 'middle' });
    return;
  }
  if (v === 3) {
    for (let i = 0; i < 8; i++) letter(r() * (W - 16 * u), H * 0.48 + r() * H * 0.14, (5 + r() * 5) * u, 0.07);
    const sr = S * 0.13;
    c.circle(W - 9 * u - sr, 9 * u + sr, sr, pal.accent, 'Red sun');
    c.path(W - 9 * u - sr * 2.4, 9 * u - sr * 0.4, sr * 2.8, sr * 2.8, A.ring(sr * 2.8, sr * 2.8, 0.4 * u), withAlpha(pal.accent, 0.4), 'Sun ring');
    const mw = W * 0.92, mh = mw * 0.32;
    c.path(W / 2 - mw / 2, H - mh - 6 * u, mw, mh, A.shaheedMinar(mw, mh), pal.ink, 'Shaheed Minar');
    c.rect(0, H - 6 * u, W, 6 * u, pal.ink, 'Ground');
    greet(c, k, 9 * u, H - mh - 10 * u, { x: 9 * u, w: W * 0.6, head: 10, align: 'left', acc: pal.accent, anchor: 'top' });
    return;
  }
  for (let i = 0; i < 14; i++) letter(r() * (W - 18 * u), r() * (H * 0.5), (6 + r() * 8) * u, 0.08 + r() * 0.08);
  const sr = S * 0.15;
  c.circle(W / 2, H - S * 0.3, sr, pal.accent, 'Red sun');
  const mw = S * 0.56, mh = mw * 0.5;
  c.path(W / 2 - mw / 2, H - mh - 4 * u, mw, mh, A.shaheedMinar(mw, mh), pal.ink, 'Shaheed Minar');
  c.rect(0, H - 4 * u, W, 4 * u, pal.ink, 'Ground');
  greet(c, k, 8 * u, H - S * 0.3 - sr - 3 * u, { head: 10, acc: pal.accent, anchor: 'middle' });
}

/**
 * Victory / Independence. v0: numeral in a flag disc with rays. v1: numeral huge at the left with an edge bar, disc
 * and rays top-right. v2: striped colour band carrying the numeral, text below. v3: text on top, numeral on a large
 * disc rising from the bottom edge.
 */
export function o2NationalNumeral(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const v = variant(c);
  const numCol = contrast(pal.ink, pal.accent2) >= 3 ? pal.ink : pal.onAccent2 ?? pal.bg;
  const tall = H / W > 1.4 ? 1.3 : 1;
  if (v === 1) {
    const R = W * 0.3;
    c.path(W - R * 1.6, -R * 0.6, R * 2.4, R * 2.4, A.sunburst(R * 2.4, R * 2.4, 24, R * 0.3), withAlpha(pal.accent, 0.1), 'Rays');
    c.circle(W - R * 0.4, R * 0.6, R * 0.55, pal.accent2, 'Flag disc');
    c.rect(0, 0, 2.4 * u, H, pal.accent, 'Edge bar');
    const n = c.text(k.note ?? '১৬', { x: 7 * u, y: 5 * u, w: W * 0.62, size: 40 * u, role: 'num', name: 'Big number', color: pal.accent, align: 'left', maxLines: 1, lineH: 1 });
    c.rect(8 * u, n.y + n.h + 2 * u, 20 * u, 1 * u, pal.accent2, 'Rule');
    greet(c, k, n.y + n.h + 6 * u, H - 7 * u, { x: 8 * u, w: W - 16 * u, head: 9, align: 'left', anchor: 'top' });
    return;
  }
  if (v === 2) {
    const by = 10 * u, bh = H * 0.36;
    c.rect(0, by, W, bh, pal.accent, 'Stripe band');
    c.path(0, by, W, bh, A.stripes(W, bh, 14, 0.5), withAlpha(pal.onAccent, 0.06), 'Band stripes');
    c.rect(0, by + bh, W, 1.6 * u, pal.accent2, 'Band edge');
    c.circle(W * 0.82, by + bh / 2, bh * 0.32, pal.accent2, 'Flag disc');
    const n = c.text(k.note ?? '১৬', { x: 8 * u, y: 0, w: W * 0.6, size: bh * 0.78, role: 'num', name: 'Big number', color: pal.onAccent, align: 'left', maxLines: 1, lineH: 1 });
    n.y = Math.round((by + bh / 2 - n.h / 2) * 100) / 100;
    greet(c, k, by + bh + 6 * u, H - 7 * u, { head: 9 });
    return;
  }
  if (v === 3) {
    const R = W * 0.42;
    const cy = H + R * 0.25;
    c.path(W / 2 - R * 1.5, cy - R * 1.5, R * 3, R * 3, A.sunburst(R * 3, R * 3, 32, R * 0.4), withAlpha(pal.accent, 0.09), 'Rays');
    c.circle(W / 2, cy, R, pal.accent2, 'Flag disc');
    c.path(W / 2 - R - 1.2 * u, cy - R - 1.2 * u, 2 * R + 2.4 * u, 2 * R + 2.4 * u, A.ring(2 * R + 2.4 * u, 2 * R + 2.4 * u, 0.6 * u), pal.accent, 'Disc ring');
    const n = c.text(k.note ?? '১৬', { x: 4 * u, y: 0, w: W - 8 * u, size: R * 0.5, role: 'num', name: 'Big number', color: numCol, align: 'center', maxLines: 1, lineH: 1 });
    n.y = Math.round((cy - R * 0.62 - n.h / 2) * 100) / 100;
    greet(c, k, 8 * u, cy - R - 5 * u, { head: 9 * tall, anchor: 'middle' });
    return;
  }
  const R = Math.min(W, H) * 0.55;
  c.path(W / 2 - R, H * 0.3 - R, 2 * R, 2 * R, A.sunburst(2 * R, 2 * R, 28, R * 0.2), withAlpha(pal.accent, 0.08), 'Rays');
  c.circle(W / 2, (8 + 22) * u * tall, 24 * u * tall, pal.accent2, 'Flag disc');
  c.path(W / 2 - 27 * u * tall, (8 - 3) * u * tall, 54 * u * tall, 54 * u * tall, B.circ(27 * u * tall, 27 * u * tall, 27 * u * tall) + B.circHole(27 * u * tall, 27 * u * tall, 26.4 * u * tall), pal.accent, 'Disc ring');
  const n = c.text(k.note ?? '১৬', { x: 4 * u, y: 0, w: W - 8 * u, size: 34 * u * tall, role: 'num', name: 'Big number', color: numCol, align: 'center', maxLines: 1, lineH: 1 });
  n.y = Math.round(((8 + 22) * u * tall - n.h / 2) * 100) / 100;
  const by = (8 + 49) * u * tall + 2 * u;
  c.rect(W * 0.2, by, W * 0.6, 1 * u, pal.accent, 'Rule');
  c.circle(W / 2, by + 0.5 * u, 1.8 * u, pal.accent2, 'Rule dot');
  greet(c, k, by + 4 * u, H - 7 * u, { head: 9 });
}

/** Durga Puja: dhak with kash plume, temple arch line, marigold strands at the sides. */
export function o2PujaDhak(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(rad(0.5, 0.35, 1, pal.surface, pal.bg));
  const dw = Math.min(W, H) * 0.44, dh = dw * 0.95;
  const d = B.dhak(dw, dh);
  const dy = H * 0.06;
  c.path(W / 2 - dw / 2, dy, dw, dh, d.plume, pal.ink, 'Plume', { opacity: 0.15 });
  c.path(W / 2 - dw / 2, dy, dw, dh, d.drum, pal.accent, 'Dhak');
  c.path(W / 2 - dw / 2, dy, dw, dh, d.ropes, pal.accent2, 'Dhak ropes');
  [[0.06, 0.5], [0.94, 0.5], [0.15, 0.32], [0.85, 0.32]].forEach(([fx, fl], i) => {
    const sw = 6 * u, len = H * fl!;
    const [fl1, ce] = B.marigoldStrand(sw, len, Math.round(len / (5.6 * u)));
    c.path(W * fx! - sw / 2, 0, sw, len, fl1, pal.accent2, `Marigold ${i + 1}`);
    c.path(W * fx! - sw / 2, 0, sw, len, ce, pal.accent, `Marigold centre ${i + 1}`);
  });
  c.path(0, H - 6 * u, W, 6 * u, A.zigzag(W, 6 * u, 24), pal.accent, 'Border');
  greet(c, k, dy + dh + 3 * u, H - 9 * u, { head: 11, x: 20 * u });
}

/**
 * Birthday. v0: bunting, confetti, cake at the bottom. v1: cake on layered discs at the right, text left.
 * v2: arch window holding the cake at the top, text below, confetti only at the edges. v3: oversized headline,
 * small cake badge in a scalloped circle top-right, bunting along the bottom.
 */
export function o2BirthdayCake(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  c.bg(lin(180, pal.bg, pal.bg2));
  const v = variant(c);
  const cakeAt = (x: number, y: number, cw: number) => {
    const ch = cw * 0.95, ck = B.cake(cw, ch);
    c.path(x, y, cw, ch, ck.plate, withAlpha(pal.ink, 0.25), 'Plate');
    c.path(x, y, cw, ch, ck.body, pal.accent, 'Cake');
    c.path(x, y, cw, ch, ck.icing, pal.surface, 'Icing');
    c.path(x, y, cw, ch, ck.candles, pal.accent2, 'Candles');
    c.path(x, y, cw, ch, ck.flames, '#f59e0b', 'Flames');
    return ch;
  };
  if (v === 1) {
    c.path(0, 0, W, H, A.confetti(W, H, r, 26, 1.4 * u), withAlpha(pal.accent2, 0.6), 'Confetti');
    const R = W * 0.36;
    c.circle(W - R * 0.55, H / 2, R, withAlpha(pal.accent, 0.16), 'Disc');
    c.circle(W - R * 0.55, H / 2, R * 0.8, withAlpha(pal.accent, 0.12), 'Disc inner');
    const cw = W * 0.4;
    cakeAt(W - cw - 4 * u, H / 2 - cw * 0.5, cw);
    greet(c, k, 9 * u, H - 9 * u, { x: 8 * u, w: W * 0.46, head: 11, align: 'left' });
    return;
  }
  if (v === 2) {
    c.path(0, 0, W * 0.16, H, A.confetti(W * 0.16, H, r, 14, 1.4 * u), withAlpha(pal.accent, 0.6), 'Confetti left');
    c.path(W * 0.84, 0, W * 0.16, H, A.confetti(W * 0.16, H, r, 14, 1.4 * u), withAlpha(pal.accent2, 0.7), 'Confetti right');
    const aw = W * 0.5, ah = H * 0.46;
    c.path(W / 2 - aw / 2, 7 * u, aw, ah, `M0 ${ah}V${aw / 2}A${aw / 2} ${aw / 2} 0 0 1 ${aw} ${aw / 2}V${ah}Z`, withAlpha(pal.accent2, 0.3), 'Arch fill');
    c.path(W / 2 - aw / 2, 7 * u, aw, ah, A.archFrame(aw, ah, 0.8 * u), pal.accent, 'Arch');
    const cw = aw * 0.72;
    cakeAt(W / 2 - cw / 2, 7 * u + ah - cw * 0.95 - 1 * u, cw);
    greet(c, k, 7 * u + ah + 4 * u, H - 7 * u, { head: 11 });
    return;
  }
  if (v === 3) {
    c.path(0, 0, W, H * 0.6, A.confetti(W, H * 0.6, r, 24, 1.4 * u), withAlpha(pal.accent, 0.5), 'Confetti');
    const b = B.bunting(W, 14 * u, 9, 2);
    c.path(0, H - 14 * u, W, 14 * u, b.cord, pal.ink, 'Bunting cord', { opacity: 0.5, flipY: true });
    c.path(0, H - 14 * u, W, 14 * u, b.flags[0]!, pal.accent, 'Bunting flags', { flipY: true });
    c.path(0, H - 14 * u, W, 14 * u, b.flags[1]!, pal.accent2, 'Bunting flags 2', { flipY: true });
    const R = W * 0.15;
    c.path(W - 8 * u - 2 * R, 8 * u, 2 * R, 2 * R, A.scallop(2 * R, 2 * R, 22), pal.accent2, 'Badge');
    c.circle(W - 8 * u - R, 8 * u + R, R * 0.8, pal.surface, 'Badge centre');
    cakeAt(W - 8 * u - R - R * 0.55, 8 * u + R - R * 0.5, R * 1.1);
    greet(c, k, 8 * u + 2 * R + 3 * u, H - 17 * u, { x: 8 * u, w: W - 16 * u, head: 14, align: 'left', anchor: 'middle' });
    return;
  }
  c.path(0, 0, W, H, A.confetti(W, H, r, 40, 1.6 * u), withAlpha(pal.accent, 0.6), 'Confetti');
  c.path(0, 0, W, H, A.confetti(W, H, r, 30, 1.4 * u), withAlpha(pal.accent2, 0.7), 'Confetti 2');
  const b = B.bunting(W, 14 * u, 9, 2);
  c.path(0, 0, W, 14 * u, b.cord, pal.ink, 'Bunting cord', { opacity: 0.5 });
  c.path(0, 0, W, 14 * u, b.flags[0]!, pal.accent, 'Bunting flags');
  c.path(0, 0, W, 14 * u, b.flags[1]!, pal.accent2, 'Bunting flags 2');
  const cw = Math.min(W, H) * (H / W > 1.4 ? 0.7 : 0.5), ch = cw * 0.95;
  const cy = H - ch - 6 * u;
  cakeAt(W / 2 - cw / 2, cy, cw);
  greet(c, k, 16 * u, cy - 3 * u, { head: 13 });
}

/**
 * Condolence. v0: lily on top, centred text. v1: lily column at the left with a vertical rule, text left-aligned.
 * v2: large faint lily watermark at the bottom right, text top-left. v3: small lilies in two corners, text centred
 * inside a thin inset frame.
 */
export function o2CondolenceLily(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const v = variant(c);
  const lilyAt = (cx: number, cy: number, R: number, op = 1, stem = true) => {
    const [p, s] = B.lily(2 * R, 2 * R);
    c.path(cx - R, cy - R, 2 * R, 2 * R, p, pal.surface, 'Lily', { stroke: { c: pal.accent, w: 0.35 * u }, opacity: op });
    c.path(cx - R, cy - R, 2 * R, 2 * R, s, pal.accent2, 'Lily centre', { opacity: op });
    if (stem) c.path(cx - 0.25 * u, cy + R * 0.8, 0.5 * u, R * 0.6, B.rect(0, 0, 0.5 * u, R * 0.6), pal.accent, 'Stem', { opacity: op });
  };
  if (v === 1) {
    c.rect(0, 0, 2.4 * u, H, pal.accent, 'Side band');
    const R = W * 0.13;
    lilyAt(W * 0.2, H * 0.3, R);
    lilyAt(W * 0.2, H * 0.64, R * 0.7);
    c.rect(W * 0.38, 12 * u, 0.3 * u, H - 24 * u, withAlpha(pal.accent, 0.6), 'Rule');
    greet(c, k, 10 * u, H - 10 * u, { x: W * 0.44, w: W * 0.48, head: 9, align: 'left', acc: pal.muted });
    return;
  }
  if (v === 2) {
    c.rect(0, 0, W, 2.4 * u, pal.accent, 'Top band');
    lilyAt(W * 0.78, H * 0.78, W * 0.3, 0.35, false);
    c.rect(9 * u, 12 * u, 14 * u, 0.6 * u, pal.accent, 'Short rule');
    greet(c, k, 16 * u, H * 0.62, { x: 9 * u, w: W * 0.72, head: 10, align: 'left', acc: pal.muted, anchor: 'top' });
    return;
  }
  if (v === 3) {
    c.path(4 * u, 4 * u, W - 8 * u, H - 8 * u, A.frameD(W - 8 * u, H - 8 * u, 0.25 * u), pal.accent, 'Frame');
    const R = W * 0.1;
    lilyAt(4 * u + R * 1.2, 4 * u + R * 1.1, R, 1, false);
    lilyAt(W - 4 * u - R * 1.2, H - 4 * u - R * 1.3, R, 1, false);
    greet(c, k, H * 0.22, H * 0.78, { x: 14 * u, head: 10, acc: pal.muted });
    return;
  }
  c.rect(0, 0, W, 2.4 * u, pal.accent, 'Top band');
  c.rect(0, H - 2.4 * u, W, 2.4 * u, pal.accent, 'Bottom band');
  const R = Math.min(W, H) * 0.22, cy = H * 0.24;
  lilyAt(W / 2, cy, R);
  greet(c, k, cy + R * 1.5 + 2 * u, H - 8 * u, { head: 11, acc: pal.muted });
}
