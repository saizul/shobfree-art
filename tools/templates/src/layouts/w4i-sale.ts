/** W4-I campaign sale posts (square / 4:5 / story). Original compositions; u = 1 % of the short side. */
import type { Ctx } from '../kit.ts';
import { lin, rad } from '../kit.ts';
import type { Copy } from '../copy.ts';
import * as K from './w4i-kit.ts';

const { withAlpha, mix } = K;

/* 1. Crossing marquee tapes (Black Friday style): two tapes in an X, big offer + headline below. */
export function i4Tape(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const F = K.fmt(c), M = 7 * u;
  c.bg(pal.bg);
  c.path(0, 0, W, H, K.dotsD(W, H, 4 * u, 0.25 * u), withAlpha(pal.ink, 0.07), 'Dot texture');
  const ty = F.tall ? H * 0.3 : F.port ? H * 0.3 : H * 0.29;
  const word = k.labels?.tape ?? k.kicker ?? 'SALE';
  K.tape(c, word, ty - 2 * u, -11, 8.5 * u, pal.ink, pal.bg, 'Back tape');
  K.tape(c, word, ty + 2 * u, 8, 8.5 * u, pal.accent, pal.onAccent, 'Front tape');
  K.brandAt(c, k, M, M, 2.6 * u, pal.ink, pal.accent);
  if (k.date) K.label(c, k.date, W - M, M, 2.4 * u, pal.muted, 'right', W * 0.45, 'Dates');
  const y0 = ty + 14 * u;
  K.lines(c, M, W - 2 * M, y0, H - M, [
    { s: k.off, size: (F.tall ? 30 : 24) * u, role: 'num', color: pal.accent, lines: 1, name: 'Offer', lineH: 0.9 },
    { s: k.head, size: (F.tall ? 7.4 : 6.4) * u, role: 'head', color: pal.ink, lines: 3, name: 'Headline' },
    { s: k.sub, size: 3 * u, color: pal.muted, lines: 3, name: 'Details' },
  ], { anchor: 'middle', gap: 2.2 * u, extra: () => [K.cta(c, k.cta, M, 0, 2.8 * u, pal.ink, pal.bg)] });
}

/* 2. Terminal window (Cyber Monday style): prompt line, offer, segmented progress bar, category checklist. */
export function i4Terminal(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const F = K.fmt(c), M = 7 * u;
  c.bg(lin(160, pal.bg, pal.bg2));
  c.path(0, 0, W, H, K.dotsD(W, H, 3.2 * u, 0.22 * u, false), withAlpha(pal.accent, 0.18), 'Grid dots');
  const ww = W - 2 * M, wy = F.tall ? H * 0.17 : M + 6 * u;
  const wh = F.tall ? H * 0.5 : F.port ? H * 0.56 : H * 0.6;
  c.rect(M, wy, ww, wh, pal.surface, 'Terminal window', { radius: 2.4 * u, stroke: { c: withAlpha(pal.accent, 0.6), w: 0.3 * u }, shadow: K.soft(c, 0.3, 1.2, 4) });
  c.rect(M, wy, ww, 6 * u, mix(pal.surface, pal.ink, 0.08), 'Title bar', { radius: 2.4 * u });
  c.rect(M, wy + 3 * u, ww, 3 * u, mix(pal.surface, pal.ink, 0.08), 'Title bar base');
  ['#ff5f57', '#febc2e', '#28c840'].forEach((col, i) => c.circle(M + 4 * u + i * 3.4 * u, wy + 3 * u, 1 * u, col, `Window dot ${i + 1}`));
  K.label(c, k.labels?.file ?? 'deals.sh', M + ww / 2, wy + 1.6 * u, 2.3 * u, pal.muted, 'center', ww * 0.4, 'Window title');
  const ix = M + 5 * u, iw = ww - 10 * u;
  const items = (k.items ?? []).slice(0, F.tall ? 4 : 3);
  const prog = Number(k.labels?.progress ?? 70) / 100;
  K.lines(c, ix, iw, wy + 9 * u, wy + wh - 4 * u, [
    { s: `> ${k.kicker ?? 'run sale'}`, size: 2.8 * u, role: 'label', color: pal.accent, lines: 2, name: 'Prompt' },
    { s: k.off, size: (F.tall ? 26 : 21) * u, role: 'num', color: pal.ink, lines: 1, name: 'Offer', lineH: 0.92 },
  ], { anchor: 'top', gap: 2 * u, extra: (s) => {
    const n = 20, g = 0.5 * u, bw = (iw - (n - 1) * g) / n, bh = 3.4 * u * s;
    const bar = Array.from({ length: n }, (_, i) => c.rect(ix + i * (bw + g), 0, bw, bh, i < Math.round(n * prog) ? pal.accent : withAlpha(pal.ink, 0.12), i < Math.round(n * prog) ? 'Progress block' : 'Progress empty', { radius: 0.3 * u }));
    const pl = c.text(`${k.labels?.loading ?? 'Loading deals'} ${Math.round(prog * 100)}%`, { x: ix, y: 0, w: iw, size: 2.4 * u, role: 'label', name: 'Progress label', color: pal.muted, maxLines: 1 });
    const rowsO = items.map((it) => {
      const t = c.text(`[x]  ${it}`, { x: ix, y: 0, w: iw, size: 2.8 * u, name: 'Category', color: pal.ink, maxLines: 1, face: c.fp.label ? { ...c.fp.label, upper: false, ls: 0 } : undefined });
      return t;
    });
    return [bar, pl, ...rowsO];
  } });
  const by0 = wy + wh + 4 * u;
  K.lines(c, M, W - 2 * M, by0, H - M, [
    { s: k.head, size: (F.tall ? 7 : 5.6) * u, role: 'head', color: pal.ink, lines: 2, name: 'Headline' },
    { s: k.date, size: 2.6 * u, color: pal.muted, lines: 2, name: 'Dates' },
  ], { anchor: 'middle', gap: 1.6 * u, extra: () => [K.cta(c, k.cta, M, 0, 2.8 * u, pal.accent, pal.onAccent)] });
  if (k.brand) K.label(c, k.brand, W - M, F.tall ? H * 0.17 - 5 * u : M - 0.6 * u, 2.4 * u, pal.muted, 'right', W * 0.5, 'Brand');
}

/* 3. Rubber stamp seal with curved text around a big offer, rays behind. */
export function i4StampSeal(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const F = K.fmt(c), M = 7 * u;
  c.bg(pal.bg);
  const R = Math.min(W * 0.36, H * (F.tall ? 0.22 : 0.27));
  const cx = W / 2, cy = F.tall ? H * 0.36 : F.port ? H * 0.38 : H * 0.4;
  let rays = '';
  for (let i = 0; i < 24; i++) rays += K.barD(cx, cy, Math.hypot(W, H) * 1.2, R * 0.16, (i * Math.PI) / 24);
  c.path(0, 0, W, H, rays, withAlpha(pal.accent, 0.06), 'Rays');
  c.path(cx - R * 1.12, cy - R * 1.12, R * 2.24, R * 2.24, K.sealD(R * 2.24, R * 2.24, 40, 0.93), pal.accent, 'Seal', { rot: -6, shadow: K.soft(c, 0.2, 1, 4) });
  c.path(cx - R * 0.9, cy - R * 0.9, R * 1.8, R * 1.8, K.ringD(R * 0.9, R * 0.9, R * 0.9, 0.35 * u) + K.ringD(R * 0.9, R * 0.9, R * 0.62, 0.25 * u), withAlpha(pal.onAccent, 0.75), 'Seal rings');
  if (k.kicker) K.arcText(c, k.kicker, { cx, cy, R: R * 0.68, top: true, size: 2.8 * u, color: pal.onAccent, maxDeg: 140, name: 'Seal text top' });
  if (k.labels?.ring) K.arcText(c, k.labels.ring, { cx, cy, R: R * 0.68, top: false, size: 2.6 * u, color: pal.onAccent, maxDeg: 120, name: 'Seal text bottom' });
  K.lines(c, cx - R * 0.55, R * 1.1, cy - R * 0.5, cy + R * 0.5, [
    { s: k.off, size: R * 0.42, role: 'num', color: pal.onAccent, lines: 2, name: 'Offer', lineH: 0.92 },
    { s: k.sub, size: 2.6 * u, role: 'label', color: pal.onAccent, lines: 2, name: 'Offer note' },
  ], { align: 'center', anchor: 'middle', gap: 0.8 * u });
  K.lines(c, M, W - 2 * M, cy + R * 1.2 + 3 * u, H - M, [
    { s: k.head, size: (F.tall ? 7.6 : 6.2) * u, role: 'head', color: pal.ink, lines: 2, name: 'Headline' },
    { s: k.date, size: 2.7 * u, color: pal.muted, lines: 2, name: 'Dates' },
  ], { align: 'center', anchor: 'middle', gap: 1.6 * u, extra: () => [K.cta(c, k.cta, W / 2, 0, 2.8 * u, pal.ink, pal.bg, 'center')] });
  K.brandAt(c, k, W / 2, F.tall ? H * 0.06 : M - 2 * u, 2.4 * u, pal.ink, pal.accent, 'center');
}

/* 4. Buy one, get one: two product cards joined by a plus, the second wears a FREE corner ribbon. */
export function i4Bogo(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const F = K.fmt(c), M = 7 * u;
  c.bg(pal.bg);
  c.rect(0, H * 0.5, W, H * 0.5, pal.bg2, 'Lower band');
  K.brandAt(c, k, M, M, 2.6 * u, pal.ink, pal.accent);
  const top = K.lines(c, M, W - 2 * M, M + 6 * u, F.tall ? H * 0.32 : H * 0.3, [
    { s: k.kicker, size: 2.7 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: (F.tall ? 9.5 : 7.6) * u, role: 'head', color: pal.ink, lines: 2, name: 'Headline' },
  ], { anchor: 'bottom', gap: 1.4 * u });
  const g = 6 * u, cw = (W - 2 * M - g) / 2;
  const cy0 = top.bottom + 4 * u;
  const ch = Math.min(cw * (F.tall ? 1.45 : 1.15), H * 0.5, H - cy0 - (F.sq ? 25.5 : 30) * u);
  const names = (k.items ?? []).map(K.parts);
  for (let i = 0; i < 2; i++) {
    const x = M + i * (cw + g);
    c.rect(x, cy0, cw, ch, pal.surface, `Product card ${i + 1}`, { radius: 2.4 * u, shadow: K.soft(c, 0.14, 0.8, 3) });
    K.ph(c, x + 1.8 * u, cy0 + 1.8 * u, cw - 3.6 * u, ch - 12 * u, 'rounded', k.labels?.[`photo${i + 1}`] ?? k.labels?.photo);
    const [n, p] = names[i] ?? [];
    if (n) c.text(n, { x: x + 2.4 * u, y: cy0 + ch - 9 * u, w: cw * 0.62, size: 2.6 * u, role: 'head', name: 'Product name', color: pal.ink, maxLines: 2 });
    if (p) c.text(i === 1 ? (k.labels?.free ?? 'FREE') : p, { x: x + cw * 0.6, y: cy0 + ch - 8.6 * u, w: cw * 0.4 - 2.4 * u, size: 3.2 * u, role: 'num', name: 'Price', color: i === 1 ? K.best(pal.surface, pal.accent, pal.ink) : pal.ink, align: 'right', maxLines: 1, ...(i === 0 ? {} : {}) });
  }
  // corner ribbon on card 2
  const x2 = M + cw + g, rs = Math.min(cw * 0.42, 16 * u);
  c.path(x2 + cw - rs, cy0, rs, rs, K.poly([[0, 0], [rs * 0.45, 0], [rs, rs * 0.55], [rs, rs]]), pal.accent, 'Free ribbon');
  const rt = c.text(k.labels?.free ?? 'FREE', { x: x2 + cw - rs * 0.86, y: cy0 + rs * 0.26, w: rs * 0.9, size: 2.5 * u, role: 'label', name: 'Ribbon text', color: pal.onAccent, align: 'center', maxLines: 1 });
  rt.rot = 45;
  c.overlapOk.add(rt.id);
  c.circle(W / 2, cy0 + ch * 0.42, 4.6 * u, pal.accent, 'Plus disc');
  c.path(W / 2 - 2.4 * u, cy0 + ch * 0.42 - 2.4 * u, 4.8 * u, 4.8 * u, K.poly([[1.9 * u, 0], [2.9 * u, 0], [2.9 * u, 1.9 * u], [4.8 * u, 1.9 * u], [4.8 * u, 2.9 * u], [2.9 * u, 2.9 * u], [2.9 * u, 4.8 * u], [1.9 * u, 4.8 * u], [1.9 * u, 2.9 * u], [0, 2.9 * u], [0, 1.9 * u], [1.9 * u, 1.9 * u]]), pal.onAccent, 'Plus');
  K.lines(c, M, W - 2 * M, cy0 + ch + 3 * u, H - M, [
    { s: k.sub, size: 3 * u, color: pal.ink, lines: 2, name: 'Details' },
    { s: k.date, size: 2.5 * u, color: pal.muted, lines: 2, name: 'Terms' },
  ], { anchor: 'middle', gap: 1.2 * u, align: 'center', extra: () => [K.cta(c, k.cta, W / 2, 0, 2.8 * u, pal.ink, pal.bg, 'center')] });
}

/* 5. Free shipping: road band with dashed lane, delivery truck with speed lines, threshold copy. */
export function i4Ship(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const F = K.fmt(c), M = 7 * u;
  c.bg(lin(180, pal.bg, pal.bg2));
  const roadY = F.tall ? H * 0.62 : F.sq ? H * 0.6 : H * 0.64, roadH = F.tall ? H * 0.1 : F.sq ? H * 0.08 : H * 0.1;
  c.rect(0, roadY, W, roadH, mix(pal.ink, pal.bg, 0.1), 'Road');
  c.path(0, roadY + roadH / 2 - 0.4 * u, W, 0.8 * u, K.dashLineD(W, 0.8 * u, 5 * u, 3.5 * u), withAlpha(pal.bg, 0.85), 'Lane dashes');
  const tw = Math.min(W * (F.sq ? 0.4 : 0.52), 58 * u), th = tw * 0.52, tx = W * 0.4, ty = roadY + roadH * 0.62 - th;
  const [body, wheels, win] = K.truckD(tw, th);
  c.path(tx, ty, tw, th, body, pal.accent, 'Truck');
  c.path(tx, ty, tw, th, win, withAlpha(pal.onAccent, 0.85), 'Truck window');
  c.path(tx, ty, tw, th, wheels, pal.ink, 'Wheels');
  if (k.icon) c.icon(k.icon, tx + tw * 0.2, ty + th * 0.18, th * 0.42, pal.onAccent, 'Box icon');
  for (let i = 0; i < 3; i++) c.rect(tx - (14 + i * 4) * u, ty + th * (0.22 + i * 0.18), (10 - i * 2) * u, 1 * u, withAlpha(pal.ink, 0.35), 'Speed line', { radius: 0.5 * u });
  K.brandAt(c, k, M, M, 2.6 * u, pal.ink, pal.accent);
  K.lines(c, M, W - 2 * M, M + 7 * u, ty - 4 * u, [
    { s: k.kicker, size: 2.7 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: (F.tall ? 12 : F.sq ? 8.4 : 10) * u, role: 'head', color: pal.ink, lines: 2, name: 'Headline', lineH: 0.95 },
    { s: k.sub, size: 3.2 * u, color: pal.muted, lines: 2, name: 'Threshold' },
  ], { anchor: 'middle', gap: 1.8 * u });
  K.lines(c, M, W - 2 * M, roadY + roadH + 3 * u, H - M, [
    { s: k.note, size: 3 * u, role: 'label', color: pal.ink, lines: 1, name: 'Code' },
    { s: k.date, size: 2.5 * u, color: pal.muted, lines: 2, name: 'Terms' },
  ], { anchor: 'middle', gap: 1.2 * u, extra: () => [K.cta(c, k.cta, M, 0, 2.7 * u, pal.accent, pal.onAccent)] });
}

/* 6. Flash sale: giant tilted bolt, offer, timer tiles (HH MM SS). labels.timer = "02|45|10" */
export function i4Bolt(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const F = K.fmt(c), M = 7 * u;
  c.bg(pal.bg);
  const bs = F.tall ? H * 0.5 : H * 0.72;
  c.path(W - bs * (F.tall ? 0.62 : 0.5), F.tall ? H * 0.04 : -H * 0.04, bs * 0.7, bs, K.boltD(bs * 0.7, bs), pal.accent2, 'Bolt', { rot: 12, opacity: 0.95 });
  c.path(-bs * 0.18, H - bs * 0.38, bs * 0.3, bs * 0.44, K.boltD(bs * 0.3, bs * 0.44), withAlpha(pal.accent, 0.25), 'Small bolt', { rot: -14 });
  K.brandAt(c, k, M, M, 2.6 * u, pal.ink, pal.accent);
  const parts = (k.labels?.timer ?? '02|45|10').split('|');
  const labs = (k.labels?.units ?? 'Hours|Minutes|Seconds').split('|');
  const res = K.lines(c, M, W * (F.tall ? 0.66 : 0.56), M + 8 * u, F.tall ? H * 0.62 : H * 0.62, [
    { s: k.kicker, size: 2.8 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: (F.tall ? 13 : 11) * u, role: 'head', color: pal.ink, lines: 2, name: 'Headline', lineH: 0.92 },
    { s: k.off, size: (F.tall ? 9 : 7.4) * u, role: 'num', color: pal.accent, lines: 1, name: 'Offer' },
    { s: k.sub, size: 3 * u, color: pal.muted, lines: 2, name: 'Details' },
  ], { anchor: 'middle', gap: 1.6 * u });
  const tw = Math.min(17 * u, (W - 2 * M - 8 * u) / 3), thh = tw * 1.1, gy = res.bottom + (F.tall ? 8 : 5) * u;
  parts.slice(0, 3).forEach((v, i) => K.flipTile(c, M + i * (tw + 4 * u), gy, tw, thh, v, labs[i], { bg: pal.ink, fg: pal.bg, lab: pal.muted, hinge: pal.bg }));
  const cy = gy + thh + 8 * u;
  if (k.cta && cy < H - M - 4 * u) K.cta(c, k.cta, M, Math.min(cy, H - M - 7 * u), 2.8 * u, pal.accent, pal.onAccent);
  if (k.date) K.label(c, k.date, W - M, H - M - 3 * u, 2.4 * u, pal.muted, 'right', W * 0.6, 'Ends');
}

/* 7. Notebook page (back to school): ruled lines, margin rule, spiral holes, sticky note offer, pencil, supply checklist. */
export function i4Notebook(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const F = K.fmt(c);
  const paper = '#fffdf6', rule = '#c9dcf2', margin = '#e8a0a0', ink = '#1f2a44', mut = '#4a5568';
  c.bg(pal.accent);
  const px = 5 * u, py = 5 * u, pw = W - 10 * u, phh = H - 10 * u;
  c.rect(px, py, pw, phh, paper, 'Paper', { radius: 1.6 * u, shadow: K.soft(c, 0.25, 1, 3) });
  let rl = '';
  for (let y = py + 14 * u; y < py + phh - 3 * u; y += 6 * u) rl += K.poly([[px, y], [px + pw, y], [px + pw, y + 0.25 * u], [px, y + 0.25 * u]]);
  c.path(px, 0, pw, H, K.shiftD(rl, -px, 0), rule, 'Ruled lines');
  c.rect(px + 15 * u, py, 0.35 * u, phh, margin, 'Margin rule');
  let holes = '';
  for (let y = py + 6 * u; y < py + phh - 3 * u; y += 7 * u) holes += K.circ(px + 6 * u, y, 1.5 * u);
  c.path(px, py, 12 * u, phh, K.shiftD(holes, -px, -py), pal.accent, 'Spiral holes');
  const x = px + 19 * u, w = pw - 24 * u;
  const items = (k.items ?? []).slice(0, F.tall ? 6 : 4);
  const res = K.lines(c, x, w * (F.sq ? 0.62 : 0.95), py + 6 * u, F.tall ? H * 0.5 : H * 0.6, [
    { s: k.kicker, size: 2.7 * u, role: 'label', color: '#b42318', lines: 1, name: 'Kicker' },
    { s: k.head, size: (F.tall ? 10 : 8) * u, role: 'head', color: ink, lines: 3, name: 'Headline' },
    { s: k.sub, size: 3 * u, color: mut, lines: 3, name: 'Details' },
  ], { anchor: 'top', gap: 1.6 * u });
  let y = res.bottom + 4 * u;
  for (const it of items) {
    c.rect(x, y + 0.4 * u, 3 * u, 3 * u, { t: 'none' }, 'Checkbox', { stroke: { c: ink, w: 0.3 * u }, radius: 0.4 * u });
    c.path(x + 0.5 * u, y + 0.6 * u, 2.6 * u, 2 * u, K.poly([[0, 1 * u], [0.6 * u, 0.4 * u], [1 * u, 1 * u], [2.2 * u, 0], [2.6 * u, 0.5 * u], [1 * u, 2 * u]]), '#b42318', 'Tick');
    c.text(it, { x: x + 5 * u, y, w: w * 0.6, size: 3 * u, name: 'Supply', color: ink, maxLines: 1 });
    y += 6 * u;
  }
  // sticky note
  const ns = F.sq ? 30 * u : 34 * u, nx = px + pw - ns - 4 * u, ny = F.sq ? py + 8 * u : py + phh - ns - (F.tall ? 26 : 12) * u;
  c.rect(nx, ny, ns, ns, '#ffe680', 'Sticky note', { rot: 5, shadow: K.soft(c, 0.2, 0.8, 2) });
  const nt = K.lines(c, nx + 3 * u, ns - 6 * u, ny + 3 * u, ny + ns - 3 * u, [
    { s: k.off, size: ns * 0.3, role: 'num', color: ink, lines: 1, name: 'Offer' },
    { s: k.labels?.note ?? k.note, size: 2.5 * u, role: 'label', color: ink, lines: 2, name: 'Offer note' },
  ], { align: 'center', anchor: 'middle', gap: 0.6 * u });
  for (const o of c.objs) if (o.type === 'text' && o.y >= nt.top - 1 && o.x >= nx) o.rot = 5;
  // pencil
  const pl = Math.min(pw * 0.6, 60 * u), ph = 3.4 * u, pxx = px + pw - pl - 4 * u, pyy = py + phh - 7 * u;
  const [pb, pt, plead, pe] = K.pencilD(pl, ph);
  c.path(pxx, pyy, pl, ph, pb, '#f2b705', 'Pencil body', { rot: -8 });
  c.path(pxx, pyy, pl, ph, pt, '#f3d9b1', 'Pencil wood', { rot: -8 });
  c.path(pxx, pyy, pl, ph, plead, '#333333', 'Pencil lead', { rot: -8 });
  c.path(pxx, pyy, pl, ph, pe, '#e88a9a', 'Eraser', { rot: -8 });
  if (k.cta) K.cta(c, k.cta, x, py + phh - (F.tall ? 18 : 15) * u, 2.6 * u, ink, paper);
  if (k.brand) K.label(c, k.brand, px + pw - 4 * u, py + 2.6 * u, 2.4 * u, mut, 'right', pw * 0.62, 'Brand');
}

/* 8. Chalkboard with a wooden frame, chalk lettering, ruler along the bottom. */
export function i4Chalk(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const F = K.fmt(c);
  const board = k.labels?.board ?? '#23372c', wood = '#9a6a3f', chalk = '#f4f1e8', yellow = '#f7e27a';
  c.bg(wood);
  c.path(0, 0, W, H, K.diagStripesD(W, H, 3 * u, 0.6 * u), withAlpha('#5c3b1e', 0.25), 'Wood grain');
  const fx = 4.5 * u, bw = W - 2 * fx, bh = H - 2 * fx - (F.tall ? 0 : 0);
  c.rect(fx, fx, bw, bh, rad(0.5, 0.45, 0.8, mix(board, '#ffffff', 0.08), board), 'Board');
  c.path(fx, fx, bw, bh, K.dotsD(bw, bh, 2.4 * u, 0.12 * u), withAlpha('#ffffff', 0.06), 'Chalk dust');
  const M = fx + 6 * u, w = W - 2 * M;
  // doodles
  c.path(W - M - 10 * u, M, 9 * u, 9 * u, K.starD(9 * u, 9 * u), withAlpha(yellow, 0.8), 'Chalk star', { rot: 12 });
  c.path(M, F.tall ? H * 0.12 : M + 2 * u, 8 * u, 8 * u, K.ringD(4 * u, 4 * u, 4 * u, 0.5 * u), withAlpha(chalk, 0.5), 'Chalk circle');
  const res = K.lines(c, M, w, M + (F.tall ? 12 : 10) * u, H - M - 14 * u, [
    { s: k.kicker, size: 2.8 * u, role: 'label', color: yellow, lines: 1, name: 'Kicker' },
    { s: k.head, size: (F.tall ? 11 : 9) * u, role: 'head', color: chalk, lines: 3, name: 'Headline' },
    { s: k.off, size: (F.tall ? 16 : 12) * u, role: 'num', color: yellow, lines: 1, name: 'Offer' },
    { s: k.sub, size: 3 * u, color: chalk, lines: 3, name: 'Details' },
  ], { align: 'center', anchor: 'middle', gap: 2 * u, extra: () => [K.cta(c, k.cta, W / 2, 0, 2.7 * u, yellow, '#23372c', 'center')] });
  const off = c.objs.find((o) => o.name === 'Offer');
  if (off) c.rect(W / 2 - 18 * u, off.y + off.h + 0.4 * u, 36 * u, 0.7 * u, withAlpha(yellow, 0.7), 'Chalk underline', { radius: 0.4 * u, rot: -1.5 });
  void res;
  // ruler on the ledge
  const rw = Math.min(w * 0.7, 62 * u), rh = 4.6 * u, rx = W / 2 - rw / 2, ry = H - fx - rh - 3 * u;
  c.rect(rx, ry, rw, rh, '#e9c46a', 'Ruler', { radius: 0.5 * u });
  let ticks = '';
  for (let i = 0; i <= 30; i++) { const tx = 1.2 * u + (i * (rw - 2.4 * u)) / 30, th = i % 5 ? 1.2 * u : 2.2 * u; ticks += K.poly([[tx, 0], [tx + 0.25 * u, 0], [tx + 0.25 * u, th], [tx, th]]); }
  c.path(rx, ry, rw, rh, ticks, '#5c3b1e', 'Ruler ticks');
  if (k.brand) K.label(c, k.brand, W / 2, ry - 5 * u, 2.4 * u, chalk, 'center', w * 0.6, 'Brand');
}

/* 9. Winter sale: snowflakes, snowy hills, frosted circle with the offer. */
export function i4Snow(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const F = K.fmt(c), M = 7 * u;
  c.bg(lin(180, pal.bg, pal.bg2));
  const r = c.r;
  for (let i = 0; i < 14; i++) {
    const s = (3 + r() * 7) * u;
    c.path(r() * (W - s), r() * H * 0.7, s, s, K.snowflakeD(s), withAlpha('#ffffff', 0.25 + r() * 0.35), 'Snowflake', { rot: r() * 30 });
  }
  const hy = F.tall ? H * 0.74 : H * 0.72;
  c.path(0, hy - 6 * u, W, H - hy + 6 * u, K.hillsD(W, H - hy + 6 * u, 8 * u, 3), '#dfe9f3', 'Back hill');
  c.path(0, hy, W, H - hy, K.hillsD(W, H - hy, 7 * u, 2, 1), '#f7fbff', 'Snow');
  const R = Math.min(W * 0.3, H * (F.sq ? 0.16 : 0.2)), cx = W / 2, cy = F.tall ? H * 0.42 : F.sq ? H * 0.5 : H * 0.46;
  c.circle(cx, cy, R * 1.16, withAlpha('#ffffff', 0.12), 'Frost halo');
  c.circle(cx, cy, R, '#ffffff', 'Frosted disc', { shadow: K.soft(c, 0.2, 1, 5) });
  const ink = '#0f2747';
  K.lines(c, cx - R * 0.78, R * 1.56, cy - R * 0.7, cy + R * 0.7, [
    { s: k.labels?.upto ?? 'Up to', size: 2.6 * u, role: 'label', color: ink, lines: 1, name: 'Up to' },
    { s: k.off, size: R * 0.5, role: 'num', color: K.best('#ffffff', pal.accent, ink), lines: 1, name: 'Offer', lineH: 0.95 },
    { s: k.sub, size: 2.6 * u, role: 'label', color: ink, lines: 2, name: 'Offer note' },
  ], { align: 'center', anchor: 'middle', gap: 0.8 * u });
  K.lines(c, M, W - 2 * M, M + (F.tall ? 9 : 5) * u, cy - R * 1.2 - 2 * u, [
    { s: k.kicker, size: 2.7 * u, role: 'label', color: pal.muted, lines: 1, name: 'Kicker' },
    { s: k.head, size: (F.tall ? 9 : 7.2) * u, role: 'head', color: pal.ink, lines: 2, name: 'Headline' },
  ], { align: 'center', anchor: 'bottom', gap: 1.2 * u });
  K.lines(c, M, W - 2 * M, hy + 6 * u, H - M, [
    { s: k.date, size: 2.6 * u, color: ink, lines: 2, name: 'Dates' },
  ], { align: 'center', anchor: 'middle', gap: 1.6 * u, extra: () => [K.cta(c, k.cta, W / 2, 0, 2.7 * u, ink, '#ffffff', 'center')] });
  if (k.brand) K.label(c, k.brand, W / 2, F.tall ? H * 0.05 : M - 3 * u, 2.4 * u, pal.ink, 'center', W * 0.6, 'Brand');
}

/* 10. Summer sale: striped beach umbrella, sun, waves and sand; copy in the sky. */
export function i4Parasol(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const F = K.fmt(c), M = 7 * u;
  c.bg(lin(180, pal.bg, pal.bg2));
  const sandY = F.tall ? H * 0.76 : H * 0.72;
  c.circle(W * 0.84, F.tall ? H * 0.08 : H * 0.16, 9 * u, pal.accent2, 'Sun');
  c.path(0, sandY - 7 * u, W, 10 * u, K.waveRibbonD(W, 5 * u, 1.4 * u, W / 3, 5 * u), withAlpha(pal.accent, 0.55), 'Wave back');
  c.path(0, sandY - 3 * u, W, 8 * u, K.waveRibbonD(W, 4 * u, 1.2 * u, W / 4, 4 * u, 1.3), withAlpha(pal.accent, 0.85), 'Wave front');
  c.rect(0, sandY, W, H - sandY, '#f3dcae', 'Sand');
  c.path(0, sandY, W, H - sandY, K.dotsD(W, H - sandY, 3 * u, 0.25 * u), withAlpha('#a07a3a', 0.35), 'Sand grain');
  const uw = F.tall ? W * 0.62 : W * 0.5, uh = uw * 1.05, ux = W - uw * 0.9, uy = sandY - uh * 0.92;
  const [can, pole] = K.umbrellaD(uw, uh, 6);
  c.path(ux, uy, uw, uh, pole, '#6b4f2a', 'Umbrella pole', { rot: -14 });
  c.path(ux, uy, uw, uh, can, '#ffffff', 'Umbrella', { rot: -14, shadow: K.soft(c, 0.15, 0.8, 3) });
  c.path(ux, uy, uw, uh, K.umbrellaStripesD(uw, uh, 6), pal.accent, 'Umbrella stripes', { rot: -14 });
  K.brandAt(c, k, M, M, 2.6 * u, pal.ink, pal.accent);
  K.lines(c, M, W * (F.tall ? 0.66 : 0.56), M + 7 * u, F.tall ? H * 0.42 : uy + uh * 0.3, [
    { s: k.kicker, size: 2.8 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: (F.tall ? 11 : 8.4) * u, role: 'head', color: pal.ink, lines: 3, name: 'Headline', lineH: 0.95 },
    { s: k.off, size: (F.tall ? 9 : 7) * u, role: 'num', color: pal.accent, lines: 1, name: 'Offer' },
  ], { anchor: 'top', gap: 1.6 * u });
  K.lines(c, M, W - 2 * M, sandY + 4 * u, H - M, [
    { s: k.sub, size: 3 * u, color: '#3d2a12', lines: 2, name: 'Details' },
    { s: k.date, size: 2.5 * u, color: '#5a4022', lines: 1, name: 'Dates' },
  ], { anchor: 'middle', gap: 1 * u, extra: () => [K.cta(c, k.cta, M, 0, 2.7 * u, '#3d2a12', '#f3dcae')] });
}
