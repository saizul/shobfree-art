/**
 * W5-T newspapers (11 × 17 in) and magazine covers (A4): modern photo front page, community weekly grid, special
 * "extra" edition, kids' class newspaper, bold photo magazine cover, geometric illustrated cover, circle-photo cover.
 * Column text is flowed by measuring real lines (words move to the next column when a column is full).
 */
import type { TextObj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Face } from '../fonts.ts';
import {
  th, T, vs, box, outline, hr, vr, on, lab, sp, mix, read, contrast, vmid, bot, frame, hintOf, items, onColor, pp, ellPts, hole, r2, type Th,
} from './w5t-kit.ts';

const best = (bg: string) => onColor(bg, '#ffffff', '#111111');
const ic = (c: Ctx, ref: string | undefined, x: number, y: number, s: number, col: string) => (ref ? c.icon(ref.includes(':') ? ref : `lucide:${ref}`, x, y, s, col, 'Icon') : null);

/** Flow text into n columns of height h; returns the text objects. */
function flow(c: Ctx, text: string, x: number, y: number, w: number, h: number, n: number, gap: number, size: number, color: string, face: Face, name = 'Column text') {
  const cw = (w - gap * (n - 1)) / n;
  let words = text.split(/\s+/).filter(Boolean);
  const out: TextObj[] = [];
  for (let i = 0; i < n && words.length; i++) {
    const make = (cnt: number) => T(c, words.slice(0, cnt).join(' '), x + i * (cw + gap), y, cw, size, color, { name: `${name} ${i + 1}`, face, align: 'left', minSize: size });
    let t = make(words.length);
    if (t.h > h) {
      c.drop(t);
      let lo = 1, hi = words.length;
      while (lo < hi) { const mid = Math.ceil((lo + hi) / 2); const tt = make(mid); const ok = tt.h <= h; c.drop(tt); if (ok) lo = mid; else hi = mid - 1; }
      t = make(lo);
      words = words.slice(lo);
    } else words = [];
    out.push(t);
  }
  return out;
}
const mast = (t: Th, k: Copy): Face => (k.labels?.mf ? { font: k.labels.mf, weight: Number(k.labels.mw ?? 400), lineH: 1 } : t.hf);
const body = (k: Copy) => (k.body ?? '').replace(/\n/g, ' ');
const serif = (t: Th): Face => t.bf;

/** Small story block: kicker, headline, text (flowed into 1 column). */
function story(c: Ctx, t: Th, s: string[], x: number, y: number, w: number, h: number, hs: number, bs: number, ink = t.ink, mut = t.mut) {
  const u = c.u;
  const r = vs(c, x, w, y, y + h * 0.5, [
    { s: s[0], size: bs * 0.85, face: t.lf, color: read(t.acc, c.pal.bg), name: 'Story kicker', lines: 1 },
    { s: s[1], size: hs, face: t.hf, color: ink, name: 'Story headline', lines: 3, gap: 0.4 },
  ]);
  if (s[2]) flow(c, s[2], x, r.bottom + 0.8 * u, w, y + h - r.bottom - 0.8 * u, 1, 0, bs, mut, t.bf, 'Story text');
  return r;
}

/* 1 — modern photo front page */
export function t5NpModern(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H, M = 4 * u;
  const t = th(c, k);
  // masthead
  const mt = T(c, k.brand, M, M, W * 0.7, 9 * u, t.ink, { name: 'Masthead', face: mast(t, k), lines: 1 });
  vs(c, W * 0.7, W * 0.3 - M, M, bot(mt), [
    { s: k.date, size: 1.2 * u, face: t.lf, color: t.ink, name: 'Date', lines: 1 },
    { s: lab(k, 'edition', 'Weekend edition'), size: 1.1 * u, face: t.bf, color: t.mut, name: 'Edition', lines: 1, gap: 0.3 },
    { s: k.price, size: 1.1 * u, face: t.bf, color: t.mut, name: 'Price', lines: 1, gap: 0.3 },
  ], { align: 'right', anchor: 'bottom' });
  let y = bot(mt) + 1 * u;
  box(c, M, y, W - 2 * M, 0.5 * u, t.fill, 'Masthead rule');
  y += 1.6 * u;
  const nav = sp(lab(k, 'nav', 'News|World|Business|Science|Culture|Sport|Opinion'));
  const nw = (W - 2 * M) / nav.length;
  nav.forEach((s, i) => T(c, s, M + i * nw, y, nw, 1.1 * u, t.mut, { name: 'Section', face: t.lf, lines: 1, align: i === 0 ? 'left' : i === nav.length - 1 ? 'right' : 'center' }));
  y += 3.4 * u;
  const ph = H * 0.33;
  frame(c, M, y, W - 2 * M, ph, 'rect', hintOf(k, 0), { name: 'Lead photo' });
  if (k.note) T(c, k.note, M, y + ph + 0.5 * u, W - 2 * M, 0.95 * u, t.mut, { name: 'Photo caption', face: t.bf, lines: 1, italic: true });
  y += ph + 2.6 * u;
  const sideW = W * 0.27, mainW = W - 2 * M - sideW - 2.4 * u;
  const hr1 = vs(c, M, mainW, y, y + 22 * u, [
    { s: k.kicker, size: 1.3 * u, face: t.lf, color: t.acc, name: 'Kicker', lines: 1 },
    { s: k.head, size: 6.4 * u, face: t.hf, color: t.ink, name: 'Headline', lines: 3, gap: 0.6 },
    { s: k.sub, size: 1.8 * u, face: t.bf, color: t.mut, name: 'Standfirst', lines: 3, gap: 0.8, italic: true },
  ]);
  const byl = T(c, lab(k, 'byline', ''), M, hr1.bottom + 1 * u, mainW, 1.1 * u, t.ink, { name: 'Byline', face: t.lf, lines: 1 });
  const ty = bot(byl) + 1.4 * u;
  const teaserH = H * 0.13;
  const colBottom = H - M - teaserH - 3 * u;
  flow(c, body(k), M, ty, mainW, colBottom - ty, 3, 1.6 * u, 1.05 * u, t.ink, serif(t));
  // in brief sidebar
  const sx = M + mainW + 2.4 * u;
  vr(c, sx - 1.2 * u, y, colBottom - y, mix(t.ink, t.bg, 0.8), Math.max(2, 0.06 * u), 'Column rule');
  box(c, sx, y, sideW, 3.4 * u, t.ink, 'Sidebar header');
  const sh = T(c, lab(k, 'brief', 'In brief'), sx + 1 * u, y, sideW - 2 * u, 1.3 * u, best(t.ink), { name: 'Sidebar title', face: t.lf, lines: 1 });
  vmid(sh, y + 1.7 * u);
  const br = items(k).slice(0, 4);
  const bh = (colBottom - y - 4.6 * u) / Math.max(1, br.length);
  br.forEach((s, i) => {
    const yy = y + 4.6 * u + i * bh;
    story(c, t, ['', s[0] ?? '', s[1] ?? ''], sx, yy, sideW, bh - 1.4 * u, 2 * u, 1 * u);
    if (i < br.length - 1) hr(c, sx, yy + bh - 0.7 * u, sideW, mix(t.ink, t.bg, 0.8), Math.max(2, 0.06 * u), 'Brief rule');
  });
  // teasers
  const tY = H - M - teaserH;
  hr(c, M, tY - 1.4 * u, W - 2 * M, t.ink, 0.2 * u, 'Teaser rule');
  const te = sp(lab(k, 'teasers', 'Inside|Culture|Sport')).slice(0, 3);
  const tw = (W - 2 * M - 4 * u) / 3;
  te.forEach((s, i) => {
    const x = M + i * (tw + 2 * u);
    const [lbl, hl] = s.split('@');
    frame(c, x, tY, tw * 0.4, teaserH, 'rect', hintOf(k, i + 1), { name: 'Teaser photo' });
    vs(c, x + tw * 0.4 + 1.2 * u, tw * 0.6 - 1.2 * u, tY, tY + teaserH, [
      { s: lbl, size: 1.1 * u, face: t.lf, color: t.acc, name: 'Teaser label', lines: 1 },
      { s: hl, size: 2.2 * u, face: t.hf, color: t.ink, name: 'Teaser headline', lines: 4, gap: 0.4 },
    ], { anchor: 'middle' });
  });
}

/* 2 — community weekly grid: centred masthead with weather + price ears, 2 × 2 stories, 3 shorts */
export function t5NpGrid(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H, M = 4 * u;
  const t = th(c, k);
  const earW = W * 0.16;
  [[lab(k, 'weather', 'Sunny · 21°'), 'sun'], [k.price ?? '', 'newspaper']].forEach(([s, icn], i) => {
    const x = i ? W - M - earW : M;
    outline(c, x, M, earW, 9 * u, t.ink, Math.max(2, 0.08 * u), 'Masthead ear');
    ic(c, icn, x + 1 * u, M + 2.5 * u, 4 * u, t.acc);
    const et = T(c, s, x + 5.6 * u, M, earW - 6.4 * u, 1.3 * u, t.ink, { name: i ? 'Price' : 'Weather', face: t.lf, lines: 2 });
    vmid(et, M + 4.5 * u);
  });
  const mt = T(c, k.brand, M + earW + 2 * u, M - 0.6 * u, W - 2 * M - 2 * earW - 4 * u, 8.4 * u, t.ink, { name: 'Masthead', face: mast(t, k), lines: 1, align: 'center' });
  let y = Math.max(bot(mt), M + 9 * u) + 1 * u;
  hr(c, M, y, W - 2 * M, t.ink, 0.25 * u, 'Masthead rule');
  const dl = T(c, `${k.date ?? ''}   ·   ${lab(k, 'edition', 'Community weekly')}`, M, y + 0.8 * u, W - 2 * M, 1.15 * u, t.ink, { name: 'Date line', face: t.lf, lines: 1, align: 'center' });
  hr(c, M, bot(dl) + 0.8 * u, W - 2 * M, t.ink, 0.08 * u, 'Masthead rule');
  y = bot(dl) + 2.6 * u;
  // lead headline across
  const hd = vs(c, M, W - 2 * M, y, y + 16 * u, [
    { s: k.head, size: 5.6 * u, face: t.hf, color: t.ink, name: 'Headline', lines: 2 },
    { s: k.sub, size: 1.7 * u, face: t.bf, color: t.mut, name: 'Standfirst', lines: 2, gap: 0.6 },
  ], { align: 'center' });
  y = hd.bottom + 2.4 * u;
  const st = items(k); // kicker|headline|text
  const gw = (W - 2 * M - 3 * u) / 2, gh = (H - M - y) * 0.36;
  for (let i = 0; i < 4; i++) {
    const s = st[i];
    if (!s) continue;
    const x = M + (i % 2) * (gw + 3 * u), yy = y + Math.floor(i / 2) * (gh + 2.4 * u);
    const pw = gw * 0.46;
    frame(c, i % 2 ? x + gw - pw : x, yy, pw, gh * 0.62, 'rect', hintOf(k, i), { name: 'Story photo' });
    story(c, t, s, i % 2 ? x : x + pw + 1.6 * u, yy, gw - pw - 1.6 * u, gh * 0.62, 2.6 * u, 1.05 * u);
    flow(c, s[3] ?? '', x, yy + gh * 0.62 + 1 * u, gw, gh * 0.38 - 2 * u, 2, 1.2 * u, 1 * u, t.ink, serif(t), 'Story column');
    if (i < 2) hr(c, x, yy + gh + 1.2 * u, gw, mix(t.ink, t.bg, 0.75), Math.max(2, 0.06 * u), 'Story rule');
  }
  vr(c, W / 2, y, gh * 2 + 2.4 * u, mix(t.ink, t.bg, 0.75), Math.max(2, 0.06 * u), 'Column rule');
  y += gh * 2 + 5 * u;
  box(c, M, y, W - 2 * M, H - M - y, t.surf, 'Shorts band');
  const sw = (W - 2 * M - 6 * u) / 3;
  const sInk = contrast(t.ink, t.surf) >= 5 ? t.ink : best(t.surf);
  st.slice(4, 7).forEach((s, i) => {
    const x = M + 1.5 * u + i * (sw + 1.5 * u);
    story(c, t, s, x, y + 1.6 * u, sw, H - M - y - 3 * u, 2 * u, 1 * u, sInk, sInk);
  });
}

/* 3 — special "extra" edition: badge, one huge headline, big photo, short columns */
export function t5NpExtra(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H, M = 4 * u;
  const t = th(c, k);
  const mt = T(c, k.brand, M, M, W - 2 * M - 22 * u, 7 * u, t.ink, { name: 'Masthead', face: mast(t, k), lines: 1 });
  const R = 9 * u, bx = W - M - R, by = M + R * 0.9;
  const spikes: [number, number][] = [];
  for (let i = 0; i < 32; i++) { const a = (i / 32) * Math.PI * 2, rr = i % 2 ? R * 0.86 : R; spikes.push([R + rr * Math.cos(a), R + rr * Math.sin(a)]); }
  c.path(bx - R, by - R, 2 * R, 2 * R, pp(spikes), t.fill, 'Extra badge', { rot: -10 });
  const et = T(c, lab(k, 'badge', 'Extra'), bx - R * 0.75, by, R * 1.5, 3 * u, t.onFill, { name: 'Badge text', face: t.hf, lines: 1, align: 'center', upper: true });
  vmid(et, by);
  let y = Math.max(bot(mt), by + R * 0.6) + 1 * u;
  box(c, M, y, W - 2 * M, 2.6 * u, t.ink, 'Edition bar');
  const eb = T(c, `${lab(k, 'edition', 'Special edition')}   ·   ${k.date ?? ''}`, M + 1 * u, y, W - 2 * M - 2 * u, 1.15 * u, best(t.ink), { name: 'Edition', face: t.lf, lines: 1 });
  vmid(eb, y + 1.3 * u);
  y += 4.6 * u;
  const hl = T(c, k.head, M, y, W - 2 * M, 14 * u, t.ink, { name: 'Headline', face: t.hf, lines: 3, upper: lab(k, 'upper') === '1' });
  y = bot(hl) + 1.6 * u;
  const sb = T(c, k.sub, M, y, W - 2 * M, 2.4 * u, t.acc, { name: 'Standfirst', face: { ...t.bf, weight: 700 }, lines: 2 });
  y = bot(sb) + 2.4 * u;
  const ph = (H - M - y) * 0.52;
  frame(c, M, y, W - 2 * M, ph, 'rect', hintOf(k, 0), { name: 'Lead photo' });
  y += ph + 2.6 * u;
  const qw = W * 0.3;
  if (k.quote) {
    box(c, M, y, 0.5 * u, (H - M - y) * 0.7, t.fill, 'Quote bar');
    vs(c, M + 2 * u, qw - 3 * u, y, H - M, [
      { s: `“${k.quote}”`, size: 3 * u, face: t.hf, color: t.ink, name: 'Pull quote', lines: 8 },
      { s: k.author, size: 1.1 * u, face: t.lf, color: t.mut, name: 'Quote source', lines: 1, gap: 1 },
    ]);
  }
  flow(c, body(k), M + qw, y, W - 2 * M - qw, H - M - y, 3, 1.6 * u, 1.05 * u, t.ink, serif(t));
}

/* 4 — kids' class newspaper: torn masthead, coloured feature boxes, word grid */
export function t5NpKids(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H, M = 4 * u;
  const t = th(c, k);
  const mh = 16 * u;
  let d = `M0 0H${W}V${mh}`;
  for (let i = 0; i <= 40; i++) d += `L${r2(W - (W * i) / 40)} ${r2(mh + (i % 2 ? 1.2 * u : 0))}`;
  c.path(0, 0, W, mh + 1.2 * u, d + 'Z', t.fill, 'Torn masthead');
  const mt = T(c, k.brand, M, 2 * u, W * 0.7, 8 * u, t.onFill, { name: 'Masthead', face: mast(t, k), lines: 1 });
  T(c, `${lab(k, 'edition', 'Issue 1')}  ·  ${k.date ?? ''}`, M, bot(mt) + 0.4 * u, W * 0.7, 1.3 * u, t.onFill, { name: 'Edition', face: t.lf, lines: 1 });
  ic(c, lab(k, 'icon', 'pencil'), W - M - 10 * u, 3 * u, 10 * u, t.onFill);
  let y = mh + 4 * u;
  const lw = W * 0.6, rx = M + lw + 2.4 * u, rw = W - M - rx;
  // top story
  const ph = 26 * u;
  frame(c, M, y, lw, ph, 'rounded', hintOf(k, 0), { name: 'Top story photo', radius: 2 * u });
  const r = vs(c, M, lw, y + ph + 1.6 * u, y + ph + 16 * u, [
    { s: k.kicker ?? 'Top story', size: 1.4 * u, face: t.lf, color: t.acc, name: 'Kicker', lines: 1 },
    { s: k.head, size: 4.6 * u, face: t.hf, color: t.ink, name: 'Headline', lines: 2, gap: 0.4 },
  ]);
  const bodyBottom = H * 0.62;
  flow(c, body(k), M, r.bottom + 1.2 * u, lw, bodyBottom - r.bottom - 1.2 * u, 2, 1.6 * u, 1.25 * u, t.ink, t.bf);
  // right column boxes
  const boxes = items(k).slice(0, 3); // title|text|icon
  const bh = (bodyBottom - y) / Math.max(1, boxes.length);
  const fills = [mix(t.fill2, t.bg, 0.55), mix(t.fill, t.bg, 0.8), t.surf];
  boxes.forEach((s, i) => {
    const yy = y + i * bh, f = fills[i % 3]!;
    box(c, rx, yy, rw, bh - 2 * u, f, 'Feature box', 2 * u);
    const ink = contrast(t.ink, f) >= 5 ? t.ink : best(f);
    ic(c, s[2], rx + 2 * u, yy + 2 * u, 4 * u, ink);
    vs(c, rx + 2 * u, rw - 4 * u, yy + 7 * u, yy + bh - 4 * u, [
      { s: s[0], size: 2.6 * u, face: t.hf, color: ink, name: 'Feature title', lines: 2 },
      { s: s[1], size: 1.25 * u, face: t.bf, color: ink, name: 'Feature text', lines: 10, gap: 0.6 },
    ]);
  });
  y = bodyBottom + 2 * u;
  // bottom: word grid puzzle + class news
  const pw = W * 0.42;
  box(c, M, y, pw, H - M - y, t.surf, 'Puzzle box', 2 * u);
  const pInk = contrast(t.ink, t.surf) >= 5 ? t.ink : best(t.surf);
  T(c, lab(k, 'puzzle', 'Word search'), M + 2 * u, y + 1.6 * u, pw - 4 * u, 2.4 * u, pInk, { name: 'Puzzle title', face: t.hf, lines: 1 });
  const words = sp(lab(k, 'words', 'SUN|MOON|STAR|PLANET|ORBIT'));
  const n = 9, gs = Math.min((pw - 4 * u) / n, (H - M - y - 14 * u) / n), gx = M + (pw - gs * n) / 2, gy = y + 6 * u;
  const letters = 'ABCDEFGHIJKLMNOPRSTUVWY';
  const grid: string[][] = Array.from({ length: n }, () => Array.from({ length: n }, () => letters[Math.floor(c.r() * letters.length)]!));
  words.slice(0, n).forEach((w, i) => { for (let j = 0; j < w.length && j < n; j++) grid[i * 2 % n]![j + ((i * 3) % Math.max(1, n - w.length + 1))] = w[j]!; });
  for (let rI = 0; rI < n; rI++) for (let cI = 0; cI < n; cI++) {
    const lt = T(c, grid[rI]![cI], gx + cI * gs, gy + rI * gs, gs, Math.max(1, gs * 0.5), pInk, { name: 'Puzzle letter', face: t.lf, lines: 1, align: 'center' });
    vmid(lt, gy + rI * gs + gs / 2);
  }
  T(c, words.join('  ·  '), M + 2 * u, gy + n * gs + 1 * u, pw - 4 * u, 1.2 * u, pInk, { name: 'Word list', face: t.lf, lines: 2, align: 'center' });
  const cx = M + pw + 2.4 * u, cw = W - M - cx;
  box(c, cx, y, cw, 4 * u, t.fill, 'Class news header', 1.4 * u);
  const ch = T(c, lab(k, 'news', 'Class news'), cx + 1.6 * u, y, cw - 3.2 * u, 1.5 * u, t.onFill, { name: 'Class news title', face: t.lf, lines: 1 });
  vmid(ch, y + 2 * u);
  const cn = sp(lab(k, 'classNews', '')).filter(Boolean);
  const nh = (H - M - y - 5.6 * u) / Math.max(1, cn.length);
  cn.forEach((s, i) => {
    const yy = y + 5.6 * u + i * nh;
    c.circle(cx + 1.2 * u, yy + 1 * u, 0.7 * u, t.fill2, 'Bullet');
    vs(c, cx + 3 * u, cw - 3 * u, yy, yy + nh - 1 * u, [{ s, size: 1.35 * u, face: t.bf, color: t.ink, name: 'Class news item', lines: 6 }]);
  });
}

/** Fake product code (stripes) for magazine covers. */
function codeBox(c: Ctx, x: number, y: number, w: number, h: number, ink: string) {
  box(c, x, y, w, h, '#ffffff', 'Code box', 0.4 * c.u);
  let d = '', xx = w * 0.08;
  while (xx < w * 0.92) { const bw = (1 + Math.floor(c.r() * 3)) * w * 0.012; d += `M${r2(xx)} ${r2(h * 0.12)}H${r2(xx + bw)}V${r2(h * 0.78)}H${r2(xx)}Z`; xx += bw + w * 0.014 * (1 + Math.floor(c.r() * 2)); }
  c.path(x, y, w, h, d, ink, 'Code stripes');
}

/* 5 — bold photo magazine cover */
export function t5MgBold(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H, M = 6 * u;
  const t = th(c, k);
  c.bg(t.ink);
  const img = frame(c, 0, 0, W, H, 'rect', hintOf(k, 0), { name: 'Cover photo' });
  void img;
  // dark scrims for legibility
  box(c, 0, 0, W, H * 0.24, { t: 'linear', angle: 180, stops: [{ o: 0, c: '#000000c4' }, { o: 0.6, c: '#00000080' }, { o: 1, c: '#00000000' }] } as never, 'Top scrim');
  box(c, 0, H * 0.52, W, H * 0.48, { t: 'linear', angle: 180, stops: [{ o: 0, c: '#00000000' }, { o: 0.45, c: '#0000008c' }, { o: 1, c: '#000000d1' }] } as never, 'Bottom scrim');
  box(c, 0, 0, W * 0.55, H, { t: 'linear', angle: 90, stops: [{ o: 0, c: '#000000b0' }, { o: 0.7, c: '#00000060' }, { o: 1, c: '#00000000' }] } as never, 'Side scrim');
  const mt = T(c, k.brand, M, M * 0.7, W - 2 * M, 15 * u, '#ffffff', { name: 'Masthead', face: mast(t, k), lines: 1, align: lab(k, 'malign', 'center') as 'center' });
  T(c, `${lab(k, 'edition', 'Issue 12')}  ·  ${k.date ?? ''}`, M, bot(mt) + 0.4 * u, W - 2 * M, 1.4 * u, '#ffffff', { name: 'Issue line', face: t.lf, lines: 1, align: lab(k, 'malign', 'center') as 'center' });
  const cl = items(k).slice(0, 3);
  let y = bot(mt) + 8 * u;
  cl.forEach((s, i) => {
    const r = vs(c, M, W * 0.36, y, y + 16 * u, [
      { s: s[0], size: 4.6 * u, face: t.hf, color: '#ffffff', name: 'Cover line number', lines: 1 },
      { s: s[1], size: 2.1 * u, face: t.bf, color: '#ffffff', name: 'Cover line', lines: 3, gap: 0.3 },
    ]);
    y = r.bottom + 3 * u;
  });
  const by = H * 0.68;
  vs(c, M, W - 2 * M - 16 * u, by, H - M, [
    { s: k.kicker, size: 1.6 * u, face: t.lf, color: '#ffffff', name: 'Kicker', lines: 1 },
    { s: k.head, size: 8 * u, face: t.hf, color: '#ffffff', name: 'Cover headline', lines: 3, gap: 0.6 },
    { s: k.sub, size: 2 * u, face: t.bf, color: '#ffffff', name: 'Cover subline', lines: 3, gap: 1 },
  ], { anchor: 'bottom' });
  codeBox(c, W - M - 13 * u, H - M - 8 * u, 13 * u, 8 * u, '#111111');
  if (k.price) T(c, k.price, W - M - 13 * u, H - M - 11 * u, 13 * u, 1.4 * u, '#ffffff', { name: 'Price', face: t.lf, lines: 1, align: 'center' });
}

/* 6 — geometric illustrated cover: spine masthead, concentric art, cover lines grid */
export function t5MgGeo(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H, M = 6 * u;
  const t = th(c, k);
  const sw = 16 * u;
  box(c, 0, 0, sw, H, t.fill, 'Spine band');
  const mt = T(c, k.brand, 0, 0, H - 2 * M, 11 * u, t.onFill, { name: 'Masthead', face: mast(t, k), lines: 1, align: 'center' });
  mt.rot = -90;
  mt.x = r2(sw / 2 - mt.w / 2); mt.y = r2(H / 2 - mt.h / 2);
  c.overlapOk.add(mt.id);
  const ax = sw + M, aw = W - ax - M, ay = M + 6 * u, ah = H * 0.5;
  T(c, `${lab(k, 'edition', 'Issue 7')}  ·  ${k.date ?? ''}`, ax, M, aw, 1.4 * u, t.mut, { name: 'Issue line', face: t.lf, lines: 1 });
  // art: concentric rings + offset discs + grid of dots
  const cx = ax + aw * 0.55, cy = ay + ah / 2, R = Math.min(aw, ah) * 0.46;
  const kind = lab(k, 'art', 'rings');
  if (kind === 'rings') {
    for (let i = 0; i < 6; i++) { const rr = R * (1 - i * 0.15); c.path(cx - rr, cy - rr, 2 * rr, 2 * rr, pp(ellPts(rr, rr, rr, rr, 0, 72)) + hole(ellPts(rr, rr, rr - R * 0.06, rr - R * 0.06, 0, 72)), i % 2 ? t.fill2 : t.fill, 'Art ring'); }
    c.circle(cx + R * 0.55, cy - R * 0.6, R * 0.22, t.fill2, 'Art disc');
  } else if (kind === 'blocks') {
    const n = 4, s = (R * 2) / n;
    for (let i = 0; i < n * n; i++) {
      const x = cx - R + (i % n) * s, y = cy - R + Math.floor(i / n) * s, v = Math.floor(c.r() * 4);
      const col = [t.fill, t.fill2, mix(t.fill, t.bg, 0.5), t.ink][v]!;
      if (v === 0) c.circle(x + s / 2, y + s / 2, s / 2, col, 'Art tile');
      else if (v === 1) c.path(x, y, s, s, `M0 ${r2(s)}A${r2(s)} ${r2(s)} 0 0 1 ${r2(s)} 0V${r2(s)}Z`, col, 'Art tile');
      else if (v === 2) box(c, x, y, s, s, col, 'Art tile');
      else c.path(x, y, s, s, `M0 0H${r2(s)}L0 ${r2(s)}Z`, col, 'Art tile');
    }
  } else {
    for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI * 2; c.circle(cx + Math.cos(a) * R * 0.55, cy + Math.sin(a) * R * 0.55, R * 0.42, i % 2 ? t.fill2 : t.fill, 'Art petal', { opacity: 0.85 }); }
    c.circle(cx, cy, R * 0.3, t.bg, 'Art centre');
  }
  let y = ay + ah + 4 * u;
  const r = vs(c, ax, aw, y, y + 26 * u, [
    { s: k.kicker, size: 1.6 * u, face: t.lf, color: t.acc, name: 'Kicker', lines: 1 },
    { s: k.head, size: 7 * u, face: t.hf, color: t.ink, name: 'Cover headline', lines: 3, gap: 0.6 },
    { s: k.sub, size: 1.9 * u, face: t.bf, color: t.mut, name: 'Cover subline', lines: 3, gap: 1 },
  ]);
  y = r.bottom + 3 * u;
  hr(c, ax, y, aw, t.ink, 0.15 * u, 'Cover rule');
  y += 2.4 * u;
  const cl = items(k).slice(0, 3);
  const cw = (aw - 4 * u) / 3;
  cl.forEach((s, i) => {
    const x = ax + i * (cw + 2 * u);
    vs(c, x, cw, y, H - M - 10 * u, [
      { s: s[0], size: 3.4 * u, face: t.nf, color: t.acc, name: 'Cover line number', lines: 1 },
      { s: s[1], size: 2 * u, face: t.bf, color: t.ink, name: 'Cover line', lines: 5, gap: 0.4 },
    ]);
  });
  codeBox(c, W - M - 12 * u, H - M - 7 * u, 12 * u, 7 * u, '#111111');
  if (k.price) T(c, k.price, ax, H - M - 3 * u, aw * 0.5, 1.4 * u, t.ink, { name: 'Price', face: t.lf, lines: 1 });
}

/* 7 — circle-photo cover: centred masthead, ring photo, numbered lines, issue band */
export function t5MgCircle(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H, M = 6 * u;
  const t = th(c, k);
  const mt = T(c, k.brand, M, M, W - 2 * M, 13 * u, t.ink, { name: 'Masthead', face: mast(t, k), lines: 1, align: 'center' });
  box(c, 0, bot(mt) + 1 * u, W, 3 * u, t.fill, 'Issue band');
  const ib = T(c, `${lab(k, 'edition', 'Issue 3')}   ·   ${k.date ?? ''}   ·   ${k.price ?? ''}`, M, bot(mt) + 1 * u, W - 2 * M, 1.25 * u, t.onFill, { name: 'Issue line', face: t.lf, lines: 1, align: 'center' });
  vmid(ib, bot(mt) + 2.5 * u);
  const R = W * 0.3, cx = W / 2, cy = bot(mt) + 6 * u + R + 2 * u;
  c.path(cx - R - 2 * u, cy - R - 2 * u, 2 * R + 4 * u, 2 * R + 4 * u, pp(ellPts(R + 2 * u, R + 2 * u, R + 2 * u, R + 2 * u, 0, 80)) + hole(ellPts(R + 2 * u, R + 2 * u, R + 1 * u, R + 1 * u, 0, 80)), t.fill2, 'Photo ring');
  frame(c, cx - R, cy - R, 2 * R, 2 * R, 'circle', hintOf(k, 0), { name: 'Cover photo' });
  let y = cy + R + 5 * u;
  const r = vs(c, M, W - 2 * M, y, y + 22 * u, [
    { s: k.kicker, size: 1.6 * u, face: t.lf, color: t.acc, name: 'Kicker', lines: 1 },
    { s: k.head, size: 7.6 * u, face: t.hf, color: t.ink, name: 'Cover headline', lines: 2, gap: 0.6 },
  ], { align: 'center' });
  y = r.bottom + 3 * u;
  const cl = items(k).slice(0, 4);
  const cw = (W - 2 * M - 6 * u) / 4;
  cl.forEach((s, i) => {
    const x = M + i * (cw + 2 * u);
    if (i) vr(c, x - 1 * u, y, H - M - y - 2 * u, mix(t.ink, t.bg, 0.8), Math.max(2, 0.08 * u), 'Line rule');
    vs(c, x, cw, y, H - M - 2 * u, [
      { s: String(i + 1).padStart(2, '0'), size: 3 * u, face: t.nf, color: t.acc, name: 'Cover line number', lines: 1 },
      { s: s[0], size: 2.4 * u, face: t.hf, color: t.ink, name: 'Cover line title', lines: 2, gap: 0.4 },
      { s: s[1], size: 1.8 * u, face: t.bf, color: t.mut, name: 'Cover line', lines: 4, gap: 0.3 },
    ]);
  });
}
void on;
