/**
 * W6-I display ads: campaigns, each drawn in all five IAB sizes (300x250, 728x90, 160x600, 300x600, 970x250).
 * Fictional brands, *.example sites, original copy.
 */
import type { Entry } from '../catalog.ts';
import type { Copy } from '../copy.ts';
import { i6, type Tier } from './w6i-tags.ts';

const SIZES: [string, string, string][] = [
  ['ad-mrec', 'box', '300x250'], ['ad-leaderboard', 'lb', '728x90'], ['ad-skyscraper', 'sky', '160x600'], ['ad-halfpage', 'half', '300x600'], ['ad-billboard', 'bill', '970x250'],
];
/** A campaign in every size: `short` overrides copy on the small formats (box / lb / sky). */
function set(slug: string, layout: string, th: string, ty: string, name: string, topics: string | string[], tier: Tier, extra: string[], copy: Copy, o: { anim?: boolean; ph?: string; short?: Partial<Copy> } = {}): Entry[] {
  return SIZES.map(([preset, sfx, label]) => {
    const small = sfx === 'box' || sfx === 'lb' || sfx === 'sky';
    const cp = small && o.short ? { ...copy, ...o.short } : copy;
    return i6('display-ad', `${slug}-${sfx}`, layout, th, ty, `${name} ${label}`, topics, tier, extra, cp, { preset, ...(o.anim ? { anim: true } : {}), ...(o.ph ? { ph: o.ph } : {}) });
  });
}

export const W6I_ADS: Entry[] = [
  ...set('edit-linen', 'i6AdEditorial', 'sand', 'fraunces6', 'Linen Editorial Arch Banner', ['fashion', 'ecommerce'], 'premium', ['editorial', 'arch photo', 'clothing ad'], { brand: 'Fern & Field', kicker: 'Summer linen', head: 'Made for long, slow days', sub: 'Natural flax shirts and dresses. Free returns.', cta: 'Shop linen', price: '$68' }, { ph: 'fashion-01', short: { head: 'Made for slow days' } }),
  ...set('glass-app', 'i6AdGlass', 'lilac', 'syne', 'Notes App Glass Card Banner', ['technology', 'business'], 'professional', ['app ad', 'saas', 'glassmorphism', 'gradient mesh'], { brand: 'Notewell', kicker: 'Annual plan', head: 'Think it. Find it.', sub: 'Notes, tasks and docs synced on every device.', cta: 'Try it free', off: '50%' }, { anim: true }),
  ...set('ticker-sneaker', 'i6AdTicker', 'acid', 'shoulders', 'Sneaker Drop Word Ticker Banner', ['fashion'], 'modern', ['sneakers', 'streetwear', 'ticker', 'bold type'], { brand: 'Stridewell', kicker: 'Weekend drop', head: 'Fresh pairs, fast prices', sub: 'Runners and court shoes from the new season.', cta: 'Shop now', labels: { ribbon: 'Drop' }, price: '$89', old: '$140' }, { anim: true, short: { head: 'Fresh pairs, fast prices' } }),
  ...set('podium-serum', 'i6AdPodium', 'rose', 'gilda', 'Serum Podium Product Banner', ['beauty', 'ecommerce'], 'premium', ['skincare ad', 'product showcase', 'podium'], { brand: 'Nuvelle', kicker: 'New serum', head: 'Glow, gently', sub: 'Vitamin C and niacinamide for brighter skin.', cta: 'Discover', price: '$39', old: '$58', off: '-30%' }, { anim: true, ph: 'beauty-08' }),
  ...set('swiss-bike', 'i6AdSwiss', 'swiss', 'inter', 'Bike Shop Swiss Grid Banner', ['fitness', 'ecommerce'], 'professional', ['bike shop', 'cycling', 'swiss style', 'grid'], { brand: 'Spoke & Co', kicker: 'Ride season', head: 'City bikes, ready to ride', sub: 'Free first service and a fitted lock with every bike.', cta: 'Book a test ride', off: '−25%' }, { short: { cta: 'Test ride' } }),
  ...set('duo-gym', 'i6AdDuotone', 'cobalt', 'league', 'Gym Duotone Photo Banner', ['fitness'], 'premium', ['gym ad', 'duotone', 'membership'], { brand: 'Ironbark Gym', kicker: 'New members', head: 'First month free', sub: 'Classes, open gym and sauna. No joining fee.', cta: 'Claim pass' }, { anim: true, ph: 'fitness' }),
  ...set('count-flash', 'i6AdCountdown', 'noir', 'tight', 'Flash Sale Countdown Banner', ['ecommerce', 'marketing'], 'premium', ['flash sale', 'countdown', 'timer', 'limited time'], { brand: 'Northlane', kicker: 'Flash sale', head: 'Up to 60% off ends tonight', sub: 'Sitewide markdowns on clothing, home and beauty.', cta: 'Shop now', items: ['00|days', '11|hrs', '42|min', '08|sec'] }, { anim: true, short: { head: 'Up to 60% off' } }),
  ...set('saas-crm', 'i6AdSaas', 'corp', 'jakarta', 'Sales CRM Dashboard Banner', ['business', 'technology'], 'professional', ['saas ad', 'crm', 'dashboard', 'b2b'], { brand: 'Pipewise', kicker: 'For small teams', head: 'Close deals faster', sub: 'Pipeline, follow-ups and reports in one simple tool.', cta: 'Start free trial', off: '+38% wins' }, { anim: true, short: { cta: 'Free trial' } }),
  ...set('code-tea', 'i6AdCode', 'forest', 'aleo', 'Tea Shop Promo Code Ticket Banner', ['food', 'ecommerce'], 'professional', ['promo code', 'coupon ad', 'tea shop'], { brand: 'Leaf & Kettle', kicker: 'First order', head: 'Steep a little, save a little', sub: 'Loose-leaf teas and brewing kits, shipped free.', cta: 'Shop tea', off: '15%', labels: { code: 'STEEP15' } }, { short: { head: 'Steep a little, save' } }),
  ...set('luxe-watch', 'i6AdLuxe', 'noir', 'italiana', 'Watchmaker Noir Gold Banner', ['fashion', 'elegant'], 'premium', ['luxury ad', 'watches', 'gold', 'noir'], { brand: 'Maison Ardent', kicker: 'The evening edit', head: 'Time, beautifully kept', sub: 'Hand-finished automatic watches with a lifetime service.', cta: 'Discover', price: 'From $1,250' }, { ph: 'stockfashion-08', short: { price: undefined } }),
  ...set('seq-coffee', 'i6AdSequence', 'clay', 'dela', 'Coffee Club Three Frame Banner', ['food'], 'modern', ['coffee', 'subscription', 'multi frame', 'sequence'], { brand: 'Kettle & Crane', kicker: 'Be honest', head: 'Fresh beans at your door every fortnight', sub: 'Pick a roast, pause any time.', cta: 'Join the club', price: '$14', labels: { hook: 'Still tired by 10 am?' } }, { anim: true, ph: 'coffee', short: { head: 'Fresh beans every fortnight' } }),
  ...set('seq-travel', 'i6AdSequence', 'teal', 'unbounded', 'City Break Three Frame Banner', ['travel'], 'modern', ['travel ad', 'flights', 'multi frame', 'sequence'], { brand: 'Skylark Trips', kicker: 'Spring fares', head: 'Three nights by the sea from $299', sub: 'Flights and hotel, booked together.', cta: 'Find a trip', price: 'From $299', labels: { hook: 'Dreaming of the sea?' } }, { anim: true, ph: 'beach', short: { head: 'Three nights by the sea' } }),
  ...set('review-mattress', 'i6AdReview', 'ivory', 'newsreader', 'Mattress Review Stars Banner', ['lifestyle', 'ecommerce'], 'premium', ['review ad', 'testimonial', 'five stars', 'mattress'], { brand: 'Cloudnine Sleep', quote: 'Best sleep I have had in years', author: 'Dana R., verified buyer', cta: 'Try 100 nights' }, { ph: 'interior' }),
  ...set('split-headphones', 'i6AdSplit', 'citrus', 'bowlby', 'Headphones Colour Split Banner', ['technology', 'music'], 'modern', ['headphones', 'audio', 'colour block', 'price burst'], { brand: 'Aurawave', kicker: 'Sound week', head: 'Noise off, music on', sub: '40-hour battery and active noise cancelling.', cta: 'Buy now', price: '$129', old: '$199', off: '-35%' }, { anim: true, ph: 'tech-01' }),
];
