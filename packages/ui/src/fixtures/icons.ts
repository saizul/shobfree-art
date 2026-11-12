import type { IconData, IconSearchEntry } from '@art/schema';

/** Original placeholder glyphs (drawn for this fixture, 24×24, stroke style) until WP3's shards exist. */
const I: Record<string, [string, string, string]> = {
  // name: [category, keywords, body]
  star: ['shapes', 'star favourite rating তারা', '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>'],
  heart: ['shapes', 'heart love like ভালোবাসা', '<path d="M12 20s-7-4.4-9-8.6C1.6 8.4 3.4 5 6.7 5c2 0 3.3 1.2 4.3 2.6C12 6.2 13.3 5 15.3 5c3.3 0 5.1 3.4 3.7 6.4C19 15.6 12 20 12 20z"/>'],
  circle: ['shapes', 'circle round বৃত্ত', '<circle cx="12" cy="12" r="8"/>'],
  square: ['shapes', 'square box বর্গ', '<rect x="4" y="4" width="16" height="16" rx="2"/>'],
  triangle: ['shapes', 'triangle ত্রিভুজ', '<path d="M12 4l9 16H3z"/>'],
  sparkles: ['shapes', 'sparkle shine magic', '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 15l.8 2.2 2.2.8-2.2.8L19 21l-.8-2.2-2.2-.8 2.2-.8z"/>'],
  'arrow-right': ['arrows', 'arrow right next তীর', '<path d="M4 12h16M14 6l6 6-6 6"/>'],
  'arrow-left': ['arrows', 'arrow left back', '<path d="M20 12H4M10 6l-6 6 6 6"/>'],
  'arrow-up': ['arrows', 'arrow up', '<path d="M12 20V4M6 10l6-6 6 6"/>'],
  'arrow-down': ['arrows', 'arrow down', '<path d="M12 4v16M6 14l6 6 6-6"/>'],
  check: ['arrows', 'check tick done ok', '<path d="M4 12.5l5 5L20 6.5"/>'],
  x: ['arrows', 'close cross x', '<path d="M6 6l12 12M18 6L6 18"/>'],
  plus: ['arrows', 'plus add', '<path d="M12 5v14M5 12h14"/>'],
  sun: ['nature', 'sun weather summer সূর্য', '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'],
  moon: ['nature', 'moon night চাঁদ', '<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/>'],
  'moon-star': ['celebration', 'moon star eid crescent ঈদ চাঁদ', '<path d="M17 15A7 7 0 0 1 9 5a7 7 0 1 0 8 10z"/><path d="M18 4l.8 1.8 1.9.3-1.4 1.3.4 1.9L18 8.4l-1.7.9.4-1.9-1.4-1.3 1.9-.3z"/>'],
  cloud: ['nature', 'cloud weather মেঘ', '<path d="M7 18h10a4 4 0 0 0 .6-8A6 6 0 0 0 6.2 9.3 4.4 4.4 0 0 0 7 18z"/>'],
  leaf: ['nature', 'leaf plant eco পাতা', '<path d="M5 19C5 10 10 5 20 4c-1 10-6 15-15 15z"/><path d="M5 19l8-8"/>'],
  flower: ['nature', 'flower spring ফুল', '<circle cx="12" cy="12" r="2.5"/><path d="M12 9.5C10 6 10.5 3.5 12 3.5s2 2.5 0 6M14.5 12c3.5-2 6-1.5 6 0s-2.5 2-6 0M12 14.5c2 3.5 1.5 6 0 6s-2-2.5 0-6M9.5 12c-3.5 2-6 1.5-6 0s2.5-2 6 0"/>'],
  tree: ['nature', 'tree forest গাছ', '<path d="M12 3l6 8h-3l4 6H5l4-6H6z"/><path d="M12 17v4"/>'],
  mountain: ['nature', 'mountain hill পাহাড়', '<path d="M2 20l7-12 4 6 3-4 6 10z"/>'],
  drop: ['nature', 'water drop rain পানি', '<path d="M12 3s7 7.5 7 12a7 7 0 0 1-14 0c0-4.5 7-12 7-12z"/>'],
  flame: ['nature', 'fire flame hot আগুন', '<path d="M12 22c4 0 7-3 7-7 0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-2 2-5 5-5 8 0 4 3 7 7 7z"/>'],
  bolt: ['objects', 'bolt flash power', '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>'],
  home: ['objects', 'home house বাড়ি', '<path d="M4 11l8-7 8 7v9H4z"/><path d="M10 20v-6h4v6"/>'],
  phone: ['business', 'phone call contact ফোন', '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z"/>'],
  mail: ['business', 'mail email letter', '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>'],
  'map-pin': ['travel', 'location pin map ঠিকানা', '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>'],
  calendar: ['business', 'calendar date event তারিখ', '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>'],
  clock: ['business', 'clock time সময়', '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'],
  briefcase: ['business', 'work job office', '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M3 13h18"/>'],
  bag: ['business', 'shopping bag sale', '<path d="M5 8h14l-1 13H6z"/><path d="M9 10V6a3 3 0 0 1 6 0v4"/>'],
  cart: ['business', 'cart shop buy', '<path d="M3 4h2l2.5 11h11L21 7H6.2"/><circle cx="9" cy="19.5" r="1.5"/><circle cx="17" cy="19.5" r="1.5"/>'],
  tag: ['business', 'tag price sale offer অফার', '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.5"/>'],
  camera: ['objects', 'camera photo ছবি', '<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.5" r="3.5"/>'],
  music: ['objects', 'music song গান', '<path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>'],
  book: ['objects', 'book read education বই', '<path d="M4 5a2 2 0 0 1 2-2h14v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5M8 7h8"/>'],
  pencil: ['objects', 'pencil edit write', '<path d="M4 20l1-5L16 4l4 4L9 19z"/><path d="M14 6l4 4"/>'],
  bulb: ['objects', 'idea light bulb', '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.7 1 2.5h6c0-.8.2-1.7 1-2.5A6 6 0 0 0 12 3z"/>'],
  coffee: ['objects', 'coffee tea cup চা', '<path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M17 11h1.5a2.5 2.5 0 0 1 0 5H17M8 3v3M12 3v3"/>'],
  graduation: ['objects', 'graduation school education', '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5M22 9v6"/>'],
  gift: ['celebration', 'gift present উপহার', '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8c-1.5-4-6-4-6-1.5S10 8 12 8zM12 8c1.5-4 6-4 6-1.5S14 8 12 8z"/>'],
  bell: ['celebration', 'bell notification', '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 20a2 2 0 0 0 4 0"/>'],
  trophy: ['celebration', 'trophy winner award', '<path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4M12 14v4M8 21h8M9 18h6"/>'],
  crown: ['celebration', 'crown king queen', '<path d="M3 8l4 4 5-7 5 7 4-4-2 11H5z"/>'],
  user: ['people', 'user person profile', '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'],
  users: ['people', 'users team group', '<circle cx="9" cy="8" r="3.5"/><path d="M2 20a7 7 0 0 1 14 0M16 4.5a3.5 3.5 0 0 1 0 7M18 13.5a7 7 0 0 1 4 6.5"/>'],
  smile: ['people', 'smile happy face', '<circle cx="12" cy="12" r="9"/><path d="M8 14.5a5 5 0 0 0 8 0M9 9.5h.01M15 9.5h.01"/>'],
  chat: ['people', 'chat message comment', '<path d="M4 5h16v11H9l-5 4z"/>'],
  globe: ['travel', 'globe world web', '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/>'],
  car: ['travel', 'car travel গাড়ি', '<path d="M5 16l1.5-6A2 2 0 0 1 8.4 8.5h7.2a2 2 0 0 1 1.9 1.5L19 16"/><rect x="3" y="12" width="18" height="5" rx="1"/><circle cx="7.5" cy="19" r="1.5"/><circle cx="16.5" cy="19" r="1.5"/>'],
  plane: ['travel', 'plane flight travel', '<path d="M2 13l20-8-6 16-4-7z"/><path d="M12 14l10-9"/>'],
};

export const ICON_CATEGORIES = [
  { id: 'shapes', name: { en: 'Shapes', bn: 'আকৃতি' } },
  { id: 'arrows', name: { en: 'Arrows', bn: 'তীর' } },
  { id: 'nature', name: { en: 'Nature', bn: 'প্রকৃতি' } },
  { id: 'celebration', name: { en: 'Celebration', bn: 'উৎসব' } },
  { id: 'business', name: { en: 'Business', bn: 'ব্যবসা' } },
  { id: 'people', name: { en: 'People', bn: 'মানুষ' } },
  { id: 'travel', name: { en: 'Travel', bn: 'ভ্রমণ' } },
  { id: 'objects', name: { en: 'Objects', bn: 'জিনিসপত্র' } },
];

export const ICON_ENTRIES: IconSearchEntry[] = Object.entries(I).map(([name, [cat, kw]]) => [`fx:${name}`, 'fixture', kw, cat]);

export function fixtureIcon(ref: string): IconData | undefined {
  const name = ref.split(':')[1] ?? '';
  const e = I[name];
  return e ? { body: e[2], w: 24, h: 24, mode: 'stroke' } : undefined;
}
