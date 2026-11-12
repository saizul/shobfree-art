/**
 * Mock Canvas2D renderer — good enough to develop the UI against. Not the real engine:
 * no curved text, rich runs are flattened, QR is a placeholder pattern.
 */
import type { DesignDoc, Fill, IconData, Obj, Page, ShapeObj, TextObj } from '@art/schema';
import { textOf } from '@art/schema';
import { cssFont } from '../lib/fonts';

export interface Resources {
  image(assetId: string): CanvasImageSource | null; // null = loading
  icon(ref: string, color: string): CanvasImageSource | null;
}

type Ctx = CanvasRenderingContext2D;

export function paint(ctx: Ctx, f: Fill, w: number, h: number, res?: Resources): string | CanvasGradient | CanvasPattern | null {
  switch (f.t) {
    case 'solid':
      return f.c;
    case 'linear': {
      const a = ((f.angle - 90) * Math.PI) / 180;
      const cx = w / 2, cy = h / 2;
      const len = Math.abs(w * Math.cos(a)) / 2 + Math.abs(h * Math.sin(a)) / 2;
      const g = ctx.createLinearGradient(cx - Math.cos(a) * len, cy - Math.sin(a) * len, cx + Math.cos(a) * len, cy + Math.sin(a) * len);
      for (const s of f.stops) g.addColorStop(Math.min(1, Math.max(0, s.o)), s.c);
      return g;
    }
    case 'radial': {
      const g = ctx.createRadialGradient(f.cx * w, f.cy * h, 0, f.cx * w, f.cy * h, f.r * Math.max(w, h));
      for (const s of f.stops) g.addColorStop(Math.min(1, Math.max(0, s.o)), s.c);
      return g;
    }
    case 'pattern': {
      const c = new OffscreenCanvas(24 * f.scale || 24, 24 * f.scale || 24);
      const x = c.getContext('2d')!;
      const s = c.width;
      x.fillStyle = f.c2 ?? '#ffffff';
      x.fillRect(0, 0, s, s);
      x.fillStyle = f.c1 ?? '#e5e7eb';
      x.strokeStyle = f.c1 ?? '#e5e7eb';
      if (f.id === 'dots') { x.beginPath(); x.arc(s / 2, s / 2, s / 6, 0, 7); x.fill(); }
      else if (f.id === 'grid') { x.lineWidth = Math.max(1, s / 24); x.strokeRect(0, 0, s, s); }
      else if (f.id === 'stripes') { x.lineWidth = s / 4; x.beginPath(); x.moveTo(0, s); x.lineTo(s, 0); x.stroke(); }
      else if (f.id === 'checks') { x.fillRect(0, 0, s / 2, s / 2); x.fillRect(s / 2, s / 2, s / 2, s / 2); }
      else { x.beginPath(); x.moveTo(0, s / 2); x.quadraticCurveTo(s / 4, 0, s / 2, s / 2); x.quadraticCurveTo((3 * s) / 4, s, s, s / 2); x.lineWidth = s / 10; x.stroke(); }
      return ctx.createPattern(c, 'repeat');
    }
    case 'image': {
      const img = res?.image(f.asset);
      if (!img) return '#e5e7eb';
      if (f.fit === 'tile') return ctx.createPattern(img, 'repeat');
      const iw = (img as any).width as number, ih = (img as any).height as number;
      const s = f.fit === 'cover' ? Math.max(w / iw, h / ih) : Math.min(w / iw, h / ih);
      const c = new OffscreenCanvas(Math.max(1, Math.round(w)), Math.max(1, Math.round(h)));
      c.getContext('2d')!.drawImage(img, (w - iw * s) / 2, (h - ih * s) / 2, iw * s, ih * s);
      return ctx.createPattern(c, 'no-repeat');
    }
    case 'none':
      return null;
  }
}

export function firstColor(f: Fill | undefined): string {
  if (!f) return '#000000';
  if (f.t === 'solid') return f.c;
  if (f.t === 'linear' || f.t === 'radial') return f.stops[0]?.c ?? '#000000';
  if (f.t === 'pattern') return f.c1 ?? '#000000';
  return '#000000';
}

export function drawPage(ctx: Ctx, doc: DesignDoc, page: Page, res: Resources, o: { transparent?: boolean; editingId?: string; editingText?: string } = {}) {
  const { w, h } = doc.size;
  if (!o.transparent) {
    const p = paint(ctx, page.bg, w, h, res);
    ctx.fillStyle = p ?? '#ffffff';
    ctx.fillRect(0, 0, w, h);
  }
  for (const obj of page.objects) drawObj(ctx, obj, res, o);
}

export function shapePath(o: Pick<ShapeObj, 'shape' | 'w' | 'h' | 'radius' | 'points' | 'innerRatio' | 'd'>): Path2D {
  const { w, h } = o;
  const p = new Path2D();
  switch (o.shape) {
    case 'rect':
      p.roundRect(0, 0, w, h, Math.min(o.radius ?? 0, w / 2, h / 2));
      break;
    case 'ellipse':
      p.ellipse(w / 2, h / 2, w / 2, h / 2, 0, 0, Math.PI * 2);
      break;
    case 'tri':
      p.moveTo(w / 2, 0); p.lineTo(w, h); p.lineTo(0, h); p.closePath();
      break;
    case 'line':
      p.moveTo(0, h / 2); p.lineTo(w, h / 2);
      break;
    case 'arrow':
      p.moveTo(0, h / 2); p.lineTo(w, h / 2);
      p.moveTo(w - Math.min(w, h * 2), 0); p.lineTo(w, h / 2); p.lineTo(w - Math.min(w, h * 2), h);
      break;
    case 'star':
    case 'poly': {
      const n = o.points ?? (o.shape === 'star' ? 5 : 6);
      const inner = o.shape === 'star' ? (o.innerRatio ?? 0.45) : 1;
      const steps = o.shape === 'star' ? n * 2 : n;
      for (let i = 0; i < steps; i++) {
        const r = o.shape === 'star' && i % 2 ? inner : 1;
        const a = -Math.PI / 2 + (i * Math.PI * 2) / steps;
        const x = w / 2 + (Math.cos(a) * w * r) / 2, y = h / 2 + (Math.sin(a) * h * r) / 2;
        i ? p.lineTo(x, y) : p.moveTo(x, y);
      }
      p.closePath();
      break;
    }
    case 'heart':
      p.moveTo(w / 2, h * 0.92);
      p.bezierCurveTo(-w * 0.1, h * 0.5, w * 0.12, -h * 0.08, w / 2, h * 0.26);
      p.bezierCurveTo(w * 0.88, -h * 0.08, w * 1.1, h * 0.5, w / 2, h * 0.92);
      p.closePath();
      break;
    case 'speech':
      p.roundRect(0, 0, w, h * 0.78, Math.min(w, h) * 0.12);
      p.moveTo(w * 0.22, h * 0.76); p.lineTo(w * 0.18, h); p.lineTo(w * 0.4, h * 0.76); p.closePath();
      break;
    case 'path':
      if (o.d) p.addPath(new Path2D(o.d));
      break;
  }
  return p;
}

/** Built-in frame / mask shapes (box 0..w,0..h). */
export function framePath(frame: string, w: number, h: number): Path2D {
  switch (frame) {
    case 'circle': return shapePath({ shape: 'ellipse', w, h });
    case 'rounded': return shapePath({ shape: 'rect', w, h, radius: Math.min(w, h) * 0.12 });
    case 'heart': return shapePath({ shape: 'heart', w, h });
    case 'star': return shapePath({ shape: 'star', w, h });
    case 'hexagon': return shapePath({ shape: 'poly', w, h, points: 6 });
    case 'triangle': return shapePath({ shape: 'tri', w, h });
    case 'arch': { const p = new Path2D(); p.moveTo(0, h); p.lineTo(0, w / 2); p.arc(w / 2, w / 2, w / 2, Math.PI, 0); p.lineTo(w, h); p.closePath(); return p; }
    default: return shapePath({ shape: 'rect', w, h });
  }
}

const sizeOf = (o: Obj) => ({ w: o.w, h: o.h });

export function drawObj(ctx: Ctx, o: Obj, res: Resources, opt: { editingId?: string; editingText?: string } = {}) {
  if (o.hidden) return;
  ctx.save();
  ctx.translate(o.x + o.w / 2, o.y + o.h / 2);
  ctx.rotate((o.rot * Math.PI) / 180);
  ctx.scale(o.flipX ? -1 : 1, o.flipY ? -1 : 1);
  ctx.translate(-o.w / 2, -o.h / 2);
  ctx.globalAlpha *= o.opacity;
  if (o.blend && o.blend !== 'normal') ctx.globalCompositeOperation = o.blend;
  if (o.shadow) {
    ctx.shadowColor = o.shadow.c; ctx.shadowOffsetX = o.shadow.x; ctx.shadowOffsetY = o.shadow.y; ctx.shadowBlur = o.shadow.blur;
  }
  if (o.mask?.frame || o.mask?.d) ctx.clip(o.mask.d ? new Path2D(o.mask.d) : framePath(o.mask.frame!, o.w, o.h));
  const { w, h } = sizeOf(o);
  switch (o.type) {
    case 'shape': {
      const path = shapePath(o);
      const open = o.shape === 'line' || o.shape === 'arrow';
      if (!open) {
        const p = paint(ctx, o.fill, w, h, res);
        if (p) { ctx.fillStyle = p; ctx.fill(path); }
      }
      const st = o.stroke ?? (open ? { c: firstColor(o.fill), w: Math.max(2, h / 6) } : undefined);
      if (st && st.w > 0) {
        ctx.shadowColor = 'transparent';
        ctx.strokeStyle = st.c; ctx.lineWidth = st.w; ctx.lineCap = st.cap ?? 'round'; ctx.lineJoin = st.join ?? 'round';
        ctx.setLineDash(st.dash ?? []);
        ctx.stroke(path);
      }
      break;
    }
    case 'image': {
      const img = res.image(o.asset);
      if (o.radius) ctx.clip(shapePath({ shape: 'rect', w, h, radius: o.radius }));
      if (img) {
        ctx.filter = cssFilter(o.filters);
        const c = o.crop;
        if (c) ctx.drawImage(img, c.x, c.y, c.w, c.h, 0, 0, w, h);
        else ctx.drawImage(img, 0, 0, w, h);
        ctx.filter = 'none';
      } else {
        ctx.fillStyle = '#eef0f3'; ctx.fillRect(0, 0, w, h);
      }
      if (o.stroke?.w) { ctx.strokeStyle = o.stroke.c; ctx.lineWidth = o.stroke.w; ctx.strokeRect(0, 0, w, h); }
      break;
    }
    case 'icon': {
      const img = res.icon(o.icon, firstColor(o.fill));
      if (img) ctx.drawImage(img, 0, 0, w, h);
      break;
    }
    case 'qr': {
      ctx.fillStyle = o.bg === 'transparent' ? 'rgba(0,0,0,0)' : o.bg;
      ctx.fillRect(0, 0, w, h);
      drawFakeQr(ctx, o.text, w, h, o.fg);
      break;
    }
    case 'text':
      drawText(ctx, o, opt.editingId === o.id ? opt.editingText ?? textOf(o) : textOf(o), res);
      break;
    case 'group':
      ctx.translate(-o.x, -o.y);
      for (const c of o.children) drawObj(ctx, c, res, opt);
      break;
    case 'path': {
      const path = new Path2D(o.d);
      const p = paint(ctx, o.fill, w, h, res);
      if (p) { ctx.fillStyle = p; ctx.fill(path); }
      if (o.stroke) { ctx.strokeStyle = o.stroke.c; ctx.lineWidth = o.stroke.w; ctx.stroke(path); }
      break;
    }
  }
  ctx.restore();
}

function cssFilter(f: import('@art/schema').Filters | undefined): string {
  if (!f) return 'none';
  const a: string[] = [];
  if (f.brightness) a.push(`brightness(${1 + f.brightness})`);
  if (f.contrast) a.push(`contrast(${1 + f.contrast})`);
  if (f.saturation) a.push(`saturate(${1 + f.saturation})`);
  if (f.hue) a.push(`hue-rotate(${f.hue}deg)`);
  if (f.blur) a.push(`blur(${f.blur * 20}px)`);
  if (f.grayscale) a.push('grayscale(1)');
  if (f.sepia) a.push('sepia(1)');
  if (f.invert) a.push('invert(1)');
  if (f.preset === 'vintage') a.push(`sepia(${0.6 * (f.presetAmount ?? 1)}) contrast(1.1)`);
  if (f.preset === 'mono') a.push(`grayscale(${f.presetAmount ?? 1}) contrast(1.2)`);
  if (f.preset === 'warm') a.push(`sepia(${0.3 * (f.presetAmount ?? 1)}) saturate(1.3)`);
  if (f.preset === 'cool') a.push(`hue-rotate(${-15 * (f.presetAmount ?? 1)}deg) saturate(1.1)`);
  if (f.preset === 'vivid') a.push(`saturate(${1 + 0.6 * (f.presetAmount ?? 1)}) contrast(1.1)`);
  if (f.preset === 'fade') a.push(`contrast(${1 - 0.25 * (f.presetAmount ?? 1)}) brightness(1.1)`);
  return a.join(' ') || 'none';
}

function drawFakeQr(ctx: Ctx, text: string, w: number, h: number, fg: string) {
  const n = 21;
  const cell = Math.min(w, h) / (n + 2);
  let seed = 0;
  for (const ch of text) seed = (seed * 31 + ch.charCodeAt(0)) >>> 0;
  ctx.fillStyle = fg;
  const finder = (x: number, y: number) => {
    ctx.fillRect((x + 1) * cell, (y + 1) * cell, 7 * cell, 7 * cell);
    ctx.clearRect((x + 2) * cell, (y + 2) * cell, 5 * cell, 5 * cell);
    ctx.fillRect((x + 3) * cell, (y + 3) * cell, 3 * cell, 3 * cell);
  };
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      if ((x < 8 && y < 8) || (x > n - 9 && y < 8) || (x < 8 && y > n - 9)) continue;
      seed = (seed * 1103515245 + 12345) >>> 0;
      if (seed & 0x10000) ctx.fillRect((x + 1) * cell, (y + 1) * cell, cell, cell);
    }
  finder(0, 0); finder(n - 7, 0); finder(0, n - 7);
}

/** Wrap text to width; returns lines. Words split on spaces; long words are kept whole. */
export function layoutLines(ctx: Ctx, text: string, maxW: number): string[] {
  const out: string[] = [];
  for (const para of text.split('\n')) {
    const words = para.split(' ');
    let line = '';
    for (const w of words) {
      const t = line ? line + ' ' + w : w;
      if (line && ctx.measureText(t).width > maxW) { out.push(line); line = w; }
      else line = t;
    }
    out.push(line);
  }
  return out;
}

export function setTextStyle(ctx: Ctx, o: TextObj) {
  ctx.font = `${o.italic ? 'italic ' : ''}${o.weight} ${o.size}px ${cssFont(o.font)}`;
  (ctx as any).letterSpacing = `${o.letterSp * o.size}px`;
  ctx.textBaseline = 'alphabetic';
}

export function measureTextHeight(ctx: Ctx, o: TextObj, text = textOf(o)) {
  setTextStyle(ctx, o);
  return layoutLines(ctx, applyTransform(text, o.transform), o.w - (o.list ? o.size : 0)).length * o.size * o.lineH;
}

function applyTransform(s: string, t: TextObj['transform']) {
  if (t === 'upper') return s.toUpperCase();
  if (t === 'lower') return s.toLowerCase();
  if (t === 'title') return s.replace(/\b[a-z]/g, (c) => c.toUpperCase());
  return s;
}

function drawText(ctx: Ctx, o: TextObj, text: string, res: Resources) {
  setTextStyle(ctx, o);
  const indent = o.list ? o.size : 0;
  const lines = layoutLines(ctx, applyTransform(text, o.transform), o.w - indent);
  const lh = o.size * o.lineH;
  const totalH = lines.length * lh;
  const top = o.vAlign === 'middle' ? (o.h - totalH) / 2 : o.vAlign === 'bottom' ? o.h - totalH : 0;
  if (o.bgBox) {
    ctx.save(); ctx.shadowColor = 'transparent';
    ctx.fillStyle = o.bgBox.c;
    ctx.translate(-o.bgBox.pad, top - o.bgBox.pad);
    ctx.fill(shapePath({ shape: 'rect', w: o.w + o.bgBox.pad * 2, h: totalH + o.bgBox.pad * 2, radius: o.bgBox.radius }), 'nonzero');
    ctx.restore();
  }
  const fill = o.hollow ? null : paint(ctx, o.fill, o.w, Math.max(o.h, totalH), res);
  if (o.glow) { ctx.shadowColor = o.glow.c; ctx.shadowBlur = o.glow.blur; ctx.shadowOffsetX = 0; ctx.shadowOffsetY = 0; }
  let para = 0, n = 1;
  lines.forEach((line, i) => {
    const y = top + i * lh + o.size * 0.82 + (lh - o.size) / 2;
    const lw = ctx.measureText(line).width;
    let x = indent;
    if (o.align === 'center') x = indent + (o.w - indent - lw) / 2;
    if (o.align === 'right') x = o.w - lw;
    if (o.list && line.length) {
      ctx.fillStyle = (fill as string) ?? firstColor(o.fill);
      ctx.fillText(o.list === 'bullet' ? '•' : `${n++}.`, 0, y);
    }
    if (o.stroke?.w || o.hollow) {
      ctx.lineJoin = 'round';
      ctx.strokeStyle = o.stroke?.c ?? firstColor(o.fill);
      ctx.lineWidth = o.stroke?.w ?? 2;
      ctx.strokeText(line, x, y);
    }
    if (fill) { ctx.fillStyle = fill; ctx.fillText(line, x, y); }
    if (o.underline || o.strike) {
      ctx.fillStyle = firstColor(o.fill);
      const t = Math.max(1, o.size / 16);
      if (o.underline) ctx.fillRect(x, y + o.size * 0.12, lw, t);
      if (o.strike) ctx.fillRect(x, y - o.size * 0.3, lw, t);
    }
    para++;
  });
}

/** SVG markup for an icon in a given colour (used to rasterise icons in the mock). */
export function iconSvg(d: IconData, color: string): string {
  const paintAttr = d.mode === 'stroke'
    ? `fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"`
    : `fill="${color}"`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${d.w} ${d.h}" width="${d.w * 8}" height="${d.h * 8}" color="${color}" ${paintAttr}>${d.body}</svg>`;
}
