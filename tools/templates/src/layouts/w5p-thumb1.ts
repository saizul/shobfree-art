/**
 * W5-P YouTube thumbnails I (1280 × 720, u = 7.2 px): bold, high-contrast, readable at small size.
 * Titles: '|' = new line (each line fits the width on its own), '*word*' = accent colour.
 * People are empty drop-in frames (no faces shipped).
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import * as K from './w5p-kit.ts';

const { lin, rad, mix, withAlpha } = K;
const AN = (k: Copy) => K.hf(k, 'anton', 400);

/* 1. Person cutout: arch drop-in frame with an offset colour arch behind, burst badge, giant left title. */
export function p5ThCutout(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = K.lab(k, 'bg', pal.bg), bg2 = K.lab(k, 'bg2', pal.bg2);
  c.bg(lin(135, bg, bg2));
  c.path(0, 0, W, H, K.dotsD(W, H, 4.4 * u, 0.55 * u), withAlpha(K.ink(bg), 0.07), 'Dot texture');
  const fx = W * 0.57, fw = W * 0.38, fy = H * 0.1;
  const acc = K.lab(k, 'accent', pal.accent);
  c.rect(fx + 3 * u, fy + 3 * u, fw, H - fy + 2 * u, acc, 'Offset arch', { mask: { frame: 'arch' }, rot: 4 });
  K.person(c, fx, fy, fw, H - fy, 'arch', { stroke: { c: '#ffffff', w: 1.2 * u } });
  const bs = 26 * u, bx = fx - bs * 0.45, by = fy - 2 * u;
  const b2 = K.lab(k, 'accent2', pal.accent2);
  c.path(bx, by, bs, bs, K.burstD(bs, bs, 18, 0.78), b2, 'Badge burst', { rot: -10, shadow: K.hard(withAlpha('#000000', 0.25), 0.8 * u) });
  const bt = K.tx(c, K.lab(k, 'badge', 'NEW'), bx + bs * 0.12, 0, bs * 0.76, 6.4 * u, K.ink(b2), { name: 'Badge', align: 'center', face: K.faceOf('luckiest-guy', 400), lines: 2, lineH: 0.95 });
  K.vc(bt, by + bs / 2); bt.rot = -10;
  const ink = K.ink(bg, K.lab(k, 'ink', pal.ink), 3.2);
  const M = 5 * u;
  if (k.kicker) K.chip(c, k.kicker, M, M, 3 * u, ink, bg, { name: 'Kicker', upper: true });
  K.punch(c, k.head, M, M + 9 * u, fx - M - 9 * u, H - 13 * u, { size: 24 * u, color: ink, mark: K.read(acc, bg, 3.1), face: AN(k), upper: true, shadow: K.hard(withAlpha(K.isDark(bg) ? '#000000' : '#ffffff', 0.9), 0.7 * u) });
  if (k.handle) K.tx(c, k.handle, M, H - 9 * u, fx - M - 12 * u, 3 * u, K.ink(bg, pal.muted), { name: 'Handle', role: 'label', lines: 1 });
}

/* 2. Before / after: greyscale left photo, colour right photo, slanted white divider with an arrow disc, title band. */
export function p5ThBeforeAfter(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bandH = H * 0.27, ph = H - bandH;
  c.bg(pal.bg);
  const hint = K.lab(k, 'photo');
  K.bgPhoto(c, 0, 0, W, ph, K.lab(k, 'photo1', hint), [mix(pal.deco, '#777777', 0.5), '#555555'], { gray: true, mask: 'M0 0L0.56 0L0.44 1L0 1Z' });
  K.bgPhoto(c, 0, 0, W, ph, K.lab(k, 'photo2', hint), [pal.accent2, pal.accent], { mask: 'M0.56 0L1 0L1 1L0.44 1Z' });
  const t = 1.6 * u;
  c.path(0, 0, W, ph, K.poly([[W * 0.56 - t, 0], [W * 0.56 + t, 0], [W * 0.44 + t, ph], [W * 0.44 - t, ph]]), '#ffffff', 'Divider');
  const r = 8 * u, cx = W * 0.5, cy = ph * 0.5;
  c.circle(cx, cy, r, pal.accent, 'Arrow disc', { stroke: { c: '#ffffff', w: 1.2 * u }, shadow: K.soft(c, 0.35, 2) });
  c.path(cx - r * 0.5, cy - r * 0.42, r, r * 0.84, K.arrowD(r, r * 0.84, 0.4), pal.onAccent, 'Arrow');
  const l1 = K.lab(k, 'l1', 'BEFORE'), l2 = K.lab(k, 'l2', 'AFTER');
  K.chip(c, l1, 4 * u, ph - 11 * u, 4 * u, '#111111', '#ffffff', { name: 'Before label', face: AN(k), upper: true, radius: 0.8 * u });
  K.chip(c, l2, W - 4 * u, ph - 11 * u, 4 * u, pal.accent, pal.onAccent, { name: 'After label', anchor: 'right', face: AN(k), upper: true, radius: 0.8 * u });
  const band = K.lab(k, 'band', pal.dark ? pal.bg : pal.ink);
  c.rect(0, ph, W, bandH, band, 'Title band');
  c.rect(0, ph, W, 1 * u, pal.accent, 'Band edge');
  const ink = K.ink(band);
  K.punch(c, k.head, 4 * u, ph + 2.5 * u, W - 8 * u, H - 2 * u, { size: 12 * u, color: ink, mark: K.read(pal.accent2, band, 3.1), face: AN(k), upper: true, align: 'center' });
  if (k.kicker) K.chip(c, k.kicker, 4 * u, 4 * u, 3 * u, pal.accent2, K.ink(pal.accent2), { name: 'Kicker', upper: true, shadow: K.soft(c, 0.3, 1.5) });
}

/* 3. Money: rising trend line over a faint grid, coin stacks, giant amount, disclaimer line. */
export function p5ThMoney(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = pal.bg, bg2 = pal.bg2;
  c.bg(lin(160, bg2, bg));
  c.path(0, 0, W, H, K.gridD(W, H, 9 * u, 0.15 * u), withAlpha(pal.ink, 0.07), 'Grid');
  const gx = W * 0.5, gw = W * 0.46, gy = H * 0.12, gh = H * 0.62;
  const pts: K.Pt[] = [[0, 0.92], [0.18, 0.78], [0.32, 0.84], [0.5, 0.56], [0.64, 0.62], [0.82, 0.3], [0.95, 0.1]];
  c.path(gx, gy, gw, gh, K.poly([...pts.map(([x, y]) => [x * gw, y * gh] as K.Pt), [0.95 * gw, gh], [0, gh]]), withAlpha(pal.accent2, 0.18), 'Chart area');
  c.path(gx, gy, gw, gh, K.trendD(gw, gh, 1.5 * u, pts), pal.accent2, 'Trend line', { shadow: K.soft(c, 0.3, 2) });
  // coin stacks
  const coin = K.lab(k, 'coin', '#f5c451'), edge = mix(coin, '#7a5200', 0.35);
  [4, 7, 10].forEach((n, j) => {
    const cw = 13 * u, ch = 3.6 * u, x = gx + j * 15 * u + 2 * u, base = H - 5 * u;
    for (let i = 0; i < n; i++) {
      const y = base - (i + 1) * 2.1 * u;
      c.ellipse(x, y, cw, ch, i === n - 1 ? coin : edge, i === n - 1 ? 'Coin top' : 'Coin edge', i === n - 1 ? { stroke: { c: edge, w: 0.35 * u } } : {});
    }
  });
  const M = 5 * u;
  if (k.kicker) K.chip(c, k.kicker, M, M, 3 * u, pal.accent, pal.onAccent, { name: 'Kicker', upper: true });
  const num = K.tx(c, K.lab(k, 'num', '$10K'), M, M + 8 * u, gx - M, 30 * u, K.read(pal.accent2, [bg, bg2], 3.6), { name: 'Amount', face: AN(k), lines: 1, lineH: 0.95, shadow: K.hard(withAlpha('#000000', 0.35), 0.8 * u) });
  K.punch(c, k.head, M, num.y + num.h + 2 * u, gx - M - 3 * u, H - 11 * u, { size: 11 * u, color: pal.ink, mark: K.read(pal.accent, bg, 3.1), face: K.hf(k, 'archivo-black', 400), upper: true, anchor: 'top', gap: 0.6 });
  if (k.sub) K.tx(c, k.sub, M, H - 7.5 * u, gx - M, 2.4 * u, pal.muted, { name: 'Disclaimer', lines: 1 });
}

/* 4. News recap: darkened photo, LIVE-style kicker with dot, big headline, ticker band. */
export function p5ThNews(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg('#111111');
  K.bgPhoto(c, 0, 0, W, H, K.lab(k, 'photo', 'city'), ['#2b2b2b', '#111111'], { gray: K.lab(k, 'gray') === '1' });
  c.rect(0, 0, W, H, lin(90, withAlpha('#0b0b0b', 0.94), withAlpha('#0b0b0b', 0.82), withAlpha('#0b0b0b', 0.15)), 'Shade');
  const red = K.lab(k, 'accent', pal.accent);
  const M = 5 * u;
  const [kb] = K.chip(c, k.kicker ?? 'Weekly recap', M, M, 3.2 * u, red, K.ink(red), { name: 'Kicker', upper: true, radius: 0.6 * u, padX: 1.4 });
  c.circle(kb.x + 2.3 * u, kb.y + kb.h / 2, 0.9 * u, '#ffffff', 'Live dot');
  if (k.date) K.tx(c, k.date, kb.x + kb.w + 2 * u, kb.y + kb.h / 2 - 1.8 * u, 40 * u, 2.8 * u, '#e5e5e5', { name: 'Date', role: 'label', lines: 1 });
  K.punch(c, k.head, M, M + 11 * u, W * 0.62, H - 20 * u, { size: 13 * u, color: '#ffffff', mark: K.read(K.lab(k, 'mark', '#ffd400'), '#111111', 3.1), face: K.hf(k, 'oswald', 700), upper: true, anchor: 'middle', gap: 0.6 });
  const th = 10 * u, ty = H - th;
  c.rect(0, ty, W, th, '#ffffff', 'Ticker band');
  const [lb] = K.chip(c, K.lab(k, 'tag', 'Top stories'), 0, ty, 3.4 * u, red, K.ink(red), { name: 'Ticker label', upper: true, radius: 0, padX: 1.6, padY: (th / (3.4 * u) - 1.1) / 2 });
  K.tx(c, K.lab(k, 'ticker', k.sub ?? ''), lb.x + lb.w + 2.5 * u, ty + th / 2 - 1.9 * u, W - lb.w - 6 * u, 3 * u, '#111111', { name: 'Ticker text', lines: 1, weight: 700 });
}

/* 5. Gaming: neon hex grid, speed streaks, chromatic title, HP bar, level hexagon badge. */
export function p5ThGame(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const neon = K.lab(k, 'neon', pal.accent), neon2 = K.lab(k, 'neon2', pal.accent2);
  const base = K.lab(k, 'bg', '#0c0a1d');
  c.bg(rad(0.7, 0.4, 0.9, mix(base, neon2, 0.35), base));
  c.path(0, 0, W, H, K.hexGridD(W, H, 6 * u, 0.25 * u), withAlpha(neon, 0.16), 'Hex grid');
  let streaks = '';
  for (let i = 0; i < 9; i++) { const y = (0.1 + i * 0.1) * H, x = W * (0.55 + c.r() * 0.3), l = W * (0.15 + c.r() * 0.25); streaks += K.poly([[x, y], [x + l, y - 0.3 * u], [x + l, y + 0.3 * u]]); }
  c.path(0, 0, W, H, streaks, withAlpha('#ffffff', 0.35), 'Speed streaks');
  const M = 5 * u;
  // art: big controller icon in a glowing ring on the right
  const r = 21 * u, cx = W * 0.77, cy = H * 0.47;
  c.circle(cx, cy, r * 1.25, withAlpha(neon2, 0.18), 'Glow');
  c.path(cx - r, cy - r, 2 * r, 2 * r, K.ringD(r, r, r, 1.2 * u), neon, 'Neon ring', { shadow: { c: neon, x: 0, y: 0, blur: 3 * u } });
  c.icon(K.lab(k, 'icon', 'lucide:gamepad-2'), cx - r * 0.62, cy - r * 0.62, r * 1.24, '#ffffff', 'Game icon', { shadow: { c: neon2, x: 0, y: 0, blur: 2 * u } });
  // level hexagon
  const hs = 15 * u, hx = W - M - hs, hy = M;
  c.path(hx, hy, hs, hs, K.poly(Array.from({ length: 6 }, (_, i) => [hs / 2 + Math.cos(Math.PI / 6 + (i * Math.PI) / 3) * hs / 2, hs / 2 + Math.sin(Math.PI / 6 + (i * Math.PI) / 3) * hs / 2] as K.Pt)), neon2, 'Level badge');
  const lv = K.tx(c, K.lab(k, 'level', 'LV 50'), hx, 0, hs, 3.6 * u, K.ink(neon2), { name: 'Level', align: 'center', face: K.faceOf('russo-one', 400), lines: 1 });
  K.vc(lv, hy + hs / 2);
  if (k.kicker) K.chip(c, k.kicker, M, M, 3 * u, neon, K.ink(neon), { name: 'Kicker', upper: true, radius: 0.6 * u, face: K.faceOf('russo-one', 400) });
  const face = K.hf(k, 'bungee', 400);
  const P = K.punch(c, k.head, M, M + 10 * u, W * 0.56, H - 16 * u, { size: 18 * u, color: '#ffffff', mark: K.read(neon, base, 3.1), face, upper: true, shadow: K.hard(neon2, 0.8 * u), gap: 0.8 });
  for (const t of P.objs) c.overlapOk.add(t.id);
  // HP bar
  const by = H - 10 * u, bw = W * 0.4;
  K.tx(c, K.lab(k, 'bar', 'HP'), M, by - 0.6 * u, 8 * u, 3.4 * u, neon, { name: 'Bar label', face: K.faceOf('russo-one', 400), lines: 1 });
  const n = 12, sg = 0.5 * u, sw = (bw - (n - 1) * sg) / n, filled = Math.round(n * Number(K.lab(k, 'fill', '0.75')));
  for (let i = 0; i < n; i++) c.rect(M + 9 * u + i * (sw + sg), by, sw, 3.4 * u, i < filled ? neon : withAlpha('#ffffff', 0.15), i < filled ? 'Bar segment' : 'Bar segment empty', { radius: 0.4 * u });
}

/* 6. Review score: tilted product photo card, score ring with big number, stars, verdict chip. */
export function p5ThScore(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(lin(120, pal.bg, pal.bg2));
  c.path(0, H * 0.55, W, H * 0.45, K.bandD(W, H * 0.45, 3 * u, 1.2), withAlpha(pal.accent, 0.1), 'Wave');
  const pw = W * 0.44, phh = H * 0.74, px = 4.5 * u, py = (H - phh) / 2;
  c.rect(px + 1.6 * u, py + 1.6 * u, pw, phh, pal.accent, 'Card shadow', { radius: 2.5 * u, rot: -4 });
  K.shot(c, px, py, pw, phh, 'rounded', K.lab(k, 'photo'), { rot: -4, stroke: { c: '#ffffff', w: 1.1 * u }, name: 'Product photo' });
  const x0 = W * 0.53, M = 5 * u, cw = W - x0 - M;
  if (k.kicker) K.chip(c, k.kicker, x0, M, 3 * u, pal.ink, pal.bg, { name: 'Kicker', upper: true });
  const P = K.punch(c, k.head, x0, M + 8 * u, cw, H * 0.5, { size: 12 * u, color: pal.ink, mark: K.read(pal.accent, pal.bg, 3.1), face: K.hf(k, 'archivo-black', 400), upper: true, anchor: 'top', gap: 0.6 });
  const r = 15 * u, cx = x0 + r, cy = Math.min(Math.max(P.bottom + 3 * u + r, H * 0.62), H - r - 3 * u);
  const v = Number(K.lab(k, 'score', '9.2')) / 10;
  c.circle(cx, cy, r, pal.surface, 'Score disc', { shadow: K.soft(c, 0.18, 2) });
  const [track, val] = K.gaugeD(2 * r, 2.6 * u, v);
  c.path(cx - r, cy - r * 1.12, 2 * r, 2 * r, track, withAlpha(pal.ink, 0.12), 'Score track');
  c.path(cx - r, cy - r * 1.12, 2 * r, 2 * r, val, pal.accent, 'Score arc');
  const sc = K.tx(c, K.lab(k, 'score', '9.2'), cx - r, 0, 2 * r, 10 * u, pal.ink, { name: 'Score', align: 'center', face: K.faceOf('archivo-black', 400), lines: 1, lineH: 1 });
  K.vc(sc, cy - 0.6 * u);
  K.tx(c, K.lab(k, 'of', 'out of 10'), cx - r, sc.y + sc.h + 0.2 * u, 2 * r, 2.3 * u, pal.muted, { name: 'Scale', align: 'center', lines: 1, role: 'label' });
  const sx = cx + r + 3 * u;
  const stars = Number(K.lab(k, 'stars', '5'));
  const [a, b] = K.starsRow(5, stars, 4.6 * u, 0.8 * u);
  if (a) c.path(sx, cy - 6.6 * u, 5 * 5.4 * u, 4.6 * u, a, K.lab(k, 'star', '#f5b301'), 'Stars');
  if (b) c.path(sx, cy - 6.6 * u, 5 * 5.4 * u, 4.6 * u, b, withAlpha(pal.ink, 0.18), 'Stars empty');
  K.chip(c, K.lab(k, 'verdict', 'Worth it'), sx, cy + 0.4 * u, 4.4 * u, pal.accent, pal.onAccent, { name: 'Verdict', upper: true, face: AN(k), radius: 1 * u, maxW: W - sx - M - 4 * u });
}

/* 7. Recipe: big round plate photo bleeding off the right edge, ring outline, timer badge, script kicker. */
export function p5ThRecipe(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  c.path(0, 0, W * 0.6, H, K.dotsD(W * 0.6, H, 3.6 * u, 0.35 * u), withAlpha(pal.accent, 0.1), 'Dots');
  const R = H * 0.6, cx = W * 0.8, cy = H * 0.52;
  c.circle(cx, cy, R + 3 * u, pal.accent2, 'Plate ring');
  c.circle(cx, cy, R + 1 * u, '#ffffff', 'Plate rim');
  K.shot(c, cx - R, cy - R, 2 * R, 2 * R, 'circle', K.lab(k, 'photo', 'food'), { name: 'Dish photo' });
  // timer badge
  const br = 10.5 * u, bx = cx - R * 0.92, by = cy - R * 0.62;
  c.circle(bx, by, br, pal.accent, 'Timer badge', { stroke: { c: '#ffffff', w: 0.9 * u }, shadow: K.soft(c, 0.3, 2) });
  c.icon('lucide:timer', bx - 2.4 * u, by - br * 0.72, 4.8 * u, pal.onAccent, 'Timer icon');
  const tt = K.tx(c, K.lab(k, 'time', '15 MIN'), bx - br * 0.85, by - 0.4 * u, br * 1.7, 3.8 * u, pal.onAccent, { name: 'Time', align: 'center', face: AN(k), lines: 1, lineH: 1 });
  tt.y = by - 0.2 * u;
  const M = 5 * u, tw = cx - R - M - 10 * u;
  const kick = k.kicker ? K.tx(c, k.kicker, M, M + 2 * u, tw, 7 * u, K.read(pal.accent, pal.bg, 3.1), { name: 'Script kicker', face: K.faceOf('caveat', 700), lines: 1, lineH: 1 }) : undefined;
  const P = K.punch(c, k.head, M, (kick ? kick.y + kick.h : M) + 1 * u, tw, H - 15 * u, { size: 14 * u, color: pal.ink, mark: K.read(pal.accent, pal.bg, 3.1), face: K.hf(k, 'passion-one', 900), upper: true, anchor: 'top', gap: 0.2, lineH: 0.95 });
  if (k.items?.length) K.chipRow(c, k.items, M, Math.min(P.bottom + 3 * u, H - 11 * u), 3 * u, pal.ink, pal.bg, cx - R - 4 * u, { name: 'Detail' });
}

/* 8. Progress: two drop-in frames (day 1 / day N) with an arrow between, stat and segmented progress bar. */
export function p5ThProgress(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = pal.dark ? pal.bg : '#111418';
  c.bg(lin(110, bg, mix(bg, pal.accent, 0.18)));
  const M = 4 * u, fw = W * 0.27, fh = H - 2 * M;
  K.person(c, M, M, fw, fh, 'rounded', { name: 'Start photo frame' });
  K.person(c, M + fw + 6 * u, M, fw, fh, 'rounded', { name: 'Result photo frame', stroke: { c: pal.accent, w: 0.9 * u } });
  K.chip(c, K.lab(k, 'l1', 'DAY 1'), M + 2 * u, M + fh - 9 * u, 3.6 * u, '#ffffff', '#111111', { name: 'Start label', face: AN(k), radius: 0.8 * u });
  K.chip(c, K.lab(k, 'l2', 'DAY 30'), M + fw + 8 * u, M + fh - 9 * u, 3.6 * u, pal.accent, K.ink(pal.accent), { name: 'Result label', face: AN(k), radius: 0.8 * u });
  const ar = 6 * u, ax = M + fw + 3 * u, ay = H / 2;
  c.circle(ax, ay, ar, pal.accent, 'Arrow disc', { stroke: { c: bg, w: 0.8 * u } });
  c.path(ax - ar * 0.48, ay - ar * 0.4, ar * 0.96, ar * 0.8, K.arrowD(ar * 0.96, ar * 0.8, 0.4), K.ink(pal.accent), 'Arrow');
  const x0 = M + 2 * fw + 10 * u, cw = W - x0 - 4.5 * u;
  if (k.kicker) K.chip(c, k.kicker, x0, M + 1 * u, 2.8 * u, withAlpha('#ffffff', 0.14), '#ffffff', { name: 'Kicker', upper: true });
  const stat = K.tx(c, K.lab(k, 'stat', '30 DAYS'), x0, M + 8 * u, cw, 15 * u, K.read(pal.accent, bg, 3.1), { name: 'Stat', face: AN(k), lines: 1, lineH: 0.95 });
  K.punch(c, k.head, x0, stat.y + stat.h + 2 * u, cw, H - 15 * u, { size: 8.5 * u, color: '#ffffff', face: K.hf(k, 'archivo-black', 400), upper: true, anchor: 'top', gap: 0.6, mark: K.read(pal.accent2, bg, 3.1) });
  const n = Number(K.lab(k, 'segs', '10')), filled = Number(K.lab(k, 'done', String(n))), g = 0.5 * u, sw = (cw - (n - 1) * g) / n, by = H - 9 * u;
  for (let i = 0; i < n; i++) c.rect(x0 + i * (sw + g), by, sw, 3 * u, i < filled ? pal.accent : withAlpha('#ffffff', 0.18), i < filled ? 'Progress done' : 'Progress left', { radius: 0.5 * u });
}

/* 9. Price bars: two or three tall columns (cheap → pricey) with icons and price labels, title on the left. */
export function p5ThBars(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  c.rect(W * 0.46, 0, W * 0.54, H, pal.bg2, 'Chart panel');
  const rows = K.lines(K.lab(k, 'bars', 'Budget:$40:35|Premium:$400:92')).map((s) => s.split(':'));
  const n = rows.length, x0 = W * 0.5, cw = W * 0.46, g = 3 * u, bw = (cw - (n - 1) * g) / n, base = H - 8 * u;
  const icons = (k.icons ?? []);
  const cols = [mix(pal.accent, '#ffffff', 0.35), pal.accent, mix(pal.accent, '#000000', 0.25)];
  rows.forEach(([name, price, hp], i) => {
    const h = (base - 22 * u) * Number(hp ?? 60) / 100, x = x0 + i * (bw + g), y = base - h;
    const col = n === 2 ? cols[i * 2]! : cols[i]!;
    c.rect(x, y, bw, h, col, `Bar ${i + 1}`, { radius: 1.4 * u });
    const pt = K.tx(c, price, x, y + 1.5 * u, bw, 7.5 * u, K.ink(col), { name: 'Price', align: 'center', face: AN(k), lines: 1, lineH: 1 });
    if (pt.y + pt.h > base) pt.y = y - pt.h - 1 * u;
    if (icons[i]) c.icon(icons[i]!, x + bw / 2 - 4.5 * u, y - 11 * u, 9 * u, pal.ink, 'Bar icon');
    K.tx(c, name, x, base + 1.4 * u, bw, 3.2 * u, pal.ink, { name: 'Bar label', align: 'center', role: 'label', lines: 1 });
  });
  c.rect(x0 - 1 * u, base, cw + 2 * u, 0.6 * u, pal.ink, 'Baseline');
  const M = 5 * u, tw = W * 0.4;
  if (k.kicker) K.chip(c, k.kicker, M, M, 3 * u, pal.accent, pal.onAccent, { name: 'Kicker', upper: true });
  K.punch(c, k.head, M, M + 9 * u, tw, H - 12 * u, { size: 16 * u, color: pal.ink, mark: K.read(pal.accent, pal.bg, 3.1), face: K.hf(k, 'archivo-black', 400), upper: true, gap: 0.8 });
  if (k.sub) K.tx(c, k.sub, M, H - 8 * u, tw, 2.6 * u, pal.muted, { name: 'Note', lines: 1 });
}

/* 10. Question: giant outlined question mark behind a tilted photo card, title on the left. */
export function p5ThQuestion(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(rad(0.75, 0.5, 0.8, pal.bg2, pal.bg));
  const q = K.tx(c, K.lab(k, 'mark', '?'), W * 0.5, 0, W * 0.22, 92 * u, K.read(pal.accent, pal.bg, 3.1), { name: 'Question mark', align: 'center', face: K.faceOf('archivo-black', 400), lines: 1, lineH: 1 });
  K.vc(q, H / 2);
  c.overlapOk.add(q.id);
  const pw = W * 0.235, phh = H * 0.46, px = W * 0.735, py = H * 0.4;
  K.shot(c, px, py, pw, phh, 'rounded', K.lab(k, 'photo'), { rot: 6, stroke: { c: '#ffffff', w: 1 * u }, name: 'Photo card' });
  const M = 5 * u;
  if (k.kicker) K.chip(c, k.kicker, M, M, 3 * u, pal.accent, pal.onAccent, { name: 'Kicker', upper: true });
  K.punch(c, k.head, M, M + 9 * u, W * 0.44, H - 12 * u, { size: 19 * u, color: pal.ink, mark: K.read(pal.accent, pal.bg, 3.1), face: K.hf(k, 'kanit', 900), upper: true, gap: 0.2, lineH: 0.98 });
  if (k.sub) K.tx(c, k.sub, M, H - 8.5 * u, W * 0.5, 3 * u, pal.muted, { name: 'Sub', lines: 1 });
}
