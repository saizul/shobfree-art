/** W5-O science + retro posts and stories. Science facts are general knowledge (sample data labelled); astronomy only, no astrology. Fictional venues and brands. */
import type { Entry } from '../catalog.ts';
import { o } from './w5o-tags.ts';

const S = ['science post', 'science facts', 'stem', 'learning', 'curious', 'education'];
const R = ['retro', 'vintage', 'throwback', 'nostalgia', 'old school', 'classic'];
const PH = ['New moon|Jun 1', 'Waxing crescent|Jun 4', 'First quarter|Jun 8', 'Waxing gibbous|Jun 11', 'Full moon|Jun 15', 'Waning gibbous|Jun 19', 'Last quarter|Jun 22', 'Waning crescent|Jun 26'];

export const W5O_SCIENCE: Entry[] = [
  /* ---------- moon ---------- */
  o('instagram-post', 'moon-month', 'o5Moon', 'midnight', 'grotesk-plex', 'Moon Phases This Month Instagram Post', ['science', 'nature'], [...S, 'moon phases', 'astronomy', 'night sky', 'lunar calendar'], {
    kicker: 'Night sky guide', head: 'Moon phases this month', items: PH, note: 'Dates are a sample; check your local almanac.' }, 'ig-post', true),
  o('instagram-post', 'moon-club', 'o5Moon', 'royal', 'jakarta-jakarta', 'Astronomy Club Moon Watch Post', ['science', 'education'], [...S, 'astronomy club', 'stargazing', 'telescope night'], {
    kicker: 'Riverton Astronomy Club', head: 'Join us under the full moon', sub: 'Telescopes provided, Saturday 9 PM.', items: PH, note: 'Hilltop Park, free for everyone' }, 'ig-portrait'),
  o('instagram-post', 'moon-kids', 'o5Moon', 'midnight', 'fredoka-nunito', 'Moon Phases for Kids Instagram Post', ['science', 'kids'], [...S, 'kids science', 'moon for kids', 'learning'], {
    kicker: 'Science for kids', head: 'Why does the moon change shape?', sub: 'Sunlight lights up half the moon; we see different parts of it.', items: ['New', 'Crescent', 'Quarter', 'Gibbous', 'Full', 'Gibbous', 'Quarter', 'Crescent'], labels: { hf: 'fredoka' } }),
  o('facebook-post', 'moon-fb', 'o5Moon', 'slate', 'grotesk-plex', 'Lunar Calendar Facebook Post', ['science', 'nature'], [...S, 'lunar calendar', 'moon', 'gardening by the moon'], {
    kicker: 'Lunar calendar', head: 'Plan your night walks', items: PH, note: 'Full moon nights are best for spotting owls.' }, 'fb-portrait'),
  o('story', 'moon-story', 'o5Moon', 'midnight', 'grotesk-plex', 'Moon Phases Story', ['science', 'nature'], [...S, 'moon story', 'astronomy'], {
    kicker: 'Look up tonight', head: 'This month’s moon', items: PH, note: 'Sample dates for illustration' }, 'story'),

  /* ---------- plot ---------- */
  o('instagram-post', 'plot-sleep', 'o5Plot', 'paper', 'grotesk-plex', 'Science Fact Data Plot Instagram Post', ['science', 'health'], [...S, 'data', 'chart', 'sleep science', 'did you know'], {
    kicker: 'Did you know?', head: 'Memory improves after a good night’s sleep', sub: 'Sleep helps the brain store what you learned.', labels: { x: 'Hours of sleep', y: 'Recall score', curve: 'log' }, note: 'Illustrative sample data' }),
  o('instagram-post', 'plot-bacteria', 'o5Plot', 'mint', 'grotesk-plex', 'Bacteria Growth Curve Instagram Post', ['science', 'education'], [...S, 'biology', 'growth curve', 'microbiology'], {
    kicker: 'Biology 101', head: 'Why leftovers belong in the fridge', sub: 'Bacteria can double every 20 minutes when warm.', labels: { x: 'Hours at room temperature', y: 'Bacteria', curve: 'exp' }, note: 'Illustrative sample data' }, 'ig-portrait', true),
  o('facebook-post', 'plot-temp', 'o5Plot', 'sky', 'jakarta-jakarta', 'Climate Data Plot Facebook Post', ['science', 'nature'], [...S, 'climate', 'temperature', 'data chart'], {
    kicker: 'Climate data', head: 'Our town’s summers are getting warmer', labels: { x: 'Year', y: 'Avg. July temp', curve: 'lin' }, note: 'Sample data for illustration' }),
  o('facebook-post', 'plot-bell', 'o5Plot', 'lavender', 'grotesk-plex', 'Bell Curve Statistics Facebook Post', ['science', 'education'], [...S, 'statistics', 'bell curve', 'math'], {
    kicker: 'Stats in a minute', head: 'Most things cluster around the middle', sub: 'Heights, test scores and coin flips form a bell curve.', labels: { x: 'Value', y: 'How often', curve: 'bell' }, note: 'Normal distribution, idealised' }, 'fb-portrait'),
  o('story', 'plot-story', 'o5Plot', 'paper', 'grotesk-plex', 'Data Fact Plot Story', ['science', 'health'], [...S, 'data story', 'fact'], {
    kicker: 'Fact check', head: 'Ten minutes of walking lifts your mood', sub: 'Mood scores rise quickly, then level off.', labels: { x: 'Minutes walking', y: 'Mood score', curve: 'log' }, note: 'Illustrative sample data' }, 'story', true),

  /* ---------- molecule ---------- */
  o('instagram-post', 'mol-water', 'o5Molecule', 'ocean', 'jakarta-jakarta', 'Water Molecule Science Instagram Post', ['science', 'education'], [...S, 'chemistry', 'water molecule', 'h2o', 'molecule'], {
    kicker: 'Chemistry corner', head: 'Meet the water molecule', labels: { mol: 'water', formula: 'H2O' }, sub: 'Two hydrogen atoms and one oxygen atom, bent at about 104.5 degrees.', handle: '@labnotes.daily' }, 'ig-post', true),
  o('instagram-post', 'mol-ring', 'o5Molecule', 'paper', 'grotesk-plex', 'Benzene Ring Chemistry Post', ['science', 'education'], [...S, 'organic chemistry', 'benzene', 'ring'], {
    kicker: 'Organic chemistry', head: 'The six-carbon ring', labels: { mol: 'ring', formula: 'C6H6' }, sub: 'A flat ring of carbon atoms that shows up in dyes, plastics and medicines.', handle: '@labnotes.daily' }, 'ig-portrait'),
  o('facebook-post', 'mol-co2', 'o5Molecule', 'slate', 'jakarta-jakarta', 'Carbon Dioxide Molecule Facebook Post', ['science', 'nature'], [...S, 'carbon dioxide', 'co2', 'climate science'], {
    kicker: 'Science explained', head: 'What is CO2?', labels: { mol: 'co2', formula: 'CO2' }, sub: 'One carbon atom double-bonded to two oxygen atoms. Plants use it to make sugar.', handle: 'Riverton Science Museum' }),
  o('story', 'mol-methane', 'o5Molecule', 'lime', 'grotesk-plex', 'Methane Molecule Story', ['science', 'nature'], [...S, 'methane', 'molecule', 'chemistry story'], {
    kicker: 'Molecule of the week', head: 'Methane', labels: { mol: 'methane', formula: 'CH4' }, sub: 'One carbon with four hydrogens in a tetrahedron. The main part of natural gas.', handle: '@labnotes.daily' }, 'story'),
  o('story', 'mol-water-story', 'o5Molecule', 'sky', 'jakarta-jakarta', 'Water Science Fact Story', ['science', 'kids'], [...S, 'water facts', 'kids science'], {
    kicker: 'Science for kids', head: 'Why does ice float?', labels: { mol: 'water', formula: 'H2O' }, sub: 'When water freezes its molecules spread into a lattice, so ice is lighter than liquid water.', handle: 'Riverton Science Museum' }, 'story'),

  /* ---------- spectrum ---------- */
  o('instagram-post', 'spec-light', 'o5Spectrum', 'midnight', 'grotesk-plex', 'Light Spectrum Science Instagram Post', ['science', 'education'], [...S, 'physics', 'light', 'electromagnetic spectrum', 'waves'], {
    kicker: 'Physics in a post', head: 'Most light is invisible', body: 'Our eyes see only a thin slice of the spectrum. Radios, microwaves and X-rays all use light we cannot see.', handle: '@labnotes.daily' }, 'ig-post', true),
  o('instagram-post', 'spec-uv', 'o5Spectrum', 'royal', 'jakarta-jakarta', 'UV Light Safety Science Post', ['science', 'health'], [...S, 'uv', 'sunscreen', 'sun safety'], {
    kicker: 'Sun smart science', head: 'UV is the light that burns', body: 'Ultraviolet sits just past violet. You cannot see it, but your skin feels it. Wear sunscreen on cloudy days too.', handle: 'Riverton Health (fictional)' }, 'ig-portrait'),
  o('facebook-post', 'spec-museum', 'o5Spectrum', 'midnight', 'jakarta-jakarta', 'Light Exhibit Museum Facebook Post', ['science', 'education'], [...S, 'museum', 'exhibit', 'light show'], {
    kicker: 'New exhibit', head: 'See the unseen: a light exhibit', body: 'Thermal cameras, UV paint and a radio you can hear. Opens Saturday at the Riverton Science Museum.', handle: 'scimuseum.example' }),
  o('facebook-post', 'spec-rainbow', 'o5Spectrum', 'slate', 'grotesk-plex', 'Rainbow Physics Facebook Post', ['science', 'nature'], [...S, 'rainbow', 'optics', 'physics'], {
    kicker: 'Why rainbows happen', head: 'Raindrops split white light', body: 'Each drop bends light, and every colour bends a little differently, spreading sunlight into a band.', handle: '@labnotes.daily', labels: { left: 'Red bends least', right: 'Violet bends most' } }, 'fb-portrait'),
  o('story', 'spec-story', 'o5Spectrum', 'midnight', 'grotesk-plex', 'Electromagnetic Spectrum Story', ['science', 'education'], [...S, 'spectrum story', 'physics'], {
    kicker: 'Physics', head: 'The light you never see', body: 'Radio waves can be longer than a football field. Gamma rays are smaller than an atom.', handle: '@labnotes.daily' }, 'story'),

  /* ---------- hex fair ---------- */
  o('instagram-post', 'hex-fair', 'o5HexFair', 'paper', 'jakarta-jakarta', 'School Science Fair Instagram Post', ['science', 'education'], [...S, 'science fair', 'school event', 'stem fair', 'projects'], {
    kicker: 'Hillside science fair', head: 'Experiments, robots and big ideas', date: 'Thursday, March 19', time: '4 to 7 PM', place: 'Hillside School gym', cta: 'Register a project', handle: 'hillside.example' }),
  o('instagram-post', 'hex-camp', 'o5HexFair', 'sky', 'fredoka-nunito', 'STEM Summer Camp Instagram Post', ['science', 'kids'], [...S, 'stem camp', 'summer camp', 'kids'], {
    kicker: 'Ages 8 to 12', head: 'STEM summer camp', sub: 'Build, test and launch something new every day.', date: 'July 13 to 24', time: '9 AM to 3 PM', place: 'Riverton Science Museum', cta: 'Book a place' }, 'ig-portrait'),
  o('facebook-post', 'hex-night', 'o5HexFair', 'midnight', 'jakarta-jakarta', 'Science Night Museum Facebook Post', 'science', [...S, 'science night', 'museum after hours', 'adults'], {
    kicker: 'After hours', head: 'Science night for grown-ups', date: 'Friday, May 8', time: '7 to 10 PM', place: 'Riverton Science Museum', cta: 'Get tickets', handle: 'scimuseum.example' }, 'fb-post', true),
  o('story', 'hex-story', 'o5HexFair', 'lime', 'grotesk-plex', 'Science Fair Story', ['science', 'education'], [...S, 'science fair story', 'stem'], {
    kicker: 'Science fair', head: 'Show us what you discovered', date: 'March 19', time: '4 PM', place: 'Hillside School gym', cta: 'Sign up', handle: 'hillside.example' }, 'story'),
  o('story', 'hex-girls', 'o5HexFair', 'lavender', 'poppins-dmsans', 'Girls in STEM Workshop Story', ['science', 'education'], [...S, 'girls in stem', 'workshop', 'coding'], {
    kicker: 'Girls in STEM', head: 'Code, build and explore', sub: 'A free Saturday workshop with real scientists.', date: 'Saturday, April 11', time: '10 AM', place: 'Central Library Lab', cta: 'Save a seat' }, 'story', true),
];

export const W5O_RETRO: Entry[] = [
  /* ---------- cassette ---------- */
  o('instagram-post', 'tape-mixtape', 'o5Cassette', 'paper', 'grotesk-plex', 'Retro Mixtape Cassette Instagram Post', ['retro', 'music'], [...R, 'cassette', 'mixtape', 'playlist', '80s', '90s'], {
    kicker: 'Throwback playlist', head: 'Summer mixtape 88', items: ['Neon Nights|3:42', 'Roller Rink|4:05', 'Pocket Radio|3:18'], handle: '@retroradio.fm', labels: { side: 'A' } }, 'ig-post', true),
  o('instagram-post', 'tape-night', 'o5Cassette', 'dusk', 'grotesk-plex', 'Retro Night Cassette Event Post', ['retro', 'music'], [...R, 'retro night', 'party', 'dance', '80s party'], {
    kicker: 'Retro dance night', head: 'Rewind Friday', items: ['DJ Cassie|9 PM', 'Totally 80s set|10 PM', 'Slow jams|Midnight', 'Last dance|1 AM'], date: 'Friday, Oct 2', place: 'The Old Mill', handle: '@rewind.club' }, 'ig-portrait'),
  o('facebook-post', 'tape-store', 'o5Cassette', 'terracotta', 'grotesk-plex', 'Vintage Record Store Cassette Facebook Post', ['retro', 'music'], [...R, 'record store', 'cassettes', 'vinyl', 'shop'], {
    kicker: 'Spin Again Records', head: 'Tapes are back', items: ['Used cassettes|$3', 'Blank tapes|$2', 'Walkman repair|$15'], date: 'Open daily 11 to 7', place: '22 Mill Street', handle: 'spinagain.example', labels: { side: 'B' } }),
  o('facebook-post', 'tape-podcast', 'o5Cassette', 'lime', 'grotesk-plex', 'Retro Podcast Episode Cassette Facebook Post', ['retro', 'music'], [...R, 'podcast', 'episode', 'audio'], {
    kicker: 'New episode', head: 'Side B: 90s cartoons', items: ['Intro|1:00', 'Saturday mornings|18:40', 'Theme songs|12:15', 'Listener picks|9:30'], handle: '@sideb.podcast' }, 'fb-portrait'),
  o('story', 'tape-story', 'o5Cassette', 'paper', 'grotesk-plex', 'Mixtape Playlist Story', ['retro', 'music'], [...R, 'playlist story', 'mixtape'], {
    kicker: 'Now playing', head: 'Road trip mix', items: ['Highway Sun|3:55', 'Cherry Cola|3:12', 'Rearview|4:20', 'Motel Pool|3:40', 'Dashboard Lights|4:02', 'Home Again|5:01'], handle: '@retroradio.fm' }, 'story'),

  /* ---------- sunset ---------- */
  o('instagram-post', 'synth-party', 'o5Sunset', 'midnight', 'grotesk-plex', '80s Synthwave Party Instagram Post', ['retro', 'music'], [...R, 'synthwave', '80s', 'neon', 'party', 'retrowave'], {
    kicker: 'Retro night', head: 'Back to 1985', date: 'Saturday, Nov 7', time: '9 PM', place: 'Neon Room', cta: 'Get tickets', handle: '@neonroom' }, 'ig-post', true),
  o('instagram-post', 'synth-arcade', 'o5Sunset', 'midnight', 'grotesk-plex', 'Retro Arcade Night Instagram Post', ['retro', 'gaming'], [...R, 'arcade', 'retro gaming', 'neon', '80s'], {
    kicker: 'Free play night', head: 'Arcade after dark', date: 'Every Thursday', time: '8 PM', place: 'Pixel Palace', handle: '@pixelpalace' }, 'ig-portrait'),
  o('facebook-post', 'synth-run', 'o5Sunset', 'midnight', 'grotesk-plex', 'Neon Night Run Facebook Post', ['retro', 'fitness'], [...R, 'night run', 'neon', 'fun run', '80s theme'], {
    kicker: 'Glow 5K', head: 'Neon night run', date: 'Friday, Aug 21', time: '8:30 PM', place: 'Riverside Park', cta: 'Register', handle: 'glow5k.example' }),
  o('story', 'synth-story', 'o5Sunset', 'midnight', 'grotesk-plex', 'Synthwave Night Story', ['retro', 'music'], [...R, 'synthwave story', 'neon'], {
    kicker: 'Tonight', head: 'Midnight drive', date: 'Live set at 10 PM', place: 'Neon Room', cta: 'Swipe for tickets', handle: '@neonroom' }, 'story'),
  o('story', 'synth-skate', 'o5Sunset', 'midnight', 'grotesk-plex', 'Retro Roller Skate Night Story', ['retro', 'fitness'], [...R, 'roller disco', 'skate night', '80s'], {
    kicker: 'Roller disco', head: 'Skate into the 80s', date: 'Saturday 7 PM', place: 'Starlight Rink', handle: '@starlightrink' }, 'story', true),

  /* ---------- diner ---------- */
  o('instagram-post', 'diner-menu', 'o5Diner', 'paper', 'grotesk-plex', '50s Diner Menu Instagram Post', ['retro', 'food'], [...R, 'diner', '50s', 'menu', 'milkshake', 'burger'], {
    kicker: 'Since 1956', head: 'Rosie’s Diner', items: ['Classic burger|$9', 'Malted shake|$5', 'Cherry pie|$4'], note: '12 Route 6, open 7 AM to 11 PM' }),
  o('instagram-post', 'diner-shake', 'o5Diner', 'paper', 'grotesk-plex', 'Milkshake Special Retro Diner Post', ['retro', 'food'], [...R, 'milkshake', 'special', 'diner'], {
    kicker: 'Shake of the month', head: 'Strawberry Malt', items: ['Small|$4', 'Large|$6', 'Extra whipped cream|$1', 'Add a cherry|Free'], note: 'Rosie’s Diner, all summer long', labels: { red: '#e0407b', teal: '#4cc9b0' } }, 'ig-portrait', true),
  o('facebook-post', 'diner-breakfast', 'o5Diner', 'paper', 'grotesk-plex', 'Retro Diner Breakfast Facebook Post', ['retro', 'food'], [...R, 'breakfast', 'pancakes', 'diner'], {
    kicker: 'All day breakfast', head: 'Pancake Parlor', items: ['Short stack|$7', 'Eggs any style|$6', 'Bottomless coffee|$2'], note: 'Open 6 AM daily' }),
  o('facebook-post', 'diner-carshow', 'o5Diner', 'paper', 'grotesk-plex', 'Classic Car Show Diner Facebook Post', ['retro', 'celebration'], [...R, 'car show', 'classic cars', '50s'], {
    kicker: 'Sunday car show', head: 'Chrome & Shakes', items: ['Show starts|10 AM', 'Best in show|2 PM', 'Shake deal|$3', 'Entry|Free'], note: 'Rosie’s Diner parking lot', labels: { red: '#1d4ed8', teal: '#f2b134' } }, 'fb-portrait'),
  o('story', 'diner-story', 'o5Diner', 'paper', 'grotesk-plex', 'Retro Diner Specials Story', ['retro', 'food'], [...R, 'diner story', 'specials'], {
    kicker: 'Today’s specials', head: 'Rosie’s Diner', items: ['Patty melt|$10', 'Onion rings|$4', 'Root beer float|$5', 'Apple pie|$4', 'Chili dog|$6', 'Coffee|$2'], note: 'Booths open, jukebox on' }, 'story'),

  /* ---------- tv ---------- */
  o('instagram-post', 'tv-throwback', 'o5Tv', 'terracotta', 'grotesk-plex', 'Throwback Thursday Retro TV Post', 'retro', [...R, 'throwback thursday', 'tbt', 'retro tv', 'photo'], {
    kicker: 'Throwback Thursday', head: 'Where it all began', sub: 'Our very first shop, 1979.', handle: '@harborhardware', labels: { photo: 'city-03' } }, 'ig-post', true),
  o('instagram-post', 'tv-movie', 'o5Tv', 'dusk', 'grotesk-plex', 'Classic Movie Night Retro TV Post', ['retro', 'music'], [...R, 'movie night', 'classic films', 'cinema'], {
    kicker: 'Classic movie night', head: 'Black and white Fridays', date: 'Fridays', time: '8 PM', place: 'Lantern Cinema', labels: { photo: 'night-03' } }, 'ig-portrait'),
  o('facebook-post', 'tv-antiques', 'o5Tv', 'paper', 'grotesk-plex', 'Vintage Antiques Fair Retro TV Facebook Post', 'retro', [...R, 'antiques', 'vintage fair', 'flea market'], {
    kicker: 'Vintage fair', head: 'Old treasures, new homes', date: 'Sunday, May 24', place: 'Market Hall', labels: { photo: 'interior' } }),
  o('story', 'tv-story', 'o5Tv', 'terracotta', 'grotesk-plex', 'Retro TV Throwback Story', 'retro', [...R, 'throwback story', 'memories'], {
    kicker: 'Flashback', head: 'Our town in 1984', sub: 'Share your old photos with #OldRiverton.', handle: 'Riverton History Society', labels: { photo: 'city-08' } }, 'story'),
  o('story', 'tv-show', 'o5Tv', 'lavender', 'grotesk-plex', 'Retro TV Show Premiere Story', ['retro', 'news'], [...R, 'tv show', 'premiere', 'new episode'], {
    kicker: 'Premiere tonight', head: 'Channel 7 Classics', sub: 'Restored episodes, every Sunday.', date: 'Sunday', time: '7 PM', labels: { photo: 'mountain' } }, 'story'),

  /* ---------- groovy ---------- */
  o('instagram-post', 'groovy-party', 'o5Groovy', 'paper', 'poppins-dmsans', '70s Groovy Party Instagram Post', ['retro', 'celebration'], [...R, '70s', 'groovy', 'disco', 'party', 'flower power'], {
    kicker: 'You are invited', head: 'Far out 70s party', date: 'Saturday, Sept 12', time: '8 PM', place: 'The Lodge' }, 'ig-post', true),
  o('instagram-post', 'groovy-sale', 'o5Groovy', 'paper', 'poppins-dmsans', 'Groovy Vintage Clothing Sale Post', ['retro', 'fashion'], [...R, 'vintage clothing', 'sale', 'thrift', '70s style'], {
    kicker: 'Second Stitch Vintage', head: 'Groovy sale', sub: 'Flares, fringe and 30% off.', date: 'This weekend only', labels: { base: '#f7e3c7' } }, 'ig-portrait'),
  o('facebook-post', 'groovy-market', 'o5Groovy', 'paper', 'poppins-dmsans', 'Retro Flea Market Facebook Post', 'retro', [...R, 'flea market', 'vintage market'], {
    kicker: 'First Sunday', head: 'Retro flea market', date: 'Sunday, June 7', time: '9 AM to 3 PM', place: 'Old Mill Yard' }),
  o('story', 'groovy-story', 'o5Groovy', 'paper', 'poppins-dmsans', '70s Groovy Night Story', ['retro', 'music'], [...R, 'groovy story', 'disco night'], {
    kicker: 'Disco night', head: 'Stay groovy', date: 'Friday 9 PM', place: 'Starlight Rink' }, 'story'),
  o('story', 'groovy-bday', 'o5Groovy', 'paper', 'poppins-dmsans', 'Groovy 70s Birthday Story', ['retro', 'celebration'], [...R, 'birthday', '70s theme', 'party'], {
    kicker: 'Lily turns 30', head: 'Groovy birthday bash', date: 'Saturday 7 PM', place: 'The Lodge', labels: { base: '#fdf0d5' } }, 'story'),
];
