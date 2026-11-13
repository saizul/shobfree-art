/** W5-G tag helpers: carousels, album covers, digital signage, video-call backgrounds, wallpapers (format synonyms + size + topic + colour/mood/style). */
import type { Entry } from '../catalog.ts';
import type { Copy } from '../copy.ts';
import { tags } from './w4i-tags.ts';

const ANIM = ['animated', 'animation', 'motion', 'motion graphics', 'gif', 'video', 'mp4'];
const topicList = (t: string | string[]) => (Array.isArray(t) ? t : [t]);

const F_CAR = ['carousel', 'carousel post', 'instagram carousel', 'linkedin carousel', 'swipe post', 'multi-page post', 'multi slide post', 'slides', 'educational post', 'social media post'];
const CAR_SIZE: Record<string, string[]> = { 'ig-portrait': ['portrait 4:5', 'instagram portrait'], 'ig-post': ['square 1:1', 'instagram post'], 'li-post': ['linkedin post', 'square 1:1'] };
/** Carousel (category carousel; preset ig-portrait default). */
export const car = (id: string, layout: string, pal: string, fonts: string, title: string, topics: string | string[], extra: string[], copy: Copy, preset = 'ig-portrait'): Entry => ({
  id, cat: 'carousel', layout, pal, fonts, preset,
  title: { en: title },
  tags: tags([...F_CAR, ...CAR_SIZE[preset]!], topicList(topics), extra, pal, fonts),
  locale: 'en', copy,
});

const F_ALB = ['album cover', 'album art', 'cover art', 'music cover', 'single cover', 'ep cover', 'mixtape cover', 'playlist cover', 'streaming cover', 'square 3000', 'music', 'topic:music'];
/** Album cover (category album-cover; preset album-cover 3000 x 3000). Fictional artists only. */
export const alb = (id: string, layout: string, pal: string, fonts: string, title: string, topics: string | string[], extra: string[], copy: Copy): Entry => ({
  id, cat: 'album-cover', layout, pal, fonts, preset: 'album-cover',
  title: { en: title },
  tags: tags(F_ALB, topicList(topics), extra, pal, fonts),
  locale: 'en', copy,
});

const F_SIGN = ['digital signage', 'signage', 'tv screen', 'display screen', 'screen display', 'monitor display', 'in-store screen', 'digital display'];
/** Digital signage (category digital-signage; tv-landscape / tv-portrait). `anim` adds the animation words. */
export const sign = (id: string, layout: string, pal: string, fonts: string, title: string, topics: string | string[], extra: string[], copy: Copy, preset = 'tv-landscape', anim = false): Entry => ({
  id, cat: 'digital-signage', layout, pal, fonts, preset,
  title: { en: title },
  tags: tags([...F_SIGN, ...(preset === 'tv-portrait' ? ['portrait 9:16', 'vertical screen'] : ['landscape 16:9', 'tv']), ...(anim ? ANIM : ['static'])], topicList(topics), extra, pal, fonts),
  locale: 'en', copy,
});

const F_VBG = ['virtual background', 'video call background', 'zoom background', 'teams background', 'meeting background', 'webcam background', 'online meeting', 'remote work', 'work from home', 'landscape 16:9', ...ANIM];
/** Video-call background (category virtual-background; preset virtual-bg; all animated). */
export const vbg = (id: string, layout: string, pal: string, fonts: string, title: string, topics: string | string[], extra: string[], copy: Copy): Entry => ({
  id, cat: 'virtual-background', layout, pal, fonts, preset: 'virtual-bg',
  title: { en: title },
  tags: tags(F_VBG, topicList(topics), extra, pal, fonts),
  locale: 'en', copy,
});

const F_WALL = ['wallpaper', 'background', 'screen background'];
const WALL_SIZE: Record<string, string[]> = {
  'phone-wallpaper': ['phone wallpaper', 'mobile wallpaper', 'iphone wallpaper', 'android wallpaper', 'lock screen', 'home screen', 'vertical'],
  'desktop-wallpaper': ['desktop wallpaper', 'desktop background', 'computer wallpaper', 'laptop wallpaper', 'monitor', 'landscape 16:9', '1920x1080'],
};
/** Wallpaper (category wallpaper; phone-wallpaper / desktop-wallpaper). */
export const wall = (id: string, layout: string, pal: string, fonts: string, title: string, topics: string | string[], extra: string[], copy: Copy, preset = 'phone-wallpaper'): Entry => ({
  id, cat: 'wallpaper', layout, pal, fonts, preset,
  title: { en: title },
  tags: tags([...F_WALL, ...WALL_SIZE[preset]!], topicList(topics), extra, pal, fonts),
  locale: 'en', copy,
});
