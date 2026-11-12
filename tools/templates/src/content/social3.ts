/** WP13-A: social media templates (wave 3). Original copy; all names, numbers and sites are fictional. */
import type { Entry } from '../catalog.ts';
import { def } from './def.ts';

const fb = def('facebook-post');
const ig = def('instagram-post');
const li = def('linkedin-post');
const qu = def('quote');
const pc = def('podcast-cover');

export const FB3: Entry[] = [
  fb('fb3-mag-cafe', 's3Magazine', 'paper', 'dmserif-dmsans', ['Cafe magazine-style post', 'ক্যাফের ম্যাগাজিন স্টাইল পোস্ট'], ['cafe', 'coffee', 'magazine', 'english'], 'en', {
    brand: 'The Brew Notes', note: 'Issue 12 · Winter', head: 'Slow mornings, *strong coffee*', sub: 'Our new single-origin from the hills of Bandarban is on the bar from Saturday.', web: 'brewnotes.example', labels: { photo: 'coffee' },
  }),
  fb('fb3-mag-travel-bn', 's3Magazine', 'ocean', 'notoserif-hind', ['Travel magazine post', 'ভ্রমণ ম্যাগাজিন পোস্ট'], ['travel', 'tour', 'magazine', 'bangla'], 'bn', {
    brand: 'পথের গল্প', note: 'সংখ্যা ০৮ · শীত', head: 'সাজেকের মেঘে *তিন দিন*', sub: 'রুট, খরচ আর থাকার সেরা জায়গা—সব এক পোস্টে। পুরো গাইড পড়ুন আমাদের পেজে।', web: 'pothergolpo.example', labels: { photo: 'mountain' },
  }, 'fb-portrait'),
  fb('fb3-diag-burger-bn', 's3Diagonal', 'coral', 'anek-montserrat', ['Food offer with slanted photo', 'খাবারের অফার (তির্যক ছবি)'], ['restaurant', 'food', 'offer', 'bangla'], 'bn', {
    kicker: 'এই সপ্তাহের স্পেশাল', head: 'দুইটা অর্ডারে *একটা ফ্রি*', sub: 'প্রতিদিন দুপুর ১২টা থেকে ৪টা পর্যন্ত, শুধুমাত্র ডাইন-ইনে।', price: '৳৩৯০', place: 'ধানমন্ডি ২৭', phone: '01700-000412', brand: 'গ্রিল হাউস', labels: { photo: 'food' },
  }),
  fb('fb3-diag-plants', 's3Diagonal', 'mint', 'poppins-dmsans', ['Plant shop new arrivals', 'প্ল্যান্ট শপের নতুন সংগ্রহ'], ['plant-shop', 'plants', 'new arrivals', 'english'], 'en', {
    kicker: 'New this week', head: 'Low-light plants for *busy people*', sub: 'Snake plants, ZZ and pothos in clay pots. Free care card with every order.', price: 'from ৳450', brand: 'Leaf & Loam', handle: '@leafandloam', labels: { photo: 'plants' },
  }),
  fb('fb3-date-workshop', 's3DateEvent', 'sky', 'jakarta-jakarta', ['Workshop event post', 'ওয়ার্কশপ ইভেন্ট পোস্ট'], ['workshop', 'event', 'photography', 'english'], 'en', {
    kicker: 'Weekend workshop', head: 'Phone photography for small shops', sub: 'Learn lighting, angles and quick edits that make your products sell. Bring your own phone.', date: 'Sat, 10 AM', place: 'Banani Hub, Level 4', cta: 'Book a seat', labels: { day: '22', month: 'FEB', week: 'Saturday', photo: 'workspace' },
  }),
  fb('fb3-date-bookfair-bn', 's3DateEvent', 'terracotta', 'tiro-noto', ['Book launch event post', 'বই প্রকাশনা অনুষ্ঠানের পোস্ট'], ['book-fair', 'books', 'event', 'bangla'], 'bn', {
    kicker: 'মোড়ক উন্মোচন', head: '“নদীর নাম মধুমতি” বইয়ের প্রকাশনা', sub: 'লেখকের সাথে আড্ডা, পাঠ ও অটোগ্রাফ। সবাই আমন্ত্রিত।', date: 'বিকাল ৪টা', place: 'স্টল ১২৪, বইমেলা', cta: 'আসছেন তো?', labels: { day: '১৫', month: 'ফেব্রুয়ারি', week: 'রবিবার', photo: 'books' },
  }, 'fb-portrait'),
  fb('fb3-tips-skin-bn', 's3TipsList', 'blush', 'hind-poppins', ['Skincare tips list', 'ত্বকের যত্নের টিপস'], ['skincare', 'tips', 'beauty', 'bangla'], 'bn', {
    kicker: 'শীতের রুটিন', head: 'শীতে ত্বক ভালো রাখার ৫টি উপায়', items: ['গোসলের পর ৩ মিনিটের মধ্যে ময়েশ্চারাইজার লাগান', 'গরম পানির বদলে কুসুম গরম পানি ব্যবহার করুন', 'দিনে অন্তত ৮ গ্লাস পানি পান করুন', 'রোদে বের হলে সানস্ক্রিন ভুলবেন না', 'রাতে ঠোঁটে লিপ বাম দিন'], note: 'পোস্টটি সেভ করে রাখুন', brand: 'গ্লো কেয়ার',
  }),
  fb('fb3-tips-money', 's3TipsList', 'forest', 'grotesk-plex', ['Money saving tips', 'টাকা জমানোর টিপস'], ['finance', 'tips', 'saving', 'english'], 'en', {
    kicker: 'Money basics', head: 'Four habits that quietly grow your savings', items: ['Move 10% to savings the day salary arrives', 'Track every taka for one month, then cut one leak', 'Keep a separate emergency fund', 'Wait 48 hours before any big purchase'], note: 'Save this for payday', brand: 'Taka Talk',
  }, 'fb-portrait'),
  fb('fb3-review-tailor-bn', 's3Testimonial', 'ivory', 'notoserif-playfair', ['Customer review post', 'গ্রাহকের রিভিউ পোস্ট'], ['tailor', 'review', 'testimonial', 'bangla'], 'bn', {
    kicker: 'গ্রাহকের কথা', quote: 'ঈদের পাঞ্জাবিটা ঠিক মাপমতো, সেলাইও চমৎকার। সময়ের আগেই ডেলিভারি পেয়েছি।', author: 'তানভীর আহমেদ', role: 'মিরপুর, ঢাকা', brand: 'দর্জিবাড়ি টেইলার্স',
  }),
  fb('fb3-review-clinic', 's3Testimonial', 'sky', 'poppins-dmsans', ['Clinic patient review', 'ক্লিনিকের রোগীর রিভিউ'], ['clinic', 'review', 'health', 'english'], 'en', {
    kicker: 'Patient stories', quote: 'The dentist explained every step and it did not hurt at all. My kids now ask when we can go back.', author: 'Farhana Kabir', role: 'Parent of two', brand: 'Smile Line Dental',
  }, 'fb-portrait'),
  fb('fb3-product-honey-bn', 's3ProductCircle', 'sunshine', 'baloo-hind', ['Product spotlight post', 'পণ্য পরিচিতি পোস্ট'], ['grocery', 'honey', 'product', 'bangla'], 'bn', {
    kicker: 'সুন্দরবনের খাঁটি মধু', head: 'চাক ভাঙা মধু, সরাসরি মৌয়ালদের কাছ থেকে', items: ['কোনো চিনি বা প্রিজারভেটিভ নেই', 'ল্যাব টেস্ট রিপোর্টসহ', 'সারা দেশে হোম ডেলিভারি'], price: '৳৬৫০', cta: 'অর্ডার করুন', brand: 'মৌচাক ফুডস', labels: { photo: 'food' },
  }),
  fb('fb3-product-shoes', 's3ProductCircle', 'lime', 'oswald-sourcesans', ['Sneaker product post', 'স্নিকার পণ্যের পোস্ট'], ['shoes', 'product', 'sneakers', 'english'], 'en', {
    kicker: 'Just dropped', head: 'The everyday runner, now in sand', items: ['Breathable knit upper', 'Cushioned sole for long walks', 'Sizes 39 to 45'], price: '৳3,450', cta: 'Shop now', brand: 'Footnote Store', labels: { photo: 'shoes' },
  }, 'fb-portrait'),
  fb('fb3-tot-tea-bn', 's3ThisOrThat', 'paper', 'galada-hind', ['This or that poll', 'এটা না ওটা পোল'], ['poll', 'engagement', 'cafe', 'bangla'], 'bn', {
    kicker: 'কমেন্টে জানান', head: 'চা নাকি কফি?', items: ['দুধ চা', 'কোল্ড কফি'], sub: 'আপনার উত্তর দিন, বিজয়ীর জন্য রয়েছে ফ্রি কাপ!', labels: { photo: 'tea', photo2: 'coffee', vs: 'বনাম' },
  }),
  fb('fb3-tot-trip', 's3ThisOrThat', 'ocean', 'montserrat-opensans', ['Travel poll post', 'ভ্রমণ পোল পোস্ট'], ['travel', 'poll', 'engagement', 'english'], 'en', {
    kicker: 'Weekend vote', head: 'Hills or sea this winter?', items: ['Hills', 'Sea'], sub: 'Comment your pick. We will plan the next group tour around it.', labels: { photo: 'mountain', photo2: 'beach' },
  }),
  fb('fb3-collage-bakery', 's3Collage4', 'terracotta', 'playfair-lato', ['Bakery collage post', 'বেকারির কোলাজ পোস্ট'], ['bakery', 'collage', 'menu', 'english'], 'en', {
    kicker: 'Fresh daily', head: 'Baked this morning', sub: 'Order by 6 PM for next day', handle: '@crumbandco', labels: { photo: 'bakery' },
  }),
  fb('fb3-collage-wedding-bn', 's3Collage4', 'blush', 'tiro-cormorant', ['Wedding photography collage', 'বিয়ের ফটোগ্রাফি কোলাজ'], ['wedding', 'photography', 'collage', 'bangla'], 'bn', {
    kicker: 'বুকিং চলছে', head: 'আপনার বিয়ের গল্প', sub: 'শীতের তারিখ সীমিত', handle: 'আলোকচিত্র স্টুডিও', labels: { photo: 'wedding' },
  }),
  fb('fb3-news-bn', 's3News', 'crimson', 'notoserif-hind', ['News card post', 'সংবাদ কার্ড পোস্ট'], ['news', 'media', 'card', 'bangla'], 'bn', {
    brand: 'নগর বার্তা', date: '১২ নভেম্বর ২০২৬', kicker: 'সর্বশেষ', head: 'শহরের ১২টি পার্কে বসছে বিনামূল্যে ওয়াই-ফাই', sub: 'আগামী মাস থেকে সকাল ৬টা থেকে রাত ১০টা পর্যন্ত এই সেবা পাওয়া যাবে।', web: 'nagarbarta.example', note: 'বিস্তারিত কমেন্টে', labels: { photo: 'city' },
  }),
  fb('fb3-news-sports', 's3News', 'midnight', 'oswald-sourcesans', ['Sports news card', 'খেলার সংবাদ কার্ড'], ['news', 'sports', 'card', 'english'], 'en', {
    brand: 'Pitch Report', date: '12 Nov 2026', kicker: 'Match day', head: 'Under-19 side seal the series with a last-over win', sub: 'A calm 48 from the captain steadied the chase after an early collapse.', web: 'pitchreport.example', note: 'Full scorecard in comments', labels: { photo: 'sports' },
  }, 'fb-portrait'),
  fb('fb3-pol-trip-bn', 's3Polaroids', 'paper', 'galada-hind', ['Trip memories polaroid post', 'ভ্রমণের স্মৃতি পোলারয়েড পোস্ট'], ['travel', 'memories', 'polaroid', 'bangla'], 'bn', {
    head: 'শ্রীমঙ্গলের সবুজ দিনগুলো', sub: 'পরের ট্যুরের তারিখ শিগগিরই আসছে। সাথে থাকুন!', items: ['চা বাগান', 'লাউয়াছড়া'], labels: { photo: 'tea', photo2: 'nature' },
  }),
  fb('fb3-pol-studio', 's3Polaroids', 'lavender', 'fredoka-nunito', ['Studio behind the scenes', 'স্টুডিওর পর্দার আড়ালে'], ['studio', 'behind the scenes', 'polaroid', 'english'], 'en', {
    head: 'A peek inside our studio', sub: 'Every order is packed by hand in Mohammadpur.', items: ['packing day', 'new prints'], labels: { photo: 'interior', photo2: 'workspace' },
  }, 'fb-portrait'),
  fb('fb3-fact-water-bn', 's3FactCard', 'sky', 'mina-noto', ['Did you know fact post', 'আপনি কি জানেন পোস্ট'], ['fact', 'health', 'education', 'bangla'], 'bn', {
    kicker: 'আপনি কি জানেন?', stats: [{ v: '৬০%', l: '' }], head: 'আমাদের শরীরের প্রায় ৬০ ভাগই পানি', sub: 'তাই শীতেও তৃষ্ণা না পেলেও নিয়মিত পানি পান করা জরুরি।', note: 'সূত্র: স্বাস্থ্য বাতায়ন (উদাহরণ)', cta: 'আরও জানুন', icon: 'lucide:droplets',
  }),
  fb('fb3-fact-recycle', 's3FactCard', 'emerald', 'jakarta-jakarta', ['Recycling fact post', 'রিসাইক্লিং তথ্য পোস্ট'], ['fact', 'environment', 'recycling', 'english'], 'en', {
    kicker: 'Did you know?', stats: [{ v: '450 yrs', l: '' }], head: 'is how long a plastic bottle can last in a landfill', sub: 'Carry a refillable bottle and skip one plastic bottle a day.', note: 'Green Steps Club', cta: 'Swipe for tips', icon: 'lucide:leaf',
  }, 'fb-portrait'),
  fb('fb3-webinar-bn', 's3Webinar', 'royal', 'anek-montserrat', ['Live session post', 'লাইভ সেশন পোস্ট'], ['webinar', 'live', 'freelancer', 'bangla'], 'bn', {
    kicker: 'লাইভ', head: 'ফ্রিল্যান্সিং শুরু করবেন কীভাবে?', sub: 'প্রথম ক্লায়েন্ট পাওয়ার বাস্তব কৌশল নিয়ে খোলামেলা আলোচনা।', name: 'নাদিয়া সুলতানা', role: 'ডিজাইনার, ৮ বছরের অভিজ্ঞতা', date: 'শুক্রবার', time: 'রাত ৯টা', cta: 'রিমাইন্ডার দিন', labels: { photo: 'workspace' },
  }),
  fb('fb3-stats-school-bn', 's3Stats', 'ivory', 'hind-poppins', ['Survey results post', 'জরিপের ফলাফল পোস্ট'], ['survey', 'school', 'report', 'bangla'], 'bn', {
    kicker: 'অভিভাবক জরিপ ২০২৬', head: 'অনলাইন ক্লাস নিয়ে *অভিভাবকেরা* কী বলছেন', stats: [{ v: '৭২%', l: 'সপ্তাহে ২ দিন অনলাইন চান' }, { v: '৫৮%', l: 'রেকর্ড করা ক্লাস পছন্দ করেন' }, { v: '৩৪%', l: 'ইন্টারনেট সমস্যায় ভোগেন' }], note: '৫২০ জন অভিভাবকের উত্তর', brand: 'আলোকিত স্কুল',
  }),
  fb('fb3-type-sale', 's3TypeStack', 'sunshine', 'anton-roboto', ['Bold type announcement', 'বোল্ড টাইপ ঘোষণা'], ['announcement', 'typography', 'shop', 'english'], 'en', {
    items: ['Back', 'In', 'Stock'], sub: 'The linen shirts you asked for are here again, in six colours.', brand: 'Tana Clothing', handle: '@tana.bd', cta: 'Shop now',
  }),
  fb('fb3-hiring-bn', 's3Hiring', 'mint', 'hind-poppins', ['Job vacancy post', 'চাকরির বিজ্ঞপ্তি পোস্ট'], ['hiring', 'jobs', 'restaurant', 'bangla'], 'bn', {
    kicker: 'নিয়োগ বিজ্ঞপ্তি', head: 'আমাদের টিমে যোগ দিন', sub: 'নতুন শাখার জন্য লোক নেওয়া হচ্ছে।', items: ['শেফ|ফুল টাইম', 'ক্যাশিয়ার|ফুল টাইম', 'ডেলিভারি রাইডার|পার্ট টাইম'], cta: 'সিভি পাঠান', email: 'jobs@grillhouse.example', icon: 'lucide:chef-hat',
  }, 'fb-portrait'),
];

export const IG3: Entry[] = [
  ig('ig3-mag-fashion', 's3Magazine', 'mono', 'playfair-lato', ['Fashion editorial post', 'ফ্যাশন এডিটোরিয়াল পোস্ট'], ['fashion', 'editorial', 'lookbook', 'english'], 'en', {
    brand: 'MAISON NIRA', note: 'Lookbook · SS27', head: 'Cotton, *cut slow*', sub: 'Twelve pieces made in small runs with weavers from Tangail.', web: 'nira.example', labels: { photo: 'fashion' },
  }, 'ig-portrait'),
  ig('ig3-mag-food-bn', 's3Magazine', 'terracotta', 'tiro-noto', ['Recipe magazine post', 'রেসিপি ম্যাগাজিন পোস্ট'], ['recipe', 'food', 'magazine', 'bangla'], 'bn', {
    brand: 'রান্নাঘর', note: 'রেসিপি ২৪', head: 'মায়ের হাতের *ভুনা খিচুড়ি*', sub: 'বৃষ্টির দিনের জন্য সহজ রেসিপি, ধাপে ধাপে।', web: 'rannaghor.example', labels: { photo: 'food' },
  }),
  ig('ig3-diag-gym', 's3Diagonal', 'lime', 'bebas-inter', ['Gym membership offer', 'জিম মেম্বারশিপ অফার'], ['gym', 'fitness', 'offer', 'english'], 'en', {
    kicker: 'New year, new routine', head: 'Join in January, *pay no admission*', sub: 'Unlimited classes, a free body check and a coach who actually answers.', price: '৳2,500/mo', brand: 'Ironside Gym', handle: '@ironside', labels: { photo: 'fitness' },
  }),
  ig('ig3-diag-saree-bn', 's3Diagonal', 'crimson', 'galada-hind', ['Saree collection post', 'শাড়ির কালেকশন পোস্ট'], ['saree', 'fashion', 'collection', 'bangla'], 'bn', {
    kicker: 'নতুন কালেকশন', head: 'হাতে বোনা *জামদানি*', sub: 'সীমিত সংখ্যক, প্রতিটি শাড়ি আলাদা নকশায়।', price: '৳৮,৫০০', brand: 'তাঁতঘর', handle: '@taanghor', labels: { photo: 'fashion' },
  }, 'ig-portrait'),
  ig('ig3-date-concert', 's3DateEvent', 'dusk', 'oswald-sourcesans', ['Concert event post', 'কনসার্ট ইভেন্ট পোস্ট'], ['concert', 'music', 'event', 'english'], 'en', {
    kicker: 'Live at the rooftop', head: 'Acoustic Night with The Paper Boats', sub: 'An evening of old songs, new songs and a lot of tea.', date: '7:30 PM', place: 'Skyline Terrace, Gulshan', cta: 'Get tickets', labels: { day: '05', month: 'DEC', week: 'Friday', photo: 'music' },
  }),
  ig('ig3-tips-photo-bn', 's3TipsList', 'midnight', 'mina-noto', ['Photography tips carousel cover', 'ফটোগ্রাফি টিপস'], ['photography', 'tips', 'mobile', 'bangla'], 'bn', {
    kicker: 'মোবাইল ফটোগ্রাফি', head: 'ভালো ছবির ৪টি সহজ নিয়ম', items: ['জানালার আলোয় ছবি তুলুন', 'গ্রিড অন করে রুল অব থার্ডস মানুন', 'জুম না করে কাছে যান', 'লেন্স মুছে নিন, সবসময়'], note: 'সেভ করুন, পরে কাজে লাগবে', brand: 'ক্লিক স্কুল',
  }, 'ig-portrait'),
  ig('ig3-review-cafe', 's3Testimonial', 'coral', 'dmserif-dmsans', ['Cafe review post', 'ক্যাফে রিভিউ পোস্ট'], ['cafe', 'review', 'testimonial', 'english'], 'en', {
    kicker: 'Kind words', quote: 'Best cardamom latte in the city, and they remember your name on the second visit.', author: 'Rafi Hasan', role: 'Regular since 2024', brand: 'Corner Cup',
  }),
  ig('ig3-product-candle', 's3ProductCircle', 'lavender', 'cormorant-vibes', ['Candle product post', 'মোমবাতি পণ্যের পোস্ট'], ['candle', 'home', 'product', 'english'], 'en', {
    kicker: 'Small batch', head: 'Hand-poured soy candles', items: ['40-hour burn', 'Cotton wick', 'Jasmine & vetiver'], price: '৳890', cta: 'Order on DM', brand: 'Mombati Studio', labels: { photo: 'interior' },
  }),
  ig('ig3-product-tea-bn', 's3ProductCircle', 'forest', 'notoserif-hind', ['Tea product post', 'চা পণ্যের পোস্ট'], ['tea', 'product', 'sreemangal', 'bangla'], 'bn', {
    kicker: 'শ্রীমঙ্গলের বাগান থেকে', head: 'প্রথম ফ্লাশের সবুজ চা', items: ['হাতে তোলা কচি পাতা', '১০০ গ্রাম জিপ প্যাক', 'সারা দেশে ডেলিভারি'], price: '৳৩৫০', cta: 'এখনই অর্ডার', brand: 'চা-কথা', labels: { photo: 'tea' },
  }, 'ig-portrait'),
  ig('ig3-tot-shoes', 's3ThisOrThat', 'candy', 'fredoka-nunito', ['Style poll post', 'স্টাইল পোল পোস্ট'], ['fashion', 'poll', 'engagement', 'english'], 'en', {
    kicker: 'Pick one', head: 'Which look for Friday?', items: ['Classic', 'Street'], sub: 'Vote in the comments. Winner gets restocked first.', labels: { photo: 'fashion', photo2: 'shoes' },
  }, 'ig-portrait'),
  ig('ig3-collage-travel', 's3Collage4', 'ocean', 'poppins-dmsans', ['Travel collage post', 'ভ্রমণ কোলাজ পোস্ট'], ['travel', 'collage', 'tour', 'english'], 'en', {
    kicker: '4 days', head: "Cox's Bazar diaries", sub: 'Full itinerary on the blog', handle: '@wanderbangla', labels: { photo: 'beach', photo3: 'bangladesh' },
  }),
  ig('ig3-collage-flowers-bn', 's3Collage4', 'blush', 'galada-hind', ['Flower shop collage', 'ফুলের দোকানের কোলাজ'], ['florist', 'flowers', 'collage', 'bangla'], 'bn', {
    kicker: 'আজকের ফুল', head: 'ভালোবাসার তোড়া', sub: 'একই দিনে ডেলিভারি', handle: 'ফুলকথা', labels: { photo: 'flowers' },
  }, 'ig-portrait'),
  ig('ig3-type-quote', 's3TypeStack', 'coral', 'alfa-worksans', ['Bold type motivation post', 'বোল্ড টাইপ অনুপ্রেরণা পোস্ট'], ['motivation', 'typography', 'creator', 'english'], 'en', {
    items: ['Start', 'Before', "You're", 'Ready'], sub: 'Most good work begins messy. Post the draft.', brand: 'Studio Ekhon', handle: '@studioekhon',
  }, 'ig-portrait'),
  ig('ig3-type-bn', 's3TypeStack', 'midnight', 'baloo-hind', ['Bangla bold type post', 'বাংলা বোল্ড টাইপ পোস্ট'], ['typography', 'motivation', 'bangla'], 'bn', {
    items: ['স্বপ্ন', 'দেখুন', 'কাজ', 'করুন'], sub: 'ছোট ছোট পদক্ষেপেই বড় পরিবর্তন আসে।', brand: 'উদ্যোগ ক্লাব', handle: '@udyog',
  }),
  ig('ig3-milestone-10k', 's3Milestone', 'royal', 'montserrat-opensans', ['Followers milestone post', 'ফলোয়ার মাইলস্টোন পোস্ট'], ['milestone', 'thank you', 'followers', 'english'], 'en', {
    kicker: 'Thank you', off: '10K', note: 'followers', head: 'You made this little kitchen famous', sub: 'Giveaway details tomorrow. Turn on notifications.', brand: 'Spice Lane Kitchen',
  }),
  ig('ig3-milestone-bn', 's3Milestone', 'emerald', 'anek-montserrat', ['Anniversary milestone post', 'বর্ষপূর্তির মাইলস্টোন পোস্ট'], ['milestone', 'anniversary', 'shop', 'bangla'], 'bn', {
    kicker: 'ধন্যবাদ', off: '৫', note: 'বছর একসাথে', head: 'আপনাদের ভালোবাসায় পাঁচ বছর', sub: 'বর্ষপূর্তি উপলক্ষে পুরো সপ্তাহ জুড়ে বিশেষ উপহার।', brand: 'নকশি কাঁথা ঘর',
  }, 'ig-portrait'),
  ig('ig3-pol-cafe', 's3Polaroids', 'sunshine', 'fredoka-nunito', ['Cafe moments polaroid post', 'ক্যাফের মুহূর্ত পোলারয়েড'], ['cafe', 'memories', 'polaroid', 'english'], 'en', {
    head: 'Little things we love', sub: 'Tag us in your corner-table photos.', items: ['first sip', 'fresh bake'], labels: { photo: 'coffee', photo2: 'bakery' },
  }),
  ig('ig3-fact-book-bn', 's3FactCard', 'paper', 'tiro-noto', ['Reading fact post', 'বই পড়ার তথ্য পোস্ট'], ['books', 'fact', 'reading', 'bangla'], 'bn', {
    kicker: 'জানেন কি?', stats: [{ v: '২০ মিনিট', l: '' }], head: 'প্রতিদিন পড়লে বছরে প্রায় ১৮টি বই শেষ হয়', sub: 'ঘুমানোর আগে ফোনের বদলে একটি বই হাতে নিন।', note: 'পাঠচক্র লাইব্রেরি', cta: 'বইয়ের তালিকা', icon: 'lucide:book-open',
  }),
  ig('ig3-news-launch', 's3News', 'slate', 'grotesk-plex', ['Product news card', 'পণ্যের সংবাদ কার্ড'], ['news', 'tech', 'launch', 'english'], 'en', {
    brand: 'Byte Daily', date: 'Nov 2026', kicker: 'Launch', head: 'Local startup ships a Bangla keyboard with voice typing', sub: 'Works offline and learns your spelling over time.', web: 'bytedaily.example', note: 'Link in bio', labels: { photo: 'tech' },
  }),
  ig('ig3-webinar-design', 's3Webinar', 'sky', 'jakarta-jakarta', ['Design live session post', 'ডিজাইন লাইভ সেশন'], ['webinar', 'design', 'live', 'english'], 'en', {
    kicker: 'LIVE', head: 'Portfolio review: what gets you hired', sub: 'Bring your portfolio link. We review five live on stream.', name: 'Arif Chowdhury', role: 'Design lead, Pixel Ghat', date: 'Thu, 14 Nov', time: '8 PM', cta: 'Save your spot', labels: { photo: 'workspace' },
  }, 'ig-portrait'),
  ig('ig3-stats-run', 's3Stats', 'lime', 'grotesk-plex', ['Running club stats post', 'রানিং ক্লাবের পরিসংখ্যান'], ['running', 'stats', 'club', 'english'], 'en', {
    kicker: 'Club recap 2026', head: 'Our year in *kilometres*', stats: [{ v: '86%', l: 'members ran every week' }, { v: '64%', l: 'finished a 10K' }, { v: '22%', l: 'ran a half marathon' }], note: 'Based on 340 members', brand: 'Dawn Runners',
  }),
  ig('ig3-hiring-design', 's3Hiring', 'candy', 'poppins-dmsans', ['Design studio hiring post', 'ডিজাইন স্টুডিওর নিয়োগ'], ['hiring', 'design', 'jobs', 'english'], 'en', {
    kicker: "We're hiring", head: 'Come make nice things with us', sub: 'Small team, real clients, flexible hours.', items: ['Brand Designer|Full time', 'Motion Designer|Contract', 'Design Intern|6 months'], cta: 'Send portfolio', email: 'hello@pixelghat.example', icon: 'lucide:pen-tool',
  }),
  ig('ig3-tips-both', 's3TipsList', 'sunshine', 'baloo-fredoka', ['Bilingual study tips', 'দ্বিভাষিক পড়াশোনার টিপস'], ['study', 'tips', 'exam', 'bilingual'], 'both', {
    kicker: 'Exam week', head: 'পরীক্ষার আগের রাতে', items: ['Sleep at least 7 hours', 'সূত্রগুলো একবার চোখ বুলিয়ে নিন', 'Pack your admit card tonight', 'সকালে হালকা নাশতা করুন'], note: 'Share with a friend', brand: 'পড়াশোনা ক্লাব',
  }),
];

export const LI3: Entry[] = [
  li('li3-stats-report', 's3Stats', 'slate', 'jakarta-jakarta', ['Report highlight post', 'রিপোর্ট হাইলাইট পোস্ট'], ['report', 'stats', 'business', 'english'], 'en', {
    kicker: 'State of remote work 2026', head: 'How small teams in Dhaka *actually* work', stats: [{ v: '68%', l: 'work hybrid at least 2 days' }, { v: '47%', l: 'use async updates daily' }, { v: '31%', l: 'have a four-day week trial' }], note: 'Survey of 410 founders', brand: 'Northwind Research',
  }),
  li('li3-stats-ngo-bn', 's3Stats', 'emerald', 'notoserif-hind', ['NGO impact numbers', 'এনজিওর প্রভাবের সংখ্যা'], ['ngo', 'impact', 'report', 'bangla'], 'bn', {
    kicker: 'বার্ষিক প্রতিবেদন', head: 'এক বছরে আমাদের *অগ্রগতি*', stats: [{ v: '৯২%', l: 'শিশু নিয়মিত স্কুলে ফিরেছে' }, { v: '৭৫%', l: 'পরিবারে নিরাপদ পানি' }, { v: '৪০%', l: 'নারী উদ্যোক্তা ঋণ পরিশোধ করেছেন' }], note: '৩টি জেলার তথ্য', brand: 'সবুজ পথ ফাউন্ডেশন',
  }),
  li('li3-hiring-dev', 's3Hiring', 'midnight', 'grotesk-plex', ['Tech hiring post', 'টেক নিয়োগ পোস্ট'], ['hiring', 'tech', 'developer', 'english'], 'en', {
    kicker: 'Open roles', head: 'We are hiring engineers who like *clean code*', sub: 'Remote-friendly, Dhaka office optional.', items: ['Senior Backend Engineer|Go, Postgres', 'Frontend Engineer|TypeScript', 'QA Engineer|Automation'], cta: 'Apply by 30 Nov', email: 'careers@stackhouse.example', icon: 'lucide:code',
  }),
  li('li3-hiring-bn', 's3Hiring', 'ivory', 'hind-poppins', ['Office job post', 'অফিসের চাকরির পোস্ট'], ['hiring', 'jobs', 'office', 'bangla'], 'bn', {
    kicker: 'চাকরির সুযোগ', head: 'আমরা লোক নিচ্ছি', sub: 'চট্টগ্রাম অফিসে নিচের পদগুলোতে আবেদন করুন।', items: ['হিসাবরক্ষক|২-৩ বছর অভিজ্ঞতা', 'সেলস এক্সিকিউটিভ|নতুনরাও', 'অফিস সহকারী|এইচএসসি পাস'], cta: 'আবেদন করুন', email: 'hr@meghnatrade.example', icon: 'lucide:briefcase',
  }),
  li('li3-milestone-team', 's3Milestone', 'ivory', 'dmserif-dmsans', ['Company milestone post', 'কোম্পানির মাইলস্টোন'], ['milestone', 'company', 'growth', 'english'], 'en', {
    kicker: 'Milestone', off: '100', note: 'clients served', head: 'Thank you for trusting a small studio', sub: 'From two people in a shared office to a team of fourteen.', brand: 'Kite Digital',
  }),
  li('li3-tips-cv', 's3TipsList', 'sky', 'poppins-dmsans', ['CV tips post', 'সিভি টিপস পোস্ট'], ['career', 'cv', 'tips', 'english'], 'en', {
    kicker: 'Career advice', head: 'Five fixes that make a CV readable in 10 seconds', items: ['Lead with results, not duties', 'Keep it to one page if under 5 years', 'Use the job title from the ad', 'Cut photos and full address', 'Export to PDF, name it properly'], note: 'Repost to help a friend', brand: 'Hire Ready',
  }),
  li('li3-tips-bn', 's3TipsList', 'forest', 'anek-montserrat', ['Interview tips post', 'ইন্টারভিউ টিপস পোস্ট'], ['career', 'interview', 'tips', 'bangla'], 'bn', {
    kicker: 'ক্যারিয়ার টিপস', head: 'প্রথম ইন্টারভিউতে যা মনে রাখবেন', items: ['কোম্পানি সম্পর্কে ১০ মিনিট পড়ে যান', 'নিজের কাজের ২টি উদাহরণ তৈরি রাখুন', '৫ মিনিট আগে পৌঁছান', 'শেষে একটি প্রশ্ন করুন'], note: 'শেয়ার করে অন্যকে সাহায্য করুন', brand: 'ক্যারিয়ার পাতা',
  }),
  li('li3-webinar-finance', 's3Webinar', 'ivory', 'playfair-lato', ['Panel event post', 'প্যানেল ইভেন্ট পোস্ট'], ['webinar', 'finance', 'event', 'english'], 'en', {
    kicker: 'Online panel', head: 'Raising your first round in 2027', sub: 'Founders and angels on what changed this year.', name: 'Samira Haque', role: 'Partner, Delta Angels', date: 'Tue, 3 Dec', time: '6 PM', cta: 'Register free', labels: { photo: 'city' },
  }),
  li('li3-review-client', 's3Testimonial', 'slate', 'grotesk-plex', ['Client testimonial post', 'ক্লায়েন্ট টেস্টিমোনিয়াল'], ['testimonial', 'client', 'agency', 'english'], 'en', {
    kicker: 'Client feedback', quote: 'They rebuilt our checkout in six weeks and conversions went up by a third. Clear updates every Friday.', author: 'Imran Siddique', role: 'COO, Haat Online', brand: 'Kite Digital',
  }),
  li('li3-fact-bn', 's3FactCard', 'ivory', 'hind-poppins', ['Industry fact post', 'ইন্ডাস্ট্রি তথ্য পোস্ট'], ['fact', 'business', 'industry', 'bangla'], 'bn', {
    kicker: 'জানেন কি?', stats: [{ v: '৮০%', l: '' }], head: 'ক্রেতা কেনার আগে অনলাইনে রিভিউ পড়েন', sub: 'তাই সন্তুষ্ট গ্রাহকদের রিভিউ দিতে অনুরোধ করুন।', note: 'উদাহরণভিত্তিক তথ্য', cta: 'আরও টিপস', icon: 'lucide:trending-up',
  }),
  li('li3-type-launch', 's3TypeStack', 'slate', 'jakarta-jakarta', ['Launch announcement type post', 'লঞ্চ ঘোষণা টাইপ পোস্ট'], ['launch', 'announcement', 'typography', 'english'], 'en', {
    items: ['We', 'Just', 'Launched'], sub: 'Ledgerly helps small shops send invoices and get paid by mobile wallet.', brand: 'Ledgerly', handle: 'ledgerly.example', cta: 'Try it free',
  }),
  li('li3-news-award-bn', 's3News', 'royal', 'notoserif-hind', ['Company news card', 'কোম্পানির সংবাদ কার্ড'], ['news', 'award', 'company', 'bangla'], 'bn', {
    brand: 'কোম্পানি আপডেট', date: 'নভেম্বর ২০২৬', kicker: 'অর্জন', head: 'সেরা উদীয়মান সফটওয়্যার প্রতিষ্ঠানের পুরস্কার পেল স্ট্যাকহাউস', sub: 'এই সম্মান আমাদের পুরো টিম এবং ক্লায়েন্টদের।', web: 'stackhouse.example', note: 'ধন্যবাদ সবাইকে', labels: { photo: 'workspace' },
  }),
];

export const QU3: Entry[] = [
  qu('qu3-serif-tagore-bn', 'q3Serif', 'ivory', 'tiro-noto', ['Tagore quote card', 'রবীন্দ্রনাথের উক্তি কার্ড'], ['quote', 'tagore', 'literature', 'bangla'], 'bn', {
    quote: 'মেঘ দেখে কেউ করিসনে ভয়, আড়ালে তার সূর্য হাসে।', author: 'রবীন্দ্রনাথ ঠাকুর', handle: '@kobitar.pata',
  }),
  qu('qu3-serif-work', 'q3Serif', 'paper', 'cormorant-vibes', ['Serif quote card', 'সেরিফ উক্তি কার্ড'], ['quote', 'motivation', 'serif', 'english'], 'en', {
    quote: 'Do the small thing well today. Tomorrow it will not feel small.', author: 'Studio notebook', handle: '@slowstudio',
  }),
  qu('qu3-serif-story', 'q3Serif', 'blush', 'tiro-cormorant', ['Quote story', 'উক্তির স্টোরি'], ['quote', 'story', 'love', 'bangla'], 'bn', {
    quote: 'যে মানুষটা চুপচাপ পাশে থাকে, তার মূল্যটা একদিন ঠিকই বোঝা যায়।', author: 'অনামিকা', handle: '@mon.kotha',
  }, 'story'),
  qu('qu3-photo-nature', 'q3PhotoHalf', 'forest', 'playfair-lato', ['Nature quote card', 'প্রকৃতি উক্তি কার্ড'], ['quote', 'nature', 'calm', 'english'], 'en', {
    quote: 'Rivers do not hurry, yet they always reach the sea.', author: 'Field journal', handle: '@greenhour', labels: { photo: 'bangladesh' },
  }),
  qu('qu3-photo-bn', 'q3PhotoHalf', 'royal', 'notoserif-hind', ['Photo quote card', 'ছবিসহ উক্তি কার্ড'], ['quote', 'life', 'photo', 'bangla'], 'bn', {
    quote: 'ধীরে চলুন, কিন্তু থামবেন না। পথ নিজেই পথ দেখাবে।', author: 'সংগৃহীত', handle: '@protidiner.kotha', labels: { photo: 'mountain' },
  }),
  qu('qu3-photo-story', 'q3PhotoHalf', 'terracotta', 'dmserif-dmsans', ['Coffee quote story', 'কফি উক্তির স্টোরি'], ['quote', 'coffee', 'story', 'english'], 'en', {
    quote: 'Good ideas arrive somewhere between the first and second cup.', author: 'Corner Cup', handle: '@cornercup', labels: { photo: 'coffee' },
  }, 'story'),
  qu('qu3-frame-lead', 'q3Frame', 'sunshine', 'grotesk-plex', ['Framed leadership quote', 'নেতৃত্বের উক্তি (ফ্রেম)'], ['quote', 'leadership', 'business', 'english'], 'en', {
    kicker: 'Monday note', quote: 'Clear is kind. Say what you need, then listen longer than you talk.', author: 'Team handbook', handle: '@kitedigital',
  }),
  qu('qu3-frame-bn', 'q3Frame', 'mint', 'anek-montserrat', ['Framed Bangla quote', 'ফ্রেমে বাংলা উক্তি'], ['quote', 'motivation', 'bangla'], 'bn', {
    kicker: 'আজকের ভাবনা', quote: 'শুরু করার জন্য নিখুঁত হতে হয় না, কিন্তু নিখুঁত হতে হলে শুরু করতে হয়।', author: 'সংগৃহীত', handle: '@uddipona',
  }),
  qu('qu3-frame-story', 'q3Frame', 'coral', 'poppins-dmsans', ['Framed quote story', 'ফ্রেমে উক্তির স্টোরি'], ['quote', 'story', 'self care', 'english'], 'en', {
    kicker: 'Reminder', quote: 'Rest is part of the work, not a reward for finishing it.', author: 'Notes to self', handle: '@softdays',
  }, 'story'),
  qu('qu3-type-bn', 's3TypeStack', 'ekushey', 'baloo-hind', ['Bold type quote', 'বোল্ড টাইপ উক্তি'], ['quote', 'typography', 'bangla'], 'bn', {
    items: ['হার', 'মানা', 'বারণ'], sub: 'যতবার পড়বেন, ততবার উঠে দাঁড়াবেন।', brand: 'সংগৃহীত', handle: '@sahosh',
  }),
  qu('qu3-serif-both', 'q3Serif', 'lavender', 'notoserif-playfair', ['Bilingual quote card', 'দ্বিভাষিক উক্তি কার্ড'], ['quote', 'bilingual', 'kindness'], 'both', {
    quote: 'Be kind, for everyone you meet is fighting a hard battle.', author: 'সবার প্রতি সদয় হোন', handle: '@dui.bhasha',
  }),
];

export const PC3: Entry[] = [
  pc('pc3-mic-tech', 'p3Mic', 'midnight', 'grotesk-plex', ['Tech podcast cover', 'টেক পডকাস্ট কভার'], ['podcast', 'tech', 'cover', 'english'], 'en', {
    kicker: 'A weekly podcast', head: 'Ship It Friday', sub: 'Builders from Dhaka on products, bugs and bad ideas', note: 'Season 2',
  }),
  pc('pc3-mic-bn', 'p3Mic', 'emerald', 'notoserif-hind', ['Bangla talk podcast cover', 'বাংলা আলাপ পডকাস্ট কভার'], ['podcast', 'talk', 'cover', 'bangla'], 'bn', {
    kicker: 'সাপ্তাহিক পডকাস্ট', head: 'চায়ের কাপে আড্ডা', sub: 'সাহিত্য, শহর আর সময় নিয়ে খোলামেলা কথা', note: 'পর্ব ৩৬', icon: 'lucide:coffee',
  }),
  pc('pc3-mic-health', 'p3Mic', 'mint', 'fredoka-nunito', ['Health podcast cover', 'স্বাস্থ্য পডকাস্ট কভার'], ['podcast', 'health', 'cover', 'english'], 'en', {
    kicker: 'Doctor on call', head: 'The Healthy Hour', sub: 'Plain answers to everyday health questions', note: 'New every Monday', icon: 'lucide:stethoscope',
  }),
  pc('pc3-wave-money', 'p3Wave', 'sunshine', 'anton-roboto', ['Finance podcast cover', 'ফাইন্যান্স পডকাস্ট কভার'], ['podcast', 'finance', 'cover', 'english'], 'en', {
    kicker: 'Podcast', head: 'Taka Talk', sub: 'with Nabila Rahman', note: 'Money, minus the jargon',
  }),
  pc('pc3-wave-bn', 'p3Wave', 'royal', 'galada-hind', ['Story podcast cover', 'গল্পের পডকাস্ট কভার'], ['podcast', 'story', 'audio', 'bangla'], 'bn', {
    kicker: 'অডিও গল্প', head: 'রাতের গল্প', sub: 'কণ্ঠে: সায়মা হোসেন', note: 'প্রতি বৃহস্পতিবার রাতে',
  }),
  pc('pc3-band-music', 'p3PhotoBand', 'dusk', 'bebas-inter', ['Music podcast cover', 'মিউজিক পডকাস্ট কভার'], ['podcast', 'music', 'cover', 'english'], 'en', {
    kicker: 'Podcast', head: 'Side B Sessions', sub: 'Songs that never made the album', note: 'EP 24', labels: { photo: 'music' },
  }),
  pc('pc3-band-travel-bn', 'p3PhotoBand', 'ocean', 'anek-montserrat', ['Travel podcast cover', 'ভ্রমণ পডকাস্ট কভার'], ['podcast', 'travel', 'cover', 'bangla'], 'bn', {
    kicker: 'পডকাস্ট', head: 'পথে পথে', sub: 'দেশের অচেনা জায়গার গল্প', note: 'পর্ব ১২', labels: { photo: 'bangladesh' },
  }),
  pc('pc3-grid-design', 'p3Grid', 'coral', 'grotesk-plex', ['Design podcast cover', 'ডিজাইন পডকাস্ট কভার'], ['podcast', 'design', 'cover', 'english'], 'en', {
    kicker: 'Design podcast', head: 'Grid & Grain', sub: 'Hosted by Tania and Omar', labels: { mark: 'G&G' },
  }),
  pc('pc3-grid-bn', 'p3Grid', 'ocean', 'mina-noto', ['Business podcast cover', 'ব্যবসার পডকাস্ট কভার'], ['podcast', 'business', 'cover', 'bangla'], 'bn', {
    kicker: 'উদ্যোক্তাদের পডকাস্ট', head: 'শূন্য থেকে শুরু', sub: 'উপস্থাপনায় রাশেদ করিম', labels: { mark: 'শূন্য' },
  }),
  pc('pc3-band-both', 'p3PhotoBand', 'forest', 'hind-poppins', ['Bilingual book podcast cover', 'দ্বিভাষিক বইয়ের পডকাস্ট'], ['podcast', 'books', 'bilingual'], 'both', {
    kicker: 'Book club podcast', head: 'পাতা উল্টাই', sub: 'One book, two languages, every fortnight', note: 'EP 08', labels: { photo: 'books' },
  }),
];

const st = def('story');
const pin = def('pinterest-pin');
const yt = def('youtube-thumbnail');
const yb = def('youtube-banner');
const fcv = def('facebook-cover');
const xp = def('x-post');

export const ST3: Entry[] = [
  st('st3-card-cafe', 't3PhotoCard', 'paper', 'dmserif-dmsans', ['Cafe story card', 'ক্যাফের স্টোরি কার্ড'], ['cafe', 'coffee', 'story', 'english'], 'en', {
    kicker: 'New on the menu', head: 'Iced *gur* latte', sub: 'Date-palm jaggery, double shot, cold milk. Only till the end of winter.', place: 'Corner Cup, Dhanmondi', handle: '@cornercup', labels: { photo: 'coffee' },
  }),
  st('st3-card-tour-bn', 't3PhotoCard', 'ocean', 'anek-montserrat', ['Tour package story', 'ট্যুর প্যাকেজ স্টোরি'], ['tour', 'travel', 'story', 'bangla'], 'bn', {
    kicker: 'প্যাকেজ ট্যুর', head: 'কক্সবাজার *৩ দিন ২ রাত*', sub: 'এসি বাস, হোটেল, নাশতা আর গাইড—সব মিলিয়ে জনপ্রতি ৳৮,৯০০।', date: '১৯–২১ ডিসেম্বর', handle: 'ভ্রমণসঙ্গী ট্রাভেলস', labels: { photo: 'beach' },
  }),
  st('st3-card-salon', 't3PhotoCard', 'blush', 'cormorant-vibes', ['Salon booking story', 'স্যালন বুকিং স্টোরি'], ['salon', 'beauty', 'story', 'english'], 'en', {
    kicker: 'Bridal season', head: 'Book your trial look', sub: 'Hair, makeup and draping by our senior artists. Limited weekend slots.', phone: '01700-000318', handle: '@roseandthread', labels: { photo: 'beauty' },
  }, 'whatsapp-status'),
  st('st3-poll-food-bn', 't3Poll', 'coral', 'baloo-hind', ['Food poll story', 'খাবারের পোল স্টোরি'], ['poll', 'food', 'story', 'bangla'], 'bn', {
    kicker: 'ভোট দিন', head: 'আজ রাতে কী খাবেন?', items: ['কাচ্চি বিরিয়ানি', 'তেহারি'], stats: [{ v: '৬৪%', l: '' }, { v: '৩৬%', l: '' }], sub: 'স্টোরিতে রিয়্যাক্ট দিয়ে জানান', labels: { photo: 'food', photo2: 'food' },
  }),
  st('st3-poll-work', 't3Poll', 'royal', 'jakarta-jakarta', ['Work poll story', 'কাজের পোল স্টোরি'], ['poll', 'work', 'story', 'english'], 'en', {
    kicker: 'Quick poll', head: 'Office or home this week?', items: ['Office', 'Home'], stats: [{ v: '41%', l: '' }, { v: '59%', l: '' }], sub: 'Tap to vote. Results Friday.', labels: { photo: 'workspace', photo2: 'interior' },
  }),
  st('st3-date-gig', 't3BigDate', 'dusk', 'bebas-inter', ['Gig night story', 'গানের রাতের স্টোরি'], ['concert', 'music', 'story', 'english'], 'en', {
    kicker: 'Live music', head: 'Monsoon Strings, unplugged', sub: 'Doors open 7 PM. Limited floor seats.', time: '7:30 PM', place: 'Jatra Hall, Banani', cta: 'Tickets in bio', labels: { day: '14', month: 'DEC', week: 'Saturday', photo: 'music' },
  }),
  st('st3-date-seminar-bn', 't3BigDate', 'emerald', 'hind-poppins', ['Seminar story', 'সেমিনারের স্টোরি'], ['seminar', 'event', 'story', 'bangla'], 'bn', {
    kicker: 'ফ্রি সেমিনার', head: 'বিদেশে উচ্চশিক্ষা: শুরু থেকে ভিসা', sub: 'আইইএলটিএস, স্কলারশিপ ও আবেদন প্রক্রিয়া নিয়ে বিস্তারিত।', time: 'বিকাল ৩টা', place: 'ধানমন্ডি ক্যাম্পাস', cta: 'রেজিস্ট্রেশন করুন', labels: { day: '২৮', month: 'নভেম্বর', week: 'শুক্রবার', photo: 'school' },
  }),
  st('st3-steps-tea', 't3Steps', 'forest', 'notoserif-playfair', ['How-to steps story', 'ধাপে ধাপে স্টোরি'], ['how to', 'tea', 'story', 'english'], 'en', {
    kicker: 'How to', head: 'Brew the perfect cup of *green tea*', items: ['Heat water|Stop at 80°C, not boiling', 'Warm the pot|Swirl hot water, pour out', 'Steep 2 minutes|One spoon per cup', 'Pour and rest|Let it cool for a minute'], icons: ['lucide:flame', 'lucide:droplets', 'lucide:timer', 'lucide:coffee'], handle: '@chakotha',
  }),
  st('st3-steps-order-bn', 't3Steps', 'sky', 'hind-poppins', ['How to order story', 'অর্ডার করার নিয়ম স্টোরি'], ['how to', 'order', 'shop', 'bangla'], 'bn', {
    kicker: 'অর্ডারের নিয়ম', head: 'মাত্র ৩ ধাপে অর্ডার করুন', items: ['পণ্য বাছাই করুন|পেজের ছবির কোড লিখে রাখুন', 'ইনবক্সে পাঠান|কোড, ঠিকানা ও ফোন নম্বর', 'ডেলিভারি নিন|২–৩ দিনে, ক্যাশ অন ডেলিভারি'], icons: ['lucide:shopping-bag', 'lucide:send', 'lucide:truck'], handle: 'রঙ বাজার অনলাইন শপ',
  }, 'whatsapp-status'),
  st('st3-promo-watch', 't3Promo', 'midnight', 'grotesk-plex', ['Product promo story', 'পণ্য প্রোমো স্টোরি'], ['gadget', 'promo', 'story', 'english'], 'en', {
    kicker: 'Flash deal', head: 'Smart band, 14-day battery', price: '৳2,990', sub: 'Heart rate, sleep and steps. Bangla notifications supported.', date: 'Ends Sunday', cta: 'Swipe up to shop', labels: { photo: 'tech' },
  }),
  st('st3-promo-sweets-bn', 't3Promo', 'puja', 'galada-hind', ['Sweet shop promo story', 'মিষ্টির দোকানের প্রোমো'], ['sweets', 'promo', 'story', 'bangla'], 'bn', {
    kicker: 'আজকের স্পেশাল', head: 'গরম গরম রসগোল্লা', price: '৳৩২০/কেজি', sub: 'প্রতিদিন বিকেল ৪টায় নতুন ব্যাচ। অর্ডারে হোম ডেলিভারি।', phone: '01700-000227', cta: 'অর্ডার করতে ক্লিক করুন', labels: { photo: 'bakery' },
  }),
  st('st3-promo-plant', 't3Promo', 'mint', 'fredoka-nunito', ['Plant sale story', 'গাছ বিক্রির স্টোরি'], ['plant-shop', 'sale', 'story', 'english'], 'en', {
    kicker: 'Weekend only', head: 'Buy 2 plants, get a pot free', price: 'from ৳350', sub: 'Pick up from the nursery or get same-day delivery in Dhaka.', place: 'Green Corner Nursery', cta: 'Tap to order', labels: { photo: 'plants' },
  }, 'whatsapp-status'),
  st('st3-fade-goodmorning-bn', 't3PhotoFade', 'forest', 'galada-hind', ['Good morning status', 'শুভ সকাল স্ট্যাটাস'], ['good morning', 'greeting', 'status', 'bangla'], 'bn', {
    head: 'শুভ সকাল', sub: 'নতুন দিন, নতুন সম্ভাবনা। হাসিমুখে শুরু হোক আজকের দিনটা।', handle: 'রুমানা', labels: { photo: 'nature' },
  }, 'whatsapp-status'),
  st('st3-fade-weekend', 't3PhotoFade', 'ocean', 'playfair-lato', ['Weekend getaway story', 'উইকেন্ড ট্রিপ স্টোরি'], ['travel', 'weekend', 'story', 'english'], 'en', {
    kicker: 'Out of office', head: 'Gone where the river is wide', sub: 'Back on Monday with photos and stories.', handle: '@nadia.travels', labels: { photo: 'bangladesh' },
  }),
  st('st3-fade-jummah-bn', 't3PhotoFade', 'emerald', 'tiro-noto', ['Jummah Mubarak status', 'জুম্মা মোবারক স্ট্যাটাস'], ['jummah', 'greeting', 'status', 'bangla'], 'bn', {
    head: 'জুম্মা মোবারক', sub: 'আল্লাহ আমাদের সবাইকে হেফাজত করুন এবং পরিবারকে শান্তিতে রাখুন।', handle: 'আমিনুল ও পরিবার', labels: { photo: 'night' },
  }, 'whatsapp-status'),
  st('st3-card-both', 't3PhotoCard', 'sunshine', 'baloo-fredoka', ['Bilingual shop opening story', 'দ্বিভাষিক দোকান উদ্বোধনের স্টোরি'], ['opening', 'shop', 'story', 'bilingual'], 'both', {
    kicker: 'Grand opening', head: 'আমরা এখন খোলা!', sub: 'Fresh bakes, hot tea and a warm welcome. প্রথম দিন সবার জন্য ফ্রি কুকি।', place: 'Mirpur 10, Road 3', handle: '@moyna.bakery', labels: { photo: 'bakery' },
  }),
  st('st3-steps-skin', 't3Steps', 'lavender', 'poppins-dmsans', ['Night routine story', 'রাতের রুটিন স্টোরি'], ['skincare', 'routine', 'story', 'english'], 'en', {
    kicker: 'Night routine', head: 'Four steps, ten minutes', items: ['Cleanse|Gentle, no scrubbing', 'Tone|Pat in with palms', 'Treat|Serum on damp skin', 'Moisturise|Seal it all in'], icons: ['lucide:droplets', 'lucide:sparkles', 'lucide:flask-conical', 'lucide:moon'], handle: '@glowcare.bd',
  }),
];

export const PIN3: Entry[] = [
  pin('pin3-card-recipe', 't3PhotoCard', 'terracotta', 'dmserif-dmsans', ['Recipe pin', 'রেসিপি পিন'], ['recipe', 'food', 'pinterest', 'english'], 'en', {
    kicker: '30-minute dinner', head: 'Lemongrass chicken with *jasmine rice*', sub: 'One pan, six ingredients, big flavour. Full recipe on the blog.', brand: 'spicelane.example', labels: { photo: 'food' },
  }),
  pin('pin3-card-garden-bn', 't3PhotoCard', 'mint', 'notoserif-hind', ['Rooftop garden pin', 'ছাদবাগানের পিন'], ['garden', 'plants', 'pinterest', 'bangla'], 'bn', {
    kicker: 'ছাদবাগান', head: 'টবে টমেটো চাষের *সহজ উপায়*', sub: 'মাটি, সার আর পানি দেওয়ার নিয়ম—নতুনদের জন্য পূর্ণ গাইড।', brand: 'sobujchad.example', labels: { photo: 'plants' },
  }),
  pin('pin3-steps-desk', 't3Steps', 'slate', 'jakarta-jakarta', ['Workspace setup pin', 'ওয়ার্কস্পেস সেটআপ পিন'], ['workspace', 'how to', 'pinterest', 'english'], 'en', {
    kicker: 'Desk setup', head: 'A calmer desk in four steps', items: ['Clear everything|Start from an empty desk', 'Light from the side|Avoid glare on screens', 'Screen at eye level|Stack books if needed', 'One plant|Green helps focus'], icons: ['lucide:eraser', 'lucide:sun', 'lucide:laptop', 'lucide:sprout'], brand: 'deskdiaries.example',
  }),
  pin('pin3-steps-bn', 't3Steps', 'sunshine', 'baloo-hind', ['Saving steps pin', 'টাকা জমানোর ধাপ পিন'], ['saving', 'how to', 'pinterest', 'bangla'], 'bn', {
    kicker: 'সঞ্চয় গাইড', head: 'মাসে ২ হাজার টাকা জমানোর পরিকল্পনা', items: ['বাজেট লিখুন|আয় ও খরচ এক পাতায়', 'আলাদা অ্যাকাউন্ট|সঞ্চয় হাতের নাগালের বাইরে', 'অটো ট্রান্সফার|বেতনের দিনেই', 'মাস শেষে হিসাব|কোথায় বাঁচল দেখুন'], icons: ['lucide:pen-tool', 'lucide:wallet', 'lucide:repeat-2', 'lucide:chart-line'], brand: 'takatalk.example',
  }),
  pin('pin3-collage-wedding', 't3Collage3', 'blush', 'cormorant-vibes', ['Wedding ideas pin', 'বিয়ের আইডিয়া পিন'], ['wedding', 'ideas', 'pinterest', 'english'], 'en', {
    kicker: 'Mood board', head: 'Garden wedding ideas', sub: 'Florals, tables and soft light', web: 'petalandvow.example', labels: { photo: 'wedding', photo2: 'flowers' },
  }),
  pin('pin3-collage-dhaka-bn', 't3Collage3', 'crimson', 'galada-hind', ['Food tour pin', 'ফুড ট্যুর পিন'], ['food', 'travel', 'pinterest', 'bangla'], 'bn', {
    kicker: 'পুরান ঢাকা', head: 'খাবারের অলিগলি', sub: 'একদিনে ১০টি জায়গা', web: 'khaidai.example', labels: { photo: 'food', photo2: 'city' },
  }),
  pin('pin3-collage-interior', 't3Collage3', 'stone', 'playfair-lato', ['Interior ideas pin', 'ইন্টেরিয়র আইডিয়া পিন'], ['interior', 'home', 'pinterest', 'english'], 'en', {
    kicker: 'Small flats', head: 'Make it feel bigger', sub: 'Light, mirrors and fewer things', web: 'roomnotes.example', labels: { photo: 'interior' },
  }),
  pin('pin3-guide-trip', 't3Guide', 'ocean', 'montserrat-opensans', ['Travel list pin', 'ভ্রমণ তালিকা পিন'], ['travel', 'list', 'pinterest', 'english'], 'en', {
    off: '7', kicker: 'Winter list', head: 'quiet places to visit in Bangladesh', items: ['Ratargul swamp forest at sunrise', 'Nilgiri for clouds below you', 'Kuakata for both sunrise and sunset', 'Srimangal tea estates', 'Sajek valley in December'], web: 'wanderbangla.example', labels: { photo: 'bangladesh' },
  }),
  pin('pin3-guide-reading-bn', 't3Guide', 'paper', 'tiro-noto', ['Book list pin', 'বইয়ের তালিকা পিন'], ['books', 'list', 'pinterest', 'bangla'], 'bn', {
    off: '৫', kicker: 'পড়ার তালিকা', head: 'টি বই যা শীতের ছুটিতে পড়বেন', items: ['একটি ক্লাসিক উপন্যাস', 'একটি ভ্রমণকাহিনী', 'একটি আত্মজীবনী', 'একটি কবিতার বই', 'একটি নতুন লেখকের বই'], web: 'pathchokro.example', labels: { photo: 'books' },
  }),
  pin('pin3-guide-fitness', 't3Guide', 'lime', 'oswald-sourcesans', ['Workout list pin', 'ব্যায়ামের তালিকা পিন'], ['fitness', 'list', 'pinterest', 'english'], 'en', {
    off: '6', kicker: 'No equipment', head: 'moves for a 15-minute workout', items: ['Squats, 40 seconds', 'Push-ups, 30 seconds', 'Plank, 45 seconds', 'Lunges, 40 seconds', 'Mountain climbers, 30 seconds'], web: 'ironside.example', labels: { photo: 'fitness' },
  }),
  pin('pin3-date-market', 't3BigDate', 'terracotta', 'alfa-worksans', ['Market event pin', 'মার্কেট ইভেন্ট পিন'], ['market', 'event', 'pinterest', 'english'], 'en', {
    kicker: 'Makers market', head: 'Handmade & home-grown', sub: 'Forty local makers, live music and food stalls.', time: '10 AM – 6 PM', place: 'Old Fort Grounds', cta: 'Save the date', labels: { day: '07', month: 'DEC', week: 'Saturday', photo: 'food' },
  }),
  pin('pin3-fade-quote-bn', 't3PhotoFade', 'dusk', 'galada-hind', ['Inspiration pin', 'অনুপ্রেরণার পিন'], ['quote', 'inspiration', 'pinterest', 'bangla'], 'bn', {
    head: 'সমুদ্রের মতো বিশাল হোক মন', sub: 'যা পারেন না, তা নিয়ে ভাববেন না; যা পারেন, তা মন দিয়ে করুন।', handle: 'মনের কথা', labels: { photo: 'beach' },
  }),
];

export const YT3: Entry[] = [
  yt('yt3-split-cook-bn', 'w3ThumbSplit', 'sunshine', 'baloo-hind', ['Cooking video thumbnail', 'রান্নার ভিডিও থাম্বনেইল'], ['youtube', 'cooking', 'food', 'bangla'], 'bn', {
    kicker: 'নতুন রেসিপি', head: '১৫ মিনিটে *চিকেন ভুনা*', brand: 'রান্নাঘর চ্যানেল', note: 'সহজ', labels: { photo: 'food' },
  }),
  yt('yt3-split-vlog', 'w3ThumbSplit', 'ocean', 'anton-roboto', ['Travel vlog thumbnail', 'ট্রাভেল ভ্লগ থাম্বনেইল'], ['youtube', 'vlog', 'travel', 'english'], 'en', {
    kicker: 'VLOG 32', head: 'I slept on a *river boat*', brand: 'Nadia Travels', labels: { photo: 'bangladesh' },
  }),
  yt('yt3-split-study', 'w3ThumbSplit', 'royal', 'montserrat-opensans', ['Study tips thumbnail', 'পড়াশোনার টিপস থাম্বনেইল'], ['youtube', 'study', 'education', 'english'], 'en', {
    kicker: 'HSC 2027', head: 'Study *smarter*, not longer', brand: 'Exam Coach', note: 'NEW', labels: { photo: 'books' },
  }),
  yt('yt3-num-gadgets', 'w3ThumbNumber', 'midnight', 'bebas-inter', ['Top list thumbnail', 'টপ লিস্ট থাম্বনেইল'], ['youtube', 'tech', 'list', 'english'], 'en', {
    off: '5', kicker: 'Under ৳5,000', head: 'Gadgets worth buying', labels: { photo: 'tech' },
  }),
  yt('yt3-num-places-bn', 'w3ThumbNumber', 'forest', 'anek-montserrat', ['Places list thumbnail', 'জায়গার তালিকা থাম্বনেইল'], ['youtube', 'travel', 'list', 'bangla'], 'bn', {
    off: '৭', kicker: 'শীতের ভ্রমণ', head: 'জায়গা যা না দেখলেই নয়', labels: { photo: 'mountain' },
  }),
  yt('yt3-num-mistakes', 'w3ThumbNumber', 'crimson', 'oswald-sourcesans', ['Mistakes list thumbnail', 'ভুলের তালিকা থাম্বনেইল'], ['youtube', 'freelancer', 'tips', 'english'], 'en', {
    off: '3', kicker: 'Freelancers', head: 'Mistakes that cost me clients', labels: { photo: 'workspace' },
  }),
  yt('yt3-compare-room', 'w3ThumbCompare', 'sunshine', 'anton-roboto', ['Before and after thumbnail', 'আগে-পরে থাম্বনেইল'], ['youtube', 'makeover', 'interior', 'english'], 'en', {
    items: ['BEFORE', 'AFTER'], head: 'Room makeover on a *tiny budget*', labels: { photo: 'interior', photo2: 'interior' },
  }),
  yt('yt3-compare-food-bn', 'w3ThumbCompare', 'coral', 'baloo-hind', ['Food comparison thumbnail', 'খাবারের তুলনা থাম্বনেইল'], ['youtube', 'food', 'review', 'bangla'], 'bn', {
    items: ['৳১৫০', '৳১৫০০'], head: 'সস্তা বনাম *দামি* বিরিয়ানি', labels: { photo: 'food', photo2: 'food' },
  }),
  yt('yt3-compare-city', 'w3ThumbCompare', 'slate', 'grotesk-plex', ['City vs village thumbnail', 'শহর বনাম গ্রাম থাম্বনেইল'], ['youtube', 'vlog', 'life', 'english'], 'en', {
    items: ['DHAKA', 'VILLAGE'], head: 'One week, *two lives*', icon: 'lucide:repeat-2', labels: { photo: 'city', photo2: 'bangladesh' },
  }),
  yt('yt3-window-excel-bn', 'w3ThumbWindow', 'emerald', 'hind-poppins', ['Tutorial thumbnail', 'টিউটোরিয়াল থাম্বনেইল'], ['youtube', 'tutorial', 'computer', 'bangla'], 'bn', {
    kicker: 'পর্ব ০৩', head: 'এক্সেলে হিসাব রাখার সহজ নিয়ম', sub: 'নতুনদের জন্য', labels: { photo: 'workspace' },
  }),
  yt('yt3-window-design', 'w3ThumbWindow', 'candy', 'poppins-dmsans', ['Design tutorial thumbnail', 'ডিজাইন টিউটোরিয়াল থাম্বনেইল'], ['youtube', 'tutorial', 'design', 'english'], 'en', {
    kicker: 'PART 2', head: 'Design a logo in 10 minutes', sub: 'Free tools only', labels: { photo: 'tech' },
  }),
  yt('yt3-window-code', 'w3ThumbWindow', 'midnight', 'grotesk-plex', ['Coding tutorial thumbnail', 'কোডিং টিউটোরিয়াল থাম্বনেইল'], ['youtube', 'tutorial', 'coding', 'english'], 'en', {
    kicker: 'LESSON 1', head: 'Your first website, from zero', sub: 'HTML + CSS', labels: { photo: 'tech' },
  }),
];

export const YB3: Entry[] = [
  yb('yb3-photo-travel', 'yb3Photo', 'ocean', 'montserrat-opensans', ['Travel channel art', 'ট্রাভেল চ্যানেল আর্ট'], ['youtube', 'channel art', 'travel', 'english'], 'en', {
    kicker: 'Slow travel in Bangladesh', head: 'Nadia Travels', items: ['New vlog every Friday', 'Guides & budgets'], labels: { photo: 'bangladesh' },
  }),
  yb('yb3-photo-food-bn', 'yb3Photo', 'terracotta', 'anek-montserrat', ['Cooking channel art', 'রান্নার চ্যানেল আর্ট'], ['youtube', 'channel art', 'cooking', 'bangla'], 'bn', {
    kicker: 'ঘরোয়া রান্নার সহজ রেসিপি', head: 'রান্নাঘর', items: ['প্রতি মঙ্গল ও শুক্রবার', 'নতুন ভিডিও'], labels: { photo: 'food' },
  }),
  yb('yb3-photo-music', 'yb3Photo', 'dusk', 'bebas-inter', ['Music channel art', 'মিউজিক চ্যানেল আর্ট'], ['youtube', 'channel art', 'music', 'english'], 'en', {
    kicker: 'Covers · originals · live sessions', head: 'The Paper Boats', items: ['Sessions every month'], labels: { photo: 'music' },
  }),
  yb('yb3-geo-kids-bn', 'yb3Geo', 'candy', 'baloo-fredoka', ['Kids channel art', 'শিশুদের চ্যানেল আর্ট'], ['youtube', 'channel art', 'kids', 'bangla'], 'bn', {
    head: 'ছড়া ও গল্পের দেশ', sub: 'বাচ্চাদের জন্য বাংলা ছড়া, গল্প আর গান', handle: 'প্রতি শনিবার নতুন পর্ব',
  }),
  yb('yb3-geo-tech', 'yb3Geo', 'midnight', 'grotesk-plex', ['Tech channel art', 'টেক চ্যানেল আর্ট'], ['youtube', 'channel art', 'tech', 'english'], 'en', {
    head: 'Byte Sized', sub: 'Honest gadget reviews in under ten minutes', handle: 'New review every Wednesday', icon: 'lucide:cpu',
  }),
  yb('yb3-geo-edu', 'yb3Geo', 'sunshine', 'jakarta-jakarta', ['Education channel art', 'শিক্ষা চ্যানেল আর্ট'], ['youtube', 'channel art', 'education', 'english'], 'en', {
    head: 'Maths Made Easy', sub: 'Class 6 to 10, one topic at a time', handle: 'Live doubt class every Sunday', icon: 'lucide:graduation-cap',
  }),
  yb('yb3-sched-gaming', 'yb3Schedule', 'lime', 'oswald-sourcesans', ['Streaming schedule channel art', 'স্ট্রিমিং সময়সূচি চ্যানেল আর্ট'], ['youtube', 'channel art', 'schedule', 'english'], 'en', {
    kicker: 'Live streams', head: 'Pixel Bhai Plays', sub: 'Strategy games, chill chat', items: ['MON|9 PM', 'WED|9 PM', 'SAT|3 PM'],
  }),
  yb('yb3-sched-bn', 'yb3Schedule', 'emerald', 'hind-poppins', ['Class schedule channel art', 'ক্লাসের সময়সূচি চ্যানেল আর্ট'], ['youtube', 'channel art', 'education', 'bangla'], 'bn', {
    kicker: 'অনলাইন কোচিং', head: 'ইংরেজি শিখি সহজে', sub: 'স্পোকেন ও গ্রামার', items: ['রবি|রাত ৮টা', 'মঙ্গল|রাত ৮টা', 'বৃহঃ|রাত ৮টা'],
  }),
  yb('yb3-split-fitness', 'yb3Split', 'coral', 'anton-roboto', ['Fitness channel art', 'ফিটনেস চ্যানেল আর্ট'], ['youtube', 'channel art', 'fitness', 'english'], 'en', {
    kicker: 'Home workouts', head: 'Fit at Forty', sub: 'Short routines for busy people', labels: { photo: 'fitness' },
  }),
  yb('yb3-split-garden-bn', 'yb3Split', 'forest', 'notoserif-hind', ['Gardening channel art', 'বাগানের চ্যানেল আর্ট'], ['youtube', 'channel art', 'garden', 'bangla'], 'bn', {
    kicker: 'ছাদবাগান ও চাষাবাদ', head: 'সবুজ ছাদ', sub: 'প্রতি সপ্তাহে নতুন টিপস', labels: { photo: 'plants' },
  }),
];

export const FC3: Entry[] = [
  fcv('fc3-photo-cafe', 'fc3PhotoRight', 'paper', 'dmserif-dmsans', ['Cafe page cover', 'ক্যাফের পেজ কভার'], ['cover', 'cafe', 'coffee', 'english'], 'en', {
    kicker: 'Since 2019', head: 'Coffee, cake and *good company*', place: 'Dhanmondi 27', time: '8 AM – 11 PM', labels: { photo: 'coffee' },
  }),
  fcv('fc3-photo-fashion-bn', 'fc3PhotoRight', 'blush', 'galada-hind', ['Boutique page cover', 'বুটিকের পেজ কভার'], ['cover', 'boutique', 'fashion', 'bangla'], 'bn', {
    kicker: 'হাতে তৈরি পোশাক', head: 'রঙ বুটিক', sub: 'শাড়ি, থ্রি-পিস ও কুর্তি · সারা দেশে ডেলিভারি', phone: '01700-000519', labels: { photo: 'fashion' },
  }),
  fcv('fc3-photo-realty', 'fc3PhotoRight', 'ivory', 'cinzel-garamond', ['Real estate cover', 'রিয়েল এস্টেট কভার'], ['cover', 'real-estate', 'interior', 'english'], 'en', {
    kicker: 'Homes in Dhaka & Chattogram', head: 'Keystone Properties', phone: '01700-000660', web: 'keystone.example', labels: { photo: 'interior' },
  }),
  fcv('fc3-photo-school-bn', 'fc3PhotoRight', 'sky', 'hind-poppins', ['Coaching centre cover', 'কোচিং সেন্টারের কভার'], ['cover', 'coaching', 'school', 'bangla'], 'bn', {
    kicker: 'ভর্তি চলছে', head: 'আলো কোচিং সেন্টার', sub: 'ষষ্ঠ থেকে দ্বাদশ শ্রেণি · ছোট ব্যাচ', phone: '01700-000713', labels: { photo: 'school' },
  }),
  fcv('fc3-event-fest', 'fc3Event', 'dusk', 'bebas-inter', ['Music event cover', 'মিউজিক ইভেন্ট কভার'], ['event cover', 'music', 'festival', 'english'], 'en', {
    kicker: 'Live on the lawn', head: 'Winter Folk Night', sub: 'Five bands, one long evening of baul, folk and fusion.', time: '5 PM – 11 PM', place: 'Lakeview Grounds, Gulshan', cta: 'Interested? Tap going', labels: { day: '20', month: 'DEC', week: 'Friday', photo: 'music' },
  }, 'fb-event'),
  fcv('fc3-event-reunion-bn', 'fc3Event', 'emerald', 'notoserif-hind', ['Reunion event cover', 'পুনর্মিলনী ইভেন্ট কভার'], ['event cover', 'reunion', 'school', 'bangla'], 'bn', {
    kicker: 'প্রাক্তন শিক্ষার্থী পুনর্মিলনী', head: 'আবার দেখা হবে স্কুলের মাঠে', sub: '২০০৫–২০১৫ ব্যাচের সবাইকে আমন্ত্রণ।', time: 'সকাল ১০টা', place: 'নবারুণ উচ্চ বিদ্যালয় মাঠ', cta: 'রেজিস্ট্রেশন চলছে', labels: { day: '১০', month: 'জানুয়ারি', week: 'শুক্রবার', photo: 'school' },
  }, 'fb-event'),
  fcv('fc3-event-market', 'fc3Event', 'terracotta', 'alfa-worksans', ['Market event cover', 'মার্কেট ইভেন্ট কভার'], ['event cover', 'market', 'food', 'english'], 'en', {
    kicker: 'Makers market', head: 'Handmade Weekend', sub: 'Local makers, food stalls and a kids corner.', time: '10 AM – 6 PM', place: 'Old Fort Grounds', cta: 'Free entry', labels: { day: '07', month: 'DEC', week: 'Saturday', photo: 'food' },
  }, 'fb-event'),
  fcv('fc3-event-run', 'fc3Event', 'lime', 'oswald-sourcesans', ['Fun run event cover', 'দৌড় ইভেন্ট কভার'], ['event cover', 'running', 'fitness', 'english'], 'en', {
    kicker: '5K & 10K', head: 'Dawn Run by the Lake', sub: 'Medals for every finisher. Kids 2K at 7 AM.', time: '6:30 AM start', place: 'Hatirjheel East Gate', cta: 'Register by 10 Jan', labels: { day: '17', month: 'JAN', week: 'Saturday', photo: 'fitness' },
  }, 'fb-event'),
  fcv('fc3-centre-ngo-bn', 'fc3Centered', 'forest', 'notoserif-hind', ['NGO page cover', 'এনজিওর পেজ কভার'], ['cover', 'ngo', 'community', 'bangla'], 'bn', {
    kicker: 'সবুজ পথ ফাউন্ডেশন', head: 'প্রতিটি শিশুর জন্য স্কুল', sub: 'শিক্ষা, স্বাস্থ্য ও নিরাপদ পানি নিয়ে ২০১২ সাল থেকে', web: 'sobujpoth.example',
  }),
  fcv('fc3-centre-group', 'fc3Centered', 'royal', 'jakarta-jakarta', ['Community group cover', 'কমিউনিটি গ্রুপ কভার'], ['cover', 'group', 'community', 'english'], 'en', {
    kicker: 'Community group', head: 'Dhaka Designers Circle', sub: 'Share work, find gigs, ask anything. Be kind.', web: 'Members-only · 12K designers',
  }),
  fcv('fc3-centre-mosque-bn', 'fc3Centered', 'emerald', 'tiro-noto', ['Mosque committee cover', 'মসজিদ কমিটির কভার'], ['cover', 'mosque', 'community', 'bangla'], 'bn', {
    kicker: 'বায়তুল আমান জামে মসজিদ', head: 'আসুন, নামাজের দিকে', sub: 'জুম্মার নামাজ দুপুর ১:৩০ · মক্তব প্রতিদিন সকাল ৭টা', place: 'সেক্টর ৭, উত্তরা',
  }),
  fcv('fc3-centre-clinic', 'fc3Centered', 'sky', 'poppins-dmsans', ['Clinic page cover', 'ক্লিনিকের পেজ কভার'], ['cover', 'clinic', 'health', 'english'], 'en', {
    kicker: 'Family health clinic', head: 'Care that listens', sub: 'General medicine · Paediatrics · Dental', phone: '01700-000811', time: 'Open 9 AM – 9 PM',
  }),
  fcv('fc3-strip-bakery', 'fc3Strip', 'coral', 'playfair-lato', ['Bakery page cover', 'বেকারির পেজ কভার'], ['cover', 'bakery', 'food', 'english'], 'en', {
    kicker: 'Baked daily', head: 'Crumb & Co. *Bakery*', sub: 'Breads, cakes and custom orders', phone: '01700-000245', labels: { photo: 'bakery' },
  }),
  fcv('fc3-strip-photo-bn', 'fc3Strip', 'mono', 'anek-montserrat', ['Photographer page cover', 'ফটোগ্রাফারের পেজ কভার'], ['cover', 'photography', 'wedding', 'bangla'], 'bn', {
    kicker: 'ফটোগ্রাফি', head: 'আলোকচিত্র *স্টুডিও*', sub: 'বিয়ে, জন্মদিন ও পণ্যের ছবি', phone: '01700-000932', labels: { photo: 'wedding' },
  }),
  fcv('fc3-strip-travel-both', 'fc3Strip', 'ocean', 'hind-poppins', ['Travel agency cover', 'ট্রাভেল এজেন্সির কভার'], ['cover', 'travel', 'agency', 'bilingual'], 'both', {
    kicker: 'Tours across Bangladesh', head: 'ভ্রমণসঙ্গী ট্রাভেলস', sub: 'Group tours · Hotel booking · Visa help', phone: '01700-000154', labels: { photo: 'beach', photo2: 'mountain', photo3: 'bangladesh' },
  }),
];

export const XP3: Entry[] = [
  xp('xp3-quote-founder', 'w3QuoteWide', 'ivory', 'dmserif-dmsans', ['Quote post for X', 'এক্সের জন্য উক্তি পোস্ট'], ['x', 'quote', 'founder', 'english'], 'en', {
    quote: 'Ship the small version this week. The big version is just a stack of small ones.', author: 'Samira Haque', role: 'Founder, Ledgerly', handle: '@samirabuilds',
  }),
  xp('xp3-quote-bn', 'w3QuoteWide', 'emerald', 'notoserif-hind', ['Bangla quote post for X', 'এক্সের জন্য বাংলা উক্তি'], ['x', 'quote', 'literature', 'bangla'], 'bn', {
    quote: 'যে নদী হারায়ে স্রোত চলিতে না পারে, সহস্র শৈবালদাম বাঁধে আসি তারে।', author: 'রবীন্দ্রনাথ ঠাকুর', role: 'কবিতা থেকে', handle: '@kobitar.pata',
  }),
  xp('xp3-quote-review', 'w3QuoteWide', 'coral', 'poppins-dmsans', ['Customer quote for X', 'এক্সের জন্য গ্রাহকের উক্তি'], ['x', 'review', 'customer', 'english'], 'en', {
    quote: 'Ordered at 10, delivered by lunch, and the packaging was plastic-free. Ten out of ten.', author: 'Rafi Hasan', role: 'Customer since 2023', handle: '@haat.online',
  }),
  xp('xp3-ann-update', 'w3Announce', 'slate', 'grotesk-plex', ['Product update post', 'প্রোডাক্ট আপডেট পোস্ট'], ['x', 'announcement', 'product', 'english'], 'en', {
    kicker: 'Product update', head: 'Dark mode is *finally* here', sub: 'Turn it on in Settings > Display. Your eyes will thank you at 2 AM.', web: 'ledgerly.example/changelog', icon: 'lucide:moon',
  }),
  xp('xp3-ann-notice-bn', 'w3Announce', 'crimson', 'hind-poppins', ['Service notice post', 'সেবা বিজ্ঞপ্তি পোস্ট'], ['x', 'notice', 'service', 'bangla'], 'bn', {
    kicker: 'জরুরি বিজ্ঞপ্তি', head: 'শুক্রবার রাতে সার্ভার রক্ষণাবেক্ষণ', sub: 'রাত ১২টা থেকে ২টা পর্যন্ত অ্যাপ সাময়িক বন্ধ থাকবে। অসুবিধার জন্য দুঃখিত।', web: 'help.paybazar.example', icon: 'lucide:bell',
  }),
  xp('xp3-ann-event', 'w3Announce', 'sunshine', 'jakarta-jakarta', ['Event announcement post', 'ইভেন্ট ঘোষণা পোস্ট'], ['x', 'announcement', 'event', 'english'], 'en', {
    kicker: 'Save the date', head: 'Dhaka Design Meetup #12', sub: 'Talks on type, Bangla UI and accessibility. Free, but seats are limited.', web: 'designcircle.example/meetup', icon: 'lucide:calendar-days',
  }),
  xp('xp3-split-thread', 'w3ThumbSplit', 'paper', 'alfa-worksans', ['Thread cover post', 'থ্রেড কভার পোস্ট'], ['x', 'thread', 'tips', 'english'], 'en', {
    kicker: 'THREAD', head: 'How we got our first *100 customers*', sub: 'Seven lessons, no ads', brand: '@ledgerly', labels: { photo: 'workspace' },
  }),
  xp('xp3-window-bn', 'w3ThumbWindow', 'royal', 'anek-montserrat', ['Feature launch post', 'ফিচার লঞ্চ পোস্ট'], ['x', 'launch', 'app', 'bangla'], 'bn', {
    kicker: 'নতুন ফিচার', head: 'বাংলায় ভয়েস টাইপিং এখন অ্যাপে', sub: 'ইন্টারনেট ছাড়াও কাজ করে', labels: { photo: 'tech' },
  }),
  xp('xp3-news-sq-bn', 's3News', 'flag', 'notoserif-hind', ['Square news post for X', 'এক্সের জন্য স্কয়ার সংবাদ'], ['x', 'news', 'card', 'bangla'], 'bn', {
    brand: 'নগর বার্তা', date: 'নভেম্বর ২০২৬', kicker: 'আপডেট', head: 'মেট্রোরেলে চালু হলো নতুন দুটি স্টেশন', sub: 'সকাল ৭টা থেকে রাত ৯টা পর্যন্ত চলবে ট্রেন।', web: 'nagarbarta.example', note: 'বিস্তারিত লিংকে', labels: { photo: 'city' },
  }, 'x-post-sq'),
  xp('xp3-fact-sq', 's3FactCard', 'midnight', 'grotesk-plex', ['Square fact post for X', 'এক্সের জন্য স্কয়ার তথ্য'], ['x', 'fact', 'tech', 'english'], 'en', {
    kicker: 'Fun fact', stats: [{ v: '3 sec', l: '' }], head: 'is how long people wait before leaving a slow page', sub: 'Compress images and ship less JavaScript.', note: 'Web performance notes', cta: 'Read thread', icon: 'lucide:timer',
  }, 'x-post-sq'),
];

export const SOCIAL3_PACKS: Entry[][] = [FB3, IG3, LI3, QU3, PC3, ST3, PIN3, YT3, YB3, FC3, XP3];
