/** W5-C animated posts: beauty (16) + fashion (16). Fictional brands and prices. */
import type { Entry } from '../catalog.ts';
import { ap } from './w5c-tags.ts';

const BEAUTY = ['beauty', 'cosmetics', 'skincare', 'makeup', 'self care'];
const FASH = ['fashion', 'clothing', 'style', 'outfit', 'apparel'];

export const W5C_STYLE: Entry[] = [
  /* ---------- serum ---------- */
  ap('ap5c-serum-vitc', 'p5Serum', 'paper', 'playfair-lato', 'Vitamin C Serum Launch Animated Post', 'beauty', [...BEAUTY, 'serum', 'product launch', 'vitamin c', 'glow'], {
    kicker: 'New from Velour', head: 'Morning glow in three drops', sub: 'Vitamin C serum for brighter, even skin.', price: '$34', cta: 'Shop now', brand: 'Velour', labels: { lab: 'vitamin c serum' }, handle: 'velour.example' }),
  ap('ap5c-serum-night', 'p5Serum', 'royal', 'cormorant-vibes', 'Night Repair Oil Animated Post', 'beauty', [...BEAUTY, 'face oil', 'night routine', 'luxury skincare', 'dropper'], {
    kicker: 'After dark', head: 'Wake up to softer skin', sub: 'Our night repair oil works while you sleep.', price: '$48', cta: 'Discover', brand: 'Noctis', labels: { lab: 'night repair oil', glass: '#3b1d5c', hf: 'garIt' }, handle: '@noctis.skin' }, 'ig-portrait'),
  ap('ap5c-serum-hair', 'p5Serum', 'terracotta', 'dmserif-dmsans', 'Hair Growth Oil Animated Post', 'beauty', [...BEAUTY, 'hair oil', 'hair care', 'natural', 'dropper'], {
    kicker: 'Hair care', head: 'Rosemary oil for stronger roots', sub: 'Cold pressed. Vegan. No added fragrance.', price: '$22', cta: 'Try it', brand: 'Root & Co', labels: { lab: 'scalp oil', glass: '#7c3f1a', hf: 'dmIt' }, handle: 'rootandco.example' }),
  ap('ap5c-serum-sale', 'p5Serum', 'blush', 'playfair-lato', 'Serum Bundle Offer Animated Post', ['beauty', 'ecommerce'], [...BEAUTY, 'bundle', 'offer', 'gift set', 'serum'], {
    kicker: 'Bundle week', head: 'Buy two serums, get the third free', price: '3 for $68', cta: 'Build your set', brand: 'Petal Lab', labels: { lab: 'hydra serum', glass: '#c45a7a' }, handle: 'petallab.example' }, 'fb-post'),

  /* ---------- swatch ---------- */
  ap('ap5c-swatch-lips', 'p5Swatch', 'paper', 'dmserif-dmsans', 'New Lipstick Shades Swatch Animated Post', 'beauty', [...BEAUTY, 'lipstick', 'swatches', 'new shades', 'makeup launch'], {
    kicker: 'Velvet Matte collection', head: 'Five new shades, zero smudges', items: ['Cherry Ink|VM-01', 'Clay Rose|VM-02', 'Berry Kiss|VM-03', 'Night Plum|VM-04', 'Peach Silk|VM-05'], handle: 'velour.example' }),
  ap('ap5c-swatch-nails', 'p5Swatch', 'lavender', 'playfair-lato', 'Nail Polish Colours Swatch Animated Post', 'beauty', [...BEAUTY, 'nail polish', 'nails', 'colours', 'manicure'], {
    kicker: 'Spring nails', head: 'Pick your spring shade', items: ['Lilac Haze|N-21', 'Mint Pop|N-22', 'Butter|N-23', 'Sky Day|N-24', 'Petal|N-25'], labels: { shades: '#b9a3e3,#8fd3b6,#f3d77a,#8bbcef,#f2a7bd', hf: 'playIt' }, handle: '@glossbar.studio' }, 'ig-portrait'),
  ap('ap5c-swatch-found', 'p5Swatch', 'stone', 'grotesk-plex', 'Foundation Shade Range Animated Post', 'beauty', [...BEAUTY, 'foundation', 'shade range', 'inclusive beauty', 'complexion'], {
    kicker: 'Skin Tint 2.0', head: 'A shade for every skin', items: ['Porcelain|110', 'Sand|220', 'Honey|330', 'Caramel|440', 'Espresso|550'], labels: { shades: '#f1d3bd,#ddb08c,#c08a5c,#94603b,#5a3720', hf: 'grotesk' }, handle: 'nuvelle.example' }),
  ap('ap5c-swatch-eyes', 'p5Swatch', 'midnight', 'dmserif-dmsans', 'Eyeshadow Palette Swatch Animated Post', 'beauty', [...BEAUTY, 'eyeshadow', 'palette', 'makeup', 'shimmer'], {
    kicker: 'Dusk palette', head: 'Shimmer from day to night', items: ['Gold Leaf|D1', 'Copper|D2', 'Smoke|D3', 'Teal Night|D4', 'Wine|D5'], labels: { shades: '#d4a64a,#b8643a,#6b6b7a,#1f6f78,#7a2840' }, handle: '@dusk.cosmetics' }, 'fb-post'),

  /* ---------- routine ---------- */
  ap('ap5c-routine-skin', 'p5Routine', 'blush', 'playfair-lato', 'AM PM Skincare Routine Animated Post', 'beauty', [...BEAUTY, 'skincare routine', 'am pm routine', 'steps', 'tips'], {
    kicker: 'Save this', head: 'Simple skincare, morning and night', items: ['Gentle cleanser', 'Vitamin C serum', 'Moisturiser', 'Sunscreen SPF 30+'], labels: { pm: 'Oil cleanser|Water cleanser|Treatment serum|Night cream' }, handle: '@glowguide' }),
  ap('ap5c-routine-hair', 'p5Routine', 'terracotta', 'dmserif-dmsans', 'Curly Hair Routine Animated Post', 'beauty', [...BEAUTY, 'curly hair', 'hair routine', 'wash day', 'tips'], {
    kicker: 'Wash day guide', head: 'Curls that last until Friday', items: ['Sulfate-free wash', 'Deep condition', 'Leave-in cream', 'Diffuse on low'], labels: { pm: 'Pineapple your hair|Silk pillowcase|Refresh spray AM', hf: 'dmIt' }, handle: '@curlclub' }, 'ig-portrait'),
  ap('ap5c-routine-men', 'p5Routine', 'slate', 'grotesk-plex', 'Mens Grooming Routine Animated Post', 'beauty', [...BEAUTY, 'mens grooming', 'skincare for men', 'routine', 'beard care'], {
    kicker: 'Grooming 101', head: 'Five minutes, twice a day', items: ['Face wash', 'Beard oil', 'Light moisturiser', 'SPF'], labels: { pm: 'Face wash|Shave or trim|Night balm', hf: 'grotesk' }, handle: 'ridgeline.example' }),
  ap('ap5c-routine-teen', 'p5Routine', 'mint', 'fredoka-nunito', 'Teen Skincare Basics Animated Post', ['beauty', 'kids'], [...BEAUTY, 'teen skincare', 'basics', 'acne care', 'routine'], {
    kicker: 'Teen basics', head: 'Keep it simple, keep it kind', items: ['Mild cleanser', 'Oil-free moisturiser', 'Sunscreen'], labels: { pm: 'Mild cleanser|Spot gel|Moisturiser', hf: 'fredoka' }, handle: '@clearday.club' }, 'fb-post'),

  /* ---------- glow ---------- */
  ap('ap5c-glow-kit', 'p5Glow', 'blush', 'playfair-lato', 'Glow Kit Arch Photo Animated Post', 'beauty', [...BEAUTY, 'glow kit', 'gift set', 'arch photo', 'luxury'], {
    kicker: 'Limited edition', head: 'The Glow Kit', sub: 'Serum, mist and balm in a keepsake box.', price: '$59', old: '$78', cta: 'Shop the kit', handle: 'petallab.example' }),
  ap('ap5c-glow-spa', 'p5Glow', 'ivory', 'cormorant-vibes', 'Spa Facial Booking Animated Post', ['beauty', 'health'], [...BEAUTY, 'spa', 'facial', 'booking', 'relaxation'], {
    kicker: 'Lumen Spa', head: 'Sixty minutes of pure calm', sub: 'Signature facial with a hand and scalp massage.', price: '$85', cta: 'Book now', labels: { hf: 'garIt', photo: 'flowers' }, handle: '+1 555 0144' }, 'ig-portrait'),
  ap('ap5c-glow-salon', 'p5Glow', 'lavender', 'dmserif-dmsans', 'Salon Opening Offer Animated Post', ['beauty', 'business'], [...BEAUTY, 'salon', 'grand opening', 'hair salon', 'offer'], {
    kicker: 'Now open', head: 'Hello, new salon!', sub: 'Cuts, colour and brows on Maple Street.', price: '20% off', cta: 'Book a chair', labels: { hf: 'dmIt' }, handle: 'Studio Mae' }),
  ap('ap5c-glow-perfume', 'p5Glow', 'midnight', 'cinzel-garamond', 'Perfume Launch Arch Animated Post', 'beauty', [...BEAUTY, 'perfume', 'fragrance', 'launch', 'luxury'], {
    kicker: 'Eau de parfum', head: 'Midnight Fig', sub: 'Warm fig, cedar and a hint of vanilla.', price: '$92', cta: 'Discover', labels: { hf: 'cinzel', photo: 'flowers' }, handle: 'maisonova.example' }, 'fb-post'),

  /* ---------- rail ---------- */
  ap('ap5c-rail-arrivals', 'p5Rail', 'paper', 'playfair-lato', 'New Arrivals Clothes Rail Animated Post', 'fashion', [...FASH, 'new arrivals', 'boutique', 'clothes rail', 'new collection'], {
    kicker: 'Autumn drop', head: 'New arrivals are in', cta: 'Shop new', handle: 'lune.example' }),
  ap('ap5c-rail-thrift', 'p5Rail', 'terracotta', 'dmserif-dmsans', 'Thrift Store Sale Rail Animated Post', ['fashion', 'ecommerce'], [...FASH, 'thrift', 'second hand', 'vintage clothes', 'sustainable fashion'], {
    kicker: 'Saturday 10-4', head: 'Thrift rail: everything $5', cta: 'Find us', labels: { kinds: 'shirt,dress,coat,tee', tints: '#c86b3c,#7a8f5a,#d9a441,#5c6f8f', hf: 'dm' } }, 'ig-portrait'),
  ap('ap5c-rail-kids', 'p5Rail', 'sky', 'fredoka-nunito', 'Kids Clothing Collection Rail Animated Post', ['fashion', 'kids'], [...FASH, 'kids clothes', 'childrenswear', 'back to school', 'collection'], {
    kicker: 'Little wardrobe', head: 'Play-proof clothes for busy kids', cta: 'Shop kids', labels: { kinds: 'tee,skirt,shirt,dress', tints: '#f4a261,#e76f51,#2a9d8f,#e9c46a', hf: 'fredoka' } }),
  ap('ap5c-rail-swap', 'p5Rail', 'mint', 'grotesk-plex', 'Clothing Swap Event Rail Animated Post', ['fashion', 'nonprofit'], [...FASH, 'clothing swap', 'community event', 'sustainable fashion', 'swap shop'], {
    kicker: 'Community swap', head: 'Bring 5 pieces, take 5 home', cta: 'Sign up', labels: { kinds: 'coat,tee,skirt,shirt', hf: 'grotesk' } }, 'fb-post'),

  /* ---------- cover ---------- */
  ap('ap5c-cover-autumn', 'p5Cover', 'mono', 'playfair-lato', 'Fashion Magazine Cover Animated Post', 'fashion', [...FASH, 'magazine cover', 'editorial', 'lookbook', 'autumn'], {
    brand: 'MODE', head: 'The quiet luxury issue', items: ['30 looks for cooler days', 'Inside a slow fashion studio', 'Knitwear, reconsidered'], price: 'Issue 07' }),
  ap('ap5c-cover-street', 'p5Cover', 'crimson', 'bebas-inter', 'Streetwear Zine Cover Animated Post', 'fashion', [...FASH, 'streetwear', 'zine', 'magazine cover', 'urban'], {
    brand: 'KERB', head: 'Street style, city by city', items: ['Sneaker drops of the month', 'Thrift hunting in Riverton', 'The cap is back'], labels: { mf: 'anton', hf: 'bebas', issue: 'Vol. 3  |  Free zine', photo: 'shoes' } }, 'ig-portrait'),
  ap('ap5c-cover-bridal', 'p5Cover', 'ivory', 'cormorant-vibes', 'Bridal Style Cover Animated Post', ['fashion', 'love'], [...FASH, 'bridal', 'wedding dress', 'magazine cover', 'elegant'], {
    brand: 'Veil', head: 'Gowns for every kind of love story', items: ['Real brides, real budgets', 'Twelve dreamy veils', 'Shoes you can dance in'], labels: { mf: 'garIt', hf: 'garIt', issue: 'The Bridal Edit  |  Spring', photo: 'wedding' } }),
  ap('ap5c-cover-men', 'p5Cover', 'slate', 'dmserif-dmsans', 'Menswear Journal Cover Animated Post', 'fashion', [...FASH, 'menswear', 'magazine cover', 'tailoring', 'style guide'], {
    brand: 'TAILOR', head: 'One jacket, five ways', items: ['Fit guide for every height', 'The new office casual', 'Care tips that save money'], labels: { mf: 'cinzel', hf: 'dmIt', issue: 'No. 12  |  Menswear' } }, 'fb-post'),

  /* ---------- tag ---------- */
  ap('ap5c-tag-season', 'p5Tag', 'paper', 'playfair-lato', 'New Season Hang Tag Animated Post', ['fashion', 'ecommerce'], [...FASH, 'hang tag', 'new season', 'boutique', 'sizes'], {
    kicker: 'Lune boutique', head: 'Autumn Edit', off: 'Now in store', handle: 'lune.example' }),
  ap('ap5c-tag-sale', 'p5Tag', 'crimson', 'anton-roboto', 'End of Season Tag Sale Animated Post', ['fashion', 'ecommerce'], [...FASH, 'sale', 'hang tag', 'end of season', 'discount'], {
    kicker: 'End of season', head: 'Up to 50% off', off: 'This weekend only', labels: { hf: 'anton', tag: '#fff4e6' }, handle: 'thread.example' }, 'ig-portrait'),
  ap('ap5c-tag-denim', 'p5Tag', 'ocean', 'oswald-sourcesans', 'Denim Fit Guide Tag Animated Post', 'fashion', [...FASH, 'denim', 'jeans', 'fit guide', 'sizes'], {
    kicker: 'Indigo & Co', head: 'Find your fit', off: 'Slim | Straight | Relaxed', labels: { hf: 'oswald', sizes: '26,28,30,32,34' }, handle: 'indigoco.example' }),
  ap('ap5c-tag-handmade', 'p5Tag', 'forest', 'cormorant-vibes', 'Handmade Knitwear Tag Animated Post', ['fashion', 'business'], [...FASH, 'handmade', 'knitwear', 'small business', 'hang tag'], {
    kicker: 'Made by hand', head: 'Wool & Wren', off: 'Small batch knitwear', labels: { hf: 'vibes', tag: '#f6efe2', sizes: 'S,M,L' }, handle: '@woolandwren' }, 'fb-post'),

  /* ---------- grid ---------- */
  ap('ap5c-grid-lookbook', 'p5Grid', 'paper', 'playfair-lato', 'Lookbook Photo Grid Animated Post', 'fashion', [...FASH, 'lookbook', 'photo grid', 'collection', 'editorial'], {
    kicker: 'Lookbook 07', head: 'Soft layers', sub: 'Twelve pieces made to mix, in five quiet colours.', handle: 'lune.example' }),
  ap('ap5c-grid-shoes', 'p5Grid', 'mono', 'bebas-inter', 'Sneaker Drop Photo Grid Animated Post', ['fashion', 'ecommerce'], [...FASH, 'sneakers', 'shoes', 'drop', 'photo grid'], {
    kicker: 'Drop 04', head: 'Run the city', sub: 'Three new colourways land Friday at 10 AM.', labels: { photos: 'footwear,shoes,fashion', hf: 'bebas' }, handle: 'stride.example' }, 'ig-portrait'),
  ap('ap5c-grid-capsule', 'p5Grid', 'stone', 'dmserif-dmsans', 'Capsule Wardrobe Grid Animated Post', 'fashion', [...FASH, 'capsule wardrobe', 'minimal style', 'photo grid', 'outfit ideas'], {
    kicker: 'Capsule guide', head: '10 pieces, 30 outfits', sub: 'Our stylists show how a small wardrobe goes far.', labels: { hf: 'dm' }, handle: '@thecapsuleclub' }),
];
