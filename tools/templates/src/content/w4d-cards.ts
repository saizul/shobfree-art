/**
 * W4-D greeting cards, postcards, parents' days, anniversaries, birthdays, memorial / condolence, certificates,
 * tickets and celebration posts. English, original copy. All names, venues, schools and companies are fictional.
 * Memorial designs are respectful and keep portrait slots as placeholders.
 */
import type { Entry } from '../catalog.ts';
import { dd } from './w4d-def.ts';

const gc = dd('greeting-card');
const pc = dd('postcard');
const md = dd('mothers-day');
const an = dd('anniversary');
const cd = dd('condolence');
const po = dd('poster');
const bd = dd('birthday');
const ce = dd('certificate');
const ts = dd('event-ticket');
const ig = dd('instagram-post');

export const W4D_GREETING: Entry[] = [
  gc('gc4d-fold-bday-heart', 'd4FoldCard', 'coral', 'dmserif-dmsans', 'Folded birthday card (balloons, 2 pages)', ['topic:celebration', 'birthday card', 'happy birthday', 'balloons', 'folded card', 'inside message'], {
    kicker: 'Hip hip hooray', head: 'Happy Birthday!', body: 'Another trip around the sun and you still make it look easy. Have the best day.', author: 'Love, Priya', labels: { motif: 'balloon', dear: 'Dear Anna,', sf: 'pacifico' },
  }),
  gc('gc4d-fold-thanks', 'd4FoldCard', 'mint', 'cormorant-vibes', 'Thank you card (folded, 2 pages)', ['topic:lifestyle', 'thank you card', 'thanks', 'gratitude', 'folded card', 'floral'], {
    kicker: 'With gratitude', head: 'Thank you', body: 'For the meals, the lifts and the late-night pep talks. I could not have done this month without you.', author: 'Always, Leo', labels: { motif: 'bloom', dear: 'Dear Marta,' },
  }),
  gc('gc4d-fold-congrats', 'd4FoldCard', 'royal', 'cinzel-garamond', 'Congratulations card (stars, 2 pages)', ['topic:celebration', 'congratulations card', 'well done', 'achievement', 'stars', 'folded card'], {
    kicker: 'You did it', head: 'Congratulations', body: 'All those early mornings paid off. We are so proud of you, today and always.', author: 'Mum & Dad', labels: { motif: 'star', dear: 'Dear Theo,' },
  }),
  gc('gc4d-fold-baby', 'd4FoldCard', 'sky', 'fredoka-nunito', 'New baby card (folded, 2 pages)', ['topic:kids', 'new baby card', 'congratulations', 'newborn', 'baby boy', 'folded card'], {
    kicker: 'Welcome to the world', head: 'Hello, baby!', body: 'Wishing your little family sleepy nights, cuddly mornings and endless giggles.', author: 'Love, the Parkers', labels: { motif: 'baby', dear: 'Dear Sam & Jo,', sf: 'pacifico' },
  }),
  gc('gc4d-fold-getwell', 'd4FoldCard', 'sunshine', 'fredoka-nunito', 'Get well soon card (sunny, 2 pages)', ['topic:health', 'get well soon', 'feel better', 'sunshine', 'card', 'folded card'], {
    kicker: 'Sending sunshine', head: 'Get well soon', body: 'Rest up, drink your tea and let everyone fuss over you. We miss you at the office.', author: 'The design team', labels: { motif: 'sun', dear: 'Hi Rosa,', sf: 'pacifico', front: 'bg' },
  }),
  gc('gc4d-fold-grad', 'd4FoldCard', 'emerald', 'cinzel-garamond', 'Graduation card (cap, 2 pages)', ['topic:education', 'graduation card', 'congrats grad', 'class of 2027', 'mortarboard', 'folded card'], {
    kicker: 'Class of 2027', head: 'Congrats, grad!', body: 'The world is lucky to have you. Go and make it a little kinder and a lot more interesting.', author: 'Auntie Joy', labels: { motif: 'cap', dear: 'Dear Lily,' },
  }),
  gc('gc4d-fold-postcard-love', 'd4FoldCard', 'blush', 'cormorant-vibes', 'Thinking of you card (postcard)', ['topic:love', 'thinking of you', 'miss you', 'postcard', 'hearts', 'friendship'], {
    kicker: 'Just because', head: 'Thinking of you', body: 'No reason, no occasion. I just wanted you to know you crossed my mind today.', author: 'x Nina', labels: { motif: 'heart', dear: 'Hey you,' },
  }, 'postcard'),
  gc('gc4d-fold-postcard-thanks', 'd4FoldCard', 'terracotta', 'dmserif-dmsans', 'Thank you postcard (gift)', ['topic:ecommerce', 'thank you for your order', 'small business', 'postcard', 'customer', 'gift'], {
    kicker: 'Mossy Mug Studio', head: 'Thank you for your order', body: 'Every mug is thrown and glazed by hand in our little studio. We hope yours brings you cosy mornings.', author: 'Ana & Tom', labels: { motif: 'gift', dear: 'Hello!' },
  }, 'postcard'),
  gc('gc4d-bouquet-thanks', 'd4Bouquet', 'blush', 'cormorant-vibes', 'Floral thank you card', ['topic:lifestyle', 'thank you card', 'bouquet', 'flowers', 'floral', 'elegant'], {
    kicker: 'From the bottom of my heart', head: 'Thank you', sub: 'Your kindness meant more than you know.', labels: { script: '1' },
  }),
  gc('gc4d-bouquet-wedding', 'd4Bouquet', 'ivory', 'cormorant-vibes', 'Wedding congratulations card (bouquet)', ['topic:love', 'wedding card', 'congratulations', 'newlyweds', 'bouquet', 'floral'], {
    kicker: 'On your wedding day', head: 'Congratulations', sub: 'Wishing you a lifetime of love, laughter and long Sunday breakfasts.', labels: { script: '1' },
  }),
  gc('gc4d-bouquet-sorry', 'd4Bouquet', 'lavender', 'playfair-lato', 'Apology card (bouquet)', ['topic:love', 'sorry card', 'apology', 'flowers', 'forgive me', 'card'], {
    kicker: 'A small peace offering', head: 'I\'m sorry', sub: 'I was wrong, you were right, and these flowers are for you.',
  }),
  gc('gc4d-bouquet-bday-postcard', 'd4Bouquet', 'coral', 'dmserif-dmsans', 'Birthday flowers postcard', ['topic:celebration', 'birthday card', 'flowers', 'postcard', 'happy birthday', 'bouquet'], {
    kicker: 'Happy birthday', head: 'A bunch of wishes for you', sub: 'Hope your year blooms beautifully.',
  }, 'postcard'),
  gc('gc4d-stickers-bday', 'd4TypeStickers', 'sunshine', 'anton-roboto', 'Bold birthday card (stickers)', ['topic:celebration', 'birthday card', 'happy birthday', 'bold', 'stickers', 'fun'], {
    kicker: 'It\'s your day', head: 'Happy Birthday', sub: 'Eat the cake. Make the wish. Dance like nobody is filming.', labels: { upper: '1' },
  }),
  gc('gc4d-stickers-congrats', 'd4TypeStickers', 'lime', 'bebas-inter', 'Congrats card (stickers)', ['topic:celebration', 'congratulations card', 'new job', 'promotion', 'bold', 'stickers'], {
    kicker: 'New job alert', head: 'You smashed it', sub: 'Congratulations on the new role. They are lucky to have you.',
  }),
  gc('gc4d-stickers-thanks-postcard', 'd4TypeStickers', 'candy', 'fredoka-nunito', 'Thank you postcard (stickers)', ['topic:kids', 'thank you card', 'teacher', 'postcard', 'stickers', 'cute'], {
    kicker: 'For the best teacher', head: 'Thank you!', sub: 'For the stories, the stickers and the patience.',
  }, 'postcard'),
  gc('gc4d-stickers-retire', 'd4TypeStickers', 'sky', 'alfa-worksans', 'Happy retirement card (stickers)', ['topic:business', 'retirement card', 'happy retirement', 'farewell', 'colleague', 'stickers'], {
    kicker: 'Officially off duty', head: 'Happy Retirement', sub: 'No more alarms, only adventures. We will miss you, Linda!',
  }),
  gc('gc4d-cake-bday', 'd4CakeCard', 'candy', 'fredoka-nunito', 'Birthday cake card', ['topic:celebration', 'birthday card', 'cake', 'candles', 'happy birthday', 'cute'], {
    kicker: 'Make a wish', head: 'Happy Birthday', sub: 'May your cake be big and your worries small.', labels: { sf: 'pacifico', script: '1' },
  }),
  gc('gc4d-cake-postcard', 'd4CakeCard', 'lavender', 'baloo-fredoka', 'Birthday cake postcard', ['topic:celebration', 'birthday card', 'cake', 'postcard', 'candles', 'purple'], {
    kicker: 'Hooray', head: 'Another year more awesome', sub: 'Happy birthday from all of us at the studio.',
  }, 'postcard'),
  gc('gc4d-sympathy-sage', 'd4Sympathy', 'paper', 'cormorant-vibes', 'Sympathy card (line-art leaves)', ['topic:memorial', 'sympathy card', 'condolence', 'with sympathy', 'botanical', 'gentle'], {
    kicker: 'With deepest sympathy', head: 'Thinking of you', sub: 'May the love of those around you bring comfort in the days ahead.', labels: { script: '1' },
  }),
  gc('gc4d-sympathy-stone', 'd4Sympathy', 'stone', 'playfair-lato', 'Condolence card (grey, line-art)', ['topic:memorial', 'condolence card', 'sympathy', 'loss', 'minimal', 'grey'], {
    kicker: 'In sympathy', head: 'Holding you close', sub: 'We are so sorry for your loss. We are here, whenever you need us.',
  }),
  gc('gc4d-sympathy-postcard', 'd4Sympathy', 'ocean', 'cormorant-vibes', 'Sympathy postcard (leaves)', ['topic:memorial', 'sympathy card', 'postcard', 'thinking of you', 'botanical', 'calm'], {
    kicker: 'With love and sympathy', head: 'You are not alone', sub: 'Sending gentle thoughts to you and your family.', labels: { script: '1' },
  }, 'postcard'),
  gc('gc4d-sympathy-pet', 'd4Sympathy', 'mint', 'cormorant-vibes', 'Pet sympathy card', ['topic:memorial', 'pet loss', 'sympathy card', 'condolence', 'gentle', 'botanical'], {
    kicker: 'In loving memory of Biscuit', head: 'Forever in our hearts', sub: 'Thank you for twelve years of muddy paws and happy greetings.', labels: { script: '1' },
  }),
  gc('gc4d-badge-boss', 'd4ParentBadge', 'sunshine', 'montserrat-opensans', 'Best boss appreciation card', ['topic:business', 'boss day', 'appreciation', 'award', 'badge', 'thank you'], {
    head: 'Thanks for being an amazing boss', sub: 'For the trust, the coffee runs and the Friday early finishes.', labels: { badge: 'Best boss', badgeTop: 'Award for' },
  }),
  gc('gc4d-badge-nurse', 'd4ParentBadge', 'mint', 'poppins-dmsans', 'Nurse appreciation card', ['topic:health', 'nurses week', 'thank you', 'healthcare hero', 'badge', 'appreciation'], {
    head: 'Thank you for everything you do', sub: 'Your care made the hardest week a little lighter.', labels: { badge: 'Hero', badgeTop: 'Our everyday' },
  }),
  gc('gc4d-collar-grad', 'd4Collar', 'midnight', 'dmserif-dmsans', 'New job card (shirt and tie)', ['topic:business', 'new job card', 'first day', 'good luck', 'office', 'tie'], {
    kicker: 'Good luck on your first day', head: 'Suit up, superstar', sub: 'They have no idea how lucky they are.',
  }),
  gc('gc4d-anniv-wreath', 'd4AnnivYears', 'ivory', 'cinzel-garamond', 'Anniversary card for a couple (wreath)', ['topic:love', 'anniversary card', 'happy anniversary', 'couple', 'wreath', 'elegant'], {
    kicker: 'To a wonderful couple', head: 'Happy Anniversary', sub: 'Here is to many more years of laughter.', labels: { years: '10' },
  }),
  gc('gc4d-postcard-scene-spring', 'd4PostcardScene', 'mint', 'cormorant-vibes', 'Spring hello card (illustrated postcard)', ['topic:nature', 'hello', 'spring', 'illustrated landscape', 'meadow', 'postcard'], {
    kicker: 'Hello from the hills', head: 'Hello, spring', body: 'The lambs are out and the lanes are full of flowers. Come and visit soon.', author: '— Gran', labels: { scene: 'spring' },
  }, 'postcard'),
  gc('gc4d-postcard-scene-winter', 'd4PostcardScene', 'sky', 'cormorant-vibes', 'Winter holiday card (snowy postcard)', ['topic:celebration', 'happy holidays', 'winter', 'snow', 'illustrated landscape', 'postcard'], {
    kicker: 'Season\'s greetings', head: 'Warm wishes', body: 'Wishing you a quiet, cosy season and a bright new year. Love from all of us.', author: 'The Hartleys', labels: { scene: 'winter' },
  }, 'postcard'),
  gc('gc4d-thennow-friends', 'd4ThenNow', 'sunshine', 'fredoka-nunito', 'Friendship anniversary card (then and now)', ['topic:lifestyle', 'best friends', 'friendship', 'photo', 'then and now', 'card'], {
    kicker: 'Friends since 2007', head: 'Twenty years of us', sub: 'Same jokes, better haircuts.', labels: { then: '2007', now: '2027', photo: 'coffee', photo2: 'beach' },
  }),
  gc('gc4d-floral-mum', 'd4FloralFrame', 'blush', 'cormorant-vibes', 'Floral card for mum', ['topic:kids', "mother's day card", 'mum', 'florals', 'roses', 'card'], {
    kicker: 'For the best mum', head: 'Love you, Mum', sub: 'For every hug, every lunchbox and every "I believe in you".',
  }),
];

export const W4D_POSTCARD: Entry[] = [
  pc('pc4d-scene-autumn', 'd4PostcardScene', 'terracotta', 'cormorant-vibes', 'Autumn postcard (illustrated)', ['topic:nature', 'autumn', 'fall', 'illustrated landscape', 'hello', 'leaves'], {
    kicker: 'Greetings from', head: 'Golden autumn', body: 'The maples are on fire and the cider is hot. Wish you were here for the long walks.', author: '— Mia', labels: { scene: 'autumn' },
  }),
  pc('pc4d-scene-sea', 'd4PostcardScene', 'ocean', 'cormorant-vibes', 'Seaside postcard (illustrated)', ['topic:travel', 'seaside', 'beach holiday', 'illustrated landscape', 'wish you were here', 'summer'], {
    kicker: 'Wish you were here', head: 'Sea air', body: 'Sun, salt and fish and chips on the harbour wall. Back on Sunday, very sandy.', author: '— Jo & Kit', labels: { scene: 'sea' },
  }),
  pc('pc4d-scene-night', 'd4PostcardScene', 'midnight', 'cormorant-vibes', 'Starry night postcard (illustrated)', ['topic:nature', 'starry night', 'camping', 'illustrated landscape', 'travel', 'night sky'], {
    kicker: 'Under the stars', head: 'Goodnight from the woods', body: 'Counted forty shooting stars and one very curious fox. The tent survived.', author: '— Dev', labels: { scene: 'night' },
  }),
  pc('pc4d-scene-winter-xmas', 'd4PostcardScene', 'sky', 'playfair-lato', 'Christmas postcard (snowy hills)', ['topic:celebration', 'christmas postcard', 'snow', 'winter', 'holiday', 'illustrated landscape'], {
    kicker: 'Merry Christmas', head: 'Let it snow', body: 'Snowed in with too many mince pies. Merry Christmas and see you in the new year.', author: '— The Okafors', labels: { scene: 'winter' },
  }),
  pc('pc4d-scene-spring-easter', 'd4PostcardScene', 'mint', 'tiro-cormorant', 'Spring greetings postcard', ['topic:nature', 'spring', 'easter', 'wildflowers', 'greetings', 'illustrated landscape'], {
    kicker: 'Spring greetings', head: 'Fresh starts', body: 'The garden is waking up and so are we. Hope your spring is full of sunshine.', author: '— Clara', labels: { scene: 'spring', sf: 'allura' },
  }),
  pc('pc4d-fold-save', 'd4FoldCard', 'blush', 'cormorant-vibes', 'Save the date postcard (heart)', ['topic:love', 'save the date', 'wedding', 'postcard', 'heart', 'announcement'], {
    kicker: 'Save the date', head: 'Amelia & Noah', body: 'We are getting married on 12 June 2027 at Rosewood Manor, Riverton. Formal invitation to follow.', author: 'A & N', labels: { motif: 'heart', dear: 'Dear friends,' },
  }),
  pc('pc4d-fold-moving', 'd4FoldCard', 'terracotta', 'dmserif-dmsans', 'We have moved postcard', ['topic:lifestyle', 'we have moved', 'new address', 'moving announcement', 'postcard', 'home'], {
    kicker: 'New address', head: 'We\'ve moved!', body: 'Find us at 27 Orchard Road, Riverton. The kettle is always on.', author: 'The Patels', labels: { motif: 'gift', dear: 'Hello friends,' },
  }),
  pc('pc4d-bouquet-thanks', 'd4Bouquet', 'paper', 'cormorant-vibes', 'Thank you postcard (bouquet)', ['topic:lifestyle', 'thank you', 'flowers', 'bouquet', 'postcard', 'gratitude'], {
    kicker: 'A little note', head: 'Thank you, truly', sub: 'For your help with the move and the many cups of tea.', labels: { script: '1' },
  }),
  pc('pc4d-stickers-hello', 'd4TypeStickers', 'coral', 'alfa-worksans', 'Hello postcard (stickers)', ['topic:lifestyle', 'hello', 'pen pal', 'snail mail', 'postcard', 'fun'], {
    kicker: 'Snail mail', head: 'Hello from here!', sub: 'Write back soon. I miss your terrible puns.',
  }),
];

export const W4D_PARENTS: Entry[] = [
  md('md4d-bouquet-mum', 'd4Bouquet', 'blush', 'cormorant-vibes', "Mother's Day bouquet post", ['topic:kids', "mother's day", 'mum', 'mom', 'flowers', 'bouquet'], {
    kicker: 'Happy Mother\'s Day', head: 'For the woman who made us', sub: 'Thank you for every bedtime story and every second chance.', labels: { script: '1' },
  }),
  md('md4d-bouquet-mum-story', 'd4Bouquet', 'lavender', 'tiro-cormorant', "Mother's Day story (bouquet)", ['topic:kids', "mother's day", 'mom', 'story', 'flowers', 'love'], {
    kicker: 'Happy Mother\'s Day', head: 'Love you, Mom', sub: 'Tag a mum who deserves breakfast in bed today.', labels: { script: '1' },
  }, 'story'),
  md('md4d-bouquet-florist', 'd4Bouquet', 'coral', 'dmserif-dmsans', "Florist Mother's Day promo", ['topic:ecommerce', "mother's day", 'florist', 'flower delivery', 'promo', 'order now'], {
    kicker: 'Petal Post', head: 'Flowers for Mum, delivered', sub: 'Order by Friday for Sunday delivery. Free card with every bouquet.', cta: 'petalpost.example',
  }),
  md('md4d-badge-dad', 'd4ParentBadge', 'sky', 'montserrat-opensans', "Father's Day badge post (No. 1 Dad)", ['topic:kids', "father's day", 'dad', 'best dad', 'award', 'badge'], {
    head: 'Happy Father\'s Day', sub: 'Chief pancake flipper, bike fixer and bad-joke champion.', labels: { badge: 'No. 1 Dad', badgeTop: 'Officially' },
  }),
  md('md4d-badge-mum-story', 'd4ParentBadge', 'candy', 'fredoka-nunito', "Mother's Day badge story (Super Mum)", ['topic:kids', "mother's day", 'super mum', 'award', 'story', 'badge'], {
    head: 'World\'s best mum', sub: 'Award ceremony: breakfast in bed, 9 AM sharp.', labels: { badge: 'Super Mum', badgeTop: 'Award for' },
  }, 'story'),
  md('md4d-badge-grandad', 'd4ParentBadge', 'forest', 'cinzel-garamond', "Grandparents' Day badge post", ['topic:kids', "grandparents' day", 'grandad', 'grandma', 'award', 'family'], {
    head: 'Happy Grandparents\' Day', sub: 'For the stories, the sweets and all the spoiling.', labels: { badge: 'Best Gramps', badgeTop: 'Certified' },
  }),
  md('md4d-collar-dad', 'd4Collar', 'sky', 'dmserif-dmsans', "Father's Day shirt and tie post", ['topic:kids', "father's day", 'dad', 'shirt and tie', 'greeting', 'blue'], {
    kicker: 'Happy Father\'s Day', head: 'To the coolest dad', sub: 'Thanks for every lift, every lesson and every terrible pun.',
  }),
  md('md4d-collar-dad-story', 'd4Collar', 'midnight', 'bebas-inter', "Father's Day sale story (tie)", ['topic:fashion', "father's day sale", 'menswear', 'gift ideas', 'story', 'discount'], {
    kicker: 'Father\'s Day sale', head: '20% off for Dad', sub: 'Shirts, ties and watches. Free gift wrap until Sunday.', cta: 'Shop now',
  }, 'story'),
  md('md4d-collar-dad-brunch', 'd4Collar', 'terracotta', 'alfa-worksans', "Father's Day brunch promo", ['topic:food', "father's day", 'brunch', 'restaurant', 'promo', 'dad'], {
    kicker: 'Sunday 20 June', head: 'Brunch for Dad', sub: 'Steak and eggs, bottomless coffee, and dads eat for half price.', cta: 'Book at saffrontable.example',
  }),
  md('md4d-stickers-mum', 'd4TypeStickers', 'candy', 'alfa-worksans', "Mother's Day bold type post", ['topic:kids', "mother's day", 'mum', 'bold', 'stickers', 'love'], {
    kicker: 'Happy Mother\'s Day', head: 'Mum, you\'re the best', sub: 'Sorry about the walls in 2019.',
  }),
  md('md4d-cake-mum', 'd4CakeCard', 'blush', 'cormorant-vibes', "Mother's Day bakery offer", ['topic:food', "mother's day", 'bakery', 'cake', 'offer', 'pre-order'], {
    kicker: 'Crumb Club Bakery', head: 'A little sweetness for Mum', sub: 'Pre-order a rose sponge for Sunday pick-up.', cta: 'Order by Thursday', labels: { script: '1' },
  }),
  md('md4d-floral-mum-story', 'd4FloralFrame', 'mint', 'cormorant-vibes', "Mother's Day floral story", ['topic:kids', "mother's day", 'florals', 'story', 'mum', 'botanical'], {
    kicker: 'Happy Mother\'s Day', head: 'Thank you, Mum', sub: 'You grew us like a garden: with patience and a lot of love.',
  }, 'story'),
];

export const W4D_ANNIV: Entry[] = [
  an('an4d-years-25', 'd4AnnivYears', 'ivory', 'cinzel-garamond', '25th silver anniversary post', ['topic:love', 'silver anniversary', '25th anniversary', 'wreath', 'couple', 'elegant'], {
    kicker: 'Silver anniversary', head: 'David & Helen', sub: 'Twenty-five years of love, laughter and a very patient dog.', labels: { years: '25' },
  }),
  an('an4d-years-50-card', 'd4AnnivYears', 'royal', 'cinzel-garamond', '50th golden anniversary party invitation', ['topic:love', 'golden anniversary', '50th anniversary', 'party', 'invitation', 'gold'], {
    kicker: 'Please join us to celebrate', head: 'Fifty golden years', sub: 'Margaret & George Wilson', date: 'Saturday, 19 June 2027', time: '4 PM', place: 'The Orangery, Lakeview', cta: 'RSVP to Susan', labels: { years: '50' },
  }, 'invitation-5x7'),
  an('an4d-years-1', 'd4AnnivYears', 'blush', 'cormorant-vibes', 'First anniversary post', ['topic:love', 'first anniversary', '1 year', 'married', 'couple', 'romantic'], {
    kicker: 'One year married', head: 'Happy anniversary, my love', sub: 'Best year yet. Let\'s keep going.', labels: { years: '1', unit: 'year', script: '1' },
  }),
  an('an4d-years-biz', 'd4AnnivYears', 'emerald', 'cinzel-garamond', 'Business 10th anniversary post', ['topic:business', 'company anniversary', '10 years', 'milestone', 'thank you', 'customers'], {
    kicker: 'Crumb Club Bakery', head: 'Ten years of fresh bread', sub: 'Thank you for every early-morning queue. Free coffee all week!', labels: { years: '10' },
  }),
  an('an4d-thennow-couple', 'd4ThenNow', 'blush', 'cormorant-vibes', 'Then and now anniversary post (photos)', ['topic:love', 'anniversary', 'then and now', 'photos', 'couple', 'memories'], {
    kicker: 'Ten years together', head: 'Still choosing you', sub: 'Happy anniversary to my favourite person.', labels: { then: '2017', now: '2027', photo: 'wedding', photo2: 'flowers', script: '1' },
  }),
  an('an4d-thennow-parents', 'd4ThenNow', 'ivory', 'playfair-lato', 'Parents anniversary tribute (then and now)', ['topic:kids', 'parents anniversary', '40th anniversary', 'photos', 'family', 'tribute'], {
    kicker: 'Happy 40th, Mum & Dad', head: 'Forty years strong', sub: 'Thank you for showing us what love looks like.', labels: { then: '1987', now: '2027', photo: 'wedding', photo2: 'nature' },
  }),
  an('an4d-floral-card', 'd4FloralFrame', 'paper', 'cormorant-vibes', 'Anniversary card 5x7 (florals)', ['topic:love', 'anniversary card', 'florals', 'husband', 'wife', 'card'], {
    kicker: 'On our anniversary', head: 'Forever yours', sub: 'Every year with you is my favourite year.',
  }, 'invitation-5x7'),
  an('an4d-rose-post', 'd4RoseStem', 'crimson', 'cormorant-vibes', 'Romantic anniversary rose post', ['topic:love', 'anniversary', 'rose', 'romantic', 'red', 'wife'], {
    kicker: 'Happy anniversary', head: 'Still my one', sub: 'Seven years, countless roses, zero regrets.',
  }),
  an('an4d-heart-photo', 'd4PhotoHeart', 'blush', 'cormorant-vibes', 'Anniversary photo heart post', ['topic:love', 'anniversary', 'photo', 'heart', 'couple', 'memories'], {
    kicker: 'Five years married', head: 'Happy anniversary', sub: 'Here is to the next fifty.', labels: { photo: 'wedding' },
  }),
  an('an4d-crest-renewal', 'd4Crest', 'ivory', 'cinzel-garamond', 'Vow renewal invitation (crest)', ['topic:love', 'vow renewal', 'anniversary', 'invitation', 'monogram', 'formal'], {
    kicker: 'Please join us as we renew our vows', head: 'Helen & David', sub: 'Twenty-five years on, we would do it all again.', date: 'Saturday, 4 September 2027', time: '3 PM', place: 'St. Mary\'s Chapel', cta: 'Reception to follow', labels: { mono: 'H&D' },
  }, 'invitation-5x7'),
  an('an4d-envelope-letter', 'd4Envelope', 'royal', 'cormorant-vibes', 'Anniversary love letter post', ['topic:love', 'anniversary', 'love letter', 'envelope', 'navy', 'romantic'], {
    kicker: 'Happy anniversary', head: 'To my husband', sub: 'Six years, two homes, one heart.',
  }),
  an('an4d-toast-party', 'd4Toast', 'royal', 'cinzel-garamond', 'Anniversary party toast post', ['topic:celebration', 'anniversary party', 'cheers', 'champagne', 'celebration', 'gold'], {
    kicker: 'Cheers to 30 years', head: 'Pearl anniversary party', sub: 'Join us for drinks and dancing.', date: 'Sat 14 Aug', time: '7 PM', place: 'Riverside Grill',
  }),
];

export const W4D_MEMORIAL: Entry[] = [
  cd('cd4d-candle-midnight', 'd4MemorialCandle', 'midnight', 'cormorant-vibes', 'Memorial candle post (in loving memory)', ['topic:memorial', 'in loving memory', 'rest in peace', 'candle', 'tribute', 'remembrance'], {
    kicker: 'In loving memory of', name: 'Eleanor Grace Hartley', quote: 'Those we love never truly leave us.', date: 'Friday 12 March', time: '11 AM', place: 'St. Aidan\'s Church, Riverton', labels: { dates: '1941 – 2027' },
  }),
  cd('cd4d-candle-ekushey', 'd4MemorialCandle', 'ekushey', 'cinzel-garamond', 'Rest in peace candle post (black)', ['topic:memorial', 'rest in peace', 'rip', 'candle', 'black', 'tribute'], {
    kicker: 'Rest in peace', name: 'Thomas Reid', quote: 'A gentle man, a loyal friend, a loving father.', labels: { dates: '1956 – 2027' },
  }),
  cd('cd4d-candle-royal', 'd4MemorialCandle', 'royal', 'cormorant-vibes', 'Candlelight vigil post', ['topic:memorial', 'candlelight vigil', 'remembrance', 'community', 'candle', 'memorial event'], {
    kicker: 'Candlelight vigil', name: 'Remembering together', quote: 'Bring a candle and a memory to share.', date: 'Sunday 14 March', time: '7 PM', place: 'Riverton Green', labels: { dates: 'All welcome' },
  }),
  cd('cd4d-dove-stone', 'd4MemorialDove', 'stone', 'cormorant-vibes', 'Memorial dove post (grey)', ['topic:memorial', 'in loving memory', 'dove', 'peace', 'tribute', 'grey'], {
    kicker: 'In loving memory', name: 'Margaret Ann Wilson', quote: 'Forever in our hearts, forever in our thoughts.', labels: { dates: '1938 – 2027' },
  }),
  cd('cd4d-dove-sky', 'd4MemorialDove', 'sky', 'playfair-lato', 'Celebration of life post (dove)', ['topic:memorial', 'celebration of life', 'memorial service', 'dove', 'blue', 'gathering'], {
    kicker: 'A celebration of the life of', name: 'Daniel Okafor', quote: 'Please wear something bright, as he would have wanted.', date: 'Saturday 20 March', time: '2 PM', place: 'Harbour Club, Port Ellery', labels: { dates: '1962 – 2027', script: '0' },
  }),
  cd('cd4d-dove-paper', 'd4MemorialDove', 'paper', 'cormorant-vibes', 'Condolence message post (dove)', ['topic:memorial', 'condolence', 'sympathy', 'dove', 'message', 'peace'], {
    kicker: 'Our deepest condolences', name: 'To the Hartley family', quote: 'May beautiful memories carry you through this difficult time.',
  }),
  cd('cd4d-portrait-ivory', 'd4MemorialPortrait', 'ivory', 'cinzel-garamond', 'Memorial tribute post (portrait frame)', ['topic:memorial', 'tribute', 'in loving memory', 'portrait', 'lilies', 'funeral notice'], {
    kicker: 'In loving memory', name: 'Robert James Hale', quote: 'Loved by all who knew him.', date: 'Friday 26 March', time: '10:30 AM', place: 'Greenhill Chapel', labels: { dates: '1949 – 2027', service: 'Funeral service' },
  }),
  cd('cd4d-portrait-stone', 'd4MemorialPortrait', 'stone', 'cormorant-vibes', 'Obituary notice post (portrait frame)', ['topic:memorial', 'obituary', 'death announcement', 'portrait', 'lilies', 'notice'], {
    kicker: 'With great sadness we announce the passing of', name: 'Anne Kowalski', quote: 'Beloved wife, mother and grandmother.', labels: { dates: '15 May 1944 – 2 March 2027', script: '1' },
  }),
  cd('cd4d-portrait-midnight', 'd4MemorialPortrait', 'midnight', 'cormorant-vibes', 'Memorial anniversary remembrance post', ['topic:memorial', 'remembrance', 'death anniversary', 'portrait', 'missing you', 'tribute'], {
    kicker: 'One year without you', name: 'Grandpa Joe', quote: 'Not a day goes by that we do not think of you.', labels: { dates: '1935 – 2026', script: '1' },
  }),
  cd('cd4d-sympathy-business', 'd4Sympathy', 'slate', 'playfair-lato', 'Business closure notice (bereavement)', ['topic:memorial', 'closed notice', 'bereavement', 'small business', 'condolence', 'announcement'], {
    kicker: 'Notice', head: 'Closed for a family bereavement', sub: 'Our shop will be closed from 10 to 13 March. Thank you for your kindness and understanding.',
  }),
  cd('cd4d-sympathy-blush', 'd4Sympathy', 'blush', 'cormorant-vibes', 'Sympathy message post (leaves)', ['topic:memorial', 'sympathy', 'thinking of you', 'condolence', 'gentle', 'botanical'], {
    kicker: 'Thinking of you', head: 'With love and sympathy', sub: 'Grief is the price of love. We are holding your family close.', labels: { script: '1' },
  }),
  cd('cd4d-candle-thanks', 'd4MemorialCandle', 'forest', 'cormorant-vibes', 'Family thank-you after a funeral', ['topic:memorial', 'thank you', 'family', 'condolences', 'acknowledgement', 'candle'], {
    kicker: 'The family of Eleanor Hartley', name: 'Thank you', quote: 'Your cards, flowers and kind words have meant more than we can say.', labels: { dates: 'With heartfelt gratitude', script: '1' },
  }),
];

export const W4D_TRIBUTE: Entry[] = [
  po('po4d-portrait-a4', 'd4MemorialPortrait', 'ivory', 'cinzel-garamond', 'Funeral notice poster A4 (portrait)', ['topic:memorial', 'funeral notice', 'tribute poster', 'in loving memory', 'portrait', 'printable'], {
    kicker: 'In loving memory of', name: 'Robert James Hale', quote: 'A devoted husband, father and friend.', date: 'Friday 26 March 2027', time: '10:30 AM', place: 'Greenhill Chapel, 4 Church Lane, Riverton', note: 'Family flowers only. Donations to Riverton Hospice.', labels: { dates: '1949 – 2027', service: 'Funeral service' },
  }, 'a4'),
  po('po4d-portrait-a3-dark', 'd4MemorialPortrait', 'midnight', 'cormorant-vibes', 'Memorial tribute poster A3 (dark)', ['topic:memorial', 'tribute poster', 'memorial service', 'rest in peace', 'portrait', 'lilies'], {
    kicker: 'Rest in peace', name: 'Amara Nwosu', quote: 'Her laughter filled every room she entered.', date: 'Saturday 3 April 2027', time: '1 PM', place: 'Lakeview Community Hall', note: 'All who knew her are welcome.', labels: { dates: '1958 – 2027', service: 'Memorial service', script: '1' },
  }, 'a3'),
  po('po4d-portrait-stone', 'd4MemorialPortrait', 'stone', 'playfair-lato', 'Obituary poster A4 (grey)', ['topic:memorial', 'obituary', 'death notice', 'tribute poster', 'grey', 'printable'], {
    kicker: 'It is with great sadness that we announce the passing of', name: 'William Hart', quote: 'Teacher, gardener and storyteller.', date: 'Tuesday 6 April', time: '2 PM', place: 'St. Mary\'s Chapel', labels: { dates: '1950 – 2027', service: 'Service of thanksgiving' },
  }, 'a4'),
  po('po4d-candle-a4', 'd4MemorialCandle', 'ekushey', 'cinzel-garamond', 'Remembrance candle poster A4', ['topic:memorial', 'remembrance', 'candle', 'tribute poster', 'black', 'vigil'], {
    kicker: 'We remember', name: 'Those we have lost', quote: 'A quiet evening of music, names and candlelight.', date: 'Sunday 7 November 2027', time: '6 PM', place: 'Riverton Town Square', labels: { dates: 'Remembrance evening' },
  }, 'a4'),
  po('po4d-dove-a4', 'd4MemorialDove', 'sky', 'cormorant-vibes', 'Celebration of life poster A4 (dove)', ['topic:memorial', 'celebration of life', 'tribute poster', 'dove', 'blue', 'printable'], {
    kicker: 'Join us for a celebration of the life of', name: 'Grace Liu', quote: 'Come as you are, bring a story to share.', date: 'Saturday 10 April 2027', time: '3 PM', place: 'The Library Bar, Northgate', note: 'Light refreshments will be served.', labels: { dates: '1970 – 2027' },
  }, 'a4'),
  po('po4d-dove-paper-a3', 'd4MemorialDove', 'paper', 'cinzel-garamond', 'Memorial service poster A3 (dove)', ['topic:memorial', 'memorial service', 'tribute poster', 'peace', 'dove', 'printable'], {
    kicker: 'A service of remembrance for', name: 'Harold Bennett', quote: 'Well done, good and faithful friend.', date: 'Thursday 15 April 2027', time: '11 AM', place: 'St. Aidan\'s, Riverton', labels: { dates: '1940 – 2027', script: '0' },
  }, 'a3'),
  po('po4d-sympathy-a4', 'd4Sympathy', 'stone', 'cormorant-vibes', 'Condolence book notice poster', ['topic:memorial', 'book of condolence', 'notice', 'tribute poster', 'sympathy', 'printable'], {
    kicker: 'Book of condolence', head: 'In memory of Councillor Joan Price', sub: 'A book of condolence is open at the Town Hall reception, 9 AM – 5 PM, until 30 April.', labels: { script: '1' },
  }, 'a4'),
  po('po4d-candle-pet', 'd4MemorialCandle', 'forest', 'cormorant-vibes', 'Pet memorial poster A4', ['topic:memorial', 'pet memorial', 'rainbow bridge', 'tribute poster', 'candle', 'dog'], {
    kicker: 'Forever our good boy', name: 'Biscuit', quote: 'Thank you for twelve years of muddy paws and happy greetings.', labels: { dates: '2015 – 2027', script: '1' },
  }, 'a4'),
];

export const W4D_BIRTHDAY: Entry[] = [
  bd('bd4d-cake-candy', 'd4CakeCard', 'candy', 'fredoka-nunito', 'Birthday cake wish post', ['topic:celebration', 'happy birthday', 'cake', 'wish', 'cute', 'candles'], {
    kicker: 'Happy birthday', head: 'Make a wish, Ava!', sub: 'Seven candles, one big wish.', labels: { sf: 'pacifico' },
  }),
  bd('bd4d-cake-story', 'd4CakeCard', 'lavender', 'baloo-fredoka', 'Birthday cake story', ['topic:celebration', 'happy birthday', 'cake', 'story', 'purple', 'candles'], {
    kicker: 'It\'s my birthday', head: 'Cake first, questions later', sub: 'Thank you for all the lovely messages!',
  }, 'story'),
  bd('bd4d-cake-bakery', 'd4CakeCard', 'coral', 'alfa-worksans', 'Bakery birthday cake promo', ['topic:food', 'birthday cakes', 'bakery', 'custom cakes', 'order', 'promo'], {
    kicker: 'Crumb Club Bakery', head: 'Birthday cakes to order', sub: 'Choose your sponge, filling and message. 48 hours notice.', cta: 'crumbclub.example',
  }),
  bd('bd4d-stickers-shout', 'd4TypeStickers', 'sunshine', 'anton-roboto', 'Birthday shout-out post (stickers)', ['topic:celebration', 'birthday shout out', 'happy birthday', 'bold', 'stickers', 'friend'], {
    kicker: 'Birthday shout-out', head: 'Happy birthday, Jamal!', sub: 'Our favourite barista turns 25 today. Free cookie if you sing.', labels: { upper: '1' },
  }),
  bd('bd4d-stickers-story', 'd4TypeStickers', 'candy', 'alfa-worksans', 'Birthday story (stickers)', ['topic:celebration', 'happy birthday', 'story', 'stickers', 'pink', 'fun'], {
    kicker: 'Today\'s the day', head: 'Birthday girl!', sub: 'Send cake. And memes.',
  }, 'story'),
  bd('bd4d-stickers-team', 'd4TypeStickers', 'sky', 'jakarta-jakarta', 'Team birthday post (stickers)', ['topic:business', 'team birthday', 'office', 'colleague', 'happy birthday', 'stickers'], {
    kicker: 'Team Brightloop', head: 'Happy birthday, Priya', sub: 'Cake in the kitchen at 3 PM. Bring a fork.',
  }),
  bd('bd4d-bigage-40-post', 'd4BigAge', 'dusk', 'montserrat-opensans', '40th birthday post (big number)', ['topic:celebration', '40th birthday', 'milestone', 'balloons', 'happy birthday', 'party'], {
    kicker: 'Cheers to', head: 'Forty and fabulous', sub: 'Happy birthday, Rina!', labels: { age: '40' },
  }),
  bd('bd4d-bigage-18-story', 'd4BigAge', 'lime', 'bebas-inter', '18th birthday story (big number)', ['topic:celebration', '18th birthday', 'story', 'adult', 'party', 'balloons'], {
    kicker: 'Finally', head: 'Eighteen!', sub: 'Party on Saturday. Details in DMs.', labels: { age: '18' },
  }, 'story'),
  bd('bd4d-bigage-80-card', 'd4BigAge', 'ivory', 'cinzel-garamond', '80th birthday party invitation 5x7', ['topic:celebration', '80th birthday', 'milestone', 'invitation', 'grandma', 'elegant'], {
    kicker: 'Please join us to celebrate', head: 'Grandma Rose turns 80', sub: 'Afternoon tea with family and friends.', date: 'Sunday, 12 September 2027', time: '2 PM', place: 'Rosewood Tea Rooms', cta: 'RSVP to Kate', labels: { age: '80' },
  }, 'invitation-5x7'),
  bd('bd4d-arch-post', 'd4BalloonArch', 'coral', 'poppins-dmsans', 'Birthday balloon arch post', ['topic:celebration', 'happy birthday', 'balloon garland', 'party', 'coral', 'greeting'], {
    kicker: 'Hip hip hooray', head: 'Happy Birthday, Leo!', sub: 'Wishing you a year full of good surprises.',
  }),
  bd('bd4d-arch-story', 'd4BalloonArch', 'lavender', 'fredoka-nunito', 'Birthday balloon arch story', ['topic:celebration', 'happy birthday', 'balloon garland', 'story', 'purple', 'party'], {
    kicker: 'Party time', head: 'Mia\'s birthday bash', sub: 'Saturday · 6 PM · our place', cta: 'Reply to RSVP',
  }, 'story'),
  bd('bd4d-confetti-post', 'd4Confetti', 'dusk', 'alfa-worksans', 'Birthday party post (confetti)', ['topic:celebration', 'birthday party', 'confetti', 'invite', 'night', 'bold'], {
    kicker: 'You are invited', head: 'Rina\'s Birthday Bash', sub: 'Dinner, dancing and one embarrassing slideshow.', date: 'Sat 4 Sep', time: '8 PM', place: 'The Copper Room',
  }),
  bd('bd4d-disco-story', 'd4Disco', 'midnight', 'bebas-inter', 'Birthday disco story', ['topic:music', 'birthday party', 'disco', 'story', 'dance', 'night'], {
    kicker: 'Birthday disco', head: 'Dance for Dev', sub: 'Dress code: sparkle.', date: 'Fri 15 Oct', time: '9 PM', place: 'Starlight Hall',
  }, 'story'),
  bd('bd4d-heart-mum', 'd4BigHeart', 'blush', 'cormorant-vibes', 'Birthday post for mum (heart)', ['topic:kids', 'happy birthday mum', 'mom birthday', 'heart', 'love', 'family'], {
    kicker: 'Happy birthday', head: 'Mum', head2: 'With all our love', sub: 'To the heart of our family. Have the most wonderful day.', labels: { script: '1' },
  }),
  bd('bd4d-bouquet-friend', 'd4Bouquet', 'coral', 'cormorant-vibes', 'Birthday flowers post for a friend', ['topic:celebration', 'happy birthday', 'flowers', 'bouquet', 'friend', 'elegant'], {
    kicker: 'Happy birthday', head: 'To my favourite human', sub: 'Thank you for twenty years of friendship.', labels: { script: '1' },
  }),
  bd('bd4d-thennow-kid', 'd4ThenNow', 'sky', 'fredoka-nunito', 'Kid birthday then and now post', ['topic:kids', 'birthday', 'then and now', 'photos', 'growing up', 'proud parents'], {
    kicker: 'How did this happen?', head: 'Our baby is ten', sub: 'Happy birthday, Oliver. You grow taller every time we blink.', labels: { then: 'Age 1', now: 'Age 10', photo: 'kids', photo2: 'kids' },
  }),
  bd('bd4d-badge-story', 'd4ParentBadge', 'sunshine', 'fredoka-nunito', 'Birthday star badge story', ['topic:kids', 'birthday', 'birthday star', 'badge', 'story', 'kids'], {
    head: 'Happy birthday, Zara!', sub: 'Our birthday star turns seven today.', labels: { badge: '7 today', badgeTop: 'Birthday star' },
  }, 'story'),
  bd('bd4d-grid-card', 'd4HeartGrid', 'candy', 'fredoka-nunito', 'Birthday card 5x7 (heart pattern)', ['topic:love', 'birthday card', 'girlfriend', 'hearts', 'card', 'pink'], {
    kicker: 'Happy birthday', head: 'To my girl', sub: 'Every year I love you more. Cake is on me.', labels: { script: '1', sf: 'pacifico' },
  }, 'invitation-5x7'),
  bd('bd4d-ticket-card', 'd4InvTicket', 'sunshine', 'alfa-worksans', 'Birthday ticket invitation 5x7', ['topic:kids', 'birthday party', 'ticket', 'invitation', 'kids party', 'admit one'], {
    kicker: 'Admit one party animal', head: 'Ollie\'s 6th Birthday', sub: 'Games, cake and a magician in the garden.', date: 'Sat 10 Jul', time: '2 PM', place: '9 Linden Dr', cta: 'RSVP by 1 July',
  }, 'invitation-5x7'),
  bd('bd4d-floral-card', 'd4FloralFrame', 'paper', 'cormorant-vibes', 'Elegant birthday card 5x7 (florals)', ['topic:elegant', 'birthday card', 'florals', 'elegant', 'card', 'botanical'], {
    kicker: 'Wishing you', head: 'A beautiful birthday', sub: 'May this year bring you everything you hope for.',
  }, 'invitation-5x7'),
];

const CE = (...t: string[]) => ['printable', ...t];
export const W4D_CERT: Entry[] = [
  ce('ce4d-ribbon-achieve', 'd4CertRibbon', 'ivory', 'cinzel-garamond', 'Certificate of achievement (ribbon seal)', ['topic:education', ...CE('achievement', 'award certificate', 'gold seal', 'formal')], {
    brand: 'Northgate College', kicker: 'Certificate of', head: 'Achievement', sub: 'This certificate is proudly presented to', name: 'Jamal Ortiz', body: 'for outstanding results in the 2027 Regional Science Fair.', date: '18 June 2027', labels: { sig1: 'Dr. Rina Okafor', sig1r: 'Principal', sig2: 'Mark Ellis', sig2r: 'Head of Science', seal: 'Award 2027' },
  }),
  ce('ce4d-ribbon-employee', 'd4CertRibbon', 'royal', 'cinzel-garamond', 'Employee of the month certificate', ['topic:business', ...CE('employee of the month', 'recognition', 'award', 'navy')], {
    brand: 'Northwind Logistics', kicker: 'Award of', head: 'Excellence', sub: 'Employee of the Month · May 2027', name: 'Sofia Martinez', body: 'for going above and beyond for our customers and team.', date: '31 May 2027', labels: { sig1: 'Daniel Hayes', sig1r: 'Managing Director', sig2: 'Grace Liu', sig2r: 'Head of People', seal: 'Top performer' },
  }),
  ce('ce4d-ribbon-sport', 'd4CertRibbon', 'coral', 'montserrat-opensans', 'Sports day winner certificate', ['topic:fitness', ...CE('sports day', 'winner', 'first place', 'athletics')], {
    brand: 'Riverton Primary School', kicker: 'Sports day', head: 'First place', sub: 'This certificate is awarded to', name: 'Ella Brooks', body: 'winner of the Year 4 100 m sprint.', date: '12 July 2027', labels: { sig1: 'Mr. Tom Hale', sig1r: 'PE Teacher', seal: '1st' },
  }),
  ce('ce4d-ribbon-volunteer', 'd4CertRibbon', 'forest', 'playfair-lato', 'Volunteer appreciation certificate', ['topic:nonprofit', ...CE('volunteer', 'appreciation', 'thank you', 'charity')], {
    brand: 'Riverton Food Bank', kicker: 'Certificate of', head: 'Appreciation', sub: 'With heartfelt thanks to', name: 'Leo Fischer', body: 'for 200 hours of volunteering that fed more than 1,500 families.', date: 'December 2027', labels: { sig1: 'Joy Adeyemi', sig1r: 'Coordinator', sig2: 'Sam Patel', sig2r: 'Chair', seal: '200 hours' },
  }),
  ce('ce4d-ribbon-course', 'd4CertRibbon', 'slate', 'jakarta-jakarta', 'Course completion certificate', ['topic:education', ...CE('course completion', 'training', 'online course', 'professional')], {
    brand: 'Brightloop Academy', kicker: 'Certificate of', head: 'Completion', sub: 'This is to certify that', name: 'Hannah Moore', body: 'has successfully completed UX Research Foundations (24 hours).', date: '9 April 2027', labels: { sig1: 'Arjun Mehta', sig1r: 'Lead Instructor', sig2: 'BL-2027-0418', sig2r: 'Certificate ID', seal: 'Verified' },
  }),
  ce('ce4d-classic-merit', 'd4CertClassic', 'ivory', 'cinzel-garamond', 'Classic certificate of merit', ['topic:elegant', ...CE('merit', 'academic', 'classic', 'gold border')], {
    brand: 'Lakeview High School', kicker: 'Certificate of', head: 'Merit', sub: 'Presented to', name: 'Aisha Rahman', body: 'for excellence in mathematics and a generous spirit in class.', date: '25 June 2027', labels: { sig1: 'Mrs. Clara Bennett', sig1r: 'Headteacher' },
  }),
  ce('ce4d-classic-diploma', 'd4CertClassic', 'paper', 'cinzel-garamond', 'Diploma-style certificate', ['topic:education', ...CE('diploma', 'graduation', 'formal', 'classic')], {
    brand: 'Northgate Institute of Arts', kicker: 'Diploma in', head: 'Graphic Design', sub: 'Awarded to', name: 'Theo Walker', body: 'having completed the two-year programme with distinction.', date: '30 June 2027', labels: { sig1: 'Prof. Ian Moss', sig1r: 'Director' },
  }),
  ce('ce4d-classic-member', 'd4CertClassic', 'emerald', 'cinzel-garamond', 'Membership certificate (green and gold)', ['topic:business', ...CE('membership', 'club', 'society', 'green')], {
    brand: 'Riverton Rowing Club', kicker: 'Certificate of', head: 'Membership', sub: 'This certifies that', name: 'Oliver Grant', body: 'is a full member of the club for the 2027 season.', date: '1 March 2027', labels: { sig1: 'Rachel Kim', sig1r: 'Club Secretary' },
  }),
  ce('ce4d-classic-gift', 'd4CertClassic', 'blush', 'cormorant-vibes', 'Gift certificate (classic border)', ['topic:beauty', ...CE('gift certificate', 'spa', 'voucher', 'pink')], {
    brand: 'Rose & Mirror Studio', kicker: 'Gift certificate', head: 'A day of calm', sub: 'For', name: 'Maya Chen', body: 'one signature facial and a 60-minute massage. Valid for 12 months.', date: 'Code RM 2207', labels: { sig1: 'Rose & Mirror Studio', sig1r: 'roseandmirror.example' },
  }),
  ce('ce4d-classic-adoption', 'd4CertClassic', 'terracotta', 'playfair-lato', 'Pet adoption certificate', ['topic:kids', ...CE('pet adoption', 'adoption certificate', 'animal shelter', 'family')], {
    brand: 'Happy Tails Rescue', kicker: 'Official', head: 'Adoption Certificate', sub: 'Welcome home,', name: 'Pepper', body: 'adopted into the loving family of Nora & Sam on this day.', date: '14 May 2027', labels: { sig1: 'Lena Ortiz', sig1r: 'Shelter Manager' },
  }),
  ce('ce4d-modern-workshop', 'd4CertModern', 'ocean', 'grotesk-plex', 'Workshop participation certificate (modern)', ['topic:technology', ...CE('workshop', 'participation', 'modern', 'teal')], {
    brand: 'Dock 5 Studios', labels: { word: 'Certificate', sig1: 'Kai Tanaka', sig1r: 'Workshop Lead' }, kicker: 'of participation', head: 'Intro to Product Photography', sub: 'Presented to', name: 'Lily Chen', body: 'for completing the four-week evening workshop.', date: '22 May 2027',
  }),
  ce('ce4d-modern-hackathon', 'd4CertModern', 'lime', 'grotesk-plex', 'Hackathon winner certificate', ['topic:technology', ...CE('hackathon', 'winner', 'coding', 'tech')], {
    brand: 'Northgate Hack Week', labels: { word: 'Winner', sig1: 'Priya Nair', sig1r: 'Organiser', script: '' }, kicker: '1st place · 2027', head: 'Best Climate Hack', sub: 'Awarded to team', name: 'Green Byte', body: 'for "Leaflet", an app that maps shade trees on hot days.', date: '3 October 2027',
  }),
  ce('ce4d-modern-sales', 'd4CertModern', 'royal', 'jakarta-jakarta', 'Top sales award certificate', ['topic:business', ...CE('sales award', 'top performer', 'recognition', 'navy')], {
    brand: 'Harlow & Finch', labels: { word: 'Top Seller', sig1: 'James Harlow', sig1r: 'CEO' }, kicker: 'Q3 2027', head: 'Sales Excellence Award', sub: 'Presented to', name: 'Marcus Lee', body: 'for the highest client satisfaction score of the quarter.', date: '30 September 2027',
  }),
  ce('ce4d-modern-training', 'd4CertModern', 'coral', 'poppins-dmsans', 'First aid training certificate', ['topic:health', ...CE('first aid', 'training', 'safety', 'health')], {
    brand: 'Lifeline Training', labels: { word: 'Certified', sig1: 'Nurse Amy Clarke', sig1r: 'Instructor' }, kicker: 'First aid at work', head: 'Training Certificate', sub: 'This certifies that', name: 'Ben Carter', body: 'has completed the 6-hour emergency first aid course. Valid for 3 years.', date: '8 February 2027',
  }),
  ce('ce4d-modern-yoga', 'd4CertModern', 'mint', 'jakarta-jakarta', 'Yoga teacher training certificate', ['topic:fitness', ...CE('yoga', 'teacher training', 'wellness', 'mint')], {
    brand: 'Stillwater Yoga', labels: { word: 'Certified', sig1: 'Ava Lindqvist', sig1r: 'Lead Trainer', script: '1' }, kicker: '200-hour programme', head: 'Yoga Teacher Training', sub: 'Awarded to', name: 'Rosa Diaz', body: 'having completed all modules, practicum and assessment.', date: '1 August 2027',
  }),
  ce('ce4d-kids-star', 'd4CertKids', 'sky', 'fredoka-nunito', 'Star student certificate (kids)', ['topic:kids', ...CE('star student', 'school', 'kids award', 'rainbow')], {
    kicker: 'Hooray for you!', head: 'Star Student', sub: 'This award goes to', name: 'Zara Ahmed', body: 'for kindness, curiosity and always helping a friend.', date: '9 July 2027', labels: { sig1: 'Miss Rivera', sig1r: 'Class 2 Teacher' },
  }),
  ce('ce4d-kids-reading', 'd4CertKids', 'sunshine', 'fredoka-nunito', 'Reading champion certificate (kids)', ['topic:education', ...CE('reading challenge', 'kids award', 'library', 'books')], {
    kicker: 'Summer reading challenge', head: 'Reading Champion', sub: 'Well done,', name: 'Oliver Grant', body: 'for reading 30 books this summer!', date: 'August 2027', labels: { sig1: 'Riverton Library', sig1r: 'Children\'s Desk' },
  }),
  ce('ce4d-kids-swim', 'd4CertKids', 'mint', 'baloo-fredoka', 'Swimming badge certificate (kids)', ['topic:fitness', ...CE('swimming', 'kids award', 'lessons', 'sport')], {
    kicker: 'Splash Academy', head: '25 Metres Swum!', sub: 'Congratulations to', name: 'Leo Park', body: 'for swimming 25 metres without stopping.', date: '15 May 2027', labels: { sig1: 'Coach Tara', sig1r: 'Swim Teacher' },
  }),
  ce('ce4d-kids-potty', 'd4CertKids', 'candy', 'fredoka-nunito', 'Good behaviour award (kids)', ['topic:kids', ...CE('good behaviour', 'reward chart', 'kids award', 'home')], {
    kicker: 'Super helper award', head: 'Tidy Room Champion', sub: 'Presented to', name: 'Mia', body: 'for keeping her room tidy all week (even under the bed).', date: 'Sunday', labels: { sig1: 'Mum & Dad', sig1r: 'Proud parents' },
  }),
  ce('ce4d-ribbon-grad-kids', 'd4CertRibbon', 'lavender', 'fredoka-nunito', 'Preschool graduation certificate', ['topic:kids', ...CE('preschool graduation', 'kindergarten', 'graduate', 'kids')], {
    brand: 'Little Acorns Preschool', kicker: 'Preschool', head: 'Graduate', sub: 'Hooray for', name: 'Ayaan Khan', body: 'ready for big school and full of big ideas!', date: '16 July 2027', labels: { sig1: 'Mrs. Hughes', sig1r: 'Teacher', seal: 'Class of 2027' },
  }),
];

export const W4D_TICKET: Entry[] = [
  ts('ts4d-concert-dusk', 'd4TicketConcert', 'dusk', 'bebas-inter', 'Concert ticket (dark gradient)', ['topic:music', 'concert ticket', 'live music', 'gig', 'admission', 'night'], {
    kicker: 'Live in concert', head: 'The Paper Lanterns', sub: 'With special guests Halo Bay', date: 'Fri 22 Oct 2027', time: '7:30 PM', place: 'Starlight Hall', price: '$35', labels: { row: 'F', seat: '14', gate: 'B' },
  }),
  ts('ts4d-concert-midnight', 'd4TicketConcert', 'midnight', 'grotesk-plex', 'Jazz night ticket', ['topic:music', 'jazz', 'ticket', 'live music', 'club night', 'navy'], {
    kicker: 'Blue Room presents', head: 'Late Night Jazz', sub: 'The Miro Trio · two sets', date: 'Sat 6 Nov', time: '9 PM', place: 'The Blue Room', price: '$22', labels: { row: 'GA', seat: '—', gate: 'Main', admit: 'Admit one' },
  }),
  ts('ts4d-concert-lime', 'd4TicketConcert', 'lime', 'anton-roboto', 'Rock gig ticket (neon)', ['topic:music', 'rock concert', 'gig ticket', 'neon', 'band', 'admission'], {
    kicker: 'World tour 2027', head: 'Static Bloom', sub: 'Support: Night Swim', date: '14 Aug 2027', time: '8 PM', place: 'Riverton Arena', price: '$48', labels: { row: 'Floor', seat: 'Standing', gate: 'C' },
  }),
  ts('ts4d-concert-sport', 'd4TicketConcert', 'royal', 'oswald-sourcesans', 'Sports match ticket', ['topic:fitness', 'match ticket', 'football', 'stadium', 'sports event', 'season'], {
    kicker: 'League match', head: 'Riverton vs Lakeview', sub: 'Matchday 12 · Home end', date: 'Sat 18 Sep', time: '3 PM', place: 'Harbour Stadium', price: '$28', labels: { row: 'K', seat: '207', gate: '4' },
  }),
  ts('ts4d-gala-ivory', 'd4TicketGala', 'ivory', 'cinzel-garamond', 'Charity gala ticket (gold frame)', ['topic:nonprofit', 'gala ticket', 'charity dinner', 'black tie', 'formal', 'gold'], {
    kicker: 'An evening in aid of Riverton Hospice', head: 'The Winter Gala', sub: 'Black tie', date: 'Sat 4 Dec 2027', time: '7 PM', place: 'Grand Atrium', labels: { no: 'No. 0042', table: 'Table 7' },
  }),
  ts('ts4d-gala-wedding', 'd4TicketGala', 'blush', 'cormorant-vibes', 'Wedding reception ticket', ['topic:love', 'wedding ticket', 'reception', 'admit two', 'blush', 'elegant'], {
    kicker: 'You are invited to the wedding of', head: 'Ava & Leo', sub: 'Dinner, dancing and a lot of love', date: '12 June 2027', time: '4 PM', place: 'Riverside Hall', labels: { no: 'Admit two', admit: 'Guest pass', script: '1', table: 'Table 3' },
  }),
  ts('ts4d-gala-theatre', 'd4TicketGala', 'crimson', 'playfair-lato', 'Theatre ticket (velvet red)', ['topic:music', 'theatre ticket', 'play', 'stalls', 'show', 'red'], {
    kicker: 'The Old Vic Players present', head: 'A Midsummer Night\'s Dream', sub: 'Stalls · interval 20 minutes', date: 'Thu 9 Sep', time: '7:30 PM', place: 'Riverton Playhouse', labels: { no: 'H 12', admit: 'Stalls', table: 'Row H' },
  }),
  ts('ts4d-gala-ball', 'd4TicketGala', 'royal', 'cinzel-garamond', 'Masquerade ball ticket', ['topic:celebration', 'masquerade ball', 'prom', 'ball ticket', 'formal', 'navy'], {
    kicker: 'Lakeview High School', head: 'Masquerade Ball', sub: 'Masks required · carriages at midnight', date: 'Fri 25 Jun 2027', time: '7 PM', place: 'Civic Hall', labels: { no: 'No. 118' },
  }),
  ts('ts4d-retro-cinema', 'd4TicketRetro', 'crimson', 'alfa-worksans', 'Retro cinema ticket (admit one)', ['topic:retro', 'cinema ticket', 'movie night', 'admit one', 'vintage', 'red'], {
    kicker: 'Rooftop cinema', head: 'Movie Night', date: 'Fri 13 Aug', time: '9 PM', place: 'The Mill Rooftop', labels: { no: 'No. 001207' },
  }),
  ts('ts4d-retro-raffle', 'd4TicketRetro', 'sunshine', 'alfa-worksans', 'Raffle ticket', ['topic:nonprofit', 'raffle ticket', 'prize draw', 'fundraiser', 'school fair', 'yellow'], {
    kicker: 'Summer fair raffle', head: 'Prize Draw', date: 'Draw: Sat 10 Jul', time: '4 PM', place: 'Oak Park', labels: { admit: 'Ticket', one: 'No. 37', no: '$2 each' },
  }),
  ts('ts4d-retro-fair', 'd4TicketRetro', 'ocean', 'anton-roboto', 'Fairground ride ticket', ['topic:kids', 'fair ticket', 'carnival', 'rides', 'family day', 'retro'], {
    kicker: 'Riverton summer fair', head: 'Ride Pass', date: '17–18 Jul', time: '11 AM – 6 PM', place: 'Willow Park', labels: { admit: 'Rides', one: 'x 5', no: 'No. 4410' },
  }),
  ts('ts4d-retro-bake', 'd4TicketRetro', 'terracotta', 'alfa-worksans', 'Food festival tasting ticket', ['topic:food', 'food festival', 'tasting ticket', 'street food', 'event', 'retro'], {
    kicker: 'Street food weekend', head: 'Tasting Token', date: 'Sat 4 Sep', time: 'Noon – 9 PM', place: 'Dock Road Market', labels: { admit: 'Good for', one: 'One plate', no: 'No. 2290' },
  }),
  ts('ts4d-fest-summer', 'd4TicketFestival', 'sunshine', 'anton-roboto', 'Music festival weekend pass', ['topic:music', 'festival ticket', 'weekend pass', 'summer festival', 'lineup', 'wristband'], {
    kicker: 'Riverton Fields', head: 'Sunfield Festival', date: '13–15 Aug 2027', place: 'Willow Park', price: '$129', items: ['Static Bloom', 'Halo Bay', 'The Paper Lanterns', 'Night Swim', 'Miro Trio', 'DJ Coral'], labels: { pass: 'Weekend pass' },
  }),
  ts('ts4d-fest-dusk', 'd4TicketFestival', 'dusk', 'bebas-inter', 'Night festival day ticket', ['topic:music', 'festival ticket', 'day pass', 'electronic', 'night', 'lineup'], {
    kicker: 'After dark', head: 'Neon Harbour', date: 'Sat 4 Sep 2027', place: 'Harbour Steps', price: '$59', items: ['Lumen', 'Kite Choir', 'Moss & Ivy', 'DJ Rina', 'Velvet Static', 'Orbit 9'], labels: { pass: 'Saturday pass' },
  }),
  ts('ts4d-fest-conf', 'd4TicketFestival', 'ocean', 'jakarta-jakarta', 'Conference pass ticket', ['topic:business', 'conference pass', 'summit', 'badge', 'speakers', 'tech event'], {
    kicker: 'Leaders Summit 2027', head: 'Full Access Pass', date: '22–23 Sep 2027', place: 'Lakeview Convention Centre', price: '$249', items: ['Rina Okafor', 'Daniel Hayes', 'Priya Nair', 'Kai Tanaka', 'Grace Liu', '+ 20 speakers'], labels: { pass: 'Delegate' },
  }),
];

export const W4D_IG: Entry[] = [
  ig('ig4d-baby-announce', 'd4BabyMobile', 'sky', 'fredoka-nunito', 'Baby birth announcement post', ['topic:kids', 'birth announcement', 'baby boy', 'newborn', 'welcome baby', 'clouds'], {
    kicker: 'Welcome to the world', head: 'Noah James', sub: 'Born 2 March 2027 · 3.4 kg · 51 cm', note: 'Mum and baby are doing beautifully.', labels: { mobile: 'cloud,moon,star,cloud', script: '1' },
  }),
  ig('ig4d-baby-reveal', 'd4BalloonArch', 'candy', 'fredoka-nunito', 'Pregnancy announcement post', ['topic:kids', 'pregnancy announcement', 'baby on the way', 'expecting', 'balloons', 'family news'], {
    kicker: 'Coming October 2027', head: 'Baby Kim is on the way', sub: 'Our hearts (and our fridge) are already full.',
  }),
  ig('ig4d-engaged', 'd4PhotoHeart', 'blush', 'cormorant-vibes', 'Engagement announcement post', ['topic:love', 'engagement announcement', 'we are engaged', 'she said yes', 'photo', 'ring'], {
    kicker: 'She said yes!', head: 'We\'re engaged', sub: 'Hannah & James · 14.02.2027', labels: { photo: 'wedding' },
  }),
  ig('ig4d-married', 'd4ThenNow', 'ivory', 'cormorant-vibes', 'Just married thank-you post', ['topic:love', 'just married', 'wedding thank you', 'newlyweds', 'photos', 'couple'], {
    kicker: 'Mr & Mrs Moore', head: 'Thank you for celebrating with us', sub: 'Our hearts are still dancing.', labels: { then: 'The vows', now: 'The party', photo: 'wedding', photo2: 'flowers', script: '1' },
  }),
  ig('ig4d-grad-congrats', 'd4GradCap', 'royal', 'montserrat-opensans', 'Graduation congratulations post', ['topic:education', 'graduation', 'congrats grad', 'class of 2027', 'proud', 'mortarboard'], {
    kicker: 'Proud of you', head: 'Congratulations, Ethan!', sub: 'BSc Computer Science, First Class Honours.', labels: { year: '2027' },
  }),
  ig('ig4d-grad-shop', 'd4GradCap', 'emerald', 'bebas-inter', 'Graduation gift promo post', ['topic:ecommerce', 'graduation gifts', 'gift guide', 'promo', 'class of 2027', 'shop'], {
    kicker: 'Gifts for grads', head: '15% off grad gifts', sub: 'Engraved pens, leather planners and more until 30 June.', cta: 'Shop at lumen.example', labels: { year: '2027' },
  }),
  ig('ig4d-retire', 'd4ParentBadge', 'ocean', 'poppins-dmsans', 'Retirement congratulations post', ['topic:business', 'retirement', 'congratulations', 'farewell', 'colleague', 'badge'], {
    head: 'Happy retirement, Linda!', sub: 'Thirty-two years, thousands of smiles. Enjoy every minute.', labels: { badge: '32 years', badgeTop: 'Legend' },
  }),
  ig('ig4d-newjob', 'd4TypeStickers', 'lime', 'grotesk-plex', 'New job announcement post', ['topic:business', 'new job', 'career news', 'announcement', 'linkedin', 'stickers'], {
    kicker: 'Personal news', head: 'New job, who dis?', sub: 'Thrilled to join Brightloop as Senior Designer.',
  }),
  ig('ig4d-housewarm', 'd4ArchGarden', 'terracotta', 'dmserif-dmsans', 'New home announcement post', ['topic:real-estate', 'new home', 'we bought a house', 'housewarming', 'keys', 'announcement'], {
    kicker: 'We got the keys!', head: 'Home sweet home', sub: 'Housewarming soon. Bring snacks, not furniture.', labels: { photo: 'homes' },
  }),
  ig('ig4d-bday-cake', 'd4CakeCard', 'coral', 'dmserif-dmsans', 'Birthday celebration post (cake)', ['topic:celebration', 'happy birthday', 'cake', 'post', 'celebration', 'candles'], {
    kicker: 'Turning 30 today', head: 'Thirty, flirty and thriving', sub: 'Thank you for all the birthday love!',
  }),
  ig('ig4d-anniv-shop', 'd4AnnivYears', 'forest', 'cinzel-garamond', 'Shop anniversary celebration post', ['topic:ecommerce', 'shop anniversary', 'birthday sale', 'small business', 'thank you', 'milestone'], {
    kicker: 'Maple & Moss turns 5', head: 'Thank you for five years', sub: '20% off everything this weekend to say thanks.', labels: { years: '5' },
  }),
  ig('ig4d-followers-thanks', 'd4Bouquet', 'mint', 'tiro-cormorant', 'Thank you followers post (bouquet)', ['topic:marketing', 'thank you', '10k followers', 'milestone', 'flowers', 'community'], {
    kicker: '10,000 of you!', head: 'Thank you for blooming with us', sub: 'Giveaway on Friday. Stay tuned.', labels: { script: '1' },
  }),
  ig('ig4d-teacher', 'd4Collar', 'sunshine', 'fredoka-nunito', 'Teacher appreciation post', ['topic:education', 'teacher appreciation', 'thank you teacher', 'school', 'end of term', 'kids'], {
    kicker: 'Teacher appreciation week', head: 'Thank you, Mr. Hale', sub: 'For making Year 4 the best year yet.',
  }),
];
