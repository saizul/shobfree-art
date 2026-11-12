/** W4-I extra campaign + creator variants (fill-ups across categories). All details fictional. */
import type { Entry } from '../catalog.ts';
import { mk, F_SALE, F_IG, F_STORY, F_YT, F_FB } from './w4i-tags.ts';

const sa = mk('sale', F_SALE);
const ig = mk('instagram-post', F_IG);
const st = mk('story', F_STORY, 'story');
const fb = mk('facebook-post', F_FB);
const hl = mk('story', [...F_STORY, 'instagram highlight', 'highlight cover', 'highlight icons', 'icon set'], 'story');
const yt = mk('youtube-thumbnail', F_YT);

export const W4I_EXTRA: Entry[] = [
  st('st4i-tape-cyberweek', 'i4Tape', 'midnight', 'grotesk-plex', 'Cyber week tape story', ['technology', 'ecommerce'], ['cyber week', 'online sale', 'tech deals', 'cyber monday'], { brand: 'Kodo Labs', labels: { tape: 'CYBER WEEK' }, date: 'Dec 1 – 7', off: '-50%', head: 'Seven days of online-only deals', sub: 'New offers unlocked every morning at 9.', cta: 'See today’s deal' }),
  sa('sa4i-spend-bf', 'i4Spend', 'ekushey', 'anton-roboto', 'Black Friday spend and save post', ['ecommerce', 'bold'], ['black friday', 'spend and save', 'tiered discount', 'doorbuster'], { brand: 'Harbor Outfitters', kicker: 'Black Friday', head: 'Spend more, save more', items: ['Spend $100|$20 OFF', 'Spend $200|$50 OFF', 'Spend $400|$120 OFF'], date: 'Fri – Mon', cta: 'Shop Black Friday' }, 'fb-portrait'),
  ig('ig4i-bento-bts', 'i4Bento', 'sunshine', 'fredoka-nunito', 'Back to school bento post', ['education', 'kids'], ['back to school', 'bento grid', 'school supplies', 'stationery'], { brand: 'Paper Trail', kicker: 'Back to school', head: 'Ready for day one', off: '25%', sub: 'off backpacks', items: ['Notebooks|ph:notebook-fill', 'Art kits|ph:palette-fill'], date: 'Until Sept 5', cta: 'Shop the list', labels: { photo: 'school' } }, 'ig-portrait'),
  st('st4i-bento-holiday', 'i4Bento', 'crimson', 'playfair-lato', 'Holiday gift bento story', ['celebration', 'ecommerce'], ['holiday sale', 'bento grid', 'gift guide', 'christmas'], { brand: 'Fernhill', kicker: 'Holiday shop', head: 'Gifts for everyone on your list', off: '30%', sub: 'gift sets', items: ['For the cook|ph:cooking-pot-fill', 'For the reader|ph:book-open-fill'], date: 'Free wrap until Dec 24', cta: 'Shop gifts', labels: { photo: 'festival' } }),
  fb('fb4i-refer-salon', 'i4Refer', 'blush', 'playfair-lato', 'Salon referral post', ['beauty', 'marketing'], ['referral', 'refer a friend', 'salon', 'beauty offer'], { brand: 'Studio Fern', kicker: 'Share the glow', head: 'Refer a friend, both get $15 off', items: ['Give $15|ON THEIR FIRST VISIT', 'Get $15|ON YOUR NEXT VISIT'], labels: { steps: 'Share your name|Friend books|You both save' }, note: 'Mention your name at booking', cta: 'Book now' }),
  sa('sa4i-years-3', 'i4Years', 'mint', 'jakarta-jakarta', 'Third anniversary sale post', ['celebration', 'ecommerce'], ['anniversary sale', '3 years', 'thank you sale', 'birthday'], { brand: 'Leaflet', labels: { years: '3', word: 'years' }, kicker: 'Three years of green', head: 'Thank you for growing with us', off: '20% OFF PLANTS', date: 'This weekend', cta: 'Shop the sale' }, 'fb-portrait'),
  hl('hl4i-ring-photo', 'i4Highlights', 'mono', 'montserrat-opensans', 'Photographer highlight cover set', ['lifestyle', 'minimal'], ['photographer', 'portfolio', 'bookings', 'creative'], { labels: { style: 'ring' }, items: ['Portfolio|ph:camera-fill', 'Weddings|ph:heart-fill', 'Prices|ph:tag-fill', 'Reviews|ph:star-fill', 'Book|ph:calendar-check-fill', 'Gear|ph:aperture-fill'] }),
  hl('hl4i-solid-bakery', 'i4Highlights', 'terracotta', 'fredoka-nunito', 'Bakery highlight cover set', ['food', 'bold'], ['bakery', 'cakes', 'orders', 'menu'], { labels: { style: 'solid' }, items: ['Cakes|ph:cake-fill', 'Bread|ph:bread-fill', 'Orders|ph:shopping-bag-fill', 'Menu|ph:list-fill', 'Visit|ph:storefront-fill', 'Events|ph:confetti-fill'] }),
  yt('yt4i-arrow-garden', 'i4YtArrow', 'forest', 'anton-roboto', 'Garden hack thumbnail', ['nature', 'lifestyle'], ['garden hack', 'balcony garden', 'arrow', 'tips'], { kicker: 'GARDEN HACK', head: 'Grow twice|*as many|tomatoes', labels: { photo: 'produce' } }),
  yt('yt4i-arrow-coffee', 'i4YtArrow', 'terracotta', 'oswald-sourcesans', 'Coffee mistake thumbnail', ['food', 'lifestyle'], ['coffee', 'brewing mistake', 'arrow', 'home barista'], { kicker: 'HOME BARISTA', head: 'You are|*grinding|it wrong', labels: { photo: 'coffee' } }),
];
