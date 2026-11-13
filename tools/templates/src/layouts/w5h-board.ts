/**
 * W5-H mood boards (16:9 / A4 landscape) and storyboards (A4 landscape). Photo slots are drop-in frames.
 * Mood board copy: kicker, head, sub, note, labels.photos (themes), labels.colors ("#hex|Name;…"),
 * labels.words ("a;b;c"), labels.fonts ("Display|Body").
 * Storyboard copy: head (project), sub, labels.scene, labels.by, items ("Shot title|action|camera|time").
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { th, T, vs, box, hr, sp, lab, on, mix, frame, vmid, r2, faceOf, contrast, type Th } from './w5h-kit.ts';
import type { Face } from '../fonts.ts';

const L = (s?: string) => sp(s, ';').filter(Boolean).map((x) => sp(x));
const phs = (k: Copy) => sp(lab(k, 'photos'), ',').filter(Boolean);
const hint = (k: Copy, i: number) => { const l = phs(k); return l.length ? l[i % l.length] : undefined; };
const cols = (k: Copy) => L(lab(k, 'colors'));
const fnt = (k: Copy, t: Th): [Face, Face, string, string] => {
  const [a, b] = sp(lab(k, 'fonts'));
  return [a ? faceOf(a.toLowerCase().replace(/ /g, '-'), 700) : t.hf, b ? faceOf(b.toLowerCase().replace(/ /g, '-'), 400) : t.bf, a ?? 'Display', b ?? 'Body'];
};

function title(c: Ctx, k: Copy, t: Th, x: number, y: number, w: number, y1: number, align: 'left' | 'center' = 'left', size = 5) {
  const u = c.u;
  return vs(c, x, w, y, y1, [
    { s: k.kicker ?? 'Mood board', size: 2.2 * u, color: t.acc, face: t.lf, name: 'Kicker', lines: 1 },
    { s: k.head, size: size * u, color: t.ink, face: t.hf, name: 'Title', lines: 3, gap: 0.8 },
    { s: k.sub, size: 2.3 * u, color: t.mut, face: t.bf, name: 'Subtitle', lines: 3, gap: 1 },
  ], { align, anchor: 'top' }).bottom;
}
function swatchRow(c: Ctx, k: Copy, t: Th, x: number, y: number, w: number, o: { shape?: 'circle' | 'rect' | 'bar' | 'list'; labels?: boolean; h?: number } = {}) {
  const u = c.u, cs = cols(k), n = cs.length;
  if (!n) return y;
  const edge = (hex: string) => (contrast(hex, t.bg) < 1.3 ? { stroke: { c: t.line, w: 0.15 * u } } : {});
  if (o.shape === 'list') {
    const cn = 2, cw = (w - 2 * u) / cn, rh = 4.6 * u, d = 3.4 * u;
    cs.forEach(([hex, name], i) => {
      const xx = x + (i % cn) * (cw + 2 * u), yy = y + Math.floor(i / cn) * rh;
      c.circle(xx + d / 2, yy + d / 2, d / 2, hex!, `Swatch ${i + 1}`, edge(hex!));
      vmid(T(c, `${name}  ${hex!.toUpperCase()}`, xx + d + 1 * u, 0, cw - d - 1 * u, 1.6 * u, t.ink, { name: `Swatch ${i + 1} label`, lines: 1 }), yy + d / 2);
    });
    return y + Math.ceil(n / cn) * rh;
  }
  const gap = 1.2 * u, sw = (w - gap * (n - 1)) / n;
  const sh = o.h ?? (o.shape === 'circle' ? sw : sw * 0.8);
  cs.forEach(([hex, name], i) => {
    const xx = x + i * (sw + gap);
    if (o.shape === 'circle') { const d = Math.min(sw, sh); c.circle(xx + sw / 2, y + d / 2, d / 2, hex!, `Swatch ${i + 1}`, edge(hex!)); }
    else box(c, xx, y, sw, sh, hex!, `Swatch ${i + 1}`, o.shape === 'bar' ? 0 : 0.8 * u, edge(hex!));
    if (o.labels !== false) {
      const a = T(c, name, xx, y + sh + 0.8 * u, sw, 1.7 * u, t.ink, { name: `Swatch ${i + 1} name`, lines: 2, align: 'center', face: { ...t.bf, weight: 700 } });
      T(c, hex!.toUpperCase(), xx, a.y + a.h + 0.2 * u, sw, 1.5 * u, t.mut, { name: `Swatch ${i + 1} hex`, lines: 2, align: 'center' });
    }
  });
  return y + sh + (o.labels !== false ? 7 * u : 0);
}
function words(c: Ctx, k: Copy, t: Th, x: number, y: number, w: number, size = 2.3) {
  const u = c.u, ws = sp(lab(k, 'words'), ';').filter(Boolean);
  let xx = x, yy = y;
  const h = size * u * 2.1;
  ws.forEach((s, i) => {
    const tt = T(c, s, 0, 0, w, size * u, t.ink, { name: `Keyword ${i + 1}`, lines: 1, face: t.lf });
    c.hug(tt, 1);
    const pw = tt.w + 2.4 * u;
    if (xx + pw > x + w) { xx = x; yy += h + 1 * u; }
    c.drop(tt);
    box(c, xx, yy, pw, h, { t: 'none' } as never, `Keyword ${i + 1} pill`, h / 2, { stroke: { c: t.fill, w: Math.max(2, 0.18 * u) } });
    c.front(tt);
    tt.x = r2(xx + 1.2 * u); vmid(tt, yy + h / 2);
    xx += pw + 1 * u;
  });
  return yy + h;
}
function typeSpec(c: Ctx, k: Copy, t: Th, x: number, y: number, w: number) {
  const u = c.u, [hf, bf, hn, bn] = fnt(k, t);
  const a = T(c, 'Aa', x, y, w * 0.4, 9 * u, t.ink, { name: 'Type sample', face: hf, lines: 1 });
  T(c, hn, x + w * 0.42, y + 1 * u, w * 0.58, 2.6 * u, t.ink, { name: 'Display font name', face: hf, lines: 1 });
  T(c, bn, x + w * 0.42, y + 5 * u, w * 0.58, 2.3 * u, t.mut, { name: 'Body font name', face: bf, lines: 1 });
  return a.y + a.h;
}

/* 1. asymmetric grid */
export function h5MbGrid(c: Ctx, k: Copy) {
  const u = c.u, M = 4 * u, t = th(c, k), g = 1.2 * u;
  const gw = c.W * 0.64, gx = M, gy = M, gh = c.H - 2 * M;
  const c1 = gw * 0.5, c2 = gw - c1 - g;
  frame(c, gx, gy, c1, gh * 0.62, 'rect', hint(k, 0), { name: 'Photo 1' });
  frame(c, gx, gy + gh * 0.62 + g, c1 * 0.5 - g / 2, gh * 0.38 - g, 'rect', hint(k, 1), { name: 'Photo 2' });
  frame(c, gx + c1 * 0.5 + g / 2, gy + gh * 0.62 + g, c1 * 0.5 - g / 2, gh * 0.38 - g, 'rect', hint(k, 2), { name: 'Photo 3' });
  frame(c, gx + c1 + g, gy, c2, gh * 0.4, 'rect', hint(k, 3), { name: 'Photo 4' });
  frame(c, gx + c1 + g, gy + gh * 0.4 + g, c2, gh * 0.6 - g, 'rect', hint(k, 4), { name: 'Photo 5' });
  const x = gx + gw + 4 * u, w = c.W - x - M;
  let y = title(c, k, t, x, M + 1 * u, w, c.H * 0.42, 'left', 4.4) + 3 * u;
  y = swatchRow(c, k, t, x, y, w, { shape: 'list' }) + 2 * u;
  y = typeSpec(c, k, t, x, y, w) + 2 * u;
  words(c, k, t, x, y, w);
}
/* 2. scattered polaroids */
export function h5MbScatter(c: Ctx, k: Copy) {
  const u = c.u, M = 5 * u, t = th(c, k);
  c.rect(0, 0, c.W, c.H, { t: 'pattern', id: lab(k, 'bgp', 'dots'), c1: mix(t.ink, t.bg, 0.88), c2: t.bg, scale: Math.round(c.u / 6 * 100) / 100 }, 'Board texture');
  const pos: [number, number, number, number][] = [[0.17, 0.32, 0.22, -5], [0.4, 0.27, 0.2, 4], [0.63, 0.3, 0.21, -3], [0.27, 0.68, 0.2, 3], [0.52, 0.7, 0.22, -4]];
  pos.forEach(([px, py, pw, rot], i) => {
    const w = c.W * pw, fw = w * 0.88, fh = fw * 0.82, h = fh + w * 0.2;
    const cx = c.W * px, cy = c.H * py;
    c.rect(cx - w / 2, cy - h / 2, w, h, '#ffffff', 'Polaroid', { rot, shadow: { c: 'rgba(15,23,42,0.2)', x: 0, y: 0.5 * u, blur: 1.8 * u } });
    const a = (rot * Math.PI) / 180, oy = -h / 2 + w * 0.06 + fh / 2;
    const fx = cx - Math.sin(a) * oy * -1 * 0 - oy * Math.sin(a), fy = cy + oy * Math.cos(a);
    frame(c, fx - fw / 2, fy - fh / 2, fw, fh, 'rect', hint(k, i), { name: `Photo ${i + 1}`, rot });
    c.rect(cx - w * 0.18, cy - h / 2 - 1.2 * u, w * 0.36, 2.6 * u, mix(c.pal.accent2, '#ffffff', 0.35) + 'cc', 'Tape', { rot: rot * 2 });
  });
  const x = c.W * 0.76, w = c.W - x - M;
  const ti = vs(c, x, w, M + 2 * u, c.H * 0.55, [
    { s: k.kicker ?? 'Mood board', size: 2.2 * u, color: t.acc, face: t.lf, name: 'Kicker', lines: 1 },
    { s: k.head, size: 5 * u, color: t.ink, face: lab(k, 'nf') ? t.nf : t.hf, name: 'Title', lines: 4, gap: 0.8 },
    { s: k.sub, size: 2.3 * u, color: t.mut, face: t.bf, name: 'Subtitle', lines: 4, gap: 1 },
  ], { anchor: 'top' }).bottom;
  const y = words(c, k, t, x, ti + 3 * u, w) + 3 * u;
  const cs = cols(k);
  cs.forEach(([hex], i) => c.circle(x + 2.6 * u + (i % 3) * 6.6 * u, y + 2.6 * u + Math.floor(i / 3) * 6.6 * u, 2.6 * u, hex!, `Swatch ${i + 1}`, { stroke: { c: '#ffffff', w: 0.4 * u } }));
  if (k.note) T(c, k.note, M, c.H - M - 3 * u, c.W * 0.6, 2.4 * u, t.mut, { name: 'Note', lines: 1, face: faceOf('caveat', 700) });
}
/* 3. magazine hero */
export function h5MbMagazine(c: Ctx, k: Copy) {
  const u = c.u, M = 4 * u, t = th(c, k), g = 1.2 * u;
  const hw = c.W * 0.5;
  frame(c, 0, 0, hw, c.H, 'rect', hint(k, 0), { name: 'Hero photo' });
  const cs = cols(k), bw = 4 * u;
  cs.forEach(([hex], i) => box(c, hw, (c.H / cs.length) * i, bw, c.H / cs.length + 0.5, hex!, `Swatch bar ${i + 1}`));
  const x = hw + bw + 4 * u, w = c.W - x - M;
  const ph = c.H * 0.36;
  frame(c, x, M, (w - g) * 0.55, ph, 'rect', hint(k, 1), { name: 'Photo 2' });
  frame(c, x + (w - g) * 0.55 + g, M, (w - g) * 0.45, ph, 'rect', hint(k, 2), { name: 'Photo 3' });
  const y = title(c, k, t, x, M + ph + 4 * u, w, c.H * 0.78, 'left', 5.6) + 3 * u;
  const yy = words(c, k, t, x, y, w);
  const ns = T(c, cs.map(([h, n]) => `${n} ${h!.toUpperCase()}`).join('   ·   '), x, Math.max(yy + 3 * u, c.H - M - 6 * u), w, 2.2 * u, t.mut, { name: 'Colour list', lines: 2 });
  void ns;
}
/* 4. brand board */
export function h5MbBrand(c: Ctx, k: Copy) {
  const u = c.u, M = 5 * u, t = th(c, k), g = 2 * u;
  const W = c.W - 2 * M;
  const ty = title(c, k, t, M, M, W * 0.55, M + 22 * u, 'left', 4.6);
  const [hf, bf, hn, bn] = fnt(k, t);
  const lx = M + W * 0.62, lw = W * 0.38;
  box(c, lx, M, lw, 20 * u, t.fill, 'Logo panel', 1.2 * u);
  vmid(T(c, lab(k, 'brand', k.head ?? ''), lx + 2 * u, 0, lw - 4 * u, 5 * u, t.onFill, { name: 'Logo wordmark', face: hf, lines: 1, align: 'center' }), M + 10 * u);
  const y0 = Math.max(ty, M + 20 * u) + 4 * u;
  const pw = (W - 2 * g) / 3, ph = (c.H - M - y0) * 0.5;
  for (let i = 0; i < 3; i++) frame(c, M + i * (pw + g), y0, pw, ph, i === 1 ? 'arch' : 'rounded', hint(k, i), { name: `Photo ${i + 1}` });
  const y1 = y0 + ph + 3 * u;
  swatchRow(c, k, t, M, y1, pw, { shape: 'list' });
  const tx = M + pw + g;
  T(c, hn, tx, y1, pw, 4 * u, t.ink, { name: 'Heading sample', face: hf, lines: 1 });
  T(c, `${bn} — ${lab(k, 'sample', 'Clear, warm and easy to read at every size.')}`, tx, y1 + 6 * u, pw, 2.3 * u, t.mut, { name: 'Body sample', face: bf, lines: 3 });
  words(c, k, t, M + 2 * (pw + g), y1, pw);
}
/* 5. arches */
export function h5MbArch(c: Ctx, k: Copy) {
  const u = c.u, M = 5 * u, t = th(c, k);
  c.bg(c.pal.bg2);
  const t2 = th(c, k, c.pal.bg2);
  const ty = title(c, k, t2, M, M, c.W - 2 * M, M + 18 * u, 'center', 4.6) + 3 * u;
  const n = 4, g = 2.4 * u, aw = (c.W - 2 * M - g * (n - 1)) / n, ah = Math.min(aw * 1.4, c.H - ty - M - 16 * u);
  for (let i = 0; i < n; i++) frame(c, M + i * (aw + g), ty, aw, ah, i % 2 ? 'arch' : 'rounded', hint(k, i), { name: `Photo ${i + 1}` });
  const y = ty + ah + 3 * u;
  const ys = swatchRow(c, k, t2, c.W * 0.3, y, c.W * 0.4, { shape: 'circle', labels: false, h: 5 * u });
  words(c, k, t2, M, ys + 2 * u, c.W - 2 * M, 2.2);
}
/* 6. circles cluster */
export function h5MbCircles(c: Ctx, k: Copy) {
  const u = c.u, M = 5 * u, t = th(c, k);
  const R = c.H * 0.2;
  const P: [number, number, number][] = [[0.3, 0.36, 1.1], [0.52, 0.3, 0.8], [0.45, 0.66, 0.95], [0.22, 0.74, 0.7], [0.66, 0.6, 0.75]];
  P.forEach(([px, py, s], i) => frame(c, c.W * px - R * s, c.H * py - R * s, 2 * R * s, 2 * R * s, 'circle', hint(k, i), { name: `Photo ${i + 1}` }));
  cols(k).forEach(([hex], i) => c.circle(c.W * (0.08 + 0.06 * (i % 2)), c.H * (0.2 + i * 0.14), 2.6 * u + (i % 2) * 1.2 * u, hex!, `Swatch ${i + 1}`));
  const x = c.W * 0.77, w = c.W - x - M;
  const y = title(c, k, t, x, M + 2 * u, w, c.H * 0.55, 'left', 4.4) + 3 * u;
  const y2 = words(c, k, t, x, y, w, 2.2) + 3 * u;
  typeSpec(c, k, t, x, Math.min(y2, c.H - M - 10 * u), w);
}

/* ---------------- storyboards ---------------- */
function sbHead(c: Ctx, k: Copy, t: Th, M: number) {
  const u = c.u;
  T(c, k.head, M, M, c.W * 0.55, 3 * u, t.ink, { name: 'Project title', face: t.hf, lines: 1 });
  T(c, [lab(k, 'scene'), lab(k, 'by')].filter(Boolean).join('   ·   '), c.W * 0.45, M + 0.6 * u, c.W * 0.55 - M, 1.5 * u, t.mut, { name: 'Scene info', lines: 1, align: 'right' });
  hr(c, M, M + 4.6 * u, c.W - 2 * M, t.ink, 0.15 * u, 'Header rule');
  return M + 7 * u;
}
function shotNo(c: Ctx, t: Th, x: number, y: number, i: number) {
  const u = c.u;
  const tt = T(c, `SHOT ${String(i + 1).padStart(2, '0')}`, x + 0.8 * u, y, 14 * u, 1.3 * u, t.onFill, { name: 'Shot number', face: t.lf, lines: 1 });
  c.hug(tt, 1);
  const b = box(c, x, y - 0.4 * u, tt.w + 1.6 * u, tt.h + 0.8 * u, t.fill, 'Shot tag', 0.4 * u);
  c.front(tt);
  void b;
}
export function h5SbGrid(c: Ctx, k: Copy) {
  const u = c.u, M = 5 * u, t = th(c, k);
  const y0 = sbHead(c, k, t, M);
  const sh = (k.items ?? []).map((s) => sp(s));
  const colsN = 3, rows = 2, g = 3 * u, cw = (c.W - 2 * M - g * (colsN - 1)) / colsN;
  const rh = (c.H - y0 - M - g) / rows, fh = Math.min(cw * 9 / 16, rh * 0.62);
  sh.slice(0, 6).forEach(([tt, act, cam, time], i) => {
    const x = M + (i % colsN) * (cw + g), y = y0 + Math.floor(i / colsN) * (rh + g);
    frame(c, x, y, cw, fh, 'rect', lab(k, 'photo') ? hint({ labels: { photos: lab(k, 'photo') } } as Copy, i) : 'none', { name: `Frame ${i + 1}`, stroke: { c: t.ink, w: 0.15 * u } });
    shotNo(c, t, x + 1 * u, y + 1 * u, i);
    const a = T(c, tt, x, y + fh + 1 * u, cw * 0.72, 1.7 * u, t.ink, { name: `Shot ${i + 1} title`, face: t.hf, lines: 1 });
    T(c, time, x + cw * 0.72, y + fh + 1.2 * u, cw * 0.28, 1.4 * u, t.acc, { name: `Shot ${i + 1} time`, face: t.lf, lines: 1, align: 'right' });
    const b = T(c, act, x, a.y + a.h + 0.5 * u, cw, 1.45 * u, t.ink, { name: `Shot ${i + 1} action`, lines: 2 });
    T(c, cam, x, b.y + b.h + 0.4 * u, cw, 1.35 * u, t.mut, { name: `Shot ${i + 1} camera`, lines: 1, italic: true });
  });
}
export function h5SbStrip(c: Ctx, k: Copy) {
  const u = c.u, M = 5 * u, t = th(c, k);
  c.bg(c.pal.bg2);
  const t2 = th(c, k, c.pal.bg2);
  const y0 = sbHead(c, k, t2, M) + 1 * u;
  const sh = (k.items ?? []).map((s) => sp(s)).slice(0, 3);
  const g = 3 * u, cw = (c.W - 2 * M - 2 * g) / 3, fh = cw * 9 / 16;
  sh.forEach(([tt, act, cam, time], i) => {
    const x = M + i * (cw + g);
    box(c, x - 1 * u, y0 - 1 * u, cw + 2 * u, c.H - y0 - M + 1 * u, c.pal.surface, 'Panel card', 1 * u);
    frame(c, x, y0, cw, fh, 'rect', 'none', { name: `Frame ${i + 1}` });
    shotNo(c, t, x + 1 * u, y0 + 1 * u, i);
    const ts = th(c, k, c.pal.surface);
    const a = T(c, tt, x + 1 * u, y0 + fh + 2 * u, cw - 2 * u, 2.2 * u, ts.ink, { name: `Shot ${i + 1} title`, face: t.hf, lines: 1 });
    const rows: [string, string | undefined][] = [[lab(k, 'actLbl', 'Action'), act], [lab(k, 'camLbl', 'Camera'), cam], [lab(k, 'timeLbl', 'Duration'), time]];
    let yy = a.y + a.h + 1.6 * u;
    rows.forEach(([l, v], j) => {
      T(c, l, x + 1 * u, yy, cw - 2 * u, 1.3 * u, ts.acc, { name: `Shot ${i + 1} label ${j + 1}`, face: t.lf, lines: 1 });
      const vt = T(c, v, x + 1 * u, yy + 2.2 * u, cw - 2 * u, 1.55 * u, ts.ink, { name: `Shot ${i + 1} value ${j + 1}`, lines: 3 });
      yy = vt.y + vt.h + 1.4 * u;
      hr(c, x + 1 * u, yy - 0.7 * u, cw - 2 * u, ts.line, 0.08 * u, 'Note rule');
    });
    T(c, lab(k, 'notesLbl', 'Notes'), x + 1 * u, yy + 0.6 * u, cw - 2 * u, 1.3 * u, ts.acc, { name: `Shot ${i + 1} notes label`, face: t.lf, lines: 1 });
    for (let ly = yy + 6 * u; ly < c.H - M - 2 * u; ly += 3.6 * u) hr(c, x + 1 * u, ly, cw - 2 * u, ts.line, 0.08 * u, 'Writing line');
  });
}
export function h5SbList(c: Ctx, k: Copy) {
  const u = c.u, M = 5 * u, t = th(c, k);
  const y0 = sbHead(c, k, t, M);
  const sh = (k.items ?? []).map((s) => sp(s)).slice(0, 4);
  const hh = 3.4 * u, rh = (c.H - y0 - M - hh) / sh.length, fw = Math.min((rh - 1.6 * u) * 16 / 9, c.W * 0.3);
  const xs = [M + fw + 3 * u, M + fw + 3 * u + (c.W - 2 * M - fw - 3 * u) * 0.36, M + fw + 3 * u + (c.W - 2 * M - fw - 3 * u) * 0.78];
  const heads = sp(lab(k, 'cols', 'Action|Camera & sound|Time'));
  box(c, M, y0, c.W - 2 * M, hh, t.fill, 'Table header', 0.4 * u);
  vmid(T(c, lab(k, 'frameLbl', 'Frame'), M + 1 * u, 0, fw, 1.4 * u, t.onFill, { name: 'Frame column', face: t.lf, lines: 1 }), y0 + hh / 2);
  heads.forEach((s, i) => vmid(T(c, s, xs[i]!, 0, (xs[i + 1] ?? c.W - M) - xs[i]! - 1 * u, 1.4 * u, t.onFill, { name: `Column ${i + 1}`, face: t.lf, lines: 1 }), y0 + hh / 2));
  sh.forEach(([tt, act, cam, time], i) => {
    const y = y0 + hh + i * rh;
    frame(c, M, y + 0.8 * u, fw, rh - 1.6 * u, 'rect', 'none', { name: `Frame ${i + 1}` });
    shotNo(c, t, M + 0.8 * u, y + 1.6 * u, i);
    const a = T(c, tt, xs[0]!, y + 1.6 * u, xs[1]! - xs[0]! - 2 * u, 1.8 * u, t.ink, { name: `Shot ${i + 1} title`, face: t.hf, lines: 1 });
    T(c, act, xs[0]!, a.y + a.h + 0.6 * u, xs[1]! - xs[0]! - 2 * u, 1.5 * u, t.ink, { name: `Shot ${i + 1} action`, lines: 4 });
    T(c, cam, xs[1]!, y + 1.6 * u, xs[2]! - xs[1]! - 2 * u, 1.5 * u, t.mut, { name: `Shot ${i + 1} camera`, lines: 5 });
    T(c, time, xs[2]!, y + 1.6 * u, c.W - M - xs[2]!, 1.8 * u, t.acc, { name: `Shot ${i + 1} time`, face: t.nf, lines: 1 });
    hr(c, M, y + rh, c.W - 2 * M, t.line, 0.1 * u, 'Row rule');
  });
  void on;
}
