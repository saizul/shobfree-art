/**
 * W5-P LinkedIn banners (1584 × 396, u = 3.96 px, min text 14 px) and X headers (1500 × 500, u = 5 px).
 * Text stays right of the profile-photo corner (bottom-left ~30 %); that corner only carries decoration.
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import * as K from './w5p-kit.ts';

const { lin, rad, mix, withAlpha } = K;

/* ================= LinkedIn ================= */

/* L1. Skills: concentric quarter arcs in the photo corner, name/role block and a row of skill chips. */
export function p5LiSkills(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const cols = [pal.accent, pal.accent2, mix(pal.accent, pal.bg, 0.5), pal.deco];
  cols.forEach((col, i) => { const r = H * (1.3 - i * 0.26); c.path(-r, H - r, 2 * r, 2 * r, K.ringD(r, r, r, H * 0.13), col, `Arc ${i + 1}`); });
  const x0 = W * 0.33, w = W * 0.62;
  const b = K.block(c, k, x0, H * 0.12, w, H * 0.62, { ink: pal.ink, muted: pal.muted, accent: K.read(pal.accent, pal.bg, 3.1), face: K.hf(k, 'sora', 800), size: 15 * u, lines: 1, anchor: 'bottom' });
  if (k.items?.length) K.chipRow(c, k.items, x0, b.bottom + 4 * u, c.minFont, pal.surface === pal.bg ? pal.bg2 : pal.surface, pal.ink, x0 + w, { name: 'Skill', stroke: { c: withAlpha(pal.ink, 0.12), w: 0.4 * u } });
}

/* L2. Stats: tagline block plus three big figures with labels and hairline dividers. */
export function p5LiStats(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(lin(90, pal.bg, pal.bg2));
  c.path(0, 0, W * 0.3, H, K.gridD(W * 0.3, H, 9 * u, 0.25 * u), withAlpha(pal.accent, 0.25), 'Corner grid');
  const x0 = W * 0.33, sx = W * 0.63;
  K.block(c, k, x0, H * 0.1, sx - x0 - 6 * u, H * 0.9, { ink: pal.ink, muted: pal.muted, accent: K.read(pal.accent, pal.bg, 3.1), face: K.hf(k, 'manrope', 800), size: 13 * u, lines: 2 });
  const stats = (k.stats ?? []).slice(0, 3), n = stats.length || 1, cw = (W * 0.96 - sx) / n;
  stats.forEach((st, i) => {
    const x = sx + i * cw;
    if (i) c.rect(x, H * 0.24, 0.35 * u, H * 0.52, withAlpha(pal.ink, 0.2), 'Divider');
    const v = K.tx(c, st.v, x + 2 * u, 0, cw - 4 * u, 22 * u, K.read(pal.accent, [pal.bg, pal.bg2], 3.1), { name: 'Figure', face: K.hf(k, 'anton', 400), align: 'center', lines: 1, lineH: 1 });
    K.vc(v, H * 0.43);
    K.tx(c, st.l, x + 2 * u, v.y + v.h + 1.5 * u, cw - 4 * u, c.minFont, pal.muted, { name: 'Figure label', role: 'label', align: 'center', lines: 1 });
  });
}

/* L3. Photo slice: photo on the right with a slanted edge, accent sliver, text block in the middle. */
export function p5LiPhoto(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const px = W * 0.6;
  K.bgPhoto(c, px, 0, W - px, H, K.lab(k, 'photo'), [pal.accent2, pal.accent], { mask: 'M0.18 0L1 0L1 1L0 1Z' });
  c.path(px - 4 * u, 0, (W - px) * 0.18 + 8 * u, H, K.poly([[(W - px) * 0.18 + 4 * u, 0], [(W - px) * 0.18 + 8 * u, 0], [4 * u, H], [0, H]]), pal.accent, 'Accent sliver');
  c.path(0, 0, W * 0.3, H, K.dotsD(W * 0.3, H, 6 * u, 0.7 * u), withAlpha(pal.accent, 0.2), 'Dots');
  const x0 = W * 0.33;
  K.block(c, k, x0, H * 0.12, px - x0 - 2 * u, H * 0.88, { ink: pal.ink, muted: pal.muted, accent: K.read(pal.accent, pal.bg, 3.1), face: K.hf(k, 'dm-serif-display', 400), size: 14 * u, lines: 2, meta: K.meta(k, 2) });
}

/* L4. Hiring: colour band, big "we're hiring" line, role chips, arrow + careers link. */
export function p5LiHiring(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const band = pal.accent, on = pal.onAccent;
  c.bg(band);
  c.path(0, 0, W, H, K.stripesD(W, H, 10 * u, 2.4 * u, 1), withAlpha(on, 0.06), 'Stripes');
  c.circle(W * 0.12, H * 1.05, H * 0.75, withAlpha(on, 0.1), 'Corner disc');
  const x0 = W * 0.33, w = W * 0.62;
  const b = K.block(c, k, x0, H * 0.1, w, H * 0.58, { ink: on, muted: on, accent: K.read(pal.accent2, band, 3.1), face: K.hf(k, 'archivo-black', 400), size: 22 * u, lines: 1, anchor: 'bottom', noSub: true });
  const r = K.chipRow(c, k.items ?? [], x0, b.bottom + 4 * u, c.minFont, on, band, x0 + w * 0.72, { name: 'Role' });
  if (k.web) {
    const ax = Math.max(r.right + 2 * u, x0 + w * 0.72);
    c.path(ax, b.bottom + 4.6 * u, 9 * u, 7 * u, K.arrowD(9 * u, 7 * u, 0.36), on, 'Arrow');
    K.tx(c, k.web, ax + 11 * u, b.bottom + 5 * u, x0 + w - ax - 11 * u, c.minFont, on, { name: 'Careers link', lines: 1, weight: 700 });
  }
}

/* L5. Career path: name line on top, a timeline with milestone dots, years and roles. */
export function p5LiPath(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.dark ? pal.bg : pal.surface === pal.bg ? pal.bg : pal.bg);
  c.rect(0, 0, W * 0.3, H, pal.bg2, 'Corner panel');
  c.path(0, 0, W * 0.3, H, K.chevronsD(W * 0.3, H, 5, 3 * u), withAlpha(pal.accent, 0.15), 'Chevrons');
  const x0 = W * 0.33, w = W * 0.62;
  const b = K.block(c, k, x0, H * 0.08, w, H * 0.5, { ink: pal.ink, muted: pal.muted, accent: K.read(pal.accent, pal.bg, 3.1), face: K.hf(k, 'space-grotesk', 700), size: 13 * u, lines: 1, anchor: 'bottom', noSub: true });
  const steps = (k.items ?? []).slice(0, 4).map((s) => s.split(':'));
  const n = steps.length || 1, ly = Math.max(b.bottom + 9 * u, H * 0.62), sw = w / n;
  c.rect(x0, ly - 0.3 * u, w, 0.6 * u, withAlpha(pal.ink, 0.25), 'Timeline');
  c.rect(x0, ly - 0.3 * u, sw * (n - 0.5), 0.6 * u, pal.accent, 'Timeline progress');
  steps.forEach(([yr, role], i) => {
    const cx = x0 + sw * i + 2 * u;
    c.circle(cx, ly, 2.2 * u, i === n - 1 ? pal.accent : pal.bg, 'Milestone', { stroke: { c: pal.accent, w: 0.6 * u } });
    K.tx(c, yr, cx - 2 * u, ly - 3.6 * u - c.minFont * 1.25, sw - 3 * u, c.minFont, K.read(pal.accent, pal.bg, 4.6), { name: 'Year', role: 'label', lines: 1 });
    K.tx(c, role, cx - 2 * u, ly + 3.4 * u, sw - 3 * u, c.minFont, pal.ink, { name: 'Milestone role', lines: 1, weight: 700 });
  });
}

/* ================= X (Twitter) ================= */

/* X1. Kinetic ticker: tilted rows of repeated outlined words behind a solid name card. */
export function p5XTicker(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = pal.dark ? pal.bg : pal.accent;
  c.bg(bg);
  const word = K.lab(k, 'word', 'CREATE');
  for (let i = 0; i < 5; i++) {
    const t = K.tx(c, Array.from({ length: 12 }, () => word).join('  '), -10 * u, i * H * 0.22 - 4 * u, W + 20 * u, 15 * u, K.ink(bg), { name: 'Ticker row', face: K.faceOf('anton', 400), lines: 1, lineH: 1, upper: true });
    t.rot = -6; t.hollow = true; t.stroke = { c: withAlpha(K.ink(bg), i % 2 ? 0.35 : 0.6), w: 0.25 * u }; t.x += (i % 2) * -18 * u;
    c.overlapOk.add(t.id);
  }
  const card = pal.dark ? pal.surface : '#ffffff';
  const cx0 = W * 0.33, cw = W * 0.6, cy0 = H * 0.16, ch = H * 0.68;
  c.rect(cx0, cy0, cw, ch, card, 'Name card', { radius: 2.4 * u, shadow: K.hard(withAlpha('#000000', 0.85), 1.4 * u) });
  K.block(c, k, cx0 + 6 * u, cy0 + 3 * u, cw - 12 * u, cy0 + ch - 3 * u, { ink: K.ink(card, pal.ink), muted: K.ink(card, pal.muted), accent: K.read(pal.accent, card, 3.1), face: K.hf(k, 'archivo-black', 400), size: 11 * u, lines: 2, meta: K.meta(k, 2) });
}

/* X2. Orbs: soft colour orbs (radial fades) behind a frosted glass card. */
export function p5XOrbs(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const base = K.lab(k, 'bg', pal.bg);
  c.bg(base);
  const orbs: [number, number, number, string][] = [[0.15, 0.3, 0.5, K.lab(k, 'o1', pal.accent)], [0.55, 0.9, 0.45, K.lab(k, 'o2', pal.accent2)], [0.9, 0.2, 0.42, K.lab(k, 'o3', mix(pal.accent, pal.accent2, 0.5))], [0.38, 0.05, 0.3, K.lab(k, 'o4', pal.accent2)]];
  for (const [fx, fy, fr, col] of orbs) { const r = W * fr; c.ellipse(W * fx - r, H * fy - r, 2 * r, 2 * r, rad(0.5, 0.5, 0.5, withAlpha(col, 0.85), withAlpha(col, 0)), 'Orb'); }
  const glass = pal.dark ? withAlpha('#0b0b14', 0.55) : withAlpha('#ffffff', 0.62);
  const gx = W * 0.33, gw = W * 0.6, gy = H * 0.18, gh = H * 0.64;
  c.rect(gx, gy, gw, gh, glass, 'Glass card', { radius: 4 * u, stroke: { c: withAlpha('#ffffff', 0.6), w: 0.3 * u } });
  const solid = pal.dark ? '#16161f' : '#ffffff';
  K.block(c, k, gx + 6 * u, gy + 3 * u, gw - 12 * u, gy + gh - 3 * u, { ink: K.ink(solid, pal.ink), muted: K.ink(solid, pal.muted), accent: K.read(pal.accent, solid, 3.6), face: K.hf(k, 'outfit', 900), size: 11 * u, lines: 2, meta: K.meta(k, 2) });
}

/* X3. Newsletter: open envelope with a letter rising, subscribe button, name block. */
export function p5XLetter(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  c.path(0, 0, W, H, K.dotsD(W, H, 5 * u, 0.4 * u), withAlpha(pal.ink, 0.08), 'Dots');
  const ew = W * 0.2, eh = ew * 0.62, ex = W * 0.76, ey = H * 0.5;
  c.rect(ex + ew * 0.08, ey - eh * 0.55, ew * 0.84, eh * 0.95, '#ffffff', 'Letter', { stroke: { c: withAlpha(pal.ink, 0.15), w: 0.3 * u }, rot: -3 });
  for (let i = 0; i < 4; i++) c.rect(ex + ew * 0.16, ey - eh * 0.4 + i * 3 * u, ew * (i === 3 ? 0.4 : 0.66), 1 * u, withAlpha(pal.ink, 0.18), 'Letter line', { rot: -3 });
  c.rect(ex, ey, ew, eh, pal.accent, 'Envelope');
  c.path(ex, ey, ew, eh * 0.6, K.poly([[0, 0], [ew / 2, eh * 0.55], [ew, 0], [ew, eh * 0.6], [0, eh * 0.6]]), mix(pal.accent, '#000000', 0.15), 'Envelope fold', { flipY: true });
  c.path(ex - 6 * u, ey - eh * 0.9, 5 * u, 5 * u, K.sparkD(5 * u), pal.accent2, 'Sparkle');
  c.path(ex + ew + 1 * u, ey - eh * 0.2, 3.6 * u, 3.6 * u, K.sparkD(3.6 * u), pal.accent2, 'Sparkle');
  const x0 = W * 0.31;
  K.block(c, k, x0, H * 0.12, ex - x0 - 6 * u, H * 0.88, { ink: pal.ink, muted: pal.muted, accent: K.read(pal.accent, pal.bg, 3.1), face: K.hf(k, 'playfair-display', 900), size: 14 * u, lines: 2, cta: [pal.ink, K.ink(pal.ink)], kickerBg: [pal.accent, pal.onAccent] });
}

/* X4. Blueprint: navy grid, dimension lines with ticks and measurements, monospace name. */
export function p5XBlueprint(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bp = K.lab(k, 'bg', '#123a6b'), line = K.lab(k, 'line', '#cfe3ff');
  c.bg(bp);
  c.path(0, 0, W, H, K.gridD(W, H, 5 * u, 0.12 * u), withAlpha(line, 0.14), 'Fine grid');
  c.path(0, 0, W, H, K.gridD(W, H, 25 * u, 0.25 * u), withAlpha(line, 0.22), 'Grid');
  // drawn part: a gear-like ring and a box with dimension lines on the right
  const R = H * 0.3, cx = W * 0.86, cy = H * 0.48;
  c.path(cx - R, cy - R, 2 * R, 2 * R, K.ringD(R, R, R, 0.35 * u) + K.ringD(R, R, R * 0.55, 0.35 * u) + K.thick([[0, R], [2 * R, R]], 0.2 * u, false) + K.thick([[R, 0], [R, 2 * R]], 0.2 * u, false), withAlpha(line, 0.8), 'Drawing');
  c.path(cx - R, cy + R + 3 * u, 2 * R, 3 * u, K.thick([[0, 1.5 * u], [2 * R, 1.5 * u]], 0.25 * u, false) + K.thick([[0, 0], [0, 3 * u]], 0.25 * u, false) + K.thick([[2 * R, 0], [2 * R, 3 * u]], 0.25 * u, false), line, 'Dimension line');
  const dim = K.tx(c, K.lab(k, 'dim', 'Ø 300'), cx - R, 0, 2 * R, c.minFont, line, { name: 'Dimension', face: K.faceOf('ibm-plex-mono', 500), align: 'center', lines: 1 });
  dim.y = cy + R + 5 * u; if (dim.y + dim.h > H - 1 * u) dim.y = cy - R - dim.h - 2 * u;
  const x0 = W * 0.31;
  const mono = K.faceOf('ibm-plex-mono', 700);
  K.block(c, k, x0, H * 0.12, cx - R - x0 - 8 * u, H * 0.88, { ink: '#ffffff', muted: line, accent: K.read('#ffd23f', bp, 3.1), face: K.hf(k, 'space-grotesk', 700), size: 11 * u, lines: 2, meta: K.meta(k, 2), ctaFace: mono });
}

/* X5. Stripes: bold vertical colour bars of varying width on the right, round sticker, name block. */
export function p5XStripes(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const cols = K.lines(K.lab(k, 'bars', '')).length ? K.lines(K.lab(k, 'bars', '')) : [pal.accent, pal.accent2, pal.ink, mix(pal.accent, pal.bg, 0.4), pal.accent];
  const ws = [0.06, 0.035, 0.05, 0.025, 0.07];
  let x = W * 0.66;
  cols.forEach((col, i) => { const w = W * (ws[i % ws.length]!); c.rect(x, 0, w, H, col, `Bar ${i + 1}`); x += w; });
  c.rect(x, 0, W - x, H, cols[0]!, 'Bar end');
  const r = H * 0.2, sx = W * 0.75, sy = H * 0.68;
  const st = pal.dark ? '#ffffff' : pal.bg;
  c.circle(sx, sy, r, st, 'Sticker', { shadow: K.soft(c, 0.25, 2) });
  const t = K.tx(c, K.lab(k, 'sticker', 'Say hi'), sx - r * 0.8, 0, r * 1.6, 6.5 * u, K.ink(st, pal.ink), { name: 'Sticker text', face: K.faceOf('caveat', 700), align: 'center', lines: 2, lineH: 0.95 });
  K.vc(t, sy); t.rot = -8;
  const x0 = W * 0.31;
  K.block(c, k, x0, H * 0.12, W * 0.66 - x0 - 5 * u, H * 0.88, { ink: pal.ink, muted: pal.muted, accent: K.read(pal.accent, pal.bg, 3.1), face: K.hf(k, 'poppins', 900), size: 11 * u, lines: 2, meta: K.meta(k, 2) });
}
