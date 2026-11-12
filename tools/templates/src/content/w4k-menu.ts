/** W4-K menus (A4 + DL): restaurants, cafés, bakeries, food trucks, tea rooms, juice bars, kids. All names fictional. */
import type { Entry } from '../catalog.ts';
import { mk, F_MENU, F_DL } from './w4k-tags.ts';

const mn = mk('menu', F_MENU, 'a4');
const dl = (id: string, layout: string, pal: string, fonts: string, title: string, topics: string | string[], extra: string[], copy: Parameters<typeof mn>[7]) => mn(id, layout, pal, fonts, title, topics, [...F_DL, ...extra], copy, 'dl');

export const W4K_MENU: Entry[] = [
  // tasting / set menus
  mn('mn4k-courses-harvest', 'k4MenuCourses', 'ivory', 'cormorant-vibes', 'Harvest tasting menu', ['food', 'elegant'], ['restaurant', 'tasting menu', 'set menu', 'fine dining', 'prix fixe', 'dinner'], {
    brand: 'Willow & Thyme', head: 'Harvest Supper', sub: 'Five courses from the autumn garden · Friday 14 November', icon: 'lucide:wheat',
    items: ['Garden beetroot|Whipped goat curd, toasted hazelnut, dill oil|Pairing: sparkling pear cider', 'Roasted squash soup|Sage brown butter, pumpkin seed crumb', 'Wild mushroom risotto|Aged parmesan, thyme, lemon zest|Pairing: dry white', 'Slow-braised short rib|Celeriac purée, glazed carrots, red wine jus|Pairing: house red', 'Apple tarte tatin|Vanilla bean cream, salted caramel'],
    price: '$64 per guest', note: 'Please tell your server about any allergies.' }),
  mn('mn4k-courses-supper-club', 'k4MenuCourses', 'midnight', 'cinzel-garamond', 'Supper club menu', ['food', 'elegant'], ['restaurant', 'supper club', 'set menu', 'dinner party', 'chef table'], {
    brand: 'The Lantern Room', head: 'Chef’s Table', sub: 'An evening of seven small plates', icon: 'lucide:chef-hat',
    items: ['Oyster mushroom crisp|Smoked salt, chive emulsion', 'Charred leek|Hazelnut romesco, crispy shallot', 'Hand-rolled gnocchi|Brown butter, sage, pecorino|Pairing: chilled white', 'Seared sea bass|Fennel, blood orange, olive', 'Lamb rump|Minted peas, potato fondant|Pairing: house red', 'Cheese course|Honeycomb, oat crackers', 'Dark chocolate pot|Sea salt, cream'],
    price: '$85 per guest', note: 'Seatings at 7 pm and 9 pm. Vegetarian menu on request.' }),
  dl('mn4k-courses-wedding-dl', 'k4MenuCourses', 'blush', 'cormorant-vibes', 'Wedding dinner menu card', ['love', 'food', 'celebration'], ['wedding', 'wedding menu', 'reception', 'place card menu', 'catering'], {
    brand: 'Amelia & Theo', head: 'Dinner', sub: 'Saturday, the twentieth of June', icon: 'lucide:heart',
    items: ['To start|Heirloom tomato, burrata, basil', 'The main|Herb-roasted chicken, spring vegetables, lemon jus', 'To finish|Strawberry pavlova, elderflower cream'],
    price: 'With love', note: 'Catering by Fig Tree Kitchen' }),
  dl('mn4k-courses-tea-dl', 'k4MenuCourses', 'mint', 'playfair-lato', 'Afternoon tea menu card', ['food', 'elegant'], ['afternoon tea', 'tea room', 'high tea', 'cafe', 'set menu'], {
    brand: 'Primrose Tea Room', head: 'Afternoon Tea', sub: 'Served daily from 2 pm to 5 pm', icon: 'lucide:coffee',
    items: ['Finger sandwiches|Cucumber & mint, egg & cress, smoked salmon', 'Warm scones|Clotted cream, strawberry jam', 'Little cakes|Lemon drizzle, raspberry tart, chocolate éclair', 'Tea|Choose any loose-leaf tea from our list'],
    price: '$32 per person', note: 'Please book 24 hours ahead.' }),
  // food trucks
  mn('mn4k-truck-tacos', 'k4MenuTruck', 'sunshine', 'anton-roboto', 'Taco truck menu', ['food', 'bold'], ['food truck', 'street food', 'tacos', 'takeaway', 'combo meals'], {
    brand: 'Loco Taco', head: 'Street Taco Combos', sub: 'Fresh tortillas every morning. Add guac for $2.',
    items: ['Classic trio|$11|Three tacos, salsa roja, lime', 'Crispy fish|$13|Two tacos, slaw, chipotle mayo', 'Veggie bowl|$10|Rice, black beans, corn, pico', 'Nacho box|$9|Cheese, jalapeños, sour cream', 'Quesadilla|$9|Three cheeses, side salsa', 'Churros|$5|Cinnamon sugar, chocolate dip'],
    labels: { stops: 'Mon · Harbor St|Tue · Tech Park|Wed · Market Sq|Fri · Riverside|Sat · Night Market' } }),
  mn('mn4k-truck-burgers', 'k4MenuTruck', 'lime', 'bebas-inter', 'Burger truck menu', ['food', 'bold'], ['food truck', 'burgers', 'street food', 'fries', 'takeaway'], {
    brand: 'Smash Wagon', head: 'Smash Burgers on Wheels', sub: 'All combos come with fries and a soda.',
    items: ['Single smash|$10|One patty, cheese, pickles, sauce', 'Double trouble|$13|Two patties, onions, cheddar', 'Crispy chicken|$12|Buttermilk fried, slaw, hot honey', 'Garden stack|$11|Mushroom patty, greens, aioli'],
    labels: { stops: 'Thu · Old Mill|Fri · Stadium Rd|Sat · Beach Lot|Sun · Farmers Market' } }),
  dl('mn4k-truck-coffee-dl', 'k4MenuTruck', 'terracotta', 'poppins-dmsans', 'Coffee van menu card', ['food'], ['coffee van', 'mobile cafe', 'coffee', 'food truck', 'takeaway'], {
    brand: 'Little Roast Van', head: 'Coffee on the Go', sub: 'Oat, soy and almond milk at no extra cost.',
    items: ['Flat white|$4|Double shot, silky milk', 'Iced latte|$5|Over ice, any milk', 'Chai latte|$4.5|Spiced, lightly sweet', 'Cinnamon bun|$3.5|Baked this morning'],
    labels: { stops: 'Weekdays · Station Sq|Weekends · Park Gate' } }),
  dl('mn4k-truck-crepes-dl', 'k4MenuTruck', 'candy', 'fredoka-nunito', 'Crêpe cart menu card', ['food', 'kids'], ['crepes', 'dessert', 'food truck', 'street food', 'sweet treats'], {
    brand: 'Crêpe Cart', head: 'Sweet & Savory Crêpes', sub: 'Made to order on the griddle.',
    items: ['Nutella banana|$7|Hazelnut spread, sliced banana', 'Lemon sugar|$5|The classic', 'Ham & cheese|$8|Gruyère, dijon', 'Berry cream|$7.5|Mixed berries, whipped cream'],
    labels: { stops: 'Sat · Town Square|Sun · Lakeside' } }),
  // build your own
  mn('mn4k-build-poke', 'k4MenuBuild', 'ocean', 'jakarta-jakarta', 'Build your poke bowl menu', ['food', 'health'], ['poke', 'bowl', 'build your own', 'healthy food', 'restaurant', 'lunch'], {
    brand: 'Aloha Bowl Co.', head: 'Build Your Bowl', sub: 'Pick a base, a protein, three toppings and a sauce. We do the rest.', price: '$12', labels: { from: 'bowls from' },
    items: ['# Pick a base', 'Sushi rice', 'Brown rice', 'Mixed greens', 'Half & half', '# Pick a protein|regular or large', 'Salmon', 'Tuna|+$2', 'Tofu', 'Shrimp|+$1', 'Chicken', '# Add three toppings', 'Edamame', 'Mango', 'Cucumber', 'Avocado|+$1.5', 'Pickled ginger', 'Seaweed salad', 'Corn', '# Finish with a sauce', 'Shoyu', 'Spicy mayo', 'Ponzu', 'Sesame ginger'],
    phone: '+1 555 0142', web: 'alohabowl.example' }),
  mn('mn4k-build-pizza', 'k4MenuBuild', 'paper', 'alfa-worksans', 'Build your pizza menu', ['food'], ['pizza', 'pizzeria', 'build your own', 'restaurant', 'takeaway'], {
    brand: 'Forno Nove', head: 'Make It Your Pizza', sub: 'Hand-stretched dough, 48-hour proof, wood-fired in 90 seconds.', price: '$11', labels: { from: '12-inch from' },
    items: ['# Choose the base', 'Classic', 'Whole wheat', 'Gluten-free|+$3', '# Choose the sauce', 'San Marzano tomato', 'Garlic cream', 'Basil pesto', '# Add toppings|$1.5 each', 'Mozzarella', 'Mushrooms', 'Pepperoni', 'Olives', 'Roasted peppers', 'Red onion', 'Fresh basil', 'Chili honey'],
    phone: '+1 555 0177', place: '9 Oven Lane' }),
  mn('mn4k-build-burrito', 'k4MenuBuild', 'crimson', 'oswald-sourcesans', 'Build your burrito menu', ['food', 'bold'], ['burrito', 'mexican food', 'build your own', 'takeaway', 'lunch'], {
    brand: 'Casa Verde', head: 'Burrito Your Way', sub: 'Wrapped, bowled or as tacos — same great fillings.', price: '$9.5', labels: { from: 'burritos from' },
    items: ['# Choose a style', 'Burrito', 'Bowl', 'Three tacos', '# Choose a filling', 'Grilled chicken', 'Carnitas', 'Barbacoa|+$1', 'Sofritas', '# Add the extras', 'Guacamole|+$2', 'Queso|+$1.5', 'Fajita veg', 'Corn salsa', 'Sour cream'],
    phone: '+1 555 0119', web: 'casaverde.example' }),
  // broadsheet
  mn('mn4k-paper-brunch', 'k4MenuPaper', 'paper', 'dmserif-dmsans', 'Brunch newspaper menu', ['food', 'retro'], ['brunch', 'breakfast', 'cafe', 'newspaper style', 'weekend menu'], {
    brand: 'The Sunday Spoon', head: 'Pancakes Win the Weekend', sub: 'Brunch is served Saturday and Sunday, 9 am to 3 pm.', labels: { dateline: 'Vol. 4 · No. 12|Weekend Edition|Free refills on filter coffee', caption: 'Pictured: our buttermilk stack with maple and berries.' },
    items: ['# From the griddle', 'Buttermilk stack|$11|Maple, berries, whipped butter', 'French toast|$12|Brioche, cinnamon, poached pear', '# Eggs & more', 'Shakshuka|$13|Baked eggs, peppers, feta, sourdough', 'Eggs Benedict|$14|Ham or spinach, hollandaise', 'Avocado toast|$11|Chili, lime, seeds', 'Breakfast burrito|$12|Eggs, potato, cheddar, salsa', '# Sides', 'Bacon|$4', 'Hash browns|$4', 'Fruit cup|$5', '# Drinks', 'Filter coffee|$3', 'Fresh orange juice|$5', 'Brunch spritz (alcohol-free)|$6', 'Hot chocolate|$4'],
    phone: '+1 555 0136', place: '41 Elm Street', web: 'sundayspoon.example' }),
  mn('mn4k-paper-diner', 'k4MenuPaper', 'sky', 'oswald-sourcesans', 'Diner newspaper menu', ['food', 'retro'], ['diner', 'all day breakfast', 'newspaper style', 'restaurant', 'american diner'], {
    brand: 'The Daily Griddle', head: 'Local Diner Serves All-Day Breakfast', sub: 'Open 7 am till late, every day of the week.', labels: { dateline: 'Est. 1998|Morning Edition|Coffee refills always free', caption: 'Our famous stack, as ordered since day one.' },
    items: ['# Breakfast', 'Two eggs any style|$9|Toast, hash browns', 'Short stack|$8|Maple syrup', 'Western omelette|$11|Ham, peppers, onion', '# Lunch', 'Patty melt|$12|Rye, onions, swiss', 'Club sandwich|$13|Turkey, bacon, tomato', 'Tomato soup|$6|Grilled cheese soldier', 'Cobb salad|$12', '# Shakes & pie', 'Vanilla shake|$6', 'Chocolate malt|$6.5', 'Pie of the day|$5', 'Root beer float|$5.5'],
    phone: '+1 555 0154', place: '200 Route 9' }),
  mn('mn4k-paper-bistro', 'k4MenuPaper', 'mono', 'playfair-lato', 'Bistro newspaper menu', ['food', 'minimal'], ['bistro', 'lunch menu', 'newspaper style', 'restaurant', 'daily menu'], {
    brand: 'Le Petit Journal', head: 'Today in the Kitchen', sub: 'Our menu changes with the market. Ask about today’s fish.', labels: { dateline: 'Lunch|Tuesday to Saturday|12 – 3 pm', caption: 'Market vegetables from Greenfield Farm.' },
    items: ['# To start', 'Onion soup|€8|Gruyère crouton', 'Leek vinaigrette|€7|Egg mimosa', '# Mains', 'Steak frites|€19|Herb butter', 'Roast chicken|€17|Jus, greens', 'Market fish|€18|Beurre blanc', 'Mushroom tart|€15|Side salad', '# Desserts', 'Crème caramel|€6', 'Chocolate mousse|€6', 'Cheese plate|€9'],
    phone: '+1 555 0161', web: 'petitjournal.example' }),
  // bakery display case
  mn('mn4k-case-bakery', 'k4MenuCase', 'puja', 'dmserif-dmsans', 'Bakery display menu', ['food'], ['bakery', 'pastry', 'bread', 'cafe', 'price list'], {
    brand: 'Golden Crumb Bakery', head: 'Fresh from the Oven', sub: 'Baked before sunrise, every single day.', labels: { photo: 'bakery' },
    items: ['Sourdough loaf|$7', 'Butter croissant|$3.5', 'Cinnamon roll|$4', 'Seeded rye|$6.5', 'Almond danish|$4.5', 'Baguette|$3', 'Brownie|$3.5', 'Fruit tart|$5', 'Focaccia|$5.5'],
    phone: '+1 555 0128', time: 'Open 7 am – 4 pm', place: '18 Mill Road' }),
  mn('mn4k-case-donuts', 'k4MenuCase', 'candy', 'fredoka-nunito', 'Donut shop menu', ['food', 'kids'], ['donuts', 'doughnut shop', 'bakery', 'dessert', 'sweet treats'], {
    brand: 'Hole Lotta Donuts', head: 'Today’s Donuts', sub: 'Glazed hot from 6 am. Dozen box: pick any 12 for $24.', labels: { photo: 'art' }, icons: ['lucide:donut', 'lucide:donut', 'lucide:donut', 'lucide:cookie', 'lucide:donut', 'lucide:coffee'],
    items: ['Classic glazed|$2', 'Strawberry sprinkle|$2.5', 'Maple bacon|$3.5', 'Cookie crumble|$3', 'Boston cream|$3', 'Drip coffee|$2.5'],
    phone: '+1 555 0181', time: 'Daily 6 am – 2 pm' }),
  dl('mn4k-case-patisserie-dl', 'k4MenuCase', 'blush', 'cormorant-vibes', 'Patisserie menu card', ['food', 'elegant'], ['patisserie', 'cakes', 'pastry', 'bakery', 'dessert'], {
    brand: 'Maison Rosette', head: 'Pâtisserie', sub: 'Little cakes, made by hand.', labels: { photo: 'bakery' },
    items: ['Raspberry tart|$6', 'Lemon meringue|$5.5', 'Opera slice|$6.5', 'Pistachio éclair|$5', 'Macarons (6)|$12', 'Mille-feuille|$6'],
    phone: '+1 555 0103', place: '7 Rue Fleur' }),
  dl('mn4k-case-bread-dl', 'k4MenuCase', 'terracotta', 'alfa-worksans', 'Bread shop menu card', ['food', 'retro'], ['bread', 'artisan bakery', 'sourdough', 'bakery menu'], {
    brand: 'Knead & Co.', head: 'Our Breads', sub: 'Slow-proofed for 36 hours.', labels: { photo: 'bakery' },
    items: ['Country sourdough|$7', 'Spelt & honey|$7.5', 'Olive fougasse|$6', 'Rye & caraway|$6.5'],
    phone: '+1 555 0172', time: 'Tue – Sun from 8 am' }),
  // kids
  mn('mn4k-kids-diner', 'k4MenuKids', 'sunshine', 'fredoka-nunito', 'Kids menu with activities', ['food', 'kids'], ['kids menu', 'children menu', 'family restaurant', 'activity menu', 'colouring'], {
    kicker: 'For explorers aged 12 and under', head: 'Little Chefs Menu', sub: 'Every meal comes with apple juice or milk and a cookie.', brand: 'Maple Street Kitchen',
    icons: ['lucide:pizza', 'lucide:sandwich', 'lucide:drumstick', 'lucide:salad', 'lucide:fish', 'lucide:ice-cream-cone'],
    items: ['Mini cheese pizza|$7|Tomato and mozzarella', 'Grilled cheese|$6|With carrot sticks', 'Chicken bites|$7|With smiley fries', 'Pasta butter or red|$6|Parmesan on top', 'Fish fingers|$7|Peas and lemon', 'Ice cream cup|$3|Two scoops'] }),
  mn('mn4k-kids-cafe', 'k4MenuKids', 'mint', 'baloo-fredoka', 'Café kids menu', ['food', 'kids'], ['kids menu', 'cafe', 'children', 'family friendly', 'activity sheet'], {
    kicker: 'Small plates for small people', head: 'Kids Corner', sub: 'Ask for crayons at the counter!', brand: 'Bramble Café', labels: { game: 'Noughts and crosses', draw: 'Draw your dream sandwich!' },
    icons: ['lucide:egg', 'lucide:sandwich', 'lucide:soup', 'lucide:apple'],
    items: ['Egg & soldiers|$5|Toast fingers to dip', 'Jam sandwich|$4|Crusts off on request', 'Tomato soup|$5|With a bread roll', 'Fruit pot|$3|Whatever is in season'] }),
  // tins
  mn('mn4k-tins-tea', 'k4MenuTins', 'forest', 'cinzel-garamond', 'Tea house menu', ['food', 'elegant'], ['tea house', 'tea menu', 'loose leaf tea', 'tea room', 'cafe'], {
    brand: 'Jade Kettle Tea House', head: 'Loose-Leaf Teas', sub: 'Every pot is brewed at the right temperature and time. Refills of hot water are free.',
    items: ['Morning black|$5|Assam blend|4 min · 95°C', 'Jasmine pearl|$6|Fujian green|3 min · 80°C', 'Silver needle|$8|White tea|4 min · 75°C', 'Roasted oolong|$7|High mountain|3 min · 90°C', 'Mint & lemon|$5|Herbal|5 min · 100°C', 'Ginger chai|$5.5|Spiced black|5 min · 95°C'],
    note: 'Pots serve two cups. Ask for tins of loose tea to take home.' }),
  mn('mn4k-tins-juice', 'k4MenuTins', 'lime', 'jakarta-jakarta', 'Juice bar menu', ['food', 'health', 'bold'], ['juice bar', 'smoothies', 'cold pressed', 'healthy drinks', 'detox'], {
    brand: 'Squeeze Lab', head: 'Pressed Today', sub: 'Cold-pressed juices and smoothies. No added sugar, ever.',
    items: ['Green machine|$7|Kale · apple · lime', 'Sunrise|$6.5|Orange · carrot · ginger', 'Beet it|$7|Beet · apple · lemon', 'Berry blast|$7.5|Smoothie · oat milk', 'Tropical|$7|Mango · pineapple', 'Shot of ginger|$3|60 ml · turmeric'],
    phone: '+1 555 0112', web: 'squeezelab.example' }),
  dl('mn4k-tins-coffee-dl', 'k4MenuTins', 'terracotta', 'dmserif-dmsans', 'Coffee beans menu card', ['food'], ['coffee beans', 'roastery', 'single origin', 'coffee shop', 'retail menu'], {
    brand: 'Ember Roasters', head: 'Beans of the Month', sub: 'Roasted every Tuesday. Whole bean or ground to order.',
    items: ['Ethiopia|$16|Floral · citrus|250 g', 'Colombia|$15|Caramel · cocoa|250 g', 'Kenya|$17|Blackcurrant|250 g', 'House blend|$13|Nutty · smooth|250 g'],
    note: 'Ask us how to brew at home.' }),
  dl('mn4k-tins-bubble-dl', 'k4MenuTins', 'lavender', 'fredoka-nunito', 'Bubble tea menu card', ['food', 'kids'], ['bubble tea', 'boba', 'milk tea', 'drinks menu', 'tea shop'], {
    brand: 'Pearl Pop', head: 'Bubble Tea', sub: 'Choose your sweetness: 0, 30, 50, 100%.',
    items: ['Classic milk tea|$5|Black tea · pearls', 'Taro|$5.5|Creamy · purple', 'Mango green|$5|Fruit tea · jelly', 'Brown sugar|$6|Fresh milk · pearls'],
    note: 'Large size +$1. Oat milk available.' }),
  // specials
  mn('mn4k-specials-bistro', 'k4MenuSpecials', 'paper', 'playfair-lato', 'Today’s specials menu', ['food'], ['daily specials', 'specials board', 'restaurant', 'chef special', 'lunch'], {
    kicker: 'From the kitchen', head: 'Today’s Specials', sub: 'Available while they last — usually until 2 pm.', labels: { day: 'Thursday', dd: '13' },
    items: ['Lamb & apricot tagine|$18|Slow-cooked with couscous and mint yogurt', 'Pan-fried trout|$17|Brown butter, capers, new potatoes', 'Spring pea risotto|$15|Parmesan, lemon, pea shoots'],
    note: 'The peas came in this morning from a farm ten minutes away. Enjoy!', author: 'Chef Marta' }),
  mn('mn4k-specials-pub', 'k4MenuSpecials', 'forest', 'oswald-sourcesans', 'Pub specials menu', ['food'], ['pub', 'gastropub', 'specials', 'sunday roast', 'restaurant'], {
    kicker: 'Sunday roast', head: 'This Sunday', sub: 'Served from noon with all the trimmings.', labels: { day: 'Sunday', dd: '16' },
    items: ['Roast beef|$22|Yorkshire pudding, gravy, seasonal greens', 'Roast chicken|$19|Sage stuffing, crispy potatoes', 'Nut roast|$17|Red onion gravy, honey carrots'],
    note: 'Book ahead — we always sell out by 3 pm.', author: 'The Fox & Fern team' }),
  dl('mn4k-specials-cafe-dl', 'k4MenuSpecials', 'coral', 'poppins-dmsans', 'Café specials menu card', ['food'], ['cafe', 'daily specials', 'lunch', 'soup of the day', 'menu card'], {
    kicker: 'Lunch specials', head: 'Today at Pebble', sub: 'Soup, salad and a slice.', labels: { day: 'Monday', dd: '10' },
    items: ['Tomato & basil soup|$7|With sourdough', 'Halloumi salad|$11|Grains, herbs, pomegranate', 'Banana bread|$4|Toasted, with butter'],
    note: 'Our soups are always vegan.', author: 'Pebble Café' }),
  dl('mn4k-specials-sushi-dl', 'k4MenuSpecials', 'mono', 'grotesk-plex', 'Sushi specials menu card', ['food', 'minimal'], ['sushi', 'japanese food', 'specials', 'restaurant', 'menu card'], {
    kicker: 'Chef’s choice', head: 'Today’s Catch', sub: 'Limited pieces each day.', labels: { day: 'Friday', dd: '21' },
    items: ['Torched salmon nigiri|$9|Two pieces, yuzu', 'Spicy tuna roll|$12|Eight pieces', 'Chirashi bowl|$22|Chef’s selection over rice'],
    note: 'Ask about gluten-free soy sauce.', author: 'Kai Sushi Bar' }),
  // takeaway fold
  mn('mn4k-fold-noodles', 'k4MenuFold', 'crimson', 'anton-roboto', 'Noodle bar takeaway menu', ['food', 'bold'], ['takeaway menu', 'noodles', 'asian food', 'delivery', 'trifold menu'], {
    brand: 'Wok This Way', head: 'Noodles to Go', sub: 'Fresh noodles, big flavours. Free delivery over $25.', icon: 'lucide:soup', cta: 'Call to order',
    labels: { hours: 'Mon – Thu|11:30 – 21:30|Fri – Sat|11:30 – 23:00|Sunday|12:00 – 21:00' },
    items: ['# Noodles', 'Pad thai|$13|Tamarind, peanuts', 'Dan dan|$12|Sesame, chili oil', 'Beef chow fun|$14|Wide rice noodles', 'Ramen|$14|Pork or miso', 'Singapore noodles|$13|Curry, prawns', '# Rice', 'Egg fried rice|$9', 'Chicken katsu curry|$14', 'Thai basil tofu|$12', '# Small plates', 'Gyoza (6)|$7', 'Spring rolls (4)|$6', 'Edamame|$5', 'Prawn crackers|$4', '# Drinks', 'Thai iced tea|$4', 'Lychee soda|$3.5'],
    phone: '+1 555 0166', web: 'wokthisway.example' }),
  mn('mn4k-fold-curry', 'k4MenuFold', 'puja', 'poppins-dmsans', 'Curry house takeaway menu', ['food'], ['takeaway menu', 'indian food', 'curry', 'delivery', 'trifold menu'], {
    brand: 'Saffron Spoon', head: 'Curry Night In', sub: 'Every curry comes with rice or naan.', icon: 'lucide:flame', cta: 'Order now',
    labels: { hours: 'Tue – Thu|17:00 – 22:00|Fri – Sat|17:00 – 23:00|Sunday|16:00 – 21:30' },
    items: ['# Starters', 'Onion bhaji|$6', 'Vegetable samosa (2)|$6', 'Chicken tikka|$8', 'Paneer pakora|$7', '# Curries', 'Butter chicken|$15|Mild', 'Lamb rogan josh|$17|Medium', 'Chana masala|$12|Vegan', 'Prawn madras|$17|Hot', 'Saag paneer|$13|Mild', '# Sides', 'Garlic naan|$3.5', 'Pilau rice|$3.5', 'Bombay potatoes|$5', 'Mango lassi|$4'],
    phone: '+1 555 0148', web: 'saffronspoon.example' }),
  mn('mn4k-fold-pizza', 'k4MenuFold', 'sky', 'alfa-worksans', 'Pizzeria takeaway menu', ['food'], ['takeaway menu', 'pizza', 'pizzeria', 'delivery', 'trifold menu'], {
    brand: 'Blue Door Pizza', head: 'Pizza Night Sorted', sub: 'Stone-baked, delivered hot within 40 minutes.', icon: 'lucide:pizza', cta: 'Order by phone',
    labels: { hours: 'Every day|16:00 – 23:00|Fri – Sat|until 00:30' },
    items: ['# Pizzas 12"', 'Margherita|$12', 'Pepperoni|$14', 'Four cheese|$14', 'Veggie supreme|$14', 'BBQ chicken|$15', 'Hot honey|$15', '# Sides', 'Garlic bread|$5', 'Chicken wings (8)|$9', 'Caesar salad|$8', 'Fries|$4', '# Desserts & drinks', 'Cookie dough pot|$5', 'Tiramisu|$6', 'Soft drinks|$2.5'],
    phone: '+1 555 0193', web: 'bluedoorpizza.example' }),
];
