/**
 * W5-S bookmarks (2 × 6 in) and book covers (6 × 9 in). Bookmark copy: quote, author, head, brand, items (list),
 * labels: lines (write-in count), photo. Book cover copy: head (title), sub (subtitle), author, kicker (series line),
 * brand (publisher), quote (blurb); labels: photo, df/hf/af (fonts), big (numeral), word.
 * All titles and authors are fictional.
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  th, T, vs, box, outline, hr, vr, lab, on, mix, frame, vmid, r2, withAlpha, pp, rrect, ellPts, hole, disc, thick,
  starPts, fz, L, F, lf, rd, dark, ridgeD, castleD, castleWinD, planetD, keyholeD, crackD, spines, tasselD, phaseD,
  plantD, starField, spray, leafCols, heartPts, hillsD, cloudPuff, sunRays, blobD, waveTop, star, hintAt, sfc,
  scallopDisc, type Th,
} from './w5s-kit.ts';

/* ============================== BOOKMARKS ============================== */

/** Punched hole at the top (ring). */
function punch(c: Ctx, bg: string, col: string, y = 9) {
  const u = c.u;
  c.circle(c.W / 2, y * u, 4 * u, bg, 'Punch hole', { stroke: { c: col, w: Math.max(2, 0.6 * u) } });
}

/** 1. Tassel + ornamental frame + quote. */
export function s5BmTassel(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H;
  const t = th(c, k);
  const gold = rd(mix(c.pal.accent, '#d6b25e', 0.4), t.bg, 3);
  outline(c, 5 * u, 5 * u, W - 10 * u, H - 10 * u, gold, Math.max(3, 0.8 * u), 'Frame', 3 * u);
  outline(c, 8 * u, 8 * u, W - 16 * u, H - 16 * u, gold, Math.max(2, 0.3 * u), 'Frame inner', 2 * u);
  punch(c, t.bg, gold, 16);
  const tw = 30 * u, thh = 70 * u;
  const [cord, knot, fr] = tasselD(tw, thh);
  const tc = lab(k, 'tassel', c.pal.accent);
  c.path(W / 2 - tw / 2, 16 * u, tw, thh, cord, mix(tc, '#000000', 0.2), 'Tassel cord');
  c.path(W / 2 - tw / 2, 16 * u, tw, thh, fr, tc, 'Tassel fringe');
  c.path(W / 2 - tw / 2, 16 * u, tw, thh, knot, gold, 'Tassel knot');
  // diamond ornament
  const oy = 98 * u;
  c.path(W / 2 - 6 * u, oy, 12 * u, 12 * u, pp([[6 * u, 0], [12 * u, 6 * u], [6 * u, 12 * u], [0, 6 * u]]), gold, 'Ornament');
  hr(c, 14 * u, oy + 6 * u, 26 * u, gold, Math.max(2, 0.4 * u), 'Ornament rule L');
  hr(c, W - 40 * u, oy + 6 * u, 26 * u, gold, Math.max(2, 0.4 * u), 'Ornament rule R');
  vs(c, 12 * u, W - 24 * u, oy + 18 * u, H - 30 * u, [
    { s: k.quote, size: 10 * u, color: t.ink, face: lf(k, 'qf', F('cormorant-garamond', 700, { italic: true }), 700), name: 'Quote', lines: 9, italic: true, lineH: 1.15 },
    { s: k.author, size: fz(c, 5.4 * u), color: t.acc, face: t.lf, name: 'Author', lines: 2, gap: 4 },
  ], { align: 'center', anchor: 'middle' });
  T(c, k.brand, 12 * u, H - 24 * u, W - 24 * u, fz(c, 5.2 * u), t.mut, { face: t.bf, name: 'Brand', align: 'center', lines: 1 });
}

/** 2. Moon phases column on a night sky + quote. */
export function s5BmMoon(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H;
  const night = c.pal.dark ? c.pal.bg : '#141b33';
  c.bg({ t: 'linear', angle: 180, stops: [{ o: 0, c: night }, { o: 1, c: mix(night, c.pal.accent, 0.35) }] });
  c.path(0, 0, W, H, starField(W, H, c.r, 60, 1.2 * u), withAlpha('#ffffff', 0.7), 'Stars');
  const t = th(c, k, night);
  const n = 7, s = 22 * u, y0 = 22 * u, step = 26 * u;
  const moon = lab(k, 'moon', '#f4ecd2');
  for (let i = 0; i < n; i++) {
    const p = (i + 1) / (n + 1);
    const y = y0 + i * step;
    c.circle(W / 2, y + s / 2, s / 2, withAlpha('#ffffff', 0.12), `Moon ${i + 1} shadow`);
    c.path(W / 2 - s / 2, y, s, s, phaseD(s, p), moon, `Moon ${i + 1}`);
  }
  const qy = y0 + n * step + 4 * u;
  vs(c, 10 * u, W - 20 * u, qy, H - 26 * u, [
    { s: k.quote, size: 9 * u, color: '#ffffff', face: lf(k, 'qf', t.hf, 700), name: 'Quote', lines: 6, lineH: 1.12 },
    { s: k.author, size: fz(c, 5.2 * u), color: rd(moon, night), face: t.lf, name: 'Author', lines: 2, gap: 3 },
  ], { align: 'center', anchor: 'middle' });
  T(c, k.brand, 10 * u, H - 16 * u, W - 20 * u, fz(c, 5.2 * u), rd('#b9c1d9', night), { face: t.bf, name: 'Brand', align: 'center', lines: 1 });
}

/** 3. To-be-read list with a stack of book spines at the bottom. */
export function s5BmStack(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H;
  const t = th(c, k);
  punch(c, t.bg, t.line, 8);
  const ht = T(c, k.head ?? 'To be read', 8 * u, 16 * u, W - 16 * u, 14 * u, t.ink, { face: lf(k, 'df', F('abril-fatface'), 400), name: 'Title', align: 'center', lines: 2, lineH: 1 });
  const sub = T(c, k.sub, 8 * u, ht.y + ht.h + 2 * u, W - 16 * u, fz(c, 5.2 * u), t.acc, { face: t.lf, name: 'Subtitle', align: 'center', lines: 2 });
  const sh = 100 * u, sy = H - sh - 6 * u;
  const nl = Number(lab(k, 'lines', '8'));
  const y0 = sub.y + sub.h + 10 * u, gap = (sy - 8 * u - y0) / nl;
  for (let i = 0; i < nl; i++) {
    const y = y0 + i * gap;
    box(c, 9 * u, y + gap * 0.42, 6 * u, 6 * u, 'transparent', `Checkbox ${i + 1}`, 1.2 * u, { stroke: { c: t.acc, w: Math.max(2, 0.5 * u) } });
    hr(c, 19 * u, y + gap * 0.42 + 6 * u, W - 28 * u, t.line, Math.max(2, 0.3 * u), `Line ${i + 1}`);
  }
  const cols = [c.pal.accent, c.pal.accent2, c.pal.deco, mix(c.pal.accent, t.ink, 0.4), mix(c.pal.accent2, '#ffffff', 0.3), t.ink];
  const st = spines(W - 12 * u, sh, 7, c.r);
  st.forEach((s, i) => {
    const col = cols[i % cols.length]!;
    c.path(6 * u, sy, W - 12 * u, sh, s.d, col, `Spine ${i + 1}`);
    c.path(6 * u, sy, W - 12 * u, sh, s.band, withAlpha(on(c, col), 0.5), `Spine ${i + 1} bands`);
  });
}

/** 4. Tall plant growing from a pot + quote at the top. */
export function s5BmPlant(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H;
  const t = th(c, k);
  punch(c, t.bg, t.line, 8);
  vs(c, 9 * u, W - 18 * u, 18 * u, 120 * u, [
    { s: k.quote, size: 9 * u, color: t.ink, face: lf(k, 'qf', t.hf, 700), name: 'Quote', lines: 7, lineH: 1.12 },
    { s: k.author, size: fz(c, 5.2 * u), color: t.acc, face: t.lf, name: 'Author', lines: 2, gap: 3 },
  ], { align: 'center', anchor: 'top' });
  const pw = 80 * u, ph = 140 * u, px = W / 2 - pw / 2, py = H - 52 * u - ph;
  const lc = leafCols(c);
  const [stem, A, B] = plantD(pw, ph, 12);
  c.path(px, py, pw, ph, stem, lc.leaf2, 'Stem');
  c.path(px, py, pw, ph, A, lc.leaf, 'Leaves');
  c.path(px, py, pw, ph, B, lc.leaf2, 'Leaves 2');
  const potW = 40 * u, potH = 28 * u, potX = W / 2 - potW / 2, potY = H - 54 * u;
  c.path(potX, potY, potW, potH, pp([[0, 0], [potW, 0], [potW * 0.85, potH], [potW * 0.15, potH]]), c.pal.accent, 'Pot');
  c.rect(potX - 2 * u, potY, potW + 4 * u, 6 * u, mix(c.pal.accent, '#000000', 0.15), 'Pot rim', { radius: 1.5 * u } as never);
  T(c, k.brand, 8 * u, H - 9 * u - 6 * u, W - 16 * u, fz(c, 5.2 * u), t.mut, { face: t.bf, name: 'Brand', align: 'center', lines: 1 });
}

/** 5. Layered mountains with sun + quote. */
export function s5BmMountain(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H;
  const a = c.pal.accent, b = c.pal.accent2;
  const sky = mix(b, '#ffffff', 0.7);
  c.bg(sky);
  const t = th(c, k, sky);
  c.circle(W / 2, H * 0.5, 20 * u, mix(a, '#ffd27a', 0.5), 'Sun');
  const top = H * 0.52;
  const layers: [number[], string][] = [
    [[0.3, 0.05, 0.25, 0.4], mix(b, '#ffffff', 0.35)],
    [[0.45, 0.2, 0.5, 0.15, 0.4], mix(b, '#000000', 0.05)],
    [[0.6, 0.4, 0.55, 0.35, 0.6], mix(b, '#000000', 0.25)],
    [[0.78, 0.6, 0.72, 0.65], mix(b, '#000000', 0.45)],
  ];
  layers.forEach(([pk, col], i) => c.path(0, top, W, H - top, ridgeD(W, H - top, pk, H - top), col, `Ridge ${i + 1}`));
  const bot = mix(b, '#000000', 0.45);
  c.rect(0, H - 40 * u, W, 40 * u, bot, 'Base');
  punch(c, sky, mix(b, '#000000', 0.3), 8);
  vs(c, 9 * u, W - 18 * u, 18 * u, top - 22 * u, [
    { s: k.quote, size: 9 * u, color: t.ink, face: lf(k, 'qf', t.hf, 700), name: 'Quote', lines: 7, lineH: 1.12 },
    { s: k.author, size: fz(c, 5.2 * u), color: rd(mix(b, '#000000', 0.4), sky), face: t.lf, name: 'Author', lines: 2, gap: 3 },
  ], { align: 'center', anchor: 'middle' });
  T(c, k.brand, 8 * u, H - 22 * u, W - 16 * u, fz(c, 5.2 * u), on(c, bot), { face: t.lf, name: 'Brand', align: 'center', lines: 2 });
}

/** 6. Reading challenge checklist grid (2 columns) with title band. */
export function s5BmBingo(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H;
  const t = th(c, k);
  const bh = 62 * u;
  c.rect(0, 0, W, bh, c.pal.accent, 'Title band');
  const ink = on(c, c.pal.accent), ta = th(c, k, c.pal.accent);
  punch(c, c.pal.accent, ink, 8);
  vs(c, 8 * u, W - 16 * u, 16 * u, bh - 5 * u, [
    { s: k.kicker, size: fz(c, 5.2 * u), color: ink, face: ta.lf, name: 'Kicker', lines: 1 },
    { s: k.head, size: 13 * u, color: ink, face: lf(k, 'df', ta.hf, 700), name: 'Title', lines: 2, lineH: 1, gap: 1.4 },
  ], { align: 'center', anchor: 'middle' });
  const items = k.items ?? ['A mystery', 'A classic', 'Poetry', 'Non-fiction', 'Set abroad', 'A memoir'];
  const n = items.length, y0 = bh + 8 * u, gap = (H - 30 * u - y0) / n;
  items.forEach((s, i) => {
    const y = y0 + i * gap;
    const done = lab(k, 'done', '0,2').split(',').map(Number).includes(i);
    box(c, 8 * u, y, 10 * u, 10 * u, done ? c.pal.accent2 : 'transparent', `Box ${i + 1}`, 2 * u, { stroke: { c: rd(c.pal.accent, t.bg, 3), w: Math.max(2, 0.6 * u) } });
    if (done) c.path(8 * u, y, 10 * u, 10 * u, thick([[2.4 * u, 5 * u], [4.4 * u, 7.4 * u], [7.8 * u, 2.8 * u]], Math.max(3, 1.1 * u), false), on(c, c.pal.accent2), `Tick ${i + 1}`);
    const tx = T(c, s, 22 * u, y, W - 30 * u, fz(c, 5.4 * u), t.ink, { face: t.hf, name: `Item ${i + 1}`, lines: 2 });
    vmid(tx, y + 5 * u);
    if (tx.y < y - 2 * u) tx.y = r2(y - 2 * u);
    hr(c, 22 * u, y + gap * 0.62, W - 30 * u, t.line, Math.max(2, 0.25 * u), `Item ${i + 1} line`);
  });
  T(c, k.brand, 8 * u, H - 18 * u, W - 16 * u, fz(c, 5.2 * u), t.mut, { face: t.bf, name: 'Brand', align: 'center', lines: 2 });
}

/** 7. Retro rainbow stripes band through the middle. */
export function s5BmStripes(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H;
  const t = th(c, k);
  const cols = [c.pal.accent, mix(c.pal.accent, c.pal.accent2, 0.5), c.pal.accent2, c.pal.deco];
  const sy = H * 0.42, sw = 12 * u;
  cols.forEach((col, i) => c.path(0, 0, W, H, pp([[0, sy + i * sw], [W, sy + i * sw - W * 0.6], [W, sy + (i + 1) * sw - W * 0.6], [0, sy + (i + 1) * sw]]), col, `Stripe ${i + 1}`));
  punch(c, t.bg, t.line, 8);
  vs(c, 9 * u, W - 18 * u, 18 * u, sy - W * 0.6 - 6 * u, [
    { s: k.quote, size: 10 * u, color: t.ink, face: lf(k, 'qf', F('shrikhand'), 400), name: 'Quote', lines: 6, lineH: 1.1 },
  ], { align: 'center', anchor: 'middle' });
  vs(c, 9 * u, W - 18 * u, sy + 4 * sw + 10 * u, H - 10 * u, [
    { s: k.author, size: fz(c, 5.4 * u), color: t.acc, face: t.lf, name: 'Author', lines: 2 },
    { s: k.sub, size: fz(c, 5.2 * u), color: t.mut, face: t.bf, name: 'Note', lines: 6, gap: 3 },
    { s: k.brand, size: fz(c, 5.4 * u), color: t.ink, face: t.hf, name: 'Brand', lines: 2, gap: 4 },
  ], { align: 'center', anchor: 'middle' });
}

/* ============================== BOOK COVERS ============================== */

/** Author line helper. */
const authF = (k: Copy, t: Th) => lf(k, 'af', t.lf, 700);

/** 1. Thriller: stacked condensed title, red crack slash, author on top. */
export function s5BkThriller(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H;
  const bg = c.pal.dark ? c.pal.bg : '#0d0d0f';
  c.bg({ t: 'radial', cx: 0.5, cy: 0.4, r: 0.9, stops: [{ o: 0, c: mix(bg, '#ffffff', 0.12) }, { o: 1, c: bg }] });
  const red = lab(k, 'red', c.pal.accent);
  const t = th(c, k, bg);
  T(c, k.author, 8 * u, 8 * u, W - 16 * u, 6 * u, '#ffffff', { face: authF(k, t), name: 'Author', align: 'center', lines: 1, upper: true, ls: 0.3 });
  c.path(W * 0.3, 0, W * 0.4, H, crackD(W * 0.4, H, c.r, 9, 0.03), red, 'Crack slash', { opacity: 0.85 });
  const words = (k.head ?? 'No Way Back').split(' ');
  const df = lf(k, 'df', F('anton'), 400);
  const y0 = 28 * u, lh = (H * 0.66 - y0) / words.length;
  words.forEach((w, i) => {
    const tx = c.text(w.toUpperCase(), { x: 6 * u, y: y0 + i * lh, w: W - 12 * u, size: lh * 1.05, face: df, color: i === words.length - 1 ? rd(red, mix(bg, '#ffffff', 0.12), 4.6) : '#ffffff', name: `Title ${i + 1}`, align: 'center', maxLines: 1, maxH: lh * 0.98, lineH: 0.95 });
    vmid(tx, y0 + i * lh + lh / 2);
  });
  vs(c, 10 * u, W - 20 * u, H * 0.72, H - 8 * u, [
    { s: k.quote, size: fz(c, 2.6 * u), color: rd('#d0d0d0', bg), face: t.bf, name: 'Blurb', lines: 3, italic: true },
    { s: k.kicker, size: fz(c, 2.4 * u), color: rd(red, bg), face: t.lf, name: 'Series', lines: 1, gap: 2 },
    { s: k.brand, size: fz(c, 2.2 * u), color: rd('#c8c8c8', bg), face: t.lf, name: 'Publisher', lines: 1, gap: 4 },
  ], { align: 'center', anchor: 'bottom' });
}

/** 2. Romance: soft gradient, botanical sprays, script title, heart line. */
export function s5BkRomance(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H;
  c.bg({ t: 'linear', angle: 180, stops: [{ o: 0, c: mix(c.pal.bg, '#ffffff', 0.3) }, { o: 1, c: c.pal.bg2 }] });
  const t = th(c, k);
  const lc = leafCols(c);
  spray(c, -2 * u, -2 * u, W * 0.55, Math.PI * 0.3, lc, { blooms: 3 });
  spray(c, W + 2 * u, H + 2 * u, W * 0.6, Math.PI * 1.3, lc, { blooms: 3, name: 'Botanical spray 2' });
  vs(c, 10 * u, W - 20 * u, H * 0.22, H * 0.74, [
    { s: k.kicker, size: fz(c, 2.6 * u), color: t.acc, face: t.lf, name: 'Series', lines: 1 },
    { s: k.head, size: 17 * u, color: t.ink, face: lf(k, 'df', sfc(c, k), 400), name: 'Title', lines: 3, gap: 2, lineH: 1.05 },
    (kk: number) => { const w = 40 * u * kk; return [c.rect(W / 2 - w / 2, 0, w, Math.max(3, 0.25 * u), t.acc, 'Heart line'), c.path(W / 2 - 2 * u, -2 * u, 4 * u, 3.6 * u, pp(heartPts(2 * u, 1.8 * u, 4 * u, 3.6 * u)), t.fill, 'Heart')]; },
    { s: k.sub, size: fz(c, 2.8 * u), color: rd(t.ink, c.pal.bg2), face: t.bf, name: 'Subtitle', lines: 3, gap: 2.4, italic: true },
  ], { align: 'center', anchor: 'middle' });
  const a = T(c, k.author, 10 * u, 0, W - 20 * u, 5 * u, t.ink, { face: lf(k, 'af', F('playfair-display', 700), 700), name: 'Author', align: 'center', lines: 1, upper: true, ls: 0.2 });
  a.y = r2(H - 16 * u - a.h);
}

/** 3. Fantasy: moon, castle on a crag, mountains, ornamental frame. */
export function s5BkFantasy(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H;
  const night = c.pal.dark ? c.pal.bg : '#1a1838';
  c.bg({ t: 'linear', angle: 180, stops: [{ o: 0, c: mix(night, '#000000', 0.3) }, { o: 1, c: mix(night, c.pal.accent, 0.3) }] });
  c.path(0, 0, W, H * 0.6, starField(W, H * 0.6, c.r, 90, 0.5 * u), withAlpha('#ffffff', 0.75), 'Stars');
  const gold = mix(c.pal.accent2, '#e7c77a', 0.5);
  const R = 18 * u;
  c.circle(W * 0.7, H * 0.44, R * 1.5, withAlpha(gold, 0.18), 'Moon glow');
  c.circle(W * 0.7, H * 0.44, R, mix(gold, '#ffffff', 0.4), 'Moon');
  const base = H * 0.78;
  c.path(0, H * 0.48, W, base - H * 0.48, ridgeD(W, base - H * 0.48, [0.7, 0.35, 0.55, 0.2, 0.5, 0.4, 0.75], base - H * 0.48), mix(night, '#000000', 0.15), 'Far mountains');
  const cw = W * 0.42, ch = H * 0.18, cx = W * 0.29, cy = H * 0.52;
  c.path(cx - cw * 0.1, cy + ch * 0.8, cw * 1.2, base - cy - ch * 0.8, pp([[0, base - cy - ch * 0.8], [cw * 0.2, 0], [cw, 0], [cw * 1.2, base - cy - ch * 0.8]]), mix(night, '#000000', 0.45), 'Crag');
  c.path(cx, cy, cw, ch, castleD(cw, ch), mix(night, '#000000', 0.45), 'Castle');
  c.path(cx, cy, cw, ch, castleWinD(cw, ch), gold, 'Castle windows');
  c.rect(0, base, W, H - base, mix(night, '#000000', 0.55), 'Foreground');
  outline(c, 5 * u, 5 * u, W - 10 * u, H - 10 * u, gold, Math.max(3, 0.25 * u), 'Frame');
  outline(c, 7 * u, 7 * u, W - 14 * u, H - 14 * u, gold, Math.max(2, 0.1 * u), 'Frame inner');
  for (const [x, y] of [[7, 7], [93, 7], [7, 143], [93, 143]] as const) c.path(x * u - 3 * u, y * u - 3 * u, 6 * u, 6 * u, pp([[3 * u, 0], [6 * u, 3 * u], [3 * u, 6 * u], [0, 3 * u]]), gold, 'Frame corner');
  const t = th(c, k, mix(night, '#000000', 0.3));
  vs(c, 12 * u, W - 24 * u, 14 * u, H * 0.3, [
    { s: k.kicker, size: fz(c, 2.4 * u), color: rd(gold, night), face: t.lf, name: 'Series', lines: 1 },
    { s: k.head, size: 11 * u, color: mix(gold, '#ffffff', 0.4), face: lf(k, 'df', F('cinzel', 900), 900), name: 'Title', lines: 2, gap: 1.6, lineH: 1.05 },
  ], { align: 'center', anchor: 'top' });
  const fg = mix(night, '#000000', 0.55);
  vs(c, 12 * u, W - 24 * u, base + 4 * u, H - 12 * u, [
    { s: k.sub, size: fz(c, 2.6 * u), color: rd('#cfc8e8', fg), face: t.bf, name: 'Subtitle', lines: 2, italic: true },
    { s: k.author, size: 5 * u, color: rd(gold, fg), face: lf(k, 'af', F('cinzel', 700), 700), name: 'Author', lines: 1, gap: 2 },
  ], { align: 'center', anchor: 'middle' });
}

/** 4. Sci-fi: star field, ringed planet, letterspaced title, horizon glow. */
export function s5BkSciFi(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H;
  const sp = '#05060d';
  c.bg(sp);
  c.path(0, 0, W, H, starField(W, H, c.r, 140, 0.45 * u), withAlpha('#ffffff', 0.8), 'Stars');
  const a = c.pal.accent, b = c.pal.accent2;
  c.ellipse(-W * 0.3, H * 0.78, W * 1.6, H * 0.6, { t: 'radial', cx: 0.5, cy: 0.5, r: 0.5, stops: [{ o: 0, c: withAlpha(a, 0.7) }, { o: 0.6, c: withAlpha(b, 0.25) }, { o: 1, c: withAlpha(b, 0) }] }, 'Horizon glow');
  c.ellipse(-W * 0.2, H * 0.84, W * 1.4, H * 0.5, mix(sp, a, 0.15), 'Planet surface');
  const s = W * 0.7;
  const [pl, ring] = planetD(s, -0.3);
  c.path(W * 0.55 - s / 2, H * 0.42 - s / 2, s, s, pl, { t: 'linear', angle: 135, stops: [{ o: 0, c: mix(b, '#ffffff', 0.3) }, { o: 1, c: mix(a, '#000000', 0.4) }] }, 'Planet');
  c.path(W * 0.55 - s / 2, H * 0.42 - s / 2, s, s, ring, withAlpha(mix(b, '#ffffff', 0.6), 0.75), 'Planet ring');
  const t = th(c, k, sp);
  vs(c, 10 * u, W - 20 * u, 10 * u, H * 0.26, [
    { s: k.author, size: 4.4 * u, color: '#ffffff', face: lf(k, 'af', F('orbitron', 500), 500), name: 'Author', lines: 1, ls: 0.4 },
    { s: k.kicker, size: fz(c, 2.2 * u), color: rd(mix(b, '#ffffff', 0.4), sp), face: t.lf, name: 'Series', lines: 1, gap: 1.6 },
  ], { align: 'center', anchor: 'top' });
  vs(c, 8 * u, W - 16 * u, H * 0.68, H - 10 * u, [
    { s: k.head, size: 12 * u, color: '#ffffff', face: lf(k, 'df', F('orbitron', 900), 900), name: 'Title', lines: 2, upper: true, ls: 0.12, lineH: 1.05 },
    { s: k.sub, size: fz(c, 2.6 * u), color: rd('#c9d2ff', mix(sp, a, 0.15)), face: t.bf, name: 'Subtitle', lines: 2, gap: 2 },
  ], { align: 'center', anchor: 'middle' });
}

/** 5. Mystery: keyhole-shaped photo window on a dark field, serif title. */
export function s5BkMystery(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H;
  const bg = c.pal.dark ? c.pal.bg : mix(c.pal.accent, '#0b0b0b', 0.75);
  c.bg(bg);
  c.rect(0, 0, W, H, { t: 'pattern', id: 'diagonal', c1: withAlpha('#ffffff', 0.04), c2: '#00000000', scale: 4 }, 'Texture');
  const kw = W * 0.46, kh = H * 0.52, kx = W / 2 - kw / 2, ky = H * 0.2;
  const kd = keyholeD(kw, kh);
  const mask = keyholeD(1, 1).replace(/(-?\d+(?:\.\d+)?)/g, (m) => String(Math.round(Number(m) * 1000) / 1000));
  c.path(kx - 1.5 * u, ky - 1.5 * u, kw + 3 * u, kh + 3 * u, keyholeD(kw + 3 * u, kh + 3 * u), mix(c.pal.accent2, '#d8b45a', 0.4), 'Keyhole rim');
  frame(c, kx, ky, kw, kh, mask, hintAt(k, 0) ?? 'night', { name: 'Keyhole photo' });
  void kd;
  const t = th(c, k, bg);
  T(c, k.author, 8 * u, 8 * u, W - 16 * u, 4.6 * u, '#ffffff', { face: authF(k, t), name: 'Author', align: 'center', lines: 1, upper: true, ls: 0.25 });
  vs(c, 8 * u, W - 16 * u, ky + kh + 5 * u, H - 8 * u, [
    { s: k.head, size: 10 * u, color: '#ffffff', face: lf(k, 'df', F('playfair-display', 900), 900), name: 'Title', lines: 2, lineH: 1.05 },
    { s: k.sub, size: fz(c, 2.6 * u), color: rd(mix(c.pal.accent2, '#ffffff', 0.4), bg), face: t.bf, name: 'Subtitle', lines: 2, gap: 2, italic: true },
    { s: k.brand, size: fz(c, 2.2 * u), color: rd('#a8a8a8', bg), face: t.lf, name: 'Publisher', lines: 1, gap: 3 },
  ], { align: 'center', anchor: 'middle' });
}

/** 6. Business / self-help: Swiss grid, giant numeral, colour block, bold claim. */
export function s5BkBusiness(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H;
  const t = th(c, k);
  for (let i = 1; i < 4; i++) vr(c, (W * i) / 4, 0, H, mix(t.ink, t.bg, 0.9), Math.max(2, 0.1 * u), `Grid ${i}`);
  const bh = H * 0.42;
  c.rect(0, H - bh, W, bh, c.pal.accent, 'Colour block');
  const big = c.text(lab(k, 'big', '7'), { x: 4 * u, y: H * 0.08, w: W * 0.7, size: H * 0.45, face: lf(k, 'nf', F('archivo-black'), 400), color: rd(c.pal.accent2, t.bg, 3), name: 'Numeral', maxLines: 1, maxH: H * 0.5, lineH: 0.9 });
  c.overlapOk.add(big.id);
  T(c, k.author, W * 0.52, 8 * u, W * 0.48 - 8 * u, 3.4 * u, t.ink, { face: authF(k, t), name: 'Author', align: 'right', lines: 2 });
  const ink = on(c, c.pal.accent), ta = th(c, k, c.pal.accent);
  vs(c, 8 * u, W - 16 * u, H - bh + 7 * u, H - 8 * u, [
    { s: k.head, size: 10 * u, color: ink, face: lf(k, 'df', ta.hf, 700), name: 'Title', lines: 3, lineH: 1.02 },
    { s: k.sub, size: fz(c, 3 * u), color: ink, face: ta.bf, name: 'Subtitle', lines: 3, gap: 2.4 },
    { s: k.brand, size: fz(c, 2.2 * u), color: ink, face: ta.lf, name: 'Publisher', lines: 1, gap: 4 },
  ], { anchor: 'top' });
}

/** 7. Kids picture book: hills, sun, clouds, bubbly title, illustrator credit. */
export function s5BkKids(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H;
  const sky = mix(c.pal.deco, '#ffffff', 0.4);
  c.bg(sky);
  const [r1, r2_] = sunRays(36 * u, 14, 0.3, 0.5);
  c.path(W * 0.62, H * 0.08, 36 * u, 36 * u, r1, '#ffc93c', 'Sun rays');
  c.path(W * 0.62, H * 0.08, 36 * u, 36 * u, r2_, '#ffb000', 'Sun');
  c.path(6 * u, H * 0.36, 34 * u, 14 * u, cloudPuff(34 * u, 14 * u), '#ffffff', 'Cloud 1');
  c.path(W * 0.58, H * 0.42, 28 * u, 11 * u, cloudPuff(28 * u, 11 * u), '#ffffff', 'Cloud 2');
  c.path(0, H * 0.62, W, H * 0.38, hillsD(W, H * 0.38, 0.3, 0.5), mix(c.pal.accent2, '#7cc26b', 0.4), 'Hill back');
  c.path(0, H * 0.72, W, H * 0.28, hillsD(W, H * 0.28, 1.8, 0.4), mix(c.pal.accent2, '#3f9e57', 0.5), 'Hill front');
  // little house
  const hx = W * 0.62, hy = H * 0.66, hw = 22 * u, hh = 16 * u;
  c.path(hx, hy - hh * 0.7, hw, hh * 0.7, pp([[0, hh * 0.7], [hw / 2, 0], [hw, hh * 0.7]]), c.pal.accent, 'Roof');
  c.rect(hx + hw * 0.1, hy, hw * 0.8, hh, '#fff5e1', 'House');
  c.rect(hx + hw * 0.42, hy + hh * 0.45, hw * 0.18, hh * 0.55, mix(c.pal.accent, '#000000', 0.2), 'Door');
  const t = th(c, k, sky);
  const tt = c.text(k.head ?? '', { x: 8 * u, y: 10 * u, w: W * 0.62, size: 13 * u, face: lf(k, 'df', F('luckiest-guy'), 400), color: rd(c.pal.accent, sky, 3), name: 'Title', maxLines: 3, maxH: H * 0.3, lineH: 1.05, extra: { stroke: { c: '#ffffff', w: Math.max(4, 0.5 * u) } } });
  const fg = mix(c.pal.accent2, '#3f9e57', 0.5);
  T(c, k.sub, 8 * u, tt.y + tt.h + 2 * u, W * 0.55, fz(c, 3 * u), t.ink, { face: t.bf, name: 'Subtitle', lines: 3 });
  vs(c, 8 * u, W - 16 * u, H - 22 * u, H - 7 * u, [
    { s: k.author, size: 4.6 * u, color: on(c, fg), face: lf(k, 'af', F('fredoka', 700), 700), name: 'Author', lines: 1 },
    { s: lab(k, 'ill', ''), size: fz(c, 2.4 * u), color: on(c, fg), face: t.bf, name: 'Illustrator', lines: 1, gap: 0.8 },
  ], { align: 'left', anchor: 'bottom' });
}

/** 8. Cookbook: round plate photo, title band, ingredient chips. */
export function s5BkCookbook(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H;
  const t = th(c, k);
  c.rect(0, 0, W, H, { t: 'pattern', id: 'checker', c1: withAlpha(c.pal.accent, 0.08), c2: '#00000000', scale: 6 }, 'Tablecloth');
  const R = W * 0.36, cx = W / 2, cy = H * 0.36;
  c.circle(cx, cy, R * 1.12, '#ffffff', 'Plate', { shadow: { c: withAlpha('#000000', 0.18), x: 0, y: 1 * u, blur: 3 * u } });
  c.circle(cx, cy, R * 1.04, 'transparent', 'Plate rim', { stroke: { c: mix(c.pal.accent, '#ffffff', 0.7), w: Math.max(3, 0.3 * u) } });
  frame(c, cx - R, cy - R, 2 * R, 2 * R, 'circle', hintAt(k, 0) ?? 'food', { name: 'Dish photo' });
  const by = H * 0.66, bh = H * 0.24;
  c.rect(0, by, W, bh, c.pal.accent, 'Title band');
  const ink = on(c, c.pal.accent), ta = th(c, k, c.pal.accent);
  vs(c, 8 * u, W - 16 * u, by + 3 * u, by + bh - 3 * u, [
    { s: k.kicker, size: fz(c, 2.6 * u), color: ink, face: ta.lf, name: 'Series', lines: 1 },
    { s: k.head, size: 11 * u, color: ink, face: lf(k, 'df', ta.hf, 700), name: 'Title', lines: 2, gap: 1, lineH: 1.02 },
  ], { align: 'center', anchor: 'middle' });
  vs(c, 8 * u, W - 16 * u, by + bh + 3 * u, H - 4 * u, [
    { s: k.sub, size: fz(c, 2.8 * u), color: t.mut, face: t.bf, name: 'Subtitle', lines: 2 },
    { s: k.author, size: 4.2 * u, color: t.ink, face: authF(k, t), name: 'Author', lines: 1, gap: 1.4 },
  ], { align: 'center', anchor: 'middle' });
}

/** 9. Memoir: full-bleed duotone photo, big author name, slim title. */
export function s5BkMemoir(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H;
  const a = c.pal.accent;
  c.bg(mix(a, '#000000', 0.5));
  const ph = c.photoBg(0, 0, W, H, hintAt(k, 0) ?? 'nature', { filters: { grayscale: true } } as never);
  if (ph) c.rect(0, 0, W, H, a, 'Duotone colour', { blend: 'multiply' } as never);
  c.rect(0, H * 0.6, W, H * 0.4, { t: 'linear', angle: 180, stops: [{ o: 0, c: withAlpha('#000000', 0) }, { o: 1, c: withAlpha('#000000', 0.75) }] }, 'Shade');
  c.rect(0, 0, W, H * 0.3, { t: 'linear', angle: 0, stops: [{ o: 0, c: withAlpha('#000000', 0) }, { o: 1, c: withAlpha('#000000', 0.55) }] }, 'Top shade');
  const dk = '#141414';
  const t = th(c, k, dk);
  const au = T(c, k.author, 8 * u, 8 * u, W - 16 * u, 9 * u, '#ffffff', { face: lf(k, 'af', F('bodoni-moda', 700), 700), name: 'Author', align: 'left', lines: 2, lineH: 1 });
  void au;
  vs(c, 8 * u, W - 16 * u, H * 0.7, H - 9 * u, [
    { s: k.kicker, size: fz(c, 2.4 * u), color: '#ffffff', face: t.lf, name: 'Series', lines: 1 },
    { s: k.head, size: 8 * u, color: '#ffffff', face: lf(k, 'df', F('bodoni-moda', 400, { italic: true }), 400), name: 'Title', lines: 2, gap: 1.2, italic: true, lineH: 1.05 },
    { s: k.sub, size: fz(c, 2.6 * u), color: '#ffffff', face: t.bf, name: 'Subtitle', lines: 2, gap: 1.6 },
  ], { anchor: 'bottom' });
}

/** 10. Literary: paper tone, large circle + offset blocks, small serif title. */
export function s5BkLiterary(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H;
  const paper = mix(c.pal.bg, '#f3eee4', c.pal.dark ? 0 : 0.5);
  c.bg(c.pal.dark ? c.pal.bg : paper);
  const bg = c.pal.dark ? c.pal.bg : paper;
  const t = th(c, k, bg);
  const kind = lab(k, 'shape', 'circle');
  const a = c.pal.accent, b = c.pal.accent2;
  c.rect(0, 0, W, H, { t: 'pattern', id: 'dots', c1: withAlpha(t.ink, 0.05), c2: '#00000000', scale: 1.2 }, 'Paper grain');
  outline(c, 5 * u, 5 * u, W - 10 * u, H - 10 * u, mix(t.ink, bg, 0.6), Math.max(2, 0.12 * u), 'Frame');
  if (kind === 'circle') {
    c.circle(W * 0.5, H * 0.38, W * 0.4, a, 'Big circle');
    c.rect(W * 0.1, H * 0.38, W * 0.8, H * 0.2, withAlpha(b, 0.85), 'Horizon block', { blend: 'multiply' } as never);
  } else if (kind === 'arch') {
    c.path(W * 0.2, H * 0.18, W * 0.6, H * 0.46, pp([[0, H * 0.46], [0, W * 0.3], ...ellPts(W * 0.3, W * 0.3, W * 0.3, W * 0.3, 0, 32, Math.PI, Math.PI * 2).slice(1), [W * 0.6, H * 0.46]]), a, 'Arch');
    c.circle(W * 0.5, H * 0.34, W * 0.08, b, 'Arch sun');
  } else {
    for (let i = 0; i < 5; i++) c.rect(W * (0.14 + i * 0.03), H * (0.16 + i * 0.09), W * (0.5 - i * 0.04), H * 0.07, i % 2 ? a : b, `Bar ${i + 1}`, { opacity: 0.9 });
  }
  vs(c, 10 * u, W - 20 * u, H * 0.68, H - 10 * u, [
    { s: k.head, size: 10 * u, color: t.ink, face: lf(k, 'df', F('eb-garamond', 500), 500), name: 'Title', lines: 2, lineH: 1.05 },
    { s: k.kicker, size: fz(c, 2.4 * u), color: t.mut, face: F('eb-garamond', 400, { italic: true }), name: 'Series', lines: 1, gap: 1.4, italic: true },
    (kk: number) => c.rect(W / 2 - 6 * u * kk, 0, 12 * u * kk, Math.max(3, 0.2 * u), t.ink, 'Rule'),
    { s: k.author, size: 3.6 * u, color: t.ink, face: lf(k, 'af', F('eb-garamond', 700), 700), name: 'Author', lines: 1, gap: 2, upper: true, ls: 0.2 },
  ], { align: 'center', anchor: 'middle' });
}

export type { Th };
void [rrect, hole, disc, starPts, dark, blobD, waveTop, star, scallopDisc, L, box];
