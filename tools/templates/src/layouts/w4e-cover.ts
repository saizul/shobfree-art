/**
 * W4-E YouTube thumbnails (1280 x 720) and podcast covers (3000 x 3000). Original compositions; photos only from
 * the project's CC0 set (no faces), drawings are our own geometry.
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import { shadow, rad } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { pill } from './common.ts';
import { L, drawMark, miniLogo, word, vc, withAlpha, lin, dk, lt, onColor, scrim, arrowD, micD, headphonesD, eqBars, pp, rrect, ringD, parts, hcenter, type MarkKind } from './w4e-kit.ts';

const ph = (k: Copy, key = 'photo') => L(k, key) || undefined;

/* ======================= YouTube thumbnails ======================= */

/** Big words left (second line on a highlight block), tilted framed photo right, hand-drawn arrow. */
export function e4YttBig(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  c.circle(W * 0.78, H * 0.5, 46 * u, withAlpha(pal.accent2, 0.5), 'Glow disc');
  const pw = W * 0.4, phh = H * 0.7, px = W * 0.56, py = (H - phh) / 2;
  c.photo(px, py, pw, phh, 'none', undefined, { rot: 3, stroke: { c: '#ffffff', w: 1.4 * u }, shadow: shadow(withAlpha('#000000', 0.35), 0, 1.4 * u, 3 * u) }, ph(k));
  const M = 6 * u, w = px - M - 4 * u;
  if (k.kicker) pill(c, k.kicker, { x: M, y: M, size: 3.6 * u, bg: pal.ink, color: pal.bg, name: 'Badge', radius: 0.8 * u });
  c.fitStack((s) => [
    word(c, k.head ?? '', { x: M, y: 0, w, size: 15 * u * s, color: pal.ink, align: 'left', lines: 2, lineH: 0.98, name: 'Headline' }),
    k.head2 ? c.hug(word(c, k.head2, { x: M + 1.6 * u, y: 0, w: w - 3.2 * u, size: 13 * u * s, color: pal.onAccent, align: 'left', lines: 1, lineH: 1.05, name: 'Highlight', extra: { bgBox: { c: pal.accent, pad: 1.6 * u, radius: 0.8 * u } } }), 0) : null,
  ], { y0: M + 9 * u, y1: H - M, gap: () => 3.6 * u, anchor: 'middle' });
  c.path(px - 16 * u, H * 0.66, 18 * u, 12 * u, arrowD(18 * u, 12 * u, 1.3 * u), pal.ink, 'Arrow');
}

/** Versus: two photos side by side, VS disc in the middle, labels on each half, title bar on top. */
export function e4YttVersus(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg('#111111');
  const hw = W / 2;
  c.photo(0, 0, hw - 0.6 * u, H, 'none', undefined, {}, ph(k));
  c.photo(hw + 0.6 * u, 0, hw - 0.6 * u, H, 'none', undefined, {}, ph(k, 'photo2'));
  scrim(c, 0, H * 0.5, W, H * 0.5, '#000000', 180, 0, 0.85);
  const [a, b] = [k.items?.[0] ?? 'Option A', k.items?.[1] ?? 'Option B'];
  word(c, a, { cx: hw / 2, y: H - 22 * u, w: hw - 18 * u, size: 10 * u, color: '#ffffff', name: 'Left label' });
  word(c, b, { cx: hw * 1.5, y: H - 22 * u, w: hw - 18 * u, size: 10 * u, color: '#ffffff', name: 'Right label' });
  const r = 11 * u;
  c.circle(hw, H * 0.56, r + 1.2 * u, '#ffffff', 'VS ring');
  c.circle(hw, H * 0.56, r, pal.accent, 'VS disc');
  const vs = word(c, 'VS', { cx: hw, y: 0, w: 2 * r, size: 8.5 * u, color: pal.onAccent, lineH: 1, name: 'VS' });
  vc(vs, H * 0.56);
  const bar = c.rect(0, 0, W, 17 * u, pal.accent2 === '#ffffff' ? pal.ink : withAlpha('#000000', 0.78), 'Title bar');
  void bar;
  const t = word(c, k.head ?? '', { cx: W / 2, y: 0, w: W - 12 * u, size: 8 * u, color: '#ffffff', lineH: 1, name: 'Headline' });
  vc(t, 8.5 * u);
}

/** Giant number + headline + icon chips; small round photo. */
export function e4YttNumber(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(lin(120, pal.bg, pal.bg2));
  const n = c.text(L(k, 'num', '5'), { x: 2 * u, y: 0, w: W * 0.36, size: 82 * u, role: 'head', name: 'Number', color: pal.accent, align: 'center', maxLines: 1, lineH: 1, minSize: 1, extra: { shadow: shadow(withAlpha('#000000', 0.25), 1 * u, 1.4 * u, 0) } });
  vc(n, H * 0.52);
  const x0 = W * 0.39, w = W - x0 - 6 * u;
  c.fitStack((s) => [
    k.kicker ? word(c, k.kicker, { x: x0, y: 0, w, size: 3.8 * u, role: 'label', color: pal.accent, align: 'left', name: 'Kicker' }) : null,
    word(c, k.head ?? '', { x: x0, y: 0, w, size: 11.5 * u * s, color: pal.ink, align: 'left', lines: 3, lineH: 1, name: 'Headline' }),
    chips(c, k, x0, 3.4 * u, pal.surface, pal.ink, pal.accent),
  ], { y0: 7 * u, y1: H - 7 * u, gap: (s) => [2 * u * s, 4 * u * s], anchor: 'middle' });
}
function chips(c: Ctx, k: Copy, x: number, size: number, bg: string, ink: string, acc: string): Obj[] {
  const out: Obj[] = [];
  let cx = x;
  (k.items ?? []).slice(0, 3).forEach((it, i) => {
    const t = c.hug(c.text(it, { x: cx + size * 2.6, y: size * 0.7, w: c.W * 0.3, size, role: 'label', name: 'Chip text', color: ink, maxLines: 1 }), 0);
    const r = c.rect(cx, 0, t.w + size * 3.8, t.h + size * 1.4, bg, 'Chip', { radius: size * 0.5 });
    const ic = c.icon(k.icons?.[i] ?? 'ph:check-circle-fill', cx + size * 0.7, (t.h + size * 1.4) / 2 - size * 0.7, size * 1.4, acc, 'Chip icon');
    c.front(t);
    out.push(r, ic, t);
    cx += r.w + size;
  });
  return out;
}

/** How-to steps: title on top, three numbered step cards with icons, logo bottom. */
export function e4YttSteps(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.accent);
  const ink = pal.onAccent;
  const t = word(c, k.head ?? '', { cx: W / 2, y: 6 * u, w: W - 14 * u, size: 11 * u, color: ink, lines: 2, lineH: 1, name: 'Headline' });
  const items = (k.items ?? []).slice(0, 3);
  const n = items.length || 3, g = 4 * u, cw = (W - 12 * u - (n - 1) * g) / n, ch = H * 0.44, cy = Math.max(t.y + t.h + 5 * u, H * 0.36);
  items.forEach((it, i) => {
    const x = 6 * u + i * (cw + g);
    c.rect(x, cy, cw, ch, pal.surface, 'Step card', { radius: 2 * u, shadow: shadow(withAlpha('#000000', 0.22), 0, 1 * u, 2 * u), rot: i === 1 ? 0 : i ? 2 : -2 });
    c.circle(x + 7 * u, cy + 7 * u, 4.6 * u, pal.ink, 'Step number disc');
    const nt = word(c, String(i + 1), { cx: x + 7 * u, y: 0, w: 9 * u, size: 5 * u, color: pal.surface, lineH: 1, name: 'Step number' });
    vc(nt, cy + 7 * u);
    c.icon(k.icons?.[i] ?? 'ph:star-fill', x + cw / 2 - 7 * u, cy + 7 * u, 14 * u, pal.accent, 'Step icon');
    word(c, it, { cx: x + cw / 2, y: cy + ch - 14 * u, w: cw - 6 * u, size: 5.6 * u, color: pal.ink, lines: 2, lineH: 1.05, name: 'Step label' });
  });
  if (k.brand) miniLogo(c, k, W / 2, H - 6.5 * u, 6.5 * u, { bg: pal.ink, fg: pal.surface, ink, align: 'center' });
}

/** Episode / interview: big microphone art, outlined episode number, guest and topic. */
export function e4YttEpisode(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const bg = pal.dark ? pal.bg : dk(pal.accent, 0.55);
  c.bg(bg);
  c.circle(W * 0.22, H * 0.55, 42 * u, rad(0.5, 0.5, 0.5, withAlpha(pal.accent, 0.6), withAlpha(pal.accent, 0)), 'Glow');
  const mw = 34 * u, mh = 56 * u;
  const [body, det] = micD(mw, mh);
  const micCol = pal.dark ? pal.accent : lt(pal.accent, 0.3);
  c.path(W * 0.22 - mw / 2, H / 2 - mh / 2 + 3 * u, mw, mh, body, micCol, 'Microphone', { rot: -12 });
  c.path(W * 0.22 - mw / 2, H / 2 - mh / 2 + 3 * u, mw, mh, det, bg, 'Microphone grille', { rot: -12 });
  const x0 = W * 0.44, w = W - x0 - 6 * u, ink = '#ffffff';
  c.fitStack((s) => [
    c.hug(word(c, L(k, 'ep', 'EP 01'), { x: x0, y: 0, w, size: 15 * u * s, color: bg, align: 'left', lineH: 1, name: 'Episode', extra: { hollow: true, stroke: { c: lt(pal.accent, 0.35), w: 0.5 * u } } }), 0),
    word(c, k.head ?? '', { x: x0, y: 0, w, size: 9 * u * s, color: ink, align: 'left', lines: 3, lineH: 1.02, name: 'Headline' }),
    k.name ? word(c, `with ${k.name}`, { x: x0, y: 0, w, size: 4.4 * u, role: 'label', color: lt(pal.accent, 0.45), align: 'left', name: 'Guest' }) : null,
  ], { y0: 8 * u, y1: H - 14 * u, gap: (s) => [2 * u * s, 3 * u * s], anchor: 'middle' });
  if (k.brand) miniLogo(c, k, x0, H - 8 * u, 6 * u, { bg: '#ffffff', fg: bg, ink });
}

/** Checklist: headline left, tilted card right with do / don't rows (prefix '+' or '-'). */
export function e4YttChecklist(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  c.path(W * 0.5, 0, W * 0.5, H, pp([[W * 0.12, 0], [W * 0.5, 0], [W * 0.5, H], [0, H]]), pal.accent, 'Panel');
  const M = 6 * u, w = W * 0.46 - M;
  c.fitStack((s) => [
    k.kicker ? pill(c, k.kicker, { x: M, y: 0, size: 3.6 * u, bg: pal.accent, color: pal.onAccent, name: 'Badge', radius: 0.8 * u }) : null,
    word(c, k.head ?? '', { x: M, y: 0, w, size: 12 * u * s, color: pal.ink, align: 'left', lines: 3, lineH: 1, name: 'Headline' }),
  ], { y0: M, y1: H - M, gap: () => 3 * u, anchor: 'middle' });
  const cw = W * 0.42, cx = W * 0.53, items = (k.items ?? []).slice(0, 5);
  const rh = 14 * u, ch = items.length * rh + 6 * u, cy = (H - ch) / 2;
  c.rect(cx, cy, cw, ch, '#ffffff', 'Card', { radius: 1.6 * u, rot: 2, shadow: shadow(withAlpha('#000000', 0.3), 0, 1.4 * u, 3 * u) });
  items.forEach((it, i) => {
    const good = !it.startsWith('-');
    const y = cy + 3 * u + i * rh;
    c.icon(good ? 'ph:check-circle-fill' : 'ph:x-circle-fill', cx + 3 * u, y + rh / 2 - 4 * u, 8 * u, good ? '#15803d' : '#b91c1c', good ? 'Check' : 'Cross');
    const t = c.text(it.replace(/^[+-]\s*/, ''), { x: cx + 13.5 * u, y: 0, w: cw - 16 * u, size: 6 * u, role: 'head', name: 'Item', color: '#141414', maxLines: 1 });
    vc(t, y + rh / 2);
  });
}

/* ======================= podcast covers ======================= */
const podChip = (c: Ctx, s: string, x: number, y: number, bg: string, fg: string, anchor: 'left' | 'center' | 'right' = 'left') => pill(c, s, { x, y, size: 3 * c.u, bg, color: fg, anchor, name: 'Podcast label' });

/** Concentric rings around a microphone, title and host at the bottom. */
export function e4PodRings(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const cx = W / 2, cy = H * 0.38;
  for (let i = 5; i >= 1; i--) c.path(cx - i * 7 * u, cy - i * 7 * u, i * 14 * u, i * 14 * u, ringD(i * 7 * u, i * 7 * u, i * 7 * u, 2.2 * u), withAlpha(i % 2 ? pal.accent : pal.accent2, 0.25 + (5 - i) * 0.12), `Ring ${i}`);
  c.circle(cx, cy, 12 * u, pal.accent, 'Centre disc');
  const is = 13 * u;
  c.icon(k.icon ?? 'ph:microphone-fill', cx - is / 2, cy - is / 2, is, pal.onAccent, 'Microphone');
  c.fitStack((s) => [
    word(c, k.head ?? '', { cx: W / 2, y: 0, w: W - 14 * u, size: 13 * u * s, color: pal.ink, lines: 2, lineH: 1, name: 'Title' }),
    k.name ? word(c, k.name, { cx: W / 2, y: 0, w: W - 20 * u, size: 3.6 * u, role: 'label', color: pal.accent, name: 'Host' }) : null,
  ], { y0: cy + 40 * u, y1: H - 6 * u, gap: () => 2.4 * u, anchor: 'middle' });
  podChip(c, L(k, 'chip', 'Podcast'), 6 * u, 6 * u, pal.ink, pal.bg);
}

/** Equalizer band across the middle, title top-left, host bottom-left, episode chip bottom-right. */
export function e4PodBars(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.accent);
  const ink = pal.onAccent;
  c.path(5 * u, H * 0.42, W - 10 * u, 26 * u, eqBars(W - 10 * u, 26 * u, 26, c.r, 0.5), withAlpha(ink, 0.9), 'Sound bars');
  const M = 7 * u;
  c.fitStack((s) => [
    k.kicker ? word(c, k.kicker, { x: M, y: 0, w: W - 2 * M, size: 3.4 * u, role: 'label', color: ink, align: 'left', name: 'Kicker' }) : null,
    word(c, k.head ?? '', { x: M, y: 0, w: W - 2 * M, size: 12 * u * s, color: ink, align: 'left', lines: 2, lineH: 0.98, name: 'Title' }),
  ], { y0: M, y1: H * 0.4, gap: () => 2 * u, anchor: 'top' });
  c.rect(M, H - 21 * u, 14 * u, 0.6 * u, ink, 'Rule');
  if (k.name) word(c, k.name, { x: M, y: H - 18 * u, w: W * 0.6, size: 4.4 * u, color: ink, align: 'left', name: 'Host' });
  if (k.sub) word(c, k.sub, { x: M, y: H - 11.5 * u, w: W * 0.6, size: 3 * u, role: 'body', color: ink, align: 'left', name: 'Tagline' });
  podChip(c, L(k, 'chip', 'New episodes weekly'), W - M, H - 14 * u, ink, pal.accent, 'right');
}

/** Giant type: solid first line, outlined second line, diagonal accent bar and small credit. */
export function e4PodType(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  c.path(0, H * 0.58, W, H * 0.22, pp([[0, H * 0.12], [W, 0], [W, H * 0.1], [0, H * 0.22]]), pal.accent, 'Accent bar');
  const M = 7 * u;
  const [l1, l2] = parts(k.head ?? 'Big|Talk');
  c.fitStack((s) => [
    word(c, l1 ?? '', { x: M, y: 0, w: W - 2 * M, size: 22 * u * s, color: pal.ink, align: 'left', lines: 2, lineH: 0.92, name: 'Title' }),
    l2 ? word(c, l2, { x: M, y: 0, w: W - 2 * M, size: 22 * u * s, color: pal.bg, align: 'left', lines: 2, lineH: 0.92, name: 'Title outline', extra: { hollow: true, stroke: { c: pal.ink, w: 0.45 * u } } }) : null,
  ], { y0: 10 * u, y1: H * 0.58, gap: () => 0.6 * u, anchor: 'middle' });
  podChip(c, L(k, 'chip', 'Podcast'), M, H - 26 * u, pal.ink, pal.bg);
  if (k.name) word(c, k.name, { x: M, y: H - 15 * u, w: W - 2 * M, size: 4.4 * u, color: pal.ink, align: 'left', name: 'Host' });
  if (k.sub) word(c, k.sub, { x: M, y: H - 9.4 * u, w: W - 2 * M, size: 3 * u, role: 'body', color: pal.muted, align: 'left', name: 'Tagline' });
  const ms = 14 * u;
  drawMark(c, (k.labels?.mark ?? 'spark') as MarkKind, W - M - ms, H - M - ms, ms, { a: pal.accent, b: pal.accent2, c: dk(pal.accent, 0.3), x: pal.bg });
}

/** Photo window on top, title block below with accent rule and host. */
export function e4PodPhoto(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const M = 6 * u, ph2 = H * 0.56;
  c.photo(M, M, W - 2 * M, ph2, 'none', undefined, { mask: { d: 'M0 .08Q0 0 .08 0H.92Q1 0 1 .08V1H0Z' } }, ph(k));
  podChip(c, L(k, 'chip', 'Podcast'), M + 4 * u, M + 4 * u, pal.accent, pal.onAccent);
  c.fitStack((s) => [
    word(c, k.head ?? '', { x: M, y: 0, w: W - 2 * M, size: 10.5 * u * s, color: pal.ink, align: 'left', lines: 2, lineH: 1, name: 'Title' }),
    c.rect(M, 0, 16 * u, 0.8 * u, pal.accent, 'Rule'),
    k.name ? word(c, k.name, { x: M, y: 0, w: W - 2 * M, size: 4 * u, role: 'label', color: pal.muted, align: 'left', name: 'Host' }) : null,
  ], { y0: M + ph2 + 4 * u, y1: H - M, gap: () => 2.4 * u, anchor: 'middle' });
}

/** Headphones framing the title, host and tagline at the bottom. */
export function e4PodHeadphones(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(lin(180, pal.bg, pal.bg2));
  const hw = W * 0.84, hh = H * 0.62, hx = (W - hw) / 2, hy = 9 * u;
  const [band, pads] = headphonesD(hw, hh);
  c.path(hx, hy, hw, hh, band, pal.accent, 'Headphones');
  c.path(hx, hy, hw, hh, pads, pal.accent2, 'Ear pads');
  const tw = hw * 0.56;
  c.fitStack((s) => [
    k.kicker ? word(c, k.kicker, { cx: W / 2, y: 0, w: tw, size: 3.2 * u, role: 'label', color: pal.accent, name: 'Kicker' }) : null,
    word(c, k.head ?? '', { cx: W / 2, y: 0, w: tw, size: 10 * u * s, color: pal.ink, lines: 3, lineH: 1, name: 'Title' }),
  ], { y0: hy + hh * 0.36, y1: hy + hh * 0.98, gap: () => 2 * u, anchor: 'middle' });
  c.fitStack(() => [
    k.name ? word(c, k.name, { cx: W / 2, y: 0, w: W - 16 * u, size: 4.4 * u, color: pal.ink, name: 'Host' }) : null,
    k.sub ? word(c, k.sub, { cx: W / 2, y: 0, w: W - 20 * u, size: 3 * u, role: 'body', color: pal.muted, name: 'Tagline' }) : null,
  ], { y0: hy + hh + 4 * u, y1: H - 6 * u, gap: () => 1.6 * u, anchor: 'middle' });
}

void onColor; void rrect; void hcenter;
