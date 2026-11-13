/** W5-J door hangers, table tents / place cards and name tags. Fictional hotels, shops, events and people. */
import type { Entry } from '../catalog.ts';
import { mk, F_DH, F_TB, F_PL, F_NT } from './w5j-tags.ts';

const dh = mk('door-hanger', F_DH, 'door-hanger', ['door knob hanger']);
const tb = mk('table-card', F_TB, 'table-tent', ['table sign']);
const pl = mk('table-card', F_PL, 'place-card', ['seating']);
const nt = mk('name-tag', F_NT, 'name-tag', ['name sticker', 'id badge']);

export const W5J_DH: Entry[] = [
  // ---- hotel do not disturb (2 pages)
  dh('dh5j-dnd-royal', 'j5DhDnd', 'royal', 'cinzel-garamond', 'Hotel Do Not Disturb Door Hanger', ['travel', 'elegant'], ['hotel', 'do not disturb', 'make up room', 'hospitality'], {
    sub: 'Resting after a long journey. Thank you for letting us sleep in.', note: 'Fresh towels and a tidy room would be lovely today.', brand: 'The Marlow Hotel', labels: { df: 'cinzel' } }),
  dh('dh5j-dnd-midnight', 'j5DhDnd', 'midnight', 'grotesk-plex', 'Modern Hotel Door Sign', ['travel', 'minimal'], ['hotel door sign', 'privacy sign', 'dark blue', 'boutique hotel'], {
    sub: 'Recharging. Please come back later.', note: 'Ready for housekeeping whenever you are.', brand: 'Nimbus Hotel · Riverton', labels: { df: 'space-grotesk', lines: 'Do not|disturb', lines2: 'Clean|my room|please' } }),
  dh('dh5j-dnd-forest', 'j5DhDnd', 'forest', 'playfair-lato', 'Cabin Retreat Door Hanger', ['travel', 'nature'], ['cabin', 'lodge', 'privacy', 'green'], {
    sub: 'Gone dreaming of pine trees. Quiet please.', note: 'Out exploring the trails. Housekeeping welcome.', brand: 'Cedar Hollow Lodge', labels: { df: 'playfair-display', lines: 'Quiet|please', lines2: 'Out|exploring' } }),
  dh('dh5j-dnd-dusk', 'j5DhDnd', 'dusk', 'bebas-inter', 'Dorm Room Door Hanger', ['lifestyle', 'education'], ['dorm room', 'student', 'studying', 'purple'], {
    sub: 'Exam week. Snacks may be left outside the door.', note: 'Come on in, the kettle is on.', brand: 'Room 214 · Hall B', labels: { df: 'bebas-neue', lines: 'Studying|do not|disturb', lines2: 'Door is|open' } }),
  // ---- business promo (2 pages)
  dh('dh5j-promo-lawn', 'j5DhPromo', 'mint', 'jakarta-jakarta', 'Lawn Care Promo Door Hanger', ['business', 'nature'], ['lawn care', 'landscaping', 'gardening service', 'coupon'], {
    brand: 'Greenleaf Lawn Co.', head: 'Your greenest lawn yet', sub: 'Weekly mowing, edging and seasonal clean-ups for your street.', items: ['Weekly or bi-weekly mowing', 'Hedge trimming and edging', 'Leaf and garden clean-ups', 'Free quote within 24 hours'], phone: '+1 555 0142', web: 'greenleaflawn.example', cta: 'Get your free quote', note: 'New customers only. Expires Aug 31, 2027.', stats: [{ v: '12', l: 'years caring for local gardens' }, { v: '4.9', l: 'average rating from 300+ neighbours' }, { v: '100%', l: 'electric, quiet mowers' }], labels: { photo: 'plants', burst: '20% off', offer: '20% off your first month', code: 'GREEN20', mark: '0' } }),
  dh('dh5j-promo-clean', 'j5DhPromo', 'sky', 'poppins-dmsans', 'House Cleaning Door Hanger', ['business', 'lifestyle'], ['cleaning service', 'maid service', 'home cleaning', 'blue'], {
    brand: 'Sparkle & Co.', head: 'Come home to clean', sub: 'Trusted, insured cleaners serving the Lakeview area.', items: ['Regular and deep cleans', 'Eco-friendly products', 'Move-in and move-out cleans', 'Same cleaner every visit'], phone: '+1 555 0167', web: 'sparkleco.example', cta: 'Book your first clean', note: 'One coupon per household. Expires Dec 31, 2027.', stats: [{ v: '2,000+', l: 'homes cleaned last year' }, { v: '100%', l: 'satisfaction guarantee' }, { v: '7', l: 'days a week, flexible times' }], labels: { photo: 'interior', burst: '$30 off', offer: '$30 off your first clean', code: 'FRESH30', mark: '2' } }),
  dh('dh5j-promo-pizza', 'j5DhPromo', 'coral', 'alfa-worksans', 'Pizza Delivery Door Hanger', ['food', 'business'], ['pizza', 'delivery', 'restaurant promo', 'menu'], {
    brand: 'Slice Street Pizza', head: 'Hot pizza at your door', sub: 'Wood-fired, hand-stretched and delivered in 30 minutes.', items: ['Free delivery over $20', 'Gluten-free bases available', 'Open late on weekends', 'Order online or by phone'], phone: '+1 555 0188', web: 'slicestreet.example', cta: 'Order tonight', note: 'Valid on large pizzas. Not valid with other offers.', stats: [{ v: '30', l: 'minute delivery or the next one is free' }, { v: '24h', l: 'slow-rise dough' }, { v: '9', l: 'neighbourhoods served' }], labels: { photo: 'food', burst: '2 for 1', offer: 'Buy one large, get one free', code: 'SLICE2', mark: '1', df: 'alfa-slab-one' } }),
  dh('dh5j-promo-realtor', 'j5DhPromo', 'ivory', 'playfair-lato', 'Real Estate Door Hanger', ['real-estate', 'business'], ['realtor', 'just sold', 'home valuation', 'property'], {
    brand: 'Harper Homes Realty', head: 'Just sold on your street', sub: 'Curious what your home is worth? Get a free valuation.', items: ['Free home valuation', 'Local market report', 'Professional photos and staging', 'Sold above asking: 9 of 10 homes'], phone: '+1 555 0123', web: 'harperhomes.example', cta: 'Request your free valuation', note: 'No obligation. Just a friendly chat.', stats: [{ v: '98', l: 'homes sold in Riverton this year' }, { v: '21', l: 'average days on market' }, { v: '5★', l: 'client reviews' }], labels: { photo: 'homes', burst: 'Free', offer: 'Free home valuation', ctitle: 'Your next step', mark: '3' } }),
  dh('dh5j-promo-pest', 'j5DhPromo', 'lime', 'oswald-sourcesans', 'Window Cleaning Door Hanger', ['business'], ['window cleaning', 'exterior cleaning', 'home service', 'dark'], {
    brand: 'ClearView Windows', head: 'Streak-free, guaranteed', sub: 'Inside and outside window cleaning for homes and shops.', items: ['Pure-water pole system', 'Gutters and frames included', 'Fully insured team', 'Monthly or one-off visits'], phone: '+1 555 0159', web: 'clearview.example', cta: 'Book a visit', note: 'First visit only. Expires Oct 31, 2027.', stats: [{ v: '15k', l: 'windows cleaned every month' }, { v: '0', l: 'chemicals on your glass' }, { v: '48h', l: 'rain guarantee' }], labels: { photo: 'homes', burst: '15% off', offer: '15% off your first visit', code: 'CLEAR15', mark: '4', df: 'oswald' } }),
  dh('dh5j-promo-gym', 'j5DhPromo', 'crimson', 'anton-roboto', 'Gym Opening Door Hanger', ['fitness', 'business'], ['gym', 'new gym', 'fitness promo', 'free pass'], {
    brand: 'Pulse Fitness', head: 'Now open on Elm Street', sub: 'Your neighbourhood gym with classes for every level.', items: ['40+ classes every week', 'Open 5am to 11pm', 'Free parking and lockers', 'No joining fee this month'], phone: '+1 555 0174', web: 'pulsefit.example', cta: 'Claim your free week', note: 'New members, age 16+.', stats: [{ v: '40+', l: 'classes a week' }, { v: '18', l: 'hours open daily' }, { v: '0', l: 'joining fee in May' }], labels: { photo: 'fitness', burst: 'Free week', offer: 'One free week pass', code: 'PULSE7', mark: '1', df: 'anton' } }),
  // ---- community
  dh('dh5j-comm-cleanup', 'j5DhCommunity', 'forest', 'oswald-sourcesans', 'Neighbourhood Clean-up Door Hanger', ['nonprofit', 'nature'], ['community event', 'clean-up day', 'volunteer', 'neighbourhood'], {
    kicker: 'Neighbours, let\'s do this', head: 'Spring Clean-up Day', sub: 'Gloves, bags and coffee provided. Bring your family and friends.', date: 'Saturday, April 17', time: '9:00 am – 12:00 pm', place: 'Meet at Elm Street Park gate', items: ['9:00|Welcome and coffee', '9:30|Litter pick in teams', '11:00|Plant spring bulbs', '11:45|Picnic lunch'], cta: 'Scan to sign up', web: 'elmstreet.example/cleanup', brand: 'Elm Street Residents Group', labels: { month: 'April', day: '17', df: 'oswald' } }),
  dh('dh5j-comm-vote', 'j5DhCommunity', 'sky', 'montserrat-opensans', 'Vote Reminder Door Hanger', ['politics', 'nonprofit'], ['vote reminder', 'election day', 'civic', 'nonpartisan'], {
    kicker: 'Your voice matters', head: 'Election Day Is Coming', sub: 'Know where and when to vote. This reminder is nonpartisan.', date: 'Tuesday, November 2', time: 'Polls open 7 am – 8 pm', place: 'Riverton Library, Hall B', items: ['Oct 12|Registration deadline', 'Oct 18|Early voting begins', 'Oct 29|Mail ballots due', 'Nov 2|Election day'], cta: 'Check your registration', web: 'votinginfo.example', brand: 'Riverton Civic League', labels: { month: 'Nov', day: '2', schedTitle: 'Key dates', df: 'montserrat' } }),
  dh('dh5j-comm-block', 'j5DhCommunity', 'candy', 'fredoka-nunito', 'Block Party Door Hanger', ['celebration', 'kids'], ['block party', 'street party', 'summer', 'neighbours'], {
    kicker: 'You are invited', head: 'Maple Lane Block Party', sub: 'Bring a dish to share and a chair. We will bring the music.', date: 'Saturday, July 10', time: '3 pm until the stars come out', place: 'Maple Lane, between No. 2 and No. 40', items: ['3:00|Bouncy castle and chalk art', '4:30|Potluck tables open', '6:00|Bike parade', '7:30|Outdoor movie'], cta: 'Scan to RSVP', web: 'maplelane.example', brand: 'Your Maple Lane neighbours', labels: { month: 'July', day: '10', df: 'fredoka' } }),
  dh('dh5j-comm-water', 'j5DhCommunity', 'ocean', 'jakarta-jakarta', 'Water Works Notice Door Hanger', ['news', 'business'], ['service notice', 'road works', 'utility notice', 'public notice'], {
    kicker: 'Notice to residents', head: 'Water Main Upgrade', sub: 'Water may be off for short periods. We are sorry for the disruption.', date: 'Monday, June 7 – Friday, June 11', time: 'Work hours 8 am – 5 pm', place: 'Oak Avenue, Nos. 1 to 88', items: ['Mon|Road signs and fencing', 'Tue|Pipe works, north side', 'Thu|Pipe works, south side', 'Fri|Road resurfacing'], cta: 'Scan for live updates', web: 'rivertonwater.example', brand: 'Riverton Water Services', labels: { month: 'June', day: '7', df: 'plus-jakarta-sans', schedTitle: 'Work plan' } }),
  // ---- playful
  dh('dh5j-play-baby', 'j5DhPlayful', 'lavender', 'fredoka-nunito', 'Baby Sleeping Door Hanger', ['kids', 'lifestyle'], ['nursery', 'baby sleeping', 'quiet sign', 'pastel'], {
    kicker: 'Nap time', sub: 'Please knock softly or leave packages by the door.', name: 'Little Luna', labels: { lines: 'Shh|baby|sleeping', df: 'fredoka', sf: 'pacifico' } }),
  dh('dh5j-play-genius', 'j5DhPlayful', 'sunshine', 'fredoka-nunito', 'Genius at Work Door Hanger', ['kids', 'education'], ['kids room', 'homework', 'bedroom sign', 'funny'], {
    kicker: 'Do not disturb', sub: 'Building a rocket. Snacks accepted.', name: 'Oscar\'s room', labels: { lines: 'Genius|at|work', df: 'luckiest-guy', sf: 'pacifico' } }),
  dh('dh5j-play-gaming', 'j5DhPlayful', 'lime', 'grotesk-plex', 'Teen Room Door Hanger', ['kids', 'bold'], ['teen room', 'bedroom door', 'neon', 'focus mode'], {
    kicker: 'Focus mode', sub: 'Headphones on. Text me, do not knock.', name: 'Maya', labels: { lines: 'In the|zone', df: 'archivo-black', sf: 'permanent-marker' } }),
  dh('dh5j-play-welcome', 'j5DhPlayful', 'coral', 'poppins-dmsans', 'Welcome Home Door Hanger', ['lifestyle', 'celebration'], ['welcome home', 'housewarming', 'new home', 'coral'], {
    kicker: 'Hello neighbour', sub: 'Welcome to the street! Come by No. 12 for coffee anytime.', name: 'The Alvarez family', labels: { lines: 'Welcome|home', df: 'archivo-black', sf: 'dancing-script' } }),
  // ---- missed you
  dh('dh5j-missed-delivery', 'j5DhMissed', 'paper', 'jakarta-jakarta', 'Sorry We Missed You Door Hanger', ['business', 'ecommerce'], ['delivery notice', 'missed delivery', 'courier', 'parcel'], {
    brand: 'Swift Parcel Co.', head: 'Sorry we missed you', sub: 'We tried to deliver your parcel today. Here is what we did:', items: ['Left it in a safe place (porch / garage)', 'Left it with your neighbour at No. ____', 'Took it back to the depot', 'We will try again tomorrow'], cta: 'Questions? Call or rebook online', phone: '+1 555 0131', web: 'swiftparcel.example', labels: { fields: 'Date and time|Driver|Notes', df: 'plus-jakarta-sans' } }),
  dh('dh5j-missed-service', 'j5DhMissed', 'slate', 'oswald-sourcesans', 'Service Visit Door Hanger', ['business'], ['service visit', 'technician', 'maintenance notice', 'home service'], {
    brand: 'BrightSpark Electric', head: 'We stopped by today', sub: 'Your technician visited for your scheduled appointment:', items: ['Work completed, all tested', 'Parts ordered, we will return', 'No one home, please rebook', 'Meter read, no action needed'], cta: 'Need anything else? Call us', phone: '+1 555 0119', web: 'brightspark.example', labels: { fields: 'Date|Technician|Notes', df: 'oswald' } }),
];

export const W5J_TB: Entry[] = [
  // ---- wreath table numbers
  tb('tb5j-wreath-ivory', 'j5TbWreath', 'ivory', 'cormorant-vibes', 'Wreath Table Number Card', ['love', 'elegant'], ['wedding table number', 'greenery', 'reception', 'classic'], {
    head: 'Ava & Daniel', date: 'June 14, 2027', labels: { num: '1', df: 'cormorant-garamond' } }),
  tb('tb5j-wreath-blush', 'j5TbWreath', 'blush', 'cormorant-vibes', 'Blush Wreath Table Number', ['love', 'celebration'], ['table number', 'pink', 'wedding reception', 'floral'], {
    head: 'Rosa & Ben', date: '06 · 05 · 2027', labels: { num: '4', df: 'cormorant-garamond' } }),
  tb('tb5j-wreath-forest', 'j5TbWreath', 'forest', 'cinzel-garamond', 'Forest Gold Table Number', ['love', 'elegant'], ['dark green', 'gold', 'formal dinner', 'table number'], {
    head: 'Freya & Elliot', date: 'September 25, 2027', labels: { num: '7', df: 'cinzel' } }),
  tb('tb5j-wreath-sage', 'j5TbWreath', 'mint', 'playfair-lato', 'Sage Table Number Card', ['love', 'nature'], ['sage green', 'garden party', 'table number', 'spring'], {
    head: 'Holly & Rowan', date: 'May 1, 2027', labels: { num: '12', df: 'playfair-display' } }),
  tb('tb5j-wreath-gala', 'j5TbWreath', 'royal', 'cinzel-garamond', 'Gala Dinner Table Number', ['elegant', 'nonprofit'], ['gala', 'charity dinner', 'navy', 'gold'], {
    head: 'Riverton Hope Gala', date: 'April 30, 2027', labels: { num: '9', word: 'Table', df: 'cinzel' } }),
  // ---- arch + guest list
  tb('tb5j-arch-terracotta', 'j5TbArch', 'terracotta', 'dmserif-dmsans', 'Arch Table Card With Guest Names', ['love', 'celebration'], ['guest list', 'seating chart', 'boho', 'arch'], {
    kicker: 'Seated here', head: 'Rosa & Kai', items: ['Lucia Romero', 'Mateo Romero', 'Ana Silva', 'Jon Park', 'Priya Nair', 'Tom Nair'], labels: { num: '3', sf: 'sacramento' } }),
  tb('tb5j-arch-blush', 'j5TbArch', 'blush', 'playfair-lato', 'Blush Arch Table Number', ['love'], ['wedding seating', 'guest names', 'pink', 'arch'], {
    kicker: 'Guests', head: 'Lily & Aaron', items: ['Grace Moore', 'Henry Moore', 'Ella Brooks', 'Noah Brooks', 'Mia Chen', 'Leo Chen', 'Zoe Hart', 'Sam Hart'], labels: { num: '5', df: 'playfair-display' } }),
  tb('tb5j-arch-sky', 'j5TbArch', 'sky', 'jakarta-jakarta', 'Conference Table Card', ['business'], ['conference', 'corporate dinner', 'table assignment', 'blue'], {
    kicker: 'Table guests', head: 'Nimbus Summit Dinner', items: ['Jordan Lee · Nimbus', 'Ana Ortiz · Brightline', 'Sam Wu · Meridian', 'Kate Bell · Harbor', 'Raj Patel · Orbit', 'Lea Cruz · Nimbus'], labels: { num: '2', sf: 'allura' } }),
  tb('tb5j-arch-lavender', 'j5TbArch', 'lavender', 'cormorant-vibes', 'Lilac Arch Table Card', ['love', 'celebration'], ['bridal shower', 'brunch', 'seating', 'purple'], {
    kicker: 'Brunch guests', head: 'Chloe\'s bridal brunch', items: ['Hannah', 'Lou', 'Priya', 'Mira', 'Ines', 'Ruth'], labels: { num: '1' } }),
  tb('tb5j-arch-emerald', 'j5TbArch', 'emerald', 'cinzel-garamond', 'Emerald Arch Table Number', ['elegant', 'love'], ['emerald', 'gold', 'luxury wedding', 'table number'], {
    head: 'Eleanor & Charles', labels: { num: '8', df: 'cinzel' } }),
  // ---- menu QR tent
  tb('tb5j-qr-cafe', 'j5TbMenuQR', 'paper', 'dmserif-dmsans', 'Cafe QR Menu Table Tent', ['food', 'business'], ['qr menu', 'scan to order', 'wifi password', 'cafe table'], {
    brand: 'Rolling Bean', head: 'Scan to order', sub: 'Order and pay from your table. We bring it to you.', handle: '@rollingbean', note: 'Refills on filter coffee are always free.', labels: { wifi: 'RollingBean-Guest', pass: 'flatwhite', mark: '0' } }),
  tb('tb5j-qr-bistro', 'j5TbMenuQR', 'forest', 'playfair-lato', 'Bistro Table Tent Card', ['food', 'elegant'], ['restaurant', 'digital menu', 'table tent', 'green'], {
    brand: 'Olive & Thyme', head: 'Today\'s menu', sub: 'Seasonal dishes from local farms. Ask about wine pairings.', handle: '@oliveandthyme', note: 'Please tell us about any allergies.', labels: { wifi: 'OliveThyme', pass: 'rosemary22', mark: '2' } }),
  tb('tb5j-qr-bar', 'j5TbMenuQR', 'dusk', 'bebas-inter', 'Bar Happy Hour Table Tent', ['food', 'music'], ['bar', 'happy hour', 'cocktail menu', 'night'], {
    brand: 'The Night Owl', head: 'Happy hour 5–7', sub: 'Half-price cocktails and small plates. Scan for the full list.', handle: '@nightowlbar', note: 'Live jazz every Thursday.', labels: { wifi: 'NightOwl', pass: 'hoothoot', mark: '4', df: 'bebas-neue' } }),
  tb('tb5j-qr-hotel', 'j5TbMenuQR', 'ivory', 'cinzel-garamond', 'Hotel Room Service Tent Card', ['travel', 'food'], ['room service', 'hotel', 'qr code', 'guest info'], {
    brand: 'The Marlow', head: 'Room service', sub: 'Scan to order breakfast to your room from 6:30 am.', handle: 'Dial 0 for reception', note: 'Late checkout on request.', labels: { wifi: 'Marlow-Guest', pass: 'Room number', mark: '3' } }),
  tb('tb5j-qr-coworking', 'j5TbMenuQR', 'slate', 'grotesk-plex', 'Coworking Desk Tent Card', ['business', 'technology'], ['coworking', 'office', 'wifi card', 'desk sign'], {
    brand: 'Hive Works', head: 'Welcome to the hive', sub: 'Scan to book rooms, print and order coffee.', handle: '@hiveworks', note: 'Quiet zone on the second floor.', labels: { wifi: 'HiveWorks-5G', pass: 'buzzbuzz2027', mark: '1' } }),
  // ---- reserved (tent + place)
  tb('tb5j-res-ivory', 'j5TbReserved', 'ivory', 'cormorant-vibes', 'Reserved Table Card', ['elegant', 'love'], ['reserved sign', 'wedding', 'family table', 'classic'], {
    kicker: 'This table is', head: 'Reserved', name: 'for the family of the bride', labels: { script: '1' } }),
  tb('tb5j-res-mono', 'j5TbReserved', 'mono', 'cinzel-garamond', 'Black and White Reserved Card', ['minimal', 'business'], ['reserved', 'restaurant', 'monochrome', 'table tent'], {
    head: 'Reserved', name: 'Party of six', time: 'From 7:30 pm', labels: { df: 'cinzel' } }),
  tb('tb5j-res-forest', 'j5TbReserved', 'forest', 'playfair-lato', 'Reserved for Guest Speaker', ['business', 'elegant'], ['reserved seat', 'speaker', 'conference', 'green'], {
    kicker: 'Reserved for', head: 'Guest speaker', name: 'Dr. Amara Okafor', labels: { df: 'playfair-display' } }),
  pl('tb5j-res-place-blush', 'j5TbReserved', 'blush', 'cormorant-vibes', 'Reserved Place Card', ['love', 'elegant'], ['reserved', 'place card', 'pink', 'wedding'], {
    head: 'Reserved', labels: { script: '1' } }),
  pl('tb5j-res-place-ivory', 'j5TbReserved', 'ivory', 'cinzel-garamond', 'Reserved Seat Place Card', ['elegant', 'business'], ['reserved seat', 'event', 'gold', 'small card'], {
    head: 'Reserved', labels: { df: 'cinzel' } }),
  // ---- place cards
  pl('tb5j-pl-script-ivory', 'j5PlScript', 'ivory', 'cormorant-vibes', 'Script Name Place Card', ['love', 'elegant'], ['wedding place card', 'guest name', 'greenery', 'calligraphy'], {
    name: 'Eleanor Grant', labels: { num: '4', meal: 'Fish' } }),
  pl('tb5j-pl-script-blush', 'j5PlScript', 'blush', 'cormorant-vibes', 'Blush Floral Place Card', ['love'], ['place card', 'pink', 'floral', 'name card'], {
    name: 'Julia Moreno', labels: { num: '2', sf: 'parisienne' } }),
  pl('tb5j-pl-script-mint', 'j5PlScript', 'mint', 'playfair-lato', 'Sage Place Card', ['love', 'nature'], ['sage', 'greenery', 'escort card', 'garden'], {
    name: 'Oliver Bennett', labels: { meal: 'Vegetarian', sf: 'allura' } }),
  pl('tb5j-pl-band-sky', 'j5PlBand', 'sky', 'montserrat-opensans', 'Modern Band Place Card', ['business', 'minimal'], ['corporate dinner', 'seating card', 'blue', 'table number'], {
    name: 'Jordan Lee', labels: { num: '6', meal: 'Nimbus Labs' } }),
  pl('tb5j-pl-band-terracotta', 'j5PlBand', 'terracotta', 'dmserif-dmsans', 'Terracotta Place Card', ['love', 'celebration'], ['boho', 'place card', 'table number', 'earthy'], {
    name: 'Lucia Romero', labels: { num: '3', meal: 'Chicken' } }),
  pl('tb5j-pl-band-midnight', 'j5PlBand', 'midnight', 'grotesk-plex', 'Dark Modern Place Card', ['business', 'technology'], ['awards dinner', 'seating', 'dark', 'modern'], {
    name: 'Sam Okoro', labels: { num: '11', meal: 'Table host', word: 'Table' } }),
  pl('tb5j-pl-mono-forest', 'j5PlMono', 'forest', 'cinzel-garamond', 'Monogram Place Card', ['elegant', 'love'], ['monogram', 'gold', 'formal dinner', 'initial'], {
    name: 'Charles Hart', labels: { num: '1', meal: 'Beef', df: 'cinzel' } }),
  pl('tb5j-pl-mono-lavender', 'j5PlMono', 'lavender', 'cormorant-vibes', 'Lilac Initial Place Card', ['love', 'celebration'], ['initial', 'purple', 'bridal brunch', 'name card'], {
    name: 'Priya', labels: { meal: 'Brunch table', script: '1' } }),
  pl('tb5j-pl-mono-candy', 'j5PlMono', 'candy', 'fredoka-nunito', 'Kids Party Place Card', ['kids', 'celebration'], ['kids party', 'birthday', 'name card', 'pink'], {
    name: 'Zoe', labels: { meal: 'Party table', df: 'fredoka' } }),
  pl('tb5j-pl-mono-paper', 'j5PlMono', 'paper', 'dmserif-dmsans', 'Thanksgiving Place Card', ['food', 'celebration'], ['thanksgiving', 'dinner party', 'holiday table', 'cream'], {
    name: 'Grandma Rose', labels: { meal: 'Head of the table', df: 'dm-serif-display' } }),
];

export const W5J_NT: Entry[] = [
  // ---- hello
  nt('nt5j-hello-red', 'j5NtHello', 'boishakh', 'anton-roboto', 'Classic Hello Name Tag', ['business', 'bold'], ['hello my name is', 'networking', 'red', 'sticker'], {
    name: 'Alex', brand: 'Riverton Networking Night', labels: { df: 'anton', nf: 'permanent-marker' } }),
  nt('nt5j-hello-sky', 'j5NtHello', 'sky', 'montserrat-opensans', 'Blue Hello Name Badge', ['business', 'education'], ['name sticker', 'open day', 'blue', 'welcome'], {
    name: 'Priya', brand: 'Lakeview School Open Day', labels: { df: 'montserrat', nf: 'caveat' } }),
  nt('nt5j-hello-lime', 'j5NtHello', 'lime', 'grotesk-plex', 'Neon Hello Name Tag', ['technology', 'bold'], ['meetup', 'tech meetup', 'neon', 'hackathon'], {
    name: 'Kenji', brand: 'Hack Night 2027', labels: { df: 'archivo-black', nf: 'permanent-marker', hello: 'HI THERE' } }),
  nt('nt5j-hello-candy', 'j5NtHello', 'candy', 'fredoka-nunito', 'Pink Hello Name Sticker', ['celebration', 'kids'], ['party', 'baby shower', 'pink', 'name sticker'], {
    name: 'Auntie Clara', brand: 'Baby Moreau Shower', labels: { df: 'fredoka', nf: 'caveat', hello: 'HELLO!' } }),
  nt('nt5j-hello-forest', 'j5NtHello', 'forest', 'oswald-sourcesans', 'Green Volunteer Hello Tag', ['nonprofit', 'nature'], ['volunteer', 'clean-up', 'green', 'community'], {
    name: 'Marcus', brand: 'Greenway Volunteers', labels: { df: 'oswald', nf: 'kalam' } }),
  // ---- conference badge
  nt('nt5j-badge-midnight', 'j5NtBadge', 'midnight', 'grotesk-plex', 'Tech Conference Name Badge', ['technology', 'business'], ['conference badge', 'speaker badge', 'lanyard', 'dark'], {
    brand: 'Nimbus Summit', name: 'Jordan Lee', role: 'Head of Product', place: 'Brightline Studio', labels: { type: 'SPEAKER', df: 'space-grotesk' } }),
  nt('nt5j-badge-slate', 'j5NtBadge', 'slate', 'jakarta-jakarta', 'Corporate Event Badge', ['business'], ['corporate event', 'lanyard badge', 'attendee', 'teal'], {
    brand: 'Meridian Forum', name: 'Ana Ortiz', role: 'Finance Director', place: 'Harbor Group', labels: { type: 'ATTENDEE', df: 'plus-jakarta-sans' } }),
  nt('nt5j-badge-coral', 'j5NtBadge', 'coral', 'poppins-dmsans', 'Creative Festival Badge', ['marketing', 'music'], ['festival pass', 'creative conference', 'coral', 'lanyard'], {
    brand: 'Make Week', name: 'Sofia Reyes', role: 'Illustrator', place: 'Freelance', labels: { type: 'WORKSHOP HOST', df: 'poppins' } }),
  nt('nt5j-badge-sunshine', 'j5NtBadge', 'sunshine', 'bebas-inter', 'Event Staff Badge', ['music', 'business'], ['event staff', 'crew pass', 'yellow', 'backstage'], {
    brand: 'Harbour Lights Fest', name: 'Dev Patel', role: 'Stage Manager', place: 'Main stage', labels: { type: 'CREW', df: 'bebas-neue' } }),
  nt('nt5j-badge-emerald', 'j5NtBadge', 'emerald', 'cinzel-garamond', 'Gala Guest Badge', ['elegant', 'nonprofit'], ['vip badge', 'gala', 'green', 'gold'], {
    brand: 'Riverton Hope Gala', name: 'Helen Carter', role: 'Board Member', place: 'Riverton Youth Fund', labels: { type: 'VIP GUEST', df: 'cinzel' } }),
  // ---- staff
  nt('nt5j-staff-mint', 'j5NtStaff', 'mint', 'jakarta-jakarta', 'Pharmacy Staff Name Badge', ['health', 'business'], ['staff badge', 'employee name tag', 'pharmacy', 'photo badge'], {
    brand: 'Lakeview Pharmacy', name: 'Nora Kim', role: 'Pharmacist', labels: { ask: 'Ask me about flu shots' } }),
  nt('nt5j-staff-paper', 'j5NtStaff', 'paper', 'dmserif-dmsans', 'Cafe Barista Name Tag', ['food', 'business'], ['barista', 'cafe staff', 'employee badge', 'cream'], {
    brand: 'Rolling Bean', name: 'Theo', role: 'Head Barista', labels: { ask: 'Ask me about today\'s roast' } }),
  nt('nt5j-staff-sky', 'j5NtStaff', 'sky', 'montserrat-opensans', 'Retail Staff Name Badge', ['ecommerce', 'business'], ['retail staff', 'store employee', 'blue', 'photo'], {
    brand: 'Nimbus Gear', name: 'Leila Haddad', role: 'Tech Specialist', labels: { ask: 'Ask me about setup' } }),
  nt('nt5j-staff-lavender', 'j5NtStaff', 'lavender', 'playfair-lato', 'Salon Stylist Name Tag', ['beauty', 'business'], ['salon', 'stylist', 'purple', 'staff'], {
    brand: 'Glow Theory', name: 'Mira Sol', role: 'Senior Stylist', labels: { ask: 'Ask me about colour' } }),
  nt('nt5j-staff-ocean', 'j5NtStaff', 'ocean', 'poppins-dmsans', 'Museum Guide Name Badge', ['education', 'travel'], ['museum guide', 'tour guide', 'teal', 'volunteer'], {
    brand: 'Maritime Museum', name: 'Walter Hughes', role: 'Volunteer Guide', labels: { ask: 'Ask me about the lighthouse' } }),
  // ---- kids
  nt('nt5j-kids-sun', 'j5NtKids', 'sunshine', 'fredoka-nunito', 'Kids Camp Name Tag', ['kids', 'education'], ['summer camp', 'kids name tag', 'yellow', 'cloud'], {
    name: 'Leo', labels: { group: 'Blue Group', df: 'fredoka' } }),
  nt('nt5j-kids-sky', 'j5NtKids', 'sky', 'fredoka-nunito', 'Cloud Kids Name Badge', ['kids'], ['nursery', 'daycare', 'blue', 'first day'], {
    name: 'Ava', labels: { group: 'Little Stars', df: 'fredoka' } }),
  nt('nt5j-kids-candy', 'j5NtKids', 'candy', 'fredoka-nunito', 'Pink Party Name Tag', ['kids', 'celebration'], ['birthday party', 'kids party', 'pink', 'name sticker'], {
    name: 'Isla', labels: { group: 'Party crew', df: 'titan-one' } }),
  nt('nt5j-kids-mint', 'j5NtKids', 'mint', 'fredoka-nunito', 'School Trip Name Tag', ['kids', 'education'], ['school trip', 'field trip', 'green', 'class'], {
    name: 'Omar', labels: { group: 'Class 3B · Ms Rivera', df: 'fredoka' } }),
  nt('nt5j-kids-lavender', 'j5NtKids', 'lavender', 'fredoka-nunito', 'Library Club Name Tag', ['kids', 'education'], ['reading club', 'library', 'purple', 'kids badge'], {
    name: 'Mila', labels: { group: 'Bookworms club', hi: 'Hello, I am', df: 'luckiest-guy' } }),
  // ---- stripe
  nt('nt5j-stripe-coral', 'j5NtStripe', 'coral', 'anton-roboto', 'Volunteer Name Badge', ['nonprofit'], ['volunteer badge', 'charity event', 'coral', 'stripes'], {
    name: 'Rosa Diaz', role: 'Registration desk', brand: 'Riverton Fun Run 2027', labels: { type: 'Volunteer', pron: 'she/her', df: 'anton' } }),
  nt('nt5j-stripe-midnight', 'j5NtStripe', 'midnight', 'grotesk-plex', 'Workshop Facilitator Badge', ['education', 'technology'], ['workshop', 'facilitator', 'dark', 'pronouns'], {
    name: 'Sam Okoro', role: 'Design sprint lead', brand: 'Brightline Labs', labels: { type: 'Facilitator', pron: 'they/them', df: 'space-grotesk' } }),
  nt('nt5j-stripe-forest', 'j5NtStripe', 'forest', 'oswald-sourcesans', 'Trail Guide Name Badge', ['nature', 'travel'], ['guide', 'outdoor event', 'green', 'park ranger'], {
    name: 'Ian Moss', role: 'Trail guide', brand: 'Pine Valley Nature Days', labels: { type: 'Guide', pron: 'he/him', df: 'oswald' } }),
  nt('nt5j-stripe-royal', 'j5NtStripe', 'royal', 'cinzel-garamond', 'Wedding Coordinator Badge', ['love', 'business'], ['wedding planner', 'coordinator', 'navy', 'gold'], {
    name: 'Clara Bloom', role: 'Day-of coordinator', brand: 'Bloom Events', labels: { type: 'Coordinator', df: 'cinzel' } }),
  nt('nt5j-stripe-crimson', 'j5NtStripe', 'crimson', 'bebas-inter', 'Team Member Name Badge', ['fitness', 'business'], ['team badge', 'coach', 'red', 'sports event'], {
    name: 'Jade Wells', role: 'Head coach', brand: 'Riverton Otters Swim Club', labels: { type: 'Team', pron: 'she/her', df: 'bebas-neue' } }),
];
