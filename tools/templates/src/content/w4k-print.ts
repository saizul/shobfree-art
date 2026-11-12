/** W4-K flyers (A5/A4), rack cards (A5 + DL menu cards) and posters (A3/A4) for local services and venues. Fictional. */
import type { Entry } from '../catalog.ts';
import { mk, F_FLYER, F_POSTER, F_DL, F_MENU } from './w4k-tags.ts';

const fl = mk('flyer', F_FLYER, 'a5');
const fl4 = mk('flyer', F_FLYER, 'a4');
const rk = mk('flyer', [...F_FLYER, 'rack card', 'brochure card'], 'a5');
const rdl = mk('menu', [...F_DL, ...F_MENU], 'dl');
const po = mk('poster', F_POSTER, 'a3');
const po4 = mk('poster', F_POSTER, 'a4');

export const W4K_PRINT: Entry[] = [
  // service flyers
  fl('fl4k-svc-cleaning', 'k4FlyerService', 'ocean', 'montserrat-opensans', 'House cleaning service flyer', ['business', 'lifestyle'], ['cleaning service', 'house cleaning', 'maid', 'cleaner', 'home services'], {
    brand: 'Neat Nest Cleaning', head: 'Come Home to Clean', sub: 'Weekly, fortnightly or one-off cleans by friendly, vetted local cleaners.', icon: 'lucide:sparkles',
    items: ['Kitchens & bathrooms', 'Dusting & vacuuming', 'Eco-friendly products', 'Same cleaner every visit', 'Fully insured', 'No contracts'],
    labels: { areas: 'Riverside|Old Town|Hillcrest|Westfield' }, phone: '+1 555 0168', web: 'neatnest.example' }),
  fl('fl4k-svc-handyman', 'k4FlyerService', 'terracotta', 'oswald-sourcesans', 'Handyman service flyer', ['business'], ['handyman', 'home repair', 'odd jobs', 'diy', 'home services'], {
    brand: 'Fix-It Fred', head: 'No Job Too Small', sub: 'Shelves, doors, leaks and flat-pack — sorted the same week.', icon: 'lucide:hammer', labels: { seal: 'Free quote', areas: 'Northgate|Millbrook|Ashford' },
    items: ['Furniture assembly', 'Picture & TV hanging', 'Door & lock fixes', 'Tiling & grouting', 'Leaky taps', 'Painting touch-ups'], phone: '+1 555 0134', web: 'fixitfred.example' }),
  fl('fl4k-svc-garden', 'k4FlyerService', 'forest', 'poppins-dmsans', 'Garden care service flyer', ['nature', 'business'], ['gardener', 'lawn mowing', 'landscaping', 'garden maintenance', 'yard work'], {
    brand: 'Greenleaf Gardens', head: 'Your Garden, Looked After', sub: 'Regular visits or one-off tidy-ups, all year round.', icon: 'lucide:sprout', labels: { seal: '10% off first visit', areas: 'Elm Park|Lakeside|Brook Hill' },
    items: ['Lawn mowing & edging', 'Hedge trimming', 'Weeding & planting', 'Leaf clearance', 'Green waste removal', 'Seasonal planting'], phone: '+1 555 0141', web: 'greenleaf.example' }),
  fl4('fl4k-svc-mobile-mechanic', 'k4FlyerService', 'lime', 'anton-roboto', 'Mobile mechanic flyer', ['business', 'bold'], ['mobile mechanic', 'auto repair', 'car service', 'garage', 'car maintenance'], {
    brand: 'Wrench on Wheels', head: 'We Fix Cars at Your Door', sub: 'Servicing and repairs at home or work. Upfront prices, no surprises.', icon: 'lucide:wrench', labels: { seal: 'Same-day call-out' },
    items: ['Oil & filter service', 'Brakes & pads', 'Battery replacement', 'Diagnostics', 'Pre-purchase checks', '12-month warranty'], phone: '+1 555 0152', web: 'wrenchonwheels.example' }),
  fl('fl4k-svc-petsitter', 'k4FlyerService', 'candy', 'fredoka-nunito', 'Pet sitting service flyer', ['lifestyle', 'kids'], ['pet sitter', 'dog walker', 'cat sitter', 'pet care', 'pets'], {
    brand: 'Paws at Home', head: 'Happy Pets While You’re Away', sub: 'Home visits, walks and cuddles — with photo updates every visit.', icon: 'lucide:paw-print', labels: { seal: 'Meet & greet free', areas: 'Maple Ridge|Bayview|Central' },
    items: ['Dog walks', 'Cat visits', 'Feeding & meds', 'Overnight stays', 'Plant watering', 'Insured & DBS checked'], phone: '+1 555 0105', web: 'pawsathome.example' }),
  // timetables
  fl4('fl4k-tt-yoga', 'k4FlyerTimetable', 'ocean', 'jakarta-jakarta', 'Yoga class timetable flyer', ['fitness', 'health'], ['yoga studio', 'class timetable', 'class schedule', 'pilates', 'wellness'], {
    brand: 'Saltwater Yoga', head: 'Weekly Timetable', sub: 'All levels welcome. Arrive 10 minutes early for your first class.', labels: { times: '07:00|09:30|12:15|18:00|19:30' },
    items: ['0|0|Sunrise flow|0', '2|0|Sunrise flow|0', '4|0|Sunrise flow|0', '1|1|Gentle yoga|1', '3|1|Pilates mat|2', '5|1|Family yoga|1', '6|1|Slow Sunday|1', '0|2|Lunch stretch|2', '2|2|Lunch stretch|2', '0|3|Vinyasa|0', '1|3|Yin|3', '2|3|Power yoga|0', '3|3|Vinyasa|0', '4|3|Yin|3', '1|4|Beginners|1', '3|4|Restore|3', '5|2|Workshop|2'],
    cta: 'First week $25', phone: '+1 555 0121', web: 'saltwateryoga.example' }),
  fl4('fl4k-tt-gym', 'k4FlyerTimetable', 'lime', 'bebas-inter', 'Gym class schedule flyer', ['fitness', 'bold'], ['gym', 'fitness classes', 'class schedule', 'hiit', 'spin class'], {
    brand: 'Iron Yard Gym', head: 'Class Schedule', sub: 'Book through the app. Classes are 45 minutes.', labels: { days: 'Mon|Tue|Wed|Thu|Fri|Sat', times: '06:30|12:00|17:30|19:00' },
    items: ['0|0|HIIT|0', '1|0|Spin|1', '2|0|HIIT|0', '3|0|Spin|1', '4|0|Bootcamp|2', '5|0|Bootcamp|2', '0|1|Core|3', '2|1|Core|3', '4|1|Stretch|3', '0|2|Spin|1', '1|2|Boxfit|0', '2|2|Spin|1', '3|2|Boxfit|0', '0|3|Strength|2', '1|3|Yoga|3', '3|3|Strength|2'],
    cta: 'Try a class free', phone: '+1 555 0187' }),
  fl('fl4k-tt-swim', 'k4FlyerTimetable', 'sky', 'fredoka-nunito', 'Swim school timetable flyer', ['kids', 'fitness'], ['swim school', 'swimming lessons', 'kids classes', 'timetable', 'learn to swim'], {
    brand: 'Little Splashers', head: 'Lesson Times', sub: 'Small groups of 4. Ages 3 to 12.', labels: { days: 'Mon|Wed|Fri|Sat|Sun', times: '16:00|16:45|17:30|09:00' },
    items: ['0|0|Ducklings|0', '1|0|Ducklings|0', '2|0|Ducklings|0', '0|1|Stage 1|1', '1|1|Stage 2|1', '2|1|Stage 1|1', '0|2|Stage 3|2', '1|2|Stage 3|2', '3|3|Parent & baby|3', '4|3|Stage 2|1', '3|1|Stage 1|1', '4|1|Stage 3|2'],
    cta: 'Free assessment', phone: '+1 555 0113' }),
  // before / after
  fl('fl4k-ba-deepclean', 'k4FlyerBeforeAfter', 'sky', 'poppins-dmsans', 'Deep cleaning before and after flyer', ['business', 'lifestyle'], ['cleaning service', 'deep clean', 'before and after', 'end of tenancy', 'home services'], {
    brand: 'Sparkle Squad', head: 'See the Difference', sub: 'Our top-to-bottom deep clean brings tired rooms back to life.', labels: { photo: 'interior' }, icons: ['lucide:sparkles', 'lucide:leaf', 'lucide:shield-check'],
    items: ['Every surface, every corner', 'Eco products', 'Fully insured'], cta: 'Book a deep clean', phone: '+1 555 0158' }),
  fl('fl4k-ba-detailing', 'k4FlyerBeforeAfter', 'midnight', 'grotesk-plex', 'Car detailing before and after flyer', ['business', 'bold'], ['car detailing', 'car wash', 'valeting', 'before and after', 'auto care'], {
    brand: 'Mirror Finish Detailing', head: 'Showroom Shine', sub: 'Hand wash, clay bar, machine polish and ceramic protection.', labels: { photo: 'art' }, icons: ['lucide:car', 'lucide:car-front', 'lucide:droplets', 'lucide:sparkles', 'lucide:shield-check'],
    items: ['Paint correction', 'Interior shampoo', 'Ceramic coating'], cta: 'Mobile service', phone: '+1 555 0176' }),
  fl('fl4k-ba-garden', 'k4FlyerBeforeAfter', 'mint', 'jakarta-jakarta', 'Garden makeover before and after flyer', ['nature', 'business'], ['landscaping', 'garden makeover', 'before and after', 'gardener', 'yard'], {
    brand: 'Greenleaf Gardens', head: 'From Jungle to Garden', sub: 'One-day makeovers for overgrown gardens.', labels: { photo: 'plants' }, icons: ['lucide:sprout', 'lucide:trees', 'lucide:recycle'],
    items: ['Clearance & pruning', 'Planting plans', 'Waste taken away'], cta: 'Free site visit', phone: '+1 555 0141' }),
  // tour routes
  fl('fl4k-route-coast', 'k4FlyerRoute', 'ocean', 'montserrat-opensans', 'Coastal walking tour flyer', ['travel', 'nature'], ['walking tour', 'tour operator', 'guided tour', 'coast', 'day trip'], {
    kicker: 'Guided walking tour', head: 'The Cliff Path Walk', sub: 'Five stops, stunning views and a fish-and-chip finish.', labels: { photo: 'beach', info: 'Duration|3 hours|Distance|8 km|Price|$35' },
    items: ['Harbour steps', 'Lighthouse', 'Seal cove', 'Smugglers’ cave', 'Beach café'], cta: 'Daily at 9:30 am', phone: '+1 555 0182', web: 'cliffpathtours.example' }),
  fl('fl4k-route-city', 'k4FlyerRoute', 'royal', 'dmserif-dmsans', 'City food tour flyer', ['travel', 'food'], ['food tour', 'city tour', 'walking tour', 'tasting tour', 'tour guide'], {
    kicker: 'Small-group food tour', head: 'Taste the Old Town', sub: 'Six tastings in four hours, led by a local foodie.', labels: { photo: 'city', info: 'Group|Max 10|Tastings|6|Price|$79' },
    items: ['Market hall', 'Cheese cellar', 'Dumpling bar', 'Spice street', 'Gelato corner'], cta: 'Fri & Sat at 11 am', phone: '+1 555 0127', web: 'tastetours.example' }),
  fl4('fl4k-route-mountain', 'k4FlyerRoute', 'forest', 'oswald-sourcesans', 'Mountain hike tour flyer', ['travel', 'nature', 'fitness'], ['hiking tour', 'mountain guide', 'trekking', 'adventure tour', 'outdoor'], {
    kicker: 'Guided day hike', head: 'Summit of Pine Ridge', sub: 'A moderate hike with a qualified mountain leader. Lunch included.', labels: { photo: 'mountain', info: 'Duration|7 hours|Ascent|850 m|Level|Moderate|Price|$95' },
    items: ['Trailhead', 'Waterfall', 'Lake lunch', 'Ridge path', 'Summit'], cta: 'Saturdays May – Sept', phone: '+1 555 0116', web: 'pineridgeguides.example' }),
  // pet flyers
  fl('fl4k-pet-grooming', 'k4FlyerPet', 'mint', 'fredoka-nunito', 'Dog grooming salon flyer', ['lifestyle'], ['pet grooming', 'dog groomer', 'pets', 'dog spa', 'pet care'], {
    brand: 'Fluff & Fold', head: 'Fresh Cuts for Fluffy Friends', sub: 'Gentle grooming in a calm, cage-free salon.', icon: 'lucide:dog', labels: { photo: 'art' },
    items: ['Bath & brush', 'Breed cuts', 'Nail trims', 'Teeth cleaning', 'Puppy intro'], cta: 'Book online today', phone: '+1 555 0124', web: 'fluffandfold.example' }),
  fl('fl4k-pet-vet', 'k4FlyerPet', 'sky', 'jakarta-jakarta', 'Vet clinic flyer', ['health', 'lifestyle'], ['vet', 'veterinary clinic', 'pet health', 'vaccinations', 'pets'], {
    brand: 'Brookside Vets', head: 'Caring for Every Pet', sub: 'Friendly local vets with same-day appointments.', icon: 'lucide:stethoscope', labels: { photo: 'art' },
    items: ['Vaccinations', 'Health checks', 'Dental care', 'Microchipping', 'Neutering'], cta: 'New patients welcome', phone: '+1 555 0193', place: '12 Brook Lane' }),
  fl('fl4k-pet-boarding', 'k4FlyerPet', 'sunshine', 'alfa-worksans', 'Cat boarding flyer', ['lifestyle'], ['cat hotel', 'pet boarding', 'cattery', 'cat sitter', 'pets'], {
    brand: 'The Purr Inn', head: 'A Holiday for Your Cat', sub: 'Heated suites, window views and daily playtime.', icon: 'lucide:cat', labels: { photo: 'art' },
    items: ['Private suites', 'Daily updates', 'Special diets', 'Grooming add-on'], cta: 'Book early for holidays', phone: '+1 555 0147' }),
  // report cards
  fl4('fl4k-report-tutor', 'k4FlyerReport', 'sky', 'grotesk-plex', 'Tutoring flyer report card', ['education', 'kids'], ['tutoring', 'tutor', 'homework help', 'exam prep', 'after school'], {
    brand: 'BrightPath Tutoring', head: 'Grades Going Up?', sub: 'Qualified tutors for ages 7 to 18, at home or online.', labels: { cols: 'Subject|Levels|Format' },
    items: ['Maths|5|One-to-one', 'English|5|One-to-one', 'Science|4|Small group', 'French|3|Online', 'Exam skills|4|Workshop'], cta: 'First lesson free', phone: '+1 555 0145', web: 'brightpath.example' }),
  fl('fl4k-report-music', 'k4FlyerReport', 'paper', 'playfair-lato', 'Music lessons flyer', ['education', 'music'], ['music lessons', 'piano lessons', 'guitar lessons', 'music teacher', 'kids activities'], {
    brand: 'Allegro Music School', head: 'Learn an Instrument', sub: 'Friendly teachers, all ages, all levels.', labels: { grade: '♪', cols: 'Instrument|Levels|Lesson' },
    items: ['Piano|5|30 or 60 min', 'Guitar|4|30 min', 'Violin|4|30 min', 'Singing|3|Group', 'Drums|3|30 min'], cta: 'Trial lesson $15', phone: '+1 555 0118', web: 'allegro.example' }),
  fl('fl4k-report-swim', 'k4FlyerReport', 'ocean', 'fredoka-nunito', 'Swimming lessons flyer', ['kids', 'fitness'], ['swim school', 'swimming lessons', 'kids', 'learn to swim', 'water safety'], {
    brand: 'Little Splashers', head: 'Swim Lessons for Kids', sub: 'Warm pool, tiny groups, real progress.', labels: { grade: '★', cols: 'Class|Stages|Age' },
    items: ['Ducklings|1|3 – 4 years', 'Stage 1|2|4 – 6 years', 'Stage 2|3|5 – 8 years', 'Stage 3|4|7 – 10 years', 'Squad|5|9 – 12 years'], cta: 'Book an assessment', phone: '+1 555 0113' }),
  // vendor collages
  fl('fl4k-vendor-florist', 'k4FlyerVendor', 'blush', 'cormorant-vibes', 'Wedding florist flyer', ['love', 'nature', 'elegant'], ['florist', 'wedding flowers', 'bridal', 'wedding vendor', 'flowers'], {
    kicker: 'Petal & Stem Florals', head: 'Flowers for Your Day', sub: 'Seasonal, hand-tied designs for weddings and celebrations.', labels: { photo: 'flowers', dates: 'May 2027|June 2027|Sept 2027' },
    items: ['Bridal bouquets', 'Ceremony arches', 'Table centrepieces'], phone: '+1 555 0108', web: 'petalandstem.example' }),
  fl('fl4k-vendor-photo', 'k4FlyerVendor', 'stone', 'dmserif-dmsans', 'Wedding photographer flyer', ['love', 'business', 'minimal'], ['photographer', 'wedding photography', 'wedding vendor', 'engagement shoot', 'photo session'], {
    kicker: 'Lumen & Lens', head: 'Stories in Light', sub: 'Relaxed, documentary wedding photography.', labels: { photo: 'wedding', dates: 'April|July|October' },
    items: ['Full-day coverage', 'Engagement shoot', 'Heirloom album'], phone: '+1 555 0198', web: 'lumenlens.example' }),
  fl4('fl4k-vendor-cake', 'k4FlyerVendor', 'ivory', 'cinzel-garamond', 'Wedding cake maker flyer', ['love', 'food', 'elegant'], ['wedding cake', 'cake maker', 'baker', 'wedding vendor', 'dessert table'], {
    kicker: 'Sugar & Lace Cakes', head: 'Cakes to Remember', sub: 'Tastings by appointment in our studio kitchen.', labels: { photo: 'bakery', dates: 'Summer 2027|Autumn 2027' },
    items: ['Tiered wedding cakes', 'Dessert tables', 'Favours'], phone: '+1 555 0122', web: 'sugarandlace.example' }),
  // rack cards A5
  rk('fl4k-rack-hotel', 'k4RackCard', 'ivory', 'playfair-lato', 'Hotel rack card', ['travel', 'elegant'], ['hotel', 'guesthouse', 'bed and breakfast', 'accommodation', 'boutique hotel'], {
    brand: 'Harbour House Hotel', kicker: 'Boutique stay by the sea', head: 'Rest, Right on the Harbour', sub: '18 rooms, sea views and breakfast made to order.', labels: { photo: 'interior' },
    items: ['lucide:bed-double|Sea-view rooms & suites', 'lucide:coffee|Breakfast included', 'lucide:wifi|Free fast Wi-Fi', 'lucide:car|On-site parking'],
    place: '2 Quay Street, Port Wren', time: 'Check-in from 3 pm', web: 'harbourhouse.example', cta: 'Book direct', phone: '+1 555 0100' }),
  rk('fl4k-rack-tour', 'k4RackCard', 'sunshine', 'oswald-sourcesans', 'Boat tour rack card', ['travel', 'nature'], ['boat tour', 'tour operator', 'wildlife tour', 'day trip', 'rack card'], {
    brand: 'Blue Fin Boat Trips', kicker: 'Wildlife cruise', head: 'Seals, Puffins & Sea Caves', sub: 'Two-hour trips with a local skipper.', labels: { photo: 'beach' },
    items: ['lucide:ship|Daily sailings Apr – Oct', 'lucide:binoculars|Binoculars provided', 'lucide:baby|Kids under 5 free', 'lucide:umbrella|Covered seating'],
    place: 'North Pier kiosk', time: 'Sailings 10 am, 1 pm, 4 pm', web: 'bluefin.example', cta: 'Book online', phone: '+1 555 0185' }),
  rk('fl4k-rack-spa', 'k4RackCard', 'forest', 'cormorant-vibes', 'Day spa rack card', ['beauty', 'health', 'elegant'], ['spa', 'day spa', 'massage', 'wellness', 'rack card'], {
    brand: 'Stillwater Spa', kicker: 'Day spa & wellness', head: 'Breathe Out', sub: 'Massages, facials and a quiet garden pool.', labels: { photo: 'plants' },
    items: ['lucide:leaf|Organic treatments', 'lucide:waves-ladder|Garden pool & sauna', 'lucide:gift|Gift vouchers', 'lucide:clock|Open late Thursdays'],
    place: '9 Linden Walk', time: 'Daily 9 am – 8 pm', web: 'stillwaterspa.example', cta: 'Reserve a treatment', phone: '+1 555 0156' }),
  rk('fl4k-stack-tours', 'k4RackStack', 'ocean', 'montserrat-opensans', 'Tour activities rack card', ['travel'], ['tour operator', 'activities', 'excursions', 'day trips', 'rack card'], {
    brand: 'Coastline Adventures', head: 'Three Ways to Explore', sub: 'Pick an adventure — gear and guides included.', labels: { photo: 'beach', photo1: 'mountain', photo2: 'nature' },
    items: ['Sea kayaking|Half day · $55', 'Coastal hike|Full day · $75', 'Forest bike ride|3 hours · $45'], cta: 'Book at the harbour office', phone: '+1 555 0137', web: 'coastline.example' }),
  rk('fl4k-stack-hotel', 'k4RackStack', 'paper', 'dmserif-dmsans', 'Guesthouse rack card', ['travel', 'lifestyle'], ['guesthouse', 'bed and breakfast', 'inn', 'hotel', 'rack card'], {
    brand: 'The Old Bakery Inn', head: 'Stay a While', sub: 'A six-room inn in the heart of the village.', labels: { photo: 'interior', photo1: 'bakery', photo2: 'nature' },
    items: ['Cosy rooms|From $110 a night', 'Homemade breakfast|Fresh bread daily', 'Countryside walks|From the front door'], cta: 'Book direct for 10% off', phone: '+1 555 0111', web: 'oldbakeryinn.example' }),
  // DL rack cards (food, menu category)
  rdl('mn4k-rack-cafe-dl', 'k4RackCard', 'terracotta', 'poppins-dmsans', 'Café rack card', ['food'], ['cafe', 'coffee shop', 'rack card', 'takeaway', 'brunch'], {
    brand: 'Pebble Café', kicker: 'Coffee · brunch · cake', head: 'Your Neighbourhood Café', sub: 'All-day brunch and coffee roasted down the road.', labels: { photo: 'coffee' },
    items: ['lucide:coffee|Specialty coffee', 'lucide:egg|Brunch until 3 pm', 'lucide:dog|Dogs welcome', 'lucide:wifi|Free Wi-Fi'],
    place: '5 Pebble Lane', time: 'Mon – Sun 8 am – 5 pm', web: 'pebblecafe.example', cta: 'Pre-order', phone: '+1 555 0110' }),
  rdl('mn4k-rack-farmshop-dl', 'k4RackCard', 'forest', 'alfa-worksans', 'Farm shop rack card', ['food', 'nature'], ['farm shop', 'local produce', 'deli', 'rack card', 'organic'], {
    brand: 'Hollow Oak Farm Shop', kicker: 'Field to shelf', head: 'Fresh From Our Fields', sub: 'Veg boxes, eggs, local cheese and a café.', labels: { photo: 'produce' },
    items: ['lucide:carrot|Seasonal veg boxes', 'lucide:egg|Free-range eggs', 'lucide:milk|Local dairy', 'lucide:coffee|Farm café'],
    place: 'Hollow Oak Lane', time: 'Tue – Sun 9 am – 5 pm', web: 'hollowoak.example', cta: 'Order a veg box', phone: '+1 555 0138' }),
  rdl('mn4k-stack-market-dl', 'k4RackStack', 'coral', 'fredoka-nunito', 'Food market rack card', ['food', 'celebration'], ['food market', 'street food', 'night market', 'rack card', 'weekend market'], {
    brand: 'Riverside Night Market', head: 'Eat Your Way Round', sub: 'Every Friday, 5 pm – 10 pm.', labels: { photo: 'food', photo1: 'produce', photo2: 'bakery' },
    items: ['Street food|30+ traders', 'Fresh produce|Local growers', 'Sweet treats|Bakes & desserts'], cta: 'Free entry', phone: '+1 555 0190', web: 'riversidemarket.example' }),
  // posters
  po('po4k-event-livemusic', 'k4PosterEvent', 'dusk', 'anton-roboto', 'Café live music night poster', ['music', 'food'], ['live music', 'cafe event', 'acoustic night', 'gig poster', 'open mic'], {
    brand: 'The Copper Kettle', kicker: 'Live at the café', head: 'Acoustic Thursdays', sub: 'Three local songwriters, candles on the tables and our late-night menu.', icon: 'lucide:guitar', labels: { month: 'Nov', dd: '20' },
    time: '7:30 pm – 10 pm', place: '18 High Street', web: 'copperkettle.example', price: 'Free', cta: 'Book a table' }),
  po('po4k-event-cooking', 'k4PosterEvent', 'paper', 'alfa-worksans', 'Cooking class poster', ['food', 'education'], ['cooking class', 'workshop', 'pasta making', 'culinary class', 'restaurant event'], {
    brand: 'Forno Nove Kitchen', kicker: 'Hands-on class', head: 'Fresh Pasta Night', sub: 'Make three shapes from scratch, then sit down to eat what you made.', icon: 'lucide:chef-hat', labels: { month: 'Dec', dd: '04' },
    time: '6 pm – 9 pm', place: '9 Oven Lane', phone: '+1 555 0177', price: '$65', cta: 'Includes dinner' }),
  po4('po4k-event-quiz', 'k4PosterEvent', 'sunshine', 'bebas-inter', 'Pub quiz night poster', ['celebration', 'food', 'bold'], ['quiz night', 'pub quiz', 'trivia', 'pub event', 'community'], {
    brand: 'The Fox & Fern', kicker: 'Every Tuesday', head: 'Quiz Night', sub: 'Teams up to six. Cash jackpot and a cheeseboard for the winners.', icon: 'lucide:trophy', labels: { month: 'Tue', dd: '8pm' },
    time: 'Starts 8 pm sharp', place: 'The Fox & Fern', price: '$2', cta: 'per player' }),
  po4('po4k-event-market', 'k4PosterEvent', 'mint', 'jakarta-jakarta', 'Makers market poster', ['celebration', 'lifestyle'], ['craft market', 'makers market', 'local makers', 'community event', 'pop-up'], {
    brand: 'Bramble Café', kicker: 'Pop-up makers market', head: 'Made Locally', sub: 'Ceramics, candles, prints and bakes from twenty local makers.', icon: 'lucide:store', labels: { month: 'Sat', dd: '29' },
    time: '10 am – 4 pm', place: 'Bramble Café garden', price: 'Free', cta: 'All welcome' }),
  po('po4k-plate-special', 'k4PosterPlate', 'crimson', 'cormorant-vibes', 'Restaurant dish of the month poster', ['food', 'elegant'], ['restaurant', 'chef special', 'dish of the month', 'seasonal menu', 'food poster'], {
    kicker: 'Dish of the month', head: 'Slow Roast Autumn Plate', sub: 'Herb-roasted chicken, squash, chestnut and sage butter.', price: '$24', brand: 'Willow & Thyme', time: 'Dinner from 6 pm', place: '3 Garden Row', labels: { photo: 'food' } }),
  po4('po4k-plate-brunch', 'k4PosterPlate', 'ocean', 'playfair-lato', 'Brunch special poster', ['food'], ['brunch', 'cafe', 'breakfast special', 'weekend brunch', 'food poster'], {
    kicker: 'Weekend brunch', head: 'The Big Green Plate', sub: 'Smashed avocado, poached eggs, greens and sourdough.', price: '$14', brand: 'Pebble Café', time: 'Sat & Sun 9 – 3', labels: { photo: 'food' } }),
  po4('po4k-plate-bakery', 'k4PosterPlate', 'terracotta', 'dmserif-dmsans', 'Bakery new bake poster', ['food'], ['bakery', 'new bake', 'pastry', 'cafe', 'food poster'], {
    kicker: 'New in the bakery', head: 'Cardamom Buns', sub: 'Soft, buttery and twisted by hand every morning.', price: '$3.75', brand: 'Golden Crumb Bakery', time: 'From 7 am daily', labels: { photo: 'bakery' } }),
  po('po4k-retreat-yoga', 'k4PosterRetreat', 'sky', 'jakarta-jakarta', 'Yoga retreat poster', ['fitness', 'health', 'travel'], ['yoga retreat', 'wellness retreat', 'weekend retreat', 'meditation', 'yoga studio'], {
    kicker: 'Saltwater Yoga presents', head: 'Weekend by the Lake', sub: 'Two days of yoga, walks, good food and quiet.', labels: { info: 'When|15 – 17 May|Where|Lakeview Lodge|Price|$420|Includes|Meals & stay|Level|All levels|Spaces|16 only' },
    cta: 'Reserve your place', phone: '+1 555 0121', web: 'saltwateryoga.example' }),
  po4('po4k-retreat-hike', 'k4PosterRetreat', 'terracotta', 'oswald-sourcesans', 'Guided hiking trip poster', ['travel', 'nature', 'fitness'], ['hiking trip', 'tour operator', 'guided hike', 'adventure', 'outdoor'], {
    kicker: 'Pine Ridge Guides', head: 'Three Peaks in Three Days', sub: 'A guided mountain challenge with hut stays.', labels: { info: 'Dates|June 6 – 8|Distance|42 km|Price|$590' },
    cta: 'Limited to 12 hikers', phone: '+1 555 0116', web: 'pineridgeguides.example' }),
  po4('po4k-retreat-glamping', 'k4PosterRetreat', 'dusk', 'playfair-lato', 'Glamping site poster', ['travel', 'nature'], ['glamping', 'campsite', 'holiday', 'cabins', 'getaway'], {
    kicker: 'Fernwood Glamping', head: 'Sleep Under the Stars', sub: 'Bell tents, wood-fired tubs and campfire breakfasts.', labels: { info: 'Open|Apr – Oct|Tents|8|From|$95 / night' },
    cta: 'Book your tent', web: 'fernwood.example' }),
  po('po4k-hiring-cafe', 'k4PosterHiring', 'coral', 'fredoka-nunito', 'Café hiring poster', ['food', 'business'], ['hiring', 'job poster', 'we are hiring', 'cafe jobs', 'recruitment'], {
    head: 'Join the Pebble Café team', sub: 'Friendly team, free coffee and flexible shifts.', brand: 'Pebble Café',
    items: ['Barista', 'Kitchen assistant', 'Weekend server'], labels: { perks: 'lucide:coffee:Free drinks on shift|lucide:clock:Flexible hours|lucide:graduation-cap:Barista training|lucide:utensils:Staff meals' },
    cta: 'Scan to apply', email: 'jobs@pebblecafe.example' }),
  po4('po4k-hiring-salon', 'k4PosterHiring', 'lavender', 'playfair-lato', 'Salon hiring poster', ['beauty', 'business'], ['hiring', 'salon jobs', 'stylist wanted', 'recruitment', 'job poster'], {
    head: 'Stylists wanted at Ivy Hair Studio', sub: 'Full or part time, great clients, real growth.', brand: 'Ivy Hair Studio',
    items: ['Senior stylist', 'Colourist', 'Apprentice'], labels: { perks: 'lucide:banknote:Commission + base|lucide:graduation-cap:Paid education|lucide:calendar:4-day weeks|lucide:heart:Friendly team' },
    cta: 'Drop in your CV or scan', email: 'hello@ivyhair.example' }),
  po4('po4k-hiring-hotel', 'k4PosterHiring', 'midnight', 'montserrat-opensans', 'Hotel hiring poster', ['travel', 'business'], ['hiring', 'hotel jobs', 'hospitality jobs', 'recruitment', 'seasonal work'], {
    head: 'Harbour House is growing', sub: 'Seasonal and permanent roles for spring.', brand: 'Harbour House Hotel', kicker: 'Now',
    items: ['Front desk', 'Housekeeping', 'Breakfast chef', 'Night porter'], labels: { perks: 'lucide:utensils:Meals on shift|lucide:bed-double:Staff stays|lucide:bus:Travel help|lucide:award:Training' },
    cta: 'Scan to apply', email: 'careers@harbourhouse.example' }),
  po('po4k-hiring-gym', 'k4PosterHiring', 'lime', 'anton-roboto', 'Gym hiring poster', ['fitness', 'business', 'bold'], ['hiring', 'gym jobs', 'personal trainer', 'recruitment', 'fitness jobs'], {
    head: 'Coaches who love people', sub: 'Help our members get strong.', brand: 'Iron Yard Gym', kicker: 'Now',
    items: ['Personal trainer', 'Class coach', 'Front desk'], labels: { perks: 'lucide:dumbbell:Free membership|lucide:graduation-cap:Courses paid|lucide:banknote:Great rates|lucide:users:Busy floor' },
    cta: 'Scan to apply', email: 'coach@ironyard.example' }),
];
