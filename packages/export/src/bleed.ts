import type { Obj, Page } from '@art/schema';

const EPS = 0.5;

/**
 * Print bleed for edge objects: unrotated rectangles (no corner radius, no mask) and images whose
 * box touches a page edge are grown by `bleed` px past that edge (images widen their crop in
 * proportion when the source has pixels left, else stretch slightly). Everything else is unchanged;
 * the page background is extended by the scene builder.
 */
export function extendEdgeObjects(page: Page, w: number, h: number, bleed: number, assetSize: (id: string) => { w: number; h: number } | undefined): Page {
  if (!bleed) return page;
  const grow = (o: Obj): Obj => {
    if (o.rot % 360 !== 0 || o.mask || o.hidden) return o;
    const isRect = o.type === 'shape' && o.shape === 'rect' && !o.radius;
    const isImg = o.type === 'image' && !o.radius;
    if (!isRect && !isImg) return o;
    const l = o.x <= EPS && o.x + o.w > EPS ? bleed : 0;
    const t = o.y <= EPS && o.y + o.h > EPS ? bleed : 0;
    const r = o.x + o.w >= w - EPS && o.x < w - EPS ? bleed : 0;
    const b = o.y + o.h >= h - EPS && o.y < h - EPS ? bleed : 0;
    if (!l && !t && !r && !b) return o;
    // extend to exactly the bleed edge
    const x0 = l ? -bleed : o.x, y0 = t ? -bleed : o.y;
    const x1 = r ? w + bleed : o.x + o.w, y1 = b ? h + bleed : o.y + o.h;
    const n = { ...o, x: x0, y: y0, w: x1 - x0, h: y1 - y0 } as Obj;
    if (n.type === 'image' && o.type === 'image') {
      const a = assetSize(o.asset);
      if (a) {
        const c = o.crop ?? { x: 0, y: 0, w: a.w, h: a.h };
        const sx = c.w / o.w, sy = c.h / o.h;
        const cx0 = Math.max(0, c.x - (o.x - x0) * sx), cy0 = Math.max(0, c.y - (o.y - y0) * sy);
        const cx1 = Math.min(a.w, c.x + c.w + (x1 - o.x - o.w) * sx), cy1 = Math.min(a.h, c.y + c.h + (y1 - o.y - o.h) * sy);
        n.crop = { x: cx0, y: cy0, w: cx1 - cx0, h: cy1 - cy0 };
      }
    }
    return n;
  };
  return { ...page, objects: page.objects.map(grow) };
}
