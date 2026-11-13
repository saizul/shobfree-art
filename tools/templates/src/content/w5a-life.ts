/** W5-A reels: real estate tours, recipes, fitness, travel. Original copy; agents, addresses, phones (+1 555 01xx) are fictional. */
import type { Entry } from '../catalog.ts';
import { reel as r } from './w5a-tags.ts';

export const W5A_LIFE: Entry[] = [
  /* ---------- real estate tour (4 pages) ---------- */
  r('rl5a-tour-family', 'r5Tour', 'ivory', 'dmserif-dmsans', 'Family Home Tour Reel', ['real-estate'], ['house tour', 'property tour', 'just listed', 'home for sale', 'realtor', 'multi scene'], {
    kicker: 'Just listed', head: 'The Maple House', place: '24 Maple Grove, Ashford', price: '$685,000', stats: [{ v: '4', l: 'Beds' }, { v: '3', l: 'Baths' }, { v: '2,150', l: 'Sq ft' }], items: ['South-facing garden', 'New kitchen, 2025', 'Walk to two schools', 'Double garage'], name: 'Jordan Ellis', role: 'Harbour Homes Realty', phone: '+1 555 0142', cta: 'Book a viewing', brand: 'harbourhomes.example' }),
  r('rl5a-tour-apartment', 'r5Tour', 'midnight', 'grotesk-plex', 'City Apartment Tour Reel', ['real-estate'], ['apartment tour', 'condo', 'city living', 'for rent', 'property video'], {
    kicker: 'For rent', head: 'Loft 12B, Dock Street', place: 'Riverside district, 12th floor', price: '$2,400 / month', stats: [{ v: '2', l: 'Beds' }, { v: '1', l: 'Bath' }, { v: '980', l: 'Sq ft' }], items: ['Floor-to-ceiling windows', 'Rooftop terrace access', 'Gym and bike room', 'Pets welcome'], name: 'Mina Torres', role: 'Lettings, Dockside Living', phone: '+1 555 0177', cta: 'Request a tour', brand: 'docksideliving.example', labels: { photos: 'city,interior,rooms', hf: 'grotesk', room1: 'Open living with river views' } }),
  r('rl5a-tour-cottage', 'r5Tour', 'forest', 'playfair-lato', 'Country Cottage Tour Reel', ['real-estate', 'nature'], ['cottage', 'house tour', 'country home', 'for sale', 'realtor'], {
    kicker: 'New on the market', head: 'Bramble Cottage', place: 'Lower Fenwick, Westvale', price: '$420,000', stats: [{ v: '3', l: 'Beds' }, { v: '2', l: 'Baths' }, { v: '0.5', l: 'Acre' }], items: ['Original oak beams', 'Wood-burning stove', 'Orchard and veg beds', 'Quiet lane, big skies'], name: 'Rose Ainsley', role: 'Westvale Country Homes', phone: '+1 555 0163', cta: 'Arrange a visit', brand: 'westvalehomes.example', labels: { photos: 'homes,interior,nature', hf: 'playIt', room1: 'Cosy rooms, real fireplaces' } }),
  r('rl5a-tour-modern', 'r5Tour', 'mono', 'montserrat-opensans', 'Modern Villa Tour Reel', ['real-estate', 'minimal'], ['luxury home', 'villa tour', 'modern house', 'for sale', 'architecture'], {
    kicker: 'Exclusive listing', head: 'Villa Serra', place: 'Cliff Road, Southbank', price: '$1,950,000', stats: [{ v: '5', l: 'Beds' }, { v: '4', l: 'Baths' }, { v: '3,600', l: 'Sq ft' }], items: ['Infinity pool', 'Smart home throughout', 'Sea views from every room', 'Private cinema'], name: 'Adrian Wolfe', role: 'Wolfe & Hart Estates', phone: '+1 555 0108', cta: 'Private viewing', brand: 'wolfehart.example', labels: { photos: 'homes,rooms,interior', hf: 'archivo', room1: 'Light, glass and stone' } }),
  r('rl5a-tour-starter', 'r5Tour', 'coral', 'poppins-dmsans', 'First Home Tour Reel', ['real-estate', 'finance'], ['first home', 'starter home', 'house tour', 'for sale', 'first time buyer'], {
    kicker: 'Perfect first home', head: '7 Linden Row', place: 'Eastport, close to the station', price: '$315,000', stats: [{ v: '2', l: 'Beds' }, { v: '1', l: 'Bath' }, { v: '860', l: 'Sq ft' }], items: ['Freshly painted', 'Sunny patio garden', 'Low running costs', 'Ten minutes to the station'], name: 'Sam Okoro', role: 'Brightkey Realty', phone: '+1 555 0125', cta: 'See it this weekend', brand: 'brightkey.example', labels: { hf: 'jakarta' } }),

  /* ---------- single listing ---------- */
  r('rl5a-list-townhouse', 'r5Listing', 'paper', 'playfair-lato', 'Townhouse Listing Reel', ['real-estate'], ['just listed', 'listing', 'open house', 'property', 'realtor'], {
    kicker: 'Just listed', head: 'Georgian townhouse', place: '9 Cedar Terrace, Old Town', stats: [{ v: '3', l: 'beds' }, { v: '2', l: 'baths' }, { v: '1,640', l: 'sq ft' }], price: '$740,000', labels: { seal: 'Open house Sat 11–1' } }),
  r('rl5a-list-bungalow', 'r5Listing', 'mint', 'dmserif-dmsans', 'Bungalow Listing Reel', ['real-estate'], ['listing', 'bungalow', 'for sale', 'open house', 'single storey'], {
    kicker: 'New price', head: 'Garden bungalow', place: '31 Willow Close, Fenwick', stats: [{ v: '2', l: 'beds' }, { v: '1', l: 'bath' }, { v: '1,020', l: 'sq ft' }], price: '$389,000', labels: { seal: 'Price reduced', hf: 'dm' } }),
  r('rl5a-list-rental', 'r5Listing', 'sky', 'jakarta-jakarta', 'Apartment Rental Listing Reel', ['real-estate'], ['for rent', 'apartment', 'listing', 'rental', 'move in'], {
    kicker: 'Available now', head: 'Bright 1-bed flat', place: 'Harbour Lane, Eastport', stats: [{ v: '1', l: 'bed' }, { v: '1', l: 'bath' }, { v: '640', l: 'sq ft' }], price: '$1,450 / mo', labels: { seal: 'Move in June', photo: 'interior', hf: 'jakarta' } }),
  r('rl5a-list-sold', 'r5Listing', 'royal', 'cinzel-garamond', 'Sold Property Reel', ['real-estate', 'celebration'], ['sold', 'just sold', 'listing', 'realtor', 'success'], {
    kicker: 'Just sold', head: 'Lakeside family home', place: 'Shore Road, Lakeview', stats: [{ v: '4', l: 'beds' }, { v: '3', l: 'baths' }, { v: '2,300', l: 'sq ft' }], price: 'Sold in 9 days', labels: { seal: 'Sold over asking', hf: 'cinzel' } }),
  r('rl5a-list-studio', 'r5Listing', 'terracotta', 'oswald-sourcesans', 'Studio Space Listing Reel', ['real-estate', 'business'], ['commercial space', 'studio for rent', 'listing', 'office', 'workspace'], {
    kicker: 'Workspace to let', head: 'Creative studio unit', place: 'Unit 4, Riverside Works', stats: [{ v: '1', l: 'room' }, { v: '1', l: 'wc' }, { v: '1,200', l: 'sq ft' }], price: '$1,800 / mo', labels: { seal: 'Viewings this week', photo: 'workspace', hf: 'oswald' } }),

  /* ---------- recipe (4 pages) ---------- */
  r('rl5a-recipe-pasta', 'r5Recipe', 'crimson', 'dmserif-dmsans', 'Tomato Pasta Recipe Reel', ['food'], ['recipe', 'pasta recipe', 'dinner idea', 'cooking video', 'easy recipe', 'multi scene'], {
    kicker: 'Weeknight dinner', head: 'Roasted tomato pasta', time: '25 min', items: ['400 g|cherry tomatoes', '3|garlic cloves', '250 g|spaghetti', '2 tbsp|olive oil', '1 handful|basil', 'to taste|salt and pepper'], cta: 'Follow for more recipes', handle: '@saffronspoon', labels: { serves: 'Serves 2', level: 'Easy', steps: 'Roast the tomatoes and garlic at 200°C for 15 minutes.|Cook the spaghetti until just tender.|Crush the tomatoes, toss with pasta and a splash of pasta water.|Finish with basil, olive oil and pepper.', photo: 'food' } }),
  r('rl5a-recipe-pancakes', 'r5Recipe', 'sunshine', 'fredoka-nunito', 'Fluffy Pancakes Recipe Reel', ['food', 'kids'], ['recipe', 'pancakes', 'breakfast', 'brunch', 'easy recipe'], {
    kicker: 'Sunday breakfast', head: 'Fluffy pancakes', time: '20 min', items: ['200 g|flour', '2 tsp|baking powder', '1|egg', '250 ml|milk', '1 tbsp|sugar', 'pinch|salt'], cta: 'Save for Sunday', handle: '@crumbandco', labels: { serves: 'Makes 8', level: 'Easy', steps: 'Whisk the dry ingredients together.|Beat in the egg and milk until just smooth.|Cook ladles on a medium pan until bubbles form.|Flip, cook one more minute and stack high.', photo: 'bakery', hf: 'fredoka' } }),
  r('rl5a-recipe-curry', 'r5Recipe', 'terracotta', 'oswald-sourcesans', 'Chickpea Curry Recipe Reel', ['food', 'health'], ['recipe', 'curry', 'vegan recipe', 'one pot', 'healthy dinner'], {
    kicker: 'One pot, plant based', head: 'Creamy chickpea curry', time: '30 min', items: ['1|onion', '2 tbsp|curry paste', '400 g|chickpeas', '400 ml|coconut milk', '2 handfuls|spinach', '1|lime'], cta: 'Try it tonight', handle: '@saffronspoon', labels: { serves: 'Serves 4', level: 'Easy', steps: 'Soften the onion in a little oil.|Stir in the curry paste for one minute.|Add chickpeas and coconut milk, simmer 15 minutes.|Wilt in spinach and finish with lime.', photo: 'food', hf: 'oswald' } }),
  r('rl5a-recipe-cookies', 'r5Recipe', 'paper', 'playfair-lato', 'Brown Butter Cookies Recipe Reel', ['food'], ['recipe', 'cookies', 'baking', 'dessert', 'bake with me'], {
    kicker: 'Bake with me', head: 'Brown butter cookies', time: '40 min', items: ['115 g|butter', '150 g|brown sugar', '1|egg', '180 g|flour', '1/2 tsp|baking soda', '150 g|dark chocolate'], cta: 'Save this recipe', handle: '@crumbandco', labels: { serves: 'Makes 12', level: 'Medium', steps: 'Brown the butter until nutty, then cool.|Beat with sugar and egg until glossy.|Fold in flour, soda and chopped chocolate.|Bake at 180°C for 10–12 minutes.', photo: 'bakery', hf: 'playIt' } }),
  r('rl5a-recipe-smoothie', 'r5Recipe', 'mint', 'poppins-dmsans', 'Green Smoothie Recipe Reel', ['food', 'health'], ['recipe', 'smoothie', 'healthy drink', 'breakfast', 'quick recipe'], {
    kicker: 'Five-minute breakfast', head: 'Green glow smoothie', time: '5 min', items: ['1|banana', '1 cup|spinach', '1/2 cup|mango', '1 tbsp|oats', '250 ml|oat milk'], cta: 'Follow for more', handle: '@plateplan', labels: { serves: 'Serves 1', level: 'Easy', steps: 'Add everything to the blender.|Blend for 45 seconds until smooth.|Pour, top with seeds and enjoy.', photo: 'produce' } }),

  /* ---------- plate ---------- */
  r('rl5a-plate-salad', 'r5Plate', 'mint', 'fredoka-nunito', 'Summer Salad Plate Reel', ['food', 'health'], ['recipe', 'salad', 'healthy eating', 'ingredients', 'lunch idea'], {
    kicker: 'Lunch in 10 minutes', head: 'Summer crunch salad', items: ['Cucumber', 'Feta', 'Mint', 'Lemon', 'Chickpeas'], time: '10 min', handle: '@plateplan', labels: { serves: 'Serves 2', photo: 'produce', hf: 'lilita' } }),
  r('rl5a-plate-ramen', 'r5Plate', 'midnight', 'bebas-inter', 'Ramen Bowl Plate Reel', ['food'], ['recipe', 'ramen', 'noodles', 'dinner', 'comfort food'], {
    kicker: 'Late-night bowl', head: 'Miso ramen', items: ['Noodles', 'Soft egg', 'Miso', 'Spring onion', 'Chilli oil'], time: '20 min', handle: '@noodlenight', labels: { serves: 'Serves 1', photo: 'food', hf: 'bebas' } }),
  r('rl5a-plate-brunch', 'r5Plate', 'coral', 'dmserif-dmsans', 'Brunch Plate Reel', ['food', 'lifestyle'], ['brunch', 'avocado toast', 'breakfast', 'cafe menu', 'ingredients'], {
    kicker: 'Weekend brunch', head: 'Smashed avo toast', items: ['Sourdough', 'Avocado', 'Chilli', 'Lime', 'Poached egg'], time: '12 min', handle: '@saffronspoon', labels: { serves: 'Serves 2', photo: 'food', hf: 'dmIt' } }),
  r('rl5a-plate-cake', 'r5Plate', 'blush', 'cormorant-vibes', 'Berry Cake Plate Reel', ['food', 'celebration'], ['cake', 'dessert', 'baking', 'berries', 'bakery'], {
    kicker: 'Bakery special', head: 'Berry cream cake', items: ['Sponge', 'Berries', 'Cream', 'Vanilla', 'Lemon zest'], time: '1 hr', handle: '@crumbandco', labels: { serves: '8 slices', photo: 'bakery', hf: 'vibes' } }),
  r('rl5a-plate-coffee', 'r5Plate', 'terracotta', 'oswald-sourcesans', 'Coffee Recipe Plate Reel', ['food'], ['coffee recipe', 'iced latte', 'cafe', 'drink recipe', 'barista'], {
    kicker: 'Barista at home', head: 'Iced honey latte', items: ['Espresso', 'Honey', 'Oat milk', 'Ice', 'Cinnamon'], time: '4 min', handle: '@kettleandkiln', labels: { serves: 'Serves 1', photo: 'coffee', hf: 'oswald' } }),

  /* ---------- workout card ---------- */
  r('rl5a-work-hiit', 'r5Workout', 'lime', 'oswald-sourcesans', 'HIIT Workout Card Reel', ['fitness'], ['workout', 'hiit', 'home workout', 'exercise plan', 'fitness routine'], {
    kicker: 'No equipment', head: 'Full body HIIT', items: ['Jump squats|40', 'Push-ups|30', 'Mountain climbers|40', 'Plank|45', 'Burpees|30', 'Rest|60'], cta: 'Save and try it', handle: '@ironleaf.fit', labels: { total: '20' } }),
  r('rl5a-work-yoga', 'r5Workout', 'lavender', 'montserrat-opensans', 'Morning Yoga Flow Reel', ['fitness', 'health'], ['yoga', 'morning stretch', 'flow', 'mobility', 'wellness'], {
    kicker: 'Gentle morning', head: 'Wake-up yoga flow', items: ['Cat cow|45', 'Downward dog|60', 'Low lunge|45', 'Child pose|60', 'Seated twist|45'], cta: 'Roll out your mat', handle: '@stillstudio.yoga', labels: { total: '12', hf: 'outfit' } }),
  r('rl5a-work-core', 'r5Workout', 'midnight', 'bebas-inter', 'Core Workout Card Reel', ['fitness'], ['core workout', 'abs', 'exercise', 'home gym', 'routine'], {
    kicker: 'Ten minutes', head: 'Core burner', items: ['Dead bug|40', 'Side plank L|30', 'Side plank R|30', 'Hollow hold|30', 'Bicycle crunch|40'], cta: 'Do it with me', handle: '@coredaily', labels: { total: '10', hf: 'bebas' } }),
  r('rl5a-work-run', 'r5Workout', 'sky', 'grotesk-plex', 'Running Warm-up Card Reel', ['fitness', 'health'], ['warm up', 'running', 'mobility', 'pre run', 'drills'], {
    kicker: 'Before every run', head: 'Runner warm-up', items: ['Brisk walk|60', 'Leg swings|30', 'High knees|30', 'Butt kicks|30', 'Strides|45'], cta: 'Save for run day', handle: '@riversiderunners', labels: { total: '8', hf: 'grotesk' } }),
  r('rl5a-work-desk', 'r5Workout', 'paper', 'poppins-dmsans', 'Desk Stretch Break Reel', ['fitness', 'business'], ['desk stretches', 'office workout', 'posture', 'stretch break', 'wellbeing at work'], {
    kicker: 'Office break', head: 'Desk reset stretches', items: ['Neck rolls|30', 'Shoulder shrugs|30', 'Chest opener|30', 'Seated twist|30', 'Wrist circles|20'], cta: 'Share with a coworker', handle: '@deskwisdom', labels: { total: '5', hf: 'fredoka' } }),

  /* ---------- rounds ---------- */
  r('rl5a-rounds-legs', 'r5Rounds', 'crimson', 'anton-roboto', 'Leg Day Rounds Reel', ['fitness'], ['workout', 'leg day', 'rounds', 'circuit', 'gym video', 'multi scene'], {
    kicker: '3 rounds', head: 'Leg day circuit', sub: 'Rest 60 seconds between rounds', items: ['Goblet squat|x12|Chest up, knees out', 'Reverse lunge|x10|Each leg, slow and steady', 'Glute bridge|x15|Squeeze at the top', 'Calf raise|x20|Full range, no bouncing'], labels: { photo: 'fitness' } }),
  r('rl5a-rounds-arms', 'r5Rounds', 'midnight', 'bebas-inter', 'Arm Day Rounds Reel', ['fitness'], ['workout', 'arm day', 'dumbbell', 'circuit', 'strength'], {
    kicker: '4 rounds', head: 'Dumbbell arms', sub: 'Pick a weight you can control', items: ['Bicep curl|x12|Elbows pinned to your sides', 'Shoulder press|x10|Brace your core', 'Tricep dip|x12|Use a sturdy chair', 'Hammer curl|x12|Slow on the way down'], labels: { photo: 'fitness', hf: 'bebas' } }),
  r('rl5a-rounds-cardio', 'r5Rounds', 'sunshine', 'anton-roboto', 'Cardio Blast Rounds Reel', ['fitness'], ['cardio', 'rounds', 'hiit', 'sweat', 'home workout'], {
    kicker: 'Round 1 of 3', head: 'Cardio blast', sub: 'Move fast, rest 30 seconds', items: ['Jumping jacks|40s|Stay light on your feet', 'Skaters|30s|Touch the floor each side', 'High knees|30s|Drive the arms'], labels: { photo: 'sports' } }),
  r('rl5a-rounds-mobility', 'r5Rounds', 'mint', 'oswald-sourcesans', 'Mobility Rounds Reel', ['fitness', 'health'], ['mobility', 'stretch routine', 'recovery', 'rounds', 'flexibility'], {
    kicker: '2 slow rounds', head: 'Hip mobility', sub: 'Breathe deep, no rushing', items: ['90/90 switch|x8|Tall spine, slow switch', 'World greatest stretch|x5|Each side', 'Deep squat hold|30s|Heels down if you can'], labels: { photo: 'fitness', hf: 'oswald' } }),
  r('rl5a-rounds-kids', 'r5Rounds', 'candy', 'fredoka-nunito', 'Kids Movement Break Reel', ['fitness', 'kids'], ['kids exercise', 'movement break', 'classroom activity', 'rounds', 'play'], {
    kicker: 'Brain break', head: 'Move like animals', sub: 'Great for classrooms and living rooms', items: ['Frog jumps|x10|Squat low, jump high', 'Bear crawl|20s|Hands and feet only', 'Flamingo stand|15s|Each leg'], labels: { photo: 'sports', hf: 'lilita' } }),

  /* ---------- passport ---------- */
  r('rl5a-pass-lisbon', 'r5Passport', 'ocean', 'bebas-inter', 'City Break Travel Reel', ['travel'], ['travel video', 'city break', 'trip', 'destination', 'wanderlust'], {
    kicker: 'Weekend escape', head: 'Lisbon', sub: 'Three days of trams, tiles and custard tarts', items: ['Arrived 02.08', 'Lisbon PT'], handle: '@slowroads', labels: { photo: 'city' } }),
  r('rl5a-pass-alps', 'r5Passport', 'sky', 'bebas-inter', 'Mountain Trip Travel Reel', ['travel', 'nature'], ['travel video', 'mountains', 'hiking trip', 'adventure', 'destination'], {
    kicker: 'Hiking season', head: 'The Alps', sub: 'Five huts, 62 km and one very good view', items: ['Summit 14.07', 'Trail pass'], handle: '@highpaths', labels: { photo: 'mountain' } }),
  r('rl5a-pass-island', 'r5Passport', 'coral', 'bebas-inter', 'Island Getaway Travel Reel', ['travel'], ['travel video', 'island', 'beach holiday', 'getaway', 'summer'], {
    kicker: 'Out of office', head: 'Island time', sub: 'Turquoise water, no plans, no alarms', items: ['Arrived 21.06', 'Sun stamp'], handle: '@wanderkit', labels: { photo: 'beach' } }),
  r('rl5a-pass-roadtrip', 'r5Passport', 'terracotta', 'oswald-sourcesans', 'Road Trip Travel Reel', ['travel', 'nature'], ['road trip', 'travel video', 'adventure', 'route', 'van life'], {
    kicker: 'Coast to coast', head: 'Road trip', sub: '1,200 miles, 9 towns, too many snacks', items: ['Day 1 Start', 'Day 9 Finish'], handle: '@openroad.diary', labels: { photo: 'nature', hf: 'oswald' } }),
  r('rl5a-pass-tea', 'r5Passport', 'emerald', 'bebas-inter', 'Tea Hills Travel Reel', ['travel', 'nature'], ['travel video', 'tea garden', 'green hills', 'nature trip', 'destination'], {
    kicker: 'Green escape', head: 'Tea country', sub: 'Morning mist and rows of green as far as you can see', items: ['Arrived 05.11', 'Hill stamp'], handle: '@slowroads', labels: { photo: 'tea' } }),

  /* ---------- polaroids ---------- */
  r('rl5a-pola-summer', 'r5Polaroids', 'paper', 'poppins-dmsans', 'Summer Memories Polaroid Slideshow Reel', ['travel', 'lifestyle'], ['photo slideshow', 'memories', 'polaroid', 'summer recap', 'photo dump'], {
    head: 'Summer recap', kicker: 'summer recap', items: ['first swim of the year|beach', 'market mornings|food', 'golden hour walks|nature', 'the best gelato|bakery'], handle: '@ourlittletrips' }),
  r('rl5a-pola-city', 'r5Polaroids', 'stone', 'poppins-dmsans', 'City Trip Polaroid Slideshow Reel', ['travel'], ['photo slideshow', 'city trip', 'polaroid', 'travel diary', 'photo dump'], {
    head: 'Our city weekend', kicker: 'city weekend', items: ['rooftops at dusk|city', 'tiny coffee bar|coffee', 'lights after dark|night', 'one last walk|city'], handle: '@slowroads' }),
  r('rl5a-pola-wedding', 'r5Polaroids', 'blush', 'cormorant-vibes', 'Wedding Day Polaroid Slideshow Reel', ['love', 'celebration'], ['wedding recap', 'photo slideshow', 'polaroid', 'memories', 'just married'], {
    head: 'Our wedding day', kicker: 'just married', items: ['the flowers|flowers', 'the venue|wedding', 'the cake|bakery', 'the party|festival'], handle: '@avaandleo' }),
  r('rl5a-pola-autumn', 'r5Polaroids', 'terracotta', 'poppins-dmsans', 'Autumn Days Polaroid Slideshow Reel', ['nature', 'lifestyle'], ['photo slideshow', 'autumn', 'polaroid', 'cosy season', 'memories'], {
    head: 'Autumn days', kicker: 'autumn days', items: ['misty hills|mountain', 'hot drinks|tea', 'reading corner|books', 'long walks|nature'], handle: '@cosyseason' }),
  r('rl5a-pola-hike', 'r5Polaroids', 'forest', 'poppins-dmsans', 'Hiking Trip Polaroid Slideshow Reel', ['travel', 'nature'], ['photo slideshow', 'hiking', 'polaroid', 'trail diary', 'outdoors'], {
    head: 'Trail diary', kicker: 'trail diary', items: ['sunrise start|mountain', 'lake lunch|nature', 'the last climb|mountain'], handle: '@highpaths' }),

  /* ---------- itinerary ---------- */
  r('rl5a-itin-rome', 'r5Itinerary', 'paper', 'playfair-lato', 'Three Day City Itinerary Reel', ['travel'], ['itinerary', 'travel guide', 'trip plan', 'city guide', '3 days'], {
    head: 'Three days in the old city', sub: 'Save this plan', items: ['Day 1|Old town walk, river cruise, dinner in the square', 'Day 2|Museums in the morning, market lunch, rooftop sunset', 'Day 3|Day trip to the coast and a slow last dinner'], handle: '@slowroads', labels: { photos: 'city,food,beach' } }),
  r('rl5a-itin-beach', 'r5Itinerary', 'ocean', 'poppins-dmsans', 'Beach Week Itinerary Reel', ['travel'], ['itinerary', 'beach holiday', 'trip plan', 'vacation', 'travel guide'], {
    head: 'A lazy beach week', sub: 'Copy our plan', items: ['Day 1–2|Swim, nap, repeat, seafood at sunset', 'Day 3|Snorkel trip to the little bay', 'Day 4–5|Boat day and the island market', 'Day 6–7|Spa, books and one big farewell dinner'], handle: '@wanderkit', labels: { photos: 'beach,food,nature', hf: 'fredoka' } }),
  r('rl5a-itin-food', 'r5Itinerary', 'crimson', 'dmserif-dmsans', 'Food Tour Itinerary Reel', ['food', 'travel'], ['food tour', 'itinerary', 'what to eat', 'travel guide', 'street food'], {
    head: 'Eat your way through the weekend', sub: 'Food lover itinerary', items: ['Friday|Street food night market', 'Saturday|Bakery crawl and long lunch', 'Sunday|Coffee tasting and farewell feast'], handle: '@saffronspoon', labels: { photos: 'food,bakery,coffee', hf: 'dmIt' } }),
  r('rl5a-itin-hike', 'r5Itinerary', 'forest', 'oswald-sourcesans', 'Hiking Itinerary Reel', ['travel', 'nature'], ['hiking itinerary', 'trail plan', 'mountains', 'outdoor trip', 'trek'], {
    head: 'Hut-to-hut trek', sub: '4 days · 48 km', items: ['Day 1|Valley start, 12 km to Pine Hut', 'Day 2|Ridge walk with lake views', 'Day 3|The big pass, 1,100 m up', 'Day 4|Long descent and a hot shower'], handle: '@highpaths', labels: { photos: 'mountain,nature,mountain', hf: 'oswald' } }),
  r('rl5a-itin-study', 'r5Itinerary', 'sky', 'jakarta-jakarta', 'School Trip Itinerary Reel', ['education', 'travel'], ['school trip', 'itinerary', 'field trip', 'students', 'schedule'], {
    head: 'Year 9 science trip', sub: 'Parents: save this', items: ['Day 1|Coach leaves 8 AM, coastal rock pools', 'Day 2|Observatory visit and night sky talk', 'Day 3|Nature reserve, home by 6 PM'], handle: 'Maple Grove School', labels: { photos: 'school,beach,nature', hf: 'jakarta' } }),
];
