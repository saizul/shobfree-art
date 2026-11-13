/**
 * W6-D modern resumes (A4): Swiss Grid (column grid, numbered label rows), Neo-Brutalist (outlined boxes + hard
 * shadows + tilted sticker), Glass Gradient (gradient mesh + frosted card), Vertical Type (rotated giant name),
 * Terminal (code editor window), Infographic (career bars, skill rings).
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { th, T, bot, box, hr, vr, col, cvSecs, stackG, contacts, contactGrid, portrait, arcBand, initials, lvl, mix, withAlpha, motion, r2, head, behind, type G, type Th, type SecId } from './w6d-kit.ts';
import { lin, rad } from '../kit.ts';

const contactLine = (k: Copy, sep = '   ·   ') => [k.phone, k.email, k.web, k.place].filter(Boolean).join(sep);

/** Label rows: number + title in a left column, content on the right, heavy rule above. */
function labelRows(c: Ctx, t: Th, k: Copy, ids: SecId[], titles: string[], M: number, lw: number, rx: number, rw: number, o: { rule?: string; ruleW?: number; num?: string } = {}): G[] {
  const u = c.u;
  const secs = cvSecs(c, t, k, ids, rx, rw, { hs: 'plain', dates: 'right', chipFill: t.soft, bullet: 'dash' });
  return secs.map((s, i) => (kk) => {
    const content = stackG(c, s.items, 1.6 * u)(kk);
    const top = Math.min(...content.map((q) => q.y));
    const n = T(c, String(i + 1).padStart(2, '0'), M, top - 0.2 * u, 6 * u, 2.6 * u * Math.max(kk, 0.85), o.num ?? t.acc, { face: t.nf, lines: 1, name: 'Section number' });
    const lb = T(c, titles[i] ?? '', M, bot(n) + 0.5 * u, lw, 1.45 * u * Math.max(kk, 0.85), t.ink, { face: { ...t.hf, upper: false, ls: 0 }, lines: 2, name: 'Section title' });
    const rule = hr(c, M, top - 2.4 * u * Math.max(kk, 0.8), c.W - 2 * M, o.rule ?? t.ink, o.ruleW ?? Math.max(5, 0.18 * u), 'Section rule');
    return [rule, n, lb, ...content];
  });
}
function titlesFor(k: Copy, ids: SecId[]): string[] {
  const T0: Partial<Record<SecId, string>> = { profile: 'Profile', exp: 'Experience', edu: 'Education', chips: 'Skills', skillinline: 'Skills', langs: 'Languages', certs: 'Certificates', awards: 'Awards', tools: 'Tools', interests: 'Interests' };
  const has: Partial<Record<SecId, boolean>> = { profile: !!k.sub, exp: !!k.jobs?.length, edu: !!k.edu?.length, chips: !!k.skills?.length, skillinline: !!k.skills?.length, langs: !!k.langs?.length, certs: !!k.labels?.certs, awards: !!k.labels?.awards, tools: !!k.labels?.tools, interests: !!k.labels?.interests };
  return ids.filter((i) => has[i]).map((i) => T0[i] ?? i);
}

/* 18. Swiss Grid */
export function d6CvSwiss(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k), M = 6 * u;
  c.bg(t.bg);
  const colW = (c.W - 2 * M) / 12;
  const grid = Array.from({ length: 13 }, (_, i) => `M${r2(M + i * colW - 1)} 0h2v${r2(c.H)}h-2Z`).join('');
  c.path(0, 0, c.W, c.H, grid, withAlpha(t.ink, 0.05), 'Grid lines');
  hr(c, M, M, c.W - 2 * M, t.ink, Math.max(10, 0.4 * u), 'Top rule');
  const S = 3 * colW;
  box(c, c.W - M - S, M + 2.2 * u, S, S, t.fill, 'Colour block');
  const rl = T(c, k.role, c.W - M - S + 2 * u, 0, S - 4 * u, 1.5 * u, t.onFill, { face: t.lf, lines: 3, name: 'Job title' });
  rl.y = r2(M + 2.2 * u + S - 2 * u - rl.h);
  const parts = (k.name ?? '').split(' ');
  const nm = T(c, `${parts[0]}\n${parts.slice(1).join(' ')}`, M, M + 2 * u, 8 * colW, 9.6 * u, t.ink, { face: t.hf, lines: 2, name: 'Name', lineH: 0.98 });
  const y1 = Math.max(bot(nm), M + 2.2 * u + S) + 4 * u;
  const cs = contacts(c, t, k, M, y1, 3 * colW - 1 * u, 1.3 * u, t.ink, { noIcons: true, gap: 0.5 * u });
  const pf = T(c, k.sub, M + 4 * colW, y1, 8 * colW, 1.6 * u, t.ink, { face: { ...t.bf, lineH: 1.5 }, lines: 6, name: 'Profile' });
  const y0 = Math.max(bot(pf), ...cs.map(bot)) + 6 * u;
  const ids: SecId[] = ['exp', 'edu', 'chips', 'tools', 'langs', 'awards'];
  const rows = labelRows(c, t, k, ids, titlesFor(k, ids), M, 3 * colW - 2 * u, M + 4 * colW, 8 * colW);
  col(c, y0, c.H - M, rows.map((g) => ({ items: [g] })), { gs: 5, spread: 4, kMax: 1.35 });
  motion(c, k);
}

/* 19. Neo-Brutalist */
export function d6CvBrutal(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k), M = 5.5 * u, sw = Math.max(8, 0.32 * u), off = 1.1 * u;
  c.bg(t.soft);
  const card = (x: number, y: number, w: number, h: number, f: string, name: string, r = 0.8 * u) => {
    box(c, x + off, y + off, w, h, t.ink, `${name} shadow`, r);
    return box(c, x, y, w, h, f, name, r, { stroke: { c: t.ink, w: sw } });
  };
  const hh = 30 * u;
  card(M, M, c.W - 2 * M, hh, t.fill, 'Header box');
  const nm = T(c, k.name, M + 4 * u, M + 4 * u, c.W - 2 * M - 30 * u, 7 * u, t.onFill, { face: t.hf, lines: 2, name: 'Name' });
  T(c, k.role, M + 4 * u, bot(nm) + 1.2 * u, c.W - 2 * M - 30 * u, 1.6 * u, t.onFill, { face: t.lf, lines: 1, name: 'Job title' });
  // tilted sticker
  const sx = c.W - M - 22 * u, sy = M + 6 * u, sW = 19 * u, sH = 7 * u;
  box(c, sx + 0.6 * u, sy + 0.6 * u, sW, sH, t.ink, 'Sticker shadow', sH / 2, { rot: -7 });
  box(c, sx, sy, sW, sH, t.paper, 'Sticker', sH / 2, { rot: -7, stroke: { c: t.ink, w: sw } });
  const st = T(c, 'Open to work', sx, 0, sW, 1.6 * u, t.ink, { face: { ...t.lf, ls: 0.06 }, lines: 1, align: 'center', name: 'Sticker text' });
  st.y = r2(sy + (sH - st.h) / 2); st.rot = -7;
  const y0 = M + hh + 4 * u;
  const ct = contactGrid(c, t, k, M + 1 * u, y0, c.W - 2 * M - 2 * u, 1.35 * u, t.ink, t.ink, 0.5);
  const yb = Math.max(...ct.map(bot)) + 3.6 * u;
  const lw = 34 * u, rx = M + lw + 4 * u, rw = c.W - M - rx;
  card(M, yb, lw, c.H - M - off - yb, t.paper, 'Side box');
  card(rx, yb, rw, c.H - M - off - yb, t.paper, 'Main box');
  const ip = 3.4 * u;
  const hsO = { hs: 'tab' as const, fill: t.ink, onFill: t.paper, line: t.ink };
  col(c, yb + ip + 0.6 * u, c.H - M - off - ip, cvSecs(c, t, k, ['profile', 'chips', 'langs', 'interests'], M + ip, lw - 2 * ip, { ...hsO, chipFill: t.fill, chipInk: t.onFill, profSize: 1.4 }));
  col(c, yb + ip + 0.6 * u, c.H - M - off - ip, cvSecs(c, t, k, ['exp', 'edu', 'certs'], rx + ip, rw - 2 * ip, { ...hsO, dates: 'right' }));
  motion(c, k);
}

/* 20. Glass Gradient */
export function d6CvGlass(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k), M = 6 * u, gh = 46 * u;
  c.bg(t.bg);
  box(c, 0, 0, c.W, gh, lin(135, t.deep, t.fill), 'Gradient');
  c.circle(c.W * 0.85, 4 * u, 30 * u, rad(0.5, 0.5, 0.5, withAlpha(t.accDeep, 0.85), withAlpha(t.accDeep, 0)), 'Glow');
  c.circle(c.W * 0.15, gh * 0.85, 26 * u, rad(0.5, 0.5, 0.5, withAlpha(mix(t.fill, '#ffffff', 0.4), 0.8), withAlpha(t.fill, 0)), 'Glow');
  c.circle(c.W * 0.55, gh * 0.25, 18 * u, rad(0.5, 0.5, 0.5, withAlpha(t.acc, 0.6), withAlpha(t.acc, 0)), 'Glow');
  const cy = 18 * u, ch = 38 * u;
  box(c, M, cy, c.W - 2 * M, ch, withAlpha('#ffffff', 0.86), 'Glass card', 2.4 * u, { stroke: { c: withAlpha('#ffffff', 0.95), w: Math.max(4, 0.14 * u) }, shadow: { c: withAlpha(t.deep, 0.25), x: 0, y: 1 * u, blur: 4 * u } });
  const D = 24 * u;
  portrait(c, t, M + 5 * u, cy + (ch - D) / 2, D, D, 'squircle', { on: mix(t.soft, '#ffffff', 0.3) });
  const nx = M + D + 10 * u, nw = c.W - M - 5 * u - nx;
  const nm = T(c, k.name, nx, cy + 5 * u, nw, 6 * u, '#14141c', { face: t.hf, lines: 2, name: 'Name' });
  const rl = T(c, k.role, nx, bot(nm) + 1 * u, nw, 1.6 * u, t.dark ? '#14141c' : t.acc, { face: t.lf, lines: 1, name: 'Job title' });
  contactGrid(c, t, k, nx, bot(rl) + 2.6 * u, nw, 1.3 * u, '#33333d', t.dark ? '#14141c' : t.acc, 0.5);
  const y0 = cy + ch + 5 * u, lw = 56 * u, rx = M + lw + 5 * u;
  col(c, y0, c.H - M, cvSecs(c, t, k, ['profile', 'exp', 'edu'], M, lw, { hs: 'dot', dates: 'right' }));
  col(c, y0, c.H - M, cvSecs(c, t, k, ['skillbars', 'langs', 'certs', 'tools'], rx, c.W - M - rx, { hs: 'dot', track: t.soft, barCol: lin(90, t.fill, t.acc) as unknown as string }));
  motion(c, k);
}

/* 21. Vertical Type */
export function d6CvVertical(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k), bw = 19 * u;
  c.bg(t.bg);
  box(c, 0, 0, bw, c.H, t.deep, 'Name band');
  const len = c.H - 12 * u;
  const nm = T(c, k.name, 0, 0, len, 13 * u, t.onDeep, { face: t.hf, lines: 1, name: 'Name', align: 'left' });
  nm.x = r2(bw / 2 - len / 2); nm.y = r2(c.H - 6 * u - len / 2 - nm.h / 2); nm.rot = -90;
  c.overlapOk.add(nm.id);
  const ini = T(c, initials(k.name), 2 * u, 4 * u, bw - 4 * u, 2.4 * u, t.accDeep, { face: t.lf, lines: 1, name: 'Initials', align: 'center' });
  void ini;
  const x = bw + 6 * u, w = c.W - 6 * u - x;
  const rl = T(c, k.role, x, 6 * u, w, 4.2 * u, t.acc, { face: t.hf, lines: 2, name: 'Job title' });
  const ct = contactGrid(c, t, k, x, bot(rl) + 2.8 * u, w, 1.3 * u, t.ink, t.acc, 0.5);
  const pf = T(c, k.sub, x, Math.max(...ct.map(bot)) + 3 * u, w, 1.55 * u, t.ink, { face: { ...t.bf, lineH: 1.55 }, lines: 5, name: 'Profile' });
  const y0 = bot(pf) + 4.5 * u;
  hr(c, x, y0 - 2 * u, w, t.ink, Math.max(5, 0.16 * u), 'Rule');
  const lw = 42 * u, rx = x + lw + 4 * u;
  col(c, y0 + 1 * u, c.H - 6 * u, cvSecs(c, t, k, ['exp', 'edu'], x, lw, { hs: 'slash', dates: 'meta', bullet: 'dash' }));
  col(c, y0 + 1 * u, c.H - 6 * u, cvSecs(c, t, k, ['skillseg', 'langs', 'awards', 'interests'], rx, c.W - 6 * u - rx, { hs: 'slash' }));
  motion(c, k);
}

/* 22. Terminal */
export function d6CvTerminal(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k), P = 4.5 * u;
  c.bg(t.bg);
  const wx = P, wy = P, ww = c.W - 2 * P, wh = c.H - 2 * P, bar = 5 * u;
  box(c, wx, wy, ww, wh, t.paper, 'Window', 1.4 * u, { stroke: { c: t.line, w: Math.max(4, 0.1 * u) } });
  box(c, wx, wy, ww, bar, t.soft, 'Title bar', 1.4 * u);
  box(c, wx, wy + bar - 1.4 * u, ww, 1.4 * u, t.soft, 'Title bar');
  ['#ff5f57', '#febc2e', '#28c840'].forEach((col0, i) => c.circle(wx + 3 * u + i * 2.4 * u, wy + bar / 2, 0.75 * u, col0, 'Window dot'));
  T(c, `~/resume/${(k.name ?? '').toLowerCase().replace(/[^a-z]+/g, '-')}.md`, wx + 12 * u, wy + 1.6 * u, ww - 24 * u, 1.3 * u, t.mut, { face: { ...t.lf, upper: false, ls: 0 }, lines: 1, align: 'center', name: 'File name' });
  const gx = wx + 1.2 * u, gw = 4.2 * u;
  box(c, wx, wy + bar, gw + 2.4 * u, wh - bar, withAlpha(t.ink, 0.03), 'Gutter');
  const nums = T(c, Array.from({ length: 56 }, (_, i) => String(i + 1)).join('\n'), gx, wy + bar + 2 * u, gw, 1.25 * u, t.mut, { face: { ...t.lf, upper: false, ls: 0 }, lineH: 1.62, align: 'right', name: 'Line numbers' });
  nums.opacity = 0.4;
  const x = wx + gw + 6 * u, w = wx + ww - 5 * u - x;
  const cm = T(c, `// ${k.role}`, x, wy + bar + 3 * u, w, 1.5 * u, t.acc, { face: { ...t.lf, upper: false, ls: 0 }, lines: 1, name: 'Job title' });
  const nm = T(c, k.name, x, bot(cm) + 1 * u, w, 6.4 * u, t.ink, { face: t.hf, lines: 2, name: 'Name' });
  const code = [k.email && `email: "${k.email}"`, k.phone && `phone: "${k.phone}"`, k.web && `site: "${k.web}"`, k.place && `based_in: "${k.place}"`].filter(Boolean).join('\n');
  const cd = T(c, code, x, bot(nm) + 2.4 * u, w, 1.35 * u, t.mut, { face: { ...t.lf, upper: false, ls: 0, weight: 400 }, lineH: 1.6, lines: 4, name: 'Contact' });
  const y0 = bot(cd) + 4 * u;
  const lw = 50 * u, rx = x + lw + 5 * u;
  vr(c, rx - 2.5 * u, y0, wy + wh - 4 * u - y0, t.line, Math.max(3, 0.08 * u), 'Split line');
  col(c, y0, wy + wh - 4 * u, cvSecs(c, t, k, ['profile', 'exp', 'edu'], x, lw, { hs: 'code', dates: 'right', bullet: 'dash' }));
  col(c, y0, wy + wh - 4 * u, cvSecs(c, t, k, ['chips', 'tools', 'langs', 'certs'], rx, wx + ww - 5 * u - rx, { hs: 'code', chipOutline: t.acc, chipInk: t.ink }));
  motion(c, k);
}

/* 23. Infographic */
export function d6CvVisual(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k), M = 6 * u;
  c.bg(t.bg);
  box(c, 0, 0, c.W, 34 * u, t.soft, 'Header panel');
  const D = 22 * u;
  c.circle(M + D / 2, 6 * u + D / 2, D / 2 + 1.2 * u, { t: 'none' }, 'Frame ring', { stroke: { c: t.fill, w: 0.6 * u } });
  portrait(c, t, M, 6 * u, D, D, 'circle', { on: t.paper });
  const nx = M + D + 5 * u, nw = 34 * u;
  const nm = T(c, k.name, nx, 8 * u, nw, 5.4 * u, t.ink, { face: t.hf, lines: 2, name: 'Name' });
  const rl = T(c, k.role, nx, bot(nm) + 1 * u, nw, 1.45 * u, t.acc, { face: t.lf, lines: 2, name: 'Job title' });
  const px = nx + nw + 4 * u, pw = c.W - M - px;
  contacts(c, t, k, px, 7 * u, pw, 1.3 * u, t.ink, { icon: t.acc, gap: 0.8 * u });
  void rl;
  // career bars
  const yr = (s: string) => { const m = s.match(/\d{4}/g) ?? ['2020']; const a = Number(m[0]); const b = /Present/.test(s) ? 2027 : Number(m[1] ?? m[0]) + (m[1] ? 0 : 0.6); return [a, b] as const; };
  const jobs = (k.jobs ?? []).slice(0, 3);
  const spans = jobs.map((j) => yr(j.when));
  const y0s = Math.min(...spans.map((s) => s[0])), y1s = Math.max(...spans.map((s) => s[1]));
  const gx = M, gw = c.W - 2 * M;
  const X = (v: number) => gx + ((v - y0s) / Math.max(1, y1s - y0s)) * gw;
  const careerG: G = (kk) => {
    const out: Obj[] = [];
    let y = 0;
    const cols = [t.fill, t.acc, mix(t.fill, t.bg, 0.45)];
    [...jobs].reverse().forEach((j, ri) => {
      const i = jobs.length - 1 - ri; const [a, b] = spans[i]!;
      const lx = X(a), lw2 = Math.max(6 * u, X(b) - lx);
      const lb = T(c, `${j.role}  ·  ${j.org}`, Math.min(lx, gx + gw - 40 * u), y, 40 * u, 1.3 * u * Math.max(kk, 0.85), t.ink, { face: t.bb, lines: 1, name: 'Bar label' });
      out.push(lb, box(c, lx, bot(lb) + 0.5 * u, lw2, 1.6 * u, cols[ri % 3]!, 'Career bar', 0.8 * u));
      y = bot(lb) + 3.2 * u;
    });
    const ticks: Obj[] = [];
    for (let v = Math.ceil(y0s); v <= Math.floor(y1s); v += Math.max(1, Math.round((y1s - y0s) / 6))) {
      ticks.push(T(c, String(v), X(v) - 4 * u, y, 8 * u, 1.25 * u, t.mut, { face: t.bf, lines: 1, align: 'center', name: 'Year' }));
    }
    out.push(hr(c, gx, y - 0.6 * u, gw, t.line, Math.max(3, 0.08 * u), 'Axis'), ...ticks.filter((q) => q.x >= 0 && q.x + q.w <= c.W));
    for (const q of ticks) if (!(q.x >= 0 && q.x + q.w <= c.W)) c.drop(q);
    return out;
  };
  const ringsG: G = (kk) => {
    const out: Obj[] = [];
    const sk = (k.skills ?? []).slice(0, 5), n = sk.length, cw = (c.W - 2 * M) / n, R = Math.min(5.6 * u, cw * 0.32) * Math.min(1, Math.max(kk, 0.85));
    sk.forEach((s, i) => {
      const v = lvl(k, i), cx = M + cw * i + cw / 2;
      out.push(c.path(cx - R, 0, 2 * R, 2 * R, arcBand(R, 0.9 * u, 0, 359.9), t.soft, 'Ring track'));
      out.push(c.path(cx - R, 0, 2 * R, 2 * R, arcBand(R, 0.9 * u, 0, v * 360), t.fill, 'Ring level'));
      const pc = T(c, `${Math.round(v * 100)}%`, cx - R, 0, 2 * R, 1.6 * u, t.ink, { face: t.nf, lines: 1, align: 'center', name: 'Ring value' });
      pc.y = r2(R - pc.h / 2);
      out.push(pc, T(c, s, cx - cw / 2 + 0.6 * u, 2 * R + 1 * u, cw - 1.2 * u, 1.28 * u, t.mut, { face: t.bf, lines: 2, align: 'center', name: 'Ring label' }));
    });
    return out;
  };
  const W0 = c.W - 2 * M;
  col(c, 40 * u, c.H - M, [
    { head: head(c, t, 'Profile', M, W0, 'slash'), items: [(kk) => [T(c, k.sub, M, 0, W0, 1.45 * u * Math.max(kk, 0.85), t.ink, { face: { ...t.bf, lineH: 1.55 }, lines: 4, name: 'Profile' })]] },
    { head: head(c, t, 'Career path', M, W0, 'slash'), items: [careerG] },
    { head: head(c, t, 'Top skills', M, W0, 'slash'), items: [ringsG] },
    { items: [twoCols(c, t, k, M, W0)] },
  ], { kMax: 1.15, gs: 3.6 });
  motion(c, k);
}
/** Experience details + side facts, side by side, as one group. */
function twoCols(c: Ctx, t: Th, k: Copy, M: number, W0: number): G {
  const u = c.u, lw = W0 * 0.6, rx = M + lw + 5 * u, rw = M + W0 - rx;
  return (kk) => {
    const run = (secs: ReturnType<typeof cvSecs>) => {
      const out: Obj[] = []; let y = 0;
      for (const s of secs) {
        const h = s.head ? s.head(kk) : [];
        const items = stackG(c, s.items, 1.2 * u)(kk);
        for (const g of [h, items]) { if (!g.length) continue; const top = Math.min(...g.map((q) => q.y)); for (const q of g) q.y = r2(q.y - top + y); y = Math.max(...g.map(bot)) + (g === h ? 1.2 * u : 2.8 * u); out.push(...g); }
      }
      return out;
    };
    return [...run(cvSecs(c, t, k, ['exp'], M, lw, { hs: 'slash', dates: 'right', maxB: 2 })), ...run(cvSecs(c, t, k, ['edu', 'langs', 'certs'], rx, rw, { hs: 'slash' }))];
  };
}
void behind;
