/** W6-B reels (9:16, animated), modern tier: marquee type, synthwave horizon, Swiss blocks, sticker bomb. Original layouts. */
import type { Ctx } from '../kit.ts';
import { lin } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { E, an, loop, timing, rf, T, chip, frame, F, mix, withAlpha, tone, fin, ink, contrast, btn, y2kStar, gridFloor, burst, bubbleD, arrowD, heartD, star, rule } from './w6b-kit.ts';

const split = (s?: string) => (s ?? '').split('|');

/** Marquee: full-height rows of a repeated word sliding in alternately, a centre card with the message, CTA strip. */
export function r6Marquee(c: Ctx, k: Copy) {
  const pal = tone(c, k);
  const { W, H, u } = c;
  const g = rf(c, 7);
  const big = F(k.labels?.hf ?? 'anton', 400, { lineH: 0.9, scale: 1.08 });
  c.bg(pal.ink === '#ffffff' ? pal.bg : '#111111');
  const bg = pal.ink === '#ffffff' ? pal.bg : '#111111';
  const word = (k.labels?.word ?? 'NEW').toUpperCase();
  const a = pal.accent, b = contrast(pal.accent2, bg) >= 3 ? pal.accent2 : ink(bg);
  const rows = 9, rh = H / rows;
  for (let i = 0; i < rows; i++) {
    if (i >= 3 && i <= 5) continue;
    const t = T(c, i % 2 ? `${word} • ${word}` : `${word} • ${word} • ${word}`, { x: 1 * u, y: i * rh + rh * 0.08, w: W - 2 * u, size: rh * 0.8, name: `Row ${i + 1}`, color: i % 2 ? b : a, face: big, maxLines: 1, align: i % 2 ? 'right' : 'left' });
    an(t, E(i % 2 ? 'pan-right' : 'pan', i * 120, 900));
  }
  const cy = rh * 3.15, ch = rh * 2.7;
  an(c.rect(g.M - 2 * u, cy, g.w + 4 * u, ch, '#ffffff', 'Message card', { radius: 3 * u, rot: -2, shadow: { c: withAlpha('#000000', 0.35), x: 0, y: 1.5 * u, blur: 4 * u } }), E('pop', 1200, 600));
  const ht = T(c, k.head, { x: g.M + 3 * u, y: cy + 4 * u, w: g.w - 6 * u, size: 9 * u, name: 'Headline', color: '#111111', face: big, align: 'center', maxLines: 2, maxH: ch - 30 * u, extra: { rot: -2 } });
  an(ht, E('pop', 1300, 600));
  if (k.sub) an(T(c, k.sub, { x: g.M + 3 * u, y: ht.y + ht.h + 2 * u, w: g.w - 6 * u, size: 3.2 * u, name: 'Subheading', color: '#333333', align: 'center', maxLines: 2, extra: { rot: -2 } }), E('fade', 1600));
  if (k.cta) an(btn(c, k.cta, W / 2, cy + ch - 12 * u, '#111111', '#ffffff', { size: 3 * u }), E('stomp', 2000), loop('pulse', 1500));
  timing(c, 6000);
  fin(c, k);
}

/** Synthwave: striped sun on a neon horizon, perspective grid, chrome sparkles, title page then details page. */
export function r6Synth(c: Ctx, k: Copy) {
  const pal = tone(c, k);
  const { W, H, u } = c;
  const g = rf(c, 8);
  const head = F(k.labels?.hf ?? 'monoton', 400, { lineH: 1.15, scale: 0.9 });
  const sky = lin(180, k.labels?.sky1 ?? '#140a2e', k.labels?.sky2 ?? '#3b0d54');
  c.page.name = 'Title';
  c.bg(sky);
  const S = 70 * u, sy = H * 0.3;
  let sun = `M0 ${S / 2}A${S / 2} ${S / 2} 0 0 1 ${S} ${S / 2}Z`;
  for (let i = 0; i < 5; i++) { const y = S * (0.3 + i * 0.045); sun += `M0 ${y}H${S}V${y + S * 0.012 * (i + 1)}H0Z`; }
  an(c.path(W / 2 - S / 2, sy, S, S / 2, `M0 ${S / 2}A${S / 2} ${S / 2} 0 0 1 ${S} ${S / 2}Z`, lin(180, '#ffd36b', '#ff4fa3'), 'Sun'), E('rise', 0, 1100), loop('breathe', 5000));
  const hz = sy + S / 2;
  an(c.rect(0, hz, W, H - hz, '#0b0618', 'Ground'), E('fade', 0, 600));
  an(c.path(-10 * u, hz, W + 20 * u, H - hz, gridFloor(W + 20 * u, H - hz, 10, 10, 0.35 * u), pal.accent2, 'Grid'), E('rise', 200, 900));
  an(c.rect(0, hz - 0.3 * u, W, 0.6 * u, pal.accent2, 'Horizon line'), E('wipe', 300));
  [[10, 0.12, 9], [82, 0.18, 12], [70, 0.06, 7]].forEach(([x, y, s], i) => an(c.path(x! * u, y! * H, s! * u, s! * u, y2kStar(s! * u), '#ffffff', `Star ${i + 1}`), E('pop', 400 + i * 150), loop('pulse', 1400 + i * 300)));
  an(T(c, k.head, { x: g.M, y: hz + 8 * u, w: g.w, size: 11 * u, name: 'Headline', color: '#ffffff', face: head, align: 'center', maxLines: 3, maxH: 40 * u }), E('neon', 900, 1000));
  if (k.kicker) an(T(c, k.kicker, { x: g.M, y: g.safeT + 2 * u, w: g.w, size: 3 * u, role: 'label', name: 'Kicker', color: '#ffd36b', align: 'center', maxLines: 1, face: F('space-mono', 700, { ls: 0.2, upper: true }) }), E('fade', 300));
  void sun;
  timing(c, 4500);
  c.newPage('Details', '#0b0618');
  an(c.path(-10 * u, H * 0.66, W + 20 * u, H * 0.34, gridFloor(W + 20 * u, H * 0.34, 8, 10, 0.3 * u), withAlpha(pal.accent2, 0.7), 'Grid'), E('fade', 0, 600));
  an(T(c, k.head2 ?? k.head, { x: g.M, y: g.safeT + 8 * u, w: g.w, size: 8 * u, name: 'Title', color: '#ffd36b', face: F('audiowide', 400, { lineH: 1.1 }), align: 'center', maxLines: 2 }), E('rise', 100));
  (k.items ?? []).slice(0, 4).forEach((it, i) => {
    const [a, b] = split(it), y = H * 0.28 + i * 12 * u, d = 300 + i * 180;
    an(c.rect(g.M, y, g.w, 9.5 * u, withAlpha('#ffffff', 0.06), `Row ${i + 1}`, { radius: 1.5 * u, stroke: { c: pal.accent2, w: 0.25 * u } }), E('pan', d));
    an(T(c, a ?? '', { x: g.M + 3 * u, y: y + 2.6 * u, w: g.w * 0.45, size: 3.4 * u, name: `Row ${i + 1} label`, color: '#ffffff', maxLines: 1, face: F('space-mono', 700) }), E('pan', d));
    if (b) an(T(c, b, { x: g.M + g.w * 0.45, y: y + 2.6 * u, w: g.w * 0.55 - 3 * u, size: 3.4 * u, name: `Row ${i + 1} value`, color: '#ffd36b', align: 'right', maxLines: 1, face: F('space-mono', 700) }), E('pan', d));
  });
  if (k.cta) an(btn(c, k.cta, W / 2, H * 0.6, '#ffd36b', '#140a2e', { size: 3.4 * u, face: F('space-mono', 700, { upper: true }) }), E('pop', 1300), loop('pulse', 1500));
  timing(c, 4500, { type: 'zoom', ms: 600 });
  fin(c, k);
}

/** Swiss blocks: three pages of colour blocks wiping into a grid with a numeral and one statement each, push transitions. */
export function r6Blocks(c: Ctx, k: Copy) {
  const pal = tone(c, k);
  const { W, H, u } = c;
  const g = rf(c, 7);
  const grot = F(k.labels?.hf ?? 'archivo', 900, { lineH: 0.92, ls: -0.035 });
  const pts = [k.head ?? '', ...(k.items ?? [])].slice(0, 4);
  const cols = [pal.accent, pal.accent2, pal.ink];
  pts.forEach((p, i) => {
    if (i) c.newPage(`Block ${i + 1}`, pal.bg); else { c.page.name = 'Block 1'; c.bg(pal.bg); }
    const blk = cols[i % 3]!, side = i % 2;
    an(c.rect(side ? W * 0.42 : 0, 0, W * 0.58, H * 0.42, blk, 'Block A'), E(side ? 'pan-right' : 'pan', 0, 600));
    an(c.rect(side ? 0 : W * 0.58, H * 0.42, W * 0.42, H * 0.18, mix(blk, pal.bg, 0.55), 'Block B'), E('rise', 200, 600));
    an(c.circle(side ? W * 0.2 : W * 0.8, H * 0.22, 12 * u, pal.bg, 'Dot'), E('pop', 500));
    const nx = side ? W * 0.42 + 3 * u : g.M;
    an(T(c, String(i + 1).padStart(2, '0'), { x: nx, y: H * 0.42 - 32 * u, w: W * 0.5, size: 30 * u, name: 'Numeral', color: ink(blk, pal.bg), face: grot, maxLines: 1 }), E('rise', 400, 600));
    an(T(c, p, { x: g.M, y: H * 0.63, w: g.w, size: i ? 10 * u : 13 * u, name: i ? 'Statement' : 'Headline', color: pal.ink, face: grot, maxLines: 4, maxH: H * 0.2 }), E('rise', 700, 700));
    an(rule(c, g.M, H * 0.86, g.w, pal.ink, 0.3, 'Base rule'), E('wipe', 900));
    an(T(c, `${k.brand ?? ''}`, { x: g.M, y: H * 0.865, w: g.w * 0.6, size: 2.6 * u, name: 'Brand', color: pal.ink, maxLines: 1, weight: 700 }), E('fade', 1000));
    an(T(c, `${i + 1} / ${pts.length}`, { x: g.M + g.w * 0.6, y: H * 0.865, w: g.w * 0.4, size: 2.6 * u, name: 'Counter', color: pal.ink, align: 'right', maxLines: 1, face: F('ibm-plex-mono', 500) }), E('fade', 1000));
    timing(c, 3500, i ? { type: 'push', ms: 500 } : undefined);
  });
  c.newPage('End', pal.ink);
  const fg = ink(pal.ink, pal.bg);
  an(T(c, k.head2 ?? k.cta ?? '', { x: g.M, y: H * 0.36, w: g.w, size: 12 * u, name: 'End title', color: fg, face: grot, maxLines: 3 }), E('rise', 100));
  if (k.cta) an(btn(c, k.cta, g.M, H * 0.62, pal.accent, pal.onAccent, { anchor: 'left', size: 3.4 * u, radius: 0 }), E('pop', 600));
  timing(c, 3500, { type: 'push', ms: 500 });
  fin(c, k);
}

/** Sticker bomb: centre photo with a white die-cut edge; burst, bubble, heart, star and arrow stickers stomp in with labels. */
export function r6Stickers(c: Ctx, k: Copy) {
  const pal = tone(c, k);
  const { W, H, u } = c;
  const g = rf(c, 7);
  const big = F(k.labels?.hf ?? 'luckiest-guy', 400, { lineH: 1.0 });
  c.bg(pal.bg);
  an(c.path(0, 0, W, H, dotsBg(W, H, 1.1 * u, 9 * u), withAlpha(pal.ink, 0.07), 'Dot pattern'), E('fade', 0, 600));
  an(T(c, k.head, { x: g.M, y: g.safeT + 2 * u, w: g.w, size: 12 * u, name: 'Headline', color: pal.ink, face: big, align: 'center', maxLines: 2, maxH: 30 * u }), E('bounce', 100, 900));
  const pw = 64 * u, ph = 80 * u, px = W / 2 - pw / 2, py = H * 0.25;
  an(c.rect(px - 2 * u, py - 2 * u, pw + 4 * u, ph + 4 * u, '#ffffff', 'Die-cut edge', { radius: 5 * u, rot: 3, shadow: { c: withAlpha('#000000', 0.2), x: 0, y: 1.2 * u, blur: 3 * u } }), E('pop', 400));
  an(frame(c, px, py, pw, ph, 'rect', k.labels?.photo, { radius: 4 * u, rot: 3, name: 'Photo' }), E('pop', 400));
  const st = split(k.labels?.stickers ?? 'NEW!|so good|best seller');
  const B = 28 * u;
  an(c.path(px - 12 * u, py - 8 * u, B, B, burst(B, 16, 0.78), pal.accent, 'Burst sticker', { rot: -12 }), E('stomp', 900), loop('wobble', 2200));
  an(T(c, st[0] ?? '', { x: px - 12 * u + B * 0.15, y: py - 8 * u + B * 0.36, w: B * 0.7, size: 5 * u, name: 'Burst text', color: pal.onAccent, face: big, align: 'center', maxLines: 1, maxH: B * 0.3, extra: { rot: -12 } }), E('stomp', 900));
  const bw = 34 * u, bh = 18 * u, bx = px + pw - 16 * u, by = py + ph * 0.42;
  an(c.path(bx, by, bw, bh, bubbleD(bw, bh), '#ffffff', 'Bubble sticker', { stroke: { c: pal.ink, w: 0.5 * u }, rot: 4 }), E('stomp', 1200));
  an(T(c, st[1] ?? '', { x: bx + 2.5 * u, y: by + 3.4 * u, w: bw - 5 * u, size: 4 * u, name: 'Bubble text', color: '#111111', face: F('caveat', 700, { scale: 1.25, lineH: 1.0 }), align: 'center', maxLines: 1, maxH: bh * 0.55, extra: { rot: 4 } }), E('stomp', 1200));
  an(c.path(px - 6 * u, py + ph - 14 * u, 16 * u, 15 * u, heartD(16 * u, 15 * u), pal.accent2, 'Heart sticker', { rot: -10 }), E('stomp', 1500), loop('pulse', 1300));
  an(c.path(px + pw - 8 * u, py - 10 * u, 14 * u, 14 * u, star(14 * u, 14 * u, 5, 0.45), '#ffd23f', 'Star sticker', { stroke: { c: pal.ink, w: 0.4 * u }, rot: 10 }), E('stomp', 1700), loop('spin', 6000));
  const tagy = py + ph + 8 * u;
  const [tb, tt] = chip(c, st[2] ?? '', { x: W / 2, y: tagy, size: 3.4 * u, bg: pal.ink, color: ink(pal.ink, pal.bg), anchor: 'center', face: big, radius: 1 * u, name: 'Tag sticker' });
  tb.rot = -3; tt.rot = -3;
  an([tb, tt], E('stomp', 1900));
  an(c.path(W / 2 + tb.w / 2 + 2 * u, tagy, 12 * u, 7 * u, arrowD(12 * u, 7 * u), pal.accent, 'Arrow sticker', { rot: 180 }), E('pan-right', 2000));
  if (k.cta) an(btn(c, k.cta, W / 2, tagy + 13 * u, pal.accent, pal.onAccent, { size: 3.2 * u }), E('pop', 2200), loop('pulse', 1500));
  timing(c, 6000);
  fin(c, k);
}
const dotsBg = (w: number, h: number, r: number, gap: number) => {
  let d = '';
  for (let y = gap / 2; y < h; y += gap) for (let x = gap / 2; x < w; x += gap) d += `M${(x - r).toFixed(1)} ${y.toFixed(1)}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
  return d;
};
