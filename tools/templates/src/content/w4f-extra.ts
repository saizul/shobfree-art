/** W4-F extra set: more minimal / bold / elegant / retro styles plus gaming, faith and sports-club top-ups (English, fictional). */
import type { Entry } from '../catalog.ts';
import { mk } from './w4f-def.ts';

const ig = mk('instagram-post'), fb = mk('facebook-post'), st = mk('story'), pin = mk('pinterest-pin'), xp = mk('x-post'), li = mk('linkedin-post');
const fl = mk('flyer'), po = mk('poster'), inv = mk('invitation'), ce = mk('certificate'), bn = mk('banner'), yt = mk('youtube-thumbnail'), qu = mk('quote');
const t = (topic: string, ...x: string[]) => [`topic:${topic}`, ...x];

export const W4F_EXTRA: Entry[] = [
  // minimal
  ig('ig4f-min-yoga', 'f4Swiss', 'stone', 'jakarta-jakarta', 'Minimal yoga studio schedule post', t('minimal', 'yoga studio', 'clean', 'class times', 'topic:health', 'topic:fitness'), {
    labels: { num: '06:30' }, kicker: 'Sunrise flow', head: 'Begin slowly.', sub: 'Gentle morning yoga, all levels, mats provided.', items: ['Days|Mon · Wed · Fri', 'Studio|Room 2, Lotus Centre'], brand: 'Lotus Yoga', web: 'lotusyoga.example',
  }),
  fb('fb4f-min-bookclub', 'f4Swiss', 'paper', 'dmserif-dmsans', 'Minimal book club post', t('minimal', 'book club', 'reading', 'library', 'topic:education'), {
    labels: { num: 'Nº 12', face: 'dmserif' }, kicker: 'This month', head: 'The Quiet Shore', sub: 'Our book club meets on the last Thursday. Newcomers always welcome.', items: ['When|Thu 27 Nov, 7 PM', 'Where|Oakfield Library'], brand: 'Oakfield Readers', web: 'oakfieldlibrary.example',
  }),
  xp('xp4f-min-webinar', 'f4Swiss', 'slate', 'grotesk-plex', 'Minimal webinar announcement post', t('minimal', 'webinar', 'online talk', 'clean', 'topic:education', 'topic:business'), {
    labels: { num: '45′' }, kicker: 'Free webinar', head: 'Teaching with less screen time', sub: 'Practical ideas for calmer, more focused classrooms.', items: ['Date|Tue 4 Feb', 'Time|4:30 PM', 'Host|Northfield Teaching Hub'], brand: 'Northfield Teaching Hub', web: 'northfieldhub.example',
  }),
  po('po4f-min-concert', 'f4PosterType', 'mono', 'grotesk-plex', 'Minimal classical concert poster', t('minimal', 'classical concert', 'piano recital', 'typography', 'topic:music'), {
    labels: { word: 'Bach', shape: 'circle', face: 'inter' }, kicker: 'Piano recital', sub: 'The Goldberg Variations, performed by Leo Fernandes.', items: ['When|Sun 9 March, 3 PM', 'Where|St. Anne’s Hall', 'Tickets|$12'], brand: 'Allegro Music School',
  }, 'a4'),
  li('li4f-min-hiring-teacher', 'f4Swiss', 'mono', 'grotesk-plex', 'Minimal teacher vacancy post', t('minimal', 'teacher job', 'school vacancy', 'hiring', 'topic:education'), {
    labels: { num: '01' }, kicker: 'Vacancy', head: 'Science Teacher, full time', sub: 'Join a friendly department with brand-new labs.', items: ['Starts|Sept', 'Closes|14 Mar'], brand: 'Hillcrest Academy', web: 'hillcrest.example',
  }),
  st('st4f-min-gallery', 'f4Swiss', 'mono', 'cormorant-vibes', 'Minimal gallery opening story', t('minimal', 'gallery opening', 'art', 'private view', 'topic:elegant'), {
    labels: { num: '19', face: 'cormorant' }, kicker: 'Private view', head: 'Paper & Light', sub: 'New prints by six local artists. Drinks from 6 PM.', items: ['Date|Thu 19 Feb', 'Place|Lantern Gallery'], brand: 'Lantern Gallery', web: 'lanterngallery.example',
  }, 'story'),

  // bold
  fb('fb4f-bold-clean', 'f4Bold', 'mint', 'anton-roboto', 'Bold litter pick post', t('bold', 'litter pick', 'clean-up', 'community', 'topic:nature'), {
    labels: { lines: 'Pick / It / Up' }, kicker: 'Sat 10 AM', sub: 'Join our monthly litter pick at North Bay. Gloves and bags provided.', brand: 'Clean Coast Crew', web: 'cleancoast.example', cta: 'Join us',
  }),
  st('st4f-bold-vote', 'f4Bold', 'sky', 'anton-roboto', 'Bold school council vote story', t('bold', 'school council', 'student vote', 'election', 'topic:education'), {
    labels: { lines: 'Your / Voice / Counts' }, kicker: 'Thursday', sub: 'School council voting is open in the library all day.', brand: 'Hillcrest Student Council', cta: 'Vote',
  }, 'story'),
  pin('pin4f-bold-gym', 'f4Bold', 'crimson', 'anton-roboto', 'Bold boxing class pin', t('bold', 'boxing', 'fitness class', 'workout', 'topic:fitness'), {
    labels: { lines: 'Jab / Cross / Hook / Repeat' }, kicker: 'Tue & Thu', sub: 'Beginner boxing fitness at Iron Harbor Gym. Gloves to borrow.', brand: 'Iron Harbor Gym', web: 'ironharbor.example',
  }, 'pinterest'),
  ig('ig4f-bold-donate', 'f4Bold', 'royal', 'anton-roboto', 'Bold giving day post', t('bold', 'giving day', 'donate', 'fundraiser', 'topic:nonprofit'), {
    labels: { lines: 'Give / A / Little' }, kicker: '24 hours', sub: 'Every gift on Giving Day is matched up to $10,000 by our partners.', brand: 'Bright Futures Trust', web: 'brightfutures.example', cta: 'Give now',
  }),
  xp('xp4f-bold-gaming', 'f4Bold', 'lime', 'anton-roboto', 'Bold game launch stream post', t('bold', 'stream', 'launch night', 'gaming', 'topic:gaming'), {
    labels: { lines: 'Launch / Night / Live' }, kicker: 'Fri 9 PM', sub: 'Playing the new indie co-op adventure with the community, all night long.', brand: 'NovaPlays', web: 'novaplays.example', cta: 'Set a reminder',
  }),

  // elegant
  st('st4f-el-wedding-choir', 'f4Gilded', 'ivory', 'cormorant-vibes', 'Elegant string quartet story', t('elegant', 'string quartet', 'wedding music', 'classical', 'topic:music'), {
    kicker: 'Live music for your day', head: 'The Aurora Quartet', quote: 'Strings for weddings & events', sub: 'Ceremony, drinks reception and first dance.', place: 'Booking 2027 now', brand: 'auroraquartet.example',
  }, 'story'),
  fb('fb4f-el-iftar-gala', 'f4Gilded', 'emerald', 'cinzel-garamond', 'Elegant charity iftar dinner post', t('elegant', 'charity iftar', 'ramadan dinner', 'fundraising', 'topic:religion', 'topic:nonprofit'), {
    kicker: 'An evening of giving', head: 'Charity Iftar Dinner', quote: 'In aid of Clearwater Aid', sub: 'Three-course iftar, guest speakers and a silent auction.', date: 'Sat 21 March', time: 'Sunset', place: 'The Grand Conservatory', brand: 'Tables of ten available',
  }),
  ig('ig4f-el-graduation-ball', 'f4Gilded', 'midnight', 'cinzel-garamond', 'Elegant graduation ball post', t('elegant', 'graduation ball', 'prom', 'formal', 'topic:education'), {
    kicker: 'Hillcrest Academy', head: 'The Graduation Ball', quote: 'A night to remember', sub: 'Dinner, dancing and photo booth for the Class of 2027.', date: 'Fri 4 July', time: '7 PM', place: 'Riverton Hotel ballroom', brand: 'Black tie optional',
  }, 'ig-portrait'),
  inv('in4f-el-recital', 'f4InviteDeco', 'ivory', 'cormorant-vibes', 'Elegant piano recital invitation', t('elegant', 'piano recital', 'concert invitation', 'classical', 'topic:music'), {
    kicker: 'Allegro Music School invites you to an', head: 'Evening Recital', sub: 'Our advanced students perform Chopin, Debussy and Bach.', date: 'Friday 13 June', time: '7:30 PM', place: 'St. Anne’s Hall', note: 'Free entry · Reception to follow',
  }),
  ce('ce4f-el-award', 'f4CertRibbon', 'ivory', 'cinzel-garamond', 'Elegant excellence award certificate', t('elegant', 'excellence award', 'gold certificate', 'premium', 'topic:education'), {
    brand: 'Hillcrest Academy', head: 'Award of Excellence', name: 'Sofia Martinez', sub: 'For exceptional achievement in English Literature, Class of 2027.', date: '27 June 2027', labels: { sign1: 'L. Bennett', cap1: 'Head Teacher' }, icon: 'lucide:crown',
  }),
  pin('pin4f-el-tea', 'f4Gilded', 'blush', 'playfair-lato', 'Elegant afternoon tea pin', t('elegant', 'afternoon tea', 'fundraiser', 'tea party', 'topic:food', 'topic:nonprofit'), {
    kicker: 'Charity afternoon tea', head: 'Tea at the Manor', quote: 'Scones, sandwiches & string trio', sub: 'All proceeds to Paws Haven Rescue.', date: 'Sun 18 May', time: '3 PM', place: 'Willow Manor gardens', brand: 'Tickets $25',
  }, 'pinterest'),

  // retro
  ig('ig4f-retro-skate', 'f4Badge', 'sunshine', 'alfa-worksans', 'Retro skate park jam post', t('retro', 'skate jam', 'skateboarding', 'youth', 'topic:fitness'), {
    kicker: 'All ages', head: 'Skate Jam', head2: 'Best trick wins', labels: { face: 'righteous', since: 'Est. this summer' }, sub: 'Open session, best-trick contest and a free BBQ.', date: 'Sat 16 Aug, 1 PM', place: 'Riverside Skate Park', web: 'skatejam.example',
  }),
  fb('fb4f-retro-arcade', 'f4Sunset', 'dusk', 'alfa-worksans', 'Retro arcade tournament post', t('retro', 'arcade', 'high score', 'tournament', 'topic:gaming'), {
    kicker: 'High-score showdown', head: 'Arcade Cup', sub: 'Five classic-style cabinets, one leaderboard, one champion.', date: 'Fri 28 Feb', time: '7 PM', place: 'The Coin Room', labels: { face: 'righteous' },
  }, 'fb-portrait'),
  st('st4f-retro-records', 'f4Record', 'terracotta', 'alfa-worksans', 'Retro record fair story', t('retro', 'record fair', 'vinyl', 'collectors', 'topic:music'), {
    kicker: 'Crates, crates, crates', head: 'Record Fair', items: ['40 sellers', 'Listening booths'], date: 'Sun 2 Mar', time: '10 AM – 4 PM', place: 'Old Tram Depot', labels: { face: 'shrikhand' },
  }, 'story'),
  po('po4f-retro-funfair', 'f4PosterType', 'crimson', 'alfa-worksans', 'Retro funfair poster', t('retro', 'funfair', 'carnival', 'family fun', 'topic:kids'), {
    labels: { word: 'Funfair', shape: 'sun', face: 'shrikhand' }, kicker: 'Summer carnival', sub: 'Rides, candy floss, hook-a-duck and a brass band.', items: ['When|25–27 July', 'Where|Elm Park', 'Entry|Free'], brand: 'Elm Park Friends',
  }),
  yt('yt4f-retro-games', 'f4Thumb', 'sunshine', 'anton-roboto', 'Retro games collection thumbnail', t('retro', 'retro games', 'collection', 'nostalgia', 'topic:gaming'), {
    kicker: 'Collection tour', head: 'My retro / game shelf', labels: { art: 'gamepad', side: 'left', face: 'ultra' },
  }),

  // gaming
  ig('ig4f-game-bracket-fifa', 'f4Bracket', 'crimson', 'oswald-sourcesans', 'Football game tournament bracket post', t('gaming', 'gaming tournament', 'console', 'bracket', 'topic:fitness'), {
    kicker: 'Console cup', head: 'Youth Club Gaming Cup', sub: 'Four players, knockout format, finals on the big screen.', items: ['Ade', 'Maya', 'Tom', 'Priya'], date: 'Fri 6 PM', note: 'Eastside Youth Centre', labels: { face: 'teko' },
  }),
  st('st4f-game-schedule', 'f4Stream', 'royal', 'grotesk-plex', 'Charity stream schedule story', t('gaming', 'charity stream', 'stream schedule', 'fundraiser', 'topic:nonprofit'), {
    kicker: 'LIVE', head: '24-hour charity stream', sub: 'Raising money for the children’s ward', items: ['Sat|10 AM|Kick-off & co-op', 'Sat|6 PM|Viewer challenges', 'Sun|2 AM|Night owl run', 'Sun|10 AM|Grand finale'], brand: 'PixelPanda', handle: 'pixelpanda.example', labels: { face: 'russo' },
  }, 'story'),
  pin('pin4f-game-quiz', 'f4Quiz', 'midnight', 'grotesk-plex', 'Gaming history quiz pin', t('gaming', 'trivia', 'gaming history', 'quiz'), {
    kicker: 'Gamer trivia', head: 'What do the letters “NPC” stand for?', items: ['New player chat', 'Non-player character', 'Next power-up coming', 'No points counted'], note: 'Answer in the comments', handle: '@savepoint.example', icon: 'lucide:gamepad-2',
  }, 'pinterest'),
  fl('fl4f-game-club', 'f4FlyerKids', 'lime', 'grotesk-plex', 'Kids game design club flyer', t('gaming', 'game design', 'coding for kids', 'club', 'topic:kids', 'topic:education'), {
    kicker: 'Half-term workshop', head: 'Make Your Own Game', sub: 'Design characters, build levels and play each other’s games.', labels: { ages: '9–13', art: 'gamepad', art2: 'icon:lucide:joystick' },
    items: ['Beginner friendly', 'Laptops provided', 'Pixel art basics', 'Showcase on Friday'], icons: ['lucide:sparkles', 'lucide:laptop', 'lucide:palette', 'lucide:trophy'], stats: [{ v: '$25', l: 'Per day' }, { v: '$99', l: 'Full week' }], place: 'Riverton Tech Hub', web: 'levelupexpo.example',
  }),

  // faith
  st('st4f-faith-vigil', 'f4Arch', 'royal', 'cormorant-vibes', 'Candlelight peace vigil story', t('religion', 'peace vigil', 'candlelight', 'interfaith', 'remembrance'), {
    kicker: 'All faiths and none', head: 'Candlelight peace vigil', sub: 'A quiet hour of reflection and readings from many traditions.', date: 'Sun 9 Nov', time: '6 PM', place: 'Riverton Town Square', brand: 'Riverton Faith Forum', labels: { art: 'candle' },
  }, 'story'),
  ig('ig4f-faith-food-drive', 'f4Goal', 'emerald', 'playfair-lato', 'Interfaith food drive post', t('religion', 'food drive', 'interfaith', 'charity', 'topic:nonprofit'), {
    kicker: 'Five congregations, one goal', head: 'Fill the Faith Forum pantry', sub: 'Drop tins and dry goods at any place of worship in town.',
    labels: { raised: '3,400', goal: '5,000 items', pct: '68', art: 'faiths' }, items: ['Tins|Soup, beans, fish', 'Dry goods|Rice, pasta, oats', 'Toiletries|Soap, toothpaste'], brand: 'Riverton Faith Forum', web: 'faithforum.example',
  }),
  fb('fb4f-faith-church-choir', 'f4Card', 'royal', 'cormorant-vibes', 'Church choir recruitment post', t('religion', 'church choir', 'singers wanted', 'christian community', 'topic:music'), {
    kicker: 'Singers wanted', head: 'Join the St. Anne’s choir', sub: 'No auditions, just a love of singing. Rehearsals with tea and biscuits.',
    items: ['Thursdays 7:30 PM', 'All voice parts welcome', 'Sheet music provided', 'Sing on Sundays'], icons: ['lucide:clock', 'lucide:users', 'lucide:file-music', 'lucide:mic-vocal'], brand: 'St. Anne’s Church', web: 'stannes.example', labels: { art: 'notes' },
  }),
  xp('xp4f-faith-temple-class', 'f4Schedule', 'puja', 'jakarta-jakarta', 'Temple weekly classes post', t('religion', 'temple classes', 'yoga', 'music classes', 'hindu community'), {
    kicker: 'Shanti Mandir', head: 'Weekly classes', sub: 'Everyone welcome. Small donations appreciated.',
    items: ['Mon|Yoga ~ 7 PM', 'Wed|Bhajan singing ~ 7 PM|Kids’ stories ~ 5 PM', 'Sat|Tabla class ~ 10 AM|Cooking club ~ 2 PM'], place: 'Shanti Mandir, Lakeview', phone: '+1 555 0172',
  }),
  qu('qu4f-faith-gratitude', 'f4Verse', 'ivory', 'cormorant-vibes', 'Gratitude reflection quote card', t('religion', 'gratitude', 'reflection', 'quote', 'topic:motivation'), {
    quote: 'Gratitude turns what we have into enough, and a stranger into a friend.', author: 'Lakeview Gurdwara newsletter', labels: { art: 'candle' },
  }, 'story'),

  // sports clubs
  fb('fb4f-club-netball', 'f4Match', 'royal', 'oswald-sourcesans', 'Netball cup final post', t('fitness', 'netball', 'cup final', 'fixture'), {
    kicker: 'County cup final', head: 'Final day', labels: { home: 'Lakeview Lightning', away: 'Harbour Herons', face: 'teko' }, date: 'Sun 23 March', time: 'Centre pass 2 PM', place: 'Riverton Leisure Centre',
  }, 'fb-portrait'),
  ig('ig4f-club-run-tips', 'f4Notebook', 'sky', 'oswald-sourcesans', 'Race day checklist post', t('fitness', 'race day', 'running checklist', 'runners'), {
    kicker: 'Night before', head: 'Race day checklist', items: ['Bib pinned to shirt', 'Shoes you have trained in', 'Water bottle filled', 'Breakfast planned', 'Alarm set (twice!)'], sub: 'Start slow, finish strong. See you on the line!', brand: 'Harbour Run Club', labels: { done: '3' },
  }),
  st('st4f-club-swim-gala', 'f4Kids', 'ocean', 'fredoka-nunito', 'Swimming gala story', t('fitness', 'swimming gala', 'kids sports', 'competition', 'topic:kids'), {
    kicker: 'Harbour Swim School', head: 'Splash Gala!', sub: 'Races, relays and medals for every swimmer.', date: 'Sat 5 April', time: '9 AM', place: 'Harbour Leisure Pool', brand: 'Harbour Swim School', labels: { art: 'icon:lucide:waves-ladder' },
  }, 'story'),
  bn('bn4f-club-membership', 'f4Banner', 'crimson', 'oswald-sourcesans', 'Sports club membership web banner', t('fitness', 'club membership', 'join', 'website banner'), {
    kicker: 'Riverton Rovers FC', head: 'Memberships open for 2027/28', sub: 'Juniors from $15 a month.', cta: 'Join the club', labels: { art: 'crest' },
  }),
  li('li4f-club-sponsor', 'f4Fact', 'forest', 'oswald-sourcesans', 'Club sponsor thank-you post', t('fitness', 'sponsorship', 'local business', 'thank you', 'topic:business'), {
    kicker: 'Thank you, sponsors', labels: { pct: '100', big: '12' }, head: 'local businesses kept our juniors playing this season', sub: 'Kits, travel and floodlight fund, all covered by our community.', note: 'Riverton Rovers FC, season 2026/27', brand: 'Riverton Rovers FC',
  }),

  // nature / health / education small top-ups
  st('st4f-nature-garden', 'f4Notebook', 'forest', 'playfair-lato', 'Spring garden jobs story', t('nature', 'gardening', 'spring jobs', 'checklist', 'topic:lifestyle'), {
    kicker: 'Spring list', head: 'Garden jobs for April', items: ['Sow peas and beans', 'Mulch the borders', 'Put up a bird box', 'Start a compost heap', 'Leave a wild corner', 'Fill a water dish'], sub: 'Little jobs, big wildlife wins.', brand: 'Willow Brook Garden', labels: { done: '2' },
  }, 'story'),
  ig('ig4f-health-walk', 'f4Cleanup', 'mint', 'jakarta-jakarta', 'Community health walk post', t('health', 'health walk', 'walking group', 'community', 'topic:fitness'), {
    kicker: 'Walk for health', head: 'Wednesday wellbeing walk', sub: 'A friendly 3 km loop at an easy pace, led by trained walk leaders.', items: ['Comfortable shoes', 'Water', 'A friend (optional)'], date: 'Every Wed, 10 AM', place: 'Elm Park café', phone: '+1 555 0146', brand: 'Riverton Health Walks', labels: { bring: 'What to bring' },
  }),
  fb('fb4f-edu-scholarship', 'f4Volunteer', 'royal', 'jakarta-jakarta', 'Scholarship applications post', t('education', 'scholarship', 'applications open', 'students', 'topic:nonprofit'), {
    kicker: 'Applications open', head: 'Scholarships for 2027', sub: 'Twenty awards for students starting college or an apprenticeship.', items: ['Tuition help', 'Laptop grant', 'Mentor match', 'Travel costs'], date: 'Deadline · 31 March', place: 'brightfutures.example/apply', cta: 'Apply now', labels: { art: 'cap' },
  }),
];
