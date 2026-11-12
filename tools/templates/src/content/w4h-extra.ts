/** W4-H top-up entries on the W4-H layouts (more letters, numbers, puzzles and service print). Fictional names. */
import type { Entry } from '../catalog.ts';
import { hh, S } from './w4h-def.ts';
import { letter, number } from './w4h-kids.ts';

const ws = hh('worksheet');
const pl = hh('planner');
const cl = hh('calendar');
const nt = hh('notice');
const pc = hh('price-list');
const fl = hh('flyer');
const po = hh('poster');
const ce = hh('certificate');
const lb = hh('label');
const bm = hh('bookmark');
const site = 'Little Learners Printables · littlelearners.example';
void S;

export const W4H_EXTRA: Entry[] = [
  letter('F', 'coral', 'baloo-fredoka', ['noto:fish|fish', 'noto:frog|frog', 'noto:fox|fox'], ['noto:frog', 'noto:cat-face', 'noto:fox', 'noto:egg', 'noto:fish', 'noto:sun']),
  letter('G', 'mint', 'fredoka-nunito', ['noto:grapes|grapes', 'noto:giraffe|giraffe', 'noto:guitar|guitar'], ['noto:giraffe', 'noto:duck', 'noto:grapes', 'noto:lion', 'noto:guitar', 'noto:kite']),
  letter('H', 'sky', 'baloo-fredoka', ['noto:house|house', 'noto:horse-face|horse', 'noto:hedgehog|hedgehog'], ['noto:horse-face', 'noto:sun', 'noto:house', 'noto:bear', 'noto:hedgehog', 'noto:egg']),
  letter('K', 'lavender', 'fredoka-nunito', ['noto:kite|kite', 'noto:koala|koala', 'noto:kiwi-fruit|kiwi'], ['noto:koala', 'noto:fish', 'noto:kite', 'noto:owl', 'noto:kiwi-fruit', 'noto:pear']),
  letter('L', 'sunshine', 'baloo-fredoka', ['noto:lion|lion', 'noto:lemon|lemon', 'noto:lady-beetle|ladybird'], ['noto:lemon', 'noto:bus', 'noto:lion', 'noto:frog', 'noto:lady-beetle', 'noto:sun']),
  letter('P', 'candy', 'fredoka-nunito', ['noto:pig-face|pig', 'noto:pear|pear', 'noto:penguin|penguin'], ['noto:penguin', 'noto:cat-face', 'noto:pear', 'noto:duck', 'noto:pig-face', 'noto:kite']),
  number(4, 'four', 'emerald', 'fredoka-nunito', 'noto:lady-beetle'),
  number(6, 'six', 'terracotta', 'baloo-fredoka', 'noto:cupcake'),
  number(8, 'eight', 'royal', 'fredoka-nunito', 'noto:octopus'),
  number(9, 'nine', 'blush', 'baloo-fredoka', 'noto:cherries'),
  ws('ws4h-maze-snail', 'h4WsMaze', 'forest', 'baloo-fredoka', 'Snail to leaf maze worksheet (easy)', ['topic:kids', 'topic:nature', 'maze', 'easy maze', 'preschool', 'activity sheet', 'snail'], {
    kicker: 'Puzzle time · Ages 3–5', head: 'Slow and steady snail', sub: 'Help the snail reach its tasty leaf. Go slowly, just like a snail!', brand: site, icon: 'noto:snail', labels: { from: 'noto:snail', to: 'noto:leafy-green', cols: '6', rows: '8' },
  }),
  ws('ws4h-maze-truck', 'h4WsMaze', 'crimson', 'fredoka-nunito', 'Fire engine maze worksheet', ['topic:kids', 'maze', 'puzzle', 'vehicles', 'fire engine', 'activity sheet'], {
    kicker: 'Puzzle time · Ages 6–8', head: 'Race to the fire station', sub: 'Find the quickest road for the fire engine.', brand: site, icon: 'noto:fire-engine', labels: { from: 'noto:fire-engine', to: 'noto:house', cols: '11', rows: '13' },
  }),
  ws('ws4h-wordsearch-ocean', 'h4WsWordSearch', 'ocean', 'fredoka-nunito', 'Ocean animals word search', ['topic:kids', 'topic:nature', 'word search', 'ocean animals', 'puzzle', 'spelling'], {
    kicker: 'Word puzzles · Grade 2–3', head: 'Under the sea word search', sub: 'Find the sea creatures. Words go across, down and diagonally.', brand: site, icon: 'noto:octopus', labels: { n: '11' },
    items: ['noto:whale|WHALE', 'noto:crab|CRAB', 'noto:octopus|OCTOPUS', 'noto:dolphin|DOLPHIN', 'noto:shark|SHARK', 'noto:jellyfish|JELLYFISH', 'noto:tropical-fish|FISH', 'noto:spiral-shell|SHELL'],
  }),
  ws('ws4h-wordsearch-transport', 'h4WsWordSearch', 'sunshine', 'baloo-fredoka', 'Transport word search', ['topic:kids', 'word search', 'transport', 'vehicles', 'puzzle', 'vocabulary'], {
    kicker: 'Word puzzles · Grade 1–2', head: 'On the move word search', sub: 'Find all the ways to travel.', brand: site, icon: 'noto:bus', labels: { n: '10', diag: '0' },
    items: ['noto:bus|BUS', 'noto:train|TRAIN', 'noto:bicycle|BIKE', 'noto:airplane|PLANE', 'noto:sailboat|BOAT', 'noto:automobile|CAR', 'noto:tractor|TRACTOR', 'noto:helicopter|COPTER'],
  }),
  ws('ws4h-dots-heart', 'h4WsDots', 'candy', 'fredoka-nunito', 'Heart dot-to-dot worksheet', ['topic:kids', 'dot to dot', 'connect the dots', 'heart', 'counting', 'valentine activity'], {
    kicker: 'Connect the dots · 1 to 18', head: 'Join the dots: a big heart', sub: 'Count from 1 to 18 to draw a heart for someone you love.', brand: site, icon: 'noto:red-heart', labels: { shape: 'heart', after: 'Write a kind message inside!' },
  }),
  ws('ws4h-dots-tree', 'h4WsDots', 'emerald', 'baloo-fredoka', 'Tree dot-to-dot worksheet', ['topic:kids', 'topic:nature', 'dot to dot', 'connect the dots', 'tree', 'counting'], {
    kicker: 'Connect the dots · 1 to 15', head: 'Join the dots: a tall tree', sub: 'Join the dots in order, then decorate your tree.', brand: site, icon: 'noto:evergreen-tree', labels: { shape: 'tree', after: 'Add birds, apples or snow!' },
  }),
  pl('pl4h-daily-mono', 'h4PlanDaily', 'mono', 'grotesk-plex', 'Minimal daily planner (black and white)', ['topic:minimal', 'daily planner', 'minimal planner', 'black and white', 'printable', 'to do list'], {
    kicker: 'Daily', head: 'Focus on what matters.', labels: { day: '__________', date: '__', month: 'Date', start: '6', end: '22' },
  }),
  pl('pl4h-weekly-sunshine', 'h4PlanWeekly', 'sunshine', 'fredoka-nunito', 'Family weekly planner (bright)', ['topic:kids', 'family planner', 'weekly planner', 'kids activities', 'chores', 'organizer'], {
    kicker: 'Family planner', head: 'Our Busy Week', labels: { habits: 'Chores|Reading|Outdoors|Screen-free' }, items: ['Swimming on Tuesday', 'Book library visit', 'Grandma’s birthday Sat'],
  }),
  cl('cl4h-linear-crimson', 'h4CalYearLinear', 'crimson', 'oswald-sourcesans', '2027 bold linear wall planner', ['topic:bold', 'wall planner', 'year planner', 'linear calendar', 'office', 'red'], {
    kicker: 'Wall planner', head: '2027', sub: 'Every day of the year on one page', brand: 'Harbor Logistics · Planning office',
  }, 'calendar-a4'),
  cl('cl4h-portrait-mint', 'h4CalYearPortrait', 'mint', 'jakarta-jakarta', '2027 fresh one-page calendar', ['topic:lifestyle', 'year calendar', 'mint', 'printable calendar', 'monday start', 'simple'], {
    kicker: 'Calendar', head: '2027', sub: 'A fresh year ahead', labels: { start: '1' },
  }, 'a4'),
  nt('nt4h-board-sciencefair', 'h4NoticeBoard', 'sky', 'jakarta-jakarta', 'Science fair notice poster', ['topic:science', 'topic:education', 'science fair', 'school event', 'notice board', 'students'], {
    kicker: 'Calling young scientists', head: 'Science Fair 2027', labels: { month: 'APR', day: '30', listHead: 'How to enter' }, sub: 'Show us your best experiment, invention or investigation. Prizes for every year group!', time: 'Friday, 1:00 – 4:00 pm', place: 'School hall', items: ['Register by 16 April', 'Work alone or in pairs', 'Bring a tri-fold display', 'Families welcome after 3 pm'], cta: 'Ask Mr. Kim for a form', brand: 'Pinecrest Middle School',
  }),
  nt('nt4h-notice-uniform', 'h4SchoolNotice', 'emerald', 'playfair-lato', 'School uniform policy notice', ['topic:education', 'school notice', 'uniform policy', 'parents letter', 'official notice', 'school rules'], {
    kicker: 'NOTICE', brand: 'Oakridge Academy', icon: 'lucide:shirt', head: 'Updated Uniform Guidance for the New Term', date: '1 August 2027',
    body: 'Dear Parents and Carers,\nFrom September, students may wear the new optional school fleece in cold weather. All other uniform items remain unchanged. Please label every item with your child’s name.\nOur second-hand uniform shop will open on the first Friday of each month, with all proceeds going to the school library.',
    items: ['Fleece|Optional, navy with logo', 'PE kit|Plain white top, navy shorts', 'Shoes|Black, flat and polishable', 'Uniform shop|First Friday, 3–4 pm'], labels: { addr: '5 Ridge Road, Oakridge', ref: 'OA/2027/088', sig: 'Mr. Kofi Adeyemi', sigr: 'Deputy Head' },
  }),
  pc('pc4h-salon-massage', 'h4PriceSalon', 'terracotta', 'dmserif-dmsans', 'Massage studio price list', ['topic:health', 'topic:beauty', 'massage prices', 'wellness', 'price list', 'spa'], {
    kicker: 'Treatments', head: 'Knead Massage Studio', phone: '+1 555 0176', web: 'knead.example', note: 'Gift vouchers available for every treatment.', labels: { photo: 'plants' },
    items: ['# Massage', 'Back, neck & shoulders · 30 min||40', 'Full body · 60 min||70', 'Sports massage · 60 min||75', '# Add-ons', 'Hot stones||15', 'Aromatherapy oil||8', 'Scalp massage||12'],
  }),
  pc('pc4h-bands-web', 'h4PriceBands', 'midnight', 'grotesk-plex', 'Web design packages price list', ['topic:technology', 'web design prices', 'website packages', 'freelancer', 'pricing', 'agency'], {
    kicker: 'Website packages', head: 'Pixel & Pine Web Studio', sub: 'Fast, accessible websites for small businesses.', phone: '+1 555 0198', web: 'pixelpine.example',
    items: ['Starter|$900|one-off|1-page site;Mobile friendly;Contact form;Basic SEO', 'Business|$2,400|one-off|Up to 6 pages;Blog;Analytics;Training session|Most popular', 'Shop|$4,200|one-off|Online shop;Payments set-up;50 products added;Launch support'],
  }),
  fl('fl4h-check-pest', 'h4FlyCheck', 'emerald', 'montserrat-opensans', 'Pest control service flyer', ['topic:business', 'pest control', 'home services', 'service flyer', 'exterminator', 'local business'], {
    kicker: 'Pest control', head: 'Pest-free homes, fast', sub: 'Safe treatments for homes, shops and restaurants.', items: ['Ants, wasps and mice', 'Child and pet safe', 'Same-day call-outs', 'Follow-up visit included'], price: '$79', old: 'From', cta: 'Call for a free inspection', phone: '+1 555 0192', web: 'clearhome.example', labels: { photo: 'interior' },
  }),
  fl('fl4h-steps-laundry', 'h4FlySteps', 'sky', 'poppins-dmsans', 'Laundry pickup service flyer', ['topic:business', 'laundry service', 'dry cleaning', 'pickup and delivery', 'service flyer', 'how it works'], {
    kicker: 'Laundry & dry cleaning', head: 'We wash. You relax.', sub: 'Free pickup and delivery, ready in 48 hours.', items: ['Book a pickup|Online or by phone', 'We clean|Washed, dried and folded or pressed', 'Delivered|Back to your door in 48 hours'], note: 'First bag free for new customers', phone: '+1 555 0189', web: 'freshfold.example', cta: 'Book now', icon: 'lucide:shirt', labels: { photo: 'interior' },
  }),
  fl('fl4h-pair-carpet', 'h4FlyPair', 'terracotta', 'oswald-sourcesans', 'Carpet cleaning flyer (before and after)', ['topic:business', 'carpet cleaning', 'before and after', 'upholstery', 'home services', 'flyer'], {
    kicker: 'Carpet & upholstery', head: 'Like-new carpets in a day', sub: 'Deep steam cleaning removes stains, dust and odours. Dry in a few hours.', items: ['lucide:droplets|Steam clean', 'lucide:sofa|Sofas too', 'lucide:leaf|Pet safe', 'lucide:clock|Dry fast'], off: '3 rooms for $99', cta: 'this month', phone: '+1 555 0184', web: 'freshpile.example', labels: { photos: 'rooms|interior', pair: 'Before|After' },
  }),
  po('po4h-bold-plumber', 'h4PosterBold', 'royal', 'anton-roboto', 'Plumbing service poster', ['topic:business', 'plumber', 'plumbing service', 'bold poster', 'emergency repairs', 'home services'], {
    kicker: 'FlowRight Plumbing', head: 'Leak? Clog? Call us.', sub: 'Licensed plumbers on call 24/7 across the city.', items: ['lucide:droplets|Leaks fixed', 'lucide:bath|Bathrooms', 'lucide:flame|Boilers', 'lucide:wrench|Repairs', 'lucide:clock|24/7 call-out', 'lucide:shield-check|Guaranteed'], phone: '+1 555 0111', web: 'flowright.example', cta: 'No call-out fee',
  }),
  po('po4h-hours-bakery', 'h4PosterHours', 'blush', 'dmserif-dmsans', 'Bakery opening hours poster', ['topic:food', 'bakery', 'opening hours', 'shop poster', 'cafe', 'pastries'], {
    brand: 'Rosewood Bakery', head: 'Fresh from the oven, every morning', sub: 'Sourdough, pastries and celebration cakes made by hand.', icon: 'lucide:croissant', items: ['Sourdough & rye loaves', 'Croissants & buns', 'Celebration cakes', 'Coffee to go', 'Gluten-free bakes'], cta: 'Order cakes 48 hours ahead', phone: '+1 555 0161', web: 'rosewoodbakery.example', place: '62 Rosewood Lane', labels: { hours: 'Mon – Tue|Closed;Wed – Fri|7:30 am – 3 pm;Saturday|7:30 am – 4 pm;Sunday|8 am – 1 pm', photo: 'bakery' },
  }),
  ce('ce4h-laurel-sports', 'h4CertLaurel', 'crimson', 'oswald-sourcesans', 'Sports day winner certificate', ['topic:fitness', 'sports certificate', 'sports day', 'winner award', 'school sports', 'certificate'], {
    brand: 'Riverside Academy', kicker: 'Sports day 2027', head: 'First Place', sub: 'Awarded to', name: 'Ella Brooks', body: 'for winning the Year 5 girls’ 100 metres sprint.', date: '18 June 2027', icon: 'lucide:trophy', labels: { sig1: 'Mr. Tom Hale', sig1r: 'PE Teacher' },
  }),
  ce('ce4h-course-yoga', 'h4CertCourse', 'lavender', 'dmserif-dmsans', 'Yoga teacher training certificate', ['topic:fitness', 'topic:health', 'yoga certificate', 'teacher training', 'course completion', 'wellness'], {
    brand: 'Stillpoint Yoga School', kicker: 'Certificate of completion', sub: 'This certifies that', name: 'Rosa Díaz', head: '200-Hour Yoga Teacher Training', body: 'has completed all modules, practicum and assessment, and is qualified to teach.', date: '1 July 2027', icon: 'lucide:flower-2', labels: { hours: '200 hours', id: 'SPY-200-0712', seal: 'Certified', sig1: 'Ines Moreau', sig1r: 'Lead Trainer' },
  }),
  lb('lb4h-jar-pickles', 'h4LabelJar', 'emerald', 'alfa-worksans', 'Pickle jar label', ['topic:food', 'jar label', 'pickles', 'homemade', 'round sticker', 'farmers market'], {
    brand: 'Old Barn Pantry', head: 'Dill Pickles', sub: 'Crunchy, tangy, small batch', icon: 'noto:cucumber', labels: { weight: '500 g' },
  }),
  lb('lb4h-names-bath', 'h4LabelNames', 'ocean', 'poppins-dmsans', 'Bathroom storage labels sheet', ['topic:lifestyle', 'storage labels', 'bathroom organisation', 'home labels', 'organising', 'stickers'], {
    kicker: 'Bathroom', name: 'Towels & linens', icons: ['noto:soap', 'noto:toothbrush', 'noto:sponge', 'noto:bucket', 'noto:droplet', 'noto:broom'],
  }),
  bm('bm4h-quote-dream', 'h4BookmarkQuote', 'royal', 'playfair-lato', 'Dreamy quote bookmark (navy)', ['topic:motivation', 'quote bookmark', 'navy and gold', 'bookmark', 'reading', 'gift'], {
    quote: 'Read widely, dream boldly, and keep a pencil close.', author: 'Starbright Primary Library', brand: 'starbright.example',
  }),
  bm('bm4h-tracker-kids', 'h4BookmarkTracker', 'candy', 'fredoka-nunito', 'Kids reading tracker bookmark', ['topic:kids', 'reading tracker', 'bookmark', 'reading challenge', 'colour in', 'printable'], {
    kicker: 'Colour a circle', head: 'Every Night I Read', brand: 'Little Oaks Academy', labels: { n: '20', listHead: 'My favourite books' },
  }),
];
