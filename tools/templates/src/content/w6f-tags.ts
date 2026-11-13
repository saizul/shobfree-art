/**
 * W6-F entry helper: id prefix per category, palette + font pair derived from the W6-F theme / type system (labels.th /
 * labels.ty), quality tier (`style:premium|professional|modern` + human style words), format / size / topic synonyms,
 * colour + mood words, animation words. No counts in any title, tag or copy.
 */
import type { Entry } from '../catalog.ts';
import type { Copy } from '../copy.ts';
import { THEMES6, TYPES6 } from '../layouts/w6f-kit.ts';

export type Cat6 = 'flyer' | 'poster' | 'brochure' | 'menu';
export type Tier = 'premium' | 'professional' | 'modern';

const FORMAT: Record<Cat6, string[]> = {
  flyer: ['flyer', 'leaflet', 'handout', 'printable flyer', 'promo flyer', 'event flyer'],
  poster: ['poster', 'wall poster', 'printable poster', 'event poster', 'bulletin board'],
  brochure: ['brochure', 'pamphlet', 'leaflet', 'booklet', 'printable brochure'],
  menu: ['menu', 'restaurant menu', 'food menu', 'printable menu', 'menu card'],
};
const SIZE: Record<string, string[]> = {
  a5: ['a5', 'a5 flyer', 'half page'], a4: ['a4', 'a4 size'], a3: ['a3', 'a3 poster', 'large poster'], dl: ['dl', 'rack card', 'tall', 'slim'],
  'brochure-trifold': ['tri-fold', 'trifold', 'three panel', 'folded brochure', 'a4 landscape'],
};
const TOPIC: Record<string, string[]> = {
  business: ['business', 'company', 'small business', 'services'],
  marketing: ['marketing', 'promotion', 'advertising', 'campaign'],
  ecommerce: ['shop', 'store', 'retail', 'product'],
  lifestyle: ['lifestyle', 'living', 'wellbeing'],
  fashion: ['fashion', 'style', 'clothing', 'boutique'],
  beauty: ['beauty', 'salon', 'spa', 'skincare'],
  food: ['food', 'restaurant', 'cafe', 'dining'],
  travel: ['travel', 'tourism', 'holiday', 'trip'],
  'real-estate': ['real estate', 'property', 'home for sale', 'open house'],
  finance: ['finance', 'money', 'accounting', 'investing'],
  technology: ['technology', 'tech', 'software', 'digital'],
  health: ['health', 'wellness', 'clinic', 'medical'],
  fitness: ['fitness', 'gym', 'workout', 'sport'],
  education: ['education', 'school', 'course', 'class', 'learning'],
  music: ['music', 'concert', 'live music', 'gig'],
  art: ['art', 'exhibition', 'gallery', 'creative'],
  nature: ['nature', 'outdoors', 'garden', 'botanical'],
  celebration: ['celebration', 'party', 'event', 'festival'],
  nonprofit: ['nonprofit', 'charity', 'community', 'fundraiser'],
  community: ['community', 'local', 'neighbourhood', 'town'],
  science: ['science', 'stem', 'research', 'lab'],
  sports: ['sports', 'race', 'tournament', 'team'],
  film: ['film', 'cinema', 'movie', 'screening'],
  theatre: ['theatre', 'play', 'stage', 'performance'],
  elegant: ['elegant', 'luxury', 'classy'],
  minimal: ['minimal', 'simple', 'clean'],
  bold: ['bold', 'statement', 'eye catching'],
  retro: ['retro', 'vintage', 'throwback'],
};
const TIER: Record<Tier, string[]> = {
  premium: ['style:premium', 'premium', 'luxury', 'high end', 'refined'],
  professional: ['style:professional', 'professional', 'corporate', 'business style', 'clean layout'],
  modern: ['style:modern', 'modern', 'trendy', 'contemporary', 'bold design'],
};
const ANIM = ['animated', 'animation', 'motion', 'motion graphics', 'gif', 'video', 'mp4', 'digital signage', 'screen'];
const VALID = new Set('business marketing ecommerce technology science news politics education health fitness beauty fashion lifestyle food travel real-estate finance music gaming kids nature love celebration memorial motivation humor religion nonprofit minimal bold elegant retro'.split(' '));
const PREFIX: Record<Cat6, string> = { flyer: 'fl', poster: 'po', brochure: 'br', menu: 'mn' };
const DEF_PRESET: Record<Cat6, string> = { flyer: 'a5', poster: 'a3', brochure: 'brochure-trifold', menu: 'a4' };

export interface Opt { preset?: string; anim?: boolean; ph?: string }

/**
 * One W6-F entry. id = <fl|po|br|mn>6f-<slug>. `th` theme id, `ty` type id (from w6f-kit), `ph` photo hint(s) for the
 * layout (comma list: theme, photo id or 'none').
 */
export function f6(cat: Cat6, slug: string, layout: string, th: string, tyId: string, title: string, topics: string | string[], tier: Tier, extra: string[], copy: Copy, o: Opt = {}): Entry {
  const T = THEMES6[th];
  const Y = TYPES6[tyId];
  if (!T) throw new Error(`w6f: unknown theme ${th}`);
  if (!Y) throw new Error(`w6f: unknown type ${tyId}`);
  const preset = o.preset ?? DEF_PRESET[cat];
  const tl0 = Array.isArray(topics) ? topics : [topics];
  const ALIAS: Record<string, string> = { film: 'music', theatre: 'music', art: 'elegant', community: 'nonprofit', sports: 'fitness' };
  const tl = tl0.some((t) => VALID.has(t)) ? tl0 : [...tl0, ...tl0.map((t) => ALIAS[t]).filter((x): x is string => !!x)];
  if (!tl.some((t) => VALID.has(t))) throw new Error(`w6f: ${slug} has no valid topic`);
  const tags = [
    ...FORMAT[cat], ...(SIZE[preset] ?? []), ...tl.filter((t) => VALID.has(t)).map((t) => `topic:${t}`), ...tl.flatMap((t) => TOPIC[t] ?? [t]),
    ...TIER[tier], ...extra, ...T.words, T.mood, Y.word, 'print ready', 'editable', 'english',
    ...(o.anim ? [...ANIM, `animated ${cat}`] : []),
  ];
  return {
    id: `${PREFIX[cat]}6f-${slug}`, cat, layout, pal: T.pal, fonts: Y.pair, preset,
    title: { en: title },
    tags: [...new Set(tags.map((x) => x.toLowerCase()))],
    locale: 'en',
    copy: { ...copy, labels: { ...(copy.labels ?? {}), th, ty: tyId, ...(o.anim ? { anim: '1' } : {}), ...(o.ph ? { ph: o.ph } : {}) } },
  };
}
