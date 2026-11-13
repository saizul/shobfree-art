/**
 * W6-D premium resumes (A4): Atelier (arch portrait, serif columns), Folio (passe-partout frame), Monolith (giant
 * initials, centred), Salon (tinted stage + floating cards), Signature (script name, double border), Ledger (editorial
 * margin labels), Emboss (card on tinted paper with ribbon tab), Archway (arched sidebar), Deco (sunburst plaque).
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { th, T, bot, box, hr, vr, ring, vmid, portrait, col, cvSecs, stackG, contacts, archD, markD, initials, mix, withAlpha, motion, r2, head, type G, type Th } from './w6d-kit.ts';

const contactLine = (k: Copy) => [k.phone, k.email, k.web, k.place].filter(Boolean).join('   ·   ');

/* 1. Atelier */
export function d6CvAtelier(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k), M = 7 * u;
  c.bg(t.bg);
  const fw = 21 * u, fh = 27 * u, fx = c.W - M - fw, fy = M;
  c.path(fx - 1.6 * u, fy + 1.6 * u, fw, fh, archD(fw, fh), { t: 'none' }, 'Arch line', { stroke: { c: t.acc, w: Math.max(4, 0.12 * u) } });
  portrait(c, t, fx, fy, fw, fh, 'arch');
  const hw = fx - M - 5 * u;
  const kick = T(c, k.role, M, M + 1 * u, hw, 1.5 * u, t.acc, { face: t.lf, lines: 1, name: 'Job title' });
  const nm = T(c, k.name, M, bot(kick) + 1.4 * u, hw, 7.2 * u, t.ink, { face: t.hf, lines: 2, name: 'Name' });
  contacts(c, t, k, M, bot(nm) + 3 * u, hw * 0.9, 1.4 * u, t.mut, { icon: t.acc, gap: 0.6 * u });
  const y0 = fy + fh + 5 * u;
  hr(c, M, y0, c.W - 2 * M, t.line, Math.max(3, 0.08 * u), 'Header rule');
  const lw = 27 * u, rx = M + lw + 7 * u, rw = c.W - M - rx;
  vr(c, M + lw + 3.5 * u, y0 + 4 * u, c.H - M - y0 - 4 * u, t.line, Math.max(3, 0.08 * u), 'Column rule');
  col(c, y0 + 4 * u, c.H - M, cvSecs(c, t, k, ['profile', 'skilldots', 'langs', 'certs', 'interests'], M, lw, { hs: 'serif', profSize: 1.42 }));
  col(c, y0 + 4 * u, c.H - M, cvSecs(c, t, k, ['exp', 'edu', 'awards'], rx, rw, { hs: 'serif', dates: 'above', bullet: 'dash' }));
  motion(c, k);
}

/* 2. Folio */
export function d6CvFolio(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k), P = 3.2 * u;
  c.bg(t.deep);
  box(c, P, P, c.W - 2 * P, c.H - 2 * P, t.paper, 'Paper panel');
  const sw = 34 * u;
  box(c, P, P, sw, c.H - 2 * P, t.soft, 'Side panel');
  const D = 19 * u, cx = P + sw / 2;
  portrait(c, t, cx - D / 2, P + 7 * u, D, D, 'circle', { ring: t.acc, ringW: Math.max(5, 0.16 * u), on: t.paper });
  const sx = P + 4.5 * u, sw2 = sw - 9 * u;
  const nm = T(c, k.name, sx, P + 7 * u + D + 4 * u, sw2, 4.6 * u, t.ink, { face: t.hf, lines: 3, align: 'center', name: 'Name' });
  const rl = T(c, k.role, sx, bot(nm) + 1.2 * u, sw2, 1.35 * u, t.acc, { face: t.lf, lines: 2, align: 'center', name: 'Job title' });
  hr(c, cx - 3 * u, bot(rl) + 2.4 * u, 6 * u, t.acc, Math.max(4, 0.14 * u), 'Name accent');
  col(c, bot(rl) + 5.5 * u, c.H - P - 5 * u, cvSecs(c, t, k, ['contact', 'skillbars', 'langs', 'interests'], sx, sw2, { hs: 'hair', track: mix(t.line, t.soft, 0.2) }));
  const rx = P + sw + 6 * u, rw = c.W - P - 5.5 * u - rx;
  col(c, P + 7 * u, c.H - P - 5 * u, cvSecs(c, t, k, ['profile', 'exp', 'edu', 'certs', 'awards'], rx, rw, { hs: 'hair', dates: 'right' }));
  motion(c, k);
}

/* 3. Monolith */
export function d6CvMonolith(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k), M = 7.5 * u;
  c.bg(t.bg);
  const big = T(c, initials(k.name), c.W * 0.3, 0, c.W * 0.7 - 2 * u, 36 * u, t.acc, { face: t.hf, lines: 1, align: 'right', name: 'Initials art' });
  big.opacity = 0.09;
  c.overlapOk.add(big.id);
  const nm = T(c, k.name, M, 15 * u, c.W - 2 * M, 6.6 * u, t.ink, { face: t.hf, lines: 1, align: 'center', name: 'Name' });
  const rl = T(c, k.role, M, bot(nm) + 1.6 * u, c.W - 2 * M, 1.6 * u, t.acc, { face: { ...t.lf, ls: 0.32 }, lines: 1, align: 'center', name: 'Job title' });
  const ct = T(c, contactLine(k), M, bot(rl) + 2.4 * u, c.W - 2 * M, 1.35 * u, t.mut, { face: t.bf, lines: 2, align: 'center', name: 'Contact' });
  const yr = bot(ct) + 3.4 * u, cx = c.W / 2;
  hr(c, M, yr, cx - M - 2.4 * u, t.line, Math.max(3, 0.08 * u), 'Rule');
  hr(c, cx + 2.4 * u, yr, c.W - M - cx - 2.4 * u, t.line, Math.max(3, 0.08 * u), 'Rule');
  c.path(cx - 1 * u, yr - 1 * u, 2 * u, 2 * u, markD('diamond', 2 * u), t.acc, 'Ornament');
  const pf = T(c, k.sub, M + 8 * u, yr + 3.4 * u, c.W - 2 * M - 16 * u, 1.55 * u, t.ink, { face: { ...t.bf, lineH: 1.6 }, lines: 5, align: 'center', name: 'Profile' });
  const y0 = bot(pf) + 5 * u;
  const lw = 55 * u, rx = M + lw + 6 * u, rw = c.W - M - rx;
  vr(c, M + lw + 3 * u, y0, c.H - M - y0, t.line, Math.max(3, 0.08 * u), 'Column rule');
  col(c, y0, c.H - M, cvSecs(c, t, k, ['exp', 'edu', 'awards'], M, lw, { hs: 'center', dates: 'right' }));
  col(c, y0, c.H - M, cvSecs(c, t, k, ['chips', 'langs', 'certs', 'tools', 'interests'], rx, rw, { hs: 'center', chipOutline: t.acc, chipFill: t.acc }));
  motion(c, k);
}

/* 4. Salon */
export function d6CvSalon(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k), M = 6 * u, ph = 42 * u;
  c.bg(t.bg);
  box(c, 0, 0, c.W, ph, t.soft, 'Header panel');
  c.circle(c.W - 10 * u, 8 * u, 22 * u, withAlpha(t.acc, 0.08), 'Soft circle');
  const D = 29 * u, px = M + 1 * u, py = ph - D * 0.55;
  ring(c, px + D / 2, py + D / 2, D / 2 + 1.2 * u, t.bg, 2.4 * u, 'Frame mat');
  portrait(c, t, px, py, D, D, 'circle', { on: t.paper });
  const nx = px + D + 6 * u, nw = c.W - M - nx;
  const rl = T(c, k.role, nx, 0, nw, 1.5 * u, t.acc, { face: t.lf, lines: 1, name: 'Job title' });
  const nm = T(c, k.name, nx, 0, nw, 6.4 * u, t.ink, { face: t.hf, lines: 2, name: 'Name' });
  nm.y = r2(ph - 4 * u - nm.h); rl.y = r2(nm.y - 1.4 * u - rl.h);
  const cs = contacts(c, t, k, nx, ph + 3 * u, nw / 2 - 1 * u, 1.35 * u, t.mut, { icon: t.acc, max: 2 });
  contacts(c, t, { ...k, phone: undefined, email: undefined }, nx + nw / 2, ph + 3 * u, nw / 2, 1.35 * u, t.mut, { icon: t.acc, max: 2 });
  const y0 = Math.max(py + D + 5 * u, cs.length ? bot(cs[cs.length - 1]!) + 4 * u : 0);
  const cw = 34 * u, gx = 3 * u;
  const sh = { c: withAlpha(t.ink, 0.1), x: 0, y: 0.5 * u, blur: 2.6 * u };
  box(c, M, y0, cw, c.H - M - y0, t.paper, 'Card', 1.4 * u, { shadow: sh });
  box(c, M + cw + gx, y0, c.W - 2 * M - cw - gx, c.H - M - y0, t.paper, 'Card', 1.4 * u, { shadow: sh });
  const ip = 3.6 * u;
  col(c, y0 + ip, c.H - M - ip, cvSecs(c, t, k, ['profile', 'skillseg', 'langs', 'interests'], M + ip, cw - 2 * ip, { hs: 'dot', profSize: 1.4 }));
  const rx = M + cw + gx + ip;
  col(c, y0 + ip, c.H - M - ip, cvSecs(c, t, k, ['exp', 'edu', 'certs'], rx, c.W - M - ip - rx, { hs: 'dot', dates: 'right' }));
  motion(c, k);
}

/* 5. Signature */
export function d6CvSignature(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k);
  c.bg(t.bg);
  const b1 = 3.4 * u, b2 = 4.6 * u;
  box(c, b1, b1, c.W - 2 * b1, c.H - 2 * b1, { t: 'none' }, 'Border', 0, { stroke: { c: t.acc, w: Math.max(5, 0.16 * u) } });
  box(c, b2, b2, c.W - 2 * b2, c.H - 2 * b2, { t: 'none' }, 'Border', 0, { stroke: { c: t.acc, w: Math.max(3, 0.06 * u) } });
  for (const [x, y] of [[b1, b1], [c.W - b1, b1], [b1, c.H - b1], [c.W - b1, c.H - b1]] as const) c.path(x - 1.3 * u, y - 1.3 * u, 2.6 * u, 2.6 * u, markD('diamond', 2.6 * u), t.acc, 'Corner ornament');
  const M = 10 * u, cx = c.W / 2;
  const nm = T(c, k.name, M, 9 * u, c.W - 2 * M, 7.6 * u, t.ink, { face: t.sf, lines: 1, align: 'center', name: 'Name' });
  const rl = T(c, k.role, M, bot(nm) + 1 * u, c.W - 2 * M, 1.5 * u, t.acc, { face: { ...t.lf, ls: 0.3 }, lines: 1, align: 'center', name: 'Job title' });
  const yo = bot(rl) + 2.6 * u;
  hr(c, cx - 14 * u, yo, 11.5 * u, t.acc, Math.max(3, 0.08 * u), 'Ornament line');
  hr(c, cx + 2.5 * u, yo, 11.5 * u, t.acc, Math.max(3, 0.08 * u), 'Ornament line');
  c.path(cx - 0.9 * u, yo - 0.9 * u, 1.8 * u, 1.8 * u, markD('diamond', 1.8 * u), t.acc, 'Ornament');
  const ct = T(c, contactLine(k), M, yo + 2.4 * u, c.W - 2 * M, 1.35 * u, t.mut, { face: t.bf, lines: 2, align: 'center', name: 'Contact' });
  const pf = T(c, k.sub, M + 4 * u, bot(ct) + 3.4 * u, c.W - 2 * M - 8 * u, 1.5 * u, t.ink, { face: { ...t.bf, lineH: 1.6 }, lines: 5, align: 'center', name: 'Profile' });
  const y0 = bot(pf) + 4.6 * u;
  const lw = 50 * u, rx = M + lw + 6 * u, rw = c.W - M - rx;
  vr(c, M + lw + 3 * u, y0, c.H - M - y0, t.line, Math.max(3, 0.08 * u), 'Column rule');
  col(c, y0, c.H - M, cvSecs(c, t, k, ['exp', 'edu'], M, lw, { hs: 'hair', dates: 'right' }));
  col(c, y0, c.H - M, cvSecs(c, t, k, ['skills', 'langs', 'certs', 'awards', 'interests'], rx, rw, { hs: 'hair' }));
  motion(c, k);
}

/* 6. Ledger — margin labels, editorial rows */
export function d6CvLedger(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k), M = 7 * u;
  c.bg(t.bg);
  const nm = T(c, k.name, M, M, c.W * 0.56, 7.4 * u, t.ink, { face: t.hf, lines: 2, name: 'Name' });
  const rl = T(c, k.role, M, bot(nm) + 1.4 * u, c.W * 0.56, 1.5 * u, t.acc, { face: t.lf, lines: 1, name: 'Job title' });
  const cw = 30 * u;
  const cs = contacts(c, t, k, c.W - M - cw, M + 1 * u, cw, 1.35 * u, t.mut, { align: 'right', icon: t.acc });
  const yh = Math.max(bot(rl), cs.length ? bot(cs[cs.length - 1]!) : 0) + 3.6 * u;
  hr(c, M, yh, c.W - 2 * M, t.ink, Math.max(6, 0.22 * u), 'Header rule');
  const lx = M, lw = 20 * u, rx = M + 24 * u, rw = c.W - M - rx;
  const secs = cvSecs(c, t, k, ['profile', 'exp', 'edu', 'chips', 'langs', 'awards'], rx, rw, { hs: 'plain', dates: 'right', profSize: 1.75, profFace: { ...t.hf, upper: false, ls: 0, lineH: 1.35, weight: 400 }, chipFill: t.soft });
  const real = cvSecsTitles(k);
  const rows = secs.map((s, i) => rowFor(c, t, s.items, real[i] ?? '', i, lx, lw, M));
  col(c, yh + 4.5 * u, c.H - M, rows.map((g) => ({ items: [g] })), { gs: 4.4, spread: 3 });
  motion(c, k);
}
function cvSecsTitles(k: Copy) {
  const out: string[] = [];
  if (k.sub) out.push('Profile');
  if (k.jobs?.length) out.push('Experience');
  if (k.edu?.length) out.push('Education');
  if (k.skills?.length) out.push('Skills');
  if (k.langs?.length) out.push('Languages');
  if (k.labels?.awards) out.push('Awards');
  return out;
}
function rowFor(c: Ctx, t: Th, items: G[], title: string, i: number, lx: number, lw: number, M: number): G {
  const u = c.u, ROM = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];
  return (kk) => {
    const content = stackG(c, items, 1.6 * u)(kk);
    const top = Math.min(...content.map((o) => o.y));
    const n = T(c, ROM[i] ?? '', lx, top - 0.3 * u, 4 * u, 1.9 * u * Math.max(kk, 0.85), t.acc, { face: { ...t.hf, upper: false }, lines: 1, name: 'Section numeral' });
    const lb = T(c, title, lx + 4.6 * u, top + 0.1 * u, lw - 4.6 * u, 1.3 * u * Math.max(kk, 0.85), t.ink, { face: t.lf, lines: 2, name: 'Section title' });
    const rule = hr(c, lx, top - 2.2 * u * Math.max(kk, 0.8), c.W - 2 * M, t.line, Math.max(3, 0.08 * u), 'Section rule');
    return [rule, n, lb, ...content];
  };
}

/* 7. Emboss — card on tinted paper with a ribbon tab */
export function d6CvEmboss(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k), P = 5 * u;
  c.bg(t.soft);
  box(c, P, P, c.W - 2 * P, c.H - 2 * P, t.paper, 'Card', 1.2 * u, { shadow: { c: withAlpha(t.ink, 0.12), x: 0, y: 0.6 * u, blur: 3.2 * u } });
  const rw0 = 12 * u, rh = 27 * u, rx0 = P + 6 * u;
  c.path(rx0, P, rw0, rh, `M0 0H${rw0}V${rh}L${rw0 / 2} ${rh - 3.4 * u}L0 ${rh}Z`, t.deep, 'Ribbon tab');
  const ini = T(c, initials(k.name), rx0, 0, rw0, 4.4 * u, t.onDeep, { face: t.hf, lines: 1, align: 'center', name: 'Monogram' });
  ini.y = r2(P + rh - 3.4 * u - 3 * u - ini.h);
  const nx = rx0 + rw0 + 5 * u, nw = c.W - P - 6 * u - nx;
  const nm = T(c, k.name, nx, P + 6 * u, nw, 6.2 * u, t.ink, { face: t.hf, lines: 2, name: 'Name' });
  const rl = T(c, k.role, nx, bot(nm) + 1.2 * u, nw, 1.5 * u, t.acc, { face: t.lf, lines: 1, name: 'Job title' });
  const half = nw / 2;
  const a = contacts(c, t, k, nx, bot(rl) + 2.8 * u, half - 1 * u, 1.32 * u, t.mut, { icon: t.acc, max: 2 });
  const b = contacts(c, t, { ...k, phone: undefined, email: undefined }, nx + half, bot(rl) + 2.8 * u, half, 1.32 * u, t.mut, { icon: t.acc, max: 2 });
  const yh = Math.max(P + rh, ...[...a, ...b].map(bot)) + 4 * u;
  const ix = P + 6 * u, iw = c.W - 2 * P - 12 * u;
  const pf = T(c, k.sub, ix, yh, iw, 1.5 * u, t.ink, { face: { ...t.bf, lineH: 1.6 }, lines: 5, name: 'Profile' });
  const y0 = bot(pf) + 4 * u;
  hr(c, ix, y0 - 1.8 * u, iw, t.line, Math.max(3, 0.08 * u), 'Rule');
  const lw = 50 * u;
  col(c, y0 + 1.5 * u, c.H - P - 5 * u, cvSecs(c, t, k, ['exp', 'edu'], ix, lw, { hs: 'tab', dates: 'right', fill: t.deep, onFill: t.onDeep }));
  const rx = ix + lw + 5 * u;
  col(c, y0 + 1.5 * u, c.H - P - 5 * u, cvSecs(c, t, k, ['skillseg', 'langs', 'certs', 'interests'], rx, ix + iw - rx, { hs: 'tab', fill: t.deep, onFill: t.onDeep }));
  motion(c, k);
}

/* 8. Archway — arched sidebar */
export function d6CvArchway(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k);
  c.bg(t.bg);
  const sx = 5 * u, sy = 5 * u, sw = 33 * u, sh = c.H - sy;
  c.path(sx, sy, sw, sh, archD(sw, sh), t.deep, 'Arched sidebar');
  const pw = sw - 8 * u, phh = 31 * u;
  c.path(sx + 2.6 * u, sy + 2.6 * u, sw - 5.2 * u, phh + 2.8 * u, archD(sw - 5.2 * u, phh + 2.8 * u), { t: 'none' }, 'Arch line', { stroke: { c: t.accDeep, w: Math.max(4, 0.12 * u) } });
  portrait(c, t, sx + 4 * u, sy + 4 * u, pw, phh, 'arch', { on: mix(t.deep, '#ffffff', 0.85) });
  const ix = sx + 4 * u, iw = sw - 8 * u;
  col(c, sy + phh + 10 * u, c.H - 6 * u, cvSecs(c, t, k, ['contact', 'skillbars', 'langs', 'interests'], ix, iw, { hs: 'hair', ink: t.onDeep, mut: t.mutDeep, acc: t.accDeep, line: withAlpha(t.onDeep, 0.3), track: withAlpha(t.onDeep, 0.22), barCol: t.accDeep }));
  const mx = sx + sw + 6 * u, mw = c.W - 6 * u - mx;
  const nm = T(c, k.name, mx, 9 * u, mw, 6.6 * u, t.ink, { face: t.hf, lines: 2, name: 'Name' });
  const rl = T(c, k.role, mx, bot(nm) + 1.4 * u, mw, 1.5 * u, t.acc, { face: t.lf, lines: 1, name: 'Job title' });
  hr(c, mx, bot(rl) + 2.6 * u, 8 * u, t.acc, Math.max(5, 0.16 * u), 'Name accent');
  col(c, bot(rl) + 6 * u, c.H - 6 * u, cvSecs(c, t, k, ['profile', 'exp', 'edu', 'certs'], mx, mw, { hs: 'serif', dates: 'meta' }));
  motion(c, k);
}

/* 9. Deco — sunburst header with a stepped plaque */
export function d6CvDeco(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k), hh = 40 * u, cx = c.W / 2;
  c.bg(t.bg);
  box(c, 0, 0, c.W, hh, t.deep, 'Header');
  let rays = '';
  const n = 26, R = c.W * 0.75;
  for (let i = 0; i < n; i++) {
    const a0 = Math.PI + (Math.PI * i) / n, a1 = a0 + (Math.PI / n) * 0.45;
    rays += `M${r2(cx)} ${r2(hh)}L${r2(cx + R * Math.cos(a0))} ${r2(hh + R * Math.sin(a0))}L${r2(cx + R * Math.cos(a1))} ${r2(hh + R * Math.sin(a1))}Z`;
  }
  c.path(0, 0, c.W, hh, rays, withAlpha(t.accDeep, 0.16), 'Sunburst', { mask: undefined });
  const pw = 64 * u, phh = 24 * u, px = cx - pw / 2, py = 8 * u, s = 2.2 * u;
  const step = `M${s} 0H${pw - s}V${s}H${pw}V${phh - s}H${pw - s}V${phh}H${s}V${phh - s}H0V${s}H${s}Z`;
  c.path(px, py, pw, phh, step, t.deep, 'Plaque', { stroke: { c: t.accDeep, w: Math.max(4, 0.12 * u) } });
  c.path(px + 1.2 * u, py + 1.2 * u, pw - 2.4 * u, phh - 2.4 * u, `M${s} 0H${pw - 2.4 * u - s}V${s}H${pw - 2.4 * u}V${phh - 2.4 * u - s}H${pw - 2.4 * u - s}V${phh - 2.4 * u}H${s}V${phh - 2.4 * u - s}H0V${s}H${s}Z`, { t: 'none' }, 'Plaque line', { stroke: { c: withAlpha(t.accDeep, 0.6), w: Math.max(3, 0.05 * u) } });
  const nm = T(c, k.name, px + 4 * u, 0, pw - 8 * u, 5.4 * u, t.onDeep, { face: t.hf, lines: 2, align: 'center', name: 'Name' });
  const rl = T(c, k.role, px + 4 * u, 0, pw - 8 * u, 1.4 * u, t.accDeep, { face: { ...t.lf, ls: 0.3 }, lines: 1, align: 'center', name: 'Job title' });
  const tot = nm.h + 1.6 * u + rl.h;
  nm.y = r2(py + (phh - tot) / 2); rl.y = r2(nm.y + nm.h + 1.6 * u);
  const ct = T(c, contactLine(k), 6 * u, hh + 3 * u, c.W - 12 * u, 1.35 * u, t.mut, { face: t.bf, lines: 2, align: 'center', name: 'Contact' });
  const yr = bot(ct) + 2.8 * u;
  hr(c, 6 * u, yr, c.W - 12 * u, t.acc, Math.max(4, 0.1 * u), 'Rule');
  hr(c, 6 * u, yr + 0.8 * u, c.W - 12 * u, t.acc, Math.max(3, 0.05 * u), 'Rule');
  const M = 7 * u, y0 = yr + 5 * u;
  box(c, 0, c.H - 2 * u, c.W, 2 * u, t.deep, 'Footer band');
  const lw = 55 * u, rx = M + lw + 6 * u;
  col(c, y0, c.H - 6 * u, cvSecs(c, t, k, ['profile', 'exp', 'edu'], M, lw, { hs: 'center', dates: 'right' }));
  col(c, y0, c.H - 6 * u, cvSecs(c, t, k, ['skilldots', 'langs', 'awards', 'interests'], rx, c.W - M - rx, { hs: 'center' }));
  motion(c, k);
}
void head; void (0 as unknown as Obj);
