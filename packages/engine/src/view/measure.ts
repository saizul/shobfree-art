import type { Measurer, TStyle } from '../core';
import { graphemes } from '../core';

/** CSS font-family list for a family id. The UI's loadFont must register FontFace(familyId, …). */
export type FamilyCss = (familyId: string) => string;

export const defaultFamilyCss: FamilyCss = (id) => `"${id}", "noto-sans-bengali", "inter", sans-serif`;

export const supportsLetterSpacing =
  typeof CanvasRenderingContext2D !== 'undefined' && 'letterSpacing' in CanvasRenderingContext2D.prototype;

export function cssFont(st: TStyle, fam: FamilyCss): string {
  return `${st.italic ? 'italic ' : ''}${st.weight} ${st.size}px ${fam(st.font)}`;
}

/** Set font + letter spacing on a context. Returns the letter spacing (px) the caller must emulate (0 when native). */
export function setFont(ctx: CanvasRenderingContext2D, st: TStyle, fam: FamilyCss): number {
  ctx.font = cssFont(st, fam);
  const ls = st.letterSp * st.size;
  if (supportsLetterSpacing) {
    (ctx as any).letterSpacing = `${ls}px`;
    return 0;
  }
  return ls;
}

/** fillText/strokeText honouring emulated letter spacing (cluster by cluster, clusters never split). */
export function drawTextLS(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, emuLs: number, stroke: boolean) {
  if (!emuLs) {
    if (stroke) ctx.strokeText(text, x, y);
    else ctx.fillText(text, x, y);
    return;
  }
  let cx = x;
  for (const g of graphemes(text)) {
    if (stroke) ctx.strokeText(g, cx, y);
    else ctx.fillText(g, cx, y);
    cx += ctx.measureText(g).width + emuLs;
  }
}

export class CanvasMeasurer implements Measurer {
  private ctx: CanvasRenderingContext2D;
  private cache = new Map<string, number>();
  private mcache = new Map<string, { asc: number; desc: number }>();

  constructor(private fam: FamilyCss) {
    const c = document.createElement('canvas');
    c.width = c.height = 4;
    this.ctx = c.getContext('2d')!;
  }

  width(text: string, st: TStyle): number {
    if (!text) return 0;
    const key = `${st.font}|${st.weight}|${st.italic ? 1 : 0}|${st.size}|${st.letterSp}|${text}`;
    const hit = this.cache.get(key);
    if (hit !== undefined) return hit;
    const emu = setFont(this.ctx, st, this.fam);
    let w = this.ctx.measureText(text).width;
    if (emu) w += graphemes(text).length * emu;
    if (this.cache.size > 20000) this.cache.clear();
    this.cache.set(key, w);
    return w;
  }

  metrics(st: TStyle) {
    const key = `${st.font}|${st.weight}|${st.italic ? 1 : 0}`;
    let m = this.mcache.get(key);
    if (!m) {
      setFont(this.ctx, { ...st, size: 100, letterSp: 0 }, this.fam);
      const t = this.ctx.measureText('Hgক্ষ');
      const asc = t.fontBoundingBoxAscent,
        desc = t.fontBoundingBoxDescent;
      m = Number.isFinite(asc) && asc > 0 ? { asc: asc / 100, desc: desc / 100 } : { asc: 0.92, desc: 0.28 };
      this.mcache.set(key, m);
    }
    return { asc: m.asc * st.size, desc: m.desc * st.size };
  }

  /** Call when fonts finish loading (metrics/widths change). */
  clear() {
    this.cache.clear();
    this.mcache.clear();
  }
}
