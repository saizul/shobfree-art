/** Business cards, logos, resumes, presentations. All names and contacts are fictional. */
import { def } from './def.ts';

const bc = def('business-card');
const lg = def('logo');
const cv = def('resume');
const pr = def('presentation');

export const BUSINESS_CARD = [
  bc('bc-split-architect', 'cardSplit', 'slate', 'jakarta-jakarta', ['Architect business card', 'স্থপতির বিজনেস কার্ড'], ['business card', 'architect', 'minimal'], 'en', {
    name: 'Nadia Karim', role: 'Architect', brand: 'Karim Studio', phone: '+880 1700 000000', email: 'nadia@karim.example', web: 'karim.example',
  }),
  bc('bc-center-cafe', 'cardCenter', 'terracotta', 'dmserif-dmsans', ['Cafe business card', 'ক্যাফের বিজনেস কার্ড'], ['business card', 'cafe', 'food'], 'en', {
    brand: 'Kettle & Co.', sub: 'Coffee · Tea · Cakes', icon: 'lucide:coffee', name: 'Rahim Uddin', role: 'Owner', phone: '+880 1800 000000', email: 'hello@kettle.example', place: 'House 9, Road 2, Banani',
  }),
  bc('bc-diag-doctor-bn', 'cardDiagonal', 'ocean', 'hind-poppins', ['Doctor visiting card (Bangla)', 'ডাক্তারের ভিজিটিং কার্ড'], ['business card', 'doctor', 'bangla'], 'bn', {
    brand: 'শিফা ক্লিনিক', name: 'ডা. ফারহানা ইসলাম', role: 'শিশু বিশেষজ্ঞ', icon: 'lucide:stethoscope', phone: '০১৭০০-০০০০০০', email: 'farhana@shifa.example', web: 'shifa.example',
  }),
  bc('bc-split-lawyer', 'cardSplit', 'ivory', 'cinzel-garamond', ['Lawyer business card', 'আইনজীবীর বিজনেস কার্ড'], ['business card', 'lawyer', 'classic'], 'en', {
    name: 'Imran Hossain', role: 'Advocate, Supreme Court', brand: 'Hossain & Partners', phone: '+880 1900 000000', email: 'imran@hp.example', place: 'Motijheel, Dhaka',
  }),
  bc('bc-center-boutique-bn', 'cardCenter', 'blush', 'tiro-cormorant', ['Boutique card (Bangla)', 'বুটিকের কার্ড'], ['business card', 'boutique', 'fashion'], 'bn', {
    brand: 'নকশি ঘর', sub: 'শাড়ি · থ্রি-পিস · হাতের কাজ', icon: 'lucide:flower-2', name: 'সাবরিনা আক্তার', role: 'স্বত্বাধিকারী', phone: '০১৮০০-০০০০০০', web: 'nakshighor.example', place: 'ধানমন্ডি ২৭, ঢাকা',
  }),
  bc('bc-diag-dev', 'cardDiagonal', 'lime', 'grotesk-plex', ['Developer business card', 'ডেভেলপারের কার্ড'], ['business card', 'developer', 'tech'], 'en', {
    brand: 'Lipi Labs', name: 'Tanvir Ahmed', role: 'Software engineer', icon: 'lucide:code', phone: '+880 1600 000000', email: 'tanvir@lipi.example', web: 'lipi.example',
  }),
];

export const LOGO = [
  lg('lg-mono-studio', 'logoMonogram', 'paper', 'cinzel-garamond', ['Monogram logo', 'মনোগ্রাম লোগো'], ['logo', 'monogram', 'studio'], 'en', { head: 'Rahman Studio', sub: 'Interior design' }),
  lg('lg-tile-green', 'logoTile', 'mint', 'poppins-dmsans', ['Leaf app logo', 'পাতার লোগো'], ['logo', 'app', 'nature'], 'en', { head: 'Sobuj', sub: 'Plants & gardening', icon: 'lucide:sprout' }),
  lg('lg-emblem-cafe', 'logoEmblem', 'terracotta', 'oswald-sourcesans', ['Cafe emblem logo', 'ক্যাফে এমব্লেম লোগো'], ['logo', 'emblem', 'cafe'], 'en', { head: 'KETTLE & CO', sub: 'EST. 2026', icon: 'lucide:coffee' }),
  lg('lg-word-bn', 'logoWordmark', 'boishakh', 'galada-hind', ['Bangla wordmark logo', 'বাংলা ওয়ার্ডমার্ক লোগো'], ['logo', 'wordmark', 'bangla'], 'bn', { head: 'রঙতুলি', sub: 'আর্ট স্কুল' }),
  lg('lg-tile-tech', 'logoTile', 'midnight', 'grotesk-plex', ['Tech logo', 'টেক লোগো'], ['logo', 'tech', 'startup'], 'en', { head: 'Megh Labs', sub: 'Cloud tools for small teams', icon: 'lucide:zap' }),
  lg('lg-emblem-bn', 'logoEmblem', 'forest', 'baloo-hind', ['Bangla emblem logo', 'বাংলা এমব্লেম লোগো'], ['logo', 'emblem', 'bangla'], 'bn', { head: 'চা বাগান', sub: 'খাঁটি সিলেটি চা', icon: 'lucide:leaf' }),
  lg('lg-mono-bn', 'logoMonogram', 'royal', 'notoserif-hind', ['Bangla monogram logo', 'বাংলা মনোগ্রাম লোগো'], ['logo', 'monogram', 'bangla'], 'bn', { head: 'আলো প্রকাশনী', sub: 'বই ও পত্রিকা' }),
  lg('lg-word-shop', 'logoWordmark', 'coral', 'fredoka-nunito', ['Shop wordmark logo', 'দোকানের ওয়ার্ডমার্ক'], ['logo', 'wordmark', 'shop'], 'en', { head: 'Mishti', sub: 'Sweets & bakes' }),
];

const jobsEn = [
  { role: 'Senior product designer', org: 'Megh Labs, Dhaka', when: '2023 – now', text: 'Lead design for a cloud invoicing app used by 40,000 small shops. Built the design system and Bangla type scale.' },
  { role: 'UI designer', org: 'Pixel Pathshala', when: '2020 – 2023', text: 'Designed mobile courses for 200k learners; ran weekly usability tests in Bangla.' },
  { role: 'Graphic designer', org: 'Nodi Advertising', when: '2018 – 2020', text: 'Print and social campaigns for FMCG and telecom clients.' },
];
const eduEn = [{ role: 'BFA, Graphic Design', org: 'Riverside University of Arts', when: '2014 – 2018' }];
const jobsBn = [
  { role: 'হিসাবরক্ষক', org: 'মেঘনা ট্রেডার্স, চট্টগ্রাম', when: '২০২২ – বর্তমান', text: 'মাসিক হিসাব, ভ্যাট রিটার্ন ও বেতন প্রক্রিয়া পরিচালনা।' },
  { role: 'সহকারী হিসাবরক্ষক', org: 'পদ্মা লজিস্টিকস', when: '২০১৯ – ২০২২', text: 'দৈনিক লেনদেন, ব্যাংক রিকনসিলিয়েশন ও স্টক রিপোর্ট।' },
];
const eduBn = [
  { role: 'বি.কম (অনার্স), হিসাববিজ্ঞান', org: 'কর্ণফুলী সরকারি কলেজ', when: '২০১৪ – ২০১৮' },
  { role: 'এইচএসসি, ব্যবসায় শিক্ষা', org: 'বন্দরনগরী কলেজ', when: '২০১৩' },
];
const L_BN = { contact: 'যোগাযোগ', skills: 'দক্ষতা', langs: 'ভাষা', exp: 'কর্মঅভিজ্ঞতা', edu: 'শিক্ষাগত যোগ্যতা', awards: 'অর্জন' };

export const RESUME = [
  cv('cv-sidebar-designer', 'resumeSidebar', 'slate', 'jakarta-jakarta', ['Designer resume', 'ডিজাইনারের সিভি'], ['resume', 'cv', 'designer'], 'en', {
    name: 'Nadia Islam', role: 'Product designer', sub: 'Product designer with seven years of experience making calm, useful apps for Bangla speakers. I like research, clear writing and shipping.', phone: '+880 1700 000000', email: 'nadia@example.com', web: 'nadia.design', place: 'Dhaka, Bangladesh', jobs: jobsEn, edu: eduEn, skills: ['Figma & prototyping', 'Design systems', 'User research', 'Bangla typography', 'HTML & CSS'], langs: ['Bangla (native)', 'English (fluent)'], items: ['Led the redesign that lifted checkout completion by 18%', 'Speaker, Dhaka Design Week 2025', 'Mentor for 12 junior designers'],
  }),
  cv('cv-band-engineer', 'resumeBand', 'midnight', 'grotesk-plex', ['Engineer resume', 'ইঞ্জিনিয়ারের সিভি'], ['resume', 'cv', 'engineer'], 'en', {
    name: 'Tanvir Ahmed', role: 'Software engineer', sub: 'Backend engineer focused on payments and reliability. Five years building systems that handle millions of transactions a day.', phone: '+880 1600 000000', email: 'tanvir@example.com', web: 'github.example/tanvir', jobs: [
      { role: 'Senior backend engineer', org: 'Taka Pay', when: '2022 – now', text: 'Designed the settlement service; cut reconciliation time from hours to minutes.' },
      { role: 'Software engineer', org: 'Padma Logistics', when: '2019 – 2022', text: 'Built route planning APIs in Go and PostgreSQL; moved 30 services to containers with zero downtime.' },
      { role: 'Junior developer', org: 'Nodi Software', when: '2018 – 2019', text: 'Wrote internal tools for invoicing and stock; first on-call rotation.' },
    ], edu: [{ role: 'BSc, Computer Science', org: 'Eastern Institute of Technology', when: '2015 – 2019' }], skills: ['Go', 'TypeScript', 'PostgreSQL', 'Kafka', 'AWS', 'System design'], langs: ['Bangla', 'English'], items: ['Cut payment failures by 40% with a retry and idempotency layer', 'On-call lead for a team of eight', 'Maintainer of an open Bangla date library'],
  }),
  cv('cv-minimal-teacher', 'resumeMinimal', 'ivory', 'playfair-lato', ['Teacher resume', 'শিক্ষকের সিভি'], ['resume', 'cv', 'teacher'], 'en', {
    name: 'Shirin Akter', role: 'English teacher', sub: 'Secondary school English teacher who makes grammar feel like a game. Ten years in classrooms of forty.', phone: '+880 1800 000000', email: 'shirin@example.com', place: 'Rajshahi', jobs: [
      { role: 'Senior teacher, English', org: 'Alor Poth High School', when: '2018 – now', text: 'Teach classes 8–10; coordinate the debate club and the school magazine.' },
      { role: 'Assistant teacher', org: 'Green Field School', when: '2014 – 2018', text: 'Taught English to classes 6–8 and started the weekly reading hour in the library.' },
    ], edu: [{ role: 'MA, English', org: 'Northbank University', when: '2012 – 2014' }, { role: 'B.Ed', org: 'Teachers Training College', when: '2015' }], skills: ['Lesson planning', 'Spoken English', 'Debate coaching', 'Classroom management'], items: ['Debate team reached the national final twice', 'Wrote the school’s spoken English workbook', 'Best teacher award, district education office, 2023'],
  }),
  cv('cv-sidebar-bn', 'resumeSidebar', 'forest', 'hind-poppins', ['Bangla resume', 'বাংলা জীবনবৃত্তান্ত'], ['resume', 'cv', 'bangla'], 'bn', {
    name: 'মোঃ রাকিবুল হাসান', role: 'হিসাবরক্ষক', sub: 'হিসাব ও ভ্যাট বিষয়ে ছয় বছরের অভিজ্ঞতাসম্পন্ন পরিশ্রমী ও নির্ভরযোগ্য পেশাজীবী।', phone: '০১৭০০-০০০০০০', email: 'rakib@example.com', place: 'চট্টগ্রাম', jobs: jobsBn, edu: eduBn, skills: ['ট্যালি ও এক্সেল', 'ভ্যাট ও ট্যাক্স রিটার্ন', 'বেতন প্রক্রিয়া', 'আর্থিক প্রতিবেদন'], langs: ['বাংলা', 'ইংরেজি'], labels: L_BN, items: ['মাসিক হিসাব বন্ধের সময় ১০ দিন থেকে ৪ দিনে নামিয়ে এনেছি', 'ভ্যাট অডিটে শূন্য আপত্তি, ২০২৫', 'নতুন তিনজন সহকারীকে প্রশিক্ষণ দিয়েছি'],
  }),
  cv('cv-band-bn', 'resumeBand', 'sky', 'anek-montserrat', ['Bangla resume (header)', 'বাংলা সিভি (হেডার)'], ['resume', 'cv', 'bangla'], 'bn', {
    name: 'সুমাইয়া খাতুন', role: 'নার্স', sub: 'রোগীর যত্নে আন্তরিক ও দক্ষ রেজিস্টার্ড নার্স, জরুরি বিভাগে চার বছরের অভিজ্ঞতা।', phone: '০১৯০০-০০০০০০', email: 'sumaiya@example.com', place: 'খুলনা', jobs: [
      { role: 'সিনিয়র স্টাফ নার্স', org: 'শিফা জেনারেল হাসপাতাল', when: '২০২২ – বর্তমান', text: 'জরুরি বিভাগে রোগীর প্রাথমিক মূল্যায়ন ও সেবা।' },
      { role: 'স্টাফ নার্স', org: 'সিটি ক্লিনিক', when: '২০২০ – ২০২২', text: 'মেডিসিন ওয়ার্ডে রোগীর সেবা, ওষুধ প্রদান ও রেকর্ড সংরক্ষণ।' },
      { role: 'ইন্টার্ন নার্স', org: 'খুলনা মেডিকেল কলেজ হাসপাতাল', when: '২০১৯ – ২০২০', text: 'শিশু ও প্রসূতি বিভাগে ছয় মাসের হাতে-কলমে প্রশিক্ষণ।' },
    ], edu: [{ role: 'বিএসসি ইন নার্সিং', org: 'খুলনা নার্সিং কলেজ', when: '২০১৬ – ২০২০' }], skills: ['জরুরি সেবা', 'রোগী পর্যবেক্ষণ', 'ওষুধ ব্যবস্থাপনা', 'রেকর্ড সংরক্ষণ'], langs: ['বাংলা', 'ইংরেজি'], labels: L_BN, items: ['বর্ষসেরা নার্স সম্মাননা, ২০২৪', 'বেসিক লাইফ সাপোর্ট প্রশিক্ষণপ্রাপ্ত', 'ডেঙ্গু মৌসুমে বিশেষ ওয়ার্ড পরিচালনা'],
  }),
  cv('cv-minimal-fresh', 'resumeMinimal', 'mono', 'poppins-dmsans', ['Fresh graduate resume', 'নতুন গ্র্যাজুয়েটের সিভি'], ['resume', 'cv', 'graduate'], 'en', {
    name: 'Arif Chowdhury', role: 'Marketing graduate', sub: 'Recent graduate who ran social media for three student clubs and grew a small bakery’s page to 20,000 followers.', phone: '+880 1500 000000', email: 'arif@example.com', web: 'arif.example', jobs: [
      { role: 'Marketing intern', org: 'Mishti Bakes', when: 'Jan – Jun 2026', text: 'Planned weekly posts and ran two giveaway campaigns.' },
      { role: 'Social media lead', org: 'University Debate Club', when: '2024 – 2026', text: 'Designed event posts and grew the page to 8,000 followers.' },
      { role: 'Volunteer', org: 'Boi Bondhu Library Drive', when: '2023 – 2024' },
    ], edu: [{ role: 'BBA, Marketing', org: 'Lakeside Business School', when: '2022 – 2026' }], skills: ['Content planning', 'Graphic design', 'Meta ads', 'Copywriting in Bangla & English'], items: ['Grew a bakery page from 2,000 to 20,000 followers in six months', 'Winner, inter-university marketing case competition 2025', 'Organised a 300-person charity book drive'],
  }),
];

export const PRESENTATION = [
  pr('pr-clean-pitch', 'deckClean', 'sky', 'jakarta-jakarta', ['Startup pitch deck', 'স্টার্টআপ পিচ ডেক'], ['presentation', 'pitch', 'startup'], 'en', {
    kicker: 'Seed round 2026', slides: [
      { kind: 'title', head: 'Lipi: a Bangla keyboard that learns you', sub: 'Faster typing for 230 million Bangla speakers.' },
      { kind: 'agenda', head: 'Today', items: ['The problem', 'Our product', 'Traction', 'The ask'] },
      { kind: 'bullets', head: 'Why now', items: ['Phones are the first computer for most users', 'Typing Bangla is still slow and error-prone', 'On-device AI makes prediction private and fast'] },
      { kind: 'stats', head: 'Traction', stats: [{ v: '120k', l: 'monthly active users' }, { v: '4.7', l: 'average store rating' }, { v: '38%', l: 'faster typing in tests' }], sub: 'Figures are placeholders: replace them with your own.' },
      { kind: 'end', head: 'Thank you', sub: 'hello@lipi.example' },
    ],
  }),
  pr('pr-bold-report', 'deckBold', 'royal', 'montserrat-opensans', ['Annual report deck', 'বার্ষিক প্রতিবেদন'], ['presentation', 'report', 'business'], 'en', {
    kicker: 'Annual report', slides: [
      { kind: 'title', head: 'Our year in review', sub: 'Padma Logistics · 2026' },
      { kind: 'stats', head: 'Highlights', stats: [{ v: '64', l: 'districts served' }, { v: '1.2M', l: 'parcels delivered' }, { v: '98%', l: 'on-time rate' }] },
      { kind: 'bullets', head: 'What worked', items: ['Same-day delivery inside Dhaka', 'Cash-on-delivery settled in 24 hours', 'New hubs in Rangpur and Barishal'] },
      { kind: 'quote', head: 'From a customer', sub: 'They pick up from my shop at five and my buyers in Sylhet get it the next morning.' },
      { kind: 'end', head: 'Next year: faster, greener, closer', sub: 'Thank you to every rider and partner.' },
    ],
  }),
  pr('pr-clean-bn-class', 'deckClean', 'mint', 'hind-poppins', ['Class lecture deck (Bangla)', 'ক্লাস লেকচার স্লাইড'], ['presentation', 'education', 'bangla'], 'bn', {
    kicker: 'অধ্যায় ৩', slides: [
      { kind: 'title', head: 'সালোকসংশ্লেষণ', sub: 'গাছ কীভাবে খাবার তৈরি করে' },
      { kind: 'agenda', head: 'আজকের আলোচনা', items: ['সংজ্ঞা', 'প্রয়োজনীয় উপাদান', 'ধাপসমূহ', 'গুরুত্ব'] },
      { kind: 'bullets', head: 'প্রয়োজনীয় উপাদান', items: ['সূর্যের আলো', 'পানি', 'কার্বন ডাই-অক্সাইড', 'ক্লোরোফিল'] },
      { kind: 'stats', head: 'কিছু তথ্য', stats: [{ v: '৬', l: 'অণু কার্বন ডাই-অক্সাইড লাগে' }, { v: '১', l: 'অণু গ্লুকোজ তৈরি হয়' }, { v: '৬', l: 'অণু অক্সিজেন বের হয়' }] },
      { kind: 'end', head: 'ধন্যবাদ', sub: 'প্রশ্ন থাকলে করো' },
    ],
  }),
  pr('pr-bold-bn-ngo', 'deckBold', 'forest', 'anek-montserrat', ['NGO project deck (Bangla)', 'প্রকল্প উপস্থাপনা'], ['presentation', 'ngo', 'bangla'], 'bn', {
    kicker: 'প্রকল্প প্রস্তাবনা', slides: [
      { kind: 'title', head: 'নিরাপদ পানি, সুস্থ গ্রাম', sub: 'সাতক্ষীরার ১২টি গ্রামে পানি বিশুদ্ধকরণ প্রকল্প' },
      { kind: 'bullets', head: 'সমস্যা', items: ['লবণাক্ত পানি', 'দূরের পুকুরে যেতে হয়', 'পানিবাহিত রোগ বাড়ছে'] },
      { kind: 'stats', head: 'লক্ষ্য', stats: [{ v: '১২', l: 'গ্রাম' }, { v: '৮,০০০', l: 'মানুষ উপকৃত' }, { v: '২৪', l: 'পানি শোধনাগার' }] },
      { kind: 'quote', head: 'গ্রামবাসীর কথা', sub: 'এখন আর মেয়েদের দুই মাইল হেঁটে পানি আনতে হবে না।' },
      { kind: 'end', head: 'একসাথে কাজ করি', sub: 'যোগাযোগ: info@pani.example' },
    ],
  }),
  pr('pr-clean-marketing', 'deckClean', 'coral', 'poppins-dmsans', ['Marketing plan deck', 'মার্কেটিং পরিকল্পনা'], ['presentation', 'marketing', 'plan'], 'en', {
    kicker: 'Q3 plan', slides: [
      { kind: 'title', head: 'Marketing plan for Mishti Bakes', sub: 'July – September 2026' },
      { kind: 'agenda', head: 'Agenda', items: ['Where we are', 'Goals', 'Channels', 'Budget'] },
      { kind: 'bullets', head: 'Channels', items: ['Facebook and Instagram posts three times a week', 'Food bloggers in Dhanmondi and Gulshan', 'Pre-order offers for Eid and Puja'] },
      { kind: 'stats', head: 'Goals', stats: [{ v: '+30%', l: 'online orders' }, { v: '25k', l: 'page followers' }, { v: '৳2L', l: 'monthly budget cap' }] },
      { kind: 'end', head: 'Questions?', sub: 'marketing@mishti.example' },
    ],
  }),
  pr('pr-bold-workshop', 'deckBold', 'dusk', 'grotesk-plex', ['Workshop deck', 'কর্মশালার স্লাইড'], ['presentation', 'workshop', 'training'], 'en', {
    kicker: 'Workshop', slides: [
      { kind: 'title', head: 'Designing for Bangla readers', sub: 'Type, layout and colour for screens' },
      { kind: 'agenda', head: 'Plan for today', items: ['Choosing fonts', 'Line height and spacing', 'Contrast', 'Practice'] },
      { kind: 'bullets', head: 'Rules of thumb', items: ['Use 1.4–1.6 line height for Bangla body text', 'Never stretch or fake-bold a font', 'Check contrast before you post'] },
      { kind: 'quote', head: 'Remember', sub: 'If it is hard to read, it will not be read.' },
      { kind: 'end', head: 'Thank you', sub: 'Slides: designtalks.example' },
    ],
  }),
];
