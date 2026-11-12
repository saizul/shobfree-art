/**
 * WP13-C: print & cards (invitation, wedding, greeting card, postcard, certificate, ID card, label, bookmark,
 * envelope, T-shirt). All copy is original; people, businesses, phone numbers (0170000…), e-mails and sites
 * (*.example) are fictional. 2027 weekdays checked (1 January 2027 is a Friday).
 */
import type { Entry } from '../catalog.ts';
import { def } from './def.ts';

const iv = def('invitation');
const wd = def('wedding');
const gc = def('greeting-card');
const pc = def('postcard');

/* ---------------- invitations ---------------- */
export const INVITATION3: Entry[] = [
  iv('iv3-arch-mezban-bn', 'c3InvPhotoArch', 'terracotta', 'notoserif-hind', ['Mezban feast invitation', 'মেজবানের দাওয়াত'], ['invitation', 'mezban', 'feast', 'food'], 'bn', {
    kicker: 'মেজবানের দাওয়াত', head: 'মরহুম আলহাজ্ব নুরুল আলমের স্মরণে মেজবান', sub: 'আত্মার মাগফিরাত কামনায় দোয়া ও মেজবানে আপনার সপরিবারে উপস্থিতি কামনা করছি।', date: 'শুক্রবার, ২২ জানুয়ারি ২০২৭', time: 'বাদ জুমা', place: 'আলম বাড়ি প্রাঙ্গণ, হাটহাজারী, চট্টগ্রাম', brand: 'নিবেদক: শোকসন্তপ্ত পরিবারবর্গ', labels: { photo: 'food' },
  }),
  iv('iv3-arch-exhibition', 'c3InvPhotoArch', 'paper', 'dmserif-dmsans', ['Art exhibition opening invitation', 'চিত্র প্রদর্শনীর উদ্বোধনী আমন্ত্রণ'], ['invitation', 'exhibition', 'art', 'opening'], 'en', {
    kicker: 'You are invited to the opening of', head: 'Monsoon Light', sub: 'Twenty-four watercolours of rivers, rain and village roads by Farzana Mitu.', date: 'Saturday, 9 January 2027', time: '5:00 PM', place: 'Gallery Shilpangan, Dhanmondi 27, Dhaka', brand: 'Exhibition runs until 23 January · Free entry', labels: { photo: 'bangladesh' },
  }),
  iv('iv3-arch-retirement', 'c3InvPhotoArch', 'ivory', 'playfair-lato', ['Retirement tea invitation', 'অবসর বিদায় চা-চক্রের আমন্ত্রণ'], ['invitation', 'retirement', 'office', 'tea'], 'en', {
    kicker: 'After 32 years of service', head: 'A Farewell Tea for Mr. Habibur Rahman', sub: 'Please join colleagues old and new to thank him, share a story and wish him well.', date: 'Thursday, 28 January 2027', time: '4:00 PM', place: 'Board Room, Level 5, Karnaphuli Insurance', brand: 'RSVP to the Admin desk by 25 January', labels: { photo: 'tea' },
  }),
  iv('iv3-block-booklaunch', 'c3InvDateBlock', 'royal', 'grotesk-plex', ['Book launch invitation', 'বই প্রকাশনা অনুষ্ঠানের আমন্ত্রণ'], ['invitation', 'book launch', 'books', 'event'], 'en', {
    kicker: 'Book launch · Ekushey Boi Mela 2027', head: 'The River Remembers', sub: 'Join author Tahsin Ahmed for a reading, a conversation with the editor and signed first copies.', date: 'Sun 14 Feb 2027', time: '4:30 PM', place: 'Stall 212, Suhrawardy Udyan', cta: 'RSVP: books@nodi.example', brand: 'Nodi Prokashon', labels: { day: '14' },
  }),
  iv('iv3-block-shop-bn', 'c3InvDateBlock', 'coral', 'anek-montserrat', ['Shop opening invitation', 'দোকান উদ্বোধনের আমন্ত্রণ'], ['invitation', 'shop opening', 'business', 'inauguration'], 'bn', {
    kicker: 'শুভ উদ্বোধন', head: 'রঙধনু বস্ত্রালয়ের নতুন শাখা', sub: 'উদ্বোধনী দিনে প্রথম ১০০ জন ক্রেতার জন্য থাকছে বিশেষ উপহার ও মিষ্টিমুখ।', date: '৫ ফেব্রুয়ারি, শুক্রবার', time: 'সকাল ১০টা', place: 'নিউ মার্কেট রোড, রাজশাহী', cta: 'আপনি আমন্ত্রিত', brand: 'রঙধনু পরিবার', labels: { day: '০৫', date: 'তারিখ', time: 'সময়', place: 'ঠিকানা' },
  }),
  iv('iv3-block-reunion', 'c3InvDateBlock', 'ocean', 'jakarta-jakarta', ['Alumni reunion invitation', 'প্রাক্তন শিক্ষার্থী পুনর্মিলনী'], ['invitation', 'reunion', 'alumni', 'school'], 'en', {
    kicker: 'Batch of 2007 · 20 years on', head: 'Grand Alumni Reunion', sub: 'Old classrooms, new stories. Lunch, a cricket match against the teachers and a cultural evening.', date: 'Fri 26 Feb 2027', time: '10 AM – 9 PM', place: 'School field, Cantonment', cta: 'Register by 15 Feb', brand: 'Alumni Association · reunion2027.example', labels: { day: '26' },
  }),
  iv('iv3-bot-annaprashan-bn', 'c3InvBotanical', 'mint', 'tiro-cormorant', ['Annaprashan (rice ceremony) invitation', 'অন্নপ্রাশনের নিমন্ত্রণ'], ['invitation', 'annaprashan', 'family', 'baby'], 'bn', {
    kicker: 'শুভ অন্নপ্রাশন', head: 'আমাদের ঋদ্ধির মুখেভাত', sub: 'ঈশ্বরের কৃপায় আমাদের কন্যা ঋদ্ধির অন্নপ্রাশন উপলক্ষে আপনাকে সপরিবারে সাদর নিমন্ত্রণ জানাই।', date: 'শুক্রবার, ১২ ফেব্রুয়ারি ২০২৭', time: 'দুপুর ১২টা', place: 'দত্ত ভবন, কালীবাড়ি রোড, খুলনা', brand: 'বিনীত: সুমন ও অর্পিতা দত্ত',
  }),
  iv('iv3-bot-dinner', 'c3InvBotanical', 'blush', 'cormorant-vibes', ['Anniversary dinner invitation', 'বিবাহবার্ষিকীর নৈশভোজ'], ['invitation', 'anniversary', 'dinner', 'family'], 'en', {
    kicker: 'Ten years and counting', head: 'Nadia & Farhan', sub: 'We would love you to celebrate our tenth anniversary with us over a quiet dinner and good music.', date: 'Saturday, 13 March 2027', time: '7:30 PM', place: 'The Garden Room, Banani 11, Dhaka', brand: 'Kindly reply by 6 March',
  }),
  iv('iv3-bot-khatna-bn', 'c3InvBotanical', 'forest', 'notoserif-hind', ['Khatna ceremony invitation', 'খতনা অনুষ্ঠানের দাওয়াত'], ['invitation', 'khatna', 'family', 'islamic'], 'bn', {
    kicker: 'বিসমিল্লাহির রাহমানির রাহিম', head: 'আমাদের ছেলে আরিয়ানের খতনা', sub: 'এই শুভ উপলক্ষে দোয়া ও প্রীতিভোজে আপনার উপস্থিতি একান্তভাবে কামনা করছি।', date: 'শুক্রবার, ৮ জানুয়ারি ২০২৭', time: 'বাদ জুমা', place: 'হাসান মঞ্জিল, পূর্ব নাসিরাবাদ, চট্টগ্রাম', brand: 'দাওয়াতে: মোঃ কামরুল হাসান ও পরিবার',
  }),
  iv('iv3-party-kids-bn', 'c3InvConfetti', 'sunshine', 'baloo-fredoka', ['Kids birthday party invitation', 'শিশুর জন্মদিনের দাওয়াত'], ['invitation', 'birthday', 'kids', 'party'], 'bn', {
    kicker: 'জন্মদিনের দাওয়াত', head: 'তাসফিয়া এবার ৬ বছরে!', sub: 'কেক, বেলুন, ম্যাজিক শো আর অনেক মজা। তোমার আসা চাই-ই চাই!', date: 'শনিবার, ১৬ জানুয়ারি', time: 'বিকাল ৪টা', place: 'ফানটাইম কিডস জোন, মিরপুর ২', phone: '০১৭০০-০০০০০০', brand: 'আম্মু ও আব্বু',
  }),
  iv('iv3-party-graduation', 'c3InvConfetti', 'sky', 'fredoka-nunito', ['Graduation party invitation', 'গ্র্যাজুয়েশন পার্টির আমন্ত্রণ'], ['invitation', 'graduation', 'party', 'students'], 'en', {
    kicker: 'Class of 2026', head: 'Nabil Graduated!', sub: 'Four years, one degree and a lot of late-night tea. Come celebrate with food, music and a photo booth.', date: 'Friday, 15 January 2027', time: '7:00 PM onwards', place: 'Rooftop, House 18, Road 5, Uttara', phone: 'RSVP +880 1700 000000', brand: 'Hosted by the Karim family',
  }),
  iv('iv3-party-office', 'c3InvConfetti', 'dusk', 'bebas-inter', ['Office year-end party invitation', 'অফিসের বর্ষশেষ পার্টি'], ['invitation', 'office', 'party', 'new year'], 'en', {
    kicker: 'Team Pixelbay presents', head: 'Year-End Bash 2026', sub: 'Awards, dinner, a live band and the famous raffle. Dress code: something that sparkles.', date: 'Thursday, 31 December 2026', time: '8:00 PM', place: 'Sky Lounge, Gulshan Avenue', phone: 'RSVP on the team channel', brand: 'People & Culture team',
  }),
  iv('iv3-geo-eid-bn', 'p2InviteGeo', 'emerald', 'tiro-noto', ['Eid reunion invitation', 'ঈদ পুনর্মিলনীর দাওয়াত'], ['invitation', 'eid', 'reunion', 'community'], 'bn', {
    kicker: 'ঈদ মোবারক', head: 'ঈদ পুনর্মিলনী ও প্রীতিভোজ', sub: 'এলাকার সকল প্রবীণ ও নবীনদের নিয়ে আনন্দ ভাগ করে নিতে আপনাকে সাদর আমন্ত্রণ।', date: 'ঈদের তৃতীয় দিন', time: 'বিকাল ৪টা', place: 'কমিউনিটি সেন্টার, ব্লক সি, মোহাম্মদপুর', brand: 'আয়োজনে: মোহাম্মদপুর কল্যাণ সমিতি', icon: 'lucide:moon',
  }),
  iv('iv3-wreath-prize-bn', 'p2InviteWreath', 'ivory', 'notoserif-hind', ['Prize-giving ceremony invitation', 'পুরস্কার বিতরণী অনুষ্ঠানের আমন্ত্রণ'], ['invitation', 'prize giving', 'school', 'ceremony'], 'bn', {
    kicker: 'বার্ষিক ক্রীড়া ও সাংস্কৃতিক প্রতিযোগিতা ২০২৭', head: 'পুরস্কার বিতরণী অনুষ্ঠান', sub: 'বিজয়ী শিক্ষার্থীদের হাতে পুরস্কার তুলে দেবেন জেলা শিক্ষা কর্মকর্তা। আপনার উপস্থিতি কামনা করছি।', date: 'বৃহস্পতিবার, ১১ ফেব্রুয়ারি', time: 'সকাল ১০টা', place: 'বিদ্যালয় মিলনায়তন', brand: 'প্রধান শিক্ষক, শাপলা উচ্চ বিদ্যালয়', icon: 'lucide:trophy',
  }),
  iv('iv3-classic-gala', 'inviteClassic', 'paper', 'cinzel-garamond', ['Charity gala invitation', 'চ্যারিটি গালা ডিনারের আমন্ত্রণ'], ['invitation', 'gala', 'charity', 'formal'], 'en', {
    kicker: 'The board of Alo Foundation requests the pleasure of your company at', head: 'An Evening for Light', head2: 'annual charity gala dinner', sub: 'Every ticket funds a solar lamp for a family in the char islands.', date: 'Saturday, 20 February 2027 · 7:00 PM', place: 'Grand Ballroom, Riverside Hotel, Dhaka', note: 'Black tie · RSVP gala@alo.example',
  }),
  iv('iv3-modern-cultural-bn', 'inviteModern', 'crimson', 'anek-montserrat', ['Cultural evening invitation', 'সাংস্কৃতিক সন্ধ্যার আমন্ত্রণ'], ['invitation', 'cultural', 'music', 'evening'], 'bn', {
    kicker: 'আপনি আমন্ত্রিত', head: 'বসন্ত বরণ সাংস্কৃতিক সন্ধ্যা', sub: 'গান, নাচ, আবৃত্তি আর পিঠার আয়োজনে ফাল্গুনকে স্বাগত জানাই একসাথে।', date: 'শনিবার, ১৩ ফেব্রুয়ারি', time: 'সন্ধ্যা ৬টা', place: 'শিল্পকলা একাডেমি, মুক্তমঞ্চ', note: 'প্রবেশ উন্মুক্ত',
  }),
  iv('iv3-baby-shower', 'p2InviteBaby', 'lavender', 'tiro-cormorant', ['Baby shower invitation', 'বেবি শাওয়ারের আমন্ত্রণ'], ['invitation', 'baby shower', 'baby', 'family'], 'en', {
    kicker: 'A little star is on the way', head: 'Baby Shower for Rumana', sub: 'Join us for tea, sweets, games and lots of love for the mum-to-be.', date: 'Saturday, 23 January 2027', time: '4:00 PM', place: 'House 7, Lake Road, Sylhet', brand: 'Hosted by her sisters',
  }),
  iv('iv3-arch-puja-bn', 'inviteArch', 'puja', 'tiro-noto', ['Puja invitation', 'পূজার নিমন্ত্রণ'], ['invitation', 'puja', 'festival', 'family'], 'bn', {
    kicker: 'শারদীয় শুভেচ্ছা', head: 'বাড়ির দুর্গাপূজায় নিমন্ত্রণ', sub: 'মায়ের আগমনে অঞ্জলি, প্রসাদ ও সন্ধ্যারতিতে সপরিবারে আপনাকে সাদর নিমন্ত্রণ।', date: 'মহাষষ্ঠী থেকে বিজয়া দশমী', place: 'চৌধুরী বাড়ি, গোপালগঞ্জ',
  }),
];

/* ---------------- wedding ---------------- */
export const WEDDING3: Entry[] = [
  wd('wd3-mono-classic', 'c3WedMonogram', 'ivory', 'cinzel-garamond', ['Monogram wedding invitation', 'মনোগ্রাম বিয়ের কার্ড'], ['wedding', 'monogram', 'classic', 'english'], 'en', {
    kicker: 'Together with their families', head: 'Ayesha|Rahat', note: 'A R', sub: 'request the honour of your presence at the celebration of their marriage', date: 'Friday, 15 January 2027', time: '7:00 PM', place: 'Crystal Hall, Agrabad, Chattogram', brand: 'Mr & Mrs Siddiqui · Mr & Mrs Chowdhury',
  }),
  wd('wd3-mono-bn', 'c3WedMonogram', 'blush', 'tiro-cormorant', ['Monogram wedding card (Bangla)', 'মনোগ্রাম বিয়ের কার্ড (বাংলা)'], ['wedding', 'monogram', 'bangla', 'biye'], 'bn', {
    kicker: 'পরম করুণাময়ের অশেষ রহমতে আমাদের প্রিয় সন্তানদের শুভ বিবাহ', head: 'তাসনিম|ফাহিম', labels: { amp: 'ও' }, note: 'ত ফ', sub: 'নবদম্পতিকে দোয়া ও আশীর্বাদ জানাতে সপরিবারে আপনার উপস্থিতি প্রার্থনা করি।', date: 'শুক্রবার, ২৯ জানুয়ারি ২০২৭', time: 'সন্ধ্যা ৭টা', place: 'রাজমহল কনভেনশন সেন্টার, সিলেট', brand: 'বিনীত: আলম ও হক পরিবার',
  }),
  wd('wd3-mono-gold', 'c3WedMonogram', 'royal', 'cormorant-vibes', ['Navy and gold wedding card', 'নেভি-গোল্ড বিয়ের কার্ড'], ['wedding', 'monogram', 'navy', 'gold'], 'en', {
    kicker: 'Save the evening for', head: 'Mehreen|Asif', note: 'M A', sub: 'Dinner, dancing and a lifetime of happiness begin here.', date: 'Saturday, 6 February 2027', time: '6:30 PM', place: 'The Pavilion, Purbachal', brand: 'Reception to follow · RSVP by 20 January',
  }),
  wd('wd3-photo-en', 'c3WedPhotoBand', 'paper', 'cormorant-vibes', ['Photo wedding invitation', 'ছবিসহ বিয়ের কার্ড'], ['wedding', 'photo', 'english', 'modern'], 'en', {
    kicker: 'We are getting married', head: 'Lamia & Shafin', sub: 'Our story began at a university library. We would love you there when the next chapter starts.', date: 'Friday, 19 February 2027', time: '7 PM', place: 'Lakeshore Banquet, Gulshan 2, Dhaka', brand: 'With love from the Islam and Kabir families',
  }),
  wd('wd3-photo-bn', 'c3WedPhotoBand', 'terracotta', 'tiro-cormorant', ['Photo wedding card (Bangla)', 'ছবিসহ বিয়ের কার্ড (বাংলা)'], ['wedding', 'photo', 'bangla', 'biye'], 'bn', {
    kicker: 'শুভ বিবাহ', head: 'নুসরাত ও তানভীর', sub: 'দুটি পরিবারের মিলনের এই আনন্দক্ষণে আপনার শুভকামনা ও উপস্থিতি আমাদের একান্ত কাম্য।', date: 'শুক্রবার, ১২ মার্চ ২০২৭', time: 'দুপুর ১টা', place: 'সোনারগাঁও কমিউনিটি সেন্টার, নারায়ণগঞ্জ', brand: 'নিবেদক: রহমান ও সরকার পরিবার',
  }),
  wd('wd3-photo-walima', 'c3WedPhotoBand', 'forest', 'playfair-lato', ['Walima reception card with photo', 'ছবিসহ ওয়ালিমার কার্ড'], ['wedding', 'walima', 'reception', 'photo'], 'en', {
    kicker: 'Walima reception', head: 'Raisa & Mahin', sub: 'Join us for a dinner to celebrate the newlyweds and the families they bring together.', date: 'Sunday, 24 January 2027', time: '1:00 PM', place: 'Golden Palace Convention Hall, Bogura', brand: 'Hosted by the Hossain family',
  }),
  wd('wd3-alpana-bn', 'c3WedAlpanaArch', 'crimson', 'galada-hind', ['Alpana wedding card', 'আলপনা বিয়ের কার্ড'], ['wedding', 'alpana', 'bangla', 'traditional'], 'bn', {
    kicker: 'শুভ বিবাহ', head: 'অনন্যা ও সৌমিক', sub: 'প্রজাপতির নির্বন্ধে আমাদের কন্যার শুভ বিবাহে আপনাকে সপরিবারে সাদর নিমন্ত্রণ।', date: '২৮ মাঘ ১৪৩৩, বৃহস্পতিবার', time: 'গোধূলি লগ্নে', place: 'মিত্র নিবাস, শ্যামবাজার রোড, বরিশাল', brand: 'বিনীত: প্রদীপ ও শিপ্রা মিত্র',
  }),
  wd('wd3-alpana-holud-bn', 'c3WedAlpanaArch', 'puja', 'notoserif-hind', ['Gaye holud card (alpana)', 'গায়ে হলুদের কার্ড (আলপনা)'], ['wedding', 'holud', 'alpana', 'bangla'], 'bn', {
    kicker: 'গায়ে হলুদ', head: 'মিথিলার হলুদ সন্ধ্যা', sub: 'হলুদ শাড়ি, গাঁদা ফুল আর গানে গানে ভরে উঠুক সন্ধ্যা। আপনার আসা চাই।', date: 'বৃহস্পতিবার, ১৪ জানুয়ারি', time: 'সন্ধ্যা ৬টা', place: 'বাড়ির ছাদ, শান্তিনগর, ঢাকা', brand: 'মিথিলার বন্ধুরা ও পরিবার',
  }),
  wd('wd3-alpana-en', 'c3WedAlpanaArch', 'boishakh', 'tiro-cormorant', ['Red and white Bengali wedding card', 'লাল-সাদা বাঙালি বিয়ের কার্ড'], ['wedding', 'alpana', 'traditional', 'english'], 'both', {
    kicker: 'শুভ বিবাহ · The wedding of', head: 'Priyanka & Arnab', sub: 'With the blessings of our elders we invite you to share the joy of our wedding and dinner.', date: 'Friday, 5 February 2027', time: '8 PM', place: 'Sen Bari, Tantibazar, Old Dhaka', brand: 'The Sen and Bose families',
  }),
  wd('wd3-mughal-akdh-bn', 'p2WeddingMughal', 'terracotta', 'tiro-noto', ['Akdh ceremony card', 'আকদ অনুষ্ঠানের কার্ড'], ['wedding', 'akdh', 'nikah', 'bangla'], 'bn', {
    kicker: 'আকদ অনুষ্ঠান', head: 'সামিয়া ও রিদওয়ান', sub: 'আল্লাহর অশেষ রহমতে আমাদের সন্তানদের আকদ সম্পন্ন হবে। দোয়া করবেন ও উপস্থিত থাকবেন।', date: 'শুক্রবার, ৫ মার্চ ২০২৭ · বাদ আসর', place: 'বায়তুল আমান জামে মসজিদ, ধানমন্ডি',
  }),
  wd('wd3-programme-bn', 'p2WeddingProgramme', 'royal', 'notoserif-hind', ['Three-day wedding programme', 'তিন দিনের বিয়ের অনুষ্ঠানসূচি'], ['wedding', 'programme', 'schedule', 'bangla'], 'bn', {
    kicker: 'বিয়ের অনুষ্ঠানসূচি', head: 'ফারিয়া ও জুবায়ের', sub: 'তিন দিনের আনন্দ-আয়োজনে আপনাকে সপরিবারে পাশে চাই।', items: ['গায়ে হলুদ|বৃহস্পতি, ৭ জানুয়ারি · সন্ধ্যা ৬টা|বাড়ির ছাদ, কলাবাগান', 'বিয়ে ও আকদ|শুক্র, ৮ জানুয়ারি · বাদ জুমা|বায়তুল নূর মসজিদ', 'বৌভাত|রবি, ১০ জানুয়ারি · দুপুর ১টা|নীলাঞ্জনা কনভেনশন হল'], icons: ['lucide:flower-2', 'lucide:heart', 'lucide:utensils'], brand: 'বিনীত: চৌধুরী পরিবার', web: 'যোগাযোগ: ০১৭০০-০০০০০০',
  }),
  wd('wd3-savedate-en', 'p2WeddingSaveDate', 'lavender', 'cormorant-vibes', ['Save the date card (lavender)', 'সেভ দ্য ডেট কার্ড (ল্যাভেন্ডার)'], ['wedding', 'save the date', 'calendar', 'english'], 'en', {
    kicker: 'Save the date', note: '19.02.27', head: 'Tania & Rafi', labels: { month: 'February 2027', start: '1', days: '28', day: '19' }, place: 'Sylhet', sub: 'Invitation to follow',
  }),
  wd('wd3-paisley-reception', 'weddingPaisley', 'emerald', 'cinzel-garamond', ['Reception card (paisley)', 'রিসেপশন কার্ড (পেইসলি)'], ['wedding', 'reception', 'paisley', 'english'], 'en', {
    kicker: 'Wedding reception', head: 'Sabrina & Kayes', sub: 'Dinner and celebration in honour of the newlyweds.', date: 'Saturday, 30 January 2027 · 7 PM', place: 'Emerald Hall, Mirpur DOHS, Dhaka',
  }),
];

/* ---------------- greeting cards ---------------- */
export const GREETING3: Entry[] = [
  gc('gc3-word-thanks', 'c3GreetBigWord', 'paper', 'alfa-worksans', ['Thank you card', 'ধন্যবাদ কার্ড'], ['greeting card', 'thank you', 'gratitude'], 'en', {
    kicker: 'From all of us', head: 'Thank You So Much', sub: 'For the help, the patience and the many cups of tea. We could not have done it without you.', name: 'The Rahman family',
  }),
  gc('gc3-word-congrats-bn', 'c3GreetBigWord', 'sunshine', 'baloo-hind', ['Congratulations card (Bangla)', 'অভিনন্দন কার্ড'], ['greeting card', 'congratulations', 'exam', 'bangla'], 'bn', {
    kicker: 'জিপিএ-৫ পাওয়ায়', head: 'অনেক অনেক অভিনন্দন', sub: 'তোমার পরিশ্রম আজ সফল হলো। সামনের পথ আরও আলোকিত হোক।', name: 'ছোট মামা',
  }),
  gc('gc3-word-sorry', 'c3GreetBigWord', 'lavender', 'poppins-dmsans', ['Get well soon card', 'দ্রুত সুস্থতা কামনা কার্ড'], ['greeting card', 'get well', 'health'], 'en', {
    kicker: 'Rest, tea and good books', head: 'Get Well Soon', sub: 'The office is far too quiet without your laugh. Take all the time you need.', name: 'Your friends in Accounts',
  }, 'postcard'),
  gc('gc3-word-shubho-bn', 'c3GreetBigWord', 'boishakh', 'galada-hind', ['Shubho Noboborsho card', 'শুভ নববর্ষ কার্ড'], ['greeting card', 'pohela boishakh', 'new year', 'bangla'], 'bn', {
    kicker: '১৪৩৪ বঙ্গাব্দ', head: 'শুভ নববর্ষ', sub: 'নতুন বছরে সবার জীবন ভরে উঠুক আনন্দ, সুস্বাস্থ্য আর সমৃদ্ধিতে।', name: 'সুমি ও পরিবার',
  }, 'postcard'),
  gc('gc3-bouquet-mother-bn', 'c3GreetBouquet', 'blush', 'tiro-cormorant', ["Mother's Day card", 'মা দিবসের কার্ড'], ['greeting card', 'mother', 'love', 'bangla'], 'bn', {
    kicker: 'প্রিয় মা', head: 'তোমাকে ভালোবাসি', sub: 'তোমার হাসিতেই আমাদের ঘর আলো হয়ে থাকে। মা দিবসের অনেক শুভেচ্ছা।', brand: 'তোমার আদরের মেয়ে',
  }),
  gc('gc3-bouquet-teacher', 'c3GreetBouquet', 'mint', 'cormorant-vibes', ["Teachers' Day card", 'শিক্ষক দিবসের কার্ড'], ['greeting card', 'teacher', 'thank you'], 'en', {
    kicker: 'Happy Teachers’ Day', head: 'Thank you, Ma’am', sub: 'For every red-pen correction and every kind word after it. You made us love maths.', brand: 'Class 8, Section B',
  }),
  gc('gc3-bouquet-birthday', 'c3GreetBouquet', 'coral', 'playfair-lato', ['Floral birthday card', 'ফুলেল জন্মদিনের কার্ড'], ['greeting card', 'birthday', 'flowers'], 'en', {
    kicker: 'For my dearest sister', head: 'Happy Birthday', sub: 'May this year bring you sunlit mornings, good news and flowers on every table.', brand: 'With all my love, Mitu',
  }),
  gc('gc3-bouquet-wedding-bn', 'c3GreetBouquet', 'ivory', 'notoserif-playfair', ['Wedding wishes card', 'বিয়ের শুভেচ্ছা কার্ড'], ['greeting card', 'wedding', 'wishes', 'bangla'], 'bn', {
    kicker: 'নবদম্পতির জন্য', head: 'শুভ বিবাহ', sub: 'দুজনের নতুন পথচলা হোক ভালোবাসা, বোঝাপড়া আর আনন্দে ভরা।', brand: 'শুভেচ্ছান্তে, নাসরিন খালা',
  }),
  gc('gc3-photo-eid-bn', 'c3GreetPhoto', 'forest', 'notoserif-hind', ['Eid greeting card', 'ঈদের শুভেচ্ছা কার্ড'], ['greeting card', 'eid', 'festival', 'bangla'], 'bn', {
    kicker: 'ঈদ মোবারক', head: 'খুশির ঈদে প্রাণঢালা শুভেচ্ছা', sub: 'ঈদের আনন্দ ছড়িয়ে পড়ুক সবার ঘরে ঘরে।', brand: 'আহমেদ পরিবার', icon: 'lucide:moon', labels: { photo: 'night-01' },
  }),
  gc('gc3-photo-newhome', 'c3GreetPhoto', 'sky', 'dmserif-dmsans', ['New home card', 'নতুন বাড়ির শুভেচ্ছা কার্ড'], ['greeting card', 'new home', 'congratulations'], 'en', {
    kicker: 'Congratulations', head: 'Home Sweet New Home', sub: 'May every room fill up with laughter, good food and friends who stay too late.', brand: 'Love, Rina & Jamal', icon: 'lucide:house', labels: { photo: 'interior' },
  }, 'postcard'),
  gc('gc3-photo-travel', 'c3GreetPhoto', 'ocean', 'poppins-dmsans', ['Bon voyage card', 'যাত্রা শুভ হোক কার্ড'], ['greeting card', 'travel', 'farewell'], 'en', {
    kicker: 'Bon voyage', head: 'Safe travels, Tushar', sub: 'Go see the world, eat everything and send us photos. Your desk will be waiting.', brand: 'Team Bluewave', icon: 'lucide:plane', labels: { photo: 'beach' },
  }),
  gc('gc3-photo-puja-bn', 'c3GreetPhoto', 'puja', 'tiro-noto', ['Durga Puja greeting card', 'শারদীয় শুভেচ্ছা কার্ড'], ['greeting card', 'durga puja', 'festival', 'bangla'], 'bn', {
    kicker: 'শারদীয় শুভেচ্ছা', head: 'শুভ শারদীয়া', sub: 'মায়ের আশীর্বাদে সবার জীবন হোক আনন্দময় ও মঙ্গলময়।', brand: 'বসু পরিবার', icon: 'lucide:flame', labels: { photo: 'festival' },
  }, 'postcard'),
  gc('gc3-fold-eid', 'c3GreetFolded', 'emerald', 'cinzel-garamond', ['Folded Eid card', 'ভাঁজ করা ঈদ কার্ড'], ['greeting card', 'eid', 'folded', 'english'], 'en', {
    kicker: 'With warm wishes', head: 'Eid Mubarak', sub: 'May this Eid bring peace to your home, joy to your heart and many full plates of shemai. Wishing you and your family a blessed celebration.', name: 'The Chowdhury family',
  }),
  gc('gc3-fold-birthday-bn', 'c3GreetFolded', 'candy', 'baloo-fredoka', ['Folded birthday card (Bangla)', 'ভাঁজ করা জন্মদিনের কার্ড'], ['greeting card', 'birthday', 'folded', 'bangla'], 'bn', {
    kicker: 'প্রিয় বন্ধু', head: 'শুভ জন্মদিন', sub: 'আরও একটা বছর একসাথে হাসি, গল্প আর আড্ডায় কাটুক। তোমার সব স্বপ্ন পূরণ হোক, আর কেকের সবচেয়ে বড় টুকরোটা যেন আমার জন্য থাকে!', name: 'তোমার রুমু',
  }),
  gc('gc3-fold-sympathy', 'c3GreetFolded', 'stone', 'cormorant-vibes', ['Sympathy card', 'সমবেদনা কার্ড'], ['greeting card', 'sympathy', 'condolence'], 'en', {
    kicker: 'Thinking of you', head: 'With Deepest Sympathy', sub: 'There are no right words, only the hope that you feel surrounded by love. We are here for anything you need, today and in the weeks ahead.', name: 'Shirin and family',
  }),
  gc('gc3-fold-christmas', 'c3GreetFolded', 'crimson', 'playfair-lato', ['Christmas card', 'বড়দিনের কার্ড'], ['greeting card', 'christmas', 'folded'], 'en', {
    kicker: 'Season’s greetings', head: 'Merry Christmas', sub: 'Wishing you a peaceful Christmas, a table full of cake and a bright new year.', name: 'The D’Costa family',
  }),
  gc('gc3-word-welcome-baby', 'c3GreetBigWord', 'mint', 'fredoka-nunito', ['New baby card', 'নবজাতকের শুভেচ্ছা কার্ড'], ['greeting card', 'baby', 'congratulations'], 'en', {
    kicker: 'Hello, little one', head: 'Welcome To The World', sub: 'Congratulations on your beautiful baby girl. Sleep when she sleeps!', name: 'Auntie Shampa',
  }),
  gc('gc3-bouquet-friend-bn', 'c3GreetBouquet', 'lavender', 'galada-hind', ['Friendship card', 'বন্ধুত্ব দিবসের কার্ড'], ['greeting card', 'friendship', 'bangla'], 'bn', {
    kicker: 'বন্ধু দিবসে', head: 'বন্ধু, তুই আছিস বলেই', sub: 'স্কুলের টিফিন থেকে আজকের চায়ের কাপ পর্যন্ত, সব গল্পে তুই আছিস। ভালো থাকিস সবসময়।', brand: 'তোর তুলি',
  }),
  gc('gc3-photo-graduation', 'c3GreetPhoto', 'royal', 'playfair-lato', ['Graduation congratulations card', 'স্নাতক অভিনন্দন কার্ড'], ['greeting card', 'graduation', 'congratulations'], 'en', {
    kicker: 'Congratulations, graduate', head: 'You did it, Ishrat!', sub: 'So proud of every late night that brought you here. The world is lucky to have you.', brand: 'Abbu & Ammu', icon: 'lucide:graduation-cap', labels: { photo: 'books' },
  }),
  gc('gc3-fold-retire-bn', 'c3GreetFolded', 'ocean', 'notoserif-hind', ['Retirement wishes card', 'অবসর জীবনের শুভেচ্ছা কার্ড'], ['greeting card', 'retirement', 'office', 'bangla'], 'bn', {
    kicker: 'অবসর জীবনের শুভেচ্ছা', head: 'নতুন অধ্যায়ের শুভ সূচনা', sub: 'দীর্ঘ ত্রিশ বছর আপনার নিষ্ঠা ও স্নেহ আমাদের পথ দেখিয়েছে। এবার বাগান, বই আর নাতি-নাতনির সাথে কাটুক আনন্দের দিন।', name: 'হিসাব বিভাগের সহকর্মীবৃন্দ',
  }),
];

/* ---------------- postcards ---------------- */
export const POSTCARD3: Entry[] = [
  pc('pc3-classic-coxsbazar', 'c3PostClassic', 'sunshine', 'alfa-worksans', ["Cox's Bazar travel postcard", 'কক্সবাজার পোস্টকার্ড'], ['postcard', 'travel', 'beach', 'bangladesh'], 'en', {
    kicker: 'Greetings from', head: "Cox's Bazar", body: 'Dear Nanu, the sea is louder than I imagined and the jhinuk market is full of shells. Wish you were here!', labels: { photo: 'beach', msg: 'Message', to: 'To' }, web: 'Photo: CC0',
  }),
  pc('pc3-classic-sreemangal-bn', 'c3PostClassic', 'forest', 'notoserif-hind', ['Sreemangal postcard', 'শ্রীমঙ্গল পোস্টকার্ড'], ['postcard', 'tea', 'sreemangal', 'bangladesh'], 'bn', {
    kicker: 'শুভেচ্ছা', head: 'শ্রীমঙ্গল', body: 'প্রিয় আপু, চা-বাগানের সবুজ আর সাত রঙের চা, দুটোই দারুণ! ফিরে এসে গল্প করব।', labels: { photo: 'tea', msg: 'বার্তা', to: 'প্রাপক' },
  }),
  pc('pc3-classic-mountain', 'c3PostClassic', 'sky', 'bebas-inter', ['Mountain postcard', 'পাহাড়ের পোস্টকার্ড'], ['postcard', 'mountain', 'travel'], 'en', {
    kicker: 'Hello from the', head: 'Hill Tracts', body: 'Woke up above the clouds today. The road was bumpy, the view was worth it. Back on Sunday.', labels: { photo: 'mountain', msg: 'Note', to: 'Send to' },
  }),
  pc('pc3-collage-dhaka', 'c3PostCollage', 'midnight', 'grotesk-plex', ['Dhaka city postcard', 'ঢাকা শহরের পোস্টকার্ড'], ['postcard', 'city', 'dhaka', 'travel'], 'en', {
    kicker: 'Love from', head: 'Dhaka', sub: 'Rickshaws, rooftops and endless chai', body: 'The traffic is real, but so is the food. Tried bakarkhani in Old Dhaka today. More soon!', labels: { photo: 'city', msg: 'Message', to: 'To' },
  }),
  pc('pc3-collage-food-bn', 'c3PostCollage', 'terracotta', 'anek-montserrat', ['Food tour postcard', 'খাবার ভ্রমণের পোস্টকার্ড'], ['postcard', 'food', 'travel', 'bangla'], 'bn', {
    kicker: 'স্বাদের খোঁজে', head: 'পুরান ঢাকা', sub: 'বিরিয়ানি, লাচ্ছি আর বাকরখানি', body: 'আজ নান্না বিরিয়ানির গলি থেকে শুরু করে লালবাগ পর্যন্ত হেঁটেছি। পেট ভরা, মন আরও ভরা!', labels: { photo: 'food', msg: 'বার্তা', to: 'প্রাপক' },
  }),
  pc('pc3-scenic-river-bn', 'c3PostScenic', 'sunshine', 'baloo-hind', ['River village postcard', 'নদী ও গ্রামের পোস্টকার্ড'], ['postcard', 'river', 'village', 'bangla'], 'bn', {
    kicker: 'আমার সোনার বাংলা', head: 'পদ্মার পাড়', body: 'নৌকায় বসে সূর্যাস্ত দেখলাম। গ্রামের মানুষগুলো এত আন্তরিক! তোমার জন্য একটা গামছা কিনেছি।', labels: { msg: 'বার্তা', to: 'প্রাপক' },
  }),
  pc('pc3-scenic-sundarbans', 'c3PostScenic', 'mint', 'alfa-worksans', ['Sundarbans postcard', 'সুন্দরবনের পোস্টকার্ড'], ['postcard', 'sundarbans', 'nature', 'travel'], 'en', {
    kicker: 'Wild greetings from the', head: 'Sundarbans', body: 'Saw spotted deer, a kingfisher and (we think) tiger pugmarks. The launch crew cooks the best crab curry.', labels: { msg: 'Message', to: 'To' },
  }),
  pc('pc3-scenic-sylhet', 'c3PostScenic', 'coral', 'oswald-sourcesans', ['Sylhet postcard', 'সিলেটের পোস্টকার্ড'], ['postcard', 'sylhet', 'travel'], 'en', {
    kicker: 'Sunset over', head: 'Sylhet', body: 'Boat ride at Ratargul, tea at Malnichhara, rain every afternoon. Already planning the next trip.', labels: { msg: 'Message', to: 'To' },
  }),
  pc('pc3-promo-cafe', 'c3PostPromo', 'paper', 'dmserif-dmsans', ['Café promo postcard', 'ক্যাফে প্রচারণা পোস্টকার্ড'], ['postcard', 'cafe', 'promo', 'coffee'], 'en', {
    brand: 'Bean & Leaf Café', head: 'Your first cup is on us', sub: 'Bring this card to any branch this month and pick any hot drink, free.', off: 'FREE COFFEE', items: ['Single origin', 'Fresh pastries', 'Free Wi-Fi'], phone: '+880 1700 000000', web: 'beanandleaf.example', place: 'Road 27, Dhanmondi', cta: 'Scan for the menu and branch map', labels: { photo: 'coffee', stamp: 'Postage' },
  }),
  pc('pc3-promo-salon-bn', 'c3PostPromo', 'blush', 'hind-poppins', ['Salon offer postcard', 'সেলুন অফার পোস্টকার্ড'], ['postcard', 'salon', 'promo', 'bangla'], 'bn', {
    brand: 'রূপকথা বিউটি লাউঞ্জ', head: 'নতুন বছরে নতুন লুক', sub: 'এই কার্ড দেখালেই যেকোনো হেয়ার ও স্কিন প্যাকেজে বিশেষ ছাড়।', off: '৩০% ছাড়', items: ['হেয়ার কাট', 'ফেসিয়াল', 'মেহেদি'], phone: '০১৭০০-০০০০০০', web: 'rupkotha.example', place: 'জিন্দাবাজার, সিলেট', cta: 'স্ক্যান করে অ্যাপয়েন্টমেন্ট নিন', labels: { photo: 'beauty', stamp: 'ডাকটিকিট' },
  }),
];

const ce = def('certificate');
const id = def('id-card');
const lb = def('label');
const bm = def('bookmark');
const ev = def('envelope');
const ts = def('tshirt');

/* ---------------- certificates ---------------- */
export const CERTIFICATE3: Entry[] = [
  ce('ce3-side-workshop', 'c3CertSide', 'ocean', 'playfair-lato', ['Workshop certificate (side band)', 'কর্মশালার সনদ (সাইড ব্যান্ড)'], ['certificate', 'workshop', 'training'], 'en', {
    head: 'Certificate of Participation', head2: 'Two-day workshop on climate-smart farming', kicker: 'This certificate is proudly presented to', name: 'Mahfuza Akter', sub: 'for actively taking part in field sessions on saline-tolerant rice, rainwater harvesting and farm record keeping, held in Satkhira on 14–15 January 2027.', items: ['Dr. Rezaul Karim|Workshop lead', 'Shamima Nasrin|Programme director'], date: 'Issued 15 January 2027', brand: 'Coastal Green Initiative', icon: 'lucide:sprout',
  }),
  ce('ce3-side-merit-bn', 'c3CertSide', 'crimson', 'notoserif-hind', ['Merit certificate (Bangla)', 'মেধা সনদপত্র'], ['certificate', 'merit', 'school', 'bangla'], 'bn', {
    head: 'মেধা সনদপত্র', head2: 'বার্ষিক পরীক্ষা ২০২৬', kicker: 'এই মর্মে প্রত্যয়ন করা যাচ্ছে যে', name: 'তাহসিন আহমেদ রাফি', sub: 'অষ্টম শ্রেণির বার্ষিক পরীক্ষায় সকল বিষয়ে কৃতিত্বের সাথে উত্তীর্ণ হয়ে শ্রেণিতে প্রথম স্থান অধিকার করেছে। আমরা তার উজ্জ্বল ভবিষ্যৎ কামনা করি।', items: ['মোছাঃ রাশিদা বেগম|শ্রেণি শিক্ষক', 'মোঃ আব্দুল মান্নান|প্রধান শিক্ষক'], date: 'তারিখ: ১০ জানুয়ারি ২০২৭', brand: 'পলাশবাড়ী মডেল উচ্চ বিদ্যালয়', icon: 'lucide:graduation-cap',
  }),
  ce('ce3-side-volunteer', 'c3CertSide', 'forest', 'cinzel-garamond', ['Volunteer appreciation certificate', 'স্বেচ্ছাসেবক সম্মাননা সনদ'], ['certificate', 'volunteer', 'appreciation'], 'en', {
    head: 'Certificate of Appreciation', head2: 'Winter clothes drive 2026', kicker: 'With gratitude to', name: 'Arif Hossain', sub: 'who gave 60 hours to sorting, packing and delivering 4,200 blankets to families in Kurigram and Lalmonirhat this winter.', items: ['Nusrat Jahan|Volunteer coordinator', 'Kamal Uddin|Founder'], date: 'Issued 31 January 2027', brand: 'Uttaran Youth Network', icon: 'lucide:heart-handshake',
  }),
  ce('ce3-kids-star-bn', 'c3CertKids', 'sunshine', 'baloo-hind', ['Star student certificate (kids)', 'স্টার শিক্ষার্থী সনদ (শিশু)'], ['certificate', 'kids', 'school', 'bangla'], 'bn', {
    brand: 'কিশলয় কিন্ডারগার্টেন', head: 'আজকের স্টার!', kicker: 'অভিনন্দন', name: 'আয়েশা সিদ্দিকা', sub: 'সুন্দর হাতের লেখা আর প্রতিদিন সময়মতো ক্লাসে আসার জন্য তোমাকে এই সনদ দেওয়া হলো।', items: ['ফারজানা ম্যাডাম|শ্রেণি শিক্ষিকা'], date: '২০ জানুয়ারি ২০২৭', icon: 'noto:glowing-star',
  }),
  ce('ce3-kids-reading', 'c3CertKids', 'sky', 'fredoka-nunito', ['Reading champion certificate (kids)', 'পাঠ চ্যাম্পিয়ন সনদ (শিশু)'], ['certificate', 'kids', 'reading', 'school'], 'en', {
    brand: 'Little Lights School · Class 2', head: 'Reading Champion', kicker: 'This award goes to', name: 'Zayan Rahman', sub: 'for reading 30 storybooks this term and telling the class about every single one!', items: ['Ms. Tania|Class teacher', 'Mr. Faisal|Librarian'], date: 'December 2026', icon: 'noto:books',
  }),
  ce('ce3-kids-sports-bn', 'c3CertKids', 'mint', 'atma-anek', ['Sports day certificate (kids)', 'ক্রীড়া দিবসের সনদ (শিশু)'], ['certificate', 'kids', 'sports', 'bangla'], 'bn', {
    brand: 'সোনামণি প্রাক-প্রাথমিক বিদ্যালয়', head: 'দৌড়ে প্রথম!', kicker: 'শাবাশ', name: 'মাহির হাসান', sub: 'বার্ষিক ক্রীড়া প্রতিযোগিতা ২০২৭-এ শিশু শ্রেণির ৫০ মিটার দৌড়ে প্রথম হয়েছে।', items: ['রুবিনা আক্তার|ক্রীড়া শিক্ষিকা', 'নাজমুল হক|প্রধান শিক্ষক'], date: '১১ ফেব্রুয়ারি ২০২৭', icon: 'noto:1st-place-medal',
  }),
  ce('ce3-min-course', 'c3CertMinimal', 'paper', 'grotesk-plex', ['Online course certificate (minimal)', 'অনলাইন কোর্সের সনদ (মিনিমাল)'], ['certificate', 'course', 'online', 'minimal'], 'en', {
    brand: 'Shikkhaghor Online', head: 'Certificate', head2: 'of completion · Data analysis with spreadsheets', kicker: 'Awarded to', name: 'Rifat Chowdhury', sub: 'for completing 12 modules, 9 graded assignments and a capstone dashboard project with distinction.', date: '22 January 2027', items: ['Farhana Kabir|Course instructor'], web: 'shikkhaghor.example/verify/DA-27-0391', note: 'Verify at shikkhaghor.example · ID DA-27-0391', labels: { date: 'Date' }, icon: 'lucide:chart-column',
  }),
  ce('ce3-min-hackathon', 'c3CertMinimal', 'midnight', 'jakarta-jakarta', ['Hackathon winner certificate', 'হ্যাকাথন বিজয়ী সনদ'], ['certificate', 'hackathon', 'tech', 'winner'], 'en', {
    brand: 'Code for Rivers 2027', head: 'First Prize', head2: '36-hour civic tech hackathon', kicker: 'Presented to team', name: 'Team Jolchobi', sub: 'for “FloodPing”, an SMS alert service that warns char communities about rising water levels a day earlier.', date: '7 February 2027', items: ['Imran Hossain|Head judge'], web: 'codeforrivers.example/2027', note: 'Scan for the winning project', labels: { date: 'Date' }, icon: 'lucide:code',
  }),
  ce('ce3-min-training-bn', 'c3CertMinimal', 'mint', 'mina-noto', ['Training certificate (minimal, Bangla)', 'প্রশিক্ষণ সনদ (মিনিমাল)'], ['certificate', 'training', 'bangla', 'minimal'], 'bn', {
    brand: 'দক্ষতা উন্নয়ন কেন্দ্র, বগুড়া', head: 'প্রশিক্ষণ সনদ', head2: 'তিন মাসের গ্রাফিক ডিজাইন কোর্স', kicker: 'সফলভাবে সম্পন্ন করেছেন', name: 'সুমাইয়া ইসলাম', sub: 'কোর্সে লোগো ডিজাইন, সোশ্যাল মিডিয়া পোস্ট ও প্রিন্ট লেআউটের হাতে-কলমে প্রশিক্ষণ এবং চূড়ান্ত প্রকল্প সম্পন্ন করেছেন।', date: '৩০ জানুয়ারি ২০২৭', items: ['মোঃ শফিকুল ইসলাম|পরিচালক'], web: 'dokkhota.example/verify', note: 'যাচাই: dokkhota.example', labels: { date: 'তারিখ' }, icon: 'lucide:pen-tool',
  }),
];

/* ---------------- ID cards ---------------- */
export const IDCARD3: Entry[] = [
  id('id3-band-office', 'c3IdBand', 'ocean', 'poppins-dmsans', ['Employee ID card', 'কর্মী পরিচয়পত্র'], ['id card', 'employee', 'office'], 'en', {
    brand: 'Meghna Logistics', name: 'Farhana Yasmin', role: 'HR Manager', items: ['ID|ML-2027-0148', 'Blood|B+', 'Phone|01700-000000'], icon: 'lucide:truck',
  }),
  id('id3-band-hospital-bn', 'c3IdBand', 'mint', 'hind-poppins', ['Hospital staff ID (Bangla)', 'হাসপাতাল কর্মী পরিচয়পত্র'], ['id card', 'hospital', 'staff', 'bangla'], 'bn', {
    brand: 'শান্তি জেনারেল হাসপাতাল', name: 'ডা. নাসরিন সুলতানা', role: 'শিশু বিশেষজ্ঞ', items: ['আইডি|এসজিএইচ-০৪২', 'রক্ত|ও+', 'ফোন|০১৭০০-০০০০০০'], icon: 'lucide:hospital',
  }),
  id('id3-band-factory', 'c3IdBand', 'terracotta', 'oswald-sourcesans', ['Factory worker ID', 'কারখানা কর্মী পরিচয়পত্র'], ['id card', 'factory', 'worker'], 'en', {
    brand: 'Padma Knit Garments', name: 'Rina Akter', role: 'Line Supervisor', items: ['ID|PK-11872', 'Section|Sewing B', 'Blood|A+'], icon: 'lucide:shirt',
  }),
  id('id3-student-school-bn', 'c3IdStudent', 'royal', 'baloo-hind', ['School student ID (Bangla)', 'স্কুল শিক্ষার্থী পরিচয়পত্র'], ['id card', 'student', 'school', 'bangla'], 'bn', {
    brand: 'নবারুণ উচ্চ বিদ্যালয়', head: 'শিক্ষার্থী পরিচয়পত্র', name: 'তাসনিম জাহান', items: ['শ্রেণি|সপ্তম', 'রোল|১২', 'শাখা|খ', 'রক্ত|এবি+'], icon: 'lucide:book-open',
  }),
  id('id3-student-college', 'c3IdStudent', 'forest', 'jakarta-jakarta', ['College student ID', 'কলেজ শিক্ষার্থী পরিচয়পত্র'], ['id card', 'student', 'college'], 'en', {
    brand: 'Riverside College', head: 'STUDENT ID 2027', name: 'Nafis Rahman', items: ['Class|XI Science', 'Roll|2731', 'Valid|Dec 2027', 'Blood|O+'], icon: 'lucide:graduation-cap',
  }),
  id('id3-student-coaching-bn', 'c3IdStudent', 'coral', 'anek-montserrat', ['Coaching centre ID (Bangla)', 'কোচিং সেন্টার পরিচয়পত্র'], ['id card', 'coaching', 'student', 'bangla'], 'bn', {
    brand: 'আলোকবর্তিকা একাডেমি', head: 'ছাত্র পরিচয়পত্র', name: 'সাকিব আল হাসান', items: ['ব্যাচ|এসএসসি ২৭', 'আইডি|০৩৪৫', 'শিফট|বিকাল', 'মেয়াদ|ডিসে ২৭'], icon: 'lucide:pencil',
  }),
  id('id3-pass-speaker', 'c3IdPass', 'midnight', 'grotesk-plex', ['Conference speaker pass', 'কনফারেন্স স্পিকার পাস'], ['id card', 'event pass', 'conference', 'speaker'], 'en', {
    kicker: 'BD TECH SUMMIT', brand: 'Build for Bangla 2027', date: '19–20 Feb · ICCB Hall 3', name: 'Tahmina Sultana', role: 'Product lead, Pathshala', head: 'SPEAKER', web: 'bdtechsummit.example/p/0412',
  }),
  id('id3-pass-volunteer-bn', 'c3IdPass', 'sunshine', 'baloo-hind', ['Event volunteer pass (Bangla)', 'ইভেন্ট স্বেচ্ছাসেবক পাস'], ['id card', 'event pass', 'volunteer', 'bangla'], 'bn', {
    kicker: 'বইমেলা ২০২৭', brand: 'অমর একুশে বইমেলা', date: '১–২৮ ফেব্রুয়ারি', name: 'রাকিবুল ইসলাম', role: 'তথ্য কেন্দ্র, গেট ২', head: 'স্বেচ্ছাসেবক', web: 'boimela.example/v/118',
  }),
  id('id3-pass-media', 'c3IdPass', 'crimson', 'anton-roboto', ['Concert media pass', 'কনসার্ট মিডিয়া পাস'], ['id card', 'event pass', 'concert', 'media'], 'en', {
    kicker: 'ALL ACCESS', brand: 'Monsoon Music Festival', date: 'Fri 16 April 2027 · Army Stadium', name: 'Sabbir Hossain', role: 'Photographer, The Daily Example', head: 'MEDIA', web: 'monsoonfest.example/m/77',
  }),
  id('id3-diag-agency', 'c3IdDiagonal', 'lavender', 'jakarta-jakarta', ['Agency staff ID', 'এজেন্সি কর্মী পরিচয়পত্র'], ['id card', 'employee', 'agency'], 'en', {
    brand: 'Pixelbay Studio', name: 'Nabila Karim', role: 'Art Director', items: ['ID|PX-027', 'Phone|01800-000000'], web: 'pixelbay.example/team/nabila',
  }),
  id('id3-diag-ngo-bn', 'c3IdDiagonal', 'emerald', 'hind-poppins', ['NGO field staff ID (Bangla)', 'এনজিও মাঠকর্মী পরিচয়পত্র'], ['id card', 'ngo', 'field staff', 'bangla'], 'bn', {
    brand: 'উত্তরণ ফাউন্ডেশন', name: 'মোঃ জাহিদ হাসান', role: 'মাঠ সংগঠক', items: ['আইডি|ইউএফ-২১৩', 'এলাকা|কুড়িগ্রাম'], web: 'uttoron.example/staff/213',
  }),
  id('id3-diag-delivery', 'c3IdDiagonal', 'lime', 'montserrat-opensans', ['Delivery rider ID', 'ডেলিভারি রাইডার পরিচয়পত্র'], ['id card', 'delivery', 'rider'], 'en', {
    brand: 'Dhaka Dash', name: 'Shakil Ahmed', role: 'Delivery Rider', items: ['ID|DD-5530', 'Zone|Mirpur'], web: 'dhakadash.example/r/5530',
  }),
];

/* ---------------- labels & stickers ---------------- */
export const LABEL3: Entry[] = [
  lb('lb3-jar-honey-bn', 'c3LabelJar', 'sunshine', 'notoserif-hind', ['Honey jar label (Bangla)', 'মধুর বয়ামের লেবেল'], ['label', 'honey', 'jar', 'bangla'], 'bn', {
    kicker: 'সুন্দরবনের খাঁটি', head: 'খলিশা ফুলের মধু', sub: 'কোনো চিনি বা প্রিজারভেটিভ মেশানো হয়নি', price: 'নিট ওজন ৫০০ গ্রাম', brand: 'মৌচাক অর্গানিক', icon: 'noto:honeybee',
  }),
  lb('lb3-jar-pickle', 'c3LabelJar', 'crimson', 'playfair-lato', ['Pickle jar label', 'আচারের বয়ামের লেবেল'], ['label', 'pickle', 'jar', 'food'], 'en', {
    kicker: 'Home made · Small batch', head: 'Mango Achar', sub: 'Sun-dried green mango in mustard oil and five spices', price: 'Net wt. 400 g', brand: 'Nanu’s Kitchen', icon: 'noto:hot-pepper',
  }),
  lb('lb3-jar-ghee-bn', 'c3LabelJar', 'ivory', 'tiro-noto', ['Ghee jar label (Bangla)', 'ঘিয়ের বয়ামের লেবেল'], ['label', 'ghee', 'jar', 'bangla'], 'bn', {
    kicker: 'বাঘাবাড়ির খাঁটি', head: 'গাওয়া ঘি', sub: 'দেশি গরুর দুধের মাখন থেকে তৈরি', price: 'নিট ওজন ২৫০ গ্রাম', brand: 'দুধসাগর ডেইরি', icon: 'noto:cow-face',
  }),
  lb('lb3-kraft-tea', 'c3LabelKraft', 'paper', 'cormorant-vibes', ['Tea pouch label', 'চা প্যাকেটের লেবেল'], ['label', 'tea', 'product'], 'en', {
    head: 'Sreemangal Black Tea', sub: 'second flush, hand rolled', items: ['Weight|100 g', 'Packed|Jan 2027', 'Best before|Jan 2028'], brand: 'Leaf & Hill Tea Co.', icon: 'lucide:leaf',
  }),
  lb('lb3-kraft-soap-bn', 'c3LabelKraft', 'mint', 'notoserif-hind', ['Handmade soap label (Bangla)', 'হাতে তৈরি সাবানের লেবেল'], ['label', 'soap', 'handmade', 'bangla'], 'bn', {
    head: 'নিম ও হলুদ সাবান', sub: 'হাতে তৈরি, প্রাকৃতিক উপাদানে', items: ['ওজন|১০০ গ্রাম', 'তৈরি|জানু ২০২৭', 'দাম|৳১৮০'], brand: 'সবুজ কুটির', icon: 'lucide:droplet',
  }),
  lb('lb3-kraft-spice', 'c3LabelKraft', 'terracotta', 'alfa-worksans', ['Spice blend label', 'মসলার লেবেল'], ['label', 'spice', 'food'], 'en', {
    head: 'Kala Bhuna Masala', sub: 'Chattogram style beef blend', items: ['Weight|200 g', 'Heat|Medium', 'Price|৳220'], brand: 'Mashla Ghor', icon: 'lucide:flame',
  }),
  lb('lb3-ship-fcommerce-bn', 'c3LabelShip', 'coral', 'hind-poppins', ['Online shop shipping label (Bangla)', 'অনলাইন শপের শিপিং লেবেল'], ['label', 'shipping', 'f-commerce', 'bangla'], 'bn', {
    brand: 'শাড়িবাড়ি অনলাইন', kicker: 'হোম ডেলিভারি', place: 'শাড়িবাড়ি, বাড়ি ৪, রোড ২, মিরপুর ১১, ঢাকা · ০১৭০০-০০০০০০', sub: 'নাসরিন আক্তার\nবাসা ১২, খাদিম পাড়া, সিলেট ৩১০০\n০১৮০০-০০০০০০', note: '#SB-27-1043', price: 'ক্যাশ অন ডেলিভারি ৳২,৪৫০', labels: { from: 'প্রেরক', to: 'প্রাপক', order: 'অর্ডার নং' },
  }),
  lb('lb3-ship-store', 'c3LabelShip', 'midnight', 'grotesk-plex', ['Shipping label', 'শিপিং লেবেল'], ['label', 'shipping', 'e-commerce'], 'en', {
    brand: 'Gadget Ghor', kicker: 'Express · 24h', place: 'Gadget Ghor, Level 4, Multiplan Center, Dhaka 1205', sub: 'Tanvir Ahmed\nFlat 3B, Road 7, Nasirabad H/S\nChattogram 4000 · 01700-000000', note: '#GG-88217', price: 'PAID', labels: { from: 'FROM', to: 'SHIP TO', order: 'ORDER' },
  }),
  lb('lb3-ship-bakery', 'c3LabelShip', 'blush', 'poppins-dmsans', ['Cake delivery label', 'কেক ডেলিভারি লেবেল'], ['label', 'delivery', 'bakery'], 'en', {
    brand: 'Sugar & Spoon', kicker: 'Keep upright', place: 'Sugar & Spoon Bakery, Lake Circus, Kalabagan, Dhaka', sub: 'Mitu Rahman\nHouse 22, Road 3, Banani\nDhaka 1213 · 01900-000000', note: '#CAKE-0214', price: 'COD ৳1,850', labels: { from: 'FROM', to: 'DELIVER TO', order: 'ORDER' },
  }),
  lb('lb3-sticker-thanks', 'c3LabelSticker', 'blush', 'cormorant-vibes', ['Thank-you sticker', 'ধন্যবাদ স্টিকার'], ['label', 'sticker', 'thank you', 'packaging'], 'en', {
    head: 'Thank you for your order', sub: 'Made with love, packed with care', brand: '@kantha.stories', icon: 'noto:red-heart',
  }),
  lb('lb3-sticker-bn', 'c3LabelSticker', 'mint', 'galada-hind', ['Thank-you sticker (Bangla)', 'ধন্যবাদ স্টিকার (বাংলা)'], ['label', 'sticker', 'thank you', 'bangla'], 'bn', {
    head: 'কেনাকাটার জন্য ধন্যবাদ', sub: 'আবার আসবেন!', brand: 'রঙিন সুতো', icon: 'noto:wrapped-gift',
  }),
  lb('lb3-sticker-handmade', 'c3LabelSticker', 'sunshine', 'fredoka-nunito', ['Handmade sticker', 'হ্যান্ডমেড স্টিকার'], ['label', 'sticker', 'handmade'], 'en', {
    head: 'Handmade in Bangladesh', sub: 'Small shop, big heart', brand: 'mati.crafts', icon: 'noto:sparkles',
  }),
];

/* ---------------- bookmarks ---------------- */
export const BOOKMARK3: Entry[] = [
  bm('bm3-quote-tagore-bn', 'c3BmQuote', 'forest', 'notoserif-hind', ['Tagore quote bookmark', 'রবীন্দ্রনাথের উক্তির বুকমার্ক'], ['bookmark', 'quote', 'tagore', 'bangla'], 'bn', {
    quote: 'যদি তোর ডাক শুনে কেউ না আসে তবে একলা চলো রে।', author: 'রবীন্দ্রনাথ ঠাকুর', brand: 'পাঠশালা বুক ক্লাব',
  }),
  bm('bm3-quote-read', 'c3BmQuote', 'royal', 'dmserif-dmsans', ['Reading quote bookmark', 'পড়ার উক্তির বুকমার্ক'], ['bookmark', 'quote', 'reading'], 'en', {
    quote: 'One more chapter, then sleep. Probably.', author: 'Every reader, every night', brand: 'Boighor Books',
  }),
  bm('bm3-photo-library', 'c3BmPhoto', 'paper', 'playfair-lato', ['Library bookmark with photo', 'লাইব্রেরির ছবিসহ বুকমার্ক'], ['bookmark', 'library', 'photo'], 'en', {
    kicker: 'City Library', head: 'Return by', sub: 'Borrow up to 4 books for 14 days. Renew online at citylibrary.example', labels: { photo: 'books' },
  }),
  bm('bm3-photo-tea-bn', 'c3BmPhoto', 'mint', 'tiro-noto', ['Tea garden bookmark', 'চা-বাগানের বুকমার্ক'], ['bookmark', 'tea', 'photo', 'bangla'], 'bn', {
    kicker: 'বইয়ের সাথে', head: 'এক কাপ চা আর একটি অধ্যায়', sub: 'পড়া থামালে এখানে রাখুন।', labels: { photo: 'tea' },
  }),
  bm('bm3-log-reading', 'c3BmLog', 'coral', 'poppins-dmsans', ['Reading log bookmark', 'রিডিং লগ বুকমার্ক'], ['bookmark', 'reading log', 'tracker'], 'en', {
    head: 'My reading list', brand: '5 books this term', icon: 'lucide:book-open',
  }),
  bm('bm3-log-bn', 'c3BmLog', 'sky', 'baloo-hind', ['Reading log bookmark (Bangla)', 'বই পড়ার হিসাব বুকমার্ক'], ['bookmark', 'reading log', 'kids', 'bangla'], 'bn', {
    head: 'আমার পড়া বই', brand: 'শিশু পাঠাগার', labels: { fields: 'বইয়ের নাম|শুরু|শেষ' }, icon: 'lucide:library',
  }),
  bm('bm3-pattern-owner-bn', 'c3BmPattern', 'crimson', 'galada-hind', ['"This book belongs to" bookmark (alpana)', 'এই বইটি যার, আলপনা বুকমার্ক'], ['bookmark', 'alpana', 'bangla', 'name'], 'bn', {
    kicker: 'এই বইটি যার', head: 'নাম লিখুন', sub: 'পড়া শেষে ফেরত দেবেন',
  }),
  bm('bm3-pattern-owner', 'c3BmPattern', 'ocean', 'cormorant-vibes', ['"This book belongs to" bookmark', 'বইয়ের মালিকানা বুকমার্ক'], ['bookmark', 'pattern', 'name'], 'en', {
    kicker: 'This book belongs to', head: 'Your name', sub: 'Please return when you are done',
  }),
];

/* ---------------- envelopes ---------------- */
export const ENVELOPE3: Entry[] = [
  ev('ev3-corp-law', 'c3EnvCorporate', 'ivory', 'dmserif-dmsans', ['Law firm envelope', 'আইন প্রতিষ্ঠানের খাম'], ['envelope', 'corporate', 'law'], 'en', {
    brand: 'Haque & Associates', place: 'Suite 7B, Paltan Tower, Dhaka 1000', phone: '+880 1700 000000', web: 'haquelaw.example', sub: 'Advocates · Supreme Court of Bangladesh', labels: { to: 'To' }, icon: 'lucide:scale',
  }),
  ev('ev3-corp-school-bn', 'c3EnvCorporate', 'forest', 'notoserif-hind', ['School envelope (Bangla)', 'বিদ্যালয়ের খাম'], ['envelope', 'school', 'official', 'bangla'], 'bn', {
    brand: 'শাপলা উচ্চ বিদ্যালয়', place: 'কলেজ রোড, ময়মনসিংহ', phone: '০১৭০০-০০০০০০', web: 'shapla.example', sub: 'স্থাপিত ১৯৬৮ · ইআইআইএন ১১২২৩৩', labels: { to: 'প্রাপক' }, icon: 'lucide:school',
  }),
  ev('ev3-wed-classic', 'c3EnvWedding', 'blush', 'cormorant-vibes', ['Wedding invitation envelope', 'বিয়ের কার্ডের খাম'], ['envelope', 'wedding', 'invitation'], 'en', {
    kicker: 'You are invited', head: 'Ayesha & Rahat', note: 'AR',
  }),
  ev('ev3-wed-bn', 'c3EnvWedding', 'crimson', 'galada-hind', ['Wedding envelope (Bangla)', 'বিয়ের খাম (বাংলা)'], ['envelope', 'wedding', 'bangla'], 'bn', {
    kicker: 'শুভ বিবাহ', head: 'অনন্যা ও সৌমিক', note: 'অ',
  }),
  ev('ev3-band-studio', 'c3EnvBand', 'royal', 'grotesk-plex', ['Design studio envelope', 'ডিজাইন স্টুডিওর খাম'], ['envelope', 'studio', 'brand'], 'en', {
    brand: 'Pixelbay Studio', sub: 'Brand · Print · Digital', place: 'Road 11, Banani, Dhaka', web: 'pixelbay.example', labels: { to: 'Deliver to' }, icon: 'lucide:pen-tool',
  }),
  ev('ev3-band-clinic-bn', 'c3EnvBand', 'mint', 'hind-poppins', ['Clinic envelope (Bangla)', 'ক্লিনিকের খাম'], ['envelope', 'clinic', 'medical', 'bangla'], 'bn', {
    brand: 'নিরাময় ডায়াগনস্টিক', sub: 'রিপোর্ট ও প্রেসক্রিপশন', place: 'স্টেশন রোড, রংপুর', web: 'niramoy.example', labels: { to: 'রোগীর নাম ও ঠিকানা' }, icon: 'lucide:stethoscope',
  }),
  ev('ev3-gift-salami-bn', 'c3EnvGift', 'emerald', 'baloo-hind', ['Eid salami envelope', 'ঈদ সালামির খাম'], ['envelope', 'eid', 'salami', 'bangla'], 'bn', {
    head: 'ঈদ সালামি', sub: 'ঈদের খুশিতে ছোট্ট উপহার', labels: { fields: 'প্রতি|হতে' },
  }),
  ev('ev3-gift-eid', 'c3EnvGift', 'royal', 'cinzel-garamond', ['Eid gift envelope', 'ঈদ উপহারের খাম'], ['envelope', 'eid', 'gift'], 'en', {
    head: 'Eid Mubarak', sub: 'A little something for your Eid', labels: { fields: 'To|From' },
  }),
];

/* ---------------- T-shirt prints ---------------- */
export const TSHIRT3: Entry[] = [
  ts('ts3-badge-cycling', 'c3TeeBadge', 'forest', 'oswald-sourcesans', ['Cycling club T-shirt', 'সাইক্লিং ক্লাবের টি-শার্ট'], ['tshirt', 'cycling', 'club'], 'en', {
    kicker: 'DHAKA RIDERS', head: 'Sunday 60K', note: 'EST. 2019', sub: 'Pedal · Chai · Repeat', icon: 'lucide:bike',
  }),
  ts('ts3-badge-cricket-bn', 'c3TeeBadge', 'flag', 'anek-montserrat', ['Cricket team T-shirt (Bangla)', 'ক্রিকেট দলের টি-শার্ট'], ['tshirt', 'cricket', 'team', 'bangla'], 'bn', {
    kicker: 'পাড়ার ক্রিকেট', head: 'টাইগার একাদশ', note: '২০২৭', sub: 'শীতকালীন কাপ চ্যাম্পিয়নস', icon: 'lucide:trophy',
  }),
  ts('ts3-badge-trek', 'c3TeeBadge', 'terracotta', 'alfa-worksans', ['Trekking group T-shirt', 'ট্রেকিং দলের টি-শার্ট'], ['tshirt', 'trekking', 'travel'], 'en', {
    kicker: 'HILL TRACTS', head: 'Trek Crew', note: '2027', sub: 'Keokradong · Nafakhum · Amiakhum', icon: 'lucide:mountain',
  }),
  ts('ts3-stack-dhaka', 'c3TeeStack', 'mono', 'anton-roboto', ['City name T-shirt', 'শহরের নামের টি-শার্ট'], ['tshirt', 'city', 'dhaka', 'typography'], 'en', {
    head: 'DHAKA', sub: '23.8103° N, 90.4125° E', kicker: 'City of rickshaws',
  }),
  ts('ts3-stack-bangla-bn', 'c3TeeStack', 'boishakh', 'galada-hind', ['Bangla word T-shirt', 'বাংলা শব্দের টি-শার্ট'], ['tshirt', 'bangla', 'typography', 'ekushey'], 'bn', {
    head: 'বাংলা', sub: 'আমার ভাষা, আমার গর্ব', kicker: 'মায়ের ভাষা',
  }),
  ts('ts3-stack-coffee', 'c3TeeStack', 'coral', 'bebas-inter', ['Coffee lover T-shirt', 'কফি প্রেমীর টি-শার্ট'], ['tshirt', 'coffee', 'typography'], 'en', {
    head: 'COFFEE', sub: 'but first, coffee', kicker: 'Brewed daily',
  }),
  ts('ts3-sunset-cox', 'c3TeeSunset', 'sunshine', 'cormorant-vibes', ["Cox's Bazar sunset T-shirt", 'কক্সবাজার সূর্যাস্ত টি-শার্ট'], ['tshirt', 'beach', 'travel', 'retro'], 'en', {
    head: "Cox's Bazar", sub: 'The longest beach · Summer 2027',
  }),
  ts('ts3-sunset-kuakata-bn', 'c3TeeSunset', 'coral', 'galada-hind', ['Kuakata sunset T-shirt (Bangla)', 'কুয়াকাটা সূর্যাস্ত টি-শার্ট'], ['tshirt', 'beach', 'travel', 'bangla'], 'bn', {
    head: 'কুয়াকাটা', sub: 'সাগরকন্যা · সূর্যোদয় ও সূর্যাস্ত',
  }),
  ts('ts3-sunset-chill', 'c3TeeSunset', 'lavender', 'fredoka-nunito', ['Weekend mood T-shirt', 'উইকেন্ড মুড টি-শার্ট'], ['tshirt', 'retro', 'weekend'], 'en', {
    head: 'Weekend', sub: 'Out of office, into the sun',
  }),
  ts('ts3-varsity-batch', 'c3TeeVarsity', 'royal', 'alfa-worksans', ['Batch T-shirt (varsity)', 'ব্যাচ টি-শার্ট'], ['tshirt', 'batch', 'university', 'varsity'], 'en', {
    kicker: 'CSE', note: '27', head: 'Graduating Batch', sub: 'Northbank University · Est. 2023',
  }),
  ts('ts3-varsity-rag-bn', 'c3TeeVarsity', 'crimson', 'anek-montserrat', ['Rag day T-shirt (Bangla)', 'র‍্যাগ ডে টি-শার্ট'], ['tshirt', 'rag day', 'batch', 'bangla'], 'bn', {
    kicker: 'এসএসসি', note: '২৭', head: 'র‍্যাগ ডে', sub: 'শেষ বেঞ্চের বন্ধুরা · নবারুণ উচ্চ বিদ্যালয়',
  }),
  ts('ts3-varsity-family', 'c3TeeVarsity', 'mint', 'oswald-sourcesans', ['Family reunion T-shirt', 'পারিবারিক পুনর্মিলনী টি-শার্ট'], ['tshirt', 'family', 'reunion'], 'en', {
    kicker: 'CHOWDHURY', note: '50', head: 'Family Reunion', sub: 'Fifty years in Sylhet · 1977–2027',
  }),
];

export const PRINT3_PACKS: Entry[][] = [INVITATION3, WEDDING3, GREETING3, POSTCARD3, CERTIFICATE3, IDCARD3, LABEL3, BOOKMARK3, ENVELOPE3, TSHIRT3];
