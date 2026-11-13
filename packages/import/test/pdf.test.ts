import { describe, expect, it } from 'vitest';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { PDFDocument, StandardFonts, degrees, rgb } from 'pdf-lib';
import { validateDoc, walk, type ImageObj, type ShapeObj, type TextObj } from '@art/schema';
import { importPdfWith, type PdfDeps } from '../src/pdf';
import type { FontInfo } from '../src/types';

const require = createRequire(import.meta.url);
const fonts = (JSON.parse(readFileSync(new URL('../../../data/fonts.manifest.json', import.meta.url), 'utf8')) as { families: FontInfo[] }).families;

async function deps(): Promise<PdfDeps> {
  const pdfjs = await import('pdfjs-dist/legacy/build/pdf.mjs' as string);
  pdfjs.GlobalWorkerOptions.workerSrc = require.resolve('pdfjs-dist/legacy/build/pdf.worker.mjs');
  return {
    pdfjs,
    // no canvas in Node: a stand-in encoder that keeps the decoded size
    encodeImage: async (img) => ({ blob: new Blob([new Uint8Array(4)], { type: 'image/png' }), mime: 'image/png', w: img.width, h: img.height }),
  };
}

// 2×1 PNG (red, blue)
const PNG = Uint8Array.from(Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAIAAAABCAIAAAB7QOjdAAAAD0lEQVR4nGP4z8DAwPAfAAcAAf9+CLHQAAAAAElFTkSuQmCC', 'base64'));
const K = 96 / 72;

async function sample(): Promise<ArrayBuffer> {
  const doc = await PDFDocument.create();
  const helvB = await doc.embedFont(StandardFonts.HelveticaBold);
  const times = await doc.embedFont(StandardFonts.TimesRoman);
  const timesI = await doc.embedFont(StandardFonts.TimesRomanItalic);
  const png = await doc.embedPng(PNG);
  const p = doc.addPage([600, 800]);
  p.drawRectangle({ x: 0, y: 0, width: 600, height: 800, color: rgb(1, 1, 0.9) }); // page background
  p.drawRectangle({ x: 50, y: 650, width: 200, height: 100, color: rgb(1, 0, 0), borderColor: rgb(0, 0, 1), borderWidth: 3 });
  p.drawCircle({ x: 400, y: 700, size: 50, color: rgb(0, 0.5, 0), opacity: 0.5 });
  p.drawText('Big Title', { x: 60, y: 560, size: 36, font: helvB, color: rgb(0.2, 0.4, 0.6) });
  p.drawText('First line of a paragraph', { x: 60, y: 500, size: 14, font: times, color: rgb(0, 0, 0) });
  p.drawText('second line of a paragraph', { x: 60, y: 482, size: 14, font: times, color: rgb(0, 0, 0) });
  p.drawText('and a third in italics', { x: 60, y: 464, size: 14, font: timesI, color: rgb(0, 0, 0) });
  p.drawText('Rotated', { x: 400, y: 400, size: 20, font: helvB, rotate: degrees(30), color: rgb(1, 0, 0) });
  p.drawImage(png, { x: 300, y: 100, width: 200, height: 100 });
  p.drawLine({ start: { x: 50, y: 300 }, end: { x: 550, y: 300 }, thickness: 2, color: rgb(0.5, 0.5, 0.5), dashArray: [6, 3] });
  const p2 = doc.addPage([600, 800]);
  p2.drawText('Page two', { x: 100, y: 700, size: 24, font: helvB });
  const p3 = doc.addPage([300, 400]); // smaller page → scaled to fit
  p3.drawRectangle({ x: 10, y: 10, width: 100, height: 100, color: rgb(0, 0, 1) });
  return (await doc.save()).buffer as ArrayBuffer;
}

describe('pdf import (editable)', async () => {
  const d = await deps();
  const r = await importPdfWith(d, await sample(), { fonts, name: 'brochure.pdf' });

  it('one page per PDF page at 96 dpi, doc valid', () => {
    expect(r.kind).toBe('pdf');
    expect(r.doc.name).toBe('brochure');
    expect(r.doc.pages).toHaveLength(3);
    expect(r.doc.size).toMatchObject({ w: 800, h: Math.round(800 * K) });
    expect(validateDoc(r.doc)).toEqual([]);
  });

  it('page background, rectangles (fill + stroke), circles with opacity', () => {
    const p = r.doc.pages[0]!;
    expect(p.bg).toEqual({ t: 'solid', c: '#ffffe6' });
    const shapes = p.objects.filter((o) => o.type === 'shape') as ShapeObj[];
    const rect = shapes.find((s) => s.fill.t === 'solid' && s.fill.c === '#ff0000')!;
    expect(rect).toBeTruthy();
    expect(rect.x).toBeCloseTo(50 * K, 1);
    expect(rect.y).toBeCloseTo((800 - 750) * K, 1);
    expect(rect.w).toBeCloseTo(200 * K, 1);
    expect(rect.stroke).toMatchObject({ c: '#0000ff', w: 4 });
    const circ = shapes.find((s) => s.fill.t === 'solid' && s.fill.c.startsWith('#008000'))!;
    expect(circ.shape).toBe('path');
    expect((circ.fill as any).c).toBe('#00800080');
    expect(circ.w).toBeCloseTo(100 * K, 0);
    const dash = shapes.find((s) => s.stroke?.dash)!;
    expect(dash.stroke!.dash).toEqual([8, 4]);
  });

  it('text: lines grouped into paragraphs with weight, italics runs, colour and position', () => {
    const texts = r.doc.pages[0]!.objects.filter((o) => o.type === 'text') as TextObj[];
    const title = texts.find((t) => t.runs[0]!.text === 'Big Title')!;
    expect(title).toMatchObject({ font: 'inter', weight: 700, fill: { t: 'solid', c: '#336699' } });
    expect(title.size).toBeCloseTo(36 * K, 1);
    expect(title.x).toBeCloseTo(60 * K, 0);
    const para = texts.find((t) => t.runs.map((x) => x.text).join('').startsWith('First line'))!;
    expect(para.runs.map((x) => x.text).join('')).toBe('First line of a paragraph\nsecond line of a paragraph\nand a third in italics');
    expect(para.font).toBe('noto-serif');
    expect(para.lineH).toBeCloseTo(18 / 14, 2);
    expect(para.runs.find((x) => x.italic)?.text).toBe('and a third in italics');
    const rot = texts.find((t) => t.runs[0]!.text === 'Rotated')!;
    expect(rot.rot).toBeCloseTo(-30, 1);
    expect(r.fonts).toEqual(expect.arrayContaining([{ from: 'Helvetica', to: 'Inter' }, { from: 'Times', to: 'Noto Serif' }]));
  });

  it('images keep their placement', () => {
    const img = r.doc.pages[0]!.objects.find((o) => o.type === 'image') as ImageObj;
    expect(img).toMatchObject({ x: 400, y: 800, rot: 0 });
    expect(img.w).toBeCloseTo(200 * K, 1);
    expect(img.h).toBeCloseTo(100 * K, 1);
    expect(r.doc.assets[img.asset]).toMatchObject({ w: 2, h: 1 });
    expect(r.blobs[img.asset]).toBeInstanceOf(Blob);
  });

  it('smaller pages are scaled to fit the first page size', () => {
    const p3 = r.doc.pages[2]!;
    const s = p3.objects[0] as ShapeObj;
    expect(s.w).toBeCloseTo(100 * K * 2, 0);
    expect(r.notes.join(' ')).toMatch(/scaled to fit/);
  });

  it('respects maxPages, progress and cancel', async () => {
    const seen: string[] = [];
    const r2 = await importPdfWith(d, await sample(), { fonts, maxPages: 1, onProgress: (p) => seen.push(p.label) });
    expect(r2.doc.pages).toHaveLength(1);
    expect(r2.sourcePages).toBe(3);
    expect(r2.notes.join(' ')).toMatch(/first 1 were imported/);
    expect(seen[0]).toBe('Page 1 of 1');
    const c = new AbortController();
    c.abort();
    await expect(importPdfWith(d, await sample(), { fonts, signal: c.signal })).rejects.toMatchObject({ code: 'cancelled' });
  });

  it('rejects broken files', async () => {
    await expect(importPdfWith(d, new TextEncoder().encode('%PDF-1.4 nothing here').buffer as ArrayBuffer, { fonts })).rejects.toMatchObject({ code: 'corrupt' });
  });

  it('password-protected PDFs: asks for the password, rejects a wrong one, opens with the right one', async () => {
    const buf = encryptedPdf('secret');
    await expect(importPdfWith(d, buf.slice(0), { fonts })).rejects.toMatchObject({ code: 'password' });
    await expect(importPdfWith(d, buf.slice(0), { fonts, password: 'nope' })).rejects.toMatchObject({ code: 'bad-password' });
    const ok = await importPdfWith(d, buf.slice(0), { fonts, password: 'secret' });
    const t = [...walk(ok.doc.pages[0]!.objects)].find((o) => o.type === 'text') as TextObj;
    expect(t.runs[0]!.text).toBe('Secret text');
  });
});

/* ---- a tiny RC4-40 (standard security handler R2) encrypted PDF, written by hand ---- */
function rc4(key: Uint8Array, data: Uint8Array): Uint8Array {
  const s = Array.from({ length: 256 }, (_, i) => i);
  let j = 0;
  for (let i = 0; i < 256; i++) { j = (j + s[i]! + key[i % key.length]!) & 255; [s[i], s[j]] = [s[j]!, s[i]!]; }
  const out = new Uint8Array(data.length);
  let i = 0; j = 0;
  for (let k = 0; k < data.length; k++) {
    i = (i + 1) & 255; j = (j + s[i]!) & 255; [s[i], s[j]] = [s[j]!, s[i]!];
    out[k] = data[k]! ^ s[(s[i]! + s[j]!) & 255]!;
  }
  return out;
}
const PAD = Uint8Array.from([0x28, 0xbf, 0x4e, 0x5e, 0x4e, 0x75, 0x8a, 0x41, 0x64, 0x00, 0x4e, 0x56, 0xff, 0xfa, 0x01, 0x08, 0x2e, 0x2e, 0x00, 0xb6, 0xd0, 0x68, 0x3e, 0x80, 0x2f, 0x0c, 0xa9, 0xfe, 0x64, 0x53, 0x69, 0x7a]);
const md5 = (...parts: Uint8Array[]) => new Uint8Array(createHash('md5').update(Buffer.concat(parts)).digest());
const padPw = (pw: string) => { const b = new TextEncoder().encode(pw).slice(0, 32); const o = new Uint8Array(32); o.set(b); o.set(PAD.subarray(0, 32 - b.length), b.length); return o; };
const hex = (b: Uint8Array) => Buffer.from(b).toString('hex');

function encryptedPdf(user: string): ArrayBuffer {
  const id = new Uint8Array(16).fill(7);
  const P = -4;
  const pBytes = new Uint8Array(4); new DataView(pBytes.buffer).setInt32(0, P, true);
  const O = rc4(md5(padPw(user + '-owner')).subarray(0, 5), padPw(user));
  const key = md5(padPw(user), O, pBytes, id).subarray(0, 5);
  const U = rc4(key, PAD);
  const objKey = (n: number) => md5(key, Uint8Array.from([n & 255, (n >> 8) & 255, (n >> 16) & 255, 0, 0])).subarray(0, 10);
  const content = new TextEncoder().encode('BT /F1 24 Tf 72 700 Td (Secret text) Tj ET');
  const enc = rc4(objKey(4), content);
  const objs = [
    '1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj',
    '2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj',
    '3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 5 0 R >> >> /Contents 4 0 R >> endobj',
    null, // stream (binary)
    '5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj',
    `6 0 obj << /Filter /Standard /V 1 /R 2 /O <${hex(O)}> /U <${hex(U)}> /P ${P} >> endobj`,
  ];
  const chunks: Uint8Array[] = [];
  const offsets: number[] = [];
  let len = 0;
  const push = (b: Uint8Array | string) => { const u = typeof b === 'string' ? new TextEncoder().encode(b) : b; chunks.push(u); len += u.length; };
  push('%PDF-1.4\n');
  objs.forEach((o, i) => {
    offsets[i + 1] = len;
    if (o) push(o + '\n');
    else { push(`4 0 obj << /Length ${enc.length} >> stream\n`); push(enc); push('\nendstream endobj\n'); }
  });
  const xref = len;
  push(`xref\n0 7\n0000000000 65535 f \n${offsets.slice(1).map((o) => String(o).padStart(10, '0') + ' 00000 n \n').join('')}`);
  push(`trailer << /Size 7 /Root 1 0 R /Encrypt 6 0 R /ID [<${hex(id)}> <${hex(id)}>] >>\nstartxref\n${xref}\n%%EOF\n`);
  const out = new Uint8Array(len);
  let k = 0;
  for (const c of chunks) { out.set(c, k); k += c.length; }
  return out.buffer;
}
