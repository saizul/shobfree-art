/** W4-F certificates, invitations and tickets. Original compositions. u = 1 % of the short side. */
import type { Ctx } from '../kit.ts';
import { lin, rad } from '../kit.ts';
import type { Copy } from '../copy.ts';
import * as A from '../art.ts';
import * as P2 from './print2-art.ts';
import * as K from './w4f-kit.ts';
import { illo } from './w4f-art.ts';
import { withAlpha, mix } from '../color.ts';

/** Signature / date line with a caption under it. */
function sig(c: Ctx, x: number, y: number, w: number, value: string | undefined, caption: string, col: string, muted: string) {
  const u = c.u;
  if (value) c.text(value, { x, y: y - 6.5 * u, w, size: 4 * u, role: 'script', name: 'Signature', color: col, align: 'center', maxLines: 1, face: K.FACES.allura });
  c.rect(x, y, w, 0.3 * u, col, 'Signature line');
  c.text(caption, { x, y: y + 1.6 * u, w, size: 2.4 * u, role: 'label', name: 'Signature caption', color: muted, align: 'center', maxLines: 2 });
}

/* C1. Ribbon certificate: side ribbon band with rosette medal, serif title, script name, description, signatures. */
export function f4CertRibbon(c: Ctx, k: Copy) {
  const { W, H, u } = c, pal = c.pal;
  c.bg(pal.bg);
  c.rect(3 * u, 3 * u, W - 6 * u, H - 6 * u, { t: 'none' }, 'Frame', { stroke: { c: pal.accent, w: 0.4 * u } });
  const bx = W * 0.08, bw = W * 0.12;
  c.rect(bx, 0, bw, H, pal.accent, 'Ribbon band');
  c.rect(bx + bw * 0.12, 0, bw * 0.06, H, withAlpha(pal.onAccent, 0.3), 'Ribbon stripe');
  c.rect(bx + bw * 0.82, 0, bw * 0.06, H, withAlpha(pal.onAccent, 0.3), 'Ribbon stripe');
  const ms = bw * 1.5, mx = bx + bw / 2 - ms / 2, my = H * 0.56;
  const [pet, core] = A.rosette(ms, ms, 16);
  c.path(mx, my, ms, ms, pet, pal.accent2, 'Medal rosette', { shadow: K.soft(c, 0.2, 0.6, 1.5) });
  c.path(mx, my, ms, ms, core, pal.ink, 'Medal core');
  c.icon(k.icon ?? 'lucide:award', mx + ms * 0.32, my + ms * 0.32, ms * 0.36, pal.accent2, 'Medal icon');
  c.path(mx + ms * 0.2, my + ms * 0.86, ms * 0.6, ms * 0.5, K.pp([[0, 0], [ms * 0.25, 0], [ms * 0.25, ms * 0.5], [ms * 0.125, ms * 0.4], [0, ms * 0.5]]) + K.pp([[ms * 0.35, 0], [ms * 0.6, 0], [ms * 0.6, ms * 0.5], [ms * 0.475, ms * 0.4], [ms * 0.35, ms * 0.5]]), pal.accent2, 'Medal tails');
  const x0 = bx + bw + 8 * u, x1 = W - 10 * u, tw = x1 - x0;
  const res = K.stack(c, x0, tw, 10 * u, H - 30 * u, [
    { s: k.brand, size: 2.8 * u, role: 'label', color: pal.accent, lines: 1, name: 'Organisation' },
    { s: k.head ?? 'Certificate of Achievement', size: 8 * u, role: 'head', color: pal.ink, lines: 2, name: 'Title', face: K.hf(k) ?? K.FACES.cinzel },
    { s: k.kicker ?? 'This certificate is proudly presented to', size: 2.8 * u, color: pal.muted, lines: 1, name: 'Presented to', italic: true },
    { s: k.name, size: 10 * u, role: 'script', color: pal.ink, lines: 1, name: 'Recipient', face: K.FACES.parisienne },
    { s: k.sub, size: 3 * u, color: pal.ink, lines: 3, name: 'Description' },
  ], { gap: [2 * u, 4 * u, 1 * u, 3 * u], anchor: 'middle' });
  void res;
  const sy = H - 16 * u, sw = tw * 0.36;
  sig(c, x0, sy, sw, k.labels?.sign1, k.labels?.cap1 ?? 'Signature', pal.ink, pal.muted);
  sig(c, x1 - sw, sy, sw, k.date, k.labels?.cap2 ?? 'Date', pal.ink, pal.muted);
}

/* C2. Playful certificate: star confetti border, rainbow header, bubbly name, stars rating, signature. */
export function f4CertPlay(c: Ctx, k: Copy) {
  const { W, H, u } = c, pal = c.pal;
  c.bg(pal.bg);
  c.rect(4 * u, 4 * u, W - 8 * u, H - 8 * u, pal.surface, 'Card', { radius: 5 * u, stroke: { c: pal.accent, w: 1 * u, dash: [3 * u, 2 * u] } });
  let st = '';
  const r = c.r;
  for (let i = 0; i < 40; i++) { const edge = i % 4, t = r(); const s = (2 + r() * 2.5) * u; const x = edge < 2 ? t * W : edge === 2 ? 1.2 * u + r() * 3 * u : W - 1.2 * u - r() * 3 * u - s; const y = edge === 0 ? 0.6 * u + r() * 2.5 * u : edge === 1 ? H - 0.6 * u - r() * 2.5 * u - s : t * H; st += A.shift(K.pp(Array.from({ length: 10 }, (_, j) => { const a = -Math.PI / 2 + (j * Math.PI) / 5, R = j % 2 ? s * 0.22 : s / 2; return [s / 2 + Math.cos(a) * R, s / 2 + Math.sin(a) * R] as K.Pt; })), Math.max(0, Math.min(W - s, x)), Math.max(0, Math.min(H - s, y))); }
  c.path(0, 0, W, H, st, pal.accent2, 'Star border');
  const rw = W * 0.34, rh = rw * 0.45;
  K.rainbow(rw, rh, 4, 0.4 * u).forEach((d, i) => c.path(W / 2 - rw / 2, 8 * u, rw, rh, d, [pal.accent, pal.accent2, mix(pal.accent, '#ffffff', 0.4), mix(pal.accent2, '#ffffff', 0.4)][i]!, 'Rainbow band'));
  c.path(W / 2 - rw * 0.62, 8 * u + rh * 0.6, rw * 0.36, rh * 0.42, K.cloudD(rw * 0.36, rh * 0.42), '#ffffff', 'Cloud', { shadow: K.soft(c, 0.1, 0.3, 1) });
  c.path(W / 2 + rw * 0.26, 8 * u + rh * 0.6, rw * 0.36, rh * 0.42, K.cloudD(rw * 0.36, rh * 0.42), '#ffffff', 'Cloud', { shadow: K.soft(c, 0.1, 0.3, 1) });
  const face = K.hf(k) ?? K.FACES.chewy;
  K.stack(c, 14 * u, W - 28 * u, 10 * u + rh, H - 24 * u, [
    { s: k.head, size: 9 * u, role: 'head', color: pal.accent, lines: 2, name: 'Award title', face },
    { s: k.kicker ?? 'Awarded to', size: 3 * u, role: 'label', color: pal.muted, lines: 1, name: 'Awarded to' },
    { s: k.name, size: 10 * u, role: 'head', color: pal.ink, lines: 1, name: 'Recipient', face },
    { s: k.sub, size: 3.2 * u, color: pal.ink, lines: 3, name: 'Reason' },
  ], { align: 'center', anchor: 'middle', gap: [1.6 * u, 1 * u, 2.4 * u] });
  const sw = W * 0.26;
  sig(c, 16 * u, H - 15 * u, sw, k.labels?.sign1, k.labels?.cap1 ?? 'Teacher', pal.ink, pal.muted);
  sig(c, W - 16 * u - sw, H - 15 * u, sw, k.date, k.labels?.cap2 ?? 'Date', pal.ink, pal.muted);
}

/* C3. Modern certificate: dark side panel with year + laurel seal, clean type, two signature lines. */
export function f4CertModern(c: Ctx, k: Copy) {
  const { W, H, u } = c, pal = c.pal;
  c.bg(pal.surface);
  const pw = W * 0.3;
  c.rect(0, 0, pw, H, pal.ink, 'Side panel');
  c.path(0, H * 0.55, pw, H * 0.45, K.stripesD(pw, H * 0.45, 5 * u, 1 * u), withAlpha(pal.bg, 0.06), 'Panel stripes');
  const ls = pw * 0.6, lx = pw / 2 - ls / 2, ly = H * 0.16;
  c.path(lx, ly, ls * 0.5, ls, K.laurel(ls * 0.5, ls, 9), pal.accent, 'Laurel');
  c.path(lx + ls * 0.5, ly, ls * 0.5, ls, K.laurel(ls * 0.5, ls, 9), pal.accent, 'Laurel', { flipX: true });
  K.vc(c.text(k.labels?.year ?? '2027', { x: lx + ls * 0.2, y: 0, w: ls * 0.6, size: 7 * u, role: 'num', name: 'Year', color: K.on(pal.ink), align: 'center', maxLines: 1 }), ly + ls * 0.5);
  K.stack(c, 5 * u, pw - 10 * u, ly + ls + 6 * u, H - 8 * u, [
    { s: k.brand, size: 3.4 * u, role: 'head', color: K.on(pal.ink), lines: 2, name: 'Organisation' },
    { s: k.labels?.org2, size: 2.4 * u, color: K.on(pal.ink), lines: 2, name: 'Programme' },
  ], { align: 'center', anchor: 'top', gap: 1 * u });
  const x0 = pw + 10 * u, tw = W - x0 - 10 * u;
  K.stack(c, x0, tw, 10 * u, H - 30 * u, [
    { s: k.kicker ?? 'Certificate', size: 3 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker', ls: 0.3 },
    { s: k.head, size: 8 * u, role: 'head', color: pal.ink, lines: 2, name: 'Title', face: K.hf(k) },
    { s: k.labels?.presented ?? 'Presented to', size: 2.8 * u, color: pal.muted, lines: 1, name: 'Presented to' },
    { s: k.name, size: 9 * u, role: 'head', color: pal.ink, lines: 1, name: 'Recipient', weight: 300 },
    { s: k.sub, size: 3 * u, color: pal.muted, lines: 3, name: 'Description' },
  ], { anchor: 'middle', gap: [1.4 * u, 5 * u, 1 * u, 3 * u] });
  const sw = tw * 0.4;
  sig(c, x0, H - 15 * u, sw, k.labels?.sign1, k.labels?.cap1 ?? 'Signature', pal.ink, pal.muted);
  sig(c, x0 + tw - sw, H - 15 * u, sw, k.labels?.sign2 ?? k.date, k.labels?.cap2 ?? 'Date', pal.ink, pal.muted);
}

/* C4. Arch invitation: arched panel with illustration, script headline, details in small caps, RSVP. */
export function f4InviteArch(c: Ctx, k: Copy) {
  const { W, H, u } = c, pal = c.pal;
  c.bg(pal.bg);
  const aw = W * 0.8, ah = H * 0.86, ax = (W - aw) / 2, ay = (H - ah) / 2;
  c.path(ax, ay, aw, ah, P2.archTop(aw, ah), pal.surface, 'Arch panel', { shadow: K.soft(c, 0.1, 0.6, 3) });
  c.path(ax + 2 * u, ay + 2 * u, aw - 4 * u, ah - 4 * u, P2.archTop(aw - 4 * u, ah - 4 * u), { t: 'none' }, 'Arch line', { stroke: { c: pal.accent, w: 0.3 * u } });
  illo(c, k.labels?.art ?? 'lamp', { x: W / 2 - aw * 0.28, y: ay + aw * 0.12, w: aw * 0.56, h: aw * 0.42 }, { bg: 'none' });
  const res = K.stack(c, ax + 8 * u, aw - 16 * u, ay + aw * 0.58, ay + ah - 8 * u, [
    { s: k.kicker, size: 2.8 * u, role: 'label', color: pal.accent, lines: 2, name: 'Kicker', ls: 0.25 },
    { s: k.head, size: 11 * u, role: 'script', color: pal.ink, lines: 2, name: 'Headline', face: K.hf(k) ?? K.FACES.parisienne },
    { s: k.sub, size: 3.2 * u, color: pal.muted, lines: 4, name: 'Message' },
    { s: [k.date, k.time].filter(Boolean).join('  ·  '), size: 3 * u, role: 'label', color: pal.ink, lines: 2, name: 'Date' },
    { s: k.place, size: 3 * u, color: pal.ink, lines: 3, name: 'Venue' },
    { s: k.note, size: 2.6 * u, color: pal.accent, lines: 2, name: 'RSVP', italic: true },
  ], { align: 'center', anchor: 'middle', gap: [1 * u, 2.6 * u, 3.6 * u, 1 * u, 3 * u] });
  void res;
}

/* C5. Deco gala invitation: dark ground, gold fan, stepped frame, centred details and RSVP bar. */
export function f4InviteDeco(c: Ctx, k: Copy) {
  const { W, H, u } = c, pal = c.pal;
  c.bg(rad(0.5, 0.3, 0.9, pal.bg2, pal.bg));
  const gold = pal.accent;
  for (const [i, ins] of [5, 7].entries()) c.rect(ins * u, ins * u, W - 2 * ins * u, H - 2 * ins * u, { t: 'none' }, 'Frame', { stroke: { c: withAlpha(gold, i ? 0.5 : 1), w: (i ? 0.15 : 0.35) * u } });
  const fw = W * 0.7, fh = fw * 0.5;
  c.path(W / 2 - fw / 2, 10 * u, fw, fh, K.decoFan(fw, fh, 13), gold, 'Deco fan');
  c.path(W / 2 - fw * 0.36, 10 * u + fh - 0.1 * u, fw * 0.72, 0.4 * u, K.rect(0, 0, fw * 0.72, 0.4 * u), gold, 'Fan base');
  K.stack(c, 12 * u, W - 24 * u, 14 * u + fh, H - 26 * u, [
    { s: k.kicker, size: 2.6 * u, role: 'label', color: gold, lines: 2, name: 'Kicker', ls: 0.3 },
    { s: k.head, size: 10 * u, role: 'head', color: pal.ink, lines: 3, name: 'Headline', face: K.hf(k) ?? K.FACES.poiret, upper: true },
    { s: k.sub, size: 3.2 * u, color: pal.muted, lines: 4, name: 'Message' },
    { s: [k.date, k.time].filter(Boolean).join('  ·  '), size: 3.2 * u, role: 'label', color: pal.ink, lines: 2, name: 'Date' },
    { s: k.place, size: 3 * u, color: pal.muted, lines: 2, name: 'Venue' },
  ], { align: 'center', anchor: 'middle', gap: [1.4 * u, 3 * u, 4 * u, 1 * u] });
  const by = H - 20 * u;
  c.rect(W / 2 - W * 0.3, by, W * 0.6, 9 * u, { t: 'none' }, 'RSVP frame', { stroke: { c: gold, w: 0.25 * u } });
  K.vc(c.text(k.note ?? 'RSVP', { x: W / 2 - W * 0.28, y: 0, w: W * 0.56, size: 2.6 * u, role: 'label', name: 'RSVP', color: gold, align: 'center', maxLines: 2 }), by + 4.5 * u);
}

/* C6. Playful invitation: balloons, confetti, bubbly headline, detail tiles. */
export function f4InvitePlay(c: Ctx, k: Copy) {
  const { W, H, u } = c, pal = c.pal;
  c.bg(lin(180, pal.bg, pal.bg2));
  c.path(0, 0, W, H, A.confetti(W, H * 0.5, c.r, 60, 1.6 * u), withAlpha(pal.accent, 0.45), 'Confetti');
  const bcols = [pal.accent, pal.accent2, mix(pal.accent, '#ffffff', 0.4)];
  [[0.14, 0.06, -10], [0.28, 0.02, 6], [0.72, 0.04, -6], [0.86, 0.08, 10]].forEach(([fx, fy, rot], i) => {
    const bw = 15 * u, bh = 20 * u, x = W * fx! - bw / 2, y = H * fy!;
    c.path(x + bw / 2 - 0.2 * u, y + bh, 0.4 * u, 16 * u, A.stringLine(0.4 * u, 16 * u), pal.muted, 'Balloon string');
    c.path(x, y, bw, bh, A.balloon(bw, bh), bcols[i % 3]!, 'Balloon', { rot: rot! });
  });
  const face = K.hf(k) ?? K.FACES.chewy;
  const res = K.stack(c, 9 * u, W - 18 * u, H * 0.3, H * 0.66, [
    { s: k.kicker, size: 3 * u, role: 'label', color: pal.accent, lines: 2, name: 'Kicker' },
    { s: k.head, size: 13 * u, role: 'head', color: pal.ink, lines: 3, name: 'Headline', face },
    { s: k.sub, size: 3.4 * u, color: pal.muted, lines: 3, name: 'Message' },
  ], { align: 'center', anchor: 'middle', gap: 1.8 * u });
  const tiles = [['When', [k.date, k.time].filter(Boolean).join('\n')], ['Where', k.place ?? '']].filter(([, v]) => v);
  const g = 3 * u, tw = (W - 18 * u - g) / 2, ty = res.bottom + 5 * u, th = H - ty - 16 * u;
  tiles.forEach(([l, v], i) => {
    const x = 9 * u + i * (tw + g);
    c.rect(x, ty, tw, th, pal.surface, 'Detail tile', { radius: 3 * u, shadow: K.soft(c, 0.08, 0.5, 2) });
    K.stack(c, x + 2 * u, tw - 4 * u, ty, ty + th, [{ s: l, size: 2.6 * u, role: 'label', color: pal.accent, lines: 1, name: 'Tile label' }, { s: v, size: 3.4 * u, role: 'head', color: pal.ink, lines: 4, name: 'Tile value', weight: 700 }], { align: 'center', anchor: 'middle', gap: 0.8 * u });
  });
  if (k.note) c.text(k.note, { x: 9 * u, y: H - 10 * u, w: W - 18 * u, size: 2.6 * u, name: 'RSVP', color: pal.ink, align: 'center', maxLines: 2 });
}

/* C7. Ticket: main panel with art strip, event name, details grid; perforated stub with seat/number and barcode. */
export function f4Ticket(c: Ctx, k: Copy) {
  const { W, H, u } = c, pal = c.pal;
  c.bg(pal.bg);
  const sx = W * 0.76;
  c.rect(0, 0, W * 0.22, H, pal.accent, 'Art strip');
  illo(c, k.labels?.art ?? 'eq', { x: W * 0.01, y: H * 0.08, w: W * 0.2, h: H * 0.84 }, { bg: 'none', main: pal.onAccent, second: withAlpha(pal.onAccent, 0.6) });
  c.rect(sx, 0, W - sx, H, pal.bg2, 'Stub');
  for (let y = 4 * u; y < H; y += 8 * u) c.circle(sx, y, 1.6 * u, pal.surface, 'Perforation');
  const x0 = W * 0.25, tw = sx - x0 - 4 * u;
  K.stack(c, x0, tw, 8 * u, H * 0.62, [
    { s: k.kicker, size: 5.6 * u, role: 'label', color: pal.accent, lines: 1, name: 'Kicker' },
    { s: k.head, size: 20 * u, role: 'head', color: pal.ink, lines: 2, name: 'Event', face: K.hf(k), upper: !!k.labels?.upper },
    { s: k.sub, size: 6 * u, color: pal.muted, lines: 1, name: 'Subheading' },
  ], { anchor: 'middle', gap: 2 * u });
  const cells = [['Date', k.date], ['Time', k.time], ['Venue', k.place]].filter(([, v]) => v) as [string, string][];
  const cw = tw / Math.max(cells.length, 1);
  cells.forEach(([l, v], i) => K.stack(c, x0 + i * cw, cw - 3 * u, H * 0.68, H - 7 * u, [{ s: l, size: 4.6 * u, role: 'label', color: pal.muted, lines: 1, name: 'Detail label' }, { s: v, size: 6.4 * u, role: 'head', color: pal.ink, lines: 2, name: 'Detail value', weight: 700 }], { gap: 1 * u }));
  K.stack(c, sx + 5 * u, W - sx - 10 * u, 7 * u, H * 0.62, [
    { s: k.labels?.admit ?? 'Admit one', size: 5 * u, role: 'label', color: pal.ink, lines: 1, name: 'Admit' },
    { s: k.price, size: 14 * u, role: 'num', color: pal.accent, lines: 1, name: 'Price' },
    { s: k.labels?.seat, size: 5 * u, color: pal.muted, lines: 2, name: 'Seat' },
  ], { align: 'center', anchor: 'middle', gap: 1.6 * u });
  const bw = W - sx - 14 * u;
  c.path(sx + 7 * u, H * 0.68, bw, H * 0.2, A.barcode(bw, H * 0.2, c.r), pal.ink, 'Barcode');
  c.text(k.labels?.no ?? 'No. 000142', { x: sx + 5 * u, y: H * 0.9, w: W - sx - 10 * u, size: 4.4 * u, name: 'Ticket number', color: pal.muted, align: 'center', maxLines: 1 });
}
