/** W6-B reels, premium tier (cinema, lookbook, orbit, ritual, kinetic quote, estate tour). Original copy; brands, people, sites and numbers are fictional. */
import type { Entry } from '../catalog.ts';
import { reel as r } from './w6b-tags.ts';

const P = { tier: 'premium' as const };
const x = (...e: string[]) => ({ ...P, extra: e });

export const W6B_REEL_A: Entry[] = [
  /* ---------- cinema ---------- */
  r('rl6b-cin-film', 'r6Cinema', 'midnight', 'playfair-lato', 'Cinematic Film Screening Reel', ['music', 'lifestyle'], x('film screening', 'cinematic', 'letterbox', 'movie premiere', 'trailer'), {
    kicker: 'A short film by Ines Varro', head: 'The Quiet Harbour', sub: 'Premiere screening and Q&A', head2: 'Premiere night', date: 'Friday 18 October', time: '7:30 PM', place: 'Lumen Picturehouse', cta: 'Book seats', brand: 'lumenpictures.example', labels: { photo: 'beach' } }),
  r('rl6b-cin-hotel', 'r6Cinema', 'royal', 'cormorant-vibes', 'Cinematic Hotel Teaser Reel', ['travel'], x('hotel teaser', 'cinematic', 'luxury travel', 'resort', 'letterbox'), {
    kicker: 'Hotel Amberly presents', head: 'A weekend, slowly', sub: 'Garden suites now open for winter', head2: 'Stay with us', date: 'From 1 December', time: 'Two-night breaks', place: 'Willow Lane, Pine Ridge', cta: 'Check dates', brand: 'hotelamberly.example', labels: { photo: 'interior', tone: 'noir', hf: 'garIt' } }),
  r('rl6b-cin-car', 'r6Cinema', 'mono', 'cinzel-garamond', 'Cinematic Road Trip Reel', ['travel'], x('road trip', 'cinematic', 'travel film', 'adventure', 'letterbox'), {
    kicker: 'Episode one', head: 'The Long Way North', sub: 'Six days, one old van, no plan', head2: 'Watch the series', date: 'New episode Sundays', time: '12 minutes each', place: 'On our channel', cta: 'Watch now', brand: '@kitandcompass', labels: { photo: 'mountain', tone: 'noir', hf: 'cinzel', l3: 'Where' } }),
  r('rl6b-cin-perfume', 'r6Cinema', 'crimson', 'cormorant-vibes', 'Cinematic Fragrance Launch Reel', ['beauty', 'ecommerce'], x('fragrance launch', 'perfume', 'cinematic', 'luxury', 'teaser'), {
    kicker: 'Maison Aurel', head: 'Nuit d’Ambre', sub: 'A new eau de parfum', head2: 'Discover it first', date: 'Launch 1 November', time: 'Online and in boutiques', place: 'Members get early access', cta: 'Join the list', brand: 'maisonaurel.example', labels: { photo: 'flowers', tone: 'rosewood', hf: 'garIt', l1: 'Launch', l2: 'Where', l3: 'Members' } }),
  r('rl6b-cin-concert', 'r6Cinema', 'dusk', 'playfair-lato', 'Cinematic Concert Announcement Reel', ['music'], x('concert announcement', 'cinematic', 'orchestra', 'live music', 'letterbox'), {
    kicker: 'Riverton Chamber Orchestra', head: 'Nocturnes by Candlelight', sub: 'An evening of piano and strings', head2: 'One night only', date: 'Saturday 30 November', time: '8 PM', place: 'St. Ellery Hall', cta: 'Get tickets', brand: 'riverton-orchestra.example', labels: { photo: 'music', tone: 'plum' } }),

  /* ---------- lookbook ---------- */
  r('rl6b-look-autumn', 'r6Lookbook', 'paper', 'playfair-lato', 'Autumn Lookbook Reel', ['fashion', 'ecommerce'], x('lookbook', 'new collection', 'outfits', 'fashion reel', 'slideshow'), {
    brand: 'Atelier Wren', kicker: 'The autumn edit', head: 'Layers worth keeping', sub: 'Five pieces, made in small runs from natural fibres.', cta: 'Shop the edit', items: ['Wool overshirt|$148|fashion', 'Pleated trousers|$112|fashion', 'Leather loafers|$165|shoes'], labels: { tone: 'oat' } }),
  r('rl6b-look-home', 'r6Lookbook', 'stone', 'dmserif-dmsans', 'Home Decor Lookbook Reel', ['lifestyle', 'ecommerce'], x('home decor', 'interior lookbook', 'furniture', 'new arrivals', 'slideshow'), {
    brand: 'Grain & Form', kicker: 'New for the living room', head: 'Calm rooms, honest wood', sub: 'Solid oak and linen, built to last decades.', cta: 'Shop living', items: ['Oak lounge chair|$420|interior', 'Linen sofa throw|$68|interior', 'Ceramic lamp|$95|interior'], labels: { tone: 'sage', hf: 'dm' } }),
  r('rl6b-look-bakery', 'r6Lookbook', 'coral', 'playfair-lato', 'Bakery Menu Lookbook Reel', ['food'], x('bakery menu', 'pastries', 'menu reel', 'slideshow', 'new menu'), {
    brand: 'Crumb Street Bakery', kicker: 'This week in the case', head: 'Baked before sunrise', sub: 'Order by 8 PM for next-morning pickup.', cta: 'Order ahead', items: ['Cardamom bun|$4|bakery', 'Pear tart|$6|bakery', 'Rye sourdough|$8|bakery', 'Pistachio croissant|$5|bakery'], labels: { tone: 'tangerine', hf: 'play' } }),
  r('rl6b-look-travel', 'r6Lookbook', 'sky', 'dmserif-dmsans', 'Travel Destinations Lookbook Reel', ['travel'], x('travel inspiration', 'destinations', 'travel reel', 'slideshow', 'bucket list'), {
    brand: '@kitandcompass', kicker: 'Saved for spring', head: 'Three places on our list', sub: 'Guides for each one are on the blog.', cta: 'Read the guides', items: ['Alpine lakes|4 days|mountain', 'Coastal villages|5 days|beach', 'Old town weekend|2 days|city'], labels: { tone: 'glacier', hf: 'dm' } }),
  r('rl6b-look-jewel', 'r6Lookbook', 'blush', 'cormorant-vibes', 'Jewellery Lookbook Reel', ['fashion'], x('jewellery', 'jewelry lookbook', 'rings', 'gift guide', 'slideshow'), {
    brand: 'Liora Fine Jewels', kicker: 'Gifts that last', head: 'The winter edit', sub: 'Recycled gold, gift-wrapped and engraved for free.', cta: 'Find a gift', items: ['Signet ring|$290|wedding', 'Pearl drops|$180|flowers', 'Fine chain|$140|wedding'], labels: { tone: 'blush', hf: 'garIt' } }),

  /* ---------- orbit ---------- */
  r('rl6b-orb-watch', 'r6Orbit', 'midnight', 'dmserif-dmsans', 'Smartwatch Features Orbit Reel', ['technology', 'ecommerce'], x('product features', 'smartwatch', 'gadget', 'product launch', 'callouts'), {
    kicker: 'Meet the new', head: 'Pulse Band 3', items: ['7-day battery', 'Sleep tracking', 'Swim-proof', 'Bright AMOLED'], price: '$179', cta: 'Pre-order', labels: { photo: 'tech', tone: 'navy' } }),
  r('rl6b-orb-skincare', 'r6Orbit', 'blush', 'playfair-lato', 'Moisturiser Benefits Orbit Reel', ['beauty'], x('skincare', 'product benefits', 'moisturiser', 'beauty product', 'callouts'), {
    kicker: 'Bestseller', head: 'Cloud Cream', items: ['Ceramides', 'Fragrance free', '72h hydration', 'Vegan'], price: '$29', cta: 'Shop now', labels: { photo: 'beauty', tone: 'blush', hf: 'play' } }),
  r('rl6b-orb-coffee', 'r6Orbit', 'terracotta', 'dmserif-dmsans', 'Espresso Machine Orbit Reel', ['food', 'ecommerce'], x('coffee machine', 'kitchen appliance', 'product features', 'callouts'), {
    kicker: 'Home barista', head: 'Crema One', items: ['15-bar pump', 'Steam wand', '30 s heat-up', 'Compact'], price: '$249', cta: 'Brew better', labels: { photo: 'coffee', tone: 'oat' } }),
  r('rl6b-orb-plant', 'r6Orbit', 'mint', 'poppins-dmsans', 'Plant Kit Orbit Reel', ['nature', 'ecommerce'], x('plant kit', 'gift', 'houseplant', 'product features', 'callouts'), {
    kicker: 'Gift set', head: 'Windowsill Herb Kit', items: ['3 herbs', 'Clay pots', 'Organic soil', 'Care card'], price: '$32', cta: 'Send as a gift', labels: { photo: 'plants', tone: 'mint', hf: 'dm' } }),
  r('rl6b-orb-headphones', 'r6Orbit', 'lime', 'grotesk-plex', 'Earbuds Orbit Features Reel', ['technology'], x('earbuds', 'audio', 'gadget', 'product features', 'callouts'), {
    kicker: 'All new', head: 'Quiet Wave Buds', items: ['Noise control', '30h with case', 'Wireless charge', 'Touch controls'], price: '$129', cta: 'Get yours', labels: { photo: 'music', hf: 'grotesk' } }),

  /* ---------- ritual ---------- */
  r('rl6b-rit-morning', 'r6Ritual', 'paper', 'dmserif-dmsans', 'Slow Morning Routine Reel', ['lifestyle', 'health'], x('morning routine', 'daily routine', 'wellness', 'step by step', 'slideshow'), {
    kicker: 'A slow start', head: 'My 6 AM morning routine', head2: 'Save this routine', items: ['06:00|Light and water|A glass of water by the open window.|plants', '06:20|Ten quiet minutes|Stretch, breathe, no phone yet.|nature', '06:40|Pour-over coffee|Weigh, bloom, pour slowly.|coffee', '07:10|Plan three things|Only three. Write them down.|workspace'], cta: 'Follow for more', brand: '@slowdays.journal', labels: { tone: 'oat' } }),
  r('rl6b-rit-skincare', 'r6Ritual', 'blush', 'playfair-lato', 'Evening Skincare Ritual Reel', ['beauty'], x('skincare routine', 'evening routine', 'self care', 'step by step', 'beauty'), {
    kicker: 'Night ritual', head: 'Four steps to calm skin', head2: 'Your evening routine', items: ['21:00|Cleanse|Lukewarm water and a gentle balm.|beauty', '21:05|Tone|Pat in with clean hands.|flowers', '21:08|Treat|One serum, wait a minute.|beauty', '21:15|Moisturise|Seal it all in.|flowers'], cta: 'Shop the routine', brand: 'Ivy & Ember Skin', labels: { tone: 'blush', hf: 'play' } }),
  r('rl6b-rit-bread', 'r6Ritual', 'terracotta', 'dmserif-dmsans', 'Sourdough Bake Day Reel', ['food'], x('baking', 'sourdough', 'recipe steps', 'bake day', 'step by step'), {
    kicker: 'Bake day', head: 'Sourdough, start to finish', head2: 'The timeline', items: ['08:00|Mix and rest|Flour, water, starter, then wait.|bakery', '10:00|Stretch and fold|Four sets, thirty minutes apart.|bakery', '17:00|Shape|A tight boule into the basket.|bakery', '09:00|Bake|Lid on 20 min, lid off 25.|bakery'], cta: 'Get the recipe', brand: 'littlepantry.example', labels: { tone: 'oat' } }),
  r('rl6b-rit-travel', 'r6Ritual', 'sky', 'dmserif-dmsans', 'Perfect Day Itinerary Reel', ['travel'], x('itinerary', 'travel day', 'day trip', 'city guide', 'step by step'), {
    kicker: 'One day in the old town', head: 'The perfect day, hour by hour', head2: 'Save the plan', items: ['09:00|Harbour breakfast|Pastries by the boats.|beach', '11:00|Old town walk|Lanes, steps and a lookout.|city', '14:00|Long lunch|Grilled fish and lemon.|food', '18:30|Sunset point|Bring a jacket.|mountain'], cta: 'See the map', brand: '@kitandcompass', labels: { tone: 'glacier' } }),
  r('rl6b-rit-study', 'r6Ritual', 'lavender', 'jakarta-jakarta', 'Study Session Routine Reel', ['education'], x('study routine', 'productivity', 'student', 'pomodoro', 'step by step'), {
    kicker: 'Exam season', head: 'My two-hour study block', head2: 'Steal this plan', items: ['16:00|Set the goal|One topic, one outcome.|books', '16:10|Focus 50|Phone in another room.|workspace', '17:00|Walk break|Ten minutes outside.|nature', '17:10|Review 50|Teach it back out loud.|school'], cta: 'Follow for tips', brand: '@studywithnoor', labels: { tone: 'lilac', hf: 'jakarta' } }),

  /* ---------- kinetic quote ---------- */
  r('rl6b-quo-progress', 'r6Quote', 'ivory', 'dmserif-dmsans', 'Kinetic Quote Progress Reel', ['motivation'], x('quote reel', 'motivational quote', 'kinetic typography', 'inspiration'), {
    quote: 'Small steps|still count|when you take them|every day.', author: 'ShobFree Notes', brand: '@dailysmallsteps', labels: { hi: '3', tone: 'oat' } }),
  r('rl6b-quo-rest', 'r6Quote', 'mint', 'playfair-lato', 'Kinetic Quote Rest Reel', ['motivation', 'health'], x('quote reel', 'self care', 'rest', 'kinetic typography', 'calm'), {
    quote: 'Rest is not|a reward.|It is part|of the work.', author: 'Stillwater', brand: 'stillwater.example', labels: { hi: '3', tone: 'sage', hf: 'playIt' } }),
  r('rl6b-quo-design', 'r6Quote', 'mono', 'grotesk-plex', 'Kinetic Quote Design Reel', ['business', 'motivation'], x('quote reel', 'design quote', 'creative', 'kinetic typography', 'minimal'), {
    quote: 'Good design|is mostly|deciding what|to leave out.', author: 'Brightline Studio', brand: 'brightline.example', labels: { hi: '3', tone: 'chalk', hf: 'grotesk', qs: '10' } }),
  r('rl6b-quo-kitchen', 'r6Quote', 'terracotta', 'cormorant-vibes', 'Kinetic Quote Kitchen Reel', ['food', 'lifestyle'], x('quote reel', 'food quote', 'home cooking', 'kinetic typography', 'warm'), {
    quote: 'The best meals|are the ones|where nobody|checks the time.', author: 'Saltwork Kitchen', brand: '@saltwork.kitchen', labels: { hi: '3', tone: 'oat', hf: 'garIt', qs: '10' } }),
  r('rl6b-quo-travel', 'r6Quote', 'midnight', 'dmserif-dmsans', 'Kinetic Quote Travel Reel', ['travel', 'motivation'], x('quote reel', 'travel quote', 'wanderlust', 'kinetic typography'), {
    quote: 'Go somewhere|that makes you|feel small|in a good way.', author: 'Wayfarer Journal', brand: 'wayfarer.example', labels: { hi: '2', tone: 'navy' } }),

  /* ---------- estate tour ---------- */
  r('rl6b-est-cottage', 'r6Estate', 'mint', 'playfair-lato', 'Cottage Listing Tour Reel', ['real-estate'], x('property tour', 'home for sale', 'listing video', 'real estate reel', 'house tour'), {
    kicker: 'Just listed', head: 'Fern Cottage', place: '3 Brook Lane, Pine Ridge', price: '$465,000', head2: 'Inside', items: ['Kitchen', 'Living room', 'Main bedroom'], stats: [{ v: '3', l: 'Beds' }, { v: '2', l: 'Baths' }, { v: '0.3', l: 'Acres' }], name: 'Clara Holt', role: 'Holt & Rowe Homes', cta: 'Book a viewing', phone: '+1 555 0142', labels: { tone: 'sage' } }),
  r('rl6b-est-loft', 'r6Estate', 'mono', 'grotesk-plex', 'City Loft Tour Reel', ['real-estate'], x('loft', 'apartment tour', 'city living', 'real estate reel', 'listing video'), {
    kicker: 'For rent', head: 'The Mill Loft', place: 'Level 5, Mill Building, Riverton', price: '$2,850/mo', head2: 'Open plan', items: ['Kitchen', 'Lounge', 'Study nook'], stats: [{ v: '2', l: 'Beds' }, { v: '96', l: 'm²' }, { v: '5th', l: 'Floor' }], name: 'Marcus Lee', role: 'Northgate Lettings', cta: 'Arrange a visit', phone: '+1 555 0167', labels: { tone: 'chalk', hf: 'grotesk' } }),
  r('rl6b-est-family', 'r6Estate', 'ivory', 'dmserif-dmsans', 'Family Home Tour Reel', ['real-estate'], x('family home', 'house tour', 'open house', 'real estate reel'), {
    kicker: 'Open house Sat', head: '7 Orchard Close', place: 'Bayport, five minutes to schools', price: '$585,000', head2: 'Room to grow', items: ['Kitchen', 'Family room', 'Garden room'], stats: [{ v: '4', l: 'Beds' }, { v: '2', l: 'Baths' }, { v: '142', l: 'm²' }], name: 'Ruth Adeyemi', role: 'Keystone Homes', cta: 'Register for the open house', phone: '+1 555 0118', labels: { tone: 'oat', hf: 'dm' } }),
  r('rl6b-est-villa', 'r6Estate', 'royal', 'cinzel-garamond', 'Luxury Villa Tour Reel', ['real-estate', 'travel'], x('luxury villa', 'holiday home', 'property tour', 'real estate reel', 'premium listing'), {
    kicker: 'Private sale', head: 'Villa Serena', place: 'Cliff Road, Port Ellery', price: '$2.4M', head2: 'Sea views', items: ['Terrace', 'Salon', 'Master suite'], stats: [{ v: '5', l: 'Suites' }, { v: '1', l: 'Pool' }, { v: '180°', l: 'Sea view' }], name: 'Elena Ward', role: 'Ward Private Office', cta: 'Request details', phone: '+1 555 0190', labels: { tone: 'noir', hf: 'cinzel', photos: 'homes,interior,beach,interior' } }),
  r('rl6b-est-studio', 'r6Estate', 'coral', 'jakarta-jakarta', 'Studio Apartment Tour Reel', ['real-estate'], x('studio apartment', 'first home', 'rental', 'apartment tour', 'real estate reel'), {
    kicker: 'First home?', head: 'Studio 12B', place: 'Harbour Street, Riverton', price: '$1,350/mo', head2: 'Small but clever', items: ['Kitchenette', 'Sleeping nook', 'Balcony'], stats: [{ v: '38', l: 'm²' }, { v: '1', l: 'Balcony' }, { v: '2 min', l: 'To tram' }], name: 'Sam Ortiz', role: 'Harbourside Lettings', cta: 'Book a viewing', phone: '+1 555 0155', labels: { tone: 'tangerine', hf: 'jakarta' } }),
];
