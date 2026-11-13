/** W5-J save-the-date cards (postcard 6×4 + 5×7). Fictional couples, venues and dates. */
import type { Entry } from '../catalog.ts';
import { mk, F_SD } from './w5j-tags.ts';

const sd = mk('save-the-date', F_SD, 'postcard', ['wedding announcement', 'engagement']);
const P = 'invitation-5x7';
const W = ['love', 'celebration'];

export const W5J_SD: Entry[] = [
  // ---- 1. desk calendar
  sd('sd5j-cal-blush', 'j5SdDeskCal', 'blush', 'cormorant-vibes', 'Blush Calendar Save the Date', W, ['calendar', 'romantic', 'pink', 'june wedding'], {
    head: 'Maya & Theo', date: 'Saturday, June 14, 2027', place: 'Willow Barn, Lakeview', note: 'Invitation to follow', labels: { month: 'June', day: '14', weekday: 'Saturday' } }),
  sd('sd5j-cal-sky', 'j5SdDeskCal', 'sky', 'playfair-lato', 'Blue Desk Calendar Save the Date', W, ['calendar page', 'blue', 'classic', 'september wedding'], {
    head: 'Lena & Marcus', date: 'September 18, 2027', place: 'Harbor House, Port Ellery', note: 'Formal invitation to follow', labels: { month: 'September', day: '18', weekday: 'Saturday' } }, P),
  sd('sd5j-cal-terracotta', 'j5SdDeskCal', 'terracotta', 'dmserif-dmsans', 'Terracotta Calendar Save the Date', W, ['boho', 'earthy', 'calendar', 'autumn wedding'], {
    head: 'Rosa & Kai', date: 'October 9, 2027', place: 'Red Rock Ranch, Bayport', note: 'Details at rosaandkai.example', labels: { month: 'October', day: '9', weekday: 'Saturday', sf: 'sacramento' } }),
  sd('sd5j-cal-mint', 'j5SdDeskCal', 'mint', 'jakarta-jakarta', 'Mint Calendar Save the Date', W, ['spring wedding', 'fresh', 'green', 'modern calendar'], {
    head: 'Ivy & Sam', date: 'April 24, 2027', place: 'Glasshouse Gardens, Riverton', note: 'Invitation to follow', labels: { month: 'April', day: '24', weekday: 'Saturday', sf: 'allura' } }, P),
  sd('sd5j-cal-reunion', 'j5SdDeskCal', 'ocean', 'poppins-dmsans', 'Family Reunion Save the Date', ['celebration', 'kids'], ['family reunion', 'calendar', 'summer', 'teal'], {
    kicker: 'Mark your calendar', head: 'The Okoro Family Reunion', date: 'July 3–5, 2027', place: 'Pine Lake Campground', note: 'Bring your stories and your appetite', labels: { month: 'July', day: '3', weekday: 'Saturday', sf: 'pacifico' } }),
  sd('sd5j-cal-party', 'j5SdDeskCal', 'candy', 'fredoka-nunito', 'Birthday Party Save the Date', ['celebration'], ['birthday', '40th birthday', 'party', 'pink calendar'], {
    kicker: 'Save the date', head: 'Nadia turns 40', date: 'Friday, March 12, 2027', place: 'The Rooftop, Northgate', note: 'Party details coming soon', labels: { month: 'March', day: '12', weekday: 'Friday', sf: 'pacifico' } }, P),
  sd('sd5j-cal-ivory', 'j5SdDeskCal', 'ivory', 'cinzel-garamond', 'Ivory Gold Calendar Save the Date', [...W, 'elegant'], ['elegant', 'gold', 'navy', 'winter wedding'], {
    head: 'Clara & James', date: 'December 11, 2027', place: 'The Grand Atrium, Northgate', note: 'Black tie · invitation to follow', labels: { month: 'December', day: '11', weekday: 'Saturday' } }),
  // ---- 2. numerals
  sd('sd5j-num-mono', 'j5SdNumerals', 'mono', 'bebas-inter', 'Bold Numbers Save the Date', [...W, 'minimal'], ['modern', 'black and white', 'typographic', 'numbers'], {
    head: 'Ana & Leo', place: 'Studio 54 Loft, Riverton', note: 'Invitation to follow', labels: { mm: '05', dd: '22', yy: '27', sf: 'allura', df: 'bebas-neue' } }),
  sd('sd5j-num-blush', 'j5SdNumerals', 'blush', 'cormorant-vibes', 'Romantic Numerals Save the Date', W, ['numerals', 'serif', 'pink', 'may wedding'], {
    head: 'Julia & Omar', place: 'Rosewood Estate, Lakeview', note: 'Formal invitation to follow', labels: { mm: '05', dd: '08', yy: '27', df: 'cormorant-garamond' } }, P),
  sd('sd5j-num-forest', 'j5SdNumerals', 'forest', 'cinzel-garamond', 'Forest Gold Numbers Save the Date', [...W, 'elegant'], ['dark green', 'gold', 'forest wedding', 'luxury'], {
    head: 'Freya & Elliot', place: 'Fernwood Lodge, Pine Valley', note: 'Invitation to follow', labels: { mm: '09', dd: '25', yy: '27', df: 'cinzel' } }),
  sd('sd5j-num-coral', 'j5SdNumerals', 'coral', 'anton-roboto', 'Coral Date Numbers Card', W, ['bold', 'coral', 'summer wedding', 'modern'], {
    head: 'Bea & Hugo', place: 'Seaside Pavilion, Bayport', note: 'Pack your dancing shoes', labels: { mm: '07', dd: '17', yy: '27', sf: 'dancing-script', df: 'anton' } }, P),
  sd('sd5j-num-lavender', 'j5SdNumerals', 'lavender', 'playfair-lato', 'Lilac Numerals Save the Date', W, ['purple', 'pastel', 'spring wedding', 'numerals'], {
    head: 'Sofia & Ravi', place: 'Lilac Hall, Riverton', note: 'Invitation to follow', labels: { mm: '04', dd: '10', yy: '27', df: 'playfair-display' } }),
  sd('sd5j-num-midnight', 'j5SdNumerals', 'midnight', 'grotesk-plex', 'Midnight Numbers Event Save the Date', ['business', 'technology'], ['conference', 'event save the date', 'dark', 'tech event'], {
    kicker: 'Save the date', head: 'Nimbus Summit 2027', place: 'Riverton Convention Centre', note: 'Registration opens in January', labels: { mm: '10', dd: '04', yy: '27', sf: 'caveat', caps: 'Oct|Day one|2027', df: 'space-grotesk' } }, P),
  sd('sd5j-num-paper', 'j5SdNumerals', 'paper', 'dmserif-dmsans', 'Classic Cream Numerals Save the Date', W, ['cream', 'editorial', 'classic', 'june wedding'], {
    head: 'Eva & Tom', place: 'Old Mill, Northgate', note: 'Invitation to follow', labels: { mm: '06', dd: '05', yy: '27', df: 'dm-serif-display' } }),
  // ---- 3. photo band
  sd('sd5j-photo-wedding', 'j5SdPhotoBand', 'ivory', 'cormorant-vibes', 'Photo Panel Save the Date', W, ['photo save the date', 'engagement photo', 'classic', 'ivory'], {
    head: 'Grace & Henry', date: 'August 21, 2027', place: 'Lakeview Vineyard', note: 'Invitation to follow', labels: { photo: 'wedding' } }),
  sd('sd5j-photo-beach', 'j5SdPhotoBand', 'ocean', 'playfair-lato', 'Beach Photo Save the Date', [...W, 'travel'], ['beach wedding', 'destination wedding', 'teal', 'photo'], {
    head: 'Mila & Jonah', date: 'May 29, 2027', place: 'Coral Bay, Isla Verde', note: 'Destination details to follow', labels: { photo: 'beach', seal: 'Save|the date' } }, P),
  sd('sd5j-photo-mountain', 'j5SdPhotoBand', 'slate', 'jakarta-jakarta', 'Mountain Photo Save the Date', [...W, 'nature'], ['mountain wedding', 'elopement', 'adventure', 'photo'], {
    head: 'Nora & Felix', date: 'September 4, 2027', place: 'Summit Lodge, Pine Valley', note: 'Invitation to follow', labels: { photo: 'mountain', sf: 'allura' } }),
  sd('sd5j-photo-flowers', 'j5SdPhotoBand', 'blush', 'cormorant-vibes', 'Floral Photo Save the Date', W, ['floral', 'garden wedding', 'pink', 'photo'], {
    head: 'Lily & Aaron', date: 'June 26, 2027', place: 'Rose Garden, Riverton', note: 'Invitation to follow', labels: { photo: 'flowers' } }, P),
  sd('sd5j-photo-city', 'j5SdPhotoBand', 'mono', 'bebas-inter', 'City Photo Save the Date', W, ['city wedding', 'urban', 'modern', 'black and white'], {
    head: 'Zara & Max', date: 'November 13, 2027', place: 'The Glass Loft, Northgate', note: 'Invitation to follow', labels: { photo: 'city', sf: 'allura' } }),
  sd('sd5j-photo-festival', 'j5SdPhotoBand', 'dusk', 'poppins-dmsans', 'Festival Lights Save the Date', ['celebration', 'music'], ['party', 'festival', 'night', 'event save the date'], {
    kicker: 'Save the date', head: 'Lantern Night 2027', date: 'Saturday, August 7', place: 'Harbour Park, Port Ellery', note: 'Food trucks · live music · lanterns', labels: { photo: 'festival', seal: 'Save|the night', sf: 'pacifico' } }, P),
  sd('sd5j-photo-nature', 'j5SdPhotoBand', 'forest', 'cinzel-garamond', 'Woodland Photo Save the Date', [...W, 'nature'], ['forest', 'woodland wedding', 'green', 'photo'], {
    head: 'Iris & Owen', date: 'October 2, 2027', place: 'Cedar Hollow, Pine Valley', note: 'Invitation to follow', labels: { photo: 'nature' } }),
  // ---- 4. postage stamp
  sd('sd5j-stamp-beach', 'j5SdStamp', 'sky', 'playfair-lato', 'Postage Stamp Save the Date', [...W, 'travel'], ['postage stamp', 'travel theme', 'destination wedding', 'blue'], {
    head: 'Ella & Rafa', date: 'June 3, 2027', place: 'Santa Lucia Coast', note: 'Destination details to follow', labels: { photo: 'beach' } }),
  sd('sd5j-stamp-mountain', 'j5SdStamp', 'paper', 'dmserif-dmsans', 'Mountain Stamp Save the Date', [...W, 'travel'], ['stamp', 'postmark', 'mountain wedding', 'vintage'], {
    head: 'Hazel & Ian', date: 'August 14, 2027', place: 'Alpine Meadow Lodge', note: 'Invitation to follow', labels: { photo: 'mountain', sf: 'sacramento' } }, P),
  sd('sd5j-stamp-city', 'j5SdStamp', 'terracotta', 'dmserif-dmsans', 'City Postcard Save the Date', [...W, 'travel'], ['postcard', 'city wedding', 'vintage travel', 'stamp'], {
    head: 'Alma & Diego', date: 'May 15, 2027', place: 'Old Town Hall, Port Ellery', note: 'Invitation to follow', labels: { photo: 'city', sf: 'sacramento' } }),
  sd('sd5j-stamp-flowers', 'j5SdStamp', 'blush', 'cormorant-vibes', 'Floral Stamp Save the Date', W, ['floral stamp', 'romantic', 'pink', 'postmark'], {
    head: 'Daisy & Will', date: 'April 17, 2027', place: 'Petal Farm, Lakeview', note: 'Invitation to follow', labels: { photo: 'flowers' } }, P),
  sd('sd5j-stamp-reunion', 'j5SdStamp', 'mint', 'poppins-dmsans', 'Class Reunion Save the Date', ['celebration', 'education'], ['class reunion', '10 year reunion', 'stamp', 'school'], {
    kicker: 'Save the date', head: 'Riverton High Class of 2017', date: 'Saturday, July 10, 2027', place: 'Riverton High Gym', note: '10-year reunion · details to follow', labels: { photo: 'school', plain: '1' } }),
  sd('sd5j-stamp-travel', 'j5SdStamp', 'ocean', 'jakarta-jakarta', 'Travel Stamp Save the Date', [...W, 'travel'], ['elopement', 'travel', 'teal', 'postage'], {
    head: 'Noor & Adam', date: 'March 20, 2027', place: 'Lisbon Bay, Portugal', note: 'Small ceremony · big party later', labels: { photo: 'travel', sf: 'allura' } }, P),
  sd('sd5j-stamp-garden', 'j5SdStamp', 'ivory', 'cinzel-garamond', 'Garden Stamp Save the Date', [...W, 'elegant'], ['garden', 'elegant', 'gold', 'stamp'], {
    head: 'Cora & Luke', date: 'June 19, 2027', place: 'Ashdown Gardens, Northgate', note: 'Invitation to follow', labels: { photo: 'plants' } }),
  // ---- 5. monogram wreath
  sd('sd5j-mono-ivory', 'j5SdMonogram', 'ivory', 'cormorant-vibes', 'Monogram Wreath Save the Date', [...W, 'elegant'], ['monogram', 'wreath', 'greenery', 'classic'], {
    head: 'Margaret & Thomas', date: 'June 12, 2027', place: 'St. Clare Gardens, Riverton', note: 'Invitation to follow', labels: { ini: 'M|T', df: 'cormorant-garamond' } }),
  sd('sd5j-mono-forest', 'j5SdMonogram', 'forest', 'cinzel-garamond', 'Gold Monogram Save the Date', [...W, 'elegant'], ['monogram', 'dark green', 'gold', 'formal'], {
    head: 'Eleanor & Charles', date: 'October 16, 2027', place: 'Hartwell Manor', note: 'Black tie · invitation to follow', labels: { ini: 'E|C', df: 'cinzel' } }, P),
  sd('sd5j-mono-sage', 'j5SdMonogram', 'mint', 'playfair-lato', 'Sage Monogram Save the Date', W, ['monogram', 'sage green', 'spring', 'greenery'], {
    head: 'Holly & Rowan', date: 'May 1, 2027', place: 'Meadow View Farm', note: 'Invitation to follow', labels: { ini: 'H|R', df: 'playfair-display' } }),
  sd('sd5j-mono-blush', 'j5SdMonogram', 'blush', 'dmserif-dmsans', 'Blush Initials Save the Date', W, ['initials', 'pink', 'romantic', 'wreath'], {
    head: 'Amelia & Jack', date: 'August 7, 2027', place: 'Bloom House, Lakeview', note: 'Invitation to follow', labels: { ini: 'A|J', df: 'dm-serif-display' } }, P),
  sd('sd5j-mono-stone', 'j5SdMonogram', 'stone', 'cinzel-garamond', 'Minimal Monogram Save the Date', [...W, 'minimal'], ['minimal', 'grey', 'monogram', 'neutral'], {
    head: 'Vera & Simon', date: 'February 20, 2027', place: 'The Gallery, Northgate', note: 'Invitation to follow', labels: { ini: 'V|S', df: 'cinzel' } }),
  sd('sd5j-mono-royal', 'j5SdMonogram', 'royal', 'cormorant-vibes', 'Royal Monogram Save the Date', [...W, 'elegant'], ['navy', 'gold', 'monogram', 'evening wedding'], {
    head: 'Isabel & Nathan', date: 'November 27, 2027', place: 'Starlight Ballroom', note: 'Evening celebration · invitation to follow', labels: { ini: 'I|N', df: 'cormorant-garamond' } }, P),
  sd('sd5j-mono-anniv', 'j5SdMonogram', 'emerald', 'playfair-lato', 'Anniversary Save the Date', ['love', 'celebration', 'elegant'], ['vow renewal', '25th anniversary', 'silver anniversary', 'wreath'], {
    kicker: 'Save the date for our vow renewal', head: 'Helen & Robert · 25 years', date: 'September 11, 2027', place: 'Lakeside Chapel', note: 'Celebration to follow', labels: { ini: 'H|R', df: 'playfair-display' } }),
  // ---- 6. vertical band
  sd('sd5j-vert-coral', 'j5SdVertical', 'coral', 'anton-roboto', 'Vertical Band Save the Date', W, ['bold', 'modern', 'coral', 'side band'], {
    head: 'Mia & Andre', date: 'July 24, 2027', place: 'Sunset Terrace, Bayport', note: 'Invitation to follow', labels: { df: 'anton' } }),
  sd('sd5j-vert-midnight', 'j5SdVertical', 'midnight', 'grotesk-plex', 'Midnight Band Save the Date', W, ['dark', 'modern', 'night wedding', 'navy'], {
    head: 'Kira & Daniel', date: 'December 31, 2027', place: 'Skyline Club, Northgate', note: 'New Year\'s Eve wedding · invitation to follow', labels: { df: 'space-grotesk', pre: 'Ring in the new year with us at the wedding of' } }, P),
  sd('sd5j-vert-sunshine', 'j5SdVertical', 'sunshine', 'bebas-inter', 'Yellow Band Save the Date', W, ['yellow', 'bold', 'fun', 'summer'], {
    head: 'Penny & Joe', date: 'June 20, 2027', place: 'Backyard on Elm Street', note: 'Garden party · invitation to follow', labels: { df: 'bebas-neue' } }),
  sd('sd5j-vert-slate', 'j5SdVertical', 'slate', 'jakarta-jakarta', 'Corporate Event Save the Date', ['business'], ['corporate event', 'company retreat', 'teal', 'save the date business'], {
    kicker: 'Save the date', head: 'Brightline Annual Retreat', date: 'March 8–10, 2027', place: 'Cedar Lodge, Pine Valley', note: 'Agenda and travel details to follow', labels: { df: 'plus-jakarta-sans', pre: 'All team members are invited to the' } }, P),
  sd('sd5j-vert-crimson', 'j5SdVertical', 'crimson', 'oswald-sourcesans', 'Crimson Band Gala Save the Date', ['celebration', 'nonprofit'], ['gala', 'fundraiser', 'red', 'charity event'], {
    kicker: 'Save the date', head: 'Riverton Hope Gala', date: 'Friday, April 30, 2027', place: 'The Grand Atrium', note: 'Tickets on sale in February', labels: { df: 'oswald', pre: 'Join us for an evening of giving at the' } }),
  sd('sd5j-vert-lime', 'j5SdVertical', 'lime', 'grotesk-plex', 'Launch Party Save the Date', ['business', 'technology'], ['launch party', 'product launch', 'neon', 'event'], {
    kicker: 'Save the date', head: 'Pulse App Launch Party', date: 'Thursday, May 20, 2027', place: 'Dock 9, Port Ellery', note: 'DJ · demos · rooftop drinks', labels: { df: 'archivo-black', pre: 'You are on the list for the' } }, P),
  sd('sd5j-vert-lavender', 'j5SdVertical', 'lavender', 'playfair-lato', 'Lilac Band Save the Date', W, ['purple', 'elegant', 'side band', 'spring wedding'], {
    head: 'Elise & Martin', date: 'April 3, 2027', place: 'Violet Hill Chapel', note: 'Invitation to follow', labels: { df: 'playfair-display' } }),
  // ---- 7. sunset arch
  sd('sd5j-sun-coast', 'j5SdSunset', 'paper', 'cormorant-vibes', 'Sunset Arch Save the Date', [...W, 'travel'], ['sunset', 'destination wedding', 'beach', 'arch'], {
    head: 'Luna & Mateo', date: 'September 9, 2027', place: 'Playa Serena, Costa Azul', note: 'Destination details to follow' }),
  sd('sd5j-sun-pink', 'j5SdSunset', 'blush', 'playfair-lato', 'Pink Sky Save the Date', W, ['sunset', 'pink sky', 'romantic', 'arch window'], {
    head: 'Rina & Paul', date: 'July 31, 2027', place: 'Cliffside Terrace, Bayport', note: 'Invitation to follow', labels: { sky: '#f4a6b8|#fbd9c9', sea: '#7c5c8a' } }, P),
  sd('sd5j-sun-dusk', 'j5SdSunset', 'dusk', 'cormorant-vibes', 'Dusk Arch Save the Date', W, ['evening', 'purple', 'twilight', 'sunset'], {
    head: 'Selena & Theo', date: 'August 28, 2027', place: 'Moonrise Beach Club', note: 'Evening ceremony · invitation to follow', labels: { sky: '#ff8a65|#feb47b', sea: '#4c1d95', sun: '#ffe7c2' } }),
  sd('sd5j-sun-ocean', 'j5SdSunset', 'ocean', 'jakarta-jakarta', 'Teal Sea Save the Date', [...W, 'travel'], ['island wedding', 'teal', 'sea', 'tropical'], {
    head: 'Aria & Kenji', date: 'May 22, 2027', place: 'Palm Cove Resort', note: 'Travel info at ariaandkenji.example', labels: { sky: '#ffd29d|#fdeccf', sea: '#0b6e6d', sf: 'allura' } }, P),
  sd('sd5j-sun-retreat', 'j5SdSunset', 'terracotta', 'dmserif-dmsans', 'Retreat Save the Date', ['health', 'travel'], ['yoga retreat', 'wellness retreat', 'sunset', 'event save the date'], {
    kicker: 'Save the date', head: 'Stillwater Yoga Retreat', date: 'October 14–17, 2027', place: 'Casa Solana, Coastline', note: 'Early-bird spots open soon', labels: { sky: '#f2b880|#f7e3c6', sea: '#5e6e42', sf: 'sacramento' } }),
  sd('sd5j-sun-gold', 'j5SdSunset', 'ivory', 'cinzel-garamond', 'Golden Hour Save the Date', [...W, 'elegant'], ['golden hour', 'elegant', 'gold', 'lakeside'], {
    head: 'Audrey & Felix', date: 'June 26, 2027', place: 'Lake Marlow Pavilion', note: 'Invitation to follow', labels: { sky: '#f3c77a|#fbe9c4', sea: '#334e68' } }, P),
  sd('sd5j-sun-mint', 'j5SdSunset', 'mint', 'poppins-dmsans', 'Lagoon Arch Save the Date', [...W, 'travel'], ['lagoon', 'green', 'tropical wedding', 'arch'], {
    head: 'Tess & Oliver', date: 'March 6, 2027', place: 'Lagoon House, Isla Verde', note: 'Invitation to follow', labels: { sky: '#fde68a|#fff7d6', sea: '#047857', sf: 'dancing-script' } }),
  sd('sd5j-num-sky', 'j5SdNumerals', 'sky', 'montserrat-opensans', 'Baby Shower Save the Date', ['kids', 'celebration'], ['baby shower', 'blue', 'numbers', 'baby'], {
    kicker: 'Save the date for a baby shower', head: 'Baby Moreau', place: 'Hosted by Aunt Clara · Riverton', note: 'Invitation to follow', labels: { mm: '03', dd: '27', yy: '27', sf: 'pacifico', df: 'montserrat' } }, P),
];
