/**
 * W5-J helpers (NOT a layout module, never spread into LAYOUTS): small-print cards (thank-you, save the date, door
 * hangers, table/place cards, name tags, loyalty cards, recipe cards, storyboards). Re-uses W5-H / W4-D / W4-M / W4-K
 * helpers read-only and adds original art: botanical sprays, die-cut guides, perforated stamps, gingham, parcels,
 * gift bows, sun rays, calendar pages, cups, chef hats. All geometry is original.
 */
import type { Obj, ShapeObj, TextObj } from '@art/schema';
import type { Ctx } from '../kit.ts';
import type { Copy } from '../copy.ts';
import type { Face } from '../fonts.ts';
import {
  th, T, vs, box, outline, hr, vr, dot, sp, lab, on, mix, frame, vmid, bot, r2, faceOf, contrast, read, onColor, withAlpha,
  pp, rrect, hole, ellPts, pick, contacts, mark, brandLockup, type Th, type SI, type SL, type Pt, type TO,
} from './w5h-kit.ts';
import { branch, bloom, wreathRing, leafPts, starPts, confettiD, heartPts, scriptFace, headFace, rosetteSeal, scallopDisc, disc, thick, qpts } from './w4d-kit.ts';
import { qr, cupD, steamD } from './w4k-kit.ts';
import { tape, sparkleD, blobD } from './w4m-kit.ts';

export {
  th, T, vs, box, outline, hr, vr, dot, sp, lab, on, mix, frame, vmid, bot, r2, faceOf, contrast, read, onColor, withAlpha,
  pp, rrect, hole, ellPts, pick, contacts, mark, brandLockup, branch, bloom, wreathRing, leafPts, starPts, confettiD, heartPts,
  scriptFace, headFace, rosetteSeal, scallopDisc, disc, thick, qpts, qr, cupD, steamD, tape, sparkleD, blobD,
};
export type { Th, SI, SL, Pt, TO };

const f = (v: number) => (Math.round(v * 10) / 10).toString();

/* ---------------- faces / theme ---------------- */
/** Script face: labels.sf, else the pair's script, else Great Vibes. */
export const sfc = (c: Ctx, k: Copy): Face => scriptFace(c, k);
/** Display face for big words: labels.df (falls back to the theme head face). */
export const dfc = (k: Copy, t: Th): Face => (k.labels?.df ? faceOf(k.labels.df, Number(k.labels.dw ?? 700)) : t.hf);
/** Handwriting face for notes and names (labels.nf, default Caveat). */
export const hwf = (k: Copy): Face => faceOf(k.labels?.nf ?? 'caveat', Number(k.labels?.nw ?? 700));
/** Text colour that reads on `bg`, preferring `want`. */
export const ok = (want: string, bg: string | string[], need = 4.6) => read(want, bg, need);
/** Font size never below the preset minimum (with a hair of headroom so fitStack can still shrink others). */
export const fz = (c: Ctx, px: number) => Math.max(px, c.minFont * 1.04);
export const isWide = (c: Ctx) => c.W > c.H * 1.1;
export const isTall = (c: Ctx) => c.H > c.W * 1.1;
/** Split "a|b|c" lists. */
export const L = (s?: string, sep = '|') => sp(s, sep).filter(Boolean);
/** Theme photo hint for slot i from labels.photo ("food,bakery" or 'none'). */
export const hintAt = (k: Copy, i = 0) => { const l = L(lab(k, 'photo'), ','); return l.length ? l[i % l.length] : undefined; };

/* ---------------- botanical sprays ---------------- */
/**
 * Corner spray: two or three leafy branches growing from (x, y) toward angle `a` (radians), with small blooms.
 * Returns the created objects (stems, leaves, blooms).
 */
export function spray(c: Ctx, x: number, y: number, len: number, a: number, cols: { leaf: string; leaf2: string; bloom?: string; centre?: string }, o: { blooms?: number; n?: number; name?: string } = {}) {
  const out: Obj[] = [];
  const nm = o.name ?? 'Botanical spray';
  let stems = '', l1 = '', l2 = '', pet = '', cen = '';
  const arms = [[a, 1, 0.42], [a - 0.5, 0.72, 0.3], [a + 0.48, 0.66, -0.3]] as const;
  arms.forEach(([ang, k, bend], i) => {
    const L0 = len * k;
    const b: Pt = [x + Math.cos(ang) * L0, y + Math.sin(ang) * L0];
    const br = branch([x, y], b, L0 * bend, o.n ?? 7, L0 * 0.2, L0 * 0.085, Math.max(2, L0 * 0.012));
    stems += br.stem;
    if (i % 2) l2 += br.leaves; else l1 += br.leaves;
  });
  const nb = o.blooms ?? 2;
  for (let i = 0; i < nb; i++) {
    const ang = a + (i % 2 ? -0.18 : 0.22) - 0.1 * i, rr = len * (0.5 + 0.18 * i);
    const [p, ce] = bloom(x + Math.cos(ang) * rr, y + Math.sin(ang) * rr, len * (0.095 - 0.012 * i), 5 + (i % 2), i * 0.5);
    pet += p; cen += ce;
  }
  const bx = (d: string, fill: string, name: string) => out.push(c.path(0, 0, c.W, c.H, d, fill, name));
  bx(stems, cols.leaf2, `${nm} stems`);
  bx(l1, cols.leaf, `${nm} leaves`);
  if (l2) bx(l2, cols.leaf2, `${nm} leaves 2`);
  if (pet && cols.bloom) { bx(pet, cols.bloom, `${nm} blooms`); bx(cen, cols.centre ?? cols.leaf2, `${nm} bloom centres`); }
  return out;
}
/** Foliage colours that sit on bg (soft greens tuned to light/dark backgrounds). */
export function leafCols(c: Ctx, bg = c.pal.bg) {
  const dark = contrast('#ffffff', bg) > contrast('#111111', bg);
  return dark
    ? { leaf: mix('#9fc09a', bg, 0.1), leaf2: mix('#7ea57b', bg, 0.15), bloom: mix(c.pal.accent2, '#ffffff', 0.2), centre: c.pal.accent }
    : { leaf: mix('#7f9f78', bg, 0.08), leaf2: mix('#56785a', bg, 0.05), bloom: mix(c.pal.accent2, bg, 0.1), centre: c.pal.accent };
}

/* ---------------- shapes ---------------- */
/** Thin double border inset by `m` (outer line + inner line). */
export function doubleRule(c: Ctx, m: number, gap: number, col: string, t = Math.max(2, 0.18 * c.u), r = 0) {
  return [
    outline(c, m, m, c.W - 2 * m, c.H - 2 * m, col, t, 'Border', r),
    outline(c, m + gap, m + gap, c.W - 2 * (m + gap), c.H - 2 * (m + gap), col, t * 0.6, 'Border inner', Math.max(0, r - gap)),
  ];
}
/** Postage-stamp outline (scalloped perforation) in a w × h box; hole radius r. */
export function stampD(w: number, h: number, r: number): string {
  const nx = Math.max(4, Math.round(w / (r * 3.2))), ny = Math.max(4, Math.round(h / (r * 3.2)));
  const sx = w / nx, sy = h / ny;
  let d = `M0 0`;
  for (let i = 0; i < nx; i++) d += `L${f(i * sx + sx / 2 - r)} 0A${f(r)} ${f(r)} 0 0 0 ${f(i * sx + sx / 2 + r)} 0`;
  d += `L${f(w)} 0`;
  for (let i = 0; i < ny; i++) d += `L${f(w)} ${f(i * sy + sy / 2 - r)}A${f(r)} ${f(r)} 0 0 0 ${f(w)} ${f(i * sy + sy / 2 + r)}`;
  d += `L${f(w)} ${f(h)}`;
  for (let i = nx - 1; i >= 0; i--) d += `L${f(i * sx + sx / 2 + r)} ${f(h)}A${f(r)} ${f(r)} 0 0 0 ${f(i * sx + sx / 2 - r)} ${f(h)}`;
  d += `L0 ${f(h)}`;
  for (let i = ny - 1; i >= 0; i--) d += `L0 ${f(i * sy + sy / 2 + r)}A${f(r)} ${f(r)} 0 0 0 0 ${f(i * sy + sy / 2 - r)}`;
  return d + 'Z';
}
/** Wavy postmark: circle ring + n wave lines to the right (w × h box, ring at left). */
export function postmarkD(w: number, h: number, t: number, n = 5): string {
  const R = h / 2;
  let d = pp(ellPts(R, R, R, R, 0, 48)) + hole(ellPts(R, R, R - t, R - t, 0, 48));
  for (let i = 0; i < n; i++) {
    const y = h * (0.18 + (0.64 * i) / (n - 1));
    const pts: Pt[] = [];
    for (let j = 0; j <= 24; j++) { const x = R * 1.7 + (j / 24) * (w - R * 1.7); pts.push([x, y + Math.sin((j / 24) * Math.PI * 4) * h * 0.035]); }
    d += thick(pts, t * 0.8, false);
  }
  return d;
}
/** Sun rays: alternating wedges around (cx, cy) out to radius R (one path, every other wedge). */
export function raysD(cx: number, cy: number, R: number, n = 24, a0 = 0): string {
  let d = '';
  for (let i = 0; i < n; i += 2) {
    const a = a0 + (i / n) * Math.PI * 2, b = a0 + ((i + 1) / n) * Math.PI * 2;
    d += pp([[cx, cy], [cx + Math.cos(a) * R, cy + Math.sin(a) * R], [cx + Math.cos(b) * R, cy + Math.sin(b) * R]]);
  }
  return d;
}
/** Ribbon banner with swallow-tail ends (w × h box). */
export function bannerD(w: number, h: number, tail = h * 0.55): string {
  return pp([[0, 0], [w, 0], [w - tail * 0.6, h / 2], [w, h], [0, h], [tail * 0.6, h / 2]]);
}
/** Bow (two loops + two tails + knot) centred in a s × s box: [loops, tails, knot]. */
export function bowD(s: number): [string, string, string] {
  const cx = s / 2, cy = s * 0.42;
  const loop = (dir: number) => {
    const pts: Pt[] = [];
    for (let i = 0; i <= 30; i++) { const t = (i / 30) * Math.PI * 2; pts.push([cx + dir * (s * 0.24 + Math.cos(t) * s * 0.22), cy - Math.sin(t) * s * 0.16 - Math.cos(t) * dir * 0]); }
    return pp(pts) + hole(ellPts(cx + dir * s * 0.24, cy, s * 0.1, s * 0.06, 0, 24));
  };
  const tails = pp([[cx - s * 0.05, cy], [cx - s * 0.3, s * 0.95], [cx - s * 0.2, s * 0.88], [cx - s * 0.12, s * 0.98], [cx + s * 0.02, cy]]) +
    pp([[cx + s * 0.05, cy], [cx + s * 0.3, s * 0.95], [cx + s * 0.2, s * 0.88], [cx + s * 0.12, s * 0.98], [cx - s * 0.02, cy]]);
  return [loop(-1) + loop(1), tails, pp(rrect(cx - s * 0.08, cy - s * 0.09, s * 0.16, s * 0.18, s * 0.05))];
}
/** Parcel box with tape stripe and a small heart sticker: [box, side, tape, heart] in w × h. */
export function parcelD(w: number, h: number): [string, string, string, string] {
  const top = h * 0.22, mid = w * 0.56;
  const front = pp([[0, top], [mid, top + h * 0.12], [mid, h], [0, h - h * 0.12]]);
  const side = pp([[mid, top + h * 0.12], [w, top], [w, h - h * 0.12], [mid, h]]);
  const lid = pp([[0, top], [w * 0.44, top - h * 0.12], [w, top], [mid, top + h * 0.12]]);
  const tape = pp([[w * 0.18, top - h * 0.04], [w * 0.3, top - h * 0.08], [w * 0.84, top + h * 0.02], [w * 0.72, top + h * 0.06]]) +
    pp([[w * 0.72, top + h * 0.06], [w * 0.84, top + h * 0.02], [w * 0.84, top + h * 0.24], [w * 0.72, top + h * 0.28]]);
  const hp = heartPts(mid * 0.5, top + h * 0.42, w * 0.2, h * 0.2);
  return [front, side + lid, tape, pp(hp)];
}
/** Desk-calendar page with two binder rings: [page, header band, rings]. */
export function calPage(w: number, h: number, band: number): [string, string, string] {
  const r = w * 0.05;
  const page = pp(rrect(0, h * 0.05, w, h * 0.95, r));
  const head = `M0 ${f(h * 0.05 + r)}Q0 ${f(h * 0.05)} ${f(r)} ${f(h * 0.05)}H${f(w - r)}Q${f(w)} ${f(h * 0.05)} ${f(w)} ${f(h * 0.05 + r)}V${f(h * 0.05 + band)}H0Z`;
  let rings = '';
  for (const x of [w * 0.28, w * 0.72]) rings += pp(rrect(x - w * 0.025, 0, w * 0.05, h * 0.1, w * 0.025));
  return [page, head, rings];
}
/** Door-hanger die-cut guide: hole circle + slit to the left edge (dashed cut line drawn as small dashes). */
export function hangerCut(c: Ctx, cx: number, cy: number, R: number, col: string, fillCol: string) {
  const u = c.u, out: Obj[] = [];
  out.push(c.circle(cx, cy, R, fillCol, 'Hanger hole', { stroke: { c: col, w: Math.max(2, 0.25 * u), dash: [1.4 * u, 1 * u] } }));
  // slit from hole to the edge at ~ -30 degrees (classic door-hanger slot)
  const a = Math.PI * 1.12, x1 = cx + Math.cos(a) * R, y1 = cy + Math.sin(a) * R;
  const x2 = 0, y2 = y1 - (x1 - x2) * Math.tan(0.5);
  out.push(c.path(Math.min(x1, x2), Math.min(y1, y2), Math.abs(x1 - x2), Math.max(2, Math.abs(y1 - y2)), `M${f(Math.abs(x1 - x2))} ${f(Math.abs(y1 - y2))}L0 0`, { t: 'none' }, 'Cut line', { stroke: { c: col, w: Math.max(2, 0.25 * u), dash: [1.4 * u, 1 * u], cap: 'round' } }));
  return out;
}
/** Gingham overlay: two semi-transparent stripe layers in col over a w × h box. */
export function gingham(c: Ctx, x: number, y: number, w: number, h: number, col: string, scale = 3, name = 'Gingham') {
  return [
    c.rect(x, y, w, h, { t: 'pattern', c2: '#00000000', id: 'stripes', c1: withAlpha(col, 0.42), scale }, name),
    c.rect(x, y, w, h, { t: 'pattern', c2: '#00000000', id: 'vstripes', c1: withAlpha(col, 0.42), scale }, `${name} cross`),
  ];
}
/** Ruled writing lines from y, n lines `gap` apart. */
export function rules(c: Ctx, x: number, y: number, w: number, n: number, gap: number, col: string, name = 'Writing line') {
  const t = Math.max(2, 0.12 * c.u), out: Obj[] = [];
  for (let i = 0; i < n; i++) out.push(hr(c, x, y + i * gap, w, col, t, `${name} ${i + 1}`));
  return out;
}
/** Dashed horizontal cut line with a small scissors icon. */
export function cutLine(c: Ctx, x: number, y: number, w: number, col: string) {
  const u = c.u;
  const s = 3.2 * u;
  return [
    c.shape('line', x + s * 1.3, y - u, w - s * 1.3, 2 * u, col, 'Cut line', { stroke: { c: col, w: Math.max(2, 0.22 * u), dash: [1.2 * u, 0.9 * u] } }),
    c.icon('lucide:scissors', x, y - s / 2, s, col, 'Scissors'),
  ];
}
/** Chef hat (toque) in w × h: one path. */
export function hatD(w: number, h: number): string {
  const band = pp(rrect(w * 0.2, h * 0.68, w * 0.6, h * 0.3, w * 0.04));
  const puffs = [[0.3, 0.42, 0.22], [0.5, 0.3, 0.27], [0.7, 0.42, 0.22]].map(([x, y, r]) => pp(ellPts(w * x!, h * y!, w * r!, w * r! * 0.95, 0, 32))).join('');
  const body = pp([[w * 0.2, h * 0.45], [w * 0.8, h * 0.45], [w * 0.8, h * 0.72], [w * 0.2, h * 0.72]]);
  return puffs + body + band;
}
/** Moon crescent in an s box. */
export function crescentD(s: number): string {
  const o = ellPts(s / 2, s / 2, s / 2, s / 2, 0, 48), i = ellPts(s * 0.68, s * 0.4, s * 0.42, s * 0.42, 0, 48);
  // crescent as outer minus offset disc: approximate with polygon clipping by sampling
  const pts: Pt[] = [];
  for (const p of o) { const dx = p[0] - s * 0.68, dy = p[1] - s * 0.4; if (dx * dx + dy * dy > (s * 0.42) ** 2) pts.push(p); }
  const inner = i.filter((p) => { const dx = p[0] - s / 2, dy = p[1] - s / 2; return dx * dx + dy * dy < (s / 2) ** 2; }).reverse();
  return pp([...pts, ...inner]);
}
/** Five-point star path in an s box. */
export const star = (s: number, inner = 0.45) => pp(starPts(s / 2, s / 2, s / 2, 5, inner));
/** Cloud (puffy) in w × h. */
export function cloudPuff(w: number, h: number): string {
  return [[0.25, 0.62, 0.25], [0.45, 0.42, 0.3], [0.68, 0.5, 0.26], [0.82, 0.68, 0.18]].map(([x, y, r]) => pp(ellPts(w * x!, h * y!, w * r!, w * r! * (h / w) * 1.6, 0, 32))).join('') + pp(rrect(w * 0.1, h * 0.6, w * 0.82, h * 0.4, h * 0.2));
}
/** Barcode-like stripes (decorative, not a real code) in w × h. */
export function barsD(w: number, h: number, r: () => number): string {
  let d = '', x = 0;
  while (x < w) { const bw = (1 + Math.floor(r() * 3)) * w * 0.008; if (x + bw > w) break; if (r() > 0.35) d += pp([[x, 0], [x + bw, 0], [x + bw, h], [x, h]]); x += bw + w * 0.008; }
  return d;
}

/* ---------------- text helpers ---------------- */
/** Text that hugs its width, centred at cx (single line). */
export function chip(c: Ctx, s: string, cx: number, y: number, size: number, bg: string, fg: string, o: { face?: Face; name?: string; pad?: number; outline?: boolean; anchor?: 'left' | 'center' | 'right' } = {}) {
  const t = T(c, s, 0, y, c.W * 0.9, size, fg, { name: o.name ?? 'Label', lines: 1, ...(o.face ? { face: o.face } : { role: 'label' }) });
  c.hug(t, 1);
  const px = o.pad ?? size * 0.8, py = size * 0.45;
  const w = t.w + 2 * px, h = t.h + 2 * py;
  const x = o.anchor === 'left' ? cx : o.anchor === 'right' ? cx - w : cx - w / 2;
  c.drop(t);
  const b = box(c, x, y, w, h, o.outline ? ({ t: 'none' } as never) : bg, `${o.name ?? 'Label'} pill`, h / 2, o.outline ? { stroke: { c: bg, w: Math.max(2, size * 0.08) } } : {});
  c.front(t);
  t.x = r2(x + px); t.y = r2(y + py);
  return { b, t, w, h };
}
/** Icon + label meta row (e.g. Serves 4 · 20 min); returns bottom y. Each item "icon|label". */
export function metaRow(c: Ctx, items: string[], x: number, y: number, w: number, size: number, col: string, icol: string, face?: Face) {
  const n = items.length, cw = w / Math.max(1, n), s = size * 1.25;
  let b = y;
  items.forEach((it, i) => {
    const [ic, txt] = sp(it);
    const xx = x + i * cw;
    c.icon(ic!.includes(':') ? ic! : `lucide:${ic}`, xx, y, s, icol, `Meta icon ${i + 1}`);
    const t = T(c, txt, xx + s * 1.25, y, cw - s * 1.4, size, col, { name: `Meta ${i + 1}`, lines: 2, ...(face ? { face } : {}) });
    vmid(t, y + s / 2);
    if (t.y < y) t.y = r2(y);
    b = Math.max(b, y + s, t.y + t.h);
  });
  return b;
}
/** Bulleted list (dot + text) in a column; returns bottom. */
export function bullets(c: Ctx, items: string[], x: number, y: number, w: number, size: number, col: string, dotCol: string, o: { gap?: number; face?: Face; num?: boolean; numFace?: Face; numBg?: string; numFg?: string; name?: string; lines?: number } = {}) {
  const u = c.u, g = o.gap ?? size * 0.5;
  let yy = y;
  items.forEach((s, i) => {
    const nm = `${o.name ?? 'Item'} ${i + 1}`;
    if (o.num) {
      const d = size * 1.5;
      c.circle(x + d / 2, yy + d / 2, d / 2, o.numBg ?? dotCol, `${nm} badge`);
      const n = T(c, String(i + 1), x, 0, d, size * 0.8, o.numFg ?? on(c, o.numBg ?? dotCol), { name: `${nm} number`, align: 'center', lines: 1, ...(o.numFace ? { face: o.numFace } : { role: 'head' }) });
      vmid(n, yy + d / 2);
      const t = T(c, s, x + d + size * 0.6, yy, w - d - size * 0.6, size, col, { name: nm, lines: o.lines ?? 4, ...(o.face ? { face: o.face } : {}) });
      if (t.h < d) vmid(t, yy + d / 2);
      yy = Math.max(yy + d, t.y + t.h) + g;
    } else {
      const r = Math.max(size * 0.17, 0.5 * u);
      const t = T(c, s, x + size * 0.9, yy, w - size * 0.9, size, col, { name: nm, lines: o.lines ?? 3, ...(o.face ? { face: o.face } : {}) });
      c.circle(x + r, yy + size * 0.68, r, dotCol, `${nm} bullet`);
      yy = t.y + t.h + g;
    }
  });
  return yy - g;
}
/** Shrink-to-fit block of bullets: builds at scale k until it fits [y0, y1]. Returns bottom. */
export function fitList(c: Ctx, items: string[], x: number, w: number, y0: number, y1: number, size: number, col: string, dotCol: string, o: Parameters<typeof bullets>[8] = {}) {
  let k = 1;
  for (let i = 0; i < 14; i++) {
    const before = new Set(c.page.objects), np = c.problems.length;
    const b = bullets(c, items, x, y0, w, Math.max(size * k, c.minFont), col, dotCol, { ...o, ...(o.gap !== undefined ? { gap: o.gap * k } : {}) });
    if (b <= y1 + 0.5 || size * k <= c.minFont) return b;
    c.page.objects = c.page.objects.filter((x2) => before.has(x2));
    c.problems.length = np;
    k *= 0.93;
  }
  return y1;
}
/** Big number / word sized to fit width w (single line) and height h. */
export function bigWord(c: Ctx, s: string, x: number, y: number, w: number, h: number, col: string, face: Face, o: { align?: 'left' | 'center' | 'right'; name?: string; extra?: Partial<TextObj>; lineH?: number } = {}): TextObj {
  const t = c.text(s, { x, y, w, size: h * 1.2, face, color: col, name: o.name ?? 'Big word', align: o.align ?? 'center', maxLines: 1, maxH: h, lineH: o.lineH ?? 1.0, ...(o.extra ? { extra: o.extra } : {}) });
  return t;
}
export type { Obj, ShapeObj, TextObj };
