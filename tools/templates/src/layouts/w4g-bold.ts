/**
 * W4-G bold & vibrant layouts (big type, saturated blocks, graphic shapes). Adapt to square, 4:5, story/pin and 16:9.
 * Original compositions written for ShobFree Art.
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { contrast } from '../color.ts';
import { fr, tb, tx, vmid, pair, bottom, pp, disc, rectP, read, onColor, mix, withAlpha, hface, soft, stack, star, burst, halftone, diagStripes, arrowD, pixels, ringD, type Box } from './w4g-kit.ts';
import { photo } from './w4d-kit.ts';

/** Diagonal stripe field with a solid headline slab. */
export function g4Stripes(c: Ctx, k: Copy) {
  const F = fr(c, 7), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.bg);
  const sh = F.wide ? H : H * (F.tall ? 0.42 : 0.44);
  const sw = F.wide ? W * 0.42 : W;
  c.rect(0, 0, sw, sh, pal.accent, 'Stripe field');
  c.path(0, 0, sw, sh, diagStripes(sw, sh, F.wide ? 11 : 14, 0.42, 0.9), pal.accent2, 'Stripes');
  const badge = k.labels?.badge;
  if (badge) {
    const r = (F.wide ? 15 : 14) * u, cx = sw / 2, cy = sh / 2;
    c.circle(cx, cy, r, pal.ink, 'Badge disc', { shadow: soft(c, 0.25) });
    stack(c, cx - r * 0.8, r * 1.6, cy - r * 0.7, cy + r * 0.7, [{ s: badge, size: 8 * u, face: hface(c, k), color: onColor(pal.ink), lines: 2, name: 'Badge text', lineH: 0.95 }], { align: 'center' });
  }
  const b: Box = F.wide ? { x: sw + 5 * u, y: M, w: W - sw - 5 * u - M, h: H - 2 * M - 6 * u } : { x: M, y: sh + 5 * u, w: W - 2 * M, h: H - sh - 5 * u - M - 6 * u };
  tb(c, k, b, { head: 9 * u * F.ts, face: hface(c, k), upper: true, anchor: 'middle', headLines: 3, subLines: 3, kicker: 'pill', pillBg: pal.ink, pillFg: onColor(pal.ink), lineH: 0.98 });
  bottom(c, k, F.wide ? { x0: sw + 5 * u } : {});
}

/** Big rotated star stamp with a value + headline. */
export function g4Stamp(c: Ctx, k: Copy) {
  const F = fr(c, 7), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.bg);
  c.rect(0, 0, W, H, { t: 'radial', cx: 0.75, cy: 0.25, r: 0.9, stops: [{ o: 0, c: pal.bg2 }, { o: 1, c: pal.bg }] }, 'Glow');
  const R = F.wide ? H * 0.36 : F.tall ? W * 0.36 : W * 0.27;
  const cx = F.wide ? W * 0.72 : F.tall ? W / 2 : W * 0.68, cy = F.wide ? H / 2 : F.tall ? H * 0.3 : H * 0.3;
  c.path(cx - R, cy - R, 2 * R, 2 * R, star(R, R, R, 18, 0.84), pal.accent, 'Stamp', { rot: -12 });
  c.path(cx - R * 0.8, cy - R * 0.8, R * 1.6, R * 1.6, ringD(R * 0.8, R * 0.8, R * 0.8, 0.4 * u, 64), pal.onAccent, 'Stamp ring');
  const [v1, v2] = pair(k.labels?.badge ?? '50%|off');
  const fg = pal.onAccent;
  stack(c, cx - R * 0.66, R * 1.32, cy - R * 0.6, cy + R * 0.6, [
    { s: v1, size: R * 0.5, face: hface(c, k), color: fg, lines: 1, name: 'Stamp value', lineH: 0.95 },
    { s: v2, size: R * 0.16, role: 'label', color: fg, lines: 2, name: 'Stamp label', gap: 0.6 },
  ], { align: 'center' });
  const b: Box = F.wide ? { x: M, y: M, w: W * 0.5 - M, h: H - 2 * M - 6 * u } : F.tall ? { x: M, y: cy + R + 6 * u, w: W - 2 * M, h: H - cy - R - 6 * u - M - 6 * u } : { x: M, y: cy + R * 0.7, w: W - 2 * M, h: H - cy - R * 0.7 - M - 6 * u };
  tb(c, k, b, { head: 9 * u * F.ts, face: hface(c, k), anchor: F.wide ? 'middle' : 'bottom', align: F.tall ? 'center' : 'left', headLines: 3, subLines: 3, kicker: 'text', upper: true, lineH: 0.98 });
  bottom(c, k);
}

/** Comic burst over halftone with the headline inside. */
export function g4Burst(c: Ctx, k: Copy) {
  const F = fr(c, 6), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.accent2);
  c.path(0, 0, W, H, halftone(W, H, 3.4 * u, 'radial', 0.42), mix(pal.accent2, pal.ink, 0.18), 'Halftone');
  const bw = F.wide ? W * 0.56 : W * (F.tall ? 0.92 : 0.8), bh = F.wide ? H * 0.92 : bw * (F.tall ? 0.95 : F.port ? 0.82 : 0.74);
  const bx = F.wide ? W * 0.04 : (W - bw) / 2, by = F.wide ? (H - bh) / 2 : F.tall ? H * 0.12 : M * 0.5;
  c.path(bx + 1.5 * u, by + 1.5 * u, bw, bh, burst(bw, bh, c.r, 15, 0.2), pal.ink, 'Burst shadow');
  c.path(bx, by, bw, bh, burst(bw, bh, c.r, 15, 0.2), pal.accent, 'Burst');
  stack(c, bx + bw * 0.2, bw * 0.6, by + bh * 0.24, by + bh * 0.76, [
    { s: k.kicker, size: 3 * u * F.ts, role: 'label', color: pal.onAccent, lines: 1, name: 'Kicker' },
    { s: k.head, size: 11 * u * F.ts, face: hface(c, k), color: pal.onAccent, lines: 3, name: 'Headline', upper: true, lineH: 0.95, gap: 1 },
  ], { align: 'center' });
  const ink = onColor(pal.accent2, '#161616', '#ffffff');
  const b: Box = F.wide ? { x: W * 0.63, y: M, w: W * 0.37 - M, h: H - 2 * M - 6 * u } : { x: M, y: by + bh + 3 * u, w: W - 2 * M, h: H - by - bh - 3 * u - M - 6 * u };
  stack(c, b.x, b.w, b.y, b.y + b.h, [
    { s: k.sub, size: 3.6 * u * F.ts, role: 'head', color: ink, lines: 4, name: 'Subheading' },
    { s: k.note, size: 2.8 * u * F.ts, color: ink, lines: 3, name: 'Note', gap: 1.4 },
    k.cta && ((kk: number) => [...pill(c, k.cta!, { x: F.wide ? b.x : W / 2, y: 0, size: Math.max(3 * u * F.ts * kk, c.minFont), bg: pal.ink, color: onColor(pal.ink), anchor: F.wide ? 'left' : 'center', name: 'Call to action' })]),
  ], { align: F.wide ? 'left' : 'center', anchor: 'middle', gap: 2.4 });
  bottom(c, k, { col: ink, mark: pal.ink });
}
import { pill } from './common.ts';

/** Colour-block grid: headline block, photo block, figure block, icon block. */
export function g4Blocks(c: Ctx, k: Copy) {
  const F = fr(c, 6), { W, H, u, pal } = c;
  c.bg(pal.ink);
  const g = 1.2 * u;
  let A: Box, P: Box, S: Box, I: Box;
  if (F.wide) {
    A = { x: g, y: g, w: W * 0.5 - 1.5 * g, h: H - 2 * g }; P = { x: W * 0.5 + g / 2, y: g, w: W * 0.3 - g, h: H * 0.62 - 1.5 * g };
    S = { x: W * 0.5 + g / 2, y: H * 0.62 + g / 2, w: W * 0.5 - 1.5 * g, h: H * 0.38 - 1.5 * g }; I = { x: W * 0.8 + g / 2, y: g, w: W * 0.2 - 1.5 * g, h: H * 0.62 - 1.5 * g };
  } else {
    const t = F.tall ? 0.48 : 0.56;
    A = { x: g, y: g, w: W - 2 * g, h: H * t - 1.5 * g }; P = { x: g, y: H * t + g / 2, w: W * 0.58 - 1.5 * g, h: H * (1 - t) - 1.5 * g };
    S = { x: W * 0.58 + g / 2, y: H * t + g / 2, w: W * 0.42 - 1.5 * g, h: (H * (1 - t) - 2 * g) * 0.58 }; I = { x: S.x, y: S.y + S.h + g, w: S.w, h: H - S.y - S.h - 2 * g };
  }
  c.rect(A.x, A.y, A.w, A.h, pal.accent, 'Block A');
  photo(c, P.x, P.y, P.w, P.h, 'none', k.labels?.photo);
  c.rect(S.x, S.y, S.w, S.h, pal.accent2, 'Block B');
  c.rect(I.x, I.y, I.w, I.h, pal.bg, 'Block C');
  const p = 5 * u;
  tb(c, k, { x: A.x + p, y: A.y + p, w: A.w - 2 * p, h: A.h - 2 * p - 4 * u }, { head: 9 * u * F.ts, face: hface(c, k), ink: pal.onAccent, muted: pal.onAccent, accent: pal.onAccent, kickerCol: pal.onAccent, anchor: 'bottom', headLines: 4, subLines: 3, cta: 'none', upper: !!k.labels?.upper, lineH: 0.98, bgs: [pal.accent] });
  if (k.brand) tx(c, k.brand, A.x + p, A.y + p * 0.8, A.w - 2 * p, 2.4 * u * F.ts, pal.onAccent, { role: 'label', name: 'Brand' });
  const st = k.stats?.[0];
  const sf = onColor(pal.accent2, '#161616', '#ffffff');
  stack(c, S.x + 3 * u, S.w - 6 * u, S.y + 2.5 * u, S.y + S.h - 2.5 * u, [
    { s: st?.v ?? k.price ?? '', size: 9 * u * F.ts, face: hface(c, k), color: sf, lines: 1, name: 'Figure', lineH: 1 },
    { s: st?.l ?? k.note ?? '', size: 2.5 * u * F.ts, color: sf, lines: 3, name: 'Figure label', gap: 0.6 },
  ], { align: 'left', anchor: 'middle' });
  const is = Math.min(I.w, I.h) * 0.34;
  c.icon(k.icon ?? 'lucide:arrow-up-right', I.x + I.w - is - 2.5 * u, I.y + 2.5 * u, is, pal.accent, 'Icon');
  const ct = k.cta ?? k.handle ?? '';
  if (ct) { const t = tx(c, ct, I.x + 2.5 * u, 0, I.w - 5 * u, 2.6 * u * F.ts, pal.ink, { role: 'label', name: 'Call to action', lines: 2 }); t.y = I.y + I.h - 2.5 * u - t.h; }
}

/** Ticker bands top and bottom with repeated words, bold centre message. */
export function g4Marquee(c: Ctx, k: Copy) {
  const F = fr(c, 7), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.bg);
  const word = (k.labels?.word ?? k.kicker ?? 'New').toUpperCase();
  const bh = (F.wide ? 9 : 8) * u;
  const band = (y: number, bg: string, rot: number, name: string) => {
    c.rect(-4 * u, y, W + 8 * u, bh, bg, name, { rot });
    const n = Math.max(2, Math.floor((W - M) / (bh * 0.5 * 0.62 * (word.length + 4))));
    const t = c.text(Array(n).fill(word).join('  •  '), { x: M * 0.4, y: y + bh * 0.2, w: W - M * 0.8, size: bh * 0.5, face: hface(c, k), name: `${name} text`, color: onColor(bg, pal.bg, pal.ink), align: 'center', maxLines: 1, extra: { rot } });
    t.y = y + (bh - t.h) / 2;
    c.overlapOk.add(t.id);
    return t;
  };
  // repeated word text overflows the box on purpose: wrap disabled by keeping it one line via width estimate
  const top = band(M * 0.9, pal.accent, -2, 'Ticker top');
  const bot = band(H - M * 0.9 - bh - 8 * u, pal.ink, 2, 'Ticker bottom');
  void top; void bot;
  const b: Box = { x: M, y: M * 0.9 + bh + 6 * u, w: W - 2 * M, h: H - 2 * M * 0.9 - 2 * bh - 22 * u };
  tb(c, k, b, { head: 11 * u * F.ts, face: hface(c, k), align: 'center', anchor: 'middle', headLines: 3, subLines: 3, kicker: 'none', upper: true, lineH: 0.95 });
  bottom(c, k);
}

/** Giant arrow with numbered steps riding it. */
export function g4Arrow(c: Ctx, k: Copy) {
  const F = fr(c, 7), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.bg);
  const items = (k.items ?? []).slice(0, 3).map(pair);
  const hb: Box = F.wide ? { x: M, y: M, w: W * 0.4, h: H - 2 * M - 6 * u } : { x: M, y: M, w: W - 2 * M, h: H * (F.tall ? 0.28 : 0.3) };
  const r = tb(c, k, hb, { head: 8.4 * u * F.ts, face: hface(c, k), anchor: F.wide ? 'middle' : 'top', headLines: 3, subLines: 2, kicker: 'pill', cta: 'none', upper: true, lineH: 0.98 });
  const ax = F.wide ? W * 0.46 : M * 0.5, ay = F.wide ? M : r.bottom + 4 * u, aw = F.wide ? W - ax - M * 0.5 : W - M, ah = F.wide ? H - 2 * M - 6 * u : H - ay - M - 12 * u;
  if (F.wide || !F.tall) {
    c.path(ax, ay, aw, ah, arrowD(aw, ah, 0.62, 0.22), pal.accent, 'Arrow');
    const sw = (aw * 0.78) / items.length;
    items.forEach(([a, b], i) => {
      const x = ax + 3 * u + i * sw;
      stack(c, x, sw - 3 * u, ay + ah * 0.22, ay + ah * 0.78, [
        { s: String(i + 1).padStart(2, '0'), size: 7 * u * F.ts, face: hface(c, k), color: pal.onAccent, lines: 1, name: 'Step number' },
        { s: a, size: 4 * u * F.ts, role: 'head', color: pal.onAccent, lines: 2, name: 'Step title', gap: 0.8 },
        { s: b, size: 2.9 * u * F.ts, color: pal.onAccent, lines: 4, name: 'Step text', gap: 0.5 },
      ], { align: 'left', anchor: 'middle' });
      if (i) c.rect(x - 1.6 * u, ay + ah * 0.26, 0.25 * u, ah * 0.48, withAlpha(pal.onAccent, 0.5), 'Step divider');
    });
  } else {
    // tall: downward arrow
    const sw2 = aw * 0.66, hh = ah * 0.16;
    c.path(ax, ay, aw, ah, pp([[(aw - sw2) / 2, 0], [(aw + sw2) / 2, 0], [(aw + sw2) / 2, ah - hh], [aw, ah - hh], [aw / 2, ah], [0, ah - hh], [(aw - sw2) / 2, ah - hh]]), pal.accent, 'Arrow');
    const sh = (ah * 0.82) / items.length;
    items.forEach(([a, b], i) => {
      const y = ay + 2 * u + i * sh;
      stack(c, ax + aw * 0.2, aw * 0.6, y, y + sh - 2 * u, [
        { s: String(i + 1).padStart(2, '0'), size: 10 * u, face: hface(c, k), color: pal.onAccent, lines: 1, name: 'Step number' },
        { s: a, size: 5 * u, role: 'head', color: pal.onAccent, lines: 2, name: 'Step title', gap: 0.6 },
        { s: b, size: 3.5 * u, color: pal.onAccent, lines: 3, name: 'Step text', gap: 0.5 },
      ], { align: 'center', anchor: 'middle' });
    });
  }
  if (k.cta) tx(c, k.cta, M, H - M - 9 * u, W - 2 * M, 2.8 * u * F.ts, read(pal.accent, [pal.bg], 4.5), { role: 'label', name: 'Call to action', align: F.wide ? 'right' : 'left' });
  bottom(c, k);
}

/** Sticker collage: rotated pill and circle stickers framing a bold headline. */
export function g4Stickers(c: Ctx, k: Copy) {
  const F = fr(c, 7), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.bg);
  c.path(0, 0, W, H, halftone(W, H, 4 * u, 'y', 0.12), mix(pal.bg, pal.ink, 0.06), 'Dot texture');
  const tags = (k.items ?? []).slice(0, 4);
  const cols = [pal.accent, pal.accent2, pal.ink, pal.surface];
  const spots: [number, number, number][] = F.wide
    ? [[0.08, 0.14, -8], [0.62, 0.1, 6], [0.1, 0.78, 5], [0.66, 0.8, -6]]
    : F.tall ? [[0.07, 0.08, -7], [0.48, 0.13, 6], [0.08, 0.8, 5], [0.46, 0.86, -6]] : [[0.06, 0.07, -8], [0.5, 0.1, 7], [0.06, 0.82, 6], [0.5, 0.85, -5]];
  tags.forEach((s, i) => {
    const [fx, fy, rot] = spots[i]!, bg = cols[i]!;
    const t = c.text(s, { x: 0, y: 0, w: W * 0.4, size: 4.2 * u * F.ts, role: 'head', name: 'Sticker text', color: onColor(bg, '#161616', '#ffffff'), maxLines: 1, align: 'center' });
    c.hug(t, 2);
    const pw = t.w + 6 * u, ph = t.h + 3.4 * u, x = Math.min(W * fx, W - pw - M * 0.4), y = H * fy;
    const box = c.rect(x, y, pw, ph, bg, 'Sticker', { radius: ph / 2, rot, stroke: { c: pal.ink, w: 0.35 * u }, shadow: soft(c, 0.18) });
    t.x = x + 3 * u; t.y = y + 1.7 * u; t.rot = rot; c.front(t);
    void box;
  });
  const top = F.tall ? H * 0.22 : H * 0.22, bot = F.tall ? H * 0.76 : H * 0.78;
  tb(c, k, { x: M, y: top, w: W - 2 * M, h: bot - top }, { head: 11 * u * F.ts, face: hface(c, k), align: 'center', anchor: 'middle', headLines: 3, subLines: 2, kicker: 'text', upper: true, lineH: 0.95 });
  if (k.brand || k.handle) bottom(c, k, { y: H - M * 0.55 - 2 * u });
}

const PIX: Record<string, string[]> = {
  heart: ['.##..##.', '########', '########', '########', '.######.', '..####..', '...##...'],
  pad: ['..######..', '.########.', '##.####.##', '#...##...#', '##.####.##', '##########', '###....###', '##......##'],
  star: ['....#....', '...###...', '#########', '.#######.', '..#####..', '.###.###.', '##.....##'],
  coin: ['..####..', '.######.', '##.##.##', '##.##.##', '##.##.##', '##.##.##', '.######.', '..####..'],
  bolt: ['....###', '...###.', '..###..', '.######', '...###.', '..###..', '.##....'],
};
/** Pixel-art icon (8-bit) with arcade type. */
export function g4Pixel(c: Ctx, k: Copy) {
  const F = fr(c, 7), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.bg);
  let grid = '';
  for (let x = 0; x < W; x += 4 * u) grid += pp(rectP(x, 0, 0.12 * u, H));
  for (let y = 0; y < H; y += 4 * u) grid += pp(rectP(0, y, W, 0.12 * u));
  c.path(0, 0, W, H, grid, mix(pal.bg, pal.ink, 0.08), 'Grid');
  const rows = PIX[k.labels?.pix ?? 'heart'] ?? PIX.heart!;
  const cols = Math.max(...rows.map((r) => r.length));
  const size = F.wide ? H * 0.6 : F.tall ? W * 0.62 : W * 0.44;
  const s = size / cols, pw = cols * s, ph = rows.length * s;
  const px = F.wide ? W * 0.72 - pw / 2 : W / 2 - pw / 2, py = F.wide ? H / 2 - ph / 2 : F.tall ? H * 0.12 : M + 2 * u;
  c.path(px + s * 0.5, py + s * 0.5, pw, ph, pixels(rows, s), pal.ink, 'Pixel shadow');
  c.path(px, py, pw, ph, pixels(rows, s), pal.accent, 'Pixel art');
  const af = hface(c, k, 'press-start-2p', 400);
  const b: Box = F.wide ? { x: M, y: M, w: W * 0.5, h: H - 2 * M - 6 * u } : { x: M, y: py + ph + 6 * u, w: W - 2 * M, h: H - py - ph - 6 * u - M - 6 * u };
  tb(c, k, b, { head: 6 * u * F.ts, face: af, align: F.wide ? 'left' : 'center', anchor: 'middle', headLines: 4, subLines: 3, kicker: 'pill', lineH: 1.3, ls: 0 });
  bottom(c, k);
}

/** Scoreboard: two sides with big numbers. */
export function g4Score(c: Ctx, k: Copy) {
  const F = fr(c, 6), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.bg);
  const [aName, aScore] = pair(k.items?.[0] ?? 'Home|0');
  const [bName, bScore] = pair(k.items?.[1] ?? 'Away|0');
  const hb: Box = { x: M, y: M, w: W - 2 * M, h: F.wide ? H * 0.24 : H * (F.tall ? 0.2 : 0.22) };
  const r = tb(c, k, hb, { head: 6.8 * u * F.ts, face: hface(c, k), align: 'center', anchor: 'top', headLines: 2, kicker: 'pill', noSub: true, upper: true, cta: 'none' });
  const by = r.bottom + 4 * u, bh = F.tall ? H * 0.42 : F.wide ? H * 0.5 : H * 0.44;
  c.rect(M, by, W - 2 * M, bh, pal.ink, 'Scoreboard', { radius: 2 * u, shadow: soft(c, 0.25) });
  const half = (W - 2 * M) / 2;
  const side = (x: number, name: string, score: string, win: boolean) => {
    const fg = onColor(pal.ink);
    const nt = tx(c, name, x + 3 * u, by + 4 * u, half - 6 * u, 3.2 * u * F.ts, fg, { role: 'label', name: 'Team', align: 'center', lines: 2 });
    const wc = contrast(pal.accent, pal.ink) >= 3 ? pal.accent : contrast(pal.accent2, pal.ink) >= 3 ? pal.accent2 : fg;
    const sc = tx(c, score, x + 3 * u, 0, half - 6 * u, bh * 0.42, win ? wc : fg, { face: hface(c, k, 'bebas-neue', 400), name: 'Score', align: 'center', lineH: 1 });
    vmid(sc, by + bh * 0.58);
    void nt;
  };
  const aw = Number(aScore) >= Number(bScore);
  side(M, aName, aScore, aw);
  side(M + half, bName, bScore, !aw);
  c.rect(W / 2 - 0.15 * u, by + bh * 0.25, 0.3 * u, bh * 0.6, withAlpha(onColor(pal.ink), 0.3), 'Divider');
  const vt = c.hug(tx(c, k.labels?.period ?? 'FINAL', 0, 0, 30 * u, 2.4 * u * F.ts, pal.onAccent, { role: 'label', name: 'Period', align: 'center' }), 1);
  const pw = vt.w + 4 * u, pb = c.rect(W / 2 - pw / 2, by - vt.h / 2 - u, pw, vt.h + 2 * u, pal.accent, 'Period tag', { radius: u });
  vt.x = W / 2 - vt.w / 2; vt.y = pb.y + u; c.front(vt);
  stack(c, M, W - 2 * M, by + bh + 4 * u, H - M - 6 * u, [
    { s: k.sub, size: 3.2 * u * F.ts, color: pal.muted, lines: 3, name: 'Subheading' },
    k.cta && ((kk: number) => [...pill(c, k.cta!, { x: W / 2, y: 0, size: Math.max(2.8 * u * F.ts * kk, c.minFont), bg: pal.accent, color: pal.onAccent, anchor: 'center', name: 'Call to action' })]),
  ], { align: 'center', anchor: 'middle', gap: 2.4 });
  bottom(c, k);
}

/** Leaderboard: ranked rows with bars, gold/silver/bronze medals. */
export function g4Leaders(c: Ctx, k: Copy) {
  const F = fr(c, 7), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.bg);
  const rows = (k.items ?? []).slice(0, F.tall ? 6 : 5).map(pair);
  const hb: Box = F.wide ? { x: M, y: M, w: W * 0.36, h: H - 2 * M - 6 * u } : { x: M, y: M, w: W - 2 * M, h: H * (F.tall ? 0.22 : 0.25) };
  const r = tb(c, k, hb, { head: 7.6 * u * F.ts, face: hface(c, k), anchor: F.wide ? 'middle' : 'top', headLines: 3, subLines: 2, kicker: 'pill', upper: true, lineH: 0.98, cta: 'text' });
  const lx = F.wide ? W * 0.42 : M, lw = F.wide ? W - lx - M : W - 2 * M;
  const y0 = F.wide ? M : r.bottom + 4 * u, y1 = H - M - 7 * u, g = 1.4 * u, rh = Math.min((F.wide ? 15 : 12) * u, (y1 - y0 - g * (rows.length - 1)) / rows.length);
  const vals = rows.map(([, b]) => parseFloat(b.replace(/[^0-9.]/g, '')) || 1), max = Math.max(...vals);
  const medal = ['#e8b931', '#b9c0c8', '#c8834a'];
  rows.forEach(([a, b], i) => {
    const y = y0 + i * (rh + g), cy = y + rh / 2;
    c.rect(lx, y, lw, rh, i === 0 ? pal.accent : pal.surface, 'Row', { radius: rh * 0.22 });
    const fg = i === 0 ? pal.onAccent : pal.ink;
    const d = rh * 0.62;
    const mc = i < 3 ? medal[i]! : mix(pal.ink, pal.surface, 0.8);
    c.circle(lx + rh * 0.55, cy, d / 2, mc, 'Medal');
    vmid(tx(c, String(i + 1), lx + rh * 0.55 - d / 2, 0, d, Math.max(d * 0.5, c.minFont), onColor(mc), { role: 'num', name: 'Rank', align: 'center' }), cy);
    const nm = vmid(tx(c, a, lx + rh * 1.15, 0, lw * 0.48 - rh * 1.15, Math.min(rh * 0.36, 3.6 * u * F.ts), fg, { role: 'head', name: 'Name' }), cy);
    void nm;
    const bw = lw * 0.26 * (vals[i]! / max), bx = lx + lw * 0.5;
    c.rect(bx, cy - rh * 0.09, bw, rh * 0.18, i === 0 ? withAlpha(pal.onAccent, 0.6) : pal.accent2, 'Bar', { radius: rh * 0.09 });
    vmid(tx(c, b, lx + lw * 0.78, 0, lw * 0.22 - 2.5 * u, Math.min(rh * 0.34, 3.2 * u * F.ts), fg, { role: 'num', name: 'Score', align: 'right' }), cy);
  });
  bottom(c, k);
}

/** This-or-that poll with two options and vote bars. */
export function g4Poll(c: Ctx, k: Copy) {
  const F = fr(c, 7), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.bg);
  const [a, ap] = pair(k.items?.[0] ?? 'This|50');
  const [b, bp] = pair(k.items?.[1] ?? 'That|50');
  const hb: Box = { x: M, y: M, w: W - 2 * M, h: F.wide ? H * 0.26 : H * (F.tall ? 0.2 : 0.22) };
  const r = tb(c, k, hb, { head: 7.6 * u * F.ts, face: hface(c, k), align: 'center', anchor: 'top', headLines: 2, subLines: 2, kicker: 'pill', upper: true, cta: 'none', lineH: 0.98 });
  const vertical = F.tall;
  const oy = r.bottom + 5 * u, oh = H - oy - M - 14 * u;
  const opt = (bx: Box, label: string, pct: string, bg: string, icon: string | undefined, hint: string | undefined) => {
    c.rect(bx.x, bx.y, bx.w, bx.h, bg, 'Option', { radius: 3 * u });
    const fg = onColor(bg, '#161616', '#ffffff');
    const hasPhoto = !!hint;
    const ih = bx.h * (hasPhoto ? 0.55 : 0.4);
    if (hasPhoto) photo(c, bx.x + 2 * u, bx.y + 2 * u, bx.w - 4 * u, ih, 'rounded', hint);
    else if (icon) c.icon(icon, bx.x + bx.w / 2 - ih * 0.4, bx.y + bx.h * 0.12, ih * 0.8, fg, 'Option icon');
    const top = bx.y + (hasPhoto ? ih + 4 * u : bx.h * 0.56);
    stack(c, bx.x + 2 * u, bx.w - 4 * u, top, bx.y + bx.h - 3 * u, [
      { s: label, size: 5 * u * F.ts, face: hface(c, k), color: fg, lines: 2, name: 'Option label' },
      (kk: number) => {
        const tw = bx.w - 10 * u, t = c.rect(bx.x + 5 * u, 0, tw, 1.6 * u * kk, withAlpha(fg, 0.25), 'Vote track', { radius: 0.8 * u });
        return [t, c.rect(bx.x + 5 * u, 0, tw * Number(pct) / 100, 1.6 * u * kk, fg, 'Vote fill', { radius: 0.8 * u })];
      },
      { s: `${pct}%`, size: 3 * u * F.ts, role: 'num', color: fg, lines: 1, name: 'Vote share', gap: 1 },
    ], { align: 'center', anchor: 'middle', gap: 1.6 });
  };
  const g = 3 * u;
  const A: Box = vertical ? { x: M, y: oy, w: W - 2 * M, h: (oh - g) / 2 } : { x: M, y: oy, w: (W - 2 * M - g) / 2, h: oh };
  const B: Box = vertical ? { x: M, y: oy + A.h + g, w: W - 2 * M, h: A.h } : { x: M + A.w + g, y: oy, w: A.w, h: oh };
  opt(A, a, ap, pal.accent, k.icons?.[0], k.labels?.photoA);
  opt(B, b, bp, pal.accent2, k.icons?.[1], k.labels?.photoB);
  const vs = vertical ? [W / 2, A.y + A.h + g / 2] : [A.x + A.w + g / 2, oy + oh / 2];
  c.circle(vs[0]!, vs[1]!, 5 * u, pal.ink, 'VS disc', { stroke: { c: pal.bg, w: 0.8 * u } });
  vmid(tx(c, 'VS', vs[0]! - 4 * u, 0, 8 * u, 3.4 * u, onColor(pal.ink), { role: 'head', name: 'VS', align: 'center' }), vs[1]!);
  if (k.cta) tx(c, k.cta, M, H - M - 10 * u, W - 2 * M, 2.8 * u * F.ts, read(pal.accent, [pal.bg], 4.5), { role: 'label', name: 'Call to action', align: 'center' });
  bottom(c, k);
}

/** Hollow-echo headline: outlined copy behind a solid headline on a split background. */
export function g4Echo(c: Ctx, k: Copy) {
  const F = fr(c, 7), { W, H, u, pal } = c, M = F.M;
  c.bg(pal.accent);
  const splitY = F.wide ? H : H * 0.62, splitX = F.wide ? W * 0.6 : W;
  c.rect(0, 0, splitX, splitY, pal.accent, 'Top block');
  c.rect(F.wide ? splitX : 0, F.wide ? 0 : splitY, F.wide ? W - splitX : W, F.wide ? H : H - splitY, pal.ink, 'Bottom block');
  const hf = hface(c, k, undefined, 900);
  const head = (k.head ?? '').toUpperCase();
  const box: Box = F.wide ? { x: M, y: M, w: splitX - 2 * M, h: H - 2 * M } : { x: M, y: M, w: W - 2 * M, h: splitY - 2 * M };
  const s0 = 14 * u * F.ts;
  const res = stack(c, box.x, box.w, box.y, box.y + box.h, [
    { s: k.kicker, size: 2.8 * u * F.ts, role: 'label', color: pal.onAccent, lines: 1, name: 'Kicker' },
    { s: head, size: s0, face: hf, color: pal.onAccent, lines: 4, name: 'Headline', lineH: 0.92, gap: 1.6 },
  ], { align: 'left', anchor: 'bottom' });
  const ht = c.page.objects.find((o) => o.name === 'Headline');
  if (ht && ht.type === 'text') {
    const echo = { ...JSON.parse(JSON.stringify(ht)), id: c.nid(), name: 'Headline echo', x: ht.x + 1.4 * u, y: Math.max(0, ht.y - 1.4 * u), hollow: true, stroke: { c: pal.onAccent, w: Math.max(1.5, 0.16 * u) }, fill: { t: 'solid', c: pal.onAccent }, opacity: 0.55 };
    c.page.objects.splice(c.page.objects.indexOf(ht), 0, echo);
    c.overlapOk.add(echo.id);
  }
  void res;
  const fg = onColor(pal.ink);
  const b2: Box = F.wide ? { x: splitX + 5 * u, y: M, w: W - splitX - 10 * u, h: H - 2 * M - 6 * u } : { x: M, y: splitY + 4 * u, w: W - 2 * M, h: H - splitY - M - 10 * u };
  stack(c, b2.x, b2.w, b2.y, b2.y + b2.h, [
    { s: k.sub, size: 3.4 * u * F.ts, color: fg, lines: 4, name: 'Subheading' },
    k.cta && ((kk: number) => [...pill(c, k.cta!, { x: b2.x, y: 0, size: Math.max(2.8 * u * F.ts * kk, c.minFont), bg: pal.accent, color: pal.onAccent, anchor: 'left', name: 'Call to action' })]),
  ], { align: 'left', anchor: 'middle', gap: 2.6 });
  bottom(c, k, { col: fg, mark: pal.accent, ...(F.wide ? { x0: splitX + 5 * u } : {}) });
}
void disc;
