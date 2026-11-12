/**
 * WP13-B: Business & marketing templates (taxonomy group `marketing`). All copy is original; people, businesses,
 * phone numbers (0170000…), e-mails and sites (*.example) are fictional. Prices are illustrative.
 */
import type { Entry } from '../catalog.ts';
import { def } from './def.ts';
import { CARD3, LOGO3 } from './marketing3brand.ts';
import { FLYER3, POSTER3 } from './marketing3print.ts';
import { ANNOUNCE3, BANNER3, SALE3 } from './marketing3promo.ts';
import { BROCHURE3, EMAIL3, INFO3, ROLLUP3 } from './marketing3wide.ts';
import { COUPON3, INVOICE3, LETTERHEAD3 } from './marketing3docs.ts';

const mn = def('menu');
const pl = def('price-list');

/* ---------------- menus ---------------- */
export const MENU3: Entry[] = [
  mn('mn3-leaders-kacchi-bn', 'm3MenuLeaders', 'terracotta', 'notoserif-hind', ['Kacchi house menu', 'কাচ্চি ঘরের মেনু'], ['menu', 'restaurant', 'biryani', 'bangla'], 'bn', {
    kicker: 'পারিবারিক রেস্তোরাঁ · স্থাপিত ২০০৯', head: 'ঢাকাই দস্তরখান', sub: 'সরিষার তেল, খাঁটি ঘি আর ধৈর্যের রান্না',
    items: ['#কাচ্চি ও বিরিয়ানি', 'খাসির কাচ্চি (ফুল)|৳৪৮০|আলু, ডিম ও বোরহানি সহ', 'খাসির কাচ্চি (হাফ)|৳২৮০', 'মোরগ পোলাও|৳৩২০|দেশি মুরগির রোস্ট', 'বিফ তেহারি|৳২২০', '#কাবাব', 'শামি কাবাব (২ পিস)|৳১২০', 'চিকেন রেশমি কাবাব|৳২৬০', 'বটি কাবাব|৳৩০০|কয়লার আঁচে', '#ভর্তা-ভাত', 'সাদা ভাত ও ৫ পদ ভর্তা|৳১৮০', 'ইলিশ দোপেয়াজা|৳৩৮০|মৌসুমে', 'ছোট মাছের চচ্চড়ি|৳১৬০', '#পানীয় ও মিষ্টি', 'বোরহানি|৳৬০', 'ফিরনি (মাটির বাটি)|৳৭০', 'জর্দা|৳৮০'],
    icons: ['lucide:soup', 'lucide:flame', 'lucide:fish', 'lucide:cup-soda'], time: 'দুপুর ১২টা – রাত ১১টা', phone: '০১৭০০-০০০০০০', place: 'লালবাগ রোড, ঢাকা', web: 'dostorkhan.example',
  }, 'a4'),
  mn('mn3-leaders-bistro', 'm3MenuLeaders', 'ivory', 'playfair-lato', ['Bistro dinner menu', 'বিস্ট্রো ডিনার মেনু'], ['menu', 'restaurant', 'bistro', 'dinner'], 'en', {
    kicker: 'Dinner · Tuesday to Sunday', head: 'Olive & Thyme', sub: 'Seasonal plates, made from scratch every evening',
    items: ['#Starters', 'Roasted tomato soup|৳380|Basil oil, garlic croutons', 'Crispy calamari|৳620|Lemon aioli', 'Burrata salad|৳790|Peach, mint, toasted seeds', '#Pasta', 'Tagliatelle ragù|৳890|Slow-cooked beef, parmesan', 'Pesto gnocchi|৳760', 'Prawn linguine|৳1,050|Chilli, garlic, white wine', '#Mains', 'Herb roast chicken|৳980|Charred greens, jus', 'Pan-seared bhetki|৳1,150|Lemon butter, capers', 'Mushroom risotto|৳820', '#Desserts', 'Dark chocolate tart|৳450', 'Lemon posset|৳390|Shortbread crumb'],
    time: 'Open 6 PM – 11 PM', phone: '+880 1700 000000', place: 'Road 11, Banani', web: 'olivethyme.example',
  }, 'a4'),
  mn('mn3-leaders-chinese-bn', 'm3MenuLeaders', 'crimson', 'anek-montserrat', ['Chinese and Thai menu', 'চায়নিজ ও থাই মেনু'], ['menu', 'restaurant', 'chinese', 'thai'], 'bn', {
    kicker: 'চায়নিজ · থাই · ইন্ডিয়ান', head: 'লাল লণ্ঠন রেস্তোরাঁ', sub: 'জন্মদিন ও অফিস পার্টির অর্ডার নেওয়া হয়',
    items: ['#স্যুপ', 'থাই স্যুপ (৪ জন)|৳৪২০', 'চিকেন কর্ন স্যুপ|৳৩৮০', 'ভেজিটেবল স্যুপ|৳৩০০', '#রাইস ও নুডলস', 'স্পেশাল ফ্রাইড রাইস|৳৩৬০', 'চিকেন চাওমিন|৳৩৪০', 'থাই ফ্রাইড রাইস|৳৩৮০|চিংড়ি সহ', '#চিকেন ও বিফ', 'চিকেন ফ্রাই (৪ পিস)|৳৩৬০', 'বিফ চিলি অনিয়ন|৳৪৮০', 'চিকেন কাজু নাট সালাদ|৳৪২০', '#সি-ফুড', 'প্রন টেম্পুরা|৳৫৬০', 'ফিশ অ্যান্ড চিপস|৳৪৬০'],
    time: 'প্রতিদিন দুপুর ১২টা – রাত ১০:৩০', phone: '০১৭০০-০০০০০০', place: 'জিন্দাবাজার, সিলেট',
  }, 'a4'),
  mn('mn3-leaders-breakfast', 'm3MenuLeaders', 'sunshine', 'baloo-fredoka', ['Breakfast menu (Bangla + English)', 'নাস্তার মেনু (বাংলা + ইংরেজি)'], ['menu', 'breakfast', 'cafe', 'bilingual'], 'both', {
    kicker: 'Breakfast all day · সারা দিন নাস্তা', head: 'Sokal Kitchen', sub: 'পরোটা, ডিম আর ধোঁয়া ওঠা চা · Parathas, eggs and hot tea',
    items: ['#Paratha · পরোটা', 'Plain paratha · সাদা পরোটা|৳১৫', 'Egg paratha · ডিম পরোটা|৳৪৫', 'Keema paratha · কিমা পরোটা|৳৯০', '#Eggs · ডিম', 'Omelette · ওমলেট|৳৪০', 'Egg bhuna · ডিম ভুনা|৳৬০', '#Sides · সাথে', 'Mixed vegetable · সবজি|৳৪০', 'Dal fry · ডাল ভাজি|৳৩৫', 'Beef nehari · গরুর নেহারি|৳১৮০', '#Drinks · পানীয়', 'Milk tea · দুধ চা|৳২০', 'Lassi · লাচ্ছি|৳৮০'],
    time: '7 AM – 12 PM · সকাল ৭টা – দুপুর ১২টা', phone: '০১৭০০-০০০০০০', place: 'Mirpur 2, Dhaka',
  }, 'a4'),
  mn('mn3-chalk-fuchka-bn', 'm3MenuChalk', 'lime', 'galada-hind', ['Fuchka stall menu', 'ফুচকা স্টলের মেনু'], ['menu', 'street-food', 'fuchka', 'bangla'], 'bn', {
    kicker: 'ঝাল-টক-মিষ্টি', head: 'মামার ফুচকা', items: ['#ফুচকা', 'সাধারণ ফুচকা (১২ পিস)|৳৬০', 'দই ফুচকা (৮ পিস)|৳৯০|মিষ্টি দই ও ঝুরিভাজা', 'চিজ ফুচকা|৳১২০', '#চটপটি', 'চটপটি (প্লেট)|৳৬০', 'ডিম চটপটি|৳৮০', '#অন্যান্য', 'ভেলপুরি|৳৫০', 'দই বড়া|৳৭০', 'লেবুর শরবত|৳৩০'],
    cta: 'পার্সেল দেওয়া হয়', phone: '০১৭০০-০০০০০০', time: 'বিকাল ৪টা – রাত ১০টা',
  }, 'dl'),
  mn('mn3-chalk-burger', 'm3MenuChalk', 'midnight', 'bebas-inter', ['Burger joint menu card', 'বার্গার শপের মেনু কার্ড'], ['menu', 'burger', 'fast food', 'restaurant'], 'en', {
    kicker: 'Grilled to order', head: 'Smash Lab', items: ['#Burgers', 'Classic smash|৳390|Double patty, cheese, pickles', 'Naga fire|৳450|Ghost-pepper mayo', 'Mushroom swiss|৳470', 'Crispy chicken|৳360', '#Sides', 'Fries|৳150', 'Loaded fries|৳260|Cheese sauce, jalapeño', 'Onion rings|৳180', '#Shakes', 'Vanilla|৳220', 'Oreo crumble|৳260'],
    cta: 'Order online', phone: '+880 1700 000000', time: 'Noon – 1 AM',
  }, 'dl'),
  mn('mn3-chalk-tea-bn', 'm3MenuChalk', 'forest', 'tiro-noto', ['Tea stall menu', 'চায়ের দোকানের মেনু'], ['menu', 'tea', 'cafe', 'bangla'], 'bn', {
    kicker: 'সন্ধ্যার আড্ডা', head: 'টং চা ঘর', items: ['#চা', 'দুধ চা|৳১৫', 'রং চা|৳১০', 'মালাই চা|৳৩০|ঘন দুধের সর', 'মশলা চা|৳২৫|আদা, এলাচ, দারচিনি', 'তেঁতুল চা|৳২০', '#সাথে কিছু', 'সিঙ্গারা|৳১০', 'পুরি|৳১০', 'বিস্কুট (প্লেট)|৳২০', 'ডিম সেদ্ধ|৳২০'],
    cta: 'সাতকড়ার চা — শুধু শীতে', phone: '০১৭০০-০০০০০০', time: 'বিকাল ৩টা – রাত ১১টা',
  }, 'dl'),
  mn('mn3-chalk-juice', 'm3MenuChalk', 'emerald', 'fredoka-nunito', ['Juice bar menu card', 'জুস বারের মেনু কার্ড'], ['menu', 'juice', 'drinks', 'healthy'], 'en', {
    kicker: 'Cold-pressed daily', head: 'Fresh Press', items: ['#Juices', 'Green detox|৳260|Cucumber, apple, mint', 'Sunrise|৳240|Orange, carrot, ginger', 'Malta & lime|৳200', '#Smoothies', 'Banana date|৳280', 'Mango lassi|৳250', 'Berry oat|৳320', '#Bowls', 'Fruit chaat bowl|৳220', 'Yogurt granola|৳300'],
    cta: 'No added sugar', phone: '+880 1700 000000', time: '9 AM – 9 PM',
  }, 'dl'),
  mn('mn3-sets-iftar-bn', 'm3MenuSets', 'emerald', 'hind-poppins', ['Iftar box packages', 'ইফতার বক্স প্যাকেজ'], ['menu', 'iftar', 'ramadan', 'food'], 'bn', {
    kicker: 'রমজান ২০২৭', head: 'ইফতার বক্স প্যাকেজ', sub: '২০ বক্সের বেশি অর্ডারে অফিসে ফ্রি ডেলিভারি',
    items: ['সাধারণ বক্স|৳১৮০|ছোলা; পিঁয়াজু; বেগুনি; জিলাপি; খেজুর', 'স্পেশাল বক্স|৳২৮০|হালিম; চিকেন চপ; ছোলা; জিলাপি; খেজুর; জুস', 'কাবাব বক্স|৳৩৫০|শিক কাবাব; নান; সালাদ; ফিরনি', 'স্বাস্থ্য বক্স|৳২৪০|ফলের সালাদ; দই চিড়া; খেজুর; ডাবের পানি', 'পরিবার বক্স (৪ জন)|৳৯৫০|হালিম; কাবাব; চপ; ছোলা; ফল; মিষ্টি', 'বিরিয়ানি বক্স|৳৩২০|কাচ্চি হাফ; বোরহানি; খেজুর'],
    note: 'আগের দিন সন্ধ্যার মধ্যে অর্ডার করুন', phone: '০১৭০০-০০০০০০', place: 'ধানমন্ডি ২৭',
  }, 'a4'),
  mn('mn3-sets-lunch', 'm3MenuSets', 'coral', 'poppins-dmsans', ['Office lunch box menu', 'অফিস লাঞ্চ বক্স মেনু'], ['menu', 'lunch', 'office', 'food'], 'en', {
    kicker: 'Weekday delivery', head: 'Lunch boxes for busy desks', sub: 'Order by 11 AM, hot at your desk by 1 PM. Monthly plans for teams.',
    items: ['Chicken rice bowl|৳220|Steamed rice; chicken curry; dal; salad', 'Fish thali|৳260|Rice; rui curry; bhaji; dal', 'Beef khichuri|৳280|Bhuna khichuri; egg; pickle', 'Veggie bowl|৳190|Brown rice; mixed veg; chickpeas', 'Pasta box|৳240|Chicken alfredo; garlic bread', 'Keto plate|৳320|Grilled chicken; sautéed greens; egg'],
    note: 'Team plans from ৳4,200 / month', phone: '+880 1700 000000', place: 'Gulshan · Banani · Tejgaon',
  }, 'a4'),
  mn('mn3-sets-party-bn', 'm3MenuSets', 'royal', 'notoserif-hind', ['Party catering packages', 'পার্টি ক্যাটারিং প্যাকেজ'], ['menu', 'catering', 'wedding', 'food'], 'bn', {
    kicker: 'বিয়ে · আকিকা · জন্মদিন', head: 'ক্যাটারিং প্যাকেজ', sub: 'জনপ্রতি মূল্য · কমপক্ষে ৫০ জন · বাবুর্চি ও পরিবেশনকারী সহ',
    items: ['প্যাকেজ ক|৳৩৫০|পোলাও; রোস্ট; গরুর রেজালা; সালাদ; বোরহানি', 'প্যাকেজ খ|৳৪৫০|কাচ্চি; রোস্ট; জালি কাবাব; দই; বোরহানি', 'প্যাকেজ গ|৳৫৫০|কাচ্চি; রোস্ট; কাবাব; মাছ; ফিরনি; কোমল পানীয়', 'আকিকা প্যাকেজ|৳৪০০|খাসির কাচ্চি; রোস্ট; জর্দা', 'হলুদ নাস্তা|৳২২০|চটপটি; ফুচকা; মিষ্টি; চা', 'মেজবানি|৳৪২০|মেজবানি মাংস; ডাল; সাদা ভাত'],
    note: '১০% অগ্রিমে বুকিং নিশ্চিত', phone: '০১৭০০-০০০০০০', place: 'চকবাজার, চট্টগ্রাম',
  }, 'a4'),
  mn('mn3-sets-bakery', 'm3MenuSets', 'blush', 'dmserif-dmsans', ['Cake and pastry box menu', 'কেক ও পেস্ট্রি বক্স মেনু'], ['menu', 'bakery', 'cake', 'dessert'], 'en', {
    kicker: 'Baked this morning', head: 'Little Oven boxes', sub: 'Gift boxes for birthdays, office treats and Eid visits. Order 24 hours ahead.',
    items: ['Brownie box|৳650|6 fudge brownies; sea-salt top', 'Cupcake dozen|৳1,100|Vanilla; chocolate; red velvet', 'Cookie tin|৳720|12 brown-butter cookies', 'Tea-time box|৳890|Banana bread; madeleines; lemon bars', 'Mini cheesecakes|৳980|6 jars; berry or caramel', 'Celebration cake (1 kg)|৳1,600|Your message on top'],
    note: 'Free delivery over ৳2,000 in Dhanmondi', phone: '+880 1700 000000', place: 'Satmasjid Road, Dhaka',
  }, 'a4'),
  mn('mn3-cafe-coffee', 'm3MenuCafe', 'paper', 'grotesk-plex', ['Coffee shop menu', 'কফি শপের মেনু'], ['menu', 'cafe', 'coffee'], 'en', {
    brand: 'Brew Lane · Specialty coffee', head: 'Coffee & more', sub: 'Single-origin beans from small hill farms, roasted every week.', labels: { c1: 'Reg', c2: 'Large' }, quote: '“Good coffee is a small, daily kindness.”',
    items: ['#Espresso bar', 'Espresso|৳160|৳200', 'Americano|৳200|৳240', 'Cappuccino|৳260|৳310', 'Flat white|৳280|৳330', 'Mocha|৳300|৳350', '#Cold', 'Iced latte|৳290|৳340', 'Cold brew|৳280|৳330', 'Affogato|৳320|৳370', '#Not coffee', 'Hot chocolate|৳260|৳300', 'Masala chai latte|৳240|৳280', 'Lemon iced tea|৳180|৳220'],
    icons: ['lucide:coffee', 'lucide:snowflake', 'lucide:cup-soda'], time: 'Open 8 AM – 10 PM', phone: '+880 1700 000000', place: 'House 5, Road 2, Dhanmondi',
  }, 'a4'),
  mn('mn3-cafe-tea-bn', 'm3MenuCafe', 'mint', 'tiro-noto', ['Tea house menu', 'চা ঘরের মেনু'], ['menu', 'tea', 'cafe', 'bangla'], 'bn', {
    brand: 'চা-বাগান টি হাউস', head: 'চায়ের তালিকা', sub: 'শ্রীমঙ্গলের বাগান থেকে সরাসরি পাতা', labels: { c1: 'কাপ', c2: 'পট', photo: 'tea' }, quote: 'এক কাপ চায়ে অনেক গল্প',
    items: ['#ক্লাসিক', 'দুধ চা|৳২৫|৳১২০', 'রং চা|৳১৫|৳৮০', 'লেবু চা|৳২০|৳১০০', '#বিশেষ', 'সাতকড়া চা|৳৪০|৳১৮০', 'তুলসী-আদা চা|৳৩৫|৳১৬০', 'গ্রিন টি|৳৪০|৳১৮০', 'সাত রঙের চা|৳৮০|—', '#ঠান্ডা', 'আইস লেমন টি|৳৬০|৳২৮০', 'পিচ আইস টি|৳৭০|৳৩০০'],
    icons: ['lucide:coffee', 'lucide:leaf', 'lucide:snowflake'], time: 'সকাল ১০টা – রাত ১০টা', phone: '০১৭০০-০০০০০০', place: 'স্টেশন রোড, শ্রীমঙ্গল',
  }, 'a4'),
  mn('mn3-cafe-shakes', 'm3MenuCafe', 'candy', 'fredoka-nunito', ['Milkshake and smoothie menu', 'মিল্কশেক ও স্মুদি মেনু'], ['menu', 'drinks', 'shake', 'dessert'], 'en', {
    brand: 'Twist · Shakes & smoothies', head: 'Sip happy', sub: 'Thick shakes, real fruit, no syrups from a bottle.', labels: { c1: '350 ml', c2: '500 ml', photo: 'bakery' }, quote: 'Add a scoop of ice cream for ৳60',
    items: ['#Shakes', 'Vanilla bean|৳220|৳290', 'Chocolate fudge|৳250|৳320', 'Strawberry|৳250|৳320', 'Biscoff crunch|৳290|৳360', '#Smoothies', 'Mango passion|৳240|৳310', 'Berry blast|৳270|৳340', 'Peanut banana|৳260|৳330', '#Floats', 'Root beer float|৳230|৳290', 'Coffee float|৳250|৳310'],
    icons: ['lucide:cup-soda', 'lucide:cherry', 'lucide:ice-cream-cone'], time: 'Noon – midnight', phone: '+880 1700 000000', place: 'Food court, Level 3, Uttara',
  }, 'a4'),
  mn('mn3-cafe-sweets', 'm3MenuCafe', 'puja', 'galada-hind', ['Sweet shop price menu (Bangla + English)', 'মিষ্টির দোকানের মেনু (বাংলা + ইংরেজি)'], ['menu', 'sweets', 'bakery', 'bilingual'], 'both', {
    brand: 'Mishti Mahal · মিষ্টি মহল', head: 'মিষ্টির তালিকা', sub: 'Since 1985 · খাঁটি দুধের ছানায় তৈরি', labels: { c1: 'পিস', c2: 'কেজি', photo: 'bakery' }, quote: 'Eid & wedding orders welcome',
    items: ['#রসের মিষ্টি', 'রসগোল্লা|৳২০|৳৩২০', 'কালোজাম|৳২৫|৳৩৬০', 'চমচম|৳৩০|৳৪২০', 'রসমালাই|৳৪০|৳৫৫০', '#শুকনো মিষ্টি', 'সন্দেশ|৳৩০|৳৫২০', 'কাঁচাগোল্লা|৳৩৫|৳৬০০', 'বালুশাই|৳২০|৳৩৪০', '#দই', 'মিষ্টি দই (হাঁড়ি)|৳১২০|৳২৮০', 'টক দই|৳৮০|৳২০০'],
    icons: ['lucide:cake-slice', 'lucide:candy', 'lucide:milk'], time: 'সকাল ৮টা – রাত ১০টা', phone: '০১৭০০-০০০০০০', place: 'স্টেশন রোড, বগুড়া',
  }, 'a4'),
];

/* ---------------- price lists ---------------- */
export const PRICE3: Entry[] = [
  pl('pl3-tiers-internet-bn', 'm3PriceTiers', 'sky', 'hind-poppins', ['Broadband package price list', 'ব্রডব্যান্ড প্যাকেজের মূল্য তালিকা'], ['price list', 'internet', 'isp', 'bangla'], 'bn', {
    kicker: 'আলোরেখা নেট · এলাকাভিত্তিক ব্রডব্যান্ড', head: 'ইন্টারনেট প্যাকেজ', sub: 'ফ্রি সংযোগ · ২৪/৭ সাপোর্ট · বিডিআইএক্স ও ক্যাশ সার্ভার', labels: { badge: 'সবচেয়ে জনপ্রিয়' }, cta: 'সংযোগ নিন',
    items: ['বেসিক|৳৫০০|প্রতি মাসে|২০ এমবিপিএস গতি;ইউটিউব ও ফেসবুকে বাফার নেই;১টি রাউটার পোর্ট;ইমেইল সাপোর্ট', 'হোম প্লাস|৳৮০০|প্রতি মাসে|৫০ এমবিপিএস গতি;৪কে ভিডিও স্ট্রিমিং;ফ্রি ওয়াই-ফাই রাউটার;ফোন সাপোর্ট', 'প্রো|৳১,৫০০|প্রতি মাসে|১০০ এমবিপিএস গতি;রিয়েল আইপি;গেমিং-বান্ধব পিং;অগ্রাধিকার সাপোর্ট'],
    note: 'হটলাইন: ০১৭০০-০০০০০০ · alorekha.example', phone: '০১৭০০-০০০০০০',
  }, 'a4'),
  pl('pl3-tiers-web', 'm3PriceTiers', 'midnight', 'grotesk-plex', ['Website design packages', 'ওয়েবসাইট ডিজাইন প্যাকেজ'], ['price list', 'web design', 'agency', 'packages'], 'en', {
    kicker: 'Pixelpath Studio', head: 'Website packages', labels: { badge: 'Best value' }, cta: 'Get started',
    items: ['Starter|৳25k|one-time|1-page site;Mobile friendly;Contact form;1 month support', 'Business|৳60k|one-time|Up to 8 pages;Blog and SEO setup;Speed tuning;3 months support', 'Shop|৳1.2L|one-time|Online store;bKash-ready checkout;Stock dashboard;6 months support'],
    note: 'Domain and hosting billed separately · pixelpath.example',
  }, 'fb-post'),
  pl('pl3-tiers-photo-bn', 'm3PriceTiers', 'blush', 'notoserif-hind', ['Wedding photography packages', 'বিয়ের ফটোগ্রাফি প্যাকেজ'], ['price list', 'photography', 'wedding', 'bangla'], 'bn', {
    kicker: 'ক্লিক কথা ফটোগ্রাফি', head: 'বিয়ের ফটো প্যাকেজ', labels: { badge: 'জনপ্রিয়' }, cta: 'বুকিং দিন',
    items: ['সিলভার|৳১৫,০০০|এক অনুষ্ঠান|১ জন ফটোগ্রাফার;৩০০+ ছবি;২০টি এডিট করা ছবি', 'গোল্ড|৳৩২,০০০|দুই অনুষ্ঠান|২ জন ফটোগ্রাফার;সিনেমাটিক ভিডিও;৬০টি এডিট;ফটো অ্যালবাম', 'প্লাটিনাম|৳৫৫,০০০|তিন অনুষ্ঠান|৩ জনের টিম;ড্রোন শট;২টি অ্যালবাম;প্রি-ওয়েডিং শুট'],
    note: 'ঢাকার বাইরে যাতায়াত খরচ আলাদা · ০১৭০০-০০০০০০',
  }, 'fb-post'),
  pl('pl3-rows-bazar-bn', 'm3PriceRows', 'mint', 'anek-montserrat', ['Daily market rate board', 'আজকের বাজারদর'], ['price list', 'grocery', 'market', 'bangla'], 'bn', {
    kicker: 'সবুজ বাজার সুপার শপ', head: 'আজকের বাজারদর', date: '১২ নভেম্বর', icon: 'lucide:shopping-basket', labels: { c1: 'পণ্য', c2: 'দাম' },
    items: ['মিনিকেট চাল|প্রতি কেজি|৳৭২|up', 'মসুর ডাল (মোটা)|প্রতি কেজি|৳১১০', 'দেশি পেঁয়াজ|প্রতি কেজি|৳৮৫|down', 'আলু|প্রতি কেজি|৳৪০|down', 'সয়াবিন তেল|প্রতি লিটার|৳১৭৫', 'ব্রয়লার মুরগি|প্রতি কেজি|৳১৯০|up', 'ডিম|প্রতি হালি|৳৪৮', 'চিনি|প্রতি কেজি|৳১৩০'],
    icons: ['lucide:wheat', 'lucide:bean', 'lucide:carrot', 'lucide:salad', 'lucide:droplet', 'lucide:drumstick', 'lucide:egg', 'lucide:candy'], note: 'দাম প্রতিদিন সকাল ১০টায় হালনাগাদ হয়', brand: 'হোম ডেলিভারি: ০১৭০০-০০০০০০',
  }, 'fb-post'),
  pl('pl3-rows-courier', 'm3PriceRows', 'slate', 'jakarta-jakarta', ['Courier delivery charges', 'কুরিয়ার ডেলিভারি চার্জ'], ['price list', 'courier', 'delivery', 'e-commerce'], 'en', {
    kicker: 'Swiftbox Courier', head: 'Delivery charges', date: 'From 1 Dec', icon: 'lucide:truck', labels: { c1: 'Zone', c2: 'Up to 1 kg' },
    items: ['Same city|24 hours|৳60', 'Dhaka suburbs|24–48 hours|৳90', 'Divisional towns|2–3 days|৳120', 'Districts|3–4 days|৳130', 'Remote areas|4–5 days|৳150', 'Each extra kg|any zone|+৳20', 'Cash on delivery|of value|1%'],
    icons: ['lucide:building', 'lucide:house', 'lucide:map', 'lucide:map-pin', 'lucide:mountain', 'lucide:package-plus', 'lucide:banknote'], note: 'Merchants get weekly payouts', brand: 'swiftbox.example · +880 1700 000000',
  }, 'fb-post'),
  pl('pl3-split-parlour-bn', 'm3PriceSplit', 'lavender', 'baloo-hind', ['Beauty parlour price list', 'বিউটি পার্লারের মূল্য তালিকা'], ['price list', 'salon', 'beauty', 'bangla'], 'bn', {
    brand: 'রূপকথা বিউটি পার্লার', place: 'বাড়ি ৩৪, রোড ৭, মোহাম্মদপুর', kicker: 'শুধু নারীদের জন্য', head: 'সেবার মূল্য তালিকা', sub: 'প্রশিক্ষিত বিউটিশিয়ান · জীবাণুমুক্ত সরঞ্জাম · ব্র্যান্ডেড প্রোডাক্ট', icon: 'lucide:sparkles',
    items: ['#চুল', 'হেয়ার কাট|৳৪০০', 'হেয়ার স্পা|৳১,২০০', 'কেরাটিন ট্রিটমেন্ট|৳৪,৫০০', 'মেহেদি / হেনা|৳৬০০', '#ত্বক', 'ফেসিয়াল (গোল্ড)|৳১,৫০০', 'ক্লিন-আপ|৳৮০০', 'থ্রেডিং (ভ্রু)|৳৮০', '#সাজ', 'পার্টি মেকআপ|৳২,৫০০', 'বিয়ের সাজ (পূর্ণ)|৳১২,০০০', 'শাড়ি পরানো|৳৪০০'],
    cta: 'অ্যাপয়েন্টমেন্ট', phone: '০১৭০০-০০০০০০',
  }, 'a4'),
  pl('pl3-split-tailor', 'm3PriceSplit', 'paper', 'dmserif-dmsans', ['Tailoring price list', 'দর্জির মূল্য তালিকা'], ['price list', 'tailor', 'fashion', 'clothing'], 'en', {
    brand: 'Stitch & Fold Tailors', place: 'Shop 12, New Market, Dhaka', kicker: 'Made to measure since 1998', head: 'Tailoring rates', sub: 'Stitching charges only. Fabric not included. Delivery in 7 days; express in 3 days at +50%.', icon: 'lucide:scissors', labels: { photo: 'fashion' },
    items: ['#Menswear', 'Shirt|৳650', 'Trousers|৳700', 'Panjabi|৳900', 'Two-piece suit|৳6,500', '#Womenswear', 'Salwar kameez (3 pc)|৳1,100', 'Blouse|৳550', 'Gown|৳2,400', '#Alterations', 'Hemming|৳150', 'Taking in / letting out|৳250', 'Zip replacement|৳200'],
    cta: 'Book a fitting', phone: '+880 1700 000000',
  }, 'a4'),
];

export const MARKETING3_PACKS: Entry[][] = [MENU3, PRICE3, COUPON3, LETTERHEAD3, INVOICE3, ROLLUP3, BROCHURE3, EMAIL3, INFO3, SALE3, ANNOUNCE3, BANNER3, FLYER3, POSTER3, LOGO3, CARD3];
