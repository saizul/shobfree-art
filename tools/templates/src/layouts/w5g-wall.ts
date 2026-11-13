/**
 * W5-G wallpapers (phone 1080 x 2340 / desktop 1920 x 1080), static: mesh gradient, month calendar, quote, layered
 * peaks, wave lines, tiled patterns, desktop organizer zones, CC0 photo, night sky with a ringed planet.
 * Phone layouts keep the lock-screen clock zone (≈ 10–30 % from the top) and the dock (bottom ≈ 10 %) quiet.
 * Copy: head, sub, quote, author, labels (month 'YYYY-MM', kind, photo, hf, bg, a, b, zones).
 */
import type { Ctx } from '../kit.ts';
import { lin, rad } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  T, hf, mix, withAlpha, rr, circ, twinkle, rings,
  line1, stack, pick, ink, blob, ridge, waveFill, waveLines, scatter, leafD,
} from './w5g-kit.ts';

const lab = (c: Ctx) => c.fp.label ?? { ...c.fp.body, weight: 700, ls: 0.14, upper: true };
const phone = (c: Ctx) => c.H > c.W;
const cols = (c: Ctx, k: Copy) => ({ bg: k.labels?.bg ?? c.pal.bg, a: k.labels?.a ?? c.pal.accent, b: k.labels?.b ?? c.pal.accent2 });

/* 1. Mesh gradient — soft overlapping colour glows, optional tiny word */
export function w5Mesh(c: Ctx, k: Copy) {
  const { W, H, u } = c;
  const { bg, a, b } = cols(c, k);
  const d = k.labels?.c ?? mix(a, b, 0.5);
  c.bg(lin(phone(c) ? 170 : 120, bg, mix(bg, b, 0.35)));
  const R = Math.max(W, H);
  c.circle(W * 0.1, H * 0.2, R * 0.45, rad(0.5, 0.5, 0.5, withAlpha(a, 0.85), withAlpha(a, 0)), 'Glow 1');
  c.circle(W * 0.95, H * 0.55, R * 0.5, rad(0.5, 0.5, 0.5, withAlpha(b, 0.8), withAlpha(b, 0)), 'Glow 2');
  c.circle(W * 0.35, H * 0.95, R * 0.42, rad(0.5, 0.5, 0.5, withAlpha(d, 0.75), withAlpha(d, 0)), 'Glow 3');
  c.path(0, 0, W, H, scatter(W, H, 260, 0.06 * u, 0.16 * u, c.r), withAlpha('#ffffff', 0.22), 'Grain');
  if (k.head) line1(c, k.head, 6 * u, phone(c) ? H * 0.82 : H - 10 * u, W - 12 * u, 2.6, pick(mix(bg, b, 0.4), ['#ffffff', '#15130f']), 'Word', { face: { ...lab(c), ls: 0.5 }, align: 'center' });
}

/* 2. Month calendar — real month grid (labels.month = 'YYYY-MM'), side panel on desktop, lower half on phone */
export function w5Calendar(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const { bg, a, b } = cols(c, k);
  c.bg(lin(160, bg, mix(bg, pal.bg2, 0.7)));
  const [yy, mm] = (k.labels?.month ?? '2027-01').split('-').map(Number) as [number, number];
  const first = new Date(Date.UTC(yy, mm - 1, 1)).getUTCDay(); // 0 = Sunday
  const days = new Date(Date.UTC(yy, mm, 0)).getUTCDate();
  const monthName = new Date(Date.UTC(yy, mm - 1, 1)).toLocaleString('en-US', { month: 'long', timeZone: 'UTC' });
  const ph = phone(c);
  // art side
  if (ph) {
    c.path(-W * 0.2, H * 0.02, W * 0.8, W * 0.8, blob(W * 0.8, W * 0.8, c.r, 7, 0.15), withAlpha(a, 0.35), 'Blob 1');
    c.path(W * 0.45, H * 0.3, W * 0.7, W * 0.7, blob(W * 0.7, W * 0.7, c.r, 7, 0.15), withAlpha(b, 0.45), 'Blob 2');
  } else {
    c.path(W * 0.02, H * 0.1, H * 0.8, H * 0.8, blob(H * 0.8, H * 0.8, c.r, 8, 0.12), withAlpha(a, 0.3), 'Blob 1');
    c.path(W * 0.18, H * 0.4, H * 0.6, H * 0.6, blob(H * 0.6, H * 0.6, c.r, 7, 0.15), withAlpha(b, 0.4), 'Blob 2');
    for (let i = 0; i < 5; i++) c.path(W * (0.08 + i * 0.07), H * (0.15 + (i % 2) * 0.55), 9 * u, 3.6 * u, leafD(9 * u, 3.6 * u), withAlpha(mix(a, '#2f6b4f', 0.4), 0.55), `Leaf ${i + 1}`, { rot: -30 + i * 25 });
  }
  const px = ph ? 6 * u : W * 0.56, pw = ph ? W - 12 * u : W * 0.4, py = ph ? H * 0.5 : H * 0.12, phh = ph ? H * 0.36 : H * 0.76;
  const panel = pal.dark ? withAlpha('#000000', 0.35) : withAlpha('#ffffff', 0.72);
  c.rect(px, py, pw, phh, panel, 'Calendar panel', { radius: 3 * u });
  const pb = pal.dark ? mix(bg, '#000000', 0.35) : mix(bg, '#ffffff', 0.72);
  const fg = ink(c, pb), mu = pick(pb, [pal.muted, fg]);
  const head = T(c, monthName, { x: px + 4 * u, y: py + 4 * u, w: pw * 0.7, size: (ph ? 9 : 7) * u, name: 'Month', face: hf(c, k.labels?.hf, 'dm'), color: fg, maxLines: 1 });
  line1(c, String(yy), px + pw * 0.6, py + 5 * u, pw * 0.4 - 4 * u, 3, mu, 'Year', { face: lab(c), align: 'right' });
  const gx = px + 4 * u, gw = pw - 8 * u, cw = gw / 7, gy = head.y + head.h + 3 * u;
  const rowsN = Math.ceil((first + days) / 7), ch = (py + phh - 4 * u - gy - 5 * u) / rowsN;
  const sz = Math.min(ch * 0.42, cw * 0.4) / u;
  ['S', 'M', 'T', 'W', 'T', 'F', 'S'].forEach((d, i) => T(c, d, { x: gx + i * cw, y: gy, w: cw, size: Math.max(2.4, sz * 0.7) * u, name: `Weekday ${i + 1}`, color: i === 0 ? pick(pb, [a, fg], 3) : mu, face: lab(c), align: 'center', maxLines: 1 }));
  const hi = Number(k.labels?.mark ?? 0);
  for (let dd = 1; dd <= days; dd++) {
    const idx = first + dd - 1, r = Math.floor(idx / 7), col = idx % 7;
    const x = gx + col * cw, y = gy + 5 * u + r * ch;
    if (dd === hi) c.circle(x + cw / 2, y + ch * 0.42, Math.min(cw, ch) * 0.42, a, 'Marked day');
    T(c, String(dd), { x, y: y + ch * 0.42 - sz * u * 0.62, w: cw, size: Math.max(2.4, sz) * u, name: `Day ${dd}`, color: dd === hi ? pick(a, ['#ffffff', '#15130f']) : col === 0 ? pick(pb, [a, fg], 4.5) : fg, face: c.fp.body, align: 'center', maxLines: 1 });
  }
  if (k.head) line1(c, k.head, px + 4 * u, py + phh + 3 * u, pw - 8 * u, 2.8, ink(c, bg), 'Note', { align: ph ? 'center' : 'left', face: lab(c) });
}

/* 3. Quote — calm colour field, short quote in a serif, small author line */
export function w5Quote(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const { bg, a } = cols(c, k);
  c.bg(lin(180, bg, mix(bg, pal.bg2, 0.8)));
  const fg = ink(c, bg);
  const ph = phone(c);
  c.path(ph ? W * 0.1 : W * 0.6, ph ? H * 0.78 : H * 0.15, ph ? W * 0.8 : W * 0.5, ph ? W * 0.8 : W * 0.5, rings(ph ? W * 0.8 : W * 0.5, 7, 0.25 * u), withAlpha(a, 0.25), 'Rings');
  const x = ph ? 9 * u : W * 0.12, w = ph ? W - 18 * u : W * 0.5;
  c.rect(x, ph ? H * 0.4 : H * 0.3, 8 * u, 0.5 * u, a, 'Accent rule');
  stack(c, x, w, ph ? H * 0.42 : H * 0.33, ph ? H * 0.72 : H * 0.8, [
    { s: k.quote, size: ph ? 12 : 9, face: hf(c, k.labels?.hf, 'playIt'), color: fg, lines: 7, name: 'Quote', gap: 3 },
    { s: k.author, size: 2.6, face: lab(c), color: pick(bg, [pal.muted, fg]), lines: 1, name: 'Author' },
  ], { anchor: 'top' });
}

/* 4. Layered peaks — four ridges fading into a sky gradient, sun / moon and stars */
export function w5Peaks(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const sky0 = k.labels?.bg ?? pal.bg, sky1 = k.labels?.b ?? mix(pal.accent2, pal.bg, 0.3);
  const base = k.labels?.a ?? mix(pal.accent, '#000000', 0.3);
  c.bg(lin(180, sky0, sky1));
  const ph = phone(c);
  c.path(0, 0, W, H * 0.5, scatter(W, H * 0.45, ph ? 80 : 120, 0.12 * u, 0.3 * u, c.r), withAlpha('#ffffff', pal.dark ? 0.7 : 0.35), 'Stars');
  const sr = ph ? 10 * u : 7 * u;
  c.circle(W * (ph ? 0.68 : 0.72), H * (ph ? 0.52 : 0.38), sr, mix(sky1, '#ffffff', 0.55), 'Sun', { shadow: { c: withAlpha('#ffffff', 0.5), x: 0, y: 0, blur: 6 * u } });
  const layers = 4;
  for (let i = 0; i < layers; i++) {
    const t = (i + 1) / layers, top = H * ((ph ? 0.5 : 0.42) + i * (ph ? 0.1 : 0.12));
    c.path(0, top, W, H - top, ridge(W, H - top, c.r, ph ? 2 + i : 4 + i, 0.6, true), mix(sky1, base, 0.25 + t * 0.75), `Ridge ${i + 1}`);
  }
  if (k.head) line1(c, k.head, 6 * u, H - (ph ? 16 : 7) * u, W - 12 * u, 2.4, pick(mix(sky1, base, 1), ['#ffffff', '#15130f']), 'Place', { face: { ...lab(c), ls: 0.4 }, align: ph ? 'center' : 'right' });
}

/* 5. Wave lines — stacked ribbons of colour flowing across the screen */
export function w5Waves(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const { bg, a, b } = cols(c, k);
  c.bg(bg);
  const ph = phone(c);
  const n = 7;
  for (let i = 0; i < n; i++) {
    const y = (ph ? 0.36 : 0.3) + i * (ph ? 0.08 : 0.09);
    c.path(0, 0, W, H, waveFill(W, H, y, (ph ? 5 : 4) * u, ph ? 0.8 : 1.2, i * 0.7), mix(a, b, i / (n - 1)), `Wave ${i + 1}`, { opacity: 0.9 });
  }
  c.path(0, 0, W, H * 0.35, waveLines(W, H * 0.3, 6, 1.5 * u, 1, 0.15 * u, 0, 0.4), withAlpha(ink(c, bg), 0.12), 'Thin lines');
  void pal;
}

/* 6. Tiled pattern — terrazzo / dots / arches / checks (labels.kind) */
export function w5Pattern(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const { bg, a, b } = cols(c, k);
  const third = k.labels?.c ?? (pal.dark ? '#f5f0e6' : pal.ink);
  c.bg(bg);
  const kind = k.labels?.kind ?? 'terrazzo';
  const pals = [a, b, third];
  if (kind === 'terrazzo') {
    const ds = ['', '', ''];
    for (let i = 0; i < (phone(c) ? 230 : 200); i++) {
      const s = (1.6 + c.r() * 4.5) * u, x = c.r() * W, y = c.r() * H;
      ds[i % 3] += blob(s, s * (0.6 + c.r() * 0.4), c.r, 5, 0.3).replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (_m, p, q) => `${(Number(p) + x).toFixed(1)} ${(Number(q) + y).toFixed(1)}`);
    }
    ds.forEach((d, i) => c.path(0, 0, W, H, d, pals[i]!, `Chips ${i + 1}`));
  } else if (kind === 'dots') {
    const s = 7 * u;
    let d1 = '', d2 = '';
    for (let y = 0, r = 0; y < H + s; y += s, r++) for (let x = (r % 2) * s / 2; x < W + s; x += s) (Math.floor(x / s + r) % 3 ? (d1 += circ(x, y, s * 0.18)) : (d2 += circ(x, y, s * 0.18)));
    c.path(0, 0, W, H, d1, withAlpha(a, 0.8), 'Dots A');
    c.path(0, 0, W, H, d2, b, 'Dots B');
  } else if (kind === 'arches') {
    const s = 16 * u;
    let d1 = '', d2 = '';
    for (let y = 0, r = 0; y < H; y += s * 0.75, r++) for (let x = 0, q = 0; x < W; x += s, q++) {
      const x0 = x + s * 0.07, y0 = y + s * 0.2 + s * 0.43, hw = s * 0.43;
      const p = `M${x0.toFixed(1)} ${y0.toFixed(1)}A${hw.toFixed(1)} ${hw.toFixed(1)} 0 0 1 ${(x0 + 2 * hw).toFixed(1)} ${y0.toFixed(1)}Z`;
      if ((q + r) % 2) d1 += p; else d2 += p;
    }
    c.path(0, 0, W, H, d1, a, 'Arches A');
    c.path(0, 0, W, H, d2, withAlpha(b, 0.9), 'Arches B');
  } else {
    const s = 12 * u;
    let d1 = '';
    for (let y = 0, r = 0; y < H; y += s, r++) for (let x = (r % 2) * s; x < W; x += s * 2) d1 += rr(x, y, s, s, 0);
    c.path(0, 0, W, H, d1, withAlpha(a, 0.85), 'Checks');
    let d2 = '';
    for (let y = s / 2, r = 0; y < H; y += s, r++) for (let x = s / 2 + (r % 2) * s; x < W; x += s * 2) d2 += circ(x + s, y, s * 0.18);
    c.path(0, 0, W, H, d2, b, 'Check dots');
  }
}

/* 7. Desktop organizer — labelled zones to sort desktop icons into, centre left free */
export function w5Organizer(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const { bg, a, b } = cols(c, k);
  c.bg(lin(150, bg, mix(bg, pal.bg2, 0.8)));
  const zones = (k.labels?.zones ?? 'Work,Personal,To sort,Archive').split(',');
  const M = 3 * u, zw = W * 0.22, n = zones.length;
  const left = zones.slice(0, Math.ceil(n / 2)), right = zones.slice(Math.ceil(n / 2));
  const fg = ink(c, bg);
  const zone = (name: string, x: number, y: number, h: number, i: number) => {
    const col = [a, b, mix(a, b, 0.5), pal.ink][i % 4]!;
    c.rect(x, y, zw, h, withAlpha(col, 0.12), `${name} zone`, { radius: 2 * u, stroke: { c: withAlpha(col, 0.5), w: 0.25 * u, dash: [1.2 * u, 0.8 * u] } });
    const tb = pick(col.slice(0, 7), ['#ffffff', '#15130f']);
    const t = T(c, name, { x: x + 3 * u, y: y + 2.2 * u, w: zw - 6 * u, size: 2.6 * u, name: `${name} label`, color: tb, face: lab(c), maxLines: 1 });
    c.hug(t, 2);
    c.rect(x + 1.6 * u, y + 1.4 * u, t.w + 2.8 * u, t.h + 1.6 * u, col.slice(0, 7), `${name} tab`, { radius: 0.8 * u });
    c.front(t);
  };
  const colH = (H - 2 * M - 9 * u);
  left.forEach((z, i) => zone(z, M, M + i * (colH / left.length), colH / left.length - 2 * u, i));
  right.forEach((z, i) => zone(z, W - M - zw, M + i * (colH / right.length), colH / right.length - 2 * u, i + left.length));
  c.path(W * 0.4, H * 0.35, W * 0.2, W * 0.2, blob(W * 0.2, W * 0.2, c.r, 7, 0.12), withAlpha(a, 0.12), 'Centre glow');
  line1(c, k.head, W * 0.3, H * 0.47, W * 0.4, 3.6, fg, 'Motto', { face: hf(c, k.labels?.hf, 'dm'), align: 'center' });
  line1(c, k.sub, W * 0.3, H - 7 * u, W * 0.4, 2.3, pick(bg, [pal.muted, fg]), 'Footer', { align: 'center', face: lab(c) });
}

/* 8. Photo — CC0 photo with a soft shade and a tiny place line */
export function w5Photo(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.dark ? pal.bg : '#222222');
  const p = c.photoBg(0, 0, W, H, k.labels?.photo);
  if (!p) c.rect(0, 0, W, H, lin(180, pal.bg, pal.bg2), 'Fallback');
  const ph = phone(c);
  c.rect(0, ph ? H * 0.6 : H * 0.55, W, ph ? H * 0.4 : H * 0.45, lin(180, withAlpha('#000000', 0), withAlpha('#000000', 0.55)), 'Shade');
  if (k.head) line1(c, k.head, 6 * u, H - (ph ? 18 : 9) * u, W - 12 * u, ph ? 3.4 : 2.8, '#ffffff', 'Place', { face: hf(c, k.labels?.hf, 'garIt'), align: ph ? 'center' : 'right' });
  if (k.sub) line1(c, k.sub, 6 * u, H - (ph ? 13 : 5) * u, W - 12 * u, 2.3, '#ffffff', 'Coordinates', { face: { ...lab(c), ls: 0.3 }, align: ph ? 'center' : 'right' });
}

/* 9. Night sky — gradient, star field, ringed planet and a small moon */
export function w5Space(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const top = k.labels?.bg ?? '#070b1f', bot = k.labels?.b ?? mix('#2b1a5a', pal.accent, 0.25);
  c.bg(lin(180, top, bot));
  c.path(0, 0, W, H, scatter(W, H, phone(c) ? 220 : 260, 0.08 * u, 0.28 * u, c.r), withAlpha('#ffffff', 0.85), 'Stars');
  for (let i = 0; i < 6; i++) { const s = (2 + c.r() * 2.5) * u; c.path(c.r() * (W - s), c.r() * (H - s), s, s, twinkle(s), withAlpha('#ffffff', 0.9), `Twinkle ${i + 1}`); }
  const ph = phone(c);
  const D = ph ? W * 0.55 : H * 0.5, cx = ph ? W * 0.55 : W * 0.72, cy = ph ? H * 0.62 : H * 0.55;
  const pc = k.labels?.a ?? pal.accent;
  c.circle(cx, cy, D / 2, lin(150, mix(pc, '#ffffff', 0.35), mix(pc, '#000000', 0.45)), 'Planet', { shadow: { c: withAlpha(pc, 0.45), x: 0, y: 0, blur: 8 * u } });
  const ringD = (rx: number, ry: number, t: number) => `M${cx - rx} ${cy}A${rx} ${ry} 0 1 1 ${cx + rx} ${cy}A${rx} ${ry} 0 1 1 ${cx - rx} ${cy}Z` + `M${cx - rx + t} ${cy}A${rx - t} ${ry - t * 0.35} 0 1 0 ${cx + rx - t} ${cy}A${rx - t} ${ry - t * 0.35} 0 1 0 ${cx - rx + t} ${cy}Z`;
  c.path(0, 0, W, H, ringD(D * 0.85, D * 0.2, D * 0.07), withAlpha(k.labels?.ring ?? '#f5d7a1', 0.75), 'Planet ring', { rot: 0 });
  c.circle(ph ? W * 0.2 : W * 0.18, ph ? H * 0.42 : H * 0.25, ph ? 5 * u : 4 * u, '#e5e7eb', 'Moon');
  c.circle(ph ? W * 0.2 + 1.5 * u : W * 0.18 + 1.2 * u, ph ? H * 0.42 - 1 * u : H * 0.25 - 0.8 * u, ph ? 4.4 * u : 3.5 * u, withAlpha(top, 0.55), 'Moon shade');
  if (k.head) line1(c, k.head, 6 * u, H - (ph ? 16 : 7) * u, W - 12 * u, 2.4, '#ffffff', 'Caption', { face: { ...lab(c), ls: 0.4 }, align: ph ? 'center' : 'left' });
}

