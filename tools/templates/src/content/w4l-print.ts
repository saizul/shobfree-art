/** W4-L small print: postcards, bookmarks, ID badges, gift tags/certificates, labels, coupons, tees, roll-ups, podcast covers. */
import type { Entry } from '../catalog.ts';
import { ll, styles } from './w4l-def.ts';

styles('editorial', 'l4PostEditorial', 'l4GiftCert', 'l4RollEditorial', 'l4PodRing', 'l4IdPress', 'l4LabelApothecary');
styles('swiss', 'l4PostSwiss', 'l4BmRuler', 'l4IdRole', 'l4CouponSwiss', 'l4TeeSwiss', 'l4RollSwiss');
styles('doodle', 'l4PostMap', 'l4TeeDoodle');
styles('foil', 'l4PostFoil', 'l4BmFoil', 'l4GiftTag', 'l4LabelSeal');
styles('duotone', 'l4BmDuotone', 'l4RollDuotone');
styles('plain', 'l4BmMemorial', 'l4IdGamer', 'l4LabelSticker', 'l4TeePixel', 'l4RollCivic', 'l4RollFaith');

const pc = ll('postcard'), bm = ll('bookmark'), id = ll('id-card'), gf = ll('gift-card'), lb = ll('label'), cp = ll('coupon'), te = ll('tshirt'), ru = ll('rollup-banner'), po = ll('podcast-cover');

export const W4L_PRINT: Entry[] = [
  /* ---------------- postcards (14) ---------------- */
  pc('pc4l-ed-coast', 'l4PostEditorial', 'paper', 'playfair-lato', 'Greetings from the coast postcard (editorial)', ['topic:travel', 'greetings from', 'seaside', 'souvenir postcard', 'beach'], {
    kicker: 'Greetings from', head: 'Port Ellis', sub: '50.61° N\n3.41° W\nSummer 2026', body: 'Sun every day, chips every night. The lighthouse tour was worth the 214 steps. Back Sunday!', brand: 'Saltwater Retreats', web: 'saltwater.example', labels: { photo: 'beach' },
  }),
  pc('pc4l-ed-mountain', 'l4PostEditorial', 'stone', 'dmserif-dmsans', 'Mountain town postcard (duotone, editorial)', ['topic:travel', 'topic:nature', 'mountains', 'hiking', 'souvenir postcard'], {
    kicker: 'Greetings from', head: 'Alder Ridge', sub: 'Elev. 1,840 m\nTrail 03', body: 'We made it to the top before the clouds. Legs are jelly, views were silly. Miss you.', brand: 'Trailbook', web: 'trailbook.example', labels: { photo: 'mountain', duo: '#1c1917|#e7e2d6' },
  }),
  pc('pc4l-ed-city', 'l4PostEditorial', 'mono', 'playfair-lato', 'City break postcard (editorial)', ['topic:travel', 'city break', 'urban', 'souvenir postcard'], {
    kicker: 'Love from', head: 'Northbridge', sub: 'Old Town\nMarket Day', body: 'Three museums, one excellent bakery and a tram ride to nowhere in particular. Perfect weekend.', brand: 'Visit Northbridge', web: 'visitnorthbridge.example', labels: { photo: 'city' },
  }),
  pc('pc4l-ed-cafe', 'l4PostEditorial', 'coral', 'dmserif-dmsans', 'Café loyalty postcard (editorial)', ['topic:food', 'cafe postcard', 'coffee shop', 'thank you customers'], {
    kicker: 'With love from', head: 'Crumb & Co.', sub: 'Est. 2019\nOpen 7–4', body: 'Thank you for being a regular! Bring this card in for a free pastry with any coffee this month.', brand: 'Crumb & Co.', web: 'crumbandco.example', labels: { photo: 'coffee', duo: '#3b0d0c|#ffe2d6' },
  }),
  pc('pc4l-swiss-museum', 'l4PostSwiss', 'mono', 'grotesk-plex', 'Museum exhibition postcard (Swiss)', ['topic:education', 'museum', 'exhibition', 'art gallery'], {
    kicker: 'Gallery Nine · Exhibition', head: 'Lines & Light', sub: 'Drawings, photographs and maps, 1920–1970.', items: ['12 Mar|Opening', '86|Works', 'Free|Entry'], body: 'Wish you were here for the opening night. The map room is magic.', brand: 'Gallery Nine', web: 'gallerynine.example', labels: { photo: 'interior' },
  }),
  pc('pc4l-swiss-realty', 'l4PostSwiss', 'sky', 'grotesk-plex', 'Just sold real estate postcard (Swiss)', ['topic:real-estate', 'just sold', 'direct mail', 'realtor postcard'], {
    kicker: 'Keystone Realty · Just sold', head: '14 Juniper Close', sub: 'Thinking of moving? Your neighbour’s home sold in nine days.', items: ['9|Days on market', '3|Bedrooms', '104%|Of asking'], body: 'Hello neighbour! Call me for a free, no-pressure valuation. — Priya, 555 0144', brand: 'Keystone Realty', web: 'keystone.example', labels: { photo: 'homes' },
  }),
  pc('pc4l-swiss-conf', 'l4PostSwiss', 'boishakh', 'grotesk-plex', 'Conference save-the-date postcard (Swiss)', ['topic:business', 'topic:technology', 'conference', 'save the date'], {
    kicker: 'Save the date', head: 'Build 27', sub: 'Two days of talks on design, data and the web.', items: ['4–5 Jun|Dates', '40|Speakers', 'NB|Northbridge'], body: 'Early-bird tickets open 1 February. See you there!', brand: 'Build Conference', web: 'build27.example', labels: { photo: 'tech' },
  }),
  pc('pc4l-map-roadtrip', 'l4PostMap', 'paper', 'fredoka-nunito', 'Road trip map postcard (hand-drawn)', ['topic:travel', 'road trip', 'hand drawn map', 'adventure'], {
    kicker: 'The great coast road', head: 'Our road trip', items: ['Ashford|day 1', 'Alder Ridge|day 2', 'Port Ellis|day 4', 'Saltmarsh|day 6', 'Home|day 7'], body: 'Seven days, one tiny car, zero arguments (almost). Here is our route!', labels: { icons: 'house|pine|sun|cup|star' },
  }),
  pc('pc4l-map-wedding', 'l4PostMap', 'blush', 'cormorant-vibes', 'Wedding weekend map postcard', ['topic:love', 'wedding map', 'wedding weekend', 'guest guide'], {
    kicker: 'Elena & James', head: 'The wedding weekend', items: ['Hotel|stay', 'Chapel|ceremony', 'Orchard|party', 'Café|brunch'], body: 'Everything is a short walk apart. Shuttle runs every 30 minutes on Saturday.', labels: { icons: 'house|star|flower|cup' },
  }),
  pc('pc4l-map-trail', 'l4PostMap', 'mint', 'fredoka-nunito', 'Nature trail map postcard (kids)', ['topic:nature', 'topic:kids', 'nature trail', 'park map'], {
    kicker: 'Riverside Park', head: 'Bug hunt trail', items: ['Gate|start', 'Big oak|look up', 'Pond|frogs!', 'Meadow|bees', 'Café|finish'], body: 'Tick each stop when you find it. Collect a sticker at the café!', labels: { icons: 'house|pine|sun|flower|cup' },
  }),
  pc('pc4l-map-food', 'l4PostMap', 'terracotta', 'alfa-worksans', 'Food walk map postcard', ['topic:food', 'food tour', 'walking tour', 'local guide'], {
    kicker: 'Old Town', head: 'A tasting walk', items: ['Bakery|buns', 'Market|cheese', 'Deli|olives', 'Café|tart'], body: 'Four stops, two hours, very full. Start before 11 for warm buns.', labels: { icons: 'cup|house|star|cup' },
  }),
  pc('pc4l-foil-thanks', 'l4PostFoil', 'ivory', 'cormorant-vibes', 'Gold foil thank-you postcard', ['topic:celebration', 'thank you card', 'wedding thank you', 'gold'], {
    kicker: 'With love', head: 'Thank you', sub: 'for celebrating with us', body: 'Thank you for the beautiful vase and for dancing until the very end. We loved having you there.', labels: { motif: 'sparkle' },
  }),
  pc('pc4l-foil-baby', 'l4PostFoil', 'blush', 'cormorant-vibes', 'Birth announcement postcard (rose gold)', ['topic:kids', 'topic:love', 'birth announcement', 'new baby'], {
    kicker: 'Hello world', head: 'Isla Rose', sub: 'born 3 March 2027 · 3.2 kg', body: 'She is tiny, loud and perfect. Visitors welcome from next week (bring snacks).', labels: { motif: 'heart', tone: 'rose' },
  }),
  pc('pc4l-foil-move', 'l4PostFoil', 'midnight', 'cinzel-garamond', 'We’ve moved postcard (gold on navy)', ['topic:real-estate', 'change of address', 'new home', 'moving announcement'], {
    kicker: 'New address', head: 'We’ve moved', sub: '22 Meadow Rise · Northgate NG2 6MR', body: 'Come and see the new place — the kettle is always on.', labels: { motif: 'star' },
  }),

  /* ---------------- bookmarks (12) ---------------- */
  bm('bm4l-ruler-library', 'l4BmRuler', 'paper', 'grotesk-plex', 'Library bookmark with ruler (Swiss)', ['topic:education', 'library', 'reading', 'ruler bookmark'], {
    kicker: 'Maple Street Library', head: 'Read one more chapter', sub: 'Renew online at maplestreet.example', brand: 'Open 9–7', labels: { num: '01' },
  }),
  bm('bm4l-ruler-shop', 'l4BmRuler', 'boishakh', 'grotesk-plex', 'Bookshop bookmark (Swiss red)', ['topic:ecommerce', 'bookshop', 'independent bookstore', 'reading'], {
    kicker: 'Pages & Co.', head: 'Books for slow evenings', sub: '9 Canal Street', brand: 'pages.example', labels: { num: '9' },
  }),
  bm('bm4l-ruler-school', 'l4BmRuler', 'sky', 'grotesk-plex', 'School reading challenge bookmark', ['topic:education', 'topic:kids', 'reading challenge', 'school'], {
    kicker: 'Summer reading', head: '10 books by September', sub: 'Tick a box for each one!', brand: 'Brightdesk Primary', labels: { num: '10' },
  }),
  bm('bm4l-foil-script', 'l4BmFoil', 'midnight', 'cormorant-vibes', 'Gold foil bookmark (just one more page)', ['topic:lifestyle', 'reading', 'book lover', 'gift'], {
    kicker: 'For book lovers', head: 'Just one more page', labels: { motif: 'leaf' },
  }),
  bm('bm4l-foil-wedding', 'l4BmFoil', 'ivory', 'cormorant-vibes', 'Wedding favour bookmark (gold)', ['topic:love', 'wedding favour', 'guest gift', 'gold'], {
    kicker: 'Elena & James', head: 'A new chapter', sub: '12 June 2027', labels: { motif: 'heart' },
  }),
  bm('bm4l-foil-faith', 'l4BmFoil', 'forest', 'cinzel-garamond', 'Prayer bookmark (gold dove)', ['topic:religion', 'prayer bookmark', 'bible study', 'church gift'], {
    kicker: 'Hillside Chapel', head: 'Be still', sub: 'Peace I leave with you.', labels: { motif: 'dove' },
  }),
  bm('bm4l-duo-travel', 'l4BmDuotone', 'coral', 'dmserif-dmsans', 'Travel bookmark (duotone beach)', ['topic:travel', 'reading', 'holiday read', 'souvenir'], {
    kicker: 'Holiday reads', head: 'Read by the sea', sub: 'Saltwater Retreats book swap', brand: 'saltwater.example', labels: { photo: 'beach', duo: '#3b0d0c|#ffe2d6' },
  }),
  bm('bm4l-duo-nature', 'l4BmDuotone', 'forest', 'montserrat-opensans', 'Nature bookmark (duotone forest)', ['topic:nature', 'outdoors', 'reading', 'eco'], {
    kicker: 'Stay wild', head: 'Every page plants a seed', sub: 'Printed on recycled card', brand: 'Fern & Field', labels: { photo: 'nature', duo: '#0b3b2e|#e9f5e1' },
  }),
  bm('bm4l-duo-books', 'l4BmDuotone', 'lavender', 'dmserif-dmsans', 'Book club bookmark (duotone books)', ['topic:education', 'book club', 'monthly read', 'reading group'], {
    kicker: 'Book club · March', head: 'The Salt Year', sub: 'We meet 27 March, 7 PM', brand: 'Pages & Co.', labels: { photo: 'books', duo: '#2e1065|#efe9ff' },
  }),
  bm('bm4l-mem-ruth', 'l4BmMemorial', 'stone', 'tiro-cormorant', 'Memorial bookmark (candle)', ['topic:memorial', 'memorial bookmark', 'funeral keepsake', 'in loving memory'], {
    kicker: 'In loving memory', head: 'Ruth Alder', head2: '1941 – 2026', sub: 'She planted gardens she knew she might not see bloom.', note: 'Maple Street Library · 22 Nov', labels: { motif: 'candle' },
  }),
  bm('bm4l-mem-thomas', 'l4BmMemorial', 'ivory', 'cinzel-garamond', 'Celebration of life bookmark (dove)', ['topic:memorial', 'topic:religion', 'celebration of life', 'funeral program keepsake'], {
    kicker: 'Celebrating the life of', head: 'Thomas Byrne', head2: '1950 – 2026', sub: 'A good man, a better grandfather, and the worst at cards.', note: 'Harbour Hall · 2 PM', labels: { motif: 'dove' },
  }),
  bm('bm4l-mem-amara', 'l4BmMemorial', 'blush', 'cormorant-vibes', 'Memorial keepsake bookmark (flower)', ['topic:memorial', 'keepsake', 'remembrance', 'sympathy'], {
    kicker: 'Forever loved', head: 'Amara Osei', head2: '1958 – 2026', sub: 'Her kindness is still at work in all of us.', labels: { motif: 'flower' },
  }),

  /* ---------------- ID badges (10) ---------------- */
  id('id4l-press-reporter', 'l4IdPress', 'slate', 'grotesk-plex', 'Press pass badge (reporter)', ['topic:news', 'press pass', 'media badge', 'journalist'], {
    name: 'Hannah Lindqvist', role: 'Reporter', brand: 'Lakeview Courier', labels: { role: 'Press', no: 'PR 0427' },
  }),
  id('id4l-press-photo', 'l4IdPress', 'crimson', 'grotesk-plex', 'Media photographer pass', ['topic:news', 'media pass', 'photographer', 'event press'], {
    name: 'Kenji Morales', role: 'Photographer', brand: 'Northbridge Daily', labels: { role: 'Media', no: 'MD 1180' },
  }),
  id('id4l-press-festival', 'l4IdPress', 'sunshine', 'anton-roboto', 'Festival crew pass', ['topic:music', 'festival pass', 'crew badge', 'backstage'], {
    name: 'Ash Tanaka', role: 'Stage manager', brand: 'Riverside Folk Fest', labels: { role: 'Crew', no: 'CR 0042' },
  }),
  id('id4l-gamer-pro', 'l4IdGamer', 'lime', 'grotesk-plex', 'Esports player card badge', ['topic:gaming', 'esports badge', 'player card', 'tournament pass'], {
    name: 'PIXELFOX', brand: 'Team Lumen', role: 'Support · #12', labels: { rank: '4' },
  }),
  id('id4l-gamer-club', 'l4IdGamer', 'dusk', 'grotesk-plex', 'Gaming club member badge', ['topic:gaming', 'gaming club', 'member card', 'student club'], {
    name: 'NOVA', brand: 'Northgate Esports', role: 'Member since 2025', labels: { rank: '3' },
  }),
  id('id4l-gamer-lan', 'l4IdGamer', 'midnight', 'grotesk-plex', 'LAN party pass badge', ['topic:gaming', 'lan party', 'event pass', 'gamer'], {
    name: 'BYTE_WOLF', brand: 'LAN Night 14', role: 'Seat B-07', labels: { rank: '5' },
  }),
  id('id4l-role-poll', 'l4IdRole', 'sky', 'grotesk-plex', 'Poll worker badge (fictional county)', ['topic:politics', 'poll worker', 'election official', 'civic badge'], {
    kicker: 'Lakeview County Elections', date: '3 November', name: 'Grace Holm', role: 'Precinct 14', labels: { role: 'Poll worker', zone: 'Polling room' },
  }),
  id('id4l-role-volunteer', 'l4IdRole', 'mint', 'grotesk-plex', 'Charity volunteer badge', ['topic:nonprofit', 'volunteer badge', 'charity event', 'name tag'], {
    kicker: 'Open Door Fun Run', date: '12 April 2027', name: 'Sam Pemberton', role: 'Water station 3', labels: { role: 'Volunteer', zone: 'Course' },
  }),
  id('id4l-role-church', 'l4IdRole', 'ivory', 'cinzel-garamond', 'Church welcome team badge', ['topic:religion', 'church volunteer', 'welcome team', 'name badge'], {
    kicker: 'Hillside Chapel', date: 'Sundays', name: 'Rev. Samuel Adeyemi', role: 'Pastoral care', labels: { role: 'Welcome team', zone: 'All areas' },
  }),
  id('id4l-role-speaker', 'l4IdRole', 'boishakh', 'grotesk-plex', 'Conference speaker badge (Swiss)', ['topic:business', 'speaker badge', 'conference', 'event badge'], {
    kicker: 'Build 27 · Northbridge', date: '4–5 June', name: 'Priya Castell', role: 'Data that decides', labels: { role: 'Speaker', zone: 'Green room' },
  }),

  /* ---------------- gift tags & certificates (10) ---------------- */
  gf('gf4l-tag-xmas', 'l4GiftTag', 'emerald', 'cinzel-garamond', 'Christmas gift tag (gold ornament)', ['topic:celebration', 'christmas gift tag', 'present tag', 'holiday'], {
    head: 'Merry Christmas', sub: 'Do not open until the 25th', labels: { motif: 'ornament' },
  }),
  gf('gf4l-tag-birthday', 'l4GiftTag', 'candy', 'cormorant-vibes', 'Birthday gift tag (rose gold)', ['topic:celebration', 'birthday gift tag', 'present', 'party favour'], {
    head: 'Happy birthday', sub: 'Make a wish', labels: { motif: 'gift', tone: 'rose' },
  }),
  gf('gf4l-tag-thanks', 'l4GiftTag', 'ivory', 'cormorant-vibes', 'Thank-you gift tag (gold)', ['topic:celebration', 'thank you tag', 'teacher gift', 'favour tag'], {
    head: 'Thank you', sub: 'for everything', labels: { motif: 'heart' },
  }),
  gf('gf4l-tag-wedding', 'l4GiftTag', 'blush', 'cormorant-vibes', 'Wedding favour tag', ['topic:love', 'wedding favour tag', 'guest gift', 'with love'], {
    head: 'With love', sub: 'Elena & James · 12.06.27', labels: { motif: 'flower', tone: 'rose' },
  }),
  gf('gf4l-tag-eid', 'l4GiftTag', 'royal', 'cinzel-garamond', 'Eid gift tag (gold moon)', ['topic:religion', 'eid gift tag', 'eidi', 'festival gift'], {
    head: 'Eid Mubarak', sub: 'A little something for you', labels: { motif: 'moon' },
  }),
  gf('gf4l-tag-baby', 'l4GiftTag', 'sky', 'cormorant-vibes', 'Baby shower gift tag (silver)', ['topic:kids', 'baby shower tag', 'new baby gift', 'favour'], {
    head: 'Welcome, little one', sub: 'With love', labels: { motif: 'star', tone: 'silver' },
  }),
  gf('gf4l-cert-spa', 'l4GiftCert', 'blush', 'playfair-lato', 'Spa gift certificate (editorial)', ['topic:beauty', 'spa voucher', 'gift certificate', 'massage gift'], {
    brand: 'Hotel Solenne Spa', kicker: 'Gift certificate · No. 0214', price: '$120', head: 'A slow afternoon', sub: 'Massage, steam room and tea for one.', note: 'Valid 12 months. Book ahead. Not exchangeable for cash.', labels: { code: 'SPA-0214' },
  }, 'postcard'),
  gf('gf4l-cert-restaurant', 'l4GiftCert', 'paper', 'playfair-lato', 'Restaurant gift voucher (editorial)', ['topic:food', 'restaurant voucher', 'dinner gift card', 'gift certificate'], {
    brand: 'Hearth & Vine', kicker: 'Dinner for two', price: '$90', head: 'Dinner is on us', sub: 'Three courses and a bottle to share.', note: 'Valid Sun–Thu. Reservations required.', labels: { code: 'HV-2207' },
  }, 'postcard'),
  gf('gf4l-cert-books', 'l4GiftCert', 'lavender', 'dmserif-dmsans', 'Bookshop gift card (editorial)', ['topic:ecommerce', 'bookshop gift card', 'book voucher', 'reading gift'], {
    brand: 'Pages & Co.', kicker: 'Gift card', price: '$25', head: 'Choose your next favourite', sub: 'Any book, any section, any day.', note: 'No expiry. Use in store or at pages.example.', labels: { code: 'BOOK-0025' },
  }, 'postcard'),
  gf('gf4l-cert-yoga', 'l4GiftCert', 'mint', 'jakarta-jakarta', 'Yoga class pass gift certificate', ['topic:fitness', 'yoga gift card', 'class pass', 'wellness gift'], {
    brand: 'Still Water Yoga', kicker: 'Class pass', price: '5×', head: 'Five classes, any time', sub: 'Morning flow, gentle evening or kids yoga.', note: 'Valid 6 months from issue.', labels: { code: 'SWY-5PASS' },
  }, 'postcard'),

  /* ---------------- labels & stickers (10) ---------------- */
  lb('lb4l-seal-honey', 'l4LabelSeal', 'paper', 'cinzel-garamond', 'Honey jar seal label (gold foil)', ['topic:food', 'honey label', 'jar label', 'artisan'], {
    kicker: 'Raw & local', head: 'Wildflower Honey', sub: 'Fern & Field · 340 g', labels: { motif: 'flower' },
  }),
  lb('lb4l-seal-candle', 'l4LabelSeal', 'midnight', 'cinzel-garamond', 'Candle label (gold seal)', ['topic:lifestyle', 'candle label', 'soy candle', 'handmade'], {
    kicker: 'Hand poured', head: 'Winter Cedar', sub: 'Soy wax · 40 hours', labels: { motif: 'candle' },
  }),
  lb('lb4l-seal-wedding', 'l4LabelSeal', 'blush', 'cormorant-vibes', 'Wedding favour sticker (rose gold seal)', ['topic:love', 'wedding sticker', 'favour label', 'envelope seal'], {
    kicker: 'Thank you', head: 'E & J', sub: '12 June 2027', labels: { motif: 'heart', tone: 'rose' },
  }),
  lb('lb4l-seal-award', 'l4LabelSeal', 'ivory', 'cinzel-garamond', 'Award winner seal sticker', ['topic:business', 'award sticker', 'winner seal', 'product badge'], {
    kicker: 'Winner', head: 'Best Bakery 2026', sub: 'Northgate Food Awards', labels: { motif: 'star' },
  }),
  lb('lb4l-sticker-voted', 'l4LabelSticker', 'sky', 'oswald-sourcesans', '“I voted” sticker (civic)', ['topic:politics', 'i voted sticker', 'election day', 'civic pride'], {
    head: 'I voted', sub: 'Lakeview County · 2026',
  }),
  lb('lb4l-sticker-register', 'l4LabelSticker', 'coral', 'oswald-sourcesans', 'Registered to vote sticker', ['topic:politics', 'voter registration', 'sticker', 'get out the vote'], {
    head: 'Registered!', sub: 'Your vote, your voice',
  }),
  lb('lb4l-sticker-volunteer', 'l4LabelSticker', 'mint', 'oswald-sourcesans', 'Volunteer sticker', ['topic:nonprofit', 'volunteer sticker', 'thank you volunteers', 'charity'], {
    head: 'I helped', sub: 'Open Door Food Drive',
  }),
  lb('lb4l-apo-tea', 'l4LabelApothecary', 'paper', 'playfair-lato', 'Tea blend product label (apothecary)', ['topic:food', 'tea label', 'product label', 'packaging'], {
    brand: 'Quiet Hour Tea Co.', head: 'Night Garden', sub: 'Chamomile & lavender', items: ['Batch|QH-118', 'Steep|5 min · 90 °C', 'Packed|Nov 2026'], note: 'Ingredients: chamomile flowers, lavender, lemon balm, rose petals.', price: 'Net wt 60 g',
  }),
  lb('lb4l-apo-soap', 'l4LabelApothecary', 'mint', 'dmserif-dmsans', 'Handmade soap label (apothecary)', ['topic:beauty', 'soap label', 'skincare packaging', 'handmade'], {
    brand: 'Pocket Moss Studio', head: 'Oat & Honey', sub: 'Gentle bar soap', items: ['Batch|PM-042', 'Cure|6 weeks', 'Skin|All types'], note: 'Ingredients: olive oil, coconut oil, shea butter, oats, honey.', price: 'Net wt 110 g',
  }),
  lb('lb4l-apo-sauce', 'l4LabelApothecary', 'crimson', 'playfair-lato', 'Hot sauce bottle label', ['topic:food', 'sauce label', 'bottle label', 'small batch'], {
    brand: 'Tomás Rivera Kitchen', head: 'Ember No. 3', sub: 'Smoked chilli sauce', items: ['Heat|4 / 5', 'Batch|ER-003', 'Best by|Nov 2027'], note: 'Ingredients: chillies, vinegar, garlic, smoked salt, brown sugar.', price: '150 ml',
  }),

  /* ---------------- coupons (6) ---------------- */
  cp('cp4l-swiss-store', 'l4CouponSwiss', 'boishakh', 'grotesk-plex', 'Store discount coupon (Swiss)', ['topic:ecommerce', 'discount coupon', 'store voucher', 'sale'], {
    off: '25%', kicker: 'In store & online', head: 'Off your next order', sub: 'Valid until 31 Dec. One per customer.', brand: 'Juniper & Co.', labels: { code: 'THANKS25' },
  }),
  cp('cp4l-swiss-cafe', 'l4CouponSwiss', 'sunshine', 'grotesk-plex', 'Café coupon (Swiss)', ['topic:food', 'cafe coupon', 'free coffee', 'loyalty'], {
    off: '2×1', kicker: 'Crumb & Co.', head: 'Two coffees, pay for one', sub: 'Weekdays before 10 AM.', brand: 'crumbandco.example', labels: { code: 'EARLYBIRD' },
  }, 'postcard'),
  cp('cp4l-swiss-gym', 'l4CouponSwiss', 'lime', 'grotesk-plex', 'Gym trial coupon (Swiss)', ['topic:fitness', 'gym coupon', 'free trial', 'membership offer'], {
    off: '7', kicker: 'Free days', head: 'One week on us', sub: 'All classes included. New members only.', brand: 'Ironside Gym', labels: { code: 'TRY7DAYS' },
  }),
  cp('cp4l-swiss-salon', 'l4CouponSwiss', 'blush', 'grotesk-plex', 'Salon discount voucher (Swiss)', ['topic:beauty', 'salon voucher', 'haircut discount', 'beauty offer'], {
    off: '30%', kicker: 'First visit', head: 'Off any cut & colour', sub: 'Book online. Valid 60 days.', brand: 'Maison Arlo Hair', labels: { code: 'HELLO30' },
  }, 'postcard'),
  cp('cp4l-swiss-books', 'l4CouponSwiss', 'paper', 'grotesk-plex', 'Bookshop coupon (Swiss)', ['topic:education', 'bookshop coupon', 'student discount', 'reading'], {
    off: '15%', kicker: 'Students', head: 'Off textbooks & novels', sub: 'Show a valid student card.', brand: 'Pages & Co.', labels: { code: 'STUDY15' },
  }),
  cp('cp4l-swiss-pantry', 'l4CouponSwiss', 'mint', 'grotesk-plex', 'Food pantry voucher (nonprofit)', ['topic:nonprofit', 'food voucher', 'community pantry', 'charity'], {
    off: '1', kicker: 'Community pantry', head: 'Free grocery bag', sub: 'Tuesdays & Saturdays, 10–2. No questions asked.', brand: 'Open Door Network', labels: { code: 'PANTRY' },
  }, 'postcard'),

  /* ---------------- T-shirts (8) ---------------- */
  te('te4l-doodle-coffee', 'l4TeeDoodle', 'paper', 'fredoka-nunito', 'Hand-drawn coffee club tee', ['topic:food', 'coffee shirt', 'cafe merch', 'doodle tee'], {
    kicker: 'Member of the', head: 'Coffee First Club', sub: 'est. this morning', brand: 'Crumb & Co.', labels: { motif: 'cup,sparkle,heart,star' },
  }),
  te('te4l-doodle-teacher', 'l4TeeDoodle', 'sunshine', 'fredoka-nunito', 'Teacher doodle tee', ['topic:education', 'teacher shirt', 'school merch', 'doodle'], {
    kicker: 'Powered by', head: 'Snacks & Stories', sub: 'Year 3 crew', labels: { motif: 'book,star,sun,sparkle' },
  }),
  te('te4l-doodle-family', 'l4TeeDoodle', 'sky', 'baloo-fredoka', 'Family reunion doodle tee', ['topic:kids', 'family reunion shirt', 'matching tees', 'summer'], {
    kicker: 'The Okafor family', head: 'Reunion 2027', sub: 'Lake Alder · July', labels: { motif: 'sun,heart,house,star' },
  }),
  te('te4l-swiss-run', 'l4TeeSwiss', 'mono', 'grotesk-plex', 'Swiss type running club tee', ['topic:fitness', 'running club shirt', 'race tee', 'typographic'], {
    head: 'Run Slow Talk Fast', sub: 'Riverside Run Club · Thursdays 6 AM', brand: 'Est. 2021',
  }),
  te('te4l-swiss-vote', 'l4TeeSwiss', 'sky', 'grotesk-plex', 'Civic vote tee (Swiss type)', ['topic:politics', 'vote shirt', 'civic tee', 'election'], {
    head: 'Show Up And Vote', sub: '3 November · every election, every time', brand: 'Open Ballot Project',
  }),
  te('te4l-swiss-studio', 'l4TeeSwiss', 'boishakh', 'grotesk-plex', 'Design studio staff tee (Swiss)', ['topic:business', 'company shirt', 'staff tee', 'merch'], {
    head: 'Grids Not Guesses', sub: 'Studio Raster · Northbridge', brand: 'Team 2027',
  }),
  te('te4l-pixel-gamer', 'l4TeePixel', 'lime', 'grotesk-plex', 'Pixel heart gamer tee', ['topic:gaming', 'gamer shirt', 'pixel art tee', 'retro gaming'], {
    head: 'Extra Life', sub: 'Pixelfox Fan Club', labels: { pix: 'heart' },
  }),
  te('te4l-pixel-quest', 'l4TeePixel', 'dusk', 'grotesk-plex', 'Pixel sword quest tee', ['topic:gaming', 'rpg shirt', 'pixel tee', 'gamer merch'], {
    head: 'Side Quest Accepted', sub: 'Level Up Lab', labels: { pix: 'sword' },
  }),

  /* ---------------- roll-up banners (16) ---------------- */
  ru('ru4l-ed-gallery', 'l4RollEditorial', 'paper', 'playfair-lato', 'Gallery exhibition roll-up (editorial)', ['topic:education', 'exhibition banner', 'museum', 'gallery'], {
    labels: { mast: 'Gallery Nine', photo: 'interior' }, kicker: 'Season 2027 · Works on paper', head: 'Lines & Light', sub: 'Drawings, photographs and maps, 1920–1970', items: ['Opens|12 March', 'Talks|Every Thursday 6 PM', 'Entry|Free'], web: 'gallerynine.example',
  }),
  ru('ru4l-ed-bookfair', 'l4RollEditorial', 'terracotta', 'dmserif-dmsans', 'Book fair roll-up (editorial)', ['topic:education', 'book fair', 'literary festival', 'reading'], {
    labels: { mast: 'Read North', photo: 'books', duo: '#3d2314|#f6e2c8' }, kicker: 'Northbridge book festival · Vol. 6', head: 'Three days of stories', sub: '60 authors, 12 workshops, one big tent', items: ['When|14–16 May', 'Where|Market Square', 'Kids|Story tent all weekend'], web: 'readnorth.example',
  }),
  ru('ru4l-ed-food', 'l4RollEditorial', 'coral', 'playfair-lato', 'Restaurant roll-up (editorial)', ['topic:food', 'restaurant banner', 'menu standee', 'food hall'], {
    labels: { mast: 'Hearth & Vine', photo: 'food' }, kicker: 'Seasonal kitchen · Since 2014', head: 'Fire, bread & good wine', sub: 'Walk-ins welcome · terrace open', items: ['Lunch|12–3', 'Dinner|6–10', 'Sunday|Long table roast'], web: 'hearthvine.example',
  }),
  ru('ru4l-ed-news', 'l4RollEditorial', 'mono', 'playfair-lato', 'Newspaper subscription roll-up (editorial)', ['topic:news', 'subscription stand', 'newspaper', 'trade show'], {
    labels: { mast: 'The Courier', photo: 'city', duo: '#111111|#e4e4e7' }, kicker: 'Lakeview’s daily paper since 1902', head: 'Local news that matters', sub: 'Subscribe today: first month free', items: ['Daily|Print & digital', 'Weekly|Sunday magazine', 'Free|Morning newsletter'], web: 'lakeviewcourier.example',
  }),
  ru('ru4l-swiss-conf', 'l4RollSwiss', 'boishakh', 'grotesk-plex', 'Conference roll-up (Swiss)', ['topic:technology', 'topic:business', 'conference banner', 'trade show'], {
    brand: 'Build 27', labels: { num: '27' }, kicker: 'Design · data · web', head: 'Two days of better work', sub: '4–5 June · Northbridge Exchange', items: ['40 speakers|Practitioners, not salespeople', '12 workshops|Hands-on, small groups', '1 party|Thursday night'], web: 'build27.example',
  }),
  ru('ru4l-swiss-clinic', 'l4RollSwiss', 'ocean', 'jakarta-jakarta', 'Health clinic roll-up (Swiss)', ['topic:health', 'clinic banner', 'medical reception', 'health services'], {
    brand: 'Harbour Health Clinic', labels: { num: '3' }, kicker: 'Same-week appointments', head: 'Care for the whole family', sub: 'GPs, nurses and physio under one roof', items: ['Book|Online or by phone', 'Walk-in|Weekdays 8–10 AM', 'Kids|Vaccines & checkups'], web: 'harbourhealth.example',
  }),
  ru('ru4l-swiss-startup', 'l4RollSwiss', 'lime', 'grotesk-plex', 'Startup booth roll-up (Swiss dark)', ['topic:technology', 'startup booth', 'saas', 'expo banner'], {
    brand: 'Tally Notes', labels: { num: '4.2' }, kicker: 'Notes for teams', head: 'Write it once. Find it forever.', sub: 'Offline mode, shared folders, 100 ms search', items: ['Free|For up to 3 people', 'Secure|Encrypted at rest', 'Fast|Search in milliseconds'], web: 'tallynotes.example',
  }),
  ru('ru4l-duo-realty', 'l4RollDuotone', 'ocean', 'montserrat-opensans', 'Real estate open house roll-up (duotone)', ['topic:real-estate', 'open house banner', 'property expo', 'realtor'], {
    brand: 'Keystone Realty', kicker: 'Open house today', head: 'Find a home that fits', sub: 'Free valuations · mortgage advice on site', cta: 'Ask us anything', web: 'keystone.example', phone: '555 0144', labels: { photo: 'homes', duo: '#06373a|#cdeee6' },
  }),
  ru('ru4l-duo-gym', 'l4RollDuotone', 'lime', 'anton-roboto', 'Gym roll-up (duotone)', ['topic:fitness', 'gym banner', 'membership offer', 'fitness expo'], {
    brand: 'Ironside Gym', kicker: 'Join this week', head: 'Strong starts here', sub: 'No joining fee · 24/7 access · free intro session', cta: 'Sign up at the desk', web: 'ironside.example', labels: { photo: 'fitness', duo: '#18181b|#d9f99d' },
  }),
  ru('ru4l-duo-travel', 'l4RollDuotone', 'coral', 'dmserif-dmsans', 'Travel agency roll-up (duotone)', ['topic:travel', 'travel expo', 'holiday deals', 'agency banner'], {
    brand: 'Bluefin Journeys', kicker: 'Travel show special', head: 'Your next trip starts here', sub: 'Small-group tours · rail holidays · city breaks', cta: 'Book a chat', web: 'bluefin.example', labels: { photo: 'travel', duo: '#3b0d0c|#ffe2d6' },
  }),
  ru('ru4l-civic-candidate', 'l4RollCivic', 'sky', 'oswald-sourcesans', 'Local candidate roll-up (fictional)', ['topic:politics', 'campaign banner', 'candidate', 'city council'], {
    kicker: 'For Riverton Ward 3', head: 'Jordan Reyes', sub: 'Listening first. Working always.', items: ['Safer crossings near schools', 'Open budget meetings', 'Two new parks by 2029'], date: 'Vote 3 November', web: 'reyesforward3.example',
  }),
  ru('ru4l-civic-register', 'l4RollCivic', 'mint', 'oswald-sourcesans', 'Voter registration roll-up', ['topic:politics', 'topic:nonprofit', 'voter registration', 'civic stand'], {
    kicker: 'Open Ballot Project', head: 'Register to vote here', sub: 'It takes three minutes. Bring an ID.', items: ['Check your registration', 'Update your address', 'Find your polling place'], date: 'Deadline 19 October', web: 'openballot.example',
  }),
  ru('ru4l-civic-council', 'l4RollCivic', 'slate', 'oswald-sourcesans', 'Town council consultation roll-up', ['topic:politics', 'public consultation', 'town council', 'community meeting'], {
    kicker: 'Riverton Town Council', head: 'Have your say', sub: 'The new library: plans, costs and timeline.', items: ['See the drawings', 'Ask the architects', 'Leave a comment card'], date: 'Until 30 November', web: 'riverton.example/library',
  }),
  ru('ru4l-faith-welcome', 'l4RollFaith', 'ivory', 'cinzel-garamond', 'Church welcome roll-up', ['topic:religion', 'church banner', 'welcome sign', 'sunday service'], {
    kicker: 'Hillside Chapel', head: 'Welcome, come as you are', sub: 'Tea and coffee after every service', items: ['Sunday worship|10 AM', 'Kids’ church|10 AM', 'Evening prayer|6 PM', 'Youth|Fri 7 PM'], web: 'hillsidechapel.example', labels: { motif: 'dove' },
  }),
  ru('ru4l-faith-community', 'l4RollFaith', 'royal', 'cinzel-garamond', 'Faith community centre roll-up', ['topic:religion', 'community centre', 'prayer times', 'interfaith'], {
    kicker: 'Riverside Faith Community', head: 'A place to pray and belong', sub: 'Open to all, every day', items: ['Morning prayer|7 AM', 'Study circle|Thu 7 PM', 'Food share|Sat 12 PM', 'Family day|Last Sunday'], web: 'riversidefaith.example', labels: { motif: 'star' },
  }),
  ru('ru4l-faith-memorial', 'l4RollFaith', 'stone', 'tiro-cormorant', 'Memorial service welcome roll-up', ['topic:memorial', 'topic:religion', 'memorial service', 'celebration of life'], {
    kicker: 'Celebrating the life of', head: 'Thomas Byrne', sub: '1950 – 2026 · Thank you for being here', items: ['Welcome|2:00 PM', 'Readings|2:15 PM', 'Tributes|2:40 PM', 'Tea|3:30 PM'], web: 'Harbour Hall, Westmouth', labels: { motif: 'dove' },
  }),

  /* ---------------- podcast covers (4) ---------------- */
  po('po4l-ring-history', 'l4PodRing', 'paper', 'playfair-lato', 'History podcast cover (editorial ring)', ['topic:education', 'history podcast', 'storytelling', 'podcast art'], {
    kicker: 'A weekly podcast', head: 'The Long Ago Gazette', sub: 'Stories from 1850–1950', labels: { photo: 'books', duo: '#1c1917|#f2e6d0' },
  }),
  po('po4l-ring-faith', 'l4PodRing', 'forest', 'cinzel-garamond', 'Faith podcast cover', ['topic:religion', 'faith podcast', 'sermons', 'devotional'], {
    kicker: 'Hillside Chapel', head: 'Sunday Notes', sub: 'Reflections for the week ahead', labels: { photo: 'nature', duo: '#0b3b2e|#f6f3e7' },
  }),
  po('po4l-ring-civic', 'l4PodRing', 'sky', 'oswald-sourcesans', 'Local politics podcast cover', ['topic:politics', 'politics podcast', 'local government', 'civic'], {
    kicker: 'Nonpartisan · weekly', head: 'Town Hall Talk', sub: 'What your council decided, in 20 minutes', labels: { photo: 'city', duo: '#0b2545|#dbeafe', hf: 'cond' },
  }),
  po('po4l-ring-grief', 'l4PodRing', 'stone', 'tiro-cormorant', 'Grief support podcast cover', ['topic:memorial', 'topic:health', 'grief podcast', 'bereavement support'], {
    kicker: 'Conversations about loss', head: 'Still Here', sub: 'Gentle talks for the people left behind', labels: { photo: 'flowers', duo: '#1c1917|#efeae4' },
  }),
];
