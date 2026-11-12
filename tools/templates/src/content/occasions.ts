/** Bangla occasions. Quotes: only our own lines or public-domain Tagore (d. 1941), credited. */
import { def } from './def.ts';

const eid = def('eid');
const pb = def('pohela-boishakh');
const dp = def('durga-puja');
const ek = def('ekushey-february');
const vd = def('victory-day');
const id = def('independence-day');
const bd = def('birthday');
const cd = def('condolence');

export const EID = [
  eid('eid-night-bn', 'eidNight', 'royal', 'galada-hind', ['Eid Mubarak night sky', 'ঈদ মোবারক — রাতের আকাশ'], ['eid', 'greeting', 'moon'], 'bn', {
    kicker: 'খুশির দিনে', head: 'ঈদ মোবারক', sub: 'আপনার ও আপনার পরিবারের জন্য রইল আন্তরিক শুভেচ্ছা। ঈদের আনন্দ ছড়িয়ে পড়ুক সবার ঘরে।', brand: '— রহমান পরিবার',
  }),
  eid('eid-arch-en', 'eidArch', 'ivory', 'cinzel-garamond', ['Eid arch greeting', 'ঈদের শুভেচ্ছা (তোরণ)'], ['eid', 'greeting', 'elegant'], 'en', {
    kicker: 'With warm wishes', head: 'Eid Mubarak', sub: 'May this Eid bring peace to your home and joy to your table.', brand: 'From all of us at Nakshi House',
  }),
  eid('eid-crescent-both', 'eidCrescentSide', 'emerald', 'tiro-cormorant', ['Eid crescent (bilingual)', 'ঈদ মোবারক (দ্বিভাষিক)'], ['eid', 'greeting', 'bilingual'], 'both', {
    kicker: 'Eid Mubarak', head: 'ঈদ মোবারক', sub: 'শান্তি, সৌহার্দ্য আর আনন্দে ভরে উঠুক আপনার ঈদ।', brand: 'Wishing you a joyful Eid',
  }),
  eid('eid-story-night', 'eidNight', 'midnight', 'cinzel-garamond', ['Eid story', 'ঈদ স্টোরি'], ['eid', 'story', 'greeting'], 'en', {
    kicker: 'Eid al-Fitr', head: 'Eid Mubarak', sub: 'Sweet vermicelli, new clothes and old friends. Have a beautiful day.', brand: '@nakshihouse',
  }, 'story'),
  eid('eid-adha-bn', 'eidArch', 'forest', 'notoserif-hind', ['Eid ul-Adha greeting', 'ঈদুল আজহার শুভেচ্ছা'], ['eid', 'adha', 'greeting'], 'bn', {
    kicker: 'ত্যাগের মহিমায়', head: 'ঈদুল আজহা মোবারক', sub: 'ত্যাগ আর ভালোবাসায় সবার ঈদ হোক আনন্দময়।', brand: '— আমাদের পক্ষ থেকে',
  }),
  eid('eid-shop-offer-bn', 'eidCrescentSide', 'royal', 'baloo-hind', ['Eid shop greeting', 'দোকানের ঈদ শুভেচ্ছা'], ['eid', 'shop', 'greeting'], 'bn', {
    kicker: 'ঈদ উপলক্ষে', head: 'সবাইকে ঈদের শুভেচ্ছা', sub: 'চাঁদরাত পর্যন্ত দোকান খোলা থাকবে রাত ১২টা পর্যন্ত।', brand: 'তাঁতঘর ফ্যাশন',
  }),
  eid('eid-mubarak-minimal', 'eidArch', 'mint', 'playfair-lato', ['Eid minimal arch', 'ঈদ মোবারক মিনিমাল'], ['eid', 'greeting', 'minimal'], 'en', {
    kicker: 'Eid Mubarak', head: 'Peace, joy and togetherness', sub: 'Wishing you and your family a blessed Eid.', brand: 'The Karim family',
  }),
];

export const BOISHAKH = [
  pb('pb-alpana-bn', 'boishakhAlpana', 'boishakh', 'galada-hind', ['Shubho Noboborsho alpana', 'শুভ নববর্ষ — আলপনা'], ['boishakh', 'new year', 'greeting'], 'bn', {
    kicker: 'পহেলা বৈশাখ ১৪৩৩', head: 'শুভ নববর্ষ', sub: 'নতুন বছর বয়ে আনুক আনন্দ, সুস্বাস্থ্য আর সমৃদ্ধি।', brand: '— বন্ধুদের পক্ষ থেকে',
  }),
  pb('pb-fish-bn', 'boishakhFish', 'puja', 'atma-anek', ['Panta-ilish invite', 'পান্তা-ইলিশের আমন্ত্রণ'], ['boishakh', 'food', 'event'], 'bn', {
    kicker: 'বৈশাখী আয়োজন', head: 'পান্তা-ইলিশে নতুন বছর', sub: 'সকাল ৮টা থেকে ছাদে বৈশাখী আড্ডা, গান আর নাস্তা। সবাই আমন্ত্রিত।', brand: 'সবুজ বাগ সোসাইটি',
  }),
  pb('pb-tagore', 'boishakhFrame', 'terracotta', 'tiro-noto', ['Tagore Boishakh line', 'এসো হে বৈশাখ'], ['boishakh', 'tagore', 'poem'], 'bn', {
    kicker: 'শুভ নববর্ষ', head: 'এসো হে বৈশাখ, এসো এসো', sub: '— রবীন্দ্রনাথ ঠাকুর', brand: 'নতুন বছরের শুভেচ্ছা',
  }),
  pb('pb-en-greeting', 'boishakhAlpana', 'crimson', 'cinzel-garamond', ['Bengali New Year greeting', 'বাংলা নববর্ষের শুভেচ্ছা'], ['boishakh', 'new year', 'english'], 'both', {
    kicker: 'Pohela Boishakh', head: 'Shubho Noboborsho', sub: 'শুভ নববর্ষ ১৪৩৩ — Happy Bengali New Year to you and your family.', brand: 'Rangamati Crafts',
  }),
  pb('pb-story-bn', 'boishakhAlpana', 'boishakh', 'baloo-hind', ['Boishakh story', 'বৈশাখী স্টোরি'], ['boishakh', 'story'], 'bn', {
    kicker: '১লা বৈশাখ', head: 'শুভ নববর্ষ ১৪৩৩', sub: 'লাল-সাদায় সাজুক নতুন দিন, মুছে যাক পুরোনো সব গ্লানি।', brand: '@rong.bazar',
  }, 'story'),
  pb('pb-mela-fish', 'boishakhFish', 'boishakh', 'galada-hind', ['Boishakhi fair', 'বৈশাখী মেলা'], ['boishakh', 'fair', 'event'], 'bn', {
    kicker: '১৪–১৬ এপ্রিল', head: 'বৈশাখী মেলা', sub: 'নাগরদোলা, মাটির খেলনা, নকশি পিঠা আর লোকগান — স্কুল মাঠে প্রতিদিন বিকেল ৩টা থেকে।', brand: 'মেলা কমিটি',
  }),
  pb('pb-frame-shop', 'boishakhFrame', 'puja', 'baloo-fredoka', ['Shop new year greeting', 'দোকানের নববর্ষ শুভেচ্ছা'], ['boishakh', 'shop', 'halkhata'], 'bn', {
    kicker: 'হালখাতা', head: 'নতুন খাতায় নতুন সম্পর্ক', sub: 'হালখাতার মিষ্টিমুখে আপনাকে সাদর আমন্ত্রণ।', brand: 'মায়ের দোয়া স্টোর',
  }),
];

export const PUJA = [
  dp('dp-diya-bn', 'pujaDiya', 'puja', 'tiro-noto', ['Sharodiya greeting', 'শারদীয় শুভেচ্ছা'], ['puja', 'durga', 'greeting'], 'bn', {
    kicker: 'শারদীয় দুর্গোৎসব', head: 'শুভ শারদীয়া', sub: 'মায়ের আগমনে সবার ঘর ভরে উঠুক আলো আর আনন্দে।', brand: '— সেন পরিবার',
  }),
  dp('dp-lotus-bn', 'pujaLotus', 'crimson', 'galada-hind', ['Durga Puja lotus', 'দুর্গাপূজা — পদ্ম'], ['puja', 'durga', 'lotus'], 'bn', {
    kicker: 'মহাষষ্ঠী থেকে বিজয়া দশমী', head: 'শুভ দুর্গাপূজা', sub: 'ঢাকের তালে, কাশফুলের দোলায় কাটুক উৎসবের প্রতিটি দিন।', brand: 'পূজা উদযাপন কমিটি',
  }),
  dp('dp-diya-en', 'pujaDiya', 'ivory', 'cinzel-garamond', ['Happy Durga Puja', 'শুভ দুর্গাপূজা (ইংরেজি)'], ['puja', 'durga', 'english'], 'en', {
    kicker: 'Season of light', head: 'Happy Durga Puja', sub: 'Wishing you strength, peace and many sweet days with family.', brand: 'From the Das family',
  }),
  dp('dp-lotus-both', 'pujaLotus', 'puja', 'notoserif-playfair', ['Sharodiya (bilingual)', 'শারদীয়া (দ্বিভাষিক)'], ['puja', 'bilingual'], 'both', {
    kicker: 'Shubho Sharodiya', head: 'শুভ শারদীয়া', sub: 'উৎসবের আনন্দে মিলুক সব মন। Warm wishes this festive season.', brand: 'Kumartuli Sweets',
  }),
  dp('dp-pandal-invite', 'pujaDiya', 'crimson', 'notoserif-hind', ['Puja pandal invite', 'পূজামণ্ডপে আমন্ত্রণ'], ['puja', 'invite', 'event'], 'bn', {
    kicker: 'সাদর আমন্ত্রণ', head: 'আমাদের মণ্ডপে আসুন', sub: 'প্রতিদিন সন্ধ্যায় আরতি, সাংস্কৃতিক অনুষ্ঠান আর প্রসাদ বিতরণ।', brand: 'বনানী সার্বজনীন পূজা মণ্ডপ',
  }),
  dp('dp-vijaya-bn', 'pujaLotus', 'paper', 'tiro-noto', ['Shubho Bijoya', 'শুভ বিজয়া'], ['puja', 'bijoya', 'greeting'], 'bn', {
    kicker: 'বিজয়া দশমী', head: 'শুভ বিজয়া', sub: 'আবার এসো মা। সবার জন্য রইল প্রণাম, ভালোবাসা ও শুভেচ্ছা।', brand: '— পাড়ার সবাই',
  }),
];

export const EKUSHEY = [
  ek('ek-minar-bn', 'minarScene', 'ekushey', 'notoserif-hind', ['Ekushey Shaheed Minar', 'একুশে — শহীদ মিনার'], ['ekushey', 'language', 'mother language'], 'bn', {
    kicker: '২১ ফেব্রুয়ারি', head: 'আন্তর্জাতিক মাতৃভাষা দিবস', sub: 'ভাষা শহীদদের প্রতি গভীর শ্রদ্ধা।', brand: '',
  }),
  ek('ek-number-bn', 'ekusheyNumber', 'paper', 'notoserif-hind', ['Ekushey 21', 'একুশ'], ['ekushey', 'typography'], 'bn', {
    note: '২১', head: 'মাতৃভাষা আমাদের অহংকার', sub: 'যাঁদের রক্তে বাংলা পেয়েছি, তাঁদের আমরা ভুলব না।', brand: 'শহীদ দিবস ও আন্তর্জাতিক মাতৃভাষা দিবস',
  }),
  ek('ek-minar-en', 'minarScene', 'stone', 'playfair-lato', ['Mother Language Day', 'মাতৃভাষা দিবস (ইংরেজি)'], ['ekushey', 'language', 'english'], 'en', {
    kicker: '21 February', head: 'International Mother Language Day', sub: 'Honouring the language martyrs of 1952.',
  }),
  ek('ek-number-both', 'ekusheyNumber', 'ekushey', 'notoserif-playfair', ['Ekushey bilingual', 'একুশে (দ্বিভাষিক)'], ['ekushey', 'bilingual'], 'both', {
    note: '২১', head: 'অমর একুশে', sub: 'Every language is a home. শ্রদ্ধা জানাই ভাষা শহীদদের।', brand: 'International Mother Language Day',
  }),
  ek('ek-minar-school', 'minarScene', 'paper', 'tiro-noto', ['School Ekushey programme', 'স্কুলের একুশে অনুষ্ঠান'], ['ekushey', 'school', 'event'], 'bn', {
    kicker: 'প্রভাতফেরি ভোর ৬টায়', head: 'শহীদ দিবসের অনুষ্ঠান', sub: 'পুষ্পস্তবক অর্পণ, আলোচনা সভা ও দেয়ালিকা প্রদর্শনী।',
  }),
  ek('ek-number-story', 'ekusheyNumber', 'ekushey', 'mina-noto', ['Ekushey story', 'একুশে স্টোরি'], ['ekushey', 'story'], 'bn', {
    note: '২১', head: 'বাংলা আমার ভাষা, আমার পরিচয়', sub: 'ভাষার জন্য প্রাণ দেওয়া বীরদের স্মরণে।', brand: 'অমর একুশে',
  }, 'fb-post'),
];

export const VICTORY = [
  vd('vd-flag-bn', 'flagWave', 'paper', 'notoserif-hind', ['Victory Day flag', 'বিজয় দিবস — পতাকা'], ['victory', 'december', 'national'], 'bn', {
    kicker: '১৬ ডিসেম্বর', head: 'মহান বিজয় দিবস', sub: 'লাখো শহীদের আত্মত্যাগে পাওয়া লাল-সবুজের বিজয়ের শুভেচ্ছা।',
  }),
  vd('vd-memorial-bn', 'memorialRays', 'flag', 'galada-hind', ['Victory Day memorial', 'বিজয় দিবস — স্মৃতিসৌধ'], ['victory', 'memorial'], 'bn', {
    kicker: '১৬ ডিসেম্বর', head: 'বিজয়ের শুভেচ্ছা', sub: 'মুক্তিযুদ্ধের সকল শহীদের প্রতি বিনম্র শ্রদ্ধা।',
  }),
  vd('vd-type-en', 'flagType', 'flag', 'anton-roboto', ['Victory Day typographic', 'বিজয় দিবস (টাইপোগ্রাফি)'], ['victory', 'english'], 'en', {
    kicker: '16 December', head: 'Happy Victory Day', sub: 'Celebrating the courage that gave us Bangladesh.',
  }),
  vd('vd-flag-both', 'flagWave', 'mint', 'notoserif-playfair', ['Victory Day bilingual', 'বিজয় দিবস (দ্বিভাষিক)'], ['victory', 'bilingual'], 'both', {
    kicker: 'Victory Day', head: 'বিজয় দিবসের শুভেচ্ছা', sub: 'Proud of our history, hopeful for our future.',
  }),
  vd('vd-type-bn', 'flagType', 'flag', 'baloo-hind', ['Victory Day bold', 'বিজয় দিবস (বোল্ড)'], ['victory', 'bold'], 'bn', {
    kicker: 'বিজয়ের মাস', head: 'লাল-সবুজের বিজয়', sub: 'শুভ বিজয় দিবস। দেশকে ভালোবাসুন, দেশের জন্য কাজ করুন।',
  }),
  vd('vd-memorial-company', 'memorialRays', 'paper', 'cinzel-garamond', ['Victory Day company post', 'প্রতিষ্ঠানের বিজয় দিবস পোস্ট'], ['victory', 'company'], 'en', {
    kicker: '16 December', head: 'We remember. We celebrate.', sub: 'Happy Victory Day from everyone at Padma Logistics.',
  }),
];

export const INDEPENDENCE = [
  id('id-flag-bn', 'flagWave', 'paper', 'galada-hind', ['Independence Day flag', 'স্বাধীনতা দিবস — পতাকা'], ['independence', 'march', 'national'], 'bn', {
    kicker: '২৬ মার্চ', head: 'মহান স্বাধীনতা দিবস', sub: 'স্বাধীনতার সকল বীর শহীদের প্রতি গভীর শ্রদ্ধা।',
  }),
  id('id-memorial-en', 'memorialRays', 'mint', 'playfair-lato', ['Independence Day memorial', 'স্বাধীনতা দিবস — স্মৃতিসৌধ'], ['independence', 'english'], 'en', {
    kicker: '26 March', head: 'Happy Independence Day', sub: 'Honouring everyone who made a free Bangladesh possible.',
  }),
  id('id-type-bn', 'flagType', 'flag', 'notoserif-hind', ['Independence Day typographic', 'স্বাধীনতা দিবস (টাইপোগ্রাফি)'], ['independence', 'bold'], 'bn', {
    kicker: '২৬ মার্চ', head: 'স্বাধীনতার শুভেচ্ছা', sub: 'এই দেশ আমাদের, এর সুন্দর ভবিষ্যৎও আমাদের হাতে।',
  }),
  id('id-flag-both', 'flagWave', 'sky', 'notoserif-playfair', ['Independence Day bilingual', 'স্বাধীনতা দিবস (দ্বিভাষিক)'], ['independence', 'bilingual'], 'both', {
    kicker: 'Independence Day', head: 'স্বাধীনতা দিবসের শুভেচ্ছা', sub: 'Free, proud and moving forward together.',
  }),
  id('id-memorial-bn', 'memorialRays', 'flag', 'tiro-noto', ['Independence Day tribute', 'স্বাধীনতা দিবসের শ্রদ্ধাঞ্জলি'], ['independence', 'tribute'], 'bn', {
    kicker: '২৬ মার্চ', head: 'বীরের রক্তে স্বাধীন দেশ', sub: 'শুভ স্বাধীনতা দিবস।',
  }),
  id('id-type-en', 'flagType', 'flag', 'oswald-sourcesans', ['Independence Day bold', 'স্বাধীনতা দিবস (বোল্ড)'], ['independence', 'english'], 'en', {
    kicker: '26 March', head: 'Independence Day', sub: 'Celebrating the spirit of freedom.',
  }),
];

export const BIRTHDAY = [
  bd('bd-balloons-en', 'birthdayBalloons', 'candy', 'fredoka-nunito', ['Birthday balloons', 'জন্মদিনের বেলুন'], ['birthday', 'party', 'greeting'], 'en', {
    kicker: 'Happy birthday', head: 'Ayesha turns 7!', head2: 'Let’s celebrate', sub: 'Cake, games and a lot of noise. Saturday 4 PM at our place.', brand: 'RSVP to Mum',
  }),
  bd('bd-photo-bn', 'birthdayPhoto', 'lavender', 'baloo-fredoka', ['Birthday photo wish', 'জন্মদিনের শুভেচ্ছা (ছবি)'], ['birthday', 'photo', 'greeting'], 'bn', {
    kicker: 'শুভ জন্মদিন', head: 'প্রিয় আরিয়ান', sub: 'তোমার প্রতিটি দিন হোক হাসি আর আনন্দে ভরা। অনেক অনেক ভালোবাসা।', brand: '— আম্মু ও আব্বু',
  }),
  bd('bd-balloons-bn', 'birthdayBalloons', 'sunshine', 'baloo-hind', ['Birthday party invite', 'জন্মদিনের দাওয়াত'], ['birthday', 'invite', 'party'], 'bn', {
    kicker: 'জন্মদিনের দাওয়াত', head: 'রাইসার প্রথম জন্মদিন', sub: 'শুক্রবার সন্ধ্যা ৬টায় আমাদের বাসায় আপনাকে সাদর আমন্ত্রণ।', brand: 'বাসা ১২, রোড ৫, উত্তরা',
  }),
  bd('bd-photo-en', 'birthdayPhoto', 'midnight', 'dmserif-dmsans', ['Birthday wish for a friend', 'বন্ধুর জন্মদিন'], ['birthday', 'friend', 'greeting'], 'en', {
    kicker: 'Happy birthday', head: 'To the friend who always shows up', sub: 'Here is to more late-night tea, long walks and terrible jokes.', brand: 'Love, the whole gang',
  }),
  bd('bd-story-balloons', 'birthdayBalloons', 'mint', 'fredoka-nunito', ['Birthday story', 'জন্মদিন স্টোরি'], ['birthday', 'story'], 'en', {
    kicker: 'It’s my birthday', head: 'Another trip around the sun', sub: 'Thank you for every wish today. You all made it special.', brand: '@nabila',
  }, 'story'),
  bd('bd-photo-office', 'birthdayPhoto', 'sky', 'poppins-dmsans', ['Team birthday post', 'অফিসের জন্মদিন পোস্ট'], ['birthday', 'office', 'team'], 'en', {
    kicker: 'Team birthdays', head: 'Happy birthday, Farhan!', sub: 'Thank you for the calm, the code reviews and the Friday snacks.', brand: 'From your team at Megh Labs',
  }),
];

export const CONDOLENCE = [
  cd('cd-calm-bn', 'condolenceCalm', 'stone', 'tiro-noto', ['Condolence with photo', 'শোকবার্তা (ছবি)'], ['condolence', 'mourning', 'obituary'], 'bn', {
    kicker: 'গভীর শোক', head: 'আলহাজ্ব আব্দুর রহিম', sub: '১৯৪৮ – ২০২৬\nআমরা তাঁর আত্মার শান্তি কামনা করি এবং শোকসন্তপ্ত পরিবারের প্রতি সমবেদনা জানাই।', brand: 'পরিবারবর্গ',
  }),
  cd('cd-candle-en', 'condolenceCandle', 'stone', 'cormorant-vibes', ['Candle condolence', 'মোমবাতি শোকবার্তা'], ['condolence', 'candle'], 'en', {
    kicker: 'In loving memory', head: 'Rina Chowdhury', sub: '1955 – 2026\nForever in our hearts. Thank you for your kind words and prayers.', brand: 'The Chowdhury family',
  }),
  cd('cd-candle-bn', 'condolenceCandle', 'stone', 'notoserif-hind', ['Condolence notice', 'শোক সংবাদ'], ['condolence', 'notice'], 'bn', {
    kicker: 'শোক সংবাদ', head: 'আমরা গভীরভাবে শোকাহত', sub: 'আমাদের প্রিয় সহকর্মী জনাব কামাল হোসেন আর নেই। তাঁর পরিবারের প্রতি আন্তরিক সমবেদনা।', brand: 'মেঘনা ট্রেডার্স পরিবার',
  }),
  cd('cd-calm-en', 'condolenceCalm', 'stone', 'playfair-lato', ['Obituary card', 'স্মরণ কার্ড'], ['condolence', 'obituary', 'memorial'], 'en', {
    kicker: 'Celebrating a life', head: 'Mahmud Hasan', sub: '1962 – 2026\nA gentle teacher, a loving father, a friend to many.', brand: 'Prayer meeting: Friday after Asr',
  }),
  cd('cd-calm-milad-bn', 'condolenceCalm', 'stone', 'notoserif-hind', ['Milad mahfil notice', 'মিলাদ মাহফিলের নোটিশ'], ['condolence', 'milad', 'notice'], 'bn', {
    kicker: 'দোয়া মাহফিল', head: 'মরহুমা সালেহা বেগম', sub: 'তাঁর রূহের মাগফেরাত কামনায় শুক্রবার বাদ জুমা মিলাদ ও দোয়া মাহফিল।', brand: 'সকলকে উপস্থিত থাকার অনুরোধ',
  }),
  cd('cd-candle-tribute', 'condolenceCandle', 'stone', 'tiro-noto', ['Tribute card', 'শ্রদ্ধাঞ্জলি'], ['condolence', 'tribute'], 'both', {
    kicker: 'শ্রদ্ধাঞ্জলি', head: 'চিরকাল তোমায় মনে রাখব', sub: 'Rest in peace. তোমার স্মৃতি আমাদের পথ দেখাবে।', brand: '— প্রিয়জনেরা',
  }),
];
