/** W4-K price lists (A4 + square): groomers, car washes, salons, barbers, spas, cleaners, photographers, tutors, gyms. Fictional. */
import type { Entry } from '../catalog.ts';
import { mk, F_PRICE } from './w4k-tags.ts';

const pa = mk('price-list', F_PRICE, 'a4');
const ps = mk('price-list', [...F_PRICE, 'square post'], 'fb-post');

export const W4K_PRICE: Entry[] = [
  // size charts
  pa('pl4k-chart-grooming', 'k4PriceChart', 'mint', 'fredoka-nunito', 'Dog grooming price chart', ['lifestyle', 'kids'], ['pet grooming', 'dog groomer', 'pet care', 'pets', 'dog wash'], {
    brand: 'Fluff & Fold Grooming', head: 'Grooming Prices', sub: 'Every groom includes a nail trim, ear clean and a bandana.', icons: ['lucide:dog', 'lucide:dog', 'lucide:dog'], labels: { cols: 'Small dog|Medium dog|Large dog', corner: 'Service' },
    items: ['Bath & brush / Shampoo, blow-dry, brush|$35|$45|$60', 'Full groom / Bath plus haircut|$55|$70|$90', 'Puppy intro / Under 6 months|$30|$35|$40', 'Nail trim|$12|$12|$15', 'Teeth brushing|$10|$10|$12', 'De-shedding treatment|$20|$28|$35'],
    note: 'Prices may vary for matted coats. Cats by appointment.', phone: '+1 555 0124', web: 'fluffandfold.example' }),
  pa('pl4k-chart-carwash', 'k4PriceChart', 'sky', 'oswald-sourcesans', 'Car wash price chart', ['business', 'bold'], ['car wash', 'car detailing', 'auto care', 'valet', 'auto repair'], {
    brand: 'Bluewave Car Wash', head: 'Wash & Detail Menu', sub: 'Hand wash only. Most washes done in under 30 minutes.', icons: ['lucide:car', 'lucide:car-front', 'lucide:truck'], labels: { cols: 'Sedan|SUV|Van / Truck', corner: 'Package' },
    items: ['Express wash / Exterior, wheels, dry|$15|$18|$22', 'Inside & out / Vacuum, windows, dash|$30|$36|$42', 'Wax & shine / Hand wax, tyre gloss|$45|$55|$65', 'Full detail / Shampoo seats, clay bar|$140|$170|$200', 'Engine bay clean|$35|$40|$45'],
    note: 'Loyalty card: every 6th wash is free.', phone: '+1 555 0139', place: '22 Shore Road' }),
  ps('pl4k-chart-haircut', 'k4PriceChart', 'blush', 'playfair-lato', 'Hair salon price chart', ['beauty', 'elegant'], ['hair salon', 'hairdresser', 'haircut prices', 'colour', 'salon menu'], {
    brand: 'Ivy Hair Studio', head: 'Cut & Colour', sub: 'Prices by hair length.', icons: ['lucide:scissors', 'lucide:scissors', 'lucide:scissors'], labels: { cols: 'Short|Medium|Long', corner: 'Service' },
    items: ['Cut & finish|$45|$55|$65', 'Blow-dry|$30|$38|$45', 'Root colour|$60|$60|$60', 'Full colour|$75|$90|$110', 'Balayage|$140|$165|$190'],
    phone: '+1 555 0107' }),
  pa('pl4k-chart-cleaning', 'k4PriceChart', 'ocean', 'jakarta-jakarta', 'House cleaning price chart', ['business', 'lifestyle'], ['cleaning service', 'house cleaning', 'maid service', 'home cleaning', 'domestic cleaning'], {
    brand: 'Sparkle Squad', head: 'Home Cleaning Rates', sub: 'Fully insured, eco-friendly products, same team every visit.', icons: ['lucide:house', 'lucide:house', 'lucide:house', 'lucide:house'], labels: { cols: 'Studio|2 bed|3 bed|4 bed+', corner: 'Clean type' },
    items: ['Regular clean / Weekly or fortnightly|$80|$110|$140|$170', 'Deep clean / Top to bottom|$160|$220|$280|$340', 'Move in / out / Empty home|$180|$240|$300|$360', 'Oven clean|$60|$60|$60|$60', 'Window wash (inside)|$40|$55|$70|$85'],
    note: 'First-time customers: 15% off any deep clean.', phone: '+1 555 0158', web: 'sparklesquad.example' }),
  ps('pl4k-chart-laundry', 'k4PriceChart', 'lavender', 'poppins-dmsans', 'Laundry price chart', ['business', 'lifestyle'], ['laundry', 'dry cleaning', 'laundromat', 'wash and fold', 'ironing'], {
    brand: 'Fresh Fold Laundry', head: 'Laundry Prices', sub: 'Ready in 24 hours.', icons: ['lucide:shirt', 'lucide:washing-machine', 'lucide:sparkles'], labels: { cols: 'Wash|Dry clean|Press', corner: 'Item' },
    items: ['Shirt|$2|$5|$3', 'Trousers|$3|$7|$4', 'Dress|$5|$12|$6', 'Suit (2 piece)|—|$18|$10', 'Duvet|$15|$25|—'],
    phone: '+1 555 0163' }),
  // service tiles
  pa('pl4k-cards-nails', 'k4PriceCards', 'candy', 'dmserif-dmsans', 'Nail salon service menu', ['beauty'], ['nail salon', 'manicure', 'pedicure', 'nail art', 'beauty salon'], {
    brand: 'Polished Nail Bar', head: 'Nail Menu', sub: 'Non-toxic polishes. Walk-ins welcome, bookings preferred.', icons: ['lucide:hand', 'lucide:sparkles', 'lucide:footprints', 'lucide:gem', 'lucide:palette', 'lucide:droplets'],
    items: ['Classic manicure|$25|30 min', 'Gel manicure|$40|45 min', 'Spa pedicure|$45|50 min', 'Acrylic full set|$55|75 min', 'Nail art (per nail)|$5|5 min', 'Paraffin hand dip|$15|15 min'],
    cta: 'Book online', phone: '+1 555 0131', web: 'polishednails.example' }),
  ps('pl4k-cards-massage', 'k4PriceCards', 'forest', 'cormorant-vibes', 'Massage service menu', ['beauty', 'health', 'elegant'], ['spa', 'massage', 'wellness', 'day spa', 'relaxation'], {
    brand: 'Stillwater Spa', head: 'Massage Menu', sub: 'All treatments include a herbal tea ritual.', icons: ['lucide:leaf', 'lucide:flame', 'lucide:feather', 'lucide:droplets', 'lucide:footprints', 'lucide:flower-2'],
    items: ['Swedish|$80|60 min', 'Hot stone|$95|75 min', 'Deep tissue|$90|60 min', 'Aromatherapy|$85|60 min', 'Reflexology|$55|40 min', 'Couples|$170|60 min'] }),
  pa('pl4k-cards-tutor', 'k4PriceCards', 'sky', 'grotesk-plex', 'Tutoring price list', ['education', 'kids'], ['tutoring', 'tutor', 'private lessons', 'homework help', 'exam prep'], {
    brand: 'BrightPath Tutoring', head: 'Lesson Prices', sub: 'One-to-one lessons at home, online or at our study centre.', icons: ['lucide:calculator', 'lucide:book-open', 'lucide:flask-conical', 'lucide:globe', 'lucide:pencil', 'lucide:graduation-cap'],
    items: ['Maths|$35|per hour', 'English|$35|per hour', 'Science|$38|per hour', 'Languages|$32|per hour', 'Homework club|$20|per session', 'Exam bootcamp|$180|5 sessions'],
    cta: 'First lesson free', phone: '+1 555 0145', web: 'brightpath.example' }),
  ps('pl4k-cards-gym', 'k4PriceCards', 'lime', 'anton-roboto', 'Gym class price list', ['fitness', 'bold'], ['gym', 'fitness classes', 'personal training', 'membership', 'workout'], {
    brand: 'Iron Yard Gym', head: 'Train With Us', sub: 'No joining fee this month.', icons: ['lucide:dumbbell', 'lucide:heart-pulse', 'lucide:bike', 'lucide:timer', 'lucide:users', 'lucide:activity'],
    items: ['Open gym|$39|per month', 'Group classes|$59|per month', 'Spin pass|$12|per class', 'HIIT drop-in|$10|per class', 'Personal training|$55|per hour', 'Body scan|$25|one-off'] }),
  pa('pl4k-cards-brows', 'k4PriceCards', 'terracotta', 'playfair-lato', 'Brow and lash price list', ['beauty'], ['brows', 'lashes', 'beauty salon', 'waxing', 'threading'], {
    brand: 'Arch Brow Studio', head: 'Brows & Lashes', sub: 'Patch test required 48 hours before tinting.', icons: ['lucide:eye', 'lucide:sparkle', 'lucide:sparkles', 'lucide:feather'],
    items: ['Brow shape|$18|20 min', 'Brow tint|$15|15 min', 'Lash lift|$55|45 min', 'Lash tint|$18|20 min'],
    cta: 'Book a visit', phone: '+1 555 0115' }),
  // barber boards
  pa('pl4k-barber-classic', 'k4PriceBarber', 'midnight', 'bebas-inter', 'Barbershop price board', ['beauty', 'bold'], ['barber', 'barbershop', 'mens haircut', 'beard trim', 'grooming'], {
    brand: 'Northside Barbers', head: 'Cuts & Shaves', sub: 'Walk-ins welcome. Hot towel with every shave.', icon: 'lucide:scissors',
    items: ['Classic cut|$28|Scissor or clipper', 'Skin fade|$32|Foil shaver finish', 'Buzz cut|$18|One guard all over', 'Beard trim|$15|Shape and line-up', 'Hot towel shave|$30|Straight razor', 'Cut & beard|$40|Most popular', 'Kids cut|$18|Under 12'],
    time: 'Tue – Sat 9 am – 7 pm', phone: '+1 555 0187', place: '14 Union St' }),
  ps('pl4k-barber-square', 'k4PriceBarber', 'crimson', 'oswald-sourcesans', 'Barber prices square post', ['beauty', 'retro'], ['barber', 'barbershop', 'haircut prices', 'fade', 'grooming'], {
    brand: 'Razor & Rye', head: 'Price List', icon: 'lucide:scissors',
    items: ['Haircut|$25', 'Fade|$30', 'Beard|$15', 'Shave|$28', 'Cut + beard|$38'], phone: '+1 555 0174' }),
  pa('pl4k-barber-tailor', 'k4PriceBarber', 'paper', 'alfa-worksans', 'Tailor alterations price list', ['fashion', 'retro'], ['tailor', 'alterations', 'clothing repair', 'sewing', 'dressmaker'], {
    brand: 'Stitch & Mend', head: 'Alterations', sub: 'Most repairs ready in 3 working days.', icon: 'lucide:shirt',
    items: ['Trouser hem|$15|Plain or with cuff', 'Take in waist|$22', 'Shorten sleeves|$25|Jacket or coat', 'Zip replacement|$18|Up to 25 cm', 'Dress hem|$28|Lined +$8', 'Patch or darn|$10'],
    time: 'Mon – Sat 10 am – 6 pm', phone: '+1 555 0109' }),
  ps('pl4k-barber-shoe', 'k4PriceBarber', 'stone', 'oswald-sourcesans', 'Shoe repair price list', ['fashion', 'minimal'], ['shoe repair', 'cobbler', 'key cutting', 'heel repair', 'local shop'], {
    brand: 'Heel & Key', head: 'Repairs While You Wait', icon: 'lucide:key',
    items: ['Heel tips|$12', 'Full soles|$45', 'Shoe shine|$8', 'Key cutting|from $5', 'Watch battery|$10'], place: 'Market Arcade, Unit 4' }),
  pa('pl4k-barber-detail', 'k4PriceBarber', 'lime', 'grotesk-plex', 'Auto repair price list', ['business', 'bold'], ['auto repair', 'garage', 'mechanic', 'car service', 'mot'], {
    brand: 'Torque Garage', head: 'Service Prices', sub: 'Honest quotes before we touch a bolt.', icon: 'lucide:wrench',
    items: ['Oil & filter change|$59|Up to 5 L synthetic', 'Brake pads (axle)|$140|Parts & labour', 'Tyre fitting|$20|Per tyre, balanced', 'Battery test|Free|While you wait', 'AC regas|$75|Includes leak check', 'Annual service|$189|60-point check'],
    time: 'Mon – Fri 8 am – 6 pm', phone: '+1 555 0151', place: '3 Forge Lane' }),
  // packages
  pa('pl4k-pack-photo', 'k4PricePackages', 'mono', 'dmserif-dmsans', 'Photography packages price list', ['business', 'minimal'], ['photographer', 'photography packages', 'photo session', 'portrait', 'wedding photography'], {
    brand: 'Lumen & Lens Photography', head: 'Session Packages', sub: 'All packages include an online gallery and print release.', labels: { best: '1' },
    items: ['# Mini|$190|30 min, one location', '10 edited photos', 'Online gallery', '1 outfit', 'Delivery in 7 days', '# Classic|$390|90 min, two locations', '35 edited photos', 'Online gallery', '3 outfits', 'Delivery in 10 days', '10 fine-art prints', 'Sneak peek in 48 h', '# Full day|$1,450|Up to 8 hours', '400+ edited photos', 'Second shooter', 'Printed album', 'Engagement shoot'],
    phone: '+1 555 0198', web: 'lumenlens.example' }),
  ps('pl4k-pack-florist', 'k4PricePackages', 'blush', 'cormorant-vibes', 'Wedding flower packages', ['love', 'nature', 'elegant'], ['florist', 'wedding flowers', 'bridal bouquet', 'wedding vendor', 'floral packages'], {
    brand: 'Petal & Stem', head: 'Wedding Flowers', labels: { best: '1' },
    items: ['# Petite|$450|Elopements', 'Bridal bouquet', '2 buttonholes', '# Garden|$1,200|Up to 80 guests', 'Bouquets ×4', '8 table pieces', 'Arch spray', '# Grand|$2,800|Full styling', 'Everything in Garden', 'Ceremony arch', 'Setup & removal'] }),
  pa('pl4k-pack-gym', 'k4PricePackages', 'lime', 'bebas-inter', 'Gym membership packages', ['fitness', 'bold'], ['gym membership', 'fitness', 'gym prices', 'membership plans', 'workout'], {
    brand: 'Pulse 24/7 Fitness', head: 'Pick Your Membership', sub: 'Cancel anytime. Student discount 20%.', labels: { best: '2', bestLabel: 'Best value' },
    items: ['# Off-peak|$25/mo|Weekdays 10 am – 4 pm', 'Gym floor', 'Locker rooms', 'App workouts', '# Standard|$39/mo|Any time', 'Gym floor 24/7', 'Locker rooms', 'App workouts', '1 guest pass a month', '# Unlimited|$59/mo|Everything included', 'All classes', 'Sauna', '2 PT sessions', 'Bring a friend free'],
    phone: '+1 555 0121', web: 'pulse247.example' }),
  ps('pl4k-pack-catering', 'k4PricePackages', 'paper', 'playfair-lato', 'Catering packages post', ['food', 'celebration'], ['catering', 'party food', 'event catering', 'buffet', 'corporate lunch'], {
    brand: 'Copper Pot Catering', head: 'Catering Packages', labels: { best: '1' },
    items: ['# Buffet|$22 pp|Min. 20 guests', 'Two mains', 'Three sides', 'Bread & salad', '# Feast|$34 pp|Min. 30 guests', 'Canapés', 'Three mains', 'Dessert table', 'Staff on site', '# Plated|$48 pp|Seated dinner', 'Three courses', 'Waiting staff', 'Linen & setup'] }),
  pa('pl4k-pack-yoga', 'k4PricePackages', 'ocean', 'jakarta-jakarta', 'Yoga studio class packs', ['fitness', 'health'], ['yoga studio', 'yoga classes', 'pilates', 'class pass', 'wellness'], {
    brand: 'Saltwater Yoga', head: 'Class Passes', sub: 'Mats and props provided. Passes valid for 3 months.', labels: { best: '1' },
    items: ['# Drop-in|$20|Single class', 'Any class', 'Mat hire included', '# 10 classes|$160|Save $40', 'Any class', 'Share with a friend', 'Free tea after class', '# Unlimited|$120/mo|Come every day', 'All classes', 'Workshops 20% off', 'Free intro for a friend'],
    note: 'New here? Your first week is $25 for unlimited classes.' }),
  // steps + rates
  pa('pl4k-steps-cleaning', 'k4PriceSteps', 'sky', 'poppins-dmsans', 'Cleaning service price list', ['business', 'lifestyle'], ['cleaning service', 'house cleaning', 'office cleaning', 'cleaner', 'price list'], {
    brand: 'Neat Nest Cleaning', head: 'Simple Pricing, Spotless Homes', sub: 'Trusted, insured cleaners. Book in 60 seconds.', labels: { steps: 'Book online|We clean top to bottom|Come home and relax' },
    items: ['# Regular', 'Studio|$75', '1 bedroom|$90', '2 bedrooms|$115', '3 bedrooms|$140', '# Extras', 'Inside fridge|$25', 'Inside oven|$45', 'Windows|from $30', 'Laundry & ironing|$20/h', '# Office', 'Small office|$95', 'Per extra room|$20'],
    cta: 'Get a free quote', phone: '+1 555 0168' }),
  ps('pl4k-steps-dogwalk', 'k4PriceSteps', 'mint', 'fredoka-nunito', 'Dog walking price list', ['lifestyle', 'nature'], ['dog walking', 'dog walker', 'pet sitting', 'pet care', 'dogs'], {
    brand: 'Happy Tails Walks', head: 'Walks & Visits', labels: { steps: 'Meet & greet|Daily walks|Photo updates' }, icons: ['lucide:hand-heart', 'lucide:footprints', 'lucide:camera'],
    items: ['# Walks', '30 min|$15', '60 min|$25', '# Visits', 'Cat visit|$15', 'Overnight|$60'], cta: 'Book a meet & greet', phone: '+1 555 0102' }),
  pa('pl4k-steps-windows', 'k4PriceSteps', 'ocean', 'montserrat-opensans', 'Window cleaning price list', ['business'], ['window cleaning', 'gutter cleaning', 'pressure washing', 'exterior cleaning', 'home services'], {
    brand: 'ClearView Windows', head: 'Crystal Clear, Every Time', sub: 'Pure-water poles, no ladders on your flowerbeds.', labels: { steps: 'Get a quote|We arrive on time|Enjoy the view' }, icons: ['lucide:smartphone', 'lucide:truck', 'lucide:sun'],
    items: ['# Windows', 'Flat or terrace|$25', '2 – 3 bed house|$35', '4+ bed house|$50', 'Conservatory|$30', '# Extras', 'Gutter clear|from $60', 'Fascias|$40', 'Driveway wash|from $80', 'Solar panels|$5/panel'],
    cta: 'Every 4 weeks? Save 10%', phone: '+1 555 0144' }),
  ps('pl4k-steps-laundry', 'k4PriceSteps', 'lavender', 'jakarta-jakarta', 'Laundry pickup price list', ['lifestyle', 'business'], ['laundry pickup', 'wash and fold', 'laundry delivery', 'dry cleaning', 'laundry service'], {
    brand: 'Spin Cycle', head: 'Laundry, Delivered', labels: { steps: 'We pick up|We wash & fold|We deliver' }, icons: ['lucide:truck', 'lucide:washing-machine', 'lucide:house'],
    items: ['# Wash & fold', 'Per kg|$3', 'Min. order|$20', '# Dry clean', 'Shirt|$5', 'Suit|$18'], cta: 'Free pickup over $30', phone: '+1 555 0179' }),
];
