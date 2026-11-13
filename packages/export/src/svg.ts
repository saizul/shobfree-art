/** Scene -> standalone SVG document (text already outlined; images embedded as data URLs). */
import { svgColor } from './color';
import { segsToSvg, segsBBox, isIdentity, type M } from './geom';
import type { ImgRef, Node, Paint, Scene, StrokeSpec } from './scene';
import { rasterizeNodes } from './canvas';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const f = (v: number) => String(Math.round(v * 1000) / 1000);
const mat = (m: M) => (isIdentity(m) ? '' : ` transform="matrix(${m.map(f).join(' ')})"`);

async function blobToDataUrl(b: Blob): Promise<string> {
  const buf = new Uint8Array(await b.arrayBuffer());
  let s = '';
  for (let i = 0; i < buf.length; i += 0x8000) s += String.fromCharCode(...buf.subarray(i, i + 0x8000));
  return `data:${b.type || 'application/octet-stream'};base64,${btoa(s)}`;
}

export interface SvgOptions {
  /** called when a node had to be rasterised */
  onRaster?: (what: string) => void;
  tick?: () => Promise<void>;
}

export async function sceneToSvg(sc: Scene, o: SvgOptions = {}): Promise<string> {
  let uid = 0;
  const id = (p: string) => `${p}${++uid}`;
  const defs: string[] = [];
  const imgIds = new Map<string, string>();
  const imgDefs = async (img: ImgRef, w: number, h: number): Promise<string> => {
    let i = imgIds.get(img.key);
    if (!i) {
      i = id('img');
      imgIds.set(img.key, i);
      const url = await blobToDataUrl(await img.blob());
      defs.push(`<image id="${i}" width="${f(img.pw)}" height="${f(img.ph)}" preserveAspectRatio="none" href="${url}"/>`);
    }
    // draw the natural-size image scaled into w×h
    return `<use href="#${i}" transform="scale(${f(w / img.pw)} ${f(h / img.ph)})"/>`;
  };

  const stopsSvg = (stops: { o: number; c: string }[]) =>
    stops.map((s) => {
      const c = svgColor(s.c);
      return `<stop offset="${f(s.o)}" stop-color="${c.hex}"${c.a < 1 ? ` stop-opacity="${f(c.a)}"` : ''}/>`;
    }).join('');

  const paintAttr = async (p: Paint, attr: 'fill'): Promise<string> => {
    switch (p.t) {
      case 'solid': {
        const c = svgColor(p.c);
        return ` ${attr}="${c.hex}"${c.a < 1 ? ` ${attr}-opacity="${f(c.a)}"` : ''}`;
      }
      case 'linear': {
        const g = id('lg');
        defs.push(`<linearGradient id="${g}" gradientUnits="userSpaceOnUse" x1="${f(p.x0)}" y1="${f(p.y0)}" x2="${f(p.x1)}" y2="${f(p.y1)}">${stopsSvg(p.stops)}</linearGradient>`);
        return ` ${attr}="url(#${g})"`;
      }
      case 'radial': {
        const g = id('rg');
        defs.push(`<radialGradient id="${g}" gradientUnits="userSpaceOnUse" cx="${f(p.cx)}" cy="${f(p.cy)}" r="${f(p.r)}">${stopsSvg(p.stops)}</radialGradient>`);
        return ` ${attr}="url(#${g})"`;
      }
      case 'pattern': {
        const g = id('pt');
        const k = p.size / p.def.size;
        const col = (x: 'c1' | 'c2') => svgColor(x === 'c1' ? p.c1 : p.c2);
        const bg = col('c2');
        let inner = `<rect width="${p.def.size}" height="${p.def.size}" fill="${bg.hex}"${bg.a < 1 ? ` fill-opacity="${f(bg.a)}"` : ''}/>`;
        for (const it of p.def.paths) {
          const fc = it.fill ? col(it.fill) : undefined;
          const sc2 = it.stroke ? col(it.stroke) : undefined;
          inner += `<path d="${it.d}" fill="${fc ? fc.hex : 'none'}"${fc && fc.a < 1 ? ` fill-opacity="${f(fc.a)}"` : ''}${sc2 ? ` stroke="${sc2.hex}" stroke-width="${it.w ?? 1}"` : ''}/>`;
        }
        defs.push(`<pattern id="${g}" patternUnits="userSpaceOnUse" width="${f(p.size)}" height="${f(p.size)}"><g transform="scale(${f(k)})">${inner}</g></pattern>`);
        return ` ${attr}="url(#${g})"`;
      }
      case 'image': {
        const g = id('ip');
        const use = await imgDefs(p.img, p.w, p.h);
        if (p.tile) defs.push(`<pattern id="${g}" patternUnits="userSpaceOnUse" x="${f(p.x)}" y="${f(p.y)}" width="${f(p.w)}" height="${f(p.h)}">${use}</pattern>`);
        else defs.push(`<pattern id="${g}" patternUnits="userSpaceOnUse" x="${f(p.x)}" y="${f(p.y)}" width="${f(Math.max(p.w, 1e6))}" height="${f(Math.max(p.h, 1e6))}">${use}</pattern>`);
        return ` ${attr}="url(#${g})"`;
      }
    }
  };
  // cap/join come from the document (share links, project files): only known keywords reach the markup.
  const CAPS = new Set(['round', 'square']);
  const JOINS = new Set(['round', 'bevel']);
  const strokeAttr = (s: StrokeSpec) => {
    const c = svgColor(s.c);
    return ` stroke="${c.hex}"${c.a < 1 ? ` stroke-opacity="${f(c.a)}"` : ''} stroke-width="${f(s.w)}"${s.cap && CAPS.has(s.cap) ? ` stroke-linecap="${s.cap}"` : ''}${s.join && JOINS.has(s.join) ? ` stroke-linejoin="${s.join}"` : ''}${s.dash?.length ? ` stroke-dasharray="${s.dash.map(f).join(' ')}"` : ''}`;
  };

  const emit = async (n: Node): Promise<string> => {
    switch (n.k) {
      case 'group': {
        let attrs = '';
        if (n.clip) {
          const c = id('cp');
          defs.push(`<clipPath id="${c}"><path d="${segsToSvg(n.clip)}"/></clipPath>`);
          attrs += ` clip-path="url(#${c})"`;
        }
        if (n.opacity !== undefined && n.opacity < 1) attrs += ` opacity="${f(n.opacity)}"`;
        if (n.blend) attrs += ` style="mix-blend-mode:${n.blend}"`;
        const parts: string[] = [];
        for (const c of n.children) parts.push(await emit(c));
        // an opacity/blend group needs its clip applied inside so the layer stays isolated
        return `<g${attrs}>${parts.join('')}</g>`;
      }
      case 'path': {
        if (!n.segs.length) return '';
        const fill = n.fill ? await paintAttr(n.fill, 'fill') : ' fill="none"';
        const stroke = n.stroke ? strokeAttr(n.stroke) : '';
        // a path that both fills and strokes is only emitted for synthetic bold (same colour)
        return `<path${mat(n.m)} d="${segsToSvg(n.segs)}"${fill}${stroke}${n.rule === 'evenodd' ? ' fill-rule="evenodd"' : ''}${n.alpha !== undefined ? ` opacity="${f(n.alpha)}"` : ''}/>`;
      }
      case 'image': {
        const use = await imgDefs(n.img, n.w, n.h);
        return `<g${mat(n.m)}>${use}</g>`;
      }
      case 'blur': {
        if (!n.segs.length) return '';
        const c = svgColor(n.c);
        const fl = id('sh');
        const sd = n.blur / 2; // canvas shadowBlur = 2 × gaussian sigma
        defs.push(
          `<filter id="${fl}" x="-50%" y="-50%" width="200%" height="200%" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="${f(sd)}"/></filter>`,
        );
        const shape = n.strokeW
          ? ` fill="none" stroke="${c.hex}" stroke-width="${f(n.strokeW)}" stroke-linejoin="round" stroke-linecap="round"`
          : ` fill="${c.hex}"`;
        return `<path d="${segsToSvg(n.segs)}"${shape}${c.a < 1 ? ` opacity="${f(c.a)}"` : ''} transform="translate(${f(n.dx)} ${f(n.dy)})"${sd > 0 ? ` filter="url(#${fl})"` : ''}/>`;
      }
      case 'svg':
        return `<g${mat(n.m)}><svg width="${f(n.w)}" height="${f(n.h)}" viewBox="0 0 ${f(n.w)} ${f(n.h)}" overflow="visible">${n.body}</svg></g>`;
      case 'text': {
        // native text is rasterised (textAs:'raster')
        const r = await rasterizeNodes([n], sc);
        if (!r) return '';
        o.onRaster?.('text');
        const url = await blobToDataUrl(r.blob);
        return `<image x="${f(r.x)}" y="${f(r.y)}" width="${f(r.w)}" height="${f(r.h)}" preserveAspectRatio="none" href="${url}"/>`;
      }
    }
  };

  const body: string[] = [];
  for (const n of sc.nodes) {
    body.push(await emit(n));
    await o.tick?.();
  }
  const b = sc.bleed;
  const W = sc.w + 2 * b, H = sc.h + 2 * b;
  void segsBBox;
  return (
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${f(W)}" height="${f(H)}" viewBox="${f(-b)} ${f(-b)} ${f(W)} ${f(H)}">` +
    (defs.length ? `<defs>${defs.join('')}</defs>` : '') +
    body.join('') +
    `</svg>`
  );
}

export { esc };
