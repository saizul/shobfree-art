/**
 * WP10-C: new print & document templates (posters, flyers, notices, menus, price boards, invitations, wedding,
 * business cards, resumes, certificates, decks, tickets). All copy is original; people, businesses, phone numbers
 * (0170000…), e-mails and sites (*.example) are fictional.
 */
import type { Entry } from '../catalog.ts';
import type { Copy, Job } from '../copy.ts';
import { def } from './def.ts';


const po = def('poster');
const fl = def('flyer');
const iv = def('invitation');
const wd = def('wedding');
const bc = def('business-card');
const cv = def('resume');
const ce = def('certificate');
const pr = def('presentation');
const tk = def('event-ticket');
// WP13-B: menus, price boards and notices moved to their own categories (taxonomy v1.2)
const mn = def('menu');
const pl = def('price-list');
const nt = def('notice');

/* ---------------- posters ---------------- */
export const POSTER2: Entry[] = [
  po('po2-cricket-cup-bn', 'p2PosterTournament', 'flag', 'anek-montserrat', ['Cricket tournament poster', 'ক্রিকেট টুর্নামেন্টের পোস্টার'], ['poster', 'cricket', 'sports', 'tournament'], 'bn', {
    kicker: 'আন্তঃমহল্লা ক্রিকেট', head: 'শীতকালীন কাপ ২০২৬', sub: 'প্রথম রাউন্ডের খেলা', price: '১ম পুরস্কার ৳৫০,০০০', items: ['দক্ষিণপাড়া একাদশ|নদীর ধার টাইগার্স|শুক্র, সকাল ৯টা', 'স্টেশন রোড কিংস|বটতলা ব্লাস্টার্স|শুক্র, দুপুর ২টা', 'মাঠপাড়া রাইডার্স|নতুন বাজার স্টার্স|শনি, সকাল ৯টা', 'কলেজ রোড ক্লাব|পুরান হাট ইউনাইটেড|শনি, দুপুর ২টা'], place: 'উপজেলা স্টেডিয়াম মাঠ', phone: '০১৭০০-০০০০০০',
  }),
  po('po2-football-league', 'p2PosterTournament', 'midnight', 'oswald-sourcesans', ['Football league poster', 'ফুটবল লিগের পোস্টার'], ['poster', 'football', 'sports', 'league'], 'en', {
    kicker: 'Corporate five-a-side', head: 'Office League 2026', sub: 'Group stage fixtures', price: 'Trophy + ৳1,00,000', items: ['Data Dragons|Ledger Lions|Fri 7:00 PM', 'Pixel United|Cargo Kings|Fri 8:00 PM', 'Code Rovers|Brick FC|Sat 7:00 PM', 'Ink Athletic|Sales Strikers|Sat 8:00 PM', 'Night Shift FC|HR Hotshots|Sun 7:00 PM'], place: 'Turf Arena, Bashundhara', phone: '+880 1700 000000',
  }),
  po('po2-admission-bn', 'p2PosterAdmission', 'royal', 'baloo-hind', ['Coaching admission poster', 'কোচিং ভর্তির পোস্টার'], ['poster', 'coaching', 'admission', 'education'], 'bn', {
    brand: 'আলোকবর্তিকা একাডেমি', head: 'ভর্তি চলছে!', sub: 'এসএসসি ২০২৭ ব্যাচ · অভিজ্ঞ শিক্ষক · সাপ্তাহিক পরীক্ষা', off: 'প্রথম মাস ৫০% ছাড়', items: ['গণিত|সপ্তাহে ৩ দিন', 'পদার্থবিজ্ঞান|ল্যাব ক্লাসসহ', 'রসায়ন|অধ্যায়ভিত্তিক নোট', 'জীববিজ্ঞান|চিত্রসহ ব্যাখ্যা', 'ইংরেজি|গ্রামার ও রাইটিং', 'আইসিটি|হাতে-কলমে প্রোগ্রামিং'], icons: ['lucide:calculator', 'lucide:atom', 'lucide:flask-conical', 'lucide:microscope', 'lucide:languages', 'lucide:laptop'], phone: '০১৭০০-০০০০০০, ০১৮০০-০০০০০০', place: 'বাড়ি ১২, রোড ৪, মিরপুর ১০', time: 'বিকাল ৩টা – রাত ৮টা', web: 'alokbortika.example',
  }),
  po('po2-admission-school', 'p2PosterAdmission', 'sky', 'poppins-dmsans', ['School admission poster', 'স্কুল ভর্তির পোস্টার'], ['poster', 'school', 'admission', 'kids'], 'en', {
    brand: 'Green Meadow School', head: 'Admissions open for 2027', sub: 'Play group to Class 8 · English and Bangla versions · Small classes of 25', off: 'No admission fee till 31 Dec', items: ['Play group & nursery|Learning through play', 'Primary (1–5)|Reading and numeracy focus', 'Junior (6–8)|Science labs and clubs', 'Sports & arts|Daily activity period', 'Safe transport|GPS-tracked school bus', 'After-school care|Until 5 PM'], icons: ['lucide:baby', 'lucide:book-open', 'lucide:microscope', 'lucide:volleyball', 'lucide:bus', 'lucide:house'], phone: '+880 1700 000000', place: 'Sector 11, Uttara, Dhaka', time: 'Office: 9 AM – 4 PM', web: 'greenmeadow.example',
  }),
  nt('po2-notice-exam-bn', 'p2Notice', 'slate', 'notoserif-hind', ['School exam notice', 'পরীক্ষার নোটিশ'], ['poster', 'notice', 'school', 'exam'], 'bn', {
    brand: 'নবারুণ উচ্চ বিদ্যালয়', place: 'স্থাপিত ১৯৭২ · কলেজ রোড, ময়মনসিংহ', phone: '০১৭০০-০০০০০০', email: 'info@nobarun.example', kicker: 'নোটিশ', note: 'স্মারক নং: নউবি/২০২৬/১১৪', date: 'তারিখ: ১০ নভেম্বর ২০২৬', head: 'বিষয়: বার্ষিক পরীক্ষা ২০২৬-এর সময়সূচি', sub: 'এতদ্বারা সকল শিক্ষার্থী ও অভিভাবকদের জানানো যাচ্ছে যে, ষষ্ঠ থেকে নবম শ্রেণির বার্ষিক পরীক্ষা নিম্নলিখিত নিয়মে অনুষ্ঠিত হবে:', items: ['পরীক্ষা শুরু হবে ১ ডিসেম্বর, প্রতিদিন সকাল ১০টায়।', 'প্রবেশপত্র ছাড়া কাউকে পরীক্ষার হলে প্রবেশ করতে দেওয়া হবে না।', 'সকল বকেয়া বেতন ২৫ নভেম্বরের মধ্যে পরিশোধ করতে হবে।', 'বিস্তারিত সময়সূচি বিদ্যালয়ের নোটিশ বোর্ডে টাঙানো আছে।'], body: 'সংশ্লিষ্ট সকলকে বিষয়টি গুরুত্বের সাথে বিবেচনা করার জন্য অনুরোধ করা হলো।', name: 'মোঃ আব্দুল করিম', role: 'প্রধান শিক্ষক', icon: 'lucide:school',
  }, 'a4'),
  nt('po2-notice-office', 'p2Notice', 'ivory', 'dmserif-dmsans', ['Office notice', 'অফিস নোটিশ'], ['poster', 'notice', 'office', 'holiday'], 'en', {
    brand: 'Meghna Textiles Ltd.', place: 'Plot 22, BSCIC Industrial Area, Narayanganj', phone: '+880 1700 000000', web: 'meghnatex.example', kicker: 'NOTICE', note: 'Ref: HR/ADM/2026/37', date: 'Date: 20 November 2026', head: 'Subject: Winter working hours and annual picnic', sub: 'All employees are informed that the following arrangements will apply from 1 December 2026:', items: ['Office hours will be 9:00 AM to 5:30 PM until 28 February.', 'The factory canteen will serve breakfast from 8:15 AM.', 'The annual staff picnic will be held on Friday, 19 December, at Mayurpankhi Resort.', 'Names for the picnic must reach the HR desk by 10 December.'], body: 'Thank you for your cooperation.', name: 'Farhana Yasmin', role: 'Head of Human Resources', icon: 'lucide:building',
  }, 'a4'),
  po('po2-block-talk', 'p2PosterBlock', 'paper', 'grotesk-plex', ['Tech talk poster', 'টেক আলোচনার পোস্টার'], ['poster', 'talk', 'tech', 'event'], 'en', {
    kicker: 'Open evening · Free', head: 'Build it in Bangla', sub: 'Three short talks on making apps, keyboards and voice tools that work for 230 million Bangla speakers.', date: 'Thu 12 March', time: '6:00 – 8:30 PM', place: 'Innovation Hub, Karwan Bazar', labels: { date: 'When', time: 'Time', place: 'Where' }, cta: 'Register free', brand: 'Dhaka Dev Circle', web: 'devcircle.example',
  }),
  po('po2-block-bloodcamp-bn', 'p2PosterBlock', 'boishakh', 'anek-montserrat', ['Blood donation camp poster', 'রক্তদান কর্মসূচির পোস্টার'], ['poster', 'blood donation', 'health', 'campaign'], 'bn', {
    kicker: 'স্বেচ্ছায় রক্তদান কর্মসূচি', head: 'এক ব্যাগ রক্ত, একটি জীবন', sub: '১৮ থেকে ৬০ বছর বয়সী সুস্থ যে কেউ রক্ত দিতে পারেন। রক্তদাতাদের জন্য থাকছে ফ্রি স্বাস্থ্য পরীক্ষা ও নাস্তা।', date: 'শুক্রবার, ৬ মার্চ', time: 'সকাল ৯টা – বিকাল ৪টা', place: 'কলেজ অডিটোরিয়াম', labels: { date: 'কবে', time: 'সময়', place: 'কোথায়' }, cta: 'নাম লেখান', brand: 'জীবনধারা স্বেচ্ছাসেবী সংগঠন', web: '০১৭০০-০০০০০০',
  }),
  po('po2-block-plant-bn', 'p2PosterBlock', 'mint', 'baloo-hind', ['Tree planting poster', 'বৃক্ষরোপণ কর্মসূচির পোস্টার'], ['poster', 'tree', 'environment', 'campaign'], 'bn', {
    kicker: 'সবুজ পাড়া অভিযান', head: 'একটি গাছ, অনেক ছায়া', sub: 'পাড়ার রাস্তার দুই ধারে ৫০০টি ফলজ ও বনজ চারা রোপণ করা হবে। চারা ও সার আমরা দেব, আপনি শুধু হাত লাগান।', date: '১৫ জুলাই, বুধবার', time: 'সকাল ৮টা', place: 'ঈদগাহ মাঠ থেকে শুরু', labels: { date: 'তারিখ', time: 'সময়', place: 'স্থান' }, cta: 'যোগ দিন', brand: 'তরুণ সংঘ', web: 'sobujpara.example',
  }, 'a4'),
  po('po2-orbs-concert', 'p2PosterOrbs', 'dusk', 'bebas-inter', ['Concert poster', 'কনসার্টের পোস্টার'], ['poster', 'concert', 'music', 'night'], 'en', {
    kicker: 'Winter open-air concert', head: 'Night of Strings', sub: 'Folk, fusion and classical guitar under the stars. Bring a blanket.', items: ['Ektara Collective', 'Dotara Duo', 'The River Room', 'Sitar & Sons'], date: 'Sat 17 Jan', time: '6 PM onward', place: 'Lake Park Stage',
  }),
  po('po2-orbs-seminar-bn', 'p2PosterOrbs', 'royal', 'mina-noto', ['Career seminar poster', 'ক্যারিয়ার সেমিনারের পোস্টার'], ['poster', 'seminar', 'career', 'students'], 'bn', {
    kicker: 'ফ্রি ক্যারিয়ার সেমিনার', head: 'ফ্রিল্যান্সিং: শুরু কোথা থেকে?', sub: 'অভিজ্ঞ ফ্রিল্যান্সারদের কাছ থেকে শুনুন প্রথম কাজ পাওয়ার বাস্তব কৌশল।', items: ['প্রোফাইল তৈরি', 'প্রথম ক্লায়েন্ট', 'পেমেন্ট ও কর', 'প্রশ্নোত্তর'], date: '২০ ডিসেম্বর', time: 'বিকাল ৩টা', place: 'জেলা শিল্পকলা একাডেমি',
  }, 'a4'),
  po('po2-orbs-film', 'p2PosterOrbs', 'ekushey', 'cinzel-garamond', ['Film screening poster', 'চলচ্চিত্র প্রদর্শনীর পোস্টার'], ['poster', 'film', 'screening', 'culture'], 'en', {
    kicker: 'Campus film club presents', head: 'Short Films by the River', sub: 'Six student films about life along the rivers of Bangladesh, followed by a talk with the directors.', items: ['Silt', 'Ferry at Dawn', 'Char', 'The Net Mender'], date: 'Wed 4 Feb', time: '5:30 PM', place: 'Seminar Hall 2',
  }),
];

/* ---------------- flyers ---------------- */
export const FLYER2: Entry[] = [
  pl('fl2-mfs-rates-bn', 'p2PriceTable', 'crimson', 'hind-poppins', ['Mobile banking agent rate board', 'মোবাইল ব্যাংকিং এজেন্ট রেট বোর্ড'], ['flyer', 'price list', 'mobile banking', 'agent'], 'bn', {
    kicker: 'এজেন্ট পয়েন্ট · খোলা সকাল ৮টা – রাত ১০টা', head: 'সার্ভিস চার্জ তালিকা', labels: { c1: 'সেবা', c2: 'চার্জ', c3: 'সীমা' }, items: ['ক্যাশ ইন|ফ্রি|৳৩০,০০০/দিন', 'ক্যাশ আউট (এজেন্ট)|৳১৮.৫০/হাজার|৳২৫,০০০/দিন', 'সেন্ড মানি|৳৫|৳২৫,০০০/দিন', 'মোবাইল রিচার্জ|ফ্রি|৳১,০০০/বার', 'বিদ্যুৎ বিল|৳১০|যেকোনো পরিমাণ', 'গ্যাস বিল|৳১০|যেকোনো পরিমাণ', 'স্কুল ফি জমা|ফ্রি|যেকোনো পরিমাণ'], note: 'চার্জ কোম্পানির নিয়ম অনুযায়ী পরিবর্তন হতে পারে। লেনদেনের রসিদ সংরক্ষণ করুন।', brand: 'মায়ের দোয়া টেলিকম', phone: '০১৭০০-০০০০০০', place: 'বাজার রোড, সাভার',
  }, 'a4'),
  pl('fl2-flexiload-bn', 'p2PriceTable', 'ocean', 'anek-montserrat', ['Recharge and bill pay price board', 'রিচার্জ ও বিল পেমেন্ট মূল্য তালিকা'], ['flyer', 'price list', 'recharge', 'shop'], 'bn', {
    kicker: 'এক জায়গায় সব সেবা', head: 'রিচার্জ ও বিল পেমেন্ট', icon: 'lucide:receipt', labels: { c1: 'সেবা', c2: 'সার্ভিস চার্জ' }, items: ['সব অপারেটরে রিচার্জ|ফ্রি', 'ইন্টারনেট প্যাকেজ|ফ্রি', 'বিদ্যুৎ বিল (প্রিপেইড)|৳৫', 'পানির বিল|৳১০', 'ট্রেনের টিকিট বুকিং|৳৩০', 'অনলাইন আবেদন ফরম|৳৫০', 'ফটোকপি (প্রতি পৃষ্ঠা)|৳২', 'রঙিন প্রিন্ট (প্রতি পৃষ্ঠা)|৳১৫'], note: 'বিল পরিশোধের পর এসএমএস রসিদ মিলিয়ে নিন।', brand: 'নিউ কম্পিউটার পয়েন্ট', phone: '০১৮০০-০০০০০০', place: 'স্টেশন রোড, টাঙ্গাইল',
  }, 'a4'),
  pl('fl2-salon-prices', 'p2PriceTable', 'blush', 'playfair-lato', ['Salon price list', 'পার্লারের মূল্য তালিকা'], ['flyer', 'price list', 'salon', 'beauty'], 'en', {
    kicker: 'Ladies only · Open 11 AM – 8 PM', head: 'Price list', icon: 'lucide:scissors', labels: { c1: 'Service', c2: 'Price', c3: 'Time' }, items: ['Hair cut & blow dry|৳600|45 min', 'Hair spa|৳1,200|60 min', 'Keratin treatment|৳4,500|3 hrs', 'Classic facial|৳1,000|50 min', 'Threading (full face)|৳250|20 min', 'Manicure & pedicure|৳1,400|75 min', 'Party make-up|৳2,500|60 min', 'Bridal package|from ৳12,000|4 hrs'], note: 'Book 24 hours ahead for bridal and keratin services. Prices include VAT.', brand: 'Rose & Thread Studio', phone: '+880 1700 000000', place: 'Road 27, Dhanmondi',
  }, 'a4'),
  pl('fl2-laundry-bn', 'p2PriceTable', 'sky', 'hind-poppins', ['Laundry price list', 'লন্ড্রির মূল্য তালিকা'], ['flyer', 'price list', 'laundry', 'service'], 'bn', {
    kicker: '২৪ ঘণ্টায় ডেলিভারি', head: 'লন্ড্রি রেট চার্ট', icon: 'lucide:shirt', labels: { c1: 'কাপড়', c2: 'ধোয়া + আয়রন', c3: 'শুধু আয়রন' }, items: ['শার্ট / টি-শার্ট|৳৪০|৳১৫', 'প্যান্ট|৳৪৫|৳১৫', 'পাঞ্জাবি|৳৬০|৳২০', 'শাড়ি (সুতি)|৳১০০|৳৪০', 'শাড়ি (সিল্ক, ড্রাই ওয়াশ)|৳২৫০|৳৬০', 'স্যুট (২ পিস)|৳৩৫০|৳১০০', 'বিছানার চাদর|৳৮০|৳৩০', 'কম্বল|৳৩০০|—'], note: 'বাসা থেকে ফ্রি পিক-আপ (৫০০ টাকার বেশি অর্ডারে)।', brand: 'ঝকঝকে লন্ড্রি', phone: '০১৯০০-০০০০০০', place: 'সেক্টর ৪, উত্তরা',
  }, 'a4'),
  mn('fl2-menu-cafe', 'p2MenuBoard', 'forest', 'cormorant-vibes', ['Cafe menu card', 'ক্যাফে মেনু কার্ড'], ['flyer', 'menu', 'cafe', 'coffee'], 'en', {
    kicker: 'Banyan Tree Cafe', head: 'Menu', sub: 'Slow coffee, fresh bakes, good company', items: ['#Coffee', 'Espresso|৳160', 'Flat white|৳260|Double shot, silky milk', 'Iced caramel latte|৳320', '#Tea', 'Milk tea|৳60', 'Ginger lemon tea|৳90', 'Masala chai|৳120|Our house spice mix', '#Bakes', 'Butter croissant|৳180', 'Date & walnut cake|৳220', 'Chocolate brownie|৳200', '#Savoury', 'Egg & cheese toastie|৳280', 'Chicken pesto sandwich|৳380|With side salad'], time: 'Open daily 8 AM – 11 PM', phone: '+880 1700 000000', place: 'Road 11, Banani',
  }, 'a4'),
  mn('fl2-menu-biryani-bn', 'p2MenuBoard', 'puja', 'galada-hind', ['Biryani house menu', 'বিরিয়ানি ঘরের মেনু'], ['flyer', 'menu', 'restaurant', 'biryani'], 'bn', {
    kicker: 'পুরান ঢাকার স্বাদ', head: 'হাজি বাড়ির হেঁশেল', sub: 'খাঁটি ঘি আর সুগন্ধি চালে রান্না', items: ['#বিরিয়ানি', 'কাচ্চি বিরিয়ানি (হাফ)|৳২২০', 'কাচ্চি বিরিয়ানি (ফুল)|৳৪০০', 'মোরগ পোলাও|৳২০০', 'তেহারি|৳১৬০', '#কাবাব', 'শামি কাবাব|৳৬০', 'চিকেন টিক্কা|৳১৮০', 'বটি কাবাব|৳১৫০', '#পানীয় ও ডেজার্ট', 'বোরহানি|৳৬০', 'লাচ্ছি|৳৮০', 'ফিরনি|৳৭০', 'জর্দা|৳৮০'], time: 'দুপুর ১২টা – রাত ১১টা', phone: '০১৭০০-০০০০০০', place: 'নাজিরা বাজার, ঢাকা',
  }, 'a4'),
  mn('fl2-menu-iftar-bn', 'p2MenuBoard', 'emerald', 'tiro-noto', ['Iftar menu card', 'ইফতার মেনু'], ['flyer', 'menu', 'iftar', 'ramadan'], 'bn', {
    kicker: 'রমজানের বিশেষ আয়োজন', head: 'ইফতার মেনু', sub: 'প্রতিদিন বিকাল ৪টা থেকে', items: ['#ইফতার প্লেটার', 'সিঙ্গেল প্লেটার|৳২৫০|ছোলা, পেঁয়াজু, বেগুনি, জিলাপি, খেজুর', 'ফ্যামিলি প্লেটার (৪ জন)|৳৯০০', '#ভাজাপোড়া', 'চিকেন কাটলেট|৳৮০', 'বেগুনি (৪ পিস)|৳৪০', 'আলুর চপ (৪ পিস)|৳৪০', '#শরবত', 'লেবুর শরবত|৳৫০', 'তোকমা দুধ|৳৯০', 'রুহ আফজা শরবত|৳৬০', '#ডেজার্ট', 'ফালুদা|৳১৫০', 'দই বড়া|৳১০০'], time: 'আগাম অর্ডারে হোম ডেলিভারি', phone: '০১৮০০-০০০০০০', place: 'চকবাজার, চট্টগ্রাম',
  }, 'a4'),
  mn('fl2-menu-pizza', 'p2MenuBoard', 'lime', 'alfa-worksans', ['Pizza menu card', 'পিৎজা মেনু'], ['flyer', 'menu', 'pizza', 'fast food'], 'en', {
    kicker: 'Wood-fired since 2019', head: 'Pizza Yard', sub: 'Hand-stretched dough, rested 48 hours', items: ['#Pizza (10 in)', 'Margherita|৳650', 'Spicy beef bhuna|৳890|Our desi favourite', 'Chicken tikka|৳850', 'Four cheese|৳920', '#Sides', 'Garlic bread|৳250', 'Loaded fries|৳320', 'Chicken wings (6)|৳420', '#Drinks', 'Mint lemonade|৳180', 'Cold coffee|৳220', 'Soft drink|৳80'], time: '1 PM – 12 AM', phone: '+880 1800 000000', place: 'Khulshi, Chattogram',
  }, 'a4'),
  fl('fl2-hero-realestate', 'p2FlyerHero', 'ivory', 'dmserif-dmsans', ['Apartment sale flyer', 'ফ্ল্যাট বিক্রয়ের ফ্লায়ার'], ['flyer', 'real estate', 'apartment', 'property'], 'en', {
    kicker: 'Ready to move', head: 'Lake-view homes in Bashundhara', sub: 'Only 12 apartments left in Block D. Visit our show flat every day from 10 AM.', items: ['1,450 sq ft · 3 bed · 3 bath', 'South-facing balconies', 'Rooftop garden & gym', 'Generator & 24/7 security', 'Two lifts, car parking'], icons: ['lucide:bed', 'lucide:sun', 'lucide:trees', 'lucide:shield-check', 'lucide:car'], price: '৳1.2 Cr', old: 'from', icon: 'lucide:key', cta: 'Book a visit', phone: '+880 1700 000000', web: 'lakeviewhomes.example',
  }, 'a4'),
  fl('fl2-hero-tutor-bn', 'p2FlyerHero', 'sunshine', 'baloo-fredoka', ['Home tutor flyer', 'গৃহশিক্ষকের ফ্লায়ার'], ['flyer', 'tutor', 'education', 'home'], 'bn', {
    kicker: 'অভিজ্ঞ গৃহশিক্ষক', head: 'বাসায় এসে পড়াব', sub: 'বুয়েটের শিক্ষার্থী, ৫ বছর পড়ানোর অভিজ্ঞতা। প্রথম সপ্তাহ ফ্রি ক্লাস।', items: ['ক্লাস ৬–১০ গণিত ও বিজ্ঞান', 'ইংলিশ ভার্সন শিক্ষার্থী', 'সাপ্তাহিক মডেল টেস্ট', 'অভিভাবকের কাছে মাসিক রিপোর্ট'], icons: ['lucide:calculator', 'lucide:languages', 'lucide:clipboard-list', 'lucide:chart-line'], price: '৳৬,০০০', old: 'মাসিক', icon: 'lucide:graduation-cap', cta: 'আজই ফোন করুন', phone: '০১৭০০-০০০০০০',
  }),
  fl('fl2-hero-pharmacy', 'p2FlyerHero', 'mint', 'jakarta-jakarta', ['Pharmacy flyer', 'ফার্মেসির ফ্লায়ার'], ['flyer', 'pharmacy', 'health', 'delivery'], 'en', {
    kicker: 'Open 24 hours', head: 'Medicines at your door in 60 minutes', sub: 'Send a photo of your prescription and we handle the rest.', items: ['Genuine medicines, sealed packs', 'Free blood pressure check', 'Diabetes care corner', 'Baby care & mother essentials'], icons: ['lucide:pill', 'lucide:heart-pulse', 'lucide:activity', 'lucide:baby'], price: '10% off', old: 'first order', icon: 'lucide:stethoscope', cta: 'Order on phone', phone: '+880 1700 000000', web: 'shefa.example',
  }),
  fl('fl2-steps-freelance-bn', 'p2FlyerSteps', 'midnight', 'anek-montserrat', ['Training course flyer', 'প্রশিক্ষণ কোর্সের ফ্লায়ার'], ['flyer', 'course', 'training', 'freelancing'], 'bn', {
    kicker: '৩ মাসের হাতে-কলমে কোর্স', head: 'গ্রাফিক ডিজাইন শিখে আয় করুন', sub: 'অনলাইন ও অফলাইন দুই ব্যাচ, ছোট ক্লাস, আজীবন সাপোর্ট।', items: ['বেসিক শিখুন|রং, টাইপোগ্রাফি, লেআউট আর জনপ্রিয় ডিজাইন সফটওয়্যার।', 'প্রজেক্ট করুন|লোগো, সোশ্যাল পোস্ট, প্যাকেজিং — ১২টি আসল প্রজেক্ট।', 'পোর্টফোলিও বানান|মেন্টরের সাথে বসে নিজের কাজ সাজান।', 'কাজ খুঁজুন|মার্কেটপ্লেসে প্রোফাইল ও প্রথম প্রস্তাব লেখার কৌশল।'], cta: 'সিট মাত্র ২০টি', phone: '০১৭০০-০০০০০০', web: 'shikhi.example',
  }),
  fl('fl2-steps-clinic', 'p2FlyerSteps', 'ocean', 'poppins-dmsans', ['Clinic service flyer', 'ক্লিনিক সেবার ফ্লায়ার'], ['flyer', 'clinic', 'health', 'checkup'], 'en', {
    kicker: 'Family health check', head: 'Full check-up in one morning', sub: 'Book online, walk in fasting, leave with a doctor’s plan.', items: ['Book a slot|Choose a morning that suits you, any day except Friday.', 'Tests in one visit|Blood sugar, lipids, kidney, liver, ECG and eye screening.', 'See the doctor|A physician reviews every result with you the same day.', 'Your plan|Diet, exercise and follow-up written down for you to keep.'], cta: 'Package ৳3,500', phone: '+880 1700 000000', web: 'familycare.example',
  }),
  fl('fl2-steps-umrah-bn', 'p2FlyerSteps', 'forest', 'notoserif-hind', ['Travel agency flyer', 'ট্রাভেল এজেন্সির ফ্লায়ার'], ['flyer', 'travel', 'tour', 'agency'], 'bn', {
    kicker: 'পারিবারিক ভ্রমণ প্যাকেজ', head: 'সিলেট ও শ্রীমঙ্গল ৩ দিন', sub: 'চা-বাগান, লাউয়াছড়া বন আর জাফলংয়ের পাথর-জল, পরিবার নিয়ে নিশ্চিন্তে।', items: ['দিন ১: শ্রীমঙ্গল|চা-বাগান ঘোরা, সাত রঙের চা আর লাউয়াছড়ায় হাঁটা।', 'দিন ২: জাফলং|নৌকায় ডাউকি নদী, খাসিয়া পল্লী ও বিকেলে মালনীছড়া।', 'দিন ৩: রাতারগুল|জলাবন ঘুরে দুপুরের খাবার শেষে ঢাকায় ফেরা।'], cta: 'জনপ্রতি ৳৯,৫০০', phone: '০১৮০০-০০০০০০', web: 'ghuri.example',
  }),
];

/* ---------------- invitations ---------------- */
export const INVITATION2: Entry[] = [
  iv('iv2-iftar-office-bn', 'p2InviteIftar', 'royal', 'notoserif-hind', ['Iftar party invitation', 'ইফতার মাহফিলের দাওয়াত'], ['invitation', 'iftar', 'ramadan', 'office'], 'bn', {
    kicker: 'পবিত্র রমজান উপলক্ষে', head: 'ইফতার ও দোয়া মাহফিল', sub: 'আমাদের সহকর্মী, ক্রেতা ও শুভানুধ্যায়ীদের সাথে এক সন্ধ্যা। আপনার উপস্থিতি একান্তভাবে কামনা করি।', items: ['তারিখ|শুক্রবার, ২০ মার্চ', 'দোয়া|বিকাল ৫টা ৩০ মিনিট', 'ইফতার|সন্ধ্যা ৬টা ১২ মিনিট'], place: 'রূপসী কনভেনশন হল, খিলগাঁও', brand: 'আয়োজনে: নীলাচল ট্রেডার্স পরিবার',
  }),
  iv('iv2-iftar-family', 'p2InviteIftar', 'emerald', 'cinzel-garamond', ['Family iftar invitation', 'পারিবারিক ইফতারের দাওয়াত'], ['invitation', 'iftar', 'ramadan', 'family'], 'en', {
    kicker: 'You are warmly invited to', head: 'An Iftar Evening', sub: 'Break the fast with us — family, friends and neighbours around one table.', items: ['Date|Saturday, 7 March', 'Maghrib|6:09 PM', 'Dinner|After prayers'], place: 'The Rahman House, Road 5, Mohammadpur', brand: 'Kindly reply to Sabrina · +880 1700 000000',
  }),
  iv('iv2-aqiqah-girl-bn', 'p2InviteBaby', 'candy', 'tiro-cormorant', ['Aqiqah invitation (girl)', 'আকিকার দাওয়াত (কন্যা)'], ['invitation', 'aqiqah', 'baby', 'family'], 'bn', {
    kicker: 'আকিকা অনুষ্ঠানের দাওয়াত', head: 'আমাদের মারিয়াম', head2: 'জন্ম: ২ অক্টোবর ২০২৬', sub: 'আল্লাহর অশেষ রহমতে আমাদের ঘরে এসেছে ছোট্ট মারিয়াম। তার আকিকা উপলক্ষে দোয়া ও খাওয়া-দাওয়ায় আপনাকে সপরিবারে আমন্ত্রণ জানাই।', date: 'শুক্রবার, ১৬ অক্টোবর', time: 'জুমার নামাজের পর', place: 'বাড়ি ৪৫, শাহজালাল উপশহর, সিলেট', brand: 'রাশেদ ও নুসরাত',
  }),
  iv('iv2-aqiqah-boy', 'p2InviteBaby', 'sky', 'tiro-cormorant', ['Aqiqah invitation (boy)', 'আকিকার দাওয়াত (পুত্র)'], ['invitation', 'aqiqah', 'baby', 'welcome'], 'en', {
    kicker: 'Please join us for the aqiqah of', head: 'Zayan Ahmed', head2: 'born 14 September 2026', sub: 'With thanks to Allah, our little one has arrived. Come share our joy, a meal and your prayers.', date: 'Saturday, 26 September', time: '1:00 PM', place: 'Community Hall, Block C, Bashundhara', brand: 'Imran & Tasnim',
  }),
  iv('iv2-milad-bn', 'p2InviteGeo', 'forest', 'notoserif-hind', ['Milad mahfil invitation', 'মিলাদ মাহফিলের দাওয়াত'], ['invitation', 'milad', 'doa', 'religious'], 'bn', {
    kicker: 'বিসমিল্লাহির রাহমানির রাহিম', head: 'মিলাদ ও দোয়া মাহফিল', sub: 'আমাদের নতুন বাড়িতে ওঠা উপলক্ষে মিলাদ ও দোয়ার আয়োজন করা হয়েছে। দোয়ায় শরিক হতে আপনাকে সবিনয় আমন্ত্রণ।', date: 'শুক্রবার, ৪ ডিসেম্বর', time: 'আসরের নামাজের পর', place: 'বাড়ি ৯, লেন ২, কাজীপাড়া, রাজশাহী', brand: 'আরজ গুজার: হাবিবুর রহমান ও পরিবার',
  }),
  iv('iv2-eid-reunion', 'p2InviteGeo', 'ivory', 'playfair-lato', ['Eid reunion invitation', 'ঈদ পুনর্মিলনীর আমন্ত্রণ'], ['invitation', 'eid', 'reunion', 'alumni'], 'en', {
    kicker: 'Batch of 2010 · Eid get-together', head: 'Eid Reunion Lunch', sub: 'Sixteen years since the last bell. Bring the family, old photos and your appetite.', date: 'Third day of Eid · 1:00 PM', place: 'Garden Terrace, Zila Club, Cumilla', brand: 'RSVP: Tanim · +880 1700 000000', icon: 'lucide:users',
  }),
  iv('iv2-housewarming', 'p2InviteWreath', 'terracotta', 'cormorant-vibes', ['Housewarming invitation', 'গৃহপ্রবেশের আমন্ত্রণ'], ['invitation', 'housewarming', 'home', 'party'], 'en', {
    kicker: 'We have a new address', head: 'Housewarming', sub: 'Come see the new place, have some tea and help us decide where the bookshelf goes.', date: 'Friday, 9 January', time: '4:00 PM onward', place: 'Flat 6B, Green Leaf Tower, Lalmatia', brand: 'Nabil & Rumana', icon: 'lucide:house',
  }),
  iv('iv2-birthday-party-bn', 'p2InviteWreath', 'lavender', 'baloo-fredoka', ['Birthday party invitation', 'জন্মদিনের দাওয়াত'], ['invitation', 'birthday', 'kids', 'party'], 'bn', {
    kicker: 'জন্মদিনের দাওয়াত', head: 'আরিয়ানের ৫ম জন্মদিন', sub: 'কেক, বেলুন, ম্যাজিক শো আর অনেক মজা! তোমার আসা চাই-ই চাই।', note: '৫', date: 'শনিবার, ১২ ডিসেম্বর', time: 'বিকাল ৪টা', place: 'ফান ল্যান্ড পার্টি হল, মিরপুর ২', brand: 'আরিয়ানের আব্বু-আম্মু',
  }),
  iv('iv2-anniversary', 'p2InviteWreath', 'paper', 'cinzel-garamond', ['Anniversary dinner invitation', 'বিবাহবার্ষিকীর নৈশভোজ'], ['invitation', 'anniversary', 'dinner', 'family'], 'en', {
    kicker: 'Twenty-five years together', head: 'Silver Anniversary', sub: 'Join us as our parents celebrate twenty-five years of marriage with dinner and music.', note: '25', date: 'Friday, 13 February', time: '7:30 PM', place: 'Riverside Hall, Narayanganj', brand: 'Hosted by Sumon & Shathi',
  }),
  iv('iv2-farewell-bn', 'p2InviteGeo', 'sky', 'mina-noto', ['Farewell programme invitation', 'বিদায় অনুষ্ঠানের আমন্ত্রণ'], ['invitation', 'farewell', 'school', 'students'], 'bn', {
    kicker: 'এসএসসি পরীক্ষার্থী ২০২৭', head: 'বিদায় ও দোয়া অনুষ্ঠান', sub: 'প্রিয় শিক্ষার্থীদের শুভকামনায় আলোচনা, সাংস্কৃতিক অনুষ্ঠান ও মধ্যাহ্নভোজ। অভিভাবকদের উপস্থিতি কাম্য।', date: '১৮ জানুয়ারি, রবিবার', time: 'সকাল ১০টা', place: 'বিদ্যালয় মিলনায়তন', brand: 'আয়োজনে: দশম শ্রেণি', icon: 'lucide:graduation-cap',
  }),
];

/* ---------------- wedding ---------------- */
export const WEDDING2: Entry[] = [
  wd('wd2-programme-bn', 'p2WeddingProgramme', 'blush', 'tiro-cormorant', ['Wedding programme (Bangla)', 'বিয়ের অনুষ্ঠানসূচি'], ['wedding', 'programme', 'schedule', 'bangla'], 'bn', {
    kicker: 'শুভ বিবাহের অনুষ্ঠানসূচি', head: 'তাসনিম ও রাফি', sub: 'আমাদের আনন্দের দিনগুলোতে আপনাকে সপরিবারে পাশে চাই।', items: ['গায়ে হলুদ|বৃহস্পতি, ১০ ডিসেম্বর · সন্ধ্যা ৬টা|কনের বাড়ি, শান্তিনগর', 'আকদ ও বিয়ে|শুক্র, ১১ ডিসেম্বর · দুপুর ১২টা|লেকশোর কনভেনশন হল', 'বৌভাত|রবি, ১৩ ডিসেম্বর · সন্ধ্যা ৭টা|সেনা প্রাঙ্গণ, ক্যান্টনমেন্ট'], icons: ['lucide:flower-2', 'lucide:heart', 'lucide:utensils'], note: 'যোগাযোগ: ০১৭০০-০০০০০০',
  }),
  wd('wd2-programme-en', 'p2WeddingProgramme', 'ivory', 'cormorant-vibes', ['Wedding weekend programme', 'বিয়ের সপ্তাহান্তের অনুষ্ঠানসূচি'], ['wedding', 'programme', 'schedule', 'english'], 'en', {
    kicker: 'The wedding weekend of', head: 'Nadia & Imtiaz', sub: 'Three days, one big family. Here is where to be and when.', items: ['Mehndi night|Thursday · 7:00 PM|Rooftop, Hotel Sea Pearl', 'Nikah & lunch|Friday · 11:30 AM|Garden Pavilion', 'Reception|Saturday · 7:30 PM|Grand Ballroom'], icons: ['lucide:sparkles', 'lucide:heart', 'lucide:gem'], note: 'RSVP by 20 November · nadia.imtiaz@example.com',
  }),
  wd('wd2-holud-bn', 'p2WeddingHolud', 'sunshine', 'galada-hind', ['Gaye holud invitation', 'গায়ে হলুদের দাওয়াত'], ['wedding', 'holud', 'haldi', 'bangla'], 'bn', {
    kicker: 'হলুদ সন্ধ্যার নিমন্ত্রণ', head: 'গায়ে হলুদ', head2: 'সুমাইয়া ও তানভীর', sub: 'গান, মেহেদি আর হলুদের রঙে রাঙা এক সন্ধ্যায় আপনাকে চাই।', date: 'বুধবার, ৯ ডিসেম্বর · সন্ধ্যা ৬টা', place: 'ছাদবাগান, বাড়ি ১৪, কলাবাগান',
  }),
  wd('wd2-holud-en', 'p2WeddingHolud', 'puja', 'tiro-cormorant', ['Holud night invitation', 'হলুদ সন্ধ্যার আমন্ত্রণ'], ['wedding', 'holud', 'haldi', 'mehndi'], 'both', {
    kicker: 'Turmeric, music & marigolds', head: 'Holud Night', head2: 'অনন্যা ও শুভ', sub: 'Wear yellow, bring your loudest singing voice.', date: 'Thursday, 22 January · 6:30 PM', place: 'Lakeside Lawn, Gulshan 2',
  }),
  wd('wd2-savedate', 'p2WeddingSaveDate', 'coral', 'playfair-lato', ['Save the date card', 'সেভ দ্য ডেট কার্ড'], ['wedding', 'save the date', 'calendar', 'english'], 'en', {
    kicker: 'Save the date', note: '12.12.26', head: 'Maliha & Arif', labels: { month: 'December 2026', start: '2', days: '31', day: '12' }, place: 'Dhaka', sub: 'Formal invitation to follow',
  }),
  wd('wd2-savedate-bn', 'p2WeddingSaveDate', 'forest', 'tiro-noto', ['Save the date (Bangla)', 'তারিখটি মনে রাখুন'], ['wedding', 'save the date', 'calendar', 'bangla'], 'bn', {
    kicker: 'তারিখটি মনে রাখুন', note: '০৫.০২.২৭', head: 'রুবাইয়া ও সাকিব', labels: { month: 'ফেব্রুয়ারি ২০২৭', start: '5', days: '28', day: '5', week: 'র সো ম বু বৃ শু শ' }, place: 'চট্টগ্রাম', sub: 'নিমন্ত্রণপত্র শীঘ্রই আসছে',
  }),
  wd('wd2-mughal-bn', 'p2WeddingMughal', 'crimson', 'notoserif-hind', ['Wedding card (Mughal arch)', 'বিয়ের কার্ড (মোগল খিলান)'], ['wedding', 'biye', 'traditional', 'bangla'], 'bn', {
    kicker: 'শুভ বিবাহ', head: 'ফারহানা ও মাহমুদ', sub: 'পরম করুণাময়ের অশেষ কৃপায় আমাদের কন্যা ফারহানার সাথে মাহমুদের শুভ বিবাহ সম্পন্ন হতে যাচ্ছে। বর-কনেকে আশীর্বাদ জানাতে আপনার সপরিবার উপস্থিতি প্রার্থনা করি।', date: 'শুক্রবার, ১৮ ডিসেম্বর', time: 'দুপুর ১টা', place: 'রাজমহল কমিউনিটি সেন্টার, বগুড়া', brand: 'বিনীত: জনাব আনোয়ার হোসেন ও পরিবার',
  }),
  wd('wd2-walima', 'p2WeddingMughal', 'royal', 'cinzel-garamond', ['Walima reception card', 'ওয়ালিমার নিমন্ত্রণ'], ['wedding', 'walima', 'reception', 'english'], 'en', {
    kicker: 'Walima reception', head: 'Sadia & Rehan', sub: 'With joy and gratitude we invite you to the walima dinner celebrating the marriage of our son Rehan to Sadia.', date: 'Sunday, 20 December', time: '7:30 PM', place: 'Crystal Hall, Agrabad, Chattogram', brand: 'The Karim family',
  }),
  wd('wd2-bouvat-bn', 'p2WeddingMughal', 'emerald', 'tiro-cormorant', ['Bou-bhat invitation', 'বৌভাতের নিমন্ত্রণ'], ['wedding', 'boubhat', 'reception', 'bangla'], 'bn', {
    kicker: 'বৌভাতের নিমন্ত্রণ', head: 'প্রিয়াঙ্কা ও অর্ণব', sub: 'আমাদের পুত্র অর্ণবের বৌভাত উপলক্ষে প্রীতিভোজে আপনার সপরিবার উপস্থিতি একান্ত কাম্য।', date: 'রবিবার, ২৪ জানুয়ারি', time: 'সন্ধ্যা ৭টা', place: 'মিলনায়তন, খুলনা ক্লাব', brand: 'বিনীত: দেবাশীষ ও মৌসুমী দত্ত',
  }),
  wd('wd2-engagement', 'p2InviteWreath', 'blush', 'cormorant-vibes', ['Engagement invitation', 'বাগদানের আমন্ত্রণ'], ['wedding', 'engagement', 'ring', 'party'], 'en', {
    kicker: 'She said yes', head: 'Engagement Party', sub: 'Join us for an evening with family and friends as we celebrate Ayesha and Fahim.', note: 'A&F', date: 'Saturday, 7 November', time: '6:30 PM', place: 'Orchid Room, Hotel Lakeview, Gulshan', brand: 'Hosted by the Chowdhury family',
  }),
];

/* ---------------- business cards ---------------- */
export const CARD2: Entry[] = [
  bc('bc2-cut-architect', 'p2CardCut', 'slate', 'grotesk-plex', ['Architect business card', 'স্থপতির ভিজিটিং কার্ড'], ['business card', 'architect', 'modern'], 'en', {
    name: 'Rumana Haque', role: 'Principal architect', brand: 'Line & Light', sub: 'Homes · Interiors · Renovation', phone: '+880 1700 000000', email: 'hi@linelight.example', web: 'linelight.example', place: 'Road 8, Gulshan 1',
  }),
  bc('bc2-cut-agent-bn', 'p2CardCut', 'flag', 'anek-montserrat', ['Insurance agent card', 'বিমা এজেন্টের কার্ড'], ['business card', 'insurance', 'agent', 'bangla'], 'bn', {
    name: 'মোঃ জাহিদ হাসান', role: 'সিনিয়র ইউনিট ম্যানেজার', brand: 'নিরাপদ জীবন বিমা', sub: 'জীবন বিমা · স্বাস্থ্য বিমা · শিক্ষা সঞ্চয়', phone: '০১৭০০-০০০০০০', place: 'কোর্ট রোড, ফরিদপুর',
  }),
  bc('bc2-frame-lawyer', 'p2CardFrame', 'royal', 'cinzel-garamond', ['Lawyer business card', 'আইনজীবীর কার্ড'], ['business card', 'lawyer', 'elegant'], 'en', {
    name: 'Barrister Nusrat Jahan', role: 'Advocate, Supreme Court', brand: 'Jahan & Associates', phone: '+880 1700 000000', email: 'nusrat@jahanlaw.example',
  }),
  bc('bc2-frame-jeweller-bn', 'p2CardFrame', 'emerald', 'tiro-noto', ['Jewellery shop card', 'জুয়েলার্সের কার্ড'], ['business card', 'jewellery', 'gold', 'bangla'], 'bn', {
    name: 'স্বর্ণকমল জুয়েলার্স', role: 'হলমার্ক করা সোনা ও রুপার গহনা', brand: 'স্বর্ণকমল', phone: '০১৮০০-০০০০০০', place: 'তাঁতীবাজার, ঢাকা',
  }),
  bc('bc2-frame-doctor', 'p2CardFrame', 'ivory', 'playfair-lato', ['Doctor visiting card', 'ডাক্তারের ভিজিটিং কার্ড'], ['business card', 'doctor', 'clinic'], 'en', {
    name: 'Dr. Farzana Akter', role: 'MBBS, FCPS (Paediatrics)', brand: 'Little Steps Child Clinic', phone: '+880 1700 000000', email: 'serial@littlesteps.example',
  }),
  bc('bc2-shop-grocery-bn', 'p2CardShop', 'mint', 'baloo-hind', ['Grocery shop card', 'মুদি দোকানের কার্ড'], ['business card', 'grocery', 'shop', 'bangla'], 'bn', {
    brand: 'সততা স্টোর', sub: 'চাল, ডাল, তেল থেকে সংসারের সব', items: ['হোম ডেলিভারি', 'পাইকারি দাম', 'বাকিতে মাসিক হিসাব'], name: 'অর্ডার', phone: '০১৭০০-০০০০০০', place: 'বাড়ি ৩, পুরাতন বাজার, কুমিল্লা', time: 'সকাল ৭টা – রাত ১১টা', web: 'sototastore.example', icon: 'lucide:shopping-bag',
  }),
  bc('bc2-shop-tailor-bn', 'p2CardShop', 'terracotta', 'galada-hind', ['Tailor shop card', 'দর্জির দোকানের কার্ড'], ['business card', 'tailor', 'fashion', 'bangla'], 'bn', {
    brand: 'নকশা টেইলার্স', sub: 'মাপমতো সেলাই, সময়মতো ডেলিভারি', items: ['পাঞ্জাবি', 'ব্লাউজ', 'সালোয়ার-কামিজ', 'স্যুট'], name: 'মাস্টার রফিক', phone: '০১৯০০-০০০০০০', place: 'নিউ মার্কেট, খুলনা', time: 'শুক্রবার বন্ধ', web: 'nokshatailors.example', icon: 'lucide:scissors',
  }),
  bc('bc2-shop-repair', 'p2CardShop', 'lime', 'oswald-sourcesans', ['Phone repair shop card', 'মোবাইল সার্ভিসিং কার্ড'], ['business card', 'repair', 'mobile', 'shop'], 'en', {
    brand: 'Fix-It Mobile', sub: 'Same-day phone & laptop repair', items: ['Screens', 'Batteries', 'Charging ports', 'Data recovery'], name: 'Call', phone: '+880 1700 000000', place: 'Shop 214, Level 2, City Plaza', time: '10 AM – 9 PM, Tue closed', web: 'fixitmobile.example', icon: 'lucide:smartphone',
  }),
];

/* ---------------- resumes ---------------- */
const L_BN = { profile: 'পরিচিতি', contact: 'যোগাযোগ', skills: 'দক্ষতা', langs: 'ভাষা', edu: 'শিক্ষা', exp: 'কর্মঅভিজ্ঞতা', awards: 'উল্লেখযোগ্য অর্জন', interests: 'আগ্রহ' };
const jobsDev: Job[] = [
  { role: 'Senior frontend engineer', org: 'Bazaarly (e-commerce)', when: '2023 – now', text: 'Led the rebuild of the checkout in React and TypeScript; conversion up 18% • Cut page weight by half with image and font budgets • Mentor four junior developers' },
  { role: 'Frontend developer', org: 'Pathshala Online', when: '2020 – 2023', text: 'Built the live-class player used by 40,000 students a day • Shipped full Bangla localisation and an offline mode for slow networks' },
  { role: 'Junior web developer', org: 'Cloudbridge Agency', when: '2018 – 2020', text: 'Delivered 30+ client websites; introduced shared components and code review' },
];
const commonDev: Partial<Copy> = { skills: ['React & TypeScript|95', 'Accessibility (WCAG)|85', 'Node.js & APIs|75', 'Testing (Vitest, Playwright)|80', 'Figma to code|90', 'Web performance|85'], langs: ['Bangla|5', 'English|4', 'Hindi|2'] };

export const RESUME2: Entry[] = [
  cv('cv2-twocol-dev', 'p2ResumeTwoCol', 'sky', 'jakarta-jakarta', ['Developer resume (two-column)', 'ডেভেলপারের সিভি (দুই কলাম)'], ['resume', 'cv', 'developer', 'two-column'], 'en', {
    name: 'Sabbir Rahman', role: 'Senior frontend engineer', sub: 'Frontend engineer with eight years of experience building fast, accessible web apps for e-commerce and education. I care about performance budgets, clear code and teams that ship calmly.', phone: '+880 1700 000000', email: 'sabbir@example.com', web: 'sabbir.example', place: 'Dhaka, Bangladesh', jobs: jobsDev,
    edu: [{ role: 'BSc in Computer Science & Engineering', org: 'Northbank University', when: '2014 – 2018' }, { role: 'Higher Secondary Certificate', org: 'Notre Dame College', when: '2013' }],
    items: ['Speaker, Dhaka JS Meetup 2025: “Shipping Bangla-first interfaces”', 'Open-source maintainer of a Bangla date and number formatting library', 'AWS Certified Cloud Practitioner (2024)'], ...commonDev,
  }),
  cv('cv2-twocol-marketing', 'p2ResumeTwoCol', 'coral', 'poppins-dmsans', ['Marketing resume (two-column)', 'মার্কেটিং সিভি (দুই কলাম)'], ['resume', 'cv', 'marketing', 'two-column'], 'en', {
    name: 'Nabila Karim', role: 'Digital marketing manager', sub: 'Marketer who turns small budgets into measurable growth. Six years running campaigns for fashion, food and fintech brands across Bangladesh.', phone: '+880 1800 000000', email: 'nabila@example.com', web: 'nabila.example', place: 'Chattogram',
    jobs: [
      { role: 'Digital marketing manager', org: 'Taka Wallet', when: '2023 – now', text: 'Own a ৳3 crore annual budget across search, social and influencers • Grew app installs 2.4× with cost per install down 35%' },
      { role: 'Social media lead', org: 'Kapor Fashion House', when: '2020 – 2023', text: 'Built the Eid and Puja campaign calendar • Grew followers from 80k to 520k' },
      { role: 'Marketing executive', org: 'Mishti Foods', when: '2018 – 2020', text: 'Ran sampling events in 12 districts; managed the first e-commerce launch' },
    ],
    edu: [{ role: 'MBA, Marketing', org: 'Lakeside Business School', when: '2017 – 2018' }, { role: 'BBA', org: 'Port City University', when: '2013 – 2017' }],
    skills: ['Performance marketing|90', 'Content strategy|85', 'Analytics & reporting|80', 'Copywriting (Bangla & English)|90', 'Team leadership|75'], langs: ['Bangla|5', 'English|5'],
    items: ['Campaign of the year, national digital marketing awards 2025', 'Google Ads and Analytics certified', 'Guest lecturer on brand storytelling'],
  }),
  cv('cv2-twocol-bn', 'p2ResumeTwoCol', 'forest', 'hind-poppins', ['Bangla resume (two-column)', 'বাংলা জীবনবৃত্তান্ত (দুই কলাম)'], ['resume', 'cv', 'bangla', 'two-column'], 'bn', {
    name: 'সাদিয়া ইসলাম', role: 'মানবসম্পদ কর্মকর্তা', sub: 'নিয়োগ, প্রশিক্ষণ ও কর্মী-সম্পর্ক ব্যবস্থাপনায় পাঁচ বছরের অভিজ্ঞ। মানুষের সাথে কাজ করতে ভালোবাসি এবং প্রক্রিয়া সহজ করতে চাই।', phone: '০১৭০০-০০০০০০', email: 'sadia@example.com', place: 'গাজীপুর', labels: L_BN,
    jobs: [
      { role: 'এইচআর অফিসার', org: 'মেঘনা টেক্সটাইলস লিমিটেড', when: '২০২২ – বর্তমান', text: '১,২০০ কর্মীর হাজিরা ও বেতন প্রক্রিয়া তত্ত্বাবধান • নতুন কর্মীদের জন্য তিন দিনের ওরিয়েন্টেশন চালু করেছি' },
      { role: 'সহকারী এইচআর কর্মকর্তা', org: 'সবুজ অ্যাগ্রো ইন্ডাস্ট্রিজ', when: '২০২০ – ২০২২', text: 'বছরে ২০০+ পদে নিয়োগ প্রক্রিয়া পরিচালনা • কর্মী-ফাইল ডিজিটাইজ করেছি' },
    ],
    edu: [{ role: 'এমবিএ (মানবসম্পদ)', org: 'জাতীয় বিশ্ববিদ্যালয়', when: '২০১৯' }, { role: 'বিবিএ (ব্যবস্থাপনা)', org: 'গাজীপুর সরকারি কলেজ', when: '২০১৭' }],
    skills: ['নিয়োগ ও সাক্ষাৎকার|90', 'শ্রম আইন|80', 'বেতন ও হাজিরা সফটওয়্যার|85', 'প্রশিক্ষণ পরিকল্পনা|75', 'এক্সেল ও রিপোর্টিং|80'], langs: ['বাংলা|5', 'ইংরেজি|4'],
    items: ['কর্মী ঝরে পড়ার হার ২২% থেকে ১৪%-এ নামিয়ে এনেছি', 'শ্রম আইন বিষয়ে সার্টিফিকেট কোর্স সম্পন্ন (২০২৪)', 'কারখানায় নারী কর্মীদের জন্য ডে-কেয়ার চালুতে নেতৃত্ব'], note: 'বই পড়া, রান্না, স্বেচ্ছাসেবী কাজ।',
  }),
  cv('cv2-timeline-designer', 'p2ResumeTimeline', 'lavender', 'grotesk-plex', ['Designer resume (timeline)', 'ডিজাইনারের সিভি (টাইমলাইন)'], ['resume', 'cv', 'designer', 'timeline'], 'en', {
    name: 'Tahmina Sultana', role: 'Product designer', sub: 'Product designer who makes complex services simple for first-time smartphone users. I research in the field, prototype fast and write the words on the screen too.', phone: '+880 1700 000000', email: 'tahmina@example.com', web: 'tahmina.example', place: 'Dhaka',
    jobs: [
      { role: 'Lead product designer', org: 'Krishi Bondhu (agri-tech)', when: '2023 – now', text: 'Redesigned the farmer app for low literacy using voice and icons; weekly users up 3× • Built and documented the design system' },
      { role: 'Product designer', org: 'Shasthyo Health', when: '2020 – 2023', text: 'Designed tele-consultation booking used in 30 districts • Ran 60+ usability sessions in villages and towns' },
      { role: 'UI designer', org: 'Pixel Pond Studio', when: '2018 – 2020', text: 'Branding and web design for 25 local businesses' },
    ],
    edu: [{ role: 'BFA, Graphic Design', org: 'Institute of Fine Arts', when: '2014 – 2018', text: 'Thesis on readable Bangla type for screens' }],
    skills: ['User research', 'Interaction design', 'Design systems', 'Prototyping', 'UX writing (Bangla)'], items: ['Social-impact app award 2025', 'Taught UX to 120 students', 'Regional design conference talk'], langs: ['Bangla — native', 'English — fluent', 'Japanese — basic'],
  }),
  cv('cv2-timeline-bn', 'p2ResumeTimeline', 'ocean', 'notoserif-hind', ['Bangla resume (timeline)', 'বাংলা সিভি (টাইমলাইন)'], ['resume', 'cv', 'bangla', 'timeline'], 'bn', {
    name: 'মোঃ রাশেদুল ইসলাম', role: 'সিভিল ইঞ্জিনিয়ার', sub: 'সড়ক, সেতু ও বহুতল ভবন নির্মাণ প্রকল্পে সাত বছরের মাঠপর্যায়ের অভিজ্ঞতা। মান, নিরাপত্তা ও সময়মতো কাজ শেষ করাই আমার অগ্রাধিকার।', phone: '০১৮০০-০০০০০০', email: 'rashed@example.com', place: 'রংপুর', labels: L_BN,
    jobs: [
      { role: 'প্রকল্প প্রকৌশলী', org: 'দেশ কনস্ট্রাকশন লিমিটেড', when: '২০২২ – বর্তমান', text: '১২ কিমি আঞ্চলিক সড়ক প্রকল্পের সাইট ব্যবস্থাপনা • নির্ধারিত সময়ের ২ মাস আগে কাজ সম্পন্ন' },
      { role: 'সাইট ইঞ্জিনিয়ার', org: 'নির্মাণ বিল্ডার্স', when: '২০১৯ – ২০২২', text: '১০ তলা আবাসিক ভবনের কাঠামো নির্মাণ তত্ত্বাবধান • মান নিয়ন্ত্রণ চেকলিস্ট চালু করেছি' },
    ],
    edu: [{ role: 'বিএসসি ইন সিভিল ইঞ্জিনিয়ারিং', org: 'রাজশাহী প্রকৌশল বিশ্ববিদ্যালয়', when: '২০১৪ – ২০১৮' }, { role: 'এইচএসসি (বিজ্ঞান)', org: 'কারমাইকেল কলেজ, রংপুর', when: '২০১৩' }],
    skills: ['অটোক্যাড ও রেভিট', 'পরিমাণ হিসাব (BOQ)', 'সাইট ব্যবস্থাপনা', 'মান নিয়ন্ত্রণ', 'নিরাপত্তা বিধি'], items: ['প্রকৌশলী সংস্থার সদস্য', 'দুর্ঘটনামুক্ত ১০ লাখ কর্মঘণ্টা', 'প্রাইমাভেরা পি৬ প্রশিক্ষণ'], langs: ['বাংলা', 'ইংরেজি'],
  }),
  cv('cv2-exec-finance', 'p2ResumeExecutive', 'ivory', 'cinzel-garamond', ['Executive resume', 'নির্বাহী সিভি'], ['resume', 'cv', 'executive', 'finance'], 'en', {
    name: 'Kamrul Hasan, FCA', role: 'Chief financial officer', sub: 'Chartered accountant and finance leader with 18 years in manufacturing and telecom. Took two companies through listing, raised ৳450 crore in growth capital and built finance teams that close the books in five days.', phone: '+880 1700 000000', email: 'kamrul@example.com', place: 'Gulshan, Dhaka',
    skills: ['Corporate finance', 'IPO & capital markets', 'Treasury & FX', 'Tax strategy', 'ERP rollouts', 'Board reporting'],
    jobs: [
      { role: 'Chief financial officer', org: 'Padma Polymer Industries PLC', when: '2019 – now', text: 'Led the 2022 IPO, oversubscribed 6×; manage ৳2,100 crore revenue • Cut working capital cycle from 96 to 61 days' },
      { role: 'Head of finance', org: 'Bijoy Telecom', when: '2013 – 2019', text: 'Ran budgeting for 22 business units • Implemented a new ERP across 14 offices' },
      { role: 'Senior manager, audit', org: 'Rahman Zaman & Co., Chartered Accountants', when: '2007 – 2013' },
    ],
    edu: [{ role: 'Fellow Chartered Accountant (FCA)', org: 'Institute of Chartered Accountants', when: '2010' }, { role: 'MBA, Finance', org: 'Eastern Institute of Business', when: '2006' }],
    items: ['Best CFO, national business awards 2024'],
  }),
  cv('cv2-exec-teacher-bn', 'p2ResumeExecutive', 'paper', 'tiro-noto', ['Teacher resume (Bangla)', 'শিক্ষকের জীবনবৃত্তান্ত'], ['resume', 'cv', 'teacher', 'bangla'], 'bn', {
    name: 'নাসরিন আক্তার', role: 'সহকারী শিক্ষক, গণিত', sub: 'মাধ্যমিক পর্যায়ে নয় বছর গণিত পড়ানোর অভিজ্ঞতা। খেলার ছলে ও হাতে-কলমে গণিত শেখাতে বিশ্বাসী; শিক্ষার্থীদের ভয় দূর করাই আমার লক্ষ্য।', phone: '০১৯০০-০০০০০০', email: 'nasrin@example.com', place: 'যশোর', labels: { ...L_BN, profile: 'পেশাগত সারসংক্ষেপ', skills: 'মূল দক্ষতা', awards: 'সম্মাননা ও প্রশিক্ষণ' },
    skills: ['পাঠ পরিকল্পনা', 'সৃজনশীল প্রশ্ন প্রণয়ন', 'মাল্টিমিডিয়া ক্লাস', 'গণিত অলিম্পিয়াড প্রস্তুতি', 'শ্রেণি ব্যবস্থাপনা', 'অভিভাবক যোগাযোগ'],
    jobs: [
      { role: 'সহকারী শিক্ষক (গণিত)', org: 'যশোর জিলা স্কুল', when: '২০২০ – বর্তমান', text: 'অষ্টম থেকে দশম শ্রেণিতে গণিত পাঠদান • গণিত ক্লাবের সমন্বয়ক' },
      { role: 'শিক্ষক', org: 'আলোর পথ উচ্চ বিদ্যালয়', when: '২০১৭ – ২০২০', text: 'এসএসসিতে গণিতে পাসের হার ৭৮% থেকে ৯৬%-এ উন্নীত' },
    ],
    edu: [{ role: 'স্নাতকোত্তর (গণিত)', org: 'খুলনা বিশ্ববিদ্যালয়', when: '২০১৫' }, { role: 'বিএড', org: 'সরকারি টিচার্স ট্রেনিং কলেজ', when: '২০১৭' }],
    items: ['জেলা পর্যায়ে শ্রেষ্ঠ শিক্ষক, ২০২৪', 'আইসিটি-সহায়ক শিক্ষণ প্রশিক্ষণ (১২ দিন)', 'শিক্ষার্থী দল জাতীয় গণিত অলিম্পিয়াডে রৌপ্য পদক'], note: 'রেফারেন্স চাহিবামাত্র প্রদান করা হবে',
  }),
  cv('cv2-twocol-nurse', 'p2ResumeTwoCol', 'mint', 'hind-poppins', ['Nurse resume', 'নার্সের সিভি'], ['resume', 'cv', 'nurse', 'health'], 'en', {
    name: 'Rehana Parvin', role: 'Registered nurse (ICU)', sub: 'Critical care nurse with seven years in adult ICUs. Calm under pressure, careful with records and a patient advocate who explains care in plain Bangla and English.', phone: '+880 1600 000000', email: 'rehana@example.com', place: 'Sylhet',
    jobs: [
      { role: 'Senior staff nurse, ICU', org: 'Surma Specialist Hospital', when: '2022 – now', text: 'Care for ventilated patients in a 16-bed ICU • Train new nurses on infection control and charting' },
      { role: 'Staff nurse, medicine ward', org: 'City General Hospital', when: '2019 – 2022', text: 'Led the night shift team of six during the dengue seasons' },
    ],
    edu: [{ role: 'BSc in Nursing', org: 'College of Nursing, Sylhet', when: '2015 – 2019' }, { role: 'Basic & Advanced Life Support', org: 'Resuscitation council course', when: '2023' }],
    skills: ['Critical care|90', 'Ventilator management|80', 'Infection control|90', 'Patient education|85', 'Electronic records|75'], langs: ['Bangla|5', 'English|4', 'Sylheti|5'],
    items: ['Nurse of the year, Surma Specialist Hospital 2024', 'Reduced line infections on the unit with a new checklist', 'Volunteer, flood medical camps 2022 and 2024'],
  }),
];

/* ---------------- certificates ---------------- */
export const CERT2: Entry[] = [
  ce('ce2-guilloche-excellence', 'p2CertGuilloche', 'ivory', 'cinzel-garamond', ['Certificate of excellence', 'শ্রেষ্ঠত্বের সনদ'], ['certificate', 'excellence', 'award', 'formal'], 'en', {
    head: 'Certificate of Excellence', kicker: 'This certificate is proudly presented to', name: 'Ayesha Siddiqua', sub: 'for outstanding performance and leadership as captain of the debate team, winning the inter-school championship 2026.', items: ['Dr. Mahbub Alam|Principal', 'Selina Parveen|Debate Club Advisor'], note: '2026', date: 'Awarded on 15 December 2026 · Certificate No. NHS-0412',
  }),
  ce('ce2-guilloche-merit-bn', 'p2CertGuilloche', 'paper', 'tiro-noto', ['Merit certificate (Bangla)', 'মেধা সনদপত্র'], ['certificate', 'merit', 'school', 'bangla'], 'bn', {
    head: 'মেধা সনদপত্র', kicker: 'এই মর্মে প্রত্যয়ন করা যাচ্ছে যে', name: 'তাহসিন আহমেদ', sub: 'বার্ষিক পরীক্ষা ২০২৬-এ অষ্টম শ্রেণিতে প্রথম স্থান অধিকার করেছে। আমরা তার উত্তরোত্তর সাফল্য কামনা করি।', items: ['মোঃ আব্দুল করিম|প্রধান শিক্ষক', 'শামীমা নাসরিন|শ্রেণি শিক্ষক'], note: '২০২৬', date: 'তারিখ: ৩১ ডিসেম্বর ২০২৬', icon: 'lucide:graduation-cap',
  }),
  ce('ce2-guilloche-training', 'p2CertGuilloche', 'sky', 'playfair-lato', ['Training completion certificate', 'প্রশিক্ষণ সমাপনী সনদ'], ['certificate', 'training', 'course', 'completion'], 'en', {
    head: 'Certificate of Completion', kicker: 'This is to certify that', name: 'Mahmudul Hasan', sub: 'has successfully completed the 120-hour professional course in Web Development with JavaScript, including a final capstone project.', items: ['Rafiq Islam|Lead Instructor', 'Nadia Chowdhury|Director, Skills Academy'], note: '120 HRS', date: 'Issued 30 June 2026 · Verify at skills.example/c/2290', icon: 'lucide:laptop',
  }),
  ce('ce2-laurel-sports', 'p2CertLaurel', 'forest', 'cinzel-garamond', ['Sports champion certificate', 'ক্রীড়া চ্যাম্পিয়ন সনদ'], ['certificate', 'sports', 'champion', 'award'], 'en', {
    head: 'Champion', kicker: 'Annual Sports Day 2026 · awarded to', name: 'Rakibul Islam', sub: 'First place in the 400 metres sprint, setting a new school record of 52.8 seconds.', items: ['Mostafa Kamal|Games Teacher', 'Dr. Mahbub Alam|Principal'], date: '20 January 2026', icon: 'lucide:trophy',
  }),
  ce('ce2-laurel-volunteer-bn', 'p2CertLaurel', 'royal', 'notoserif-hind', ['Volunteer certificate (Bangla)', 'স্বেচ্ছাসেবক সম্মাননা সনদ'], ['certificate', 'volunteer', 'appreciation', 'bangla'], 'bn', {
    head: 'সম্মাননা সনদ', kicker: 'আন্তরিক কৃতজ্ঞতার সাথে প্রদান করা হলো', name: 'নুসরাত জাহান', sub: '২০২৬ সালের বন্যায় ত্রাণ বিতরণ ও মেডিকেল ক্যাম্পে নিরলস স্বেচ্ছাসেবার স্বীকৃতিস্বরূপ।', items: ['ফারুক হোসেন|সভাপতি', 'সালমা বেগম|সাধারণ সম্পাদক', 'ডা. রফিকুল আলম|ক্যাম্প সমন্বয়ক'], date: '১০ সেপ্টেম্বর ২০২৬', icon: 'lucide:hand-heart',
  }),
  ce('ce2-laurel-employee', 'p2CertLaurel', 'midnight', 'playfair-lato', ['Employee of the year certificate', 'বর্ষসেরা কর্মী সনদ'], ['certificate', 'employee', 'award', 'office'], 'en', {
    head: 'Employee of the Year', kicker: 'In recognition of exceptional dedication', name: 'Shirin Akter', sub: 'Customer Support · for resolving 9,800 tickets with a 97% satisfaction score and training the new team.', items: ['Tanvir Ahmed|Managing Director', 'Farhana Yasmin|Head of HR'], date: 'Annual Awards Night · 28 December 2026', icon: 'lucide:star',
  }),
  ce('ce2-ribbon-participation', 'p2CertRibbon', 'slate', 'montserrat-opensans', ['Participation certificate', 'অংশগ্রহণ সনদ'], ['certificate', 'participation', 'event', 'modern'], 'en', {
    head: 'CERTIFICATE', head2: 'of participation', kicker: 'This is presented to', name: 'Farhan Kabir', sub: 'for taking part in the National Youth Hackathon 2026 and building “Bus Khoj”, a live bus tracker for Chattogram commuters.', items: ['Nadia Islam|Organising Chair', 'Arif Hossain|Head Judge'], note: '2026', date: 'Dhaka · 14–15 March 2026', icon: 'lucide:code',
  }),
  ce('ce2-ribbon-olympiad-bn', 'p2CertRibbon', 'boishakh', 'anek-montserrat', ['Olympiad certificate (Bangla)', 'অলিম্পিয়াড সনদ'], ['certificate', 'olympiad', 'competition', 'bangla'], 'bn', {
    head: 'সনদপত্র', head2: 'বিজ্ঞান অলিম্পিয়াড ২০২৬', kicker: 'এই সনদ প্রদান করা হলো', name: 'সুমাইয়া তাসনিম', sub: 'আঞ্চলিক বিজ্ঞান অলিম্পিয়াডে জুনিয়র ক্যাটাগরিতে দ্বিতীয় স্থান অর্জনের জন্য।', items: ['অধ্যাপক কামরুল হাসান|আহ্বায়ক', 'ড. সেলিনা আক্তার|বিচারক প্যানেল প্রধান'], note: '২য়', date: 'রাজশাহী · ২২ ফেব্রুয়ারি ২০২৬', icon: 'lucide:atom',
  }),
  ce('ce2-ribbon-internship', 'p2CertRibbon', 'ocean', 'jakarta-jakarta', ['Internship certificate', 'ইন্টার্নশিপ সনদ'], ['certificate', 'internship', 'experience', 'office'], 'en', {
    head: 'CERTIFICATE', head2: 'of internship', kicker: 'This certifies that', name: 'Tasnia Rahman', sub: 'completed a three-month internship in the Data team (June – August 2026), building dashboards for delivery operations with care and initiative.', items: ['Imran Chowdhury|Head of Data', 'Rumana Haque|People & Culture'], note: '3 MO', date: 'Issued 31 August 2026', icon: 'lucide:chart-column',
  }),
];

/* ---------------- presentations ---------------- */
export const DECK2: Entry[] = [
  pr('pr2-ed-business-plan', 'p2DeckEditorial', 'coral', 'poppins-dmsans', ['Business plan deck', 'ব্যবসায়িক পরিকল্পনা ডেক'], ['presentation', 'business plan', 'startup', 'pitch'], 'en', {
    kicker: 'Business plan 2027', icon: 'lucide:rocket', icons: ['lucide:target', 'lucide:users', 'lucide:truck', 'lucide:wallet'], slides: [
      { kind: 'title', head: 'Haat: fresh produce from farm to flat', sub: 'Next-morning delivery of vegetables and fish in Dhaka, sourced direct from 300 farmers.' },
      { kind: 'agenda', head: 'What we will cover', items: ['The problem', 'Our model', 'Market and traction', 'Team', 'Financials', 'The ask'] },
      { kind: 'bullets', head: 'How it works', items: ['Farmers|Grade and pack at village hubs by 4 PM', 'Trucks|Overnight cold chain into the city', 'Riders|Doorstep by 9 AM, cash or wallet', 'Customers|Order till midnight on the app'] },
      { kind: 'stats', head: 'Traction so far', stats: [{ v: '18k', l: 'monthly customers' }, { v: '42%', l: 'repeat within 30 days' }, { v: '৳3.1Cr', l: 'monthly sales' }], sub: 'Figures are placeholders: replace them with your own.' },
      { kind: 'agenda', head: 'Roadmap', items: ['2026|Launch in Dhaka North', '2027|Chattogram and Sylhet', '2028|Own cold storage', '2029|Break even'] },
      { kind: 'split', head: 'Before and after Haat', items: ['Before', 'Five middlemen', 'Produce two days old', 'Farmers paid late', 'After', 'One hand-off', 'Picked yesterday', 'Paid in 48 hours'] },
      { kind: 'quote', head: 'Farmer partner, Manikganj', sub: 'For the first time I know the price before I harvest.' },
      { kind: 'end', head: 'Raising ৳8 crore seed', sub: 'founders@haat.example' },
    ],
  }),
  pr('pr2-ed-school-bn', 'p2DeckEditorial', 'mint', 'hind-poppins', ['School annual report deck', 'বিদ্যালয়ের বার্ষিক প্রতিবেদন'], ['presentation', 'school', 'report', 'bangla'], 'bn', {
    kicker: 'বার্ষিক প্রতিবেদন ২০২৬', icon: 'lucide:school', icons: ['lucide:book-open', 'lucide:volleyball', 'lucide:laptop', 'lucide:heart-handshake'], slides: [
      { kind: 'title', head: 'নবারুণ উচ্চ বিদ্যালয়: এক বছরের পথচলা', sub: 'অভিভাবক সমাবেশ · ডিসেম্বর ২০২৬' },
      { kind: 'agenda', head: 'আজকের আলোচনা', items: ['ফলাফল', 'সহশিক্ষা কার্যক্রম', 'নতুন সুবিধা', 'আগামী বছরের পরিকল্পনা'] },
      { kind: 'stats', head: 'ফলাফল এক নজরে', stats: [{ v: '৯৮%', l: 'এসএসসি পাসের হার' }, { v: '১৪২', l: 'জন জিপিএ-৫' }, { v: '১২', l: 'টি বৃত্তি' }] },
      { kind: 'bullets', head: 'এ বছরের উদ্যোগ', items: ['পাঠাগার|প্রতিদিন এক ঘণ্টা পড়ার সময়', 'খেলাধুলা|আন্তঃস্কুল ফুটবলে চ্যাম্পিয়ন', 'আইসিটি ল্যাব|৪০টি নতুন কম্পিউটার', 'কাউন্সেলিং|সপ্তাহে দুই দিন'] },
      { kind: 'agenda', head: 'আগামী পরিকল্পনা', items: ['জানুয়ারি|নতুন বিজ্ঞান ভবনের কাজ শুরু', 'মার্চ|বিজ্ঞান মেলা', 'জুন|শিক্ষক প্রশিক্ষণ', 'ডিসেম্বর|সৌরবিদ্যুৎ স্থাপন'] },
      { kind: 'quote', head: 'একজন অভিভাবক', sub: 'আমার মেয়ে এখন নিজে থেকেই লাইব্রেরি থেকে বই নিয়ে আসে।' },
      { kind: 'end', head: 'ধন্যবাদ', sub: 'আপনাদের সহযোগিতায় আমরা এগিয়ে যাব' },
    ],
  }),
  pr('pr2-ed-wedding-planner', 'p2DeckEditorial', 'blush', 'cormorant-vibes', ['Event planner proposal deck', 'ইভেন্ট পরিকল্পনা প্রস্তাবনা'], ['presentation', 'event', 'wedding planner', 'proposal'], 'en', {
    kicker: 'Proposal for the Karim family', icon: 'lucide:flower-2', icons: ['lucide:palette', 'lucide:utensils', 'lucide:camera', 'lucide:headphones'], slides: [
      { kind: 'title', head: 'A three-day wedding, calmly planned', sub: 'Concept, schedule and budget for Sadia & Rehan · December 2026' },
      { kind: 'bullets', head: 'What we take care of', items: ['Décor|Marigold holud, white-and-gold reception', 'Catering|Old Dhaka kacchi and a live dessert counter', 'Photo & film|Two photographers, one cinematographer', 'Music|Folk band for holud, DJ for reception'] },
      { kind: 'agenda', head: 'The schedule', items: ['Thu|Holud on the rooftop', 'Fri|Nikah and family lunch', 'Sun|Walima reception for 600'] },
      { kind: 'stats', head: 'Budget at a glance', stats: [{ v: '৳18L', l: 'total estimate' }, { v: '45%', l: 'venue & catering' }, { v: '600', l: 'guests at the walima' }], sub: 'Estimate only: final costs after venue booking.' },
      { kind: 'quote', head: 'Our promise', sub: 'You enjoy the wedding. We worry about the tea running out.' },
      { kind: 'end', head: 'Thank you', sub: 'hello@shubhoshondhya.example · +880 1700 000000' },
    ],
  }),
  pr('pr2-ed-ngo-bn', 'p2DeckEditorial', 'terracotta', 'anek-montserrat', ['Community project deck (Bangla)', 'কমিউনিটি প্রকল্প উপস্থাপনা'], ['presentation', 'ngo', 'project', 'bangla'], 'bn', {
    kicker: 'প্রকল্প হালনাগাদ', icon: 'lucide:sprout', icons: ['lucide:droplet', 'lucide:sprout', 'lucide:users', 'lucide:wallet'], slides: [
      { kind: 'title', head: 'চরের নারী, চরের সবজি', sub: 'কুড়িগ্রামের চরাঞ্চলে ৬০০ নারী কৃষকের সাথে এক বছর' },
      { kind: 'bullets', head: 'আমরা যা করেছি', items: ['বীজ|লবণ ও বন্যা সহনশীল বীজ বিতরণ', 'প্রশিক্ষণ|মাচায় সবজি চাষ ও জৈব সার', 'দল|৩০টি নারী কৃষক দল গঠন', 'বাজার|সরাসরি পাইকারের সাথে যোগাযোগ'] },
      { kind: 'stats', head: 'ফলাফল', stats: [{ v: '৬০০', l: 'নারী কৃষক' }, { v: '২.৫×', l: 'গড় আয় বৃদ্ধি' }, { v: '৯০%', l: 'পরিবারে সারা বছর সবজি' }] },
      { kind: 'split', head: 'আগে ও পরে', items: ['আগে', 'বছরে একবার ফসল', 'বন্যায় সব নষ্ট', 'দালালের হাতে দাম', 'এখন', 'বছরে তিনবার ফসল', 'উঁচু মাচায় নিরাপদ', 'দলগতভাবে ন্যায্য দাম'] },
      { kind: 'quote', head: 'রহিমা বেগম, যাত্রাপুর', sub: 'আগে বাজারে যেতাম কিনতে, এখন যাই বেচতে।' },
      { kind: 'end', head: 'আসুন একসাথে আরও ১০টি চরে যাই', sub: 'যোগাযোগ: info@chorer-alo.example' },
    ],
  }),
  pr('pr2-grid-quarterly', 'p2DeckGrid', 'mono', 'grotesk-plex', ['Quarterly review deck', 'ত্রৈমাসিক পর্যালোচনা'], ['presentation', 'quarterly', 'review', 'business'], 'en', {
    kicker: 'Q3 2026 review', slides: [
      { kind: 'title', head: 'Quarter three, in numbers', sub: 'Operations review · Padma Logistics' },
      { kind: 'stats', head: 'Headline figures', stats: [{ v: '1.4M', l: 'parcels delivered' }, { v: '97.2%', l: 'on-time rate' }, { v: '−11%', l: 'cost per parcel' }] },
      { kind: 'bullets', head: 'What moved the numbers', items: ['Night sorting|Second shift at the Tongi hub', 'Route planning|New software saves 9 km per rider', 'Returns|Same-day pickup in Dhaka', 'Partners|Three new courier partners in the north'] },
      { kind: 'agenda', head: 'Milestones', items: ['July|Rangpur hub opened', 'August|Cash settled in 24 hours', 'September|1,000th merchant onboarded'] },
      { kind: 'bullets', head: 'Risks for Q4', items: ['Fuel prices|Hedged until January', 'Eid peak|Hire 300 seasonal riders', 'Weather|Flood plan for the north', 'Tech|Upgrade the tracking servers'] },
      { kind: 'quote', head: 'Hub manager, Tongi', sub: 'The night shift changed everything: trucks now leave full, not late.' },
      { kind: 'end', head: 'Questions and discussion', sub: 'ops@padma.example' },
    ],
  }),
  pr('pr2-grid-portfolio', 'p2DeckGrid', 'dusk', 'bebas-inter', ['Creative portfolio deck', 'ক্রিয়েটিভ পোর্টফোলিও'], ['presentation', 'portfolio', 'design', 'creative'], 'en', {
    kicker: 'Portfolio 2026', slides: [
      { kind: 'title', head: 'Studio Nodi: selected work', sub: 'Brand identity, packaging and illustration' },
      { kind: 'bullets', head: 'What we do', items: ['Identity|Logos, type and colour systems', 'Packaging|From tea tins to snack wrappers', 'Illustration|Editorial and children’s books', 'Motion|Short films for social media', 'Web|Small, fast marketing sites', 'Workshops|Design training for teams'] },
      { kind: 'agenda', head: 'Selected projects', items: ['2024|Tea brand refresh for a Sylhet estate', '2025|Picture book on river dolphins', '2026|Packaging for a women-led spice co-op'] },
      { kind: 'stats', head: 'Studio in numbers', stats: [{ v: '9', l: 'years in practice' }, { v: '140+', l: 'brands served' }, { v: '6', l: 'design awards' }] },
      { kind: 'quote', head: 'Client, spice co-op', sub: 'They listened to the women who make the spice, and it shows on every pack.' },
      { kind: 'end', head: 'Let’s make something', sub: 'hello@nodi.example' },
    ],
  }),
  pr('pr2-grid-training-bn', 'p2DeckGrid', 'sunshine', 'baloo-hind', ['Training workshop deck (Bangla)', 'কর্মশালার স্লাইড (বাংলা)'], ['presentation', 'training', 'workshop', 'bangla'], 'bn', {
    kicker: 'কর্মশালা', slides: [
      { kind: 'title', head: 'অনলাইনে ব্যবসা শুরু: প্রথম ৩০ দিন', sub: 'নারী উদ্যোক্তা প্রশিক্ষণ, সেশন ২' },
      { kind: 'bullets', head: 'আজ যা শিখব', items: ['পেজ সাজানো|নাম, লোগো, কভার ছবি', 'ছবি তোলা|মোবাইলে পণ্যের ভালো ছবি', 'দাম ঠিক করা|খরচ যোগ করে লাভ রাখা', 'ডেলিভারি|কুরিয়ার ও ক্যাশ অন ডেলিভারি', 'হিসাব|দৈনিক বিক্রির খাতা', 'গ্রাহক সেবা|দ্রুত ও ভদ্র উত্তর'] },
      { kind: 'stats', head: 'কিছু সংখ্যা', stats: [{ v: '৩০', l: 'দিনে প্রথম ৫০ অর্ডারের লক্ষ্য' }, { v: '৩', l: 'টি পোস্ট প্রতি সপ্তাহে' }, { v: '১', l: 'ঘণ্টার মধ্যে মেসেজের উত্তর' }] },
      { kind: 'agenda', head: '৩০ দিনের পরিকল্পনা', items: ['সপ্তাহ ১|পেজ ও ছবি প্রস্তুত', 'সপ্তাহ ২|প্রথম অফার পোস্ট', 'সপ্তাহ ৩|পরিচিতদের রিভিউ', 'সপ্তাহ ৪|হিসাব মিলিয়ে দেখা'] },
      { kind: 'quote', head: 'প্রশিক্ষণার্থী, বগুড়া', sub: 'ঘরে বসে আচার বানাতাম, এখন সারা দেশে পাঠাই।' },
      { kind: 'end', head: 'প্রশ্ন ও আলোচনা', sub: 'পরের সেশন: ফেসবুক বিজ্ঞাপন' },
    ],
  }),
];

/* ---------------- event tickets ---------------- */
export const TICKET2: Entry[] = [
  tk('tk2-cricket-bn', 'p2TicketMatch', 'flag', 'anek-montserrat', ['Cricket match ticket', 'ক্রিকেট ম্যাচের টিকিট'], ['ticket', 'cricket', 'match', 'sports'], 'bn', {
    kicker: 'শীতকালীন কাপ · ফাইনাল', head: 'ফাইনাল ম্যাচ', head2: 'দক্ষিণপাড়া|নদীর ধার', date: '২০ ডিসেম্বর', time: 'দুপুর ২টা', place: 'উপজেলা স্টেডিয়াম', items: ['গেট|৩', 'ব্লক|বি', 'সারি|১২', 'আসন|০৭'], note: 'প্রবেশপত্র', price: '৳১০০', brand: 'নং ০০০২৪৮',
  }),
  tk('tk2-football', 'p2TicketMatch', 'midnight', 'oswald-sourcesans', ['Football match ticket', 'ফুটবল ম্যাচের টিকিট'], ['ticket', 'football', 'match', 'sports'], 'en', {
    kicker: 'Office League 2026', head: 'Grand Final', head2: 'Data Dragons|Cargo Kings', date: 'Fri 30 Jan', time: '8:00 PM', place: 'Turf Arena', items: ['Gate|A', 'Stand|North', 'Row|F', 'Seat|21'], note: 'ADMIT ONE', price: '৳300', brand: 'No. 001502',
  }),
  tk('tk2-launch-bn', 'p2TicketBoarding', 'ocean', 'hind-poppins', ['Launch boarding pass', 'লঞ্চের টিকিট'], ['ticket', 'launch', 'boat', 'travel'], 'bn', {
    brand: 'মেঘনা রানী লঞ্চ সার্ভিস', kicker: 'যাত্রী টিকিট', items: ['DHK|ঢাকা সদরঘাট', 'BSL|বরিশাল', 'যাত্রী|রাশেদা বেগম', 'কেবিন|ডাবল ২১৪', 'ডেক|দ্বিতীয় তলা', 'ভাড়া|৳২,২০০'], date: '১৪ মার্চ', time: 'রাত ৮টা ৩০', icon: 'lucide:ship', icons: ['lucide:sailboat'],
  }),
  tk('tk2-bus-trip', 'p2TicketBoarding', 'coral', 'jakarta-jakarta', ['Bus trip ticket', 'বাস ভ্রমণের টিকিট'], ['ticket', 'bus', 'trip', 'travel'], 'en', {
    brand: 'Green Line Tours', kicker: 'BOARDING PASS', items: ['DHK|Dhaka', 'CXB|Cox’s Bazar', 'Passenger|Nafisa Rahman', 'Coach|B-12', 'Seat|C3', 'Fare|৳2,500'], date: 'Thu 18 Dec', time: '10:30 PM', icon: 'lucide:bus', icons: ['lucide:bus-front'],
  }),
  tk('tk2-picnic-bn', 'p2TicketBoarding', 'mint', 'baloo-hind', ['Annual picnic pass', 'বার্ষিক বনভোজনের টিকিট'], ['ticket', 'picnic', 'trip', 'office'], 'bn', {
    brand: 'মেঘনা টেক্সটাইলস বনভোজন ২০২৬', kicker: 'বনভোজন পাস', items: ['OFC|অফিস প্রাঙ্গণ', 'RST|ময়ূরপঙ্খী রিসোর্ট', 'নাম|সাদিয়া ইসলাম', 'বাস|০৩', 'সদস্য|৪ জন', 'চাঁদা|৳১,২০০'], date: '১৯ ডিসেম্বর', time: 'সকাল ৭টা', icon: 'lucide:trees', icons: ['lucide:bus'],
  }),
  tk('tk2-concert', 'p2TicketMatch', 'dusk', 'bebas-inter', ['Concert ticket', 'কনসার্টের টিকিট'], ['ticket', 'concert', 'music'], 'en', {
    kicker: 'Winter open-air concert', head: 'Night of Strings', head2: 'Ektara Collective · Dotara Duo · The River Room', date: 'Sat 17 Jan', time: '6 PM', place: 'Lake Park Stage', items: ['Gate|2', 'Zone|Lawn', 'Row|—', 'Pass|GA'], note: 'GENERAL', price: '৳800', brand: 'No. 003117',
  }),
];


/* ---------------- second batch ---------------- */
export const EXTRA2: Entry[] = [
  po('po2-sports-day-bn', 'p2PosterTournament', 'sunshine', 'baloo-hind', ['School sports day poster', 'বার্ষিক ক্রীড়া প্রতিযোগিতার পোস্টার'], ['poster', 'sports day', 'school', 'bangla'], 'bn', {
    kicker: 'নবারুণ উচ্চ বিদ্যালয়', head: 'বার্ষিক ক্রীড়া প্রতিযোগিতা', sub: 'প্রধান ইভেন্টসমূহ', price: 'চ্যাম্পিয়নকে বিশেষ ট্রফি', items: ['১০০ মিটার দৌড়|ষষ্ঠ–দশম শ্রেণি|সকাল ৯টা', 'দীর্ঘ লাফ|ছেলে ও মেয়ে|সকাল ১০টা', 'অবস্টাকল রেস|সব শ্রেণি|দুপুর ১২টা', 'যেমন খুশি সাজো|উন্মুক্ত|বিকাল ৩টা'], place: 'বিদ্যালয় মাঠ · ১৫ জানুয়ারি', phone: '০১৭০০-০০০০০০',
  }),
  po('po2-jobfair', 'p2PosterBlock', 'sky', 'jakarta-jakarta', ['Job fair poster', 'চাকরি মেলার পোস্টার'], ['poster', 'job fair', 'career', 'event'], 'en', {
    kicker: '40+ employers · Free entry', head: 'Career Fair 2026', sub: 'Meet hiring managers from banks, garments, tech and NGOs. Bring printed CVs and your best smile.', date: 'Sat 7 Feb', time: '10 AM – 5 PM', place: 'Exhibition Hall, Agrabad', cta: 'Pre-register', brand: 'Port City Careers', web: 'careers.example',
  }),
  pl('fl2-gym-prices', 'p2PriceTable', 'lime', 'oswald-sourcesans', ['Gym membership price list', 'জিম মেম্বারশিপ মূল্য তালিকা'], ['flyer', 'price list', 'gym', 'fitness'], 'en', {
    kicker: 'Open 6 AM – 11 PM · Ladies’ hours 2–5 PM', head: 'Membership plans', icon: 'lucide:dumbbell', labels: { c1: 'Plan', c2: 'Fee', c3: 'Includes' }, items: ['Day pass|৳300|Gym floor', 'Monthly|৳2,500|Gym + cardio', 'Quarterly|৳6,500|+ 1 trainer session', 'Half-yearly|৳12,000|+ diet chart', 'Yearly|৳21,000|+ locker', 'Personal training (12)|৳9,000|1-to-1 coaching', 'Couple monthly|৳4,500|Two members', 'Student monthly|৳1,800|With student ID'], note: 'Admission fee ৳1,000 waived this month. Fees are non-refundable.', brand: 'Iron Yard Gym', phone: '+880 1600 000000', place: 'Sector 7, Uttara',
  }, 'a4'),
  fl('fl2-steps-coaching-bn', 'p2FlyerSteps', 'royal', 'hind-poppins', ['Coaching programme flyer', 'কোচিং প্রোগ্রামের ফ্লায়ার'], ['flyer', 'coaching', 'admission', 'bangla'], 'bn', {
    kicker: 'বিশ্ববিদ্যালয় ভর্তি প্রস্তুতি', head: '১২০ দিনের পূর্ণ প্রস্তুতি', sub: 'ঢাকা, চট্টগ্রাম ও রাজশাহী বিশ্ববিদ্যালয়ের ক-ইউনিট লক্ষ্য করে।', items: ['ভিত্তি গড়া|প্রথম ৩০ দিন মূল বই থেকে অধ্যায়ভিত্তিক ক্লাস।', 'অনুশীলন|প্রতিদিন ১০০ প্রশ্নের এমসিকিউ ও ব্যাখ্যা।', 'মডেল টেস্ট|সাপ্তাহিক পূর্ণাঙ্গ পরীক্ষা ও মেধাতালিকা।', 'শেষ মুহূর্ত|বিগত ১০ বছরের প্রশ্ন সমাধান।'], cta: 'ভর্তি ফি ৳১২,০০০', phone: '০১৭০০-০০০০০০', web: 'alokbortika.example',
  }),
  iv('iv2-seminar', 'p2InviteGeo', 'slate', 'dmserif-dmsans', ['Seminar invitation', 'সেমিনারের আমন্ত্রণ'], ['invitation', 'seminar', 'conference', 'formal'], 'en', {
    kicker: 'You are cordially invited to a seminar on', head: 'Climate-Smart Farming in the Delta', sub: 'Keynote by Professor Selina Akter, followed by a panel with farmers and researchers.', date: 'Tuesday, 24 February', time: '10:00 AM', place: 'Conference Room 2, Agricultural Research Institute, Gazipur', brand: 'Kindly RSVP by 18 February', icon: 'lucide:sprout',
  }),
  ce('ce2-guilloche-course-bn', 'p2CertGuilloche', 'emerald', 'notoserif-hind', ['Course certificate (Bangla)', 'কোর্স সমাপনী সনদ'], ['certificate', 'course', 'training', 'bangla'], 'bn', {
    head: 'প্রশিক্ষণ সনদপত্র', kicker: 'এই মর্মে প্রত্যয়ন করা যাচ্ছে যে', name: 'মোছাঃ রুমানা খাতুন', sub: 'যুব উন্নয়ন প্রকল্পের অধীনে তিন মাসব্যাপী “গ্রাফিক ডিজাইন ও ফ্রিল্যান্সিং” প্রশিক্ষণ সফলভাবে সম্পন্ন করেছেন।', items: ['মোঃ জাকির হোসেন|প্রশিক্ষক', 'ফারহানা ইয়াসমিন|প্রকল্প পরিচালক'], note: '৩ মাস', date: 'তারিখ: ৩০ জুন ২০২৬ · সনদ নং: যুউপ-২২৯০', icon: 'lucide:palette',
  }),
  cv('cv2-twocol-fresher-bn', 'p2ResumeTwoCol', 'lavender', 'anek-montserrat', ['Fresh graduate resume (Bangla)', 'নতুন গ্র্যাজুয়েটের সিভি'], ['resume', 'cv', 'fresher', 'bangla'], 'bn', {
    name: 'তানজিলা আক্তার', role: 'বিবিএ (হিসাববিজ্ঞান) সম্পন্ন', sub: 'সদ্য স্নাতক, হিসাব ও ডেটা নিয়ে কাজ করতে আগ্রহী। ইন্টার্নশিপে বাস্তব অফিসের কাজ শিখেছি; দ্রুত শিখতে ও দলের সাথে কাজ করতে পারি।', phone: '০১৫০০-০০০০০০', email: 'tanzila@example.com', place: 'কুমিল্লা', labels: L_BN,
    jobs: [
      { role: 'ইন্টার্ন, হিসাব বিভাগ', org: 'সবুজ অ্যাগ্রো ইন্ডাস্ট্রিজ', when: 'জানু – জুন ২০২৬', text: 'দৈনিক ভাউচার এন্ট্রি ও ব্যাংক রিকনসিলিয়েশন • মাসিক খরচের রিপোর্ট তৈরিতে সহায়তা' },
      { role: 'স্বেচ্ছাসেবক, কোষাধ্যক্ষ', org: 'বিশ্ববিদ্যালয় বিতর্ক ক্লাব', when: '২০২৪ – ২০২৬', text: 'ক্লাবের বার্ষিক বাজেট ও স্পনসর হিসাব সংরক্ষণ' },
    ],
    edu: [{ role: 'বিবিএ (হিসাববিজ্ঞান), সিজিপিএ ৩.৬২', org: 'কুমিল্লা বিশ্ববিদ্যালয়', when: '২০২২ – ২০২৬' }, { role: 'এইচএসসি (ব্যবসায় শিক্ষা), জিপিএ ৫', org: 'কুমিল্লা মহিলা কলেজ', when: '২০২১' }],
    skills: ['এক্সেল (পিভট, ভিলুকআপ)|85', 'ট্যালি ইআরপি|70', 'হিসাবের মূলনীতি|80', 'ইংরেজিতে চিঠি লেখা|75', 'উপস্থাপনা|80'], langs: ['বাংলা|5', 'ইংরেজি|4'],
    items: ['বিশ্ববিদ্যালয় কেস কম্পিটিশনে রানার-আপ, ২০২৫', 'ডিনস লিস্টে তিনবার স্থান', 'ফ্রি এক্সেল কর্মশালায় ৬০ জন শিক্ষার্থীকে প্রশিক্ষণ'], note: 'বই পড়া, আলোকচিত্র, রান্না।',
  }),
  pr('pr2-grid-ngo-bn', 'p2DeckGrid', 'forest', 'notoserif-hind', ['Fundraising deck (Bangla)', 'তহবিল সংগ্রহ উপস্থাপনা'], ['presentation', 'fundraising', 'ngo', 'bangla'], 'bn', {
    kicker: 'তহবিল সংগ্রহ ২০২৭', slides: [
      { kind: 'title', head: 'প্রতিটি শিশুর হাতে বই', sub: 'হাওর অঞ্চলের ৫০টি স্কুলে ভাসমান পাঠাগার' },
      { kind: 'bullets', head: 'কেন দরকার', items: ['দূরত্ব|বর্ষায় স্কুলে যাওয়া বন্ধ', 'বই নেই|প্রতি স্কুলে গড়ে ২০টি বই', 'ঝরে পড়া|পঞ্চম শ্রেণির পর ৪০%'] },
      { kind: 'stats', head: 'আমাদের লক্ষ্য', stats: [{ v: '৫০', l: 'টি স্কুল' }, { v: '২০,০০০', l: 'বই' }, { v: '৮,০০০', l: 'শিশু উপকৃত' }] },
      { kind: 'agenda', head: 'পরিকল্পনা', items: ['জানুয়ারি|নৌকা ও বই কেনা', 'এপ্রিল|প্রথম ২০টি স্কুল', 'জুলাই|বাকি ৩০টি স্কুল', 'ডিসেম্বর|মূল্যায়ন'] },
      { kind: 'quote', head: 'একজন শিক্ষক, নিকলী', sub: 'নৌকা যেদিন আসে, সেদিন কেউ স্কুল কামাই করে না।' },
      { kind: 'end', head: 'একটি বই, একটি ভবিষ্যৎ', sub: 'অনুদান: boi@haor.example' },
    ],
  }),
  wd('wd2-programme-akdh-bn', 'p2WeddingProgramme', 'emerald', 'notoserif-hind', ['Akdh & walima programme', 'আকদ ও ওয়ালিমার অনুষ্ঠানসূচি'], ['wedding', 'akdh', 'walima', 'bangla'], 'bn', {
    kicker: 'বিসমিল্লাহির রাহমানির রাহিম', head: 'নুসাইবা ও আব্দুল্লাহ', sub: 'আমাদের সন্তানদের শুভ বিবাহে দোয়া ও উপস্থিতি কামনা করি।', items: ['আকদ|শুক্র, ৮ জানুয়ারি · বাদ জুমা|বায়তুল আমান জামে মসজিদ', 'ওয়ালিমা|শনি, ৯ জানুয়ারি · দুপুর ১টা|গ্রিন গার্ডেন কনভেনশন হল'], icons: ['lucide:moon', 'lucide:utensils'], note: 'যোগাযোগ: ০১৮০০-০০০০০০',
  }),
];

export const PRINT2_PACKS: Entry[][] = [POSTER2, FLYER2, INVITATION2, WEDDING2, CARD2, RESUME2, CERT2, DECK2, TICKET2, EXTRA2];
