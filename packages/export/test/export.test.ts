import { describe, expect, it } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import type { DesignDoc, FontsManifest, IconShard, TextObj } from '@art/schema';
import { layoutText } from '@art/engine/core';
import { apply, invert, mul, parsePath, placement, rotate, segsBBox, segsToSvg, translate } from '../src/geom';
import { cropMarkLines, docDpi, extensionFor, fileNameFor, isZip, mmToPx, printBoxes, ptPerPx, safeScale, sanitizeName } from '../src/units';
import { parseColor } from '../src/color';
import { parseIconData } from '../src/icons';
import { manifestResolver, nearestWeight } from '../src/fonts';
import { TextEngine } from '../src/text';
import { exportDoc, exportPages, pageScene, extendEdgeObjects } from '../src/index';

const here = dirname(fileURLToPath(import.meta.url));
const PUB = join(here, '../../../apps/site/public');
const haveAssets = existsSync(join(PUB, 'data/fonts.json'));
const sample = JSON.parse(readFileSync(join(here, '../../schema/samples/sample-doc.json'), 'utf8')) as DesignDoc;

/** Node deps reading the generated site assets from disk. */
const nodeDeps = () => {
  const manifest = JSON.parse(readFileSync(join(PUB, 'data/fonts.json'), 'utf8')) as FontsManifest;
  return {
    fonts: manifestResolver(async () => manifest),
    fetchFont: async (url: string) => {
      const b = readFileSync(join(PUB, url));
      return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength) as ArrayBuffer;
    },
    loadIcon: async (ref: string) => {
      const [set, name] = ref.split(':') as [string, string];
      const names = JSON.parse(readFileSync(join(PUB, `icons/${set}/names.json`), 'utf8')) as { shards: string[]; names: string[][] };
      const i = names.names.findIndex((l) => l.includes(name));
      const shard = JSON.parse(readFileSync(join(PUB, `icons/${set}/${names.shards[i]}`), 'utf8')) as IconShard;
      const ix = JSON.parse(readFileSync(join(PUB, 'icons/index.json'), 'utf8'));
      const ic = shard.icons[name]!;
      return { body: ic.body, w: ic.w ?? shard.w, h: ic.h ?? shard.h, mode: ix.sets.find((s: any) => s.id === set).mode };
    },
  };
};

describe('geometry', () => {
  it('matrix inverse and placement match the engine rule (centre rotation, flips)', () => {
    const P = placement({ x: 100, y: 50, w: 200, rot: 90 }, 100);
    // box centre stays at (200, 100)
    const c = apply(P, 100, 50);
    expect(c[0]).toBeCloseTo(200);
    expect(c[1]).toBeCloseTo(100);
    // top-left corner of a 90° rotated box goes to the right side
    const tl = apply(P, 0, 0);
    expect(tl[0]).toBeCloseTo(250);
    expect(tl[1]).toBeCloseTo(0);
    const F = placement({ x: 0, y: 0, w: 10, rot: 0, flipX: true }, 10);
    expect(apply(F, 0, 0)[0]).toBeCloseTo(10);
    const m = mul(translate(5, 7), rotate(30));
    const r = apply(mul(invert(m), m), 3, 4);
    expect(r[0]).toBeCloseTo(3);
    expect(r[1]).toBeCloseTo(4);
  });

  it('parses relative, smooth, quadratic and arc commands into M/L/C/Z', () => {
    const s = parsePath('M10 10h20v20H10zm5 5l5 5q5 5 10 0t10 0c1 1 2 2 3 3s4 4 5 5');
    expect(s.every((g) => 'MLCZ'.includes(g[0]))).toBe(true);
    expect(s[0]).toEqual(['M', 10, 10]);
    expect(s[2]).toEqual(['L', 30, 30]);
    const circle = parsePath('M0 50a50 50 0 1 0 100 0a50 50 0 1 0 -100 0Z');
    const bb = segsBBox(circle)!;
    expect(bb.w).toBeCloseTo(100, 0);
    expect(bb.h).toBeCloseTo(100, 0);
    // compact arc flags "0110"
    const compact = parsePath('M0 0a5 5 0 0110 0');
    expect(compact[compact.length - 1]!.slice(-2)).toEqual([10, 0]);
    expect(segsToSvg([['M', 0.004, -0.001], ['Z']])).toBe('M0 0Z');
  });

  it('parses css colours', () => {
    expect(parseColor('#ff000080')).toEqual({ r: 1, g: 0, b: 0, a: 128 / 255 });
    expect(parseColor('rgba(0,0,0,0.25)').a).toBe(0.25);
    expect(parseColor('#abc').b).toBeCloseTo(0xcc / 255);
  });
});

describe('units, bleed and file names', () => {
  it('converts px to pt from the doc dpi', () => {
    expect(ptPerPx({ w: 1080, h: 1080, unit: 'px', dpi: 96 })).toBeCloseTo(0.75);
    expect(ptPerPx({ w: 2480, h: 3508, unit: 'mm', dpi: 300 })).toBeCloseTo(0.24);
    expect(docDpi({ w: 1, h: 1, unit: 'mm' })).toBe(300);
    expect(mmToPx(25.4, 300)).toBe(300);
  });

  it('builds print boxes: 3 mm bleed, slug for crop marks outside the bleed', () => {
    const doc = { size: { w: 2480, h: 3508, unit: 'mm' as const, dpi: 300 } };
    const b = printBoxes(doc, { format: 'pdf-print', bleed: true, cropMarks: true });
    expect(b.bleed).toBeCloseTo(35.43, 1);
    expect(b.bleedBox.w).toBeCloseTo(2480 + 2 * 35.43, 1);
    expect(b.media.w).toBeGreaterThan(b.bleedBox.w);
    const lines = cropMarkLines(b, 300);
    expect(lines).toHaveLength(8);
    for (const [x1, y1, x2, y2] of lines) {
      // every mark lies outside the bleed box and inside the media box
      const outside = (x: number, y: number) => x < -b.bleed || x > 2480 + b.bleed || y < -b.bleed || y > 3508 + b.bleed;
      expect(outside(x1, y1) && outside(x2, y2)).toBe(true);
      expect(Math.min(x1, x2)).toBeGreaterThanOrEqual(b.media.x - 0.01);
    }
    const plain = printBoxes(doc, { format: 'pdf', bleed: true, cropMarks: true });
    expect(plain.bleed).toBe(0);
    expect(plain.media).toEqual({ x: 0, y: 0, w: 2480, h: 3508 });
  });

  it('guards huge canvases', () => {
    expect(safeScale(1080, 1080, 4)).toBe(4);
    expect(safeScale(5400, 7200, 4)).toBeLessThanOrEqual(16384 / 7200);
    const s = safeScale(16000, 16000, 4);
    expect(16000 * 16000 * s * s).toBeLessThanOrEqual(268_000_000);
  });

  it('names files and keeps Bangla', () => {
    expect(sanitizeName('ঈদ মোবারক: পোস্ট/১')).toBe('ঈদ মোবারক পোস্ট ১');
    expect(sanitizeName('  ')).toBe('design');
    const doc = { name: 'Sample — Eid', pages: [{ id: 'a' }, { id: 'b' }] } as any;
    expect(fileNameFor(doc, 'png', ['a', 'b'])).toBe('Sample - Eid.zip');
    expect(fileNameFor(doc, 'png', ['a', 'b'], 1)).toBe('Sample - Eid-2.png');
    expect(fileNameFor(doc, 'pdf', ['a', 'b'])).toBe('Sample - Eid.pdf');
    expect(extensionFor('svg', 3)).toBe('zip');
    expect(isZip('pdf-print', 3)).toBe(false);
  });

  it('picks the nearest weight like the browser', () => {
    expect(nearestWeight([400, 700], 600)).toBe(700);
    expect(nearestWeight([400, 700], 500)).toBe(400);
    expect(nearestWeight([300, 500], 400)).toBe(500);
  });
});

describe('bleed', () => {
  it('grows edge rectangles and images into the bleed, leaves others alone', () => {
    const page = {
      id: 'p', bg: { t: 'solid' as const, c: '#fff' },
      objects: [
        { id: 'a', type: 'shape', shape: 'rect', x: 0, y: 900, w: 1000, h: 100, rot: 0, opacity: 1, fill: { t: 'solid', c: '#000' } },
        { id: 'b', type: 'shape', shape: 'ellipse', x: 0, y: 0, w: 100, h: 100, rot: 0, opacity: 1, fill: { t: 'solid', c: '#000' } },
        { id: 'c', type: 'image', asset: 'img', x: 500, y: 0, w: 500, h: 500, rot: 0, opacity: 1, crop: { x: 100, y: 100, w: 500, h: 500 } },
      ],
    } as any;
    const out = extendEdgeObjects(page, 1000, 1000, 10, () => ({ w: 1000, h: 1000 }));
    expect(out.objects[0]).toMatchObject({ x: -10, y: 900, w: 1020, h: 110 });
    expect(out.objects[1]).toBe(page.objects[1]);
    expect(out.objects[2]).toMatchObject({ x: 500, y: -10, w: 510, h: 510, crop: { x: 100, y: 90, w: 510, h: 510 } });
  });
});

describe('icons', () => {
  it('parses stroke icons and detects complex bodies', () => {
    const p = parseIconData({ body: '<g fill="none" stroke="currentColor" stroke-width="2"><path d="M3 3h18"/><circle cx="12" cy="12" r="4"/></g>', w: 24, h: 24, mode: 'stroke' });
    expect(p.items).toHaveLength(2);
    expect(p.items[0]!.stroke).toBe('current');
    expect(p.items[0]!.fill).toBeNull();
    expect(p.items[1]!.sw).toBe(2);
    expect(parseIconData({ body: '<defs><linearGradient id="a"/></defs><path fill="url(#a)" d="M0 0h1v1z"/>', w: 1, h: 1, mode: 'fill' }).complex).toBe(true);
  });
});

describe.skipIf(!haveAssets)('HarfBuzz text (real fonts)', () => {
  it('shapes Bangla conjuncts with no tofu, no dotted circle and fewer glyphs than code points', async () => {
    const d = nodeDeps();
    const te = new TextEngine(d.fonts, d.fetchFont, undefined, undefined, false);
    for (const font of ['noto-sans-bengali', 'hind-siliguri']) {
      const st = { font, size: 100, weight: 400, italic: false, underline: false, strike: false, letterSp: 0 };
      await te.prepareStyle(st, 'x');
      for (const w of ['ক্ষ', 'ত্র', 'শ্রী', 'দ্ব্য', 'ঙ্গ', 'কর্ম্ম']) {
        const r = te.shape(w, st);
        expect(r.tofu, `${font} ${w}`).toBe(false);
        expect(r.segs.length).toBeGreaterThan(4);
        expect(r.advance).toBeGreaterThan(20);
      }
      // ক্ষ (3 code points) must become a single conjunct glyph cluster: narrower than ক + ষ side by side
      const k = te.shape('ক্ষ', st).advance;
      const sep = te.shape('ক', st).advance + te.shape('ষ', st).advance;
      expect(k).toBeLessThan(sep);
    }
  });

  it('wraps with the engine rule using HarfBuzz advances (mixed Bangla + Latin)', async () => {
    const d = nodeDeps();
    const te = new TextEngine(d.fonts, d.fetchFont, undefined, undefined, false);
    const t = sample.pages[0]!.objects[3] as TextObj;
    await te.prepare(t);
    const L = layoutText(t, te.measurer);
    expect(L.lines.length).toBeGreaterThanOrEqual(2);
    for (const ln of L.lines) expect(ln.w).toBeLessThanOrEqual(t.w + 0.5);
    // Latin falls back from noto-sans-bengali's own latin subset (no tofu)
    expect(te.shape('Eid Mubarak', L.lines.at(-1)!.segs[0]!.st).tofu).toBe(false);
  });

  it('exports the sample doc to SVG with outlined text and inlined icon', async () => {
    const svgBlob = await exportDoc(sample, { format: 'svg', scale: 1, pages: [] }, nodeDeps());
    const svg = await svgBlob.text();
    expect(svgBlob.type).toBe('image/svg+xml');
    expect(svg).toMatch(/^<\?xml/);
    expect(svg).not.toMatch(/<text\b/);
    expect(svg).toContain('linearGradient');
    expect(svg).toContain('feGaussianBlur'); // text shadow
    expect((svg.match(/<path/g) ?? []).length).toBeGreaterThanOrEqual(8);
    expect(svg).not.toMatch(/\/Users\//);
  });

  it('untrusted stroke cap/join and links cannot inject markup or script links (security)', async () => {
    const evil = JSON.parse(JSON.stringify(sample)) as DesignDoc;
    const objs = evil.pages[0]!.objects as any[];
    objs.push({ id: 'lineevil0001', type: 'shape', shape: 'line', x: 10, y: 10, w: 200, h: 0, rot: 0, opacity: 1, fill: { t: 'none' },
      stroke: { c: '#000000', w: 4, cap: 'round"/><script>alert(1)</script><x a="', join: 'bevel" onload="alert(1)' } });
    objs.push({ id: 'linkevil0001', type: 'shape', shape: 'rect', x: 10, y: 10, w: 50, h: 50, rot: 0, opacity: 1, fill: { t: 'solid', c: '#ff0000' }, link: 'javascript:alert(1)' });
    objs.push({ id: 'linkgood0001', type: 'shape', shape: 'rect', x: 80, y: 10, w: 50, h: 50, rot: 0, opacity: 1, fill: { t: 'solid', c: '#00ff00' }, link: 'https://art.shobfree.com/' });
    const svg = await (await exportDoc(evil, { format: 'svg', scale: 1, pages: [] }, nodeDeps())).text();
    expect(svg).not.toContain('<script');
    expect(svg).not.toContain('onload');
    const { PDFDocument, PDFName } = await import('pdf-lib');
    const d = await PDFDocument.load(await (await exportDoc(evil, { format: 'pdf', scale: 1, pages: [] }, nodeDeps())).arrayBuffer());
    const annots = (d.getPage(0).node.lookup(PDFName.of('Annots')) as any)?.asArray() ?? [];
    const uri = (r: any): string => {
      const u: any = (d.context.lookup(r) as any).lookup(PDFName.of('A')).lookup(PDFName.of('URI'));
      return u.decodeText ? u.decodeText() : String(u);
    };
    const uris: string[] = annots.map(uri);
    expect(uris.some((u: string) => u.includes('https://art.shobfree.com/'))).toBe(true);
    expect(uris.some((u: string) => /javascript/i.test(u))).toBe(false);
  });

  it('exports PDF and print PDF with correct page boxes', async () => {
    const { PDFDocument, PDFName } = await import('pdf-lib');
    const pdf = await exportDoc(sample, { format: 'pdf', scale: 1, pages: [] }, nodeDeps());
    const d1 = await PDFDocument.load(await pdf.arrayBuffer());
    expect(d1.getPageCount()).toBe(1);
    expect(d1.getPage(0).getSize().width).toBeCloseTo(810); // 1080 px @96dpi
    const print = await exportDoc(sample, { format: 'pdf-print', scale: 1, pages: [], bleed: true, cropMarks: true }, nodeDeps());
    const d2 = await PDFDocument.load(await print.arrayBuffer());
    const pg = d2.getPage(0);
    const trim = pg.node.lookup(PDFName.of('TrimBox')) as any;
    expect(trim).toBeTruthy();
    const bleedPt = (3 / 25.4) * 72;
    expect(pg.getSize().width).toBeGreaterThan(810 + 2 * bleedPt);
    const tb = trim.asArray().map((x: any) => x.asNumber());
    expect(tb[2] - tb[0]).toBeCloseTo(810, 1);
  });

  it('builds a scene per page and multi-page SVG returns a zip', async () => {
    const two: DesignDoc = { ...sample, pages: [sample.pages[0]!, { ...sample.pages[0]!, id: 'page2' }] };
    const sc = await pageScene(two, 'page2', {}, nodeDeps());
    expect(sc.nodes.length).toBeGreaterThan(4);
    const files = await exportPages(two, { format: 'svg', scale: 1, pages: ['page2', sample.pages[0]!.id] }, nodeDeps());
    expect(files.map((f) => f.name)).toEqual(['Sample - Eid greeting-2.svg', 'Sample - Eid greeting-1.svg']);
    const zip = await exportDoc(two, { format: 'svg', scale: 1, pages: [] }, nodeDeps());
    expect(zip.type).toBe('application/zip');
    const { unzipSync } = await import('fflate');
    expect(Object.keys(unzipSync(new Uint8Array(await zip.arrayBuffer())))).toHaveLength(2);
  });
});
