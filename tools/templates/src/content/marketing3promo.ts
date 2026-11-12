/** WP13-B: sale posts, announcements, web banners. All names, numbers and sites are fictional. */
import type { Entry } from '../catalog.ts';
import { def } from './def.ts';

const sa = def('sale');
const an = def('announcement');
const bn = def('banner');

export const SALE3: Entry[] = [
  sa('sa3-split-sneakers', 'm3SaleSplit', 'coral', 'montserrat-opensans', ['Sneaker sale post', 'স্নিকার সেলের পোস্ট'], ['sale', 'shoes', 'fashion', 'discount'], 'en', {
    kicker: 'Weekend deal', brand: 'Stride Shoes', off: '35% OFF', head: 'Everyday sneakers for city feet', price: '৳2,590', old: '৳3,990', cta: 'Shop now', date: 'Fri–Sun only · Free delivery in Dhaka', labels: { photo: 'shoes' },
  }),
  sa('sa3-split-saree-bn', 'm3SaleSplit', 'crimson', 'galada-hind', ['Saree sale post', 'শাড়ি সেলের পোস্ট'], ['sale', 'saree', 'fashion', 'bangla'], 'bn', {
    kicker: 'পূজার অফার', brand: 'তাঁতঘর', off: '২৫% ছাড়', head: 'টাঙ্গাইল ও জামদানি শাড়িতে', price: '৳৩,৪৫০', old: '৳৪,৬০০', cta: 'ইনবক্সে অর্ডার করুন', date: 'অফার চলবে ২০ অক্টোবর পর্যন্ত', labels: { photo: 'fashion' },
  }),
  sa('sa3-split-cake-bn', 'm3SaleSplit', 'blush', 'baloo-hind', ['Cake shop offer post', 'কেকের দোকানের অফার পোস্ট'], ['sale', 'bakery', 'cake', 'bangla'], 'bn', {
    kicker: 'জন্মদিনের অফার', brand: 'লিটল আভেন', off: '১৫% ছাড়', head: '২ পাউন্ডের যেকোনো কেকে', price: '৳১,২৭৫', old: '৳১,৫০০', cta: 'আজই অর্ডার দিন', date: '২৪ ঘণ্টা আগে অর্ডার করুন', labels: { photo: 'bakery' },
  }, 'fb-portrait'),
  sa('sa3-split-plants', 'm3SaleSplit', 'mint', 'dmserif-dmsans', ['Plant shop sale story', 'গাছের দোকানের সেল স্টোরি'], ['sale', 'plants', 'garden', 'story'], 'en', {
    kicker: 'Monsoon sale', brand: 'Rooftop Greens', off: 'Buy 2 get 1', head: 'Indoor plants that forgive forgetful watering', price: 'from ৳350', cta: 'Swipe up to shop', date: 'Until 31 August', labels: { photo: 'plants' },
  }, 'story'),
  sa('sa3-split-gadget', 'm3SaleSplit', 'midnight', 'grotesk-plex', ['Gadget sale post', 'গ্যাজেট সেলের পোস্ট'], ['sale', 'tech', 'gadget', 'electronics'], 'en', {
    kicker: '11.11 deals', brand: 'Kodemart', off: '৳1,500 OFF', head: 'Wireless earbuds with 30-hour battery', price: '৳3,490', old: '৳4,990', cta: 'Order now', date: '11–13 November · Stock limited', labels: { photo: 'tech' },
  }, 'fb-portrait'),
  sa('sa3-ticker-megasale', 'm3SaleTicker', 'sunshine', 'anton-roboto', ['Mega sale ticker post', 'মেগা সেল টিকার পোস্ট'], ['sale', 'mega sale', 'e-commerce', 'bold'], 'en', {
    brand: 'Nakshi Bazar', off: 'UP TO 70%', head: 'Year-end mega sale on 2,000+ products', cta: 'Code: YEAREND', date: '26–31 December', labels: { ticker: 'MEGA SALE' },
  }),
  sa('sa3-ticker-eid-bn', 'm3SaleTicker', 'emerald', 'baloo-hind', ['Eid sale ticker post', 'ঈদ সেল টিকার পোস্ট'], ['sale', 'eid', 'fashion', 'bangla'], 'bn', {
    brand: 'রঙবেরঙ ফ্যাশন', off: '৫০% পর্যন্ত', head: 'ঈদের পাঞ্জাবি, থ্রি-পিস ও শিশুদের পোশাকে', cta: 'কোড: EID50', date: 'চাঁদরাত পর্যন্ত', labels: { ticker: 'ঈদ সেল' },
  }),
  sa('sa3-ticker-clearance', 'm3SaleTicker', 'mono', 'bebas-inter', ['Clearance sale post', 'ক্লিয়ারেন্স সেলের পোস্ট'], ['sale', 'clearance', 'furniture', 'minimal'], 'en', {
    brand: 'Oakline Furniture', off: '−40%', head: 'Showroom clearance: display pieces must go', cta: 'Visit Gulshan showroom', date: 'This Saturday only', labels: { ticker: 'CLEARANCE' },
  }, 'fb-portrait'),
  sa('sa3-ticker-books-bn', 'm3SaleTicker', 'paper', 'tiro-noto', ['Book sale post', 'বই সেলের পোস্ট'], ['sale', 'books', 'book fair', 'bangla'], 'bn', {
    brand: 'পাতাবাহার বইঘর', off: '৩০% ছাড়', head: 'বইমেলার আগে সব বইয়ে বিশেষ মূল্য', cta: 'কোড: BOI30', date: '১–১৫ জানুয়ারি', labels: { ticker: 'বই উৎসব' },
  }),
  sa('sa3-ticker-story', 'm3SaleTicker', 'candy', 'fredoka-nunito', ['Beauty sale story', 'বিউটি সেল স্টোরি'], ['sale', 'beauty', 'skincare', 'story'], 'en', {
    brand: 'Glow Lab', off: 'BUY 1 GET 1', head: 'All sunscreens and lip balms', cta: 'Code: GLOWUP', date: 'Ends Sunday midnight', labels: { ticker: 'GLOW WEEK' },
  }, 'story'),
  sa('sa3-grid-grocery-bn', 'm3SaleGrid', 'mint', 'anek-montserrat', ['Grocery deals grid post', 'মুদি পণ্যের অফার গ্রিড পোস্ট'], ['sale', 'grocery', 'food', 'bangla'], 'bn', {
    kicker: 'সাপ্তাহিক অফার', head: 'এই সপ্তাহের সেরা দাম', off: '২০% পর্যন্ত', labels: { photo: 'food' },
    items: ['বাসমতি চাল ৫ কেজি|৳৮৯০|৳৯৮০', 'খাঁটি সরিষার তেল|৳২৬০|৳২৯০', 'মিক্সড বাদাম ৫০০ গ্রাম|৳৪৫০|৳৫২০', 'মধু ১ কেজি|৳৮৫০|৳৯৫০'], date: 'বৃহস্পতিবার পর্যন্ত', phone: '০১৭০০-০০০০০০',
  }),
  sa('sa3-grid-florist', 'm3SaleGrid', 'blush', 'playfair-lato', ['Florist deals grid post', 'ফুলের দোকানের অফার গ্রিড পোস্ট'], ['sale', 'florist', 'flowers', 'gift'], 'en', {
    kicker: 'Valentine week', head: 'Fresh bouquets, sweeter prices', off: '30% OFF', labels: { photo: 'flowers' },
    items: ['Red rose bouquet|৳1,890|৳2,700', 'Tulip mix|৳2,240|৳3,200', 'Rajanigandha bunch|৳450|৳650', 'Orchid in a pot|৳1,690|৳2,400'], date: 'Order by 13 February', web: 'petalpost.example',
  }, 'fb-portrait'),
  sa('sa3-grid-cafe', 'm3SaleGrid', 'terracotta', 'dmserif-dmsans', ['Bakery deals grid post', 'বেকারির অফার গ্রিড পোস্ট'], ['sale', 'bakery', 'cafe', 'food'], 'en', {
    kicker: 'After 7 PM', head: 'Evening bakery deals', off: 'Half price', labels: { photo: 'bakery' },
    items: ['Butter croissant|৳90|৳180', 'Banana bread slice|৳70|৳140', 'Cinnamon roll|৳110|৳220', 'Sourdough loaf|৳190|৳380'], date: 'Every day after 7 PM', web: 'littleoven.example',
  }),
  sa('sa3-grid-home-bn', 'm3SaleGrid', 'ivory', 'notoserif-hind', ['Home decor deals post', 'ঘর সাজানোর অফার পোস্ট'], ['sale', 'home', 'interior', 'bangla'], 'bn', {
    kicker: 'নতুন বাসা, নতুন সাজ', head: 'ঘর সাজানোর পণ্যে ছাড়', off: '২৫% ছাড়', labels: { photo: 'interior' },
    items: ['কাঠের সাইড টেবিল|৳৪,৫০০|৳৬,০০০', 'বেতের ল্যাম্প|৳১,৮০০|৳২,৪০০', 'নকশিকাঁথা কুশন কভার|৳৬৫০|৳৮৫০', 'মাটির ফুলদানি|৳৫৫০|৳৭৫০'], date: 'স্টক থাকা পর্যন্ত', phone: '০১৭০০-০০০০০০',
  }, 'fb-portrait'),
  sa('sa3-grid-story', 'm3SaleGrid', 'lavender', 'poppins-dmsans', ['Skincare deals story', 'স্কিনকেয়ার অফার স্টোরি'], ['sale', 'beauty', 'skincare', 'story'], 'en', {
    kicker: 'Glow Lab deals', head: 'Skincare under ৳999', off: 'Up to 40%', labels: { photo: 'beauty' },
    items: ['Gentle cleanser|৳590|৳850', 'Vitamin C serum|৳990|৳1,450', 'Aloe gel|৳390|৳550', 'Lip balm duo|৳290|৳420'], date: 'This week only', web: 'glowlab.example',
  }, 'story'),
  sa('sa3-flash-electronics', 'm3SaleFlash', 'lime', 'bebas-inter', ['Flash sale countdown post', 'ফ্ল্যাশ সেল কাউন্টডাউন পোস্ট'], ['sale', 'flash sale', 'electronics', 'countdown'], 'en', {
    kicker: 'Kodemart', head: 'Flash sale', off: 'Phones and accessories up to 60% off', items: ['02|Days', '14|Hours', '30|Mins'], cta: 'Set a reminder', web: 'kodemart.example',
  }),
  sa('sa3-flash-fashion-bn', 'm3SaleFlash', 'crimson', 'anek-montserrat', ['Flash sale post', 'ফ্ল্যাশ সেলের পোস্ট'], ['sale', 'flash sale', 'fashion', 'bangla'], 'bn', {
    kicker: 'মাত্র ৬ ঘণ্টা', head: 'ফ্ল্যাশ সেল', off: 'সব টি-শার্ট ৳৩৯৯', items: ['০৬|ঘণ্টা', '০০|মিনিট', '০০|সেকেন্ড'], cta: 'রাত ১২টায় শুরু', brand: 'রঙবেরঙ ফ্যাশন',
  }, 'fb-portrait'),
  sa('sa3-flash-story-bn', 'm3SaleFlash', 'royal', 'hind-poppins', ['Flash sale story', 'ফ্ল্যাশ সেল স্টোরি'], ['sale', 'flash sale', 'e-commerce', 'story'], 'bn', {
    kicker: '১১.১১ ক্যাম্পেইন', head: 'রাত ১১টার ধামাকা', off: 'প্রতিটি অর্ডারে ফ্রি ডেলিভারি', items: ['০১|দিন', '১১|ঘণ্টা', '১১|মিনিট'], cta: 'অ্যাপে কিনুন', brand: 'নকশি বাজার',
  }, 'story'),
  sa('sa3-flash-food', 'm3SaleFlash', 'coral', 'alfa-worksans', ['Food delivery flash deal (Bangla + English)', 'ফুড ডেলিভারি ফ্ল্যাশ ডিল (বাংলা + ইংরেজি)'], ['sale', 'food', 'delivery', 'bilingual'], 'both', {
    kicker: 'Lunch rush · দুপুরের অফার', head: 'Flash lunch deal', off: 'Biryani + drink ৳199 · বিরিয়ানি + ড্রিংক', items: ['01|Hour', '45|Mins'], cta: 'Order in the app', brand: 'Pizza Yard',
  }),
];

export const ANNOUNCE3: Entry[] = [
  an('an3-letter-moving', 'm3AnnounceLetter', 'ocean', 'dmserif-dmsans', ['We are moving announcement', 'নতুন ঠিকানার ঘোষণা'], ['announcement', 'moving', 'new address', 'business'], 'en', {
    kicker: 'Good news', head: 'We’re moving to a bigger home', sub: 'From 1 December, Seba Diagnostics will welcome you at our new four-storey centre, just two minutes from the old one.', icon: 'lucide:truck',
    items: ['New address|House 21, Hospital Road, Jashore', 'Opening day|1 December, 8 AM', 'Parking|Free, for 30 cars', 'Phone|Same number: +880 1700 000000'], brand: 'Team Seba',
  }),
  an('an3-letter-hours-bn', 'm3AnnounceLetter', 'terracotta', 'tiro-noto', ['New opening hours announcement', 'নতুন সময়সূচির ঘোষণা'], ['announcement', 'opening hours', 'shop', 'bangla'], 'bn', {
    kicker: 'বিশেষ ঘোষণা', head: 'শীতকালীন নতুন সময়সূচি', sub: 'প্রিয় গ্রাহক, ১ ডিসেম্বর থেকে আমাদের দোকানের সময় পরিবর্তন হচ্ছে।', icon: 'lucide:clock',
    items: ['শনি – বৃহস্পতি|সকাল ৯টা – রাত ৯টা', 'শুক্রবার|বিকাল ৩টা – রাত ৯টা', 'হোম ডেলিভারি|রাত ৮টা পর্যন্ত'], brand: 'ঘরের বাজার',
  }, 'fb-portrait'),
  an('an3-letter-price-bn', 'm3AnnounceLetter', 'slate', 'notoserif-hind', ['Service update announcement', 'সেবা হালনাগাদের ঘোষণা'], ['announcement', 'service', 'update', 'bangla'], 'bn', {
    kicker: 'গ্রাহকদের প্রতি', head: 'ইন্টারনেট সংযোগে রক্ষণাবেক্ষণ কাজ', sub: 'নেটওয়ার্ক উন্নয়নের জন্য নির্ধারিত সময়ে কিছু এলাকায় সংযোগ সাময়িক বন্ধ থাকবে। অসুবিধার জন্য আমরা আন্তরিকভাবে দুঃখিত।', icon: 'lucide:wifi-off',
    items: ['তারিখ|শুক্রবার, ১৫ নভেম্বর', 'সময়|রাত ২টা – ভোর ৫টা', 'এলাকা|মিরপুর ১০, ১১ ও ১২'], brand: 'আলোরেখা নেট',
  }),
  an('an3-letter-holiday', 'm3AnnounceLetter', 'forest', 'cormorant-vibes', ['Holiday closure announcement', 'ছুটির ঘোষণা'], ['announcement', 'holiday', 'closed', 'business'], 'en', {
    kicker: 'Holiday notice', head: 'Closed for the Eid holidays', sub: 'Our kitchen team is going home to their families. Thank you for a wonderful year of orders!', icon: 'lucide:moon-star',
    items: ['Closed|28 March – 3 April', 'Reopening|Friday, 4 April', 'Pre-orders|Open until 26 March'], brand: 'Dostorkhan',
  }, 'fb-portrait'),
  an('an3-spot-launch', 'm3AnnounceSpot', 'dusk', 'grotesk-plex', ['Product launch announcement', 'নতুন প্রোডাক্ট লঞ্চের ঘোষণা'], ['announcement', 'launch', 'app', 'tech'], 'en', {
    kicker: 'It’s here', head: 'Kodelab POS 5 is live', sub: 'Faster billing, Bangla receipts and offline sync for every shop.', icon: 'lucide:rocket', date: 'Live today', time: 'Free update', place: 'Android & web', brand: 'kodelab.example',
  }),
  an('an3-spot-branch-bn', 'm3AnnounceSpot', 'flag', 'anek-montserrat', ['New branch opening announcement', 'নতুন শাখা উদ্বোধনের ঘোষণা'], ['announcement', 'opening', 'branch', 'bangla'], 'bn', {
    kicker: 'শুভ উদ্বোধন', head: 'রাজশাহীতে আমাদের নতুন শাখা', sub: 'উদ্বোধনী সপ্তাহে প্রতিটি কেনাকাটায় থাকছে উপহার', icon: 'lucide:store', date: '২০ নভেম্বর', time: 'সকাল ১০টা', place: 'সাহেব বাজার', brand: 'নকশি বাজার',
  }),
  an('an3-spot-winner', 'm3AnnounceSpot', 'sunshine', 'baloo-fredoka', ['Contest winner announcement (Bangla + English)', 'প্রতিযোগিতার বিজয়ী ঘোষণা (বাংলা + ইংরেজি)'], ['announcement', 'winner', 'contest', 'bilingual'], 'both', {
    kicker: 'Winner · বিজয়ী', head: 'Congratulations, Nusrat J.!', sub: 'আমাদের ছবি প্রতিযোগিতায় প্রথম হয়েছেন। Your photo of a rainy tea stall won the vote.', icon: 'lucide:trophy', date: 'Prize: ৳10,000', place: 'Collect at our office', brand: 'Click Kotha Photography',
  }, 'fb-portrait'),
];

export const BANNER3: Entry[] = [
  bn('bn3-split-course', 'm3BannerSplit', 'sky', 'jakarta-jakarta', ['Online course web banner', 'অনলাইন কোর্সের ওয়েব ব্যানার'], ['banner', 'course', 'education', 'web'], 'en', {
    kicker: 'New batch · 12 weeks', head: 'Learn UI design from scratch', sub: 'Live classes, mentor reviews and a real portfolio.', cta: 'Enrol now', off: '20% off', labels: { photo: 'workspace' },
  }, 'web-banner'),
  bn('bn3-split-tea-bn', 'm3BannerSplit', 'forest', 'tiro-noto', ['Tea shop Facebook cover', 'চায়ের দোকানের ফেসবুক কভার'], ['banner', 'tea', 'cover', 'bangla'], 'bn', {
    kicker: 'শ্রীমঙ্গল থেকে সরাসরি', head: 'মেঘছায়া চা', sub: 'হাতে তোলা পাতা, ধীরে প্রক্রিয়াজাত চা', cta: 'অর্ডার করুন', labels: { photo: 'tea' },
  }, 'fb-cover'),
  bn('bn3-strip-shop', 'm3BannerStrip', 'coral', 'montserrat-opensans', ['Online shop sale web banner', 'অনলাইন শপের সেল ওয়েব ব্যানার'], ['banner', 'sale', 'e-commerce', 'web'], 'en', {
    kicker: 'Weekend only', off: '40%', date: 'Ends Sunday 11:59 PM', brand: 'Nakshi Bazar', head: 'Handmade gifts sale', items: ['Free delivery over ৳1,500', 'Easy 7-day returns', 'Cash on delivery', 'Gift wrapping'], cta: 'GIFT40', web: 'nakshibazar.example', labels: { code: 'Use code' },
  }, 'web-banner'),
  bn('bn3-strip-pharmacy-bn', 'm3BannerStrip', 'ocean', 'hind-poppins', ['Pharmacy offer cover', 'ফার্মেসির অফার কভার'], ['banner', 'pharmacy', 'health', 'bangla'], 'bn', {
    kicker: 'অনলাইন অর্ডারে', off: '১২%', date: 'প্রতি মাসের ১–১০ তারিখ', brand: 'কেয়ারওয়েল ফার্মেসি', head: 'ওষুধে নিশ্চিত ছাড়', items: ['২ ঘণ্টায় ডেলিভারি', 'রেজিস্টার্ড ফার্মাসিস্ট', 'প্রেসক্রিপশন আপলোড', 'ক্যাশ অন ডেলিভারি'], cta: 'CARE12', web: 'carewell.example', labels: { code: 'কোড' },
  }, 'fb-cover'),
];
