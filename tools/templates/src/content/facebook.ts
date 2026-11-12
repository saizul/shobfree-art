import { def } from './def.ts';

const fb = def('facebook-post');
const ig = def('instagram-post');
const an = def('announcement');
const sa = def('sale');

export const FACEBOOK = [
  fb('fb-weekend-market', 'photoHero', 'paper', 'bebas-inter', ['Weekend market', 'সাপ্তাহিক হাট'], ['market', 'event', 'weekend', 'food'], 'en', {
    kicker: 'Every Saturday', head: 'Farmers market is back', sub: 'Fresh vegetables, honey, homemade pickles and live music from 8 AM in the school field.', cta: 'See the map', brand: 'Green Lane Market', handle: '@greenlanemarket',
  }),
  fb('fb-new-menu-bn', 'archPhoto', 'terracotta', 'hind-poppins', ['New lunch menu', 'নতুন দুপুরের মেনু'], ['food', 'restaurant', 'menu'], 'bn', {
    kicker: 'এই সপ্তাহে নতুন', head: 'ঘরোয়া স্বাদের দুপুরের খাবার', sub: 'ভাত, ডাল, ভর্তা আর মাছের ঝোল — প্রতিদিন দুপুর ১২টা থেকে ৩টা।', cta: 'অর্ডার করুন',
  }),
  fb('fb-course-enrol', 'diagonalSplit', 'sky', 'poppins-dmsans', ['Course enrolment', 'কোর্সে ভর্তি'], ['education', 'course', 'admission'], 'en', {
    kicker: 'Admissions open', head: 'Spoken English in 12 weeks', sub: 'Small evening batches, friendly teachers.', items: ['Two classes a week', 'Weekly speaking practice', 'Certificate at the end'], icons: ['lucide:calendar', 'lucide:message-circle', 'lucide:award'], cta: 'Book a free trial class',
  }),
  fb('fb-bakery-photo', 'photoCard', 'coral', 'dmserif-dmsans', ['Bakery special', 'বেকারির বিশেষ'], ['food', 'bakery', 'cafe'], 'en', {
    kicker: 'Fresh today', head: 'Warm cinnamon buns, straight from the oven', sub: 'Pre-order before 10 AM and pick up on your way home.', cta: 'Pre-order now',
  }),
  fb('fb-tuition-bn', 'noticeList', 'mint', 'anek-montserrat', ['Home tuition (Bangla)', 'হোম টিউশন'], ['education', 'tuition', 'notice'], 'bn', {
    kicker: 'ভর্তি চলছে', head: 'ষষ্ঠ থেকে দশম শ্রেণির জন্য কোচিং', sub: 'অভিজ্ঞ শিক্ষক, ছোট ব্যাচ, নিয়মিত পরীক্ষা।', items: ['গণিত ও বিজ্ঞান আলাদা ব্যাচ', 'প্রতি মাসে অভিভাবক সভা', 'সাপ্তাহিক মডেল টেস্ট'], icons: ['lucide:book-open', 'lucide:users', 'lucide:list-checks'], phone: '০১৭০০-০০০০০০', web: 'shikkhaghor.example',
  }),
  fb('fb-workshop-date', 'dateTile', 'lavender', 'grotesk-plex', ['Workshop date', 'কর্মশালার তারিখ'], ['event', 'workshop', 'design'], 'en', {
    date: '18|JAN', kicker: 'Free community workshop', head: 'Design your own shop sign', sub: 'Bring your phone. We cover layout, colour and Bangla type in two hours.', time: 'Saturday, 4 – 6 PM', place: 'Dhanmondi Public Library',
  }),
  fb('fb-plant-shop', 'sidePhoto', 'forest', 'playfair-lato', ['Plant shop', 'চারাগাছের দোকান'], ['shop', 'plants', 'garden'], 'en', {
    kicker: 'New arrivals', head: 'Indoor plants that forgive you', sub: 'Snake plant, pothos and ZZ: easy to keep, good for small flats.', price: 'From ৳350', cta: 'Visit the shop',
  }, 'fb-portrait'),
  fb('fb-friday-bn', 'editorial', 'ivory', 'tiro-noto', ['Friday reflection', 'শুক্রবারের ভাবনা'], ['quote', 'friday', 'calm'], 'bn', {
    kicker: 'শুক্রবার', head: 'ধীরে চলুন, কিন্তু থামবেন না', sub: 'সপ্তাহের ক্লান্তি ঝেড়ে ফেলে নিজের জন্য একটু সময় রাখুন।', date: 'শুভ জুমা',
  }),
];

export const INSTAGRAM = [
  ig('ig-coffee-launch', 'photoBlock', 'terracotta', 'oswald-sourcesans', ['Coffee launch', 'নতুন কফি'], ['cafe', 'coffee', 'launch'], 'en', {
    kicker: 'Now pouring', head: 'Cold brew season', sub: 'Slow-steeped for 18 hours. Smooth, low acid, a little chocolatey.', cta: 'Try a glass', brand: 'Kettle & Co.', handle: '@kettleandco',
  }),
  ig('ig-skincare', 'archPhoto', 'blush', 'cormorant-vibes', ['Skincare routine', 'ত্বকের যত্ন'], ['beauty', 'skincare', 'shop'], 'en', {
    kicker: 'Gentle every day', head: 'Three steps to calm skin', sub: 'Cleanse, hydrate, protect. Fragrance-free and made for humid weather.', cta: 'Shop the set',
  }, 'ig-portrait'),
  ig('ig-photo-tips-bn', 'noticeList', 'midnight', 'hind-poppins', ['Phone photo tips', 'ফোনে ছবি তোলার টিপস'], ['tips', 'photography', 'list'], 'bn', {
    kicker: 'টিপস', head: 'ফোনে ভালো ছবি তোলার ৪টি উপায়', items: ['লেন্স পরিষ্কার করে নিন', 'জানালার আলো ব্যবহার করুন', 'গ্রিড চালু করে ফ্রেম মেলান', 'জুম না করে কাছে যান'], icons: ['lucide:sparkles', 'lucide:sun', 'lucide:image', 'lucide:camera'], web: 'chobi.example',
  }),
  ig('ig-bookclub', 'photoPolaroid', 'paper', 'dmserif-dmsans', ['Book club', 'বই আড্ডা'], ['books', 'community', 'event'], 'en', {
    kicker: 'Book club · Issue 12', head: 'This month we read slowly', sub: 'One novel, four Thursdays, tea and honest opinions. Newcomers welcome.', date: 'Thursdays 7 PM', place: 'Corner Books',
  }),
  ig('ig-fitness', 'diagonalSplit', 'lime', 'anton-roboto', ['Fitness class', 'ফিটনেস ক্লাস'], ['fitness', 'gym', 'health'], 'en', {
    kicker: 'Morning crew', head: 'Strong in 30 minutes', sub: 'Bodyweight circuits for busy people.', items: ['No equipment needed', 'All levels welcome', 'First week free'], icons: ['lucide:dumbbell', 'lucide:users', 'lucide:gift'], cta: 'Join the 6 AM class',
  }),
  ig('ig-handmade-bn', 'photoCard', 'puja', 'baloo-hind', ['Handmade crafts', 'হাতে তৈরি পণ্য'], ['shop', 'handmade', 'craft'], 'bn', {
    kicker: 'হাতের কাজ', head: 'নকশিকাঁথার নতুন সংগ্রহ', sub: 'গ্রামের কারিগরদের হাতে সেলাই করা, প্রতিটি নকশা আলাদা।', cta: 'ইনবক্সে জানুন',
  }),
  ig('ig-studio-date', 'dateTile', 'candy', 'fredoka-nunito', ['Open studio', 'ওপেন স্টুডিও'], ['event', 'art', 'studio'], 'en', {
    date: '07|MAR', kicker: 'Open studio day', head: 'Paint with us', sub: 'All materials provided. Kids and grown-ups together.', time: '10 AM – 1 PM', place: 'Rangtuli Art Room',
  }),
];

export const ANNOUNCEMENT = [
  an('an-office-closed', 'framedCenter', 'slate', 'poppins-dmsans', ['Office closed notice', 'অফিস বন্ধের নোটিশ'], ['notice', 'office', 'holiday'], 'en', {
    icon: 'lucide:bell', kicker: 'Notice', head: 'Our office is closed on Thursday', sub: 'We will reply to every message on Friday morning. Thank you for your patience.', date: 'Thursday, 26 March', brand: 'Nodi Consulting',
  }),
  an('an-water-bn', 'noticeList', 'ocean', 'notoserif-hind', ['Water supply notice', 'পানি সরবরাহ বন্ধের নোটিশ'], ['notice', 'building', 'community'], 'bn', {
    kicker: 'জরুরি নোটিশ', head: 'শনিবার পানি সরবরাহ বন্ধ থাকবে', sub: 'ট্যাংক পরিষ্কারের কাজের জন্য সকাল ৯টা থেকে বিকাল ৪টা পর্যন্ত।', items: ['আগের রাতে পানি ধরে রাখুন', 'লিফট স্বাভাবিক চলবে', 'জরুরি প্রয়োজনে কেয়ারটেকারকে জানান'], icons: ['lucide:clock', 'lucide:circle-check', 'lucide:phone'], phone: '০১৮০০-০০০০০০',
  }),
  an('an-hiring', 'boldType', 'midnight', 'grotesk-plex', ['We are hiring', 'নিয়োগ চলছে'], ['hiring', 'job', 'career'], 'en', {
    kicker: 'Careers', head: 'We are hiring a designer', sub: 'Full time, Dhaka or remote. Two years of experience and a portfolio you are proud of.', cta: 'Apply by 30 April', brand: 'Pixel Pathshala', web: 'jobs.example',
  }),
  an('an-new-branch-bn', 'archPhoto', 'emerald', 'anek-montserrat', ['New branch opening', 'নতুন শাখার উদ্বোধন'], ['opening', 'shop', 'branch'], 'bn', {
    kicker: 'শুভ উদ্বোধন', head: 'মিরপুরে আমাদের নতুন শাখা', sub: 'উদ্বোধনী সপ্তাহে প্রতিটি কেনাকাটায় থাকছে বিশেষ উপহার।', cta: 'ঠিকানা দেখুন',
  }),
  an('an-meeting', 'dateTile', 'sky', 'jakarta-jakarta', ['General meeting', 'সাধারণ সভা'], ['meeting', 'community', 'society'], 'en', {
    date: '05|APR', kicker: 'Residents association', head: 'Annual general meeting', sub: 'Budget, security and the new rooftop garden are on the agenda.', time: 'Sunday, 11 AM', place: 'Community hall, Block C',
  }, 'fb-portrait'),
  an('an-result-bn', 'framedCenter', 'royal', 'galada-hind', ['Exam results', 'পরীক্ষার ফলাফল'], ['education', 'result', 'school'], 'bn', {
    icon: 'lucide:graduation-cap', kicker: 'অভিনন্দন', head: 'বার্ষিক পরীক্ষার ফল প্রকাশিত', sub: 'ফলাফল স্কুলের নোটিশ বোর্ডে ও ওয়েবসাইটে পাওয়া যাচ্ছে।', date: 'রবিবার থেকে', brand: 'আলোর পথ উচ্চ বিদ্যালয়',
  }),
];

export const SALE = [
  sa('sale-headphones', 'offerBurst', 'sunshine', 'montserrat-opensans', ['Headphones offer', 'হেডফোন অফার'], ['sale', 'electronics', 'discount'], 'en', {
    off: '40%', note: 'OFF', kicker: 'Weekend deal', head: 'Wireless headphones', price: '৳2,990', old: '৳4,990', cta: 'Shop now', web: 'gadgetbari.example',
  }),
  sa('sale-eid-fashion-bn', 'stripeSale', 'crimson', 'baloo-fredoka', ['Eid fashion sale', 'ঈদ ফ্যাশন সেল'], ['sale', 'fashion', 'eid'], 'bn', {
    kicker: 'ঈদ উপলক্ষে', head: 'মেগা সেল', off: '৬০% পর্যন্ত ছাড়', sub: 'পাঞ্জাবি, শাড়ি আর বাচ্চাদের পোশাকে', cta: 'এখনই কিনুন', date: '১০–২০ মার্চ',
  }),
  sa('sale-flash', 'stripeSale', 'mono', 'bebas-inter', ['Flash sale', 'ফ্ল্যাশ সেল'], ['sale', 'flash', 'discount'], 'en', {
    kicker: 'Today only', head: 'Flash sale', off: 'Up to 70% off', sub: 'Shoes, bags and watches until midnight.', cta: 'Grab yours', date: 'Ends 11:59 PM', web: 'shop.example',
  }),
  sa('sale-grocery-bn', 'offerBurst', 'mint', 'hind-poppins', ['Grocery offer', 'মুদি পণ্যে অফার'], ['sale', 'grocery', 'food'], 'bn', {
    off: '২০%', note: 'ছাড়', kicker: 'সাপ্তাহিক অফার', head: 'তাজা ফল ও সবজি', price: '৳৯৯ থেকে', cta: 'হোম ডেলিভারি', web: 'bazar.example',
  }),
  sa('sale-furniture', 'sidePhoto', 'terracotta', 'dmserif-dmsans', ['Furniture sale', 'ফার্নিচার সেল'], ['sale', 'furniture', 'home'], 'en', {
    kicker: 'End of season', head: 'Solid wood, softer prices', sub: 'Chairs, side tables and bookshelves made in Bangladesh.', price: '30% off', cta: 'See the collection',
  }, 'fb-portrait'),
  sa('sale-books-bn', 'diagonalSplit', 'royal', 'notoserif-hind', ['Book fair discount', 'বইমেলার ছাড়'], ['sale', 'books', 'fair'], 'bn', {
    kicker: 'বইমেলা উপলক্ষে', head: 'সব বইয়ে ২৫% ছাড়', sub: 'অনলাইনে অর্ডারে ফ্রি ডেলিভারি।', items: ['নতুন উপন্যাস ও কবিতা', 'শিশুদের ছবির বই', 'প্রতি অর্ডারে বুকমার্ক উপহার'], icons: ['lucide:book-open', 'lucide:baby', 'lucide:gift'], cta: 'অর্ডার করুন',
  }),
  sa('sale-story-sneakers', 'storyStack', 'lime', 'anton-roboto', ['Sneaker drop story', 'স্নিকার সেল স্টোরি'], ['sale', 'shoes', 'story'], 'en', {
    kicker: 'New drop', head: 'Run the city', sub: 'Lightweight sneakers in five colours. 15% off for the first 100 orders.', cta: 'Swipe up to shop',
  }, 'story'),
];
