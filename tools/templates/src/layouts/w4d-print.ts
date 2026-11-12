/**
 * W4-D certificates (A4 landscape) and event tickets (200 × 70 mm). Original compositions.
 * Certificates: kicker, head (title), sub (presented-to line), name, body, date, brand, labels.sig1/sig1r/sig2/sig2r.
 * Tickets: kicker, head, sub, date, time, place, price, labels.row/seat/gate/no, items (lineup).
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import { lin, rad } from '../kit.ts';
import type { Copy } from '../copy.ts';
import * as D from './w4d-kit.ts';

const { pp, hole, disc, rectP, withAlpha } = D;

/** Signature block: line, name, role (centred on cx). */
function sig(c: Ctx, cx: number, y: number, w: number, name: string | undefined, role: string | undefined, ink: string, muted: string): Obj[] {
  if (!name && !role) return [];
  const u = c.u, out: Obj[] = [];
  out.push(c.rect(cx - w / 2, y, w, 0.12 * u, withAlpha(ink, 0.6), 'Signature line'));
  if (name) out.push(c.text(name, { x: cx - w / 2, y: y + 1.2 * u, w, size: 2.1 * u, role: 'head', name: 'Signatory', color: ink, align: 'center', maxLines: 1 }));
  if (role) out.push(c.text(role, { x: cx - w / 2, y: y + (name ? 4.4 : 1.2) * u, w, size: 1.8 * u, name: 'Signatory role', color: muted, align: 'center', maxLines: 1 }));
  return out;
}
/** Certificate text block (centred or left) between y0 and y1. */
function certText(c: Ctx, k: Copy, x: number, w: number, y0: number, y1: number, o: { align?: 'left' | 'center'; ink: string; muted: string; accent: string; script?: boolean; titleUpper?: boolean; titleSize?: number }) {
  const u = c.u;
  return D.stack(c, x, w, y0, y1, [
    { s: k.kicker, size: 2.6 * u, role: 'label', color: D.read(o.accent, [c.pal.bg, c.pal.surface]), lines: 1, name: 'Kicker' },
    { s: k.head, size: (o.titleSize ?? 7.5) * u, face: D.headFace(c, k), color: o.ink, lines: 2, name: 'Title', upper: o.titleUpper, gap: 1 },
    { s: k.sub, size: 2.4 * u, color: o.muted, lines: 1, name: 'Presented to', gap: 3.6 },
    { s: k.name, size: 8 * u, face: o.script === false ? D.headFace(c, k) : D.scriptFace(c, k), color: o.ink, lines: 1, name: 'Recipient', gap: 1.2 },
    (kk: number) => [c.rect(o.align === 'left' ? x : x + w / 2 - w * 0.3, 0, w * 0.6, 0.14 * u * Math.max(kk, 0.6), withAlpha(o.accent, 0.7), 'Name rule')],
    { s: k.body, size: 2.3 * u, color: o.muted, lines: 3, name: 'Description', gap: 2.4 },
  ], { align: o.align ?? 'center', anchor: 'middle' });
}

/* P1. Ribbon certificate: corner sash, rosette seal, centred content, two signatures. */
export function d4CertRibbon(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  D.frameRing(c, 3 * u, 0.3 * u, withAlpha(pal.accent, 0.5), 'Frame');
  c.path(0, 0, W, H, pp([[0, H * 0.3], [H * 0.3, 0], [H * 0.42, 0], [0, H * 0.42]]), pal.accent, 'Corner sash');
  c.path(0, 0, W, H, pp([[0, H * 0.45], [H * 0.45, 0], [H * 0.47, 0], [0, H * 0.47]]), pal.accent2, 'Sash stripe');
  c.path(0, 0, W, H, pp([[W, H * 0.7], [W - H * 0.3, H], [W - H * 0.42, H], [W, H * 0.58]]), pal.accent, 'Corner sash');
  const ss = H * 0.22, sx = W - ss - 12 * u, sy = H - ss * 1.35 - 6 * u;
  const rs = D.rosetteSeal(ss, ss * 1.35, 32);
  c.path(sx, sy, ss, ss * 1.35, rs.tails, D.dk(pal.accent2, 0.15), 'Seal tails');
  c.path(sx, sy, ss, ss * 1.35, rs.outer, pal.accent2, 'Seal');
  c.path(sx, sy, ss, ss * 1.35, disc(ss / 2, ss / 2, ss * 0.38, 40) + hole(D.ellPts(ss / 2, ss / 2, ss * 0.35, ss * 0.35, 0, 40)), withAlpha('#ffffff', 0.7), 'Seal ring');
  if (k.labels?.seal) c.text(k.labels.seal, { x: sx + ss * 0.2, y: sy + ss * 0.38, w: ss * 0.6, size: 2 * u, role: 'label', name: 'Seal text', color: D.onColor(pal.accent2), align: 'center', maxLines: 2 });
  if (k.brand) c.text(k.brand, { x: W * 0.2, y: 9 * u, w: W * 0.6, size: 2.4 * u, role: 'label', name: 'Organisation', color: pal.muted, align: 'center', maxLines: 1 });
  certText(c, k, W * 0.17, W * 0.66, 14 * u, H - 26 * u, { ink: pal.ink, muted: pal.muted, accent: pal.accent, titleUpper: true });
  const sy0 = H - 18 * u;
  sig(c, W * 0.32, sy0, 34 * u, k.labels?.sig1, k.labels?.sig1r, pal.ink, pal.muted);
  if (k.date) { c.rect(W * 0.5 - 13 * u, sy0, 26 * u, 0.12 * u, withAlpha(pal.ink, 0.6), 'Date line'); c.text(k.date, { x: W * 0.5 - 15 * u, y: sy0 + 1.2 * u, w: 30 * u, size: 2.1 * u, role: 'head', name: 'Date', color: pal.ink, align: 'center', maxLines: 1 }); c.text(k.labels?.dateLabel ?? 'Date', { x: W * 0.5 - 15 * u, y: sy0 + 4.4 * u, w: 30 * u, size: 1.8 * u, name: 'Date label', color: pal.muted, align: 'center', maxLines: 1 }); }
  sig(c, W * 0.68, sy0, 34 * u, k.labels?.sig2, k.labels?.sig2r, pal.ink, pal.muted);
}

/* P2. Classic certificate: double border with corner ornaments, scalloped seal with ribbons at the bottom centre. */
export function d4CertClassic(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(lin(180, pal.bg, pal.bg2));
  D.frameRing(c, 3 * u, 1.1 * u, pal.accent, 'Outer border');
  D.frameRing(c, 5.2 * u, 0.18 * u, pal.accent, 'Inner border');
  let orn = '';
  for (const [x, y] of [[5.2 * u, 5.2 * u], [W - 5.2 * u, 5.2 * u], [5.2 * u, H - 5.2 * u], [W - 5.2 * u, H - 5.2 * u]] as [number, number][]) orn += pp([[x, y - 3.4 * u], [x + 3.4 * u, y], [x, y + 3.4 * u], [x - 3.4 * u, y]]) + hole([[x, y - 1.6 * u], [x + 1.6 * u, y], [x, y + 1.6 * u], [x - 1.6 * u, y]]);
  c.path(0, 0, W, H, orn, pal.accent, 'Corner ornaments');
  let dots = '';
  for (let x = 12 * u; x < W - 11 * u; x += 3 * u) dots += disc(x, 7.4 * u, 0.25 * u, 8) + disc(x, H - 7.4 * u, 0.25 * u, 8);
  c.path(0, 0, W, H, dots, withAlpha(pal.accent, 0.6), 'Bead rows');
  if (k.brand) c.text(k.brand, { x: W * 0.2, y: 10 * u, w: W * 0.6, size: 2.4 * u, role: 'label', name: 'Organisation', color: pal.muted, align: 'center', maxLines: 1 });
  certText(c, k, W * 0.14, W * 0.72, 14 * u, H - 30 * u, { ink: pal.ink, muted: pal.muted, accent: pal.accent, titleSize: 8 });
  const sr = 8 * u, scx = W / 2, scy = H - 18 * u;
  c.path(scx - sr, scy, sr * 2, sr * 1.6, pp([[sr * 0.5, 0], [sr * 0.95, 0], [sr * 0.75, sr * 1.6], [sr * 0.55, sr * 1.3], [sr * 0.3, sr * 1.5]]) + pp([[sr * 1.05, 0], [sr * 1.5, 0], [sr * 1.7, sr * 1.5], [sr * 1.45, sr * 1.3], [sr * 1.25, sr * 1.6]]), D.dk(pal.accent, 0.15), 'Seal ribbons');
  c.path(scx - sr, scy - sr, 2 * sr, 2 * sr, D.scallopDisc(sr, sr, sr, 18, 0.06), pal.accent, 'Seal');
  c.path(scx - sr, scy - sr, 2 * sr, 2 * sr, disc(sr, sr, sr * 0.72, 40) + hole(D.ellPts(sr, sr, sr * 0.66, sr * 0.66, 0, 40)), withAlpha(pal.onAccent, 0.6), 'Seal ring');
  c.path(scx - sr * 0.4, scy - sr * 0.4, sr * 0.8, sr * 0.8, pp(D.starPts(sr * 0.4, sr * 0.4, sr * 0.4)), pal.onAccent, 'Seal star');
  const sy0 = H - 19 * u;
  sig(c, W * 0.25, sy0, 34 * u, k.labels?.sig1, k.labels?.sig1r ?? (k.date ? undefined : undefined), pal.ink, pal.muted);
  sig(c, W * 0.75, sy0, 34 * u, k.labels?.sig2 ?? k.date, k.labels?.sig2r ?? (k.date ? 'Date' : undefined), pal.ink, pal.muted);
}

/* P3. Modern certificate: colour band with geometric circles and the title, content left-aligned on white. */
export function d4CertModern(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  const paper = pal.dark ? pal.surface : '#ffffff';
  c.bg(paper);
  const bw = W * 0.3;
  c.rect(0, 0, bw, H, pal.accent, 'Side band');
  c.path(0, 0, bw, H, disc(bw * 0.15, H * 0.92, bw * 0.45) + hole(D.ellPts(bw * 0.15, H * 0.92, bw * 0.38, bw * 0.38, 0, 48)) + disc(bw * 1.05, H * 0.72, bw * 0.22), withAlpha(pal.onAccent, 0.12), 'Band circles');
  c.path(0, H * 0.62, bw, H * 0.2, D.starField(bw, H * 0.2, c.r, 10, 1.6 * u), withAlpha(pal.onAccent, 0.3), 'Band sparkles');
  const big = D.stack(c, 6 * u, bw - 12 * u, 8 * u, H * 0.62, [
    { s: k.brand, size: 2.3 * u, role: 'label', color: pal.onAccent, lines: 2, name: 'Organisation' },
    { s: k.labels?.word ?? 'Certificate', size: 6.4 * u, face: D.headFace(c, k), color: pal.onAccent, lines: 2, name: 'Band title', gap: 4 },
    { s: k.kicker, size: 2.5 * u, role: 'label', color: pal.onAccent, lines: 2, name: 'Kicker' },
  ], { align: 'left', anchor: 'top' });
  void big;
  const ink = pal.dark ? pal.ink : '#1f2937', muted = pal.dark ? pal.muted : '#4b5563';
  const x = bw + 10 * u, w = W - x - 10 * u;
  D.stack(c, x, w, 10 * u, H - 26 * u, [
    { s: k.head, size: 6 * u, face: D.headFace(c, k), color: ink, lines: 2, name: 'Title' },
    { s: k.sub, size: 2.4 * u, color: muted, lines: 1, name: 'Presented to', gap: 4 },
    { s: k.name, size: 8.5 * u, face: k.labels?.script ? D.scriptFace(c, k) : D.headFace(c, k), color: D.read(pal.accent, paper, 3.2), lines: 1, name: 'Recipient', gap: 1 },
    { s: k.body, size: 2.4 * u, color: muted, lines: 3, name: 'Description', gap: 2.6 },
  ], { align: 'left', anchor: 'middle' });
  const sy0 = H - 18 * u;
  sig(c, x + 18 * u, sy0, 34 * u, k.labels?.sig1, k.labels?.sig1r, ink, muted);
  sig(c, x + w - 18 * u, sy0, 34 * u, k.labels?.sig2 ?? k.date, k.labels?.sig2r ?? (k.date ? 'Date' : undefined), ink, muted);
}

/* P4. Kids certificate: rainbow arcs, stars, rounded title, teacher signature. */
export function d4CertKids(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.bg);
  D.frameRing(c, 3 * u, 1.6 * u, pal.accent, 'Border', 4 * u);
  const cols = ['#ef6b6b', '#f6a54a', '#f6d34a', '#6cc788', '#5aa9e6', '#9b7be0'];
  const R = H * 0.34;
  cols.forEach((col, i) => { const r0 = R - i * 2.6 * u; c.path(0, 0, W, H, pp(D.ellPts(5 * u, H - 5 * u, r0, r0, 0, 40, -Math.PI / 2, 0).concat(D.ellPts(5 * u, H - 5 * u, r0 - 2.6 * u, r0 - 2.6 * u, 0, 40, 0, -Math.PI / 2))), col, 'Rainbow'); });
  c.path(5 * u + R - 12 * u, H - 13 * u, 22 * u, 10 * u, D.cloudD(22 * u, 10 * u), '#ffffff', 'Cloud', { stroke: { c: withAlpha(pal.ink, 0.12), w: 0.2 * u } });
  let stars = '';
  [[0.82, 0.18, 4], [0.9, 0.34, 2.6], [0.12, 0.16, 3], [0.74, 0.86, 2.4], [0.88, 0.7, 3.6]].forEach(([fx, fy, s]) => (stars += pp(D.starPts(W * fx!, H * fy!, s! * u, 5, 0.48))));
  c.path(0, 0, W, H, stars, '#f6c343', 'Stars');
  D.stack(c, W * 0.2, W * 0.6, 10 * u, H - 24 * u, [
    { s: k.kicker, size: 2.8 * u, role: 'label', color: D.read(pal.accent, pal.bg), lines: 1, name: 'Kicker' },
    { s: k.head, size: 8 * u, face: D.headFace(c, k), color: pal.ink, lines: 2, name: 'Title' },
    { s: k.sub, size: 2.6 * u, color: pal.muted, lines: 1, name: 'Presented to', gap: 3 },
    { s: k.name, size: 8 * u, face: k.labels?.sf ? D.scriptFace(c, k) : D.faceOf('pacifico'), color: D.read(pal.accent, pal.bg), lines: 1, name: 'Recipient' },
    { s: k.body, size: 2.6 * u, color: pal.muted, lines: 3, name: 'Description', gap: 2 },
  ], { anchor: 'middle' });
  const sy0 = H - 17 * u;
  sig(c, W * 0.38, sy0, 30 * u, k.labels?.sig1, k.labels?.sig1r, pal.ink, pal.muted);
  sig(c, W * 0.62, sy0, 30 * u, k.date, k.date ? (k.labels?.dateLabel ?? 'Date') : undefined, pal.ink, pal.muted);
}

/* ======================= TICKETS (200 × 70 mm) ======================= */
/** Stub split: main width and the perforation. */
function stub(c: Ctx, frac: number, col: string) {
  const { W, H, u } = c, sx = W * frac;
  c.path(sx - 0.2 * u, 0, 0.4 * u, H, D.dashV(H, 0.4 * u, 2.4 * u, 1.8 * u), col, 'Perforation');
  return sx;
}
/** Label + value pair (ticket fields). */
function field(c: Ctx, label: string, value: string, x: number, y: number, w: number, lc: string, vc: string, size: number, align: 'left' | 'center' = 'left'): Obj[] {
  const l = c.text(label, { x, y, w, size: Math.max(size * 0.6, c.minFont), role: 'label', name: 'Field label', color: lc, align, maxLines: 1 });
  const v = c.text(value, { x, y: l.y + l.h + 0.6 * c.u, w, size, role: 'head', name: 'Field value', color: vc, align, maxLines: 1 });
  return [l, v];
}

/* T1. Concert ticket: dark gradient, big act name, lineup, fields row; stub with seat grid and barcode. */
export function d4TicketConcert(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(lin(100, pal.bg, pal.bg2));
  c.path(0, 0, W, H, D.pp(D.ellPts(W * 0.55, H * 0.5, H * 0.9, H * 0.9, 0, 64)) + hole(D.ellPts(W * 0.55, H * 0.5, H * 0.8, H * 0.8, 0, 64)) + D.pp(D.ellPts(W * 0.55, H * 0.5, H * 0.6, H * 0.6, 0, 64)) + hole(D.ellPts(W * 0.55, H * 0.5, H * 0.52, H * 0.52, 0, 64)), withAlpha(pal.accent, 0.12), 'Sound rings');
  const sx = stub(c, 0.74, withAlpha(pal.ink, 0.5));
  const M = 7 * u;
  D.stack(c, M, sx - 2 * M, 6 * u, H * 0.66, [
    { s: k.kicker, size: 4.2 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: 16 * u, face: D.headFace(c, k), color: pal.ink, lines: 1, name: 'Act', lineH: 1 },
    { s: k.sub, size: 4.6 * u, color: pal.muted, lines: 1, name: 'Lineup' },
  ], { align: 'left', anchor: 'middle' });
  const f = [['Date', k.date], ['Doors', k.time], ['Venue', k.place]].filter((x) => x[1]) as [string, string][];
  const fw = (sx - 2 * M) / Math.max(f.length, 1);
  f.forEach(([l, v], i) => field(c, l, v, M + i * fw, H * 0.7, fw - 3 * u, pal.accent, pal.ink, 5 * u));
  const sw = W - sx;
  const g = [['Row', k.labels?.row], ['Seat', k.labels?.seat], ['Gate', k.labels?.gate]].filter((x) => x[1]) as [string, string][];
  c.text(k.labels?.admit ?? 'Admit one', { x: sx + 4 * u, y: 6 * u, w: sw - 8 * u, size: 4.2 * u, role: 'label', name: 'Admit', color: pal.accent, align: 'center', maxLines: 1 });
  const gw = (sw - 8 * u) / Math.max(g.length, 1);
  g.forEach(([l, v], i) => field(c, l, v, sx + 4 * u + i * gw, 17 * u, gw, pal.muted, pal.ink, 7 * u, 'center'));
  c.path(sx + 6 * u, H - 22 * u, sw - 12 * u, 13 * u, D.barcodeD(sw - 12 * u, 13 * u, c.r), pal.ink, 'Barcode');
  if (k.price) c.text(k.price, { x: sx + 4 * u, y: H - 8.4 * u, w: sw - 8 * u, size: 4 * u, role: 'num', name: 'Price', color: pal.muted, align: 'center', maxLines: 1 });
}

/* T2. Gala ticket: ivory card, gold double frame, centred serif + script, numbered stub. */
export function d4TicketGala(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(lin(90, pal.bg, pal.bg2));
  const sx = stub(c, 0.76, withAlpha(pal.accent, 0.8));
  c.path(0, 0, sx, H, pp(rectP(3 * u, 3 * u, sx - 6 * u, H - 6 * u)) + hole(rectP(3.6 * u, 3.6 * u, sx - 7.2 * u, H - 7.2 * u)) + pp(rectP(5 * u, 5 * u, sx - 10 * u, H - 10 * u)) + hole(rectP(5.3 * u, 5.3 * u, sx - 10.6 * u, H - 10.6 * u)), pal.accent, 'Gold frame');
  D.stack(c, 12 * u, sx - 24 * u, 9 * u, H - 9 * u, [
    { s: k.kicker, size: 4 * u, role: 'label', color: D.read(pal.accent, [pal.bg, pal.bg2]), lines: 1, name: 'Kicker' },
    { s: k.head, size: 13 * u, face: k.labels?.script ? D.scriptFace(c, k) : D.headFace(c, k), color: pal.ink, lines: 1, name: 'Event' },
    { s: [k.date, k.time, k.place].filter(Boolean).join('  ·  '), size: 4.4 * u, color: pal.ink, lines: 1, name: 'Details' },
    { s: k.sub, size: 3.9 * u, color: pal.muted, lines: 1, name: 'Dress code' },
  ], { anchor: 'middle' });
  const sw = W - sx;
  D.stack(c, sx + 4 * u, sw - 8 * u, 8 * u, H - 8 * u, [
    { s: k.labels?.admit ?? 'Admit one', size: 4 * u, role: 'label', color: D.read(pal.accent, [pal.bg, pal.bg2]), lines: 1, name: 'Admit' },
    { s: k.labels?.no ?? 'No. 0042', size: 8 * u, face: D.headFace(c, k), color: pal.ink, lines: 1, name: 'Ticket number' },
    { s: k.labels?.table, size: 4 * u, color: pal.muted, lines: 1, name: 'Table' },
  ], { anchor: 'middle' });
}

/* T3. Retro admit-one ticket: punched edges, stripes, slab type, big vertical-feel stub. */
export function d4TicketRetro(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(pal.accent);
  let bites = '';
  for (let x = 3 * u; x < W; x += 6 * u) bites += disc(x, 0, 1.6 * u, 12) + disc(x, H, 1.6 * u, 12);
  c.path(0, 0, W, H, bites, '#ffffff', 'Punched edge');
  const sx = stub(c, 0.7, withAlpha(pal.onAccent, 0.7));
  c.rect(5 * u, 7 * u, sx - 10 * u, H - 14 * u, { t: 'none' }, 'Inner border', { stroke: { c: withAlpha(pal.onAccent, 0.6), w: 0.4 * u } });
  let st = '';
  for (let i = 0; i < 5; i++) st += pp(rectP(5 * u, H * 0.5 - 6 * u + i * 3 * u, 6 * u, 1.2 * u)) + pp(rectP(sx - 11 * u, H * 0.5 - 6 * u + i * 3 * u, 6 * u, 1.2 * u));
  c.path(0, 0, W, H, st, withAlpha(pal.onAccent, 0.35), 'Stripes');
  D.stack(c, 15 * u, sx - 30 * u, 9 * u, H - 9 * u, [
    { s: k.kicker, size: 4.2 * u, role: 'label', color: pal.onAccent, lines: 1, name: 'Kicker' },
    { s: k.head, size: 14 * u, face: D.headFace(c, k), color: pal.onAccent, lines: 1, name: 'Event', upper: true, lineH: 1 },
    { s: [k.date, k.time, k.place].filter(Boolean).join('  ·  '), size: 4.4 * u, color: pal.onAccent, lines: 1, name: 'Details' },
  ], { anchor: 'middle' });
  const sw = W - sx;
  D.stack(c, sx + 4 * u, sw - 8 * u, 8 * u, H - 8 * u, [
    { s: k.labels?.admit ?? 'Admit', size: 9 * u, face: D.headFace(c, k), color: pal.onAccent, lines: 1, name: 'Admit', upper: true },
    { s: k.labels?.one ?? 'One', size: 9 * u, face: D.headFace(c, k), color: pal.onAccent, lines: 1, name: 'One', upper: true, gap: 0 },
    { s: k.labels?.no ?? k.price, size: 4 * u, role: 'num', color: pal.onAccent, lines: 1, name: 'Ticket number', gap: 2 },
  ], { anchor: 'middle' });
}

/* T4. Festival wristband-style ticket: sunburst, big name, lineup in two columns, barcode stub. items = lineup */
export function d4TicketFestival(c: Ctx, k: Copy) {
  const { W, H, u, pal } = c;
  c.bg(rad(0, 0.5, 1.1, pal.bg2, pal.bg));
  const cx = 0, cy = H / 2;
  let rays = '';
  for (let i = 0; i < 18; i++) { const a0 = -Math.PI / 2 + (i / 18) * Math.PI, a1 = a0 + Math.PI / 36, R = W; rays += pp([[cx, cy], [cx + Math.cos(a0) * R, cy + Math.sin(a0) * R], [cx + Math.cos(a1) * R, cy + Math.sin(a1) * R]]); }
  c.path(0, 0, W, H, rays, withAlpha(pal.accent2, 0.14), 'Sun rays');
  c.circle(0, H / 2, H * 0.32, withAlpha(pal.accent, 0.9), 'Sun');
  const sx = stub(c, 0.76, withAlpha(pal.ink, 0.5));
  const x0 = H * 0.42;
  const top = D.stack(c, x0, sx - x0 - 6 * u, 6 * u, H * 0.6, [
    { s: k.kicker, size: 4.2 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: 14 * u, face: D.headFace(c, k), color: pal.ink, lines: 1, name: 'Festival', lineH: 1 },
    { s: [k.date, k.place].filter(Boolean).join('  ·  '), size: 4.4 * u, color: pal.muted, lines: 1, name: 'Details' },
  ], { align: 'left', anchor: 'middle' });
  const acts = k.items ?? [];
  const cw = (sx - x0 - 6 * u) / 2;
  acts.slice(0, 6).forEach((a, i) => c.text(a, { x: x0 + (i % 2) * cw, y: top.bottom + 3 * u + Math.floor(i / 2) * 6.2 * u, w: cw - 2 * u, size: 4.2 * u, role: 'head', name: 'Act', color: i < 2 ? pal.ink : pal.muted, maxLines: 1 }));
  const sw = W - sx;
  c.text(k.labels?.pass ?? 'Weekend pass', { x: sx + 4 * u, y: 7 * u, w: sw - 8 * u, size: 4.2 * u, role: 'label', name: 'Pass type', color: pal.accent, align: 'center', maxLines: 2 });
  c.path(sx + 6 * u, H * 0.42, sw - 12 * u, 16 * u, D.barcodeD(sw - 12 * u, 16 * u, c.r), pal.ink, 'Barcode');
  if (k.price) c.text(k.price, { x: sx + 4 * u, y: H - 13 * u, w: sw - 8 * u, size: 5 * u, role: 'num', name: 'Price', color: pal.ink, align: 'center', maxLines: 1 });
}
