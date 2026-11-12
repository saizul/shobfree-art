/** W4-B fashion templates (English). Brands, people, numbers and sites are fictional. */
import type { Entry } from '../catalog.ts';
import { def } from './def.ts';

const ig = def('instagram-post'), fb = def('facebook-post'), st = def('story'), pin = def('pinterest-pin');
const sa = def('sale'), bn = def('banner'), fl = def('flyer'), po = def('poster'), cp = def('coupon'), pl = def('price-list');
const T = (...t: string[]) => ['topic:fashion', ...t];

export const W4B_FASHION: Entry[] = [
  ig('ig4b-look-denim', 'b4Lookbook', 'sky', 'grotesk-plex', ['Denim lookbook post', 'ডেনিম লুকবুক পোস্ট'], T('lookbook', 'denim', 'clothing'), 'en', {
    kicker: 'Lookbook 03', head: 'Blue on blue', sub: 'Five ways to wear our washed denim this spring.', cta: 'Shop the looks', web: 'linenlane.example', labels: { looks: 'Looks 01–03', photo: 'fashion-02', photo2: 'fashion-03', photo3: 'fashion-01' },
  }),
  ig('ig4b-look-city', 'b4Lookbook', 'mono', 'bebas-inter', ['City style lookbook post', 'সিটি স্টাইল লুকবুক'], T('lookbook', 'streetwear', 'topic:minimal'), 'en', {
    kicker: 'Autumn / Winter', head: 'Made for the commute', sub: 'Layers that go from platform to office.', cta: 'View collection', web: 'northloop.example', labels: { looks: 'AW26', photo: 'city-15', photo2: 'shoes-01', photo3: 'city-08' },
  }, 'ig-portrait'),
  ig('ig4b-new-handbag', 'b4NewArrival', 'paper', 'playfair-lato', ['New handbag arrival post', 'নতুন হ্যান্ডব্যাগ পোস্ট'], T('new arrival', 'handbag', 'accessories'), 'en', {
    brand: 'Atelier Juno', kicker: 'Just landed', head: 'The Juno tote', sub: 'Vegetable-tanned leather that softens with every year you carry it.', price: '$220', cta: 'Shop the tote', labels: { word: 'NEW', photo: 'fashion-03' },
  }),
  ig('ig4b-countdown-drop', 'b4Countdown', 'mono', 'anton-roboto', ['Fashion drop countdown post', 'ফ্যাশন ড্রপ কাউন্টডাউন'], T('launch', 'streetwear', 'drop'), 'en', {
    kicker: 'Capsule 07', head: 'The heavyweight hoodie drop', date: 'Sunday 8 PM · 300 pieces only', cta: 'Set a reminder', brand: 'Northloop', labels: { days: '5', unit: 'days to go', photo: 'city-11' },
  }),
  ig('ig4b-steps-care', 'b4Steps', 'terracotta', 'dmserif-dmsans', ['Clothing care tips post', 'কাপড়ের যত্নের টিপস'], T('tips', 'clothing care', 'sustainable'), 'en', {
    kicker: 'Wear it longer', head: 'How to care for linen', items: ['Wash cool|30 °C, gentle cycle, like colours', 'Skip the dryer|Hang in the shade to keep the shape', 'Steam, do not press|Linen loves a little texture', 'Store folded|Hangers stretch the shoulders'], brand: 'Linen Lane', web: 'linenlane.example', labels: { photo: 'fashion-01' },
  }),
  ig('ig4b-review-shoes', 'b4Review', 'terracotta', 'dmserif-dmsans', ['Shoe review post', 'জুতার রিভিউ পোস্ট'], T('review', 'shoes', 'testimonial'), 'en', {
    quote: 'Walked 22,000 steps around the city on day one. Not a single blister.', author: 'Jonas K.', role: 'City Walker sneakers, size 43', brand: 'Stride Lab', labels: { photo: 'shoes-01' },
  }, 'ig-portrait'),
  fb('fb4b-perks-tailor', 'b4Perks', 'ivory', 'cinzel-garamond', ['Tailoring services post', 'টেইলারিং সার্ভিস পোস্ট'], T('tailor', 'services', 'topic:elegant'), 'en', {
    kicker: 'Hart & Needle Tailors', head: 'Fit is everything', items: ['Made to measure|Suits from three fittings', 'Alterations|Hems, sleeves, waists', 'Express service|48-hour turnaround', 'Wedding parties|Group fittings on request'], icons: ['lucide:ruler', 'lucide:scissors', 'lucide:clock', 'lucide:users'], brand: 'Hart & Needle', web: 'hartandneedle.example',
  }),
  fb('fb4b-compare-fabric', 'b4Compare', 'paper', 'grotesk-plex', ['Fabric comparison post', 'কাপড় তুলনা পোস্ট'], T('education', 'fabric', 'sustainable'), 'en', {
    kicker: 'Fabric 101', head: 'Linen vs cotton', labels: { left: 'Linen', right: 'Cotton' },
    items: ['Feels|Crisp, gets softer|Soft from day one', 'Best in|Hot, humid days|Every season', 'Water use|Low|High', 'Wrinkles|Yes, proudly|Some'], note: 'Both last for years when washed cool and line dried.', brand: 'Linen Lane',
  }),
  fb('fb4b-callouts-jacket', 'b4Callouts', 'forest', 'grotesk-plex', ['Jacket features post', 'জ্যাকেট ফিচার পোস্ট'], T('features', 'outerwear', 'clothing'), 'en', {
    kicker: 'Field Jacket 2.0', head: 'Ready for any forecast', items: ['Waxed cotton|Shrugs off light rain', 'Six pockets|Two hidden inside', 'Cord collar|Soft against the neck', 'Repair kit|Re-wax in ten minutes'], icons: ['lucide:droplet', 'lucide:package', 'lucide:feather', 'lucide:wrench'], brand: 'Northloop', cta: 'Shop jackets', labels: { photo: 'nature-01' },
  }, 'fb-portrait'),
  fb('fb4b-spot-sneaker', 'b4Spotlight', 'lime', 'bebas-inter', ['Sneaker spotlight post', 'স্নিকার স্পটলাইট পোস্ট'], T('shoes', 'sneakers', 'product'), 'en', {
    brand: 'Stride Lab', kicker: 'Product of the week', head: 'City Walker in ash', sub: 'Recycled knit upper, cloud foam sole and laces made from ocean plastic.', price: '$110', date: 'In stores Friday', web: 'stridelab.example', labels: { photo: 'shoes-01' },
  }),
  st('st4b-shop-tote', 'b4StoryShop', 'terracotta', 'playfair-lato', ['Tote bag shop story', 'টোট ব্যাগ শপ স্টোরি'], T('story', 'handbag', 'accessories'), 'en', {
    brand: 'Atelier Juno', kicker: 'Handmade', head: 'The woven market tote', sub: 'Palm leaf, leather handles, lined inside', price: '$85', cta: 'Tap to shop', labels: { photo: 'fashion-04' },
  }, 'story'),
  st('st4b-vote-heels', 'b4StoryVote', 'blush', 'dmserif-dmsans', ['Shoes this or that story', 'জুতা ভোট স্টোরি'], T('story', 'shoes', 'poll'), 'en', {
    kicker: 'Wedding season', head: 'Velvet or satin?', items: ['Midnight velvet|Block heel, 6 cm', 'Ivory satin|Kitten heel, 4 cm'], brand: 'Atelier Juno', labels: { photo: 'shoes-02', photo2: 'shoes-04' },
  }, 'story'),
  st('st4b-new-coat', 'b4NewArrival', 'stone', 'cormorant-vibes', ['New coat arrival story', 'নতুন কোট স্টোরি'], T('story', 'new arrival', 'outerwear'), 'en', {
    brand: 'Linen Lane', kicker: 'Winter edit', head: 'The wool wrap coat', sub: 'Double-faced wool, no lining needed, made to keep for decades.', price: '$340', cta: 'Swipe up', labels: { word: 'NEW', photo: 'city-08' },
  }, 'story'),
  st('st4b-countdown-sale', 'b4Countdown', 'crimson', 'anton-roboto', ['Sale countdown story', 'সেল কাউন্টডাউন স্টোরি'], T('story', 'sale', 'countdown'), 'en', {
    kicker: 'Members first', head: 'Winter sale starts soon', date: 'Early access Thursday 9 AM', cta: 'Join the list', brand: 'Linen Lane', labels: { days: '1', unit: 'day to go', photo: 'fashion-02' },
  }, 'story'),
  st('st4b-quote-style', 'b4PhotoQuote', 'mono', 'playfair-lato', ['Style quote story', 'স্টাইল উক্তি স্টোরি'], T('story', 'quote', 'topic:motivation'), 'en', {
    kicker: 'Monday mood', quote: 'Dress for the day you want, not the weather you got.', author: 'Atelier Juno', handle: '@atelierjuno.example', labels: { photo: 'city-08' },
  }, 'story'),
  pin('pin4b-list-capsule', 'b4PinList', 'paper', 'dmserif-dmsans', ['Capsule wardrobe pin', 'ক্যাপসুল ওয়ারড্রোব পিন'], T('pinterest', 'capsule wardrobe', 'tips'), 'en', {
    kicker: 'Capsule wardrobe', head: 'Three pieces that do it all', items: ['A navy blazer that works with jeans', 'White sneakers you actually clean', 'One great bag in a neutral colour'], web: 'linenlane.example', labels: { photo1: 'fashion-02', photo2: 'shoes-01', photo3: 'fashion-03' },
  }, 'pinterest'),
  pin('pin4b-steps-pack', 'b4Steps', 'sky', 'jakarta-jakarta', ['Packing tips pin', 'প্যাকিং টিপস পিন'], T('pinterest', 'travel', 'packing', 'topic:travel'), 'en', {
    kicker: 'Carry-on only', head: 'Pack a week in one bag', items: ['Pick one colour story|Everything matches everything', 'Roll, do not fold|Fewer creases, more space', 'Wear the bulky shoes|Pack the flat ones', 'Leave one cube empty|For what you bring home'], brand: 'Northloop', web: 'northloop.example', labels: { photo: 'travel-04' },
  }, 'pinterest'),
  sa('sa4b-tag-shoes', 'b4SaleTag', 'paper', 'alfa-worksans', ['Shoe sale tag post', 'জুতা সেল পোস্ট'], T('sale', 'shoes'), 'en', {
    brand: 'Stride Lab', kicker: 'Second pair', off: '50%', sub: 'off', head: 'Buy one pair, the next is half price', date: 'All styles · this weekend', cta: 'Shop shoes',
  }),
  sa('sa4b-echo-fashion', 'b4SaleEcho', 'mono', 'bebas-inter', ['Fashion sale echo story', 'ফ্যাশন সেল স্টোরি'], T('sale', 'clothing', 'topic:minimal'), 'en', {
    brand: 'Northloop', off: '−50%', kicker: 'End of season', head: 'Final markdowns on outerwear', date: 'Online and in stores', cta: 'Shop now',
  }, 'story'),
  sa('sa4b-receipt-fashion', 'b4SaleReceipt', 'terracotta', 'grotesk-plex', ['Outfit receipt sale post', 'আউটফিট সেল পোস্ট'], T('sale', 'outfit', 'clothing'), 'en', {
    brand: 'Linen Lane', head: 'One outfit, less spend', items: ['Linen shirt|$68|$48', 'Wide trousers|$84|$59', 'Woven belt|$30|$21', 'Canvas tote|$25|$18'], off: '$61', date: 'Summer sale · ends 31 August', labels: { total: 'You save' },
  }, 'fb-portrait'),
  sa('sa4b-sun-fashion', 'b4SaleSun', 'blush', 'dmserif-dmsans', ['Spring fashion sale post', 'বসন্তের ফ্যাশন সেল'], T('sale', 'spring', 'clothing'), 'en', {
    brand: 'Linen Lane', kicker: 'Spring refresh', off: '30% OFF', head: 'Dresses, shirts and everything light', date: '20 March – 5 April', cta: 'Shop spring',
  }, 'fb-portrait'),
  bn('bn4b-trio-shoes', 'b4BannerTrio', 'paper', 'grotesk-plex', ['Shoe collection web banner', 'জুতার কালেকশন ব্যানার'], T('banner', 'shoes', 'web'), 'en', {
    kicker: 'Stride Lab', head: 'Walk into the weekend', off: 'Free returns', cta: 'Shop shoes', items: ['City Walker|$110', 'Evening heel|$140', 'Classic court|$125'], labels: { photo1: 'shoes-01', photo2: 'shoes-02', photo3: 'shoes-04' },
  }, 'web-banner'),
  bn('bn4b-photo-fashion', 'b4BannerPhoto', 'stone', 'cormorant-vibes', ['Fashion cover banner', 'ফ্যাশন কভার ব্যানার'], T('banner', 'clothing', 'topic:elegant'), 'en', {
    brand: 'Atelier Juno', kicker: 'The winter edit', head: 'Quiet luxury, loud comfort', sub: 'Wool, cashmere and leather pieces made to last', cta: 'Explore', labels: { photo: 'city-08' },
  }, 'fb-cover'),
  fl('fl4b-opening-boutique', 'b4FlyerOpening', 'ivory', 'cinzel-garamond', ['Boutique opening flyer', 'বুটিক উদ্বোধন ফ্লায়ার'], T('flyer', 'boutique', 'grand opening'), 'en', {
    kicker: 'Grand opening', head: 'Atelier Juno comes to Market Street', sub: 'Handmade bags, leather goods and a few lovely surprises.', items: ['Champagne and live jazz', 'Free monogramming', '10% off opening day', 'Meet the makers'], icons: ['lucide:wine', 'lucide:pencil', 'lucide:tag', 'lucide:users'], date: 'Friday 12 September', time: '5 – 9 PM', place: '7 Market Street', labels: { day: '12', month: 'Sept', week: 'Friday', photo: 'fashion-03' },
  }, 'a5'),
  fl('fl4b-classes-sewing', 'b4FlyerClasses', 'terracotta', 'dmserif-dmsans', ['Sewing class flyer', 'সেলাই ক্লাস ফ্লায়ার'], T('flyer', 'sewing', 'workshop'), 'en', {
    brand: 'Hart & Needle', kicker: 'Beginners welcome', head: 'Sew your own wardrobe', sub: 'Machines, fabric and patterns provided. Take home what you make.',
    items: ['Tue|7:00 PM|Tote bag in one evening', 'Thu|7:00 PM|Simple skirt, part 1', 'Sat|10:00 AM|Mending and visible repair', 'Sat|2:00 PM|Linen shirt, part 1'], stats: [{ v: '$35', l: 'Drop-in' }, { v: '$120', l: 'Four sessions' }, { v: '$20', l: 'Kids, under 14' }],
    place: '33 Thread Lane', phone: '+1 555 0181', web: 'hartandneedle.example', labels: { photo: 'fashion-01' },
  }, 'a4'),
  po('po4b-frame-fashion', 'b4PosterFrame', 'mono', 'playfair-lato', ['Fashion show poster', 'ফ্যাশন শো পোস্টার'], T('poster', 'fashion show', 'event', 'topic:music'), 'en', {
    brand: 'Linen Lane', kicker: 'Runway evening', head: 'Spring in Linen', sub: 'Our first show: twenty looks, one live string quartet.', date: '28 March, 7 PM', place: 'The Glasshouse', cta: 'RSVP free', labels: { photo: 'city-09' },
  }, 'a3'),
  po('po4b-swiss-sneaker', 'b4PosterSwiss', 'lime', 'grotesk-plex', ['Sneaker launch poster', 'স্নিকার লঞ্চ পোস্টার'], T('poster', 'sneakers', 'topic:bold'), 'en', {
    kicker: 'Runner 01', head: 'Built for city miles', sub: 'Our lightest sneaker yet: recycled knit, cloud foam, 240 grams. Launch run and free laces for the first 100.', date: 'Friday 10 AM', place: 'Stride Lab, Harbour Road', web: 'stridelab.example', brand: 'Stride Lab', labels: { word: 'RUN 01', photo: 'shoes-01' },
  }, 'a3'),
  pl('pl4b-leaders-tailor', 'b4PriceLeaders', 'ivory', 'cinzel-garamond', ['Tailor alterations price list', 'টেইলার প্রাইস লিস্ট'], T('price list', 'tailor', 'alterations'), 'en', {
    brand: 'Hart & Needle Tailors', head: 'Alterations', sub: 'Most jobs ready in five working days.',
    items: ['# Trousers', 'Hem, plain|$15', 'Hem, with cuff|$22', 'Waist in or out|$20', '# Jackets', 'Sleeves shortened|$35', 'Taper body|$45', 'Replace lining|$90', '# Dresses', 'Hem|$25', 'Take in sides|$30', 'Straps adjusted|$12'], phone: '+1 555 0181', web: 'hartandneedle.example', labels: { photo: 'fashion-02' },
  }, 'a4'),
  cp('cp4b-ticket-fashion', 'b4CouponTicket', 'mono', 'bebas-inter', ['Fashion store coupon', 'ফ্যাশন স্টোর কুপন'], T('coupon', 'clothing', 'topic:minimal'), 'en', {
    brand: 'Northloop', off: '$25 OFF', head: 'Any order over $150', date: 'Online and in store · until 31 March', cta: 'NL25',
  }, 'envelope-dl'),
  cp('cp4b-cut-shoes', 'b4CouponCut', 'sky', 'jakarta-jakarta', ['Shoe store coupon', 'জুতার দোকানের কুপন'], T('coupon', 'shoes'), 'en', {
    brand: 'Stride Lab', off: '15%', kicker: 'Off one pair', head: 'Your next pair of everyday sneakers', date: 'Show this coupon in store · valid 60 days', cta: 'STRIDE15',
  }, 'postcard'),
];
