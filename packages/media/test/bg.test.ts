import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import {
  checkModelCard, cardLicence, isAllowedLicence, MODELS, defaultModel, formatBytes,
  newMask, normalizeFloat, resizeMask, feather, harden, applyMask, dab, strokeSegment, alphaBounds, coverage, toCHW, outputToMask,
} from '../src/bg';

const card = (lic: string, body = 'A model.') => `---\nlibrary_name: x\nlicense: ${lic}\ntags:\n  - a\n---\n# M\n${body}\n`;

describe('licence gate', () => {
  it('accepts permissive cards that match the declaration', () => {
    expect(checkModelCard(card('apache-2.0'), 'Apache-2.0')).toEqual({ ok: true, licence: 'apache-2.0' });
    expect(checkModelCard(card('mit'), 'mit').ok).toBe(true);
  });
  it('refuses non-commercial, copyleft, missing and mismatched licences', () => {
    expect(checkModelCard(card('cc-by-nc-4.0'), 'cc-by-nc-4.0').ok).toBe(false); // RMBG style
    expect(checkModelCard(card('other', 'bria-rmbg-1.4'), 'other').ok).toBe(false);
    expect(checkModelCard(card('agpl-3.0'), 'agpl-3.0').ok).toBe(false);
    expect(checkModelCard('# no front matter', 'apache-2.0').ok).toBe(false);
    expect(checkModelCard(card('mit'), 'apache-2.0').ok).toBe(false);
    expect(checkModelCard(card('apache-2.0', 'Weights for non-commercial use only.'), 'apache-2.0').ok).toBe(false);
    expect(cardLicence(card('Apache-2.0'))).toBe('apache-2.0');
    expect(isAllowedLicence('CC-BY-NC-4.0')).toBe(false);
  });
  it('every committed model passes the gate against its recorded card', () => {
    const data = JSON.parse(readFileSync(new URL('../../../data/models.json', import.meta.url), 'utf8'));
    expect(data.models.length).toBeGreaterThanOrEqual(2);
    expect(MODELS.length).toBe(data.models.length);
    for (const m of MODELS) {
      const rec = readFileSync(new URL(`../../../data/licenses/models/${m.id}.md`, import.meta.url), 'utf8').replace(/^<!--.*-->\n/, '');
      expect(checkModelCard(rec, m.licence), m.id).toMatchObject({ ok: true });
      expect(m.url).toMatch(new RegExp(`^https://huggingface\\.co/${m.repo}/resolve/${m.revision}/`));
      expect(m.revision).toMatch(/^[0-9a-f]{40}$/);
      expect(m.sha256).toMatch(/^[0-9a-f]{64}$/);
      expect(m.bytes).toBeGreaterThan(1e6);
      expect(/rmbg|bria/i.test(m.repo)).toBe(false);
    }
    expect(defaultModel().id).toBe('isnet-general');
    expect(formatBytes(4574861)).toBe('4.6 MB');
    expect(formatBytes(178648008)).toBe('179 MB');
  });
});

describe('masks', () => {
  it('normalises model output min-max', () => {
    const m = normalizeFloat(new Float32Array([-2, 0, 2, 2]), 2, 2);
    expect([...m.a]).toEqual([0, 128, 255, 255]);
    expect([...normalizeFloat(new Float32Array([1, 1, 1, 1]), 2, 2).a]).toEqual([0, 0, 0, 0]);
  });
  it('resizes bilinearly and keeps constant masks constant', () => {
    const m = newMask(4, 4, 200);
    const r = resizeMask(m, 9, 3);
    expect(r.w).toBe(9);
    expect([...r.a].every((v) => v === 200)).toBe(true);
    const half = { w: 2, h: 1, a: new Uint8Array([0, 255]) };
    const up = resizeMask(half, 4, 1);
    expect(up.a[0]).toBe(0);
    expect(up.a[3]).toBe(255);
    expect(up.a[1]!).toBeLessThan(up.a[2]!);
  });
  it('feather softens an edge, keeps the mean; harden sharpens', () => {
    const m = newMask(20, 1, 0);
    for (let i = 10; i < 20; i++) m.a[i] = 255;
    const f = feather(m, 2);
    expect(f.a[9]!).toBeGreaterThan(0);
    expect(f.a[10]!).toBeLessThan(255);
    expect(Math.abs(coverage(f) - coverage(m))).toBeLessThan(0.05);
    const h = harden(f, 1);
    expect(h.a[5]).toBe(0);
    expect(h.a[15]).toBe(255);
  });
  it('applies alpha', () => {
    const px = new Uint8ClampedArray([10, 20, 30, 255, 1, 2, 3, 128]);
    const out = applyMask(px, { w: 2, h: 1, a: new Uint8Array([0, 255]) });
    expect([...out]).toEqual([10, 20, 30, 0, 1, 2, 3, 128]);
  });
  it('erase and restore brushes, hard vs soft', () => {
    const m = newMask(50, 50, 255);
    dab(m, { x: 25, y: 25 }, 10, 0, 'erase');
    expect(m.a[25 * 50 + 25]).toBe(0);
    expect(m.a[25 * 50 + 33]).toBe(0);
    expect(m.a[0]).toBe(255);
    const s = newMask(50, 50, 255);
    dab(s, { x: 25, y: 25 }, 10, 1, 'erase');
    expect(s.a[25 * 50 + 25]!).toBeLessThan(30);
    expect(s.a[25 * 50 + 33]!).toBeGreaterThan(100);
    dab(m, { x: 25, y: 25 }, 4, 0, 'restore');
    expect(m.a[25 * 50 + 25]).toBe(255);
    const line = newMask(100, 20, 255);
    strokeSegment(line, { x: 10, y: 10 }, { x: 90, y: 10 }, 5, 0, 'erase');
    for (let x = 12; x < 90; x += 7) expect(line.a[10 * 100 + x], `x=${x}`).toBeLessThan(10);
    expect(alphaBounds({ w: 3, h: 3, a: new Uint8Array([0, 0, 0, 0, 200, 0, 0, 0, 0]) })).toEqual({ x: 1, y: 1, w: 1, h: 1 });
    expect(alphaBounds(newMask(3, 3, 0))).toBeNull();
  });
  it('builds CHW tensors and reads both float and uint8 outputs', () => {
    const rgba = new Uint8Array([255, 0, 0, 255, 0, 255, 0, 255, 0, 0, 255, 255, 255, 255, 255, 255]);
    const t = toCHW(rgba, 2, [0.5, 0.5, 0.5], [1, 1, 1]);
    expect([...t.slice(0, 4)]).toEqual([0.5, -0.5, -0.5, 0.5]);
    expect([...t.slice(8, 12)]).toEqual([-0.5, -0.5, 0.5, 0.5]);
    expect([...outputToMask({ data: new Float32Array([0, 1, 0.5, 1]), dims: [1, 1, 2, 2] }).a]).toEqual([0, 255, 128, 255]);
    expect([...outputToMask({ data: new Uint8Array([1, 2, 3, 4]), dims: [1, 2, 2] }).a]).toEqual([1, 2, 3, 4]);
  });
});
