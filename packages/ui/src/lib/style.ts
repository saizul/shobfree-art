/** Copy style / format painter (WP14): text, shape and image styles; common keys apply across types. */
import type { Obj } from '@art/schema';

const COMMON = ['opacity', 'blend', 'shadow'] as const;
const BY_TYPE: Record<string, readonly string[]> = {
  text: ['font', 'size', 'weight', 'italic', 'underline', 'strike', 'fill', 'stroke', 'hollow', 'glow', 'bgBox', 'letterSp', 'lineH', 'align', 'transform', 'list', 'curve'],
  shape: ['fill', 'stroke', 'radius'],
  image: ['filters', 'stroke', 'radius', 'mask'],
  icon: ['fill', 'stroke'],
  path: ['fill', 'stroke'],
  qr: ['fg', 'bg'],
  group: [],
};
/** Keys that make sense on another type too (colour: text fill ↔ shape fill ↔ icon fill). */
const CROSS: Record<string, readonly string[]> = { fill: ['text', 'shape', 'icon', 'path'], stroke: ['text', 'shape', 'image', 'icon', 'path'], radius: ['shape', 'image'] };

export type CopiedStyle = { from: Obj['type']; props: Record<string, unknown> };

export function copyStyle(o: Obj): CopiedStyle {
  const props: Record<string, unknown> = {};
  for (const k of [...COMMON, ...(BY_TYPE[o.type] ?? [])]) props[k] = structuredClone((o as unknown as Record<string, unknown>)[k]);
  return { from: o.type, props };
}

/** Patch that paints `st` onto `target` (undefined values clear the property). */
export function styleFor(st: CopiedStyle, target: Obj): Partial<Obj> {
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(st.props)) {
    const same = st.from === target.type;
    const ok = (COMMON as readonly string[]).includes(k) || (same && (BY_TYPE[target.type] ?? []).includes(k)) || (!same && (CROSS[k]?.includes(target.type) && CROSS[k]?.includes(st.from)));
    if (!ok) continue;
    if (k === 'fill' && target.type !== 'text' && v && (v as { t: string }).t === 'none' && st.from === 'text') continue;
    out[k] = structuredClone(v);
  }
  return out as Partial<Obj>;
}
