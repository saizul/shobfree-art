/** W4-F style-led sets: minimal, bold & vibrant, elegant & luxury, retro & vintage (English, social formats). Fictional brands. */
import type { Entry } from '../catalog.ts';
import { mk } from './w4f-def.ts';

const ig = mk('instagram-post'), fb = mk('facebook-post'), st = mk('story'), pin = mk('pinterest-pin'), xp = mk('x-post'), li = mk('linkedin-post');
const MI = (...t: string[]) => ['topic:minimal', 'minimal', 'clean', 'simple', ...t];
const BO = (...t: string[]) => ['topic:bold', 'bold', 'vibrant', 'colourful', ...t];
const EL = (...t: string[]) => ['topic:elegant', 'elegant', 'luxury', 'premium', ...t];
const RT = (...t: string[]) => ['topic:retro', 'retro', 'vintage', ...t];

export const W4F_STYLE_SOCIAL: Entry[] = [
  ig('ig4f-min-studio', 'f4Swiss', 'mono', 'grotesk-plex', 'Minimal design studio post', MI('design studio', 'portfolio', 'swiss style', 'topic:business'), {
    labels: { num: '24' }, kicker: 'Studio notes', head: 'Less, but better.', sub: 'Brand identity and editorial design for calm, confident companies.', items: ['Since|2014', 'Based in|Port Ellery'], brand: 'Form & Field', web: 'formfield.example',
  }),
  st('st4f-min-exhibit', 'f4Swiss', 'paper', 'dmserif-dmsans', 'Minimal exhibition story', MI('exhibition', 'gallery', 'art show', 'topic:lifestyle'), {
    labels: { num: '07', face: 'dmserif' }, kicker: 'New exhibition', head: 'Quiet Objects', sub: 'Ceramics and light by Hana Ito. 7 March – 20 April.', items: ['Gallery|North Wing', 'Entry|Free'], brand: 'Lantern Gallery', web: 'lanterngallery.example',
  }, 'story'),
  fb('fb4f-min-launch', 'f4Swiss', 'slate', 'jakarta-jakarta', 'Minimal product launch post', MI('product launch', 'announcement', 'modern', 'topic:technology'), {
    labels: { num: 'v2' }, kicker: 'Available today', head: 'Notes, rebuilt from scratch.', sub: 'Faster sync, offline mode and a calmer interface.', items: ['Price|Free', 'Platforms|Web, iOS, Android'], brand: 'Paperleaf', web: 'paperleaf.example',
  }, 'fb-portrait'),
  li('li4f-min-report', 'f4Swiss', 'mono', 'grotesk-plex', 'Minimal annual report teaser post', MI('annual report', 'corporate', 'numbers', 'topic:business'), {
    labels: { num: '2027' }, kicker: 'Annual report', head: 'A year of steady growth', sub: 'Read the full report on our website.', items: ['Revenue|+18%', 'Team|142 people'], brand: 'Northline Studio', web: 'northline.example',
  }),
  pin('pin4f-min-quote', 'f4Swiss', 'stone', 'cormorant-vibes', 'Minimal reminder pin', MI('reminder', 'slow living', 'mindful', 'topic:lifestyle', 'topic:motivation'), {
    labels: { num: '—', face: 'cormorant' }, kicker: 'Note to self', head: 'Do one thing at a time, and do it slowly.', sub: 'A small reminder for busy weeks.', items: ['Day|Monday', 'Mood|Unhurried'], brand: 'Slow Studio',
  }, 'pinterest'),

  ig('ig4f-bold-sale', 'f4Bold', 'crimson', 'anton-roboto', 'Bold weekend sale post', BO('sale', 'weekend sale', 'discount', 'topic:marketing'), {
    labels: { lines: 'Big / Weekend / Sale' }, kicker: 'Up to 50% off', sub: 'Everything in store, Friday to Sunday only.', brand: 'Northside Supply', web: 'northside.example', cta: 'Shop now',
  }),
  st('st4f-bold-gym', 'f4Bold', 'lime', 'anton-roboto', 'Bold gym motivation story', BO('gym', 'motivation', 'workout', 'topic:fitness'), {
    labels: { lines: 'Show / Up / Again' }, kicker: 'Monday', sub: 'Your future self is already proud of you.', brand: 'Iron Harbor Gym', web: 'ironharbor.example',
  }, 'story'),
  xp('xp4f-bold-hackathon', 'f4Bold', 'royal', 'anton-roboto', 'Bold hackathon announcement post', BO('hackathon', 'tech event', 'coding', 'topic:technology'), {
    labels: { lines: 'Build / Ship / Win' }, kicker: '48 hours', sub: 'Riverton Hack Weekend · 22–24 Nov · Free entry, prizes and pizza.', brand: 'Codeyard', web: 'codeyard.example', cta: 'Register',
  }),
  fb('fb4f-bold-concert', 'f4Lineup', 'sunshine', 'anton-roboto', 'Bold block party lineup post', BO('block party', 'street party', 'lineup', 'topic:music'), {
    date: 'Sat 6 Sept · 12–10 PM', head: 'Block Party', sub: 'Music, food trucks and street games', items: ['DJ Kofi', 'The Brass Bunch', 'Lola Grey', 'Northside Steppers', 'Kids Disco', 'Open Mic Hour'], place: 'Mill Street, Northside', cta: 'Free entry', labels: { face: 'luckiest' },
  }, 'fb-portrait'),
  pin('pin4f-bold-colour', 'f4Bold', 'candy', 'anton-roboto', 'Bold colour trend pin', BO('colour trend', 'interior', 'design inspiration', 'topic:lifestyle'), {
    labels: { lines: 'Colour / Is / Back / Loud' }, kicker: 'Trend report', sub: 'Pinks, tangerines and electric blues are taking over living rooms this season.', brand: 'Hue House', web: 'huehouse.example',
  }, 'pinterest'),

  ig('ig4f-el-dinner', 'f4Gilded', 'midnight', 'cinzel-garamond', 'Elegant tasting dinner post', EL('tasting menu', 'fine dining', 'dinner', 'topic:food'), {
    kicker: 'An evening of seven courses', head: 'The Winter Table', quote: 'by Chef Amara Diallo', sub: 'Seasonal tasting menu with paired wines.', date: 'Fri 12 Dec', time: '7:30 PM', brand: 'Maison Lumen',
  }),
  st('st4f-el-jewellery', 'f4Gilded', 'ivory', 'cormorant-vibes', 'Elegant jewellery collection story', EL('jewellery', 'collection launch', 'gold', 'topic:fashion'), {
    kicker: 'New collection', head: 'Aurelia', quote: 'Fine gold, made slowly', sub: 'Hand-finished rings and pendants in recycled gold.', place: 'Available in our Bond Street atelier', brand: 'Atelier Solenne',
  }, 'story'),
  fb('fb4f-el-gala', 'f4Gilded', 'royal', 'cinzel-garamond', 'Elegant gala evening post', EL('gala', 'black tie', 'evening event', 'topic:nonprofit'), {
    kicker: 'You are invited', head: 'The Starlight Gala', quote: 'An evening for brighter futures', sub: 'Dinner, live music and an auction in aid of Bright Futures Trust.', date: 'Sat 31 Jan', time: '7 PM', place: 'The Grand Conservatory', brand: 'Black tie',
  }, 'fb-portrait'),
  li('li4f-el-advisory', 'f4Gilded', 'ivory', 'playfair-lato', 'Elegant private advisory post', EL('private client', 'advisory', 'wealth', 'topic:finance', 'topic:business'), {
    kicker: 'Private client services', head: 'Thoughtful advice, for generations', quote: 'Since 1962', sub: 'Planning, trusts and family governance.', brand: 'Hartwell & Rowe',
  }),
  pin('pin4f-el-spa', 'f4Gilded', 'blush', 'cormorant-vibes', 'Elegant spa ritual pin', EL('spa', 'wellness ritual', 'self care', 'topic:beauty', 'topic:health'), {
    kicker: 'The signature ritual', head: 'Ninety minutes of stillness', quote: 'Rose & sandalwood', sub: 'Warm stone massage, facial and herbal tea in our garden suite.', place: 'Book at the front desk', brand: 'Velvet Leaf Spa',
  }, 'pinterest'),

  ig('ig4f-retro-diner', 'f4Badge', 'crimson', 'alfa-worksans', 'Retro diner badge post', RT('diner', 'burgers', 'milkshakes', 'topic:food'), {
    kicker: 'Since forever', head: 'Mel’s Corner Diner', head2: 'Shakes · Burgers · Pie', labels: { face: 'shrikhand', since: 'Open 7 days' }, sub: 'Thick shakes, smash burgers and pie by the slice.', date: 'Open 7 AM – 11 PM', place: '88 Route Road', web: 'melsdiner.example',
  }),
  st('st4f-retro-roller', 'f4Sunset', 'dusk', 'alfa-worksans', 'Retro roller disco story', RT('roller disco', '80s', 'party', 'skating', 'topic:music'), {
    kicker: 'Roller disco', head: 'Skate Night', sub: 'Disco lights, 80s hits and skate hire included.', date: 'Fri 17 Jan', time: '7–11 PM', place: 'Riverton Rink', labels: { face: 'righteous' },
  }, 'story'),
  fb('fb4f-retro-market', 'f4Badge', 'terracotta', 'alfa-worksans', 'Vintage flea market post', RT('flea market', 'vintage finds', 'second hand', 'topic:lifestyle'), {
    kicker: 'Second Sunday', head: 'Vintage Flea', head2: 'Records · Decor · Denim', labels: { face: 'ultra', since: 'Every month' }, sub: 'Sixty stalls of records, furniture and vintage clothes.', date: 'Sun 12 Jan, 9 AM – 3 PM', place: 'Old Tram Depot', web: 'vintageflea.example',
  }, 'fb-portrait'),
  pin('pin4f-retro-road-trip', 'f4Sunset', 'sunshine', 'alfa-worksans', 'Retro road trip playlist pin', RT('road trip', 'playlist', 'summer', 'topic:travel', 'topic:music'), {
    kicker: 'Side A', head: 'Road Trip Classics', sub: 'Thirty sing-along songs for the long way round.', date: 'Playlist', time: '1 hr 52 min', place: 'Listen on our site', labels: { face: 'shrikhand' },
  }, 'pinterest'),
  xp('xp4f-retro-cinema', 'f4Sunset', 'crimson', 'alfa-worksans', 'Retro outdoor cinema post', RT('outdoor cinema', 'movie night', 'drive-in', 'topic:lifestyle'), {
    kicker: 'Summer screenings', head: 'Drive-in Movie Night', sub: 'Classic films under the stars. Popcorn included.', date: 'Fridays in July', time: 'Gates 8 PM', place: 'Lakeside Field', labels: { face: 'righteous' },
  }),
];
