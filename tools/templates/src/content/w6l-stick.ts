/** W6-L GIF stickers (layouts in layouts/w6l-stick.ts): transparent 500×500 loops. Original drawings and words. */
import type { Entry } from '../catalog.ts';
import { l6 } from './w6l-tags.ts';

const GS = 'gif-sticker' as const;

export const W6L_STICK: Entry[] = [
  // 3D extruded words
  l6(GS, 'extrude-so-good', 'k6Extrude', 'citrus', 'bowlby', 'So Good 3D Word GIF Sticker', ['food', 'humor'], 'modern', ['3d text', 'reaction', 'yummy', 'food sticker', 'retro lettering'], { head: 'SO GOOD' }),
  l6(GS, 'extrude-yay', 'k6Extrude', 'candy', 'grand', 'Yay 3D Word GIF Sticker', ['celebration', 'humor'], 'modern', ['3d text', 'reaction', 'celebrate', 'happy'], { head: 'YAY!' }),
  l6(GS, 'extrude-wow', 'k6Extrude', 'cobalt', 'dela', 'Wow 3D Word GIF Sticker', ['humor', 'bold'], 'modern', ['3d text', 'reaction', 'surprised', 'amazing'], { head: 'WOW' }),
  l6(GS, 'extrude-new-drop', 'k6Extrude', 'acid', 'bowlby', 'New Drop 3D Word GIF Sticker', ['ecommerce', 'fashion'], 'modern', ['3d text', 'new drop', 'shop sticker', 'launch'], { head: 'NEW DROP' }),
  l6(GS, 'extrude-thanks', 'k6Extrude', 'coral', 'gluten', 'Thanks 3D Word GIF Sticker', ['business', 'celebration'], 'modern', ['3d text', 'thank you', 'gratitude', 'customer'], { head: 'THANKS!' }),
  // weather
  l6(GS, 'weather-sunny', 'k6Weather', 'citrus', 'rounded', 'Sunny Day Weather GIF Sticker', ['nature', 'lifestyle'], 'professional', ['weather sticker', 'sun', 'sunny', 'summer'], { head: 'Sunny day', labels: { v: 'sun', c: '#e2400f' } }),
  l6(GS, 'weather-rainy', 'k6Weather', 'sky', 'rounded', 'Rainy Day Weather GIF Sticker', ['nature', 'lifestyle'], 'professional', ['weather sticker', 'rain', 'rainy day', 'cosy'], { head: 'Rainy day', labels: { v: 'rain', c: '#1747c8' } }),
  l6(GS, 'weather-snow', 'k6Weather', 'frost', 'rounded', 'Snow Day Weather GIF Sticker', ['nature', 'celebration'], 'professional', ['weather sticker', 'snow', 'winter', 'snow day'], { head: 'Snow day', labels: { v: 'snow', c: '#3657d6' } }),
  l6(GS, 'weather-rainbow', 'k6Weather', 'pastel', 'grand', 'Rainbow Weather GIF Sticker', ['nature', 'kids'], 'professional', ['weather sticker', 'rainbow', 'happy', 'after the rain'], { head: 'Good vibes', labels: { v: 'rainbow', c: '#8a5cff' } }),
  l6(GS, 'weather-storm', 'k6Weather', 'graphite', 'rounded', 'Stormy Mood Weather GIF Sticker', ['nature', 'humor'], 'professional', ['weather sticker', 'storm', 'thunder', 'mood'], { head: 'Stormy mood', labels: { v: 'storm', c: '#374151' } }),
  // food & drink
  l6(GS, 'food-coffee-time', 'k6Food', 'mocha', 'gluten', 'Coffee Time GIF Sticker', ['food', 'lifestyle'], 'modern', ['coffee sticker', 'coffee time', 'cafe', 'morning'], { head: 'Coffee time', labels: { v: 'coffee', c: '#8a4b22' } }),
  l6(GS, 'food-donut', 'k6Food', 'candy', 'grand', 'Donut Worry GIF Sticker', ['food', 'humor'], 'modern', ['donut sticker', 'bakery', 'sweet treat', 'pun'], { head: 'Donut worry', labels: { v: 'donut', c: '#c81f66' } }),
  l6(GS, 'food-boba', 'k6Food', 'lilac', 'rounded', 'Boba Break GIF Sticker', ['food', 'lifestyle'], 'modern', ['boba sticker', 'bubble tea', 'drink', 'break'], { head: 'Boba break', labels: { v: 'boba', c: '#6343c0' } }),
  l6(GS, 'food-ice-cream', 'k6Food', 'peach', 'gluten', 'Treat Yourself Ice Cream GIF Sticker', ['food', 'celebration'], 'modern', ['ice cream sticker', 'summer treat', 'dessert'], { head: 'Treat yourself', labels: { v: 'icecream', c: '#d2366e' } }),
  l6(GS, 'food-pizza', 'k6Food', 'tangerine', 'bowlby', 'Pizza Night GIF Sticker', ['food', 'humor'], 'modern', ['pizza sticker', 'pizza night', 'takeaway', 'weekend'], { head: 'Pizza night', labels: { v: 'pizza', c: '#d23a0c' } }),
  // scribbles
  l6(GS, 'scribble-new', 'k6Scribble', 'coral', 'sedg', 'Circled New Scribble GIF Sticker', ['marketing', 'bold'], 'modern', ['annotation', 'marker circle', 'new', 'story sticker', 'hand drawn'], { head: 'new!', labels: { v: 'circle', c: '#e2400f' } }),
  l6(GS, 'scribble-look', 'k6Scribble', 'cobalt', 'sedg', 'Look Here Underline GIF Sticker', ['marketing', 'humor'], 'modern', ['annotation', 'underline', 'look here', 'hand drawn'], { head: 'look here', labels: { v: 'underline', c: '#1f3cff' } }),
  l6(GS, 'scribble-tap', 'k6Scribble', 'acid', 'sedg', 'Tap Here Arrow GIF Sticker', ['marketing', 'technology'], 'modern', ['annotation', 'arrow', 'tap here', 'link sticker', 'hand drawn'], { head: 'tap here', labels: { v: 'arrow', c: '#3f8f00' } }),
  l6(GS, 'scribble-omg', 'k6Scribble', 'candy', 'sedg', 'OMG Sparkle Scribble GIF Sticker', ['humor', 'celebration'], 'modern', ['annotation', 'sparkles', 'omg', 'reaction', 'hand drawn'], { head: 'omg', labels: { v: 'sparkle', c: '#c81f66' } }),
  l6(GS, 'scribble-must-see', 'k6Scribble', 'citrus', 'sedg', 'Must See Stamp Scribble GIF Sticker', ['marketing', 'ecommerce'], 'modern', ['annotation', 'stamp', 'must see', 'hand drawn'], { head: 'must see', sub: 'HOT', labels: { v: 'stamp', c: '#d23a0c' } }),
  // status pills
  l6(GS, 'status-ooo', 'k6Status', 'sky', 'funnel', 'Out Of Office Status GIF Sticker', ['business', 'technology'], 'professional', ['status sticker', 'out of office', 'away', 'work chat'], { head: 'Out of office', sub: 'Back on Monday', icon: 'lucide:plane', labels: { c: '#1747c8', dot: '#f59e0b' } }),
  l6(GS, 'status-coffee', 'k6Status', 'mocha', 'funnel', 'Coffee First Status GIF Sticker', ['business', 'humor'], 'professional', ['status sticker', 'coffee first', 'morning', 'work chat'], { head: 'Coffee first', sub: 'Replies after 9', icon: 'lucide:coffee', labels: { c: '#8a4b22' } }),
  l6(GS, 'status-dnd', 'k6Status', 'wine', 'funnel', 'Do Not Disturb Status GIF Sticker', ['business', 'technology'], 'professional', ['status sticker', 'do not disturb', 'focus time', 'busy'], { head: 'Focus mode', sub: 'Do not disturb', icon: 'lucide:headphones', labels: { c: '#7a2b40', dot: '#ef4444' } }),
  l6(GS, 'status-otw', 'k6Status', 'mint', 'funnel', 'On My Way Status GIF Sticker', ['lifestyle', 'travel'], 'professional', ['status sticker', 'on my way', 'running late', 'commute'], { head: 'On my way', sub: 'Ten minutes out', icon: 'lucide:bike', labels: { c: '#0a7654' } }),
  l6(GS, 'status-live', 'k6Status', 'neon', 'funnel', 'Live Now Status GIF Sticker', ['music', 'technology'], 'professional', ['status sticker', 'live now', 'stream', 'broadcast'], { head: 'Live now', sub: 'Come say hi', icon: 'lucide:radio', labels: { c: '#d61f69', dot: '#ef4444' } }),
  // tags
  l6(GS, 'tag-sale', 'k6Tag', 'coral', 'bowlby', 'Swinging Sale Tag GIF Sticker', ['ecommerce', 'bold'], 'professional', ['sale tag', 'price tag', 'discount', 'shop sticker'], { head: '-30%', sub: 'Sale today', labels: { c: '#c2381b' } }),
  l6(GS, 'tag-sold-out', 'k6Tag', 'noir', 'league', 'Swinging Sold Out Tag GIF Sticker', ['ecommerce', 'fashion'], 'professional', ['sold out', 'price tag', 'shop sticker'], { head: 'SOLD OUT', sub: 'Restock soon', labels: { c: '#1c1b19' } }),
  l6(GS, 'tag-new-in', 'k6Tag', 'mint', 'funnel', 'Swinging New In Tag GIF Sticker', ['ecommerce', 'fashion'], 'professional', ['new in', 'new arrival', 'price tag', 'shop sticker'], { head: 'NEW IN', sub: 'Just landed', labels: { c: '#0a7654' } }),
  l6(GS, 'tag-last-one', 'k6Tag', 'butter', 'antonio', 'Swinging Last One Tag GIF Sticker', ['ecommerce', 'bold'], 'professional', ['last one', 'low stock', 'price tag', 'shop sticker'], { head: 'LAST ONE', sub: 'Grab it', labels: { c: '#b45309' } }),
  l6(GS, 'tag-back-in-stock', 'k6Tag', 'lilac', 'funnel', 'Swinging Back In Stock Tag GIF Sticker', ['ecommerce', 'business'], 'professional', ['back in stock', 'restock', 'price tag', 'shop sticker'], { head: 'BACK', sub: 'In stock again', labels: { c: '#6343c0' } }),
  // seasonal
  l6(GS, 'season-gift', 'k6Season', 'wine', 'lobster', 'Gift Box For You GIF Sticker', ['celebration', 'love'], 'modern', ['gift sticker', 'present', 'holiday', 'birthday gift'], { head: 'For you', labels: { v: 'gift', c: '#a3203a' } }),
  l6(GS, 'season-pumpkin', 'k6Season', 'clay', 'lobster', 'Pumpkin Season GIF Sticker', ['celebration', 'food'], 'modern', ['autumn', 'pumpkin', 'fall', 'harvest'], { head: 'Pumpkin season', labels: { v: 'pumpkin', c: '#c2410c' } }),
  l6(GS, 'season-fireworks', 'k6Season', 'electric', 'lobster', 'Fireworks Celebrate GIF Sticker', ['celebration', 'bold'], 'modern', ['fireworks', 'new year', 'celebrate', 'party'], { head: 'Celebrate!', labels: { v: 'firework', c: '#7a1fa2' } }),
  l6(GS, 'season-leaf', 'k6Season', 'olive', 'lobster', 'Hello Autumn Leaf GIF Sticker', ['nature', 'lifestyle'], 'modern', ['autumn leaf', 'fall', 'hello autumn', 'cosy'], { head: 'Hello autumn', labels: { v: 'leaf', c: '#b4441a' } }),
  l6(GS, 'season-snowflake', 'k6Season', 'frost', 'lobster', 'Let It Snow Snowflake GIF Sticker', ['celebration', 'nature'], 'modern', ['snowflake', 'winter', 'let it snow', 'holiday'], { head: 'Let it snow', labels: { v: 'snow', c: '#1d6fd1' } }),
  // popper
  l6(GS, 'popper-congrats', 'k6Popper', 'candy', 'bowlby', 'Congrats Party Popper GIF Sticker', ['celebration', 'humor'], 'modern', ['congrats', 'party popper', 'confetti', 'congratulations'], { head: 'Congrats!' }),
  l6(GS, 'popper-cheers', 'k6Popper', 'citrus', 'grand', 'Cheers Party Popper GIF Sticker', ['celebration', 'food'], 'modern', ['cheers', 'party popper', 'confetti', 'toast'], { head: 'Cheers!' }),
  l6(GS, 'popper-you-did-it', 'k6Popper', 'sky', 'bowlby', 'You Did It Party Popper GIF Sticker', ['celebration', 'motivation'], 'modern', ['you did it', 'well done', 'confetti', 'achievement'], { head: 'You did it!' }),
  l6(GS, 'popper-party-time', 'k6Popper', 'electric', 'gluten', 'Party Time Popper GIF Sticker', ['celebration', 'music'], 'modern', ['party time', 'party popper', 'confetti', 'weekend'], { head: 'Party time' }),
  l6(GS, 'popper-launch', 'k6Popper', 'mint', 'dela', 'We Launched Party Popper GIF Sticker', ['business', 'celebration'], 'modern', ['launch day', 'we launched', 'confetti', 'startup'], { head: 'We launched!' }),
  // neon
  l6(GS, 'neon-open', 'k6Neon', 'neon', 'lobster', 'Neon Open Sign GIF Sticker', ['business', 'food'], 'premium', ['neon sign', 'open', 'shop open', 'glow'], { head: 'Open', labels: { c: '#ff4fd8', c2: '#3df2c9' } }),
  l6(GS, 'neon-good-vibes', 'k6Neon', 'neon', 'lobster', 'Neon Good Vibes Sign GIF Sticker', ['motivation', 'music'], 'premium', ['neon sign', 'good vibes', 'glow', 'mood'], { head: 'good vibes', labels: { c: '#3df2c9', c2: '#ffd23f' } }),
  l6(GS, 'neon-late-night', 'k6Neon', 'neon', 'lobster', 'Neon Late Night Sign GIF Sticker', ['music', 'food'], 'premium', ['neon sign', 'late night', 'nightlife', 'glow'], { head: 'late night', labels: { c: '#7a8cff', c2: '#ff4fd8' } }),
  l6(GS, 'neon-coffee', 'k6Neon', 'neon', 'lobster', 'Neon Coffee Sign GIF Sticker', ['food', 'lifestyle'], 'premium', ['neon sign', 'coffee', 'cafe', 'glow'], { head: 'coffee', labels: { c: '#ffb35c', c2: '#ff4fd8' } }),
  l6(GS, 'neon-love', 'k6Neon', 'neon', 'lobster', 'Neon Love Sign GIF Sticker', ['love', 'celebration'], 'premium', ['neon sign', 'love', 'valentine', 'glow'], { head: 'love you', labels: { c: '#ff5a8a', c2: '#ffd23f' } }),
  // holo seal
  l6(GS, 'holo-vegan', 'k6Holo', 'pastel', 'unbounded', 'Holographic Vegan Seal GIF Sticker', ['food', 'nature'], 'premium', ['holographic', 'vegan', 'seal', 'label sticker'], { head: 'VEGAN', sub: '100% plant based', icon: 'lucide:leaf' }),
  l6(GS, 'holo-handmade', 'k6Holo', 'pastel', 'unbounded', 'Holographic Handmade Seal GIF Sticker', ['business', 'lifestyle'], 'premium', ['holographic', 'handmade', 'seal', 'small business'], { head: 'HANDMADE', sub: 'Made with care', icon: 'lucide:hand' }),
  l6(GS, 'holo-eco', 'k6Holo', 'pastel', 'unbounded', 'Holographic Eco Seal GIF Sticker', ['nature', 'ecommerce'], 'premium', ['holographic', 'eco friendly', 'recycled', 'seal'], { head: 'ECO', sub: 'Recycled pack', icon: 'lucide:recycle' }),
  l6(GS, 'holo-limited', 'k6Holo', 'pastel', 'unbounded', 'Holographic Limited Edition Seal GIF Sticker', ['ecommerce', 'fashion'], 'premium', ['holographic', 'limited edition', 'seal', 'drop'], { head: 'LIMITED', sub: 'Edition of 200', icon: 'lucide:gem' }),
  l6(GS, 'holo-new', 'k6Holo', 'pastel', 'unbounded', 'Holographic New Seal GIF Sticker', ['ecommerce', 'beauty'], 'premium', ['holographic', 'new', 'seal', 'launch'], { head: 'NEW', sub: 'Fresh formula', icon: 'lucide:sparkles' }),
];
