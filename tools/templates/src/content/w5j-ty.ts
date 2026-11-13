/** W5-J thank-you cards (postcard 6×4 + 5×7). Fictional names, shops and sites. */
import type { Entry } from '../catalog.ts';
import { mk, F_TY } from './w5j-tags.ts';

const ty = mk('thank-you-card', F_TY, 'postcard', ['thank you note', 'greeting card']);
const P = 'invitation-5x7';

export const W5J_TY: Entry[] = [
  // ---- 1. script + sprays
  ty('ty5j-script-sage', 'j5TyScript', 'ivory', 'cormorant-vibes', 'Sage Sprig Thank You Card', ['love', 'elegant'], ['wedding thank you', 'botanical', 'greenery', 'classic'], {
    kicker: 'With heartfelt gratitude', head: 'Thank you', sub: 'Your kindness made our day unforgettable. We are so grateful you were there.', name: 'Ava & Daniel' }),
  ty('ty5j-script-blush', 'j5TyScript', 'blush', 'cormorant-vibes', 'Blush Garden Thank You Note', ['love', 'celebration'], ['bridal shower thank you', 'floral', 'romantic', 'pink'], {
    kicker: 'From the bottom of our hearts', head: 'Thank you', sub: 'For the lovely gift, the warm wishes and all the laughter at the shower.', name: 'Love, Priya', labels: { tint: '1' } }, P),
  ty('ty5j-script-forest', 'j5TyScript', 'forest', 'cinzel-garamond', 'Evergreen Gold Thank You Card', ['elegant', 'nature'], ['dark green', 'luxury', 'formal thank you', 'gala'], {
    kicker: 'With sincere thanks', head: 'Thank you', sub: 'Your generosity helped us reach every family on our list this winter.', name: 'The Harbor Food Bank' }),
  ty('ty5j-script-lavender', 'j5TyScript', 'lavender', 'playfair-lato', 'Lavender Bloom Thank You', ['celebration', 'lifestyle'], ['birthday thank you', 'pastel', 'soft', 'feminine'], {
    kicker: 'Thank you for celebrating with me', head: 'Thank you', sub: 'Turning thirty felt wonderful with all of you around the table.', name: 'xo, Mira', labels: { sf: 'parisienne' } }, P),
  ty('ty5j-script-paper', 'j5TyScript', 'paper', 'dmserif-dmsans', 'Kraft Leaves Thank You Card', ['lifestyle', 'nature'], ['rustic', 'neutral', 'housewarming thank you', 'cream'], {
    kicker: 'Thank you for the housewarming gift', head: 'Thanks a bunch', sub: 'The olive tree already has the best spot by our kitchen window.', name: 'June & Felix', labels: { sf: 'sacramento' } }),
  ty('ty5j-script-mint', 'j5TyScript', 'mint', 'jakarta-jakarta', 'Mint Leaf Thank You Note', ['health', 'nature'], ['nurse thank you', 'caregiver', 'fresh', 'green'], {
    kicker: 'To the whole ward 4 team', head: 'Thank you', sub: 'Your care, patience and good humour got us through a long week.', name: 'The Okafor family', labels: { sf: 'allura' } }, P),
  // ---- 2. letterpress stamp
  ty('ty5j-stamp-coral', 'j5TyStamp', 'coral', 'anton-roboto', 'Bold Coral Thank You Card', ['bold', 'celebration'], ['bold type', 'modern', 'party thank you', 'orange'], {
    sub: 'Thanks for coming out to celebrate. The dance floor was never empty!', name: 'Sam & the crew', labels: { lines: 'THANK|YOU|SO MUCH', seal: 'You rock' } }),
  ty('ty5j-stamp-mono', 'j5TyStamp', 'mono', 'grotesk-plex', 'Black and White Thank You', ['minimal', 'business'], ['monochrome', 'typographic', 'client thank you', 'studio'], {
    sub: 'It was a pleasure working with you on the new identity. Here is to the next project.', name: 'Studio Nine', labels: { lines: 'THANK|YOU.', df: 'archivo-black', seal: 'Studio Nine' } }),
  ty('ty5j-stamp-sunshine', 'j5TyStamp', 'sunshine', 'bebas-inter', 'Sunshine Yellow Thanks Card', ['bold', 'kids'], ['yellow', 'teacher thank you', 'cheerful', 'school'], {
    sub: 'Thank you for a brilliant year in Room 12. We learned so much!', name: 'From Leo and family', labels: { lines: 'THANKS|TEACHER', seal: 'Class of 2027' } }, P),
  ty('ty5j-stamp-crimson', 'j5TyStamp', 'crimson', 'oswald-sourcesans', 'Crimson Gold Thank You Card', ['bold', 'celebration'], ['red', 'gold', 'holiday thank you', 'festive'], {
    sub: 'Thank you for the wonderful holiday hamper. It brightened the whole office.', name: 'The Brightline team', labels: { lines: 'MANY|THANKS', seal: 'Cheers!' } }),
  ty('ty5j-stamp-sky', 'j5TyStamp', 'sky', 'montserrat-opensans', 'Blue Block Thank You Note', ['business', 'minimal'], ['blue', 'corporate thank you', 'clean', 'interview thank you'], {
    sub: 'Thank you for your time today. I enjoyed learning about the team and the role.', name: 'Jordan Lee', labels: { lines: 'THANK|YOU', seal: 'Talk soon' } }, P),
  ty('ty5j-stamp-terracotta', 'j5TyStamp', 'terracotta', 'alfa-worksans', 'Terracotta Slab Thank You', ['retro', 'food'], ['retro type', 'earthy', 'restaurant thank you', 'warm'], {
    sub: 'Thanks for dining with us on our opening weekend. See you again soon.', name: 'Clay Oven Kitchen', labels: { lines: 'THANKS|Y\'ALL', seal: 'Est. 2027' } }),
  ty('ty5j-stamp-emerald', 'j5TyStamp', 'emerald', 'cinzel-garamond', 'Emerald Letterpress Thank You', ['elegant', 'nonprofit'], ['donor thank you', 'gold', 'green', 'letterpress'], {
    sub: 'Your gift planted 300 trees along the Riverton greenway this spring.', name: 'Greenway Trust', labels: { lines: 'THANK|YOU', df: 'cinzel', seal: '300 trees' } }, P),
  // ---- 3. photo
  ty('ty5j-photo-wedding', 'j5TyPhoto', 'ivory', 'cormorant-vibes', 'Wedding Photo Thank You Card', ['love', 'elegant'], ['wedding thank you', 'photo card', 'newlyweds', 'classic'], {
    kicker: 'Mr & Mrs Carter', head: 'Thank you', sub: 'Thank you for sharing our wedding day and for your generous gift. We will treasure it.', name: 'Ella & Noah', labels: { photo: 'wedding' } }),
  ty('ty5j-photo-arch', 'j5TyPhoto', 'blush', 'playfair-lato', 'Arch Photo Thank You Note', ['love', 'celebration'], ['arch frame', 'photo card', 'engagement thank you', 'romantic'], {
    kicker: 'Our engagement party', head: 'Thank you', sub: 'Your love and good wishes mean the world to us.', name: 'Rosa & Ben', labels: { photo: 'flowers', shape: 'arch' } }, P),
  ty('ty5j-photo-baby', 'j5TyPhoto', 'sky', 'fredoka-nunito', 'Baby Photo Thank You Card', ['kids', 'celebration'], ['baby thank you', 'new baby', 'baby shower thank you', 'photo frame'], {
    kicker: 'Baby Theo says', head: 'Thank you!', sub: 'For the cuddles, the tiny socks and every warm wish. We are over the moon.', name: 'Love, the Patel family', labels: { photo: 'none', shape: 'circle', plain: '1' } }, P),
  ty('ty5j-photo-coffee', 'j5TyPhoto', 'paper', 'dmserif-dmsans', 'Coffee Shop Thank You Card', ['food', 'business'], ['cafe thank you', 'customer thank you', 'small business', 'warm'], {
    kicker: 'Rolling Bean Coffee', head: 'Thanks for stopping by', sub: 'Every cup you buy supports local growers and our tiny team. We appreciate you.', name: 'rollingbean.example', labels: { photo: 'coffee', plain: '1' } }),
  ty('ty5j-photo-bakery', 'j5TyPhoto', 'candy', 'poppins-dmsans', 'Bakery Order Thank You Note', ['food', 'ecommerce'], ['bakery thank you', 'order card', 'pink', 'sweet'], {
    kicker: 'Crumb & Co. bakery', head: 'Baked with love', sub: 'Thank you for ordering from our little kitchen. Enjoy every crumb!', name: '@crumbandco', labels: { photo: 'bakery', shape: 'rounded', plain: '1' } }),
  ty('ty5j-photo-travel', 'j5TyPhoto', 'ocean', 'jakarta-jakarta', 'Travel Host Thank You Card', ['travel', 'lifestyle'], ['host thank you', 'vacation', 'airbnb style', 'teal'], {
    kicker: 'Thank you for having us', head: 'Best week ever', sub: 'The sea view, the lemon cake and your tips made our stay so special.', name: 'The Moreno family', labels: { photo: 'beach', plain: '1' } }, P),
  // ---- 4. letter tiles
  ty('ty5j-tiles-candy', 'j5TyLetters', 'candy', 'fredoka-nunito', 'Colorful Tiles Thanks Card', ['kids', 'celebration'], ['kids thank you', 'birthday party', 'playful', 'colorful'], {
    kicker: 'For coming to my party', sub: 'Thank you for the awesome present and for playing all afternoon!', name: 'Love, Zoe', labels: { word: 'THANKS', df: 'fredoka' } }),
  ty('ty5j-tiles-sunshine', 'j5TyLetters', 'sunshine', 'bebas-inter', 'Bright Letter Blocks Thank You', ['bold', 'kids'], ['letter blocks', 'teacher thank you', 'yellow', 'fun'], {
    kicker: 'To the best coach', sub: 'Thank you for every early practice and every high five this season.', name: 'The Junior Otters', labels: { word: 'THANK YOU'.replace(' ', ''), df: 'luckiest-guy' } }, P),
  ty('ty5j-tiles-mint', 'j5TyLetters', 'mint', 'poppins-dmsans', 'Mint Scrabble Style Thanks', ['lifestyle', 'minimal'], ['tiles', 'modern', 'friend thank you', 'green'], {
    kicker: 'A little note to say', sub: 'Thanks for always showing up with soup, stories and spare umbrellas.', name: 'Your neighbour, Ines', labels: { word: 'THANKS', flat: '1' } }),
  ty('ty5j-tiles-midnight', 'j5TyLetters', 'midnight', 'grotesk-plex', 'Neon Tiles Thank You Card', ['technology', 'bold'], ['tech thank you', 'hackathon', 'dark', 'neon'], {
    kicker: 'Hack Night 2027', sub: 'Thank you for building, mentoring and staying up late with us.', name: 'Team Nimbus', labels: { word: 'THX!', df: 'archivo-black' } }),
  ty('ty5j-tiles-lavender', 'j5TyLetters', 'lavender', 'fredoka-nunito', 'Lilac Blocks Thank You Note', ['kids', 'education'], ['classroom', 'pastel', 'student thank you', 'purple'], {
    kicker: 'Dear Ms. Rivera', sub: 'Thank you for making reading the best part of our day.', name: 'Class 2B', labels: { word: 'MERCI', df: 'titan-one' } }, P),
  ty('ty5j-tiles-coral', 'j5TyLetters', 'coral', 'alfa-worksans', 'Retro Tiles Thank You Card', ['retro', 'food'], ['retro', 'diner', 'customer thank you', 'coral'], {
    kicker: 'Sunny Side Diner', sub: 'Thanks for ten years of pancakes, refills and Sunday chats.', name: 'See you Saturday', labels: { word: 'THANKS', df: 'shrikhand' } }),
  // ---- 5. small business order insert
  ty('ty5j-order-candy', 'j5TyOrder', 'candy', 'poppins-dmsans', 'Pink Order Thank You Card', ['ecommerce', 'business'], ['package insert', 'order insert', 'small shop', 'discount code'], {
    brand: 'Petal & Pop', head: 'Thank you for your order!', sub: 'Every piece is packed by hand in our studio. We hope it makes you smile.', handle: '@petalandpop', web: 'petalandpop.example', labels: { code: 'LOVE10', offer: '10% off your next order', mark: '2' } }),
  ty('ty5j-order-paper', 'j5TyOrder', 'paper', 'dmserif-dmsans', 'Kraft Package Insert Card', ['ecommerce', 'lifestyle'], ['packaging insert', 'handmade', 'etsy style', 'kraft'], {
    brand: 'Fern & Flame Candles', head: 'Made by hand, just for you', sub: 'Trim the wick before each burn and let it pool to the edges the first time.', handle: '@fernandflame', labels: { code: 'GLOW15', offer: '15% off when you reorder', mark: '0' } }, P),
  ty('ty5j-order-midnight', 'j5TyOrder', 'midnight', 'grotesk-plex', 'Tech Shop Order Thank You', ['ecommerce', 'technology'], ['order card', 'online shop', 'dark', 'gadget'], {
    brand: 'Nimbus Gear', head: 'Thanks for gearing up', sub: 'Need help setting up? Scan the guide in the box or message our support team.', web: 'nimbusgear.example', labels: { code: 'NEXT20', offer: '20% off accessories', mark: '1' } }),
  ty('ty5j-order-mint', 'j5TyOrder', 'mint', 'jakarta-jakarta', 'Green Shop Insert Card', ['ecommerce', 'nature'], ['eco shop', 'sustainable', 'package insert', 'plastic free'], {
    brand: 'Leaf & Loop', head: 'You just saved 12 plastic bottles', sub: 'Thank you for choosing refills. Send back your empties and we will clean and reuse them.', handle: '@leafandloop', labels: { code: 'REFILL5', offer: 'Free shipping on refills', mark: '4' } }, P),
  ty('ty5j-order-lavender', 'j5TyOrder', 'lavender', 'playfair-lato', 'Boutique Order Thank You Note', ['fashion', 'ecommerce'], ['boutique', 'clothing shop', 'purple', 'elegant insert'], {
    brand: 'Maison Lila', head: 'A little thank you', sub: 'We hope your new piece feels made for you. Tag us when you wear it!', handle: '@maisonlila', web: 'maisonlila.example', labels: { mark: '3' } }),
  ty('ty5j-order-sunshine', 'j5TyOrder', 'sunshine', 'montserrat-opensans', 'Bright Small Business Thanks', ['business', 'bold'], ['small business', 'yellow', 'order insert', 'review request'], {
    brand: 'Honey Lane Prints', head: 'You made our day!', sub: 'Loved your order? A quick review helps our little shop grow.', handle: '@honeylaneprints', labels: { code: 'BEE10', offer: '10% off print bundles', mark: '1' } }, P),
  // ---- 6. outlined word
  ty('ty5j-outline-sky', 'j5TyOutline', 'sky', 'jakarta-jakarta', 'Outline Thanks Card', ['minimal', 'business'], ['outline type', 'modern', 'client thank you', 'blue'], {
    kicker: 'Thank you for choosing us', head: 'You made this launch possible', sub: 'Six months, two hundred commits and one very happy team.', name: 'Brightline Studio', labels: { word: 'thanks', df: 'archivo-black', side: 'brightline.example' } }),
  ty('ty5j-outline-lime', 'j5TyOutline', 'lime', 'grotesk-plex', 'Neon Outline Thank You', ['technology', 'bold'], ['dark', 'lime', 'event thank you', 'conference'], {
    kicker: 'DevSummit 2027', head: 'Thanks for speaking', sub: 'Your talk was the most-saved session of the day. Slides are now on the hub.', name: 'The DevSummit crew', labels: { word: 'THANK YOU', df: 'anton', side: 'devsummit.example' } }),
  ty('ty5j-outline-coral', 'j5TyOutline', 'coral', 'poppins-dmsans', 'Coral Outline Thanks Note', ['lifestyle', 'bold'], ['outline word', 'friendly', 'neighbour thank you', 'orange'], {
    kicker: 'Hey neighbour', head: 'You saved the day', sub: 'Thank you for watching Biscuit while we were away. He clearly loved it.', name: 'Ruth, No. 14', labels: { word: 'thanks', stack: 'thanks|a lot', df: 'archivo-black' } }, P),
  ty('ty5j-outline-dusk', 'j5TyOutline', 'dusk', 'bebas-inter', 'Dusk Outline Thank You Card', ['music', 'celebration'], ['concert thank you', 'band', 'purple', 'gig'], {
    kicker: 'From the stage to you', head: 'Thank you for singing along', sub: 'Last night at the Harbour Hall was our biggest show yet.', name: 'Nova Lane', labels: { word: 'THANKS', df: 'bebas-neue', side: 'Tour 2027 · novalane.example' } }),
  ty('ty5j-outline-stone', 'j5TyOutline', 'stone', 'dmserif-dmsans', 'Quiet Outline Thank You', ['minimal', 'memorial'], ['sympathy thank you', 'condolence thanks', 'grey', 'calm'], {
    kicker: 'With gratitude', head: 'Thank you for your kindness', sub: 'Your flowers, notes and visits carried us through a difficult time.', name: 'The Lindqvist family', labels: { word: 'thank you', stack: 'thank|you', df: 'dm-serif-display' } }, P),
  ty('ty5j-outline-emerald', 'j5TyOutline', 'emerald', 'cinzel-garamond', 'Emerald Outline Thanks Card', ['elegant', 'nonprofit'], ['donor thank you', 'charity', 'green', 'gold'], {
    kicker: 'Spring Gala 2027', head: 'Because of you, 40 kids go to camp', sub: 'Thank you for your generous support of the Riverton Youth Fund.', name: 'Riverton Youth Fund', labels: { word: 'GRATITUDE', df: 'cinzel', side: 'rivertonyouth.example' } }),
  // ---- 7. sunburst badge
  ty('ty5j-burst-sunshine', 'j5TySunburst', 'sunshine', 'alfa-worksans', 'Sunburst Thank You Card', ['retro', 'celebration'], ['sunburst', 'retro', 'volunteer thank you', 'yellow'], {
    kicker: 'You are a star', head: 'Thank you!', sub: 'For giving your Saturday to the park clean-up.', name: 'Greenway Volunteers' }),
  ty('ty5j-burst-coral', 'j5TySunburst', 'coral', 'fredoka-nunito', 'Coral Rays Thanks Note', ['kids', 'celebration'], ['kids party', 'rays', 'cheerful', 'birthday thank you'], {
    kicker: 'Thanks for coming', head: 'You made it fun!', sub: 'Love, Max, who is now officially six.', name: 'Max turned 6', labels: { df: 'fredoka' } }, P),
  ty('ty5j-burst-ivory', 'j5TySunburst', 'ivory', 'cormorant-vibes', 'Golden Rays Thank You Card', ['elegant', 'love'], ['vintage', 'anniversary thank you', 'gold', 'classic badge'], {
    kicker: 'Forty years together', head: 'Thank you', sub: 'For celebrating our ruby anniversary with us.', name: 'Grace & Walter', labels: { script: '1' } }),
  ty('ty5j-burst-forest', 'j5TySunburst', 'forest', 'oswald-sourcesans', 'Forest Badge Thank You', ['nature', 'nonprofit'], ['badge', 'scouts', 'camp thank you', 'green'], {
    kicker: 'Troop 42 says', head: 'Thank you', sub: 'Your donation bought new tents for our spring camp.', name: 'Troop 42 Scouts' }, P),
  ty('ty5j-burst-lavender', 'j5TySunburst', 'lavender', 'playfair-lato', 'Lilac Burst Thank You Note', ['beauty', 'business'], ['salon thank you', 'client card', 'purple', 'spa'], {
    kicker: 'Glow Theory Studio', head: 'Thank you', sub: 'For trusting us with your glow. Book again and your next mask is on us.', name: 'glowtheory.example', labels: { script: '1' } }),
  ty('ty5j-burst-sky', 'j5TySunburst', 'sky', 'montserrat-opensans', 'Blue Rays Thank You Card', ['health', 'business'], ['healthcare thank you', 'clinic', 'blue', 'staff appreciation'], {
    kicker: 'Staff appreciation week', head: 'Thank you', sub: 'To every nurse, porter and receptionist at Lakeview Clinic.', name: 'Lakeview Clinic' }, P),
  // ---- 8. ribbon + bow
  ty('ty5j-ribbon-crimson', 'j5TyRibbon', 'paper', 'playfair-lato', 'Red Bow Thank You Card', ['celebration', 'elegant'], ['gift thank you', 'red ribbon', 'christmas thank you', 'present'], {
    kicker: 'For the lovely gift', head: 'Thank you so much', sub: 'It was wrapped so beautifully we almost did not open it.', name: 'Hannah & Lou', labels: { script: '1' } }),
  ty('ty5j-ribbon-blush', 'j5TyRibbon', 'blush', 'cormorant-vibes', 'Blush Ribbon Thank You Note', ['love', 'celebration'], ['bridal shower', 'gift thank you', 'pink ribbon', 'bow'], {
    kicker: 'Bridal shower', head: 'Thank you', sub: 'For showering me with love, laughter and the prettiest teacups.', name: 'Love, Chloe', labels: { script: '1', dots: '1' } }, P),
  ty('ty5j-ribbon-royal', 'j5TyRibbon', 'royal', 'cinzel-garamond', 'Royal Gold Bow Thank You', ['elegant', 'business'], ['corporate gift', 'luxury', 'purple', 'gold bow'], {
    kicker: 'Season\'s thanks', head: 'Thank you for a remarkable year', sub: 'With warm wishes from all of us at Meridian Partners.', name: 'Meridian Partners' }),
  ty('ty5j-ribbon-mint', 'j5TyRibbon', 'mint', 'poppins-dmsans', 'Mint Ribbon Thanks Card', ['kids', 'celebration'], ['baby shower thank you', 'gift', 'green', 'sweet'], {
    kicker: 'Thank you for the gift', head: 'Our little one is so loved', sub: 'The knitted blanket is already a favourite.', name: 'Amara & Sol', labels: { dots: '1' } }, P),
  ty('ty5j-ribbon-ocean', 'j5TyRibbon', 'ocean', 'dmserif-dmsans', 'Teal Bow Thank You Card', ['lifestyle', 'business'], ['client gift', 'teal', 'retirement thank you', 'bow'], {
    kicker: 'For the send-off', head: 'Thank you, team', sub: 'Thirty-one years flew by. Thank you for the party and the lovely watch.', name: 'Warm regards, Martin' }),
  ty('ty5j-ribbon-candy', 'j5TyRibbon', 'candy', 'fredoka-nunito', 'Pink Present Thank You Note', ['kids', 'celebration'], ['kids birthday', 'present', 'pink', 'party thank you'], {
    kicker: 'Thank you for my present', head: 'Best. Party. Ever.', sub: 'I already wore the unicorn hoodie three times.', name: 'Love, Isla', labels: { dots: '1' } }, P),
  ty('ty5j-ribbon-slate', 'j5TyRibbon', 'slate', 'jakarta-jakarta', 'Modern Bow Thank You Card', ['business', 'minimal'], ['employee appreciation', 'teal', 'office', 'clean'], {
    kicker: 'Employee appreciation day', head: 'Thank you for all you do', sub: 'A small gift for a big year. Enjoy the afternoon off on us.', name: 'The Northgate leadership team' }),
];
