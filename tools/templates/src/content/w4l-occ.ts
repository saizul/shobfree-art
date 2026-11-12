/** W4-L occasions: Thanksgiving, Halloween, Christmas, New Year, anniversary, parents' days, greeting cards. English, original copy. */
import type { Entry } from '../catalog.ts';
import { ll, styles } from './w4l-def.ts';

styles('editorial', 'l4OccCover', 'l4OccMenu', 'l4OccStamp', 'l4OccArch');
styles('swiss', 'l4OccSwiss', 'l4OccPattern');
styles('foil', 'l4OccFoil');
styles('doodle', 'l4OccDoodle', 'l4OccPolaroids', 'l4OccLetter');
styles('duotone', 'l4OccDuotone');
styles('plain', 'l4OccTicket');

const tg = ll('thanksgiving'), hw = ll('halloween'), xm = ll('christmas'), ny = ll('new-year'), an = ll('anniversary'), md = ll('mothers-day'), gc = ll('greeting-card');

export const W4L_OCC: Entry[] = [
  /* ---------------- Thanksgiving (16) ---------------- */
  tg('tg4l-cover-harvest', 'l4OccCover', 'terracotta', 'playfair-lato', 'Thanksgiving magazine cover post', ['topic:food', 'topic:celebration', 'harvest issue', 'thanksgiving recipes', 'magazine cover'], {
    kicker: 'The November issue · Vol. 12', head: 'Gather round: the harvest table', sub: 'Twelve dishes, one long afternoon', labels: { mast: 'Harvest', photo: 'produce', flash: 'Pie guide inside' }, items: ['Inside|Pies, ranked', 'Plus|Table settings'],
  }),
  tg('tg4l-cover-story', 'l4OccCover', 'paper', 'dmserif-dmsans', 'Thanksgiving recipe magazine story', ['topic:food', 'recipe story', 'thanksgiving dinner', 'magazine'], {
    kicker: 'Special edition · November', head: 'The slow-roast issue', sub: 'Everything you need for Thursday', labels: { mast: 'Gather', photo: 'food', duo: '#3d2314|#f6e2c8' }, items: ['Starters|Squash soup in 20 minutes', 'Sides|Five stuffings', 'Dessert|Maple pecan tart'],
  }, 'story'),
  tg('tg4l-swiss-28', 'l4OccSwiss', 'paper', 'grotesk-plex', 'Thanksgiving Swiss numeral post (closed notice)', ['topic:business', 'holiday hours', 'closed for thanksgiving', 'store notice'], {
    kicker: 'Holiday hours', head: 'Closed Thursday. Grateful always.', sub: 'Our team is home with family. Back Friday 9 AM with coffee on.', date: 'Thu 26 Nov', time: 'Closed', place: 'Fri: 9 AM–6 PM', labels: { num: '26', motif: 'leaf' },
  }),
  tg('tg4l-swiss-drive', 'l4OccSwiss', 'mint', 'grotesk-plex', 'Thanksgiving food drive story (Swiss)', ['topic:nonprofit', 'food drive', 'canned food', 'donate', 'community'], {
    kicker: 'Community food drive', head: 'Fill 500 tables this Thanksgiving', sub: 'Drop tins, rice and pasta at any library branch.', date: '1–24 Nov', place: 'All branches', labels: { num: '500', motif: 'house' },
  }, 'story'),
  tg('tg4l-foil-grateful', 'l4OccFoil', 'forest', 'cinzel-garamond', 'Gold foil Thanksgiving greeting post', ['topic:celebration', 'happy thanksgiving', 'grateful', 'thankful', 'gold'], {
    kicker: 'Happy Thanksgiving', head: 'Grateful', head2: 'for every one of you', sub: 'From all of us at Fern & Field', labels: { motif: 'maple' },
  }),
  tg('tg4l-foil-dinner', 'l4OccFoil', 'royal', 'cinzel-garamond', 'Thanksgiving dinner invitation story (gold)', ['topic:food', 'topic:celebration', 'dinner invitation', 'friendsgiving'], {
    kicker: 'You are invited', head: 'Thanksgiving Dinner', head2: 'at the Lees', sub: 'Bring your appetite (and a dessert).', date: 'Thursday 26 November', time: '4 PM', place: '21 Elm Row', labels: { motif: 'wheat' },
  }, 'story'),
  tg('tg4l-doodle-thankful', 'l4OccDoodle', 'paper', 'fredoka-nunito', 'Doodle thankful list post (kids)', ['topic:kids', 'topic:education', 'gratitude', 'classroom', 'thankful'], {
    kicker: 'Room 4 says', head: 'We are thankful for…', sub: 'Pancakes, puddles, best friends, Mr Biscuit the class fish and recess.', cta: 'Add yours below!', labels: { motif: 'leaf,pumpkin,sun,heart' },
  }),
  tg('tg4l-doodle-friends', 'l4OccDoodle', 'coral', 'baloo-fredoka', 'Friendsgiving doodle story', ['topic:food', 'topic:celebration', 'friendsgiving', 'potluck', 'party'], {
    kicker: 'Potluck time', head: 'Friendsgiving!', sub: 'You bring a dish, we bring the playlist and too many candles.', date: 'Sat 28 Nov · 6 PM', place: 'Flat 3, Juniper House', cta: 'Sign up for a dish', labels: { motif: 'pumpkin,leaf,cup,star' },
  }, 'story'),
  tg('tg4l-duo-farm', 'l4OccDuotone', 'terracotta', 'alfa-worksans', 'Farm shop Thanksgiving duotone post', ['topic:food', 'topic:ecommerce', 'farm shop', 'order turkey', 'pre-order'], {
    kicker: 'Order by 20 November', head: 'Your Thanksgiving, from our farm', sub: 'Turkeys, squash, apples and fresh pies. Collect Wednesday.', date: 'Pickup Wed 25 Nov', labels: { photo: 'produce', motif: 'leaf', duo: '#3d1f0f|#f8dcb8' },
  }),
  tg('tg4l-stamp-greet', 'l4OccStamp', 'terracotta', 'playfair-lato', 'Thanksgiving postage stamp greeting', ['topic:celebration', 'happy thanksgiving', 'vintage stamp', 'greeting'], {
    kicker: 'Season’s greetings', head: 'With thanks, from our table to yours', sub: 'Wishing you a warm and easy Thanksgiving.', labels: { motif: 'acorn', value: '26 Nov', pm: 'Thankful', year: '2026' },
  }),
  tg('tg4l-pattern-hours', 'l4OccPattern', 'puja', 'grotesk-plex', 'Thanksgiving holiday hours story (leaf pattern)', ['topic:business', 'holiday hours', 'opening times', 'store'], {
    kicker: 'Thanksgiving week', head: 'Holiday opening hours', sub: 'Wed 9–5 · Thu closed · Fri 10–8 · Sat 9–6', brand: 'Juniper Hardware', labels: { motif: 'leaf,acorn' },
  }, 'story'),
  tg('tg4l-menu-dinner', 'l4OccMenu', 'paper', 'cinzel-garamond', 'Thanksgiving dinner menu post', ['topic:food', 'thanksgiving menu', 'dinner menu', 'restaurant'], {
    kicker: 'Thursday 26 November', head: 'The Thanksgiving menu', items: ['To start|Butternut soup', 'Main|Herb roast turkey', 'Sides|Cornbread stuffing', 'Also|Maple carrots', 'Dessert|Pecan pie', 'To finish|Cider & coffee'], date: 'Seatings 1 PM & 5 PM', labels: { motif: 'wheat' },
  }),
  tg('tg4l-menu-story', 'l4OccMenu', 'forest', 'cinzel-garamond', 'Thanksgiving restaurant set menu story', ['topic:food', 'set menu', 'restaurant', 'prix fixe'], {
    kicker: 'Hearth & Vine · $48', head: 'A harvest supper', items: ['One|Roasted beet salad', 'Two|Wild mushroom broth', 'Three|Turkey, gravy, greens', 'Four|Sweet potato mash', 'Five|Apple crumble', 'Six|Spiced cider'], date: 'Book: hearthvine.example', labels: { motif: 'leaf' },
  }, 'story'),
  tg('tg4l-letter-grace', 'l4OccLetter', 'paper', 'tiro-cormorant', 'Thanksgiving grace letter post', ['topic:religion', 'grace', 'prayer', 'blessing', 'family'], {
    kicker: 'A blessing for the table', head: 'Before we eat', body: 'For the hands that grew this food, the hands that cooked it, and the people around this table: we are thankful. May we share what we have and remember those with less.', labels: { sign: 'Amen', motif: 'wheat' },
  }),
  tg('tg4l-arch-church', 'l4OccArch', 'forest', 'cinzel-garamond', 'Harvest thanksgiving service post', ['topic:religion', 'harvest festival', 'church service', 'thanksgiving service'], {
    kicker: 'Hillside Chapel', head: 'Harvest Thanksgiving Service', sub: 'Bring a tin for the food bank. Children’s choir and soup lunch to follow.', date: 'Sunday 22 November · 10 AM', labels: { motif: 'wheat,sparkle' },
  }),
  tg('tg4l-ticket-turkeytrot', 'l4OccTicket', 'coral', 'oswald-sourcesans', 'Thanksgiving fun run ticket post', ['topic:fitness', 'topic:nonprofit', 'turkey trot', 'fun run', '5k'], {
    kicker: 'Race entry · admit one', head: 'Riverton Turkey Trot 5K', sub: 'Costumes encouraged. All proceeds to the food pantry.', date: 'Thu 26 Nov', time: '8 AM', place: 'Riverside Park', labels: { no: 'Bib 0418' },
  }),

  /* ---------------- Halloween (15) ---------------- */
  hw('hw4l-cover-spooky', 'l4OccCover', 'mono', 'playfair-lato', 'Halloween magazine cover post', ['topic:celebration', 'spooky season', 'magazine cover', 'october'], {
    kicker: 'The October issue · No. 31', head: 'A very gentle haunting', sub: 'Lanterns, soup and stories by candlelight', labels: { mast: 'Spooky', photo: 'night', duo: '#111111|#f59e0b', flash: 'Costume ideas' }, items: ['Make|Paper bat garlands', 'Read|Ghost stories for 8+'],
  }),
  hw('hw4l-swiss-31', 'l4OccSwiss', 'sunshine', 'grotesk-plex', 'Halloween Swiss 31 post (party)', ['topic:celebration', 'halloween party', 'event', 'costume party'], {
    kicker: 'Costume party', head: 'Come as your favourite fear', sub: 'Prizes for best costume, worst pun and loudest scream.', date: 'Sat 31 Oct', time: '8 PM', place: 'The Loft', labels: { num: '31', motif: 'pumpkin' },
  }),
  hw('hw4l-swiss-story', 'l4OccSwiss', 'lime', 'grotesk-plex', 'Halloween deal story (Swiss numeral)', ['topic:ecommerce', 'halloween sale', 'discount', 'shop'], {
    kicker: 'Halloween sale', head: '31% off everything spooky', sub: 'Masks, lights and costumes. Code BOO31 until midnight.', date: 'Ends 31 Oct', labels: { num: '31%', motif: 'moon' },
  }, 'story'),
  hw('hw4l-foil-masq', 'l4OccFoil', 'dusk', 'cinzel-garamond', 'Halloween masquerade invitation (gold)', ['topic:celebration', 'masquerade', 'gala', 'halloween ball'], {
    kicker: 'An evening in masks', head: 'The Midnight Masquerade', head2: 'dress darkly', date: 'Friday 30 October · 9 PM', place: 'Harbour Hall', labels: { motif: 'moon' },
  }),
  hw('hw4l-foil-bats', 'l4OccFoil', 'mono', 'cinzel-garamond', 'Elegant Halloween greeting (bat in foil)', ['topic:celebration', 'happy halloween', 'elegant halloween', 'greeting'], {
    kicker: '31 October', head: 'Happy Haunting', head2: 'stay a while', labels: { motif: 'bat', tone: 'silver' },
  }, 'story'),
  hw('hw4l-doodle-trick', 'l4OccDoodle', 'puja', 'baloo-fredoka', 'Trick-or-treat doodle post (kids)', ['topic:kids', 'trick or treat', 'neighbourhood', 'family'], {
    kicker: 'Main Street shops', head: 'Trick-or-treat trail', sub: 'Look for the pumpkin in the window. Little monsters welcome!', date: 'Sat 31 Oct · 3–6 PM', cta: 'Map at the library', labels: { motif: 'pumpkin,moon,star,heart' },
  }),
  hw('hw4l-doodle-story', 'l4OccDoodle', 'midnight', 'fredoka-nunito', 'Halloween movie night doodle story', ['topic:kids', 'movie night', 'family friendly', 'halloween'], {
    kicker: 'Not too scary', head: 'Spooky movie night', sub: 'Blankets, popcorn and a friendly ghost film for under 10s.', date: 'Fri 30 Oct · 6 PM', place: 'Community Hall', labels: { motif: 'moon,star,pumpkin,sparkle' },
  }, 'story'),
  hw('hw4l-duo-night', 'l4OccDuotone', 'dusk', 'grotesk-plex', 'Halloween ghost walk duotone post', ['topic:travel', 'ghost walk', 'tour', 'night walk'], {
    kicker: 'Old Town tours', head: 'The Lantern Ghost Walk', sub: 'Ninety minutes, six stories, one very old lighthouse.', date: 'Every night 24–31 Oct · 8 PM', labels: { photo: 'night', motif: 'bat', duo: '#1a0b2e|#ff9d5c' },
  }),
  hw('hw4l-stamp-boo', 'l4OccStamp', 'puja', 'playfair-lato', 'Vintage Halloween stamp post', ['topic:celebration', 'vintage halloween', 'retro', 'greeting'], {
    kicker: 'Greetings from the pumpkin patch', head: 'Wishing you a spooky little Halloween', labels: { motif: 'pumpkin', value: '31 Oct', pm: 'Boo', year: '2026' },
  }),
  hw('hw4l-pattern-bats', 'l4OccPattern', 'dusk', 'grotesk-plex', 'Halloween bat pattern announcement', ['topic:business', 'opening hours', 'halloween hours', 'notice'], {
    kicker: 'Halloween at the library', head: 'Open late for stories', sub: 'Lantern-lit reading room till 9 PM. Costumes encouraged.', date: 'Sat 31 Oct', brand: 'Maple Street Library', labels: { motif: 'bat,moon' },
  }),
  hw('hw4l-menu-feast', 'l4OccMenu', 'mono', 'cinzel-garamond', 'Halloween dinner menu story', ['topic:food', 'halloween menu', 'themed dinner', 'restaurant'], {
    kicker: 'Hearth & Vine · 31 October', head: 'A ghoulish supper', items: ['Cauldron|Roasted pumpkin soup', 'Bones|Crispy chicken wings', 'Graveyard|Mushroom risotto', 'Potion|Blackberry fizz', 'Dirt cake|Chocolate & crumbs'], date: 'Book: hearthvine.example', labels: { motif: 'pumpkin' },
  }, 'story'),
  hw('hw4l-ticket-haunt', 'l4OccTicket', 'lime', 'oswald-sourcesans', 'Haunted house ticket post', ['topic:celebration', 'haunted house', 'admission ticket', 'fright night'], {
    kicker: 'Admit one (if you dare)', head: 'Fright Night at the Mill', sub: 'Not for under 12s. Or the faint-hearted.', date: '29–31 Oct', time: '7–11 PM', place: 'The Old Mill', labels: { no: 'No. 1313', hf: 'cond' },
  }),
  hw('hw4l-ticket-story', 'l4OccTicket', 'crimson', 'oswald-sourcesans', 'Halloween party ticket story', ['topic:celebration', 'party ticket', 'costume party', 'halloween'], {
    kicker: 'Admit one', head: 'Monster Mash 2026', sub: 'DJ, photo booth and pumpkin punch.', date: 'Sat 31 Oct', time: '9 PM', place: 'The Loft', labels: { no: 'No. 0031' },
  }, 'story'),
  hw('hw4l-arch-moon', 'l4OccArch', 'midnight', 'cinzel-garamond', 'Halloween harvest moon arch post', ['topic:nature', 'harvest moon', 'autumn night', 'halloween'], {
    kicker: 'Pumpkin Patch Weekends', head: 'Under the harvest moon', sub: 'Hayrides, cider and pick-your-own pumpkins.', date: 'Every weekend in October', labels: { motif: 'pumpkin,moon' },
  }),
  hw('hw4l-polaroid-costumes', 'l4OccPolaroids', 'paper', 'fredoka-nunito', 'Halloween costume photo post (polaroids)', ['topic:kids', 'costume contest', 'photo contest', 'family'], {
    kicker: 'Costume contest', head: 'Post your best costume!', sub: 'Tag us by 1 Nov. Winners get a pumpkin pie.', labels: { caps: 'little witch|brave knight', photos: 'festival|flowers' },
  }),

  /* ---------------- Christmas (12) ---------------- */
  xm('xm4l-cover-holiday', 'l4OccCover', 'crimson', 'playfair-lato', 'Christmas magazine cover post', ['topic:celebration', 'holiday issue', 'magazine cover', 'christmas gifts'], {
    kicker: 'The December issue · Vol. 12', head: 'The quiet Christmas', sub: 'Slow mornings, small gifts, big dinners', labels: { mast: 'Winter', photo: 'festival', flash: 'Gift guide' }, items: ['Make|Paper stars', 'Bake|Ginger biscuits'],
  }),
  xm('xm4l-swiss-25', 'l4OccSwiss', 'mono', 'grotesk-plex', 'Christmas Swiss 25 post', ['topic:business', 'merry christmas', 'holiday greeting', 'company card'], {
    kicker: 'Season’s greetings', head: 'Merry Christmas from Northline', sub: 'Thank you for a year of good work together.', date: '25 Dec', place: 'Back 4 Jan', labels: { num: '25', motif: 'fir' },
  }),
  xm('xm4l-foil-greeting', 'l4OccFoil', 'emerald', 'cinzel-garamond', 'Gold foil Christmas greeting story', ['topic:celebration', 'merry christmas', 'gold', 'ornament'], {
    kicker: 'With love this season', head: 'Merry Christmas', head2: 'and a peaceful new year', labels: { motif: 'ornament' },
  }, 'story'),
  xm('xm4l-foil-carols', 'l4OccFoil', 'royal', 'cinzel-garamond', 'Carol service invitation (gold star)', ['topic:religion', 'topic:music', 'carol service', 'candlelight', 'church'], {
    kicker: 'Hillside Chapel', head: 'Carols by Candlelight', head2: 'all are welcome', sub: 'Readings, carols and mince pies.', date: 'Sunday 20 December · 6 PM', labels: { motif: 'star' },
  }),
  xm('xm4l-doodle-cookies', 'l4OccDoodle', 'paper', 'fredoka-nunito', 'Christmas cookie swap doodle post', ['topic:food', 'topic:kids', 'cookie swap', 'baking', 'holiday party'], {
    kicker: 'Bring a dozen, take a dozen', head: 'Holiday cookie swap', sub: 'Hot cocoa, carols and way too many sprinkles.', date: 'Sat 12 Dec · 2 PM', place: 'Maple Street Library', labels: { motif: 'star,gift,heart,fir' },
  }),
  xm('xm4l-duo-market', 'l4OccDuotone', 'forest', 'alfa-worksans', 'Christmas market duotone story', ['topic:ecommerce', 'christmas market', 'makers market', 'shop local'], {
    kicker: 'Shop small this season', head: 'The Winter Makers Market', sub: '60 local makers, mulled cider and live brass band.', date: '5–6 Dec · 10 AM–5 PM', place: 'Market Square', labels: { photo: 'festival', motif: 'fir', duo: '#0b2a22|#ffe6b3' },
  }, 'story'),
  xm('xm4l-stamp-noel', 'l4OccStamp', 'emerald', 'playfair-lato', 'Christmas postage stamp greeting', ['topic:celebration', 'vintage christmas', 'stamp', 'season greetings'], {
    kicker: 'Season’s greetings', head: 'Peace, joy and warm socks', labels: { motif: 'fir', value: '25 Dec', pm: 'Noel', year: '2026' },
  }),
  xm('xm4l-pattern-gifts', 'l4OccPattern', 'crimson', 'grotesk-plex', 'Christmas gift wrapping service post', ['topic:ecommerce', 'gift wrapping', 'christmas shopping', 'store service'], {
    kicker: 'Free in store', head: 'We’ll wrap it for you', sub: 'Bring anything bought here to the wrap desk until 24 Dec.', brand: 'Juniper & Co.', labels: { motif: 'gift,star' },
  }),
  xm('xm4l-menu-eve', 'l4OccMenu', 'forest', 'cinzel-garamond', 'Christmas Eve dinner menu story', ['topic:food', 'christmas menu', 'christmas eve dinner', 'restaurant'], {
    kicker: 'Hearth & Vine · 24 December', head: 'Christmas Eve supper', items: ['Snacks|Cheese gougères', 'Starter|Smoked trout salad', 'Main|Roast duck, red cabbage', 'Side|Crispy potatoes', 'Pudding|Figgy toffee pudding', 'Last|Clementines & coffee'], date: 'Two seatings · book online', labels: { motif: 'holly' },
  }, 'story'),
  xm('xm4l-arch-nativity', 'l4OccArch', 'royal', 'cinzel-garamond', 'Christmas Eve candlelight service post', ['topic:religion', 'christmas eve service', 'midnight mass', 'church'], {
    kicker: 'Christmas at Hillside', head: 'Christmas Eve by candlelight', sub: 'Family service 4 PM · Candlelight service 11 PM', date: 'Thursday 24 December', labels: { motif: 'fir,star' },
  }),
  xm('xm4l-letter-santa', 'l4OccLetter', 'candy', 'fredoka-nunito', 'Christmas wish letter post (kids)', ['topic:kids', 'christmas list', 'wish list', 'letter'], {
    kicker: 'Dear North Pole', head: 'My Christmas wish list', body: 'I have been mostly good. I would like a red bike, a book about whales and snow for my little brother. I will leave carrots for the reindeer. Thank you!', labels: { sign: 'Love, Lily (age 7)', motif: 'star' },
  }),
  xm('xm4l-ticket-concert', 'l4OccTicket', 'crimson', 'oswald-sourcesans', 'Christmas concert ticket post', ['topic:music', 'christmas concert', 'choir', 'admission ticket'], {
    kicker: 'Admit one', head: 'Riverton Choir: A Winter Concert', sub: 'Carols old and new, with brass.', date: 'Sat 19 Dec', time: '7:30 PM', place: 'St Columba Hall', labels: { no: 'Row C · 14' },
  }),

  /* ---------------- New Year (12) ---------------- */
  ny('ny4l-cover-2027', 'l4OccCover', 'midnight', 'playfair-lato', 'New Year magazine cover post', ['topic:motivation', 'new year issue', 'resolutions', 'magazine cover'], {
    kicker: 'The January issue · 2027', head: 'Small habits, big year', sub: 'Twelve tiny changes, one per month', labels: { mast: '2027', photo: 'night', duo: '#0f172a|#ffd6a5', flash: 'Planner inside' }, items: ['Plan|Year on a page', 'Try|The 2-minute rule'],
  }),
  ny('ny4l-swiss-2027', 'l4OccSwiss', 'sunshine', 'grotesk-plex', 'Happy New Year Swiss post (2027)', ['topic:celebration', 'happy new year', '2027', 'greeting'], {
    kicker: 'Happy New Year', head: 'New year, same great coffee', sub: 'Open from 10 AM on 1 January.', date: '1 Jan', time: '10 AM', place: 'Crumb & Co.', labels: { num: '27', motif: 'sparkle' },
  }),
  ny('ny4l-swiss-goals', 'l4OccSwiss', 'sky', 'grotesk-plex', 'New Year goals story (Swiss)', ['topic:motivation', 'goals', 'resolutions', 'planning'], {
    kicker: 'Plan your year', head: 'Three goals. Twelve months.', sub: 'Write them down, put them on the fridge, check in monthly.', labels: { num: '3', motif: 'star' },
  }, 'story'),
  ny('ny4l-foil-gala', 'l4OccFoil', 'mono', 'cinzel-garamond', 'New Year’s Eve gala invitation (gold)', ['topic:celebration', 'new years eve', 'gala', 'party invitation'], {
    kicker: 'You are invited', head: 'New Year’s Eve Gala', head2: 'until midnight and beyond', date: 'Thursday 31 December · 9 PM', place: 'The Grand Hall', labels: { motif: 'flute' },
  }),
  ny('ny4l-foil-story', 'l4OccFoil', 'royal', 'cormorant-vibes', 'Happy New Year gold story', ['topic:celebration', 'happy new year', 'cheers', 'gold'], {
    kicker: 'Cheers to', head: '2027', head2: 'happy new year', sub: 'Thank you for every moment this year.', labels: { motif: 'sparkle' },
  }, 'story'),
  ny('ny4l-doodle-resolutions', 'l4OccDoodle', 'paper', 'fredoka-nunito', 'New Year resolutions doodle post', ['topic:motivation', 'resolutions', 'new year', 'fun'], {
    kicker: 'This year I will…', head: 'Read 12 books, drink more water, call Grandma', sub: 'What is on your list? Share one in the comments.', labels: { motif: 'star,book,cup,sparkle' },
  }),
  ny('ny4l-duo-fireworks', 'l4OccDuotone', 'dusk', 'grotesk-plex', 'New Year fireworks duotone story', ['topic:celebration', 'fireworks', 'countdown', 'city event'], {
    kicker: 'Riverton waterfront', head: 'Midnight fireworks', sub: 'Live music from 10 PM. Free entry.', date: '31 Dec · 10 PM–12:30 AM', labels: { photo: 'night', motif: 'star', duo: '#1a0b2e|#ffd166' },
  }, 'story'),
  ny('ny4l-pattern-hours', 'l4OccPattern', 'midnight', 'grotesk-plex', 'New Year holiday hours post (sparkle pattern)', ['topic:business', 'holiday hours', 'new year hours', 'notice'], {
    kicker: 'Holiday hours', head: 'Closing early on the 31st', sub: '31 Dec: 9 AM–3 PM · 1 Jan: closed · 2 Jan: normal hours', brand: 'Harbour Health Clinic', labels: { motif: 'sparkle,star' },
  }),
  ny('ny4l-ticket-nye', 'l4OccTicket', 'dusk', 'oswald-sourcesans', 'New Year’s Eve party ticket post', ['topic:celebration', 'nye party', 'party ticket', 'countdown'], {
    kicker: 'Admit one', head: 'Countdown 2027', sub: 'DJ, confetti cannon and a midnight toast.', date: 'Thu 31 Dec', time: '9 PM', place: 'The Loft', labels: { no: 'No. 2027' },
  }),
  ny('ny4l-menu-program', 'l4OccMenu', 'royal', 'cinzel-garamond', 'New Year’s Eve programme story', ['topic:celebration', 'event programme', 'nye schedule', 'gala'], {
    kicker: 'The Grand Hall · 31 December', head: 'Tonight’s programme', items: ['9:00|Welcome drinks', '9:45|Dinner is served', '10:30|Live band', '11:55|Countdown', '12:00|Fireworks & toast', '12:30|Dancing till late'], labels: { motif: 'flute' },
  }, 'story'),
  ny('ny4l-letter-future', 'l4OccLetter', 'sky', 'playfair-lato', 'Letter to future self (New Year)', ['topic:motivation', 'letter to self', 'reflection', 'journal'], {
    kicker: 'A note for next December', head: 'Dear future me', body: 'I hope you kept walking on Sunday mornings. I hope you called more and scrolled less. Mostly I hope you were kind to yourself when the plan did not go to plan.', labels: { sign: 'Me, January 2027', motif: 'sun' },
  }),
  ny('ny4l-stamp-2027', 'l4OccStamp', 'midnight', 'playfair-lato', 'New Year 2027 stamp greeting', ['topic:celebration', 'happy new year', 'stamp', 'greeting'], {
    kicker: 'Greetings for 2027', head: 'Here’s to a kind new year', labels: { motif: 'sparkle', value: '1 Jan', pm: 'Cheers', year: '2027' },
  }),

  /* ---------------- Anniversary (12) ---------------- */
  an('an4l-foil-25', 'l4OccFoil', 'ivory', 'cormorant-vibes', '25th wedding anniversary invitation (silver foil)', ['topic:love', 'topic:celebration', 'silver anniversary', '25th anniversary', 'party invitation'], {
    kicker: 'Twenty-five years', head: 'Maria & Tom', head2: 'our silver anniversary', sub: 'Join us for dinner and dancing.', date: 'Saturday 14 August 2027 · 7 PM', place: 'The Orchard House', labels: { motif: 'heart', tone: 'silver' },
  }, 'invitation-5x7'),
  an('an4l-foil-50', 'l4OccFoil', 'royal', 'cinzel-garamond', '50th golden anniversary post', ['topic:love', 'topic:celebration', 'golden anniversary', '50 years'], {
    kicker: 'Fifty golden years', head: 'Ruth & Walter', head2: 'since 1977', sub: 'Thank you for showing us how it’s done.', labels: { motif: 'heart' },
  }),
  an('an4l-polaroid-thennow', 'l4OccPolaroids', 'blush', 'cormorant-vibes', 'Anniversary then & now polaroids post', ['topic:love', 'then and now', 'couple photos', 'anniversary'], {
    kicker: 'Ten years later', head: 'Still my favourite', sub: 'Happy anniversary to my best friend.', labels: { caps: '2016|2026', photos: 'wedding|travel' },
  }),
  an('an4l-letter-love', 'l4OccLetter', 'blush', 'playfair-lato', 'Anniversary love letter post', ['topic:love', 'love letter', 'anniversary message', 'romantic'], {
    kicker: 'Year seven', head: 'To my person', body: 'Seven years of terrible puns, good coffee and you always taking the cold side of the bed. I would choose all of it again, every single day.', labels: { sign: 'Always, J.', motif: 'heart' },
  }),
  an('an4l-swiss-10', 'l4OccSwiss', 'boishakh', 'grotesk-plex', 'Company 10th anniversary post (Swiss)', ['topic:business', 'company anniversary', '10 years', 'milestone'], {
    kicker: '2016–2026', head: 'Ten years of Northline', sub: '62 people, 400 projects and one very loyal coffee machine. Thank you.', labels: { num: '10', motif: 'star' },
  }),
  an('an4l-cover-ruby', 'l4OccCover', 'crimson', 'playfair-lato', 'Ruby anniversary magazine-style post', ['topic:love', 'ruby anniversary', '40 years', 'celebration'], {
    kicker: 'Special edition · 40 years', head: 'The Okafors: a love story', sub: 'Married in Lagos, 1986. Still dancing.', labels: { mast: 'Forty', photo: 'wedding', flash: 'Party on Saturday' },
  }),
  an('an4l-menu-dinner', 'l4OccMenu', 'ivory', 'cinzel-garamond', 'Anniversary dinner programme card', ['topic:love', 'anniversary dinner', 'programme', 'menu'], {
    kicker: 'Maria & Tom · 25 years', head: 'An evening for us', items: ['7:00|Welcome & photos', '7:30|Dinner', '8:30|A few words', '9:00|First dance (again)', '9:15|Dancing', '11:00|Carriages'], labels: { motif: 'heart' },
  }, 'invitation-5x7'),
  an('an4l-stamp-love', 'l4OccStamp', 'blush', 'playfair-lato', 'Anniversary love stamp post', ['topic:love', 'happy anniversary', 'stamp', 'greeting'], {
    kicker: 'Happy anniversary', head: 'Sealed with love, year after year', labels: { motif: 'heart', value: '12 Jun', pm: 'With love', year: '2026' },
  }),
  an('an4l-duo-shop', 'l4OccDuotone', 'coral', 'dmserif-dmsans', 'Shop anniversary sale duotone post', ['topic:ecommerce', 'shop anniversary', 'birthday sale', 'thank you customers'], {
    kicker: 'We’re turning 5', head: 'Five years of good bread', sub: '20% off everything this weekend. Cake on the counter.', date: '14–15 Mar', labels: { photo: 'bakery', motif: 'sparkle', duo: '#3b0d0c|#ffe2c4' },
  }),
  an('an4l-arch-vows', 'l4OccArch', 'forest', 'cinzel-garamond', 'Vow renewal invitation card (arch)', ['topic:love', 'topic:religion', 'vow renewal', 'anniversary ceremony'], {
    kicker: 'Twenty years on', head: 'Renewing our vows', sub: 'Elena & James, with all the people we love.', date: 'Sunday 6 June 2027 · 3 PM', place: 'Hillside Chapel garden', labels: { motif: 'flower,heart' },
  }, 'invitation-5x7'),
  an('an4l-doodle-1', 'l4OccDoodle', 'candy', 'fredoka-nunito', 'First anniversary doodle post', ['topic:love', 'first anniversary', 'paper anniversary', 'cute'], {
    kicker: 'One year down', head: 'Forever to go', sub: 'Happy paper anniversary to the one who steals my fries.', labels: { motif: 'heart,sparkle,star,flower' },
  }),
  an('an4l-ticket-date', 'l4OccTicket', 'blush', 'oswald-sourcesans', 'Anniversary date-night ticket card', ['topic:love', 'date night', 'gift idea', 'anniversary surprise'], {
    kicker: 'Admit two', head: 'One date night, fully planned', sub: 'Dinner, a film and no phones. Valid any Friday.', date: 'Valid until 31 Dec', place: 'Booked by me', labels: { no: 'No. 0007' },
  }, 'invitation-5x7'),

  /* ---------------- Mother's & Father's Day (12) ---------------- */
  md('md4l-letter-mom', 'l4OccLetter', 'blush', 'playfair-lato', 'Mother’s Day letter post', ['topic:love', 'topic:kids', 'mothers day', 'letter to mom'], {
    kicker: 'Happy Mother’s Day', head: 'Dear Mum', body: 'Thank you for every packed lunch, every late pickup and every time you said “we will figure it out”. We always did, because of you.', labels: { sign: 'Love always, Sam', motif: 'flower' },
  }),
  md('md4l-letter-dad', 'l4OccLetter', 'sky', 'dmserif-dmsans', 'Father’s Day letter story', ['topic:love', 'topic:kids', 'fathers day', 'letter to dad'], {
    kicker: 'Happy Father’s Day', head: 'Dear Dad', body: 'Thank you for teaching me to ride a bike, fix a tap and laugh at your own jokes before the punchline. I still do all three.', labels: { sign: 'Your favourite kid', motif: 'cup' },
  }, 'story'),
  md('md4l-foil-mom', 'l4OccFoil', 'blush', 'cormorant-vibes', 'Mother’s Day rose gold post', ['topic:love', 'mothers day', 'rose gold', 'elegant'], {
    kicker: 'Sunday 9 May', head: 'For Mum', head2: 'with all our love', labels: { motif: 'flower', tone: 'rose' },
  }),
  md('md4l-swiss-brunch', 'l4OccSwiss', 'coral', 'grotesk-plex', 'Mother’s Day brunch post (Swiss)', ['topic:food', 'mothers day brunch', 'restaurant', 'booking'], {
    kicker: 'Mother’s Day brunch', head: 'Treat her to brunch', sub: 'Three courses, bottomless tea and a flower for every mum.', date: 'Sun 9 May', time: '10 AM–2 PM', place: '$32 pp', labels: { num: '9', motif: 'flower' },
  }),
  md('md4l-polaroid-mom', 'l4OccPolaroids', 'paper', 'fredoka-nunito', 'Mother’s Day photo memories story', ['topic:love', 'topic:kids', 'mothers day', 'family photos'], {
    kicker: 'Then & now', head: 'Best mum ever', sub: 'Happy Mother’s Day from your three monsters.', labels: { caps: 'first day|beach day|always', photos: 'school|beach|flowers' },
  }, 'story'),
  md('md4l-doodle-dad', 'l4OccDoodle', 'sunshine', 'baloo-fredoka', 'Father’s Day doodle post', ['topic:kids', 'fathers day', 'dad jokes', 'fun'], {
    kicker: 'Happy Father’s Day', head: 'World’s okayest golfer, best dad', sub: 'Breakfast in bed is at 9. Do not touch the remote.', labels: { motif: 'cup,star,sun,heart' },
  }),
  md('md4l-duo-gift', 'l4OccDuotone', 'blush', 'dmserif-dmsans', 'Mother’s Day flower shop duotone post', ['topic:ecommerce', 'flowers', 'florist', 'mothers day gift'], {
    kicker: 'Order by Friday', head: 'Flowers for Mum, delivered', sub: 'Seasonal bouquets from $35. Free card message.', date: 'Delivery Sat & Sun', labels: { photo: 'flowers', motif: 'flower', duo: '#4a2c2a|#fde4dc' },
  }),
  md('md4l-stamp-dad', 'l4OccStamp', 'sky', 'playfair-lato', 'Father’s Day stamp greeting', ['topic:love', 'fathers day', 'greeting', 'vintage'], {
    kicker: 'Special delivery', head: 'To the best dad in the world', labels: { motif: 'star', value: '20 Jun', pm: 'Dad', year: '2027' },
  }),
  md('md4l-pattern-sale', 'l4OccPattern', 'lavender', 'grotesk-plex', 'Mother’s Day gift guide story (pattern)', ['topic:ecommerce', 'gift guide', 'mothers day sale', 'shop'], {
    kicker: 'Gift guide', head: 'Ten gifts she’ll actually use', sub: 'Candles, books, plants and very soft socks. 15% off till Sunday.', brand: 'Juniper & Co.', labels: { motif: 'flower,heart' },
  }, 'story'),
  md('md4l-cover-mom', 'l4OccCover', 'blush', 'playfair-lato', 'Mother’s Day magazine cover post', ['topic:love', 'mothers day', 'magazine cover', 'tribute'], {
    kicker: 'Special edition · May', head: 'The woman who does it all', sub: 'And still remembers everyone’s birthday', labels: { mast: 'Mum', photo: 'flowers', flash: 'Cover star' }, items: ['Inside|Her best advice', 'Plus|Recipes she taught us'],
  }),
  md('md4l-ticket-grand', 'l4OccTicket', 'mint', 'oswald-sourcesans', 'Grandparents’ day tea ticket post', ['topic:kids', 'grandparents day', 'school event', 'tea party'], {
    kicker: 'Admit one grandparent', head: 'Grandparents’ Tea Party', sub: 'Songs from Year 2, scones and a tour of the classroom.', date: 'Fri 10 Sep', time: '2 PM', place: 'Brightdesk Primary', labels: { no: 'No. 0002' },
  }),
  md('md4l-arch-mom', 'l4OccArch', 'blush', 'cormorant-vibes', 'Mother’s Day church blessing post', ['topic:religion', 'mothers day', 'church service', 'blessing'], {
    kicker: 'Hillside Chapel', head: 'A Mothering Sunday blessing', sub: 'Posies for every mum and grandmother after the service.', date: 'Sunday 14 March · 10 AM', labels: { motif: 'flower,heart' },
  }),

  /* ---------------- Greeting cards (6, 5×7) ---------------- */
  gc('gc4l-foil-sympathy', 'l4OccFoil', 'stone', 'cinzel-garamond', 'Sympathy card (silver dove)', ['topic:memorial', 'sympathy card', 'condolence', 'thinking of you'], {
    kicker: 'With deepest sympathy', head: 'Thinking of you', head2: 'and holding you close', sub: 'May the love of those around you bring comfort in the days ahead.', labels: { motif: 'dove', tone: 'silver' },
  }),
  gc('gc4l-arch-sympathy', 'l4OccArch', 'stone', 'tiro-cormorant', 'Sympathy card (arch with lilies)', ['topic:memorial', 'sympathy card', 'loss', 'remembrance'], {
    kicker: 'In sympathy', head: 'Gone from sight, never from heart', sub: 'Wishing you peace and gentle memories.', labels: { motif: 'flower,star' },
  }),
  gc('gc4l-letter-thanks', 'l4OccLetter', 'paper', 'playfair-lato', 'Thank-you note card (typed letter)', ['topic:celebration', 'thank you card', 'gratitude', 'note card'], {
    kicker: 'A small note', head: 'Thank you', body: 'For the soup, the lifts to the hospital and the terrible jokes when we needed them most. We are so lucky to have neighbours like you.', labels: { sign: 'The Alder family', motif: 'flower' },
  }),
  gc('gc4l-doodle-getwell', 'l4OccDoodle', 'mint', 'fredoka-nunito', 'Get well soon doodle card', ['topic:health', 'get well soon', 'feel better', 'card'], {
    kicker: 'Sending sunshine', head: 'Get well soon!', sub: 'Rest up, drink your tea and let us do the dishes.', labels: { motif: 'sun,cup,heart,flower' },
  }),
  gc('gc4l-stamp-congrats', 'l4OccStamp', 'lavender', 'playfair-lato', 'Congratulations card (stamp)', ['topic:celebration', 'congratulations card', 'well done', 'new job'], {
    kicker: 'Congratulations', head: 'You did it. Of course you did.', labels: { motif: 'star', value: 'Bravo', pm: 'Hooray', year: '2026' },
  }),
  gc('gc4l-arch-eid', 'l4OccArch', 'emerald', 'cinzel-garamond', 'Eid greeting card (arch, English)', ['topic:religion', 'eid mubarak', 'eid card', 'festival greeting'], {
    kicker: 'Eid Mubarak', head: 'Peace, joy and full tables', sub: 'Warm wishes to you and your family this Eid.', labels: { motif: 'flower,moon' },
  }),
];
