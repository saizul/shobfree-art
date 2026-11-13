import { beforeAll, describe, expect, it } from 'vitest';
import '../../apps/site/public/site-js/search-core.js';

type Row = [string, string, string, number, number, number, string, string];
interface Idx { c: Record<string, string>; o: Record<string, string>; t: Row[] }
let S: { search: (d: Idx, q: string) => { kind: string; items: Row[]; note: string }; dist: (a: string, b: string, m: number) => number };

const data: Idx = {
  c: { resume: 'Resume / CV', birthday: 'Birthday', invitation: 'Invitation', eid: 'Eid', sale: 'Sale & discount', condolence: 'Condolence', 'instagram-post': 'Instagram post', 'greeting-card': 'Greeting card' },
  o: { celebration: 'Celebration & party', memorial: 'Memorial & tribute', business: 'Business', love: 'Love & romance' },
  t: [
    ['r1', 'Clean modern resume', 'resume', 1, 1, 1, 'business', 'cv office'],
    ['b1', 'Balloon birthday wish', 'birthday', 1, 1, 1, 'celebration', 'party জন্মদিন'],
    ['i1', 'Floral wedding invitation', 'invitation', 1, 1, 1, 'love celebration', 'wedding'],
    ['e1', 'Eid Mubarak moon', 'eid', 1, 1, 1, 'celebration', 'eid moon ঈদ'],
    ['s1', 'Flash sale 50%', 'sale', 1, 1, 1, 'business', 'offer discount'],
    ['c1', 'In loving memory', 'condolence', 1, 1, 1, 'memorial', 'tribute'],
    ['g1', 'Thank you card', 'greeting-card', 1, 1, 1, 'celebration', 'thanks'],
    ['p1', 'Cafe opening post', 'instagram-post', 1, 1, 1, 'business', 'coffee'],
  ],
};
const ids = (q: string) => S.search(data, q).items.map((r) => r[0]);

beforeAll(() => { S = (globalThis as unknown as { SFSearch: typeof S }).SFSearch; });

describe('SFSearch', () => {
  it('exact and prefix matches rank first', () => {
    expect(S.search(data, 'eid').kind).toBe('match');
    expect(ids('eid')[0]).toBe('e1');
    expect(ids('birth')[0]).toBe('b1');
  });
  it('a single letter returns related templates, never empty', () => {
    const r = S.search(data, 'a');
    expect(r.items.length).toBeGreaterThan(0);
  });
  it('tolerates typos', () => {
    expect(ids('invitaton')[0]).toBe('i1');
    expect(S.search(data, 'biday').kind).toBe('match');
    expect(ids('biday')[0]).toBe('b1');
    expect(ids('resmue')[0]).toBe('r1');
  });
  it('uses synonyms incl. Bangla', () => {
    expect(ids('cv')[0]).toBe('r1');
    expect(ids('bday')[0]).toBe('b1');
    expect(ids('promo')[0]).toBe('s1');
    expect(ids('rip')[0]).toBe('c1');
    expect(ids('ig')[0]).toBe('p1');
    expect(ids('marriage')[0]).toBe('i1');
    expect(ids('ঈদ')[0]).toBe('e1');
  });
  it('falls back to popular templates when nothing matches', () => {
    const r = S.search(data, 'zzzz');
    expect(r.kind).toBe('popular');
    expect(r.items.length).toBe(data.t.length);
  });
  it('distance helper', () => {
    expect(S.dist('biday', 'birthday', 3)).toBe(3);
    expect(S.dist('ab', 'ba', 2)).toBe(1);
  });
});

describe('SFSearch v3 shards + animated (WP20)', () => {
  type Any = Record<string, unknown>;
  const X = () => (globalThis as unknown as { SFSearch: { unpack: (r: Any) => Idx; withTags: (d: Idx, t: Any | null) => Idx } }).SFSearch;
  const raw = {
    v: 3,
    n: 4,
    c: [['gift-card', 'Gift card & tag'], ['reel', 'Reel & TikTok video'], ['facebook-post', 'Facebook post'], ['video', 'Video']],
    o: [['celebration', 'Celebration & party'], ['marketing', 'Marketing']],
    s: [[1080, 1080], [1080, 1920]],
    t: [
      ['g1', 'Golden gift voucher', 0, 0, 1, '0'],
      ['r1', 'Neon opening teaser', 1, 1, 3, '1', 1],
      ['f1', 'Weekend market post', 2, 0, 1, '1'],
      ['v1', 'Channel intro', 3, 0, 1, '', 1],
    ],
  };
  const tags = { v: 3, n: 4, t: [], g: ['gift present', 'shop launch', 'farmers fresh', 'youtube'] };
  it('unpacks the first shard (sizes table, animated flag) and merges the tags shard', () => {
    const d = X().unpack(raw);
    expect(d.t[1]).toEqual(['r1', 'Neon opening teaser', 'reel', 1080, 1920, 3, 'marketing', 'animated', 1]);
    expect(d.t[0]![8]).toBe(0);
    const m = X().withTags(d, tags);
    expect(m).not.toBe(d);
    expect(m.t[1]![7]).toBe('animated shop launch');
    expect(m.t[2]![7]).toBe('farmers fresh');
    expect(X().withTags(d, { v: 3, n: 99, t: [], g: [] })).toBe(d);
    expect(X().withTags(d, null)).toBe(d);
  });
  it('animation words return animated templates first (gif is not gift), before and after tags arrive', () => {
    const d = X().unpack(raw);
    for (const data of [d, X().withTags(d, tags)]) {
      for (const q of ['animated', 'animation', 'motion', 'gif', 'video', 'reel', 'tiktok', 'moving']) {
        const r = S.search(data, q);
        expect(r.items.length, q).toBeGreaterThan(0);
        expect(['r1', 'v1'], q).toContain(r.items[0]![0]);
      }
      expect(S.search(data, 'gift').items[0]![0]).toBe('g1');
    }
    expect(S.search(X().withTags(d, tags), 'farmers').items[0]![0]).toBe('f1');
  });
  it('rows beyond the first shard arrive with the second shard (same order as the build)', () => {
    const first = X().unpack({ ...raw, t: raw.t.slice(0, 2) });
    expect(first.t.length).toBe(2);
    expect(S.search(first, 'zzzz').items.length).toBe(2); // never empty with the first shard alone
    const all = X().withTags(first, { ...tags, t: raw.t.slice(2) });
    expect(all.t.map((r) => r[0])).toEqual(['g1', 'r1', 'f1', 'v1']);
    expect(all.t[3]).toEqual(['v1', 'Channel intro', 'video', 1080, 1080, 1, '', 'animated youtube', 1]);
    expect(X().withTags(first, tags)).toBe(first); // row count mismatch -> unchanged
  });
});
