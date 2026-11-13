/** W5-S bookmarks (2 × 6 in) and book covers (6 × 9 in). All quotes are our own; titles and authors are fictional. */
import type { Entry } from '../catalog.ts';
import { mk, F_BM, F_BK } from './w5s-tags.ts';

const bm = mk('bookmark', F_BM, 'bookmark', ['reading', 'books']);
const bk = mk('book-cover', F_BK, 'book-cover', ['book', 'self publishing']);

export const W5S_BM: Entry[] = [
  // ---- 1. tassel
  bm('bm5s-tas-classic', 's5BmTassel', 'ivory', 'cinzel-garamond', 'Gold Tassel Classic Quote Bookmark', ['elegant', 'education'], ['tassel', 'gold', 'classic', 'literary quote', 'vintage'], {
    quote: 'Every good story leaves a light on in you.', author: 'Library motto', brand: 'Maple Street Library' }),
  bm('bm5s-tas-wedding', 's5BmTassel', 'blush', 'cormorant-vibes', 'Wedding Favour Tassel Bookmark', ['love', 'elegant'], ['wedding favor', 'guest gift', 'pink', 'tassel', 'keepsake'], {
    quote: 'Our favourite chapter begins today.', author: 'Ella & Noah · 7 June 2027', brand: 'Thank you for celebrating with us' }),
  bm('bm5s-tas-emerald', 's5BmTassel', 'emerald', 'playfair-lato', 'Emerald Tassel Book Club Bookmark', ['education', 'elegant'], ['book club', 'green', 'gold', 'tassel', 'readers'], {
    quote: 'Read slowly. The best lines are worth a second visit.', author: 'Page Turners Book Club', brand: 'pageturners.example', labels: { tassel: '#d6b25e' } }),
  bm('bm5s-tas-memorial', 's5BmTassel', 'stone', 'cinzel-garamond', 'Memorial Keepsake Tassel Bookmark', ['memorial', 'elegant'], ['memorial bookmark', 'funeral keepsake', 'remembrance', 'grey', 'tribute'], {
    quote: 'She loved books, long walks and every one of us.', author: 'Ruth Alder · 1941 – 2026', brand: 'Forever in our hearts' }),
  bm('bm5s-tas-teacher', 's5BmTassel', 'sky', 'playfair-lato', 'Teacher Gift Tassel Bookmark', ['education', 'celebration'], ['teacher gift', 'thank you teacher', 'blue', 'tassel', 'end of year'], {
    quote: 'Thank you for opening so many books, and so many doors.', author: 'From Class 2B', brand: 'Willow Park Primary · 2027' }),
  // ---- 2. moon
  bm('bm5s-moon-night', 's5BmMoon', 'midnight', 'playfair-lato', 'Moon Phases Night Reading Bookmark', ['nature', 'minimal'], ['moon phases', 'night', 'stars', 'celestial', 'navy'], {
    quote: 'One more chapter, then the moon can have the night.', author: 'For night readers', brand: 'Stillpoint Books' }),
  bm('bm5s-moon-dusk', 's5BmMoon', 'dusk', 'cormorant-vibes', 'Dusk Moon Phases Bookmark', ['nature', 'elegant'], ['moon', 'twilight', 'purple', 'dreamy', 'poetry'], {
    quote: 'Read by lamplight, dream by moonlight.', author: 'A little reminder', brand: 'Lantern Lane Books' }),
  bm('bm5s-moon-royal', 's5BmMoon', 'royal', 'jakarta-jakarta', 'Royal Purple Moon Bookmark', ['science', 'education'], ['astronomy', 'moon phases', 'science club', 'purple', 'stargazing'], {
    quote: 'Waxing, waning, always worth looking up.', author: 'Backyard Stargazers Club', brand: 'Club night every new moon' }),
  bm('bm5s-moon-forest', 's5BmMoon', 'forest', 'dmserif-dmsans', 'Forest Night Moon Bookmark', ['nature', 'minimal'], ['forest', 'moon', 'green', 'calm', 'bedtime reading'], {
    quote: 'Quiet pages for quiet nights.', author: 'Hollow Pine Bookshop', brand: 'hollowpine.example', labels: { moon: '#f2e6c4' } }),
  // ---- 3. stack
  bm('bm5s-stack-tbr', 's5BmStack', 'paper', 'poppins-dmsans', 'To Be Read Book Stack Bookmark', ['education', 'lifestyle'], ['tbr list', 'reading list', 'book stack', 'checklist', 'colorful'], {
    head: 'To be read', sub: 'My next adventures' }),
  bm('bm5s-stack-kids', 's5BmStack', 'sunshine', 'fredoka-nunito', 'Kids Reading Log Stack Bookmark', ['kids', 'education'], ['reading log', 'kids books', 'yellow', 'summer reading', 'checklist'], {
    head: 'Books I read!', sub: 'Summer reading club', labels: { df: 'luckiest-guy', lines: '7' } }),
  bm('bm5s-stack-mint', 's5BmStack', 'mint', 'dmserif-dmsans', 'Mint Book Club Reading List Bookmark', ['education', 'minimal'], ['book club list', 'mint', 'reading list', 'monthly picks', 'library'], {
    head: 'This year\'s picks', sub: 'Lakeside Library Book Club', labels: { df: 'dm-serif-display' } }),
  bm('bm5s-stack-coral', 's5BmStack', 'coral', 'alfa-worksans', 'Coral Bookshop Wishlist Bookmark', ['ecommerce', 'lifestyle'], ['wishlist', 'bookshop', 'coral', 'gift idea', 'book lover'], {
    head: 'Wish list', sub: 'Pages & Co. · 9 Canal Street', labels: { df: 'alfa-slab-one' } }),
  // ---- 4. plant
  bm('bm5s-plant-grow', 's5BmPlant', 'mint', 'playfair-lato', 'Growing Plant Quote Bookmark', ['nature', 'motivation'], ['plant', 'growth', 'green', 'botanical', 'inspirational'], {
    quote: 'Reading is how the mind grows new leaves.', author: 'Greenhouse Books', brand: 'greenhouse.example' }),
  bm('bm5s-plant-paper', 's5BmPlant', 'paper', 'dmserif-dmsans', 'Potted Plant Cozy Reading Bookmark', ['lifestyle', 'nature'], ['cozy', 'houseplant', 'cream', 'cottagecore', 'reading nook'], {
    quote: 'A cup of tea, a quiet corner, a very good book.', author: 'Simple joys', brand: 'Willow Tea & Books' }),
  bm('bm5s-plant-terra', 's5BmPlant', 'terracotta', 'alfa-worksans', 'Terracotta Pot Plant Bookmark', ['nature', 'retro'], ['terracotta', 'plant pot', 'earthy', 'boho', 'gardening books'], {
    quote: 'Water your plants. Read your books. Repeat.', author: 'Weekend plan', brand: 'Fern & Field' }),
  bm('bm5s-plant-school', 's5BmPlant', 'sky', 'fredoka-nunito', 'School Library Plant Bookmark', ['education', 'kids'], ['school library', 'kids', 'blue', 'growth mindset', 'classroom gift'], {
    quote: 'Every book you read helps you grow!', author: 'Hillside Primary Library', brand: 'Return books on Fridays' }),
  // ---- 5. mountain
  bm('bm5s-mtn-adventure', 's5BmMountain', 'sky', 'bebas-inter', 'Mountain Adventure Reading Bookmark', ['travel', 'nature'], ['mountains', 'adventure', 'blue', 'outdoors', 'travel books'], {
    quote: 'Some journeys start on page one.', author: 'Trailhead Books', brand: 'trailhead.example' }),
  bm('bm5s-mtn-sunset', 's5BmMountain', 'coral', 'oswald-sourcesans', 'Sunset Peaks Bookmark', ['travel', 'motivation'], ['sunset', 'peaks', 'coral', 'wanderlust', 'scenic'], {
    quote: 'Climb one more page.', author: 'Summit Reading Challenge', brand: 'Riverton Libraries' }),
  bm('bm5s-mtn-lav', 's5BmMountain', 'lavender', 'playfair-lato', 'Lavender Mountains Poetry Bookmark', ['nature', 'elegant'], ['poetry', 'lavender', 'mountains', 'dreamy', 'calm'], {
    quote: 'Far hills, slow words, a long breath.', author: 'Poetry month', brand: 'Lantern Lane Books' }),
  bm('bm5s-mtn-forest', 's5BmMountain', 'forest', 'oswald-sourcesans', 'Forest Ridge Camp Bookmark', ['nature', 'kids'], ['camping', 'forest', 'green', 'summer camp', 'scouts'], {
    quote: 'Pack light. Bring a book.', author: 'Pinewood Camp', brand: 'Summer 2027' }),
  // ---- 6. bingo checklist
  bm('bm5s-bingo-genre', 's5BmBingo', 'paper', 'grotesk-plex', 'Reading Challenge Checklist Bookmark', ['education', 'lifestyle'], ['reading challenge', 'genre challenge', 'checklist', 'book goals', 'tracker'], {
    kicker: '2027 challenge', head: 'Read around the shelf', items: ['A mystery', 'A classic', 'Poetry', 'Non-fiction', 'Set abroad', 'A memoir', 'Graphic novel'], brand: 'pageturners.example', labels: { done: '0,3' } }),
  bm('bm5s-bingo-kids', 's5BmBingo', 'candy', 'fredoka-nunito', 'Kids Reading Challenge Bookmark', ['kids', 'education'], ['kids challenge', 'reading goals', 'pink', 'stickers', 'school'], {
    kicker: 'Can you read...', head: 'Book Quest!', items: ['A funny book', 'An animal story', 'A fact book', 'A poem', 'A comic', 'A book in bed'], brand: 'Willow Park School Library', labels: { df: 'luckiest-guy', done: '1' } }),
  bm('bm5s-bingo-summer', 's5BmBingo', 'ocean', 'oswald-sourcesans', 'Summer Reading Goals Bookmark', ['education', 'travel'], ['summer reading', 'beach reads', 'teal', 'goal tracker', 'holiday'], {
    kicker: 'Summer 2027', head: 'Beach reads', items: ['On a beach', 'On a train', 'Under a tree', 'In a café', 'After midnight', 'Out loud'], brand: 'Saltwater Library', labels: { done: '2,4' } }),
  bm('bm5s-bingo-cozy', 's5BmBingo', 'terracotta', 'dmserif-dmsans', 'Cozy Winter Reading List Bookmark', ['lifestyle', 'retro'], ['winter reading', 'cozy', 'earthy', 'reading list', 'hygge'], {
    kicker: 'Winter list', head: 'Blanket reads', items: ['A long saga', 'A ghost story', 'A cookbook', 'A reread', 'A gift book'], brand: 'Willow Tea & Books' }),
  // ---- 7. stripes
  bm('bm5s-stripe-retro', 's5BmStripes', 'paper', 'bebas-inter', 'Retro Rainbow Stripes Bookmark', ['retro', 'bold'], ['70s', 'retro stripes', 'rainbow', 'groovy', 'vintage'], {
    quote: 'Stay groovy, keep reading.', author: 'Since 1974', sub: 'Thank you for shopping small.', brand: 'Groove Street Books' }),
  bm('bm5s-stripe-pride', 's5BmStripes', 'candy', 'fredoka-nunito', 'Colourful Stripes Library Bookmark', ['bold', 'education'], ['colorful', 'library', 'stripes', 'fun', 'readers'], {
    quote: 'Read what you love.', author: 'Lakeside Library', sub: 'Open late Thursdays. Free Wi-Fi and tea.', brand: 'lakesidelibrary.example' }),
  bm('bm5s-stripe-dusk', 's5BmStripes', 'dusk', 'oswald-sourcesans', 'Sunset Stripes Bookmark', ['retro', 'music'], ['sunset stripes', 'purple', 'orange', 'record shop', 'retro'], {
    quote: 'Side A: read. Side B: repeat.', author: 'Kite Records & Books', sub: 'Vinyl, books and coffee on Canal Street.', brand: 'kite.example' }),
  bm('bm5s-stripe-mint', 's5BmStripes', 'mint', 'jakarta-jakarta', 'Fresh Mint Stripes Bookmark', ['minimal', 'lifestyle'], ['mint', 'stripes', 'fresh', 'simple', 'gift'], {
    quote: 'Small pages, big worlds.', author: 'Pocket Press', sub: 'Little books for long journeys.', brand: 'pocketpress.example' }),
  bm('bm5s-stripe-crimson', 's5BmStripes', 'crimson', 'anton-roboto', 'Bold Red Stripes Bookmark', ['bold', 'retro'], ['red', 'bold stripes', 'book fair', 'event giveaway', 'promo'], {
    quote: 'Books are the best souvenirs.', author: 'Riverton Book Fair', sub: 'See you again next spring!', brand: 'riverton-bookfair.example' }),
];

export const W5S_BK: Entry[] = [
  // ---- thriller
  bk('bk5s-thr-ferry', 's5BkThriller', 'crimson', 'anton-roboto', 'Thriller Novel Book Cover', ['bold', 'news'], ['thriller', 'crime novel', 'suspense', 'dark', 'red'], {
    head: 'No Way Back', author: 'Jonah Wilde', quote: '"Pulse-racing from the first page." Riverton Review', kicker: 'A Detective Mara Lind novel', brand: 'Darkroom Press' }),
  bk('bk5s-thr-cold', 's5BkThriller', 'ocean', 'bebas-inter', 'Cold Case Crime Book Cover', ['bold', 'minimal'], ['crime fiction', 'cold case', 'detective', 'teal', 'noir'], {
    head: 'The Cold Hour', author: 'Hanna Voss', quote: 'Twenty years ago a lighthouse went dark. Now it is lit again.', kicker: 'Book two of the Harbour series', brand: 'Northlight Books', labels: { df: 'bebas-neue' } }),
  bk('bk5s-thr-signal', 's5BkThriller', 'lime', 'grotesk-plex', 'Tech Thriller Book Cover', ['technology', 'bold'], ['techno thriller', 'hacker', 'cyber', 'lime', 'suspense'], {
    head: 'Dead Signal', author: 'K. R. Osei', quote: 'One phone call. Forty-eight hours. Nobody can be trusted.', kicker: 'A novel', brand: 'Static Press', labels: { df: 'archivo-black' } }),
  // ---- romance
  bk('bk5s-rom-summer', 's5BkRomance', 'blush', 'cormorant-vibes', 'Romance Novel Floral Book Cover', ['love', 'elegant'], ['romance', 'love story', 'floral', 'pink', 'summer read'], {
    head: 'A Summer in Lemon Grove', sub: 'Two strangers, one villa and a very persistent cat', author: 'Isla Rowan', kicker: 'A love story' }),
  bk('bk5s-rom-letters', 's5BkRomance', 'lavender', 'playfair-lato', 'Historical Romance Book Cover', ['love', 'retro'], ['historical romance', 'letters', 'lavender', 'period drama', 'novel'], {
    head: 'Letters to the Lighthouse', sub: 'A wartime romance told in forty letters', author: 'Clara Hughes', kicker: 'From the author of "Still Waters"', labels: { df: 'pinyon-script' } }),
  bk('bk5s-rom-bakery', 's5BkRomance', 'paper', 'dmserif-dmsans', 'Cozy Romance Book Cover', ['love', 'food'], ['cozy romance', 'small town', 'bakery', 'cream', 'feel good'], {
    head: 'Flour & Forever', sub: 'A small-town bakery, a second chance', author: 'June Arden', kicker: 'Willow Creek, book one', labels: { df: 'great-vibes' } }),
  // ---- fantasy
  bk('bk5s-fan-crown', 's5BkFantasy', 'royal', 'cinzel-garamond', 'Fantasy Castle Moon Book Cover', ['elegant', 'gaming'], ['fantasy', 'epic fantasy', 'castle', 'moon', 'purple'], {
    head: 'The Moonlit Crown', sub: 'The kingdom sleeps. Its heir does not.', author: 'Elara Finch', kicker: 'The Silver Realms · Book I' }),
  bk('bk5s-fan-ember', 's5BkFantasy', 'crimson', 'cinzel-garamond', 'Dark Fantasy Book Cover', ['bold', 'gaming'], ['dark fantasy', 'dragon age', 'red', 'saga', 'adventure'], {
    head: 'Ember of the North', sub: 'Fire remembers every name.', author: 'Rowan Hale', kicker: 'The Ashen Throne · Book II' }),
  bk('bk5s-fan-young', 's5BkFantasy', 'midnight', 'cinzel-garamond', 'Young Adult Fantasy Book Cover', ['kids', 'education'], ['ya fantasy', 'young adult', 'magic school', 'navy', 'night sky'], {
    head: 'The Starlight Academy', sub: 'Magic is easy. Friendship is harder.', author: 'Mira Castell', kicker: 'A Starlight Academy novel' }),
  // ---- sci-fi
  bk('bk5s-sf-ring', 's5BkSciFi', 'dusk', 'grotesk-plex', 'Science Fiction Planet Book Cover', ['science', 'technology'], ['science fiction', 'space opera', 'planet', 'stars', 'sci-fi'], {
    head: 'Beyond Kepler', sub: 'The last colony ship has one message: do not land.', author: 'Theo Grant', kicker: 'The Long Drift · Book I' }),
  bk('bk5s-sf-mars', 's5BkSciFi', 'terracotta', 'grotesk-plex', 'Red Planet Sci-Fi Book Cover', ['science', 'bold'], ['mars', 'sci-fi novel', 'red planet', 'survival', 'space'], {
    head: 'Red Dust', sub: 'Nine settlers. One water source. Zero margin for error.', author: 'Ada Moss', kicker: 'A novel of the near future' }),
  bk('bk5s-sf-ocean', 's5BkSciFi', 'ocean', 'grotesk-plex', 'Ocean World Sci-Fi Book Cover', ['science', 'nature'], ['ocean planet', 'sci-fi', 'teal', 'exploration', 'alien world'], {
    head: 'Tidal', sub: 'A planet made of water remembers everything.', author: 'Kai Mendes', kicker: 'Winner of the Pier Nine Prize' }),
  // ---- mystery
  bk('bk5s-mys-key', 's5BkMystery', 'forest', 'playfair-lato', 'Keyhole Mystery Novel Book Cover', ['elegant', 'retro'], ['mystery', 'whodunit', 'keyhole', 'cozy mystery', 'detective'], {
    head: 'The Key Under Ivy House', sub: 'A Hollis Village mystery', author: 'Margaret Hale', brand: 'Inkwell Mysteries', labels: { photo: 'interior' } }),
  bk('bk5s-mys-night', 's5BkMystery', 'midnight', 'playfair-lato', 'City Noir Mystery Book Cover', ['bold', 'news'], ['noir', 'city mystery', 'night', 'detective story', 'crime'], {
    head: 'Midnight on Canal Street', sub: 'Someone is leaving notes in the jazz club.', author: 'Felix Grant', brand: 'Darkroom Press', labels: { photo: 'night' } }),
  bk('bk5s-mys-garden', 's5BkMystery', 'terracotta', 'dmserif-dmsans', 'Garden Cozy Mystery Book Cover', ['nature', 'retro'], ['cozy mystery', 'garden', 'village', 'earthy', 'amateur sleuth'], {
    head: 'Death Among the Dahlias', sub: 'The flower show judge has vanished.', author: 'Agnes Hart', brand: 'Inkwell Mysteries', labels: { photo: 'flowers' } }),
  // ---- business / self-help
  bk('bk5s-biz-habits', 's5BkBusiness', 'paper', 'grotesk-plex', 'Non-Fiction Business Book Cover', ['business', 'motivation'], ['business book', 'self help', 'productivity', 'non-fiction', 'swiss'], {
    head: 'Seven Small Habits', sub: 'How tiny changes build calm, focused teams', author: 'Ravi Shah', brand: 'Clearwater Press', labels: { big: '7' } }),
  bk('bk5s-biz-money', 's5BkBusiness', 'emerald', 'jakarta-jakarta', 'Personal Finance Book Cover', ['finance', 'education'], ['personal finance', 'money book', 'budgeting', 'green', 'guide'], {
    head: 'The 50/30/20 Life', sub: 'A plain-language guide to budgeting. General education, not financial advice.', author: 'Hugo Barnes', brand: 'Ledgerline Books', labels: { big: '%' } }),
  bk('bk5s-biz-launch', 's5BkBusiness', 'coral', 'poppins-dmsans', 'Startup Guide Book Cover', ['business', 'technology'], ['startup book', 'entrepreneur', 'coral', 'how to', 'small business'], {
    head: 'Launch in 90 Days', sub: 'A field guide for first-time founders', author: 'Nabila Karim', brand: 'Pixelbay Books', labels: { big: '90' } }),
  // ---- kids
  bk('bk5s-kid-house', 's5BkKids', 'sky', 'fredoka-nunito', 'Children\'s Picture Book Cover', ['kids', 'education'], ['picture book', 'children\'s book', 'kids story', 'blue', 'illustrated'], {
    head: 'The Little House on Hill Lane', sub: 'A bedtime story about home', author: 'Poppy Lane', labels: { ill: 'Illustrated by Ade Bello' } }),
  bk('bk5s-kid-rain', 's5BkKids', 'mint', 'fredoka-nunito', 'Rainy Day Kids Book Cover', ['kids', 'nature'], ['kids book', 'rainy day', 'early reader', 'mint', 'nature story'], {
    head: 'Puddles Are for Jumping', sub: 'An early reader for wet-weather adventurers', author: 'Ben Ruiz', labels: { ill: 'Pictures by Mei Lin', df: 'titan-one' } }),
  bk('bk5s-kid-count', 's5BkKids', 'sunshine', 'fredoka-nunito', 'Counting Book Kids Cover', ['kids', 'education'], ['counting book', 'toddler book', 'yellow', 'learning', 'board book'], {
    head: 'Ten Sunny Things', sub: 'A counting book for little hands', author: 'Ivy Moreno', labels: { ill: 'Illustrated by the author', df: 'chewy' } }),
  // ---- cookbook
  bk('bk5s-cook-pasta', 's5BkCookbook', 'terracotta', 'dmserif-dmsans', 'Italian Cookbook Cover', ['food', 'lifestyle'], ['cookbook', 'recipes', 'italian food', 'pasta', 'kitchen'], {
    head: 'Sunday Pasta', kicker: 'Seventy family recipes', sub: 'Slow sauces, fresh shapes and long lunches', author: 'Lucia Rossi', labels: { photo: 'food' } }),
  bk('bk5s-cook-bake', 's5BkCookbook', 'blush', 'playfair-lato', 'Baking Cookbook Cover', ['food', 'celebration'], ['baking book', 'cakes', 'pastry', 'pink', 'dessert recipes'], {
    head: 'The Crumb Club', kicker: 'Bakes for every season', sub: 'Cakes, buns and biscuits from a tiny bakery', author: 'Priya Raman', labels: { photo: 'bakery' } }),
  bk('bk5s-cook-green', 's5BkCookbook', 'mint', 'jakarta-jakarta', 'Plant Based Cookbook Cover', ['food', 'health'], ['vegetarian cookbook', 'plant based', 'healthy recipes', 'green', 'meal prep'], {
    head: 'Green Weeknights', kicker: 'Thirty-minute vegetarian meals', sub: 'Fresh, filling dinners without the fuss', author: 'Holly Ashton', labels: { photo: 'food' } }),
  // ---- memoir
  bk('bk5s-mem-river', 's5BkMemoir', 'ocean', 'dmserif-dmsans', 'Memoir Duotone Photo Book Cover', ['lifestyle', 'travel'], ['memoir', 'biography', 'duotone', 'travel writing', 'life story'], {
    head: 'The River Remembers', sub: 'A memoir of boats, family and leaving home', author: 'Samuel Adeyemi', kicker: 'A memoir', labels: { photo: 'bangladesh' } }),
  bk('bk5s-mem-city', 's5BkMemoir', 'crimson', 'dmserif-dmsans', 'City Memoir Duotone Book Cover', ['lifestyle', 'bold'], ['memoir', 'city life', 'red duotone', 'essays', 'autobiography'], {
    head: 'Night Shifts', sub: 'Ten years in a city that never sleeps', author: 'Grace Whitfield', kicker: 'Essays', labels: { photo: 'city' } }),
  bk('bk5s-mem-peak', 's5BkMemoir', 'slate', 'dmserif-dmsans', 'Adventure Memoir Duotone Book Cover', ['travel', 'fitness'], ['adventure memoir', 'mountaineering', 'duotone', 'grey', 'true story'], {
    head: 'Above the Clouds', sub: 'One climber, eight summits, no shortcuts', author: 'Ingrid Nordvik', kicker: 'A true story', labels: { photo: 'mountain' } }),
  // ---- literary
  bk('bk5s-lit-circle', 's5BkLiterary', 'paper', 'cinzel-garamond', 'Minimal Literary Fiction Book Cover', ['minimal', 'elegant'], ['literary fiction', 'minimal cover', 'abstract', 'novel', 'modern classic'], {
    head: 'The Quiet Season', kicker: 'A novel', author: 'Iris Vale', labels: { shape: 'circle' } }),
  bk('bk5s-lit-arch', 's5BkLiterary', 'terracotta', 'cinzel-garamond', 'Abstract Arch Poetry Book Cover', ['minimal', 'nature'], ['poetry collection', 'poems', 'abstract arch', 'earthy', 'minimal'], {
    head: 'Small Hours', kicker: 'Poems', author: 'Noor Hale', labels: { shape: 'arch' } }),
  bk('bk5s-lit-bars', 's5BkLiterary', 'sky', 'cinzel-garamond', 'Abstract Bars Short Stories Book Cover', ['minimal', 'retro'], ['short stories', 'anthology', 'abstract', 'blue', 'mid century'], {
    head: 'Rooms with Weather', kicker: 'Stories', author: 'Otto Brandt', labels: { shape: 'bars' } }),
];
