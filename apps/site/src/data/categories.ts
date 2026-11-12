/**
 * Template gallery categories: short, hand-written copy for each `/templates/<id>/` page (EN + BN).
 * `id` = TemplateCategory.id from `/templates/index.json` (WP5). Categories that exist in the index but
 * not here still get a page with a generic intro (see `categoryCopy`).
 */
import { MAKERS } from './makers';

export interface CategoryCopy {
  /** plural label used in titles and headings, e.g. "Facebook post templates" */
  h: string;
  /** one or two sentences, unique per category */
  intro: string;
}
export interface CategoryEntry { id: string; en: CategoryCopy; bn: CategoryCopy }

export const CATEGORY_COPY: CategoryEntry[] = [
  {
    id: 'facebook-post',
    en: { h: 'Facebook post templates', intro: 'Square posts for pages, groups and shops: offers, notices, tips and greetings. Each one opens at 1080 × 1080 px, so the text stays sharp in the feed.' },
    bn: { h: 'ফেসবুক পোস্ট টেমপ্লেট', intro: 'পেজ, গ্রুপ আর দোকানের জন্য স্কয়ার পোস্ট: অফার, নোটিশ, টিপস আর শুভেচ্ছা। প্রতিটা খোলে ১০৮০ × ১০৮০ পিক্সেলে, তাই ফিডে লেখা ঝকঝকে থাকে।' },
  },
  {
    id: 'instagram-post',
    en: { h: 'Instagram post templates', intro: 'Clean layouts for product drops, menus, quotes and announcements, sized for the Instagram grid. Swap the colours to match your brand in a click.' },
    bn: { h: 'ইনস্টাগ্রাম পোস্ট টেমপ্লেট', intro: 'নতুন পণ্য, মেনু, উক্তি আর ঘোষণার জন্য পরিচ্ছন্ন লেআউট, ইনস্টাগ্রাম গ্রিডের মাপে। এক ক্লিকে রং বদলে নিজের ব্র্যান্ডের সঙ্গে মিলিয়ে নিন।' },
  },
  {
    id: 'story',
    en: { h: 'Story templates', intro: 'Tall 9:16 designs for Instagram, Facebook and WhatsApp stories. Important text sits away from the top and bottom edges, where the app draws its own buttons.' },
    bn: { h: 'স্টোরি টেমপ্লেট', intro: 'ইনস্টাগ্রাম, ফেসবুক আর হোয়াটসঅ্যাপ স্টোরির জন্য লম্বা ৯:১৬ ডিজাইন। জরুরি লেখা ওপর-নিচের কিনারা থেকে দূরে রাখা, যেখানে অ্যাপ নিজের বোতাম বসায়।' },
  },
  {
    id: 'youtube-thumbnail',
    en: { h: 'YouTube thumbnail templates', intro: 'Bold 1280 × 720 thumbnails with big, readable titles — made to stand out at the small size people actually see in search and suggestions.' },
    bn: { h: 'ইউটিউব থাম্বনেইল টেমপ্লেট', intro: 'বড়, পড়ার মতো শিরোনামসহ ১২৮০ × ৭২০ থাম্বনেইল — সার্চ আর সাজেশনে যে ছোট মাপে দেখা যায়, সেখানেও যেন চোখে পড়ে।' },
  },
  {
    id: 'poster',
    en: { h: 'Poster templates', intro: 'A3 posters for events, classes and campaigns, set up at 300 dpi for printing. Download a print PDF or a PNG for sharing online.' },
    bn: { h: 'পোস্টার টেমপ্লেট', intro: 'অনুষ্ঠান, কোচিং আর প্রচারণার জন্য A3 পোস্টার, ছাপার জন্য ৩০০ ডিপিআই-তে তৈরি। প্রিন্টের PDF বা অনলাইনে দেওয়ার PNG ডাউনলোড করুন।' },
  },
  {
    id: 'flyer',
    en: { h: 'Flyer templates', intro: 'A5 flyers for shops, tuition centres and services, with room for prices, a map line and a phone number. Ready for a local print shop.' },
    bn: { h: 'ফ্লায়ার টেমপ্লেট', intro: 'দোকান, কোচিং সেন্টার আর সেবার জন্য A5 ফ্লায়ার, দাম, ঠিকানা আর ফোন নম্বরের জায়গাসহ। পাড়ার প্রেসে ছাপানোর জন্য প্রস্তুত।' },
  },
  {
    id: 'invitation',
    en: { h: 'Invitation templates', intro: 'Invitation cards for parties, milad, aqiqah, openings and family events. Change the names, date and venue, then print or send it on WhatsApp.' },
    bn: { h: 'দাওয়াত কার্ড টেমপ্লেট', intro: 'পার্টি, মিলাদ, আকিকা, উদ্বোধন আর পারিবারিক অনুষ্ঠানের দাওয়াত কার্ড। নাম, তারিখ আর স্থান বদলে ছাপান বা হোয়াটসঅ্যাপে পাঠান।' },
  },
  {
    id: 'wedding',
    en: { h: 'Wedding card templates', intro: 'Wedding and reception cards with elegant type and ornaments drawn for this site. Bangla and English versions, 5 × 7 in for print.' },
    bn: { h: 'বিয়ের কার্ড টেমপ্লেট', intro: 'বিয়ে আর বউভাতের কার্ড, সুন্দর লেখা আর এই সাইটের জন্য আঁকা অলংকারে। বাংলা ও ইংরেজি সংস্করণ, ছাপার জন্য ৫ × ৭ ইঞ্চি।' },
  },
  {
    id: 'business-card',
    en: { h: 'Business card templates', intro: 'Two-sided business cards (front and back) at 85 × 55 mm. Put your name, role, phone and a QR code; export a print PDF with bleed.' },
    bn: { h: 'বিজনেস কার্ড টেমপ্লেট', intro: 'দুই পাশের বিজনেস কার্ড (সামনে ও পেছনে), ৮৫ × ৫৫ মিমি। নাম, পদ, ফোন আর একটা QR কোড বসান; ব্লিডসহ প্রিন্টের PDF নিন।' },
  },
  {
    id: 'resume',
    en: { h: 'CV and resume templates', intro: 'A4 CVs with clear sections for experience, education and skills. Plain enough for job portals, neat enough to print and hand over.' },
    bn: { h: 'সিভি ও রিজিউমি টেমপ্লেট', intro: 'অভিজ্ঞতা, শিক্ষা আর দক্ষতার পরিষ্কার অংশসহ A4 সিভি। জব পোর্টালের জন্য যথেষ্ট সাদামাটা, ছাপিয়ে হাতে দেওয়ার মতো গোছানো।' },
  },
  {
    id: 'certificate',
    en: { h: 'Certificate templates', intro: 'Landscape A4 certificates for courses, competitions and volunteers, with borders and seals drawn as vectors so they print crisply.' },
    bn: { h: 'সনদপত্র টেমপ্লেট', intro: 'কোর্স, প্রতিযোগিতা আর স্বেচ্ছাসেবকদের জন্য আড়াআড়ি A4 সনদপত্র; বর্ডার আর সিল ভেক্টরে আঁকা, তাই ছাপায় ঝকঝকে আসে।' },
  },
  {
    id: 'quote',
    en: { h: 'Quote card templates', intro: 'Quote cards for motivation, poetry and sayings, in English and Bangla. Paste your own line; the layout keeps it balanced.' },
    bn: { h: 'উক্তি কার্ড টেমপ্লেট', intro: 'অনুপ্রেরণা, কবিতা আর বাণীর জন্য উক্তি কার্ড, বাংলা ও ইংরেজিতে। নিজের লাইন বসান; লেআউট সেটাকে সুন্দরভাবে সাজিয়ে রাখে।' },
  },
  {
    id: 'banner',
    en: { h: 'Web banner templates', intro: 'Wide banners for websites, online shops and ads at 1200 × 628 px, with a clear headline area and a button-style call to action.' },
    bn: { h: 'ওয়েব ব্যানার টেমপ্লেট', intro: 'ওয়েবসাইট, অনলাইন শপ আর বিজ্ঞাপনের জন্য ১২০০ × ৬২৮ পিক্সেলের চওড়া ব্যানার, স্পষ্ট শিরোনাম আর বোতামের মতো কল-টু-অ্যাকশনসহ।' },
  },
  {
    id: 'logo',
    en: { h: 'Logo templates', intro: 'Simple logo starting points made from shapes, icons and type. Edit the name, pick your colours and export a transparent PNG or SVG.' },
    bn: { h: 'লোগো টেমপ্লেট', intro: 'আকৃতি, আইকন আর লেখা দিয়ে বানানো সহজ লোগোর শুরু। নাম বদলান, রং বাছুন, তারপর স্বচ্ছ PNG বা SVG এক্সপোর্ট করুন।' },
  },
  {
    id: 'presentation',
    en: { h: 'Presentation templates', intro: 'Five-slide 16:9 decks for class talks, pitches and reports. Add slides from the page strip and export the whole deck as a PDF.' },
    bn: { h: 'প্রেজেন্টেশন টেমপ্লেট', intro: 'ক্লাসের উপস্থাপনা, পিচ আর রিপোর্টের জন্য পাঁচ স্লাইডের ১৬:৯ ডেক। পেজ স্ট্রিপ থেকে স্লাইড যোগ করুন, পুরো ডেক PDF করে নিন।' },
  },
  {
    id: 'eid',
    en: { h: 'Eid card templates', intro: 'Eid ul-Fitr and Eid ul-Adha greetings with moons, lanterns and arches drawn for this site. Add your family or shop name and share.' },
    bn: { h: 'ঈদ কার্ড টেমপ্লেট', intro: 'চাঁদ, লণ্ঠন আর তোরণের নকশায় ঈদুল ফিতর ও ঈদুল আজহার শুভেচ্ছা, এই সাইটের জন্য আঁকা। পরিবার বা দোকানের নাম বসিয়ে শেয়ার করুন।' },
  },
  {
    id: 'pohela-boishakh',
    en: { h: 'Pohela Boishakh templates', intro: 'Bangla New Year greetings in red and white, with alpana patterns, hilsa and folk borders. শুভ নববর্ষ, ready to post.' },
    bn: { h: 'পহেলা বৈশাখ টেমপ্লেট', intro: 'লাল-সাদায় নববর্ষের শুভেচ্ছা, আলপনা, ইলিশ আর লোকজ বর্ডারের নকশায়। শুভ নববর্ষ — পোস্ট করার জন্য তৈরি।' },
  },
  {
    id: 'announcement',
    en: { h: 'Announcement templates', intro: 'Notices for closures, new timings, results, admissions and meetings. Big, clear headings so the message is read in one glance.' },
    bn: { h: 'ঘোষণা টেমপ্লেট', intro: 'বন্ধের খবর, নতুন সময়সূচি, ফলাফল, ভর্তি আর সভার নোটিশ। বড়, স্পষ্ট শিরোনাম, যাতে এক নজরেই বার্তা পড়া যায়।' },
  },
  {
    id: 'sale',
    en: { h: 'Sale and discount templates', intro: 'Price-drop posts, flash sales and combo offers with space for the old and new price. Made for Facebook shops and small businesses.' },
    bn: { h: 'সেল ও ছাড়ের টেমপ্লেট', intro: 'দাম কমার পোস্ট, ফ্ল্যাশ সেল আর কম্বো অফার, আগের ও নতুন দামের জায়গাসহ। ফেসবুক শপ আর ছোট ব্যবসার জন্য বানানো।' },
  },
  {
    id: 'event-ticket',
    en: { h: 'Event ticket templates', intro: 'Tickets and passes for concerts, seminars and fairs with a tear-off stub, seat and serial fields. Print several on one sheet.' },
    bn: { h: 'ইভেন্ট টিকিট টেমপ্লেট', intro: 'কনসার্ট, সেমিনার আর মেলার টিকিট ও পাস, ছিঁড়ে নেওয়ার অংশ, আসন আর সিরিয়াল নম্বরের জায়গাসহ। এক পাতায় কয়েকটা ছাপান।' },
  },
  {
    id: 'linkedin-banner',
    en: { h: 'LinkedIn banner templates', intro: 'Profile banners at 1584 × 396 px for freelancers, students and companies. The left side is kept calm, where your profile photo overlaps.' },
    bn: { h: 'লিংকডইন ব্যানার টেমপ্লেট', intro: 'ফ্রিল্যান্সার, শিক্ষার্থী আর প্রতিষ্ঠানের জন্য ১৫৮৪ × ৩৯৬ পিক্সেলের প্রোফাইল ব্যানার। বাঁ দিক ফাঁকা রাখা, যেখানে প্রোফাইল ছবি বসে।' },
  },
  {
    id: 'x-header',
    en: { h: 'X header templates', intro: 'Headers for X (Twitter) profiles at 1500 × 500 px. Keep your tagline in the centre band, which shows on both phone and desktop.' },
    bn: { h: 'এক্স হেডার টেমপ্লেট', intro: 'এক্স (টুইটার) প্রোফাইলের ১৫০০ × ৫০০ পিক্সেলের হেডার। ট্যাগলাইন মাঝের অংশে রাখুন, যা ফোন ও কম্পিউটার দুটোতেই দেখা যায়।' },
  },
  {
    id: 'condolence',
    en: { h: 'Condolence templates', intro: 'Quiet, respectful designs for condolence and remembrance notices, in muted colours with space for a name, dates and a short prayer.' },
    bn: { h: 'শোকবার্তা টেমপ্লেট', intro: 'শোকবার্তা আর স্মরণসভার জন্য শান্ত, সম্মানজনক ডিজাইন, নরম রঙে; নাম, তারিখ আর ছোট দোয়ার জায়গাসহ।' },
  },
  {
    id: 'birthday',
    en: { h: 'Birthday templates', intro: 'Birthday wishes and party posts with balloons and confetti we drew ourselves. Add a photo frame and the person’s name.' },
    bn: { h: 'জন্মদিনের টেমপ্লেট', intro: 'নিজেদের আঁকা বেলুন আর কনফেটিতে জন্মদিনের শুভেচ্ছা ও পার্টির পোস্ট। ছবির ফ্রেম আর মানুষটার নাম যোগ করুন।' },
  },
  {
    id: 'victory-day',
    en: { h: 'Victory Day templates', intro: 'Designs for 16 December in green and red, with the national memorial and flag motifs, in Bangla and English.' },
    bn: { h: 'বিজয় দিবসের টেমপ্লেট', intro: '১৬ ডিসেম্বরের জন্য সবুজ-লালে ডিজাইন, জাতীয় স্মৃতিসৌধ আর পতাকার মোটিফে, বাংলা ও ইংরেজিতে।' },
  },
  {
    id: 'ekushey-february',
    en: { h: 'Ekushey February templates', intro: 'International Mother Language Day designs with the Shaheed Minar and Bangla type, for schools, clubs and pages.' },
    bn: { h: 'একুশে ফেব্রুয়ারির টেমপ্লেট', intro: 'শহীদ মিনার আর বাংলা হরফের নকশায় আন্তর্জাতিক মাতৃভাষা দিবসের ডিজাইন, স্কুল, ক্লাব আর পেজের জন্য।' },
  },
  {
    id: 'durga-puja',
    en: { h: 'Durga Puja templates', intro: 'Sharodiya greetings with diya, lotus and kash-flower art. Write শুভ বিজয়া or your puja committee’s name and share.' },
    bn: { h: 'দুর্গাপূজার টেমপ্লেট', intro: 'প্রদীপ, পদ্ম আর কাশফুলের নকশায় শারদীয় শুভেচ্ছা। শুভ বিজয়া বা আপনার পূজা কমিটির নাম লিখে শেয়ার করুন।' },
  },
  {
    id: 'independence-day',
    en: { h: 'Independence Day templates', intro: 'Designs for 26 March with flag and sunrise motifs, for offices, schools and community pages.' },
    bn: { h: 'স্বাধীনতা দিবসের টেমপ্লেট', intro: '২৬ মার্চের জন্য পতাকা আর সূর্যোদয়ের মোটিফে ডিজাইন, অফিস, স্কুল আর কমিউনিটি পেজের জন্য।' },
  },
];

const byId = new Map(CATEGORY_COPY.map((c) => [c.id, c]));

export function categoryCopy(id: string, lang: 'en' | 'bn', name: { en: string; bn: string }): CategoryCopy {
  const c = byId.get(id);
  if (c) return c[lang];
  return lang === 'bn'
    ? { h: `${name.bn} টেমপ্লেট`, intro: `${name.bn}-এর জন্য মৌলিক, এডিটযোগ্য টেমপ্লেট। যেকোনোটায় ক্লিক করলে এডিটরে খুলবে।` }
    : { h: `${name.en} templates`, intro: `Original, editable ${name.en.toLowerCase()} templates. Click any design to open it in the editor.` };
}

/** Maker page for a category, if one exists (links "size guide & tips"). */
export const makerForCategory = (id: string) => MAKERS.find((m) => m.cat === id);
