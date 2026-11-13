/** W6-B stories, premium tier (editorial, gallery, layered, botanical, luxe, collage, ticket, panorama). Original copy; brands, people, sites and numbers are fictional. */
import type { Entry } from '../catalog.ts';
import { story as s } from './w6b-tags.ts';

const P = 'premium' as const;

export const W6B_STORY_A: Entry[] = [
  /* ---------- editorial cover ---------- */
  s('st6b-edit-autumn', 's6Editorial', 'mono', 'playfair-lato', 'Autumn Issue Editorial Story', ['fashion', 'lifestyle'], { tier: P, extra: ['magazine cover', 'editorial', 'fashion story', 'lookbook', 'new issue', 'serif'], anim: true }, {
    brand: 'MERIDIAN', kicker: 'Issue 14 · Autumn', date: 'Out now', head: 'The quiet return of tailoring', sub: 'Soft shoulders, deep pockets and the coats worth keeping for a decade.', items: ['Five coats, one rule', 'Inside a linen mill', 'Our wool care guide'], cta: 'Read the issue', labels: { photo: 'fashion' } }),
  s('st6b-edit-travel', 's6Editorial', 'midnight', 'dmserif-dmsans', 'Travel Journal Cover Story', ['travel', 'lifestyle'], { tier: P, extra: ['magazine cover', 'travel story', 'travel journal', 'destination', 'editorial'] }, {
    brand: 'Wayfarer', kicker: 'The coast edition', date: 'No. 08', head: 'Slow days on the northern coast', sub: 'Ferry timetables, cliff walks and the bakery that opens at six.', items: ['A 4-day route', 'Where to swim', 'Packing light'], cta: 'Plan the trip', labels: { photo: 'beach', hf: 'dm', hf2: 'dmIt' } }),
  s('st6b-edit-food', 's6Editorial', 'paper', 'playfair-lato', 'Food Magazine Cover Story', ['food', 'lifestyle'], { tier: P, extra: ['magazine cover', 'food story', 'recipes', 'cookbook', 'editorial'], anim: true }, {
    brand: 'Saltwork', kicker: 'Winter kitchen', date: 'Vol. 3', head: 'Twelve dishes for long, slow evenings', sub: 'Braises, breads and one very good lemon tart.', items: ['The perfect broth', 'Pantry swaps', 'Menus for six'], cta: 'Get the recipes', labels: { photo: 'food', hf: 'play', hf2: 'playIt' } }),
  s('st6b-edit-interior', 's6Editorial', 'stone', 'cormorant-vibes', 'Interior Design Cover Story', ['real-estate', 'lifestyle'], { tier: P, extra: ['magazine cover', 'interior design', 'home decor', 'editorial', 'design story'] }, {
    brand: 'Hearth', kicker: 'Rooms we love', date: 'Spring', head: 'Light, linen and a little oak', sub: 'A converted townhouse where every room faces the morning sun.', items: ['Paint colours', 'Tour the kitchen', 'Shop the room'], cta: 'Take the tour', labels: { photo: 'interior', hf: 'bodoni', hf2: 'garIt' } }),
  s('st6b-edit-city', 's6Editorial', 'midnight', 'grotesk-plex', 'City Guide Cover Story', ['travel'], { tier: P, extra: ['magazine cover', 'city guide', 'weekend guide', 'urban', 'editorial'] }, {
    brand: 'AFTERHOURS', kicker: 'City guide', date: 'Issue 21', head: 'A night in the old harbour district', sub: 'Late kitchens, listening bars and the walk home along the water.', items: ['Where to eat late', 'Three record shops', 'The night ferry'], cta: 'Open the guide', labels: { photo: 'city', hf: 'archivo', hf2: 'bodoniIt' } }),
  s('st6b-edit-coffee', 's6Editorial', 'terracotta', 'dmserif-dmsans', 'Coffee Culture Cover Story', ['food'], { tier: P, extra: ['magazine cover', 'coffee', 'cafe', 'editorial', 'zine'] }, {
    brand: 'Crema', kicker: 'The roast issue', date: 'No. 05', head: 'Inside the smallest roastery in town', sub: 'Two people, one drum roaster and a waiting list for Saturday beans.', items: ['Brew ratios', 'Single origins', 'Cup notes'], cta: 'Read more', labels: { photo: 'coffee', hf: 'abril', hf2: 'dmIt' } }),

  /* ---------- gallery frame ---------- */
  s('st6b-gal-exhibit', 's6Gallery', 'ivory', 'dmserif-dmsans', 'Art Exhibition Framed Story', ['music', 'lifestyle'], { tier: P, extra: ['art exhibition', 'gallery', 'museum', 'art show', 'opening night', 'framed'], anim: true }, {
    kicker: 'Now showing', head: 'Salt & Light', sub: 'Coastal photographs by Ines Varro', date: '4–28 Oct', time: '10 AM – 6 PM', place: 'Harbour Gallery', cta: 'Book a visit', labels: { photo: 'beach' } }),
  s('st6b-gal-listing', 's6Gallery', 'stone', 'playfair-lato', 'Home Listing Framed Story', ['real-estate'], { tier: P, extra: ['real estate', 'new listing', 'property', 'home for sale', 'framed'] }, {
    kicker: 'New listing', head: 'The Linden House', sub: 'Three bedrooms, walled garden', date: '$640,000', time: 'Open Sat 11–1', place: '14 Linden Row', cta: 'View the listing', labels: { photo: 'homes' } }),
  s('st6b-gal-print', 's6Gallery', 'royal', 'cinzel-garamond', 'Limited Print Drop Story', ['ecommerce', 'lifestyle'], { tier: P, extra: ['art print', 'limited edition', 'print shop', 'wall art', 'product drop'] }, {
    kicker: 'Edition of 50', head: 'Ridge at First Light', sub: 'Giclée print, signed and numbered', date: '50 × 70 cm', time: 'From $180', place: 'Ships framed', cta: 'Reserve a print', labels: { photo: 'mountain', tone: 'noir', frame: '#c8a96a' } }),
  s('st6b-gal-bakery', 's6Gallery', 'paper', 'cormorant-vibes', 'Bakery Signature Framed Story', ['food'], { tier: P, extra: ['bakery', 'signature bake', 'pastry', 'cafe', 'framed', 'menu highlight'] }, {
    kicker: 'Signature of the season', head: 'Brown Butter Pear Tart', sub: 'Made every morning in small batches', date: 'Daily', time: 'From 8 AM', place: 'Crumb Street Bakery', cta: 'Order ahead', labels: { photo: 'bakery', tone: 'oat' } }),
  s('st6b-gal-workshop', 's6Gallery', 'mint', 'dmserif-dmsans', 'Photography Workshop Framed Story', ['education', 'lifestyle'], { tier: P, extra: ['photography workshop', 'class', 'course', 'gallery', 'framed'], anim: true }, {
    kicker: 'Weekend workshop', head: 'Seeing in Green', sub: 'Plant and garden photography for beginners', date: '18 May', time: '9 AM – 3 PM', place: 'Glasshouse Studio', cta: 'Save a seat', labels: { photo: 'plants', tone: 'sage' } }),
  s('st6b-gal-hotel', 's6Gallery', 'blush', 'playfair-lato', 'Boutique Hotel Framed Story', ['travel'], { tier: P, extra: ['hotel', 'boutique stay', 'hospitality', 'room reveal', 'framed'] }, {
    kicker: 'Room of the week', head: 'The Garden Suite', sub: 'Balcony, deep bath, breakfast in bed', date: 'From $210', time: 'per night', place: 'Hotel Amberly', cta: 'Check dates', labels: { photo: 'interior', tone: 'blush' } }),

  /* ---------- layered paper ---------- */
  s('st6b-lay-newin', 's6Layered', 'blush', 'playfair-lato', 'New In Layered Paper Story', ['fashion', 'ecommerce'], { tier: P, extra: ['new arrivals', 'new in', 'boutique', 'collage', 'scrapbook'], anim: true }, {
    kicker: 'New in this week', head: 'Soft knits for slow mornings', sub: 'Merino, cotton and a little cashmere. Sizes XS–XL.', cta: 'Shop new in', note: 'so cosy!', brand: '@wren.and.wool', labels: { photo: 'fashion', tone: 'blush' } }),
  s('st6b-lay-recipe', 's6Layered', 'paper', 'dmserif-dmsans', 'Recipe Card Layered Story', ['food'], { tier: P, extra: ['recipe', 'home cooking', 'food blog', 'scrapbook', 'collage'] }, {
    kicker: 'Sunday recipe', head: 'Roasted tomato & white bean soup', sub: 'Thirty minutes, one pot, a handful of basil to finish.', cta: 'Get the recipe', note: 'serves 4', brand: 'littlepantry.example', labels: { photo: 'food', tone: 'oat', hf: 'dm' } }),
  s('st6b-lay-plants', 's6Layered', 'mint', 'poppins-dmsans', 'Plant Shop Layered Story', ['nature', 'ecommerce'], { tier: P, extra: ['plant shop', 'houseplants', 'new arrivals', 'collage', 'garden'] }, {
    kicker: 'Fresh from the greenhouse', head: 'Meet the trailing pothos', sub: 'Low light friendly and hard to kill. Pots sold separately.', cta: 'Adopt a plant', note: 'beginner pick', brand: '@greenroom.plants', labels: { photo: 'plants', tone: 'mint', hf: 'dm' } }),
  s('st6b-lay-books', 's6Layered', 'ivory', 'cormorant-vibes', 'Book Club Layered Story', ['education', 'lifestyle'], { tier: P, extra: ['book club', 'reading', 'book of the month', 'library', 'collage'], anim: true }, {
    kicker: 'October read', head: 'The Lighthouse Keeper’s Daughter', sub: 'We meet on the 28th. Bring a snack and one favourite line.', cta: 'Join the club', note: 'chapter 1–12', brand: 'Paper Lantern Book Club', labels: { photo: 'books', hf: 'garIt' } }),
  s('st6b-lay-ceramics', 's6Layered', 'terracotta', 'dmserif-dmsans', 'Ceramics Studio Layered Story', ['lifestyle', 'ecommerce'], { tier: P, extra: ['ceramics', 'pottery', 'handmade', 'studio sale', 'collage', 'craft'] }, {
    kicker: 'Studio sale', head: 'Seconds, samples and one-offs', sub: 'Small marks, same love. Saturday from 10 until it is gone.', cta: 'See the pieces', note: 'all handmade', brand: 'Kiln & Clay Studio', labels: { photo: 'interior', tone: 'oat' } }),
  s('st6b-lay-tea', 's6Layered', 'lavender', 'playfair-lato', 'Tea Blend Layered Story', ['food'], { tier: P, extra: ['tea', 'tea shop', 'new blend', 'collage', 'calm'] }, {
    kicker: 'Evening blend', head: 'Chamomile, oat flower & honey', sub: 'Caffeine free, steep for five minutes, sip slowly.', cta: 'Shop the blend', note: 'bedtime tea', brand: '@leafandladle', labels: { photo: 'tea', tone: 'lilac' } }),

  /* ---------- botanical oval ---------- */
  s('st6b-bot-spa', 's6Botanical', 'mint', 'cinzel-garamond', 'Botanical Spa Day Story', ['beauty', 'health'], { tier: P, extra: ['spa', 'wellness', 'massage', 'self care', 'botanical', 'oval frame'], anim: true }, {
    kicker: 'Slow down', head: 'The Garden Spa Ritual', sub: 'Steam, a herbal scrub and a 60-minute massage with tea after.', date: 'Every weekend', time: '9 AM – 7 PM', place: 'Fernhill Spa', cta: 'Book a ritual', labels: { photo: 'plants', tone: 'sage' } }),
  s('st6b-bot-florist', 's6Botanical', 'blush', 'cormorant-vibes', 'Florist Bouquet Botanical Story', ['lifestyle', 'ecommerce'], { tier: P, extra: ['florist', 'flowers', 'bouquet', 'flower delivery', 'botanical'] }, {
    kicker: 'Fresh this week', head: 'Peony & Garden Rose', sub: 'Hand-tied bouquets wrapped in recycled paper.', date: 'Same-day delivery', time: 'Order by 2 PM', place: 'Petal Post', cta: 'Send flowers', labels: { photo: 'flowers', tone: 'blush', script: 'parisienne' } }),
  s('st6b-bot-cafe', 's6Botanical', 'terracotta', 'playfair-lato', 'Garden Cafe Botanical Story', ['food'], { tier: P, extra: ['cafe', 'garden cafe', 'brunch', 'botanical', 'opening hours'] }, {
    kicker: 'Brunch in the garden', head: 'The Courtyard Is Open', sub: 'Seasonal plates, fresh juice and plenty of shade.', date: 'Thu – Sun', time: '8 AM – 3 PM', place: 'Olive & Ash Cafe', cta: 'Reserve a table', labels: { photo: 'coffee', tone: 'olive', hf: 'play' } }),
  s('st6b-bot-yoga', 's6Botanical', 'sky', 'cinzel-garamond', 'Outdoor Yoga Botanical Story', ['fitness', 'health'], { tier: P, extra: ['yoga', 'outdoor class', 'wellness', 'retreat', 'botanical'], anim: true }, {
    kicker: 'Morning practice', head: 'Yoga Under the Trees', sub: 'All levels. Mats provided. Stay for mint tea.', date: 'Saturdays', time: '7:30 AM', place: 'Elm Park Meadow', cta: 'Save your spot', labels: { photo: 'nature', tone: 'glacier', script: 'allura' } }),
  s('st6b-bot-wedding', 's6Botanical', 'ivory', 'cormorant-vibes', 'Wedding Welcome Botanical Story', ['love', 'celebration'], { tier: P, extra: ['wedding', 'wedding story', 'save the date', 'welcome', 'botanical', 'romantic'] }, {
    kicker: 'We are getting married', head: 'Amara & Theo', sub: 'Join us for a garden ceremony and a long dinner under the lights.', date: '14 June 2027', time: '4 PM', place: 'Willowmere Estate', cta: 'RSVP', labels: { photo: 'wedding', tone: 'oat', script: 'great-vibes' } }),
  s('st6b-bot-skincare', 's6Botanical', 'lavender', 'cinzel-garamond', 'Botanical Skincare Launch Story', ['beauty'], { tier: P, extra: ['skincare', 'beauty launch', 'natural cosmetics', 'botanical', 'face oil'] }, {
    kicker: 'New botanical line', head: 'Rosehip Night Oil', sub: 'Cold-pressed oils for a soft, rested look by morning.', date: 'Launch Friday', time: '30 ml · $38', place: 'Ivy & Ember Skin', cta: 'Get early access', labels: { photo: 'flowers', tone: 'lilac' } }),

  /* ---------- luxe arch ---------- */
  s('st6b-lux-perfume', 's6Lux', 'royal', 'cinzel-garamond', 'Luxury Fragrance Arch Story', ['beauty', 'ecommerce'], { tier: P, extra: ['perfume', 'fragrance', 'luxury product', 'launch', 'gold', 'arch'], anim: true }, {
    brand: 'Maison Aurel', kicker: 'Eau de parfum', head: 'Nuit d’Ambre', sub: 'Amber, smoked vanilla and a trace of fig leaf.', price: '50 ml · $145', cta: 'Discover', labels: { photo: 'flowers', tone: 'noir', mono: 'A' } }),
  s('st6b-lux-watch', 's6Lux', 'midnight', 'cinzel-garamond', 'Fine Watch Arch Story', ['fashion', 'ecommerce'], { tier: P, extra: ['watch', 'jewellery', 'luxury', 'accessories', 'arch'] }, {
    brand: 'Halden & Co.', kicker: 'The Meridian collection', head: 'Made to be handed down', sub: 'Hand-finished steel case, sapphire glass, 72-hour reserve.', price: 'From $1,250', cta: 'Book a viewing', labels: { photo: 'workspace', tone: 'navy', mono: 'H' } }),
  s('st6b-lux-dinner', 's6Lux', 'emerald', 'cinzel-garamond', 'Chef Tasting Menu Arch Story', ['food'], { tier: P, extra: ['fine dining', 'tasting menu', 'restaurant', 'chef table', 'arch', 'gold'] }, {
    brand: 'Osteria Vela', kicker: 'Seven courses', head: 'The Chef’s Table', sub: 'A seasonal tasting menu with paired wines, twelve seats only.', price: '$120 per guest', cta: 'Reserve', labels: { photo: 'food', tone: 'forest', mono: 'V' } }),
  s('st6b-lux-jewel', 's6Lux', 'blush', 'cormorant-vibes', 'Fine Jewellery Arch Story', ['fashion'], { tier: P, extra: ['jewellery', 'jewelry', 'rings', 'engagement', 'luxury', 'arch'], anim: true }, {
    brand: 'Liora Fine Jewels', kicker: 'Bridal edit', head: 'For Every Yes', sub: 'Recycled gold settings, ethically sourced stones.', price: 'Private appointments', cta: 'Book a fitting', labels: { photo: 'wedding', tone: 'rosewood', mono: 'L' } }),
  s('st6b-lux-hotel', 's6Lux', 'royal', 'cinzel-garamond', 'Luxury Hotel Arch Story', ['travel'], { tier: P, extra: ['hotel', 'resort', 'luxury travel', 'suite', 'arch', 'gold'] }, {
    brand: 'The Calder', kicker: 'Winter escape', head: 'Three Nights, Fireside', sub: 'Suite, spa access and a candlelit dinner for two.', price: 'From $890', cta: 'Check availability', labels: { photo: 'mountain', tone: 'plum', mono: 'C' } }),
  s('st6b-lux-wine', 's6Lux', 'crimson', 'cinzel-garamond', 'Wine Release Arch Story', ['food'], { tier: P, extra: ['wine', 'vineyard', 'wine release', 'tasting', 'arch'] }, {
    brand: 'Domaine Rivel', kicker: 'Reserve 2024', head: 'The Hillside Red', sub: 'Dark cherry, cedar and a long, quiet finish.', price: '$48 a bottle', cta: 'Pre-order', labels: { photo: 'travel', tone: 'rosewood', mono: 'R' } }),

  /* ---------- collage ---------- */
  s('st6b-col-travel', 's6Collage', 'sky', 'dmserif-dmsans', 'Travel Collage Story', ['travel'], { tier: P, extra: ['travel', 'trip recap', 'photo collage', 'holiday', 'memories'], anim: true }, {
    kicker: 'postcards from', head: 'Ten days in the hills', sub: 'Mountain trains, lake swims and far too much cheese.', cta: 'See the itinerary', off: '10 days', brand: '@kitandcompass', labels: { photos: 'mountain,travel,nature' } }),
  s('st6b-col-wedding', 's6Collage', 'ivory', 'cormorant-vibes', 'Wedding Moments Collage Story', ['love', 'celebration'], { tier: P, extra: ['wedding', 'wedding photographer', 'photo collage', 'moments', 'romantic'] }, {
    kicker: 'just married', head: 'Lena & Sam', sub: 'A summer ceremony by the lake — thank you for the beautiful day.', cta: 'View the gallery', labels: { photos: 'wedding,flowers,wedding', badge: 'June 2026', tone: 'blush', script: 'great-vibes' } }),
  s('st6b-col-market', 's6Collage', 'terracotta', 'dmserif-dmsans', 'Farmers Market Collage Story', ['food'], { tier: P, extra: ['farmers market', 'local produce', 'weekend market', 'photo collage'] }, {
    kicker: 'this saturday', head: 'The market is back', sub: 'Forty stalls of produce, bread, flowers and coffee. 8 AM – 1 PM.', cta: 'Get directions', off: 'Free entry', brand: 'Mill Square Market', labels: { photos: 'produce,bakery,flowers', tone: 'oat' } }),
  s('st6b-col-home', 's6Collage', 'stone', 'playfair-lato', 'Home Tour Collage Story', ['real-estate', 'lifestyle'], { tier: P, extra: ['home tour', 'interior', 'real estate', 'photo collage', 'renovation'], anim: true }, {
    kicker: 'before you visit', head: 'A cottage with room to grow', sub: 'Two bedrooms, a study nook and a garden ready for tomatoes.', cta: 'Book a viewing', labels: { photos: 'interior,homes,interior', badge: 'Just listed', tone: 'sage' } }),
  s('st6b-col-cafe', 's6Collage', 'coral', 'dmserif-dmsans', 'Cafe Opening Collage Story', ['food'], { tier: P, extra: ['cafe opening', 'grand opening', 'coffee shop', 'photo collage', 'new cafe'] }, {
    kicker: 'doors open', head: 'Hello, Corner Cup', sub: 'Small batch coffee, warm pastries and a window seat with your name on it.', cta: 'Find us', off: 'Opening day', brand: '@cornercup.cafe', labels: { photos: 'coffee,bakery,coffee', tone: 'tangerine' } }),
  s('st6b-col-fashion', 's6Collage', 'mono', 'playfair-lato', 'Lookbook Collage Story', ['fashion'], { tier: P, extra: ['lookbook', 'new collection', 'fashion', 'photo collage', 'outfits'] }, {
    kicker: 'the spring edit', head: 'Light layers, easy days', sub: 'Six pieces that work together, from office to weekend.', cta: 'Shop the edit', off: 'New', brand: 'Atelier Wren', labels: { photos: 'fashion,shoes,fashion', tone: 'chalk', script: 'pinyon-script' } }),

  /* ---------- ticket pass ---------- */
  s('st6b-tix-concert', 's6Ticket', 'dusk', 'alfa-worksans', 'Concert Ticket Pass Story', ['music', 'celebration'], { tier: P, extra: ['concert', 'gig', 'live music', 'ticket', 'event pass', 'tour'], anim: true }, {
    kicker: 'On sale now', head: 'Low Tide Live', date: 'Fri 12 Sep', time: 'Doors 7 PM', place: 'The Foundry', price: '$35', cta: 'Get tickets', labels: { photo: 'music', seat: 'Standing' } }),
  s('st6b-tix-film', 's6Ticket', 'midnight', 'bebas-inter', 'Film Night Ticket Story', ['music', 'lifestyle'], { tier: P, extra: ['film screening', 'movie night', 'cinema', 'ticket', 'outdoor cinema'] }, {
    kicker: 'Open-air cinema', head: 'Summer Film Nights', date: 'Every Thursday', time: 'Sunset', place: 'Riverside Lawn', price: '$12', cta: 'Book a blanket', labels: { photo: 'night', seat: 'Blanket row B', hf: 'bebas' } }),
  s('st6b-tix-conf', 's6Ticket', 'sky', 'jakarta-jakarta', 'Conference Pass Story', ['business', 'technology'], { tier: P, extra: ['conference', 'summit', 'event pass', 'ticket', 'speaker event', 'tech conference'], anim: true }, {
    kicker: 'Early bird ends Friday', head: 'Build Forward Summit', date: '3–4 Mar 2027', time: '9 AM', place: 'Pier 9 Hall', price: '$249', cta: 'Claim a pass', labels: { photo: 'workspace', seat: 'All-access', l4: 'Pass', hf: 'jakarta', tone: 'cobalt' } }),
  s('st6b-tix-theatre', 's6Ticket', 'crimson', 'cinzel-garamond', 'Theatre Premiere Ticket Story', ['music', 'celebration'], { tier: P, extra: ['theatre', 'play', 'premiere', 'ticket', 'stage show'] }, {
    kicker: 'Opening night', head: 'The Glass Orchard', date: 'Sat 7 Nov', time: '7:30 PM', place: 'Royal Lane Theatre', price: 'From $28', cta: 'Choose seats', labels: { photo: 'festival', seat: 'Row F · 12', hf: 'cinzel', tone: 'rosewood' } }),
  s('st6b-tix-food', 's6Ticket', 'sunshine', 'alfa-worksans', 'Food Festival Ticket Story', ['food', 'celebration'], { tier: P, extra: ['food festival', 'street food', 'ticket', 'weekend event', 'tasting'] }, {
    kicker: 'Two days of tasting', head: 'Street Food Fiesta', date: '21–22 Jun', time: '12 – 10 PM', place: 'Dockside Yard', price: '$15', cta: 'Grab a pass', labels: { photo: 'food', seat: 'Day pass', l4: 'Pass' } }),
  s('st6b-tix-gallery', 's6Ticket', 'ivory', 'playfair-lato', 'Gallery Late Ticket Story', ['music', 'lifestyle'], { tier: P, extra: ['gallery late', 'museum night', 'ticket', 'art event'] }, {
    kicker: 'Museum late', head: 'After Dark at the Gallery', date: 'Last Friday', time: '6 – 11 PM', place: 'Northgate Museum', price: '$18', cta: 'Book now', labels: { photo: 'city', seat: 'Includes a drink', l4: 'Extras', hf: 'play', tone: 'oat' } }),

  /* ---------- panorama band ---------- */
  s('st6b-pan-retreat', 's6Panorama', 'paper', 'playfair-lato', 'Mountain Retreat Panorama Story', ['travel', 'health'], { tier: P, extra: ['retreat', 'mountain', 'wellness retreat', 'travel', 'panorama'], anim: true }, {
    head: 'Five days above the clouds', kicker: 'Autumn retreat', sub: 'Morning hikes, long lunches, hot springs and no phone signal.', items: ['5|nights', '12|guests', '3|guides'], cta: 'Request a place', labels: { photo: 'mountain', coords: '46.55° N · 8.56° E', tone: 'oat' } }),
  s('st6b-pan-coast', 's6Panorama', 'ocean', 'dmserif-dmsans', 'Coastal Stay Panorama Story', ['travel'], { tier: P, extra: ['beach house', 'coastal stay', 'holiday rental', 'panorama', 'summer'] }, {
    head: 'The house by the dunes', kicker: 'Summer rental', sub: 'Sleeps six, steps from the beach, outdoor shower and a big table.', items: ['3|bedrooms', '2|min to sea', '6|guests'], cta: 'Check dates', labels: { photo: 'beach', coords: 'Dune Road, Bayport', tone: 'glacier', hf: 'dmIt' } }),
  s('st6b-pan-city', 's6Panorama', 'mono', 'grotesk-plex', 'City Skyline Panorama Story', ['business', 'real-estate'], { tier: P, extra: ['office space', 'skyline', 'workspace', 'panorama', 'city'] }, {
    head: 'Offices with a view', kicker: 'Now leasing', sub: 'Flexible floors from 40 to 400 m², terrace on every level.', items: ['24|floors', '360°|views', '2027|ready'], cta: 'Book a tour', labels: { photo: 'city', coords: 'Pier District, Riverton', tone: 'chalk', hf: 'bodoni' } }),
  s('st6b-pan-vineyard', 's6Panorama', 'terracotta', 'cormorant-vibes', 'Harvest Weekend Panorama Story', ['food', 'travel'], { tier: P, extra: ['harvest', 'vineyard', 'farm stay', 'panorama', 'autumn'], anim: true }, {
    head: 'Harvest weekend at the farm', kicker: 'September', sub: 'Pick, press, feast. Long tables in the orchard on Saturday night.', items: ['2|days', '40|guests', '1|long table'], cta: 'Reserve', labels: { photo: 'nature', coords: 'Orchard Lane, Pine Ridge', tone: 'oat', hf: 'garIt' } }),
  s('st6b-pan-studio', 's6Panorama', 'mint', 'playfair-lato', 'Creative Studio Panorama Story', ['business'], { tier: P, extra: ['studio', 'creative agency', 'workspace', 'panorama', 'portfolio'] }, {
    head: 'Our new studio is open', kicker: 'We moved', sub: 'More light, more desks, the same team. Come by for coffee.', items: ['14|people', '3|floors', '1|dog'], cta: 'Say hello', labels: { photo: 'workspace', coords: 'Mill Building, Level 2', tone: 'sage' } }),
  s('st6b-pan-lake', 's6Panorama', 'midnight', 'dmserif-dmsans', 'Lakeside Cabin Panorama Story', ['travel', 'nature'], { tier: P, extra: ['cabin', 'lake', 'getaway', 'panorama', 'weekend escape'] }, {
    head: 'Cabin season is here', kicker: 'Winter weekends', sub: 'Wood stove, canoe, sauna by the water. Two-night minimum.', items: ['2|nights min', '1|sauna', '0|wifi'], cta: 'Book the cabin', labels: { photo: 'nature', coords: 'Lake Arden North Shore', tone: 'navy', hf: 'dmIt' } }),
];
