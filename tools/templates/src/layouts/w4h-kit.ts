/**
 * W4-H helpers for education, document and print layouts (decks, worksheets, planners, calendars, menus, flyers,
 * stationery). Not a layout module: NOT registered in LAYOUTS. All geometry and puzzle generators are original.
 */
import type { Obj, TextObj } from '@art/schema';
import type { Ctx, Role, TextOpts } from '../kit.ts';
import type { Copy } from '../copy.ts';
import * as D from './w4d-kit.ts';
import { month as month3 } from './print3-kit.ts';

export const { pp, hole, disc, rrect, withAlpha, mix, contrast, read, dk, lt, onColor, stack, parts, rectP, faceOf, ellPts, thick, pill, lin, starPts, heartPts } = D;
export type { Pt } from './w4d-kit.ts';
export const month = month3;
type Pt = D.Pt;
const f1 = (v: number) => (Math.round(v * 10) / 10).toString();

/* ---------------- document inks on white paper ---------------- */
export interface Ink { paper: string; ink: string; muted: string; acc: string; accT: string; band: string; onBand: string; band2: string; soft: string; soft2: string; line: string }
/** Colours for a document printed on paper (dark palettes become accents on white). */
export function inks(c: Ctx, k?: Copy): Ink {
  const p = c.pal;
  const paper = k?.labels?.paper === 'tint' && !p.dark ? p.bg : '#ffffff';
  const ink = p.dark ? read(p.bg, paper, 7) : read(p.ink, paper, 7);
  const muted = read(p.dark ? mix(p.bg, '#6b7280', 0.5) : p.muted, paper, 4.8);
  const band = p.dark ? p.bg : p.accent;
  const onBand = p.dark ? p.ink : p.onAccent;
  const acc = read(p.dark ? p.accent : p.accent, paper, 3.2);
  const accT = read(p.accent, paper, 4.8);
  const band2 = p.dark ? p.accent : p.accent2;
  return { paper, ink, muted, acc, accT, band, onBand, band2, soft: mix(paper, band, 0.08), soft2: mix(paper, p.dark ? p.accent : p.accent2, 0.18), line: mix(paper, ink, 0.2) };
}

/* ---------------- text helpers ---------------- */
export interface TO extends Partial<Omit<TextOpts, 'x' | 'y' | 'w' | 'size' | 'name'>> { role?: Role; lines?: number }
/** Short text helper. */
export function T(c: Ctx, s: string | undefined, x: number, y: number, w: number, size: number, color: string, name: string, o: TO = {}): TextObj {
  const { lines, ...rest } = o;
  return c.text(s ?? '', { x, y, w, size, color, name, ...(lines ? { maxLines: lines } : {}), ...rest });
}
/** Text vertically centred in [y, y+h] (shrinks to fit h). */
export function cell(c: Ctx, s: string | undefined, x: number, y: number, w: number, h: number, size: number, color: string, name: string, o: TO = {}): TextObj | undefined {
  if (!s) return undefined;
  const t = T(c, s, x, y, w, size, color, name, { maxH: h * 0.94, ...o });
  t.y = Math.round((y + h / 2 - t.h / 2) * 100) / 100;
  return t;
}
export const vc = (t: TextObj, cy: number) => { t.y = Math.round((cy - t.h / 2) * 100) / 100; return t; };
export const bottom = (o: Obj | undefined) => (o ? o.y + o.h : 0);

/**
 * Grow-to-fill: draw(s) adds objects at scale s and returns its bottom y. Starts big (sMax) and shrinks until the
 * block ends above yMax, so short content fills the page instead of leaving it empty. Do not add photos inside.
 */
export function grow(c: Ctx, yMax: number, draw: (s: number) => number, sMax = 1.6, sMin = 0.55): number {
  let s = sMax;
  for (let i = 0; i < 24; i++) {
    const before = new Set(c.page.objects), np = c.problems.length;
    const b = draw(s);
    if (b <= yMax || s * 0.94 < sMin) return s;
    c.page.objects = c.page.objects.filter((o) => before.has(o));
    c.problems.length = np;
    s *= 0.94;
  }
  return s;
}

/* ---------------- tables ---------------- */
export interface TableOpts {
  x: number; y: number; w: number;
  /** column widths as fractions (sum 1) */ cols: number[];
  head?: string[]; rows: string[][];
  rowH: number; headH?: number; size: number;
  ink: string; muted?: string; headBg?: string; headInk?: string; line?: string; zebra?: string;
  align?: ('left' | 'center' | 'right')[];
  /** first column bold / role head */ firstBold?: boolean;
  radius?: number; frame?: boolean; pad?: number; name?: string; lines?: number;
  /** per-cell fill override */ fillOf?: (r: number, col: number) => string | undefined;
}
/** Grid table with optional header row, zebra rows and rules. Returns bottom y. */
export function table(c: Ctx, o: TableOpts): number {
  const u = c.u, pad = o.pad ?? 1.2 * u, hh = o.headH ?? o.rowH, nm = o.name ?? 'Table';
  const xs: number[] = [];
  o.cols.reduce((s, f) => (xs.push(o.x + s * o.w), s + f), 0);
  const cw = (i: number) => o.cols[i]! * o.w;
  let y = o.y;
  const total = (o.head ? hh : 0) + o.rows.length * o.rowH;
  if (o.frame !== false && o.line) c.rect(o.x, o.y, o.w, total, 'none' as never, `${nm} frame`, { fill: { t: 'none' }, stroke: { c: o.line, w: Math.max(2, 0.12 * u) }, radius: o.radius ?? 0 } as never);
  if (o.head) {
    if (o.headBg) c.rect(o.x, y, o.w, hh, o.headBg, `${nm} header`, { radius: o.radius ?? 0 });
    o.head.forEach((h, i) => cell(c, h, xs[i]! + pad, y, cw(i) - 2 * pad, hh, o.size * 0.92, o.headInk ?? o.ink, `${nm} heading`, { role: 'label', align: o.align?.[i] ?? 'left', lines: 2 }));
    y += hh;
  }
  o.rows.forEach((r, ri) => {
    if (o.zebra && ri % 2 === 1) c.rect(o.x, y, o.w, o.rowH, o.zebra, `${nm} row band`);
    r.forEach((s, i) => {
      const fo = o.fillOf?.(ri, i);
      if (fo) c.rect(xs[i]! + 0.25 * u, y + 0.25 * u, cw(i) - 0.5 * u, o.rowH - 0.5 * u, fo, `${nm} cell`, { radius: 0.6 * u });
      cell(c, s, xs[i]! + pad, y, cw(i) - 2 * pad, o.rowH, o.size, i === 0 || !o.muted ? o.ink : o.muted, `${nm} cell text`, { role: i === 0 && o.firstBold ? 'head' : 'body', align: o.align?.[i] ?? 'left', lines: o.lines ?? 2 });
    });
    y += o.rowH;
    if (o.line && ri < o.rows.length - 1) c.rect(o.x, y - 0.06 * u, o.w, 0.12 * u, o.line, `${nm} rule`);
  });
  if (o.line) for (let i = 1; i < xs.length; i++) c.rect(xs[i]! - 0.06 * u, o.y, 0.12 * u, total, o.line, `${nm} column rule`);
  return y;
}

/* ---------------- lines, guides, boxes ---------------- */
/** Writing lines. */
export function rules(c: Ctx, x: number, y: number, w: number, n: number, gap: number, col: string, t = 0.12, name = 'Writing line') {
  let d = '';
  for (let i = 0; i < n; i++) d += pp(rectP(0, i * gap, w, t * c.u));
  return c.path(x, y, w, (n - 1) * gap + t * c.u, d, col, name);
}
/** Dashed horizontal line as a path of short rectangles. */
export function dashH(c: Ctx, x: number, y: number, w: number, col: string, t: number, dash: number, gap: number, name = 'Dashed line') {
  let d = '';
  for (let s = 0; s < w - 0.5; s += dash + gap) d += pp(rectP(s, 0, Math.min(dash, w - s), t));
  return c.path(x, y - t / 2, w, t, d, col, name);
}
/** Handwriting guide: top + base solid, mid dashed (4-line kids paper uses descender line). */
export function handGuide(c: Ctx, x: number, y: number, w: number, h: number, col: string, mid: string, desc = false): Obj[] {
  const u = c.u, t = 0.16 * u;
  const out: Obj[] = [c.rect(x, y, w, t, col, 'Guide top line'), dashH(c, x, y + h / 2, w, mid, t, 1.4 * u, 0.9 * u, 'Guide mid line'), c.rect(x, y + h - t, w, t * 1.6, col, 'Guide base line')];
  if (desc) out.push(dashH(c, x, y + h * 1.4, w, withAlpha(mid, 0.5), t * 0.8, 0.6 * u, 0.6 * u, 'Guide descender line'));
  return out;
}
/** Rounded rectangle with dashed outline. */
export function dashBox(c: Ctx, x: number, y: number, w: number, h: number, col: string, r: number, name = 'Dashed box', fill = 'none') {
  const u = c.u;
  return c.rect(x, y, w, h, fill === 'none' ? ({ t: 'none' } as never) : fill, name, { radius: r, stroke: { c: col, w: Math.max(2, 0.18 * u), dash: [1.2 * u, 0.8 * u], cap: 'round' } });
}
/** Outline-only box. */
export function box(c: Ctx, x: number, y: number, w: number, h: number, col: string, r: number, name = 'Box', t = 0.14, fill?: string) {
  return c.rect(x, y, w, h, fill ?? ({ t: 'none' } as never), name, { radius: r, stroke: { c: col, w: Math.max(2, t * c.u) } });
}
/** Checkbox row: square + text. Returns bottom. */
export function checks(c: Ctx, items: string[], x: number, y: number, w: number, size: number, ink: string, line: string, gap: number, name = 'Checklist'): number {
  const s = size * 1.05;
  for (const it of items) {
    box(c, x, y + size * 0.1, s, s, line, s * 0.18, `${name} box`, 0.14);
    const t = T(c, it, x + s * 1.7, y, w - s * 1.7, size, ink, `${name} item`, { lines: 2 });
    y = Math.max(y + s, t.y + t.h) + gap;
  }
  return y - gap;
}
/** Bulleted list (dot + text) in a column. Returns bottom. */
export function bullets(c: Ctx, items: string[], x: number, y: number, w: number, size: number, ink: string, dot: string, gap: number, o: { name?: string; lines?: number; num?: boolean; numInk?: string } = {}): number {
  const r = size * 0.22;
  items.forEach((it, i) => {
    if (o.num) {
      c.circle(x + size * 0.55, y + size * 0.62, size * 0.62, dot, 'Number dot');
      T(c, String(i + 1), x, y + size * 0.62 - size * 0.45, size * 1.1, size * 0.62, o.numInk ?? '#ffffff', 'Number', { role: 'head', align: 'center', lines: 1, minSize: c.minFont });
    } else c.circle(x + r, y + size * 0.68, r, dot, 'Bullet');
    const ind = o.num ? size * 1.7 : size * 1.1;
    const t = T(c, it, x + ind, y, w - ind, size, ink, o.name ?? 'List item', { lines: o.lines ?? 3 });
    if (o.num) vc(t, Math.max(y + size * 0.62, t.y + t.h / 2));
    y = t.y + t.h + gap;
  });
  return y - gap;
}

/* ---------------- brand marks ---------------- */
export function badge(c: Ctx, x: number, y: number, s: number, bg: string, fg: string, icon: string, name = 'Logo mark', kind: 'circle' | 'square' | 'shield' = 'circle'): Obj[] {
  const out: Obj[] = [];
  if (kind === 'circle') out.push(c.circle(x + s / 2, y + s / 2, s / 2, bg, `${name} shape`));
  else if (kind === 'square') out.push(c.rect(x, y, s, s, bg, `${name} shape`, { radius: s * 0.24 }));
  else out.push(c.path(x, y, s, s * 1.12, shield(s, s * 1.12), bg, `${name} shape`));
  out.push(c.icon(icon, x + s * 0.24, y + s * (kind === 'shield' ? 0.26 : 0.24), s * 0.52, fg, `${name} icon`));
  return out;
}
export const shield = (w: number, h: number) => `M0 0H${f1(w)}V${f1(h * 0.5)}C${f1(w)} ${f1(h * 0.78)} ${f1(w * 0.72)} ${f1(h * 0.92)} ${f1(w / 2)} ${f1(h)}C${f1(w * 0.28)} ${f1(h * 0.92)} 0 ${f1(h * 0.78)} 0 ${f1(h * 0.5)}Z`;

/* ---------------- price / money ---------------- */
export const num = (s?: string) => Number((s ?? '').replace(/[^\d.-]/g, '')) || 0;
export function money(n: number, cur = '$') {
  const s = n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return `${cur}${s}`;
}

/* ---------------- puzzles (deterministic) ---------------- */
/** Perfect maze on a cols × rows grid (recursive backtracker). Returns wall segments path data in a w × h box. */
export function mazeD(cols: number, rows: number, w: number, h: number, t: number, r: () => number): string {
  const cw = w / cols, ch = h / rows;
  const right = Array.from({ length: rows }, () => Array<boolean>(cols).fill(true));
  const down = Array.from({ length: rows }, () => Array<boolean>(cols).fill(true));
  const seen = Array.from({ length: rows }, () => Array<boolean>(cols).fill(false));
  const st: [number, number][] = [[0, 0]];
  seen[0]![0] = true;
  while (st.length) {
    const [x, y] = st[st.length - 1]!;
    const nb = ([[1, 0], [-1, 0], [0, 1], [0, -1]] as [number, number][]).map(([dx, dy]) => [x + dx, y + dy] as [number, number]).filter(([nx, ny]) => nx >= 0 && ny >= 0 && nx < cols && ny < rows && !seen[ny]![nx]);
    if (!nb.length) { st.pop(); continue; }
    const [nx, ny] = nb[Math.floor(r() * nb.length)]!;
    if (nx > x) right[y]![x] = false; else if (nx < x) right[y]![nx] = false; else if (ny > y) down[y]![x] = false; else down[ny]![x] = false;
    seen[ny]![nx] = true;
    st.push([nx, ny]);
  }
  let d = '';
  const seg = (x0: number, y0: number, x1: number, y1: number) => { d += thick([[x0, y0], [x1, y1]], t, true); };
  // outer frame with entrance (top-left) and exit (bottom-right)
  seg(cw, 0, w, 0); seg(0, 0, 0, h); seg(w, 0, w, h); seg(0, h, w - cw, h);
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
    if (x < cols - 1 && right[y]![x]) seg((x + 1) * cw, y * ch, (x + 1) * cw, (y + 1) * ch);
    if (y < rows - 1 && down[y]![x]) seg(x * cw, (y + 1) * ch, (x + 1) * cw, (y + 1) * ch);
  }
  return d;
}
/** Word search grid: places words (across, down, diagonal) then fills with letters. */
export function wordSearch(words: string[], n: number, r: () => number, diag = true): string[][] {
  const g: string[][] = Array.from({ length: n }, () => Array<string>(n).fill(''));
  const dirs: [number, number][] = diag ? [[1, 0], [0, 1], [1, 1]] : [[1, 0], [0, 1]];
  for (const w0 of words) {
    const w = w0.toUpperCase().replace(/[^A-Z]/g, '');
    for (let tries = 0; tries < 400; tries++) {
      const [dx, dy] = dirs[Math.floor(r() * dirs.length)]!;
      const x = Math.floor(r() * (n - (dx ? w.length : 0) + (dx ? 1 : 0)));
      const y = Math.floor(r() * (n - (dy ? w.length : 0) + (dy ? 1 : 0)));
      if (x + dx * (w.length - 1) >= n || y + dy * (w.length - 1) >= n) continue;
      let ok = true;
      for (let i = 0; i < w.length; i++) { const ch = g[y + dy * i]![x + dx * i]; if (ch && ch !== w[i]) { ok = false; break; } }
      if (!ok) continue;
      for (let i = 0; i < w.length; i++) g[y + dy * i]![x + dx * i] = w[i]!;
      break;
    }
  }
  const AZ = 'ABCDEFGHIJKLMNOPRSTUWY';
  for (const row of g) for (let i = 0; i < n; i++) if (!row[i]) row[i] = AZ[Math.floor(r() * AZ.length)]!;
  return g;
}
/** Outline points for dot-to-dot pictures in a unit box. */
export const DOT_SHAPES: Record<string, Pt[]> = {
  star: starPts(0.5, 0.53, 0.48, 5, 0.42).map(([x, y]) => [x, y] as Pt),
  house: [[0.15, 0.95], [0.15, 0.45], [0.05, 0.47], [0.5, 0.08], [0.95, 0.47], [0.85, 0.45], [0.85, 0.95], [0.6, 0.95], [0.6, 0.68], [0.4, 0.68], [0.4, 0.95]],
  fish: [[0.05, 0.5], [0.18, 0.32], [0.38, 0.2], [0.58, 0.22], [0.75, 0.36], [0.95, 0.18], [0.88, 0.5], [0.95, 0.82], [0.75, 0.64], [0.58, 0.78], [0.38, 0.8], [0.18, 0.68]],
  boat: [[0.05, 0.62], [0.95, 0.62], [0.78, 0.88], [0.22, 0.88], [0.05, 0.62], [0.48, 0.62], [0.48, 0.06], [0.82, 0.55], [0.52, 0.55]],
  rocket: [[0.5, 0.03], [0.65, 0.22], [0.68, 0.6], [0.85, 0.78], [0.85, 0.95], [0.65, 0.85], [0.35, 0.85], [0.15, 0.95], [0.15, 0.78], [0.32, 0.6], [0.35, 0.22]],
  heart: D.heartPts(0.5, 0.5, 0.95, 0.9, 0, 18),
  tree: [[0.5, 0.03], [0.75, 0.3], [0.64, 0.3], [0.85, 0.55], [0.72, 0.55], [0.95, 0.8], [0.58, 0.8], [0.58, 0.97], [0.42, 0.97], [0.42, 0.8], [0.05, 0.8], [0.28, 0.55], [0.15, 0.55], [0.36, 0.3], [0.25, 0.3]],
};

/* ---------------- small vector art ---------------- */
/** Pencil (diagonal) in a w × h box: [body, tip, lead, eraser]. */
export function pencil(w: number, h: number): [string, string, string, string] {
  const t = Math.min(w, h) * 0.22;
  const a: Pt = [w * 0.92, h * 0.08], b: Pt = [w * 0.22, h * 0.78];
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]), nx = Math.sin(ang) * t / 2, ny = -Math.cos(ang) * t / 2;
  const body = pp([[a[0] + nx, a[1] + ny], [b[0] + nx, b[1] + ny], [b[0] - nx, b[1] - ny], [a[0] - nx, a[1] - ny]]);
  const tipP: Pt = [w * 0.06, h * 0.94];
  const tip = pp([[b[0] + nx, b[1] + ny], [tipP[0], tipP[1]], [b[0] - nx, b[1] - ny]]);
  const lead = pp([[tipP[0] + (b[0] - tipP[0]) * 0.32 + nx * 0.32, tipP[1] + (b[1] - tipP[1]) * 0.32 + ny * 0.32], [tipP[0], tipP[1]], [tipP[0] + (b[0] - tipP[0]) * 0.32 - nx * 0.32, tipP[1] + (b[1] - tipP[1]) * 0.32 - ny * 0.32]]);
  const e: Pt = [a[0] - (a[0] - b[0]) * 0.12, a[1] - (a[1] - b[1]) * 0.12];
  const eraser = pp([[a[0] + nx, a[1] + ny], [e[0] + nx, e[1] + ny], [e[0] - nx, e[1] - ny], [a[0] - nx, a[1] - ny]]);
  return [body, tip, lead, eraser];
}
/** Open book silhouette: [pages, cover]. */
export function bookOpen(w: number, h: number): [string, string] {
  const cover = pp([[0, h * 0.18], [w * 0.5, h * 0.3], [w, h * 0.18], [w, h], [w * 0.5, h * 0.9], [0, h]]);
  const L = pp([[w * 0.05, h * 0.08], [w * 0.48, h * 0.2], [w * 0.48, h * 0.84], [w * 0.05, h * 0.9]]);
  const R = pp([[w * 0.52, h * 0.2], [w * 0.95, h * 0.08], [w * 0.95, h * 0.9], [w * 0.52, h * 0.84]]);
  return [L + R, cover];
}
/** Scattered geometric confetti (circles, squares, triangles) avoiding a box. */
export function shapesField(w: number, h: number, r: () => number, n: number, s: number, avoid?: { x: number; y: number; w: number; h: number }): string {
  let d = '';
  for (let i = 0, k = 0; i < n && k < n * 8; k++) {
    const x = r() * w, y = r() * h, z = s * (0.6 + r() * 0.8);
    if (avoid && x > avoid.x - z && x < avoid.x + avoid.w + z && y > avoid.y - z && y < avoid.y + avoid.h + z) continue;
    const kind = Math.floor(r() * 3);
    if (kind === 0) d += disc(x, y, z / 2, 16);
    else if (kind === 1) d += pp(D.ellPts(x, y, z / 2, z / 2, r() * 3, 4));
    else d += pp(D.ellPts(x, y, z / 1.7, z / 1.7, r() * 3, 3));
    i++;
  }
  return d;
}
/** Wavy band edge (top boundary waves) filling to the bottom of a w × h box. */
export function waveBand(w: number, h: number, amp: number, waves = 2, phase = 0): string {
  const pts: Pt[] = [];
  for (let i = 0; i <= 48; i++) { const x = (i / 48) * w; pts.push([x, amp + Math.sin((i / 48) * Math.PI * 2 * waves + phase) * amp]); }
  return pp([...pts, [w, h], [0, h]]);
}
/** Scalloped (awning) edge along the bottom of a strip w × h. */
export function scallops(w: number, h: number, n: number): string {
  const cw = w / n;
  let d = pp(rectP(0, 0, w, h * 0.45));
  for (let i = 0; i < n; i++) d += disc(cw * (i + 0.5), h * 0.45, cw / 2, 18);
  return d;
}
/** Tick-mark ruler band (for school designs). */
export function rulerD(w: number, h: number, step: number): string {
  let d = '';
  let i = 0;
  for (let x = step; x < w - 0.5; x += step, i++) { const l = i % 10 === 9 ? h * 0.6 : i % 5 === 4 ? h * 0.42 : h * 0.26; d += pp(rectP(x - h * 0.03, 0, h * 0.06, l)); }
  return d;
}
/** Simple sparkle (4-point star). */
export const sparkle = (cx: number, cy: number, r: number) => pp([[cx, cy - r], [cx + r * 0.22, cy - r * 0.22], [cx + r, cy], [cx + r * 0.22, cy + r * 0.22], [cx, cy + r], [cx - r * 0.22, cy + r * 0.22], [cx - r, cy], [cx - r * 0.22, cy - r * 0.22]]);

/** Title-case first letter helper for initials in marks. */
export const initials = (s?: string) => (s ?? '').split(/\s+/).filter((w) => /^[A-Za-z]/.test(w)).slice(0, 2).map((w) => w[0]!.toUpperCase()).join('');
