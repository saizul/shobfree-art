import { scalePathD } from './pathd';
import type { Obj, Shadow, Stroke } from '@art/schema';
import { DEG, boxMapper, centerOf, normDeg, r3, type Box } from './geom';

const sStroke = <T extends Stroke | undefined>(st: T, s: number): T =>
  (st ? { ...st, w: r3(st.w * s), ...(st.dash ? { dash: st.dash.map((d) => r3(d * s)) } : {}) } : st) as T;
const sShadow = (sh: Shadow | undefined, s: number) =>
  sh ? { ...sh, x: r3(sh.x * s), y: r3(sh.y * s), blur: r3(sh.blur * s) } : sh;

/**
 * Scale the size-like properties of an object (font size, strokes, radii, shadows) by s.
 * Geometry (x/y/w/h) is NOT touched here. Group children are not touched either.
 */
export function scaleProps<T extends Obj>(o: T, s: number): T {
  if (s === 1) return o;
  const n: any = { ...o };
  if (o.shadow) n.shadow = sShadow(o.shadow, s);
  switch (o.type) {
    case 'text':
      n.size = r3(o.size * s);
      n.runs = o.runs.map((r) => (r.size ? { ...r, size: r3(r.size * s) } : r));
      if (o.stroke) n.stroke = sStroke(o.stroke, s);
      if (o.glow) n.glow = { ...o.glow, blur: r3(o.glow.blur * s) };
      if (o.bgBox) n.bgBox = { ...o.bgBox, pad: r3(o.bgBox.pad * s), radius: r3(o.bgBox.radius * s) };
      break;
    case 'shape':
      if (o.radius) n.radius = r3(o.radius * s);
      if (o.stroke) n.stroke = sStroke(o.stroke, s);
      break;
    case 'image':
      if (o.radius) n.radius = r3(o.radius * s);
      if (o.stroke) n.stroke = sStroke(o.stroke, s);
      break;
    case 'icon':
    case 'path':
      if (o.stroke) n.stroke = sStroke(o.stroke, s);
      break;
  }
  return n;
}

/**
 * Move/scale/rotate an object so that it follows a box transform (from -> to).
 * Used for group children (page coordinates) and for doc resize.
 */
export function transformObj<T extends Obj>(o: T, from: Box, to: Box): T {
  const M = boxMapper(from, to);
  return mapObj(o, M, from.rot);
}

function mapObj<T extends Obj>(o: T, M: ReturnType<typeof boxMapper>, fromRot: number): T {
  const c = M.map(centerOf(o));
  const rel = (o.rot - fromRot) * DEG;
  const cos = Math.abs(Math.cos(rel)),
    sin = Math.abs(Math.sin(rel));
  const fw = Math.hypot(M.sx * cos, M.sy * sin),
    fh = Math.hypot(M.sx * sin, M.sy * cos);
  const w = o.w * fw,
    h = o.h * fh;
  let n: any = { ...o, x: r3(c.x - w / 2), y: r3(c.y - h / 2), w: r3(w), h: r3(h), rot: normDeg(o.rot + M.dRot) };
  const uniform = Math.abs(M.sx - M.sy) < 1e-6;
  if (uniform && Math.abs(M.sx - 1) > 1e-9) n = scaleProps(n, M.sx);
  if (o.type === 'group') n.children = o.children.map((ch) => mapObj(ch, M, fromRot));
  scaleD(n, o);
  return n;
}

/** Box-space path data follows the box (freehand drawings, custom path shapes). */
function scaleD(n: any, o: Obj) {
  const d = o.type === 'path' || (o.type === 'shape' && o.shape === 'path') ? (o as { d?: string }).d : undefined;
  if (d && o.w > 0 && o.h > 0 && (n.w !== o.w || n.h !== o.h)) n.d = scalePathD(d, n.w / o.w, n.h / o.h);
}

/** Uniformly scale + offset an object (and its children) — used by doc.resize with content scaling. */
export function scaleObjAbout(o: Obj, s: number, ox: number, oy: number): Obj {
  const n: any = scaleProps({ ...o, x: r3(o.x * s + ox), y: r3(o.y * s + oy), w: r3(o.w * s), h: r3(o.h * s) }, s);
  if (o.type === 'group') n.children = o.children.map((c) => scaleObjAbout(c, s, ox, oy));
  scaleD(n, o);
  return n;
}
