/**
 * Deterministic frame renderer. Every pixel comes from `engine.renderPage` (the same drawing code as the
 * editor and the PNG export) — no Fabric here. Preparation renders, through a helper engine:
 *   - per page: the background + every run of consecutive still objects as full-page layers;
 *   - per animated top-level object: one sprite (its own box + effects), plus typewriter steps for text.
 * After `prepare`, `drawFrame(t)` is synchronous (drawImage with transforms), fast enough for live preview,
 * and the same input always gives the same pixels.
 */
import type { DesignDoc, Fill, Obj, Page, RenderOptions } from '@art/schema';
import { buildTimeline, charsVisible, locate, poseAt, isAnimated, transitionLayers, type Timeline, type TimelinePage, type TransitionLayer } from './timeline';
import { clusterCount, stepFor, truncateRuns, typewriterSteps, wordEnds } from './text';
import { PRESET_BY_ID, type BoxInfo, type Pose } from './presets';

/** Anything with the frozen Engine's load + renderPage (a second, unmounted engine instance is ideal). */
export interface SpriteEngine {
  load(doc: DesignDoc, pageId?: string): Promise<void>;
  renderPage(pageId: string, o: RenderOptions): Promise<HTMLCanvasElement>;
}

export interface FrameRendererOptions {
  engine: SpriteEngine;
  /** Output scale (1 = design px). */
  scale?: number;
  /** Page ids in play order (default all). */
  pages?: string[];
  onProgress?: (p: number) => void;
  signal?: AbortSignal;
}

type StaticLayer = { kind: 'static'; canvas: HTMLCanvasElement };
type AnimLayer = {
  kind: 'anim';
  obj: Obj;
  sprite: HTMLCanvasElement;
  bx: number; by: number; bw: number; bh: number;
  cx: number; cy: number;
  box: BoxInfo;
  /** typewriter: units total (clusters, or words when `ends` is set) + pre-rendered steps (cluster counts) */
  n?: number;
  steps?: number[];
  /** word reveal: cumulative cluster count at the end of each word */
  ends?: number[];
  variants?: Map<number, HTMLCanvasElement>;
};
type Layer = StaticLayer | AnimLayer;

const DEG = Math.PI / 180;

/** Text reveal unit of an object's enter/exit preset ('clusters' typewriter, 'words'), if any. */
export function revealOf(o: Obj): 'clusters' | 'words' | undefined {
  return PRESET_BY_ID[o.anim?.enter?.type ?? '']?.reveal ?? PRESET_BY_ID[o.anim?.exit?.type ?? '']?.reveal;
}

/** Evenly spaced subset of at most `max` values (keeps order). */
const sample = (xs: number[], max: number) => (xs.length <= max ? xs : Array.from({ length: max }, (_, i) => xs[Math.round(((i + 1) / max) * xs.length) - 1]!));

/** Generous effects padding (page px) around an object's rotated box for its sprite. */
export function spritePad(o: Obj): number {
  let p = 8;
  if (o.shadow) p += Math.max(Math.abs(o.shadow.x), Math.abs(o.shadow.y)) + o.shadow.blur * 1.5;
  switch (o.type) {
    case 'text':
      p += o.size * 0.7 + (o.stroke ? o.stroke.w * 1.5 : 0) + (o.glow ? o.glow.blur * 1.5 : 0) + (o.bgBox ? o.bgBox.pad : 0);
      p += Math.max(0, ...o.runs.map((r) => (r.size ?? 0) - o.size));
      if (o.curve) p += o.w * 0.5;
      break;
    case 'shape':
      if (o.stroke) p += o.stroke.w * 2;
      if (o.shape === 'line' || o.shape === 'arrow') p += (o.stroke?.w ?? 4) * 4;
      break;
    case 'group':
      p += Math.max(0, ...o.children.map(spritePad));
      break;
    default:
      if ('stroke' in o && o.stroke) p += o.stroke.w;
  }
  return p;
}

/** Axis-aligned bounds (page px) of the rotated box plus padding. */
export function spriteBounds(o: Obj) {
  const c = Math.abs(Math.cos(o.rot * DEG)), s = Math.abs(Math.sin(o.rot * DEG));
  const w = o.w * c + o.h * s, h = o.w * s + o.h * c;
  const pad = spritePad(o);
  const cx = o.x + o.w / 2, cy = o.y + o.h / 2;
  const x = Math.floor(cx - w / 2 - pad), y = Math.floor(cy - h / 2 - pad);
  return { x, y, w: Math.ceil(cx + w / 2 + pad) - x, h: Math.ceil(cy + h / 2 + pad) - y, cx, cy };
}

function shifted(o: Obj, dx: number, dy: number): Obj {
  const n: any = { ...o, x: o.x + dx, y: o.y + dy };
  if (o.type === 'group') n.children = o.children.map((c) => shifted(c, dx, dy));
  return n;
}

const NONE: Fill = { t: 'none' };

function canvas(w: number, h: number) {
  const c = document.createElement('canvas');
  c.width = Math.max(1, w);
  c.height = Math.max(1, h);
  return c;
}

function crop(src: HTMLCanvasElement, w: number, h: number) {
  if (src.width === w && src.height === h) return src;
  const c = canvas(w, h);
  c.getContext('2d')!.drawImage(src, 0, 0);
  return c;
}

const abortErr = () => Object.assign(new Error('Cancelled'), { name: 'AbortError' });

export class FrameRenderer {
  readonly width: number;
  readonly height: number;
  readonly timeline: Timeline;
  private layers = new Map<string, Layer[]>();
  private lastFrame = new Map<string, HTMLCanvasElement>();
  private tmpA: HTMLCanvasElement | null = null;
  private tmpB: HTMLCanvasElement | null = null;
  private out: HTMLCanvasElement;

  private constructor(readonly doc: DesignDoc, readonly scale: number, pages?: string[]) {
    this.width = Math.max(1, Math.round(doc.size.w * scale));
    this.height = Math.max(1, Math.round(doc.size.h * scale));
    this.timeline = buildTimeline(doc, pages);
    this.out = canvas(this.width, this.height);
  }

  static async create(doc: DesignDoc, o: FrameRendererOptions): Promise<FrameRenderer> {
    const r = new FrameRenderer(doc, o.scale ?? 1, o.pages);
    await r.prepare(o);
    return r;
  }

  get durationMs() {
    return this.timeline.total;
  }

  private async prepare(o: FrameRendererOptions) {
    const { doc, scale } = this;
    const pages = this.timeline.pages.map((tp) => doc.pages.find((p) => p.id === tp.id)!);
    // 1) plan layers: still runs (full page) and animated sprites
    type Plan = { kind: 'static'; pid: string } | { kind: 'anim'; obj: Obj; pid: string; b: ReturnType<typeof spriteBounds>; steps?: number[]; n?: number; ends?: number[] };
    const plans = new Map<string, Plan[]>();
    const stillPages: Page[] = [];
    const spritePages: Page[] = [];
    let maxW = 1, maxH = 1;
    for (const p of pages) {
      const list: Plan[] = [];
      let run: Obj[] = [];
      let k = 0;
      const flush = (first: boolean) => {
        if (!first && !run.length) return;
        const pid = `${p.id}~s${k++}`;
        stillPages.push({ id: pid, bg: first ? p.bg : NONE, objects: run });
        list.push({ kind: 'static', pid });
        run = [];
      };
      let first = true;
      for (const ob of p.objects) {
        if (ob.hidden) continue;
        if (!isAnimated(ob)) { run.push(ob); continue; }
        flush(first);
        first = false;
        const b = spriteBounds(ob);
        maxW = Math.max(maxW, b.w);
        maxH = Math.max(maxH, b.h);
        const base = { ...shifted(ob, -b.x, -b.y), blend: undefined, anim: undefined } as Obj;
        const pid = `${ob.id}~a`;
        spritePages.push({ id: pid, bg: NONE, objects: [base] });
        const plan: Plan = { kind: 'anim', obj: ob, pid, b };
        const rv = revealOf(ob);
        if (rv && ob.type === 'text') {
          const n = clusterCount(ob);
          let steps: number[];
          if (rv === 'words') {
            const ends = wordEnds(ob.runs);
            plan.ends = ends;
            plan.n = ends.length;
            steps = sample(ends.slice(0, -1), 120);
          } else {
            steps = typewriterSteps(n).filter((s) => s < n);
            plan.n = n;
          }
          plan.steps = steps;
          for (const s of steps)
            spritePages.push({ id: `${ob.id}~t${s}`, bg: NONE, objects: [{ ...base, runs: truncateRuns(ob.runs, s), autoH: false } as Obj] });
        }
        list.push(plan);
      }
      flush(first);
      plans.set(p.id, list);
    }
    // 2) render through the helper engine
    const rendered = new Map<string, HTMLCanvasElement>();
    const total = stillPages.length + spritePages.length;
    let done = 0;
    const step = () => o.onProgress?.(++done / Math.max(1, total));
    const check = () => { if (o.signal?.aborted) throw abortErr(); };
    const stillDoc: DesignDoc = { ...doc, pages: stillPages.length ? stillPages : [{ id: '~empty', bg: NONE, objects: [] }] };
    await o.engine.load(stillDoc, stillDoc.pages[0]!.id);
    for (const sp of stillPages) {
      check();
      rendered.set(sp.id, await o.engine.renderPage(sp.id, { scale, transparent: false }));
      step();
    }
    if (spritePages.length) {
      const spriteDoc: DesignDoc = { ...doc, size: { ...doc.size, w: maxW, h: maxH, bleed: undefined }, pages: spritePages };
      await o.engine.load(spriteDoc, spritePages[0]!.id);
      for (const sp of spritePages) {
        check();
        rendered.set(sp.id, await o.engine.renderPage(sp.id, { scale, transparent: true }));
        step();
      }
    }
    // 3) build layers (crop sprites to their own bounds)
    for (const [pid, list] of plans) {
      const ls: Layer[] = list.map((pl) => {
        if (pl.kind === 'static') return { kind: 'static', canvas: rendered.get(pl.pid)! };
        const w = Math.round(pl.b.w * scale), h = Math.round(pl.b.h * scale);
        const layer: AnimLayer = {
          kind: 'anim', obj: pl.obj, sprite: crop(rendered.get(pl.pid)!, w, h),
          bx: pl.b.x, by: pl.b.y, bw: pl.b.w, bh: pl.b.h, cx: pl.b.cx, cy: pl.b.cy,
          box: { w: pl.obj.w, h: pl.obj.h, pageW: doc.size.w, pageH: doc.size.h },
        };
        if (pl.steps) {
          layer.n = pl.n;
          if (pl.ends) layer.ends = pl.ends;
          layer.steps = pl.steps;
          layer.variants = new Map(pl.steps.map((s) => [s, crop(rendered.get(`${pl.obj.id}~t${s}`)!, w, h)]));
        }
        return layer;
      });
      this.layers.set(pid, ls);
    }
  }

  /** Draw one page at local time `t` into ctx (device px, identity transform expected). */
  private drawPage(ctx: CanvasRenderingContext2D, tp: TimelinePage, t: number) {
    const s = this.scale;
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, this.width, this.height);
    for (const l of this.layers.get(tp.id) ?? []) {
      if (l.kind === 'static') { ctx.drawImage(l.canvas, 0, 0); continue; }
      const ps: Pose = poseAt(l.obj.anim, t, tp.ms, l.box);
      const alpha = Math.max(0, Math.min(1, ps.alpha));
      if (alpha <= 0.001 || ps.sx === 0 || ps.sy === 0) continue;
      let img = l.sprite;
      let clip = ps.clip;
      if (ps.chars !== undefined) {
        if (l.variants && l.n !== undefined) {
          const k = charsVisible(ps.chars, l.n);
          if (k <= 0) continue;
          // clusters to show (word reveal: up to the end of the k-th word)
          const n = l.ends ? l.ends[k - 1]! : k, all = l.ends ? l.ends[l.ends.length - 1]! : l.n;
          if (n < all) img = l.variants.get(stepFor(l.steps!, n)) ?? img;
          if (n < all && !stepFor(l.steps!, n)) continue;
        } else {
          const c = clip ?? { x0: 0, y0: 0, x1: 1, y1: 1 };
          clip = { ...c, x1: Math.min(c.x1, ps.chars) };
        }
      }
      if (clip && (clip.x1 <= clip.x0 || clip.y1 <= clip.y0)) continue;
      if (ps.shine !== undefined) img = this.shined(img, ps.shine);
      ctx.save();
      ctx.setTransform(s, 0, 0, s, 0, 0);
      ctx.translate(l.cx + ps.dx, l.cy + ps.dy);
      if (ps.rot) ctx.rotate(ps.rot * DEG);
      if (ps.skx) ctx.transform(1, 0, Math.tan(Math.max(-80, Math.min(80, ps.skx)) * DEG), 1, 0, 0);
      if (ps.sx !== 1 || ps.sy !== 1) ctx.scale(ps.sx, ps.sy);
      if (ps.blur && ps.blur > 0.05 && 'filter' in ctx) ctx.filter = `blur(${(ps.blur * s).toFixed(2)}px)`;
      if (clip) {
        const o = l.obj;
        ctx.rotate(o.rot * DEG);
        // fractions of the box; open edges (0 / 1) extend over the effects padding (shadow, stroke)
        const far = l.bw + l.bh;
        const x0 = clip.x0 <= 0 ? -far : -o.w / 2 + clip.x0 * o.w, x1 = clip.x1 >= 1 ? far : -o.w / 2 + clip.x1 * o.w;
        const y0 = clip.y0 <= 0 ? -far : -o.h / 2 + clip.y0 * o.h, y1 = clip.y1 >= 1 ? far : -o.h / 2 + clip.y1 * o.h;
        ctx.beginPath();
        ctx.rect(x0, y0, x1 - x0, y1 - y0);
        ctx.clip();
        ctx.rotate(-o.rot * DEG);
      }
      ctx.translate(-l.cx, -l.cy);
      ctx.globalAlpha = alpha;
      const blend = l.obj.blend && l.obj.blend !== 'normal' ? l.obj.blend : undefined;
      if (blend) ctx.globalCompositeOperation = blend as GlobalCompositeOperation;
      ctx.drawImage(img, l.bx, l.by, l.bw, l.bh);
      ctx.restore();
    }
    ctx.restore();
  }

  private shineC: HTMLCanvasElement | null = null;

  /** Sprite with a diagonal light band at position `at` (0..1) painted onto its opaque pixels. */
  private shined(img: HTMLCanvasElement, at: number): HTMLCanvasElement {
    const c = (this.shineC ??= canvas(img.width, img.height));
    if (c.width !== img.width || c.height !== img.height) { c.width = img.width; c.height = img.height; }
    const g = c.getContext('2d')!;
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.globalCompositeOperation = 'source-over';
    g.clearRect(0, 0, c.width, c.height);
    g.drawImage(img, 0, 0);
    const mid = -0.25 + 1.5 * Math.max(0, Math.min(1, at)), half = 0.14;
    if (mid + half > 0 && mid - half < 1) {
      const gr = g.createLinearGradient(0, 0, c.width, c.height);
      const st = (x: number) => Math.max(0, Math.min(1, x));
      gr.addColorStop(st(mid - half), 'rgba(255,255,255,0)');
      gr.addColorStop(st(mid), 'rgba(255,255,255,0.65)');
      gr.addColorStop(st(mid + half), 'rgba(255,255,255,0)');
      g.globalCompositeOperation = 'source-atop';
      g.fillStyle = gr;
      g.fillRect(0, 0, c.width, c.height);
      g.globalCompositeOperation = 'source-over';
    }
    return c;
  }

  private tmp(which: 'A' | 'B') {
    const key = which === 'A' ? 'tmpA' : 'tmpB';
    return (this[key] ??= canvas(this.width, this.height));
  }

  /** Last frame of a page (cached; used as the "from" side of the next page's transition). */
  private last(tp: TimelinePage) {
    let c = this.lastFrame.get(tp.id);
    if (!c) {
      c = canvas(this.width, this.height);
      this.drawPage(c.getContext('2d')!, tp, tp.ms);
      this.lastFrame.set(tp.id, c);
    }
    return c;
  }

  /**
   * Draw the frame at global time `tMs`. Returns the renderer's own output canvas (reused between calls)
   * unless a target is passed.
   */
  drawFrame(tMs: number, target?: HTMLCanvasElement): HTMLCanvasElement {
    const out = target ?? this.out;
    if (out.width !== this.width || out.height !== this.height) { out.width = this.width; out.height = this.height; }
    const ctx = out.getContext('2d')!;
    const at = locate(this.timeline, tMs);
    if (!at.trans) {
      this.drawPage(ctx, at.page, at.local);
      return out;
    }
    const prev = this.last(at.trans.prev);
    const next = this.tmp('B');
    this.drawPage(next.getContext('2d')!, at.page, at.local);
    const W = this.width, H = this.height;
    const tl = transitionLayers(at.trans.type, at.trans.p, W, H);
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, W, H);
    const order: [HTMLCanvasElement, TransitionLayer][] = tl.prevOnTop ? [[next, tl.next], [prev, tl.prev]] : [[prev, tl.prev], [next, tl.next]];
    for (const [img, L] of order) drawLayer(ctx, img, L, W, H);
    if (tl.dip && tl.dip.a > 0) {
      ctx.globalAlpha = Math.min(1, tl.dip.a);
      ctx.fillStyle = tl.dip.c;
      ctx.fillRect(0, 0, W, H);
    }
    ctx.restore();
    return out;
  }

  /** Drop cached canvases (frees memory; the renderer cannot draw afterwards). */
  dispose() {
    this.layers.clear();
    this.lastFrame.clear();
    this.tmpA = this.tmpB = null;
  }
}

/** Draw one side of a transition (device px, identity transform on entry; state restored on exit). */
function drawLayer(ctx: CanvasRenderingContext2D, img: HTMLCanvasElement, L: TransitionLayer, W: number, H: number) {
  if (L.alpha <= 0.001) return;
  ctx.save();
  ctx.globalAlpha = L.alpha;
  const c = L.clip;
  if (L.clipX < 1 || c) {
    ctx.beginPath();
    if (L.clipX < 1) ctx.rect(0, 0, W * L.clipX, H);
    else if (c!.k === 'rect') ctx.rect(c!.x0 * W, c!.y0 * H, (c!.x1 - c!.x0) * W, (c!.y1 - c!.y0) * H);
    else if (c!.k === 'circle') ctx.arc(W / 2, H / 2, Math.max(0, c!.r) * Math.hypot(W, H) / 2, 0, Math.PI * 2);
    else { const sh = H / c!.n; for (let i = 0; i < c!.n; i++) ctx.rect(0, i * sh, W, sh * Math.max(0, Math.min(1, c!.p))); }
    ctx.clip();
  }
  if (L.s !== 1) {
    ctx.translate(W / 2, H / 2);
    ctx.scale(L.s, L.s);
    ctx.translate(-W / 2, -H / 2);
  }
  ctx.drawImage(img, Math.round(L.dx), Math.round(L.dy ?? 0));
  ctx.restore();
}

export const createFrameRenderer = (doc: DesignDoc, o: FrameRendererOptions) => FrameRenderer.create(doc, o);

/** One-off frame of one page at page-local time `tMs` (prepares a renderer for that page only). */
export async function renderFrame(doc: DesignDoc, pageId: string, tMs: number, scale: number, engine: SpriteEngine): Promise<HTMLCanvasElement> {
  const r = await FrameRenderer.create(doc, { engine, scale, pages: [pageId] });
  const c = r.drawFrame(tMs, canvas(r.width, r.height));
  r.dispose();
  return c;
}
