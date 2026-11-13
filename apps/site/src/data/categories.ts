/**
 * Template gallery categories: short, hand-written copy for each `/templates/<id>/` page (EN + BN).
 * `id` = TemplateCategory.id from `/templates/index.json` (WP5). Categories that exist in the index but
 * not here still get a page with a generic intro (see `categoryCopy`).
 */
import { liveMakers } from '../lib/makers';

export interface CategoryCopy {
  /** plural label used in titles and headings, e.g. "Facebook post templates" */
  h: string;
  /** one or two sentences, unique per category */
  intro: string;
}
export interface CategoryEntry { id: string; en: CategoryCopy; bn?: CategoryCopy }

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

/** English-only copy (taxonomy v1.2–v1.5 categories; the site is English since WP15). Unique per category, no counts. */
const en = (id: string, h: string, intro: string): CategoryEntry => ({ id, en: { h, intro } });
CATEGORY_COPY.push(
  // Social media
  en('youtube-banner', 'YouTube channel art templates', 'Channel banners that keep your name and schedule inside the safe area, so they read on TV, desktop and phone alike.'),
  en('facebook-cover', 'Facebook cover templates', 'Wide covers for pages, groups and events. Key text sits in the centre, where phones and desktops both show it.'),
  en('linkedin-post', 'LinkedIn post templates', 'Professional square posts for milestones, tips, case studies and company news that look at home in a business feed.'),
  en('x-post', 'X post templates', 'Images for posts on X: quick announcements, stats, quotes and threads, sized so nothing important is cropped in the timeline.'),
  en('pinterest-pin', 'Pinterest pin templates', 'Tall 2:3 pins for recipes, tutorials, lists and shop products, with big titles that stay readable in a busy grid.'),
  en('podcast-cover', 'Podcast cover templates', 'Square cover art for shows and episodes. Bold titles that still read as a tiny icon in a podcast app.'),
  en('meme', 'Meme templates', 'Our own original meme layouts with top-and-bottom captions, reaction panels and comparison grids. Drop in your picture and joke.'),
  en('carousel', 'Carousel post templates', 'Multi-slide posts for Instagram and LinkedIn: tips, step-by-step guides and stories that people swipe through to the end.'),
  en('album-cover', 'Album cover templates', 'Square artwork for singles, albums, mixtapes and playlists — moody photos, bold type and abstract art in every genre.'),
  en('hiring', "We're hiring templates", 'Job posts that list the role, the perks and how to apply in one glance, for LinkedIn, Facebook and stories.'),
  // Business & marketing
  en('rollup-banner', 'Roll-up banner templates', 'Tall pull-up banners for fairs, lobbies and events, with the logo high up and the message at eye level.'),
  en('brochure', 'Brochure templates', 'Tri-fold and bi-fold brochures for services, schools, clinics and tours, laid out panel by panel with room for photos.'),
  en('menu', 'Menu templates', 'Restaurant, café and takeaway menus with clear sections and prices. Change a dish or a price in seconds and print again.'),
  en('price-list', 'Price list templates', 'Service and product price lists for salons, studios, tailors and shops — tidy columns that customers understand at once.'),
  en('coupon', 'Coupon & gift voucher templates', 'Discount coupons and gift vouchers with space for a code, an expiry date and the fine print.'),
  en('letterhead', 'Letterhead templates', 'Company letterheads with a clean header and footer for your logo, address and contacts. Print on A4 or export a PDF.'),
  en('invoice', 'Invoice templates', 'Invoices and bills with item tables, totals and payment details, ready to fill in and save as a PDF.'),
  en('email-header', 'Email header templates', 'Wide banners for newsletters and announcements that load fast and look sharp at the top of an email.'),
  en('infographic', 'Infographic templates', 'Timelines, comparisons, steps and statistics turned into tall visuals that explain an idea at a glance.'),
  en('display-ad', 'Display ad templates', 'Web banner ads in the common sizes — rectangles, leaderboards, skyscrapers and mobile banners — with a clear offer and button.'),
  en('blog-graphic', 'Blog banner templates', 'Featured images and header graphics for blog posts and articles, with the title large enough to read in a link preview.'),
  en('product-photo', 'Product image templates', 'Clean product shots for online shops and marketplaces: soft backdrops, badges, prices and feature call-outs.'),
  en('digital-signage', 'Digital signage & menu board templates', 'Landscape and portrait screens for menu boards, lobbies, waiting rooms and shop windows, readable from across the room.'),
  en('proposal', 'Proposal & one-pager templates', 'Business proposals and one-page summaries that present the problem, the plan, the price and the next step clearly.'),
  en('media-kit', 'Media kit & rate card templates', 'Creator and brand media kits with audience facts, past work and rates, for sponsors and partners.'),
  // Print & cards
  en('greeting-card', 'Greeting card templates', 'Cards for thanks, congratulations, get well and every occasion in between. Write your own message inside.'),
  en('postcard', 'Postcard templates', 'Postcards for travel memories, shop promotions and invitations, with a front design and room to write.'),
  en('id-card', 'ID card templates', 'Staff, student and event ID cards with a photo frame, name, role and number fields, at card size for printing.'),
  en('label', 'Label & sticker templates', 'Product labels, jar stickers, price tags and round seals for handmade goods, food and packaging.'),
  en('bookmark', 'Bookmark templates', 'Long, narrow bookmarks for libraries, book fairs, schools and gifts, with quotes, patterns and reading logs.'),
  en('envelope', 'Envelope templates', 'Business and invitation envelopes with your logo and return address, matched to your letterhead or card.'),
  en('tshirt', 'T-shirt design templates', 'Print-ready T-shirt graphics for teams, events, brands and causes: slogans, badges and illustrated designs.'),
  en('gift-card', 'Gift card & tag templates', 'Gift cards for shops and services plus little gift tags for presents, with space for an amount and a note.'),
  en('thank-you-card', 'Thank-you card templates', 'Thank-you cards for customers, guests, teachers and friends — warm designs with a short, sincere message.'),
  en('save-the-date', 'Save the date templates', 'Save-the-date cards for weddings, parties and events: the names, the date and the city, beautifully set.'),
  en('door-hanger', 'Door hanger templates', 'Door hangers for hotels, rentals and local services, with a die-cut hole at the top and a clear message below.'),
  en('table-card', 'Table & place card templates', 'Table numbers, place cards and reserved signs for weddings, dinners and conferences.'),
  en('name-tag', 'Name tag & badge templates', 'Name tags and event badges with large first names, roles and lanyard-friendly layouts.'),
  en('loyalty-card', 'Loyalty & membership card templates', 'Stamp cards and membership cards for cafés, salons and shops that bring customers back.'),
  en('recipe-card', 'Recipe card templates', 'Recipe cards with ingredients, steps, times and servings — for your kitchen, a cookbook or a food blog.'),
  // Documents & education
  en('report-cover', 'Report cover templates', 'Covers for annual reports, project reports, theses and assignments, with title, author and date blocks.'),
  en('newsletter', 'Newsletter templates', 'Newsletters for schools, offices, clubs and communities, with headline stories, columns and event lists.'),
  en('worksheet', 'Worksheet templates', 'Printable worksheets for tracing, maths, reading and colouring, for teachers and parents of young learners.'),
  en('notice', 'Notice templates', 'Official notices for schools, offices and housing societies — clear headings, dates and signature lines.'),
  en('calendar', 'Calendar templates', 'Wall, desk and monthly calendars, dated and undated, for homes, offices and branded giveaways.'),
  en('planner', 'Planner templates', 'Daily, weekly and monthly planners, habit trackers and to-do lists that you can print or fill in on screen.'),
  en('book-cover', 'Book cover templates', 'Front covers for novels, poetry, textbooks and e-books, with strong titles that work as a small thumbnail.'),
  en('newspaper', 'Newspaper & magazine templates', 'Front pages, magazine covers and news layouts with mastheads, columns and pull quotes — every masthead is fictional.'),
  en('cover-letter', 'Cover letter templates', 'Cover letters that match our resume styles: a confident opening, two short paragraphs and your contact details.'),
  en('diagram', 'Mind map & diagram templates', 'Mind maps, flowcharts, org charts, timelines, SWOT grids and journey maps to plan and explain ideas visually.'),
  en('mood-board', 'Mood board templates', 'Collage layouts for colour, style and photo inspiration — for brands, interiors, weddings and fashion projects.'),
  en('storyboard', 'Storyboard templates', 'Frame-by-frame storyboards for videos, ads and animations, with space for shots, notes and timing.'),
  en('flashcard', 'Flashcard templates', 'Study flashcards for words, facts, formulas and languages: a question on the front, the answer on the back.'),
  en('lesson-plan', 'Lesson plan & class schedule templates', 'Lesson plans, class timetables and weekly schedules for teachers, coaching centres and homeschoolers.'),
  en('report-card', 'Report card templates', 'Student report cards and progress reports with subject tables, grades, attendance and teacher remarks.'),
  en('comic', 'Comic strip templates', 'Comic panels and strip layouts with speech bubbles and captions, ready for your own story and drawings.'),
  en('wallpaper', 'Wallpaper templates', 'Phone and desktop wallpapers — calm gradients, patterns, quotes and calendars sized for your screen.'),
  // Occasions & festivals
  en('ramadan', 'Ramadan & iftar templates', 'Ramadan greetings, iftar invitations and sehri timetables with crescent, lantern and geometric art.'),
  en('new-year', 'New Year templates', 'New Year greetings, countdown posts and party invitations with fireworks, glitter and fresh-start messages.'),
  en('christmas', 'Christmas templates', 'Christmas cards, party invites and holiday sale posts with trees, snow, ornaments and warm winter colours.'),
  en('valentine', "Valentine's Day templates", "Valentine's cards, love notes and February offers with hearts, roses and soft romantic palettes."),
  en('halloween', 'Halloween templates', 'Halloween party invitations, costume contests and spooky sale posts with pumpkins, bats and moonlit night skies.'),
  en('thanksgiving', 'Thanksgiving templates', 'Thanksgiving dinner invitations, gratitude cards and seasonal offers in harvest oranges and golds.'),
  en('anniversary', 'Anniversary templates', 'Wedding and work anniversary wishes, celebration invites and milestone posts with elegant details.'),
  en('mothers-day', "Mother's & Father's Day templates", 'Cards and posts to thank mums and dads, with space for a photo and a few heartfelt words.'),
  en('graduation', 'Graduation templates', 'Graduation announcements, party invitations and congratulation posts with caps, diplomas and school colours.'),
  en('baby-shower', 'Baby shower templates', 'Baby shower invitations, gender reveal posts and welcome-baby cards in soft pastels.'),
  en('black-friday', 'Black Friday & Cyber Monday templates', 'High-contrast sale posts, banners and stories for the biggest shopping weekend, with countdowns and bold discounts.'),
  en('back-to-school', 'Back to school templates', 'Back-to-school sales, welcome notices, supply lists and class schedules in bright, cheerful colours.'),
  en('easter', 'Easter templates', 'Easter greetings, egg-hunt invitations and spring offers with pastel eggs, flowers and bunnies.'),
  en('womens-day', "Women's Day templates", "International Women's Day posts celebrating the women who inspire us, with bold type and purple accents."),
  en('lunar-new-year', 'Lunar New Year templates', 'Lunar New Year greetings and offers with lanterns, blossoms and red-and-gold patterns.'),
  en('diwali', 'Diwali templates', 'Diwali greetings and festive offers with glowing diyas, rangoli patterns and warm gold light.'),
  en('holi', 'Holi templates', 'Holi greetings and party posts bursting with colour powder, splashes and playful type.'),
  // Video & animation
  en('video', 'Video templates', 'Animated 16:9 and 9:16 videos — intros, promos, slideshows and countdowns. Edit the text, then download an MP4, WebM or GIF.'),
  en('reel', 'Reel & TikTok video templates', 'Vertical 9:16 videos for Reels, TikTok and Shorts: product drops, tips, recipes and event teasers that move.'),
  en('animated-post', 'Animated post templates', 'Social posts with text and shapes that slide, pop and fade in — export as MP4 or GIF and post them like a video.'),
  en('animated-invitation', 'Video invitation templates', 'Moving invitations for weddings, birthdays and parties that you can send as a short video or GIF in any chat app.'),
  en('logo-animation', 'Animated logo templates', 'Short logo reveals and intros for videos, reels and presentations. Put your own name and colours in the motion.'),
  en('gif-sticker', 'GIF & sticker templates', 'Looping stickers, badges, arrows and reaction faces of our own, to download as GIFs for chats, stories and sites.'),
  en('stream', 'Twitch & streaming templates', 'Stream banners, panels and overlays, plus starting-soon and be-right-back screens for live streamers.'),
  en('virtual-background', 'Video call background templates', 'Backgrounds for Zoom, Meet and Teams calls — tidy offices, calm colours and branded walls that keep the focus on you.'),
);

const byId =new Map(CATEGORY_COPY.map((c) => [c.id, c]));

export function categoryCopy(id: string, lang: 'en' | 'bn', name: { en: string; bn: string }): CategoryCopy {
  const c = byId.get(id);
  if (c) return c[lang] ?? c.en;
  return lang === 'bn'
    ? { h: `${name.bn} টেমপ্লেট`, intro: `${name.bn}-এর জন্য মৌলিক, এডিটযোগ্য টেমপ্লেট। যেকোনোটায় ক্লিক করলে এডিটরে খুলবে।` }
    : { h: `${name.en} templates`, intro: `Original, editable ${name.en.toLowerCase()} templates. Click any design to open it in the editor.` };
}

/** Words that keep their capital letter inside a sentence ("Free Facebook post templates", not "free facebook …"). */
const PROPER = new Set(['Facebook', 'Instagram', 'Pinterest', 'Twitch', 'Zoom', 'Eid', 'Ramadan', 'Christmas', 'Halloween', 'Thanksgiving', 'Easter', 'Diwali', 'Holi', 'Lunar', 'New', 'Year', 'Valentine’s', "Valentine's", 'Day', 'Black', 'Friday', 'Cyber', 'Monday', "Women's", "Mother's", "Father's", 'Pohela', 'Boishakh', 'Victory', 'Ekushey', 'February', 'Durga', 'Puja', 'Independence', 'Bangla', 'English', 'X']);
/** Mid-sentence form of a label: lower-cases plain capitalised words, keeps brands, festivals and words like "YouTube"/"ID". */
export function midSentence(s: string): string {
  return s.replace(/[A-Za-z’'][A-Za-z’'-]*/g, (w) => (PROPER.has(w) || !/^[A-Z][a-z’'-]*$/.test(w) ? w : w.toLowerCase()));
}

/** Maker page for a category, if one exists (links "size guide & tips"). */
export const makerForCategory = (id: string) => liveMakers().find((m) => m.cat === id);
