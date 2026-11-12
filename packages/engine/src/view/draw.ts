/**
 * Canvas2D renderer for every Obj type. Used by the Fabric view (inside each object's cache) and by
 * renderPage (directly, no Fabric) so screen and export look identical.
 */
import type { DesignDoc, Fill, GroupObj, IconObj, ImageObj, Obj, QrObj, Shadow, ShapeObj, TextObj } from '@art/schema';
import {
  PATTERNS,
  PATTERN_DEFAULTS,
  QR_MARGIN,
  fillColor,
  linearPoints,
  lineWidthOf,
  maskPath,
  qrMatrix,
  radialGeom,
  rectPath,
  shapeGeometry,
  type LLine,
} from '../core';
import { DEG } from '../core/geom';
import { drawTextLS, setFont } from './measure';
import type { Resources } from './resources';


export interface DrawEnv {
  res: Resources;
  doc: Pick<DesignDoc, 'assets'>;
}

type Ctx = CanvasRenderingContext2D;

const pxScaleOf = (ctx: Ctx) => {
  const m = ctx.getTransform();
  return Math.max(1e-6, Math.hypot(m.a, m.b));
};

/* ---------------- paints ---------------- */

const tileCache = new Map<string, HTMLCanvasElement>();

function patternTile(id: string, c1: string, c2: string, scale: number, pxs: number): { tile: HTMLCanvasElement; size: number } | undefined {
  const def = PATTERNS[id] ?? PATTERNS.dots!;
  const size = def.size * (scale || 1);
  const bucket = Math.min(8, Math.max(0.25, Math.pow(2, Math.round(Math.log2(pxs)))));
  const key = `${id}|${c1}|${c2}|${size}|${bucket}`;
  let tile = tileCache.get(key);
  if (!tile) {
    tile = document.createElement('canvas');
    const px = Math.max(2, Math.round(size * bucket));
    tile.width = tile.height = px;
    const t = tile.getContext('2d')!;
    t.scale(px / def.size, px / def.size);
    t.fillStyle = c2;
    t.fillRect(0, 0, def.size, def.size);
    for (const p of def.paths) {
      const path = new Path2D(p.d);
      const col = (k: 'c1' | 'c2') => (k === 'c1' ? c1 : c2);
      if (p.fill) {
        t.fillStyle = col(p.fill);
        t.fill(path);
      }
      if (p.stroke) {
        t.strokeStyle = col(p.stroke);
        t.lineWidth = p.w ?? 1;
        t.stroke(path);
      }
    }
    if (tileCache.size > 100) tileCache.clear();
    tileCache.set(key, tile);
  }
  return { tile, size };
}

/**
 * Fill -> canvas paint in a w×h box (box space). null = nothing to paint.
 * `local` maps box space to the space the caller paints in (rigid: rotation + translation), e.g. one
 * glyph of curved text, so the gradient/pattern spans the whole box instead of restarting per glyph.
 */
export function toPaint(
  ctx: Ctx,
  fill: Fill | undefined,
  w: number,
  h: number,
  env: DrawEnv,
  local?: DOMMatrix,
): string | CanvasGradient | CanvasPattern | null {
  if (!fill) return null;
  const pt = (x: number, y: number) => (local ? local.transformPoint({ x, y }) : { x, y });
  const patT = (m: DOMMatrix) => (local ? local.multiply(m) : m);
  switch (fill.t) {
    case 'none':
      return null;
    case 'solid':
      return fill.c;
    case 'linear': {
      const p = linearPoints(fill.angle, w, h);
      const a = pt(p.x0, p.y0),
        b = pt(p.x1, p.y1);
      const g = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
      for (const s of fill.stops) g.addColorStop(Math.max(0, Math.min(1, s.o)), s.c);
      return g;
    }
    case 'radial': {
      const r = radialGeom(fill, w, h);
      const c = pt(r.x, r.y);
      const g = ctx.createRadialGradient(c.x, c.y, 0, c.x, c.y, r.r);
      for (const s of fill.stops) g.addColorStop(Math.max(0, Math.min(1, s.o)), s.c);
      return g;
    }
    case 'pattern': {
      const t = patternTile(fill.id, fill.c1 ?? PATTERN_DEFAULTS.c1, fill.c2 ?? PATTERN_DEFAULTS.c2, fill.scale, pxScaleOf(ctx));
      if (!t) return null;
      const pat = ctx.createPattern(t.tile, 'repeat');
      pat?.setTransform(patT(new DOMMatrix().scale(t.size / t.tile.width)));
      return pat;
    }
    case 'image': {
      const img = env.res.image(fill.asset);
      if (!img) return '#e5e7eb';
      const iw = img.width,
        ih = img.height;
      if (fill.fit === 'tile') {
        const a = env.doc.assets[fill.asset];
        const pat = ctx.createPattern(img, 'repeat');
        const s = a?.w ? a.w / iw : 1;
        pat?.setTransform(patT(new DOMMatrix().scale(s)));
        return pat;
      }
      const s = fill.fit === 'cover' ? Math.max(w / iw, h / ih) : Math.min(w / iw, h / ih);
      const pat = ctx.createPattern(img, 'no-repeat');
      pat?.setTransform(patT(new DOMMatrix().translate((w - iw * s) / 2, (h - ih * s) / 2).scale(s)));
      return pat;
    }
  }
}

/* ---------------- shadows ---------------- */

/** Set a canvas shadow so the offset is in PAGE space (independent of rotation/zoom/cache). */
function setShadow(ctx: Ctx, sh: Shadow | { c: string; x: number; y: number; blur: number }, o: { rot: number; flipX?: boolean; flipY?: boolean }) {
  const m = ctx.getTransform();
  // box-local vector = R(-rot) * flips^-1 * page vector
  const a = -o.rot * DEG;
  let lx = sh.x * Math.cos(a) - sh.y * Math.sin(a),
    ly = sh.x * Math.sin(a) + sh.y * Math.cos(a);
  if (o.flipX) lx = -lx;
  if (o.flipY) ly = -ly;
  ctx.shadowColor = sh.c;
  ctx.shadowOffsetX = m.a * lx + m.c * ly;
  ctx.shadowOffsetY = m.b * lx + m.d * ly;
  ctx.shadowBlur = sh.blur * pxScaleOf(ctx);
}

function clearShadow(ctx: Ctx) {
  ctx.shadowColor = 'transparent';
  ctx.shadowBlur = 0;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 0;
}

const BIG = 100000;
/** Paint only the shadow of a path (the path itself is drawn far away). */
function shadowOfPath(ctx: Ctx, path: Path2D, sh: Shadow, o: Obj) {
  ctx.save();
  setShadow(ctx, sh, o);
  const m = ctx.getTransform();
  ctx.shadowOffsetX += BIG;
  ctx.setTransform(m.a, m.b, m.c, m.d, m.e - BIG, m.f);
  ctx.fillStyle = '#000';
  ctx.fill(path);
  ctx.restore();
}

/* ---------------- caches of derived paths ---------------- */

const pathCache = new WeakMap<object, Path2D[]>();
function shapePaths(o: ShapeObj): Path2D[] {
  let p = pathCache.get(o);
  if (!p) {
    const g = shapeGeometry(o);
    p = [new Path2D(g.d), ...g.heads.map((d) => new Path2D(d))];
    pathCache.set(o, p);
  }
  return p;
}

const qrCache = new Map<string, Path2D>();
function qrPath2D(o: QrObj): Path2D {
  const key = `${o.ecc ?? 'M'}|${o.w}|${o.h}|${o.text}`;
  let p = qrCache.get(key);
  if (!p) {
    const m = qrMatrix(o.text, o.ecc);
    const n = m.size + QR_MARGIN * 2;
    const cw = o.w / n,
      ch = o.h / n;
    p = new Path2D();
    for (let r = 0; r < m.size; r++)
      for (let c = 0; c < m.size; c++)
        if (m.dark[r * m.size + c]) p.rect((c + QR_MARGIN) * cw - 0.01, (r + QR_MARGIN) * ch - 0.01, cw + 0.02, ch + 0.02);
    if (qrCache.size > 300) qrCache.clear();
    qrCache.set(key, p);
  }
  return p;
}

/* ---------------- object renderers (box space) ---------------- */

function applyStroke(ctx: Ctx, st: { c: string; w: number; dash?: number[]; cap?: CanvasLineCap; join?: CanvasLineJoin }) {
  ctx.strokeStyle = st.c;
  ctx.lineWidth = st.w;
  ctx.setLineDash(st.dash ?? []);
  ctx.lineCap = st.cap ?? 'butt';
  ctx.lineJoin = st.join ?? 'miter';
}

function drawShape(ctx: Ctx, o: ShapeObj, env: DrawEnv, shadow: boolean) {
  const [main, ...heads] = shapePaths(o);
  if (o.shape === 'line' || o.shape === 'arrow') {
    const col = o.stroke?.c ?? fillColor(o.fill);
    if (shadow && o.shadow) setShadow(ctx, o.shadow, o);
    applyStroke(ctx, { cap: 'round', ...o.stroke, c: col, w: lineWidthOf(o) });
    ctx.stroke(main!);
    ctx.fillStyle = col;
    for (const h of heads) ctx.fill(h);
    return;
  }
  const paint = toPaint(ctx, o.fill, o.w, o.h, env);
  const hasStroke = !!o.stroke && o.stroke.w > 0;
  if (paint) {
    if (shadow && o.shadow) setShadow(ctx, o.shadow, o);
    ctx.fillStyle = paint;
    ctx.fill(main!);
    clearShadow(ctx);
  } else if (shadow && o.shadow && hasStroke) setShadow(ctx, o.shadow, o);
  if (hasStroke) {
    applyStroke(ctx, o.stroke!);
    ctx.stroke(main!);
  }
}

function drawImageObj(ctx: Ctx, o: ImageObj, env: DrawEnv, shadow: boolean) {
  const clip = new Path2D(rectPath(0, 0, o.w, o.h, o.radius ?? 0));
  if (shadow && o.shadow) shadowOfPath(ctx, clip, o.shadow, o);
  const src = env.res.filteredImage(o.asset, o.filters);
  const asset = env.doc.assets[o.asset];
  ctx.save();
  if (o.radius) ctx.clip(clip);
  if (!src) {
    ctx.fillStyle = '#e5e7eb';
    ctx.fillRect(0, 0, o.w, o.h);
  } else {
    // crop is in SOURCE px of the asset; filtered/downscaled sources are rescaled
    const aw = asset?.w || src.width,
      ah = asset?.h || src.height;
    const kx = src.width / aw,
      ky = src.height / ah;
    const c = o.crop ?? { x: 0, y: 0, w: aw, h: ah };
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(src, c.x * kx, c.y * ky, Math.max(1e-3, c.w * kx), Math.max(1e-3, c.h * ky), 0, 0, o.w, o.h);
  }
  ctx.restore();
  if (o.stroke && o.stroke.w > 0) {
    applyStroke(ctx, o.stroke);
    ctx.stroke(clip);
  }
}

function drawIcon(ctx: Ctx, o: IconObj, env: DrawEnv, shadow: boolean) {
  const ic = env.res.icon(o.icon);
  if (!ic) return;
  const s = Math.min(o.w / ic.w, o.h / ic.h);
  const ox = (o.w - ic.w * s) / 2,
    oy = (o.h - ic.h * s) / 2;
  if (shadow && o.shadow) setShadow(ctx, o.shadow, o);
  if (ic.complex) {
    // gradients/masks (most noto emoji, many flags): the browser's SVG renderer draws it,
    // explicit colours kept, currentColor = fill colour (same rule as @art/export)
    const img = env.res.iconImage(o.icon, o.fill);
    if (img) {
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(img, ox, oy, ic.w * s, ic.h * s);
    }
    return;
  }
  const m = new DOMMatrix().translate(ox, oy).scale(s);
  const paint = toPaint(ctx, o.fill, o.w, o.h, env) ?? '#000';
  const anyStroke = ic.items.some((i) => i.stroke);
  for (const it of ic.items) {
    const p = new Path2D();
    p.addPath(it.path, m);
    ctx.globalAlpha *= it.opacity;
    if (it.fill) {
      // full-colour sets keep their own colours; only currentColor follows the object fill
      ctx.fillStyle = it.fill === 'current' ? paint : it.fill;
      ctx.fill(p, it.rule);
    }
    if (it.stroke || (ic.mode === 'stroke' && !anyStroke)) {
      ctx.strokeStyle = o.stroke?.c ?? (it.stroke && it.stroke !== 'current' ? it.stroke : paint);
      ctx.lineWidth = (o.stroke?.w ?? it.sw) * s;
      ctx.lineCap = it.cap;
      ctx.lineJoin = it.join;
      ctx.setLineDash([]);
      ctx.stroke(p);
    }
    ctx.globalAlpha /= it.opacity || 1;
  }
}

function drawQr(ctx: Ctx, o: QrObj) {
  if (o.bg && o.bg !== 'transparent') {
    ctx.fillStyle = o.bg;
    ctx.fillRect(0, 0, o.w, o.h);
  }
  ctx.fillStyle = o.fg || '#000';
  ctx.fill(qrPath2D(o));
}

/* ---------------- text ---------------- */

export function textBoxH(o: TextObj, env: DrawEnv) {
  return o.autoH ? env.res.textHeight(o) : o.h;
}

function vOffset(o: TextObj, contentH: number) {
  if (o.autoH) return 0;
  if (o.vAlign === 'middle') return (o.h - contentH) / 2;
  if (o.vAlign === 'bottom') return o.h - contentH;
  return 0;
}

type Pass = 'shadow' | 'glow' | 'stroke' | 'fill';

function textPasses(o: TextObj): Pass[] {
  const out: Pass[] = [];
  if (o.glow && o.glow.blur > 0) out.push('glow');
  if (o.stroke && o.stroke.w > 0 && !o.hollow) out.push('stroke');
  out.push('fill');
  return out;
}

function setPass(ctx: Ctx, pass: Pass, o: TextObj, paint: string | CanvasGradient | CanvasPattern, first: boolean) {
  clearShadow(ctx);
  if (first && o.shadow && pass !== 'glow') setShadow(ctx, o.shadow, o);
  if (pass === 'glow') {
    ctx.shadowColor = o.glow!.c;
    ctx.shadowBlur = o.glow!.blur * pxScaleOf(ctx);
    ctx.fillStyle = o.glow!.c;
    ctx.strokeStyle = o.glow!.c;
    ctx.lineWidth = Math.max(1, o.size / 30);
  } else if (pass === 'stroke') {
    ctx.strokeStyle = o.stroke!.c;
    ctx.lineWidth = o.stroke!.w * 2;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
  } else if (o.hollow) {
    ctx.strokeStyle = o.stroke?.c ?? fillColor(o.fill);
    ctx.lineWidth = o.stroke?.w || Math.max(1, o.size / 25);
    ctx.lineJoin = 'round';
  } else ctx.fillStyle = paint;
  ctx.setLineDash([]);
}

function drawDecor(ctx: Ctx, ln: LLine, oy: number, env: DrawEnv, paint: string | CanvasGradient | CanvasPattern) {
  for (const s of ln.segs) {
    if (!s.st.underline && !s.st.strike) continue;
    ctx.fillStyle = s.st.fill ?? paint;
    const t = Math.max(1, s.st.size / 16);
    const trimmed = s.text.replace(/\s+$/, '');
    const w = trimmed.length === s.text.length ? s.w : env.res.measurer.width(trimmed, s.st);
    if (s.st.underline) ctx.fillRect(s.x, oy + ln.baseline + s.st.size * 0.12, w, t);
    if (s.st.strike) ctx.fillRect(s.x, oy + ln.baseline - s.st.size * 0.3, w, t);
  }
}

export function drawText(ctx: Ctx, o: TextObj, env: DrawEnv, shadow = true) {
  const boxH = textBoxH(o, env);
  const paint = toPaint(ctx, o.fill, o.w, boxH, env) ?? 'transparent';
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  const fam = env.res.fam;
  if (o.curve) {
    const C = env.res.curve(o);
    const oy = vOffset(o, C.height);
    const solid = typeof paint === 'string';
    textPasses(o).forEach((pass, pi) => {
      for (const g of C.glyphs) {
        ctx.save();
        ctx.translate(g.x, g.y + oy);
        ctx.rotate(g.rot);
        // gradients/patterns span the whole box (as the exporter does): rebuild them in glyph space
        const gp = solid || g.st.fill ? paint : (toPaint(ctx, o.fill, o.w, boxH, env, new DOMMatrix().rotate((-g.rot * 180) / Math.PI).translate(-g.x, -g.y - oy)) ?? paint);
        setPass(ctx, pass, o, g.st.fill ?? gp, shadow && pi === 0);
        if (pass === 'fill' && g.st.fill && !o.hollow) ctx.fillStyle = g.st.fill;
        const emu = setFont(ctx, g.st, fam);
        const strokeIt = pass === 'stroke' || (pass === 'fill' && !!o.hollow);
        drawTextLS(ctx, g.text, -g.w / 2, 0, emu, strokeIt);
        ctx.restore();
      }
    });
    return;
  }
  const L = env.res.layout(o);
  const oy = vOffset(o, L.height);
  if (o.bgBox) {
    ctx.fillStyle = o.bgBox.c;
    for (const ln of L.lines) {
      if (!ln.segs.length && !ln.marker) continue;
      const x0 = ln.marker ? Math.min(ln.marker.x, ln.x) : ln.x;
      ctx.fill(new Path2D(rectPath(x0 - o.bgBox.pad, oy + ln.top - o.bgBox.pad * 0.25, ln.x + ln.w - x0 + o.bgBox.pad * 2, ln.h + o.bgBox.pad * 0.5, o.bgBox.radius)));
    }
  }
  const passes = textPasses(o);
  passes.forEach((pass, pi) => {
    setPass(ctx, pass, o, paint, shadow && pi === 0);
    const strokeIt = pass === 'stroke' || (pass === 'fill' && !!o.hollow);
    for (const ln of L.lines) {
      const y = oy + ln.baseline;
      if (ln.marker) {
        const emu = setFont(ctx, ln.marker.st, fam);
        if (pass === 'fill' && !o.hollow) ctx.fillStyle = ln.marker.st.fill ?? paint;
        drawTextLS(ctx, ln.marker.text, ln.marker.x, y, emu, strokeIt);
      }
      for (const s of ln.segs) {
        if (!s.text.trim()) continue;
        const emu = setFont(ctx, s.st, fam);
        if (pass === 'fill' && !o.hollow) ctx.fillStyle = s.st.fill ?? paint;
        drawTextLS(ctx, s.text, s.x, y, emu, strokeIt);
      }
      if (pass === 'fill' && !o.hollow) drawDecor(ctx, ln, oy, env, paint);
    }
  });
  clearShadow(ctx);
}

/* ---------------- dispatch ---------------- */

/** Draw an object in its own box space: (0,0)..(w,h). Placement/opacity/blend are the caller's job. */
export function drawObj(ctx: Ctx, o: Obj, env: DrawEnv) {
  ctx.save();
  const mp = maskPath(o.mask);
  let shadow = true;
  if (mp) {
    const h = o.type === 'text' ? textBoxH(o, env) : o.h;
    const unit = new Path2D(mp);
    const clip = new Path2D();
    clip.addPath(unit, new DOMMatrix().scale(o.w, h));
    if (o.shadow) shadowOfPath(ctx, clip, o.shadow, o);
    ctx.clip(clip);
    shadow = false;
  }
  switch (o.type) {
    case 'shape':
      drawShape(ctx, o, env, shadow);
      break;
    case 'image':
      drawImageObj(ctx, o, env, shadow);
      break;
    case 'text':
      drawText(ctx, o, env, shadow);
      break;
    case 'icon':
      drawIcon(ctx, o, env, shadow);
      break;
    case 'qr':
      if (shadow && o.shadow) shadowOfPath(ctx, new Path2D(rectPath(0, 0, o.w, o.h)), o.shadow, o);
      drawQr(ctx, o);
      break;
    case 'path': {
      const p = new Path2D(o.d);
      const paint = toPaint(ctx, o.fill, o.w, o.h, env);
      if (shadow && o.shadow) setShadow(ctx, o.shadow, o);
      if (paint) {
        ctx.fillStyle = paint;
        ctx.fill(p);
        clearShadow(ctx);
      }
      if (o.stroke && o.stroke.w > 0) {
        applyStroke(ctx, o.stroke);
        ctx.stroke(p);
      }
      break;
    }
    case 'group':
      drawGroupChildren(ctx, o, env);
      break;
  }
  ctx.restore();
}

/** Group children are in page coordinates: undo the group's stored placement, then draw them. */
function drawGroupChildren(ctx: Ctx, g: GroupObj, env: DrawEnv) {
  ctx.save();
  ctx.translate(g.w / 2, g.h / 2);
  ctx.scale(g.flipX ? -1 : 1, g.flipY ? -1 : 1);
  ctx.rotate(-g.rot * DEG);
  ctx.translate(-(g.x + g.w / 2), -(g.y + g.h / 2));
  for (const c of g.children) drawPlaced(ctx, c, env);
  ctx.restore();
}

/** Extra space (px) an object may paint outside its box (shadows, strokes, glyph overhang…). */
export function effectsPad(o: Obj, env?: DrawEnv): number {
  let p = 2;
  if (o.shadow) p += Math.max(Math.abs(o.shadow.x), Math.abs(o.shadow.y)) + o.shadow.blur * 1.5;
  switch (o.type) {
    case 'text': {
      p += o.size * 0.6;
      if (o.stroke) p += o.stroke.w * 1.5;
      if (o.glow) p += o.glow.blur * 1.5;
      if (o.bgBox) p += o.bgBox.pad;
      if (o.curve && env) p += Math.max(0, (env.res.curve(o).width - o.w) / 2);
      const maxRun = Math.max(o.size, ...o.runs.map((r) => r.size ?? 0));
      p += maxRun - o.size;
      break;
    }
    case 'shape':
      if (o.stroke) p += o.stroke.w * (o.shape === 'star' || o.shape === 'tri' ? 2 : 0.75);
      if (o.shape === 'line' || o.shape === 'arrow') p += lineWidthOf(o) * 3;
      break;
    case 'image':
    case 'icon':
    case 'path':
      if (o.stroke) p += o.stroke.w;
      break;
    case 'group':
      p += Math.max(0, ...o.children.map((c) => effectsPad(c, env)));
      break;
  }
  return p;
}

/** Draw an object in PAGE coordinates (placement, flips, opacity and blend applied). */
export function drawPlaced(ctx: Ctx, o: Obj, env: DrawEnv) {
  if (o.hidden || o.opacity <= 0) return;
  const h = o.type === 'text' ? textBoxH(o, env) : o.h;
  ctx.save();
  ctx.translate(o.x + o.w / 2, o.y + h / 2);
  if (o.rot) ctx.rotate(o.rot * DEG);
  if (o.flipX || o.flipY) ctx.scale(o.flipX ? -1 : 1, o.flipY ? -1 : 1);
  ctx.translate(-o.w / 2, -h / 2);
  const blend = o.blend && o.blend !== 'normal' ? o.blend : undefined;
  if (o.opacity >= 1 && !blend) drawObj(ctx, o, env);
  else drawLayer(ctx, o, h, env, blend);
  ctx.restore();
}

/** Opacity/blend apply to the object as a whole: render it into a layer first. */
function drawLayer(ctx: Ctx, o: Obj, h: number, env: DrawEnv, blend: GlobalCompositeOperation | undefined) {
  const m = ctx.getTransform();
  const pad = effectsPad(o, env);
  const pts = [
    [-pad, -pad],
    [o.w + pad, -pad],
    [o.w + pad, h + pad],
    [-pad, h + pad],
  ].map(([x, y]) => ({ x: m.a * x! + m.c * y! + m.e, y: m.b * x! + m.d * y! + m.f }));
  const cw = ctx.canvas.width,
    ch = ctx.canvas.height;
  const x0 = Math.max(0, Math.floor(Math.min(...pts.map((p) => p.x)))),
    y0 = Math.max(0, Math.floor(Math.min(...pts.map((p) => p.y))));
  const x1 = Math.min(cw, Math.ceil(Math.max(...pts.map((p) => p.x)))),
    y1 = Math.min(ch, Math.ceil(Math.max(...pts.map((p) => p.y))));
  if (x1 <= x0 || y1 <= y0) return;
  const layer = document.createElement('canvas');
  layer.width = x1 - x0;
  layer.height = y1 - y0;
  const lc = layer.getContext('2d')!;
  lc.setTransform(m.a, m.b, m.c, m.d, m.e - x0, m.f - y0);
  drawObj(lc, o, env);
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha *= Math.max(0, Math.min(1, o.opacity));
  if (blend) ctx.globalCompositeOperation = blend as GlobalCompositeOperation;
  ctx.drawImage(layer, x0, y0);
  ctx.restore();
}

/** Page background in page space (0..w, 0..h), optionally extended by bleed. */
export function drawPageBg(ctx: Ctx, bg: Fill, w: number, h: number, env: DrawEnv, bleed = 0) {
  ctx.save();
  if (bleed) ctx.translate(-bleed, -bleed);
  const W = w + bleed * 2,
    H = h + bleed * 2;
  const paint = toPaint(ctx, bg, W, H, env);
  if (paint) {
    ctx.fillStyle = paint;
    ctx.fillRect(0, 0, W, H);
  }
  ctx.restore();
}
