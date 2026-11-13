import { describe, expect, it } from 'vitest';
import { ALL_CATEGORIES, TAXONOMY } from '@art/schema';
import { CATEGORY_COPY, categoryCopy, midSentence } from '../../apps/site/src/data/categories';
import { MAKERS } from '../../apps/site/src/data/makers';
import { MOTION_MAKERS } from '../../apps/site/src/data/makers-motion';

/** "Free <label> | ShobFree Art" as GalleryPage builds it (brand dropped above 60 chars). */
const galleryTitle = (h: string) => {
  const t = `Free ${midSentence(h)} | ShobFree Art`;
  return t.length > 60 ? `Free ${midSentence(h)}` : t;
};

describe('category copy (WP20, taxonomy v1.5)', () => {
  it('has the 6 mega-menu groups incl. Video & animation', () => {
    expect(TAXONOMY.map((g) => g.id)).toEqual(['social', 'marketing', 'print', 'documents', 'occasions', 'motion']);
  });
  it('every taxonomy category has hand-written, unique copy', () => {
    const ids = new Set(CATEGORY_COPY.map((c) => c.id));
    const missing = ALL_CATEGORIES.filter((c) => !ids.has(c.id)).map((c) => c.id);
    expect(missing).toEqual([]);
    expect(ids.size).toBe(CATEGORY_COPY.length);
    const intros = CATEGORY_COPY.map((c) => c.en.intro);
    expect(new Set(intros).size).toBe(intros.length);
    const hs = CATEGORY_COPY.map((c) => c.en.h);
    expect(new Set(hs).size).toBe(hs.length);
  });
  it('never states a template count', () => {
    for (const c of CATEGORY_COPY) {
      const s = `${c.en.h} ${c.en.intro}`;
      expect(s, c.id).not.toMatch(/(?<![\d:.,×])\b\d[\d,]*\+?\s+(templates|designs)\b/i);
      expect(s, c.id).not.toMatch(/\b(hundreds|thousands) of\b/i);
    }
  });
  it('titles fit (≤ 60 chars) and descriptions are useful (40-160 chars)', () => {
    for (const c of ALL_CATEGORIES) {
      const copy = categoryCopy(c.id, 'en', c.name);
      expect(galleryTitle(copy.h).length, c.id).toBeLessThanOrEqual(60);
      expect(copy.intro.length, c.id).toBeGreaterThanOrEqual(40);
      expect(`${copy.intro} Free, no sign-up.`.length, c.id).toBeLessThanOrEqual(175);
    }
  });
  it('midSentence keeps brands and festivals, lower-cases plain words', () => {
    expect(midSentence('Facebook post templates')).toBe('Facebook post templates');
    expect(midSentence('YouTube channel art templates')).toBe('YouTube channel art templates');
    expect(midSentence('Reel & TikTok video')).toBe('reel & TikTok video');
    expect(midSentence('Mind map & diagram')).toBe('mind map & diagram');
    expect(midSentence('ID card templates')).toBe('ID card templates');
    expect(midSentence('Black Friday & Cyber Monday templates')).toBe('Black Friday & Cyber Monday templates');
    expect(midSentence("We're hiring templates")).toBe("we're hiring templates");
  });
});

describe('new maker landing pages (WP20)', () => {
  it('adds the motion/ad/diagram makers with valid copy and unique slugs', () => {
    const slugs = MAKERS.map((m) => m.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const s of ['video-maker', 'reel-maker', 'gif-maker', 'animated-post-maker', 'logo-animation-maker', 'display-ad-maker', 'mind-map-maker', 'presentation-maker'])
      expect(slugs, s).toContain(s);
    const cats = new Set(ALL_CATEGORIES.map((c) => c.id));
    for (const m of MOTION_MAKERS) {
      expect(cats.has(m.cat), m.slug).toBe(true);
      expect(m.en.title.length, m.slug).toBeLessThanOrEqual(60);
      expect(m.en.description.length, m.slug).toBeLessThanOrEqual(160);
      expect(m.en.faq.length, m.slug).toBeGreaterThanOrEqual(4);
      expect(m.en.steps.length, m.slug).toBe(3);
      expect(JSON.stringify(m.en), m.slug).not.toMatch(/\b\d[\d,]*\+?\s+templates\b/i);
    }
    const titles = MAKERS.map((m) => m.en.title);
    expect(new Set(titles).size).toBe(titles.length);
  });
});
