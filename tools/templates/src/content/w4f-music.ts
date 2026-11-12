/** W4-F music & events + gaming social templates (English). Artists, teams, venues and channels are fictional; no game IP. */
import type { Entry } from '../catalog.ts';
import { mk } from './w4f-def.ts';

const ig = mk('instagram-post'), fb = mk('facebook-post'), st = mk('story'), pin = mk('pinterest-pin'), xp = mk('x-post'), li = mk('linkedin-post');
const MU = (...t: string[]) => ['topic:music', 'music', 'event', ...t];
const GA = (...t: string[]) => ['topic:gaming', 'gaming', 'gamer', ...t];

export const W4F_MUSIC_SOCIAL: Entry[] = [
  ig('ig4f-fest-lineup', 'f4Lineup', 'dusk', 'bebas-inter', 'Summer festival lineup post', MU('festival', 'lineup', 'summer festival', 'live music'), {
    date: '14–16 August · Lakeside Park', head: 'Sundown Fest', items: ['The Paper Lanterns', 'Mira Vale', 'Northbound Choir', 'Sola & the Tides', 'Kid Arcadia', 'Velvet Static', 'Juniper Road', 'Ola Mendes'], note: 'More acts to be announced', place: 'Lakeside Park, Riverton', cta: 'Get tickets', labels: { face: 'bebas' },
  }, 'ig-portrait'),
  st('st4f-fest-lineup', 'f4Lineup', 'crimson', 'anton-roboto', 'Music festival lineup story', MU('festival', 'lineup', 'story', 'concert'), {
    date: '3 days · 30 artists', head: 'Harbour Lights', sub: 'A weekend of music by the water', items: ['Glass Harbour', 'Tomi Reyes', 'The Low Tides', 'Wren & Wolf', 'Basil Moon', 'Analogue Hearts', 'Frankie Oyelaran', 'Little Comets Club'], place: 'Pier 9, Port Ellery', cta: 'Tickets on sale', labels: { face: 'anton' },
  }, 'story'),
  ig('ig4f-vinyl-night', 'f4Record', 'paper', 'alfa-worksans', 'Vinyl DJ night post', MU('dj night', 'vinyl', 'record', 'club night'), {
    kicker: 'All vinyl, all night', head: 'Crate Diggers', items: ['DJ Marlo', 'Sunny Okafor', 'Bea Kowal'], date: 'Fri 22 Nov', time: '9 PM – 2 AM', place: 'The Basement, 40 Mill Lane', labels: { face: 'alfa' },
  }),
  fb('fb4f-neon-dj', 'f4Neon', 'lime', 'grotesk-plex', 'Neon DJ night post', MU('dj night', 'club', 'neon', 'party', 'dance', 'topic:bold'), {
    kicker: 'Saturday sessions', head: 'Night Shift', sub: 'House, disco and late-night grooves', date: 'Sat 30 Nov', time: '10 PM till late', place: 'Studio 54B, Canal Street', cta: 'Guest list', labels: { face: 'monoton' },
  }),
  st('st4f-neon-club', 'f4Neon', 'dusk', 'grotesk-plex', 'Club night neon story', MU('club night', 'dj', 'neon', 'story', 'nightlife'), {
    kicker: 'Two rooms · four DJs', head: 'Afterglow', sub: 'Disco in room one, techno in room two', date: 'Fri 13 Dec', time: '11 PM – 4 AM', place: 'The Foundry', cta: 'Tickets $15', labels: { face: 'audiowide' },
  }, 'story'),
  ig('ig4f-open-mic', 'f4Card', 'royal', 'poppins-dmsans', 'Open mic night post', MU('open mic', 'acoustic', 'cafe', 'singers'), {
    kicker: 'Every Thursday', head: 'Open mic night', sub: 'Singers, poets and storytellers welcome. Sign-up from 7 PM.',
    items: ['Ten-minute slots', 'House guitar and keys', 'Free entry', 'Hot drinks till late'], icons: ['lucide:timer', 'lucide:guitar', 'lucide:ticket', 'lucide:coffee'], brand: 'The Lantern Café', web: 'lanterncafe.example', labels: { art: 'mic' },
  }),
  fb('fb4f-music-lessons', 'f4Schedule', 'ivory', 'playfair-lato', 'Music lesson timetable post', MU('music lessons', 'piano', 'guitar', 'schedule', 'topic:education'), {
    kicker: 'Allegro Music School', head: 'Weekly lessons', sub: 'All ages and levels. Trial lesson $10.',
    items: ['Mon|Piano ~ 4–7 PM|Violin ~ 5–7 PM', 'Tue|Guitar ~ 4–8 PM', 'Wed|Singing ~ 4–7 PM|Drums ~ 6–8 PM', 'Thu|Piano ~ 4–7 PM', 'Sat|Kids band ~ 10 AM–12 PM'], place: '22 Harmony Road', phone: '+1 555 0177',
  }),
  pin('pin4f-practice-tips', 'f4Tips', 'dusk', 'poppins-dmsans', 'Music practice tips pin', MU('practice tips', 'musicians', 'learning', 'topic:education'), {
    kicker: 'For musicians', head: 'Practise better in 20 minutes', icon: 'lucide:piano',
    items: ['Warm up first|Scales or long notes', 'Pick one hard bar|Loop it slowly', 'Use a metronome|Speed up in small steps', 'Record yourself|Listen back kindly', 'Play for fun|End with a song you love', 'Rest your hands|Stretch between sessions'],
    brand: 'Allegro Music School', web: 'allegro.example',
  }, 'pinterest'),
  xp('xp4f-album-launch', 'f4Record', 'midnight', 'bebas-inter', 'Album release party post', MU('album launch', 'release party', 'band', 'vinyl'), {
    kicker: 'Release party', head: 'Low Tides — Blue Hour', items: ['Live set', 'Signed records'], date: 'Thu 5 Dec', time: '8 PM', place: 'The Harbour Room', labels: { face: 'bebas' },
  }),
  ig('ig4f-choir', 'f4Arch', 'forest', 'cormorant-vibes', 'Community choir concert post', MU('choir', 'concert', 'community', 'winter concert'), {
    kicker: 'Winter concert', head: 'Voices of Riverton', sub: 'Our community choir sings songs from around the world.', date: 'Sun 15 Dec', time: '4 PM', place: 'St. Anne’s Hall, Riverton', brand: 'Free entry · donations welcome', labels: { art: 'notes' },
  }),
  li('li4f-sound-engineer', 'f4Tips', 'slate', 'grotesk-plex', 'Live sound workshop post', MU('workshop', 'sound engineering', 'audio', 'training'), {
    kicker: 'Weekend workshop', head: 'Live sound for beginners', icon: 'lucide:sliders-horizontal',
    items: ['Mixing desk basics|Gain, EQ and faders', 'Mic placement|Vocals, guitar, drums', 'Monitor mixes|Happy band, happy show', 'Troubleshooting|Find the hum fast'], brand: 'Soundcheck Academy', handle: 'soundcheck.example',
  }),
  st('st4f-jazz-sunset', 'f4Sunset', 'terracotta', 'dmserif-dmsans', 'Rooftop jazz night story', MU('jazz', 'rooftop', 'sunset', 'live band', 'topic:retro'), {
    kicker: 'Rooftop sessions', head: 'Jazz at sundown', sub: 'Live trio, cold drinks and the best view in town.', date: 'Every Friday', time: '6–9 PM', place: 'Skyline Terrace', labels: { face: 'shrikhand' },
  }, 'story'),

  // gaming
  ig('ig4f-tournament', 'f4Bracket', 'midnight', 'grotesk-plex', 'Gaming tournament bracket post', GA('tournament', 'esports', 'bracket', 'competition'), {
    kicker: 'Community cup', head: 'Arena Cup Finals', sub: 'Eight teams. One trophy. Streamed live.', items: ['Night Owls', 'Pixel Pirates', 'Red Comets', 'Glitch Gang', 'Iron Foxes', 'Byte Club', 'Storm Riders', 'Lucky Sevens'], date: 'Sat 7 Dec', note: 'Prize pool $500', labels: { face: 'orbitron' },
  }),
  fb('fb4f-stream-schedule', 'f4Stream', 'lime', 'grotesk-plex', 'Weekly stream schedule post', GA('stream schedule', 'live stream', 'streamer', 'schedule'), {
    kicker: 'LIVE', head: 'This week on stream', sub: 'Cosy games, chat hangs and a Friday challenge.', items: ['Mon|7 PM|Farm sim chill', 'Wed|8 PM|Puzzle marathon', 'Fri|9 PM|Speedrun challenge', 'Sun|5 PM|Viewer picks'], brand: 'PixelPanda', handle: 'pixelpanda.example', labels: { face: 'russo' },
  }),
  st('st4f-stream-live', 'f4Stream', 'dusk', 'grotesk-plex', 'Going live stream story', GA('going live', 'stream', 'story', 'streamer'), {
    kicker: 'LIVE NOW', head: 'Late-night co-op with friends', sub: 'Come hang out in chat', items: ['Tonight|10 PM|Co-op campaign', 'Sat|3 PM|Charity stream', 'Sun|6 PM|Q&A and chill'], brand: 'NovaPlays', handle: 'novaplays.example', labels: { face: 'audiowide' },
  }, 'story'),
  ig('ig4f-game-night', 'f4Card', 'lime', 'grotesk-plex', 'Board game café night post', GA('board games', 'game night', 'cafe', 'friends'), {
    kicker: 'Every Tuesday', head: 'Game night at the café', sub: '300+ board games, friendly hosts to teach the rules.',
    items: ['$5 table fee', 'Snacks and shakes', 'New players welcome', 'Monthly tournament'], icons: ['lucide:ticket', 'lucide:cup-soda', 'lucide:users', 'lucide:trophy'], brand: 'Meeple & Mug', web: 'meeplemug.example', labels: { art: 'icon:lucide:dice-5' },
  }),
  xp('xp4f-lan-party', 'f4Neon', 'midnight', 'grotesk-plex', 'LAN party event post', GA('lan party', 'pc gaming', 'event', 'esports', 'neon'), {
    kicker: '48 seats · bring your rig', head: 'LAN Weekend', sub: 'Fast network, pizza at midnight, prizes for top teams', date: 'Sat 18 – Sun 19 Jan', place: 'Riverton Tech Hub', cta: 'Book a seat', labels: { face: 'orbitron' },
  }),
  ig('ig4f-gaming-quiz', 'f4Quiz', 'lime', 'grotesk-plex', 'Gaming trivia quiz post', GA('trivia', 'quiz', 'retro games', 'community'), {
    kicker: 'Gamer trivia', head: 'What does “GG” usually mean at the end of a match?', items: ['Get going', 'Good game', 'Great goal', 'Go green'], note: 'Drop your answer below', handle: '@meeplemug.example', icon: 'lucide:gamepad-2',
  }),
  pin('pin4f-setup-tips', 'f4Tips', 'midnight', 'grotesk-plex', 'Gaming desk setup tips pin', GA('desk setup', 'tips', 'ergonomics', 'pc gaming', 'topic:health'), {
    kicker: 'Play comfortably', head: 'Gaming desk setup tips', icon: 'lucide:monitor',
    items: ['Screen at eye level|Top edge just below your eyes', 'Elbows at 90°|Adjust chair height first', 'Feet flat|Use a footrest if needed', 'Light behind the screen|Less eye strain', 'Hourly break|Stand, stretch, sip water', 'Cable tidy|Fewer snags, cleaner desk'],
    brand: 'Byte Club', web: 'byteclub.example',
  }, 'pinterest'),
  st('st4f-retro-arcade', 'f4Badge', 'sunshine', 'alfa-worksans', 'Retro arcade night story', GA('arcade', 'retro gaming', 'high score', 'topic:retro'), {
    kicker: 'Free play', head: 'Arcade Night', head2: 'High score wins', labels: { since: 'Est. 1984 vibes', face: 'ultra' }, sub: 'Twenty classic-style cabinets and a high-score leaderboard', date: 'Fri 29 Nov', place: 'The Coin Room', web: 'coinroom.example',
  }, 'story'),
  li('li4f-esports-club', 'f4Card', 'royal', 'jakarta-jakarta', 'School esports club post', GA('esports club', 'school club', 'teamwork', 'topic:education'), {
    kicker: 'New club', head: 'Hillcrest esports club', sub: 'Strategy, teamwork and fair play, with coaching every week.',
    items: ['Years 8–12', 'Tuesdays after school', 'Parent info evening 3 Oct'], icons: ['lucide:users', 'lucide:calendar', 'lucide:info'], brand: 'Hillcrest Academy', web: 'hillcrest.example', labels: { art: 'gamepad' },
  }),
];
