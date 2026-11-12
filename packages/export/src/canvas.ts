/**
 * Canvas2D backend for the scene: used to rasterise what a vector format cannot express
 * (blurred shadows in PDF, textAs:'raster', complex colour icons in PDF) and by the playground.
 * Browser only.
 */
import { segsToSvg, type M } from './geom';
import type { ImgRef, Node, Paint, Scene } from './scene';

type Ctx = CanvasRenderingContext2D;
type Drawable = ImageBitmap | HTMLImageElement;

const decoded = new Map<string, Promise<Drawable>>();

export function decodeImage(img: ImgRef): Promise<Drawable> {
  let p = decoded.get(img.key);
  if (!p) {
    p = img.blob().then(async (b) => {
      if (b.type !== 'image/svg+xml' && typeof createImageBitmap === 'function') return createImageBitmap(b);
      const url = URL.createObjectURL(b);
      try {
        const el = new Image();
        el.decoding = 'async';
        el.src = url;
        await el.decode();
        return el;
      } finally {
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      }
    });
    p.catch(() => decoded.delete(img.key));
    decoded.set(img.key, p);
    if (decoded.size > 64) decoded.delete(decoded.keys().next().value!);
  }
  return p;
}

const setM = (ctx: Ctx, base: DOMMatrix, m: M) => ctx.setTransform(base.multiply(new DOMMatrix(m)));

async function toCanvasPaint(ctx: Ctx, p: Paint): Promise<string | CanvasGradient | CanvasPattern | null> {
  switch (p.t) {
    case 'solid':
      return p.c;
    case 'linear': {
      const g = ctx.createLinearGradient(p.x0, p.y0, p.x1, p.y1);
      for (const s of p.stops) g.addColorStop(s.o, s.c);
      return g;
    }
    case 'radial': {
      const g = ctx.createRadialGradient(p.cx, p.cy, 0, p.cx, p.cy, p.r);
      for (const s of p.stops) g.addColorStop(s.o, s.c);
      return g;
    }
    case 'pattern': {
      const px = Math.max(2, Math.round(p.size * 2));
      const tile = document.createElement('canvas');
      tile.width = tile.height = px;
      const t = tile.getContext('2d')!;
      t.scale(px / p.def.size, px / p.def.size);
      t.fillStyle = p.c2;
      t.fillRect(0, 0, p.def.size, p.def.size);
      for (const it of p.def.paths) {
        const path = new Path2D(it.d);
        if (it.fill) {
          t.fillStyle = it.fill === 'c1' ? p.c1 : p.c2;
          t.fill(path);
        }
        if (it.stroke) {
          t.strokeStyle = it.stroke === 'c1' ? p.c1 : p.c2;
          t.lineWidth = it.w ?? 1;
          t.stroke(path);
        }
      }
      const pat = ctx.createPattern(tile, 'repeat');
      pat?.setTransform(new DOMMatrix().scale(p.size / px));
      return pat;
    }
    case 'image': {
      const im = await decodeImage(p.img);
      const pat = ctx.createPattern(im, p.tile ? 'repeat' : 'no-repeat');
      pat?.setTransform(new DOMMatrix().translate(p.x, p.y).scale(p.w / p.img.pw, p.h / p.img.ph));
      return pat;
    }
  }
}

/** Paint nodes; `base` = page->canvas transform. */
export async function paintNodes(ctx: Ctx, nodes: Node[], base: DOMMatrix): Promise<void> {
  for (const n of nodes) {
    ctx.save();
    switch (n.k) {
      case 'group': {
        if (n.clip) {
          ctx.setTransform(base);
          ctx.clip(new Path2D(segsToSvg(n.clip)));
        }
        if ((n.opacity !== undefined && n.opacity < 1) || n.blend) {
          // isolated layer
          const layer = document.createElement('canvas');
          layer.width = ctx.canvas.width;
          layer.height = ctx.canvas.height;
          const lc = layer.getContext('2d')!;
          await paintNodes(lc, n.children, base);
          ctx.setTransform(1, 0, 0, 1, 0, 0);
          ctx.globalAlpha *= n.opacity ?? 1;
          if (n.blend) ctx.globalCompositeOperation = n.blend as GlobalCompositeOperation;
          ctx.drawImage(layer, 0, 0);
        } else await paintNodes(ctx, n.children, base);
        break;
      }
      case 'path': {
        setM(ctx, base, n.m);
        const path = new Path2D(segsToSvg(n.segs));
        if (n.alpha !== undefined) ctx.globalAlpha *= n.alpha;
        if (n.fill) {
          const p = await toCanvasPaint(ctx, n.fill);
          if (p) {
            ctx.fillStyle = p;
            ctx.fill(path, n.rule ?? 'nonzero');
          }
        }
        if (n.stroke) {
          ctx.strokeStyle = n.stroke.c;
          ctx.lineWidth = n.stroke.w;
          ctx.lineCap = n.stroke.cap ?? 'butt';
          ctx.lineJoin = n.stroke.join ?? 'miter';
          ctx.setLineDash(n.stroke.dash ?? []);
          ctx.stroke(path);
        }
        break;
      }
      case 'image': {
        setM(ctx, base, n.m);
        const im = await decodeImage(n.img);
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(im, 0, 0, n.w, n.h);
        break;
      }
      case 'blur': {
        const BIG = 100000;
        const s = Math.hypot(base.a, base.b);
        ctx.setTransform(base.a, base.b, base.c, base.d, base.e - BIG, base.f);
        ctx.shadowColor = n.c;
        ctx.shadowBlur = n.blur * s;
        ctx.shadowOffsetX = BIG + n.dx * s;
        ctx.shadowOffsetY = n.dy * s;
        const path = new Path2D(segsToSvg(n.segs));
        if (n.strokeW) {
          ctx.strokeStyle = '#000';
          ctx.lineWidth = n.strokeW;
          ctx.lineJoin = 'round';
          ctx.lineCap = 'round';
          ctx.stroke(path);
        } else {
          ctx.fillStyle = '#000';
          ctx.fill(path);
        }
        break;
      }
      case 'svg': {
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n.w} ${n.h}" width="${n.w * 8}" height="${n.h * 8}">${n.body}</svg>`;
        const im = await decodeImage({ key: 'svg:' + svg, mime: 'image/svg+xml', pw: n.w * 8, ph: n.h * 8, blob: async () => new Blob([svg], { type: 'image/svg+xml' }) });
        setM(ctx, base, n.m);
        ctx.drawImage(im, 0, 0, n.w, n.h);
        break;
      }
      case 'text': {
        setM(ctx, base, n.m);
        const m0 = ctx.getTransform();
        const paint = await toCanvasPaint(ctx, n.paint);
        ctx.textBaseline = 'alphabetic';
        ctx.textAlign = 'left';
        if (n.glow) {
          ctx.shadowColor = n.glow.c;
          ctx.shadowBlur = n.glow.blur * Math.hypot(m0.a, m0.b);
        } else if (n.shadow) {
          const s = Math.hypot(base.a, base.b);
          ctx.shadowColor = n.shadow.c;
          ctx.shadowBlur = n.shadow.blur * s;
          ctx.shadowOffsetX = n.shadow.x * s;
          ctx.shadowOffsetY = n.shadow.y * s;
        }
        for (const d of n.draws) {
          ctx.setTransform(d.m ? m0.multiply(new DOMMatrix(d.m)) : m0);
          ctx.font = d.css;
          (ctx as any).letterSpacing = `${d.ls}px`;
          if (n.mode === 'stroke') {
            ctx.strokeStyle = n.strokeC ?? '#000';
            ctx.lineWidth = n.lineW ?? 1;
            ctx.lineJoin = 'round';
            ctx.lineCap = 'round';
            ctx.strokeText(d.text, d.x, d.y);
          } else {
            ctx.fillStyle = d.fill ?? paint ?? '#000';
            ctx.fillText(d.text, d.x, d.y);
          }
        }
        break;
      }
    }
    ctx.restore();
  }
}

/** Render a whole scene to a canvas at `scale` (page px -> canvas px). */
export async function paintScene(sc: Scene, scale = 1): Promise<HTMLCanvasElement> {
  const c = document.createElement('canvas');
  c.width = Math.max(1, Math.round((sc.w + sc.bleed * 2) * scale));
  c.height = Math.max(1, Math.round((sc.h + sc.bleed * 2) * scale));
  const ctx = c.getContext('2d')!;
  await paintNodes(ctx, sc.nodes, new DOMMatrix([scale, 0, 0, scale, sc.bleed * scale, sc.bleed * scale]));
  return c;
}

/**
 * Rasterise some nodes over the scene area and crop to the painted pixels.
 * Returns the PNG and its rectangle in page px (null when nothing was painted).
 */
export async function rasterizeNodes(nodes: Node[], sc: Pick<Scene, 'w' | 'h' | 'bleed'>, maxSide = 3000, minScale = 1, wantScale = 2): Promise<{ blob: Blob; x: number; y: number; w: number; h: number } | null> {
  const W = sc.w + sc.bleed * 2, H = sc.h + sc.bleed * 2;
  const k = Math.max(Math.min(minScale, maxSide / Math.max(W, H)), Math.min(wantScale, maxSide / Math.max(W, H)));
  const c = document.createElement('canvas');
  c.width = Math.max(1, Math.round(W * k));
  c.height = Math.max(1, Math.round(H * k));
  const ctx = c.getContext('2d', { willReadFrequently: true })!;
  await paintNodes(ctx, nodes, new DOMMatrix([k, 0, 0, k, sc.bleed * k, sc.bleed * k]));
  const d = ctx.getImageData(0, 0, c.width, c.height).data;
  let x0 = c.width, y0 = c.height, x1 = -1, y1 = -1;
  for (let y = 0; y < c.height; y++) {
    const row = y * c.width * 4;
    for (let x = 0; x < c.width; x++)
      if (d[row + x * 4 + 3]! > 0) {
        if (x < x0) x0 = x;
        if (x > x1) x1 = x;
        if (y < y0) y0 = y;
        if (y > y1) y1 = y;
      }
  }
  if (x1 < 0) return null;
  const cw = x1 - x0 + 1, ch = y1 - y0 + 1;
  const out = document.createElement('canvas');
  out.width = cw;
  out.height = ch;
  out.getContext('2d')!.drawImage(c, x0, y0, cw, ch, 0, 0, cw, ch);
  const blob = await new Promise<Blob>((ok, bad) => out.toBlob((b) => (b ? ok(b) : bad(new Error('toBlob failed'))), 'image/png'));
  return { blob, x: x0 / k - sc.bleed, y: y0 / k - sc.bleed, w: cw / k, h: ch / k };
}
