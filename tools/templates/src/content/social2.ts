/**
 * WP10-B: new social & marketing templates (Facebook, Instagram, sale, announcement, quote, story, YouTube,
 * banner, LinkedIn, X, logo). All businesses, people, numbers (0170000…) and sites (*.example) are fictional.
 */
import { def } from './def.ts';

const fb = def('facebook-post');
const ig = def('instagram-post');
const sa = def('sale');
const an = def('announcement');
const qu = def('quote');
const st = def('story');
const yt = def('youtube-thumbnail');
const bn = def('banner');
const li = def('linkedin-banner');
const xh = def('x-header');
const lo = def('logo');

const FACEBOOK2 = [
  fb('fb2-kacchi-menu-bn', 'menuBoard', 'forest', 'galada-hind', ['Biryani house menu', 'কাচ্চি ঘরের মেনু'], ['food', 'restaurant', 'menu'], 'bn', {
    kicker: 'আজকের মেনু', head: 'পুরান ঢাকার কাচ্চি ঘর', items: ['মাটন কাচ্চি|৳৩৮০|সাথে বোরহানি', 'চিকেন রোস্ট|৳২২০', 'জালি কাবাব|৳৯০', 'ফিরনি|৳৬০'], phone: '01700-000123', place: 'লালবাগ, ঢাকা',
  }),
  fb('fb2-cafe-menu', 'menuBoard', 'terracotta', 'dmserif-dmsans', ['Cafe menu board', 'ক্যাফে মেনু'], ['coffee', 'cafe', 'menu'], 'en', {
    kicker: 'Brewed today', head: 'Morning menu', items: ['Flat white|৳260|Double shot, steamed milk', 'Cardamom latte|৳280', 'Butter croissant|৳180', 'Banana bread|৳150'], phone: '01700-000245', place: 'Road 11, Banani',
  }),
  fb('fb2-coaching-why-bn', 'numberedPoints', 'sky', 'anek-montserrat', ['Coaching centre: why us', 'কোচিং: কেন আমরা'], ['education', 'coaching', 'kids'], 'bn', {
    kicker: 'ভর্তি চলছে', head: 'কেন আলোকবর্তিকা কোচিং?', items: ['প্রতি ব্যাচে মাত্র ২০ জন শিক্ষার্থী', 'সাপ্তাহিক পরীক্ষা ও অভিভাবকের কাছে রিপোর্ট', 'অভিজ্ঞ শিক্ষক, সহজ বাংলায় ব্যাখ্যা', 'দুর্বল বিষয়ে বিনা খরচে বাড়তি ক্লাস'], cta: 'আজই আসন নিশ্চিত করুন', phone: '01700-000318',
  }),
  fb('fb2-gym-why', 'numberedPoints', 'lime', 'oswald-sourcesans', ['Gym: reasons to join', 'জিম: যোগ দেওয়ার কারণ'], ['fitness', 'gym', 'health'], 'en', {
    kicker: 'Iron Yard Gym', head: 'Four reasons members stay with us', items: ['Coaches who write your plan with you', 'Open 6 AM to 11 PM, seven days', 'Separate ladies’ hours every evening', 'Free body check every month'], cta: 'First week free', phone: '01700-000412',
  }),
  fb('fb2-flat-sale', 'propertyCard', 'slate', 'jakarta-jakarta', ['Apartment for sale', 'ফ্ল্যাট বিক্রয়'], ['real estate', 'apartment', 'interior'], 'en', {
    kicker: 'For sale', head: 'Bright 3-bed apartment with south balcony', price: '৳1.35 crore', place: 'Sector 7, Uttara, Dhaka', items: ['3 beds', '3 baths', '1,450 sq ft'], phone: '01700-000519', web: 'nirapodhomes.example', labels: { photo: 'interior' },
  }, 'fb-portrait'),
  fb('fb2-rent-bn', 'propertyCard', 'ocean', 'hind-poppins', ['Flat to let', 'টু-লেট ফ্ল্যাট'], ['real estate', 'rent', 'interior'], 'bn', {
    kicker: 'ভাড়া দেওয়া হবে', head: 'পরিবারের জন্য ছিমছাম দুই রুমের ফ্ল্যাট', price: '৳১৮,০০০/মাস', place: 'মিরপুর ১০, ঢাকা', items: ['২ বেড', '২ বাথ', '৯৫০ বর্গফুট'], phone: '01700-000520', labels: { photo: 'interior' },
  }, 'fb-portrait'),
  fb('fb2-tour-coxs', 'postcardTravel', 'ocean', 'poppins-dmsans', ['Beach tour package', 'সমুদ্র ভ্রমণ প্যাকেজ'], ['travel', 'beach', 'tour'], 'en', {
    kicker: 'Greetings from', place: 'Cox’s Bazar · 3 days', head: 'Sea, sand and sunsets — all planned for you', sub: 'AC bus, beach-view hotel, breakfast and a guided Himchari trip.', price: 'from ৳8,900', cta: 'Book a seat', labels: { photo: 'beach' },
  }, 'fb-portrait'),
  fb('fb2-tour-sylhet-bn', 'postcardTravel', 'forest', 'notoserif-hind', ['Tea garden tour', 'চা বাগান ভ্রমণ'], ['travel', 'bangladesh', 'tour'], 'bn', {
    kicker: 'শুভেচ্ছা', place: 'শ্রীমঙ্গল · ২ রাত', head: 'চা বাগানের সবুজে দুই দিনের ছুটি', sub: 'ট্রেন টিকিট, রিসোর্ট, লাউয়াছড়া ঘোরা — সব আমাদের দায়িত্বে।', price: '৳৬,৫০০ থেকে', cta: 'বুকিং দিন', icon: 'lucide:tree-pine', labels: { photo: 'bangladesh' },
  }, 'fb-portrait'),
  fb('fb2-ngo-impact', 'statsHero', 'emerald', 'montserrat-opensans', ['NGO impact post', 'এনজিও সাফল্য'], ['ngo', 'charity', 'bangladesh'], 'en', {
    kicker: 'Our year in numbers', head: 'Clean water reached 42 more villages', sub: 'Thank you to every donor and volunteer who walked with us.', stats: [{ v: '42', l: 'Villages' }, { v: '9.8k', l: 'Families' }, { v: '310', l: 'Tube wells' }], brand: 'Jolkona Trust', web: 'jolkona.example', labels: { photo: 'bangladesh' },
  }),
  fb('fb2-school-result-bn', 'statsHero', 'royal', 'anek-montserrat', ['School results post', 'স্কুলের ফলাফল'], ['education', 'school', 'kids'], 'bn', {
    kicker: 'এসএসসি ২০২৬', head: 'আমাদের শিক্ষার্থীদের অসাধারণ সাফল্য', sub: 'অভিনন্দন সকল শিক্ষার্থী, শিক্ষক ও অভিভাবককে।', stats: [{ v: '৯৮%', l: 'পাসের হার' }, { v: '৬৪', l: 'জিপিএ ৫' }, { v: '১২', l: 'বৃত্তি' }], brand: 'নবারুণ উচ্চ বিদ্যালয়', labels: { photo: 'kids' },
  }),
  fb('fb2-review-salon', 'reviewCard', 'blush', 'playfair-lato', ['Salon customer review', 'পার্লারের রিভিউ'], ['beauty', 'review', 'salon'], 'en', {
    kicker: 'Kind words from Rumana', quote: 'They listened, took their time and the colour still looks fresh after six weeks.', author: 'Rumana Akter', role: 'Regular client since 2024', brand: 'Shimul Beauty Lounge', handle: '@shimul.lounge',
  }),
  fb('fb2-review-food-bn', 'reviewCard', 'coral', 'baloo-hind', ['Home kitchen review', 'হোম কিচেনের রিভিউ'], ['food', 'review', 'home kitchen'], 'bn', {
    kicker: 'গ্রাহকের কথা', quote: 'মায়ের হাতের রান্নার মতো স্বাদ। অফিসে প্রতিদিন দুপুরের খাবার এখান থেকেই নিই।', author: 'তানভীর হাসান', role: 'মতিঝিল', brand: 'মায়ের হেঁশেল', handle: 'fb.com/mayer.heshel.example',
  }),
  fb('fb2-bento-bakery', 'bentoGrid', 'paper', 'dmserif-dmsans', ['Bakery bento post', 'বেকারি পোস্ট'], ['bakery', 'food', 'cake'], 'en', {
    kicker: 'Baked at 5 AM', head: 'Sourdough is back on the shelf', sub: 'Slow-rise loaves, seeded rye and honey buns.', price: '৳320', cta: 'Pre-order', icon: 'lucide:wheat', icons: ['lucide:heart'], labels: { photo: 'bakery' },
  }),
  fb('fb2-bento-tea-bn', 'bentoGrid', 'emerald', 'tiro-noto', ['Tea shop bento', 'চায়ের দোকান'], ['tea', 'shop', 'bangladesh'], 'bn', {
    kicker: 'সরাসরি বাগান থেকে', head: 'সিলেটের প্রথম ফ্লাশ চা এসে গেছে', sub: 'হালকা লিকার, মিষ্টি ঘ্রাণ — ২৫০ গ্রামের প্যাকেট।', price: '৳৪৫০', cta: 'অর্ডার করুন', icon: 'lucide:leaf', icons: ['lucide:star'], labels: { photo: 'tea' },
  }),
  fb('fb2-opening-bn', 'stampCircle', 'puja', 'baloo-hind', ['Grand opening', 'শুভ উদ্বোধন'], ['opening', 'shop', 'event'], 'bn', {
    kicker: 'শুভ উদ্বোধন', head: 'নতুন রূপে আপনার প্রিয় মিষ্টিমুখ', sub: 'উদ্বোধনের দিন প্রতিটি কেনাকাটায় এক বাক্স রসমালাই উপহার।', date: 'শুক্রবার, ১৪ নভেম্বর', place: 'জিন্দাবাজার, সিলেট', note: 'স্থাপিত ১৯৮৪', icon: 'lucide:store', brand: 'মিষ্টিমুখ সুইটস',
  }),
  fb('fb2-carousel-money', 'carouselCover', 'mint', 'jakarta-jakarta', ['Money tips carousel', 'টাকা জমানোর টিপস'], ['finance', 'tips', 'carousel'], 'en', {
    kicker: 'Save this post', note: '7', head: 'Small habits that grow your savings', sub: 'Simple steps for a first salary, no apps needed.', cta: 'Swipe', handle: '@taka.notes',
  }),
];

const INSTAGRAM2 = [
  ig('ig2-fashion-drop', 'photoBand', 'mono', 'bebas-inter', ['Fashion new drop', 'ফ্যাশন নতুন কালেকশন'], ['fashion', 'clothing', 'new'], 'en', {
    kicker: 'Drop 04', head: 'Linen for long summer days', sub: 'Breathable shirts and kurtas in six earthy colours.', price: '৳1,450', cta: 'Shop the drop', place: 'Gulshan 1', labels: { photo: 'fashion' },
  }, 'ig-portrait'),
  ig('ig2-saree-bn', 'photoBand', 'puja', 'galada-hind', ['Saree collection', 'শাড়ির কালেকশন'], ['fashion', 'saree', 'clothing'], 'bn', {
    kicker: 'নতুন কালেকশন', head: 'জামদানির নতুন নকশা', sub: 'সরাসরি তাঁতিদের কাছ থেকে, ক্যাশ অন ডেলিভারি।', price: '৳৬,৮০০', cta: 'ইনবক্স করুন', phone: '01700-000611', labels: { photo: 'fashion' },
  }, 'ig-portrait'),
  ig('ig2-sneaker-spot', 'priceTag', 'coral', 'montserrat-opensans', ['Sneaker spotlight', 'স্নিকার'], ['shoes', 'fashion', 'product'], 'en', {
    kicker: 'Everyday runner', head: 'Light on your feet', items: ['Breathable mesh', 'Cushioned sole', 'Sizes 38–45'], price: '৳3,250', old: '৳4,100', off: '-20%', cta: 'Order now', labels: { photo: 'shoes' },
  }),
  ig('ig2-plant-spot-bn', 'priceTag', 'mint', 'hind-poppins', ['Plant shop product', 'গাছের দোকান'], ['plants', 'shop', 'home'], 'bn', {
    kicker: 'ঘরের সবুজ বন্ধু', head: 'স্নেক প্ল্যান্ট', items: ['কম আলোতেও ভালো থাকে', 'সপ্তাহে একবার পানি', 'সিরামিক টবসহ'], price: '৳৬৫০', old: '৳৮০০', off: '-১৯%', cta: 'অর্ডার করুন', labels: { photo: 'plants' },
  }),
  ig('ig2-glow-before', 'beforeAfter', 'blush', 'cormorant-vibes', ['Skin care before and after', 'ত্বকের যত্ন'], ['beauty', 'salon', 'skin'], 'en', {
    kicker: 'Four weeks, one routine', head: 'Gentle care, visible glow', sub: 'Results after our hydrating facial series.', cta: 'Book a consultation', labels: { photo: 'beauty' },
  }),
  ig('ig2-room-makeover-bn', 'beforeAfter', 'terracotta', 'notoserif-hind', ['Room makeover', 'ঘরের নতুন রূপ'], ['interior', 'design', 'home'], 'bn', {
    kicker: 'ইন্টেরিয়র প্রজেক্ট', head: 'ছোট ঘর, বড় পরিবর্তন', sub: 'মাত্র ১০ দিনে ধানমন্ডির একটি পড়ার ঘর।', cta: 'ফ্রি পরামর্শ নিন', labels: { photo: 'interior', before: 'আগে', after: 'পরে' },
  }),
  ig('ig2-workshop-launch', 'spotlightLaunch', 'midnight', 'grotesk-plex', ['Gadget launch', 'নতুন গ্যাজেট'], ['tech', 'launch', 'product'], 'en', {
    kicker: 'Just landed', head2: 'NEW', head: 'Pocket speaker, 20-hour battery', sub: 'Water-resistant, pairs in one tap.', cta: 'Pre-order today', labels: { photo: 'tech' },
  }),
  ig('ig2-perfume-launch-bn', 'spotlightLaunch', 'royal', 'tiro-cormorant', ['Attar launch', 'আতর'], ['beauty', 'launch', 'product'], 'bn', {
    kicker: 'নতুন সুবাস', head2: 'আতর', head: 'ঊদ ও গোলাপের মিশেল', sub: 'অ্যালকোহলমুক্ত, সারাদিন থাকে।', cta: 'অর্ডার করুন', labels: { photo: 'flowers' },
  }),
  ig('ig2-carousel-design-bn', 'carouselCover', 'lavender', 'baloo-fredoka', ['Design tips carousel', 'ডিজাইন টিপস'], ['design', 'tips', 'carousel'], 'bn', {
    kicker: 'সেভ করে রাখুন', note: '৫', head: 'পোস্ট ডিজাইনের সহজ নিয়ম', sub: 'নতুনদের জন্য রং, ফন্ট আর ফাঁকা জায়গার ব্যবহার।', cta: 'সোয়াইপ করুন', handle: '@design.pathshala',
  }),
  ig('ig2-carousel-cv', 'carouselCover', 'sunshine', 'alfa-worksans', ['CV tips carousel', 'সিভি টিপস'], ['career', 'tips', 'carousel'], 'en', {
    kicker: 'Career notes', note: '6', head: 'CV mistakes fresh graduates make', sub: 'Fix these before you apply anywhere.', cta: 'Swipe', handle: '@first.job.bd',
  }),
  ig('ig2-mega-eid-bn', 'megaNumeral', 'crimson', 'anek-montserrat', ['Eid fashion offer', 'ঈদ অফার'], ['fashion', 'eid', 'offer'], 'bn', {
    kicker: 'ঈদ উৎসব', off: '৪০%', note: 'পর্যন্ত ছাড়', head: 'পাঞ্জাবি ও কুর্তায় ঈদের সেরা দাম', sub: 'সব শাখায় ও অনলাইনে, স্টক থাকা পর্যন্ত।', cta: 'এখনই কিনুন', date: '২০–৩০ মার্চ', web: 'rongdhonu.example', brand: 'রংধনু',
  }),
  ig('ig2-hiring-cafe', 'hiringStack', 'paper', 'anton-roboto', ['Cafe hiring', 'ক্যাফেতে নিয়োগ'], ['hiring', 'job', 'coffee'], 'en', {
    kicker: 'Kettle & Co. is growing', head: 'We are hiring', head2: 'baristas', items: ['Full time', 'Part time', 'No experience needed'], place: 'Dhanmondi 27', time: 'Morning or evening shifts', cta: 'Send your CV to jobs@kettle.example', icon: 'lucide:coffee',
  }),
  ig('ig2-quote-tag', 'quoteNote', 'paper', 'poppins-dmsans', ['Studio note quote', 'স্টুডিও নোট'], ['quote', 'work', 'creative'], 'en', {
    quote: 'Start before you feel *ready*. Ready is a feeling that arrives halfway through.', author: '— Studio wall, note 12', handle: '@makers.desk',
  }),
  ig('ig2-countdown-launch', 'countdownRing', 'dusk', 'poppins-dmsans', ['Launch countdown', 'লঞ্চ কাউন্টডাউন'], ['launch', 'countdown', 'event'], 'en', {
    kicker: 'Mark your calendar', head: 'Our online store opens soon', note: '3', labels: { unit: 'days to go' }, sub: 'Free delivery inside Dhaka for the first week.', cta: 'Turn on notifications',
  }),
  ig('ig2-lineup-music', 'lineupPoster', 'dusk', 'bebas-inter', ['Music night line-up', 'সংগীত সন্ধ্যা'], ['music', 'event', 'concert'], 'en', {
    kicker: 'Rooftop sessions', head: 'Monsoon Music Night', date: 'SAT 19 JULY · 7 PM', items: ['The Paper Boats', 'Nodi & Friends', 'DJ Shonali'], place: 'Skyline Terrace, Banani', cta: 'Tickets ৳500',
  }, 'ig-portrait'),
];

const SALE2 = [
  sa('sa2-mega-flash', 'megaNumeral', 'sunshine', 'bebas-inter', ['Flash sale numeral', 'ফ্ল্যাশ সেল'], ['sale', 'discount', 'fashion'], 'en', {
    kicker: 'Weekend only', off: '70%', note: 'OFF everything', head: 'The big clear-out', cta: 'Shop the sale', date: 'Fri–Sun', web: 'threadline.example', brand: 'Threadline',
  }),
  sa('sa2-mega-grocery-bn', 'megaNumeral', 'mint', 'baloo-hind', ['Grocery discount', 'মুদি দোকানে ছাড়'], ['sale', 'grocery', 'food'], 'bn', {
    kicker: 'সাপ্তাহিক বাজার', off: '২৫%', note: 'ছাড়', head: 'চাল, ডাল, তেলে মাসের সেরা দাম', sub: '১,৫০০ টাকার বেশি কিনলে ফ্রি হোম ডেলিভারি।', cta: 'অর্ডার করুন', date: 'শুধু এই সপ্তাহে', phone: '01700-000703', brand: 'সবুজ বাজার',
  }),
  sa('sa2-coupon-shop', 'couponCard', 'royal', 'poppins-dmsans', ['Coupon code post', 'কুপন কোড'], ['sale', 'coupon', 'ecommerce'], 'en', {
    kicker: 'Online exclusive', head: 'Your first order is on us', off: '15%', note: 'OFF your first order', cta: 'HELLO15', sub: 'Valid on orders above ৳1,000. One use per customer.', date: 'Until 30 June', web: 'kenakata.example',
  }),
  sa('sa2-coupon-food-bn', 'couponCard', 'crimson', 'anek-montserrat', ['Food delivery coupon', 'ফুড ডেলিভারি কুপন'], ['sale', 'coupon', 'food'], 'bn', {
    kicker: 'শুধু অ্যাপে', head: 'আজ রাতের খাবারে বাড়তি ছাড়', off: '৳১৫০', note: 'ছাড়', cta: 'RAAT150', labels: { code: 'কোড দিন' }, sub: '৫০০ টাকার বেশি অর্ডারে, রাত ৮টা থেকে ১১টা।', date: 'আজ রাতেই', web: 'khabo.example',
  }),
  sa('sa2-coupon-books', 'couponCard', 'forest', 'dmserif-dmsans', ['Book shop voucher', 'বইয়ের দোকান ভাউচার'], ['sale', 'books', 'coupon'], 'en', {
    kicker: 'Book week', head: 'Read more, spend less', off: '20%', note: 'OFF all paperbacks', cta: 'READ20', sub: 'In store at Nilkhet and online.', date: '1–7 Feb', web: 'boipara.example',
  }, 'fb-portrait'),
  sa('sa2-price-watch', 'priceTag', 'midnight', 'grotesk-plex', ['Smart watch deal', 'স্মার্ট ঘড়ির অফার'], ['sale', 'tech', 'gadget'], 'en', {
    kicker: 'Deal of the day', head: 'Fitness watch, 10-day battery', items: ['Heart rate & sleep', 'Bangla notifications', '1-year warranty'], price: '৳4,490', old: '৳5,990', off: '-25%', cta: 'Grab it', labels: { photo: 'tech' },
  }),
  sa('sa2-price-honey-bn', 'priceTag', 'sunshine', 'baloo-fredoka', ['Honey offer', 'মধুর অফার'], ['sale', 'food', 'organic'], 'bn', {
    kicker: 'সুন্দরবনের খাঁটি মধু', head: 'চাকের মধু, এক কেজি', items: ['ল্যাব টেস্টেড', 'কাঁচের বয়ামে', 'সারাদেশে ডেলিভারি'], price: '৳৯৫০', old: '৳১,২০০', off: '-২০%', cta: 'অর্ডার করুন', labels: { photo: 'food' },
  }),
  sa('sa2-countdown-bn', 'countdownRing', 'boishakh', 'hind-poppins', ['Sale countdown', 'সেল শেষ হতে বাকি'], ['sale', 'countdown', 'fashion'], 'bn', {
    kicker: 'শেষ সুযোগ', head: 'মেগা সেল শেষ হতে বাকি', note: '২', labels: { unit: 'দিন' }, sub: 'সব পোশাকে ৫০% পর্যন্ত ছাড়।', cta: 'এখনই কিনুন',
  }),
  sa('sa2-bento-furniture', 'bentoGrid', 'terracotta', 'playfair-lato', ['Furniture sale', 'ফার্নিচার সেল'], ['sale', 'furniture', 'interior'], 'en', {
    kicker: 'Season sale', head: 'Solid wood, softer prices', sub: 'Dining sets and shelves made in Bangladesh.', price: '30% off', cta: 'See the range', icon: 'lucide:sofa', icons: ['lucide:percent'], labels: { photo: 'interior' },
  }),
  sa('sa2-story-flash-bn', 'storyFullPhoto', 'crimson', 'anek-montserrat', ['Story flash sale', 'স্টোরি ফ্ল্যাশ সেল'], ['sale', 'story', 'fashion'], 'bn', {
    kicker: 'আজ রাত ১২টা পর্যন্ত', off: '৫০%', note: 'ছাড়', head: 'ফ্ল্যাশ সেল চলছে', sub: 'থ্রি-পিস, কুর্তি আর ওড়নায়।', cta: 'এখনই দেখুন', labels: { photo: 'fashion' },
  }, 'story'),
  sa('sa2-story-countdown', 'storyCountdown', 'lime', 'anton-roboto', ['Story sale countdown', 'স্টোরি সেল কাউন্টডাউন'], ['sale', 'story', 'countdown'], 'en', {
    kicker: 'Midnight sale', head: 'Prices drop in', stats: [{ v: '00', l: 'Days' }, { v: '06', l: 'Hours' }, { v: '45', l: 'Mins' }], sub: 'Up to 60% off headphones, chargers and cases.', date: 'Tonight 12 AM', cta: 'Remind me',
  }, 'story'),
  sa('sa2-photo-sweets-bn', 'photoBand', 'puja', 'baloo-hind', ['Sweet shop offer', 'মিষ্টির দোকানে অফার'], ['sale', 'food', 'sweets'], 'bn', {
    kicker: 'পূজা স্পেশাল', head: 'প্রতি কেজি রসগোল্লায় ৳১০০ ছাড়', sub: 'অর্ডার দিন আগে, নিয়ে যান সময়মতো।', price: '৳৩৫০/কেজি', phone: '01700-000822', cta: 'অর্ডার দিন', labels: { photo: 'food' },
  }),
  sa('sa2-tile-electronics', 'bentoGrid', 'sky', 'montserrat-opensans', ['Electronics week', 'ইলেকট্রনিক্স সপ্তাহ'], ['sale', 'tech', 'electronics'], 'en', {
    kicker: 'Electronics week', head: 'Up to 35% off laptops', sub: 'Free bag and mouse with every laptop.', price: '৳54,900', cta: 'Shop now', icon: 'lucide:laptop', icons: ['lucide:zap'], labels: { photo: 'tech' },
  }, 'fb-portrait'),
  sa('sa2-hollow-shoes', 'megaNumeral', 'midnight', 'anton-roboto', ['Shoe sale numeral', 'জুতার সেল'], ['sale', 'shoes', 'fashion'], 'en', {
    kicker: 'Members only', off: '50%', note: 'on the second pair', head: 'Bring a friend, pay less', sub: 'Mix any two pairs of sandals.', cta: 'Visit the store', date: 'Till Sunday', web: 'stepup.example', brand: 'StepUp',
  }),
];

const ANNOUNCE2 = [
  an('an2-opening-cafe', 'stampCircle', 'paper', 'dmserif-dmsans', ['Cafe now open', 'ক্যাফে চালু'], ['opening', 'coffee', 'cafe'], 'en', {
    kicker: 'Now open', head: 'Corner Cup is open on Road 4', sub: 'Free cookie with every coffee all week.', date: 'From 10 March', place: 'Road 4, Dhanmondi', note: 'Since 2026', icon: 'lucide:coffee', brand: 'Corner Cup',
  }),
  an('an2-clinic-bn', 'stampCircle', 'mint', 'hind-poppins', ['Clinic new branch', 'ক্লিনিকের নতুন শাখা'], ['health', 'clinic', 'opening'], 'bn', {
    kicker: 'নতুন শাখা', head: 'শিশু ও মা স্বাস্থ্যকেন্দ্র এখন খুলনায়', sub: 'প্রতিদিন সকাল ৯টা থেকে রাত ৯টা, অভিজ্ঞ চিকিৎসক।', date: '১ ডিসেম্বর থেকে', place: 'সোনাডাঙা, খুলনা', icon: 'lucide:stethoscope', brand: 'সেবা হেলথ কেয়ার',
  }),
  an('an2-hiring-dev', 'hiringStack', 'midnight', 'grotesk-plex', ['Developer hiring', 'ডেভেলপার নিয়োগ'], ['hiring', 'tech', 'job'], 'en', {
    kicker: 'Careers at Lipi Labs', head: 'Join our', head2: 'team', items: ['Frontend developer', 'QA engineer', 'Product designer'], place: 'Remote or Dhaka office', date: 'Apply by 15 May', cta: 'Apply at lipi.example/jobs', icon: 'lucide:code',
  }, 'fb-portrait'),
  an('an2-hiring-bn', 'hiringStack', 'coral', 'baloo-hind', ['Shop staff hiring', 'দোকানে কর্মী নিয়োগ'], ['hiring', 'job', 'shop'], 'bn', {
    kicker: 'জরুরি নিয়োগ', head: 'কর্মী', head2: 'চাই', items: ['সেলসম্যান', 'ক্যাশিয়ার', 'ডেলিভারি'], place: 'নিউমার্কেট, ঢাকা', time: 'সকাল ১০টা – রাত ৮টা', cta: 'যোগাযোগ: 01700-000915', icon: 'lucide:store',
  }),
  an('an2-points-admission-bn', 'numberedPoints', 'emerald', 'tiro-noto', ['Admission notice', 'ভর্তি বিজ্ঞপ্তি'], ['education', 'admission', 'school'], 'bn', {
    kicker: 'ভর্তি বিজ্ঞপ্তি', head: '২০২৭ শিক্ষাবর্ষে ভর্তির নিয়ম', items: ['ফর্ম বিতরণ ১ থেকে ১৫ ডিসেম্বর', 'ভর্তি পরীক্ষা ২০ ডিসেম্বর সকাল ১০টা', 'ফল প্রকাশ ২৪ ডিসেম্বর', 'জন্ম নিবন্ধনের কপি লাগবে'], cta: 'বিস্তারিত অফিসে', phone: '01700-000977',
  }),
  an('an2-points-policy', 'numberedPoints', 'slate', 'jakarta-jakarta', ['Store policy update', 'নীতিমালা হালনাগাদ'], ['announcement', 'business', 'policy'], 'en', {
    kicker: 'Update', head: 'New delivery and return rules', items: ['Same-day delivery in Dhaka before 2 PM', 'Free returns within 7 days', 'Cash on delivery stays', 'Track orders by SMS'], cta: 'Questions? Call us', phone: '01700-000140',
  }),
  an('an2-countdown-event-bn', 'countdownRing', 'royal', 'mina-noto', ['Event countdown', 'অনুষ্ঠানের কাউন্টডাউন'], ['event', 'countdown', 'education'], 'bn', {
    kicker: 'বিজ্ঞান মেলা', head: 'মেলা শুরু হতে বাকি', note: '৭', labels: { unit: 'দিন' }, sub: '৬০টি স্কুলের প্রকল্প, এক মাঠে।', cta: 'রেজিস্টার করুন',
  }),
  an('an2-stats-gym', 'statsHero', 'lime', 'oswald-sourcesans', ['Gym milestone', 'জিমের মাইলফলক'], ['fitness', 'gym', 'milestone'], 'en', {
    kicker: 'Thank you, members', head: 'Five years of sweat and smiles', sub: 'Celebrate with a free class every Friday this month.', stats: [{ v: '5', l: 'Years' }, { v: '1,200', l: 'Members' }, { v: '18', l: 'Coaches' }], brand: 'Iron Yard Gym', web: 'ironyard.example', labels: { photo: 'fitness' },
  }),
  an('an2-holiday-bn', 'quoteHighlight', 'forest', 'notoserif-hind', ['Holiday closure notice', 'ছুটির নোটিশ'], ['notice', 'holiday', 'shop'], 'bn', {
    kicker: 'বিশেষ নোটিশ', quote: 'ঈদ উপলক্ষে আমাদের সব শাখা *২৮ থেকে ৩১ মার্চ* বন্ধ থাকবে।', author: '১ এপ্রিল থেকে যথারীতি খোলা — কর্তৃপক্ষ',
  }),
  an('an2-photo-branch', 'photoBand', 'ocean', 'poppins-dmsans', ['New branch photo post', 'নতুন শাখা'], ['opening', 'restaurant', 'branch'], 'en', {
    kicker: 'New branch', head: 'Now serving in Chattogram', sub: 'Same recipes, bigger kitchen, rooftop seating.', place: 'GEC Circle', time: '11 AM – 11 PM', cta: 'Reserve a table', labels: { photo: 'food' },
  }),
  an('an2-lineup-seminar-bn', 'lineupPoster', 'sky', 'anek-montserrat', ['Seminar speakers', 'সেমিনারের বক্তা'], ['seminar', 'event', 'career'], 'bn', {
    kicker: 'ক্যারিয়ার সেমিনার', head: 'ফ্রিল্যান্সিংয়ে প্রথম আয়', date: 'শনিবার, ৮ ফেব্রুয়ারি · বিকেল ৩টা', items: ['প্রধান বক্তা: সাদিয়া ইসলাম', 'নাফিস রহমান', 'তাহমিনা চৌধুরী'], place: 'অডিটোরিয়াম, রাজশাহী', cta: 'ফ্রি রেজিস্ট্রেশন',
  }, 'fb-portrait'),
  an('an2-coupon-members', 'couponCard', 'ocean', 'jakarta-jakarta', ['Member reward', 'সদস্য পুরস্কার'], ['announcement', 'loyalty', 'shop'], 'en', {
    kicker: 'Loyalty club', head: 'A thank-you for 1,000 members', off: '৳200', note: 'store credit', cta: 'THANKYOU', sub: 'Use it on any order this month.', date: 'Ends 31 Aug', web: 'greenbasket.example',
  }),
];

const QUOTE2 = [
  qu('qu2-block-tagore-bn', 'quoteBlock', 'paper', 'tiro-noto', ['Tagore line', 'রবীন্দ্র উক্তি'], ['quote', 'tagore', 'poem'], 'bn', {
    quote: 'মেঘ দেখে কেউ করিসনে ভয়, *আড়ালে তার সূর্য হাসে।*', author: 'রবীন্দ্রনাথ ঠাকুর', handle: '@kobita.ghor',
  }),
  qu('qu2-block-work', 'quoteBlock', 'midnight', 'dmserif-dmsans', ['Craft quote', 'কাজের উক্তি'], ['quote', 'work', 'motivation'], 'en', {
    quote: 'Quality is a habit you practise on the *days nobody is watching.*', author: 'Workshop notes', handle: '@makers.desk',
  }),
  qu('qu2-block-mother-bn', 'quoteBlock', 'blush', 'galada-hind', ['Mother quote', 'মায়ের উক্তি'], ['quote', 'mother', 'family'], 'bn', {
    quote: 'পৃথিবীর সব ব্যস্ততা থেমে যায় *মায়ের এক ডাকে।*', author: 'নিজের খাতা থেকে',
  }, 'story'),
  qu('qu2-high-learn', 'quoteHighlight', 'sky', 'poppins-dmsans', ['Learning quote', 'শেখার উক্তি'], ['quote', 'education', 'learning'], 'en', {
    kicker: 'Note to self', quote: 'You don’t have to be great to start, but you have to *start* to be great.', author: 'Classroom wall',
  }),
  qu('qu2-high-patience-bn', 'quoteHighlight', 'emerald', 'tiro-cormorant', ['Patience quote', 'ধৈর্যের উক্তি'], ['quote', 'patience', 'calm'], 'bn', {
    kicker: 'আজকের ভাবনা', quote: 'ধৈর্য মানে অপেক্ষা নয়, *অপেক্ষার সময় ভালো থাকা।*', author: 'সকালের নোট',
  }),
  qu('qu2-high-team', 'quoteHighlight', 'lime', 'grotesk-plex', ['Teamwork quote', 'দলগত কাজ'], ['quote', 'team', 'work'], 'en', {
    kicker: 'Team rule 03', quote: 'Ask early. *Share often.* Finish together.', author: 'Lipi Labs handbook',
  }, 'story'),
  qu('qu2-note-rain-bn', 'quoteNote', 'ocean', 'atma-anek', ['Rain note quote', 'বৃষ্টির নোট'], ['quote', 'rain', 'calm'], 'bn', {
    quote: 'বৃষ্টির দিনে এক কাপ চা আর একটা *পুরোনো গান* — এর চেয়ে বড় বিলাসিতা নেই।', author: '— বর্ষার ডায়েরি',
  }),
  qu('qu2-note-gratitude', 'quoteNote', 'blush', 'fredoka-nunito', ['Gratitude note', 'কৃতজ্ঞতার নোট'], ['quote', 'gratitude', 'kindness'], 'en', {
    quote: 'Write down three good things before bed. Some nights the list is *short*, and that is fine.', author: '— Evening journal',
  }),
  qu('qu2-note-study-bn', 'quoteNote', 'sunshine', 'baloo-hind', ['Study note quote', 'পড়াশোনার নোট'], ['quote', 'study', 'education'], 'bn', {
    quote: 'প্রতিদিন এক পাতা পড়ো — বছর শেষে *তিনশো পঁয়ষট্টি পাতা* তোমার।', author: '— পড়ার টেবিল', handle: '@porashona.daily',
  }, 'story'),
  qu('qu2-block-nazrul-bn', 'quoteBlock', 'crimson', 'notoserif-hind', ['Courage quote', 'সাহসের উক্তি'], ['quote', 'courage', 'bangla'], 'bn', {
    quote: 'ভয়কে জয় করার প্রথম ধাপ — *ভয়টাকে নাম ধরে ডাকা।*', author: 'নিজের খাতা থেকে',
  }),
  qu('qu2-high-business', 'quoteHighlight', 'ivory', 'cinzel-garamond', ['Small business quote', 'ছোট ব্যবসার উক্তি'], ['quote', 'business', 'shop'], 'en', {
    kicker: 'For small shops', quote: 'Your best advert is a customer who *comes back* and brings a friend.', author: 'Shopkeeper’s ledger',
  }),
  qu('qu2-block-reading', 'quoteBlock', 'lavender', 'playfair-lato', ['Reading quote', 'বই পড়ার উক্তি'], ['quote', 'books', 'reading'], 'en', {
    quote: 'A book on the bedside is a *door left open* for tomorrow.', author: 'Book club, issue 7', handle: '@readslowly',
  }),
];

const STORY2 = [
  st('st2-photo-travel', 'storyFullPhoto', 'midnight', 'playfair-lato', ['Travel photo story', 'ভ্রমণ স্টোরি'], ['travel', 'story', 'mountain'], 'en', {
    kicker: 'Bandarban diaries', head: 'Clouds below, tea in hand', sub: 'Our three-day hill route, costs and where to stay.', cta: 'Read the guide', labels: { photo: 'mountain' },
  }),
  st('st2-photo-food-bn', 'storyFullPhoto', 'coral', 'baloo-hind', ['Food photo story', 'খাবারের স্টোরি'], ['food', 'story', 'restaurant'], 'bn', {
    kicker: 'নতুন আইটেম', head: 'ঝাল-মিষ্টি চিকেন রাইস বোল', sub: 'আজ থেকে মেনুতে, প্রথম সপ্তাহে ২০% ছাড়।', off: '২০%', note: 'ছাড়', cta: 'অর্ডার করুন', labels: { photo: 'food' },
  }),
  st('st2-photo-wedding', 'storyFullPhoto', 'ivory', 'cormorant-vibes', ['Wedding photographer story', 'বিয়ের ফটোগ্রাফি'], ['wedding', 'photography', 'story'], 'en', {
    kicker: 'Bookings open 2027', head: 'Wedding stories, told softly', sub: 'Full-day coverage, album and short film.', cta: 'Check dates', labels: { photo: 'wedding' },
  }),
  st('st2-list-packing', 'storyChecklist', 'sky', 'jakarta-jakarta', ['Packing checklist story', 'প্যাকিং চেকলিস্ট'], ['travel', 'checklist', 'story'], 'en', {
    kicker: 'Before you go', head: 'Weekend trip packing list', items: ['Power bank and cables', 'Rain jacket, even in winter', 'Photocopy of your NID', 'Small first-aid pouch', 'Reusable water bottle'], cta: 'Save for later',
  }),
  st('st2-list-eid-bn', 'storyChecklist', 'emerald', 'hind-poppins', ['Eid to-do story', 'ঈদের প্রস্তুতি'], ['eid', 'checklist', 'story'], 'bn', {
    kicker: 'ঈদের প্রস্তুতি', head: 'চাঁদরাতের আগে যা সেরে ফেলবেন', items: ['ফিতরা আদায়', 'নতুন জামা ইস্ত্রি', 'সেমাই ও মিষ্টির বাজার', 'বাড়ির টিকিট নিশ্চিত'], cta: 'শেয়ার করুন',
  }),
  st('st2-list-routine', 'storyChecklist', 'lavender', 'fredoka-nunito', ['Morning routine story', 'সকালের রুটিন'], ['health', 'routine', 'story'], 'en', {
    kicker: 'Morning routine', head: 'Five things before 8 AM', items: ['A glass of water', 'Ten minutes of walking', 'Plan three tasks', 'No phone for 30 minutes', 'A proper breakfast'], cta: 'Try it tomorrow',
  }, 'whatsapp-status'),
  st('st2-count-webinar', 'storyCountdown', 'royal', 'grotesk-plex', ['Webinar countdown story', 'ওয়েবিনার কাউন্টডাউন'], ['webinar', 'countdown', 'story'], 'en', {
    kicker: 'Free webinar', head: 'Selling on social media, the basics', stats: [{ v: '01', l: 'Day' }, { v: '08', l: 'Hours' }, { v: '20', l: 'Mins' }], sub: 'Live on Saturday with Q&A at the end.', date: 'Sat 9 PM', cta: 'Save my seat',
  }),
  st('st2-count-iftar-bn', 'storyCountdown', 'forest', 'anek-montserrat', ['Iftar countdown story', 'ইফতারের সময়'], ['ramadan', 'countdown', 'story'], 'bn', {
    kicker: 'রমজান মোবারক', head: 'আজকের ইফতারের বাকি', stats: [{ v: '০২', l: 'ঘণ্টা' }, { v: '১৫', l: 'মিনিট' }, { v: '৩০', l: 'সেকেন্ড' }], sub: 'ইফতার প্যাকেজ অর্ডার করুন সন্ধ্যা ৫টার আগে।', date: 'ঢাকা: সন্ধ্যা ৬:০৮', cta: 'অর্ডার করুন',
  }),
  st('st2-product-bag', 'storyProduct', 'terracotta', 'dmserif-dmsans', ['Handbag story', 'হ্যান্ডব্যাগ'], ['fashion', 'bag', 'story'], 'en', {
    kicker: 'Handmade in Dhaka', head: 'The everyday jute tote', price: '৳1,250', old: '৳1,600', sub: 'Lined, zipped and strong enough for groceries.', cta: 'Shop now', labels: { photo: 'fashion' },
  }),
  st('st2-product-cake-bn', 'storyProduct', 'candy', 'baloo-fredoka', ['Cake story', 'কেকের স্টোরি'], ['bakery', 'cake', 'story'], 'bn', {
    kicker: 'হোমমেড কেক', head: 'চকলেট ফাজ কেক', price: '৳১,৪০০', sub: 'এক পাউন্ড, অর্ডার দিন একদিন আগে।', cta: 'ইনবক্স করুন', labels: { photo: 'bakery' },
  }),
  st('st2-product-plant', 'storyProduct', 'mint', 'poppins-dmsans', ['Plant story', 'গাছের স্টোরি'], ['plants', 'shop', 'story'], 'en', {
    kicker: 'Plant of the week', head: 'Money plant in a clay pot', price: '৳480', sub: 'Easy care, grows fast near a window.', cta: 'Order on DM', labels: { photo: 'plants' },
  }),
  st('st2-photo-gym-bn', 'storyFullPhoto', 'lime', 'anek-montserrat', ['Gym admission story', 'জিমে ভর্তি'], ['fitness', 'gym', 'story'], 'bn', {
    kicker: 'নতুন বছরের অফার', head: 'আজই শুরু করুন', sub: 'তিন মাসের প্যাকেজে ভর্তি ফি নেই।', off: 'ফ্রি', note: 'ভর্তি', cta: 'যোগাযোগ করুন', labels: { photo: 'fitness' },
  }),
];

const YOUTUBE2 = [
  yt('yt2-burst-food-bn', 'ytBurst', 'crimson', 'baloo-hind', ['Street food thumbnail', 'স্ট্রিট ফুড থাম্বনেইল'], ['youtube', 'food', 'vlog'], 'bn', {
    kicker: 'পর্ব ১২', head: 'পুরান ঢাকার ৫টি সেরা খাবার', head2: '৳৫০০ বাজেটে', labels: { photo: 'food' },
  }),
  yt('yt2-burst-travel', 'ytBurst', 'ocean', 'anton-roboto', ['Travel vlog thumbnail', 'ভ্রমণ ভ্লগ থাম্বনেইল'], ['youtube', 'travel', 'vlog'], 'en', {
    kicker: 'NEW VLOG', head: 'Saint Martin on a student budget', head2: 'Full cost inside', labels: { photo: 'beach' },
  }),
  yt('yt2-burst-fitness', 'ytBurst', 'lime', 'bebas-inter', ['Workout thumbnail', 'ব্যায়ামের থাম্বনেইল'], ['youtube', 'fitness', 'health'], 'en', {
    kicker: 'DAY 1', head: '15 minute home workout', head2: 'No equipment', labels: { photo: 'fitness' },
  }),
  yt('yt2-steps-freelance', 'ytSteps', 'sky', 'montserrat-opensans', ['Freelancing steps thumbnail', 'ফ্রিল্যান্সিং ধাপ'], ['youtube', 'freelancing', 'career'], 'en', {
    head: 'First freelance client in 30 days', items: ['Pick one skill', 'Build 3 samples', 'Pitch every day'], labels: { photo: 'workspace' },
  }),
  yt('yt2-steps-recipe-bn', 'ytSteps', 'sunshine', 'baloo-hind', ['Recipe steps thumbnail', 'রেসিপির ধাপ'], ['youtube', 'recipe', 'food'], 'bn', {
    head: 'হাঁড়িতে দোকানের মতো নান রুটি', items: ['ময়দা মাখুন', 'এক ঘণ্টা রাখুন', 'তাওয়ায় সেঁকুন'], labels: { photo: 'bakery' },
  }),
  yt('yt2-steps-garden', 'ytSteps', 'forest', 'fredoka-nunito', ['Rooftop garden thumbnail', 'ছাদবাগান থাম্বনেইল'], ['youtube', 'plants', 'garden'], 'en', {
    head: 'Rooftop garden from zero', items: ['Soil mix', 'Pots that drain', 'What to plant first'], labels: { photo: 'plants' },
  }),
  yt('yt2-word-budget-bn', 'ytBigWord', 'sunshine', 'anek-montserrat', ['Budget video thumbnail', 'বাজেট থাম্বনেইল'], ['youtube', 'finance', 'budget'], 'bn', {
    head2: 'বাজেট', head: 'মাসে ২০ হাজারে ঢাকায় চলা', sub: 'সত্যিকারের হিসাব', labels: { photo: 'city' },
  }),
  yt('yt2-word-review', 'ytBigWord', 'coral', 'bebas-inter', ['Honest review thumbnail', 'রিভিউ থাম্বনেইল'], ['youtube', 'review', 'tech'], 'en', {
    head2: 'HONEST', head: 'Budget phone review', sub: 'After 60 days of daily use', labels: { photo: 'tech' },
  }),
  yt('yt2-word-study', 'ytBigWord', 'royal', 'anton-roboto', ['Study vlog thumbnail', 'পড়াশোনা ভ্লগ'], ['youtube', 'study', 'education'], 'en', {
    head2: 'FOCUS', head: '10-hour study day', sub: 'Exam week routine', labels: { photo: 'books' },
  }),
  yt('yt2-screen-excel-bn', 'ytScreen', 'mint', 'hind-poppins', ['Spreadsheet tutorial', 'স্প্রেডশিট টিউটোরিয়াল'], ['youtube', 'tutorial', 'office'], 'bn', {
    kicker: 'টিউটোরিয়াল', head: 'স্প্রেডশিটে বেতনের হিসাব', sub: 'শুরু থেকে শেষ, বাংলায়',
  }),
  yt('yt2-screen-code', 'ytScreen', 'midnight', 'grotesk-plex', ['Coding tutorial', 'কোডিং টিউটোরিয়াল'], ['youtube', 'tutorial', 'tech'], 'en', {
    kicker: 'PART 3', head: 'Build a website in one hour', sub: 'HTML and CSS for beginners',
  }),
  yt('yt2-screen-design', 'ytScreen', 'lavender', 'poppins-dmsans', ['Design tutorial', 'ডিজাইন টিউটোরিয়াল'], ['youtube', 'tutorial', 'design'], 'en', {
    kicker: 'BEGINNER', head: 'Design a logo in the browser', sub: 'Free tools, no sign-up',
  }),
];

const BANNER2 = [
  bn('bn2-cut-salon', 'bannerPhotoCut', 'blush', 'playfair-lato', ['Salon web banner', 'পার্লারের ব্যানার'], ['banner', 'beauty', 'salon'], 'en', {
    kicker: 'Shimul Beauty Lounge', head: 'Bridal packages for the season', sub: 'Trial session included with every booking.', items: ['Makeup', 'Hair', 'Mehendi'], icons: ['lucide:sparkles', 'lucide:scissors', 'lucide:flower-2'], cta: 'Book a trial', labels: { photo: 'beauty' },
  }),
  bn('bn2-cut-agency-bn', 'bannerPhotoCut', 'ocean', 'hind-poppins', ['Travel agency banner', 'ট্রাভেল এজেন্সির ব্যানার'], ['banner', 'travel', 'agency'], 'bn', {
    kicker: 'নীলদিগন্ত ট্রাভেলস', head: 'পরিবার নিয়ে নেপাল ভ্রমণ', sub: 'ভিসা, টিকিট আর হোটেল — এক জায়গায়।', items: ['ভিসা', 'টিকিট', 'হোটেল'], icons: ['lucide:badge-check', 'lucide:plane', 'lucide:hotel'], cta: 'প্যাকেজ দেখুন', labels: { photo: 'mountain' },
  }),
  bn('bn2-cut-restaurant', 'bannerPhotoCut', 'terracotta', 'dmserif-dmsans', ['Restaurant cover', 'রেস্টুরেন্ট কভার'], ['banner', 'cover', 'restaurant'], 'en', {
    kicker: 'Open 12 PM – 11 PM', head: 'Clay Oven Kitchen', sub: 'Tandoor, grills and slow-cooked curries.', cta: 'Reserve', labels: { photo: 'food' },
  }, 'fb-cover'),
  bn('bn2-cut-gym-bn', 'bannerPhotoCut', 'lime', 'anek-montserrat', ['Gym page cover', 'জিমের কভার'], ['banner', 'cover', 'fitness'], 'bn', {
    kicker: 'আয়রন ইয়ার্ড জিম', head: 'শক্তি, ধৈর্য, অভ্যাস', sub: 'সকাল ৬টা থেকে রাত ১১টা, সপ্তাহে সাত দিন।', labels: { photo: 'fitness' },
  }, 'fb-cover'),
  bn('bn2-coupon-shop', 'bannerCoupon', 'royal', 'poppins-dmsans', ['Coupon web banner', 'কুপন ব্যানার'], ['banner', 'sale', 'coupon'], 'en', {
    kicker: 'Mid-year sale', head: 'Everything for your home office', sub: 'Desks, chairs and lamps. Ends Sunday.', off: '25%', note: 'OFF sitewide', cta: 'DESK25', date: 'Ends Sunday', icon: 'lucide:lamp-desk',
  }),
  bn('bn2-coupon-food-bn', 'bannerCoupon', 'crimson', 'baloo-hind', ['Food app banner', 'ফুড অ্যাপ ব্যানার'], ['banner', 'food', 'coupon'], 'bn', {
    kicker: 'দুপুরের অফার', head: 'অফিসে লাঞ্চ এখন আরও সাশ্রয়ী', sub: 'দুপুর ১২টা থেকে ৩টা, প্রতিদিন।', off: '৳১০০', note: 'ছাড়', cta: 'LUNCH100', date: 'প্রতিদিন', icon: 'lucide:soup',
  }),
  bn('bn2-event-conference', 'bannerEvent', 'midnight', 'grotesk-plex', ['Tech meetup banner', 'টেক মিটআপ'], ['banner', 'event', 'tech'], 'en', {
    kicker: 'Dhaka Dev Meetup #18', head: 'Shipping faster with small teams', date: '24|AUG', time: 'Saturday · 4 PM', place: 'Innovation Hub, Karwan Bazar', cta: 'Free entry, register',
  }),
  bn('bn2-event-fair-bn', 'bannerEvent', 'puja', 'notoserif-hind', ['Book fair banner', 'বইমেলা ব্যানার'], ['banner', 'event', 'books'], 'bn', {
    kicker: 'জেলা বইমেলা', head: 'দশ দিনের বই উৎসব', date: '১০|ফেব্রুয়ারি', time: 'প্রতিদিন বিকেল ৩টা – রাত ৯টা', place: 'শিল্পকলা মাঠ, বগুড়া', cta: 'সবার জন্য উন্মুক্ত',
  }),
  bn('bn2-event-workshop', 'bannerEvent', 'paper', 'jakarta-jakarta', ['Workshop page cover', 'কর্মশালা কভার'], ['banner', 'cover', 'workshop'], 'en', {
    kicker: 'Weekend workshop', head: 'Product photos with your phone', date: '07|DEC', time: 'Sunday · 10 AM', place: 'Studio Nine, Mirpur', cta: 'Seats ৳1,200',
  }, 'fb-cover'),
  bn('bn2-coupon-courses', 'bannerCoupon', 'sky', 'jakarta-jakarta', ['Online course offer', 'অনলাইন কোর্স অফার'], ['banner', 'education', 'course'], 'en', {
    kicker: 'Learn this winter', head: 'Every course, one price', sub: 'Design, coding and spoken English.', off: '40%', note: 'OFF all courses', cta: 'WINTER40', date: 'Till 31 Dec', icon: 'lucide:graduation-cap',
  }),
];

const LINKEDIN2 = [
  li('li2-type-designer', 'profileType', 'midnight', 'jakarta-jakarta', ['Designer banner, outlined word', 'ডিজাইনার ব্যানার'], ['linkedin', 'designer', 'profile'], 'en', {
    head2: 'DESIGN', head: 'Nusrat Jahan', sub: 'Brand and UI designer for growing Bangladeshi startups', items: ['Branding', 'UI design', 'Figma'],
  }),
  li('li2-type-dev', 'profileType', 'lime', 'grotesk-plex', ['Developer banner, outlined word', 'ডেভেলপার ব্যানার'], ['linkedin', 'developer', 'tech'], 'en', {
    head2: 'BUILD', head: 'Arif Hossain', sub: 'Backend engineer · APIs that stay up', items: ['Go', 'PostgreSQL', 'Cloud'],
  }),
  li('li2-type-teacher-bn', 'profileType', 'forest', 'notoserif-hind', ['Teacher banner (Bangla)', 'শিক্ষকের ব্যানার'], ['linkedin', 'teacher', 'education'], 'bn', {
    head2: 'শিক্ষা', head: 'রাশেদা খানম', sub: 'ইংরেজি শিক্ষক, ১৫ বছরের অভিজ্ঞতা', items: ['স্পোকেন', 'আইইএলটিএস', 'গ্রামার'],
  }),
  li('li2-stats-consult', 'profileStats', 'slate', 'montserrat-opensans', ['Consultant banner with stats', 'কনসালট্যান্ট ব্যানার'], ['linkedin', 'consultant', 'business'], 'en', {
    kicker: 'Supply chain advisor', head: 'Kamal Uddin', sub: 'Helping factories ship on time', stats: [{ v: '12', l: 'Years' }, { v: '60+', l: 'Factories' }, { v: '9', l: 'Countries' }],
  }),
  li('li2-stats-freelancer', 'profileStats', 'sky', 'poppins-dmsans', ['Freelancer banner with stats', 'ফ্রিল্যান্সার ব্যানার'], ['linkedin', 'freelancer', 'profile'], 'en', {
    kicker: 'Freelance video editor', head: 'Sabbir Ahmed', sub: 'Short-form edits for creators', stats: [{ v: '350', l: 'Projects' }, { v: '4.9', l: 'Rating' }, { v: '6', l: 'Years' }],
  }),
  li('li2-stats-ngo-bn', 'profileStats', 'emerald', 'anek-montserrat', ['NGO banner (Bangla)', 'এনজিও ব্যানার'], ['linkedin', 'ngo', 'charity'], 'bn', {
    kicker: 'জলকণা ট্রাস্ট', head: 'নিরাপদ পানি সবার জন্য', sub: 'উপকূলের গ্রামে ২০১৫ সাল থেকে', stats: [{ v: '৪২', l: 'গ্রাম' }, { v: '৩১০', l: 'নলকূপ' }, { v: '১১', l: 'বছর' }],
  }),
  li('li2-mosaic-agency', 'profileMosaic', 'royal', 'jakarta-jakarta', ['Agency banner, mosaic', 'এজেন্সি ব্যানার'], ['linkedin', 'agency', 'marketing'], 'en', {
    kicker: 'Digital agency', head: 'Bright Lane Studio', sub: 'Content and ads for small brands', web: 'brightlane.example', email: 'hi@brightlane.example',
  }),
  li('li2-mosaic-hr', 'profileMosaic', 'coral', 'dmserif-dmsans', ['HR professional banner', 'এইচআর ব্যানার'], ['linkedin', 'hr', 'career'], 'en', {
    kicker: 'People & culture', head: 'Hiring kind, curious people', sub: 'Talent lead at Padma Logistics', web: 'padma.example/careers',
  }),
  li('li2-mosaic-account-bn', 'profileMosaic', 'ocean', 'hind-poppins', ['Accountant banner (Bangla)', 'হিসাবরক্ষকের ব্যানার'], ['linkedin', 'finance', 'accounting'], 'bn', {
    kicker: 'চার্টার্ড অ্যাকাউন্ট্যান্ট', head: 'ছোট ব্যবসার হিসাব সহজ করি', sub: 'ভ্যাট, ট্যাক্স ও মাসিক হিসাব', web: 'hisab.example',
  }),
];

const XHEADER2 = [
  xh('x2-type-podcast', 'profileType', 'dusk', 'bebas-inter', ['Podcast header, outlined word', 'পডকাস্ট হেডার'], ['x', 'podcast', 'audio'], 'en', {
    head2: 'LISTEN', head: 'Late Night Adda', sub: 'Weekly conversations about books and cities', items: ['New episode Fridays', 'Bangla & English'],
  }),
  xh('x2-type-food-bn', 'profileType', 'terracotta', 'baloo-hind', ['Food blogger header', 'ফুড ব্লগার হেডার'], ['x', 'food', 'blog'], 'bn', {
    head2: 'স্বাদ', head: 'ভোজনরসিক', sub: 'জেলায় জেলায় খাবারের খোঁজে', items: ['রিভিউ', 'রেসিপি', 'ভ্লগ'],
  }),
  xh('x2-type-artist', 'profileType', 'lavender', 'cormorant-vibes', ['Illustrator header', 'ইলাস্ট্রেটর হেডার'], ['x', 'art', 'illustration'], 'en', {
    head2: 'DRAW', head: 'Mitu Draws', sub: 'Children’s books and editorial illustration', items: ['Commissions open'],
  }),
  xh('x2-stats-creator', 'profileStats', 'midnight', 'oswald-sourcesans', ['Creator header with stats', 'ক্রিয়েটর হেডার'], ['x', 'creator', 'youtube'], 'en', {
    kicker: 'Tech explained simply', head: 'Gadget Ghor', sub: 'Reviews in plain Bangla', stats: [{ v: '420', l: 'Videos' }, { v: '1.2M', l: 'Viewers' }, { v: '7', l: 'Years' }],
  }),
  xh('x2-stats-news-bn', 'profileStats', 'boishakh', 'notoserif-hind', ['Local news header', 'স্থানীয় সংবাদ হেডার'], ['x', 'news', 'media'], 'bn', {
    kicker: 'স্থানীয় সংবাদ', head: 'আমাদের রংপুর', sub: 'প্রতিদিনের খবর, যাচাই করে', stats: [{ v: '৮', l: 'উপজেলা' }, { v: '২৪/৭', l: 'আপডেট' }, { v: '১০', l: 'বছর' }],
  }),
  xh('x2-mosaic-startup', 'profileMosaic', 'lime', 'grotesk-plex', ['Startup header, mosaic', 'স্টার্টআপ হেডার'], ['x', 'startup', 'tech'], 'en', {
    kicker: 'Now in beta', head: 'Hisab — bookkeeping by voice', sub: 'Say the sale, we write the ledger', web: 'hisab-app.example',
  }),
  xh('x2-mosaic-photo-bn', 'profileMosaic', 'sky', 'mina-noto', ['Photographer header (Bangla)', 'ফটোগ্রাফার হেডার'], ['x', 'photography', 'profile'], 'bn', {
    kicker: 'ফটোগ্রাফার', head: 'নদীর দেশের ছবি', sub: 'নৌকা, ঘাট আর মানুষের গল্প', web: 'nodirchobi.example',
  }),
  xh('x2-mosaic-coach', 'profileMosaic', 'mint', 'poppins-dmsans', ['Career coach header', 'ক্যারিয়ার কোচ হেডার'], ['x', 'coach', 'career'], 'en', {
    kicker: 'Career coach', head: 'Your first job, planned', sub: 'CV reviews and mock interviews', web: 'firstjob.example', email: 'ask@firstjob.example',
  }),
  xh('x2-stats-ngo', 'profileStats', 'ocean', 'jakarta-jakarta', ['Charity header with stats', 'দাতব্য হেডার'], ['x', 'ngo', 'charity'], 'en', {
    kicker: 'Books for every child', head: 'Pathshala Library Project', sub: 'Small libraries in rural schools', stats: [{ v: '85', l: 'Libraries' }, { v: '40k', l: 'Books' }, { v: '6', l: 'Districts' }],
  }),
];

const LOGO2 = [
  lo('lo2-shield-academy', 'logoShield', 'royal', 'cinzel-garamond', ['Academy crest logo', 'একাডেমির লোগো'], ['logo', 'school', 'education'], 'en', {
    head: 'Nobarun Academy', note: 'NA', kicker: 'EST. 1998', sub: 'Learn · Lead · Serve',
  }),
  lo('lo2-shield-club-bn', 'logoShield', 'emerald', 'notoserif-hind', ['Sports club crest', 'ক্রীড়া সংঘের লোগো'], ['logo', 'sports', 'club'], 'bn', {
    head: 'পদ্মা ক্রীড়া সংঘ', note: 'প', kicker: 'স্থাপিত ১৯৭২', sub: 'খেলা · ঐক্য · সম্মান',
  }),
  lo('lo2-shield-security', 'logoShield', 'slate', 'oswald-sourcesans', ['Security firm crest', 'সিকিউরিটি লোগো'], ['logo', 'security', 'business'], 'en', {
    head: 'Shield Guard', note: 'SG', kicker: 'SINCE 2010', sub: 'Safe homes, safe offices',
  }),
  lo('lo2-stack-coffee', 'logoStackedLine', 'terracotta', 'playfair-lato', ['Coffee shop logo', 'কফি শপ লোগো'], ['logo', 'coffee', 'cafe'], 'en', {
    head: 'Corner Cup', sub: 'Coffee & Bakes', note: 'Dhanmondi · 2026', icon: 'lucide:coffee',
  }),
  lo('lo2-stack-tailor-bn', 'logoStackedLine', 'forest', 'galada-hind', ['Tailor shop logo', 'দর্জির দোকানের লোগো'], ['logo', 'fashion', 'tailor'], 'bn', {
    head: 'সুইসুতো', sub: 'নিখুঁত মাপের পোশাক', note: 'স্থাপিত ২০০৫', icon: 'lucide:scissors',
  }),
  lo('lo2-stack-travel', 'logoStackedLine', 'ocean', 'montserrat-opensans', ['Travel agency logo', 'ট্রাভেল এজেন্সি লোগো'], ['logo', 'travel', 'agency'], 'en', {
    head: 'BLUE HORIZON', sub: 'Tours & Visas', note: 'Chattogram', icon: 'lucide:plane',
  }),
  lo('lo2-split-tech', 'logoSplitLetter', 'midnight', 'grotesk-plex', ['Tech studio logo', 'টেক স্টুডিও লোগো'], ['logo', 'tech', 'startup'], 'en', {
    head: 'Kodelab', sub: 'Software studio',
  }),
  lo('lo2-split-salon', 'logoSplitLetter', 'blush', 'dmserif-dmsans', ['Beauty salon logo', 'বিউটি সেলুন লোগো'], ['logo', 'beauty', 'salon'], 'en', {
    head: 'Rosewood', sub: 'Hair & beauty lounge',
  }),
  lo('lo2-split-shop-bn', 'logoSplitLetter', 'sunshine', 'baloo-hind', ['Online shop logo (Bangla)', 'অনলাইন শপের লোগো'], ['logo', 'shop', 'ecommerce'], 'bn', {
    head: 'কেনাকাটা', note: 'কে', sub: 'ঘরে বসে সব কিছু',
  }),
  lo('lo2-seal-honey', 'logoRoundSeal', 'sunshine', 'alfa-worksans', ['Honey brand seal', 'মধুর ব্র্যান্ড সিল'], ['logo', 'food', 'organic'], 'en', {
    head: 'WILD HIVE HONEY', sub: 'PURE · RAW', note: 'EST 2021', icon: 'lucide:flower-2',
  }),
  lo('lo2-seal-farm', 'logoRoundSeal', 'forest', 'cinzel-garamond', ['Organic farm seal', 'অর্গানিক ফার্ম সিল'], ['logo', 'farm', 'organic'], 'en', {
    head: 'GREEN ACRE FARM', sub: 'ORGANIC', note: 'Since 2019', icon: 'lucide:sprout',
  }),
  lo('lo2-seal-bakery-bn', 'logoRoundSeal', 'coral', 'baloo-hind', ['Bakery seal (Bangla)', 'বেকারির সিল'], ['logo', 'bakery', 'food'], 'bn', {
    head: 'মিঠে রুটি বেকারি', sub: 'প্রতিদিন তাজা', note: '২০১৮ থেকে', icon: 'lucide:croissant',
  }),
];

export const SOCIAL2 = [...FACEBOOK2, ...INSTAGRAM2, ...SALE2, ...ANNOUNCE2, ...QUOTE2, ...STORY2, ...YOUTUBE2, ...BANNER2, ...LINKEDIN2, ...XHEADER2, ...LOGO2];
