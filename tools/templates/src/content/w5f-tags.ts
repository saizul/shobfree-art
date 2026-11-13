/** W5-F tag helpers: display ads (5 sizes, animated or static), blog graphics, product images, hiring posts. */
import type { Entry } from '../catalog.ts';
import type { Copy } from '../copy.ts';
import { tags as baseTags } from './w4i-tags.ts';

export type AdSize = 'box' | 'lb' | 'sky' | 'half' | 'bill';
const AD_PRESET: Record<AdSize, string> = { box: 'ad-mrec', lb: 'ad-leaderboard', sky: 'ad-skyscraper', half: 'ad-halfpage', bill: 'ad-billboard' };
const AD_SIZE: Record<AdSize, string[]> = {
  box: ['300x250', 'medium rectangle', 'mrec', 'inline rectangle', 'sidebar ad'],
  lb: ['728x90', 'leaderboard', 'leaderboard ad', 'header banner', 'top banner'],
  sky: ['160x600', 'wide skyscraper', 'skyscraper ad', 'vertical banner', 'sidebar banner'],
  half: ['300x600', 'half page ad', 'large skyscraper', 'half page banner'],
  bill: ['970x250', 'billboard', 'billboard ad', 'wide banner', 'masthead banner'],
};
const AD_FORMAT = ['display ad', 'banner ad', 'web banner', 'online ad', 'advertising', 'ad banner', 'google display ad', 'programmatic ad'];
const AD_MOTION = ['animated', 'animation', 'motion', 'animated banner', 'html5 banner', 'animated ad', 'gif', 'gif banner', 'video', 'mp4'];

/**
 * Display-ad entry factory. `theme` = use-case words for the whole pack. `anim` false -> static variant
 * (labels.still = '1', static tags instead of motion words).
 */
export const ad =
  (theme: string[]) =>
  (id: string, layout: string, pal: string, fonts: string, title: string, topics: string | string[], size: AdSize, extra: string[], copy: Copy, anim = true): Entry => ({
    id, cat: 'display-ad', layout, pal, fonts, preset: AD_PRESET[size],
    title: { en: title },
    tags: baseTags(AD_FORMAT, Array.isArray(topics) ? topics : [topics], [...(anim ? AD_MOTION : ['static banner', 'static ad', 'image ad']), ...theme, ...extra, ...AD_SIZE[size]], pal, fonts),
    locale: 'en',
    copy: anim ? copy : { ...copy, labels: { ...(copy.labels ?? {}), still: '1' } },
  });

/** Plain entry factory for the other W5-F categories (format words + size words given per pack). */
export const mk =
  (cat: string, format: string[], preset?: string) =>
  (id: string, layout: string, pal: string, fonts: string, title: string, topics: string | string[], extra: string[], copy: Copy, presetOverride?: string, anim = false): Entry => {
    const p = presetOverride ?? preset;
    const size = p === 'story' ? ['story', 'vertical 9:16', 'instagram story'] : p === 'fb-post' ? ['square', 'facebook post', 'facebook'] : p === 'li-post' ? ['square', 'linkedin post', 'linkedin'] : [];
    return {
      id, cat, layout, pal, fonts,
      title: { en: title },
      tags: baseTags(format, Array.isArray(topics) ? topics : [topics], [...extra, ...size, ...(anim ? ['animated', 'animation', 'motion', 'gif', 'video', 'mp4'] : [])], pal, fonts),
      locale: 'en',
      copy: anim ? copy : { ...copy, labels: { ...(copy.labels ?? {}), still: '1' } },
      ...(p ? { preset: p } : {}),
    };
  };
