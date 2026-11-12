/** W4-I YouTube thumbnails (1280×720): bold, high-contrast, no faces. u = 7.2 px. */
import type { Ctx } from '../kit.ts';
import { lin } from '../kit.ts';
import type { Copy } from '../copy.ts';
import * as K from './w4i-kit.ts';

const { withAlpha, mix } = K;

/** Big stacked thumbnail title: each line may be highlighted ("*word*" lines get a box). */
function title(c: Ctx, s: string | undefined, x: number, y0: number, w: number, y1: number, o: { color: string; hi: string; hiInk: string; size: number; align?: 'left' | 'center' }) {
  const ls = (s ?? '').split('|');
  return c.fitStack((k) => ls.map((l) => {
    const hi = l.includes('*');
    const t = c.text(l.replace('*', ''), { x, y: 0, w, size: o.size * k, role: 'head', name: hi ? 'Title highlight' : 'Title', color: hi ? o.hiInk : o.color, maxLines: 1, lineH: 1, align: o.align ?? 'left', upper: true });
    if (hi) { c.hug(t, 0); t.bgBox = { c: o.hi, pad: 0.8 * c.u, radius: 0.6 * c.u }; if (o.align !== 'center') t.x += 0.8 * c.u; }
    return t;
  }), { y0, y1, gap: () => 1.2 * c.u, anchor: 'middle' });
}

/* 21. Photo + giant curved arrow pointing at a circled detail; bold title on a solid panel. */
export function i4YtArrow(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const px = W * 0.44;
  if (!c.photoBg(px, 0, W - px, H, k.labels?.photo)) K.ph(c, px, 0, W - px, H, 'none', k.labels?.photo);
  c.path(px - 1, 0, 10 * u, H, K.poly([[0, 0], [10 * u, 0], [0, H]]), pal.bg, 'Panel edge');
  const cr = 15 * u, ccx = px + (W - px) * 0.58, ccy = H * 0.5;
  c.path(ccx - cr, ccy - cr, 2 * cr, 2 * cr, K.ringD(cr, cr, cr, 1.6 * u), '#ff3b30', 'Highlight circle', { shadow: K.soft(c, 0.4, 0.5, 2) });
  c.path(px - 12 * u, ccy - 4 * u, 22 * u, 26 * u, K.curveArrowD(22 * u, 26 * u, 3 * u), '#ff3b30', 'Arrow', { rot: -12, shadow: K.soft(c, 0.35, 0.5, 2) });
  const M = 5 * u;
  if (k.kicker) K.chip(c, k.kicker, M, M, 3 * u, pal.accent, pal.onAccent, 'left', 'Kicker');
  title(c, k.head, M, M + 9 * u, px - M - 6 * u, H - M, { color: pal.ink, hi: pal.accent, hiInk: pal.onAccent, size: 15 * u });
}

/* 22. Tier list: coloured tier letters with item chips in rows, title band on top. items: "S|Item, Item" */
export function i4YtTier(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const M = 4 * u, th = 30 * u;
  c.rect(0, 0, W, th, pal.ink, 'Title band');
  title(c, k.head, M, 2 * u, W - 2 * M - 30 * u, th - 2 * u, { color: pal.bg, hi: pal.accent, hiInk: pal.onAccent, size: 13 * u });
  if (k.kicker) K.chip(c, k.kicker, W - M, th / 2 - 3 * u, 3 * u, pal.accent, pal.onAccent, 'right', 'Kicker');
  const tiers = K.rows(k).slice(0, 4), n = tiers.length || 1;
  const cols = ['#ff5a5f', '#ffb020', '#ffe14d', '#7ed957'];
  const g = 1.4 * u, rh = (H - th - M - g * (n - 1) - 2 * u) / n;
  tiers.forEach(([t, list], i) => {
    const y = th + 2 * u + i * (rh + g);
    c.rect(M, y, rh * 1.1, rh, cols[i]!, `Tier ${t}`, { radius: 1 * u });
    const tl = c.text(t ?? '', { x: M, y: 0, w: rh * 1.1, size: rh * 0.6, role: 'num', name: 'Tier letter', color: '#161616', align: 'center', maxLines: 1, lineH: 1 });
    tl.y = y + (rh - tl.h) / 2;
    c.rect(M + rh * 1.1 + g, y, W - 2 * M - rh * 1.1 - g, rh, pal.surface, 'Tier row', { radius: 1 * u });
    let x = M + rh * 1.1 + g + 2 * u;
    for (const it of (list ?? '').split(',').map((s) => s.trim()).filter(Boolean)) {
      const [r0, t0] = K.chip(c, it, x, 0, 4.6 * u, pal.bg2 === pal.surface ? pal.bg : pal.bg2, pal.ink, 'left', 'Item');
      K.centerY([r0!, t0!], y + rh / 2);
      x = r0!.x + r0!.w + 1.6 * u;
      if (x > W - 20 * u) break;
    }
  });
}

/* 23. Ranking podium: three blocks (2, 1, 3) with photos, big "#1" title on the left. */
export function i4YtRank(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(lin(160, pal.bg, pal.bg2));
  let rays = '';
  for (let i = 0; i < 18; i++) rays += K.barD(W * 0.7, H * 0.4, W * 1.4, 4 * u, (i * Math.PI) / 18);
  c.path(0, 0, W, H, rays, withAlpha(pal.accent2, 0.12), 'Rays');
  const M = 5 * u, pw = 15 * u, base = H;
  const x0 = W * 0.47;
  const hs = [0.36, 0.5, 0.26], order = [1, 0, 2];
  order.forEach((rank, j) => {
    const x = x0 + j * (pw + 1.4 * u) * 1.45, h = H * hs[j]!, y = base - h;
    c.rect(x, y, pw * 1.4, h, rank === 0 ? pal.accent : mix(pal.accent, pal.ink, 0.35), `Podium ${rank + 1}`, { radius: 1 * u });
    c.text(String(rank + 1), { x, y: y + 2 * u, w: pw * 1.4, size: 10 * u, role: 'num', name: 'Place', color: K.on(rank === 0 ? pal.accent : mix(pal.accent, pal.ink, 0.35)), align: 'center', maxLines: 1 });
    const s = pw * 1.25;
    K.ph(c, x + (pw * 1.4 - s) / 2, y - s - 2 * u, s, s, 'circle', k.labels?.[`photo${rank + 1}`] ?? k.labels?.photo, { stroke: { c: '#ffffff', w: 0.8 * u } } as never);
  });
  if (k.kicker) K.chip(c, k.kicker, M, M, 3 * u, pal.ink, pal.bg, 'left', 'Kicker');
  const big = c.text(k.labels?.rank ?? '#1', { x: M, y: M + 7 * u, w: x0 - 2 * M, size: 30 * u, role: 'num', name: 'Rank', color: pal.accent, maxLines: 1, lineH: 0.9 });
  title(c, k.head, M, big.y + big.h + 1 * u, x0 - 2 * M, H - M, { color: pal.ink, hi: pal.ink, hiInk: pal.bg, size: 10 * u });
}

/* 24. Clock challenge: big clock face with hands at an angle, "24 HOURS" style title. */
export function i4YtClock(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.accent);
  c.path(0, 0, W, H, K.dotsD(W, H, 4 * u, 0.4 * u), withAlpha(pal.onAccent, 0.12), 'Dots');
  const s = H * 0.82, cx = W - s / 2 - 6 * u, cy = H / 2;
  c.circle(cx + 1.2 * u, cy + 1.6 * u, s / 2, withAlpha('#000000', 0.25), 'Clock shadow');
  c.circle(cx, cy, s / 2, pal.ink, 'Clock rim');
  c.circle(cx, cy, s / 2 - 2.4 * u, '#ffffff', 'Clock face');
  c.path(cx - s / 2, cy - s / 2, s, s, K.clockTicksD(s), '#1b1b1b', 'Ticks');
  c.path(cx - s / 2, cy - s / 2, s, s, K.barD(s / 2 + Math.cos(-2.2) * s * 0.14, s / 2 + Math.sin(-2.2) * s * 0.14, s * 0.28, 1.8 * u, -2.2), '#1b1b1b', 'Hour hand');
  c.path(cx - s / 2, cy - s / 2, s, s, K.barD(s / 2 + Math.cos(-0.3) * s * 0.19, s / 2 + Math.sin(-0.3) * s * 0.19, s * 0.38, 1.2 * u, -0.3), pal.accent, 'Minute hand');
  c.circle(cx, cy, 1.8 * u, '#1b1b1b', 'Pin');
  const M = 5 * u, w = cx - s / 2 - 2 * M;
  const big = c.text(k.labels?.big ?? '24 HOURS', { x: M, y: M, w, size: 20 * u, role: 'num', name: 'Big number', color: pal.onAccent, maxLines: 2, lineH: 0.9 });
  title(c, k.head, M, big.y + big.h + 2 * u, w, H - M, { color: pal.onAccent, hi: pal.ink, hiInk: pal.bg, size: 9 * u });
}

/* 25. Tutorial: browser window mockup with a photo inside, cursor, rotated HOW TO sticker, title left. */
export function i4YtScreen(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(lin(120, pal.bg, pal.bg2));
  c.path(0, 0, W, H, K.dotsD(W, H, 3.6 * u, 0.25 * u), withAlpha(pal.ink, 0.1), 'Grid');
  const ww = W * 0.52, wh = H * 0.66, wx = W - ww - 5 * u, wy = (H - wh) / 2 + 3 * u;
  c.rect(wx, wy, ww, wh, '#ffffff', 'Browser window', { radius: 1.6 * u, shadow: K.soft(c, 0.3, 1.2, 4) });
  c.rect(wx, wy, ww, 6 * u, '#e9e9ee', 'Browser bar', { radius: 1.6 * u });
  ['#ff5f57', '#febc2e', '#28c840'].forEach((col, i) => c.circle(wx + 3.4 * u + i * 3 * u, wy + 3 * u, 0.9 * u, col, 'Window dot'));
  c.rect(wx + 13 * u, wy + 1.6 * u, ww * 0.55, 2.8 * u, '#ffffff', 'Address bar', { radius: 1.4 * u });
  K.ph(c, wx + 1.4 * u, wy + 7.4 * u, ww - 2.8 * u, wh - 8.8 * u, 'none', k.labels?.photo);
  c.icon('ph:cursor-fill', wx + ww * 0.62, wy + wh * 0.6, 12 * u, '#111111', 'Cursor', { stroke: { c: '#ffffff', w: 0.5 * u } });
  const sx = wx - 8 * u, sy = wy - 7 * u;
  c.path(sx, sy, 26 * u, 26 * u, K.sealD(26 * u, 26 * u, 18, 0.86), pal.accent, 'Sticker', { rot: -12 });
  const st = c.text(k.kicker ?? 'HOW TO', { x: sx + 4 * u, y: sy + 9 * u, w: 18 * u, size: 4.4 * u, role: 'head', name: 'Sticker text', color: pal.onAccent, align: 'center', maxLines: 2, lineH: 0.95 });
  st.y = sy + 13 * u - st.h / 2; st.rot = -12;
  const M = 5 * u;
  title(c, k.head, M, M, sx - M - 2 * u, H - M - 8 * u, { color: pal.ink, hi: pal.accent, hiInk: pal.onAccent, size: 12 * u });
  if (k.brand) K.brandAt(c, k, M, H - M - 3 * u, 3 * u, pal.muted, pal.accent);
}

/* 26. Myth vs fact: two columns with X and check stamps, top banner. items: [myth, fact] */
export function i4YtMyth(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 4 * u, bh = 19 * u;
  c.bg(pal.bg);
  const cw = (W - 3 * M) / 2, y = bh + M;
  c.rect(0, 0, W, bh, pal.ink, 'Banner');
  title(c, k.head, M, 2 * u, W - 2 * M, bh - 2 * u, { color: pal.bg, hi: pal.accent, hiInk: pal.onAccent, size: 10 * u, align: 'center' });
  const [myth, fact] = k.items ?? ['', ''];
  const cols = [['#d92d20', k.labels?.left ?? 'MYTH', myth, 'ph:x-circle-fill'], ['#079455', k.labels?.right ?? 'FACT', fact, 'ph:check-circle-fill']] as const;
  cols.forEach(([col, lab, txt, ic], i) => {
    const x = M + i * (cw + M), h = H - y - M;
    c.rect(x, y, cw, h, i ? mix(col, '#ffffff', 0.88) : mix(col, '#ffffff', 0.9), `${lab} panel`, { radius: 2 * u, stroke: { c: col, w: 0.6 * u } });
    c.icon(ic, x + cw - 20 * u, y + h - 21 * u, 18 * u, withAlpha(col, 0.9), `${lab} stamp`, { rot: i ? 8 : -8 });
    const lt = c.text(lab, { x: x + 4 * u, y: y + 3 * u, w: cw - 8 * u, size: 9 * u, role: 'num', name: `${lab} label`, color: mix(col, '#000000', 0.25), maxLines: 1 });
    K.lines(c, x + 4 * u, cw - 26 * u, lt.y + lt.h + 2 * u, y + h - 3 * u, [
      { s: txt, size: 8.5 * u, role: 'head', color: '#1a1a1a', lines: 4, name: `${lab} text` },
    ], { anchor: 'middle' });
  });
}

/* 27. 30-day tracker: grid of day squares (most ticked), big day count, result stat. labels.done = "27/30" */
export function i4YtDays(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const [done, tot] = (k.labels?.done ?? '27/30').split('/').map(Number) as [number, number];
  const gx = W * 0.5, gw = W - gx - 5 * u, cols = 6, rowsN = Math.ceil(tot / cols), g = 1.2 * u;
  const s = Math.min((gw - (cols - 1) * g) / cols, (H - 10 * u - (rowsN - 1) * g) / rowsN), gy = (H - (rowsN * s + (rowsN - 1) * g)) / 2;
  for (let i = 0; i < tot; i++) {
    const x = gx + (i % cols) * (s + g), y = gy + Math.floor(i / cols) * (s + g);
    const on = i < done;
    c.rect(x, y, s, s, on ? pal.accent : pal.surface, on ? 'Day done' : 'Day open', { radius: 1 * u, ...(on ? {} : { stroke: { c: withAlpha(pal.ink, 0.25), w: 0.3 * u } }) });
    if (on) c.icon('ph:check', x + s * 0.2, y + s * 0.2, s * 0.6, pal.onAccent, 'Tick');
  }
  const M = 5 * u, w = gx - 2 * M;
  const big = c.text(k.labels?.big ?? '30 DAYS', { x: M, y: M, w, size: 18 * u, role: 'num', name: 'Big number', color: pal.accent, maxLines: 1, lineH: 0.9 });
  const res = title(c, k.head, M, big.y + big.h + 2 * u, w, H - M - 14 * u, { color: pal.ink, hi: pal.ink, hiInk: pal.bg, size: 11 * u });
  if (k.off) K.chip(c, k.off, M, Math.max(res.bottom + 2 * u, H - M - 10 * u), 4.6 * u, pal.accent2, K.on(pal.accent2), 'left', 'Result');
}

/* 28. Trio: three numbered photo tiles under a bold title band. */
export function i4YtTrio(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const M = 3.6 * u, th = H * 0.36;
  c.rect(0, 0, W, th, pal.accent, 'Title band');
  title(c, k.head, M + 2 * u, 2 * u, W - 2 * M - 4 * u, th - 2 * u, { color: pal.onAccent, hi: pal.ink, hiInk: pal.bg, size: 12 * u, align: 'center' });
  const g = 2 * u, tw = (W - 2 * M - 2 * g) / 3, ty = th + 2.4 * u, tH = H - ty - M;
  const labs = k.items ?? [];
  for (let i = 0; i < 3; i++) {
    const x = M + i * (tw + g);
    K.ph(c, x, ty, tw, tH, 'rounded', k.labels?.[`photo${i + 1}`] ?? k.labels?.photo);
    c.circle(x + 7 * u, ty + 7 * u, 5.4 * u, pal.ink, 'Number disc');
    c.text(String(i + 1), { x: x + 1.6 * u, y: ty + 2.6 * u, w: 10.8 * u, size: 7 * u, role: 'num', name: 'Number', color: pal.bg, align: 'center', maxLines: 1, lineH: 1 });
    if (labs[i]) { const [r0, t0] = K.chip(c, labs[i]!, x + tw / 2, ty + tH - 9 * u, 3.6 * u, '#ffffff', '#161616', 'center', 'Tile label'); void r0; void t0; }
  }
}
