import type { IconData } from '@art/schema';

/** One drawable element of an icon (vector, drawn with Path2D so it stays crisp at any zoom). */
export interface IconItem {
  path: Path2D;
  /** null = no fill; 'current' = follows the object paint; else an explicit colour (kept as-is). */
  fill: string | null;
  stroke: string | null;
  sw: number;
  cap: CanvasLineCap;
  join: CanvasLineJoin;
  rule: CanvasFillRule;
  opacity: number;
}

export interface ParsedIcon {
  w: number;
  h: number;
  mode: 'fill' | 'stroke';
  items: IconItem[];
  /** Uses gradients/masks/clipPaths/<use>/…: drawn as an SVG image (same rule as @art/export). */
  complex: boolean;
  /** Original body (complex icons are rendered from it). */
  body: string;
}

/** Same test as @art/export icons.ts COMPLEX. */
export const COMPLEX_ICON = /<(linearGradient|radialGradient|mask|clipPath|use|image|pattern|filter|text|style)\b|url\(#/i;

const paintOf = (v: string): string | null =>
  v === 'none' || v === 'transparent' || v === '' ? null : v.toLowerCase() === 'currentcolor' ? 'current' : v;

/** Standalone SVG markup of an icon with currentColor replaced (complex icons). */
export function iconSvgMarkup(ic: { w: number; h: number; body: string }, color: string): string {
  const body = ic.body.replace(/currentColor/g, color);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${ic.w} ${ic.h}" width="${ic.w}" height="${ic.h}">${body}</svg>`;
}

interface Inherited {
  fill: string;
  stroke: string;
  sw: number;
  cap: CanvasLineCap;
  join: CanvasLineJoin;
  rule: CanvasFillRule;
  opacity: number;
  m: DOMMatrix;
}

function parseTransform(s: string | null): DOMMatrix {
  const m = new DOMMatrix();
  if (!s) return m;
  const re = /(matrix|translate|scale|rotate|skewX|skewY)\s*\(([^)]*)\)/g;
  let r: RegExpExecArray | null;
  while ((r = re.exec(s))) {
    const a = r[2]!.split(/[\s,]+/).filter(Boolean).map(Number);
    switch (r[1]) {
      case 'matrix':
        m.multiplySelf(new DOMMatrix([a[0]!, a[1]!, a[2]!, a[3]!, a[4]!, a[5]!]));
        break;
      case 'translate':
        m.translateSelf(a[0] ?? 0, a[1] ?? 0);
        break;
      case 'scale':
        m.scaleSelf(a[0] ?? 1, a[1] ?? a[0] ?? 1);
        break;
      case 'rotate':
        if (a.length >= 3) m.translateSelf(a[1]!, a[2]!).rotateSelf(a[0]!).translateSelf(-a[1]!, -a[2]!);
        else m.rotateSelf(a[0] ?? 0);
        break;
      case 'skewX':
        m.skewXSelf(a[0] ?? 0);
        break;
      case 'skewY':
        m.skewYSelf(a[0] ?? 0);
        break;
    }
  }
  return m;
}

const num = (el: Element, k: string, d = 0) => {
  const v = parseFloat(el.getAttribute(k) ?? '');
  return Number.isFinite(v) ? v : d;
};

function elementPath(el: Element): string | null {
  switch (el.tagName.toLowerCase()) {
    case 'path':
      return el.getAttribute('d');
    case 'circle': {
      const cx = num(el, 'cx'), cy = num(el, 'cy'), r = num(el, 'r');
      return `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
    }
    case 'ellipse': {
      const cx = num(el, 'cx'), cy = num(el, 'cy'), rx = num(el, 'rx'), ry = num(el, 'ry');
      return `M${cx - rx} ${cy}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0Z`;
    }
    case 'rect': {
      const x = num(el, 'x'), y = num(el, 'y'), w = num(el, 'width'), h = num(el, 'height');
      let rx = num(el, 'rx', NaN), ry = num(el, 'ry', NaN);
      if (Number.isNaN(rx)) rx = Number.isNaN(ry) ? 0 : ry;
      if (Number.isNaN(ry)) ry = rx;
      rx = Math.min(rx, w / 2);
      ry = Math.min(ry, h / 2);
      if (!rx && !ry) return `M${x} ${y}h${w}v${h}h${-w}Z`;
      return `M${x + rx} ${y}h${w - 2 * rx}a${rx} ${ry} 0 0 1 ${rx} ${ry}v${h - 2 * ry}a${rx} ${ry} 0 0 1 ${-rx} ${ry}h${-(w - 2 * rx)}a${rx} ${ry} 0 0 1 ${-rx} ${-ry}v${-(h - 2 * ry)}a${rx} ${ry} 0 0 1 ${rx} ${-ry}Z`;
    }
    case 'line':
      return `M${num(el, 'x1')} ${num(el, 'y1')}L${num(el, 'x2')} ${num(el, 'y2')}`;
    case 'polyline':
    case 'polygon': {
      const p = (el.getAttribute('points') ?? '').trim().split(/[\s,]+/).map(Number);
      if (p.length < 4) return null;
      let d = `M${p[0]} ${p[1]}`;
      for (let i = 2; i + 1 < p.length; i += 2) d += `L${p[i]} ${p[i + 1]}`;
      return el.tagName.toLowerCase() === 'polygon' ? d + 'Z' : d;
    }
    default:
      return null;
  }
}

/** Parse Iconify-style inner SVG markup into Path2D items. Browser only (DOMParser). */
export function parseIcon(data: IconData): ParsedIcon {
  const doc = new DOMParser().parseFromString(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${data.w} ${data.h}">${data.body}</svg>`,
    'image/svg+xml',
  );
  const items: IconItem[] = [];
  const style = (el: Element, k: string) => {
    const a = el.getAttribute(k);
    if (a !== null) return a;
    const st = el.getAttribute('style');
    if (st) {
      const m = new RegExp(`(?:^|;)\\s*${k}\\s*:\\s*([^;]+)`).exec(st);
      if (m) return m[1]!.trim();
    }
    return null;
  };
  const walk = (el: Element, inh: Inherited) => {
    const tag = el.tagName.toLowerCase();
    if (['defs', 'mask', 'clippath', 'title', 'desc', 'lineargradient', 'radialgradient', 'symbol', 'style'].includes(tag)) return;
    const op = parseFloat(style(el, 'opacity') ?? '1');
    const cur: Inherited = {
      fill: style(el, 'fill') ?? inh.fill,
      stroke: style(el, 'stroke') ?? inh.stroke,
      sw: parseFloat(style(el, 'stroke-width') ?? '') || inh.sw,
      cap: (style(el, 'stroke-linecap') as CanvasLineCap) ?? inh.cap,
      join: (style(el, 'stroke-linejoin') as CanvasLineJoin) ?? inh.join,
      rule: style(el, 'fill-rule') === 'evenodd' || style(el, 'clip-rule') === 'evenodd' ? 'evenodd' : inh.rule,
      opacity: inh.opacity * (Number.isFinite(op) ? op : 1),
      m: el.hasAttribute('transform') ? inh.m.multiply(parseTransform(el.getAttribute('transform'))) : inh.m,
    };
    const d = elementPath(el);
    if (d) {
      const p = new Path2D();
      p.addPath(new Path2D(d), cur.m);
      const fo = parseFloat(style(el, 'fill-opacity') ?? '1');
      items.push({
        path: p,
        fill: tag === 'line' ? null : paintOf(cur.fill),
        stroke: paintOf(cur.stroke),
        sw: cur.sw,
        cap: cur.cap,
        join: cur.join,
        rule: cur.rule,
        opacity: cur.opacity * (Number.isFinite(fo) ? fo : 1),
      });
    }
    for (const ch of Array.from(el.children)) walk(ch, cur);
  };
  const root = doc.documentElement;
  const base: Inherited = { fill: data.mode === 'stroke' ? 'none' : 'currentColor', stroke: data.mode === 'stroke' ? 'currentColor' : 'none', sw: data.mode === 'stroke' ? 2 : 1, cap: 'butt', join: 'miter', rule: 'nonzero', opacity: 1, m: new DOMMatrix() };
  if (root.tagName.toLowerCase() === 'svg') for (const ch of Array.from(root.children)) walk(ch, base);
  return { w: data.w, h: data.h, mode: data.mode, items, complex: COMPLEX_ICON.test(data.body), body: data.body };
}
