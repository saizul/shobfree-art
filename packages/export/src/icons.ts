/**
 * DOM-free parser for Iconify-style icon bodies (same element/attribute rules as the engine's
 * view/icon.ts parseIcon). Bodies using gradients/masks/clipPaths/<use> are "complex": SVG export
 * inlines them as-is, PDF rasterises them.
 */
import type { IconData } from '@art/schema';
import { I, mul, parsePath, rotate, scale, translate, transformSegs, type M, type Seg } from './geom';

export interface IconItem {
  segs: Seg[];
  /** null = no fill; 'current' = follows the object fill; else an explicit colour */
  fill: string | null;
  stroke: string | null;
  sw: number;
  cap: 'butt' | 'round' | 'square';
  join: 'miter' | 'round' | 'bevel';
  rule: 'nonzero' | 'evenodd';
  opacity: number;
}

export interface ParsedIcon {
  w: number;
  h: number;
  mode: 'fill' | 'stroke';
  items: IconItem[];
  complex: boolean;
}

const COMPLEX = /<(linearGradient|radialGradient|mask|clipPath|use|image|pattern|filter|text|style)\b|url\(#/i;

function parseTransform(s: string | undefined): M {
  let m: M = I;
  if (!s) return m;
  const re = /(matrix|translate|scale|rotate|skewX|skewY)\s*\(([^)]*)\)/g;
  let r: RegExpExecArray | null;
  while ((r = re.exec(s))) {
    const a = r[2]!.split(/[\s,]+/).filter(Boolean).map(Number);
    switch (r[1]) {
      case 'matrix':
        m = mul(m, [a[0]!, a[1]!, a[2]!, a[3]!, a[4]!, a[5]!]);
        break;
      case 'translate':
        m = mul(m, translate(a[0] ?? 0, a[1] ?? 0));
        break;
      case 'scale':
        m = mul(m, scale(a[0] ?? 1, a[1] ?? a[0] ?? 1));
        break;
      case 'rotate':
        if (a.length >= 3) m = mul(mul(mul(m, translate(a[1]!, a[2]!)), rotate(a[0]!)), translate(-a[1]!, -a[2]!));
        else m = mul(m, rotate(a[0] ?? 0));
        break;
      case 'skewX':
        m = mul(m, [1, 0, Math.tan(((a[0] ?? 0) * Math.PI) / 180), 1, 0, 0]);
        break;
      case 'skewY':
        m = mul(m, [1, Math.tan(((a[0] ?? 0) * Math.PI) / 180), 0, 1, 0, 0]);
        break;
    }
  }
  return m;
}

interface El {
  tag: string;
  attrs: Record<string, string>;
  children: El[];
}

/** Tiny XML element parser (enough for icon bodies). */
export function parseXml(src: string): El[] {
  const root: El = { tag: '#root', attrs: {}, children: [] };
  const stack: El[] = [root];
  const re = /<!--[\s\S]*?-->|<\/([\w:-]+)\s*>|<([\w:-]+)((?:\s+[\w:-]+\s*=\s*(?:"[^"]*"|'[^']*'))*)\s*(\/?)>|[^<]+/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(src))) {
    if (m[1]) {
      if (stack.length > 1) stack.pop();
    } else if (m[2]) {
      const attrs: Record<string, string> = {};
      const ar = /([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g;
      let a: RegExpExecArray | null;
      while ((a = ar.exec(m[3] ?? ''))) attrs[a[1]!] = (a[2] ?? a[3] ?? '').replace(/&quot;/g, '"').replace(/&amp;/g, '&');
      const el: El = { tag: m[2].toLowerCase(), attrs, children: [] };
      stack[stack.length - 1]!.children.push(el);
      if (!m[4]) stack.push(el);
    }
  }
  return root.children;
}

const n = (el: El, k: string, d = 0) => {
  const v = parseFloat(el.attrs[k] ?? '');
  return Number.isFinite(v) ? v : d;
};

function elementPath(el: El): string | null {
  switch (el.tag) {
    case 'path':
      return el.attrs.d ?? null;
    case 'circle': {
      const cx = n(el, 'cx'), cy = n(el, 'cy'), r = n(el, 'r');
      return r > 0 ? `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z` : null;
    }
    case 'ellipse': {
      const cx = n(el, 'cx'), cy = n(el, 'cy'), rx = n(el, 'rx'), ry = n(el, 'ry');
      return `M${cx - rx} ${cy}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0Z`;
    }
    case 'rect': {
      const x = n(el, 'x'), y = n(el, 'y'), w = n(el, 'width'), h = n(el, 'height');
      let rx = n(el, 'rx', NaN), ry = n(el, 'ry', NaN);
      if (Number.isNaN(rx)) rx = Number.isNaN(ry) ? 0 : ry;
      if (Number.isNaN(ry)) ry = rx;
      rx = Math.min(rx, w / 2);
      ry = Math.min(ry, h / 2);
      if (!rx && !ry) return `M${x} ${y}h${w}v${h}h${-w}Z`;
      return `M${x + rx} ${y}h${w - 2 * rx}a${rx} ${ry} 0 0 1 ${rx} ${ry}v${h - 2 * ry}a${rx} ${ry} 0 0 1 ${-rx} ${ry}h${-(w - 2 * rx)}a${rx} ${ry} 0 0 1 ${-rx} ${-ry}v${-(h - 2 * ry)}a${rx} ${ry} 0 0 1 ${rx} ${-ry}Z`;
    }
    case 'line':
      return `M${n(el, 'x1')} ${n(el, 'y1')}L${n(el, 'x2')} ${n(el, 'y2')}`;
    case 'polyline':
    case 'polygon': {
      const p = (el.attrs.points ?? '').trim().split(/[\s,]+/).map(Number);
      if (p.length < 4) return null;
      let d = `M${p[0]} ${p[1]}`;
      for (let i = 2; i + 1 < p.length; i += 2) d += `L${p[i]} ${p[i + 1]}`;
      return el.tag === 'polygon' ? d + 'Z' : d;
    }
    default:
      return null;
  }
}

interface Inh {
  fill: string;
  stroke: string;
  sw: number;
  cap: IconItem['cap'];
  join: IconItem['join'];
  rule: IconItem['rule'];
  opacity: number;
  m: M;
}

const paintOf = (v: string): string | null => (v === 'none' || v === 'transparent' || v === '' ? null : v.toLowerCase() === 'currentcolor' ? 'current' : v);

export function parseIconData(data: IconData): ParsedIcon {
  const complex = COMPLEX.test(data.body);
  const items: IconItem[] = [];
  const style = (el: El, k: string) => {
    const a = el.attrs[k];
    if (a !== undefined) return a;
    const st = el.attrs.style;
    if (st) {
      const m = new RegExp(`(?:^|;)\\s*${k}\\s*:\\s*([^;]+)`).exec(st);
      if (m) return m[1]!.trim();
    }
    return undefined;
  };
  const walk = (el: El, inh: Inh) => {
    if (['defs', 'mask', 'clippath', 'title', 'desc', 'lineargradient', 'radialgradient', 'symbol', 'style'].includes(el.tag)) return;
    const op = parseFloat(style(el, 'opacity') ?? '1');
    const cur: Inh = {
      fill: style(el, 'fill') ?? inh.fill,
      stroke: style(el, 'stroke') ?? inh.stroke,
      sw: parseFloat(style(el, 'stroke-width') ?? '') || inh.sw,
      cap: (style(el, 'stroke-linecap') as IconItem['cap']) ?? inh.cap,
      join: (style(el, 'stroke-linejoin') as IconItem['join']) ?? inh.join,
      rule: style(el, 'fill-rule') === 'evenodd' || style(el, 'clip-rule') === 'evenodd' ? 'evenodd' : inh.rule,
      opacity: inh.opacity * (Number.isFinite(op) ? op : 1),
      m: el.attrs.transform ? mul(inh.m, parseTransform(el.attrs.transform)) : inh.m,
    };
    const d = elementPath(el);
    if (d) {
      const fo = parseFloat(style(el, 'fill-opacity') ?? '1');
      items.push({
        segs: transformSegs(parsePath(d), cur.m),
        fill: el.tag === 'line' ? null : paintOf(cur.fill),
        stroke: paintOf(cur.stroke),
        sw: cur.sw,
        cap: cur.cap,
        join: cur.join,
        rule: cur.rule,
        opacity: cur.opacity * (Number.isFinite(fo) ? fo : 1),
      });
    }
    for (const ch of el.children) walk(ch, cur);
  };
  const base: Inh = {
    fill: data.mode === 'stroke' ? 'none' : 'currentColor',
    stroke: data.mode === 'stroke' ? 'currentColor' : 'none',
    sw: data.mode === 'stroke' ? 2 : 1,
    cap: 'butt',
    join: 'miter',
    rule: 'nonzero',
    opacity: 1,
    m: I,
  };
  for (const el of parseXml(data.body)) walk(el, base);
  return { w: data.w, h: data.h, mode: data.mode, items, complex };
}
