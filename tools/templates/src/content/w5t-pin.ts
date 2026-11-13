/** W5-T content: Pinterest pins (1000 × 1500). Fictional blogs and shops; quotes are our own. */
import type { Entry } from '../catalog.ts';
import { mk, F_PIN } from './w5t-tags.ts';

const pin = mk('pinterest-pin', F_PIN, 'pinterest');

export const W5T_PIN: Entry[] = [
  // ---------- slant ----------
  pin('pn5t-slant-travel', 't5PinSlant', 'ocean', 'montserrat-opensans', 'Travel Tips Numbered List Pin', ['travel'], ['travel tips', 'listicle', 'packing tips', 'blog pin', 'travel blog', 'numbered list'], {
    kicker: 'Travel smarter', head: 'Five tips for your first solo trip', items: ['Book the first night before you land', 'Share your plans with a friend', 'Pack one outfit less than you think', 'Learn ten words of the language', 'Say yes to the free walking tour'],
    labels: { photos: 'travel' }, web: 'wanderweekly.example',
  }),
  pin('pn5t-slant-home', 't5PinSlant', 'terracotta', 'dmserif-dmsans', 'Home Decor Ideas List Pin', ['lifestyle'], ['home decor', 'interior ideas', 'cosy home', 'blog pin', 'decorating tips', 'listicle'], {
    kicker: 'Cosy corners', head: 'Four easy ways to warm up a room', items: ['Layer two or three soft lamps', 'Add a wool throw in a warm colour', 'Group plants at different heights', 'Swap one bulb for a warm-white one'],
    labels: { photos: 'interior' }, web: 'nestliving.example',
  }),
  pin('pn5t-slant-money', 't5PinSlant', 'emerald', 'jakarta-jakarta', 'Money Saving Tips List Pin', ['finance'], ['money saving tips', 'budget', 'personal finance', 'frugal living', 'blog pin', 'listicle'], {
    kicker: 'Money tips', head: 'Five small habits that save big', items: ['Plan meals before you shop', 'Wait 48 hours before buying', 'Cancel one unused subscription', 'Brew coffee at home twice a week', 'Round up every purchase into savings'],
    labels: { photos: 'coffee' }, web: 'pennywise.example',
  }),
  pin('pn5t-slant-fitness', 't5PinSlant', 'lime', 'anton-roboto', 'Workout Tips List Pin', ['fitness'], ['workout tips', 'fitness blog', 'home workout', 'exercise', 'blog pin', 'listicle'], {
    kicker: 'Move more', head: 'Four ways to fit in a workout', items: ['Ten squats while the kettle boils', 'Take calls on a walk', 'Stairs, every time', 'A 15-minute stretch before bed'],
    labels: { photos: 'fitness' }, web: 'ironside.example',
  }),
  pin('pn5t-slant-garden', 't5PinSlant', 'mint', 'fredoka-nunito', 'Gardening Tips List Pin', ['nature'], ['gardening tips', 'balcony garden', 'plants', 'blog pin', 'beginner gardener', 'listicle'], {
    kicker: 'Grow your own', head: 'Easy herbs for a sunny windowsill', items: ['Basil: loves warmth and water', 'Mint: keep it in its own pot', 'Chives: snip and it grows back', 'Parsley: slow to start, worth it', 'Thyme: thrives on neglect'],
    labels: { photos: 'plants' }, web: 'leafandloam.example',
  }),
  // ---------- stack ----------
  pin('pn5t-stack-recipe', 't5PinStack', 'coral', 'playfair-lato', 'Two Photo Recipe Blog Pin', ['food'], ['recipe pin', 'food blog', 'baking', 'two photos', 'blog post pin', 'dessert'], {
    kicker: 'Weekend baking', head: 'Brown butter banana bread', sub: 'One bowl, ten minutes of mixing', labels: { photos: 'bakery,bakery' }, web: 'riseandcrumb.example',
  }),
  pin('pn5t-stack-travel', 't5PinStack', 'sky', 'montserrat-opensans', 'Two Photo Travel Guide Pin', ['travel'], ['travel guide', 'city guide', 'two photos', 'blog pin', 'weekend trip', 'itinerary'], {
    kicker: 'City guide', head: '48 hours by the sea', sub: 'Where to eat, swim and watch the sunset', labels: { photos: 'beach,city' }, web: 'openroad.example',
  }),
  pin('pn5t-stack-style', 't5PinStack', 'blush', 'cormorant-vibes', 'Two Photo Style Inspiration Pin', ['fashion'], ['style inspiration', 'outfit ideas', 'fashion blog', 'two photos', 'capsule wardrobe', 'blog pin'], {
    kicker: 'Capsule wardrobe', head: 'Ten pieces, thirty outfits', sub: 'A simple guide to dressing well with less', labels: { photos: 'fashion,shoes', note: '#fbf5f3' }, web: 'threadandtwine.example',
  }),
  pin('pn5t-stack-plants', 't5PinStack', 'forest', 'dmserif-dmsans', 'Two Photo Plant Care Pin', ['nature', 'lifestyle'], ['plant care', 'houseplants', 'two photos', 'blog pin', 'indoor plants', 'guide'], {
    kicker: 'Plant care', head: 'Keep your plants happy in winter', sub: 'Light, water and a little patience', labels: { photos: 'plants,flowers' }, web: 'leafandloam.example',
  }),
  pin('pn5t-stack-coffee', 't5PinStack', 'paper', 'alfa-worksans', 'Two Photo Coffee Guide Pin', ['food'], ['coffee guide', 'cafe', 'barista tips', 'two photos', 'blog pin', 'coffee lover'], {
    kicker: 'Coffee at home', head: 'The perfect pour-over', sub: 'Five steps, one great cup', labels: { photos: 'coffee,coffee' }, web: 'copperkettle.example',
  }),
  // ---------- steps ----------
  pin('pn5t-steps-skincare', 't5PinSteps', 'lavender', 'poppins-dmsans', 'Skincare Routine Steps Pin', ['beauty'], ['skincare routine', 'beauty tips', 'step by step', 'self care', 'blog pin', 'morning routine'], {
    kicker: 'Glow guide', head: 'A simple 4-step skincare routine', items: ['Cleanse|A gentle wash, morning and night.|droplets', 'Tone|Balance and prep the skin.|sparkles', 'Moisturise|Lock in hydration.|heart', 'Protect|SPF every single morning.|sun'],
    web: 'lumiere.example',
  }),
  pin('pn5t-steps-sleep', 't5PinSteps', 'royal', 'jakarta-jakarta', 'Bedtime Routine Steps Pin', ['health'], ['sleep tips', 'bedtime routine', 'wellness', 'step by step', 'blog pin', 'self care'], {
    kicker: 'Sleep better', head: 'Your wind-down routine', items: ['Screens off|One hour before bed.|smartphone', 'Warm drink|Herbal tea or warm milk.|coffee', 'Read|A few pages of a paper book.|book-open', 'Lights out|Same time every night.|moon'],
    web: 'calmharbor.example',
  }),
  pin('pn5t-steps-plant', 't5PinSteps', 'mint', 'fredoka-nunito', 'How to Repot a Plant Steps Pin', ['nature'], ['how to repot', 'plant care', 'gardening', 'step by step', 'tutorial pin', 'houseplants'], {
    kicker: 'Plant tutorial', head: 'How to repot a houseplant', items: ['Water first|A day before, so roots slide out.|droplets', 'Size up|Choose a pot 2–5 cm wider.|ruler', 'Loosen roots|Gently tease out circling roots.|hand', 'Fresh soil|Fill, firm and water well.|sprout', 'Rest|Keep out of strong sun for a week.|sun'],
    web: 'leafandloam.example',
  }),
  pin('pn5t-steps-budget', 't5PinSteps', 'sunshine', 'montserrat-opensans', 'Budget in 4 Steps Pin', ['finance'], ['budgeting', 'money tips', 'step by step', 'personal finance', 'blog pin', 'beginner'], {
    kicker: 'Money basics', head: 'Make a budget in 4 steps', items: ['Add up income|Everything that comes in each month.|wallet', 'List bills|Rent, energy, phone, travel.|receipt', 'Set goals|Savings first, then fun money.|target', 'Check weekly|Five minutes every Sunday.|calendar-check'],
    web: 'pennywise.example',
  }),
  pin('pn5t-steps-coffee', 't5PinSteps', 'terracotta', 'dmserif-dmsans', 'Cold Brew How To Steps Pin', ['food'], ['cold brew', 'coffee recipe', 'how to', 'step by step', 'summer drink', 'blog pin'], {
    kicker: 'Summer sip', head: 'Cold brew at home', items: ['Grind coarse|Like rough sea salt.|coffee', 'Mix|1 part coffee to 8 parts water.|glass-water', 'Wait|12–18 hours in the fridge.|timer', 'Strain & serve|Over ice with a splash of milk.|cup-soda'],
    web: 'copperkettle.example',
  }),
  // ---------- recipe ----------
  pin('pn5t-recipe-pasta', 't5PinRecipe', 'coral', 'playfair-lato', 'Pasta Recipe Card Pin', ['food'], ['recipe card', 'pasta recipe', 'dinner idea', 'food blog', 'ingredients', 'easy recipe'], {
    kicker: 'Weeknight dinner', head: 'Lemon garlic spaghetti', items: ['300 g spaghetti', '3 cloves garlic', '1 lemon', '40 g butter', 'Handful of parsley', 'Parmesan to serve', 'Salt and pepper', 'Chilli flakes'],
    labels: { photos: 'food', time: '20 min', serves: 'Serves 3', level: 'Easy' }, web: 'freshplate.example',
  }),
  pin('pn5t-recipe-cake', 't5PinRecipe', 'blush', 'dmserif-dmsans', 'Cake Recipe Card Pin', ['food'], ['cake recipe', 'baking', 'dessert', 'recipe card', 'food blog', 'ingredients'], {
    kicker: 'Sunday baking', head: 'One-bowl apple cake', items: ['3 apples', '200 g flour', '150 g sugar', '2 eggs', '120 ml oil', '1 tsp cinnamon', '1 tsp baking powder', 'Pinch of salt'],
    labels: { photos: 'bakery', time: '55 min', serves: 'Serves 8', level: 'Easy' }, web: 'riseandcrumb.example',
  }),
  pin('pn5t-recipe-salad', 't5PinRecipe', 'mint', 'poppins-dmsans', 'Salad Recipe Card Pin', ['food', 'health'], ['salad recipe', 'healthy eating', 'lunch idea', 'recipe card', 'vegetarian', 'ingredients'], {
    kicker: 'Fresh lunch', head: 'Crunchy rainbow salad', items: ['Red cabbage', 'Carrots', 'Cucumber', 'Sweetcorn', 'Chickpeas', 'Toasted seeds', 'Lime dressing', 'Fresh mint'],
    labels: { photos: 'produce', time: '15 min', serves: 'Serves 2', level: 'Easy' }, web: 'freshplate.example', cta: 'Save for lunch',
  }),
  pin('pn5t-recipe-soup', 't5PinRecipe', 'terracotta', 'fredoka-nunito', 'Soup Recipe Card Pin', ['food'], ['soup recipe', 'comfort food', 'autumn recipe', 'recipe card', 'vegan', 'ingredients'], {
    kicker: 'Cosy bowls', head: 'Roasted squash soup', items: ['1 butternut squash', '1 onion', '2 cloves garlic', '1 litre stock', '1 tsp smoked paprika', 'Olive oil'],
    labels: { photos: 'food', time: '45 min', serves: 'Serves 4', level: 'Easy' }, web: 'simmer.example',
  }),
  pin('pn5t-recipe-drink', 't5PinRecipe', 'sunshine', 'alfa-worksans', 'Lemonade Recipe Card Pin', ['food'], ['drink recipe', 'lemonade', 'summer recipe', 'recipe card', 'party drink', 'ingredients'], {
    kicker: 'Summer drinks', head: 'Sparkling mint lemonade', items: ['4 lemons', '80 g sugar', '1 litre sparkling water', 'Fresh mint', 'Ice cubes', 'Lemon slices'],
    labels: { photos: 'produce', time: '10 min', serves: 'Serves 6', level: 'Easy' }, web: 'freshplate.example', cta: 'Make it today',
  }),
  // ---------- quote ----------
  pin('pn5t-quote-calm', 't5PinQuote', 'stone', 'cormorant-vibes', 'Calm Quote Pin with Arch Photo', ['motivation'], ['quote pin', 'inspirational quote', 'calm', 'mindfulness', 'arch photo', 'minimal'], {
    quote: 'Slow progress is still progress. Keep going, gently.', author: 'ShobFree Notes', labels: { photos: 'nature' }, web: 'steadysteps.example',
  }),
  pin('pn5t-quote-travel', 't5PinQuote', 'sky', 'playfair-lato', 'Travel Quote Pin with Arch Photo', ['travel', 'motivation'], ['travel quote', 'wanderlust', 'adventure', 'arch photo', 'quote pin', 'inspiration'], {
    quote: 'Collect moments, not things. The view is always worth the climb.', author: 'Open Road Journal', labels: { photos: 'mountain' }, web: 'openroad.example',
  }),
  pin('pn5t-quote-home', 't5PinQuote', 'terracotta', 'dmserif-dmsans', 'Home Quote Pin with Arch Photo', ['lifestyle'], ['home quote', 'cosy', 'family', 'arch photo', 'quote pin', 'warm'], {
    quote: 'Home is where the kettle is always on.', author: 'Nest Living', labels: { photos: 'interior' }, web: 'nestliving.example',
  }),
  pin('pn5t-quote-garden', 't5PinQuote', 'forest', 'cinzel-garamond', 'Garden Quote Pin with Arch Photo', ['nature', 'motivation'], ['garden quote', 'growth', 'nature quote', 'arch photo', 'quote pin', 'green'], {
    quote: 'Plant something today. Your future self will thank you.', author: 'Leaf & Loam', labels: { photos: 'flowers' }, web: 'leafandloam.example',
  }),
  pin('pn5t-quote-coffee', 't5PinQuote', 'paper', 'grotesk-plex', 'Coffee Quote Pin with Arch Photo', ['food', 'humor'], ['coffee quote', 'funny quote', 'morning', 'arch photo', 'quote pin', 'cafe'], {
    quote: 'First coffee. Then we can talk about the plan.', author: 'Copper Kettle', labels: { photos: 'coffee' }, web: 'copperkettle.example',
  }),
  // ---------- checklist ----------
  pin('pn5t-check-packing', 't5PinChecklist', 'ocean', 'poppins-dmsans', 'Beach Packing Checklist Pin', ['travel'], ['packing checklist', 'beach holiday', 'printable', 'travel checklist', 'to do', 'vacation'], {
    kicker: 'Printable', head: 'Beach bag checklist', items: ['Sun cream', 'Hat & sunglasses', 'Towel', 'Swimsuit', 'Water bottle', 'Snacks', 'Book', 'Phone charger', 'Flip-flops'],
    labels: { photos: 'beach', done: '2' }, brand: 'Open Road Journal', web: 'openroad.example',
  }),
  pin('pn5t-check-clean', 't5PinChecklist', 'mint', 'fredoka-nunito', 'Spring Cleaning Checklist Pin', ['lifestyle'], ['cleaning checklist', 'spring cleaning', 'printable', 'home organisation', 'chores', 'to do list'], {
    kicker: 'Fresh start', head: 'Spring clean checklist', items: ['Wash windows', 'Clear the fridge', 'Dust shelves', 'Wash cushion covers', 'Sort the wardrobe', 'Clean the oven', 'Tidy the garden', 'Donate old clothes'],
    labels: { photos: 'interior', round: '1' }, brand: 'Nest Living', web: 'nestliving.example',
  }),
  pin('pn5t-check-baby', 't5PinChecklist', 'candy', 'poppins-dmsans', 'New Baby Hospital Bag Checklist Pin', ['kids', 'lifestyle'], ['hospital bag', 'baby checklist', 'new parents', 'printable', 'pregnancy', 'to do'], {
    kicker: 'For new parents', head: 'Hospital bag checklist', items: ['Baby clothes in two sizes', 'Nappies & wipes', 'Blanket', 'Car seat', 'Snacks', 'Phone charger', 'Comfy clothes', 'Toiletries', 'Documents'],
    labels: { round: '1' }, brand: 'Little Nest Club', web: 'littlenest.example',
  }),
  pin('pn5t-check-move', 't5PinChecklist', 'slate', 'jakarta-jakarta', 'Moving Day Checklist Pin', ['real-estate', 'lifestyle'], ['moving checklist', 'new home', 'printable', 'relocation', 'to do list', 'moving day'], {
    kicker: 'Printable', head: 'Moving day checklist', items: ['Take meter readings', 'Pack an essentials box', 'Label every box', 'Check every cupboard', 'Hand over the keys', 'Change your address', 'Meet the neighbours'],
    labels: { photos: 'homes', done: '1' }, brand: 'Keystone Homes', web: 'keystonehomes.example',
  }),
  pin('pn5t-check-selfcare', 't5PinChecklist', 'lavender', 'dmserif-dmsans', 'Self Care Sunday Checklist Pin', ['health', 'lifestyle'], ['self care checklist', 'sunday reset', 'wellness', 'printable', 'routine', 'to do'], {
    kicker: 'Sunday reset', head: 'Self-care checklist', items: ['Sleep in a little', 'Long walk outside', 'Cook something fresh', 'Call a friend', 'Tidy one drawer', 'Plan the week', 'Bath and early night'],
    labels: { photos: 'flowers', round: '1' }, brand: 'Bloom Daily', web: 'bloomdaily.example',
  }),
];
