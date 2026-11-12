/** W4-M photo collages with drop-in frames (2–6 photos) for posts, stories and pins. Personal, everyday copy; fictional names. */
import type { Entry } from '../catalog.ts';
import { mk, F_IG, F_FB, F_STORY, F_PIN, F_COLLAGE, F_PERSONAL } from './w4m-tags.ts';

const ig = mk('instagram-post', [...F_COLLAGE, ...F_IG], 'ig-post', F_PERSONAL);
const igp = mk('instagram-post', [...F_COLLAGE, ...F_IG], 'ig-portrait', F_PERSONAL);
const fb = mk('facebook-post', [...F_COLLAGE, ...F_FB], 'fb-post', F_PERSONAL);
const fbp = mk('facebook-post', [...F_COLLAGE, ...F_FB], 'fb-portrait', F_PERSONAL);
const st = mk('story', [...F_COLLAGE, ...F_STORY], 'story', F_PERSONAL);
const pin = mk('pinterest-pin', [...F_COLLAGE, ...F_PIN], 'pinterest', F_PERSONAL);

export const W4M_COLLAGE: Entry[] = [
  // duo (2 photos)
  ig('ig4m-duo-beach', 'm4Duo', 'ocean', 'poppins-dmsans', 'Two-photo beach day collage', ['travel', 'lifestyle'], ['2 photos', 'beach day', 'summer memories', 'vacation'], {
    kicker: 'Saturday well spent', head: 'Salt, Sun & Sandcastles', date: 'July 2026', place: 'Shell Bay', labels: { photos: 'beach', badge: '2 of us' } }),
  fbp('fb4m-duo-thenow', 'm4Duo', 'paper', 'dmserif-dmsans', 'Then and now two-photo collage', ['lifestyle', 'kids'], ['2 photos', 'then and now', 'before and after', 'throwback', 'family'], {
    kicker: 'Then & now', head: 'Same Porch, Ten Years Later', sub: 'Some things change. The swing stays.', labels: { photos: 'none', badge: '2016 / 2026' } }),
  st('st4m-duo-city', 'm4Duo', 'midnight', 'grotesk-plex', 'Two-photo city break story', ['travel'], ['2 photos', 'city break', 'weekend trip', 'travel story'], {
    kicker: 'Weekend in the city', head: 'Day Lights, Night Lights', date: '12 – 14 September', labels: { photos: 'city,night' } }),
  pin('pin4m-duo-garden', 'm4Duo', 'forest', 'playfair-lato', 'Garden before and after pin', ['nature', 'lifestyle'], ['2 photos', 'before and after', 'garden makeover', 'diy'], {
    kicker: 'Garden glow-up', head: 'From Bare Patch to Blooms', sub: 'One spring, six trays of seedlings and a lot of mulch.', labels: { photos: 'plants,flowers', badge: 'Before / After' } }),
  // trio (3 photos)
  ig('ig4m-trio-mountain', 'm4Trio', 'stone', 'cinzel-garamond', 'Three-photo mountain trip collage', ['travel', 'nature'], ['3 photos', 'hiking', 'mountain trip', 'adventure'], {
    kicker: 'Trail notes', head: 'Three Peaks in Three Days', date: 'August 2026', labels: { photos: 'mountain' } }),
  fb('fb4m-trio-brunch', 'm4Trio', 'blush', 'cormorant-vibes', 'Three-photo brunch collage', ['food', 'lifestyle'], ['3 photos', 'brunch', 'friends', 'weekend'], {
    kicker: 'Sunday ritual', head: 'Brunch Club', date: 'Every first Sunday', labels: { photos: 'food,coffee,bakery', script: '1' } }),
  st('st4m-trio-autumn', 'm4Trio', 'terracotta', 'dmserif-dmsans', 'Three-photo autumn story', ['nature', 'lifestyle'], ['3 photos', 'autumn', 'fall', 'cozy season'], {
    kicker: 'Hello, autumn', head: 'Cosy Season Is Here', sub: 'Long walks, warm mugs, early nights.', labels: { photos: 'nature,coffee,books' } }),
  pin('pin4m-trio-reading', 'm4Trio', 'ivory', 'playfair-lato', 'Three-photo reading nook pin', ['lifestyle', 'education'], ['3 photos', 'reading', 'book lover', 'cozy corner'], {
    kicker: 'My reading corner', head: 'Books, Blankets & Tea', labels: { photos: 'books,tea,interior' } }),
  // quad (4 photos)
  ig('ig4m-quad-summer', 'm4Quad', 'sunshine', 'fredoka-nunito', 'Four-photo summer collage', ['travel', 'lifestyle'], ['4 photos', 'summer', 'photo dump', 'memories'], {
    kicker: 'Photo dump', head: 'Summer 2026', date: 'June – August', labels: { photos: 'beach,food,city,nature' } }),
  igp('ig4m-quad-wedding', 'm4Quad', 'ivory', 'cormorant-vibes', 'Four-photo wedding memories collage', ['love', 'celebration'], ['4 photos', 'wedding', 'wedding memories', 'just married'], {
    head: 'Just Married', date: '06 · 06 · 2026', sub: 'Thank you for celebrating with us', labels: { photos: 'wedding,flowers', script: '1' } }),
  fb('fb4m-quad-family', 'm4Quad', 'coral', 'poppins-dmsans', 'Four-photo family weekend collage', ['kids', 'lifestyle'], ['4 photos', 'family', 'weekend', 'family photos'], {
    kicker: 'Family weekend', head: 'Our Little Adventures', date: 'Spring break', labels: { photos: 'nature,beach,none,food' } }),
  st('st4m-quad-food', 'm4Quad', 'crimson', 'alfa-worksans', 'Four-photo food trip story', ['food', 'travel'], ['4 photos', 'food trip', 'street food', 'foodie'], {
    kicker: 'Ate my way through', head: 'Food Trip!', date: '4 days · 19 snacks', sub: 'Swipe for the full list of favourites', labels: { photos: 'food,bakery,coffee,produce' } }),
  // mosaic (3 photos)
  igp('ig4m-mosaic-roadtrip', 'm4Mosaic', 'paper', 'alfa-worksans', 'Road trip mosaic collage', ['travel'], ['3 photos', 'road trip', 'travel memories', 'adventure'], {
    kicker: 'Road trip recap', head: '1,200 Miles of Good Company', date: 'May 2026', labels: { photos: 'travel,mountain,nature' } }),
  fb('fb4m-mosaic-home', 'm4Mosaic', 'stone', 'dmserif-dmsans', 'Home makeover mosaic collage', ['lifestyle', 'real-estate'], ['3 photos', 'home makeover', 'interior', 'new home'], {
    kicker: 'Room reveal', head: 'The Living Room Is Finally Done', labels: { photos: 'interior,homes,plants' } }),
  st('st4m-mosaic-concert', 'm4Mosaic', 'dusk', 'bebas-inter', 'Concert night mosaic story', ['music', 'lifestyle'], ['3 photos', 'concert', 'live music', 'night out'], {
    kicker: 'Last night', head: 'Front Row & No Voice Left', date: 'Saturday', place: 'Riverside Hall', labels: { photos: 'music,night,festival' } }),
  pin('pin4m-mosaic-bakes', 'm4Mosaic', 'blush', 'playfair-lato', 'Weekend baking mosaic pin', ['food', 'lifestyle'], ['3 photos', 'baking', 'homemade', 'weekend project'], {
    kicker: 'Weekend bakes', head: 'Sourdough, Scones & One Lopsided Cake', labels: { photos: 'bakery' } }),
  // six (6 photos)
  ig('ig4m-six-year', 'm4Six', 'mono', 'grotesk-plex', 'Six-photo year in review collage', ['lifestyle', 'celebration'], ['6 photos', 'year in review', 'recap', 'photo dump', 'highlights'], {
    kicker: 'Year in review', head: '2026 in Six Pictures', labels: { photos: 'travel,food,city,nature,music,beach' } }),
  fb('fb4m-six-reunion', 'm4Six', 'mint', 'poppins-dmsans', 'Six-photo reunion collage', ['celebration', 'lifestyle'], ['6 photos', 'reunion', 'friends', 'class reunion'], {
    kicker: 'Class of 2016', head: 'Ten-Year Reunion', date: 'Saturday 18 October', labels: { photos: 'school,city,food,none,night,music' } }),
  st('st4m-six-trip', 'm4Six', 'sky', 'jakarta-jakarta', 'Six-photo travel diary story', ['travel'], ['6 photos', 'travel diary', 'vacation', 'trip highlights'], {
    kicker: 'Travel diary', head: 'Six Days on the Coast', date: '2 – 8 June', labels: { photos: 'beach,city,food,nature,coffee,night' } }),
  pin('pin4m-six-plants', 'm4Six', 'forest', 'dmserif-dmsans', 'Six-photo plant shelf pin', ['nature', 'lifestyle'], ['6 photos', 'houseplants', 'plant parent', 'indoor garden'], {
    kicker: 'Plant shelf tour', head: 'Meet the Green Gang', labels: { photos: 'plants,flowers' } }),
  // scatter polaroids
  ig('ig4m-scatter-friends', 'm4Scatter', 'candy', 'fredoka-nunito', 'Polaroid friends collage', ['lifestyle', 'celebration'], ['3 photos', 'polaroid', 'friends', 'best friends', 'memories'], {
    kicker: 'Best weekend ever', head: 'The Gang Is Back Together', items: ['the beach', 'midnight snacks', 'sunset crew'], labels: { photos: 'beach,food,nature' } }),
  igp('ig4m-scatter-trip4', 'm4Scatter', 'paper', 'playfair-lato', 'Four polaroids trip collage', ['travel'], ['4 photos', 'polaroid', 'vacation', 'travel memories'], {
    kicker: 'Postcards to myself', head: 'Italy, Slowly', items: ['day 1', 'gelato o\'clock', 'old town', 'last sunset'], labels: { photos: 'city,food,travel,beach', n: '4' } }),
  st('st4m-scatter-two', 'm4Scatter', 'lavender', 'cormorant-vibes', 'Two polaroids story', ['love', 'lifestyle'], ['2 photos', 'polaroid', 'couple', 'anniversary', 'us'], {
    head: 'You & Me', sub: 'Two years of tiny adventures', items: ['first trip', 'still us'], labels: { photos: 'none', n: '2', script: '1' } }),
  fbp('fb4m-scatter-garden', 'm4Scatter', 'mint', 'poppins-dmsans', 'Polaroid garden party collage', ['celebration', 'nature'], ['3 photos', 'polaroid', 'garden party', 'summer'], {
    kicker: 'Garden party', head: 'Thanks for Coming!', items: ['the table', 'the flowers', 'the cake'], labels: { photos: 'food,flowers,bakery' } }),
  // film strip
  ig('ig4m-film-holiday', 'm4Film', 'paper', 'alfa-worksans', 'Film strip holiday collage', ['travel', 'retro'], ['3 photos', 'film strip', 'retro', 'holiday memories'], {
    kicker: 'Shot on memories', head: 'Holiday Reel', date: 'Summer 2026', labels: { photos: 'beach,city,food', tag: 'Frames 01 – 03' } }),
  igp('ig4m-film-wedding', 'm4Film', 'ivory', 'cinzel-garamond', 'Film strip wedding collage', ['love', 'retro'], ['3 photos', 'film strip', 'wedding', 'vintage'], {
    kicker: 'Our wedding', head: 'Frames From Our Day', sub: 'Every laugh, every dance, every toast.', date: '14 · 09 · 2026', labels: { photos: 'wedding,flowers,wedding' } }),
  st('st4m-film-night', 'm4Film', 'midnight', 'bebas-inter', 'Film strip night out story', ['music', 'retro'], ['4 photos', 'film strip', 'night out', 'party'], {
    kicker: 'Night out', head: 'Saturday Reel', date: 'Downtown', labels: { photos: 'night,music,city,festival' } }),
  fbp('fb4m-film-nature', 'm4Film', 'forest', 'oswald-sourcesans', 'Film strip camping collage', ['nature', 'travel'], ['3 photos', 'film strip', 'camping', 'outdoors'], {
    kicker: 'Camping trip', head: 'Two Nights Under Pines', sub: 'No signal, plenty of stars.', labels: { photos: 'nature,mountain,nature' } }),
  // bubbles
  ig('ig4m-bubbles-flowers', 'm4Bubbles', 'blush', 'cormorant-vibes', 'Circle photo collage flowers', ['nature', 'lifestyle'], ['3 photos', 'circle frames', 'flowers', 'spring'], {
    kicker: 'Spring diary', head: 'Everything Is Blooming', sub: 'Picked from the market and the garden.', labels: { photos: 'flowers' } }),
  fb('fb4m-bubbles-coffee', 'm4Bubbles', 'terracotta', 'dmserif-dmsans', 'Circle photo collage coffee', ['food', 'lifestyle'], ['3 photos', 'circle frames', 'coffee', 'cafe hopping'], {
    kicker: 'Café hopping', head: 'Three Cafés, One Afternoon', labels: { photos: 'coffee,bakery,coffee' } }),
  st('st4m-bubbles-kids', 'm4Bubbles', 'sky', 'fredoka-nunito', 'Circle photo story for kids', ['kids'], ['3 photos', 'circle frames', 'first day of school', 'kids'], {
    kicker: 'Proud parents', head: 'First Day of School!', sub: 'Backpack on, ready to go.', date: 'September 2026', labels: { photos: 'none' } }),
  pin('pin4m-bubbles-travel', 'm4Bubbles', 'ocean', 'jakarta-jakarta', 'Circle photo travel pin', ['travel'], ['3 photos', 'circle frames', 'island trip', 'beach'], {
    kicker: 'Island hopping', head: 'Blue Water Days', sub: 'Three islands in five days.', labels: { photos: 'beach' } }),
  // scrapbook
  ig('ig4m-scrap-travel', 'm4Scrap', 'paper', 'playfair-lato', 'Scrapbook travel collage', ['travel', 'retro'], ['3 photos', 'scrapbook', 'travel journal', 'kraft paper'], {
    kicker: 'Travel journal', head: 'Lost in the Old Town', sub: 'Cobblestones, coffee and nowhere to be.', labels: { photos: 'city,coffee,travel', cf: 'caveat' } }),
  igp('ig4m-scrap-baby', 'm4Scrap', 'paper', 'cormorant-vibes', 'Scrapbook baby memories collage', ['kids', 'love'], ['3 photos', 'scrapbook', 'baby memories', 'first year'], {
    kicker: 'Baby book', head: 'Our First Year', sub: 'First smile, first steps, first birthday.', labels: { photos: 'none', script: '1' } }),
  st('st4m-scrap-summer', 'm4Scrap', 'paper', 'fredoka-nunito', 'Scrapbook summer story', ['lifestyle'], ['3 photos', 'scrapbook', 'summer', 'memories'], {
    kicker: 'Summer scrapbook', head: 'Days I Want to Keep', sub: 'Ice lollies, long evenings, salty hair.', labels: { photos: 'beach,food,nature' } }),
  fbp('fb4m-scrap-recipe', 'm4Scrap', 'paper', 'dmserif-dmsans', 'Scrapbook family recipe collage', ['food', 'kids'], ['3 photos', 'scrapbook', 'family recipe', 'grandma'], {
    kicker: 'Family recipe', head: 'Grandma\'s Sunday Bread', sub: 'Baked together, three generations.', labels: { photos: 'bakery,food,bakery' } }),
  // arches
  ig('ig4m-arches-minimal', 'm4Arches', 'stone', 'cormorant-vibes', 'Arch frames minimal collage', ['minimal', 'lifestyle'], ['3 photos', 'arch frames', 'aesthetic', 'neutral'], {
    kicker: 'Slow living', head: 'Little Things Lately', sub: 'Morning light, fresh flowers, quiet corners.', labels: { photos: 'interior,flowers,coffee' } }),
  fbp('fb4m-arches-wedding', 'm4Arches', 'ivory', 'cinzel-garamond', 'Arch frames wedding collage', ['love', 'elegant'], ['3 photos', 'arch frames', 'wedding', 'elegant'], {
    kicker: 'The wedding of', head: 'Clara & Theo', sub: 'A day we will never forget', labels: { photos: 'wedding,flowers,wedding' } }),
  st('st4m-arches-travel', 'm4Arches', 'terracotta', 'dmserif-dmsans', 'Arch frames travel story', ['travel'], ['3 photos', 'arch frames', 'travel', 'mediterranean'], {
    kicker: 'Postcard mood', head: 'Sun-Baked Streets', sub: 'A week of whitewashed walls and blue doors', labels: { photos: 'city,travel,beach' } }),
  pin('pin4m-arches-home', 'm4Arches', 'mint', 'playfair-lato', 'Arch frames home inspiration pin', ['lifestyle', 'real-estate'], ['3 photos', 'arch frames', 'home inspo', 'interior ideas'], {
    kicker: 'Home inspo', head: 'Soft Green Rooms', sub: 'Three corners we love this season', labels: { photos: 'interior,plants,homes' } }),
  // diagonal split
  ig('ig4m-split-vs', 'm4Split', 'crimson', 'anton-roboto', 'Diagonal split two-photo collage', ['travel', 'bold'], ['2 photos', 'diagonal', 'split', 'mountains vs beach'], {
    kicker: 'Pick one', head: 'Mountains or Beach?', labels: { photos: 'mountain,beach' } }),
  fb('fb4m-split-day', 'm4Split', 'midnight', 'bebas-inter', 'Day and night split collage', ['travel', 'bold'], ['2 photos', 'diagonal', 'day and night', 'city'], {
    kicker: 'Same city', head: 'Day / Night', place: 'Harbour district', labels: { photos: 'city,night' } }),
  st('st4m-split-grad', 'm4Split', 'royal', 'montserrat-opensans', 'Diagonal split graduation story', ['education', 'celebration'], ['2 photos', 'diagonal', 'graduation', 'class of 2026'], {
    kicker: 'Class of 2026', head: 'We Did It!', date: 'Graduation day', labels: { photos: 'school,none' } }),
  fbp('fb4m-split-food', 'm4Split', 'sunshine', 'alfa-worksans', 'Sweet and savoury split collage', ['food', 'bold'], ['2 photos', 'diagonal', 'food', 'sweet or savoury'], {
    kicker: 'Sunday plans', head: 'Sweet or Savoury?', labels: { photos: 'bakery,food' } }),
  // photo booth
  ig('ig4m-booth-party', 'm4Booth', 'candy', 'fredoka-nunito', 'Photo booth strip collage', ['celebration', 'lifestyle'], ['3 photos', 'photo booth', 'party', 'fun'], {
    kicker: 'Photo booth', head: 'Silly Faces Only', sub: 'From last night\'s party — tag yourselves!', labels: { photos: 'festival,night,music', strip: 'Mia\'s 30th' } }),
  igp('ig4m-booth-couple', 'm4Booth', 'blush', 'cormorant-vibes', 'Photo booth couple collage', ['love'], ['3 photos', 'photo booth', 'couple', 'date night'], {
    head: 'Date Night', sub: 'Three tries, zero serious photos.', date: '14 February', labels: { photos: 'none', strip: 'us · 2026', script: '1' } }),
  st('st4m-booth-friends', 'm4Booth', 'lime', 'bebas-inter', 'Photo booth friends story', ['celebration'], ['4 photos', 'photo booth', 'friends', 'night out'], {
    kicker: 'Booth break', head: 'Best Friends, Bad Poses', labels: { photos: 'night,none,festival,none', strip: 'girls night' } }),
  fb('fb4m-booth-grad', 'm4Booth', 'royal', 'poppins-dmsans', 'Photo booth graduation collage', ['education', 'celebration'], ['3 photos', 'photo booth', 'graduation', 'prom'], {
    kicker: 'Prom night', head: 'The Last Dance', sub: 'Class of 2026 — see you on the other side.', labels: { photos: 'none', strip: 'prom 2026' } }),
  // feature
  igp('ig4m-feature-trip', 'm4Feature', 'ivory', 'dmserif-dmsans', 'Magazine-style travel collage', ['travel', 'elegant'], ['3 photos', 'magazine style', 'editorial', 'travel story'], {
    kicker: 'Travel notes', head: 'A Long Weekend by the Lake', sub: 'Slow mornings, cold swims and the best pastries we ever had.', labels: { photos: 'nature,coffee,bakery', issue: 'Issue 04' } }),
  fb('fb4m-feature-garden', 'm4Feature', 'forest', 'playfair-lato', 'Magazine-style garden collage', ['nature', 'lifestyle'], ['3 photos', 'magazine style', 'garden', 'allotment'], {
    kicker: 'Allotment diary', head: 'The First Harvest', sub: 'Tomatoes, beans and far too many courgettes.', labels: { photos: 'produce,plants,flowers' } }),
  st('st4m-feature-city', 'm4Feature', 'slate', 'grotesk-plex', 'Magazine-style city guide story', ['travel'], ['3 photos', 'magazine style', 'city guide', 'weekend'], {
    kicker: '48 hours in', head: 'The Old Harbour City', sub: 'Where we ate, walked and watched the sunset.', labels: { photos: 'city,food,night', issue: 'City guide' } }),
  pin('pin4m-feature-home', 'm4Feature', 'stone', 'cormorant-vibes', 'Magazine-style home tour pin', ['lifestyle', 'real-estate'], ['3 photos', 'magazine style', 'home tour', 'interior'], {
    kicker: 'Home tour', head: 'A Calm Little Flat', sub: 'Thrifted pieces, linen and lots of plants.', labels: { photos: 'interior,plants,homes' } }),
  // heart
  ig('ig4m-heart-anniv', 'm4Heart', 'blush', 'cormorant-vibes', 'Heart photo collage anniversary', ['love', 'celebration'], ['3 photos', 'heart frame', 'anniversary', 'couple'], {
    head: 'Happy Anniversary', sub: 'Five years, one heart', labels: { photos: 'flowers,wedding,flowers', script: '1' } }),
  igp('ig4m-heart-mom', 'm4Heart', 'lavender', 'playfair-lato', 'Heart collage for mom', ['love', 'kids'], ['3 photos', 'heart frame', 'mom', 'family love'], {
    kicker: 'For the best mum', head: 'Love You, Mum', labels: { photos: 'none,flowers,none' } }),
  st('st4m-heart-bff', 'm4Heart', 'candy', 'fredoka-nunito', 'Heart collage best friends story', ['love', 'lifestyle'], ['3 photos', 'heart frame', 'best friends', 'friendship'], {
    kicker: 'Friendship day', head: 'My Forever Person', sub: 'Since kindergarten.', labels: { photos: 'none' } }),
  fb('fb4m-heart-wedding', 'm4Heart', 'ivory', 'cinzel-garamond', 'Heart collage wedding thank you', ['love', 'elegant'], ['3 photos', 'heart frame', 'wedding', 'thank you'], {
    kicker: 'Thank you for celebrating', head: 'Ava & Leo', date: '20 · 06 · 2026', labels: { photos: 'wedding,flowers,wedding' } }),
  // postcard
  ig('ig4m-postcard-coast', 'm4Postcard', 'ocean', 'jakarta-jakarta', 'Postcard travel collage coast', ['travel', 'retro'], ['2 photos', 'postcard', 'greetings from', 'beach holiday'], {
    head: 'Seaview Bay', sub: 'Wish you were here — the water is perfect!', date: 'August 2026', labels: { photos: 'beach,flowers', pm: 'Seaview · 2026', sf: 'pacifico' } }),
  igp('ig4m-postcard-mountain', 'm4Postcard', 'forest', 'oswald-sourcesans', 'Postcard mountain collage', ['travel', 'nature'], ['2 photos', 'postcard', 'greetings from', 'alps'], {
    head: 'The Alps', sub: 'Fresh air, big views and very tired legs.', date: 'Winter 2026', labels: { photos: 'mountain,nature', pm: 'Alpine post', sf: 'yellowtail' } }),
  st('st4m-postcard-city', 'm4Postcard', 'paper', 'alfa-worksans', 'Postcard city story', ['travel', 'retro'], ['2 photos', 'postcard', 'greetings from', 'city break'], {
    head: 'Lisbon', sub: 'Trams, tiles and custard tarts.', date: 'Spring 2026', labels: { photos: 'city,bakery', pm: 'Par avion', sf: 'kaushan-script' } }),
  pin('pin4m-postcard-lake', 'm4Postcard', 'sky', 'playfair-lato', 'Postcard lake trip pin', ['travel', 'nature'], ['2 photos', 'postcard', 'greetings from', 'lake'], {
    kicker: 'Love from', head: 'Lake Weekend', sub: 'Paddle boards, picnics and a lot of sunscreen.', date: 'July 2026', labels: { photos: 'nature,food', pm: 'Lakeside', sf: 'satisfy' } }),
];
