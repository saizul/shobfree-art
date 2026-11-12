import { describe, expect, it } from 'vitest';
import { TOPICS } from '@art/schema';
import { _maps, topicsOf } from '../../apps/site/src/lib/topics';

const ids = new Set(TOPICS.map((t) => t.id));

describe('topicsOf (WP15 topic inference)', () => {
  it('uses explicit topic: tags when present', () => {
    expect(topicsOf({ category: 'facebook-post', tags: ['food', 'topic:travel', 'topic:nope'] })).toEqual(['travel']);
  });
  it('infers topics from tags and category, max 4, only valid ids', () => {
    const t = topicsOf({ category: 'wedding', tags: ['wedding', 'gold', 'invitation'] });
    expect(t).toContain('love');
    expect(t).toContain('elegant');
    expect(t.length).toBeLessThanOrEqual(4);
    for (const x of t) expect(ids.has(x)).toBe(true);
  });
  it('falls back to the category map', () => {
    expect(topicsOf({ category: 'menu', tags: [] })).toEqual(['food']);
    expect(topicsOf({ category: 'condolence', tags: [] })).toEqual(['memorial']);
  });
  it('maps only to taxonomy topic ids', () => {
    for (const list of [...Object.values(_maps.TAG), ...Object.values(_maps.CAT)]) for (const x of list) expect(ids.has(x), x).toBe(true);
  });
});
