/** W4-B top-up: more flyers, posters, pins, banners, price lists and posts across commerce & lifestyle topics. All names fictional. */
import type { Entry } from '../catalog.ts';
import { def } from './def.ts';

const fb = def('facebook-post'), pin = def('pinterest-pin');
const bn = def('banner'), fl = def('flyer'), po = def('poster'), pl = def('price-list');

export const W4B_EXTRA: Entry[] = [
  // flyers
  fl('fl4b-opening-bakery', 'b4FlyerOpening', 'coral', 'fredoka-nunito', ['Bakery opening flyer', 'বেকারি উদ্বোধন ফ্লায়ার'], ['topic:food', 'flyer', 'bakery', 'grand opening'], 'en', {
    kicker: 'Fresh out of the oven', head: 'Crumb Club Bakery opens on Mill Lane', sub: 'Sourdough, buns and birthday cakes made from scratch every morning.', items: ['Free cinnamon bun, first 50', 'Kids decorate a cookie', 'Coffee $1 all day', 'Cake orders 10% off'], icons: ['lucide:gift', 'lucide:cookie', 'lucide:coffee', 'lucide:cake-slice'], date: 'Saturday 7 June', time: '7 AM – 3 PM', place: '3 Mill Lane', labels: { day: '07', month: 'June', week: 'Saturday', photo: 'bakery-02' },
  }, 'a5'),
  fl('fl4b-classes-dance', 'b4FlyerClasses', 'dusk', 'poppins-dmsans', ['Dance fitness class flyer', 'ড্যান্স ফিটনেস ফ্লায়ার'], ['topic:fitness', 'flyer', 'dance', 'class'], 'en', {
    brand: 'Pulse Studio', kicker: 'No experience needed', head: 'Dance fitness nights', sub: 'Big playlists, easy steps, one very sweaty hour.',
    items: ['Mon|7:00 PM|Latin cardio', 'Wed|7:00 PM|Pop hits workout', 'Fri|6:30 PM|Throwback party class'], stats: [{ v: '$12', l: 'Drop-in' }, { v: '$40', l: 'Five classes' }],
    place: 'Pulse Studio, 9 Beat Street', phone: '+1 555 0176', web: 'pulsestudio.example', labels: { photo: 'night-03' },
  }, 'a5'),
  fl('fl4b-property-cottage', 'b4FlyerProperty', 'terracotta', 'dmserif-dmsans', ['Cottage for sale flyer', 'কটেজ বিক্রির ফ্লায়ার'], ['topic:real-estate', 'flyer', 'listing', 'cottage'], 'en', {
    kicker: 'For sale', price: '$455,000', head: 'Character cottage near the green', place: '6 Church Row, Old Town', body: 'A charming 1920s cottage with original fireplaces, a modern kitchen and a cosy walled garden. Steps from the village green, cafés and the station.',
    stats: [{ v: '3', l: 'Bedrooms' }, { v: '2', l: 'Bathrooms' }, { v: '1,320', l: 'Square feet' }, { v: '1', l: 'Parking space' }], name: 'Leo Haddad', role: 'Agent, Keystone Realty', phone: '+1 555 0118', email: 'leo@keystone.example', labels: { photo: 'realestate-04', photo2: 'interior-04', photo3: 'interior-06' },
  }, 'a4'),
  fl('fl4b-packages-spa', 'b4FlyerPackages', 'blush', 'cormorant-vibes', ['Spa day packages flyer', 'স্পা প্যাকেজ ফ্লায়ার'], ['topic:beauty', 'flyer', 'spa', 'packages'], 'en', {
    brand: 'Still Water Spa', kicker: 'Spa days', head: 'A day just for you',
    stats: [{ v: '$95', l: 'Unwind|3 hours' }, { v: '$160', l: 'Restore|Half day' }, { v: '$240', l: 'Retreat|Full day' }],
    items: ['Pool and steam room', 'Robe and slippers', 'Herbal tea bar', 'Healthy lunch (Restore+)', 'Massage or facial', 'Relaxation lounge'], note: 'Gift vouchers available. Book 48 hours ahead.', phone: '+1 555 0195', web: 'stillwaterspa.example', labels: { photo: 'flowers-13' },
  }, 'a4'),
  fl('fl4b-opening-market', 'b4FlyerOpening', 'mint', 'alfa-worksans', ['Farmers market flyer', 'কৃষক বাজার ফ্লায়ার'], ['topic:food', 'flyer', 'market', 'local'], 'en', {
    kicker: 'Every Sunday', head: 'Riverside Farmers Market returns', sub: 'Thirty local growers, bakers and makers by the river.', items: ['Seasonal fruit and veg', 'Fresh bread and cheese', 'Live folk music', 'Bring your own bag'], icons: ['lucide:apple', 'lucide:wheat', 'lucide:guitar', 'lucide:shopping-bag'], date: 'From 6 April', time: '8 AM – 1 PM', place: 'Riverside Park', labels: { day: '06', month: 'April', week: 'Sunday', photo: 'produce' },
  }, 'a4'),
  fl('fl4b-classes-swim', 'b4FlyerClasses', 'ocean', 'jakarta-jakarta', ['Swimming lessons flyer', 'সাঁতার শেখার ফ্লায়ার'], ['topic:fitness', 'flyer', 'swimming', 'topic:kids'], 'en', {
    brand: 'Harbour Swim School', kicker: 'Ages 4 to adult', head: 'Learn to swim this summer', sub: 'Small groups in a warm pool with friendly, qualified teachers.',
    items: ['Mon|4:30 PM|Little splashers, 4–6', 'Wed|5:00 PM|Juniors, 7–11', 'Fri|6:30 PM|Adult beginners', 'Sat|9:00 AM|Stroke improvers'], stats: [{ v: '$90', l: 'Eight-week term' }, { v: '$15', l: 'Trial lesson' }],
    place: 'Harbour Leisure Centre', phone: '+1 555 0149', web: 'harbourswim.example', labels: { photo: 'beach-05' },
  }, 'a5'),
  fl('fl4b-packages-photo', 'b4FlyerPackages', 'mono', 'grotesk-plex', ['Product photography packages flyer', 'প্রোডাক্ট ফটোগ্রাফি প্যাকেজ'], ['topic:ecommerce', 'flyer', 'photography', 'services'], 'en', {
    brand: 'Lightbox Studio', kicker: 'For online shops', head: 'Product photos that sell',
    stats: [{ v: '$150', l: 'Starter|10 products' }, { v: '$390', l: 'Shop|30 products' }, { v: '$750', l: 'Catalogue|60 products' }],
    items: ['White background shots', 'Two lifestyle scenes', 'Retouching included', 'Web-ready sizes', 'Five-day turnaround', 'Free reshoot if needed'], note: 'Send products by courier or drop them at the studio.', phone: '+1 555 0163', web: 'lightbox.example', labels: { photo: 'tech-01' },
  }, 'a4'),
  fl('fl4b-property-office', 'b4FlyerProperty', 'midnight', 'grotesk-plex', ['Office space to let flyer', 'অফিস স্পেস ভাড়ার ফ্লায়ার'], ['topic:real-estate', 'flyer', 'commercial', 'office', 'topic:business'], 'en', {
    kicker: 'To let', price: '$4,800 / month', head: 'Bright studio offices by the harbour', place: 'Level 3, 18 Wharf Street', body: 'Open-plan workspace for up to 20 people with two meeting rooms, a kitchen and bike storage. Fibre internet installed, flexible lease from 12 months.',
    stats: [{ v: '2,100', l: 'Square feet' }, { v: '20', l: 'Desks' }, { v: '2', l: 'Meeting rooms' }, { v: '4', l: 'Parking spaces' }], icons: ['lucide:ruler', 'lucide:users', 'lucide:door-open', 'lucide:car'], name: 'Nora Lindqvist', role: 'Commercial, Keystone Realty', phone: '+1 555 0110', email: 'nora@keystone.example', labels: { photo: 'workspace-08', photo2: 'workspace-03', photo3: 'city-03' },
  }, 'a4'),
  // posters
  po('po4b-frame-market', 'b4PosterFrame', 'terracotta', 'dmserif-dmsans', ['Makers market poster', 'মেকার্স মার্কেট পোস্টার'], ['topic:ecommerce', 'poster', 'market', 'handmade'], 'en', {
    brand: 'Riverside Makers', kicker: 'Handmade & local', head: 'The Winter Makers Market', sub: 'Sixty stalls of ceramics, prints, candles and good things to eat.', date: '6–7 December', place: 'Old Grain Hall', cta: 'Free entry', labels: { photo: 'festival-05' },
  }, 'a3'),
  po('po4b-swiss-coffee', 'b4PosterSwiss', 'paper', 'grotesk-plex', ['Coffee tasting poster', 'কফি টেস্টিং পোস্টার'], ['topic:food', 'poster', 'coffee', 'event', 'topic:minimal'], 'en', {
    kicker: 'Cupping night', head: 'Taste coffee like a roaster', sub: 'Six single-origin coffees side by side, with notes on growing, roasting and brewing at home.', date: 'Thursday 20 March', time: '7 – 9 PM', place: 'Crumb Club Roastery', brand: 'Crumb Club', labels: { word: '6 CUPS', photo: 'coffee-11' },
  }, 'a4'),
  po('po4b-seminar-ecom', 'b4PosterSeminar', 'sky', 'jakarta-jakarta', ['E-commerce workshop poster', 'ই-কমার্স ওয়ার্কশপ পোস্টার'], ['topic:ecommerce', 'poster', 'workshop', 'topic:marketing'], 'en', {
    brand: 'Shopfront Academy', kicker: 'Hands-on workshop', head: 'Launch your online shop in a weekend', sub: 'Product photos, pricing, payments and your first marketing plan.',
    items: ['Amara Cole|Shop owner, Linen Lane', 'Jin Park|Product photographer', 'Sofia Reyes|Email marketer', 'Dev Shah|Payments specialist'], date: '24–25 May', time: '10 AM – 4 PM', place: 'Harbour Business Centre', cta: 'Book a seat', price: '$120 incl. lunch',
  }, 'a3'),
  po('po4b-frame-yoga', 'b4PosterFrame', 'mint', 'cormorant-vibes', ['Yoga retreat poster', 'যোগা রিট্রিট পোস্টার'], ['topic:fitness', 'poster', 'yoga', 'retreat', 'topic:nature'], 'en', {
    brand: 'Still Water Yoga', kicker: 'Weekend retreat', head: 'Breathe by the Lake', sub: 'Two nights of gentle yoga, forest walks and home-cooked food.', date: '16–18 May', place: 'Lakeside Lodge', cta: 'Reserve a place', labels: { photo: 'mountain-07' },
  }, 'a4'),
  po('po4b-swiss-fashion', 'b4PosterSwiss', 'blush', 'dmserif-dmsans', ['Fashion swap poster', 'ফ্যাশন সোয়াপ পোস্টার'], ['topic:fashion', 'poster', 'swap', 'sustainable'], 'en', {
    kicker: 'Clothes swap', head: 'Bring five, take five', sub: 'Refresh your wardrobe for free. Bring up to five clean pieces you no longer wear and leave with something new to you.', date: 'Sunday 2 March', time: '11 AM – 3 PM', place: '40 Thread Street', brand: 'Linen Lane', labels: { word: 'SWAP', photo: 'fashion-02' },
  }, 'a3'),
  po('po4b-frame-openhouse', 'b4PosterFrame', 'slate', 'jakarta-jakarta', ['Open house poster', 'ওপেন হাউস পোস্টার'], ['topic:real-estate', 'poster', 'open house'], 'en', {
    brand: 'Keystone Realty', kicker: 'Open house', head: '14 Maple Grove', sub: 'Four bedrooms, a big garden and a five-minute walk to the river.', date: 'Sunday 1 – 4 PM', place: 'Riverside', cta: 'No booking needed', labels: { photo: 'realestate-06' },
  }, 'a4'),
  // pinterest
  pin('pin4b-recipe-salad', 'b4PinRecipe', 'mint', 'poppins-dmsans', ['Salad recipe pin', 'সালাদ রেসিপি পিন'], ['topic:food', 'pinterest', 'recipe', 'healthy'], 'en', {
    kicker: 'Lunchbox hero', head: 'Crunchy rainbow salad', stats: [{ v: '15 min', l: 'Prep' }, { v: '0 min', l: 'Cook' }, { v: '2', l: 'Servings' }],
    items: ['2 cups shredded cabbage', '1 carrot, grated', '1 pepper, sliced', 'Handful of herbs', '2 tbsp peanut dressing'], labels: { photo: 'food-21', list1: 'You need', list2: 'Method', steps: 'Slice and grate the vegetables|Toss with the herbs|Dress just before eating|Top with toasted seeds' }, web: 'sundaypantry.example',
  }, 'pinterest'),
  pin('pin4b-photoquote-travel', 'b4PhotoQuote', 'ocean', 'playfair-lato', ['Travel quote pin', 'ভ্রমণ উক্তি পিন'], ['topic:travel', 'pinterest', 'quote', 'topic:motivation'], 'en', {
    kicker: 'Wanderlust', quote: 'Collect moments, not things. Then go collect a few more.', author: 'Wayfarer Trips', handle: 'wayfarer.example', labels: { photo: 'mountain-12' },
  }, 'pinterest'),
  pin('pin4b-dest-coast', 'b4Destination', 'ocean', 'bebas-inter', ['Coast destination pin', 'উপকূল গন্তব্য পিন'], ['topic:travel', 'pinterest', 'destination', 'beach'], 'en', {
    brand: 'Wayfarer Trips', kicker: 'Hidden coves · 5 nights', head: 'Cliffs, coves and calm water', price: '$740', off: 'per person', cta: 'Save the trip', labels: { place: 'Coast', photo: 'beach-02' },
  }, 'pinterest'),
  pin('pin4b-shades-nails', 'b4Shades', 'candy', 'poppins-dmsans', ['Nail colours pin', 'নেইল কালার পিন'], ['topic:beauty', 'pinterest', 'nails', 'colours'], 'en', {
    brand: 'Velour Lab', kicker: 'Autumn nails', head: 'Six shades for cosy season', sub: 'Chip-resistant, vegan, dries in 60 seconds.', price: '$9', cta: 'Shop nails', items: ['Cocoa|#6b4032', 'Rust|#b4532a', 'Plum|#5d2a4a', 'Olive|#6b6b2e', 'Oat|#d9c3a5', 'Ink|#22264b'], labels: { product: 'bottle' },
  }, 'pinterest'),
  pin('pin4b-listing-home', 'b4Listing', 'ivory', 'dmserif-dmsans', ['House listing pin', 'বাড়ির লিস্টিং পিন'], ['topic:real-estate', 'pinterest', 'listing'], 'en', {
    kicker: 'Dream home alert', brand: 'Keystone Realty', price: '$540,000', head: 'Porch, garden and a reading nook', place: '27 Cedar Lane, Hillcrest', stats: [{ v: '3', l: 'Beds' }, { v: '2', l: 'Baths' }, { v: '1,780', l: 'Sq ft' }, { v: '1', l: 'Garage' }], name: 'Nora Lindqvist', role: 'Keystone Realty', phone: '+1 555 0110', labels: { photo: 'realestate-01' },
  }, 'pinterest'),
  // banners
  bn('bn4b-trio-beauty', 'b4BannerTrio', 'blush', 'playfair-lato', ['Skincare products web banner', 'স্কিনকেয়ার ব্যানার'], ['topic:beauty', 'banner', 'skincare', 'web'], 'en', {
    kicker: 'Dewpoint', head: 'Your three-step glow', off: 'Bundle and save 20%', cta: 'Shop the set', items: ['Cleanser|$16', 'Serum|$29', 'SPF 50|$22'], labels: { photo1: 'beauty-04', photo2: 'flowers-13', photo3: 'beauty-02' },
  }, 'web-banner'),
  bn('bn4b-bold-food', 'b4BannerBold', 'crimson', 'anton-roboto', ['Pizza deal cover banner', 'পিৎজা ডিল কভার'], ['topic:food', 'banner', 'pizza', 'deal'], 'en', {
    kicker: 'Tuesday only', off: '2 FOR 1', head: 'Every large pizza, all day', sub: 'Dine in, collect or delivered', cta: 'Order now', brand: 'Forno Nove', web: 'fornonove.example',
  }, 'fb-cover'),
  bn('bn4b-photo-fitness', 'b4BannerPhoto', 'lime', 'oswald-sourcesans', ['Gym web banner', 'জিম ওয়েব ব্যানার'], ['topic:fitness', 'banner', 'gym', 'web'], 'en', {
    brand: 'Iron Harbor Gym', kicker: 'Open 24/7', head: 'Stronger starts today', sub: 'Free intro session with every membership', cta: 'Join now', off: '$0', labels: { photo: 'fitness-02', badge: 'Join fee' },
  }, 'web-banner'),
  // price lists
  pl('pl4b-board-juice', 'b4PriceBoard', 'mint', 'fredoka-nunito', ['Juice bar price board', 'জুস বার প্রাইস বোর্ড'], ['topic:food', 'price list', 'juice', 'drinks'], 'en', {
    brand: 'Squeeze Bar', head: 'Cold pressed', sub: 'Every bottle 350 ml, pressed this morning', items: ['Sunshine|$5|Orange, mango, passion fruit', 'Green Reset|$6|Kale, apple, cucumber, lime', 'Beet It|$6|Beetroot, carrot, ginger', 'Berry Kick|$5.50|Strawberry, apple, mint', 'Ginger shot|$3'], note: 'Bring back 5 bottles, get one free',
  }, 'a4'),
  pl('pl4b-leaders-spa', 'b4PriceLeaders', 'lavender', 'cormorant-vibes', ['Spa treatment price list', 'স্পা ট্রিটমেন্ট প্রাইস'], ['topic:beauty', 'price list', 'spa'], 'en', {
    brand: 'Still Water Spa', head: 'Spa menu', sub: 'Arrive 15 minutes early to enjoy the lounge.',
    items: ['# Massage', 'Swedish, 60 min|$80', 'Deep tissue, 60 min|$90', 'Hot stone, 75 min|$110', '# Face', 'Hydrating facial|$70', '# Rituals', 'Body scrub and wrap|$95', 'Couples ritual|$190|90 minutes'], phone: '+1 555 0195', web: 'stillwaterspa.example', labels: { photo: 'flowers-04' },
  }, 'fb-post'),
  pl('pl4b-tiers-travel', 'b4PriceTiers', 'ocean', 'jakarta-jakarta', ['Travel club membership pricing', 'ট্রাভেল ক্লাব প্রাইসিং'], ['topic:travel', 'price list', 'membership', 'subscription'], 'en', {
    kicker: 'Wayfarer Club', head: 'Travel more, pay less', sub: 'Member prices on flights, hotels and tours.',
    stats: [{ v: '$0', l: 'Explorer' }, { v: '$8', l: 'Voyager' }, { v: '$19', l: 'Globetrotter' }], labels: { per: '/month', badge: 'Best value' },
    items: ['Fare alerts|1|1|1', 'Member hotel rates|0|1|1', 'Free date change|0|1|1', 'Lounge passes|0|0|1', 'Priority support|0|0|1'], note: 'Cancel anytime', web: 'wayfarer.example',
  }, 'a4'),
  // facebook posts
  fb('fb4b-shades-candles', 'b4Shades', 'paper', 'dmserif-dmsans', ['Candle scents post', 'মোমবাতির সুগন্ধ পোস্ট'], ['topic:ecommerce', 'candles', 'home', 'topic:lifestyle'], 'en', {
    brand: 'Wickwood Candles', kicker: 'Winter scents', head: 'Five moods for long nights', sub: 'Soy wax, cotton wicks, 45 hours of burn time.', price: '$24', cta: 'Pick a scent', items: ['Cedar|#7a5b3a', 'Fig|#6f4a63', 'Sea salt|#8fb3bf', 'Amber|#c98a3a', 'Moss|#5f7449'], labels: { product: 'jar' },
  }),
  fb('fb4b-workout-run', 'b4Workout', 'ocean', 'oswald-sourcesans', ['Running intervals post', 'রানিং ইন্টারভাল পোস্ট'], ['topic:fitness', 'running', 'workout'], 'en', {
    kicker: 'Run club session', head: 'Track Tuesday', items: ['Easy warm-up|10 min', '400 m fast|× 6|90s rest', '200 m strides|× 4|60s rest', 'Cool-down jog|10 min'], note: 'Meet at the track gate, 6:30 PM.', brand: 'Harbour Run Club', labels: { photo: 'fitness-07' },
  }, 'fb-portrait'),
  fb('fb4b-callouts-coffee', 'b4Callouts', 'terracotta', 'dmserif-dmsans', ['Coffee beans tasting notes post', 'কফির টেস্টিং নোট পোস্ট'], ['topic:food', 'coffee', 'product', 'topic:ecommerce'], 'en', {
    kicker: 'Single origin', head: 'Highland Washed, 250 g', items: ['Chocolate|Rich, round body', 'Red berries|Bright and juicy', 'Brown sugar|Long sweet finish', 'Medium roast|Great for filter'], icons: ['lucide:cookie', 'lucide:cherry', 'lucide:candy', 'lucide:flame'], brand: 'Crumb Club Roastery', cta: 'Shop beans', labels: { photo: 'coffee-12' },
  }),
  fb('fb4b-itin-food', 'b4Itinerary', 'coral', 'alfa-worksans', ['Food tour itinerary post', 'ফুড ট্যুর পোস্ট'], ['topic:food', 'topic:travel', 'food tour', 'itinerary'], 'en', {
    kicker: 'Saturday food walk', head: 'Five stops, one happy stomach', items: ['10:00|Market breakfast|Pastries and coffee', '11:00|Cheese cave tasting|Three local cheeses', '12:30|Street food alley|Dumplings and bao', '14:00|Gelato finale|Two scoops each'], price: '$65', cta: 'Book the walk', labels: { photo: 'food-19' },
  }, 'fb-portrait'),
  fb('fb4b-review-movers', 'b4Review', 'sunshine', 'alfa-worksans', ['Moving company review post', 'মুভিং কোম্পানি রিভিউ'], ['topic:real-estate', 'review', 'moving', 'testimonial'], 'en', {
    quote: 'Three flights of stairs, one piano and zero scratches. Easy Move made moving day feel easy.', author: 'Hannah & Raj', role: 'Moved from Old Town to Hillcrest', brand: 'Easy Move Co.', labels: { photo: 'rooms' },
  }),
];
