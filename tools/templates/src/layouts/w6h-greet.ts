/**
 * W6-H greeting-card layouts (5 x 7 portrait; several also 6 x 4 landscape): script word over watercolour, quiet lily
 * sympathy, congratulations burst, tulip vase, new-baby moon, layered birthday cake, leaf wreath, folded card (front +
 * inside), typographic word stack, paper-cut landscape, ribbon and tag. Original compositions and art (w6h-kit).
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  hs, tx, rd, rdL, wash, branch, bloom, blossom, lily, rays, confetti, laurel, moonD, cloudD, bow, spark, divider, grain, end, an, E, loop, withAlpha, mix,
  circ, circH, poly, rr, stem, qpts, NONE, type Pt,
} from './w6h-kit.ts';
import type { TextObj } from '@art/schema';

type S = ReturnType<typeof hs>;
/** Message block: optional line, message, signature, fitted in [y0, y1]. */
function msg(c: Ctx, s: S, k: Copy, x: number, w: number, y0: number, y1: number, o: { bg?: string; align?: TextObj['align']; delay?: number; size?: number } = {}) {
  const u = c.u, t = s.t, bg = o.bg ?? t.bg, al = o.align ?? 'center';
  const made: (TextObj | null)[] = [];
  const res = c.fitStack((kk) => {
    made.length = 0;
    made.push(
      tx(c, k.sub, { x, y: 0, w, size: Math.max(2.15, (o.size ?? 3.2) * kk), face: s.y.b, color: rd(t.muted, bg), name: 'Message', align: al, lines: 5 }),
      tx(c, k.author, { x, y: 0, w, size: Math.max(2.4, 5 * kk), face: s.y.s, color: rd(t.accent, bg), name: 'Signature', align: al, lines: 1 }),
    );
    return made;
  }, { y0, y1, gap: () => 2.5 * u, anchor: 'middle' });
  made.forEach((m, i) => an(m, E('fade', (o.delay ?? 1200) + i * 300, 600)));
  return res;
}
/** Kicker + big head in a face, fitted. */
function headline(c: Ctx, s: S, k: Copy, x: number, w: number, y0: number, y1: number, o: { size: number; face?: 'h' | 's' | 'i' | 'n'; bg?: string; color?: string; align?: TextObj['align']; delay?: number; lines?: number; anchor?: 'top' | 'middle' | 'bottom' }) {
  const u = c.u, t = s.t, bg = o.bg ?? t.bg, al = o.align ?? 'center';
  const made: (TextObj | null)[] = [];
  const res = c.fitStack((kk) => {
    made.length = 0;
    made.push(
      tx(c, k.kicker, { x, y: 0, w, size: 2.4, face: s.y.l, color: rd(t.accent, bg), name: 'Kicker', align: al, lines: 2 }),
      tx(c, k.head, { x, y: 0, w, size: o.size * kk, face: s.y[o.face ?? 's'], color: o.color ?? rd(t.ink, bg, 3), name: 'Headline', align: al, lines: o.lines ?? 3 }),
    );
    return made;
  }, { y0, y1, gap: () => 1.6 * u, anchor: o.anchor ?? 'middle' });
  an(made[0] ?? null, E('fade', o.delay ?? 300, 500));
  an(made[1] ?? null, E('rise', (o.delay ?? 300) + 250, 900));
  return res;
}

/** Script word over watercolour (portrait or landscape): big script head, wash behind, short message. */
export function g6Script(c: Ctx, k: Copy) {
  const s = hs(c, k), { t } = s, { W, H, u } = c, land = W > H;
  c.bg(t.bg);
  an(wash(c, W * 0.1, land ? H * 0.1 : H * 0.18, W * 0.8, land ? H * 0.55 : H * 0.4, t.wash, 5, 0.75), E('fade', 0, 900));
  an(c.path(0, 0, W, H, branch([W * 0.05, land ? H * 0.9 : H * 0.95], [W * 0.1, land ? H * 0.6 : H * 0.75], [W * 0.3, land ? H * 0.72 : H * 0.85], 'olive', 5 * u, c.r), withAlpha(t.leaf, 0.8), 'Sprig'), E('wipe', 600, 800));
  const r = headline(c, s, k, 10 * u, W - 20 * u, land ? 10 * u : H * 0.16, land ? H * 0.62 : H * 0.6, { size: land ? 16 : 17, lines: 2 });
  msg(c, s, k, W * 0.2, W * 0.6, r.bottom + 3 * u, H - 9 * u);
  end(c, k, 6500);
}

/** Quiet sympathy: one lily stem, generous space, small serif message. */
export function g6Lily(c: Ctx, k: Copy) {
  const s = hs(c, k), { t } = s, { W, H, u } = c;
  c.bg(t.bg);
  const lw = W * 0.34, lh = H * 0.46, [st, fl] = lily(lw, lh);
  an(c.path(W / 2 - lw / 2, 10 * u, lw, lh, st, t.leaf, 'Lily stem'), E('rise', 100, 1000));
  an(c.path(W / 2 - lw / 2, 10 * u, lw, lh, fl, t.surface, 'Lily flower', { stroke: { c: t.accent, w: 0.2 * u } }), E('fade', 500, 900));
  const r = headline(c, s, k, 12 * u, W - 24 * u, 10 * u + lh + 4 * u, H * 0.74, { size: 7, face: 'i', lines: 2 });
  msg(c, s, k, 14 * u, W - 28 * u, r.bottom + 2 * u, H - 9 * u, { size: 2.9 });
  end(c, k, 7000);
}

/** Congratulations burst: rays from the centre, confetti, heavy display type in a badge. */
export function g6Burst(c: Ctx, k: Copy) {
  const s = hs(c, k), { t } = s, { W, H, u } = c, land = W > H;
  c.bg(t.bg);
  const R = Math.hypot(W, H);
  let rd0 = '';
  for (let i = 0; i < 28; i++) { const a0 = (i / 28) * Math.PI * 2, a1 = a0 + Math.PI / 28; rd0 += poly([[W / 2, H * 0.42], [W / 2 + Math.cos(a0) * R, H * 0.42 + Math.sin(a0) * R], [W / 2 + Math.cos(a1) * R, H * 0.42 + Math.sin(a1) * R]]); }
  an(c.path(0, 0, W, H, rd0, withAlpha(t.accent2, 0.35), 'Rays'), E('fade', 0, 800), loop('spin', 20000));
  const box = { x: W * 0.12, y: H * 0.18, w: W * 0.76, h: H * 0.5 };
  [t.accent, t.leaf, t.accent2].forEach((col, i) => an(c.path(0, 0, W, H, confetti(c, W, H, 26, 1.8 * u, box), col, `Confetti ${i + 1}`), E('drop', 200 + i * 150, 900)));
  const D = Math.min(W, H) * (land ? 0.66 : 0.72);
  an(c.circle(W / 2, H * 0.42, D / 2, t.surface, 'Badge', { stroke: { c: t.accent, w: 0.6 * u } }), E('pop', 300, 700));
  headline(c, s, k, W / 2 - D * 0.38, D * 0.76, H * 0.42 - D * 0.36, H * 0.42 + D * 0.36, { size: 11, face: 'h', bg: t.surface, lines: 3 });
  msg(c, s, k, W * 0.12, W * 0.76, H * 0.42 + D / 2 + 3 * u, H - 6 * u, { size: 3 });
  end(c, k, 6000);
}

/** Tulip vase: blooms on curved stems in a round vase, message below. */
export function g6Vase(c: Ctx, k: Copy) {
  const s = hs(c, k), { t } = s, { W, H, u } = c;
  c.bg(t.bg);
  const vw = W * 0.26, vh = vw * 1.1, vx = W / 2 - vw / 2, vy = H * 0.34;
  const tops: Pt[] = [[W * 0.32, H * 0.1], [W * 0.5, H * 0.06], [W * 0.68, H * 0.11], [W * 0.41, H * 0.18], [W * 0.6, H * 0.19]];
  tops.forEach((p, i) => {
    an(c.path(0, 0, W, H, stem(qpts([W / 2 + (i - 2) * 1.2 * u, vy + vh * 0.3], [(W / 2 + p[0]) / 2, (vy + p[1]) / 2 + 4 * u], p, 20), 0.6 * u) + (i % 2 ? '' : branch([W / 2, vy + 2 * u], [W / 2 + (i - 2) * 6 * u, vy - 10 * u], [W / 2 + (i - 2) * 12 * u, vy - 14 * u], 'willow', 3 * u, c.r)), t.leaf, `Stem ${i + 1}`), E('rise', 200 + i * 120, 800));
    const D = 10 * u, [o, inn, ce] = bloom(D, c.r, 6);
    an([c.path(p[0] - D / 2, p[1] - D / 2, D, D, o, i % 2 ? t.accent2 : t.accent, `Bloom ${i + 1}`), c.path(p[0] - D / 2, p[1] - D / 2, D, D, inn, mix(i % 2 ? t.accent2 : t.accent, '#ffffff', 0.3), `Bloom inner ${i + 1}`), c.path(p[0] - D / 2, p[1] - D / 2, D, D, ce, t.ink, `Bloom centre ${i + 1}`)], E('pop', 700 + i * 120, 500));
  });
  an(c.path(vx, vy, vw, vh, `M${vw * 0.3} 0H${vw * 0.7}V${vh * 0.12}C${vw} ${vh * 0.25} ${vw * 1.02} ${vh * 0.8} ${vw * 0.78} ${vh}H${vw * 0.22}C${-vw * 0.02} ${vh * 0.8} 0 ${vh * 0.25} ${vw * 0.3} ${vh * 0.12}Z`, t.surface, 'Vase', { stroke: { c: t.accent, w: 0.3 * u } }), E('rise', 100, 700));
  an(c.rect(vx + vw * 0.12, vy + vh * 0.48, vw * 0.76, 0.6 * u, t.accent2, 'Vase band'), E('fade', 400, 400));
  const r = headline(c, s, k, 10 * u, W - 20 * u, vy + vh + 4 * u, H * 0.8, { size: 9, lines: 2 });
  msg(c, s, k, 14 * u, W - 28 * u, r.bottom + 1.5 * u, H - 8 * u, { size: 2.9 });
  end(c, k, 7000);
}

/** New baby: crescent moon cradled by clouds with stars, name and birth details (items "label|value"). */
export function g6Moon(c: Ctx, k: Copy) {
  const s = hs(c, k), { t } = s, { W, H, u } = c;
  c.bg({ t: 'linear', angle: 180, stops: [{ o: 0, c: t.bg2 }, { o: 0.6, c: t.bg }] });
  const D = W * 0.36;
  an(c.path(W / 2 - D / 2, 10 * u, D, D, moonD(D), t.accent2, 'Moon', { rot: -20 }), E('rise', 100, 900), loop('breathe', 3000));
  an(c.path(W * 0.18, 10 * u + D * 0.62, W * 0.4, W * 0.2, cloudD(W * 0.4, W * 0.2), t.surface, 'Cloud left'), E('pan', 300, 800));
  an(c.path(W * 0.46, 10 * u + D * 0.72, W * 0.36, W * 0.18, cloudD(W * 0.36, W * 0.18), t.surface, 'Cloud right'), E('pan-right', 400, 800));
  for (const [x, y, z] of [[0.15, 0.08, 5], [0.82, 0.1, 6], [0.88, 0.25, 4], [0.1, 0.27, 4]] as const) an(c.path(W * x, H * y, z * u, z * u, spark(z * u, 0.2), t.accent, 'Star'), E('pop', 600, 400), loop('pulse', 1800));
  const r = headline(c, s, k, 10 * u, W - 20 * u, 10 * u + D + 8 * u, H * 0.72, { size: 11, lines: 2 });
  const it = (k.items ?? []).map((x) => x.split('|'));
  const cw = (W - 20 * u) / Math.max(1, it.length);
  it.forEach(([l, v], i) => {
    const a = tx(c, l, { x: 10 * u + i * cw, y: r.bottom + 4 * u, w: cw, size: 2.2, face: s.y.l, color: rd(t.accent, t.bg), name: `Stat label ${i + 1}`, lines: 1 })!;
    const b = tx(c, v, { x: 10 * u + i * cw, y: a.y + a.h + 0.6 * u, w: cw, size: 3, face: s.y.b, color: t.ink, name: `Stat ${i + 1}`, lines: 1 });
    an([a, b], E('fade', 1300 + i * 150, 500));
  });
  msg(c, s, k, 12 * u, W - 24 * u, r.bottom + (it.length ? 14 * u : 3 * u), H - 8 * u, { size: 2.8 });
  end(c, k, 7000);
}

/** Layered cake: three tiers with drips, candles with flames; "happy birthday" lettering. */
export function g6Cake(c: Ctx, k: Copy) {
  const s = hs(c, k), { t } = s, { W, H, u } = c, land = W > H;
  c.bg(t.bg);
  const cw = land ? W * 0.32 : W * 0.5, cx = land ? W * 0.27 : W / 2, base = land ? H - 12 * u : H * 0.5;
  const tiers = [[1, 0.32], [0.78, 0.27], [0.56, 0.24]] as const;
  let y = base;
  const cols = [t.accent, t.accent2, mix(t.accent, t.accent2, 0.5)];
  an(c.rect(cx - cw * 0.62, base, cw * 1.24, 1.6 * u, t.ink, 'Cake stand', { radius: 0.8 * u }), E('fade', 0, 500));
  tiers.forEach(([k0, h0], i) => {
    const w = cw * k0, h = cw * h0;
    y -= h;
    const drip = `M0 0H${w.toFixed(1)}V${(h * 0.3).toFixed(1)}` + Array.from({ length: 7 }, (_, j) => { const x1 = w - (j + 0.5) * w / 7, x2 = w - (j + 1) * w / 7; return `Q${x1.toFixed(1)} ${(h * (j % 2 ? 0.55 : 0.38)).toFixed(1)} ${x2.toFixed(1)} ${(h * 0.3).toFixed(1)}`; }).join('') + 'Z';
    an([c.rect(cx - w / 2, y, w, h, cols[i]!, `Tier ${i + 1}`, { radius: 0.8 * u }), c.path(cx - w / 2, y, w, h, drip, t.surface, `Icing ${i + 1}`)], E('drop', 200 + i * 250, 700));
  });
  const n = Number(k.labels?.candles ?? 3);
  for (let i = 0; i < n; i++) {
    const x = cx - (n - 1) * 2.4 * u + i * 4.8 * u;
    an(c.rect(x - 0.6 * u, y - 7 * u, 1.2 * u, 7 * u, t.leaf, `Candle ${i + 1}`), E('rise', 1000 + i * 100, 400));
    an(c.path(x - 1.2 * u, y - 11 * u, 2.4 * u, 3.6 * u, `M${1.2 * u} 0C${2.6 * u} ${1.6 * u} ${2.4 * u} ${3.6 * u} ${1.2 * u} ${3.6 * u}C0 ${3.6 * u} ${-0.2 * u} ${1.6 * u} ${1.2 * u} 0Z`, '#f4b23f', `Flame ${i + 1}`), E('pop', 1300 + i * 100, 400), loop('neon', 1400));
  }
  if (land) {
    const r = headline(c, s, k, W * 0.5, W * 0.44, 10 * u, H * 0.66, { size: 12, lines: 3 });
    msg(c, s, k, W * 0.5, W * 0.44, r.bottom + 2 * u, H - 9 * u, { size: 3 });
  } else {
    const r = headline(c, s, k, 10 * u, W - 20 * u, base + 5 * u, H * 0.82, { size: 12, lines: 2 });
    msg(c, s, k, 14 * u, W - 28 * u, r.bottom + 1.5 * u, H - 8 * u, { size: 2.9 });
  }
  end(c, k, 6500);
}

/** Leaf wreath: full circle of leaves with berries; greeting set inside the ring. */
export function g6Wreath(c: Ctx, k: Copy) {
  const s = hs(c, k), { t } = s, { W, H, u } = c;
  c.bg(t.bg);
  an(grain(c, t.ink, 900, 0.04), E('fade', 0, 500));
  const cx = W / 2, cy = H * 0.4, R = W * 0.34;
  an(c.path(0, 0, W, H, laurel(cx, cy, R, -Math.PI / 2, Math.PI * 1.5, 34, 5.2 * u), t.leaf, 'Leaf wreath'), E('fade', 100, 1000), loop('breathe', 3200));
  let berries = '';
  for (let i = 0; i < 14; i++) { const a = (i / 14) * Math.PI * 2 + 0.2; berries += circ(cx + Math.cos(a) * (R + 1.5 * u), cy + Math.sin(a) * (R + 1.5 * u), 1 * u); }
  an(c.path(0, 0, W, H, berries, t.accent, 'Berries'), E('pop', 600, 500));
  an(c.path(cx - 7 * u, cy + R - 3 * u, 14 * u, 10 * u, bow(14 * u, 10 * u), t.accent, 'Bow'), E('pop', 900, 500));
  headline(c, s, k, cx - R * 0.72, R * 1.44, cy - R * 0.62, cy + R * 0.62, { size: 9, lines: 3 });
  msg(c, s, k, 12 * u, W - 24 * u, cy + R + 9 * u, H - 8 * u, { size: 2.9 });
  end(c, k, 7000);
}

/** Folded card: page 1 front (bouquet + big word), page 2 inside (message + signature). */
export function g6Fold(c: Ctx, k: Copy) {
  const s = hs(c, k), { t } = s, { W, H, u } = c;
  c.bg(t.bg);
  c.page.name = 'Front';
  const cx = W / 2, cy = H * 0.34;
  const spots: [number, number, number][] = [[0, 0, 16], [-11, 6, 12], [11, 5, 13], [-5, -11, 10], [7, -10, 10]];
  an(c.path(0, 0, W, H, branch([cx, cy + 27 * u], [cx - 21 * u, cy], [cx - 38 * u, cy - 18 * u], 'euca', 8 * u, c.r) + branch([cx, cy + 27 * u], [cx + 24 * u, cy + 3 * u], [cx + 39 * u, cy - 15 * u], 'euca', 8 * u, c.r), t.leaf, 'Greenery'), E('fade', 100, 800));
  spots.forEach(([dx, dy, D0], i) => {
    const D = D0 * 1.5 * u, [o, inn, ce] = bloom(D, c.r, 7), x = cx + dx * 1.5 * u - D / 2, y = cy + dy * 1.5 * u - D / 2, col = i % 2 ? t.accent2 : t.accent;
    an([c.path(x, y, D, D, o, col, `Bloom ${i + 1}`), c.path(x, y, D, D, inn, mix(col, '#ffffff', 0.28), `Bloom inner ${i + 1}`), c.path(x, y, D, D, ce, mix(col, '#000000', 0.35), `Bloom centre ${i + 1}`)], E('pop', 300 + i * 150, 600));
  });
  headline(c, s, k, 10 * u, W - 20 * u, H * 0.6, H - 10 * u, { size: 14, lines: 2 });
  c.newPage('Inside', t.surface);
  an(c.path(W / 2 - 3 * u, 12 * u, 6 * u, 6 * u, blossom(6 * u), t.accent2, 'Inside blossom'), E('fade', 0, 500));
  const b = tx(c, k.body ?? k.sub, { x: 14 * u, y: 0, w: W - 28 * u, size: 5, face: s.y.i, color: t.ink, name: 'Inside message', lines: 9, maxH: H * 0.5 });
  const sig = tx(c, k.author, { x: 14 * u, y: 0, w: W - 28 * u, size: 8, face: s.y.s, color: rd(t.accent, t.surface), name: 'Inside signature', lines: 1 });
  if (b) { b.y = Math.round((H * 0.42 - b.h / 2) * 100) / 100; an(b, E('fade', 300, 700)); }
  if (sig) { sig.y = Math.round(((b ? b.y + b.h : H / 2) + 5 * u) * 100) / 100; an(sig, E('fade', 900, 600)); }
  const dv = divider(c, W / 2, H - 14 * u, 16 * u, withAlpha(t.accent, 0.6), { kind: 'leaf' });
  an(dv, E('wipe', 1100, 600));
  end(c, k, 6000, { type: 'dissolve', ms: 700 });
}

/** Word stack: the greeting repeated in outline rows with one solid row; modern typographic card. */
export function g6Stack(c: Ctx, k: Copy) {
  const s = hs(c, k), { t } = s, { W, H, u } = c, land = W > H;
  c.bg(t.bg);
  const word = k.labels?.word ?? k.head ?? '';
  const n = land ? 4 : 6, size = land ? 13 : 12;
  let y = land ? 6 * u : 8 * u;
  const rows: TextObj[] = [];
  for (let i = 0; i < n; i++) {
    const solid = i === (land ? 1 : 2);
    const o = tx(c, word, { x: 5 * u, y, w: W - 10 * u, size, face: s.y.h, color: solid ? rdL(t.accent, t.bg) : t.ink, name: solid ? 'Headline' : `Echo ${i + 1}`, lines: 1, extra: solid ? {} : { hollow: true, stroke: { c: withAlpha(t.ink, 0.55), w: 0.18 * u } } })!;
    if (!solid) c.overlapOk.add(o.id);
    rows.push(o);
    an(o, E(solid ? 'stomp' : 'fade', 200 + i * 140, solid ? 500 : 500));
    y = o.y + o.h - 0.5 * u;
  }
  const kk = tx(c, k.kicker, { x: 8 * u, y: y + 3 * u, w: W - 16 * u, size: 2.6, face: s.y.l, color: rd(t.accent, t.bg), name: 'Kicker', lines: 1 });
  an(kk, E('fade', 1200, 500));
  msg(c, s, k, 10 * u, W - 20 * u, (kk ? kk.y + kk.h : y) + 2 * u, H - 7 * u, { size: 3 });
  end(c, k, 6000);
}

/** Paper-cut landscape: layered hills with soft shadows, sun and birds; works in portrait and landscape. */
export function g6Papercut(c: Ctx, k: Copy) {
  const s = hs(c, k), { t } = s, { W, H, u } = c, land = W > H;
  c.bg({ t: 'linear', angle: 180, stops: [{ o: 0, c: t.bg2 }, { o: 1, c: t.bg }] });
  const top = land ? H * 0.5 : H * 0.55;
  an(c.circle(W * 0.72, top - 4 * u, 9 * u, t.accent2, 'Sun'), E('rise', 0, 900));
  const layers = 4;
  for (let i = 0; i < layers; i++) {
    const y0 = top + i * (H - top) * 0.2, amp = (H - top) * 0.12;
    const pts: Pt[] = [[0, H]];
    for (let x = 0; x <= W; x += W / 14) pts.push([x, y0 + Math.sin(x / W * Math.PI * (2 + i) + i) * amp]);
    pts.push([W, H]);
    const col = mix(t.leaf, i % 2 ? t.accent : t.bg, 0.15 + i * 0.12);
    an(c.path(0, 0, W, H, poly(pts), mix(col, '#000000', i * 0.06), `Paper hill ${i + 1}`, { shadow: { c: withAlpha('#000000', 0.18), x: 0, y: -0.6 * u, blur: 1.6 * u } }), E('rise', 200 + i * 180, 800));
  }
  let birds = '';
  for (const [x, y] of [[0.2, 0.16], [0.26, 0.12], [0.31, 0.18]] as const) birds += `M${W * x} ${H * y}q${1.5 * u} ${-1.5 * u} ${3 * u} 0q${1.5 * u} ${-1.5 * u} ${3 * u} 0q${-1.5 * u} ${-0.6 * u} ${-3 * u} ${0.5 * u}q${-1.5 * u} ${-1.1 * u} ${-3 * u} ${-0.5 * u}Z`;
  an(c.path(0, 0, W, H, birds, withAlpha(t.ink, 0.6), 'Birds'), E('pan', 900, 900));
  if (land) {
    const r = headline(c, s, k, 8 * u, W * 0.56, 7 * u, top - 6 * u, { size: 9, lines: 2, align: 'left', bg: t.bg2 });
    void r;
    const m0 = tx(c, k.sub, { x: 8 * u, y: 0, w: W * 0.5, size: 2.8, face: s.y.b, color: rd(t.muted, t.bg2), name: 'Message', align: 'left', lines: 3 });
    if (m0) { m0.y = Math.round((r.bottom + 2 * u) * 100) / 100; an(m0, E('fade', 1200, 600)); }
    if (m0 && m0.y + m0.h > top - 4 * u) m0.y = Math.round((top - 4 * u - m0.h) * 100) / 100;
  } else {
    const r = headline(c, s, k, 10 * u, W - 20 * u, 10 * u, top - 16 * u, { size: 10, lines: 3, bg: t.bg2 });
    msg(c, s, k, 12 * u, W - 24 * u, r.bottom + 1 * u, top - 12 * u, { bg: t.bg2, size: 2.8 });
  }
  end(c, k, 7000);
}

/** Ribbon and tag: a ribbon cross with a bow on a gift-wrap ground and a hanging tag with the greeting. */
export function g6Ribbon(c: Ctx, k: Copy) {
  const s = hs(c, k), { t } = s, { W, H, u } = c;
  c.bg(t.accent);
  let dots = '';
  for (let y = 4 * u; y < H; y += 8 * u) for (let x = ((y / (8 * u)) % 2 ? 4 : 0) * u + 2 * u; x < W; x += 8 * u) dots += circ(x, y, 0.8 * u);
  an(c.path(0, 0, W, H, dots, withAlpha(t.surface, 0.25), 'Wrap dots'), E('fade', 0, 500));
  const rx = W * 0.3, ry = H * 0.22;
  an([c.rect(rx - 3 * u, 0, 6 * u, H, t.accent2, 'Ribbon vertical'), c.rect(0, ry - 3 * u, W, 6 * u, t.accent2, 'Ribbon horizontal')], E('wipe', 200, 700));
  an(c.path(rx - 11 * u, ry - 8 * u, 22 * u, 16 * u, bow(22 * u, 16 * u), mix(t.accent2, '#000000', 0.12), 'Bow'), E('pop', 600, 600));
  const tw = W * 0.56, th = H * 0.5, tx0 = W * 0.36, ty0 = H * 0.36;
  an(c.path(0, 0, W, H, stem(qpts([rx, ry + 2 * u], [rx + 6 * u, ty0 - 4 * u], [tx0 + tw / 2, ty0 + 3 * u], 20), 0.25 * u), t.surface, 'Tag string'), E('fade', 800, 500));
  an(c.path(tx0, ty0, tw, th, `M${tw * 0.18} 0H${tw}V${th}H0V${th * 0.12}Z` + circH(tw / 2, 4 * u, 1.6 * u), t.surface, 'Gift tag', { shadow: { c: withAlpha('#000000', 0.2), x: 0, y: 0.8 * u, blur: 2.4 * u } }), E('drop', 900, 700), loop('wobble', 3000));
  const r = headline(c, s, k, tx0 + 5 * u, tw - 10 * u, ty0 + 9 * u, ty0 + th * 0.62, { size: 8, bg: t.surface, lines: 3 });
  msg(c, s, k, tx0 + 5 * u, tw - 10 * u, r.bottom + 1 * u, ty0 + th - 4 * u, { bg: t.surface, size: 2.7 });
  end(c, k, 6500);
}

void rays; void NONE; void rr; void bloom; void blossom;
