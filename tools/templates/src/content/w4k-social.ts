/** W4-K social posts & stories for local businesses: specials, booking slots, team, reviews, rooms, tips, moves, menu boards. Fictional. */
import type { Entry } from '../catalog.ts';
import { mk, F_IG, F_FB, F_STORY } from './w4k-tags.ts';

const ig = mk('instagram-post', F_IG, 'ig-post');
const igp = mk('instagram-post', F_IG, 'ig-portrait');
const fb = mk('facebook-post', F_FB, 'fb-post');
const fbp = mk('facebook-post', F_FB, 'fb-portrait');
const st = mk('story', F_STORY, 'story');

export const W4K_SOCIAL: Entry[] = [
  // daily specials
  ig('ig4k-special-soup', 'k4PostSpecial', 'paper', 'dmserif-dmsans', 'Soup of the day post', ['food'], ['daily special', 'soup of the day', 'cafe', 'lunch special'], {
    head: 'Roasted Tomato & Basil Soup', sub: 'With warm sourdough and salted butter.', price: '$7', labels: { day: 'Monday special', photo: 'food' }, place: 'Pebble Café', time: '11 am – 3 pm' }),
  ig('ig4k-special-pasta', 'k4PostSpecial', 'crimson', 'playfair-lato', 'Pasta special post', ['food'], ['daily special', 'pasta', 'italian restaurant', 'dinner special'], {
    head: 'Wild Mushroom Pappardelle', sub: 'Hand-cut ribbons, thyme butter, parmesan.', price: '$16', old: '$19', labels: { day: 'Wednesday', photo: 'food' }, place: 'Forno Nove', phone: '+1 555 0177' }),
  igp('ig4k-special-cake', 'k4PostSpecial', 'blush', 'cormorant-vibes', 'Cake of the week post', ['food', 'elegant'], ['bakery', 'cake of the week', 'patisserie', 'dessert'], {
    head: 'Raspberry Pistachio Cake', sub: 'By the slice or order whole for the weekend.', price: '$5.5', labels: { day: 'Cake of the week', photo: 'bakery' }, place: 'Maison Rosette' }),
  igp('ig4k-special-brunch', 'k4PostSpecial', 'mint', 'poppins-dmsans', 'Brunch special post', ['food'], ['brunch', 'weekend special', 'cafe', 'breakfast'], {
    head: 'The Garden Benedict', sub: 'Poached eggs, spinach, hollandaise, muffin.', price: '$13', labels: { day: 'Weekend brunch', photo: 'food' }, time: 'Sat & Sun 9 – 3' }),
  fb('fb4k-special-curry', 'k4PostSpecial', 'puja', 'poppins-dmsans', 'Curry special post', ['food'], ['daily special', 'curry', 'takeaway', 'indian restaurant'], {
    head: 'Butter Chicken Thali', sub: 'Rice, naan, dal and pickle — the full spread.', price: '$15', labels: { day: 'Friday feast', photo: 'food' }, phone: '+1 555 0148' }),
  fb('fb4k-special-coffee', 'k4PostSpecial', 'terracotta', 'dmserif-dmsans', 'Coffee of the month post', ['food'], ['coffee', 'drink special', 'cafe', 'seasonal drink'], {
    head: 'Maple Oat Latte', sub: 'Our autumn favourite is back.', price: '$4.8', labels: { day: 'Drink of the month', photo: 'coffee' }, place: 'Little Roast' }),
  fbp('fb4k-special-bread', 'k4PostSpecial', 'paper', 'alfa-worksans', 'Bread of the week post', ['food'], ['bakery', 'bread', 'sourdough', 'weekly special'], {
    head: 'Olive & Rosemary Loaf', sub: 'Only on Saturdays — reserve yours by Friday.', price: '$7.5', labels: { day: 'Saturday bake', photo: 'bakery' }, phone: '+1 555 0128' }),
  st('st4k-special-lunch', 'k4PostSpecial', 'coral', 'fredoka-nunito', 'Lunch special story', ['food'], ['lunch special', 'daily special', 'cafe', 'story'], {
    head: 'Halloumi Wrap + Drink', sub: 'Every weekday, 12 – 2 pm.', price: '$10', labels: { day: 'Lunch deal', photo: 'food' }, place: 'Bramble Café' }),
  st('st4k-special-dessert', 'k4PostSpecial', 'lavender', 'playfair-lato', 'Dessert special story', ['food'], ['dessert', 'sweet treat', 'restaurant', 'story'], {
    head: 'Warm Chocolate Fondant', sub: 'Vanilla ice cream, salted caramel.', price: '$8', labels: { day: 'Tonight only', photo: 'bakery' }, place: 'The Lantern Room' }),
  st('st4k-special-juice', 'k4PostSpecial', 'lime', 'jakarta-jakarta', 'Juice of the day story', ['food', 'health'], ['juice bar', 'smoothie', 'daily special', 'story'], {
    head: 'Mango Sunrise Smoothie', sub: 'Mango, passion fruit, oat milk.', price: '$6.5', labels: { day: 'Smoothie of the day', photo: 'produce' }, place: 'Squeeze Lab' }),
  // slots
  ig('ig4k-slots-barber', 'k4PostSlots', 'midnight', 'bebas-inter', 'Barber open slots post', ['beauty'], ['barber', 'appointments', 'open slots', 'book now', 'availability'], {
    brand: 'Northside Barbers', head: 'Chairs Open Today', date: 'Saturday 14 June', items: ['9:00|x', '9:45', '10:30|x', '11:15', '12:00|x', '13:30', '14:15', '15:00|x', '16:30'], cta: 'DM or call +1 555 0187' }),
  ig('ig4k-slots-nails', 'k4PostSlots', 'candy', 'playfair-lato', 'Nail salon availability post', ['beauty'], ['nail salon', 'availability', 'appointments', 'book now'], {
    brand: 'Polished Nail Bar', head: 'Last-Minute Spots', date: 'This Thursday', items: ['10:00', '11:00|x', '12:30', '14:00|x', '15:30', '17:00'], cta: 'Book online' }),
  igp('ig4k-slots-massage', 'k4PostSlots', 'mono', 'grotesk-plex', 'Massage therapist availability post', ['health', 'beauty'], ['massage', 'availability', 'cancellation', 'appointments'], {
    brand: 'Stillwater Spa', head: 'Cancellation Slots', sub: 'Snap one up — 10% off these times.', date: 'Tomorrow', items: ['9:00', '10:30|x', '12:00', '13:30|x', '15:00', '16:30|x', '18:00', '19:30|x', '20:00'], cta: 'Call +1 555 0156' }),
  fb('fb4k-slots-pt', 'k4PostSlots', 'lime', 'anton-roboto', 'Personal trainer slots post', ['fitness'], ['personal trainer', 'pt sessions', 'availability', 'gym'], {
    brand: 'Iron Yard Gym', head: 'PT Sessions Open', date: 'Next week', items: ['Mon 7:00', 'Mon 18:00|x', 'Tue 6:30', 'Wed 12:00', 'Thu 19:00|x', 'Fri 7:00'], cta: 'Message Jay to book' }),
  fb('fb4k-slots-photo', 'k4PostSlots', 'stone', 'dmserif-dmsans', 'Mini session slots post', ['business', 'celebration'], ['photographer', 'mini sessions', 'family photos', 'booking'], {
    brand: 'Lumen & Lens', head: 'Autumn Mini Sessions', sub: '20 minutes · 10 edited photos · $150', date: 'Sunday 19 October, Elm Park', items: ['9:00|x', '9:30|x', '10:00', '10:30', '11:00|x', '11:30', '12:00', '12:30|x', '13:00'], cta: 'Link in bio to book' }),
  fbp('fb4k-slots-tutor', 'k4PostSlots', 'sky', 'jakarta-jakarta', 'Tutoring availability post', ['education'], ['tutor', 'availability', 'lessons', 'exam season'], {
    brand: 'BrightPath Tutoring', head: 'Exam Season Spots', date: 'Weekly from 6 May', items: ['Mon 16:00', 'Mon 17:00|x', 'Tue 16:00|x', 'Wed 17:00', 'Thu 16:00', 'Sat 10:00'], cta: 'Book a free trial' }),
  st('st4k-slots-salon', 'k4PostSlots', 'blush', 'cormorant-vibes', 'Salon slots story', ['beauty'], ['hair salon', 'availability', 'story', 'appointments'], {
    brand: 'Ivy Hair Studio', head: 'Free Today', date: 'Tuesday', items: ['10:00', '11:30|x', '13:00', '14:30|x', '16:00', '17:30'], cta: 'Tap to book' }),
  st('st4k-slots-groomer', 'k4PostSlots', 'mint', 'fredoka-nunito', 'Dog groomer slots story', ['lifestyle'], ['dog grooming', 'availability', 'story', 'pets'], {
    brand: 'Fluff & Fold', head: 'Pamper Slots', date: 'Friday', items: ['9:00|x', '10:30', '12:00', '13:30|x', '15:00', '16:00'], cta: 'Reply to book' }),
  st('st4k-slots-mechanic', 'k4PostSlots', 'slate', 'oswald-sourcesans', 'Garage booking slots story', ['business'], ['garage', 'mot', 'car service', 'availability', 'story'], {
    brand: 'Torque Garage', head: 'Service Slots', date: 'This week', items: ['Mon 8:00|x', 'Tue 8:00', 'Tue 13:00', 'Wed 8:00|x', 'Thu 13:00', 'Fri 8:00'], cta: 'Call +1 555 0151' }),
  // team
  ig('ig4k-team-salon', 'k4PostTeam', 'blush', 'playfair-lato', 'Meet the salon team post', ['beauty', 'business'], ['meet the team', 'stylists', 'salon', 'staff intro'], {
    kicker: 'Meet the team', head: 'The Hands Behind Your Hair', items: ['Ivy Chen|Owner & senior stylist', 'Maya Ortiz|Colourist', 'Ben Hall|Stylist', 'Lola Grant|Apprentice'], web: 'ivyhair.example' }),
  ig('ig4k-team-cafe', 'k4PostTeam', 'terracotta', 'fredoka-nunito', 'Meet the café crew post', ['food', 'business'], ['meet the team', 'cafe', 'baristas', 'staff'], {
    kicker: 'Say hi!', head: 'Our Café Crew', items: ['Tom Reed|Head barista', 'Ana Silva|Baker', 'Kai Moon|Barista', 'Zoe Park|Front of house', 'Raj Iyer|Kitchen', 'Elle Ford|Weekend team'], place: 'Pebble Café' }),
  igp('ig4k-team-clinic', 'k4PostTeam', 'mint', 'jakarta-jakarta', 'Meet the vets post', ['health', 'business'], ['meet the team', 'vet clinic', 'veterinarians', 'nurses'], {
    kicker: 'Our clinical team', head: 'Meet Your Vets', items: ['Dr. Sara Holt|Lead vet', 'Dr. Omar Aziz|Vet surgeon', 'Jess Lee|Head nurse', 'Finn Shaw|Vet nurse'], phone: '+1 555 0193' }),
  fb('fb4k-team-gym', 'k4PostTeam', 'lime', 'bebas-inter', 'Meet the coaches post', ['fitness', 'business'], ['meet the team', 'coaches', 'personal trainers', 'gym'], {
    kicker: 'Coaching team', head: 'Meet Your Coaches', items: ['Jay Brooks|Strength', 'Nia Cole|HIIT & spin', 'Leo Diaz|Mobility', 'Sam Ito|Nutrition'] }),
  fb('fb4k-team-cleaning', 'k4PostTeam', 'ocean', 'poppins-dmsans', 'Meet the cleaning team post', ['business', 'lifestyle'], ['meet the team', 'cleaners', 'cleaning service', 'staff'], {
    kicker: 'Friendly faces', head: 'Your Sparkle Squad', sub: 'Vetted, trained and insured.', items: ['Grace Bello|Founder', 'Ivan Petrov|Team lead', 'Mia Lopez|Cleaner', 'Ruth Adams|Cleaner'], web: 'sparklesquad.example' }),
  fbp('fb4k-team-restaurant', 'k4PostTeam', 'forest', 'cinzel-garamond', 'Kitchen team post', ['food', 'elegant'], ['meet the team', 'chefs', 'kitchen team', 'restaurant'], {
    kicker: 'From our kitchen', head: 'The Brigade', items: ['Marta Ruiz|Head chef', 'Felix Wu|Sous chef', 'Ola Nowak|Pastry', 'Ian Bell|Sommelier', 'Rosa Vidal|Front of house', 'Tim Gray|Line cook'] }),
  st('st4k-team-hotel', 'k4PostTeam', 'ivory', 'playfair-lato', 'Hotel team story', ['travel', 'business'], ['meet the team', 'hotel staff', 'hospitality', 'story'], {
    kicker: 'Here to help', head: 'Your Harbour House Hosts', items: ['Clara Webb|General manager', 'Noah Price|Front desk', 'Ines Roy|Housekeeping', 'Pablo Cruz|Breakfast chef'], web: 'harbourhouse.example' }),
  st('st4k-team-studio', 'k4PostTeam', 'ocean', 'jakarta-jakarta', 'Yoga teachers story', ['fitness', 'health'], ['meet the team', 'yoga teachers', 'studio', 'story'], {
    kicker: 'Our teachers', head: 'Meet the Saltwater Team', items: ['Hana Kim|Vinyasa', 'Joe Marsh|Yin', 'Ama Osei|Pilates', 'Liv Berg|Beginners'] }),
  // reviews
  ig('ig4k-review-cafe', 'k4PostReview', 'terracotta', 'dmserif-dmsans', 'Café customer review post', ['food', 'business'], ['customer review', 'testimonial', 'cafe', 'five stars'], {
    quote: 'Best flat white in town and the cinnamon buns are worth the queue.', author: 'Priya S.', labels: { source: 'Regular since 2022' }, brand: 'Little Roast' }),
  ig('ig4k-review-cleaner', 'k4PostReview', 'ocean', 'poppins-dmsans', 'Cleaning service testimonial post', ['business', 'lifestyle'], ['customer review', 'testimonial', 'cleaning service', 'five stars'], {
    quote: 'I came home to a spotless flat and a little note. Booking again!', author: 'Tom W.', labels: { source: 'Deep clean customer' }, brand: 'Sparkle Squad' }),
  igp('ig4k-review-hotel', 'k4PostReview', 'ivory', 'playfair-lato', 'Hotel guest review post', ['travel', 'business'], ['guest review', 'testimonial', 'hotel', 'five stars'], {
    quote: 'Woke up to the sound of the sea and the best breakfast of our trip.', author: 'Elena & Marc', labels: { source: 'Stayed in May' }, brand: 'Harbour House Hotel' }),
  igp('ig4k-review-mechanic', 'k4PostReview', 'lime', 'grotesk-plex', 'Garage customer review post', ['business'], ['customer review', 'garage', 'mechanic', 'testimonial'], {
    quote: 'Honest, fast and half the price I was quoted elsewhere.', author: 'Dana K.', labels: { source: 'Brake repair' }, brand: 'Torque Garage' }),
  fb('fb4k-review-groomer', 'k4PostReview', 'mint', 'fredoka-nunito', 'Dog groomer review post', ['lifestyle', 'business'], ['customer review', 'dog grooming', 'testimonial', 'pets'], {
    quote: 'Biscuit came home fluffy, happy and smelling like a dream.', author: 'Hannah L.', labels: { source: 'Biscuit’s human' }, brand: 'Fluff & Fold' }),
  fb('fb4k-review-tour', 'k4PostReview', 'sunshine', 'oswald-sourcesans', 'Tour review post', ['travel', 'business'], ['customer review', 'tour', 'testimonial', 'travellers'], {
    quote: 'Seals, puffins and a skipper with the best stories. Highlight of our holiday.', author: 'The Okafor family', labels: { source: 'Wildlife cruise' }, brand: 'Blue Fin Boat Trips' }),
  fbp('fb4k-review-tutor', 'k4PostReview', 'sky', 'jakarta-jakarta', 'Tutor parent review post', ['education', 'business'], ['parent review', 'tutor', 'testimonial', 'exam results'], {
    quote: 'Two grades up in maths and actually enjoys it now. Thank you, Leo!', author: 'Grace M.', labels: { source: 'Parent of a Year 10 student' }, brand: 'BrightPath Tutoring' }),
  st('st4k-review-salon', 'k4PostReview', 'blush', 'cormorant-vibes', 'Salon review story', ['beauty', 'business'], ['customer review', 'testimonial', 'salon', 'story'], {
    quote: 'Finally a colour that looks like me, only better.', author: 'Aisha R.', labels: { source: 'Balayage client' }, brand: 'Ivy Hair Studio', cta: 'Book your visit — link in bio' }),
  st('st4k-review-restaurant', 'k4PostReview', 'crimson', 'playfair-lato', 'Restaurant review story', ['food', 'business'], ['customer review', 'restaurant', 'testimonial', 'story'], {
    quote: 'Every course was a little surprise. We’re already planning our next visit.', author: 'James & Ruth', labels: { source: 'Chef’s table' }, brand: 'The Lantern Room', cta: 'Reserve your table' }),
  st('st4k-review-gym', 'k4PostReview', 'midnight', 'anton-roboto', 'Gym member review story', ['fitness', 'business'], ['member review', 'gym', 'testimonial', 'story'], {
    quote: 'Down 8 kg and stronger than ever. The coaches actually care.', author: 'Marcus T.', labels: { source: 'Member for 1 year' }, brand: 'Iron Yard Gym', cta: 'Try a free class' }),
  // rooms / spaces
  ig('ig4k-room-seaview', 'k4PostRoom', 'ivory', 'playfair-lato', 'Hotel room feature post', ['travel', 'elegant'], ['hotel room', 'room feature', 'accommodation', 'book direct'], {
    brand: 'Harbour House', kicker: 'Room 7', head: 'The Sea-View Suite', sub: 'King bed, bay window and a deep bath.', price: '$210', labels: { photo: 'interior' }, items: ['lucide:bed-double|King bed', 'lucide:bath|Bath', 'lucide:wifi|Wi-Fi', 'lucide:coffee|Breakfast'] }),
  ig('ig4k-room-cabin', 'k4PostRoom', 'forest', 'oswald-sourcesans', 'Cabin rental post', ['travel', 'nature'], ['cabin', 'holiday rental', 'getaway', 'glamping'], {
    brand: 'Fernwood', kicker: 'Cabin 3', head: 'The Fern Cabin', sub: 'Wood stove, hot tub and forest views.', price: '$145', labels: { photo: 'nature' }, items: ['lucide:bed-double|Sleeps 2', 'lucide:flame|Wood stove', 'lucide:trees|Forest', 'lucide:dog|Pet friendly'] }),
  igp('ig4k-room-studio', 'k4PostRoom', 'mono', 'grotesk-plex', 'Studio hire post', ['business', 'minimal'], ['studio hire', 'venue hire', 'photo studio', 'space for rent'], {
    brand: 'Lumen & Lens', kicker: 'Studio hire', head: 'Daylight Studio for Rent', sub: 'White cyc wall, lights and props included.', price: '$40', labels: { photo: 'workspace', per: 'per hour' }, items: ['lucide:sun|North light', 'lucide:camera|Gear', 'lucide:wifi|Wi-Fi', 'lucide:car|Parking'] }),
  fb('fb4k-room-family', 'k4PostRoom', 'sky', 'jakarta-jakarta', 'Family room post', ['travel', 'kids'], ['family room', 'hotel', 'family holiday', 'accommodation'], {
    brand: 'Old Bakery Inn', kicker: 'Family favourite', head: 'The Loft Family Room', sub: 'Double bed plus two singles under the beams.', price: '$165', labels: { photo: 'interior' }, items: ['lucide:users|Sleeps 4', 'lucide:baby|Cot', 'lucide:tv|TV', 'lucide:coffee|Breakfast'] }),
  fb('fb4k-room-venue', 'k4PostRoom', 'dusk', 'dmserif-dmsans', 'Private dining room post', ['food', 'celebration'], ['private dining', 'venue hire', 'party room', 'restaurant'], {
    brand: 'The Lantern Room', kicker: 'Private dining', head: 'The Garden Room', sub: 'Seats 20 for birthdays, rehearsals and team dinners.', price: '$45', labels: { photo: 'interior', per: 'per guest' }, items: ['lucide:users|Up to 20', 'lucide:utensils|Set menus', 'lucide:sparkles|Decor', 'lucide:accessibility|Step-free'] }),
  fbp('fb4k-room-meeting', 'k4PostRoom', 'slate', 'montserrat-opensans', 'Meeting room hire post', ['business'], ['meeting room', 'coworking', 'room hire', 'workspace'], {
    brand: 'Hive Works', kicker: 'Meeting room', head: 'The Boardroom', sub: 'Screen, whiteboard and unlimited coffee.', price: '$25', labels: { photo: 'workspace', per: 'per hour' }, items: ['lucide:users|10 seats', 'lucide:tv|Screen', 'lucide:wifi|Fibre', 'lucide:coffee|Coffee'] }),
  st('st4k-room-suite', 'k4PostRoom', 'royal', 'cinzel-garamond', 'Hotel suite story', ['travel', 'elegant'], ['hotel', 'suite', 'story', 'luxury stay'], {
    brand: 'Harbour House', kicker: 'Weekend offer', head: 'Stay Two Nights, Save 15%', sub: 'Valid on all suites in March.', price: '$180', labels: { photo: 'interior' }, items: ['lucide:bed-double|King', 'lucide:bath|Bath', 'lucide:wifi|Wi-Fi'] }),
  st('st4k-room-glamping', 'k4PostRoom', 'terracotta', 'oswald-sourcesans', 'Glamping tent story', ['travel', 'nature'], ['glamping', 'bell tent', 'campsite', 'story'], {
    brand: 'Fernwood Glamping', kicker: 'Now booking summer', head: 'The Meadow Bell Tent', sub: 'Real beds, fairy lights and a fire pit.', price: '$95', labels: { photo: 'nature' }, items: ['lucide:tent|Bell tent', 'lucide:flame|Fire pit', 'lucide:shower-head|Hot showers'] }),
  st('st4k-room-airbnb', 'k4PostRoom', 'coral', 'poppins-dmsans', 'Holiday flat story', ['travel', 'lifestyle'], ['holiday rental', 'apartment', 'city break', 'story'], {
    brand: 'Old Town Flats', kicker: 'City break', head: 'Bright Flat by the Market', sub: 'Two minutes to the best bakeries.', price: '$120', labels: { photo: 'city' }, items: ['lucide:bed-double|2 beds', 'lucide:wifi|Wi-Fi', 'lucide:refrigerator|Kitchen'] }),
  // tips
  ig('ig4k-tip-cleaning', 'k4PostTip', 'ocean', 'poppins-dmsans', 'Cleaning tip post', ['lifestyle', 'business'], ['cleaning tip', 'home hacks', 'how to', 'educational post'], {
    kicker: 'Clean smarter', head: 'Descale Your Kettle With Lemon', body: 'Fill halfway with water and a sliced lemon, boil, leave for an hour, rinse. No chemicals needed.', icon: 'lucide:citrus', labels: { n: '07' }, brand: 'Sparkle Squad' }),
  ig('ig4k-tip-pet', 'k4PostTip', 'mint', 'fredoka-nunito', 'Pet care tip post', ['lifestyle'], ['pet tip', 'dog care', 'grooming tip', 'educational post'], {
    kicker: 'Groomer’s tip', head: 'Brush Before Bath Time', body: 'Knots tighten when wet. A quick brush first keeps baths quicker and comfier for your dog.', icon: 'lucide:paw-print', labels: { n: '12' }, brand: 'Fluff & Fold' }),
  igp('ig4k-tip-plants', 'k4PostTip', 'forest', 'dmserif-dmsans', 'Florist care tip post', ['nature', 'lifestyle'], ['flower care', 'florist tip', 'cut flowers', 'how to'], {
    kicker: 'Make them last', head: 'Recut Stems Every Two Days', body: 'Trim 2 cm at an angle and change the water. Your bouquet will thank you with an extra week.', icon: 'lucide:flower-2', labels: { n: '03' }, brand: 'Petal & Stem' }),
  igp('ig4k-tip-car', 'k4PostTip', 'lime', 'grotesk-plex', 'Car maintenance tip post', ['business'], ['car tip', 'mechanic tip', 'tyre pressure', 'educational post'], {
    kicker: 'Mechanic’s tip', head: 'Check Tyre Pressure Monthly', body: 'Under-inflated tyres wear faster and cost you fuel. Your correct pressure is inside the driver’s door.', icon: 'lucide:gauge', labels: { n: '05' }, brand: 'Torque Garage' }),
  fb('fb4k-tip-hair', 'k4PostTip', 'blush', 'playfair-lato', 'Hair care tip post', ['beauty'], ['hair tip', 'salon tip', 'hair care', 'educational post'], {
    kicker: 'Stylist’s tip', head: 'Rinse With Cool Water', body: 'A cool final rinse helps seal the cuticle for shinier, smoother hair.', icon: 'lucide:droplets', labels: { n: '09' }, brand: 'Ivy Hair Studio' }),
  fb('fb4k-tip-yoga', 'k4PostTip', 'sky', 'jakarta-jakarta', 'Yoga tip post', ['fitness', 'health'], ['yoga tip', 'breathing', 'wellness tip', 'educational post'], {
    kicker: 'Desk break', head: 'Try Box Breathing', body: 'Breathe in for 4, hold for 4, out for 4, hold for 4. Repeat four times to reset.', icon: 'lucide:wind', labels: { n: '04' }, brand: 'Saltwater Yoga' }),
  fbp('fb4k-tip-coffee', 'k4PostTip', 'terracotta', 'alfa-worksans', 'Coffee brewing tip post', ['food'], ['coffee tip', 'barista tip', 'brew guide', 'educational post'], {
    kicker: 'Barista tip', head: 'Grind Just Before Brewing', body: 'Ground coffee loses aroma in minutes. Grind fresh for a sweeter, fuller cup.', icon: 'lucide:coffee', labels: { n: '02' }, brand: 'Ember Roasters' }),
  st('st4k-tip-garden', 'k4PostTip', 'forest', 'poppins-dmsans', 'Garden tip story', ['nature'], ['garden tip', 'lawn care', 'gardener', 'story'], {
    kicker: 'Lawn tip', head: 'Mow High in Summer', body: 'Leave grass a little longer in hot weather. Taller blades shade the soil and keep roots cool.', icon: 'lucide:sprout', labels: { n: '08' }, brand: 'Greenleaf Gardens' }),
  st('st4k-tip-skincare', 'k4PostTip', 'lavender', 'cormorant-vibes', 'Spa skincare tip story', ['beauty', 'health'], ['skincare tip', 'spa', 'facial', 'story'], {
    kicker: 'Therapist tip', head: 'SPF Every Day', body: 'Even on cloudy days. It’s the simplest anti-ageing step there is.', icon: 'lucide:sun', labels: { n: '01' }, brand: 'Stillwater Spa' }),
  // moved / new location
  ig('ig4k-moved-cafe', 'k4PostMoved', 'paper', 'fredoka-nunito', 'Café new location post', ['food', 'business'], ['we have moved', 'new location', 'new address', 'cafe'], {
    kicker: 'Big news', head: 'We’ve Moved!', sub: 'Same coffee, same faces, more seats.', place: '22 Market Street', date: 'Open from Monday 3 March' }),
  ig('ig4k-moved-salon', 'k4PostMoved', 'blush', 'playfair-lato', 'Salon new home post', ['beauty', 'business'], ['new location', 'we have moved', 'salon', 'grand reopening'], {
    kicker: 'New chapter', head: 'Our New Home', sub: 'Bigger, brighter, and just round the corner.', place: '8 Linden Walk, Unit 2', date: 'From 1 September' }),
  igp('ig4k-moved-clinic', 'k4PostMoved', 'mint', 'jakarta-jakarta', 'Clinic relocation post', ['health', 'business'], ['clinic relocation', 'new address', 'vet clinic', 'notice'], {
    kicker: 'Please note', head: 'We’re Relocating', sub: 'Free parking and a separate cat waiting room.', place: '40 Riverside Road', date: 'Opening 12 May' }),
  fb('fb4k-moved-garage', 'k4PostMoved', 'slate', 'oswald-sourcesans', 'Garage new location post', ['business'], ['new location', 'garage', 'workshop move', 'new address'], {
    kicker: 'Moving day', head: 'New Workshop, Same Team', sub: 'Four bays instead of two — shorter waits.', place: 'Unit 6, Forge Industrial Park', date: 'From 7 April' }),
  fb('fb4k-moved-bakery', 'k4PostMoved', 'puja', 'alfa-worksans', 'Bakery second shop post', ['food', 'celebration'], ['new shop', 'second location', 'bakery', 'opening'], {
    kicker: 'Now in two places', head: 'Shop No. 2 Is Open', sub: 'Find our bread on the high street too.', place: '101 High Street', date: 'Opening Saturday 6 a.m.' }),
  fbp('fb4k-moved-studio', 'k4PostMoved', 'ocean', 'jakarta-jakarta', 'Yoga studio new space post', ['fitness', 'business'], ['new studio', 'new location', 'yoga studio', 'opening'], {
    kicker: 'New studio', head: 'More Space to Breathe', sub: 'Two rooms, showers and a tea corner.', place: '3 Harbour Lane, 1st floor', date: 'First class 2 June' }),
  st('st4k-moved-shop', 'k4PostMoved', 'coral', 'poppins-dmsans', 'Shop moved story', ['business', 'ecommerce'], ['we have moved', 'new shop', 'story', 'local shop'], {
    kicker: 'Find us here', head: 'New Address!', sub: 'Pop in and say hello.', place: '14 Arcade Row', date: 'From this Friday' }),
  st('st4k-moved-office', 'k4PostMoved', 'sky', 'montserrat-opensans', 'Office move story', ['business'], ['office move', 'new address', 'story', 'tutoring centre'], {
    kicker: 'Update', head: 'Our Study Centre Moved', place: '9 College Road, Room 4', date: 'Lessons resume 10 Jan' }),
  st('st4k-moved-truck', 'k4PostMoved', 'sunshine', 'anton-roboto', 'Food truck new pitch story', ['food'], ['food truck', 'new pitch', 'find us', 'story'], {
    kicker: 'New weekday spot', head: 'Find the Truck Here', sub: 'Lunch 11:30 – 2:30.', place: 'Corner of Dock St & Bay Rd', date: 'Mon – Fri' }),
  // menu boards
  ig('ig4k-board-coffee', 'k4PostBoard', 'midnight', 'cormorant-vibes', 'Coffee menu board post', ['food'], ['menu board', 'coffee menu', 'cafe', 'drinks list'], {
    brand: 'Little Roast', head: 'Coffee Menu', items: ['lucide:coffee|Espresso|$3', 'lucide:coffee|Flat white|$4', 'lucide:coffee|Cappuccino|$4', 'lucide:cup-soda|Iced latte|$5', 'lucide:leaf|Matcha latte|$5', 'lucide:cookie|Cookie|$2.5'] }),
  igp('ig4k-board-icecream', 'k4PostBoard', 'candy', 'fredoka-nunito', 'Ice cream flavours post', ['food', 'kids'], ['ice cream', 'gelato flavours', 'menu board', 'dessert'], {
    brand: 'Scoop Street', head: 'Today’s Flavours', sub: 'One scoop $3.5 · two scoops $6', items: ['lucide:ice-cream-cone|Salted caramel|', 'lucide:ice-cream-cone|Strawberry|', 'lucide:ice-cream-cone|Pistachio|', 'lucide:ice-cream-cone|Dark chocolate|', 'lucide:ice-cream-cone|Lemon sorbet|vegan'] }),
  igp('ig4k-board-breakfast', 'k4PostBoard', 'forest', 'cinzel-garamond', 'Breakfast menu board post', ['food'], ['breakfast menu', 'menu board', 'cafe', 'morning menu'], {
    brand: 'Bramble Café', head: 'Breakfast', sub: 'Served until 11:30', items: ['lucide:egg|Eggs on toast|$8', 'lucide:croissant|Croissant & jam|$5', 'lucide:salad|Granola bowl|$7', 'lucide:sandwich|Bacon roll|$6', 'lucide:coffee|Filter coffee|$3'] }),
  fb('fb4k-board-bbq', 'k4PostBoard', 'crimson', 'anton-roboto', 'BBQ menu board post', ['food', 'bold'], ['bbq', 'smokehouse', 'menu board', 'restaurant'], {
    brand: 'Hickory Pit', head: 'Smoked Today', items: ['lucide:beef|Brisket|$18', 'lucide:drumstick|Pulled pork|$15', 'lucide:drumstick|Half chicken|$14', 'lucide:salad|Slaw|$4', 'lucide:wheat|Cornbread|$4'] }),
  fbp('fb4k-board-tea', 'k4PostBoard', 'royal', 'playfair-lato', 'Afternoon tea board post', ['food', 'elegant'], ['afternoon tea', 'tea room', 'menu board', 'cakes'], {
    brand: 'Primrose Tea Room', head: 'Today’s Bakes', items: ['lucide:cake-slice|Victoria sponge|$4.5', 'lucide:cake-slice|Carrot cake|$4.5', 'lucide:cookie|Shortbread|$2', 'lucide:croissant|Scone & cream|$5', 'lucide:coffee|Pot of tea|$3.5'] }),
  st('st4k-board-tacos', 'k4PostBoard', 'sunshine', 'anton-roboto', 'Taco truck menu story', ['food', 'bold'], ['food truck', 'tacos', 'menu story', 'street food'], {
    brand: 'Loco Taco', head: 'Taco Tuesday', sub: 'Three tacos for $10 all day', items: ['lucide:flame|Al pastor|$4', 'lucide:fish|Baja fish|$4.5', 'lucide:drumstick|Chicken tinga|$4', 'lucide:leaf|Mushroom|$3.5', 'lucide:citrus|Agua fresca|$3'], cta: 'Order at the window' }),
  st('st4k-board-smoothie', 'k4PostBoard', 'lime', 'jakarta-jakarta', 'Smoothie menu story', ['food', 'health'], ['smoothies', 'juice bar', 'menu story', 'healthy'], {
    brand: 'Squeeze Lab', head: 'Smoothie Menu', items: ['lucide:citrus|Green machine|$7', 'lucide:cherry|Berry blast|$7.5', 'lucide:banana|PB banana|$7', 'lucide:grape|Acai bowl|$9'], cta: 'Order ahead in the app' }),
  st('st4k-board-pizza', 'k4PostBoard', 'midnight', 'alfa-worksans', 'Pizza menu story', ['food'], ['pizza', 'menu story', 'takeaway', 'pizzeria'], {
    brand: 'Blue Door Pizza', head: 'Tonight’s Pizzas', items: ['lucide:pizza|Margherita|$12', 'lucide:pizza|Pepperoni|$14', 'lucide:pizza|Hot honey|$15', 'lucide:pizza|Veggie|$14', 'lucide:salad|Caesar side|$6'], cta: 'Tap to order' }),
  st('st4k-board-bakery', 'k4PostBoard', 'terracotta', 'dmserif-dmsans', 'Bakery menu story', ['food'], ['bakery', 'menu story', 'pastries', 'fresh bakes'], {
    brand: 'Golden Crumb', head: 'Out of the Oven', items: ['lucide:croissant|Croissant|$3.5', 'lucide:wheat|Sourdough|$7', 'lucide:cookie|Brownie|$3.5', 'lucide:cake-slice|Fruit tart|$5'], cta: 'Reserve by DM' }),
  // extra square posts on sign / price layouts
  ig('ig4k-hours-florist', 'k4HoursBoard', 'mint', 'cormorant-vibes', 'Florist opening hours post', ['nature', 'business'], ['opening hours', 'florist', 'shop hours', 'flower shop'], {
    brand: 'Petal & Stem', head: 'Shop Hours', items: ['Mon – Fri|9:00 – 17:30', 'Saturday|9:00 – 16:00', 'Sunday|Closed'], note: 'Same-day delivery on orders before 2 pm.' }),
  ig('ig4k-hours-holiday', 'k4HoursBoard', 'crimson', 'playfair-lato', 'Holiday opening hours post', ['celebration', 'business'], ['holiday hours', 'festive hours', 'christmas opening hours', 'shop hours'], {
    brand: 'Golden Crumb Bakery', head: 'Festive Hours', items: ['24 Dec|7:00 – 13:00', '25 Dec|Closed', '26 Dec|Closed', '31 Dec|7:00 – 15:00', '1 Jan|Closed'], note: 'Order Christmas bread by 20 December.' }),
  igp('ig4k-hours-tours', 'k4HoursBoard', 'ocean', 'oswald-sourcesans', 'Boat trip sailing times post', ['travel'], ['sailing times', 'tour times', 'timetable', 'boat tour'], {
    brand: 'Blue Fin Boat Trips', head: 'Sailing Times', items: ['Morning|10:00', 'Afternoon|13:00', 'Sunset|18:30', 'Mondays|No sailings'], note: 'Arrive 15 minutes before departure.' }),
  ig('ig4k-door-open', 'k4DoorSign', 'terracotta', 'dmserif-dmsans', 'We are open post', ['business', 'food'], ['we are open', 'open now', 'reopening', 'shop sign'], {
    kicker: 'Yes, we’re', head: 'OPEN', sub: 'Open for coffee and cake all bank holiday weekend.', time: '9 am – 4 pm', brand: 'Little Roast' }),
  igp('ig4k-door-soon', 'k4DoorSign', 'lavender', 'fredoka-nunito', 'Opening soon post', ['business', 'celebration'], ['opening soon', 'coming soon', 'new shop', 'grand opening'], {
    kicker: 'Opening', head: 'SOON', sub: 'A new bubble tea bar is coming to Arcade Row.', time: 'Doors open 1 June', brand: 'Pearl Pop' }),
  fb('fb4k-wifi-cowork', 'k4WifiCard', 'slate', 'grotesk-plex', 'Coworking Wi-Fi post', ['business', 'technology'], ['wifi password', 'coworking', 'guest wifi', 'office'], {
    head: 'Guest Wi-Fi', sub: 'Welcome to Hive Works.', brand: 'Hive Works', labels: { network: 'Hive-Guest', password: 'buzzbuzz' } }),
  ig('ig4k-price-spa', 'k4PriceCards', 'blush', 'cormorant-vibes', 'Spa treatment prices post', ['beauty', 'health'], ['spa', 'price list', 'treatments', 'facials'], {
    brand: 'Stillwater Spa', head: 'Facial Menu', sub: 'All facials include a hand massage.', icons: ['lucide:sparkles', 'lucide:droplets', 'lucide:leaf', 'lucide:sun', 'lucide:flower-2', 'lucide:feather'],
    items: ['Express glow|$45|30 min', 'Hydrating|$70|50 min', 'Organic|$75|60 min', 'Brightening|$80|60 min', 'Rose ritual|$95|75 min', 'Teen facial|$40|30 min'] }),
  ig('ig4k-price-pets', 'k4PriceCards', 'mint', 'fredoka-nunito', 'Pet sitting prices post', ['lifestyle'], ['pet sitting', 'dog walking', 'price list', 'pets'], {
    brand: 'Paws at Home', head: 'Pet Care Prices', icons: ['lucide:dog', 'lucide:cat', 'lucide:house', 'lucide:footprints', 'lucide:pill', 'lucide:bed'],
    items: ['Dog walk|$15|30 min', 'Cat visit|$14|20 min', 'House check|$12|15 min', 'Group walk|$12|60 min', 'Medication|$5|add-on', 'Overnight|$60|per night'] }),
  igp('ig4k-price-barber', 'k4PriceBarber', 'sunshine', 'anton-roboto', 'Barber prices portrait post', ['beauty', 'bold'], ['barber', 'price list', 'haircut prices', 'grooming'], {
    brand: 'Razor & Rye', head: 'Fresh Cuts', icon: 'lucide:scissors', items: ['Skin fade|$30', 'Scissor cut|$28', 'Beard sculpt|$18', 'Kids cut|$18', 'Hot towel shave|$28', 'The works|$55'], phone: '+1 555 0174' }),
];
