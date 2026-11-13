/**
 * W5-S certificates (A4 landscape 297 × 210 mm). Copy: kicker (issuer line), head (certificate title), labels.pre
 * ("is proudly presented to"), name (recipient), sub (reason), date, brand (organisation), labels: sig1/sig2
 * ("Name|Role"), no (certificate number), seal (seal text), word (big background word), nf (name font), hf, df.
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  th, T, vs, box, outline, hr, vr, lab, on, mix, vmid, r2, withAlpha, pp, rrect, ellPts, hole, disc, thick, starPts,
  scallopDisc, rosetteSeal, confettiD, qr, fz, L, F, lf, rd, dark, sig, guillocheD, wavesD, decoFanD, stepCornerD,
  scrollD, ribbonV, waveTop, blobD, raysD, bannerD, star, sfc, type Th, type Face,
} from './w5s-kit.ts';

/** Two signature blocks (sig1 left, sig2 right) + optional centre item; y = top of the block. */
function sigs(c: Ctx, k: Copy, t: Th, y: number, x0: number, x1: number, ink: string, mut: string, size: number, rule = ink) {
  const w = (x1 - x0) * 0.3;
  const s1 = L(lab(k, 'sig1', 'Dana Whitfield|Program Director'));
  const s2 = L(lab(k, 'sig2', k.date ? `${k.date}|Date` : 'Leo Marsh|Chair'));
  const nf = lf(k, 'gf', F('homemade-apple'), 400);
  sig(c, x0 + w / 2, y, w, s1[0] ?? '', s1[1] ?? '', ink, mut, nf, t.lf, size, rule);
  sig(c, x1 - w / 2, y, w, s2[0] ?? '', s2[1] ?? '', ink, mut, s2[1] === 'Date' ? t.bf : nf, t.lf, size, rule);
}
/** Name face: labels.nf else script. */
const nameFace = (c: Ctx, k: Copy, t: Th): Face => (k.labels?.nf ? F(k.labels.nf, Number(k.labels.nfw ?? 400)) : lab(k, 'plain') ? t.hf : sfc(c, k));

/** 1. Art deco: stepped corners, fans, centred serif title, deco seal. */
export function s5CertDeco(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H;
  const gold = lab(k, 'gold') ? k.labels!.gold! : mix(c.pal.accent, '#e9cf8a', 0.35);
  const g = rd(gold, t.bg, 3);
  outline(c, 3.5 * u, 3.5 * u, W - 7 * u, H - 7 * u, g, Math.max(3, 0.35 * u), 'Frame');
  outline(c, 5 * u, 5 * u, W - 10 * u, H - 10 * u, g, Math.max(2, 0.15 * u), 'Frame inner');
  const cs = 13 * u, sw = Math.max(3, 0.3 * u);
  const sc = stepCornerD(cs, sw, 3);
  c.path(6.5 * u, 6.5 * u, cs + 6 * u, cs + 6 * u, sc, g, 'Deco corner TL');
  c.path(W - 6.5 * u - cs - 6 * u, 6.5 * u, cs + 6 * u, cs + 6 * u, sc, g, 'Deco corner TR', { flipX: true } as never);
  c.path(6.5 * u, H - 6.5 * u - cs - 6 * u, cs + 6 * u, cs + 6 * u, sc, g, 'Deco corner BL', { flipY: true } as never);
  c.path(W - 6.5 * u - cs - 6 * u, H - 6.5 * u - cs - 6 * u, cs + 6 * u, cs + 6 * u, sc, g, 'Deco corner BR', { flipX: true, flipY: true } as never);
  // top fan pair meeting at centre
  const R = 11 * u;
  c.path(W / 2, 5 * u, R, R, decoFanD(R, Math.max(2, 0.14 * u), 8, 3), g, 'Deco fan right');
  c.path(W / 2 - R, 5 * u, R, R, decoFanD(R, Math.max(2, 0.14 * u), 8, 3), g, 'Deco fan left', { flipX: true } as never);
  const hf = lf(k, 'hf', F('cinzel', 700), 700);
  vs(c, W * 0.17, W * 0.66, 19 * u, H * 0.74, [
    { s: k.kicker, size: fz(c, 1.9 * u), color: t.mut, face: t.lf, name: 'Issuer', lines: 1 },
    { s: k.head, size: 7 * u, color: g, face: hf, name: 'Title', lines: 2, gap: 1.6 },
    { s: lab(k, 'pre', 'This certificate is proudly presented to'), size: fz(c, 2 * u), color: t.mut, face: t.bf, name: 'Presented to', lines: 1, gap: 2.2, italic: true },
    { s: k.name, size: 9 * u, color: t.ink, face: nameFace(c, k, t), name: 'Recipient', lines: 1, gap: 1.2 },
    (kk: number) => { const w = 34 * u * kk; return [c.rect(W / 2 - w / 2, 0, w, Math.max(3, 0.25 * u), g, 'Name rule'), c.path(W / 2 - 1.2 * u, 0, 2.4 * u, 2.4 * u, pp([[1.2 * u, 0], [2.4 * u, 1.2 * u], [1.2 * u, 2.4 * u], [0, 1.2 * u]]), g, 'Rule diamond')].map((o, i) => { if (i === 1) o.y = r2(-1.2 * u + Math.max(3, 0.25 * u) / 2); return o; }); },
    { s: k.sub, size: fz(c, 2.1 * u), color: t.mut, face: t.bf, name: 'Reason', lines: 3, gap: 2 },
  ], { align: 'center', anchor: 'middle' });
  // seal: sunburst fan disc
  const sR = 9 * u, scx = W / 2, scy = H - 16 * u;
  c.path(scx - sR, scy - sR, 2 * sR, 2 * sR, raysD(sR, sR, sR, 36), g, 'Seal rays');
  c.circle(scx, scy, sR * 0.68, c.pal.accent, 'Seal disc', { stroke: { c: g, w: Math.max(3, 0.3 * u) } });
  T(c, lab(k, 'seal', 'Award'), scx - sR * 0.66, scy - 1.4 * u, sR * 1.32, fz(c, 1.6 * u), on(c, c.pal.accent), { face: t.lf, name: 'Seal text', align: 'center', lines: 1 });
  sigs(c, k, t, H - 21 * u, 14 * u, W - 14 * u, t.ink, t.mut, fz(c, 1.6 * u), g);
}

/** 2. Guilloche security: wave bands top/bottom, rosette watermark, left-aligned record with number. */
export function s5CertGuilloche(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H;
  const band = 9 * u, lc = mix(c.pal.accent, t.bg, 0.45);
  c.rect(0, 0, W, band, mix(c.pal.accent, t.bg, 0.86), 'Top band');
  c.path(0, 0, W, band, wavesD(W, band, 5, Math.max(2, 0.12 * u), 0.5, 9), lc, 'Top guilloche lines');
  c.rect(0, H - band, W, band, mix(c.pal.accent, t.bg, 0.86), 'Bottom band');
  c.path(0, H - band, W, band, wavesD(W, band, 5, Math.max(2, 0.12 * u), 0.5, 9, 1.4), lc, 'Bottom guilloche lines');
  hr(c, 0, band, W, c.pal.accent, Math.max(3, 0.35 * u), 'Top rule');
  hr(c, 0, H - band, W, c.pal.accent, Math.max(3, 0.35 * u), 'Bottom rule');
  // watermark rosette at right
  const R = 34 * u;
  c.path(W - R * 1.25, H / 2 - R, 2 * R, 2 * R, guillocheD(R, Math.max(2, 0.12 * u), { n: 3, loops: 22 }), withAlpha(c.pal.accent, 0.16), 'Guilloche watermark');
  // seal
  const sR = 9 * u, sx = W - 26 * u, sy = H - band - 18 * u;
  c.path(sx - sR, sy - sR, 2 * sR, 2 * sR, scallopDisc(sR, sR, sR, 24, 0.06), c.pal.accent, 'Seal');
  c.path(sx - sR * 0.82, sy - sR * 0.82, sR * 1.64, sR * 1.64, guillocheD(sR * 0.82, Math.max(2, 0.1 * u), { n: 2, loops: 14 }), withAlpha(on(c, c.pal.accent), 0.55), 'Seal guilloche');
  T(c, lab(k, 'seal', 'Verified'), sx - sR * 0.7, sy - 1.2 * u, sR * 1.4, fz(c, 1.7 * u), on(c, c.pal.accent), { face: t.lf, name: 'Seal text', align: 'center', lines: 1, bgBox: { c: c.pal.accent, pad: 6, radius: 4 } });
  const x = 14 * u, w = W * 0.6;
  T(c, lab(k, 'no', 'No. 2027-0418'), W - 14 * u - 40 * u, band + 4 * u, 40 * u, fz(c, 1.6 * u), t.mut, { face: F('ibm-plex-mono', 500), name: 'Certificate number', align: 'right', lines: 1 });
  vs(c, x, w, band + 9 * u, H - band - 30 * u, [
    { s: k.kicker, size: fz(c, 1.9 * u), color: t.acc, face: t.lf, name: 'Issuer', lines: 1 },
    { s: k.head, size: 6.6 * u, color: t.ink, face: t.hf, name: 'Title', lines: 2, gap: 1.2 },
    { s: lab(k, 'pre', 'This is to certify that'), size: fz(c, 2.1 * u), color: t.mut, face: t.bf, name: 'Presented to', lines: 1, gap: 3 },
    { s: k.name, size: 7.6 * u, color: t.ink, face: nameFace(c, k, t), name: 'Recipient', lines: 1, gap: 1 },
    { s: k.sub, size: fz(c, 2.1 * u), color: t.mut, face: t.bf, name: 'Reason', lines: 3, gap: 1.6 },
  ], { anchor: 'middle' });
  sigs(c, k, t, H - band - 22 * u, x - 2 * u, x + w + 4 * u, t.ink, t.mut, fz(c, 1.6 * u), c.pal.accent);
}

/** 3. Parchment scroll with rolled ends, wax seal and ribbon tails. */
export function s5CertScroll(c: Ctx, k: Copy) {
  const t0 = th(c, k), u = c.u, W = c.W, H = c.H;
  c.bg({ t: 'radial', cx: 0.5, cy: 0.45, r: 0.8, stops: [{ o: 0, c: mix(c.pal.bg2, c.pal.bg, 0.3) }, { o: 1, c: c.pal.bg }] });
  const paper = lab(k, 'paper', '#f6ecd4');
  const sx = 9 * u, sy = 8 * u, sw = W - 18 * u, sh = H - 16 * u, roll = 7 * u;
  const [body, rolls, shades] = scrollD(sw, sh, roll);
  c.path(sx, sy, sw, sh, body, paper, 'Scroll paper', { shadow: { c: withAlpha('#000000', 0.22), x: 0, y: 0.8 * u, blur: 2.4 * u } });
  c.path(sx, sy, sw, sh, rolls, mix(paper, '#8a6a3a', 0.25), 'Scroll rolls');
  c.path(sx, sy, sw, sh, shades, mix(paper, '#8a6a3a', 0.42), 'Scroll roll shade');
  const t = th(c, k, paper);
  const ink = rd(mix('#3b2a17', c.pal.accent, 0.25), paper), mut = rd('#6b5537', paper);
  outline(c, sx + roll + 4 * u, sy + sh * 0.1, sw - 2 * roll - 8 * u, sh * 0.8, mix(ink, paper, 0.6), Math.max(2, 0.14 * u), 'Inner rule');
  const hf = lf(k, 'hf', F('cinzel', 700), 700);
  vs(c, sx + roll + 12 * u, sw - 2 * roll - 24 * u, sy + sh * 0.13, sy + sh * 0.7, [
    { s: k.kicker, size: fz(c, 1.9 * u), color: mut, face: t.lf, name: 'Issuer', lines: 1 },
    { s: k.head, size: 6.4 * u, color: ink, face: hf, name: 'Title', lines: 2, gap: 1.2 },
    { s: lab(k, 'pre', 'awarded to'), size: fz(c, 2.1 * u), color: mut, face: t.bf, name: 'Presented to', lines: 1, gap: 2, italic: true },
    { s: k.name, size: 8.6 * u, color: ink, face: nameFace(c, k, t), name: 'Recipient', lines: 1, gap: 0.8 },
    { s: k.sub, size: fz(c, 2.1 * u), color: mut, face: t.bf, name: 'Reason', lines: 3, gap: 1.6 },
  ], { align: 'center', anchor: 'middle' });
  // wax seal + ribbons
  const R = 7 * u, cx = W / 2, cy = sy + sh * 0.83;
  const rc = c.pal.accent;
  c.path(cx - R * 1.2, cy, R * 2.4, R * 2.2, pp([[R * 0.5, 0], [R * 1.05, 0], [R * 0.75, R * 2.2], [R * 0.45, R * 1.8], [R * 0.15, R * 2.1]]) + pp([[R * 1.9, 0], [R * 1.35, 0], [R * 1.65, R * 2.2], [R * 1.95, R * 1.8], [R * 2.25, R * 2.1]]), mix(rc, '#000000', 0.15), 'Seal ribbons');
  c.path(cx - R, cy - R, 2 * R, 2 * R, scallopDisc(R, R, R, 11, 0.12), rc, 'Wax seal');
  c.circle(cx, cy, R * 0.66, mix(rc, '#000000', 0.18), 'Wax seal inner');
  c.path(cx - R * 0.35, cy - R * 0.37, R * 0.7, R * 0.7, star(R * 0.7), mix(rc, '#ffffff', 0.35), 'Seal star');
  sigs(c, k, t, sy + sh * 0.72, sx + roll + 12 * u, sx + sw - roll - 12 * u, ink, mut, fz(c, 1.6 * u), mix(ink, paper, 0.3));
}

/** 4. Hanging medal: V ribbon from the top edge to a rosette medal, centred text below. */
export function s5CertMedal(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H;
  c.rect(0, 0, 3 * u, H, c.pal.accent, 'Side bar left');
  c.rect(W - 3 * u, 0, 3 * u, H, c.pal.accent, 'Side bar right');
  c.rect(3 * u, 0, 1 * u, H, c.pal.accent2, 'Side stripe left');
  c.rect(W - 4 * u, 0, 1 * u, H, c.pal.accent2, 'Side stripe right');
  const rw = 22 * u, rh = 24 * u, rx = W / 2 - rw / 2;
  const [l, r] = ribbonV(rw, rh);
  c.path(rx, 0, rw, rh, l, c.pal.accent, 'Ribbon left');
  c.path(rx, 0, rw, rh, r, mix(c.pal.accent, '#000000', 0.2), 'Ribbon right');
  c.path(rx, 0, rw, rh, pp([[rw * 0.18, 0], [rw * 0.26, 0], [rw * 0.42, rh * 0.8], [rw * 0.36, rh * 0.8]]) + pp([[rw * 0.82, 0], [rw * 0.74, 0], [rw * 0.58, rh * 0.8], [rw * 0.64, rh * 0.8]]), c.pal.accent2, 'Ribbon stripes');
  const R = 9 * u, cy = rh + R * 0.55;
  const gold = mix(c.pal.accent2, '#d8b45a', 0.55);
  c.path(W / 2 - R, cy - R, 2 * R, 2 * R, pp(Array.from({ length: 64 }, (_, i) => { const a = (i / 64) * Math.PI * 2, kk = i % 2 ? 0.9 : 1; return [R + Math.cos(a) * R * kk, R + Math.sin(a) * R * kk] as [number, number]; })), gold, 'Medal rim', { shadow: { c: withAlpha('#000000', 0.18), x: 0, y: 0.4 * u, blur: 1.2 * u } });
  c.circle(W / 2, cy, R * 0.74, mix(gold, '#ffffff', 0.25), 'Medal face', { stroke: { c: mix(gold, '#000000', 0.2), w: Math.max(2, 0.2 * u) } });
  T(c, lab(k, 'medal', '1st'), W / 2 - R * 0.6, cy - 2.5 * u, R * 1.2, 4.2 * u, rd(mix(gold, '#3a2a00', 0.7), mix(gold, '#ffffff', 0.25)), { face: lf(k, 'mf', F('abril-fatface'), 400), name: 'Medal text', align: 'center', lines: 1 });
  const y0 = cy + R + 4 * u;
  vs(c, W * 0.15, W * 0.7, y0, H - 24 * u, [
    { s: k.head, size: 5.6 * u, color: t.ink, face: t.hf, name: 'Title', lines: 2 },
    { s: k.kicker, size: fz(c, 1.9 * u), color: t.acc, face: t.lf, name: 'Issuer', lines: 1, gap: 1.2 },
    { s: k.name, size: 7.4 * u, color: t.ink, face: nameFace(c, k, t), name: 'Recipient', lines: 1, gap: 2.2 },
    { s: k.sub, size: fz(c, 2.1 * u), color: t.mut, face: t.bf, name: 'Reason', lines: 3, gap: 1.4 },
  ], { align: 'center', anchor: 'middle' });
  sigs(c, k, t, H - 19 * u, 12 * u, W - 12 * u, t.ink, t.mut, fz(c, 1.6 * u), mix(t.ink, t.bg, 0.4));
}

/** 5. Corporate waves: layered flowing bands in two corners, left-aligned copy, QR verification. */
export function s5CertWave(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H;
  const a = c.pal.accent, b = c.pal.accent2, d = c.pal.deco;
  const wv = (y: number, amp: number, ph: number, col: string, nm: string, flip = false) => c.path(0, y, W, H - y, waveTop(W, H - y, amp, 1.2, ph), col, nm, flip ? ({ flipX: true, flipY: true } as never) : {});
  wv(H * 0.8, 4 * u, 0.2, d, 'Wave 1');
  wv(H * 0.86, 3.4 * u, 1.4, b, 'Wave 2');
  wv(H * 0.91, 3 * u, 2.6, a, 'Wave 3');
  c.path(W * 0.55, 0, W * 0.45, H * 0.18, waveTop(W * 0.45, H * 0.18, 2.4 * u, 0.9, 0.8), mix(d, t.bg, 0.3), 'Top wave', { flipX: true, flipY: true } as never);
  c.path(W * 0.68, 0, W * 0.32, H * 0.11, waveTop(W * 0.32, H * 0.11, 1.8 * u, 0.8, 2), a, 'Top wave accent', { flipX: true, flipY: true } as never);
  const x = 12 * u, w = W * 0.62;
  T(c, k.brand, x, 9 * u, W * 0.45, fz(c, 2.4 * u), t.ink, { face: t.hf, name: 'Organisation', lines: 1 });
  vs(c, x, w, 18 * u, H * 0.66, [
    { s: k.head, size: 6.8 * u, color: t.ink, face: t.hf, name: 'Title', lines: 2 },
    { s: k.kicker, size: fz(c, 2 * u), color: t.acc, face: t.lf, name: 'Issuer', lines: 1, gap: 1.2 },
    (kk: number) => c.rect(x, 0, 12 * u * kk, Math.max(4, 0.5 * u), a, 'Accent bar'),
    { s: lab(k, 'pre', 'Awarded to'), size: fz(c, 2 * u), color: t.mut, face: t.bf, name: 'Presented to', lines: 1, gap: 2.4 },
    { s: k.name, size: 7.2 * u, color: t.ink, face: nameFace(c, k, t), name: 'Recipient', lines: 1, gap: 0.8 },
    { s: k.sub, size: fz(c, 2.1 * u), color: t.mut, face: t.bf, name: 'Reason', lines: 3, gap: 1.4 },
  ], { anchor: 'middle' });
  sigs(c, k, t, H * 0.67, x - 3 * u, x + w, t.ink, t.mut, fz(c, 1.6 * u), mix(t.ink, t.bg, 0.4));
  const qs = 12 * u, qx = W - 14 * u - qs, qy = H * 0.42;
  qr(c, qx, qy, qs);
  T(c, lab(k, 'verify', 'Scan to verify'), qx - 6 * u, qy + qs + 1.2 * u, qs + 12 * u, fz(c, 1.4 * u), t.mut, { face: t.lf, name: 'Verify note', align: 'center', lines: 1 });
  T(c, lab(k, 'no', 'ID 2027-0418'), qx - 8 * u, qy - 4 * u, qs + 16 * u, fz(c, 1.4 * u), t.mut, { face: F('ibm-plex-mono', 500), name: 'Certificate number', align: 'center', lines: 1 });
}

/** 6. Giant hollow word behind the name, rotated edge label, minimal rules. */
export function s5CertBigWord(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H;
  const word = lab(k, 'word', 'AWARD');
  const df = lf(k, 'df', F('archivo-black'), 400);
  const bw = c.text(word, { x: 12 * u, y: H * 0.2, w: W - 16 * u, size: 46 * u, face: df, color: dark(t.bg) ? '#ffffff' : c.pal.accent, name: 'Background word', align: 'center', maxLines: 1, maxH: H * 0.62, lineH: 1, extra: { opacity: 0.1 } });
  vmid(bw, H * 0.46);
  c.overlapOk.add(bw.id);
  // edge label
  c.rect(0, 0, 9 * u, H, c.pal.accent, 'Edge band');
  const el = T(c, lab(k, 'edge', k.head ?? ''), 0, 0, H * 0.8, fz(c, 2.2 * u), on(c, c.pal.accent), { face: t.lf, name: 'Edge label', align: 'center', lines: 1 });
  el.rot = -90; el.x = r2(4.5 * u - el.w / 2); el.y = r2(H / 2 - el.h / 2);
  c.overlapOk.add(el.id);
  const x = 18 * u, w = W - 30 * u;
  T(c, k.kicker, x, 9 * u, w * 0.6, fz(c, 1.9 * u), t.acc, { face: t.lf, name: 'Issuer', lines: 1 });
  T(c, lab(k, 'no', '2027'), W - 12 * u - 30 * u, 9 * u, 30 * u, fz(c, 1.9 * u), t.mut, { face: t.lf, name: 'Year', align: 'right', lines: 1 });
  vs(c, x, w, H * 0.22, H * 0.7, [
    { s: k.head, size: 4.4 * u, color: t.ink, face: t.hf, name: 'Title', lines: 2 },
    { s: k.name, size: 10 * u, color: t.ink, face: lf(k, 'nf', t.hf, 700), name: 'Recipient', lines: 1, gap: 1.6 },
    { s: k.sub, size: fz(c, 2.2 * u), color: t.mut, face: t.bf, name: 'Reason', lines: 3, gap: 1.8 },
  ], { align: 'center', anchor: 'middle' });
  hr(c, x, H * 0.76, w, mix(t.ink, t.bg, 0.75), Math.max(2, 0.15 * u), 'Footer rule');
  sigs(c, k, t, H * 0.79, x, x + w, t.ink, t.mut, fz(c, 1.6 * u), mix(t.ink, t.bg, 0.5));
}

/** 7. Bauhaus column: grid of geometric shapes on the left, copy on the right. */
export function s5CertBauhaus(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H;
  const cw = W * 0.3, n = 3, rows = 4, s = cw / n, gh = H / rows;
  const cols = [c.pal.accent, c.pal.accent2, c.pal.deco, t.ink];
  const r = c.r;
  for (let i = 0; i < n; i++) for (let j = 0; j < rows; j++) {
    const x = i * s, y = j * gh, bg = cols[(i + j * 2) % 4]!, fg = cols[(i + j * 2 + 1 + Math.floor(r() * 2)) % 4]!;
    c.rect(x, y, s, gh, bg, `Tile ${i + 1}-${j + 1}`);
    const kind = Math.floor(r() * 5), m = Math.min(s, gh);
    const cx = x + s / 2, cy = y + gh / 2;
    if (kind === 0) c.circle(cx, cy, m * 0.36, fg, `Tile ${i + 1}-${j + 1} circle`);
    else if (kind === 1) c.path(x, y, s, gh, pp(ellPts(0, gh, m * 0.9, m * 0.9, 0, 24, -Math.PI / 2, 0).concat([[0, gh]])), fg, `Tile ${i + 1}-${j + 1} quarter`);
    else if (kind === 2) c.path(x, y, s, gh, pp([[0, gh], [s, gh], [s / 2, gh - m * 0.85]]), fg, `Tile ${i + 1}-${j + 1} triangle`);
    else if (kind === 3) c.path(x, y, s, gh, pp(ellPts(s / 2, gh / 2, m * 0.38, m * 0.38, 0, 32, 0, Math.PI).concat([[s / 2 - m * 0.38, gh / 2]])), fg, `Tile ${i + 1}-${j + 1} half`);
    else c.path(x, y, s, gh, pp(ellPts(s / 2, gh / 2, m * 0.38, m * 0.38, 0, 40)) + hole(ellPts(s / 2, gh / 2, m * 0.2, m * 0.2, 0, 32)), fg, `Tile ${i + 1}-${j + 1} ring`);
  }
  const x = cw + 12 * u, w = W - x - 12 * u;
  T(c, k.brand, x, 10 * u, w, fz(c, 2.2 * u), t.ink, { face: t.hf, name: 'Organisation', lines: 1 });
  vs(c, x, w, 18 * u, H * 0.7, [
    { s: k.kicker, size: fz(c, 1.9 * u), color: t.acc, face: t.lf, name: 'Issuer', lines: 1 },
    { s: k.head, size: 9 * u, color: t.ink, face: t.hf, name: 'Title', lines: 3, gap: 1 },
    (kk: number) => c.rect(x, 0, 16 * u * kk, Math.max(5, 0.6 * u), c.pal.accent, 'Accent bar'),
    { s: lab(k, 'pre', 'Presented to'), size: fz(c, 2.3 * u), color: t.mut, face: t.bf, name: 'Presented to', lines: 1, gap: 3 },
    { s: k.name, size: 7.6 * u, color: t.ink, face: lf(k, 'nf', t.hf, 700), name: 'Recipient', lines: 1, gap: 0.6 },
    { s: k.sub, size: fz(c, 2.5 * u), color: t.mut, face: t.bf, name: 'Reason', lines: 3, gap: 1.6 },
  ], { anchor: 'middle' });
  sigs(c, k, t, H * 0.75, x - 4 * u, x + w + 2 * u, t.ink, t.mut, fz(c, 1.6 * u), t.ink);
}

/** 8. Kids: dotted scallop border, big star badge, confetti, rounded type. */
export function s5CertKids(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, W = c.W, H = c.H;
  const cols = [c.pal.accent, c.pal.accent2, '#ffcc4d', '#58c4a8', '#ff8a8a'];
  // dotted border of circles
  const r0 = 1.6 * u, step = 4.6 * u;
  let ds: string[] = ['', '', '', '', ''], i = 0;
  for (let x = 5 * u; x <= W - 5 * u; x += step) { ds[i++ % 5] += pp(ellPts(x, 5 * u, r0, r0, 0, 16)) + pp(ellPts(x, H - 5 * u, r0, r0, 0, 16)); }
  for (let y = 5 * u + step; y <= H - 5 * u - step; y += step) { ds[i++ % 5] += pp(ellPts(5 * u, y, r0, r0, 0, 16)) + pp(ellPts(W - 5 * u, y, r0, r0, 0, 16)); }
  ds.forEach((d, j) => d && c.path(0, 0, W, H, d, cols[j]!, `Border dots ${j + 1}`));
  box(c, 10 * u, 10 * u, W - 20 * u, H - 20 * u, mix(t.bg, '#ffffff', 0.5), 'Card panel', 4 * u, { stroke: { c: mix(c.pal.accent, t.bg, 0.5), w: Math.max(3, 0.3 * u), dash: [2 * u, 1.2 * u] } });
  c.path(10 * u, 10 * u, W - 20 * u, H - 20 * u, confettiD(W - 20 * u, H - 20 * u, c.r, 26, 1.6 * u, { x: W * 0.22, y: H * 0.12, w: W * 0.56, h: H * 0.7 }), withAlpha(c.pal.accent2, 0.6), 'Confetti');
  // star badge
  const R = 11 * u, cx = 26 * u, cy = 27 * u;
  c.path(cx - R, cy - R, 2 * R, 2 * R, pp(starPts(R, R, R, 5, 0.52)), '#ffcc4d', 'Star badge', { shadow: { c: withAlpha('#000000', 0.15), x: 0, y: 0.5 * u, blur: 1 * u } });
  c.path(cx - R * 0.62, cy - R * 0.6, R * 1.24, R * 1.24, pp(starPts(R * 0.62, R * 0.62, R * 0.62, 5, 0.52)), mix('#ffcc4d', '#ffffff', 0.45), 'Star badge shine');
  const mf = lf(k, 'df', F('luckiest-guy'), 400);
  vs(c, W * 0.2, W * 0.6, 15 * u, H * 0.72, [
    { s: k.kicker, size: fz(c, 2 * u), color: t.acc, face: t.lf, name: 'Issuer', lines: 1 },
    { s: k.head, size: 7.4 * u, color: rd(c.pal.accent, mix(t.bg, '#ffffff', 0.5), 3), face: mf, name: 'Title', lines: 2, gap: 1 },
    { s: lab(k, 'pre', 'Hooray for'), size: fz(c, 2.2 * u), color: t.mut, face: t.bf, name: 'Presented to', lines: 1, gap: 2 },
    { s: k.name, size: 8 * u, color: t.ink, face: lf(k, 'nf', F('fredoka', 700), 700), name: 'Recipient', lines: 1, gap: 0.6 },
    { s: k.sub, size: fz(c, 2.2 * u), color: t.mut, face: t.bf, name: 'Reason', lines: 3, gap: 1.4 },
  ], { align: 'center', anchor: 'middle' });
  sigs(c, k, t, H * 0.73, 16 * u, W - 16 * u, t.ink, t.mut, fz(c, 1.7 * u), c.pal.accent);
}

/** 9. Official record: ruled form fields, typewriter values, rotated rubber stamp. */
export function s5CertStamp(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H;
  const paper = c.pal.dark ? mix(c.pal.accent, '#ffffff', 0.9) : mix(c.pal.bg, '#ffffff', 0.4);
  c.bg(paper);
  const t = th(c, k, paper);
  c.rect(0, 0, W, 2.2 * u, c.pal.accent, 'Top strip');
  outline(c, 6 * u, 7 * u, W - 12 * u, H - 13 * u, mix(t.ink, paper, 0.3), Math.max(3, 0.25 * u), 'Form frame');
  const x = 11 * u, w = W - 22 * u;
  const mono = lf(k, 'mf', F('courier-prime', 700), 700);
  T(c, k.brand, x, 11 * u, w * 0.6, 3 * u, t.ink, { face: t.hf, name: 'Organisation', lines: 1 });
  T(c, lab(k, 'no', 'Certificate No. 00418'), x + w * 0.55, 11.5 * u, w * 0.45, fz(c, 1.8 * u), t.mut, { face: mono, name: 'Certificate number', align: 'right', lines: 1 });
  hr(c, x, 17 * u, w, t.ink, Math.max(3, 0.3 * u), 'Head rule');
  const h1 = T(c, k.head, x, 20 * u, w, 6 * u, t.ink, { face: t.hf, name: 'Title', lines: 1 });
  const k1 = T(c, k.kicker, x, h1.y + h1.h + 1 * u, w, fz(c, 2 * u), t.mut, { face: t.bf, name: 'Issuer', lines: 2 });
  // fields
  const fl = L(lab(k, 'fields', `Name|${k.name ?? ''}`), ';');
  const items = fl.length > 1 ? fl : [`Name|${k.name ?? ''}`, `Details|${k.sub ?? ''}`, `Date issued|${k.date ?? ''}`];
  let y = k1.y + k1.h + 5 * u;
  const rowH = (H * 0.78 - y) / items.length;
  items.forEach((it, i) => {
    const [lb, v] = it.split('|');
    T(c, lb, x, y + i * rowH, w * 0.22, fz(c, 1.8 * u), t.mut, { face: t.lf, name: `Field ${i + 1} label`, lines: 1 });
    const vt = T(c, v, x + w * 0.24, y + i * rowH - 0.6 * u, w * 0.56, i === 0 ? 4.4 * u : fz(c, 2.4 * u), t.ink, { face: i === 0 ? lf(k, 'nf', mono, 700) : mono, name: `Field ${i + 1}`, lines: 2, maxH: rowH - 2.4 * u });
    hr(c, x + w * 0.24, Math.max(vt.y + vt.h, y + i * rowH + 3 * u) + 0.8 * u, w * 0.56, mix(t.ink, paper, 0.6), Math.max(2, 0.12 * u), `Field ${i + 1} line`);
  });
  // stamp
  const R = 13 * u, scx = W - 26 * u, scy = H * 0.52;
  const sc = rd(c.pal.accent, paper, 3);
  const g = c.path(scx - R, scy - R, 2 * R, 2 * R, pp(ellPts(R, R, R, R, 0, 64)) + hole(ellPts(R, R, R * 0.92, R * 0.92, 0, 64)) + pp(ellPts(R, R, R * 0.8, R * 0.8, 0, 64)) + hole(ellPts(R, R, R * 0.76, R * 0.76, 0, 64)), sc, 'Rubber stamp ring', { rot: -14, opacity: 0.85 });
  void g;
  const st = T(c, lab(k, 'stamp', 'Certified'), scx - R * 0.72, scy - 3 * u, R * 1.44, 4 * u, sc, { face: F('special-elite'), name: 'Stamp word', align: 'center', lines: 1, upper: true });
  st.rot = -14; vmid(st, scy); c.overlapOk.add(st.id);
  sigs(c, k, t, H * 0.8, x, x + w, t.ink, t.mut, fz(c, 1.6 * u), t.ink);
}

export type { Th };
void [box, bannerD, blobD, rrect, disc, thick, dark, rosetteSeal, hr];
