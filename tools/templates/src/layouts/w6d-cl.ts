/**
 * W6-D cover letters (A4 / US Letter), each matching one W6-D resume system (same header language, so a resume and
 * letter make a set): Atelier, Folio, Monolith, Ledger, Deco, Executive, Clean ATS, Icon Rail, Timeline, Swiss,
 * Neo-Brutalist, Glass. The letter body (date, recipient, salutation, paragraphs, sign-off, script signature) is
 * fitted by `letter()` in w6d-kit.
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { lin, rad } from '../kit.ts';
import { th, T, bot, box, hr, vr, ring, vmid, portrait, contacts, contactGrid, letter, archD, markD, initials, lab, stats, stat, withAlpha, mix, motion, r2, type Th } from './w6d-kit.ts';

const contactLine = (k: Copy, sep = '   ·   ') => [k.phone, k.email, k.web, k.place].filter(Boolean).join(sep);
const toLines = (k: Copy) => lab(k, 'to').split('|').filter(Boolean);
/** Small labelled block: label (caps) + value lines. */
function meta(c: Ctx, t: Th, label: string, lines: string[], x: number, y: number, w: number, o: { ink?: string; acc?: string; align?: 'left' | 'right' } = {}): Obj[] {
  const u = c.u;
  const l = T(c, label, x, y, w, 1.25 * u, o.acc ?? t.acc, { face: t.lf, lines: 1, name: 'Label', align: o.align });
  const out: Obj[] = [l];
  let yy = bot(l) + 0.6 * u;
  lines.forEach((s, i) => { const tx = T(c, s, x, yy, w, 1.4 * u, o.ink ?? (i === 0 ? t.ink : t.mut), { face: i === 0 ? t.bb : t.bf, lines: 2, name: 'Label value', align: o.align }); out.push(tx); yy = bot(tx) + 0.15 * u; });
  return out;
}

/* 1. Atelier */
export function d6ClAtelier(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k), M = 7 * u;
  c.bg(t.bg);
  const fw = 15 * u, fh = 19 * u, fx = c.W - M - fw;
  c.path(fx - 1.3 * u, M + 1.3 * u, fw, fh, archD(fw, fh), { t: 'none' }, 'Arch line', { stroke: { c: t.acc, w: Math.max(4, 0.12 * u) } });
  portrait(c, t, fx, M, fw, fh, 'arch');
  const hw = fx - M - 5 * u;
  const kick = T(c, k.role, M, M + 1 * u, hw, 1.5 * u, t.acc, { face: t.lf, lines: 1, name: 'Job title' });
  T(c, k.name, M, bot(kick) + 1.4 * u, hw, 6.6 * u, t.ink, { face: t.hf, lines: 2, name: 'Name' });
  const y0 = M + fh + 5 * u;
  hr(c, M, y0, c.W - 2 * M, t.line, Math.max(3, 0.08 * u), 'Header rule');
  const lw = 24 * u, rx = M + lw + 7 * u;
  vr(c, M + lw + 3.5 * u, y0 + 4 * u, c.H - M - y0 - 4 * u, t.line, Math.max(3, 0.08 * u), 'Column rule');
  const cl = T(c, 'Contact', M, y0 + 4 * u, lw, 2.4 * u, t.ink, { face: { ...t.hf, upper: false }, lines: 1, name: 'Contact title' });
  const cs = contacts(c, t, k, M, bot(cl) + 2 * u, lw, 1.32 * u, t.mut, { icon: t.acc });
  meta(c, t, 'Applying for', [lab(k, 're')], M, Math.max(...cs.map(bot)) + 4 * u, lw);
  letter(c, k, t, rx, c.W - M - rx, y0 + 4.4 * u, c.H - M);
  motion(c, k);
}

/* 2. Folio */
export function d6ClFolio(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k), P = 3.2 * u;
  c.bg(t.deep);
  box(c, P, P, c.W - 2 * P, c.H - 2 * P, t.paper, 'Paper panel');
  const sw = 30 * u;
  box(c, P, P, sw, c.H - 2 * P, t.soft, 'Side panel');
  const D = 16 * u, cx = P + sw / 2;
  portrait(c, t, cx - D / 2, P + 7 * u, D, D, 'circle', { ring: t.acc, ringW: Math.max(5, 0.16 * u), on: t.paper });
  const sx = P + 4 * u, sw2 = sw - 8 * u;
  const nm = T(c, k.name, sx, P + 7 * u + D + 4 * u, sw2, 4.2 * u, t.ink, { face: t.hf, lines: 3, align: 'center', name: 'Name' });
  const rl = T(c, k.role, sx, bot(nm) + 1.2 * u, sw2, 1.3 * u, t.acc, { face: t.lf, lines: 2, align: 'center', name: 'Job title' });
  hr(c, cx - 3 * u, bot(rl) + 2.4 * u, 6 * u, t.acc, Math.max(4, 0.14 * u), 'Name accent');
  const cl = T(c, 'Contact', sx, bot(rl) + 6 * u, sw2, 1.3 * u, t.acc, { face: t.lf, lines: 1, name: 'Contact title' });
  contacts(c, t, k, sx, bot(cl) + 1.6 * u, sw2, 1.3 * u, t.ink, { icon: t.acc, gap: 1 * u });
  const rx = P + sw + 6 * u;
  letter(c, k, t, rx, c.W - P - 6 * u - rx, P + 8 * u, c.H - P - 6 * u, { size: 1.95 });
  motion(c, k);
}

/* 3. Monolith */
export function d6ClMonolith(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k), M = 7.5 * u;
  c.bg(t.bg);
  const big = T(c, initials(k.name), c.W * 0.3, 0, c.W * 0.7 - 2 * u, 30 * u, t.acc, { face: t.hf, lines: 1, align: 'right', name: 'Initials art' });
  big.opacity = 0.09;
  c.overlapOk.add(big.id);
  const nm = T(c, k.name, M, 12 * u, c.W - 2 * M, 6 * u, t.ink, { face: t.hf, lines: 1, align: 'center', name: 'Name' });
  const rl = T(c, k.role, M, bot(nm) + 1.4 * u, c.W - 2 * M, 1.5 * u, t.acc, { face: { ...t.lf, ls: 0.32 }, lines: 1, align: 'center', name: 'Job title' });
  const ct = T(c, contactLine(k), M, bot(rl) + 2.2 * u, c.W - 2 * M, 1.32 * u, t.mut, { face: t.bf, lines: 2, align: 'center', name: 'Contact' });
  const yr = bot(ct) + 3.2 * u, cx = c.W / 2;
  hr(c, M, yr, cx - M - 2.4 * u, t.line, Math.max(3, 0.08 * u), 'Rule');
  hr(c, cx + 2.4 * u, yr, c.W - M - cx - 2.4 * u, t.line, Math.max(3, 0.08 * u), 'Rule');
  c.path(cx - 1 * u, yr - 1 * u, 2 * u, 2 * u, markD('diamond', 2 * u), t.acc, 'Ornament');
  letter(c, k, t, M + 7 * u, c.W - 2 * M - 14 * u, yr + 5 * u, c.H - M);
  motion(c, k);
}

/* 4. Ledger */
export function d6ClLedger(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k), M = 7 * u;
  c.bg(t.bg);
  const nm = T(c, k.name, M, M, c.W * 0.56, 6.6 * u, t.ink, { face: t.hf, lines: 2, name: 'Name' });
  const rl = T(c, k.role, M, bot(nm) + 1.4 * u, c.W * 0.56, 1.5 * u, t.acc, { face: t.lf, lines: 1, name: 'Job title' });
  const cw = 30 * u;
  const cs = contacts(c, t, k, c.W - M - cw, M + 1 * u, cw, 1.32 * u, t.mut, { align: 'right', icon: t.acc });
  const yh = Math.max(bot(rl), ...cs.map(bot)) + 3.6 * u;
  hr(c, M, yh, c.W - 2 * M, t.ink, Math.max(6, 0.22 * u), 'Header rule');
  const lw = 20 * u, rx = M + 24 * u;
  const a = meta(c, t, 'Date', [k.date ?? ''], M, yh + 5 * u, lw);
  const b = meta(c, t, 'To', toLines(k), M, Math.max(...a.map(bot)) + 3.4 * u, lw);
  meta(c, t, 'Re', [lab(k, 're')], M, Math.max(...b.map(bot)) + 3.4 * u, lw);
  vr(c, rx - 2.5 * u, yh + 5 * u, c.H - M - yh - 5 * u, t.line, Math.max(3, 0.08 * u), 'Column rule');
  letter(c, k, t, rx, c.W - M - rx, yh + 5 * u, c.H - M, { noDate: true, noTo: true, size: 1.85 });
  motion(c, k);
}

/* 5. Deco */
export function d6ClDeco(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k), hh = 31 * u, cx = c.W / 2;
  c.bg(t.bg);
  box(c, 0, 0, c.W, hh, t.deep, 'Header');
  let rays = '';
  const n = 24, R = c.W * 0.75;
  for (let i = 0; i < n; i++) {
    const a0 = Math.PI + (Math.PI * i) / n, a1 = a0 + (Math.PI / n) * 0.45;
    rays += `M${r2(cx)} ${r2(hh)}L${r2(cx + R * Math.cos(a0))} ${r2(hh + R * Math.sin(a0))}L${r2(cx + R * Math.cos(a1))} ${r2(hh + R * Math.sin(a1))}Z`;
  }
  c.path(0, 0, c.W, hh, rays, withAlpha(t.accDeep, 0.16), 'Sunburst');
  const pw = 60 * u, phh = 19 * u, px = cx - pw / 2, py = 6 * u, s = 2 * u;
  const step = (w: number, h: number) => `M${s} 0H${w - s}V${s}H${w}V${h - s}H${w - s}V${h}H${s}V${h - s}H0V${s}H${s}Z`;
  c.path(px, py, pw, phh, step(pw, phh), t.deep, 'Plaque', { stroke: { c: t.accDeep, w: Math.max(4, 0.12 * u) } });
  const nm = T(c, k.name, px + 4 * u, 0, pw - 8 * u, 4.8 * u, t.onDeep, { face: t.hf, lines: 1, align: 'center', name: 'Name' });
  const rl = T(c, k.role, px + 4 * u, 0, pw - 8 * u, 1.35 * u, t.accDeep, { face: { ...t.lf, ls: 0.3 }, lines: 1, align: 'center', name: 'Job title' });
  const tot = nm.h + 1.4 * u + rl.h; nm.y = r2(py + (phh - tot) / 2); rl.y = r2(nm.y + nm.h + 1.4 * u);
  const ct = T(c, contactLine(k), 6 * u, hh + 3 * u, c.W - 12 * u, 1.32 * u, t.mut, { face: t.bf, lines: 2, align: 'center', name: 'Contact' });
  const yr = bot(ct) + 2.8 * u;
  hr(c, 8 * u, yr, c.W - 16 * u, t.acc, Math.max(4, 0.1 * u), 'Rule');
  hr(c, 8 * u, yr + 0.8 * u, c.W - 16 * u, t.acc, Math.max(3, 0.05 * u), 'Rule');
  box(c, 0, c.H - 2 * u, c.W, 2 * u, t.deep, 'Footer band');
  letter(c, k, t, 12 * u, c.W - 24 * u, yr + 5 * u, c.H - 7 * u);
  motion(c, k);
}

/* 6. Executive */
export function d6ClExecutive(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k), M = 6.5 * u;
  c.bg(t.bg);
  const nm = T(c, k.name, M, M, 55 * u, 6 * u, t.ink, { face: t.hf, lines: 2, name: 'Name' });
  const rl = T(c, k.role, M, bot(nm) + 1.2 * u, 55 * u, 1.55 * u, t.acc, { face: t.lf, lines: 1, name: 'Job title' });
  const gx = c.W - M - 32 * u;
  const cs = contacts(c, t, k, gx, M + 0.6 * u, 32 * u, 1.32 * u, t.mut, { icon: t.acc, gap: 0.9 * u });
  const yh = Math.max(bot(rl), ...cs.map(bot)) + 3 * u;
  hr(c, M, yh, c.W - 2 * M, t.ink, Math.max(8, 0.3 * u), 'Header rule');
  const sw = 24 * u, sx = c.W - M - sw, y0 = yh + 5 * u;
  box(c, sx, y0, sw, c.H - M - y0, t.soft, 'Side panel', 0.6 * u);
  const ttl = T(c, 'At a glance', sx + 3 * u, y0 + 3.4 * u, sw - 6 * u, 1.35 * u, t.acc, { face: t.lf, lines: 1, name: 'Panel title' });
  let y = bot(ttl) + 3 * u;
  stats(k).slice(0, 3).forEach((s) => {
    const o = stat(c, t, sx + 3 * u, sw - 6 * u, s.v, s.l, { size: 3.6 });
    const dy = y - o[0]!.y; for (const q of o) q.y = r2(q.y + dy);
    y = bot(o[1]!) + 1.6 * u;
    hr(c, sx + 3 * u, y, sw - 6 * u, t.line, Math.max(3, 0.08 * u), 'Panel rule');
    y += 2.2 * u;
  });
  letter(c, k, t, M, sx - 5 * u - M, y0 + 1 * u, c.H - M);
  motion(c, k);
}

/* 7. Clean ATS */
export function d6ClAts(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k), M = 8.5 * u;
  c.bg(t.bg);
  const nm = T(c, k.name, M, M, c.W - 2 * M, 5.4 * u, t.ink, { face: t.hf, lines: 1, name: 'Name' });
  const rl = T(c, k.role, M, bot(nm) + 1 * u, c.W - 2 * M, 1.9 * u, t.acc, { face: { ...t.bf, weight: 500 }, lines: 1, name: 'Job title' });
  const ct = T(c, contactLine(k, '   |   '), M, bot(rl) + 1.4 * u, c.W - 2 * M, 1.35 * u, t.mut, { face: t.bf, lines: 2, name: 'Contact' });
  hr(c, M, bot(ct) + 2.4 * u, c.W - 2 * M, t.ink, Math.max(4, 0.12 * u), 'Header rule');
  letter(c, k, t, M, c.W - 2 * M, bot(ct) + 6 * u, c.H - M, { size: 1.9 });
  motion(c, k);
}

/* 8. Icon Rail */
export function d6ClRail(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k), RX = 8 * u, M = 6.5 * u;
  c.bg(t.bg);
  box(c, RX - 0.35 * u, 0, 0.7 * u, c.H, t.fill, 'Rail');
  const x = RX + 6 * u, w = c.W - M - x;
  const nm = T(c, k.name, x, M, w, 5.8 * u, t.ink, { face: t.hf, lines: 1, name: 'Name' });
  const rl = T(c, k.role, x, bot(nm) + 1 * u, w, 1.55 * u, t.acc, { face: t.lf, lines: 1, name: 'Job title' });
  c.circle(RX, nm.y + nm.h / 2, 1.6 * u, t.fill, 'Rail node', { stroke: { c: t.bg, w: 0.5 * u } });
  const ct = contactGrid(c, t, k, x, bot(rl) + 2.6 * u, w, 1.3 * u, t.mut, t.acc, 0.5);
  const y0 = Math.max(...ct.map(bot)) + 4.5 * u;
  hr(c, x, y0 - 2.2 * u, w, t.line, Math.max(3, 0.08 * u), 'Rule');
  const D = 4.2 * u;
  c.circle(RX, y0 + 1.4 * u, D / 2, t.fill, 'Section icon badge', { stroke: { c: t.bg, w: 0.5 * u } });
  c.icon('lucide:send', RX - D * 0.26, y0 + 1.4 * u - D * 0.26, D * 0.52, t.onFill, 'Section icon');
  letter(c, k, t, x, w * 0.9, y0, c.H - M);
  motion(c, k);
}

/* 9. Timeline */
export function d6ClTimeline(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k), M = 6.5 * u;
  c.bg(t.bg);
  box(c, 0, 0, c.W, 1.2 * u, t.fill, 'Top bar');
  const nm = T(c, k.name, M, M + 1 * u, 50 * u, 5.8 * u, t.ink, { face: t.hf, lines: 2, name: 'Name' });
  const rl = T(c, k.role, M, bot(nm) + 1.2 * u, 50 * u, 1.5 * u, t.acc, { face: t.lf, lines: 1, name: 'Job title' });
  const cs = contacts(c, t, k, c.W - M - 30 * u, M + 1.6 * u, 30 * u, 1.3 * u, t.mut, { icon: t.acc });
  const y0 = Math.max(bot(rl), ...cs.map(bot)) + 4 * u;
  box(c, 0, y0 - 0.1 * u, c.W, Math.max(3, 0.1 * u), t.line, 'Divider');
  const gw = 15 * u, lx = M + gw + 3 * u, bx = lx + 3.4 * u;
  const steps: { label: string; y: number }[] = [];
  const dt = T(c, k.date, M, y0 + 4 * u, gw, 1.3 * u, t.acc, { face: { ...t.bf, weight: 700 }, lines: 2, align: 'right', name: 'Date' });
  steps.push({ label: 'date', y: dt.y });
  const to = toLines(k);
  const tl = T(c, 'To', M, bot(dt) + 3 * u, gw, 1.3 * u, t.acc, { face: { ...t.bf, weight: 700 }, lines: 1, align: 'right', name: 'Label' });
  let yy = tl.y;
  to.forEach((s, i) => { const tx = T(c, s, bx, yy, c.W - M - bx, 1.45 * u, i ? t.mut : t.ink, { face: i ? t.bf : t.bb, lines: 1, name: 'Recipient' }); yy = bot(tx) + 0.15 * u; });
  steps.push({ label: 'to', y: tl.y });
  const ll = T(c, 'Letter', M, yy + 3.4 * u, gw, 1.3 * u, t.acc, { face: { ...t.bf, weight: 700 }, lines: 1, align: 'right', name: 'Label' });
  steps.push({ label: 'letter', y: ll.y });
  box(c, lx - 0.1 * u, steps[0]!.y + 0.8 * u, 0.2 * u, c.H - M - steps[0]!.y - 0.8 * u, t.line, 'Timeline line');
  for (const s of steps) c.circle(lx, s.y + 0.8 * u, 0.8 * u, t.fill, 'Timeline dot', { stroke: { c: t.bg, w: 0.35 * u } });
  dt.y = r2(dt.y);
  letter(c, k, t, bx, c.W - M - bx, ll.y, c.H - M, { noDate: true, noTo: true });
  motion(c, k);
}

/* 10. Swiss */
export function d6ClSwiss(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k), M = 6 * u;
  c.bg(t.bg);
  const colW = (c.W - 2 * M) / 12;
  const grid = Array.from({ length: 13 }, (_, i) => `M${r2(M + i * colW - 1)} 0h2v${r2(c.H)}h-2Z`).join('');
  c.path(0, 0, c.W, c.H, grid, withAlpha(t.ink, 0.05), 'Grid lines');
  hr(c, M, M, c.W - 2 * M, t.ink, Math.max(10, 0.4 * u), 'Top rule');
  const S = 3 * colW;
  box(c, c.W - M - S, M + 2.2 * u, S, S * 0.7, t.fill, 'Colour block');
  const rl = T(c, k.role, c.W - M - S + 2 * u, 0, S - 4 * u, 1.45 * u, t.onFill, { face: t.lf, lines: 3, name: 'Job title' });
  rl.y = r2(M + 2.2 * u + S * 0.7 - 2 * u - rl.h);
  const parts = (k.name ?? '').split(' ');
  const nm = T(c, `${parts[0]}\n${parts.slice(1).join(' ')}`, M, M + 2 * u, 8 * colW, 8.4 * u, t.ink, { face: t.hf, lines: 2, name: 'Name', lineH: 0.98 });
  const y0 = Math.max(bot(nm), M + 2.2 * u + S * 0.7) + 6 * u;
  hr(c, M, y0 - 2.4 * u, c.W - 2 * M, t.ink, Math.max(5, 0.18 * u), 'Rule');
  const lw = 3 * colW - 1 * u;
  const a = meta(c, t, 'From', [k.name ?? '', k.phone ?? '', k.email ?? '', ...(k.web ? [k.web] : []), k.place ?? ''], M, y0, lw, { acc: t.acc });
  const b = meta(c, t, 'To', toLines(k), M, Math.max(...a.map(bot)) + 4 * u, lw);
  meta(c, t, 'Date', [k.date ?? ''], M, Math.max(...b.map(bot)) + 4 * u, lw);
  letter(c, k, t, M + 4 * colW, 8 * colW, y0, c.H - M, { noDate: true, noTo: true, size: 1.85 });
  motion(c, k);
}

/* 11. Neo-Brutalist */
export function d6ClBrutal(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k), M = 5.5 * u, sw = Math.max(8, 0.32 * u), off = 1.1 * u;
  c.bg(t.soft);
  const card = (x: number, y: number, w: number, h: number, f: string, name: string) => {
    box(c, x + off, y + off, w, h, t.ink, `${name} shadow`, 0.8 * u);
    return box(c, x, y, w, h, f, name, 0.8 * u, { stroke: { c: t.ink, w: sw } });
  };
  const hh = 24 * u;
  card(M, M, c.W - 2 * M, hh, t.fill, 'Header box');
  const nm = T(c, k.name, M + 4 * u, M + 4 * u, c.W - 2 * M - 30 * u, 6.2 * u, t.onFill, { face: t.hf, lines: 1, name: 'Name' });
  T(c, k.role, M + 4 * u, bot(nm) + 1.2 * u, c.W - 2 * M - 30 * u, 1.5 * u, t.onFill, { face: t.lf, lines: 1, name: 'Job title' });
  const sx = c.W - M - 22 * u, sy = M + 5 * u, sW = 19 * u, sH = 7 * u;
  box(c, sx + 0.6 * u, sy + 0.6 * u, sW, sH, t.ink, 'Sticker shadow', sH / 2, { rot: 6 });
  box(c, sx, sy, sW, sH, t.paper, 'Sticker', sH / 2, { rot: 6, stroke: { c: t.ink, w: sw } });
  const st = T(c, 'Hello there', sx, 0, sW, 1.6 * u, t.ink, { face: { ...t.lf, ls: 0.06 }, lines: 1, align: 'center', name: 'Sticker text' });
  st.y = r2(sy + (sH - st.h) / 2); st.rot = 6;
  const ct = contactGrid(c, t, k, M + 1 * u, M + hh + 4 * u, c.W - 2 * M - 2 * u, 1.32 * u, t.ink, t.ink, 0.5);
  const yb = Math.max(...ct.map(bot)) + 3.6 * u;
  card(M, yb, c.W - 2 * M - off, c.H - M - off - yb, t.paper, 'Letter box');
  letter(c, k, t, M + 5 * u, c.W - 2 * M - 11 * u, yb + 5 * u, c.H - M - off - 4 * u, { sigCol: t.ink });
  motion(c, k);
}

/* 12. Glass */
export function d6ClGlass(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k), M = 6 * u, gh = 36 * u;
  c.bg(t.bg);
  box(c, 0, 0, c.W, gh, lin(135, t.deep, t.fill), 'Gradient');
  c.circle(c.W * 0.85, 4 * u, 26 * u, rad(0.5, 0.5, 0.5, withAlpha(t.accDeep, 0.85), withAlpha(t.accDeep, 0)), 'Glow');
  c.circle(c.W * 0.15, gh * 0.85, 22 * u, rad(0.5, 0.5, 0.5, withAlpha(mix(t.fill, '#ffffff', 0.4), 0.8), withAlpha(t.fill, 0)), 'Glow');
  const cy = 14 * u, ch = 28 * u;
  box(c, M, cy, c.W - 2 * M, ch, withAlpha('#ffffff', 0.86), 'Glass card', 2.4 * u, { stroke: { c: withAlpha('#ffffff', 0.95), w: Math.max(4, 0.14 * u) }, shadow: { c: withAlpha(t.deep, 0.25), x: 0, y: 1 * u, blur: 4 * u } });
  const D = 18 * u;
  portrait(c, t, M + 5 * u, cy + (ch - D) / 2, D, D, 'squircle', { on: mix(t.soft, '#ffffff', 0.3) });
  const nx = M + D + 10 * u, nw = c.W - M - 5 * u - nx;
  const nm = T(c, k.name, nx, cy + 4 * u, nw, 5.4 * u, '#14141c', { face: t.hf, lines: 1, name: 'Name' });
  const rl = T(c, k.role, nx, bot(nm) + 1 * u, nw, 1.5 * u, t.acc, { face: t.lf, lines: 1, name: 'Job title' });
  contactGrid(c, t, k, nx, bot(rl) + 2.2 * u, nw, 1.28 * u, '#33333d', t.acc, 0.5);
  letter(c, k, t, M + 5 * u, c.W - 2 * M - 10 * u, cy + ch + 6 * u, c.H - M, { size: 1.9 });
  motion(c, k);
}
void ring; void vmid;
