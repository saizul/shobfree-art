/** W4-G retro & vintage set + multi-page carousels. English, original copy, fictional names and places. */
import type { Entry } from '../catalog.ts';
import type { Slide } from '../copy.ts';
import { gg } from './w4g-def.ts';

const ig = gg('instagram-post'), fb = gg('facebook-post'), st = gg('story'), pin = gg('pinterest-pin'), li = gg('linkedin-post'), xp = gg('x-post');
const T = (head: string, sub?: string): Slide => ({ kind: 'title', head, ...(sub ? { sub } : {}) });
const B = (head: string, sub?: string, items?: string[]): Slide => ({ kind: 'bullets', head, ...(sub ? { sub } : {}), ...(items ? { items } : {}) });
const E = (head: string, sub?: string): Slide => ({ kind: 'end', head, ...(sub ? { sub } : {}) });

export const W4G_RETRO: Entry[] = [
  /* g4Sunset */
  fb('fb4g-sunset-synth', 'g4Sunset', 'dusk', 'bebas-inter', 'Synthwave night post (80s sunset)', ['topic:music', 'synthwave', '80s night', 'dj night', 'retro party'], {
    kicker: 'Club Comet presents', head: 'Neon Nights', date: 'Sat 22 Nov', time: '9 PM – 2 AM', place: 'Club Comet, Dock Street', cta: 'Tickets $12', brand: 'Club Comet', handle: '@clubcomet.example',
  }),
  st('st4g-sunset-prom', 'g4Sunset', 'candy', 'anton-roboto', 'Eighties party story (sunset grid)', ['topic:celebration', '80s party', 'birthday party', 'themed party', 'retro'], {
    kicker: 'Jess turns 40', head: 'Totally 80s party', date: 'Fri 16 Jan', time: '8 PM', place: 'The Roller Rink, Mill Road', cta: 'Big hair encouraged',
  }, 'story'),
  ig('ig4g-sunset-solstice', 'g4Sunset', 'coral', 'alfa-worksans', 'Summer solstice evening walk', ['topic:nature', 'summer solstice', 'sunset walk', 'outdoors', 'community walk'], {
    kicker: 'Longest day of the year', head: 'Solstice sunset walk', date: 'Sat 21 June', time: '8:30 PM', place: 'Alder Ridge car park', cta: 'Free · bring a torch', brand: 'Green Corner', handle: '@greencorner.example',
  }),
  xp('xp4g-sunset-polls', 'g4Sunset', 'dusk', 'oswald-sourcesans', 'Polls close at 8 reminder (16:9)', ['topic:politics', 'vote reminder', 'election day', 'polls close', 'civic'], {
    kicker: 'Lakeview County · election day', head: 'Polls close at 8 PM', date: 'Tue 4 Nov', place: 'Find your polling place at lakeviewvotes.example', brand: 'Lakeview Votes', handle: 'lakeviewvotes.example',
  }),
  pin('pin4g-sunset-run', 'g4Sunset', 'sunshine', 'anton-roboto', 'Sunset run club pin', ['topic:fitness', 'run club', 'running', 'evening run', 'community'], {
    kicker: 'Every Wednesday', head: 'Sunset 5K', date: 'Wednesdays', time: '7 PM', place: 'Harbour steps, Port Ellery', cta: 'All paces welcome', brand: 'Pulse Run Club', handle: 'pulserun.example',
  }),
  li('li4g-sunset-expo', 'g4Sunset', 'midnight', 'grotesk-plex', 'Retro computing expo post', ['topic:technology', 'topic:science', 'computing history', 'expo', 'tech event'], {
    kicker: 'Riverton Science Museum', head: 'Retro Computing Expo', date: '7 – 8 March', time: '10 AM – 5 PM', place: 'Hall B, Riverton Science Museum', cta: 'Free entry', brand: 'Riverton Science Museum', handle: 'rsm.example',
  }),

  /* g4Badge */
  ig('ig4g-badge-diner', 'g4Badge', 'crimson', 'alfa-worksans', 'Classic diner badge post', ['topic:food', 'diner', 'burgers', 'since 1987', 'family restaurant'], {
    kicker: 'Open 7 days', head: 'Shakes, stacks & smiles', sub: 'Thick milkshakes, stacked pancakes and the same jukebox since day one.', cta: 'Find us on Route 9', handle: '@lulusdiner.example', labels: { badge: 'Lulu’s Diner', est: 'EST. 1987', ring: 'Good food · good times', ribbon: 'Since 1987' },
  }),
  fb('fb4g-badge-picnic', 'g4Badge', 'forest', 'alfa-worksans', 'Church summer picnic badge post', ['topic:religion', 'church picnic', 'community event', 'summer', 'families'], {
    kicker: 'Everyone welcome', head: 'Hillside summer picnic', sub: 'Games, a pie contest and a short open-air service. Bring a dish to share.', cta: 'Sun 13 July · Hillside meadow', handle: 'hillsidechapel.example', labels: { badge: 'Summer picnic', est: '2026', ring: 'Hillside Community Chapel', ribbon: 'All are welcome' },
  }),
  pin('pin4g-badge-ranger', 'g4Badge', 'terracotta', 'alfa-worksans', 'Junior ranger nature badge pin', ['topic:nature', 'topic:kids', 'junior ranger', 'national park', 'outdoor learning'], {
    kicker: 'Ages 6–12', head: 'Become a junior ranger', sub: 'Spot ten birds, learn three knots and help plant an oak. Earn your badge in one afternoon.', cta: 'Saturdays at the visitor centre', handle: 'alderpark.example', labels: { badge: 'Junior Ranger', est: 'Alder Park', ring: 'Explore · protect · enjoy', ribbon: 'Earn your badge' },
  }),
  st('st4g-badge-voted', 'g4Badge', 'sky', 'alfa-worksans', 'I voted badge story (civic)', ['topic:politics', 'i voted', 'civic duty', 'election', 'vote sticker'], {
    kicker: 'Done!', head: 'I voted today', sub: 'Share your sticker and remind a friend. Polls are open until 8 PM.', cta: 'lakeviewvotes.example', labels: { badge: 'I Voted', est: 'Lakeview 2026', ring: 'Every voice · every vote', ribbon: 'Your vote counts' },
  }, 'story'),
  li('li4g-badge-hardware', 'g4Badge', 'paper', 'alfa-worksans', 'Family business heritage badge post', ['topic:business', 'family business', 'heritage', 'local shop', 'anniversary'], {
    kicker: 'Three generations', head: 'Fixing things since 1962', sub: 'Grandad sold nails by weight. We still do, and we will still show you how to fix that tap.', cta: 'Visit us on Mill Street', labels: { badge: 'Mill St. Hardware', est: 'EST. 1962', ring: 'Tools · advice · keys cut', ribbon: 'Family owned' },
  }),
  xp('xp4g-badge-sciencefair', 'g4Badge', 'mint', 'alfa-worksans', 'Science fair announcement (16:9)', ['topic:science', 'topic:education', 'science fair', 'students', 'stem'], {
    kicker: 'Entries open', head: 'Westfield Science Fair', sub: 'Volcanoes welcome, but we really want to see your weirdest question answered. Prizes for every year group.', cta: 'Register by 1 March', labels: { badge: 'Science Fair', est: '2026', ring: 'Ask · test · share', ribbon: 'Westfield High' },
  }),

  /* g4Halftone */
  ig('ig4g-halftone-eclipse', 'g4Halftone', 'midnight', 'bebas-inter', 'Solar eclipse viewing post (halftone)', ['topic:science', 'solar eclipse', 'astronomy', 'sky watching', 'event'], {
    kicker: 'Sky event', head: 'Partial eclipse, Thursday morning', sub: 'Use certified eclipse glasses or a pinhole viewer. Never look straight at the Sun.', date: 'Thu 12 Mar', time: '9:41 AM peak', place: 'Riverton Observatory lawn', cta: 'Free glasses for the first 200', brand: 'Riverton Observatory', handle: '@rivobs.example',
  }),
  fb('fb4g-halftone-library', 'g4Halftone', 'paper', 'oswald-sourcesans', 'New library opening news post', ['topic:news', 'library opening', 'local news', 'community', 'books'], {
    kicker: 'Extra!', head: 'New library opens Saturday', sub: 'Three floors, a maker space and a children’s reading tree. Ribbon cutting at 10 AM.', place: 'Courtyard Library, Market Square', brand: 'Harbor Herald', handle: '@harborherald.example',
  }, 'fb-portrait'),
  st('st4g-halftone-boxing', 'g4Halftone', 'crimson', 'anton-roboto', 'Boxing fitness class story', ['topic:fitness', 'boxing class', 'cardio', 'gym class', 'beginners'], {
    kicker: 'New class', head: 'Box fit for beginners', sub: 'Pads, footwork and a lot of sweat. Gloves provided.', date: 'Mon & Thu', time: '7 PM', cta: 'First class free', brand: 'Ironside Gym', handle: '@ironside.example',
  }, 'story'),
  pin('pin4g-halftone-garage', 'g4Halftone', 'sunshine', 'bebas-inter', 'Garage band night pin', ['topic:music', 'live bands', 'local music', 'gig', 'all ages'], {
    kicker: 'All ages · $5', head: 'Garage band night', sub: 'Four local bands, one tiny stage, zero excuses.', date: 'Fri 28 Nov', time: 'Doors 6 PM', place: 'Riverton Youth Centre', brand: 'Riverton Youth Centre', handle: 'rivyouth.example',
  }),
  xp('xp4g-halftone-townhall', 'g4Halftone', 'slate', 'oswald-sourcesans', 'Town hall forum announcement (16:9)', ['topic:politics', 'town hall', 'public forum', 'civic', 'local council'], {
    kicker: 'Open public forum', head: 'Your street, your say', sub: 'Council members answer questions on parking, parks and buses. Non-partisan.', date: 'Tue 18 Nov', time: '6:30 PM', place: 'Northgate Library', brand: 'Northgate Civic League', handle: '@northgatecivic.example',
  }),
  li('li4g-halftone-markets', 'g4Halftone', 'sky', 'oswald-sourcesans', 'Weekly market recap post (sample)', ['topic:finance', 'market recap', 'weekly update', 'investing', 'sample data'], {
    kicker: 'Weekly recap · sample data', head: 'Markets cool, bonds steady', sub: 'Shares slipped 1.2% on the week while savings rates held. General information only, not advice.', cta: 'Read the full note', brand: 'Ashford Private', handle: 'ashford.example',
  }),

  /* g4Polaroids */
  ig('ig4g-polaroid-roadtrip', 'g4Polaroids', 'paper', 'dmserif-dmsans', 'Summer road trip photo post', ['topic:travel', 'road trip', 'photo dump', 'summer memories', 'polaroid'], {
    kicker: 'Summer 2026', head: 'Six days, one tiny car', sub: 'Coast road, three campsites, too many snacks.', items: ['day 1 · the coast', 'best lunch ever', 'golden hour'], brand: 'Wayfarer Trips', handle: '@wayfarer.example', labels: { photos: 'beach, food, mountain' },
  }),
  fb('fb4g-polaroid-camp', 'g4Polaroids', 'sky', 'fredoka-nunito', 'Summer camp memories post', ['topic:kids', 'summer camp', 'memories', 'kids activities', 'thank you'], {
    kicker: 'That’s a wrap', head: 'Camp memories', sub: 'Thank you to 120 campers and 18 counsellors for the best summer yet.', items: ['lake day', 'art hut', 'talent show'], brand: 'Maple Grove Camps', handle: 'maplegrove.example', labels: { photos: 'nature, school, festival' },
  }, 'fb-portrait'),
  st('st4g-polaroid-dump', 'g4Polaroids', 'blush', 'poppins-dmsans', 'Weekend photo dump story', ['topic:lifestyle', 'photo dump', 'weekend', 'polaroid', 'memories'], {
    kicker: 'Weekend recap', head: 'Small joys', sub: 'Coffee, flowers and one long walk.', items: ['sunday coffee', 'market flowers', 'new plant'], handle: '@homeward.example', labels: { photos: 'coffee, flowers, plants' },
  }, 'story'),
  pin('pin4g-polaroid-wildflower', 'g4Polaroids', 'mint', 'dmserif-dmsans', 'Wildflower walk nature pin', ['topic:nature', 'wildflowers', 'nature walk', 'spring', 'meadow'], {
    kicker: 'Spring field guide', head: 'Six wildflowers to spot this month', sub: 'A gentle 4 km meadow loop with benches and a café at the end.', items: ['meadow edge', 'by the stream', 'old oak path'], brand: 'Green Corner', handle: 'greencorner.example', labels: { photos: 'flowers, nature, plants' },
  }),
  xp('xp4g-polaroid-grandpa', 'g4Polaroids', 'stone', 'tiro-cormorant', 'Remembering a loved one photo tribute (16:9)', ['topic:memorial', 'tribute', 'in loving memory', 'family memories', 'remembrance'], {
    kicker: 'Remembering Joe', head: 'Joseph Hale, 1940 – 2026', sub: 'Fisherman, storyteller, grandad. Share your favourite memory of Joe below.', items: ['his boat', 'Sunday walks', 'the garden'], labels: { photos: 'beach, nature, flowers' },
  }),
  li('li4g-polaroid-retreat', 'g4Polaroids', 'terracotta', 'poppins-dmsans', 'Team retreat photo post', ['topic:business', 'team retreat', 'company culture', 'offsite', 'team building'], {
    kicker: 'Team retreat 2026', head: 'Two days away, a year of ideas', sub: 'Hikes, workshops and one fiercely competitive quiz.', items: ['the hike', 'workshop day', 'campfire'], brand: 'Northline', handle: 'northline.example', labels: { photos: 'mountain, workspace, night' },
  }),

  /* g4Cassette */
  ig('ig4g-cassette-mixtape', 'g4Cassette', 'sunshine', 'alfa-worksans', 'Mixtape playlist post', ['topic:music', 'playlist', 'mixtape', 'new music', 'cassette'], {
    kicker: 'New playlist', head: 'Sunday Mixtape vol. 4', items: ['Harbour Lights', 'Slow Tide', 'Paper Planes', 'Glass Houses'], brand: 'Low Hum Records', handle: '@lowhum.example', labels: { tape: 'Sunday Mix vol. 4' },
  }),
  st('st4g-cassette-love', 'g4Cassette', 'blush', 'cormorant-vibes', 'Our love songs playlist story', ['topic:love', 'love songs', 'couple playlist', 'anniversary', 'cassette'], {
    kicker: 'For you', head: 'Songs that sound like us', items: ['First dance', 'Kitchen dancing', 'Road trip song', 'Rainy Sunday', 'Our song', 'Encore'], labels: { tape: 'For you, love S.' },
  }, 'story'),
  fb('fb4g-cassette-radio', 'g4Cassette', 'midnight', 'bebas-inter', 'Community radio show post', ['topic:music', 'radio show', 'community radio', 'dj', 'listen live'], {
    kicker: 'Tuesdays 8–10 PM', head: 'The Late Shift on Riverton FM', sub: 'Soul, funk and requests from night-shift workers.', items: ['Requests open', 'Guest DJs monthly'], brand: 'Riverton FM 98.4', handle: '@rivertonfm.example', labels: { tape: 'The Late Shift' },
  }),
  pin('pin4g-cassette-roadtrip', 'g4Cassette', 'coral', 'alfa-worksans', 'Funny road trip playlist pin', ['topic:humor', 'road trip', 'playlist', 'funny', 'family travel'], {
    kicker: 'Family road trip', head: 'The playlist nobody agreed on', items: ['Dad’s one song', 'Kids’ cartoon theme', 'Mum’s 90s anthem', 'Silence (please)', 'Dad’s one song again', 'Are we there yet?'], brand: 'Wayfarer Trips', handle: 'wayfarer.example', labels: { tape: 'Road trip ’26' },
  }),
  xp('xp4g-cassette-ost', 'g4Cassette', 'lime', 'grotesk-plex', 'Game soundtrack release (16:9)', ['topic:gaming', 'soundtrack', 'game music', 'release', 'chiptune'], {
    kicker: 'Original soundtrack', head: 'Skyforge OST out now', sub: '24 tracks, limited cassette run.', items: ['Harbour Theme', 'Night Raid', 'Sky Islands', 'Final Boss'], brand: 'Skyforge', handle: '@skyforge.example', labels: { tape: 'Skyforge OST' },
  }),
  li('li4g-cassette-podcast', 'g4Cassette', 'paper', 'alfa-worksans', 'Marketing podcast episode post', ['topic:marketing', 'podcast', 'new episode', 'small business', 'audio'], {
    kicker: 'New episode', head: 'Small Brand Big Voice, ep. 32', sub: 'How a two-person bakery grew a local following without ads.', items: ['Finding your voice', 'Posting rhythm', 'Talking to regulars'], brand: 'Grow Kit Agency', handle: 'growkit.example', labels: { tape: 'Episode 32' },
  }),

  /* g4TV */
  ig('ig4g-tv-tonight', 'g4TV', 'paper', 'oswald-sourcesans', 'Tonight at six news post (retro TV)', ['topic:news', 'evening news', 'tv news', 'tonight', 'local news'], {
    kicker: 'Tonight at 6', head: 'Inside the harbour clean-up', sub: 'Divers, volunteers and 2 tonnes of rubbish. Watch the full report on Channel 4 Riverton.', brand: 'Riverton Evening News', handle: '@riverton4.example', labels: { photo: 'beach' },
  }),
  fb('fb4g-tv-gamenight', 'g4TV', 'lime', 'bebas-inter', 'Retro game night post (CRT TV)', ['topic:gaming', 'topic:retro', 'retro games', 'game night', 'console'], {
    kicker: 'Fridays · 18+', head: 'Retro console night', sub: 'Original consoles, big CRT screens and couch co-op till midnight.', cta: 'Book a sofa', brand: 'Bitbar', handle: '@bitbar.example', labels: { photo: 'night', upper: '1' },
  }),
  st('st4g-tv-episode', 'g4TV', 'lavender', 'grotesk-plex', 'New episode tech show story', ['topic:technology', 'new episode', 'tech show', 'video', 'streaming'], {
    kicker: 'New episode', head: 'Is this the quietest laptop ever?', sub: 'We tested five fanless laptops for a week.', cta: 'Watch now', brand: 'Gadget Hour', handle: '@gadgethour.example', labels: { photo: 'tech' },
  }, 'story'),
  xp('xp4g-tv-surfing', 'g4TV', 'sunshine', 'anton-roboto', 'Funny channel surfing Sunday (16:9)', ['topic:humor', 'sunday', 'tv', 'relatable', 'lazy day'], {
    kicker: 'Sunday plans', head: 'Watch one episode. Watch nine episodes.', sub: 'Achievements today: sofa found, snacks located, remote lost.', handle: '@deskweather.example', labels: { photo: 'interior' },
  }),
  pin('pin4g-tv-cooking', 'g4TV', 'coral', 'alfa-worksans', 'Retro cooking show pin', ['topic:food', 'cooking show', 'recipe video', 'retro kitchen', 'baking'], {
    kicker: 'Episode 12', head: 'Grandma’s apple pie, step by step', sub: 'Flaky crust, no special tools, a lot of butter.', cta: 'Watch & get the recipe', brand: 'Sunday Pantry', handle: 'sundaypantry.example', labels: { photo: 'bakery' },
  }),
  li('li4g-tv-recording', 'g4TV', 'sky', 'jakarta-jakarta', 'Webinar recording available post', ['topic:education', 'webinar recording', 'online learning', 'replay', 'training'], {
    kicker: 'Missed it?', head: 'The recording is up', sub: 'Teaching with less screen time: 52 minutes, slides included.', cta: 'Watch at learnwell.example', brand: 'LearnWell', handle: 'learnwell.example', labels: { photo: 'school' },
  }),

  /* g4Postage */
  ig('ig4g-postage-greetings', 'g4Postage', 'ocean', 'playfair-lato', 'Greetings from the seaside stamp post', ['topic:travel', 'postcard', 'seaside town', 'greetings from', 'holiday'], {
    kicker: 'Wish you were here', head: 'Greetings from Port Ellery', sub: 'Lighthouse walks, harbour fish and sunsets from the old fort.', cta: 'Plan a visit →', handle: '@visitportellery.example', labels: { photo: 'beach', value: '75c', country: 'Port Ellery', postmark: 'JUL 2026' },
  }),
  fb('fb4g-postage-birds', 'g4Postage', 'forest', 'playfair-lato', 'Garden bird count stamp post', ['topic:nature', 'bird watching', 'garden birds', 'wildlife count', 'citizen science'], {
    kicker: 'Big garden bird count', head: 'One hour, one window, every bird', sub: 'Count the birds you see this weekend and send your tally. Last year: 41,000 sightings.', cta: 'Join the count', labels: { photo: 'nature', value: '60c', country: 'Nature post', postmark: '24 JAN' },
  }),
  pin('pin4g-postage-alderbay', 'g4Postage', 'terracotta', 'playfair-lato', 'Mountain town travel stamp pin', ['topic:travel', 'mountain town', 'travel guide', 'vintage postcard', 'weekend trip'], {
    kicker: 'Weekend guide', head: 'Alder Bay in 48 hours', sub: 'A cable car, a lake swim and the best cinnamon buns in the valley.', cta: 'Save this guide', brand: 'Wayfarer Trips', handle: 'wayfarer.example', labels: { photo: 'mountain', value: '1.20', country: 'Alder Bay', postmark: 'AUG 2026' },
  }),
  st('st4g-postage-letters', 'g4Postage', 'blush', 'cormorant-vibes', 'Long distance love letter story', ['topic:love', 'long distance', 'love letter', 'missing you', 'postcard'], {
    kicker: 'Long distance', head: 'Counting the days till you’re home', sub: 'Twelve more sleeps. I kept your side of the bed cold on purpose.', labels: { photo: 'flowers', value: '1st', country: 'Love post', postmark: '12 DAYS' },
  }, 'story'),
  li('li4g-postage-penpals', 'g4Postage', 'paper', 'playfair-lato', 'Pen pal programme for seniors', ['topic:nonprofit', 'pen pals', 'seniors', 'loneliness', 'volunteering'], {
    kicker: 'Volunteer from home', head: 'Write to a neighbour', sub: 'Our pen pal programme pairs volunteers with older residents living alone. One letter a month makes a difference.', cta: 'Sign up today', brand: 'Open Door Network', labels: { photo: 'books', value: '1st', country: 'Open Door', postmark: 'SINCE 2019' },
  }),
  xp('xp4g-postage-space', 'g4Postage', 'midnight', 'grotesk-plex', 'Space science stamp series (16:9)', ['topic:science', 'space', 'stamp series', 'astronomy', 'museum'], {
    kicker: 'New exhibition', head: 'Postage from the planets', sub: 'A century of space-themed stamps from 40 countries, plus a telescope on the roof.', cta: 'Opens 3 April', brand: 'Riverton Science Museum', handle: '@rsm.example', labels: { photo: 'night', value: '2.00', country: 'Space post', postmark: 'APR 2026' },
  }),

  /* g4Window */
  ig('ig4g-window-weekend', 'g4Window', 'lavender', 'grotesk-plex', 'Funny error dialog post (weekend)', ['topic:humor', 'error message', 'relatable', 'weekend', 'tech humor'], {
    kicker: 'Friday, 4:59 PM', head: 'Error: *weekend* not found', sub: 'Please wait while we locate your motivation. This may take until Monday.', items: ['Cancel', 'Try again'], icon: 'lucide:triangle-exclamation-point', handle: '@deskweather.example', labels: { title: 'system.alert' },
  }),
  xp('xp4g-window-update', 'g4Window', 'sky', 'grotesk-plex', 'Update available dialog (16:9)', ['topic:technology', 'software update', 'app update', 'release', 'retro ui'], {
    kicker: 'Version 5.2 is ready', head: 'Update available', sub: 'Faster sync, a calmer notification centre and 38 bug fixes.', items: ['Later', 'Update now'], icon: 'lucide:download', brand: 'Tally Notes', handle: '@tallynotes.example', labels: { title: 'Software Update' },
  }),
  st('st4g-window-water', 'g4Window', 'mint', 'grotesk-plex', 'Drink water reminder dialog story', ['topic:health', 'hydration reminder', 'self care', 'wellness', 'reminder'], {
    kicker: 'Hourly reminder', head: 'Time for a glass of *water*', sub: 'Your plants get watered more than you do. Just saying.', items: ['Snooze', 'Done!'], icon: 'lucide:droplet', brand: 'Harbour Health Clinic', handle: '@harbourhealth.example', labels: { title: 'reminder.app' },
  }, 'story'),
  fb('fb4g-window-cart', 'g4Window', 'coral', 'grotesk-plex', 'Abandoned cart reminder (retro dialog)', ['topic:ecommerce', 'cart reminder', 'online shopping', 'discount code', 'retro ui'], {
    kicker: 'Psst…', head: 'You left something in your *cart*', sub: 'It misses you. Use HELLO10 for 10% off, today only.', items: ['Not now', 'Take me back'], icon: 'lucide:shopping-cart', brand: 'Lumen Store', handle: '@lumenstore.example', labels: { title: 'cart.exe' },
  }),
  li('li4g-window-maintenance', 'g4Window', 'slate', 'grotesk-plex', 'Scheduled maintenance notice', ['topic:technology', 'maintenance', 'downtime notice', 'it update', 'customers'], {
    kicker: 'Sunday 2–4 AM', head: 'Scheduled maintenance', sub: 'We are upgrading our servers. The app will be read-only for about two hours.', items: ['Status page', 'OK'], icon: 'lucide:wrench', brand: 'Tally Notes', handle: 'status.tallynotes.example', labels: { title: 'notice' },
  }),
  pin('pin4g-window-studybreak', 'g4Window', 'sunshine', 'grotesk-plex', 'Study break reminder pin', ['topic:education', 'study break', 'pomodoro', 'students', 'productivity'], {
    kicker: 'Pomodoro method', head: '25 minutes done. Take a *break*?', sub: 'Stand up, stretch, refill your water. Back in five.', items: ['Skip', 'Start break'], icon: 'lucide:timer', brand: 'Brightdesk Tutors', handle: 'brightdesk.example', labels: { title: 'focus.timer' },
  }),

  /* g4Typewriter */
  ig('ig4g-type-future', 'g4Typewriter', 'paper', 'playfair-lato', 'Dear future me letter post', ['topic:motivation', 'letter to self', 'journaling', 'goals', 'reflection'], {
    date: '1 January 2026', head: 'Dear future me,', sub: 'I hope you kept walking on Sunday mornings. I hope you called more and scrolled less. Mostly I hope you were kind to yourself when it did not go to plan.', author: 'Me, last January', handle: '@dailynudge.example',
  }),
  fb('fb4g-type-dad', 'g4Typewriter', 'stone', 'tiro-cormorant', 'Letter to Dad memorial post', ['topic:memorial', 'letter to dad', 'grief', 'father', 'remembrance'], {
    date: 'Father’s Day', head: 'Dad,', sub: 'The garden is doing well. I still hold the hammer the way you showed me. I still hear you whistling when the kettle boils. Miss you every day.', author: 'Your son, Ben',
  }, 'fb-portrait'),
  st('st4g-type-love', 'g4Typewriter', 'blush', 'cormorant-vibes', 'Typewritten love letter story', ['topic:love', 'love letter', 'valentine', 'romantic', 'typewriter'], {
    date: 'Sunday, 7 AM', head: 'My dearest,', sub: 'You are asleep and the coffee is brewing and I am the luckiest person on this street. That is all. That is the whole letter.', author: 'Yours, always',
  }, 'story'),
  pin('pin4g-type-alarm', 'g4Typewriter', 'sky', 'notoserif-playfair', 'Funny resignation letter to alarm clock', ['topic:humor', 'funny letter', 'mornings', 'alarm clock', 'relatable'], {
    date: 'Monday, 6:01 AM', head: 'To my alarm clock:', sub: 'Please accept this letter as formal notice that I will no longer be waking up at six. Our relationship has become one-sided. I wish you well in your future snoozing.', author: 'Formerly yours', handle: 'deskweather.example',
  }),
  li('li4g-type-founder', 'g4Typewriter', 'ivory', 'playfair-lato', 'Founder letter to customers', ['topic:business', 'founder letter', 'thank you', 'company update', 'customers'], {
    date: 'Year-end note', head: 'To everyone who bought from us this year,', sub: 'You turned a kitchen-table idea into a team of nine. We read every review, we keep every handwritten note, and we will keep making things worth keeping.', author: 'Priya, founder of Wickwood', brand: 'Wickwood Candles', handle: 'wickwood.example',
  }),
  xp('xp4g-type-editor', 'g4Typewriter', 'paper', 'notoserif-playfair', 'Editor’s note news post (16:9)', ['topic:news', 'editors note', 'newsroom', 'journalism', 'readers'], {
    date: 'From the editor', head: 'Why we are going free for students', sub: 'Good local news should be easy to find and easy to trust. From January every student in the county reads the Herald for free.', author: 'R. Castillo, Editor', brand: 'Harbor Herald', handle: '@harborherald.example',
  }),

  /* g4Groovy */
  ig('ig4g-groovy-birthday', 'g4Groovy', 'coral', 'fredoka-nunito', '70s groovy birthday party post', ['topic:celebration', '70s party', 'birthday party', 'disco', 'groovy'], {
    kicker: 'Dan turns 50!', head: 'Let’s get groovy', date: 'Sat 21 Feb', time: '8 PM', place: 'The Loft, 22 Mill Street', cta: 'Flares encouraged',
  }),
  fb('fb4g-groovy-disco', 'g4Groovy', 'dusk', 'fredoka-nunito', 'Disco night post (groovy waves)', ['topic:music', 'disco night', 'dance party', 'dj', 'retro night'], {
    kicker: 'Club Comet', head: 'Disco Inferno Night', date: 'Every 1st Friday', time: '9 PM', place: 'Dock Street', cta: 'Free before 10', brand: 'Club Comet', handle: '@clubcomet.example',
  }),
  st('st4g-groovy-market', 'g4Groovy', 'terracotta', 'fredoka-nunito', 'Vintage clothing market story', ['topic:fashion', 'vintage market', 'thrift', 'second hand', 'sustainable fashion'], {
    kicker: 'Second Sunday', head: 'Vintage & thrift market', date: 'Sun 14 Dec', time: '10 AM – 4 PM', place: 'The Old Mill Yard', cta: '60+ stalls · free entry', brand: 'Mill Yard Markets', handle: '@millyard.example',
  }, 'story'),
  pin('pin4g-groovy-vibes', 'g4Groovy', 'sunshine', 'fredoka-nunito', 'Good vibes motivation pin', ['topic:motivation', 'good vibes', 'positivity', 'retro quote', '70s'], {
    kicker: 'Daily reminder', head: 'Keep your vibe kind', date: 'Be gentle · be curious · be brave', handle: 'dailynudge.example',
  }),
  xp('xp4g-groovy-garden', 'g4Groovy', 'mint', 'fredoka-nunito', 'Community garden planting day (16:9)', ['topic:nature', 'topic:nonprofit', 'community garden', 'planting day', 'volunteers'], {
    kicker: 'Flower power', head: 'Community garden planting day', date: 'Sat 4 April', time: '10 AM – 2 PM', place: 'Elm Street garden', cta: 'Gloves & lunch provided', brand: 'Green Corner', handle: '@greencorner.example',
  }),
  li('li4g-groovy-rebrand', 'g4Groovy', 'candy', 'fredoka-nunito', 'Retro-inspired rebrand reveal', ['topic:marketing', 'rebrand', 'retro branding', 'brand reveal', 'design'], {
    kicker: 'Brand reveal', head: 'Same taste, groovier look', date: 'New packaging in stores from 1 March', cta: 'See the story behind it', brand: 'Sunny Side Granola', handle: 'sunnyside.example',
  }),

  /* g4Clipping */
  ig('ig4g-clip-onthisday', 'g4Clipping', 'paper', 'notoserif-playfair', 'On this day newspaper clipping post', ['topic:news', 'on this day', 'local history', 'archive', 'newspaper'], {
    brand: 'The Riverton Courier', date: 'Tuesday, 18 November 1926', kicker: 'On this day', head: 'Bridge opens to cheers', head2: 'Thousands walk the new crossing', sub: 'Crowds lined both banks as the mayor cut the ribbon on the North Bridge, ending forty years of ferry queues.|Children were given the day off school, and the town band played until the lamps were lit at dusk.', handle: '@rivertonhistory.example',
  }),
  fb('fb4g-clip-obituary', 'g4Clipping', 'stone', 'tiro-cormorant', 'Obituary notice clipping post', ['topic:memorial', 'obituary', 'death notice', 'funeral', 'in memory'], {
    brand: 'Harbor Herald', date: 'Notices · 14 November', kicker: 'Obituary', head: 'Margaret Ellis', head2: '1936 – 2026, aged 90', sub: 'Peacefully at home, surrounded by family. Teacher at Maple Grove for 34 years and keeper of the best rose garden on Elm Street.|Service at Hillside Chapel, Friday 21 November at 11 AM. Donations in her name to the Riverton library.',
  }, 'fb-portrait'),
  xp('xp4g-clip-electric', 'g4Clipping', 'paper', 'notoserif-playfair', 'Science history archive clipping (16:9)', ['topic:science', 'history of science', 'archive', 'electricity', 'museum'], {
    brand: 'The Riverton Courier', date: '3 March 1952', kicker: 'From the archive', head: 'Every street now lit', head2: 'Last gas lamp retired', sub: 'Engineers switched on the final electric street lamp on Cannery Row last night.|The old gas lamp will go to the science museum, where it still stands today.', labels: { side: 'Science museum archive', year: '1952' }, handle: '@rsm.example',
  }),
  pin('pin4g-clip-chapel', 'g4Clipping', 'ivory', 'tiro-cormorant', 'Chapel centenary clipping pin', ['topic:religion', 'centenary', 'church history', 'anniversary', 'community'], {
    brand: 'Hillside Parish News', date: 'Spring 2026', kicker: '100 years', head: 'Hillside Chapel turns 100', head2: 'Open day and anniversary service', sub: 'Built by farmers and fishermen in 1926, the chapel has hosted weddings, harvest suppers and a famously long organ recital.|Join us on Sunday 19 April for a service, tea and an exhibition of old photographs.',
  }),
  st('st4g-clip-keys', 'g4Clipping', 'sunshine', 'notoserif-playfair', 'Funny fake headline clipping story', ['topic:humor', 'funny headline', 'newspaper', 'relatable', 'joke'], {
    brand: 'The Daily Relatable', date: 'Late edition', kicker: 'Breaking', head: 'Local man finds keys in hand', head2: 'Search lasted 25 minutes', sub: 'Witnesses report he checked every coat pocket, the fridge and under the sofa twice.|“They were in my hand the whole time,” he confirmed, before losing his phone.', handle: '@deskweather.example',
  }, 'story'),
  li('li4g-clip-press', 'g4Clipping', 'paper', 'notoserif-playfair', 'We were in the paper post', ['topic:business', 'press coverage', 'featured in', 'local business', 'news'], {
    brand: 'Harbor Herald Business', date: 'Thursday 6 November', kicker: 'Business', head: 'Hardware store hits 60', head2: 'Third generation keeps the keys cut', sub: 'Mill St. Hardware still sells nails by weight and still lends ladders to neighbours.|“People come in for a screw and stay for twenty minutes,” says owner Rosa Mendes.', handle: 'millsthardware.example',
  }),

  /* g4Vinyl */
  ig('ig4g-vinyl-album', 'g4Vinyl', 'dusk', 'bebas-inter', 'Album release vinyl post', ['topic:music', 'album release', 'vinyl', 'new album', 'pre-order'], {
    kicker: 'Out 6 March', head: 'Glass Houses, the album', sub: 'Eleven songs, pressed on clear vinyl.', cta: 'Pre-order', brand: 'The Night Ferries', handle: '@nightferries.example', labels: { photo: 'night', album: 'Glass Houses', artist: 'The Night Ferries' },
  }, 'ig-portrait'),
  fb('fb4g-vinyl-fair', 'g4Vinyl', 'paper', 'alfa-worksans', 'Record fair post (vinyl)', ['topic:music', 'record fair', 'vinyl', 'collectors', 'market'], {
    kicker: 'Twice a year', head: 'Riverton Record Fair', sub: '40 dealers, crates of rarities and a listening corner.', date: 'Sun 30 Nov', place: 'Corn Exchange', cta: 'Free entry', brand: 'Low Hum Records', handle: '@lowhum.example', labels: { photo: 'music', album: 'Crate Digging', artist: 'Riverton Record Fair' },
  }),
  st('st4g-vinyl-wedding', 'g4Vinyl', 'blush', 'cormorant-vibes', 'Wedding playlist request story', ['topic:love', 'topic:celebration', 'wedding playlist', 'song requests', 'wedding'], {
    kicker: 'Help us build the playlist', head: 'What gets you dancing?', sub: 'Send one song request with your RSVP. No promises about the chicken dance.', cta: 'Reply with your song', labels: { photo: 'wedding', album: 'Our First Dance', artist: 'Elena & James' },
  }, 'story'),
  pin('pin4g-vinyl-sunday', 'g4Vinyl', 'terracotta', 'alfa-worksans', 'Vinyl Sunday cosy pin', ['topic:lifestyle', 'vinyl sunday', 'slow living', 'record collection', 'cosy'], {
    kicker: 'Slow Sunday ritual', head: 'Coffee, one record, no phone', sub: 'Five albums that sound best on a rainy afternoon.', cta: 'See the list', brand: 'Homeward', handle: 'homeward.example', labels: { photo: 'coffee', album: 'Rainy Afternoon', artist: 'Various artists' },
  }),
  xp('xp4g-vinyl-party', 'g4Vinyl', 'midnight', 'grotesk-plex', 'Album listening party (16:9)', ['topic:music', 'listening party', 'album launch', 'record shop', 'event'], {
    kicker: 'Listening party', head: 'Hear it first', sub: 'The whole album, played loud, a day before release.', date: 'Thu 5 March · 7 PM', place: 'Low Hum Records', cta: 'Free · RSVP', brand: 'Low Hum Records', handle: '@lowhum.example', labels: { photo: 'night', album: 'Glass Houses', artist: 'The Night Ferries' },
  }),
  li('li4g-vinyl-shop', 'g4Vinyl', 'crimson', 'alfa-worksans', 'Record shop anniversary post', ['topic:business', 'anniversary', 'record shop', 'local business', 'thank you'], {
    kicker: '15 years on Harbour Lane', head: 'Still spinning', sub: 'Thank you for 15 years of crate digging, gig tickets and long chats at the counter.', cta: '15% off all weekend', brand: 'Low Hum Records', handle: 'lowhum.example', labels: { photo: 'music', album: '15 Years', artist: 'Low Hum Records' },
  }),

  /* g4Carousel (multi-page) */
  ig('ig4g-carousel-ocean', 'g4Carousel', 'ocean', 'dmserif-dmsans', 'Ocean facts carousel (5 slides)', ['topic:science', 'topic:nature', 'ocean facts', 'marine life', 'educational carousel'], {
    kicker: 'Science carousel', brand: 'Curious Lab', cta: 'Follow for Friday facts', slides: [
      T('Five ocean facts that sound made up', 'Swipe through, then tell a friend.'),
      B('Most of the ocean is still unexplored', 'Over 80% of the seafloor has never been mapped in detail.'),
      B('Seaweed makes a lot of our oxygen', 'Ocean plants and plankton produce around half the oxygen we breathe.'),
      B('The deepest point is deeper than Everest is tall', 'The deepest trench reaches about 11 km down.'),
      E('Stay curious', 'Save this post for your next quiz night.'),
    ],
  }, 'ig-portrait'),
  ig('ig4g-carousel-balcony', 'g4Carousel', 'mint', 'poppins-dmsans', 'Balcony garden how-to carousel', ['topic:nature', 'topic:lifestyle', 'balcony garden', 'grow your own', 'how to'], {
    kicker: 'Grow your own', brand: 'Green Corner', cta: 'Save for spring', slides: [
      T('A balcony garden in four steps', 'No garden? No problem.'),
      B('Check your light', 'Six hours of sun? Tomatoes. Less? Herbs and salad leaves.', ['South-facing: tomatoes, peppers', 'Shady: mint, parsley, lettuce']),
      B('Pick big pots', 'Bigger pots dry out slower. Make sure every pot has drainage holes.'),
      B('Water early', 'Morning watering means less evaporation and happier roots.'),
      E('Happy growing', 'Tag us in your first harvest.'),
    ],
  }),
  ig('ig4g-carousel-register', 'g4Carousel', 'slate', 'jakarta-jakarta', 'Check your voter registration carousel', ['topic:politics', 'voter registration', 'civic guide', 'how to vote', 'non-partisan'], {
    kicker: 'Civic guide · non-partisan', brand: 'Lakeview Votes', cta: 'lakeviewvotes.example', slides: [
      T('Are you registered to vote?', 'Check in two minutes. Here is how.'),
      B('Find the official site', 'Use your county election office website, not a search ad.'),
      B('Enter your details', 'Name, date of birth and postcode. That is usually all.'),
      B('Moved recently?', 'Update your address. Registration does not move with you.'),
      E('Done? Remind a friend', 'Deadline in Lakeview County: 1 October (sample date).'),
    ],
  }),
  li('li4g-carousel-stretches', 'g4Carousel', 'sky', 'poppins-dmsans', 'Desk stretches carousel for LinkedIn', ['topic:health', 'desk stretches', 'workplace wellness', 'posture', 'carousel'], {
    kicker: 'Workplace wellness', brand: 'Harbour Health Clinic', cta: 'Share with your team', slides: [
      T('Four stretches you can do at your desk', 'Two minutes, no equipment.'),
      B('Neck release', 'Ear to shoulder, hold for 20 seconds each side.'),
      B('Seated twist', 'Hand on the opposite knee, turn gently, breathe out.'),
      B('Wrist circles', 'Ten each way. Your keyboard hands will thank you.'),
      E('Set a reminder', 'Every hour, stand up and stretch.'),
    ],
  }),
  fb('fb4g-carousel-giving', 'g4Carousel', 'ivory', 'tiro-cormorant', 'Community giving carousel (faith group)', ['topic:religion', 'topic:nonprofit', 'community giving', 'volunteering', 'faith community'], {
    kicker: 'Hillside gives back', brand: 'Hillside Community Chapel', cta: 'Join us on Sunday', slides: [
      T('Five ways our community gave back this year'),
      B('Food drive', '300 boxes packed and delivered to families before winter.'),
      B('Warm coats', '412 coats collected and passed on to the shelter.'),
      B('Lunch club', 'A hot meal and company for 40 older neighbours every Wednesday.'),
      E('Thank you', 'Every hand made a difference.'),
    ],
  }),
  ig('ig4g-carousel-grief', 'g4Carousel', 'stone', 'tiro-cormorant', 'How to support a grieving friend carousel', ['topic:memorial', 'grief support', 'condolence', 'how to help', 'kindness'], {
    kicker: 'Gentle guide', brand: 'Quiet Hour', cta: 'Save and share gently', slides: [
      T('How to support a grieving friend', 'Small things help more than perfect words.'),
      B('Say their name', 'Talking about the person they lost is often a comfort, not a wound.'),
      B('Offer something specific', '“I will bring soup on Thursday” beats “let me know if you need anything”.'),
      B('Keep showing up', 'Grief does not end after the funeral. Check in at month three, too.'),
      E('You do not have to fix it', 'Just be there.'),
    ],
  }),
  fb('fb4g-carousel-budget', 'g4Carousel', 'forest', 'dmserif-dmsans', 'Budget basics carousel', ['topic:finance', 'budgeting', 'money basics', 'personal finance', 'carousel'], {
    kicker: 'Money basics', brand: 'Plain Money', cta: 'Follow for weekly tips', slides: [
      T('Budgeting without spreadsheets', 'Three habits that do the heavy lifting.'),
      B('Pay yourself first', 'Move savings out on payday, before you can spend it.'),
      B('One spending account', 'Everything left after bills goes here. When it is empty, you are done.'),
      B('Weekly check-in', 'Ten minutes on Sunday. Look, adjust, move on.'),
      E('General education only', 'Not personal financial advice.'),
    ],
  }, 'fb-portrait'),

  /* g4Tips (multi-page) */
  ig('ig4g-tips-firstflat', 'g4Tips', 'terracotta', 'anton-roboto', 'First flat renting tips carousel', ['topic:real-estate', 'renting', 'first flat', 'tenant tips', 'carousel'], {
    kicker: 'Renting 101', brand: 'Keystone Lettings', handle: '@keystone.example', slides: [
      T('First flat? Read this first', 'Four checks before you sign.'),
      B('Photograph everything', 'Every mark and scuff on move-in day, with dates.'),
      B('Test the water', 'Run taps and shower. Check pressure and hot water.'),
      B('Read the break clause', 'Know how and when you can leave early.'),
      E('Save for move day'),
    ],
  }),
  ig('ig4g-tips-productphoto', 'g4Tips', 'sunshine', 'anton-roboto', 'Product photo tips carousel', ['topic:ecommerce', 'product photography', 'online shop tips', 'phone photography', 'small business'], {
    kicker: 'Shop tips', brand: 'Grow Kit Agency', handle: '@growkit.example', slides: [
      T('Better product photos with your phone'),
      B('Use window light', 'Side light from a window beats any ring light.'),
      B('Plain background', 'A sheet of white card makes products pop.'),
      B('Shoot the details', 'Texture, labels and scale shots sell more than one hero photo.'),
      E('Try it today'),
    ],
  }),
  li('li4g-tips-linkedin', 'g4Tips', 'royal', 'montserrat-opensans', 'LinkedIn post tips carousel', ['topic:marketing', 'linkedin tips', 'personal brand', 'content tips', 'carousel'], {
    kicker: 'Marketing tips', brand: 'Clearpath', handle: 'clearpath.example', slides: [
      T('Write posts people finish reading'),
      B('Hook in one line', 'Lead with the surprising bit, not the background.'),
      B('Short paragraphs', 'One idea per line. White space is your friend.'),
      B('End with a question', 'Invite replies. Then actually reply.'),
      E('Follow for more'),
    ],
  }),
  ig('ig4g-tips-kitchenscience', 'g4Tips', 'lavender', 'baloo-fredoka', 'Kitchen science experiments carousel', ['topic:science', 'topic:kids', 'science at home', 'experiments', 'stem activities'], {
    kicker: 'Science at home', brand: 'Curious Lab', handle: '@curiouslab.example', slides: [
      T('Three kitchen experiments for a rainy day'),
      B('Rainbow walk', 'Coloured water climbs paper towels between cups.'),
      B('Dancing raisins', 'Drop raisins in fizzy water and watch them bob.'),
      B('Lava lamp', 'Oil, water, food colouring and a fizzy tablet.'),
      E('Adult help required'),
    ],
  }),
  ig('ig4g-tips-sleep', 'g4Tips', 'midnight', 'bebas-inter', 'Sleep tips carousel', ['topic:health', 'sleep tips', 'wellness', 'bedtime', 'carousel'], {
    kicker: 'Health tips', brand: 'Harbour Health Clinic', handle: '@harbourhealth.example', slides: [
      T('Sleep better tonight'),
      B('Cool room', 'Around 18 °C is ideal for most people.'),
      B('Screens off', 'Stop scrolling 30 minutes before bed.'),
      B('Write it down', 'A quick to-do list quiets a busy mind.'),
      E('Sweet dreams'),
    ],
  }, 'ig-portrait'),
  ig('ig4g-tips-zerowaste', 'g4Tips', 'forest', 'oswald-sourcesans', 'Zero waste swaps carousel', ['topic:nature', 'zero waste', 'eco swaps', 'sustainability', 'carousel'], {
    kicker: 'Eco swaps', brand: 'Green Corner', handle: '@greencorner.example', slides: [
      T('Four easy swaps for less waste'),
      B('Bar soap', 'Replaces about three plastic bottles a month.'),
      B('Cloth bags', 'Keep two in your coat pocket.'),
      B('Refill station', 'Bring jars for oats, rice and pasta.'),
      E('Small swaps add up'),
    ],
  }),
  fb('fb4g-tips-pollingday', 'g4Tips', 'sky', 'oswald-sourcesans', 'Polling day tips carousel (civic)', ['topic:politics', 'polling day', 'how to vote', 'civic guide', 'non-partisan'], {
    kicker: 'Voting guide · non-partisan', brand: 'Lakeview Votes', handle: 'lakeviewvotes.example', slides: [
      T('Voting on Tuesday? Four tips'),
      B('Check your polling place', 'It may have changed since the last election.'),
      B('Bring ID if required', 'Check what your county accepts before you go.'),
      B('Go early or late', 'Queues are shortest mid-morning and mid-afternoon.'),
      E('Every vote counts'),
    ],
  }),
];
