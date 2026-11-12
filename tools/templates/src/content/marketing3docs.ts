/** WP13-B: coupons & gift vouchers, letterheads, invoices. All names, numbers and sites are fictional. */
import type { Entry } from '../catalog.ts';
import { def } from './def.ts';

const cp = def('coupon');
const lh = def('letterhead');
const inv = def('invoice');

/* ---------------- coupons & vouchers ---------------- */
export const COUPON3: Entry[] = [
  cp('cp3-stub-fashion-bn', 'm3CouponStub', 'crimson', 'anek-montserrat', ['Clothing store discount coupon', 'পোশাকের দোকানের ডিসকাউন্ট কুপন'], ['coupon', 'fashion', 'discount', 'bangla'], 'bn', {
    brand: 'রঙবেরঙ ফ্যাশন', off: '৳৫০০ ছাড়', head: '৳৩,০০০ বা তার বেশি কেনাকাটায়', note: 'একটি রসিদে একটি কুপন · অন্য অফারের সাথে প্রযোজ্য নয়', kicker: 'কুপন', labels: { code: 'কোড' }, cta: 'RONG500', date: 'মেয়াদ: ৩১ ডিসেম্বর ২০২৬', web: 'rongberong.example',
  }),
  cp('cp3-stub-cafe', 'm3CouponStub', 'forest', 'dmserif-dmsans', ['Cafe buy-one-get-one coupon', 'ক্যাফের এক কিনলে এক ফ্রি কুপন'], ['coupon', 'cafe', 'coffee', 'bogo'], 'en', {
    brand: 'Brew Lane', off: 'Buy 1 Get 1', head: 'Any handcrafted coffee, Monday to Thursday', note: 'Dine-in only. Same or lower-priced drink free.', kicker: 'Coffee coupon', labels: { code: 'Code' }, cta: 'BREW2FOR1', date: 'Valid until 28 Feb 2027', web: 'brewlane.example',
  }),
  cp('cp3-stub-pharmacy', 'm3CouponStub', 'ocean', 'jakarta-jakarta', ['Pharmacy discount coupon', 'ফার্মেসির ডিসকাউন্ট কুপন'], ['coupon', 'pharmacy', 'health', 'discount'], 'en', {
    brand: 'CareWell Pharmacy', off: '12% off', head: 'On all medicines and baby care', note: 'Excludes prescription-only antibiotics. Show at the counter.', kicker: 'Health saver', labels: { code: 'Code' }, cta: 'CARE12', date: 'Valid till 30 June 2027', web: 'carewell.example',
  }, 'postcard'),
  cp('cp3-gift-spa', 'm3GiftVoucher', 'blush', 'cormorant-vibes', ['Spa gift voucher', 'স্পা গিফট ভাউচার'], ['gift voucher', 'spa', 'beauty', 'gift'], 'en', {
    brand: 'Lotus Day Spa', head: 'Gift Voucher', sub: 'A calm afternoon of massage, facial and herbal tea — for someone special.', price: '৳5,000', labels: { value: 'Value', to: 'To', from: 'From' }, note: 'Valid for 6 months · Book 48 hours ahead', cta: 'No. 0412',
  }),
  cp('cp3-gift-book-bn', 'm3GiftVoucher', 'paper', 'tiro-cormorant', ['Bookshop gift voucher', 'বইয়ের দোকানের গিফট ভাউচার'], ['gift voucher', 'books', 'gift', 'bangla'], 'bn', {
    brand: 'পাতাবাহার বইঘর', head: 'উপহার ভাউচার', sub: 'পছন্দের যেকোনো বই বেছে নেওয়ার স্বাধীনতা উপহার দিন', price: '৳১,০০০', labels: { value: 'মূল্যমান', to: 'প্রাপক', from: 'প্রেরক' }, note: 'মেয়াদ ১ বছর · নগদ ফেরতযোগ্য নয়', cta: 'নং ০০৭৮',
  }),
  cp('cp3-gift-eid-bn', 'm3GiftVoucher', 'emerald', 'tiro-noto', ['Eid shopping gift card', 'ঈদ শপিং গিফট কার্ড'], ['gift voucher', 'eid', 'shopping', 'bangla'], 'bn', {
    brand: 'নকশি বাজার', head: 'ঈদ উপহার কার্ড', sub: 'প্রিয়জনের ঈদের কেনাকাটা হোক নিজের পছন্দে', price: '৳২,০০০', labels: { value: 'মূল্যমান', to: 'প্রাপক', from: 'শুভেচ্ছান্তে' }, note: 'সকল শাখায় ব্যবহারযোগ্য · মেয়াদ ঈদের পর ৩০ দিন', cta: 'নং ১২০৫',
  }, 'postcard'),
  cp('cp3-photo-pizza', 'm3CouponPhoto', 'coral', 'alfa-worksans', ['Pizza delivery coupon', 'পিৎজা ডেলিভারি কুপন'], ['coupon', 'food', 'pizza', 'delivery'], 'en', {
    kicker: 'Online only', brand: 'Pizza Yard', off: '30% OFF', head: 'Your first order on our app', cta: 'YARD30', date: 'Ends 15 Jan 2027', note: 'Minimum order ৳800. Delivery within 5 km.', labels: { photo: 'food' },
  }),
  cp('cp3-photo-plants-bn', 'm3CouponPhoto', 'mint', 'hind-poppins', ['Plant shop coupon', 'গাছের দোকানের কুপন'], ['coupon', 'plants', 'garden', 'bangla'], 'bn', {
    kicker: 'বর্ষা অফার', brand: 'সবুজ ছাদ নার্সারি', off: '২০% ছাড়', head: 'সব ইনডোর গাছ ও টবে', cta: 'GREEN20', date: 'মেয়াদ: ৩১ আগস্ট', note: 'ছাদবাগান পরামর্শ বিনামূল্যে', labels: { photo: 'plants' },
  }),
  cp('cp3-photo-travel', 'm3CouponPhoto', 'sky', 'montserrat-opensans', ['Travel agency voucher', 'ট্রাভেল এজেন্সির ভাউচার'], ['coupon', 'travel', 'tour', 'voucher'], 'en', {
    kicker: 'Early bird', brand: 'Blue Horizon Tours', off: '৳3,000 OFF', head: 'Cox’s Bazar & Saint Martin package', cta: 'HORIZON3K', date: 'Book by 20 Dec', note: 'Per couple. Subject to seat availability.', labels: { photo: 'beach' },
  }, 'postcard'),
  cp('cp3-scallop-grocery-bn', 'm3CouponScallop', 'sunshine', 'baloo-hind', ['Grocery free delivery coupon', 'মুদি দোকানের ফ্রি ডেলিভারি কুপন'], ['coupon', 'grocery', 'delivery', 'bangla'], 'bn', {
    brand: 'ঘরের বাজার', off: 'ফ্রি ডেলিভারি', head: 'পুরো মাস ফ্রি হোম ডেলিভারি', sub: '৳১,০০০-এর বেশি প্রতিটি অর্ডারে', labels: { code: 'কোড' }, cta: 'GHORE0', date: 'মেয়াদ: ৩০ নভেম্বর',
  }),
  cp('cp3-scallop-salon', 'm3CouponScallop', 'lavender', 'poppins-dmsans', ['Salon first visit coupon', 'সেলুনের প্রথম ভিজিট কুপন'], ['coupon', 'salon', 'beauty', 'first visit'], 'en', {
    brand: 'Rose & Thread Studio', off: '25% off', head: 'Your first visit', sub: 'Haircut, spa or facial — any service.', labels: { code: 'Code' }, cta: 'HELLO25', date: 'Valid till 31 March 2027', note: 'New clients only',
  }),
  cp('cp3-scallop-kids', 'm3CouponScallop', 'candy', 'fredoka-nunito', ['Kids play zone coupon (Bangla + English)', 'কিডস প্লে জোন কুপন (বাংলা + ইংরেজি)'], ['coupon', 'kids', 'play', 'bilingual'], 'both', {
    brand: 'Jump Jungle · জাম্প জাঙ্গল', off: '1+1', head: 'One child plays free · একজনের টিকিটে দুজন', sub: 'Weekdays 11 AM – 5 PM', labels: { code: 'Code' }, cta: 'JUMP11', date: 'Until 31 Jan 2027',
  }, 'postcard'),
];

/* ---------------- letterheads ---------------- */
const BODY_EN = 'Thank you for choosing us for the renovation of your office floor at Gulshan Avenue. As discussed at our meeting on 5 November, we are pleased to confirm the scope, schedule and costs set out below.\n\nWork will begin on 1 December 2026 and is planned to finish within six weeks. Our site engineer will share a weekly progress report every Thursday, and any change to the agreed design will be approved in writing before work continues.\n\nPlease sign and return a copy of this letter by 20 November so that we can reserve materials and crew. We look forward to working with you.';
const BODY_BN = 'আপনার প্রতিষ্ঠানের সাথে দীর্ঘদিনের আন্তরিক সম্পর্কের জন্য আমরা কৃতজ্ঞ। গত ৫ নভেম্বরের আলোচনার পরিপ্রেক্ষিতে জানাচ্ছি যে, আগামী ১ ডিসেম্বর ২০২৬ থেকে নতুন মূল্য তালিকা কার্যকর হবে।\n\nনতুন তালিকায় অধিকাংশ পণ্যের দাম অপরিবর্তিত রাখা হয়েছে; শুধু কাঁচামালের দাম বাড়ায় কয়েকটি পণ্যের মূল্য সামান্য সমন্বয় করা হয়েছে। বিস্তারিত তালিকা এই চিঠির সাথে সংযুক্ত করা হলো।\n\nযেকোনো প্রশ্নের জন্য আমাদের হিসাব বিভাগে যোগাযোগ করার অনুরোধ রইল। আপনার সহযোগিতা ভবিষ্যতেও কামনা করি।';

export const LETTERHEAD3: Entry[] = [
  lh('lh3-band-construction', 'm3LetterBand', 'slate', 'grotesk-plex', ['Construction company letterhead', 'নির্মাণ প্রতিষ্ঠানের লেটারহেড'], ['letterhead', 'construction', 'company', 'business'], 'en', {
    brand: 'Brickline Builders Ltd.', sub: 'Design · Build · Renovate', icon: 'lucide:hard-hat', phone: '+880 1700 000000', email: 'office@brickline.example', web: 'brickline.example', place: 'Level 6, 22 Kemal Ataturk Avenue, Banani, Dhaka 1213', note: 'Trade licence 0458/2019',
    date: '12 November 2026', labels: { to: 'Ms. Farzana Rahman\nAdmin Manager, Northstar Logistics\nGulshan Avenue, Dhaka', close: 'Yours sincerely,' }, head: 'Subject: Confirmation of office renovation work', body: BODY_EN, name: 'Engr. Tanvir Ahmed', role: 'Project Director',
  }),
  lh('lh3-band-traders-bn', 'm3LetterBand', 'forest', 'notoserif-hind', ['Trading company letterhead', 'ট্রেডিং প্রতিষ্ঠানের লেটারহেড'], ['letterhead', 'trading', 'company', 'bangla'], 'bn', {
    brand: 'মেঘনা ট্রেডার্স', sub: 'চাল, ডাল ও ভোজ্য তেলের পাইকারি পরিবেশক', icon: 'lucide:package', phone: '০১৭০০-০০০০০০', email: 'meghna@traders.example', web: 'meghnatraders.example', place: '৪৫ মৌলভীবাজার, ঢাকা ১১০০', note: 'ট্রেড লাইসেন্স নং ০৭৭১/২০১৫',
    date: '১২ নভেম্বর ২০২৬', labels: { to: 'স্বত্বাধিকারী\nনিউ বিসমিল্লাহ স্টোর\nকলেজ রোড, কুমিল্লা', close: 'বিনীত,' }, head: 'বিষয়: নতুন মূল্য তালিকা কার্যকর প্রসঙ্গে', body: BODY_BN, name: 'মোঃ আব্দুর রহিম', role: 'ব্যবস্থাপনা পরিচালক',
  }),
  lh('lh3-band-ngo', 'm3LetterBand', 'ocean', 'poppins-dmsans', ['NGO letterhead', 'এনজিওর লেটারহেড'], ['letterhead', 'ngo', 'charity', 'organisation'], 'en', {
    brand: 'Shishu Alo Foundation', sub: 'Every child in school, every child safe', icon: 'lucide:heart-handshake', phone: '+880 1700 000000', email: 'info@shishualo.example', web: 'shishualo.example', place: 'House 9, Road 3, Sector 7, Uttara, Dhaka', note: 'NGOAB reg. no. 3021',
    date: '12 November 2026', labels: { to: 'The Principal\nGreen Meadow School\nUttara, Dhaka', close: 'With warm regards,' }, head: 'Subject: Invitation to partner in the winter book drive', body: 'Each winter our volunteers collect story books and warm clothes for 1,200 children in our learning centres in Rayer Bazar and Korail.\n\nWe would be grateful if your students could join this year’s drive from 1 to 15 December. We will place a collection box at your school gate and send a thank-you certificate to every class that takes part.\n\nPlease let us know a convenient day for a short visit by our coordinator. Thank you for your kind support.', name: 'Nadia Karim', role: 'Programme Coordinator',
  }),
  lh('lh3-side-law', 'm3LetterSide', 'royal', 'cinzel-garamond', ['Law chamber letterhead', 'আইন চেম্বারের লেটারহেড'], ['letterhead', 'lawyer', 'legal', 'chamber'], 'en', {
    brand: 'Jahan & Associates', sub: 'Advocates & Legal Consultants', icon: 'lucide:scale', phone: '+880 1700 000000', email: 'chamber@jahanlaw.example', web: 'jahanlaw.example', place: 'Suite 504, Paltan Tower, Purana Paltan, Dhaka 1000', note: 'Ref: JA/CIV/2026/118',
    date: '12 November 2026', labels: { to: 'Mr. Kamal Hossain\n14 Lake Circus, Kalabagan\nDhaka 1205', close: 'Faithfully yours,' }, head: 'Re: Your tenancy agreement for Flat 3B', body: 'We act for your landlord, Mrs. Rokeya Begum, in connection with the tenancy agreement dated 1 January 2025 for Flat 3B at the above address.\n\nOur client has asked us to remind you that rent for the months of September and October 2026 remains unpaid. We request that the outstanding amount be cleared within fourteen days from the date of this letter.\n\nIf you have already made payment, please send us a copy of the receipt and kindly disregard this letter.', name: 'Barrister Nusrat Jahan', role: 'Advocate, Supreme Court of Bangladesh',
  }),
  lh('lh3-side-clinic-bn', 'm3LetterSide', 'mint', 'hind-poppins', ['Clinic letterhead', 'ক্লিনিকের লেটারহেড'], ['letterhead', 'clinic', 'medical', 'bangla'], 'bn', {
    brand: 'সেবা ডায়াগনস্টিক সেন্টার', sub: 'নির্ভুল পরীক্ষা, দ্রুত রিপোর্ট', icon: 'lucide:stethoscope', phone: '০১৭০০-০০০০০০', email: 'info@seba.example', web: 'seba.example', place: 'হাসপাতাল রোড, সদর, যশোর', note: 'সূত্র: সেবা/প্রশা/২০২৬/৫৫',
    date: '১২ নভেম্বর ২০২৬', labels: { to: 'মানবসম্পদ বিভাগ\nরূপসা টেক্সটাইল মিলস লিমিটেড\nনওয়াপাড়া, যশোর', close: 'ধন্যবাদান্তে,' }, head: 'বিষয়: কর্মীদের বার্ষিক স্বাস্থ্য পরীক্ষা প্যাকেজ', body: 'আপনাদের প্রতিষ্ঠানের কর্মীদের বার্ষিক স্বাস্থ্য পরীক্ষার বিষয়ে আগ্রহ প্রকাশ করায় আন্তরিক ধন্যবাদ। আমরা জনপ্রতি ৳১,২০০ মূল্যে রক্ত, প্রস্রাব, ইসিজি ও এক্স-রে সমন্বিত একটি প্যাকেজ প্রস্তাব করছি।\n\nআমাদের মেডিকেল টিম কারখানা প্রাঙ্গণেই নমুনা সংগ্রহ করবে এবং ৪৮ ঘণ্টার মধ্যে প্রতিটি কর্মীর রিপোর্ট পৌঁছে দেবে।\n\nপ্রস্তাবটি গ্রহণযোগ্য হলে সুবিধাজনক তারিখ জানানোর অনুরোধ রইল।', name: 'ডা. ফারহানা আক্তার', role: 'পরিচালক (মেডিকেল)',
  }),
  lh('lh3-side-studio', 'm3LetterSide', 'terracotta', 'dmserif-dmsans', ['Design studio letterhead', 'ডিজাইন স্টুডিওর লেটারহেড'], ['letterhead', 'design', 'studio', 'creative'], 'en', {
    brand: 'Line & Light Studio', sub: 'Architecture and interiors', phone: '+880 1700 000000', email: 'hello@linelight.example', web: 'linelight.example', place: 'Road 8, Gulshan 1, Dhaka',
    date: '12 November 2026', labels: { to: 'Dr. Imran Hossain\nHouse 17, Road 27\nDhanmondi, Dhaka', close: 'Kind regards,' }, head: 'Proposal: interior design for your new clinic', body: 'Thank you for showing us around the new clinic space last week. We enjoyed hearing your ideas for a calm, bright waiting area that feels less like a hospital and more like a home.\n\nOur proposal covers the reception, two consultation rooms and the pharmacy counter. It includes a lighting plan, durable finishes that are easy to clean, and built-in storage designed around your daily routine.\n\nThe attached document lists our fees and a ten-week timeline. We would be happy to walk you through the drawings at your convenience.', name: 'Rumana Haque', role: 'Principal Architect',
  }),
  lh('lh3-classic-school-bn', 'm3LetterClassic', 'ivory', 'tiro-noto', ['School letterhead', 'বিদ্যালয়ের লেটারহেড'], ['letterhead', 'school', 'education', 'bangla'], 'bn', {
    brand: 'নবারুণ উচ্চ বিদ্যালয়', sub: 'স্থাপিত ১৯৭২ · ইআইআইএন ১১২২৩৩', icon: 'lucide:graduation-cap', phone: '০১৭০০-০০০০০০', email: 'info@nobarun.example', web: 'nobarun.example', place: 'কলেজ রোড, ময়মনসিংহ', note: 'স্মারক নং: নউবি/২০২৬/২০৯',
    date: '১২ নভেম্বর ২০২৬', labels: { to: 'জনাব মোঃ সাইফুল ইসলাম\nঅভিভাবক, সপ্তম শ্রেণি (খ শাখা)\nগাঙ্গিনারপাড়, ময়মনসিংহ', close: 'শুভেচ্ছান্তে,' }, head: 'বিষয়: অভিভাবক সমাবেশে আমন্ত্রণ', body: 'আগামী ২২ নভেম্বর শনিবার সকাল ১০টায় বিদ্যালয় মিলনায়তনে অভিভাবক সমাবেশ অনুষ্ঠিত হবে। সমাবেশে বার্ষিক পরীক্ষার প্রস্তুতি, শিক্ষার্থীদের উপস্থিতি এবং নতুন শিক্ষাবর্ষের কার্যক্রম নিয়ে আলোচনা করা হবে।\n\nআপনার সন্তানের অগ্রগতি সম্পর্কে শ্রেণিশিক্ষকের সাথে সরাসরি কথা বলার সুযোগ থাকবে।\n\nআপনার উপস্থিতি একান্তভাবে কাম্য।', name: 'মোঃ আব্দুল করিম', role: 'প্রধান শিক্ষক',
  }),
  lh('lh3-classic-chamber', 'm3LetterClassic', 'paper', 'playfair-lato', ['Chartered accountants letterhead', 'চার্টার্ড অ্যাকাউন্ট্যান্টস ফার্মের লেটারহেড'], ['letterhead', 'accounting', 'firm', 'formal'], 'en', {
    brand: 'Hasan Rahman & Co.', sub: 'Chartered Accountants', phone: '+880 1700 000000', email: 'audit@hrco.example', web: 'hrco.example', place: '7th floor, Motijheel C/A, Dhaka 1000', note: 'Ref: HRC/AUD/26/074',
    date: '12 November 2026', labels: { to: 'The Board of Directors\nMeghna Textiles Ltd.\nNarayanganj', close: 'Yours faithfully,' }, head: 'Engagement letter: statutory audit for the year ending 30 June 2027', body: 'We are pleased to confirm our appointment as auditors of Meghna Textiles Ltd. for the financial year ending 30 June 2027, as approved at your annual general meeting.\n\nOur audit will be carried out in accordance with International Standards on Auditing as adopted in Bangladesh. We will plan the work in two visits: an interim review in March and the final audit in August.\n\nPlease confirm your agreement to these terms by signing and returning the enclosed copy of this letter.', name: 'Kamrul Hasan, FCA', role: 'Managing Partner',
  }),
  lh('lh3-classic-mosque-bn', 'm3LetterClassic', 'emerald', 'notoserif-hind', ['Mosque committee letterhead', 'মসজিদ কমিটির লেটারহেড'], ['letterhead', 'mosque', 'committee', 'bangla'], 'bn', {
    brand: 'বায়তুল আমান জামে মসজিদ', sub: 'পরিচালনা কমিটি · স্থাপিত ১৯৮৮', icon: 'lucide:moon-star', phone: '০১৭০০-০০০০০০', place: 'পূর্ব রাজাবাজার, তেজগাঁও, ঢাকা', note: 'স্মারক নং: বাআজাম/২০২৬/৩১',
    date: '১২ নভেম্বর ২০২৬', labels: { to: 'এলাকার সম্মানিত মুসল্লিবৃন্দ\nপূর্ব রাজাবাজার, ঢাকা', close: 'আরজগুজার,' }, head: 'বিষয়: মসজিদের অজুখানা সংস্কারে সহযোগিতার আবেদন', body: 'আসসালামু আলাইকুম। আল্লাহর অশেষ রহমতে আমাদের মসজিদে প্রতি ওয়াক্তে মুসল্লির সংখ্যা বাড়ছে। বর্তমান অজুখানাটি পুরোনো ও অপ্রশস্ত হওয়ায় এটি সংস্কার ও সম্প্রসারণের সিদ্ধান্ত নেওয়া হয়েছে।\n\nআনুমানিক ব্যয় ৳৪,৫০,০০০। আপনার সামর্থ্য অনুযায়ী অনুদান মসজিদ কার্যালয়ে অথবা কমিটির কোষাধ্যক্ষের কাছে রসিদের মাধ্যমে জমা দেওয়ার অনুরোধ রইল।\n\nআল্লাহ আমাদের সকলের দান কবুল করুন।', name: 'আলহাজ্ব মোঃ নুরুল ইসলাম', role: 'সভাপতি, পরিচালনা কমিটি',
  }),
  lh('lh3-geo-tech', 'm3LetterGeo', 'sky', 'jakarta-jakarta', ['Tech company letterhead', 'টেক কোম্পানির লেটারহেড'], ['letterhead', 'tech', 'software', 'startup'], 'en', {
    brand: 'Kodelab Technologies', sub: 'Software for small businesses', icon: 'lucide:code-xml', phone: '+880 1700 000000', email: 'hello@kodelab.example', web: 'kodelab.example', place: 'Level 4, Software Technology Park, Jashore', note: 'BASIS member 1187',
    date: '12 November 2026', labels: { to: 'Mr. Arif Chowdhury\nOwner, Chowdhury Pharma\nKhulna', close: 'Best regards,' }, head: 'Subject: Pharmacy stock software — next steps', body: 'Thank you for the demo session on Tuesday. We were glad to see your team try the barcode billing and the expiry-date alerts on real stock.\n\nAs agreed, we will set up the system at your two branches in the first week of December, import your current product list and train four staff members on site. Monthly support is included for the first year.\n\nThe agreement and invoice for the first instalment are attached. Please call me directly if anything needs to change.', name: 'Sabbir Rahman', role: 'Head of Customer Success',
  }),
  lh('lh3-geo-events-bn', 'm3LetterGeo', 'candy', 'anek-montserrat', ['Event management letterhead', 'ইভেন্ট ম্যানেজমেন্ট লেটারহেড'], ['letterhead', 'events', 'wedding', 'bangla'], 'bn', {
    brand: 'উৎসব ইভেন্টস', sub: 'বিয়ে · জন্মদিন · কর্পোরেট অনুষ্ঠান', icon: 'lucide:party-popper', phone: '০১৭০০-০০০০০০', email: 'hello@utshob.example', web: 'utshob.example', place: 'বাড়ি ১১, রোড ২, মিরপুর ১০, ঢাকা',
    date: '১২ নভেম্বর ২০২৬', labels: { to: 'জনাব তানভীর আহমেদ\nশ্যামলী, ঢাকা', close: 'শুভেচ্ছাসহ,' }, head: 'বিষয়: গায়েহলুদ অনুষ্ঠানের সাজসজ্জা ও খরচের প্রস্তাব', body: 'আপনার পরিবারের শুভ অনুষ্ঠানের দায়িত্ব আমাদের দেওয়ার কথা ভাবায় আমরা আনন্দিত। আলোচনা অনুযায়ী ১৮ ডিসেম্বর সন্ধ্যার গায়েহলুদ অনুষ্ঠানের জন্য গাঁদা ফুলের মঞ্চ, আলোকসজ্জা ও ফটো কর্নারসহ একটি প্রস্তাব সংযুক্ত করা হলো।\n\nমোট খরচ ৳১,৮৫,০০০; বুকিং নিশ্চিত করতে ৩০% অগ্রিম প্রদান করতে হবে।\n\nযেকোনো পরিবর্তনের জন্য নির্দ্বিধায় যোগাযোগ করবেন।', name: 'সুমাইয়া খাতুন', role: 'ইভেন্ট ম্যানেজার',
  }),
  lh('lh3-geo-agency', 'm3LetterGeo', 'lavender', 'montserrat-opensans', ['Marketing agency letterhead (Bangla + English)', 'মার্কেটিং এজেন্সির লেটারহেড (বাংলা + ইংরেজি)'], ['letterhead', 'marketing', 'agency', 'bilingual'], 'both', {
    brand: 'Brightside Media', sub: 'Digital marketing · ডিজিটাল মার্কেটিং', icon: 'lucide:megaphone', phone: '+880 1700 000000', email: 'team@brightside.example', web: 'brightside.example', place: 'Plot 5, Agrabad C/A, Chattogram',
    date: '12 November 2026', labels: { to: 'Ms. Tahmina Sultana\nFounder, Nakshi Bazar\nChattogram', close: 'Warm regards · শুভেচ্ছান্তে,' }, head: 'Subject: Eid campaign plan · ঈদ ক্যাম্পেইন পরিকল্পনা', body: 'Thank you for the brief. For this Eid we propose a four-week campaign: a teaser week, two weeks of product stories with your artisans, and a final week of offers and reminders.\n\nআমরা ফেসবুক ও ইনস্টাগ্রামে বাংলা কনটেন্টকে প্রাধান্য দেব, যাতে আপনার ক্রেতারা কারিগরদের গল্পের সাথে নিজেদের মেলাতে পারেন।\n\nThe detailed calendar and budget are attached for your review.', name: 'Farhan Kabir', role: 'Account Director',
  }),
];

/* ---------------- invoices ---------------- */
export const INVOICE3: Entry[] = [
  inv('in3-classic-design', 'm3InvoiceClassic', 'slate', 'grotesk-plex', ['Design studio invoice', 'ডিজাইন স্টুডিওর ইনভয়েস'], ['invoice', 'design', 'freelance', 'business'], 'en', {
    brand: 'Pixelpath Studio', place: 'House 12, Road 4, Dhanmondi, Dhaka', phone: '+880 1700 000000', email: 'billing@pixelpath.example', web: 'pixelpath.example', head: 'INVOICE', date: '12 Nov 2026', off: '5',
    labels: { no: 'PP-2026-041', due: '26 Nov 2026', to: 'Nakshi Bazar Ltd.\nAttn: Tahmina Sultana\nGEC Circle, Chattogram', vat: 'VAT 5%', pay: 'City Bank Ltd., Dhanmondi branch\nA/C name: Pixelpath Studio\nA/C no: 1102 0000 0000\nbKash merchant: 01700-000000', sign: 'Authorised signature' },
    items: ['Brand identity design (logo, colours, type)|1|45000', 'Social media templates (set of 12)|1|18000', 'Product photo retouching|40|250', 'Eid campaign banners|6|2500', 'Printing coordination|1|5000'], note: 'Payment due within 14 days. Please mention the invoice number with your payment.',
  }),
  inv('in3-classic-repair-bn', 'm3InvoiceClassic', 'crimson', 'hind-poppins', ['Repair shop bill', 'সার্ভিসিং সেন্টারের বিল'], ['invoice', 'repair', 'service', 'bangla'], 'bn', {
    brand: 'ফিক্স-ইট মোবাইল ও ল্যাপটপ', place: 'দোকান ৩১, মোতালেব প্লাজা, হাতিরপুল, ঢাকা', phone: '০১৭০০-০০০০০০', email: 'fixit@shop.example', head: 'বিল / চালান', date: '১২/১১/২০২৬',
    labels: { noL: 'বিল নং', no: 'এফআই-০৯৮৭', dateL: 'তারিখ', dueL: 'ডেলিভারি', due: '১৪/১১/২০২৬', toL: 'গ্রাহক', to: 'জনাব রাকিব হাসান\nফোন: ০১৮০০-০০০০০০', c1: 'বিবরণ', c2: 'পরিমাণ', c3: 'দর', c4: 'মোট', sub: 'উপমোট', disc: 'ছাড়', total: 'সর্বমোট', payL: 'পরিশোধ', pay: 'নগদ / বিকাশ: ০১৭০০-০০০০০০\nওয়ারেন্টি: ৩০ দিন (যন্ত্রাংশ)', sign: 'স্বাক্ষর ও সিল', thanks: 'আমাদের সেবা নেওয়ার জন্য ধন্যবাদ' },
    old: '200', items: ['ল্যাপটপ কিবোর্ড পরিবর্তন|১|২৮০০', 'থার্মাল পেস্ট ও ফ্যান পরিষ্কার|১|৮০০', 'এসএসডি ২৫৬ জিবি|১|৩২০০', 'উইন্ডোজ সেটআপ ও ড্রাইভার|১|৫০০'], note: 'ডেলিভারির পর ৭ দিনের মধ্যে যন্ত্র না নিলে প্রতিষ্ঠান দায়ী থাকবে না।',
  }),
  inv('in3-classic-catering', 'm3InvoiceClassic', 'terracotta', 'dmserif-dmsans', ['Catering invoice', 'ক্যাটারিং ইনভয়েস'], ['invoice', 'catering', 'food', 'events'], 'en', {
    brand: 'Dostorkhan Catering', place: 'Lalbagh Road, Dhaka', phone: '+880 1700 000000', email: 'orders@dostorkhan.example', web: 'dostorkhan.example', head: 'INVOICE', date: '12 Nov 2026', old: '5000',
    labels: { no: 'DC-1124', due: 'On event day', to: 'Mr. Tanvir Ahmed\nShyamoli, Dhaka\nWedding reception, 18 Dec', pay: 'Advance paid: ৳50,000\nBalance by cash or bank transfer\nDutch-Bangla Bank, A/C 0000 0000 0000' },
    items: ['Kacchi biryani package (per guest)|250|450', 'Chicken roast (per guest)|250|120', 'Firni in clay bowls|250|60', 'Borhani (per glass)|250|40', 'Service staff (per person)|12|1200'], note: 'Final guest count must be confirmed 3 days before the event.',
  }),
  inv('in3-band-it-bn', 'm3InvoiceBand', 'sky', 'anek-montserrat', ['IT services invoice', 'আইটি সার্ভিসের ইনভয়েস'], ['invoice', 'it', 'software', 'bangla'], 'bn', {
    brand: 'কোডল্যাব টেকনোলজিস', sub: 'ছোট ব্যবসার জন্য সফটওয়্যার', place: 'সফটওয়্যার টেকনোলজি পার্ক, যশোর', phone: '০১৭০০-০০০০০০', email: 'billing@kodelab.example', web: 'kodelab.example', head: 'ইনভয়েস', date: '১২ নভেম্বর ২০২৬', off: '৭.৫',
    labels: { noL: 'ইনভয়েস নং', no: 'কেএল-২০২৬-১১৮', dateL: 'তারিখ', dueL: 'শেষ তারিখ', due: '২৬ নভেম্বর ২০২৬', toL: 'প্রাপক', to: 'চৌধুরী ফার্মা\nকেডি ঘোষ রোড, খুলনা', c1: 'সেবার বিবরণ', c2: 'সংখ্যা', c3: 'দর', c4: 'মোট', sub: 'উপমোট', vat: 'ভ্যাট ৭.৫%', total: 'সর্বমোট', payL: 'পেমেন্টের তথ্য', pay: 'ব্র্যাক ব্যাংক, যশোর শাখা\nহিসাব নং: ০০০০ ০০০০ ০০০০\nবিকাশ মার্চেন্ট: ০১৭০০-০০০০০০', thanks: 'ধন্যবাদ!' },
    items: ['ফার্মেসি স্টক সফটওয়্যার লাইসেন্স|২|১৮০০০', 'বারকোড প্রিন্টার সেটআপ|২|২৫০০', 'কর্মী প্রশিক্ষণ (জনপ্রতি)|৪|১৫০০', 'বার্ষিক সাপোর্ট|১|১২০০০'], note: 'নির্ধারিত তারিখের পর পরিশোধে মাসিক ২% বিলম্ব ফি প্রযোজ্য।',
  }),
  inv('in3-band-printing', 'm3InvoiceBand', 'coral', 'poppins-dmsans', ['Printing press invoice', 'প্রিন্টিং প্রেসের ইনভয়েস'], ['invoice', 'printing', 'press', 'business'], 'en', {
    brand: 'Inkwell Printers', sub: 'Offset & digital printing', place: '47 Nilkhet Road, Dhaka', phone: '+880 1700 000000', email: 'accounts@inkwell.example', web: 'inkwell.example', head: 'Invoice', date: '12 Nov 2026', off: '5',
    labels: { no: 'No. IW-55210', due: '19 Nov 2026', to: 'Green Meadow School\nSector 11, Uttara, Dhaka', vat: 'VAT 5%', pay: 'Pay to: Inkwell Printers\nEastern Bank, A/C 0000 0000 0000\nNagad: 01700-000000' },
    items: ['Admission brochure, tri-fold, 4 colour|2000|18', 'Report cards, 2 pages|1200|9', 'Annual magazine, 64 pages|500|220', 'Visiting cards (box of 100)|10|450'], note: 'Delivery included within Dhaka city.',
  }),
  inv('in3-band-tuition-bn', 'm3InvoiceBand', 'lavender', 'baloo-hind', ['Coaching centre fee invoice', 'কোচিং সেন্টারের ফি রসিদ'], ['invoice', 'coaching', 'education', 'bangla'], 'bn', {
    brand: 'আলোকবর্তিকা একাডেমি', sub: 'এসএসসি ও এইচএসসি প্রস্তুতি', place: 'মিরপুর ১০, ঢাকা', phone: '০১৭০০-০০০০০০', email: 'fees@alokbortika.example', head: 'ফি রসিদ', date: '১ নভেম্বর ২০২৬', old: '১০০০',
    labels: { noL: 'রসিদ নং', no: 'এএ-৩৩৪১', dateL: 'তারিখ', dueL: 'পরিশোধের শেষ দিন', due: '১০ নভেম্বর', toL: 'শিক্ষার্থী', to: 'তাসনিয়া রহমান\nএসএসসি ২০২৭ ব্যাচ, রোল ১৪', c1: 'বিবরণ', c2: 'মাস', c3: 'ফি', c4: 'মোট', sub: 'উপমোট', disc: 'ভাই-বোন ছাড়', total: 'প্রদেয়', payL: 'পরিশোধ পদ্ধতি', pay: 'অফিসে নগদ অথবা\nবিকাশ: ০১৭০০-০০০০০০ (রেফারেন্সে রোল নং)', thanks: 'ধন্যবাদ!' },
    items: ['মাসিক টিউশন ফি|২|২৫০০', 'পরীক্ষা ফি|১|৫০০', 'নোট ও শিট|১|৮০০'], note: 'বকেয়া থাকলে মডেল টেস্টে অংশ নেওয়া যাবে না।',
  }),
  inv('in3-minimal-consult', 'm3InvoiceMinimal', 'mono', 'grotesk-plex', ['Consultant invoice', 'কনসালট্যান্টের ইনভয়েস'], ['invoice', 'consulting', 'freelance', 'minimal'], 'en', {
    brand: 'Farhan Kabir Consulting', place: 'Agrabad C/A, Chattogram', phone: '+880 1700 000000', email: 'farhan@fkconsult.example', web: 'fkconsult.example', head: 'Invoice', date: '12 Nov 2026',
    labels: { no: '#2026-017', due: '30 Nov 2026', to: 'Brightside Media\nPlot 5, Agrabad C/A\nChattogram', pay: 'Standard Chartered, Agrabad\nA/C 0000 0000 0000', dueAmt: 'Amount due', c2: 'Hours', c3: 'Rate' },
    items: ['Marketing strategy workshop|8|4500', 'Customer research interviews|12|3500', 'Campaign plan and report|10|4000'], note: 'Bank transfer within 15 days.',
  }),
  inv('in3-minimal-photo-bn', 'm3InvoiceMinimal', 'paper', 'tiro-noto', ['Photography invoice', 'ফটোগ্রাফির ইনভয়েস'], ['invoice', 'photography', 'wedding', 'bangla'], 'bn', {
    brand: 'ক্লিক কথা ফটোগ্রাফি', place: 'শ্যামলী, ঢাকা', phone: '০১৭০০-০০০০০০', email: 'hello@clickkotha.example', web: 'clickkotha.example', head: 'ইনভয়েস', date: '২০ ডিসেম্বর ২০২৬', old: '২০০০',
    labels: { noL: 'নং', no: 'সিকে-২১৪', dateL: 'তারিখ', dueL: 'শেষ তারিখ', due: '৩০ ডিসেম্বর', toL: 'প্রাপক', to: 'তানভীর ও সুমাইয়া\nশ্যামলী, ঢাকা', c1: 'বিবরণ', c2: 'সংখ্যা', c3: 'দর', c4: 'মোট', sub: 'উপমোট', disc: 'ছাড়', total: 'সর্বমোট', dueAmt: 'বকেয়া পরিমাণ', payL: 'পরিশোধ', pay: 'বিকাশ / নগদ: ০১৭০০-০০০০০০', thanks: 'আপনাদের শুভ দিনের অংশ হতে পেরে আমরা আনন্দিত।' },
    items: ['গোল্ড প্যাকেজ (হলুদ ও বিয়ে)|১|৩২০০০', 'অতিরিক্ত ফটো অ্যালবাম|১|৪৫০০', 'ড্রোন ভিডিও|১|৬০০০'],
  }),
  inv('in3-side-agency', 'm3InvoiceSide', 'midnight', 'jakarta-jakarta', ['Agency invoice with sidebar', 'সাইডবারসহ এজেন্সির ইনভয়েস'], ['invoice', 'agency', 'marketing', 'business'], 'en', {
    brand: 'Brightside Media', place: 'Plot 5, Agrabad C/A, Chattogram', phone: '+880 1700 000000', email: 'billing@brightside.example', web: 'brightside.example', head: 'INVOICE', date: '12 Nov 2026', off: '5', icon: 'lucide:megaphone',
    labels: { no: 'BSM-0932', due: '27 Nov 2026', to: 'Nakshi Bazar Ltd.\nGEC Circle, Chattogram', vat: 'VAT 5%', pay: 'Mutual Trust Bank\nA/C 0000 0000 0000\nRouting 145150000' },
    items: ['Eid campaign strategy|1|30000', 'Content production (posts)|24|1800', 'Short videos|6|6500', 'Ad management (4 weeks)|4|8000'], note: 'Ad spend is billed separately at actual cost.',
  }),
  inv('in3-side-transport-bn', 'm3InvoiceSide', 'forest', 'notoserif-hind', ['Transport company invoice', 'পরিবহন প্রতিষ্ঠানের ইনভয়েস'], ['invoice', 'transport', 'logistics', 'bangla'], 'bn', {
    brand: 'দ্রুতগামী ট্রান্সপোর্ট', place: 'তেজগাঁও শিল্প এলাকা, ঢাকা', phone: '০১৭০০-০০০০০০', email: 'hisab@drutogami.example', web: 'drutogami.example', head: 'ইনভয়েস', date: '১২ নভেম্বর ২০২৬', icon: 'lucide:truck',
    labels: { noL: 'নং', no: 'ডিটি-৭৭০৪', dueL: 'শেষ তারিখ', due: '২২ নভেম্বর ২০২৬', toL: 'প্রাপক', to: 'রূপসা টেক্সটাইল মিলস লিমিটেড\nনওয়াপাড়া, যশোর', c1: 'বিবরণ', c2: 'ট্রিপ', c3: 'ভাড়া', c4: 'মোট', sub: 'উপমোট', total: 'সর্বমোট', dueAmt: 'বকেয়া পরিমাণ', payL: 'পেমেন্টের তথ্য', pay: 'সোনালী ব্যাংক, তেজগাঁও শাখা\nহিসাব নং ০০০০ ০০০০ ০০০০', thanks: 'আমাদের সাথে থাকার জন্য ধন্যবাদ' },
    items: ['ঢাকা–যশোর কাভার্ড ভ্যান (৭.৫ টন)|৬|২২০০০', 'ঢাকা–চট্টগ্রাম বন্দর|৩|২৬০০০', 'লোডিং-আনলোডিং শ্রমিক|৯|১৫০০'], note: 'মালামালের বিমা প্রেরকের দায়িত্বে।',
  }),
];
