/**
 * W5-M resumes (A4): 16 compositions — Swiss, Arch, Ribbon, Executive, Student, Two-tone, Mono (developer), Circle,
 * Grid, Bold block, Centre line, Classic ATS, Creative, Metrics, Folio, Monogram. Portrait slots are empty drop-in
 * frames (no faces); every column is fitted (shrink) and then spread so short copy still fills the page.
 */
import type { Ctx } from '../kit.ts';
import type { Copy, Job } from '../copy.ts';
import { th, on, lab, type Th, H, T, L, rr, hr, vmid, frame, mix, withAlpha, initials, blobD, dotsD, bot, ring } from './w5m-kit.ts';
import { col, head, job, edu, para, skillBar, skillDots, pills, inline, lang, contactRows, contactLine, stats, project, nameBlock, list, lvl, type Sec, type HeadStyle, type G } from './w5m-cvkit.ts';

const P = (c: Ctx, objs: G) => objs(1);
const jobsOf = (k: Copy): Job[] => k.jobs ?? [];
const eduOf = (k: Copy): Job[] => k.edu ?? [];

/** Main column sections. */
function mainSecs(c: Ctx, t: Th, k: Copy, x: number, w: number, hs: HeadStyle, o: { dateRight?: boolean; profile?: boolean; eduFirst?: boolean; projects?: boolean; n0?: number; maxB?: number; noEdu?: boolean } = {}): Sec[] {
  let n = o.n0 ?? 1;
  const out: Sec[] = [];
  if (o.profile !== false && k.sub) out.push({ head: head(c, t, 'Profile', x, w, hs, { n: n++ }), items: [para(c, t, x, w, k.sub)] });
  const ed: Sec = { head: head(c, t, 'Education', x, w, hs, { n: 0 }), items: eduOf(k).map((e) => edu(c, t, x, w, e)) };
  const ex: Sec = { head: head(c, t, 'Experience', x, w, hs, { n: 0 }), items: jobsOf(k).map((j) => job(c, t, x, w, j, { dateRight: o.dateRight, maxB: o.maxB })) };
  const pr: Sec | null = o.projects && lab(k, 'projects') ? { head: head(c, t, 'Projects', x, w, hs, { n: 0 }), items: list(lab(k, 'projects')).map((p) => project(c, t, x, w, p)) } : null;
  const order = o.eduFirst ? [ed, pr, ex] : [ex, pr, o.noEdu ? null : ed];
  for (const s of order) if (s && s.items.length) { s.head = head(c, t, s === ed ? 'Education' : s === ex ? 'Experience' : 'Projects', x, w, hs, { n: n++ }); out.push(s); }
  return out;
}
/** Side column sections. */
function sideSecs(c: Ctx, t: Th, k: Copy, x: number, w: number, hs: HeadStyle, o: { skills?: 'bars' | 'dots' | 'pills' | 'list'; contact?: boolean; edu?: boolean; ink?: string; mut?: string; track?: string; pillFill?: string; pillInk?: string; n0?: number; icons?: string } = {}): Sec[] {
  const out: Sec[] = [];
  let n = o.n0 ?? 1;
  const tt: Th = o.ink ? { ...t, ink: o.ink, mut: o.mut ?? o.ink } : t;
  if (o.contact) out.push({ head: head(c, tt, 'Contact', x, w, hs, { n: n++ }), items: contactRows(c, tt, k, x, w, { ink: tt.ink, ...(o.icons ? { icon: o.icons } : {}) }) });
  const sk = k.skills ?? [];
  if (sk.length) {
    const st = o.skills ?? 'bars';
    const items: G[] = st === 'pills' ? [pills(c, tt, x, w, sk, { fill: o.pillFill, ink: o.pillInk })] : st === 'list' ? [inline(c, tt, x, w, sk, { col: tt.ink })]
      : sk.map((s, i) => (st === 'dots' ? skillDots(c, tt, x, w, s, lvl(k, i), { ink: tt.ink, off: o.track }) : skillBar(c, tt, x, w, s, lvl(k, i), { ink: tt.ink, track: o.track })));
    out.push({ head: head(c, tt, 'Skills', x, w, hs, { n: n++ }), items: items });
  }
  if (o.edu && eduOf(k).length) out.push({ head: head(c, tt, 'Education', x, w, hs, { n: n++ }), items: eduOf(k).map((e) => edu(c, tt, x, w, e)) });
  if (k.langs?.length) out.push({ head: head(c, tt, 'Languages', x, w, hs, { n: n++ }), items: k.langs.map((l) => lang(c, tt, x, w, l, { ink: tt.ink, mut: tt.mut })) });
  const cert = list(lab(k, 'certs'));
  if (cert.length) out.push({ head: head(c, tt, 'Certifications', x, w, hs, { n: n++ }), items: [inline(c, tt, x, w, cert, { sep: '\n', col: tt.mut })] });
  const aw = list(lab(k, 'awards'));
  if (aw.length) out.push({ head: head(c, tt, 'Awards', x, w, hs, { n: n++ }), items: [inline(c, tt, x, w, aw, { sep: '\n', col: tt.mut })] });
  const intr = list(lab(k, 'interests'), ',');
  if (intr.length) out.push({ head: head(c, tt, 'Interests', x, w, hs, { n: n++ }), items: [inline(c, tt, x, w, intr, { col: tt.mut })] });
  return out;
}
const at = (g: G, y: number) => { const o = g(1); const top = Math.min(...o.map((x) => x.y)); for (const x of o) x.y = Math.round((x.y - top + y) * 100) / 100; return o; };
const bottomOf = (objs: { y: number; h: number }[]) => Math.max(...objs.map((o) => o.y + o.h));

/* 1. Swiss: big split name, thick rule, numbered sections, 2 columns with a hairline */
export function m5CvSwiss(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, M = 6.4 * u;
  const nb = at(nameBlock(c, t, k, M, c.W * 0.58, { size: 6.4, split: true, lines: 3 }), M);
  const cr = contactRows(c, t, k, c.W * 0.64, c.W * 0.36 - M, { icons: false });
  let y = M + 0.6 * u;
  for (const g of cr) { const o = at(g, y); for (const x of o) if (x.type === 'text') { x.w = c.W * 0.36 - M; (x as { align: string }).align = 'right'; } y = bottomOf(o) + 0.8 * u; }
  const ry = Math.max(bottomOf(nb), y) + 3 * u;
  rr(c, M, ry, c.W - 2 * M, 0.6 * u, t.ink, 'Header rule');
  const pr = at(para(c, t, M, c.W - 2 * M, k.sub, { size: 1.85, col: t.ink }), ry + 3 * u);
  const top = bottomOf(pr) + 4 * u;
  const lw = (c.W - 2 * M) * 0.62;
  rr(c, M + lw + 3 * u, top, Math.max(2, 0.1 * u), c.H - M - top, t.line, 'Column rule');
  col(c, top, c.H - M, mainSecs(c, t, k, M, lw, 'num', { profile: false, dateRight: true, noEdu: true }));
  col(c, top, c.H - M, sideSecs(c, t, k, M + lw + 6 * u, c.W - 2 * M - lw - 6 * u, 'num', { skills: 'list', edu: true, n0: 2 }));
}

/* 2. Arch: tinted side panel with arched portrait, serif name */
export function m5CvArch(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, M = 6 * u;
  const pw = c.W * 0.35;
  rr(c, 0, 0, pw, c.H, t.soft, 'Side panel');
  const st = on(t, t.soft);
  const fw = pw - 2 * M;
  frame(c, M, M, fw, fw * 1.18, 'arch', 'none', { name: 'Portrait frame' });
  col(c, M + fw * 1.18 + 4 * u, c.H - M, sideSecs(c, st, k, M, fw, 'after', { contact: true, skills: 'dots', track: mix(st.ink, t.soft, 0.75) }));
  const x = pw + 5 * u, w = c.W - x - M;
  const nb = at(nameBlock(c, t, k, x, w, { size: 5.6 }), M + 2 * u);
  hr(c, x, bottomOf(nb) + 2.6 * u, 10 * u, t.acc, 0.35 * u, 'Name rule');
  col(c, bottomOf(nb) + 6 * u, c.H - M, mainSecs(c, t, k, x, w, 'after'));
}

/* 3. Ribbon: vertical accent ribbon with section icons */
export function m5CvRibbon(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, M = 6 * u;
  const nb = at(nameBlock(c, t, k, M, c.W * 0.6, { size: 5.4 }), M);
  const cl = at(contactLine(c, t, k, M, c.W - 2 * M), bottomOf(nb) + 1.6 * u);
  const top = bottomOf(cl) + 4 * u;
  rr(c, M + 1.7 * u - 0.15 * u, top, 0.3 * u, c.H - M - top, t.acc, 'Ribbon');
  const x = M, w = c.W - 2 * M;
  const ix = M + 5 * u, iw = w - 5 * u;
  const ex: Sec = { head: head(c, t, 'Experience', x, w, 'icon'), items: jobsOf(k).map((j) => job(c, t, ix, iw, j, { dateRight: true })) };
  const ed: Sec = { head: head(c, t, 'Education', x, w, 'icon'), items: eduOf(k).map((e) => edu(c, t, ix, iw, e)) };
  const sk: Sec = { head: head(c, t, 'Skills', x, w, 'icon'), items: [pills(c, t, ix, iw, k.skills ?? [])] };
  const lg: Sec | null = k.langs?.length ? { head: head(c, t, 'Languages', x, w, 'icon'), items: [inline(c, t, ix, iw, k.langs.map((l) => l.replace('|', ' — ')))] } : null;
  col(c, top, c.H - M, [k.sub ? { head: head(c, t, 'Profile', x, w, 'icon'), items: [para(c, t, ix, iw, k.sub)] } : null, ex, ed, sk, lg].filter(Boolean) as Sec[]);
}

/* 4. Executive: dark header, centred serif name, achievement tiles */
export function m5CvExec(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, M = 6.4 * u;
  const hh = c.H * 0.17;
  const hc = t.dark ? mix(t.bg, '#000000', 0.25) : t.acc;
  rr(c, 0, 0, c.W, hh, hc, 'Header band');
  const ht = on(t, hc);
  const nb = nameBlock(c, ht, k, M, c.W - 2 * M, { size: 5.2, align: 'center', col: ht.ink, roleCol: t.acc2, upper: true, lines: 1 })(1);
  const nh = bottomOf(nb) - Math.min(...nb.map((o) => o.y));
  const ny = (hh - nh - 4 * u) / 2;
  for (const o of nb) o.y += ny;
  const cl = at(contactLine(c, ht, k, M, c.W - 2 * M, { col: ht.ink, align: 'center' }), bottomOf(nb) + 1.6 * u);
  void cl;
  rr(c, 0, hh, c.W, 0.4 * u, t.acc2, 'Gold rule');
  let y = hh + 4 * u;
  const hs = at(head(c, t, 'Executive summary', M, c.W - 2 * M, 'caps'), y);
  const pr = at(para(c, t, M + 6 * u, c.W - 2 * M - 12 * u, k.sub, { align: 'center', size: 1.6 }), bottomOf(hs) + 1.6 * u);
  y = bottomOf(pr) + 3 * u;
  const st = at(stats(c, t, M, c.W - 2 * M, lab(k, 'stats'), { fill: t.soft }), y);
  y = (st.length ? bottomOf(st) : y) + 4 * u;
  const lw = (c.W - 2 * M) * 0.62;
  col(c, y, c.H - M, mainSecs(c, t, k, M, lw, 'rule', { profile: false, dateRight: true, noEdu: true }));
  col(c, y, c.H - M, sideSecs(c, t, k, M + lw + 5 * u, c.W - 2 * M - lw - 5 * u, 'rule', { skills: 'list', edu: true }));
  void hr;
}

/* 5. Student: rounded header card, education first, project cards, pills */
export function m5CvStudent(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, M = 5 * u;
  const hh = c.H * 0.15;
  rr(c, M, M, c.W - 2 * M, hh, t.acc, 'Header card', 3 * u);
  const ht = on(t, t.acc);
  c.circle(c.W - M - 9 * u, M + hh * 0.3, 7 * u, withAlpha(ht.ink, 0.12), 'Header dot');
  c.circle(c.W - M - 20 * u, M + hh * 0.82, 3.6 * u, withAlpha(t.acc2, 0.9), 'Header dot');
  const nb = nameBlock(c, ht, k, M + 4 * u, c.W * 0.62, { size: 5, col: ht.ink, roleCol: ht.ink })(1);
  const nh = bottomOf(nb) - Math.min(...nb.map((o) => o.y));
  for (const o of nb) o.y += M + (hh - nh) / 2;
  const top = M + hh + 4 * u;
  const lw = (c.W - 2 * M) * 0.6;
  col(c, top, c.H - M, mainSecs(c, t, k, M + 1 * u, lw - 1 * u, 'under', { eduFirst: true, projects: true, maxB: 2 }));
  const sx = M + lw + 3 * u, sw = c.W - M - sx;
  rr(c, sx, top, sw, c.H - M - top, t.soft, 'Side card', 3 * u);
  const st = on(t, t.soft);
  col(c, top + 3 * u, c.H - M - 3 * u, sideSecs(c, st, k, sx + 3 * u, sw - 6 * u, 'bar', { contact: true, skills: 'pills', pillFill: t.surf, pillInk: on(t, t.surf).ink }));
}

/* 6. Two-tone: dark right column with round portrait */
export function m5CvTwoTone(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, M = 6 * u;
  const cw = c.W * 0.36, cx = c.W - cw;
  const dark = t.dark ? mix(t.bg, '#000000', 0.3) : mix(t.acc, '#000000', 0.45);
  rr(c, cx, 0, cw, c.H, dark, 'Side column');
  const dt = on(t, dark);
  const D = cw * 0.56;
  ring(c, cx + cw / 2, M + D / 2 + 1 * u, D / 2 + 1.2 * u, t.acc2, 0.3 * u, 'Portrait ring');
  frame(c, cx + (cw - D) / 2, M + 1 * u, D, D, 'circle', 'none', { name: 'Portrait frame' });
  col(c, M + D + 6 * u, c.H - M, sideSecs(c, dt, k, cx + M * 0.9, cw - 1.8 * M, 'rule', { contact: true, skills: 'bars', ink: dt.ink, mut: dt.mut, track: mix(dt.ink, dark, 0.8), icons: t.acc2 }));
  const w = cx - 2 * M;
  const nb = at(nameBlock(c, t, k, M, w, { size: 6, split: true, lines: 3 }), M + 2 * u);
  col(c, bottomOf(nb) + 5 * u, c.H - M, mainSecs(c, t, k, M, w, 'bar', { dateRight: true }));
}

/* 7. Mono: developer resume, code-style headings and skills block */
export function m5CvMono(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, M = 6 * u;
  const prompt = T(c, '>_', M, M, 6 * u, 3 * u, t.accT, { face: t.lf, lines: 1, upper: false, name: 'Prompt' });
  const nb = at(nameBlock(c, t, k, M + 6 * u, c.W - 2 * M - 6 * u, { size: 4.6, lines: 1 }), M - 0.6 * u);
  void prompt;
  const rows = contactRows(c, t, k, M, (c.W - 2 * M) / 2, { size: 1.32 });
  let y = bottomOf(nb) + 2 * u;
  rows.forEach((g, i) => { const o = g(1); const top = Math.min(...o.map((x) => x.y)); const dx = (i % 2) * (c.W - 2 * M) / 2; for (const x of o) { x.y += y - top + Math.floor(i / 2) * 0; x.x += dx; } if (i % 2) y = bottomOf(o) + 0.8 * u; });
  y += 2.4 * u;
  const sk = k.skills ?? [];
  const codeLines = [`skills = [${sk.slice(0, 4).map((s) => `"${s}"`).join(', ')}]`, sk.length > 4 ? `tools  = [${sk.slice(4).map((s) => `"${s}"`).join(', ')}]` : '', k.langs?.length ? `speaks = [${k.langs.map((l) => `"${l.split('|')[0]}"`).join(', ')}]` : ''].filter(Boolean);
  const bx = M, bw = c.W - 2 * M;
  const codeBg = t.dark ? mix(t.bg, '#ffffff', 0.08) : mix(t.ink, '#000000', 0.15);
  const ct = on(t, codeBg);
  const txs = codeLines.map((s, i) => T(c, s, bx + 3 * u, 0, bw - 6 * u, 1.38 * u, i ? ct.ink : t.acc2 && ct.ink, { face: t.lf, lines: 3, upper: false, name: 'Code line' }));
  let cy = y + 2.4 * u;
  const box = rr(c, bx, y, bw, 10, codeBg, 'Code block', 1 * u);
  c.circle(bx + bw - 3 * u, y + 2 * u, 0.6 * u, t.acc, 'Window dot');
  c.circle(bx + bw - 5 * u, y + 2 * u, 0.6 * u, t.acc2, 'Window dot');
  for (const tx of txs) { c.front(tx); tx.y = cy; cy = bot(tx) + 0.8 * u; }
  box.h = cy - y + 1.6 * u;
  col(c, y + box.h + 4 * u, c.H - M, mainSecs(c, t, k, M, c.W - 2 * M, 'mono', { dateRight: true }));
}

/* 8. Circle: colour band with centred round portrait overlapping it, dot timeline */
export function m5CvCircle(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, M = 6 * u;
  const bh = c.H * 0.12;
  rr(c, 0, 0, c.W, bh, t.acc, 'Header band');
  c.path(0, 0, c.W, bh, dotsD(c.W, bh, 3 * u, 0.35 * u), withAlpha(t.onAcc, 0.18), 'Band dots');
  const D = 22 * u;
  c.circle(c.W / 2, bh, D / 2 + 1 * u, t.bg, 'Portrait backing');
  frame(c, c.W / 2 - D / 2, bh - D / 2, D, D, 'circle', 'none', { name: 'Portrait frame' });
  const nb = at(nameBlock(c, t, k, M, c.W - 2 * M, { size: 4.8, align: 'center', lines: 1 }), bh + D / 2 + 3 * u);
  const cl = at(contactLine(c, t, k, M, c.W - 2 * M, { align: 'center' }), bottomOf(nb) + 1.4 * u);
  const pr = at(para(c, t, M + 8 * u, c.W - 2 * M - 16 * u, k.sub, { align: 'center' }), bottomOf(cl) + 2.6 * u);
  const top = bottomOf(pr) + 4 * u;
  const lw = (c.W - 2 * M) * 0.6;
  const lx = M + 3 * u;
  rr(c, M + 0.85 * u, top + 4 * u, 0.25 * u, c.H - M - top - 4 * u, t.line, 'Timeline line');
  const ex: Sec = { head: head(c, t, 'Experience', M, lw, 'plain', { col: t.ink, size: 1.8 }), items: jobsOf(k).map((j) => (kk: number) => { const o = job(c, t, lx, lw - 3 * u, j)(kk); const top0 = Math.min(...o.map((x) => x.y)); return [c.circle(M + 1 * u, top0 + 1.1 * u, 0.9 * u, t.acc, 'Timeline dot'), ...o]; }) };
  const ed: Sec = { head: head(c, t, 'Education', M, lw, 'plain', { col: t.ink, size: 1.8 }), items: eduOf(k).map((e) => (kk: number) => { const o = edu(c, t, lx, lw - 3 * u, e)(kk); const top0 = Math.min(...o.map((x) => x.y)); return [c.circle(M + 1 * u, top0 + 1 * u, 0.9 * u, t.acc2, 'Timeline dot'), ...o]; }) };
  col(c, top, c.H - M, [ex, ed]);
  col(c, top, c.H - M, sideSecs(c, t, k, M + lw + 4 * u, c.W - 2 * M - lw - 4 * u, 'plain', { skills: 'dots' }).map((s) => ({ ...s })));
}

/* 9. Grid: ruled boxes, monogram square */
export function m5CvGrid(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, M = 5 * u, sw = Math.max(3, 0.12 * u);
  const W = c.W - 2 * M;
  const box = (x: number, y: number, w: number, h: number) => rr(c, x, y, w, h, { t: 'none' }, 'Grid cell', 0, { stroke: { c: t.ink, w: sw } });
  const hh = 22 * u;
  rr(c, M, M, hh, hh, t.acc, 'Monogram square');
  vmid(H(c, t, initials(k.name ?? ''), M, 0, hh, 8 * u, t.onAcc, { lines: 1, align: 'center', name: 'Monogram', face: t.nf }), M + hh / 2);
  box(M, M, W, hh);
  const nb = nameBlock(c, t, k, M + hh + 4 * u, W - hh - 8 * u, { size: 4.8, lines: 1 })(1);
  const nh = bottomOf(nb) - Math.min(...nb.map((o) => o.y));
  for (const o of nb) o.y += M + (hh - nh) / 2;
  const y1 = M + hh, rh = 26 * u;
  const lw = W * 0.64;
  box(M, y1, lw, rh); box(M + lw, y1, W - lw, rh);
  const pad = 2.6 * u;
  col(c, y1 + pad, y1 + rh - pad, [{ head: head(c, t, 'Profile', M + pad, lw - 2 * pad, 'plain'), items: [para(c, t, M + pad, lw - 2 * pad, k.sub)] }]);
  col(c, y1 + pad, y1 + rh - pad, [{ head: head(c, t, 'Contact', M + lw + pad, W - lw - 2 * pad, 'plain'), items: contactRows(c, t, k, M + lw + pad, W - lw - 2 * pad, { size: 1.3 }) }], { gi: 0.8 });
  const y2 = y1 + rh, h2 = c.H - M - y2;
  box(M, y2, lw, h2); box(M + lw, y2, W - lw, h2);
  col(c, y2 + pad, c.H - M - pad, mainSecs(c, t, k, M + pad, lw - 2 * pad, 'plain', { profile: false }));
  col(c, y2 + pad, c.H - M - pad, sideSecs(c, t, k, M + lw + pad, W - lw - 2 * pad, 'plain', { skills: 'bars' }));
}

/* 10. Bold block: colour block with huge condensed name and portrait */
export function m5CvBold(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, M = 6 * u;
  const bh = c.H * 0.25;
  rr(c, 0, 0, c.W, bh, t.acc, 'Header block');
  const ht = on(t, t.acc);
  const fw = c.W * 0.26;
  frame(c, c.W - M - fw, M, fw, bh + 6 * u - M, 'rect', 'none', { name: 'Portrait frame', stroke: { c: t.bg, w: 0.8 * u } });
  const nb = nameBlock(c, ht, k, M, c.W - fw - 3 * M, { size: 8, col: ht.ink, roleCol: ht.ink, upper: true, split: true, lines: 3 })(1);
  const nh = bottomOf(nb) - Math.min(...nb.map((o) => o.y));
  for (const o of nb) o.y += bh - M - nh;
  const cl = at(contactLine(c, t, k, M, c.W - fw - 3 * M), bh + 2 * u);
  const top = Math.max(bottomOf(cl), bh + 6 * u) + 3.4 * u;
  const lw = (c.W - 2 * M) * 0.63;
  col(c, top, c.H - M, mainSecs(c, t, k, M, lw, 'boxed', { dateRight: true }));
  col(c, top, c.H - M, sideSecs(c, t, k, M + lw + 4 * u, c.W - 2 * M - lw - 4 * u, 'boxed', { skills: 'bars' }));
}

/* 11. Centre line: alternating experience on a central spine */
export function m5CvCenter(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, M = 6 * u;
  const nb = at(nameBlock(c, t, k, M, c.W - 2 * M, { size: 5.4, align: 'center', lines: 1 }), M);
  const cl = at(contactLine(c, t, k, M, c.W - 2 * M, { align: 'center' }), bottomOf(nb) + 1.4 * u);
  const pr = at(para(c, t, M + 10 * u, c.W - 2 * M - 20 * u, k.sub, { align: 'center' }), bottomOf(cl) + 2.4 * u);
  const top = bottomOf(pr) + 4 * u;
  const cx = c.W / 2, hw = (c.W - 2 * M) / 2 - 9 * u;
  const js = jobsOf(k);
  const botY = c.H * 0.72;
  rr(c, cx - 0.15 * u, top, 0.3 * u, botY - top, t.line, 'Spine');
  const ex: Sec = { head: head(c, t, 'Experience', M, c.W - 2 * M, 'caps'), items: js.map((j, i) => (kk: number) => {
    const x = i % 2 ? cx + 9 * u : M;
    const o = job(c, t, x, hw, j, { noDate: true, maxB: 2 })(kk);
    const top0 = Math.min(...o.map((x2) => x2.y));
    const pillW = 14 * u;
    const pl = rr(c, cx - pillW / 2, top0, pillW, 3 * u, t.acc, 'Date pill', 1.5 * u);
    const dt = vmid(T(c, j.when, cx - pillW / 2, 0, pillW, 1.2 * u * Math.max(kk, 0.9) + 0.1 * u, t.onAcc, { face: t.bb, lines: 1, align: 'center', name: 'Dates' }), top0 + 1.5 * u);
    return [pl, dt, ...o];
  }) };
  col(c, top, botY, [ex], { gi: 1.2 });
  const y3 = botY + 3 * u, cw3 = (c.W - 2 * M - 8 * u) / 3;
  col(c, y3, c.H - M, [{ head: head(c, t, 'Education', M, cw3, 'rule'), items: eduOf(k).map((e) => edu(c, t, M, cw3, e)) }]);
  col(c, y3, c.H - M, [{ head: head(c, t, 'Skills', M + cw3 + 4 * u, cw3, 'rule'), items: [pills(c, t, M + cw3 + 4 * u, cw3, k.skills ?? [], { size: 1.28 })] }]);
  col(c, y3, c.H - M, sideSecs(c, t, k, M + 2 * (cw3 + 4 * u), cw3, 'rule', { skills: 'list' }).filter((s) => s.head).slice(1));
}

/* 12. Classic ATS: one column, centred serif header, right-aligned dates */
export function m5CvClassic(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, M = 7 * u;
  const nb = at(nameBlock(c, t, k, M, c.W - 2 * M, { size: 5, align: 'center', lines: 1, roleCol: t.mut }), M);
  const cl = at(contactLine(c, t, k, M, c.W - 2 * M, { align: 'center', col: t.ink }), bottomOf(nb) + 1.2 * u);
  hr(c, M, bottomOf(cl) + 2.2 * u, c.W - 2 * M, t.ink, 0.18 * u, 'Header rule');
  hr(c, M, bottomOf(cl) + 2.8 * u, c.W - 2 * M, t.ink, 0.06 * u, 'Header rule');
  const W = c.W - 2 * M;
  const secs = mainSecs(c, t, k, M, W, 'rule', { dateRight: true, maxB: 3 });
  const sk: Sec = { head: head(c, t, 'Skills', M, W, 'rule'), items: [inline(c, t, M, W, k.skills ?? [], { col: t.ink })] };
  const extra = [...list(lab(k, 'certs')), ...(k.langs ?? []).map((l) => l.replace('|', ' (') + ')')];
  const ad: Sec | null = extra.length ? { head: head(c, t, 'Additional', M, W, 'rule'), items: [inline(c, t, M, W, extra)] } : null;
  col(c, bottomOf(cl) + 5.4 * u, c.H - M, [...secs, sk, ad].filter(Boolean) as Sec[], { spread: 3 });
}

/* 13. Creative: blob behind portrait, highlighter name, colourful pills */
export function m5CvCreative(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, M = 6 * u;
  const D = 24 * u;
  c.path(M - 4 * u, M - 4 * u, D + 10 * u, D + 8 * u, blobD(D + 10 * u, D + 8 * u, c.r, 8, 0.12), t.acc2, 'Blob');
  frame(c, M, M, D, D, 'circle', 'none', { name: 'Portrait frame', stroke: { c: t.bg, w: 0.6 * u } });
  c.path(c.W - 30 * u, c.H - 26 * u, 40 * u, 36 * u, blobD(40 * u, 36 * u, c.r, 7, 0.16), t.soft, 'Blob');
  const x = M + D + 6 * u, w = c.W - x - M;
  const nm = T(c, k.name, x, M + 2 * u, w, 5.4 * u, t.ink, { face: t.hf, lines: 2, name: 'Name' });
  c.hug(nm, 2);
  const hl = rr(c, nm.x - 0.6 * u, bot(nm) - nm.h * 0.34, nm.w + 1.2 * u, nm.h * 0.28, withAlpha(t.acc, 0.4), 'Highlighter');
  c.front(nm);
  void hl;
  const rl = L(c, t, k.role, x, bot(nm) + 1.2 * u, w, 1.7 * u, t.accT, { name: 'Role', lines: 2 });
  const cr = contactLine(c, t, k, x, w)(1);
  for (const o of cr) o.y = bot(rl) + 1.4 * u;
  const top = Math.max(M + D + 4 * u, bottomOf(cr) + 3 * u) + 2 * u;
  const lw = (c.W - 2 * M) * 0.6;
  col(c, top, c.H - M, mainSecs(c, t, k, M, lw, 'under'));
  const cols = [t.acc, t.acc2, mix(t.acc, t.acc2, 0.5)];
  col(c, top, c.H - M - 6 * u, sideSecs(c, t, k, M + lw + 5 * u, c.W - 2 * M - lw - 5 * u, 'under', { skills: 'pills', pillFill: undefined }).map((s, i) => (i === 0 && k.skills?.length ? { ...s, items: [pills(c, t, M + lw + 5 * u, c.W - 2 * M - lw - 5 * u, k.skills, { fill: (j) => cols[j % 3]!, ink: (j) => on(t, cols[j % 3]!).ink })] } : s)));
}

/* 14. Metrics: KPI tiles under the header, portrait right */
export function m5CvMetrics(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, M = 6 * u;
  const fw = 18 * u;
  frame(c, c.W - M - fw, M, fw, fw, 'rounded', 'none', { name: 'Portrait frame' });
  const nb = at(nameBlock(c, t, k, M, c.W - 3 * M - fw, { size: 5.2 }), M + 1 * u);
  const cl = at(contactLine(c, t, k, M, c.W - 3 * M - fw), bottomOf(nb) + 1.4 * u);
  let y = Math.max(bottomOf(cl), M + fw) + 3.4 * u;
  const st = at(stats(c, t, M, c.W - 2 * M, lab(k, 'stats'), { fill: t.acc, ink: t.onAcc, mut: t.onAcc, radius: 1.2 }), y);
  y = (st.length ? bottomOf(st) : y) + 4 * u;
  const lw = (c.W - 2 * M) * 0.64;
  col(c, y, c.H - M, mainSecs(c, t, k, M, lw, 'after', { dateRight: true }));
  col(c, y, c.H - M, sideSecs(c, t, k, M + lw + 5 * u, c.W - 2 * M - lw - 5 * u, 'after', { skills: 'bars' }));
}

/* 15. Folio: selected-work frames in the side column */
export function m5CvFolio(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, M = 6 * u;
  const nb = at(nameBlock(c, t, k, M, c.W * 0.62, { size: 6, lines: 2 }), M);
  const cr = contactRows(c, t, k, c.W * 0.66, c.W * 0.34 - M, { size: 1.3 });
  let y = M + 1 * u;
  for (const g of cr) { const o = at(g, y); y = bottomOf(o) + 0.7 * u; }
  const top = Math.max(bottomOf(nb), y) + 4 * u;
  rr(c, M, top - 2 * u, c.W - 2 * M, 0.25 * u, t.acc, 'Header rule');
  const lw = (c.W - 2 * M) * 0.58;
  col(c, top + 1 * u, c.H - M, mainSecs(c, t, k, M, lw, 'bar', { dateRight: true }));
  const sx = M + lw + 5 * u, sw = c.W - M - sx;
  const hs = at(head(c, t, 'Selected work', sx, sw, 'bar'), top + 1 * u);
  const fy = bottomOf(hs) + 1.6 * u;
  const fh = sw * 0.62;
  const caps = list(lab(k, 'projects'));
  [0, 1, 2].forEach((i) => {
    const yy = fy + i * (fh + 5.4 * u);
    frame(c, sx, yy, sw, fh, 'rect', lab(k, 'photo', 'none').split(',')[i] ?? 'none', { name: 'Work frame', radius: 0.8 * u });
    T(c, (caps[i] ?? `Project ${i + 1}`).split('|')[0], sx, yy + fh + 0.8 * u, sw, 1.35 * u, t.mut, { face: t.bf, lines: 1, name: 'Work caption' });
  });
  const y2 = fy + 3 * (fh + 5.4 * u) + 1 * u;
  col(c, y2, c.H - M, sideSecs(c, t, k, sx, sw, 'bar', { skills: 'pills' }).slice(0, 2));
}

/* 16. Monogram: inset double border, crest, two columns with a centre rule */
export function m5CvMonogram(c: Ctx, k: Copy) {
  const t = th(c, k), u = c.u, F = 3.4 * u;
  rr(c, F, F, c.W - 2 * F, c.H - 2 * F, { t: 'none' }, 'Border', 0, { stroke: { c: t.acc, w: 0.25 * u } });
  rr(c, F + 1 * u, F + 1 * u, c.W - 2 * F - 2 * u, c.H - 2 * F - 2 * u, { t: 'none' }, 'Border', 0, { stroke: { c: t.acc, w: 0.08 * u } });
  const M = F + 6 * u, D = 13 * u;
  ring(c, c.W / 2, M + D / 2, D / 2, t.acc, 0.2 * u, 'Crest ring');
  ring(c, c.W / 2, M + D / 2, D / 2 - 0.9 * u, t.acc, 0.07 * u, 'Crest ring');
  vmid(H(c, t, initials(k.name ?? ''), c.W / 2 - D / 2, 0, D, 4.6 * u, t.accT, { lines: 1, align: 'center', name: 'Monogram' }), M + D / 2);
  const nb = at(nameBlock(c, t, k, M, c.W - 2 * M, { size: 4.6, align: 'center', lines: 1, upper: true }), M + D + 2.4 * u);
  const cl = at(contactLine(c, t, k, M, c.W - 2 * M, { align: 'center' }), bottomOf(nb) + 1.2 * u);
  const top = bottomOf(cl) + 4 * u;
  const gap = 8 * u, lw = (c.W - 2 * M - gap) * 0.58;
  rr(c, M + lw + gap / 2 - 0.05 * u, top, 0.1 * u, c.H - M - top, t.line, 'Centre rule');
  col(c, top, c.H - M, mainSecs(c, t, k, M, lw, 'caps', { dateRight: false }));
  col(c, top, c.H - M, sideSecs(c, t, k, M + lw + gap, c.W - 2 * M - lw - gap, 'caps', { contact: false, skills: 'dots' }));
}
void P;
