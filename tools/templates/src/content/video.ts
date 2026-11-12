/** WP17: animated video templates (landscape 1080p + vertical reels). Original copy; names, numbers and sites are fictional. */
import type { Entry } from '../catalog.ts';
import { def } from './def.ts';

const v = def('video');
const R = 'video-vertical';

export const VIDEO: Entry[] = [
  /* ---------- intros ---------- */
  v('vid-intro-channel', 'vTitleIntro', 'midnight', 'montserrat-opensans', ['Channel intro', 'চ্যানেল ইন্ট্রো'], ['intro', 'youtube', 'channel', 'animated', 'english'], 'en', {
    kicker: 'Welcome to', head: 'The Weekend Workshop', sub: 'Simple builds, honest tools, new video every Friday', brand: 'weekendworkshop.example', labels: { style: 'stomp' },
  }),
  v('vid-intro-podcast-bn', 'vTitleIntro', 'royal', 'anek-montserrat', ['Podcast intro', 'পডকাস্ট ইন্ট্রো'], ['intro', 'podcast', 'animated', 'bangla'], 'bn', {
    kicker: 'নতুন পর্ব', head: 'চায়ের কাপে গল্প', sub: 'প্রতি বুধবার রাত ৯টায়, আপনার প্রিয় অ্যাপে', brand: 'গল্পঘর পডকাস্ট', labels: { style: 'typewriter' },
  }),
  v('vid-intro-neon', 'vTitleIntro', 'dusk', 'bebas-inter', ['Neon night intro', 'নিয়ন নাইট ইন্ট্রো'], ['intro', 'music', 'night', 'animated', 'english'], 'en', {
    kicker: 'Live tonight', head: 'Late Night Sessions', sub: 'Acoustic sets from the rooftop', brand: '@latenightsessions', labels: { style: 'neon' },
  }, R),
  v('vid-intro-course-bn', 'vTitleIntro', 'ocean', 'hind-poppins', ['Online course intro', 'অনলাইন কোর্স ইন্ট্রো'], ['intro', 'education', 'course', 'animated', 'bangla'], 'bn', {
    kicker: 'অধ্যায় ১', head: 'এক্সেল শিখি সহজে', sub: 'শুরু থেকে পিভট টেবিল পর্যন্ত, ধাপে ধাপে', brand: 'শিখন একাডেমি', labels: { style: 'rise' },
  }),
  v('vid-intro-brand', 'vTitleIntro', 'paper', 'dmserif-dmsans', ['Brand reveal reel', 'ব্র্যান্ড রিভিল রিল'], ['intro', 'brand', 'reel', 'animated', 'english'], 'en', {
    kicker: 'Introducing', head: 'Clay & Thread', sub: 'Handmade homeware from small studios', brand: 'clayandthread.example', labels: { style: 'wipe' },
  }, R),

  /* ---------- promos ---------- */
  v('vid-promo-flash-sale', 'vPromo', 'sunshine', 'anton-roboto', ['Flash sale promo', 'ফ্ল্যাশ সেল প্রোমো'], ['sale', 'promo', 'ecommerce', 'animated', 'english'], 'en', {
    kicker: '48 hours only', head: 'Flash Sale on everything', sub: 'Free delivery over ৳999', off: '50%', cta: 'Shop now', labels: { offLabel: 'OFF' },
  }),
  v('vid-promo-eid-bn', 'vPromo', 'emerald', 'anek-montserrat', ['Eid offer reel', 'ঈদ অফার রিল'], ['eid', 'sale', 'fashion', 'animated', 'bangla'], 'bn', {
    kicker: 'ঈদ কালেকশন', head: 'নতুন পাঞ্জাবি ও কুর্তি', sub: 'সারা দেশে ক্যাশ অন ডেলিভারি', off: '৩০%', price: '৳১,২৫০ থেকে', cta: 'অর্ডার করুন', labels: { offLabel: 'ছাড়' },
  }, R),
  v('vid-promo-cafe', 'vPromo', 'coral', 'poppins-dmsans', ['Cafe combo promo', 'ক্যাফে কম্বো প্রোমো'], ['cafe', 'food', 'promo', 'animated', 'english'], 'en', {
    kicker: 'Weekday lunch', head: 'Burger + fries + drink', sub: '12 PM to 4 PM, dine-in and takeaway', price: '৳450', off: '-25%', cta: 'Order now', labels: { offLabel: 'combo' },
  }),
  v('vid-promo-gadget-bn', 'vPromo', 'midnight', 'grotesk-plex', ['Gadget launch reel', 'গ্যাজেট লঞ্চ রিল'], ['tech', 'gadget', 'launch', 'animated', 'bangla'], 'bn', {
    kicker: 'নতুন এসেছে', head: 'ওয়্যারলেস ইয়ারবাড', sub: '৩০ ঘণ্টা ব্যাটারি, ১ বছরের ওয়ারেন্টি', off: 'নতুন', price: '৳২,৪৯০', cta: 'প্রি-অর্ডার', labels: { offLabel: 'মডেল' },
  }, R),
  v('vid-promo-gym', 'vPromo', 'lime', 'oswald-sourcesans', ['Gym membership promo', 'জিম মেম্বারশিপ প্রোমো'], ['fitness', 'gym', 'promo', 'animated', 'english'], 'en', {
    kicker: 'New year, new you', head: 'Three months for the price of two', sub: 'Trainer session included', off: '1 free', cta: 'Join today', labels: { offLabel: 'month' },
  }),

  /* ---------- quotes ---------- */
  v('vid-quote-tagore-bn', 'vQuote', 'ivory', 'tiro-noto', ['Tagore quote reel', 'রবীন্দ্রনাথের উক্তি রিল'], ['quote', 'tagore', 'literature', 'animated', 'bangla'], 'bn', {
    quote: 'মেঘের পরে মেঘ জমেছে, আঁধার করে আসে।', author: 'রবীন্দ্রনাথ ঠাকুর', handle: 'কবিতার খাতা',
  }, R),
  v('vid-quote-motivation', 'vQuote', 'slate', 'playfair-lato', ['Motivation quote', 'অনুপ্রেরণার উক্তি'], ['quote', 'motivation', 'animated', 'english'], 'en', {
    quote: 'Small steps every day beat big plans every year.', author: 'Studio Notes', handle: '@studionotes',
  }),
  v('vid-quote-work-bn', 'vQuote', 'paper', 'notoserif-hind', ['Work quote reel', 'কাজ নিয়ে উক্তি রিল'], ['quote', 'motivation', 'work', 'animated', 'bangla'], 'bn', {
    quote: 'যে কাজ আজ শুরু করবেন, কাল সেটাই আপনার অভ্যাস হবে।', author: 'দৈনিক অনুপ্রেরণা', handle: 'ভালো থাকুন পেজ',
  }),
  v('vid-quote-travel', 'vQuote', 'sky', 'dmserif-dmsans', ['Travel quote reel', 'ভ্রমণ উক্তি রিল'], ['quote', 'travel', 'animated', 'english'], 'en', {
    quote: 'Pack light, leave early, and say yes to the long way round.', author: 'Road Journal', handle: 'roadjournal.example',
  }, R),
  v('vid-quote-kindness', 'vQuote', 'blush', 'cormorant-vibes', ['Kindness quote', 'দয়া নিয়ে উক্তি'], ['quote', 'love', 'kindness', 'animated', 'english'], 'en', {
    quote: 'Be the reason someone smiles today.', author: 'Kind Words Club', handle: '@kindwords',
  }),

  /* ---------- birthday ---------- */
  v('vid-bday-friend', 'vBirthday', 'candy', 'fredoka-nunito', ['Birthday wish for a friend', 'বন্ধুর জন্মদিনের শুভেচ্ছা'], ['birthday', 'celebration', 'animated', 'english'], 'en', {
    kicker: 'Today is special', head: 'Happy Birthday', name: 'Riya!', sub: 'Wishing you cake, laughter and a year full of good surprises.',
  }, R),
  v('vid-bday-bn', 'vBirthday', 'sunshine', 'baloo-hind', ['Birthday wish (Bangla)', 'জন্মদিনের শুভেচ্ছা'], ['birthday', 'celebration', 'animated', 'bangla'], 'bn', {
    kicker: 'আজকের দিনটা তোমার', head: 'শুভ জন্মদিন', name: 'আয়ান', sub: 'হাসি-আনন্দে ভরে উঠুক তোমার নতুন বছর।',
  }),
  v('vid-bday-mom-bn', 'vBirthday', 'blush', 'galada-hind', ['Birthday for mother', 'মায়ের জন্মদিন'], ['birthday', 'family', 'mother', 'animated', 'bangla'], 'bn', {
    kicker: 'প্রিয় মা', head: 'শুভ জন্মদিন', name: 'মা', sub: 'তোমার হাসিই আমাদের ঘরের আলো। ভালো থেকো সবসময়।',
  }, R),
  v('vid-bday-office', 'vBirthday', 'lavender', 'jakarta-jakarta', ['Office birthday shout-out', 'অফিসে জন্মদিনের শুভেচ্ছা'], ['birthday', 'office', 'team', 'animated', 'english'], 'en', {
    kicker: 'Team shout-out', head: 'Happy Birthday', name: 'Tanvir', sub: 'Thanks for the code reviews and the samosas. Have a great one!',
  }),
  v('vid-bday-kid', 'vBirthday', 'mint', 'baloo-fredoka', ['Kids birthday reel', 'বাচ্চার জন্মদিন রিল'], ['birthday', 'kids', 'animated', 'english'], 'en', {
    kicker: 'Turning 5', head: 'Happy Birthday', name: 'Zara', sub: 'Party at 4 PM — balloons, games and lots of cake.',
  }, R),

  /* ---------- countdowns ---------- */
  v('vid-count-launch', 'vCountdown', 'midnight', 'bebas-inter', ['Launch countdown', 'লঞ্চ কাউন্টডাউন'], ['countdown', 'launch', 'tech', 'animated', 'english'], 'en', {
    kicker: 'Launching in', head: 'We are live!', sub: 'The new app is ready to download', date: 'notesapp.example',
  }),
  v('vid-count-sale-bn', 'vCountdown', 'boishakh', 'anek-montserrat', ['Sale countdown reel', 'সেল কাউন্টডাউন রিল'], ['countdown', 'sale', 'animated', 'bangla'], 'bn', {
    kicker: 'সেল শুরু হতে বাকি', items: ['৩', '২', '১'], head: 'মেগা সেল শুরু!', sub: 'সব পণ্যে ৬০% পর্যন্ত ছাড়', date: 'আজ রাত ১২টা পর্যন্ত',
  }, R),
  v('vid-count-newyear', 'vCountdown', 'royal', 'cinzel-garamond', ['New Year countdown', 'নববর্ষ কাউন্টডাউন'], ['countdown', 'new year', 'celebration', 'animated', 'english'], 'en', {
    kicker: 'Almost there', head: 'Happy New Year 2027', sub: 'Thank you for a wonderful year', date: '1 January',
  }),
  v('vid-count-result-bn', 'vCountdown', 'ocean', 'hind-poppins', ['Result announcement countdown', 'ফলাফল ঘোষণার কাউন্টডাউন'], ['countdown', 'education', 'result', 'animated', 'bangla'], 'bn', {
    kicker: 'ফলাফল আসছে', items: ['৩', '২', '১'], head: 'অভিনন্দন বিজয়ীদের!', sub: 'রচনা প্রতিযোগিতা ২০২৬ এর ফলাফল', date: 'বিস্তারিত পেজে',
  }),
  v('vid-count-event', 'vCountdown', 'crimson', 'oswald-sourcesans', ['Event countdown reel', 'ইভেন্ট কাউন্টডাউন রিল'], ['countdown', 'event', 'music', 'animated', 'english'], 'en', {
    kicker: 'Doors open in', head: 'Showtime!', sub: 'Indie Night at The Warehouse', date: 'Friday · 8 PM',
  }, R),

  /* ---------- slideshows ---------- */
  v('vid-slides-travel', 'vSlideshow', 'ocean', 'montserrat-opensans', ['Travel slideshow', 'ভ্রমণ স্লাইডশো'], ['slideshow', 'travel', 'animated', 'english'], 'en', {
    kicker: 'Trip diary', items: ['Day 1: the long drive', 'Day 2: hills at sunrise', 'Day 3: back by the sea'], brand: '@wanderdiary', labels: { photo: 'travel' },
  }),
  v('vid-slides-bakery-bn', 'vSlideshow', 'terracotta', 'hind-poppins', ['Bakery menu slideshow', 'বেকারির মেনু স্লাইডশো'], ['slideshow', 'bakery', 'food', 'animated', 'bangla'], 'bn', {
    kicker: 'আজকের বিশেষ', items: ['ফ্রেশ বাটার কেক', 'চকলেট পেস্ট্রি', 'গরম গরম বানরুটি'], brand: 'মিষ্টিমুখ বেকারি', labels: { photo: 'bakery' },
  }, R),
  v('vid-slides-wedding', 'vSlideshow', 'blush', 'cormorant-vibes', ['Wedding memories slideshow', 'বিয়ের স্মৃতি স্লাইডশো'], ['slideshow', 'wedding', 'animated', 'english'], 'en', {
    kicker: 'Our day', items: ['The promise', 'The family', 'The dance'], brand: 'Nadia & Imran', labels: { photo: 'wedding' },
  }),
  v('vid-slides-property-bn', 'vSlideshow', 'stone', 'grotesk-plex', ['Apartment tour reel', 'অ্যাপার্টমেন্ট ট্যুর রিল'], ['slideshow', 'real-estate', 'interior', 'animated', 'bangla'], 'bn', {
    kicker: 'বিক্রয় হবে', items: ['আলো-বাতাসে ভরা লিভিং রুম', '৩ বেডরুম, ২ বারান্দা', 'বসুন্ধরা, ১,৪৫০ বর্গফুট'], brand: 'বাসাবাড়ি প্রপার্টিজ', labels: { photo: 'interior' },
  }, R),
  v('vid-slides-nature', 'vSlideshow', 'forest', 'playfair-lato', ['Nature photo slideshow', 'প্রকৃতির ছবির স্লাইডশো'], ['slideshow', 'nature', 'animated', 'english'], 'en', {
    kicker: 'Green Bangladesh', items: ['Rivers', 'Tea gardens', 'Forests'], brand: 'Green Lens Club', labels: { photo: 'nature' },
  }),

  /* ---------- list reveals ---------- */
  v('vid-list-tips-bn', 'vList', 'mint', 'hind-poppins', ['Health tips reel', 'স্বাস্থ্য টিপস রিল'], ['tips', 'health', 'list', 'animated', 'bangla'], 'bn', {
    kicker: 'প্রতিদিনের অভ্যাস', head: 'সুস্থ থাকতে ৫টি সহজ কাজ', items: ['সকালে ২০ মিনিট হাঁটুন', 'দিনে ৮ গ্লাস পানি পান করুন', 'রাতে ৭ ঘণ্টা ঘুমান', 'চিনি কম খান', 'স্ক্রিন থেকে বিরতি নিন'], note: 'সেভ করে রাখুন', brand: 'ভালো থাকুন',
  }, R),
  v('vid-list-features', 'vList', 'slate', 'jakarta-jakarta', ['App features video', 'অ্যাপের ফিচার ভিডিও'], ['features', 'tech', 'app', 'list', 'animated', 'english'], 'en', {
    kicker: 'Why teams switch', head: 'Everything your shop needs in one app', items: ['Invoices in two taps', 'Stock alerts before you run out', 'Daily sales report by SMS', 'Works offline'], brand: 'ShopBook (demo)',
  }),
  v('vid-list-menu-bn', 'vList', 'coral', 'baloo-hind', ['Restaurant menu video', 'রেস্টুরেন্ট মেনু ভিডিও'], ['menu', 'restaurant', 'food', 'list', 'animated', 'bangla'], 'bn', {
    kicker: 'আজকের মেনু', head: 'দুপুরের খাবার', items: ['কাচ্চি বিরিয়ানি — ৳৩২০', 'মোরগ পোলাও — ৳২৮০', 'বোরহানি — ৳৮০', 'ফিরনি — ৳৬০'], note: 'হোম ডেলিভারি: 01700-000731', brand: 'নবাবী রান্নাঘর',
  }),
  v('vid-list-steps', 'vList', 'paper', 'poppins-dmsans', ['How-to steps reel', 'ধাপে ধাপে নির্দেশনা রিল'], ['how-to', 'education', 'list', 'animated', 'english'], 'en', {
    kicker: 'How to', head: 'Repot a plant in four steps', items: ['Water the plant a day before', 'Loosen the roots gently', 'Add fresh soil to a bigger pot', 'Water again and keep in shade'], note: 'Follow for more plant care', brand: '@leafandloam',
  }, R),
  v('vid-list-agenda-bn', 'vList', 'royal', 'anek-montserrat', ['Event agenda video', 'অনুষ্ঠানসূচি ভিডিও'], ['agenda', 'event', 'list', 'animated', 'bangla'], 'bn', {
    kicker: 'বার্ষিক সম্মেলন', head: 'অনুষ্ঠানসূচি', items: ['সকাল ১০টা: উদ্বোধন', '১১টা: প্যানেল আলোচনা', 'দুপুর ১টা: মধ্যাহ্নভোজ', 'বিকাল ৩টা: পুরস্কার বিতরণ'], brand: 'তরুণ উদ্যোক্তা ফোরাম',
  }),

  /* ---------- events ---------- */
  v('vid-event-concert', 'vEvent', 'dusk', 'bebas-inter', ['Concert promo video', 'কনসার্ট প্রোমো ভিডিও'], ['event', 'music', 'concert', 'animated', 'english'], 'en', {
    kicker: 'One night only', head: 'Monsoon Live 2026', sub: 'Five bands, one open-air stage', time: '7 PM', place: 'Lakeside Grounds', cta: 'Get tickets', labels: { day: '28', month: 'NOV' },
  }),
  v('vid-event-boishakh-bn', 'vEvent', 'boishakh', 'galada-hind', ['Boishakhi fair reel', 'বৈশাখী মেলা রিল'], ['event', 'pohela-boishakh', 'fair', 'animated', 'bangla'], 'bn', {
    kicker: 'এসো হে বৈশাখ', head: 'বৈশাখী মেলা ১৪৩৪', sub: 'পান্তা-ইলিশ, নাগরদোলা আর লোকগান', time: 'সকাল ৮টা', place: 'স্কুল মাঠ, মিরপুর', cta: 'সবাই আমন্ত্রিত', labels: { day: '১৪', month: 'এপ্রিল' },
  }, R),
  v('vid-event-webinar', 'vEvent', 'sky', 'grotesk-plex', ['Webinar invite video', 'ওয়েবিনার আমন্ত্রণ ভিডিও'], ['event', 'webinar', 'business', 'animated', 'english'], 'en', {
    kicker: 'Free webinar', head: 'Selling online without a website', sub: 'Practical tips for Facebook and WhatsApp shops', time: '8 PM', place: 'Online · Zoom', cta: 'Register free', labels: { day: '05', month: 'DEC' },
  }, R),
  v('vid-event-book-bn', 'vEvent', 'ivory', 'tiro-noto', ['Book launch video', 'বই প্রকাশনা ভিডিও'], ['event', 'books', 'launch', 'animated', 'bangla'], 'bn', {
    kicker: 'নতুন বই আসছে', head: 'নদীর নাম মধুমতি', sub: 'লেখকের সাথে আড্ডা ও অটোগ্রাফ', time: 'বিকাল ৪টা', place: 'স্টল ১২৪, বইমেলা', cta: 'আসছেন তো?', labels: { day: '১৫', month: 'ফেব্রুয়ারি' },
  }),
  v('vid-event-run', 'vEvent', 'lime', 'oswald-sourcesans', ['Fun run event reel', 'ফান রান ইভেন্ট রিল'], ['event', 'fitness', 'sports', 'animated', 'english'], 'en', {
    kicker: 'Run for the river', head: '5K Charity Fun Run', sub: 'Every ticket plants a tree', time: '6:30 AM', place: 'Hatirjheel Loop', cta: 'Sign up', labels: { day: '12', month: 'JAN' },
  }),
];
