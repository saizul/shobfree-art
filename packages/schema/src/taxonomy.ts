/**
 * Site taxonomy (v1.5, lead-owned): the mega-menu groups and every template category.
 * Single source for the site header mega menu, gallery filters, category pages and the template generator.
 * Category ids are stable forever (URLs + template JSON reference them).
 * `target` = minimum template count we aim for (sum ≥ 1000).
 */
export interface TaxCategory {
  id: string;
  name: { en: string; bn: string };
  /** Allowed size presets (first = default). */
  presets: string[];
  target: number;
}
export interface TaxGroup {
  id: string;
  name: { en: string; bn: string };
  categories: TaxCategory[];
}

/**
 * Topics (themes) cut across formats: every template should carry at least one topic id in its tags
 * (`topic:<id>`). The site builds /templates/topic/<id>/ pages and a Themes column in the mega menu from this.
 */
export interface TaxTopic { id: string; name: string }
export const TOPICS: TaxTopic[] = [
  ['business', 'Business'], ['marketing', 'Marketing'], ['ecommerce', 'E-commerce & product'], ['technology', 'Technology'], ['science', 'Science'],
  ['news', 'News & media'], ['politics', 'Politics & campaigns'], ['education', 'Education'], ['health', 'Health & medical'], ['fitness', 'Fitness & sports'],
  ['beauty', 'Beauty & cosmetics'], ['fashion', 'Fashion'], ['lifestyle', 'Lifestyle'], ['food', 'Food & drink'], ['travel', 'Travel'],
  ['real-estate', 'Real estate'], ['finance', 'Finance'], ['music', 'Music & events'], ['gaming', 'Gaming'], ['kids', 'Kids & family'],
  ['nature', 'Nature & environment'], ['love', 'Love & romance'], ['celebration', 'Celebration & party'], ['memorial', 'Memorial & tribute'],
  ['motivation', 'Motivation & quotes'], ['humor', 'Humor & memes'], ['religion', 'Faith & religion'], ['nonprofit', 'Nonprofit & charity'],
  ['minimal', 'Minimal'], ['bold', 'Bold & vibrant'], ['elegant', 'Elegant & luxury'], ['retro', 'Retro & vintage'],
].map(([id, name]) => ({ id: id!, name: name! }));

const c = (id: string, en: string, bn: string, presets: string[], target: number): TaxCategory => ({ id, name: { en, bn }, presets, target });

export const TAXONOMY: TaxGroup[] = [
  {
    id: 'social', name: { en: 'Social media', bn: 'সোশ্যাল মিডিয়া' },
    categories: [
      c('facebook-post', 'Facebook post', 'ফেসবুক পোস্ট', ['fb-post', 'fb-portrait'], 50),
      c('instagram-post', 'Instagram post', 'ইনস্টাগ্রাম পোস্ট', ['ig-post', 'ig-portrait'], 45),
      c('story', 'Story', 'স্টোরি', ['story', 'whatsapp-status'], 35),
      c('youtube-thumbnail', 'YouTube thumbnail', 'ইউটিউব থাম্বনেইল', ['yt-thumb'], 30),
      c('youtube-banner', 'YouTube channel art', 'ইউটিউব চ্যানেল আর্ট', ['yt-banner'], 10),
      c('facebook-cover', 'Facebook cover', 'ফেসবুক কভার', ['fb-cover', 'fb-event'], 15),
      c('linkedin-banner', 'LinkedIn banner', 'লিংকডইন ব্যানার', ['li-banner'], 12),
      c('linkedin-post', 'LinkedIn post', 'লিংকডইন পোস্ট', ['li-post'], 12),
      c('x-header', 'X header', 'এক্স হেডার', ['x-header'], 10),
      c('x-post', 'X post', 'এক্স পোস্ট', ['x-post', 'x-post-sq'], 10),
      c('pinterest-pin', 'Pinterest pin', 'পিন্টারেস্ট পিন', ['pinterest'], 12),
      c('podcast-cover', 'Podcast cover', 'পডকাস্ট কভার', ['podcast-cover'], 10),
      c('quote', 'Quote card', 'উক্তি কার্ড', ['ig-post', 'story'], 30),
      c('meme', 'Meme', 'মিম', ['ig-post', 'x-post'], 40),
      c('carousel', 'Carousel post', 'ক্যারোসেল পোস্ট', ['ig-portrait', 'ig-post', 'li-post'], 60),
      c('album-cover', 'Album cover', 'অ্যালবাম কভার', ['album-cover'], 30),
      c('hiring', "We're hiring post", 'নিয়োগ পোস্ট', ['li-post', 'fb-post', 'story'], 40),
    ],
  },
  {
    id: 'marketing', name: { en: 'Business & marketing', bn: 'ব্যবসা ও মার্কেটিং' },
    categories: [
      c('sale', 'Sale & discount', 'সেল ও ছাড়', ['fb-post', 'fb-portrait', 'story'], 40),
      c('announcement', 'Announcement', 'ঘোষণা', ['fb-post', 'fb-portrait'], 25),
      c('flyer', 'Flyer', 'ফ্লায়ার', ['a5', 'a4', 'dl'], 40),
      c('poster', 'Poster', 'পোস্টার', ['a3', 'a4'], 40),
      c('banner', 'Web banner', 'ওয়েব ব্যানার', ['web-banner', 'fb-cover'], 20),
      c('rollup-banner', 'Roll-up banner', 'রোল-আপ ব্যানার', ['rollup-banner'], 10),
      c('brochure', 'Brochure', 'ব্রোশিওর', ['brochure-trifold', 'a4', 'dl'], 15),
      c('menu', 'Menu', 'মেনু', ['a4', 'dl'], 20),
      c('price-list', 'Price list', 'প্রাইস লিস্ট', ['a4', 'fb-post'], 12),
      c('coupon', 'Coupon & gift voucher', 'কুপন ও গিফট ভাউচার', ['envelope-dl', 'postcard'], 12),
      c('logo', 'Logo', 'লোগো', ['logo'], 30),
      c('business-card', 'Business card', 'বিজনেস কার্ড', ['business-card-eu', 'business-card'], 30),
      c('letterhead', 'Letterhead', 'লেটারহেড', ['a4'], 12),
      c('invoice', 'Invoice', 'ইনভয়েস', ['a4'], 10),
      c('email-header', 'Email header', 'ইমেইল হেডার', ['email-header'], 10),
      c('infographic', 'Infographic', 'ইনফোগ্রাফিক', ['infographic'], 12),
      c('display-ad', 'Display ad', 'ডিসপ্লে অ্যাড', ['ad-mrec', 'ad-leaderboard', 'ad-skyscraper', 'ad-halfpage', 'ad-billboard'], 80),
      c('blog-graphic', 'Blog banner', 'ব্লগ ব্যানার', ['web-banner'], 40),
      c('product-photo', 'Product image', 'প্রোডাক্ট ছবি', ['product-photo'], 40),
      c('digital-signage', 'Digital signage & menu board', 'ডিজিটাল সাইনেজ', ['tv-landscape', 'tv-portrait'], 40),
      c('proposal', 'Proposal & one-pager', 'প্রস্তাবনা', ['a4', 'letter'], 40),
      c('media-kit', 'Media kit & rate card', 'মিডিয়া কিট', ['a4', 'presentation'], 25),
    ],
  },
  {
    id: 'print', name: { en: 'Print & cards', bn: 'প্রিন্ট ও কার্ড' },
    categories: [
      c('invitation', 'Invitation', 'আমন্ত্রণপত্র', ['invitation-5x7'], 35),
      c('wedding', 'Wedding card', 'বিয়ের কার্ড', ['invitation-5x7'], 30),
      c('greeting-card', 'Greeting card', 'শুভেচ্ছা কার্ড', ['invitation-5x7', 'postcard'], 20),
      c('postcard', 'Postcard', 'পোস্টকার্ড', ['postcard'], 10),
      c('certificate', 'Certificate', 'সনদপত্র', ['certificate'], 25),
      c('event-ticket', 'Event ticket', 'ইভেন্ট টিকিট', ['ticket'], 12),
      c('id-card', 'ID card', 'আইডি কার্ড', ['id-card'], 12),
      c('label', 'Label & sticker', 'লেবেল ও স্টিকার', ['label'], 12),
      c('bookmark', 'Bookmark', 'বুকমার্ক', ['bookmark'], 8),
      c('envelope', 'Envelope', 'খাম', ['envelope-dl'], 8),
      c('tshirt', 'T-shirt design', 'টি-শার্ট ডিজাইন', ['tshirt'], 12),
      c('gift-card', 'Gift card & tag', 'গিফট কার্ড ও ট্যাগ', ['gift-tag', 'postcard'], 25),
      c('thank-you-card', 'Thank-you card', 'ধন্যবাদ কার্ড', ['postcard', 'invitation-5x7'], 40),
      c('save-the-date', 'Save the date', 'সেভ দ্য ডেট', ['postcard', 'invitation-5x7'], 40),
      c('door-hanger', 'Door hanger', 'ডোর হ্যাঙ্গার', ['door-hanger'], 20),
      c('table-card', 'Table & place card', 'টেবিল ও প্লেস কার্ড', ['table-tent', 'place-card'], 25),
      c('name-tag', 'Name tag & badge', 'নেম ট্যাগ ও ব্যাজ', ['name-tag'], 20),
      c('loyalty-card', 'Loyalty & membership card', 'লয়্যালটি কার্ড', ['business-card', 'business-card-eu'], 25),
      c('recipe-card', 'Recipe card', 'রেসিপি কার্ড', ['postcard', 'a5'], 25),
    ],
  },
  {
    id: 'documents', name: { en: 'Documents & education', bn: 'ডকুমেন্ট ও শিক্ষা' },
    categories: [
      c('resume', 'Resume / CV', 'সিভি / রিজিউমি', ['resume'], 30),
      c('presentation', 'Presentation', 'প্রেজেন্টেশন', ['presentation'], 25),
      c('report-cover', 'Report cover', 'রিপোর্ট কভার', ['a4'], 10),
      c('newsletter', 'Newsletter', 'নিউজলেটার', ['a4'], 10),
      c('worksheet', 'Worksheet', 'ওয়ার্কশিট', ['a4'], 12),
      c('notice', 'Notice', 'নোটিশ', ['a4', 'fb-post'], 15),
      c('calendar', 'Calendar', 'ক্যালেন্ডার', ['calendar-a4', 'a4'], 10),
      c('planner', 'Planner', 'প্ল্যানার', ['a4'], 10),
      c('book-cover', 'Book cover', 'বইয়ের প্রচ্ছদ', ['book-cover'], 12),
      c('newspaper', 'Newspaper & magazine', 'নিউজপেপার ও ম্যাগাজিন', ['newspaper', 'a4'], 25),
      c('cover-letter', 'Cover letter', 'কভার লেটার', ['a4', 'letter'], 40),
      c('diagram', 'Mind map & diagram', 'মাইন্ড ম্যাপ ও ডায়াগ্রাম', ['presentation', 'a4-landscape'], 60),
      c('mood-board', 'Mood board', 'মুড বোর্ড', ['presentation', 'a4-landscape'], 25),
      c('storyboard', 'Storyboard', 'স্টোরিবোর্ড', ['a4-landscape'], 15),
      c('flashcard', 'Flashcard', 'ফ্ল্যাশকার্ড', ['flashcard'], 30),
      c('lesson-plan', 'Lesson plan & class schedule', 'লেসন প্ল্যান ও ক্লাস রুটিন', ['a4', 'a4-landscape'], 40),
      c('report-card', 'Report card', 'রিপোর্ট কার্ড', ['a4'], 15),
      c('comic', 'Comic strip', 'কমিক স্ট্রিপ', ['a4', 'ig-post'], 20),
      c('wallpaper', 'Wallpaper', 'ওয়ালপেপার', ['phone-wallpaper', 'desktop-wallpaper'], 40),
    ],
  },
  {
    id: 'occasions', name: { en: 'Occasions & festivals', bn: 'উৎসব ও উপলক্ষ' },
    categories: [
      c('eid', 'Eid', 'ঈদ', ['fb-post', 'story'], 30),
      c('ramadan', 'Ramadan & iftar', 'রমজান ও ইফতার', ['fb-post', 'story'], 15),
      c('pohela-boishakh', 'Pohela Boishakh', 'পহেলা বৈশাখ', ['fb-post', 'story'], 20),
      c('ekushey-february', 'Ekushey February', 'একুশে ফেব্রুয়ারি', ['fb-post'], 12),
      c('victory-day', 'Victory Day', 'বিজয় দিবস', ['fb-post'], 12),
      c('independence-day', 'Independence Day', 'স্বাধীনতা দিবস', ['fb-post'], 12),
      c('durga-puja', 'Durga Puja', 'দুর্গাপূজা', ['fb-post'], 12),
      c('new-year', 'New Year', 'নতুন বছর', ['fb-post', 'story'], 10),
      c('christmas', 'Christmas', 'বড়দিন', ['fb-post', 'story'], 25),
      c('valentine', "Valentine's Day", 'ভালোবাসা দিবস', ['fb-post', 'story', 'invitation-5x7'], 30),
      c('halloween', 'Halloween', 'হ্যালোইন', ['fb-post', 'story'], 15),
      c('thanksgiving', 'Thanksgiving', 'থ্যাংকসগিভিং', ['fb-post', 'story'], 12),
      c('birthday', 'Birthday', 'জন্মদিন', ['fb-post', 'story', 'invitation-5x7', 'whatsapp-status'], 30),
      c('anniversary', 'Anniversary', 'বিবাহবার্ষিকী', ['fb-post', 'invitation-5x7'], 10),
      c('mothers-day', "Mother's & Father's Day", 'মা ও বাবা দিবস', ['fb-post', 'story'], 10),
      c('condolence', 'Condolence', 'শোকবার্তা', ['fb-post'], 12),
      c('graduation', 'Graduation', 'গ্র্যাজুয়েশন', ['fb-post', 'story', 'invitation-5x7'], 35),
      c('baby-shower', 'Baby shower', 'বেবি শাওয়ার', ['invitation-5x7', 'fb-post', 'story'], 30),
      c('black-friday', 'Black Friday & Cyber Monday', 'ব্ল্যাক ফ্রাইডে', ['fb-post', 'story', 'web-banner'], 40),
      c('back-to-school', 'Back to school', 'ব্যাক টু স্কুল', ['fb-post', 'story', 'a4'], 30),
      c('easter', 'Easter', 'ইস্টার', ['fb-post', 'story'], 20),
      c('womens-day', "Women's Day", 'নারী দিবস', ['fb-post', 'story'], 20),
      c('lunar-new-year', 'Lunar New Year', 'চন্দ্র নববর্ষ', ['fb-post', 'story'], 15),
      c('diwali', 'Diwali', 'দীপাবলি', ['fb-post', 'story'], 20),
      c('holi', 'Holi', 'হোলি', ['fb-post', 'story'], 12),
    ],
  },
  {
    id: 'motion', name: { en: 'Video & animation', bn: 'ভিডিও ও অ্যানিমেশন' },
    categories: [
      c('video', 'Video', 'ভিডিও', ['video-landscape', 'video-vertical'], 40),
      c('reel', 'Reel & TikTok video', 'রিল ও টিকটক ভিডিও', ['video-vertical'], 150),
      c('animated-post', 'Animated post', 'অ্যানিমেটেড পোস্ট', ['ig-post', 'ig-portrait', 'fb-post'], 200),
      c('animated-invitation', 'Video invitation', 'ভিডিও আমন্ত্রণ', ['video-vertical', 'ig-portrait'], 60),
      c('logo-animation', 'Animated logo', 'অ্যানিমেটেড লোগো', ['video-landscape', 'logo'], 40),
      c('gif-sticker', 'GIF & sticker', 'জিআইএফ ও স্টিকার', ['sticker'], 60),
      c('stream', 'Twitch & streaming', 'স্ট্রিমিং', ['twitch-banner', 'video-landscape'], 30),
      c('virtual-background', 'Video call background', 'ভিডিও কল ব্যাকগ্রাউন্ড', ['virtual-bg'], 30),
    ],
  },
];

export const ALL_CATEGORIES: TaxCategory[] = TAXONOMY.flatMap((g) => g.categories);
export const categoryById = (id: string) => ALL_CATEGORIES.find((x) => x.id === id);
export const groupOfCategory = (id: string) => TAXONOMY.find((g) => g.categories.some((x) => x.id === id));
export const TOTAL_TARGET = ALL_CATEGORIES.reduce((n, x) => n + x.target, 0);
