/** W4-F certificates, invitations, tickets + screen formats (banners, covers, thumbnails, decks, podcasts, roll-ups,
 * infographics). English; every person, organisation and number is fictional. */
import type { Entry } from '../catalog.ts';
import { mk } from './w4f-def.ts';

const ce = mk('certificate'), inv = mk('invitation'), tk = mk('event-ticket'), bn = mk('banner'), fc = mk('facebook-cover'), yt = mk('youtube-thumbnail');
const pr = mk('presentation'), pc = mk('podcast-cover'), ru = mk('rollup-banner'), ig = mk('infographic');
const t = (topic: string, ...x: string[]) => [`topic:${topic}`, ...x];

export const W4F_CARDS: Entry[] = [
  ce('ce4f-sports', 'f4CertRibbon', 'midnight', 'cinzel-garamond', 'Sports achievement certificate', t('fitness', 'sports award', 'player of the season', 'club certificate'), {
    brand: 'Riverton Rovers FC', head: 'Player of the Season', name: 'Jordan Ellis', sub: 'For outstanding effort, teamwork and 14 goals in the Under-14 league.', date: '30 May 2027', labels: { sign1: 'S. Patel', cap1: 'Club Secretary', cap2: 'Date' }, icon: 'lucide:trophy',
  }),
  ce('ce4f-volunteer', 'f4CertRibbon', 'emerald', 'playfair-lato', 'Volunteer appreciation certificate', t('nonprofit', 'volunteer award', 'appreciation', 'thank you'), {
    brand: 'Riverton Food Bank', head: 'Certificate of Appreciation', kicker: 'With heartfelt thanks to', name: 'Amira Hassan', sub: 'For 120 hours of volunteering and helping 900 families this winter.', date: '20 January 2027', labels: { sign1: 'G. Mensah', cap1: 'Coordinator' }, icon: 'lucide:hand-heart',
  }),
  ce('ce4f-course', 'f4CertRibbon', 'ivory', 'cinzel-garamond', 'Course completion certificate', t('education', 'course completion', 'training', 'diploma'), {
    brand: 'Eastside Language Lab', head: 'Certificate of Completion', name: 'Priya Raman', sub: 'has successfully completed Spanish for Beginners (Level A1), 40 guided hours.', date: '12 December 2027', labels: { sign1: 'L. Moreno', cap1: 'Course Director' }, icon: 'lucide:graduation-cap',
  }),
  ce('ce4f-choir', 'f4CertRibbon', 'royal', 'cormorant-vibes', 'Music performance certificate', t('music', 'music award', 'performance', 'choir'), {
    brand: 'Allegro Music School', head: 'Outstanding Performance', name: 'Leo Fernandes', sub: 'For a beautiful piano solo at the Winter Showcase.', date: '15 December 2027', labels: { sign1: 'M. Vale', cap1: 'Head of Music' }, icon: 'tabler:music',
  }),
  ce('ce4f-reader', 'f4CertPlay', 'sunshine', 'fredoka-nunito', 'Super reader kids certificate', t('kids', 'reading award', 'kids certificate', 'library', 'topic:education'), {
    head: 'Super Reader Award', name: 'Ella Thompson', sub: 'for reading 25 books in the summer reading challenge!', date: '30 August 2027', labels: { sign1: 'Ms. Clarke', cap1: 'Librarian' },
  }),
  ce('ce4f-swim', 'f4CertPlay', 'sky', 'fredoka-nunito', 'Kids swimming badge certificate', t('kids', 'swimming certificate', 'swim badge', 'topic:fitness'), {
    head: 'Swimming Star', kicker: 'Well done', name: 'Noah Kim', sub: 'swam 25 metres all by himself!', date: '14 June 2027', labels: { sign1: 'Coach Ana', cap1: 'Swim teacher' },
  }),
  ce('ce4f-star-student', 'f4CertPlay', 'candy', 'fredoka-nunito', 'Star of the week certificate', t('kids', 'star of the week', 'classroom award', 'topic:education'), {
    head: 'Star of the Week', name: 'Maya Lopez', sub: 'for always helping others and trying her very best.', date: 'Week 12', labels: { sign1: 'Mr. Green', cap1: 'Class teacher', cap2: 'Week' },
  }),
  ce('ce4f-spelling', 'f4CertPlay', 'lavender', 'fredoka-nunito', 'Spelling bee winner certificate', t('education', 'spelling bee', 'winner', 'school award', 'topic:kids'), {
    head: 'Spelling Bee Champion', name: 'Arjun Patel', sub: 'for spelling “encyclopaedia” to win the Year 5 final!', date: '21 March 2027', labels: { sign1: 'Ms. Rivera', cap1: 'Head of English' },
  }),
  ce('ce4f-first-aid', 'f4CertModern', 'crimson', 'jakarta-jakarta', 'First aid training certificate', t('health', 'first aid', 'training certificate', 'cpr'), {
    brand: 'Lifesaver Training', labels: { year: '2027', org2: 'Community first aid programme', sign1: 'R. Adeyemi', cap1: 'Lead Trainer', cap2: 'Date of issue' }, kicker: 'Training certificate', head: 'Emergency First Aid', name: 'Hannah Clarke', sub: 'Completed a six-hour practical course including CPR and choking response.', date: '8 March 2027',
  }),
  ce('ce4f-hackathon', 'f4CertModern', 'midnight', 'grotesk-plex', 'Coding bootcamp certificate', t('education', 'coding bootcamp', 'tech course', 'topic:technology'), {
    brand: 'Codeyard School', labels: { year: '2027', org2: 'Web development bootcamp', sign1: 'T. Nakamura', cap1: 'Programme Lead' }, kicker: 'Certificate of completion', head: 'Full-Stack Web Development', name: 'Samuel Osei', sub: 'Twelve weeks, four projects and one very good final demo.', date: '28 November 2027',
  }),
  ce('ce4f-volunteer-hours', 'f4CertModern', 'forest', 'playfair-lato', 'Volunteer hours certificate', t('nature', 'volunteer', 'conservation', 'certificate', 'topic:nonprofit'), {
    brand: 'Willow Brook Rangers', labels: { year: '50 h', org2: 'Conservation volunteer programme', sign1: 'K. Byrne', cap1: 'Head Ranger' }, kicker: 'Volunteer recognition', head: 'Fifty Hours for Nature', name: 'Oliver Grant', sub: 'For planting, path repairs and wildlife surveys along Willow Brook.', date: '1 December 2027',
  }),
  ce('ce4f-gaming', 'f4CertModern', 'lime', 'grotesk-plex', 'Gaming tournament winner certificate', t('gaming', 'tournament winner', 'esports', 'champion'), {
    brand: 'Arena Cup', labels: { year: 'S4', org2: 'Community esports league', sign1: 'B. Kowal', cap1: 'Tournament Director' }, kicker: 'Champions', head: 'Arena Cup Winners', name: 'Team Night Owls', sub: 'Undefeated through eight rounds of the community league.', date: '7 December 2027',
  }),

  inv('in4f-iftar', 'f4InviteArch', 'emerald', 'cormorant-vibes', 'Community iftar invitation', t('religion', 'iftar invitation', 'ramadan', 'community dinner'), {
    kicker: 'You are warmly invited', head: 'Community Iftar', sub: 'Join neighbours of every faith to break the fast together.', date: 'Saturday 14 March', time: 'Sunset, about 6:10 PM', place: 'Riverton Central Mosque hall, 22 Unity Road', note: 'RSVP to iftar@rivertonmosque.example', labels: { art: 'mosque' },
  }),
  inv('in4f-diwali', 'f4InviteArch', 'puja', 'cormorant-vibes', 'Diwali dinner invitation', t('religion', 'diwali invitation', 'festival of lights', 'dinner'), {
    kicker: 'Festival of lights', head: 'Diwali Dinner', sub: 'An evening of lamps, music and a shared feast.', date: 'Saturday 8 November', time: '6:30 PM', place: 'Shanti Mandir community hall, Lakeview', note: 'Kindly reply by 1 November', labels: { art: 'lamp' },
  }),
  inv('in4f-harvest', 'f4InviteArch', 'terracotta', 'cormorant-vibes', 'Church harvest supper invitation', t('religion', 'harvest supper', 'church', 'community meal'), {
    kicker: 'Please join us for', head: 'Harvest Supper', sub: 'Soup, bread, apple crumble and a short thanksgiving.', date: 'Friday 3 October', time: '7 PM', place: 'St. Anne’s Church Hall, Elm Road', note: 'Tickets $10, children free', labels: { art: 'church' },
  }),
  inv('in4f-graduation', 'f4InviteArch', 'ivory', 'cinzel-garamond', 'Graduation dinner invitation', t('education', 'graduation dinner', 'celebration', 'class of', 'topic:celebration'), {
    kicker: 'Class of 2027', head: 'Graduation Dinner', sub: 'Celebrate the end of an amazing year with classmates and families.', date: 'Friday 27 June', time: '7 PM', place: 'The Grand Conservatory, Riverton', note: 'Smart dress · RSVP by 13 June', labels: { art: 'cap' },
  }),
  inv('in4f-gala', 'f4InviteDeco', 'midnight', 'cinzel-garamond', 'Charity gala invitation', t('nonprofit', 'charity gala', 'black tie', 'fundraising dinner', 'topic:elegant'), {
    kicker: 'The trustees request the pleasure of your company', head: 'The Starlight Gala', sub: 'Dinner, live music and an auction for Bright Futures Trust.', date: 'Saturday 31 January', time: '7 PM', place: 'The Grand Conservatory', note: 'Black tie · RSVP by 10 January',
  }),
  inv('in4f-music-awards', 'f4InviteDeco', 'royal', 'cinzel-garamond', 'Music awards night invitation', t('music', 'awards night', 'gala', 'ceremony', 'topic:elegant'), {
    kicker: 'You are invited to', head: 'Riverton Music Awards', sub: 'Celebrating the bands, singers and venues that made our year.', date: 'Thursday 12 February', time: '7:30 PM', place: 'The Harbour Room', note: 'Dress to impress · Reply by 1 February',
  }),
  inv('in4f-alumni', 'f4InviteDeco', 'forest', 'playfair-lato', 'Alumni reunion dinner invitation', t('education', 'alumni reunion', 'dinner', 'school reunion'), {
    kicker: 'Hillcrest Academy invites you to the', head: 'Alumni Reunion', sub: 'Twenty years on: dinner, speeches and old photographs.', date: 'Saturday 20 September', time: '6:30 PM', place: 'Hillcrest Great Hall', note: 'RSVP alumni@hillcrest.example',
  }),
  inv('in4f-sports-awards', 'f4InvitePlay', 'sky', 'fredoka-nunito', 'Kids sports awards invitation', t('fitness', 'awards night', 'kids sports', 'club party', 'topic:kids'), {
    kicker: 'Riverton Rovers juniors', head: 'End of Season Party!', sub: 'Medals, pizza and a parents vs kids penalty shoot-out.', date: 'Saturday 31 May', time: '4–7 PM', place: 'Riverside clubhouse', note: 'Let coach know by 24 May',
  }),
  inv('in4f-class-party', 'f4InvitePlay', 'candy', 'fredoka-nunito', 'Class end-of-term party invitation', t('kids', 'class party', 'end of term', 'school party', 'topic:education'), {
    kicker: 'Class 2B is having a', head: 'Last Day Party!', sub: 'Games, music and a picnic on the field. Bring a snack to share.', date: 'Friday 18 July', time: '1:30 PM', place: 'School field (hall if rainy)', note: 'Please tell Mrs. Okafor about allergies',
  }),
  inv('in4f-family-picnic', 'f4InvitePlay', 'mint', 'fredoka-nunito', 'Family picnic invitation', t('kids', 'family picnic', 'community', 'summer', 'topic:nature'), {
    kicker: 'Neighbours, you’re invited!', head: 'Big Family Picnic', sub: 'Bring a blanket and a dish to share. Games for all ages.', date: 'Sunday 13 July', time: '12–4 PM', place: 'Elm Park bandstand lawn', note: 'Rain date: Sunday 20 July',
  }),
  inv('in4f-game-night', 'f4InvitePlay', 'lime', 'grotesk-plex', 'Game night party invitation', t('gaming', 'game night', 'party', 'board games'), {
    kicker: 'Player two, you’re invited', head: 'Game Night!', sub: 'Board games, couch co-op and far too many snacks.', date: 'Saturday 15 Nov', time: '7 PM till late', place: 'Flat 4, 18 Canal Street', note: 'Bring your favourite game', labels: { face: 'russo' },
  }),

  tk('tk4f-concert', 'f4Ticket', 'midnight', 'bebas-inter', 'Concert ticket', t('music', 'concert ticket', 'gig', 'admission'), {
    kicker: 'Live in concert', head: 'The Low Tides', sub: 'Blue Hour tour', date: 'Fri 5 Dec', time: 'Doors 7 PM', place: 'The Harbour Room', price: '$22', labels: { seat: 'Standing', no: 'No. 004211', face: 'bebas', upper: '1', art: 'eq' },
  }),
  tk('tk4f-festival', 'f4Ticket', 'dusk', 'bebas-inter', 'Festival weekend pass ticket', t('music', 'festival pass', 'weekend ticket', 'wristband'), {
    kicker: 'Weekend pass', head: 'Sundown Fest', sub: '14–16 August', date: '14–16 Aug', time: 'Gates 11 AM', place: 'Lakeside Park', price: '$89', labels: { admit: 'Admit one adult', seat: 'Camping included', no: 'No. 018832', face: 'bebas', upper: '1', art: 'wave' },
  }),
  tk('tk4f-tournament', 'f4Ticket', 'lime', 'grotesk-plex', 'Esports finals ticket', t('gaming', 'esports ticket', 'tournament', 'finals'), {
    kicker: 'Grand final', head: 'Arena Cup', sub: 'Community esports league · Season 4', date: 'Sat 7 Dec', time: '2 PM', place: 'Riverton Tech Hub', price: '$8', labels: { seat: 'Row C · Seat 14', no: 'No. 000731', face: 'orbitron', art: 'gamepad' },
  }),
  tk('tk4f-gala', 'f4Ticket', 'ivory', 'cinzel-garamond', 'Charity gala dinner ticket', t('nonprofit', 'gala ticket', 'dinner ticket', 'topic:elegant'), {
    kicker: 'Bright Futures Trust', head: 'Starlight Gala', sub: 'Dinner · music · auction', date: 'Sat 31 Jan', time: '7 PM', place: 'Grand Conservatory', price: '$120', labels: { seat: 'Table 8', no: 'No. 000096', art: 'fan' },
  }),
  tk('tk4f-school-play', 'f4Ticket', 'sunshine', 'fredoka-nunito', 'School play ticket', t('education', 'school play', 'theatre ticket', 'topic:kids'), {
    kicker: 'Year 6 presents', head: 'The Wizard’s Cat', sub: 'A musical comedy', date: 'Thu 10 July', time: '6 PM', place: 'School hall', price: '$4', labels: { seat: 'Row F · Seat 9', no: 'No. 000152', art: 'icon:lucide:drama' },
  }),
  tk('tk4f-match', 'f4Ticket', 'forest', 'anton-roboto', 'Football match ticket', t('fitness', 'match ticket', 'football', 'stadium'), {
    kicker: 'League round 12', head: 'Rovers v United', sub: 'Riverton Rovers vs Northgate United', date: 'Sat 9 Nov', time: 'KO 3 PM', place: 'Riverside Ground', price: '$10', labels: { seat: 'East Stand · Block B', no: 'No. 007714', face: 'anton', art: 'football' },
  }),
  tk('tk4f-film', 'f4Ticket', 'crimson', 'alfa-worksans', 'Retro film club ticket', t('retro', 'film ticket', 'cinema', 'movie night'), {
    kicker: 'Depot Film Club', head: 'Double Bill Night', sub: 'Two classics + interval popcorn', date: 'Sun 12 Jan', time: '6 PM', place: 'Old Tram Depot', price: '$8', labels: { seat: 'Free seating', no: 'No. 000388', face: 'shrikhand', art: 'sunset' },
  }),
  tk('tk4f-museum', 'f4Ticket', 'paper', 'dmserif-dmsans', 'Science museum entry ticket', t('education', 'museum ticket', 'science museum', 'family day', 'topic:science'), {
    kicker: 'Day entry', head: 'Discovery Museum', sub: 'Planets, fossils and the robot lab', date: 'Valid any day', time: '10 AM – 5 PM', place: 'Riverton Discovery Museum', price: '$12', labels: { admit: 'Admit one', seat: 'Family zone included', no: 'No. 044120', art: 'icon:lucide:telescope' },
  }),
];

export const W4F_SCREENS: Entry[] = [
  bn('bn4f-clinic', 'f4Banner', 'ocean', 'jakarta-jakarta', 'Clinic booking web banner', t('health', 'clinic', 'online booking', 'website banner'), {
    kicker: 'Riverside Family Clinic', head: 'Book a same-day appointment online', sub: 'Six days a week, walk-ins welcome.', cta: 'Book now', labels: { art: 'plus' },
  }),
  bn('bn4f-school', 'f4Banner', 'ivory', 'playfair-lato', 'School admissions web banner', t('education', 'admissions', 'school website', 'enrolment'), {
    kicker: 'Admissions 2027', head: 'Visit Hillcrest Academy', sub: 'Open mornings every Tuesday this term.', cta: 'Book a tour', labels: { art: 'cap' },
  }),
  bn('bn4f-festival', 'f4Banner', 'dusk', 'bebas-inter', 'Festival tickets web banner', t('music', 'festival', 'tickets', 'website banner'), {
    kicker: '14–16 August · Lakeside Park', head: 'Sundown Fest tickets on sale', sub: 'Weekend passes from $89.', cta: 'Get tickets', labels: { art: 'eq', face: 'bebas' },
  }),
  bn('bn4f-donate', 'f4Banner', 'emerald', 'montserrat-opensans', 'Donate web banner', t('nonprofit', 'donate', 'appeal', 'website banner'), {
    kicker: 'Winter appeal', head: 'Help fill 2,000 food parcels', sub: 'Every $25 feeds a family for a week.', cta: 'Donate', labels: { art: 'hands' },
  }),
  bn('bn4f-eco', 'f4Banner', 'mint', 'playfair-lato', 'Eco pledge web banner', t('nature', 'eco pledge', 'sustainability', 'website banner'), {
    kicker: 'Earth day', head: 'Make one green pledge this week', sub: 'Small changes, shared planet.', cta: 'Take the pledge', labels: { art: 'globe' },
  }, 'fb-cover'),
  bn('bn4f-gaming', 'f4Banner', 'lime', 'grotesk-plex', 'Gaming tournament web banner', t('gaming', 'tournament', 'sign up', 'esports'), {
    kicker: 'Arena Cup · Season 5', head: 'Team sign-ups are open', sub: 'Eight teams, one trophy, $500 prize pool.', cta: 'Sign up', labels: { art: 'gamepad', face: 'russo' },
  }),
  fc('fc4f-church', 'f4Banner', 'blush', 'playfair-lato', 'Church Facebook cover', t('religion', 'church', 'facebook cover', 'welcome'), {
    kicker: 'St. Anne’s Church', head: 'All are welcome here', sub: 'Sunday services 9:30 AM & 6 PM', labels: { art: 'church' },
  }),
  fc('fc4f-mosque', 'f4Banner', 'emerald', 'playfair-lato', 'Mosque community Facebook cover', t('religion', 'mosque', 'community', 'facebook cover'), {
    kicker: 'Riverton Central Mosque', head: 'A home for the whole community', sub: 'Open daily · visitors always welcome', labels: { art: 'mosque' },
  }),
  fc('fc4f-band', 'f4Banner', 'midnight', 'bebas-inter', 'Band Facebook event cover', t('music', 'band', 'tour', 'facebook event'), {
    kicker: 'Blue Hour tour', head: 'The Low Tides live', sub: 'Fri 5 Dec · The Harbour Room', labels: { art: 'vinyl', face: 'bebas' },
  }, 'fb-event'),
  fc('fc4f-club', 'f4Banner', 'crimson', 'oswald-sourcesans', 'Football club Facebook cover', t('fitness', 'football club', 'sports club', 'facebook cover'), {
    kicker: 'Riverton Rovers FC', head: 'Up the Rovers!', sub: 'Juniors, seniors and walking football', labels: { art: 'football' },
  }),
  fc('fc4f-garden', 'f4Banner', 'forest', 'playfair-lato', 'Community garden Facebook cover', t('nature', 'community garden', 'allotment', 'facebook cover'), {
    kicker: 'Willow Brook Garden', head: 'Grow, share, belong', sub: 'Volunteer sessions every Saturday', labels: { art: 'tree' },
  }),
  fc('fc4f-nursery', 'f4Banner', 'candy', 'fredoka-nunito', 'Nursery Facebook cover', t('kids', 'nursery', 'daycare', 'facebook cover'), {
    kicker: 'Little Acorns Nursery', head: 'Where little ones grow', sub: 'Ages 6 months – 5 years', labels: { art: 'abc' },
  }),
  yt('yt4f-speedrun', 'f4Thumb', 'lime', 'anton-roboto', 'Speedrun gaming thumbnail', t('gaming', 'speedrun', 'youtube gaming', 'challenge'), {
    kicker: 'New record?', head: 'Speedrun / in 12 minutes', labels: { art: 'gamepad' },
  }),
  yt('yt4f-setup', 'f4Thumb', 'midnight', 'anton-roboto', 'Gaming setup tour thumbnail', t('gaming', 'setup tour', 'desk setup', 'pc gaming'), {
    kicker: 'Setup tour', head: 'My budget / gaming desk', labels: { art: 'icon:lucide:monitor', side: 'left' },
  }),
  yt('yt4f-cosy', 'f4Thumb', 'candy', 'fredoka-nunito', 'Cosy game stream thumbnail', t('gaming', 'cosy games', 'let’s play', 'stream'), {
    kicker: 'Episode 12', head: 'Cosy farm / day 100', labels: { art: 'icon:lucide:sprout', face: 'chewy' },
  }),
  yt('yt4f-guitar', 'f4Thumb', 'terracotta', 'anton-roboto', 'Guitar lesson thumbnail', t('music', 'guitar lesson', 'tutorial', 'beginner', 'topic:education'), {
    kicker: 'Beginner lesson', head: '3 chords / 10 songs', labels: { art: 'icon:lucide:guitar', side: 'left' },
  }),
  yt('yt4f-vlog-fest', 'f4Thumb', 'dusk', 'bebas-inter', 'Festival vlog thumbnail', t('music', 'festival vlog', 'vlog', 'summer'), {
    kicker: 'Vlog', head: 'Our first / festival!', labels: { art: 'eq', face: 'bebas' },
  }),
  yt('yt4f-study', 'f4Thumb', 'sky', 'anton-roboto', 'Study with me thumbnail', t('education', 'study with me', 'study tips', 'students'), {
    kicker: '2 hours', head: 'Study / with me', labels: { art: 'book', side: 'left' },
  }),
  yt('yt4f-workout', 'f4Thumb', 'crimson', 'anton-roboto', 'Home workout thumbnail', t('fitness', 'home workout', 'no equipment', 'exercise'), {
    kicker: 'No equipment', head: '15 min / full body', labels: { art: 'icon:lucide:dumbbell' },
  }),
  yt('yt4f-eco-swaps', 'f4Thumb', 'mint', 'anton-roboto', 'Eco swaps video thumbnail', t('nature', 'eco swaps', 'zero waste', 'sustainable living'), {
    kicker: 'Easy wins', head: '10 eco swaps / that stuck', labels: { art: 'leaf', side: 'left' },
  }),
  yt('yt4f-vs-match', 'f4Versus', 'crimson', 'anton-roboto', 'Match preview versus thumbnail', t('fitness', 'match preview', 'versus', 'football'), {
    kicker: 'Match preview', sub: 'Round 12 · Saturday 3 PM', labels: { left: 'Rovers', right: 'United' },
  }),
  yt('yt4f-vs-game', 'f4Versus', 'royal', 'anton-roboto', 'Team battle versus thumbnail', t('gaming', 'versus', 'team battle', 'esports'), {
    kicker: 'Grand final', sub: 'Arena Cup · Season 4', labels: { left: 'Night Owls', right: 'Byte Club', face: 'russo' },
  }),
  yt('yt4f-vs-quiz', 'f4Versus', 'sunshine', 'fredoka-nunito', 'Kids vs parents quiz thumbnail', t('kids', 'family quiz', 'kids vs parents', 'challenge'), {
    kicker: 'Family challenge', sub: 'Who knows more?', labels: { left: 'Kids', right: 'Parents', face: 'chewy' },
  }),
  pr('pr4f-lesson', 'f4Deck', 'sky', 'fredoka-nunito', 'Water cycle lesson presentation', t('education', 'lesson plan', 'science lesson', 'classroom', 'topic:science'), {
    kicker: 'Year 4 science', brand: 'Maple Grove Primary', labels: { art: 'icon:lucide:cloud-rain', art4: 'icon:lucide:sun' },
    slides: [
      { kind: 'title', head: 'The Water Cycle', sub: 'Where does rain come from, and where does it go?' },
      { kind: 'agenda', head: 'Today we will', items: ['Recap what we know', 'Learn the four stages', 'Try a mini experiment', 'Quiz time'] },
      { kind: 'bullets', head: 'Four stages', sub: 'Water is always on the move', items: ['Evaporation|The sun turns water into vapour', 'Condensation|Vapour cools into clouds', 'Precipitation|Rain, hail, sleet or snow', 'Collection|Rivers, lakes and seas'] },
      { kind: 'split', head: 'Mini experiment', sub: 'A cycle in a bag', items: ['Add water to a zip bag|Colour it blue', 'Tape it to a sunny window|Draw clouds above', 'Watch for drops|Check after lunch'] },
      { kind: 'stats', head: 'Water facts', stats: [{ v: '71%', l: 'of Earth’s surface is covered by water' }, { v: '3%', l: 'of Earth’s water is fresh water' }, { v: '9 days', l: 'about how long water stays in the air' }] },
      { kind: 'end', head: 'Quiz time!', sub: 'Grab a mini whiteboard', items: ['Year 4 · Ms. Rivera'] },
    ],
  }),
  pr('pr4f-charity-report', 'f4Deck', 'emerald', 'playfair-lato', 'Charity impact report presentation', t('nonprofit', 'impact report', 'annual review', 'trustees'), {
    kicker: 'Annual review 2027', brand: 'Bright Futures Trust', labels: { art: 'hands', art4: 'meter' },
    slides: [
      { kind: 'title', head: 'A Year of Brighter Futures', sub: 'Impact report for donors, volunteers and partners' },
      { kind: 'stats', head: 'This year in numbers', stats: [{ v: '312', l: 'young people mentored' }, { v: '88p', l: 'of every dollar spent on programmes' }, { v: '140', l: 'volunteers' }, { v: '6', l: 'partner schools' }] },
      { kind: 'bullets', head: 'What we did', items: ['Mentoring|Weekly one-to-one sessions', 'Skills workshops|CVs, interviews, money basics', 'Summer projects|Arts, sport and outdoor days', 'Family support|Advice and referrals'] },
      { kind: 'split', head: 'Next year', sub: 'Our three priorities', items: ['Reach 400 young people|Two new schools', 'Train 60 new mentors|Spring and autumn intakes', 'Open a drop-in space|Evenings and weekends'] },
      { kind: 'quote', head: 'My mentor helped me believe I could actually do this.', sub: 'Programme participant, age 16' },
      { kind: 'end', head: 'Thank you', sub: 'None of this happens without you', items: ['brightfutures.example', 'hello@brightfutures.example'] },
    ],
  }),
  pr('pr4f-clinic', 'f4Deck', 'ocean', 'jakarta-jakarta', 'Clinic services presentation', t('health', 'clinic', 'patient information', 'services'), {
    kicker: 'Patient information', brand: 'Riverside Family Clinic', labels: { art: 'plus', art4: 'icon:lucide:calendar-check' },
    slides: [
      { kind: 'title', head: 'Welcome to Riverside Family Clinic', sub: 'How to get the most from your local practice' },
      { kind: 'agenda', head: 'Contents', items: ['Our team', 'Booking appointments', 'Services', 'Out-of-hours help'] },
      { kind: 'bullets', head: 'Our services', items: ['General check-ups|For every age', 'Child health|Development reviews', 'Vaccinations|By appointment', 'Long-term care reviews|Yearly check-ins', 'Online visits|Video appointments', 'Pharmacy link|Prescriptions sent direct'] },
      { kind: 'split', head: 'Booking is easy', items: ['Online|riversideclinic.example', 'Phone|+1 555 0140 from 8 AM', 'In person|Reception, Mon–Sat'] },
      { kind: 'end', head: 'We are here to help', sub: '40 River Walk, Riverton', items: ['+1 555 0140', 'riversideclinic.example'] },
    ],
  }),
  pr('pr4f-festival-sponsor', 'f4Deck', 'dusk', 'bebas-inter', 'Festival sponsorship presentation', t('music', 'sponsorship deck', 'festival', 'partners', 'topic:business'), {
    kicker: 'Partnership deck', brand: 'Sundown Fest', labels: { art: 'eq', art4: 'icon:lucide:megaphone', face: 'bebas' },
    slides: [
      { kind: 'title', head: 'Partner with Sundown Fest', sub: 'Three days, 30 artists, 18,000 music fans' },
      { kind: 'stats', head: 'Our audience', stats: [{ v: '18k', l: 'attendees per year' }, { v: '64%', l: 'aged 18–34' }, { v: '42k', l: 'newsletter subscribers' }] },
      { kind: 'bullets', head: 'Sponsorship packages', items: ['Headline partner|Main stage naming and branding', 'Stage partner|Second stage and artist area', 'Community partner|Family zone and recycling crew', 'Bar partner|Exclusive drinks presence'] },
      { kind: 'split', head: 'Why it works', items: ['Real-world moments|Sampling and pop-ups', 'Year-round content|Video and social series', 'Local impact|Ticket fund for young people'] },
      { kind: 'end', head: 'Let’s talk', sub: 'partners@sundownfest.example', items: ['sundownfest.example'] },
    ],
  }),
  pr('pr4f-club', 'f4Deck', 'crimson', 'oswald-sourcesans', 'Sports club season review presentation', t('fitness', 'season review', 'club meeting', 'sports club'), {
    kicker: 'Club meeting', brand: 'Riverton Rovers FC', labels: { art: 'football', art4: 'trophy', face: 'teko' },
    slides: [
      { kind: 'title', head: 'Season Review 2026/27', sub: 'Results, highlights and plans for next season' },
      { kind: 'stats', head: 'The numbers', stats: [{ v: '19', l: 'wins' }, { v: '58', l: 'goals scored' }, { v: '3rd', l: 'league position' }, { v: '210', l: 'junior members' }] },
      { kind: 'bullets', head: 'Highlights', items: ['Cup semi-final|Best run in ten years', 'New girls’ squads|Under-10s and Under-12s', 'Clubhouse refit|Thanks to our volunteers', 'Coaching badges|Eight new qualified coaches'] },
      { kind: 'split', head: 'Next season', items: ['Floodlights fund|Target $40,000', 'Walking football|Wednesdays from September', 'Summer camp|Two weeks in August'] },
      { kind: 'end', head: 'Up the Rovers!', sub: 'Thank you players, parents and volunteers', items: ['rivertonrovers.example'] },
    ],
  }),
  pr('pr4f-eco', 'f4Deck', 'forest', 'playfair-lato', 'Green school plan presentation', t('nature', 'eco schools', 'sustainability plan', 'school council', 'topic:education'), {
    kicker: 'Eco council', brand: 'Hillcrest Academy', labels: { art: 'globe', art4: 'tree' },
    slides: [
      { kind: 'title', head: 'Our Green School Plan', sub: 'Eco council proposals for this year' },
      { kind: 'agenda', head: 'Our plan', items: ['Energy', 'Waste', 'Travel to school', 'Nature on site'] },
      { kind: 'bullets', head: 'Ideas', items: ['Switch-off monitors|Each class, every day', 'Refill stations|Fewer plastic bottles', 'Walk-to-school week|Every term', 'Wildflower strip|Along the field edge'] },
      { kind: 'split', head: 'How you can help', items: ['Join eco council|Fridays at lunch', 'Bring a bottle|Refill all day', 'Share ideas|Suggestion box in reception'] },
      { kind: 'end', head: 'Small changes, big difference', sub: 'Thank you for listening', items: ['Hillcrest eco council'] },
    ],
  }),
  pr('pr4f-gaming-league', 'f4Deck', 'midnight', 'grotesk-plex', 'Esports league kickoff presentation', t('gaming', 'esports league', 'tournament rules', 'kickoff'), {
    kicker: 'Season 5 kickoff', brand: 'Arena Cup', labels: { art: 'gamepad', art4: 'trophy', face: 'orbitron' },
    slides: [
      { kind: 'title', head: 'Arena Cup Season 5', sub: 'Format, schedule and rules for teams' },
      { kind: 'agenda', head: 'Agenda', items: ['Format', 'Schedule', 'Rules and fair play', 'Prizes'] },
      { kind: 'bullets', head: 'Format', items: ['Group stage|Two groups of four', 'Best of three|All group matches', 'Playoffs|Top two from each group', 'Grand final|Live on stage, best of five'] },
      { kind: 'stats', head: 'Prize pool', stats: [{ v: '$500', l: 'champions' }, { v: '$200', l: 'runners-up' }, { v: '$100', l: 'fair play award' }] },
      { kind: 'end', head: 'Good luck, have fun', sub: 'Questions? Find us on the community server', items: ['arenacup.example'] },
    ],
  }),
  pr('pr4f-faith', 'f4Deck', 'ivory', 'cinzel-garamond', 'Interfaith forum presentation', t('religion', 'interfaith forum', 'community meeting', 'neighbours'), {
    kicker: 'Community meeting', brand: 'Riverton Faith Forum', labels: { art: 'faiths', art4: 'lamp' },
    slides: [
      { kind: 'title', head: 'Riverton Faith Forum', sub: 'Neighbours working together for the whole town' },
      { kind: 'agenda', head: 'This evening', items: ['Welcome and introductions', 'What we did this year', 'Plans for the peace walk', 'Open discussion'] },
      { kind: 'bullets', head: 'This year together', items: ['Winter night shelter|Hosted by five venues', 'Shared food drive|2,000 parcels', 'Youth dialogue days|Three schools took part', 'Open-door days|Visit each other’s spaces'] },
      { kind: 'quote', head: 'We don’t have to agree on everything to look after each other.', sub: 'Forum member' },
      { kind: 'end', head: 'Thank you for coming', sub: 'Next meeting: first Monday of the month', items: ['faithforum.example'] },
    ],
  }),
  pc('pc4f-wellness', 'f4Podcast', 'mint', 'jakarta-jakarta', 'Wellness podcast cover', t('health', 'wellness podcast', 'self care', 'mindfulness'), {
    kicker: 'A podcast about', head: 'Slow Mornings', sub: 'Gentle habits for calmer days', name: 'with Dr. Lena Park & Sam Ade', labels: { art: 'icon:lucide:sun', ep: 'Weekly' },
  }),
  pc('pc4f-teachers', 'f4Podcast', 'sky', 'fredoka-nunito', 'Education podcast cover', t('education', 'teacher podcast', 'classroom stories', 'teaching'), {
    kicker: 'The staffroom', head: 'Chalk Talk', sub: 'Honest conversations about teaching', name: 'Hosted by Ms. Rivera & Mr. Okafor', labels: { art: 'book', ep: 'New every Monday' },
  }),
  pc('pc4f-gaming', 'f4Podcast', 'lime', 'grotesk-plex', 'Gaming podcast cover', t('gaming', 'gaming podcast', 'game reviews', 'indie games'), {
    kicker: 'Indie games, every week', head: 'Save Point', sub: 'Reviews, news and hidden gems', name: 'with Nova & Pixel', labels: { art: 'gamepad', ep: 'EP 58', face: 'russo' },
  }),
  pc('pc4f-music', 'f4Podcast', 'dusk', 'bebas-inter', 'Music interview podcast cover', t('music', 'music podcast', 'artist interviews', 'behind the songs'), {
    kicker: 'Behind the songs', head: 'B-Side Stories', sub: 'Artists on the tracks that made them', name: 'Hosted by Mira Vale', labels: { art: 'mic', ep: 'Season 3', face: 'bebas' },
  }),
  pc('pc4f-nature', 'f4Podcast', 'forest', 'playfair-lato', 'Nature podcast cover', t('nature', 'nature podcast', 'wildlife', 'outdoors'), {
    kicker: 'Field notes', head: 'Wild Neighbours', sub: 'The wildlife living right next door', name: 'with ranger Kit Byrne', labels: { art: 'tree', ep: 'Fortnightly' },
  }),
  pc('pc4f-faith', 'f4Podcast', 'royal', 'cinzel-garamond', 'Faith and community podcast cover', t('religion', 'faith podcast', 'interfaith', 'conversations'), {
    kicker: 'Conversations across faiths', head: 'Common Ground', sub: 'Big questions, kind conversations', name: 'Riverton Faith Forum', labels: { art: 'faiths', ep: 'Monthly' },
  }),
  ru('ru4f-clinic', 'f4Rollup', 'ocean', 'jakarta-jakarta', 'Clinic roll-up banner', t('health', 'clinic', 'reception banner', 'services'), {
    brand: 'Riverside Family Clinic', kicker: 'Welcome', head: 'Care for the whole family', sub: 'Same-day appointments, six days a week', items: ['General check-ups', 'Child health', 'Vaccinations', 'Online visits'], icons: ['lucide:stethoscope', 'lucide:baby', 'lucide:syringe', 'lucide:video'], cta: 'Ask at reception', web: 'riversideclinic.example', phone: '+1 555 0140', place: '40 River Walk, Riverton', labels: { art: 'plus' },
  }),
  ru('ru4f-school', 'f4Rollup', 'ivory', 'playfair-lato', 'School open day roll-up banner', t('education', 'school banner', 'open day', 'admissions'), {
    brand: 'Hillcrest Academy', kicker: 'Open day', head: 'Where curious minds grow', sub: 'Ages 11–18 · Riverton', items: ['Small class sizes', 'Science & arts centre', 'Sport every day', 'Clubs after school'], icons: ['lucide:users', 'lucide:flask-conical', 'lucide:volleyball', 'lucide:palette'], cta: 'Book a tour', web: 'hillcrest.example', phone: '+1 555 0110', place: '1 Hill Road, Riverton', labels: { art: 'cap' },
  }),
  ru('ru4f-charity', 'f4Rollup', 'emerald', 'montserrat-opensans', 'Charity stand roll-up banner', t('nonprofit', 'charity stand', 'event banner', 'volunteer'), {
    brand: 'Bright Futures Trust', kicker: 'Get involved', head: 'Mentoring changes lives', sub: 'Give one hour a week to a young person', items: ['Become a mentor', 'Fundraise for us', 'Donate monthly', 'Partner as a business'], icons: ['lucide:handshake', 'lucide:footprints', 'lucide:heart', 'lucide:briefcase'], cta: 'Talk to us today', web: 'brightfutures.example', place: '8 Station Road, Riverton', labels: { art: 'hands' },
  }),
  ru('ru4f-eco', 'f4Rollup', 'mint', 'playfair-lato', 'Eco fair roll-up banner', t('nature', 'eco fair', 'sustainability', 'event banner'), {
    brand: 'Green Street Collective', kicker: 'Eco fair', head: 'Live lighter, together', sub: 'Repair café · swap shop · compost clinic', items: ['Repair café', 'Clothes swap', 'Compost clinic', 'Bike check'], icons: ['lucide:wrench', 'lucide:shirt', 'lucide:sprout', 'lucide:bike'], cta: 'Join the collective', web: 'greenstreet.example', labels: { art: 'globe' },
  }),
  ru('ru4f-music-school', 'f4Rollup', 'dusk', 'poppins-dmsans', 'Music school roll-up banner', t('music', 'music school', 'lessons', 'event banner', 'topic:education'), {
    brand: 'Allegro Music School', kicker: 'All ages · all levels', head: 'Find your sound', sub: 'Piano, guitar, voice, drums and violin', items: ['Trial lesson $10', 'Kids band club', 'Exam preparation', 'Evening adult classes'], icons: ['lucide:piano', 'lucide:users', 'lucide:award', 'lucide:moon'], cta: 'Book a trial', web: 'allegro.example', phone: '+1 555 0177', labels: { art: 'notes' },
  }),
  ru('ru4f-gaming', 'f4Rollup', 'midnight', 'grotesk-plex', 'Gaming expo roll-up banner', t('gaming', 'gaming expo', 'event banner', 'esports'), {
    brand: 'Level Up Expo', kicker: '18–19 January', head: 'Play, compete, create', sub: 'Riverton Tech Hub', items: ['Indie game showcase', 'Arena Cup finals', 'Retro arcade', 'Creator talks'], icons: ['lucide:gamepad-2', 'lucide:trophy', 'lucide:joystick', 'lucide:mic'], cta: 'Get a day pass', web: 'levelupexpo.example', labels: { art: 'gamepad', face: 'orbitron' },
  }),
  ig('if4f-handwashing', 'f4Infographic', 'ocean', 'jakarta-jakarta', 'Handwashing steps infographic', t('health', 'handwashing', 'hygiene', 'how to', 'topic:kids'), {
    kicker: 'Clean hands', head: 'Wash your hands in 6 steps', sub: 'About 20 seconds, or two rounds of “Happy Birthday”.', items: ['Wet|Use clean running water', 'Soap|Enough to cover both hands', 'Rub palms|Then the backs of your hands', 'Between fingers|Interlace and rub', 'Thumbs & nails|Don’t forget these', 'Rinse & dry|Use a clean towel'], stats: [{ v: '20 s', l: 'minimum scrub time' }, { v: '6', l: 'simple steps' }], brand: 'Riverside Family Clinic', labels: { art: 'icon:lucide:hand' },
  }),
  ig('if4f-study', 'f4Infographic', 'lavender', 'jakarta-jakarta', 'How to revise infographic', t('education', 'revision', 'study tips', 'exams', 'how to'), {
    kicker: 'Exam season guide', head: 'How to revise without the stress', items: ['Make a timetable|Little and often', 'Active recall|Test yourself, don’t just reread', 'Space it out|Revisit topics after a few days', 'Practice papers|Under timed conditions', 'Sleep well|Memory needs rest', 'Ask for help|Teachers love questions'], stats: [{ v: '25 min', l: 'focus blocks' }, { v: '5 min', l: 'breaks' }, { v: '8 h', l: 'sleep' }], brand: 'Brightpath Tutors', labels: { art: 'book' },
  }),
  ig('if4f-recycling', 'f4Infographic', 'forest', 'jakarta-jakarta', 'Recycling journey infographic', t('nature', 'recycling', 'how it works', 'waste'), {
    kicker: 'Behind the bin', head: 'The journey of a can', items: ['Your bin|Rinsed and sorted', 'Collection|Picked up every two weeks', 'Sorting plant|Magnets pull out steel', 'Melting|Cans become metal sheets', 'New cans|Back on the shelf'], stats: [{ v: '60 days', l: 'back on the shelf' }, { v: '∞', l: 'times metal can be recycled' }], brand: 'Green Street Collective', labels: { art: 'icon:lucide:recycle' },
  }),
  ig('if4f-volunteer', 'f4Infographic', 'emerald', 'montserrat-opensans', 'How to become a volunteer infographic', t('nonprofit', 'volunteering', 'how to', 'get involved'), {
    kicker: 'Get involved', head: 'From sign-up to first shift', items: ['Sign up online|Five-minute form', 'Welcome call|Find the right role', 'Induction|Two-hour evening session', 'Shadow a shift|Learn with a buddy', 'Your first shift|We’ll be right there'], stats: [{ v: '2 h', l: 'a week is enough' }, { v: '140', l: 'volunteers this year' }], brand: 'Riverton Food Bank', labels: { art: 'hands' },
  }),
  ig('if4f-sleep', 'f4Infographic', 'royal', 'jakarta-jakarta', 'Better sleep routine infographic', t('health', 'sleep routine', 'wellness', 'bedtime'), {
    kicker: 'Wind down', head: 'An evening routine for better sleep', sub: 'General wellness tips, not medical advice.', items: ['2 hours before|Last big meal', '1 hour before|Screens off, lights low', '30 minutes before|Warm shower, read a book', 'Lights out|Same time every night', 'Morning|Daylight within an hour of waking'], brand: 'Quiet Hours', labels: { art: 'icon:lucide:moon' },
  }),
  ig('if4f-tournament', 'f4Infographic', 'lime', 'grotesk-plex', 'Tournament guide infographic', t('gaming', 'tournament guide', 'esports', 'how it works'), {
    kicker: 'Arena Cup · Season 5', head: 'How the tournament works', items: ['Register|Team of five by 1 Jan', 'Groups|Two groups of four', 'Best of three|Every group match', 'Playoffs|Top two advance', 'Grand final|Live on stage'], stats: [{ v: '8', l: 'teams' }, { v: '$800', l: 'prize pool' }, { v: '3', l: 'weekends' }], brand: 'Arena Cup', labels: { art: 'gamepad', face: 'orbitron' },
  }),
  ig('if4f-practice', 'f4Infographic', 'dusk', 'poppins-dmsans', 'Music practice routine infographic', t('music', 'practice routine', 'musicians', 'how to'), {
    kicker: '30-minute routine', head: 'Practise like a pro', items: ['Warm-up|5 min scales or long notes', 'Technique|5 min on one tricky skill', 'New piece|10 min, slow and steady', 'Review|5 min on an old favourite', 'Play for fun|5 min, no rules'], stats: [{ v: '30 min', l: 'a day' }, { v: '5', l: 'focused blocks' }], brand: 'Allegro Music School', labels: { art: 'notes' },
  }),
  ig('if4f-fitness-club', 'f4Infographic', 'crimson', 'oswald-sourcesans', 'Couch to 5K plan infographic', t('fitness', 'couch to 5k', 'running plan', 'beginners'), {
    kicker: 'Harbour Run Club', head: 'Couch to 5K in 8 weeks', items: ['Weeks 1–2|Run 1 min, walk 2 min', 'Weeks 3–4|Run 3 min, walk 2 min', 'Weeks 5–6|Run 8 min, walk 2 min', 'Week 7|Run 20 minutes', 'Week 8|Your first 5K!'], stats: [{ v: '3x', l: 'runs a week' }, { v: '8', l: 'weeks' }, { v: '5K', l: 'finish line' }], brand: 'Harbour Run Club', labels: { art: 'icon:lucide:footprints' },
  }),
];
