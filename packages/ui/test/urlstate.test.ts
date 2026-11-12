import { describe, expect, it } from 'vitest';
import { designUrl, fmtBytes, homeUrl, newDesignUrl, panelFromParam, parseStart, relTime, thumbScale } from '../src/lib/urlstate';

describe('parseStart', () => {
  it('no params → start screen', () => {
    expect(parseStart('').intent).toEqual({ kind: 'home' });
    expect(parseStart('?mock=1&fixtures=1').intent).toEqual({ kind: 'home' });
  });
  it('?d= opens a stored design (wins over size)', () => {
    expect(parseStart('?d=abc123&size=fb-post').intent).toEqual({ kind: 'open', id: 'abc123' });
    expect(parseStart('?d=../../x').intent).toEqual({ kind: 'home' });
  });
  it('size / w+h / template start a new design; unknown values are ignored', () => {
    expect(parseStart('?size=a3').intent).toEqual({ kind: 'new', presetId: 'a3' });
    expect(parseStart('?size=nope').intent).toEqual({ kind: 'home' });
    expect(parseStart('?w=800&h=20000').intent).toEqual({ kind: 'new', w: 800, h: 10000 });
    expect(parseStart('?w=-1&h=5').intent).toEqual({ kind: 'home' });
    expect(parseStart('?template=fb-sale-001').intent).toEqual({ kind: 'new', template: 'fb-sale-001' });
  });
  it('cat and panel links start designing and carry their extras', () => {
    const s = parseStart('?cat=eid&panel=icons');
    expect(s.intent).toEqual({ kind: 'new' });
    expect(s.cat).toBe('eid');
    expect(s.panel).toBe('elements');
    expect(parseStart('?panel=bogus').intent).toEqual({ kind: 'home' });
  });
  it('panel aliases', () => {
    expect(panelFromParam('fonts')).toBe('text');
    expect(panelFromParam('Uploads')).toBe('uploads');
    expect(panelFromParam('x')).toBeUndefined();
  });
});

describe('urls', () => {
  it('keeps only dev flags', () => {
    expect(designUrl('/editor/', '?size=a3&template=t1&mock=1', 'id1')).toBe('/editor/?mock=1&d=id1');
    expect(newDesignUrl('/bn/editor/', '?d=x', { presetId: 'fb-post' })).toBe('/bn/editor/?size=fb-post');
    expect(newDesignUrl('/editor/', '', { w: 300, h: 200 })).toBe('/editor/?w=300&h=200');
    expect(homeUrl('/editor/', '?d=x')).toBe('/editor/');
    expect(homeUrl('/editor/', '?d=x&fixtures=1')).toBe('/editor/?fixtures=1');
  });
});

describe('helpers', () => {
  it('thumbScale never upscales and caps the long side', () => {
    expect(thumbScale(1080, 1920)).toBeCloseTo(400 / 1920);
    expect(thumbScale(200, 100)).toBe(1);
  });
  it('relTime en/bn', () => {
    const now = Date.UTC(2026, 10, 12, 12);
    expect(relTime(now - 10_000, 'en', now)).toBe('just now');
    expect(relTime(now - 5 * 60_000, 'en', now)).toBe('5 minutes ago');
    expect(relTime(now - 3 * 3600_000, 'bn', now)).toMatch(/৩/);
    expect(relTime(now - 30 * 86400_000, 'en', now)).toMatch(/2026/);
  });
  it('fmtBytes', () => {
    expect(fmtBytes(500)).toBe('500 B');
    expect(fmtBytes(2048)).toBe('2 KB');
    expect(fmtBytes(1.5 * 1024 * 1024)).toBe('1.5 MB');
  });
});
