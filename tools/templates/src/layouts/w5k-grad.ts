/**
 * W5-K graduation layouts (1:1 posts, 9:16 stories, 5×7 cards): big class year, hanging tassel, laurel medallion,
 * grad photo frame with sticker, varsity patch, book stack. Static by default; animated when labels.anim = '1'.
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  an, E, LP, T, F, SF, KF, on, mix, alpha, grad, radial, pp, ellPts, disc, rrect, hole, sparkles, laurel, seal, dk, lt, lc, lab,
  ak, bk, fin, hf, sf, tb, ft, st, under, tassel, bookSide, frame, rectP, rotAll, joinD, thick, type Pt,
} from './w5k-kit.ts';
import { mortarboard, diploma, confettiD } from './w4d-kit.ts';

const year = (k: Copy) => lab(k, 'year', '2027');

/** Oversized class year on a tilted colour band; "Class of" script above, name + details below. */
export function k5GradYear(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  const band = lc(k, 'band', pal.accent), bandInk = on(pal.onAccent, band, 4.6), acc = on(pal.accent, pal.bg, 3.2);
  an(c.path(0, 0, W, H * 0.22, confettiD(W, H * 0.22, c.r, bk(c, { tall: 26, sq: 18 }), 2.2 * u), alpha(pal.accent2, 0.9), 'Confetti top'), E('drop', 0, 900));
  an(c.path(0, H * 0.84, W, H * 0.16, confettiD(W, H * 0.16, c.r, bk(c, { tall: 22, sq: 14 }), 2 * u), alpha(pal.accent, 0.55), 'Confetti bottom'), E('rise', 200, 900));
  const res = st(c, 8 * u, W - 16 * u, bk(c, { tall: H * 0.14, sq: H * 0.13 }), bk(c, { tall: H * 0.86, sq: H * 0.9 }), [
    { s: k.kicker, size: 3.2 * u, color: pal.muted, role: 'label', name: 'Kicker', lines: 1, fx: 'fade' },
    { s: k.head ?? 'Class of', size: bk(c, { tall: 12, sq: 10 }) * u, color: acc, face: sf(k, SF.dancing), name: 'Class of', lines: 1, gap: 1 },
    { s: year(k), size: bk(c, { tall: 40, port: 34, sq: 30 }) * u, color: bandInk, face: hf(k, F.anton), name: 'Year', lines: 1, gap: 3, fx: 'stomp', fxMs: 600 },
    { s: k.head2, size: bk(c, { tall: 7.6, sq: 6.6 }) * u, color: pal.ink, face: KF.pop9(), name: 'Graduate name', lines: 2, gap: 4 },
    { s: k.sub, size: 3.3 * u, color: pal.muted, name: 'Message', lines: 3, gap: 1.6, fx: 'fade' },
    { s: joinD(k.date, k.time), size: 3.3 * u, color: pal.ink, role: 'label', name: 'Date and time', lines: 2, gap: 2.4 },
    { s: k.place, size: 3.1 * u, color: pal.ink, name: 'Venue', lines: 2, gap: 0.8 },
  ], { align: 'center', anchor: 'middle', t0: 300, step: 260 });
  const y = res.o['Year'];
  if (y) {
    const bh = y.h * 0.86, by = y.y + y.h * 0.08;
    const b = c.rect(-6 * u, by, W + 12 * u, bh, band, 'Year band', { rot: -3 });
    under(c, b, y);
    an(b, E('wipe', 500, 700));
    const sh = c.rect(-6 * u, by + 2.2 * u, W + 12 * u, bh, alpha(dk(band, 0.4), 0.35), 'Band shadow', { rot: -3 });
    under(c, sh, b);
    an(sh, E('wipe', 450, 700));
    c.overlapOk.add(y.id);
  }
  fin(c, k, 7000);
}

/** Gold tassel hanging from the top edge with a year charm; left-aligned congratulation copy. */
export function k5GradTassel(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const a = ak(c);
  c.bg(grad(165, pal.bg, pal.bg2));
  const gold = lc(k, 'gold', pal.accent);
  an(c.path(0, 0, W, H, sparkles(W, H, c.r, 14, 0.8 * u, 2.4 * u), alpha(gold, 0.4), 'Sparkles'), E('fade', 200), LP('neon', 3200));
  const tw = bk(c, { tall: 22, port: 20, sq: 20 }) * u, th = bk(c, { tall: H * 0.5, port: H * 0.5, sq: H * 0.62 });
  const tx = W - tw - bk(c, { tall: 8, sq: 9 }) * u;
  const ts = tassel(tw, th);
  const dark = dk(gold, 0.25);
  const cord = an(c.path(tx, 0, tw, th, ts.cord, gold, 'Tassel cord'), E('drop', 0, 900), LP('wobble', 3400));
  an(c.path(tx, 0, tw, th, ts.fringe, gold, 'Tassel fringe'), E('drop', 100, 900), LP('wobble', 3400));
  an(c.path(tx, 0, tw, th, ts.knot, dark, 'Tassel knot'), E('drop', 100, 900), LP('wobble', 3400));
  void cord;
  // year charm on the cord
  const cw = tw * 0.9, ch = cw * 0.5, cx = tx + (tw - cw) / 2, cy = th * 0.28;
  an(c.rect(cx, cy, cw, ch, gold, 'Year charm', { radius: ch * 0.2 }), E('pop', 900));
  const yt = T(c, year(k), cx, cy, cw, ch * 0.62, on('#1a1a1a', gold, 4.6), { name: 'Charm year', face: KF.cinzel9(), align: 'center', lines: 1 });
  yt.y = cy + (ch - yt.h) / 2;
  an(yt, E('pop', 1000));
  const x0 = 8 * u, w = a === 'sq' ? tx - x0 - 4 * u : W - 16 * u;
  const y0 = a === 'sq' ? 8 * u : th + 4 * u;
  tb(c, k, { x: x0, w, y0, y1: H - 10 * u, align: 'left', anchor: 'middle', ink: pal.ink, muted: pal.muted, acc: on(gold, [pal.bg, pal.bg2], 3.2), bg: [pal.bg, pal.bg2], head: hf(k, SF.play9), hs: bk(c, { tall: 13, port: 11, sq: 10 }), h2: sf(k, SF.allura), h2s: bk(c, { tall: 10, sq: 8.5 }), t0: 1100 });
  ft(c, k, x0, W - 16 * u, H - 7 * u, 2.6 * u, pal.muted, 'left');
  fin(c, k, 7500);
}

/** Laurel wreath medallion with a mortarboard; centred copy under it. */
export function k5GradLaurel(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const dark = pal.dark;
  c.bg(dark ? radial(lt(pal.bg, 0.08), pal.bg, 0.5, 0.3, 0.9) : grad(180, pal.bg, pal.bg2));
  const gold = lc(k, 'gold', pal.accent);
  const D = bk(c, { tall: 64, port: 52, sq: 42 }) * u;
  const cx = W / 2, cy = bk(c, { tall: H * 0.25, port: H * 0.26, sq: H * 0.28 });
  const lw = D * 0.5, lh = D;
  an(c.path(cx - D / 2 - lw * 0.05, cy - D / 2, lw, lh, laurel(lw, lh, false, 8), gold, 'Laurel left'), E('wipe', 0, 900));
  an(c.path(cx + D / 2 - lw * 0.95, cy - D / 2, lw, lh, laurel(lw, lh, true, 8), gold, 'Laurel right'), E('wipe', 150, 900));
  const md = D * 0.56;
  an(c.circle(cx, cy, md / 2, dark ? pal.surface : pal.surface, 'Medallion', { stroke: { c: gold, w: Math.max(2, 0.6 * u) } }), E('pop', 400));
  const mw = md * 0.72, mh = mw * 0.8, mb = mortarboard(mw, mh);
  const capInk = dark ? pal.ink : pal.ink;
  an(c.path(cx - mw / 2, cy - mh * 0.55, mw, mh, mb.cap, dk(capInk, 0.1), 'Cap'), E('drop', 600, 700));
  an(c.path(cx - mw / 2, cy - mh * 0.55, mw, mh, mb.board, capInk, 'Board'), E('drop', 600, 700));
  an(c.path(cx - mw / 2, cy - mh * 0.55, mw, mh, mb.tassel, gold, 'Tassel'), E('drop', 700, 700), LP('wobble', 3000));
  tb(c, k, { x: 9 * u, w: W - 18 * u, y0: cy + D / 2 + 4 * u, y1: H - 9 * u, anchor: 'middle', ink: pal.ink, muted: pal.muted, acc: on(gold, [pal.bg, pal.bg2], 3.2), head: hf(k, SF.cinzel), hs: bk(c, { tall: 9, port: 8, sq: 7 }), h2: sf(k, SF.pinyon), h2s: bk(c, { tall: 10, sq: 8 }), kf: SF.montL(), t0: 1000 });
  ft(c, k, 9 * u, W - 18 * u, H - 6 * u, 2.5 * u, pal.muted);
  fin(c, k, 7000);
}

/** Graduate photo frame (drop-in) with a round "Congrats" sticker; copy beside or under. */
export function k5GradPhoto(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const a = ak(c);
  c.bg(pal.bg);
  const acc = lc(k, 'sticker', pal.accent);
  const shape = lab(k, 'frame', 'arch');
  let fx: number, fy: number, fw: number, fh: number;
  if (a === 'sq') { fx = 7 * u; fy = 8 * u; fw = 44 * u; fh = H - 16 * u; }
  else { fw = W * 0.7; fh = fw * (a === 'tall' ? 1.12 : 0.92); fx = (W - fw) / 2; fy = a === 'tall' ? 12 * u : 8 * u; }
  an(c.rect(fx + 2.4 * u, fy + 2.4 * u, fw, fh, pal.accent2, 'Frame offset', { ...(shape === 'arch' ? { mask: { frame: 'arch' } } : { radius: 3 * u }) }), E('fade', 0));
  an(frame(c, fx, fy, fw, fh, shape, 'none', { name: 'Graduate photo', radius: 3 * u }), E('rise', 100, 800));
  const S = bk(c, { tall: 30, port: 26, sq: 22 }) * u, sx = fx + fw - S * 0.7, sy = fy + fh - S * 0.75;
  an(c.path(sx, sy, S, S, seal(S, 24, 0.9), acc, 'Sticker'), E('pop', 700), LP('hop', 2600));
  const st1 = T(c, lab(k, 'sticker1', 'Congrats'), sx + S * 0.12, sy + S * 0.26, S * 0.76, S * 0.2, on(pal.onAccent, acc, 4.6), { name: 'Sticker word', face: SF.pacifico(), align: 'center', lines: 1 });
  const st2 = T(c, lab(k, 'sticker2', 'Grad!'), sx + S * 0.12, sy + S * 0.5, S * 0.76, S * 0.18, on(pal.onAccent, acc, 4.6), { name: 'Sticker word 2', face: KF.pop9(), align: 'center', lines: 1, upper: true });
  an([st1, st2], E('pop', 800), LP('hop', 2600));
  const x0 = a === 'sq' ? fx + fw + 6 * u : 9 * u, w = a === 'sq' ? W - x0 - 6 * u : W - 18 * u;
  const y0 = a === 'sq' ? 8 * u : sy + S + 2 * u;
  tb(c, k, { x: x0, w, y0, y1: H - 8 * u, align: a === 'sq' ? 'left' : 'center', anchor: a === 'sq' ? 'middle' : 'top', ink: pal.ink, muted: pal.muted, acc: on(pal.accent, pal.bg, 3.2), head: hf(k, KF.pop9), hs: bk(c, { tall: 9.5, port: 8, sq: 7.4 }), h2: sf(k, SF.dancing), h2s: bk(c, { tall: 8, sq: 6.4 }), t0: 1100 });
  fin(c, k, 7000);
}

/** Varsity stripes + chenille patch letter with stitched border; collegiate copy. */
export function k5GradVarsity(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const a = ak(c);
  c.bg(pal.bg);
  const s1 = lc(k, 'stripe', pal.accent), s2 = lc(k, 'stripe2', pal.accent2);
  const sh = bk(c, { tall: 2.4, sq: 2.2 }) * u;
  const stripes = (y: number, i0: number) => [s1, s2, s1].forEach((col, i) => an(c.rect(0, y + i * sh * 1.6, W, sh, col, `Stripe ${i0 + i + 1}`), E('wipe', (i0 + i) * 120, 600)));
  stripes(5 * u, 0);
  stripes(H - 5 * u - sh * 4.2, 3);
  const P = bk(c, { tall: 52, port: 44, sq: 36 }) * u;
  const px = a === 'sq' ? 8 * u : (W - P) / 2, py = a === 'sq' ? (H - P * 1.1) / 2 : bk(c, { tall: H * 0.13, sq: H * 0.12 });
  const felt = lc(k, 'felt', pal.accent);
  const patch = pp(rrect(0, 0, P, P * 1.1, P * 0.16));
  an(c.path(px + 1.4 * u, py + 1.8 * u, P, P * 1.1, patch, alpha('#000000', 0.18), 'Patch shadow'), E('stomp', 500));
  an(c.path(px, py, P, P * 1.1, patch, felt, 'Patch'), E('stomp', 500));
  const inset = P * 0.06;
  let stitch = '';
  const per = 2 * (P - 2 * inset) + 2 * (P * 1.1 - 2 * inset), n = 46;
  for (let i = 0; i < n; i++) {
    let d = (i / n) * per;
    const pw = P - 2 * inset, ph = P * 1.1 - 2 * inset;
    let x = 0, y = 0, hz = true;
    if (d < pw) { x = d; y = 0; } else if ((d -= pw) < ph) { x = pw; y = d; hz = false; } else if ((d -= ph) < pw) { x = pw - d; y = ph; } else { d -= pw; x = 0; y = ph - d; hz = false; }
    const L = per / n * 0.5, t = Math.max(1.5, P * 0.012);
    stitch += pp(hz ? rectP(inset + x, inset + y - t / 2, L, t) : rectP(inset + x - t / 2, inset + y, t, L));
  }
  const thread = on(lt(felt, 0.7), felt, 2);
  an(c.path(px, py, P, P * 1.1, stitch, thread, 'Stitching'), E('fade', 800));
  const letter = lab(k, 'letter', (k.head2 ?? 'G').trim()[0]!.toUpperCase());
  const lt1 = T(c, letter, px, py + P * 0.08, P, P * 0.78, on(pal.surface === felt ? pal.ink : lt(felt, 0.9), felt, 3), { name: 'Patch letter', face: hf(k, KF.slab), align: 'center', lines: 1 });
  lt1.y = py + (P * 1.1 - lt1.h) / 2;
  an(lt1, E('pop', 900), LP('hop', 3000));
  const x0 = a === 'sq' ? px + P + 6 * u : 9 * u, w = a === 'sq' ? W - x0 - 7 * u : W - 18 * u;
  tb(c, k, { x: x0, w, y0: a === 'sq' ? 16 * u : py + P * 1.1 + 4 * u, y1: H - 16 * u, align: a === 'sq' ? 'left' : 'center', anchor: 'middle', ink: pal.ink, muted: pal.muted, acc: on(pal.accent, pal.bg, 3.2), head: hf(k, KF.slab), hs: bk(c, { tall: 10.5, port: 9, sq: 7.6 }), h2: KF.lato9(), h2s: bk(c, { tall: 5, sq: 4.2 }), upper: true, t0: 1200 });
  fin(c, k, 7000);
}

/** Stack of books topped with a cap, rolled diploma, confetti; copy above (tall) or beside (square). */
export function k5GradBooks(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const a = ak(c);
  c.bg(pal.bg);
  if (!pal.dark) an(c.rect(0, H * 0.72, W, H * 0.28, pal.bg2, 'Floor'), E('fade', 0));
  const bw = bk(c, { tall: 66, port: 54, sq: 40 }) * u, bh = bw * 0.2;
  const bx = a === 'sq' ? W - bw - 8 * u : (W - bw) / 2;
  const baseY = a === 'sq' ? H * 0.86 : H * 0.86;
  const cols = [pal.accent, pal.accent2, lc(k, 'book3', mix(pal.accent, pal.ink, 0.45))];
  const books: { x: number; y: number; w: number }[] = [];
  for (let i = 0; i < 3; i++) {
    const w = bw * (1 - i * 0.09), x = bx + (bw - w) / 2 + (i === 1 ? bw * 0.04 : i === 2 ? -bw * 0.03 : 0), y = baseY - (i + 1) * bh;
    const b = bookSide(w, bh * 0.94);
    an(c.path(x, y, w, bh * 0.94, b.body, cols[i]!, `Book ${i + 1}`), E('drop', 300 + i * 250, 600));
    an(c.path(x, y, w, bh * 0.94, b.pages, '#fffaf0', `Book ${i + 1} pages`), E('drop', 300 + i * 250, 600));
    an(c.path(x, y, w, bh * 0.94, b.band, alpha('#ffffff', 0.35), `Book ${i + 1} band`), E('drop', 300 + i * 250, 600));
    books.push({ x, y, w });
  }
  const top = books[2]!;
  const mw = top.w * 0.8, mh = mw * 0.75, mb = mortarboard(mw, mh), mx = top.x + (top.w - mw) / 2, my = top.y - mh * 0.66;
  const capC = pal.dark ? '#111827' : pal.ink;
  an(c.path(mx, my, mw, mh, mb.cap, dk(capC, 0.1), 'Cap'), E('drop', 1100, 700));
  an(c.path(mx, my, mw, mh, mb.board, capC, 'Board'), E('drop', 1100, 700), LP('hop', 3200));
  an(c.path(mx, my, mw, mh, mb.tassel, lc(k, 'gold', '#e2b33c'), 'Tassel'), E('drop', 1200, 700), LP('hop', 3200));
  const dw = bw * 0.5, dh = dw * 0.4, dp = diploma(dw, dh);
  const dx = a === 'sq' ? bx - dw * 0.55 : bx + bw - dw * 0.4, dy = baseY - dh * 0.95;
  an(c.path(dx, dy, dw, dh, dp.paper, '#fff8e7', 'Diploma'), E('rise', 900, 600));
  an(c.path(dx, dy, dw, dh, dp.ends, '#efe2c2', 'Diploma ends'), E('rise', 900, 600));
  an(c.path(dx, dy, dw, dh, dp.ribbon, pal.accent, 'Diploma ribbon'), E('rise', 950, 600));
  an(c.path(0, 0, W, my, confettiD(W, my, c.r, 22, 2.2 * u, a === 'sq' ? { x: 0, y: 0, w: W * 0.55, h: H } : { x: 0, y: 0, w: W, h: my * 0.85 }), alpha(pal.accent2, 0.85), 'Confetti'), E('drop', 1300, 900));
  const x0 = 8 * u, w = a === 'sq' ? W * 0.5 - 4 * u : W - 16 * u;
  tb(c, k, { x: x0, w, y0: 8 * u, y1: a === 'sq' ? H - 8 * u : my - 4 * u, align: a === 'sq' ? 'left' : 'center', anchor: 'middle', ink: pal.ink, muted: pal.muted, acc: on(pal.accent, pal.bg, 3.2), head: hf(k, KF.merri), hs: bk(c, { tall: 12, port: 10, sq: 7.6 }), h2: sf(k, SF.kaushan), h2s: bk(c, { tall: 9, port: 8, sq: 6.4 }), t0: 200, ctaBg: pal.accent, ctaFg: pal.onAccent });
  fin(c, k, 7500);
}
