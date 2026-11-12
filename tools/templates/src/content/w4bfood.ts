/** W4-B food & drink templates (English). Restaurants, people, numbers and sites are fictional. */
import type { Entry } from '../catalog.ts';
import { def } from './def.ts';

const ig = def('instagram-post'), fb = def('facebook-post'), st = def('story'), pin = def('pinterest-pin');
const sa = def('sale'), bn = def('banner'), fl = def('flyer'), po = def('poster'), cp = def('coupon'), pl = def('price-list');
const T = (...t: string[]) => ['topic:food', ...t];

export const W4B_FOOD: Entry[] = [
  ig('ig4b-recipe-curry', 'b4Recipe', 'paper', 'dmserif-dmsans', ['Curry recipe post', 'কারি রেসিপি পোস্ট'], T('recipe', 'curry', 'cooking'), 'en', {
    kicker: 'Weeknight dinner', head: 'Thai red curry in 25 minutes', sub: 'Creamy, mildly spicy and loaded with vegetables.', stats: [{ v: '25', l: 'min' }, { v: '4', l: 'servings' }, { v: '520', l: 'kcal' }],
    items: ['2 tbsp red curry paste', '400 ml coconut milk', '300 g chicken thigh', '1 red pepper, sliced', '1 cup green beans', 'Fresh basil and lime'], brand: 'Sunday Pantry', web: 'sundaypantry.example', labels: { photo: 'food-09', ingredients: 'Ingredients' },
  }),
  ig('ig4b-spot-biryani', 'b4Spotlight', 'midnight', 'playfair-lato', ['Dish of the day post', 'আজকের বিশেষ খাবার পোস্ট'], T('restaurant', 'special', 'biryani'), 'en', {
    brand: 'Saffron Table', kicker: "Chef's special", head: 'Slow-cooked lamb biryani', sub: 'Aged basmati, saffron, fried onions and a side of cucumber raita.', price: '$16', time: 'Fridays only', place: '21 Spice Lane', labels: { photo: 'food-05' },
  }),
  ig('ig4b-spot-latte', 'b4Spotlight', 'terracotta', 'dmserif-dmsans', ['Coffee special post', 'কফি স্পেশাল পোস্ট'], T('coffee', 'cafe', 'drinks', 'special'), 'en', {
    brand: 'Crumb Club Café', kicker: 'Seasonal menu', head: 'Maple oat latte', sub: 'Double espresso, steamed oat milk and a drizzle of real maple.', price: '$4.80', time: 'Until the end of November', labels: { photo: 'coffee-07' },
  }, 'ig-portrait'),
  ig('ig4b-hero-juice', 'b4ProductHero', 'sunshine', 'fredoka-nunito', ['Fresh juice product post', 'ফ্রেশ জুস পোস্ট'], T('drinks', 'juice', 'healthy'), 'en', {
    brand: 'Squeeze Bar', kicker: 'Cold pressed', head: 'Sunshine in a bottle', sub: 'Orange, mango and passion fruit. Nothing else.', price: '$5', off: '350 ml', cta: 'Order for pickup', web: 'squeezebar.example', labels: { photo: 'food-15' },
  }),
  ig('ig4b-bundle-brunch', 'b4Bundle', 'coral', 'fredoka-nunito', ['Brunch combo post', 'ব্রাঞ্চ কম্বো পোস্ট'], T('brunch', 'combo', 'cafe'), 'en', {
    kicker: 'Weekend brunch', head: 'Pick your perfect pair', items: ['Butter croissant|$4', 'Flat white|$4.50', 'Fruit bowl|$6'], price: '$11', off: 'Save $3.50', cta: 'See the menu', labels: { photo: 'bakery', total: 'Combo price' },
  }),
  ig('ig4b-review-pizza', 'b4Review', 'crimson', 'alfa-worksans', ['Restaurant review post', 'রেস্টুরেন্ট রিভিউ পোস্ট'], T('review', 'restaurant', 'testimonial'), 'en', {
    quote: 'Crust like a cloud, sauce like a holiday. We drove forty minutes and would do it again.', author: 'The Okafor family', role: 'Dined in on a Saturday', brand: 'Forno Nove', labels: { photo: 'food-13' },
  }),
  fb('fb4b-recipe-bowl', 'b4Recipe', 'mint', 'poppins-dmsans', ['Rice bowl recipe post', 'রাইস বোল রেসিপি পোস্ট'], T('recipe', 'healthy', 'lunch'), 'en', {
    kicker: 'Meal prep', head: 'Ginger soy rice bowls', stats: [{ v: '30', l: 'min' }, { v: '3', l: 'lunches' }, { v: '480', l: 'kcal' }],
    items: ['1 cup jasmine rice', '250 g tofu or pork', '2 tbsp soy sauce', '1 tbsp grated ginger', 'Pak choi and spring onion', 'Sesame seeds to finish'], brand: 'Sunday Pantry', web: 'sundaypantry.example', labels: { photo: 'food-13', ingredients: 'Ingredients' },
  }, 'fb-portrait'),
  fb('fb4b-timetable-market', 'b4Timetable', 'terracotta', 'alfa-worksans', ['Food market schedule post', 'ফুড মার্কেট সময়সূচি পোস্ট'], T('market', 'schedule', 'street food'), 'en', {
    kicker: 'Harbour Night Market', head: 'Who is cooking this week', sub: 'Open Thursday to Sunday, 5 PM till late.',
    items: ['Thu|Taco Hermanos|Dumpling Den', 'Fri|Smoke & Salt BBQ|Green Bowl', 'Sat|Forno Nove pizza|Bao Bros', 'Sun|Curry Cart|Sweet Spot churros'], place: 'Pier 4', web: 'harbournights.example',
  }),
  fb('fb4b-perks-catering', 'b4Perks', 'forest', 'dmserif-dmsans', ['Catering services post', 'ক্যাটারিং সার্ভিস পোস্ট'], T('catering', 'services', 'events'), 'en', {
    kicker: 'Saffron Table Catering', head: 'Feed the party, skip the stress', items: ['Menus for 20 to 500|Buffet or plated', 'Tasting session|Free for bookings over 50', 'Dietary options|Vegan, halal, gluten-free', 'Staff included|We set up and clear away'], icons: ['lucide:utensils', 'lucide:chef-hat', 'lucide:leaf', 'lucide:users'], brand: 'Saffron Table', web: 'saffrontable.example',
  }, 'fb-portrait'),
  fb('fb4b-stat-water', 'b4StatDonut', 'ocean', 'jakarta-jakarta', ['Hydration fact post', 'পানি পানের তথ্য পোস্ট'], T('health', 'drinks', 'education', 'topic:health'), 'en', {
    brand: 'Squeeze Bar', kicker: 'Did you know', stats: [{ v: '60%', l: 'of your body' }], head: 'Water makes up about 60% of an adult body', sub: 'Keep a bottle within reach, add fruit slices for flavour and drink a glass with every meal.', note: 'General information, not medical advice.',
  }),
  st('st4b-spot-dessert', 'b4Spotlight', 'dusk', 'playfair-lato', ['Dessert special story', 'ডেজার্ট স্পেশাল স্টোরি'], T('story', 'dessert', 'bakery'), 'en', {
    brand: 'Crumb Club', kicker: 'Sweet of the week', head: 'Pistachio cream croissant', sub: 'Baked at 7 AM, gone by noon.', price: '$5.50', time: 'Daily from 7 AM', place: 'All three cafés', labels: { photo: 'bakery-04' },
  }, 'story'),
  st('st4b-vote-coffee', 'b4StoryVote', 'terracotta', 'fredoka-nunito', ['Coffee this or that story', 'কফি ভোট স্টোরি'], T('story', 'coffee', 'poll'), 'en', {
    kicker: 'Coffee poll', head: 'Hot or iced?', items: ['Hot latte|Cosy and classic', 'Iced latte|Cold and bold'], brand: 'Crumb Club Café', labels: { photo: 'coffee-06', photo2: 'coffee-14' },
  }, 'story'),
  st('st4b-shop-honey', 'b4StoryShop', 'sunshine', 'dmserif-dmsans', ['Honey shop story', 'মধুর শপ স্টোরি'], T('story', 'grocery', 'honey'), 'en', {
    brand: 'Hive & Hollow', kicker: 'New harvest', head: 'Raw wildflower honey', sub: 'Unfiltered, from our own hives, 500 g jar', price: '$12', cta: 'Tap to order', labels: { photo: 'produce' },
  }, 'story'),
  st('st4b-recipe-smoothie', 'b4Recipe', 'candy', 'fredoka-nunito', ['Smoothie recipe story', 'স্মুদি রেসিপি স্টোরি'], T('story', 'recipe', 'drinks', 'smoothie'), 'en', {
    kicker: '5-minute breakfast', head: 'Berry oat smoothie', stats: [{ v: '5', l: 'min' }, { v: '1', l: 'glass' }, { v: '310', l: 'kcal' }],
    items: ['1 cup frozen berries', '1 banana', '2 tbsp oats', '1 cup milk of choice', '1 tsp honey', 'Ice to taste'], brand: 'Squeeze Bar', labels: { photo: 'food-17', ingredients: 'Blend together' },
  }, 'story'),
  st('st4b-perks-delivery', 'b4Perks', 'coral', 'poppins-dmsans', ['Food delivery perks story', 'ফুড ডেলিভারি স্টোরি'], T('story', 'delivery', 'restaurant'), 'en', {
    kicker: 'Forno Nove delivers', head: 'Pizza at your door, still hot', items: ['30-minute delivery|Or your next pizza is free', 'Insulated boxes|Crisp crust, every time', 'Track your rider|Live in the app', 'Zero-fee Tuesdays|No delivery charge'], icons: ['lucide:truck', 'lucide:package', 'lucide:map-pin', 'lucide:tag'], brand: 'Forno Nove', web: 'fornonove.example',
  }, 'story'),
  pin('pin4b-recipe-pancakes', 'b4PinRecipe', 'paper', 'dmserif-dmsans', ['Pancake recipe pin', 'প্যানকেক রেসিপি পিন'], T('pinterest', 'recipe', 'breakfast'), 'en', {
    kicker: 'Sunday breakfast', head: 'Fluffy buttermilk pancakes', stats: [{ v: '10 min', l: 'Prep' }, { v: '15 min', l: 'Cook' }, { v: '8', l: 'Pancakes' }],
    items: ['2 cups flour', '2 tbsp sugar', '2 tsp baking powder', '2 cups buttermilk', '2 eggs', '3 tbsp melted butter'], labels: { photo: 'bakery-07', list1: 'Ingredients', list2: 'Method', steps: 'Whisk the dry ingredients|Beat in buttermilk, eggs and butter|Rest the batter 5 minutes|Cook on a medium pan until bubbles form, then flip' }, web: 'sundaypantry.example',
  }, 'pinterest'),
  pin('pin4b-list-coffee', 'b4PinList', 'terracotta', 'alfa-worksans', ['Coffee at home pin', 'ঘরে কফি পিন'], T('pinterest', 'coffee', 'tips'), 'en', {
    kicker: 'Barista at home', head: '3 tips for café-level coffee', items: ['Buy whole beans and grind right before brewing', 'Use water just off the boil, about 94 °C', 'Weigh it: 15 g coffee to 250 g water'], web: 'crumbclub.example', labels: { photo1: 'coffee-12', photo2: 'coffee-05', photo3: 'coffee-03' },
  }, 'pinterest'),
  sa('sa4b-echo-pizza', 'b4SaleEcho', 'crimson', 'anton-roboto', ['Pizza deal echo post', 'পিৎজা অফার পোস্ট'], T('sale', 'pizza', 'restaurant'), 'en', {
    brand: 'Forno Nove', off: '2 FOR 1', kicker: 'Tuesday deal', head: 'Every large pizza, all day', date: 'Dine in or collect · Tuesdays only', cta: 'Order now',
  }),
  sa('sa4b-receipt-grocery', 'b4SaleReceipt', 'mint', 'grotesk-plex', ['Grocery deals receipt post', 'গ্রোসারি অফার পোস্ট'], T('sale', 'grocery', 'supermarket'), 'en', {
    brand: 'Green Basket Market', head: 'This week at Green Basket', items: ['Avocados, 4 pack|$5.99|$3.99', 'Free-range eggs, 12|$6.49|$4.99', 'Sourdough loaf|$5.50|$3.80', 'Strawberries, 400 g|$4.99|$2.99'], off: '$7.21', date: 'Wednesday to Tuesday · while stocks last', labels: { total: 'You save' },
  }, 'fb-portrait'),
  sa('sa4b-sun-icecream', 'b4SaleSun', 'candy', 'fredoka-nunito', ['Ice cream summer offer', 'আইসক্রিম অফার পোস্ট'], T('sale', 'ice cream', 'summer'), 'en', {
    brand: 'Scoop Shack', kicker: 'Heatwave happy hour', off: '$2 SCOOPS', head: 'Every flavour, 3 to 5 PM', date: 'Weekdays in July', cta: 'Find a shack',
  }),
  sa('sa4b-tag-bakery', 'b4SaleTag', 'terracotta', 'dmserif-dmsans', ['Bakery evening offer post', 'বেকারি অফার পোস্ট'], T('sale', 'bakery', 'zero waste'), 'en', {
    brand: 'Crumb Club', kicker: 'After 6 PM', off: 'HALF', sub: 'price bread', head: 'Fresh today, still lovely tonight', date: 'Every evening at all cafés', cta: 'Find a café',
  }, 'story'),
  bn('bn4b-photo-restaurant', 'b4BannerPhoto', 'forest', 'playfair-lato', ['Restaurant web banner', 'রেস্টুরেন্ট ওয়েব ব্যানার'], T('banner', 'restaurant', 'web'), 'en', {
    brand: 'Saffron Table', kicker: 'Book a table', head: 'Dinner worth dressing up for', sub: 'Seasonal tasting menu, Thursday to Sunday', cta: 'Reserve now', labels: { photo: 'food-01' },
  }, 'web-banner'),
  bn('bn4b-trio-bakery', 'b4BannerTrio', 'terracotta', 'dmserif-dmsans', ['Bakery products cover banner', 'বেকারি কভার ব্যানার'], T('banner', 'bakery'), 'en', {
    kicker: 'Crumb Club', head: 'Baked before sunrise', off: 'Order by 9 PM', cta: 'Pre-order', items: ['Croissant|$4', 'Sourdough|$7', 'Cinnamon bun|$4.50'], labels: { photo: 'bakery' },
  }, 'fb-cover'),
  fl('fl4b-opening-cafe', 'b4FlyerOpening', 'terracotta', 'alfa-worksans', ['Café opening flyer', 'ক্যাফে উদ্বোধন ফ্লায়ার'], T('flyer', 'cafe', 'grand opening'), 'en', {
    kicker: 'Now brewing', head: 'Crumb Club Café, Riverside', sub: 'Our third café: bigger tables, the same croissants.', items: ['Free coffee 7–9 AM', 'Kids eat free all weekend', 'Live acoustic sets', 'Loyalty card double stamps'], icons: ['lucide:coffee', 'lucide:baby', 'lucide:guitar', 'lucide:star'], date: 'Saturday 4 October', time: '7 AM – 6 PM', place: '9 Riverside Walk', labels: { day: '04', month: 'Oct', week: 'Saturday', photo: 'interior-10' },
  }, 'a5'),
  fl('fl4b-packages-catering', 'b4FlyerPackages', 'forest', 'dmserif-dmsans', ['Catering packages flyer', 'ক্যাটারিং প্যাকেজ ফ্লায়ার'], T('flyer', 'catering', 'events'), 'en', {
    brand: 'Saffron Table', kicker: 'Catering packages', head: 'Celebrations, sorted',
    stats: [{ v: '$18', l: 'Classic|per guest' }, { v: '$26', l: 'Signature|per guest' }, { v: '$38', l: 'Feast|per guest' }],
    items: ['Two mains and two sides', 'Fresh breads and chutneys', 'Dessert table', 'Plates, cutlery and napkins', 'Setup and clean-up', 'Vegetarian options'], note: 'Minimum 20 guests. Book two weeks ahead.', phone: '+1 555 0124', web: 'saffrontable.example', labels: { photo: 'food-02', includes: 'Every package includes' },
  }, 'a4'),
  fl('fl4b-classes-cooking', 'b4FlyerClasses', 'coral', 'fredoka-nunito', ['Cooking class flyer', 'রান্নার ক্লাস ফ্লায়ার'], T('flyer', 'cooking class', 'workshop'), 'en', {
    brand: 'Sunday Pantry Kitchen', kicker: 'Hands-on, aprons provided', head: 'Cook with us', sub: 'Small classes, big flavours, and you eat everything you make.',
    items: ['Mon|6 PM|Fresh pasta from scratch', 'Wed|6 PM|Thai curries', 'Fri|6 PM|Dumplings night', 'Sat|11 AM|Bread baking basics'], stats: [{ v: '$55', l: 'Per class' }, { v: '$95', l: 'Bring a friend' }],
    place: '14 Larder Street', phone: '+1 555 0139', web: 'sundaypantry.example', labels: { photo: 'food-08' },
  }, 'a5'),
  po('po4b-frame-foodfest', 'b4PosterFrame', 'sunshine', 'alfa-worksans', ['Food festival poster', 'ফুড ফেস্টিভ্যাল পোস্টার'], T('poster', 'festival', 'street food', 'topic:celebration'), 'en', {
    brand: 'Harbour Night Market', kicker: 'Three days of flavour', head: 'Street Food Festival', sub: '40 stalls, live music and a chilli-eating contest.', date: '15–17 August', place: 'Pier 4', cta: 'Free entry', labels: { photo: 'food-22' },
  }, 'a3'),
  po('po4b-seminar-food', 'b4PosterSeminar', 'paper', 'dmserif-dmsans', ['Food business workshop poster', 'ফুড বিজনেস ওয়ার্কশপ পোস্টার'], T('poster', 'workshop', 'business', 'topic:business'), 'en', {
    brand: 'Kitchen Founders', kicker: 'One-day workshop', head: 'From home kitchen to food business', sub: 'Pricing, permits, packaging and finding your first 100 customers.',
    items: ['Lena Ortiz|Founder, Green Bowl', 'Sam Achebe|Food safety consultant', 'Mei Tanaka|Packaging designer', 'Ravi Menon|Small business accountant'], date: 'Saturday 22 November', time: '10 AM – 4 PM', place: 'Riverside Community Hall', cta: 'Book a seat', price: '$49 incl. lunch',
  }, 'a4'),
  pl('pl4b-board-coffee', 'b4PriceBoard', 'forest', 'cormorant-vibes', ['Coffee menu price board', 'কফি মেনু প্রাইস বোর্ড'], T('price list', 'coffee', 'cafe', 'menu'), 'en', {
    brand: 'Crumb Club Café', head: 'Coffee', sub: 'Oat, almond and soy milk at no extra cost', items: ['Espresso|$2.80', 'Flat white|$4.20', 'Cappuccino|$4.20', 'Maple oat latte|$4.80|Seasonal', 'Cold brew|$4.50|Steeped for 18 hours', 'Hot chocolate|$4.00'], note: 'Ask about our single-origin pour-over',
  }, 'a4'),
  pl('pl4b-tiers-mealplan', 'b4PriceTiers', 'mint', 'poppins-dmsans', ['Meal plan pricing', 'মিল প্ল্যান প্রাইসিং'], T('price list', 'meal plan', 'subscription', 'healthy'), 'en', {
    kicker: 'Green Bowl meal plans', head: 'Lunch, handled', sub: 'Fresh bowls delivered to your office, Monday to Friday.',
    stats: [{ v: '$49', l: 'Starter' }, { v: '$89', l: 'Everyday' }, { v: '$119', l: 'Team' }], labels: { per: '/week', badge: 'Most popular' },
    items: ['Free delivery|1|1|1', 'Pick your bowls|0|1|1', 'Snack box|0|1|1', 'Pause any week|1|1|1', 'Team of five|0|0|1'], note: 'Cancel anytime', web: 'greenbowl.example',
  }, 'fb-post'),
  cp('cp4b-ticket-pizza', 'b4CouponTicket', 'crimson', 'alfa-worksans', ['Pizza coupon', 'পিৎজা কুপন'], T('coupon', 'pizza', 'restaurant'), 'en', {
    brand: 'Forno Nove', off: 'FREE', head: 'Garlic bread with any large pizza', date: 'Collection or delivery · until 30 November', cta: 'GARLIC',
  }, 'envelope-dl'),
  cp('cp4b-cut-grocery', 'b4CouponCut', 'mint', 'grotesk-plex', ['Grocery coupon', 'গ্রোসারি কুপন'], T('coupon', 'grocery', 'supermarket'), 'en', {
    brand: 'Green Basket Market', off: '$10', kicker: 'Off a $60 shop', head: 'Fill the fridge for less this week', date: 'One per household · expires Sunday', cta: 'BASKET10',
  }, 'postcard'),
];
