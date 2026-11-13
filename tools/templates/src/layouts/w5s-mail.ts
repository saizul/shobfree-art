/**
 * W5-S postcards (6 × 4 in, front + back) and DL envelopes. Postcard copy: kicker ("Greetings from"), head (place),
 * sub (caption), name, web; labels: greet / msg / from / to / stamp / back (back page), photo (themes), cap (polaroid
 * captions "a|b|c"), pins ("a|b|c"), plant / latin / found (herbarium label), nf/df. Envelope copy: brand / name,
 * labels: from (return address), to ("Name|Line|Line"), note, ini (monogram), mark (priority word).
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  th, T, vs, box, outline, hr, vr, lab, on, mix, frame, vmid, r2, withAlpha, pp, rrect, ellPts, hole, disc, thick,
  fz, L, F, lf, rd, dark, stampD, polaroid, tape, ridgeD, riverD, streetsD, pinD, plantD, sunRays, confettiD,
  waveTop, postBack, returnAddr, recipient, miniStamp, sfc, star, heartPts, scallopDisc, leafPts, hintAt, type Th,
} from './w5s-kit.ts';

const ARCH = 'M0 1V.5C0 .22 .22 0 .5 0C.78 0 1 .22 1 .5V1Z';

/* ============================== POSTCARDS ============================== */

/** 1. Big block letters with layered drop shadow over a sunset sky + sea scene. */
export function s5PcLetters(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H;
  const a = c.pal.accent, b = c.pal.accent2;
  const sky = mix(b, '#ffffff', 0.72);
  c.bg({ t: 'linear', angle: 180, stops: [{ o: 0, c: sky }, { o: 0.6, c: mix(a, '#ffffff', 0.6) }, { o: 1, c: mix(a, '#ffffff', 0.4) }] });
  c.circle(W * 0.5, H * 0.66, H * 0.26, mix('#ffc861', a, 0.25), 'Sun');
  c.path(0, H * 0.62, W, H * 0.38, waveTop(W, H * 0.38, 2 * u, 2.5, 0.4), mix(c.pal.deco, '#1b4b6b', 0.55), 'Sea');
  for (let i = 0; i < 4; i++) c.rect(W * (0.38 + i * 0.03), H * (0.7 + i * 0.05), W * (0.24 - i * 0.06), Math.max(4, 0.5 * u), withAlpha('#ffffff', 0.5), `Sun glint ${i + 1}`);
  c.path(0, H * 0.84, W, H * 0.16, waveTop(W, H * 0.16, 1.6 * u, 3, 1.4), mix(c.pal.deco, '#0e2f45', 0.7), 'Sea front');
  const gf = lf(k, 'sf', sfc(c, k), 400);
  const g = T(c, k.kicker ?? 'Greetings from', 6 * u, 6 * u, W - 12 * u, 10 * u, rd(mix(b, '#000000', 0.45), sky, 3.2), { face: gf, name: 'Greeting', align: 'center', lines: 1 });
  const df = lf(k, 'df', F('bungee'), 400);
  const yy = g.y + g.h + 1 * u;
  const word = (k.head ?? 'Seabright').toUpperCase();
  const sh = T(c, word, 6 * u + 1.2 * u, yy + 1.4 * u, W - 12 * u, 30 * u, mix(c.pal.ink, '#000000', 0.2), { face: df, name: 'Place shadow', align: 'center', lines: 1, lineH: 1 });
  sh.opacity = 0.4;
  const lc = rd(mix(a, '#000000', 0.15), sky, 3.2);
  const fr = T(c, word, 6 * u, yy, W - 12 * u, 30 * u, a, { face: df, name: 'Place name', align: 'center', lines: 1, lineH: 1 });
  fr.size = sh.size; c.remeasure(fr);
  fr.fill = { t: 'linear', angle: 180, stops: [{ o: 0, c: lc }, { o: 1, c: mix(lc, '#000000', 0.25) }] };
  fr.stroke = { c: '#ffffff', w: Math.max(4, 0.5 * u) };
  c.overlapOk.add(sh.id);
  const cap = T(c, k.sub, 8 * u, 0, W - 16 * u, fz(c, 3 * u), '#ffffff', { face: F('caveat', 700), name: 'Caption', align: 'center', lines: 1 });
  cap.y = r2(H - 5 * u - cap.h);
  cap.bgBox = { c: withAlpha('#000000', 0.35), pad: 10, radius: 8 };
  postBack(c, k);
}

/** 2. Stamp collage: 2 × 2 perforated stamp photos, postmark rings, place label. */
export function s5PcStamps(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H;
  const t = th(c, k);
  c.bg(lab(k, 'paper', mix(c.pal.bg, '#ffffff', c.pal.dark ? 0 : 0.3)));
  const sw = W * 0.24, sh = H * 0.38;
  const pos: [number, number, number][] = [[6 * u, 7 * u, -4], [6 * u + sw + 5 * u, 5 * u, 3], [8 * u, 13 * u + sh, 2], [6 * u + sw + 6 * u, 11 * u + sh, -3]];
  pos.forEach(([x, y, r], i) => {
    const pad = 1.8 * u;
    c.path(x, y, sw, sh, stampD(sw, sh, 1 * u), '#ffffff', `Stamp ${i + 1}`, { rot: r, shadow: { c: withAlpha('#000000', 0.18), x: 0, y: 0.4 * u, blur: 1.2 * u } });
    frame(c, x + pad, y + pad, sw - 2 * pad, sh - 2 * pad - 5 * u, 'rect', hintAt(k, i), { rot: r, name: `Stamp photo ${i + 1}` });
    const vt = T(c, L(lab(k, 'vals', '25c|40c|1$|60c'))[i] ?? '', x + pad, y + sh - pad - 4.4 * u, sw - 2 * pad, fz(c, 2.8 * u), '#222222', { face: t.lf, name: `Stamp value ${i + 1}`, align: 'right', lines: 1 });
    vt.rot = r; c.overlapOk.add(vt.id);
  });
  // postmark rings over the collage
  const R = 9 * u, px = 6 * u + sw * 2 - 4 * u, py = H * 0.48;
  c.path(px - R, py - R, 2 * R + 14 * u, 2 * R, pp(ellPts(R, R, R, R, 0, 48)) + hole(ellPts(R, R, R - 0.5 * u, R - 0.5 * u, 0, 48)) + [0, 1, 2, 3].map((i) => thick(Array.from({ length: 20 }, (_, j) => [R * 1.6 + (j / 19) * 14 * u, R * (0.45 + i * 0.36) + Math.sin(j / 3) * 0.6 * u] as [number, number]), Math.max(2, 0.35 * u), false)).join(''), withAlpha(t.ink, 0.45), 'Postmark', { rot: -10 });
  const x = W * 0.6, w = W - x - 6 * u;
  vs(c, x, w, 8 * u, H - 8 * u, [
    { s: k.kicker, size: 5.5 * u, color: t.acc, face: lf(k, 'sf', sfc(c, k), 400), name: 'Greeting', lines: 2 },
    { s: k.head, size: 13 * u, color: t.ink, face: lf(k, 'df', t.hf, 700), name: 'Place name', lines: 3, gap: 0.6, lineH: 1 },
    (kk: number) => c.rect(x, 0, 14 * u * kk, Math.max(5, 0.6 * u), c.pal.accent, 'Accent bar'),
    { s: k.sub, size: fz(c, 3 * u), color: t.mut, face: t.bf, name: 'Caption', lines: 4, gap: 1.6 },
  ], { anchor: 'middle' });
  postBack(c, k);
}

/** 3. Retro travel poster: sun, layered mountains, lake reflection, bottom name band. */
export function s5PcTravel(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H;
  const a = c.pal.accent, b = c.pal.accent2, d = c.pal.deco;
  const sky = mix(d, '#ffffff', 0.35);
  c.bg({ t: 'linear', angle: 180, stops: [{ o: 0, c: sky }, { o: 1, c: mix(b, '#ffffff', 0.55) }] });
  const bandH = H * 0.24, horizon = H - bandH - H * 0.16;
  const R = H * 0.18;
  const [rays] = sunRays(R * 3.2, 16, 0.32, 0.5);
  c.path(W * 0.68 - R * 1.6, horizon - R * 2.2, R * 3.2, R * 3.2, rays, withAlpha('#ffffff', 0.35), 'Sun rays');
  c.circle(W * 0.68, horizon - R * 0.6, R * 0.7, mix(a, '#ffcf6b', 0.5), 'Sun');
  const layers: [number[], string][] = [
    [[0.55, 0.3, 0.5, 0.15, 0.45, 0.35, 0.6], mix(b, '#ffffff', 0.25)],
    [[0.7, 0.45, 0.6, 0.3, 0.55, 0.62, 0.5, 0.75], mix(b, '#000000', 0.1)],
    [[0.85, 0.65, 0.78, 0.55, 0.8, 0.7, 0.9], mix(b, '#000000', 0.35)],
  ];
  layers.forEach(([pk, col], i) => c.path(0, 0, W, horizon, ridgeD(W, horizon, pk), col, `Mountains ${i + 1}`));
  c.rect(0, horizon, W, H * 0.16, mix(d, '#1d3f5e', 0.45), 'Lake');
  for (let i = 0; i < 5; i++) c.rect(W * (0.2 + i * 0.13), horizon + (i % 3 + 1) * 2.4 * u, W * 0.08, Math.max(3, 0.35 * u), withAlpha('#ffffff', 0.45), `Reflection ${i + 1}`);
  c.rect(0, H - bandH, W, bandH, a, 'Name band');
  const ink = on(c, a);
  const t = th(c, k, a);
  T(c, k.kicker, 6 * u, 5 * u, W * 0.6, fz(c, 3.2 * u), rd(mix(b, '#000000', 0.55), sky), { face: t.lf, name: 'Kicker', lines: 1 });
  const nm = T(c, k.head, 6 * u, 0, W * 0.7, bandH * 0.62, ink, { face: lf(k, 'df', F('bebas-neue'), 400), name: 'Place name', lines: 1, lineH: 1, upper: true });
  vmid(nm, H - bandH / 2);
  const cap = T(c, k.sub, W * 0.72, 0, W * 0.28 - 6 * u, fz(c, 2.8 * u), ink, { face: t.bf, name: 'Caption', align: 'right', lines: 3 });
  vmid(cap, H - bandH / 2);
  postBack(c, k);
}

/** 4. Polaroid trio on a linen tone, taped, handwritten captions + title. */
export function s5PcPolaroids(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H;
  const t = th(c, k);
  c.bg(mix(c.pal.bg2, c.pal.bg, 0.4));
  c.rect(0, 0, W, H, { t: 'pattern', id: 'grid', c1: withAlpha(t.ink, 0.06), c2: '#00000000', scale: 3 }, 'Linen texture');
  const pw = W * 0.27;
  const spots: [number, number, number][] = [[W * 0.2, H * 0.42, -7], [W * 0.47, H * 0.38, 4], [W * 0.74, H * 0.44, -3]];
  spots.forEach(([x, y, r], i) => {
    polaroid(c, x, y, pw, r, hintAt(k, i));
    tape(c, x, y - pw * 0.66, pw * 0.36, 3.4 * u, r + (i % 2 ? 6 : -6), withAlpha(mix(c.pal.accent, '#ffffff', 0.5), 0.8));
    const cap = T(c, L(lab(k, 'cap', 'Day one|The view|Last night'))[i] ?? '', x - pw * 0.45, y + pw * 0.48, pw * 0.9, fz(c, 3.2 * u), '#333333', { face: F('caveat', 700), name: `Caption ${i + 1}`, align: 'center', lines: 1 });
    cap.rot = r; c.overlapOk.add(cap.id);
  });
  const ttl = T(c, [k.kicker, k.head].filter(Boolean).join(' '), 6 * u, 0, W - 12 * u, 8 * u, t.ink, { face: lf(k, 'sf', F('kaushan-script'), 400), name: 'Title', align: 'center', lines: 1 });
  ttl.y = r2(H - 5 * u - ttl.h);
  postBack(c, k);
}

/** 5. City map: street grid, river, pins with labels, "you are here" card. */
export function s5PcMap(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H;
  const land = mix(c.pal.bg, '#ffffff', c.pal.dark ? 0 : 0.2);
  c.bg(c.pal.dark ? mix(c.pal.bg, '#ffffff', 0.85) : land);
  const lb = c.pal.dark ? mix(c.pal.bg, '#ffffff', 0.85) : land;
  const t = th(c, k, lb);
  c.path(0, 0, W, H, pp([[W * 0.08, H * 0.08], [W * 0.3, H * 0.05], [W * 0.34, H * 0.3], [W * 0.12, H * 0.34]]), mix('#7fbf7a', lb, 0.5), 'Park');
  c.path(0, 0, W, H, pp(ellPts(W * 0.78, H * 0.22, W * 0.09, H * 0.12, 0.3, 32)), mix('#7fbf7a', lb, 0.5), 'Park 2');
  const [maj, min] = streetsD(W, H, c.r, Math.max(3, 0.45 * u));
  c.path(0, 0, W, H, min, mix(t.ink, lb, 0.82), 'Streets');
  c.path(0, 0, W, H, maj, '#ffffff', 'Avenues', { stroke: { c: mix(t.ink, lb, 0.7), w: Math.max(2, 0.2 * u) } });
  c.path(0, 0, W, H, riverD(W, H, 5 * u), mix('#5aa9d6', lb, 0.25), 'River');
  const names = L(lab(k, 'pins', 'Old Market|Harbour|Museum'));
  const pts: [number, number][] = [[0.22, 0.52], [0.52, 0.3], [0.66, 0.62]];
  names.slice(0, 3).forEach((n, i) => {
    const [px, py] = [W * pts[i]![0], H * pts[i]![1]];
    const s = 6 * u;
    c.path(px - s / 2, py - s * 1.35, s, s * 1.35, pinD(s), i === 0 ? c.pal.accent : c.pal.accent2, `Pin ${i + 1}`, { shadow: { c: withAlpha('#000000', 0.2), x: 0, y: 0.3 * u, blur: 0.6 * u } });
    T(c, n, px + s * 0.7, py - s * 1.1, W * 0.2, fz(c, 2.8 * u), t.ink, { face: t.lf, name: `Pin ${i + 1} label`, lines: 1, bgBox: { c: lb, pad: 6, radius: 6 } });
  });
  const cw = W * 0.36, ch = H * 0.34, cx = W - 5 * u - cw, cy = H - 5 * u - ch;
  box(c, cx, cy, cw, ch, c.pal.accent, 'Title card', 2 * u, { shadow: { c: withAlpha('#000000', 0.2), x: 0, y: 0.6 * u, blur: 1.6 * u } });
  const ink = on(c, c.pal.accent), t2 = th(c, k, c.pal.accent);
  vs(c, cx + 4 * u, cw - 8 * u, cy + 3 * u, cy + ch - 3 * u, [
    { s: k.kicker, size: fz(c, 2.8 * u), color: ink, face: t2.lf, name: 'Kicker', lines: 1 },
    { s: k.head, size: 9 * u, color: ink, face: lf(k, 'df', t2.hf, 700), name: 'Place name', lines: 2, gap: 0.6, lineH: 1 },
    { s: k.sub, size: fz(c, 2.6 * u), color: ink, face: t2.bf, name: 'Caption', lines: 2, gap: 1 },
  ], { anchor: 'middle' });
  postBack(c, k);
}

/** 6. Herbarium: pressed plant on paper with tape, specimen label. */
export function s5PcHerbarium(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H;
  const paper = lab(k, 'paper', '#f4efe3');
  c.bg(mix(c.pal.bg2, c.pal.bg, 0.5));
  const sx = 5 * u, sy = 5 * u, sw = W - 10 * u, sh = H - 10 * u;
  box(c, sx, sy, sw, sh, paper, 'Sheet', 0.6 * u, { shadow: { c: withAlpha('#000000', 0.18), x: 0, y: 0.5 * u, blur: 1.4 * u } });
  const pw = W * 0.34, ph = H * 0.82, px = W * 0.1, py = H * 0.1;
  const [stem, A, B] = plantD(pw, ph, 11);
  const lc = lab(k, 'leaf', '#5f7f5b');
  c.path(px, py, pw, ph, stem, mix(lc, '#3b2a17', 0.3), 'Stem');
  c.path(px, py, pw, ph, A, lc, 'Leaves');
  c.path(px, py, pw, ph, B, mix(lc, '#ffffff', 0.25), 'Leaves 2');
  for (let i = 0; i < 4; i++) { const [bx, by] = [px + pw * (0.5 + (i % 2 ? 0.12 : -0.1)), py + ph * (0.08 + i * 0.05)]; c.path(bx - 1.4 * u, by - 1.4 * u, 2.8 * u, 2.8 * u, scallopDisc(1.4 * u, 1.4 * u, 1.4 * u, 6, 0.3), c.pal.accent, `Bud ${i + 1}`); }
  tape(c, px + pw * 0.5, py + ph * 0.55, 7 * u, 2.4 * u, -20, withAlpha('#e9dcc0', 0.9));
  tape(c, px + pw * 0.44, py + ph * 0.92, 7 * u, 2.4 * u, 15, withAlpha('#e9dcc0', 0.9));
  const t = th(c, k, paper);
  const ink = rd('#2f2a22', paper), mut = rd('#6b5f4a', paper);
  // specimen label
  const lw = W * 0.4, lh = H * 0.42, lx = W - 9 * u - lw, ly = H - 9 * u - lh;
  outline(c, lx, ly, lw, lh, ink, Math.max(2, 0.2 * u), 'Label border');
  hr(c, lx, ly + 7 * u, lw, ink, Math.max(2, 0.2 * u), 'Label rule');
  T(c, lab(k, 'inst', 'Field notes'), lx + 2 * u, ly + 1.6 * u, lw - 4 * u, fz(c, 2.7 * u), mut, { face: t.lf, name: 'Label header', lines: 1 });
  vs(c, lx + 2.5 * u, lw - 5 * u, ly + 9 * u, ly + lh - 2 * u, [
    { s: lab(k, 'plant', 'Meadow sage'), size: 5 * u, color: ink, face: F('playfair-display', 700, { italic: true }), name: 'Plant name', lines: 2, italic: true },
    { s: lab(k, 'found', 'Collected on the hill path, June'), size: fz(c, 2.7 * u), color: mut, face: F('courier-prime', 400), name: 'Found note', lines: 3, gap: 1 },
  ]);
  vs(c, W * 0.5, W * 0.43, 9 * u, ly - 4 * u, [
    { s: k.kicker, size: fz(c, 2.8 * u), color: rd(c.pal.accent, paper), face: t.lf, name: 'Kicker', lines: 1 },
    { s: k.head, size: 9 * u, color: ink, face: lf(k, 'df', F('cormorant-garamond', 700), 700), name: 'Headline', lines: 2, gap: 0.6, lineH: 1.05 },
  ], { anchor: 'middle' });
  postBack(c, k, { bg: paper });
}

/** 7. Arched windows: three arch photos in a row over a tinted base, title under. */
export function s5PcArches(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H;
  const t = th(c, k);
  c.rect(0, H * 0.62, W, H * 0.38, c.pal.bg2, 'Base tint');
  const n = 3, gap = 4 * u, aw = (W - 12 * u - gap * (n - 1)) / n, ah = H * 0.6;
  for (let i = 0; i < n; i++) {
    const x = 6 * u + i * (aw + gap), y = 6 * u;
    c.path(x - 1 * u, y - 1 * u, aw + 2 * u, ah + 2 * u, pp([[0, 1], [0, 0.5], ...ellPts(0.5, 0.5, 0.5, 0.5, 0, 24, Math.PI, Math.PI * 2).slice(1), [1, 1]].map(([px, py]) => [px! * (aw + 2 * u), py! * (ah + 2 * u)] as [number, number])), i === 1 ? c.pal.accent : mix(c.pal.accent, t.bg, 0.4), `Arch rim ${i + 1}`);
    frame(c, x, y, aw, ah, ARCH, hintAt(k, i), { name: `Arch photo ${i + 1}` });
  }
  const b2 = c.pal.bg2, t2 = th(c, k, b2);
  vs(c, 8 * u, W - 16 * u, 6 * u + ah + 3 * u, H - 4 * u, [
    { s: k.head, size: 9 * u, color: t2.ink, face: lf(k, 'df', t2.hf, 700), name: 'Headline', lines: 1 },
    { s: k.sub, size: fz(c, 3 * u), color: t2.mut, face: t2.bf, name: 'Caption', lines: 1, gap: 0.8 },
  ], { align: 'center', anchor: 'middle' });
  postBack(c, k);
}

/* ============================== ENVELOPES ============================== */

/** 1. Lined flap (back page) with wax seal; front with centred recipient. */
export function s5EnvLiner(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H;
  const t = th(c, k);
  // front
  const nf = lf(k, 'nf', sfc(c, k), 400);
  T(c, lab(k, 'from', ''), 7 * u, 7 * u, W * 0.4, fz(c, 2.6 * u), t.mut, { face: t.bf, name: 'Return address', lines: 3 });
  recipient(c, k, W * 0.25, H * 0.32, H * 0.86, W * 0.5, t.ink, t.mut, nf, t.bf, 10 * u, fz(c, 3 * u), 'center');
  miniStamp(c, W - 7 * u - 16 * u, 7 * u, 16 * u, 19 * u, '#ffffff', c.pal.accent, lab(k, 'art', 'heart') as 'heart', lab(k, 'val', 'LOVE'));
  // back
  c.newPage('Back', c.pal.bg);
  const fh = H * 0.62;
  c.path(0, 0, W, fh, pp([[0, 0], [W, 0], [W / 2, fh]]), mix(c.pal.bg, '#000000', 0.06), 'Flap', { shadow: { c: withAlpha('#000000', 0.15), x: 0, y: 0.4 * u, blur: 1.2 * u } });
  const inset = 3 * u;
  const lin = c.path(0, 0, W, fh, pp([[inset, 0], [W - inset, 0], [W / 2, fh - inset * 1.8]]), lab(k, 'liner', c.pal.accent), 'Liner');
  void lin;
  c.path(0, 0, W, fh, pp([[inset, 0], [W - inset, 0], [W / 2, fh - inset * 1.8]]), { t: 'pattern', id: lab(k, 'pat', 'dots'), c1: withAlpha(on(c, c.pal.accent), 0.35), c2: '#00000000', scale: 3 }, 'Liner pattern');
  const R = 8 * u, cx = W / 2, cy = fh - 4 * u;
  c.path(cx - R, cy - R, 2 * R, 2 * R, scallopDisc(R, R, R, 11, 0.12), c.pal.accent2, 'Wax seal');
  c.circle(cx, cy, R * 0.68, mix(c.pal.accent2, '#000000', 0.18), 'Wax seal inner');
  const ini = T(c, lab(k, 'ini', 'E&N'), cx - R * 0.6, 0, R * 1.2, 4 * u, rd(mix(c.pal.accent2, '#ffffff', 0.6), mix(c.pal.accent2, '#000000', 0.18), 3.2), { face: F('pinyon-script'), name: 'Seal initials', align: 'center', lines: 1 });
  vmid(ini, cy);
  const bt = T(c, lab(k, 'back', k.brand ?? ''), W * 0.2, 0, W * 0.6, fz(c, 2.6 * u), t.mut, { face: t.lf, name: 'Back line', align: 'center', lines: 1 });
  bt.y = r2(H - 7 * u - bt.h);
}

/** 2. Corner block: colour triangle with monogram + return address, recipient right, postage box. */
export function s5EnvCorner(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H;
  const t = th(c, k);
  const cw = W * 0.42;
  c.path(0, 0, cw, H, pp([[0, 0], [cw, 0], [cw * 0.55, H], [0, H]]), c.pal.accent, 'Corner block');
  c.path(0, 0, cw, H, pp([[cw, 0], [cw * 1.04, 0], [cw * 0.59, H], [cw * 0.55, H]]), c.pal.accent2, 'Corner stripe');
  const ink = on(c, c.pal.accent), ta = th(c, k, c.pal.accent);
  const R = 9 * u;
  c.circle(8 * u + R, 9 * u + R, R, 'transparent', 'Monogram ring', { stroke: { c: ink, w: Math.max(3, 0.35 * u) } });
  const mt = T(c, lab(k, 'ini', 'NW'), 8 * u, 0, 2 * R, 7 * u, ink, { face: ta.hf, name: 'Monogram', align: 'center', lines: 1 });
  vmid(mt, 9 * u + R);
  returnAddr(c, k, 7 * u, 9 * u + 2 * R + 4 * u, cw * 0.55, ink, ink, ta, fz(c, 2.6 * u));
  box(c, W - 7 * u - 15 * u, 7 * u, 15 * u, 17 * u, 'transparent', 'Postage box', 0, { stroke: { c: t.line, w: Math.max(2, 0.25 * u), dash: [1 * u, 0.8 * u] } });
  T(c, 'Postage', W - 7 * u - 15 * u, 13 * u, 15 * u, fz(c, 2.4 * u), t.mut, { face: t.lf, name: 'Postage note', align: 'center', lines: 1 });
  recipient(c, k, W * 0.52, H * 0.38, H * 0.85, W * 0.4, t.ink, t.mut, t.hf, t.bf, 5 * u, fz(c, 3 * u));
}

/** 3. Side tab: vertical colour tab with rotated brand, priority label, window guide. */
export function s5EnvSideTab(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H;
  const t = th(c, k);
  const tw = 16 * u;
  c.rect(0, 0, tw, H, c.pal.accent, 'Side tab');
  c.rect(tw, 0, 1.2 * u, H, c.pal.accent2, 'Tab stripe');
  const ink = on(c, c.pal.accent), ta = th(c, k, c.pal.accent);
  const bt = T(c, k.brand, 0, 0, H * 0.86, fz(c, 4 * u), ink, { face: ta.hf, name: 'Brand', align: 'center', lines: 1 });
  bt.rot = -90; bt.x = r2(tw / 2 - bt.w / 2); bt.y = r2(H / 2 - bt.h / 2); c.overlapOk.add(bt.id);
  T(c, lab(k, 'from', ''), tw + 7 * u, 7 * u, W * 0.36, fz(c, 2.6 * u), t.mut, { face: t.bf, name: 'Return address', lines: 3 });
  // window guide (DL window position)
  const wx = tw + 7 * u, wy = H * 0.45, ww = W * 0.38, wh = H * 0.36;
  box(c, wx, wy, ww, wh, mix(t.bg, c.pal.accent, 0.05), 'Address window', 1.4 * u, { stroke: { c: t.line, w: Math.max(2, 0.2 * u) } });
  recipient(c, k, wx + 4 * u, wy + 2 * u, wy + wh - 2 * u, ww - 8 * u, t.ink, t.mut, t.hf, t.bf, 4 * u, fz(c, 2.8 * u));
  const mk = lab(k, 'mark', 'Priority');
  const mt = T(c, mk, 0, 0, W * 0.3, 5 * u, t.acc, { face: lf(k, 'mf', F('black-ops-one'), 400), name: 'Mail mark', align: 'center', lines: 1, upper: true });
  c.hug(mt, 0);
  mt.x = r2(W - 9 * u - mt.w); mt.y = r2(H - 10 * u - mt.h);
  outline(c, mt.x - 2 * u, mt.y - 1 * u, mt.w + 4 * u, mt.h + 2 * u, t.acc, Math.max(3, 0.35 * u), 'Mail mark frame', 0.6 * u);
  for (let i = 0; i < 3; i++) hr(c, W - 9 * u - 22 * u, 9 * u + i * 2.4 * u, 22 * u, t.line, Math.max(3, 0.4 * u), `Indicia line ${i + 1}`);
}

/** 4. Kraft parcel: kraft tone, twine, stamp cluster, handle-with-care stamp. */
export function s5EnvKraft(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H;
  const kraft = lab(k, 'paper', '#c9a77c');
  c.bg(kraft);
  c.rect(0, 0, W, H, { t: 'pattern', id: 'dots', c1: withAlpha('#5b3d1e', 0.08), c2: '#00000000', scale: 1.4 }, 'Kraft fibres');
  const tw = lab(k, 'twine', '#f3ead8');
  c.rect(W * 0.72, 0, 1 * u, H, tw, 'Twine vertical', { shadow: { c: withAlpha('#000000', 0.2), x: 0.2 * u, y: 0, blur: 0.3 * u } });
  c.rect(0, H * 0.8, W, 1 * u, tw, 'Twine horizontal', { shadow: { c: withAlpha('#000000', 0.2), x: 0, y: 0.2 * u, blur: 0.3 * u } });
  c.path(W * 0.72 - 4 * u, H * 0.8 - 3.5 * u, 9 * u, 8 * u, pp(ellPts(2.5 * u, 2.5 * u, 2.6 * u, 1.6 * u, -0.5, 24)) + hole(ellPts(2.5 * u, 2.5 * u, 1.6 * u, 0.7 * u, -0.5, 24)) + pp(ellPts(6.5 * u, 2.5 * u, 2.6 * u, 1.6 * u, 0.5, 24)) + hole(ellPts(6.5 * u, 2.5 * u, 1.6 * u, 0.7 * u, 0.5, 24)), tw, 'Twine bow');
  const t = th(c, k, kraft);
  const ink = rd('#2b1d0e', kraft), mut = rd('#4a3520', kraft);
  returnAddr(c, k, 7 * u, 7 * u, W * 0.4, ink, mut, t, fz(c, 2.6 * u));
  miniStamp(c, W - 7 * u - 14 * u, 6 * u, 14 * u, 17 * u, '#fbf7ef', c.pal.accent, 'leaf', lab(k, 'v1', '1st'));
  miniStamp(c, W - 7 * u - 30 * u, 8 * u, 14 * u, 17 * u, '#fbf7ef', c.pal.accent2, 'sun', lab(k, 'v2', '2nd'));
  recipient(c, k, W * 0.24, H * 0.36, H * 0.74, W * 0.42, ink, mut, lf(k, 'nf', F('caveat', 700), 700), t.bf, 6 * u, fz(c, 3 * u));
  const sc = rd(c.pal.accent, kraft, 3);
  const st = T(c, lab(k, 'note', 'Handle with care'), 0, 0, W * 0.24, 3.4 * u, sc, { face: F('special-elite'), name: 'Care stamp', align: 'center', lines: 2, upper: true });
  c.hug(st, 0);
  st.x = r2(8 * u); st.y = r2(H * 0.8 - 3 * u - st.h); st.rot = -6; c.overlapOk.add(st.id);
  outline(c, st.x - 1.6 * u, st.y - 1 * u, st.w + 3.2 * u, st.h + 2 * u, sc, Math.max(3, 0.35 * u), 'Care stamp frame', 0.5 * u).rot = -6;
}

/** 5. Party confetti: confetti field, big script "open me", recipient pill. */
export function s5EnvConfetti(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H;
  const t = th(c, k);
  const cols = [c.pal.accent, c.pal.accent2, c.pal.deco, mix(c.pal.accent, '#ffcc4d', 0.5)];
  cols.forEach((col, i) => c.path(0, 0, W, H, confettiD(W, H, c.r, 22, 1.8 * u, { x: W * 0.15, y: H * 0.2, w: W * 0.7, h: H * 0.62 }), col, `Confetti ${i + 1}`));
  const ot = T(c, lab(k, 'note', 'Open me!'), W * 0.1, H * 0.16, W * 0.8, 15 * u, t.acc, { face: lf(k, 'sf', F('pacifico'), 400), name: 'Open me', align: 'center', lines: 1 });
  const ls = L(lab(k, 'to', 'Zoe|12 Maple Lane|Riverton'));
  const nm = T(c, ls[0], W * 0.25, ot.y + ot.h + 3 * u, W * 0.5, 6 * u, on(c, c.pal.accent), { face: t.hf, name: 'Recipient name', align: 'center', lines: 1 });
  c.hug(nm, 0);
  const pad = 4 * u;
  box(c, nm.x - pad, nm.y - 1.4 * u, nm.w + 2 * pad, nm.h + 2.8 * u, c.pal.accent, 'Name pill', (nm.h + 2.8 * u) / 2);
  c.front(nm);
  T(c, ls.slice(1).join(', '), W * 0.2, nm.y + nm.h + 4 * u, W * 0.6, fz(c, 3 * u), t.mut, { face: t.bf, name: 'Recipient address', align: 'center', lines: 2 });
  T(c, lab(k, 'from', ''), 6 * u, 5 * u, W * 0.4, fz(c, 2.6 * u), t.mut, { face: t.bf, name: 'Return address', lines: 2 });
  miniStamp(c, W - 6 * u - 14 * u, 5 * u, 14 * u, 17 * u, '#ffffff', c.pal.accent2, 'star', lab(k, 'val', 'PARTY'));
}

/** 6. Wave bands: soft top + bottom waves, brand lockup, recipient centre-left. */
export function s5EnvWave(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H;
  const t = th(c, k);
  c.path(0, H * 0.82, W, H * 0.18, waveTop(W, H * 0.18, 2 * u, 1.5, 0.3), mix(c.pal.accent, t.bg, 0.6), 'Bottom wave back');
  c.path(0, H * 0.88, W, H * 0.12, waveTop(W, H * 0.12, 1.6 * u, 1.3, 1.9), c.pal.accent, 'Bottom wave');
  const ic = lab(k, 'icon', 'lucide:heart-pulse');
  box(c, 7 * u, 7 * u, 9 * u, 9 * u, c.pal.accent, 'Logo tile', 2.4 * u);
  c.icon(ic, 8.8 * u, 8.8 * u, 5.4 * u, on(c, c.pal.accent), 'Logo icon');
  vs(c, 19 * u, W * 0.4, 6.5 * u, 19 * u, [
    { s: k.brand, size: 4 * u, color: t.ink, face: t.hf, name: 'Brand', lines: 1 },
    { s: lab(k, 'from', ''), size: fz(c, 2.5 * u), color: t.mut, face: t.bf, name: 'Return address', lines: 2, gap: 0.4 },
  ]);
  box(c, W - 7 * u - 15 * u, 7 * u, 15 * u, 17 * u, 'transparent', 'Postage box', 0, { stroke: { c: t.line, w: Math.max(2, 0.25 * u) } });
  T(c, lab(k, 'post', 'Postage paid'), W - 7 * u - 15 * u, 12.5 * u, 15 * u, fz(c, 2.4 * u), t.mut, { face: t.lf, name: 'Postage note', align: 'center', lines: 2 });
  recipient(c, k, W * 0.42, H * 0.36, H * 0.78, W * 0.42, t.ink, t.mut, t.hf, t.bf, 4.6 * u, fz(c, 3 * u));
  const nt = T(c, lab(k, 'note2', ''), 7 * u, 0, W * 0.4, fz(c, 2.5 * u), on(c, c.pal.accent), { face: t.lf, name: 'Footer note', lines: 1 });
  nt.y = r2(H - 3 * u - nt.h);
  if (!lab(k, 'note2')) c.drop(nt);
}

export type { Th };
void [vr, rrect, disc, dark, star, heartPts, leafPts];
