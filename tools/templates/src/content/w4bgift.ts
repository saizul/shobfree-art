/** W4-B gift cards (postcard) and gift tags (2 x 3.5 in), English. Brands, codes and sites are fictional. */
import type { Entry } from '../catalog.ts';
import { def } from './def.ts';

const gc = def('gift-card');
const G = (topic: string, ...t: string[]) => [`topic:${topic}`, 'gift card', 'gift', ...t];

export const W4B_GIFT: Entry[] = [
  // gift cards (postcard)
  gc('gc4b-wrap-store', 'b4GiftWrap', 'paper', 'dmserif-dmsans', ['Store gift card', 'স্টোর গিফট কার্ড'], G('ecommerce', 'store'), 'en', {
    brand: 'Parcel & Pine', kicker: 'Gift card', price: '$50', head: 'For something lovely, picked by you', web: 'parcelandpine.example', labels: { code: '0421 7730' },
  }, 'postcard'),
  gc('gc4b-wrap-spa', 'b4GiftWrap', 'blush', 'cormorant-vibes', ['Spa gift card', 'স্পা গিফট কার্ড'], G('beauty', 'spa', 'salon'), 'en', {
    brand: 'Rose & Mirror Studio', kicker: 'A gift of calm', price: '$100', head: 'Redeemable on any treatment', web: 'roseandmirror.example', labels: { code: 'RM 2207' },
  }, 'postcard'),
  gc('gc4b-wrap-cafe', 'b4GiftWrap', 'terracotta', 'alfa-worksans', ['Café gift card', 'ক্যাফে গিফট কার্ড'], G('food', 'cafe', 'coffee'), 'en', {
    brand: 'Crumb Club Café', kicker: 'Coffee is on me', price: '$25', head: 'Good for ten flat whites, or one big brunch', web: 'crumbclub.example', labels: { code: 'CC 3319' },
  }, 'postcard'),
  gc('gc4b-wrap-holiday', 'b4GiftWrap', 'emerald', 'cinzel-garamond', ['Holiday gift card', 'হলিডে গিফট কার্ড'], G('celebration', 'holiday', 'season'), 'en', {
    brand: 'Atelier Juno', kicker: 'Season\'s gifting', price: '$150', head: 'Wrapped with care, chosen by you', web: 'atelierjuno.example', labels: { code: 'AJ 1225' },
  }, 'postcard'),
  gc('gc4b-wrap-books', 'b4GiftWrap', 'sky', 'playfair-lato', ['Bookshop gift card', 'বইয়ের দোকানের গিফট কার্ড'], G('education', 'books', 'bookshop'), 'en', {
    brand: 'Margin Notes Books', kicker: 'Book token', price: '$30', head: 'Your next favourite book is waiting', web: 'marginnotes.example', labels: { code: 'MN 0815' },
  }, 'postcard'),
  gc('gc4b-wrap-gym', 'b4GiftWrap', 'lime', 'anton-roboto', ['Gym gift card', 'জিম গিফট কার্ড'], G('fitness', 'gym'), 'en', {
    brand: 'Iron Harbor Gym', kicker: 'Gift membership', price: '1 MONTH', head: 'Unlimited classes and gym floor', web: 'ironharbor.example', labels: { code: 'IH 3001' },
  }, 'postcard'),
  gc('gc4b-photo-flowers', 'b4GiftPhoto', 'blush', 'tiro-cormorant', ['Florist gift card', 'ফুলের দোকানের গিফট কার্ড'], G('love', 'flowers', 'florist'), 'en', {
    brand: 'Petal Post', head: 'With love', price: '$40', note: 'Redeem online or in store. Valid 12 months.', labels: { photo: 'flowers-06' },
  }, 'postcard'),
  gc('gc4b-photo-dinner', 'b4GiftPhoto', 'forest', 'cormorant-vibes', ['Restaurant gift card', 'রেস্টুরেন্ট গিফট কার্ড'], G('food', 'restaurant', 'dinner'), 'en', {
    brand: 'Saffron Table', head: 'Dinner for two', price: '$120', note: 'Valid Thursday to Sunday. Book ahead.', labels: { photo: 'food-01' },
  }, 'postcard'),
  gc('gc4b-photo-travel', 'b4GiftPhoto', 'ocean', 'cormorant-vibes', ['Travel gift voucher', 'ট্রাভেল গিফট ভাউচার'], G('travel', 'voucher', 'holiday'), 'en', {
    brand: 'Wayfarer Trips', head: 'Go somewhere', price: '$250', note: 'Use towards any trip. Valid two years.', labels: { photo: 'beach-07' },
  }, 'postcard'),
  gc('gc4b-photo-coffee', 'b4GiftPhoto', 'terracotta', 'tiro-cormorant', ['Coffee shop gift card', 'কফি শপ গিফট কার্ড'], G('food', 'coffee'), 'en', {
    brand: 'Crumb Club Café', head: 'Thank you', price: '$15', note: 'Any drink, any café, any day.', labels: { photo: 'coffee-06' },
  }, 'postcard'),
  gc('gc4b-photo-plants', 'b4GiftPhoto', 'mint', 'tiro-cormorant', ['Plant shop gift card', 'গাছের দোকানের গিফট কার্ড'], G('nature', 'plants', 'home'), 'en', {
    brand: 'Leaf & Loft', head: 'Grow something', price: '$35', note: 'For plants, pots and good advice.', labels: { photo: 'plants-02' },
  }, 'postcard'),
  gc('gc4b-photo-beauty', 'b4GiftPhoto', 'lavender', 'cormorant-vibes', ['Beauty gift card', 'বিউটি গিফট কার্ড'], G('beauty', 'makeup'), 'en', {
    brand: 'Velour Lab', head: 'Treat yourself', price: '$60', note: 'Valid on everything except gift sets.', labels: { photo: 'beauty-08' },
  }, 'postcard'),
  // gift tags (2 x 3.5 in)
  gc('gc4b-tag-dots', 'b4GiftTag', 'candy', 'fredoka-nunito', ['Polka dot gift tag', 'পোলকা ডট গিফট ট্যাগ'], G('celebration', 'tag', 'birthday'), 'en', {
    head: 'Happy birthday', labels: { motif: 'dots' },
  }, 'gift-tag'),
  gc('gc4b-tag-stars', 'b4GiftTag', 'royal', 'cinzel-garamond', ['Star gift tag', 'স্টার গিফট ট্যাগ'], G('celebration', 'tag', 'holiday'), 'en', {
    head: 'Merry & bright', labels: { motif: 'stars' },
  }, 'gift-tag'),
  gc('gc4b-tag-hearts', 'b4GiftTag', 'blush', 'tiro-cormorant', ['Heart gift tag', 'হার্ট গিফট ট্যাগ'], G('love', 'tag', 'valentine'), 'en', {
    head: 'With love', labels: { motif: 'hearts' },
  }, 'gift-tag'),
  gc('gc4b-tag-leaves', 'b4GiftTag', 'mint', 'cormorant-vibes', ['Leaf gift tag', 'পাতার গিফট ট্যাগ'], G('nature', 'tag', 'thank you'), 'en', {
    head: 'Thank you', labels: { motif: 'leaves' },
  }, 'gift-tag'),
  gc('gc4b-tag-stripes', 'b4GiftTag', 'sky', 'fredoka-nunito', ['Striped gift tag', 'স্ট্রাইপ গিফট ট্যাগ'], G('kids', 'tag', 'baby'), 'en', {
    head: 'Hello, little one', labels: { motif: 'stripes', role: 'head' },
  }, 'gift-tag'),
  gc('gc4b-tag-congrats', 'b4GiftTag', 'sunshine', 'fredoka-nunito', ['Congratulations gift tag', 'অভিনন্দন গিফট ট্যাগ'], G('celebration', 'tag', 'congratulations'), 'en', {
    head: 'You did it!', labels: { motif: 'stars', role: 'head' },
  }, 'gift-tag'),
  gc('gc4b-tag-home', 'b4GiftTag', 'terracotta', 'dmserif-dmsans', ['New home gift tag', 'নতুন বাসার গিফট ট্যাগ'], G('real-estate', 'tag', 'housewarming'), 'en', {
    head: 'Home sweet home', labels: { motif: 'dots', role: 'head' },
  }, 'gift-tag'),
  gc('gc4b-label-handmade', 'b4GiftLabel', 'terracotta', 'dmserif-dmsans', ['Handmade gift label', 'হাতে বানানো গিফট লেবেল'], G('ecommerce', 'tag', 'handmade'), 'en', {
    kicker: 'Made with', head: 'Love', sub: 'and a little glitter', brand: 'Mossy Mug Studio', labels: { motif: 'stripes' },
  }, 'gift-tag'),
  gc('gc4b-label-thanks', 'b4GiftLabel', 'forest', 'grotesk-plex', ['Thank you order tag', 'থ্যাংক ইউ অর্ডার ট্যাগ'], G('ecommerce', 'tag', 'thank you', 'packaging'), 'en', {
    kicker: 'Your order', head: 'Thank you!', sub: 'Tag us when it arrives', brand: 'Parcel & Pine', labels: { motif: 'dots' },
  }, 'gift-tag'),
  gc('gc4b-label-bakery', 'b4GiftLabel', 'coral', 'alfa-worksans', ['Bakery gift tag', 'বেকারি গিফট ট্যাগ'], G('food', 'tag', 'bakery'), 'en', {
    kicker: 'Fresh from', head: 'Our oven', sub: 'Best eaten today', brand: 'Crumb Club', labels: { motif: 'stripes' },
  }, 'gift-tag'),
  gc('gc4b-label-sale', 'b4GiftLabel', 'mono', 'bebas-inter', ['Price gift tag', 'প্রাইস গিফট ট্যাগ'], G('fashion', 'tag', 'price tag'), 'en', {
    kicker: 'Special price', head: '$29', sub: 'Linen scarf, oat', brand: 'Linen Lane', labels: { motif: 'dots' },
  }, 'gift-tag'),
  gc('gc4b-label-wedding', 'b4GiftLabel', 'ivory', 'cinzel-garamond', ['Wedding favour tag', 'বিয়ের ফেভার ট্যাগ'], G('love', 'tag', 'wedding', 'topic:elegant'), 'en', {
    kicker: 'Thank you for celebrating', head: 'Ana & Leo', sub: '14 · 06 · 2027', labels: { motif: 'stripes' },
  }, 'gift-tag'),
  gc('gc4b-label-spa', 'b4GiftLabel', 'lavender', 'cormorant-vibes', ['Spa gift tag', 'স্পা গিফট ট্যাগ'], G('beauty', 'tag', 'spa'), 'en', {
    kicker: 'Time for', head: 'You', sub: 'Unwind, breathe, repeat', brand: 'Still Water Spa', labels: { motif: 'dots' },
  }, 'gift-tag'),
];
