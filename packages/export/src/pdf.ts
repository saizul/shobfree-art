/**
 * Scene -> PDF pages with pdf-lib (lazy). Vector paths, axial/radial shadings (with soft-mask alpha),
 * transparency groups for opacity/blend, clipping, images, links, bleed + crop marks.
 * Things PDF cannot express (gaussian blur shadows/glows, native text, complex SVG icons) are
 * rasterised per node and placed exactly (needs a DOM).
 */
import type { PDFDocument, PDFRef, PDFDict, PDFContext } from 'pdf-lib';
import { parseColor } from './color';
import { mul, parsePath, segsBBox, segsToPdf, rectSegs, type M, type Seg } from './geom';
import type { ImgRef, Node, Paint, Scene } from './scene';
import { cropMarkLines, type PrintBoxes } from './units';

type PdfLib = typeof import('pdf-lib');
let libP: Promise<PdfLib> | null = null;
export const loadPdfLib = () => (libP ??= import('pdf-lib'));

const n = (v: number) => {
  const r = Math.round(v * 10000) / 10000;
  return Object.is(r, -0) ? '0' : String(r);
};
const mat = (m: M) => `${m.map(n).join(' ')} cm`;

const BLEND: Record<string, string> = {
  multiply: 'Multiply', screen: 'Screen', overlay: 'Overlay', darken: 'Darken', lighten: 'Lighten',
  'color-dodge': 'ColorDodge', 'color-burn': 'ColorBurn', 'hard-light': 'HardLight', 'soft-light': 'SoftLight',
  difference: 'Difference', exclusion: 'Exclusion', hue: 'Hue', saturation: 'Saturation', color: 'Color', luminosity: 'Luminosity',
};

interface Res {
  ExtGState: Map<string, PDFRef | PDFDict>;
  XObject: Map<string, PDFRef>;
  Shading: Map<string, PDFRef>;
}

export interface PdfPageOpts {
  boxes: PrintBoxes;
  ptPerPx: number;
  dpi: number;
  cropMarks: boolean;
  /** rasterise helper (canvas backend) — undefined in Node: such nodes are skipped */
  rasterize?: (nodes: Node[]) => Promise<{ bytes: Uint8Array; x: number; y: number; w: number; h: number } | null>;
  onRaster?: (what: string) => void;
  tick?: () => Promise<void>;
  /** bytes of an image as PNG/JPEG (webp/svg converted by the caller) */
  imageBytes: (img: ImgRef) => Promise<{ bytes: Uint8Array; png: boolean }>;
}

export class PdfWriter {
  private constructor(
    private lib: PdfLib,
    readonly doc: PDFDocument,
  ) {}
  static async create(title: string): Promise<PdfWriter> {
    const lib = await loadPdfLib();
    const doc = await lib.PDFDocument.create();
    doc.setTitle(title);
    doc.setCreator('ShobFree Art (art.shobfree.com)');
    doc.setProducer('ShobFree Art + pdf-lib');
    return new PdfWriter(lib, doc);
  }
  private imgRefs = new Map<string, PDFRef>();
  private tileRefs = new Map<string, PDFRef>();
  private gsCache = new Map<string, PDFRef>();
  private uid = 0;

  private get ctx(): PDFContext {
    return this.doc.context;
  }

  private resDict(res: Res): PDFDict {
    const { PDFName } = this.lib;
    const d = this.ctx.obj({});
    const sub = (m: Map<string, PDFRef | PDFDict>) => {
      const o = this.ctx.obj({});
      for (const [k, v] of m) o.set(PDFName.of(k), v);
      return o;
    };
    if (res.ExtGState.size) d.set(PDFName.of('ExtGState'), sub(res.ExtGState));
    if (res.XObject.size) d.set(PDFName.of('XObject'), sub(res.XObject));
    if (res.Shading.size) d.set(PDFName.of('Shading'), sub(res.Shading));
    return d;
  }

  private gs(res: Res, key: string, dict: Record<string, unknown>): string {
    let ref = this.gsCache.get(key);
    if (!ref) {
      ref = this.ctx.register(this.ctx.obj({ Type: 'ExtGState', ...(dict as any) }));
      this.gsCache.set(key, ref);
    }
    const name = `G${[...this.gsCache.keys()].indexOf(key)}`;
    res.ExtGState.set(name, ref);
    return name;
  }

  private alphaGs(res: Res, fa: number, sa: number): string {
    const k = `a${n(fa)}_${n(sa)}`;
    return this.gs(res, k, { ca: fa, CA: sa });
  }

  private fnFor(stops: { o: number; c: string }[], gray: boolean) {
    const s = [...stops].sort((a, b) => a.o - b.o);
    if (s[0]!.o > 0) s.unshift({ ...s[0]!, o: 0 });
    if (s[s.length - 1]!.o < 1) s.push({ ...s[s.length - 1]!, o: 1 });
    const col = (c: string) => {
      const p = parseColor(c);
      return gray ? [p.a] : [p.r, p.g, p.b];
    };
    const fns = [];
    for (let i = 0; i < s.length - 1; i++) fns.push(this.ctx.obj({ FunctionType: 2, Domain: [0, 1], C0: col(s[i]!.c), C1: col(s[i + 1]!.c), N: 1 }));
    if (fns.length === 1) return fns[0]!;
    return this.ctx.obj({
      FunctionType: 3,
      Domain: [0, 1],
      Functions: fns,
      Bounds: s.slice(1, -1).map((x) => x.o),
      Encode: fns.flatMap(() => [0, 1]),
    });
  }

  private shading(p: Extract<Paint, { t: 'linear' | 'radial' }>, gray: boolean): PDFRef {
    const base = p.t === 'linear'
      ? { ShadingType: 2, Coords: [p.x0, p.y0, p.x1, p.y1] }
      : { ShadingType: 3, Coords: [p.cx, p.cy, 0, p.cx, p.cy, p.r] };
    return this.ctx.register(this.ctx.obj({ ...base, ColorSpace: gray ? 'DeviceGray' : 'DeviceRGB', Function: this.fnFor(p.stops, gray), Extend: [true, true] }));
  }

  private async image(img: ImgRef, o: PdfPageOpts): Promise<PDFRef> {
    let r = this.imgRefs.get(img.key);
    if (!r) {
      const { bytes, png } = await o.imageBytes(img);
      const em = png ? await this.doc.embedPng(bytes) : await this.doc.embedJpg(bytes);
      r = em.ref;
      this.imgRefs.set(img.key, r);
    }
    return r;
  }

  private form(ops: string, res: Res, bbox: number[], group?: boolean, gray?: boolean): PDFRef {
    const dict: Record<string, any> = { Type: 'XObject', Subtype: 'Form', BBox: bbox, Resources: this.resDict(res) };
    if (group) dict.Group = this.ctx.obj({ Type: 'Group', S: 'Transparency', CS: gray ? 'DeviceGray' : 'DeviceRGB', I: false, K: false });
    return this.ctx.register(this.ctx.flateStream(ops, dict));
  }

  private patternTile(p: Extract<Paint, { t: 'pattern' }>): PDFRef {
    const key = `${p.def.size}|${p.c1}|${p.c2}|${JSON.stringify(p.def.paths)}`;
    let r = this.tileRefs.get(key);
    if (!r) {
      const res: Res = { ExtGState: new Map(), XObject: new Map(), Shading: new Map() };
      const ops: string[] = [];
      const fillC = (c: string) => {
        const k = parseColor(c);
        if (k.a < 1) ops.push(`/${this.alphaGs(res, k.a, 1)} gs`);
        ops.push(`${n(k.r)} ${n(k.g)} ${n(k.b)} rg`);
      };
      ops.push('q');
      fillC(p.c2);
      ops.push(`0 0 ${p.def.size} ${p.def.size} re f Q`);
      for (const it of p.def.paths) {
        const segs = parsePath(it.d);
        ops.push('q');
        if (it.fill) {
          fillC(it.fill === 'c1' ? p.c1 : p.c2);
          ops.push(segsToPdf(segs), 'f');
        }
        if (it.stroke) {
          const k = parseColor(it.stroke === 'c1' ? p.c1 : p.c2);
          ops.push(`${n(k.r)} ${n(k.g)} ${n(k.b)} RG ${n(it.w ?? 1)} w`, segsToPdf(segs), 'S');
        }
        ops.push('Q');
      }
      r = this.form(ops.join('\n'), res, [0, 0, p.def.size, p.def.size]);
      this.tileRefs.set(key, r);
    }
    return r;
  }

  /** Fill the current path (already clipped by caller when needed) with a non-solid paint. */
  private async fillPaint(ops: string[], res: Res, p: Paint, segs: Seg[], rule: string, o: PdfPageOpts) {
    const bb = segsBBox(segs) ?? { x: 0, y: 0, w: 0, h: 0 };
    ops.push('q', segsToPdf(segs), rule === 'evenodd' ? 'W* n' : 'W n');
    switch (p.t) {
      case 'linear':
      case 'radial': {
        const sh = `S${++this.uid}`;
        res.Shading.set(sh, this.shading(p, false));
        if (p.stops.some((s) => parseColor(s.c).a < 1)) {
          // soft mask = gray shading of the stop alphas
          const mres: Res = { ExtGState: new Map(), XObject: new Map(), Shading: new Map() };
          const gsh = `S${++this.uid}`;
          mres.Shading.set(gsh, this.shading(p, true));
          const bbox = [bb.x - 1, bb.y - 1, bb.x + bb.w + 1, bb.y + bb.h + 1];
          const formRef = this.form(`/${gsh} sh`, mres, bbox, true, true);
          const smRef = this.ctx.register(this.ctx.obj({ Type: 'ExtGState', SMask: this.ctx.obj({ Type: 'Mask', S: 'Luminosity', G: formRef }) }));
          const name = `M${++this.uid}`;
          res.ExtGState.set(name, smRef);
          ops.push(`/${name} gs`);
        }
        ops.push(`/${sh} sh`);
        break;
      }
      case 'pattern': {
        const ref = this.patternTile(p);
        const name = `T${[...this.tileRefs.values()].indexOf(ref)}`;
        res.XObject.set(name, ref);
        const k = p.size / p.def.size;
        const x0 = Math.floor(bb.x / p.size), y0 = Math.floor(bb.y / p.size);
        const x1 = Math.ceil((bb.x + bb.w) / p.size), y1 = Math.ceil((bb.y + bb.h) / p.size);
        const count = (x1 - x0) * (y1 - y0);
        if (count > 60000) {
          const c = parseColor(p.c1);
          ops.push(`${n(c.r)} ${n(c.g)} ${n(c.b)} rg ${n(bb.x)} ${n(bb.y)} ${n(bb.w)} ${n(bb.h)} re f`);
          o.onRaster?.('pattern too dense: solid colour');
        } else
          for (let ty = y0; ty < y1; ty++)
            for (let tx = x0; tx < x1; tx++) ops.push(`q ${n(k)} 0 0 ${n(k)} ${n(tx * p.size)} ${n(ty * p.size)} cm /${name} Do Q`);
        break;
      }
      case 'image': {
        const ref = await this.image(p.img, o);
        const name = `I${[...this.imgRefs.values()].indexOf(ref)}`;
        res.XObject.set(name, ref);
        const draw = (x: number, y: number) => ops.push(`q ${n(p.w)} 0 0 ${n(-p.h)} ${n(x)} ${n(y + p.h)} cm /${name} Do Q`);
        if (!p.tile) draw(p.x, p.y);
        else {
          const x0 = Math.floor((bb.x - p.x) / p.w), y0 = Math.floor((bb.y - p.y) / p.h);
          const x1 = Math.ceil((bb.x + bb.w - p.x) / p.w), y1 = Math.ceil((bb.y + bb.h - p.y) / p.h);
          for (let ty = y0; ty < Math.min(y1, y0 + 400); ty++) for (let tx = x0; tx < Math.min(x1, x0 + 400); tx++) draw(p.x + tx * p.w, p.y + ty * p.h);
        }
        break;
      }
      case 'solid':
        break;
    }
    ops.push('Q');
  }

  private async emit(nodes: Node[], ops: string[], res: Res, o: PdfPageOpts, sc: Scene): Promise<void> {
    for (const nd of nodes) {
      switch (nd.k) {
        case 'group': {
          ops.push('q');
          if (nd.clip?.length) ops.push(segsToPdf(nd.clip), 'W n');
          if ((nd.opacity !== undefined && nd.opacity < 1) || nd.blend) {
            const sub: string[] = [];
            const sres: Res = { ExtGState: new Map(), XObject: new Map(), Shading: new Map() };
            await this.emit(nd.children, sub, sres, o, sc);
            const m = sc.bleed + o.boxes.slug;
            const fref = this.form(sub.join('\n'), sres, [-m, -m, sc.w + m, sc.h + m], true);
            const fname = `F${++this.uid}`;
            res.XObject.set(fname, fref);
            const a = nd.opacity ?? 1;
            const g = this.gs(res, `g${n(a)}_${nd.blend ?? 'n'}`, { ca: a, CA: a, ...(nd.blend && BLEND[nd.blend] ? { BM: BLEND[nd.blend] } : {}) });
            ops.push(`/${g} gs /${fname} Do`);
          } else await this.emit(nd.children, ops, res, o, sc);
          ops.push('Q');
          break;
        }
        case 'path': {
          if (!nd.segs.length) break;
          ops.push('q', mat(nd.m));
          const alpha = nd.alpha ?? 1;
          const rule = nd.rule ?? 'nonzero';
          if (nd.fill) {
            if (nd.fill.t === 'solid') {
              const c = parseColor(nd.fill.c);
              if (c.a * alpha > 0) {
                if (c.a * alpha < 1) ops.push(`/${this.alphaGs(res, c.a * alpha, 1)} gs`);
                ops.push(`${n(c.r)} ${n(c.g)} ${n(c.b)} rg`, segsToPdf(nd.segs), rule === 'evenodd' ? 'f*' : 'f');
              }
            } else {
              if (alpha < 1) ops.push(`/${this.alphaGs(res, alpha, alpha)} gs`);
              await this.fillPaint(ops, res, nd.fill, nd.segs, rule, o);
            }
          }
          if (nd.stroke && nd.stroke.w > 0) {
            const s = nd.stroke;
            const c = parseColor(s.c);
            if (c.a * alpha > 0) {
              ops.push(`/${this.alphaGs(res, 1, c.a * alpha)} gs`);
              ops.push(`${n(c.r)} ${n(c.g)} ${n(c.b)} RG ${n(s.w)} w ${s.cap === 'round' ? 1 : s.cap === 'square' ? 2 : 0} J ${s.join === 'round' ? 1 : s.join === 'bevel' ? 2 : 0} j`);
              ops.push(s.dash?.length ? `[${s.dash.map(n).join(' ')}] 0 d` : '[] 0 d');
              ops.push(segsToPdf(nd.segs), 'S');
            }
          }
          ops.push('Q');
          break;
        }
        case 'image': {
          const ref = await this.image(nd.img, o);
          const name = `I${[...this.imgRefs.values()].indexOf(ref)}`;
          res.XObject.set(name, ref);
          ops.push('q', mat(mul(nd.m, [nd.w, 0, 0, -nd.h, 0, nd.h])), `/${name} Do`, 'Q');
          break;
        }
        case 'blur':
        case 'text':
        case 'svg': {
          if (!o.rasterize) {
            o.onRaster?.(`${nd.k} skipped (no canvas)`);
            break;
          }
          const r = await o.rasterize([nd]);
          o.onRaster?.(nd.k);
          if (!r) break;
          const em = await this.doc.embedPng(r.bytes);
          const name = `R${++this.uid}`;
          res.XObject.set(name, em.ref);
          ops.push('q', mat([r.w, 0, 0, -r.h, r.x, r.y + r.h]), `/${name} Do`, 'Q');
          break;
        }
      }
      await o.tick?.();
    }
  }

  /** Add one page for a scene. */
  async addScene(sc: Scene, o: PdfPageOpts): Promise<void> {
    const { PDFName, PDFString } = this.lib;
    const k = o.ptPerPx;
    const b = o.boxes;
    const Wpt = b.media.w * k, Hpt = b.media.h * k;
    const page = this.doc.addPage([Wpt, Hpt]);
    const mx = -b.media.x, my = -b.media.y;
    const res: Res = { ExtGState: new Map(), XObject: new Map(), Shading: new Map() };
    const ops: string[] = [`${n(k)} 0 0 ${n(-k)} ${n(mx * k)} ${n(Hpt - my * k)} cm`];
    // clip to the bleed box (or the page)
    ops.push('q', segsToPdf(rectSegs(b.bleedBox.x, b.bleedBox.y, b.bleedBox.w, b.bleedBox.h)), 'W n');
    await this.emit(sc.nodes, ops, res, o, sc);
    ops.push('Q');
    if (o.cropMarks) {
      ops.push('q 0 0 0 RG', `${n(0.25 / k)} w 0 J`);
      for (const [x1, y1, x2, y2] of cropMarkLines(b, o.dpi)) ops.push(`${n(x1)} ${n(y1)} m ${n(x2)} ${n(y2)} l S`);
      ops.push('Q');
    }
    const content = this.ctx.register(this.ctx.flateStream(ops.join('\n')));
    page.node.set(PDFName.of('Contents'), content);
    page.node.set(PDFName.of('Resources'), this.resDict(res));
    const toPt = (x: number, y: number, w: number, h: number) => [(x + mx) * k, Hpt - (y + my + h) * k, (x + mx + w) * k, Hpt - (y + my) * k];
    if (b.bleed || b.slug) {
      page.node.set(PDFName.of('TrimBox'), this.ctx.obj(toPt(0, 0, b.trim.w, b.trim.h)));
      page.node.set(PDFName.of('BleedBox'), this.ctx.obj(toPt(b.bleedBox.x, b.bleedBox.y, b.bleedBox.w, b.bleedBox.h)));
    }
    for (const l of sc.links) {
      // links come from the document: only web and mail links become PDF actions (no javascript:, file:, etc.)
      if (!/^(https?:\/\/|mailto:)/i.test(l.url)) continue;
      const annot = this.ctx.register(
        this.ctx.obj({
          Type: 'Annot',
          Subtype: 'Link',
          Rect: toPt(l.x, l.y, l.w, l.h),
          Border: [0, 0, 0],
          A: this.ctx.obj({ Type: 'Action', S: 'URI', URI: PDFString.of(l.url) }),
        }),
      );
      page.node.addAnnot(annot);
    }
  }

  async save(): Promise<Uint8Array> {
    return this.doc.save({ useObjectStreams: true });
  }
}
