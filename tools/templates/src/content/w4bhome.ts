/** W4-B real estate templates (English). Agencies, agents, addresses, prices and sites are fictional. */
import type { Entry } from '../catalog.ts';
import { def } from './def.ts';

const ig = def('instagram-post'), fb = def('facebook-post'), st = def('story'), pin = def('pinterest-pin');
const sa = def('sale'), bn = def('banner'), fl = def('flyer'), po = def('poster'), cp = def('coupon'), pl = def('price-list');
const T = (...t: string[]) => ['topic:real-estate', ...t];
const AG = { name: 'Nora Lindqvist', role: 'Keystone Realty', phone: '+1 555 0110' };

export const W4B_HOME: Entry[] = [
  ig('ig4b-list-house', 'b4Listing', 'slate', 'jakarta-jakarta', ['Just listed house post', 'নতুন বাড়ির লিস্টিং পোস্ট'], T('listing', 'house', 'for sale'), 'en', {
    kicker: 'Just listed', brand: 'Keystone Realty', price: '$685,000', head: 'Bright family home with a big garden', place: '14 Maple Grove, Riverside', stats: [{ v: '4', l: 'Beds' }, { v: '3', l: 'Baths' }, { v: '2,150', l: 'Sq ft' }, { v: '2', l: 'Garage' }], ...AG, labels: { photo: 'realestate-06' },
  }),
  ig('ig4b-list-apartment', 'b4Listing', 'ivory', 'dmserif-dmsans', ['Apartment for rent post', 'অ্যাপার্টমেন্ট ভাড়া পোস্ট'], T('listing', 'apartment', 'for rent'), 'en', {
    kicker: 'For rent', brand: 'Keystone Realty', price: '$2,400/mo', head: 'Corner flat with city views', place: 'Unit 9B, 300 Harbour Road', stats: [{ v: '2', l: 'Beds' }, { v: '1', l: 'Bath' }, { v: '940', l: 'Sq ft' }, { v: 'Yes', l: 'Parking' }], icons: ['lucide:bed-double', 'lucide:bath', 'lucide:ruler', 'lucide:car'], ...AG, labels: { photo: 'rooms' },
  }, 'ig-portrait'),
  ig('ig4b-open-house', 'b4OpenHouse', 'forest', 'dmserif-dmsans', ['Open house post', 'ওপেন হাউস পোস্ট'], T('open house', 'event'), 'en', {
    kicker: 'You are invited', head: 'Open house', time: 'Sunday, 1 – 4 PM', place: '27 Cedar Lane, Hillcrest', price: '$540,000', name: 'Nora Lindqvist', phone: '+1 555 0110', labels: { day: '12', month: 'October', photo: 'realestate-04' },
  }),
  ig('ig4b-sold', 'b4ProductHero', 'mono', 'grotesk-plex', ['Sold property post', 'বিক্রি হয়েছে পোস্ট'], T('sold', 'milestone'), 'en', {
    brand: 'Keystone Realty', kicker: 'Sold', head: 'Sold in 9 days', sub: 'Congratulations to the Mensah family on their new home on Birch Street.', price: 'SOLD', cta: 'Get a free valuation', web: 'keystone.example', labels: { photo: 'realestate-02' },
  }),
  ig('ig4b-steps-buying', 'b4Steps', 'sky', 'jakarta-jakarta', ['Home buying steps post', 'বাড়ি কেনার ধাপ পোস্ট'], T('tips', 'first home', 'buying'), 'en', {
    kicker: 'First-time buyers', head: 'Buying a home in 4 steps', items: ['Get pre-approved|Know your real budget', 'Pick your must-haves|And your nice-to-haves', 'View and offer|We negotiate for you', 'Inspect and close|Keys in about 30 days'], brand: 'Keystone Realty', web: 'keystone.example', labels: { photo: 'realestate-05' },
  }),
  ig('ig4b-review-agent', 'b4Review', 'slate', 'dmserif-dmsans', ['Real estate agent review post', 'এজেন্ট রিভিউ পোস্ট'], T('review', 'testimonial', 'agent'), 'en', {
    quote: 'Nora found us the house we did not know we needed and got it under budget.', author: 'Sam & Priya', role: 'Bought in Hillcrest, 2026', brand: 'Keystone Realty', labels: { photo: 'realestate-01' },
  }),
  fb('fb4b-list-condo', 'b4Listing', 'paper', 'playfair-lato', ['Price reduced listing post', 'দাম কমানো লিস্টিং পোস্ট'], T('listing', 'condo', 'price reduced'), 'en', {
    kicker: 'Price reduced', brand: 'Keystone Realty', price: '$399,000', head: 'Modern duplex near the waterfront', place: '5 Dockside Mews', stats: [{ v: '3', l: 'Beds' }, { v: '2', l: 'Baths' }, { v: '1,480', l: 'Sq ft' }, { v: '1', l: 'Garage' }], ...AG, labels: { photo: 'realestate-07' },
  }, 'fb-portrait'),
  fb('fb4b-stat-rates', 'b4StatDonut', 'forest', 'grotesk-plex', ['Housing market fact post', 'হাউজিং মার্কেট তথ্য পোস্ট'], T('market update', 'education', 'topic:finance'), 'en', {
    brand: 'Keystone Realty', kicker: 'Market update', stats: [{ v: '62%', l: 'sold over asking' }], head: 'Most Riverside homes sold over asking this quarter', sub: 'Well-priced homes still move fast. Ask us what yours could fetch.', note: 'Sample figures for illustration.',
  }),
  fb('fb4b-compare-rent', 'b4Compare', 'sky', 'grotesk-plex', ['Rent vs buy post', 'ভাড়া বনাম কেনা পোস্ট'], T('education', 'renting', 'buying', 'topic:finance'), 'en', {
    kicker: 'Big question', head: 'Rent or buy?', labels: { left: 'Renting', right: 'Buying' },
    items: ['Upfront cost|Deposit, 1–2 months|Down payment, 5–20%', 'Flexibility|Move when lease ends|Selling takes time', 'Repairs|Landlord pays|You pay', 'Builds equity|No|Yes'], note: 'Thinking about it? Book a free 20-minute chat.', brand: 'Keystone Realty',
  }, 'fb-portrait'),
  fb('fb4b-perks-agency', 'b4Perks', 'ivory', 'dmserif-dmsans', ['Selling with an agent post', 'বিক্রয় সেবা পোস্ট'], T('selling', 'services'), 'en', {
    kicker: 'Selling with Keystone', head: 'What we do for sellers', items: ['Free valuation|In 48 hours', 'Pro photos|And a floor plan', 'Weekend viewings|We host, you relax', 'Fixed fee|No surprises at closing'], icons: ['lucide:calculator', 'lucide:camera', 'lucide:key', 'lucide:shield-check'], brand: 'Keystone Realty', web: 'keystone.example',
  }),
  st('st4b-list-story', 'b4Listing', 'slate', 'jakarta-jakarta', ['Listing story', 'লিস্টিং স্টোরি'], T('story', 'listing', 'for sale'), 'en', {
    kicker: 'New on the market', brand: 'Keystone Realty', price: '$725,000', head: 'Light-filled modern home', place: '3 Ridge View, Hillcrest', stats: [{ v: '4', l: 'Beds' }, { v: '3', l: 'Baths' }, { v: '2,400', l: 'Sq ft' }, { v: '2', l: 'Garage' }], ...AG, labels: { photo: 'realestate-05' },
  }, 'story'),
  st('st4b-open-story', 'b4OpenHouse', 'terracotta', 'dmserif-dmsans', ['Open house story', 'ওপেন হাউস স্টোরি'], T('story', 'open house'), 'en', {
    kicker: 'Open house', head: 'Come and see it this Saturday', time: 'Saturday 11 AM – 2 PM', place: '41 Elm Terrace, Old Town', name: 'Nora Lindqvist', phone: '+1 555 0110', price: '$610,000', labels: { day: '08', month: 'March', photo: 'realestate-03' },
  }, 'story'),
  st('st4b-vote-home', 'b4StoryVote', 'ivory', 'dmserif-dmsans', ['Dream home poll story', 'স্বপ্নের বাড়ি ভোট স্টোরি'], T('story', 'poll', 'engagement'), 'en', {
    kicker: 'Dream home', head: 'Classic or modern?', items: ['Classic|Porch, gables, character', 'Modern|Glass, light, clean lines'], brand: 'Keystone Realty', labels: { photo: 'realestate-04', photo2: 'realestate-06' },
  }, 'story'),
  st('st4b-steps-selling', 'b4Steps', 'forest', 'grotesk-plex', ['Selling tips story', 'বিক্রির টিপস স্টোরি'], T('story', 'tips', 'selling'), 'en', {
    kicker: 'Before you list', head: 'Four small fixes that sell homes', items: ['Declutter every surface|Buyers need to imagine', 'Fresh white paint|In the busiest rooms', 'Fix the front door|First impressions count', 'Open every curtain|Light sells'], brand: 'Keystone Realty', web: 'keystone.example', labels: { photo: 'rooms' },
  }, 'story'),
  st('st4b-countdown-launch', 'b4Countdown', 'midnight', 'grotesk-plex', ['New development countdown story', 'নতুন প্রকল্প কাউন্টডাউন'], T('story', 'new development', 'launch'), 'en', {
    kicker: 'Harbour Lofts', head: 'Sales launch weekend', date: 'Show apartment opens Saturday 10 AM', cta: 'Register interest', brand: 'Keystone Realty', labels: { days: '4', unit: 'days to go', photo: 'realestate-08' },
  }, 'story'),
  pin('pin4b-list-staging', 'b4PinList', 'ivory', 'dmserif-dmsans', ['Home staging tips pin', 'হোম স্টেজিং পিন'], T('pinterest', 'staging', 'interior'), 'en', {
    kicker: 'Home staging', head: '3 tricks that make rooms feel bigger', items: ['Raise the curtain rail to the ceiling', 'Use one large rug, not three small ones', 'Lean a big mirror opposite the window'], web: 'keystone.example', labels: { photo1: 'interior-03', photo2: 'interior-01', photo3: 'rooms' },
  }, 'pinterest'),
  pin('pin4b-steps-moving', 'b4Steps', 'terracotta', 'dmserif-dmsans', ['Moving checklist pin', 'বাসা বদলের চেকলিস্ট পিন'], T('pinterest', 'moving', 'checklist'), 'en', {
    kicker: 'Moving day', head: 'The calm moving checklist', items: ['Six weeks out|Book movers, start decluttering', 'Two weeks out|Change your address everywhere', 'One day before|Pack a first-night box', 'Moving day|Meter photos and keys'], brand: 'Keystone Realty', web: 'keystone.example', labels: { photo: 'interior-05' },
  }, 'pinterest'),
  sa('sa4b-tag-homes', 'b4SaleTag', 'slate', 'jakarta-jakarta', ['Agency fee offer post', 'এজেন্সি ফি অফার'], T('sale', 'selling', 'offer'), 'en', {
    brand: 'Keystone Realty', kicker: 'Spring offer', off: '1%', sub: 'selling fee', head: 'List with us before April and pay just 1%', date: 'New instructions only', cta: 'Book a valuation',
  }, 'fb-portrait'),
  sa('sa4b-echo-homes', 'b4SaleEcho', 'forest', 'oswald-sourcesans', ['New homes offer post', 'নতুন বাড়ি অফার পোস্ট'], T('sale', 'new development'), 'en', {
    brand: 'Harbour Lofts', off: '$10K OFF', kicker: 'Launch weekend', head: 'Reserve a loft this weekend and save', date: 'Sat–Sun only · 12 homes available', cta: 'Visit the show flat',
  }),
  bn('bn4b-photo-homes', 'b4BannerPhoto', 'slate', 'dmserif-dmsans', ['Real estate web banner', 'রিয়েল এস্টেট ব্যানার'], T('banner', 'listing', 'web'), 'en', {
    brand: 'Keystone Realty', kicker: 'Find your place', head: 'Homes worth coming home to', sub: '120+ listings across Riverside and Hillcrest', cta: 'Search homes', labels: { photo: 'realestate-06' },
  }, 'web-banner'),
  bn('bn4b-trio-homes', 'b4BannerTrio', 'ivory', 'dmserif-dmsans', ['Featured listings cover banner', 'ফিচার্ড লিস্টিং কভার'], T('banner', 'listing'), 'en', {
    kicker: 'Featured this week', head: 'Three homes we love', off: 'Viewings this Saturday', cta: 'Book a viewing', items: ['Maple Grove|$685K', 'Cedar Lane|$540K', 'Dockside Mews|$399K'], labels: { photo1: 'realestate-04', photo2: 'realestate-01', photo3: 'realestate-07' },
  }, 'fb-cover'),
  fl('fl4b-property-house', 'b4FlyerProperty', 'slate', 'jakarta-jakarta', ['Property for sale flyer', 'বাড়ি বিক্রির ফ্লায়ার'], T('flyer', 'listing', 'for sale'), 'en', {
    kicker: 'For sale', price: '$685,000', head: 'Bright family home with a big garden', place: '14 Maple Grove, Riverside', body: 'A warm, well-kept home on a quiet street, five minutes from the river path and two good schools. Open-plan kitchen, a sunny reading nook and a south-facing garden with space to grow your own.',
    stats: [{ v: '4', l: 'Bedrooms' }, { v: '3', l: 'Bathrooms' }, { v: '2,150', l: 'Square feet' }, { v: '2', l: 'Garage spaces' }], name: 'Nora Lindqvist', role: 'Senior agent, Keystone Realty', phone: '+1 555 0110', email: 'nora@keystone.example', labels: { photo: 'realestate-06', photo2: 'interior-01', photo3: 'interior-05' },
  }, 'a4'),
  fl('fl4b-property-rent', 'b4FlyerProperty', 'forest', 'dmserif-dmsans', ['Apartment for rent flyer', 'অ্যাপার্টমেন্ট ভাড়ার ফ্লায়ার'], T('flyer', 'listing', 'for rent'), 'en', {
    kicker: 'For rent', price: '$2,400 / month', head: 'Corner flat with city views', place: 'Unit 9B, 300 Harbour Road', body: 'Ninth-floor apartment with floor-to-ceiling windows, a new kitchen and a gym in the building. Pets considered. Available from 1 June on a 12-month lease.',
    stats: [{ v: '2', l: 'Bedrooms' }, { v: '1', l: 'Bathroom' }, { v: '940', l: 'Square feet' }, { v: 'Yes', l: 'Parking' }], name: 'Leo Haddad', role: 'Lettings, Keystone Realty', phone: '+1 555 0118', email: 'leo@keystone.example', labels: { photo: 'rooms', photo2: 'interior-07', photo3: 'interior-02' },
  }, 'a5'),
  fl('fl4b-opening-show', 'b4FlyerOpening', 'midnight', 'grotesk-plex', ['Show home opening flyer', 'শো হোম উদ্বোধন ফ্লায়ার'], T('flyer', 'new development', 'open house'), 'en', {
    kicker: 'Show home now open', head: 'Harbour Lofts', sub: 'Thirty-six warehouse-style lofts with roof terraces, minutes from the ferry.', items: ['Prices from $350,000', 'Roof terrace access', 'Bike store and EV charging', 'Completion spring 2027'], icons: ['lucide:tag', 'lucide:sun', 'lucide:bike', 'lucide:calendar'], date: 'Open daily', time: '10 AM – 5 PM', place: '2 Ferry Wharf', labels: { day: '15', month: 'Feb', week: 'Launch', photo: 'realestate-08' },
  }, 'a4'),
  po('po4b-seminar-buyers', 'b4PosterSeminar', 'sky', 'grotesk-plex', ['Home buyer seminar poster', 'বাড়ি ক্রেতা সেমিনার পোস্টার'], T('poster', 'seminar', 'first home', 'topic:finance'), 'en', {
    brand: 'Keystone Realty', kicker: 'Free evening seminar', head: 'First home, explained', sub: 'Mortgages, deposits, offers and the hidden costs nobody mentions.',
    items: ['Nora Lindqvist|Senior agent', 'Femi Adeyemi|Mortgage adviser', 'Clara Wu|Property lawyer', 'Ben Ortiz|Home inspector'], date: 'Thursday 6 March', time: '6:30 – 8:30 PM', place: 'Riverside Library', cta: 'Reserve a seat', price: 'Free · snacks provided',
  }, 'a4'),
  po('po4b-frame-homes', 'b4PosterFrame', 'ivory', 'cinzel-garamond', ['Luxury property poster', 'বিলাসবহুল বাড়ির পোস্টার'], T('poster', 'luxury', 'topic:elegant'), 'en', {
    brand: 'Keystone Private', kicker: 'By appointment', head: 'The Haven Residence', sub: 'Five bedrooms, a heated pool and two acres of mature gardens.', date: 'Private viewings in April', place: 'Hillcrest', cta: 'Request details', labels: { photo: 'realestate-03' },
  }, 'a3'),
  pl('pl4b-tiers-agent', 'b4PriceTiers', 'slate', 'jakarta-jakarta', ['Selling packages pricing', 'বিক্রয় প্যাকেজ প্রাইসিং'], T('price list', 'selling', 'packages'), 'en', {
    kicker: 'Keystone Realty', head: 'Selling packages', sub: 'Fixed fees, paid only when you sell.',
    stats: [{ v: '1.2%', l: 'Essential' }, { v: '1.5%', l: 'Premium' }, { v: '1.9%', l: 'Signature' }], labels: { per: 'of sale price', badge: 'Most chosen' },
    items: ['Listing on major portals|1|1|1', 'Professional photos|1|1|1', 'Floor plan|0|1|1', 'Hosted viewings|0|1|1', 'Drone video|0|0|1', 'Home staging consult|0|0|1'], note: 'Minimum fee $3,000', web: 'keystone.example',
  }, 'a4'),
  pl('pl4b-leaders-rentals', 'b4PriceLeaders', 'paper', 'grotesk-plex', ['Rental management fees list', 'ভাড়া ব্যবস্থাপনা ফি'], T('price list', 'property management', 'rental'), 'en', {
    brand: 'Keystone Lettings', head: 'Landlord fees', sub: 'Clear prices for every service.',
    items: ['# Letting only', 'Find a tenant|1 month rent', 'Reference checks|$90', '# Managed', 'Full management|10% of rent', 'Rent collection|6% of rent', '# Extras', 'Inventory report|$150', 'Safety certificate|$85', 'Mid-term inspection|$60'], phone: '+1 555 0118', web: 'keystone.example', labels: { photo: 'realestate-09' },
  }, 'fb-post'),
  cp('cp4b-ticket-valuation', 'b4CouponTicket', 'forest', 'dmserif-dmsans', ['Free valuation voucher', 'ফ্রি ভ্যালুয়েশন ভাউচার'], T('coupon', 'valuation', 'voucher'), 'en', {
    brand: 'Keystone Realty', off: 'FREE', head: 'Home valuation, no strings attached', date: 'Riverside and Hillcrest homes · book by phone', cta: 'VALUE',
  }, 'envelope-dl'),
  cp('cp4b-cut-movers', 'b4CouponCut', 'sunshine', 'alfa-worksans', ['Moving company coupon', 'মুভিং কোম্পানি কুপন'], T('coupon', 'moving', 'services'), 'en', {
    brand: 'Easy Move Co.', off: '$75', kicker: 'Off your move', head: 'Two movers and a van for a calmer moving day', date: 'Weekday moves · book two weeks ahead', cta: 'MOVE75',
  }, 'postcard'),
];
