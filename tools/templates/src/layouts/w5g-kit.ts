/**
 * W5-G helpers (carousels, album covers, digital signage, video-call backgrounds, wallpapers). NOT a layout module:
 * not spread into LAYOUTS. Re-uses the W5-C / W5-A kits read-only (animation `E/an/loop/timing/done` keep the 50 % rule)
 * and adds a fitted text stack, carousel chrome and original drawings (blobs, ridges, contours, leaves, books, clocks…).
 */
import type { Obj, ShapeObj, TextObj } from '@art/schema';
import type { Ctx, Role } from '../kit.ts';
import type { Face } from '../fonts.ts';
import { E, an, loop, done, T, F, mix, withAlpha, contrast, poly, rr, circ, circH, type Pt } from './w5c-kit.ts';

export * from './w5c-kit.ts';

const n1 = (v: number) => (Math.round(v * 10) / 10).toString();

/* ---------------- colour ---------------- */
/** Most readable of the candidates on bg (first one that reaches `min`, else the best). */
export function pick(bg: string, cands: string[], min = 4.5): string {
  for (const x of cands) if (contrast(x, bg) >= min) return x;
  return cands.reduce((a, b) => (contrast(b, bg) > contrast(a, bg) ? b : a), cands[0]!);
}
/** Readable ink on a colour: palette ink / bg first, then white / near black. */
export const ink = (c: Ctx, bg: string, min = 4.5) => pick(bg, [c.pal.ink, c.pal.bg, '#ffffff', '#15130f'], min);
/** Accent that reads on bg (>= 3), else ink. */
export const acc = (c: Ctx, bg: string, min = 3) => pick(bg, [c.pal.accent, c.pal.accent2, c.pal.ink, '#ffffff', '#15130f'], min);

/* ---------------- text stack ---------------- */
export interface Spec {
  s?: string | null;
  size: number; // in u
  face?: Face;
  role?: Role;
  color: string;
  lines?: number;
  name: string;
  ls?: number;
  gap?: number; // gap after (u)
  enter?: string;
  delay?: number;
  min?: number; // min scale of this line (default 0.6)
}
/** Vertical block of texts fitted into [y0, y1]; returns top / bottom and the text objects (animated if `animate`). */
export function stack(c: Ctx, x: number, w: number, y0: number, y1: number, specs: Spec[], o: { anchor?: 'top' | 'middle' | 'bottom'; align?: TextObj['align']; gap?: number; animate?: boolean; base?: number } = {}) {
  const u = c.u;
  const live = specs.filter((sp) => sp.s);
  const made: TextObj[] = [];
  const res = c.fitStack((k) => {
    made.length = 0;
    return live.map((sp) => {
      const t = T(c, sp.s!, { x, y: 0, w, size: sp.size * u * Math.max(k, sp.min ?? 0.6), name: sp.name, color: sp.color, align: o.align ?? 'left', maxLines: sp.lines ?? 4, ...(sp.face ? { face: sp.face } : { role: sp.role ?? 'body' }), ...(sp.ls !== undefined ? { ls: sp.ls } : {}) });
      made.push(t);
      return t;
    });
  }, { y0, y1, gap: () => live.slice(0, -1).map((sp) => (sp.gap ?? o.gap ?? 2.2) * u), anchor: o.anchor ?? 'top' });
  if (o.animate) live.forEach((sp, i) => an(made[i]!, E(sp.enter ?? (i ? 'fade' : 'rise'), sp.delay ?? (o.base ?? 200) + i * 350)));
  return { ...res, objs: [...made] };
}
/** One fitted line (single text), shorthand. */
export function line1(c: Ctx, s: string | undefined, x: number, y: number, w: number, size: number, color: string, name: string, o: { face?: Face; role?: Role; align?: TextObj['align']; lines?: number; maxH?: number } = {}): TextObj | null {
  if (!s) return null;
  return T(c, s, { x, y, w, size: size * c.u, name, color, align: o.align ?? 'left', maxLines: o.lines ?? 1, ...(o.maxH ? { maxH: o.maxH } : {}), ...(o.face ? { face: o.face } : { role: o.role ?? 'body' }) });
}
/** Split "a|b" rows. */
export const rows = (items: string[] | undefined): [string, string][] => (items ?? []).map((s) => { const [a, ...b] = s.split('|'); return [a!.trim(), b.join('|').trim()]; });

/* ---------------- carousel chrome ---------------- */
/** "03 / 08" counter + handle + progress segments (page i of n, 0-based). */
export function chrome(c: Ctx, i: number, n: number, o: { color: string; dim: string; handle?: string; top?: boolean; face?: Face; M?: number }) {
  const u = c.u, M = o.M ?? 7 * u;
  const lab = o.face ?? F('space-grotesk', 700, { lineH: 1.1 });
  const y = o.top === false ? c.H - M - 2.6 * u : M - 1 * u;
  T(c, `${String(i + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}`, { x: c.W - M - 30 * u, y, w: 30 * u, size: 2.4 * u, name: 'Slide counter', color: o.color, align: 'right', maxLines: 1, face: lab });
  if (o.handle) T(c, o.handle, { x: M, y, w: c.W * 0.55, size: 2.4 * u, name: 'Handle', color: o.color, maxLines: 1, face: lab });
  const by = o.top === false ? M - 1.6 * u : c.H - M + 1.4 * u, bw = c.W - 2 * M, seg = bw / n;
  c.rect(M, by, bw, 0.5 * u, o.dim, 'Progress track', { radius: 0.25 * u });
  c.rect(M, by, seg * (i + 1), 0.5 * u, o.color, 'Progress', { radius: 0.25 * u });
}
/** Swipe cue: label + arrow (bottom right). */
export function swipe(c: Ctx, s: string | undefined, color: string, o: { M?: number; y?: number } = {}) {
  const u = c.u, M = o.M ?? 7 * u, aw = 9 * u, ah = 3.6 * u, y = o.y ?? c.H - M - 6 * u;
  c.path(c.W - M - aw, y, aw, ah, arrowLine(aw, ah, 0.5 * u), color, 'Swipe arrow');
  if (s) T(c, s, { x: c.W - M - aw - 32 * u, y: y + ah / 2 - 1.6 * u, w: 30 * u, size: 2.5 * u, name: 'Swipe label', color, align: 'right', maxLines: 1, role: 'label' });
}
/** Thin arrow (shaft + open head) as a filled path in w x h. */
export function arrowLine(w: number, h: number, t: number): string {
  const m = h / 2, hw = h * 0.55;
  return poly([[0, m - t / 2], [w - t * 1.4, m - t / 2], [w - hw, t * 0.4], [w - hw + t, -t * 0.6 + t], [w, m], [w - hw + t, h - t * 0.4], [w - hw, h - t * 0.4], [w - t * 1.4, m + t / 2], [0, m + t / 2]]);
}

/* ---------------- drawings (box coordinates, original geometry) ---------------- */
/** Organic blob from a seeded rng: n lobes around (w/2,h/2). */
export function blob(w: number, h: number, r: () => number, n = 7, j = 0.22): string {
  const pts: Pt[] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2, k = 1 - j + r() * j * 2;
    pts.push([w / 2 + (Math.cos(a) * w * k) / 2, h / 2 + (Math.sin(a) * h * k) / 2]);
  }
  let d = '';
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n]!, p1 = pts[i]!, p2 = pts[(i + 1) % n]!, p3 = pts[(i + 2) % n]!;
    if (!i) d += `M${n1(p1[0])} ${n1(p1[1])}`;
    d += `C${n1(p1[0] + (p2[0] - p0[0]) / 6)} ${n1(p1[1] + (p2[1] - p0[1]) / 6)} ${n1(p2[0] - (p3[0] - p1[0]) / 6)} ${n1(p2[1] - (p3[1] - p1[1]) / 6)} ${n1(p2[0])} ${n1(p2[1])}`;
  }
  return d + 'Z';
}
/** Mountain ridge filled to the bottom: n peaks, heights hMin..1 of h (seeded). */
export function ridge(w: number, h: number, r: () => number, n = 6, hMin = 0.35, soft = false): string {
  const pts: Pt[] = [[0, h], [0, h * (1 - (hMin + r() * (1 - hMin)) * 0.7)]];
  for (let i = 0; i < n; i++) {
    const x0 = ((i + 0.5) / n) * w + (r() - 0.5) * (w / n) * 0.5;
    pts.push([x0, h * (1 - (hMin + r() * (1 - hMin)))]);
    if (i < n - 1) pts.push([((i + 1) / n) * w + (r() - 0.5) * (w / n) * 0.3, h * (1 - (hMin * 0.6 + r() * 0.25))]);
  }
  pts.push([w, h * (1 - (hMin + r() * (1 - hMin)) * 0.6)], [w, h]);
  if (!soft) return poly(pts);
  // smooth hills
  let d = `M0 ${n1(h)}L${n1(pts[1]![0])} ${n1(pts[1]![1])}`;
  for (let i = 1; i < pts.length - 2; i++) {
    const a = pts[i]!, b = pts[i + 1]!, mx = (a[0] + b[0]) / 2;
    d += `C${n1(mx)} ${n1(a[1])} ${n1(mx)} ${n1(b[1])} ${n1(b[0])} ${n1(b[1])}`;
  }
  return d + `L${n1(w)} ${n1(h)}Z`;
}
/** Horizontal wave band from y (fraction of h) with amplitude a, k periods, filled down to the bottom. */
export function waveFill(w: number, h: number, y: number, a: number, k: number, ph = 0): string {
  const pts: Pt[] = [[0, h]];
  const N = 60;
  for (let i = 0; i <= N; i++) { const x = (i / N) * w; pts.push([x, h * y + Math.sin((i / N) * k * Math.PI * 2 + ph) * a]); }
  pts.push([w, h]);
  return poly(pts);
}
/** Thin wavy stroke lines (filled ribbons of thickness t) stacked vertically: count lines across h. */
export function waveLines(w: number, h: number, count: number, a: number, k: number, t: number, ph = 0, drift = 0.6): string {
  let d = '';
  const N = 72;
  for (let j = 0; j < count; j++) {
    const y0 = ((j + 0.5) / count) * h, top: Pt[] = [], bot: Pt[] = [];
    for (let i = 0; i <= N; i++) {
      const x = (i / N) * w, y = y0 + Math.sin((i / N) * k * Math.PI * 2 + ph + j * drift) * a;
      top.push([x, y - t / 2]); bot.push([x, y + t / 2]);
    }
    d += poly([...top, ...bot.reverse()]);
  }
  return d;
}
/** Topographic contours: concentric wobbly rings around (cx, cy) as ribbons of thickness t. */
export function contours(w: number, h: number, cx: number, cy: number, n: number, step: number, t: number, r: () => number): string {
  let d = '';
  const ph = [r() * 6, r() * 6, r() * 6];
  for (let j = 1; j <= n; j++) {
    const R = j * step, outer: Pt[] = [], inner: Pt[] = [];
    const N = 90;
    for (let i = 0; i < N; i++) {
      const a = (i / N) * Math.PI * 2;
      const k = 1 + 0.12 * Math.sin(a * 3 + ph[0]! + j * 0.3) + 0.07 * Math.sin(a * 5 + ph[1]!) + 0.05 * Math.cos(a * 2 + ph[2]! + j * 0.2);
      const rr0 = R * k;
      outer.push([cx + Math.cos(a) * (rr0 + t / 2), cy + Math.sin(a) * (rr0 + t / 2)]);
      inner.push([cx + Math.cos(a) * (rr0 - t / 2), cy + Math.sin(a) * (rr0 - t / 2)]);
    }
    d += poly(outer) + poly(inner.reverse());
  }
  void w; void h;
  return d;
}
/** Leaf (pointed oval) along the x axis in w x h. */
export const leafD = (w: number, h: number) => `M0 ${n1(h / 2)}C${n1(w * 0.25)} ${n1(-h * 0.1)} ${n1(w * 0.75)} ${n1(-h * 0.05)} ${n1(w)} ${n1(h / 2)}C${n1(w * 0.75)} ${n1(h * 1.05)} ${n1(w * 0.25)} ${n1(h * 1.1)} 0 ${n1(h / 2)}Z`;
/** Potted plant: pot + leaves fan (returns [pot, leaves]). */
export function plantD(w: number, h: number, leaves = 7): [string, string] {
  const pw = w * 0.5, ph = h * 0.3, px = (w - pw) / 2, py = h - ph;
  const pot = poly([[px, py], [px + pw, py], [px + pw * 0.86, h], [px + pw * 0.14, h]]) + rr(px - pw * 0.06, py - ph * 0.12, pw * 1.12, ph * 0.18, ph * 0.05);
  let lv = '';
  for (let i = 0; i < leaves; i++) {
    const a = -Math.PI / 2 + ((i / (leaves - 1)) - 0.5) * Math.PI * 0.95;
    const L = h * (0.42 + 0.22 * Math.cos(((i / (leaves - 1)) - 0.5) * Math.PI)), lw = L * 0.28;
    const bx = w / 2, by = py - ph * 0.05;
    const tip: Pt = [bx + Math.cos(a) * L, by + Math.sin(a) * L];
    const nx = -Math.sin(a) * lw, ny = Math.cos(a) * lw;
    const m: Pt = [bx + Math.cos(a) * L * 0.5, by + Math.sin(a) * L * 0.5];
    lv += `M${n1(bx)} ${n1(by)}Q${n1(m[0] + nx)} ${n1(m[1] + ny)} ${n1(tip[0])} ${n1(tip[1])}Q${n1(m[0] - nx)} ${n1(m[1] - ny)} ${n1(bx)} ${n1(by)}Z`;
  }
  return [pot, lv];
}
/** Row of book spines standing on a shelf line (w x h), seeded heights; returns path data per colour group (3). */
export function books(w: number, h: number, r: () => number, gapEvery = 0): [string, string, string] {
  const out: [string, string, string] = ['', '', ''];
  let x = 0, i = 0;
  while (x < w - h * 0.08) {
    const bw = h * (0.1 + r() * 0.1), bh = h * (0.62 + r() * 0.38);
    if (x + bw > w) break;
    const lean = gapEvery && i % gapEvery === gapEvery - 1;
    out[i % 3] += lean ? poly([[x, h], [x + bw, h], [x + bw + bh * 0.35, h - bh * 0.94], [x + bh * 0.35, h - bh]]) : rr(x, h - bh, bw, bh, bw * 0.08);
    x += bw + h * 0.012 + (lean ? bh * 0.38 : 0);
    i++;
  }
  return out;
}
/** Clock face ticks (12) as ribbons in a D box. */
export function ticks(D: number, t: number, L: number): string {
  let d = '';
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2, R = D / 2, l = i % 3 ? L * 0.6 : L;
    const x0 = R + Math.sin(a) * (R - l), y0 = R - Math.cos(a) * (R - l), x1 = R + Math.sin(a) * R * 0.98, y1 = R - Math.cos(a) * R * 0.98;
    const nx = Math.cos(a) * t / 2, ny = Math.sin(a) * t / 2;
    d += poly([[x0 - nx, y0 - ny], [x1 - nx, y1 - ny], [x1 + nx, y1 + ny], [x0 + nx, y0 + ny]]);
  }
  return d;
}
/** Clock hand from the centre of D box at angle deg (0 = 12 o'clock), length L, thickness t. */
export function hand(D: number, deg: number, L: number, t: number): string {
  const a = (deg * Math.PI) / 180, c0 = D / 2;
  const tx = c0 + Math.sin(a) * L, ty = c0 - Math.cos(a) * L, nx = Math.cos(a) * t / 2, ny = Math.sin(a) * t / 2;
  return poly([[c0 - nx, c0 - ny], [tx - nx, ty - ny], [tx + nx, ty + ny], [c0 + nx, c0 + ny]]) + circ(c0, c0, t);
}
/** Half disc (top half) in w x h (h = w/2). */
export const halfD = (w: number, h: number, flip = false) => (flip ? `M0 0A${n1(w / 2)} ${n1(h)} 0 0 0 ${n1(w)} 0Z` : `M0 ${n1(h)}A${n1(w / 2)} ${n1(h)} 0 0 1 ${n1(w)} ${n1(h)}Z`);
/** Quarter disc anchored at a corner ('tl' | 'tr' | 'bl' | 'br') in an s x s box. */
export function quarterD(s: number, at: 'tl' | 'tr' | 'bl' | 'br'): string {
  if (at === 'tl') return `M0 0H${n1(s)}A${n1(s)} ${n1(s)} 0 0 1 0 ${n1(s)}Z`;
  if (at === 'tr') return `M${n1(s)} 0V${n1(s)}A${n1(s)} ${n1(s)} 0 0 1 0 0Z`;
  if (at === 'bl') return `M0 ${n1(s)}V0A${n1(s)} ${n1(s)} 0 0 1 ${n1(s)} ${n1(s)}Z`;
  return `M${n1(s)} ${n1(s)}H0A${n1(s)} ${n1(s)} 0 0 1 ${n1(s)} 0Z`;
}
/** Horizontal slices cut through a disc (retro sun): returns the disc minus n gaps in the lower half. */
export function slicedSun(D: number, n: number): string {
  let d = circ(D / 2, D / 2, D / 2);
  for (let i = 0; i < n; i++) {
    const y = D * (0.55 + (i / n) * 0.42), g = D * (0.012 + i * 0.006);
    const R = D / 2, far = Math.max(Math.abs(y - R), Math.abs(y + g - R));
    if (far >= R) continue;
    const hw = Math.sqrt(R * R - far * far);
    d += holeRect(R - hw, y, 2 * hw, g); // counter-clockwise hole, fully inside the disc
  }
  return d;
}
/** Dotted leader between x0 and x1 at y (dots of radius r every step). */
export function leader(x0: number, x1: number, y: number, r: number, step: number): string {
  let d = '';
  for (let x = x0 + r; x <= x1 - r; x += step) d += circ(x, y, r);
  return d;
}
/** Simple fictional monogram mark: rounded square + two letters are text; this draws a geometric mark (3 variants). */
export function markD(s: number, v: number): string {
  if (v % 3 === 0) return circ(s / 2, s / 2, s / 2) + circH(s / 2, s / 2, s * 0.3); // ring
  if (v % 3 === 1) return poly([[s / 2, 0], [s, s / 2], [s / 2, s], [0, s / 2]]) + poly([[s / 2, s * 0.28], [s * 0.28, s / 2], [s / 2, s * 0.72], [s * 0.72, s / 2]]); // diamond frame
  return rr(0, 0, s * 0.46, s, s * 0.23) + rr(s * 0.54, 0, s * 0.46, s * 0.6, s * 0.23); // two pills
}
/** Window with 4 panes (frame ribbons) in w x h. */
export function windowD(w: number, h: number, t: number): string {
  const pw = (w - 3 * t) / 2, ph = (h - 3 * t) / 2;
  return rr(0, 0, w, h, t * 0.6) + holeRect(t, t, pw, ph) + holeRect(2 * t + pw, t, pw, ph) + holeRect(t, 2 * t + ph, pw, ph) + holeRect(2 * t + pw, 2 * t + ph, pw, ph);
}
/** Counter-clockwise rectangle (a hole inside a clockwise shape). */
export const holeRect = (x: number, y: number, w: number, h: number) => `M${n1(x)} ${n1(y)}V${n1(y + h)}H${n1(x + w)}V${n1(y)}Z`;
/** Scatter of small circles (stars / confetti) in w x h, seeded. */
export function scatter(w: number, h: number, n: number, r0: number, r1: number, r: () => number, avoid?: { x: number; y: number; w: number; h: number }): string {
  let d = '';
  for (let i = 0, made = 0; i < n * 4 && made < n; i++) {
    const x = r() * w, y = r() * h, rad = r0 + r() * (r1 - r0);
    if (avoid && x > avoid.x && x < avoid.x + avoid.w && y > avoid.y && y < avoid.y + avoid.h) continue;
    d += circ(x, y, rad); made++;
  }
  return d;
}
/** Rounded-corner card with soft shadow (shorthand). */
export function card(c: Ctx, x: number, y: number, w: number, h: number, fill: string, name: string, o: { radius?: number; shadow?: number; stroke?: string } = {}): ShapeObj {
  return c.rect(x, y, w, h, fill, name, { radius: o.radius ?? 2 * c.u, ...(o.shadow ? { shadow: { c: withAlpha('#000000', o.shadow), x: 0, y: 0.8 * c.u, blur: 3.5 * c.u } } : {}), ...(o.stroke ? { stroke: { c: o.stroke, w: Math.max(2, 0.2 * c.u) } } : {}) });
}
/** Icon tile: rounded square + centred icon. */
export function tile(c: Ctx, icon: string | undefined, x: number, y: number, s: number, bg: string, fg: string, name = 'Icon'): Obj[] {
  const r = c.rect(x, y, s, s, bg, `${name} tile`, { radius: s * 0.28 });
  if (!icon) return [r];
  const i = c.icon(icon, x + s * 0.22, y + s * 0.22, s * 0.56, fg, name);
  return [r, i];
}

/* ---------------- automatic staggered animation (signage, backgrounds) ---------------- */
/**
 * Animate the top-level objects of every page: page-covering shapes stay still, the rest enter top-to-bottom /
 * left-to-right in a stagger that ends by 45 % of the page; objects whose layer name matches `pulse` get a gentle loop,
 * `drift` a slow breathe loop (decor), `still` are left static. Then `done()` checks the 50 % rule.
 */
export function autoAnim(c: Ctx, o: { ms?: number; pulse?: RegExp; drift?: RegExp; still?: RegExp; enter?: string; first?: number } = {}) {
  const D = o.ms ?? 10000;
  for (const p of c.pages) {
    p.durationMs ??= D;
    const dur = p.durationMs;
    const movers = p.objects.filter((ob) => !(ob.w >= c.W * 0.92 && ob.h >= c.H * 0.92) && !(o.still && o.still.test(ob.name ?? '')));
    const order = [...movers].sort((a, b) => a.y + a.x * 0.15 - (b.y + b.x * 0.15));
    const end = dur * 0.45, start = o.first ?? 150;
    const step = order.length > 1 ? Math.min(220, (end - start - 800) / (order.length - 1)) : 0;
    order.forEach((ob, i) => {
      const nm = ob.name ?? '';
      const type = o.enter ?? (ob.type === 'text' ? (ob.h > c.u * 6 ? 'rise' : 'fade') : ob.type === 'image' ? 'fade' : /icon|badge|price|burst/i.test(nm) ? 'pop' : 'fade');
      const ms = type === 'pop' ? 550 : type === 'rise' ? 700 : 650;
      const emph = o.pulse && o.pulse.test(nm) ? loop('pulse', 1800) : o.drift && o.drift.test(nm) ? loop('breathe', 4200) : undefined;
      an(ob, E(type, Math.max(0, Math.min(end - ms, start + i * step)), ms), emph);
    });
  }
  done(c);
}
