/** W4-G elegant & luxury set on the w4g-elegant layouts. English, original copy, fictional names. */
import type { Entry } from '../catalog.ts';
import { gg } from './w4g-def.ts';

const ig = gg('instagram-post'), fb = gg('facebook-post'), st = gg('story'), pin = gg('pinterest-pin'), li = gg('linkedin-post'), xp = gg('x-post'), qu = gg('quote');

export const W4G_ELEGANT: Entry[] = [
  /* g4TwinArch */
  ig('ig4g-twinarch-wedding', 'g4TwinArch', 'ivory', 'cormorant-vibes', 'Wedding weekend twin arch post', ['topic:love', 'topic:celebration', 'wedding weekend', 'wedding', 'save the date'], {
    kicker: 'The wedding weekend', head: 'Elena & James', sub: 'Friday welcome drinks, Saturday vows, Sunday brunch by the lake.', cta: '12 – 14 June · Lakeview', labels: { photo: 'wedding', photo2: 'flowers' },
  }, 'ig-portrait'),
  pin('pin4g-twinarch-oldtown', 'g4TwinArch', 'terracotta', 'playfair-lato', 'Old town travel guide pin', ['topic:travel', 'city break', 'old town', 'travel guide', 'architecture'], {
    kicker: 'Two days in the old town', head: 'Arches, alleys and slow coffee', sub: 'Where to stay, what to eat and the bell tower view nobody tells you about.', cta: 'Read the guide →', brand: 'Wayfarer Trips', handle: 'wayfarer.example', labels: { photo: 'city', photo2: 'coffee' },
  }),
  fb('fb4g-twinarch-homes', 'g4TwinArch', 'paper', 'cinzel-garamond', 'Two new listings luxury real estate', ['topic:real-estate', 'luxury homes', 'new listings', 'property', 'realtor'], {
    kicker: 'New this week', head: 'Two homes, one view', sub: 'A stone cottage and a glass villa on the same quiet ridge. Private viewings only.', cta: 'Book a viewing · keystone.example', brand: 'Keystone Estates', labels: { photo: 'homes', photo2: 'interior' },
  }),
  st('st4g-twinarch-spa', 'g4TwinArch', 'blush', 'tiro-cormorant', 'Spa day package story', ['topic:beauty', 'topic:health', 'spa day', 'wellness', 'self care'], {
    kicker: 'The quiet package', head: 'A day to yourself', sub: 'Steam, a 60-minute massage, a facial and lunch in the garden.', cta: 'From $140 · book online', brand: 'Linden Spa', handle: '@lindenspa.example', labels: { photo: 'beauty', photo2: 'plants' },
  }, 'story'),
  li('li4g-twinarch-studio', 'g4TwinArch', 'stone', 'notoserif-playfair', 'Architecture studio project post', ['topic:business', 'architecture', 'project', 'design studio', 'portfolio'], {
    kicker: 'Completed project', head: 'The Courtyard Library', sub: 'A restored 1920s market hall, now a public library with reading rooms on two floors.', cta: 'See the project at arcform.example', brand: 'Arcform Architects', labels: { photo: 'books', photo2: 'city' },
  }),
  xp('xp4g-twinarch-wine', 'g4TwinArch', 'crimson', 'cormorant-vibes', 'Wine and bread evening (16:9)', ['topic:food', 'wine tasting', 'dinner', 'bakery', 'evening event'], {
    kicker: 'Thursday supper club', head: 'Bread, wine & candlelight', sub: 'Six natural wines paired with our house loaves and cheeses. 24 seats.', cta: 'Reserve · $55', brand: 'Crumb & Co.', labels: { photo: 'bakery', photo2: 'food' },
  }),

  /* g4Monogram */
  ig('ig4g-mono-boutique', 'g4Monogram', 'ivory', 'cinzel-garamond', 'Boutique opening monogram post', ['topic:fashion', 'boutique', 'grand opening', 'luxury fashion', 'store opening'], {
    kicker: 'Now open on Elm Street', head: 'Maison Arlo', sub: 'Tailoring, knitwear and leather goods, made in small runs.', cta: 'Visit us 10–7, Tue–Sat', handle: '@maisonarlo.example', brand: 'Maison Arlo', labels: { mono: 'A' },
  }),
  fb('fb4g-mono-engaged', 'g4Monogram', 'blush', 'cormorant-vibes', 'Engagement announcement monogram', ['topic:love', 'engagement', 'announcement', 'couple', 'she said yes'], {
    kicker: 'She said yes', head: 'Amara & Theo are engaged', sub: 'Proposed at the top of the hill where they first met. Wedding date to follow.', labels: { mono: 'A&T', mf: 'great-vibes' },
  }),
  st('st4g-mono-perfume', 'g4Monogram', 'royal', 'cormorant-vibes', 'Perfume launch monogram story', ['topic:beauty', 'perfume', 'fragrance', 'launch', 'luxury'], {
    kicker: 'Eau de parfum', head: 'Nuit de Velours', sub: 'Fig, smoked vanilla and cedar. Long-lasting, made for evenings.', cta: '50 ml · $96', brand: 'Velour Lab', handle: '@velourlab.example', labels: { mono: 'V' },
  }, 'story'),
  li('li4g-mono-law', 'g4Monogram', 'slate', 'cinzel-garamond', 'Law firm partner announcement', ['topic:business', 'law firm', 'new partner', 'announcement', 'professional services'], {
    kicker: 'Firm news', head: 'Welcoming Dana Whitfield as partner', sub: 'Dana joins our family law practice after twelve years in mediation.', cta: 'whitfieldreyes.example', brand: 'Whitfield & Reyes', labels: { mono: 'W', mf: 'cinzel' },
  }),
  pin('pin4g-mono-estate', 'g4Monogram', 'forest', 'cinzel-garamond', 'Luxury estate listing pin', ['topic:real-estate', 'luxury estate', 'country house', 'property for sale', 'heritage'], {
    kicker: 'For sale by private treaty', head: 'Hartwell House', sub: 'Six bedrooms, walled garden and twelve acres of parkland.', cta: 'Particulars on request', brand: 'Keystone Estates', handle: 'keystone.example', labels: { mono: 'H' },
  }),
  qu('qu4g-mono-blessed', 'g4Monogram', 'paper', 'tiro-cormorant', 'Gratitude faith quote card', ['topic:religion', 'gratitude', 'blessings', 'faith quote', 'thankful'], {
    kicker: 'Sunday reflection', head: 'Count the small blessings', sub: 'A warm meal, a kind word, one more morning. Gratitude grows where it is noticed.', handle: '@hillsidechapel.example', labels: { mono: 'G' },
  }),

  /* g4Deco */
  fb('fb4g-deco-gala', 'g4Deco', 'royal', 'cinzel-garamond', 'New Year gala invitation post (art deco)', ['topic:celebration', 'new years eve', 'gala', 'party', 'art deco'], {
    kicker: 'You are invited', head: 'The Midnight Gala', sub: 'Black tie, live big band and a champagne toast at twelve.', date: '31 Dec', time: '9 PM – 1 AM', place: 'The Grand Arcade, Riverton', cta: 'Tickets $85', brand: 'Grand Arcade', handle: 'grandarcade.example',
  }, 'fb-portrait'),
  st('st4g-deco-jazz', 'g4Deco', 'midnight', 'cinzel-garamond', 'Jazz night story (art deco)', ['topic:music', 'jazz night', 'live band', 'cocktails', 'speakeasy'], {
    kicker: 'Every Friday', head: 'Jazz at the Velvet Room', sub: 'A quartet, low lights and classic cocktails.', date: 'Fridays', time: '8 – 11 PM', place: '14 Harbour Lane, downstairs', cta: 'Reserve a table', brand: 'The Velvet Room', handle: '@velvetroom.example',
  }, 'story'),
  ig('ig4g-deco-twenties', 'g4Deco', 'dusk', 'cinzel-garamond', 'Roaring twenties party post', ['topic:celebration', 'topic:retro', 'themed party', '1920s', 'birthday party'], {
    kicker: 'Mara turns 30', head: 'A Roaring Twenties Night', sub: 'Feathers, pearls and pinstripes encouraged.', date: 'Sat 7 Mar', time: '8 PM', place: 'The Loft, 22 Mill Street', cta: 'RSVP by 20 Feb',
  }),
  li('li4g-deco-awards', 'g4Deco', 'emerald', 'cinzel-garamond', 'Industry awards gala announcement', ['topic:business', 'awards night', 'gala dinner', 'industry event', 'nominations'], {
    kicker: 'Nominations now open', head: 'Riverton Business Awards', sub: 'Celebrating the small firms that make our city work.', date: 'Thu 23 April', time: '7 PM', place: 'Grand Arcade ballroom', cta: 'Nominate at rba.example', brand: 'Riverton Chamber', handle: 'rba.example',
  }),
  xp('xp4g-deco-private', 'g4Deco', 'midnight', 'cinzel-garamond', 'Private banking event (16:9)', ['topic:finance', 'private banking', 'investor evening', 'wealth', 'invitation'], {
    kicker: 'Clients’ evening', head: 'An Evening on the Markets', sub: 'A conversation on the year ahead, followed by dinner. General information only.', date: 'Wed 4 Feb', time: '6:30 PM', place: 'Harbour House', brand: 'Ashford Private', handle: 'ashford.example',
  }),
  pin('pin4g-deco-cocktail', 'g4Deco', 'forest', 'cinzel-garamond', 'Cocktail bar opening pin', ['topic:food', 'cocktail bar', 'grand opening', 'drinks', 'nightlife'], {
    kicker: 'Grand opening', head: 'The Gilded Fig', sub: 'Classic cocktails, small plates and a piano in the corner.', date: 'From 12 December', time: '5 PM till late', place: '3 Cannery Row', cta: 'First drink on us', brand: 'The Gilded Fig', handle: 'gildedfig.example',
  }),

  /* g4Marble */
  ig('ig4g-marble-serum', 'g4Marble', 'paper', 'cormorant-vibes', 'Skincare serum launch on marble', ['topic:beauty', 'serum', 'skincare launch', 'luxury skincare', 'new product'], {
    kicker: 'New · Night repair', head: 'The Midnight Serum', sub: 'Bakuchiol and squalane for smoother skin by morning. Gentle enough for every night.', price: '$64 · 30 ml', cta: 'Shop at dewpoint.example', brand: 'Dewpoint',
  }),
  fb('fb4g-marble-penthouse', 'g4Marble', 'ivory', 'cinzel-garamond', 'Penthouse listing on marble', ['topic:real-estate', 'penthouse', 'luxury apartment', 'listing', 'city views'], {
    kicker: 'Exclusive listing', head: 'The Harbour Penthouse', sub: 'Three bedrooms, a wraparound terrace and sunrise over the water.', price: '$2,950,000', cta: 'Private viewings · keystone.example', brand: 'Keystone Estates',
  }, 'fb-portrait'),
  st('st4g-marble-jewel', 'g4Marble', 'blush', 'cormorant-vibes', 'Fine jewellery collection story', ['topic:fashion', 'jewellery', 'gold rings', 'collection', 'gift idea'], {
    kicker: 'The Aurora collection', head: 'Gold that whispers', sub: 'Recycled 14k gold, set by hand in our studio. Engraving included.', price: 'Rings from $180', cta: 'Shop the collection', brand: 'Atelier Juno',
  }, 'story'),
  pin('pin4g-marble-decor', 'g4Marble', 'stone', 'tiro-cormorant', 'Calm home decor ideas pin', ['topic:lifestyle', 'home decor', 'neutral interior', 'styling tips', 'calm home'], {
    kicker: 'Styling notes', head: 'Five ways to make a room feel calm', sub: 'Fewer objects, softer light, natural textures, one green plant and a place for everything.', cta: 'Read the list', brand: 'Homeward', handle: 'homeward.example',
  }),
  li('li4g-marble-wealth', 'g4Marble', 'midnight', 'cinzel-garamond', 'Wealth management seminar post', ['topic:finance', 'wealth management', 'retirement planning', 'seminar', 'financial advice'], {
    kicker: 'Free seminar · 18 March', head: 'Planning a calm retirement', sub: 'Pensions, income and peace of mind in one hour. General education, not personal advice.', cta: 'Reserve at ashford.example', brand: 'Ashford Private',
  }),
  xp('xp4g-marble-spa', 'g4Marble', 'mint', 'cormorant-vibes', 'Spa retreat offer (16:9)', ['topic:health', 'spa retreat', 'massage', 'wellness offer', 'relaxation'], {
    kicker: 'Winter retreat', head: 'Two hours, no phone', sub: 'Thermal suite, a 50-minute massage and herbal tea by the fire.', price: '$120 per guest', cta: 'Book at lindenspa.example', brand: 'Linden Spa',
  }),

  /* g4Program */
  fb('fb4g-program-wedding', 'g4Program', 'ivory', 'cormorant-vibes', 'Wedding day programme post', ['topic:love', 'topic:celebration', 'wedding programme', 'order of the day', 'wedding'], {
    kicker: 'Order of the day', head: 'Elena & James', items: ['2:00 PM|Ceremony in the garden', '3:00 PM|Drinks on the lawn', '5:00 PM|Dinner & speeches', '8:00 PM|First dance', '11:30 PM|Sparkler send-off'], brand: 'Lakeview House', handle: '#ElenaAndJames',
  }, 'fb-portrait'),
  st('st4g-program-concert', 'g4Program', 'royal', 'cinzel-garamond', 'Concert programme story', ['topic:music', 'classical concert', 'programme', 'orchestra', 'evening concert'], {
    kicker: 'Winter concert', head: 'Riverton Chamber Orchestra', items: ['Overture|A Northern Morning', 'Concerto|Strings in E minor', 'Interval|Twenty minutes', 'Suite|Harbour Lights', 'Encore|To be announced'], brand: 'Riverton Orchestra', handle: '@rco.example',
  }, 'story'),
  ig('ig4g-program-tasting', 'g4Program', 'crimson', 'cormorant-vibes', 'Tasting menu post', ['topic:food', 'tasting menu', 'fine dining', 'chef special', 'restaurant'], {
    kicker: 'Autumn tasting menu', head: 'Seven courses', items: ['First|Beetroot, goat curd, hazelnut', 'Second|Wild mushroom broth', 'Third|Hake, mussels, saffron', 'Fourth|Duck, plum, celeriac', 'Fifth|Pear, honey, thyme'], brand: 'Saffron Table', handle: '@saffrontable.example',
  }, 'ig-portrait'),
  li('li4g-program-agenda', 'g4Program', 'sky', 'playfair-lato', 'Conference agenda post', ['topic:education', 'topic:business', 'conference agenda', 'speakers', 'schedule'], {
    kicker: 'Learning Futures 2026 · Day 1', head: 'Conference agenda', items: ['09:00|Welcome & keynote', '10:30|Teaching with less screen time', '12:00|Lunch & poster session', '14:00|Panel: assessment that helps', '16:00|Closing reflections'], brand: 'Learning Futures', handle: 'learningfutures.example',
  }),
  pin('pin4g-program-service', 'g4Program', 'paper', 'tiro-cormorant', 'Sunday service order pin', ['topic:religion', 'sunday service', 'order of service', 'worship', 'church'], {
    kicker: 'Sunday 10 AM', head: 'Order of service', items: ['Welcome|Pastor Ellen Ruiz', 'Hymn|Morning Has Come', 'Reading|Psalm 23', 'Reflection|A Shared Table', 'Blessing|And coffee in the hall'], brand: 'Hillside Chapel', handle: 'hillsidechapel.example',
  }),
  xp('xp4g-program-celebration', 'g4Program', 'stone', 'tiro-cormorant', 'Celebration of life programme (16:9)', ['topic:memorial', 'celebration of life', 'funeral programme', 'tribute', 'remembrance'], {
    kicker: 'A celebration of life', head: 'Walter Greene', sub: '1938 – 2026', items: ['11:00|Welcome', '11:10|Reading by his granddaughter', '11:25|Memories from friends', '11:45|A moment of quiet', '12:00|Tea in the garden'],
  }),

  /* g4Oval */
  ig('ig4g-oval-salon', 'g4Oval', 'blush', 'cormorant-vibes', 'Hair salon offer (oval photo)', ['topic:beauty', 'hair salon', 'blow dry', 'appointment', 'salon offer'], {
    kicker: 'Linden Hair Studio', head: 'Wash, cut & blow-dry', sub: 'Tuesday to Thursday with any stylist. Includes a scalp massage.', price: '$58', cta: 'Book online', handle: '@lindenhair.example', labels: { photo: 'beauty' },
  }),
  fb('fb4g-oval-anniversary', 'g4Oval', 'ivory', 'cormorant-vibes', 'Anniversary message (oval photo)', ['topic:love', 'anniversary', 'couple', 'love message', 'years together'], {
    kicker: 'Twenty-five years', head: 'Happy silver anniversary', sub: 'Mum and Dad, thank you for showing us what a kind, funny, patient love looks like.', cta: 'Love, Maya & Leo', labels: { photo: 'flowers' },
  }),
  st('st4g-oval-collection', 'g4Oval', 'terracotta', 'dmserif-dmsans', 'New collection story (oval photo)', ['topic:fashion', 'new collection', 'autumn winter', 'knitwear', 'lookbook'], {
    kicker: 'Autumn / winter', head: 'The knit edit', sub: 'Merino, alpaca and recycled wool in twelve colours.', price: 'from $89', cta: 'View the lookbook', brand: 'Atelier Juno', handle: '@atelierjuno.example', labels: { photo: 'fashion' },
  }, 'story'),
  pin('pin4g-oval-patisserie', 'g4Oval', 'paper', 'cormorant-vibes', 'Patisserie special pin', ['topic:food', 'patisserie', 'pastry', 'bakery', 'weekend treat'], {
    kicker: 'Weekend special', head: 'Pistachio & rose croissants', sub: 'Laminated by hand over three days. Out of the oven at 8, usually gone by 10.', price: '$5.50', cta: 'Pre-order at crumbandco.example', brand: 'Crumb & Co.', labels: { photo: 'bakery' },
  }),
  li('li4g-oval-meet', 'g4Oval', 'slate', 'notoserif-playfair', 'Meet our new partner (portrait placeholder)', ['topic:business', 'team announcement', 'new hire', 'leadership', 'welcome'], {
    kicker: 'Please welcome', head: 'Jordan Ellis, Head of Design', sub: 'Jordan joins from a decade in public-sector design and will lead our accessibility work.', cta: 'Add your portrait', brand: 'Northline', handle: 'northline.example', labels: { photo: 'none' },
  }),
  xp('xp4g-oval-hotel', 'g4Oval', 'ocean', 'playfair-lato', 'Boutique hotel offer (16:9)', ['topic:travel', 'boutique hotel', 'weekend stay', 'seaside hotel', 'offer'], {
    kicker: 'Saltwater Hotel', head: 'Stay two nights, the third is ours', sub: 'Sea-view rooms, breakfast on the terrace and late check-out on Sundays.', price: 'from $190 a night', cta: 'saltwater.example', labels: { photo: 'beach' },
  }),

  /* g4Sash */
  ig('ig4g-sash-perfume', 'g4Sash', 'royal', 'cormorant-vibes', 'Limited edition product post (sash)', ['topic:ecommerce', 'limited edition', 'luxury product', 'gift', 'new release'], {
    kicker: 'Only 500 made', head: 'The Winter Candle', sub: 'Smoked cedar and clove in a hand-thrown stoneware pot.', price: '$48', cta: 'Shop before it’s gone', brand: 'Wickwood Candles', handle: '@wickwood.example', labels: { sash: 'Limited edition', photo: 'festival' },
  }),
  fb('fb4g-sash-hamper', 'g4Sash', 'forest', 'cinzel-garamond', 'Holiday hamper offer (sash)', ['topic:food', 'gift hamper', 'holiday gifts', 'delicatessen', 'christmas gifts'], {
    kicker: 'The holiday hamper', head: 'Twelve little luxuries', sub: 'Cheeses, preserves, shortbread and a bottle of something sparkling.', price: '$95, delivered', cta: 'Order by 18 December', brand: 'Larder & Vine', handle: 'larderandvine.example', labels: { sash: 'Bestseller', photo: 'produce' },
  }),
  st('st4g-sash-lipstick', 'g4Sash', 'crimson', 'cormorant-vibes', 'Beauty limited shade story (sash)', ['topic:beauty', 'lipstick', 'limited shade', 'makeup', 'holiday edit'], {
    kicker: 'Holiday edit', head: 'Garnet, just for winter', sub: 'A deep red satin finish with a gold bullet case.', price: '$32', cta: 'Swipe to shop', brand: 'Velour Lab', handle: '@velourlab.example', labels: { sash: 'Limited shade', photo: 'cosmetics' },
  }, 'story'),
  pin('pin4g-sash-bag', 'g4Sash', 'ivory', 'cinzel-garamond', 'Leather bag new arrival pin (sash)', ['topic:fashion', 'leather bag', 'handbag', 'new arrival', 'accessories'], {
    kicker: 'Handmade in small batches', head: 'The Arlo Tote', sub: 'Vegetable-tanned leather that gets better every year. Fits a laptop.', price: '$240', cta: 'Shop the tote', brand: 'Maison Arlo', handle: 'maisonarlo.example', labels: { sash: 'New arrival', photo: 'bags' },
  }),
  li('li4g-sash-coffee', 'g4Sash', 'terracotta', 'playfair-lato', 'Reserve coffee release (sash)', ['topic:ecommerce', 'topic:food', 'specialty coffee', 'product release', 'small batch'], {
    kicker: 'Reserve release', head: 'Highland Geisha, 2026 harvest', sub: 'Jasmine, peach and honey. 240 bags, roasted to order.', price: '$34 / 250 g', cta: 'mossymug.example', brand: 'Mossy Mug Roasters', labels: { sash: 'Small batch', photo: 'coffee' },
  }),
  xp('xp4g-sash-shoes', 'g4Sash', 'stone', 'dmserif-dmsans', 'Shoe collection drop (16:9)', ['topic:fashion', 'topic:ecommerce', 'shoes', 'new release', 'footwear'], {
    kicker: 'Footwear', head: 'The everyday loafer', sub: 'Soft suede, a cushioned sole and a heel you can walk in all day.', price: '$165', cta: 'Shop now', brand: 'Northloop', handle: '@northloop.example', labels: { sash: 'Just dropped', photo: 'footwear' },
  }),

  /* g4Laurel */
  ig('ig4g-laurel-ten', 'g4Laurel', 'emerald', 'cinzel-garamond', 'Business 10-year anniversary (laurel)', ['topic:celebration', 'topic:business', 'anniversary', 'milestone', 'thank you'], {
    kicker: 'Est. 2016', head: 'Ten years of good bread', sub: 'Thank you for every early morning queue. Free coffee with any loaf this week.', brand: 'Crumb & Co.', handle: '@crumbandco.example', labels: { figure: '10|years' },
  }),
  fb('fb4g-laurel-grad', 'g4Laurel', 'royal', 'cinzel-garamond', 'Graduation congratulations (laurel)', ['topic:education', 'topic:celebration', 'graduation', 'class of 2026', 'congratulations'], {
    kicker: 'Congratulations', head: 'Class of 2026', sub: '214 graduates, 31 first-generation university students and one very proud staff room.', brand: 'Westfield High School', handle: 'westfield.example', labels: { figure: '2026|graduates' },
  }),
  li('li4g-laurel-award', 'g4Laurel', 'ivory', 'cinzel-garamond', 'Industry award win (laurel)', ['topic:business', 'award winner', 'industry award', 'recognition', 'team'], {
    kicker: 'Riverton Business Awards', head: 'Small Employer of the Year', sub: 'For four-day summer weeks, paid volunteering and the best team lunches in town.', brand: 'Northline', handle: 'northline.example', labels: { figure: 'Winner|2026' },
  }),
  st('st4g-laurel-champ', 'g4Laurel', 'midnight', 'cinzel-garamond', 'Champion congratulations story', ['topic:fitness', 'champion', 'tournament winner', 'sports club', 'congratulations'], {
    kicker: 'County champions', head: 'Our under-16s did it', sub: 'Unbeaten all season. Parade at the clubhouse Sunday at noon.', brand: 'Riverton Rovers FC', handle: '@rovers.example', labels: { figure: '1st|place' },
  }, 'story'),
  pin('pin4g-laurel-memorial', 'g4Laurel', 'stone', 'tiro-cormorant', 'Centenary remembrance pin', ['topic:memorial', 'remembrance', 'centenary', 'history', 'tribute'], {
    kicker: 'Lest we forget', head: 'Remembering the Riverton Bridge builders', sub: 'One hundred years ago, 300 workers built the bridge we cross every day. A plaque will be unveiled at 11 AM.', brand: 'Riverton History', handle: 'rivertonhistory.example', labels: { figure: '100|years' },
  }),
  xp('xp4g-laurel-service', 'g4Laurel', 'forest', 'cinzel-garamond', 'Charity 25 years of service (16:9)', ['topic:nonprofit', 'anniversary', '25 years', 'community service', 'thank you'], {
    kicker: '1999 – 2026', head: 'Twenty-five years of open doors', sub: '1.2 million meals, 9,000 volunteers and countless neighbours helped.', brand: 'Open Door Network', handle: 'opendoor.example', labels: { figure: '25|years' },
  }),

  /* g4Cover */
  ig('ig4g-cover-style', 'g4Cover', 'mono', 'playfair-lato', 'Fashion magazine cover post', ['topic:fashion', 'magazine cover', 'editorial', 'style issue', 'fashion week'], {
    kicker: 'The style issue', head: 'Quiet luxury, loud colour', sub: 'How to wear the season’s brightest shades.', items: ['30 pieces under $100', 'The perfect white shirt', 'Shoes you can walk in'], brand: 'FOLIO', handle: '@folio.example', labels: { photo: 'fashion', issue: 'No. 41 · Autumn' },
  }, 'ig-portrait'),
  st('st4g-cover-travel', 'g4Cover', 'ocean', 'playfair-lato', 'Travel magazine cover story', ['topic:travel', 'magazine cover', 'travel issue', 'mountains', 'adventure'], {
    kicker: 'Escape issue', head: 'Above the clouds', sub: 'Six hut-to-hut hikes for beginners.', items: ['Packing for one bag', 'The best mountain breakfasts', 'Trains, not planes'], brand: 'WANDER', handle: '@wander.example', labels: { photo: 'mountain', issue: 'Issue 18 · Summer' },
  }, 'story'),
  pin('pin4g-cover-food', 'g4Cover', 'terracotta', 'playfair-lato', 'Food magazine cover pin', ['topic:food', 'magazine cover', 'recipes', 'seasonal cooking', 'food issue'], {
    kicker: 'The harvest issue', head: 'Cook what’s in season', sub: '42 recipes for crisp days and long tables.', items: ['One-pot dinners', 'The best apple cake', 'Soups that freeze well'], brand: 'TABLE', handle: 'table.example', labels: { photo: 'produce', issue: 'October' },
  }),
  li('li4g-cover-leaders', 'g4Cover', 'slate', 'dmserif-dmsans', 'Business magazine cover post', ['topic:business', 'magazine cover', 'leadership', 'business report', 'future of work'], {
    kicker: 'Future of work', head: 'The four-day week, one year on', sub: 'What 40 small firms learned.', items: ['Productivity: the real numbers', 'Hiring got easier', 'What did not work'], brand: 'LEDGER', handle: 'ledger.example', labels: { photo: 'workspace', issue: 'Vol. 7 · Q4' },
  }),
  fb('fb4g-cover-home', 'g4Cover', 'stone', 'notoserif-playfair', 'Home & lifestyle magazine cover', ['topic:lifestyle', 'magazine cover', 'interiors', 'home inspiration', 'cosy'], {
    kicker: 'The cosy issue', head: 'Rooms that hug you back', sub: 'Light, layers and the art of doing less.', items: ['Five lamps we love', 'A reading corner in a weekend', 'Plants for dark rooms'], brand: 'HEARTH', handle: '@hearth.example', labels: { photo: 'interior', issue: 'Winter edition' },
  }, 'fb-portrait'),
  xp('xp4g-cover-city', 'g4Cover', 'midnight', 'dmserif-dmsans', 'City news weekend magazine (16:9)', ['topic:news', 'magazine', 'weekend edition', 'city life', 'features'], {
    kicker: 'Weekend edition', head: 'The city after dark', sub: 'Night buses, bakers and the people who keep Riverton running.', items: ['Inside the 4 AM bakery', 'The last ferry home'], brand: 'HERALD WEEKEND', handle: '@harborherald.example', labels: { photo: 'night', issue: 'Saturday 15 November' },
  }),

  /* g4Beam */
  fb('fb4g-beam-concert', 'g4Beam', 'dusk', 'bebas-inter', 'Concert night spotlight post', ['topic:music', 'concert', 'live show', 'tickets', 'tour'], {
    kicker: 'One night only', head: 'Mira Vale live', sub: 'The Glasshouse Tour comes to Riverton.', date: 'Sat 21 Feb', time: 'Doors 7 PM', place: 'Riverton Hall', cta: 'Get tickets', brand: 'Riverton Hall', handle: '@rivertonhall.example',
  }),
  st('st4g-beam-awards', 'g4Beam', 'royal', 'cinzel-garamond', 'Awards night story (spotlights)', ['topic:celebration', 'awards night', 'ceremony', 'winners', 'gala'], {
    kicker: 'And the winners are…', head: 'Student Film Awards', sub: 'Twelve short films, one red carpet.', date: 'Fri 13 March', time: '7 PM', place: 'Westfield Arts Centre', cta: 'Watch the livestream', brand: 'Westfield Film Club', handle: '@westfieldfilm.example',
  }, 'story'),
  ig('ig4g-beam-reveal', 'g4Beam', 'midnight', 'grotesk-plex', 'Product reveal spotlight post', ['topic:technology', 'product reveal', 'launch event', 'coming soon', 'gadget'], {
    kicker: 'Coming soon', head: 'Something new is on stage', sub: 'Join the live reveal of our quietest headphones yet.', date: '2 December', time: '6 PM GMT', cta: 'Set a reminder', brand: 'Kodo Audio', handle: '@kodoaudio.example',
  }),
  xp('xp4g-beam-keynote', 'g4Beam', 'midnight', 'grotesk-plex', 'Tech keynote announcement (16:9)', ['topic:technology', 'keynote', 'conference', 'livestream', 'developers'], {
    kicker: 'Builders Summit 2026', head: 'Opening keynote', sub: 'Roadmap, demos and one more thing.', date: 'Tue 10 March', time: '10 AM', place: 'Online & Riverton Hall', cta: 'Register free', brand: 'Tally Notes', handle: '@tallynotes.example',
  }),
  li('li4g-beam-launch', 'g4Beam', 'dusk', 'montserrat-opensans', 'Book launch evening post', ['topic:business', 'topic:education', 'book launch', 'author talk', 'event'], {
    kicker: 'Book launch', head: 'Small Teams, Big Work', sub: 'Mara Okafor in conversation, followed by a signing.', date: 'Thu 29 Jan', time: '6:30 PM', place: 'Bramble Books', cta: 'Free · reserve a seat', brand: 'Bramble Books', handle: 'bramblebooks.example',
  }),
  pin('pin4g-beam-prom', 'g4Beam', 'dusk', 'cinzel-garamond', 'School prom night pin', ['topic:celebration', 'topic:kids', 'prom night', 'school dance', 'formal'], {
    kicker: 'Senior prom', head: 'A Night Under the Lights', sub: 'Dinner, dancing and a photo booth.', date: 'Sat 6 June', time: '7 – 11 PM', place: 'Lakeview Pavilion', cta: 'Tickets at the school office', brand: 'Westfield High', handle: 'westfield.example',
  }),

  /* g4Bracket (quote cards) */
  qu('qu4g-bracket-patience', 'g4Bracket', 'paper', 'playfair-lato', 'Patience quote card (bracket frame)', ['topic:motivation', 'patience', 'growth', 'inspirational quote', 'wisdom'], {
    quote: 'Nothing in nature blooms all year. Be patient with your own seasons.', author: 'Daily Nudge', role: 'Original quote', handle: '@dailynudge.example',
  }),
  qu('qu4g-bracket-love', 'g4Bracket', 'blush', 'cormorant-vibes', 'Love quote card (bracket frame)', ['topic:love', 'love quote', 'romantic', 'couple', 'anniversary'], {
    quote: 'Love is the small, daily choosing of each other, again and again.', author: 'Love notes', role: 'Original quote', handle: '@lovenotes.example',
  }, 'story'),
  qu('qu4g-bracket-faith', 'g4Bracket', 'ivory', 'tiro-cormorant', 'Faith reflection quote card', ['topic:religion', 'faith quote', 'hope', 'reflection', 'peace'], {
    quote: 'Faith is taking the next step when the whole staircase is not yet lit.', author: 'Sunday reflection', role: 'Hillside Community Chapel', handle: '@hillsidechapel.example',
  }),
  qu('qu4g-bracket-memory', 'g4Bracket', 'stone', 'tiro-cormorant', 'Remembrance quote card', ['topic:memorial', 'remembrance quote', 'grief', 'in memory', 'condolence'], {
    quote: 'Those we love do not leave us; they walk beside us in every kind word we say.', author: 'In loving memory', role: 'Original verse',
  }, 'story'),
  qu('qu4g-bracket-learn', 'g4Bracket', 'sky', 'notoserif-playfair', 'Learning quote card (public domain)', ['topic:education', 'learning quote', 'teacher', 'classroom', 'public domain quote'], {
    quote: 'Tell me and I forget. Teach me and I remember. Involve me and I learn.', author: 'Traditional saying', role: 'Classroom wall series', handle: '@brightdesk.example',
  }),
  ig('ig4g-bracket-ceo', 'g4Bracket', 'slate', 'dmserif-dmsans', 'Business leadership quote post', ['topic:business', 'leadership quote', 'ceo quote', 'workplace', 'company culture'], {
    quote: 'Hire people who ask good questions, then make it safe for them to ask.', author: 'Mara Okafor', role: 'COO, Northline', handle: 'northline.example',
  }),

  /* g4Pearls */
  ig('ig4g-pearls-bridal', 'g4Pearls', 'ivory', 'cormorant-vibes', 'Bridal boutique post (pearls)', ['topic:love', 'topic:fashion', 'bridal', 'wedding dress', 'bridal boutique'], {
    kicker: 'Bridal appointments', head: 'Find the one (dress)', sub: 'Private 90-minute fittings with champagne and a stylist who listens.', cta: 'Book at maisonarlo.example', brand: 'Maison Arlo Bridal',
  }),
  fb('fb4g-pearls-anniversary', 'g4Pearls', 'blush', 'cormorant-vibes', 'Pearl anniversary celebration post', ['topic:celebration', 'topic:love', 'pearl anniversary', '30 years', 'party'], {
    kicker: 'Thirty years · pearl anniversary', head: 'Join us for Helen & Tom', sub: 'Afternoon tea, old photos and a few embarrassing speeches. Sat 18 April, 3 PM.', cta: 'RSVP to Kate',
  }),
  st('st4g-pearls-jewellery', 'g4Pearls', 'midnight', 'cormorant-vibes', 'Pearl jewellery collection story', ['topic:beauty', 'topic:fashion', 'pearl jewellery', 'necklace', 'gift'], {
    kicker: 'New collection', head: 'Freshwater pearls, modern lines', sub: 'Necklaces, studs and drops in recycled gold.', price: 'from $75', cta: 'Shop the collection', brand: 'Atelier Juno', handle: '@atelierjuno.example',
  }, 'story'),
  pin('pin4g-pearls-tea', 'g4Pearls', 'lavender', 'cormorant-vibes', 'Afternoon tea pin (pearls)', ['topic:food', 'afternoon tea', 'high tea', 'cakes', 'treat'], {
    kicker: 'Served daily 2–5 PM', head: 'Afternoon tea in the garden room', sub: 'Finger sandwiches, warm scones, five little cakes and loose-leaf tea.', price: '$38 per person', cta: 'Book a table', brand: 'Saltwater Hotel', handle: 'saltwater.example',
  }),
  li('li4g-pearls-gala', 'g4Pearls', 'royal', 'cinzel-garamond', 'Charity gala dinner post', ['topic:nonprofit', 'charity gala', 'fundraising dinner', 'auction', 'black tie'], {
    kicker: 'Winter charity gala', head: 'An evening for Open Door', sub: 'Dinner, a silent auction and music from the Riverton Strings. All proceeds to the food bank.', cta: 'Tables at opendoor.example', brand: 'Open Door Network',
  }),
  qu('qu4g-pearls-kindness', 'g4Pearls', 'paper', 'playfair-lato', 'Kindness quote card (pearls)', ['topic:motivation', 'kindness', 'quote', 'gentle reminder', 'self love'], {
    kicker: 'Gentle reminder', head: 'Be kind to the person in the mirror', sub: 'You are doing better than you think.', handle: '@dailynudge.example',
  }),
];
