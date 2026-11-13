/**
 * W5-J loyalty / membership cards (business-card size, front + back) and recipe cards (postcard 6×4 landscape, A5).
 * Loyalty copy: brand, head (reward line), sub (tagline), name (member), role (tier), note (terms), web, phone, handle;
 * labels: icon (stamp icon ref), n (stamps), free (reward word), num (member no.), since, mark, df.
 * Recipe copy: head (title), sub (intro), name (kitchen of), items (ingredients, "200 g|flour" allowed), labels: steps
 * ("a;b;c"), meta ("users|Serves 4;clock|20 min"), photo, tip, df/sf/nf.
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  th, T, vs, box, outline, hr, vr, lab, on, mix, frame, vmid, r2, withAlpha, pp, sp, rrect, ellPts,
  chip, bigWord, sfc, dfc, hwf, fz, isWide, L, hintAt, star, barsD, gingham, metaRow, bullets, fitList, brandLockup, mark,
  hatD, contrast, sparkleD, type Th,
} from './w5j-kit.ts';
import type { Face } from '../fonts.ts';

/* ============================== LOYALTY CARDS ============================== */
const icon = (k: Copy, d = 'lucide:coffee') => lab(k, 'icon', d);
const nStamps = (k: Copy, d = 10) => Number(lab(k, 'n', String(d)));

/** Stamp circle: outline + faint icon; the last one is a filled reward disc. */
function stamp(c: Ctx, k: Copy, t: Th, cx: number, cy: number, r: number, i: number, last: boolean, bg: string, df: Face) {
  const u = c.u;
  if (last) {
    c.circle(cx, cy, r, t.fill, `Stamp ${i + 1} reward`);
    const tt = bigWord(c, lab(k, 'free', 'FREE'), cx - r * 0.86, cy - r * 0.4, r * 1.72, r * 0.62, t.onFill, df, { name: 'Reward word' });
    vmid(tt, cy);
  } else {
    c.circle(cx, cy, r, { t: 'none' } as never, `Stamp ${i + 1}`, { stroke: { c: mix(t.ink, bg, 0.45), w: Math.max(2, 0.35 * u), dash: [0.9 * u, 0.6 * u] } });
    c.icon(icon(k), cx - r * 0.5, cy - r * 0.5, r, mix(t.ink, bg, 0.72), `Stamp ${i + 1} icon`);
  }
}

/** Front: brand centred on a patterned panel. */
function frontCentered(c: Ctx, k: Copy, bg: string, pattern = 'dots') {
  const u = c.u, W = c.W, H = c.H;
  c.page.name = 'Front';
  c.bg(bg);
  const t = th(c, k, bg);
  c.rect(0, 0, W, H, { t: 'pattern', c2: '#00000000', id: pattern, c1: withAlpha(t.ink, 0.08), scale: 2 }, 'Pattern');
  const s = 12 * u;
  mark(c, W / 2 - s / 2, H * 0.14, s, t.acc, Number(lab(k, 'mark', '0')));
  vs(c, 8 * u, W - 16 * u, H * 0.14 + s + 3 * u, H - 7 * u, [
    { s: k.brand, size: 11 * u, color: t.ink, face: dfc(k, t), name: 'Brand', lines: 1 },
    { s: k.sub, size: fz(c, 5.3 * u), color: t.mut, face: t.bf, name: 'Tagline', lines: 1, gap: 1 },
  ], { align: 'center', anchor: 'middle' });
  return t;
}

/** 1. Cup grid: front brand on pattern; back 2 × 5 stamp grid, last = free. */
export function j5LcCups(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H;
  frontCentered(c, k, c.pal.bg2);
  c.newPage('Back');
  const t = th(c, k);
  const df = dfc(k, t);
  const hd = T(c, k.head, 7 * u, 6 * u, W - 14 * u, fz(c, 6.4 * u), t.ink, { name: 'Reward line', align: 'center', lines: 1, face: t.hf });
  const n = nStamps(k), cols = Math.ceil(n / 2), gap = 3 * u;
  const r = Math.min((W - 14 * u - gap * (cols - 1)) / cols / 2, (H - hd.y - hd.h - 20 * u) / 4.4);
  const gw = cols * 2 * r + (cols - 1) * gap, x0 = (W - gw) / 2, y0 = hd.y + hd.h + 4 * u;
  for (let i = 0; i < n; i++) stamp(c, k, t, x0 + r + (i % cols) * (2 * r + gap), y0 + r + Math.floor(i / cols) * (2 * r + gap * 0.8), r, i, i === n - 1, t.bg, df);
  T(c, k.note, 7 * u, H - 11 * u, W - 14 * u, fz(c, 5.2 * u), t.mut, { name: 'Terms', align: 'center', lines: 1, face: t.bf });
}

/** 2. Stamp ring: front split brand panel; back stamps around a reward disc + instructions. */
export function j5LcRing(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H;
  c.page.name = 'Front';
  const t0 = th(c, k);
  box(c, 0, 0, W * 0.42, H, t0.fill, 'Brand panel');
  const ms = 18 * u;
  mark(c, W * 0.21 - ms / 2, H / 2 - ms / 2, ms, t0.onFill, Number(lab(k, 'mark', '2')));
  vs(c, W * 0.42 + 6 * u, W * 0.58 - 12 * u, 7 * u, H - 7 * u, [
    { s: k.brand, size: 9 * u, color: t0.ink, face: dfc(k, t0), name: 'Brand', lines: 2 },
    { s: k.sub, size: fz(c, 5.3 * u), color: t0.mut, face: t0.bf, name: 'Tagline', lines: 2, gap: 1 },
    { s: k.web ?? k.handle, size: fz(c, 5.2 * u), color: t0.acc, face: t0.bf, name: 'Website', lines: 1, gap: 2 },
  ], { anchor: 'middle' });
  c.newPage('Back');
  const t = th(c, k);
  const df = dfc(k, t);
  const R = H * 0.36, cx = H * 0.48, cy = H / 2, n = nStamps(k, 8);
  const r = Math.min(R * Math.sin(Math.PI / n) * 0.82, 10 * u);
  c.circle(cx, cy, R * 0.56, t.fill, 'Reward disc');
  const rw = bigWord(c, lab(k, 'free', 'FREE'), cx - R * 0.48, cy - R * 0.2, R * 0.96, R * 0.38, t.onFill, df, { name: 'Reward word' });
  vmid(rw, cy);
  for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + (i / n) * Math.PI * 2; stamp(c, k, t, cx + Math.cos(a) * R, cy + Math.sin(a) * R, r, i, false, t.bg, df); }
  vs(c, H * 0.98, W - H * 0.98 - 6 * u, 7 * u, H - 7 * u, [
    { s: k.head, size: 7.4 * u, color: t.ink, face: t.hf, name: 'Reward line', lines: 3 },
    { s: k.note, size: fz(c, 5.2 * u), color: t.mut, face: t.bf, name: 'Terms', lines: 2, gap: 1.6 },
  ], { anchor: 'middle' });
}

/** 3. Membership tier card: front member details + decorative barcode; back perks + signature. */
export function j5LcTier(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H;
  c.page.name = 'Front';
  const bg1 = c.pal.dark ? c.pal.bg : mix(c.pal.accent, '#0b0b12', 0.55);
  c.bg({ t: 'linear', angle: 120, stops: [{ o: 0, c: bg1 }, { o: 1, c: mix(bg1, '#000000', 0.35) }] });
  const t = th(c, k, bg1);
  const foil = lab(k, 'foil', '#e8c873');
  c.path(W * 0.55, -H * 0.2, W * 0.6, H * 1.4, pp(ellPts(W * 0.3, H * 0.7, W * 0.3, H * 0.7, 0, 48)), withAlpha('#ffffff', 0.06), 'Glow');
  const bl = brandLockup(c, k, 6 * u, 6 * u, 7.5 * u, foil, '#ffffff', t.lf, Number(lab(k, 'mark', '3')));
  void bl;
  const tier = T(c, k.role ?? 'GOLD MEMBER', W * 0.45, 6 * u, W * 0.55 - 6 * u, fz(c, 5.4 * u), foil, { name: 'Tier', align: 'right', lines: 1, face: t.lf });
  void tier;
  vs(c, 6 * u, W * 0.6, H * 0.36, H - 6 * u, [
    { s: k.name, size: 8 * u, color: '#ffffff', face: dfc(k, t), name: 'Member name', lines: 1 },
    { s: lab(k, 'num', '0042 1187 2027'), size: fz(c, 5.6 * u), color: '#ffffff', face: { font: 'ibm-plex-mono', weight: 500 }, name: 'Member number', lines: 1, gap: 1.2, ls: 0.08 },
    { s: lab(k, 'since') && `Member since ${lab(k, 'since')}`, size: fz(c, 5.2 * u), color: mix('#ffffff', bg1, 0.25), face: t.bf, name: 'Member since', lines: 1, gap: 0.8 },
  ], { anchor: 'bottom' });
  const bw = W * 0.3, bh = H * 0.22;
  box(c, W - bw - 9 * u, H - bh - 9 * u, bw + 3 * u, bh + 3 * u, '#ffffff', 'Barcode panel', 1 * u);
  c.path(W - bw - 7.5 * u, H - bh - 7.5 * u, bw, bh, barsD(bw, bh, c.r), '#111111', 'Barcode (decorative)');
  c.newPage('Back');
  const tb = th(c, k);
  box(c, 0, 0, W, 4 * u, tb.fill, 'Top stripe');
  const per = vs(c, 7 * u, W - 14 * u, 9 * u, H * 0.68, [
    { s: k.head ?? 'Member perks', size: fz(c, 6.2 * u), color: tb.ink, face: tb.hf, name: 'Perks title', lines: 1 },
  ], { anchor: 'top' });
  bullets(c, (k.items ?? []).slice(0, 3), 7 * u, per.bottom + 2 * u, W - 14 * u, fz(c, 5.2 * u), tb.ink, tb.fill, { gap: 0.8 * u, name: 'Perk', lines: 1 });
  hr(c, 7 * u, H - 13 * u, W * 0.5, tb.ink, Math.max(2, 0.25 * u), 'Signature line');
  T(c, 'Signature', 7 * u, H - 12 * u, W * 0.5, fz(c, 5.2 * u), tb.mut, { name: 'Signature caption', lines: 1, face: tb.bf });
  T(c, k.web, W * 0.58, H - 12 * u, W * 0.42 - 7 * u, fz(c, 5.2 * u), tb.acc, { name: 'Website', align: 'right', lines: 1, face: tb.bf });
}

/** 4. Numbered tear tabs along the bottom edge (perforated), reward headline above. */
export function j5LcTabs(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H;
  c.page.name = 'Front';
  const t0 = th(c, k);
  c.bg(t0.fill);
  const ft = th(c, k, t0.fill);
  for (let i = 0; i < 3; i++) c.circle(W * (0.82 + i * 0.07), H * (0.22 + i * 0.25), (10 - i * 2) * u, withAlpha(t0.onFill, 0.12), `Dot ${i + 1}`);
  vs(c, 8 * u, W * 0.7, 6 * u, H - 6 * u, [
    { s: k.sub, size: fz(c, 5.3 * u), color: t0.onFill, face: ft.lf, name: 'Tagline', lines: 1 },
    { s: k.brand, size: 12 * u, color: t0.onFill, face: dfc(k, ft), name: 'Brand', lines: 2, gap: 1 },
    { s: k.phone ?? k.web, size: fz(c, 5.2 * u), color: t0.onFill, face: ft.bf, name: 'Contact', lines: 1, gap: 1.6 },
  ], { anchor: 'middle' });
  c.newPage('Back');
  const t = th(c, k);
  const n = nStamps(k, 8), th_ = H * 0.36, tw = W / n, ty = H - th_;
  for (let i = 0; i < n; i++) {
    const last = i === n - 1;
    const fill = last ? t.fill : i % 2 ? c.pal.bg2 : c.pal.surface;
    box(c, i * tw, ty, tw, th_, fill, `Tab ${i + 1}`);
    if (i) c.shape('line', i * tw - th_ / 2, ty + th_ / 2 - u, th_, 2 * u, mix(t.ink, t.bg, 0.5), `Perforation ${i}`, { rot: 90, stroke: { c: mix(t.ink, t.bg, 0.5), w: Math.max(2, 0.3 * u), dash: [0.8 * u, 0.6 * u] } });
    if (last) c.icon('lucide:gift', i * tw + tw * 0.2, ty + th_ / 2 - tw * 0.3, tw * 0.6, t.onFill, 'Reward icon');
    else { const nt = bigWord(c, String(i + 1), i * tw, ty, tw, th_ * 0.42, on(c, fill), dfc(k, t), { name: `Tab ${i + 1} number` }); vmid(nt, ty + th_ / 2); }
  }
  vs(c, 7 * u, W - 14 * u, 5 * u, ty - 4 * u, [
    { s: k.head, size: 7.4 * u, color: t.ink, face: t.hf, name: 'Reward line', lines: 2 },
    { s: k.note, size: fz(c, 5.2 * u), color: t.mut, face: t.bf, name: 'Terms', lines: 1, gap: 1 },
  ], { align: 'center', anchor: 'middle' });
}

/** 5. Progress bar with milestone rewards. */
export function j5LcBar(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H;
  frontCentered(c, k, c.pal.surface, 'grid');
  c.newPage('Back');
  const t = th(c, k);
  const df = dfc(k, t);
  const hd = T(c, k.head, 7 * u, 6 * u, W - 14 * u, fz(c, 6.2 * u), t.ink, { name: 'Reward line', align: 'center', lines: 1, face: t.hf });
  const n = nStamps(k, 6), x0 = 7 * u, bw = W - 14 * u, sw = bw / n, by = hd.y + hd.h + 14 * u, bh = sw * 0.9;
  box(c, x0, by, bw, bh, c.pal.bg2, 'Progress bar', bh / 2);
  const miles = L(lab(k, 'miles', `${Math.ceil(n / 2)}|${n}`)).map(Number);
  const rewards = L(lab(k, 'rewards', 'Free drink|Free meal'));
  for (let i = 0; i < n; i++) {
    const cx = x0 + sw * (i + 0.5), cy = by + bh / 2, r = bh * 0.36;
    const mi = miles.indexOf(i + 1);
    if (mi >= 0) {
      c.circle(cx, cy, r * 1.08, t.fill, `Milestone ${mi + 1}`);
      c.icon('lucide:star', cx - r * 0.55, cy - r * 0.55, r * 1.1, t.onFill, `Milestone ${mi + 1} star`);
      const lb = T(c, rewards[mi] ?? '', cx - sw * 1.2, 0, sw * 2.4, fz(c, 5.2 * u), t.acc, { name: `Milestone ${mi + 1} reward`, align: 'center', lines: 1, face: { ...t.bf, weight: 700 } });
      lb.y = r2(by - lb.h - 1.5 * u);
      if (lb.x + lb.w > W - 3 * u) { lb.x = r2(W - 3 * u - lb.w); lb.align = 'right'; }
    } else {
      c.circle(cx, cy, r, '#ffffff', `Stamp ${i + 1}`, { stroke: { c: mix(t.ink, t.bg, 0.4), w: Math.max(2, 0.3 * u), dash: [0.8 * u, 0.5 * u] } });
      const nt = T(c, String(i + 1), cx - r, 0, 2 * r, fz(c, 5.2 * u), '#3f3f46', { name: `Stamp ${i + 1} number`, align: 'center', lines: 1, face: df });
      vmid(nt, cy);
    }
  }
  T(c, k.note, 7 * u, H - 11 * u, W - 14 * u, fz(c, 5.2 * u), t.mut, { name: 'Terms', align: 'center', lines: 1, face: t.bf });
}

/** 6. Black-and-gold VIP pass: big "VIP" with monogram ring; back terms + validity. */
export function j5LcVip(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H;
  const black = lab(k, 'black', '#121212'), gold = lab(k, 'gold', '#d9b45a');
  c.page.name = 'Front';
  c.bg(black);
  c.rect(0, 0, W, H, { t: 'pattern', c2: '#00000000', id: 'diagonal', c1: withAlpha(gold, 0.08), scale: 2 }, 'Texture');
  outline(c, 4 * u, 4 * u, W - 8 * u, H - 8 * u, gold, Math.max(2, 0.3 * u), 'Gold border', 1 * u);
  const R = H * 0.3, cx = W * 0.24, cy = H / 2;
  outline(c, cx - R, cy - R, 2 * R, 2 * R, gold, Math.max(3, 0.5 * u), 'Monogram ring', R);
  const ini = bigWord(c, (k.brand ?? 'V')[0]!, cx - R * 0.8, cy - R * 0.5, R * 1.6, R * 1.0, gold, faceOfHead(c, k), { name: 'Monogram' });
  vmid(ini, cy);
  const tv = th(c, k, black);
  vs(c, W * 0.46, W * 0.48, 8 * u, H - 8 * u, [
    { s: lab(k, 'vip', 'VIP'), size: 22 * u, color: gold, face: faceOfHead(c, k), name: 'VIP', lines: 1 },
    { s: k.brand, size: fz(c, 5.6 * u), color: '#ffffff', face: tv.lf, name: 'Brand', lines: 2, gap: 1 },
  ], { anchor: 'middle' });
  c.newPage('Back');
  c.bg(black);
  outline(c, 4 * u, 4 * u, W - 8 * u, H - 8 * u, gold, Math.max(2, 0.3 * u), 'Gold border', 1 * u);
  vs(c, 9 * u, W - 18 * u, 8 * u, H * 0.66, [
    { s: k.head, size: fz(c, 6.4 * u), color: gold, face: faceOfHead(c, k), name: 'Benefit', lines: 2 },
    { s: k.note, size: fz(c, 5.2 * u), color: '#e5e5e5', face: tv.bf, name: 'Terms', lines: 2, gap: 1.2 },
  ], { anchor: 'top' });
  hr(c, 9 * u, H - 15 * u, W * 0.45, gold, Math.max(2, 0.25 * u), 'Signature line');
  T(c, k.name ?? 'Member', 9 * u, H - 14 * u, W * 0.45, fz(c, 5.2 * u), '#d4d4d4', { name: 'Member', lines: 1, face: tv.bf });
  T(c, lab(k, 'valid') && `Valid thru ${lab(k, 'valid')}`, W * 0.55, H - 14 * u, W * 0.45 - 9 * u, fz(c, 5.2 * u), gold, { name: 'Valid thru', align: 'right', lines: 1, face: tv.bf });
}
function faceOfHead(c: Ctx, k: Copy): Face { return dfc(k, th(c, k)); }

/* ============================== RECIPE CARDS ============================== */
const steps = (k: Copy) => L(lab(k, 'steps'), ';');
const meta = (k: Copy) => L(lab(k, 'meta', 'users|Serves 4;clock|30 min'), ';');
/** Ingredient line "200 g|flour" -> "200 g flour". */
const ing = (s: string) => sp(s).filter(Boolean).join(' ');

function twoCols(c: Ctx, k: Copy, t: Th, x: number, y0: number, w: number, y1: number, o: { split?: number; head?: Face; size?: number; numBg?: string } = {}) {
  const u = c.u, gap = 4 * u, s = o.split ?? 0.4;
  const w1 = w * s - gap / 2, w2 = w - w * s - gap / 2, x2 = x + w * s + gap / 2;
  const tall = c.H > c.W;
  const hs = fz(c, (tall ? 3 : 2.4) * u);
  const h1 = T(c, lab(k, 'ingTitle', 'Ingredients'), x, y0, w1, hs, t.acc, { name: 'Ingredients title', lines: 1, face: o.head ?? t.lf });
  const h2 = T(c, lab(k, 'stepTitle', 'Method'), x2, y0, w2, hs, t.acc, { name: 'Method title', lines: 1, face: o.head ?? t.lf });
  const ly = Math.max(h1.y + h1.h, h2.y + h2.h) + 1.6 * u;
  const sz = o.size ?? fz(c, (tall ? 3.9 : 4.2) * u);
  fitList(c, (k.items ?? []).map(ing), x, w1, ly, y1, sz, t.ink, t.fill, { gap: (tall ? 1.2 : 0.6) * u, name: 'Ingredient', lines: 2 });
  fitList(c, steps(k), x2, w2, ly, y1, sz, t.ink, t.fill, { gap: (tall ? 1.8 : 0.9) * u, num: true, numBg: o.numBg ?? t.fill, numFg: on(c, o.numBg ?? t.fill), name: 'Step', lines: 5 });
}

/** 1. "From the kitchen of" with title, meta row and two columns. */
export function j5RcKitchen(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H, wide = isWide(c), m = 5 * u;
  outline(c, m * 0.6, m * 0.6, W - 1.2 * m, H - 1.2 * m, mix(t.acc, t.bg, 0.4), Math.max(2, 0.2 * u), 'Border');
  const hs = 5 * u;
  c.path(m + 1 * u, m + 1 * u, hs, hs, hatD(hs, hs), t.fill, 'Chef hat');
  const fk = T(c, `From the kitchen of ${k.name ?? ''}`.trim(), m + hs + 3 * u, 0, W - 2 * m - hs - 3 * u, wide ? 3.6 * u : 3.4 * u, t.acc, { name: 'Kitchen of', lines: 1, face: sfc(c, k) });
  vmid(fk, m + 1 * u + hs / 2);
  const top = vs(c, m + 1 * u, W - 2 * m - 2 * u, m + hs + 4 * u, H * (wide ? 0.38 : 0.28), [
    { s: k.head, size: (wide ? 7 : 8) * u, color: t.ink, face: dfc(k, t), name: 'Recipe title', lines: 2 },
    { s: k.sub, size: fz(c, 2.6 * u), color: t.mut, face: t.bf, name: 'Intro', lines: 2, gap: 1 },
  ], { anchor: 'top' });
  const my = metaRow(c, meta(k), m + 1 * u, top.bottom + 2.4 * u, W - 2 * m - 2 * u, fz(c, 2.5 * u), t.ink, t.acc, t.bf);
  hr(c, m + 1 * u, my + 2.4 * u, W - 2 * m - 2 * u, mix(t.ink, t.bg, 0.75), Math.max(2, 0.15 * u), 'Rule');
  twoCols(c, k, t, m + 1 * u, my + 4.6 * u, W - 2 * m - 2 * u, H - m - 2 * u, { split: wide ? 0.38 : 0.42 });
}

/** 2. Photo band (top on A5, left on postcard) with title, meta chips and columns. */
export function j5RcPhoto(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H, wide = isWide(c);
  let x: number, y: number, w: number;
  if (wide) {
    frame(c, 0, 0, W * 0.34, H, 'rect', hintAt(k), { name: 'Photo' });
    x = W * 0.34 + 5 * u; y = 5 * u; w = W - x - 5 * u;
  } else {
    frame(c, 0, 0, W, H * 0.34, 'rect', hintAt(k), { name: 'Photo' });
    x = 6 * u; y = H * 0.34 + 4 * u; w = W - 12 * u;
  }
  const top = vs(c, x, w, y, y + H * 0.3, [
    { s: k.kicker, size: fz(c, 2.3 * u), color: t.acc, face: t.lf, name: 'Kicker', lines: 1 },
    { s: k.head, size: (wide ? 6.4 : 7.4) * u, color: t.ink, face: dfc(k, t), name: 'Recipe title', lines: 2, gap: 0.6 },
  ], { anchor: 'top' });
  let cx = x, cy = top.bottom + 2 * u;
  meta(k).forEach((mm, i) => {
    const [, txt] = sp(mm);
    const ch = chip(c, txt ?? '', cx, cy, fz(c, 2.3 * u), c.pal.deco, on(c, c.pal.deco), { name: `Meta ${i + 1}`, anchor: 'left', face: { ...t.bf, weight: 700 } });
    cx += ch.w + 1.4 * u;
  });
  const chH = fz(c, 2.3 * u) * 2.4;
  twoCols(c, k, t, x, cy + chH + 3 * u, w, H - 5 * u, { split: 0.4 });
}

/** 3. Tinted ingredient sidebar + numbered steps on a vertical timeline. */
export function j5RcSteps(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H, wide = isWide(c);
  const sbw = wide ? W * 0.36 : W;
  const sbh = wide ? H : H * 0.36;
  const sbg = c.pal.bg2 === c.pal.bg ? c.pal.deco : mix(c.pal.deco, c.pal.bg, 0.3);
  box(c, 0, wide ? 0 : H - sbh, sbw, sbh, sbg, 'Ingredient panel');
  const st = th(c, k, sbg);
  if (wide) {
    const hd = vs(c, 5 * u, sbw - 10 * u, 5 * u, H * 0.42, [
      { s: k.kicker, size: fz(c, 2.3 * u), color: st.acc, face: st.lf, name: 'Kicker', lines: 1 },
      { s: k.head, size: 5.6 * u, color: st.ink, face: dfc(k, st), name: 'Recipe title', lines: 3, gap: 0.6 },
    ], { anchor: 'top' });
    const it = T(c, lab(k, 'ingTitle', 'You will need'), 5 * u, hd.bottom + 3 * u, sbw - 10 * u, fz(c, 2.4 * u), st.acc, { name: 'Ingredients title', lines: 1, face: st.lf });
    fitList(c, (k.items ?? []).map(ing), 5 * u, sbw - 10 * u, it.y + it.h + 1.4 * u, H - 5 * u, fz(c, 3.9 * u), st.ink, st.fill, { gap: 0.8 * u, name: 'Ingredient', lines: 2 });
    const my = metaRow(c, meta(k), sbw + 5 * u, 5 * u, W - sbw - 10 * u, fz(c, 2.5 * u), t.ink, t.acc, t.bf);
    vr(c, sbw + 5 * u + fz(c, 2.7 * u) * 0.75, my + 4 * u, H - my - 9 * u, mix(t.fill, t.bg, 0.6), Math.max(3, 0.3 * u), 'Timeline');
    fitList(c, steps(k), sbw + 5 * u, W - sbw - 10 * u, my + 4 * u, H - 5 * u, fz(c, 4.1 * u), t.ink, t.fill, { gap: 1.6 * u, num: true, numBg: t.fill, name: 'Step', lines: 4 });
  } else {
    const hd = vs(c, 6 * u, W - 12 * u, 5 * u, H * 0.2, [
      { s: k.kicker, size: fz(c, 2.3 * u), color: t.acc, face: t.lf, name: 'Kicker', lines: 1 },
      { s: k.head, size: 7.4 * u, color: t.ink, face: dfc(k, t), name: 'Recipe title', lines: 2, gap: 0.6 },
    ], { anchor: 'top' });
    const my = metaRow(c, meta(k), 6 * u, hd.bottom + 2 * u, W - 12 * u, fz(c, 3 * u), t.ink, t.acc, t.bf);
    vr(c, 6 * u + fz(c, 2.5 * u) * 0.75, my + 3 * u, H - sbh - my - 7 * u, mix(t.fill, t.bg, 0.6), Math.max(3, 0.3 * u), 'Timeline');
    fitList(c, steps(k), 6 * u, W - 12 * u, my + 3 * u, H - sbh - 3 * u, fz(c, 3.8 * u), t.ink, t.fill, { gap: 2 * u, num: true, numBg: t.fill, name: 'Step', lines: 4 });
    const it = T(c, lab(k, 'ingTitle', 'You will need'), 6 * u, H - sbh + 3 * u, W - 12 * u, fz(c, 3 * u), st.acc, { name: 'Ingredients title', lines: 1, face: st.lf });
    const items = (k.items ?? []).map(ing), half = Math.ceil(items.length / 2), cw = (W - 15 * u) / 2;
    fitList(c, items.slice(0, half), 6 * u, cw, it.y + it.h + 1.2 * u, H - 3 * u, fz(c, 3.2 * u), st.ink, st.fill, { gap: 0.8 * u, name: 'Ingredient', lines: 2 });
    fitList(c, items.slice(half), 9 * u + cw, cw, it.y + it.h + 1.2 * u, H - 3 * u, fz(c, 3.2 * u), st.ink, st.fill, { gap: 0.8 * u, name: 'Ingredient B', lines: 2 });
  }
}

/** 4. Gingham border with a white card and handwritten title. */
export function j5RcGingham(c: Ctx, k: Copy) {
  const t0 = th(c, k), u = c.u, W = c.W, H = c.H, wide = isWide(c);
  c.bg('#ffffff');
  gingham(c, 0, 0, W, H, lab(k, 'check', t0.fill), Math.max(2, Math.round(u / 4)));
  const m = 5 * u;
  const card = '#fffdf8';
  box(c, m, m, W - 2 * m, H - 2 * m, card, 'Recipe card', 1.6 * u, { shadow: { c: withAlpha('#000000', 0.15), x: 0, y: 0.6 * u, blur: 2 * u } });
  const t = th(c, k, card);
  const hw = hwf(k);
  const p = m + 4 * u;
  const top = vs(c, p, W - 2 * p, m + 3 * u, H * (wide ? 0.32 : 0.24), [
    { s: k.head, size: (wide ? 8 : 7) * u, color: t.ink, face: hw, name: 'Recipe title', lines: 2 },
    { s: [k.name && `From ${k.name}`, ...meta(k).map((x) => sp(x)[1])].filter(Boolean).join('  ·  '), size: fz(c, 2.5 * u), color: t.mut, face: t.bf, name: 'Meta', lines: 2, gap: 0.6 },
  ], { align: 'center', anchor: 'top' });
  hr(c, W / 2 - 15 * u, top.bottom + 2 * u, 30 * u, t.fill, Math.max(2, 0.3 * u), 'Rule');
  twoCols(c, k, t, p, top.bottom + 5 * u, W - 2 * p, H - m - 3 * u, { split: wide ? 0.38 : 0.42, head: { ...hw, weight: 700 } });
}

/** 5. Bold colour title block + quantity grid + method. */
export function j5RcBold(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H, wide = isWide(c);
  const bh = wide ? H * 0.32 : H * 0.24;
  box(c, 0, 0, W, bh, t.fill, 'Title block');
  const ft = th(c, k, t.fill);
  c.path(W - 6 * u - bh * 0.5, bh * 0.25, bh * 0.5, bh * 0.5, hatD(bh * 0.5, bh * 0.5), withAlpha(t.onFill, 0.22), 'Chef hat');
  vs(c, 6 * u, W - 12 * u - bh * 0.6, 4 * u, bh - 4 * u, [
    { s: k.kicker, size: fz(c, 2.4 * u), color: t.onFill, face: ft.lf, name: 'Kicker', lines: 1 },
    { s: k.head, size: (wide ? 8 : 6.6) * u, color: t.onFill, face: dfc(k, ft), name: 'Recipe title', lines: 2, gap: 0.6 },
    { s: meta(k).map((x) => sp(x)[1]).join('  ·  '), size: fz(c, 2.4 * u), color: t.onFill, face: ft.bf, name: 'Meta', lines: 1, gap: 1 },
  ], { anchor: 'middle' });
  const items = k.items ?? [];
  const cols = wide ? 2 : 2, gx = 6 * u, gw = (wide ? W * 0.46 : W - 12 * u), cw = (gw - 2 * u) / cols;
  const qs = fz(c, (wide ? 3.8 : 3.8) * u), ns = fz(c, (wide ? 3 : 3) * u);
  let y = bh + 4 * u;
  const it = T(c, lab(k, 'ingTitle', 'Ingredients'), gx, y, gw, fz(c, 2.4 * u), t.acc, { name: 'Ingredients title', lines: 1, face: t.lf });
  y = it.y + it.h + 1.6 * u;
  const rh = qs * 1.3 + ns * 1.4 + 2 * u;
  items.forEach((s, i) => {
    const [q, n] = sp(s);
    const xx = gx + (i % cols) * (cw + 2 * u), yy = y + Math.floor(i / cols) * (rh + 1.2 * u);
    box(c, xx, yy, cw, rh, c.pal.surface === c.pal.bg ? c.pal.bg2 : c.pal.surface, `Ingredient ${i + 1} tile`, 1 * u);
    const tb = th(c, k, c.pal.surface === c.pal.bg ? c.pal.bg2 : c.pal.surface);
    T(c, n ? q : '', xx + 1.6 * u, yy + 1 * u, cw - 3.2 * u, qs, tb.acc, { name: `Ingredient ${i + 1} amount`, lines: 1, face: dfc(k, tb) });
    T(c, n ?? q, xx + 1.6 * u, yy + 1 * u + qs * 1.3, cw - 3.2 * u, ns, tb.ink, { name: `Ingredient ${i + 1}`, lines: 1, face: tb.bf });
  });
  const gridBottom = y + Math.ceil(items.length / cols) * (rh + 1.2 * u);
  const mx = wide ? W * 0.46 + 10 * u : 6 * u, mw = wide ? W - mx - 6 * u : W - 12 * u, my = wide ? bh + 4 * u : gridBottom + 2 * u;
  const mt = T(c, lab(k, 'stepTitle', 'Method'), mx, my, mw, fz(c, 2.4 * u), t.acc, { name: 'Method title', lines: 1, face: t.lf });
  fitList(c, steps(k), mx, mw, mt.y + mt.h + 1.6 * u, H - 5 * u, fz(c, (wide ? 4 : 3.7) * u), t.ink, t.fill, { gap: 1.4 * u, num: true, numBg: t.fill, name: 'Step', lines: 5 });
  if (lab(k, 'tip') && !wide) void 0;
}

void [rrect, star, sparkleD, contrast, chip, bigWord];
