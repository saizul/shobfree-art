/** WP13-B: roll-up banners, tri-fold brochures, email headers, infographics. All names, numbers and sites are fictional. */
import type { Entry } from '../catalog.ts';
import { def } from './def.ts';

const ru = def('rollup-banner');
const br = def('brochure');
const em = def('email-header');
const ig = def('infographic');

/* ---------------- roll-up banners ---------------- */
export const ROLLUP3: Entry[] = [
  ru('ru3-brand-clinic', 'm3RollupBrand', 'ocean', 'jakarta-jakarta', ['Diagnostic centre roll-up banner', 'ডায়াগনস্টিক সেন্টারের রোল-আপ ব্যানার'], ['rollup', 'clinic', 'health', 'banner'], 'en', {
    brand: 'Seba Diagnostics', icon: 'lucide:stethoscope', kicker: 'Open 7 days', head: 'Accurate tests. Reports in 24 hours.', sub: 'Pathology, imaging and specialist consultations under one roof.', labels: { photo: 'nature' },
    items: ['Blood & urine tests|Home sample collection', 'Digital X-ray & ultrasound|Low-dose equipment', 'ECG & echo|Cardiac screening', 'Doctor consultations|8 specialists daily'], icons: ['lucide:test-tube', 'lucide:scan-line', 'lucide:heart-pulse', 'lucide:user-round'],
    cta: 'Book a test today', phone: '+880 1700 000000', web: 'seba.example',
  }),
  ru('ru3-brand-coaching-bn', 'm3RollupBrand', 'royal', 'hind-poppins', ['Coaching centre roll-up banner', 'কোচিং সেন্টারের রোল-আপ ব্যানার'], ['rollup', 'coaching', 'education', 'bangla'], 'bn', {
    brand: 'আলোকবর্তিকা একাডেমি', icon: 'lucide:graduation-cap', kicker: 'ভর্তি চলছে', head: 'স্বপ্নের বিশ্ববিদ্যালয়ে ভর্তির পূর্ণ প্রস্তুতি', sub: 'অভিজ্ঞ শিক্ষক, সাপ্তাহিক মডেল টেস্ট ও ব্যক্তিগত মেন্টরিং', labels: { photo: 'books' },
    items: ['মেডিকেল ভর্তি প্রস্তুতি|১২০ দিনের কোর্স', 'ইঞ্জিনিয়ারিং প্রস্তুতি|গণিত ও পদার্থে বিশেষ যত্ন', 'বিশ্ববিদ্যালয় ক-ইউনিট|প্রশ্নব্যাংক সমাধান', 'অনলাইন লাইভ ক্লাস|রেকর্ড ভিডিওসহ'], icons: ['lucide:microscope', 'lucide:calculator', 'lucide:book-open', 'lucide:monitor-play'],
    cta: 'আজই আসন নিশ্চিত করুন', phone: '০১৭০০-০০০০০০', web: 'alokbortika.example',
  }),
  ru('ru3-brand-cafe', 'm3RollupBrand', 'terracotta', 'dmserif-dmsans', ['Cafe opening roll-up banner', 'ক্যাফে উদ্বোধনের রোল-আপ ব্যানার'], ['rollup', 'cafe', 'coffee', 'opening'], 'en', {
    brand: 'Brew Lane', icon: 'lucide:coffee', kicker: 'Now open', head: 'Slow coffee for busy days', sub: 'Single-origin beans, fresh bakes and a quiet corner to work.', labels: { photo: 'coffee' },
    items: ['Specialty espresso|Roasted weekly', 'Fresh bakes|Out of the oven by 8 AM', 'Free Wi-Fi|Laptop-friendly tables'], icons: ['lucide:coffee', 'lucide:croissant', 'lucide:wifi'],
    cta: 'First coffee on us — scan to claim', phone: '+880 1700 000000', web: 'brewlane.example',
  }),
  ru('ru3-bold-bank', 'm3RollupBold', 'midnight', 'grotesk-plex', ['Fintech roll-up banner', 'ফিনটেক রোল-আপ ব্যানার'], ['rollup', 'finance', 'app', 'expo'], 'en', {
    brand: 'Taka Pay', head: 'Pay. Save. Grow.', sub: 'One app for bills, savings goals and instant transfers — built for small shops.', stats: [{ v: '2M+', l: 'monthly transactions' }, { v: '0৳', l: 'account opening fee' }, { v: '24/7', l: 'live support in Bangla' }],
    cta: 'Download the app', phone: 'Hotline 16000', web: 'takapay.example',
  }),
  ru('ru3-bold-gym-bn', 'm3RollupBold', 'lime', 'anton-roboto', ['Gym roll-up banner', 'জিমের রোল-আপ ব্যানার'], ['rollup', 'gym', 'fitness', 'bangla'], 'bn', {
    brand: 'আয়রন ইয়ার্ড জিম', head: 'আজ থেকেই শুরু হোক', sub: 'আধুনিক যন্ত্রপাতি, সার্টিফায়েড ট্রেইনার আর মহিলাদের জন্য আলাদা সময়', stats: [{ v: '৫০+', l: 'আধুনিক মেশিন' }, { v: '১২', l: 'সার্টিফায়েড ট্রেইনার' }, { v: '৬টা', l: 'সকাল থেকে রাত ১১টা' }],
    cta: 'ফ্রি ট্রায়াল নিন', phone: '০১৭০০-০০০০০০', web: 'ironyard.example', place: 'সেক্টর ৭, উত্তরা',
  }),
  ru('ru3-bold-ngo', 'm3RollupBold', 'sunshine', 'montserrat-opensans', ['NGO campaign roll-up banner', 'এনজিও ক্যাম্পেইন রোল-আপ ব্যানার'], ['rollup', 'ngo', 'charity', 'campaign'], 'en', {
    brand: 'Shishu Alo Foundation', head: 'Every child in school', sub: 'Learning centres, free meals and safe spaces for children in Dhaka’s informal settlements.', stats: [{ v: '1,200', l: 'children learning today' }, { v: '14', l: 'community centres' }, { v: '৳500', l: 'keeps a child in class for a month' }],
    cta: 'Sponsor a child', phone: '+880 1700 000000', web: 'shishualo.example',
  }),
  ru('ru3-photo-travel', 'm3RollupPhoto', 'sky', 'poppins-dmsans', ['Travel agency roll-up banner', 'ট্রাভেল এজেন্সির রোল-আপ ব্যানার'], ['rollup', 'travel', 'tour', 'expo'], 'en', {
    brand: 'Blue Horizon Tours', icon: 'lucide:plane', kicker: 'Travel fair special', head: 'Explore Bangladesh, the easy way', sub: 'Guided trips with hotels, transport and meals included.', labels: { photo: 'bangladesh' },
    items: ['Sylhet tea gardens — 3 days from ৳8,500', 'Sundarbans boat safari — 3 days from ৳12,000', 'Cox’s Bazar & Saint Martin — 4 days from ৳14,500', 'Custom family and corporate tours'],
    cta: 'Scan for packages', phone: '+880 1700 000000', web: 'bluehorizon.example',
  }),
  ru('ru3-photo-realestate-bn', 'm3RollupPhoto', 'ivory', 'notoserif-hind', ['Real estate roll-up banner', 'আবাসন প্রকল্পের রোল-আপ ব্যানার'], ['rollup', 'real-estate', 'apartment', 'bangla'], 'bn', {
    brand: 'নীড় প্রপার্টিজ', icon: 'lucide:building', kicker: 'হস্তান্তর ২০২৭', head: 'লেকের পাশে আপনার নতুন ঠিকানা', sub: '১,৩৫০–১,৮০০ বর্গফুটের অ্যাপার্টমেন্ট, সহজ কিস্তিতে', labels: { photo: 'interior' },
    items: ['রাজউক অনুমোদিত নকশা', 'জেনারেটর, লিফট ও ২৪ ঘণ্টা নিরাপত্তা', 'ছাদে বাগান ও শিশুদের খেলার জায়গা', 'ব্যাংক লোনের ব্যবস্থা'],
    cta: 'সাইট ভিজিট বুক করুন', phone: '০১৭০০-০০০০০০', web: 'nirproperties.example',
  }),
  ru('ru3-event-techconf', 'm3RollupEvent', 'dusk', 'grotesk-plex', ['Tech conference roll-up banner', 'টেক কনফারেন্সের রোল-আপ ব্যানার'], ['rollup', 'conference', 'tech', 'event'], 'en', {
    brand: 'Dhaka Dev Summit', date: '24|JAN 2027', head: 'Build for the next billion', sub: 'A day of talks and workshops for developers, designers and founders.', labels: { agenda: 'Agenda' },
    items: ['09:30|Opening keynote', '10:30|Bangla-first product design', '12:00|Payments and fintech APIs', '14:00|Workshops: AI, web, mobile', '16:30|Startup pitch final'], place: 'International Convention Hall, Dhaka', time: '9 AM – 6 PM', web: 'devsummit.example',
  }),
  ru('ru3-event-fair-bn', 'm3RollupEvent', 'forest', 'baloo-hind', ['Trade fair roll-up banner', 'বাণিজ্য মেলার রোল-আপ ব্যানার'], ['rollup', 'fair', 'sme', 'bangla'], 'bn', {
    brand: 'এসএমই উদ্যোক্তা ফোরাম', date: '১৫|ফেব্রুয়ারি', head: 'নারী উদ্যোক্তা পণ্য মেলা', sub: 'দেশি হস্তশিল্প, পোশাক ও খাবারের ১২০টি স্টল', labels: { agenda: 'অনুষ্ঠানসূচি' },
    items: ['সকাল ১০টা|মেলার উদ্বোধন', 'দুপুর ১২টা|ই-কমার্স কর্মশালা', 'বিকাল ৩টা|সফল উদ্যোক্তাদের গল্প', 'সন্ধ্যা ৬টা|সাংস্কৃতিক সন্ধ্যা'], place: 'জেলা শিল্পকলা একাডেমি মাঠ, রাজশাহী', time: 'সকাল ১০টা – রাত ৯টা', web: 'smeforum.example',
  }),
];

/* ---------------- tri-fold brochures ---------------- */
export const BROCHURE3: Entry[] = [
  br('br3-photo-hotel', 'm3BroPhoto', 'ocean', 'playfair-lato', ['Resort tri-fold brochure', 'রিসোর্টের ট্রাই-ফোল্ড ব্রোশিওর'], ['brochure', 'resort', 'travel', 'hotel'], 'en', {
    brand: 'Mayurpankhi Resort', head: 'Slow days by the water', sub: 'A green retreat two hours from Dhaka', icon: 'lucide:tree-palm', labels: { photo: 'nature', photo2: 'beach', about: 'Welcome', why: 'Why guests return', services: 'Stay & experiences', contact: 'Plan your stay' },
    body: 'Mayurpankhi sits on twelve acres of orchards and ponds. Our 28 cottages are built from local brick and bamboo, with verandas that open onto the water.\n\nWe grow most of our own vegetables and cook simple, generous Bangladeshi meals.',
    quote: 'We came for one night and stayed for three. The children still talk about the boat ride.', author: 'Farzana R., guest from Dhaka',
    note: 'Quiet rooms, honest food and staff who remember your name.', stats: [{ v: '28', l: 'lake-view cottages' }, { v: '12', l: 'acres of orchards' }, { v: '4.8', l: 'average guest rating' }],
    items: ['Lake cottages|Private veranda, king bed, rain shower', 'Family villas|Two bedrooms and a kitchenette', 'Country boat rides|Sunset trips on the canal', 'Village kitchen|Cook with our chefs over a clay oven', 'Day packages|Lunch, pool and games for groups', 'Corporate retreats|Hall for 80 with projector'],
    icons: ['lucide:bed-double', 'lucide:house', 'lucide:sailboat', 'lucide:chef-hat', 'lucide:sun', 'lucide:presentation'], cta: 'Book direct and save 10%', phone: '+880 1700 000000', email: 'stay@mayurpankhi.example', web: 'mayurpankhi.example', place: 'Kaliakair, Gazipur',
  }),
  br('br3-photo-school-bn', 'm3BroPhoto', 'sky', 'hind-poppins', ['School admission brochure', 'স্কুল ভর্তির ব্রোশিওর'], ['brochure', 'school', 'admission', 'bangla'], 'bn', {
    brand: 'গ্রিন মেডো স্কুল', head: 'আনন্দে শেখা, আত্মবিশ্বাসে বেড়ে ওঠা', sub: 'প্লে গ্রুপ থেকে অষ্টম শ্রেণি · ভর্তি চলছে ২০২৭', icon: 'lucide:school', labels: { photo: 'school', photo2: 'books', about: 'আমাদের কথা', why: 'কেন আমরা', services: 'আমাদের সুবিধা', contact: 'যোগাযোগ' },
    body: '২০০৬ সাল থেকে আমরা শিশুদের জন্য নিরাপদ ও আনন্দময় শেখার পরিবেশ তৈরি করছি। প্রতিটি ক্লাসে সর্বোচ্চ ২৫ জন শিক্ষার্থী, যাতে শিক্ষক প্রত্যেককে আলাদা করে সময় দিতে পারেন।',
    quote: 'আমার মেয়ে এখন নিজে থেকেই বই পড়তে চায় — এটাই সবচেয়ে বড় পরিবর্তন।', author: 'একজন অভিভাবক, উত্তরা',
    note: 'বাংলা ও ইংরেজি দুই ভার্সন, অভিজ্ঞ শিক্ষক আর সক্রিয় অভিভাবক যোগাযোগ।', stats: [{ v: '২৫', l: 'জন সর্বোচ্চ প্রতি ক্লাসে' }, { v: '৪০+', l: 'অভিজ্ঞ শিক্ষক' }, { v: '৯৮%', l: 'অভিভাবকের সন্তুষ্টি' }],
    items: ['বিজ্ঞান ও কম্পিউটার ল্যাব|হাতে-কলমে শেখা', 'খেলাধুলা ও সংস্কৃতি|প্রতিদিন কার্যক্রম পিরিয়ড', 'নিরাপদ পরিবহন|জিপিএস-যুক্ত স্কুল বাস', 'লাইব্রেরি|৫,০০০+ বাংলা ও ইংরেজি বই', 'স্বাস্থ্যসেবা|স্কুলে নার্স ও প্রাথমিক চিকিৎসা', 'ডে-কেয়ার|বিকাল ৫টা পর্যন্ত'],
    icons: ['lucide:microscope', 'lucide:volleyball', 'lucide:bus', 'lucide:library', 'lucide:heart-pulse', 'lucide:baby'], cta: 'ভর্তি ফরম বিতরণ চলছে', phone: '০১৭০০-০০০০০০', email: 'admission@greenmeadow.example', web: 'greenmeadow.example', place: 'সেক্টর ১১, উত্তরা, ঢাকা',
  }),
  br('br3-photo-restaurant', 'm3BroPhoto', 'crimson', 'cormorant-vibes', ['Restaurant catering brochure', 'রেস্তোরাঁর ক্যাটারিং ব্রোশিওর'], ['brochure', 'restaurant', 'catering', 'food'], 'en', {
    brand: 'Dostorkhan', head: 'Feasts for every occasion', sub: 'Catering for weddings, aqiqah and office events', icon: 'lucide:chef-hat', labels: { photo: 'food', about: 'Our kitchen', why: 'Why Dostorkhan', services: 'Catering packages', contact: 'Order & enquiries' },
    body: 'Three generations of cooks from Old Dhaka run our kitchen. We still slow-cook kacchi in sealed handi pots over wood fire, the way our grandparents did.',
    quote: 'Five hundred guests and not one complaint — only requests for the recipe.', author: 'Tanvir A., wedding host',
    note: 'Fresh ingredients bought the same morning, hygienic kitchens, trained serving staff.', stats: [{ v: '35', l: 'years of family recipes' }, { v: '900+', l: 'events catered' }, { v: '50', l: 'guests minimum order' }],
    items: ['Wedding feasts|Kacchi, roast, kebab and firni', 'Aqiqah & milad|Packages from ৳400 per guest', 'Office lunches|Daily boxes for teams', 'Iftar boxes|Seasonal menus in Ramadan', 'Live stations|Fuchka, kebab and tea counters', 'Mezbani|Chattogram-style beef and dal'],
    icons: ['lucide:heart', 'lucide:moon-star', 'lucide:briefcase', 'lucide:package', 'lucide:flame', 'lucide:soup'], cta: 'Free tasting for bookings over 300 guests', phone: '+880 1700 000000', email: 'events@dostorkhan.example', web: 'dostorkhan.example', place: 'Lalbagh Road, Dhaka',
  }),
  br('br3-photo-agro-bn', 'm3BroPhoto', 'forest', 'notoserif-hind', ['Organic farm brochure', 'অর্গানিক খামারের ব্রোশিওর'], ['brochure', 'farm', 'organic', 'bangla'], 'bn', {
    brand: 'সবুজ মাঠ অর্গানিক', head: 'মাঠ থেকে সরাসরি আপনার রান্নাঘরে', sub: 'বিষমুক্ত শাকসবজি, দেশি মুরগি ও খাঁটি মধু', icon: 'lucide:sprout', labels: { photo: 'bangladesh', photo2: 'plants', about: 'আমাদের খামার', why: 'কেন আমাদের পণ্য', services: 'আমাদের পণ্য', contact: 'অর্ডার করুন' },
    body: 'টাঙ্গাইলের ১৮ বিঘা জমিতে আমরা রাসায়নিক সার ও কীটনাশক ছাড়া চাষ করি। প্রতিটি সবজি তোলা হয় ডেলিভারির আগের দিন।',
    quote: 'সবজির আসল স্বাদ অনেক দিন পর পেলাম।', author: 'রোকসানা বেগম, ধানমন্ডি',
    note: 'জৈব সার, দেশি বীজ আর স্বচ্ছ উৎপাদন প্রক্রিয়া — খামারে আপনার আমন্ত্রণ সবসময়।', stats: [{ v: '১৮', l: 'বিঘা জৈব খামার' }, { v: '৩০+', l: 'মৌসুমি সবজি' }, { v: '২৪ঘ', l: 'মাঠ থেকে ডেলিভারি' }],
    items: ['সাপ্তাহিক সবজি বাক্স|৫ কেজি মৌসুমি সবজি', 'দেশি মুরগি ও ডিম|খোলা মাঠে পালিত', 'খাঁটি সরিষার মধু|নিজস্ব মৌ-খামার', 'ঘানি ভাঙা সরিষার তেল|কাঠের ঘানিতে তৈরি', 'চিনিগুঁড়া চাল|নিজেদের জমির', 'খামার ভ্রমণ|পরিবার নিয়ে একদিন'],
    icons: ['lucide:carrot', 'lucide:egg', 'lucide:droplet', 'lucide:milk', 'lucide:wheat', 'lucide:tractor'], cta: 'প্রথম অর্ডারে ফ্রি ডেলিভারি', phone: '০১৭০০-০০০০০০', email: 'order@sobujmath.example', web: 'sobujmath.example', place: 'মধুপুর, টাঙ্গাইল',
  }),
  br('br3-blocks-agency', 'm3BroBlocks', 'coral', 'montserrat-opensans', ['Marketing agency brochure', 'মার্কেটিং এজেন্সির ব্রোশিওর'], ['brochure', 'agency', 'marketing', 'business'], 'en', {
    brand: 'Brightside Media', head: 'Brands people talk about', sub: 'Strategy, content and ads for growing businesses', icon: 'lucide:megaphone', labels: { photo: 'workspace', about: 'Who we are', why: 'Results', services: 'What we do', contact: 'Let’s talk' },
    body: 'We are a team of 18 strategists, writers, designers and media buyers in Chattogram. We work with founders who want honest advice and steady, measurable growth.',
    quote: 'Our online orders doubled in one Eid season.', author: 'Tahmina S., Nakshi Bazar',
    note: 'Clear monthly reports, no long contracts, one dedicated account lead.', stats: [{ v: '120+', l: 'brands served' }, { v: '3.4x', l: 'average return on ad spend' }, { v: '18', l: 'in-house specialists' }],
    items: ['Brand strategy|Positioning, naming and voice', 'Social media|Bangla-first content calendars', 'Performance ads|Facebook, Google and YouTube', 'Video production|Reels, product films and interviews', 'Websites|Fast sites that sell', 'Analytics|Dashboards you can understand'],
    icons: ['lucide:compass', 'lucide:message-circle', 'lucide:target', 'lucide:clapperboard', 'lucide:monitor', 'lucide:chart-column'], cta: 'Book a free strategy call', phone: '+880 1700 000000', email: 'hello@brightside.example', web: 'brightside.example', place: 'Agrabad C/A, Chattogram',
  }),
  br('br3-blocks-clinic-bn', 'm3BroBlocks', 'mint', 'anek-montserrat', ['Dental clinic brochure', 'ডেন্টাল ক্লিনিকের ব্রোশিওর'], ['brochure', 'dental', 'clinic', 'bangla'], 'bn', {
    brand: 'হাসিমুখ ডেন্টাল কেয়ার', head: 'নিশ্চিন্ত হাসির জন্য যত্নশীল চিকিৎসা', sub: 'আধুনিক যন্ত্রপাতি ও ব্যথামুক্ত চিকিৎসা', icon: 'lucide:sparkles', labels: { photo: 'interior', about: 'আমাদের সম্পর্কে', why: 'কেন আমরা', services: 'আমাদের সেবা', contact: 'অ্যাপয়েন্টমেন্ট' },
    body: 'অভিজ্ঞ ডেন্টাল সার্জনদের তত্ত্বাবধানে আমরা শিশু থেকে বয়স্ক সবার দাঁতের পূর্ণাঙ্গ চিকিৎসা দিই। প্রতিটি যন্ত্র অটোক্লেভে জীবাণুমুক্ত করা হয়।',
    quote: 'রুট ক্যানেল নিয়ে ভয় ছিল, কিন্তু একটুও ব্যথা পাইনি।', author: 'মাহমুদুল হাসান, রোগী',
    note: 'স্বচ্ছ খরচ, চিকিৎসার আগে লিখিত পরিকল্পনা ও কিস্তিতে পরিশোধের সুবিধা।', stats: [{ v: '১৫', l: 'বছরের অভিজ্ঞতা' }, { v: '২০ হাজার+', l: 'সন্তুষ্ট রোগী' }, { v: '৬', l: 'ডেন্টাল সার্জন' }],
    items: ['স্কেলিং ও পলিশিং|দাঁতের দাগ ও পাথর দূর', 'রুট ক্যানেল|এক সিটিংয়ে চিকিৎসা', 'দাঁত সোজা করা|ব্রেস ও অ্যালাইনার', 'ইমপ্ল্যান্ট|স্থায়ী কৃত্রিম দাঁত', 'শিশু দন্তচিকিৎসা|ভয়হীন পরিবেশে', 'দাঁত সাদা করা|এক ঘণ্টায় উজ্জ্বল হাসি'],
    icons: ['lucide:sparkles', 'lucide:shield-check', 'lucide:align-center-horizontal', 'lucide:wrench', 'lucide:baby', 'lucide:sun'], cta: 'ফ্রি চেক-আপ: প্রতি শুক্রবার', phone: '০১৭০০-০০০০০০', email: 'care@hashimukh.example', web: 'hashimukh.example', place: 'সাত মসজিদ রোড, ধানমন্ডি',
  }),
  br('br3-blocks-kids', 'm3BroBlocks', 'sunshine', 'fredoka-nunito', ['Kids activity centre brochure', 'শিশুদের অ্যাক্টিভিটি সেন্টারের ব্রোশিওর'], ['brochure', 'kids', 'activities', 'education'], 'en', {
    brand: 'Little Explorers Club', head: 'Where curious kids play and grow', sub: 'After-school clubs for ages 4 to 12', icon: 'lucide:rocket', labels: { photo: 'kids', about: 'Hello, parents!', why: 'Why kids love us', services: 'Our clubs', contact: 'Visit us' },
    body: 'Little Explorers is a bright, safe space where children learn by making, moving and asking questions. Small groups, caring mentors and no homework stress.',
    quote: 'My son asks every day if it is club day yet.', author: 'Nadia K., parent',
    note: 'CCTV-monitored rooms, trained mentors and healthy snacks included.', stats: [{ v: '8', l: 'children per mentor' }, { v: '6', l: 'weekly clubs' }, { v: '4–12', l: 'years of age' }],
    items: ['Robotics & coding|Build and program small robots', 'Art & craft|Paint, clay and recycled art', 'Bangla storytelling|Read, act and write', 'Little scientists|Safe experiments every week', 'Chess club|Think ahead, play fair', 'Swimming|Certified coaches, shallow pool'],
    icons: ['lucide:bot', 'lucide:palette', 'lucide:book-open', 'lucide:flask-conical', 'lucide:crown', 'lucide:waves-horizontal'], cta: 'Free trial class this Saturday', phone: '+880 1700 000000', email: 'hello@littleexplorers.example', web: 'littleexplorers.example', place: 'Road 27, Dhanmondi, Dhaka',
  }),
  br('br3-blocks-solar-bn', 'm3BroBlocks', 'ocean', 'baloo-hind', ['Solar energy company brochure', 'সোলার কোম্পানির ব্রোশিওর'], ['brochure', 'solar', 'energy', 'bangla'], 'bn', {
    brand: 'সূর্যালোক এনার্জি', head: 'বিদ্যুৎ বিল কমান, সূর্যের আলোয়', sub: 'বাড়ি, দোকান ও কারখানার জন্য সোলার সমাধান', icon: 'lucide:sun', labels: { photo: 'nature', about: 'আমাদের কথা', why: 'আমাদের অর্জন', services: 'আমাদের সমাধান', contact: 'ফ্রি সাইট সার্ভে' },
    body: '২০১২ সাল থেকে আমরা সারা দেশে সোলার সিস্টেম স্থাপন করছি। প্রতিটি প্রকল্পে মানসম্মত প্যানেল, লিখিত ওয়ারেন্টি আর স্থানীয় সার্ভিস টিম নিশ্চিত করি।',
    quote: 'ছাদে সোলার বসানোর পর কারখানার বিদ্যুৎ খরচ প্রায় অর্ধেক।', author: 'কারখানা মালিক, গাজীপুর',
    note: 'নেট মিটারিং সহায়তা, সহজ কিস্তি ও ২৫ বছরের প্যানেল ওয়ারেন্টি।', stats: [{ v: '৩,২০০+', l: 'স্থাপিত সিস্টেম' }, { v: '৪০%', l: 'গড় বিল সাশ্রয়' }, { v: '২৫ বছর', l: 'প্যানেল ওয়ারেন্টি' }],
    items: ['রুফটপ সোলার|বাসা ও অফিসের ছাদে', 'সোলার সেচ পাম্প|কৃষকের জন্য', 'কারখানার সোলার|নেট মিটারিংসহ', 'আইপিএস ও ব্যাটারি|লোডশেডিংয়ে নিশ্চিন্ত', 'রক্ষণাবেক্ষণ|বছরে ২ বার ফ্রি সার্ভিস', 'কিস্তি সুবিধা|১২–৩৬ মাস'],
    icons: ['lucide:house', 'lucide:droplets', 'lucide:factory', 'lucide:battery-charging', 'lucide:wrench', 'lucide:wallet'], cta: 'আজই ফ্রি সার্ভে বুক করুন', phone: '০১৭০০-০০০০০০', email: 'info@surjalok.example', web: 'surjalok.example', place: 'মিরপুর রোড, ঢাকা',
  }),
  br('br3-minimal-law', 'm3BroMinimal', 'royal', 'cinzel-garamond', ['Law firm brochure', 'ল ফার্মের ব্রোশিওর'], ['brochure', 'law', 'legal', 'firm'], 'en', {
    brand: 'Jahan & Associates', kicker: 'Advocates since 2004', head: 'Clear advice. Firm representation.', sub: 'Corporate, property and family law', icon: 'lucide:scale', labels: { photo: 'books', about: 'The chamber', why: 'Our record', services: 'Practice areas', contact: 'Consultations' },
    body: 'Jahan & Associates is a Dhaka chamber of nine advocates practising before the High Court and the district courts. We explain every option in plain language before we act.',
    quote: 'They resolved a property dispute our family had carried for twenty years.', author: 'Client, Narayanganj',
    note: 'Fixed-fee first consultations and written cost estimates for every matter.', stats: [{ v: '20+', l: 'years in practice' }, { v: '1,500', l: 'cases handled' }, { v: '9', l: 'advocates' }],
    items: ['Company law|Formation, compliance, contracts', 'Property & land|Title checks, registration, disputes', 'Family law|Divorce, custody, inheritance', 'Banking & finance|Loan recovery and securities', 'Employment|Policies and labour disputes', 'Arbitration|Faster commercial resolutions'],
    icons: ['lucide:building', 'lucide:land-plot', 'lucide:users', 'lucide:landmark', 'lucide:briefcase', 'lucide:handshake'], cta: 'Book a consultation', phone: '+880 1700 000000', email: 'chamber@jahanlaw.example', web: 'jahanlaw.example', place: 'Paltan Tower, Purana Paltan, Dhaka',
  }),
  br('br3-minimal-architect', 'm3BroMinimal', 'slate', 'grotesk-plex', ['Architecture studio brochure', 'আর্কিটেকচার স্টুডিওর ব্রোশিওর'], ['brochure', 'architecture', 'interior', 'studio'], 'en', {
    brand: 'Line & Light Studio', kicker: 'Architecture · Interiors', head: 'Spaces that breathe', sub: 'Homes and workplaces designed around light and air', labels: { photo: 'interior', about: 'Studio', why: 'In numbers', services: 'Services', contact: 'Visit the studio' },
    body: 'We design calm, climate-aware buildings for Bangladesh: deep verandas, cross ventilation, local brick and honest materials that age well.',
    quote: 'Our house stays cool in April without the AC on all day.', author: 'Homeowner, Bashundhara',
    note: 'Every project starts with listening: to the site, the sun and the people who will live there.', stats: [{ v: '64', l: 'completed projects' }, { v: '11', l: 'design awards' }, { v: '30%', l: 'less cooling energy on average' }],
    items: ['Residential design|Houses and apartment buildings', 'Interior design|Furniture, lighting and finishes', 'Renovation|Give older homes a second life', 'Workplaces|Offices people enjoy', 'Landscape|Courtyards and roof gardens', 'Site supervision|From drawings to keys'],
    icons: ['lucide:house', 'lucide:lamp', 'lucide:hammer', 'lucide:building', 'lucide:trees', 'lucide:hard-hat'], cta: 'Studio visits by appointment', phone: '+880 1700 000000', email: 'hello@linelight.example', web: 'linelight.example', place: 'Road 8, Gulshan 1, Dhaka',
  }),
  br('br3-minimal-tea-bn', 'm3BroMinimal', 'paper', 'tiro-noto', ['Tea estate brochure', 'চা বাগানের ব্রোশিওর'], ['brochure', 'tea', 'estate', 'bangla'], 'bn', {
    brand: 'মেঘছায়া টি এস্টেট', kicker: 'শ্রীমঙ্গল · স্থাপিত ১৯২৮', head: 'এক কাপ চায়ে পাহাড়ের গল্প', sub: 'হাতে তোলা পাতা, ধীরে প্রক্রিয়াজাত চা', labels: { photo: 'tea', about: 'বাগানের কথা', why: 'আমাদের চা', services: 'আমাদের সংগ্রহ', contact: 'অর্ডার ও ভ্রমণ' },
    body: 'শ্রীমঙ্গলের টিলায় প্রায় একশো বছরের পুরোনো এই বাগানে আজও চা-পাতা তোলা হয় হাতে। আমাদের শ্রমিক পরিবারগুলোর শিক্ষা ও স্বাস্থ্যে বিক্রির একটি অংশ ব্যয় হয়।',
    quote: 'এমন সুগন্ধি চা আগে কখনো খাইনি।', author: 'একজন ক্রেতা, ঢাকা',
    note: 'প্রতিটি প্যাকেটে তোলার তারিখ ও বাগানের সেকশন লেখা থাকে।', stats: [{ v: '৩২০', l: 'একর বাগান' }, { v: '৯৮', l: 'বছরের ঐতিহ্য' }, { v: '৬', l: 'ধরনের বিশেষ চা' }],
    items: ['প্রিমিয়াম সিটিসি|কড়া লিকার, দুধ চায়ের জন্য', 'অর্থোডক্স কালো চা|ফুলেল সুগন্ধ', 'গ্রিন টি|হালকা ও সতেজ', 'হোয়াইট টি|শুধু কুঁড়ি থেকে', 'উপহার বাক্স|৪ ধরনের চায়ের সেট', 'বাগান ভ্রমণ|চা তোলা ও কারখানা দেখা'],
    icons: ['lucide:coffee', 'lucide:leaf', 'lucide:sprout', 'lucide:flower', 'lucide:gift', 'lucide:map'], cta: 'অনলাইনে অর্ডার করুন', phone: '০১৭০০-০০০০০০', email: 'tea@meghchhaya.example', web: 'meghchhaya.example', place: 'ভানুগাছ রোড, শ্রীমঙ্গল',
  }),
  br('br3-minimal-wedding', 'm3BroMinimal', 'blush', 'tiro-cormorant', ['Wedding venue brochure', 'বিয়ের ভেন্যুর ব্রোশিওর'], ['brochure', 'wedding', 'venue', 'events'], 'en', {
    brand: 'The Rose Court', kicker: 'Weddings & receptions', head: 'Your day, beautifully hosted', sub: 'Hall and garden for up to 800 guests', labels: { photo: 'wedding', about: 'The venue', why: 'At a glance', services: 'Packages & services', contact: 'Arrange a visit' },
    body: 'The Rose Court combines a chandeliered hall with an open garden lit by fairy lights. Our planners handle décor, catering and timing.',
    quote: 'Everything ran on time, and the garden photos are our favourites.', author: 'Sumaiya & Tanvir',
    note: 'One dedicated coordinator from your first visit to the last guest’s departure.', stats: [{ v: '800', l: 'guests capacity' }, { v: '2', l: 'halls and a garden' }, { v: '120', l: 'car parking' }],
    items: ['Holud night|Marigold stage and dhol', 'Wedding reception|Hall, décor and lighting', 'Walima & dinner|Catered buffet service', 'Bridal suite|Private room to get ready', 'Photography corner|Floral wall and swing', 'Valet parking|For 120 cars'],
    icons: ['lucide:flower-2', 'lucide:heart', 'lucide:utensils', 'lucide:sparkles', 'lucide:camera', 'lucide:car'], cta: 'Dates for winter 2027 are filling fast', phone: '+880 1700 000000', email: 'events@rosecourt.example', web: 'rosecourt.example', place: 'Bashundhara R/A, Dhaka',
  }),
  br('br3-diagonal-it', 'm3BroDiagonal', 'midnight', 'grotesk-plex', ['IT company brochure', 'আইটি কোম্পানির ব্রোশিওর'], ['brochure', 'it', 'software', 'tech'], 'en', {
    brand: 'Kodelab Technologies', kicker: 'Software for small business', head: 'Run your business from one screen', sub: 'Billing, stock and accounts made simple', icon: 'lucide:code-xml', labels: { photo: 'tech', about: 'About Kodelab', why: 'Trusted by', services: 'Our products', contact: 'Request a demo' },
    body: 'Kodelab builds affordable software for pharmacies, shops and distributors. Our tools work offline, speak Bangla and are supported by a local team you can call.',
    quote: 'Month-end used to take three days. Now it takes an hour.', author: 'Arif C., Chowdhury Pharma',
    note: 'Local support in seven divisions and free training for your staff.', stats: [{ v: '850+', l: 'businesses using Kodelab' }, { v: '99.9%', l: 'cloud uptime' }, { v: '7', l: 'support hubs' }],
    items: ['Kodelab POS|Fast billing with barcode', 'Stock manager|Expiry and low-stock alerts', 'Accounts|Ledgers, VAT and reports', 'Mobile app|Sales on your phone', 'E-commerce|Online shop in a week', 'Custom software|Built for your workflow'],
    icons: ['lucide:scan-barcode', 'lucide:boxes', 'lucide:calculator', 'lucide:smartphone', 'lucide:shopping-cart', 'lucide:code-xml'], cta: 'Free 30-day trial', phone: '+880 1700 000000', email: 'sales@kodelab.example', web: 'kodelab.example', place: 'Software Technology Park, Jashore',
  }),
  br('br3-diagonal-gym-bn', 'm3BroDiagonal', 'lime', 'anton-roboto', ['Fitness centre brochure', 'ফিটনেস সেন্টারের ব্রোশিওর'], ['brochure', 'gym', 'fitness', 'bangla'], 'bn', {
    brand: 'আয়রন ইয়ার্ড জিম', kicker: 'ফিট থাকুন, ভালো থাকুন', head: 'আপনার সেরা রূপের শুরু এখানে', sub: 'জিম, ইয়োগা ও কার্ডিও এক ছাদের নিচে', icon: 'lucide:dumbbell', labels: { photo: 'fitness', about: 'আমাদের জিম', why: 'সংখ্যায় আমরা', services: 'আমাদের প্রোগ্রাম', contact: 'যোগাযোগ' },
    body: '৮,০০০ বর্গফুটের আধুনিক জিমে আছে নতুন মেশিন, আলাদা মহিলা সেকশন আর সার্টিফায়েড ট্রেইনার। প্রত্যেক সদস্যের জন্য তৈরি হয় ব্যক্তিগত পরিকল্পনা।',
    quote: 'ছয় মাসে ১২ কেজি কমেছে, আত্মবিশ্বাস বেড়েছে অনেক।', author: 'রাকিব হাসান, সদস্য',
    note: 'বডি কম্পোজিশন অ্যানালাইসিস ফ্রি, প্রতি মাসে অগ্রগতির রিপোর্ট।', stats: [{ v: '৫০+', l: 'আধুনিক মেশিন' }, { v: '১২', l: 'সার্টিফায়েড ট্রেইনার' }, { v: '১,৮০০', l: 'সক্রিয় সদস্য' }],
    items: ['ওজন কমানো|১২ সপ্তাহের প্রোগ্রাম', 'মাসল গেইন|পুষ্টি পরিকল্পনাসহ', 'ইয়োগা ও মেডিটেশন|সকাল ও সন্ধ্যা', 'পার্সোনাল ট্রেনিং|একজন ট্রেইনার আপনার জন্য', 'মহিলা সেকশন|আলাদা সময় ও ট্রেইনার', 'স্টিম ও সাউনা|ব্যায়ামের পর রিল্যাক্স'],
    icons: ['lucide:scale', 'lucide:biceps-flexed', 'lucide:flower', 'lucide:user-check', 'lucide:users', 'lucide:thermometer'], cta: '৭ দিনের ফ্রি ট্রায়াল', phone: '০১৭০০-০০০০০০', email: 'join@ironyard.example', web: 'ironyard.example', place: 'সেক্টর ৭, উত্তরা',
  }),
  br('br3-diagonal-travel', 'm3BroDiagonal', 'sky', 'montserrat-opensans', ['Tour package brochure (Bangla + English)', 'ট্যুর প্যাকেজ ব্রোশিওর (বাংলা + ইংরেজি)'], ['brochure', 'travel', 'tour', 'bilingual'], 'both', {
    brand: 'Blue Horizon Tours', kicker: 'Discover Bangladesh · বাংলাদেশ ঘুরে দেখুন', head: 'Seven trips you will never forget', sub: 'পাহাড়, সমুদ্র আর বনের পথে · Guided tours since 2011', icon: 'lucide:plane', labels: { photo: 'travel', about: 'About us · আমাদের কথা', why: 'In numbers', services: 'Popular tours · জনপ্রিয় ট্যুর', contact: 'Book now · বুকিং' },
    body: 'We plan safe, comfortable trips with trusted hotels, licensed guides and transport. আমাদের প্রতিটি ট্যুরে থাকে অভিজ্ঞ গাইড ও জরুরি সহায়তা।',
    quote: 'Best Sundarbans trip — the guide knew every bird.', author: 'Rumana H., traveller',
    note: 'Small groups, transparent prices and 24-hour support on every trip.', stats: [{ v: '14k+', l: 'happy travellers' }, { v: '35', l: 'destinations' }, { v: '4.9', l: 'review score' }],
    items: ['Sundarbans safari|3 days on a launch', 'Sylhet & Sreemangal|Tea gardens and Ratargul', 'Bandarban hills|Nilgiri and Boga Lake', 'Saint Martin|Coral island escape', 'Kuakata|Sunrise and sunset beach', 'Corporate tours|Team retreats made easy'],
    icons: ['lucide:ship', 'lucide:leaf', 'lucide:mountain', 'lucide:tree-palm', 'lucide:sunrise', 'lucide:users'], cta: 'Early bird: 10% off till 31 Dec', phone: '+880 1700 000000', email: 'trips@bluehorizon.example', web: 'bluehorizon.example', place: 'Panthapath, Dhaka',
  }),
];

/* ---------------- email headers ---------------- */
export const EMAIL3: Entry[] = [
  em('em3-news-weekly', 'm3EmailNews', 'paper', 'dmserif-dmsans', ['Weekly newsletter header', 'সাপ্তাহিক নিউজলেটার হেডার'], ['email header', 'newsletter', 'weekly'], 'en', {
    brand: 'The Friday Ledger', kicker: 'Issue 42', head: 'Small business news, in five minutes', sub: 'Every Friday morning · read online at ledger.example', icon: 'lucide:newspaper',
  }),
  em('em3-news-school-bn', 'm3EmailNews', 'sky', 'hind-poppins', ['School newsletter header', 'স্কুল নিউজলেটার হেডার'], ['email header', 'newsletter', 'school', 'bangla'], 'bn', {
    brand: 'গ্রিন মেডো স্কুল', kicker: 'নভেম্বর ২০২৬', head: 'অভিভাবকদের জন্য মাসিক বার্তা', sub: 'পরীক্ষার সময়সূচি, ছুটির তালিকা ও নতুন ক্লাব', icon: 'lucide:school',
  }),
  em('em3-news-tech', 'm3EmailNews', 'midnight', 'grotesk-plex', ['Product update email header', 'প্রোডাক্ট আপডেট ইমেইল হেডার'], ['email header', 'product update', 'tech', 'saas'], 'en', {
    brand: 'Kodelab', kicker: 'Release 4.2', head: 'What’s new in Kodelab POS', sub: 'Faster billing, Bangla receipts and offline sync', icon: 'lucide:rocket',
  }),
  em('em3-promo-fashion-bn', 'm3EmailPromo', 'crimson', 'anek-montserrat', ['Fashion sale email header', 'ফ্যাশন সেলের ইমেইল হেডার'], ['email header', 'sale', 'fashion', 'bangla'], 'bn', {
    brand: 'রঙবেরঙ ফ্যাশন', off: '৪০% ছাড়', head: 'শীতের নতুন কালেকশনে', cta: 'কোড: WINTER40', date: 'শুধু এই সপ্তাহে', labels: { photo: 'fashion' },
  }),
  em('em3-promo-coffee', 'm3EmailPromo', 'terracotta', 'poppins-dmsans', ['Coffee shop promo email header', 'কফি শপের প্রোমো ইমেইল হেডার'], ['email header', 'promo', 'coffee', 'cafe'], 'en', {
    brand: 'Brew Lane', off: '2 for 1', head: 'Cold brew Thursdays', cta: 'Show this email', date: 'Every Thursday in December', labels: { photo: 'coffee' },
  }),
  em('em3-promo-books', 'm3EmailPromo', 'forest', 'playfair-lato', ['Bookshop promo email header', 'বইয়ের দোকানের প্রোমো ইমেইল হেডার'], ['email header', 'books', 'promo', 'sale'], 'en', {
    brand: 'Patabahar Books', off: '25% OFF', head: 'Book fair preview sale', cta: 'Code: READ25', date: 'Ends 31 January', labels: { photo: 'books' },
  }),
  em('em3-welcome-shop', 'm3EmailWelcome', 'lavender', 'fredoka-nunito', ['Welcome email header', 'ওয়েলকাম ইমেইল হেডার'], ['email header', 'welcome', 'onboarding', 'shop'], 'en', {
    kicker: 'Nakshi Bazar', head: 'Welcome to the family!', sub: 'Here is ৳200 off your first handmade order.', icons: ['lucide:gift', 'lucide:heart', 'lucide:shopping-bag', 'lucide:star', 'lucide:sparkles'],
  }),
  em('em3-welcome-course-bn', 'm3EmailWelcome', 'mint', 'baloo-hind', ['Course welcome email header', 'কোর্সে স্বাগতম ইমেইল হেডার'], ['email header', 'welcome', 'course', 'bangla'], 'bn', {
    kicker: 'শিখি ডটকম', head: 'কোর্সে আপনাকে স্বাগতম!', sub: 'প্রথম ক্লাস শুরু হবে শনিবার রাত ৮টায়', icons: ['lucide:graduation-cap', 'lucide:book-open', 'lucide:laptop', 'lucide:lightbulb', 'lucide:star'],
  }),
  em('em3-event-webinar', 'm3EmailEvent', 'ocean', 'jakarta-jakarta', ['Webinar invitation email header', 'ওয়েবিনার আমন্ত্রণ ইমেইল হেডার'], ['email header', 'webinar', 'event', 'invitation'], 'en', {
    date: '18|DECEMBER', kicker: 'Free webinar', head: 'Selling online with Facebook Shops', time: '8:00 PM (Dhaka)', place: 'Live on Zoom',
  }),
  em('em3-event-mela-bn', 'm3EmailEvent', 'puja', 'galada-hind', ['Fair invitation email header', 'মেলার আমন্ত্রণ ইমেইল হেডার'], ['email header', 'fair', 'event', 'bangla'], 'bn', {
    date: '১৪|এপ্রিল', kicker: 'আপনি আমন্ত্রিত', head: 'বৈশাখী কারুশিল্প মেলা', time: 'সকাল ১০টা', place: 'শিল্পকলা একাডেমি, ঢাকা',
  }),
];

/* ---------------- infographics ---------------- */
export const INFO3: Entry[] = [
  ig('ig3-steps-bkash-bn', 'm3InfoSteps', 'crimson', 'hind-poppins', ['How to start an online shop (infographic)', 'অনলাইন শপ শুরুর ধাপ (ইনফোগ্রাফিক)'], ['infographic', 'e-commerce', 'steps', 'bangla'], 'bn', {
    kicker: 'নতুন উদ্যোক্তাদের জন্য', head: '৬ ধাপে শুরু করুন আপনার অনলাইন শপ', sub: 'ফেসবুক পেজ থেকে প্রথম ডেলিভারি পর্যন্ত',
    items: ['পণ্য ও ক্রেতা ঠিক করুন|কী বিক্রি করবেন আর কারা কিনবে তা পরিষ্কার করুন', 'পেজ ও ব্র্যান্ড তৈরি|নাম, লোগো আর পরিষ্কার পণ্যের ছবি', 'দাম ও খরচ হিসাব|পণ্য, প্যাকেজিং ও ডেলিভারি খরচ যোগ করুন', 'পেমেন্ট ব্যবস্থা|ক্যাশ অন ডেলিভারি ও মোবাইল ব্যাংকিং', 'কুরিয়ার চুক্তি|এলাকাভিত্তিক চার্জ জেনে নিন', 'প্রচার ও রিভিউ|নিয়মিত পোস্ট আর সন্তুষ্ট ক্রেতার মতামত'],
    icons: ['lucide:target', 'lucide:store', 'lucide:calculator', 'lucide:wallet', 'lucide:truck', 'lucide:megaphone'], note: 'তথ্যসূত্র: উদ্যোক্তা সহায়িকা ২০২৬', brand: 'udyokta.example',
  }),
  ig('ig3-steps-hiring', 'm3InfoSteps', 'slate', 'jakarta-jakarta', ['Hiring process infographic', 'নিয়োগ প্রক্রিয়ার ইনফোগ্রাফিক'], ['infographic', 'hiring', 'hr', 'process'], 'en', {
    kicker: 'Careers at Kodelab', head: 'Our hiring process, step by step', sub: 'From application to first day in about three weeks.',
    items: ['Apply online|Send your CV and a short note about a project you are proud of', 'Phone chat|A 20-minute call with our recruiter', 'Skills task|A small take-home task, paid for senior roles', 'Team interview|Meet the people you will work with', 'Offer|Clear salary, benefits and start date in writing', 'Onboarding|A buddy, a laptop and a two-week plan'],
    icons: ['lucide:send', 'lucide:phone', 'lucide:code-xml', 'lucide:users', 'lucide:file-check', 'lucide:party-popper'], note: 'Questions? careers@kodelab.example', brand: 'kodelab.example',
  }),
  ig('ig3-steps-dengue-bn', 'm3InfoSteps', 'mint', 'anek-montserrat', ['Dengue prevention infographic', 'ডেঙ্গু প্রতিরোধ ইনফোগ্রাফিক'], ['infographic', 'health', 'dengue', 'bangla'], 'bn', {
    kicker: 'জনস্বার্থে প্রচারিত', head: 'ডেঙ্গু থেকে বাঁচতে যা করবেন', sub: 'এডিস মশা জন্মায় জমে থাকা পরিষ্কার পানিতে',
    items: ['জমা পানি ফেলে দিন|ফুলের টব, টায়ার ও ডাবের খোসায় পানি জমতে দেবেন না', 'পানির পাত্র ঢেকে রাখুন|ড্রাম ও বালতি সবসময় ঢাকনা দিয়ে রাখুন', 'দিনেও মশারি|শিশু ও বয়স্কদের দিনে ঘুমানোর সময় মশারি দিন', 'লম্বা হাতার পোশাক|সকাল ও সন্ধ্যায় শরীর ঢেকে রাখুন', 'জ্বর হলে পরীক্ষা|প্রথম দিনেই এনএস১ পরীক্ষা করান', 'প্রচুর তরল খাবার|ডাক্তারের পরামর্শ ছাড়া ব্যথানাশক নয়'],
    icons: ['lucide:droplets', 'lucide:package', 'lucide:bed', 'lucide:shirt', 'lucide:thermometer', 'lucide:glass-water'], note: 'জরুরি স্বাস্থ্য বাতায়ন: ১৬২৬৩', brand: 'সুস্থ পাড়া উদ্যোগ',
  }),
  ig('ig3-stats-internet', 'm3InfoStats', 'midnight', 'grotesk-plex', ['Online shopping survey infographic', 'অনলাইন শপিং জরিপের ইনফোগ্রাফিক'], ['infographic', 'survey', 'statistics', 'e-commerce'], 'en', {
    kicker: 'Survey 2026 · 2,400 respondents', head: 'How Dhaka shops online', sub: 'Illustrative results from our reader survey.',
    stats: [{ v: '72%', l: 'shop online at least once a month' }, { v: '৳1,850', l: 'average order value' }, { v: '61%', l: 'pay cash on delivery' }, { v: '3 days', l: 'longest delivery they accept' }],
    labels: { bars: 'What people buy most', donut: 'Cash on delivery|61;Mobile banking|28;Card|8;Other|3' }, items: ['Clothing and shoes|64%', 'Groceries|48%', 'Electronics|35%', 'Beauty and care|31%', 'Books|18%'],
    note: 'Source: The Friday Ledger reader survey (sample data)', brand: 'ledger.example',
  }),
  ig('ig3-stats-farm-bn', 'm3InfoStats', 'forest', 'notoserif-hind', ['Farm yield infographic', 'ফসল উৎপাদনের ইনফোগ্রাফিক'], ['infographic', 'agriculture', 'statistics', 'bangla'], 'bn', {
    kicker: 'সমবায় বার্ষিক প্রতিবেদন', head: 'এক নজরে আমাদের খামার ২০২৬', sub: 'সবুজ মাঠ কৃষক সমবায়ের উৎপাদন ও আয় (নমুনা তথ্য)',
    stats: [{ v: '৪২০', l: 'সদস্য কৃষক' }, { v: '১,২০০', l: 'বিঘা জমি' }, { v: '৩৮%', l: 'আয় বৃদ্ধি' }, { v: '৯', l: 'গ্রামে কার্যক্রম' }],
    labels: { bars: 'ফসলভিত্তিক উৎপাদন (টন)', donut: 'ধান|৪৫;সবজি|৩০;মাছ|১৫;অন্যান্য|১০' }, items: ['ধান|৮৬০', 'আলু|৪২০', 'সবজি|৩১০', 'সরিষা|১২০', 'মাছ|৯০'],
    note: 'তথ্যসূত্র: সমবায়ের হিসাব বিভাগ (নমুনা)', brand: 'sobujmath.example',
  }),
  ig('ig3-stats-ngo', 'm3InfoStats', 'sunshine', 'montserrat-opensans', ['NGO annual impact infographic', 'এনজিওর বার্ষিক প্রভাব ইনফোগ্রাফিক'], ['infographic', 'ngo', 'impact', 'annual report'], 'en', {
    kicker: 'Annual impact 2026', head: 'What your support did this year', sub: 'Shishu Alo Foundation — sample figures for illustration.',
    stats: [{ v: '1,200', l: 'children in our centres' }, { v: '96%', l: 'stayed in school' }, { v: '2.1L', l: 'meals served' }, { v: '340', l: 'volunteers' }],
    labels: { bars: 'Where each ৳100 goes', donut: 'Education|58;Meals|24;Health|11;Admin|7' }, items: ['Teachers and materials|58', 'Daily meals|24', 'Health checks|11', 'Running costs|7'],
    note: 'Audited accounts available on request', brand: 'shishualo.example',
  }),
  ig('ig3-compare-loan', 'm3InfoCompare', 'ocean', 'poppins-dmsans', ['Rent vs buy comparison infographic', 'ভাড়া বনাম কেনা তুলনা ইনফোগ্রাফিক'], ['infographic', 'comparison', 'real-estate', 'finance'], 'en', {
    kicker: 'Home guide', head: 'Rent or buy a flat in Dhaka?', sub: 'A simple side-by-side to start the conversation.', labels: { a: 'Rent', b: 'Buy' }, icons: ['lucide:key-round', 'lucide:house'],
    items: ['Upfront cost|2–3 months’ advance|20–30% down payment', 'Monthly cost|Rent rises yearly|Fixed EMI for 15–20 years', 'Flexibility|Move any time|Hard to move quickly', 'Repairs|Landlord’s job|Your responsibility', 'Long-term value|Nothing at the end|You own an asset', 'Best for|New jobs, young families|Settled families'],
    quote: 'Buy when you plan to stay at least seven years and the EMI is under 35% of income.', note: 'General guidance only, not financial advice', brand: 'nirproperties.example',
  }),
  ig('ig3-compare-study-bn', 'm3InfoCompare', 'lavender', 'baloo-hind', ['Online vs classroom learning infographic', 'অনলাইন বনাম ক্লাসরুম শিক্ষা ইনফোগ্রাফিক'], ['infographic', 'comparison', 'education', 'bangla'], 'bn', {
    kicker: 'অভিভাবক নির্দেশিকা', head: 'অনলাইন ক্লাস নাকি ক্লাসরুম?', sub: 'সন্তানের জন্য কোনটা ভালো — পাশাপাশি তুলনা', labels: { a: 'অনলাইন', b: 'ক্লাসরুম' }, icons: ['lucide:laptop', 'lucide:school'],
    items: ['খরচ|তুলনামূলক কম|যাতায়াতসহ বেশি', 'সময়|নিজের সুবিধামতো|নির্দিষ্ট রুটিন', 'মনোযোগ|নিজের নিয়ন্ত্রণ লাগে|শিক্ষকের সরাসরি তদারকি', 'বন্ধুত্ব|সীমিত|সহপাঠীদের সাথে মেলামেশা', 'রেকর্ড ক্লাস|বারবার দেখা যায়|সাধারণত থাকে না', 'উপযুক্ত|বড় ও স্বনির্ভর শিক্ষার্থী|ছোট শিশু'],
    quote: 'দুটো মিলিয়ে নিলেই সবচেয়ে ভালো: স্কুলে নিয়মিত ক্লাস, বাসায় অনলাইনে রিভিশন।', note: 'আলোকবর্তিকা একাডেমি', brand: 'alokbortika.example',
  }),
  ig('ig3-compare-ev', 'm3InfoCompare', 'lime', 'oswald-sourcesans', ['Petrol vs electric bike infographic', 'পেট্রোল বনাম ইলেকট্রিক বাইক ইনফোগ্রাফিক'], ['infographic', 'comparison', 'transport', 'energy'], 'en', {
    kicker: 'Commuter guide', head: 'Petrol bike vs electric bike', sub: 'Running costs for 40 km a day (sample figures).', labels: { a: 'Petrol', b: 'Electric' }, icons: ['lucide:fuel', 'lucide:battery-charging'],
    items: ['Fuel per month|about ৳4,800|about ৳900 power', 'Servicing|Oil every 2,000 km|Very little', 'Range|300+ km per tank|60–90 km per charge', 'Top speed|90+ km/h|45–60 km/h', 'Noise & fumes|Yes|Silent, zero exhaust', 'Purchase price|৳1.4–2L|৳1.1–1.8L'],
    quote: 'For daily city trips under 60 km, electric saves about ৳45,000 a year.', note: 'Sample figures for illustration', brand: 'greenride.example',
  }),
  ig('ig3-tips-cyber', 'm3InfoTips', 'midnight', 'jakarta-jakarta', ['Online safety tips infographic', 'অনলাইন নিরাপত্তা টিপস ইনফোগ্রাফিক'], ['infographic', 'tips', 'security', 'online'], 'en', {
    kicker: 'Stay safe online', head: '7 habits that stop most scams', icon: 'lucide:shield-check', sub: 'Share this with your family — especially parents and grandparents.',
    items: ['Never share OTP codes|No bank or wallet agent will ever ask for them', 'Use a password manager|One strong, unique password per account', 'Turn on two-step login|For email, Facebook and banking apps', 'Check links before tapping|Look for spelling tricks in web addresses', 'Update your phone|Security fixes arrive with updates', 'Lock your SIM|Ask your operator about a SIM PIN', 'Pause before paying|Scammers create urgency — slow down'],
    icons: ['lucide:message-square-lock', 'lucide:key-round', 'lucide:smartphone', 'lucide:link', 'lucide:refresh-cw', 'lucide:lock', 'lucide:hand'], labels: { tags: 'OTP;Passwords;2FA;Phishing' },
  }),
  ig('ig3-tips-money-bn', 'm3InfoTips', 'mint', 'hind-poppins', ['Saving money tips infographic', 'সঞ্চয়ের টিপস ইনফোগ্রাফিক'], ['infographic', 'tips', 'finance', 'bangla'], 'bn', {
    kicker: 'মাসের শেষে টানাটানি?', head: 'সঞ্চয়ের ৬টি সহজ অভ্যাস', icon: 'lucide:piggy-bank', sub: 'ছোট ছোট পরিবর্তনেই বছরে বড় সঞ্চয়',
    items: ['বেতন পেয়েই সঞ্চয়|আয়ের অন্তত ১০% আগে আলাদা করুন', 'খরচ লিখে রাখুন|এক মাস লিখলেই বোঝা যায় টাকা কোথায় যায়', 'জরুরি তহবিল|৩ মাসের খরচের সমান টাকা আলাদা রাখুন', 'বাজারের তালিকা|তালিকা ছাড়া বাজারে গেলে খরচ বাড়ে', 'অপ্রয়োজনীয় সাবস্ক্রিপশন বাদ|যা ব্যবহার করেন না তা বন্ধ করুন', 'ডিপিএস বা সঞ্চয়পত্র|নিয়মিত ছোট বিনিয়োগ'],
    icons: ['lucide:wallet', 'lucide:notebook-pen', 'lucide:shield', 'lucide:list-checks', 'lucide:circle-x', 'lucide:landmark'], labels: { tags: 'সঞ্চয়;বাজেট;জরুরি তহবিল;বিনিয়োগ' },
  }),
  ig('ig3-tips-heat', 'm3InfoTips', 'coral', 'baloo-fredoka', ['Heatwave tips infographic (Bangla + English)', 'তাপপ্রবাহ সতর্কতা ইনফোগ্রাফিক (বাংলা + ইংরেজি)'], ['infographic', 'tips', 'health', 'bilingual'], 'both', {
    kicker: 'Heatwave alert · তাপপ্রবাহ সতর্কতা', head: 'Beat the heat · গরমে সুস্থ থাকুন', icon: 'lucide:sun', sub: 'Simple steps for families, workers and the elderly.',
    items: ['Drink water often · বারবার পানি পান করুন|Even if you are not thirsty', 'Stay in shade at noon · দুপুরে ছায়ায় থাকুন|12 PM to 4 PM is the hottest', 'Light cotton clothes · হালকা সুতি কাপড়|Light colours reflect the sun', 'Oral saline · খাবার স্যালাইন|After heavy sweating', 'Check on elders · বয়স্কদের খোঁজ নিন|Heat hits them hardest', 'Know the warning signs · লক্ষণ চিনুন|Dizziness, confusion, no sweating — see a doctor'],
    icons: ['lucide:glass-water', 'lucide:umbrella', 'lucide:shirt', 'lucide:pill', 'lucide:heart-handshake', 'lucide:siren'], labels: { tags: 'Water;Shade;Saline;Care' },
  }),
];
