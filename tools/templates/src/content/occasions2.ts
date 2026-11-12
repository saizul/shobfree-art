/** WP10-C: new Bangla occasion templates (Eid, Boishakh, Ekushey, Victory/Independence Day, Puja, birthday, condolence). Original copy. */
import type { Entry } from '../catalog.ts';
import { def } from './def.ts';


const ei = def('eid');
const pb = def('pohela-boishakh');
const ek = def('ekushey-february');
const vd = def('victory-day');
const id = def('independence-day');
const pj = def('durga-puja');
const bd = def('birthday');
const cd = def('condolence');

export const EID2: Entry[] = [
  ei('eid2-geo-fitr-bn', 'o2EidGeo', 'emerald', 'notoserif-hind', ['Eid ul-Fitr greeting (geometric)', 'ঈদুল ফিতরের শুভেচ্ছা (জ্যামিতিক)'], ['eid', 'eid ul fitr', 'greeting', 'geometric'], 'bn', {
    kicker: 'ঈদুল ফিতর ১৪৪৮', head: 'ঈদ মোবারক', sub: 'এক মাসের সংযম শেষে আনন্দের এই দিনে আপনার ঘর ভরে উঠুক শান্তি ও বরকতে।', brand: 'সবুজ বাংলা ফাউন্ডেশন',
  }),
  ei('eid2-geo-adha', 'o2EidGeo', 'royal', 'cinzel-garamond', ['Eid al-Adha greeting', 'ঈদুল আজহার শুভেচ্ছা'], ['eid', 'eid al adha', 'greeting', 'english'], 'en', {
    kicker: 'Eid al-Adha', head: 'Eid Mubarak', sub: 'May this Eid bring sacrifice with sincerity, sharing with joy, and peace to every home.', brand: 'From all of us at Kettle & Co.',
  }),
  ei('eid2-geo-story-bn', 'o2EidGeo', 'forest', 'tiro-noto', ['Eid story greeting', 'ঈদের স্টোরি শুভেচ্ছা'], ['eid', 'story', 'greeting', 'bangla'], 'bn', {
    kicker: 'পবিত্র ঈদুল আজহা', head: 'ঈদ মোবারক', sub: 'ত্যাগের মহিমায় উজ্জ্বল হোক সবার জীবন। পরিবার নিয়ে নিরাপদে থাকুন।', brand: 'রাশেদ ও পরিবার',
  }, 'story'),
  ei('eid2-lanterns-iftar-bn', 'o2EidLanterns', 'royal', 'galada-hind', ['Iftar party post', 'ইফতার পার্টির পোস্ট'], ['eid', 'iftar', 'ramadan', 'invitation'], 'bn', {
    kicker: 'রমজান মোবারক', head: 'ইফতার মাহফিল', sub: 'শুক্রবার, ২০ মার্চ · মাগরিবের আগে · ক্লাব প্রাঙ্গণে। সকল সদস্যকে আমন্ত্রণ।', brand: 'নবীন সংঘ ক্লাব',
  }),
  ei('eid2-lanterns-ramadan', 'o2EidLanterns', 'midnight', 'playfair-lato', ['Ramadan Kareem post', 'রমজান কারিম পোস্ট'], ['eid', 'ramadan', 'greeting', 'english'], 'en', {
    kicker: 'Welcome, blessed month', head: 'Ramadan Kareem', sub: 'Wishing you calm suhoors, joyful iftars and a month full of mercy.', brand: 'Banyan Tree Cafe',
  }),
  ei('eid2-lanterns-story', 'o2EidLanterns', 'emerald', 'tiro-cormorant', ['Chand raat story', 'চাঁদরাতের স্টোরি'], ['eid', 'chand raat', 'story', 'bangla'], 'both', {
    kicker: 'Chand Raat', head: 'চাঁদ উঠেছে', head2: 'ঈদ মোবারক', sub: 'কাল ঈদ! মেহেদি, নতুন জামা আর প্রিয়জনের হাসিতে কাটুক দিনটি।', brand: 'নুসরাত',
  }, 'story'),
];

export const BOISHAKH2: Entry[] = [
  pb('pb2-mela-bn', 'o2BoishakhMela', 'boishakh', 'galada-hind', ['Boishakhi mela post', 'বৈশাখী মেলার পোস্ট'], ['boishakh', 'mela', 'new year', 'bangla'], 'bn', {
    kicker: 'পহেলা বৈশাখ ১৪৩৩', head: 'শুভ নববর্ষ', sub: 'পুরনো যত গ্লানি ধুয়ে যাক বৈশাখী হাওয়ায়, নতুন বছর আসুক নতুন আলোয়।', brand: 'সাংস্কৃতিক সংঘ, ময়মনসিংহ',
  }),
  pb('pb2-mela-shop-bn', 'o2BoishakhMela', 'terracotta', 'baloo-hind', ['Boishakh shop greeting', 'দোকানের বৈশাখী শুভেচ্ছা'], ['boishakh', 'shop', 'halkhata', 'bangla'], 'bn', {
    kicker: 'হালখাতা ১৪৩৩', head: 'নতুন খাতা, নতুন বছর', sub: 'সকল ক্রেতা-বন্ধুকে মিষ্টিমুখের আমন্ত্রণ। পুরনো হিসাব মিটিয়ে শুরু হোক নতুন পথচলা।', brand: 'মা জুয়েলার্স, তাঁতীবাজার',
  }),
  pb('pb2-mela-en', 'o2BoishakhMela', 'puja', 'alfa-worksans', ['Bengali New Year post', 'বাংলা নববর্ষের পোস্ট'], ['boishakh', 'new year', 'english', 'greeting'], 'both', {
    kicker: 'Pohela Boishakh', head: 'Shubho Noboborsho', head2: 'শুভ নববর্ষ ১৪৩৩', sub: 'Here is to a year of fresh starts, full plates and loud music.', brand: 'Kapor Fashion House',
  }),
  pb('pb2-mela-story', 'o2BoishakhMela', 'boishakh', 'atma-anek', ['Boishakh story', 'বৈশাখের স্টোরি'], ['boishakh', 'story', 'new year', 'bangla'], 'bn', {
    kicker: '১লা বৈশাখ', head: 'এসো হে বৈশাখ', sub: 'লাল-সাদা শাড়ি, পান্তা-ইলিশ আর রমনার বটমূলে গানে গানে শুভ নববর্ষ!', brand: 'শিউলি',
  }, 'story'),
];

export const EKUSHEY2: Entry[] = [
  ek('ek2-letters-bn', 'o2EkusheyLetters', 'ekushey', 'notoserif-hind', ['Ekushey February tribute', 'একুশে ফেব্রুয়ারির শ্রদ্ধাঞ্জলি'], ['ekushey', 'language day', 'shaheed minar', 'bangla'], 'bn', {
    kicker: '২১ ফেব্রুয়ারি', head: 'মাতৃভাষা আমার অহংকার', sub: 'ভাষা শহীদদের প্রতি বিনম্র শ্রদ্ধা।', brand: 'নবারুণ উচ্চ বিদ্যালয়',
  }),
  ek('ek2-letters-intl', 'o2EkusheyLetters', 'ekushey', 'playfair-lato', ['International Mother Language Day', 'আন্তর্জাতিক মাতৃভাষা দিবস'], ['ekushey', 'mother language day', 'english'], 'both', {
    kicker: 'International Mother Language Day', head: 'Every language is a home', head2: 'অমর একুশে', sub: 'Remembering those who gave their lives for Bangla in 1952.', brand: 'Dhaka Dev Circle',
  }),
  ek('ek2-letters-org-bn', 'o2EkusheyLetters', 'ekushey', 'tiro-noto', ['Ekushey organisation post', 'প্রতিষ্ঠানের একুশের পোস্ট'], ['ekushey', 'shaheed dibos', 'tribute', 'bangla'], 'bn', {
    kicker: 'মহান শহীদ দিবস', head: 'ভুলি নাই, ভুলব না', sub: 'রফিক, সালাম, বরকত, জব্বারসহ সকল ভাষা শহীদের স্মৃতির প্রতি গভীর শ্রদ্ধা।', brand: 'মেঘনা টেক্সটাইলস পরিবার',
  }),
  ek('ek2-letters-prog-bn', 'o2EkusheyLetters', 'ekushey', 'mina-noto', ['Ekushey programme notice', 'একুশের অনুষ্ঠানসূচি'], ['ekushey', 'programme', 'school', 'bangla'], 'bn', {
    kicker: 'অমর একুশে উদ্‌যাপন', head: 'প্রভাতফেরি ও আলোচনা', sub: 'রাত ১২:০১-এ শহীদ মিনারে পুষ্পস্তবক অর্পণ, সকাল ৭টায় প্রভাতফেরি, ১০টায় আলোচনা ও কবিতা পাঠ।', brand: 'ছাত্র সংসদ, সরকারি কলেজ',
  }),
];

export const VICTORY2: Entry[] = [
  vd('vd2-numeral-bn', 'o2NationalNumeral', 'flag', 'notoserif-hind', ['Victory Day numeral post', 'বিজয় দিবসের পোস্ট (১৬)'], ['victory day', '16 december', 'national', 'bangla'], 'bn', {
    note: '১৬', kicker: 'মহান বিজয় দিবস', head: 'বিজয়ের ৫৫ বছর', sub: 'লাখো শহীদের রক্তে কেনা এই বিজয়ের প্রতি বিনম্র শ্রদ্ধা।', brand: 'সবুজ বাংলা ফাউন্ডেশন',
  }),
  vd('vd2-numeral-en', 'o2NationalNumeral', 'flag', 'oswald-sourcesans', ['Victory Day post (English)', 'বিজয় দিবসের পোস্ট (ইংরেজি)'], ['victory day', '16 december', 'english'], 'both', {
    note: '16', kicker: 'Victory Day · ১৬ ডিসেম্বর', head: 'Proud. Free. Grateful.', sub: 'Saluting the freedom fighters of 1971.', brand: 'Padma Logistics',
  }),
  vd('vd2-numeral-light-bn', 'o2NationalNumeral', 'boishakh', 'anek-montserrat', ['Victory Day (light)', 'বিজয় দিবস (হালকা)'], ['victory day', 'national', 'bangla'], 'bn', {
    note: '১৬', kicker: 'ডিসেম্বর ১৯৭১', head: 'বিজয়ের রঙে রাঙাই দেশ', sub: 'মুক্তিযুদ্ধের চেতনায় এগিয়ে যাক বাংলাদেশ।', brand: 'আলোকবর্তিকা একাডেমি',
  }),
];

export const INDEPENDENCE2: Entry[] = [
  id('id2-numeral-bn', 'o2NationalNumeral', 'flag', 'tiro-noto', ['Independence Day post (26)', 'স্বাধীনতা দিবসের পোস্ট (২৬)'], ['independence day', '26 march', 'national', 'bangla'], 'bn', {
    note: '২৬', kicker: 'মহান স্বাধীনতা ও জাতীয় দিবস', head: 'স্বাধীনতা আমার অহংকার', sub: 'স্বাধীনতার সকল বীর শহীদের প্রতি গভীর শ্রদ্ধা।', brand: 'জেলা প্রেস ক্লাব',
  }),
  id('id2-numeral-en', 'o2NationalNumeral', 'flag', 'montserrat-opensans', ['Independence Day post (English)', 'স্বাধীনতা দিবসের পোস্ট (ইংরেজি)'], ['independence day', '26 march', 'english'], 'both', {
    note: '26', kicker: 'Independence Day · ২৬ মার্চ', head: 'Born free in 1971', sub: 'Honouring everyone who made a free Bangladesh possible.', brand: 'Taka Wallet',
  }),
  id('id2-numeral-light-bn', 'o2NationalNumeral', 'mint', 'baloo-hind', ['Independence Day (light)', 'স্বাধীনতা দিবস (হালকা)'], ['independence day', 'national', 'bangla'], 'bn', {
    note: '২৬', kicker: 'মার্চ ১৯৭১', head: 'লাল-সবুজের স্বাধীনতা', sub: 'স্বাধীনতার ৫৬ বছরে সবাইকে শুভেচ্ছা।', brand: 'সততা স্টোর',
  }),
];

export const PUJA2: Entry[] = [
  pj('pj2-dhak-bn', 'o2PujaDhak', 'puja', 'tiro-noto', ['Durga Puja greeting (dhak)', 'দুর্গাপূজার শুভেচ্ছা (ঢাক)'], ['puja', 'durga puja', 'dhak', 'bangla'], 'bn', {
    kicker: 'শারদীয় দুর্গোৎসব', head: 'শুভ শারদীয়া', sub: 'ঢাকের তালে, কাশফুলের দোলায় সবার জীবন ভরে উঠুক আনন্দে।', brand: 'নকশা টেইলার্স',
  }),
  pj('pj2-dhak-en', 'o2PujaDhak', 'crimson', 'cinzel-garamond', ['Durga Puja greeting (English)', 'দুর্গাপূজার শুভেচ্ছা (ইংরেজি)'], ['puja', 'durga puja', 'english'], 'both', {
    kicker: 'Sharadiya Durgotsav', head: 'Shubho Bijoya', head2: 'শুভ বিজয়া', sub: 'May the goddess bless your home with strength and joy.', brand: 'Rose & Thread Studio',
  }),
  pj('pj2-dhak-mondop-bn', 'o2PujaDhak', 'boishakh', 'galada-hind', ['Puja mandap programme', 'পূজামণ্ডপের অনুষ্ঠান'], ['puja', 'mandap', 'programme', 'bangla'], 'bn', {
    kicker: 'সার্বজনীন পূজা কমিটি', head: 'মহাষষ্ঠী থেকে বিজয়া দশমী', sub: 'প্রতিদিন সন্ধ্যায় আরতি ও সাংস্কৃতিক অনুষ্ঠান। সবাইকে মণ্ডপে আমন্ত্রণ।', brand: 'শাঁখারীবাজার, ঢাকা',
  }),
  pj('pj2-dhak-light-bn', 'o2PujaDhak', 'ivory', 'tiro-cormorant', ['Durga Puja (light)', 'দুর্গাপূজা (হালকা)'], ['puja', 'durga puja', 'greeting', 'bangla'], 'bn', {
    kicker: 'দুর্গাপূজা ২০২৬', head: 'মা আসছেন', sub: 'শরতের নীল আকাশে আনন্দের বার্তা। সবাইকে শারদীয় শুভেচ্ছা।', brand: 'দত্ত পরিবার',
  }),
];

export const BIRTHDAY2: Entry[] = [
  bd('bd2-cake-bn', 'o2BirthdayCake', 'candy', 'baloo-fredoka', ['Birthday cake post', 'জন্মদিনের কেক পোস্ট'], ['birthday', 'cake', 'wish', 'bangla'], 'bn', {
    kicker: 'শুভ জন্মদিন', head: 'আম্মু, তোমাকে অনেক ভালোবাসি', sub: 'তোমার হাসিতেই আমাদের ঘর আলো। ভালো থেকো সবসময়।', brand: 'তোমার তিন দুষ্টু',
  }),
  bd('bd2-cake-en', 'o2BirthdayCake', 'lavender', 'fredoka-nunito', ['Birthday wish post', 'জন্মদিনের শুভেচ্ছা পোস্ট'], ['birthday', 'cake', 'wish', 'english'], 'en', {
    kicker: 'It’s your day', head: 'Happy Birthday, Rafi!', sub: 'Another lap around the sun, more stories to tell. Cake is on us.', brand: 'Team Pixel Pond',
  }),
  bd('bd2-cake-kid-story', 'o2BirthdayCake', 'sunshine', 'baloo-fredoka', ['Kid birthday story', 'বাচ্চার জন্মদিনের স্টোরি'], ['birthday', 'kids', 'story', 'party'], 'both', {
    kicker: 'Turning 4!', head: 'হ্যাপি বার্থডে আয়ান', sub: 'আজ সন্ধ্যায় কেক কাটা, বেলুন আর অনেক মজা!', brand: 'আয়ানের পরিবার',
  }, 'story'),
  bd('bd2-cake-office', 'o2BirthdayCake', 'mint', 'poppins-dmsans', ['Office birthday post', 'অফিসের জন্মদিনের পোস্ট'], ['birthday', 'office', 'colleague', 'english'], 'en', {
    kicker: 'November birthdays', head: 'Happy Birthday, team!', sub: 'Shirin, Tanvir, Mahmud and Rumana — cake in the pantry at 4 PM.', brand: 'People & Culture, Meghna Textiles',
  }),
];

export const CONDOLENCE2: Entry[] = [
  cd('cd2-lily-bn', 'o2CondolenceLily', 'stone', 'tiro-noto', ['Condolence message (lily)', 'শোকবার্তা (লিলি)'], ['condolence', 'mourning', 'bangla'], 'bn', {
    kicker: 'গভীর শোক', head: 'ইন্না লিল্লাহি ওয়া ইন্না ইলাইহি রাজিউন', sub: 'আমাদের প্রিয় সহকর্মী জনাব আব্দুল মালেক আজ সকালে ইন্তেকাল করেছেন। আমরা তাঁর রুহের মাগফেরাত কামনা করি এবং শোকসন্তপ্ত পরিবারের প্রতি গভীর সমবেদনা জানাই।', brand: 'মেঘনা টেক্সটাইলস পরিবার',
  }),
  cd('cd2-lily-en', 'o2CondolenceLily', 'stone', 'cormorant-vibes', ['Condolence message (English)', 'শোকবার্তা (ইংরেজি)'], ['condolence', 'mourning', 'english'], 'en', {
    kicker: 'In loving memory', head: 'Professor Anisur Rahman', head2: '1948 – 2026', sub: 'Teacher, mentor and friend to generations of students. Our thoughts are with his family.', brand: 'Department of Physics',
  }),
  cd('cd2-lily-shok-bn', 'o2CondolenceLily', 'mono', 'notoserif-hind', ['Mourning notice', 'শোক সংবাদ'], ['condolence', 'shok', 'notice', 'bangla'], 'bn', {
    kicker: 'শোক সংবাদ', head: 'শ্রী অনিল চন্দ্র দাস', head2: '১৯৫২ – ২০২৬', sub: 'আমাদের পরম শ্রদ্ধেয় বাবা গতকাল পরলোকগমন করেছেন। তাঁর আত্মার শান্তি কামনায় সবার প্রার্থনা চাই।', brand: 'শোকাহত দাস পরিবার',
  }),
];


export const OCC_EXTRA2: Entry[] = [
  ei('eid2-geo-salami-bn', 'o2EidGeo', 'midnight', 'atma-anek', ['Eid salami greeting', 'ঈদ সালামির শুভেচ্ছা'], ['eid', 'salami', 'kids', 'bangla'], 'bn', {
    kicker: 'ঈদুল ফিতর', head: 'ঈদের সালামি রেডি তো?', sub: 'নতুন জামা, সেমাই আর সালামিতে কাটুক সবার ঈদ। ঈদ মোবারক!', brand: 'ছোট্ট আরিয়ান',
  }),
  pb('pb2-mela-fair-bn', 'o2BoishakhMela', 'puja', 'galada-hind', ['Boishakhi fair announcement', 'বৈশাখী মেলার ঘোষণা'], ['boishakh', 'mela', 'fair', 'bangla'], 'bn', {
    kicker: '১৪ – ১৬ এপ্রিল', head: 'বৈশাখী মেলা', sub: 'নাগরদোলা, মাটির খেলনা, পিঠা-পুলি আর লোকগানের আসর। সপরিবারে আসুন।', brand: 'নদীর পাড়, পুরাতন হাটখোলা',
  }),
  vd('vd2-numeral-office-bn', 'o2NationalNumeral', 'ekushey', 'anek-montserrat', ['Victory Day (dark)', 'বিজয় দিবস (গাঢ়)'], ['victory day', 'office', 'bangla'], 'bn', {
    note: '১৬', kicker: 'মহান বিজয় দিবস ২০২৬', head: 'মুক্তিযোদ্ধাদের প্রতি অফুরান শ্রদ্ধা', sub: 'এই বিজয় আমাদের সবার।', brand: 'নিরাপদ জীবন বিমা',
  }),
  id('id2-numeral-dark-bn', 'o2NationalNumeral', 'crimson', 'notoserif-hind', ['Independence Day (dark)', 'স্বাধীনতা দিবস (গাঢ়)'], ['independence day', 'tribute', 'bangla'], 'bn', {
    note: '২৬', kicker: '২৬ মার্চ ১৯৭১', head: 'স্বাধীনতার ডাক', sub: 'যাঁদের ত্যাগে পেয়েছি স্বাধীন দেশ, তাঁদের প্রতি গভীর শ্রদ্ধা।', brand: 'সাংস্কৃতিক সংঘ, ময়মনসিংহ',
  }),
  bd('bd2-cake-wife-bn', 'o2BirthdayCake', 'blush', 'tiro-cormorant', ['Birthday wish for wife', 'স্ত্রীর জন্মদিনের শুভেচ্ছা'], ['birthday', 'wife', 'love', 'bangla'], 'bn', {
    kicker: 'শুভ জন্মদিন', head: 'আমার সবচেয়ে প্রিয় মানুষটিকে', sub: 'তোমার পাশে আরও অনেক বছর হাসিতে কাটুক। শুভ জন্মদিন, নীলা।', brand: 'তোমার শুভ',
  }),
  cd('cd2-lily-office', 'o2CondolenceLily', 'ivory', 'playfair-lato', ['Office condolence notice', 'অফিসের শোকবার্তা'], ['condolence', 'office', 'notice', 'english'], 'en', {
    kicker: 'With deep sorrow', head: 'Mr. Abdul Malek', head2: 'Senior Accountant, 1971 – 2026', sub: 'He served our company for 28 years with honesty and kindness. The office will hold a prayer at 2 PM on Thursday.', brand: 'Management and staff, Meghna Textiles',
  }),
];

export const OCCASIONS2_PACKS: Entry[][] = [EID2, BOISHAKH2, EKUSHEY2, VICTORY2, INDEPENDENCE2, PUJA2, BIRTHDAY2, CONDOLENCE2, OCC_EXTRA2];
