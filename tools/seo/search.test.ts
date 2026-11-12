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
