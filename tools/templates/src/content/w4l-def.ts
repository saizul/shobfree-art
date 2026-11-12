/**
 * W4-L entry helper: English entries with rich search tags added automatically — topic synonyms for every
 * topic:<id> tag, the layout's style set (editorial / swiss / foil / duotone / doodle + its topic style),
 * category/format words + synonyms, colour words from the palette, type words from the font pair, size words, 'english'.
 */
import type { Entry } from '../catalog.ts';
import type { Copy } from '../copy.ts';

const TOPIC: Record<string, string[]> = {
  business: ['business', 'corporate', 'company', 'professional'], marketing: ['marketing', 'promotion', 'brand', 'campaign'],
  ecommerce: ['online shop', 'product', 'store', 'shopping'], technology: ['tech', 'digital', 'software', 'innovation'],
  science: ['science', 'stem', 'research'], news: ['news', 'media', 'journalism', 'press'],
  politics: ['civic', 'community', 'election', 'vote', 'campaign'], education: ['education', 'school', 'learning', 'students'],
  health: ['health', 'wellness', 'medical', 'care'], fitness: ['fitness', 'workout', 'sport', 'training'],
  beauty: ['beauty', 'skincare', 'makeup', 'cosmetics'], fashion: ['fashion', 'style', 'clothing', 'boutique'],
  lifestyle: ['lifestyle', 'everyday', 'home', 'self care'], food: ['food', 'restaurant', 'cafe', 'recipe'],
  travel: ['travel', 'trip', 'vacation', 'adventure'], 'real-estate': ['real estate', 'property', 'realtor', 'home'],
  finance: ['finance', 'money', 'savings', 'banking'], music: ['music', 'concert', 'band', 'live event'],
  gaming: ['gaming', 'gamer', 'esports', 'video games', 'streamer'], kids: ['kids', 'family', 'children', 'parenting'],
  nature: ['nature', 'environment', 'eco', 'outdoors'], love: ['love', 'romance', 'couple', 'relationship'],
  celebration: ['celebration', 'party', 'festive', 'congratulations'], memorial: ['memorial', 'tribute', 'remembrance', 'in loving memory', 'sympathy'],
  motivation: ['motivation', 'inspiration', 'quote', 'mindset'], humor: ['funny', 'humor', 'joke'],
  religion: ['faith', 'spiritual', 'prayer', 'worship', 'church'], nonprofit: ['nonprofit', 'charity', 'volunteer', 'donate', 'fundraiser'],
  minimal: ['minimal', 'clean', 'simple'], bold: ['bold', 'vibrant', 'colorful'], elegant: ['elegant', 'luxury', 'premium'], retro: ['retro', 'vintage', 'nostalgic'],
};
type Style = 'editorial' | 'swiss' | 'foil' | 'duotone' | 'doodle' | 'plain';
const STYLE_WORDS: Record<Style, string[]> = {
  editorial: ['editorial', 'magazine style', 'serif typography', 'magazine'],
  swiss: ['swiss style', 'grid layout', 'international typographic style', 'modernist', 'helvetica style'],
  foil: ['gold foil', 'foil look', 'gold', 'luxury', 'metallic'],
  duotone: ['duotone', 'photo', 'two tone', 'color overlay'],
  doodle: ['hand drawn', 'doodle', 'sketch', 'illustrated', 'playful'],
  plain: [],
};
const STYLE_TOPIC: Record<Style, string | undefined> = { editorial: 'elegant', swiss: 'minimal', foil: 'elegant', duotone: 'bold', doodle: undefined, plain: undefined };
/** Style set per W4-L layout (filled by each layout pack through `styles()`). */
const STYLE: Record<string, Style> = {};
export const styles = (s: Style, ...ls: string[]) => { for (const l of ls) STYLE[l] = s; };

const PAL: Record<string, string[]> = {
  paper: ['cream', 'neutral', 'off white'], midnight: ['navy', 'dark', 'blue'], forest: ['green', 'gold', 'dark green'], coral: ['coral', 'peach', 'warm'], ocean: ['teal', 'aqua'],
  royal: ['navy', 'gold', 'dark', 'purple'], blush: ['pink', 'blush', 'pastel', 'rose'], emerald: ['emerald', 'green', 'gold'], boishakh: ['red', 'white'], mono: ['black and white', 'monochrome'],
  sunshine: ['yellow', 'bright'], lavender: ['purple', 'lilac', 'pastel'], terracotta: ['terracotta', 'earthy', 'brown'], lime: ['black', 'neon', 'dark'], sky: ['blue', 'light blue'],
  stone: ['grey', 'muted', 'neutral'], flag: ['green', 'red'], ekushey: ['black', 'red', 'dark'], puja: ['orange', 'warm'], mint: ['mint', 'green', 'fresh'],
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
  envelope: ['envelope', 'dl envelope', 'mailing', 'stationery', 'letter envelope'],
  postcard: ['postcard', 'post card', 'mail', 'greeting postcard', 'printable postcard'],
  bookmark: ['bookmark', 'book mark', 'reading', 'printable bookmark'],
  'id-card': ['id card', 'badge', 'name badge', 'lanyard', 'pass'],
  label: ['label', 'sticker', 'product label', 'printable label'],
  tshirt: ['t-shirt design', 'tshirt', 'shirt print', 'tee', 'apparel', 'merch'],
  'rollup-banner': ['roll-up banner', 'rollup', 'pull up banner', 'standee', 'trade show banner', 'event banner'],
  'email-header': ['email header', 'newsletter header', 'email banner', 'mailchimp header'],
  coupon: ['coupon', 'voucher', 'discount', 'gift voucher'],
  'gift-card': ['gift card', 'gift tag', 'gift certificate', 'present'],
  'greeting-card': ['greeting card', 'card', 'printable card', 'folded card'],
  anniversary: ['anniversary', 'wedding anniversary', 'years together'],
  'mothers-day': ["mother's day", "father's day", 'parents', 'mom', 'dad'],
  'new-year': ['new year', 'happy new year', 'nye', 'countdown', '2027'],
  christmas: ['christmas', 'xmas', 'holiday', 'festive', 'merry christmas'],
  halloween: ['halloween', 'spooky', 'october', 'trick or treat'],
  thanksgiving: ['thanksgiving', 'harvest', 'autumn', 'fall', 'gratitude'],
  'youtube-banner': ['youtube banner', 'channel art', 'youtube channel', 'yt banner'],
  'facebook-cover': ['facebook cover', 'fb cover', 'page cover', 'cover photo'],
  'x-header': ['x header', 'twitter header', 'twitter banner', 'profile header'],
  'linkedin-banner': ['linkedin banner', 'linkedin cover', 'profile banner', 'professional banner'],
  'podcast-cover': ['podcast cover', 'podcast artwork', 'show art', 'audio'],
  'instagram-post': ['instagram post', 'instagram', 'social media post'], 'facebook-post': ['facebook post', 'facebook', 'social media post'],
  story: ['story', 'instagram story', 'vertical'], poster: ['poster', 'print poster', 'wall poster'], flyer: ['flyer', 'leaflet', 'handout'],
  condolence: ['condolence', 'sympathy', 'memorial', 'funeral'], 'pinterest-pin': ['pinterest pin', 'pin'],
};
const PRESET: Record<string, string> = {
  'envelope-dl': 'dl 220 x 110 mm', postcard: '6 x 4 in', bookmark: '2 x 6 in', 'id-card': '54 x 86 mm', label: '4 x 4 in square', tshirt: '12 x 16 in print',
  'rollup-banner': '850 x 2000 mm', 'email-header': '1200 x 400', 'gift-tag': '2 x 3.5 in tag', 'fb-post': 'square post', 'ig-post': 'square post', story: 'vertical story 9:16',
  'invitation-5x7': '5 x 7 in card', 'yt-banner': '2560 x 1440', 'fb-cover': '1640 x 624', 'fb-event': 'event cover 1920 x 1005', 'x-header': '1500 x 500', 'li-banner': '1584 x 396',
  'podcast-cover': 'square 3000 x 3000', a4: 'a4', a3: 'a3', 'fb-portrait': 'portrait post 4:5', 'ig-portrait': 'portrait post 4:5',
};
const DEF_PRESET: Record<string, string> = {
  envelope: 'envelope-dl', postcard: 'postcard', bookmark: 'bookmark', 'id-card': 'id-card', label: 'label', tshirt: 'tshirt', 'rollup-banner': 'rollup-banner',
  'email-header': 'email-header', coupon: 'envelope-dl', 'gift-card': 'gift-tag', 'greeting-card': 'invitation-5x7', anniversary: 'fb-post', 'mothers-day': 'fb-post',
  'new-year': 'fb-post', christmas: 'fb-post', halloween: 'fb-post', thanksgiving: 'fb-post', 'youtube-banner': 'yt-banner', 'facebook-cover': 'fb-cover', 'x-header': 'x-header',
  'linkedin-banner': 'li-banner', 'podcast-cover': 'podcast-cover', 'instagram-post': 'ig-post', 'facebook-post': 'fb-post', story: 'story', poster: 'a3', flyer: 'a5', condolence: 'fb-post',
};

/** ll(cat)(id, layout, palette, fonts, title, tags, copy, preset?) — English entry with enriched tags. */
export const ll =
  (cat: string) =>
  (id: string, layout: string, pal: string, fonts: string, title: string, tags: string[], copy: Copy, preset?: string): Entry => {
    const style = STYLE[layout] ?? 'plain';
    const topics = tags.filter((t) => t.startsWith('topic:')).map((t) => t.slice(6));
    const st = STYLE_TOPIC[style];
    if (st && !topics.includes(st)) topics.push(st);
    const pid = preset ?? DEF_PRESET[cat] ?? '';
    const all = [
      ...tags.filter((t) => !t.startsWith('topic:')), ...topics.map((t) => `topic:${t}`), ...topics.flatMap((t) => TOPIC[t] ?? []), ...(CAT[cat] ?? []), ...STYLE_WORDS[style],
      ...(PAL[pal] ?? []), ...(FONT[fonts] ?? []), ...(PRESET[pid] ? [PRESET[pid]] : []), ...(copy.slides?.length ? ['multi-page'] : []), 'english', 'template',
    ];
    return { id, cat, layout, pal, fonts, title: { en: title }, tags: [...new Set(all.map((t) => t.toLowerCase()))], locale: 'en', copy, ...(preset ? { preset } : {}) };
  };
