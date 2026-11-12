/** Story, quote, YouTube, banners, LinkedIn, X headers. */
import { def } from './def.ts';

const st = def('story');
const qu = def('quote');
const yt = def('youtube-thumbnail');
const bn = def('banner');
const li = def('linkedin-banner');
const xh = def('x-header');

export const STORY = [
  st('st-travel-wave', 'storyWave', 'ocean', 'playfair-lato', ['Travel story', 'ভ্রমণ স্টোরি'], ['travel', 'story', 'photo'], 'en', {
    kicker: 'Weekend escape', head: 'Two quiet days in Sreemangal', sub: 'Tea gardens at sunrise, rain on the roof, and the best seven-layer tea.', cta: 'Read the guide',
  }),
  st('st-recipe-bn', 'storyWave', 'coral', 'baloo-hind', ['Recipe story', 'রেসিপি স্টোরি'], ['food', 'recipe', 'story'], 'bn', {
    kicker: 'আজকের রেসিপি', head: 'দশ মিনিটে ডিম ভুনা', sub: 'পেঁয়াজ, কাঁচা মরিচ আর একটু হলুদ — গরম ভাতের সাথে অসাধারণ।', cta: 'পুরো রেসিপি দেখুন',
  }),
  st('st-launch-stack', 'storyStack', 'lavender', 'grotesk-plex', ['App launch story', 'অ্যাপ লঞ্চ স্টোরি'], ['launch', 'app', 'tech'], 'en', {
    kicker: 'Now live', head: 'Budget in Bangla', sub: 'Track daily spending in your own language. Free, no sign-up.', cta: 'Get the app',
  }),
  st('st-poll-bn', 'storyStack', 'sunshine', 'baloo-fredoka', ['Question story', 'প্রশ্ন স্টোরি'], ['story', 'question', 'engagement'], 'bn', {
    kicker: 'আপনার মতামত', head: 'চা না কফি?', sub: 'নিচে উত্তর দিন, সবচেয়ে মজার উত্তরটি পরের স্টোরিতে দেখাব।',
  }),
  st('st-event-card', 'storyCard', 'dusk', 'poppins-dmsans', ['Concert story', 'কনসার্ট স্টোরি'], ['event', 'music', 'story'], 'en', {
    kicker: 'Live this Friday', head: 'Acoustic night on the roof', sub: 'Three bands, fairy lights and hot chai.', date: 'Fri 20 Feb · 7 PM', cta: 'Get tickets',
  }),
  st('st-class-card-bn', 'storyCard', 'forest', 'hind-poppins', ['Class story', 'ক্লাসের স্টোরি'], ['education', 'class', 'story'], 'bn', {
    kicker: 'ফ্রি অনলাইন ক্লাস', head: 'ফোনেই ডিজাইন শিখুন', sub: 'নতুনদের জন্য দুই ঘণ্টার হাতে-কলমে ক্লাস।', date: 'রবিবার রাত ৯টা', cta: 'রেজিস্টার করুন',
  }, 'whatsapp-status'),
];

export const QUOTE = [
  qu('qu-tagore-bn', 'quoteBig', 'paper', 'tiro-noto', ['Tagore quote', 'রবীন্দ্রনাথের উক্তি'], ['quote', 'tagore', 'poem'], 'bn', {
    quote: 'আজি হতে শতবর্ষ পরে কে তুমি পড়িছ বসি আমার কবিতাখানি', author: '— রবীন্দ্রনাথ ঠাকুর', handle: '@kobita.ghor',
  }),
  qu('qu-small-steps', 'quoteBlob', 'mint', 'poppins-dmsans', ['Small steps quote', 'ছোট পদক্ষেপ'], ['quote', 'motivation'], 'en', {
    quote: 'Small steps every day add up to a life you are proud of.', author: 'ShobFree Notes',
  }),
  qu('qu-rain-bn', 'quoteBlob', 'sky', 'notoserif-hind', ['Rain quote', 'বৃষ্টির উক্তি'], ['quote', 'rain', 'calm'], 'bn', {
    quote: 'বৃষ্টি থামলে মাটির গন্ধে বোঝা যায়, অপেক্ষারও একটা সৌন্দর্য আছে।', author: 'নিজের খাতা থেকে',
  }),
  qu('qu-work-done', 'quoteBig', 'midnight', 'grotesk-plex', ['Done over perfect', 'নিখুঁতের চেয়ে শেষ করা'], ['quote', 'work', 'productivity'], 'en', {
    quote: 'Done and shared beats perfect and hidden.', author: 'Studio rule no. 1', handle: '@pixelpathshala',
  }),
  qu('qu-tagore-story', 'quoteBig', 'ivory', 'tiro-cormorant', ['Tagore story quote', 'রবীন্দ্র উক্তি স্টোরি'], ['quote', 'tagore', 'story'], 'bn', {
    quote: 'যদি তোর ডাক শুনে কেউ না আসে তবে একলা চলো রে।', author: '— রবীন্দ্রনাথ ঠাকুর',
  }, 'story'),
  qu('qu-kindness', 'quoteBlob', 'candy', 'dmserif-dmsans', ['Kindness quote', 'দয়ার উক্তি'], ['quote', 'kindness'], 'en', {
    quote: 'Be the reason someone’s ordinary day feels a little lighter.', author: 'Morning note',
  }),
  qu('qu-mother-bn', 'quoteBig', 'blush', 'galada-hind', ['Mother quote', 'মায়ের উক্তি'], ['quote', 'mother', 'family'], 'bn', {
    quote: 'মায়ের হাতের রান্না আর মায়ের দোয়া — দুটোরই কোনো বিকল্প নেই।', author: 'মা দিবসের শুভেচ্ছা',
  }),
];

export const YOUTUBE = [
  yt('yt-cooking-bn', 'ytSplit', 'sunshine', 'baloo-hind', ['Cooking thumbnail', 'রান্নার থাম্বনেইল'], ['youtube', 'food', 'recipe'], 'bn', {
    kicker: 'সহজ রেসিপি', head: 'বিরিয়ানি', head2: 'হাঁড়িতে মাত্র ৩০ মিনিটে',
  }),
  yt('yt-top-ten', 'ytNumber', 'lime', 'anton-roboto', ['Top 10 thumbnail', 'সেরা ১০ থাম্বনেইল'], ['youtube', 'list', 'tips'], 'en', {
    note: '10', head: 'Free apps for students', sub: 'No ads, no sign-up',
  }),
  yt('yt-vs', 'ytVersus', 'coral', 'bebas-inter', ['Versus thumbnail', 'তুলনা থাম্বনেইল'], ['youtube', 'compare', 'review'], 'en', {
    head: 'Budget|Flagship', note: 'VS',
  }),
  yt('yt-tech-review', 'ytHighlight', 'midnight', 'montserrat-opensans', ['Review thumbnail', 'রিভিউ থাম্বনেইল'], ['youtube', 'tech', 'review'], 'en', {
    head: 'Worth it in 2026?', sub: 'Honest review after 3 months', kicker: 'NEW',
  }),
  yt('yt-study-bn', 'ytNumber', 'sky', 'anek-montserrat', ['Study tips thumbnail', 'পড়াশোনার টিপস থাম্বনেইল'], ['youtube', 'education', 'study'], 'bn', {
    note: '৫', head: 'টিপসে পরীক্ষার প্রস্তুতি', sub: 'এসএসসি ও এইচএসসির জন্য',
  }),
  yt('yt-vlog-bn', 'ytHighlight', 'coral', 'baloo-hind', ['Vlog thumbnail', 'ভ্লগ থাম্বনেইল'], ['youtube', 'vlog', 'travel'], 'bn', {
    head: 'সাজেকে প্রথমবার', sub: 'খরচ, যাওয়ার পথ ও থাকার জায়গা', kicker: 'নতুন ভ্লগ',
  }),
];

export const BANNER = [
  bn('bn-web-course', 'bannerLeft', 'sky', 'poppins-dmsans', ['Online course banner', 'অনলাইন কোর্স ব্যানার'], ['banner', 'education', 'web'], 'en', {
    kicker: 'New batch in March', head: 'Learn web design from zero', sub: 'Eight weeks, live classes, real projects.', cta: 'Enrol today',
  }),
  bn('bn-shop-bn', 'coverPhoto', 'coral', 'hind-poppins', ['Shop banner', 'দোকানের ব্যানার'], ['banner', 'shop', 'sale'], 'bn', {
    kicker: 'ফ্রি হোম ডেলিভারি', head: 'ঘরে বসে বাজার করুন', sub: 'ঢাকার ভেতরে ২ ঘণ্টায় ডেলিভারি।', cta: 'অর্ডার করুন',
  }),
  bn('bn-cover-cafe', 'coverPhoto', 'terracotta', 'dmserif-dmsans', ['Cafe page cover', 'ক্যাফে কভার'], ['banner', 'cover', 'cafe'], 'en', {
    kicker: 'Open daily 8 AM – 10 PM', head: 'Kettle & Co. Cafe', sub: 'Coffee, cakes and a quiet corner to work.',
  }, 'fb-cover'),
  bn('bn-cover-bn', 'bannerCenter', 'forest', 'galada-hind', ['Page cover (Bangla)', 'পেজ কভার'], ['banner', 'cover', 'shop'], 'bn', {
    kicker: 'হাতে বোনা ঐতিহ্য', head: 'তাঁতঘর', sub: 'টাঙ্গাইলের তাঁতের শাড়ি সরাসরি তাঁতির কাছ থেকে।',
  }, 'fb-cover'),
  bn('bn-webinar', 'bannerCenter', 'royal', 'grotesk-plex', ['Webinar banner', 'ওয়েবিনার ব্যানার'], ['banner', 'webinar', 'event'], 'en', {
    kicker: 'Free webinar · 12 April', head: 'Selling online in Bangladesh', sub: 'Payments, delivery and pricing that works.',
  }),
  bn('bn-hospital-bn', 'bannerLeft', 'mint', 'anek-montserrat', ['Health camp banner', 'স্বাস্থ্য ক্যাম্প ব্যানার'], ['banner', 'health', 'camp'], 'bn', {
    kicker: 'বিনামূল্যে', head: 'চোখ পরীক্ষা ক্যাম্প', sub: 'শুক্রবার সকাল ৯টা থেকে, ইউনিয়ন পরিষদ মাঠে।', cta: 'বিস্তারিত জানুন',
  }),
];

export const LINKEDIN = [
  li('li-designer', 'profilePhoto', 'slate', 'jakarta-jakarta', ['Designer LinkedIn banner', 'ডিজাইনারের লিংকডইন ব্যানার'], ['linkedin', 'profile', 'designer'], 'en', {
    head: 'Product designer', sub: 'I design calm, useful apps for Bangla speakers.', web: 'nadia.design', email: 'hello@nadia.design',
  }),
  li('li-dev', 'profileWave', 'midnight', 'grotesk-plex', ['Developer LinkedIn banner', 'ডেভেলপারের ব্যানার'], ['linkedin', 'developer', 'tech'], 'en', {
    kicker: 'Open to work', head: 'Full-stack developer', sub: 'TypeScript · Go · PostgreSQL',
  }),
  li('li-teacher-bn', 'profilePhoto', 'ocean', 'hind-poppins', ['Teacher banner (Bangla)', 'শিক্ষকের ব্যানার'], ['linkedin', 'teacher', 'education'], 'bn', {
    head: 'গণিত শিক্ষক', sub: '১২ বছর ধরে শিক্ষার্থীদের গণিতের ভয় দূর করছি।', web: 'gonit.example',
  }),
  li('li-consultant', 'profilePhoto', 'royal', 'playfair-lato', ['Consultant banner', 'কনসালট্যান্ট ব্যানার'], ['linkedin', 'consultant', 'business'], 'en', {
    kicker: 'Strategy · Growth · Teams', head: 'Helping small firms grow', sub: 'Advisor to 40+ Bangladeshi SMEs',
  }),
  li('li-company', 'profilePhoto', 'paper', 'montserrat-opensans', ['Company LinkedIn banner', 'কোম্পানির ব্যানার'], ['linkedin', 'company', 'business'], 'en', {
    head: 'Padma Logistics', sub: 'Same-day delivery across 64 districts.', web: 'padma.example', email: 'hi@padma.example',
  }),
  li('li-writer-bn', 'profilePhoto', 'forest', 'notoserif-hind', ['Writer banner (Bangla)', 'লেখকের ব্যানার'], ['linkedin', 'writer', 'content'], 'bn', {
    kicker: 'কনটেন্ট রাইটার', head: 'সহজ বাংলায় লিখি', sub: 'ব্লগ, বিজ্ঞাপন ও প্রোডাক্ট কপি',
  }),
];

export const XHEADER = [
  xh('x-photographer', 'profilePhoto', 'dusk', 'dmserif-dmsans', ['Photographer header', 'ফটোগ্রাফারের হেডার'], ['x', 'twitter', 'photography'], 'en', {
    kicker: 'Street & people', head: 'Photographs from Old Dhaka', sub: 'Prints and walks every month',
  }),
  xh('x-news-bn', 'profilePhoto', 'boishakh', 'notoserif-hind', ['News page header', 'সংবাদ পাতার হেডার'], ['x', 'news', 'media'], 'bn', {
    head: 'প্রতিদিনের খবর', sub: 'সংক্ষেপে, নির্ভুল, বাংলায়।', web: 'khobor.example',
  }),
  xh('x-startup', 'profilePhoto', 'lime', 'grotesk-plex', ['Startup header', 'স্টার্টআপ হেডার'], ['x', 'startup', 'tech'], 'en', {
    head: 'Build in public', sub: 'Shipping a Bangla keyboard app, one week at a time.', web: 'lipi.example',
  }),
  xh('x-artist', 'profileWave', 'blush', 'cormorant-vibes', ['Artist header', 'শিল্পীর হেডার'], ['x', 'art', 'illustration'], 'en', {
    kicker: 'Illustration', head: 'Soft colours, loud ideas', sub: 'Commissions open',
  }),
  xh('x-food-bn', 'profilePhoto', 'terracotta', 'baloo-hind', ['Food blogger header', 'ফুড ব্লগারের হেডার'], ['x', 'food', 'blog'], 'bn', {
    kicker: 'খাদ্যপ্রেমী', head: 'ঢাকার অলিগলির স্বাদ', sub: 'প্রতি শুক্রবার নতুন রিভিউ',
  }),
  xh('x-podcast', 'coverPhoto', 'midnight', 'oswald-sourcesans', ['Podcast header', 'পডকাস্ট হেডার'], ['x', 'podcast', 'audio'], 'en', {
    head: 'Cha Break Podcast', sub: 'Conversations with makers from Bangladesh.', web: 'chabreak.example',
  }),
];
