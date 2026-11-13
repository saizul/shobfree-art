/** W5-A reels: promos, product drops, sales, launches, openings. Original copy; brands, sites and numbers are fictional. */
import type { Entry } from '../catalog.ts';
import { reel as r } from './w5a-tags.ts';

export const W5A_PROMO: Entry[] = [
  /* ---------- product drop ---------- */
  r('rl5a-drop-sneaker', 'r5Drop', 'midnight', 'grotesk-plex', 'Sneaker Drop Countdown Reel', ['fashion', 'ecommerce'], ['product drop', 'sneakers', 'shoes', 'limited release', 'streetwear', 'launch'], {
    kicker: 'Drop 03', head: 'Cloudstep Runner', sub: 'Recycled knit upper, 240 pairs only', price: '$129', date: 'Fri · 10:00 AM', cta: 'Remind me', brand: '@northlane.supply', labels: { num: '03', photo: 'shoes' } }),
  r('rl5a-drop-bag', 'r5Drop', 'blush', 'dmserif-dmsans', 'Leather Bag Drop Reel', ['fashion', 'ecommerce'], ['product drop', 'handbag', 'bags', 'accessories', 'new collection'], {
    kicker: 'Capsule 07', head: 'The Market Tote', sub: 'Vegetable-tanned leather, made in small batches', price: '$185', date: 'Sat · 9:00 AM', cta: 'Join waitlist', brand: 'Atelier Wren', labels: { num: '07', photo: 'bags', hf: 'dm' } }),
  r('rl5a-drop-coffee', 'r5Drop', 'terracotta', 'oswald-sourcesans', 'Coffee Blend Drop Reel', ['food', 'ecommerce'], ['product drop', 'coffee beans', 'roastery', 'new blend', 'small batch'], {
    kicker: 'Roast no. 12', head: 'Ember Morning Blend', sub: 'Cocoa, fig and brown sugar notes', price: '$18', date: 'Mon · 8:00 AM', cta: 'Pre-order', brand: 'Kettle & Kiln Roasters', labels: { num: '12', photo: 'coffee', hf: 'oswald' } }),
  r('rl5a-drop-serum', 'r5Drop', 'lavender', 'jakarta-jakarta', 'Skincare Serum Launch Reel', ['beauty', 'ecommerce'], ['product drop', 'skincare', 'serum', 'cosmetics', 'beauty launch', 'self care'], {
    kicker: 'New formula', head: 'Dew Glow Serum', sub: 'Niacinamide + rice water for a soft glow', price: '$34', date: 'Launching Thu', cta: 'Notify me', brand: '@softleaf.skin', labels: { num: '05', photo: 'cosmetics', hf: 'jakarta' } }),
  r('rl5a-drop-headphones', 'r5Drop', 'lime', 'bebas-inter', 'Headphones Drop Reel', ['technology', 'ecommerce'], ['product drop', 'gadget', 'headphones', 'tech launch', 'audio'], {
    kicker: 'Gen 2', head: 'Quiet Wave Pro', sub: '40-hour battery and adaptive noise control', price: '$199', date: 'Pre-sale 12.04', cta: 'Get early access', brand: 'pulseaudio.example', labels: { num: '02', photo: 'tech', hf: 'bebas' } }),

  /* ---------- marquee sale ---------- */
  r('rl5a-sale-summer', 'r5Marquee', 'coral', 'anton-roboto', 'Summer Sale Marquee Reel', ['ecommerce', 'fashion'], ['summer sale', 'discount', 'clearance', 'shop now', 'promo'], {
    head: 'Summer sale is on', sub: 'Dresses, linen shirts and sandals', off: '50%', cta: 'Shop the sale', note: 'Ends Sunday midnight', labels: { band: 'Summer sale', offLabel: 'OFF' } }),
  r('rl5a-sale-weekend', 'r5Marquee', 'sunshine', 'anton-roboto', 'Weekend Deals Marquee Reel', ['ecommerce'], ['weekend sale', 'deals', 'discount', 'retail', 'store promo'], {
    head: 'Weekend deals, all aisles', sub: 'In store and online this Saturday and Sunday', off: '30%', cta: 'Grab a deal', note: 'Use code WKND30', labels: { band: 'Weekend', offLabel: 'OFF ALL' } }),
  r('rl5a-sale-books', 'r5Marquee', 'ocean', 'alfa-worksans', 'Bookshop Sale Marquee Reel', ['education', 'ecommerce'], ['book sale', 'bookshop', 'reading', 'discount', 'store'], {
    head: 'Buy two, get one free', sub: 'Every paperback in the shop', off: '3 for 2', cta: 'Visit the shop', note: 'Willow Street Books · this week only', labels: { band: 'Book sale', offLabel: 'PAPERBACKS', hf: 'alfa-slab-one' } }),
  r('rl5a-sale-tech', 'r5Marquee', 'midnight', 'grotesk-plex', 'Tech Clearance Marquee Reel', ['technology', 'ecommerce'], ['clearance', 'electronics sale', 'gadgets', 'discount', 'shop'], {
    head: 'Last-season tech clearance', sub: 'Laptops, tablets and smart speakers', off: '40%', cta: 'See all deals', note: 'While stocks last', labels: { band: 'Clearance', offLabel: 'UP TO', hf: 'grotesk' } }),
  r('rl5a-sale-plants', 'r5Marquee', 'forest', 'fredoka-nunito', 'Plant Shop Sale Marquee Reel', ['nature', 'ecommerce'], ['plant sale', 'garden centre', 'houseplants', 'spring sale'], {
    head: 'Spring repotting sale', sub: 'Pots, soil and leafy friends', off: '25%', cta: 'Pick your plants', note: 'Greenhouse open 9–6', labels: { band: 'Plant sale', offLabel: 'OFF', hf: 'fredoka' } }),

  /* ---------- unboxing ---------- */
  r('rl5a-unbox-candle', 'r5Unbox', 'paper', 'playfair-lato', 'Candle Unboxing Reel', ['lifestyle', 'ecommerce'], ['unboxing', 'new arrival', 'candles', 'home fragrance', 'gift'], {
    kicker: 'Just landed', head: 'Unbox the calm', items: ['Soy wax', '50-hour burn'], cta: 'Shop candles', labels: { photo: 'interior', boxText: 'Hearth & Hush', hf: 'play' } }),
  r('rl5a-unbox-sneaker', 'r5Unbox', 'sky', 'montserrat-opensans', 'Shoe Unboxing Reel', ['fashion', 'ecommerce'], ['unboxing', 'sneakers', 'new arrival', 'shoes', 'haul'], {
    kicker: 'Fresh out of the box', head: 'Meet your new daily pair', items: ['Free returns', 'Sizes 5–13'], cta: 'Find your size', labels: { photo: 'footwear', boxText: 'Stride Co.', hf: 'archivo' } }),
  r('rl5a-unbox-books', 'r5Unbox', 'ivory', 'dmserif-dmsans', 'Book Box Unboxing Reel', ['education', 'lifestyle'], ['unboxing', 'book subscription', 'monthly box', 'reading', 'gift'], {
    kicker: 'October book box', head: 'Three stories, one cosy box', items: ['Ships monthly', 'Skip anytime'], cta: 'Subscribe', labels: { photo: 'books', boxText: 'Paper Lantern Club' } }),
  r('rl5a-unbox-tea', 'r5Unbox', 'mint', 'poppins-dmsans', 'Tea Gift Box Unboxing Reel', ['food', 'ecommerce'], ['unboxing', 'tea', 'gift box', 'new arrival', 'loose leaf'], {
    kicker: 'New gift set', head: 'Six teas to slow down', items: ['Loose leaf', 'Plastic-free'], cta: 'Send as a gift', labels: { photo: 'tea', boxText: 'Leaf & Ladle' } }),
  r('rl5a-unbox-gadget', 'r5Unbox', 'lime', 'grotesk-plex', 'Gadget Unboxing Reel', ['technology', 'ecommerce'], ['unboxing', 'gadget', 'tech review', 'new arrival', 'haul'], {
    kicker: 'Unboxing day', head: 'What is inside the box?', items: ['USB-C', '2-year warranty'], cta: 'Watch the review', labels: { photo: 'tech', boxText: 'Volt Labs', hf: 'grotesk' } }),

  /* ---------- was / now ---------- */
  r('rl5a-wasnow-chair', 'r5WasNow', 'stone', 'bebas-inter', 'Price Drop Was Now Reel', ['ecommerce', 'lifestyle'], ['price drop', 'was now', 'furniture sale', 'deal', 'markdown'], {
    head: 'Oak lounge chair', old: '$420', price: '$289', off: 'Save $131', cta: 'Shop the deal', brand: 'Grain & Form', labels: { photo: 'interior' } }),
  r('rl5a-wasnow-shoes', 'r5WasNow', 'candy', 'anton-roboto', 'Shoe Markdown Was Now Reel', ['fashion', 'ecommerce'], ['price drop', 'markdown', 'shoe sale', 'was now', 'outlet'], {
    head: 'Everyday trainers', old: '$95', price: '$59', off: '38% off today', cta: 'Grab your pair', brand: '@stride.co', labels: { photo: 'shoes', hf: 'anton' } }),
  r('rl5a-wasnow-course', 'r5WasNow', 'sky', 'jakarta-jakarta', 'Online Course Price Drop Reel', ['education', 'business'], ['course sale', 'early bird', 'price drop', 'online class', 'was now'], {
    head: 'Design basics course', old: '$149', price: '$79', off: 'Early-bird price', cta: 'Enrol today', brand: 'learnwithjune.example', labels: { photo: 'workspace', hf: 'jakarta', was: 'Regular price', now: 'This week' } }),
  r('rl5a-wasnow-coffee', 'r5WasNow', 'paper', 'oswald-sourcesans', 'Coffee Machine Deal Reel', ['food', 'ecommerce'], ['coffee machine', 'kitchen deal', 'price drop', 'was now', 'appliance'], {
    head: 'Home espresso machine', old: '$349', price: '$249', off: 'Save $100', cta: 'Brew for less', brand: 'Crema House', labels: { photo: 'coffee', hf: 'oswald' } }),
  r('rl5a-wasnow-bouquet', 'r5WasNow', 'blush', 'cormorant-vibes', 'Flower Bouquet Price Drop Reel', ['lifestyle', 'ecommerce'], ['florist', 'bouquet deal', 'flowers', 'was now', 'gift'], {
    head: 'Seasonal bouquet', old: '$65', price: '$45', off: 'Friday flower deal', cta: 'Order flowers', brand: 'Petal Post', labels: { photo: 'flowers', hf: 'garIt' } }),

  /* ---------- hanging tags ---------- */
  r('rl5a-tags-market', 'r5Tags', 'paper', 'playfair-lato', 'Hanging Price Tags Market Reel', ['food', 'ecommerce'], ['price list', 'farmers market', 'weekly deals', 'grocery', 'price tags'], {
    kicker: 'This week at the stall', head: 'Market deals', items: ['Heirloom tomatoes|$4', 'Wildflower honey|$9', 'Sourdough loaf|$6'], sub: 'Saturdays 8 AM – 1 PM, Mill Square', cta: 'See you there', brand: '@hillsidefarm.stall' }),
  r('rl5a-tags-thrift', 'r5Tags', 'terracotta', 'alfa-worksans', 'Thrift Store Tags Reel', ['fashion', 'lifestyle'], ['thrift', 'secondhand', 'vintage clothes', 'price tags', 'pre-loved'], {
    kicker: 'New on the rails', head: 'Thrift finds', items: ['Denim jacket|$22', 'Wool jumper|$15', 'Leather belt|$8'], sub: 'Pre-loved, cleaned and ready', cta: 'Visit the store', brand: 'Second Spin Thrift', labels: { hf: 'alfa-slab-one' } }),
  r('rl5a-tags-bakery', 'r5Tags', 'coral', 'fredoka-nunito', 'Bakery Price Tags Reel', ['food'], ['bakery', 'pastries', 'menu prices', 'price tags', 'cafe'], {
    kicker: 'Fresh at 7 AM', head: 'Bake case', items: ['Butter croissant|$3', 'Cardamom bun|$4', 'Lemon tart|$5'], sub: 'Get there before they go', cta: 'Order ahead', brand: '@crumbandco', labels: { hf: 'fredoka' } }),
  r('rl5a-tags-stationery', 'r5Tags', 'lavender', 'poppins-dmsans', 'Stationery Shop Tags Reel', ['education', 'ecommerce'], ['stationery', 'school supplies', 'price tags', 'notebooks', 'deals'], {
    kicker: 'Desk refresh', head: 'Paper picks', items: ['Dot-grid notebook|$12', 'Gel pen set|$9', 'Desk planner|$16'], sub: 'Free gift wrap on every order', cta: 'Shop now', brand: 'Inkwell & Co' }),
  r('rl5a-tags-plants', 'r5Tags', 'mint', 'dmserif-dmsans', 'Plant Prices Hanging Tags Reel', ['nature', 'ecommerce'], ['plant shop', 'houseplants', 'price tags', 'garden', 'weekly offers'], {
    kicker: 'Plant of the week', head: 'Leafy prices', items: ['Monstera|$28', 'Snake plant|$18', 'Pothos|$12'], sub: 'Every plant comes with care notes', cta: 'Adopt a plant', brand: '@greenroom.plants', labels: { hf: 'dm' } }),

  /* ---------- flash sale ---------- */
  r('rl5a-flash-neon', 'r5Flash', 'midnight', 'grotesk-plex', 'Neon Flash Sale Countdown Reel', ['ecommerce', 'technology'], ['flash sale', 'countdown timer', 'neon', 'limited time', 'promo code'], {
    head: 'Flash sale', sub: 'Everything up to 60% off', time: '05:59:59', note: 'CODE: VOLT60', cta: 'Shop before it ends' }),
  r('rl5a-flash-fashion', 'r5Flash', 'dusk', 'bebas-inter', 'Fashion Flash Sale Reel', ['fashion', 'ecommerce'], ['flash sale', 'fashion sale', 'countdown', 'limited time', 'online store'], {
    head: 'Six-hour sale', sub: 'New season styles, first come first served', time: '06:00:00', note: 'CODE: SIXHOURS', cta: 'Shop now', labels: { hf: 'bebas' } }),
  r('rl5a-flash-food', 'r5Flash', 'crimson', 'anton-roboto', 'Food Delivery Flash Deal Reel', ['food', 'ecommerce'], ['flash deal', 'food delivery', 'lunch deal', 'countdown', 'promo'], {
    head: 'Lunch rush deal', sub: 'Half price on bowls until 2 PM', time: '01:45:00', note: 'CODE: BOWL50', cta: 'Order now', labels: { hf: 'anton' } }),
  r('rl5a-flash-gaming', 'r5Flash', 'lime', 'grotesk-plex', 'Gaming Gear Flash Sale Reel', ['gaming', 'technology'], ['flash sale', 'gaming gear', 'keyboard', 'countdown', 'esports'], {
    head: 'Gear flash sale', sub: 'Keyboards, mice and headsets', time: '03:30:00', note: 'CODE: LEVELUP', cta: 'Claim the deal', labels: { hf: 'orbit' } }),
  r('rl5a-flash-beauty', 'r5Flash', 'candy', 'jakarta-jakarta', 'Beauty Flash Sale Reel', ['beauty', 'ecommerce'], ['flash sale', 'beauty sale', 'makeup', 'skincare', 'countdown'], {
    head: 'Glow hour', sub: 'Buy one, get one on lip balms', time: '00:59:59', note: 'NO CODE NEEDED', cta: 'Shop beauty', labels: { hf: 'shrikhand', units: 'hrs|min|sec' } }),

  /* ---------- fan of three ---------- */
  r('rl5a-fan-summer-edit', 'r5Fan', 'paper', 'playfair-lato', 'The Summer Edit Fashion Reel', ['fashion'], ['lookbook', 'new collection', 'summer edit', 'outfits', 'boutique'], {
    kicker: 'New season', head: 'The Summer Edit', items: ['Linen', 'Sandals', 'Straw bags'], cta: 'Shop the edit', brand: '@maison.ella', labels: { photos: 'fashion,footwear,bags' } }),
  r('rl5a-fan-cafe-menu', 'r5Fan', 'coral', 'fredoka-nunito', 'Cafe New Menu Reel', ['food'], ['new menu', 'cafe', 'brunch', 'menu launch', 'restaurant'], {
    kicker: 'Now serving', head: 'Brunch, reworked', items: ['Shakshuka', 'Pancakes', 'Iced latte'], cta: 'Book a table', brand: 'Saffron Spoon Cafe', labels: { photos: 'food,bakery,coffee', hf: 'fredoka' } }),
  r('rl5a-fan-home-decor', 'r5Fan', 'stone', 'dmserif-dmsans', 'Home Decor Collection Reel', ['lifestyle', 'real-estate'], ['home decor', 'interior', 'new collection', 'furniture', 'styling'], {
    kicker: 'Autumn at home', head: 'Soft corners', items: ['Throws', 'Lamps', 'Ceramics'], cta: 'Shop the rooms', brand: 'Linden Home', labels: { photos: 'interior,rooms,plants', hf: 'dmIt' } }),
  r('rl5a-fan-gift-guide', 'r5Fan', 'emerald', 'cinzel-garamond', 'Gift Guide Collection Reel', ['celebration', 'ecommerce'], ['gift guide', 'gift ideas', 'holiday shopping', 'presents'], {
    kicker: 'Gift guide', head: 'For the ones you love', items: ['Under $25', 'Under $50', 'Treats'], cta: 'Find a gift', brand: 'The Gift Loft', labels: { photos: 'books,flowers,bakery', hf: 'cinzel' } }),
  r('rl5a-fan-travel-kit', 'r5Fan', 'sky', 'montserrat-opensans', 'Travel Essentials Reel', ['travel', 'ecommerce'], ['travel essentials', 'packing list', 'carry on', 'travel gear'], {
    kicker: 'Pack smart', head: 'Carry-on heroes', items: ['Tote', 'Sneakers', 'Camera'], cta: 'Shop travel', brand: '@wanderkit', labels: { photos: 'bags,shoes,travel', hf: 'archivo' } }),

  /* ---------- launch (4 pages) ---------- */
  r('rl5a-launch-app', 'r5Launch', 'sky', 'jakarta-jakarta', 'App Launch Teaser Reel', ['technology', 'business'], ['app launch', 'product launch', 'teaser', 'multi scene', 'startup'], {
    kicker: 'Your week, finally sorted', head: 'Meet Tidy Planner', sub: 'Plans, lists and habits in one calm app', items: ['Plan your week in under five minutes', 'Gentle reminders that respect your focus', 'Private by design, no ads ever'], price: 'Free to start', cta: 'Download now', web: 'tidyplanner.example', labels: { photo: 'workspace', hf: 'jakarta' } }),
  r('rl5a-launch-bike', 'r5Launch', 'lime', 'grotesk-plex', 'E-bike Launch Reel', ['technology', 'travel'], ['product launch', 'e-bike', 'city commute', 'teaser', 'reveal'], {
    kicker: 'The commute is about to change', head: 'Volt City One', sub: 'A folding e-bike for real streets', items: ['80 km range on one charge', 'Folds in eight seconds', 'Puncture-proof tyres'], price: 'From $1,290', cta: 'Book a test ride', web: 'voltcity.example', labels: { photo: 'city', hf: 'grotesk' } }),
  r('rl5a-launch-skincare', 'r5Launch', 'blush', 'dmserif-dmsans', 'Skincare Line Launch Reel', ['beauty'], ['product launch', 'skincare line', 'teaser', 'reveal', 'beauty brand'], {
    kicker: 'Something gentle is coming', head: 'Rosewater Ritual', sub: 'A three-step routine for sensitive skin', items: ['Fragrance-free and dermatologist tested', 'Refillable glass bottles', 'Made with rose and oat extract'], price: 'Set $48', cta: 'Shop the ritual', web: 'softleaf.example', labels: { photo: 'beauty', hf: 'dm' } }),
  r('rl5a-launch-cafe', 'r5Launch', 'terracotta', 'oswald-sourcesans', 'New Cafe Menu Launch Reel', ['food', 'business'], ['menu launch', 'cafe', 'teaser', 'new drink', 'reveal'], {
    kicker: 'A new cup is brewing', head: 'Maple Oat Latte', sub: 'Our autumn special is here', items: ['Oat milk and real maple syrup', 'Hot or iced, same great taste', 'Only until the end of November'], price: '$5.50', cta: 'Order at the counter', web: 'kettleandkiln.example', labels: { photo: 'coffee', hf: 'oswald', end: 'On the menu now' } }),
  r('rl5a-launch-book', 'r5Launch', 'royal', 'playfair-lato', 'Book Launch Teaser Reel', ['education', 'lifestyle'], ['book launch', 'author', 'teaser', 'new release', 'pre-order'], {
    kicker: 'A story ten years in the making', head: 'The Salt Orchard', sub: 'A novel by Mara Ellison', items: ['A family, a storm and one lost letter', 'Signed first editions for pre-orders', 'Launch reading on 14 March'], price: 'Pre-order $24', cta: 'Pre-order now', web: 'saltorchard.example', labels: { photo: 'books', hf: 'playIt', featTitle: 'Inside the book', end: 'Out 14 March' } }),

  /* ---------- grand opening ---------- */
  r('rl5a-open-cafe', 'r5Opening', 'paper', 'poppins-dmsans', 'Cafe Grand Opening Reel', ['food', 'celebration'], ['grand opening', 'cafe opening', 'ribbon cutting', 'new shop', 'invitation'], {
    kicker: 'Doors open soon', head: 'Grand Opening', date: 'Saturday 6 June', time: '9 AM – 4 PM', place: '18 Harbour Lane, Eastport', note: 'First 50 guests get a free pastry' }),
  r('rl5a-open-salon', 'r5Opening', 'blush', 'cormorant-vibes', 'Salon Grand Opening Reel', ['beauty', 'celebration'], ['grand opening', 'salon', 'ribbon', 'launch party', 'beauty studio'], {
    kicker: 'Lumen Hair Studio', head: 'Now Open', date: 'Friday 12 April', time: '10 AM – 8 PM', place: '7 Rose Arcade, Midtown', note: 'Free fringe trims all day', labels: { hf: 'vibes' } }),
  r('rl5a-open-gym', 'r5Opening', 'midnight', 'montserrat-opensans', 'Gym Opening Day Reel', ['fitness', 'celebration'], ['grand opening', 'gym opening', 'fitness studio', 'open house'], {
    kicker: 'Ironleaf Fitness', head: 'Opening Day', date: 'Monday 3 March', time: '6 AM – 10 PM', place: 'Unit 4, Riverside Works', note: 'Free classes all week for new members', labels: { hf: 'pacifico' } }),
  r('rl5a-open-bookshop', 'r5Opening', 'forest', 'playfair-lato', 'Bookshop Opening Reel', ['education', 'celebration'], ['grand opening', 'bookshop', 'new store', 'ribbon cutting', 'community'], {
    kicker: 'Fern & Folio Books', head: 'Grand Opening', date: 'Sunday 21 September', time: '11 AM – 5 PM', place: '42 Orchard Road, Old Town', note: 'Story time for kids at noon', labels: { hf: 'playIt' } }),
  r('rl5a-open-boutique', 'r5Opening', 'royal', 'cinzel-garamond', 'Boutique Store Opening Reel', ['fashion', 'celebration'], ['store opening', 'boutique', 'launch event', 'ribbon', 'fashion store'], {
    kicker: 'Maison Ella', head: 'Grand Opening', date: 'Thursday 9 October', time: '5 PM – 9 PM', place: '3 Gallery Walk, Southbank', note: 'Bubbles, music and 20% off on the night', labels: { hf: 'vibes' } }),
];
