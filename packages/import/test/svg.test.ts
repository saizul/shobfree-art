import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { validateDoc, walk, type GroupObj, type ImageObj, type Obj, type ShapeObj, type TextObj } from '@art/schema';
import { importSvg } from '../src/svg';
import { parsePathD, segsBounds } from '../src/geom';
import { parseXml } from '../src/xml';
import type { FontInfo } from '../src/types';

const manifest = JSON.parse(readFileSync(new URL('../../../data/fonts.manifest.json', import.meta.url), 'utf8')) as { families: FontInfo[] };
const fonts = manifest.families;
const all = (objs: Obj[]) => [...walk(objs)];
const PNG1 =
  'iVBORw0KGgoAAAANSUhEUgAAAAIAAAABCAIAAAB7QOjdAAAAD0lEQVR4nGP4z8DAwPAfAAcAAf9+CLHQAAAAAElFTkSuQmCC';

describe('xml', () => {
  it('parses attributes, entities, CDATA and never expands custom entities', () => {
    const x = parseXml('<?xml version="1.0"?><!DOCTYPE svg [<!ENTITY boom "BOOM">]><svg a="1 &amp; 2"><t>x &lt; y &#65;&boom;</t><![CDATA[<raw>]]></svg>');
    expect(x.name).toBe('svg');
    expect(x.attrs.a).toBe('1 & 2');
    expect(x.children[0]!.text).toBe('x < y A&boom;');
    expect(x.text).toBe('<raw>');
  });
});

describe('path geometry', () => {
  it('normalises relative commands, arcs, S/T and implicit linetos', () => {
    const s = parsePathD('m10 10 h20 v20 l-5 5 5 5z M0 0 a10 10 0 0 1 20 0 Q30 10 40 0 T60 0 C70 0 70 10 80 10 S90 20 100 10');
    expect(s.every((x) => ['M', 'L', 'C', 'Z'].includes(x.c))).toBe(true);
    const bb = segsBounds(s)!;
    expect(bb.x).toBeCloseTo(0, 3);
    expect(bb.y).toBeCloseTo(-10, 1); // top of the arc
    expect(bb.x + bb.w).toBeCloseTo(100, 3);
  });
  it('reads compact arc flags', () => {
    const s = parsePathD('M0 0a5 5 0 1110 0');
    expect(s[s.length - 1]).toMatchObject({ x: 10, y: 0 });
  });
});

describe('svg import', () => {
  it('page size from width/height and viewBox, background lifted', () => {
    const r = importSvg('<svg xmlns="http://www.w3.org/2000/svg" width="800" height="400" viewBox="0 0 400 200"><rect width="400" height="200" fill="#ff0000"/><rect x="10" y="20" width="30" height="40" fill="blue"/></svg>', { fonts });
    expect(r.doc.size).toMatchObject({ w: 800, h: 400 });
    expect(validateDoc(r.doc)).toEqual([]);
    const p = r.doc.pages[0]!;
    expect(p.bg).toEqual({ t: 'solid', c: '#ff0000' });
    expect(p.objects).toHaveLength(1);
    expect(p.objects[0]).toMatchObject({ type: 'shape', shape: 'rect', x: 20, y: 40, w: 60, h: 80, fill: { t: 'solid', c: '#0000ff' } });
  });

  it('flattens transforms (rotation keeps a native shape, skew becomes a path) and scales strokes', () => {
    const r = importSvg(
      `<svg xmlns="http://www.w3.org/2000/svg" width="500" height="500">
        <g transform="translate(100 100)"><rect width="100" height="50" rx="10" fill="#00ff00" stroke="#000" stroke-width="2" transform="rotate(30 50 25) scale(1)"/></g>
        <ellipse cx="300" cy="300" rx="50" ry="20" fill="red" transform="skewX(20)"/>
        <circle cx="50" cy="400" r="20" fill="none" stroke="purple" stroke-width="4" transform="scale(2)"/>
      </svg>`,
      { fonts },
    );
    expect(validateDoc(r.doc)).toEqual([]);
    const [rect, ell, circ] = r.doc.pages[0]!.objects as ShapeObj[];
    expect(rect).toMatchObject({ shape: 'rect', w: 100, h: 50, rot: 30, radius: 10 });
    expect(rect!.x + rect!.w / 2).toBeCloseTo(150, 2);
    expect(rect!.y + rect!.h / 2).toBeCloseTo(125, 2);
    expect(ell!.shape).toBe('path');
    expect(circ).toMatchObject({ shape: 'ellipse', w: 80, h: 80, fill: { t: 'none' }, stroke: { c: '#800080', w: 8 } });
  });

  it('linear and radial gradients (bbox units, href chains, stop opacity)', () => {
    const r = importSvg(
      `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="400" height="200">
        <defs>
          <linearGradient id="base"><stop offset="0" stop-color="#ff0000"/><stop offset="100%" stop-color="#0000ff" stop-opacity=".5"/></linearGradient>
          <linearGradient id="v" xlink:href="#base" x1="0" y1="0" x2="0" y2="1"/>
          <radialGradient id="r" cx="0.5" cy="0.5" r="0.5"><stop offset="0" style="stop-color:white"/><stop offset="1" style="stop-color:black"/></radialGradient>
        </defs>
        <rect x="10" y="10" width="100" height="100" fill="url(#base)"/>
        <rect x="150" y="10" width="100" height="100" fill="url(#v)"/>
        <path d="M300 10h80v80h-80z" fill="url(#r)"/>
      </svg>`,
      { fonts },
    );
    const [h, v, rad] = r.doc.pages[0]!.objects as ShapeObj[];
    expect(h!.fill).toMatchObject({ t: 'linear', angle: 90 });
    expect((h!.fill as any).stops).toEqual([{ o: 0, c: '#ff0000' }, { o: 1, c: '#0000ff80' }]);
    expect(v!.fill).toMatchObject({ t: 'linear', angle: 180 });
    expect(rad!.fill).toMatchObject({ t: 'radial', cx: 0.5, cy: 0.5, r: 0.5 });
  });

  it('text and tspans → text boxes with mapped fonts, multi-line paragraphs, anchors', () => {
    const r = importSvg(
      `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400">
        <style>.big { font: bold 40px 'Montserrat', sans-serif; fill: #112233 }</style>
        <text class="big" x="300" y="80" text-anchor="middle">Hello <tspan fill="#ff0000" font-style="italic">world</tspan></text>
        <text x="20" y="200" font-family="Arial" font-size="20"><tspan x="20" y="200">Line one</tspan><tspan x="20" y="224">Line two</tspan></text>
        <text x="20" y="300" font-family="SomeUnknownFont" font-size="18" letter-spacing="1.8">ক্ষ ত্র শ্রী</text>
      </svg>`,
      { fonts },
    );
    expect(validateDoc(r.doc)).toEqual([]);
    const [t1, t2, t3] = r.doc.pages[0]!.objects as TextObj[];
    expect(t1).toMatchObject({ type: 'text', font: 'montserrat', size: 40, weight: 700, align: 'center', fill: { t: 'solid', c: '#112233' } });
    expect(t1!.runs).toEqual([{ text: 'Hello ' }, { text: 'world', italic: true, fill: '#ff0000' }]);
    expect(t1!.x + t1!.w / 2).toBeCloseTo(300, 0);
    expect(t2!.runs.map((x) => x.text).join('')).toBe('Line one\nLine two');
    expect(t2!.lineH).toBeCloseTo(1.2, 2);
    expect(t2!.font).toBe('inter');
    expect(t3!.font).toBe('noto-sans-bengali');
    expect(t3!.letterSp).toBeCloseTo(0.1, 3);
    expect(r.fonts).toEqual(expect.arrayContaining([{ from: 'Arial', to: 'Inter' }, { from: 'SomeUnknownFont', to: 'Noto Sans Bengali' }]));
  });

  it('data: images become assets; external images are never fetched', () => {
    const r = importSvg(
      `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="200" height="200">
        <image x="0" y="0" width="100" height="100" xlink:href="data:image/png;base64,${PNG1}"/>
        <image x="100" y="0" width="100" height="100" href="https://example.com/x.png"/>
        <rect x="150" y="150" width="10" height="10"/>
      </svg>`,
      { fonts },
    );
    const objs = r.doc.pages[0]!.objects;
    const img = objs.find((o) => o.type === 'image') as ImageObj;
    expect(img).toBeTruthy();
    const a = r.doc.assets[img.asset]!;
    expect(a).toMatchObject({ mime: 'image/png', w: 2, h: 1 });
    // meet: 2×1 image in a 100×100 viewport → 100×50 centred
    expect(img).toMatchObject({ x: 0, y: 25, w: 100, h: 50 });
    expect(r.blobs[img.asset]).toBeInstanceOf(Blob);
    expect(objs.filter((o) => o.type === 'image')).toHaveLength(1);
    expect(r.notes.join(' ')).toMatch(/other websites/);
  });

  it('groups stay one level deep; single wrapper groups are unwrapped', () => {
    const r = importSvg(
      `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300"><g id="wrap"><g id="a"><rect width="10" height="10"/><g><rect x="20" width="10" height="10"/><rect x="40" width="10" height="10"/></g></g><rect y="100" width="10" height="10"/></g></svg>`,
      { fonts },
    );
    const objs = r.doc.pages[0]!.objects;
    expect(objs).toHaveLength(2);
    const g = objs[0] as GroupObj;
    expect(g.type).toBe('group');
    expect(g.children.every((c) => c.type !== 'group')).toBe(true);
    expect(g.children).toHaveLength(3);
    expect(g).toMatchObject({ x: 0, y: 0, w: 50, h: 10 });
    expect(validateDoc(r.doc)).toEqual([]);
  });

  it('use/symbol, CSS classes and currentColor', () => {
    const r = importSvg(
      `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" color="#123456">
        <style>.st0{fill:#abcdef}</style>
        <defs><symbol id="s" viewBox="0 0 10 10"><rect width="10" height="10" fill="currentColor"/></symbol><circle id="c" r="5" class="st0"/></defs>
        <use href="#s" x="10" y="10" width="20" height="20"/>
        <use href="#c" x="100" y="100"/>
      </svg>`,
      { fonts },
    );
    const [a, b] = r.doc.pages[0]!.objects as ShapeObj[];
    expect(a).toMatchObject({ shape: 'rect', x: 10, y: 10, w: 20, h: 20, fill: { c: '#123456' } });
    expect(b).toMatchObject({ shape: 'ellipse', x: 95, y: 95, w: 10, h: 10, fill: { c: '#abcdef' } });
  });

  it('clip paths: harmless page clips are ignored, real clips/masks become sanitised vector pictures', () => {
    const r = importSvg(
      `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200">
        <defs><clipPath id="page"><rect width="200" height="200"/></clipPath><clipPath id="circ"><circle cx="50" cy="50" r="30"/></clipPath></defs>
        <g clip-path="url(#page)"><rect x="10" y="10" width="20" height="20" fill="red"/><rect x="60" y="10" width="20" height="20" fill="blue"/></g>
        <g clip-path="url(#circ)" onclick="alert(1)"><rect x="0" y="0" width="100" height="100" fill="green"/><script>alert(2)</script></g>
      </svg>`,
      { fonts },
    );
    const objs = r.doc.pages[0]!.objects;
    expect(objs[0]!.type).toBe('group');
    const pic = objs[1] as ImageObj;
    expect(pic.type).toBe('image');
    expect(r.doc.assets[pic.asset]!.mime).toBe('image/svg+xml');
    expect(pic.w).toBeCloseTo(101, 0);
  });

  it('sanitised picture SVG has no scripts or handlers', async () => {
    const r = importSvg(
      `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><defs><mask id="m"><rect width="50" height="50" fill="white"/></mask></defs>
        <g mask="url(#m)" onload="x()"><rect width="100" height="100" fill="green" style="stroke:url(http://evil/x)"/><script>alert(2)</script><image href="http://evil/a.png" width="5" height="5"/></g></svg>`,
      { fonts },
    );
    const pic = r.doc.pages[0]!.objects[0] as ImageObj;
    const svg = await r.blobs[pic.asset]!.text();
    expect(svg).not.toMatch(/script|onload|evil/);
    expect(svg).toMatch(/<mask id="m">/);
  });

  it('even-odd paths are re-oriented so holes stay holes', () => {
    const r = importSvg(
      `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300"><path fill-rule="evenodd" d="M0 0H100V100H0Z M25 25H75V75H25Z"/></svg>`,
      { fonts },
    );
    const s = r.doc.pages[0]!.objects[0] as ShapeObj;
    // inner square drawn the other way round (counter-clockwise)
    expect(s.d).toBe('M0 0L100 0L100 100L0 100ZM25 75L75 75L75 25L25 25Z');
  });

  it('rejects things that are not SVG', () => {
    expect(() => importSvg('<html><body/></html>')).toThrow(/damaged|not a valid/);
    expect(() => importSvg('not xml at all <')).toThrow();
  });

  it('every object of a mixed file validates and has finite numbers', () => {
    const r = importSvg(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12 2l3 7h7l-5.5 4 2 7L12 16l-6.5 4 2-7L2 9h7z" fill="#f5a623" opacity=".8"/><polyline points="1 1 5 5 9 1" stroke="#000" fill="none" stroke-dasharray="2 1"/></svg>`,
      { fonts },
    );
    expect(r.doc.size.w).toBe(1080); // tiny icons are scaled up to a workable page
    for (const o of all(r.doc.pages[0]!.objects)) for (const k of ['x', 'y', 'w', 'h'] as const) expect(Number.isFinite(o[k])).toBe(true);
    expect(validateDoc(r.doc)).toEqual([]);
  });
});
