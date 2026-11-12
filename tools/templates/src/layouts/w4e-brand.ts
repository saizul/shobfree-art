/**
 * W4-E brand kits: 6-page brand guideline decks (16:9). Pages: cover, logo, colour, typography, values / voice,
 * applications. Two original systems: e4BrandKit (light, top rule + section numbers) and e4BrandBook (sidebar index).
 * Colours, HEX / RGB values and font names are read from the template's own palette and font pair.
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import { shadow } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { hexToRgb } from '../color.ts';
import { pill } from './common.ts';
import { emblemMark, drawMark, miniLogo, word, vc, withAlpha, lin, dk, lt, onColor, parts, gridD, type MarkKind } from './w4e-kit.ts';

const fontName = (id: string) => id.split('-').map((w) => (/^(dm|ibm|eb)$/.test(w) ? w.toUpperCase() : w[0]!.toUpperCase() + w.slice(1))).join(' ');
const swatches = (c: Ctx) => {
  const p = c.pal;
  return [
    { n: 'Primary', c: p.accent }, { n: 'Secondary', c: p.accent2 }, { n: 'Ink', c: p.ink }, { n: 'Background', c: p.bg }, { n: 'Support', c: p.dark ? p.surface : p.muted },
  ];
};
const rgb = (h: string) => hexToRgb(h).join(' · ');
/** Logo lockup used on every page: container mark + wordmark (+ descriptor). */
function lockup(c: Ctx, k: Copy, cx: number, cy: number, s: number, o: { bg: string; fg: string; ink: string; sub?: string; shape?: string; vertical?: boolean }): Obj[] {
  const out: Obj[] = [];
  if (o.vertical) {
    out.push(...emblemMark(c, k, cx - s / 2, cy - s * 0.95, s, { shape: o.shape ?? k.labels?.shape ?? 'squircle', bg: o.bg, fg: o.fg }));
    out.push(word(c, k.brand ?? '', { cx, y: cy + s * 0.2, w: s * 4, size: s * 0.32, color: o.ink, name: 'Wordmark' }));
    return out;
  }
  const m = emblemMark(c, k, 0, cy - s / 2, s, { shape: o.shape ?? k.labels?.shape ?? 'squircle', bg: o.bg, fg: o.fg });
  const t = c.hug(word(c, k.brand ?? '', { x: s * 1.3, y: 0, w: c.W * 0.5, size: s * 0.44, color: o.ink, align: 'left', name: 'Wordmark' }), 0);
  vc(t, o.sub ? cy - s * 0.12 : cy);
  out.push(...m, t);
  if (o.sub) { const d = c.hug(word(c, o.sub, { x: s * 1.3, y: t.y + t.h + s * 0.04, w: c.W * 0.5, size: Math.max(s * 0.15, c.minFont), role: 'label', color: o.ink, align: 'left', name: 'Descriptor' }), 0); out.push(d); }
  const minX = Math.min(...out.map((o2) => o2.x)), maxX = Math.max(...out.map((o2) => o2.x + o2.w));
  for (const ob of out) ob.x += cx - (minX + maxX) / 2;
  return out;
}

/* ---------------- e4BrandKit (light) ---------------- */
function kitHeader(c: Ctx, k: Copy, no: string, title: string, intro?: string) {
  const { W, u, pal } = c;
  const M = 8 * u;
  c.text(no, { x: M, y: 7 * u, w: 20 * u, size: 3 * u, role: 'label', name: 'Section number', color: pal.accent, maxLines: 1 });
  c.text(title, { x: M, y: 10.5 * u, w: W * 0.5, size: 8 * u, role: 'head', name: 'Section title', color: pal.ink, maxLines: 1 });
  if (intro) c.text(intro, { x: W * 0.56, y: 9 * u, w: W * 0.44 - M, size: 2.6 * u, name: 'Section intro', color: pal.muted, maxLines: 3 });
  c.rect(M, 22 * u, W - 2 * M, 0.3 * u, withAlpha(pal.ink, 0.25), 'Header rule');
  const f = c.text(`${k.brand ?? ''} · Brand guidelines`, { x: M, y: c.H - 6.5 * u, w: W * 0.5, size: 2.3 * u, role: 'label', name: 'Footer', color: pal.muted, maxLines: 1 });
  void f;
}

export function e4BrandKit(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const M = 8 * u;
  // 1 cover
  c.bg(pal.bg);
  const pw = W * 0.4;
  c.rect(W - pw, 0, pw, H, pal.accent, 'Cover panel');
  drawMark(c, (k.labels?.mark ?? 'petals') as MarkKind, W - pw * 0.62, H * 0.1, pw * 0.9, { a: withAlpha(pal.onAccent, 0.1), b: withAlpha(pal.onAccent, 0.16), c: withAlpha(pal.onAccent, 0.07), x: pal.accent }, 'Cover pattern');
  lockup(c, k, (W - pw) / 2, H * 0.44, 16 * u, { bg: pal.accent, fg: pal.onAccent, ink: pal.ink, sub: k.head });
  word(c, k.sub ?? '', { cx: (W - pw) / 2, y: H * 0.62, w: W - pw - 16 * u, size: 3 * u, role: 'body', color: pal.muted, name: 'Tagline' });
  c.fitStack(() => [
    word(c, 'Brand guidelines', { x: W - pw + 7 * u, y: 0, w: pw - 14 * u, size: 6.4 * u, color: pal.onAccent, align: 'left', lines: 2, lineH: 1, name: 'Cover title' }),
    word(c, L2(k, 'version', 'Version 1.0 · 2027'), { x: W - pw + 7 * u, y: 0, w: pw - 14 * u, size: 2.6 * u, role: 'label', color: pal.onAccent, align: 'left', name: 'Version' }),
  ], { y0: H * 0.6, y1: H - 8 * u, gap: () => 2 * u, anchor: 'bottom' });
  // 2 logo
  c.newPage('Logo');
  kitHeader(c, k, '01', 'Logo', 'Use the full lockup wherever there is room. Keep clear space equal to the height of the mark on every side.');
  const tw = (W - 2 * M - 2 * 3 * u) / 3, ty = 28 * u, th = H - ty - 12 * u;
  const tiles: [string, string, string, string, string][] = [
    ['Primary', pal.bg === '#ffffff' ? '#f6f6f6' : pal.surface, pal.accent, pal.onAccent, pal.ink],
    ['Reversed', pal.accent, pal.onAccent, pal.accent, pal.onAccent],
    ['One colour', pal.ink, pal.bg, pal.ink, pal.bg],
  ];
  tiles.forEach(([n, bg, mb, mf, ink], i) => {
    const x = M + i * (tw + 3 * u);
    c.rect(x, ty, tw, th, bg, `${n} tile`, { radius: 1.6 * u, ...(i === 0 ? { stroke: { c: withAlpha(pal.ink, 0.12), w: 0.15 * u } } : {}) });
    lockup(c, k, x + tw / 2, ty + th * 0.48, 9 * u, { bg: mb, fg: mf, ink, vertical: true });
    c.text(n, { x: x + 3 * u, y: ty + th - 6 * u, w: tw - 6 * u, size: 2.3 * u, role: 'label', name: 'Tile label', color: ink, maxLines: 1 });
  });
  // 3 colour
  c.newPage('Colour');
  kitHeader(c, k, '02', 'Colour', 'Lead with the primary colour. The secondary colour is for highlights only, never for long text.');
  const sw = swatches(c), cw = (W - 2 * M - 4 * 2.4 * u) / 5;
  sw.forEach((s, i) => {
    const x = M + i * (cw + 2.4 * u), y = 28 * u, h = H - y - 12 * u;
    c.rect(x, y, cw, h * 0.62, s.c, `${s.n} swatch`, { radius: 1.4 * u, stroke: { c: withAlpha(pal.ink, 0.12), w: 0.15 * u } });
    c.text(s.n, { x, y: y + h * 0.62 + 2.4 * u, w: cw, size: 3 * u, role: 'head', name: 'Colour name', color: pal.ink, maxLines: 1 });
    c.text(`HEX ${s.c.toUpperCase()}`, { x, y: y + h * 0.62 + 7.4 * u, w: cw, size: 2.3 * u, role: 'label', name: 'HEX', color: pal.muted, maxLines: 1 });
    c.text(`RGB ${rgb(s.c)}`, { x, y: y + h * 0.62 + 11 * u, w: cw, size: 2.3 * u, name: 'RGB', color: pal.muted, maxLines: 1 });
  });
  // 4 type
  c.newPage('Typography');
  kitHeader(c, k, '03', 'Typography', 'Two typefaces, both free and open licence. Headlines in the display face, everything else in the text face.');
  const hf = fontName(c.fp.head.font), bf = fontName(c.fp.body.font);
  const colW = (W - 2 * M - 6 * u) / 2;
  [[hf, 'head', 'Headlines'], [bf, 'body', 'Body text']].forEach(([name, role, use], i) => {
    const x = M + i * (colW + 6 * u), y = 28 * u;
    c.rect(x, y, colW, H - y - 12 * u, i ? pal.surface : withAlpha(pal.accent, 0.08), `${use} card`, { radius: 1.6 * u, ...(i ? { stroke: { c: withAlpha(pal.ink, 0.12), w: 0.15 * u } } : {}) });
    c.text('Aa', { x: x + 4 * u, y: y + 3 * u, w: colW * 0.5, size: 22 * u, role: role as 'head', name: 'Specimen', color: i ? pal.ink : pal.accent, maxLines: 1, lineH: 1 });
    c.text(name!, { x: x + 4 * u, y: y + 28 * u, w: colW - 8 * u, size: 4 * u, role: 'head', name: 'Font name', color: pal.ink, maxLines: 1 });
    c.text(`${use} · ABCDEFGHIJKLM abcdefghijklm 0123456789`, { x: x + 4 * u, y: y + 34 * u, w: colW - 8 * u, size: 2.4 * u, role: role as 'body', name: 'Alphabet', color: pal.muted, maxLines: 2 });
  });
  // 5 values
  c.newPage('Values');
  kitHeader(c, k, '04', 'What we stand for', k.body ?? 'Our voice is warm, clear and direct. We write like we talk to a friend who is busy.');
  const vals = (k.items ?? []).slice(0, 3).map(parts), vw = (W - 2 * M - 2 * 3 * u) / 3;
  vals.forEach(([t, d], i) => {
    const x = M + i * (vw + 3 * u), y = 30 * u, h = H - y - 14 * u;
    c.rect(x, y, vw, h, i === 1 ? pal.accent : pal.surface, 'Value card', { radius: 2 * u, ...(i === 1 ? {} : { stroke: { c: withAlpha(pal.ink, 0.12), w: 0.15 * u } }) });
    const ink = i === 1 ? pal.onAccent : pal.ink;
    c.icon(k.icons?.[i] ?? 'ph:star-fill', x + 4 * u, y + 4 * u, 8 * u, i === 1 ? pal.onAccent : pal.accent, 'Value icon');
    c.text(t ?? '', { x: x + 4 * u, y: y + 15 * u, w: vw - 8 * u, size: 4.4 * u, role: 'head', name: 'Value', color: ink, maxLines: 2 });
    c.text(d ?? '', { x: x + 4 * u, y: y + 22 * u, w: vw - 8 * u, size: 2.5 * u, name: 'Value text', color: ink, maxLines: 5 });
  });
  // 6 applications
  c.newPage('Applications');
  kitHeader(c, k, '05', 'In use', 'Cards, social posts and the app icon share one layout rule: mark top-left, generous space, one accent.');
  const bx = M, by = 32 * u, bw = 48 * u, bh = 28 * u;
  c.rect(bx, by, bw, bh, pal.accent, 'Business card back', { radius: 1 * u, shadow: shadow(withAlpha('#000000', 0.18), 0, 0.8 * u, 2 * u) });
  lockup(c, k, bx + bw / 2, by + bh / 2, 6.4 * u, { bg: pal.onAccent, fg: pal.accent, ink: pal.onAccent });
  const fx = bx + 10 * u, fy = by + bh + 4 * u;
  c.rect(fx, fy, bw, bh, '#ffffff', 'Business card front', { radius: 1 * u, shadow: shadow(withAlpha('#000000', 0.18), 0, 0.8 * u, 2 * u) });
  c.text(L2(k, 'person', 'Alex Morgan'), { x: fx + 4 * u, y: fy + 5 * u, w: bw - 8 * u, size: 3.4 * u, role: 'head', name: 'Card name', color: '#1a1a1a', maxLines: 1 });
  c.text(`${L2(k, 'role', 'Founder')}\n${k.email ?? 'hello@brand.example'}\n${k.web ?? 'brand.example'}`, { x: fx + 4 * u, y: fy + 11 * u, w: bw - 8 * u, size: 2.3 * u, name: 'Card details', color: '#3f3f46', maxLines: 3 });
  const sx = W * 0.5, ss = 52 * u, sy = 30 * u;
  c.rect(sx, sy, ss, ss, lin(150, pal.accent, dk(pal.accent, 0.25)), 'Social post', { radius: 1.6 * u, shadow: shadow(withAlpha('#000000', 0.18), 0, 0.8 * u, 2 * u) });
  miniLogo(c, k, sx + 4 * u, sy + 6 * u, 5 * u, { bg: pal.onAccent, fg: pal.accent, ink: pal.onAccent, maxW: ss - 14 * u });
  c.fitStack((s) => [word(c, k.sub ?? '', { x: sx + 4 * u, y: 0, w: ss - 8 * u, size: 5.6 * u * s, color: pal.onAccent, align: 'left', lines: 4, lineH: 1.04, name: 'Post text' })], { y0: sy + 14 * u, y1: sy + ss - 5 * u, gap: () => 0, anchor: 'bottom' });
  const ax = sx + ss + 6 * u, as = 22 * u;
  emblemMark(c, k, ax, sy + 4 * u, as, { shape: 'squircle', bg: lin(140, lt(pal.accent, 0.1), dk(pal.accent, 0.25)), fg: onColor(pal.accent) });
  c.text('App icon', { x: ax, y: sy + as + 6 * u, w: as + 6 * u, size: 2.3 * u, role: 'label', name: 'App label', color: pal.muted, maxLines: 1 });
}
const L2 = (k: Copy, key: string, d: string) => k.labels?.[key] ?? d;

/* ---------------- e4BrandBook (sidebar index) ---------------- */
const SECTIONS = ['Cover', 'Logo', 'Colour', 'Type', 'Imagery', 'In use'];
function side(c: Ctx, k: Copy, idx: number): { x0: number } {
  const { W, H, u, pal } = c;
  const sw = W * 0.2, bg = pal.dark ? pal.surface : pal.ink, ink = pal.dark ? pal.ink : pal.bg;
  c.rect(0, 0, sw, H, bg, 'Sidebar');
  miniLogo(c, k, 4 * u, 9 * u, 5 * u, { bg: pal.accent, fg: pal.onAccent, ink, maxW: sw - 14 * u });
  SECTIONS.forEach((s, i) => {
    const y = 26 * u + i * 7 * u, on = i === idx;
    if (on) c.rect(0, y - 1.2 * u, 1 * u, 5 * u, pal.accent, 'Current marker');
    c.text(`0${i}  ${s}`, { x: 4 * u, y, w: sw - 8 * u, size: 2.6 * u, role: on ? 'head' : 'label', name: 'Index item', color: on ? ink : withAlpha(ink, 0.75), maxLines: 1 });
  });
  c.text(L2(k, 'version', 'Brand book · 2027'), { x: 4 * u, y: H - 8 * u, w: sw - 8 * u, size: 2.2 * u, name: 'Version', color: withAlpha(ink, 0.8), maxLines: 2 });
  return { x0: sw + 7 * u };
}
const bookTitle = (c: Ctx, x: number, t: string, sub?: string) => {
  const { W, u, pal } = c;
  c.text(t, { x, y: 7 * u, w: W - x - 7 * u, size: 7 * u, role: 'head', name: 'Page title', color: pal.ink, maxLines: 1 });
  if (sub) c.text(sub, { x, y: 16.5 * u, w: (W - x) * 0.7, size: 2.6 * u, name: 'Page intro', color: pal.muted, maxLines: 2 });
};

export function e4BrandBook(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  // 1 cover: full accent with mark pattern
  c.bg(pal.accent);
  const s0 = 26 * u;
  for (let j = 0; j < 3; j++) for (let i = 0; i < 6; i++) {
    if ((i + j) % 2) continue;
    drawMark(c, (k.labels?.mark ?? 'blocks') as MarkKind, i * (s0 + 8 * u) + 2 * u, j * (s0 + 10 * u) + 4 * u, s0, { a: withAlpha(pal.onAccent, 0.12), b: withAlpha(pal.onAccent, 0.08), c: withAlpha(pal.onAccent, 0.1), x: pal.accent }, 'Pattern');
  }
  const cw = W * 0.46, ch = H * 0.5;
  c.rect(W - cw - 8 * u, H - ch - 8 * u, cw, ch, pal.bg, 'Cover card', { radius: 2 * u, shadow: shadow(withAlpha('#000000', 0.2), 0, 1 * u, 3 * u) });
  lockup(c, k, W - cw / 2 - 8 * u, H - ch - 8 * u + ch * 0.36, 11 * u, { bg: pal.accent, fg: pal.onAccent, ink: pal.ink, sub: k.head });
  word(c, 'Brand book', { cx: W - cw / 2 - 8 * u, y: H - 8 * u - ch * 0.3, w: cw - 10 * u, size: 4.4 * u, color: pal.ink, name: 'Cover title' });
  word(c, k.sub ?? '', { cx: W - cw / 2 - 8 * u, y: H - 8 * u - ch * 0.16, w: cw - 10 * u, size: 2.5 * u, role: 'body', color: pal.muted, name: 'Tagline' });
  // 2 logo construction
  c.newPage('Logo', pal.bg);
  let { x0 } = side(c, k, 1);
  bookTitle(c, x0, 'Logo & clear space', 'The mark sits on a simple grid. Leave at least one mark-width of space around the full logo.');
  const gx = x0, gy = 26 * u, gw = W - x0 - 7 * u, gh = H - gy - 8 * u;
  c.rect(gx, gy, gw, gh, pal.dark ? pal.surface : '#ffffff', 'Grid card', { radius: 1.4 * u, stroke: { c: withAlpha(pal.ink, 0.15), w: 0.15 * u } });
  c.path(gx, gy, gw, gh, gridD(gw, gh, 4 * u, 0.08 * u), withAlpha(pal.ink, 0.12), 'Construction grid', { mask: { d: 'M0 0H1V1H0Z' } });
  const ms = 22 * u, lcx = gx + gw / 2, lcy = gy + gh / 2;
  c.rect(lcx - 40 * u, lcy - ms / 2 - 6 * u, 80 * u, ms + 12 * u, { t: 'none' }, 'Clear space', { stroke: { c: pal.accent, w: 0.2 * u, dash: [1 * u, 0.7 * u] } });
  lockup(c, k, lcx, lcy, ms, { bg: pal.accent, fg: pal.onAccent, ink: pal.ink });
  c.text('x = clear space', { x: gx + 3 * u, y: gy + gh - 6 * u, w: 40 * u, size: 2.3 * u, role: 'label', name: 'Note', color: pal.accent, maxLines: 1 });
  // 3 colour stripes
  c.newPage('Colour', pal.bg);
  ({ x0 } = side(c, k, 2));
  bookTitle(c, x0, 'Colour', 'Proportions matter: lots of background, a confident block of primary, small touches of secondary.');
  const sw = swatches(c), weights = [0.28, 0.16, 0.18, 0.22, 0.16];
  let sx = x0;
  const sy = 28 * u, sh = H - sy - 8 * u, total = W - x0 - 7 * u;
  [sw[3]!, sw[0]!, sw[2]!, sw[1]!, sw[4]!].forEach((s, i) => {
    const w = total * weights[i]!;
    c.rect(sx, sy, w, sh, s.c, `${s.n} band`, { stroke: { c: withAlpha(pal.ink, 0.12), w: 0.12 * u } });
    const ink = onColor(s.c);
    c.text(s.n, { x: sx + 2 * u, y: sy + sh - 15 * u, w: w - 3 * u, size: 2.8 * u, role: 'head', name: 'Colour name', color: ink, maxLines: 1 });
    c.text(s.c.toUpperCase(), { x: sx + 2 * u, y: sy + sh - 10.5 * u, w: w - 3 * u, size: 2.3 * u, role: 'label', name: 'HEX', color: ink, maxLines: 1 });
    c.text(rgb(s.c), { x: sx + 2 * u, y: sy + sh - 6.6 * u, w: w - 3 * u, size: 2.2 * u, name: 'RGB', color: ink, maxLines: 1 });
    sx += w;
  });
  // 4 type specimen
  c.newPage('Type', pal.bg);
  ({ x0 } = side(c, k, 3));
  bookTitle(c, x0, 'Typography');
  const hf = fontName(c.fp.head.font), bf = fontName(c.fp.body.font);
  c.text('Aa', { x: x0, y: 22 * u, w: 40 * u, size: 30 * u, role: 'head', name: 'Specimen', color: pal.accent, maxLines: 1, lineH: 1 });
  c.text(`${hf}\nHeadlines and titles`, { x: x0, y: 58 * u, w: 40 * u, size: 2.8 * u, role: 'label', name: 'Head font', color: pal.ink, maxLines: 2 });
  const tx = x0 + 46 * u, tw = W - tx - 7 * u;
  c.fitStack(() => [
    c.text(k.brand ?? '', { x: tx, y: 0, w: tw, size: 7 * u, role: 'head', name: 'H1 sample', color: pal.ink, maxLines: 1 }),
    c.text(k.sub ?? '', { x: tx, y: 0, w: tw, size: 4 * u, role: 'head', name: 'H2 sample', color: pal.ink, maxLines: 2 }),
    c.text(k.body ?? 'We keep sentences short and words plain. Every message should make sense at a glance.', { x: tx, y: 0, w: tw, size: 2.5 * u, name: 'Body sample', color: pal.muted, maxLines: 4 }),
    c.text(`${bf} · body text and interface`, { x: tx, y: 0, w: tw, size: 2.3 * u, role: 'label', name: 'Body font', color: pal.accent, maxLines: 2 }),
  ], { y0: 24 * u, y1: H - 8 * u, gap: () => 3 * u, anchor: 'top' });
  // 5 imagery + voice
  c.newPage('Imagery', pal.bg);
  ({ x0 } = side(c, k, 4));
  bookTitle(c, x0, 'Imagery & voice', 'Natural light, real places, honest detail. No stock smiles.');
  const iw = (W - x0 - 7 * u - 2 * 2 * u) / 3, iy = 26 * u, ih = 32 * u;
  for (let i = 0; i < 3; i++) c.photo(x0 + i * (iw + 2 * u), iy, iw, ih, 'rounded', undefined, {}, k.labels?.[`photo${i + 1}`] ?? k.labels?.photo);
  const words = (k.items ?? []).map((x) => parts(x)[0] ?? '').slice(0, 3);
  let px = x0;
  const vy = iy + ih + 8 * u;
  c.text('We sound', { x: x0, y: vy, w: 40 * u, size: 2.6 * u, role: 'label', name: 'Voice label', color: pal.muted, maxLines: 1 });
  for (const w of words) { const [r] = pill(c, w, { x: px, y: vy + 5 * u, size: 3.2 * u, bg: pal.accent, color: pal.onAccent, name: 'Voice word' }); px = r.x + r.w + 2 * u; }
  // 6 in use: letterhead + email signature
  c.newPage('In use', pal.bg);
  ({ x0 } = side(c, k, 5));
  bookTitle(c, x0, 'In use');
  const lw = 44 * u, lh = lw * 1.414 * 0.8, ly = 22 * u;
  c.rect(x0, ly, lw, lh, '#ffffff', 'Letterhead', { shadow: shadow(withAlpha('#000000', 0.15), 0, 0.8 * u, 2 * u) });
  c.rect(x0, ly, lw, 1.4 * u, pal.accent, 'Letterhead band');
  miniLogo(c, k, x0 + 4 * u, ly + 7 * u, 3.6 * u, { bg: pal.accent, fg: pal.onAccent, ink: '#1a1a1a', maxW: lw - 12 * u });
  for (let i = 0; i < 7; i++) c.rect(x0 + 4 * u, ly + 16 * u + i * 3.4 * u, (lw - 8 * u) * (i === 6 ? 0.5 : 1), 0.8 * u, '#e4e4e7', 'Text line');
  const ex = x0 + lw + 8 * u, ew = W - ex - 7 * u, eh = 24 * u;
  c.rect(ex, ly, ew, eh, '#ffffff', 'Email signature', { radius: 1 * u, shadow: shadow(withAlpha('#000000', 0.15), 0, 0.8 * u, 2 * u) });
  c.rect(ex + 4 * u, ly + 4 * u, 0.5 * u, eh - 8 * u, pal.accent, 'Signature rule');
  c.text(L2(k, 'person', 'Alex Morgan'), { x: ex + 7 * u, y: ly + 4 * u, w: ew - 10 * u, size: 3.2 * u, role: 'head', name: 'Signature name', color: '#1a1a1a', maxLines: 1 });
  c.text(`${L2(k, 'role', 'Founder')} · ${k.brand ?? ''}\n${k.email ?? 'hello@brand.example'} · ${k.web ?? 'brand.example'}`, { x: ex + 7 * u, y: ly + 9.5 * u, w: ew - 10 * u, size: 2.3 * u, name: 'Signature details', color: '#3f3f46', maxLines: 3 });
  const ty2 = ly + eh + 5 * u, th2 = H - ty2 - 8 * u;
  c.rect(ex, ty2, ew, th2, pal.accent, 'Tote bag', { radius: 1.4 * u });
  lockup(c, k, ex + ew / 2, ty2 + th2 / 2, 8 * u, { bg: pal.onAccent, fg: pal.accent, ink: pal.onAccent });
}
