/** W4-B beauty & cosmetics templates (English). Brands, people, numbers and sites are fictional. */
import type { Entry } from '../catalog.ts';
import { def } from './def.ts';

const ig = def('instagram-post'), fb = def('facebook-post'), st = def('story'), pin = def('pinterest-pin');
const sa = def('sale'), bn = def('banner'), fl = def('flyer'), po = def('poster'), cp = def('coupon'), pl = def('price-list');
const T = (...t: string[]) => ['topic:beauty', ...t];

export const W4B_BEAUTY: Entry[] = [
  // instagram
  ig('ig4b-shades-lipstick', 'b4Shades', 'blush', 'playfair-lato', ['Lipstick shade range post', 'লিপস্টিক শেড পোস্ট'], T('lipstick', 'makeup', 'shades'), 'en', {
    brand: 'Velour Lab', kicker: 'Satin Matte', head: 'Six shades, zero smudge', sub: 'Weightless colour that lasts from brunch to last call.', price: '$18', cta: 'Find your shade',
    items: ['Fig|#8e3b46', 'Rosewood|#a8505c', 'Brick|#a13d2d', 'Nude 02|#c48a74', 'Berry|#6b2142', 'Coral|#d8604b'], labels: { product: 'lipstick' },
  }),
  ig('ig4b-shades-serum', 'b4Shades', 'mint', 'jakarta-jakarta', ['Serum range post', 'সিরাম রেঞ্জ পোস্ট'], T('skincare', 'serum', 'range'), 'en', {
    brand: 'Dewpoint', kicker: 'The serum edit', head: 'One drop for every skin mood', sub: 'Hydrate, brighten, calm or renew. Layer two at night.', price: 'from $22', cta: 'Build your duo',
    items: ['Hydrate|#7cc6d6', 'Brighten|#f2b134', 'Calm|#9cc98a', 'Renew|#b49ad8'], labels: { product: 'bottle' },
  }, 'ig-portrait'),
  ig('ig4b-callouts-cream', 'b4Callouts', 'blush', 'dmserif-dmsans', ['Face cream ingredients post', 'ফেস ক্রিমের উপাদান পোস্ট'], T('skincare', 'ingredients', 'cream'), 'en', {
    kicker: 'What is inside', head: 'Barrier Cloud cream', items: ['Ceramides|Rebuild the skin barrier', 'Oat extract|Soothes redness', 'Squalane|Light, non-greasy moisture', 'No fragrance|Gentle on sensitive skin'], icons: ['lucide:shield-check', 'lucide:wheat', 'lucide:droplet', 'lucide:feather'], brand: 'Dewpoint', cta: 'Shop now', labels: { photo: 'flowers-13' },
  }),
  ig('ig4b-steps-pm', 'b4Steps', 'lavender', 'poppins-dmsans', ['Night skincare routine post', 'রাতের স্কিনকেয়ার রুটিন পোস্ট'], T('skincare', 'routine', 'tips'), 'en', {
    kicker: 'PM routine', head: 'Four steps to wake up glowing', items: ['Cleanse twice|Oil first, then a gentle gel', 'Tone|Pat in, do not rub', 'Treat|Retinol two or three nights a week', 'Moisturise|Seal it all in with a rich cream'], brand: 'Dewpoint', web: 'dewpoint.example', labels: { photo: 'flowers-07' },
  }),
  ig('ig4b-review-mascara', 'b4Review', 'candy', 'fredoka-nunito', ['Mascara review post', 'মাসকারা রিভিউ পোস্ট'], T('review', 'makeup', 'testimonial'), 'en', {
    quote: 'Survived a wedding, a rainstorm and a sad movie. Still no panda eyes.', author: 'Aisha R.', role: 'Stay-Put Mascara, Jet Black', brand: 'Velour Lab', labels: { photo: 'beauty-01' },
  }),
  ig('ig4b-hero-perfume', 'b4ProductHero', 'ivory', 'cinzel-garamond', ['Perfume launch post', 'পারফিউম লঞ্চ পোস্ট'], T('perfume', 'launch', 'topic:elegant'), 'en', {
    brand: 'Maison Arlo', kicker: 'Eau de parfum', head: 'Amber at Dusk', sub: 'Warm amber, fig leaf and a whisper of smoke', price: '$68', off: '50 ml', cta: 'Discover', web: 'maisonarlo.example', labels: { photo: 'flowers-05' },
  }),
  // facebook
  fb('fb4b-perks-salon', 'b4Perks', 'blush', 'cormorant-vibes', ['Beauty salon services post', 'বিউটি সেলুন সার্ভিস পোস্ট'], T('salon', 'services'), 'en', {
    kicker: 'Rose & Mirror Studio', head: 'Treat yourself this weekend', items: ['Signature facial|60 minutes of deep calm', 'Brow shaping|Thread or wax, your choice', 'Gel manicure|Lasts up to three weeks', 'Bridal trials|Book two months ahead'], icons: ['lucide:sparkles', 'lucide:eye', 'lucide:hand', 'lucide:heart'], brand: 'Rose & Mirror', web: 'roseandmirror.example',
  }),
  fb('fb4b-stat-spf', 'b4StatDonut', 'sky', 'jakarta-jakarta', ['Sunscreen fact post', 'সানস্ক্রিন তথ্য পোস্ট'], T('skincare', 'education', 'sunscreen'), 'en', {
    brand: 'Dewpoint', kicker: 'Skin fact', stats: [{ v: '80%', l: 'of visible ageing' }], head: 'Most visible skin ageing is linked to sun exposure', sub: 'Wear SPF 30 or higher every day, even when it is cloudy, and reapply every two hours outdoors.', note: 'General guidance only. Ask your dermatologist about your skin.',
  }),
  fb('fb4b-compare-cleanser', 'b4Compare', 'mint', 'grotesk-plex', ['Cleanser comparison post', 'ক্লিনজার তুলনা পোস্ট'], T('skincare', 'education', 'compare'), 'en', {
    kicker: 'Which cleanser?', head: 'Gel or cream, made simple', labels: { left: 'Gel cleanser', right: 'Cream cleanser' },
    items: ['Best for|Oily and combination skin|Dry and sensitive skin', 'Texture|Light, foams a little|Rich, no foam', 'Use it|Morning and night|Night, or both if very dry', 'Feels like|Fresh and clean|Soft and cushioned'], note: 'Not sure? Start with cream in winter and gel in summer.', brand: 'Dewpoint',
  }, 'fb-portrait'),
  fb('fb4b-new-nail', 'b4NewArrival', 'candy', 'poppins-dmsans', ['New nail colour post', 'নতুন নেইলপলিশ পোস্ট'], T('nails', 'new arrival', 'makeup'), 'en', {
    brand: 'Velour Lab', kicker: 'Spring drop', head: 'Twelve shades of soft', sub: 'Chip-resistant, vegan and dries in 60 seconds.', price: '$9 each', cta: 'Shop nails', labels: { word: 'NEW', photo: 'beauty-08' },
  }),
  // stories
  st('st4b-shop-lipstick', 'b4StoryShop', 'blush', 'playfair-lato', ['Lipstick shop story', 'লিপস্টিক শপ স্টোরি'], T('story', 'lipstick', 'makeup'), 'en', {
    brand: 'Velour Lab', kicker: 'Bestseller', head: 'Satin Matte in Rosewood', sub: 'Our most-loved everyday shade', price: '$18', old: '$22', cta: 'Tap to shop', labels: { photo: 'beauty-03' },
  }, 'story'),
  st('st4b-shades-gloss', 'b4Shades', 'lavender', 'fredoka-nunito', ['Lip gloss shades story', 'লিপগ্লস শেড স্টোরি'], T('story', 'gloss', 'shades'), 'en', {
    brand: 'Velour Lab', kicker: 'Glass Gloss', head: 'Shine in five moods', price: '$14', cta: 'Swipe to shop', items: ['Clear|#e9d7e6', 'Peach|#f3a989', 'Mauve|#b77a9b', 'Plum|#7a3b63', 'Rose|#d9738a'], labels: { product: 'lipstick' },
  }, 'story'),
  st('st4b-vote-scent', 'b4StoryVote', 'ivory', 'cormorant-vibes', ['Perfume this or that story', 'পারফিউম ভোট স্টোরি'], T('story', 'perfume', 'poll'), 'en', {
    kicker: 'Scent check', head: 'Floral or woody?', items: ['Garden Bloom|Rose, peony, pear', 'Cedar Hour|Cedar, vetiver, musk'], brand: 'Maison Arlo', labels: { photo: 'flowers-06', photo2: 'nature-02' },
  }, 'story'),
  st('st4b-steps-am', 'b4Steps', 'mint', 'jakarta-jakarta', ['Morning routine story', 'সকালের রুটিন স্টোরি'], T('story', 'routine', 'skincare'), 'en', {
    kicker: 'AM routine', head: 'Three steps before coffee', items: ['Gentle gel cleanse|Splash, massage, rinse', 'Vitamin C serum|Three drops, press into skin', 'SPF 50|Two finger-lengths for face and neck'], brand: 'Dewpoint', web: 'dewpoint.example', labels: { photo: 'flowers-10' },
  }, 'story'),
  st('st4b-countdown-palette', 'b4Countdown', 'dusk', 'poppins-dmsans', ['Palette launch countdown story', 'প্যালেট লঞ্চ কাউন্টডাউন স্টোরি'], T('story', 'launch', 'makeup'), 'en', {
    kicker: 'Coming soon', head: 'The Sunset palette', date: 'Launching Friday at noon', cta: 'Remind me', brand: 'Velour Lab', labels: { days: '2', unit: 'days to go', photo: 'beauty-08' },
  }, 'story'),
  // pinterest
  pin('pin4b-list-glow', 'b4PinList', 'blush', 'dmserif-dmsans', ['Glow tips pin', 'গ্লো টিপস পিন'], T('pinterest', 'tips', 'skincare'), 'en', {
    kicker: 'Skin tips', head: '3 habits for a natural glow', items: ['Swap a hot shower for a warm one', 'Change your pillowcase twice a week', 'Drink a glass of water before every coffee'], web: 'dewpoint.example', labels: { photo1: 'flowers-13', photo2: 'beauty-04', photo3: 'flowers-09' },
  }, 'pinterest'),
  pin('pin4b-recipe-mask', 'b4PinRecipe', 'mint', 'poppins-dmsans', ['DIY face mask pin', 'ঘরোয়া ফেস মাস্ক পিন'], T('pinterest', 'diy', 'skincare'), 'en', {
    kicker: 'DIY weekend', head: 'Honey & oat calming mask', stats: [{ v: '5 min', l: 'Prep' }, { v: '15 min', l: 'On skin' }, { v: '1', l: 'Use' }],
    items: ['1 tbsp fine oats', '1 tsp raw honey', '1 tbsp plain yogurt', 'A splash of warm water'], labels: { photo: 'produce', list1: 'You need', list2: 'How to', steps: 'Mix everything into a paste|Apply to clean, dry skin|Relax for 15 minutes|Rinse with lukewarm water and moisturise' }, web: 'dewpoint.example',
  }, 'pinterest'),
  // sale
  sa('sa4b-echo-beauty', 'b4SaleEcho', 'candy', 'montserrat-opensans', ['Beauty sale echo post', 'বিউটি সেল পোস্ট'], T('sale', 'makeup'), 'en', {
    brand: 'Velour Lab', off: '25% OFF', kicker: 'Members week', head: 'Every lipstick, liner and gloss', date: 'Monday to Sunday · members only', cta: 'Shop now',
  }, 'fb-portrait'),
  sa('sa4b-tag-skincare', 'b4SaleTag', 'mint', 'jakarta-jakarta', ['Skincare sale tag post', 'স্কিনকেয়ার সেল পোস্ট'], T('sale', 'skincare'), 'en', {
    brand: 'Dewpoint', kicker: 'Buy 2', off: 'GET 1', sub: 'free serum', head: 'Mix and match any three', date: 'Online and in stores until 30 April', cta: 'Build your set',
  }),
  sa('sa4b-receipt-beauty', 'b4SaleReceipt', 'lavender', 'poppins-dmsans', ['Beauty haul receipt post', 'বিউটি হল রিসিট পোস্ট'], T('sale', 'haul', 'makeup'), 'en', {
    brand: 'Velour Lab', head: 'Your weekend haul', items: ['Satin Matte lipstick|$22|$15', 'Glass Gloss|$14|$10', 'Stay-Put mascara|$19|$13', 'Brow pencil|$12|$8'], off: '$21', date: 'Friday to Sunday only', labels: { total: 'You save' }, cta: 'Shop the haul',
  }, 'story'),
  sa('sa4b-sun-spf', 'b4SaleSun', 'sunshine', 'fredoka-nunito', ['Sunscreen summer sale post', 'সানস্ক্রিন সেল পোস্ট'], T('sale', 'sunscreen', 'summer'), 'en', {
    brand: 'Dewpoint', kicker: 'Sun season', off: '2 FOR $30', head: 'Stock up on daily SPF 50', date: 'While stocks last', cta: 'Shop SPF',
  }),
  // banners
  bn('bn4b-photo-beauty', 'b4BannerPhoto', 'blush', 'playfair-lato', ['Beauty photo web banner', 'বিউটি ওয়েব ব্যানার'], T('banner', 'makeup', 'web'), 'en', {
    brand: 'Velour Lab', kicker: 'New in', head: 'Colour that keeps up', sub: 'Long-wear lipsticks in 24 shades', cta: 'Shop lipstick', off: 'NEW', labels: { photo: 'beauty-03', badge: 'Just in' },
  }, 'web-banner'),
  bn('bn4b-bold-beauty', 'b4BannerBold', 'candy', 'anek-montserrat', ['Beauty sale cover banner', 'বিউটি সেল কভার'], T('banner', 'sale', 'skincare'), 'en', {
    kicker: 'Glow sale', off: '−30%', head: 'All skincare, all week', sub: 'Cleansers, serums, masks and SPF', cta: 'Shop the sale', brand: 'Dewpoint', web: 'dewpoint.example',
  }, 'fb-cover'),
  // flyers & posters
  fl('fl4b-opening-salon', 'b4FlyerOpening', 'blush', 'cormorant-vibes', ['Salon opening flyer', 'সেলুন উদ্বোধন ফ্লায়ার'], T('flyer', 'salon', 'grand opening'), 'en', {
    kicker: 'Now open', head: 'Rose & Mirror Studio', sub: 'Hair, nails and skin by a calm, unhurried team.', items: ['Free brow tidy with any facial', '20% off your first visit', 'Complimentary herbal tea', 'Online booking 24/7'], icons: ['lucide:sparkles', 'lucide:tag', 'lucide:coffee', 'lucide:calendar'], date: 'Opening 3 May', time: 'Tue–Sun 10–8', place: '18 Willow Row', labels: { day: '03', month: 'May', week: 'Saturday', photo: 'flowers-04' },
  }, 'a5'),
  fl('fl4b-classes-makeup', 'b4FlyerClasses', 'lavender', 'poppins-dmsans', ['Makeup class flyer', 'মেকআপ ক্লাস ফ্লায়ার'], T('flyer', 'makeup', 'workshop', 'topic:education'), 'en', {
    brand: 'Velour Academy', kicker: 'Small groups of six', head: 'Makeup masterclasses', sub: 'Learn the techniques pros use, with kits included.',
    items: ['Mon|6:30 PM|Everyday natural look', 'Wed|6:30 PM|Evening and smoky eyes', 'Sat|11:00 AM|Bridal basics', 'Sun|2:00 PM|Skin prep and base'], stats: [{ v: '$45', l: 'Single class' }, { v: '$160', l: 'Four-class pass' }],
    place: '18 Willow Row, Studio 2', phone: '+1 555 0167', web: 'velouracademy.example', labels: { photo: 'beauty-01' },
  }, 'a4'),
  po('po4b-frame-perfume', 'b4PosterFrame', 'ivory', 'cinzel-garamond', ['Perfume launch poster', 'পারফিউম লঞ্চ পোস্টার'], T('poster', 'perfume', 'topic:elegant'), 'en', {
    brand: 'Maison Arlo', kicker: 'A new fragrance', head: 'Amber at Dusk', sub: 'Warm amber, fig leaf and a whisper of smoke.', date: 'In boutiques from 1 November', cta: 'Request a sample', labels: { photo: 'flowers-15' },
  }, 'a3'),
  po('po4b-swiss-skincare', 'b4PosterSwiss', 'mint', 'grotesk-plex', ['Skincare launch poster', 'স্কিনকেয়ার পোস্টার'], T('poster', 'skincare', 'topic:minimal'), 'en', {
    kicker: 'Barrier Cloud', head: 'Calm skin starts with a cloud', sub: 'Ceramides, oat and squalane in a fragrance-free cream for sensitive skin. Dermatologist tested.', date: 'Available now', place: 'Dewpoint stores and online', web: 'dewpoint.example', brand: 'Dewpoint', labels: { word: 'CALM', photo: 'flowers-13' },
  }, 'a4'),
  // price lists
  pl('pl4b-leaders-salon', 'b4PriceLeaders', 'blush', 'cormorant-vibes', ['Salon price list', 'সেলুন প্রাইস লিস্ট'], T('price list', 'salon', 'services'), 'en', {
    brand: 'Rose & Mirror Studio', head: 'Treatment menu', sub: 'Prices include a consultation and aftercare advice.',
    items: ['# Face', 'Signature facial|$65|60 min', 'Express glow facial|$40|30 min', 'LED add-on|$15', '# Brows & lashes', 'Brow shape|$18', 'Brow tint|$12', 'Lash lift|$45', '# Hands & feet', 'Gel manicure|$35', 'Classic pedicure|$38', 'Paraffin treatment|$12'], phone: '+1 555 0167', web: 'roseandmirror.example', place: '18 Willow Row', labels: { photo: 'flowers-07' },
  }, 'a4'),
  pl('pl4b-board-nails', 'b4PriceBoard', 'dusk', 'cormorant-vibes', ['Nail bar price board', 'নেইল বার প্রাইস বোর্ড'], T('price list', 'nails'), 'en', {
    brand: 'Polish Room', head: 'Nail menu', sub: 'Walk-ins welcome before 4 PM', items: ['Classic manicure|$22|Shape, cuticles, polish', 'Gel manicure|$35|Lasts up to three weeks', 'Gel removal|$10', 'Nail art|from $5|Per nail', 'Spa pedicure|$40|Scrub, mask and massage'], note: 'Book online at polishroom.example',
  }, 'fb-post'),
  // coupons
  cp('cp4b-ticket-facial', 'b4CouponTicket', 'blush', 'playfair-lato', ['Facial voucher coupon', 'ফেসিয়াল ভাউচার'], T('coupon', 'salon', 'voucher'), 'en', {
    brand: 'Rose & Mirror Studio', off: '$20 OFF', head: 'Your next signature facial', date: 'Valid until 31 December · one per visit', cta: 'GLOW20',
  }, 'postcard'),
  cp('cp4b-cut-beauty', 'b4CouponCut', 'candy', 'fredoka-nunito', ['Beauty store coupon', 'বিউটি স্টোর কুপন'], T('coupon', 'makeup', 'discount'), 'en', {
    brand: 'Velour Lab', off: '20%', kicker: 'Off any order', head: 'A little treat for your makeup bag', date: 'Online only · expires 30 June · excludes gift sets', cta: 'TREAT20',
  }, 'envelope-dl'),
];
