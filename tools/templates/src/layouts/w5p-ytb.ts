/**
 * W5-P YouTube channel art (2560 × 1440, u = 14.4 px). All text sits inside the 1546 × 423 all-device safe area
 * (K.safe(c).t); the rest of the canvas carries decoration that TVs and desktops show.
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import * as K from './w5p-kit.ts';

const { lin, rad, mix, withAlpha } = K;

/** Centre block: kicker, name, sub, chips — fitted into the box. */
function centre(c: Ctx, k: Copy, x: number, y0: number, w: number, y1: number, o: { ink: string; muted: string; accent: string; kick?: string; face: ReturnType<typeof K.faceOf>; chipBg: string; chipInk: string; align?: 'left' | 'center'; size?: number; shadow?: ReturnType<typeof K.hard> }) {
  const u = c.u, al = o.align ?? 'center';
  return c.fitStack((s) => {
    const out = [];
    if (k.kicker) out.push(K.tx(c, k.kicker, x, 0, w, 2.6 * u * s, o.kick ?? o.accent, { name: 'Kicker', role: 'label', align: al, lines: 1 }));
    out.push(K.tx(c, k.head, x, 0, w, (o.size ?? 9) * u * s, o.ink, { name: 'Channel name', face: o.face, align: al, lines: 1, lineH: 1, mark: o.accent, ...(o.shadow ? { shadow: o.shadow } : {}) }));
    if (k.sub) out.push(K.tx(c, k.sub, x, 0, w, 2.7 * u * s, o.muted, { name: 'Tagline', align: al, lines: 2, lineH: 1.25 }));
    if (k.items?.length) {
      const row: ReturnType<typeof K.chip>[number][] = [];
      const sz = 2.3 * u * Math.max(s, 0.96);
      const ws = k.items.map((it) => { const [b, t] = K.chip(c, it, 0, 0, sz, o.chipBg, o.chipInk, { name: 'Schedule' }); row.push(b, t); return b.w; });
      const gap = 1 * u, tot = ws.reduce((a, b) => a + b, 0) + gap * (ws.length - 1);
      let cx = al === 'center' ? x + (w - tot) / 2 : x;
      for (let i = 0; i < ws.length; i++) { const b = row[2 * i]!, t = row[2 * i + 1]!; const dx = cx - b.x; b.x += dx; t.x += dx; cx += ws[i]! + gap; }
      out.push(row);
    }
    return out;
  }, { y0, y1, gap: (s) => 1.5 * u * s, anchor: 'middle' });
}

/* B1. Layered waves top and bottom, name centred in the safe band. */
export function p5YbWave(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const z = K.safe(c).t;
  c.bg(pal.bg);
  const cols = [pal.accent, pal.accent2, mix(pal.accent, pal.bg, 0.55)];
  cols.forEach((col, i) => {
    const h = H * (0.36 - i * 0.07);
    c.path(0, H - h, W, h, K.bandD(W, h, 3 * u, 1.6 + i * 0.4, i * 1.3), col, `Bottom wave ${i + 1}`);
    c.path(0, 0, W, h, K.bandD(W, h, 3 * u, 1.4 + i * 0.5, 2 + i), col, `Top wave ${i + 1}`, { flipY: true, flipX: true });
  });
  c.circle(W / 2, H / 2, z.h * 0.75, withAlpha(pal.bg, 1), 'Halo');
  const icon = K.lab(k, 'icon');
  let x = z.x, w = z.w;
  if (icon) {
    const r = z.h * 0.28, cx = z.x + z.w * 0.13;
    c.circle(cx, H / 2, r, pal.accent, 'Icon disc');
    c.icon(icon, cx - r * 0.55, H / 2 - r * 0.55, r * 1.1, pal.onAccent, 'Channel icon');
    x = cx + r + 3 * u; w = z.x + z.w - x - z.w * 0.06;
  }
  centre(c, k, x, z.y, w, z.y + z.h, { ink: pal.ink, muted: pal.muted, accent: K.read(pal.accent, pal.bg, 3.1), face: K.hf(k, 'poppins', 900), chipBg: pal.ink, chipInk: pal.bg, align: icon ? 'left' : 'center' });
}

/* B2. Full-canvas photo with a colour wash, frosted name card in the safe area. */
export function p5YbPanorama(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const z = K.safe(c).t;
  c.bg(pal.bg);
  K.bgPhoto(c, 0, 0, W, H, K.lab(k, 'photo'), [pal.accent, pal.accent2]);
  c.rect(0, 0, W, H, lin(180, withAlpha(pal.bg, 0.15), withAlpha(pal.accent, 0.35), withAlpha(pal.bg, 0.15)), 'Colour wash');
  const card = pal.dark ? pal.bg : '#ffffff';
  c.rect(z.x - 2 * u, z.y - 1 * u, z.w + 4 * u, z.h + 2 * u, withAlpha(card, 0.92), 'Name card', { radius: 3 * u, shadow: K.soft(c, 0.3, 3) });
  c.rect(z.x - 2 * u, z.y - 1 * u, 1.2 * u, z.h + 2 * u, pal.accent, 'Card accent');
  const ink = K.ink(card, pal.ink);
  centre(c, k, z.x + 3 * u, z.y + 1 * u, z.w - 6 * u, z.y + z.h - 1 * u, { ink, muted: K.ink(card, pal.muted), accent: K.read(pal.accent, card, 3.1), face: K.hf(k, 'dm-serif-display', 400), chipBg: pal.accent, chipInk: pal.onAccent, size: 10 });
}

/* B3. Marquee: sunburst rays, bulb-lined sign board holding the channel name. */
export function p5YbMarquee(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const z = K.safe(c).t;
  const bg = pal.dark ? pal.bg : mix(pal.accent, '#000000', 0.55);
  c.bg(bg);
  let rays = '';
  for (let i = 0; i < 28; i++) { const a0 = (i * Math.PI * 2) / 28, a1 = a0 + Math.PI / 28, R = W; rays += K.poly([[W / 2, H / 2], [W / 2 + Math.cos(a0) * R, H / 2 + Math.sin(a0) * R], [W / 2 + Math.cos(a1) * R, H / 2 + Math.sin(a1) * R]]); }
  c.path(0, 0, W, H, rays, withAlpha(pal.accent2, 0.16), 'Rays');
  const bx = z.x - 3 * u, by = z.y - 2 * u, bw = z.w + 6 * u, bh = z.h + 4 * u;
  const board = K.lab(k, 'board', pal.accent);
  c.rect(bx, by, bw, bh, board, 'Sign board', { radius: 3 * u, stroke: { c: K.lab(k, 'trim', '#f5c451'), w: 1 * u }, shadow: K.soft(c, 0.45, 3, 1) });
  let bulbs = '';
  const step = 4.2 * u;
  for (let x = bx + 3 * u; x <= bx + bw - 3 * u; x += step) { bulbs += K.disc(x - bx, 2.2 * u, 0.9 * u) + K.disc(x - bx, bh - 2.2 * u, 0.9 * u); }
  for (let y = by + 6 * u; y <= by + bh - 6 * u; y += step) { bulbs += K.disc(2.2 * u, y - by, 0.9 * u) + K.disc(bw - 2.2 * u, y - by, 0.9 * u); }
  c.path(bx, by, bw, bh, bulbs, '#fff6c9', 'Bulbs', { shadow: { c: '#ffd76a', x: 0, y: 0, blur: 1.2 * u } });
  const ink = K.ink(board);
  centre(c, k, z.x + 4 * u, z.y + 3 * u, z.w - 8 * u, z.y + z.h - 3 * u, { ink, muted: ink, kick: ink, accent: K.read(K.lab(k, 'trim', '#f5c451'), board, 3.1), face: K.hf(k, 'luckiest-guy', 400), chipBg: ink, chipInk: board, size: 10 });
}

/* B4. Sticker bomb: rotated topic stickers and icon badges scattered around a bold centred name. */
export function p5YbStickers(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const z = K.safe(c).t;
  c.bg(pal.bg);
  c.path(0, 0, W, H, K.dotsD(W, H, 5 * u, 0.5 * u), withAlpha(pal.ink, 0.07), 'Dots');
  const words = K.lines(K.lab(k, 'stickers', 'Tips|Tutorials|Reviews|Weekly'));
  const icons = k.icons ?? ['lucide:sparkles', 'lucide:heart', 'lucide:star', 'lucide:zap'];
  const cols = [pal.accent, pal.accent2, pal.ink, mix(pal.accent, pal.accent2, 0.5)];
  const spots: [number, number, number][] = [[0.08, 0.2, -10], [0.86, 0.16, 8], [0.12, 0.78, 6], [0.82, 0.8, -7], [0.3, 0.12, 5], [0.66, 0.86, -4], [0.07, 0.5, -6], [0.93, 0.5, 9]];
  spots.forEach(([fx, fy, rot], i) => {
    const col = cols[i % cols.length]!;
    if (i % 2 === 0) {
      const wd = words[(i / 2) % words.length]!;
      K.chip(c, wd, W * fx, H * fy, 4 * u, col, K.ink(col), { name: 'Sticker', rot, face: K.faceOf('luckiest-guy', 400), radius: 2 * u, stroke: { c: '#ffffff', w: 0.8 * u }, shadow: K.soft(c, 0.25, 1.5), anchor: 'center' });
    } else {
      const r = 6 * u, cx = W * fx, cy = H * fy;
      c.circle(cx, cy, r, col, 'Icon sticker', { stroke: { c: '#ffffff', w: 0.8 * u }, shadow: K.soft(c, 0.25, 1.5) });
      c.icon(icons[i % icons.length]!, cx - r * 0.55, cy - r * 0.55, r * 1.1, K.ink(col), 'Sticker icon', { rot });
    }
  });
  // two stickers inside the safe band, flanking the name
  const ink = K.ink(pal.bg, pal.ink);
  centre(c, k, z.x + z.w * 0.08, z.y, z.w * 0.84, z.y + z.h, { ink, muted: K.ink(pal.bg, pal.muted), accent: K.read(pal.accent, pal.bg, 3.1), face: K.hf(k, 'titan-one', 400), chipBg: pal.accent, chipInk: pal.onAccent, shadow: K.hard(K.lab(k, 'shade', pal.accent2), 0.5 * u) });
}

/* B5. Retro sunset: gradient sky, striped sun behind the name, perspective grid floor. */
export function p5YbRetroSun(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const z = K.safe(c).t;
  const sky1 = K.lab(k, 'sky1', '#1a1040'), sky2 = K.lab(k, 'sky2', '#7a2f8f');
  c.bg(lin(180, sky1, sky2));
  const sun1 = K.lab(k, 'sun1', '#ffd23f'), sun2 = K.lab(k, 'sun2', '#ff4f8b');
  const R = H * 0.33, cx = W / 2, cy = H * 0.5;
  let gaps = '';
  for (let i = 0; i < 6; i++) { const y = R * (1.05 + i * 0.17), t = (i + 1) * 0.25 * u; gaps += K.poly([[0, y], [2 * R, y], [2 * R, y + t], [0, y + t]]); }
  c.ellipse(cx - R, cy - R, 2 * R, 2 * R, lin(180, sun1, sun2), 'Sun');
  c.path(cx - R, cy - R, 2 * R, 2 * R, gaps, sky2, 'Sun stripes', { mask: { frame: 'circle' } });
  const fy = H * 0.68;
  c.rect(0, fy, W, H - fy, K.lab(k, 'floor', '#120a2c'), 'Floor');
  let grid = '';
  for (let i = 0; i <= 20; i++) { const x = (i / 20) * W; grid += K.thick([[W / 2 + (x - W / 2) * 0.12, 0], [x + (x - W / 2) * 0.9, H - fy]], 0.25 * u, false); }
  for (let j = 1; j <= 6; j++) { const y = (H - fy) * Math.pow(j / 6, 1.8); grid += K.poly([[0, y], [W, y], [W, y + 0.25 * u], [0, y + 0.25 * u]]); }
  c.path(0, fy, W, H - fy, grid, withAlpha(sun2, 0.7), 'Grid floor');
  c.rect(z.x, z.y + z.h * 0.12, z.w, z.h * 0.76, withAlpha(sky1, 0.72), 'Name shade', { radius: 2 * u });
  centre(c, k, z.x + 3 * u, z.y + z.h * 0.14, z.w - 6 * u, z.y + z.h * 0.86, { ink: '#ffffff', muted: '#ffffff', kick: '#ffffff', accent: sun1, face: K.hf(k, 'righteous', 400), chipBg: sun2, chipInk: K.ink(sun2), shadow: K.hard(sun2, 0.45 * u) });
}

/* B6. Schedule: name on the left of the safe area, seven day tiles with upload days highlighted on the right. */
export function p5YbSchedule(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const z = K.safe(c).t;
  c.bg(lin(150, pal.bg, pal.bg2));
  c.path(0, 0, W, H, K.gridD(W, H, 8 * u, 0.12 * u), withAlpha(pal.ink, 0.06), 'Grid');
  c.rect(0, z.y - 3 * u, W, z.h + 6 * u, withAlpha(pal.surface, pal.dark ? 0.7 : 0.85), 'Band');
  c.rect(0, z.y - 3 * u, W, 0.6 * u, pal.accent, 'Band edge');
  c.rect(0, z.y + z.h + 2.4 * u, W, 0.6 * u, pal.accent, 'Band edge');
  const lw = z.w * 0.36;
  const band = pal.surface;
  centre(c, { ...k, items: undefined }, z.x, z.y, lw, z.y + z.h, { ink: K.ink(band, pal.ink), muted: K.ink(band, pal.muted), accent: K.read(pal.accent, band, 3.1), face: K.hf(k, 'sora', 800), chipBg: pal.accent, chipInk: pal.onAccent, align: 'left' });
  const days = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
  const on = K.lab(k, 'days', '1,3,5').split(',').map(Number);
  const times = K.lines(K.lab(k, 'times', ''));
  const x0 = z.x + lw + 4 * u, tw = (z.x + z.w - x0 - 6 * 1.2 * u) / 7, th = z.h * 0.7, ty = z.y + (z.h - th) / 2;
  let ti = 0;
  days.forEach((d, i) => {
    const hit = on.includes(i);
    const col = hit ? pal.accent : withAlpha(pal.ink, 0.06);
    const x = x0 + i * (tw + 1.2 * u);
    c.rect(x, ty, tw, th, col, hit ? 'Upload day' : 'Day', { radius: 1.6 * u });
    const ink = hit ? pal.onAccent : K.ink(band, pal.muted);
    K.tx(c, d, x, ty + 2.2 * u, tw, 2.6 * u, ink, { name: 'Day name', role: 'label', align: 'center', lines: 1 });
    if (hit) {
      c.icon(K.lab(k, 'icon', 'lucide:play'), x + tw / 2 - 2.8 * u, ty + th * 0.36, 5.6 * u, ink, 'Upload icon');
      const tm = times[ti++] ?? '';
      if (tm) K.tx(c, tm, x + 0.6 * u, ty + th - 7 * u, tw - 1.2 * u, 2.3 * u, ink, { name: 'Upload time', align: 'center', lines: 2, weight: 700, lineH: 1.1 });
    }
  });
}
