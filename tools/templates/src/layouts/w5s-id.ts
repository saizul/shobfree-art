/**
 * W5-S ID cards (54 × 86 mm portrait). Copy: brand (organisation), name, role, web; labels: id (ID number),
 * fields ("Label|Value;Label|Value"), type (access word), big (visitor word), photo ('none' = empty drop-in frame).
 * Portrait slots are empty frames (no faces).
 */
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import {
  th, T, vs, box, outline, hr, vr, lab, on, mix, frame, vmid, r2, withAlpha, pp, ellPts, hole, qr, fz, L, F, lf, rd,
  dark, barsD, circuitD, hexPts, HEX, blobD, zigBottomD, chip, field, type Th,
} from './w5s-kit.ts';

const ARCH = 'M0 1V.5C0 .22 .22 0 .5 0C.78 0 1 .22 1 .5V1Z';
const fieldsOf = (k: Copy) => L(lab(k, 'fields', 'Dept|Operations;Valid|12/2028'), ';').map((s) => s.split('|').map((x) => x.trim()) as [string, string]);
/** Lanyard slot guide (rounded slot outline) at top centre. */
function slot(c: Ctx, col: string, y = 4) {
  const u = c.u, w = 16 * u, h = 3 * u;
  return box(c, c.W / 2 - w / 2, y * u, w, h, mix(col, '#ffffff', 0.15), 'Lanyard slot', h / 2, { stroke: { c: withAlpha('#000000', 0.18), w: Math.max(2, 0.3 * u) } });
}
/** Two-column label/value rows; returns bottom. */
function rows(c: Ctx, k: Copy, x: number, y: number, w: number, t: Th, ink: string, mut: string, lc?: string) {
  const u = c.u;
  let yy = y;
  for (const [l, v] of fieldsOf(k)) {
    const a = T(c, l, x, yy, w * 0.4, fz(c, 4.9 * u), lc ?? mut, { face: t.lf, name: `${l} label`, lines: 1 });
    const b = T(c, v, x + w * 0.42, yy, w * 0.58, fz(c, 5 * u), ink, { face: t.hf, name: l, lines: 1, align: 'right' });
    yy = Math.max(a.y + a.h, b.y + b.h) + 1.6 * u;
  }
  return yy;
}

/** 1. Hex tech: dark field with circuit traces, hexagon photo + ring, chip role, barcode. */
export function s5IdHex(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H;
  const bg = c.pal.dark ? c.pal.bg : '#0f172a';
  c.bg(bg);
  const t = th(c, k, bg);
  c.path(0, 0, W, H * 0.55, circuitD(W, H * 0.55, c.r, 9, Math.max(2, 0.45 * u)), withAlpha(c.pal.accent, 0.35), 'Circuit traces');
  slot(c, bg);
  T(c, k.brand, 8 * u, 11 * u, W - 16 * u, fz(c, 5.6 * u), '#ffffff', { face: t.hf, name: 'Organisation', align: 'center', lines: 1 });
  const R = 30 * u, cx = W / 2, cy = 48 * u;
  c.path(cx - R * 1.12, cy - R * 1.12, R * 2.24, R * 2.24, pp(hexPts(R * 1.12, R * 1.12, R * 1.12)) + hole(hexPts(R * 1.12, R * 1.12, R * 1.02)), c.pal.accent, 'Hex ring');
  frame(c, cx - R * 0.93, cy - R, R * 1.86, R * 2, HEX, lab(k, 'photo', 'none'), { name: 'Photo frame' });
  const nm = lab(k, 'nf') ? F(k.labels!.nf!, 700) : t.hf;
  vs(c, 7 * u, W - 14 * u, cy + R + 6 * u, H * 0.82, [
    { s: k.name, size: 11 * u, color: '#ffffff', face: nm, name: 'Name', lines: 2, lineH: 1.05 },
    (kk: number) => { const ch = chip(c, k.role ?? '', W / 2, 0, fz(c, 5 * u * kk), c.pal.accent, on(c, c.pal.accent), { name: 'Role' }); return [ch.b, ch.t]; },
    { s: lab(k, 'id', 'ID 00418'), size: fz(c, 5 * u), color: rd('#9fb3c8', bg), face: F('ibm-plex-mono', 500), name: 'ID number', lines: 1, gap: 2 },
  ], { align: 'center', anchor: 'middle' });
  box(c, 6 * u, H - 15 * u, W - 12 * u, 10 * u, '#ffffff', 'Barcode panel', 1.4 * u);
  c.path(9 * u, H - 13.5 * u, W - 18 * u, 7 * u, barsD(W - 18 * u, 7 * u, c.r), '#111111', 'Barcode');
}

/** 2. Frosted glass: gradient blobs, translucent card, circle photo, QR. */
export function s5IdGlass(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H;
  c.bg({ t: 'linear', angle: 160, stops: [{ o: 0, c: c.pal.accent }, { o: 1, c: c.pal.accent2 }] });
  c.path(-10 * u, -6 * u, W * 0.9, W * 0.9, blobD(W * 0.9, W * 0.9, c.r), withAlpha(c.pal.deco, 0.7), 'Blob 1');
  c.path(W * 0.35, H * 0.6, W * 0.8, W * 0.8, blobD(W * 0.8, W * 0.8, c.r), withAlpha('#ffffff', 0.35), 'Blob 2');
  const px = 6 * u, py = 13 * u, pw = W - 12 * u, ph = H - 19 * u;
  const panel = '#ffffff';
  box(c, px, py, pw, ph, withAlpha(panel, 0.9), 'Glass card', 5 * u, { stroke: { c: withAlpha('#ffffff', 0.9), w: Math.max(2, 0.4 * u) }, shadow: { c: withAlpha('#000000', 0.12), x: 0, y: 1 * u, blur: 3 * u } });
  slot(c, c.pal.accent, 4.5);
  const pb = mix(panel, mix(c.pal.accent, c.pal.accent2, 0.5), 0.18);
  const t = th(c, k, pb);
  const ink = rd(t.ink, pb), mut = rd(t.mut, pb), acc = rd(c.pal.accent, pb);
  T(c, k.brand, px + 5 * u, py + 5 * u, pw - 10 * u, fz(c, 5.4 * u), ink, { face: t.hf, name: 'Organisation', lines: 1 });
  const R = 22 * u, cx = W / 2, cy = py + 22 * u + R;
  c.circle(cx, cy, R + 1.6 * u, { t: 'linear', angle: 135, stops: [{ o: 0, c: c.pal.accent }, { o: 1, c: c.pal.accent2 }] }, 'Photo ring');
  frame(c, cx - R, cy - R, 2 * R, 2 * R, 'circle', lab(k, 'photo', 'none'), { name: 'Photo frame' });
  vs(c, px + 5 * u, pw - 10 * u, cy + R + 5 * u, cy + R + 33 * u, [
    { s: k.name, size: 10 * u, color: ink, face: t.hf, name: 'Name', lines: 2, lineH: 1.05 },
    { s: k.role, size: fz(c, 5.2 * u), color: acc, face: t.lf, name: 'Role', lines: 1, gap: 1 },
  ], { align: 'center', anchor: 'middle' });
  hr(c, px + 5 * u, py + ph - 21 * u, pw - 10 * u, mix(ink, pb, 0.8), Math.max(2, 0.25 * u), 'Fields rule');
  rows(c, { ...k, labels: { ...k.labels, fields: fieldsOf(k).slice(0, 2).map((x) => x.join('|')).join(';') } }, px + 5 * u, py + ph - 18 * u, pw - 10 * u, t, ink, mut, mut);
}

/** 3. Swiss: oversized initials, hairline grid, small square photo, table rows. */
export function s5IdSwiss(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H;
  const t = th(c, k);
  c.rect(0, 0, W, 2.4 * u, c.pal.accent, 'Top bar');
  for (let i = 1; i < 4; i++) vr(c, (W * i) / 4, 0, H, mix(t.ink, t.bg, 0.9), Math.max(1.5, 0.15 * u), `Grid line ${i}`);
  slot(c, t.bg, 5.5);
  T(c, k.brand, 6 * u, 12 * u, W * 0.56, fz(c, 5 * u), t.ink, { face: t.lf, name: 'Organisation', lines: 2 });
  const ps = 30 * u;
  frame(c, W - 6 * u - ps, 12 * u, ps, ps * 1.2, 'rect', lab(k, 'photo', 'none'), { name: 'Photo frame' });
  const ini = (k.name ?? 'A B').split(/\s+/).map((s) => s[0]).slice(0, 2).join('');
  const big = c.text(ini, { x: 4 * u, y: 40 * u, w: W * 0.62, size: 44 * u, face: lf(k, 'df', F('archivo-black'), 400), color: c.pal.accent, name: 'Initials', maxLines: 1, lineH: 0.9, maxH: 44 * u });
  void big;
  const y0 = 12 * u + ps * 1.2 + 6 * u;
  const nmT = T(c, k.name, 6 * u, Math.max(y0, big.y + big.h + 2 * u), W - 12 * u, 10 * u, t.ink, { face: t.hf, name: 'Name', lines: 2, lineH: 1.02 });
  const rl = T(c, k.role, 6 * u, nmT.y + nmT.h + 1.4 * u, W - 12 * u, fz(c, 5.2 * u), t.acc, { face: t.bf, name: 'Role', lines: 1 });
  let yy = rl.y + rl.h + 4 * u;
  hr(c, 6 * u, yy - 2 * u, W - 12 * u, t.ink, Math.max(2, 0.3 * u), 'Table rule');
  for (const [l, v] of fieldsOf(k)) {
    const a = T(c, l, 6 * u, yy, W * 0.4, fz(c, 4.9 * u), t.mut, { face: t.lf, name: `${l} label`, lines: 1 });
    const b = T(c, v, W * 0.45, yy, W * 0.55 - 6 * u, fz(c, 5 * u), t.ink, { face: t.hf, name: l, lines: 1, align: 'right' });
    yy = Math.max(a.y + a.h, b.y + b.h) + 1.2 * u;
    hr(c, 6 * u, yy, W - 12 * u, mix(t.ink, t.bg, 0.75), Math.max(1.5, 0.15 * u), `${l} rule`);
    yy += 1.6 * u;
  }
  const idT = T(c, lab(k, 'id', 'ID 00418'), 6 * u, 0, W - 12 * u, fz(c, 5 * u), t.ink, { face: F('ibm-plex-mono', 700), name: 'ID number', lines: 1 });
  idT.y = r2(H - 6 * u - idT.h);
}

/** 4. Visitor / crew: vertical colour band with rotated giant word, write-in lines. */
export function s5IdVisitor(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H;
  const t = th(c, k);
  const bw = W * 0.36;
  c.rect(0, 0, bw, H, c.pal.accent, 'Word band');
  const word = lab(k, 'big', 'VISITOR');
  const bt = T(c, word, 0, 0, H - 10 * u, bw * 0.8, on(c, c.pal.accent), { face: lf(k, 'df', F('anton'), 400), name: 'Access word', align: 'center', lines: 1, upper: true, lineH: 1 });
  bt.rot = -90; bt.x = r2(bw / 2 - bt.w / 2); bt.y = r2(H / 2 - bt.h / 2);
  c.overlapOk.add(bt.id);
  slot(c, t.bg, 4);
  const x = bw + 5 * u, w = W - x - 5 * u;
  vs(c, x, w, 12 * u, 46 * u, [
    { s: k.brand, size: fz(c, 5.4 * u), color: t.ink, face: t.hf, name: 'Organisation', lines: 2 },
    { s: k.role, size: fz(c, 4.9 * u), color: t.acc, face: t.bf, name: 'Pass note', lines: 4, gap: 1 },
  ]);
  const labels = L(lab(k, 'lines', 'Name|Host|Date'));
  let y = 52 * u;
  const gap = (H - 26 * u - y) / labels.length;
  labels.forEach((l, i) => {
    T(c, l, x, y + i * gap, w, fz(c, 4.9 * u), t.mut, { face: t.lf, name: `${l} label`, lines: 1 });
    hr(c, x, y + i * gap + gap * 0.72, w, mix(t.ink, t.bg, 0.4), Math.max(2, 0.3 * u), `${l} line`);
  });
  const it = T(c, lab(k, 'id', 'No. 0418'), x, 0, w, fz(c, 5 * u), t.ink, { face: F('ibm-plex-mono', 700), name: 'Pass number', lines: 1 });
  it.y = r2(H - 13 * u - it.h);
  const rt = T(c, lab(k, 'return', 'Please return on exit'), x, 0, w, fz(c, 4.9 * u), t.mut, { face: t.bf, name: 'Return note', lines: 2 });
  rt.y = r2(H - 5 * u - rt.h);
  if (rt.y < it.y + it.h) it.y = r2(rt.y - it.h - 1 * u);
}

/** 5. Arch: arched photo, serif name, italic role, ornamental rule and icon footer. */
export function s5IdArch(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H;
  const t = th(c, k);
  c.rect(0, H * 0.5, W, H * 0.5, c.pal.bg2, 'Lower tint');
  outline(c, 3.5 * u, 3.5 * u, W - 7 * u, H - 7 * u, mix(t.acc, t.bg, 0.4), Math.max(2, 0.3 * u), 'Border', 4 * u);
  slot(c, t.bg, 6);
  T(c, k.brand, 8 * u, 12.5 * u, W - 16 * u, fz(c, 5 * u), t.acc, { face: t.lf, name: 'Organisation', align: 'center', lines: 1 });
  const aw = 50 * u, ah = 60 * u, ax = W / 2 - aw / 2, ay = 21 * u;
  c.path(ax - 2 * u, ay - 2 * u, aw + 4 * u, ah + 4 * u, pp([[0, 1], [0, 0.5], ...ellPts(0.5, 0.5, 0.5, 0.5, 0, 24, Math.PI, Math.PI * 2).slice(1), [1, 1]].map(([x, y]) => [x! * (aw + 4 * u), y! * (ah + 4 * u) * 1] as [number, number])), c.pal.accent, 'Arch backing');
  frame(c, ax, ay, aw, ah, ARCH, lab(k, 'photo', 'none'), { name: 'Photo frame' });
  const b2 = c.pal.bg2, t2 = th(c, k, b2);
  vs(c, 7 * u, W - 14 * u, ay + ah + 4 * u, H - 22 * u, [
    { s: k.name, size: 10.5 * u, color: t2.ink, face: lf(k, 'nf', F('playfair-display', 700), 700), name: 'Name', lines: 2, lineH: 1.05 },
    { s: k.role, size: fz(c, 5.4 * u), color: t2.mut, face: F('playfair-display', 400, { italic: true }), name: 'Role', lines: 1, gap: 1, italic: true },
    (kk: number) => [c.rect(W / 2 - 12 * u * kk, 0, 24 * u * kk, Math.max(2, 0.3 * u), t2.acc, 'Ornament rule')],
  ], { align: 'center', anchor: 'middle' });
  const id = T(c, lab(k, 'id', 'ID 00418'), 7 * u, 0, W - 14 * u, fz(c, 4.9 * u), t2.ink, { face: t2.lf, name: 'ID number', align: 'center', lines: 1 });
  id.y = r2(H - 9 * u - id.h);
}

/** 6. Event credential: colour header with zig-zag tear, giant access level, name, QR. */
export function s5IdPass(c: Ctx, k: Copy) {
  const u = c.u, W = c.W, H = c.H;
  const t = th(c, k);
  const hh = H * 0.46, hc = c.pal.accent;
  c.path(0, 0, W, hh, zigBottomD(W, hh, 16, 3 * u), hc, 'Header');
  c.path(0, 0, W, hh, pp(ellPts(W * 0.95, hh * 0.62, W * 0.3, W * 0.3, 0, 48)), withAlpha(c.pal.accent2, 0.3), 'Header circle');
  slot(c, hc, 4);
  const ink = on(c, hc);
  const th2 = th(c, k, hc);
  const ev = T(c, [k.brand, lab(k, 'when')].filter(Boolean).join(' · '), 6 * u, 11 * u, W - 12 * u, fz(c, 4.9 * u), ink, { face: th2.lf, name: 'Event', lines: 2 });
  const ty = T(c, lab(k, 'type', 'All Access'), 6 * u, 0, W - 12 * u, 26 * u, ink, { face: lf(k, 'df', F('anton'), 400), name: 'Access level', lines: 2, upper: true, lineH: 0.95, maxH: hh - 10 * u - (ev.y + ev.h) });
  ty.y = r2(hh - 6 * u - ty.h);
  vs(c, 6 * u, W - 12 * u, hh + 4 * u, H - 30 * u, [
    { s: k.name, size: 11 * u, color: t.ink, face: t.hf, name: 'Name', lines: 2, lineH: 1.05 },
    { s: k.role, size: fz(c, 5.2 * u), color: t.acc, face: t.lf, name: 'Role', lines: 2, gap: 1.2 },
  ], { anchor: 'middle' });
  const qs = 18 * u;
  qr(c, W - 6 * u - qs, H - 6 * u - qs, qs);
  rows(c, { ...k, labels: { ...k.labels, fields: fieldsOf(k).slice(0, 2).map((x) => x.join('|')).join(';') } }, 6 * u, H - 6 * u - qs, W - qs - 16 * u, t, t.ink, t.mut, t.acc);
}

export type { Th };
void [dark, vmid, field];
