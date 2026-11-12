/** W4-K small print: loyalty punch cards, review cards, appointment/business cards, vouchers, coupons, gift certificates. Fictional. */
import type { Entry } from '../catalog.ts';
import { mk, F_CARD, F_PUNCH, F_REVIEW, F_COUPON, F_GIFT, F_POSTCARD } from './w4k-tags.ts';

const pc = mk('business-card', [...F_PUNCH, 'business card size'], 'business-card');
const rv = mk('business-card', [...F_REVIEW, 'business card size'], 'business-card');
const bc = mk('business-card', F_CARD, 'business-card-eu');
const bcu = mk('business-card', F_CARD, 'business-card');
const vs = mk('coupon', F_COUPON, 'envelope-dl');
const ct = mk('coupon', [...F_COUPON, 'tear-off coupons'], 'postcard');
const gc = mk('gift-card', F_GIFT, 'postcard');
const rp = mk('postcard', [...F_POSTCARD, ...F_REVIEW]);

export const W4K_CARDS: Entry[] = [
  // punch cards
  pc('bc4k-punch-coffee', 'k4PunchGrid', 'terracotta', 'dmserif-dmsans', 'Coffee shop loyalty card', ['food'], ['coffee shop', 'cafe', 'coffee stamp card', 'buy 9 get 1 free'], {
    brand: 'Little Roast', sub: 'Coffee · cake · kindness', icon: 'lucide:coffee', head: 'Your 10th coffee is on us', note: 'One stamp per hot drink.' }),
  pc('bc4k-punch-bakery', 'k4PunchGrid', 'puja', 'alfa-worksans', 'Bakery loyalty stamp card', ['food'], ['bakery', 'bread', 'pastry', 'stamp card'], {
    brand: 'Golden Crumb', sub: 'Baked fresh every morning', icon: 'lucide:croissant', head: 'Collect 8, get a free loaf', note: 'Any purchase over $5.', labels: { n: '8', rewardIcon: 'lucide:wheat' } }),
  pc('bc4k-punch-smoothie', 'k4PunchGrid', 'lime', 'jakarta-jakarta', 'Juice bar loyalty card', ['food', 'health'], ['juice bar', 'smoothie', 'stamp card', 'healthy'], {
    brand: 'Squeeze Lab', sub: 'Cold-pressed daily', icon: 'lucide:citrus', head: 'Ten juices, one on us', labels: { front: 'split' } }),
  pc('bc4k-punch-carwash', 'k4PunchGrid', 'sky', 'oswald-sourcesans', 'Car wash loyalty card', ['business'], ['car wash', 'auto care', 'stamp card', 'every 6th wash free'], {
    brand: 'Bluewave Car Wash', sub: 'Hand wash · valet · detail', icon: 'lucide:car', head: 'Every 6th wash free', note: 'Express or inside & out.', labels: { n: '6', front: 'left', rewardIcon: 'lucide:sparkles' } }),
  pc('bc4k-punch-barber', 'k4PunchGrid', 'midnight', 'bebas-inter', 'Barbershop loyalty card', ['beauty'], ['barber', 'barbershop', 'stamp card', 'haircut rewards'], {
    brand: 'Northside Barbers', sub: 'Cuts · fades · shaves', icon: 'lucide:scissors', head: 'Your 8th cut is free', labels: { n: '8', front: 'left' } }),
  pc('bc4k-punch-nails', 'k4PunchGrid', 'candy', 'playfair-lato', 'Nail salon loyalty card', ['beauty'], ['nail salon', 'manicure', 'stamp card', 'beauty rewards'], {
    brand: 'Polished Nail Bar', sub: 'Mani · pedi · art', icon: 'lucide:sparkles', head: '6 visits = a free manicure', labels: { n: '6' } }),
  pc('bc4k-punch-pizza', 'k4PunchGrid', 'crimson', 'anton-roboto', 'Pizzeria loyalty card', ['food', 'bold'], ['pizza', 'pizzeria', 'takeaway', 'stamp card'], {
    brand: 'Blue Door Pizza', sub: 'Stone-baked since 2009', icon: 'lucide:pizza', head: 'Buy 9 pizzas, the 10th is free', labels: { front: 'split' } }),
  pc('bc4k-path-icecream', 'k4PunchPath', 'candy', 'fredoka-nunito', 'Ice cream shop loyalty card', ['food', 'kids'], ['ice cream', 'gelato', 'dessert', 'stamp card'], {
    brand: 'Scoop Street', sub: 'Small-batch gelato', icon: 'lucide:ice-cream-cone', head: 'Scoop your way to a free cone', note: 'One stamp per cone or cup.' }),
  pc('bc4k-path-tea', 'k4PunchPath', 'forest', 'cinzel-garamond', 'Tea room loyalty card', ['food', 'elegant'], ['tea room', 'tea house', 'stamp card', 'afternoon tea'], {
    brand: 'Jade Kettle', sub: 'Loose-leaf tea house', icon: 'lucide:leaf', head: 'Eight pots to a free one', web: 'jadekettle.example' }),
  pc('bc4k-path-dogwash', 'k4PunchPath', 'mint', 'fredoka-nunito', 'Dog grooming loyalty card', ['lifestyle'], ['dog grooming', 'pet care', 'stamp card', 'pets'], {
    brand: 'Fluff & Fold', sub: 'Grooming for good dogs', icon: 'lucide:paw-print', head: 'Free bath after 6 grooms', labels: { n: '6', rewardIcon: 'lucide:bone' } }),
  pc('bc4k-path-yoga', 'k4PunchPath', 'ocean', 'jakarta-jakarta', 'Yoga class punch card', ['fitness', 'health'], ['yoga', 'class pass', 'punch card', 'studio'], {
    brand: 'Saltwater Yoga', sub: 'Flow · breathe · rest', icon: 'lucide:sun', head: 'Class pass: 10 classes', labels: { n: '10', rewardIcon: 'lucide:heart' }, note: 'Valid for 3 months.' }),
  pc('bc4k-path-bubble', 'k4PunchPath', 'lavender', 'fredoka-nunito', 'Bubble tea loyalty card', ['food', 'kids'], ['bubble tea', 'boba', 'stamp card', 'tea shop'], {
    brand: 'Pearl Pop', sub: 'Boba & fruit teas', icon: 'lucide:cup-soda', head: 'Sip 8, the 9th is free', labels: { n: '9' } }),
  // review cards (business card)
  rv('bc4k-review-restaurant', 'k4ReviewQR', 'forest', 'playfair-lato', 'Restaurant review request card', ['food', 'business'], ['restaurant', 'customer review', 'google review', 'feedback'], {
    head: 'Enjoyed your meal?', sub: 'A quick review helps our small kitchen grow.', brand: 'Willow & Thyme' }),
  rv('bc4k-review-salon', 'k4ReviewQR', 'blush', 'dmserif-dmsans', 'Salon review request card', ['beauty', 'business'], ['salon', 'hair salon', 'customer review', 'feedback card'], {
    head: 'Love your hair?', sub: 'Tell others about your visit — it takes a minute.', brand: 'Ivy Hair Studio' }),
  rv('bc4k-review-hotel', 'k4ReviewQR', 'ivory', 'cormorant-vibes', 'Hotel review request card', ['travel', 'business'], ['hotel', 'guesthouse', 'guest review', 'feedback'], {
    head: 'How was your stay?', sub: 'We read every review over morning coffee.', brand: 'Harbour House Hotel', labels: { steps: 'Scan the code|Rate your stay|Share a highlight' } }),
  rv('bc4k-review-mechanic', 'k4ReviewQR', 'lime', 'grotesk-plex', 'Auto repair review request card', ['business'], ['auto repair', 'mechanic', 'garage', 'customer review'], {
    head: 'Happy with the fix?', sub: 'Honest reviews help honest garages.', brand: 'Torque Garage' }),
  rv('bc4k-review-cleaning', 'k4ReviewQR', 'ocean', 'poppins-dmsans', 'Cleaning service review card', ['business', 'lifestyle'], ['cleaning service', 'customer review', 'feedback', 'home services'], {
    head: 'Sparkling results?', sub: 'Leave us a review and get 10% off your next clean.', brand: 'Sparkle Squad' }),
  rv('bc4k-review-cafe', 'k4ReviewQR', 'coral', 'fredoka-nunito', 'Café review request card', ['food', 'business'], ['cafe', 'coffee shop', 'customer review', 'feedback card'], {
    head: 'Coffee made you smile?', sub: 'Share the love with a quick review.', brand: 'Pebble Café' }),
  // appointment cards
  bc('bc4k-appt-dental', 'k4CardAppt', 'sky', 'jakarta-jakarta', 'Dental appointment card', ['health', 'business'], ['dentist', 'dental clinic', 'appointment card', 'reminder card'], {
    brand: 'Bright Smile Dental', sub: 'Family dentistry', icon: 'lucide:sparkles', phone: '+1 555 0161', note: '24 h notice to change' }),
  bc('bc4k-appt-salon', 'k4CardAppt', 'blush', 'playfair-lato', 'Salon appointment card', ['beauty'], ['salon', 'hair salon', 'appointment card', 'stylist'], {
    brand: 'Ivy Hair Studio', sub: 'Cut · colour · care', icon: 'lucide:scissors', phone: '+1 555 0107', note: 'Running late? Call us' }),
  bc('bc4k-appt-massage', 'k4CardAppt', 'forest', 'cormorant-vibes', 'Massage appointment card', ['beauty', 'health'], ['massage therapist', 'spa', 'appointment card', 'wellness'], {
    brand: 'Stillwater Spa', sub: 'Massage & wellness', icon: 'lucide:leaf', phone: '+1 555 0156', note: 'Arrive 10 min early', labels: { rows: 'Date|Time|Treatment' } }),
  bc('bc4k-appt-vet', 'k4CardAppt', 'mint', 'fredoka-nunito', 'Vet appointment card', ['health', 'lifestyle'], ['vet', 'veterinary', 'appointment card', 'pets'], {
    brand: 'Brookside Vets', sub: 'Care for every paw', icon: 'lucide:paw-print', phone: '+1 555 0193', labels: { rows: 'Pet|Date|Time' } }),
  bc('bc4k-appt-physio', 'k4CardAppt', 'slate', 'poppins-dmsans', 'Physiotherapy appointment card', ['health'], ['physiotherapy', 'clinic', 'appointment card', 'therapy'], {
    brand: 'Motion Physio', sub: 'Move better, feel better', icon: 'lucide:activity', phone: '+1 555 0129', note: 'Wear comfortable clothes' }),
  // emblem cards
  bc('bc4k-emblem-barber', 'k4CardEmblem', 'midnight', 'bebas-inter', 'Barber business card', ['beauty', 'retro'], ['barber', 'barbershop', 'stylist', 'grooming'], {
    brand: 'Northside Barbers', kicker: 'Est. 2016', icon: 'lucide:scissors', name: 'Marco Reyes', role: 'Master barber', phone: '+1 555 0187', web: 'northside.example', place: '14 Union St' }),
  bc('bc4k-emblem-bakery', 'k4CardEmblem', 'paper', 'alfa-worksans', 'Bakery business card', ['food', 'retro'], ['bakery', 'baker', 'pastry chef', 'cafe'], {
    brand: 'Golden Crumb Bakery', kicker: 'Baked daily', icon: 'lucide:croissant', name: 'Ines Valdez', role: 'Head baker', phone: '+1 555 0128', email: 'hello@goldencrumb.example', place: '18 Mill Road' }),
  bc('bc4k-emblem-florist', 'k4CardEmblem', 'blush', 'cormorant-vibes', 'Florist business card', ['nature', 'elegant'], ['florist', 'flower shop', 'wedding flowers', 'floral design'], {
    brand: 'Petal & Stem', kicker: 'Floral studio', icon: 'lucide:flower-2', name: 'Rosa Lind', role: 'Florist & owner', phone: '+1 555 0108', web: 'petalandstem.example' }),
  bc('bc4k-emblem-coffee', 'k4CardEmblem', 'terracotta', 'dmserif-dmsans', 'Coffee roaster business card', ['food'], ['coffee roaster', 'cafe', 'barista', 'coffee shop'], {
    brand: 'Ember Roasters', kicker: 'Small batch', icon: 'lucide:coffee', name: 'Sam Okafor', role: 'Roaster', phone: '+1 555 0172', email: 'sam@ember.example', web: 'ember.example' }),
  bc('bc4k-emblem-tours', 'k4CardEmblem', 'ocean', 'montserrat-opensans', 'Tour guide business card', ['travel'], ['tour guide', 'tour operator', 'walking tours', 'travel'], {
    brand: 'Cliff Path Tours', kicker: 'Local guides', icon: 'lucide:compass', name: 'Nina Harlow', role: 'Licensed guide', phone: '+1 555 0182', web: 'cliffpathtours.example' }),
  // stripe cards
  bcu('bc4k-stripe-cleaner', 'k4CardStripe', 'ocean', 'poppins-dmsans', 'Cleaning service business card', ['business', 'lifestyle'], ['cleaning service', 'cleaner', 'house cleaning', 'maid'], {
    brand: 'Neat Nest Cleaning', name: 'Grace Bello', role: 'Owner & lead cleaner', items: ['Regular cleans', 'Deep cleans', 'Move in / out', 'Offices'], phone: '+1 555 0168', web: 'neatnest.example' }),
  bcu('bc4k-stripe-mechanic', 'k4CardStripe', 'lime', 'grotesk-plex', 'Mechanic business card', ['business', 'bold'], ['mechanic', 'auto repair', 'garage', 'car service'], {
    brand: 'Torque Garage', name: 'Dev Patel', role: 'Lead technician', items: ['Servicing', 'Brakes', 'Diagnostics', 'Tyres'], phone: '+1 555 0151', place: '3 Forge Lane' }),
  bcu('bc4k-stripe-photographer', 'k4CardStripe', 'mono', 'dmserif-dmsans', 'Photographer business card', ['business', 'minimal'], ['photographer', 'photography', 'portraits', 'weddings'], {
    brand: 'Lumen & Lens', name: 'Ada Moreau', role: 'Photographer', items: ['Weddings', 'Portraits', 'Families', 'Brands'], phone: '+1 555 0198', web: 'lumenlens.example' }),
  bcu('bc4k-stripe-trainer', 'k4CardStripe', 'crimson', 'anton-roboto', 'Personal trainer business card', ['fitness', 'bold'], ['personal trainer', 'fitness coach', 'gym', 'pt'], {
    brand: 'Iron Yard Gym', name: 'Jay Brooks', role: 'Personal trainer', items: ['Strength', 'Weight loss', 'Mobility', 'Online plans'], phone: '+1 555 0187', web: 'ironyard.example' }),
  bcu('bc4k-stripe-tutor', 'k4CardStripe', 'sky', 'jakarta-jakarta', 'Tutor business card', ['education'], ['tutor', 'tutoring', 'teacher', 'lessons'], {
    brand: 'BrightPath Tutoring', name: 'Leo Martins', role: 'Maths & science tutor', items: ['Ages 7 – 18', 'Exam prep', 'Online', 'At home'], phone: '+1 555 0145', web: 'brightpath.example' }),
  // vouchers (DL)
  vs('cp4k-stub-spa', 'k4VoucherStub', 'forest', 'cormorant-vibes', 'Spa gift voucher', ['beauty', 'health', 'elegant'], ['spa', 'massage', 'gift voucher', 'treat'], {
    kicker: 'Gift voucher', head: 'Time to Unwind', sub: 'Redeem against any massage, facial or spa day.', brand: 'Stillwater Spa', web: 'stillwaterspa.example', price: '$100', date: 'Valid 12 months from issue', labels: { serial: 'No. SW-0417' } }),
  vs('cp4k-stub-restaurant', 'k4VoucherStub', 'crimson', 'playfair-lato', 'Restaurant gift voucher', ['food', 'elegant'], ['restaurant', 'dinner voucher', 'gift voucher', 'dining'], {
    kicker: 'Dinner for two', head: 'Bon Appétit', sub: 'Three courses and a glass of something sparkling.', brand: 'Willow & Thyme', web: 'willowthyme.example', price: '$150', date: 'Valid until 31 Dec 2027', labels: { serial: 'No. WT-1022' } }),
  vs('cp4k-stub-salon', 'k4VoucherStub', 'blush', 'cormorant-vibes', 'Hair salon gift voucher', ['beauty'], ['hair salon', 'beauty voucher', 'gift voucher', 'pamper'], {
    kicker: 'A little treat', head: 'Fresh Look', sub: 'Valid on any cut, colour or blow-dry.', brand: 'Ivy Hair Studio', price: '$75', date: 'Valid 6 months', labels: { serial: 'No. IV-0088' } }),
  vs('cp4k-stub-hotel', 'k4VoucherStub', 'ivory', 'cinzel-garamond', 'Hotel stay gift voucher', ['travel', 'elegant'], ['hotel', 'weekend break', 'gift voucher', 'stay'], {
    kicker: 'One night for two', head: 'Escape', sub: 'Sea-view room with breakfast at Harbour House.', brand: 'Harbour House Hotel', web: 'harbourhouse.example', price: '$240', date: 'Subject to availability', labels: { serial: 'No. HH-2201', value: 'Stay' } }),
  vs('cp4k-stub-tour', 'k4VoucherStub', 'ocean', 'montserrat-opensans', 'Boat tour gift voucher', ['travel', 'nature'], ['boat tour', 'experience gift', 'gift voucher', 'day out'], {
    kicker: 'Experience gift', head: 'Sea Adventure', sub: 'Two seats on a two-hour wildlife cruise.', brand: 'Blue Fin Boat Trips', price: '2 seats', date: 'Sailings Apr – Oct', labels: { serial: 'No. BF-0310', value: 'Admit' } }),
  vs('cp4k-stub-class', 'k4VoucherStub', 'paper', 'alfa-worksans', 'Cooking class gift voucher', ['food', 'education'], ['cooking class', 'workshop', 'gift voucher', 'experience'], {
    kicker: 'Hands-on class', head: 'Pasta Night', sub: 'One place at any evening cooking class.', brand: 'Forno Nove Kitchen', price: '$65', date: 'Book by phone', labels: { serial: 'No. FN-0057' } }),
  // coupon trios
  ct('cp4k-trio-cafe', 'k4CouponTrio', 'coral', 'fredoka-nunito', 'Café coupons', ['food'], ['cafe', 'coffee coupons', 'discount', 'loyalty'], {
    head: 'Thanks for Visiting!', sub: 'Cut out and bring along on your next visit.', items: ['Free|Pastry with any coffee|Code BAKE1', '2 for 1|Flat whites before 10 am|Code EARLY', '20% off|Your weekend brunch|Code BRUNCH'], place: 'Pebble Café, 5 Pebble Lane', web: 'pebblecafe.example' }),
  ct('cp4k-trio-carwash', 'k4CouponTrio', 'sky', 'oswald-sourcesans', 'Car wash coupons', ['business'], ['car wash', 'auto coupons', 'discount', 'valet'], {
    head: 'Shine for Less', sub: 'One coupon per visit. Valid until 30 June.', items: ['$5 off|Inside & out wash|Code SHINE5', 'Free|Tyre gloss upgrade|Code GLOSS', '15% off|Full detail|Code DETAIL'], phone: '+1 555 0139', place: '22 Shore Road' }),
  ct('cp4k-trio-pizza', 'k4CouponTrio', 'crimson', 'anton-roboto', 'Pizza coupons', ['food', 'bold'], ['pizza', 'takeaway coupons', 'delivery deals', 'discount'], {
    head: 'Pizza Night Deals', sub: 'Mention the code when you order.', items: ['$10 off|Orders over $40|Code TENOFF', 'Free|Garlic bread|Code GARLIC', 'BOGO|Large pizzas Tuesdays|Code TWOSDAY'], phone: '+1 555 0193', web: 'bluedoorpizza.example' }),
  ct('cp4k-trio-salon', 'k4CouponTrio', 'lavender', 'playfair-lato', 'Beauty salon coupons', ['beauty'], ['salon', 'beauty coupons', 'nail salon', 'discount'], {
    head: 'Treat Yourself', sub: 'New and returning clients welcome.', items: ['$10 off|Gel manicure|Code GEL10', 'Free|Brow tint with any wax|Code BROW', '25% off|Your first facial|Code GLOW'], phone: '+1 555 0131' }),
  ct('cp4k-trio-garden', 'k4CouponTrio', 'forest', 'poppins-dmsans', 'Garden centre coupons', ['nature'], ['garden centre', 'plant shop', 'coupons', 'spring offers'], {
    head: 'Spring Garden Savings', sub: 'Valid March to May.', items: ['3 for 2|Bedding plants|Code BLOOM', '$5 off|Compost over $25|Code SOIL5', 'Free|Herb pot with any tree|Code HERB'], place: 'Greenleaf Garden Centre' }),
  ct('cp4k-trio-pets', 'k4CouponTrio', 'mint', 'fredoka-nunito', 'Pet shop coupons', ['lifestyle'], ['pet shop', 'pet grooming', 'coupons', 'pets'], {
    head: 'Treats for Good Pets', sub: 'One per customer.', items: ['Free|Nail trim with a bath|Code NAILS', '$5 off|Your next groom|Code GROOM5', '10% off|Food & treats|Code TREAT'], phone: '+1 555 0124' }),
  // gift certificates (postcard)
  gc('gc4k-ribbon-spa', 'k4VoucherRibbon', 'forest', 'cormorant-vibes', 'Spa gift certificate', ['beauty', 'health', 'elegant'], ['spa', 'gift certificate', 'massage', 'pamper day'], {
    brand: 'Stillwater Spa', kicker: 'A gift for you', head: 'Gift Certificate', sub: 'Redeemable against any treatment or spa day.', price: '$120', web: 'stillwaterspa.example', date: 'Valid 12 months' }),
  gc('gc4k-ribbon-bakery', 'k4VoucherRibbon', 'puja', 'dmserif-dmsans', 'Bakery gift certificate', ['food'], ['bakery', 'cake', 'gift certificate', 'treat'], {
    brand: 'Golden Crumb Bakery', kicker: 'Something sweet', head: 'Gift Certificate', sub: 'For cakes, bread and pastries.', price: '$30', date: 'Valid 6 months' }),
  gc('gc4k-ribbon-salon', 'k4VoucherRibbon', 'blush', 'playfair-lato', 'Salon gift certificate', ['beauty'], ['salon', 'hair salon', 'gift certificate', 'beauty'], {
    brand: 'Ivy Hair Studio', kicker: 'Pamper time', head: 'Gift Certificate', sub: 'Any cut, colour or styling service.', price: '$80', web: 'ivyhair.example' }),
  gc('gc4k-ribbon-restaurant', 'k4VoucherRibbon', 'crimson', 'cinzel-garamond', 'Restaurant gift certificate', ['food', 'elegant'], ['restaurant', 'dinner', 'gift certificate', 'dining'], {
    brand: 'The Lantern Room', kicker: 'Dinner is on us', head: 'Gift Certificate', sub: 'Valid for the chef’s table menu.', price: '$170', date: 'Book ahead' }),
  gc('gc4k-ribbon-florist', 'k4VoucherRibbon', 'mint', 'cormorant-vibes', 'Florist gift certificate', ['nature', 'love'], ['florist', 'flowers', 'gift certificate', 'bouquet'], {
    brand: 'Petal & Stem', kicker: 'Flowers for you', head: 'Gift Certificate', sub: 'A hand-tied bouquet of your choice.', price: '$50', web: 'petalandstem.example' }),
  gc('gc4k-ribbon-yoga', 'k4VoucherRibbon', 'ocean', 'jakarta-jakarta', 'Yoga class gift certificate', ['fitness', 'health'], ['yoga', 'class pass', 'gift certificate', 'wellness'], {
    brand: 'Saltwater Yoga', kicker: 'Breathe easy', head: '5-Class Gift', sub: 'Five classes at any time of day.', price: '5', labels: { fields: 'To|From|Classes' } }),
  gc('gc4k-ribbon-photo', 'k4VoucherRibbon', 'mono', 'dmserif-dmsans', 'Photo session gift certificate', ['business', 'minimal'], ['photographer', 'photo session', 'gift certificate', 'portrait'], {
    brand: 'Lumen & Lens', kicker: 'Moments to keep', head: 'Photo Session', sub: 'A 30-minute mini session with 10 edited photos.', price: '$190' }),
  gc('gc4k-ribbon-carwash', 'k4VoucherRibbon', 'sky', 'oswald-sourcesans', 'Car detailing gift certificate', ['business'], ['car detailing', 'car wash', 'gift certificate', 'auto care'], {
    brand: 'Mirror Finish Detailing', kicker: 'Shine on', head: 'Gift Certificate', sub: 'Good for any wash or detail package.', price: '$60' }),
  // review postcards
  rp('pc4k-review-hotel', 'k4ReviewQR', 'ivory', 'playfair-lato', 'Hotel review postcard', ['travel', 'business'], ['hotel', 'guest review', 'thank you', 'feedback'], {
    head: 'Thank you for staying', sub: 'If you enjoyed your stay, a review would mean the world.', brand: 'Harbour House Hotel', labels: { steps: 'Scan with your phone camera|Pick your star rating|Tell us your favourite moment' } }),
  rp('pc4k-review-shop', 'k4ReviewQR', 'coral', 'fredoka-nunito', 'Small shop review postcard', ['ecommerce', 'business'], ['small shop', 'order thank you', 'customer review', 'packaging insert'], {
    head: 'Thanks for your order!', sub: 'Loved it? A two-minute review helps a tiny shop.', brand: 'Pebble & Pine Goods' }),
  rp('pc4k-review-tour', 'k4ReviewQR', 'ocean', 'montserrat-opensans', 'Tour review postcard', ['travel', 'business'], ['tour operator', 'guest review', 'thank you card', 'feedback'], {
    head: 'Thanks for exploring with us', sub: 'Share your favourite stop with other travellers.', brand: 'Cliff Path Tours' }),
  rp('pc4k-review-vet', 'k4ReviewQR', 'mint', 'jakarta-jakarta', 'Vet clinic review postcard', ['health', 'business'], ['vet', 'pet clinic', 'client review', 'feedback'], {
    head: 'How did we do?', sub: 'Your feedback helps us care for every pet better.', brand: 'Brookside Vets' }),
  rp('pc4k-review-restaurant', 'k4ReviewQR', 'dusk', 'dmserif-dmsans', 'Restaurant review postcard', ['food', 'business'], ['restaurant', 'customer review', 'thank you', 'bill insert'], {
    head: 'Thank you for dining with us', sub: 'A short review helps our team and other diners.', brand: 'The Lantern Room' }),
];
