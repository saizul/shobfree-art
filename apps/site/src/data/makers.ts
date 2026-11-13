/**
 * Maker (category / size) landing pages. Every page has hand-written English and Bangla copy.
 * `cat` = template category id passed to the editor (`/editor/?size=<preset>&cat=<cat>`) and used
 * to filter `/templates/index.json` (WP5). `presets` = ids from PRESETS in @art/schema, first = default.
 */
import { MOTION_MAKERS } from './makers-motion';

export interface Faq { q: string; a: string }
export interface MakerCopy {
  /** <title>, ≤ 60 chars incl. brand */
  title: string;
  /** meta description, ≤ 160 chars */
  description: string;
  h1: string;
  /** one-line value statement under the H1 */
  lead: string;
  /** short label used on cards and in the footer */
  label: string;
  intro: string[];
  steps: string[];
  tips: string[];
  faq: Faq[];
}
export interface Maker {
  slug: string;
  cat: string;
  presets: string[];
  /** small decorative glyph for cards (pure CSS/SVG shape id) */
  shape: 'square' | 'portrait' | 'tall' | 'wide' | 'card' | 'doc' | 'landscape';
  en: MakerCopy;
  /** Bangla copy (older pages only; the site is English since WP15) */
  bn?: MakerCopy;
  /** Gallery listings for the template strip, first with templates wins (default: [cat]). */
  strip?: string[];
}

export const MAKERS: Maker[] = [
  {
    slug: 'facebook-post-maker',
    cat: 'facebook-post',
    presets: ['fb-post', 'fb-portrait', 'fb-cover', 'fb-event'],
    shape: 'square',
    en: {
      title: 'Free Facebook Post Maker — No Sign-up | ShobFree Art',
      description: 'Make Facebook posts, covers and event banners in your browser. Correct sizes, Bangla fonts, PNG/JPG download. Free, no account, no watermark.',
      h1: 'Free Facebook post maker',
      lead: 'Design a post for your page, group or shop in a few minutes, at the size Facebook actually shows.',
      label: 'Facebook post',
      intro: [
        'Most Facebook posts are seen on a phone, scrolling fast. A square (1080 × 1080) or portrait (1080 × 1350) image with one clear message does better than a busy collage. The editor opens at the right size so you only think about the message.',
        'Write in English, Bangla or both. Bangla conjuncts such as ক্ষ, ত্র and শ্রী render correctly, so a sale notice or a Friday reminder looks the way you typed it.',
      ],
      steps: [
        'Pick a size: square post, portrait post, page cover or event cover.',
        'Add your headline, prices or dates, a photo or icon, and your brand colours.',
        'Download as JPG or PNG and post it. The design stays in this browser\'s history for next time.',
      ],
      tips: [
        'Portrait 4:5 (1080 × 1350) takes more screen space in the feed than a square.',
        'Keep the headline to one line that can be read in two seconds on a small phone.',
        'For a page cover, keep text in the centre: the edges are cropped differently on phone and desktop.',
        'Use JPG for photos and PNG for designs with flat colours and small text.',
      ],
      faq: [
        { q: 'What size is a Facebook post?', a: '1080 × 1080 px (square) or 1080 × 1350 px (portrait 4:5) work well. A page cover is 1640 × 624 px and an event cover 1920 × 1005 px. All four are ready-made sizes in the editor.' },
        { q: 'Will my post have a watermark?', a: 'No. Downloads are clean, at full resolution, and free.' },
        { q: 'Can I write the post in Bangla?', a: 'Yes. Bangla fonts are included and the text is shaped by your browser, so juktakkhor (conjuncts) display correctly.' },
        { q: 'Do I need a Facebook login?', a: 'No. ShobFree Art never connects to your Facebook account. You download the image and upload it yourself.' },
      ],
    },
    bn: {
      title: 'ফ্রি ফেসবুক পোস্ট মেকার — সাইন-আপ ছাড়াই | ShobFree Art',
      description: 'ব্রাউজারেই ফেসবুক পোস্ট, কভার ও ইভেন্ট ব্যানার বানান। সঠিক মাপ, বাংলা ফন্ট, PNG/JPG ডাউনলোড। ফ্রি, অ্যাকাউন্ট বা ওয়াটারমার্ক নেই।',
      h1: 'ফ্রি ফেসবুক পোস্ট মেকার',
      lead: 'পেজ, গ্রুপ বা অনলাইন শপের জন্য কয়েক মিনিটেই পোস্ট ডিজাইন করুন, ফেসবুক যে মাপে দেখায় ঠিক সেই মাপে।',
      label: 'ফেসবুক পোস্ট',
      intro: [
        'বেশিরভাগ মানুষ ফেসবুক দেখেন মোবাইলে, দ্রুত স্ক্রল করতে করতে। তাই ভিড়ে ঠাসা কোলাজের চেয়ে একটা পরিষ্কার বার্তা নিয়ে বর্গাকার (১০৮০ × ১০৮০) বা লম্বা (১০৮০ × ১৩৫০) ছবি বেশি চোখে পড়ে। এডিটর সঠিক মাপেই খোলে, আপনি শুধু বার্তাটা নিয়ে ভাবুন।',
        'ইংরেজি, বাংলা বা দুটো মিলিয়েই লিখুন। ক্ষ, ত্র, শ্রী-র মতো যুক্তাক্ষর ঠিকঠাক দেখায়, তাই অফারের নোটিশ বা জুমার রিমাইন্ডার ঠিক যেমন লিখেছেন তেমনই দেখাবে।',
      ],
      steps: [
        'মাপ বেছে নিন: বর্গাকার পোস্ট, লম্বা পোস্ট, পেজ কভার বা ইভেন্ট কভার।',
        'শিরোনাম, দাম বা তারিখ, একটা ছবি বা আইকন আর আপনার ব্র্যান্ডের রং যোগ করুন।',
        'JPG বা PNG ডাউনলোড করে পোস্ট করুন। ডিজাইনটা এই ব্রাউজারের হিস্ট্রিতে থেকে যাবে, পরে আবার খুলতে পারবেন।',
      ],
      tips: [
        'ফিডে বর্গাকারের চেয়ে ৪:৫ মাপের (১০৮০ × ১৩৫০) ছবি বেশি জায়গা নেয়।',
        'শিরোনাম এক লাইনে রাখুন, যেন ছোট ফোনেও দুই সেকেন্ডে পড়া যায়।',
        'পেজ কভারে লেখা মাঝখানে রাখুন: ফোন আর কম্পিউটারে কিনারা আলাদাভাবে কাটা পড়ে।',
        'ছবির জন্য JPG, আর সমতল রং ও ছোট লেখার ডিজাইনের জন্য PNG ভালো।',
      ],
      faq: [
        { q: 'ফেসবুক পোস্টের মাপ কত?', a: '১০৮০ × ১০৮০ পিক্সেল (বর্গাকার) বা ১০৮০ × ১৩৫০ পিক্সেল (৪:৫ লম্বা) ভালো কাজ করে। পেজ কভার ১৬৪০ × ৬২৪ আর ইভেন্ট কভার ১৯২০ × ১০০৫ পিক্সেল। চারটি মাপই এডিটরে তৈরি আছে।' },
        { q: 'পোস্টে কি ওয়াটারমার্ক থাকবে?', a: 'না। ডাউনলোড পরিষ্কার, পূর্ণ রেজোলিউশনে, এবং সম্পূর্ণ ফ্রি।' },
        { q: 'বাংলায় পোস্ট লেখা যাবে?', a: 'হ্যাঁ। বাংলা ফন্ট দেওয়া আছে, আর লেখা আপনার ব্রাউজারই সাজায়, তাই যুক্তাক্ষর সঠিক দেখায়।' },
        { q: 'ফেসবুকে লগইন করতে হবে?', a: 'না। ShobFree Art আপনার ফেসবুক অ্যাকাউন্টে কখনো যুক্ত হয় না। ছবি ডাউনলোড করে নিজেই আপলোড করবেন।' },
      ],
    },
  },
  {
    slug: 'instagram-post-maker',
    cat: 'instagram-post',
    presets: ['ig-post', 'ig-portrait'],
    shape: 'portrait',
    en: {
      title: 'Free Instagram Post Maker Online | ShobFree Art',
      description: 'Create Instagram posts and carousels at 1080 × 1080 or 1080 × 1350 in your browser. Free fonts and icons, clean PNG/JPG export, no sign-up.',
      h1: 'Instagram post maker, free and in your browser',
      lead: 'Square and 4:5 portrait posts, carousel slides with a consistent look, ready to upload from your phone.',
      label: 'Instagram post',
      intro: [
        'Instagram crops the grid preview to a near-square, but shows 4:5 portrait posts at full height in the feed. The editor gives you both sizes and lets you add several pages, which is how you build a carousel: one page per slide, same fonts and colours throughout.',
        'Everything runs in your browser. Your photos are not uploaded to any server; they stay on your device while you design.',
      ],
      steps: [
        'Choose square (1080 × 1080) or portrait (1080 × 1350).',
        'Add pages for a carousel, then duplicate a finished page to keep the layout identical.',
        'Export all pages as images and upload them in order.',
      ],
      tips: [
        'Keep important text away from the outer edges: the profile grid shows a cropped preview.',
        'For carousels, put a small arrow or "swipe" hint on the first slide.',
        'Two fonts are usually enough: one for headings, one for body text.',
      ],
      faq: [
        { q: 'Which size should I use for Instagram?', a: '1080 × 1350 px (4:5) gives the most feed space. 1080 × 1080 px is the classic square. Both are presets in the editor.' },
        { q: 'Can I make a carousel?', a: 'Yes. Add multiple pages to one design and export them all; each page becomes one slide.' },
        { q: 'Is it really free?', a: 'Yes. There is no paid plan, no locked template and no watermark.' },
      ],
    },
    bn: {
      title: 'ফ্রি ইনস্টাগ্রাম পোস্ট মেকার অনলাইন | ShobFree Art',
      description: 'ব্রাউজারেই ১০৮০ × ১০৮০ বা ১০৮০ × ১৩৫০ মাপে ইনস্টাগ্রাম পোস্ট ও ক্যারোসেল বানান। ফ্রি ফন্ট ও আইকন, PNG/JPG ডাউনলোড, সাইন-আপ নেই।',
      h1: 'ইনস্টাগ্রাম পোস্ট মেকার, ফ্রি এবং ব্রাউজারেই',
      lead: 'বর্গাকার আর ৪:৫ লম্বা পোস্ট, একই ধাঁচের ক্যারোসেল স্লাইড — ফোন থেকেই আপলোডের জন্য তৈরি।',
      label: 'ইনস্টাগ্রাম পোস্ট',
      intro: [
        'প্রোফাইল গ্রিডে ইনস্টাগ্রাম ছবি প্রায় বর্গাকার করে কেটে দেখায়, কিন্তু ফিডে ৪:৫ লম্বা পোস্ট পুরো উচ্চতায় দেখায়। এডিটরে দুটো মাপই আছে, আর একাধিক পেজ যোগ করা যায় — এভাবেই ক্যারোসেল বানাবেন: প্রতি স্লাইডে একটা পেজ, পুরোটা জুড়ে একই ফন্ট আর রং।',
        'সব কাজ হয় আপনার ব্রাউজারে। আপনার ছবি কোনো সার্ভারে আপলোড হয় না; ডিজাইনের সময় সেগুলো আপনার ডিভাইসেই থাকে।',
      ],
      steps: [
        'বর্গাকার (১০৮০ × ১০৮০) বা লম্বা (১০৮০ × ১৩৫০) বেছে নিন।',
        'ক্যারোসেলের জন্য পেজ যোগ করুন; একটা পেজ শেষ হলে সেটা ডুপ্লিকেট করুন, লেআউট একই থাকবে।',
        'সব পেজ ছবি হিসেবে এক্সপোর্ট করে ক্রম অনুযায়ী আপলোড করুন।',
      ],
      tips: [
        'জরুরি লেখা কিনারা থেকে দূরে রাখুন: প্রোফাইল গ্রিডে ছবি কেটে দেখানো হয়।',
        'ক্যারোসেলের প্রথম স্লাইডে ছোট একটা তীরচিহ্ন বা "সোয়াইপ করুন" লিখে দিন।',
        'সাধারণত দুটো ফন্টই যথেষ্ট: একটা শিরোনামের জন্য, একটা মূল লেখার জন্য।',
      ],
      faq: [
        { q: 'ইনস্টাগ্রামে কোন মাপ ব্যবহার করব?', a: '১০৮০ × ১৩৫০ পিক্সেল (৪:৫) ফিডে সবচেয়ে বেশি জায়গা পায়। ১০৮০ × ১০৮০ পিক্সেল হলো চিরচেনা বর্গাকার। দুটোই এডিটরে তৈরি মাপ।' },
        { q: 'ক্যারোসেল বানানো যাবে?', a: 'হ্যাঁ। একটা ডিজাইনে কয়েকটা পেজ যোগ করে সবগুলো এক্সপোর্ট করুন; প্রতিটা পেজ একটা স্লাইড।' },
        { q: 'সত্যিই কি ফ্রি?', a: 'হ্যাঁ। কোনো পেইড প্ল্যান নেই, তালাবদ্ধ টেমপ্লেট নেই, ওয়াটারমার্কও নেই।' },
      ],
    },
  },
  {
    slug: 'instagram-story-maker',
    cat: 'story',
    presets: ['story', 'whatsapp-status'],
    shape: 'tall',
    en: {
      title: 'Instagram Story Maker — Free 1080×1920 | ShobFree Art',
      description: 'Design vertical stories for Instagram, Facebook and WhatsApp status at 1080 × 1920. Bangla and English text, free download, works on your phone.',
      h1: 'Instagram story maker for vertical 9:16 designs',
      lead: 'One size works for Instagram stories, Facebook stories and WhatsApp status: 1080 × 1920.',
      label: 'Story',
      intro: [
        'Stories fill the whole phone screen, but the app draws its own buttons over the top and bottom. A story design works when the main message sits in the middle band and nothing important hides under the profile name or the reply box.',
        'The editor is built to work on phones too: drag with one finger, pinch to zoom, and pick fonts from a bottom sheet.',
      ],
      steps: [
        'Start a 9:16 story (1080 × 1920).',
        'Place your text and photo in the middle area, leaving space at the top and bottom.',
        'Download as PNG or JPG and add it to your story or WhatsApp status.',
      ],
      tips: [
        'Leave about 250 px clear at the top and bottom for the app\'s own buttons.',
        'Large text (60 px or more at this size) stays readable on small phones.',
        'If you plan to add a link sticker in the app, leave an empty spot for it.',
      ],
      faq: [
        { q: 'What is the size of an Instagram story?', a: '1080 × 1920 px, a 9:16 ratio. The same size works for Facebook stories and WhatsApp status.' },
        { q: 'Can I make a story on my phone?', a: 'Yes. The editor runs in mobile browsers with touch gestures; a bigger screen just makes detailed work easier.' },
        { q: 'Can I add music or animation?', a: 'Not yet. Stories are exported as still images for now; animation is planned for a later version.' },
      ],
    },
    bn: {
      title: 'ইনস্টাগ্রাম স্টোরি মেকার — ফ্রি ১০৮০×১৯২০ | ShobFree Art',
      description: 'ইনস্টাগ্রাম, ফেসবুক স্টোরি আর হোয়াটসঅ্যাপ স্ট্যাটাসের জন্য ১০৮০ × ১৯২০ মাপে খাড়া ডিজাইন বানান। বাংলা-ইংরেজি লেখা, ফ্রি ডাউনলোড, মোবাইলেও চলে।',
      h1: 'খাড়া ৯:১৬ ডিজাইনের জন্য ইনস্টাগ্রাম স্টোরি মেকার',
      lead: 'ইনস্টাগ্রাম স্টোরি, ফেসবুক স্টোরি আর হোয়াটসঅ্যাপ স্ট্যাটাস — তিনটের জন্যই এক মাপ: ১০৮০ × ১৯২০।',
      label: 'স্টোরি',
      intro: [
        'স্টোরি পুরো ফোনের স্ক্রিন জুড়ে দেখায়, কিন্তু অ্যাপ ওপরে আর নিচে নিজের বাটন বসিয়ে দেয়। তাই মূল বার্তা মাঝের অংশে রাখলে, আর প্রোফাইলের নাম বা রিপ্লাই বক্সের নিচে জরুরি কিছু না রাখলে, ডিজাইনটা ঠিকমতো কাজ করে।',
        'এডিটর ফোনেও চলার মতো করে বানানো: এক আঙুলে টেনে সরান, দুই আঙুলে জুম করুন, নিচ থেকে ওঠা প্যানেল থেকে ফন্ট বাছুন।',
      ],
      steps: [
        '৯:১৬ স্টোরি (১০৮০ × ১৯২০) দিয়ে শুরু করুন।',
        'লেখা আর ছবি মাঝের অংশে বসান, ওপরে-নিচে কিছুটা ফাঁকা রাখুন।',
        'PNG বা JPG ডাউনলোড করে স্টোরি বা হোয়াটসঅ্যাপ স্ট্যাটাসে দিন।',
      ],
      tips: [
        'অ্যাপের বাটনের জন্য ওপরে আর নিচে মোটামুটি ২৫০ পিক্সেল ফাঁকা রাখুন।',
        'এই মাপে ৬০ পিক্সেল বা তার বড় লেখা ছোট ফোনেও পড়া যায়।',
        'অ্যাপে লিংক স্টিকার দেওয়ার ইচ্ছা থাকলে তার জন্য একটা খালি জায়গা রাখুন।',
      ],
      faq: [
        { q: 'ইনস্টাগ্রাম স্টোরির মাপ কত?', a: '১০৮০ × ১৯২০ পিক্সেল, অনুপাত ৯:১৬। ফেসবুক স্টোরি আর হোয়াটসঅ্যাপ স্ট্যাটাসেও একই মাপ চলে।' },
        { q: 'ফোনে কি স্টোরি বানানো যাবে?', a: 'হ্যাঁ। মোবাইল ব্রাউজারে টাচ দিয়েই এডিটর চলে; বড় স্ক্রিনে শুধু খুঁটিনাটি কাজ একটু সহজ হয়।' },
        { q: 'মিউজিক বা অ্যানিমেশন দেওয়া যাবে?', a: 'এখনো না। আপাতত স্টোরি স্থির ছবি হিসেবে এক্সপোর্ট হয়; অ্যানিমেশন পরের সংস্করণে আসার পরিকল্পনা আছে।' },
      ],
    },
  },
  {
    slug: 'youtube-thumbnail-maker',
    cat: 'youtube-thumbnail',
    presets: ['yt-thumb', 'yt-banner'],
    shape: 'wide',
    en: {
      title: 'Free YouTube Thumbnail Maker 1280×720 | ShobFree Art',
      description: 'Make YouTube thumbnails and channel art online for free. 1280 × 720 preset, bold text effects, Bangla fonts, JPG under 2 MB. No sign-up.',
      h1: 'YouTube thumbnail maker, free and without sign-up',
      lead: 'Bold, readable thumbnails at 1280 × 720, plus channel art at 2560 × 1440.',
      label: 'YouTube thumbnail',
      intro: [
        'A thumbnail is judged at the size of a postage stamp, next to a dozen others. Big faces, few words and strong contrast win. The editor gives you outline, shadow and glow text effects so a short title stays readable on any background.',
        'Bangla channels get the same tools: bold Bangla fonts, correct conjuncts, and effects that do not break the letters.',
      ],
      steps: [
        'Open the 1280 × 720 thumbnail size.',
        'Add a photo, then 2–5 words of text with an outline or shadow.',
        'Export as JPG (it stays well under YouTube\'s 2 MB limit) and upload it in YouTube Studio.',
      ],
      tips: [
        'Zoom the canvas out to about 20% to see how the thumbnail looks in a list.',
        'Avoid the bottom-right corner: YouTube puts the video length there.',
        'Do not repeat the video title word for word; the thumbnail and title should add to each other.',
        'Channel art: keep logos and text inside the central 1546 × 423 area so it shows on every device.',
      ],
      faq: [
        { q: 'What is the right YouTube thumbnail size?', a: '1280 × 720 px (16:9), under 2 MB, as JPG, PNG or GIF. The preset is ready in the editor.' },
        { q: 'Can I write the thumbnail in Bangla?', a: 'Yes. Bold Bangla fonts are included, and text effects such as outline and shadow keep conjuncts intact.' },
        { q: 'Can I remove the background from my photo?', a: 'Not in this version. An in-browser background remover is planned; until then, use a photo with a plain background or a cut-out PNG.' },
      ],
    },
    bn: {
      title: 'ফ্রি ইউটিউব থাম্বনেইল মেকার ১২৮০×৭২০ | ShobFree Art',
      description: 'অনলাইনে ফ্রিতে ইউটিউব থাম্বনেইল আর চ্যানেল আর্ট বানান। ১২৮০ × ৭২০ মাপ, মোটা লেখার ইফেক্ট, বাংলা ফন্ট, ২ এমবির কম JPG। সাইন-আপ নেই।',
      h1: 'ইউটিউব থাম্বনেইল মেকার, ফ্রি ও সাইন-আপ ছাড়া',
      lead: '১২৮০ × ৭২০ মাপে চোখে-পড়া, পড়তে সহজ থাম্বনেইল, আর ২৫৬০ × ১৪৪০ মাপে চ্যানেল আর্ট।',
      label: 'ইউটিউব থাম্বনেইল',
      intro: [
        'থাম্বনেইলের বিচার হয় ডাকটিকিটের মতো ছোট আকারে, আরও এক ডজন থাম্বনেইলের পাশে। বড় মুখ, অল্প শব্দ আর জোরালো কনট্রাস্ট — এগুলোই জেতে। এডিটরে লেখার আউটলাইন, শ্যাডো আর গ্লো ইফেক্ট আছে, যেন ছোট শিরোনাম যেকোনো ব্যাকগ্রাউন্ডে পড়া যায়।',
        'বাংলা চ্যানেলের জন্যও একই সুবিধা: মোটা বাংলা ফন্ট, সঠিক যুক্তাক্ষর, আর এমন ইফেক্ট যা অক্ষর ভাঙে না।',
      ],
      steps: [
        '১২৮০ × ৭২০ থাম্বনেইল মাপটি খুলুন।',
        'একটা ছবি দিন, তারপর আউটলাইন বা শ্যাডোসহ ২–৫ শব্দের লেখা।',
        'JPG এক্সপোর্ট করুন (ইউটিউবের ২ এমবি সীমার অনেক নিচে থাকে) আর ইউটিউব স্টুডিওতে আপলোড করুন।',
      ],
      tips: [
        'ক্যানভাস ২০% এর মতো ছোট করে দেখুন, তালিকায় থাম্বনেইলটা কেমন লাগবে।',
        'নিচের ডান কোণ এড়িয়ে চলুন: ইউটিউব সেখানে ভিডিওর দৈর্ঘ্য দেখায়।',
        'ভিডিওর শিরোনাম হুবহু থাম্বনেইলে লিখবেন না; দুটো মিলে যেন বেশি কিছু বলে।',
        'চ্যানেল আর্টে লোগো আর লেখা মাঝের ১৫৪৬ × ৪২৩ অংশে রাখুন, তাহলে সব ডিভাইসে দেখাবে।',
      ],
      faq: [
        { q: 'ইউটিউব থাম্বনেইলের সঠিক মাপ কত?', a: '১২৮০ × ৭২০ পিক্সেল (১৬:৯), ২ এমবির কম, JPG, PNG বা GIF। মাপটি এডিটরে তৈরি আছে।' },
        { q: 'থাম্বনেইলে বাংলা লেখা যাবে?', a: 'হ্যাঁ। মোটা বাংলা ফন্ট আছে, আর আউটলাইন বা শ্যাডোর মতো ইফেক্টেও যুক্তাক্ষর ঠিক থাকে।' },
        { q: 'ছবির ব্যাকগ্রাউন্ড মুছে ফেলা যাবে?', a: 'এই সংস্করণে না। ব্রাউজারেই ব্যাকগ্রাউন্ড রিমুভার আনার পরিকল্পনা আছে; ততদিন সাদামাটা ব্যাকগ্রাউন্ডের ছবি বা কাটা PNG ব্যবহার করুন।' },
      ],
    },
  },
  {
    slug: 'poster-maker',
    cat: 'poster',
    presets: ['a3', 'poster-18x24', 'a4'],
    shape: 'doc',
    en: {
      title: 'Free Poster Maker Online, Bangla Ready | ShobFree Art',
      description: 'Design posters for events, shops and campaigns in A3, A4 or 18×24 in. Bangla poster maker online with correct fonts, print PDF and PNG. Free.',
      h1: 'Free online poster maker, including Bangla posters',
      lead: 'Print-size posters for events, shops, coaching centres and campaigns — in Bangla, English or both.',
      label: 'Poster',
      intro: [
        'A poster on a wall is read from a few metres away. That means one large headline, a clear date and place, and enough empty space for the eye to rest. The print presets (A3, A4 and 18 × 24 in) are set at 300 dpi so the file is sharp when a press prints it.',
        'Looking for a Bangla poster maker online? Bangla is not an afterthought here: the editor ships Bangla fonts and renders juktakkhor correctly on screen and in the downloaded file, so a press receives exactly what you designed.',
      ],
      steps: [
        'Pick A3, A4 or 18 × 24 in.',
        'Write the headline first, then the details: date, time, place, contact.',
        'Download a print PDF (with bleed if your press asks for it) or a PNG for sharing online.',
      ],
      tips: [
        'Make the headline readable from across the room: at A3, that is roughly 150 px tall letters or more.',
        'Ask your press whether they need 3 mm bleed; add it at export, not by stretching the design.',
        'Check phone numbers and dates twice before printing a hundred copies.',
        'A one-colour background with one strong accent prints more reliably than photos on cheap paper.',
      ],
      faq: [
        { q: 'Can I make a Bangla poster online for free?', a: 'Yes. Open the editor, choose a poster size and type in Bangla. Fonts, export and printing files are all free, with no watermark.' },
        { q: 'Is the PDF good enough for printing?', a: 'Print presets are 300 dpi, and PDF export can add bleed and crop marks. Bangla text is converted to shapes in the PDF, so it prints correctly even if the press does not have your font.' },
        { q: 'What poster sizes are available?', a: 'A3 (297 × 420 mm), A4 (210 × 297 mm) and 18 × 24 in are presets. You can also type a custom size.' },
        { q: 'Can I make a banner or festoon for printing?', a: 'Yes, set a custom size in millimetres or inches. For very large banners, check with your press what resolution they need.' },
      ],
    },
    bn: {
      title: 'ফ্রি অনলাইন পোস্টার মেকার, বাংলা সহ | ShobFree Art',
      description: 'অনুষ্ঠান, দোকান বা প্রচারণার পোস্টার বানান A3, A4 বা ১৮×২৪ ইঞ্চিতে। অনলাইনে বাংলা পোস্টার মেকার, সঠিক ফন্ট, প্রিন্টের PDF ও PNG। ফ্রি।',
      h1: 'ফ্রি অনলাইন পোস্টার মেকার — বাংলা পোস্টারও',
      lead: 'অনুষ্ঠান, দোকান, কোচিং সেন্টার আর প্রচারণার জন্য প্রিন্ট মাপের পোস্টার — বাংলায়, ইংরেজিতে বা দুই ভাষাতেই।',
      label: 'পোস্টার',
      intro: [
        'দেয়ালের পোস্টার মানুষ পড়ে কয়েক মিটার দূর থেকে। তাই দরকার একটা বড় শিরোনাম, পরিষ্কার তারিখ ও স্থান, আর চোখকে বিশ্রাম দেওয়ার মতো ফাঁকা জায়গা। প্রিন্টের মাপগুলো (A3, A4, ১৮ × ২৪ ইঞ্চি) ৩০০ ডিপিআই-তে সেট করা, তাই প্রেসে ছাপলেও ফাইল ঝকঝকে থাকে।',
        'অনলাইনে বাংলা পোস্টার মেকার খুঁজছেন? এখানে বাংলা কোনো বাড়তি সংযোজন নয়: এডিটরে বাংলা ফন্ট আছে, আর স্ক্রিনে ও ডাউনলোড করা ফাইলে যুক্তাক্ষর সঠিক থাকে, তাই প্রেস ঠিক সেটাই পায় যা আপনি ডিজাইন করেছেন।',
      ],
      steps: [
        'A3, A4 বা ১৮ × ২৪ ইঞ্চি বেছে নিন।',
        'আগে শিরোনাম লিখুন, তারপর বিস্তারিত: তারিখ, সময়, স্থান, যোগাযোগ।',
        'প্রিন্টের PDF (প্রেস চাইলে ব্লিডসহ) বা অনলাইনে শেয়ারের জন্য PNG ডাউনলোড করুন।',
      ],
      tips: [
        'শিরোনাম এমন বড় করুন যেন ঘরের ওপাশ থেকে পড়া যায়: A3-তে মোটামুটি ১৫০ পিক্সেল বা তার বেশি উঁচু অক্ষর।',
        'প্রেসকে জিজ্ঞেস করুন ৩ মিমি ব্লিড লাগবে কিনা; ডিজাইন টেনে বড় না করে এক্সপোর্টের সময় ব্লিড যোগ করুন।',
        'একশো কপি ছাপার আগে ফোন নম্বর আর তারিখ দুবার মিলিয়ে নিন।',
        'সস্তা কাগজে ছবির চেয়ে এক রঙের ব্যাকগ্রাউন্ডে একটা জোরালো অ্যাকসেন্ট রং বেশি নির্ভরযোগ্যভাবে ছাপা হয়।',
      ],
      faq: [
        { q: 'অনলাইনে কি ফ্রিতে বাংলা পোস্টার বানানো যায়?', a: 'হ্যাঁ। এডিটর খুলে পোস্টারের মাপ বাছুন আর বাংলায় লিখুন। ফন্ট, এক্সপোর্ট আর প্রিন্ট ফাইল — সবই ফ্রি, ওয়াটারমার্ক ছাড়া।' },
        { q: 'PDF কি প্রিন্টের জন্য যথেষ্ট ভালো?', a: 'প্রিন্টের মাপগুলো ৩০০ ডিপিআই, আর PDF এক্সপোর্টে ব্লিড ও ক্রপ মার্ক যোগ করা যায়। PDF-এ বাংলা লেখা আকৃতিতে (আউটলাইন) রূপান্তর হয়, তাই প্রেসে আপনার ফন্ট না থাকলেও ঠিকঠাক ছাপা হয়।' },
        { q: 'কোন কোন পোস্টার মাপ আছে?', a: 'A3 (২৯৭ × ৪২০ মিমি), A4 (২১০ × ২৯৭ মিমি) আর ১৮ × ২৪ ইঞ্চি তৈরি আছে। চাইলে নিজের মাপও লিখে দিতে পারেন।' },
        { q: 'প্রিন্টের জন্য ব্যানার বা ফেস্টুন বানানো যাবে?', a: 'হ্যাঁ, মিলিমিটার বা ইঞ্চিতে নিজের মাপ দিন। খুব বড় ব্যানারের জন্য প্রেসকে জিজ্ঞেস করে নিন কত রেজোলিউশন লাগবে।' },
      ],
    },
  },
  {
    slug: 'flyer-maker',
    cat: 'flyer',
    presets: ['a5', 'a4', 'letter'],
    shape: 'doc',
    en: {
      title: 'Free Flyer Maker — A5, A4 and Letter | ShobFree Art',
      description: 'Make flyers and leaflets for shops, classes and offers. A5, A4 and US Letter at 300 dpi, two-sided pages, print PDF. Free, no account needed.',
      h1: 'Flyer maker for handouts, leaflets and offers',
      lead: 'Small print pieces that people hold in their hand: A5, A4 and US Letter, front and back.',
      label: 'Flyer',
      intro: [
        'A flyer has a few seconds to say what it is, why it matters and what to do next. Use the front for the offer and the back for details such as a price list, a map description or opening hours. Each side is simply a page in the same design.',
        'The same file can go to a press as a PDF and to WhatsApp groups as a JPG, so you design once.',
      ],
      steps: [
        'Choose A5 (the common handout size), A4 or US Letter.',
        'Design the front, then add a second page for the back.',
        'Export a print PDF for the press and a JPG for sharing on messaging apps.',
      ],
      tips: [
        'One offer per flyer. If you have five offers, make the best one big and list the rest.',
        'Put contact details where they are easy to photograph: a phone number, a QR code or both.',
        'Keep text at least 5 mm from the trim edge so the cutter does not clip it.',
      ],
      faq: [
        { q: 'What size is a standard flyer?', a: 'A5 (148 × 210 mm) is the most common handout size in Bangladesh and Europe; US Letter (8.5 × 11 in) in North America. Both are presets.' },
        { q: 'Can I make a two-sided flyer?', a: 'Yes. Add a second page; the PDF export keeps pages in order for double-sided printing.' },
        { q: 'Can I add a QR code?', a: 'Yes. The QR code element turns a link or phone number into a scannable code inside your design.' },
      ],
    },
    bn: {
      title: 'ফ্রি ফ্লায়ার মেকার — A5, A4 ও লেটার | ShobFree Art',
      description: 'দোকান, ক্লাস বা অফারের জন্য ফ্লায়ার ও লিফলেট বানান। ৩০০ ডিপিআই-তে A5, A4, ইউএস লেটার; দুই পিঠের পেজ, প্রিন্টের PDF। ফ্রি, অ্যাকাউন্ট লাগে না।',
      h1: 'হ্যান্ডবিল, লিফলেট আর অফারের ফ্লায়ার মেকার',
      lead: 'মানুষ হাতে নিয়ে পড়ে এমন ছোট প্রিন্ট: A5, A4 আর ইউএস লেটার, সামনে-পেছনে দুই পিঠ।',
      label: 'ফ্লায়ার',
      intro: [
        'ফ্লায়ারের হাতে থাকে মাত্র কয়েক সেকেন্ড — এটা কী, কেন দরকারি, আর এরপর কী করতে হবে তা বলার জন্য। সামনের পিঠে অফার দিন, পেছনে বিস্তারিত: দামের তালিকা, ঠিকানার বর্ণনা বা খোলার সময়। প্রতিটা পিঠ একই ডিজাইনের একেকটা পেজ।',
        'একই ফাইল প্রেসে যাবে PDF হয়ে, আর হোয়াটসঅ্যাপ গ্রুপে যাবে JPG হয়ে — ডিজাইন একবারই করবেন।',
      ],
      steps: [
        'A5 (সবচেয়ে প্রচলিত হ্যান্ডবিল মাপ), A4 বা ইউএস লেটার বেছে নিন।',
        'সামনের পিঠ ডিজাইন করুন, তারপর পেছনের জন্য দ্বিতীয় পেজ যোগ করুন।',
        'প্রেসের জন্য প্রিন্ট PDF আর মেসেজিং অ্যাপে শেয়ারের জন্য JPG এক্সপোর্ট করুন।',
      ],
      tips: [
        'এক ফ্লায়ারে একটা অফার। পাঁচটা অফার থাকলে সেরাটা বড় করে দিন, বাকিগুলো তালিকায়।',
        'যোগাযোগের তথ্য এমন জায়গায় দিন যেন সহজে ছবি তোলা যায়: ফোন নম্বর, QR কোড বা দুটোই।',
        'কাটার কিনারা থেকে লেখা অন্তত ৫ মিমি দূরে রাখুন, যেন কাটার সময় কেটে না যায়।',
      ],
      faq: [
        { q: 'সাধারণ ফ্লায়ারের মাপ কত?', a: 'বাংলাদেশ ও ইউরোপে A5 (১৪৮ × ২১০ মিমি) সবচেয়ে প্রচলিত হ্যান্ডবিল মাপ; উত্তর আমেরিকায় ইউএস লেটার (৮.৫ × ১১ ইঞ্চি)। দুটোই তৈরি আছে।' },
        { q: 'দুই পিঠের ফ্লায়ার বানানো যাবে?', a: 'হ্যাঁ। দ্বিতীয় পেজ যোগ করুন; PDF এক্সপোর্টে পেজের ক্রম ঠিক থাকে, দুই পিঠে ছাপার জন্য।' },
        { q: 'QR কোড দেওয়া যাবে?', a: 'হ্যাঁ। QR কোড এলিমেন্ট দিয়ে লিংক বা ফোন নম্বরকে স্ক্যান করার মতো কোডে রূপ দিয়ে ডিজাইনে বসাতে পারবেন।' },
      ],
    },
  },
  {
    slug: 'invitation-card-maker',
    cat: 'invitation',
    presets: ['invitation-5x7', 'story', 'a5'],
    shape: 'portrait',
    en: {
      title: 'Free Invitation Card Maker Online | ShobFree Art',
      description: 'Design invitation cards for birthdays, aqiqah, milad, openings and parties. Print at 5×7 in or share a digital card on WhatsApp. Free, Bangla ready.',
      h1: 'Invitation card maker for every occasion',
      lead: 'Birthday, aqiqah, milad mahfil, shop opening, reunion: print it at 5 × 7 in or send it on WhatsApp.',
      label: 'Invitation card',
      intro: [
        'Many invitations are now sent as images on WhatsApp and Messenger, while family elders still like a printed card. Design the card once at 5 × 7 in for printing, then make a 9:16 copy for phones from the same design.',
        'Bilingual invitations are common, so you can set the names in a decorative Bangla font and the details in a simple English one, or the other way round.',
      ],
      steps: [
        'Start with the 5 × 7 in print card or the 1080 × 1920 phone card.',
        'Add the occasion, the host\'s name, date, time, venue and an RSVP number.',
        'Download a PDF for printing or a JPG to share with guests.',
      ],
      tips: [
        'Write the date with the weekday ("Friday, 4 December") so nobody has to check a calendar.',
        'For a digital card, add the venue\'s map link as a QR code.',
        'Decorative fonts are lovely for names, but use a plain font for the address and phone number.',
      ],
      faq: [
        { q: 'What size is an invitation card?', a: '5 × 7 in (127 × 178 mm) is the most common printed size. For phones, use 1080 × 1920 px.' },
        { q: 'Can I write the invitation in Bangla and English?', a: 'Yes. Mix both languages in one card; each text box can have its own font.' },
        { q: 'Can I send it on WhatsApp?', a: 'Yes. Export a JPG or PNG and share it like any photo.' },
      ],
    },
    bn: {
      title: 'ফ্রি দাওয়াত কার্ড ও আমন্ত্রণপত্র মেকার | ShobFree Art',
      description: 'জন্মদিন, আকিকা, মিলাদ, উদ্বোধন বা পার্টির দাওয়াত কার্ড বানান। ৫×৭ ইঞ্চিতে ছাপুন বা হোয়াটসঅ্যাপে ডিজিটাল কার্ড পাঠান। ফ্রি, বাংলায়।',
      h1: 'যেকোনো অনুষ্ঠানের দাওয়াত কার্ড মেকার',
      lead: 'জন্মদিন, আকিকা, মিলাদ মাহফিল, দোকানের উদ্বোধন, পুনর্মিলনী: ৫ × ৭ ইঞ্চিতে ছাপুন বা হোয়াটসঅ্যাপে পাঠান।',
      label: 'দাওয়াত কার্ড',
      intro: [
        'এখন অনেক দাওয়াতই হোয়াটসঅ্যাপ আর মেসেঞ্জারে ছবি হিসেবে যায়, আবার পরিবারের মুরুব্বিরা এখনো ছাপা কার্ড পছন্দ করেন। প্রিন্টের জন্য ৫ × ৭ ইঞ্চিতে একবার কার্ড ডিজাইন করুন, তারপর একই ডিজাইন থেকে ফোনের জন্য ৯:১৬ কপি বানিয়ে নিন।',
        'দুই ভাষার দাওয়াতপত্র বেশ প্রচলিত — নামগুলো নকশাদার বাংলা ফন্টে আর বিস্তারিত সাদামাটা ইংরেজি ফন্টে দিতে পারেন, বা উল্টোটা।',
      ],
      steps: [
        '৫ × ৭ ইঞ্চির প্রিন্ট কার্ড বা ১০৮০ × ১৯২০ ফোন কার্ড দিয়ে শুরু করুন।',
        'অনুষ্ঠানের নাম, আয়োজকের নাম, তারিখ, সময়, স্থান আর যোগাযোগের নম্বর দিন।',
        'ছাপার জন্য PDF বা অতিথিদের পাঠানোর জন্য JPG ডাউনলোড করুন।',
      ],
      tips: [
        'তারিখের সঙ্গে বারও লিখুন ("শুক্রবার, ৪ ডিসেম্বর"), কাউকে ক্যালেন্ডার দেখতে হবে না।',
        'ডিজিটাল কার্ডে অনুষ্ঠানস্থলের ম্যাপ লিংক QR কোড হিসেবে দিন।',
        'নামের জন্য নকশাদার ফন্ট সুন্দর, কিন্তু ঠিকানা আর ফোন নম্বর সাদামাটা ফন্টে দিন।',
      ],
      faq: [
        { q: 'দাওয়াত কার্ডের মাপ কত?', a: 'ছাপা কার্ডে ৫ × ৭ ইঞ্চি (১২৭ × ১৭৮ মিমি) সবচেয়ে প্রচলিত। ফোনের জন্য ১০৮০ × ১৯২০ পিক্সেল ব্যবহার করুন।' },
        { q: 'বাংলা আর ইংরেজি মিলিয়ে লেখা যাবে?', a: 'হ্যাঁ। এক কার্ডেই দুই ভাষা মেশান; প্রতিটা লেখার বাক্সে আলাদা ফন্ট দেওয়া যায়।' },
        { q: 'হোয়াটসঅ্যাপে পাঠানো যাবে?', a: 'হ্যাঁ। JPG বা PNG এক্সপোর্ট করে অন্য যেকোনো ছবির মতোই শেয়ার করুন।' },
      ],
    },
  },
  {
    slug: 'wedding-card-maker',
    cat: 'wedding',
    presets: ['invitation-5x7', 'a5', 'story'],
    shape: 'portrait',
    en: {
      title: 'Wedding Card Maker — Bangla & English, Free | ShobFree Art',
      description: 'Design wedding, holud and walima invitation cards in Bangla and English. Print-ready 5×7 in PDF or a digital card for WhatsApp. Free, no watermark.',
      h1: 'Wedding card maker for biye, holud and walima',
      lead: 'Elegant bilingual wedding cards, printed or digital, with names set beautifully in Bangla.',
      label: 'Wedding card',
      intro: [
        'A wedding card usually carries more than one event — gaye holud, the wedding and the walima or reception — each with its own date and venue. Use one page per event, or a front page with the couple\'s names and an inside page with the schedule.',
        'Names in Bangla deserve a good font. Every Bangla font in the editor is checked for correct conjuncts, so a name like "শ্রাবন্তী" or "ঋদ্ধি" will not break.',
      ],
      steps: [
        'Choose a 5 × 7 in card for printing or 1080 × 1920 for a digital invitation.',
        'Add the couple\'s names, the families, and each event with date, time and venue.',
        'Send a print PDF to the press, and a JPG to friends who live far away.',
      ],
      tips: [
        'Ask both families to proofread the names and spellings before printing.',
        'Gold-coloured text on screen prints as flat yellow-brown; ask your press about foil if you want real gold.',
        'Keep a digital version without the home address if you will share it in public groups.',
      ],
      faq: [
        { q: 'Can I make a Bangla wedding card for free?', a: 'Yes. All fonts, elements and exports are free, with no watermark on the card.' },
        { q: 'Can one card include holud, wedding and walima?', a: 'Yes. Add a page for each event or list them together; multi-page designs export as one PDF.' },
        { q: 'Will the printed card match the screen?', a: 'Shapes and text match exactly. Colours can shift a little on paper, so ask your press for a test print if colour matters.' },
      ],
    },
    bn: {
      title: 'বিয়ের কার্ড মেকার — বাংলা ও ইংরেজি, ফ্রি | ShobFree Art',
      description: 'বাংলা ও ইংরেজিতে বিয়ে, গায়ে হলুদ আর ওয়ালিমার দাওয়াত কার্ড ডিজাইন করুন। ছাপার উপযোগী ৫×৭ ইঞ্চি PDF বা হোয়াটসঅ্যাপের ডিজিটাল কার্ড। ফ্রি।',
      h1: 'বিয়ে, গায়ে হলুদ আর ওয়ালিমার কার্ড মেকার',
      lead: 'ছাপা বা ডিজিটাল — রুচিশীল দুই ভাষার বিয়ের কার্ড, বাংলায় সুন্দর করে লেখা নাম।',
      label: 'বিয়ের কার্ড',
      intro: [
        'বিয়ের কার্ডে সাধারণত একাধিক অনুষ্ঠান থাকে — গায়ে হলুদ, বিয়ে আর ওয়ালিমা বা বৌভাত — প্রতিটার আলাদা তারিখ আর স্থান। প্রতি অনুষ্ঠানে একটা করে পেজ নিন, অথবা সামনের পেজে বর-কনের নাম আর ভেতরের পেজে অনুষ্ঠানসূচি।',
        'বাংলা নামের জন্য দরকার ভালো ফন্ট। এডিটরের প্রতিটা বাংলা ফন্ট যুক্তাক্ষরের জন্য যাচাই করা, তাই "শ্রাবন্তী" বা "ঋদ্ধি"-র মতো নাম ভাঙবে না।',
      ],
      steps: [
        'ছাপার জন্য ৫ × ৭ ইঞ্চি কার্ড বা ডিজিটাল দাওয়াতের জন্য ১০৮০ × ১৯২০ বেছে নিন।',
        'বর-কনের নাম, দুই পরিবারের পরিচয়, আর প্রতিটা অনুষ্ঠানের তারিখ, সময় ও স্থান দিন।',
        'প্রেসে প্রিন্ট PDF পাঠান, আর দূরের বন্ধুদের পাঠান JPG।',
      ],
      tips: [
        'ছাপার আগে দুই পরিবারকে দিয়ে নাম আর বানান মিলিয়ে নিন।',
        'স্ক্রিনের সোনালি রং কাগজে সমতল হলদে-বাদামি হয়ে ছাপা হয়; আসল সোনালি চাইলে প্রেসকে ফয়েলের কথা জিজ্ঞেস করুন।',
        'পাবলিক গ্রুপে শেয়ার করলে বাড়ির ঠিকানা ছাড়া একটা ডিজিটাল সংস্করণ রাখুন।',
      ],
      faq: [
        { q: 'ফ্রিতে কি বাংলা বিয়ের কার্ড বানানো যায়?', a: 'হ্যাঁ। সব ফন্ট, এলিমেন্ট আর এক্সপোর্ট ফ্রি, কার্ডে কোনো ওয়াটারমার্ক নেই।' },
        { q: 'এক কার্ডে গায়ে হলুদ, বিয়ে আর ওয়ালিমা রাখা যাবে?', a: 'হ্যাঁ। প্রতি অনুষ্ঠানে একটা পেজ যোগ করুন বা সবগুলো একসঙ্গে তালিকা করুন; একাধিক পেজের ডিজাইন একটা PDF হয়ে এক্সপোর্ট হয়।' },
        { q: 'ছাপা কার্ড কি স্ক্রিনের মতোই হবে?', a: 'আকার আর লেখা হুবহু মিলবে। কাগজে রং একটু বদলাতে পারে, তাই রং জরুরি হলে প্রেসের কাছে টেস্ট প্রিন্ট চেয়ে নিন।' },
      ],
    },
  },
  {
    slug: 'business-card-maker',
    cat: 'business-card',
    presets: ['business-card-eu', 'business-card'],
    shape: 'card',
    en: {
      title: 'Free Business Card Maker, Print Ready | ShobFree Art',
      description: 'Design two-sided business cards at 85×55 mm or 3.5×2 in, 300 dpi, with bleed and crop marks in the PDF. Add a QR code. Free, no sign-up.',
      h1: 'Business card maker with print-ready PDF',
      lead: 'Front and back, the two standard sizes, 300 dpi, bleed and crop marks — ready for any local press.',
      label: 'Business card',
      intro: [
        'Business cards are small, so every millimetre counts. The editor shows the card at its real proportions, and the PDF export can add 3 mm bleed and crop marks, which is what most presses ask for.',
        'Use the back for a QR code that opens your website, WhatsApp chat or location, so people do not have to type anything.',
      ],
      steps: [
        'Choose 85 × 55 mm (common in Bangladesh and Europe) or 89 × 51 mm (3.5 × 2 in, US).',
        'Design the front with name, title and contact; add a second page for the back.',
        'Export a PDF with bleed and crop marks and send it to your press.',
      ],
      tips: [
        'Keep text at least 4 mm inside the edge; cutting machines can drift by a millimetre or two.',
        'Text smaller than about 7 pt is hard to read once printed.',
        'Test your QR code with two different phones before printing.',
      ],
      faq: [
        { q: 'What is the standard business card size?', a: '85 × 55 mm is common in Bangladesh and Europe; 3.5 × 2 in (89 × 51 mm) in the US. Both are presets at 300 dpi.' },
        { q: 'Does the PDF include bleed?', a: 'You can add bleed (for example 3 mm) and crop marks when exporting a PDF.' },
        { q: 'Can I add a QR code?', a: 'Yes. Add the QR element and paste a link, phone number or text.' },
      ],
    },
    bn: {
      title: 'ফ্রি বিজনেস কার্ড মেকার, ছাপার উপযোগী | ShobFree Art',
      description: '৮৫×৫৫ মিমি বা ৩.৫×২ ইঞ্চিতে দুই পিঠের বিজনেস কার্ড বানান, ৩০০ ডিপিআই, PDF-এ ব্লিড ও ক্রপ মার্ক। QR কোড যোগ করুন। ফ্রি, সাইন-আপ নেই।',
      h1: 'ছাপার উপযোগী PDF-সহ বিজনেস কার্ড মেকার',
      lead: 'সামনে-পেছনে দুই পিঠ, দুটো প্রচলিত মাপ, ৩০০ ডিপিআই, ব্লিড ও ক্রপ মার্ক — যেকোনো স্থানীয় প্রেসের জন্য তৈরি।',
      label: 'বিজনেস কার্ড',
      intro: [
        'বিজনেস কার্ড ছোট, তাই প্রতিটা মিলিমিটার গুরুত্বপূর্ণ। এডিটরে কার্ড আসল অনুপাতেই দেখায়, আর PDF এক্সপোর্টে ৩ মিমি ব্লিড ও ক্রপ মার্ক যোগ করা যায় — বেশিরভাগ প্রেস এটাই চায়।',
        'পেছনের পিঠে এমন একটা QR কোড দিন যা আপনার ওয়েবসাইট, হোয়াটসঅ্যাপ চ্যাট বা লোকেশন খুলে দেয়, তাহলে কাউকে কিছু টাইপ করতে হবে না।',
      ],
      steps: [
        '৮৫ × ৫৫ মিমি (বাংলাদেশ ও ইউরোপে প্রচলিত) বা ৮৯ × ৫১ মিমি (৩.৫ × ২ ইঞ্চি, যুক্তরাষ্ট্র) বেছে নিন।',
        'সামনে নাম, পদবি আর যোগাযোগের তথ্য দিন; পেছনের জন্য দ্বিতীয় পেজ যোগ করুন।',
        'ব্লিড ও ক্রপ মার্কসহ PDF এক্সপোর্ট করে প্রেসে পাঠান।',
      ],
      tips: [
        'কিনারা থেকে লেখা অন্তত ৪ মিমি ভেতরে রাখুন; কাটার মেশিন এক-দুই মিলিমিটার সরে যেতে পারে।',
        'মোটামুটি ৭ পয়েন্টের চেয়ে ছোট লেখা ছাপার পর পড়া কঠিন।',
        'ছাপার আগে দুটো আলাদা ফোনে QR কোড স্ক্যান করে দেখুন।',
      ],
      faq: [
        { q: 'বিজনেস কার্ডের প্রচলিত মাপ কত?', a: 'বাংলাদেশ ও ইউরোপে ৮৫ × ৫৫ মিমি প্রচলিত; যুক্তরাষ্ট্রে ৩.৫ × ২ ইঞ্চি (৮৯ × ৫১ মিমি)। দুটোই ৩০০ ডিপিআই-তে তৈরি আছে।' },
        { q: 'PDF-এ কি ব্লিড থাকে?', a: 'PDF এক্সপোর্টের সময় ব্লিড (যেমন ৩ মিমি) আর ক্রপ মার্ক যোগ করতে পারবেন।' },
        { q: 'QR কোড দেওয়া যাবে?', a: 'হ্যাঁ। QR এলিমেন্ট যোগ করে লিংক, ফোন নম্বর বা লেখা বসিয়ে দিন।' },
      ],
    },
  },
  {
    slug: 'cv-maker',
    cat: 'resume',
    presets: ['resume', 'letter'],
    shape: 'doc',
    en: {
      title: 'Free CV Maker & Resume Builder Online | ShobFree Art',
      description: 'Design a clean CV or resume on A4 or US Letter and download a PDF. Free, no sign-up, your personal details stay in your browser, not on a server.',
      h1: 'Free CV maker and resume designer',
      lead: 'A clear, well-spaced CV on A4 or Letter. Your personal details never leave your browser.',
      label: 'CV / Resume',
      intro: [
        'A CV contains your phone number, address and work history, so privacy matters. In ShobFree Art the design is stored only in your browser\'s local storage; nothing is uploaded to our server, and there is no account that could leak.',
        'A designed CV is ideal to print, attach to an email or hand over at an interview. One honest note: some online job portals read CVs with automatic software (ATS). Our PDF draws text as shapes to keep Bangla correct, which such software may not read. For portals, also keep a plain text or word-processor version.',
      ],
      steps: [
        'Open the A4 (or US Letter) resume size.',
        'Write your name, a two-line summary, experience, education and skills.',
        'Download a PDF. Use "Save to device" to keep a project file you can edit next year.',
      ],
      tips: [
        'One page for up to about five years of experience; two pages at most for most jobs.',
        'Put the most recent job first, and start bullet points with a verb ("Managed", "Built").',
        'Use one accent colour and plenty of white space; recruiters skim.',
        'Name the file clearly, e.g. "Rahim-Uddin-CV.pdf".',
      ],
      faq: [
        { q: 'Is my CV data private?', a: 'Yes. Everything you type stays in your browser. We have no server-side storage and no accounts.' },
        { q: 'Can I make a Bangla CV?', a: 'Yes. Bangla fonts are included and print correctly in the PDF.' },
        { q: 'Is the PDF readable by ATS software?', a: 'Not reliably, because text is exported as shapes. Use this design for printing and email, and a plain document for job portals that scan CVs.' },
        { q: 'Can I edit my CV later?', a: 'Yes, from this browser\'s design history, or anywhere by saving a project file and opening it again.' },
      ],
    },
    bn: {
      title: 'ফ্রি সিভি মেকার ও রিজিউমি বিল্ডার অনলাইন | ShobFree Art',
      description: 'A4 বা ইউএস লেটারে পরিচ্ছন্ন সিভি বা রিজিউমি ডিজাইন করে PDF ডাউনলোড করুন। ফ্রি, সাইন-আপ নেই, ব্যক্তিগত তথ্য থাকে আপনার ব্রাউজারেই।',
      h1: 'ফ্রি সিভি মেকার ও রিজিউমি ডিজাইনার',
      lead: 'A4 বা লেটারে পরিষ্কার, গোছানো সিভি। আপনার ব্যক্তিগত তথ্য কখনো ব্রাউজারের বাইরে যায় না।',
      label: 'সিভি / রিজিউমি',
      intro: [
        'সিভিতে থাকে আপনার ফোন নম্বর, ঠিকানা আর কাজের ইতিহাস, তাই গোপনীয়তা জরুরি। ShobFree Art-এ ডিজাইন জমা থাকে শুধু আপনার ব্রাউজারের লোকাল স্টোরেজে; আমাদের সার্ভারে কিছুই আপলোড হয় না, আর এমন কোনো অ্যাকাউন্টও নেই যা থেকে তথ্য ফাঁস হতে পারে।',
        'ডিজাইন করা সিভি প্রিন্ট, ইমেইলে সংযুক্ত করা বা ইন্টারভিউতে হাতে দেওয়ার জন্য আদর্শ। একটা সৎ কথা: কিছু অনলাইন জব পোর্টাল স্বয়ংক্রিয় সফটওয়্যার (ATS) দিয়ে সিভি পড়ে। বাংলা ঠিক রাখতে আমাদের PDF লেখাকে আকৃতি হিসেবে আঁকে, যা ওই সফটওয়্যার পড়তে না-ও পারে। পোর্টালের জন্য একটা সাধারণ টেক্সট বা ওয়ার্ড ফাইলও রাখুন।',
      ],
      steps: [
        'A4 (বা ইউএস লেটার) রিজিউমি মাপটি খুলুন।',
        'নাম, দুই লাইনের সারসংক্ষেপ, অভিজ্ঞতা, শিক্ষা আর দক্ষতা লিখুন।',
        'PDF ডাউনলোড করুন। পরের বছর এডিট করতে "ডিভাইসে সেভ করুন" দিয়ে প্রজেক্ট ফাইল রেখে দিন।',
      ],
      tips: [
        'মোটামুটি পাঁচ বছর পর্যন্ত অভিজ্ঞতায় এক পাতা; বেশিরভাগ চাকরির জন্য সর্বোচ্চ দুই পাতা।',
        'সবচেয়ে সাম্প্রতিক চাকরি আগে দিন, আর প্রতিটা পয়েন্ট শুরু করুন কাজ দিয়ে ("পরিচালনা করেছি", "তৈরি করেছি")।',
        'একটা অ্যাকসেন্ট রং আর প্রচুর ফাঁকা জায়গা রাখুন; নিয়োগকর্তারা চোখ বুলিয়ে পড়েন।',
        'ফাইলের নাম পরিষ্কার দিন, যেমন "Rahim-Uddin-CV.pdf"।',
      ],
      faq: [
        { q: 'আমার সিভির তথ্য কি গোপন থাকে?', a: 'হ্যাঁ। আপনি যা লেখেন সব আপনার ব্রাউজারেই থাকে। আমাদের সার্ভারে কোনো স্টোরেজ নেই, অ্যাকাউন্টও নেই।' },
        { q: 'বাংলায় সিভি বানানো যাবে?', a: 'হ্যাঁ। বাংলা ফন্ট আছে, আর PDF-এ সঠিকভাবে ছাপা হয়।' },
        { q: 'PDF কি ATS সফটওয়্যার পড়তে পারবে?', a: 'নির্ভরযোগ্যভাবে না, কারণ লেখা আকৃতি হিসেবে এক্সপোর্ট হয়। এই ডিজাইন প্রিন্ট আর ইমেইলের জন্য ব্যবহার করুন, আর সিভি স্ক্যান করা জব পোর্টালের জন্য সাধারণ ডকুমেন্ট।' },
        { q: 'পরে কি সিভি এডিট করা যাবে?', a: 'হ্যাঁ, এই ব্রাউজারের ডিজাইন হিস্ট্রি থেকে, অথবা প্রজেক্ট ফাইল সেভ করে যেকোনো জায়গায় আবার খুলে।' },
      ],
    },
  },
  {
    slug: 'certificate-maker',
    cat: 'certificate',
    presets: ['certificate', 'a4'],
    shape: 'landscape',
    en: {
      title: 'Free Certificate Maker — A4 Print PDF | ShobFree Art',
      description: 'Create certificates of appreciation, participation and completion for schools, clubs and workshops. A4 landscape, Bangla and English, free PDF.',
      h1: 'Certificate maker for schools, clubs and events',
      lead: 'Appreciation, participation, completion or merit: a dignified A4 certificate in Bangla or English.',
      label: 'Certificate',
      intro: [
        'Certificates are printed, signed and often framed, so they need a calm layout: a clear title, the recipient\'s name as the largest text, a one-sentence reason, a date, and space for signatures.',
        'Schools, madrasas, coaching centres and youth clubs in Bangladesh often need certificates in Bangla. Formal Bangla fonts and correct conjuncts make the name and the citation look right.',
      ],
      steps: [
        'Open the A4 landscape certificate size.',
        'Add the title, the recipient\'s name, the reason, the date and signature lines.',
        'Duplicate the page for each recipient and change the name, then export one PDF.',
      ],
      tips: [
        'Make the recipient\'s name the biggest text on the page.',
        'Leave at least 15 mm of margin; many office printers cannot print to the edge.',
        'Thicker paper (200–300 gsm) makes a home-printed certificate feel official.',
      ],
      faq: [
        { q: 'What size is a certificate?', a: 'A4 landscape (297 × 210 mm) is the usual size. A portrait A4 preset is also available.' },
        { q: 'Can I make certificates for many people at once?', a: 'For now, duplicate the page and change each name; a multi-page design exports as one PDF. Bulk creation from a spreadsheet is planned.' },
        { q: 'Can I add a logo and a signature?', a: 'Yes. Add your own logo and a scanned signature as images; they stay on your device.' },
      ],
    },
    bn: {
      title: 'ফ্রি সার্টিফিকেট মেকার — A4 প্রিন্ট PDF | ShobFree Art',
      description: 'স্কুল, ক্লাব বা কর্মশালার জন্য সম্মাননা, অংশগ্রহণ ও সমাপনী সার্টিফিকেট বানান। A4 আড়াআড়ি, বাংলা ও ইংরেজি, ফ্রি PDF।',
      h1: 'স্কুল, ক্লাব আর অনুষ্ঠানের সার্টিফিকেট মেকার',
      lead: 'সম্মাননা, অংশগ্রহণ, সমাপনী বা মেধা: বাংলা বা ইংরেজিতে মর্যাদাপূর্ণ A4 সার্টিফিকেট।',
      label: 'সার্টিফিকেট',
      intro: [
        'সার্টিফিকেট ছাপা হয়, সই হয়, অনেক সময় বাঁধাইও হয়, তাই দরকার শান্ত একটা লেআউট: পরিষ্কার শিরোনাম, প্রাপকের নাম সবচেয়ে বড় করে, এক বাক্যে কারণ, তারিখ, আর সইয়ের জায়গা।',
        'বাংলাদেশের স্কুল, মাদ্রাসা, কোচিং সেন্টার আর যুব সংগঠনের প্রায়ই বাংলায় সার্টিফিকেট লাগে। আনুষ্ঠানিক বাংলা ফন্ট আর সঠিক যুক্তাক্ষরে নাম ও প্রশংসাবাক্য ঠিকঠাক দেখায়।',
      ],
      steps: [
        'A4 আড়াআড়ি সার্টিফিকেট মাপটি খুলুন।',
        'শিরোনাম, প্রাপকের নাম, কারণ, তারিখ আর সইয়ের লাইন যোগ করুন।',
        'প্রতি প্রাপকের জন্য পেজ ডুপ্লিকেট করে নাম বদলান, তারপর একটা PDF এক্সপোর্ট করুন।',
      ],
      tips: [
        'প্রাপকের নাম যেন পাতার সবচেয়ে বড় লেখা হয়।',
        'অন্তত ১৫ মিমি মার্জিন রাখুন; অনেক অফিস প্রিন্টার একদম কিনারা পর্যন্ত ছাপতে পারে না।',
        'মোটা কাগজে (২০০–৩০০ জিএসএম) ঘরে ছাপা সার্টিফিকেটও দাপ্তরিক লাগে।',
      ],
      faq: [
        { q: 'সার্টিফিকেটের মাপ কত?', a: 'সাধারণত A4 আড়াআড়ি (২৯৭ × ২১০ মিমি)। খাড়া A4 মাপও আছে।' },
        { q: 'একসঙ্গে অনেকজনের সার্টিফিকেট বানানো যাবে?', a: 'আপাতত পেজ ডুপ্লিকেট করে প্রতিটায় নাম বদলান; একাধিক পেজের ডিজাইন একটা PDF হয়ে এক্সপোর্ট হয়। স্প্রেডশিট থেকে একসঙ্গে বানানোর সুবিধা পরিকল্পনায় আছে।' },
        { q: 'লোগো আর সই দেওয়া যাবে?', a: 'হ্যাঁ। নিজের লোগো আর স্ক্যান করা সই ছবি হিসেবে যোগ করুন; সেগুলো আপনার ডিভাইসেই থাকে।' },
      ],
    },
  },
  {
    slug: 'quote-maker',
    cat: 'quote',
    presets: ['ig-post', 'story', 'x-post'],
    shape: 'square',
    en: {
      title: 'Quote Maker — Make Quote Images Free | ShobFree Art',
      description: 'Turn a quote, a hadith, a poem line or a tip into a shareable image. Bangla and English fonts, square and story sizes, free PNG download.',
      h1: 'Quote maker for shareable quote images',
      lead: 'A line worth sharing, set in a good font on a calm background, sized for posts and stories.',
      label: 'Quote card',
      intro: [
        'Quote images live or die by typography. A short line in a large, well-spaced font beats a long paragraph on a busy photo. The editor lets you tune line height and letter spacing, and keeps Bangla conjuncts intact when you do.',
        'Always credit the author or source in smaller text under the quote. If you use a famous poem line, check that you are allowed to share it.',
      ],
      steps: [
        'Pick a square post or a 9:16 story.',
        'Paste the quote, choose a font, and increase line height until it breathes.',
        'Add the author\'s name and your page name, then download a PNG.',
      ],
      tips: [
        'Under about 25 words works best; split longer passages into a carousel.',
        'Use a quotation mark shape as decoration instead of a background photo.',
        'Check the attribution: many quotes shared online are attached to the wrong person.',
      ],
      faq: [
        { q: 'Can I make a Bangla quote image?', a: 'Yes. Choose a Bangla font, paste your text and adjust spacing; conjuncts stay correct.' },
        { q: 'Which size should a quote image be?', a: '1080 × 1080 px for posts, 1080 × 1920 px for stories, 1600 × 900 px for X (Twitter).' },
        { q: 'Can I add my page name?', a: 'Yes, add a small text or your logo in a corner. There is no ShobFree watermark to cover it.' },
      ],
    },
    bn: {
      title: 'কোট মেকার — উক্তির ছবি বানান ফ্রিতে | ShobFree Art',
      description: 'উক্তি, হাদিস, কবিতার লাইন বা টিপসকে শেয়ার করার মতো ছবিতে রূপ দিন। বাংলা ও ইংরেজি ফন্ট, পোস্ট ও স্টোরির মাপ, ফ্রি PNG ডাউনলোড।',
      h1: 'শেয়ার করার মতো উক্তির ছবি বানানোর কোট মেকার',
      lead: 'শেয়ার করার মতো একটা লাইন, ভালো ফন্টে, শান্ত ব্যাকগ্রাউন্ডে — পোস্ট আর স্টোরির মাপে।',
      label: 'উক্তির কার্ড',
      intro: [
        'উক্তির ছবির প্রাণ হলো টাইপোগ্রাফি। ব্যস্ত ছবির ওপর লম্বা অনুচ্ছেদের চেয়ে বড়, ফাঁক রেখে সাজানো একটা ছোট লাইন অনেক ভালো কাজ করে। এডিটরে লাইনের উচ্চতা আর অক্ষরের ফাঁক ঠিক করা যায়, আর তখনও বাংলা যুক্তাক্ষর অটুট থাকে।',
        'উক্তির নিচে ছোট করে লেখক বা উৎসের নাম সবসময় দিন। বিখ্যাত কবিতার লাইন ব্যবহার করলে শেয়ারের অনুমতি আছে কিনা দেখে নিন।',
      ],
      steps: [
        'বর্গাকার পোস্ট বা ৯:১৬ স্টোরি বেছে নিন।',
        'উক্তিটা পেস্ট করুন, ফন্ট বাছুন, আর লাইনের উচ্চতা বাড়ান যতক্ষণ না লেখা হাঁপ ছেড়ে বাঁচে।',
        'লেখকের নাম আর আপনার পেজের নাম দিয়ে PNG ডাউনলোড করুন।',
      ],
      tips: [
        'মোটামুটি ২৫ শব্দের কম হলে সবচেয়ে ভালো; লম্বা অংশ হলে ক্যারোসেলে ভাগ করুন।',
        'ব্যাকগ্রাউন্ড ছবির বদলে উদ্ধৃতিচিহ্নের আকৃতি দিয়ে সাজান।',
        'উৎস যাচাই করুন: অনলাইনে ছড়ানো অনেক উক্তিই ভুল মানুষের নামে চলে।',
      ],
      faq: [
        { q: 'বাংলা উক্তির ছবি বানানো যাবে?', a: 'হ্যাঁ। বাংলা ফন্ট বাছুন, লেখা পেস্ট করুন আর ফাঁক ঠিক করুন; যুক্তাক্ষর সঠিক থাকে।' },
        { q: 'উক্তির ছবির মাপ কত হওয়া উচিত?', a: 'পোস্টের জন্য ১০৮০ × ১০৮০, স্টোরির জন্য ১০৮০ × ১৯২০, আর এক্স (টুইটার)-এর জন্য ১৬০০ × ৯০০ পিক্সেল।' },
        { q: 'আমার পেজের নাম দেওয়া যাবে?', a: 'হ্যাঁ, এক কোণে ছোট লেখা বা আপনার লোগো দিন। সেটা ঢেকে দেওয়ার মতো কোনো ShobFree ওয়াটারমার্ক নেই।' },
      ],
    },
  },
  {
    slug: 'banner-maker',
    cat: 'banner',
    presets: ['web-banner', 'fb-cover', 'li-banner', 'x-header', 'yt-banner'],
    shape: 'wide',
    en: {
      title: 'Free Banner Maker — Web, Cover & Sale | ShobFree Art',
      description: 'Make web banners, sale banners and cover images for Facebook, LinkedIn, X and YouTube at the right sizes. Free, in your browser, no watermark.',
      h1: 'Banner maker for websites, covers and sales',
      lead: 'Wide formats done right: website banners, social covers and discount announcements.',
      label: 'Banner',
      intro: [
        'Wide banners are tricky because different screens crop them differently. Each banner preset here matches the platform\'s recommended size, and the advice below tells you where the safe area is.',
        'For shops, a sale banner works best with three things only: the discount, the deadline and where to buy.',
      ],
      steps: [
        'Choose web banner (1200 × 628), Facebook cover, LinkedIn banner, X header or YouTube channel art.',
        'Keep the key message in the centre third of the banner.',
        'Download PNG for sharp text, or JPG when the banner is mostly a photo.',
      ],
      tips: [
        'LinkedIn and X place your profile photo over the lower-left part of the banner; keep it clear.',
        '1200 × 628 is also the size most sites use for link previews.',
        'Write the sale end date, not "limited time".',
      ],
      faq: [
        { q: 'What banner sizes are included?', a: 'Web banner 1200 × 628, Facebook cover 1640 × 624, LinkedIn 1584 × 396, X header 1500 × 500 and YouTube channel art 2560 × 1440 px.' },
        { q: 'Can I print a large banner?', a: 'Yes. Set a custom size in millimetres or inches and export a PDF. Ask your press what resolution they need for large formats.' },
        { q: 'Can I make animated banners?', a: 'Not yet. Animated GIF and video export are planned for a later version.' },
      ],
    },
    bn: {
      title: 'ফ্রি ব্যানার মেকার — ওয়েব, কভার ও সেল | ShobFree Art',
      description: 'সঠিক মাপে ওয়েব ব্যানার, সেল ব্যানার আর ফেসবুক, লিংকডইন, এক্স ও ইউটিউবের কভার বানান। ফ্রি, ব্রাউজারেই, ওয়াটারমার্ক ছাড়া।',
      h1: 'ওয়েবসাইট, কভার আর সেলের ব্যানার মেকার',
      lead: 'চওড়া ফরম্যাট ঠিকভাবে: ওয়েবসাইট ব্যানার, সোশ্যাল কভার আর ছাড়ের ঘোষণা।',
      label: 'ব্যানার',
      intro: [
        'চওড়া ব্যানার একটু ঝামেলার, কারণ আলাদা স্ক্রিন একে আলাদাভাবে কেটে দেখায়। এখানকার প্রতিটা ব্যানার মাপ প্ল্যাটফর্মের সুপারিশ করা মাপের সঙ্গে মেলে, আর নিচের পরামর্শে বলা আছে নিরাপদ অংশ কোথায়।',
        'দোকানের সেল ব্যানারে শুধু তিনটা জিনিস রাখলেই সবচেয়ে ভালো কাজ হয়: কত ছাড়, কতদিন, আর কোথায় কিনবেন।',
      ],
      steps: [
        'ওয়েব ব্যানার (১২০০ × ৬২৮), ফেসবুক কভার, লিংকডইন ব্যানার, এক্স হেডার বা ইউটিউব চ্যানেল আর্ট বেছে নিন।',
        'মূল বার্তা ব্যানারের মাঝের এক-তৃতীয়াংশে রাখুন।',
        'ঝকঝকে লেখার জন্য PNG, আর ব্যানারের বেশিটা ছবি হলে JPG ডাউনলোড করুন।',
      ],
      tips: [
        'লিংকডইন আর এক্স ব্যানারের নিচের বাঁ দিকে আপনার প্রোফাইল ছবি বসায়; ওই জায়গা ফাঁকা রাখুন।',
        'বেশিরভাগ সাইট লিংক প্রিভিউতে ১২০০ × ৬২৮ মাপই ব্যবহার করে।',
        '"সীমিত সময়" না লিখে সেল শেষের তারিখ লিখুন।',
      ],
      faq: [
        { q: 'কোন কোন ব্যানার মাপ আছে?', a: 'ওয়েব ব্যানার ১২০০ × ৬২৮, ফেসবুক কভার ১৬৪০ × ৬২৪, লিংকডইন ১৫৮৪ × ৩৯৬, এক্স হেডার ১৫০০ × ৫০০ আর ইউটিউব চ্যানেল আর্ট ২৫৬০ × ১৪৪০ পিক্সেল।' },
        { q: 'বড় ব্যানার ছাপা যাবে?', a: 'হ্যাঁ। মিলিমিটার বা ইঞ্চিতে নিজের মাপ দিয়ে PDF এক্সপোর্ট করুন। বড় ফরম্যাটে কত রেজোলিউশন লাগবে প্রেসকে জিজ্ঞেস করে নিন।' },
        { q: 'অ্যানিমেটেড ব্যানার বানানো যাবে?', a: 'এখনো না। অ্যানিমেটেড GIF আর ভিডিও এক্সপোর্ট পরের সংস্করণে আসার পরিকল্পনা আছে।' },
      ],
    },
  },
  {
    slug: 'logo-maker',
    cat: 'logo',
    presets: ['logo'],
    shape: 'square',
    en: {
      title: 'Free Logo Maker — Transparent PNG & SVG | ShobFree Art',
      description: 'Design a simple logo from shapes, text and open-licence icons. Download a transparent PNG or SVG. Free, no sign-up, honest advice on trademarks.',
      h1: 'Simple logo maker with transparent PNG and SVG',
      lead: 'A clean wordmark or icon-and-name logo for a small shop, page or project.',
      label: 'Logo',
      intro: [
        'Good small-business logos are usually simple: a distinctive name in a well-chosen font, perhaps with one shape. Design it at 500 × 500 px and export a transparent PNG for social profiles, or an SVG that scales to any size for printing.',
        'An honest note: the icons in the library are open-licence and free to use, but other people can use the same icon too. If you plan to register a trademark, draw your own mark or ask a designer, and check the name with the trademark office first.',
      ],
      steps: [
        'Open the 500 × 500 logo canvas.',
        'Type the business name, try a few fonts, then add one simple shape or icon.',
        'Export a transparent PNG and an SVG, and keep the project file for later edits.',
      ],
      tips: [
        'Check the logo at 32 px wide: if it is unreadable there, simplify it.',
        'Make a one-colour version too, for stamps, printing and dark backgrounds.',
        'Avoid trendy effects; a logo should still look right in five years.',
      ],
      faq: [
        { q: 'Can I download my logo with a transparent background?', a: 'Yes. Choose PNG with transparent background, or SVG.' },
        { q: 'Can I use the logo commercially?', a: 'Yes, the icons and fonts are open-licence and allow commercial use. You cannot trademark a stock icon itself, so use your own drawing if you need exclusivity.' },
        { q: 'Is there an AI logo generator?', a: 'No. You design the logo yourself with text, shapes and icons. That keeps it free and private.' },
      ],
    },
    bn: {
      title: 'ফ্রি লোগো মেকার — ট্রান্সপারেন্ট PNG ও SVG | ShobFree Art',
      description: 'শেপ, লেখা আর ওপেন-লাইসেন্স আইকন দিয়ে সহজ লোগো বানান। ট্রান্সপারেন্ট PNG বা SVG ডাউনলোড। ফ্রি, সাইন-আপ নেই, ট্রেডমার্ক নিয়ে সৎ পরামর্শ।',
      h1: 'ট্রান্সপারেন্ট PNG ও SVG-সহ সহজ লোগো মেকার',
      lead: 'ছোট দোকান, পেজ বা প্রজেক্টের জন্য পরিচ্ছন্ন নামভিত্তিক বা আইকন-ও-নামের লোগো।',
      label: 'লোগো',
      intro: [
        'ছোট ব্যবসার ভালো লোগো সাধারণত সহজ হয়: যত্ন করে বাছা ফন্টে স্বতন্ত্র একটা নাম, হয়তো সঙ্গে একটা আকৃতি। ৫০০ × ৫০০ পিক্সেলে ডিজাইন করে সোশ্যাল প্রোফাইলের জন্য ট্রান্সপারেন্ট PNG, অথবা ছাপার জন্য যেকোনো মাপে বড় করা যায় এমন SVG এক্সপোর্ট করুন।',
        'একটা সৎ কথা: লাইব্রেরির আইকনগুলো ওপেন-লাইসেন্সের, ব্যবহার ফ্রি — কিন্তু একই আইকন অন্যরাও ব্যবহার করতে পারে। ট্রেডমার্ক নিবন্ধনের ইচ্ছা থাকলে নিজের চিহ্ন আঁকুন বা ডিজাইনারের সাহায্য নিন, আর আগে ট্রেডমার্ক অফিসে নামটা যাচাই করুন।',
      ],
      steps: [
        '৫০০ × ৫০০ লোগো ক্যানভাস খুলুন।',
        'ব্যবসার নাম লিখুন, কয়েকটা ফন্ট চেষ্টা করুন, তারপর একটা সহজ আকৃতি বা আইকন দিন।',
        'ট্রান্সপারেন্ট PNG আর SVG এক্সপোর্ট করুন, পরে এডিটের জন্য প্রজেক্ট ফাইল রেখে দিন।',
      ],
      tips: [
        'লোগোটা ৩২ পিক্সেল চওড়ায় দেখুন: সেখানে পড়া না গেলে আরও সহজ করুন।',
        'সিল, ছাপা আর গাঢ় ব্যাকগ্রাউন্ডের জন্য এক রঙের একটা সংস্করণও বানান।',
        'হুজুগে ইফেক্ট এড়িয়ে চলুন; পাঁচ বছর পরেও লোগো যেন মানানসই থাকে।',
      ],
      faq: [
        { q: 'ট্রান্সপারেন্ট ব্যাকগ্রাউন্ডে লোগো ডাউনলোড করা যাবে?', a: 'হ্যাঁ। ট্রান্সপারেন্ট ব্যাকগ্রাউন্ডসহ PNG বা SVG বেছে নিন।' },
        { q: 'লোগো কি বাণিজ্যিকভাবে ব্যবহার করা যাবে?', a: 'হ্যাঁ, আইকন আর ফন্টগুলো ওপেন-লাইসেন্সের এবং বাণিজ্যিক ব্যবহারের অনুমতি দেয়। তবে স্টক আইকনকে নিজের ট্রেডমার্ক করা যায় না, তাই একচেটিয়া চাইলে নিজের আঁকা চিহ্ন ব্যবহার করুন।' },
        { q: 'এআই লোগো জেনারেটর আছে?', a: 'না। লেখা, আকৃতি আর আইকন দিয়ে লোগো আপনি নিজেই ডিজাইন করবেন। এতে এটা ফ্রি আর গোপন থাকে।' },
      ],
    },
  },
  {
    slug: 'presentation-maker',
    cat: 'presentation',
    presets: ['presentation', 'presentation-4x3'],
    shape: 'landscape',
    en: {
      title: 'Free Presentation Maker — Slides to PDF | ShobFree Art',
      description: 'Design presentation slides at 16:9 or 4:3 in your browser and export a PDF or images. Bangla slides with correct text. Free, no sign-up.',
      h1: 'Presentation maker for clean, readable slides',
      lead: 'Class presentations, pitch decks and reports, designed slide by slide and exported as one PDF.',
      label: 'Presentation',
      intro: [
        'Each slide is a page at 1920 × 1080 (16:9) or 1024 × 768 (4:3). Design one slide, duplicate it for consistency, and export the whole deck as a PDF that opens on any laptop or projector without installing fonts.',
        'To be clear about limits: there is no PowerPoint (.pptx) export and no live presenter mode yet. Present from the PDF in full-screen mode; Bangla text will look exactly as designed.',
      ],
      steps: [
        'Choose 16:9 for modern screens or 4:3 for older projectors.',
        'Make a title slide and one content slide, then duplicate the content slide.',
        'Export the deck as a PDF and open it in full-screen to present.',
      ],
      tips: [
        'One idea per slide, and no more than about six lines of text.',
        'Use at least 32 px text at 1920 × 1080 so the back row can read it.',
        'Put slide numbers in a corner; it helps when someone asks a question.',
      ],
      faq: [
        { q: 'Can I export to PowerPoint?', a: 'Not at the moment. You can export a PDF or individual PNG/JPG slides.' },
        { q: 'Will Bangla slides work on the school computer?', a: 'Yes. In the PDF, Bangla text is turned into shapes, so it does not depend on fonts installed on that computer.' },
        { q: 'How many slides can I add?', a: 'There is no fixed limit; very long decks may feel slower on older phones.' },
      ],
    },
    bn: {
      title: 'ফ্রি প্রেজেন্টেশন মেকার — স্লাইড থেকে PDF | ShobFree Art',
      description: 'ব্রাউজারেই ১৬:৯ বা ৪:৩ মাপে প্রেজেন্টেশন স্লাইড ডিজাইন করে PDF বা ছবি এক্সপোর্ট করুন। সঠিক লেখার বাংলা স্লাইড। ফ্রি, সাইন-আপ নেই।',
      h1: 'পরিষ্কার, পড়তে সহজ স্লাইডের প্রেজেন্টেশন মেকার',
      lead: 'ক্লাসের প্রেজেন্টেশন, পিচ ডেক আর রিপোর্ট — স্লাইড ধরে ধরে ডিজাইন, এক PDF-এ এক্সপোর্ট।',
      label: 'প্রেজেন্টেশন',
      intro: [
        'প্রতিটা স্লাইড একটা পেজ, ১৯২০ × ১০৮০ (১৬:৯) বা ১০২৪ × ৭৬৮ (৪:৩) মাপে। একটা স্লাইড ডিজাইন করুন, মিল রাখতে সেটা ডুপ্লিকেট করুন, তারপর পুরো ডেক PDF হিসেবে এক্সপোর্ট করুন — ফন্ট ইনস্টল না করেই যেকোনো ল্যাপটপ বা প্রজেক্টরে খুলবে।',
        'সীমাবদ্ধতা পরিষ্কার করে বলি: এখনো পাওয়ারপয়েন্ট (.pptx) এক্সপোর্ট বা লাইভ প্রেজেন্টার মোড নেই। PDF ফুল-স্ক্রিনে খুলে প্রেজেন্ট করুন; বাংলা লেখা ঠিক যেমন ডিজাইন করেছেন তেমনই দেখাবে।',
      ],
      steps: [
        'আধুনিক স্ক্রিনের জন্য ১৬:৯ বা পুরোনো প্রজেক্টরের জন্য ৪:৩ বেছে নিন।',
        'একটা শিরোনাম স্লাইড আর একটা বিষয়বস্তুর স্লাইড বানান, তারপর বিষয়বস্তুর স্লাইড ডুপ্লিকেট করুন।',
        'ডেক PDF হিসেবে এক্সপোর্ট করে ফুল-স্ক্রিনে খুলে প্রেজেন্ট করুন।',
      ],
      tips: [
        'প্রতি স্লাইডে একটা ভাবনা, আর মোটামুটি ছয় লাইনের বেশি লেখা নয়।',
        '১৯২০ × ১০৮০ মাপে অন্তত ৩২ পিক্সেল লেখা দিন, যেন পেছনের সারি থেকেও পড়া যায়।',
        'কোণে স্লাইড নম্বর দিন; কেউ প্রশ্ন করলে সুবিধা হয়।',
      ],
      faq: [
        { q: 'পাওয়ারপয়েন্টে এক্সপোর্ট করা যাবে?', a: 'আপাতত না। PDF বা আলাদা আলাদা PNG/JPG স্লাইড এক্সপোর্ট করতে পারবেন।' },
        { q: 'স্কুলের কম্পিউটারে বাংলা স্লাইড ঠিক দেখাবে?', a: 'হ্যাঁ। PDF-এ বাংলা লেখা আকৃতিতে রূপান্তর হয়, তাই ওই কম্পিউটারে কোন ফন্ট আছে তার ওপর নির্ভর করে না।' },
        { q: 'কতগুলো স্লাইড যোগ করা যাবে?', a: 'নির্দিষ্ট কোনো সীমা নেই; খুব লম্বা ডেক পুরোনো ফোনে একটু ধীর লাগতে পারে।' },
      ],
    },
  },
  {
    slug: 'eid-card-maker',
    cat: 'eid',
    presets: ['fb-post', 'story', 'invitation-5x7'],
    shape: 'square',
    en: {
      title: 'Eid Card Maker — Eid Mubarak Greetings Free | ShobFree Art',
      description: 'Make Eid Mubarak cards for Eid ul-Fitr and Eid ul-Adha in Bangla or English. Sizes for Facebook, WhatsApp status and print. Free, no watermark.',
      h1: 'Eid card maker for Eid Mubarak greetings',
      lead: 'Personal Eid ul-Fitr and Eid ul-Adha greetings for family, customers and friends — in Bangla or English.',
      label: 'Eid card',
      intro: [
        'An Eid greeting feels personal when it carries your own words and name: "ঈদ মোবারক" from your family, or an Eid offer and holiday schedule from your shop. Make a square card for Facebook, a vertical one for WhatsApp status, or a 5 × 7 in card to print.',
        'Crescent moons, stars, lanterns and geometric patterns are available as open-licence shapes and icons, so you can decorate respectfully without copying anyone\'s artwork.',
      ],
      steps: [
        'Pick a size: Facebook post, story/WhatsApp status, or 5 × 7 in print card.',
        'Write your greeting, add your name or shop name, and decorate with a crescent or pattern.',
        'Download and share before Chaand Raat, or print a few for elders.',
      ],
      tips: [
        'Shops: add your Eid holiday dates and reopening day; customers will look for them.',
        'Keep the greeting short and the names clear; decoration should frame, not cover.',
        'Make one version in Bangla and one in English if your contacts are mixed.',
      ],
      faq: [
        { q: 'Can I write "ঈদ মোবারক" in Bangla?', a: 'Yes. Choose a Bangla font and type; the text is shaped correctly.' },
        { q: 'Which size is best for WhatsApp?', a: '1080 × 1920 px for status, or 1080 × 1080 px to send as a picture in chats.' },
        { q: 'Is it free to use for my business?', a: 'Yes. Cards you make are yours to use, including for business greetings.' },
      ],
    },
    bn: {
      title: 'ঈদ কার্ড মেকার — ঈদ মোবারক শুভেচ্ছা ফ্রি | ShobFree Art',
      description: 'ঈদুল ফিতর ও ঈদুল আজহার ঈদ মোবারক কার্ড বানান বাংলা বা ইংরেজিতে। ফেসবুক, হোয়াটসঅ্যাপ স্ট্যাটাস আর প্রিন্টের মাপ। ফ্রি, ওয়াটারমার্ক নেই।',
      h1: 'ঈদ মোবারক শুভেচ্ছার ঈদ কার্ড মেকার',
      lead: 'পরিবার, ক্রেতা আর বন্ধুদের জন্য নিজের মতো করে ঈদুল ফিতর ও ঈদুল আজহার শুভেচ্ছা — বাংলায় বা ইংরেজিতে।',
      label: 'ঈদ কার্ড',
      intro: [
        'ঈদের শুভেচ্ছা তখনই আপন লাগে যখন তাতে থাকে আপনার নিজের কথা আর নাম: পরিবারের পক্ষ থেকে "ঈদ মোবারক", কিংবা দোকানের ঈদ অফার আর ছুটির সময়সূচি। ফেসবুকের জন্য বর্গাকার, হোয়াটসঅ্যাপ স্ট্যাটাসের জন্য খাড়া, বা ছাপার জন্য ৫ × ৭ ইঞ্চির কার্ড বানান।',
        'চাঁদ, তারা, লণ্ঠন আর জ্যামিতিক নকশা ওপেন-লাইসেন্সের আকৃতি ও আইকন হিসেবে আছে, তাই কারও শিল্পকর্ম নকল না করেই সম্মানজনকভাবে সাজাতে পারবেন।',
      ],
      steps: [
        'মাপ বেছে নিন: ফেসবুক পোস্ট, স্টোরি/হোয়াটসঅ্যাপ স্ট্যাটাস, বা ৫ × ৭ ইঞ্চির প্রিন্ট কার্ড।',
        'শুভেচ্ছাবার্তা লিখুন, নিজের বা দোকানের নাম দিন, আর চাঁদ বা নকশা দিয়ে সাজান।',
        'চাঁদরাতের আগেই ডাউনলোড করে শেয়ার করুন, কিংবা মুরুব্বিদের জন্য কয়েকটা ছেপে নিন।',
      ],
      tips: [
        'দোকান হলে ঈদের ছুটির তারিখ আর আবার খোলার দিন লিখে দিন; ক্রেতারা এটাই খুঁজবেন।',
        'শুভেচ্ছা ছোট আর নাম স্পষ্ট রাখুন; সাজসজ্জা ফ্রেমের কাজ করবে, ঢেকে দেবে না।',
        'পরিচিতদের মধ্যে দুই ভাষার মানুষ থাকলে একটা বাংলা আর একটা ইংরেজি সংস্করণ বানান।',
      ],
      faq: [
        { q: 'বাংলায় "ঈদ মোবারক" লেখা যাবে?', a: 'হ্যাঁ। একটা বাংলা ফন্ট বেছে লিখুন; লেখা সঠিকভাবে সাজানো হয়।' },
        { q: 'হোয়াটসঅ্যাপের জন্য কোন মাপ ভালো?', a: 'স্ট্যাটাসের জন্য ১০৮০ × ১৯২০ পিক্সেল, আর চ্যাটে ছবি হিসেবে পাঠাতে ১০৮০ × ১০৮০ পিক্সেল।' },
        { q: 'ব্যবসার জন্য ব্যবহার কি ফ্রি?', a: 'হ্যাঁ। আপনার বানানো কার্ড আপনারই, ব্যবসার শুভেচ্ছাতেও ব্যবহার করতে পারবেন।' },
      ],
    },
  },
  {
    slug: 'pohela-boishakh-card-maker',
    cat: 'pohela-boishakh',
    presets: ['fb-post', 'story', 'a5'],
    shape: 'square',
    en: {
      title: 'Pohela Boishakh & Noboborsho Card Maker | ShobFree Art',
      description: 'Design Shubho Noboborsho greetings for Pohela Boishakh, the Bangla New Year. Bangla fonts, folk-style shapes, sizes for social and print. Free.',
      h1: 'Pohela Boishakh card maker for Shubho Noboborsho',
      lead: 'Greet the Bangla New Year on 14 April with a card in red, white and your own words.',
      label: 'Pohela Boishakh card',
      intro: [
        'Pohela Boishakh, the first day of the Bangla year, is celebrated in Bangladesh on 14 April with red-and-white clothes, fairs and "শুভ নববর্ষ" wishes. Businesses open a new ledger (haal khata) and send greetings to customers.',
        'The editor has the pieces you need: bold and decorative Bangla fonts, Bangla digits for the year (for example ১৪৩৩), and simple folk-inspired shapes you can colour yourself.',
      ],
      steps: [
        'Choose a Facebook post, a story or an A5 printed card.',
        'Write "শুভ নববর্ষ" with the new Bangla year, your name or shop name, and a short wish.',
        'Download to share, or print A5 cards for your haal khata guests.',
      ],
      tips: [
        'Red and white are traditional; add one accent like mustard yellow rather than many colours.',
        'Type the year in Bangla digits so it matches the rest of the text.',
        'For a haal khata invitation, include the date, time and shop address.',
      ],
      faq: [
        { q: 'Can I type the Bangla year in Bangla digits?', a: 'Yes. Type ১৪৩৩ (or any year) with your Bangla keyboard; the fonts include Bangla digits.' },
        { q: 'Can I make a haal khata invitation?', a: 'Yes. Use the A5 or 5 × 7 in size and add your shop details; export a PDF to print.' },
        { q: 'Do I need to install a Bangla font?', a: 'No. Bangla fonts load inside the editor; you only need a way to type Bangla, such as a phone keyboard or Avro.' },
      ],
    },
    bn: {
      title: 'পহেলা বৈশাখ কার্ড মেকার — শুভ নববর্ষ | ShobFree Art',
      description: 'বাংলা নববর্ষ পহেলা বৈশাখের শুভ নববর্ষ শুভেচ্ছা কার্ড ডিজাইন করুন। বাংলা ফন্ট, লোকজ ধাঁচের নকশা, সোশ্যাল ও প্রিন্টের মাপ। ফ্রি।',
      h1: 'শুভ নববর্ষের পহেলা বৈশাখ কার্ড মেকার',
      lead: '১৪ এপ্রিল বাংলা নতুন বছরকে স্বাগত জানান লাল-সাদায় সাজানো, নিজের কথায় লেখা একটা কার্ডে।',
      label: 'পহেলা বৈশাখ কার্ড',
      intro: [
        'বাংলা বছরের প্রথম দিন পহেলা বৈশাখ বাংলাদেশে পালিত হয় ১৪ এপ্রিল — লাল-সাদা পোশাক, বৈশাখী মেলা আর "শুভ নববর্ষ" শুভেচ্ছায়। ব্যবসায়ীরা নতুন হালখাতা খোলেন আর ক্রেতাদের শুভেচ্ছা জানান।',
        'যা যা লাগে সব এডিটরে আছে: মোটা ও নকশাদার বাংলা ফন্ট, বছরের জন্য বাংলা সংখ্যা (যেমন ১৪৩৩), আর নিজের মতো রং করা যায় এমন সহজ লোকজ ধাঁচের আকৃতি।',
      ],
      steps: [
        'ফেসবুক পোস্ট, স্টোরি বা A5 ছাপা কার্ড বেছে নিন।',
        'নতুন বাংলা সালসহ "শুভ নববর্ষ", আপনার বা দোকানের নাম আর ছোট একটা শুভকামনা লিখুন।',
        'শেয়ারের জন্য ডাউনলোড করুন, বা হালখাতার অতিথিদের জন্য A5 কার্ড ছাপুন।',
      ],
      tips: [
        'লাল আর সাদা ঐতিহ্যবাহী; অনেক রঙের বদলে সরষে হলুদের মতো একটা অ্যাকসেন্ট যোগ করুন।',
        'সাল বাংলা সংখ্যায় লিখুন, যেন বাকি লেখার সঙ্গে মেলে।',
        'হালখাতার দাওয়াতে তারিখ, সময় আর দোকানের ঠিকানা দিন।',
      ],
      faq: [
        { q: 'বাংলা সাল বাংলা সংখ্যায় লেখা যাবে?', a: 'হ্যাঁ। বাংলা কিবোর্ডে ১৪৩৩ (বা যেকোনো সাল) লিখুন; ফন্টগুলোতে বাংলা সংখ্যা আছে।' },
        { q: 'হালখাতার দাওয়াতপত্র বানানো যাবে?', a: 'হ্যাঁ। A5 বা ৫ × ৭ ইঞ্চি মাপ নিয়ে দোকানের তথ্য দিন; ছাপার জন্য PDF এক্সপোর্ট করুন।' },
        { q: 'বাংলা ফন্ট ইনস্টল করতে হবে?', a: 'না। বাংলা ফন্ট এডিটরের ভেতরেই লোড হয়; শুধু বাংলা লেখার একটা উপায় লাগবে, যেমন ফোনের কিবোর্ড বা অভ্র।' },
      ],
    },
  },
];
MAKERS.push(...MOTION_MAKERS);

export const makerBySlug = (slug: string) => MAKERS.find((m) => m.slug === slug);
