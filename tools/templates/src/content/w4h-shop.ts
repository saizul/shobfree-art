/** W4-H menus, price lists, service flyers and posters. All businesses, prices and contacts are fictional. */
import type { Entry } from '../catalog.ts';
import { hh } from './w4h-def.ts';

const mn = hh('menu');
const pc = hh('price-list');
const fl = hh('flyer');
const po = hh('poster');

export const W4H_MENUS: Entry[] = [
  mn('mn4h-cafe-morning', 'h4MenuCafe', 'terracotta', 'dmserif-dmsans', 'Café menu with arch photo (coffee & brunch)', ['topic:food', 'cafe menu', 'coffee menu', 'brunch', 'coffee shop', 'breakfast'], {
    kicker: 'Coffee · Brunch · Bakes', head: 'Morning Ritual Café', sub: 'Small-batch coffee roasted down the road and brunch made to order.', time: 'Open daily 7 am – 4 pm', brand: 'Morning Ritual Café', place: '18 Mill Street', phone: '+1 555 0123', web: 'morningritual.example', labels: { photo: 'coffee' },
    items: ['# Coffee', 'Espresso|Double shot, rich crema|3.2', 'Flat white|Velvety milk, double ristretto|4.2', 'Oat latte|Barista oat milk|4.6', 'Cold brew|Steeped for 18 hours|4.8', '# Brunch', 'Avocado toast|Sourdough, chilli, lime, seeds|11', 'Shakshuka|Spiced tomatoes, eggs, herbs|13', 'Granola bowl|Yogurt, berries, honey|9', '# Bakes', 'Cardamom bun|Baked every morning|4', 'Banana bread|With salted butter|4.5'],
  }),
  mn('mn4h-cafe-tea', 'h4MenuCafe', 'mint', 'cormorant-vibes', 'Tea room menu (afternoon tea)', ['topic:food', 'tea menu', 'afternoon tea', 'tea room', 'cafe menu', 'elegant'], {
    kicker: 'Loose-leaf teas & cakes', head: 'The Green Teapot', sub: 'Afternoon tea served on vintage china, every day from noon.', time: 'Tue – Sun · 11 am – 6 pm', place: '4 Garden Row', phone: '+1 555 0155', web: 'greenteapot.example', labels: { photo: 'tea' },
    items: ['# Teas', 'English breakfast|Malty and bold|3.5', 'Jasmine pearls|Delicate, floral|4.2', 'Mint & lemongrass|Caffeine free|3.8', 'Chai latte|House spice blend|4.5', '# Afternoon tea', 'Classic set|Sandwiches, scones, cakes|24', 'Cream tea|Two scones, jam, cream|9', '# Cakes', 'Lemon drizzle|Slice|4.5', 'Victoria sponge|Slice|4.8'],
  }),
  mn('mn4h-cafe-juice', 'h4MenuCafe', 'sunshine', 'fredoka-nunito', 'Juice bar menu', ['topic:food', 'topic:health', 'juice bar', 'smoothie menu', 'healthy drinks', 'cafe menu'], {
    kicker: 'Fresh · Cold-pressed · Vegan', head: 'Squeeze Juice Bar', sub: 'Pressed to order from fruit and veg delivered every morning.', time: 'Mon – Sat · 8 am – 7 pm', place: 'Unit 3, Harbour Market', phone: '+1 555 0177', web: 'squeeze.example', labels: { photo: 'produce' },
    items: ['# Juices', 'Green glow|Kale, apple, cucumber, lime|6', 'Sunrise|Orange, carrot, ginger|5.5', 'Beet it|Beetroot, apple, lemon|5.5', '# Smoothies', 'Berry blast|Berries, banana, oat milk|6.5', 'Tropical|Mango, pineapple, coconut|6.5', 'Peanut power|Banana, peanut, cacao|7', '# Bowls', 'Açaí bowl|Granola, fruit, coconut|9'],
  }),
  mn('mn4h-cafe-bakery', 'h4MenuCafe', 'blush', 'playfair-lato', 'Bakery menu board', ['topic:food', 'bakery menu', 'pastries', 'patisserie', 'cakes', 'cafe menu'], {
    kicker: 'Baked fresh every morning', head: 'Rosewood Bakery', sub: 'Butter, flour, patience — and a little bit of magic.', time: 'Wed – Sun · 7:30 am – 3 pm', place: '62 Rosewood Lane', phone: '+1 555 0161', web: 'rosewoodbakery.example', labels: { photo: 'bakery' },
    items: ['# Pastries', 'Butter croissant|Laminated over three days|3.6', 'Pain au chocolat|Dark chocolate batons|4', 'Almond twice-baked|Frangipane, flaked almonds|4.6', '# Breads', 'Country sourdough|800 g loaf|7', 'Seeded rye|Dense and nutty|6.5', '# Cakes', 'Pistachio rose|Slice|5.5', 'Carrot cake|Cream cheese frosting|5'],
  }),
  mn('mn4h-bistro-dinner', 'h4MenuBistro', 'ivory', 'cinzel-garamond', 'Classic restaurant dinner menu', ['topic:food', 'restaurant menu', 'dinner menu', 'fine dining', 'bistro', 'elegant'], {
    kicker: 'Dinner menu', head: 'Maison Laurel', sub: 'Seasonal cooking from the market, served with care.', note: 'Please tell us about any allergies. A discretionary 12% service charge is added to tables of six or more.', place: '9 Quay Street', phone: '+1 555 0108', web: 'maisonlaurel.example',
    items: ['# Starters', 'French onion soup|Gruyère crouton|9', 'Burrata|Heirloom tomatoes, basil oil|12', 'Smoked trout pâté|Pickled cucumber, rye toast|11', '# Mains', 'Roast chicken|Tarragon jus, pommes purée|24', 'Pan-fried sea bass|Fennel, citrus beurre blanc|28', 'Wild mushroom risotto|Aged parmesan|21', 'Steak frites|Peppercorn sauce|32', '# Desserts', 'Crème brûlée|Vanilla bean|8', 'Chocolate fondant|Salted caramel ice cream|9', 'Cheese board|Three regional cheeses|13'],
  }),
  mn('mn4h-bistro-italian', 'h4MenuBistro', 'paper', 'playfair-lato', 'Italian trattoria menu', ['topic:food', 'italian restaurant', 'pasta menu', 'pizza', 'trattoria', 'restaurant menu'], {
    kicker: 'Trattoria · since 2009', head: 'Nonna Bianca', sub: 'Fresh pasta rolled every morning. Wood-fired pizza every night.', note: 'Gluten-free pasta available on request.', place: '27 Vine Street', phone: '+1 555 0139', web: 'nonnabianca.example', labels: { cols: '2' },
    items: ['# Antipasti', 'Bruschetta|Tomato, garlic, basil|7', 'Arancini|Saffron, mozzarella|8', '# Pasta', 'Tagliatelle ragù|Slow-cooked beef & pork|16', 'Cacio e pepe|Pecorino, black pepper|14', 'Pesto trofie|Basil, pine nuts, beans|15', '# Pizza', 'Margherita|Tomato, fior di latte|12', 'Diavola|Spicy salami, chilli honey|15', 'Funghi|Mushrooms, thyme, taleggio|15', '# Dolci', 'Tiramisù|Classic|7', 'Panna cotta|Berry compote|7'],
  }),
  mn('mn4h-bistro-wedding', 'h4MenuBistro', 'blush', 'cormorant-vibes', 'Wedding dinner menu card', ['topic:love', 'topic:food', 'wedding menu', 'dinner menu', 'reception', 'elegant menu'], {
    kicker: 'The wedding of', head: 'Clara & James', sub: 'Saturday 12 June 2027 · Ashcombe House', note: 'Vegetarian and gluten-free options have been prepared for guests who requested them.', labels: { cols: '1' },
    items: ['# To begin', 'Chilled pea & mint soup|Crème fraîche, pea shoots|', '# Main', 'Herb-crusted lamb|Dauphinoise, spring greens|', 'Or: Wild mushroom wellington|Red wine jus|', '# Dessert', 'Lemon tart|Raspberries, vanilla cream|', '# To finish', 'Coffee, tea & petits fours||'],
  }),
  mn('mn4h-bistro-cocktail', 'h4MenuBistro', 'royal', 'cinzel-garamond', 'Cocktail bar drinks menu', ['topic:food', 'topic:music', 'cocktail menu', 'bar menu', 'drinks list', 'night'], {
    kicker: 'Drinks list', head: 'The Velvet Room', sub: 'House cocktails, crafted slowly.', note: 'Please drink responsibly. Alcohol-free versions of every cocktail are available.', place: '3 Lantern Alley', phone: '+1 555 0190',
    items: ['# Signatures', 'Midnight garden|Gin, elderflower, cucumber, tonic|12', 'Smoke & honey|Bourbon, honey, smoked bitters|13', 'Golden hour|Rum, passion fruit, lime|12', '# Classics', 'Old fashioned|Bourbon, sugar, bitters|11', 'Negroni|Gin, vermouth, bitter aperitif|11', 'Margarita|Tequila, triple sec, lime|11', '# Zero proof', 'Garden spritz|Elderflower, soda, mint|7', 'Ginger fizz|Ginger, lime, honey|7'],
  }),
  mn('mn4h-rack-takeaway', 'h4MenuRack', 'crimson', 'anton-roboto', 'Takeaway menu rack card (DL)', ['topic:food', 'takeaway menu', 'rack card', 'burger menu', 'delivery menu', 'fast food'], {
    brand: 'Brick & Bun', kicker: 'Burgers · Fries · Shakes', time: 'Mon – Sun · 11 am – 11 pm · Free delivery over $25', phone: '+1 555 0114', web: 'brickandbun.example', labels: { photo: 'food' },
    items: ['# Burgers', 'Classic smash|Double patty, cheese, pickles|9.5', 'Crispy chicken|Hot honey, slaw|9', 'Garden burger|Black bean, avocado|8.5', '# Sides', 'Skin-on fries||3.5', 'Sweet potato fries||4', 'Onion rings||4', '# Shakes', 'Vanilla, chocolate or strawberry||5'],
  }, 'dl'),
  mn('mn4h-rack-coffee', 'h4MenuRack', 'paper', 'dmserif-dmsans', 'Coffee menu rack card (DL)', ['topic:food', 'coffee menu', 'rack card', 'cafe', 'drinks menu', 'dl menu'], {
    brand: 'Copper Kettle', kicker: 'Coffee roasters', time: 'Weekdays 7–5 · Weekends 8–4', phone: '+1 555 0135', web: 'copperkettle.example', labels: { photo: 'coffee' },
    items: ['# Coffee', 'Espresso||3', 'Americano||3.4', 'Cappuccino||4', 'Mocha||4.6', '# Not coffee', 'Hot chocolate||4', 'Chai latte||4.2', '# Food', 'Toasted sandwich|Ham & cheese or veggie|7', 'Pastry of the day||3.8'],
  }, 'dl'),
  mn('mn4h-rack-sushi', 'h4MenuRack', 'midnight', 'grotesk-plex', 'Sushi bar menu rack card', ['topic:food', 'sushi menu', 'japanese restaurant', 'rack card', 'takeaway', 'dl menu'], {
    brand: 'Koi Sushi Bar', kicker: 'Fresh fish daily', time: 'Tue – Sun · noon – 10 pm', phone: '+1 555 0172', web: 'koisushi.example', labels: { photo: 'food' },
    items: ['# Rolls (8 pcs)', 'Salmon avocado||9', 'Spicy tuna||10', 'Veggie crunch||8', '# Nigiri (2 pcs)', 'Salmon||5', 'Tuna||6', '# Bowls', 'Teriyaki chicken don||12', 'Poke bowl|Salmon, rice, edamame|13'],
  }, 'dl'),
  mn('mn4h-rack-icecream', 'h4MenuRack', 'candy', 'fredoka-nunito', 'Ice cream parlour menu card', ['topic:food', 'topic:kids', 'ice cream menu', 'dessert menu', 'gelato', 'rack card'], {
    brand: 'Scoops & Sprinkles', kicker: 'Small-batch ice cream', time: 'Every day · noon – 9 pm', phone: '+1 555 0116', web: 'scoops.example', labels: { photo: 'bakery' },
    items: ['# Scoops', 'One scoop||3', 'Two scoops||5', 'Three scoops||6.5', '# Flavours', 'Vanilla bean · Chocolate|Strawberry · Pistachio|', '# Treats', 'Sundae|Two scoops, sauce, cream|7', 'Milkshake||5.5', 'Waffle cone||+1'],
  }, 'dl'),
  mn('mn4h-grid-brunch', 'h4MenuGrid', 'coral', 'poppins-dmsans', 'Brunch menu with dish photos', ['topic:food', 'brunch menu', 'photo menu', 'restaurant menu', 'breakfast', 'cafe'], {
    kicker: 'Weekend brunch', head: 'Sunny Side Kitchen', time: 'Sat & Sun\n9 am – 3 pm', place: '41 Beach Road', phone: '+1 555 0127', web: 'sunnyside.example', labels: { photos: 'food|bakery|food|coffee|produce|bakery' },
    items: ['# Plates', 'Eggs Benedict|Ham, hollandaise, muffin|13', 'Buttermilk pancakes|Berries, maple|11', 'Big breakfast|Eggs, beans, toast, mushrooms|15', 'Halloumi stack|Avocado, chilli jam|13', 'Fruit & yogurt|Granola, honey|9', 'French toast|Brioche, caramel banana|12', '# Drinks', 'Flat white||4', 'Fresh orange||4.5', 'Iced tea||3.5', '# Sides', 'Bacon||3', 'Sourdough toast||2.5', 'Hash browns||3.5'],
  }),
  mn('mn4h-grid-street', 'h4MenuGrid', 'lime', 'bebas-inter', 'Street food menu with photos (dark)', ['topic:food', 'street food', 'food truck menu', 'photo menu', 'dark menu', 'tacos'], {
    kicker: 'Food truck', head: 'Fuego Street Kitchen', time: 'Thu – Sun\n5 pm – late', place: 'Find us at Riverside Market', phone: '+1 555 0181', web: 'fuego.example', labels: { photos: 'food|food|food|produce|food|food' },
    items: ['# Favourites', 'Birria tacos|Slow-cooked beef, consommé|11', 'Fish tacos|Crispy cod, lime slaw|10', 'Loaded fries|Chipotle mayo, pickled onion|8', 'Elote|Grilled corn, cotija, chilli|5', 'Burrito bowl|Rice, beans, salsa|10', 'Churros|Cinnamon sugar, chocolate|6', '# Drinks', 'Horchata||4', 'Agua fresca||4', '# Extras', 'Guacamole||3', 'Hot sauce flight||2'],
  }),
  mn('mn4h-grid-kids', 'h4MenuGrid', 'sky', 'fredoka-nunito', 'Kids menu with pictures', ['topic:kids', 'topic:food', 'kids menu', 'children menu', 'family restaurant', 'photo menu'], {
    kicker: 'Little diners', head: 'Kids’ Menu', time: 'Ages 10 and under\nIncludes a drink', labels: { photos: 'food|food|bakery|produce|food|bakery' },
    items: ['# Mains', 'Mini pizza|Tomato and cheese|6', 'Chicken bites|With carrot sticks|6.5', 'Pasta stars|Butter or tomato sauce|5.5', 'Veggie wrap|Hummus and cucumber|5.5', 'Fish fingers|Peas and fries|6.5', 'Pancake stack|Fruit and honey|5', '# Drinks', 'Milk||1.5', 'Apple juice||1.5', '# Desserts', 'Ice cream scoop||2', 'Fruit cup||2'],
  }),
  mn('mn4h-grid-bakery', 'h4MenuGrid', 'paper', 'dmserif-dmsans', 'Patisserie menu with photos', ['topic:food', 'bakery menu', 'patisserie', 'photo menu', 'cakes', 'dessert menu'], {
    kicker: 'Patisserie', head: 'Atelier Sucré', time: 'Wed – Sun\n8 am – 5 pm', place: '12 Linden Square', phone: '+1 555 0149', web: 'ateliersucre.example', labels: { photos: 'bakery|bakery|bakery|bakery|bakery|coffee' },
    items: ['# Today', 'Raspberry tart|Vanilla crème pâtissière|6', 'Chocolate éclair|70% dark glaze|5', 'Lemon meringue|Torched Italian meringue|6', 'Paris-Brest|Hazelnut praline|6.5', 'Fruit pavlova|Seasonal fruit|6', 'Coffee & cake|Any slice + filter coffee|8', '# Whole cakes', '8-inch celebration||45', 'Tart (6 slices)||32', '# Coffee', 'Filter||3.5', 'Latte||4.2'],
  }),
];

export const W4H_PRICES: Entry[] = [
  pc('pc4h-salon-hair', 'h4PriceSalon', 'blush', 'cormorant-vibes', 'Hair salon price list', ['topic:beauty', 'salon price list', 'hair salon', 'beauty services', 'hairdresser', 'service menu'], {
    kicker: 'Price list', head: 'Lumière Hair Studio', phone: '+1 555 0131', web: 'lumiere.example', note: 'Prices may vary with hair length. A patch test is needed 48 hours before colour.', labels: { photo: 'beauty' },
    items: ['# Cut & style', 'Women’s cut & blow-dry||55', 'Men’s cut||30', 'Children (under 12)||20', 'Blow-dry & style||35', '# Colour', 'Root touch-up||60', 'Full colour||85', 'Balayage||from 140', 'Gloss toner||35', '# Treatments', 'Deep conditioning||25', 'Keratin smoothing||from 180'],
  }),
  pc('pc4h-salon-nails', 'h4PriceSalon', 'candy', 'poppins-dmsans', 'Nail bar price list (square post)', ['topic:beauty', 'nail salon', 'manicure', 'price list', 'beauty social media', 'nail art'], {
    kicker: 'Nail bar menu', head: 'Polished', phone: '+1 555 0166', web: 'polished.example', labels: { photo: 'cosmetics' },
    items: ['# Hands', 'Classic manicure||22', 'Gel manicure||32', 'Nail art (per nail)||3', '# Feet', 'Classic pedicure||30', 'Gel pedicure||40'],
  }, 'fb-post'),
  pc('pc4h-salon-spa', 'h4PriceSalon', 'stone', 'tiro-cormorant', 'Spa treatment menu', ['topic:beauty', 'topic:health', 'spa menu', 'massage prices', 'wellness', 'treatment menu'], {
    kicker: 'Treatment menu', head: 'Stillwater Spa', phone: '+1 555 0103', web: 'stillwater.example', note: 'Please arrive 15 minutes early. 24 hours’ notice is required for cancellations.', labels: { photo: 'plants' },
    items: ['# Massage', 'Swedish · 60 min||75', 'Deep tissue · 60 min||85', 'Hot stone · 75 min||95', '# Facials', 'Signature glow · 50 min||70', 'Hydrating facial · 45 min||60', '# Rituals', 'Body scrub & wrap · 90 min||110', 'Couples’ retreat · 2 h||220'],
  }),
  pc('pc4h-salon-barber', 'h4PriceSalon', 'lime', 'oswald-sourcesans', 'Barber shop price list', ['topic:beauty', 'topic:fashion', 'barber shop', 'mens grooming', 'price list', 'haircut prices'], {
    kicker: 'Barber shop', head: 'Sharp & Co.', phone: '+1 555 0158', web: 'sharpandco.example', note: 'Walk-ins welcome. Book online to skip the queue.', labels: { photo: 'fashion' },
    items: ['# Cuts', 'Classic cut||25', 'Skin fade||28', 'Buzz cut||15', 'Kids’ cut||18', '# Beard', 'Beard trim||12', 'Hot towel shave||22', '# Combos', 'Cut + beard||35', 'The works||48'],
  }),
  pc('pc4h-bands-cleaning', 'h4PriceBands', 'ocean', 'poppins-dmsans', 'Cleaning service packages price list', ['topic:business', 'cleaning service', 'house cleaning', 'price packages', 'service pricing', 'home services'], {
    kicker: 'Cleaning packages', head: 'Fresh Nest Cleaning', sub: 'Insured, eco-friendly products, the same trusted team every visit.', phone: '+1 555 0126', web: 'freshnest.example',
    items: ['Basic|$89|per visit|Kitchen & bathrooms;Vacuum & mop;Dusting;Bins emptied', 'Deep clean|$189|per home|Everything in Basic;Inside oven & fridge;Skirting boards;Windows inside|Most popular', 'Move-out|$249|per home|Deep clean;Cupboards inside;Wall spot-clean;Deposit-ready checklist'],
  }),
  pc('pc4h-bands-gym', 'h4PriceBands', 'lime', 'bebas-inter', 'Gym membership price list', ['topic:fitness', 'gym membership', 'price packages', 'fitness prices', 'membership plans', 'gym'], {
    kicker: 'Membership', head: 'Pulse Fitness Plans', sub: 'No joining fee this month. Cancel any time with 30 days’ notice.', phone: '+1 555 0146', web: 'pulsefit.example',
    items: ['Off-peak|$29|per month|Gym 10 am – 4 pm;2 classes a week;Locker access', 'Unlimited|$45|per month|24/7 gym access;Unlimited classes;Free fitness check;Guest pass monthly|Best value', 'Personal|$120|per month|Unlimited membership;4 PT sessions;Nutrition plan;Progress tracking'],
  }),
  pc('pc4h-bands-tutor', 'h4PriceBands', 'lavender', 'jakarta-jakarta', 'Tutoring packages price list (square post)', ['topic:education', 'tutoring prices', 'tuition', 'lesson packages', 'private tutor', 'social media post'], {
    kicker: 'Tutoring packages', head: 'BrightPath Tutoring', phone: '+1 555 0142', web: 'brightpath.example',
    items: ['Single|$40|per hour|1:1 online or in person;Any subject', 'Bundle of 10|$360|save $40|Progress report;Homework help|Popular', 'Small group|$22|per hour|3–5 students;Exam practice'],
  }, 'fb-post'),
  pc('pc4h-bands-photo', 'h4PriceBands', 'dusk', 'dmserif-dmsans', 'Photography packages price list', ['topic:business', 'photography prices', 'photo packages', 'photographer', 'portrait session', 'pricing'], {
    kicker: 'Session packages', head: 'Golden Frame Photography', sub: 'Every package includes a planning call and an online gallery.', phone: '+1 555 0168', web: 'goldenframe.example',
    items: ['Mini|$150|30 minutes|1 location;10 edited photos;Online gallery', 'Classic|$320|90 minutes|2 locations;35 edited photos;Print release;Sneak peek in 48 h|Favourite', 'Event|$750|4 hours|Unlimited locations;150+ edited photos;Second shooter;USB keepsake'],
  }),
  pc('pc4h-table-phone', 'h4PriceTable', 'sky', 'grotesk-plex', 'Phone repair price list', ['topic:technology', 'phone repair', 'repair prices', 'screen replacement', 'electronics repair', 'service price list'], {
    kicker: 'Repair price list', head: 'FixIt Phone & Tablet Repair', icon: 'lucide:smartphone', off: '90-day', note: 'Free diagnosis. Most repairs done while you wait. Prices include parts and labour.', phone: '+1 555 0109', web: 'fixit.example', place: '5 Station Arcade',
    items: ['# Phones', 'Screen replacement|45 min|from $79', 'Battery replacement|30 min|$49', 'Charging port|40 min|$45', 'Camera glass|30 min|$35', '# Tablets & laptops', 'Tablet screen|2 hours|from $119', 'Laptop battery|1 hour|from $89', 'Keyboard replacement|1 day|from $99', 'Data recovery|1–3 days|from $60'],
  }),
  pc('pc4h-table-handyman', 'h4PriceTable', 'terracotta', 'oswald-sourcesans', 'Handyman services price list', ['topic:real-estate', 'handyman', 'home repair', 'price list', 'odd jobs', 'home services'], {
    kicker: 'Price guide', head: 'Handy Hank Home Repairs', icon: 'lucide:hammer', off: '1-year', note: 'Fixed prices for small jobs. Free quotes for bigger projects. Fully insured.', phone: '+1 555 0115', web: 'handyhank.example', place: 'Serving Northfield & Lakeside',
    items: ['# Small jobs', 'Hang shelves or pictures|1 hour|$45', 'Assemble flat-pack furniture|per item|from $40', 'Fix a dripping tap|1 hour|$55', 'Replace door handle|30 min|$35', '# Bigger jobs', 'Paint a room|1 day|from $280', 'Fit a new door|half day|from $160', 'Tile repair|2 hours|from $90'],
  }),
  pc('pc4h-table-car', 'h4PriceTable', 'midnight', 'montserrat-opensans', 'Car service and MOT price list', ['topic:business', 'car service', 'auto repair', 'garage price list', 'mechanic', 'service menu'], {
    kicker: 'Service menu', head: 'Ridgeway Auto Care', icon: 'lucide:car', off: '12-month', note: 'Courtesy car available. Book online and get a free health check with every service.', phone: '+1 555 0133', web: 'ridgewayauto.example', place: '88 Ridgeway Road',
    items: ['# Servicing', 'Oil & filter change|45 min|$59', 'Interim service|2 hours|$129', 'Full service|4 hours|$219', '# Repairs', 'Brake pads (per axle)|1.5 hours|from $139', 'Tyre fitting|30 min|$20', 'Air-con recharge|1 hour|$69', 'Wheel alignment|45 min|$49'],
  }),
  pc('pc4h-table-pet', 'h4PriceTable', 'mint', 'fredoka-nunito', 'Pet grooming price list', ['topic:lifestyle', 'pet grooming', 'dog grooming', 'price list', 'pet care', 'grooming prices'], {
    kicker: 'Grooming prices', head: 'Wag & Wash Grooming', icon: 'lucide:dog', off: 'Happy pet', note: 'Prices depend on coat condition. First visit includes a free nail trim.', phone: '+1 555 0182', web: 'wagandwash.example', place: '7 Meadow Parade', labels: { col2: 'Size', col3: 'Price' },
    items: ['# Dogs', 'Bath & brush|Small|$35', 'Bath & brush|Large|$55', 'Full groom|Small|$50', 'Full groom|Large|$80', '# Extras', 'Nail trim|Any|$12', 'Teeth cleaning|Any|$15', 'De-shedding treatment|Any|$20'],
  }),
];

export const W4H_FLYERS: Entry[] = [
  fl('fl4h-check-cleaning', 'h4FlyCheck', 'ocean', 'poppins-dmsans', 'House cleaning service flyer', ['topic:business', 'cleaning service', 'house cleaning', 'cleaning flyer', 'home services', 'maid service'], {
    kicker: 'Home cleaning', head: 'Come home to a sparkling clean house', sub: 'Trusted, insured cleaners who treat your home like their own.', items: ['Weekly or one-off cleans', 'Eco-friendly products', 'Same cleaner every visit', 'Kitchens, bathrooms, floors', 'Oven and fridge add-ons', 'Satisfaction guaranteed'], price: '$89', old: 'From', cta: 'Book your first clean', phone: '+1 555 0126', web: 'freshnest.example', place: 'Northfield & area', labels: { photo: 'interior' },
  }),
  fl('fl4h-check-repair', 'h4FlyCheck', 'sunshine', 'oswald-sourcesans', 'Handyman repair service flyer', ['topic:real-estate', 'handyman', 'home repair', 'repair flyer', 'odd jobs', 'maintenance'], {
    kicker: 'No job too small', head: 'Your local handyman', sub: 'Reliable repairs, fair fixed prices and a tidy finish.', items: ['Shelves, curtains and pictures', 'Leaky taps and toilets', 'Flat-pack assembly', 'Painting and touch-ups', 'Door and lock repairs'], price: '$45', old: 'From / hr', cta: 'Free quotes', phone: '+1 555 0115', web: 'handyhank.example', labels: { photo: 'homes' },
  }, 'a4'),
  fl('fl4h-check-gym', 'h4FlyCheck', 'lime', 'bebas-inter', 'Gym membership flyer', ['topic:fitness', 'gym flyer', 'fitness center', 'membership offer', 'workout', 'health club'], {
    kicker: 'New members', head: 'Stronger starts today', sub: 'Join this month and get your first 2 weeks free.', items: ['24/7 gym access', '60+ classes a week', 'Free induction', 'Personal training', 'Sauna and showers', 'No joining fee'], price: '$29', old: 'Per month', cta: 'Claim your free pass', phone: '+1 555 0146', web: 'pulsefit.example', labels: { photo: 'fitness' },
  }),
  fl('fl4h-check-garden', 'h4FlyCheck', 'forest', 'montserrat-opensans', 'Gardening and lawn care flyer', ['topic:nature', 'gardening service', 'lawn care', 'landscaping', 'garden flyer', 'yard work'], {
    kicker: 'Garden care', head: 'Love your garden again', sub: 'Regular maintenance or a one-off tidy — we do the hard work.', items: ['Lawn mowing & edging', 'Hedge trimming', 'Weeding & planting', 'Leaf clearance', 'Green waste removed'], price: '$35', old: 'Visits from', cta: 'Get a free quote', phone: '+1 555 0163', web: 'greenthumb.example', labels: { photo: 'plants' },
  }),
  fl('fl4h-check-dog', 'h4FlyCheck', 'coral', 'fredoka-nunito', 'Dog walking service flyer', ['topic:lifestyle', 'dog walking', 'pet sitting', 'pet care', 'flyer', 'local service'], {
    kicker: 'Dog walking & pet sitting', head: 'Happy walks, happy dogs', sub: 'Small groups, GPS-tracked walks and photo updates every day.', items: ['30 or 60-minute walks', 'Puppy visits', 'Holiday pet sitting', 'Fully insured & first-aid trained'], price: '$15', old: 'Walks from', cta: 'Meet & greet is free', phone: '+1 555 0182', web: 'happypaws.example', labels: { photo: 'nature' },
  }),
  fl('fl4h-pair-cleaning', 'h4FlyPair', 'mint', 'poppins-dmsans', 'Deep cleaning before and after flyer', ['topic:business', 'deep cleaning', 'before and after', 'cleaning flyer', 'end of tenancy', 'home services'], {
    kicker: 'Deep cleaning', head: 'See the difference', sub: 'From grimy to gleaming in one visit. End-of-tenancy and spring cleans our speciality.', items: ['lucide:sparkles|Spotless finish', 'lucide:leaf|Eco products', 'lucide:shield-check|Fully insured', 'lucide:clock|Flexible times'], off: '15% off', cta: 'first deep clean', phone: '+1 555 0126', web: 'freshnest.example', labels: { photos: 'interior|rooms', pair: 'Before|After' },
  }),
  fl('fl4h-pair-salon', 'h4FlyPair', 'blush', 'cormorant-vibes', 'Hair salon offer flyer', ['topic:beauty', 'hair salon', 'salon flyer', 'beauty offer', 'hairdresser', 'promotion'], {
    kicker: 'New client offer', head: 'Fresh cut, new you', sub: 'Book a consultation with our senior stylists and leave feeling your best.', items: ['lucide:scissors|Precision cuts', 'lucide:palette|Colour experts', 'lucide:sparkles|Glossing treatments', 'lucide:coffee|Free coffee'], off: '20% off', cta: 'your first visit', phone: '+1 555 0131', web: 'lumiere.example', labels: { photos: 'beauty|cosmetics', pair: 'Cut|Colour' },
  }),
  fl('fl4h-pair-renovation', 'h4FlyPair', 'stone', 'oswald-sourcesans', 'Home renovation flyer (before & after)', ['topic:real-estate', 'renovation', 'home improvement', 'before and after', 'kitchen remodel', 'contractor'], {
    kicker: 'Renovations', head: 'Kitchens and bathrooms, transformed', sub: 'Design, build and finish — one team from first sketch to final polish.', items: ['lucide:ruler|Free design visit', 'lucide:hammer|Skilled trades', 'lucide:calendar-check|On-time promise', 'lucide:badge-check|10-year warranty'], off: 'Free quote', cta: 'within 48 hours', phone: '+1 555 0137', web: 'buildright.example', labels: { photos: 'interior|homes', pair: 'Before|After' },
  }, 'a4'),
  fl('fl4h-pair-yoga', 'h4FlyPair', 'lavender', 'dmserif-dmsans', 'Yoga studio class flyer', ['topic:fitness', 'topic:health', 'yoga studio', 'yoga classes', 'wellness', 'flyer'], {
    kicker: 'Yoga & mindfulness', head: 'Find your calm', sub: 'Small, friendly classes for every level — complete beginners welcome.', items: ['lucide:sun|Morning flow', 'lucide:moon|Evening yin', 'lucide:heart|Prenatal yoga', 'lucide:users|Small classes'], off: 'First class free', cta: 'book online', phone: '+1 555 0174', web: 'stillpoint.example', labels: { photos: 'fitness|plants', pair: 'Flow|Restore' },
  }),
  fl('fl4h-steps-movers', 'h4FlySteps', 'royal', 'montserrat-opensans', 'Moving company flyer (3 steps)', ['topic:business', 'moving company', 'removals', 'movers', 'relocation', 'service flyer'], {
    kicker: 'Home & office removals', head: 'Moving made easy', sub: 'Careful packers, padded vans and a fixed price — no surprises.', items: ['Get a quote|Tell us what you are moving and when', 'We pack & load|Boxes, wrapping and heavy lifting handled', 'Settle in|We unload, place furniture and take the rubbish'], note: 'Fixed price promise · Fully insured · Free boxes', phone: '+1 555 0119', web: 'easymove.example', cta: 'Free quote', labels: { photo: 'homes' },
  }),
  fl('fl4h-steps-tutoring', 'h4FlySteps', 'sky', 'jakarta-jakarta', 'Online tutoring flyer (how it works)', ['topic:education', 'online tutoring', 'tutor flyer', 'homework help', 'exam prep', 'how it works'], {
    kicker: 'Online tutoring', head: 'Better grades, less stress', sub: 'Qualified tutors for maths, English and science, ages 8–18.', items: ['Free assessment|A 20-minute chat to find the gaps', 'Your plan|Weekly 1:1 lessons at a time that suits you', 'Track progress|Monthly reports for parents'], note: 'All tutors are qualified teachers with background checks', phone: '+1 555 0142', web: 'brightpath.example', cta: 'Book a free trial', labels: { photo: 'workspace' },
  }),
  fl('fl4h-steps-clinic', 'h4FlySteps', 'mint', 'poppins-dmsans', 'Dental clinic new patient flyer', ['topic:health', 'dental clinic', 'dentist', 'new patients', 'clinic flyer', 'healthcare'], {
    kicker: 'Now accepting new patients', head: 'Gentle dental care for the whole family', sub: 'Modern clinic, friendly team and evening appointments.', items: ['Book online|Choose a time in under a minute', 'Check-up & clean|Exam, X-rays and a polish', 'Your smile plan|Clear advice and fair prices'], note: 'Nervous patients welcome — ask about our calm-care sessions', phone: '+1 555 0105', web: 'brightsmile.example', place: '22 Oak Avenue', cta: 'New patient offer', icon: 'noto:tooth', labels: { photo: 'none', stepsHead: 'Your first visit' },
  }),
  fl('fl4h-steps-solar', 'h4FlySteps', 'sunshine', 'grotesk-plex', 'Solar panel installation flyer', ['topic:nature', 'topic:technology', 'solar panels', 'renewable energy', 'home energy', 'installation'], {
    kicker: 'Home solar', head: 'Cut your power bills with solar', sub: 'Clean energy from your own roof, installed in one day.', items: ['Roof survey|Free visit and savings estimate', 'Install day|Panels, inverter and battery fitted', 'Start saving|Track every kilowatt in the app'], note: '25-year panel warranty · Certified installers', phone: '+1 555 0193', web: 'sunroof.example', cta: 'Free survey', labels: { photo: 'homes' },
  }, 'a4'),
  fl('fl4h-tutor-maths', 'h4FlyTutor', 'sky', 'fredoka-nunito', 'Maths and English tutoring flyer with tear-off tabs', ['topic:education', 'tutoring flyer', 'maths tutor', 'tear off flyer', 'after school', 'tuition'], {
    kicker: 'Private tutoring · Grades 3–8', head: 'Maths & English made fun', sub: 'Small groups or 1:1 lessons with an experienced teacher. Homework club on Fridays.', skills: ['Maths', 'Reading', 'Writing', 'Spelling', 'Exam prep'], items: ['Grades 3–5|Mon & Wed 4–5 pm|$20', 'Grades 6–8|Tue & Thu 4–5:30 pm|$25', '1:1 lessons|By appointment|$40/hr'], cta: 'First lesson free', brand: 'Ms. Daniels', phone: '+1 555 0144', web: 'msdanielstutoring.example', icons: ['noto:books', 'noto:pencil', 'noto:abacus'],
  }),
  fl('fl4h-tutor-music', 'h4FlyTutor', 'dusk', 'dmserif-dmsans', 'Music lessons flyer (piano & guitar)', ['topic:music', 'topic:education', 'music lessons', 'piano lessons', 'guitar lessons', 'tear off flyer'], {
    kicker: 'All ages · beginners welcome', head: 'Learn piano or guitar', sub: 'Patient, friendly lessons at my home studio or online.', skills: ['Piano', 'Guitar', 'Ukulele', 'Music theory'], items: ['Kids (30 min)|Weekdays after school|$25', 'Adults (45 min)|Evenings & Saturdays|$35', 'Exam prep|Grades 1–5|$40'], cta: 'Book a trial lesson', brand: 'Leo Marsh Music', phone: '+1 555 0151', web: 'leomarsh.example', icons: ['noto:musical-keyboard', 'noto:guitar', 'noto:musical-notes'],
  }),
  fl('fl4h-tutor-language', 'h4FlyTutor', 'coral', 'poppins-dmsans', 'Language classes flyer (Spanish)', ['topic:education', 'language classes', 'spanish lessons', 'adult education', 'evening classes', 'tear off flyer'], {
    kicker: 'Evening classes for adults', head: 'Speak Spanish with confidence', sub: 'Conversation-first classes with a native speaker. Travel, work or just for fun.', skills: ['Beginners', 'Improvers', 'Conversation', 'Travel Spanish'], items: ['Beginners|Mondays 7–8:30 pm|$120 / 8 wks', 'Improvers|Wednesdays 7–8:30 pm|$120 / 8 wks', 'Conversation|Saturdays 10–11 am|$12 drop-in'], cta: 'Classes start 6 September', brand: 'Hola Language Club', phone: '+1 555 0157', web: 'holaclub.example', icons: ['noto:speech-balloon', 'noto:globe-showing-americas', 'noto:books'],
  }),
  fl('fl4h-tutor-coding', 'h4FlyTutor', 'lime', 'grotesk-plex', 'Kids coding club flyer', ['topic:technology', 'topic:kids', 'coding club', 'kids coding', 'stem', 'after school club'], {
    kicker: 'Ages 8–14 · Saturdays', head: 'Code your own games', sub: 'Learn Scratch, Python and robotics with hands-on projects.', skills: ['Scratch', 'Python', 'Robotics', 'Game design'], items: ['Starters (8–10)|Sat 9:30–11 am|$18', 'Builders (11–14)|Sat 11:30–1 pm|$20', 'Holiday camp|July, 5 days|$150'], cta: 'Laptops provided', brand: 'ByteSized Coding', phone: '+1 555 0188', web: 'bytesized.example', icons: ['noto:laptop', 'noto:rocket', 'noto:video-game'],
  }),
  fl('fl4h-tutor-swim', 'h4FlyTutor', 'ocean', 'fredoka-nunito', 'Swimming lessons flyer', ['topic:fitness', 'topic:kids', 'swimming lessons', 'swim school', 'kids activities', 'tear off flyer'], {
    kicker: 'Swim school · ages 3+', head: 'Splash into swimming', sub: 'Qualified instructors, warm pool, small groups of up to six.', skills: ['Water babies', 'Beginners', 'Improvers', 'Adults'], items: ['Ages 3–5|Sat 9–9:30 am|$14', 'Ages 6–10|Sat 10–10:45 am|$16', 'Adults|Tue 7–7:45 pm|$18'], cta: 'Free assessment swim', brand: 'Blue Lane Swim School', phone: '+1 555 0121', web: 'bluelane.example', icons: ['noto:person-swimming', 'noto:water-wave', 'noto:tropical-fish'],
  }),
];

export const W4H_POSTERS: Entry[] = [
  po('po4h-bold-cleaning', 'h4PosterBold', 'ocean', 'anton-roboto', 'Cleaning company poster (bold)', ['topic:business', 'cleaning company', 'service poster', 'bold poster', 'commercial cleaning', 'office cleaning'], {
    kicker: 'Commercial & home cleaning', head: 'We clean. You relax.', sub: 'Offices, shops and homes cleaned to a five-star standard, day or night.', items: ['lucide:building|Office cleaning', 'lucide:house|Home cleaning', 'lucide:sofa|Carpet & upholstery', 'lucide:square|Window cleaning', 'lucide:hard-hat|After-builders clean', 'lucide:leaf|Eco products'], phone: '+1 555 0126', web: 'freshnest.example', place: 'Northfield', cta: 'Free quote today',
  }),
  po('po4h-bold-gym', 'h4PosterBold', 'lime', 'bebas-inter', 'Gym poster (bold type)', ['topic:fitness', 'gym poster', 'fitness poster', 'workout', 'bold', 'membership'], {
    kicker: 'Pulse Fitness', head: 'No excuses. Just results.', sub: 'Open 24/7 with coaching, classes and a community that shows up.', items: ['lucide:dumbbell|Free weights', 'lucide:bike|Spin studio', 'lucide:heart-pulse|Cardio zone', 'lucide:users|Group classes', 'lucide:timer|HIIT', 'lucide:salad|Nutrition coaching'], phone: '+1 555 0146', web: 'pulsefit.example', cta: '2 weeks free',
  }),
  po('po4h-bold-repair', 'h4PosterBold', 'sunshine', 'alfa-worksans', 'Repair shop poster', ['topic:technology', 'repair shop', 'phone repair', 'computer repair', 'service poster', 'bold'], {
    kicker: 'FixIt Repair', head: 'Broken? We fix it.', sub: 'Phones, tablets, laptops and game consoles repaired while you wait.', items: ['lucide:smartphone|Phone screens', 'lucide:battery-charging|Batteries', 'lucide:laptop|Laptops', 'lucide:gamepad-2|Consoles', 'lucide:hard-drive|Data recovery', 'lucide:shield-check|90-day warranty'], phone: '+1 555 0109', web: 'fixit.example', place: '5 Station Arcade', cta: 'Walk in today',
  }, 'a3'),
  po('po4h-bold-tutoring', 'h4PosterBold', 'royal', 'montserrat-opensans', 'Tutoring centre poster', ['topic:education', 'tutoring centre', 'tuition poster', 'school support', 'exam prep', 'learning'], {
    kicker: 'BrightPath Tutoring', head: 'Learn better. Score higher.', sub: 'After-school classes and 1:1 tutoring for ages 7–18.', items: ['lucide:calculator|Maths', 'lucide:book-open|English', 'lucide:flask-conical|Science', 'lucide:code|Coding', 'lucide:pen-line|Essay writing', 'lucide:graduation-cap|Exam prep'], phone: '+1 555 0142', web: 'brightpath.example', cta: 'Free trial class',
  }),
  po('po4h-bold-salon', 'h4PosterBold', 'candy', 'dmserif-dmsans', 'Beauty salon services poster', ['topic:beauty', 'beauty salon', 'salon poster', 'nails', 'hair', 'beauty services'], {
    kicker: 'Lumière Beauty', head: 'Hair. Nails. Glow.', sub: 'Everything you need to feel fabulous, under one roof.', items: ['lucide:scissors|Haircuts', 'lucide:palette|Colour', 'lucide:sparkles|Facials', 'lucide:hand|Manicures', 'lucide:footprints|Pedicures', 'lucide:eye|Lashes & brows'], phone: '+1 555 0131', web: 'lumiere.example', cta: 'Book online',
  }),
  po('po4h-hours-clinic', 'h4PosterHours', 'mint', 'poppins-dmsans', 'Medical clinic opening hours poster', ['topic:health', 'medical clinic', 'opening hours', 'doctor', 'clinic poster', 'healthcare'], {
    brand: 'Oak Avenue Family Clinic', head: 'Caring for every generation', sub: 'GP appointments, vaccinations and health checks for the whole family.', icon: 'lucide:stethoscope', items: ['General check-ups', 'Child health & vaccines', 'Women’s health', 'Blood tests', 'Travel vaccines', 'Chronic care reviews'], cta: 'Book an appointment', phone: '+1 555 0105', web: 'oakclinic.example', place: '22 Oak Avenue, Lakeside', labels: { hours: 'Monday|8 am – 7 pm;Tuesday|8 am – 7 pm;Wednesday|8 am – 6 pm;Thursday|8 am – 7 pm;Friday|8 am – 5 pm;Saturday|9 am – 1 pm;Sunday|Closed', photo: 'none' },
  }),
  po('po4h-hours-dental', 'h4PosterHours', 'sky', 'jakarta-jakarta', 'Dental practice poster with hours', ['topic:health', 'dental clinic', 'dentist', 'opening hours', 'clinic poster', 'smile'], {
    brand: 'BrightSmile Dental', head: 'Healthy smiles start here', sub: 'Check-ups, hygiene, whitening and emergency care.', icon: 'noto:tooth', items: ['Check-ups & cleaning', 'Fillings & crowns', 'Teeth whitening', 'Invisible aligners', 'Children’s dentistry', 'Emergency appointments'], cta: 'New patients welcome', phone: '+1 555 0161', web: 'brightsmile.example', place: '14 High Street', labels: { hours: 'Mon – Thu|8 am – 8 pm;Friday|8 am – 5 pm;Saturday|9 am – 2 pm;Sunday|Closed', photo: 'none' },
  }),
  po('po4h-hours-gym', 'h4PosterHours', 'crimson', 'oswald-sourcesans', 'Gym opening hours poster', ['topic:fitness', 'gym hours', 'opening hours', 'fitness center', 'poster', 'classes'], {
    brand: 'Ironworks Gym', head: 'Train on your schedule', sub: 'Strength floor, conditioning rig and coached classes.', icon: 'lucide:dumbbell', items: ['Strength & conditioning', 'Olympic lifting', 'Boxing classes', 'Mobility sessions', 'Personal training'], cta: 'Free trial week', phone: '+1 555 0179', web: 'ironworks.example', place: 'Unit 9, Dockside', labels: { hours: 'Mon – Fri|5 am – 11 pm;Saturday|7 am – 8 pm;Sunday|8 am – 6 pm;Bank holidays|9 am – 3 pm', photo: 'fitness' },
  }),
  po('po4h-hours-salon', 'h4PosterHours', 'blush', 'cormorant-vibes', 'Salon opening hours poster', ['topic:beauty', 'salon hours', 'opening hours', 'beauty salon', 'poster', 'appointments'], {
    brand: 'Lumière Hair Studio', head: 'Your hair, your way', sub: 'Cuts, colour and treatments by senior stylists.', icon: 'lucide:scissors', items: ['Cuts & blow-dries', 'Balayage & colour', 'Bridal styling', 'Keratin treatments', 'Men’s grooming'], cta: 'Book online any time', phone: '+1 555 0131', web: 'lumiere.example', place: '3 Market Lane', labels: { hours: 'Monday|Closed;Tue – Wed|9 am – 6 pm;Thu – Fri|9 am – 8 pm;Saturday|8 am – 5 pm;Sunday|10 am – 4 pm', photo: 'beauty' },
  }),
  po('po4h-hours-vet', 'h4PosterHours', 'forest', 'fredoka-nunito', 'Veterinary clinic poster with hours', ['topic:health', 'vet clinic', 'veterinary', 'pets', 'opening hours', 'animal care'], {
    brand: 'Meadowbrook Vets', head: 'Care for every paw, claw and wing', sub: 'Friendly vets for dogs, cats and small pets.', icon: 'lucide:paw-print', items: ['Vaccinations', 'Health checks', 'Dental care', 'Microchipping', 'Surgery', '24/7 emergency line'], cta: 'Register your pet', phone: '+1 555 0187', web: 'meadowbrookvets.example', place: '40 Meadow Road', labels: { hours: 'Mon – Fri|8 am – 7 pm;Saturday|9 am – 4 pm;Sunday|Emergencies only', photo: 'nature' },
  }, 'a3'),
];
