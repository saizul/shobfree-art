/** WP13-A: occasion & festival templates (wave 3). Original copy; names, numbers and sites are fictional. */
import type { Entry } from '../catalog.ts';
import { def } from './def.ts';

const ei = def('eid');
const ra = def('ramadan');
const pb = def('pohela-boishakh');
const ek = def('ekushey-february');
const vd = def('victory-day');
const id = def('independence-day');
const pj = def('durga-puja');
const ny = def('new-year');
const xm = def('christmas');
const bd = def('birthday');
const an = def('anniversary');
const md = def('mothers-day');
const cd = def('condolence');

const TIMES_NOTE_BN = 'সময় আনুমানিক; স্থানীয় মসজিদের সময়সূচি মিলিয়ে নিন।';

export const EID3: Entry[] = [
  ei('eid3-arch-bn', 'o3MoonArch', 'emerald', 'galada-hind', ['Eid greeting with moon arch', 'চাঁদের খিলানে ঈদের শুভেচ্ছা'], ['eid', 'greeting', 'moon', 'bangla'], 'bn', {
    head: 'ঈদ মোবারক', sub: 'খুশির এই দিনে আপনার ঘরে ঘরে ছড়িয়ে পড়ুক আনন্দ, শান্তি আর ভালোবাসা।', brand: 'সবুজ ছায়া হাউজিং সোসাইটি',
  }),
  ei('eid3-arch-en', 'o3MoonArch', 'royal', 'cormorant-vibes', ['Eid Mubarak moon arch post', 'ঈদ মোবারক চাঁদের খিলান'], ['eid', 'greeting', 'english'], 'en', {
    head: 'Eid Mubarak', sub: 'Wishing you a table full of food, a home full of laughter and a heart full of peace.', brand: 'The Rahman family',
  }),
  ei('eid3-arch-story-bn', 'o3MoonArch', 'forest', 'tiro-noto', ['Eid story with moon arch', 'চাঁদের খিলানে ঈদের স্টোরি'], ['eid', 'story', 'greeting', 'bangla'], 'bn', {
    head: 'ঈদুল ফিতরের শুভেচ্ছা', sub: 'আল্লাহ আমাদের সবার রোজা ও ইবাদত কবুল করুন।', brand: 'মাহমুদ ও পরিবার',
  }, 'story'),
  ei('eid3-arch-adha-story', 'o3MoonArch', 'midnight', 'playfair-lato', ['Eid al-Adha story', 'ঈদুল আজহার স্টোরি'], ['eid', 'eid al adha', 'story', 'english'], 'en', {
    head: 'Eid al-Adha Mubarak', sub: 'May your sacrifices be accepted and your blessings shared.', brand: 'Kettle & Co.',
  }, 'story'),
  ei('eid3-mosaic-bn', 'o3Mosaic', 'emerald', 'notoserif-hind', ['Eid greeting medallion', 'ঈদের শুভেচ্ছা মেডেলিয়ন'], ['eid', 'greeting', 'geometric', 'bangla'], 'bn', {
    kicker: 'পবিত্র ঈদুল আজহা', head: 'ঈদ মোবারক', sub: 'ত্যাগের আলোয় আলোকিত হোক সবার জীবন।', brand: 'মেঘনা ট্রেডার্স',
  }),
  ei('eid3-mosaic-en', 'o3Mosaic', 'royal', 'cinzel-garamond', ['Eid medallion post', 'ঈদ মেডেলিয়ন পোস্ট'], ['eid', 'greeting', 'geometric', 'english'], 'en', {
    kicker: 'Eid ul-Fitr', head: 'Eid Mubarak', sub: 'From our family to yours, peace and joy this Eid.', brand: 'Northwind Research',
  }),
  ei('eid3-mosaic-corp', 'o3Mosaic', 'crimson', 'playfair-lato', ['Corporate Eid greeting', 'প্রতিষ্ঠানের ঈদ শুভেচ্ছা'], ['eid', 'corporate', 'greeting', 'english'], 'en', {
    kicker: 'Season’s greetings', head: 'Eid Mubarak', sub: 'Our offices will be closed from 6 to 10 April. Happy holidays to all our clients.', brand: 'Keystone Properties',
  }),
  ei('eid3-mosaic-story-bn', 'o3Mosaic', 'forest', 'galada-hind', ['Eid medallion story', 'ঈদ মেডেলিয়ন স্টোরি'], ['eid', 'story', 'greeting', 'bangla'], 'bn', {
    kicker: 'চাঁদ রাত', head: 'কাল ঈদ!', sub: 'মেহেদি রাঙা হাতে আর নতুন জামায় কাটুক খুশির দিন।', brand: 'নুসরাত',
  }, 'story'),
  ei('eid3-offer-fashion-bn', 'o3FestOffer', 'crimson', 'anek-montserrat', ['Eid fashion sale', 'ঈদের পোশাকে ছাড়'], ['eid', 'sale', 'fashion', 'bangla'], 'bn', {
    kicker: 'ঈদ কালেকশন', off: '৩০%', note: 'পর্যন্ত ছাড়', head: 'পাঞ্জাবি, শাড়ি ও থ্রি-পিসে *ঈদ অফার*', date: 'চাঁদ রাত পর্যন্ত', brand: 'রঙ বুটিক', phone: '01700-000519', labels: { motif: 'lantern' },
  }),
  ei('eid3-offer-shoes', 'o3FestOffer', 'midnight', 'montserrat-opensans', ['Eid shoe sale', 'ঈদের জুতার সেল'], ['eid', 'sale', 'shoes', 'english'], 'en', {
    kicker: 'Eid sale', off: '25%', note: 'OFF', head: 'New shoes for *Eid day*', sub: 'On all sandals and loafers. Free home delivery in Dhaka.', brand: 'Footnote Store', web: 'footnote.example', labels: { motif: 'lantern' },
  }),
  ei('eid3-offer-food-story', 'o3FestOffer', 'forest', 'baloo-hind', ['Eid catering offer story', 'ঈদের ক্যাটারিং অফার স্টোরি'], ['eid', 'catering', 'offer', 'bangla'], 'bn', {
    kicker: 'ঈদ স্পেশাল', off: '১৫%', note: 'ছাড়', head: 'ঈদের দাওয়াতে কাচ্চি ও রেজালা', sub: '১০ জনের বেশি অর্ডারে ফ্রি বোরহানি।', phone: '01700-000412', brand: 'গ্রিল হাউস', labels: { motif: 'lantern' },
  }, 'story'),
  ei('eid3-photo-bn', 'o3PhotoGreeting', 'emerald', 'galada-hind', ['Eid photo greeting', 'ছবিসহ ঈদের শুভেচ্ছা'], ['eid', 'greeting', 'photo', 'bangla'], 'bn', {
    kicker: 'ঈদুল ফিতর', head: 'ঈদ মোবারক', sub: 'প্রিয়জনের সাথে কাটুক আনন্দময় ঈদ।', brand: 'আলো কোচিং সেন্টার', labels: { photo: 'food-01' },
  }),
  ei('eid3-photo-en', 'o3PhotoGreeting', 'royal', 'playfair-lato', ['Eid lights greeting', 'আলোর ঈদ শুভেচ্ছা'], ['eid', 'greeting', 'lights', 'english'], 'en', {
    head: 'Eid Mubarak', sub: 'May the lights of Eid fill your home with warmth.', brand: 'Corner Cup', labels: { photo: 'night' },
  }),
  ei('eid3-photo-story-both', 'o3PhotoGreeting', 'forest', 'tiro-cormorant', ['Bilingual Eid story', 'দ্বিভাষিক ঈদ স্টোরি'], ['eid', 'story', 'bilingual'], 'both', {
    kicker: 'Eid Mubarak', head: 'ঈদ মোবারক', sub: 'Peace, joy and full plates to everyone we love.', brand: 'Farhan & Tania', labels: { photo: 'night-02' },
  }, 'story'),
  ei('eid3-dawat-bn', 'o3IftarInvite', 'emerald', 'galada-hind', ['Eid dawat invitation', 'ঈদের দাওয়াত'], ['eid', 'invitation', 'dawat', 'bangla'], 'bn', {
    kicker: 'ঈদের দাওয়াত', head: 'ঈদের দিন দুপুরে আমাদের বাসায় আসবেন', sub: 'পোলাও, রোস্ট আর মায়ের হাতের সেমাই অপেক্ষা করছে।', date: 'ঈদের দিন, দুপুর ১টা', place: 'বাড়ি ১২, রোড ৫, মিরপুর', brand: 'হাসান পরিবার',
  }),
  ei('eid3-reunion', 'o3IftarInvite', 'royal', 'cormorant-vibes', ['Eid reunion invitation', 'ঈদ পুনর্মিলনী আমন্ত্রণ'], ['eid', 'reunion', 'invitation', 'english'], 'en', {
    kicker: 'You are invited', head: 'Eid Reunion Dinner', sub: 'Old friends, long tables and a lot of biryani.', date: 'Third day of Eid, 8 PM', place: 'Banyan Tree Cafe, Uttara', brand: 'Batch of 2012',
  }, 'story'),
];

export const RAMADAN3: Entry[] = [
  ra('ra3-times-dhaka-bn', 'o3RamadanTimes', 'emerald', 'hind-poppins', ['Ramadan sehri iftar timetable', 'সেহরি ও ইফতারের সময়সূচি'], ['ramadan', 'sehri', 'iftar', 'timetable', 'bangla'], 'bn', {
    kicker: 'রমজান ১৪৪৮', head: 'সেহরি ও ইফতারের সময়সূচি', sub: 'ঢাকা ও পার্শ্ববর্তী এলাকা',
    items: ['রমজান ১|৯ ফেব্রু, মঙ্গল|৫:১৫|৫:৫০', 'রমজান ২|১০ ফেব্রু, বুধ|৫:১৪|৫:৫১', 'রমজান ৩|১১ ফেব্রু, বৃহঃ|৫:১৪|৫:৫১', 'রমজান ৪|১২ ফেব্রু, শুক্র|৫:১৩|৫:৫২', 'রমজান ৫|১৩ ফেব্রু, শনি|৫:১৩|৫:৫২', 'রমজান ৬|১৪ ফেব্রু, রবি|৫:১২|৫:৫৩', 'রমজান ৭|১৫ ফেব্রু, সোম|৫:১১|৫:৫৪'],
    labels: { cols: 'রোজা|তারিখ|সেহরি শেষ|ইফতার' }, note: TIMES_NOTE_BN, brand: 'বায়তুল আমান মসজিদ',
  }),
  ra('ra3-times-ctg-bn', 'o3RamadanTimes', 'royal', 'notoserif-hind', ['Ramadan timetable (Chattogram)', 'রমজানের সময়সূচি (চট্টগ্রাম)'], ['ramadan', 'timetable', 'chattogram', 'bangla'], 'bn', {
    kicker: 'প্রথম সপ্তাহ', head: 'রমজানের সময়সূচি', sub: 'চট্টগ্রাম মহানগর',
    items: ['১|৯ ফেব্রু|৫:১১|৫:৪৫', '২|১০ ফেব্রু|৫:১০|৫:৪৬', '৩|১১ ফেব্রু|৫:১০|৫:৪৬', '৪|১২ ফেব্রু|৫:০৯|৫:৪৭', '৫|১৩ ফেব্রু|৫:০৯|৫:৪৭'],
    labels: { cols: 'রোজা|তারিখ|সেহরি|ইফতার' }, note: TIMES_NOTE_BN, brand: 'মেঘনা ট্রেডার্স',
  }),
  ra('ra3-times-en', 'o3RamadanTimes', 'midnight', 'jakarta-jakarta', ['Ramadan timetable (English)', 'রমজানের সময়সূচি (ইংরেজি)'], ['ramadan', 'timetable', 'english'], 'en', {
    kicker: 'Ramadan 1448', head: 'Sehri & Iftar Times', sub: 'Dhaka, first week',
    items: ['Day 1|Tue, 9 Feb|5:15 AM|5:50 PM', 'Day 2|Wed, 10 Feb|5:14 AM|5:51 PM', 'Day 3|Thu, 11 Feb|5:14 AM|5:51 PM', 'Day 4|Fri, 12 Feb|5:13 AM|5:52 PM', 'Day 5|Sat, 13 Feb|5:13 AM|5:52 PM', 'Day 6|Sun, 14 Feb|5:12 AM|5:53 PM'],
    note: 'Approximate times. Check with your local mosque.', brand: 'Spice Lane Kitchen',
  }),
  ra('ra3-times-story-bn', 'o3RamadanTimes', 'forest', 'hind-poppins', ['Ramadan timetable story', 'রমজানের সময়সূচি স্টোরি'], ['ramadan', 'timetable', 'story', 'bangla'], 'bn', {
    kicker: 'রমজান মোবারক', head: 'আজকের সেহরি ও ইফতার', sub: 'সিলেট বিভাগ',
    items: ['১|৯ ফেব্রু|৫:০৯|৫:৪৫', '২|১০ ফেব্রু|৫:০৮|৫:৪৬', '৩|১১ ফেব্রু|৫:০৮|৫:৪৬', '৪|১২ ফেব্রু|৫:০৭|৫:৪৭', '৫|১৩ ফেব্রু|৫:০৭|৫:৪৮', '৬|১৪ ফেব্রু|৫:০৬|৫:৪৮', '৭|১৫ ফেব্রু|৫:০৫|৫:৪৯', '৮|১৬ ফেব্রু|৫:০৫|৫:৫০'],
    labels: { cols: 'রোজা|তারিখ|সেহরি|ইফতার' }, note: TIMES_NOTE_BN, brand: 'চা-কথা',
  }, 'story'),
  ra('ra3-times-shop-bn', 'o3RamadanTimes', 'sunshine', 'baloo-hind', ['Shop Ramadan timetable', 'দোকানের রমজান সময়সূচি'], ['ramadan', 'timetable', 'shop', 'bangla'], 'bn', {
    kicker: 'রমজানে আমাদের পাশে থাকুন', head: 'সেহরি-ইফতারের সময়', sub: 'রাজশাহী',
    items: ['১|৯ ফেব্রু|৫:২১|৫:৫৮', '২|১০ ফেব্রু|৫:২০|৫:৫৯', '৩|১১ ফেব্রু|৫:২০|৫:৫৯', '৪|১২ ফেব্রু|৫:১৯|৬:০০', '৫|১৩ ফেব্রু|৫:১৯|৬:০০'],
    labels: { cols: 'রোজা|তারিখ|সেহরি|ইফতার' }, note: TIMES_NOTE_BN, brand: 'মৌচাক ফুডস',
  }),
  ra('ra3-iftar-bn', 'o3IftarInvite', 'emerald', 'galada-hind', ['Iftar mahfil invitation', 'ইফতার মাহফিলের দাওয়াত'], ['ramadan', 'iftar', 'invitation', 'bangla'], 'bn', {
    kicker: 'দাওয়াত', head: 'ইফতার ও দোয়া মাহফিল', sub: 'সকল সদস্য ও শুভানুধ্যায়ীকে সবিনয় আমন্ত্রণ।', date: 'শুক্রবার, ১৯ ফেব্রুয়ারি', time: 'আসরের পর', place: 'ক্লাব প্রাঙ্গণ, শান্তিনগর', brand: 'নবীন সংঘ',
  }),
  ra('ra3-iftar-office', 'o3IftarInvite', 'midnight', 'playfair-lato', ['Office iftar invitation', 'অফিস ইফতারের আমন্ত্রণ'], ['ramadan', 'iftar', 'office', 'english'], 'en', {
    kicker: 'Team iftar', head: 'Iftar with the Stackhouse team', sub: 'Families welcome. Please RSVP by Tuesday.', date: 'Thu, 25 Feb', time: '5:30 PM', place: 'Rooftop, Level 9', brand: 'Stackhouse',
  }),
  ra('ra3-iftar-story-bn', 'o3IftarInvite', 'royal', 'tiro-noto', ['Family iftar story', 'পারিবারিক ইফতার স্টোরি'], ['ramadan', 'iftar', 'story', 'bangla'], 'bn', {
    kicker: 'পারিবারিক ইফতার', head: 'সবাই মিলে ইফতার', sub: 'এই শুক্রবার নানুবাড়িতে। কেউ বাদ পড়বেন না!', date: 'শুক্রবার, ইফতারের আগে', place: 'নানুবাড়ি, কলাবাগান', brand: 'রিনা খালা',
  }, 'story'),
  ra('ra3-iftar-menu', 'o3IftarInvite', 'forest', 'cormorant-vibes', ['Iftar platter offer', 'ইফতার প্ল্যাটার অফার'], ['ramadan', 'iftar', 'restaurant', 'english'], 'en', {
    kicker: 'Ramadan special', head: 'Iftar Platter for Two', sub: 'Dates, haleem, beguni, piyaju, jilapi and a cold drink.', time: 'Pre-order by 3 PM', phone: '01700-000412', cta: '৳650 per box', brand: 'Grill House',
  }),
  ra('ra3-arch-bn', 'o3MoonArch', 'emerald', 'notoserif-hind', ['Ramadan Mubarak greeting', 'রমজান মোবারক শুভেচ্ছা'], ['ramadan', 'greeting', 'moon', 'bangla'], 'bn', {
    head: 'আহলান সাহলান মাহে রমজান', sub: 'রহমত, মাগফিরাত ও নাজাতের মাসে সবার জন্য শুভকামনা।', brand: 'আলোকিত স্কুল',
  }),
  ra('ra3-arch-en', 'o3MoonArch', 'dusk', 'cormorant-vibes', ['Ramadan Kareem story', 'রমজান কারিম স্টোরি'], ['ramadan', 'story', 'greeting', 'english'], 'en', {
    head: 'Ramadan Kareem', sub: 'Calm suhoors, joyful iftars and a month of mercy.', brand: 'Mombati Studio',
  }, 'story'),
  ra('ra3-mosaic-bn', 'o3Mosaic', 'royal', 'galada-hind', ['Ramadan medallion post', 'রমজান মেডেলিয়ন পোস্ট'], ['ramadan', 'greeting', 'geometric', 'bangla'], 'bn', {
    kicker: 'স্বাগতম', head: 'রমজান মোবারক', sub: 'সংযম ও ইবাদতে কাটুক প্রতিটি দিন।', brand: 'তাঁতঘর',
  }),
  ra('ra3-mosaic-hours', 'o3Mosaic', 'emerald', 'jakarta-jakarta', ['Ramadan opening hours', 'রমজানে খোলার সময়'], ['ramadan', 'opening hours', 'shop', 'english'], 'en', {
    kicker: 'Ramadan hours', head: 'Open 10 AM – 4 PM & 8 PM – 1 AM', sub: 'Closed for iftar from 5:30 to 7:30 PM.', brand: 'Corner Cup',
  }),
  ra('ra3-photo-bn', 'o3PhotoGreeting', 'forest', 'tiro-noto', ['Ramadan photo greeting', 'ছবিসহ রমজানের শুভেচ্ছা'], ['ramadan', 'greeting', 'photo', 'bangla'], 'bn', {
    kicker: 'মাহে রমজান', head: 'রমজান কারিম', sub: 'এই মাসে বেশি বেশি দান করি, অভাবীর পাশে দাঁড়াই।', brand: 'সবুজ পথ ফাউন্ডেশন', labels: { photo: 'night' },
  }),
  ra('ra3-photo-story', 'o3PhotoGreeting', 'royal', 'playfair-lato', ['Ramadan lantern story', 'রমজানের লণ্ঠন স্টোরি'], ['ramadan', 'story', 'lights', 'english'], 'en', {
    kicker: 'Ramadan', head: 'A month of light', sub: 'Share a meal. Share a smile.', brand: 'Haat Online', labels: { photo: 'night-01' },
  }, 'story'),
];

export const BOISHAKH3: Entry[] = [
  pb('pb3-alpana-bn', 'o3Alpana', 'boishakh', 'galada-hind', ['Alpana new year greeting', 'আলপনায় নববর্ষের শুভেচ্ছা'], ['boishakh', 'alpana', 'greeting', 'bangla'], 'bn', {
    head: 'শুভ *নববর্ষ* ১৪৩৪', sub: 'নতুন বছরে নতুন আলোয় ভরে উঠুক সবার জীবন।', brand: 'সাংস্কৃতিক সংঘ, খুলনা',
  }),
  pb('pb3-alpana-en', 'o3Alpana', 'boishakh', 'playfair-lato', ['Bengali New Year alpana post', 'বাংলা নববর্ষ আলপনা পোস্ট'], ['boishakh', 'alpana', 'english'], 'both', {
    head: 'Shubho *Noboborsho*', sub: 'Happy Bengali New Year 1434 from all of us. শুভ নববর্ষ!', brand: 'Kite Digital',
  }),
  pb('pb3-alpana-story-bn', 'o3Alpana', 'puja', 'atma-anek', ['Boishakh alpana story', 'বৈশাখের আলপনা স্টোরি'], ['boishakh', 'story', 'alpana', 'bangla'], 'bn', {
    head: 'এসো হে *বৈশাখ*', sub: 'পান্তা-ইলিশ, মঙ্গল শোভাযাত্রা আর লাল-সাদায় রাঙা হোক দিনটি।', brand: 'শিউলি',
  }, 'story'),
  pb('pb3-gamchha-bn', 'o3Gamchha', 'boishakh', 'baloo-hind', ['Gamchha check greeting', 'গামছা নকশায় শুভেচ্ছা'], ['boishakh', 'gamchha', 'greeting', 'bangla'], 'bn', {
    kicker: '১লা বৈশাখ ১৪৩৪', head: 'শুভ নববর্ষ', sub: 'বাঙালির প্রাণের উৎসবে সবাইকে জানাই আন্তরিক শুভেচ্ছা।', brand: 'তাঁতঘর',
  }),
  pb('pb3-gamchha-halkhata', 'o3Gamchha', 'boishakh', 'notoserif-hind', ['Halkhata invitation', 'হালখাতার আমন্ত্রণ'], ['boishakh', 'halkhata', 'shop', 'bangla'], 'bn', {
    kicker: 'হালখাতা', head: 'শুভ হালখাতা উৎসব', sub: 'পুরনো হিসাব মিটিয়ে নতুন খাতায় মিষ্টিমুখের আমন্ত্রণ।', date: '১৪ এপ্রিল, সকাল ১০টা', place: 'মা জুয়েলার্স, তাঁতীবাজার', brand: 'স্বত্বাধিকারী: রণজিৎ সাহা',
  }),
  pb('pb3-gamchha-story', 'o3Gamchha', 'terracotta', 'galada-hind', ['Boishakh gamchha story', 'বৈশাখের গামছা স্টোরি'], ['boishakh', 'story', 'gamchha', 'bilingual'], 'both', {
    kicker: 'Pohela Boishakh', head: 'নতুন বছর, নতুন শুরু', sub: 'Shubho Noboborsho to friends near and far.', brand: 'Tana Clothing',
  }, 'story'),
  pb('pb3-offer-saree-bn', 'o3FestOffer', 'boishakh', 'anek-montserrat', ['Boishakh saree sale', 'বৈশাখী শাড়ির অফার'], ['boishakh', 'sale', 'saree', 'bangla'], 'bn', {
    kicker: 'বৈশাখী অফার', off: '২০%', note: 'ছাড়', head: 'লাল-সাদা শাড়ি ও পাঞ্জাবিতে *বৈশাখী ছাড়*', date: '১০–১৪ এপ্রিল', brand: 'রঙ বুটিক', phone: '01700-000519', labels: { motif: 'bunting' },
  }),
  pb('pb3-offer-food', 'o3FestOffer', 'puja', 'alfa-worksans', ['Boishakh food offer', 'বৈশাখী খাবারের অফার'], ['boishakh', 'food', 'offer', 'english'], 'en', {
    kicker: 'Boishakhi platter', off: '1+1', note: 'on panta-ilish', head: 'Bring a friend for *Noboborsho* lunch', date: '14 April, 11 AM – 4 PM', brand: 'Spice Lane Kitchen', web: 'spicelane.example', labels: { motif: 'bunting' },
  }),
];

export const NATIONAL3: Entry[] = [
  ek('ek3-tribute-bn', 'o3Tribute', 'ekushey', 'notoserif-hind', ['Ekushey tribute post', 'একুশের শ্রদ্ধাঞ্জলি পোস্ট'], ['ekushey', 'shaheed minar', 'tribute', 'bangla'], 'bn', {
    kicker: 'মহান শহীদ দিবস ও আন্তর্জাতিক মাতৃভাষা দিবস', head: 'আমার ভাইয়ের রক্তে রাঙানো একুশে ফেব্রুয়ারি', sub: 'ভাষা শহীদদের প্রতি বিনম্র শ্রদ্ধা।', brand: 'আলোকিত স্কুল', labels: { day: '২১', month: 'ফেব্রুয়ারি', emblem: 'minar' },
  }),
  ek('ek3-tribute-en', 'o3Tribute', 'stone', 'playfair-lato', ['Language Day tribute', 'ভাষা দিবসের শ্রদ্ধাঞ্জলি'], ['ekushey', 'language day', 'tribute', 'english'], 'en', {
    kicker: 'International Mother Language Day', head: 'We remember the martyrs of 1952', sub: 'Every language deserves to be spoken with pride.', brand: 'Northwind Research', labels: { day: '21', month: 'February', emblem: 'minar' },
  }),
  vd('vd3-tribute-bn', 'o3Tribute', 'flag', 'notoserif-hind', ['Victory Day tribute', 'বিজয় দিবসের শ্রদ্ধাঞ্জলি'], ['victory day', 'tribute', 'memorial', 'bangla'], 'bn', {
    kicker: 'মহান বিজয় দিবস', head: 'লাখো শহীদের রক্তে কেনা বিজয়', sub: 'বীর মুক্তিযোদ্ধাদের প্রতি গভীর শ্রদ্ধা।', brand: 'মেঘনা ট্রেডার্স', labels: { day: '১৬', month: 'ডিসেম্বর', emblem: 'memorial' },
  }),
  vd('vd3-photo-en', 'o3PhotoGreeting', 'flag', 'oswald-sourcesans', ['Victory Day photo post', 'বিজয় দিবসের ছবি পোস্ট'], ['victory day', 'photo', 'english'], 'en', {
    kicker: '16 December', head: 'Happy Victory Day', sub: 'Proud of the land, the river and the people.', brand: 'Kite Digital', labels: { photo: 'bangladesh' },
  }),
  id('id3-tribute-bn', 'o3Tribute', 'flag', 'tiro-noto', ['Independence Day flag post', 'স্বাধীনতা দিবসের পতাকা পোস্ট'], ['independence day', 'flag', 'tribute', 'bangla'], 'bn', {
    kicker: 'মহান স্বাধীনতা ও জাতীয় দিবস', head: 'স্বাধীনতা তুমি, লাল-সবুজের অহংকার', sub: 'সকল শহীদের প্রতি বিনম্র শ্রদ্ধা।', brand: 'নবারুণ উচ্চ বিদ্যালয়', labels: { day: '২৬', month: 'মার্চ', emblem: 'flag' },
  }),
  id('id3-photo-en', 'o3PhotoGreeting', 'emerald', 'playfair-lato', ['Independence Day photo greeting', 'স্বাধীনতা দিবসের ছবি শুভেচ্ছা'], ['independence day', 'photo', 'english'], 'en', {
    kicker: '26 March', head: 'Happy Independence Day', sub: 'To the dreamers of 1971, and to every Bangladeshi building on that dream.', brand: 'Stackhouse', labels: { photo: 'bangladesh' },
  }),
  pj('pj3-offer-bn', 'o3FestOffer', 'puja', 'galada-hind', ['Puja shopping offer', 'পূজার কেনাকাটায় অফার'], ['durga puja', 'sale', 'fashion', 'bangla'], 'bn', {
    kicker: 'শারদীয় অফার', off: '২৫%', note: 'পর্যন্ত ছাড়', head: 'পূজার নতুন শাড়ি ও ধুতিতে *বিশেষ ছাড়*', date: 'মহালয়া থেকে দশমী', brand: 'তাঁতঘর', phone: '01700-000615', labels: { motif: 'diya' },
  }),
  pj('pj3-photo-en', 'o3PhotoGreeting', 'puja', 'notoserif-playfair', ['Durga Puja photo greeting', 'দুর্গাপূজার ছবি শুভেচ্ছা'], ['durga puja', 'greeting', 'photo', 'bilingual'], 'both', {
    kicker: 'Shubho Sharodiya', head: 'শুভ শারদীয়া', sub: 'May the goddess bring strength, joy and light to every home.', brand: 'Kapor Fashion House', labels: { photo: 'festival' },
  }),
];

export const NEWYEAR3: Entry[] = [
  ny('ny3-year-en', 'o3YearNumerals', 'midnight', 'montserrat-opensans', ['2027 New Year greeting', '২০২৭ নববর্ষের শুভেচ্ছা'], ['new year', '2027', 'greeting', 'english'], 'en', {
    kicker: 'Cheers to', head: 'Happy New Year', sub: 'Thank you for a wonderful 2026. Here is to bigger things.', brand: 'Kite Digital', labels: { year: '2027' },
  }),
  ny('ny3-year-bn', 'o3YearNumerals', 'royal', 'galada-hind', ['New Year greeting in Bangla', 'ইংরেজি নববর্ষের শুভেচ্ছা'], ['new year', '2027', 'greeting', 'bangla'], 'bn', {
    kicker: 'স্বাগত', head: 'শুভ নববর্ষ', sub: 'নতুন বছর হোক সুস্থতা, সাফল্য আর আনন্দে ভরা।', brand: 'আলো কোচিং সেন্টার', labels: { year: '২০২৭' },
  }),
  ny('ny3-year-story', 'o3YearNumerals', 'dusk', 'cormorant-vibes', ['New Year story', 'নববর্ষের স্টোরি'], ['new year', 'story', 'english'], 'en', {
    kicker: 'New chapter', head: 'Hello, 2027', sub: 'Less scrolling, more living.', brand: '@nadia.travels', labels: { year: '2027' },
  }, 'story'),
  ny('ny3-fire-en', 'o3Fireworks', 'paper', 'playfair-lato', ['Countdown fireworks post', 'কাউন্টডাউন আতশবাজি পোস্ট'], ['new year', 'fireworks', 'countdown', 'english'], 'en', {
    head: 'Out with the old, *in with the new*', sub: 'Wishing you and your family a happy and healthy 2027.', brand: 'Smile Line Dental',
  }),
  ny('ny3-fire-bn', 'o3Fireworks', 'ivory', 'notoserif-hind', ['New Year fireworks post', 'নববর্ষের আতশবাজি পোস্ট'], ['new year', 'fireworks', 'bangla'], 'bn', {
    head: 'বিদায় ২০২৬, *স্বাগত ২০২৭*', sub: 'নতুন বছরে পূরণ হোক সব স্বপ্ন।', brand: 'নগর বার্তা',
  }),
  ny('ny3-fire-story', 'o3Fireworks', 'blush', 'baloo-fredoka', ['New Year party story', 'নিউ ইয়ার পার্টি স্টোরি'], ['new year', 'party', 'story', 'english'], 'en', {
    head: 'Countdown at the *rooftop*', sub: 'Music, food and the best view of the fireworks. 31 Dec, 9 PM.', brand: 'Skyline Terrace',
  }, 'story'),
  ny('ny3-offer-en', 'o3FestOffer', 'midnight', 'bebas-inter', ['New Year sale', 'নিউ ইয়ার সেল'], ['new year', 'sale', 'english'], 'en', {
    kicker: 'New Year sale', off: '40%', note: 'OFF sitewide', head: 'Start 2027 with *new gear*', date: '31 Dec – 3 Jan', brand: 'Byte Sized Store', web: 'bytesized.example', labels: { motif: 'firework' },
  }),
  ny('ny3-offer-bn', 'o3FestOffer', 'sunshine', 'baloo-hind', ['New Year offer (Bangla)', 'নতুন বছরের অফার'], ['new year', 'offer', 'bangla'], 'bn', {
    kicker: 'নতুন বছরের অফার', off: '২০২৭', note: 'টাকায় বিশেষ প্যাকেজ', head: 'জিম মেম্বারশিপে *নতুন বছরের* উপহার', date: '১–১০ জানুয়ারি', brand: 'আয়রনসাইড জিম', phone: '01700-000771', labels: { motif: 'firework' },
  }),
  ny('ny3-photo-en', 'o3PhotoGreeting', 'royal', 'cormorant-vibes', ['New Year photo greeting', 'নববর্ষের ছবি শুভেচ্ছা'], ['new year', 'photo', 'english'], 'en', {
    kicker: '2027', head: 'Happy New Year', sub: 'May this year be kind to you.', brand: 'Mombati Studio', labels: { photo: 'night' },
  }),
  ny('ny3-photo-bn', 'o3PhotoGreeting', 'dusk', 'galada-hind', ['New Year lights story', 'নববর্ষের আলোর স্টোরি'], ['new year', 'story', 'bangla'], 'bn', {
    head: 'হ্যাপি নিউ ইয়ার', sub: 'নতুন বছরে নতুন করে শুরু হোক সবকিছু।', brand: 'রুমানা', labels: { photo: 'festival' },
  }, 'story'),
];

export const XMAS3: Entry[] = [
  xm('xm3-tree-en', 'o3XmasTree', 'forest', 'cormorant-vibes', ['Christmas tree greeting', 'ক্রিসমাস ট্রি শুভেচ্ছা'], ['christmas', 'tree', 'greeting', 'english'], 'en', {
    kicker: 'Season’s greetings', head: 'Merry Christmas', sub: 'Peace, warmth and good company to you and yours.', brand: 'Keystone Properties',
  }),
  xm('xm3-tree-bn', 'o3XmasTree', 'crimson', 'tiro-noto', ['Christmas greeting (Bangla)', 'বড়দিনের শুভেচ্ছা'], ['christmas', 'greeting', 'bangla'], 'bn', {
    kicker: '২৫ ডিসেম্বর', head: 'শুভ বড়দিন', sub: 'যিশুর শান্তির বাণী ছড়িয়ে পড়ুক সবার মাঝে।', brand: 'আশার আলো চার্চ কমিটি',
  }),
  xm('xm3-tree-story', 'o3XmasTree', 'paper', 'playfair-lato', ['Christmas story', 'বড়দিনের স্টোরি'], ['christmas', 'story', 'english'], 'en', {
    kicker: 'From our kitchen to yours', head: 'Merry Christmas', sub: 'Plum cake orders open till 22 December.', brand: 'Crumb & Co.',
  }, 'story'),
  xm('xm3-wreath-en', 'o3XmasWreath', 'ivory', 'cormorant-vibes', ['Christmas wreath card', 'ক্রিসমাস রিদ কার্ড'], ['christmas', 'wreath', 'greeting', 'english'], 'en', {
    head: 'Merry Christmas', sub: 'and a happy New Year', brand: 'The D’Costa family',
  }),
  xm('xm3-wreath-bn', 'o3XmasWreath', 'paper', 'galada-hind', ['Christmas wreath (Bangla)', 'বড়দিনের রিদ'], ['christmas', 'wreath', 'bangla'], 'bn', {
    head: 'শুভ বড়দিন', sub: 'আনন্দ ও শান্তিতে কাটুক উৎসবের দিনগুলো', brand: 'রোজারিও পরিবার',
  }),
  xm('xm3-wreath-story', 'o3XmasWreath', 'blush', 'tiro-cormorant', ['Christmas wreath story', 'ক্রিসমাস রিদ স্টোরি'], ['christmas', 'story', 'bilingual'], 'both', {
    head: 'Merry Christmas', sub: 'শুভ বড়দিন · love from Dhaka', brand: 'Anita & Joel',
  }, 'story'),
  xm('xm3-offer-cake', 'o3FestOffer', 'crimson', 'playfair-lato', ['Christmas cake offer', 'বড়দিনের কেক অফার'], ['christmas', 'bakery', 'offer', 'english'], 'en', {
    kicker: 'Christmas bakes', off: '15%', note: 'off plum cakes', head: 'Order your *Christmas cake*', date: 'Pre-order till 22 Dec', brand: 'Crumb & Co.', phone: '01700-000245', labels: { motif: 'snow' },
  }),
  xm('xm3-offer-bn', 'o3FestOffer', 'forest', 'anek-montserrat', ['Christmas sale (Bangla)', 'বড়দিনের সেল'], ['christmas', 'sale', 'bangla'], 'bn', {
    kicker: 'বড়দিনের উপহার', off: '৩০%', note: 'ছাড়', head: 'উপহারের সব পণ্যে *বড়দিনের ছাড়*', date: '২০–২৬ ডিসেম্বর', brand: 'উপহার ঘর', phone: '01700-000356', labels: { motif: 'snow' },
  }, 'story'),
];

export const BIRTHDAY3: Entry[] = [
  bd('bd3-balloons-bn', 'o3Balloons', 'candy', 'galada-hind', ['Birthday photo with balloons', 'বেলুনসহ জন্মদিনের ছবি'], ['birthday', 'balloons', 'photo', 'bangla'], 'bn', {
    head: 'শুভ জন্মদিন *আয়ান*', head2: '৫ বছরে পা দিল', sub: 'দোয়া করবেন, আমাদের ছোট্ট সোনামণি যেন হাসিখুশি থাকে।', labels: { photo: 'bakery' },
  }),
  bd('bd3-balloons-en', 'o3Balloons', 'sky', 'fredoka-nunito', ['Birthday balloons post', 'জন্মদিনের বেলুন পোস্ট'], ['birthday', 'balloons', 'english'], 'en', {
    head: 'Happy Birthday, *Maya*', head2: 'Turning 7 today', sub: 'Thank you for all the lovely wishes!', labels: { photo: 'bakery' },
  }),
  bd('bd3-balloons-friend', 'o3Balloons', 'sunshine', 'baloo-fredoka', ['Birthday wish for a friend', 'বন্ধুর জন্মদিনের শুভেচ্ছা'], ['birthday', 'friend', 'english'], 'en', {
    head: 'Happy Birthday, *Rafi*!', head2: 'Best friend since class 3', sub: 'More adventures, fewer deadlines this year.', labels: { photo: 'bakery' },
  }),
  bd('bd3-balloons-story-bn', 'o3Balloons', 'lavender', 'atma-anek', ['Birthday balloons story', 'জন্মদিনের বেলুন স্টোরি'], ['birthday', 'story', 'bangla'], 'bn', {
    head: 'শুভ জন্মদিন *নাবিলা*', head2: 'অনেক অনেক ভালোবাসা', sub: 'তোমার প্রতিটি দিন হোক আনন্দে ভরা।', labels: { photo: 'flowers' },
  }, 'story'),
  bd('bd3-balloons-office', 'o3Balloons', 'mint', 'poppins-dmsans', ['Team birthday post', 'সহকর্মীর জন্মদিন পোস্ট'], ['birthday', 'office', 'team', 'english'], 'en', {
    head: 'Happy Birthday, *Arif*', head2: 'From the whole Pixel Ghat team', sub: 'Cake in the meeting room at 4 PM. Do not be late.', labels: { photo: 'bakery' },
  }),
  bd('bd3-age-en', 'o3BdayAge', 'coral', 'fredoka-nunito', ['Big age birthday post', 'বড় সংখ্যার জন্মদিন পোস্ট'], ['birthday', 'age', 'kids', 'english'], 'en', {
    head: 'Happy *1st* Birthday, Zara', sub: 'One year of giggles, first steps and sleepless nights. We love you!', labels: { age: '1' },
  }),
  bd('bd3-age-bn', 'o3BdayAge', 'candy', 'baloo-hind', ['Age birthday post (Bangla)', 'বয়সসহ জন্মদিন পোস্ট'], ['birthday', 'age', 'bangla'], 'bn', {
    head: 'শুভ *১০ম* জন্মদিন, রাইয়ান', sub: 'দশ বছরের দুষ্টুমি আর হাসিতে ভরে থাকুক তোমার জীবন।', labels: { age: '১০' },
  }),
  bd('bd3-age-sixty', 'o3BdayAge', 'royal', 'playfair-lato', ['60th birthday post', '৬০তম জন্মদিন পোস্ট'], ['birthday', 'milestone', 'parents', 'english'], 'en', {
    head: 'Happy 60th, *Abbu*', sub: 'Sixty years of kindness, bad jokes and the best advice. We are so lucky.', labels: { age: '60' },
  }),
  bd('bd3-age-story', 'o3BdayAge', 'sunshine', 'baloo-fredoka', ['Age birthday story', 'বয়সসহ জন্মদিনের স্টোরি'], ['birthday', 'story', 'english'], 'en', {
    head: 'Sweet *16*, Ana!', sub: 'Go easy on the cake. Actually, do not.', labels: { age: '16' },
  }, 'story'),
  bd('bd3-age-both', 'o3BdayAge', 'mint', 'hind-poppins', ['Bilingual age birthday', 'দ্বিভাষিক জন্মদিন'], ['birthday', 'age', 'bilingual'], 'both', {
    head: 'শুভ জন্মদিন, *Nana Bhai*', sub: 'Happy 75th birthday to the heart of our family. আপনি দীর্ঘজীবী হোন।', labels: { age: '75' },
  }),
  bd('bd3-invite-kids', 'o3PartyInvite', 'candy', 'baloo-fredoka', ['Kids birthday party invitation', 'শিশুর জন্মদিনের আমন্ত্রণ'], ['birthday', 'invitation', 'kids', 'english'], 'en', {
    kicker: 'You are invited to', head: "Ayaan's 5th Birthday", head2: 'Balloons, magic show & cake', date: 'Friday, 20 December', time: '4:00 – 7:00 PM', place: 'Jolly Kids Play Cafe, Mirpur', phone: 'RSVP: 01700-000188', cta: 'Please RSVP by 15 Dec',
  }, 'invitation-5x7'),
  bd('bd3-invite-bn', 'o3PartyInvite', 'blush', 'galada-hind', ['Birthday invitation card (Bangla)', 'জন্মদিনের দাওয়াতপত্র'], ['birthday', 'invitation', 'bangla'], 'bn', {
    kicker: 'সবিনয় আমন্ত্রণ', head: 'নাবিলার প্রথম জন্মদিন', head2: 'আপনার উপস্থিতি কাম্য', date: 'শনিবার, ১১ জানুয়ারি', time: 'সন্ধ্যা ৬টা', place: 'নীলাঞ্জনা কমিউনিটি সেন্টার, মিরপুর', phone: '01700-000294', cta: 'উপহার নয়, দোয়া কাম্য',
  }, 'invitation-5x7'),
  bd('bd3-invite-story', 'o3PartyInvite', 'sunshine', 'fredoka-nunito', ['Birthday party story invite', 'জন্মদিনের পার্টি স্টোরি'], ['birthday', 'invitation', 'story', 'english'], 'en', {
    kicker: 'Party time', head: "Tania's 30th", head2: 'Dinner, music & bad dancing', date: 'Sat, 8 Feb', time: '8 PM', place: 'Skyline Terrace, Gulshan', cta: 'Reply to this story',
  }, 'story'),
  bd('bd3-invite-surprise', 'o3PartyInvite', 'midnight', 'poppins-dmsans', ['Surprise party invitation', 'সারপ্রাইজ পার্টির আমন্ত্রণ'], ['birthday', 'surprise', 'invitation', 'english'], 'en', {
    kicker: 'Shh! It is a surprise', head: "Rafi's Birthday", head2: 'Arrive by 7:30 sharp', date: 'Thursday, 16 January', time: '7:30 PM', place: 'Corner Cup, Dhanmondi', cta: 'Do not tell Rafi',
  }, 'invitation-5x7'),
  bd('bd3-invite-story-bn', 'o3PartyInvite', 'lavender', 'atma-anek', ['Birthday story invite (Bangla)', 'জন্মদিনের দাওয়াত স্টোরি'], ['birthday', 'invitation', 'story', 'bangla'], 'bn', {
    kicker: 'দাওয়াত রইল', head: 'রাইয়ানের জন্মদিন', head2: 'কেক কাটা ও খাওয়াদাওয়া', date: 'শুক্রবার, ২৪ জানুয়ারি', time: 'বিকাল ৫টা', place: 'আমাদের বাসা, উত্তরা ৭', cta: 'অবশ্যই আসবেন',
  }, 'story'),
  bd('bd3-arch-mom', 'o3PhotoArch', 'blush', 'cormorant-vibes', ['Birthday wish for mother', 'মায়ের জন্মদিনের শুভেচ্ছা'], ['birthday', 'mother', 'photo', 'english'], 'en', {
    kicker: 'Happy birthday', head: 'To the woman who made us', head2: 'We love you, Ammu', sub: 'Thank you for every lunchbox, every prayer and every late night.', labels: { photo: 'flowers' },
  }),
  bd('bd3-arch-bn', 'o3PhotoArch', 'ivory', 'tiro-noto', ['Birthday photo arch (Bangla)', 'খিলান ছবিতে জন্মদিন'], ['birthday', 'photo', 'bangla'], 'bn', {
    kicker: 'শুভ জন্মদিন', head: 'প্রিয় বাবা', head2: 'আপনি আমাদের ছায়া', sub: 'আল্লাহ আপনাকে সুস্থ ও দীর্ঘজীবী করুন।', labels: { photo: 'nature' },
  }),
  bd('bd3-letter-en', 'o3Letter', 'coral', 'fredoka-nunito', ['Birthday letter post', 'জন্মদিনের চিঠি পোস্ট'], ['birthday', 'letter', 'sister', 'english'], 'en', {
    kicker: 'Dear Apu,', quote: 'You taught me to ride a bicycle, to stand up for myself and to never trust a weather forecast. Happy birthday to my first best friend.', head: 'Happy Birthday!', author: 'your little brother',
  }),
  bd('bd3-letter-bn', 'o3Letter', 'lavender', 'galada-hind', ['Birthday letter (Bangla)', 'জন্মদিনের চিঠি'], ['birthday', 'letter', 'friend', 'bangla'], 'bn', {
    kicker: 'প্রিয় তুলি,', quote: 'স্কুলের বেঞ্চ থেকে আজকের দিন পর্যন্ত তুই পাশে ছিলি। তোর জন্মদিনে শুধু এটুকুই চাই—তুই যেন সবসময় এমন হাসিখুশি থাকিস।', head: 'শুভ জন্মদিন!', author: 'তোর মিতা',
  }),
];

export const ANNIV3: Entry[] = [
  an('an3-rings-en', 'o3Rings', 'ivory', 'cormorant-vibes', ['Wedding anniversary rings post', 'বিবাহবার্ষিকীর আংটি পোস্ট'], ['anniversary', 'rings', 'couple', 'english'], 'en', {
    head: 'Happy Anniversary', head2: 'Imran & Sadia', sub: 'Ten years, two kids, one very patient love story.', labels: { years: '10' },
  }),
  an('an3-rings-bn', 'o3Rings', 'blush', 'galada-hind', ['Anniversary rings (Bangla)', 'বিবাহবার্ষিকীর শুভেচ্ছা'], ['anniversary', 'rings', 'bangla'], 'bn', {
    head: 'শুভ বিবাহবার্ষিকী', head2: 'আব্বু ও আম্মু', sub: 'পঁচিশ বছরের ভালোবাসা আর বিশ্বাসের পথচলা অটুট থাকুক।', labels: { years: '২৫' },
  }),
  an('an3-rings-invite', 'o3Rings', 'royal', 'cinzel-garamond', ['Silver jubilee invitation', 'রজতজয়ন্তীর আমন্ত্রণ'], ['anniversary', 'invitation', 'silver jubilee', 'english'], 'en', {
    head: 'Silver Jubilee Dinner', head2: 'Karim & Nasreen', sub: 'Join us as we celebrate twenty-five years together.', date: 'Friday, 7 March, 7 PM', place: 'Lakeview Hall, Gulshan', labels: { years: '25' },
  }, 'invitation-5x7'),
  an('an3-heart-en', 'o3HeartFrame', 'blush', 'cormorant-vibes', ['Anniversary heart photo', 'হার্ট ফ্রেমে বিবাহবার্ষিকী'], ['anniversary', 'heart', 'photo', 'english'], 'en', {
    head: 'Happy *1st* Anniversary', head2: 'To my favourite person', sub: 'Every day with you is the best day.', labels: { photo: 'wedding' },
  }),
  an('an3-heart-bn', 'o3HeartFrame', 'crimson', 'tiro-noto', ['Anniversary heart photo (Bangla)', 'হার্ট ফ্রেমে বিবাহবার্ষিকী'], ['anniversary', 'heart', 'bangla'], 'bn', {
    head: 'শুভ বিবাহবার্ষিকী', head2: 'রাশেদ ও মিতু', sub: 'একসাথে পাঁচটি বছর, হাজারো স্মৃতি।', labels: { photo: 'wedding' },
  }),
  an('an3-heart-card', 'o3HeartFrame', 'lavender', 'tiro-cormorant', ['Anniversary heart card', 'বিবাহবার্ষিকীর কার্ড'], ['anniversary', 'card', 'bilingual'], 'both', {
    head: 'Happy Anniversary', head2: 'শুভ বিবাহবার্ষিকী', sub: 'Still choosing you, every single day.', labels: { photo: 'flowers' },
  }, 'invitation-5x7'),
  an('an3-arch-en', 'o3PhotoArch', 'ivory', 'cinzel-garamond', ['Anniversary photo arch', 'খিলান ছবিতে বিবাহবার্ষিকী'], ['anniversary', 'photo', 'english'], 'en', {
    kicker: 'Anniversary', head: 'Happy Anniversary to our parents', head2: '30 years of love', sub: 'With all our love, Rumi, Shuvo and Lima.', labels: { photo: 'wedding' },
  }),
  an('an3-arch-bn', 'o3PhotoArch', 'blush', 'galada-hind', ['Anniversary photo arch (Bangla)', 'খিলান ছবিতে বিবাহবার্ষিকী'], ['anniversary', 'photo', 'bangla'], 'bn', {
    kicker: 'বিবাহবার্ষিকী', head: 'ভালোবাসার আরও একটি বছর', head2: 'তানভীর ও নুসরাত', sub: 'দোয়া করবেন আমাদের জন্য।', labels: { photo: 'flowers' },
  }, 'invitation-5x7'),
  an('an3-invite-en', 'o3PartyInvite', 'ivory', 'cormorant-vibes', ['Anniversary party invitation', 'বিবাহবার্ষিকীর পার্টির আমন্ত্রণ'], ['anniversary', 'invitation', 'english'], 'en', {
    kicker: 'Please join us', head: 'Our 10th Anniversary', head2: 'Imran & Sadia', date: 'Saturday, 15 February', time: '7:30 PM', place: 'Banyan Tree Cafe, Uttara', cta: 'RSVP 01700-000177',
  }, 'invitation-5x7'),
  an('an3-invite-bn', 'o3PartyInvite', 'blush', 'tiro-noto', ['Anniversary invitation (Bangla)', 'বিবাহবার্ষিকীর আমন্ত্রণপত্র'], ['anniversary', 'invitation', 'bangla'], 'bn', {
    kicker: 'সবিনয় আমন্ত্রণ', head: 'বিবাহের রজতজয়ন্তী', head2: 'জনাব করিম ও মিসেস নাসরিন', date: 'শুক্রবার, ৭ মার্চ', time: 'সন্ধ্যা ৭টা', place: 'লেকভিউ হল, গুলশান', cta: 'আপনার উপস্থিতি কাম্য',
  }, 'invitation-5x7'),
];

export const PARENTS3: Entry[] = [
  md('md3-bouquet-en', 'o3Bouquet', 'blush', 'cormorant-vibes', ["Mother's Day bouquet", 'মা দিবসের ফুলের তোড়া'], ['mothers day', 'flowers', 'greeting', 'english'], 'en', {
    head: "Happy Mother's Day", sub: 'To every mother who gave more than she ever asked for.', brand: 'Petal & Vow Florist',
  }),
  md('md3-bouquet-bn', 'o3Bouquet', 'lavender', 'galada-hind', ["Mother's Day bouquet (Bangla)", 'মা দিবসের শুভেচ্ছা'], ['mothers day', 'flowers', 'bangla'], 'bn', {
    head: 'মা, তোমাকে *ভালোবাসি*', sub: 'পৃথিবীর সব মায়েদের জন্য শ্রদ্ধা ও ভালোবাসা।', brand: 'ফুলকথা',
  }),
  md('md3-bouquet-story', 'o3Bouquet', 'ivory', 'tiro-cormorant', ["Mother's Day story", 'মা দিবসের স্টোরি'], ['mothers day', 'story', 'bilingual'], 'both', {
    head: 'Happy *Mother’s Day*', sub: 'মা, তুমিই আমার প্রথম শিক্ষক। Thank you for everything.', brand: 'Farhana',
  }, 'story'),
  md('md3-letter-en', 'o3Letter', 'blush', 'cormorant-vibes', ["Letter to mother", 'মায়ের কাছে চিঠি'], ['mothers day', 'letter', 'english'], 'en', {
    kicker: 'Dear Ma,', quote: 'You never missed a parent-teacher meeting, a fever or a birthday. I may not say it enough, but everything good in me started with you.', head: "Happy Mother's Day", author: 'your Rafi',
  }),
  md('md3-letter-bn', 'o3Letter', 'lavender', 'galada-hind', ['Letter to mother (Bangla)', 'মাকে লেখা চিঠি'], ['mothers day', 'letter', 'bangla'], 'bn', {
    kicker: 'প্রিয় মা,', quote: 'তোমার হাতের রান্না, রাত জেগে পড়ানো আর না বলা অনেক ত্যাগ—সব মনে আছে। আজ শুধু বলতে চাই, তুমি পৃথিবীর সেরা মা।', head: 'মা দিবসের শুভেচ্ছা', author: 'তোমার মেয়ে তুলি',
  }),
  md('md3-letter-dad', 'o3Letter', 'sky', 'dmserif-dmsans', ["Father's Day letter", 'বাবা দিবসের চিঠি'], ['fathers day', 'letter', 'english'], 'en', {
    kicker: 'Dear Abbu,', quote: 'Thank you for the early school runs, the quiet sacrifices and for teaching me to fix things instead of throwing them away.', head: "Happy Father's Day", author: 'your son, Arif',
  }),
  md('md3-arch-mom', 'o3PhotoArch', 'ivory', 'tiro-cormorant', ["Mother's Day photo arch", 'খিলান ছবিতে মা দিবস'], ['mothers day', 'photo', 'english'], 'en', {
    kicker: "Mother's Day", head: 'Home is wherever you are', head2: 'Happy Mother’s Day, Ammu', sub: 'With love from all of us.', labels: { photo: 'flowers' },
  }),
  md('md3-arch-dad-bn', 'o3PhotoArch', 'sky', 'notoserif-hind', ["Father's Day photo (Bangla)", 'বাবা দিবসের ছবি'], ['fathers day', 'photo', 'bangla'], 'bn', {
    kicker: 'বাবা দিবস', head: 'বাবা, তুমি আমার বটগাছ', head2: 'ভালোবাসি তোমাকে', sub: 'সব বাবার জন্য শ্রদ্ধা।', labels: { photo: 'nature' },
  }, 'story'),
  md('md3-heart-en', 'o3HeartFrame', 'blush', 'playfair-lato', ["Mother's Day heart photo", 'হার্ট ফ্রেমে মা দিবস'], ['mothers day', 'heart', 'english'], 'en', {
    head: 'Best Mum *Ever*', head2: 'Happy Mother’s Day', sub: 'Spa day vouchers 20% off this week at Rose & Thread.', labels: { photo: 'flowers' },
  }),
  md('md3-heart-bn', 'o3HeartFrame', 'coral', 'galada-hind', ["Father's Day heart (Bangla)", 'হার্ট ফ্রেমে বাবা দিবস'], ['fathers day', 'heart', 'bangla'], 'bn', {
    head: 'শুভ বাবা দিবস', head2: 'আমার প্রথম নায়ক', sub: 'বাবা, তোমার হাত ধরেই হাঁটতে শিখেছি।', labels: { photo: 'nature' },
  }),
];

export const CONDOLENCE3: Entry[] = [
  cd('cd3-candle-bn', 'o3Candle', 'stone', 'notoserif-hind', ['Condolence candle post', 'মোমবাতিসহ শোকবার্তা'], ['condolence', 'candle', 'bangla'], 'bn', {
    kicker: 'গভীর শোক', head: 'জনাব আবদুল মালেক', head2: '১৯৪৮ – ২০২৬', sub: 'আমাদের প্রতিষ্ঠানের প্রতিষ্ঠাতা সদস্যের মৃত্যুতে আমরা গভীরভাবে শোকাহত। আল্লাহ তাঁকে জান্নাতবাসী করুন।', brand: 'মেঘনা ট্রেডার্স পরিবার',
  }),
  cd('cd3-candle-en', 'o3Candle', 'stone', 'playfair-lato', ['In loving memory candle post', 'স্মরণে মোমবাতি পোস্ট'], ['condolence', 'memorial', 'english'], 'en', {
    kicker: 'In loving memory', head: 'Professor Selina Ahmed', head2: '1956 – 2026', sub: 'A teacher to thousands and a friend to all. Prayer gathering on Friday after Asr.', place: 'Faculty lounge, Lakeview College', brand: 'Colleagues and students',
  }),
];

export const OCCASIONS3_PACKS: Entry[][] = [EID3, RAMADAN3, BOISHAKH3, NATIONAL3, NEWYEAR3, XMAS3, BIRTHDAY3, ANNIV3, PARENTS3, CONDOLENCE3];
