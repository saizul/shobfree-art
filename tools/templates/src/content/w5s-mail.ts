/** W5-S postcards (6 × 4 in, front + back) and DL envelopes. Fictional places, people and addresses. */
import type { Entry } from '../catalog.ts';
import { mk, F_PC, F_ENV } from './w5s-tags.ts';

const pc = mk('postcard', F_PC, 'postcard', ['two sided', 'front and back']);
const ev = mk('envelope', F_ENV, 'envelope-dl', ['envelope template', 'mail']);

export const W5S_PC: Entry[] = [
  // ---- 1. big letters
  pc('pc5s-let-seabright', 's5PcLetters', 'coral', 'poppins-dmsans', 'Greetings From Seabright Big Letter Postcard', ['travel', 'retro'], ['greetings from', 'vintage postcard', 'beach town', 'sunset', 'souvenir'], {
    kicker: 'Greetings from', head: 'Seabright', sub: 'Wish you were here!', labels: { greet: 'Hello from the coast!', msg: 'Sun every day, ice cream every afternoon and the sea is warmer than we thought. Back on Sunday with sand in everything.', from: 'Love, Mia & Tom' } }),
  pc('pc5s-let-pinecrest', 's5PcLetters', 'forest', 'oswald-sourcesans', 'Pinecrest Lake Big Letter Postcard', ['travel', 'nature'], ['lake', 'summer camp', 'greetings from', 'green', 'vacation'], {
    kicker: 'Greetings from', head: 'Pinecrest', sub: 'Lake days and campfire nights', labels: { greet: 'Hi from camp!', msg: 'We canoed across the whole lake today and saw a heron. The marshmallows were burnt but perfect.', from: 'Your camper, Leo', df: 'alfa-slab-one' } }),
  pc('pc5s-let-rivera', 's5PcLetters', 'sunshine', 'bebas-inter', 'Costa Rivera Retro Letter Postcard', ['travel', 'bold'], ['retro postcard', 'holiday', 'yellow', 'tropical', 'big letters'], {
    kicker: 'Sunny hello from', head: 'Costa Rivera', sub: 'Population: happy', labels: { greet: 'Hola!', msg: 'The old town is all pastel houses and lemon trees. We have eaten our weight in grilled fish.', from: 'Ana & Pedro', df: 'bungee' } }),
  pc('pc5s-let-snow', 's5PcLetters', 'sky', 'montserrat-opensans', 'Frostvale Winter Letter Postcard', ['travel', 'celebration'], ['ski trip', 'winter holiday', 'snow', 'blue', 'mountain resort'], {
    kicker: 'Snowy greetings from', head: 'Frostvale', sub: 'Fresh powder every morning', labels: { greet: 'Hello from the slopes!', msg: 'First black run done (slowly). Hot chocolate after every lift. The cabin smells of pine.', from: 'Big hugs, Jess' } }),
  pc('pc5s-let-city', 's5PcLetters', 'dusk', 'anton-roboto', 'Harbour City Night Letter Postcard', ['travel', 'bold'], ['city break', 'city lights', 'purple', 'weekend trip', 'urban'], {
    kicker: 'Big hello from', head: 'Harbour City', sub: 'The city that never naps', labels: { greet: 'City hello!', msg: 'Three museums, one musical and a midnight noodle shop we will dream about forever.', from: 'Sam', df: 'anton' } }),
  pc('pc5s-let-farm', 's5PcLetters', 'terracotta', 'alfa-worksans', 'Willow Farm Letter Postcard', ['nature', 'kids'], ['farm stay', 'countryside', 'family holiday', 'earthy', 'rural'], {
    kicker: 'Moo-ving greetings from', head: 'Willow Farm', sub: 'Eggs collected: 14', labels: { greet: 'Hi Grandma!', msg: 'I fed the lambs and rode on the tractor. The goats tried to eat my hat.', from: 'Lots of love, Ruby', df: 'titan-one' } }),
  // ---- 2. stamp collage
  pc('pc5s-stamp-coast', 's5PcStamps', 'paper', 'dmserif-dmsans', 'Stamp Collage Coastal Postcard', ['travel', 'retro'], ['stamp collage', 'travel postcard', 'photo collage', 'cream', 'seaside'], {
    kicker: 'Postcards from', head: 'The Salt Coast', sub: 'Four days, three harbours and one very windy lighthouse.', labels: { photo: 'beach,travel,nature,city', greet: 'Ahoy!', msg: 'We hopped between fishing villages by ferry. Every harbour had a better bakery than the last.', from: 'Rosa' } }),
  pc('pc5s-stamp-food', 's5PcStamps', 'blush', 'playfair-lato', 'Food Trip Stamp Collage Postcard', ['food', 'travel'], ['food tour', 'foodie', 'stamp collage', 'pink', 'culinary trip'], {
    kicker: 'Tasting notes from', head: 'Old Town Market', sub: 'Pastries, noodles, tea and far too many dumplings.', labels: { photo: 'food,bakery,coffee,tea', vals: '2c|5c|9c|1$', greet: 'Delicious hello!', msg: 'We followed our noses through every stall. Bring stretchy trousers when you visit.', from: 'Mei' } }),
  pc('pc5s-stamp-green', 's5PcStamps', 'mint', 'jakarta-jakarta', 'Garden Tour Stamp Collage Postcard', ['nature', 'lifestyle'], ['garden tour', 'botanical', 'stamp collage', 'mint', 'flowers'], {
    kicker: 'Blooming greetings from', head: 'Ashgrove Gardens', sub: 'Glasshouses, rose walks and a pond full of lilies.', labels: { photo: 'flowers,plants,nature,flowers', greet: 'Hello!', msg: 'The orchid house was like walking into a warm cloud. I took about four hundred photos.', from: 'June' } }),
  pc('pc5s-stamp-city', 's5PcStamps', 'midnight', 'grotesk-plex', 'City Break Stamp Collage Postcard', ['travel', 'lifestyle'], ['city break', 'night city', 'stamp collage', 'navy', 'urban travel'], {
    kicker: 'Weekend in', head: 'Northbridge', sub: 'Rooftops, trams and a jazz bar down a very small staircase.', labels: { photo: 'city,night,interior,city', greet: 'Greetings!', msg: 'Took the night tram loop twice. The city looks like a lit-up model from up on the hill.', from: 'Kai' } }),
  pc('pc5s-stamp-mountain', 's5PcStamps', 'stone', 'cinzel-garamond', 'Mountain Trail Stamp Collage Postcard', ['travel', 'nature'], ['hiking', 'mountains', 'trail', 'grey', 'adventure'], {
    kicker: 'High hello from', head: 'Ridgeway Trail', sub: 'Eighty kilometres, five huts and one perfect sunrise.', labels: { photo: 'mountain,nature,mountain,travel', vals: '1$|2$|3$|4$', greet: 'Hello from the top!', msg: 'Legs tired, heart full. The hut on night three had the best soup in the world.', from: 'Your brother, Felix' } }),
  pc('pc5s-stamp-coffee', 's5PcStamps', 'terracotta', 'dmserif-dmsans', 'Coffee Shop Stamp Collage Postcard', ['food', 'business'], ['coffee shop', 'cafe postcard', 'customer card', 'earthy', 'small business'], {
    kicker: 'With love from', head: 'Rolling Bean Coffee', sub: 'Thanks for visiting our little roastery. Your next cup is on us.', web: 'rollingbean.example', labels: { photo: 'coffee,bakery,coffee,interior', greet: 'Thanks for stopping by!', msg: 'Show this card at the counter for a free filter coffee any weekday morning before 10.', from: 'The Rolling Bean team', back: 'rollingbean.example' } }),
  // ---- 3. travel poster
  pc('pc5s-trav-alps', 's5PcTravel', 'sky', 'bebas-inter', 'Retro Mountain Travel Poster Postcard', ['travel', 'retro'], ['travel poster', 'mountains', 'lake', 'retro', 'flat illustration'], {
    kicker: 'Visit the lakes', head: 'Lake Alder', sub: 'Boats, peaks and fresh mountain air', labels: { greet: 'Greetings!', msg: 'The water is so clear you can see the fish. We swam every morning before breakfast.', from: 'Hanna' } }),
  pc('pc5s-trav-desert', 's5PcTravel', 'terracotta', 'anton-roboto', 'Desert Canyon Travel Poster Postcard', ['travel', 'nature'], ['desert', 'canyon', 'road trip', 'terracotta', 'retro travel'], {
    kicker: 'See the canyon', head: 'Red Mesa', sub: 'Big skies, bigger silence', labels: { greet: 'Howdy!', msg: 'Sunset painted every rock orange then purple. We counted shooting stars from the car roof.', from: 'Jo & Lee', df: 'anton' } }),
  pc('pc5s-trav-coast', 's5PcTravel', 'ocean', 'oswald-sourcesans', 'Coastal Fjord Travel Poster Postcard', ['travel', 'nature'], ['fjord', 'coast', 'ferry trip', 'teal', 'scandinavian'], {
    kicker: 'Sail the fjords', head: 'Nordvik', sub: 'Waterfalls on every bend', labels: { greet: 'Hei!', msg: 'The ferry slipped between cliffs taller than any building. Waffles with brown cheese are a revelation.', from: 'Ingrid' } }),
  pc('pc5s-trav-autumn', 's5PcTravel', 'crimson', 'bebas-inter', 'Autumn Valley Travel Poster Postcard', ['travel', 'retro'], ['autumn', 'fall colours', 'valley', 'red', 'scenic drive'], {
    kicker: 'Autumn in the', head: 'Maple Valley', sub: 'Leaf season, cider stands, long drives', labels: { greet: 'Fall greetings!', msg: 'Every hill is red and gold. We bought far too many apples at the farm stand.', from: 'The Parkers' } }),
  pc('pc5s-trav-lavender', 's5PcTravel', 'lavender', 'jakarta-jakarta', 'Lavender Hills Travel Poster Postcard', ['travel', 'lifestyle'], ['lavender fields', 'countryside', 'purple', 'summer', 'provence style'], {
    kicker: 'Summer in the', head: 'Lavender Hills', sub: 'Purple rows to the horizon', labels: { greet: 'Bonjour!', msg: 'The whole village smells of lavender and bread. Market day on Saturday was magical.', from: 'Claire', df: 'bebas-neue' } }),
  pc('pc5s-trav-jungle', 's5PcTravel', 'emerald', 'anton-roboto', 'Rainforest Travel Poster Postcard', ['travel', 'nature'], ['rainforest', 'eco travel', 'green', 'adventure', 'volcano'], {
    kicker: 'Explore the', head: 'Verde Highlands', sub: 'Cloud forest, hot springs, howler monkeys', labels: { greet: 'Pura vida!', msg: 'We hiked through clouds to a hidden waterfall. The monkeys woke us at 5 every morning.', from: 'Diego' } }),
  // ---- 4. polaroids
  pc('pc5s-pol-roadtrip', 's5PcPolaroids', 'paper', 'poppins-dmsans', 'Polaroid Road Trip Postcard', ['travel', 'lifestyle'], ['polaroid', 'road trip', 'photo postcard', 'scrapbook', 'memories'], {
    kicker: 'Road trip', head: 'summer 2027', labels: { photo: 'travel,mountain,beach', cap: 'Day one|The pass|Last swim', greet: 'Hi from the road!', msg: 'Two thousand kilometres, one flat tyre and the best playlist we have ever made.', from: 'Sam & Alex' } }),
  pc('pc5s-pol-wedding', 's5PcPolaroids', 'blush', 'cormorant-vibes', 'Wedding Thank You Polaroid Postcard', ['love', 'celebration'], ['wedding thank you', 'polaroid', 'photo card', 'pink', 'newlyweds'], {
    kicker: 'Thank you', head: 'for celebrating with us', labels: { photo: 'wedding,flowers,wedding', cap: 'I do!|Flowers|First dance', greet: 'Thank you!', msg: 'Your laughter, hugs and dance moves made our day. We are so grateful you were there.', from: 'Ella & Noah', sf: 'great-vibes' } }),
  pc('pc5s-pol-baby', 's5PcPolaroids', 'sky', 'fredoka-nunito', 'New Baby Polaroid Announcement Postcard', ['kids', 'celebration'], ['birth announcement', 'baby', 'polaroid', 'blue', 'new arrival'], {
    kicker: 'Hello world,', head: 'I am Theo!', labels: { photo: 'none', cap: 'Day one|Tiny toes|Home!', greet: 'Big news!', msg: 'Theo arrived on 2 May, 3.4 kg of pure sleepy joy. Everyone is doing well (and tired).', from: 'Love, the Patels', sf: 'pacifico' } }),
  pc('pc5s-pol-food', 's5PcPolaroids', 'sunshine', 'alfa-worksans', 'Food Truck Polaroid Promo Postcard', ['food', 'business'], ['food truck', 'promo postcard', 'polaroid', 'yellow', 'street food'], {
    kicker: 'Taco Tuesday at', head: 'Rolling Fiesta', labels: { photo: 'food,food,food', cap: 'Al pastor|Elote|Churros', greet: 'Find us here!', msg: 'Every Tuesday at Harbour Square, 11 to 3. Bring this card for free churros with any order.', from: 'Rolling Fiesta Tacos', back: 'rollingfiesta.example' } }),
  pc('pc5s-pol-friends', 's5PcPolaroids', 'mint', 'jakarta-jakarta', 'Friends Reunion Polaroid Postcard', ['lifestyle', 'celebration'], ['friends', 'reunion', 'polaroid', 'mint', 'memories'], {
    kicker: 'Ten years of', head: 'the Lakeside crew', labels: { photo: 'nature,beach,night', cap: 'The lake|Picnic|Late talks', greet: 'Miss you already!', msg: 'Same jokes, same snacks, ten years later. Next reunion is at my place, no excuses.', from: 'Ines' } }),
  pc('pc5s-pol-move', 's5PcPolaroids', 'stone', 'dmserif-dmsans', 'New Home Polaroid Moving Postcard', ['real-estate', 'lifestyle'], ['we moved', 'new address', 'housewarming', 'polaroid', 'neutral'], {
    kicker: 'We moved to', head: '14 Juniper Close', labels: { photo: 'interior,plants,interior', cap: 'The door|The plants|The kitchen', greet: 'New address!', msg: 'Come for tea any time. The spare room is ready and the kettle is always on.', from: 'June & Felix' } }),
  // ---- 5. map
  pc('pc5s-map-city', 's5PcMap', 'paper', 'grotesk-plex', 'Illustrated City Map Postcard', ['travel', 'minimal'], ['city map', 'map postcard', 'pins', 'walking tour', 'cream'], {
    kicker: 'You are here', head: 'Old Northbridge', sub: 'A walking map of our favourite corners', labels: { pins: 'Old Market|Harbour|Museum', greet: 'Hello from the city!', msg: 'I marked my three favourite spots. Start at the market, end at the harbour for sunset.', from: 'Kai' } }),
  pc('pc5s-map-wedding', 's5PcMap', 'blush', 'playfair-lato', 'Wedding Weekend Map Postcard', ['love', 'travel'], ['wedding map', 'venue map', 'guest info', 'pink', 'destination wedding'], {
    kicker: 'Wedding weekend', head: 'Rosewood', sub: 'Chapel, barn and the after-party pub', labels: { pins: 'Chapel|Barn|Old Pub', greet: 'See you there!', msg: 'Ceremony at 2 PM at the chapel, dinner in the barn, dancing until the pub kicks us out.', from: 'Ella & Noah' } }),
  pc('pc5s-map-estate', 's5PcMap', 'sky', 'jakarta-jakarta', 'Real Estate Neighbourhood Map Postcard', ['real-estate', 'business'], ['real estate postcard', 'neighbourhood', 'just listed', 'blue', 'agent mailer'], {
    kicker: 'Just listed nearby', head: 'Maple Heights', sub: 'Homes near schools, parks and the river', labels: { pins: 'Park|School|New listing', greet: 'Thinking of moving?', msg: 'We just listed a three-bedroom home on your street. Call for a free valuation of your own home.', from: 'Keystone Realty · +1 555 0142', back: 'keystone.example' } }),
  pc('pc5s-map-run', 's5PcMap', 'lime', 'bebas-inter', 'Fun Run Route Map Postcard', ['fitness', 'nonprofit'], ['fun run', 'race route', 'charity run', 'map', 'event postcard'], {
    kicker: 'Race route', head: 'River 5K', sub: 'Start at the bridge, finish at the park', labels: { pins: 'Start|Water|Finish', greet: 'Ready, set, go!', msg: 'Race day is 12 April. Collect your bib at the bridge from 8 AM. Every step raises money for the food bank.', from: 'Open Door Fun Run' } }),
  pc('pc5s-map-cafe', 's5PcMap', 'terracotta', 'dmserif-dmsans', 'Cafe Crawl Map Postcard', ['food', 'travel'], ['cafe map', 'coffee crawl', 'food map', 'earthy', 'local guide'], {
    kicker: 'Coffee crawl', head: 'Canal Street', sub: 'Five cafés, one afternoon', labels: { pins: 'Bean Bar|Crumb Co.|Tea House', greet: 'Caffeinated hello!', msg: 'My perfect afternoon: espresso at Bean Bar, cardamom bun at Crumb, finish with jasmine tea.', from: 'Mia' } }),
  // ---- 6. herbarium
  pc('pc5s-herb-sage', 's5PcHerbarium', 'ivory', 'cinzel-garamond', 'Pressed Botanical Specimen Postcard', ['nature', 'elegant'], ['botanical', 'herbarium', 'pressed flower', 'vintage science', 'nature postcard'], {
    kicker: 'From the meadow', head: 'Notes from the hill path', labels: { plant: 'Meadow sage', found: 'Collected on the hill path, late June', greet: 'Dear Clara,', msg: 'I pressed this sprig for you on our walk. The meadow was humming with bees.', from: 'With love, Ruth' } }),
  pc('pc5s-herb-thanks', 's5PcHerbarium', 'mint', 'playfair-lato', 'Botanical Thank You Herbarium Postcard', ['nature', 'lifestyle'], ['thank you card', 'botanical', 'garden', 'green', 'pressed leaves'], {
    kicker: 'With gratitude', head: 'Thank you for growing with us', labels: { plant: 'Garden fern', found: 'From the community garden, spring planting day', greet: 'Thank you!', msg: 'Your help on planting day turned an empty lot into twelve beds of vegetables and herbs.', from: 'Greenway Community Garden' } }),
  pc('pc5s-herb-wed', 's5PcHerbarium', 'blush', 'cormorant-vibes', 'Botanical Save the Date Herbarium Postcard', ['love', 'nature'], ['save the date', 'botanical wedding', 'pressed flowers', 'pink', 'garden wedding'], {
    kicker: 'Save the date', head: 'Rosa & Ben · 18 September 2027', labels: { plant: 'Wild rose', found: 'Rosewood Gardens, where we met', leaf: '#7a9a6e', greet: 'Save the date!', msg: 'We are getting married at Rosewood Gardens. Formal invitation to follow.', from: 'Rosa & Ben' } }),
  pc('pc5s-herb-tea', 's5PcHerbarium', 'paper', 'dmserif-dmsans', 'Herbal Tea Shop Herbarium Postcard', ['food', 'business'], ['tea shop', 'herbal tea', 'botanical', 'apothecary', 'small business'], {
    kicker: 'From our tea garden', head: 'Steeped in the hills', labels: { plant: 'Lemon balm', found: 'Hand picked for our Calm Evening blend', greet: 'Thank you for your order!', msg: 'Steep one spoon for five minutes. Enjoy with a book and a blanket.', from: 'Hillside Tea Co.', back: 'hillsidetea.example' } }),
  pc('pc5s-herb-memory', 's5PcHerbarium', 'stone', 'cinzel-garamond', 'In Memory Botanical Herbarium Postcard', ['memorial', 'nature'], ['in memory', 'sympathy', 'botanical', 'quiet', 'remembrance'], {
    kicker: 'In loving memory', head: 'Her garden still grows', labels: { plant: 'Olive branch', found: 'From the tree she planted in 1978', leaf: '#77846a', greet: 'Thinking of you,', msg: 'Thank you for your kind words and for joining us to remember Mum. Her garden is in full leaf.', from: 'The Alder family' } }),
  // ---- 7. arches
  pc('pc5s-arch-city', 's5PcArches', 'ivory', 'playfair-lato', 'Three Arch Windows City Postcard', ['travel', 'elegant'], ['arch windows', 'city postcard', 'photo trio', 'elegant', 'architecture'], {
    head: 'Northbridge', sub: 'Bridges, bookshops and long lunches', labels: { photo: 'city,books,coffee', greet: 'Hello!', msg: 'The old town feels like a film set. Found a bookshop with a cat that sleeps on the poetry shelf.', from: 'Olivia' } }),
  pc('pc5s-arch-beach', 's5PcArches', 'sky', 'jakarta-jakarta', 'Arch Photo Beach Holiday Postcard', ['travel', 'lifestyle'], ['beach holiday', 'arch frames', 'summer', 'blue', 'photo postcard'], {
    head: 'Saltwater Bay', sub: 'Seven days of sea, sun and sandcastles', labels: { photo: 'beach,beach,food', greet: 'Hi from the beach!', msg: 'The kids built a sandcastle taller than the dog. Fish and chips on the pier every night.', from: 'The Morenos' } }),
  pc('pc5s-arch-wed', 's5PcArches', 'blush', 'cormorant-vibes', 'Arch Photo Wedding Thank You Postcard', ['love', 'elegant'], ['wedding thank you', 'arch frames', 'photo trio', 'pink', 'romantic'], {
    head: 'Thank you', sub: 'Ava & Daniel · 12 June 2027', labels: { photo: 'wedding,flowers,wedding', greet: 'Thank you!', msg: 'Thank you for celebrating with us and for your generous gift. We loved every moment.', from: 'Ava & Daniel', df: 'great-vibes', dfw: '400' } }),
  pc('pc5s-arch-shop', 's5PcArches', 'terracotta', 'dmserif-dmsans', 'Arch Photo Boutique Promo Postcard', ['fashion', 'business'], ['boutique', 'shop promo', 'arch frames', 'earthy', 'new collection'], {
    head: 'The Autumn Edit', sub: 'New season knits and leather, now in store', web: 'clayandthread.example', labels: { photo: 'fashion,shoes,fashion', greet: '15% off for you', msg: 'Bring this card to Clay & Thread before 30 October for 15% off your favourite piece.', from: 'Clay & Thread', back: 'clayandthread.example' } }),
  pc('pc5s-arch-garden', 's5PcArches', 'mint', 'playfair-lato', 'Arch Photo Garden Open Day Postcard', ['nature', 'lifestyle'], ['open garden', 'garden visit', 'flowers', 'mint', 'arch frames'], {
    head: 'Open Garden Day', sub: 'Ashgrove Botanic Garden · 3 May', labels: { photo: 'flowers,plants,nature', greet: 'Come and visit!', msg: 'Guided walks at 11 and 2, plant sale all day and cream teas in the orangery.', from: 'Friends of Ashgrove Garden' } }),
  pc('pc5s-arch-mountain', 's5PcArches', 'stone', 'oswald-sourcesans', 'Arch Photo Mountain Lodge Postcard', ['travel', 'nature'], ['mountain lodge', 'arch frames', 'hiking holiday', 'grey', 'photo trio'], {
    head: 'Greetings from Ridgeway', sub: 'Peaks, pine forests and a very warm fireplace', labels: { photo: 'mountain,nature,mountain', greet: 'Hello from the hills!', msg: 'We hiked to the lake above the lodge today. Tomorrow: the long ridge walk and a well-earned hot chocolate.', from: 'Felix & Hanna' } }),
];

export const W5S_ENV: Entry[] = [
  // ---- 1. liner + seal (2 pages)
  ev('env5s-lin-wedding', 's5EnvLiner', 'ivory', 'cormorant-vibes', 'Wedding Envelope With Dotted Liner', ['love', 'elegant'], ['wedding envelope', 'invitation envelope', 'envelope liner', 'wax seal', 'calligraphy'], {
    brand: 'Ella & Noah', labels: { from: 'E. Carter, 4 Rosewood Lane, Hollis HL2 7QP', to: 'Mr & Mrs Castell|21 Meadow Rise|Northgate NG4 8LR', ini: 'E&N', back: 'Ella & Noah · 7 June 2027' } }),
  ev('env5s-lin-blush', 's5EnvLiner', 'blush', 'cormorant-vibes', 'Blush Floral Liner Invitation Envelope', ['love', 'celebration'], ['bridal shower', 'invitation envelope', 'pink', 'liner', 'wax seal'], {
    brand: 'Priya', labels: { from: 'P. Raman, 8 Lilac Court, Riverton', to: 'Auntie Grace|5 Willow Walk|Lakeview LV3 2DD', ini: 'PR', pat: 'circles', back: 'Bridal shower · 15 May' } }),
  ev('env5s-lin-holiday', 's5EnvLiner', 'forest', 'cinzel-garamond', 'Holiday Card Envelope With Striped Liner', ['celebration', 'elegant'], ['holiday card envelope', 'christmas envelope', 'green', 'gold', 'season greetings'], {
    brand: 'The Lindqvists', labels: { from: 'The Lindqvists, 12 Fir Hill, Frostvale', to: 'The Okafor Family|9 Elm Park Road|Riverton RV7 1AA', ini: 'L', pat: 'stripes', art: 'star', val: 'NOEL', back: 'Season\'s greetings' } }),
  ev('env5s-lin-baby', 's5EnvLiner', 'sky', 'fredoka-nunito', 'Baby Shower Envelope With Cloud Liner', ['kids', 'celebration'], ['baby shower envelope', 'invitation', 'blue', 'liner', 'cute'], {
    brand: 'Baby Patel', labels: { from: 'The Patels, 3 Cloud Lane, Maple Heights', to: 'Grandma Rose|44 Orchard Way|Hollis HL1 3EE', ini: 'T', pat: 'dots', art: 'heart', val: 'BABY', back: 'Oh baby! · 20 March' } }),
  ev('env5s-lin-gala', 's5EnvLiner', 'midnight', 'cinzel-garamond', 'Gala Invitation Envelope With Gold Liner', ['elegant', 'business'], ['gala envelope', 'corporate invitation', 'navy', 'gold', 'formal'], {
    brand: 'Harbourline Hotels', labels: { from: 'Harbourline Hotels Group, 1 Quay Street, Harbour City', to: 'Ms Isabella Moreau|Flat 6, 30 Pier Road|Harbour City HC1 9TT', ini: 'H', pat: 'zigzag', art: 'star', val: 'GALA', back: 'Annual gala · 9 December' } }),
  // ---- 2. corner block
  ev('env5s-cor-law', 's5EnvCorner', 'paper', 'dmserif-dmsans', 'Corner Block Law Firm Envelope', ['business', 'minimal'], ['business envelope', 'law firm', 'corporate stationery', 'monogram', 'professional'], {
    brand: 'Marlowe Keane LLP', labels: { ini: 'MK', from: '18 Chancery Row\nNorthbridge NB1 4LW', to: 'Mr Oliver Tran|Tran Engineering Ltd|7 Dock Street|Harbour City HC2 5PQ' } }),
  ev('env5s-cor-studio', 's5EnvCorner', 'coral', 'poppins-dmsans', 'Coral Corner Creative Studio Envelope', ['business', 'marketing'], ['studio envelope', 'creative agency', 'brand stationery', 'coral', 'modern'], {
    brand: 'Pixelbay Studio', labels: { ini: 'PX', from: '22 Canal Yard\nRiverton RV2 8BB', to: 'Ms Nabila Karim|Kettle & Crumb|3 Market Lane|Lakeview LV1 1AB' } }),
  ev('env5s-cor-realty', 's5EnvCorner', 'slate', 'jakarta-jakarta', 'Teal Corner Real Estate Envelope', ['real-estate', 'business'], ['real estate envelope', 'agent mailer', 'teal', 'stationery', 'listing'], {
    brand: 'Keystone Realty', labels: { ini: 'KR', from: '5 High Street\nMaple Heights MH3 2CD', to: 'The Homeowner|14 Juniper Close|Maple Heights MH3 6EF' } }),
  ev('env5s-cor-clinic', 's5EnvCorner', 'mint', 'montserrat-opensans', 'Mint Corner Clinic Envelope', ['health', 'business'], ['clinic envelope', 'medical stationery', 'mint', 'patient letter', 'healthcare'], {
    brand: 'Oak Avenue Clinic', labels: { ini: 'OA', from: '120 Oak Avenue\nRiverton RV4 3GH', to: 'Mr Daniel Okoro|8 Birch Road|Riverton RV4 9JK' } }),
  ev('env5s-cor-tech', 's5EnvCorner', 'royal', 'grotesk-plex', 'Purple Corner Tech Company Envelope', ['technology', 'business'], ['tech company', 'startup stationery', 'purple', 'envelope design', 'modern'], {
    brand: 'Nimbus Labs', labels: { ini: 'NL', from: 'Pier 9 Centre, Level 4\nHarbour City HC3 7MN', to: 'Ms Tara Nguyen|Ledgerline Finance|40 Exchange Square|Northbridge NB2 2QR' } }),
  // ---- 3. side tab + window
  ev('env5s-tab-bank', 's5EnvSideTab', 'sky', 'jakarta-jakarta', 'Side Tab Window Envelope', ['finance', 'business'], ['window envelope', 'bank statement', 'blue', 'dl window', 'corporate mail'], {
    brand: 'Ledgerline Credit Union', labels: { from: 'Ledgerline Credit Union\nPO Box 214, Northbridge NB9 1ZZ', to: 'Account holder|Mr Hugo Barnes|19 Station Road|Northbridge NB4 4ST', mark: 'Priority' } }),
  ev('env5s-tab-school', 's5EnvSideTab', 'forest', 'dmserif-dmsans', 'School Office Side Tab Envelope', ['education', 'business'], ['school envelope', 'parent letter', 'green', 'window envelope', 'report'], {
    brand: 'Hollis Ridge Academy', labels: { from: 'Hollis Ridge Academy\nRidge Road, Hollis HL5 2AA', to: 'Parents of Marcus Ellery|27 Cedar Avenue|Hollis HL5 6BB', mark: 'Report enclosed' } }),
  ev('env5s-tab-insure', 's5EnvSideTab', 'crimson', 'oswald-sourcesans', 'Urgent Mail Side Tab Envelope', ['finance', 'bold'], ['urgent mail', 'insurance', 'red', 'window envelope', 'important document'], {
    brand: 'Brightshield Insurance', labels: { from: 'Brightshield Insurance\nUnit 3, Bay Park, Harbour City', to: 'Policy holder|Ms Chloe Martin|6 Harbour View|Harbour City HC5 1CD', mark: 'Urgent' } }),
  ev('env5s-tab-council', 's5EnvSideTab', 'stone', 'montserrat-opensans', 'Civic Notice Side Tab Envelope', ['politics', 'business'], ['council envelope', 'civic mail', 'official notice', 'grey', 'window envelope'], {
    brand: 'Lakeview County Office', labels: { from: 'Lakeview County Office\nCivic Square, Lakeview LV1 0AA', to: 'The Resident|11 Willow Crescent|Lakeview LV2 3EF', mark: 'Official' } }),
  ev('env5s-tab-pharma', 's5EnvSideTab', 'ocean', 'jakarta-jakarta', 'Pharmacy Side Tab Envelope', ['health', 'business'], ['pharmacy', 'prescription envelope', 'teal', 'window envelope', 'healthcare mail'], {
    brand: 'Harbour Pharmacy', labels: { from: 'Harbour Pharmacy\n2 Quay Street, Harbour City', to: 'Mrs Olive Grant|33 Pier Road|Harbour City HC1 4GH', mark: 'Confidential' } }),
  // ---- 4. kraft
  ev('env5s-kraft-shop', 's5EnvKraft', 'terracotta', 'dmserif-dmsans', 'Kraft Paper Small Shop Envelope', ['ecommerce', 'business'], ['kraft envelope', 'handmade shop', 'twine', 'order mail', 'rustic'], {
    brand: 'Clay & Thread', labels: { from: 'Studio 4, Old Mill\nRiverton RV1 2MM', to: 'Ines Duarte|7 Lantern Street|Northbridge NB3 9PQ', note: 'Handle with care' } }),
  ev('env5s-kraft-seeds', 's5EnvKraft', 'forest', 'oswald-sourcesans', 'Kraft Seed Packet Mailer Envelope', ['nature', 'ecommerce'], ['seed packet', 'garden shop', 'kraft', 'green', 'mailer'], {
    brand: 'Fern & Field Seeds', labels: { from: 'Fern & Field, Greenway Farm\nHollis HL7 4FF', to: 'June Arden|2 Orchard Cottages|Willow Farm WF1 2GG', note: 'Seeds inside, keep dry' } }),
  ev('env5s-kraft-penpal', 's5EnvKraft', 'sky', 'jakarta-jakarta', 'Kraft Pen Pal Letter Envelope', ['lifestyle', 'kids'], ['pen pal', 'snail mail', 'kraft', 'letter writing', 'handwritten'], {
    brand: 'Leo Martins', labels: { from: '9 Pine Lane, Pinecrest', to: 'Zara Ahmed|Flat 2, 15 Bay Road|Saltwater Bay SB4 1HH', note: 'Snail mail, open slowly', v1: 'Hi', v2: 'Yo' } }),
  ev('env5s-kraft-coffee', 's5EnvKraft', 'paper', 'dmserif-dmsans', 'Kraft Coffee Subscription Envelope', ['food', 'ecommerce'], ['coffee subscription', 'roastery', 'kraft', 'mailer', 'small batch'], {
    brand: 'Rolling Bean Roasters', labels: { from: '11 Roastery Row\nHarbour City HC6 2RR', to: 'Max Ferreira|21 Hill Street|Northbridge NB5 7JJ', note: 'Freshly roasted' } }),
  ev('env5s-kraft-gift', 's5EnvKraft', 'crimson', 'playfair-lato', 'Kraft Gift Card Envelope', ['celebration', 'ecommerce'], ['gift envelope', 'gift card holder', 'kraft', 'red', 'present'], {
    brand: 'Grandma Rose', labels: { from: '44 Orchard Way, Hollis', to: 'Ruby Okonkwo|6 Daisy Close|Hollis HL2 8KK', note: 'Do not open till the 25th' } }),
  // ---- 5. confetti
  ev('env5s-conf-birthday', 's5EnvConfetti', 'candy', 'fredoka-nunito', 'Confetti Birthday Party Envelope', ['celebration', 'kids'], ['birthday envelope', 'party invitation', 'confetti', 'pink', 'kids party'], {
    labels: { note: 'Open me!', to: 'Zoe|12 Maple Lane|Riverton RV3 4AB', from: 'From: Mila, 3 Tulip Road', val: 'PARTY' } }),
  ev('env5s-conf-grad', 's5EnvConfetti', 'royal', 'poppins-dmsans', 'Graduation Confetti Envelope', ['education', 'celebration'], ['graduation envelope', 'grad party', 'confetti', 'purple', 'card envelope'], {
    labels: { note: 'You did it!', to: 'Fatima Noor|8 College Road|Brookfield BF2 6CD', from: 'From: Auntie Leila', val: 'GRAD', sf: 'kaushan-script' } }),
  ev('env5s-conf-newyear', 's5EnvConfetti', 'midnight', 'bebas-inter', 'New Year Confetti Envelope', ['celebration', 'bold'], ['new year card', 'party envelope', 'confetti', 'navy', 'celebration mail'], {
    labels: { note: 'Cheers to 2027!', to: 'The Brooks Family|5 Lantern Row|Northbridge NB1 7EF', from: 'From: Sam & Alex', val: '2027' } }),
  ev('env5s-conf-thanks', 's5EnvConfetti', 'sunshine', 'alfa-worksans', 'Thank You Confetti Envelope', ['celebration', 'lifestyle'], ['thank you envelope', 'card envelope', 'confetti', 'yellow', 'happy mail'], {
    labels: { note: 'Thank you!', to: 'Coach Jess|Little Otters Swim School|Riverton RV6 2GH', from: 'From: Ava T.', val: 'THANKS', sf: 'lobster' } }),
  ev('env5s-conf-baby', 's5EnvConfetti', 'mint', 'fredoka-nunito', 'Baby Announcement Confetti Envelope', ['kids', 'celebration'], ['baby announcement', 'new baby', 'confetti', 'mint', 'card envelope'], {
    labels: { note: 'Special delivery', to: 'Uncle Kai|9 Harbour View|Harbour City HC5 3IJ', from: 'From: The Patels', val: 'BABY' } }),
  // ---- 6. wave
  ev('env5s-wave-charity', 's5EnvWave', 'coral', 'poppins-dmsans', 'Wave Band Charity Envelope', ['nonprofit', 'business'], ['charity envelope', 'donation appeal', 'nonprofit stationery', 'coral', 'fundraising'], {
    brand: 'Open Door Food Bank', labels: { icon: 'lucide:heart-handshake', from: '3 Market Lane, Riverton RV1 5KL', to: 'Ms Gloria Chen|17 Linden Avenue|Riverton RV8 2LM', note2: 'Thank you for helping 1,200 families this year' } }),
  ev('env5s-wave-clinic', 's5EnvWave', 'ocean', 'jakarta-jakarta', 'Wave Band Dental Clinic Envelope', ['health', 'business'], ['dental clinic', 'appointment reminder', 'teal', 'healthcare envelope', 'patient mail'], {
    brand: 'Smile Street Dental', labels: { icon: 'lucide:face-slightly-smiling', from: '40 Smile Street, Lakeview LV4 1MN', to: 'Mr Ethan Brooks|2 Garden Row|Lakeview LV4 8NO' } }),
  ev('env5s-wave-school', 's5EnvWave', 'lavender', 'fredoka-nunito', 'Wave Band Preschool Envelope', ['kids', 'education'], ['preschool envelope', 'nursery letter', 'purple', 'parent mail', 'school stationery'], {
    brand: 'Little Acorns Preschool', labels: { icon: 'lucide:sprout', from: '1 Acorn Way, Hollis HL3 2OP', to: 'Parents of Sofia Rossi|14 Brook Lane|Hollis HL3 9PQ' } }),
  ev('env5s-wave-yoga', 's5EnvWave', 'mint', 'montserrat-opensans', 'Wave Band Yoga Studio Envelope', ['fitness', 'health'], ['yoga studio', 'wellness', 'mint', 'membership mail', 'stationery'], {
    brand: 'Still Point Studio', labels: { icon: 'lucide:flower-2', from: '9 Lookout Hill, Riverton RV9 3QR', to: 'Ms Lily Chen|31 Park Terrace|Riverton RV9 6RS', post: 'Postage paid' } }),
  ev('env5s-wave-church', 's5EnvWave', 'ivory', 'dmserif-dmsans', 'Wave Band Church Envelope', ['religion', 'nonprofit'], ['church envelope', 'parish mail', 'ivory', 'community letter', 'faith'], {
    brand: 'Hillside Chapel', labels: { icon: 'lucide:church', from: 'Chapel Lane, Hillside HS1 1ST', to: 'The Byrne Family|8 Chapel Close|Hillside HS1 4UV' } }),
];
