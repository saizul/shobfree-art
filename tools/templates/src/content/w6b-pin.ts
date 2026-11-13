/** W6-B Pinterest pins (premium / professional / modern). Original copy; brands, sites and figures are fictional. */
import type { Entry } from '../catalog.ts';
import { pin as p } from './w6b-tags.ts';

const P = 'premium' as const, R = 'professional' as const, M = 'modern' as const;

export const W6B_PIN: Entry[] = [
  /* ---------- editorial card (premium) ---------- */
  p('pn6b-ed-linen', 'p6Editorial', 'paper', 'playfair-lato', 'Editorial Interior Ideas Pin', ['lifestyle', 'real-estate'], { tier: P, extra: ['interior ideas', 'home decor', 'blog post', 'editorial', 'read more'], anim: true }, {
    kicker: 'Home journal', head: 'Seven ways to make a rented room feel like yours', sub: 'No drilling, no deposit drama — just light, texture and a few good plants.', web: 'hearthjournal.example', labels: { photo: 'interior', badge: 'New post', tone: 'oat' } }),
  p('pn6b-ed-pasta', 'p6Editorial', 'coral', 'playfair-lato', 'Editorial Recipe Pin', ['food'], { tier: P, extra: ['recipe', 'food blog', 'dinner idea', 'editorial', 'pasta'] }, {
    kicker: 'Weeknight dinner', head: 'Lemon, ricotta & pea pasta in 20 minutes', sub: 'Bright, creamy and made with things already in the fridge.', web: 'littlepantry.example', labels: { photo: 'food', badge: '20 min', tone: 'tangerine' } }),
  p('pn6b-ed-hike', 'p6Editorial', 'forest', 'dmserif-dmsans', 'Editorial Hiking Guide Pin', ['travel', 'nature'], { tier: P, extra: ['hiking', 'trail guide', 'outdoors', 'editorial', 'travel blog'] }, {
    kicker: 'Trail notes', head: 'The ridge walk everyone should do once', sub: 'Eleven kilometres, one steep climb and the best lunch spot in the valley.', web: 'wayfarer.example', labels: { photo: 'mountain', badge: 'Guide', tone: 'sage', hf: 'dm' } }),
  p('pn6b-ed-skin', 'p6Editorial', 'blush', 'playfair-lato', 'Editorial Skincare Pin', ['beauty'], { tier: P, extra: ['skincare', 'beauty blog', 'routine', 'editorial'] }, {
    kicker: 'Beauty edit', head: 'A gentle winter routine for dry skin', sub: 'Fewer steps, richer textures and why you should not skip SPF.', web: 'ivyandember.example', labels: { photo: 'beauty', badge: 'Read', tone: 'blush' } }),
  p('pn6b-ed-coffee', 'p6Editorial', 'terracotta', 'dmserif-dmsans', 'Editorial Coffee Guide Pin', ['food'], { tier: P, extra: ['coffee guide', 'brewing', 'editorial', 'barista tips'] }, {
    kicker: 'Brew guide', head: 'Pour-over at home, the simple way', sub: 'One ratio, one kettle, three mistakes to avoid.', web: 'crema.example', labels: { photo: 'coffee', badge: 'Guide', tone: 'oat', hf: 'dm' } }),

  /* ---------- mood board (premium) ---------- */
  p('pn6b-mood-wedding', 'p6Moodboard', 'ivory', 'cormorant-vibes', 'Wedding Mood Board Pin', ['love', 'celebration'], { tier: P, extra: ['mood board', 'wedding inspiration', 'colour palette', 'wedding planning', 'aesthetic'], anim: true }, {
    kicker: 'garden wedding', head: 'Sage, cream & soft gold', web: 'willowmere.example', labels: { photos: 'wedding,flowers,wedding,flowers,wedding', swatches: '#a3b18a,#f2eadf,#d4b483,#6b705c', tone: 'oat' } }),
  p('pn6b-mood-kitchen', 'p6Moodboard', 'stone', 'dmserif-dmsans', 'Kitchen Mood Board Pin', ['lifestyle', 'real-estate'], { tier: P, extra: ['mood board', 'kitchen design', 'interior inspiration', 'aesthetic', 'home renovation'] }, {
    kicker: 'kitchen refresh', head: 'Warm oak & plaster white', web: 'grainandform.example', labels: { photos: 'interior,interior,coffee,plants,interior', swatches: '#c8a27a,#efe9e1,#7d8471,#2f2f2f', tone: 'chalk' } }),
  p('pn6b-mood-travel', 'p6Moodboard', 'ocean', 'dmserif-dmsans', 'Coastal Trip Mood Board Pin', ['travel'], { tier: P, extra: ['mood board', 'travel inspiration', 'coastal', 'summer', 'aesthetic'] }, {
    kicker: 'summer by the sea', head: 'Salt, sun & blue shutters', web: 'kitandcompass.example', labels: { photos: 'beach,beach,food,beach,city', swatches: '#2a6f97,#f6f1e7,#e9c46a,#e76f51', tone: 'glacier' } }),
  p('pn6b-mood-autumn', 'p6Moodboard', 'terracotta', 'cormorant-vibes', 'Autumn Style Mood Board Pin', ['fashion'], { tier: P, extra: ['mood board', 'fall fashion', 'autumn outfits', 'style inspiration', 'aesthetic'] }, {
    kicker: 'autumn wardrobe', head: 'Rust, camel & chocolate', web: 'atelierwren.example', labels: { photos: 'fashion,shoes,fashion,coffee,nature', swatches: '#a0522d,#c19a6b,#4b3621,#e8dccb', tone: 'oat', script: 'great-vibes' } }),

  /* ---------- palette (premium) ---------- */
  p('pn6b-pal-earth', 'p6Palette', 'paper', 'dmserif-dmsans', 'Earthy Colour Palette Pin', ['lifestyle'], { tier: P, extra: ['colour palette', 'color palette', 'hex codes', 'design inspiration', 'earth tones'] }, {
    kicker: 'Palette no. 12', head: 'Desert afternoon', sub: 'Warm neutrals for living rooms, brands and wedding stationery.', web: 'palettenotes.example', labels: { photo: 'mountain', tone: 'oat' } }),
  p('pn6b-pal-sea', 'p6Palette', 'ocean', 'dmserif-dmsans', 'Ocean Colour Palette Pin', ['nature'], { tier: P, extra: ['colour palette', 'color scheme', 'hex codes', 'blue palette', 'design inspiration'], anim: true }, {
    kicker: 'Palette no. 13', head: 'Low tide', sub: 'Cool blues and sand for calm brands and bathrooms.', web: 'palettenotes.example', labels: { photo: 'beach', swatches: 'Sand|#e8dcc4,Surf|#9cc5c9,Harbour|#2f6f86,Deep|#123447,Shell|#f7f3ee', tone: 'glacier' } }),
  p('pn6b-pal-bloom', 'p6Palette', 'blush', 'cormorant-vibes', 'Floral Colour Palette Pin', ['love', 'lifestyle'], { tier: P, extra: ['colour palette', 'pink palette', 'wedding colours', 'hex codes', 'romantic'] }, {
    kicker: 'Palette no. 14', head: 'Garden rose', sub: 'Soft pinks with a deep berry accent.', web: 'palettenotes.example', labels: { photo: 'flowers', swatches: 'Petal|#f4d6d0,Blush|#e8a9a1,Rose|#c0606f,Berry|#6e2639,Linen|#faf4ef', tone: 'blush' } }),
  p('pn6b-pal-forest', 'p6Palette', 'forest', 'dmserif-dmsans', 'Forest Colour Palette Pin', ['nature'], { tier: P, extra: ['colour palette', 'green palette', 'hex codes', 'nature colours', 'design inspiration'] }, {
    kicker: 'Palette no. 15', head: 'Moss & fern', sub: 'Greens that feel quiet, not loud.', web: 'palettenotes.example', labels: { photo: 'nature', swatches: 'Lichen|#c9d3a7,Fern|#7f9a62,Moss|#4f6b3a,Pine|#21362a,Mist|#eef0e8', tone: 'sage' } }),

  /* ---------- guide cover (premium) ---------- */
  p('pn6b-gd-kyoto', 'p6Guide', 'crimson', 'dmserif-dmsans', 'City Guide Cover Pin', ['travel'], { tier: P, extra: ['travel guide', 'city guide', 'ultimate guide', 'itinerary', 'blog post'], anim: true }, {
    kicker: 'The complete', head: 'Old Town Weekend Guide', sub: 'Where to stay, eat and wander in 48 hours.', items: ['Stay', 'Eat', 'See', 'Shop'], web: 'wayfarer.example', labels: { photos: 'city,food', tone: 'rosewood', hf: 'dm' } }),
  p('pn6b-gd-garden', 'p6Guide', 'forest', 'playfair-lato', 'Gardening Guide Cover Pin', ['nature'], { tier: P, extra: ['gardening guide', 'beginners guide', 'vegetable garden', 'ultimate guide'] }, {
    kicker: 'Beginner’s', head: 'Grow Your Own Salad', sub: 'From seed to bowl in six weeks.', items: ['Seeds', 'Soil', 'Water', 'Harvest'], web: 'greenroom.example', labels: { photos: 'plants,produce', tone: 'forest', hf: 'play' } }),
  p('pn6b-gd-budget', 'p6Guide', 'ocean', 'alfa-worksans', 'Budget Guide Cover Pin', ['finance'], { tier: P, extra: ['budget guide', 'money tips', 'personal finance', 'ultimate guide'] }, {
    kicker: 'The simple', head: 'First Budget Guide', sub: 'General information to get you started — not advice.', items: ['Income', 'Bills', 'Goals', 'Review'], web: 'pennywise.example', labels: { photos: 'workspace,books', tone: 'navy' } }),
  p('pn6b-gd-bread', 'p6Guide', 'terracotta', 'alfa-worksans', 'Baking Guide Cover Pin', ['food'], { tier: P, extra: ['baking guide', 'sourdough', 'bread recipe', 'ultimate guide'] }, {
    kicker: 'The no-fuss', head: 'Sourdough Handbook', sub: 'Starter, schedule and a loaf you will be proud of.', items: ['Starter', 'Mix', 'Shape', 'Bake'], web: 'littlepantry.example', labels: { photos: 'bakery,bakery', tone: 'oat' } }),
  p('pn6b-gd-camp', 'p6Guide', 'midnight', 'dmserif-dmsans', 'Camping Guide Cover Pin', ['travel', 'nature'], { tier: P, extra: ['camping guide', 'outdoors', 'packing list', 'ultimate guide'] }, {
    kicker: 'First-timer’s', head: 'Lakeside Camping Guide', sub: 'Gear, food and the quiet spots.', items: ['Gear', 'Meals', 'Sites', 'Safety'], web: 'kitandcompass.example', labels: { photos: 'mountain,nature', tone: 'navy', hf: 'dm' } }),

  /* ---------- itinerary (premium) ---------- */
  p('pn6b-iti-coast', 'p6Itinerary', 'sky', 'dmserif-dmsans', 'Coastal Road Trip Itinerary Pin', ['travel'], { tier: P, extra: ['itinerary', 'road trip', 'travel route', 'map', 'travel planning'], anim: true }, {
    kicker: '5-day road trip', head: 'The coast road, day by day', items: ['Day 1|Bayport|Harbour walk and fish supper.', 'Day 2|Dune Bay|Swim, then the lighthouse.', 'Day 3|Port Ellery|Old town and cliff path.', 'Day 4|Gull Point|Seal boat trip.', 'Day 5|Riverton|Markets on the way home.'], web: 'kitandcompass.example', labels: { photo: 'beach', tone: 'glacier' } }),
  p('pn6b-iti-city', 'p6Itinerary', 'paper', 'dmserif-dmsans', 'City Walking Route Pin', ['travel'], { tier: P, extra: ['walking route', 'city itinerary', 'travel map', 'day trip'] }, {
    kicker: 'One-day walk', head: 'Old town in eight hours', items: ['9 AM|Market hall|Coffee and pastries.', '11 AM|Cathedral steps|Climb for the view.', '1 PM|River lunch|Grilled fish.', '4 PM|Print museum|Poster rooms.', '7 PM|Night ferry|Sunset crossing.'], web: 'wayfarer.example', labels: { photo: 'city', tone: 'oat' } }),
  p('pn6b-iti-hike', 'p6Itinerary', 'forest', 'poppins-dmsans', 'Hut To Hut Hike Itinerary Pin', ['travel', 'fitness'], { tier: P, extra: ['hiking itinerary', 'trek', 'route map', 'outdoors'] }, {
    kicker: '4-day trek', head: 'Hut to hut in the high valley', items: ['Day 1|Lower lake|9 km, gentle start.', 'Day 2|Ridge hut|14 km, big climb.', 'Day 3|Glacier view|11 km, the highlight.', 'Day 4|Valley floor|8 km, downhill.'], web: 'wayfarer.example', labels: { photo: 'mountain', tone: 'forest' } }),
  p('pn6b-iti-food', 'p6Itinerary', 'coral', 'dmserif-dmsans', 'Food Crawl Itinerary Pin', ['food', 'travel'], { tier: P, extra: ['food tour', 'food crawl', 'itinerary', 'city eats'] }, {
    kicker: 'Saturday food crawl', head: 'Five stops, one hungry afternoon', items: ['12:00|Dumpling bar|Pork and chive.', '13:00|Taco window|Fish tacos.', '14:30|Gelato shop|Pistachio.', '16:00|Cheese cellar|Tasting flight.', '18:00|Wine bar|Small plates.'], web: 'saltwork.example', labels: { photo: 'food', tone: 'tangerine' } }),

  /* ---------- listicle (professional) ---------- */
  p('pn6b-list-balcony', 'p6Listicle', 'mint', 'jakarta-jakarta', 'Balcony Ideas Listicle Pin', ['lifestyle', 'nature'], { tier: R, extra: ['listicle', 'ideas', 'small balcony', 'decor ideas', 'blog post'], anim: true }, {
    head: 'Small balcony ideas that feel bigger', items: ['Fold-down table|interior', 'Herb ladder|plants', 'Warm string lights|night', 'One big planter|plants'], web: 'greenroom.example', labels: { num: '10', tone: 'mint' } }),
  p('pn6b-list-lunch', 'p6Listicle', 'sunshine', 'jakarta-jakarta', 'Lunch Box Ideas Listicle Pin', ['food', 'kids'], { tier: R, extra: ['listicle', 'lunch ideas', 'meal prep', 'school lunch'] }, {
    head: 'No-fuss lunch box ideas', items: ['Pasta salad jars|food', 'Hummus snack plate|produce', 'Wrap pinwheels|food', 'Fruit and yoghurt|produce'], web: 'littlepantry.example', labels: { num: '12', tone: 'butter' } }),
  p('pn6b-list-desk', 'p6Listicle', 'slate', 'jakarta-jakarta', 'Desk Setup Ideas Listicle Pin', ['technology', 'business'], { tier: R, extra: ['listicle', 'desk setup', 'home office', 'productivity'] }, {
    head: 'Home office upgrades under $50', items: ['Monitor riser|workspace', 'Desk lamp|workspace', 'Cable tray|tech', 'A real plant|plants'], web: 'taskpad.example', labels: { num: '8', tone: 'navy' } }),
  p('pn6b-list-gift', 'p6Listicle', 'candy', 'jakarta-jakarta', 'Gift Ideas Listicle Pin', ['celebration', 'ecommerce'], { tier: R, extra: ['listicle', 'gift ideas', 'gift guide', 'shopping'] }, {
    head: 'Thoughtful gifts under $30', items: ['Candle trio|interior', 'Tea sampler|tea', 'Pocket notebook|books', 'Flower bunch|flowers'], web: 'petalpost.example', labels: { num: '15', tone: 'blush' } }),

  /* ---------- shop the look (professional) ---------- */
  p('pn6b-shop-living', 'p6Shop', 'stone', 'dmserif-dmsans', 'Shop The Living Room Pin', ['real-estate', 'ecommerce'], { tier: R, extra: ['shop the look', 'living room', 'home decor', 'shoppable', 'interior'] }, {
    kicker: 'Shop the room', head: 'Calm living room, four pieces', items: ['Oak lounge chair|$420', 'Linen throw|$68', 'Ceramic lamp|$95', 'Jute rug|$180'], cta: 'Shop all', labels: { photo: 'interior', tone: 'chalk' } }),
  p('pn6b-shop-outfit', 'p6Shop', 'blush', 'dmserif-dmsans', 'Shop The Outfit Pin', ['fashion', 'ecommerce'], { tier: R, extra: ['shop the look', 'outfit', 'fashion', 'shoppable', 'style'], anim: true }, {
    kicker: 'Get the look', head: 'Weekend layers', items: ['Wool overshirt|$148', 'Knit top|$64', 'Straight jeans|$90', 'Loafers|$165'], cta: 'Shop the outfit', labels: { photo: 'fashion', tone: 'blush', spots: '40,25;60,45;45,70;30,88' } }),
  p('pn6b-shop-desk', 'p6Shop', 'slate', 'jakarta-jakarta', 'Shop The Desk Setup Pin', ['technology', 'ecommerce'], { tier: R, extra: ['shop the look', 'desk setup', 'workspace', 'shoppable'] }, {
    kicker: 'Desk tour', head: 'The calm desk setup', items: ['Laptop stand|$39', 'Notebook|$14', 'Desk lamp|$59', 'Mug|$18'], cta: 'See all links', labels: { photo: 'workspace', tone: 'navy', spots: '50,40;25,60;75,30;65,70' } }),
  p('pn6b-shop-table', 'p6Shop', 'paper', 'dmserif-dmsans', 'Shop The Table Setting Pin', ['food', 'ecommerce'], { tier: R, extra: ['shop the look', 'table setting', 'dinner party', 'tableware'] }, {
    kicker: 'Set the table', head: 'An easy dinner party table', items: ['Stoneware plates|$32', 'Linen napkins|$24', 'Glass tumblers|$28', 'Bud vases|$19'], cta: 'Shop tableware', labels: { photo: 'food', tone: 'oat' } }),

  /* ---------- how-to (professional) ---------- */
  p('pn6b-how-repot', 'p6HowTo', 'mint', 'poppins-dmsans', 'How To Repot A Plant Pin', ['nature'], { tier: R, extra: ['how to', 'step by step', 'plant care', 'infographic', 'tutorial'], anim: true }, {
    kicker: 'Plant care', head: 'How to repot a houseplant', items: ['Water first|A day before, so roots slide out.', 'Pick the pot|Only one size up.', 'Loosen roots|Tease the circling ones.', 'Fill and firm|Fresh mix, no packing down.', 'Rest it|Bright, indirect light for a week.'], icons: ['lucide:droplet', 'lucide:sprout', 'lucide:hand', 'lucide:leaf', 'lucide:sun'], note: 'Tip: spring is the best time to repot most houseplants.', web: 'greenroom.example', labels: { tone: 'mint' } }),
  p('pn6b-how-coffee', 'p6HowTo', 'terracotta', 'jakarta-jakarta', 'How To Brew Pour Over Pin', ['food'], { tier: R, extra: ['how to', 'coffee', 'pour over', 'brewing guide', 'step by step'] }, {
    kicker: 'Brew guide', head: 'Pour-over in five steps', items: ['Rinse the filter|Hot water, then discard.', 'Weigh 15 g|Medium-fine grind.', 'Bloom|Pour 30 g, wait 30 s.', 'Pour slowly|To 250 g in circles.', 'Enjoy|Ready in about 3 minutes.'], icons: ['lucide:droplets', 'lucide:scale', 'lucide:timer', 'lucide:coffee', 'lucide:heart'], note: 'Ratio to remember: 1 g coffee to 16 g water.', web: 'crema.example', labels: { tone: 'oat' } }),
  p('pn6b-how-pack', 'p6HowTo', 'sky', 'jakarta-jakarta', 'How To Pack Carry On Pin', ['travel'], { tier: R, extra: ['how to', 'packing tips', 'carry on', 'travel hacks', 'step by step'] }, {
    kicker: 'Travel light', head: 'Pack a week in a carry-on', items: ['Plan outfits|Mix and match 3 colours.', 'Roll soft items|Saves space, fewer creases.', 'Use cubes|One per category.', 'Liquids last|Clear bag on top.'], icons: ['lucide:list-checks', 'lucide:shirt', 'lucide:package', 'lucide:droplet'], note: 'Wear your bulkiest shoes on the plane.', web: 'kitandcompass.example', labels: { tone: 'cobalt' } }),
  p('pn6b-how-budget', 'p6HowTo', 'lavender', 'jakarta-jakarta', 'How To Start A Budget Pin', ['finance'], { tier: R, extra: ['how to', 'budgeting', 'money tips', 'step by step', 'personal finance'] }, {
    kicker: 'Money basics', head: 'Start a budget this weekend', items: ['Add up income|After tax, monthly.', 'List fixed bills|Rent, phone, travel.', 'Set a savings pot|Even a small one.', 'Track for a month|Then adjust.'], icons: ['lucide:wallet', 'lucide:receipt', 'lucide:piggy-bank', 'lucide:chart-line'], note: 'General information only, not financial advice.', web: 'pennywise.example', labels: { tone: 'lilac' } }),

  /* ---------- comparison (professional) ---------- */
  p('pn6b-cmp-milk', 'p6Compare', 'paper', 'jakarta-jakarta', 'Oat vs Almond Milk Comparison Pin', ['food', 'health'], { tier: R, extra: ['comparison', 'this vs that', 'versus', 'food guide', 'infographic'] }, {
    head: 'Oat or almond for your coffee?', items: ['Froths well|y|n', 'Creamy taste|y|n', 'Lower calories|n|y', 'Nut free|y|n', 'Neutral flavour|n|y'], sub: 'For lattes, oat wins. For iced coffee, try almond.', web: 'crema.example', labels: { a: 'Oat|coffee', b: 'Almond|food', tone: 'oat' } }),
  p('pn6b-cmp-ebook', 'p6Compare', 'sky', 'jakarta-jakarta', 'Paper vs Ebook Comparison Pin', ['education'], { tier: R, extra: ['comparison', 'versus', 'books', 'reading', 'pros and cons'], anim: true }, {
    head: 'Paper books or e-reader?', items: ['Easy on travel|n|y', 'Lend to friends|y|n', 'Adjustable text|n|y', 'No charging|y|n', 'Feels special|y|n'], sub: 'Most readers we asked use both.', web: 'paperlantern.example', labels: { a: 'Paper|books', b: 'E-reader|tech', tone: 'cobalt' } }),
  p('pn6b-cmp-run', 'p6Compare', 'lime', 'grotesk-plex', 'Treadmill vs Outdoor Run Pin', ['fitness'], { tier: R, extra: ['comparison', 'versus', 'running', 'fitness tips'] }, {
    head: 'Treadmill or outdoor run?', items: ['Weather proof|y|n', 'Fresh air|n|y', 'Set pace|y|n', 'Real terrain|n|y', 'Free|n|y'], sub: 'Mix both: hills outside, intervals inside.', web: 'stridecoach.example', labels: { a: 'Treadmill|fitness', b: 'Outdoors|nature', hf: 'grotesk' } }),
  p('pn6b-cmp-plants', 'p6Compare', 'mint', 'poppins-dmsans', 'Snake Plant vs Pothos Pin', ['nature'], { tier: R, extra: ['comparison', 'houseplants', 'plant guide', 'versus'] }, {
    head: 'Which easy plant suits you?', items: ['Low light|y|y', 'Trailing|n|y', 'Rare watering|y|n', 'Grows fast|n|y', 'Upright shape|y|n'], sub: 'Busy and forgetful? Snake plant. Want growth? Pothos.', web: 'greenroom.example', labels: { a: 'Snake plant|plants', b: 'Pothos|plants', tone: 'mint' } }),

  /* ---------- Swiss tip (modern) ---------- */
  p('pn6b-sw-type', 'p6Swiss', 'mono', 'grotesk-plex', 'Swiss Design Tip Pin', ['education', 'business'], { tier: M, extra: ['swiss style', 'design tip', 'typography', 'grid', 'typographic'], anim: true }, {
    kicker: 'Design tip', head: 'Use two type sizes, not six', sub: 'One for headlines, one for everything else. Contrast does the rest.', note: 'Try it on your next slide or poster.', web: 'brightline.example', labels: { num: '01', tone: 'swiss' } }),
  p('pn6b-sw-focus', 'p6Swiss', 'mono', 'grotesk-plex', 'Swiss Productivity Tip Pin', ['business'], { tier: M, extra: ['swiss style', 'productivity tip', 'focus', 'grid', 'typographic'] }, {
    kicker: 'Focus tip', head: 'Do the hard thing before email', sub: 'The first ninety minutes are your sharpest. Guard them.', note: 'Messages can wait until ten.', web: 'taskpad.example', labels: { num: '02', tone: 'cobalt' } }),
  p('pn6b-sw-run', 'p6Swiss', 'mono', 'grotesk-plex', 'Swiss Running Tip Pin', ['fitness'], { tier: M, extra: ['swiss style', 'running tip', 'training', 'typographic'] }, {
    kicker: 'Run tip', head: 'Run easy most of the time', sub: 'If you can talk in full sentences, the pace is right.', note: 'Save hard efforts for one day a week.', web: 'stridecoach.example', labels: { num: '80', tone: 'butter' } }),
  p('pn6b-sw-save', 'p6Swiss', 'mono', 'grotesk-plex', 'Swiss Money Tip Pin', ['finance'], { tier: M, extra: ['swiss style', 'money tip', 'saving', 'typographic'] }, {
    kicker: 'Money tip', head: 'Wait 48 hours before big buys', sub: 'Most impulse wants fade within two days.', note: 'General information, not advice.', web: 'pennywise.example', labels: { num: '48', tone: 'chalk' } }),

  /* ---------- duotone (modern) ---------- */
  p('pn6b-duo-city', 'p6Duo', 'dusk', 'anton-roboto', 'Duotone City Weekend Pin', ['travel'], { tier: M, extra: ['duotone', 'city break', 'travel inspiration', 'bold'] }, {
    kicker: 'City break', head: '48 hours in Riverton', sub: 'Rooftops, record shops and late-night noodles.', web: 'wayfarer.example', labels: { photo: 'city', dark: '#2b0f3a', light: '#ffb46b' } }),
  p('pn6b-duo-fit', 'p6Duo', 'crimson', 'anton-roboto', 'Duotone Workout Plan Pin', ['fitness'], { tier: M, extra: ['duotone', 'workout plan', 'training', 'bold'], anim: true }, {
    kicker: 'Free plan', head: '20-minute strength circuit', sub: 'No equipment, three rounds, done before breakfast.', web: 'ironleaf.example', labels: { photo: 'fitness', dark: '#3a0a10', light: '#ffd27a' } }),
  p('pn6b-duo-music', 'p6Duo', 'ocean', 'anton-roboto', 'Duotone Playlist Pin', ['music'], { tier: M, extra: ['duotone', 'playlist', 'music', 'bold'] }, {
    kicker: 'Playlist', head: 'Late night focus', sub: 'Two hours of slow electronic music for deep work.', web: 'riverton.fm.example', labels: { photo: 'music', dark: '#062a3f', light: '#7ef0d2' } }),
  p('pn6b-duo-food', 'p6Duo', 'coral', 'anton-roboto', 'Duotone Street Food Pin', ['food'], { tier: M, extra: ['duotone', 'street food', 'food guide', 'bold'] }, {
    kicker: 'Eat list', head: 'Best street food stalls', sub: 'Ten stalls worth the queue this summer.', web: 'saltwork.example', labels: { photo: 'food', dark: '#3b1406', light: '#ffc98b' } }),

  /* ---------- glass checklist (modern) ---------- */
  p('pn6b-gl-morning', 'p6Glass', 'lavender', 'jakarta-jakarta', 'Glass Morning Checklist Pin', ['lifestyle', 'health'], { tier: M, extra: ['glassmorphism', 'checklist', 'morning routine', 'gradient mesh', 'printable'] }, {
    kicker: 'Daily checklist', head: 'A calm morning', items: ['Glass of water', 'Open the window', '10 minutes outside', 'Stretch', 'Plan 3 things', 'Phone after 8'], web: 'stillwater.example', labels: { tone: 'lilac' } }),
  p('pn6b-gl-move', 'p6Glass', 'sky', 'jakarta-jakarta', 'Glass Moving Day Checklist Pin', ['real-estate', 'lifestyle'], { tier: M, extra: ['glassmorphism', 'checklist', 'moving house', 'printable'], anim: true }, {
    kicker: 'Moving day', head: 'Before the van arrives', items: ['Meter readings', 'Essentials box', 'Label every box', 'Defrost the freezer', 'Keys for the agent', 'Snacks!'], web: 'keystonehomes.example', labels: { tone: 'glacier' } }),
  p('pn6b-gl-trip', 'p6Glass', 'royal', 'jakarta-jakarta', 'Glass Travel Checklist Pin', ['travel'], { tier: M, extra: ['glassmorphism', 'packing checklist', 'travel', 'gradient mesh'] }, {
    kicker: 'Packing list', head: 'Weekend away', items: ['Passport & tickets', 'Chargers', 'Two outfits', 'Comfy shoes', 'Toiletries', 'Book'], web: 'kitandcompass.example', labels: { tone: 'plum' } }),
  p('pn6b-gl-launch', 'p6Glass', 'midnight', 'grotesk-plex', 'Glass Launch Checklist Pin', ['business', 'marketing'], { tier: M, extra: ['glassmorphism', 'launch checklist', 'marketing', 'small business'] }, {
    kicker: 'Launch checklist', head: 'Before you press publish', items: ['Proofread twice', 'Test every link', 'Schedule posts', 'Email the list', 'Prep FAQs', 'Celebrate'], web: 'brightline.example', labels: { tone: 'navy' } }),
];
