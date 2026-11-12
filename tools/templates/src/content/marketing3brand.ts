/** WP13-B: logos and business cards. All names, numbers and sites are fictional. */
import type { Entry } from '../catalog.ts';
import { def } from './def.ts';

const lg = def('logo');
const bc = def('business-card');

export const LOGO3: Entry[] = [
  lg('lg3-hex-organic', 'm3LogoHex', 'mint', 'jakarta-jakarta', ['Organic farm hexagon logo', 'অর্গানিক খামারের হেক্সাগন লোগো'], ['logo', 'organic', 'farm', 'badge'], 'en', { brand: 'Green Field Organics', sub: 'Farm to table', icon: 'lucide:sprout' }),
  lg('lg3-hex-tech', 'm3LogoHex', 'midnight', 'grotesk-plex', ['Tech startup hexagon logo', 'টেক স্টার্টআপের হেক্সাগন লোগো'], ['logo', 'tech', 'startup', 'badge'], 'en', { brand: 'Hexanode', sub: 'Cloud tools', icon: 'lucide:cpu' }),
  lg('lg3-hex-honey-bn', 'm3LogoHex', 'sunshine', 'baloo-hind', ['Honey brand hexagon logo', 'মধুর ব্র্যান্ডের হেক্সাগন লোগো'], ['logo', 'honey', 'food', 'bangla'], 'bn', { brand: 'সুন্দরবনের মধু', sub: 'খাঁটি ও প্রাকৃতিক', icon: 'lucide:flower' }),
  lg('lg3-hex-security-bn', 'm3LogoHex', 'royal', 'anek-montserrat', ['Security service hexagon logo', 'সিকিউরিটি সার্ভিসের হেক্সাগন লোগো'], ['logo', 'security', 'service', 'bangla'], 'bn', { brand: 'নিরাপদ গার্ড সার্ভিস', sub: '২৪ ঘণ্টা পাহারা', icon: 'lucide:shield-check' }),
  lg('lg3-mono-law', 'm3LogoMonogram', 'ivory', 'cinzel-garamond', ['Law firm monogram logo', 'ল ফার্মের মনোগ্রাম লোগো'], ['logo', 'law', 'monogram', 'elegant'], 'en', { brand: 'Jahan & Associates', head: 'JA', sub: 'Advocates since 2004' }),
  lg('lg3-mono-boutique-bn', 'm3LogoMonogram', 'blush', 'tiro-cormorant', ['Boutique monogram logo', 'বুটিকের মনোগ্রাম লোগো'], ['logo', 'boutique', 'fashion', 'bangla'], 'bn', { brand: 'রূপকথা বুটিক', head: 'রূ', sub: 'হাতে বোনা শাড়ি ও থ্রি-পিস' }),
  lg('lg3-mono-studio', 'm3LogoMonogram', 'slate', 'dmserif-dmsans', ['Photography studio monogram logo', 'ফটোগ্রাফি স্টুডিওর মনোগ্রাম লোগো'], ['logo', 'photography', 'studio', 'monogram'], 'en', { brand: 'Click Kotha', head: 'CK', sub: 'Photography & films' }),
  lg('lg3-lock-clinic', 'm3LogoLockup', 'ocean', 'poppins-dmsans', ['Clinic horizontal logo', 'ক্লিনিকের হরাইজন্টাল লোগো'], ['logo', 'clinic', 'health', 'lockup'], 'en', { brand: 'CareWell', head: 'Family clinic', sub: 'Gentle care for every age', icon: 'lucide:heart-pulse' }),
  lg('lg3-lock-courier-bn', 'm3LogoLockup', 'coral', 'hind-poppins', ['Courier service logo', 'কুরিয়ার সার্ভিসের লোগো'], ['logo', 'courier', 'delivery', 'bangla'], 'bn', { brand: 'দ্রুত পার্সেল', head: 'কুরিয়ার সার্ভিস', sub: 'সারা দেশে ২৪–৭২ ঘণ্টায়', icon: 'lucide:package' }),
  lg('lg3-lock-cafe', 'm3LogoLockup', 'terracotta', 'fredoka-nunito', ['Cafe horizontal logo', 'ক্যাফের হরাইজন্টাল লোগো'], ['logo', 'cafe', 'coffee', 'lockup'], 'en', { brand: 'Brew Lane', head: 'Coffee house', sub: 'Slow coffee for busy days', icon: 'lucide:coffee' }),
];

export const CARD3: Entry[] = [
  bc('bc3-stripe-doctor-bn', 'm3CardStripe', 'ocean', 'hind-poppins', ['Doctor visiting card', 'ডাক্তারের ভিজিটিং কার্ড'], ['business card', 'doctor', 'medical', 'bangla'], 'bn', {
    name: 'ডা. ফারহানা আক্তার', role: 'শিশু বিশেষজ্ঞ', brand: 'সেবা ডায়াগনস্টিক', sub: 'রোগী দেখা: বিকাল ৫টা – রাত ৯টা', icon: 'lucide:stethoscope', phone: '০১৭০০-০০০০০০', email: 'dr.farhana@seba.example', place: 'হাসপাতাল রোড, যশোর',
  }),
  bc('bc3-stripe-agency', 'm3CardStripe', 'coral', 'montserrat-opensans', ['Agency business card', 'এজেন্সির বিজনেস কার্ড'], ['business card', 'agency', 'marketing', 'modern'], 'en', {
    name: 'Farhan Kabir', role: 'Account Director', brand: 'Brightside Media', sub: 'Brands people talk about', icon: 'lucide:megaphone', phone: '+880 1700 000000', email: 'farhan@brightside.example', web: 'brightside.example',
  }),
  bc('bc3-stripe-engineer', 'm3CardStripe', 'slate', 'grotesk-plex', ['Engineer business card', 'প্রকৌশলীর বিজনেস কার্ড'], ['business card', 'engineer', 'construction', 'corporate'], 'en', {
    name: 'Engr. Tanvir Ahmed', role: 'Project Director', brand: 'Brickline Builders', sub: 'Design · Build · Renovate', icon: 'lucide:hard-hat', phone: '+880 1700 000000', email: 'tanvir@brickline.example', web: 'brickline.example',
  }),
  bc('bc3-stripe-farm-bn', 'm3CardStripe', 'forest', 'notoserif-hind', ['Farm business card', 'খামারের বিজনেস কার্ড'], ['business card', 'farm', 'organic', 'bangla'], 'bn', {
    name: 'আলমগীর হোসেন', role: 'স্বত্বাধিকারী', brand: 'সবুজ মাঠ অর্গানিক', sub: 'মাঠ থেকে সরাসরি', icon: 'lucide:sprout', phone: '০১৭০০-০০০০০০', email: 'alamgir@sobujmath.example', place: 'মধুপুর, টাঙ্গাইল',
  }),
  bc('bc3-min-architect', 'm3CardMinimal', 'mono', 'grotesk-plex', ['Minimal architect card', 'মিনিমাল আর্কিটেক্ট কার্ড'], ['business card', 'architect', 'minimal', 'design'], 'en', {
    name: 'Rumana Haque', role: 'Principal architect', brand: 'Line & Light', phone: '+880 1700 000000', email: 'rumana@linelight.example', web: 'linelight.example', place: 'Gulshan 1, Dhaka',
  }),
  bc('bc3-min-writer-bn', 'm3CardMinimal', 'paper', 'tiro-noto', ['Writer visiting card', 'লেখকের ভিজিটিং কার্ড'], ['business card', 'writer', 'minimal', 'bangla'], 'bn', {
    name: 'তাসনিম আহমেদ', role: 'লেখক ও অনুবাদক', brand: 'পাতাবাহার প্রকাশনী', phone: '০১৭০০-০০০০০০', email: 'tasnim@lekha.example', web: 'tasnim.example', place: 'ধানমন্ডি, ঢাকা',
  }),
  bc('bc3-min-consult', 'm3CardMinimal', 'royal', 'dmserif-dmsans', ['Consultant business card', 'কনসালট্যান্টের বিজনেস কার্ড'], ['business card', 'consultant', 'minimal', 'finance'], 'en', {
    name: 'Kamrul Hasan, FCA', role: 'Managing Partner', brand: 'Hasan Rahman & Co.', phone: '+880 1700 000000', email: 'kamrul@hrco.example', web: 'hrco.example', place: 'Motijheel, Dhaka',
  }),
  bc('bc3-min-photo', 'm3CardMinimal', 'crimson', 'playfair-lato', ['Photographer business card', 'ফটোগ্রাফারের বিজনেস কার্ড'], ['business card', 'photographer', 'minimal', 'creative'], 'en', {
    name: 'Nusrat Jahan', role: 'Wedding photographer', brand: 'Click Kotha', phone: '+880 1700 000000', email: 'nusrat@clickkotha.example', web: 'clickkotha.example', place: 'Shyamoli, Dhaka',
  }),
  bc('bc3-geo-dev', 'm3CardGeo', 'lavender', 'jakarta-jakarta', ['Developer business card', 'ডেভেলপারের বিজনেস কার্ড'], ['business card', 'developer', 'tech', 'geometric'], 'en', {
    name: 'Sabbir Rahman', role: 'Full-stack developer', brand: 'Kodelab', sub: 'Software for small business', phone: '+880 1700 000000', email: 'sabbir@kodelab.example', web: 'kodelab.example',
  }),
  bc('bc3-geo-events-bn', 'm3CardGeo', 'candy', 'anek-montserrat', ['Event planner card', 'ইভেন্ট প্ল্যানারের কার্ড'], ['business card', 'events', 'wedding', 'bangla'], 'bn', {
    name: 'সুমাইয়া খাতুন', role: 'ইভেন্ট ম্যানেজার', brand: 'উৎসব ইভেন্টস', sub: 'বিয়ে · জন্মদিন · কর্পোরেট', phone: '০১৭০০-০০০০০০', email: 'sumaiya@utshob.example', web: 'utshob.example',
  }),
  bc('bc3-geo-realestate', 'm3CardGeo', 'sunshine', 'poppins-dmsans', ['Real estate agent card', 'রিয়েল এস্টেট এজেন্টের কার্ড'], ['business card', 'real-estate', 'agent', 'bold'], 'en', {
    name: 'Farhana Yasmin', role: 'Leasing manager', brand: 'Skyline Realty', sub: 'Offices and homes in Gulshan', phone: '+880 1700 000000', email: 'farhana@skyline.example', web: 'skylinerealty.example',
  }),
  bc('bc3-geo-tutor-bn', 'm3CardGeo', 'sky', 'baloo-hind', ['Tutor visiting card', 'টিউটরের ভিজিটিং কার্ড'], ['business card', 'tutor', 'education', 'bangla'], 'bn', {
    name: 'মাহমুদুল হাসান', role: 'গণিত ও পদার্থবিজ্ঞান শিক্ষক', brand: 'হাসান স্যারের কোচিং', sub: 'ষষ্ঠ থেকে দ্বাদশ শ্রেণি', phone: '০১৭০০-০০০০০০', email: 'hasan@coaching.example', web: 'hasansir.example',
  }),
  bc('bc3-wave-salon', 'm3CardWave', 'blush', 'cormorant-vibes', ['Beauty salon card', 'বিউটি সেলুনের কার্ড'], ['business card', 'salon', 'beauty', 'soft'], 'en', {
    name: 'Ruma Akter', role: 'Senior stylist', brand: 'Rose & Thread', icon: 'lucide:scissors', phone: '+880 1700 000000', email: 'ruma@roseandthread.example', web: 'roseandthread.example',
  }),
  bc('bc3-wave-cafe-bn', 'm3CardWave', 'terracotta', 'galada-hind', ['Cafe owner card', 'ক্যাফে মালিকের কার্ড'], ['business card', 'cafe', 'food', 'bangla'], 'bn', {
    name: 'রাকিব হাসান', role: 'স্বত্বাধিকারী', brand: 'চা-কফি আড্ডা', icon: 'lucide:coffee', phone: '০১৭০০-০০০০০০', email: 'rakib@adda.example', place: 'জিন্দাবাজার, সিলেট',
  }),
  bc('bc3-wave-travel', 'm3CardWave', 'ocean', 'montserrat-opensans', ['Travel agent card', 'ট্রাভেল এজেন্টের কার্ড'], ['business card', 'travel', 'tour', 'agent'], 'en', {
    name: 'Imran Hossain', role: 'Tour consultant', brand: 'Blue Horizon Tours', icon: 'lucide:plane', phone: '+880 1700 000000', email: 'imran@bluehorizon.example', web: 'bluehorizon.example',
  }),
  bc('bc3-wave-yoga-both', 'm3CardWave', 'mint', 'mina-noto', ['Yoga teacher card (Bangla + English)', 'যোগ প্রশিক্ষকের কার্ড (বাংলা + ইংরেজি)'], ['business card', 'yoga', 'wellness', 'bilingual'], 'both', {
    name: 'Nadia Islam · নাদিয়া ইসলাম', role: 'Yoga teacher · যোগ প্রশিক্ষক', brand: 'Shanti Yoga', icon: 'lucide:flower', phone: '+880 1700 000000', email: 'nadia@shantiyoga.example', web: 'shantiyoga.example',
  }),
];
