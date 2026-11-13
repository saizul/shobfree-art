/**
 * W5-G video-call backgrounds (1920 x 1080, animated): illustrated office, podcast studio, soft gradient, brand wall,
 * photo with vignette, window view, geometric corners, illustrated hills. The centre (where the face sits) is kept calm:
 * all detail lives at the edges and top corners; motion is slow (gentle breathe loops on decor, staggered fade-ins).
 * Copy: brand, name, role, head (sign / tagline), labels (photo, hf, mark).
 */
import type { Ctx } from '../kit.ts';
import { lin, rad } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  E, an, T, hf, mix, withAlpha, rr, poly, dots, twinkle, rings, arcBand,
  line1, pick, ink, frame, blob, ridge, waveFill, plantD, books, windowD, scatter, markD, quarterD, ticks, hand, autoAnim,
} from './w5g-kit.ts';

const lab = (c: Ctx) => c.fp.label ?? { ...c.fp.body, weight: 700, ls: 0.14, upper: true };

/** Name / role / brand block in the top-right corner. */
function tag(c: Ctx, k: Copy, bg: string, o: { x?: number; align?: 'left' | 'right'; dark?: boolean } = {}) {
  const u = c.u, w = c.W * 0.24, x = o.x ?? c.W - 4 * u - w;
  const fg = ink(c, bg, 4.6);
  let y = 4 * u;
  if (k.labels?.mark !== undefined || k.brand) {
    const s = 4.4 * u;
    const mx = o.align === 'left' ? x : x + w - s;
    c.path(mx, y, s, s, markD(s, Number(k.labels?.mark ?? 0)), pick(bg, [c.pal.accent, fg], 3), 'Brand mark');
    if (k.brand) line1(c, k.brand, o.align === 'left' ? x + s + 1.6 * u : x, y + 0.9 * u, w - s - 1.6 * u, 2.4, fg, 'Brand', { face: lab(c), align: o.align ?? 'right' });
    y += s + 2 * u;
  }
  const n = line1(c, k.name, x, y, w, 3.2, fg, 'Name', { face: hf(c, k.labels?.hf), align: o.align ?? 'right' });
  if (n) y = n.y + n.h + 0.6 * u;
  line1(c, k.role, x, y, w, 2.3, fg, 'Role', { align: o.align ?? 'right' });
}

/* 1. Illustrated office — bookshelf left, window right, calm wall in the middle */
export function v5Office(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const wall = k.labels?.bg ?? (pal.dark ? mix(pal.bg, '#ffffff', 0.06) : mix(pal.bg, pal.bg2, 0.5));
  c.bg(lin(180, wall, mix(wall, '#000000', 0.06)));
  const floorY = H * 0.86;
  c.rect(0, floorY, W, H - floorY, mix(wall, '#6b4f3a', 0.45), 'Floor');
  c.rect(0, floorY - 0.6 * u, W, 0.8 * u, mix(wall, '#000000', 0.15), 'Skirting');
  // shelf left
  const sx = 3 * u, sw = W * 0.2, wood = mix('#8a6440', wall, 0.2);
  c.rect(sx, H * 0.1, sw, floorY - H * 0.1, mix(wood, '#000000', 0.1), 'Shelf unit');
  for (let i = 0; i < 4; i++) {
    const sy = H * 0.1 + 2 * u + i * ((floorY - H * 0.1 - 4 * u) / 4), sh = (floorY - H * 0.1 - 4 * u) / 4;
    c.rect(sx + 1.2 * u, sy, sw - 2.4 * u, sh - 1.4 * u, mix(wall, '#000000', 0.22), `Shelf back ${i + 1}`);
    if (i === 1) {
      const [pot, lv] = plantD(10 * u, sh - 3 * u, 6);
      c.path(sx + sw - 13 * u, sy + 1 * u, 10 * u, sh - 3 * u, lv, mix('#2f7a52', wall, 0.15), 'Plant leaves');
      c.path(sx + sw - 13 * u, sy + 1 * u, 10 * u, sh - 3 * u, pot, mix(pal.accent, '#ffffff', 0.1), 'Plant pot');
      const [b1, b2, b3] = books(sw * 0.55, sh - 2.4 * u, c.r, 4);
      c.path(sx + 2 * u, sy + 1 * u, sw * 0.55, sh - 2.4 * u, b1, pal.accent, 'Books A');
      c.path(sx + 2 * u, sy + 1 * u, sw * 0.55, sh - 2.4 * u, b2, mix(pal.accent2, '#555555', 0.2), 'Books B');
      c.path(sx + 2 * u, sy + 1 * u, sw * 0.55, sh - 2.4 * u, b3, mix(wall, '#333333', 0.5), 'Books C');
    } else {
      const bw = sw - 4 * u - (i === 3 ? 8 * u : 0);
      const [b1, b2, b3] = books(bw, sh - 2.4 * u, c.r, i === 2 ? 5 : 0);
      c.path(sx + 2 * u, sy + 1 * u, bw, sh - 2.4 * u, b1, pal.accent, `Books ${i}A`);
      c.path(sx + 2 * u, sy + 1 * u, bw, sh - 2.4 * u, b2, mix(pal.accent2, '#555555', 0.2), `Books ${i}B`);
      c.path(sx + 2 * u, sy + 1 * u, bw, sh - 2.4 * u, b3, mix(wall, '#333333', 0.5), `Books ${i}C`);
      if (i === 3) c.rect(sx + sw - 8 * u, sy + sh - 6.4 * u, 5 * u, 5 * u, mix(pal.accent2, '#ffffff', 0.3), 'Box', { radius: 0.4 * u });
    }
  }
  // window right
  const wx = W * 0.76, wy = H * 0.14, ww = W * 0.2, wh = H * 0.5;
  c.rect(wx, wy, ww, wh, lin(180, mix(pal.accent2, '#9ed0ff', 0.6), '#eaf6ff'), 'Window sky');
  c.path(wx, wy + wh * 0.6, ww, wh * 0.4, ridge(ww, wh * 0.4, c.r, 5, 0.3, true), mix('#7fb59a', wall, 0.2), 'Window hills');
  c.path(wx + ww * 0.2, wy + wh * 0.18, 9 * u, 3.6 * u, blob(9 * u, 3.6 * u, c.r, 6, 0.1), withAlpha('#ffffff', 0.9), 'Cloud');
  c.path(wx, wy, ww, wh, windowD(ww, wh, 1.2 * u), '#f8f6f1', 'Window frame');
  // wall clock
  const D = 8 * u;
  c.circle(wx + ww / 2, wy + wh + 10 * u, D / 2, '#fbfaf7', 'Clock', { stroke: { c: mix(wall, '#000000', 0.4), w: 0.5 * u } });
  c.path(wx + ww / 2 - D / 2, wy + wh + 10 * u - D / 2, D, D, ticks(D, 0.25 * u, 0.9 * u) + hand(D, 290, D * 0.26, 0.4 * u) + hand(D, 50, D * 0.36, 0.25 * u), '#333333', 'Clock hands');
  tag(c, k, wall, { x: W * 0.26, align: 'left' });
  autoAnim(c, { drift: /Plant leaves|Cloud/, still: /Floor|Skirting|Shelf unit/ });
}

/* 2. Podcast studio — foam panels at both edges, neon sign, warm lamp glow */
export function v5Studio(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const wall = k.labels?.bg ?? (pal.dark ? pal.bg : '#1d1b22');
  c.bg(rad(0.5, 0.45, 0.75, mix(wall, '#ffffff', 0.08), wall));
  const foam = (x: number, name: string) => {
    let d = '';
    const s = 5.6 * u;
    for (let i = 0; i < 3; i++) for (let j = 0; j < 8; j++) d += rr(x + i * (s + 0.8 * u), H * 0.12 + j * (s + 0.8 * u), s, s, 0.8 * u);
    c.path(0, 0, W, H, d, mix(wall, pal.accent, 0.35), name);
  };
  foam(3 * u, 'Foam left');
  foam(W - 3 * u - 3 * 6.4 * u + 0.8 * u, 'Foam right');
  const neon = pick(wall, [mix(pal.accent2, '#ffffff', 0.25), '#ff7ad9'], 4.5);
  const sign = T(c, k.head ?? 'On Air', { x: W * 0.15, y: H * 0.07, w: W * 0.28, size: 6 * u, name: 'Neon sign', face: hf(c, k.labels?.hf, 'pacifico'), color: neon, maxLines: 1, extra: { glow: { c: neon, blur: 2.2 * u } } });
  void sign;
  c.circle(W * 0.83, H * 0.32, 18 * u, rad(0.5, 0.5, 0.5, withAlpha('#ffcc80', 0.5), withAlpha('#ffcc80', 0)), 'Lamp glow');
  c.path(W * 0.8, H * 0.3, 7 * u, 5 * u, `M${1 * u} ${5 * u}L0 0H${7 * u}L${6 * u} ${5 * u}Z`, mix('#ffcc80', '#a86b2d', 0.4), 'Lamp shade');
  c.rect(W * 0.835 - 0.3 * u, H * 0.3 + 5 * u, 0.6 * u, H * 0.42, mix(wall, '#000000', 0.4), 'Lamp stand');
  c.rect(0, H * 0.9, W, H * 0.1, mix(wall, '#000000', 0.35), 'Desk edge');
  tag(c, k, wall, { x: W * 0.15, align: 'left' });
  for (const o of c.page.objects) if (o.name === 'Brand mark' || o.name === 'Name' || o.name === 'Role' || o.name === 'Brand') o.y += H * 0.84 - 4 * u;
  autoAnim(c, { drift: /Lamp glow/, pulse: /^$/, still: /Desk edge/ });
  for (const o of c.page.objects) if (o.name === 'Neon sign' && o.anim) o.anim.emphasis = { type: 'neon', ms: 2600, loop: true };
}

/* 3. Soft gradient — big blurred colour glows in the corners, quiet centre */
export function v5Gradient(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = k.labels?.bg ?? pal.bg, a = k.labels?.a ?? pal.accent, b = k.labels?.b ?? pal.accent2;
  c.bg(lin(135, bg, mix(bg, pal.bg2, 0.6)));
  c.circle(0, 0, W * 0.3, rad(0.5, 0.5, 0.5, withAlpha(a, 0.6), withAlpha(a, 0)), 'Glow top left');
  c.circle(W, H, W * 0.34, rad(0.5, 0.5, 0.5, withAlpha(b, 0.65), withAlpha(b, 0)), 'Glow bottom right');
  c.circle(W * 0.95, H * 0.05, W * 0.16, rad(0.5, 0.5, 0.5, withAlpha(mix(a, b, 0.5), 0.45), withAlpha(b, 0)), 'Glow top right');
  c.path(0, 0, W, H, scatter(W, H, 90, 0.08 * u, 0.2 * u, c.r, { x: W * 0.25, y: 0, w: W * 0.5, h: H }), withAlpha(ink(c, bg), 0.18), 'Grain');
  tag(c, k, bg);
  autoAnim(c, { drift: /^Glow/ });
}

/* 4. Brand wall — brand colour, stripe band at the left edge, logo + tagline in the corners */
export function v5Brand(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = k.labels?.bg ?? pal.accent;
  const fg = pick(bg, [pal.onAccent, '#ffffff', '#15130f']);
  c.bg(lin(160, bg, mix(bg, '#000000', 0.12)));
  let st = '';
  for (let i = 0; i < 9; i++) st += poly([[i * 3.4 * u, H], [i * 3.4 * u + H * 0.35, 0], [i * 3.4 * u + H * 0.35 + 1.4 * u, 0], [i * 3.4 * u + 1.4 * u, H]]);
  c.path(-H * 0.35, 0, W * 0.3, H, st, withAlpha(fg, 0.1), 'Stripe band');
  c.path(W - W * 0.22, H - W * 0.22, W * 0.22, W * 0.22, quarterD(W * 0.22, 'br'), withAlpha(fg, 0.08), 'Corner arc');
  const s = 7 * u;
  c.path(W - 5 * u - s, 5 * u, s, s, markD(s, Number(k.labels?.mark ?? 1)), fg, 'Logo mark');
  line1(c, k.brand, W * 0.5, 5 * u + s + 1.6 * u, W * 0.5 - 5 * u, 3.6, fg, 'Brand', { face: hf(c, k.labels?.hf), align: 'right' });
  line1(c, k.head, W * 0.55, H - 9 * u, W * 0.45 - 5 * u, 2.8, fg, 'Tagline', { face: lab(c), align: 'right' });
  if (k.name) { line1(c, k.name, 5 * u, 5 * u, W * 0.3, 3, fg, 'Name', { face: c.fp.head }); line1(c, k.role, 5 * u, 9.2 * u, W * 0.3, 2.3, fg, 'Role'); }
  autoAnim(c, { drift: /Corner arc/, pulse: /Logo mark/ });
}

/* 5. Photo with vignette — CC0 interior / nature photo, darkened edges, frosted name chip */
export function v5Photo(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.dark ? pal.bg : '#2a2a2a');
  const p = c.photoBg(0, 0, W, H, k.labels?.photo);
  if (p) (p as { filters?: object }).filters = { blur: Number(k.labels?.blur ?? 0.15), brightness: -0.04 };
  else frame(c, 0, 0, W, H, 'rect', 'none', { name: 'Background frame' });
  c.rect(0, 0, W, H, rad(0.5, 0.5, 0.75, withAlpha('#000000', 0), withAlpha('#000000', 0.45)), 'Vignette');
  c.circle(W * 0.9, H * 0.1, W * 0.18, rad(0.5, 0.5, 0.5, withAlpha('#fff2cc', 0.35), withAlpha('#fff2cc', 0)), 'Light glow');
  if (k.name || k.brand) {
    const cw = W * 0.24;
    const chip = c.rect(W - 4 * u - cw, 4 * u, cw, 10 * u, withAlpha('#111111', 0.6), 'Name chip', { radius: 1.6 * u });
    let y = 6.2 * u;
    const b = line1(c, k.brand, W - 2 * u - cw, y, cw - 4 * u, 2.3, '#ffffff', 'Brand', { face: lab(c) });
    if (b) y = b.y + b.h + 0.8 * u;
    const n = line1(c, k.name, W - 2 * u - cw, y, cw - 4 * u, 3.2, '#ffffff', 'Name', { face: hf(c, k.labels?.hf) });
    if (n) y = n.y + n.h + 0.4 * u;
    const r = line1(c, k.role, W - 2 * u - cw, y, cw - 4 * u, 2.3, '#ffffff', 'Role');
    if (r) y = r.y + r.h;
    chip.h = Math.round(y - 4 * u + 2.2 * u);
  }
  autoAnim(c, { drift: /Light glow/, still: /Vignette/ });
  if (p) an(p, E('fade', 0, 900));
}

/* 6. Window view — a big window on the left with a landscape, calm wall to the right, plant at the far edge */
export function v5Window(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const wall = k.labels?.bg ?? (pal.dark ? mix(pal.bg, '#ffffff', 0.05) : pal.bg);
  c.bg(lin(90, mix(wall, '#ffffff', 0.08), wall));
  const night = !!k.labels?.night;
  const wx = 4 * u, wy = H * 0.08, ww = W * 0.26, wh = H * 0.72;
  const sky0 = night ? '#14213d' : mix(pal.accent2, '#a7d8ff', 0.5), sky1 = night ? '#3a3f73' : '#fdf1dc';
  c.rect(wx, wy, ww, wh, lin(180, sky0, sky1), 'Window sky');
  if (night) c.path(wx, wy, ww, wh * 0.5, scatter(ww, wh * 0.5, 30, 0.12 * u, 0.3 * u, c.r), withAlpha('#ffffff', 0.85), 'Stars');
  c.circle(wx + ww * 0.68, wy + wh * 0.3, 4.5 * u, night ? '#fff3c4' : mix('#ffd166', '#ffffff', 0.2), night ? 'Moon' : 'Sun', { shadow: { c: withAlpha('#ffe6a0', 0.7), x: 0, y: 0, blur: 5 * u } });
  c.path(wx, wy + wh * 0.5, ww, wh * 0.5, ridge(ww, wh * 0.5, c.r, 3, 0.5, true), night ? '#28305a' : mix('#6d8fb3', sky1, 0.25), 'Far mountains');
  c.path(wx, wy + wh * 0.62, ww, wh * 0.38, ridge(ww, wh * 0.38, c.r, 5, 0.35, true), night ? '#1b2142' : mix('#4f8a63', sky1, 0.15), 'Near hills');
  c.path(wx, wy, ww, wh, windowD(ww, wh, 1.4 * u), mix(wall, '#ffffff', 0.6), 'Window frame');
  c.rect(wx - 1.5 * u, wy + wh, ww + 3 * u, 2 * u, mix(wall, '#000000', 0.12), 'Window sill');
  c.rect(wx + ww + 2 * u, wy - 1 * u, 3 * u, wh + 2 * u, withAlpha(mix(pal.accent, wall, 0.4), 0.85), 'Curtain', { radius: 1.5 * u });
  const [pot, lv] = plantD(16 * u, 34 * u, 8);
  c.path(W - 20 * u, H - 36 * u, 16 * u, 34 * u, lv, mix('#2f7a52', wall, 0.15), 'Plant leaves');
  c.path(W - 20 * u, H - 36 * u, 16 * u, 34 * u, pot, mix(pal.accent, '#000000', 0.1), 'Plant pot');
  c.rect(0, H * 0.94, W, H * 0.06, mix(wall, '#000000', 0.1), 'Floor');
  tag(c, k, wall);
  autoAnim(c, { drift: /Plant leaves|^Sun$|^Moon$/, still: /Floor/ });
}

/* 7. Geometric corners — arcs, rings, dot grids and small shapes clustered in two corners */
export function v5Geo(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = k.labels?.bg ?? pal.bg;
  c.bg(bg);
  const a = k.labels?.a ?? pal.accent, b = k.labels?.b ?? pal.accent2, inkc = ink(c, bg);
  const S = H * 0.5;
  c.path(-S * 0.3, -S * 0.3, S, S, arcBand(S, 5 * u, 90, 180), a, 'Arc top left');
  c.circle(S * 0.42, S * 0.18, 4 * u, b, 'Dot top left');
  c.path(2 * u, S * 0.6, 14 * u, 10 * u, dots(14 * u, 10 * u, 5, 4, 0.5 * u), withAlpha(inkc, 0.35), 'Dot grid top left');
  c.path(W - S * 0.7, H - S * 0.7, S, S, rings(S, 4, 1 * u), withAlpha(a, 0.5), 'Rings bottom right');
  c.path(W - S * 0.46, H - S * 0.46, S * 0.46, S * 0.46, quarterD(S * 0.46, 'br'), b, 'Quarter bottom right');
  c.path(W - 26 * u, H * 0.42, 6 * u, 6 * u, twinkle(6 * u), a, 'Sparkle');
  c.path(W * 0.2, H - 10 * u, 6 * u, 6 * u, poly([[0, 6 * u], [3 * u, 0], [6 * u, 6 * u]]), withAlpha(a, 0.8), 'Triangle');
  c.path(W - 14 * u, H * 0.3, 6 * u, 6 * u, `M${3 * u} 0V${6 * u}M0 ${3 * u}H${6 * u}`, { t: 'none' }, 'Plus', { stroke: { c: inkc, w: 0.6 * u, cap: 'round' } });
  tag(c, k, bg, { x: W - 4 * u - W * 0.24 - 10 * u });
  autoAnim(c, { drift: /Rings|Arc top left/ });
  for (const o of c.page.objects) if ((o.name === 'Sparkle' || o.name === 'Plus') && o.anim) o.anim.emphasis = { type: 'spin', ms: 9000, loop: true };
}

/* 8. Illustrated hills — sky gradient, layered hills along the bottom, sun, drifting clouds, birds */
export function v5Hills(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const dusk = !!k.labels?.dusk;
  const s0 = k.labels?.bg ?? (dusk ? '#3b2a5c' : '#bfe3f7'), s1 = dusk ? '#f7a072' : '#fff4dc';
  c.bg(lin(180, s0, s1));
  c.circle(W * 0.86, H * 0.2, 6 * u, dusk ? '#ffd27a' : '#ffe08a', 'Sun', { shadow: { c: withAlpha('#ffe08a', 0.8), x: 0, y: 0, blur: 8 * u } });
  const cl = (x: number, y: number, w: number, n: string) => c.path(x, y, w, w * 0.38, blob(w, w * 0.38, c.r, 7, 0.12), withAlpha('#ffffff', dusk ? 0.55 : 0.9), n);
  cl(W * 0.04, H * 0.12, 16 * u, 'Cloud 1');
  cl(W * 0.68, H * 0.08, 12 * u, 'Cloud 2');
  const g = pal.accent2;
  const cols = dusk ? ['#7a4f7d', '#5a3b66', '#3b2a4c'] : [mix('#9cc9a0', g, 0.15), mix('#6fae7c', g, 0.1), mix('#4a8a5f', g, 0.05)];
  c.path(0, H * 0.62, W, H * 0.38, waveFill(W, H * 0.38, 0.35, 3 * u, 1.3, 0.4), cols[0]!, 'Hills far');
  c.path(0, H * 0.7, W, H * 0.3, waveFill(W, H * 0.3, 0.4, 4 * u, 0.9, 2), cols[1]!, 'Hills mid');
  c.path(0, H * 0.8, W, H * 0.2, waveFill(W, H * 0.2, 0.45, 3 * u, 1.6, 1), cols[2]!, 'Hills near');
  let bd = '';
  for (let i = 0; i < 3; i++) { const bx = W * 0.12 + i * 3 * u, by = H * 0.32 + (i % 2) * 1.5 * u; bd += `M${bx} ${by}Q${bx + 1 * u} ${by - 1 * u} ${bx + 2 * u} ${by}Q${bx + 3 * u} ${by - 1 * u} ${bx + 4 * u} ${by}`; }
  c.path(0, 0, W, H, bd, { t: 'none' }, 'Birds', { stroke: { c: dusk ? '#2b1d3b' : '#3a4a5a', w: 0.35 * u, cap: 'round' } });
  tag(c, k, s0, { x: 4 * u, align: 'left' });
  autoAnim(c, { drift: /^Sun$|^Cloud/ });
  for (const o of c.page.objects) if (/^Cloud/.test(o.name ?? '') && o.anim?.enter) o.anim.enter.type = 'pan';
}

