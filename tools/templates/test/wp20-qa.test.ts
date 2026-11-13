import { describe, expect, it } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import type { TemplateFile } from '@art/schema';
import { motionIssues } from '../web/motion-qa.ts';
import { catalogIssues, matchesOnly, parseQaArgs, selectTemplates } from '../src/run-qa.ts';
import { docMoves, motionIndex } from '../src/run-build.ts';

const videoDir = new URL('../../../templates/video/', import.meta.url);
const videos: TemplateFile[] = readdirSync(videoDir).filter((f) => f.endsWith('.json')).map((f) => JSON.parse(readFileSync(new URL(f, videoDir), 'utf8')));
const base = videos[0]!;
const clone = (): TemplateFile => structuredClone(base);
const firstAnimated = (f: TemplateFile) => f.doc.pages[0]!.objects.find((o) => o.anim?.enter)!;
const errors = (f: TemplateFile) => motionIssues(f).filter((x) => x.level === 'error');

describe('motion QA (WP20)', () => {
  it('the shipped video templates pass (no errors)', () => {
    for (const f of videos) expect(errors(f), f.id).toEqual([]);
  });
  it('unknown preset, wrong kind and unknown easing are errors', () => {
    const a = clone(); firstAnimated(a).anim!.enter!.type = 'zoomy';
    expect(errors(a).map((x) => x.msg).join()).toMatch(/preset "zoomy" is unknown/);
    const b = clone(); firstAnimated(b).anim!.enter!.type = 'spin'; // emphasis-only preset
    expect(errors(b).map((x) => x.msg).join()).toMatch(/cannot be used as enter/);
    const c = clone(); firstAnimated(c).anim!.enter!.easing = 'wobbly';
    expect(errors(c).map((x) => x.msg).join()).toMatch(/easing "wobbly"/);
  });
  it('50 % rule: late entrance, early exit, long transition', () => {
    const a = clone();
    const D = a.doc.pages[0]!.durationMs!;
    firstAnimated(a).anim!.enter!.delayMs = D;
    expect(errors(a).map((x) => x.msg).join()).toMatch(/after 50 %/);
    const b = clone();
    firstAnimated(b).anim!.exit = { type: 'fade', ms: D, delayMs: 0 };
    expect(errors(b).map((x) => x.msg).join()).toMatch(/exit starts before 50 %/);
    const c = clone();
    c.doc.pages[0]!.transition = { type: 'dissolve', ms: D };
    expect(errors(c).map((x) => x.msg).join()).toMatch(/past the middle/);
    const d = clone(); d.doc.pages[0]!.transition = { type: 'spiral', ms: 300 };
    expect(errors(d).map((x) => x.msg).join()).toMatch(/unknown transition/);
  });
  it('page length: missing / out of range is an error, < 1 s or > 15 s a warning; tag + static-motion warnings', () => {
    const a = clone(); delete a.doc.pages[0]!.durationMs;
    expect(errors(a).map((x) => x.msg).join()).toMatch(/no durationMs/);
    const b = clone(); b.doc.pages[0]!.durationMs = 90_000;
    expect(errors(b).length).toBeGreaterThan(0);
    const c = clone(); c.tags = c.tags.filter((t) => t !== 'animated');
    expect(motionIssues(c).some((x) => x.level === 'warn' && /animated" tag/.test(x.msg))).toBe(true);
    const still = clone();
    for (const p of still.doc.pages) { delete p.transition; for (const o of p.objects) delete o.anim; }
    expect(motionIssues(still).map((x) => x.level)).toEqual(['warn']); // video category but nothing moves
    expect(motionIssues({ ...still, category: 'poster' })).toEqual([]);
  });
});

describe('run-qa filters + motion index (WP20)', () => {
  it('--only matches id prefixes and first-segment suffixes', () => {
    expect(matchesOnly('rl5a-neon-reel', ['5a'])).toBe(true);
    expect(matchesOnly('ap5a-sale', ['5b', '5a'])).toBe(true);
    expect(matchesOnly('rl5b-x', ['5a'])).toBe(false);
    expect(matchesOnly('vid-intro', ['vid'])).toBe(true);
    expect(matchesOnly('anything', [])).toBe(true);
    expect(parseQaArgs(['--only=5a,5b', '--cat=reel', 'x1', '--report'])).toEqual({ ids: ['x1'], only: ['5a', '5b'], cats: ['reel'], report: true });
  });
  it('filtered runs check only the categories they touch', () => {
    const mk = (id: string, category: string) => ({ ...clone(), id, category });
    const all = [mk('rl5a-a', 'reel'), mk('rl5a-b', 'reel'), mk('po-1', 'poster')];
    const sel = selectTemplates(all, parseQaArgs(['--only=5a']));
    expect(sel.map((f) => f.id)).toEqual(['rl5a-a', 'rl5a-b']);
    const g = catalogIssues(all, sel, true);
    expect(g.some((x) => x.includes('category reel'))).toBe(true);
    expect(g.some((x) => x.includes('category poster'))).toBe(false);
    expect(catalogIssues([...all, mk('po-1', 'poster')], sel, true)).toContain('duplicate id po-1');
  });
  it('motion.json lists every moving template with its total length', () => {
    const still = clone();
    still.id = 'still-1';
    for (const p of still.doc.pages) { delete p.transition; for (const o of p.objects) delete o.anim; }
    expect(docMoves(base.doc)).toBe(true);
    expect(docMoves(still.doc)).toBe(false);
    const m = motionIndex([base, still]);
    expect(Object.keys(m.ids)).toEqual([base.id]);
    expect(m.ids[base.id]).toBe(base.doc.pages.reduce((n, p) => n + (p.durationMs ?? 5000), 0));
  });
});
