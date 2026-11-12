/** W4-I campaign posts part 2 (spring, end of season, grand opening, anniversary, loyalty, referral, gifts, tiers, bento, comic). */
import type { Ctx } from '../kit.ts';
import { lin } from '../kit.ts';
import type { Copy } from '../copy.ts';
import * as K from './w4i-kit.ts';
import { archD, archMask } from './w4bkit.ts';

const { withAlpha, mix } = K;

/* 11. Spring launch: arched window with a photo, flowers growing in front, copy beside / below. */
export function i4Bloom(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const F = K.fmt(c), M = 7 * u;
  c.bg(lin(180, pal.bg, pal.bg2));
  let ax: number, ay: number, aw: number, ah: number;
  if (F.sq) { aw = W * 0.42; ah = H - 2 * M; ax = W - M - aw; ay = M; }
  else { aw = W * 0.64; ah = H * (F.tall ? 0.46 : 0.48); ax = (W - aw) / 2; ay = F.tall ? H * 0.07 : M; }
  c.path(ax - 1.6 * u, ay - 1.6 * u, aw + 3.2 * u, ah + 3.2 * u, archD(aw + 3.2 * u, ah + 3.2 * u), pal.accent2, 'Arch frame');
  K.ph(c, ax, ay, aw, ah, archMask(aw, ah), k.labels?.photo ?? 'flowers');
  const fh = ah * 0.42, fw = fh * 0.42;
  const cols = [pal.accent, mix(pal.accent, '#ffffff', 0.35), pal.accent2];
  [[-0.12, 1], [0.08, 0.78], [0.82, 0.9]].forEach(([fx, s], i) => {
    const w = fw * s!, h = fh * s!, x = ax + aw * fx!, y = ay + ah - h + 1.6 * u;
    const [stem, pet, ctr] = K.stemFlowerD(w, h, 6 + i);
    c.path(x, y, w, h, stem, mix(pal.accent2, '#1f5130', 0.6), 'Stem');
    c.path(x, y, w, h, pet, cols[i]!, 'Petals');
    c.path(x, y, w, h, ctr, '#f6d365', 'Flower centre');
  });
  const tx = M, tw = F.sq ? W * 0.44 : W - 2 * M;
  const y0 = F.sq ? M : ay + ah + 5 * u;
  K.lines(c, tx, tw, y0, H - M, [
    { s: k.brand, size: 2.5 * u, role: 'label', color: pal.muted, lines: 1, name: 'Brand' },
    { s: k.kicker, size: 2.7 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: (F.tall ? 9 : 7.4) * u, role: 'head', color: pal.ink, lines: 3, name: 'Headline' },
    { s: k.sub, size: 3 * u, color: pal.muted, lines: 4, name: 'Details' },
    { s: k.off, size: 4.4 * u, role: 'num', color: pal.accent, lines: 1, name: 'Offer' },
  ], { anchor: 'middle', gap: 1.8 * u, align: F.sq ? 'left' : 'center', extra: () => [K.cta(c, k.cta, F.sq ? tx : W / 2, 0, 2.7 * u, pal.ink, pal.bg, F.sq ? 'left' : 'center')] });
}

/* 12. End of season markdown ladder: bars that grow week by week, falling leaves. items: "20%|Week 1" */
export function i4Ladder(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const F = K.fmt(c), M = 7 * u;
  c.bg(pal.bg);
  const r = c.r;
  let leaves = '';
  for (let i = 0; i < 9; i++) leaves += K.leafD(r() * W, r() * H * 0.35, (3 + r() * 3) * u, 1.2 * u, r() * Math.PI * 2);
  c.path(0, 0, W, H, leaves, withAlpha(pal.accent2, 0.55), 'Leaves');
  K.brandAt(c, k, M, M, 2.6 * u, pal.ink, pal.accent);
  const top = K.lines(c, M, W - 2 * M, M + 7 * u, F.tall ? H * 0.36 : H * 0.36, [
    { s: k.kicker, size: 2.7 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: (F.tall ? 10 : 8) * u, role: 'head', color: pal.ink, lines: 2, name: 'Headline' },
    { s: k.sub, size: 3 * u, color: pal.muted, lines: 2, name: 'Details' },
  ], { anchor: 'top', gap: 1.6 * u });
  const items = K.rows(k).slice(0, 4);
  const n = items.length || 1, g = 2.4 * u, bw = (W - 2 * M - (n - 1) * g) / n;
  const base = H - M - (k.cta || k.date ? 12 : 4) * u, maxH = base - top.bottom - 8 * u;
  items.forEach(([v, l], i) => {
    const bh = maxH * (0.35 + (0.65 * (i + 1)) / n), x = M + i * (bw + g), y = base - bh;
    const col = mix(pal.accent, pal.ink, (i / Math.max(1, n - 1)) * 0.35);
    c.rect(x, y, bw, bh, col, `Step ${i + 1}`, { radius: 1.6 * u });
    const fg = K.on(col);
    c.text(v ?? '', { x: x + 1 * u, y: y + 2 * u, w: bw - 2 * u, size: Math.min(bw * 0.3, 8 * u), role: 'num', name: 'Step value', color: fg, align: 'center', maxLines: 1 });
    if (l) c.text(l, { x: x + 1 * u, y: base - 5.5 * u, w: bw - 2 * u, size: 2.4 * u, role: 'label', name: 'Step label', color: fg, align: 'center', maxLines: 1 });
  });
  if (k.cta) K.cta(c, k.cta, M, H - M - 6.4 * u, 2.6 * u, pal.ink, pal.bg);
  if (k.date) K.label(c, k.date, W - M, H - M - 4.6 * u, 2.4 * u, pal.muted, 'right', W * 0.5, 'Dates');
}

/* 13. Grand opening: ribbon across the page with a bow, scissors about to cut, confetti, event details. */
export function i4Ribbon(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const F = K.fmt(c), M = 7 * u;
  c.bg(pal.bg);
  c.path(0, 0, W, H, K.confettiD(W, H, 40, 1.6 * u, c.r), withAlpha(pal.accent2, 0.7), 'Confetti');
  const ry = F.tall ? H * 0.42 : H * 0.44, rh = 6 * u;
  c.path(0, ry - rh / 2, W, rh * 2, K.waveRibbonD(W, rh, rh * 0.25, W * 0.9, rh), pal.accent, 'Ribbon');
  const bw = 26 * u, bh = 20 * u;
  c.path(W / 2 - bw / 2, ry - bh * 0.4, bw, bh, K.bowD(bw, bh), mix(pal.accent, '#000000', 0.12), 'Bow');
  const sw = 18 * u, sh = 10 * u;
  c.path(M - 2 * u, ry - sh / 2 + rh / 2, sw, sh, K.scissorsD(sw, sh), pal.ink, 'Scissors', { rot: -8 });
  K.brandAt(c, k, W / 2, M, 2.6 * u, pal.ink, pal.accent, 'center');
  K.lines(c, M, W - 2 * M, M + 6 * u, ry - bh * 0.5 - 2 * u, [
    { s: k.kicker, size: 2.8 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: (F.tall ? 12 : 9.6) * u, role: 'head', color: pal.ink, lines: 2, name: 'Headline', lineH: 0.95 },
  ], { align: 'center', anchor: 'middle', gap: 1.4 * u });
  const rowsI = [k.date && { icon: 'ph:calendar-fill', text: k.date }, k.time && { icon: 'ph:clock-fill', text: k.time }, k.place && { icon: 'ph:map-pin-fill', text: k.place }].filter(Boolean) as { icon: string; text: string }[];
  K.lines(c, M, W - 2 * M, ry + bh * 0.7, H - M, [
    { s: k.sub, size: 3.2 * u, color: pal.ink, lines: 3, name: 'Details' },
  ], { align: 'center', anchor: 'middle', gap: 2 * u, extra: (s) => [
    ...rowsI.map((it) => {
      const t = c.text(it.text, { x: 0, y: 0, w: W - 2 * M - 6 * u, size: 2.9 * u * Math.max(s, 0.9), name: 'Event detail', color: pal.ink, maxLines: 1, align: 'left' });
      c.hug(t);
      const ic = c.icon(it.icon, 0, 0, 3.4 * u, pal.accent, 'Detail icon');
      const tot = ic.w + 1.4 * u + t.w;
      ic.x = W / 2 - tot / 2; t.x = ic.x + ic.w + 1.4 * u; ic.y = t.y + (t.h - ic.h) / 2;
      return [ic, t];
    }),
    K.cta(c, k.cta, W / 2, 0, 2.7 * u, pal.accent, pal.onAccent, 'center'),
  ] });
}

/* 14. Anniversary sale: giant numeral with a script word, streamers and sparkles. labels.years = "5" */
export function i4Years(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const F = K.fmt(c), M = 7 * u;
  c.bg(lin(150, pal.bg, pal.bg2));
  const r = c.r;
  for (let i = 0; i < 6; i++) {
    if (i === 2 || i === 3) continue;
    const x = (i + 0.5) * (W / 6), len = H * (0.12 + r() * 0.14);
    let d = '';
    for (let j = 0; j < 8; j++) d += K.barD(1.5 * u, (j + 0.5) * (len / 8), len / 7, 1.3 * u, j % 2 ? 0.5 : -0.5);
    c.path(x - 1.5 * u, 0, 3 * u, len, d, i % 2 ? pal.accent : pal.accent2, 'Streamer');
  }
  const ny = F.tall ? H * 0.2 : H * 0.2, nh = F.tall ? H * 0.34 : H * 0.42;
  const num = c.text(k.labels?.years ?? '5', { x: M, y: ny, w: W - 2 * M, size: nh * 0.95, role: 'num', name: 'Years', color: pal.accent, align: 'center', maxLines: 1, lineH: 0.9 });
  const sw = c.text(k.labels?.word ?? 'years', { x: W * 0.2, y: num.y + num.h * 0.97, w: W * 0.6, size: 9 * u, role: 'script', name: 'Years word', color: pal.ink, align: 'center', maxLines: 1, extra: { rot: -6 } });
  sw.rot = -6;
  c.overlapOk.add(sw.id); c.overlapOk.add(num.id);
  for (let i = 0; i < 4; i++) { const s = (3 + r() * 3) * u; c.path(M + r() * (W - 2 * M - s), ny + r() * nh, s, s, K.starD(s, s, 4, 0.35), pal.accent2, 'Sparkle'); }
  K.brandAt(c, k, W / 2, M + (F.tall ? 6 : 0) * u, 2.6 * u, pal.ink, pal.accent, 'center');
  K.lines(c, M, W - 2 * M, Math.max(num.y + num.h, sw.y + sw.h) + 4 * u, H - M, [
    { s: k.kicker, size: 2.8 * u, role: 'label', color: pal.muted, lines: 1, name: 'Kicker' },
    { s: k.head, size: (F.tall ? 8 : 6.4) * u, role: 'head', color: pal.ink, lines: 2, name: 'Headline' },
    { s: k.off, size: (F.tall ? 7 : 5.4) * u, role: 'num', color: pal.accent, lines: 1, name: 'Offer' },
    { s: k.date, size: 2.6 * u, color: pal.muted, lines: 2, name: 'Dates' },
  ], { align: 'center', anchor: 'middle', gap: 1.4 * u, extra: () => [K.cta(c, k.cta, W / 2, 0, 2.7 * u, pal.ink, pal.bg, 'center')] });
}

/* 15. Loyalty punch card: tilted card with stamp circles (some punched), reward line, join copy. labels.stamps = "7/10" */
export function i4Punch(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const F = K.fmt(c), M = 7 * u;
  c.bg(pal.accent);
  c.path(0, 0, W, H, K.dotsD(W, H, 5 * u, 0.5 * u), withAlpha(pal.onAccent, 0.1), 'Dots');
  const [got, tot] = (k.labels?.stamps ?? '7/10').split('/').map(Number) as [number, number];
  const cw = F.sq ? W * 0.68 : W - 2 * M, chh = cw * 0.6, cx = (W - cw) / 2, cy = F.tall ? H * 0.3 : F.port ? H * 0.36 : H * 0.3;
  c.rect(cx, cy, cw, chh, '#fffdf8', 'Loyalty card', { radius: 3 * u, rot: -3, shadow: K.soft(c, 0.3, 1.4, 5) });
  const ink = '#1f1d1a';
  const ttl = c.text(k.labels?.card ?? 'Loyalty card', { x: cx + 5 * u, y: cy + 4 * u, w: cw * 0.6, size: 3.6 * u, role: 'head', name: 'Card title', color: ink, maxLines: 1 });
  ttl.rot = -3;
  const bt = c.text(k.brand ?? '', { x: cx + cw * 0.5, y: cy + 4.6 * u, w: cw * 0.5 - 5 * u, size: 2.4 * u, role: 'label', name: 'Card brand', color: '#5b5650', maxLines: 1, align: 'right' });
  bt.rot = -3;
  const cols = 5, rowsN = Math.ceil(tot / cols), g = 2 * u, s = Math.min((cw - 10 * u - (cols - 1) * g) / cols, (chh - 18 * u) / rowsN - g);
  const gx = cx + (cw - (cols * s + (cols - 1) * g)) / 2, gy = cy + 12 * u;
  for (let i = 0; i < tot; i++) {
    const x = gx + (i % cols) * (s + g), y = gy + Math.floor(i / cols) * (s + g);
    const last = i === tot - 1;
    if (i < got) {
      c.circle(x + s / 2, y + s / 2, s / 2, pal.accent, 'Stamp', { rot: -3 });
      if (k.icon) c.icon(k.icon, x + s * 0.22, y + s * 0.22, s * 0.56, pal.onAccent, 'Stamp icon', { rot: -3 });
    } else {
      c.path(x, y, s, s, K.ringD(s / 2, s / 2, s / 2, 0.35 * u), last ? pal.accent : '#b9b2a8', last ? 'Reward ring' : 'Empty stamp', { rot: -3 });
      if (last) { const t = c.text(k.labels?.free ?? 'FREE', { x: x - 1 * u, y: y + s / 2 - 1.6 * u, w: s + 2 * u, size: Math.min(2.6 * u, s * 0.26), minSize: c.minFont, role: 'label', name: 'Reward', color: mix(pal.accent, '#000000', 0.2), align: 'center', maxLines: 1 }); t.y = y + (s - t.h) / 2; t.rot = -3; }
    }
  }
  K.lines(c, M, W - 2 * M, M, cy - 4 * u, [
    { s: k.kicker, size: 2.8 * u, role: 'label', color: pal.onAccent, lines: 1, name: 'Kicker' },
    { s: k.head, size: (F.tall ? 9 : 7) * u, role: 'head', color: pal.onAccent, lines: 2, name: 'Headline' },
  ], { align: 'center', anchor: F.tall ? 'bottom' : 'middle', gap: 1.4 * u });
  K.lines(c, M, W - 2 * M, cy + chh + 6 * u, H - M, [
    { s: k.sub, size: 3 * u, color: pal.onAccent, lines: 3, name: 'Details' },
  ], { align: 'center', anchor: 'middle', gap: 2 * u, extra: () => [K.cta(c, k.cta, W / 2, 0, 2.7 * u, pal.onAccent, pal.accent, 'center')] });
}

/* 16. Referral: two overlapping reward cards (give / get) joined by a looping arrow, three steps, code chip. */
export function i4Refer(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const F = K.fmt(c), M = 7 * u;
  c.bg(pal.bg);
  c.circle(W * 0.85, H * 0.15, W * 0.3, withAlpha(pal.accent2, 0.25), 'Soft circle');
  K.brandAt(c, k, M, M, 2.6 * u, pal.ink, pal.accent);
  const top = K.lines(c, M, W - 2 * M, M + 7 * u, F.tall ? H * 0.3 : H * 0.3, [
    { s: k.kicker, size: 2.7 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: (F.tall ? 10 : 7.6) * u, role: 'head', color: pal.ink, lines: 2, name: 'Headline' },
  ], { anchor: 'top', gap: 1.4 * u });
  const [give, get] = (k.items ?? ['Give $10', 'Get $10']).map(K.parts);
  const cw = W * (F.sq ? 0.36 : 0.42), chh = cw * 0.62, y = top.bottom + (F.tall ? 10 : 5) * u;
  const card = (x: number, yy: number, rot: number, bg: string, fg: string, [a, b]: string[], nm: string) => {
    c.rect(x, yy, cw, chh, bg, nm, { radius: 2.4 * u, rot, shadow: K.soft(c, 0.22, 1, 4) });
    const t1 = c.text(a ?? '', { x: x + 3 * u, y: yy + 3 * u, w: cw - 6 * u, size: cw * 0.15, role: 'num', name: `${nm} value`, color: fg, maxLines: 1 });
    const t2 = c.text(b ?? '', { x: x + 3 * u, y: yy + chh - 7 * u, w: cw - 6 * u, size: 2.5 * u, role: 'label', name: `${nm} note`, color: fg, maxLines: 1 });
    t1.rot = rot; t2.rot = rot;
  };
  card(M, y, -5, pal.accent, pal.onAccent, give ?? [], 'Give card');
  card(W - M - cw, y + chh * 0.45, 4, pal.ink, pal.bg, get ?? [], 'Get card');
  const aw = cw * 0.5;
  c.path(W / 2 - aw / 2, y - 3 * u, aw, aw * 0.6, K.curveArrowD(aw, aw * 0.6, 1.2 * u), pal.accent2, 'Loop arrow', { rot: 8 });
  const steps = (k.labels?.steps ?? 'Share your link|Friend orders|You both save').split('|');
  const sy = y + chh * 1.45 + (F.tall ? 16 : 5) * u;
  const sw = (W - 2 * M) / 3;
  steps.forEach((s, i) => {
    c.circle(M + i * sw + 3 * u, sy + 3 * u, 3 * u, pal.accent2, 'Step disc');
    c.text(String(i + 1), { x: M + i * sw, y: sy + 0.9 * u, w: 6 * u, size: 3.2 * u, role: 'num', name: 'Step number', color: K.on(pal.accent2), align: 'center', maxLines: 1 });
    c.text(s, { x: M + i * sw, y: sy + 7.4 * u, w: sw - 2 * u, size: (F.tall ? 3.2 : 2.6) * u, name: 'Step text', color: pal.ink, maxLines: 2 });
  });
  const by = Math.max(sy + 16 * u, H - M - 7 * u);
  if (k.note) K.chip(c, k.note, M, Math.min(by, H - M - 6 * u), 2.6 * u, pal.surface, pal.ink, 'left', 'Code');
  if (k.cta) K.cta(c, k.cta, W - M, Math.min(by, H - M - 6 * u), 2.6 * u, pal.accent, pal.onAccent, 'right');
}

/* 17. Holiday gift box: big wrapped box with bow, sparkles, gift-guide copy. */
export function i4GiftBox(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const F = K.fmt(c), M = 7 * u;
  c.bg({ t: 'radial', cx: 0.5, cy: 0.55, r: 0.75, stops: [{ o: 0, c: pal.bg2 }, { o: 1, c: pal.bg }] });
  const gw = F.sq ? W * 0.4 : F.port ? W * 0.44 : W * 0.56, gh = gw * 1.05;
  const gx = F.sq ? W - M - gw : (W - gw) / 2, gy = F.sq ? H - M - gh - 2 * u : F.tall ? H * 0.34 : H * 0.36;
  const [box, lid, rib, bow] = K.giftD(gw, gh);
  c.ellipse(gx + gw * 0.05, gy + gh - 1.5 * u, gw * 0.9, 3 * u, withAlpha('#000000', 0.18), 'Shadow');
  c.path(gx, gy, gw, gh, box, pal.accent, 'Gift box');
  c.path(gx, gy, gw, gh, lid, mix(pal.accent, '#ffffff', 0.12), 'Gift lid');
  c.path(gx, gy, gw, gh, rib, pal.accent2, 'Gift ribbon');
  c.path(gx, gy, gw, gh, bow, pal.accent2, 'Gift bow');
  const r = c.r;
  for (let i = 0; i < 7; i++) { const s = (2.4 + r() * 3) * u; c.path(r() * (W - s), r() * H, s, s, K.starD(s, s, 4, 0.32), withAlpha(pal.accent2, 0.8), 'Sparkle'); }
  const tw = F.sq ? W * 0.5 : W - 2 * M;
  K.lines(c, M, tw, M, F.sq ? H - M : gy - 3 * u, [
    { s: k.brand, size: 2.5 * u, role: 'label', color: pal.muted, lines: 1, name: 'Brand' },
    { s: k.kicker, size: 2.7 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: (F.tall ? 10 : 7.6) * u, role: 'head', color: pal.ink, lines: 3, name: 'Headline' },
    F.sq ? { s: k.sub, size: 3 * u, color: pal.muted, lines: 3, name: 'Details' } : null,
    F.sq ? { s: k.off, size: 5 * u, role: 'num', color: pal.accent, lines: 1, name: 'Offer' } : null,
  ], { align: F.sq ? 'left' : 'center', anchor: F.sq ? 'middle' : 'bottom', gap: 1.6 * u, extra: () => (F.sq ? [K.cta(c, k.cta, M, 0, 2.6 * u, pal.ink, pal.bg)] : []) });
  if (!F.sq) K.lines(c, M, W - 2 * M, gy + gh + 4 * u, H - M, [
    { s: k.off, size: 6 * u, role: 'num', color: pal.accent, lines: 1, name: 'Offer' },
    { s: k.sub, size: 3 * u, color: pal.muted, lines: 2, name: 'Details' },
  ], { align: 'center', anchor: 'middle', gap: 1.4 * u, extra: () => [K.cta(c, k.cta, W / 2, 0, 2.6 * u, pal.ink, pal.bg, 'center')] });
}

/* 18. Spend & save tiers: stacked bars widening with the reward. items: "Spend $50|Save $10" */
export function i4Spend(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const F = K.fmt(c), M = 7 * u;
  c.bg(pal.bg);
  c.rect(0, 0, 2 * u, H, pal.accent, 'Edge bar');
  K.brandAt(c, k, M, M, 2.6 * u, pal.ink, pal.accent);
  const top = K.lines(c, M, W - 2 * M, M + 7 * u, H * 0.4, [
    { s: k.kicker, size: 2.7 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: (F.tall ? 10 : 7.6) * u, role: 'head', color: pal.ink, lines: 2, name: 'Headline' },
    { s: k.sub, size: 3 * u, color: pal.muted, lines: 2, name: 'Details' },
  ], { anchor: 'top', gap: 1.4 * u });
  const items = K.rows(k).slice(0, 4), n = items.length || 1;
  const y0 = top.bottom + 5 * u, y1 = H - M - (k.cta || k.date ? 11 : 2) * u;
  const g = 2.2 * u, bh = Math.min(16 * u, (y1 - y0 - (n - 1) * g) / n);
  items.forEach(([a, b], i) => {
    const w = (W - 2 * M) * (0.55 + (0.45 * (i + 1)) / n), y = y0 + i * (bh + g);
    const col = mix(pal.accent, pal.ink, (i / Math.max(1, n - 1)) * 0.3);
    c.rect(M, y, w, bh, col, `Tier ${i + 1}`, { radius: bh / 2 });
    const fg = K.on(col);
    const ta = c.text(a ?? '', { x: M + bh * 0.4, y: 0, w: w * 0.42 - bh * 0.4, size: Math.min(bh * 0.3, 3.4 * u), role: 'label', name: 'Tier spend', color: fg, maxLines: 1 });
    ta.y = y + (bh - ta.h) / 2;
    const tb = c.text(b ?? '', { x: M + w * 0.45, y: 0, w: w * 0.55 - bh * 0.4, size: Math.min(bh * 0.5, 6 * u), role: 'num', name: 'Tier save', color: fg, align: 'right', maxLines: 1 });
    tb.y = y + (bh - tb.h) / 2;
  });
  if (k.cta) K.cta(c, k.cta, M, H - M - 6.4 * u, 2.6 * u, pal.ink, pal.bg);
  if (k.date) K.label(c, k.date, W - M, H - M - 4.6 * u, 2.4 * u, pal.muted, 'right', W * 0.5, 'Dates');
}

/* 19. Bento grid: photo tile, offer tile, category tiles with icons, CTA tile. items: "Label|ph:icon" */
export function i4Bento(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const F = K.fmt(c), M = 5 * u, g = 2 * u;
  c.bg(pal.bg2);
  const cats = K.rows(k).slice(0, 2);
  const iw = W - 2 * M;
  // rows: header(row0), main row (photo + offer), cats row, cta row
  const hH = F.tall ? H * 0.2 : H * 0.22;
  const rest = H - 2 * M - hH - 3 * g;
  const mainH = rest * 0.5, catH = rest * 0.28, ctaH = rest - mainH - catH;
  let y = M;
  c.rect(M, y, iw, hH, pal.surface, 'Header tile', { radius: 3 * u });
  K.lines(c, M + 4 * u, iw - 8 * u, y + 3 * u, y + hH - 3 * u, [
    { s: [k.brand, k.kicker].filter(Boolean).join('  ·  '), size: 2.5 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: (F.tall ? 8 : 6.4) * u, role: 'head', color: pal.ink, lines: 2, name: 'Headline' },
  ], { anchor: 'middle', gap: 1 * u });
  y += hH + g;
  const pw = iw * 0.58;
  K.ph(c, M, y, pw, mainH, 'rounded', k.labels?.photo);
  c.rect(M + pw + g, y, iw - pw - g, mainH, pal.accent, 'Offer tile', { radius: 3 * u });
  K.lines(c, M + pw + g + 2.4 * u, iw - pw - g - 4.8 * u, y + 2 * u, y + mainH - 2 * u, [
    { s: k.off, size: 9 * u, role: 'num', color: pal.onAccent, lines: 2, name: 'Offer', lineH: 0.95 },
    { s: k.sub, size: 2.6 * u, role: 'label', color: pal.onAccent, lines: 3, name: 'Offer note' },
  ], { anchor: 'middle', gap: 1 * u, align: 'center' });
  y += mainH + g;
  const cw = (iw - g) / 2;
  cats.forEach(([lab, ic], i) => {
    const x = M + i * (cw + g);
    c.rect(x, y, cw, catH, i ? pal.surface : pal.ink, 'Category tile', { radius: 3 * u });
    const fg = i ? pal.ink : pal.bg;
    const s = Math.min(catH * 0.42, 9 * u);
    if (ic) c.icon(ic, x + 3 * u, y + (catH - s) / 2, s, i ? pal.accent : pal.accent2, 'Category icon');
    const t = c.text(lab ?? '', { x: x + 5 * u + s, y: 0, w: cw - s - 8 * u, size: 3.2 * u, role: 'head', name: 'Category', color: fg, maxLines: 2 });
    t.y = y + (catH - t.h) / 2;
  });
  y += catH + g;
  c.rect(M, y, iw, ctaH, pal.surface, 'CTA tile', { radius: 3 * u });
  const ct = c.text(k.date ?? '', { x: M + 4 * u, y: 0, w: iw * 0.55, size: 2.6 * u, name: 'Dates', color: pal.muted, maxLines: 2 });
  ct.y = y + (ctaH - ct.h) / 2;
  if (k.cta) K.centerY(K.cta(c, k.cta, M + iw - 4 * u, y, 2.6 * u, pal.accent, pal.onAccent, 'right'), y + ctaH / 2);
}

/* 20. Comic sale: halftone ground, jagged burst, speech-bubble headline, tilted offer. */
export function i4Comic(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const F = K.fmt(c), M = 6 * u;
  c.bg(pal.accent2);
  c.path(0, 0, W, H, K.halftoneD(W, H, 3.6 * u, 1.5 * u), withAlpha(pal.accent, 0.22), 'Halftone');
  c.path(0, 0, W, H, K.diagStripesD(W, H, 18 * u, 0.6 * u), withAlpha('#000000', 0.06), 'Speed lines');
  const bs = F.tall ? W * 0.9 : W * 0.66, bx = F.tall ? (W - bs) / 2 : M - 2 * u, by = F.tall ? H * 0.12 : M;
  c.path(bx + 1.4 * u, by + 1.4 * u, bs, bs * 0.8, K.burstD(bs, bs * 0.8, 15, c.r), '#111111', 'Burst shadow');
  c.path(bx, by, bs, bs * 0.8, K.burstD(bs, bs * 0.8, 15, c.r), '#fff6d5', 'Burst', { stroke: { c: '#111111', w: 0.5 * u } });
  const bt = K.lines(c, bx + bs * 0.22, bs * 0.56, by + bs * 0.22, by + bs * 0.58, [
    { s: k.labels?.burst ?? 'SALE!', size: bs * 0.16, role: 'head', color: '#c81e1e', lines: 1, name: 'Burst word' },
    { s: k.off, size: bs * 0.1, role: 'num', color: '#111111', lines: 1, name: 'Offer' },
  ], { align: 'center', anchor: 'middle', gap: 0.4 * u });
  void bt;
  const bw = F.tall ? W - 2 * M : W * 0.56, bh0 = F.tall ? H * 0.24 : H * 0.36;
  const bxx = W - M - bw, byy = F.tall ? H * 0.56 : H * 0.44;
  c.path(bxx, byy, bw, bh0, K.bubbleD(bw, bh0, 4 * u, 'l'), '#ffffff', 'Speech bubble', { stroke: { c: '#111111', w: 0.5 * u } });
  K.lines(c, bxx + 4 * u, bw - 8 * u, byy + 3 * u, byy + bh0 * 0.78 - 2 * u, [
    { s: k.head, size: 6 * u, role: 'head', color: '#111111', lines: 3, name: 'Headline' },
    { s: k.sub, size: 2.7 * u, color: '#333333', lines: 2, name: 'Details' },
  ], { anchor: 'middle', gap: 1 * u });
  const ink = K.on(pal.accent2);
  if (k.brand) K.label(c, k.brand, W - M, M, 2.5 * u, ink, 'right', W * 0.4, 'Brand');
  if (k.cta) K.cta(c, k.cta, M, H - M - 6.6 * u, 2.7 * u, '#111111', '#ffffff');
  if (k.date) K.label(c, k.date, W - M, H - M - 4.6 * u, 2.4 * u, ink, 'right', W * 0.5, 'Dates');
}
