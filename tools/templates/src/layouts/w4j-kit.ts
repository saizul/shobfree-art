/**
 * W4-J helpers + original vector art for the w4j-* corporate & B2B layouts (hiring, HR, conferences, SaaS launches,
 * case studies, agencies, real estate, decks, one-pagers, email headers, LinkedIn).
 * Not a layout module: NOT registered in LAYOUTS. Every drawing (device mockups, UI skeletons, badges, stamps,
 * maps, patterns) is original geometry written for ShobFree Art.
 */
import type { Obj, TextObj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import { lin, shadow, stroke } from '../kit.ts';
import type { Copy } from '../copy.ts';
import { contrast, mix, withAlpha } from '../color.ts';
import { pill } from './common.ts';
import { pp, hole, ellPts, disc, rrect, thick, type Pt } from './w4a-kit.ts';
import { fx, stack, heads, foot, details, iconRows, on, dk, lt, parts, rows, vc, hf, FACES, type Box, type Ln } from './w4f-kit.ts';
import { readable, contacts, initials, bars, hbars, donut, lineArea, dotsD, hatchD, ringsD, waveD, lockup, logo } from './w4c-kit.ts';
import { arcText } from './w4e-kit.ts';
import * as K from './social2kit.ts';

export { pp, hole, ellPts, disc, rrect, thick, type Pt, pill, mix, withAlpha, contrast, lin, shadow, stroke };
export { fx, stack, heads, foot, details, iconRows, on, dk, lt, parts, rows, vc, hf, FACES, type Box };
export { readable, contacts, initials, bars, hbars, donut, lineArea, dotsD, hatchD, ringsD, waveD, lockup, logo, arcText, K };

/* ---------------- copy helpers ---------------- */
export const lab = (k: Copy, key: string, d = '') => k.labels?.[key] ?? d;
export const has = (k: Copy, key: string) => !!k.labels?.[key];
/** Photo hint from labels.photo (theme / id / 'none'). */
export const ph = (k: Copy, d = 'workspace') => k.labels?.photo ?? d;

/* ---------------- theme ---------------- */
/** Colour set for a surface: ink/muted/accent made readable on bg. */
export interface Th { bg: string; ink: string; muted: string; acc: string; accFill: string; onAcc: string; card: string; cardInk: string; cardMuted: string; line: string; dark: boolean; deco: string }
export function th(c: Ctx, mode: 'light' | 'dark' | 'brand' | 'paper' = 'light'): Th {
  const p = c.pal;
  let bg: string;
  if (mode === 'brand') bg = p.dark ? p.bg : p.accent;
  else if (mode === 'dark') bg = p.dark ? p.bg : mix(p.ink, '#000000', 0.3);
  else if (mode === 'paper') bg = '#ffffff';
  else bg = p.dark ? '#ffffff' : p.bg;
  const dark = on(bg) === '#ffffff';
  const baseInk = dark ? (p.dark ? p.ink : '#ffffff') : p.dark ? '#14161b' : p.ink;
  const baseMuted = dark ? (p.dark ? p.muted : mix('#ffffff', bg, 0.18)) : p.dark ? '#4a4f57' : p.muted;
  const accRaw = mode === 'brand' && !p.dark ? (p.onAccent2 ? p.accent2 : '#ffffff') : p.accent;
  const acc = readable(accRaw, bg, 4.7);
  const card = dark ? mix(bg, '#ffffff', 0.1) : mode === 'paper' ? (p.dark ? '#f3f4f6' : p.bg) : '#ffffff';
  const cardDark = on(card) === '#ffffff';
  return {
    bg, dark, ink: readable(baseInk, bg, 7), muted: readable(baseMuted.slice(0, 7), bg, 4.7), acc,
    accFill: mode === 'brand' ? (dark ? '#ffffff' : p.ink) : p.accent, onAcc: mode === 'brand' ? (dark ? bg : '#ffffff') : p.onAccent,
    card, cardInk: cardDark ? '#ffffff' : p.dark ? '#14161b' : p.ink, cardMuted: cardDark ? '#e5e7eb' : p.dark ? '#4a4f57' : readable(p.muted, card, 4.7),
    line: withAlpha(dark ? '#ffffff' : '#000000', 0.14), deco: dark ? withAlpha('#ffffff', 0.08) : p.deco,
  };
}
/** Accent-coloured text readable on bg. */
export const accOn = (c: Ctx, bg: string, need = 3.1) => readable(c.pal.accent, bg, need);

/* ---------------- small builders ---------------- */
export const soft = (c: Ctx, a = 0.14, y = 0.8, blur = 3) => shadow(withAlpha('#000000', a), 0, y * c.u, blur * c.u);
export const T = (c: Ctx, s: string | undefined, x: number, y: number, w: number, size: number, color: string, name: string, o: Partial<Parameters<Ctx['text']>[1]> = {}): TextObj =>
  c.text(s ?? '', { x, y, w, size, color, name, ...o });
/** Tracked uppercase label. */
export const L = (c: Ctx, s: string | undefined, x: number, y: number, w: number, size: number, color: string, name = 'Label', align: TextObj['align'] = 'left') =>
  c.text(s ?? '', { x, y, w, size, role: 'label', name, color, align, maxLines: 1 });
/** Bottom of an object or a list. */
export const bot = (o: Obj | Obj[]) => { const a = Array.isArray(o) ? o : [o]; return Math.max(...a.map((x) => x.y + x.h)); };

/** Monogram avatar (no faces): circle with initials. */
export function avatar(c: Ctx, cx: number, cy: number, r0: number, name: string, bg: string, fg = on(bg)): Obj[] {
  const r = Math.max(r0, (c.minFont * 1.03) / 0.72);
  bg = readable(bg, fg, 4.7);
  const out: Obj[] = [c.circle(cx, cy, r, bg, 'Avatar')];
  const t = c.text(initials(name) || '•', { x: cx - r, y: 0, w: 2 * r, size: r * 0.72, role: 'head', name: 'Avatar initials', color: fg, align: 'center', maxLines: 1, minSize: 1 });
  vc(t, cy);
  out.push(t);
  return out;
}

/** Portrait photo slot that always stays a placeholder (people photos are the user's own). */
export function portrait(c: Ctx, x: number, y: number, w: number, h: number, frame = 'circle', fill?: string): Obj[] {
  const o = c.photo(x, y, w, h, frame, fill, {}, 'none');
  return c.lastPhotoArt ? [o, c.lastPhotoArt] : [o];
}

/** Brand row: small square mark with initials + name. */
export function brandRow(c: Ctx, k: Copy, x: number, y: number, s0: number, col: string, mark: string, o: { w?: number; align?: 'left' | 'right'; icon?: string; scrim?: string } = {}): Obj[] {
  if (!k.brand) return [];
  const s = Math.max(s0, (c.minFont * 1.02) / 0.42);
  const w = o.w ?? c.W * 0.4;
  const t = c.text(k.brand, { x: 0, y, w: w - s * 1.5, size: s * 0.62, role: 'head', name: 'Brand', color: col, maxLines: 1 });
  c.hug(t);
  const total = s + s * 0.4 + t.w;
  const x0 = o.align === 'right' ? x - total : x;
  const sc = o.scrim ? c.rect(x0 - s * 0.35, y + t.h / 2 - s * 0.85, total + s * 0.9, s * 1.7, o.scrim, 'Brand scrim', { radius: s * 0.85 }) : null;
  if (mark.length > 7) mark = col;
  const fg = on(mark);
  const m = c.path(x0, y + t.h / 2 - s / 2, s, s, pp(rrect(0, 0, s, s, s * 0.28)), mark, 'Brand mark');
  const ic = o.icon ?? k.icon;
  const inner = ic
    ? c.icon(ic, x0 + s * 0.22, y + t.h / 2 - s * 0.28, s * 0.56, fg, 'Brand mark icon')
    : vc(c.text(initials(k.brand).slice(0, 2), { x: x0, y: 0, w: s, size: s * 0.42, role: 'head', name: 'Brand mark initials', color: fg, align: 'center', maxLines: 1 }), y + t.h / 2);
  t.x = x0 + s * 1.4;
  c.front(t);
  return [...(sc ? [sc] : []), m, inner, t];
}

/** Decorative pseudo QR block (seeded), labelled as a placeholder for the user's own code. */
export function qrish(c: Ctx, x: number, y: number, s: number, col: string, bg = '#ffffff'): Obj[] {
  const n = 21, cell = s / n;
  let d = '';
  const finder = (fx0: number, fy0: number) => pp(rrect(fx0, fy0, cell * 7, cell * 7, cell)) + hole(rrect(fx0 + cell, fy0 + cell, cell * 5, cell * 5, cell * 0.5)) + pp(rrect(fx0 + cell * 2, fy0 + cell * 2, cell * 3, cell * 3, cell * 0.4));
  d += finder(0, 0) + finder((n - 7) * cell, 0) + finder(0, (n - 7) * cell);
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const inF = (i < 8 && j < 8) || (i > n - 9 && j < 8) || (i < 8 && j > n - 9);
    if (inF || c.r() < 0.52) continue;
    d += pp([[i * cell, j * cell], [(i + 1) * cell, j * cell], [(i + 1) * cell, (j + 1) * cell], [i * cell, (j + 1) * cell]]);
  }
  return [c.rect(x - cell, y - cell, s + 2 * cell, s + 2 * cell, bg, 'QR code placeholder background', { radius: cell }), c.path(x, y, s, s, d, col, 'QR code placeholder')];
}

/** Skeleton text lines (shapes, not text) for mock UIs. */
export function skel(c: Ctx, x: number, y: number, w: number, n: number, h: number, col: string, gap = h * 0.9, name = 'UI line'): number {
  let yy = y;
  for (let i = 0; i < n; i++) {
    const ww = i === n - 1 && n > 1 ? w * (0.45 + c.r() * 0.2) : w * (0.82 + c.r() * 0.18);
    c.rect(x, yy, ww, h, col, name, { radius: h / 2 });
    yy += h + gap;
  }
  return yy;
}

/* ---------------- device mockups ---------------- */
export interface Dev { screen: Box; all: Box }
/** Phone (portrait). Height = w * 2.04. Returns the screen box (draw UI inside). */
export function phone(c: Ctx, x: number, y: number, w: number, o: { body?: string; screen?: string; rot?: number; shadowOn?: boolean } = {}): Dev {
  const h = w * 2.04, r = w * 0.17, b = w * 0.045;
  const body = o.body ?? '#16181d';
  const extra = o.rot ? { rot: o.rot } : {};
  c.rect(x, y, w, h, body, 'Phone body', { radius: r, ...(o.shadowOn !== false ? { shadow: soft(c, 0.28, 1.6, 5) } : {}), ...extra });
  c.rect(x + w + w * 0.004, y + h * 0.2, w * 0.018, h * 0.1, dk(body, 0.2), 'Phone side button', extra);
  const s: Box = { x: x + b, y: y + b, w: w - 2 * b, h: h - 2 * b };
  c.rect(s.x, s.y, s.w, s.h, o.screen ?? '#ffffff', 'Phone screen', { radius: r - b, ...extra });
  c.rect(x + w * 0.36, y + b + w * 0.035, w * 0.28, w * 0.075, body, 'Phone camera island', { radius: w * 0.04, ...extra });
  return { screen: { x: s.x, y: s.y + w * 0.15, w: s.w, h: s.h - w * 0.2 }, all: { x, y, w, h } };
}
/** Laptop (screen 16:10 + base). Total height ≈ w * 0.68. */
export function laptop(c: Ctx, x: number, y: number, w: number, o: { body?: string; screen?: string } = {}): Dev {
  const lw = w * 0.84, lx = x + (w - lw) / 2, lh = lw * 0.64, b = lw * 0.025;
  const body = o.body ?? '#1d2027';
  c.rect(lx, y, lw, lh, body, 'Laptop lid', { radius: lw * 0.03, shadow: soft(c, 0.22, 1.2, 4) });
  const s: Box = { x: lx + b, y: y + b, w: lw - 2 * b, h: lh - 2.4 * b };
  c.rect(s.x, s.y, s.w, s.h, o.screen ?? '#ffffff', 'Laptop screen', { radius: lw * 0.008 });
  const by = y + lh, bh = w * 0.04;
  c.path(x, by, w, bh, `M${w * 0.0} 0H${w}L${w * 0.97} ${bh}H${w * 0.03}Z`, lt(body, 0.55), 'Laptop base');
  c.rect(x + w * 0.42, by, w * 0.16, bh * 0.35, lt(body, 0.35), 'Laptop notch', { radius: bh * 0.2 });
  return { screen: s, all: { x, y, w, h: lh + bh } };
}
/** Browser window with tab bar; returns the page box. */
export function browser(c: Ctx, x: number, y: number, w: number, h: number, o: { frame?: string; page?: string; url?: string; accent?: string } = {}): Dev {
  const bar = Math.max(h * 0.08, w * 0.045);
  const frame = o.frame ?? '#e9ebef';
  c.rect(x, y, w, h, frame, 'Browser window', { radius: bar * 0.35, shadow: soft(c, 0.2, 1.2, 4) });
  const dr = bar * 0.13;
  ['#ef6b5e', '#f4bf4f', '#61c454'].forEach((col, i) => c.circle(x + bar * 0.5 + i * dr * 3.2, y + bar / 2, dr, col, 'Window dot'));
  c.rect(x + bar * 1.8, y + bar * 0.22, w * 0.55, bar * 0.56, on(frame) === '#ffffff' ? withAlpha('#ffffff', 0.12) : '#ffffff', 'Address bar', { radius: bar * 0.28 });
  c.icon('lucide:lock', x + bar * 1.95, y + bar * 0.33, bar * 0.34, on(frame) === '#ffffff' ? '#cfd3da' : '#7a808a', 'Address bar lock');
  const pg: Box = { x: x + bar * 0.12, y: y + bar, w: w - bar * 0.24, h: h - bar * 1.12 };
  c.rect(pg.x, pg.y, pg.w, pg.h, o.page ?? '#ffffff', 'Browser page', { radius: bar * 0.22 });
  return { screen: pg, all: { x, y, w, h } };
}
/** Tablet (landscape 4:3). */
export function tablet(c: Ctx, x: number, y: number, w: number, o: { body?: string; screen?: string } = {}): Dev {
  const h = w * 0.72, b = w * 0.035;
  c.rect(x, y, w, h, o.body ?? '#202329', 'Tablet body', { radius: w * 0.05, shadow: soft(c, 0.24, 1.4, 5) });
  const s: Box = { x: x + b, y: y + b, w: w - 2 * b, h: h - 2 * b };
  c.rect(s.x, s.y, s.w, s.h, o.screen ?? '#ffffff', 'Tablet screen', { radius: w * 0.02 });
  return { screen: s, all: { x, y, w, h } };
}
/** Smart watch (generic) with band. */
export function watch(c: Ctx, x: number, y: number, w: number, o: { body?: string; band?: string; screen?: string } = {}): Dev {
  const h = w * 1.18, bandW = w * 0.62;
  c.rect(x + (w - bandW) / 2, y - w * 0.55, bandW, h + w * 1.1, o.band ?? '#3a3f48', 'Watch band', { radius: bandW * 0.3 });
  c.rect(x, y, w, h, o.body ?? '#16181d', 'Watch case', { radius: w * 0.26, shadow: soft(c, 0.25, 1.2, 4) });
  c.rect(x + w, y + h * 0.28, w * 0.07, h * 0.18, '#2b2f36', 'Watch crown', { radius: w * 0.03 });
  const b = w * 0.07;
  const s: Box = { x: x + b, y: y + b, w: w - 2 * b, h: h - 2 * b };
  c.rect(s.x, s.y, s.w, s.h, o.screen ?? '#0b0d10', 'Watch screen', { radius: w * 0.2 });
  return { screen: s, all: { x, y, w, h } };
}

/* ---------------- mock UIs (shapes only, scale with the box) ---------------- */
export interface UiCol { acc: string; acc2: string; ink: string; soft: string; card: string; bg: string }
export function uiCols(c: Ctx, bg = '#ffffff'): UiCol {
  const p = c.pal;
  const dark = on(bg) === '#ffffff';
  return { acc: p.accent, acc2: p.accent2, ink: dark ? '#e8eaee' : '#2a2e36', soft: dark ? withAlpha('#ffffff', 0.16) : '#e6e8ec', card: dark ? mix(bg, '#ffffff', 0.08) : '#f4f5f7', bg };
}
/** Dashboard: sidebar, KPI cards, bar chart, list. */
export function uiDash(c: Ctx, b: Box, col: UiCol) {
  const p = Math.min(b.w, b.h) * 0.05, sw = b.w * 0.18;
  c.rect(b.x, b.y, sw, b.h, col.card, 'UI sidebar');
  c.rect(b.x + p, b.y + p, sw * 0.4, sw * 0.4, col.acc, 'UI logo', { radius: sw * 0.1 });
  for (let i = 0; i < 5; i++) c.rect(b.x + p, b.y + p * 2.2 + sw * 0.4 + i * p * 1.3, sw - 2 * p, p * 0.45, i === 1 ? col.acc : col.soft, 'UI nav item', { radius: p * 0.2 });
  const x0 = b.x + sw + p, w0 = b.w - sw - 2 * p;
  c.rect(x0, b.y + p, w0 * 0.4, p * 0.7, col.ink, 'UI title', { radius: p * 0.3 });
  const kw = (w0 - 2 * p * 0.8) / 3, ky = b.y + p * 2.4, kh = b.h * 0.2;
  for (let i = 0; i < 3; i++) {
    const kx = x0 + i * (kw + p * 0.8);
    c.rect(kx, ky, kw, kh, col.card, 'UI KPI card', { radius: p * 0.4 });
    c.rect(kx + p * 0.6, ky + p * 0.6, kw * 0.4, p * 0.4, col.soft, 'UI KPI label', { radius: p * 0.2 });
    c.rect(kx + p * 0.6, ky + kh * 0.48, kw * (0.5 + 0.12 * i), kh * 0.24, i === 0 ? col.acc : col.ink, 'UI KPI value', { radius: p * 0.2 });
  }
  const cy = ky + kh + p * 0.9, ch = b.h - (cy - b.y) - p;
  c.rect(x0, cy, w0 * 0.62, ch, col.card, 'UI chart card', { radius: p * 0.4 });
  const n = 8, bw = (w0 * 0.62 - p * 1.6) / n;
  for (let i = 0; i < n; i++) {
    const v = 0.3 + 0.6 * ((Math.sin(i * 1.3 + 1) + 1) / 2) * (0.6 + i / n * 0.5);
    const bh = (ch - p * 1.8) * Math.min(0.95, v);
    c.rect(x0 + p * 0.8 + i * bw + bw * 0.2, cy + ch - p * 0.8 - bh, bw * 0.6, bh, i === n - 2 ? col.acc : col.acc2, 'UI bar', { radius: bw * 0.15 });
  }
  const lx = x0 + w0 * 0.62 + p * 0.8, lw = w0 * 0.38 - p * 0.8;
  c.rect(lx, cy, lw, ch, col.card, 'UI list card', { radius: p * 0.4 });
  for (let i = 0; i < 4; i++) {
    const ry = cy + p * 0.8 + i * (ch - p) / 4;
    c.circle(lx + p * 1.1, ry + p * 0.5, p * 0.45, i === 0 ? col.acc : col.soft, 'UI list dot');
    c.rect(lx + p * 2, ry + p * 0.3, lw - p * 3, p * 0.4, col.soft, 'UI list line', { radius: p * 0.2 });
  }
}
/** Phone app screen: greeting, balance card with line chart, rows. */
export function uiApp(c: Ctx, b: Box, col: UiCol, kind: 'chart' | 'chat' | 'tasks' | 'calendar' = 'chart') {
  const p = b.w * 0.07;
  c.rect(b.x + p, b.y + p * 0.4, b.w * 0.42, p * 0.55, col.ink, 'UI title', { radius: p * 0.25 });
  c.circle(b.x + b.w - p * 1.5, b.y + p * 0.65, p * 0.6, col.acc2, 'UI avatar');
  let y = b.y + p * 1.8;
  if (kind === 'chart') {
    const ch = b.h * 0.3;
    c.rect(b.x + p, y, b.w - 2 * p, ch, col.acc, 'UI hero card', { radius: p * 0.6 });
    const onA = on(col.acc);
    c.rect(b.x + p * 1.8, y + p * 0.8, b.w * 0.3, p * 0.35, withAlpha(onA, 0.6), 'UI hero label', { radius: p * 0.2 });
    c.rect(b.x + p * 1.8, y + p * 1.5, b.w * 0.45, p * 0.75, onA, 'UI hero value', { radius: p * 0.3 });
    const gw = b.w - 3.6 * p, gh = ch * 0.38;
    const pts: Pt[] = [0.3, 0.45, 0.35, 0.6, 0.5, 0.75, 0.68, 0.9].map((v, i, a) => [(i / (a.length - 1)) * gw, gh - v * gh]);
    c.path(b.x + 1.8 * p, y + ch - gh - p * 0.6, gw, gh, thick(pts, p * 0.18), onA, 'UI hero chart');
    y += ch + p * 0.9;
    for (let i = 0; i < 4 && y + p * 2 < b.y + b.h; i++) {
      c.rect(b.x + p, y, b.w - 2 * p, p * 1.8, col.card, 'UI row', { radius: p * 0.45 });
      c.rect(b.x + p * 1.5, y + p * 0.4, p, p, i % 2 ? col.acc2 : col.acc, 'UI row icon', { radius: p * 0.3 });
      c.rect(b.x + p * 3, y + p * 0.55, b.w * 0.36, p * 0.32, col.ink, 'UI row line', { radius: p * 0.16 });
      c.rect(b.x + p * 3, y + p * 1.05, b.w * 0.22, p * 0.28, col.soft, 'UI row line 2', { radius: p * 0.14 });
      y += p * 2.3;
    }
  } else if (kind === 'chat') {
    for (let i = 0; i < 6 && y + p * 2.4 < b.y + b.h; i++) {
      const me = i % 2 === 1, bw = b.w * (0.45 + ((i * 37) % 30) / 100);
      const bh = p * (i % 3 === 0 ? 2.4 : 1.6);
      c.rect(me ? b.x + b.w - p - bw : b.x + p, y, bw, bh, me ? col.acc : col.card, 'UI chat bubble', { radius: p * 0.6 });
      y += bh + p * 0.6;
    }
    c.rect(b.x + p, b.y + b.h - p * 2, b.w - 2 * p, p * 1.4, col.card, 'UI input', { radius: p * 0.7 });
  } else if (kind === 'tasks') {
    for (let i = 0; i < 7 && y + p * 1.8 < b.y + b.h; i++) {
      const done = i < 3;
      c.rect(b.x + p, y, p, p, done ? col.acc : col.bg, 'UI checkbox', { radius: p * 0.25, stroke: { c: done ? col.acc : col.soft, w: p * 0.12 } });
      c.rect(b.x + p * 2.6, y + p * 0.3, b.w * (0.4 + ((i * 23) % 25) / 100), p * 0.38, done ? col.soft : col.ink, 'UI task line', { radius: p * 0.2 });
      y += p * 1.8;
    }
  } else {
    const cw = (b.w - 2 * p) / 7;
    for (let i = 0; i < 35; i++) {
      const cx = b.x + p + (i % 7) * cw, cy = y + Math.floor(i / 7) * cw;
      if (cy + cw > b.y + b.h) break;
      const hi = i === 17 || i === 18;
      c.rect(cx + cw * 0.12, cy + cw * 0.12, cw * 0.76, cw * 0.76, hi ? col.acc : col.card, 'UI calendar day', { radius: cw * 0.2 });
    }
  }
}
/** Landing page skeleton: nav, hero copy bars, CTA, image card. */
export function uiLanding(c: Ctx, b: Box, col: UiCol) {
  const p = Math.min(b.w, b.h) * 0.06;
  c.rect(b.x + p, b.y + p * 0.7, p * 1.2, p * 0.7, col.acc, 'UI logo', { radius: p * 0.2 });
  for (let i = 0; i < 3; i++) c.rect(b.x + b.w * 0.5 + i * b.w * 0.11, b.y + p * 0.9, b.w * 0.07, p * 0.3, col.soft, 'UI nav link', { radius: p * 0.15 });
  c.rect(b.x + b.w - p * 4, b.y + p * 0.6, p * 3, p * 0.9, col.acc, 'UI nav button', { radius: p * 0.45 });
  const hy = b.y + b.h * 0.26;
  c.rect(b.x + p, hy, b.w * 0.42, p * 0.9, col.ink, 'UI hero line', { radius: p * 0.3 });
  c.rect(b.x + p, hy + p * 1.3, b.w * 0.34, p * 0.9, col.ink, 'UI hero line', { radius: p * 0.3 });
  skel(c, b.x + p, hy + p * 2.9, b.w * 0.38, 2, p * 0.32, col.soft, p * 0.35);
  c.rect(b.x + p, hy + p * 4.6, p * 3.6, p * 1.1, col.acc, 'UI hero button', { radius: p * 0.55 });
  const ix = b.x + b.w * 0.54, iw = b.w * 0.46 - p, ih = b.h * 0.56;
  c.rect(ix, hy - p * 0.4, iw, ih, col.card, 'UI hero card', { radius: p * 0.5 });
  c.circle(ix + iw * 0.5, hy - p * 0.4 + ih * 0.45, ih * 0.22, col.acc2, 'UI hero shape');
  c.rect(ix + iw * 0.15, hy - p * 0.4 + ih * 0.78, iw * 0.7, p * 0.4, col.soft, 'UI hero caption', { radius: p * 0.2 });
}

/* ---------------- shapes & art ---------------- */
/** Rounded-rect path in box space. */
export const rr = (x: number, y: number, w: number, h: number, r: number) => pp(rrect(x, y, w, h, Math.min(r, w / 2, h / 2)));
/** Arrow pointing right (in a w x h box). */
export const arrowR = (w: number, h: number) => pp([[0, h * 0.36], [w * 0.62, h * 0.36], [w * 0.62, 0], [w, h / 2], [w * 0.62, h], [w * 0.62, h * 0.64], [0, h * 0.64]]);
/** Chevron ribbon segment (process steps). */
export const chevron = (w: number, h: number, tip = h * 0.35, first = false) => pp([[0, 0], [w - tip, 0], [w, h / 2], [w - tip, h], [0, h], ...(first ? [] : [[tip, h / 2] as Pt])]);
/** Starburst / seal outline. */
export function burst(w: number, h: number, n = 18, inner = 0.86): string {
  const pts: Pt[] = [];
  for (let i = 0; i < n * 2; i++) { const a = (i / (n * 2)) * Math.PI * 2 - Math.PI / 2, r = i % 2 ? inner : 1; pts.push([w / 2 + Math.cos(a) * (w / 2) * r, h / 2 + Math.sin(a) * (h / 2) * r]); }
  return pp(pts);
}
/** Ring (annulus). */
export const ring = (s: number, t: number) => pp(ellPts(s / 2, s / 2, s / 2, s / 2, 0, 56)) + hole(ellPts(s / 2, s / 2, s / 2 - t, s / 2 - t, 0, 56));
/** Isometric-ish stacked blocks (growth art). */
export function blocks(w: number, h: number, n = 4): string[] {
  const out: string[] = [];
  const bw = w / n;
  for (let i = 0; i < n; i++) { const bh = h * (0.3 + (0.7 * (i + 1)) / n); out.push(rr(i * bw + bw * 0.08, h - bh, bw * 0.84, bh, bw * 0.12)); }
  return out;
}
/** House outline (real estate): returns [walls, roof, door, window]. */
export function house(w: number, h: number): string[] {
  const roofH = h * 0.42;
  return [
    pp([[w * 0.14, roofH * 0.9], [w * 0.86, roofH * 0.9], [w * 0.86, h], [w * 0.14, h]]),
    pp([[0, roofH], [w / 2, 0], [w, roofH], [w * 0.88, roofH], [w / 2, roofH * 0.22], [w * 0.12, roofH]]),
    rr(w * 0.42, h * 0.66, w * 0.16, h * 0.34, w * 0.02),
    rr(w * 0.22, h * 0.52, w * 0.14, h * 0.14, w * 0.01) + rr(w * 0.64, h * 0.52, w * 0.14, h * 0.14, w * 0.01),
  ];
}
/** Street map art: blocks + roads + river in a w x h box; returns [blocks, roads, park, water]. */
export function mapArt(w: number, h: number, r: () => number): string[] {
  let blocksD = '', parkD = '';
  const roads = thick([[0, h * 0.35], [w, h * 0.28]], h * 0.035) + thick([[w * 0.3, 0], [w * 0.38, h]], h * 0.035) + thick([[w * 0.68, 0], [w * 0.62, h]], h * 0.025) + thick([[0, h * 0.75], [w, h * 0.8]], h * 0.025);
  const cols = 6, rows = 5, cw = w / cols, chh = h / rows;
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
    const x = i * cw + cw * 0.12, y = j * chh + chh * 0.14;
    if (i === 4 && j === 1) { parkD += rr(x, y, cw * 0.8, chh * 0.75, cw * 0.1); continue; }
    if (r() < 0.15) continue;
    blocksD += rr(x, y, cw * (0.5 + r() * 0.3), chh * (0.45 + r() * 0.3), cw * 0.05);
  }
  const water = pp([[0, h * 0.9], [w * 0.3, h * 0.86], [w * 0.6, h * 0.95], [w, h * 0.9], [w, h], [0, h]]);
  return [blocksD, roads, parkD, water];
}
/** Map pin path (w x h, tip at bottom centre). */
export function pinD(w: number, h: number): string {
  const r = w / 2, pts: Pt[] = [];
  for (let i = 0; i <= 32; i++) { const a = Math.PI * 0.82 + (i / 32) * Math.PI * 1.36; pts.push([r + Math.cos(a) * r, r + Math.sin(a) * r]); }
  return pp([[w / 2, h], ...pts]) + hole(ellPts(r, r, r * 0.42, r * 0.42, 0, 24));
}
/** Lanyard hole slot. */
export const slotD = (w: number, h: number) => rr(0, 0, w, h, h / 2);
/** Abstract corporate shapes: overlapping rounded quarter discs. */
export function quarter(s: number, corner: 'tl' | 'tr' | 'bl' | 'br'): string {
  const pts: Pt[] = [];
  const cx = corner.includes('l') ? 0 : s, cy = corner.includes('t') ? 0 : s;
  const a0 = { tl: 0, tr: Math.PI / 2, br: Math.PI, bl: Math.PI * 1.5 }[corner];
  pts.push([cx, cy]);
  for (let i = 0; i <= 24; i++) { const a = a0 + (i / 24) * (Math.PI / 2); pts.push([cx + Math.cos(a) * s, cy + Math.sin(a) * s]); }
  return pp(pts);
}
/** Grid of small plus marks. */
export function plusGrid(w: number, h: number, gap: number, s: number, t: number): string {
  let d = '';
  for (let y = gap / 2; y < h; y += gap) for (let x = gap / 2; x < w; x += gap) d += pp([[x - s, y - t], [x + s, y - t], [x + s, y + t], [x - s, y + t]]) + pp([[x - t, y - s], [x + t, y - s], [x + t, y + s], [x - t, y + s]]);
  return d;
}
/** Concentric arcs (quarter) in a corner. */
export function arcsD(s: number, n: number, t: number): string {
  let d = '';
  for (let i = 1; i <= n; i++) {
    const R = (s * i) / n, a: Pt[] = [], b: Pt[] = [];
    for (let j = 0; j <= 20; j++) { const ang = (j / 20) * (Math.PI / 2); a.push([Math.cos(ang) * R, Math.sin(ang) * R]); b.push([Math.cos(ang) * (R - t), Math.sin(ang) * (R - t)]); }
    d += pp([...a, ...b.reverse()]);
  }
  return d;
}
/** Laurel half (vertical) for awards: leaves along an arc on the left; mirrored by caller with `mirror`. */
export function laurelD(w: number, h: number, mirror = false): string {
  let d = '';
  const n = 7;
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1), a = Math.PI * (0.62 + 0.62 * t);
    const cx = w * 0.95 + Math.cos(a) * w * 0.85, cy = h * 0.5 - Math.sin(a) * h * 0.46 * -1;
    const lw = w * 0.32, lh = w * 0.15;
    d += pp(ellPts(cx, cy, lw / 2, lh / 2, a + Math.PI / 2.4, 16));
  }
  d += thick(Array.from({ length: 13 }, (_, i) => { const a = Math.PI * (0.6 + 0.66 * (i / 12)); return [w * 0.95 + Math.cos(a) * w * 0.8, h * 0.5 + Math.sin(a) * h * 0.46] as Pt; }), w * 0.035);
  if (!mirror) return d;
  return d.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (_m, x, y) => `${Math.round((w - Number(x)) * 10) / 10} ${y}`);
}
/** Confetti of small geometric bits in a box (deterministic). */
export function confetti(c: Ctx, b: Box, cols: string[], n = 26, s = 1.4) {
  for (let i = 0; i < n; i++) {
    const x = b.x + c.r() * b.w, y = b.y + c.r() * b.h, k = c.r(), sz = (0.8 + c.r()) * s * c.u, col = cols[i % cols.length]!;
    if (k < 0.33) c.circle(x, y, sz * 0.5, col, 'Confetti');
    else if (k < 0.66) c.rect(x, y, sz * 1.6, sz * 0.55, col, 'Confetti', { rot: Math.round(c.r() * 180), radius: sz * 0.2 });
    else c.path(x, y, sz, sz, pp([[sz / 2, 0], [sz, sz], [0, sz]]), col, 'Confetti', { rot: Math.round(c.r() * 180) });
  }
}

/* ---------------- text helpers ---------------- */
/** Fitted single text block in a box (shrinks to fit maxH). */
export function fitText(c: Ctx, s: string | undefined, b: Box, size: number, color: string, name: string, o: Partial<Parameters<Ctx['text']>[1]> = {}): TextObj {
  return c.text(s ?? '', { x: b.x, y: b.y, w: b.w, size, color, name, maxH: b.h, ...o });
}
/** "Value / label" stat block: big value, small label underneath. Returns [value, label]. */
export function stat(c: Ctx, v: string, l: string, x: number, y: number, w: number, size: number, vcol: string, lcol: string, align: TextObj['align'] = 'left', face?: ReturnType<typeof hf>): TextObj[] {
  const a = c.text(v, { x, y, w, size, role: 'head', name: 'Stat value', color: vcol, align, maxLines: 1, ...(face ? { face } : {}) });
  const b = c.text(l, { x, y: a.y + a.h + size * 0.12, w, size: Math.max(size * 0.3, c.minFont), name: 'Stat label', color: lcol, align, maxLines: 2 });
  return [a, b];
}

/** stack() that also accepts '' entries (from `k.x && {...}` with empty strings). */
export function stk(c: Ctx, x: number, w: number, y0: number, y1: number, ls: (Ln | '' | null | false | undefined)[], o: Parameters<typeof stack>[6] = {}) {
  return stack(c, x, w, y0, y1, ls.map((l) => l || null), o);
}
