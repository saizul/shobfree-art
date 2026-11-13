import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { validateDoc, type GroupObj, type ImageObj, type ShapeObj, type TextObj } from '@art/schema';
import { importPptx } from '../src/pptx';
import { detectKind, importFile } from '../src/index';
import type { FontInfo } from '../src/types';
import { buildPptx, sampleSlides } from './pptx-fixture';

const fonts = (JSON.parse(readFileSync(new URL('../../../data/fonts.manifest.json', import.meta.url), 'utf8')) as { families: FontInfo[] }).families;
const PX = 1 / 9525;
const near = (a: number, b: number, e = 0.6) => Math.abs(a - b) <= e;

describe('pptx import', async () => {
  const bytes = await buildPptx(sampleSlides());
  const r = await importPptx(bytes, { fonts, name: 'plan.pptx' });
  const [s1, s2] = r.doc.pages;

  it('slide size, one page per slide, notes, valid doc', () => {
    expect(r.kind).toBe('pptx');
    expect(r.doc.size).toMatchObject({ w: 1280, h: 720 });
    expect(r.doc.pages).toHaveLength(2);
    expect(s1!.notes).toBe('Say hello first');
    expect(validateDoc(r.doc)).toEqual([]);
  });

  it('master decorations are drawn, master prompts are not', () => {
    const bar = s1!.objects[0] as ShapeObj;
    expect(bar).toMatchObject({ type: 'shape', shape: 'rect', fill: { t: 'solid', c: '#0a57d6' } });
    expect(near(bar.y, 6604000 * PX)).toBe(true);
    const texts = s1!.objects.filter((o) => o.type === 'text') as TextObj[];
    expect(texts.some((t) => t.runs.some((x) => x.text.includes('Master')))).toBe(false);
  });

  it('placeholders inherit position and master text styles (theme fonts and colours)', () => {
    const texts = s1!.objects.filter((o) => o.type === 'text') as TextObj[];
    const title = texts.find((t) => t.runs[0]!.text === 'Quarterly plan')!;
    expect(title).toMatchObject({ font: 'montserrat', weight: 700, vAlign: 'middle', fill: { t: 'solid', c: '#1f2937' } });
    expect(title.size).toBeCloseTo(44 * 96 / 72, 1);
    expect(near(title.x, 838200 * PX + 96 / 10)).toBe(true); // left inset 0.1 in
    const body = texts.find((t) => t.runs.map((x) => x.text).join('').startsWith('Grow'))!;
    expect(body.list).toBe('bullet');
    expect(body.runs.map((x) => x.text).join('')).toBe('Grow online sales\nOpen two shops\nHire a designer');
    expect(body.size).toBeCloseTo(28 * 0.925 * 96 / 72, 1);
    expect(body.font).toBe('open-sans'); // Calibri → Open Sans
    expect(body.lineH).toBeCloseTo(1.08, 2);
    expect(body.runs.find((x) => x.text === 'Open two shops')).toMatchObject({ weight: 700, fill: '#ef4444' });
    expect(body.runs.find((x) => x.text === 'Hire a designer')).toMatchObject({ italic: true });
    expect(r.fonts).toEqual(expect.arrayContaining([{ from: 'Calibri', to: 'Open Sans' }]));
  });

  it('shapes: rotated round rect with gradient + outline and centred text, style-referenced ellipse', () => {
    const badge = s1!.objects.find((o) => o.name === 'Badge') as ShapeObj;
    expect(badge).toMatchObject({ shape: 'rect', rot: 30, stroke: { c: '#ffffff', w: 3 } });
    expect(badge.radius).toBeCloseTo(100 * 0.16667, 1);
    expect(badge.fill).toMatchObject({ t: 'linear', angle: 90 });
    const label = (s1!.objects.filter((o) => o.type === 'text') as TextObj[]).find((t) => t.runs[0]!.text === 'NEW')!;
    expect(label).toMatchObject({ align: 'center', vAlign: 'middle', rot: 30, font: 'poppins', fill: { c: '#ffffff' } });
    const circ = s1!.objects.find((o) => o.name === 'Circle') as ShapeObj;
    expect(circ).toMatchObject({ shape: 'ellipse', w: 80, h: 80, fill: { t: 'solid', c: '#f59e0b' }, stroke: { c: '#0a57d6' } });
  });

  it('connector with an arrow head, cropped picture in an ellipse, group with child space', () => {
    const arrow = s1!.objects.find((o) => o.type === 'shape' && o.shape === 'arrow') as ShapeObj;
    expect(arrow.heads).toEqual({ start: 'none', end: 'arrow' });
    expect(arrow.w).toBeCloseTo(Math.hypot(200, 40), 0);
    expect(arrow.rot).toBeCloseTo(-11.31, 1);
    const pic = s1!.objects.find((o) => o.type === 'image') as ImageObj;
    expect(pic).toMatchObject({ w: 100, h: 100, mask: { frame: 'circle' }, crop: { x: 1, y: 0, w: 1, h: 1 } });
    expect(r.doc.assets[pic.asset]).toMatchObject({ mime: 'image/png', w: 2, h: 1 });
    const g = s1!.objects.find((o) => o.type === 'group') as GroupObj;
    expect(g.children).toHaveLength(2);
    const [star, arr] = g.children as ShapeObj[];
    expect(star).toMatchObject({ shape: 'star', points: 5, x: 480, y: 480, w: 100, h: 100 });
    expect(arr).toMatchObject({ shape: 'path', x: 580, w: 100 });
  });

  it('slide 2: gradient background, editable table, chart placeholder, Bangla text, custom geometry', () => {
    expect(s2!.bg).toMatchObject({ t: 'linear', angle: 180 });
    const tbl = s2!.objects.find((o) => o.type === 'group' && o.app?.kind === 'table') as GroupObj;
    expect(tbl.app).toMatchObject({ kind: 'table', rows: 3, cols: 2, header: true, headerFill: '#0a57d6', headerText: '#ffffff' });
    const cell = tbl.children.find((c) => c.id === `${tbl.id}-t1x0`) as TextObj;
    expect(cell.runs[0]!.text).toBe('North');
    expect(r.notes.join(' ')).toMatch(/Charts were added as placeholders/);
    const bn = (s2!.objects.filter((o) => o.type === 'text') as TextObj[]).find((t) => t.runs[0]!.text.startsWith('ক্ষ'))!;
    expect(bn.font).toBe('noto-sans-bengali');
    expect(bn.runs[0]!.text).toBe('ক্ষ ত্র শ্রী দ্ব্য ঙ্গ র‍্যা কর্ম্ম ৫০%');
    const cust = s2!.objects.find((o) => o.name === 'Custom') as ShapeObj;
    expect(cust).toMatchObject({ shape: 'path', fill: { t: 'solid', c: '#ffffff80' } });
    expect(cust.d).toBe('M0 104.99L52.49 0L104.99 104.99Z');
  });

  it('detects files, refuses non-PowerPoint zips and locked files', async () => {
    expect(detectKind('a.pptx', '', bytes.subarray(0, 8))).toBe('pptx');
    expect(detectKind('a.docx', '', bytes.subarray(0, 8))).toBe(null);
    const ole = new Uint8Array(1024);
    ole.set([0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1]);
    await expect(importPptx(ole)).rejects.toMatchObject({ code: 'locked' });
    await expect(importFile(new File([ole], 'deck.pptx'), { worker: false })).rejects.toMatchObject({ code: 'locked' });
    await expect(importFile(new File([new Uint8Array(10)], 'x.bin'), { worker: false })).rejects.toMatchObject({ code: 'unsupported' });
    const big = { size: 51 * 1024 * 1024, name: 'x.pdf', type: 'application/pdf', slice: () => new Blob() } as unknown as File;
    await expect(importFile(big)).rejects.toMatchObject({ code: 'too-big' });
  });

  it('importFile routes SVG and PPTX (main-thread fallback)', async () => {
    const rr = await importFile(new File([bytes as BlobPart], 'plan.pptx'), { worker: false, fonts });
    expect(rr.doc.pages).toHaveLength(2);
    const sv = await importFile(new File(['<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"><circle cx="50" cy="50" r="40" fill="red"/></svg>'], 'dot.svg', { type: 'image/svg+xml' }), { worker: false, fonts });
    expect(sv.doc.size).toMatchObject({ w: 400, h: 300 });
  });
});
