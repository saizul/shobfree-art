/** Occasion layouts: Eid, Pohela Boishakh, Durga Puja, Ekushey, Victory/Independence Day, birthday, condolence. Work for square and tall pages. */
import type { Ctx } from '../kit.ts';
import { lin, rad } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { withAlpha, mix } from '../color.ts';
import * as A from '../art.ts';
import { doubleFrame } from './common.ts';

type Slot = (s: number) => ReturnType<Ctx['text']> | null;

/** Standard centred text block for greetings. */
function greeting(c: Ctx, k: Copy, y0: number, y1: number, o: { color?: string; sub?: string; accent?: string; headSize?: number; align?: 'center' | 'left'; x?: number; w?: number; anchor?: 'top' | 'middle' | 'bottom' } = {}) {
  const { W, u, pal } = c;
  const x = o.x ?? 9 * u, w = o.w ?? W - 2 * x;
  const al = o.align ?? 'center';
  const tall = c.H / c.W > 1.4 ? 1.22 : 1;
  const slots: Slot[] = [
    (s) => (k.kicker ? c.text(k.kicker, { x, y: 0, w, size: 3.4 * u * s * tall, role: 'label', name: 'Kicker', color: o.accent ?? pal.accent, align: al, maxLines: 2 }) : null),
    (s) => c.text(k.head, { x, y: 0, w, size: (o.headSize ?? 12) * 1.15 * tall * u * s, role: 'head', name: 'Headline', color: o.color ?? pal.ink, align: al }),
    (s) => (k.head2 ? c.text(k.head2, { x, y: 0, w, size: 5.6 * tall * u * s, role: 'script', name: 'Second line', color: o.accent ?? pal.accent, align: al }) : null),
    (s) => (k.sub ? c.text(k.sub, { x: x + (al === 'center' ? 2 * u : 0), y: 0, w: w - (al === 'center' ? 4 * u : 0), size: 4.2 * tall * u * s, name: 'Message', color: o.sub ?? pal.muted, align: al }) : null),
    (s) => (k.brand ? c.text(k.brand, { x, y: 0, w, size: 3.1 * tall * u * Math.max(s, 0.9), role: 'label', name: 'Sender', color: o.color ?? pal.ink, align: al, maxLines: 2 }) : null),
  ];
  return c.fitStack((s) => slots.map((f) => f(s)), { y0, y1, gap: (s) => [2.5 * u * s, 2 * u * s, 3 * u * s, 4.5 * u * s], anchor: o.anchor ?? 'middle' });
}

/* ---------------- Eid ---------------- */

/** Night sky: crescent, sparkles, hanging lanterns, mosque skyline. */
export function eidNight(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  c.bg(lin(180, pal.bg, pal.bg2));
  c.path(0, 0, W, H * 0.55, A.sparkleField(W, H * 0.55, r, 26, 0.8 * u, 2.4 * u), pal.accent, 'Stars', { opacity: 0.7 });
  const cr = Math.min(W, H) * 0.26;
  c.circle(W * 0.72, H * 0.2, cr * 0.85, withAlpha(pal.accent, 0.12), 'Moon glow');
  c.path(W * 0.72 - cr / 2, H * 0.2 - cr / 2, cr, cr, A.crescent(cr, cr, 0.5, -35), pal.accent, 'Crescent');
  const lw = 9 * u, lh = 26 * u;
  [[0.12, 0], [0.25, 7]].forEach(([fx, dy], i) => {
    c.path(W * fx! - lw / 2, -2 * u + dy! * u, lw, lh, A.lantern(lw, lh), pal.accent, `Lantern ${i + 1}`);
    c.path(W * fx! - lw * 0.12, -2 * u + dy! * u + lh * 0.5, lw * 0.24, lh * 0.18, A.flame(lw * 0.24, lh * 0.18), pal.accent2, `Lantern light ${i + 1}`);
  });
  const sh = Math.min(H * 0.24, W * 0.36);
  c.path(0, H - sh, W, sh, A.skyline(W, sh), withAlpha(mix(pal.bg, '#000000', 0.35), 0.9), 'Skyline');
  greeting(c, k, H * 0.36, H - sh - 2 * u, { color: pal.ink, sub: pal.muted });
}

/** Ornamental arch with crescent, light palette. */
export function eidArch(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(rad(0.5, 0.3, 0.9, pal.surface, pal.bg));
  const aw = W * 0.7, ah = H * 0.86;
  const ax = (W - aw) / 2, ay = H * 0.07;
  c.path(ax, ay, aw, ah, A.archFrame(aw, ah, 1.4 * u), pal.accent, 'Arch');
  c.path(ax + 2.6 * u, ay + 2.6 * u, aw - 5.2 * u, ah - 2.6 * u, A.archFrame(aw - 5.2 * u, ah - 2.6 * u, 0.35 * u), pal.accent, 'Arch inner line');
  const cr = aw * 0.3;
  c.path(W / 2 - cr / 2, ay + aw * 0.14, cr, cr, A.crescent(cr, cr, 0.48, -60), pal.accent, 'Crescent');
  c.path(W / 2 + cr * 0.15, ay + aw * 0.2, cr * 0.22, cr * 0.22, A.sparkle(cr * 0.22, cr * 0.22), pal.accent2, 'Star');
  c.path(0, H - 6 * u, W, 6 * u, A.diamonds(W, 3 * u, 30), pal.accent2, 'Border', { opacity: 0.8 });
  greeting(c, k, ay + aw * 0.14 + cr + 3 * u, ay + ah - 6 * u, { x: ax + 7 * u, w: aw - 14 * u, headSize: 10 });
}

/** Big crescent bleeding off the left edge, text right-aligned. */
export function eidCrescentSide(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  c.bg(lin(150, pal.bg, pal.bg2));
  const cr = H * 0.72;
  c.circle(cr * 0.22, H / 2, cr * 0.62, withAlpha(pal.accent, 0.1), 'Moon glow');
  c.path(-cr * 0.3, H / 2 - cr / 2, cr, cr, A.crescent(cr, cr, 0.45, 0), pal.accent, 'Crescent');
  c.path(W * 0.3, H * 0.08, W * 0.65, H * 0.25, A.sparkleField(W * 0.65, H * 0.25, r, 9, 1 * u, 3 * u), pal.accent2, 'Stars');
  greeting(c, k, H * 0.12, H * 0.9, { align: 'left', x: W * 0.44, w: W * 0.5, headSize: 10 });
}

/* ---------------- Pohela Boishakh ---------------- */

/** Alpana rosette crown, red/white, nakshi border. */
export function boishakhAlpana(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const R = Math.min(W * 0.5, H * 0.34);
  const [main, acc] = A.rosette(R, R, 12);
  c.path(W / 2 - R / 2, H * 0.06, R, R, main, pal.accent, 'Alpana');
  c.path(W / 2 - R / 2, H * 0.06, R, R, acc, pal.accent2, 'Alpana accent');
  c.rect(0, H - 9 * u, W, 9 * u, pal.accent, 'Border band');
  c.path(0, H - 12 * u, W, 3 * u, A.zigzag(W, 3 * u, 36), pal.accent, 'Zigzag');
  c.path(0, H - 6.5 * u, W, 4 * u, A.diamonds(W, 4 * u, 28), pal.onAccent, 'Stitches', { opacity: 0.9 });
  greeting(c, k, H * 0.06 + R + 3 * u, H - 14 * u);
}

/** Sun and hilsa fish, folk-art feel; text left. */
export function boishakhFish(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const sr = Math.min(W, H) * 0.24;
  c.path(W - sr * 2.2, -sr * 0.6, sr * 3, sr * 3, A.sunburst(sr * 3, sr * 3, 20, sr * 0.55), withAlpha(pal.accent2, 0.35), 'Sun rays');
  c.circle(W - sr * 0.7, sr * 0.9, sr * 0.62, pal.accent2, 'Sun');
  const fw = W * 0.5, fh = fw * 0.36;
  c.path(W - fw - 6 * u, H - fh - 10 * u, fw, fh, A.fish(fw, fh), pal.accent, 'Fish');
  c.path(W - fw * 0.9 - 6 * u, H - 8 * u, fw * 0.8, 3 * u, A.waveBand(fw * 0.8, 3 * u, 0.8 * u, 4), withAlpha(pal.accent, 0.5), 'Water');
  c.rect(0, 0, 2.2 * u, H, pal.accent, 'Edge band');
  greeting(c, k, H * 0.22, H - fh - 14 * u, { align: 'left', x: 9 * u, w: W * 0.7, headSize: 12, anchor: 'top' });
}

/** Mask-free folk border frame with small rosettes in the corners. */
export function boishakhFrame(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const t = 7 * u;
  c.path(0, 0, W, H, A.frameD(W, H, t), pal.accent, 'Folk frame');
  c.path(0, t, W, 2.5 * u, A.zigzag(W, 2.5 * u, 40), pal.accent2, 'Zigzag top', { flipY: true });
  c.path(0, H - t - 2.5 * u, W, 2.5 * u, A.zigzag(W, 2.5 * u, 40), pal.accent2, 'Zigzag bottom');
  const rs = 12 * u;
  for (const [x, y] of [[t * 0.5, t * 0.5], [W - rs - t * 0.5, t * 0.5], [t * 0.5, H - rs - t * 0.5], [W - rs - t * 0.5, H - rs - t * 0.5]] as const) {
    const [m, a] = A.rosette(rs, rs, 8);
    c.path(x, y, rs, rs, m, pal.accent2, 'Corner alpana');
    c.path(x, y, rs, rs, a, pal.onAccent, 'Corner alpana accent');
  }
  greeting(c, k, t + 10 * u, H - t - 10 * u, { x: t + 6 * u });
}

/* ---------------- Durga Puja ---------------- */

/** Diya with flame, kash flowers at the bottom, faint alpana behind. */
export function pujaDiya(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  c.bg(rad(0.5, 0.25, 0.9, pal.surface, pal.bg));
  const R = Math.min(W, H) * 0.5;
  const [main] = A.rosette(R, R, 16);
  c.path(W / 2 - R / 2, H * 0.04, R, R, main, pal.accent2, 'Alpana', { opacity: 0.22 });
  const dw = 22 * u, dh = 8 * u;
  const dy = H * 0.04 + R * 0.62;
  c.path(W / 2 - dw * 0.1, dy - 9 * u, dw * 0.2, 10 * u, A.flame(dw * 0.2, 10 * u), pal.accent2, 'Flame');
  c.path(W / 2 - dw / 2, dy, dw, dh, A.diya(dw, dh), pal.accent, 'Diya');
  const kh = H * 0.24;
  c.path(0, H - kh, W * 0.34, kh, A.kashFlowers(W * 0.34, kh, r, 6), withAlpha(pal.muted, 0.55), 'Kash flowers left');
  c.path(W * 0.66, H - kh, W * 0.34, kh, A.kashFlowers(W * 0.34, kh, r, 6), withAlpha(pal.muted, 0.55), 'Kash flowers right');
  greeting(c, k, dy + dh + 4 * u, H - 6 * u);
}

/** Lotus on rays, vermilion band. */
export function pujaLotus(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const S = Math.min(W, H) * 0.62;
  c.path(W / 2 - S / 2, H * 0.02, S, S, A.sunburst(S, S, 28, S * 0.12), withAlpha(pal.accent2, 0.3), 'Rays');
  const lw = S * 0.62, lh = lw * 0.55;
  c.path(W / 2 - lw / 2, H * 0.02 + S / 2 - lh * 0.6, lw, lh, A.lotus(lw, lh), pal.accent, 'Lotus');
  c.rect(0, H - 4 * u, W, 4 * u, pal.accent, 'Bottom band');
  c.path(0, H - 7.5 * u, W, 3.5 * u, A.diamonds(W, 3.5 * u, 34), pal.accent2, 'Border');
  greeting(c, k, H * 0.02 + S / 2 + lh * 0.45, H - 10 * u);
}

/* ---------------- Ekushey February ---------------- */

/** Shaheed Minar silhouette with a red sun; text on top. */
export function minarScene(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(lin(180, pal.bg, pal.bg2));
  const mw = W * 0.62, mh = mw * 0.72;
  const mx = W / 2 - mw / 2, my = H - mh - 4 * u;
  c.circle(W / 2, my + mh * 0.32, mw * 0.3, '#d62828', 'Red sun');
  c.path(mx, my, mw, mh, A.shaheedMinar(mw, mh), pal.ink, 'Shaheed Minar');
  c.path(W * 0.06, H - 9 * u, W * 0.2, 6 * u, A.sprig(W * 0.2, 6 * u, 5), pal.accent, 'Flowers left');
  c.path(W * 0.74, H - 9 * u, W * 0.2, 6 * u, A.sprig(W * 0.2, 6 * u, 5), pal.accent, 'Flowers right', { flipX: true });
  greeting(c, k, 7 * u, my - 3 * u, { color: pal.ink, sub: pal.muted, headSize: 10, anchor: 'top' });
}

/** Typographic ২১ with a hand-drawn flower and a quiet line. */
export function ekusheyNumber(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const M = 9 * u;
  const big = c.text(k.note ?? '২১', { x: M - 2 * u, y: M - 4 * u, w: W * 0.8, size: 40 * u, role: 'head', name: 'Big number', color: pal.accent, lineH: 1.05, maxLines: 1 });
  c.path(W * 0.62, M, W * 0.3, W * 0.3 * 0.36, A.sprig(W * 0.3, W * 0.3 * 0.36, 6), pal.ink, 'Flower sprig', { rot: -20 });
  c.circle(W * 0.83, M + 18 * u, 3 * u, pal.accent, 'Flower');
  greeting(c, k, big.y + big.h + 2 * u, H - M, { align: 'left', x: M, w: W - 2 * M, headSize: 8, color: pal.ink, sub: pal.muted, anchor: 'top' });
}

/* ---------------- Victory / Independence Day ---------------- */

/** Waving flag above the text, memorial outline at the bottom. */
export function flagWave(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(lin(180, pal.bg, pal.bg2));
  const fw = W * 0.5, fh = fw * 0.6;
  const fx = W / 2 - fw / 2, fy = H * 0.08;
  c.rect(fx - 1.2 * u, fy - 1 * u, 0.9 * u, fh * 1.9, mix(pal.ink, pal.bg, 0.3), 'Flag pole', { radius: 0.4 * u });
  c.path(fx, fy, fw, fh, A.wavingFlag(fw, fh, fh * 0.07), '#006a4e', 'Flag green', { stroke: { c: withAlpha('#ffffff', 0.85), w: 0.4 * u } });
  c.circle(fx + fw * 0.45, fy + fh * 0.52, fh * 0.3, '#f42a41', 'Flag red disc');
  const mh = H * 0.2;
  c.path(W * 0.2, H - mh, W * 0.6, mh, A.memorial(W * 0.6, mh), withAlpha(pal.ink, 0.18), 'Memorial');
  greeting(c, k, fy + fh + 6 * u, H - mh * 0.55, { color: pal.ink, sub: pal.muted, headSize: 10 });
}

/** National memorial silhouette in front of rays; text above. */
export function memorialRays(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const S = Math.max(W, H) * 1.1;
  c.path(W / 2 - S / 2, H - S / 2, S, S, A.sunburst(S, S, 36), withAlpha(pal.accent2, 0.1), 'Rays');
  c.circle(W / 2, H * 0.72, W * 0.17, pal.accent, 'Sun');
  const mw = W * 0.7, mh = H * 0.32;
  c.path(W / 2 - mw / 2, H - mh, mw, mh, A.memorial(mw, mh), pal.ink, 'Memorial');
  greeting(c, k, 7 * u, H * 0.72 - W * 0.17 - 3 * u, { color: pal.ink, sub: pal.muted, headSize: 10, anchor: 'top' });
}

/** Typographic: green field, red disc as the "O", text left. */
export function flagType(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  c.bg(pal.bg);
  c.circle(W * 0.78, H * 0.3, Math.min(W, H) * 0.22, '#f42a41', 'Red disc');
  c.path(W * 0.05, H * 0.05, W * 0.55, H * 0.2, A.sparkleField(W * 0.55, H * 0.2, r, 8, 1 * u, 2.4 * u), pal.accent, 'Stars');
  c.rect(0, H - 3 * u, W, 3 * u, pal.accent, 'Bottom band');
  greeting(c, k, H * 0.3, H - 8 * u, { align: 'left', x: 8 * u, w: W * 0.84, color: pal.ink, sub: pal.muted, accent: pal.accent, headSize: 12, anchor: 'bottom' });
}

/* ---------------- Birthday ---------------- */

/** Balloons and confetti, big name. */
export function birthdayBalloons(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  c.bg(lin(180, pal.bg, pal.bg2));
  c.path(0, 0, W, H * 0.45, A.confetti(W, H * 0.45, r, 26, 1.6 * u), pal.accent, 'Confetti', { opacity: 0.8 });
  c.path(0, H * 0.55, W, H * 0.45, A.confetti(W, H * 0.45, r, 18, 1.6 * u), pal.accent2, 'Confetti 2', { opacity: 0.8 });
  const bw = 14 * u, bh = 19 * u;
  const balloons: [number, number, string][] = [[0.08, 0.06, pal.accent], [0.2, 0.12, pal.accent2], [0.78, 0.05, pal.accent2], [0.88, 0.13, pal.accent]];
  balloons.forEach(([fx, fy, col], i) => {
    const x = W * fx - bw / 2, y = H * fy;
    c.path(x + bw * 0.3, y + bh, bw * 0.4, 12 * u, A.stringLine(bw * 0.4, 12 * u), { t: 'none' }, `Balloon string ${i + 1}`, { stroke: { c: withAlpha(pal.ink, 0.5), w: 0.25 * u } });
    c.path(x, y, bw, bh, A.balloon(bw, bh), col, `Balloon ${i + 1}`);
    c.ellipse(x + bw * 0.2, y + bh * 0.15, bw * 0.18, bh * 0.14, withAlpha('#ffffff', 0.5), `Balloon shine ${i + 1}`);
  });
  greeting(c, k, H * 0.3, H - 8 * u, { headSize: 11 });
}

/** Photo circle with confetti ring, script wishes. */
export function birthdayPhoto(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  c.bg(pal.bg);
  const R = Math.min(W, H) * 0.2;
  const cx = W / 2, cy = H * 0.3;
  c.path(cx - R * 1.6, cy - R * 1.6, R * 3.2, R * 3.2, A.confetti(R * 3.2, R * 3.2, r, 30, 1.4 * u), pal.accent2, 'Confetti');
  c.circle(cx, cy, R * 1.1, pal.accent, 'Photo ring');
  c.photo(cx - R, cy - R, 2 * R, 2 * R, 'circle');
  greeting(c, k, cy + R * 1.5, H - 7 * u, { headSize: 10 });
}

/* ---------------- Condolence ---------------- */

/** Calm: oval photo, name, dates, sprig. */
export function condolenceCalm(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(lin(180, pal.bg, pal.bg2));
  doubleFrame(c, 4 * u, 1.8 * u, withAlpha(pal.ink, 0.35), 0.25 * u);
  const pw = W * 0.26, ph = pw * 1.25;
  c.ellipse(W / 2 - pw / 2 - 1 * u, 10 * u - 1 * u, pw + 2 * u, ph + 2 * u, { t: 'none' }, 'Photo frame', { stroke: { c: pal.accent2, w: 0.5 * u } });
  c.photo(W / 2 - pw / 2, 10 * u, pw, ph, 'circle', lin(180, pal.deco, pal.accent2));
  c.path(W / 2 - 11 * u, H - 13 * u, 22 * u, 6 * u, A.sprig(22 * u, 6 * u, 6), withAlpha(pal.ink, 0.5), 'Sprig');
  greeting(c, k, 10 * u + ph + 4 * u, H - 15 * u, { color: pal.ink, sub: pal.muted, headSize: 7, accent: pal.muted });
}

/** Mourning ribbon in the corner and a single candle with a soft glow. */
export function condolenceCandle(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(lin(180, pal.bg, pal.bg2));
  const rw = 14 * u, rh = 20 * u;
  c.path(W - rw - 7 * u, 6 * u, rw, rh, A.mourningRibbon(rw, rh), { t: 'none' }, 'Mourning ribbon', { stroke: { c: '#1c1917', w: rw * 0.17, cap: 'butt', join: 'round' } });
  const cw = 9 * u, chh = 26 * u;
  const cx = W / 2 - cw / 2, cy = H * 0.1;
  c.ellipse(W / 2 - 13 * u, cy - 9 * u, 26 * u, 26 * u, rad(0.5, 0.5, 0.5, withAlpha('#f2c14e', 0.55), withAlpha('#f2c14e', 0)), 'Glow');
  c.path(W / 2 - 2.4 * u, cy, 4.8 * u, 9 * u, A.flame(4.8 * u, 9 * u), '#e0a526', 'Flame');
  c.path(W / 2 - 1.1 * u, cy + 4 * u, 2.2 * u, 4.5 * u, A.flame(2.2 * u, 4.5 * u), '#fff3c4', 'Flame core');
  c.rect(W / 2 - 0.2 * u, cy + 8.6 * u, 0.4 * u, 1.6 * u, '#3f3f46', 'Wick');
  c.rect(cx, cy + 10 * u, cw, chh, lin(90, '#f5f0e6', '#ffffff', '#e8e1d3'), 'Candle', { radius: 0.8 * u });
  c.ellipse(cx - 3 * u, cy + 10 * u + chh - 1 * u, cw + 6 * u, 3 * u, withAlpha(pal.ink, 0.15), 'Candle base');
  greeting(c, k, cy + 10 * u + chh + 5 * u, H - 7 * u, { color: pal.ink, sub: pal.muted, headSize: 7.5, accent: pal.muted });
}
