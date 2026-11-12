/** W4-B e-commerce & product templates (English). Brands, people, numbers and sites are fictional. */
import type { Entry } from '../catalog.ts';
import { def } from './def.ts';

const ig = def('instagram-post');
const fb = def('facebook-post');
const T = (...t: string[]) => ['topic:ecommerce', ...t];

export const W4B_SHOP_POSTS: Entry[] = [
  ig('ig4b-hero-earbuds', 'b4ProductHero', 'sky', 'jakarta-jakarta', ['Earbuds product hero post', 'ইয়ারবাড প্রোডাক্ট পোস্ট'], T('product', 'tech', 'gadget', 'launch'), 'en', {
    brand: 'Kodo Audio', kicker: 'New', head: 'Silence the city', sub: 'Adaptive noise cancelling earbuds with 32-hour battery', price: '$89', old: '$119', off: 'Launch', cta: 'Shop now', web: 'kodoaudio.example', labels: { photo: 'tech' },
  }),
  ig('ig4b-hero-mug', 'b4ProductHero', 'terracotta', 'dmserif-dmsans', ['Ceramic mug product post', 'সিরামিক মগের পোস্ট'], T('product', 'home', 'handmade', 'coffee'), 'en', {
    brand: 'Mossy Mug Studio', kicker: 'Small batch', head: 'Made for slow mornings', sub: 'Hand-thrown stoneware, glazed in our studio', price: '$28', cta: 'Add to cart', web: 'mossymug.example', labels: { photo: 'coffee' },
  }, 'ig-portrait'),
  fb('fb4b-hero-plant', 'b4ProductHero', 'mint', 'poppins-dmsans', ['Plant shop product post', 'গাছের দোকানের পোস্ট'], T('product', 'plants', 'home'), 'en', {
    brand: 'Leaf & Loft', kicker: 'Pet friendly', head: 'Your new desk buddy', sub: 'Easy-care calathea in a ceramic pot, delivered in 48 hours', price: '$34', off: 'Only', cta: 'Order today', web: 'leafandloft.example', labels: { photo: 'plants' },
  }),
  ig('ig4b-new-backpack', 'b4NewArrival', 'paper', 'grotesk-plex', ['New arrival backpack post', 'নতুন ব্যাকপ্যাক পোস্ট'], T('new arrival', 'travel', 'bags', 'minimal'), 'en', {
    brand: 'Northloop', kicker: 'Just dropped', head: 'The Commuter 22L', sub: 'Water-resistant shell, padded laptop sleeve, a pocket for everything.', price: '$129', cta: 'Shop the drop', labels: { word: 'NEW', photo: 'travel' },
  }),
  fb('fb4b-new-lamp', 'b4NewArrival', 'ivory', 'cormorant-vibes', ['New lamp arrival post', 'নতুন ল্যাম্প পোস্ট'], T('new arrival', 'home', 'interior', 'elegant'), 'en', {
    brand: 'Brightnest Home', kicker: 'Autumn collection', head: 'Warm light, soft corners', sub: 'Linen shades and oak bases for the coziest room in the house.', price: 'From $79', cta: 'Explore the edit', labels: { word: 'NEW', photo: 'interior' },
  }, 'fb-portrait'),
  ig('ig4b-review-headphones', 'b4Review', 'midnight', 'grotesk-plex', ['Customer review post', 'কাস্টমার রিভিউ পোস্ট'], T('review', 'testimonial', 'tech'), 'en', {
    quote: 'Best purchase of the year. The battery lasted a whole week of commuting.', author: 'Priya M.', role: 'Verified buyer · Kodo Studio headphones', brand: 'Kodo Audio', labels: { photo: 'tech' },
  }),
  ig('ig4b-review-candle', 'b4Review', 'blush', 'playfair-lato', ['Candle shop review post', 'মোমবাতির রিভিউ পোস্ট'], T('review', 'testimonial', 'home', 'candles'), 'en', {
    quote: 'Smells like a cabin in the woods. I have already ordered three more for gifts.', author: 'Hannah L.', role: 'Cedar & Smoke candle, 8 oz', brand: 'Wickwood Candles', labels: { photo: 'festival-03' },
  }, 'ig-portrait'),
  fb('fb4b-review-bakery', 'b4Review', 'sunshine', 'fredoka-nunito', ['Bakery review post', 'বেকারির রিভিউ পোস্ট'], T('review', 'testimonial', 'food', 'bakery'), 'en', {
    quote: 'The sourdough arrived still warm. Crunchy crust, soft middle, zero regrets.', author: 'Marco D.', role: 'Weekly bread box subscriber', brand: 'Crumb Club', labels: { photo: 'bakery' },
  }),
  ig('ig4b-bundle-coffee', 'b4Bundle', 'terracotta', 'alfa-worksans', ['Coffee bundle offer post', 'কফি বান্ডেল অফার পোস্ট'], T('bundle', 'coffee', 'offer'), 'en', {
    kicker: 'Brew-at-home kit', head: 'Better together', sub: 'Beans, grinder and pour-over in one box', items: ['Single-origin beans|$18', 'Hand grinder|$45', 'Pour-over set|$32'], price: '$75', off: 'You save $20', cta: 'Get the kit', labels: { photo: 'coffee', total: 'Bundle price' },
  }),
  fb('fb4b-bundle-skincare', 'b4Bundle', 'lavender', 'poppins-dmsans', ['Skincare bundle post', 'স্কিনকেয়ার বান্ডেল পোস্ট'], T('bundle', 'beauty', 'skincare', 'topic:beauty'), 'en', {
    kicker: 'Morning trio', head: 'Your 3-step glow set', items: ['Gentle cleanser|$16', 'Vitamin C serum|$29', 'Daily SPF 50|$22'], price: '$52', off: 'Save 22%', cta: 'Shop the set', labels: { photo: 'beauty' },
  }, 'fb-portrait'),
  ig('ig4b-perks-shipping', 'b4Perks', 'sky', 'jakarta-jakarta', ['Shipping and returns perks post', 'শিপিং ও রিটার্ন পোস্ট'], T('shipping', 'store', 'trust'), 'en', {
    kicker: 'Why shop with us', head: 'Shopping, minus the stress', items: ['Free shipping|On every order over $50', '30-day returns|Changed your mind? No problem', 'Secure checkout|Encrypted payments, always', 'Gift wrapping|Add a note, we do the rest'], brand: 'Parcel & Pine', web: 'parcelandpine.example',
  }),
  fb('fb4b-perks-subscription', 'b4Perks', 'forest', 'dmserif-dmsans', ['Subscription box perks post', 'সাবস্ক্রিপশন বক্স পোস্ট'], T('subscription', 'food', 'box'), 'en', {
    kicker: 'The Pantry Box', head: 'What every member gets', items: ['Six small-batch treats|Picked by our tasting team', 'Skip any month|Pause or cancel in two taps', 'Members-only prices|Up to 25% off the shop', 'Carbon-neutral delivery|Recyclable box, always'], icons: ['lucide:package', 'lucide:calendar', 'lucide:tag', 'lucide:leaf'], brand: 'Tidy Crate', web: 'tidycrate.example',
  }, 'fb-portrait'),
  ig('ig4b-countdown-sneaker', 'b4Countdown', 'lime', 'bebas-inter', ['Product launch countdown post', 'প্রোডাক্ট লঞ্চ কাউন্টডাউন পোস্ট'], T('launch', 'countdown', 'shoes', 'topic:fashion'), 'en', {
    kicker: 'Limited release', head: 'Runner 01 drops Friday', date: 'Friday 10:00 AM · online only', cta: 'Get notified', brand: 'Stride Lab', labels: { days: '3', unit: 'days to go', photo: 'shoes' },
  }),
  fb('fb4b-countdown-watch', 'b4Countdown', 'royal', 'cinzel-garamond', ['Watch launch countdown post', 'ঘড়ি লঞ্চ কাউন্টডাউন পোস্ট'], T('launch', 'countdown', 'accessories', 'topic:elegant'), 'en', {
    kicker: 'The Meridian collection', head: 'Time, reimagined', date: 'Unveiling 1 December, 7 PM', cta: 'Join the waitlist', brand: 'Halden Watch Co.', labels: { days: '7', unit: 'days left', photo: 'fashion' },
  }, 'fb-portrait'),
  ig('ig4b-steps-order', 'b4Steps', 'coral', 'poppins-dmsans', ['How to order post', 'অর্ডার করার নিয়ম পোস্ট'], T('how to', 'order', 'store'), 'en', {
    kicker: 'Easy as 1-2-3', head: 'How to order your custom print', items: ['Upload your photo|JPG or PNG, at least 2000 px', 'Pick a size and frame|Five sizes, three wood finishes', 'We print and ship|Ready to hang in 4 days'], brand: 'Framewell', web: 'framewell.example', labels: { photo: 'interior' },
  }),
  fb('fb4b-callouts-backpack', 'b4Callouts', 'slate', 'grotesk-plex', ['Product features callout post', 'প্রোডাক্ট ফিচার পোস্ট'], T('features', 'bags', 'travel'), 'en', {
    kicker: 'Built to carry', head: 'Every detail, on purpose', items: ['Recycled shell|Made from 24 plastic bottles', 'Laptop sleeve|Fits up to 16 inches', 'Hidden pocket|For passports and cards', 'Lifetime repairs|We fix it, free'], icons: ['lucide:recycle', 'lucide:laptop', 'lucide:lock', 'lucide:wrench'], brand: 'Northloop', cta: 'Shop now', labels: { photo: 'travel' },
  }),
];

const st = def('story');
const pin = def('pinterest-pin');
const sa = def('sale');
const bn = def('banner');
const fl = def('flyer');
const po = def('poster');
const cp = def('coupon');
const pl = def('price-list');

export const W4B_SHOP_MORE: Entry[] = [
  st('st4b-shop-earbuds', 'b4StoryShop', 'midnight', 'grotesk-plex', ['Product shop story', 'প্রোডাক্ট শপ স্টোরি'], T('story', 'product', 'tech'), 'en', {
    brand: 'Kodo Audio', kicker: 'Back in stock', head: 'Kodo Studio wireless headphones', sub: '40-hour battery, fold-flat design, three colours', price: '$149', old: '$189', cta: 'Tap to shop', labels: { photo: 'tech-01' },
  }, 'story'),
  st('st4b-shop-mug', 'b4StoryShop', 'paper', 'dmserif-dmsans', ['Handmade mug shop story', 'হাতে বানানো মগের স্টোরি'], T('story', 'handmade', 'coffee'), 'en', {
    brand: 'Mossy Mug Studio', kicker: 'Only 12 left', head: 'The Speckled Morning mug', sub: 'Holds 350 ml, dishwasher safe, made one at a time', price: '$32', cta: 'Swipe up to buy', labels: { photo: 'coffee-13' },
  }, 'story'),
  st('st4b-vote-colour', 'b4StoryVote', 'coral', 'fredoka-nunito', ['This or that vote story', 'এটা না ওটা ভোট স্টোরি'], T('story', 'poll', 'engagement'), 'en', {
    kicker: 'Help us decide', head: 'Which one should we restock?', items: ['Classic white|Tap A to vote', 'Midnight blue|Tap B to vote'], brand: 'Parcel & Pine', labels: { photo: 'fashion-01', photo2: 'fashion-02' },
  }, 'story'),
  st('st4b-quote-slow', 'b4PhotoQuote', 'paper', 'cormorant-vibes', ['Slow living quote story', 'স্লো লিভিং উক্তি স্টোরি'], ['topic:lifestyle', 'quote', 'home', 'slow living'], 'en', {
    kicker: 'Sunday note', quote: 'Buy less, choose well, keep it longer.', author: 'Brightnest Home', handle: '@brightnest.example', labels: { photo: 'interior-03' },
  }, 'story'),
  pin('pin4b-list-desk', 'b4PinList', 'slate', 'jakarta-jakarta', ['Desk setup ideas pin', 'ডেস্ক সেটআপ আইডিয়া পিন'], T('pinterest', 'workspace', 'ideas', 'topic:lifestyle'), 'en', {
    kicker: 'Work from home', head: '3 upgrades for a calmer desk', items: ['A warm lamp beats harsh overhead light', 'One plant per screen, minimum', "Keep only today's notebook on the desk"], web: 'parcelandpine.example', labels: { photo1: 'workspace-04', photo2: 'plants', photo3: 'workspace-06' },
  }, 'pinterest'),
  sa('sa4b-echo-weekend', 'b4SaleEcho', 'sunshine', 'anton-roboto', ['Weekend sale echo post', 'উইকেন্ড সেল পোস্ট'], T('sale', 'discount', 'topic:bold'), 'en', {
    brand: 'Parcel & Pine', off: '40% OFF', kicker: 'Weekend only', head: 'Everything in the home shop', date: 'Saturday and Sunday · while stocks last', cta: 'Shop the sale',
  }),
  sa('sa4b-tag-midseason', 'b4SaleTag', 'blush', 'dmserif-dmsans', ['Hanging price tag sale post', 'প্রাইস ট্যাগ সেল পোস্ট'], T('sale', 'fashion', 'topic:fashion'), 'en', {
    brand: 'Linen Lane', kicker: 'Mid-season', off: '30%', sub: 'off dresses', head: 'Lighter layers, lighter prices', date: 'Ends Sunday', cta: 'Shop dresses',
  }, 'fb-portrait'),
  sa('sa4b-receipt-cyber', 'b4SaleReceipt', 'royal', 'grotesk-plex', ['Receipt style sale post', 'রিসিট স্টাইল সেল পোস্ট'], T('sale', 'cyber monday', 'tech'), 'en', {
    brand: 'Kodemart', head: 'Cyber Monday cart', items: ['Wireless earbuds|$119|$79', 'Phone stand|$25|$15', 'USB-C hub|$59|$39', 'Laptop sleeve|$45|$29'], off: '$86', date: 'Monday only · code CYBER', labels: { total: 'You save' },
  }),
  sa('sa4b-sun-summer', 'b4SaleSun', 'coral', 'alfa-worksans', ['Summer sale story', 'সামার সেল স্টোরি'], T('sale', 'summer', 'seasonal'), 'en', {
    brand: 'Tidy Crate', kicker: 'Summer sale', off: 'UP TO 50%', head: 'Sun-ready picks for the whole family', date: '1–15 July', cta: 'Shop summer',
  }, 'story'),
  bn('bn4b-photo-headphones', 'b4BannerPhoto', 'sky', 'jakarta-jakarta', ['Product photo web banner', 'প্রোডাক্ট ওয়েব ব্যানার'], T('banner', 'tech', 'web'), 'en', {
    brand: 'Kodo Audio', kicker: 'New season', head: 'Sound that travels light', sub: 'Free shipping on all headphones', cta: 'Shop now', off: '20%', labels: { photo: 'tech-02', badge: 'Save' },
  }, 'web-banner'),
  bn('bn4b-trio-home', 'b4BannerTrio', 'ivory', 'dmserif-dmsans', ['Three product web banner', 'তিন প্রোডাক্টের ব্যানার'], T('banner', 'home', 'web'), 'en', {
    kicker: 'Autumn edit', head: 'Cosy corners start here', off: 'From $29', cta: 'Shop the edit', items: ['Linen lamp|$79', 'Wool throw|$65', 'Oak tray|$29'], labels: { photo: 'interior' },
  }, 'web-banner'),
  bn('bn4b-bold-cyber', 'b4BannerBold', 'lime', 'bebas-inter', ['Bold sale cover banner', 'বোল্ড সেল ব্যানার'], T('banner', 'sale', 'topic:bold'), 'en', {
    kicker: 'Cyber week', off: '−60%', head: 'The biggest drop of the year', sub: 'Gadgets, cables and cases', cta: 'Shop deals', brand: 'Kodemart', web: 'kodemart.example',
  }, 'fb-cover'),
  fl('fl4b-opening-store', 'b4FlyerOpening', 'terracotta', 'dmserif-dmsans', ['Store grand opening flyer', 'দোকান উদ্বোধনের ফ্লায়ার'], T('flyer', 'grand opening', 'store'), 'en', {
    kicker: 'Grand opening', head: 'Parcel & Pine opens on Elm Street', sub: 'Homeware, gifts and coffee under one roof. Come say hello.', items: ['Free tote for the first 100 guests', 'Live pottery demo at noon', '15% off all weekend', "Kids' craft corner"], icons: ['lucide:shopping-bag', 'lucide:palette', 'lucide:tag', 'lucide:baby'], date: 'Saturday 14 June', time: '9 AM – 6 PM', place: '42 Elm Street', labels: { day: '14', month: 'June', week: 'Saturday', photo: 'interior-10' },
  }, 'a4'),
  po('po4b-swiss-drop', 'b4PosterSwiss', 'mono', 'grotesk-plex', ['Swiss style product drop poster', 'সুইস স্টাইল পোস্টার'], T('poster', 'launch', 'topic:minimal'), 'en', {
    kicker: 'Collection 04', head: 'Objects for everyday rituals', sub: 'Twelve pieces in stoneware, oak and brass. Made in small runs and numbered by hand. Preview evening with the makers.', date: 'Thursday 9 October', time: '6 – 9 PM', place: 'Parcel & Pine, 42 Elm Street', brand: 'Parcel & Pine', labels: { word: 'No.04', photo: 'coffee-02' },
  }, 'a3'),
  cp('cp4b-ticket-welcome', 'b4CouponTicket', 'coral', 'poppins-dmsans', ['Welcome discount coupon', 'স্বাগত ডিসকাউন্ট কুপন'], T('coupon', 'discount', 'welcome'), 'en', {
    brand: 'Parcel & Pine', off: '15% OFF', head: 'Your first order, on us', date: 'Valid for 30 days · one use per customer', cta: 'HELLO15',
  }, 'envelope-dl'),
  cp('cp4b-cut-coffee', 'b4CouponCut', 'paper', 'alfa-worksans', ['Cut-out coffee coupon', 'কফি কুপন'], T('coupon', 'coffee', 'topic:food'), 'en', {
    brand: 'Crumb Club Café', off: '2 for 1', kicker: 'Any size latte', head: 'Bring a friend, we pour the second cup', date: 'Mon–Thu before 11 AM · not valid with other offers', cta: 'CODE 2FOR1',
  }, 'postcard'),
  pl('pl4b-leaders-print', 'b4PriceLeaders', 'ivory', 'cormorant-vibes', ['Print shop price list', 'প্রিন্ট শপের প্রাইস লিস্ট'], T('price list', 'printing', 'services'), 'en', {
    brand: 'Framewell', head: 'Framing & print prices', sub: 'Museum glass and acid-free mounts as standard.', items: ['# Prints', 'A4 giclée print|$18', 'A3 giclée print|$28', 'A2 giclée print|$45', '# Frames', 'Oak, A4|$39', 'Oak, A3|$59', 'Black ash, A2|$85|Includes hanging kit', '# Extras', 'Custom mount|$12', 'Gift wrap|$5'], phone: '+1 555 0142', web: 'framewell.example', labels: { photo: 'interior-08' },
  }, 'a4'),
];
