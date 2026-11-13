/** W5-G digital signage (50; 20 animated): menu boards, photo menus, specials, lobby screens, schedules, wayfinding, retail promos, KPI screens, notices, queue boards. Fictional businesses; KPI figures are sample data. */
import type { Entry } from '../catalog.ts';
import type { Copy } from '../copy.ts';
import { sign } from './w5g-tags.ts';

type P = Parameters<typeof sign>;
/** Animated signage: labels.anim = '1' + animation tags. */
const sa = (id: string, layout: string, pal: string, fonts: string, title: string, topics: P[5], extra: string[], copy: Copy, preset = 'tv-landscape'): Entry =>
  sign(id, layout, pal, fonts, title, topics, extra, { ...copy, labels: { ...(copy.labels ?? {}), anim: '1' } }, preset, true);
const L = 'tv-landscape', V = 'tv-portrait';
const MENU = ['menu board', 'digital menu', 'restaurant screen', 'cafe screen', 'price list'];

export const W5G_SIGN: Entry[] = [
  /* ---------- menu board ---------- */
  sign('ds5g-menu-cafe', 'd5Menu', 'paper', 'playfair-lato', 'Cafe Menu Board Screen', 'food', [...MENU, 'coffee shop', 'cafe menu', 'drinks'], {
    brand: 'Copper Kettle', head: 'Coffee · Tea · Bakes', labels: { sections: 'Coffee,Tea,Bakes', photo: 'coffee' },
    items: ['Espresso|3.00', 'Flat white|4.20', 'Cappuccino|4.20', 'Oat latte|4.60', 'Cold brew|4.50', 'English breakfast|3.20', 'Jasmine green|3.40', 'Chai latte|4.40', 'Iced lemon tea|3.80', 'Fresh mint|3.20', 'Cinnamon bun|3.60', 'Almond croissant|3.90', 'Banana bread|3.40', 'Lemon tart|4.20', 'Cookie of the day|2.50'],
    note: 'Oat, almond and soy milk available at no extra cost' }),
  sa('ds5g-menu-burger', 'd5Menu', 'crimson', 'anton-roboto', 'Animated Burger Menu Board Screen', 'food', [...MENU, 'burger', 'fast food', 'diner'], {
    brand: 'Stack & Smash', head: 'Burgers · Sides · Shakes', labels: { sections: 'Burgers,Sides,Shakes', hf: 'anton', photo: 'food' },
    items: ['Classic smash|9.50', 'Double cheese|11.90', 'Smoky BBQ|11.50', 'Crispy chicken|10.50', 'Garden veggie|9.90', 'Fries|3.50', 'Sweet potato fries|4.20', 'Onion rings|4.00', 'Slaw|2.80', 'Mac bites|4.50', 'Vanilla|5.20', 'Chocolate|5.20', 'Strawberry|5.20', 'Salted caramel|5.60', 'Cookie crumble|5.80'],
    note: 'Ask our team about allergens · Gluten-free buns available' }),
  sign('ds5g-menu-juice', 'd5Menu', 'mint', 'poppins-dmsans', 'Juice Bar Menu Board Screen', ['food', 'health'], [...MENU, 'juice bar', 'smoothies', 'healthy'], {
    brand: 'Green Press', head: 'Juices · Smoothies · Bowls', labels: { sections: 'Juices,Smoothies,Bowls' },
    items: ['Green glow|6.50|Kale, apple, lemon', 'Sunrise|6.00|Orange, carrot, ginger', 'Beet boost|6.50|Beet, apple, mint', 'Berry blast|7.00|Mixed berries, banana', 'Tropical|7.00|Mango, pineapple, coconut', 'Peanut power|7.50|Banana, peanut, oats', 'Acai bowl|9.50|Granola, berries', 'Pitaya bowl|9.50|Dragon fruit, kiwi', 'Yogurt bowl|8.00|Honey, nuts, fruit'],
    note: 'Add a protein scoop for 1.50' }),
  sa('ds5g-menu-bakery', 'd5Menu', 'terracotta', 'dmserif-dmsans', 'Animated Bakery Menu Board Screen', 'food', [...MENU, 'bakery', 'bread', 'pastries'], {
    brand: 'Crumb & Co.', head: 'Fresh from the oven', labels: { sections: 'Breads,Pastries,Cakes', hf: 'dm', photo: 'bakery' },
    items: ['Country sourdough|5.50', 'Seeded rye|5.80', 'Baguette|2.80', 'Focaccia|4.50', 'Butter croissant|2.90', 'Pain au chocolat|3.20', 'Morning bun|3.50', 'Danish|3.40', 'Carrot cake slice|4.20', 'Chocolate fudge|4.50', 'Lemon drizzle|3.90', 'Cheesecake|4.80'],
    note: 'Whole cakes to order · 48 hours notice' }),
  sign('ds5g-menu-bar', 'd5Menu', 'midnight', 'bebas-inter', 'Bar Drinks Menu Board Screen', 'food', [...MENU, 'bar menu', 'drinks menu', 'mocktails', 'pub'], {
    brand: 'The Lantern Room', head: 'Drinks after dark', labels: { sections: 'Mocktails,Draft,Soft drinks', hf: 'bebas' },
    items: ['Cucumber cooler|6.50', 'Passion spritz|7.00', 'Ginger mule|6.50', 'Berry fizz|6.80', 'House lager|5.20', 'Pale ale|5.80', 'Stout|5.90', 'Cider|5.40', 'Sparkling water|2.50', 'Cola|2.80', 'Lemonade|3.00', 'Iced tea|3.20'],
    note: 'Happy hour 5–7 PM · Please drink responsibly' }),

  /* ---------- tall photo menu ---------- */
  sign('ds5g-tall-ramen', 'd5MenuTall', 'ekushey', 'oswald-sourcesans', 'Ramen Shop Portrait Menu Screen', 'food', [...MENU, 'ramen', 'noodles', 'portrait menu', 'vertical screen'], {
    brand: 'Noodle House', head: 'Ramen bowls', sub: 'Slow-cooked broth, fresh noodles every morning', labels: { photo: 'food', hf: 'oswald' }, price: 'Combo 14.90',
    items: ['Shoyu ramen|12.50|Soy broth, egg, greens', 'Miso ramen|12.90|Rich miso, corn, scallion', 'Spicy tan tan|13.50|Sesame, chilli, minced pork', 'Veggie ramen|11.90|Mushroom broth, tofu', 'Gyoza (6)|6.50|Pan-fried dumplings'], note: 'Extra noodles 2.00 · Egg 1.50' }, V),
  sa('ds5g-tall-coffee', 'd5MenuTall', 'paper', 'playfair-lato', 'Animated Coffee Portrait Menu Screen', 'food', [...MENU, 'coffee', 'portrait menu', 'vertical screen'], {
    brand: 'Slow Brew', head: 'Seasonal drinks', sub: 'Our autumn menu is here', labels: { photo: 'coffee', hf: 'play' }, price: 'New',
    items: ['Maple latte|4.90|Espresso, maple, steamed milk', 'Spiced chai|4.60|Black tea, warm spices', 'Pumpkin cold foam|5.20|Cold brew, pumpkin cream', 'Hazelnut mocha|5.10|Chocolate, hazelnut', 'Apple cider|3.90|Served warm'], note: 'Free extra shot with any bakery item' }, V),
  sign('ds5g-tall-pizza', 'd5MenuTall', 'coral', 'alfa-worksans', 'Pizzeria Portrait Menu Screen', 'food', [...MENU, 'pizza', 'pizzeria', 'portrait menu'], {
    brand: 'Forno Rosso', head: 'Wood-fired pizza', sub: 'Dough rested 48 hours', labels: { photo: 'food' }, price: '2 for 20',
    items: ['Margherita|9.00|Tomato, mozzarella, basil', 'Pepperoni|11.00|Spicy salami, honey', 'Funghi|10.50|Mushroom, garlic, thyme', 'Quattro formaggi|11.50|Four cheeses', 'Garden|10.50|Peppers, olives, onion', 'Garlic bread|4.50|With rosemary oil'], note: 'Gluten-free base available' }, V),
  sa('ds5g-tall-smoothie', 'd5MenuTall', 'candy', 'fredoka-nunito', 'Animated Smoothie Portrait Menu Screen', ['food', 'health'], [...MENU, 'smoothie', 'portrait menu', 'healthy drinks'], {
    brand: 'Blend Bar', head: 'Smoothie menu', sub: 'Real fruit, no added sugar', labels: { photo: 'food' }, price: '-20% before 10',
    items: ['Pink paradise|6.50|Strawberry, dragon fruit', 'Green machine|6.50|Spinach, mango, apple', 'Choco banana|6.90|Cacao, banana, oat milk', 'Sunny days|6.50|Mango, orange, turmeric', 'Berry oat|6.90|Blueberry, oats, yogurt'], note: 'Ask for a reusable cup' }, V),
  sign('ds5g-tall-tea', 'd5MenuTall', 'forest', 'cinzel-garamond', 'Tea Room Portrait Menu Screen', 'food', [...MENU, 'tea room', 'afternoon tea', 'portrait menu', 'elegant'], {
    brand: 'Willow Tea Room', head: 'Afternoon tea', sub: 'Served daily from 2 PM', labels: { photo: 'tea', hf: 'cinzel' },
    items: ['Classic afternoon tea|24.00|Sandwiches, scones, cakes', 'Cream tea|9.50|Two scones, jam, cream', 'Garden tea|22.00|Vegetarian selection', 'Pot of loose-leaf tea|4.50|Ask for today’s list'], note: 'Booking recommended at weekends' }, V),

  /* ---------- daily special ---------- */
  sa('ds5g-special-pasta', 'd5Special', 'crimson', 'playfair-lato', 'Animated Daily Special Pasta Screen', 'food', ['daily special', 'today special', 'restaurant screen', 'promo screen', 'pasta'], {
    kicker: "Chef's special", head: 'Lemon & basil linguine', sub: 'Fresh pasta, roasted tomatoes and toasted pine nuts.', price: '12.90', old: '15.50', time: 'Lunch 12–3 PM', place: 'Today only', labels: { photo: 'food', hf: 'play' } }),
  sign('ds5g-special-cake', 'd5Special', 'blush', 'dmserif-dmsans', 'Cake of the Day Special Screen', 'food', ['daily special', 'cake of the day', 'bakery screen', 'promo screen', 'dessert'], {
    kicker: 'Cake of the day', head: 'Raspberry rose sponge', sub: 'Light sponge, raspberry jam and rose cream.', price: '4.50', time: 'While it lasts', labels: { photo: 'bakery', hf: 'dm' } }),
  sa('ds5g-special-taco', 'd5Special', 'sunshine', 'anton-roboto', 'Animated Taco Tuesday Special Screen', 'food', ['daily special', 'taco tuesday', 'restaurant screen', 'promo screen', 'mexican food'], {
    kicker: 'Taco Tuesday', head: 'Three tacos + drink', sub: 'Pick any three fillings and a soft drink.', price: '9.99', old: '13.50', time: 'Every Tuesday', place: '5–10 PM', labels: { photo: 'food', hf: 'anton' } }),
  sign('ds5g-special-soup', 'd5Special', 'forest', 'poppins-dmsans', 'Soup of the Day Portrait Screen', 'food', ['daily special', 'soup of the day', 'cafe screen', 'portrait screen'], {
    kicker: 'Soup of the day', head: 'Roasted tomato & red pepper', sub: 'Served with warm sourdough and butter.', price: '6.50', time: 'From 11:30 AM', labels: { photo: 'food' } }, V),
  sign('ds5g-special-coffee', 'd5Special', 'royal', 'jakarta-jakarta', 'Drink of the Month Special Screen', 'food', ['drink of the month', 'coffee special', 'cafe screen', 'promo screen'], {
    kicker: 'Drink of the month', head: 'Honey lavender latte', sub: 'Local honey, a hint of lavender, velvety milk.', price: '4.80', time: 'All month', labels: { photo: 'coffee' } }),

  /* ---------- lobby welcome ---------- */
  sa('ds5g-lobby-office', 'd5Lobby', 'slate', 'jakarta-jakarta', 'Animated Office Lobby Welcome Screen', 'business', ['lobby screen', 'welcome screen', 'reception display', 'office', 'corporate', 'visitors'], {
    brand: 'Fernstack HQ', kicker: 'Welcome', head: 'Good morning, visitors from Lakeview Partners', sub: 'Please check in at reception. Your host will meet you shortly.', date: 'Thursday, 14 March',
    items: ['5|Product & Design', '4|Engineering', '3|Meeting rooms', '2|Cafe & Lounge', '1|Reception'], labels: { wifi: 'Guest wifi: Fernstack-Guest · Password at reception' } }),
  sign('ds5g-lobby-hotel', 'd5Lobby', 'ivory', 'cinzel-garamond', 'Hotel Lobby Welcome Screen', ['travel', 'business'], ['lobby screen', 'hotel screen', 'welcome screen', 'guest information', 'hospitality'], {
    brand: 'Harbourview Hotel', kicker: 'Welcome', head: 'We are delighted to have you with us', sub: 'Breakfast is served 7–10:30 AM in the Garden Room.', date: 'Saturday, 9 August',
    items: ['R|Rooftop bar', '2|Garden Room', '1|Spa & pool', 'G|Lobby & concierge', 'B|Parking'], labels: { hf: 'cinzel', wifi: 'Wifi: Harbourview-Guests · Room number + last name' } }),
  sa('ds5g-lobby-school', 'd5Lobby', 'sky', 'fredoka-nunito', 'Animated School Reception Welcome Screen', ['education', 'kids'], ['lobby screen', 'school screen', 'reception display', 'welcome screen', 'parents'], {
    brand: 'Maple Street Primary', kicker: 'Hello!', head: 'Welcome to our Spring Open Day', sub: 'Tours leave from the hall every 20 minutes.', date: 'Saturday, 22 March',
    items: ['H|Main hall', 'L|Library', 'S|Science lab', 'A|Art room', 'P|Playground'], labels: { wifi: 'Visitor wifi: MSP-Visitors · No password' } }),
  sign('ds5g-lobby-clinic', 'd5Lobby', 'mint', 'poppins-dmsans', 'Clinic Waiting Room Welcome Screen', 'health', ['lobby screen', 'clinic screen', 'waiting room', 'healthcare', 'patient information'], {
    brand: 'Brightwell Clinic', kicker: 'Welcome', head: 'Please check in and take a seat', sub: 'We will call your name when your clinician is ready.', date: 'Monday, 3 November',
    items: ['3|Physiotherapy', '2|Dental', '1|General practice', 'G|Pharmacy'], labels: { wifi: 'Wifi: Brightwell-Patients · care2026' } }),
  sign('ds5g-lobby-cowork', 'd5Lobby', 'lime', 'grotesk-plex', 'Coworking Space Lobby Screen', ['business', 'technology'], ['lobby screen', 'coworking', 'welcome screen', 'members', 'office'], {
    brand: 'Hive Works', kicker: 'Hey there', head: 'Make yourself at home, members and guests', sub: 'Coffee is free. Phone booths are on every floor.', date: 'Wednesday, 2 April',
    items: ['4|Quiet zone', '3|Studios', '2|Event space', '1|Cafe & desks'], labels: { hf: 'grotesk', wifi: 'Wifi: HiveWorks · makegoodthings' } }),

  /* ---------- schedule ---------- */
  sa('ds5g-sched-conf', 'd5Schedule', 'midnight', 'grotesk-plex', 'Animated Conference Agenda Screen', ['business', 'technology'], ['event schedule', 'agenda screen', 'conference', 'program', 'timetable'], {
    kicker: 'Day 1', head: 'Build Summit 2027', date: 'May 12', place: 'Hall A',
    items: ['09:00|Opening keynote: Small teams, big products|Main stage', '10:15|Designing calm software|Room 2', '11:30|Shipping weekly without burning out|Room 1', '13:00|Lunch and demos|Atrium', '14:30|Panel: The next decade of the web|Main stage', '16:00|Closing drinks|Terrace'], labels: { now: '1', hf: 'grotesk' } }),
  sign('ds5g-sched-gym', 'd5Schedule', 'coral', 'oswald-sourcesans', 'Gym Class Timetable Screen', 'fitness', ['class schedule', 'gym timetable', 'fitness classes', 'timetable', 'screen'], {
    kicker: 'Today at Ironleaf', head: 'Class timetable', date: 'Monday', place: 'Studios 1 & 2',
    items: ['07:00|Sunrise spin|Studio 1', '09:30|Strength basics|Studio 2', '12:15|Lunch HIIT|Studio 1', '17:30|Boxing fit|Studio 2', '18:30|Flow yoga|Studio 1', '19:30|Core and stretch|Studio 2'], labels: { now: '2', hf: 'oswald' } }),
  sa('ds5g-sched-wedding', 'd5Schedule', 'blush', 'cormorant-vibes', 'Animated Wedding Day Schedule Screen', ['love', 'celebration'], ['event schedule', 'wedding timeline', 'order of the day', 'wedding screen'], {
    kicker: 'Sam & Priya', head: 'Order of the day', date: 'June 12, 2027', place: 'Willow House',
    items: ['14:00|Ceremony|Garden', '15:00|Drinks and photos|Lawn', '17:00|Dinner|Barn', '19:00|Speeches|Barn', '20:00|First dance|Barn', '23:30|Carriages|Front gate'], labels: { now: '0', hf: 'garIt' } }),
  sign('ds5g-sched-library', 'd5Schedule', 'paper', 'notoserif-playfair', 'Library Events Portrait Schedule Screen', ['education', 'kids'], ['event schedule', 'library events', 'community', 'timetable', 'portrait screen'], {
    kicker: 'This week', head: 'At Maple Library', date: 'March 10–16', place: 'Community room',
    items: ['Mon 10:00|Baby rhyme time|Kids', 'Tue 16:00|Homework club|Study', 'Wed 18:00|Book club: The Lantern Keeper|Room 1', 'Thu 11:00|Computer help desk|Lobby', 'Fri 15:30|Lego builders|Kids', 'Sat 10:30|Story time|Kids', 'Sat 14:00|Local history talk|Room 1'], labels: { now: '2' } }, V),
  sign('ds5g-sched-meet', 'd5Schedule', 'slate', 'jakarta-jakarta', 'Meeting Room Bookings Screen', 'business', ['room schedule', 'meeting room', 'bookings', 'office screen', 'calendar'], {
    kicker: 'Room bookings', head: 'Today in the Oak Room', date: 'Tuesday', place: 'Floor 3',
    items: ['08:30|Design stand-up|Oak', '10:00|Client review: Juniper Lane|Oak', '12:00|Free|Oak', '13:30|Hiring panel|Oak', '15:00|Sprint planning|Oak'], labels: { now: '1', nowLabel: 'In use' } }),

  /* ---------- wayfinding ---------- */
  sign('ds5g-way-mall', 'd5Wayfind', 'midnight', 'jakarta-jakarta', 'Shopping Centre Directions Screen', ['business', 'ecommerce'], ['wayfinding', 'directions', 'directory', 'shopping centre', 'signage', 'portrait screen'], {
    kicker: 'You are here · Level 1', head: 'Find your way', note: 'Lifts and accessible toilets on every level',
    items: ['Food court|up lucide:utensils', 'Cinema|up lucide:clapperboard', 'Toilets|right lucide:baby', 'Car park|down lucide:car', 'Supermarket|left lucide:shopping-cart', 'Exit to Main Street|right lucide:door-open'] }, V),
  sign('ds5g-way-hospital', 'd5Wayfind', 'ocean', 'poppins-dmsans', 'Hospital Wayfinding Screen', 'health', ['wayfinding', 'directions', 'hospital', 'clinic', 'signage'], {
    kicker: 'Main entrance', head: 'Departments', note: 'Ask any staff member if you need help',
    items: ['Emergency|left lucide:siren', 'Outpatients|right lucide:clipboard-list', 'Radiology|up lucide:scan', 'Pharmacy|right lucide:pill', 'Cafe|left lucide:coffee', 'Lifts|up lucide:arrow-up-down'] }),
  sa('ds5g-way-event', 'd5Wayfind', 'royal', 'grotesk-plex', 'Animated Event Venue Directions Screen', ['business', 'music'], ['wayfinding', 'directions', 'event venue', 'festival', 'signage', 'portrait screen'], {
    kicker: 'Build Summit 2027', head: 'This way to…', note: 'Wristbands needed for all halls',
    items: ['Main stage|up lucide:mic', 'Workshops|right lucide:hammer', 'Expo hall|left lucide:store', 'Food trucks|right lucide:truck', 'Cloakroom|down lucide:shirt', 'Quiet room|left lucide:moon'], labels: { hf: 'grotesk' } }, V),
  sign('ds5g-way-campus', 'd5Wayfind', 'forest', 'oswald-sourcesans', 'Campus Directions Screen', 'education', ['wayfinding', 'campus map', 'university', 'directions', 'signage'], {
    kicker: 'North Gate', head: 'Campus directions', note: 'Shuttle bus every 15 minutes from the main square',
    items: ['Library|up lucide:library', 'Student centre|right lucide:users', 'Science block|left lucide:flask-conical', 'Sports hall|right lucide:dumbbell', 'Admissions|left lucide:graduation-cap', 'Bus stop|down lucide:bus'], labels: { hf: 'oswald' } }),
  sign('ds5g-way-airport', 'd5Wayfind', 'sunshine', 'bebas-inter', 'Terminal Directions Screen', 'travel', ['wayfinding', 'airport', 'terminal', 'directions', 'travel signage'], {
    kicker: 'Terminal 2', head: 'Departures', note: 'Allow 15 minutes to reach gates B20–B40',
    items: ['Gates B1–B19|right lucide:plane-takeoff', 'Gates B20–B40|left lucide:plane-takeoff', 'Security|up lucide:shield-check', 'Baggage drop|left lucide:luggage', 'Prayer room|right lucide:heart-handshake', 'Taxis|down lucide:car-taxi-front'], labels: { hf: 'bebas' } }, V),

  /* ---------- retail promo ---------- */
  sa('ds5g-retail-summer', 'd5Retail', 'coral', 'anton-roboto', 'Animated Summer Sale Store Screen', ['ecommerce', 'fashion'], ['retail promo', 'sale screen', 'in-store promo', 'summer sale', 'discount'], {
    off: '40%', kicker: 'Off summer styles', head: 'The summer sale is on', sub: 'Dresses, linen shirts and sandals.', date: 'Ends Sunday', labels: { photo: 'fashion', hf: 'anton' } }),
  sign('ds5g-retail-shoes', 'd5Retail', 'midnight', 'bebas-inter', 'Shoe Store Promo Screen', ['ecommerce', 'fashion'], ['retail promo', 'shoe sale', 'in-store promo', 'discount', 'footwear'], {
    off: '2 for 1', kicker: 'On all trainers', head: 'Step into spring', sub: 'Mix and match any two pairs.', date: 'This weekend only', labels: { photo: 'shoes', hf: 'bebas' } }),
  sa('ds5g-retail-plants', 'd5Retail', 'forest', 'poppins-dmsans', 'Animated Garden Centre Promo Portrait Screen', ['ecommerce', 'nature'], ['retail promo', 'garden centre', 'plant sale', 'in-store promo', 'portrait screen'], {
    off: '25%', kicker: 'Off houseplants', head: 'Green up your home', sub: 'Ferns, palms, pothos and more.', date: 'Until April 30', labels: { photo: 'plants' } }, V),
  sa('ds5g-retail-tech', 'd5Retail', 'lime', 'grotesk-plex', 'Animated Electronics Store Promo Screen', ['ecommerce', 'technology'], ['retail promo', 'electronics', 'tech deals', 'in-store promo', 'discount'], {
    off: '-30%', kicker: 'Headphones & speakers', head: 'Sound deals week', sub: 'Selected models, while stocks last.', date: 'Mon – Sun', labels: { photo: 'tech', hf: 'grotesk' } }),
  sign('ds5g-retail-beauty', 'd5Retail', 'blush', 'dmserif-dmsans', 'Beauty Counter Promo Portrait Screen', ['ecommerce', 'beauty'], ['retail promo', 'beauty', 'cosmetics', 'in-store promo', 'portrait screen'], {
    off: 'Free', kicker: 'Gift with purchase', head: 'Glow kit with any serum', sub: 'Mini cleanser, mist and balm.', date: 'This month', labels: { photo: 'beauty', hf: 'dm' } }, V),

  /* ---------- KPI ---------- */
  sa('ds5g-kpi-sales', 'd5Kpi', 'midnight', 'grotesk-plex', 'Animated Sales Dashboard Office Screen', 'business', ['kpi dashboard', 'office screen', 'sales dashboard', 'team metrics', 'data'], {
    brand: 'Northbeam Sales', head: 'This week at a glance', date: 'Week 11', stats: [{ v: '$84k', l: 'Revenue' }, { v: '126', l: 'New deals' }, { v: '94%', l: 'On target' }, { v: '4.8', l: 'Customer rating' }],
    items: ['Welcome Ana to the Lakeview team', 'Quarterly kickoff on Friday at 10 AM', 'Pizza lunch for hitting the March goal'], note: 'Sample data · Keep going, team: 6% to the quarterly goal', labels: { hf: 'grotesk' } }),
  sign('ds5g-kpi-support', 'd5Kpi', 'ocean', 'jakarta-jakarta', 'Support Team Dashboard Screen', ['business', 'technology'], ['kpi dashboard', 'support team', 'customer service', 'office screen', 'metrics'], {
    brand: 'Hellodesk Support', head: 'Support today', date: 'Live', stats: [{ v: '312', l: 'Tickets solved' }, { v: '4m', l: 'First reply' }, { v: '97%', l: 'Satisfaction' }, { v: '18', l: 'Open now' }],
    items: ['New macro library is live', 'Training: tone of voice, Wed 2 PM', 'Shout-out to Leo for 50 five-star replies'], note: 'Sample data · Thank you for every kind reply', labels: { chart: 'Tickets solved per day (sample)', bars: '210,240,198,260,312,280,295' } }),
  sign('ds5g-kpi-factory', 'd5Kpi', 'sunshine', 'oswald-sourcesans', 'Production Floor Safety Dashboard Screen', 'business', ['kpi dashboard', 'factory screen', 'safety', 'production', 'metrics'], {
    brand: 'Riverton Works', head: 'Production floor', date: 'Shift B', stats: [{ v: '128', l: 'Days without incident' }, { v: '2,450', l: 'Units today' }, { v: '98.6%', l: 'Quality pass' }, { v: '3', l: 'Lines running' }],
    items: ['Wear eye protection in zone C', 'Fire drill Thursday 11 AM', 'Line 2 maintenance on Saturday'], note: 'Sample data · Safety first, every shift', labels: { hf: 'oswald' } }),
  sa('ds5g-kpi-fund', 'd5Kpi', 'royal', 'poppins-dmsans', 'Animated Charity Fundraiser Progress Screen', ['nonprofit', 'business'], ['kpi dashboard', 'fundraising', 'charity', 'donation tracker', 'event screen'], {
    brand: 'Wellspring Trust', head: 'Fundraiser live', date: 'Gala night', stats: [{ v: '$48,200', l: 'Raised so far' }, { v: '512', l: 'Donors' }, { v: '24', l: 'Wells funded' }, { v: '80%', l: 'Of our goal' }],
    items: ['Text GIVE to 555-0142 to donate', 'Auction closes at 9:30 PM', 'Thank you to our volunteers'], note: 'Sample data · Every gift brings clean water closer', labels: { chart: 'Raised per hour (sample)', bars: '4,7,9,8,12,15,18' } }),
  sign('ds5g-kpi-school', 'd5Kpi', 'mint', 'fredoka-nunito', 'School Reading Challenge Screen', ['education', 'kids'], ['kpi dashboard', 'school screen', 'reading challenge', 'students', 'progress'], {
    brand: 'Maple Street Primary', head: 'Reading challenge', date: 'Week 4', stats: [{ v: '1,284', l: 'Books read' }, { v: '6B', l: 'Top class' }, { v: '92%', l: 'Pupils taking part' }, { v: '12', l: 'Days to go' }],
    items: ['Book swap on Friday in the hall', 'Author visit next Tuesday', 'Bring your reading log on Monday'], note: 'Keep reading, everyone!', labels: { chart: 'Books read per week', bars: '180,260,340,504' } }),

  /* ---------- notice ---------- */
  sign('ds5g-notice-gym', 'd5Notice', 'lime', 'oswald-sourcesans', 'Gym Rules Notice Screen', 'fitness', ['notice screen', 'gym rules', 'house rules', 'etiquette', 'signage'], {
    kicker: 'Ironleaf Gym', head: 'Gym etiquette', sub: 'Help us keep the floor safe and friendly.', note: 'Thank you for training with us',
    items: ['Wipe it down|Clean equipment after every use.', 'Rack your weights|Put plates and dumbbells back.', 'Share the kit|Let others work in between sets.', 'Use a towel|Bring one for benches and mats.', 'Headphones on|Keep music to yourself.', 'Ask for help|Our trainers are happy to show you.'],
    icons: ['lucide:spray-can', 'lucide:dumbbell', 'lucide:users', 'lucide:shirt', 'lucide:headphones', 'lucide:hand-helping'], labels: { hf: 'oswald' } }),
  sa('ds5g-notice-office', 'd5Notice', 'sky', 'jakarta-jakarta', 'Animated Office Kitchen Notice Screen', 'business', ['notice screen', 'office rules', 'kitchen etiquette', 'workplace', 'signage'], {
    kicker: 'Shared kitchen', head: 'Kitchen kindness', sub: 'A few small habits keep this space nice for everyone.', note: 'Questions? Ask the office team',
    items: ['Wash your mug|Or pop it in the dishwasher.', 'Label your food|Name and date on every box.', 'Fridge clear-out|Every Friday at 4 PM.', 'Sort the bins|Food, recycling, general.', 'Wipe the counter|Leave it ready for the next person.', 'Last coffee?|Start a new pot.'],
    icons: ['lucide:coffee', 'lucide:tag', 'lucide:refrigerator', 'lucide:recycle', 'lucide:sparkles', 'lucide:cup-soda'] }),
  sign('ds5g-notice-pool', 'd5Notice', 'ocean', 'poppins-dmsans', 'Swimming Pool Rules Portrait Screen', ['fitness', 'health'], ['notice screen', 'pool rules', 'safety rules', 'swimming', 'portrait screen'], {
    kicker: 'Lakeview Leisure', head: 'Pool safety', sub: 'Please read before you swim.', note: 'Lifeguards on duty during all public sessions',
    items: ['Shower first|Rinse off before entering.', 'No running|Floors are slippery.', 'No diving|In the shallow end.', 'Children|Under 8s with an adult.', 'Follow lifeguards|Their call is final.', 'Feeling unwell?|Please do not swim.'],
    icons: ['lucide:shower-head', 'lucide:footprints', 'lucide:ban', 'lucide:baby', 'lucide:life-buoy', 'lucide:thermometer'] }, V),
  sign('ds5g-notice-hygiene', 'd5Notice', 'mint', 'jakarta-jakarta', 'Clinic Hygiene Notice Screen', 'health', ['notice screen', 'hygiene', 'clinic', 'health and safety', 'signage'], {
    kicker: 'Brightwell Clinic', head: 'Help us keep everyone well', sub: 'General guidance for patients and visitors.', note: 'Thank you for caring for others',
    items: ['Clean your hands|Use the gel at the entrance.', 'Cover coughs|Use a tissue or your elbow.', 'Feeling unwell?|Tell reception when you arrive.', 'Keep it calm|Phones on silent, please.'],
    icons: ['lucide:hand', 'lucide:wind', 'lucide:message-circle', 'lucide:volume-x'] }),
  sa('ds5g-notice-library', 'd5Notice', 'terracotta', 'notoserif-playfair', 'Animated Library Quiet Zone Portrait Screen', 'education', ['notice screen', 'library rules', 'quiet zone', 'study space', 'portrait screen'], {
    kicker: 'Maple Library', head: 'Quiet study zone', sub: 'Everyone deserves a calm place to think.', note: 'Group rooms are on the ground floor',
    items: ['Whisper only|Save conversations for outside.', 'Phones on silent|Take calls in the lobby.', 'Covered drinks|No hot food, please.', 'One seat each|Do not save tables.'],
    icons: ['lucide:volume-1', 'lucide:smartphone', 'lucide:cup-soda', 'lucide:armchair'] }, V),

  /* ---------- queue ---------- */
  sa('ds5g-queue-bank', 'd5Queue', 'midnight', 'grotesk-plex', 'Animated Bank Queue Now Serving Screen', ['finance', 'business'], ['queue display', 'now serving', 'ticket number', 'bank', 'waiting area'], {
    brand: 'Coinly Bank · Riverton', kicker: 'Now serving', head: 'A 042', sub: 'Please go to counter 3',
    items: ['Counter 1|B 117', 'Counter 2|A 041', 'Counter 3|A 042', 'Counter 4|C 008'], note: 'Average wait today: 6 minutes. Thank you for your patience.' }),
  sign('ds5g-queue-pharmacy', 'd5Queue', 'mint', 'jakarta-jakarta', 'Pharmacy Queue Screen', 'health', ['queue display', 'now serving', 'pharmacy', 'waiting room', 'ticket number'], {
    brand: 'Greenleaf Pharmacy', kicker: 'Prescriptions ready', head: '215', sub: 'Collect at window 1',
    items: ['Window 1|215', 'Window 2|214', 'Consultation|Free'], note: 'Ask our pharmacist about free health checks.', labels: { listTitle: 'Window', listTitle2: 'Number' } }),
  sign('ds5g-queue-deli', 'd5Queue', 'crimson', 'oswald-sourcesans', 'Deli Counter Ticket Screen', 'food', ['queue display', 'now serving', 'deli counter', 'take a number', 'shop'], {
    brand: 'Market Hall Deli', kicker: 'Now serving', head: '58', sub: 'Next please!',
    items: ['Cheese|58', 'Meats|56', 'Bakery|61'], note: 'Take a ticket from the red machine by the door.', labels: { listTitle: 'Counter', listTitle2: 'Number' } }),
  sa('ds5g-queue-clinic', 'd5Queue', 'ocean', 'poppins-dmsans', 'Animated Clinic Patient Call Screen', 'health', ['queue display', 'patient call', 'clinic', 'waiting room', 'now serving'], {
    brand: 'Brightwell Clinic', kicker: 'Now calling', head: 'P 019', sub: 'Room 4 · Dr. Lane',
    items: ['Room 1|P 016', 'Room 2|P 018', 'Room 3|P 017', 'Room 4|P 019'], note: 'Please keep your ticket. Your number will appear when a room is ready.', labels: { listTitle: 'Room' } }),
  sign('ds5g-queue-office', 'd5Queue', 'slate', 'jakarta-jakarta', 'Service Desk Queue Screen', 'business', ['queue display', 'service desk', 'help desk', 'office', 'now serving'], {
    brand: 'City Services Centre', kicker: 'Now serving', head: 'D 105', sub: 'Desk 2 · Permits',
    items: ['Desk 1|D 104', 'Desk 2|D 105', 'Desk 3|E 033', 'Desk 4|Closed'], note: 'Most services are also available online at services.example.' }),
];
