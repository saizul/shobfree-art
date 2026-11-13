/** W5-A reels: beauty, lookbooks, menu boards, music releases, giveaways, behind the scenes. Fictional brands and artists. */
import type { Entry } from '../catalog.ts';
import { reel as r } from './w5a-tags.ts';

export const W5A_STYLE: Entry[] = [
  /* ---------- beauty glow ---------- */
  r('rl5a-glow-serum', 'r5Glow', 'blush', 'playfair-lato', 'Glow Serum Beauty Reel', ['beauty'], ['skincare', 'beauty product', 'serum', 'product benefits', 'cosmetics ad'], {
    kicker: 'Softleaf Skin', head: 'Your glow, bottled', items: ['Vitamin C', 'Fragrance free', 'Vegan', 'Daily use'], price: '$34 · 30 ml', cta: 'Shop the glow' }),
  r('rl5a-glow-lip', 'r5Glow', 'candy', 'dmserif-dmsans', 'Lip Balm Beauty Reel', ['beauty', 'ecommerce'], ['lip balm', 'makeup', 'beauty product', 'new shade', 'cosmetics'], {
    kicker: 'New shade', head: 'Berry kiss balm', items: ['Shea butter', 'Tinted', 'SPF 15', 'All-day'], price: '$12', cta: 'Pick your shade', labels: { hf: 'dmIt', photo: 'flowers' } }),
  r('rl5a-glow-hair', 'r5Glow', 'lavender', 'cormorant-vibes', 'Hair Oil Beauty Reel', ['beauty'], ['hair care', 'hair oil', 'beauty product', 'shine', 'salon'], {
    kicker: 'Lumen Hair Studio', head: 'Silk hair ritual', items: ['Argan oil', 'Frizz control', 'Heat shield', 'Light feel'], price: '$22 · 50 ml', cta: 'Book & shop', labels: { hf: 'garIt', photo: 'beauty' } }),
  r('rl5a-glow-spf', 'r5Glow', 'sunshine', 'jakarta-jakarta', 'Sunscreen Beauty Reel', ['beauty', 'health'], ['sunscreen', 'spf', 'skincare', 'summer skin', 'beauty product'], {
    kicker: 'Summer essential', head: 'Sheer daily SPF 50', items: ['No white cast', 'Water resistant', 'Reef aware', 'Light'], price: '$19', cta: 'Protect your skin', labels: { hf: 'jakarta', photo: 'beach' } }),
  r('rl5a-glow-spa', 'r5Glow', 'mint', 'cormorant-vibes', 'Spa Day Beauty Reel', ['beauty', 'health'], ['spa', 'facial', 'self care', 'wellness', 'beauty treatment'], {
    kicker: 'Stillwater Spa', head: 'A facial that feels like a holiday', items: ['60 minutes', 'Hot towels', 'Herbal tea', 'Take-home kit'], price: 'From $65', cta: 'Book a facial', labels: { photo: 'flowers', hf: 'garIt' } }),

  /* ---------- lookbook strips ---------- */
  r('rl5a-strips-spring', 'r5Strips', 'paper', 'playfair-lato', 'Spring Lookbook Reel', ['fashion'], ['lookbook', 'new collection', 'outfit ideas', 'fashion brand', 'spring'], {
    kicker: 'Maison Ella', head: 'Spring 27', sub: 'Light layers, soft colours and shoes you can walk in', cta: 'Shop the collection', brand: '@maison.ella' }),
  r('rl5a-strips-street', 'r5Strips', 'mono', 'anton-roboto', 'Streetwear Drop Lookbook Reel', ['fashion'], ['streetwear', 'lookbook', 'drop', 'urban style', 'new collection'], {
    kicker: 'Northlane Supply', head: 'CITY KIT', sub: 'Heavy cotton, relaxed fits, built for everyday', cta: 'Shop now', brand: '@northlane.supply', labels: { hf: 'anton', photos: 'city,shoes,fashion' } }),
  r('rl5a-strips-home', 'r5Strips', 'stone', 'dmserif-dmsans', 'Home Collection Lookbook Reel', ['lifestyle', 'real-estate'], ['interior lookbook', 'home decor', 'collection', 'styling', 'furniture'], {
    kicker: 'Linden Home', head: 'Quiet rooms', sub: 'Oak, linen and clay for slow evenings', cta: 'Explore the rooms', brand: 'lindenhome.example', labels: { photos: 'interior,rooms,plants', hf: 'dmIt' } }),
  r('rl5a-strips-wedding', 'r5Strips', 'ivory', 'cormorant-vibes', 'Wedding Inspiration Lookbook Reel', ['love', 'celebration'], ['wedding inspiration', 'mood board', 'bridal', 'florals', 'lookbook'], {
    kicker: 'Ever After Planning', head: 'Garden vows', sub: 'Soft florals, candlelight and long tables', cta: 'Plan with us', brand: '@everafterplanning', labels: { photos: 'flowers,wedding,flowers', hf: 'garIt' } }),
  r('rl5a-strips-travel', 'r5Strips', 'ocean', 'bebas-inter', 'Travel Mood Lookbook Reel', ['travel'], ['travel mood', 'destination', 'trip inspiration', 'lookbook', 'wanderlust'], {
    kicker: 'Next stop', head: 'COAST & CITY', sub: 'Our favourite places for a long weekend', cta: 'Read the guide', brand: '@slowroads', labels: { photos: 'beach,city,mountain', hf: 'bebas' } }),

  /* ---------- chalk menu board ---------- */
  r('rl5a-board-cafe', 'r5Board', 'coral', 'poppins-dmsans', 'Cafe Chalkboard Menu Reel', ['food'], ['menu board', 'chalkboard menu', 'cafe menu', 'daily specials', 'coffee shop'], {
    kicker: 'Kettle & Kiln', head: "Today's menu", items: ['Flat white|$4|double shot, steamed milk', 'Maple oat latte|$5.50|autumn special', 'Banana bread|$3.50|toasted with butter', 'Avo toast|$9|sourdough, chilli, lime'], note: 'Soup of the day!', time: 'Open 7 AM – 4 PM' }),
  r('rl5a-board-pizza', 'r5Board', 'crimson', 'poppins-dmsans', 'Pizza Night Chalkboard Reel', ['food'], ['menu board', 'pizza', 'restaurant specials', 'chalkboard', 'dinner'], {
    kicker: 'Forno Luna', head: 'Pizza night', items: ['Margherita|$11|tomato, mozzarella, basil', 'Funghi|$13|mushrooms, thyme, garlic', 'Diavola|$14|spicy salami, honey', 'Tiramisu|$6|house made'], note: '2 for 1 Tuesdays', time: 'Tue–Sun · 5 PM – 10 PM', labels: { board: '#1f1d1b' } }),
  r('rl5a-board-bar', 'r5Board', 'dusk', 'poppins-dmsans', 'Juice Bar Chalkboard Reel', ['food', 'health'], ['menu board', 'juice bar', 'smoothies', 'healthy drinks', 'chalkboard'], {
    kicker: 'Press & Pour', head: 'Fresh pressed', items: ['Green machine|$7|kale, apple, ginger', 'Sunrise|$6.50|orange, carrot, turmeric', 'Berry boost|$7|berries, banana, oat milk', 'Coconut water|$4|straight from the shell'], note: 'Add protein +$1', time: 'Every day 8 AM – 6 PM', labels: { board: '#203a3a' } }),
  r('rl5a-board-bakery', 'r5Board', 'terracotta', 'poppins-dmsans', 'Bakery Chalkboard Menu Reel', ['food'], ['menu board', 'bakery', 'pastries', 'chalkboard', 'fresh bread'], {
    kicker: 'Crumb & Co', head: 'Fresh this morning', items: ['Sourdough loaf|$6', 'Butter croissant|$3', 'Cardamom bun|$4', 'Lemon tart|$5', 'Rye seed bread|$6.50'], note: 'Back at 2 PM', time: 'Order ahead for Saturdays' }),
  r('rl5a-board-tacos', 'r5Board', 'sunshine', 'poppins-dmsans', 'Taco Truck Chalkboard Reel', ['food'], ['food truck', 'tacos', 'street food', 'menu board', 'chalkboard'], {
    kicker: 'Tacos Luna truck', head: 'Taco Tuesday', items: ['Carnitas|$3.50|slow pork, salsa verde', 'Baja fish|$4|crispy cod, slaw', 'Mushroom|$3.50|chipotle, pickled onion', 'Churros|$4|cinnamon sugar'], note: '3 tacos $9', time: 'Old Rail Yard · 12 – 8 PM', labels: { board: '#262626', wood: '#b45309' } }),

  /* ---------- vinyl release ---------- */
  r('rl5a-vinyl-album', 'r5Vinyl', 'midnight', 'grotesk-plex', 'New Album Release Reel', ['music'], ['new album', 'music release', 'out now', 'vinyl', 'stream now'], {
    kicker: 'New album', head: 'Lights Over Harbour', name: 'Midnight Harbour', items: ['Low Tide', 'Paper Moon', 'Signal Fires', 'Home by Morning'], cta: 'Stream now' }),
  r('rl5a-vinyl-single', 'r5Vinyl', 'candy', 'fredoka-nunito', 'New Single Release Reel', ['music'], ['new single', 'music release', 'out now', 'pop music', 'spotify promo'], {
    kicker: 'New single', head: 'Sugar Static', name: 'Nova Lane', items: ['Sugar Static', 'Sugar Static (Acoustic)'], cta: 'Listen everywhere', labels: { hf: 'fredoka', sticker: 'Friday', photo: 'flowers' } }),
  r('rl5a-vinyl-jazz', 'r5Vinyl', 'royal', 'playfair-lato', 'Jazz Record Release Reel', ['music', 'elegant'], ['jazz album', 'record release', 'vinyl', 'live recording', 'out now'], {
    kicker: 'Live at the Blue Lantern', head: 'Late Hours', name: 'Ellis Moore Trio', items: ['Blue Hour', 'Lantern Walk', 'Rain on Rye', 'Last Call'], cta: 'Order the vinyl', labels: { hf: 'playIt', photo: 'city' } }),
  r('rl5a-vinyl-ep', 'r5Vinyl', 'lime', 'anton-roboto', 'Debut EP Release Reel', ['music'], ['debut ep', 'music release', 'indie band', 'out now', 'stream'], {
    kicker: 'Debut EP', head: 'Static Bloom', name: 'Static Bloom', items: ['Glasshouse', 'Neon Hymn', 'Overgrown'], cta: 'Pre-save now', labels: { hf: 'anton', sticker: 'Pre-save', photo: 'night' } }),
  r('rl5a-vinyl-mix', 'r5Vinyl', 'dusk', 'bebas-inter', 'DJ Mix Release Reel', ['music', 'celebration'], ['dj mix', 'mixtape', 'music release', 'dance', 'out now'], {
    kicker: 'Summer mix', head: 'Rooftop Hours', name: 'DJ Marlow', items: ['Sunset intro', 'Warm deck', 'Late swim', 'Midnight close'], cta: 'Play the mix', labels: { hf: 'bebas', sticker: '60 min', photo: 'festival' } }),

  /* ---------- giveaway ---------- */
  r('rl5a-give-skincare', 'r5Giveaway', 'blush', 'fredoka-nunito', 'Skincare Giveaway Reel', ['beauty', 'marketing'], ['giveaway', 'contest', 'win', 'social media giveaway', 'followers'], {
    head: 'Giveaway', kicker: 'Win our full glow set', items: ['Follow @softleaf.skin', 'Like this reel', 'Tag a friend'], date: 'Ends Sunday 8 PM', handle: 'No purchase needed · 18+' }),
  r('rl5a-give-coffee', 'r5Giveaway', 'terracotta', 'fredoka-nunito', 'Coffee Giveaway Reel', ['food', 'marketing'], ['giveaway', 'coffee', 'contest', 'win', 'subscription'], {
    head: 'Giveaway', kicker: 'Win a month of free coffee', items: ['Follow @kettleandkiln', 'Save this reel', 'Comment your order'], date: 'Winner picked Friday', handle: 'Local pickup only' }),
  r('rl5a-give-books', 'r5Giveaway', 'royal', 'fredoka-nunito', 'Book Bundle Giveaway Reel', ['education', 'marketing'], ['giveaway', 'books', 'book club', 'contest', 'win'], {
    head: 'Giveaway', kicker: 'Win five signed novels', items: ['Follow @fernandfolio', 'Share to your story', 'Tag a reader'], date: 'Closes 30 September', handle: 'Open to all members' }),
  r('rl5a-give-gear', 'r5Giveaway', 'lime', 'fredoka-nunito', 'Fitness Gear Giveaway Reel', ['fitness', 'marketing'], ['giveaway', 'fitness gear', 'contest', 'win', 'gym'], {
    head: 'Giveaway', kicker: 'Win a home gym starter kit', items: ['Follow @ironleaf.fit', 'Like and save', 'Tag your gym buddy'], date: 'Ends Monday noon', handle: 'No purchase needed' }),
  r('rl5a-give-plants', 'r5Giveaway', 'forest', 'fredoka-nunito', 'Plant Giveaway Reel', ['nature', 'marketing'], ['giveaway', 'plants', 'contest', 'win', 'plant shop'], {
    head: 'Giveaway', kicker: 'Win a jungle of six plants', items: ['Follow @greenroom.plants', 'Comment your fave plant', 'Tag a plant lover'], date: 'Ends 15 May', handle: 'Delivery within 20 miles' }),

  /* ---------- behind the scenes ---------- */
  r('rl5a-bts-shoot', 'r5BTS', 'midnight', 'montserrat-opensans', 'Photo Shoot Behind the Scenes Reel', ['business', 'fashion'], ['behind the scenes', 'bts', 'photo shoot', 'making of', 'studio'], {
    head: 'Behind the shoot', sub: 'Three days, one tiny studio and a lot of coffee', handle: '@maison.ella', labels: { photos: 'fashion,interior,coffee' } }),
  r('rl5a-bts-bakery', 'r5BTS', 'midnight', 'montserrat-opensans', 'Bakery Behind the Scenes Reel', ['food', 'business'], ['behind the scenes', 'bakery', 'making of', 'early morning', 'small business'], {
    head: '4 AM at the bakery', sub: 'How 300 croissants get made before you wake up', handle: '@crumbandco', labels: { photos: 'bakery,bakery,coffee' } }),
  r('rl5a-bts-studio', 'r5BTS', 'midnight', 'montserrat-opensans', 'Design Studio Behind the Scenes Reel', ['business', 'technology'], ['behind the scenes', 'design studio', 'workspace', 'day in the life', 'team'], {
    head: 'A day at the studio', sub: 'Sketches, coffee, client calls and one big deadline', handle: '@studio.iris', labels: { photos: 'workspace,tech,coffee' } }),
  r('rl5a-bts-garden', 'r5BTS', 'midnight', 'montserrat-opensans', 'Flower Farm Behind the Scenes Reel', ['nature', 'business'], ['behind the scenes', 'flower farm', 'florist', 'making of', 'small business'], {
    head: 'From field to bouquet', sub: 'Picking, sorting and wrapping before the market', handle: '@petalpost', labels: { photos: 'flowers,plants,flowers' } }),
  r('rl5a-bts-concert', 'r5BTS', 'midnight', 'montserrat-opensans', 'Tour Behind the Scenes Reel', ['music'], ['behind the scenes', 'tour diary', 'backstage', 'concert', 'band life'], {
    head: 'Tour diary: night 12', sub: 'Soundcheck, a quick dinner and a sold-out room', handle: '@midnightharbour', labels: { photos: 'music,city,night' } }),
];
