/**
 * W5-B animated posts: quotes + testimonials (1:1 and 4:5).
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  an, E, LP, ONE, done, tall, box, lab, on, T, col, foot, F, hface, mix, alpha, frame, grad, radial, rrect, pp, parts, sprig, starRow, star,
  bubble, heartD, initials, dots, blob, sparkles, waveTop,
} from './w5b-kit.ts';

/** Quote-mark glyph pair drawn as paths (s x s*0.8). */
function marks(s: number): string {
  const h = s * 0.8, w2 = s * 0.44;
  const one = (x: number) => {
    const r = w2 * 0.5;
    const pts: [number, number][] = [];
    for (let i = 0; i <= 20; i++) { const a = (i / 20) * Math.PI * 2; pts.push([x + r + Math.cos(a) * r, h - r + Math.sin(a) * r]); }
    return pp(pts) + pp([[x + r * 0.15, h - r * 1.1], [x + r * 0.9, h - r * 1.6], [x + w2 * 0.85, 0], [x + w2, h * 0.06], [x + r * 1.95, h - r]]);
  };
  return one(0) + one(s - w2);
}

/* ============================== QUOTE ============================== */

/** Giant quote marks bleeding off the corner, large italic serif quote, author with rule. */
export function b5QuoteGiant(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const { M, w } = box(c, 8);
  const t = tall(c);
  c.bg(pal.bg);
  const S = 46 * u;
  an(c.path(-S * 0.12, -S * 0.08, S, S * 0.8, marks(S), pal.deco, 'Quote marks'), E('pop', 0, 700), LP('breathe', 5000));
  an(c.rect(M, H - M - 1 * u, w * 0.18, Math.max(3, 0.5 * u), pal.accent, 'Corner rule'), E('wipe', 1500));
  const long = (k.quote ?? '').length > 70;
  const res = col(c, M, w, t ? H * 0.22 : H * 0.2, H - M - 6 * u, [
    { s: k.quote, size: (t ? 9 : 8) * u, color: pal.ink, face: hface(c, k, F.serifI()), name: 'Quote', lines: 7 },
    (kk: number) => [c.rect(M, 0, 8 * u * Math.max(kk, 0.8), Math.max(3, 0.45 * u), pal.accent, 'Author rule')],
    { s: k.author, size: 3.4 * u, color: on(pal.accent, pal.bg, 3.2), role: 'label', name: 'Author', lines: 1 },
    { s: k.role, size: 3 * u, color: pal.muted, name: 'Role', lines: 1, gap: 0.6 },
  ], { anchor: 'middle', gap: 3 });
  an(res.o.Quote, E(long ? 'rise' : 'typewriter', 400, long ? 900 : 1500));
  an(res.o['Author rule'], E('wipe', 1900));
  an(res.o.Author, E('fade', 2100));
  an(res.o.Role, E('fade', 2250));
  const h = k.handle ?? k.brand;
  if (h) an(T(c, h, W / 2, H - M - 3 * u, W / 2 - M, 2.6 * u, pal.muted, { name: 'Handle', align: 'right', lines: 1 }), E('fade', 2400));
  done(c, 8000);
}

/** Classic double frame drawn in, small caps kicker, centred serif quote, sprig divider, author. */
export function b5QuoteFrame(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const t = tall(c);
  c.bg(grad(180, pal.bg, pal.bg2));
  const i1 = 4.5 * u, i2 = 6.5 * u;
  an(c.rect(i1, i1, W - 2 * i1, H - 2 * i1, { t: 'none' }, 'Outer frame', { stroke: { c: pal.accent, w: Math.max(2, 0.35 * u) } }), E('fade', 0, 800));
  an(c.rect(i2, i2, W - 2 * i2, H - 2 * i2, { t: 'none' }, 'Inner frame', { stroke: { c: pal.accent, w: Math.max(1.5, 0.15 * u) } }), E('fade', 250, 800));
  const M = 13 * u, w = W - 2 * M;
  const res = col(c, M, w, M, H - M, [
    { s: k.kicker, size: 2.8 * u, color: on(pal.accent, [pal.bg, pal.bg2], 3.2), role: 'label', name: 'Kicker', lines: 1, align: 'center', ls: 0.3 },
    { s: k.quote, size: (t ? 7.6 : 6.6) * u, color: pal.ink, face: hface(c, k), name: 'Quote', lines: 7, align: 'center', gap: 4 },
    (kk: number) => [c.path(W / 2 - 5 * u * kk, 0, 10 * u * kk, 14 * u * kk, sprig(10 * u * kk, 14 * u * kk, 4), pal.accent, 'Sprig', { rot: 90 })],
    { s: k.author, size: 3.2 * u, color: pal.ink, role: 'label', name: 'Author', lines: 1, align: 'center', gap: 3 },
    { s: k.role, size: 2.8 * u, color: pal.muted, name: 'Role', lines: 1, align: 'center', gap: 0.6 },
  ], { align: 'center', gap: 3 });
  // rotated sprig: keep it in the gap (its box is tall; rotation turns it sideways)
  an(res.o.Kicker, E('fade', 500));
  an(res.o.Quote, E('rise', 700, 900));
  an(res.o.Sprig, E('pop', 1500), LP('wobble', 4200));
  an(res.o.Author, E('fade', 1700));
  an(res.o.Role, E('fade', 1850));
  const h = k.handle ?? k.brand;
  if (h) an(T(c, h, M, H - i2 - 5.2 * u, w, 2.4 * u, pal.muted, { name: 'Handle', align: 'center', lines: 1 }), E('fade', 2000));
  done(c, 8000);
}

/** Highlighter quote: each line its own box, marker bars wipe in behind *marked* lines, bold sans. */
export function b5QuoteBlocks(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const { M, w } = box(c, 8);
  const t = tall(c);
  c.bg(pal.bg);
  an(c.path(W - M - 18 * u, M, 18 * u, 18 * u, dots(18 * u, 18 * u, 6, 6, 0.45 * u), pal.deco, 'Dots'), E('fade', 0));
  const lines = parts(lab(k, 'lines', k.quote ?? ''));
  const face = hface(c, k, F.outfit(800));
  // size so the longest line fills ~90 % of the width (clamped)
  let widest = 0;
  for (const ln of lines) { const p = T(c, ln.replace(/^\*/, ''), 0, 0, W * 4, 10 * u, pal.ink, { name: 'Probe', face, lines: 1 }); c.hug(p, 0); widest = Math.max(widest, p.w); c.drop(p); }
  const size = Math.max(6 * u, Math.min((t ? 13 : 11.5) * u, (10 * u * (w - 4 * u) * 0.94) / Math.max(1, widest), ((H - 2 * M - 30 * u) / Math.max(1, lines.length)) / 1.42));
  const hl = pal.dark ? pal.accent : pal.accent2;
  const lineH = size * 1.42;
  const block = lines.length * lineH;
  const y0 = Math.max(M + 10 * u, (H - block) / 2 - 6 * u);
  lines.forEach((ln0, i) => {
    const marked = ln0.startsWith('*');
    const ln = ln0.replace(/^\*/, '');
    const bgc = marked ? hl : pal.bg;
    const tt = T(c, ln, M + 1.5 * u, y0 + i * lineH, w - 3 * u, size, on(pal.ink, bgc), { name: `Line ${i + 1}`, face, lines: 1 });
    c.hug(tt, 4);
    tt.y = y0 + i * lineH + (lineH - tt.h) / 2;
    if (marked) {
      const bar = c.rect(tt.x - 1.5 * u, y0 + i * lineH + lineH * 0.1, tt.w + 3 * u, lineH * 0.82, hl, `Marker ${i + 1}`, { radius: 0.6 * u });
      c.front(tt);
      an(bar, E('wipe', 500 + i * 260, 600));
    }
    an(tt, E('fade', 300 + i * 260, 500));
  });
  const ay = y0 + block + 5 * u;
  const au = col(c, M, w, ay, H - M - 6 * u, [
    { s: k.author ? `— ${k.author}` : undefined, size: 3.4 * u, color: pal.ink, role: 'label', name: 'Author', lines: 1 },
    { s: k.role, size: 3 * u, color: pal.muted, name: 'Role', lines: 1, gap: 0.6 },
  ], { anchor: 'top' });
  an(au.o.Author, E('rise', 500 + lines.length * 260 + 200));
  an(au.o.Role, E('fade', 500 + lines.length * 260 + 350));
  an(foot(c, k, H - M - 2.8 * u, M, W - M, 2.6 * u, pal.muted), E('fade', 2400));
  done(c, 8000);
}

/** Photo top, overlapping quote card below, small author chip. */
export function b5QuotePhoto(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const t = tall(c);
  c.bg(pal.bg);
  const ph = t ? H * 0.52 : H * 0.5;
  an(frame(c, 0, 0, W, ph, 'rect', lab(k, 'photo', 'nature'), { name: 'Photo frame' }), E('fade', 0, 1000));
  const M = 7 * u;
  const cw = W - 2 * M, cy = ph - (t ? 12 : 14) * u, chh = H - cy - M;
  an(c.rect(M + 2 * u, cy + 2 * u, cw, chh, pal.accent, 'Card shadow', { radius: 2 * u }), E('rise', 300, 700));
  an(c.rect(M, cy, cw, chh, pal.surface, 'Card', { radius: 2 * u }), E('rise', 400, 700));
  const ink = on(pal.ink, pal.surface), acc = on(pal.accent, pal.surface, 3.2), mut = on(pal.muted, pal.surface);
  const qs = 9 * u;
  an(c.path(M + 6 * u, cy - qs * 0.45, qs, qs * 0.8, marks(qs), pal.accent, 'Quote marks'), E('pop', 900), LP('hop', 2800));
  const res = col(c, M + 6 * u, cw - 12 * u, cy + 7 * u, H - M - 5 * u, [
    { s: k.quote, size: (t ? 6.4 : 5.6) * u, color: ink, face: hface(c, k), name: 'Quote', lines: 6 },
    { s: k.author, size: 3.1 * u, color: acc, role: 'label', name: 'Author', lines: 1, gap: 2.4 },
    { s: k.role, size: 2.8 * u, color: mut, name: 'Role', lines: 1, gap: 0.5 },
  ], { anchor: 'middle' });
  an(res.o.Quote, E('rise', 800, 800));
  an(res.o.Author, E('fade', 1500));
  an(res.o.Role, E('fade', 1650));
  const h = k.handle ?? k.brand;
  if (h) {
    const tt = T(c, h, M, M * 0.6, W - 2 * M, 2.6 * u, '#ffffff', { name: 'Handle', role: 'label', lines: 1, align: 'right' });
    c.hug(tt, 4);
    tt.x = W - M - tt.w;
    const chip = c.rect(tt.x - 1.4 * u, tt.y - 0.8 * u, tt.w + 2.8 * u, tt.h + 1.6 * u, alpha('#000000', 0.55), 'Handle chip', { radius: (tt.h + 1.6 * u) / 2 });
    c.front(tt);
    an([chip, tt], E('fade', 1800));
  }
  done(c, 8000);
}

/** Notebook grid paper, rotated sticky note with tape, handwritten quote and signature. */
export function b5QuoteSticky(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const t = tall(c);
  const paper = pal.dark ? pal.bg : '#fbfaf6';
  c.bg(paper);
  let g = '';
  const st = 5 * u;
  for (let y = st; y < H; y += st) g += pp([[0, y], [W, y], [W, y + 1.5], [0, y + 1.5]]);
  for (let x = st; x < W; x += st) g += pp([[x, 0], [x + 1.5, 0], [x + 1.5, H], [x, H]]);
  an(c.path(0, 0, W, H, g, pal.dark ? pal.deco : '#dfe6ef', 'Grid'), E('fade', 0));
  const note = pal.dark ? pal.accent2 : mix(pal.accent2, '#fff6b0', 0.35);
  const nw = W * 0.76, nh = t ? H * 0.62 : H * 0.66, nx = (W - nw) / 2, ny = (H - nh) / 2 - (t ? 3 : 2) * u;
  const rot = -3;
  an(c.rect(nx, ny, nw, nh, note, 'Sticky note', { rot, shadow: { c: alpha('#000000', 0.18), x: 0.6 * u, y: 1.4 * u, blur: 3 * u } }), E('drop', 200, 700));
  an(c.rect(W / 2 - 11 * u, ny - 2.5 * u, 22 * u, 6 * u, alpha(pal.dark ? '#ffffff' : pal.accent, 0.45), 'Tape', { rot: 4 }), E('pop', 700));
  const ink = on(pal.dark ? pal.onAccent2 ?? '#1a1a1a' : '#1f2933', note);
  const q = T(c, k.quote, nx + 7 * u, 0, nw - 14 * u, (t ? 7.4 : 6.6) * u, ink, { name: 'Quote', face: F.kalam(), lines: 7, maxH: nh * 0.62, align: 'center', extra: { rot } });
  const a = k.author ? T(c, `— ${k.author}`, nx + 7 * u, 0, nw - 14 * u, 4.6 * u, ink, { name: 'Author', face: F.hand(), lines: 1, align: 'center', extra: { rot } }) : null;
  const total = q.h + (a ? 3 * u + a.h : 0);
  q.y = ny + nh / 2 - total / 2;
  if (a) a.y = q.y + q.h + 3 * u;
  an(q, E('fade', 900, 900));
  an(a, E('rise', 1700));
  const below = [k.handle ?? k.brand].filter(Boolean).join('');
  if (below) an(T(c, below, 0, H - 7 * u - 3 * u, W, 2.8 * u, on(pal.muted, paper), { name: 'Handle', role: 'label', lines: 1, align: 'center' }), E('fade', 2000));
  if (k.kicker) an(T(c, k.kicker, 0, 5.5 * u, W, 2.8 * u, on(pal.accent, paper, 3.2), { name: 'Kicker', role: 'label', lines: 1, align: 'center' }), E('fade', 300));
  done(c, 8000);
}

/* ============================== TESTIMONIAL ============================== */

/** Five stars pop one by one, quote, initials avatar + name + role. */
export function b5RevStars(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const { M, w } = box(c, 8);
  const t = tall(c);
  c.bg(radial(pal.bg2, pal.bg, 0.5, 0.3, 0.9));
  an(c.path(0, 0, W, H * 0.4, sparkles(W, H * 0.4, r, 10, 1.2 * u, 2.6 * u), pal.accent2, 'Sparkles', { opacity: 0.7 }), E('fade', 1400), LP('breathe', 3000));
  const ss = (t ? 9 : 8) * u, sg = 2 * u;
  const n = Number(lab(k, 'stars', '5'));
  const sw = 5 * ss + 4 * sg;
  const sy = t ? H * 0.16 : H * 0.13;
  for (let i = 0; i < 5; i++) {
    const on5 = i < n;
    an(c.path(W / 2 - sw / 2 + i * (ss + sg), sy, ss, ss, star(ss), on5 ? pal.accent : pal.deco, `Star ${i + 1}`), E('pop', 150 + i * 150, 450), i === 4 && on5 ? ONE('wobble', 900) : undefined);
  }
  const res = col(c, M, w, sy + ss + 5 * u, H - M - 18 * u, [
    { s: k.kicker, size: 3 * u, color: on(pal.accent, [pal.bg, pal.bg2], 3.2), role: 'label', name: 'Kicker', lines: 1, align: 'center' },
    { s: k.quote ? `“${k.quote}”` : undefined, size: (t ? 7.2 : 6.4) * u, color: pal.ink, face: hface(c, k), name: 'Quote', lines: 6, align: 'center', gap: 2 },
  ], { align: 'center' });
  an(res.o.Kicker, E('fade', 900));
  an(res.o.Quote, E('rise', 1050, 800));
  const ay = H - M - 13 * u, D = 11 * u;
  const nm = T(c, k.author, 0, 0, w * 0.6, 3.4 * u, pal.ink, { name: 'Author', role: 'head', lines: 1 });
  const rl = T(c, k.role, 0, 0, w * 0.6, 2.8 * u, pal.muted, { name: 'Role', lines: 1 });
  c.hug(nm, 2); c.hug(rl, 2);
  const blockW = D + 3 * u + Math.max(nm.w, rl.w);
  const bx = W / 2 - blockW / 2;
  const av = c.ellipse(bx, ay, D, D, pal.accent, 'Avatar');
  const it = T(c, initials(k.author), bx, 0, D, 4 * u, pal.onAccent, { name: 'Initials', role: 'head', lines: 1, align: 'center' });
  it.y = ay + D / 2 - it.h / 2;
  nm.x = bx + D + 3 * u; rl.x = nm.x;
  const th = nm.h + 0.4 * u + rl.h;
  nm.y = ay + D / 2 - th / 2; rl.y = nm.y + nm.h + 0.4 * u;
  an([av, it], E('pop', 1700));
  an([nm, rl], E('pan', 1850));
  done(c, 8000);
}

/** Chat bubbles: customer message, store reply, heart reaction; header line. */
export function b5RevChat(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const { M, w } = box(c, 7);
  const t = tall(c);
  c.bg(pal.bg2);
  const head = col(c, M, w, M, M + 18 * u, [
    { s: k.kicker, size: 3 * u, color: on(pal.accent, pal.bg2, 3.2), role: 'label', name: 'Kicker', lines: 1 },
    { s: k.head, size: (t ? 7.6 : 6.6) * u, color: on(pal.ink, pal.bg2), face: hface(c, k), name: 'Headline', lines: 2, gap: 1 },
  ], { anchor: 'top' });
  an(head.o.Kicker, E('fade', 0));
  an(head.o.Headline, E('rise', 150));
  // bubble 1 (incoming)
  const bw = w * 0.84, pad = 4 * u;
  const q = T(c, k.quote, M + pad, 0, bw - 2 * pad, (t ? 4.8 : 4.3) * u, on(pal.ink, pal.surface), { name: 'Quote', lines: 6 });
  const b1h = q.h + 2 * pad + 4 * u;
  const b1y = head.bottom + 6 * u;
  const b1 = c.path(M, b1y, bw, b1h / 0.84, bubble(bw, b1h / 0.84, 3 * u, 'left'), pal.surface, 'Bubble 1', { shadow: { c: alpha('#000000', 0.1), x: 0, y: 0.6 * u, blur: 2 * u } });
  q.y = b1y + pad; c.front(q);
  const nm = T(c, k.author, M + pad, q.y + q.h + 1.2 * u, bw - 2 * pad, 2.6 * u, on(pal.muted, pal.surface), { name: 'Author', role: 'label', lines: 1 });
  an([b1, q, nm], E('rise', 600, 600));
  // bubble 2 (reply)
  const rep = lab(k, 'reply', 'Thank you so much! See you soon.');
  const r2 = T(c, rep, 0, 0, w * 0.6, 3.6 * u, pal.onAccent, { name: 'Reply', lines: 3 });
  c.hug(r2, 2);
  const b2w = r2.w + 2 * pad, b2h = (r2.h + 2 * pad) / 0.84;
  const b2y = b1y + b1h / 0.84 + 4 * u;
  const b2 = c.path(W - M - b2w, b2y, b2w, b2h, bubble(b2w, b2h, 3 * u, 'right'), pal.accent, 'Bubble 2');
  r2.x = W - M - b2w + pad; r2.y = b2y + pad; c.front(r2);
  an([b2, r2], E('rise', 1300, 600));
  // reaction
  const hs = 7 * u;
  an(c.ellipse(M + bw - hs * 0.9, b1y + b1h / 0.84 * 0.84 - hs * 0.6, hs * 1.3, hs * 1.3, pal.surface, 'Reaction disc', { stroke: { c: pal.bg2, w: 0.5 * u } }), E('pop', 1000));
  an(c.path(M + bw - hs * 0.75, b1y + b1h / 0.84 * 0.84 - hs * 0.42, hs, hs * 0.9, heartD(hs, hs * 0.9), pal.accent, 'Heart'), E('pop', 1100), LP('pulse', 1400));
  const typing = c.rect(M, b2y + b2h + 4 * u, 14 * u, 6 * u, pal.surface, 'Typing bubble', { radius: 3 * u });
  const dd = c.path(M + 3 * u, b2y + b2h + 6.2 * u, 8 * u, 1.6 * u, dots(8 * u, 1.6 * u, 3, 1, 0.8 * u), on(pal.muted, pal.surface), 'Typing dots');
  if (b2y + b2h + 10 * u < H - M - 4 * u) { an(typing, E('fade', 1800)); an(dd, E('fade', 1800), LP('pulse', 900)); } else { c.drop(typing); c.drop(dd); }
  an(foot(c, k, H - M - 2.8 * u, M, W - M, 2.6 * u, on(pal.muted, pal.bg2)), E('fade', 2000));
  done(c, 8000);
}

/** Product photo + offset accent block, review card with star row, quote, name. */
export function b5RevCard(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const { M, w } = box(c, 7);
  const t = tall(c);
  c.bg(pal.bg);
  const pw = t ? w * 0.7 : w * 0.52, phh = t ? H * 0.42 : H * 0.56;
  an(c.rect(M + 3 * u, M + 3 * u, pw, phh, pal.accent2, 'Offset block', { radius: 2 * u }), E('pan', 0, 700));
  an(frame(c, M, M, pw, phh, 'rounded', lab(k, 'photo') || undefined, { name: 'Photo frame' }), E('pan', 150, 800));
  if (k.kicker) {
    const kx = M + pw + 6 * u;
    if (!t) an(T(c, k.kicker, kx, M + 2 * u, W - M - kx, 3 * u, on(pal.accent, pal.bg, 3.2), { name: 'Kicker', role: 'label', lines: 3 }), E('fade', 400));
    else an(T(c, k.kicker, M + pw + 6 * u, M + 2 * u, W - M - (M + pw + 6 * u), 3 * u, on(pal.accent, pal.bg, 3.2), { name: 'Kicker', role: 'label', lines: 4 }), E('fade', 400));
  }
  const cx = t ? M : W * 0.36, cy = t ? M + phh + 2 * u : H * 0.42;
  const cw = W - M - cx, chh = H - M - cy;
  an(c.rect(cx, cy, cw, chh, pal.surface, 'Review card', { radius: 2.4 * u, shadow: { c: alpha('#000000', 0.16), x: 0, y: 1.2 * u, blur: 4 * u } }), E('rise', 600, 700));
  const ss = 4.6 * u, sg = 1 * u;
  an(c.path(cx + 5 * u, cy + 5 * u, 5 * ss + 4 * sg, ss, starRow(Number(lab(k, 'stars', '5')), ss, sg), pal.accent, 'Stars'), E('wipe', 1000, 700));
  const ink = on(pal.ink, pal.surface), mut = on(pal.muted, pal.surface);
  const res = col(c, cx + 5 * u, cw - 10 * u, cy + 5 * u + ss + 3 * u, cy + chh - 4 * u, [
    { s: k.quote, size: (t ? 5.4 : 4.6) * u, color: ink, face: hface(c, k), name: 'Quote', lines: 6 },
    { s: k.author, size: 3 * u, color: ink, role: 'label', name: 'Author', lines: 1, gap: 2.4 },
    { s: k.role, size: 2.7 * u, color: mut, name: 'Role', lines: 1, gap: 0.5 },
  ], { anchor: t ? 'middle' : 'top' });
  an(res.o.Quote, E('rise', 1200, 700));
  an(res.o.Author, E('fade', 1700));
  an(res.o.Role, E('fade', 1850));
  const h = k.brand ?? k.handle;
  if (h && !t) an(T(c, h, M, H - M - 3 * u, cx - M - 4 * u, 2.6 * u, pal.muted, { name: 'Brand', role: 'label', lines: 2 }), E('fade', 2000));
  done(c, 8000);
}

/** Big rating score, star row, review count, 5..1 bars wiping in, one short quote. */
export function b5RevBig(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const { M, w } = box(c, 8);
  const t = tall(c);
  c.bg(pal.bg);
  an(c.path(0, H * 0.72, W, H * 0.28, waveTop(W, H * 0.28, 2 * u, 1.5), pal.bg2, 'Wave'), E('rise', 0, 800));
  const top = col(c, M, w, M, M + 10 * u, [
    { s: k.kicker, size: 3.2 * u, color: on(pal.accent, pal.bg, 3.2), role: 'label', name: 'Kicker', lines: 1 },
  ], { anchor: 'top' });
  an(top.o.Kicker, E('fade', 0));
  const score = T(c, lab(k, 'score', '4.9'), M, M + 6 * u, w * 0.5, (t ? 34 : 28) * u, pal.ink, { name: 'Score', face: hface(c, k, F.black()), lines: 1 });
  an(score, E('pop', 200, 700));
  const ss = 5 * u, sg = 1 * u;
  const sy = score.y + score.h + 1 * u;
  an(c.path(M, sy, 5 * ss + 4 * sg, ss, starRow(5, ss, sg), pal.accent, 'Stars'), E('wipe', 700, 700));
  const cnt = T(c, lab(k, 'count', 'Based on 2,300 reviews'), M, sy + ss + 2 * u, w * 0.48, 2.9 * u, pal.muted, { name: 'Count', lines: 2 });
  an(cnt, E('fade', 900));
  const bars = parts(lab(k, 'bars', '84|11|3|1|1')).map(Number);
  const bx = M + w * 0.54, bw = w * 0.46 - 8 * u, by0 = M + 8 * u;
  const bh = 3 * u, bgap = 4.2 * u;
  bars.forEach((v, i) => {
    const y = by0 + i * (bh + bgap);
    const lbl = T(c, String(5 - i), bx, y - 0.6 * u, 3 * u, 3 * u, pal.ink, { name: `Bar ${5 - i} label`, role: 'label', lines: 1 });
    const track = c.rect(bx + 4 * u, y, bw, bh, pal.deco, `Bar ${5 - i} track`, { radius: bh / 2 });
    const fill = c.rect(bx + 4 * u, y, Math.max(bh, (bw * v) / 100), bh, pal.accent, `Bar ${5 - i}`, { radius: bh / 2 });
    const pc = T(c, `${v}%`, bx + 4 * u + bw + 1 * u, y - 0.6 * u, 6 * u, 2.6 * u, pal.muted, { name: `Bar ${5 - i} value`, lines: 1 });
    an([lbl, track], E('fade', 500 + i * 120));
    an(fill, E('wipe', 700 + i * 150, 700));
    an(pc, E('fade', 900 + i * 150));
  });
  const qy = Math.max(cnt.y + cnt.h, by0 + 5 * (bh + bgap)) + 5 * u;
  const res = col(c, M, w, qy, H - M - 5 * u, [
    { s: k.quote ? `“${k.quote}”` : undefined, size: (t ? 6.4 : 5.2) * u, color: on(pal.ink, [pal.bg, pal.bg2]), face: hface(c, k), name: 'Quote', lines: 4 },
    { s: k.author, size: 2.9 * u, color: on(pal.muted, [pal.bg, pal.bg2]), role: 'label', name: 'Author', lines: 1, gap: 2 },
  ], { anchor: 'middle' });
  an(res.o.Quote, E('rise', 1600));
  an(res.o.Author, E('fade', 1900));
  const h = k.brand ?? k.handle;
  if (h) an(T(c, h, W / 2, H - M - 2.6 * u, W / 2 - M, 2.5 * u, on(pal.muted, pal.bg2), { name: 'Brand', role: 'label', lines: 1, align: 'right' }), E('fade', 2100));
  done(c, 8000);
}

/** Two review cards, slightly rotated and offset, under a headline; blob behind. */
export function b5RevDuo(c: Ctx, k: Copy) {
  const { W, H, u, pal, r } = c;
  const { M, w } = box(c, 7);
  const t = tall(c);
  c.bg(pal.accent);
  const oa = pal.onAccent;
  an(c.path(W * 0.1, H * 0.25, W * 0.9, H * 0.7, blob(W * 0.9, H * 0.7, r, 8, 0.18), alpha(oa, 0.1), 'Blob'), E('pop', 0, 800), LP('breathe', 5000));
  const head = col(c, M, w, M, M + (t ? 22 : 18) * u, [
    { s: k.kicker, size: 3 * u, color: oa, role: 'label', name: 'Kicker', lines: 1, align: 'center' },
    { s: k.head, size: (t ? 8 : 7) * u, color: oa, face: hface(c, k), name: 'Headline', lines: 2, align: 'center', gap: 1 },
  ], { anchor: 'top', align: 'center' });
  an(head.o.Kicker, E('fade', 100));
  an(head.o.Headline, E('rise', 250));
  const cw = w * 0.82;
  const reviews: [string | undefined, string | undefined][] = [[k.quote, k.author], [lab(k, 'q2') || undefined, lab(k, 'a2') || undefined]];
  const top0 = head.bottom + 5 * u, avail = H - M - top0 - 6 * u;
  const chh = avail / 2 - 2 * u;
  reviews.forEach(([q, a], i) => {
    if (!q) return;
    const x = i === 0 ? M : W - M - cw, y = top0 + i * (chh + 4 * u), rot = i === 0 ? -2 : 2;
    const card = c.rect(x, y, cw, chh, pal.surface, `Card ${i + 1}`, { radius: 2 * u, rot, shadow: { c: alpha('#000000', 0.2), x: 0, y: 1 * u, blur: 3 * u } });
    const ss = 3.6 * u, sg = 0.8 * u;
    const stars = c.path(x + 5 * u, y + 4 * u, 5 * ss + 4 * sg, ss, starRow(5, ss, sg), pal.accent, `Card ${i + 1} stars`, { rot });
    const ink = on(pal.ink, pal.surface), mut = on(pal.muted, pal.surface);
    const qt = T(c, q, x + 5 * u, 0, cw - 10 * u, (t ? 4.6 : 4) * u, ink, { name: `Quote ${i + 1}`, face: hface(c, k), lines: 4, maxH: chh - 15 * u, extra: { rot } });
    qt.y = y + 4 * u + ss + 2 * u;
    const at = a ? T(c, `— ${a}`, x + 5 * u, qt.y + qt.h + 1.4 * u, cw - 10 * u, 2.7 * u, mut, { name: `Author ${i + 1}`, role: 'label', lines: 1, extra: { rot } }) : null;
    an([card, stars, qt, at], E(i === 0 ? 'pan' : 'pan-right', 700 + i * 450, 700));
  });
  an(foot(c, k, H - M - 2.6 * u, M, W - M, 2.5 * u, oa, { center: true }), E('fade', 2000));
  done(c, 8000);
}

void rrect; void mix;
