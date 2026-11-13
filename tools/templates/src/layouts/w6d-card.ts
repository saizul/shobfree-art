/**
 * W6-D business cards (front + back, 89 x 51 mm and 85 x 55 mm). Premium: Foil Monogram, Letterpress, Marble Vein,
 * Arch Window, Painted Edge, Botanical Line, Guilloche Seal. Professional: Ruled Grid, Brand Sidebar, Centred Classic,
 * Portrait Card, Diagonal Split, Labelled Details. Modern: Swiss Initial, Gradient Mesh, Brutal Sticker, Type Wall,
 * Halftone Dots. All marks are simple own geometry or open-licence icons.
 */
import type { Obj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { lin, rad } from '../kit.ts';
import { th, T, bot, box, hr, vr, ring, vmid, portrait, contacts, initials, archD, markD, sprig, veins, guilloche, dotGrid, circD, withAlpha, mix, contrast, motion, r2, inkOn, type Th } from './w6d-kit.ts';

const S = 5.3; // text size (u) that clears the 7.5 pt print minimum on both card sizes
const front = (c: Ctx) => { c.page.name = 'Front'; };
const back = (c: Ctx, bg: string) => c.newPage('Back', bg);
function info(c: Ctx, t: Th, k: Copy, x: number, y: number, w: number, ink: string, icon: string, o: { n?: number; align?: 'left' | 'right' | 'center'; noIcons?: boolean; gap?: number } = {}): Obj[] {
  const kk = { ...k, place: undefined };
  if ((o.n ?? 3) < 3) kk.web = undefined;
  return contacts(c, t, kk, x, y, w, S * c.u, ink, { icon, align: o.align === 'center' ? 'center' : o.align, noIcons: o.noIcons, gap: (o.gap ?? 1.6) * c.u });
}
const nameRole = (c: Ctx, t: Th, k: Copy, x: number, y: number, w: number, ink: string, acc: string, o: { size?: number; align?: 'left' | 'center' | 'right'; gap?: number; lines?: number } = {}) => {
  const u = c.u;
  const nm = T(c, k.name, x, y, w, (o.size ?? 11) * u, ink, { face: t.hf, lines: o.lines ?? 1, align: o.align, name: 'Name' });
  const rl = T(c, k.role, x, bot(nm) + (o.gap ?? 2) * u, w, S * u, acc, { face: t.lf, lines: 1, align: o.align, name: 'Job title' });
  return [nm, rl] as const;
};
const brandT = (c: Ctx, t: Th, k: Copy, x: number, y: number, w: number, ink: string, size = 10, align: 'left' | 'center' | 'right' = 'left', lines = 2) =>
  T(c, k.brand, x, y, w, size * c.u, ink, { face: t.hf, lines, align, name: 'Brand name' });
const tagT = (c: Ctx, t: Th, k: Copy, x: number, y: number, w: number, ink: string, align: 'left' | 'center' | 'right' = 'left') =>
  T(c, k.sub, x, y, w, S * c.u, ink, { face: t.bf, lines: 2, align, name: 'Tagline' });
const stackV = (objs: Obj[], cy: number) => { const top = Math.min(...objs.map((o) => o.y)), b = Math.max(...objs.map(bot)); const dy = cy - (top + b) / 2; for (const o of objs) o.y = r2(o.y + dy); return objs; };

/* ======================= premium ======================= */
export function d6BcFoil(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k), M = 10 * u;
  front(c); c.bg(t.bg);
  const [nm, rl] = nameRole(c, t, k, M, M, c.W * 0.6, t.ink, t.acc);
  hr(c, M, bot(rl) + 4 * u, 14 * u, t.acc, Math.max(3, 0.5 * u), 'Foil rule');
  const ct = info(c, t, k, M, 0, c.W * 0.62, t.mut, t.acc);
  stackV(ct, c.H - M - (Math.max(...ct.map(bot)) - Math.min(...ct.map((o) => o.y))) / 2);
  const R = 15 * u, cx = c.W - M - R, cy = M + R;
  ring(c, cx, cy, R, t.acc, Math.max(3, 0.5 * u), 'Monogram ring');
  ring(c, cx, cy, R - 2 * u, t.acc, Math.max(2, 0.25 * u), 'Monogram ring');
  vmid(T(c, initials(k.name), cx - R, 0, 2 * R, 11 * u, t.acc, { face: t.hf, lines: 1, align: 'center', name: 'Monogram' }), cy);
  void nm;
  back(c, t.deep);
  const B = 26 * u, bx = c.W / 2, by = c.H * 0.42;
  ring(c, bx, by, B, t.accDeep, Math.max(3, 0.6 * u), 'Monogram ring');
  ring(c, bx, by, B - 2.6 * u, t.accDeep, Math.max(2, 0.25 * u), 'Monogram ring');
  for (let i = 0; i < 4; i++) { const a = (Math.PI / 2) * i; c.path(bx + Math.cos(a) * B - 1.6 * u, by + Math.sin(a) * B - 1.6 * u, 3.2 * u, 3.2 * u, markD('diamond', 3.2 * u), t.accDeep, 'Ring ornament'); }
  vmid(T(c, initials(k.name), bx - B, 0, 2 * B, 20 * u, t.accDeep, { face: t.hf, lines: 1, align: 'center', name: 'Monogram' }), by);
  T(c, k.brand, M, by + B + 6 * u, c.W - 2 * M, S * u, t.onDeep, { face: { ...t.lf, ls: 0.3 }, lines: 1, align: 'center', name: 'Brand name' });
  motion(c, k, 5000);
}

export function d6BcLetterpress(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k), b = 6 * u;
  const corners = (col: string) => {
    const L = 10 * u, w = Math.max(3, 0.45 * u);
    for (const [x, y, sx, sy] of [[b, b, 1, 1], [c.W - b, b, -1, 1], [b, c.H - b, 1, -1], [c.W - b, c.H - b, -1, -1]] as const) {
      c.rect(sx > 0 ? x : x - L, sy > 0 ? y : y - w, L, w, col, 'Corner mark');
      c.rect(sx > 0 ? x : x - w, sy > 0 ? y : y - L, w, L, col, 'Corner mark');
    }
  };
  front(c); c.bg(t.bg);
  box(c, b, b, c.W - 2 * b, c.H - 2 * b, { t: 'none' }, 'Border', 0, { stroke: { c: t.acc, w: Math.max(2, 0.3 * u) } });
  const [nm, rl] = nameRole(c, t, k, 14 * u, 0, c.W - 28 * u, t.ink, t.acc, { align: 'center', size: 11.5 });
  nm.shadow = { c: withAlpha('#ffffff', 0.9), x: 0, y: 0.35 * u, blur: 0 } as never;
  const cx = c.W / 2;
  const ln = T(c, [k.phone, k.email].join('   ·   '), 12 * u, 0, c.W - 24 * u, S * u, t.mut, { face: t.bf, lines: 1, align: 'center', name: 'Contact' });
  const wb = T(c, k.web, 12 * u, 0, c.W - 24 * u, S * u, t.mut, { face: t.bf, lines: 1, align: 'center', name: 'Website' });
  const orn = c.path(cx - 1.6 * u, 0, 3.2 * u, 3.2 * u, markD('diamond', 3.2 * u), t.acc, 'Ornament');
  const grp: Obj[] = [nm, rl, orn, ln, wb];
  let y = 0; const gaps = [2, 4.5, 4.5, 1.4];
  grp.forEach((o, i) => { o.y = r2(y); y = bot(o) + (gaps[i] ?? 0) * u; });
  stackV(grp, c.H / 2);
  back(c, t.soft);
  corners(t.acc);
  const br = brandT(c, t, k, 16 * u, 0, c.W - 32 * u, t.ink, 12, 'center');
  const tg = tagT(c, t, k, 16 * u, bot(br) + 4 * u, c.W - 32 * u, t.mut, 'center');
  stackV([br, tg], c.H / 2);
  motion(c, k, 5000);
}

export function d6BcMarble(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k);
  const marble = () => {
    c.path(0, 0, c.W, c.H, veins(c.W, c.H, c.r, 6, 1.2 * u), withAlpha(t.ink, 0.13), 'Marble veins');
    c.path(0, 0, c.W, c.H, veins(c.W, c.H, c.r, 4, 0.5 * u), withAlpha(t.acc, 0.25), 'Marble veins');
  };
  front(c); c.bg(mix(t.bg, '#ffffff', 0.4));
  marble();
  const pw = c.W * 0.64;
  box(c, 0, 0, pw, c.H, t.paper, 'Panel', 0, { shadow: { c: withAlpha(t.ink, 0.18), x: 1 * u, y: 0, blur: 4 * u } });
  const M = 10 * u;
  nameRole(c, t, k, M, M, pw - 2 * M, t.ink, t.acc);
  const ct = info(c, t, k, M, 0, pw - 2 * M, t.mut, t.acc);
  stackV(ct, c.H - M - (Math.max(...ct.map(bot)) - Math.min(...ct.map((o) => o.y))) / 2);
  back(c, mix(t.bg, '#ffffff', 0.4));
  marble();
  const bw = c.W * 0.64, bh = 46 * u, bx = (c.W - bw) / 2, by = (c.H - bh) / 2;
  box(c, bx, by, bw, bh, t.paper, 'Name plate', 0, { stroke: { c: t.acc, w: Math.max(3, 0.4 * u) } });
  const br = brandT(c, t, k, bx + 5 * u, 0, bw - 10 * u, t.ink, 10, 'center', 1);
  const tg = T(c, k.sub, bx + 5 * u, bot(br) + 2.6 * u, bw - 10 * u, S * u, t.acc, { face: t.lf, lines: 1, align: 'center', name: 'Tagline' });
  stackV([br, tg], c.H / 2);
  motion(c, k, 5000);
}

export function d6BcArch(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k), M = 10 * u;
  front(c); c.bg(t.bg);
  const aw = 44 * u, ax = c.W - M - aw, ah = c.H - M;
  c.path(ax, M, aw, ah, archD(aw, ah), t.deep, 'Arch');
  c.icon(k.icon ?? 'lucide:sparkles', ax + aw / 2 - 9 * u, M + ah * 0.42 - 9 * u, 18 * u, t.accDeep, 'Brand icon');
  const w = ax - 2 * M;
  nameRole(c, t, k, M, M, w, t.ink, t.acc, { size: 10.5, lines: 2 });
  const ct = info(c, t, k, M, 0, w, t.mut, t.acc);
  stackV(ct, c.H - M - (Math.max(...ct.map(bot)) - Math.min(...ct.map((o) => o.y))) / 2);
  back(c, t.deep);
  const bw = 80 * u, bh = c.H - 14 * u, bx = (c.W - bw) / 2;
  c.path(bx, 7 * u, bw, bh, archD(bw, bh), { t: 'none' }, 'Arch line', { stroke: { c: t.accDeep, w: Math.max(3, 0.4 * u) } });
  const ic = c.icon(k.icon ?? 'lucide:sparkles', c.W / 2 - 6 * u, 0, 12 * u, t.accDeep, 'Brand icon');
  const br = brandT(c, t, k, bx + 8 * u, 0, bw - 16 * u, t.onDeep, 9, 'center');
  const tg = tagT(c, t, k, bx + 6 * u, 0, bw - 12 * u, t.mutDeep, 'center');
  let y = 0; for (const [o, g] of [[ic, 3], [br, 2.4], [tg, 0]] as const) { o.y = r2(y); y = bot(o) + g * u; }
  stackV([ic, br, tg], 7 * u + bh * 0.56);
  motion(c, k, 5000);
}

export function d6BcEdge(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k), M = 10 * u, eh = 9 * u;
  front(c); c.bg(t.paper);
  box(c, 0, c.H - eh, c.W, eh, t.fill, 'Painted edge');
  nameRole(c, t, k, M, M, c.W * 0.7, t.ink, t.acc, { size: 11.5 });
  const ct = info(c, t, k, M, 0, c.W * 0.62, t.mut, t.acc);
  stackV(ct, c.H - eh - 7 * u - (Math.max(...ct.map(bot)) - Math.min(...ct.map((o) => o.y))) / 2);
  c.icon(k.icon ?? 'lucide:sparkles', c.W - M - 12 * u, M, 12 * u, t.acc, 'Brand icon');
  back(c, t.fill);
  box(c, 0, 0, 3 * u, c.H, t.paper, 'Edge stripe');
  const br = brandT(c, t, k, M + 2 * u, 0, c.W * 0.75, t.onFill, 12);
  const tg = T(c, k.sub, M + 2 * u, bot(br) + 3 * u, c.W * 0.75, S * u, t.onFill, { face: t.bf, lines: 2, name: 'Tagline' });
  stackV([br, tg], c.H / 2);
  motion(c, k, 5000);
}

export function d6BcBotanic(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k), M = 10 * u;
  front(c); c.bg(t.bg);
  const sw = 52 * u, sh = 70 * u;
  c.path(c.W - sw - 2 * u, c.H - sh - 2 * u, sw, sh, sprig(sw, sh, 7), withAlpha(t.acc, 0.55), 'Leaf sprig');
  nameRole(c, t, k, M, M, c.W * 0.62, t.ink, t.acc, { size: 11 });
  const ct = info(c, t, k, M, 0, c.W * 0.6, t.mut, t.acc);
  stackV(ct, c.H - M - (Math.max(...ct.map(bot)) - Math.min(...ct.map((o) => o.y))) / 2);
  back(c, t.soft);
  const s2 = 40 * u, h2 = 54 * u;
  c.path(6 * u, c.H - h2 - 4 * u, s2, h2, sprig(s2, h2, 6), withAlpha(t.acc, 0.6), 'Leaf sprig');
  c.path(c.W - s2 - 6 * u, 4 * u, s2, h2, sprig(s2, h2, 6), withAlpha(t.acc, 0.6), 'Leaf sprig', { flipX: true, flipY: true } as never);
  const br = brandT(c, t, k, 30 * u, 0, c.W - 60 * u, t.ink, 10.5, 'center');
  const tg = tagT(c, t, k, 30 * u, bot(br) + 3 * u, c.W - 60 * u, t.mut, 'center');
  stackV([br, tg], c.H / 2);
  motion(c, k, 5000);
}

export function d6BcGuilloche(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k), M = 10 * u;
  front(c); c.bg(t.paper);
  const R = 22 * u, cx = c.W - M - R, cy = c.H / 2;
  c.path(cx - R * 1.2, cy - R * 1.2, R * 2.4, R * 2.4, guilloche(R * 2.4, R * 2.4, R * 1.2, R * 1.2, R * 0.35, R * 0.11, 8, Math.max(2, 0.18 * u), 14, 0.08), withAlpha(t.acc, 0.7), 'Guilloche seal');
  c.icon(k.icon ?? 'lucide:landmark', cx - 7 * u, cy - 7 * u, 14 * u, t.acc, 'Brand icon');
  const w = cx - R * 1.3 - M;
  nameRole(c, t, k, M, M, w, t.ink, t.acc, { size: 10.5, lines: 2 });
  const ct = info(c, t, k, M, 0, w + 6 * u, t.mut, t.acc);
  stackV(ct, c.H - M - (Math.max(...ct.map(bot)) - Math.min(...ct.map((o) => o.y))) / 2);
  back(c, t.deep);
  const G = c.W * 0.75;
  c.path((c.W - G) / 2, (c.H - G) / 2, G, G, guilloche(G, G, G / 2, G / 2, G * 0.12, G * 0.032, 12, Math.max(2, 0.16 * u), 18, 0.06), withAlpha(t.accDeep, 0.3), 'Guilloche pattern');
  const pw = 92 * u, ph = 34 * u;
  box(c, (c.W - pw) / 2, (c.H - ph) / 2, pw, ph, t.deep, 'Name plate', ph / 2, { stroke: { c: t.accDeep, w: Math.max(3, 0.35 * u) } });
  const br = brandT(c, t, k, (c.W - pw) / 2 + 6 * u, 0, pw - 12 * u, t.onDeep, 8.5, 'center', 1);
  const tg = T(c, k.sub, (c.W - pw) / 2 + 6 * u, bot(br) + 1.6 * u, pw - 12 * u, S * u, t.accDeep, { face: t.bf, lines: 1, align: 'center', name: 'Tagline' });
  stackV([br, tg], c.H / 2);
  motion(c, k, 5000);
}

/* ======================= professional ======================= */
export function d6BcGrid(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k), M = 9 * u;
  front(c); c.bg(t.paper);
  const yl = c.H * 0.56;
  hr(c, M, yl, c.W - 2 * M, t.ink, Math.max(3, 0.4 * u), 'Rule');
  nameRole(c, t, k, M, M, c.W - 2 * M - 16 * u, t.ink, t.acc, { size: 10.5 });
  c.icon(k.icon ?? 'lucide:sparkles', c.W - M - 11 * u, M, 11 * u, t.acc, 'Brand icon');
  const cw0 = (c.W - 2 * M) * 0.4, x1 = M + cw0 + 4 * u, cw1 = c.W - M - x1;
  const pair = (l: string, v: string | undefined, x: number, y: number, w: number) => {
    const a = T(c, l, x, y, 8 * u, S * u, t.acc, { face: t.lf, lines: 1, name: 'Label' });
    const b = T(c, v ?? '', x + 8 * u, y, w - 8 * u, S * u, t.ink, { face: t.bf, lines: 1, name: 'Contact' });
    return Math.max(bot(a), bot(b));
  };
  const yA = pair('T', k.phone, M, yl + 6 * u, cw0);
  pair('W', k.web, M, yA + 2 * u, cw0);
  vr(c, x1 - 2 * u, yl + 5 * u, c.H - M - yl - 5 * u, t.line, Math.max(2, 0.2 * u), 'Column rule');
  pair('E', k.email, x1 + 2 * u, yl + 6 * u, cw1 - 2 * u);
  back(c, t.deep);
  c.path(c.W * 0.55, 0, c.W * 0.45, c.H, dotGrid(c.W * 0.45, c.H, 7 * u, 0.9 * u), withAlpha(t.onDeep, 0.18), 'Dot grid');
  c.icon(k.icon ?? 'lucide:sparkles', M, M, 13 * u, t.accDeep, 'Brand icon');
  const br = brandT(c, t, k, M, 0, c.W * 0.6, t.onDeep, 9.5);
  const tg = T(c, k.sub, M, 0, c.W * 0.6, S * u, t.mutDeep, { face: t.bf, lines: 2, name: 'Tagline' });
  tg.y = r2(c.H - M - tg.h); br.y = r2(tg.y - 2 * u - br.h);
  motion(c, k, 5000);
}

export function d6BcSidebar(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k), sw = c.W * 0.36, M = 9 * u;
  front(c); c.bg(t.paper);
  box(c, 0, 0, sw, c.H, t.deep, 'Brand panel');
  const ic = c.icon(k.icon ?? 'lucide:sparkles', sw / 2 - 9 * u, 0, 18 * u, t.accDeep, 'Brand icon');
  const br = T(c, k.brand, 6 * u, 0, sw - 12 * u, 6.4 * u, t.onDeep, { face: t.hf, lines: 3, align: 'center', name: 'Brand name' });
  ic.y = 0; br.y = r2(ic.h + 3 * u);
  stackV([ic, br], c.H / 2);
  const x = sw + M, w = c.W - x - M;
  nameRole(c, t, k, x, M, w, t.ink, t.acc, { size: 9.5, lines: 2 });
  const ct = info(c, t, k, x, 0, w, t.mut, t.acc);
  stackV(ct, c.H - M - (Math.max(...ct.map(bot)) - Math.min(...ct.map((o) => o.y))) / 2);
  back(c, t.soft);
  box(c, 0, 0, c.W, 4 * u, t.deep, 'Top band');
  const b2 = brandT(c, t, k, 16 * u, 0, c.W - 32 * u, t.ink, 11, 'center');
  const tg = tagT(c, t, k, 16 * u, bot(b2) + 3 * u, c.W - 32 * u, t.mut, 'center');
  stackV([b2, tg], c.H / 2 + 2 * u);
  motion(c, k, 5000);
}

export function d6BcCenter(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k), cx = c.W / 2;
  front(c); c.bg(t.paper);
  const [nm, rl] = nameRole(c, t, k, 12 * u, 0, c.W - 24 * u, t.ink, t.acc, { align: 'center', size: 11 });
  const d = hr(c, cx - 12 * u, 0, 24 * u, t.acc, Math.max(3, 0.4 * u), 'Divider');
  const a = T(c, [k.phone, k.email].join('   |   '), 8 * u, 0, c.W - 16 * u, S * u, t.mut, { face: t.bf, lines: 1, align: 'center', name: 'Contact' });
  const b = T(c, k.web, 8 * u, 0, c.W - 16 * u, S * u, t.mut, { face: t.bf, lines: 1, align: 'center', name: 'Website' });
  const g: Obj[] = [nm, rl, d, a, b]; let y = 0; const gp = [2, 5, 5, 1.4];
  g.forEach((o, i) => { o.y = r2(y); y = bot(o) + (gp[i] ?? 0) * u; });
  stackV(g, c.H / 2);
  back(c, t.fill);
  const ic = c.icon(k.icon ?? 'lucide:sparkles', cx - 8 * u, 0, 16 * u, t.onFill, 'Brand icon');
  const br = brandT(c, t, k, 14 * u, 0, c.W - 28 * u, t.onFill, 10, 'center', 1);
  ic.y = 0; br.y = r2(ic.h + 4 * u);
  stackV([ic, br], c.H / 2);
  motion(c, k, 5000);
}

export function d6BcPhoto(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k), M = 9 * u, D = 52 * u;
  front(c); c.bg(t.paper);
  box(c, 0, 0, M + D / 2, c.H, t.soft, 'Tint');
  portrait(c, t, M, (c.H - D) / 2, D, D, 'circle', { ring: t.fill, ringW: Math.max(3, 0.6 * u), on: t.paper });
  const x = M + D + 10 * u, w = c.W - x - M;
  const [nm, rl] = nameRole(c, t, k, x, 0, w, t.ink, t.acc, { size: 9.5, lines: 2 });
  const ct = info(c, t, k, x, bot(rl) + 6 * u, w, t.mut, t.acc, { gap: 1.2 });
  stackV([nm, rl, ...ct], c.H / 2);
  back(c, t.deep);
  const br = brandT(c, t, k, 12 * u, 0, c.W - 24 * u, t.onDeep, 10, 'center');
  const wb = T(c, k.web, 12 * u, bot(br) + 4 * u, c.W - 24 * u, S * u, t.accDeep, { face: t.lf, lines: 1, align: 'center', name: 'Website' });
  stackV([br, wb], c.H / 2);
  motion(c, k, 5000);
}

export function d6BcDiagonal(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k), M = 9 * u;
  front(c); c.bg(t.paper);
  const x0 = c.W * 0.62, x1 = c.W * 0.78;
  c.path(x0, 0, c.W - x0, c.H, `M${r2(x1 - x0)} 0H${r2(c.W - x0)}V${r2(c.H)}H0Z`, t.fill, 'Diagonal block');
  c.path(x0 - 4 * u, 0, c.W - x0 + 4 * u, c.H, `M${r2(x1 - x0 + 4 * u)} 0H${r2(x1 - x0 + 7 * u)}L${r2(3 * u)} ${r2(c.H)}H0Z`, t.acc, 'Diagonal line');
  c.icon(k.icon ?? 'lucide:sparkles', c.W - M - 16 * u, c.H / 2 - 8 * u, 16 * u, t.onFill, 'Brand icon');
  const w = x0 - 2 * M;
  nameRole(c, t, k, M, M, w, t.ink, t.acc, { size: 10, lines: 2 });
  const ct = info(c, t, k, M, 0, w + 4 * u, t.mut, t.acc);
  stackV(ct, c.H - M - (Math.max(...ct.map(bot)) - Math.min(...ct.map((o) => o.y))) / 2);
  back(c, t.deep);
  c.path(0, 0, c.W, c.H, `M0 0H${r2(c.W * 0.42)}L${r2(c.W * 0.28)} ${r2(c.H)}H0Z`, t.fill, 'Diagonal block');
  c.icon(k.icon ?? 'lucide:sparkles', 10 * u, c.H / 2 - 9 * u, 18 * u, t.onFill, 'Brand icon');
  const bx = c.W * 0.46, bw = c.W - bx - M;
  const br = brandT(c, t, k, bx, 0, bw, t.onDeep, 9);
  const tg = T(c, k.sub, bx, bot(br) + 2.6 * u, bw, S * u, t.mutDeep, { face: t.bf, lines: 2, name: 'Tagline' });
  stackV([br, tg], c.H / 2);
  motion(c, k, 5000);
}

export function d6BcLabel(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k), M = 9 * u;
  front(c); c.bg(t.paper);
  box(c, 0, 0, 2.4 * u, c.H, t.fill, 'Accent bar');
  const [, rl] = nameRole(c, t, k, M, M, c.W - 2 * M, t.ink, t.acc, { size: 10 });
  const rows = [['Phone', k.phone], ['Email', k.email], ['Web', k.web], ['Office', k.place]] as const;
  let y = bot(rl) + 6 * u;
  const lw = 30 * u;
  rows.forEach(([l, v], i) => {
    if (y > c.H - M - 6 * u) return;
    const a = T(c, l, M, y, lw, S * u, t.acc, { face: t.lf, lines: 1, name: 'Label' });
    const b = T(c, v ?? '', M + lw, y, c.W - 2 * M - lw, S * u, t.ink, { face: t.bf, lines: 1, name: 'Contact' });
    y = Math.max(bot(a), bot(b)) + 1 * u;
    if (i < rows.length - 1) hr(c, M, y, c.W - 2 * M, t.line, Math.max(2, 0.18 * u), 'Row rule');
    y += 1.4 * u;
  });
  back(c, t.soft);
  const Q = 22 * u;
  box(c, M, M, Q, Q, t.fill, 'Mark block', 1.6 * u);
  c.icon(k.icon ?? 'lucide:sparkles', M + Q * 0.2, M + Q * 0.2, Q * 0.6, t.onFill, 'Brand icon');
  const br = brandT(c, t, k, M, 0, c.W - 2 * M, t.ink, 10, 'left', 1);
  const tg = T(c, k.sub, M, 0, c.W - 2 * M, S * u, t.mut, { face: t.bf, lines: 1, name: 'Tagline' });
  tg.y = r2(c.H - M - tg.h); br.y = r2(tg.y - 2 * u - br.h);
  motion(c, k, 5000);
}

/* ======================= modern ======================= */
export function d6BcSwiss(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k), M = 9 * u;
  front(c); c.bg(t.paper);
  const big = T(c, initials(k.name).slice(0, 1), c.W * 0.5, 0, c.W * 0.5 - 2 * u, 110 * u, contrast(t.fill, t.paper) >= 3.1 ? t.fill : t.acc, { face: t.hf, lines: 1, align: 'right', name: 'Initial art', lineH: 0.8 });
  big.y = r2(c.H - big.h); big.opacity = 0.95; c.overlapOk.add(big.id);
  if (big.y < 0) big.y = 0;
  hr(c, M, M, c.W * 0.4, t.ink, Math.max(4, 0.9 * u), 'Top rule');
  nameRole(c, t, k, M, M + 5 * u, c.W * 0.55, t.ink, t.ink, { size: 10, lines: 2 });
  const ct = info(c, t, k, M, 0, c.W * 0.55, t.ink, t.ink, { noIcons: true, gap: 1 });
  stackV(ct, c.H - M - (Math.max(...ct.map(bot)) - Math.min(...ct.map((o) => o.y))) / 2);
  back(c, t.fill);
  T(c, 'No. 01', M, M, 40 * u, S * u, t.onFill, { face: t.lf, lines: 1, name: 'Index' });
  const br = brandT(c, t, k, M, 0, c.W - 2 * M, t.onFill, 14, 'left', 2);
  br.y = r2(c.H - M - br.h);
  hr(c, M, br.y - 4 * u, c.W - 2 * M, t.onFill, Math.max(4, 0.6 * u), 'Rule');
  motion(c, k, 5000);
}

export function d6BcMesh(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k);
  const mesh = () => {
    c.bg(lin(120, t.deep, t.fill));
    c.circle(c.W * 0.85, c.H * 0.1, 70 * u, rad(0.5, 0.5, 0.5, withAlpha(t.accDeep, 0.9), withAlpha(t.accDeep, 0)), 'Glow');
    c.circle(c.W * 0.1, c.H * 0.95, 60 * u, rad(0.5, 0.5, 0.5, withAlpha(mix(t.fill, '#ffffff', 0.45), 0.85), withAlpha(t.fill, 0)), 'Glow');
    c.circle(c.W * 0.5, c.H * 0.5, 40 * u, rad(0.5, 0.5, 0.5, withAlpha(t.acc, 0.5), withAlpha(t.acc, 0)), 'Glow');
  };
  front(c); mesh();
  const P = 8 * u;
  box(c, P, P, c.W - 2 * P, c.H - 2 * P, withAlpha('#ffffff', 0.84), 'Glass panel', 4 * u, { stroke: { c: withAlpha('#ffffff', 0.95), w: Math.max(2, 0.3 * u) } });
  const M = P + 7 * u;
  nameRole(c, t, k, M, M, c.W - 2 * M - 14 * u, '#16161e', '#3b3b46', { size: 10 });
  c.icon(k.icon ?? 'lucide:sparkles', c.W - M - 11 * u, M, 11 * u, '#16161e', 'Brand icon');
  const ct = info(c, t, k, M, 0, c.W - 2 * M, '#2b2b35', '#2b2b35', { gap: 1.1 });
  stackV(ct, c.H - M - (Math.max(...ct.map(bot)) - Math.min(...ct.map((o) => o.y))) / 2 + 1 * u);
  back(c, t.deep); mesh();
  const pw = 100 * u, ph = 30 * u;
  box(c, (c.W - pw) / 2, (c.H - ph) / 2, pw, ph, withAlpha('#ffffff', 0.86), 'Glass pill', ph / 2, { stroke: { c: withAlpha('#ffffff', 0.95), w: Math.max(2, 0.3 * u) } });
  vmid(T(c, k.brand, (c.W - pw) / 2 + 8 * u, 0, pw - 16 * u, 8.5 * u, '#16161e', { face: t.hf, lines: 1, align: 'center', name: 'Brand name' }), c.H / 2);
  motion(c, k, 5000);
}

export function d6BcBrutal(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k), sw = Math.max(4, 0.9 * u), off = 2.4 * u, P = 7 * u;
  const card = (f: string) => { box(c, P + off, P + off, c.W - 2 * P - off, c.H - 2 * P - off, t.ink, 'Shadow', 3 * u); return box(c, P, P, c.W - 2 * P - off, c.H - 2 * P - off, f, 'Card', 3 * u, { stroke: { c: t.ink, w: sw } }); };
  front(c); c.bg(t.fill);
  card(t.paper);
  const M = P + 7 * u;
  nameRole(c, t, k, M, M, c.W * 0.62, t.ink, t.ink, { size: 10.5 });
  const ct = info(c, t, k, M, 0, c.W - 2 * M, t.ink, t.ink, { gap: 1.1 });
  stackV(ct, c.H - M - off - (Math.max(...ct.map(bot)) - Math.min(...ct.map((o) => o.y))) / 2);
  const sx = c.W - M - 30 * u, sy = M - 2 * u;
  c.circle(sx + 15 * u + 1 * u, sy + 15 * u + 1 * u, 15 * u, t.ink, 'Sticker shadow');
  c.circle(sx + 15 * u, sy + 15 * u, 15 * u, t.fill, 'Sticker', { stroke: { c: t.ink, w: sw } });
  c.icon(k.icon ?? 'lucide:sparkles', sx + 7 * u, sy + 7 * u, 16 * u, inkOn(t.fill, t.ink), 'Brand icon');
  back(c, t.soft);
  card(t.fill);
  const br = brandT(c, t, k, M, 0, c.W - 2 * M - off, inkOn(t.fill, t.onFill), 12, 'left', 2);
  const tg = T(c, k.sub, M, bot(br) + 3 * u, c.W - 2 * M - off, S * u, inkOn(t.fill, t.onFill), { face: t.bf, lines: 2, name: 'Tagline' });
  stackV([br, tg], (c.H - off) / 2);
  motion(c, k, 5000);
}

export function d6BcTypeWall(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k), M = 9 * u;
  front(c); c.bg(t.paper);
  box(c, 0, 0, c.W, 3 * u, t.fill, 'Top bar');
  nameRole(c, t, k, M, M + 2 * u, c.W - 2 * M, t.ink, t.acc, { size: 12 });
  const ct = info(c, t, k, M, 0, c.W - 2 * M, t.mut, t.acc, { gap: 1.1 });
  stackV(ct, c.H - M - (Math.max(...ct.map(bot)) - Math.min(...ct.map((o) => o.y))) / 2);
  back(c, t.deep);
  const word = (k.brand ?? '').toUpperCase();
  const rows = 5, rh = c.H / rows;
  for (let i = 0; i < rows; i++) {
    const hl = i === 2;
    if (hl) box(c, 0, i * rh, c.W, rh, t.fill, 'Highlight band');
    const tx = T(c, word, -0, 0, c.W, rh * 0.82, hl ? t.onFill : t.onDeep, { face: { ...t.hf, upper: true, lineH: 1 }, lines: 1, align: i % 2 ? 'right' : 'left', name: hl ? 'Brand name' : 'Brand repeat', minSize: 31 });
    tx.y = r2(i * rh + (rh - tx.h) / 2);
    if (!hl) { tx.opacity = 0.18; c.overlapOk.add(tx.id); }
  }
  motion(c, k, 5000);
}

export function d6BcHalftone(c: Ctx, k: Copy) {
  const u = c.u, t = th(c, k), M = 9 * u;
  const ht = (col: string, w: number, h: number, x: number, y: number, flip = false) =>
    c.path(x, y, w, h, dotGrid(w, h, 6 * u, (fx, fy) => 2.8 * u * Math.max(0, (flip ? 1 - fx : fx) * 0.7 + (flip ? fy : 1 - fy) * 0.5 - 0.25)), col, 'Halftone dots');
  front(c); c.bg(t.paper);
  ht(t.fill, c.W * 0.5, c.H, c.W * 0.5, 0);
  nameRole(c, t, k, M, M, c.W * 0.6, t.ink, t.acc, { size: 10.5, lines: 2 });
  const kk = { ...k };
  const ct = info(c, t, kk, M, 0, c.W * 0.6, t.ink, t.acc, { gap: 1.1 });
  const hgt = Math.max(...ct.map(bot)) - Math.min(...ct.map((o) => o.y));
  stackV(ct, c.H - M - hgt / 2);
  const pad = 2 * u;
  behind(c, box(c, M - pad, Math.min(...ct.map((o) => o.y)) - pad, c.W * 0.6 + 2 * pad, hgt + 2 * pad, t.paper, 'Text backing'), ct);
  back(c, t.fill);
  ht(withAlpha(t.onFill, 0.25), c.W, c.H, 0, 0, true);
  const bw = c.W - 2 * M;
  const pl = box(c, M, 0, bw, 34 * u, t.paper, 'Name plate', 17 * u);
  const br = T(c, k.brand, M + 8 * u, 0, bw - 16 * u, 9 * u, t.ink, { face: t.hf, lines: 1, align: 'center', name: 'Brand name' });
  pl.y = r2((c.H - pl.h) / 2); vmid(br, c.H / 2);
  motion(c, k, 5000);
}
function behind(c: Ctx, o: Obj, ref: Obj[]) {
  c.drop(o);
  const idx = Math.min(...ref.map((r) => c.page.objects.indexOf(r)).filter((i) => i >= 0));
  c.page.objects.splice(Number.isFinite(idx) ? idx : 0, 0, o);
}
void circD;
