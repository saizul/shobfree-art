/** Posters, flyers, invitations, wedding cards, certificates, tickets. */
import { def } from './def.ts';

const po = def('poster');
const fl = def('flyer');
const iv = def('invitation');
const wd = def('wedding');
const ce = def('certificate');
const tk = def('event-ticket');

export const POSTER = [
  po('po-music-fest', 'posterEvent', 'dusk', 'bebas-inter', ['Music festival poster', 'সংগীত উৎসবের পোস্টার'], ['poster', 'music', 'festival'], 'en', {
    kicker: 'Dhaka Indie Nights · Vol. 3', head: 'Sound of the city', sub: 'Six bands, one open-air stage and food stalls all evening.', date: 'Saturday 14 March', time: 'Gates open 4 PM', place: 'Rabindra Sarobar, Dhanmondi', price: 'Free entry', items: ['Megh Mallar', 'Nodir Gaan', 'Kite Runners', 'Sohor'], brand: 'Dhaka Indie Nights', web: 'indienights.example',
  }),
  po('po-swiss-talk', 'posterSwiss', 'mono', 'grotesk-plex', ['Design talk poster', 'ডিজাইন আলোচনার পোস্টার'], ['poster', 'talk', 'design'], 'en', {
    note: '24', head: 'Type, Bangla and the screen', sub: 'An evening talk on designing readable Bangla interfaces, with live examples and Q&A.', date: '24 April 2026', time: '6:30 PM', place: 'Community Auditorium', web: 'designtalks.example',
  }),
  po('po-book-fair-bn', 'posterEvent', 'boishakh', 'notoserif-hind', ['Book fair poster', 'বইমেলার পোস্টার'], ['poster', 'books', 'fair'], 'bn', {
    kicker: 'জেলা বইমেলা ২০২৬', head: 'বইয়ের সাথে বসন্ত', sub: 'শতাধিক প্রকাশনী, লেখকের আড্ডা আর শিশু কর্নার।', date: '১–১৫ ফেব্রুয়ারি', time: 'বিকাল ৩টা – রাত ৯টা', place: 'জেলা স্টেডিয়াম প্রাঙ্গণ', price: 'প্রবেশ ফ্রি', brand: 'জেলা প্রশাসন', web: 'boimela.example',
  }),
  po('po-minimal-exhibit', 'posterMinimal', 'ivory', 'cormorant-vibes', ['Exhibition poster', 'প্রদর্শনীর পোস্টার'], ['poster', 'art', 'exhibition'], 'en', {
    kicker: 'Solo exhibition', head: 'Quiet rivers', sub: 'Watercolours of the Padma and the Jamuna by Shirin Akter.', date: '2 – 20 May', place: 'Gallery Chitrak',
  }),
  po('po-cleanup-bn', 'posterMinimal', 'mint', 'anek-montserrat', ['Clean-up drive poster', 'পরিচ্ছন্নতা অভিযানের পোস্টার'], ['poster', 'community', 'environment'], 'bn', {
    kicker: 'স্বেচ্ছাসেবক আহ্বান', head: 'চলো পাড়া পরিষ্কার করি', sub: 'গ্লাভস ও ব্যাগ আমরা দেব, আপনি শুধু আসুন।', date: 'শনিবার সকাল ৮টা', place: 'মসজিদ মোড়',
  }, 'a4'),
  po('po-swiss-run', 'posterSwiss', 'sunshine', 'anton-roboto', ['Fun run poster', 'দৌড় প্রতিযোগিতার পোস্টার'], ['poster', 'sport', 'run'], 'en', {
    note: '5K', head: 'Run for clean air', sub: 'A family fun run along Hatirjheel. Medals for every finisher and a tree planted for each runner.', date: 'Friday 6 March', time: '6:30 AM start', place: 'Hatirjheel amphitheatre', web: 'cleanairrun.example',
  }),
];

export const FLYER = [
  fl('fl-cleaning', 'flyerServices', 'ocean', 'poppins-dmsans', ['Cleaning service flyer', 'ক্লিনিং সার্ভিস ফ্লায়ার'], ['flyer', 'service', 'home'], 'en', {
    kicker: 'Home & office', head: 'Sparkling clean, every time', sub: 'Trained, verified staff. Eco-friendly products. Book in two minutes.', items: ['Deep home cleaning', 'Kitchen & bathroom', 'Sofa & carpet wash', 'Office cleaning', 'Move-in / move-out', 'Pest control'], icons: ['lucide:house', 'lucide:sparkles', 'lucide:brush', 'lucide:briefcase', 'lucide:truck', 'lucide:shield-check'], phone: '+880 1700 000000', web: 'jhakjhake.example', place: 'Dhaka & Chattogram',
  }),
  fl('fl-coaching-bn', 'flyerServices', 'royal', 'hind-poppins', ['Coaching centre flyer', 'কোচিং সেন্টারের ফ্লায়ার'], ['flyer', 'education', 'coaching'], 'bn', {
    kicker: 'ভর্তি চলছে', head: 'স্বপ্নের পথে প্রথম ধাপ', sub: 'এসএসসি ও এইচএসসি শিক্ষার্থীদের জন্য বিশেষ ব্যাচ।', items: ['গণিত', 'পদার্থবিজ্ঞান', 'রসায়ন', 'জীববিজ্ঞান', 'ইংরেজি', 'আইসিটি'], icons: ['lucide:target', 'lucide:zap', 'lucide:flame', 'lucide:leaf', 'lucide:languages', 'lucide:laptop'], phone: '০১৯০০-০০০০০০', web: 'shopnopath.example', place: 'মিরপুর ১০, ঢাকা',
  }),
  fl('fl-menu-cafe', 'flyerMenu', 'terracotta', 'dmserif-dmsans', ['Cafe menu flyer', 'ক্যাফে মেনু'], ['flyer', 'menu', 'cafe'], 'en', {
    kicker: 'Kettle & Co.', head: 'Menu', items: ['Espresso|৳180', 'Cappuccino|৳260', 'Cold brew|৳280', 'Masala chai|৳120', 'Lemon tea|৳90', 'Banana bread|৳220', 'Cinnamon bun|৳240', 'Chicken sandwich|৳350'], phone: '+880 1800 000000', place: 'House 9, Road 2, Banani',
  }),
  fl('fl-menu-bn', 'flyerMenu', 'puja', 'galada-hind', ['Restaurant menu (Bangla)', 'রেস্তোরাঁর মেনু'], ['flyer', 'menu', 'restaurant'], 'bn', {
    kicker: 'ঘরোয়া রান্নাঘর', head: 'আজকের মেনু', items: ['সাদা ভাত|৳৪০', 'মুরগির ঝোল|৳১৮০', 'রুই মাছ ভুনা|৳২২০', 'আলু ভর্তা|৳৪০', 'বেগুন ভাজা|৳৫০', 'ডাল|৳৩০', 'খিচুড়ি|৳১২০', 'ফিরনি|৳৬০'], phone: '০১৫০০-০০০০০০', place: 'মোহাম্মদপুর টাউন হল',
  }),
  fl('fl-fitness', 'flyerServices', 'lime', 'oswald-sourcesans', ['Gym flyer', 'জিম ফ্লায়ার'], ['flyer', 'fitness', 'gym'], 'en', {
    kicker: 'Iron Yard Gym', head: 'First month half price', sub: 'Open 6 AM to 11 PM with separate ladies’ hours.', items: ['Strength training', 'Yoga & stretching', 'Personal coaching', 'Cardio zone'], icons: ['lucide:dumbbell', 'lucide:heart', 'lucide:users', 'lucide:zap'], phone: '+880 1600 000000', web: 'ironyard.example', place: 'Uttara Sector 7',
  }, 'a4'),
  fl('fl-tailor-bn', 'flyerServices', 'blush', 'baloo-hind', ['Tailoring flyer', 'দর্জির দোকানের ফ্লায়ার'], ['flyer', 'tailor', 'fashion'], 'bn', {
    kicker: 'নিখুঁত মাপে', head: 'সেলাই ঘর', sub: 'ঈদের অর্ডার নেওয়া চলছে, ৭ দিনে ডেলিভারি।', items: ['ব্লাউজ ও কামিজ', 'পাঞ্জাবি', 'বাচ্চাদের পোশাক', 'অল্টারেশন'], icons: ['lucide:scissors', 'lucide:shirt', 'lucide:baby', 'lucide:wrench'], phone: '০১৬০০-০০০০০০', place: 'নিউ মার্কেট, ঢাকা',
  }),
];

export const INVITATION = [
  iv('iv-classic-dinner', 'inviteClassic', 'ivory', 'cinzel-garamond', ['Dinner invitation', 'নৈশভোজের আমন্ত্রণ'], ['invitation', 'dinner', 'formal'], 'en', {
    kicker: 'The pleasure of your company is requested at', head: 'A Dinner Evening', head2: 'in honour of our 25th year', sub: 'Join us for an evening of food, music and old friends.', date: 'Friday, 22 May 2026 · 7:30 PM', place: 'Lakeview Hotel Ballroom, Gulshan, Dhaka', note: 'RSVP by 15 May · +880 1700 000000',
  }),
  iv('iv-aqiqah-bn', 'inviteArch', 'mint', 'notoserif-hind', ['Aqiqah invitation', 'আকিকার দাওয়াত'], ['invitation', 'aqiqah', 'family'], 'bn', {
    kicker: 'আকিকা অনুষ্ঠানের দাওয়াত', head: 'আমাদের ছোট্ট আয়ানের আকিকা', sub: 'আল্লাহর রহমতে আমাদের ঘর আলো করে এসেছে আয়ান। দোয়া ও শুভকামনায় আপনার উপস্থিতি কামনা করি।', date: 'শুক্রবার, ১২ জুন · দুপুর ১টা', place: 'বাসা ৭, রোড ৩, ধানমন্ডি',
  }),
  iv('iv-modern-launch', 'inviteModern', 'midnight', 'grotesk-plex', ['Launch party invitation', 'লঞ্চ পার্টির আমন্ত্রণ'], ['invitation', 'launch', 'party'], 'en', {
    kicker: 'You are invited', head: 'Launch night', sub: 'Be the first to try our new app. Snacks, music and a short demo.', date: 'Thursday 9 April', time: '7 PM onwards', place: 'Level 12, Skyline Tower', note: 'RSVP: hello@lipi.example',
  }),
  iv('iv-classic-bn', 'inviteClassic', 'blush', 'tiro-cormorant', ['Housewarming invitation', 'গৃহপ্রবেশের দাওয়াত'], ['invitation', 'housewarming', 'family'], 'bn', {
    kicker: 'সাদর আমন্ত্রণ', head: 'নতুন বাড়িতে', head2: 'গৃহপ্রবেশ ও মিলাদ মাহফিল', sub: 'আপনার উপস্থিতি আমাদের আনন্দকে পূর্ণ করবে।', date: 'শনিবার, ৪ এপ্রিল · সন্ধ্যা ৬টা', place: 'শান্তিনীড়, বাসা ১৫, সেক্টর ৪, উত্তরা',
  }),
  iv('iv-arch-baby', 'inviteArch', 'candy', 'fredoka-nunito', ['Baby shower invitation', 'বেবি শাওয়ার আমন্ত্রণ'], ['invitation', 'baby shower', 'party'], 'en', {
    kicker: 'Please join us for a', head: 'Baby shower for Tania', sub: 'Tea, sweets and lots of good advice for the new parents.', date: 'Sunday 17 May · 4 PM', place: 'Tania’s home, Banani',
  }),
  iv('iv-modern-graduation-bn', 'inviteModern', 'sky', 'anek-montserrat', ['Graduation party invitation', 'স্নাতক উদযাপনের আমন্ত্রণ'], ['invitation', 'graduation', 'party'], 'bn', {
    kicker: 'স্নাতক উদযাপন', head: 'রাফির গ্র্যাজুয়েশন পার্টি', sub: 'চার বছরের পরিশ্রমের আনন্দ ভাগ করে নিতে আসুন।', date: 'শুক্রবার, ১০ জুলাই', time: 'সন্ধ্যা ৭টা', place: 'রুফটপ ক্যাফে, মিরপুর ২', note: 'উপস্থিতি জানাতে: ০১৭০০-০০০০০০',
  }),
];

export const WEDDING = [
  wd('wd-floral-both', 'weddingFloral', 'blush', 'tiro-cormorant', ['Floral wedding card', 'ফুলেল বিয়ের কার্ড'], ['wedding', 'floral', 'bilingual'], 'both', {
    kicker: 'Together with their families', head: 'Nabila & Arif', head2: 'নাবিলা ও আরিফ', sub: 'request the honour of your presence at their wedding', date: 'Friday, 18 December 2026 · 7 PM', place: 'Lakeside Convention Hall, Dhaka',
  }),
  wd('wd-alpana-bn', 'weddingAlpana', 'boishakh', 'notoserif-hind', ['Bangla wedding card', 'বাংলা বিয়ের কার্ড'], ['wedding', 'bangla', 'traditional'], 'bn', {
    kicker: 'শুভ বিবাহ', head: 'তানিয়া ও সৌরভ', sub: 'আমাদের পরিবারের এই শুভক্ষণে আপনার সপরিবারে উপস্থিতি ও আশীর্বাদ প্রার্থনা করি।', date: 'শুক্রবার, ৫ ফাল্গুন ১৪৩৩', place: 'অনন্যা কমিউনিটি সেন্টার, চট্টগ্রাম',
  }),
  wd('wd-paisley-holud', 'weddingPaisley', 'crimson', 'galada-hind', ['Gaye holud card', 'গায়ে হলুদের কার্ড'], ['wedding', 'holud', 'mehndi'], 'both', {
    kicker: 'গায়ে হলুদ', head: 'Holud Night', head2: 'মিম ও রাকিব', sub: 'হলুদ, মেহেদি আর গানে ভরা এক সন্ধ্যায় আপনাকে আমন্ত্রণ।', date: 'বৃহস্পতিবার, ১৭ ডিসেম্বর · সন্ধ্যা ৬টা', place: 'বাসার ছাদে, কলাবাগান',
  }),
  wd('wd-floral-en', 'weddingFloral', 'ivory', 'cinzel-garamond', ['Classic wedding invitation', 'ক্লাসিক বিয়ের দাওয়াত'], ['wedding', 'classic', 'english'], 'en', {
    kicker: 'Mr & Mrs Hossain invite you to celebrate the wedding of', head: 'Sadia & Imran', sub: 'Dinner and celebration to follow.', date: 'Saturday, 9 January 2027 · 6 PM', place: 'Hillview Grand Ballroom, Chattogram',
  }),
  wd('wd-alpana-reception', 'weddingAlpana', 'puja', 'tiro-noto', ['Reception card', 'বউভাতের কার্ড'], ['wedding', 'reception', 'bouvat'], 'bn', {
    kicker: 'বউভাত', head: 'আমাদের পরিবারে নতুন সদস্য', sub: 'নবদম্পতিকে আশীর্বাদ জানাতে প্রীতিভোজে আপনাকে সাদর আমন্ত্রণ।', date: 'রবিবার, ২০ ডিসেম্বর · দুপুর ১টা', place: 'রাজমহল কনভেনশন হল, সিলেট',
  }),
  wd('wd-paisley-en', 'weddingPaisley', 'royal', 'cormorant-vibes', ['Paisley wedding card', 'পেইসলি বিয়ের কার্ড'], ['wedding', 'paisley', 'night'], 'en', {
    kicker: 'Save the date', head: 'Ruhi & Tanvir', sub: 'We are getting married. Formal invitation to follow.', date: '14 · 02 · 2027', place: 'Sylhet',
  }),
];

export const CERTIFICATE = [
  ce('ce-classic-achievement', 'certClassic', 'ivory', 'cinzel-garamond', ['Certificate of achievement', 'কৃতিত্বের সনদ'], ['certificate', 'achievement', 'award'], 'en', {
    head: 'Certificate of Achievement', kicker: 'This certificate is proudly presented to', name: 'Farzana Rahman', sub: 'for outstanding performance in the National Science Olympiad 2026, Dhaka division.', items: ['Dr. Kamal Uddin|Principal', 'Nasrin Akter|Head of Science'], date: 'Awarded on 15 March 2026',
  }),
  ce('ce-modern-course', 'certModern', 'slate', 'jakarta-jakarta', ['Course completion certificate', 'কোর্স সমাপ্তির সনদ'], ['certificate', 'course', 'training'], 'en', {
    kicker: 'Certificate of completion', head: 'Web Design Fundamentals', role: 'This certifies that', name: 'Tanvir Ahmed', sub: 'has completed the 8-week course with 24 hours of live classes and a final project.', items: ['Nadia Islam|Lead instructor', 'Rafiq Hasan|Director'], date: 'Issued 30 April 2026 · ID WD-2026-0142',
  }),
  ce('ce-badge-bn', 'certBadge', 'emerald', 'notoserif-hind', ['Bangla certificate', 'সনদপত্র'], ['certificate', 'bangla', 'school'], 'bn', {
    head: 'সনদপত্র', kicker: 'এই মর্মে প্রত্যয়ন করা যাচ্ছে যে', name: 'মোছাঃ সুমাইয়া খাতুন', sub: 'বার্ষিক ক্রীড়া প্রতিযোগিতা ২০২৬-এ ১০০ মিটার দৌড়ে প্রথম স্থান অর্জন করেছে।', items: ['মোঃ আব্দুল করিম|প্রধান শিক্ষক', 'রাশেদা বেগম|ক্রীড়া শিক্ষক'], date: 'তারিখ: ১০ মার্চ ২০২৬',
  }),
  ce('ce-classic-volunteer', 'certClassic', 'forest', 'playfair-lato', ['Volunteer certificate', 'স্বেচ্ছাসেবক সনদ'], ['certificate', 'volunteer', 'appreciation'], 'en', {
    head: 'Certificate of Appreciation', kicker: 'With gratitude to', name: 'Arif Chowdhury', sub: 'for 120 hours of volunteer service during the 2026 flood relief programme.', items: ['Selina Haque|Programme lead', 'Mahmud Karim|Chairperson'], date: 'Sylhet, 1 August 2026', icon: 'lucide:heart-handshake',
  }),
  ce('ce-modern-bn', 'certModern', 'sky', 'anek-montserrat', ['Training certificate (Bangla)', 'প্রশিক্ষণ সনদ'], ['certificate', 'training', 'bangla'], 'bn', {
    kicker: 'প্রশিক্ষণ সমাপ্তি সনদ', head: 'ফ্রিল্যান্সিং ও ডিজিটাল মার্কেটিং', role: 'এই মর্মে প্রত্যয়ন করা যাচ্ছে যে', name: 'মোঃ রাকিবুল হাসান', sub: 'তিন মাসের প্রশিক্ষণ সফলভাবে সম্পন্ন করেছেন।', items: ['শাহানা পারভীন|প্রশিক্ষক', 'জাহিদ হোসেন|পরিচালক'], date: 'তারিখ: ৩০ জুন ২০২৬',
  }),
  ce('ce-badge-employee', 'certBadge', 'royal', 'cinzel-garamond', ['Employee of the month', 'মাসসেরা কর্মী'], ['certificate', 'employee', 'award'], 'en', {
    head: 'Employee of the Month', kicker: 'Presented to', name: 'Shirin Sultana', sub: 'for exceptional customer care and teamwork in March 2026.', items: ['Imran Kabir|CEO', 'Laila Noor|HR Manager'], date: 'Padma Logistics · March 2026', icon: 'lucide:crown',
  }),
];

export const TICKET = [
  tk('tk-concert', 'ticketGlow', 'dusk', 'bebas-inter', ['Concert ticket', 'কনসার্ট টিকিট'], ['ticket', 'concert', 'music'], 'en', {
    kicker: 'Live in Dhaka', head: 'Monsoon Sessions', sub: 'Megh Mallar · Nodir Gaan · Sohor', date: 'Fri 17 July · 7 PM', place: 'Riverside Hall 4', items: ['No. 0427'], web: 'monsoon.example',
  }),
  tk('tk-stub-conference', 'ticketStub', 'sky', 'grotesk-plex', ['Conference pass', 'কনফারেন্স পাস'], ['ticket', 'conference', 'pass'], 'en', {
    kicker: 'Delegate pass', head: 'Bangla Tech Summit 2026', date: '22–23 Oct', time: '9 AM', place: 'City Convention Centre', note: 'DELEGATE', price: 'Day 1+2', items: ['Hall A · Row 4'],
  }),
  tk('tk-stub-drama-bn', 'ticketStub', 'boishakh', 'notoserif-hind', ['Drama ticket (Bangla)', 'নাটকের টিকিট'], ['ticket', 'theatre', 'drama'], 'bn', {
    kicker: 'মঞ্চনাটক', head: 'নীলদর্পণ', date: '১২ মে', time: 'সন্ধ্যা ৭টা', place: 'টাউন হল মিলনায়তন', note: 'প্রবেশপত্র', price: '৳৩০০', items: ['আসন: গ-১২'],
  }),
  tk('tk-glow-party-bn', 'ticketGlow', 'royal', 'baloo-hind', ['Party pass (Bangla)', 'পার্টি পাস'], ['ticket', 'party', 'night'], 'bn', {
    kicker: 'চাঁদরাতের আড্ডা', head: 'মেহেদি নাইট', sub: 'গান, মেহেদি আর ফুচকা', date: 'চাঁদরাত · রাত ৮টা', place: 'লেকসাইড ক্লাব', items: ['নং ০০৮৮'],
  }),
  tk('tk-stub-match', 'ticketStub', 'lime', 'anton-roboto', ['Match ticket', 'খেলার টিকিট'], ['ticket', 'sport', 'football'], 'en', {
    kicker: 'Club league final', head: 'Dhaka FC vs Port City', date: 'Sat 28 Nov', time: '4 PM', place: 'City Stadium', note: 'GATE 3', price: '৳500', items: ['Block C · Seat 18'],
  }),
  tk('tk-glow-film', 'ticketGlow', 'midnight', 'dmserif-dmsans', ['Film screening ticket', 'চলচ্চিত্র প্রদর্শনীর টিকিট'], ['ticket', 'film', 'cinema'], 'en', {
    kicker: 'Rooftop cinema', head: 'Short Film Night', sub: 'Seven new films from Bangladeshi directors', date: 'Sun 6 Dec · 8 PM', place: 'Garden Terrace, Dhanmondi', items: ['No. 0112'],
  }),
];
