/**
 * W4-G retro & vintage layouts (80s sunsets, badges, halftones, polaroids, tapes, old screens, stamps)
 * and the two multi-page carousel layouts. Adapt to square, 4:5, story/pin and 16:9.
 * Original compositions and drawings written for ShobFree Art (no brands, no characters).
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { fr, tb, tx, vmid, pair, bottom, pp, disc, rectP, rrect, ringD, hole, ellPts, halftone, wavyBand, stampD, tornRect, grain, read, onColor, mix, withAlpha, hface, soft, stack, star, dots, type Box } from './w4g-kit.ts';
import { photo } from './w4d-kit.ts';
import { pill } from './common.ts';

/** Striped 80s sun over a perspective grid. */
export function g4Sunset(c: Ctx, k: Copy) {
  const F = fr(c, 7), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.bg);
  c.rect(0, 0, W, H, { t: 'linear', angle: 180, stops: [{ o: 0, c: pal.bg }, { o: 1, c: pal.bg2 }] }, 'Sky');
  const hz = F.wide ? H * 0.66 : H * (F.tall ? 0.5 : 0.56);
  const R = F.wide ? H * 0.42 : W * (F.tall ? 0.36 : 0.3);
  const cx = F.wide ? W * 0.74 : W / 2;
  let sun = pp(ellPts(cx, hz, R, R, 0, 64, Math.PI, Math.PI * 2));
  for (let i = 0; i < 6; i++) { const gy = hz - R * (0.08 + i * 0.13), gh = R * (0.018 + i * 0.006); sun += pp(rectP(cx - R - 1, gy - gh / 2, 2 * R + 2, gh)).replace(/^M/, 'M'); }
  // stripes as holes: draw the sun then the gaps in background colour
  c.path(0, 0, W, H, pp(ellPts(cx, hz, R, R, 0, 64, Math.PI, Math.PI * 2)), { t: 'linear', angle: 180, stops: [{ o: 0, c: pal.accent2 }, { o: 1, c: pal.accent }] }, 'Sun');
  let gaps = '';
  for (let i = 0; i < 5; i++) { const gy = hz - R * (0.1 + i * 0.12), gh = R * (0.05 - i * 0.008); gaps += pp(rectP(cx - R - 1, gy - gh / 2, 2 * R + 2, gh)); }
  c.path(0, 0, W, H, gaps, mix(pal.bg, pal.bg2, 0.8), 'Sun stripes');
  void sun;
  c.rect(0, hz, W, H - hz, pal.ink, 'Ground');
  let grid = '';
  const t = 0.18 * u;
  for (let i = 0; i < 8; i++) { const y = hz + (H - hz) * Math.pow(i / 7, 1.8); grid += pp(rectP(0, y, W, t)); }
  for (let i = -10; i <= 10; i++) { const x0 = cx + i * W * 0.03, x1 = cx + i * W * 0.16; grid += pp([[x0 - t / 2, hz], [x0 + t / 2, hz], [x1 + t, H], [x1 - t, H]]); }
  c.path(0, 0, W, H, grid, withAlpha(pal.accent2, 0.55), 'Grid');
  const ink = onColor(pal.ink);
  if (F.wide) {
    tb(c, k, { x: M, y: M, w: W * 0.74 - R - M - 3 * u, h: hz - M - 3 * u }, { head: 9 * u * F.ts, face: hface(c, k), anchor: 'bottom', headLines: 3, subLines: 2, cta: 'none', kicker: 'pill', upper: true, lineH: 0.95 });
    stack(c, M, W * 0.5, hz + 3 * u, H - M - 5 * u, [{ s: [k.date, k.place].filter(Boolean).join(' · '), size: 3 * u * F.ts, role: 'label', color: ink, lines: 2, name: 'Details' }], { align: 'left', anchor: 'top' });
  } else {
    tb(c, k, { x: M, y: M, w: W - 2 * M, h: hz - R - M - 2 * u }, { head: 10 * u * F.ts, face: hface(c, k), align: 'center', anchor: 'middle', headLines: 3, subLines: 2, cta: 'none', kicker: 'pill', upper: true, lineH: 0.95 });
    stack(c, M, W - 2 * M, hz + 5 * u, H - M - 6 * u, [
      { s: [k.date, k.time].filter(Boolean).join('  ·  '), size: 3.4 * u * F.ts, role: 'label', color: ink, lines: 2, name: 'Date' },
      { s: k.place, size: 3 * u * F.ts, color: ink, lines: 2, name: 'Venue', gap: 1 },
      k.cta && ((kk: number) => [...pill(c, k.cta!, { x: W / 2, y: 0, size: Math.max(3 * u * F.ts * kk, c.minFont), bg: pal.accent, color: pal.onAccent, anchor: 'center', name: 'Call to action' })]),
    ], { align: 'center', anchor: 'middle', gap: 2.4 });
  }
  bottom(c, k, { col: ink, mark: pal.accent2 });
}

/** Vintage round badge with curved lettering and a ribbon banner. */
export function g4Badge(c: Ctx, k: Copy) {
  const F = fr(c, 7), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.bg);
  c.path(0, 0, W, H, grain(W, H, c.r, 260, 0.25 * u), withAlpha(pal.ink, 0.08), 'Grain');
  const R = F.wide ? H * 0.4 : F.tall ? W * 0.4 : W * 0.3;
  const cx = F.wide ? W * 0.3 : W / 2, cy = F.wide ? H / 2 : F.tall ? H * 0.32 : M + R + 1 * u;
  c.circle(cx, cy, R, pal.accent, 'Badge');
  c.path(cx - R, cy - R, 2 * R, 2 * R, ringD(R, R, R * 0.92, 0.3 * u, 80) + ringD(R, R, R * 0.66, 0.2 * u, 80), pal.onAccent, 'Badge rings');
  const ring = (k.labels?.ring ?? k.brand ?? '').toUpperCase();
  if (ring) {
    const tt = c.text(ring, { x: cx - R * 0.8, y: cy - R * 0.86, w: R * 1.6, size: R * 0.13, role: 'label', name: 'Badge ring text', color: pal.onAccent, align: 'center', maxLines: 1, ls: 0.18, extra: { curve: 55 } });
    void tt;
  }
  const yr = k.labels?.est;
  stack(c, cx - R * 0.6, R * 1.2, cy - R * 0.5, cy + R * 0.42, [
    { s: k.labels?.badge ?? k.head, size: R * 0.3, face: hface(c, k), color: pal.onAccent, lines: 2, name: 'Badge title', lineH: 0.95 },
    yr && { s: yr, size: R * 0.1, role: 'label', color: pal.onAccent, lines: 1, name: 'Badge year', gap: 1 },
  ], { align: 'center' });
  // ribbon banner across the lower badge
  const bw = R * 2.3, bh = R * 0.26, by = cy + R * 0.5;
  const tail = bh * 0.7;
  c.path(cx - bw / 2 - tail, by + bh * 0.25, bw + 2 * tail, bh, pp([[0, 0], [tail * 1.4, 0], [tail * 1.4, bh], [0, bh], [tail * 0.5, bh / 2]]) + pp([[bw + 2 * tail, 0], [bw + 0.6 * tail, 0], [bw + 0.6 * tail, bh], [bw + 2 * tail, bh], [bw + 1.5 * tail, bh / 2]]), mix(pal.ink, pal.bg, 0.2), 'Ribbon tails');
  c.rect(cx - bw / 2, by, bw, bh, pal.ink, 'Ribbon');
  vmid(tx(c, (k.labels?.ribbon ?? k.kicker ?? '').toUpperCase(), cx - bw / 2 + 2 * u, 0, bw - 4 * u, bh * 0.5, onColor(pal.ink), { role: 'label', name: 'Ribbon text', align: 'center' }), by + bh / 2);
  const b: Box = F.wide ? { x: W * 0.58, y: M, w: W * 0.42 - M, h: H - 2 * M - 6 * u } : { x: M, y: by + bh + 6 * u, w: W - 2 * M, h: H - by - bh - 6 * u - M - 6 * u };
  tb(c, { ...k, kicker: undefined, head: k.labels?.badge ? k.head : undefined }, b, { head: 7.4 * u * F.ts, sub: 3.2 * u * F.ts, face: hface(c, k), align: F.wide ? 'left' : 'center', anchor: 'middle', headLines: 3, subLines: 3, cta: 'pill' });
  bottom(c, k);
}

/** Halftone sun disc, condensed type and a twin-stripe accent. */
export function g4Halftone(c: Ctx, k: Copy) {
  const F = fr(c, 7), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.bg);
  const R = F.wide ? H * 0.52 : W * (F.tall ? 0.6 : 0.46);
  const cx = F.wide ? W * 0.76 : W * 0.66, cy = F.wide ? H * 0.45 : F.tall ? H * 0.26 : H * 0.3;
  c.path(cx - R, cy - R, 2 * R, 2 * R, halftone(2 * R, 2 * R, 2.6 * u, 'radial', 0.5), mix(pal.accent, pal.bg, 0.6), 'Halftone disc');
  const sy = F.wide ? H * 0.64 : F.tall ? H * 0.5 : H * 0.56;
  c.rect(0, sy, W, 1.6 * u, pal.accent2, 'Stripe');
  c.rect(0, sy + 2.6 * u, W, 0.8 * u, pal.accent, 'Stripe thin');
  const b: Box = F.wide ? { x: M, y: M, w: W * 0.56, h: sy - M - 3 * u } : { x: M, y: sy - (F.tall ? H * 0.3 : H * 0.36), w: W - 2 * M, h: (F.tall ? H * 0.3 : H * 0.36) - 3 * u };
  tb(c, k, b, { head: 12 * u * F.ts, face: hface(c, k, 'bebas-neue', 400), anchor: 'bottom', headLines: 3, kicker: 'pill', noSub: true, upper: true, lineH: 0.9, cta: 'none' });
  const b2: Box = F.wide ? { x: M, y: sy + 5 * u, w: W - 2 * M, h: H - sy - 5 * u - M - 4 * u } : { x: M, y: sy + 6 * u, w: W - 2 * M, h: H - sy - 6 * u - M - 6 * u };
  tb(c, { ...k, kicker: undefined, head: undefined }, b2, { head: 6 * u, sub: 3.4 * u * F.ts, anchor: 'top', subLines: 4, cta: 'pill',
    extra: [{ s: [k.date, k.time, k.place].filter(Boolean).join('  ·  '), size: 3 * u * F.ts, role: 'label', color: pal.ink, lines: 2, name: 'Details', gap: 2 }] });
  bottom(c, k);
}

/** Three tilted polaroids with handwritten captions. */
export function g4Polaroids(c: Ctx, k: Copy) {
  const F = fr(c, 6), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.bg);
  c.path(0, 0, W, H, grain(W, H, c.r, 200, 0.22 * u), withAlpha(pal.ink, 0.07), 'Grain');
  const caps = (k.items ?? ['', '', '']).slice(0, 3);
  const hints = (k.labels?.photos ?? '').split(',').map((s) => s.trim()).filter(Boolean);
  const pw = F.wide ? H * 0.5 : F.tall ? W * 0.44 : W * 0.36, phh = pw * 1.18;
  const spots: [number, number, number][] = F.wide
    ? [[0.42, 0.1, -7], [0.6, 0.18, 5], [0.79, 0.08, -3]]
    : F.tall ? [[0.06, 0.05, -6], [0.46, 0.1, 6], [0.22, 0.3, 3]] : [[0.05, 0.06, -6], [0.34, 0.12, 5], [0.63, 0.05, -4]];
  const capFace = hface(c, k, k.labels?.cf ?? 'caveat', 700);
  caps.forEach((cap, i) => {
    const [fx, fy, rot] = spots[i]!;
    const x = Math.min(W * fx, W - pw - 2 * u), y = H * fy;
    c.rect(x, y, pw, phh, '#fbfaf6', 'Polaroid frame', { rot, shadow: soft(c, 0.22) });
    const ph = photo(c, x + pw * 0.06, y + pw * 0.06, pw * 0.88, pw * 0.88, 'none', hints[i] ?? k.labels?.photo, { rot });
    void ph;
    if (cap) {
      const t = tx(c, cap, x + pw * 0.06, y + pw * 0.96, pw * 0.88, pw * 0.1, '#2a2622', { face: capFace, name: 'Caption', align: 'center' });
      t.rot = rot; c.overlapOk.add(t.id);
    }
    c.rect(x + pw * 0.35, y - 1.2 * u, pw * 0.3, 3 * u, withAlpha(pal.accent2, 0.75), 'Tape', { rot: rot + 3 });
  });
  const b: Box = F.wide ? { x: M, y: M, w: W * 0.34, h: H - 2 * M - 6 * u } : F.tall ? { x: M, y: H * 0.68, w: W - 2 * M, h: H * 0.32 - M - 6 * u } : { x: M, y: H * 0.6, w: W - 2 * M, h: H * 0.4 - M - 6 * u };
  tb(c, k, b, { head: 8 * u * F.ts, face: hface(c, k), align: F.wide ? 'left' : 'center', anchor: 'middle', headLines: 3, subLines: 2, cta: 'text', kicker: 'text' });
  bottom(c, k);
}

/** Cassette tape with a handwritten label and a track list. */
export function g4Cassette(c: Ctx, k: Copy) {
  const F = fr(c, 7), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.bg);
  const cw = F.wide ? W * 0.48 : F.tall ? W - 2 * M : W * 0.68, ch = cw * 0.62;
  const x = F.wide ? M : (W - cw) / 2, y = F.wide ? (H - ch) / 2 : F.tall ? H * 0.1 : M;
  c.path(x, y, cw, ch, pp(rrect(0, 0, cw, ch, cw * 0.04)), pal.ink, 'Cassette body', { shadow: soft(c, 0.25) });
  // screws
  for (const [sx, sy] of [[0.04, 0.06], [0.96, 0.06], [0.04, 0.92], [0.96, 0.92]]) c.circle(x + cw * sx!, y + ch * sy!, cw * 0.012, mix(pal.ink, '#ffffff', 0.35), 'Screw');
  const lx = x + cw * 0.07, ly = y + ch * 0.1, lw = cw * 0.86, lh = ch * 0.56;
  c.rect(lx, ly, lw, lh, '#f5efe1', 'Label', { radius: cw * 0.015 });
  c.rect(lx, ly + lh * 0.2, lw, lh * 0.06, pal.accent, 'Label stripe');
  c.rect(lx, ly + lh * 0.3, lw, lh * 0.03, pal.accent2, 'Label stripe thin');
  vmid(tx(c, k.labels?.tape ?? k.head, lx + lw * 0.04, 0, lw * 0.92, lh * 0.14, '#2a2622', { face: hface(c, k, 'permanent-marker', 400), name: 'Tape title', align: 'center' }), ly + lh * 0.1);
  // window + reels
  const wx = lx + lw * 0.22, wy = ly + lh * 0.45, ww = lw * 0.56, wh = lh * 0.4;
  c.rect(wx, wy, ww, wh, mix(pal.ink, '#000000', 0.3), 'Tape window', { radius: wh / 2 });
  for (const rx of [wx + wh / 2, wx + ww - wh / 2]) {
    c.circle(rx, wy + wh / 2, wh * 0.36, '#f5efe1', 'Reel');
    c.path(rx - wh * 0.2, wy + wh / 2 - wh * 0.2, wh * 0.4, wh * 0.4, star(wh * 0.2, wh * 0.2, wh * 0.2, 6, 0.55), mix(pal.ink, '#000000', 0.3), 'Reel hub');
  }
  const tp = pp([[cw * 0.26, ch], [cw * 0.3, ch * 0.78], [cw * 0.7, ch * 0.78], [cw * 0.74, ch]]);
  c.path(x, y, cw, ch, tp, mix(pal.ink, '#ffffff', 0.15), 'Cassette base');
  const items = (k.items ?? []).slice(0, F.tall ? 6 : 4);
  const b: Box = F.wide ? { x: W * 0.55, y: M, w: W * 0.45 - M, h: H - 2 * M - 6 * u } : { x: M, y: y + ch + 5 * u, w: W - 2 * M, h: H - y - ch - 5 * u - M - 6 * u };
  tb(c, { ...k, cta: undefined }, b, { head: 7 * u * F.ts, sub: 3 * u * F.ts, face: hface(c, k), anchor: 'middle', headLines: 2, subLines: 2, kicker: 'text', align: F.wide ? 'left' : 'center',
    extra: items.map((s, i) => ({ s: `${String.fromCharCode(65 + Math.floor(i / Math.ceil(items.length / 2)))}${(i % Math.ceil(items.length / 2)) + 1}  ${s}`, size: 2.9 * u * F.ts, role: 'label' as const, color: pal.ink, lines: 1, name: 'Track', gap: i ? 0.8 : 2.4 })) });
  bottom(c, k);
}

/** Old CRT television with the photo on screen. */
export function g4TV(c: Ctx, k: Copy) {
  const F = fr(c, 7), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.bg);
  const tw = F.wide ? W * 0.46 : W * (F.tall ? 0.86 : F.port ? 0.68 : 0.56), th = tw * 0.78;
  const x = F.wide ? W * 0.5 : (W - tw) / 2, y = F.wide ? (H - th) / 2 + 3 * u : F.tall ? H * 0.12 : M + 6 * u;
  // antenna
  c.path(x + tw / 2 - tw * 0.3, y - tw * 0.16, tw * 0.6, tw * 0.17, pp([[tw * 0.3 - 0.4 * u, tw * 0.17], [0, 0.6 * u], [0.6 * u, 0], [tw * 0.3 + 0.4 * u, tw * 0.17 - 0.6 * u]]) + pp([[tw * 0.3 - 0.4 * u, tw * 0.17 - 0.6 * u], [tw * 0.6 - 0.6 * u, 0], [tw * 0.6, 0.6 * u], [tw * 0.3 + 0.4 * u, tw * 0.17]]), pal.ink, 'Antenna');
  c.path(x, y, tw, th, pp(rrect(0, 0, tw, th, tw * 0.07)), pal.accent, 'TV body', { shadow: soft(c, 0.22) });
  const sx = x + tw * 0.06, sy = y + th * 0.09, sw = tw * 0.66, sh = th * 0.82;
  c.path(sx - 0.8 * u, sy - 0.8 * u, sw + 1.6 * u, sh + 1.6 * u, pp(rrect(0, 0, sw + 1.6 * u, sh + 1.6 * u, sw * 0.12)), pal.ink, 'Screen bezel');
  photo(c, sx, sy, sw, sh, `M.06 0H.94C1 0 1 .04 1 .1V.9C1 .96 1 1 .94 1H.06C0 1 0 .96 0 .9V.1C0 .04 0 0 .06 0Z`, k.labels?.photo);
  let lines = '';
  for (let yy = 0; yy < sh; yy += 0.9 * u) lines += pp(rectP(0, yy, sw, 0.22 * u));
  c.path(sx, sy, sw, sh, lines, withAlpha('#000000', 0.12), 'Scan lines');
  const kx = sx + sw + (tw - (sx - x) - sw) / 2;
  for (const ky of [0.24, 0.48]) { c.circle(kx, y + th * ky, tw * 0.055, pal.ink, 'Knob'); c.rect(kx - 0.3 * u, y + th * ky - tw * 0.045, 0.6 * u, tw * 0.04, onColor(pal.ink), 'Knob mark'); }
  let grille = '';
  for (let i = 0; i < 5; i++) grille += pp(rectP(kx - tw * 0.07, y + th * (0.64 + i * 0.05), tw * 0.14, th * 0.018));
  c.path(0, 0, W, H, grille, pal.ink, 'Speaker grille');
  c.rect(x + tw * 0.12, y + th, tw * 0.08, th * 0.06, pal.ink, 'Foot');
  c.rect(x + tw * 0.8, y + th, tw * 0.08, th * 0.06, pal.ink, 'Foot');
  const b: Box = F.wide ? { x: M, y: M, w: W * 0.44 - M, h: H - 2 * M - 6 * u } : { x: M, y: y + th * 1.06 + 5 * u, w: W - 2 * M, h: H - y - th * 1.06 - 5 * u - M - 6 * u };
  tb(c, k, b, { head: 8.6 * u * F.ts, sub: 3.2 * u * F.ts, face: hface(c, k), align: F.wide ? 'left' : 'center', anchor: 'middle', headLines: 3, subLines: 3, cta: 'pill', kicker: 'pill', upper: !!k.labels?.upper });
  bottom(c, k);
}

/** Postage stamp with a photo, value and a postmark. */
export function g4Postage(c: Ctx, k: Copy) {
  const F = fr(c, 7), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.bg);
  c.path(0, 0, W, H, grain(W, H, c.r, 220, 0.22 * u), withAlpha(pal.ink, 0.07), 'Grain');
  const sw = F.wide ? H * 0.62 : W * (F.tall ? 0.62 : 0.46), sh = sw * 1.22;
  const x = F.wide ? W * 0.56 : F.tall ? (W - sw) / 2 : W * 0.48, y = F.wide ? (H - sh) / 2 : F.tall ? H * 0.08 : M;
  c.path(x, y, sw, sh, stampD(sw, sh, 1.1 * u), '#fbf7ee', 'Stamp', { shadow: soft(c, 0.18), rot: -3 });
  const ix = x + 3 * u, iy = y + 3 * u, iw = sw - 6 * u, ih = sh - 6 * u;
  c.rect(ix, iy, iw, ih, pal.accent, 'Stamp field', { rot: -3 });
  photo(c, ix + 1.4 * u, iy + 1.4 * u, iw - 2.8 * u, ih * 0.7, 'none', k.labels?.photo, { rot: -3 });
  const val = tx(c, k.labels?.value ?? '50c', ix + 1.6 * u, iy + ih * 0.74, iw * 0.5, ih * 0.12, pal.onAccent, { face: hface(c, k), name: 'Stamp value' });
  val.rot = -3;
  const cn = tx(c, (k.labels?.country ?? 'Postal').toUpperCase(), ix + iw * 0.4, iy + ih * 0.78, iw * 0.56, Math.max(ih * 0.05, c.minFont), pal.onAccent, { role: 'label', name: 'Stamp country', align: 'right' });
  cn.rot = -3;
  // postmark rings + wavy cancel lines
  const pr = sw * 0.3, pcx = x - pr * 0.5, pcy = y + sh * 0.18;
  c.path(pcx - pr, pcy - pr, 2 * pr, 2 * pr, ringD(pr, pr, pr, 0.3 * u, 64) + ringD(pr, pr, pr * 0.78, 0.2 * u, 64), withAlpha(pal.ink, 0.55), 'Postmark');
  let wav = '';
  for (let i = 0; i < 4; i++) wav += wavyBand(sw * 1.1, pr * 0.5 + i * 2.2 * u, 0.35 * u, 0.9 * u, 3, i);
  c.path(pcx + pr * 0.9, pcy - pr * 0.6, sw * 1.1, pr * 1.6, wav, withAlpha(pal.ink, 0.45), 'Cancel lines');
  const pmx = Math.max(u, pcx - pr * 0.6);
  const pm = tx(c, k.labels?.postmark ?? k.date ?? '', pmx, 0, pcx + pr * 0.6 - pmx, Math.max(pr * 0.14, c.minFont), pal.ink, { role: 'label', name: 'Postmark text', align: 'center' });
  vmid(pm, pcy); c.overlapOk.add(pm.id);
  const b: Box = F.wide ? { x: M, y: M, w: W * 0.4, h: H - 2 * M - 6 * u } : F.tall ? { x: M, y: y + sh + 6 * u, w: W - 2 * M, h: H - y - sh - 6 * u - M - 6 * u } : { x: M, y: M + sh * 0.5, w: W * 0.42 - M, h: H - M - sh * 0.5 - M - 6 * u };
  tb(c, k, b, { head: 7.4 * u * F.ts, sub: 3 * u * F.ts, face: hface(c, k), align: F.tall ? 'center' : 'left', anchor: F.tall ? 'middle' : 'bottom', headLines: 4, subLines: 4, cta: 'text', kicker: 'text' });
  bottom(c, k);
}

/** Retro computer dialog window with title bar and buttons. */
export function g4Window(c: Ctx, k: Copy) {
  const F = fr(c, 7), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.accent2);
  let checks = '';
  const s = 3 * u;
  for (let yy = 0; yy < H; yy += s) for (let xx = (yy / s) % 2 ? s : 0; xx < W; xx += 2 * s) checks += pp(rectP(xx, yy, s, s));
  c.path(0, 0, W, H, checks, withAlpha(mix(pal.accent2, pal.ink, 0.5), 0.12), 'Checker');
  const ww = F.wide ? W * 0.66 : W - 2 * M, wh = F.wide ? H * 0.72 : F.tall ? H * 0.4 : H * 0.62;
  const x = (W - ww) / 2, y = F.wide ? H * 0.12 : F.tall ? H * 0.2 : M + 2 * u;
  const bd = 0.4 * u;
  c.rect(x + 1.6 * u, y + 1.6 * u, ww, wh, pal.ink, 'Window shadow');
  c.rect(x, y, ww, wh, pal.surface, 'Window', { stroke: { c: pal.ink, w: bd } });
  const th = 7 * u;
  c.rect(x, y, ww, th, pal.accent, 'Title bar', { stroke: { c: pal.ink, w: bd } });
  let stripes = '';
  for (let i = 0; i < 5; i++) stripes += pp(rectP(0, i * th * 0.16, ww * 0.18, th * 0.06));
  c.path(x + ww * 0.04, y + th * 0.18, ww * 0.18, th * 0.7, stripes, onColor(pal.accent), 'Title stripes', { opacity: 0.6 });
  vmid(tx(c, k.labels?.title ?? 'message.txt', x + ww * 0.25, 0, ww * 0.5, 2.6 * u * F.ts, onColor(pal.accent), { role: 'label', name: 'Window title', align: 'center' }), y + th / 2);
  for (let i = 0; i < 3; i++) c.rect(x + ww - (i + 1) * 4.6 * u, y + th / 2 - 1.5 * u, 3 * u, 3 * u, pal.surface, 'Window button', { stroke: { c: pal.ink, w: bd * 0.7 } });
  const ic = 9 * u;
  c.icon(k.icon ?? 'lucide:info', x + 4 * u, y + th + 5 * u, ic, pal.accent, 'Dialog icon');
  const btns = (k.items ?? ['OK']).slice(0, 2);
  const bh = 6 * u;
  const by = y + wh - bh - 4 * u;
  stack(c, x + ic + 8 * u, ww - ic - 12 * u, y + th + 4 * u, by - 3 * u, [
    { s: k.head, size: 6 * u * F.ts, face: hface(c, k), color: pal.ink, lines: 4, name: 'Headline', mark: pal.accent },
    { s: k.sub, size: 3 * u * F.ts, color: pal.muted, lines: 4, name: 'Subheading', gap: 1.6 },
  ], { align: 'left', anchor: 'middle' });
  let bx = x + ww - 4 * u;
  [...btns].reverse().forEach((bt, i) => {
    const t = tx(c, bt, 0, 0, ww * 0.4, 2.8 * u * F.ts, i === 0 ? onColor(pal.accent) : pal.ink, { role: 'label', name: 'Button text', align: 'center' });
    c.hug(t, 1);
    const w = Math.max(t.w + 6 * u, 18 * u);
    bx -= w;
    c.rect(bx + 0.8 * u, by + 0.8 * u, w, bh, pal.ink, 'Button shadow');
    c.rect(bx, by, w, bh, i === 0 ? pal.accent : pal.surface, 'Button', { stroke: { c: pal.ink, w: bd } });
    t.x = bx + (w - t.w) / 2; t.y = by + (bh - t.h) / 2; c.front(t);
    bx -= 3 * u;
  });
  const ink = onColor(pal.accent2, '#161616', '#ffffff');
  if (k.kicker) tx(c, k.kicker, M, F.wide ? M * 0.4 : y + wh + 6 * u, W - 2 * M, (F.wide ? 3 : 4.6) * u * F.ts, ink, { role: 'head', name: 'Kicker', align: 'center', lines: 2 });
  if (k.cta && !F.wide) {
    const t = tx(c, k.cta, M, y + wh + 14 * u, W - 2 * M, 3 * u * F.ts, ink, { role: 'label', name: 'Call to action', align: 'center' });
    void t;
  }
  bottom(c, k, { col: ink, mark: pal.ink });
}

/** Typewritten sheet on a desk tone with a torn top edge. */
export function g4Typewriter(c: Ctx, k: Copy) {
  const F = fr(c, 7), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.bg2);
  const pw = F.wide ? W * 0.6 : W - 2 * M, ph = F.wide ? H - M : F.tall ? H * 0.78 : H - M * 1.6;
  const x = (W - pw) / 2, y = F.wide ? M * 0.5 : F.tall ? H * 0.08 : M * 0.8;
  c.path(x, y, pw, ph, tornRect(pw, ph, c.r, 1.2 * u, 1.6 * u), '#fdfbf4', 'Paper', { shadow: soft(c, 0.16) });
  let rules = '';
  for (let yy = 8 * u; yy < ph - 3 * u; yy += 4.4 * u) rules += pp(rectP(4 * u, yy, pw - 8 * u, 0.08 * u));
  c.path(x, y, pw, ph, rules, withAlpha('#7aa4c9', 0.35), 'Paper rules');
  c.rect(x + 9 * u, y + 2 * u, 0.15 * u, ph - 4 * u, withAlpha('#d04848', 0.45), 'Margin line');
  const mono = hface(c, k, k.labels?.tf ?? 'special-elite', 400);
  const ink = '#26221d';
  stack(c, x + 12 * u, pw - 18 * u, y + 7 * u, y + ph - 8 * u, [
    { s: k.date ?? k.kicker, size: 2.8 * u * F.ts, face: mono, color: '#6b6258', lines: 1, name: 'Dateline' },
    { s: k.head, size: 8 * u * F.ts, face: mono, color: ink, lines: 4, name: 'Headline', gap: 3, lineH: 1.2 },
    { s: k.sub, size: 4 * u * F.ts, face: mono, color: ink, lines: 10, name: 'Body', gap: 3, lineH: 1.45 },
    { s: k.author, size: 5.4 * u, face: hface(c, k, 'homemade-apple', 400), color: '#2b4c7e', lines: 1, name: 'Signature', gap: 4 },
  ], { align: 'left', anchor: 'middle' });
  if (k.brand || k.handle) bottom(c, k, { y: H - M * 0.55 - 1.5 * u });
}

/** 70s groovy stacked wave bands with rounded display type. */
export function g4Groovy(c: Ctx, k: Copy) {
  const F = fr(c, 7), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.bg);
  const cols = [pal.accent, pal.accent2, mix(pal.accent, pal.accent2, 0.5), pal.ink];
  const top = F.wide ? H * 0.5 : H * (F.tall ? 0.56 : F.port ? 0.52 : 0.48);
  const bt = (F.wide ? 6 : 5.2) * u;
  for (let i = 0; i < 4; i++) c.path(0, 0, W, H, wavyBand(W, top + i * bt * 0.98 + bt / 2, bt, 2.4 * u, F.wide ? 2.5 : 1.5, i * 0.5), cols[i]!, 'Groove band');
  c.rect(0, top + 4 * bt * 0.98, W, H - top - 4 * bt * 0.98, pal.ink, 'Groove base');
  const b: Box = { x: M, y: M, w: F.wide ? W * 0.7 : W - 2 * M, h: top - M - 4 * u };
  tb(c, k, b, { head: 11 * u * F.ts, face: hface(c, k, 'shrikhand', 400), align: F.wide ? 'left' : 'center', anchor: 'middle', headLines: 3, subLines: 3, kicker: 'text', cta: 'none', lineH: 1.02 });
  const ink = onColor(pal.ink);
  const by = top + 4 * bt + 3 * u;
  stack(c, M, W - 2 * M, by, H - M - 6 * u, [
    { s: [k.date, k.time, k.place].filter(Boolean).join('  ·  '), size: 3.2 * u * F.ts, role: 'label', color: ink, lines: 2, name: 'Details' },
    k.cta && ((kk: number) => [...pill(c, k.cta!, { x: F.wide ? M : W / 2, y: 0, size: Math.max(2.9 * u * F.ts * kk, c.minFont), bg: pal.accent2, color: onColor(pal.accent2), anchor: F.wide ? 'left' : 'center', name: 'Call to action' })]),
  ], { align: F.wide ? 'left' : 'center', anchor: 'middle', gap: 2 });
  bottom(c, k, { col: ink, mark: pal.accent2 });
}

/** Yellowed newspaper clipping with masthead strip, headline and two text columns. */
export function g4Clipping(c: Ctx, k: Copy) {
  const F = fr(c, 7), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.bg);
  const pw = F.wide ? W * 0.62 : W - 2 * M + 2 * u, ph = F.wide ? H - M : F.tall ? H * 0.74 : H - 2 * M;
  const x = F.wide ? W * 0.33 : (W - pw) / 2, y = F.wide ? M * 0.5 : F.tall ? H * 0.1 : M;
  const paper = '#f1e8d2', ink = '#2a2520';
  c.path(x, y, pw, ph, tornRect(pw, ph, c.r, 1.4 * u, 2 * u), paper, 'Clipping', { shadow: soft(c, 0.2), rot: F.wide ? 0 : -1.5 });
  const p = 4.5 * u, ix = x + p, iw = pw - 2 * p;
  const mast = tx(c, (k.brand ?? 'The Daily Courier').toUpperCase(), ix, y + p, iw, 3 * u * F.ts, ink, { face: hface(c, k, 'cinzel', 700), name: 'Masthead', align: 'center', ls: 0.08 });
  const dl = tx(c, k.date ?? '', ix, mast.y + mast.h + 0.8 * u, iw, 2.3 * u, '#5a5248', { role: 'label', name: 'Dateline', align: 'center' });
  c.line(ix, dl.y + dl.h + 1.2 * u, iw, ink, 0.2 * u, 'Rule');
  c.line(ix, dl.y + dl.h + 2 * u, iw, ink, 0.08 * u, 'Rule thin');
  const hy = dl.y + dl.h + 4 * u;
  const r = stack(c, ix, iw, hy, y + ph * (F.wide ? 0.62 : 0.56), [
    { s: k.kicker, size: 2.6 * u * F.ts, role: 'label', color: '#8a2a1e', lines: 1, name: 'Kicker' },
    { s: k.head, size: 8 * u * F.ts, face: hface(c, k, 'playfair-display', 900), color: ink, lines: 3, name: 'Headline', gap: 1, lineH: 1.02 },
    { s: k.head2, size: 3.6 * u * F.ts, face: hface(c, k, 'playfair-display', 400), color: ink, lines: 2, name: 'Deck', gap: 1, italic: true },
  ], { align: 'center', anchor: 'top' });
  const cy0 = r.bottom + 3 * u, cy1 = y + ph - p - 2 * u, gap = 3 * u, cw = (iw - gap) / 2;
  const body = (k.sub ?? '').split('|');
  [0, 1].forEach((i) => {
    if (!body[i]) return;
    stack(c, ix + i * (cw + gap), cw, cy0, cy1, [{ s: body[i]!.trim(), size: 2.7 * u * F.ts, face: hface(c, k, 'libre-baskerville', 400), color: ink, lines: 14, name: 'Column text', lineH: 1.45 }], { align: 'left', anchor: 'top' });
  });
  c.rect(ix + cw + gap / 2 - 0.05 * u, cy0, 0.1 * u, cy1 - cy0, '#8c8273', 'Column rule');
  if (F.wide) tb(c, { kicker: k.labels?.side ?? 'From the archive', head: k.labels?.year ?? '' }, { x: M, y: M, w: W * 0.26, h: H - 2 * M }, { head: 12 * u, face: hface(c, k, 'playfair-display', 900), anchor: 'middle', kicker: 'pill', cta: 'none' });
  if (k.handle) tx(c, k.handle, M, H - M * 0.6 - 1 * u, W - 2 * M, 2.3 * u, pal.muted, { role: 'label', name: 'Handle', align: 'right' });
}

/** Vinyl record sliding out of its sleeve. */
export function g4Vinyl(c: Ctx, k: Copy) {
  const F = fr(c, 7), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.bg);
  const S = F.wide ? H * 0.72 : W * (F.tall ? 0.64 : F.port ? 0.5 : 0.42);
  const sx = F.wide ? W * 0.42 : M, sy = F.wide ? (H - S) / 2 : F.tall ? H * 0.1 : M + 2 * u;
  const rcx = sx + S * 0.78, rcy = sy + S / 2, R = S * 0.48;
  c.circle(rcx, rcy, R, '#141414', 'Record');
  let grooves = '';
  for (let r = R * 0.42; r < R * 0.96; r += R * 0.06) grooves += ringD(R, R, r, 0.1 * u, 72);
  c.path(rcx - R, rcy - R, 2 * R, 2 * R, grooves, '#2c2c2c', 'Grooves');
  c.circle(rcx, rcy, R * 0.34, pal.accent2, 'Record label');
  c.circle(rcx, rcy, R * 0.035, pal.bg, 'Spindle hole');
  c.rect(sx, sy, S, S, pal.accent, 'Sleeve', { shadow: soft(c, 0.22) });
  photo(c, sx + S * 0.08, sy + S * 0.08, S * 0.84, S * 0.62, 'none', k.labels?.photo);
  const sleeveTitle = tx(c, k.labels?.album ?? k.head, sx + S * 0.08, sy + S * 0.74, S * 0.84, S * 0.07, pal.onAccent, { face: hface(c, k), name: 'Sleeve title', lines: 2 });
  void sleeveTitle;
  tx(c, k.labels?.artist ?? k.brand ?? '', sx + S * 0.08, sy + S * 0.87, S * 0.84, Math.max(S * 0.035, c.minFont), pal.onAccent, { role: 'label', name: 'Sleeve artist' });
  const b: Box = F.wide ? { x: M, y: M, w: W * 0.36, h: H - 2 * M - 6 * u } : { x: M, y: sy + S + 6 * u, w: W - 2 * M, h: H - sy - S - 6 * u - M - 6 * u };
  tb(c, k, b, { head: 8 * u * F.ts, sub: 3.2 * u * F.ts, face: hface(c, k), anchor: 'middle', headLines: 3, subLines: 3, kicker: 'pill', cta: 'pill',
    extra: [{ s: [k.date, k.place].filter(Boolean).join('  ·  '), size: 3 * u * F.ts, role: 'label', color: pal.ink, lines: 2, name: 'Details', gap: 1.6 }] });
  bottom(c, k);
}

/* ---------------- carousels (multi-page) ---------------- */
/** Editorial carousel: cover, one slide per point, closing slide. Copy: slides[] (title / bullets / end). */
export function g4Carousel(c: Ctx, k: Copy) {
  const F = fr(c, 8), { W, H, u, pal } = c, M = F.M;
  const slides = k.slides ?? [];
  const n = slides.length;
  const page = (i: number, dark: boolean) => {
    if (i) c.newPage(`Slide ${i + 1}`);
    c.bg(dark ? pal.accent : pal.bg);
    const fg = dark ? pal.onAccent : pal.ink;
    c.rect(M, M * 0.7, W - 2 * M, 0.25 * u, fg, 'Top rule', { opacity: 0.6 });
    tx(c, k.brand ?? '', M, M * 0.7 + 1.6 * u, W * 0.5, 2.3 * u * F.ts, fg, { role: 'label', name: 'Brand' });
    tx(c, `${String(i + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}`, W / 2, M * 0.7 + 1.6 * u, W / 2 - M, 2.3 * u * F.ts, fg, { role: 'label', name: 'Page number', align: 'right' });
    return fg;
  };
  slides.forEach((s, i) => {
    const first = i === 0, last = i === n - 1 && s.kind === 'end';
    const fg = page(i, first || last);
    const mu = first || last ? fg : pal.muted;
    if (first) {
      stack(c, M, W - 2 * M, M + 8 * u, H - M - 14 * u, [
        { s: k.kicker, size: 3 * u * F.ts, role: 'label', color: fg, lines: 1, name: 'Kicker' },
        { s: s.head, size: 11 * u * F.ts, face: hface(c, k), color: fg, lines: 5, name: 'Headline', gap: 2, lineH: 1 },
        { s: s.sub, size: 3.6 * u * F.ts, color: fg, lines: 3, name: 'Subheading', gap: 2.4 },
      ], { align: 'left', anchor: 'bottom' });
      const sw = tx(c, 'Swipe →', M, H - M - 4 * u, W - 2 * M, 3 * u * F.ts, fg, { role: 'label', name: 'Swipe cue', align: 'right' });
      void sw;
    } else if (last) {
      stack(c, M, W - 2 * M, M + 10 * u, H - M - 10 * u, [
        { s: s.head, size: 9 * u * F.ts, face: hface(c, k), color: fg, lines: 4, name: 'Headline', lineH: 1 },
        { s: s.sub, size: 3.6 * u * F.ts, color: fg, lines: 3, name: 'Subheading', gap: 2.4 },
        (kk: number) => [...pill(c, k.cta ?? 'Save this post', { x: M, y: 0, size: Math.max(3 * u * F.ts * kk, c.minFont), bg: fg, color: pal.accent, anchor: 'left', name: 'Call to action' })],
      ], { align: 'left', anchor: 'middle', gap: 3 });
    } else {
      const num = tx(c, String(i).padStart(2, '0'), M - 0.5 * u, M + 6 * u, W * 0.6, (F.tall ? 30 : 24) * u, read(pal.accent, [pal.bg], 3), { face: hface(c, k), name: 'Slide number', lineH: 0.9 });
      stack(c, M, W - 2 * M, num.y + num.h + 3 * u, H - M - 8 * u, [
        { s: s.head, size: 9.4 * u * F.ts, face: hface(c, k), color: fg, lines: 3, name: 'Slide title', lineH: 1.05 },
        { s: s.sub, size: 4.4 * u * F.ts, color: mu, lines: 6, name: 'Slide text', gap: 3 },
        ...(s.items ?? []).slice(0, 3).map((it) => ({ s: '→  ' + it, size: 3.8 * u * F.ts, color: fg, lines: 2, name: 'Slide point', gap: 1.4 })),
      ], { align: 'left', anchor: 'top' });
    }
    dots(c, W / 2, H - M * 0.6, n, i, first || last ? fg : pal.accent, first || last ? withAlpha(fg, 0.35) : mix(pal.ink, pal.bg, 0.8)).forEach(() => 0);
  });
}

/** Bold tips carousel: every slide a colour block with a giant numeral. */
export function g4Tips(c: Ctx, k: Copy) {
  const F = fr(c, 7), { W, H, u, pal } = c, M = F.M;
  const slides = k.slides ?? [];
  const n = slides.length;
  const bgs = [pal.ink, pal.accent, pal.bg, pal.accent2];
  slides.forEach((s, i) => {
    if (i) c.newPage(`Slide ${i + 1}`);
    const bg = i === 0 ? pal.ink : bgs[(i % 3) + 1]!;
    c.bg(bg);
    const fg = onColor(bg, '#161616', '#ffffff');
    const acc = contrastOk(pal.accent, bg) ? pal.accent : contrastOk(pal.accent2, bg) ? pal.accent2 : fg;
    if (i === 0) {
      c.path(0, H * 0.55, W, H * 0.45, halftone(W, H * 0.45, 2.6 * u, 'y', 0.4), withAlpha(pal.accent, 0.5), 'Halftone');
      stack(c, M, W - 2 * M, M, H * 0.62, [
        { s: k.kicker, size: 3 * u * F.ts, role: 'label', color: acc, lines: 1, name: 'Kicker' },
        { s: s.head, size: 12 * u * F.ts, face: hface(c, k), color: fg, lines: 5, name: 'Headline', gap: 2, lineH: 0.95, upper: true },
        { s: s.sub, size: 3.6 * u * F.ts, color: fg, lines: 3, name: 'Subheading', gap: 2.4 },
      ], { align: 'left', anchor: 'middle' });
      const [r, t] = pill(c, 'Swipe for all ' + (n - 2 > 0 ? n - 2 : n) + ' →', { x: M, y: H - M - 9 * u, size: 3 * u * F.ts, bg: pal.accent, color: pal.onAccent, anchor: 'left', name: 'Swipe cue' });
      void r; void t;
    } else if (s.kind === 'end') {
      stack(c, M, W - 2 * M, M, H - M - 6 * u, [
        { s: s.head, size: 10 * u * F.ts, face: hface(c, k), color: fg, lines: 4, name: 'Headline', lineH: 0.98, upper: true },
        { s: s.sub, size: 3.6 * u * F.ts, color: fg, lines: 3, name: 'Subheading', gap: 2.4 },
        { s: k.handle ?? k.cta, size: 3.4 * u * F.ts, role: 'label', color: fg, lines: 1, name: 'Handle', gap: 3 },
      ], { align: 'center', anchor: 'middle' });
    } else {
      const num = tx(c, String(i), M - 1 * u, M - 3 * u, W * 0.8, (F.wide ? 40 : 46) * u, acc, { face: hface(c, k), name: 'Big numeral', lineH: 0.9 });
      stack(c, M, W - 2 * M, Math.min(num.y + num.h, H * 0.5), H - M - 8 * u, [
        { s: s.head, size: 8.4 * u * F.ts, face: hface(c, k), color: fg, lines: 3, name: 'Tip title', lineH: 1, upper: true },
        { s: s.sub, size: 4.2 * u * F.ts, color: fg, lines: 5, name: 'Tip text', gap: 2.4 },
      ], { align: 'left', anchor: 'bottom' });
    }
    tx(c, `${i + 1}/${n}`, W - M - 20 * u, H - M * 0.6 - 2 * u, 20 * u, 2.4 * u * F.ts, fg, { role: 'label', name: 'Page number', align: 'right' });
    if (k.brand) tx(c, k.brand, M, H - M * 0.6 - 2 * u, W * 0.5, 2.4 * u * F.ts, fg, { role: 'label', name: 'Brand' });
  });
}
import { contrast } from '../color.ts';
const contrastOk = (a: string, b: string) => contrast(a, b) >= 3;
void disc; void hole; void rrect; void ellPts; void (null as unknown as Obj);
