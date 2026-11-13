/** Canvas size presets — shared by UI (resize panel), site (category pages) and templates. */
export interface SizePreset {
  id: string;
  name: { en: string; bn: string };
  group: 'social' | 'video' | 'print' | 'screen' | 'document';
  w: number; // px at 1x (print presets: px at dpi)
  h: number;
  unit: 'px' | 'mm' | 'in';
  dpi: number;
  /** Original value in its unit for display (print). */
  display?: string;
}

const mm = (v: number, dpi = 300) => Math.round((v / 25.4) * dpi);

export const PRESETS: SizePreset[] = [
  { id: 'fb-post', name: { en: 'Facebook post', bn: 'ফেসবুক পোস্ট' }, group: 'social', w: 1080, h: 1080, unit: 'px', dpi: 96 },
  { id: 'fb-portrait', name: { en: 'Facebook portrait post', bn: 'ফেসবুক পোর্ট্রেট পোস্ট' }, group: 'social', w: 1080, h: 1350, unit: 'px', dpi: 96 },
  { id: 'fb-cover', name: { en: 'Facebook cover', bn: 'ফেসবুক কভার' }, group: 'social', w: 1640, h: 624, unit: 'px', dpi: 96 },
  { id: 'fb-event', name: { en: 'Facebook event cover', bn: 'ফেসবুক ইভেন্ট কভার' }, group: 'social', w: 1920, h: 1005, unit: 'px', dpi: 96 },
  { id: 'ig-post', name: { en: 'Instagram post', bn: 'ইনস্টাগ্রাম পোস্ট' }, group: 'social', w: 1080, h: 1080, unit: 'px', dpi: 96 },
  { id: 'ig-portrait', name: { en: 'Instagram portrait', bn: 'ইনস্টাগ্রাম পোর্ট্রেট' }, group: 'social', w: 1080, h: 1350, unit: 'px', dpi: 96 },
  { id: 'story', name: { en: 'Story (Instagram/Facebook)', bn: 'স্টোরি (ইনস্টাগ্রাম/ফেসবুক)' }, group: 'social', w: 1080, h: 1920, unit: 'px', dpi: 96 },
  { id: 'yt-thumb', name: { en: 'YouTube thumbnail', bn: 'ইউটিউব থাম্বনেইল' }, group: 'video', w: 1280, h: 720, unit: 'px', dpi: 96 },
  { id: 'yt-banner', name: { en: 'YouTube channel art', bn: 'ইউটিউব চ্যানেল আর্ট' }, group: 'video', w: 2560, h: 1440, unit: 'px', dpi: 96 },
  { id: 'li-banner', name: { en: 'LinkedIn banner', bn: 'লিংকডইন ব্যানার' }, group: 'social', w: 1584, h: 396, unit: 'px', dpi: 96 },
  { id: 'li-post', name: { en: 'LinkedIn post', bn: 'লিংকডইন পোস্ট' }, group: 'social', w: 1200, h: 1200, unit: 'px', dpi: 96 },
  { id: 'x-header', name: { en: 'X (Twitter) header', bn: 'এক্স (টুইটার) হেডার' }, group: 'social', w: 1500, h: 500, unit: 'px', dpi: 96 },
  { id: 'x-post', name: { en: 'X (Twitter) post', bn: 'এক্স (টুইটার) পোস্ট' }, group: 'social', w: 1600, h: 900, unit: 'px', dpi: 96 },
  { id: 'pinterest', name: { en: 'Pinterest pin', bn: 'পিন্টারেস্ট পিন' }, group: 'social', w: 1000, h: 1500, unit: 'px', dpi: 96 },
  { id: 'whatsapp-status', name: { en: 'WhatsApp status', bn: 'হোয়াটসঅ্যাপ স্ট্যাটাস' }, group: 'social', w: 1080, h: 1920, unit: 'px', dpi: 96 },
  { id: 'presentation', name: { en: 'Presentation 16:9', bn: 'প্রেজেন্টেশন ১৬:৯' }, group: 'screen', w: 1920, h: 1080, unit: 'px', dpi: 96 },
  { id: 'presentation-4x3', name: { en: 'Presentation 4:3', bn: 'প্রেজেন্টেশন ৪:৩' }, group: 'screen', w: 1024, h: 768, unit: 'px', dpi: 96 },
  { id: 'desktop-wallpaper', name: { en: 'Desktop wallpaper', bn: 'ডেস্কটপ ওয়ালপেপার' }, group: 'screen', w: 1920, h: 1080, unit: 'px', dpi: 96 },
  { id: 'phone-wallpaper', name: { en: 'Phone wallpaper', bn: 'ফোন ওয়ালপেপার' }, group: 'screen', w: 1080, h: 2340, unit: 'px', dpi: 96 },
  { id: 'web-banner', name: { en: 'Web banner', bn: 'ওয়েব ব্যানার' }, group: 'screen', w: 1200, h: 628, unit: 'px', dpi: 96 },
  { id: 'a4', name: { en: 'A4 document', bn: 'এ৪ ডকুমেন্ট' }, group: 'document', w: mm(210), h: mm(297), unit: 'mm', dpi: 300, display: '210 × 297 mm' },
  { id: 'a4-landscape', name: { en: 'A4 landscape', bn: 'এ৪ আড়াআড়ি' }, group: 'document', w: mm(297), h: mm(210), unit: 'mm', dpi: 300, display: '297 × 210 mm' },
  { id: 'a5', name: { en: 'A5 flyer', bn: 'এ৫ ফ্লায়ার' }, group: 'print', w: mm(148), h: mm(210), unit: 'mm', dpi: 300, display: '148 × 210 mm' },
  { id: 'a3', name: { en: 'A3 poster', bn: 'এ৩ পোস্টার' }, group: 'print', w: mm(297), h: mm(420), unit: 'mm', dpi: 300, display: '297 × 420 mm' },
  { id: 'letter', name: { en: 'US Letter', bn: 'ইউএস লেটার' }, group: 'document', w: 2550, h: 3300, unit: 'in', dpi: 300, display: '8.5 × 11 in' },
  { id: 'poster-18x24', name: { en: 'Poster 18×24 in', bn: 'পোস্টার ১৮×২৪ ইঞ্চি' }, group: 'print', w: 5400, h: 7200, unit: 'in', dpi: 300, display: '18 × 24 in' },
  { id: 'business-card', name: { en: 'Business card', bn: 'বিজনেস কার্ড' }, group: 'print', w: mm(89), h: mm(51), unit: 'mm', dpi: 300, display: '89 × 51 mm' },
  { id: 'business-card-eu', name: { en: 'Business card (85×55)', bn: 'বিজনেস কার্ড (৮৫×৫৫)' }, group: 'print', w: mm(85), h: mm(55), unit: 'mm', dpi: 300, display: '85 × 55 mm' },
  { id: 'invitation-5x7', name: { en: 'Invitation 5×7 in', bn: 'আমন্ত্রণপত্র ৫×৭ ইঞ্চি' }, group: 'print', w: 1500, h: 2100, unit: 'in', dpi: 300, display: '5 × 7 in' },
  { id: 'certificate', name: { en: 'Certificate (A4 landscape)', bn: 'সার্টিফিকেট (এ৪ আড়াআড়ি)' }, group: 'document', w: mm(297), h: mm(210), unit: 'mm', dpi: 300, display: '297 × 210 mm' },
  { id: 'resume', name: { en: 'Resume / CV (A4)', bn: 'রিজিউমি / সিভি (এ৪)' }, group: 'document', w: mm(210), h: mm(297), unit: 'mm', dpi: 300, display: '210 × 297 mm' },
  { id: 'ticket', name: { en: 'Event ticket', bn: 'ইভেন্ট টিকিট' }, group: 'print', w: mm(200), h: mm(70), unit: 'mm', dpi: 300, display: '200 × 70 mm' },
  { id: 'logo', name: { en: 'Logo', bn: 'লোগো' }, group: 'screen', w: 500, h: 500, unit: 'px', dpi: 96 },
  // v1.2 presets (taxonomy expansion)
  { id: 'x-post-sq', name: { en: 'X (Twitter) square post', bn: 'এক্স স্কয়ার পোস্ট' }, group: 'social', w: 1080, h: 1080, unit: 'px', dpi: 96 },
  { id: 'podcast-cover', name: { en: 'Podcast cover', bn: 'পডকাস্ট কভার' }, group: 'social', w: 3000, h: 3000, unit: 'px', dpi: 96 },
  { id: 'email-header', name: { en: 'Email header', bn: 'ইমেইল হেডার' }, group: 'screen', w: 1200, h: 400, unit: 'px', dpi: 96 },
  { id: 'infographic', name: { en: 'Infographic', bn: 'ইনফোগ্রাফিক' }, group: 'screen', w: 1080, h: 2700, unit: 'px', dpi: 96 },
  { id: 'brochure-trifold', name: { en: 'Tri-fold brochure (A4)', bn: 'ট্রাই-ফোল্ড ব্রোশিওর (এ৪)' }, group: 'print', w: mm(297), h: mm(210), unit: 'mm', dpi: 300, display: '297 × 210 mm' },
  { id: 'dl', name: { en: 'DL rack card / menu', bn: 'ডিএল কার্ড / মেনু' }, group: 'print', w: mm(99), h: mm(210), unit: 'mm', dpi: 300, display: '99 × 210 mm' },
  { id: 'envelope-dl', name: { en: 'Envelope DL', bn: 'খাম (ডিএল)' }, group: 'print', w: mm(220), h: mm(110), unit: 'mm', dpi: 300, display: '220 × 110 mm' },
  { id: 'id-card', name: { en: 'ID card', bn: 'আইডি কার্ড' }, group: 'print', w: mm(54), h: mm(86), unit: 'mm', dpi: 300, display: '54 × 86 mm' },
  { id: 'postcard', name: { en: 'Postcard 6×4 in', bn: 'পোস্টকার্ড ৬×৪ ইঞ্চি' }, group: 'print', w: 1800, h: 1200, unit: 'in', dpi: 300, display: '6 × 4 in' },
  { id: 'bookmark', name: { en: 'Bookmark 2×6 in', bn: 'বুকমার্ক ২×৬ ইঞ্চি' }, group: 'print', w: 600, h: 1800, unit: 'in', dpi: 300, display: '2 × 6 in' },
  { id: 'book-cover', name: { en: 'Book cover 6×9 in', bn: 'বইয়ের প্রচ্ছদ ৬×৯ ইঞ্চি' }, group: 'print', w: 1800, h: 2700, unit: 'in', dpi: 300, display: '6 × 9 in' },
  { id: 'label', name: { en: 'Label / sticker 4×4 in', bn: 'লেবেল / স্টিকার ৪×৪ ইঞ্চি' }, group: 'print', w: 1200, h: 1200, unit: 'in', dpi: 300, display: '4 × 4 in' },
  { id: 'tshirt', name: { en: 'T-shirt print', bn: 'টি-শার্ট প্রিন্ট' }, group: 'print', w: 3600, h: 4800, unit: 'in', dpi: 300, display: '12 × 16 in' },
  { id: 'rollup-banner', name: { en: 'Roll-up banner', bn: 'রোল-আপ ব্যানার' }, group: 'print', w: mm(850, 72), h: mm(2000, 72), unit: 'mm', dpi: 72, display: '850 × 2000 mm' },
  { id: 'newspaper', name: { en: 'Newspaper (tabloid 11×17 in)', bn: 'নিউজপেপার' }, group: 'print', w: 3300, h: 5100, unit: 'in', dpi: 300, display: '11 × 17 in' },
  { id: 'gift-tag', name: { en: 'Gift tag 2×3.5 in', bn: 'গিফট ট্যাগ' }, group: 'print', w: 600, h: 1050, unit: 'in', dpi: 300, display: '2 × 3.5 in' },
  { id: 'video-landscape', name: { en: 'Video 16:9 (1080p)', bn: 'ভিডিও ১৬:৯' }, group: 'video', w: 1920, h: 1080, unit: 'px', dpi: 96 },
  { id: 'video-vertical', name: { en: 'Vertical video / Reel / TikTok', bn: 'ভার্টিক্যাল ভিডিও' }, group: 'video', w: 1080, h: 1920, unit: 'px', dpi: 96 },
  { id: 'calendar-a4', name: { en: 'Calendar (A4 landscape)', bn: 'ক্যালেন্ডার (এ৪ আড়াআড়ি)' }, group: 'document', w: mm(297), h: mm(210), unit: 'mm', dpi: 300, display: '297 × 210 mm' },
  // v1.5 presets (wave 5: motion, ads, screens, small print)
  { id: 'ad-mrec', name: { en: 'Display ad 300×250', bn: 'ডিসপ্লে অ্যাড ৩০০×২৫০' }, group: 'screen', w: 300, h: 250, unit: 'px', dpi: 96 },
  { id: 'ad-leaderboard', name: { en: 'Display ad 728×90', bn: 'ডিসপ্লে অ্যাড ৭২৮×৯০' }, group: 'screen', w: 728, h: 90, unit: 'px', dpi: 96 },
  { id: 'ad-skyscraper', name: { en: 'Display ad 160×600', bn: 'ডিসপ্লে অ্যাড ১৬০×৬০০' }, group: 'screen', w: 160, h: 600, unit: 'px', dpi: 96 },
  { id: 'ad-halfpage', name: { en: 'Display ad 300×600', bn: 'ডিসপ্লে অ্যাড ৩০০×৬০০' }, group: 'screen', w: 300, h: 600, unit: 'px', dpi: 96 },
  { id: 'ad-billboard', name: { en: 'Display ad 970×250', bn: 'ডিসপ্লে অ্যাড ৯৭০×২৫০' }, group: 'screen', w: 970, h: 250, unit: 'px', dpi: 96 },
  { id: 'sticker', name: { en: 'Sticker / GIF 500×500', bn: 'স্টিকার / জিআইএফ' }, group: 'social', w: 500, h: 500, unit: 'px', dpi: 96 },
  { id: 'twitch-banner', name: { en: 'Twitch banner', bn: 'টুইচ ব্যানার' }, group: 'video', w: 1200, h: 480, unit: 'px', dpi: 96 },
  { id: 'virtual-bg', name: { en: 'Video call background', bn: 'ভিডিও কল ব্যাকগ্রাউন্ড' }, group: 'screen', w: 1920, h: 1080, unit: 'px', dpi: 96 },
  { id: 'tv-landscape', name: { en: 'Digital signage 16:9', bn: 'ডিজিটাল সাইনেজ ১৬:৯' }, group: 'screen', w: 1920, h: 1080, unit: 'px', dpi: 96 },
  { id: 'tv-portrait', name: { en: 'Digital signage 9:16', bn: 'ডিজিটাল সাইনেজ ৯:১৬' }, group: 'screen', w: 1080, h: 1920, unit: 'px', dpi: 96 },
  { id: 'album-cover', name: { en: 'Album cover', bn: 'অ্যালবাম কভার' }, group: 'social', w: 3000, h: 3000, unit: 'px', dpi: 96 },
  { id: 'product-photo', name: { en: 'Product image 1:1', bn: 'প্রোডাক্ট ছবি' }, group: 'screen', w: 2000, h: 2000, unit: 'px', dpi: 96 },
  { id: 'flashcard', name: { en: 'Flashcard 5×3 in', bn: 'ফ্ল্যাশকার্ড ৫×৩ ইঞ্চি' }, group: 'print', w: 1500, h: 900, unit: 'in', dpi: 300, display: '5 × 3 in' },
  { id: 'door-hanger', name: { en: 'Door hanger 4.25×11 in', bn: 'ডোর হ্যাঙ্গার' }, group: 'print', w: 1275, h: 3300, unit: 'in', dpi: 300, display: '4.25 × 11 in' },
  { id: 'table-tent', name: { en: 'Table card 4×6 in', bn: 'টেবিল কার্ড ৪×৬ ইঞ্চি' }, group: 'print', w: 1200, h: 1800, unit: 'in', dpi: 300, display: '4 × 6 in' },
  { id: 'place-card', name: { en: 'Place card 3.5×2 in', bn: 'প্লেস কার্ড' }, group: 'print', w: 1050, h: 600, unit: 'in', dpi: 300, display: '3.5 × 2 in' },
  { id: 'name-tag', name: { en: 'Name tag 4×3 in', bn: 'নেম ট্যাগ ৪×৩ ইঞ্চি' }, group: 'print', w: 1200, h: 900, unit: 'in', dpi: 300, display: '4 × 3 in' },
];

export const presetById = (id: string) => PRESETS.find((p) => p.id === id);
