/**
 * W4-G entry helper: English entries with rich search tags added automatically —
 * topic synonyms for every topic:<id> tag, the layout's style set (topic:minimal|bold|elegant|retro + style words),
 * category/format words, colour words from the palette, type words from the font pair, size words and 'english'.
 */
import type { Entry } from '../catalog.ts';
import type { Copy } from '../copy.ts';

const TOPIC: Record<string, string[]> = {
  business: ['business', 'corporate', 'company', 'professional'], marketing: ['marketing', 'promotion', 'brand', 'campaign'],
  ecommerce: ['online shop', 'product', 'store', 'shopping'], technology: ['tech', 'digital', 'software', 'innovation'],
  science: ['science', 'stem', 'research', 'facts'], news: ['news', 'update', 'headline', 'media'],
  politics: ['civic', 'community', 'election', 'campaign'], education: ['education', 'school', 'learning', 'students'],
  health: ['health', 'wellness', 'medical', 'care'], fitness: ['fitness', 'workout', 'sport', 'training'],
  beauty: ['beauty', 'skincare', 'makeup', 'cosmetics'], fashion: ['fashion', 'style', 'outfit', 'clothing'],
  lifestyle: ['lifestyle', 'everyday', 'self care', 'home'], food: ['food', 'recipe', 'restaurant', 'cafe'],
  travel: ['travel', 'trip', 'vacation', 'adventure'], 'real-estate': ['real estate', 'property', 'home', 'realtor'],
  finance: ['finance', 'money', 'budget', 'savings'], music: ['music', 'concert', 'playlist', 'live event'],
  gaming: ['gaming', 'gamer', 'esports', 'video games'], kids: ['kids', 'family', 'children', 'parenting'],
  nature: ['nature', 'environment', 'eco', 'outdoors'], love: ['love', 'romance', 'couple', 'relationship'],
  celebration: ['celebration', 'party', 'congratulations', 'festive'], memorial: ['memorial', 'tribute', 'remembrance', 'in loving memory'],
  motivation: ['motivation', 'inspiration', 'quote', 'mindset'], humor: ['funny', 'humor', 'joke', 'relatable'],
  religion: ['faith', 'spiritual', 'prayer', 'worship'], nonprofit: ['nonprofit', 'charity', 'volunteer', 'donate'],
  minimal: ['minimal', 'clean', 'simple'], bold: ['bold', 'vibrant', 'colorful'], elegant: ['elegant', 'luxury', 'premium'], retro: ['retro', 'vintage', 'nostalgic'],
};
/** Style set of every W4-G layout (adds topic:<style>). */
const S = (style: 'minimal' | 'bold' | 'elegant' | 'retro', ...ls: string[]) => Object.fromEntries(ls.map((l) => [l, style]));
export const STYLE: Record<string, 'minimal' | 'bold' | 'elegant' | 'retro'> = {
  ...S('minimal', 'g4Gallery', 'g4Columns', 'g4BigWord', 'g4Timeline', 'g4Index', 'g4Orb', 'g4SideTab', 'g4Memo', 'g4Define', 'g4Swatch', 'g4Offset', 'g4Ruler'),
  ...S('bold', 'g4Stripes', 'g4Stamp', 'g4Burst', 'g4Blocks', 'g4Marquee', 'g4Arrow', 'g4Stickers', 'g4Pixel', 'g4Score', 'g4Leaders', 'g4Poll', 'g4Echo'),
  ...S('elegant', 'g4TwinArch', 'g4Monogram', 'g4Deco', 'g4Marble', 'g4Program', 'g4Oval', 'g4Sash', 'g4Laurel', 'g4Cover', 'g4Beam', 'g4Bracket', 'g4Pearls'),
  ...S('retro', 'g4Sunset', 'g4Badge', 'g4Halftone', 'g4Polaroids', 'g4Cassette', 'g4TV', 'g4Postage', 'g4Window', 'g4Typewriter', 'g4Groovy', 'g4Clipping', 'g4Vinyl'),
  ...S('minimal', 'g4Carousel'), ...S('bold', 'g4Tips'),
};
const PAL: Record<string, string[]> = {
  paper: ['cream', 'neutral'], midnight: ['navy', 'dark'], forest: ['green', 'gold'], coral: ['coral', 'peach'], ocean: ['teal', 'aqua'],
  royal: ['navy', 'gold', 'dark'], blush: ['pink', 'blush', 'pastel'], emerald: ['emerald', 'green', 'gold'], boishakh: ['red', 'white'], mono: ['black and white', 'monochrome'],
  sunshine: ['yellow', 'bright'], lavender: ['purple', 'lilac', 'pastel'], terracotta: ['terracotta', 'earthy', 'brown'], lime: ['black', 'neon', 'dark'], sky: ['blue', 'light blue'],
  stone: ['grey', 'muted'], flag: ['green', 'red'], ekushey: ['black', 'red', 'dark'], puja: ['orange', 'warm'], mint: ['mint', 'green', 'fresh'],
  candy: ['pink', 'pastel'], slate: ['white', 'teal', 'clean'], ivory: ['ivory', 'gold', 'navy'], dusk: ['purple', 'night', 'dark'], crimson: ['red', 'burgundy', 'dark'],
};
const FONT: Record<string, string[]> = {
  'cormorant-vibes': ['elegant', 'script', 'serif'], 'cinzel-garamond': ['classic', 'formal', 'serif'], 'playfair-lato': ['serif', 'classic'],
  'dmserif-dmsans': ['serif', 'modern'], 'montserrat-opensans': ['modern', 'sans serif'], 'poppins-dmsans': ['modern', 'clean'], 'bebas-inter': ['bold', 'condensed'],
  'anton-roboto': ['bold', 'poster'], 'fredoka-nunito': ['playful', 'rounded'], 'grotesk-plex': ['modern', 'tech'], 'alfa-worksans': ['retro', 'slab'],
  'jakarta-jakarta': ['modern', 'minimal'], 'oswald-sourcesans': ['bold', 'condensed'], 'tiro-cormorant': ['elegant', 'serif'], 'notoserif-playfair': ['serif', 'classic'],
  'baloo-fredoka': ['playful', 'fun'], 'hind-poppins': ['clean', 'modern'], 'anek-montserrat': ['bold', 'modern'],
};
const CAT: Record<string, string[]> = {
  'instagram-post': ['instagram post', 'instagram', 'social media post'], 'facebook-post': ['facebook post', 'facebook', 'social media post'],
  story: ['story', 'instagram story', 'vertical'], 'pinterest-pin': ['pinterest pin', 'pin', 'pinterest'], 'linkedin-post': ['linkedin post', 'linkedin', 'professional post'],
  'x-post': ['x post', 'twitter post', 'tweet image'], quote: ['quote card', 'quote', 'saying'], meme: ['meme', 'funny'],
};
const PRESET: Record<string, string> = {
  'ig-post': 'square post', 'fb-post': 'square post', 'ig-portrait': 'portrait post 4:5', 'fb-portrait': 'portrait post 4:5', story: 'vertical story 9:16',
  pinterest: 'tall pin 2:3', 'li-post': 'square post', 'x-post': 'landscape 16:9', 'x-post-sq': 'square post',
};
const DEF_PRESET: Record<string, string> = { 'instagram-post': 'ig-post', 'facebook-post': 'fb-post', story: 'story', 'pinterest-pin': 'pinterest', 'linkedin-post': 'li-post', 'x-post': 'x-post', quote: 'ig-post', meme: 'ig-post' };

/** gg(cat)(id, layout, palette, fonts, title, tags, copy, preset?) — English entry with enriched tags. */
export const gg =
  (cat: string) =>
  (id: string, layout: string, pal: string, fonts: string, title: string, tags: string[], copy: Copy, preset?: string): Entry => {
    const style = STYLE[layout];
    const topics = tags.filter((t) => t.startsWith('topic:')).map((t) => t.slice(6));
    if (style && !topics.includes(style)) topics.push(style);
    const pid = preset ?? DEF_PRESET[cat] ?? '';
    const pages = copy.slides?.length ? ['carousel', 'multi-page', 'slides'] : [];
    const all = [
      ...tags, ...topics.map((t) => `topic:${t}`), ...topics.flatMap((t) => TOPIC[t] ?? []), ...(CAT[cat] ?? []), ...(PAL[pal] ?? []), ...(FONT[fonts] ?? []),
      ...(PRESET[pid] ? [PRESET[pid]] : []), ...pages, 'english',
    ];
    return { id, cat, layout, pal, fonts, title: { en: title }, tags: [...new Set(all.map((t) => t.toLowerCase()))], locale: 'en', copy, ...(preset ? { preset } : {}) };
  };
