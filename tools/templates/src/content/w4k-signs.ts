/** W4-K notices & signs (A4 / square), Facebook covers and web banners for local venues. Fictional. */
import type { Entry } from '../catalog.ts';
import { mk, F_NOTICE, F_FBC, F_BANNER } from './w4k-tags.ts';

const na = mk('notice', F_NOTICE, 'a4');
const ns = mk('notice', [...F_NOTICE, 'square post'], 'fb-post');
const fc = mk('facebook-cover', F_FBC, 'fb-cover');
const bn = mk('banner', F_BANNER, 'web-banner');

const WEEK = ['Monday|8:00 – 18:00', 'Tuesday|8:00 – 18:00', 'Wednesday|8:00 – 18:00', 'Thursday|8:00 – 20:00', 'Friday|8:00 – 20:00', 'Saturday|9:00 – 16:00', 'Sunday|Closed'];

export const W4K_SIGNS: Entry[] = [
  // opening hours
  na('nt4k-hours-cafe', 'k4HoursBoard', 'terracotta', 'dmserif-dmsans', 'Café opening hours sign', ['food', 'business'], ['opening hours', 'store hours', 'cafe', 'door sign', 'business hours'], {
    brand: 'Pebble Café', head: 'Opening Hours', items: ['Monday|7:30 – 17:00', 'Tuesday|7:30 – 17:00', 'Wednesday|7:30 – 17:00', 'Thursday|7:30 – 17:00', 'Friday|7:30 – 18:00', 'Saturday|8:00 – 18:00', 'Sunday|9:00 – 15:00'], note: 'Kitchen closes 30 minutes before we do.', phone: '+1 555 0110' }),
  na('nt4k-hours-salon', 'k4HoursBoard', 'blush', 'playfair-lato', 'Salon opening hours sign', ['beauty', 'business'], ['opening hours', 'salon hours', 'hair salon', 'door sign'], {
    brand: 'Ivy Hair Studio', head: 'Salon Hours', items: ['Monday|Closed', 'Tuesday|9:00 – 18:00', 'Wednesday|9:00 – 18:00', 'Thursday|10:00 – 20:00', 'Friday|9:00 – 18:00', 'Saturday|8:30 – 16:00', 'Sunday|Closed'], note: 'Appointments recommended. Walk-ins when we can.', phone: '+1 555 0107' }),
  ns('nt4k-hours-gym', 'k4HoursBoard', 'lime', 'bebas-inter', 'Gym opening hours post', ['fitness', 'bold'], ['opening hours', 'gym hours', 'fitness', 'staffed hours'], {
    brand: 'Iron Yard Gym', head: 'Staffed Hours', items: ['Mon – Fri|6:00 – 22:00', 'Saturday|8:00 – 18:00', 'Sunday|8:00 – 16:00', 'Holidays|10:00 – 14:00'], note: 'Members have 24/7 key-fob access.' }),
  ns('nt4k-hours-bakery', 'k4HoursBoard', 'puja', 'alfa-worksans', 'Bakery opening hours post', ['food'], ['opening hours', 'bakery', 'store hours', 'shop hours'], {
    brand: 'Golden Crumb Bakery', head: 'Fresh Bread Hours', items: ['Tue – Fri|7:00 – 16:00', 'Saturday|7:00 – 14:00', 'Sunday|8:00 – 12:00', 'Monday|Closed'], note: 'Sourdough sells out by noon on Saturdays!' }),
  na('nt4k-hours-garage', 'k4HoursBoard', 'slate', 'oswald-sourcesans', 'Garage opening hours sign', ['business'], ['opening hours', 'garage', 'auto repair', 'workshop hours'], {
    brand: 'Torque Garage', head: 'Workshop Hours', items: WEEK, note: 'Key drop box available outside opening hours.', phone: '+1 555 0151' }),
  ns('nt4k-hours-vet', 'k4HoursBoard', 'mint', 'jakarta-jakarta', 'Vet clinic hours post', ['health', 'business'], ['opening hours', 'vet clinic', 'clinic hours', 'pets'], {
    brand: 'Brookside Vets', head: 'Clinic Hours', items: ['Mon – Fri|8:00 – 19:00', 'Saturday|9:00 – 13:00', 'Sunday|Emergencies only'], phone: '+1 555 0193' }),
  // door signs
  na('nt4k-door-open', 'k4DoorSign', 'forest', 'cormorant-vibes', 'Come in we are open sign', ['business', 'elegant'], ['open sign', 'door sign', 'shop sign', 'come in'], {
    kicker: 'Come in, we’re', head: 'OPEN', sub: 'Browse, say hello and make yourself at home.', time: 'Open daily 9 am – 6 pm', brand: 'Bramble & Co.' }),
  na('nt4k-door-back', 'k4DoorSign', 'coral', 'fredoka-nunito', 'Back in 15 minutes sign', ['business'], ['be right back', 'door sign', 'shop sign', 'back soon'], {
    kicker: 'Be right', head: 'BACK', sub: 'Just popped out — back in about 15 minutes.', time: 'Thanks for waiting!', brand: 'Pebble Café' }),
  ns('nt4k-door-closed', 'k4DoorSign', 'midnight', 'playfair-lato', 'Sorry we are closed sign', ['business'], ['closed sign', 'door sign', 'after hours', 'shop sign'], {
    kicker: 'Sorry, we’re', head: 'CLOSED', sub: 'See you tomorrow from 8 am.', brand: 'The Copper Kettle' }),
  ns('nt4k-door-dogs', 'k4DoorSign', 'sunshine', 'alfa-worksans', 'Dogs welcome door sign', ['lifestyle', 'food'], ['dogs welcome', 'dog friendly', 'door sign', 'cafe sign'], {
    kicker: 'Good dogs', head: 'WELCOME', sub: 'Water bowls and treats at the counter.', brand: 'Little Roast Café' }),
  // rules
  na('nt4k-rules-gym', 'k4NoticeRules', 'lime', 'anton-roboto', 'Gym rules notice', ['fitness', 'bold'], ['gym rules', 'house rules', 'gym etiquette', 'notice board'], {
    brand: 'Iron Yard Gym', head: 'Gym Floor Etiquette', note: 'Thanks for helping keep our gym a great place to train.',
    items: ['lucide:spray-can|Wipe it down|Clean equipment after use', 'lucide:dumbbell|Rack your weights|Return plates and dumbbells', 'lucide:timer|Share the kit|Let others work in between sets', 'lucide:volume-x|Mind the noise|Headphones on, please', 'lucide:footprints|Clean shoes only|No outdoor footwear', 'lucide:droplets|Bring a towel|Required on all benches'] }),
  na('nt4k-rules-pool', 'k4NoticeRules', 'sky', 'jakarta-jakarta', 'Pool rules notice', ['fitness', 'travel'], ['pool rules', 'swimming pool', 'hotel pool', 'safety notice'], {
    brand: 'Harbour House Hotel', head: 'Pool Rules', note: 'No lifeguard on duty. Children must be supervised at all times.',
    items: ['lucide:shower-head|Shower first|Before entering the pool', 'lucide:clock|Open 7 am – 9 pm|Daily', 'lucide:baby|Supervise children|Under 14s with an adult', 'lucide:ban|No diving|Shallow water', 'lucide:cup-soda|No glass|Plastic cups only', 'lucide:volume-x|Quiet after 8 pm|Thank you'] }),
  ns('nt4k-rules-guesthouse', 'k4NoticeRules', 'ivory', 'playfair-lato', 'Guesthouse house rules', ['travel', 'elegant'], ['house rules', 'guesthouse', 'bed and breakfast', 'airbnb', 'holiday rental'], {
    brand: 'The Old Bakery Inn', head: 'Welcome Home',
    items: ['lucide:clock|Check-out by 11 am|Late check-out on request', 'lucide:moon|Quiet hours|10 pm – 7 am', 'lucide:cigarette-off|No smoking|Anywhere inside', 'lucide:key|Leave keys|In the box by the door'] }),
  na('nt4k-rules-kitchen', 'k4NoticeRules', 'mint', 'poppins-dmsans', 'Staff kitchen hygiene notice', ['food', 'business'], ['kitchen rules', 'food hygiene', 'staff notice', 'restaurant'], {
    brand: 'Fig Tree Kitchen', head: 'Kitchen Hygiene', note: 'A clean kitchen is a happy kitchen.',
    items: ['lucide:hand|Wash hands|20 seconds, every time', 'lucide:thermometer|Check temps|Fridges below 5°C', 'lucide:tag|Label & date|Everything that goes in the fridge', 'lucide:recycle|Sort waste|Food, recycling, general', 'lucide:chef-hat|Hair tied back|Hats in prep areas', 'lucide:spray-can|Clean as you go|Sanitise surfaces'] }),
  // wifi
  na('nt4k-wifi-cafe', 'k4WifiCard', 'terracotta', 'poppins-dmsans', 'Café Wi-Fi password sign', ['food', 'technology'], ['wifi password', 'wifi sign', 'free wifi', 'cafe sign', 'table sign'], {
    head: 'Free Wi-Fi', sub: 'Stay as long as you like — refills welcome.', brand: 'Pebble Café', labels: { network: 'Pebble-Guest', password: 'flatwhite24' } }),
  ns('nt4k-wifi-hotel', 'k4WifiCard', 'midnight', 'montserrat-opensans', 'Hotel Wi-Fi card', ['travel', 'technology'], ['wifi password', 'hotel wifi', 'guest wifi', 'room card'], {
    head: 'Stay Connected', sub: 'Fast fibre in every room.', brand: 'Harbour House Hotel', labels: { network: 'HarbourHouse', password: 'seaview2026' } }),
  na('nt4k-wifi-salon', 'k4WifiCard', 'lavender', 'playfair-lato', 'Salon Wi-Fi sign', ['beauty', 'technology'], ['wifi password', 'salon', 'guest wifi', 'waiting area'], {
    head: 'Relax & Connect', sub: 'Tag us in your new look!', brand: 'Ivy Hair Studio', labels: { network: 'Ivy-Guests', password: 'freshcut' } }),
  // closures
  na('nt4k-closed-holiday', 'k4NoticeClosure', 'crimson', 'playfair-lato', 'Holiday closure notice', ['celebration', 'business'], ['holiday closure', 'closed notice', 'christmas closure', 'shop notice'], {
    brand: 'Golden Crumb Bakery', head: 'Closed for the Holidays', sub: 'Our bakers are taking a well-earned rest. Thank you for a wonderful year!', date: 'Friday 2 January', labels: { month: 'December', start: '1', days: '31' }, items: ['25', '26', '27', '28', '29', '30', '31'] }),
  ns('nt4k-closed-renovation', 'k4NoticeClosure', 'sky', 'jakarta-jakarta', 'Closed for renovation post', ['business'], ['closed notice', 'renovation', 'temporary closure', 'refurbishment'], {
    brand: 'Pebble Café', head: 'Closed for a Makeover', date: 'Monday 16 March', labels: { month: 'March', start: '0', days: '31' }, items: ['9', '10', '11', '12', '13', '14', '15'] }),
  na('nt4k-closed-summer', 'k4NoticeClosure', 'coral', 'fredoka-nunito', 'Summer break closure notice', ['business', 'travel'], ['summer closure', 'closed notice', 'holiday break', 'shop notice'], {
    brand: 'Fluff & Fold Grooming', head: 'Gone on Summer Break', sub: 'Book your first groom back now to beat the rush.', date: 'Tuesday 18 August', labels: { month: 'August', start: '6', days: '31' }, items: ['3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15', '16', '17'] }),
  // facebook covers
  fc('fbc4k-hours-cafe', 'k4CoverHours', 'paper', 'dmserif-dmsans', 'Café Facebook cover with hours', ['food'], ['cafe', 'coffee shop', 'opening hours', 'page cover'], {
    brand: 'Pebble Café', head: 'Coffee, Brunch & Good Company', sub: 'On the corner of Pebble Lane since 2014.', labels: { photo: 'coffee', hours: 'Mon – Fri 7:30 – 5|Sat – Sun 8 – 6' } }),
  fc('fbc4k-hours-salon', 'k4CoverHours', 'blush', 'playfair-lato', 'Salon Facebook cover', ['beauty'], ['hair salon', 'salon', 'opening hours', 'page cover'], {
    brand: 'Ivy Hair Studio', head: 'Hair That Feels Like You', sub: 'Cuts, colour and care in a calm studio.', labels: { photo: 'beauty', hours: 'Tue – Sat 9 – 6|Thu late till 8' } }),
  fc('fbc4k-hours-bakery', 'k4CoverHours', 'puja', 'alfa-worksans', 'Bakery Facebook cover', ['food'], ['bakery', 'bread', 'opening hours', 'page cover'], {
    brand: 'Golden Crumb Bakery', head: 'Baked Before Sunrise', labels: { photo: 'bakery', hours: 'Tue – Fri 7 – 4|Sat 7 – 2|Sun 8 – 12' } }),
  fc('fbc4k-hours-florist', 'k4CoverHours', 'mint', 'cormorant-vibes', 'Florist Facebook cover', ['nature'], ['florist', 'flower shop', 'opening hours', 'page cover'], {
    brand: 'Petal & Stem', head: 'Fresh Flowers, Daily', sub: 'Same-day local delivery before 2 pm.', labels: { photo: 'flowers', hours: 'Mon – Sat 9 – 5:30' } }),
  fc('fbc4k-hours-gym', 'k4CoverHours', 'lime', 'bebas-inter', 'Gym Facebook cover', ['fitness', 'bold'], ['gym', 'fitness', 'opening hours', 'page cover'], {
    brand: 'Iron Yard Gym', head: 'Stronger Every Week', labels: { photo: 'fitness', hours: 'Staffed 6 am – 10 pm|24/7 access' } }),
  fc('fbc4k-trio-restaurant', 'k4CoverTrio', 'ivory', 'cormorant-vibes', 'Restaurant Facebook cover', ['food', 'elegant'], ['restaurant', 'bistro', 'page cover', 'dining'], {
    kicker: 'Seasonal kitchen', head: 'Willow & Thyme', sub: 'Dinner Wed – Sun · Booking recommended', labels: { photo: 'food' } }),
  fc('fbc4k-trio-hotel', 'k4CoverTrio', 'ocean', 'playfair-lato', 'Hotel Facebook cover', ['travel'], ['hotel', 'guesthouse', 'page cover', 'boutique hotel'], {
    kicker: 'Boutique stay', head: 'Harbour House', sub: '18 rooms by the sea', labels: { photo: 'interior', photo1: 'beach', photo2: 'interior' } }),
  fc('fbc4k-trio-tours', 'k4CoverTrio', 'forest', 'montserrat-opensans', 'Tour company Facebook cover', ['travel', 'nature'], ['tour operator', 'adventure tours', 'page cover', 'outdoor'], {
    kicker: 'Guided adventures', head: 'Coastline', sub: 'Kayak · hike · bike', labels: { photo: 'beach', photo1: 'mountain', photo2: 'nature' } }),
  fc('fbc4k-trio-bakery', 'k4CoverTrio', 'terracotta', 'dmserif-dmsans', 'Patisserie Facebook cover', ['food', 'elegant'], ['patisserie', 'bakery', 'cakes', 'page cover'], {
    kicker: 'Pâtisserie', head: 'Maison Rosette', sub: 'Little cakes, made by hand', labels: { photo: 'bakery' } }),
  fc('fbc4k-book-spa', 'k4BannerBook', 'forest', 'cormorant-vibes', 'Spa booking Facebook cover', ['beauty', 'health'], ['spa', 'online booking', 'page cover', 'massage'], {
    brand: 'Stillwater Spa', head: 'Book Your Moment of Calm', sub: 'Online booking, open seven days.', cta: 'Book a treatment' }),
  fc('fbc4k-book-barber', 'k4BannerBook', 'midnight', 'bebas-inter', 'Barber booking Facebook cover', ['beauty', 'bold'], ['barber', 'online booking', 'page cover', 'appointments'], {
    brand: 'Northside Barbers', head: 'Skip the Queue', sub: 'Book your chair online in seconds.', cta: 'Book a cut', labels: { times: '9:00|10:30|12:00|15:30' } }),
  // web banners
  bn('bn4k-book-restaurant', 'k4BannerBook', 'paper', 'playfair-lato', 'Restaurant table booking banner', ['food'], ['restaurant', 'table booking', 'reservations', 'website banner'], {
    brand: 'Willow & Thyme', head: 'Reserve Your Table', sub: 'Dinner Wednesday to Sunday.', cta: 'Book a table', labels: { days: 'Wed 14|Thu 15|Fri 16|Sat 17', times: '18:00|19:00|20:00|21:00' } }),
  bn('bn4k-book-salon', 'k4BannerBook', 'blush', 'dmserif-dmsans', 'Salon online booking banner', ['beauty'], ['salon', 'online booking', 'appointments', 'website banner'], {
    brand: 'Ivy Hair Studio', head: 'Your Chair Is Waiting', cta: 'Book now' }),
  bn('bn4k-book-mechanic', 'k4BannerBook', 'lime', 'grotesk-plex', 'Garage service booking banner', ['business'], ['garage', 'car service', 'online booking', 'website banner'], {
    brand: 'Torque Garage', head: 'Book a Service Online', sub: 'Drop off by 9, ready by 5.', cta: 'Pick a slot', labels: { times: '8:00|9:00|13:00|14:00' } }),
  bn('bn4k-book-groomer', 'k4BannerBook', 'mint', 'fredoka-nunito', 'Dog grooming booking banner', ['lifestyle'], ['dog grooming', 'online booking', 'pets', 'website banner'], {
    brand: 'Fluff & Fold', head: 'Book a Pamper Day', cta: 'Book a groom' }),
  bn('bn4k-book-tutor', 'k4BannerBook', 'sky', 'jakarta-jakarta', 'Tutoring trial lesson banner', ['education'], ['tutoring', 'trial lesson', 'online booking', 'website banner'], {
    brand: 'BrightPath Tutoring', head: 'Book a Free Trial Lesson', cta: 'Book trial', labels: { times: '15:30|16:30|17:30|18:30' } }),
  bn('bn4k-trio-cafe', 'k4CoverTrio', 'coral', 'fredoka-nunito', 'Café web banner', ['food'], ['cafe', 'website banner', 'brunch', 'coffee'], {
    kicker: 'Brunch daily', head: 'Pebble Café', sub: '5 Pebble Lane', labels: { photo: 'coffee', photo1: 'food', photo2: 'bakery' } }),
  bn('bn4k-trio-guesthouse', 'k4CoverTrio', 'stone', 'cormorant-vibes', 'Guesthouse web banner', ['travel'], ['guesthouse', 'bed and breakfast', 'website banner', 'inn'], {
    kicker: 'Village inn', head: 'Old Bakery Inn', sub: 'Six rooms · breakfast included', labels: { photo: 'interior', photo1: 'nature', photo2: 'bakery' } }),
  bn('bn4k-hours-florist', 'k4CoverHours', 'blush', 'cormorant-vibes', 'Florist web banner', ['nature', 'love'], ['florist', 'flower delivery', 'website banner', 'flowers'], {
    brand: 'Petal & Stem', head: 'Same-Day Flowers', labels: { photo: 'flowers', hours: 'Order by 2 pm' } }),
  bn('bn4k-hours-juice', 'k4CoverHours', 'lime', 'jakarta-jakarta', 'Juice bar web banner', ['food', 'health'], ['juice bar', 'smoothies', 'website banner', 'healthy'], {
    brand: 'Squeeze Lab', head: 'Pressed This Morning', labels: { photo: 'produce', hours: 'Daily 7 – 7' } }),
  bn('bn4k-hours-hotel', 'k4CoverHours', 'ivory', 'playfair-lato', 'Hotel web banner', ['travel', 'elegant'], ['hotel', 'book direct', 'website banner', 'accommodation'], {
    brand: 'Harbour House', head: 'Book Direct, Save 10%', labels: { photo: 'interior', hours: 'Free breakfast' } }),
];
