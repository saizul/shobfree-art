/** W4-D seasonal templates: Valentine's Day, Christmas, Halloween, Thanksgiving, New Year. English, original copy. */
import type { Entry } from '../catalog.ts';
import { dd } from './w4d-def.ts';

const va = dd('valentine');
const xm = dd('christmas');
const hw = dd('halloween');
const tg = dd('thanksgiving');
const ny = dd('new-year');
const V = (...t: string[]) => ['topic:love', 'romantic', 'hearts', ...t];

export const W4D_VALENTINE: Entry[] = [
  va('va4d-grid-blush', 'd4HeartGrid', 'blush', 'cormorant-vibes', "Valentine's greeting (heart pattern)", V('greeting', 'pink', 'card'), {
    kicker: 'Happy Valentine\'s Day', head: 'You have my whole heart', sub: 'Today, tomorrow and all the ordinary days in between.', labels: { script: '1' },
  }),
  va('va4d-grid-candy-story', 'd4HeartGrid', 'candy', 'fredoka-nunito', "Valentine's story (heart pattern)", V('story', 'cute', 'pastel'), {
    kicker: 'Be my valentine?', head: 'Will you be mine?', sub: 'Tap yes. There is no other button.', labels: { script: '' },
  }, 'story'),
  va('va4d-grid-crimson-card', 'd4HeartGrid', 'crimson', 'cinzel-garamond', "Valentine's card 5x7 (heart pattern)", V('card', 'red', 'elegant'), {
    kicker: 'To my love', head: 'Forever & always', sub: 'Thank you for every cup of tea you made without being asked.', labels: { script: '1', sf: 'pinyon-script' },
  }, 'invitation-5x7'),
  va('va4d-note-blush', 'd4LoveNote', 'blush', 'poppins-dmsans', 'Handwritten love note post', V('love note', 'handwritten', 'notepaper'), {
    kicker: 'Dear you,', head: 'I like you a latte', sub: 'Every morning is better because you are in it. Coffee date on Sunday?', author: '— Sam',
  }),
  va('va4d-note-sky-story', 'd4LoveNote', 'sky', 'poppins-dmsans', 'Love note story (notepaper)', V('love note', 'handwritten', 'story'), {
    kicker: 'A note for you', head: 'Still my favourite person', sub: 'Ten years, two cities, one very loud cat. I would do it all again.', author: '— J.',
  }, 'story'),
  va('va4d-note-lav-card', 'd4LoveNote', 'lavender', 'poppins-dmsans', 'Love note card 5x7', V('love note', 'handwritten', 'card'), {
    kicker: 'Hey you,', head: 'Thanks for being my person', sub: 'For the road trips, the bad jokes and the way you always save me the last bite.', author: 'Love, M.', labels: { sf: 'homemade-apple' },
  }, 'invitation-5x7'),
  va('va4d-balloons-coral', 'd4HeartBalloons', 'coral', 'dmserif-dmsans', "Valentine's heart balloons post", V('balloons', 'greeting', 'coral'), {
    kicker: 'Sending love', head: 'Happy Valentine\'s Day', sub: 'A little love goes a long way.',
  }),
  va('va4d-balloons-candy-story', 'd4HeartBalloons', 'candy', 'baloo-fredoka', 'Heart balloons story', V('balloons', 'story', 'cute'), {
    kicker: 'February 14', head: 'Love is in the air', sub: 'Swipe up for our Valentine gift guide.', cta: 'Shop gifts',
  }, 'story'),
  va('va4d-balloons-galentine', 'd4HeartBalloons', 'lavender', 'fredoka-nunito', "Galentine's Day party post", ['topic:celebration', "galentine's day", 'friends', 'party', 'hearts', 'girls night'], {
    kicker: 'Galentine\'s brunch', head: 'Waffles before fellas', sub: 'Brunch with the girls, matching sweaters optional.', date: 'Sat 13 Feb', time: '11 AM', place: 'Bloom Café',
  }),
  va('va4d-coupon-red', 'd4LoveCoupon', 'crimson', 'playfair-lato', 'Love coupon (breakfast in bed)', V('love coupon', 'coupon', 'gift idea'), {
    kicker: 'Love coupon', head: 'Good for one breakfast in bed', sub: 'Pancakes, coffee and no alarm clock.', note: 'Valid any lazy Sunday. No expiry.', labels: { no: 'No. 01' },
  }),
  va('va4d-coupon-candy-story', 'd4LoveCoupon', 'candy', 'fredoka-nunito', 'Love coupon story (movie night)', V('love coupon', 'story', 'movie night'), {
    kicker: 'Love coupon', head: 'One movie night, you pick', sub: 'Snacks included. Phones off.', note: 'Redeem with a kiss. Non-transferable.', labels: { no: 'No. 07' },
  }, 'story'),
  va('va4d-coupon-blush-card', 'd4LoveCoupon', 'blush', 'cormorant-vibes', 'Love coupon card 5x7 (dinner date)', V('love coupon', 'card', 'date night'), {
    kicker: 'This coupon entitles you to', head: 'A candlelit dinner for two', sub: 'Cooked by me. Washing up also by me.', note: 'Valid all year · please book 24 hours ahead', labels: { no: 'No. 14', script: '1' },
  }, 'invitation-5x7'),
  va('va4d-rose-ivory', 'd4RoseStem', 'ivory', 'cormorant-vibes', 'Elegant rose valentine card', V('rose', 'elegant', 'floral'), {
    kicker: 'For you', head: 'My love', sub: 'In every lifetime, I would find you.',
  }),
  va('va4d-rose-paper-story', 'd4RoseStem', 'paper', 'tiro-cormorant', 'Single rose valentine story', V('rose', 'story', 'minimal'), {
    kicker: 'Happy Valentine\'s Day', head: 'Always you', sub: 'Roses are lovely. You are lovelier.',
  }, 'story'),
  va('va4d-rose-blush-card', 'd4RoseStem', 'blush', 'cormorant-vibes', "Rose valentine's card 5x7", V('rose', 'card', 'romantic'), {
    kicker: 'With all my love', head: 'Be mine', sub: 'Let me bring you flowers every Friday for the rest of our lives.', labels: { sf: 'alex-brush' },
  }, 'invitation-5x7'),
  va('va4d-rose-florist', 'd4RoseStem', 'crimson', 'playfair-lato', "Florist Valentine's roses promo", ['topic:ecommerce', 'florist', 'roses', 'valentine sale', 'order now', 'flower delivery'], {
    kicker: 'Petal Post florist', head: 'Red roses, delivered', sub: 'Order by 12 February for same-day delivery on the 14th.', cta: 'petalpost.example',
  }),
  va('va4d-photo-heart', 'd4PhotoHeart', 'blush', 'cormorant-vibes', 'Photo heart valentine post', V('photo', 'couple', 'memories'), {
    kicker: 'Two years of us', head: 'Happy anniversary of our first date', sub: 'Same bench, same coffee, same silly grin.', labels: { photo: 'flowers' },
  }),
  va('va4d-photo-heart-story', 'd4PhotoHeart', 'candy', 'fredoka-nunito', 'Photo heart valentine story', V('photo', 'story', 'flowers'), {
    kicker: 'Happy Valentine\'s Day', head: 'Love you to bits', sub: 'Add your favourite photo of the two of you.', labels: { photo: 'flowers' },
  }, 'story'),
  va('va4d-photo-heart-cafe', 'd4PhotoHeart', 'coral', 'dmserif-dmsans', "Café Valentine's dessert promo", ['topic:food', 'cafe', 'valentine special', 'dessert', 'promo', 'hearts'], {
    kicker: 'Crumb Club Café', head: 'Sweet on you', sub: 'Heart-shaped tarts and two hot chocolates for $12, 10–14 Feb.', cta: 'Order ahead', labels: { photo: 'bakery' },
  }),
  va('va4d-big-sale', 'd4BigHeart', 'crimson', 'montserrat-opensans', "Valentine's sale post (big heart)", ['topic:ecommerce', 'valentine sale', 'discount', 'sale', 'hearts', 'shop'], {
    kicker: 'Valentine sale', head: '25% off', head2: 'Everything', sub: 'Gifts they will love. Ends Sunday at midnight.', cta: 'Shop now · lumen.example',
  }),
  va('va4d-big-sale-story', 'd4BigHeart', 'candy', 'anton-roboto', "Valentine's flash sale story", ['topic:ecommerce', 'valentine sale', 'flash sale', 'story', 'hearts', 'discount'], {
    kicker: '48 hours only', head: 'Love deals', head2: 'Up to 40% off', sub: 'Jewellery, candles and chocolate boxes.', cta: 'Swipe up',
  }, 'story'),
  va('va4d-big-dinner', 'd4BigHeart', 'blush', 'cormorant-vibes', "Valentine's dinner at a restaurant", ['topic:food', 'restaurant', 'valentine dinner', 'date night', 'menu', 'romantic'], {
    kicker: 'Saffron Table presents', head: 'Dinner for two', head2: 'Five courses · $95', sub: 'Candlelight, live piano and a glass of bubbles on arrival.', date: 'Sun 14 Feb', time: 'From 6 PM', cta: 'Book a table', labels: { script: '1' },
  }),
  va('va4d-big-quote', 'd4BigHeart', 'lavender', 'playfair-lato', 'Love quote post (big heart)', V('quote', 'love quote', 'purple'), {
    kicker: 'Love note', head: 'Home is wherever you are', sub: 'Tag the person who feels like home.',
  }),
  va('va4d-envelope-letter', 'd4Envelope', 'crimson', 'cormorant-vibes', "Valentine's letter post (envelope)", V('love letter', 'envelope', 'wax seal'), {
    kicker: 'A letter for you', head: 'Be my valentine', sub: 'Inside: every reason I love you. It is a long list.', date: '14 February',
  }),
  va('va4d-envelope-blush-card', 'd4Envelope', 'blush', 'tiro-cormorant', "Valentine's card 5x7 (envelope)", V('love letter', 'card', 'envelope'), {
    kicker: 'Sealed with a kiss', head: 'XOXO', sub: 'Happy Valentine\'s Day to my favourite human.', labels: { sf: 'parisienne' },
  }, 'invitation-5x7'),
  va('va4d-confetti-party', 'd4Confetti', 'candy', 'alfa-worksans', "Valentine's party invitation (confetti)", ['topic:celebration', "valentine's party", 'party', 'confetti', 'hearts', 'invite'], {
    kicker: 'Anti-Valentine\'s party', head: 'Love yourself', sub: 'Pizza, karaoke and zero pressure. Singles and couples welcome.', date: 'Sat 14 Feb', time: '8 PM', place: 'The Loft, Dock Rd',
  }),
  va('va4d-disco-dance', 'd4Disco', 'dusk', 'cormorant-vibes', "Valentine's dance night invitation", ['topic:music', "valentine's dance", 'dance party', 'night', 'disco', 'date night'], {
    kicker: 'Valentine\'s dance', head: 'Love on the dance floor', sub: 'Live band, slow songs and a photo booth.', date: 'Sat 14 Feb', time: '8 PM', place: 'Starlight Hall', cta: 'Tickets $20 a couple', labels: { script: '1' },
  }),
  va('va4d-arch-photo-card', 'd4ArchGarden', 'blush', 'cormorant-vibes', "Valentine's photo arch card 5x7", V('photo', 'card', 'flowers'), {
    kicker: 'Happy Valentine\'s Day', head: 'To my sweetheart', sub: 'Every love story is beautiful, but ours is my favourite.', labels: { photo: 'flowers', script: '1' },
  }, 'invitation-5x7'),
  va('va4d-floral-card', 'd4FloralFrame', 'blush', 'cormorant-vibes', "Floral valentine's card 5x7", V('floral', 'card', 'roses'), {
    kicker: 'For my wife', head: 'I love you', sub: 'Thank you for choosing me, every single day.',
  }, 'invitation-5x7'),
  va('va4d-ticket-date', 'd4InvTicket', 'crimson', 'alfa-worksans', 'Date night ticket (valentine)', V('date night', 'ticket', 'admit two'), {
    kicker: 'Admit two', head: 'Date night', sub: 'Dinner, a film and a walk home the long way.', date: 'Fri 14 Feb', time: '7 PM', place: 'Our favourite spot',
  }, 'invitation-5x7'),
];

export const W4D_CHRISTMAS: Entry[] = [
  xm('xm4d-orn-emerald', 'd4Ornaments', 'emerald', 'cormorant-vibes', 'Christmas greeting (hanging ornaments)', ['topic:celebration', 'merry christmas', 'ornaments', 'greeting', 'green', 'gold'], {
    kicker: 'Season\'s greetings', head: 'Merry Christmas', sub: 'Wishing you warmth, wonder and a little extra rest.', labels: { script: '1' },
  }),
  xm('xm4d-orn-crimson-story', 'd4Ornaments', 'crimson', 'cinzel-garamond', 'Christmas story (ornaments)', ['topic:celebration', 'merry christmas', 'ornaments', 'story', 'red', 'festive'], {
    kicker: 'From our family to yours', head: 'Joy to all', sub: 'Merry Christmas and a peaceful new year.', labels: { script: '1', sf: 'pinyon-script' },
  }, 'story'),
  xm('xm4d-orn-sky-sale', 'd4Ornaments', 'sky', 'montserrat-opensans', 'Christmas sale post (ornaments)', ['topic:ecommerce', 'christmas sale', 'holiday sale', 'discount', 'blue', 'ornaments'], {
    kicker: 'Holiday sale', head: '30% off gifts', sub: 'Free gift wrap on every order until 20 December.', cta: 'Shop at lumen.example',
  }),
  xm('xm4d-village-royal', 'd4Village', 'royal', 'cormorant-vibes', 'Snowy village Christmas card', ['topic:celebration', 'merry christmas', 'winter village', 'snow', 'night', 'card'], {
    kicker: 'Merry Christmas', head: 'Peace on earth', sub: 'May your home be warm and your heart be light.', note: 'With love from the Hartley family', labels: { script: '1' },
  }),
  xm('xm4d-village-midnight-story', 'd4Village', 'midnight', 'playfair-lato', 'Winter village story', ['topic:celebration', 'happy holidays', 'winter village', 'snow', 'story', 'night'], {
    kicker: 'Happy holidays', head: 'Home for the holidays', sub: 'Our shop is closed 24–26 December. See you after the snow.', note: 'Maple & Moss, Riverton',
  }, 'story'),
  xm('xm4d-village-sky-market', 'd4Village', 'sky', 'alfa-worksans', 'Christmas market event post', ['topic:music', 'christmas market', 'winter fair', 'event', 'snow', 'village'], {
    kicker: 'Old Town Square', head: 'Winter Market', sub: 'Mulled cider, crafts and carol singers every weekend.', date: '4–19 Dec', time: '12 – 8 PM',
  }),
  xm('xm4d-holly-paper', 'd4Holly', 'paper', 'cormorant-vibes', 'Holly Christmas greeting', ['topic:elegant', 'merry christmas', 'holly', 'greeting', 'classic', 'card'], {
    kicker: 'Wishing you', head: 'A Merry Christmas', sub: 'and every happiness in the new year.',
  }),
  xm('xm4d-holly-forest-story', 'd4Holly', 'forest', 'cinzel-garamond', 'Holly Christmas story (green)', ['topic:elegant', 'merry christmas', 'holly', 'story', 'green', 'gold'], {
    kicker: 'Merry & bright', head: 'Season\'s greetings', sub: 'Thank you for a wonderful year together.', labels: { sf: 'great-vibes' },
  }, 'story'),
  xm('xm4d-holly-ivory-thanks', 'd4Holly', 'ivory', 'playfair-lato', 'Business holiday thank-you post', ['topic:business', 'holiday greeting', 'thank you', 'customers', 'holly', 'corporate'], {
    kicker: 'Harlow & Finch', head: 'Thank you for a wonderful year', sub: 'Our office is closed 24 Dec – 2 Jan. Happy holidays to you and yours.',
  }),
  xm('xm4d-sweater-crimson', 'd4Sweater', 'crimson', 'alfa-worksans', 'Ugly sweater party invitation', ['topic:celebration', 'ugly sweater party', 'christmas party', 'knit', 'red', 'invite'], {
    kicker: 'You are invited', head: 'Ugly Sweater Party', sub: 'Prizes for the loudest knit.', date: 'Fri 17 Dec', time: '7 PM', place: '14 Hill Crescent',
  }),
  xm('xm4d-sweater-emerald-story', 'd4Sweater', 'emerald', 'bebas-inter', 'Knit pattern holiday story', ['topic:celebration', 'happy holidays', 'knit pattern', 'story', 'green', 'cosy'], {
    kicker: 'Cosy season', head: 'Merry everything', sub: 'Hot cocoa, warm socks and good company.',
  }, 'story'),
  xm('xm4d-sweater-sky-sale', 'd4Sweater', 'royal', 'anton-roboto', 'Winter knitwear sale post', ['topic:fashion', 'knitwear', 'winter sale', 'sweaters', 'discount', 'pattern'], {
    kicker: 'Knit Society', head: 'Sweater weather sale', sub: 'Up to 50% off knitwear this weekend only.', cta: 'knitsociety.example',
  }),
  xm('xm4d-tree-forest', 'd4TreeStack', 'forest', 'cormorant-vibes', 'Christmas tree greeting post', ['topic:celebration', 'merry christmas', 'christmas tree', 'gifts', 'green', 'greeting'], {
    kicker: 'Merry Christmas', head: 'From our house to yours', sub: 'Love, the Okafor family', labels: { script: '1' },
  }),
  xm('xm4d-tree-paper-story', 'd4TreeStack', 'paper', 'dmserif-dmsans', 'Christmas tree story (gifts)', ['topic:celebration', 'christmas tree', 'gift guide', 'story', 'presents', 'shop'], {
    kicker: 'Gift guide', head: 'Under the tree', sub: 'Our favourite small-shop gifts under $30.', cta: 'See the list',
  }, 'story'),
  xm('xm4d-tree-midnight-event', 'd4TreeStack', 'midnight', 'poppins-dmsans', 'Tree lighting event post', ['topic:music', 'tree lighting', 'community event', 'christmas', 'night', 'free event'], {
    kicker: 'Community event', head: 'Tree Lighting Night', sub: 'Choir, cocoa and the big switch-on.', date: 'Fri 3 Dec', time: '6 PM', place: 'Riverton Green',
  }),
  xm('xm4d-timeline-party', 'd4Timeline', 'crimson', 'cinzel-garamond', 'Christmas party program', ['topic:business', 'office christmas party', 'program', 'schedule', 'holiday party', 'red'], {
    kicker: 'Holiday party', head: 'Northwind Winter Gala', date: 'Friday 17 December', place: 'Glasshouse Hall',
    items: ['6:30 PM|Mulled wine reception', '7:30 PM|Dinner|Three courses', '9:00 PM|Secret gift swap', '9:30 PM|Dancing until late'],
  }, 'story'),
  xm('xm4d-confetti-eve', 'd4Confetti', 'emerald', 'alfa-worksans', 'Christmas Eve dinner invitation post', ['topic:food', 'christmas eve', 'dinner', 'invite', 'family', 'festive'], {
    kicker: 'Christmas Eve', head: 'Dinner at Grandma\'s', sub: 'Roast, carols and a very competitive board game.', date: '24 Dec', time: '6 PM', place: '8 Pine Row',
  }),
];

export const W4D_HALLOWEEN: Entry[] = [
  hw('hw4d-moon-dusk', 'd4MoonBats', 'dusk', 'alfa-worksans', 'Halloween night greeting (moon and bats)', ['topic:celebration', 'happy halloween', 'bats', 'full moon', 'spooky', 'night'], {
    kicker: 'October 31', head: 'Happy Halloween', sub: 'Stay spooky, stay sweet.',
  }),
  hw('hw4d-moon-midnight-story', 'd4MoonBats', 'midnight', 'bebas-inter', 'Halloween party story (moon)', ['topic:celebration', 'halloween party', 'story', 'bats', 'moon', 'costume party'], {
    kicker: 'Costume party', head: 'Monster Mash', sub: 'Costumes required. Candy guaranteed.', date: 'Sat 30 Oct', time: '8 PM', place: 'The Loft', labels: { hf: 'luckiest-guy' },
  }, 'story'),
  hw('hw4d-moon-royal-walk', 'd4MoonBats', 'royal', 'playfair-lato', 'Ghost walk tour event post', ['topic:travel', 'ghost walk', 'night tour', 'halloween event', 'spooky', 'history'], {
    kicker: 'Old Town tours', head: 'Lantern Ghost Walk', sub: 'Ninety minutes of local legends after dark.', date: 'Every Fri in October', time: '8 PM', cta: 'Book at oldtown.example',
  }),
  hw('hw4d-pumpkin-dusk', 'd4PumpkinRow', 'dusk', 'alfa-worksans', "Jack-o'-lantern Halloween post", ['topic:celebration', 'happy halloween', 'jack o lantern', 'pumpkins', 'orange', 'night'], {
    kicker: 'Trick or treat', head: 'Happy Halloween', sub: 'Glow up, carve out, have fun.', labels: { hf: 'luckiest-guy' },
  }),
  hw('hw4d-pumpkin-lime-story', 'd4PumpkinRow', 'lime', 'bebas-inter', 'Pumpkin carving night story', ['topic:kids', 'pumpkin carving', 'family event', 'story', 'halloween', 'workshop'], {
    kicker: 'Family workshop', head: 'Pumpkin Carving Night', sub: 'Pumpkins, tools and cider provided.', date: 'Fri 29 Oct', time: '5 PM', place: 'Oak Park Pavilion',
  }, 'story'),
  hw('hw4d-pumpkin-sale', 'd4PumpkinRow', 'midnight', 'anton-roboto', 'Halloween sale post (pumpkins)', ['topic:ecommerce', 'halloween sale', 'spooky deals', 'discount', 'pumpkins', 'shop'], {
    kicker: 'Spooky deals', head: '31% off', sub: 'Code BOO31 on costumes and decor until 31 October.', cta: 'Shop now',
  }),
  hw('hw4d-web-paper', 'd4SpiderWeb', 'paper', 'alfa-worksans', 'Halloween party invitation (spider webs)', ['topic:celebration', 'halloween party', 'spider web', 'invite', 'costume', 'spooky'], {
    kicker: 'You are invited', head: 'Halloween Bash', sub: 'Dress to scare. Best costume wins a pumpkin pie.', date: 'Sat 30 Oct', time: '7 PM', place: '13 Raven Lane', labels: { hf: 'rock-salt' },
  }),
  hw('hw4d-web-midnight-story', 'd4SpiderWeb', 'midnight', 'grotesk-plex', 'Haunted house event story', ['topic:music', 'haunted house', 'event', 'story', 'spider web', 'scary'], {
    kicker: 'Enter if you dare', head: 'The Haunted Mill', sub: 'Not suitable for under 12s. Or the faint-hearted.', date: '22–31 Oct', time: '6 – 10 PM', cta: 'Tickets $12', labels: { hf: 'special-elite' },
  }, 'story'),
  hw('hw4d-web-coral-kids', 'd4SpiderWeb', 'sunshine', 'fredoka-nunito', 'Kids trick-or-treat trail post', ['topic:kids', 'trick or treat', 'kids event', 'candy', 'halloween', 'family'], {
    kicker: 'Main Street shops', head: 'Trick-or-Treat Trail', sub: 'Little monsters welcome! Look for the pumpkin in the window.', date: 'Sun 31 Oct', time: '3 – 6 PM',
  }),
  hw('hw4d-ghost-dusk', 'd4Ghosts', 'dusk', 'fredoka-nunito', 'Cute ghost Halloween greeting', ['topic:kids', 'happy halloween', 'cute ghosts', 'friendly', 'greeting', 'purple'], {
    kicker: 'Boo!', head: 'Have a spooktacular Halloween', sub: 'From your friendly neighbourhood ghosts.',
  }),
  hw('hw4d-ghost-midnight-story', 'd4Ghosts', 'midnight', 'baloo-fredoka', 'Ghost story for Halloween', ['topic:kids', 'halloween', 'cute ghosts', 'story', 'night', 'friendly'], {
    kicker: 'Boo crew', head: 'Got any candy?', sub: 'Tag your trick-or-treat squad.',
  }, 'story'),
  hw('hw4d-ghost-royal-movie', 'd4Ghosts', 'royal', 'bebas-inter', 'Halloween movie night post', ['topic:music', 'movie night', 'halloween', 'outdoor cinema', 'event', 'ghosts'], {
    kicker: 'Outdoor cinema', head: 'Spooky Movie Night', sub: 'Family-friendly double feature. Bring blankets.', date: 'Sat 23 Oct', time: '6:30 PM', place: 'Willow Park',
  }),
  hw('hw4d-ticket-haunt', 'd4InvTicket', 'dusk', 'alfa-worksans', 'Halloween party ticket post', ['topic:celebration', 'halloween party', 'ticket', 'admit one', 'costume', 'purple'], {
    kicker: 'Admit one ghoul', head: 'Midnight Masquerade', sub: 'Masks on. Lights low. Music loud.', date: 'Sat 30 Oct', time: '9 PM', place: 'Starlight Hall', labels: { hf: 'special-elite' },
  }),
  hw('hw4d-confetti-candy', 'd4Confetti', 'lime', 'bebas-inter', 'Halloween candy giveaway post', ['topic:marketing', 'giveaway', 'halloween', 'candy', 'contest', 'bold'], {
    kicker: 'Giveaway', head: 'Win a bucket of candy', sub: 'Follow, like and tag two friends. Winner drawn 31 October.', labels: { upper: '1' },
  }),
  hw('hw4d-disco-monster', 'd4Disco', 'dusk', 'bebas-inter', 'Halloween disco party invitation', ['topic:music', 'halloween disco', 'dance party', 'costume', 'night', 'club'], {
    kicker: 'Costume disco', head: 'Thriller Night', sub: 'Glow sticks, fog machine and a very spooky DJ.', date: 'Sat 30 Oct', time: '9 PM', place: 'The Copper Room',
  }),
];

export const W4D_THANKS: Entry[] = [
  tg('tg4d-wreath-paper', 'd4LeafWreath', 'paper', 'cormorant-vibes', 'Thanksgiving greeting (leaf wreath)', ['topic:celebration', 'happy thanksgiving', 'grateful', 'autumn leaves', 'wreath', 'family'], {
    kicker: 'Happy Thanksgiving', head: 'Give thanks', sub: 'Grateful for the table, the food and the people around it.', labels: { script: '1' },
  }),
  tg('tg4d-wreath-terra-story', 'd4LeafWreath', 'terracotta', 'dmserif-dmsans', 'Thanksgiving story (leaf wreath)', ['topic:celebration', 'thanksgiving', 'gratitude', 'story', 'leaves', 'earthy'], {
    kicker: 'Thankful', head: 'Grateful & blessed', sub: 'Happy Thanksgiving from all of us.', note: 'Our shop is closed Thursday so our team can be with family.', brand: 'Maple & Moss',
  }, 'story'),
  tg('tg4d-wreath-ivory-biz', 'd4LeafWreath', 'ivory', 'playfair-lato', 'Business Thanksgiving thank-you post', ['topic:business', 'thank you', 'customers', 'thanksgiving', 'gratitude', 'leaves'], {
    kicker: 'From Harlow & Finch', head: 'Thank you', sub: 'We are grateful for every client who trusted us this year.',
  }),
  tg('tg4d-table-paper', 'd4HarvestTable', 'paper', 'playfair-lato', 'Thanksgiving dinner menu post', ['topic:food', 'thanksgiving dinner', 'menu', 'pie', 'harvest', 'family dinner'], {
    kicker: 'Thanksgiving dinner', head: 'On the table', items: ['Herb-roasted turkey', 'Maple glazed carrots', 'Cornbread stuffing', 'Cranberry relish', 'Pumpkin pie|with whipped cream'],
    date: 'Thursday 25 Nov', time: '3 PM', place: 'The Kim house',
  }),
  tg('tg4d-table-terra-story', 'd4HarvestTable', 'terracotta', 'dmserif-dmsans', 'Friendsgiving potluck story', ['topic:food', 'friendsgiving', 'potluck', 'story', 'pie', 'friends'], {
    kicker: 'Friendsgiving', head: 'Bring a dish', items: ['Mains|Jamal & Rina', 'Sides|Lena, Sam, Priya', 'Desserts|Ollie (pie!)', 'Drinks|Everyone else'], date: 'Sat 27 Nov', time: '5 PM', place: 'Flat 4B, 21 Elm Row', labels: { script: '' },
  }, 'story'),
  tg('tg4d-table-cream-bakery', 'd4HarvestTable', 'coral', 'alfa-worksans', 'Bakery pie pre-order post', ['topic:food', 'bakery', 'pie pre-order', 'thanksgiving', 'pumpkin pie', 'order now'], {
    kicker: 'Crumb Club Bakery', head: 'Pie pre-orders open', items: ['Pumpkin pie|$24', 'Pecan pie|$28', 'Apple lattice pie|$26'], date: 'Order by 20 Nov', place: 'crumbclub.example',
  }),
  tg('tg4d-pumpkin-harvest', 'd4PumpkinRow', 'terracotta', 'cormorant-vibes', 'Harvest pumpkins Thanksgiving post', ['topic:celebration', 'thanksgiving', 'harvest', 'pumpkins', 'autumn', 'fall'], {
    kicker: 'Happy Thanksgiving', head: 'Harvest blessings', sub: 'May your table be full and your heart be fuller.', labels: { face: '0', script: '1' },
  }),
  tg('tg4d-pumpkin-farm-story', 'd4PumpkinRow', 'paper', 'alfa-worksans', 'Pumpkin patch farm event story', ['topic:kids', 'pumpkin patch', 'farm', 'story', 'autumn', 'family day'], {
    kicker: 'Fernhill Farm', head: 'Pumpkin Patch Weekends', sub: 'Hayrides, cider and pick-your-own pumpkins.', date: 'Every weekend in Oct & Nov', labels: { face: '0' },
  }, 'story'),
  tg('tg4d-leaves-sunset', 'd4FallingLeaves', 'puja', 'dmserif-dmsans', 'Falling leaves gratitude post', ['topic:motivation', 'gratitude', 'thankful', 'autumn leaves', 'fall', 'quote'], {
    kicker: 'Count your blessings', head: 'Thankful for every little thing', sub: 'Happy Thanksgiving',
  }),
  tg('tg4d-leaves-paper-story', 'd4FallingLeaves', 'paper', 'cormorant-vibes', 'Autumn Thanksgiving story (leaves)', ['topic:celebration', 'thanksgiving', 'autumn', 'story', 'leaves', 'wheat'], {
    kicker: 'Happy Thanksgiving', head: 'Gather, eat, give thanks', sub: 'Wishing you a cosy holiday weekend.', labels: { script: '1' },
  }, 'story'),
  tg('tg4d-leaves-drive', 'd4FallingLeaves', 'terracotta', 'montserrat-opensans', 'Thanksgiving food drive post', ['topic:nonprofit', 'food drive', 'donate', 'charity', 'thanksgiving', 'community'], {
    kicker: 'Riverton Food Bank', head: 'Share the harvest', sub: 'Drop off canned goods at any library until 24 November.', cta: 'riverfood.example',
  }),
  tg('tg4d-timeline-day', 'd4Timeline', 'terracotta', 'dmserif-dmsans', 'Thanksgiving day schedule post', ['topic:kids', 'thanksgiving', 'family schedule', 'program', 'dinner', 'football'], {
    kicker: 'The plan', head: 'Thanksgiving at the Lees', date: 'Thursday 25 November', place: '18 Cedar Court',
    items: ['12:00|Arrivals & appetisers', '1:00|Family walk', '3:00|Dinner is served', '5:00|Pie and the big game'],
  }),
];

export const W4D_NEWYEAR: Entry[] = [
  ny('ny4d-clock-midnight', 'd4Clock', 'midnight', 'montserrat-opensans', 'New Year countdown post (clock)', ['topic:celebration', 'happy new year', 'countdown', 'clock', 'midnight', 'fireworks'], {
    kicker: 'Almost midnight', head: 'Countdown to 2028', sub: 'Thank you for being part of our year.',
  }),
  ny('ny4d-clock-royal-story', 'd4Clock', 'royal', 'cinzel-garamond', 'New Year\'s Eve party story (clock)', ['topic:celebration', "new year's eve", 'party', 'story', 'clock', 'gold'], {
    kicker: 'New Year\'s Eve', head: 'Ring in 2028', sub: 'Dinner, live band and a midnight toast.', date: 'Fri 31 Dec', time: '8 PM', place: 'Grand Atrium', cta: 'Tickets $45',
  }, 'story'),
  ny('ny4d-clock-dusk-event', 'd4Clock', 'dusk', 'bebas-inter', 'New Year countdown event post', ['topic:music', 'countdown party', 'new year event', 'night', 'clock', 'dj'], {
    kicker: 'Riverside countdown', head: 'Ten, nine, eight…', sub: 'Fireworks over the river at midnight. Free entry.', date: '31 Dec', time: '10 PM', place: 'Harbour Steps',
  }),
  ny('ny4d-toast-paper', 'd4Toast', 'paper', 'cormorant-vibes', 'New Year toast greeting (champagne)', ['topic:elegant', 'happy new year', 'cheers', 'champagne', 'toast', 'greeting'], {
    kicker: 'Cheers to', head: 'A happy new year', sub: 'Here is to new chapters and old friends.', labels: { script: '1' },
  }),
  ny('ny4d-toast-midnight-story', 'd4Toast', 'midnight', 'playfair-lato', 'Champagne toast New Year story', ['topic:celebration', 'happy new year', 'champagne', 'story', 'toast', 'night'], {
    kicker: 'Cheers!', head: 'Hello 2028', sub: 'Wishing you health, joy and fewer meetings.',
  }, 'story'),
  ny('ny4d-toast-ivory-biz', 'd4Toast', 'ivory', 'cinzel-garamond', 'Business New Year greeting (toast)', ['topic:business', 'new year greeting', 'thank you', 'clients', 'champagne', 'corporate'], {
    kicker: 'Northwind Logistics', head: 'Here\'s to 2028', sub: 'Thank you to every partner who moved with us this year.',
  }),
  ny('ny4d-year-midnight', 'd4YearFoil', 'midnight', 'anton-roboto', 'Gold year numerals New Year post', ['topic:celebration', 'happy new year', '2028', 'gold', 'fireworks', 'bold'], {
    kicker: 'Happy new year', head: 'New year, new chapter', sub: 'Make it count.', labels: { year: '2028' },
  }),
  ny('ny4d-year-royal-story', 'd4YearFoil', 'royal', 'cinzel-garamond', 'Gold year New Year story', ['topic:elegant', 'happy new year', '2028', 'story', 'gold', 'luxury'], {
    kicker: 'Happy new year', head: 'Cheers to new beginnings', sub: 'From all of us at Atelier Juno.', labels: { year: '2028' },
  }, 'story'),
  ny('ny4d-year-paper-goals', 'd4YearFoil', 'paper', 'dmserif-dmsans', 'New Year resolutions post', ['topic:motivation', 'new year resolutions', 'goals', '2028', 'planning', 'fresh start'], {
    kicker: 'Fresh start', head: 'My 2028 goals', sub: 'Read more, walk daily, call grandma every Sunday.', labels: { year: '2028' },
  }),
  ny('ny4d-disco-party', 'd4Disco', 'midnight', 'bebas-inter', "New Year's Eve disco party invitation", ['topic:music', "new year's eve", 'party', 'disco', 'dance', 'invite'], {
    kicker: 'NYE party', head: 'Goodbye 2027, hello dance floor', sub: 'Glitter dress code. Midnight bubbles on us.', date: 'Fri 31 Dec', time: '9 PM', place: 'Starlight Hall', cta: 'RSVP · +1 555 0142',
  }),
  ny('ny4d-confetti-sale', 'd4Confetti', 'sunshine', 'anton-roboto', 'New Year sale post (confetti)', ['topic:ecommerce', 'new year sale', 'discount', 'confetti', 'bold', 'shop'], {
    kicker: 'New year sale', head: 'New year, new deals', sub: 'Up to 50% off sitewide. 1–7 January.', labels: { upper: '1' },
  }),
  ny('ny4d-confetti-story', 'd4Confetti', 'dusk', 'alfa-worksans', 'Happy New Year story (confetti)', ['topic:celebration', 'happy new year', 'confetti', 'story', 'party', 'purple'], {
    kicker: '3, 2, 1…', head: 'Happy New Year!', sub: 'Thank you for every like, share and kind word this year.',
  }, 'story'),
];
