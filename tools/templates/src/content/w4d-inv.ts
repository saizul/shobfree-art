/** W4-D invitations (5x7) and wedding cards. English, original copy; people, venues and sites are fictional. */
import type { Entry } from '../catalog.ts';
import { dd } from './w4d-def.ts';

const iv = dd('invitation');
const wd = dd('wedding');
const P = '+1 555 0142';

export const W4D_INVITES: Entry[] = [
  /* ---- baby shower ---- */
  iv('iv4d-baby-mobile-sky', 'd4BabyMobile', 'sky', 'fredoka-nunito', 'Baby shower invitation (clouds and moon)', ['topic:kids', 'baby shower', 'baby', 'newborn', 'clouds', 'moon', 'soft'], {
    kicker: 'A little one is on the way', head: 'Baby Shower for Maya', sub: 'Join us for tea, cake and a few happy tears as we celebrate Maya and her bundle of joy.',
    date: 'Saturday, 17 April 2027', time: '2:00 PM', place: 'The Garden Room, 12 Willow Lane, Riverton', cta: 'RSVP to Lena · ' + P, labels: { mobile: 'cloud,moon,star,cloud' },
  }),
  iv('iv4d-baby-mobile-mint', 'd4BabyMobile', 'mint', 'poppins-dmsans', 'Gender-neutral baby shower invitation', ['topic:kids', 'baby shower', 'baby', 'gender neutral', 'mint', 'onesie'], {
    kicker: 'Oh baby!', head: 'Showering Sam & Jo', sub: 'Brunch, games for grown-ups and plenty of tiny socks. Gifts are optional, hugs are not.',
    date: 'Sunday, 9 May 2027', time: '11:00 AM', place: 'Maple Hall, 40 Brook Street, Lakeview', cta: 'Reply by 1 May', labels: { mobile: 'onesie,star,rattle,heart' },
  }),
  iv('iv4d-baby-mobile-lav', 'd4BabyMobile', 'lavender', 'cormorant-vibes', 'Baby girl shower invitation (script)', ['topic:kids', 'baby shower', 'baby girl', 'lavender', 'elegant', 'stars'], {
    kicker: 'Twinkle twinkle little star', head: 'Baby Rose is coming', sub: 'Please join us for a shower in honour of Clara Bennett.',
    date: 'Saturday, 5 June 2027', time: '3:00 PM', place: 'Bluebell Tea House, Port Ellery', cta: 'RSVP · ' + P, labels: { script: '1', mobile: 'star,moon,heart,star' },
  }),
  iv('iv4d-baby-arch-sage', 'd4ArchGarden', 'paper', 'playfair-lato', 'Baby shower garden invitation', ['topic:kids', 'baby shower', 'garden party', 'botanical', 'spring', 'tulips'], {
    kicker: 'Please join us for a baby shower', head: 'Hello, little sprout', sub: 'Honouring parents-to-be Priya & Daniel with a spring garden brunch.',
    date: 'Saturday, 24 April 2027', time: '10:30 AM', place: 'Fernhill Greenhouse, Northgate', cta: 'Kindly reply by 15 April',
  }),
  /* ---- graduation ---- */
  iv('iv4d-grad-cap-navy', 'd4GradCap', 'royal', 'montserrat-opensans', 'Graduation party invitation (navy and gold)', ['topic:education', 'graduation', 'grad party', 'class of 2027', 'mortarboard', 'celebration'], {
    kicker: 'Class of 2027', head: 'Graduation Party for Ethan Brooks', sub: 'He did it! Come celebrate with food, music and a very proud family.',
    date: 'Saturday, 12 June 2027', time: '4:00 PM', place: '18 Cedar Court, Riverton', cta: 'RSVP to Mum · ' + P, labels: { year: '2027' },
  }),
  iv('iv4d-grad-cap-emerald', 'd4GradCap', 'emerald', 'dmserif-dmsans', 'Graduation open house invitation', ['topic:education', 'graduation', 'open house', 'university', 'green', 'gold'], {
    kicker: 'Open house', head: 'Congratulations, Dr. Aisha Rahman', sub: 'PhD in Marine Biology. Drop by any time for cake and a tour of her favourite fish.',
    date: 'Sunday, 30 May 2027', time: '1:00 – 5:00 PM', place: '7 Harbour View Road, Port Ellery', cta: 'All welcome', labels: { year: 'PhD' },
  }),
  iv('iv4d-grad-confetti', 'd4Confetti', 'sunshine', 'anton-roboto', 'Graduation bash invitation (bold)', ['topic:education', 'graduation', 'party', 'bold', 'confetti', 'high school'], {
    kicker: 'Caps off to', head: 'Lily Chen, class of 2027', sub: 'Pizza, photo booth and the loudest cheers in the neighbourhood.',
    date: 'Fri 18 June', time: '6 PM', place: 'Chen backyard, 22 Elm Row', labels: { upper: '1' },
  }),
  iv('iv4d-grad-ticket', 'd4InvTicket', 'midnight', 'grotesk-plex', 'Graduation ceremony ticket-style invitation', ['topic:education', 'graduation', 'ceremony', 'ticket', 'admit one', 'navy'], {
    kicker: 'Admit one guest', head: 'Commencement Ceremony 2027', sub: 'Northgate College invites the family of Jamal Ortiz.',
    date: 'Thu 3 June 2027', time: '9:30 AM', place: 'Main Quad', cta: 'Seats are reserved',
  }),
  /* ---- birthday (adult + kids) ---- */
  iv('iv4d-bday-age-30', 'd4BigAge', 'coral', 'montserrat-opensans', '30th birthday party invitation', ['topic:celebration', 'birthday', '30th birthday', 'milestone', 'balloons', 'party'], {
    kicker: 'You are invited', head: "Nora's Dirty Thirty", sub: 'Drinks, dancing and a cake that is mostly frosting.',
    date: 'Saturday, 20 March 2027', time: '8:00 PM', place: 'The Copper Room, 5 Mill Street', cta: 'RSVP · ' + P, labels: { age: '30' },
  }),
  iv('iv4d-bday-age-50', 'd4BigAge', 'royal', 'cinzel-garamond', '50th birthday dinner invitation (gold)', ['topic:celebration', 'birthday', '50th birthday', 'dinner', 'elegant', 'gold'], {
    kicker: 'Join us to celebrate', head: 'Fifty years of Michael', sub: 'An evening of good food, old friends and terrible speeches.',
    date: 'Friday, 14 May 2027', time: '7:00 PM', place: 'Riverside Grill, Lakeview', cta: 'Kindly RSVP by 1 May', labels: { age: '50' },
  }),
  iv('iv4d-bday-age-1', 'd4BigAge', 'candy', 'fredoka-nunito', "First birthday party invitation", ['topic:kids', 'birthday', 'first birthday', '1st birthday', 'baby', 'balloons'], {
    kicker: 'Our little one is turning', head: "Leo's first birthday", sub: 'Cake smashing, bubbles and a nap if we are lucky.',
    date: 'Sunday, 11 April 2027', time: '10:00 AM', place: 'Sunny Days Play Café, Riverton', cta: 'RSVP to Ana · ' + P, labels: { age: '1' },
  }),
  iv('iv4d-bday-age-7', 'd4BigAge', 'sunshine', 'baloo-fredoka', "Kids' 7th birthday party invitation", ['topic:kids', 'birthday', 'kids party', '7th birthday', 'bright', 'balloons'], {
    kicker: 'Party time!', head: 'Zara is turning 7', sub: 'Bouncy castle, face paint and a treasure hunt.',
    date: 'Saturday, 22 May 2027', time: '1:00 – 4:00 PM', place: 'Oak Park Pavilion', cta: 'Reply to ' + P, labels: { age: '7' },
  }),
  iv('iv4d-bday-arch-pink', 'd4BalloonArch', 'blush', 'poppins-dmsans', 'Birthday brunch invitation (balloon arch)', ['topic:celebration', 'birthday', 'brunch', 'balloon garland', 'pink', 'girly'], {
    kicker: 'Brunch & bubbles', head: "Sophie's 25th", sub: 'Pancakes, mimosas and the people she loves most.',
    date: 'Sunday, 6 June 2027', time: '11:00 AM', place: 'Bloom Café, 3 Park Lane', cta: 'RSVP by 30 May',
  }),
  iv('iv4d-bday-arch-kids', 'd4BalloonArch', 'sky', 'fredoka-nunito', "Boy's birthday party invitation (balloons)", ['topic:kids', 'birthday', 'kids party', 'balloon garland', 'blue', 'boy'], {
    kicker: 'Come play!', head: 'Oliver is five', sub: 'Games, cupcakes and a magic show in the garden.',
    date: 'Saturday, 10 July 2027', time: '2:00 PM', place: '9 Linden Drive, Riverton', cta: 'RSVP · ' + P, labels: { script: '' },
  }),
  iv('iv4d-bday-disco-40', 'd4Disco', 'dusk', 'bebas-inter', '40th birthday disco party invitation', ['topic:celebration', 'birthday', '40th birthday', 'disco', 'dance party', 'night'], {
    kicker: 'Dance floor is open', head: "Marcus is 40 — let's boogie", sub: 'Seventies outfits strongly encouraged.',
    date: 'Saturday, 4 September 2027', time: '9 PM till late', place: 'Starlight Hall, Northgate', cta: 'RSVP · ' + P,
  }),
  iv('iv4d-bday-ticket-21', 'd4InvTicket', 'crimson', 'alfa-worksans', '21st birthday ticket invitation', ['topic:celebration', 'birthday', '21st birthday', 'ticket', 'retro', 'party'], {
    kicker: 'Admit one', head: "Jade's 21st", sub: 'One night only. Live band, late kitchen, no plus-ones required.',
    date: 'Sat 23 Oct', time: '8 PM', place: 'The Loft, Dock Rd', cta: 'Show this at the door',
  }),
  iv('iv4d-bday-surprise', 'd4Confetti', 'lime', 'bebas-inter', 'Surprise birthday party invitation', ['topic:celebration', 'birthday', 'surprise party', 'secret', 'bold', 'confetti'], {
    kicker: "Shh… it's a surprise", head: 'Surprise party for Dev', sub: 'Arrive by 7:30 sharp and hide your car around the corner.',
    date: 'Fri 15 Oct', time: '7:30 PM', place: 'Dev & Rina\'s flat', labels: { upper: '1' },
  }),
  /* ---- parties ---- */
  iv('iv4d-party-disco-nye', 'd4Disco', 'midnight', 'montserrat-opensans', 'Disco dance party invitation', ['topic:music', 'party', 'dance party', 'disco', 'night out', 'club'], {
    kicker: 'Saturday night fever', head: 'Disco Ball at No. 12', sub: 'Glitter, grooves and a playlist voted by you.',
    date: 'Saturday, 13 November 2027', time: '9:00 PM', place: '12 Arbor Street, Lakeview', cta: 'Text to RSVP',
  }),
  iv('iv4d-party-cocktail', 'd4Envelope', 'emerald', 'cormorant-vibes', 'Cocktail party invitation (envelope)', ['topic:celebration', 'cocktail party', 'evening', 'elegant', 'drinks', 'soirée'], {
    kicker: 'An evening soirée', head: 'Cocktails & Conversation', sub: 'Dress: festive. Bring your best story.',
    date: 'Friday, 19 November', time: '7 PM', place: 'The Winters, 4 Linden Square', cta: 'RSVP by 10 Nov',
  }),
  iv('iv4d-party-housewarm', 'd4ArchGarden', 'terracotta', 'dmserif-dmsans', 'Housewarming party invitation', ['topic:lifestyle', 'housewarming', 'new home', 'party', 'earthy', 'home'], {
    kicker: 'We moved!', head: 'Housewarming at the Patels', sub: 'Come see the new place, bring your appetite, leave the gifts.',
    date: 'Saturday, 8 May 2027', time: '5:00 PM', place: '27 Orchard Road, Riverton', cta: 'RSVP · ' + P, labels: { photo: 'homes' },
  }),
  iv('iv4d-party-dinner', 'd4PhotoWave', 'paper', 'playfair-lato', 'Dinner party invitation (photo)', ['topic:food', 'dinner party', 'supper club', 'friends', 'food', 'photo'], {
    kicker: 'Supper club', head: 'Long Table Dinner', sub: 'Five courses, one big table and good company.',
    date: 'Saturday, 2 October 2027', time: '7:30 PM', place: 'The Barn at Fernhill', cta: 'Seats are limited', labels: { photo: 'food' },
  }),
  iv('iv4d-party-bbq', 'd4Confetti', 'coral', 'alfa-worksans', 'Summer barbecue party invitation', ['topic:food', 'barbecue', 'bbq', 'summer party', 'backyard', 'cookout'], {
    kicker: 'Fire up the grill', head: 'Backyard BBQ Bash', sub: 'Burgers, corn, lemonade and lawn games.',
    date: 'Sat 17 July', time: '3 PM', place: '14 Hill Crescent',
  }),
  iv('iv4d-party-retire', 'd4Timeline', 'ocean', 'poppins-dmsans', 'Retirement party invitation (program)', ['topic:business', 'retirement', 'farewell', 'party', 'office', 'program'], {
    kicker: 'After 32 brilliant years', head: 'Happy Retirement, Linda!', date: 'Friday, 25 June 2027', place: 'Harbour Club, Port Ellery',
    items: ['5:00 PM|Welcome drinks|Terrace bar', '6:00 PM|Speeches & stories|Bring a tissue', '7:00 PM|Dinner|Three courses', '8:30 PM|Cake and dancing'], cta: 'RSVP to the office',
  }),
  iv('iv4d-party-holiday', 'd4InvTicket', 'forest', 'cinzel-garamond', 'Holiday party ticket invitation', ['topic:celebration', 'holiday party', 'christmas party', 'office party', 'winter', 'ticket'], {
    kicker: 'Holiday party pass', head: 'Winter Wonder Night', sub: 'Dinner, music and the annual ugly-sweater contest.',
    date: 'Fri 17 Dec', time: '7 PM', place: 'Glasshouse Hall', cta: 'Plus-ones welcome',
  }),
  iv('iv4d-party-bridal', 'd4FloralFrame', 'blush', 'cormorant-vibes', 'Bridal shower invitation (florals)', ['topic:love', 'bridal shower', 'bride to be', 'florals', 'pink', 'elegant'], {
    kicker: 'Please join us for a bridal shower honouring', head: 'Isabella Moore', sub: 'Tea, sandwiches and a little bit of champagne.',
    date: 'Saturday, 15 May 2027', time: '1:00 PM', place: 'Rosewood Tea Rooms, Riverton', cta: 'RSVP to Grace · ' + P,
  }),
  iv('iv4d-party-engage', 'd4Crest', 'ivory', 'cinzel-garamond', 'Engagement party invitation (crest)', ['topic:love', 'engagement party', 'engaged', 'monogram', 'formal', 'gold'], {
    kicker: 'Please join us to celebrate the engagement of', head: 'Hannah & James', sub: 'Drinks and canapés on the terrace.',
    date: 'Saturday, 3 April 2027', time: '6:00 PM', place: 'The Orangery, Lakeview', cta: 'RSVP by 20 March', labels: { mono: 'H&J' },
  }),
  iv('iv4d-party-tea', 'd4FloralFrame', 'mint', 'tiro-cormorant', 'Garden tea party invitation', ['topic:lifestyle', 'tea party', 'garden party', 'afternoon tea', 'florals', 'spring'], {
    kicker: 'You are invited to', head: 'Afternoon Tea in the Garden', sub: 'Scones, roses and fine china. Hats encouraged.',
    date: 'Sunday, 23 May 2027', time: '3:00 PM', place: 'Ivy Cottage, 2 Mill Lane', cta: 'Reply to Evelyn', labels: { flat: '1' },
  }),
  /* ---- corporate ---- */
  iv('iv4d-corp-gala', 'd4CorpSplit', 'royal', 'jakarta-jakarta', 'Corporate gala dinner invitation', ['topic:business', 'corporate event', 'gala', 'awards night', 'company dinner', 'professional'], {
    brand: 'Northwind Logistics', kicker: 'You are invited', head: 'Annual Gala & Awards Night', sub: 'Celebrating a record year with our people and partners.',
    items: ['6:30 PM|Reception & networking', '7:30 PM|Dinner service', '8:45 PM|Excellence awards', '10:00 PM|Live music'], date: 'Thursday, 9 December 2027', place: 'Grand Atrium, Northgate', cta: 'RSVP at northwind.example/gala',
  }),
  iv('iv4d-corp-launch', 'd4CorpSplit', 'lime', 'grotesk-plex', 'Product launch event invitation', ['topic:technology', 'product launch', 'corporate event', 'tech', 'launch party', 'startup'], {
    brand: 'Brightloop', kicker: 'Launch event', head: 'Meet Loop One', sub: 'Live demos, the team behind it and a few surprises.',
    items: ['6:00 PM|Doors open', '6:30 PM|Keynote', '7:15 PM|Hands-on demos'], date: 'Wednesday, 14 April 2027', time: '6:00 PM', place: 'Dock 5 Studios, Riverton', cta: 'Register · brightloop.example',
  }),
  iv('iv4d-corp-conf', 'd4Timeline', 'slate', 'jakarta-jakarta', 'Conference day program invitation', ['topic:business', 'conference', 'agenda', 'program', 'corporate event', 'summit'], {
    kicker: 'Leaders Summit 2027', head: 'Building teams that last', date: '22 September 2027', place: 'Lakeview Convention Centre',
    items: ['9:00|Registration & coffee', '9:30|Opening keynote|Rina Okafor, Field & Co.', '11:00|Panel: hybrid work that works', '13:00|Lunch & networking', '14:30|Workshops|Choose one of three tracks', '17:00|Closing drinks'], cta: 'Register now',
  }),
  iv('iv4d-corp-network', 'd4CorpSplit', 'ocean', 'poppins-dmsans', 'Networking evening invitation', ['topic:business', 'networking', 'meetup', 'corporate event', 'professional', 'evening'], {
    brand: 'Riverton Chamber of Commerce', kicker: 'Members & guests', head: 'Business After Hours', sub: 'Meet local founders over drinks and small plates.',
    date: 'Tuesday, 18 May 2027', time: '6:00 – 8:30 PM', place: 'The Mill Rooftop, Riverton', cta: 'Free for members',
  }),
  iv('iv4d-corp-anniv', 'd4Crest', 'forest', 'cinzel-garamond', 'Company anniversary celebration invitation', ['topic:business', 'company anniversary', 'corporate event', 'milestone', 'formal', 'gold'], {
    kicker: 'Twenty-five years of Harlow & Finch', head: 'Anniversary Reception', sub: 'Join our partners and staff for an evening of thanks.',
    date: 'Friday, 1 October 2027', time: '7:00 PM', place: 'The City Museum, Northgate', cta: 'RSVP by 15 September', labels: { mono: '25' },
  }),
  iv('iv4d-corp-awards', 'd4InvTicket', 'royal', 'bebas-inter', 'Awards night ticket invitation', ['topic:business', 'awards', 'ceremony', 'ticket', 'corporate event', 'night'], {
    kicker: 'VIP pass', head: 'Northgate Small Business Awards', sub: 'Black tie optional. Red carpet from 7 PM.',
    date: 'Sat 6 Nov', time: '7 PM', place: 'Civic Hall', cta: 'Table 12',
  }),
  iv('iv4d-corp-photo', 'd4PhotoWave', 'sky', 'jakarta-jakarta', 'Team offsite invitation (photo)', ['topic:business', 'team building', 'offsite', 'retreat', 'corporate event', 'nature'], {
    kicker: 'Team offsite', head: 'Two days by the lake', sub: 'Strategy in the morning, kayaks in the afternoon.',
    date: '12–13 May 2027', place: 'Pine Lodge, Lakeview', cta: 'Pack walking shoes', labels: { photo: 'mountain' },
  }),
  /* ---- more celebrations ---- */
  iv('iv4d-baptism', 'd4ArchGarden', 'sky', 'cormorant-vibes', 'Christening invitation (garden arch)', ['topic:religion', 'christening', 'baptism', 'baby', 'church', 'soft'], {
    kicker: 'Please join us for the christening of', head: 'Thomas James Hale', sub: 'Followed by lunch at the family home.',
    date: 'Sunday, 16 May 2027', time: '11:00 AM', place: 'St. Aidan\'s, Riverton', cta: 'RSVP to Kate', labels: { script: '1' },
  }),
  iv('iv4d-reunion', 'd4Timeline', 'terracotta', 'alfa-worksans', 'Family reunion invitation (schedule)', ['topic:kids', 'family reunion', 'family', 'picnic', 'summer', 'schedule'], {
    kicker: 'The Okafor family reunion', head: 'Together again', date: 'Saturday, 7 August 2027', place: 'Willow Park, Pavilion B',
    items: ['11:00|Arrivals & name tags', '12:30|Picnic lunch|Bring a dish to share', '14:00|Family photo', '15:00|Games for all ages', '18:00|Barbecue dinner'], cta: 'Reply to Auntie Joy',
  }),
  iv('iv4d-farewell', 'd4Envelope', 'ocean', 'playfair-lato', 'Farewell party invitation', ['topic:lifestyle', 'farewell party', 'going away', 'goodbye', 'friends', 'envelope'], {
    kicker: 'Bon voyage', head: 'Farewell, Elena', sub: 'Before she flies off to Lisbon, let\'s send her off properly.',
    date: 'Friday, 28 May', time: '7 PM', place: 'Harbour Tap Room', cta: 'See you there',
  }),
  iv('iv4d-sweet16', 'd4BalloonArch', 'lavender', 'fredoka-nunito', 'Sweet sixteen party invitation', ['topic:celebration', 'sweet 16', 'birthday', 'teen party', 'purple', 'balloons'], {
    kicker: 'Sweet sixteen', head: 'Mia turns 16', sub: 'Pizza, karaoke and a sleepover for the brave.',
    date: 'Saturday, 18 September 2027', time: '6:00 PM', place: '33 Rowan Way, Lakeview', cta: 'RSVP · ' + P,
  }),
  iv('iv4d-graduation-arch', 'd4ArchGarden', 'ivory', 'cinzel-garamond', 'Graduation dinner invitation (photo arch)', ['topic:education', 'graduation', 'dinner', 'university', 'formal', 'photo'], {
    kicker: 'Please join us to honour', head: 'Grace Liu, BA (Hons)', sub: 'A celebration dinner with family and friends.',
    date: 'Saturday, 26 June 2027', time: '6:30 PM', place: 'The Library Bar, Northgate', cta: 'RSVP by 15 June', labels: { photo: 'books' },
  }),
];

export const W4D_WEDDING: Entry[] = [
  wd('wd4d-floral-blush', 'd4FloralFrame', 'blush', 'cormorant-vibes', 'Floral wedding invitation (blush roses)', ['topic:love', 'wedding', 'roses', 'florals', 'romantic', 'botanical'], {
    kicker: 'Together with their families', head: 'Amelia & Noah', sub: 'request the pleasure of your company at the celebration of their marriage',
    date: 'Saturday, the twelfth of June 2027', time: 'at four in the afternoon', place: 'Rosewood Manor, Riverton', cta: 'RSVP by 1 May',
  }),
  wd('wd4d-floral-sage', 'd4FloralFrame', 'paper', 'tiro-cormorant', 'Sage greenery wedding invitation', ['topic:love', 'wedding', 'greenery', 'eucalyptus', 'rustic', 'botanical'], {
    kicker: 'Please join us for the wedding of', head: 'Clara & Ben', sub: 'Dinner and dancing to follow',
    date: 'Saturday, 18 September 2027', time: '3:00 PM', place: 'Old Mill Barn, Fernhill', cta: 'Reply by 1 August', labels: { flat: '1', sf: 'allura' },
  }),
  wd('wd4d-floral-night', 'd4FloralFrame', 'royal', 'cormorant-vibes', 'Navy and gold floral wedding invitation', ['topic:elegant', 'wedding', 'navy', 'gold', 'evening wedding', 'florals'], {
    kicker: 'The honour of your presence is requested at the marriage of', head: 'Sofia & Daniel', sub: 'Black tie optional',
    date: 'Friday, 8 October 2027', time: 'Half past six in the evening', place: 'The Grand Conservatory, Northgate', cta: 'RSVP online',
  }),
  wd('wd4d-floral-terra', 'd4FloralFrame', 'terracotta', 'playfair-lato', 'Boho terracotta wedding invitation', ['topic:love', 'wedding', 'boho', 'terracotta', 'autumn wedding', 'florals'], {
    kicker: 'With joy in our hearts', head: 'Maya & Luca', sub: 'invite you to celebrate their wedding under the old oak',
    date: '23 October 2027', time: '2:30 PM', place: 'Hollow Oak Farm, Lakeview', cta: 'RSVP by 15 September', labels: { sf: 'parisienne' },
  }),
  wd('wd4d-crest-ivory', 'd4Crest', 'ivory', 'cinzel-garamond', 'Monogram crest wedding invitation', ['topic:elegant', 'wedding', 'monogram', 'crest', 'formal', 'classic'], {
    kicker: 'The Bennett family invites you to the wedding of', head: 'Eleanor & William',
    date: 'Saturday, the fifth of June 2027', time: 'at three o\'clock', place: 'St. Mary\'s Chapel, Riverton', cta: 'Reception to follow', labels: { mono: 'E&W' },
  }),
  wd('wd4d-crest-emerald', 'd4Crest', 'emerald', 'cinzel-garamond', 'Emerald monogram wedding invitation', ['topic:elegant', 'wedding', 'emerald', 'gold', 'monogram', 'luxury'], {
    kicker: 'Together with their families', head: 'Aisha & Omar', sub: 'invite you to share in the joy of their wedding',
    date: 'Friday, 16 July 2027', time: '7:00 PM', place: 'Palm Court Hotel, Port Ellery', cta: 'Kindly reply by 20 June', labels: { mono: 'A&O' },
  }),
  wd('wd4d-crest-mono', 'd4Crest', 'mono', 'playfair-lato', 'Minimal black and white wedding invitation', ['topic:minimal', 'wedding', 'minimal', 'black and white', 'modern', 'monogram'], {
    kicker: 'You are invited to the wedding of', head: 'Ruth & Isaac', sub: 'Ceremony, dinner, dancing.',
    date: '04.09.2027', time: '5 PM', place: 'Gallery Nine, Northgate', cta: 'RSVP · ruthandisaac.example', labels: { mono: 'R I', sf: 'pinyon-script' },
  }),
  wd('wd4d-arch-garden', 'd4ArchGarden', 'blush', 'cormorant-vibes', 'Garden wedding invitation (arch illustration)', ['topic:love', 'wedding', 'garden wedding', 'spring', 'tulips', 'illustration'], {
    kicker: 'Please join us for the garden wedding of', head: 'Emma & Jack', sub: '',
    date: 'Saturday, 24 April 2027', time: '1:00 PM', place: 'Fernhill Gardens, Riverton', cta: 'RSVP by 1 March', labels: { script: '1' },
  }),
  wd('wd4d-arch-photo', 'd4ArchGarden', 'ivory', 'cormorant-vibes', 'Photo arch wedding invitation', ['topic:love', 'wedding', 'photo', 'arch', 'modern', 'elegant'], {
    kicker: 'We are getting married', head: 'Leah & Marcus', sub: '',
    date: 'Saturday, 11 September 2027', time: '4:00 PM', place: 'Lakeside Pavilion, Lakeview', cta: 'leahandmarcus.example', labels: { photo: 'wedding', script: '1' },
  }),
  wd('wd4d-arch-flowers', 'd4ArchGarden', 'paper', 'playfair-lato', 'Spring wedding invitation (flower photo)', ['topic:love', 'wedding', 'spring wedding', 'flowers', 'photo', 'arch'], {
    kicker: 'Save our day', head: 'Nina & Tom', sub: 'A small wedding in the walled garden',
    date: 'Saturday, 15 May 2027', time: '2:00 PM', place: 'Walled Garden, Ivy House', cta: 'RSVP by 1 April', labels: { photo: 'flowers' },
  }),
  wd('wd4d-envelope-wine', 'd4Envelope', 'crimson', 'cormorant-vibes', 'Burgundy envelope wedding invitation', ['topic:love', 'wedding', 'burgundy', 'wax seal', 'envelope', 'romantic'], {
    kicker: 'With love', head: 'Grace & Henry', sub: 'invite you to their wedding',
    date: 'Saturday, 20 November 2027', time: '3 PM', place: 'Ashford Hall', cta: 'RSVP by 15 Oct',
  }),
  wd('wd4d-envelope-blush', 'd4Envelope', 'blush', 'tiro-cormorant', 'Blush envelope wedding invitation', ['topic:love', 'wedding', 'blush', 'envelope', 'wax seal', 'soft'], {
    kicker: 'Please join us for the wedding of', head: 'Lily & Sam', sub: '',
    date: 'Saturday, 7 August 2027', time: '4 PM', place: 'Seaside Chapel, Port Ellery', cta: 'RSVP by 1 July', labels: { sf: 'alex-brush' },
  }),
  wd('wd4d-envelope-sky', 'd4Envelope', 'sky', 'playfair-lato', 'Dusty blue envelope wedding invitation', ['topic:love', 'wedding', 'dusty blue', 'envelope', 'wax seal', 'classic'], {
    kicker: 'The wedding of', head: 'Olivia & Ethan', sub: 'Dinner and dancing to follow',
    date: 'Saturday, 9 October 2027', time: '5 PM', place: 'Bluewater Inn', cta: 'RSVP online', labels: { sf: 'great-vibes' },
  }),
  wd('wd4d-save-blush', 'd4SaveDate', 'blush', 'cormorant-vibes', 'Save the date card with calendar', ['topic:love', 'wedding', 'save the date', 'calendar', 'heart', 'romantic'], {
    head: 'Amelia & Noah', sub: 'Formal invitation to follow', place: 'Rosewood Manor, Riverton', labels: { ym: '2027-06', day: '12' },
  }),
  wd('wd4d-save-mono', 'd4SaveDate', 'mono', 'dmserif-dmsans', 'Minimal save the date (calendar)', ['topic:minimal', 'wedding', 'save the date', 'calendar', 'minimal', 'modern'], {
    head: 'Ruth & Isaac', sub: 'are getting married', place: 'Northgate', note: 'Invitation to follow', labels: { ym: '2027-09', day: '4', sf: 'allura' },
  }),
  wd('wd4d-save-ocean', 'd4SaveDate', 'ocean', 'playfair-lato', 'Beach wedding save the date', ['topic:travel', 'wedding', 'save the date', 'beach wedding', 'destination', 'teal'], {
    head: 'Priya & Arjun', sub: 'Destination wedding by the sea', place: 'Coral Bay, Port Ellery', note: 'Details and hotel blocks soon', labels: { ym: '2027-11', day: '20', sf: 'sacramento' },
  }),
  wd('wd4d-save-terra', 'd4SaveDate', 'terracotta', 'dmserif-dmsans', 'Autumn save the date (calendar)', ['topic:love', 'wedding', 'save the date', 'autumn', 'calendar', 'earthy'], {
    head: 'Maya & Luca', sub: 'Keep the date free', place: 'Hollow Oak Farm', labels: { ym: '2027-10', day: '23', sf: 'parisienne' },
  }),
  wd('wd4d-program-ivory', 'd4Timeline', 'ivory', 'cinzel-garamond', 'Wedding day program (timeline)', ['topic:love', 'wedding', 'wedding program', 'order of the day', 'timeline', 'schedule'], {
    kicker: 'The order of the day', head: 'Eleanor & William', date: '5 June 2027', place: 'St. Mary\'s Chapel', labels: { script: '1' },
    items: ['3:00 PM|Ceremony|St. Mary\'s Chapel', '4:00 PM|Drinks & photos|Chapel lawn', '5:30 PM|Wedding breakfast|The Long Hall', '7:30 PM|Speeches & cake', '8:00 PM|First dance'],
  }),
  wd('wd4d-program-sage', 'd4Timeline', 'mint', 'tiro-cormorant', 'Wedding weekend schedule', ['topic:love', 'wedding', 'wedding weekend', 'schedule', 'itinerary', 'green'], {
    kicker: 'Wedding weekend', head: 'Clara & Ben', date: '17–19 September 2027', place: 'Old Mill Barn, Fernhill', labels: { script: '1', sf: 'allura' },
    items: ['Fri 7 PM|Welcome drinks|The Mill Tavern', 'Sat 3 PM|Ceremony|Orchard lawn', 'Sat 6 PM|Dinner & dancing|The Barn', 'Sun 11 AM|Farewell brunch|Garden terrace'],
  }),
  wd('wd4d-photo-wave', 'd4PhotoWave', 'blush', 'cormorant-vibes', 'Photo wedding invitation (wave)', ['topic:love', 'wedding', 'photo', 'modern', 'romantic', 'flowers'], {
    kicker: 'We said yes', head: 'Hannah & James', sub: 'Join us as we say I do',
    date: 'Saturday, 3 July 2027', time: '4 PM', place: 'The Orangery, Lakeview', cta: 'RSVP by 1 June', labels: { photo: 'flowers', script: '1' },
  }),
  wd('wd4d-photo-wave-ivory', 'd4PhotoWave', 'ivory', 'cinzel-garamond', 'Classic photo wedding invitation', ['topic:elegant', 'wedding', 'photo', 'classic', 'ivory', 'formal'], {
    kicker: 'The wedding of', head: 'Victoria & Edward', sub: 'Reception at the Grand Hotel',
    date: 'Saturday, 14 August 2027', time: '2 PM', place: 'Cathedral of St. Paul, Northgate', cta: 'RSVP by 1 July', labels: { photo: 'wedding' },
  }),
  wd('wd4d-rehearsal', 'd4Envelope', 'forest', 'cormorant-vibes', 'Rehearsal dinner invitation', ['topic:love', 'wedding', 'rehearsal dinner', 'dinner', 'green', 'envelope'], {
    kicker: 'Rehearsal dinner', head: 'Emma & Jack', sub: 'Please join us the night before the wedding.',
    date: 'Friday, 23 April', time: '7 PM', place: 'Fernhill Inn', cta: 'Reply to Susan',
  }),
  wd('wd4d-elope', 'd4BalloonArch', 'candy', 'cormorant-vibes', 'We eloped! party invitation', ['topic:love', 'wedding', 'elopement', 'party', 'pink', 'balloons'], {
    kicker: 'We eloped!', head: 'Party for Zoe & Kai', sub: 'We said I do in Lisbon. Now let\'s celebrate with you.',
    date: 'Saturday, 9 October 2027', time: '7 PM', place: 'The Glasshouse, Riverton', cta: 'No gifts, just dancing', labels: { script: '1' },
  }),
  wd('wd4d-disco-reception', 'd4Disco', 'dusk', 'cormorant-vibes', 'Wedding reception party invitation (disco)', ['topic:love', 'wedding', 'reception', 'dance party', 'evening', 'disco'], {
    kicker: 'Evening reception', head: 'Dance with Leah & Marcus', sub: 'Join us after the ceremony for dinner and dancing.',
    date: 'Saturday, 11 September', time: '8 PM', place: 'Lakeside Pavilion', cta: 'RSVP online', labels: { script: '1' },
  }),
  wd('wd4d-ticket', 'd4InvTicket', 'blush', 'dmserif-dmsans', 'Wedding ticket-style invitation', ['topic:love', 'wedding', 'ticket', 'admit two', 'playful', 'modern'], {
    kicker: 'Admit two', head: 'The wedding of Ava & Leo', sub: 'Love, food, dancing. Repeat.',
    date: 'Sat 12 June', time: '4 PM', place: 'Riverside Hall', cta: 'Kindly reply by 1 May',
  }),
];
