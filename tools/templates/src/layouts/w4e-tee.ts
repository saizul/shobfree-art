/** W4-E T-shirt prints (12 x 16 in, 300 dpi). Six original compositions; all art is our own geometry or icons. */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import { shadow } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { pill } from './common.ts';
import { L, arcText, bannerD, dk, laurel, lin, lt, parts, pp, ringD, shieldPts, polyRing, vc, withAlpha, word, ellPts, circ, rrect, type Pt } from './w4e-kit.ts';

/** Landscape in a circle window (sky, sun, layered mountains, lake), curved title above, caption below. */
export function e4TeeMountain(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const R = 34 * u, cx = W / 2, cy = H * 0.47, x = cx - R, y = cy - R, s = 2 * R;
  const m = { mask: { frame: 'circle' } };
  c.rect(x, y, s, s, lin(180, lt(pal.accent2, 0.35), pal.accent2), 'Sky', m);
  c.circle(cx + R * 0.28, cy - R * 0.12, R * 0.2, lt(pal.accent2, 0.75), 'Sun');
  const ridge = (base: number, amp: number, seed: number): Pt[] => {
    const pts: Pt[] = [[0, s]];
    for (let i = 0; i <= 12; i++) { const t = i / 12; pts.push([t * s, base - Math.abs(Math.sin(t * Math.PI * (2 + seed) + seed)) * amp - (i % 3 === 1 ? amp * 0.25 : 0)]); }
    pts.push([s, s]);
    return pts;
  };
  c.path(x, y, s, s, pp(ridge(s * 0.62, s * 0.22, 0.6)), lt(pal.accent, 0.35), 'Far mountains', m);
  c.path(x, y, s, s, pp(ridge(s * 0.74, s * 0.18, 1.3)), pal.accent, 'Mountains', m);
  c.path(x, y, s, s, pp(ridge(s * 0.86, s * 0.08, 2.1)), dk(pal.accent, 0.35), 'Foothills', m);
  c.rect(x, y + s * 0.86, s, s * 0.14, withAlpha(lt(pal.accent2, 0.4), 0.9), 'Lake', m);
  for (let i = 0; i < 3; i++) c.rect(x + s * (0.3 + i * 0.12), y + s * (0.9 + i * 0.025), s * 0.12, s * 0.008, withAlpha('#ffffff', 0.7), 'Ripple');
  c.path(x - 1.4 * u, y - 1.4 * u, s + 2.8 * u, s + 2.8 * u, ringD(R + 1.4 * u, R + 1.4 * u, R + 1.4 * u, 1.4 * u), pal.ink, 'Ring');
  arcText(c, k.head ?? '', { cx, cy, R: R + 5 * u, top: true, size: 7 * u, color: pal.ink, role: 'head', maxDeg: 120, ls: 0.06, name: 'Title (curved)' });
  c.fitStack(() => [
    k.sub ? word(c, k.sub, { cx, y: 0, w: W - 20 * u, size: 4 * u, role: 'label', color: pal.ink, name: 'Caption' }) : null,
    k.note ? word(c, k.note, { cx, y: 0, w: W - 24 * u, size: 2.8 * u, role: 'label', color: pal.muted, name: 'Coordinates' }) : null,
  ], { y0: cy + R + 6 * u, y1: H - 8 * u, gap: () => 2 * u, anchor: 'top' });
}

/** Minimal slogan: small icon, big left-aligned slogan with a marker underline, caption. */
export function e4TeeSlogan(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const M = 14 * u, w = W - 2 * M;
  const lines = parts(k.head ?? 'Stay|curious');
  const hl = Number(L(k, 'hl', String(lines.length - 1)));
  let objs: Obj[] = [];
  c.fitStack((s) => {
    objs = [];
    const out: (Obj | Obj[])[] = [];
    if (k.icon) out.push(c.icon(k.icon, M, 0, 12 * u, pal.accent, 'Icon'));
    lines.forEach((ln, i) => {
      const on = i === hl;
      const t = c.hug(word(c, ln, { x: on ? M + 2 * u : M, y: 0, w: on ? w - 4 * u : w, size: 18 * u * s, color: on ? pal.onAccent : pal.ink, align: 'left', lineH: 0.98, name: `Slogan ${i + 1}`, ...(on ? { extra: { bgBox: { c: pal.accent, pad: 2 * u, radius: 0.6 * u } } } : {}) }), 0);
      out.push(t);
    });
    if (k.sub) out.push(word(c, k.sub, { x: M, y: 0, w, size: 3.4 * u, role: 'label', color: pal.muted, align: 'left', name: 'Caption' }));
    return out;
  }, { y0: 18 * u, y1: H - 18 * u, gap: (s) => [3 * u * s, ...lines.slice(1).map(() => 0.6 * u * s), 4 * u * s].slice(k.icon ? 0 : 1), anchor: 'middle' });
  void objs;
}

/** Event / tour back print: big title, list of dates and places in rows, footer brand. */
export function e4TeeTour(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const M = 12 * u, w = W - 2 * M;
  const top = c.fitStack((s) => [
    k.kicker ? word(c, k.kicker, { cx: W / 2, y: 0, w, size: 4 * u, role: 'label', color: pal.accent, name: 'Kicker' }) : null,
    word(c, k.head ?? '', { cx: W / 2, y: 0, w, size: 15 * u * s, color: pal.ink, lines: 2, lineH: 0.95, name: 'Title' }),
  ], { y0: 10 * u, y1: 44 * u, gap: () => 2 * u, anchor: 'bottom' });
  c.rect(M, top.bottom + 4 * u, w, 0.8 * u, pal.ink, 'Rule');
  const rows = (k.items ?? []).map(parts);
  const rh = Math.min(9.5 * u, (H - top.bottom - 34 * u) / Math.max(1, rows.length));
  rows.forEach(([d, p], i) => {
    const y = top.bottom + 8 * u + i * rh;
    c.text(d ?? '', { x: M, y, w: w * 0.34, size: 4.6 * u, role: 'label', name: 'Date', color: pal.accent, maxLines: 1 });
    c.text(p ?? '', { x: M + w * 0.36, y, w: w * 0.64, size: 4.6 * u, role: 'head', name: 'Place', color: pal.ink, align: 'right', maxLines: 1 });
    c.rect(M, y + rh - 1.6 * u, w, 0.2 * u, withAlpha(pal.ink, 0.35), 'Row rule');
  });
  const by = H - 20 * u;
  c.rect(M, by, w, 0.8 * u, pal.ink, 'Rule bottom');
  if (k.brand) word(c, k.brand, { cx: W / 2, y: by + 4 * u, w, size: 4.6 * u, color: pal.ink, name: 'Brand' });
  if (k.sub) word(c, k.sub, { cx: W / 2, y: by + 10.5 * u, w, size: 2.8 * u, role: 'label', color: pal.muted, name: 'Caption' });
}

/** Stitched patch: rounded badge with dashed stitch line, label, big name, icon, bottom tab. */
export function e4TeePatch(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const pw = 78 * u, ph = 62 * u, px = (W - pw) / 2, py = (H - ph) / 2 - 4 * u;
  c.rect(px, py, pw, ph, pal.accent, 'Patch', { radius: 10 * u, shadow: shadow(withAlpha('#000000', 0.18), 0, 1 * u, 2 * u) });
  c.rect(px + 2.4 * u, py + 2.4 * u, pw - 4.8 * u, ph - 4.8 * u, { t: 'none' }, 'Stitches', { radius: 8 * u, stroke: { c: withAlpha(pal.onAccent, 0.85), w: 0.5 * u, dash: [1.6 * u, 1.1 * u] } });
  const is = 13 * u;
  if (k.icon) c.icon(k.icon, W / 2 - is / 2, py + 8 * u, is, pal.onAccent, 'Icon');
  c.fitStack((s) => [
    k.kicker ? word(c, k.kicker, { cx: W / 2, y: 0, w: pw - 16 * u, size: 3.4 * u, role: 'label', color: pal.onAccent, name: 'Kicker' }) : null,
    word(c, k.head ?? '', { cx: W / 2, y: 0, w: pw - 14 * u, size: 12 * u * s, color: pal.onAccent, lines: 2, lineH: 0.98, name: 'Title' }),
  ], { y0: py + (k.icon ? 23 * u : 8 * u), y1: py + ph - 9 * u, gap: () => 1.6 * u, anchor: 'middle' });
  if (k.sub) {
    const [r, t] = pill(c, k.sub, { x: W / 2, y: py + ph - 4 * u, size: 3.4 * u, bg: pal.ink, color: pal.bg, anchor: 'center', name: 'Tab' });
    void r; void t;
  }
  if (k.note) word(c, k.note, { cx: W / 2, y: py + ph + 12 * u, w: W - 24 * u, size: 3 * u, role: 'label', color: pal.muted, name: 'Caption' });
}

/** Icon grid: 2 x 2 tiles with icons and words, phrase below. */
export function e4TeeGrid(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const ts = 30 * u, g = 3 * u, gx = (W - 2 * ts - g) / 2, gy = 20 * u;
  const items = (k.items ?? []).slice(0, 4);
  items.forEach((it, i) => {
    const x = gx + (i % 2) * (ts + g), y = gy + Math.floor(i / 2) * (ts + g);
    const dark = (i + Math.floor(i / 2)) % 2 === 0;
    c.rect(x, y, ts, ts, dark ? pal.accent : pal.surface, 'Tile', { radius: 3 * u, ...(dark ? {} : { stroke: { c: pal.ink, w: 0.4 * u } }) });
    const col = dark ? pal.onAccent : pal.ink;
    c.icon(k.icons?.[i] ?? 'ph:star-fill', x + ts / 2 - 7 * u, y + 5 * u, 14 * u, col, 'Tile icon');
    word(c, it, { cx: x + ts / 2, y: y + ts - 9 * u, w: ts - 4 * u, size: 4 * u, role: 'label', color: col, name: 'Tile word' });
  });
  const by = gy + 2 * ts + g + 7 * u;
  c.fitStack((s) => [
    word(c, k.head ?? '', { cx: W / 2, y: 0, w: W - 20 * u, size: 7 * u * s, color: pal.ink, lines: 2, lineH: 1, name: 'Phrase' }),
    k.sub ? word(c, k.sub, { cx: W / 2, y: 0, w: W - 24 * u, size: 3 * u, role: 'label', color: pal.muted, name: 'Caption' }) : null,
  ], { y0: by, y1: H - 10 * u, gap: () => 2 * u, anchor: 'top' });
}

/** Crest: laurel wreath around a shield with icon, ribbon banner, department line. */
export function e4TeeCrest(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const cx = W / 2, cy = 50 * u, R = 34 * u, box = 2 * R + 20 * u;
  c.path(cx - box / 2, cy - box / 2, box, box, laurel(box / 2, box / 2, R, 1, 10) + laurel(box / 2, box / 2, R, -1, 10), pal.accent2 === pal.bg ? pal.accent : pal.accent, 'Laurel');
  const sw = 38 * u, sh = 46 * u, sx = cx - sw / 2, sy = cy - sh / 2 - 2 * u;
  const pts = shieldPts(sw, sh);
  c.path(sx, sy, sw, sh, pp(pts), pal.ink, 'Shield');
  c.path(sx, sy, sw, sh, polyRing(pts.map(([px, py]) => [sw / 2 + (px - sw / 2) * 0.88, sh * 0.46 + (py - sh * 0.46) * 0.88 - 0.5 * u] as Pt), 0.6 * u), withAlpha(pal.bg, 0.8), 'Shield line');
  const is = 17 * u;
  if (k.icon) c.icon(k.icon, cx - is / 2, sy + sh * 0.2, is, pal.bg, 'Icon');
  const bw = 78 * u, bh = 12 * u, by = sy + sh * 0.68;
  const [tails, band] = bannerD(bw, bh, 2 * u);
  c.path(cx - bw / 2, by, bw, bh + 5 * u, tails, dk(pal.accent, 0.3), 'Ribbon tails');
  c.path(cx - bw / 2, by, bw, bh, band, pal.accent, 'Ribbon');
  const rt = word(c, k.head ?? '', { cx, y: 0, w: bw - 2.8 * bh, size: 6 * u, color: pal.onAccent, name: 'Ribbon text' });
  vc(rt, by + bh / 2 - 1.6 * u);
  c.fitStack((s) => [
    k.sub ? word(c, k.sub, { cx, y: 0, w: W - 16 * u, size: 6.4 * u * s, color: pal.ink, lines: 2, lineH: 1, name: 'Department' }) : null,
    k.note ? word(c, k.note, { cx, y: 0, w: W - 24 * u, size: 3.2 * u, role: 'label', color: pal.muted, name: 'Est' }) : null,
  ], { y0: cy + R + 12 * u, y1: H - 8 * u, gap: () => 2 * u, anchor: 'top' });
}

void ellPts; void circ; void rrect;
