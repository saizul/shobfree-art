import type { DesignDoc, Fill } from '@art/schema';
import { walk } from '@art/schema';
import { recentColors, remember } from './recents';

export interface RGBA { r: number; g: number; b: number; a: number }
export interface HSVA { h: number; s: number; v: number; a: number }

export function parseColor(s: string): RGBA | null {
  s = s.trim().toLowerCase();
  let m = /^#?([0-9a-f]{3,8})$/.exec(s);
  if (m) {
    let h = m[1]!;
    if (h.length === 3 || h.length === 4) h = [...h].map((c) => c + c).join('');
    if (h.length !== 6 && h.length !== 8) return null;
    const n = (i: number) => parseInt(h.slice(i, i + 2), 16);
    return { r: n(0), g: n(2), b: n(4), a: h.length === 8 ? n(6) / 255 : 1 };
  }
  m = /^rgba?\(([^)]+)\)$/.exec(s);
  if (m) {
    const p = m[1]!.split(/[\s,/]+/).filter(Boolean).map(Number);
    if (p.length < 3 || p.some((x) => Number.isNaN(x))) return null;
    return { r: p[0]!, g: p[1]!, b: p[2]!, a: p[3] ?? 1 };
  }
  if (s === 'transparent') return { r: 0, g: 0, b: 0, a: 0 };
  return null;
}

const hx = (n: number) => Math.round(Math.max(0, Math.min(255, n))).toString(16).padStart(2, '0');
export function toHex(c: RGBA): string {
  return '#' + hx(c.r) + hx(c.g) + hx(c.b) + (c.a < 1 ? hx(c.a * 255) : '');
}
export const normHex = (s: string) => { const c = parseColor(s); return c ? toHex(c) : null; };

export function rgbToHsv({ r, g, b, a }: RGBA): HSVA {
  r /= 255; g /= 255; b /= 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
  let h = 0;
  if (d) {
    if (mx === r) h = ((g - b) / d) % 6;
    else if (mx === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h *= 60;
    if (h < 0) h += 360;
  }
  return { h, s: mx ? d / mx : 0, v: mx, a };
}
export function hsvToRgb({ h, s, v, a }: HSVA): RGBA {
  const f = (n: number) => {
    const k = (n + h / 60) % 6;
    return (v - v * s * Math.max(0, Math.min(k, 4 - k, 1))) * 255;
  };
  return { r: f(5), g: f(3), b: f(1), a };
}

export function fillCss(f: Fill | undefined): string {
  if (!f) return 'transparent';
  switch (f.t) {
    case 'solid': return f.c;
    case 'linear': return `linear-gradient(${f.angle}deg, ${f.stops.map((s) => `${s.c} ${Math.round(s.o * 100)}%`).join(', ')})`;
    case 'radial': return `radial-gradient(circle at ${f.cx * 100}% ${f.cy * 100}%, ${f.stops.map((s) => `${s.c} ${Math.round(s.o * 100)}%`).join(', ')})`;
    case 'pattern': return f.c1 ?? '#e5e7eb';
    case 'image': return '#e5e7eb';
    case 'none': return 'transparent';
  }
}

/** Unique solid colours used in a doc (fills, strokes, text, backgrounds), most frequent first. */
export function docColors(d: DesignDoc | null, max = 14): string[] {
  if (!d) return [];
  const n = new Map<string, number>();
  const add = (c?: string) => { const h = c && normHex(c); if (h) n.set(h, (n.get(h) ?? 0) + 1); };
  const addFill = (f?: Fill) => {
    if (!f) return;
    if (f.t === 'solid') add(f.c);
    if (f.t === 'linear' || f.t === 'radial') f.stops.forEach((s) => add(s.c));
    if (f.t === 'pattern') { add(f.c1); add(f.c2); }
  };
  for (const p of d.pages) {
    addFill(p.bg);
    for (const o of walk(p.objects)) {
      if ('fill' in o) addFill(o.fill as Fill);
      if ('stroke' in o && o.stroke) add(o.stroke.c);
      if (o.type === 'qr') { add(o.fg); add(o.bg); }
      if (o.type === 'text') o.runs.forEach((r) => add(r.fill));
    }
  }
  return [...n.entries()].sort((a, b) => b[1] - a[1]).slice(0, max).map(([c]) => c);
}

export const DEFAULT_COLORS = [
  '#000000', '#545454', '#737373', '#a6a6a6', '#d9d9d9', '#ffffff',
  '#dc2626', '#f97316', '#f59e0b', '#facc15', '#84cc16', '#16a34a',
  '#0d9488', '#06b6d4', '#2563eb', '#4f46e5', '#7c3aed', '#db2777',
  '#7f1d1d', '#78350f', '#14532d', '#134e4a', '#1e3a8a', '#4c1d95',
];

export const GRADIENTS: Fill[] = [
  { t: 'linear', angle: 135, stops: [{ o: 0, c: '#4f46e5' }, { o: 1, c: '#ec4899' }] },
  { t: 'linear', angle: 135, stops: [{ o: 0, c: '#0ea5e9' }, { o: 1, c: '#22c55e' }] },
  { t: 'linear', angle: 180, stops: [{ o: 0, c: '#f97316' }, { o: 1, c: '#facc15' }] },
  { t: 'linear', angle: 160, stops: [{ o: 0, c: '#064e3b' }, { o: 1, c: '#0f766e' }] },
  { t: 'linear', angle: 90, stops: [{ o: 0, c: '#fdf2f8' }, { o: 1, c: '#e0e7ff' }] },
  { t: 'linear', angle: 135, stops: [{ o: 0, c: '#111827' }, { o: 1, c: '#4b5563' }] },
  { t: 'radial', cx: 0.5, cy: 0.5, r: 0.75, stops: [{ o: 0, c: '#fef3c7' }, { o: 1, c: '#f59e0b' }] },
  { t: 'radial', cx: 0.3, cy: 0.3, r: 0.9, stops: [{ o: 0, c: '#a5b4fc' }, { o: 1, c: '#312e81' }] },
  { t: 'linear', angle: 45, stops: [{ o: 0, c: '#dc2626' }, { o: 0.5, c: '#f59e0b' }, { o: 1, c: '#16a34a' }] },
];

/** Recent colours (IndexedDB via @art/storage; no cookies). */
export { recentColors };
export function pushRecent(c: string) {
  const h = normHex(c);
  if (h) remember('color', h);
}
