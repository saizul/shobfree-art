/**
 * W5-H cover letters (A4 / US Letter): nine header systems sharing one fitted letter body
 * (date, recipient, salutation, paragraphs, sign-off, signature, name).
 * Copy: name, role, phone, email, web, place, date, body (paragraphs split on '\n'),
 * labels.to ("Name|Title|Company|Street|City"), labels.dear, labels.close, labels.skills ("a|b|c"), labels.sig (script font id).
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { th, T, vs, box, hr, vr, sp, lab, on, tint, mix, faceOf, contacts, frame, vmid, r2, mark, type Th } from './w5h-kit.ts';

const initials = (n?: string) => (n ?? '').split(/\s+/).filter(Boolean).map((w) => w[0]).join('').slice(0, 2).toUpperCase();

/** The letter itself, fitted to [y0, y1]. */
function letterBody(c: Ctx, k: Copy, t: Th, x: number, w: number, y0: number, y1: number, o: { ink?: string; mut?: string; acc?: string; center?: boolean } = {}) {
  const u = c.u, ink = o.ink ?? t.ink, mut = o.mut ?? t.mut, acc = o.acc ?? t.acc;
  const to = sp(lab(k, 'to')).filter(Boolean);
  const paras = (k.body ?? '').split('\n').filter(Boolean);
  const sig = faceOf(lab(k, 'sig', 'great-vibes'), 400);
  const bs = 1.98 * u;
  return vs(c, x, w, y0, y1, [
    { s: k.date, size: bs, color: mut, face: t.bf, name: 'Date', lines: 1 },
    ...to.map((s, i) => ({ s, size: bs, color: i === 0 ? ink : mut, face: i === 0 ? { ...t.bf, weight: 700 } : t.bf, name: `Recipient line ${i + 1}`, lines: 1, gap: i === 0 ? 2.6 : 0.2 })),
    { s: lab(k, 'dear', 'Dear Hiring Manager,'), size: bs, color: ink, face: { ...t.bf, weight: 700 }, name: 'Salutation', lines: 1, gap: 2.6 },
    ...paras.map((s, i) => ({ s, size: bs, color: ink, face: { ...t.bf, lineH: 1.6 }, name: `Paragraph ${i + 1}`, gap: 1.5 })),
    { s: lab(k, 'close', 'Kind regards,'), size: bs, color: ink, face: t.bf, name: 'Sign-off', lines: 1, gap: 2.2 },
    { s: k.name, size: 3.6 * u, color: acc, face: sig, name: 'Signature', lines: 1, gap: 0.4 },
    { s: k.name, size: bs, color: ink, face: { ...t.bf, weight: 700 }, name: 'Printed name', lines: 1, gap: 0.2 },
  ], { anchor: 'top', align: o.center ? 'left' : 'left' });
}
const M0 = (c: Ctx) => 8.5 * c.u;

/* 1. sidebar */
export function h5ClSidebar(c: Ctx, k: Copy) {
  const u = c.u, M = M0(c), sw = c.W * 0.31;
  const side = lab(k, 'side') === 'soft' ? tint(c.pal.accent, c.pal.bg, 0.86) : c.pal.accent;
  box(c, 0, 0, sw, c.H, side, 'Sidebar');
  const ts = th(c, k, side), t = th(c, k);
  const x = 4.6 * u, w = sw - 9.2 * u;
  vs(c, x, w, M, M + 40 * u, [
    { s: k.name, size: 5.2 * u, color: ts.ink, face: t.hf, name: 'Name', lines: 3 },
    { s: k.role, size: 2 * u, color: ts.ink, face: t.lf, name: 'Job title', lines: 2, gap: 1.6 },
    (kk) => [hr(c, x, 0, 8 * u, ts.ink, 0.3 * u, 'Name rule')],
  ], { anchor: 'top', gap: 2 });
  T(c, lab(k, 'contactLbl', 'Contact'), x, c.H * 0.36, w, 1.6 * u, ts.ink, { name: 'Contact heading', face: t.lf, lines: 1 });
  contacts(c, k, x, c.H * 0.36 + 3.6 * u, w, 1.6 * u, ts.ink, ts.ink);
  const sk = sp(lab(k, 'skills')).filter(Boolean);
  if (sk.length) {
    const sy = c.H * 0.6;
    T(c, lab(k, 'skillsLbl', 'Strengths'), x, sy, w, 1.6 * u, ts.ink, { name: 'Skills heading', face: t.lf, lines: 1 });
    sk.forEach((s, i) => {
      const yy = sy + 4 * u + i * 3.6 * u;
      c.circle(x + 0.5 * u, yy + 1.05 * u, 0.45 * u, ts.ink, 'Bullet');
      T(c, s, x + 2 * u, yy, w - 2 * u, 1.6 * u, ts.ink, { name: `Skill ${i + 1}`, lines: 1 });
    });
  }
  letterBody(c, k, t, sw + 6 * u, c.W - sw - 6 * u - M, M + 2 * u, c.H - M);
}

/* 2. top band */
export function h5ClBand(c: Ctx, k: Copy) {
  const u = c.u, M = M0(c), t = th(c, k), bh = 24 * u;
  const band = lab(k, 'band', 'accent') === 'ink' ? t.ink : c.pal.accent;
  box(c, 0, 0, c.W, bh, band, 'Header band');
  const tb = th(c, k, band);
  const n = T(c, k.name, M, 0, c.W * 0.62, 5.6 * u, tb.ink, { name: 'Name', face: t.hf, lines: 1 });
  const r = T(c, k.role, M, 0, c.W * 0.62, 2 * u, tb.ink, { name: 'Job title', face: t.lf, lines: 1 });
  const tot = n.h + 1.2 * u + r.h; n.y = r2((bh - tot) / 2); r.y = r2(n.y + n.h + 1.2 * u);
  box(c, 0, bh, c.W, 6.4 * u, tint(c.pal.accent, c.pal.bg, 0.88), 'Contact strip');
  contacts(c, k, M, bh + 2.1 * u, c.W - 2 * M, 1.5 * u, on(c, tint(c.pal.accent, c.pal.bg, 0.88)), t.acc, { dir: 'row' });
  letterBody(c, k, t, M, c.W - 2 * M, bh + 13 * u, c.H - M);
}

/* 3. monogram, centred header */
export function h5ClMono(c: Ctx, k: Copy) {
  const u = c.u, M = M0(c), t = th(c, k), cx = c.W / 2;
  const R = 5 * u;
  c.circle(cx, M + R, R, { t: 'none' }, 'Monogram ring', { stroke: { c: t.fill, w: 0.25 * u } });
  vmid(T(c, initials(k.name), cx - R, 0, 2 * R, 3.6 * u, t.acc, { name: 'Monogram', face: t.hf, lines: 1, align: 'center' }), M + R);
  const n = T(c, k.name, M, M + 2 * R + 2.4 * u, c.W - 2 * M, 4.6 * u, t.ink, { name: 'Name', face: t.hf, lines: 1, align: 'center' });
  const r = T(c, k.role, M, n.y + n.h + 0.8 * u, c.W - 2 * M, 1.8 * u, t.acc, { name: 'Job title', face: t.lf, lines: 1, align: 'center' });
  const cl = [k.phone, k.email, k.web, k.place].filter(Boolean).join('   ·   ');
  hr(c, M, r.y + r.h + 2.4 * u, c.W - 2 * M, t.line, 0.12 * u, 'Top rule');
  const ct = T(c, cl, M, r.y + r.h + 3.6 * u, c.W - 2 * M, 1.5 * u, t.mut, { name: 'Contact line', lines: 2, align: 'center' });
  hr(c, M, ct.y + ct.h + 1.4 * u, c.W - 2 * M, t.line, 0.12 * u, 'Bottom rule');
  const cw = c.W * 0.68;
  letterBody(c, k, t, cx - cw / 2, cw, ct.y + ct.h + 6 * u, c.H - M);
}

/* 4. split headline name */
export function h5ClSplit(c: Ctx, k: Copy) {
  const u = c.u, M = M0(c), t = th(c, k);
  const [first, ...rest] = (k.name ?? '').split(' ');
  const a = T(c, first, M, M, c.W * 0.55, 7.4 * u, t.ink, { name: 'First name', face: t.hf, lines: 1 });
  const b = T(c, rest.join(' '), M, a.y + a.h - 0.4 * u, c.W * 0.55, 7.4 * u, t.acc, { name: 'Last name', face: t.hf, lines: 1 });
  const r = T(c, k.role, M, b.y + b.h + 1 * u, c.W * 0.55, 1.9 * u, t.mut, { name: 'Job title', face: t.lf, lines: 1 });
  const cx = c.W * 0.62;
  const cts = contacts(c, k, cx, M + 1.6 * u, c.W - M - cx, 1.5 * u, t.ink, t.acc);
  const yb = Math.max(r.y + r.h, ...cts.map((o: Obj) => o.y + o.h)) + 3 * u;
  box(c, M, yb, 14 * u, 0.7 * u, t.fill, 'Accent rule');
  hr(c, M + 15 * u, yb + 0.35 * u, c.W - 2 * M - 15 * u, t.line, 0.12 * u, 'Rule');
  letterBody(c, k, t, M, c.W - 2 * M, yb + 5 * u, c.H - M);
}

/* 5. Swiss margin labels */
export function h5ClSwiss(c: Ctx, k: Copy) {
  const u = c.u, M = M0(c), t = th(c, k), lc = c.W * 0.28;
  T(c, k.name, M, M, c.W - 2 * M, 6.4 * u, t.ink, { name: 'Name', face: t.hf, lines: 1 });
  const y1 = M + 9.6 * u;
  hr(c, M, y1, c.W - 2 * M, t.ink, 0.35 * u, 'Heavy rule');
  const rows: [string, string | undefined][] = [[lab(k, 'roleLbl', 'Role'), k.role], [lab(k, 'mailLbl', 'Email'), k.email], [lab(k, 'phoneLbl', 'Phone'), k.phone], [lab(k, 'webLbl', 'Web'), k.web ?? k.place]];
  let y = y1 + 2.4 * u;
  rows.filter((r) => r[1]).forEach(([l, v], i) => {
    T(c, l, M, y, lc - M - 2 * u, 1.5 * u, t.acc, { name: `Label ${i + 1}`, face: t.lf, lines: 1 });
    T(c, v, lc, y, c.W - M - lc, 1.6 * u, t.ink, { name: `Detail ${i + 1}`, lines: 1 });
    y += 3.2 * u;
  });
  hr(c, M, y + 1 * u, c.W - 2 * M, t.line, 0.12 * u, 'Rule');
  T(c, lab(k, 'letterLbl', 'Letter'), M, y + 4.4 * u, lc - M - 2 * u, 1.5 * u, t.acc, { name: 'Letter label', face: t.lf, lines: 1 });
  letterBody(c, k, t, lc, c.W - M - lc, y + 4 * u, c.H - M);
}

/* 6. card on tinted page with photo frame */
export function h5ClCard(c: Ctx, k: Copy) {
  const u = c.u, t0 = th(c, k), m = 5 * u;
  c.bg(tint(c.pal.accent, c.pal.bg, 0.8));
  box(c, m, m, c.W - 2 * m, c.H - 2 * m, c.pal.surface, 'Letter card', 1.6 * u, { shadow: { c: 'rgba(15,23,42,0.12)', x: 0, y: 0.6 * u, blur: 2.4 * u } });
  const t = th(c, k, c.pal.surface);
  const P = m + 5 * u, ps = 15 * u;
  frame(c, P, P, ps, ps, 'circle', 'none', { name: 'Profile photo frame' });
  const n = T(c, k.name, P + ps + 4 * u, 0, c.W - 2 * P - ps - 4 * u, 5 * u, t.ink, { name: 'Name', face: t.hf, lines: 1 });
  const r = T(c, k.role, P + ps + 4 * u, 0, c.W - 2 * P - ps - 4 * u, 1.9 * u, t.acc, { name: 'Job title', face: t.lf, lines: 1 });
  const tot = n.h + r.h + 1 * u; n.y = r2(P + (ps - tot) / 2); r.y = r2(n.y + n.h + 1 * u);
  box(c, P, P + ps + 3 * u, c.W - 2 * P, 6 * u, tint(c.pal.accent, c.pal.surface, 0.9), 'Contact bar', 3 * u);
  contacts(c, k, P + 2 * u, P + ps + 4.8 * u, c.W - 2 * P - 4 * u, 1.45 * u, on(c, tint(c.pal.accent, c.pal.surface, 0.9)), t.acc, { dir: 'row' });
  letterBody(c, k, t, P, c.W - 2 * P, P + ps + 13 * u, c.H - P);
  void t0;
}

/* 7. classic serif */
export function h5ClClassic(c: Ctx, k: Copy) {
  const u = c.u, M = M0(c), t = th(c, k), cx = c.W / 2;
  const n = T(c, k.name, M, M, c.W - 2 * M, 4.4 * u, t.ink, { name: 'Name', face: { ...t.hf, ls: 0.12, upper: true }, lines: 1, align: 'center' });
  const yy = n.y + n.h + 1.6 * u;
  hr(c, M, yy, c.W - 2 * M, t.fill, 0.2 * u, 'Double rule top');
  hr(c, M, yy + 0.8 * u, c.W - 2 * M, t.fill, 0.1 * u, 'Double rule bottom');
  const cl = [k.place, k.phone, k.email].filter(Boolean).join('  |  ');
  const ct = T(c, cl, M, yy + 2.2 * u, c.W - 2 * M, 1.5 * u, t.mut, { name: 'Contact line', lines: 2, align: 'center' });
  T(c, k.role, M, ct.y + ct.h + 0.8 * u, c.W - 2 * M, 1.6 * u, t.acc, { name: 'Job title', face: { ...t.bf, italic: true }, lines: 1, align: 'center', italic: true });
  void cx;
  letterBody(c, k, t, M + 2 * u, c.W - 2 * M - 4 * u, ct.y + ct.h + 7 * u, c.H - M);
  hr(c, c.W / 2 - 6 * u, c.H - M * 0.55, 12 * u, t.fill, 0.15 * u, 'Footer ornament');
}

/* 8. bold corner block */
export function h5ClBold(c: Ctx, k: Copy) {
  const u = c.u, M = M0(c), t = th(c, k);
  const bw = c.W * 0.42, bh = 30 * u;
  c.path(0, 0, bw, bh, `M0 0H${r2(bw)}L${r2(bw - 10 * u)} ${r2(bh)}H0Z`, t.fill, 'Corner block');
  c.path(bw - 9 * u, 0, 14 * u, bh * 0.6, `M${r2(9 * u)} 0H${r2(14 * u)}L${r2(14 * u - 6 * u)} ${r2(bh * 0.6)}H0Z`, mix(c.pal.accent2, c.pal.bg, 0.2), 'Corner accent');
  vmid(T(c, initials(k.name), M * 0.7, 0, bw * 0.6, 10 * u, t.onFill, { name: 'Initials', face: t.hf, lines: 1 }), bh / 2);
  const x = bw + 4 * u;
  const n = T(c, k.name, x, M, c.W - M - x, 4.8 * u, t.ink, { name: 'Name', face: t.hf, lines: 2 });
  T(c, k.role, x, n.y + n.h + 0.8 * u, c.W - M - x, 1.8 * u, t.acc, { name: 'Job title', face: t.lf, lines: 1 });
  contacts(c, k, M, bh + 3 * u, c.W - 2 * M, 1.45 * u, t.ink, t.acc, { dir: 'row' });
  hr(c, M, bh + 8.6 * u, c.W - 2 * M, t.line, 0.12 * u, 'Rule');
  letterBody(c, k, t, M, c.W - 2 * M, bh + 12 * u, c.H - M);
}

/* 9. minimal header + footer contact band */
export function h5ClFooter(c: Ctx, k: Copy) {
  const u = c.u, M = M0(c), t = th(c, k), fh = 10 * u;
  mark(c, M, M, 5 * u, t.fill, Number(lab(k, 'mark', '0')), 'Personal mark');
  const n = T(c, k.name, M + 7.4 * u, M - 0.6 * u, c.W * 0.6, 3.6 * u, t.ink, { name: 'Name', face: t.hf, lines: 1 });
  T(c, k.role, M + 7.4 * u, n.y + n.h + 0.2 * u, c.W * 0.6, 1.6 * u, t.mut, { name: 'Job title', face: t.lf, lines: 1 });
  box(c, 0, c.H - fh, c.W, fh, t.fill, 'Footer band');
  contacts(c, k, M, c.H - fh / 2 - 0.8 * u, c.W - 2 * M, 1.45 * u, t.onFill, t.onFill, { dir: 'row' });
  vr(c, M + 0.15 * u, M + 10 * u, c.H - fh - M * 1.6 - 10 * u, tint(c.pal.accent, c.pal.bg, 0.5), 0.3 * u, 'Margin rail');
  letterBody(c, k, t, M + 4 * u, c.W - 2 * M - 4 * u, M + 11 * u, c.H - fh - 5 * u);
}
