/**
 * W6-D professional resumes (A4): Executive (key-result tiles), Clean ATS (single column), Timeline Track (date gutter
 * + rail), Skill Matrix (level grid), Icon Rail (section badges on a rail), Compact Two-Column (banded heads),
 * Impact Cards (result per role), Academic (dated entries, publications).
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy, Job } from '../copy.ts';
import { th, T, bot, box, hr, vr, vmid, col, cvSecs, stackG, contacts, contactGrid, initials, list, lab, stats, stat, behind, head, job, edu, mix, motion, r2, type G, type Sec, type Th } from './w6d-kit.ts';

const contactLine = (k: Copy) => [k.phone, k.email, k.web, k.place].filter(Boolean).join('   |   ');

/* 10. Executive */
export function d6CvExecutive(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k), M = 6.5 * u;
  c.bg(t.bg);
  const nm = T(c, k.name, M, M, 55 * u, 6.4 * u, t.ink, { face: t.hf, lines: 2, name: 'Name' });
  const rl = T(c, k.role, M, bot(nm) + 1.2 * u, 55 * u, 1.6 * u, t.acc, { face: t.lf, lines: 1, name: 'Job title' });
  const gx = c.W - M - 32 * u;
  const cs = contacts(c, t, k, gx, M + 0.6 * u, 32 * u, 1.35 * u, t.mut, { icon: t.acc, gap: 0.9 * u });
  const yh = Math.max(bot(rl), ...cs.map(bot)) + 3 * u;
  hr(c, M, yh, c.W - 2 * M, t.ink, Math.max(8, 0.3 * u), 'Header rule');
  const pf = T(c, k.sub, M, yh + 3 * u, c.W - 2 * M, 1.5 * u, t.ink, { face: { ...t.bf, lineH: 1.6 }, lines: 4, name: 'Profile' });
  const ss = stats(k).slice(0, 3), g = 2 * u, tw = (c.W - 2 * M - 2 * g) / 3, ty = bot(pf) + 3.2 * u, th0 = 12 * u;
  ss.forEach((s, i) => {
    const x = M + i * (tw + g);
    box(c, x, ty, tw, th0, t.soft, 'Result tile', 0.6 * u);
    box(c, x, ty, 0.6 * u, th0, t.acc, 'Result accent');
    const o = stat(c, t, x + 3 * u, tw - 5 * u, s.v, s.l, { size: 3.6 });
    const h = bot(o[1]!) - o[0]!.y;
    const dy = ty + (th0 - h) / 2 - o[0]!.y;
    for (const q of o) q.y = r2(q.y + dy);
  });
  const y0 = ty + th0 + 4.5 * u, lw = 57 * u, rx = M + lw + 5 * u;
  col(c, y0, c.H - M, cvSecs(c, t, k, ['exp', 'edu'], M, lw, { hs: 'thick', dates: 'right' }));
  col(c, y0, c.H - M, cvSecs(c, t, k, ['expertise', 'certs', 'langs', 'tools'], rx, c.W - M - rx, { hs: 'thick', titles: { expertise: 'Core skills' } }));
  motion(c, k);
}

/* 11. Clean ATS */
export function d6CvAts(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k), M = 8 * u;
  c.bg(t.bg);
  const nm = T(c, k.name, M, M, c.W - 2 * M, 5.8 * u, t.ink, { face: t.hf, lines: 1, name: 'Name' });
  const rl = T(c, k.role, M, bot(nm) + 1 * u, c.W - 2 * M, 2 * u, t.acc, { face: { ...t.bf, weight: 500 }, lines: 1, name: 'Job title' });
  const ct = T(c, contactLine(k), M, bot(rl) + 1.4 * u, c.W - 2 * M, 1.38 * u, t.mut, { face: t.bf, lines: 2, name: 'Contact' });
  hr(c, M, bot(ct) + 2.4 * u, c.W - 2 * M, t.ink, Math.max(4, 0.12 * u), 'Header rule');
  col(c, bot(ct) + 5 * u, c.H - M, cvSecs(c, t, k, ['profile', 'exp', 'edu', 'skillinline', 'certs', 'langs'], M, c.W - 2 * M, { hs: 'hair', dates: 'right', titles: { profile: 'Summary', exp: 'Work experience' } }), { kMax: 1.3, spread: 4 });
  motion(c, k);
}

/* 12. Timeline Track */
export function d6CvTimeline(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k), M = 6.5 * u;
  c.bg(t.bg);
  box(c, 0, 0, c.W, 1.2 * u, t.fill, 'Top bar');
  const lw0 = 40 * u;
  const nm = T(c, k.name, M, M + 1 * u, lw0, 6 * u, t.ink, { face: t.hf, lines: 2, name: 'Name' });
  const rl = T(c, k.role, M, bot(nm) + 1.2 * u, lw0, 1.5 * u, t.acc, { face: t.lf, lines: 2, name: 'Job title' });
  const px = M + lw0 + 5 * u, pw = c.W - M - px;
  const pf = T(c, k.sub, px, M + 1.4 * u, pw, 1.45 * u, t.mut, { face: { ...t.bf, lineH: 1.6 }, lines: 7, name: 'Profile' });
  const yh = Math.max(bot(rl), bot(pf));
  vr(c, px - 2.5 * u, M + 1 * u, yh - M - 1 * u, t.line, Math.max(3, 0.1 * u), 'Header divider');
  const ct = contacts(c, t, k, M, yh + 3.4 * u, c.W - 2 * M, 1.3 * u, t.ink, { dir: 'row', icon: t.acc });
  const y0 = Math.max(...ct.map(bot)) + 3.4 * u;
  box(c, 0, y0 - 1.6 * u, c.W, 0.12 * u + 2, t.line, 'Divider');
  const gw = 11 * u, lx = M + gw + 3 * u, mw = 47 * u, rx = M + gw + 3 * u + mw + 5 * u;
  const dated = (j: Job, isEdu = false): G => (kk) => {
    const g = isEdu ? edu(c, t, lx + 2.4 * u, mw - 2.4 * u, j)(kk) : job(c, t, lx + 2.4 * u, mw - 2.4 * u, j, { dates: 'none' })(kk);
    const d = T(c, j.when.replace(' – ', '\n'), M, 0, gw, 1.3 * u * Math.max(kk, 0.85), t.acc, { face: { ...t.bf, weight: 700 }, lines: 2, align: 'right', name: 'Dates' });
    const dot = c.circle(lx, g[0]!.y + 1 * u, 0.8 * u, t.fill, 'Timeline dot', { stroke: { c: t.bg, w: 0.35 * u } });
    d.y = g[0]!.y;
    return [dot, d, ...g];
  };
  const secs: Sec[] = [
    { head: head(c, t, 'Experience', lx + 2.4 * u, mw - 2.4 * u, 'num', { n: 1 }), items: (k.jobs ?? []).map((j) => dated(j)) },
    { head: head(c, t, 'Education', lx + 2.4 * u, mw - 2.4 * u, 'num', { n: 2 }), items: (k.edu ?? []).map((j) => dated(j, true)) },
  ];
  col(c, y0 + 1.5 * u, c.H - M, secs);
  const dots = c.page.objects.filter((o) => o.name === 'Timeline dot');
  if (dots.length > 1) behind(c, box(c, lx - 0.1 * u, dots[0]!.y, 0.2 * u, dots[dots.length - 1]!.y - dots[0]!.y, t.line, 'Timeline line'), dots);
  col(c, y0 + 1.5 * u, c.H - M, cvSecs(c, t, k, ['skillbars', 'langs', 'certs', 'interests'], rx, c.W - M - rx, { hs: 'num', n0: 3 }));
  motion(c, k);
}

/* 13. Skill Matrix */
export function d6CvMatrix(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k), M = 6.5 * u, bh = 25 * u;
  c.bg(t.bg);
  box(c, 0, 0, c.W, bh, t.deep, 'Header band');
  const gridD = Array.from({ length: 12 }, (_, i) => `M${r2(c.W - 30 * u + i * 2.5 * u)} 0h${r2(0.12 * u)}v${r2(bh)}h${r2(-0.12 * u)}Z`).join('');
  c.path(0, 0, c.W, bh, gridD, mix(t.deep, t.onDeep, 0.12), 'Grid lines');
  const nm = T(c, k.name, M, M, c.W * 0.62, 5.8 * u, t.onDeep, { face: t.hf, lines: 1, name: 'Name' });
  T(c, k.role, M, bot(nm) + 1 * u, c.W * 0.62, 1.5 * u, t.accDeep, { face: t.lf, lines: 1, name: 'Job title' });
  contacts(c, t, k, M, bh - 4.6 * u, c.W - 2 * M, 1.28 * u, t.onDeep, { dir: 'row', icon: t.accDeep });
  const pf = T(c, k.sub, M, bh + 3.6 * u, c.W - 2 * M, 1.45 * u, t.ink, { face: { ...t.bf, lineH: 1.6 }, lines: 4, name: 'Profile' });
  const y0 = bot(pf) + 4 * u;
  const lw = 50 * u, rx = M + lw + 5 * u, rw = c.W - M - rx;
  const matrix: G = (kk) => {
    const out: Obj[] = [];
    const sk = (k.skills ?? []).slice(0, 8), n = 5, cs = 2.1 * u, cg = 0.5 * u, gw = n * cs + (n - 1) * cg;
    const hd = ['1', '2', '3', '4', '5'].map((s, i) => T(c, s, rx + rw - gw + i * (cs + cg), 0, cs, 1.25 * u, t.mut, { face: t.bf, lines: 1, align: 'center', name: 'Level number' }));
    out.push(...hd);
    let y = bot(hd[0]!) + 0.6 * u;
    sk.forEach((s, i) => {
      const v = Math.max(1, Math.round([0.92, 0.84, 0.78, 0.72, 0.88, 0.68, 0.64, 0.8][i % 8]! * n));
      const tx = T(c, s, rx, y, rw - gw - 1.5 * u, 1.35 * u * Math.max(kk, 0.85), t.ink, { face: t.bf, lines: 1, name: 'Skill' });
      const rh = Math.max(tx.h, cs) + 0.8 * u;
      if (i % 2 === 0) out.push(box(c, rx - 0.8 * u, y - 0.4 * u, rw + 1.6 * u, rh, t.soft, 'Row tint'));
      tx.y = r2(y + (rh - 0.8 * u - tx.h) / 2);
      for (let j = 0; j < n; j++) out.push(box(c, rx + rw - gw + j * (cs + cg), y + (rh - 0.8 * u - cs) / 2, cs, cs, j < v ? t.fill : t.line, j < v ? 'Level cell' : 'Empty cell', 0.3 * u));
      c.front(tx); out.push(tx);
      y += rh;
    });
    return out;
  };
  col(c, y0, c.H - M, cvSecs(c, t, k, ['exp', 'edu'], M, lw, { hs: 'band', dates: 'right', fill: t.soft }));
  col(c, y0, c.H - M, [{ head: head(c, t, 'Skill matrix', rx, rw, 'band', { fill: t.soft }), items: [matrix] }, ...cvSecs(c, t, k, ['tools', 'certs', 'langs'], rx, rw, { hs: 'band', fill: t.soft })]);
  motion(c, k);
}

/* 14. Icon Rail */
export function d6CvRail(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k), RX = 8 * u;
  c.bg(t.bg);
  box(c, RX - 0.35 * u, 0, 0.7 * u, c.H, t.fill, 'Rail');
  const x = RX + 6 * u, M = 6.5 * u, mw = 52 * u, rx = x + mw + 5 * u, rw = c.W - M - rx;
  const nm = T(c, k.name, x, M, c.W - M - x, 6 * u, t.ink, { face: t.hf, lines: 1, name: 'Name' });
  const rl = T(c, k.role, x, bot(nm) + 1 * u, c.W - M - x, 1.6 * u, t.acc, { face: t.lf, lines: 1, name: 'Job title' });
  c.circle(RX, nm.y + nm.h / 2, 1.6 * u, t.fill, 'Rail node', { stroke: { c: t.bg, w: 0.5 * u } });
  const ct = contactGrid(c, t, k, x, bot(rl) + 2.6 * u, c.W - M - x, 1.3 * u, t.mut, t.acc, 0.5);
  const y0 = Math.max(...ct.map(bot)) + 4.5 * u;
  hr(c, x, y0 - 2.2 * u, c.W - M - x, t.line, Math.max(3, 0.08 * u), 'Rule');
  col(c, y0, c.H - M, cvSecs(c, t, k, ['profile', 'exp', 'edu'], x, mw, { hs: 'rail', railX: RX, dates: 'right' }));
  const side = cvSecs(c, t, k, ['skillbars', 'langs', 'certs', 'interests'], rx + 2.5 * u, rw - 2.5 * u, { hs: 'hair' });
  box(c, rx, y0 - 1 * u, rw + M - 2 * u, c.H - y0 + 1 * u, t.soft, 'Side panel');
  col(c, y0 + 1.5 * u, c.H - M, side);
  motion(c, k);
}

/* 15. Compact Two-Column */
export function d6CvCompact(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k), M = 6 * u;
  c.bg(t.bg);
  box(c, 0, 0, c.W, 1.4 * u, t.fill, 'Top bar');
  const cw = (c.W - 2 * M - 5 * u) / 2, rx = M + cw + 5 * u;
  const nm = T(c, k.name, M, M + 1 * u, cw, 5.6 * u, t.ink, { face: t.hf, lines: 2, name: 'Name' });
  const rl = T(c, k.role, M, bot(nm) + 1.2 * u, cw, 1.5 * u, t.acc, { face: t.lf, lines: 1, name: 'Job title' });
  const cs = contacts(c, t, k, rx, M + 1.6 * u, cw, 1.35 * u, t.ink, { icon: t.acc, gap: 0.8 * u });
  const y0 = Math.max(bot(rl), ...cs.map(bot)) + 4.6 * u;
  col(c, y0, c.H - M, cvSecs(c, t, k, ['profile', 'exp'], M, cw, { hs: 'band', dates: 'meta', fill: t.soft }));
  col(c, y0, c.H - M, cvSecs(c, t, k, ['edu', 'skillseg', 'langs', 'certs', 'tools', 'interests'], rx, cw, { hs: 'band', fill: t.soft }));
  motion(c, k);
}

/* 16. Impact Cards */
export function d6CvConsult(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k), M = 6.5 * u, S = 14 * u;
  c.bg(t.bg);
  box(c, M, M, S, S, t.fill, 'Monogram block', 0.6 * u);
  vmid(T(c, initials(k.name), M, 0, S, 5.6 * u, t.onFill, { face: t.hf, lines: 1, align: 'center', name: 'Monogram' }), M + S / 2);
  const nx = M + S + 4 * u, nw = c.W - M - nx;
  const nm = T(c, k.name, nx, M, nw, 5.6 * u, t.ink, { face: t.hf, lines: 1, name: 'Name' });
  const rl = T(c, k.role, nx, bot(nm) + 1 * u, nw, 1.5 * u, t.acc, { face: t.lf, lines: 1, name: 'Job title' });
  vmid(nm, 0); vmid(rl, 0);
  const tot = nm.h + 1 * u + rl.h; nm.y = r2(M + (S - tot) / 2); rl.y = r2(nm.y + nm.h + 1 * u);
  const ct = contacts(c, t, k, M, M + S + 3 * u, c.W - 2 * M, 1.3 * u, t.mut, { dir: 'row', icon: t.acc });
  const ss = stats(k);
  const card = (j: Job, i: number): G => (kk) => {
    const fw = 20 * u, jw = c.W - 2 * M - fw - 9 * u;
    const g = job(c, t, M + 3 * u, jw, j, { dates: 'meta' })(kk);
    const top = Math.min(...g.map((o) => o.y)), btm = Math.max(...g.map(bot));
    const out = [...g];
    const s = ss[i];
    const pad = 2.6 * u;
    const bx = box(c, M, top - pad, c.W - 2 * M, btm - top + 2 * pad, t.soft, 'Result card', 0.8 * u);
    behind(c, bx, g);
    out.unshift(bx);
    if (s) {
      const sx = c.W - M - fw - 2 * u;
      out.push(vr(c, sx - 2 * u, top, btm - top, t.line, Math.max(3, 0.08 * u), 'Card divider'));
      const o = stat(c, t, sx, fw, s.v, s.l, { size: 3.4, align: 'left' });
      const h = bot(o[1]!) - o[0]!.y; const dy = top + (btm - top - h) / 2 - o[0]!.y;
      for (const q of o) q.y = r2(q.y + dy);
      out.push(...o);
    }
    return out;
  };
  const third = (c.W - 2 * M - 8 * u) / 3;
  const bottomRow: G = (kk) => {
    const cols = [
      cvSecs(c, t, k, ['chips'], M, third, { hs: 'dot', chipFill: t.soft }),
      cvSecs(c, t, k, ['edu'], M + third + 4 * u, third, { hs: 'dot' }),
      cvSecs(c, t, k, ['certs', 'langs'], M + 2 * (third + 4 * u), third, { hs: 'dot' }),
    ];
    const out: Obj[] = [];
    for (const secs of cols) {
      const groups: Obj[][] = [];
      for (const s of secs) { const h = s.head ? s.head(kk) : []; const it = stackG(c, s.items, 0.8 * u)(kk); groups.push([...h], it); }
      let y = 0;
      groups.forEach((g, gi) => { if (!g.length) return; const top = Math.min(...g.map((o) => o.y)); for (const o of g) o.y = r2(o.y - top + y); y = Math.max(...g.map(bot)) + (gi % 2 === 0 ? 1.4 * u : 2.8 * u); out.push(...g); });
    }
    return out;
  };
  const y0 = Math.max(...ct.map(bot)) + 4 * u;
  col(c, y0, c.H - M, [
    { head: head(c, t, 'Profile', M, c.W - 2 * M, 'dot'), items: [(kk) => [T(c, k.sub, M, 0, c.W - 2 * M, 1.5 * u * Math.max(kk, 0.85), t.ink, { face: { ...t.bf, lineH: 1.6 }, lines: 4, name: 'Profile' })]] },
    { head: head(c, t, 'Experience and impact', M, c.W - 2 * M, 'dot'), items: (k.jobs ?? []).map(card) },
    { items: [bottomRow] },
  ], { gi: 3.2, gs: 4 });
  motion(c, k);
}

/* 17. Academic */
export function d6CvAcademic(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k), M = 8 * u;
  c.bg(t.bg);
  const nm = T(c, k.name, M, M, c.W * 0.55, 5.8 * u, t.ink, { face: t.hf, lines: 2, name: 'Name' });
  const rl = T(c, k.role, M, bot(nm) + 1 * u, c.W * 0.55, 1.6 * u, t.acc, { face: { ...t.bf, weight: 500, italic: false }, lines: 2, name: 'Job title' });
  const org = T(c, k.jobs?.[0]?.org, M, bot(rl) + 0.5 * u, c.W * 0.55, 1.4 * u, t.mut, { face: t.bf, lines: 1, name: 'Affiliation' });
  const cs = contacts(c, t, k, c.W - M - 32 * u, M + 0.6 * u, 32 * u, 1.32 * u, t.mut, { align: 'right', icon: t.acc });
  const yh = Math.max(bot(org), ...cs.map(bot)) + 3 * u;
  hr(c, M, yh, c.W - 2 * M, t.ink, Math.max(5, 0.16 * u), 'Header rule');
  hr(c, M, yh + 0.7 * u, c.W - 2 * M, t.ink, Math.max(3, 0.05 * u), 'Header rule');
  const gw = 13 * u, cx = M + gw + 3 * u, cw = c.W - M - cx, W0 = c.W - 2 * M;
  const dated = (j: Job, isEdu: boolean): G => (kk) => {
    const g = isEdu ? edu(c, t, cx, cw, { ...j, when: '' })(kk) : job(c, t, cx, cw, j, { dates: 'none', bullet: 'dash' })(kk);
    if (isEdu) { const s = g[1] as Obj & { runs: { text: string }[] }; s.runs = [{ text: j.org }]; c.remeasure(s as never); }
    const d = T(c, j.when, M, g[0]!.y + 0.15 * u, gw, 1.3 * u * Math.max(kk, 0.85), t.mut, { face: t.bf, lines: 2, name: 'Dates' });
    return [d, ...g];
  };
  const pubs = list(lab(k, 'pubs'));
  const pubG: G[] = pubs.map((p, i) => (kk) => {
    const n = T(c, `[${i + 1}]`, M, 0, gw, 1.35 * u * Math.max(kk, 0.85), t.acc, { face: t.bb, lines: 1, align: 'right', name: 'Publication number' });
    const tx = T(c, p, cx, 0, cw, 1.4 * u * Math.max(kk, 0.85), t.ink, { face: t.bf, lines: 3, name: 'Publication' });
    return [n, tx];
  });
  const H = (s: string) => head(c, t, s, M, W0, 'hair');
  const secs: Sec[] = [
    { head: H('Research profile'), items: [(kk) => [T(c, k.sub, cx, 0, cw, 1.45 * u * Math.max(kk, 0.85), t.ink, { face: { ...t.bf, lineH: 1.6 }, lines: 5, name: 'Profile' })]] },
    { head: H('Appointments'), items: (k.jobs ?? []).map((j) => dated(j, false)) },
    { head: H('Education'), items: (k.edu ?? []).map((j) => dated(j, true)) },
    ...(pubG.length ? [{ head: H('Selected publications'), items: [stackG(c, pubG, 0.8 * u)] }] : []),
    { head: H('Grants and awards'), items: [stackG(c, list(lab(k, 'awards')).concat(list(lab(k, 'certs'))).map((s) => (kk: number) => [T(c, s, cx, 0, cw, 1.4 * u * Math.max(kk, 0.85), t.mut, { face: t.bf, lines: 2, name: 'Award' })]), 0.6 * u)] },
    { head: H('Methods and skills'), items: [(kk) => [T(c, (k.skills ?? []).join('  ·  '), cx, 0, cw, 1.38 * u * Math.max(kk, 0.85), t.mut, { face: t.bf, lines: 4, name: 'Skills' })]] },
    { head: H('Languages'), items: [(kk) => [T(c, (k.langs ?? []).map((s) => s.replace('|', ' (') + ')').join('   ·   '), cx, 0, cw, 1.38 * u * Math.max(kk, 0.85), t.mut, { face: t.bf, lines: 2, name: 'Languages' })]] },
  ];
  col(c, yh + 4 * u, c.H - M, secs, { kMax: 1.2 });
  motion(c, k);
}
void (0 as unknown as Th);
