/** Text effect presets, colour palettes + "apply palette to design", and device mockups (WP14). Pure. */
import { uid, walk, type DesignDoc, type Fill, type ImageObj, type Obj, type Page, type ShapeObj, type TextObj } from '@art/schema';
import { parseColor, toHex } from './color';
import { coverCrop } from './frames';

/* ---------------- text effects ---------------- */
export type TextFx = 'none' | 'shadow' | 'lift' | 'hollow' | 'outline' | 'neon' | 'echo' | 'splice' | 'background' | 'glitch';
export const TEXT_FX: TextFx[] = ['none', 'shadow', 'lift', 'hollow', 'outline', 'neon', 'echo', 'splice', 'background', 'glitch'];

const solidOf = (f: Fill) => (f.t === 'solid' ? f.c : f.t === 'linear' || f.t === 'radial' ? f.stops[0]?.c ?? '#111827' : '#111827');
const rgba = (hex: string, a: number) => { const c = parseColor(hex); return c ? `rgba(${c.r},${c.g},${c.b},${a})` : `rgba(0,0,0,${a})`; };

/** Patch for a text effect preset (clears the other effect props). */
export function textFxPatch(o: TextObj, fx: TextFx): Partial<TextObj> {
  const s = o.size, c = solidOf(o.fill);
  const clear: Partial<TextObj> = { shadow: undefined, stroke: undefined, hollow: undefined, glow: undefined, bgBox: undefined };
  switch (fx) {
    case 'none': return clear;
    case 'shadow': return { ...clear, shadow: { c: 'rgba(0,0,0,0.4)', x: Math.round(s * 0.04), y: Math.round(s * 0.06), blur: Math.round(s * 0.1) } };
    case 'lift': return { ...clear, shadow: { c: 'rgba(15,20,36,0.28)', x: 0, y: Math.round(s * 0.08), blur: Math.round(s * 0.35) } };
    case 'hollow': return { ...clear, hollow: true, stroke: { c, w: Math.max(1, Math.round(s * 0.035)) } };
    case 'outline': return { ...clear, stroke: { c: luminance(c) > 0.5 ? '#111827' : '#ffffff', w: Math.max(1, Math.round(s * 0.05)) } };
    case 'neon': return { ...clear, fill: { t: 'solid', c: '#ffffff' }, glow: { c: c === '#ffffff' ? '#ff2bd6' : c, blur: Math.round(s * 0.45) } };
    case 'echo': return { ...clear, shadow: { c: rgba(c, 0.45), x: Math.round(s * 0.07), y: Math.round(s * 0.07), blur: 0 } };
    case 'splice': return { ...clear, hollow: true, stroke: { c, w: Math.max(1, Math.round(s * 0.03)) }, shadow: { c: rgba(c, 0.55), x: Math.round(s * 0.06), y: Math.round(s * 0.06), blur: 0 } };
    case 'background': return { ...clear, bgBox: { c: luminance(c) > 0.5 ? '#111827' : '#fde68a', pad: Math.round(s * 0.22), radius: Math.round(s * 0.18) } };
    case 'glitch': return { ...clear, shadow: { c: 'rgba(0,229,255,0.8)', x: -Math.round(s * 0.05), y: 0, blur: 0 }, glow: { c: 'rgba(255,0,153,0.55)', blur: Math.round(s * 0.08) } };
  }
}

export function luminance(hex: string): number {
  const c = parseColor(hex);
  if (!c) return 0;
  const f = (v: number) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
  return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b);
}

/* ---------------- palettes ---------------- */
export const PALETTES: { name: string; colors: string[] }[] = [
  { name: 'ShobFree', colors: ['#06185a', '#0738ca', '#0696ff', '#08cabf', '#a7da55'] },
  { name: 'Padma river', colors: ['#0b3954', '#087e8b', '#bfd7ea', '#ff5a5f', '#c81d25'] },
  { name: 'Boishakh', colors: ['#b91c1c', '#f97316', '#fde68a', '#fff7ed', '#1f2937'] },
  { name: 'Eid night', colors: ['#0f172a', '#134e4a', '#d4af37', '#fef3c7', '#ffffff'] },
  { name: 'Tea garden', colors: ['#14532d', '#16a34a', '#bbf7d0', '#f0fdf4', '#78350f'] },
  { name: 'Sunset', colors: ['#3b0764', '#9d174d', '#f43f5e', '#fb923c', '#fde047'] },
  { name: 'Calm', colors: ['#334155', '#64748b', '#cbd5e1', '#f1f5f9', '#0ea5e9'] },
  { name: 'Candy', colors: ['#831843', '#ec4899', '#f9a8d4', '#fdf2f8', '#7c3aed'] },
  { name: 'Earth', colors: ['#422006', '#a16207', '#d6d3d1', '#fafaf9', '#65a30d'] },
  { name: 'Ocean', colors: ['#082f49', '#0369a1', '#38bdf8', '#e0f2fe', '#f59e0b'] },
  { name: 'Mono', colors: ['#0a0a0a', '#404040', '#a3a3a3', '#e5e5e5', '#ffffff'] },
  { name: 'Retro', colors: ['#264653', '#2a9d8f', '#e9c46a', '#f4a261', '#e76f51'] },
];

/** Solid colours used on a page (fills, strokes, text, background), most used first. */
export function pageColors(p: Page): string[] {
  const n = new Map<string, number>();
  const add = (c?: string) => { if (!c) return; const h = parseColor(c); if (h) { const k = toHex({ ...h, a: 1 }).slice(0, 7).toLowerCase(); n.set(k, (n.get(k) ?? 0) + 1); } };
  if (p.bg.t === 'solid') add(p.bg.c);
  for (const o of walk(p.objects)) {
    const f = (o as { fill?: Fill }).fill;
    if (f?.t === 'solid') add(f.c);
    else if (f && (f.t === 'linear' || f.t === 'radial')) f.stops.forEach((s) => add(s.c));
    add((o as { stroke?: { c: string } }).stroke?.c);
    if (o.type === 'qr') add(o.fg);
  }
  return [...n.entries()].sort((a, b) => b[1] - a[1]).map(([c]) => c);
}

/** Colour map from the page's colours to a palette by lightness rank (dark stays dark, light stays light). */
export function paletteMap(colors: string[], palette: string[]): Map<string, string> {
  const pal = [...palette].sort((a, b) => luminance(a) - luminance(b));
  const cs = [...colors].sort((a, b) => luminance(a) - luminance(b));
  const m = new Map<string, string>();
  cs.forEach((c, i) => m.set(c, pal[Math.min(pal.length - 1, Math.round((i / Math.max(1, cs.length - 1)) * (pal.length - 1)))]!));
  return m;
}

function recolorFill(f: Fill, m: Map<string, string>): Fill {
  const r = (c: string) => { const h = parseColor(c); if (!h) return c; const k = toHex({ ...h, a: 1 }).slice(0, 7).toLowerCase(); return m.get(k) ?? c; };
  if (f.t === 'solid') return { ...f, c: r(f.c) };
  if (f.t === 'linear' || f.t === 'radial') return { ...f, stops: f.stops.map((s) => ({ ...s, c: r(s.c) })) };
  if (f.t === 'pattern') return { ...f, ...(f.c1 ? { c1: r(f.c1) } : {}), ...(f.c2 ? { c2: r(f.c2) } : {}) };
  return f;
}
/** Page with every colour mapped (objects keep ids; returns new objects). */
export function recolorPage(p: Page, m: Map<string, string>): Page {
  const map = (o: Obj): Obj => {
    const n: any = { ...o };
    if (n.fill) n.fill = recolorFill(n.fill, m);
    if (n.stroke) n.stroke = { ...n.stroke, c: (recolorFill({ t: 'solid', c: n.stroke.c }, m) as { c: string }).c };
    if (o.type === 'qr') n.fg = (recolorFill({ t: 'solid', c: o.fg }, m) as { c: string }).c;
    if (o.type === 'text') n.runs = o.runs.map((r) => (r.fill ? { ...r, fill: (recolorFill({ t: 'solid', c: r.fill }, m) as { c: string }).c } : r));
    if (o.type === 'group') n.children = o.children.map(map);
    return n;
  };
  return { ...p, bg: recolorFill(p.bg, m), objects: p.objects.map(map) };
}

/* ---------------- mockups ---------------- */
export type MockupId = 'phone' | 'laptop' | 'poster' | 'tablet';
export const MOCKUPS: MockupId[] = ['phone', 'laptop', 'poster', 'tablet'];

/** A new page showing the design (asset `a`, aspect aw:ah) on an original vector device/print mockup. */
export function mockupPage(id: MockupId, doc: DesignDoc, assetId: string, aw: number, ah: number): Page {
  const W = doc.size.w, H = doc.size.h, m = Math.min(W, H);
  const base = { rot: 0, opacity: 1 } as const;
  const objs: Obj[] = [];
  const rect = (x: number, y: number, w: number, h: number, c: string, o: Partial<ShapeObj> = {}): ShapeObj => ({ id: uid(), type: 'shape', shape: 'rect', x, y, w, h, ...base, fill: { t: 'solid', c }, ...o });
  const img = (x: number, y: number, w: number, h: number, radius = 0): ImageObj => ({ id: uid(), type: 'image', name: 'Design', asset: assetId, x, y, w, h, ...base, crop: coverCrop(aw, ah, w, h), ...(radius ? { radius } : {}) });
  const shadow = { c: 'rgba(15,20,36,0.28)', x: 0, y: Math.round(m * 0.025), blur: Math.round(m * 0.06) };
  let bg: Fill = { t: 'linear', angle: 160, stops: [{ o: 0, c: '#eef2ff' }, { o: 1, c: '#dbeafe' }] };
  if (id === 'phone' || id === 'tablet') {
    const ar = id === 'phone' ? 9 / 19.5 : 3 / 4;
    const dh = H * 0.84, dw = Math.min(W * 0.8, dh * ar);
    const x = (W - dw) / 2, y = (H - dh) / 2, bez = dw * (id === 'phone' ? 0.045 : 0.05);
    objs.push(rect(x, y, dw, dh, '#0f172a', { radius: dw * 0.12, shadow, name: 'Device' }));
    objs.push(img(x + bez, y + bez, dw - bez * 2, dh - bez * 2, dw * 0.09));
    if (id === 'phone') objs.push(rect(x + dw * 0.36, y + bez * 1.6, dw * 0.28, bez * 1.1, '#0f172a', { radius: bez, name: 'Camera' }));
  } else if (id === 'laptop') {
    const sw = W * 0.74, sh = Math.min(H * 0.6, sw * 0.62);
    const x = (W - sw) / 2, y = (H - sh) / 2 - H * 0.05, bez = sw * 0.03;
    objs.push(rect(x, y, sw, sh, '#1e293b', { radius: sw * 0.025, shadow, name: 'Screen' }));
    objs.push(img(x + bez, y + bez, sw - bez * 2, sh - bez * 2.4));
    const bw = sw * 1.18, bh = sh * 0.07, bx = (W - bw) / 2, by = y + sh;
    objs.push({ id: uid(), type: 'shape', shape: 'path', name: 'Base', x: bx, y: by, w: bw, h: bh, ...base, fill: { t: 'solid', c: '#cbd5e1' },
      d: `M${bw * 0.06} 0H${bw * 0.94}L${bw} ${bh * 0.7}Q${bw} ${bh} ${bw * 0.96} ${bh}H${bw * 0.04}Q0 ${bh} 0 ${bh * 0.7}Z` } as ShapeObj);
    objs.push(rect(W / 2 - bw * 0.08, by, bw * 0.16, bh * 0.35, '#94a3b8', { radius: bh * 0.2, name: 'Notch' }));
  } else {
    bg = { t: 'solid', c: '#e7e2d9' };
    const fh = H * 0.78, fw = Math.min(W * 0.78, fh * (aw / ah));
    const fx = (W - fw) / 2, fy = (H - fh) / 2, t = m * 0.03, mat = m * 0.04;
    objs.push(rect(0, H * 0.82, W, H * 0.18, '#d6cfc2', { name: 'Floor' }));
    objs.push(rect(fx, fy, fw, fh, '#3f2a1d', { shadow, name: 'Frame' }));
    objs.push(rect(fx + t, fy + t, fw - t * 2, fh - t * 2, '#fafaf9', { name: 'Mat' }));
    objs.push(img(fx + t + mat, fy + t + mat, fw - (t + mat) * 2, fh - (t + mat) * 2));
  }
  return { id: uid(), name: `Mockup: ${id}`, bg, objects: objs.map((o) => roundObj(o)) };
}

function roundObj(o: Obj): Obj {
  const r = (v: number) => Math.round(v * 100) / 100;
  return { ...o, x: r(o.x), y: r(o.y), w: r(o.w), h: r(o.h) };
}
