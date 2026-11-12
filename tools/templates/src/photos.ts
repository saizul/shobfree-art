/**
 * CC0 / public-domain photos for templates (WP10-A). Source of truth: art/data/photos-credits.json
 * (written by tools/templates/scripts/photos-*.mjs; files served from /templates/assets/<id>.webp).
 *
 * Slot matching (kit.photo): PHOTO_BY_TEMPLATE[templateId] -> hint (theme or photo id) -> template tags
 * (through ALIASES) -> no photo (vector placeholder). 'none' anywhere keeps the placeholder.
 */
import credits from '../../../data/photos-credits.json';

export interface Photo { id: string; w: number; h: number; themes: string[] }
interface CreditRow { id: string; themes: string[]; w?: number; h?: number }

export const PHOTOS: Photo[] = (credits.photos as CreditRow[])
  .filter((p) => p.w && p.h)
  .map((p) => ({ id: p.id, w: p.w!, h: p.h!, themes: p.themes }));
const BY_ID = new Map(PHOTOS.map((p) => [p.id, p]));
export const PHOTO_THEMES = [...new Set(PHOTOS.flatMap((p) => p.themes))].sort();

export const photoUrl = (p: Photo) => `/templates/assets/${p.id}.webp`;

/** Template tag -> photo theme. */
export const ALIASES: Record<string, string> = {
  restaurant: 'food', biryani: 'food', recipe: 'food', cooking: 'food', menu: 'food', grocery: 'food', 'street-food': 'food',
  cafe: 'coffee', 'cold-brew': 'coffee', bakery: 'bakery', cake: 'bakery', sweets: 'bakery',
  plant: 'plants', 'plant-shop': 'plants', garden: 'plants', florist: 'flowers',
  clothing: 'fashion', boutique: 'fashion', tailor: 'fashion', furniture: 'interior', home: 'interior',
  gym: 'fitness', running: 'fitness', sport: 'sports', cricket: 'sports', football: 'sports',
  tour: 'travel', trip: 'travel', vlog: 'travel', bookclub: 'books', 'book-fair': 'books', library: 'books',
  office: 'workspace', freelancer: 'workspace', 'web-design': 'workspace', review: 'tech', gadget: 'tech', apps: 'tech',
  skincare: 'beauty', salon: 'beauty', concert: 'music', band: 'music', 'real-estate': 'realestate', property: 'realestate',
  baby: 'kids', kids: 'kids', school: 'school', education: 'school', exam: 'school', coaching: 'school',
  sreemangal: 'bangladesh', river: 'bangladesh', village: 'bangladesh',
};

/** Per-template choices (theme, photo id, list of ids per slot, or 'none'). */
export const PHOTO_BY_TEMPLATE: Record<string, string | string[]> = {
  // social
  'fb-weekend-market': 'food', 'fb-bakery-photo': 'bakery-12', 'fb-plant-shop': 'plants-02', 'ig-coffee-launch': 'coffee', 'ig-bookclub': 'books',
  'ig-handmade-bn': 'fashion', 'an-new-branch-bn': 'interior', 'sale-headphones': 'tech', 'sale-grocery-bn': 'food',
  'ig-skincare': 'beauty',
  // story / youtube
  'st-travel-wave': 'tea-05', 'st-event-card': 'music', 'st-class-card-bn': 'workspace', 'yt-study-bn': 'books',
  'yt-tech-review': 'tech', 'yt-vlog-bn': 'mountain', 'yt-top-ten': 'tech', 'yt-vs': 'none',
  // print and decks
  'fl-fitness': 'fitness', 'fl-coaching-bn': 'books', 'fl-cleaning': 'interior-01', 'po-music-fest': 'music',
  'iv-aqiqah-bn': 'flowers', 'iv-arch-baby': 'flowers', 'po-book-fair-bn': 'books',
  'pr-clean-pitch': 'tech', 'pr-bold-report': 'city', 'pr-clean-bn-class': 'plants', 'pr-bold-bn-ngo': 'bangladesh',
  'pr-clean-marketing': 'bakery', 'pr-bold-workshop': 'books',
  // portrait frames stay intentional placeholders
  'bd-photo-en': 'none', 'bd-photo-bn': 'none', 'bd-photo-office': 'none', 'cd-calm-bn': 'none', 'cd-calm-milad-bn': 'none', 'cd-calm-en': 'none',
  // WP10-B templates whose generic theme hint does not fit the copy
  'fb2-bento-bakery': 'bakery-13', 'st2-product-bag': 'fashion-03', 'ig2-saree-bn': 'none', 'ig2-workshop-launch': 'tech-01',
  'yt2-burst-food-bn': 'food', 'sa2-price-honey-bn': 'none', 'sa2-price-watch': 'none', 'yt2-word-review': 'none',
  // covers and profile headers
  'bn-cover-cafe': 'coffee', 'bn-shop-bn': 'food', 'li-designer': 'workspace', 'li-company': 'city', 'li-consultant': 'city',
  'li-writer-bn': 'books', 'x-photographer': 'city-17', 'x-food-bn': 'food', 'x-podcast': 'music', 'li-teacher-bn': 'books', 'x-news-bn': 'city-16', 'x-startup': 'tech',
};

/** Preferred focal point (0..1 of the source) for photos whose subject is off-centre. */
export const FOCUS: Record<string, [number, number]> = {};

function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

const themeOf = (t: string) => ALIASES[t] ?? t;

/**
 * Choose a photo for slot `slot` of template `tid`. Returns undefined to keep the placeholder.
 * `used` avoids repeating a photo inside one template.
 */
export function pickPhoto(hint: string | undefined, tid: string, tags: string[], slot: number, used: Set<string>): Photo | undefined {
  const per = PHOTO_BY_TEMPLATE[tid];
  const perSlot = Array.isArray(per) ? per[slot] ?? per[per.length - 1] : per;
  // curated per-template picks win over the layout's generic theme hint
  const want = perSlot ?? hint;
  if (want === 'none') return undefined;
  if (want && BY_ID.has(want)) return BY_ID.get(want);
  const themes = want ? [themeOf(want)] : tags.map(themeOf).filter((t) => PHOTO_THEMES.includes(t));
  for (const th of themes) {
    const pool = PHOTOS.filter((p) => p.themes.includes(th) && !used.has(p.id));
    if (pool.length) return pool[hash(`${tid}:${slot}`) % pool.length];
  }
  return undefined;
}

/** Cover crop (source px) of photo p for a w x h box, around the focal point. */
export function coverCrop(p: Photo, w: number, h: number, focus = FOCUS[p.id] ?? [0.5, 0.5]) {
  const ar = w / h;
  let cw = p.w, ch = p.w / ar;
  if (ch > p.h) { ch = p.h; cw = p.h * ar; }
  const x = Math.min(Math.max(focus[0] * p.w - cw / 2, 0), p.w - cw);
  const y = Math.min(Math.max(focus[1] * p.h - ch / 2, 0), p.h - ch);
  const r = (v: number) => Math.round(v);
  return { x: r(x), y: r(y), w: r(cw), h: r(ch) };
}
