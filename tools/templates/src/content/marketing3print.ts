/** WP13-B: flyers and posters. All names, numbers and sites are fictional. */
import type { Entry } from '../catalog.ts';
import { def } from './def.ts';

const fl = def('flyer');
const po = def('poster');

export const FLYER3: Entry[] = [
  fl('fl3-top-cleaning', 'm3FlyerPhotoTop', 'ocean', 'poppins-dmsans', ['Home cleaning service flyer', 'হোম ক্লিনিং সার্ভিসের ফ্লায়ার'], ['flyer', 'cleaning', 'home', 'service'], 'en', {
    brand: 'SparkleNest', kicker: 'Trained, verified cleaners', head: 'A spotless home without lifting a finger', sub: 'Deep cleaning for flats, offices and move-in days across Dhaka.', off: '20% off first booking', labels: { photo: 'interior' },
    items: ['Kitchen and bathroom deep clean', 'Sofa and carpet shampoo', 'Eco-friendly products', 'Same-day slots', 'Fixed price, no surprises', 'Insured staff'], icons: ['lucide:cooking-pot', 'lucide:sofa', 'lucide:leaf', 'lucide:clock', 'lucide:receipt', 'lucide:shield-check'],
    cta: 'Book in 60 seconds', phone: '+880 1700 000000', web: 'sparklenest.example',
  }),
  fl('fl3-top-bakery-bn', 'm3FlyerPhotoTop', 'blush', 'baloo-hind', ['Home bakery flyer', 'হোম বেকারির ফ্লায়ার'], ['flyer', 'bakery', 'cake', 'bangla'], 'bn', {
    brand: 'মায়ের হাতের কেক', kicker: 'অর্ডারে তৈরি, ভালোবাসায় মোড়া', head: 'জন্মদিন আর উৎসবের কেক এখন ঘরে বসেই', sub: 'প্রিজারভেটিভ ছাড়া, খাঁটি মাখন ও তাজা ক্রিমে তৈরি।', off: 'ফ্রি ডেলিভারি', labels: { photo: 'bakery' },
    items: ['কাস্টম ডিজাইন কেক', 'কাপকেক ও ব্রাউনি', 'চিনি কম বিকল্প', 'ঈদ ও পূজার বক্স', 'অফিস পার্টি অর্ডার', '২৪ ঘণ্টা আগে অর্ডার'], icons: ['lucide:cake', 'lucide:cookie', 'lucide:heart', 'lucide:gift', 'lucide:party-popper', 'lucide:clock'],
    cta: 'ইনবক্সে অর্ডার করুন', phone: '০১৭০০-০০০০০০', web: 'mayerkek.example',
  }),
  fl('fl3-top-tour', 'm3FlyerPhotoTop', 'sky', 'montserrat-opensans', ['Tour package flyer', 'ট্যুর প্যাকেজ ফ্লায়ার'], ['flyer', 'travel', 'tour', 'beach'], 'en', {
    brand: 'Blue Horizon Tours', kicker: '4 days · 3 nights', head: 'Saint Martin island escape', sub: 'Ship tickets, beach resort, seafood dinners and a guide — all sorted.', off: '৳14,500 per person', labels: { photo: 'beach' },
    items: ['AC bus Dhaka – Teknaf', 'Return ship tickets', 'Sea-view resort', 'Cycle around the island', 'Sunset at Chera Dwip', 'Travel insurance'], icons: ['lucide:bus', 'lucide:ship', 'lucide:hotel', 'lucide:bike', 'lucide:sunset', 'lucide:shield'],
    cta: 'Seats for December filling fast', phone: '+880 1700 000000', web: 'bluehorizon.example',
  }, 'a4'),
  fl('fl3-top-organic-bn', 'm3FlyerPhotoTop', 'mint', 'hind-poppins', ['Organic vegetable delivery flyer', 'অর্গানিক সবজি ডেলিভারির ফ্লায়ার'], ['flyer', 'organic', 'vegetables', 'bangla'], 'bn', {
    brand: 'সবুজ মাঠ অর্গানিক', kicker: 'মাঠ থেকে সরাসরি', head: 'বিষমুক্ত সবজি প্রতি সপ্তাহে দরজায়', sub: 'টাঙ্গাইলের নিজস্ব খামারে রাসায়নিক ছাড়া চাষ করা মৌসুমি সবজি।', off: '৳৯৯০ / সপ্তাহ', labels: { photo: 'food' },
    items: ['৫ কেজির মৌসুমি বাক্স', 'তোলার ২৪ ঘণ্টার মধ্যে', 'দেশি মুরগির ডিম যোগ করুন', 'মাসিক প্ল্যানে ছাড়'], icons: ['lucide:carrot', 'lucide:truck', 'lucide:egg', 'lucide:badge-percent'],
    cta: 'হোয়াটসঅ্যাপে অর্ডার', phone: '০১৭০০-০০০০০০', web: 'sobujmath.example',
  }),
  fl('fl3-top-gym', 'm3FlyerPhotoTop', 'lime', 'anton-roboto', ['Gym membership flyer', 'জিম মেম্বারশিপ ফ্লায়ার'], ['flyer', 'gym', 'fitness', 'offer'], 'en', {
    brand: 'Iron Yard Gym', kicker: 'New year, new routine', head: 'Train smarter with a coach in your corner', sub: 'Modern machines, certified trainers and a separate ladies’ section.', off: 'Free 7-day trial', labels: { photo: 'fitness' },
    items: ['50+ machines', 'Personal training', 'Yoga & HIIT classes', 'Steam room', 'Body scan every month', 'Open 6 AM – 11 PM'], icons: ['lucide:dumbbell', 'lucide:user-check', 'lucide:flame', 'lucide:thermometer', 'lucide:activity', 'lucide:clock'],
    cta: 'Join before 31 Jan · save ৳2,000', phone: '+880 1700 000000', web: 'ironyard.example',
  }),
  fl('fl3-top-cafe-both', 'm3FlyerPhotoTop', 'terracotta', 'dmserif-dmsans', ['Cafe opening flyer (Bangla + English)', 'ক্যাফে উদ্বোধনের ফ্লায়ার (বাংলা + ইংরেজি)'], ['flyer', 'cafe', 'opening', 'bilingual'], 'both', {
    brand: 'Brew Lane', kicker: 'Now open · এখন খোলা', head: 'Your new neighbourhood coffee spot', sub: 'স্পেশালিটি কফি, তাজা বেক আর কাজের জন্য শান্ত কোণ।', off: 'First coffee free', labels: { photo: 'coffee' },
    items: ['Single-origin espresso', 'ঘরে বানানো কেক', 'Free Wi-Fi', 'বই পড়ার কোণ'], icons: ['lucide:coffee', 'lucide:cake-slice', 'lucide:wifi', 'lucide:book-open'],
    cta: 'Bring this flyer · ফ্লায়ারটি সাথে আনুন', phone: '+880 1700 000000', web: 'brewlane.example',
  }),
  fl('fl3-event-workshop', 'm3FlyerEvent', 'midnight', 'grotesk-plex', ['Workshop event flyer', 'ওয়ার্কশপ ইভেন্ট ফ্লায়ার'], ['flyer', 'workshop', 'event', 'tech'], 'en', {
    date: '14|DEC', brand: 'Kodelab Academy', time: 'Saturday, 10 AM – 5 PM', place: 'Level 4, Software Technology Park, Jashore', kicker: 'Hands-on workshop', head: 'Build your first web app in a day', sub: 'Bring a laptop. Leave with a working app and a certificate.',
    items: ['10:00|HTML and CSS basics', '11:30|JavaScript you actually need', '13:00|Lunch and networking', '14:00|Build a to-do app together', '16:00|Deploy and show your work'], labels: { speakers: 'Sabbir Rahman;Nadia Islam' },
    cta: 'Register — 40 seats only', web: 'kodelab.example', phone: '+880 1700 000000',
  }),
  fl('fl3-event-health-bn', 'm3FlyerEvent', 'mint', 'hind-poppins', ['Free health camp flyer', 'ফ্রি স্বাস্থ্য ক্যাম্পের ফ্লায়ার'], ['flyer', 'health camp', 'medical', 'bangla'], 'bn', {
    date: '২২|নভেম্বর', brand: 'সেবা ডায়াগনস্টিক ও শিশু আলো ফাউন্ডেশন', time: 'শুক্রবার, সকাল ৯টা – বিকাল ৪টা', place: 'ইউনিয়ন পরিষদ মাঠ, মনিরামপুর', kicker: 'বিনামূল্যে', head: 'ফ্রি মেডিকেল ক্যাম্প', sub: 'বিশেষজ্ঞ ডাক্তারের পরামর্শ, ডায়াবেটিস ও প্রেশার পরীক্ষা এবং প্রয়োজনীয় ওষুধ বিনামূল্যে।',
    items: ['সকাল ৯টা|রেজিস্ট্রেশন শুরু', 'সকাল ১০টা|মেডিসিন ও শিশু বিশেষজ্ঞ', 'দুপুর ১২টা|চোখ পরীক্ষা', 'দুপুর ২টা|মা ও শিশু স্বাস্থ্য পরামর্শ'], labels: { speakers: 'ডা. ফারহানা আক্তার;ডা. ইমরান হোসেন' },
    cta: 'জাতীয় পরিচয়পত্র সাথে আনুন', web: 'seba.example', phone: '০১৭০০-০০০০০০',
  }),
  fl('fl3-event-bookclub', 'm3FlyerEvent', 'paper', 'playfair-lato', ['Book reading evening flyer', 'বই পাঠ সন্ধ্যার ফ্লায়ার'], ['flyer', 'books', 'reading', 'event'], 'en', {
    date: '06|FEB', brand: 'Patabahar Books', time: 'Friday, 5 PM', place: 'Patabahar Books, Road 7, Dhanmondi', kicker: 'Book club evening', head: 'Stories from the river delta', sub: 'An evening of readings, tea and conversation with three new Bangladeshi writers.',
    items: ['17:00|Tea and welcome', '17:30|Readings', '18:30|Open conversation', '19:15|Book signing'], labels: { speakers: 'Ruma Akter;Farhan Kabir;Tasnim Ahmed' },
    cta: 'Free entry — reserve a seat', web: 'patabahar.example', phone: '+880 1700 000000',
  }, 'a4'),
  fl('fl3-event-iftar-bn', 'm3FlyerEvent', 'emerald', 'tiro-noto', ['Iftar gathering flyer', 'ইফতার মাহফিলের ফ্লায়ার'], ['flyer', 'iftar', 'ramadan', 'bangla'], 'bn', {
    date: '১৮|মার্চ', brand: 'নবারুণ উচ্চ বিদ্যালয় প্রাক্তন ছাত্র সমিতি', time: 'বিকাল ৪:৩০ থেকে', place: 'বিদ্যালয় মিলনায়তন, কলেজ রোড', kicker: 'প্রাক্তন শিক্ষার্থীদের মিলনমেলা', head: 'ইফতার মাহফিল ও দোয়া', sub: 'পুরোনো বন্ধুদের সাথে একসাথে ইফতারের আমন্ত্রণ।',
    items: ['৪:৩০|আগমন ও রেজিস্ট্রেশন', '৫:০০|শিক্ষকদের স্মৃতিচারণ', '৫:৪৫|দোয়া মাহফিল', '৬:১০|ইফতার'], labels: { speakers: 'মোঃ আব্দুল করিম' },
    cta: '১০ মার্চের মধ্যে নাম দিন', web: 'nobarun.example', phone: '০১৭০০-০০০০০০',
  }),
  fl('fl3-event-music', 'm3FlyerEvent', 'dusk', 'bebas-inter', ['Acoustic night flyer', 'অ্যাকুস্টিক নাইটের ফ্লায়ার'], ['flyer', 'music', 'concert', 'event'], 'en', {
    date: '28|NOV', brand: 'Rooftop Sessions', time: 'Thursday, 7 PM', place: 'Brew Lane rooftop, Dhanmondi', kicker: 'Live & unplugged', head: 'Acoustic night on the roof', sub: 'Three bands, fairy lights and hot chocolate.',
    items: ['19:00|Doors open', '19:30|The Monsoon Notes', '20:30|Kashful', '21:30|River Owls'],
    cta: 'Tickets ৳500 at the door', web: 'brewlane.example', phone: '+880 1700 000000',
  }),
  fl('fl3-svc-ac-bn', 'm3FlyerService', 'sky', 'anek-montserrat', ['AC repair service flyer', 'এসি সার্ভিসিংয়ের ফ্লায়ার'], ['flyer', 'ac repair', 'service', 'bangla'], 'bn', {
    brand: 'কুল কেয়ার সার্ভিস', icon: 'lucide:snowflake', kicker: 'গরম আসার আগেই সার্ভিস করান', head: 'এসি সার্ভিসিং ও মেরামত', sub: 'অভিজ্ঞ টেকনিশিয়ান ২ ঘণ্টার মধ্যে আপনার বাসায়। সার্ভিসের পর ৩০ দিনের ওয়ারেন্টি।', price: '৳৮০০',
    labels: { from: 'মাস্টার সার্ভিস শুরু' }, quote: 'সময়মতো এসে খুব যত্ন করে কাজ করেছেন। এসি এখন একদম নতুনের মতো ঠান্ডা।', author: 'রোকসানা বেগম, ধানমন্ডি',
    items: ['মাস্টার ক্লিনিং', 'গ্যাস চার্জ', 'ইনস্টলেশন ও শিফটিং', 'সার্কিট মেরামত', 'বার্ষিক চুক্তি'], icons: ['lucide:sparkles', 'lucide:gauge', 'lucide:wrench', 'lucide:cpu', 'lucide:calendar-check'],
    cta: 'কল করুন: ০১৭০০-০০০০০০', phone: '০১৭০০-০০০০০০', web: 'coolcare.example', place: 'ঢাকা মহানগরী',
  }),
  fl('fl3-svc-tutor', 'm3FlyerService', 'royal', 'jakarta-jakarta', ['Home tutor flyer', 'হোম টিউটরের ফ্লায়ার'], ['flyer', 'tutor', 'education', 'service'], 'en', {
    brand: 'BrightPath Tutors', icon: 'lucide:graduation-cap', kicker: 'English & Bangla medium', head: 'One-to-one tutoring that builds confidence', sub: 'Vetted tutors from top universities. Weekly progress notes for parents and a free first class.', price: '৳6,000/mo',
    labels: { from: 'Three days a week from' }, quote: 'My son’s maths grade went from C to A in one term.', author: 'Parent, Uttara',
    items: ['Maths & science', 'English language', 'O and A level', 'SSC & HSC', 'University admission', 'Coding for kids'], icons: ['lucide:calculator', 'lucide:languages', 'lucide:book-open', 'lucide:notebook-pen', 'lucide:school', 'lucide:code-xml'],
    cta: 'Book a free trial class', phone: '+880 1700 000000', web: 'brightpath.example', place: 'Dhaka & online',
  }),
  fl('fl3-svc-laundry-bn', 'm3FlyerService', 'ocean', 'hind-poppins', ['Laundry pickup service flyer', 'লন্ড্রি পিকআপ সার্ভিসের ফ্লায়ার'], ['flyer', 'laundry', 'service', 'bangla'], 'bn', {
    brand: 'ঝকঝকে লন্ড্রি', icon: 'lucide:washing-machine', kicker: 'বাসা থেকে নিয়ে যাই, বাসায় দিয়ে যাই', head: 'কাপড় ধোয়ার ঝামেলা আমাদের', sub: 'ধোয়া, ইস্ত্রি ও ড্রাই ক্লিন — ৪৮ ঘণ্টায় ডেলিভারি। প্রতিটি কাপড় আলাদা ট্যাগে।', price: '৳২৫ / পিস',
    labels: { from: 'ধোয়া ও ইস্ত্রি শুরু' }, quote: 'অফিসের শার্টগুলো এখন সবসময় পরিপাটি থাকে।', author: 'রাকিব হাসান, বনানী',
    items: ['ধোয়া ও ইস্ত্রি', 'ড্রাই ক্লিন', 'শাড়ি ও পাঞ্জাবি', 'কম্বল ও পর্দা', 'মাসিক প্যাকেজ'], icons: ['lucide:shirt', 'lucide:sparkles', 'lucide:gem', 'lucide:bed-double', 'lucide:calendar-check'],
    cta: 'পিকআপ বুক করুন', phone: '০১৭০০-০০০০০০', web: 'jhokjhoke.example', place: 'গুলশান · বনানী · বারিধারা',
  }),
  fl('fl3-svc-pest', 'm3FlyerService', 'forest', 'oswald-sourcesans', ['Pest control service flyer', 'পেস্ট কন্ট্রোল সার্ভিসের ফ্লায়ার'], ['flyer', 'pest control', 'home', 'service'], 'en', {
    brand: 'SafeHome Pest Control', icon: 'lucide:bug-off', kicker: 'Child- and pet-safe treatments', head: 'No more cockroaches', sub: 'Odourless gel and spray treatments by licensed technicians. Follow-up visit included.', price: '৳1,500',
    labels: { from: 'Flat treatment from' }, quote: 'No smell, no mess, and no cockroaches since March.', author: 'Restaurant owner, Banani',
    items: ['Cockroach gel', 'Termite control', 'Bed bug treatment', 'Rodent control', 'Mosquito fogging', 'Office contracts'], icons: ['lucide:bug', 'lucide:house', 'lucide:bed', 'lucide:rat', 'lucide:wind', 'lucide:building'],
    cta: 'Free inspection this month', phone: '+880 1700 000000', web: 'safehome.example', place: 'Dhaka · Chattogram',
  }),
  fl('fl3-svc-tailor-bn', 'm3FlyerService', 'terracotta', 'galada-hind', ['Tailoring service flyer', 'দর্জির সেবার ফ্লায়ার'], ['flyer', 'tailor', 'fashion', 'bangla'], 'bn', {
    brand: 'সুঁই-সুতো টেইলার্স', icon: 'lucide:scissors', kicker: 'মাপ নিয়ে বাড়িতে আসি', head: 'ঈদের পোশাক বানান নিজের মাপে', sub: 'থ্রি-পিস, ব্লাউজ, পাঞ্জাবি ও শিশুদের পোশাক। ঈদের আগে অর্ডার নেওয়া শেষ ২০ রমজান।', price: '৳৬৫০',
    labels: { from: 'সেলাই খরচ শুরু' }, quote: 'মাপ একদম ঠিকঠাক, ডেলিভারিও সময়মতো।', author: 'নুসরাত জাহান, মিরপুর',
    items: ['থ্রি-পিস ও কামিজ', 'ব্লাউজ ও পেটিকোট', 'পাঞ্জাবি', 'শিশুদের পোশাক', 'অল্টারেশন'], icons: ['lucide:shirt', 'lucide:ruler', 'lucide:scissors', 'lucide:baby', 'lucide:pencil-ruler'],
    cta: 'অর্ডার: ০১৭০০-০০০০০০', phone: '০১৭০০-০০০০০০', place: 'মিরপুর ১০, ঢাকা',
  }, 'a4'),
  fl('fl3-svc-movers', 'm3FlyerService', 'sunshine', 'alfa-worksans', ['House moving service flyer', 'বাসা বদলের সার্ভিসের ফ্লায়ার'], ['flyer', 'movers', 'shifting', 'service'], 'en', {
    brand: 'EasyShift Movers', icon: 'lucide:truck', kicker: 'Packing · Loading · Moving', head: 'Moving house? We carry the stress too.', sub: 'Trained packers, covered trucks and furniture assembly at your new home.', price: '৳6,500',
    labels: { from: '1-bedroom flat in Dhaka from' }, quote: 'Not a single plate broke. Worth every taka.', author: 'Tanvir A., Mohammadpur',
    items: ['Packing materials', 'Covered trucks', 'Furniture assembly', 'AC and fridge shifting', 'Office relocation'], icons: ['lucide:package', 'lucide:truck', 'lucide:hammer', 'lucide:refrigerator', 'lucide:building'],
    cta: 'Get a free quote today', phone: '+880 1700 000000', web: 'easyshift.example', place: 'All over Dhaka',
  }),
  fl('fl3-tear-tutor-bn', 'm3FlyerTearOff', 'paper', 'hind-poppins', ['Private tutor tear-off flyer', 'প্রাইভেট টিউটরের টিয়ার-অফ ফ্লায়ার'], ['flyer', 'tutor', 'tear-off', 'bangla'], 'bn', {
    kicker: 'শিক্ষক আবশ্যক নয়, শিক্ষক আছেন!', head: 'গণিত ও বিজ্ঞান পড়াতে চাই', sub: 'ঢাকা বিশ্ববিদ্যালয়ের পদার্থবিজ্ঞানের শিক্ষার্থী। ৬ষ্ঠ থেকে দশম শ্রেণি, বাংলা ও ইংরেজি ভার্সন।', icon: 'lucide:calculator', labels: { call: 'যোগাযোগ' },
    items: ['সপ্তাহে ৩ বা ৪ দিন', 'মিরপুর, শ্যামলী ও মোহাম্মদপুর এলাকা', 'প্রথম সপ্তাহ ট্রায়াল', 'মাসিক পরীক্ষা ও রিপোর্ট'], brand: 'টিউটর', phone: '০১৭০০-০০০০০০',
  }),
  fl('fl3-tear-room', 'm3FlyerTearOff', 'sunshine', 'fredoka-nunito', ['Room for rent tear-off flyer', 'রুম ভাড়ার টিয়ার-অফ ফ্লায়ার'], ['flyer', 'to-let', 'rent', 'tear-off'], 'en', {
    kicker: 'To-let', head: 'Sunny room for rent', sub: 'One furnished room with attached bath in a quiet family flat. Ideal for a working woman or a student.', icon: 'lucide:key-round', labels: { call: 'Call' },
    items: ['৳9,000 per month, bills included', 'Wi-Fi, gas and generator', '5 minutes from Banani bus stop', 'Available from 1 December'], brand: 'Room', phone: '01700-000000',
  }),
  fl('fl3-tear-pet', 'm3FlyerTearOff', 'crimson', 'oswald-sourcesans', ['Lost cat tear-off flyer', 'হারানো বিড়ালের টিয়ার-অফ ফ্লায়ার'], ['flyer', 'lost pet', 'cat', 'tear-off'], 'en', {
    kicker: 'Lost cat', head: 'Have you seen Mishti?', sub: 'Small ginger cat with a white chest and a blue collar. Very friendly, answers to her name.', icon: 'lucide:cat', labels: { call: 'Please call' },
    items: ['Last seen near Road 12, Dhanmondi', 'Missing since Sunday evening', 'She may hide under cars', 'Reward for safe return'], brand: 'Mishti', phone: '01700-000000',
  }),
  fl('fl3-tear-maid-bn', 'm3FlyerTearOff', 'mint', 'baloo-hind', ['Home cook available tear-off flyer', 'রান্নার লোক পাওয়া যাবে — টিয়ার-অফ ফ্লায়ার'], ['flyer', 'home service', 'cook', 'bangla'], 'bn', {
    kicker: 'বাসায় রান্না', head: 'অভিজ্ঞ রাঁধুনি পাওয়া যাবে', sub: '১০ বছরের অভিজ্ঞতা। দেশি রান্না, পিঠা ও অনুষ্ঠানের রান্নায় পারদর্শী।', icon: 'lucide:chef-hat', labels: { call: 'ফোন' },
    items: ['দুই বেলা বা এক বেলা', 'উত্তরা ও আশেপাশে', 'রেফারেন্স দেওয়া যাবে'], brand: 'রাঁধুনি', phone: '০১৭০০-০০০০০০',
  }),
  fl('fl3-tear-guitar', 'm3FlyerTearOff', 'lavender', 'grotesk-plex', ['Guitar lessons tear-off flyer', 'গিটার শেখার টিয়ার-অফ ফ্লায়ার'], ['flyer', 'music', 'lessons', 'tear-off'], 'en', {
    kicker: 'Music lessons', head: 'Learn guitar in 8 weeks', sub: 'Friendly lessons for beginners of any age. Learn chords, strumming and your favourite songs.', icon: 'lucide:guitar', labels: { call: 'Text or call' },
    items: ['Weekend batches', 'Guitar provided in class', '৳3,000 per month', 'Online option available'], brand: 'Guitar', phone: '01700-000000',
  }),
  fl('fl3-prop-flat-bn', 'm3FlyerProperty', 'ivory', 'notoserif-hind', ['Apartment for sale flyer', 'ফ্ল্যাট বিক্রয়ের ফ্লায়ার'], ['flyer', 'real-estate', 'apartment', 'bangla'], 'bn', {
    kicker: 'রেডি ফ্ল্যাট বিক্রয়', head: 'দক্ষিণমুখী ১,৪৫০ বর্গফুট', place: 'রোড ১২, সেক্টর ১০, উত্তরা', price: '৳১.১৫ কোটি', labels: { photo: 'interior' },
    stats: [{ v: '৩', l: 'বেডরুম' }, { v: '৩', l: 'বাথরুম' }, { v: '১', l: 'পার্কিং' }, { v: '৬ষ্ঠ', l: 'তলা' }], icons: ['lucide:bed-double', 'lucide:bath', 'lucide:car', 'lucide:building'],
    items: ['লিফট, জেনারেটর ও গ্যাস সংযোগ', 'লেক ও পার্কের পাশে', 'রাজউক অনুমোদিত', 'ব্যাংক লোন সুবিধা'], name: 'মোঃ জাহিদ হাসান', role: 'বিক্রয় প্রতিনিধি', brand: 'নীড় প্রপার্টিজ', phone: '০১৭০০-০০০০০০', web: 'nirproperties.example',
  }),
  fl('fl3-prop-office', 'm3FlyerProperty', 'slate', 'jakarta-jakarta', ['Office space for rent flyer', 'অফিস স্পেস ভাড়ার ফ্লায়ার'], ['flyer', 'real-estate', 'office', 'rent'], 'en', {
    kicker: 'Commercial space for rent', head: 'Bright office floor in Gulshan 2', place: 'Gulshan Avenue, Dhaka 1212', price: '৳3.2L / month', labels: { photo: 'workspace' },
    stats: [{ v: '4,200', l: 'sq ft' }, { v: '2', l: 'washrooms' }, { v: '4', l: 'car parks' }, { v: '9th', l: 'floor' }], icons: ['lucide:ruler', 'lucide:bath', 'lucide:car', 'lucide:building'],
    items: ['Open plan, ready for fit-out', '100% generator back-up', 'Two lifts and fire exits', 'Available from January'], name: 'Farhana Yasmin', role: 'Leasing manager', brand: 'Skyline Realty', phone: '+880 1700 000000', web: 'skylinerealty.example',
  }),
  fl('fl3-prop-plot-bn', 'm3FlyerProperty', 'forest', 'hind-poppins', ['Land plot for sale flyer', 'প্লট বিক্রয়ের ফ্লায়ার'], ['flyer', 'land', 'plot', 'bangla'], 'bn', {
    kicker: 'প্লট বিক্রয়', head: '৫ কাঠার রেডি প্লট', place: 'পূর্বাচল নতুন শহর, সেক্টর ১৯', price: '৳৮০ লাখ', labels: { photo: 'nature' },
    stats: [{ v: '৫', l: 'কাঠা' }, { v: '৩০ ফুট', l: 'রাস্তা' }, { v: '১০০%', l: 'দলিল ঠিক' }, { v: 'দক্ষিণ', l: 'মুখী' }], icons: ['lucide:land-plot', 'lucide:route', 'lucide:file-check', 'lucide:compass'],
    items: ['নামজারি ও খাজনা হালনাগাদ', 'বিদ্যুৎ লাইন পাশেই', 'মসজিদ ও স্কুল কাছে'], name: 'আলমগীর হোসেন', role: 'মালিক', brand: 'সরাসরি মালিক', phone: '০১৭০০-০০০০০০', web: 'plot.example',
  }),
  fl('fl3-prop-resort', 'm3FlyerProperty', 'ocean', 'playfair-lato', ['Holiday cottage flyer', 'হলিডে কটেজের ফ্লায়ার'], ['flyer', 'resort', 'travel', 'stay'], 'en', {
    kicker: 'Weekend getaway', head: 'Lake cottage for families', place: 'Mayurpankhi Resort, Gazipur', price: '৳8,500 / night', labels: { photo: 'nature' },
    stats: [{ v: '2', l: 'bedrooms' }, { v: '6', l: 'guests' }, { v: '1', l: 'boat' }, { v: '2h', l: 'from Dhaka' }], icons: ['lucide:bed-double', 'lucide:users', 'lucide:sailboat', 'lucide:car'],
    items: ['Breakfast and dinner included', 'Private veranda over the pond', 'Kids’ play area', 'Free cancellation 3 days before'], name: 'Reservations desk', role: 'Mayurpankhi', brand: 'Mayurpankhi Resort', phone: '+880 1700 000000', web: 'mayurpankhi.example',
  }, 'a4'),
  fl('fl3-prop-hostel-bn', 'm3FlyerProperty', 'lavender', 'anek-montserrat', ['Hostel seat flyer', 'হোস্টেলের সিট ভাড়ার ফ্লায়ার'], ['flyer', 'hostel', 'rent', 'bangla'], 'bn', {
    kicker: 'ছাত্রীদের জন্য', head: 'নিরাপদ হোস্টেলে সিট খালি', place: 'নীলক্ষেত, ঢাকা বিশ্ববিদ্যালয়ের কাছে', price: '৳৫,৫০০ / মাস', labels: { photo: 'interior' },
    stats: [{ v: '২', l: 'জন প্রতি রুমে' }, { v: '৩', l: 'বেলা খাবার' }, { v: '২৪/৭', l: 'নিরাপত্তা' }, { v: 'ওয়াই-ফাই', l: 'ফ্রি' }], icons: ['lucide:bed', 'lucide:utensils', 'lucide:shield-check', 'lucide:wifi'],
    items: ['সিসি ক্যামেরা ও মহিলা কেয়ারটেকার', 'পড়ার জন্য আলাদা কক্ষ', 'জেনারেটর ব্যাকআপ'], name: 'হোস্টেল অফিস', role: 'ছায়াবীথি ছাত্রী নিবাস', brand: 'ছায়াবীথি ছাত্রী নিবাস', phone: '০১৭০০-০০০০০০', web: 'chhayabithi.example',
  }),
];

export const POSTER3: Entry[] = [
  po('po3-echo-jazz', 'm3PosterEcho', 'dusk', 'bebas-inter', ['Jazz night poster', 'জ্যাজ নাইটের পোস্টার'], ['poster', 'music', 'jazz', 'concert'], 'en', {
    kicker: 'Rooftop Sessions presents', brand: 'Vol. 07', head2: 'JAZZ', head: 'A night of jazz under the city lights', sub: 'Live quartet, slow songs and hot chocolate on the roof.', date: 'Fri 13 Dec', time: '7:30 PM', place: 'Brew Lane rooftop, Dhanmondi',
  }),
  po('po3-echo-art-bn', 'm3PosterEcho', 'paper', 'galada-hind', ['Art exhibition poster', 'চিত্র প্রদর্শনীর পোস্টার'], ['poster', 'art', 'exhibition', 'bangla'], 'bn', {
    kicker: 'দলগত চিত্র প্রদর্শনী', brand: 'রংতুলি গ্যালারি', head2: 'নদী', head: 'নদী ও মানুষের গল্প', sub: 'বারোজন তরুণ শিল্পীর জলরং, তেলরং ও ছাপচিত্র।', date: '১–১০ ফেব্রুয়ারি', time: 'বিকাল ৩টা – রাত ৮টা', place: 'রংতুলি গ্যালারি, ধানমন্ডি',
  }),
  po('po3-echo-run', 'm3PosterEcho', 'sunshine', 'anton-roboto', ['Fun run poster', 'ফান রানের পোস্টার'], ['poster', 'running', 'sports', 'event'], 'en', {
    kicker: 'Charity fun run', brand: 'Shishu Alo Foundation', head2: 'RUN', head: 'Run 5K for every child in school', sub: 'All proceeds fund books and meals in our learning centres.', date: 'Sat 18 Jan', time: '6:30 AM', place: 'Hatirjheel amphitheatre',
  }),
  po('po3-echo-film-bn', 'm3PosterEcho', 'ekushey', 'mina-noto', ['Film screening poster', 'চলচ্চিত্র প্রদর্শনীর পোস্টার'], ['poster', 'film', 'screening', 'bangla'], 'bn', {
    kicker: 'স্বল্পদৈর্ঘ্য চলচ্চিত্র উৎসব', brand: 'ক্যাম্পাস ফিল্ম ক্লাব', head2: 'সিনেমা', head: 'পাঁচটি গল্প, এক সন্ধ্যা', sub: 'প্রদর্শনী শেষে নির্মাতাদের সাথে আলোচনা।', date: '২০ ডিসেম্বর', time: 'সন্ধ্যা ৬টা', place: 'টিএসসি মিলনায়তন',
  }, 'a4'),
  po('po3-echo-sale', 'm3PosterEcho', 'crimson', 'oswald-sourcesans', ['Store sale poster', 'দোকানের সেল পোস্টার'], ['poster', 'sale', 'store', 'retail'], 'en', {
    kicker: 'Season-end', brand: 'Rose & Thread', head2: 'SALE', head: 'Up to 50% off the winter collection', sub: 'Shawls, cardigans, kurtis and scarves. While stocks last.', date: '26–31 Dec', time: '10 AM – 10 PM', place: 'Road 27, Dhanmondi',
  }),
  po('po3-photo-tea-bn', 'm3PosterPhoto', 'forest', 'tiro-noto', ['Tea festival poster', 'চা উৎসবের পোস্টার'], ['poster', 'tea', 'festival', 'bangla'], 'bn', {
    brand: 'শ্রীমঙ্গল পর্যটন সমিতি', kicker: 'প্রথমবারের মতো', head: 'শ্রীমঙ্গল চা উৎসব', sub: 'চা বাগান ভ্রমণ, সাত রঙের চা, মণিপুরি নাচ আর স্থানীয় খাবারের মেলা।', date: '১৭–১৯ জানুয়ারি', time: 'সকাল ১০টা', place: 'ভানুগাছ রোড মাঠ', cta: 'প্রবেশ ফ্রি', web: 'teafest.example', labels: { photo: 'tea' },
  }),
  po('po3-photo-travel', 'm3PosterPhoto', 'sky', 'montserrat-opensans', ['Travel fair poster', 'ভ্রমণ মেলার পোস্টার'], ['poster', 'travel', 'fair', 'event'], 'en', {
    brand: 'Dhaka Travel Mart 2027', kicker: '60+ tour operators', head: 'Find your next adventure', sub: 'Exclusive fair-only deals on domestic and international trips.', date: '7–9 Feb', time: '10 AM – 8 PM', place: 'Exhibition Centre, Purbachal', cta: 'Free entry', web: 'travelmart.example', labels: { photo: 'mountain' },
  }),
  po('po3-photo-food-bn', 'm3PosterPhoto', 'crimson', 'anek-montserrat', ['Food festival poster', 'খাদ্য উৎসবের পোস্টার'], ['poster', 'food', 'festival', 'bangla'], 'bn', {
    brand: 'ঢাকা ফুড ফেস্ট', kicker: '৮০টি স্টল', head: 'দেশি খাবারের মহোৎসব', sub: 'পুরান ঢাকার বিরিয়ানি থেকে চট্টগ্রামের মেজবানি — এক মাঠে সারা দেশের স্বাদ।', date: '১৪–১৬ ফেব্রুয়ারি', time: 'দুপুর ১২টা – রাত ১০টা', place: 'আর্মি স্টেডিয়াম মাঠ', cta: 'টিকিট ৳১০০', web: 'foodfest.example', labels: { photo: 'food' },
  }),
  po('po3-photo-city', 'm3PosterPhoto', 'midnight', 'grotesk-plex', ['Photography walk poster', 'ফটোওয়াকের পোস্টার'], ['poster', 'photography', 'walk', 'city'], 'en', {
    brand: 'Click Kotha Photography', kicker: 'Photo walk', head: 'Old Dhaka at blue hour', sub: 'A guided walk through Shankhari Bazar and the river ghats. Phones welcome.', date: 'Sat 25 Jan', time: '4:30 PM', place: 'Meet at Sadarghat gate', cta: 'Register free', web: 'clickkotha.example', labels: { photo: 'city' },
  }, 'a4'),
  po('po3-photo-boat-bn', 'm3PosterPhoto', 'ocean', 'galada-hind', ['Boat race poster', 'নৌকাবাইচের পোস্টার'], ['poster', 'boat race', 'festival', 'bangla'], 'bn', {
    brand: 'উপজেলা প্রশাসন ও ক্রীড়া সংস্থা', kicker: 'ঐতিহ্যবাহী', head: 'নৌকাবাইচ প্রতিযোগিতা', sub: '১৬টি দলের অংশগ্রহণে মধুমতী নদীতে বর্ণাঢ্য আয়োজন।', date: '২০ সেপ্টেম্বর', time: 'বিকাল ৩টা', place: 'মধুমতী নদী, গোপালগঞ্জ', cta: 'সবাই আমন্ত্রিত', web: 'boatrace.example', labels: { photo: 'bangladesh' },
  }),
  po('po3-swiss-design', 'm3PosterSwiss', 'paper', 'grotesk-plex', ['Design talk poster', 'ডিজাইন টকের পোস্টার'], ['poster', 'design', 'talk', 'minimal'], 'en', {
    head: 'Form follows Bangla', sub: 'A talk on designing letterforms, signs and interfaces for Bangla readers.', date: 'Thursday 23 January', time: '6:00 PM', place: 'Line & Light Studio, Gulshan 1', brand: 'Design Adda', web: 'designadda.example',
  }),
  po('po3-swiss-concert-bn', 'm3PosterSwiss', 'sunshine', 'mina-noto', ['Concert poster', 'কনসার্টের পোস্টার'], ['poster', 'music', 'concert', 'bangla'], 'bn', {
    head: 'বসন্তের গান', sub: 'রবীন্দ্রসংগীত, নজরুলগীতি আর লোকগানের এক সন্ধ্যা। শিল্পী: সুরধ্বনি সংগীত দল।', date: '১৪ ফেব্রুয়ারি', time: 'সন্ধ্যা ৬:৩০', place: 'জাতীয় নাট্যশালা', brand: 'সুরধ্বনি', web: 'surdhoni.example',
  }),
  po('po3-swiss-expo', 'm3PosterSwiss', 'mono', 'jakarta-jakarta', ['Architecture expo poster', 'স্থাপত্য প্রদর্শনীর পোস্টার'], ['poster', 'architecture', 'exhibition', 'minimal'], 'en', {
    head: 'Brick, light, air', sub: 'Fifty years of climate-aware architecture in Bangladesh. Models, drawings and photographs.', date: '3–17 March', time: '11 AM – 7 PM', place: 'City Arts Hall, Dhaka', brand: 'Line & Light Studio', web: 'linelight.example',
  }, 'a4'),
  po('po3-swiss-poetry-bn', 'm3PosterSwiss', 'coral', 'tiro-noto', ['Poetry evening poster', 'কবিতা সন্ধ্যার পোস্টার'], ['poster', 'poetry', 'literature', 'bangla'], 'bn', {
    head: 'কবিতার সন্ধ্যা', sub: 'নবীন কবিদের স্বরচিত কবিতা পাঠ ও আবৃত্তি। চা ও আড্ডা থাকবে।', date: '২৮ নভেম্বর', time: 'বিকাল ৫টা', place: 'পাতাবাহার বইঘর, ধানমন্ডি', brand: 'পাতাবাহার সাহিত্য আড্ডা', web: 'patabahar.example',
  }),
  po('po3-aware-dengue-bn', 'm3PosterAware', 'mint', 'hind-poppins', ['Dengue awareness poster', 'ডেঙ্গু সচেতনতা পোস্টার'], ['poster', 'health', 'dengue', 'bangla'], 'bn', {
    kicker: 'জনস্বার্থে', head: 'ডেঙ্গু প্রতিরোধে আমরা সবাই', sub: 'এডিস মশা জন্মায় তিন দিনের জমা পানিতে। আপনার বাড়ি থেকেই শুরু হোক।', icon: 'lucide:bug-off',
    items: ['জমা পানি ফেলুন|টব, টায়ার ও ডাবের খোসা', 'পাত্র ঢেকে রাখুন|ড্রাম ও বালতিতে ঢাকনা দিন', 'দিনেও মশারি|শিশু ও বয়স্কদের জন্য', 'জ্বর হলে পরীক্ষা|প্রথম দিনেই এনএস১', 'প্রচুর পানি পান|খাবার স্যালাইনও ভালো', 'ব্যথানাশক নয়|ডাক্তারের পরামর্শ ছাড়া'],
    icons: ['lucide:droplets', 'lucide:package', 'lucide:bed', 'lucide:thermometer', 'lucide:glass-water', 'lucide:pill'], cta: 'স্বাস্থ্য বাতায়ন', phone: '১৬২৬৩',
  }),
  po('po3-aware-road', 'm3PosterAware', 'sunshine', 'oswald-sourcesans', ['Road safety poster', 'সড়ক নিরাপত্তা পোস্টার'], ['poster', 'road safety', 'awareness', 'public'], 'en', {
    kicker: 'Road safety week', head: 'Arrive alive. Every trip.', sub: 'Most crashes are preventable. Six habits that save lives on our roads.', icon: 'lucide:car',
    items: ['Wear a helmet|Driver and passenger, always', 'Use the foot-over bridge|Never cross on a highway', 'No phone while driving|Not even a quick look', 'Keep to the speed limit|Slow down near schools', 'Rest on long trips|Stop every two hours', 'Buckle up|Front and back seats'],
    icons: ['lucide:hard-hat', 'lucide:footprints', 'lucide:phone-off', 'lucide:gauge', 'lucide:coffee', 'lucide:shield-check'], cta: 'Emergency', phone: '999',
  }, 'a4'),
  po('po3-aware-water-bn', 'm3PosterAware', 'sky', 'baloo-hind', ['Save water poster', 'পানি সাশ্রয়ের পোস্টার'], ['poster', 'water', 'environment', 'bangla'], 'bn', {
    kicker: 'পরিবেশ বাঁচাই', head: 'প্রতি ফোঁটা পানি মূল্যবান', sub: 'ঢাকায় ভূগর্ভস্থ পানির স্তর প্রতি বছর নিচে নামছে। ছোট অভ্যাসেই বড় সাশ্রয়।', icon: 'lucide:droplet',
    items: ['কল বন্ধ রাখুন|দাঁত মাজার সময়', 'লিক মেরামত করুন|একটি কল দিনে ২০ লিটার নষ্ট করে', 'বৃষ্টির পানি ধরুন|ছাদবাগানে ব্যবহার করুন', 'বালতিতে গাড়ি ধোয়া|পাইপের বদলে', 'পূর্ণ লোডে কাপড় ধোয়া|ওয়াশিং মেশিনে', 'গাছে সকালে পানি|বাষ্পীভবন কম হয়'],
    icons: ['lucide:droplet-off', 'lucide:wrench', 'lucide:cloud-rain', 'lucide:car', 'lucide:washing-machine', 'lucide:sprout'], cta: 'পরিবেশ ক্লাব', phone: '০১৭০০-০০০০০০',
  }),
  po('po3-aware-fire', 'm3PosterAware', 'crimson', 'jakarta-jakarta', ['Fire safety poster (Bangla + English)', 'অগ্নি নিরাপত্তা পোস্টার (বাংলা + ইংরেজি)'], ['poster', 'fire safety', 'factory', 'bilingual'], 'both', {
    kicker: 'Fire safety · অগ্নি নিরাপত্তা', head: 'In case of fire · আগুন লাগলে', sub: 'Stay calm and follow these steps. শান্ত থাকুন, নিয়ম মেনে চলুন।', icon: 'lucide:flame',
    items: ['Raise the alarm|অ্যালার্ম বাজান', 'Use the stairs|লিফট নয়, সিঁড়ি ব্যবহার করুন', 'Stay low under smoke|ধোঁয়ায় নিচু হয়ে চলুন', 'Gas fire? Shut the valve|গ্যাসের লাইন বন্ধ করুন', 'Assembly point|নির্ধারিত স্থানে জড়ো হোন', 'Never go back inside|ভেতরে ফিরে যাবেন না'],
    icons: ['lucide:bell-ring', 'lucide:footprints', 'lucide:wind', 'lucide:flame-kindling', 'lucide:map-pin', 'lucide:ban'], cta: 'Fire service · ফায়ার সার্ভিস', phone: '16163',
  }, 'a4'),
  po('po3-seminar-career', 'm3PosterSeminar', 'royal', 'poppins-dmsans', ['Career seminar poster', 'ক্যারিয়ার সেমিনারের পোস্টার'], ['poster', 'seminar', 'career', 'education'], 'en', {
    brand: 'University Career Club', kicker: 'Career seminar 2027', head: 'Your first job: from CV to offer letter', sub: 'Recruiters share what they look for — and the mistakes they see every week.',
    items: ['Farhana Yasmin|Head of HR, Meghna Textiles', 'Sabbir Rahman|Engineering lead, Kodelab', 'Nadia Karim|Founder, Brightside Media'], labels: { speakers: 'Speakers' },
    date: '15 January', time: '2:00 PM', place: 'Central auditorium', cta: 'Register free — seats are limited', web: 'careerclub.example', phone: '+880 1700 000000',
  }),
  po('po3-seminar-farm-bn', 'm3PosterSeminar', 'forest', 'notoserif-hind', ['Farmer training seminar poster', 'কৃষক প্রশিক্ষণ সেমিনারের পোস্টার'], ['poster', 'seminar', 'agriculture', 'bangla'], 'bn', {
    brand: 'সবুজ মাঠ কৃষক সমবায়', kicker: 'কৃষক প্রশিক্ষণ কর্মশালা', head: 'জৈব সারে বেশি ফলন', sub: 'কম খরচে নিরাপদ সবজি চাষ, পোকা দমন ও বাজারজাতকরণ।',
    items: ['কৃষিবিদ রফিকুল ইসলাম|উপজেলা কৃষি কর্মকর্তা', 'ফাতেমা বেগম|সফল জৈব কৃষক', 'মোঃ শাহীন আলম|কৃষি বিপণন বিশেষজ্ঞ'], labels: { speakers: 'আলোচক', dateL: 'তারিখ', timeL: 'সময়', placeL: 'স্থান' },
    date: '৫ জানুয়ারি', time: 'সকাল ১০টা', place: 'ইউনিয়ন পরিষদ হলরুম', cta: 'অংশগ্রহণ বিনামূল্যে, দুপুরের খাবার থাকবে', web: 'sobujmath.example', phone: '০১৭০০-০০০০০০',
  }),
  po('po3-seminar-startup', 'm3PosterSeminar', 'midnight', 'grotesk-plex', ['Startup meetup poster', 'স্টার্টআপ মিটআপের পোস্টার'], ['poster', 'startup', 'meetup', 'tech'], 'en', {
    brand: 'Startup Adda Chattogram', kicker: 'Monthly meetup #18', head: 'Raising your first round in 2027', sub: 'Honest stories from founders who raised — and those who chose not to.',
    items: ['Arif Chowdhury|Founder, Chowdhury Pharma', 'Tahmina Sultana|Founder, Nakshi Bazar', 'Kamrul Hasan|Angel investor'], labels: { speakers: 'On stage' },
    date: '30 January', time: '6:30 PM', place: 'Agrabad co-working hub', cta: 'RSVP — snacks on us', web: 'startupadda.example', phone: '+880 1700 000000',
  }, 'a4'),
  po('po3-seminar-women-bn', 'm3PosterSeminar', 'candy', 'anek-montserrat', ['Women entrepreneurs seminar poster', 'নারী উদ্যোক্তা সেমিনারের পোস্টার'], ['poster', 'seminar', 'women', 'bangla'], 'bn', {
    brand: 'এসএমই উদ্যোক্তা ফোরাম', kicker: 'আন্তর্জাতিক নারী দিবস উপলক্ষে', head: 'অনলাইনে ব্যবসা বাড়ানোর কৌশল', sub: 'ফেসবুক পেজ থেকে নিজস্ব ব্র্যান্ড — অভিজ্ঞদের কাছ থেকে শিখুন।',
    items: ['তাহমিনা সুলতানা|প্রতিষ্ঠাতা, নকশি বাজার', 'নাদিয়া করিম|ডিজিটাল মার্কেটার', 'সুমাইয়া খাতুন|ইভেন্ট উদ্যোক্তা'], labels: { speakers: 'আলোচক', dateL: 'তারিখ', timeL: 'সময়', placeL: 'স্থান' },
    date: '৮ মার্চ', time: 'বিকাল ৩টা', place: 'শিল্পকলা একাডেমি, রাজশাহী', cta: 'রেজিস্ট্রেশন করুন', web: 'smeforum.example', phone: '০১৭০০-০০০০০০',
  }),
];
