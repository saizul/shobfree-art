/** W4-L wide headers & covers (LinkedIn, X, Facebook, YouTube channel art, email). English, fictional people & brands. */
import type { Entry } from '../catalog.ts';
import { ll, styles } from './w4l-def.ts';

styles('editorial', 'l4WideMasthead', 'l4WideTicker');
styles('swiss', 'l4WideSwiss', 'l4WideSchedule');
styles('duotone', 'l4WideDuoSplit', 'l4WideFilm');
styles('foil', 'l4WideFoil');
styles('doodle', 'l4WideDoodle');
styles('plain', 'l4WideHud', 'l4WideCivic', 'l4WideFaith', 'l4WideMemorial');

const li = ll('linkedin-banner'), xh = ll('x-header'), fc = ll('facebook-cover'), yb = ll('youtube-banner'), em = ll('email-header');

export const W4L_WIDE: Entry[] = [
  /* Masthead */
  li('li4l-mast-reporter', 'l4WideMasthead', 'paper', 'playfair-lato', 'Journalist LinkedIn banner (newspaper masthead)', ['topic:news', 'journalist', 'reporter', 'writer', 'personal brand'], {
    head: 'The Okafor Report', kicker: 'Business & climate reporting', date: 'Since 2016', items: ['Latest|How ports are going electric', 'Column|Notes from the night desk'],
  }),
  li('li4l-mast-author', 'l4WideMasthead', 'ivory', 'cinzel-garamond', 'Author LinkedIn banner (literary masthead)', ['topic:education', 'author', 'novelist', 'books', 'writer'], {
    head: 'Lena Fischer', kicker: 'Novelist & writing teacher', date: 'Three books', sub: 'New novel “The Salt Year” out this spring', items: ['Now writing|Book four', 'Teaching|Saturday workshops'],
  }),
  xh('xh4l-mast-newsletter', 'l4WideMasthead', 'mono', 'playfair-lato', 'Newsletter writer X header (masthead)', ['topic:news', 'newsletter', 'writer', 'weekly digest', 'substack style'], {
    head: 'Sunday Margins', kicker: 'A weekly letter on books & cities', date: 'Issue 112', items: ['This week|The last bookshop on Mill Road', 'Next|Bridges we forgot'],
  }),
  xh('xh4l-mast-history', 'l4WideMasthead', 'terracotta', 'dmserif-dmsans', 'History podcast X header (gazette style)', ['topic:education', 'topic:news', 'history podcast', 'storytelling', 'gazette'], {
    head: 'The Long Ago Gazette', kicker: 'Stories from 1850–1950', date: 'New episode Thursdays', items: ['Episode 48|The great bicycle craze', 'Episode 49|Lighthouse keepers'],
  }),
  em('em4l-mast-weekly', 'l4WideMasthead', 'paper', 'playfair-lato', 'Weekly newsletter email header (masthead)', ['topic:news', 'email newsletter', 'weekly digest', 'publisher'], {
    head: 'The Thursday Post', kicker: 'Vol. 6 · No. 44', date: '13 November 2026', sub: 'Five good stories, ten minutes, every week',
  }),
  em('em4l-mast-food', 'l4WideMasthead', 'coral', 'dmserif-dmsans', 'Food magazine email header', ['topic:food', 'food newsletter', 'recipes', 'magazine'], {
    head: 'Second Helpings', kicker: 'The weekend recipe letter', date: 'Issue 31', sub: 'This week: one-pot dinners for cold nights',
  }),

  /* Swiss */
  li('li4l-swiss-architect', 'l4WideSwiss', 'mono', 'grotesk-plex', 'Architect LinkedIn banner (Swiss grid)', ['topic:business', 'architect', 'architecture', 'design studio', 'portfolio'], {
    kicker: 'Halden & Rook · Architects', head: 'Buildings that age well', sub: 'Housing, schools and libraries since 2009', labels: { word: 'Build' },
    items: ['Housing|112 homes delivered', 'Schools|9 projects', 'Awards|4 regional prizes'],
  }),
  li('li4l-swiss-data', 'l4WideSwiss', 'sky', 'grotesk-plex', 'Data consultant LinkedIn banner (Swiss grid)', ['topic:technology', 'topic:business', 'data analyst', 'consultant', 'analytics'], {
    kicker: 'Priya Castell · Data consultant', head: 'Clear numbers, calm decisions', labels: { word: 'Data' },
    items: ['Dashboards|For finance teams', 'Forecasting|Demand & cash', 'Training|SQL for managers'],
  }),
  xh('xh4l-swiss-studio', 'l4WideSwiss', 'boishakh', 'grotesk-plex', 'Design studio X header (Swiss red)', ['topic:marketing', 'design studio', 'branding', 'typography', 'agency'], {
    kicker: 'Studio Raster', head: 'Type, grids & good manners', sub: 'Brand identities for culture and science', labels: { word: 'Raster' },
  }),
  fc('fc4l-swiss-agency', 'l4WideSwiss', 'slate', 'grotesk-plex', 'Marketing agency Facebook cover (Swiss)', ['topic:marketing', 'agency', 'digital marketing', 'growth'], {
    kicker: 'Northline Agency', head: 'Fewer campaigns. Better ones.', labels: { word: 'North' },
    items: ['Strategy|Positioning & planning', 'Content|Video, photo, copy', 'Ads|Search & social'],
  }),
  em('em4l-swiss-product', 'l4WideSwiss', 'lime', 'grotesk-plex', 'Product update email header (Swiss)', ['topic:technology', 'product update', 'release notes', 'saas'], {
    kicker: 'Tally Notes · Release 4.2', head: 'Offline mode is here', sub: 'Plus shared folders and faster search', labels: { word: '4.2' },
  }),

  /* Duotone split */
  li('li4l-duo-realtor', 'l4WideDuoSplit', 'ocean', 'montserrat-opensans', 'Realtor LinkedIn banner (duotone homes)', ['topic:real-estate', 'realtor', 'estate agent', 'property', 'homes'], {
    kicker: 'Keystone Realty', head: 'Helping Lakeview move home', sub: '14 years · 600+ homes sold', handle: 'keystone.example', labels: { photo: 'homes', duo: '#06373a|#cdeee6' },
  }),
  li('li4l-duo-coach', 'l4WideDuoSplit', 'blush', 'dmserif-dmsans', 'Career coach LinkedIn banner (duotone workspace)', ['topic:business', 'topic:motivation', 'career coach', 'mentor', 'leadership'], {
    kicker: 'Mara Okafor · Career coach', head: 'Your next role, on purpose', sub: '1:1 coaching for mid-career changers', handle: 'maraokafor.example', labels: { photo: 'workspace', duo: '#4a2c2a|#f6e2da' },
  }),
  xh('xh4l-duo-chef', 'l4WideDuoSplit', 'crimson', 'alfa-worksans', 'Chef X header (duotone food)', ['topic:food', 'chef', 'restaurant', 'cooking'], {
    kicker: 'Chef Tomás Rivera', head: 'Fire, salt & good bread', handle: '@tomascooks.example', labels: { photo: 'food', duo: '#3b0a0a|#ffd8a8' },
  }),
  fc('fc4l-duo-yoga', 'l4WideDuoSplit', 'mint', 'jakarta-jakarta', 'Yoga studio Facebook cover (duotone)', ['topic:fitness', 'topic:health', 'yoga studio', 'wellness', 'classes'], {
    kicker: 'Still Water Yoga', head: 'Breathe in. Slow down.', sub: 'Morning flow · Gentle evening · Kids yoga', handle: 'stillwater.example', labels: { photo: 'nature', duo: '#064e3b|#e7fbef' },
  }),
  fc('fc4l-duo-estate', 'l4WideDuoSplit', 'midnight', 'montserrat-opensans', 'Property agency Facebook cover (duotone city)', ['topic:real-estate', 'property agency', 'apartments', 'city living'], {
    kicker: 'Harbourline Homes', head: 'City flats with room to breathe', sub: 'New releases every month', handle: 'harbourline.example', labels: { photo: 'city', duo: '#0f172a|#a5d8ff' },
  }, 'fb-cover'),
  yb('yb4l-duo-travel', 'l4WideDuoSplit', 'coral', 'dmserif-dmsans', 'Travel vlog YouTube channel art (duotone)', ['topic:travel', 'travel vlog', 'youtube channel', 'adventure', 'backpacking'], {
    kicker: 'New films every Sunday', head: 'Slow Roads', sub: 'Trains, trails & small towns', handle: 'youtube.com/@slowroads.example', labels: { photo: 'mountain', duo: '#4a1410|#ffe0cc' },
  }),

  /* Foil */
  li('li4l-foil-planner', 'l4WideFoil', 'ivory', 'cormorant-vibes', 'Wedding planner LinkedIn banner (gold foil)', ['topic:love', 'topic:business', 'wedding planner', 'events', 'luxury'], {
    kicker: 'Events & weddings', head: 'Elena Marsh', head2: 'beautifully planned', sub: 'Fairhaven · Westmouth · destination',
  }),
  xh('xh4l-foil-jeweler', 'l4WideFoil', 'midnight', 'cinzel-garamond', 'Jeweller X header (gold foil on navy)', ['topic:fashion', 'jewellery', 'jeweler', 'luxury brand'], {
    kicker: 'Fine jewellery · Est. 1987', head: 'Aurelia & Co.', head2: 'made to be kept', labels: { tone: 'gold' },
  }),
  fc('fc4l-foil-bridal', 'l4WideFoil', 'blush', 'cormorant-vibes', 'Bridal boutique Facebook cover (rose gold)', ['topic:fashion', 'topic:love', 'bridal boutique', 'wedding dresses'], {
    kicker: 'Bridal boutique', head: 'Maison Arlo', head2: 'by appointment', sub: 'Gowns, veils & alterations · 9 Canal Street', labels: { tone: 'rose' },
  }),
  fc('fc4l-foil-gala', 'l4WideFoil', 'royal', 'cinzel-garamond', 'Charity gala Facebook event cover (gold)', ['topic:nonprofit', 'topic:celebration', 'gala', 'fundraiser', 'black tie'], {
    kicker: 'Saturday 6 March 2027', head: 'The Winter Gala', head2: 'an evening for good', sub: 'In aid of the Harbour Foundation · The Grand Hall', labels: { tone: 'gold' },
  }, 'fb-event'),
  em('em4l-foil-spa', 'l4WideFoil', 'paper', 'cormorant-vibes', 'Luxury spa email header (gold foil)', ['topic:beauty', 'spa', 'salon', 'luxury', 'email newsletter'], {
    kicker: 'Members’ letter', head: 'Hotel Solenne Spa', head2: 'quiet time', labels: { tone: 'gold' },
  }),
  yb('yb4l-foil-style', 'l4WideFoil', 'crimson', 'cinzel-garamond', 'Luxury lifestyle YouTube channel art (gold)', ['topic:lifestyle', 'topic:fashion', 'lifestyle channel', 'luxury', 'vlog'], {
    kicker: 'New videos Fridays', head: 'Quietly Grand', head2: 'slow luxury living', labels: { tone: 'gold' },
  }),

  /* Doodle */
  li('li4l-doodle-teacher', 'l4WideDoodle', 'paper', 'fredoka-nunito', 'Teacher LinkedIn banner (hand-drawn doodles)', ['topic:education', 'teacher', 'primary school', 'educator'], {
    kicker: 'Year 3 teacher · Brightdesk Primary', head: 'Ms Grace Holm', sub: 'Reading, maths games and messy science', labels: { doodles: 'book,star,sun,sparkle,heart,flower' },
  }),
  li('li4l-doodle-illustrator', 'l4WideDoodle', 'sunshine', 'fredoka-nunito', 'Illustrator LinkedIn banner (doodles on yellow)', ['topic:marketing', 'illustrator', 'freelance', 'creative', 'artist'], {
    kicker: 'Freelance illustrator', head: 'Kenji Morales', sub: 'Picture books, packaging & editorial', labels: { doodles: 'star,plane,cup,sparkle,flower,note' },
  }),
  xh('xh4l-doodle-kidsbooks', 'l4WideDoodle', 'candy', 'baloo-fredoka', 'Children’s author X header (doodles)', ['topic:kids', 'topic:education', 'children’s author', 'picture books'], {
    kicker: 'Picture books & story time', head: 'Lily Pemberton', sub: 'Book 3 “Moss the Moth” out now', labels: { doodles: 'star,book,heart,sparkle,sun,leaf' },
  }),
  xh('xh4l-doodle-bakery', 'l4WideDoodle', 'terracotta', 'alfa-worksans', 'Bakery X header (hand-drawn cups)', ['topic:food', 'bakery', 'cafe', 'coffee shop'], {
    kicker: 'Fresh at 7 AM', head: 'Crumb & Co.', sub: 'Sourdough, buns & very good coffee', labels: { doodles: 'cup,heart,sparkle,star,cup,sun' },
  }),
  fc('fc4l-doodle-daycare', 'l4WideDoodle', 'sky', 'baloo-fredoka', 'Daycare Facebook cover (doodles)', ['topic:kids', 'daycare', 'nursery', 'preschool', 'childcare'], {
    kicker: 'Little Acorns Nursery', head: 'Play, learn & grow', sub: 'Ages 1–5 · open 7:30–6 · now enrolling', labels: { doodles: 'sun,star,house,heart,flower,sparkle' },
  }),
  yb('yb4l-doodle-craft', 'l4WideDoodle', 'lavender', 'fredoka-nunito', 'Craft channel YouTube banner (doodles)', ['topic:lifestyle', 'topic:kids', 'craft channel', 'diy', 'tutorials'], {
    kicker: 'New tutorial every Wednesday', head: 'Paper & Glue', sub: 'Easy crafts for small hands', labels: { doodles: 'star,heart,flower,sparkle,sun,plane' },
  }),

  /* HUD (gaming) */
  xh('xh4l-hud-streamer', 'l4WideHud', 'lime', 'grotesk-plex', 'Gaming streamer X header (HUD)', ['topic:gaming', 'streamer', 'twitch style', 'live stream', 'gamer'], {
    kicker: 'Player one · level 42', head: 'PIXELFOX', sub: 'Live Mon / Wed / Fri · 7 PM', labels: { chips: 'Stream|Clips|Discord', hp: '0.82' },
  }),
  xh('xh4l-hud-speedrun', 'l4WideHud', 'dusk', 'grotesk-plex', 'Speedrunner X header (neon HUD)', ['topic:gaming', 'speedrun', 'retro games', 'gamer'], {
    kicker: 'Personal best 41:07', head: 'NOVA RUNS', sub: 'Retro platformers · new runs weekly', labels: { chips: 'Runs|Guides', hp: '0.64' },
  }),
  yb('yb4l-hud-channel', 'l4WideHud', 'midnight', 'grotesk-plex', 'Gaming YouTube channel art (HUD frame)', ['topic:gaming', 'gaming channel', 'lets play', 'youtube gaming'], {
    kicker: 'New let’s play every Tuesday', head: 'LEVEL UP LAB', sub: 'Co-op · indie gems · cozy builds', labels: { chips: 'Videos|Live|Shorts', hp: '0.9' },
  }),
  yb('yb4l-hud-strategy', 'l4WideHud', 'lime', 'grotesk-plex', 'Strategy games YouTube banner (HUD)', ['topic:gaming', 'strategy games', 'tutorials', 'youtube gaming'], {
    kicker: 'Guides · tier lists · live', head: 'THE OPENING MOVE', sub: 'Strategy games explained in 10 minutes', labels: { chips: 'Guides|Live', hp: '0.7', hf: 'russo' },
  }),
  fc('fc4l-hud-esports', 'l4WideHud', 'royal', 'grotesk-plex', 'Esports club Facebook cover (HUD)', ['topic:gaming', 'esports club', 'tournament', 'student club'], {
    kicker: 'Northgate College Esports', head: 'TRYOUTS OPEN', sub: 'Thursdays · Room 2B · all skill levels', labels: { chips: 'Join|Schedule', hp: '0.75' },
  }),
  li('li4l-hud-gamedev', 'l4WideHud', 'lime', 'grotesk-plex', 'Game developer LinkedIn banner (HUD)', ['topic:gaming', 'topic:technology', 'game developer', 'indie studio', 'unity developer'], {
    kicker: 'Gameplay programmer', head: 'ASH TANAKA', sub: 'Shipped 3 indie titles · open to roles', labels: { chips: 'Portfolio|Itch', hp: '0.88' },
  }),

  /* Civic */
  xh('xh4l-civic-candidate', 'l4WideCivic', 'sky', 'oswald-sourcesans', 'Local candidate X header (fictional campaign)', ['topic:politics', 'campaign', 'candidate', 'local election', 'city council'], {
    kicker: 'For Riverton Ward 3', head: 'Jordan Reyes', sub: 'Safer streets · open budgets · more parks', date: 'Vote 3 November',
  }),
  xh('xh4l-civic-vote', 'l4WideCivic', 'mint', 'oswald-sourcesans', 'Vote reminder X header (civic)', ['topic:politics', 'vote reminder', 'voter registration', 'get out the vote'], {
    kicker: 'Lakeview County Elections', head: 'Your vote, your voice', sub: 'Register by 19 October · polls open 7 AM–8 PM', date: 'Election day 3 Nov',
  }),
  fc('fc4l-civic-townhall', 'l4WideCivic', 'slate', 'oswald-sourcesans', 'Town hall meeting Facebook cover', ['topic:politics', 'town hall', 'community meeting', 'local government'], {
    kicker: 'Riverton Town Council', head: 'Town hall: the new library', sub: 'Ask questions, see the plans, have your say', date: 'Tue 18 Nov · 6 PM',
  }),
  fc('fc4l-civic-drive', 'l4WideCivic', 'coral', 'oswald-sourcesans', 'Voter registration drive Facebook event cover', ['topic:politics', 'topic:nonprofit', 'voter drive', 'volunteers', 'civic'], {
    kicker: 'Volunteers needed', head: 'Register 1,000 new voters', sub: 'Saturday stalls at the market & the college', date: 'Sat 11 Oct · 10 AM',
  }, 'fb-event'),
  li('li4l-civic-policy', 'l4WideCivic', 'sky', 'oswald-sourcesans', 'Civic nonprofit LinkedIn banner', ['topic:politics', 'topic:nonprofit', 'civic engagement', 'policy', 'nonprofit'], {
    kicker: 'Open Ballot Project', head: 'Clear facts for every voter', sub: 'Nonpartisan guides to local elections',
  }),
  em('em4l-civic-guide', 'l4WideCivic', 'mint', 'oswald-sourcesans', 'Voter guide email header', ['topic:politics', 'voter guide', 'election newsletter', 'civic'], {
    kicker: 'Open Ballot · Issue 7', head: 'Your ballot, explained', date: '3 November',
  }),

  /* Schedule */
  yb('yb4l-sched-study', 'l4WideSchedule', 'sky', 'grotesk-plex', 'Study channel YouTube banner (weekly schedule)', ['topic:education', 'study with me', 'study channel', 'upload schedule'], {
    kicker: 'Study with me · live', head: 'Quiet Desk', items: ['Mon|7 PM', 'Tue|Off', 'Wed|7 PM', 'Thu|Off', 'Fri|7 PM', 'Sat|10 AM', 'Sun|Off'],
  }),
  yb('yb4l-sched-fitness', 'l4WideSchedule', 'sunshine', 'anton-roboto', 'Fitness channel YouTube banner (schedule)', ['topic:fitness', 'workout videos', 'home workout', 'upload schedule'], {
    kicker: 'New workouts weekly', head: 'Move Daily', items: ['Mon|HIIT', 'Wed|Core', 'Fri|Full body', 'Sun|Stretch'], labels: { hf: 'cond' },
  }),
  fc('fc4l-sched-stream', 'l4WideSchedule', 'dusk', 'grotesk-plex', 'Stream schedule Facebook cover', ['topic:gaming', 'stream schedule', 'live stream', 'streamer'], {
    kicker: 'Live on all platforms', head: 'PixelFox schedule', items: ['Mon|7 PM', 'Tue|Rest', 'Wed|7 PM', 'Thu|Rest', 'Fri|9 PM', 'Sat|2 PM', 'Sun|Rest'],
  }),
  xh('xh4l-sched-podcast', 'l4WideSchedule', 'paper', 'dmserif-dmsans', 'Podcast X header (episode schedule)', ['topic:music', 'podcast', 'episode schedule', 'audio show'], {
    kicker: 'New episodes', head: 'Low Hum Radio', items: ['Mon|Interview', 'Wed|Listening', 'Fri|Mailbag'],
  }),

  /* Faith */
  fc('fc4l-faith-church', 'l4WideFaith', 'ivory', 'cinzel-garamond', 'Church Facebook cover (arched windows)', ['topic:religion', 'church', 'sunday service', 'worship', 'faith community'], {
    kicker: 'Hillside Chapel', head: 'All are welcome here', sub: 'Sunday worship 10 AM · Kids’ church · Coffee after',
  }),
  fc('fc4l-faith-community', 'l4WideFaith', 'royal', 'cinzel-garamond', 'Faith community Facebook cover (night arches)', ['topic:religion', 'prayer group', 'community', 'interfaith'], {
    kicker: 'Riverside Faith Community', head: 'A place to pray & belong', sub: 'Evening prayer daily 7 PM · Study circle Thursdays',
  }),
  yb('yb4l-faith-sermons', 'l4WideFaith', 'forest', 'cinzel-garamond', 'Sermons YouTube channel art', ['topic:religion', 'sermons', 'church online', 'worship stream'], {
    kicker: 'Live every Sunday 10 AM', head: 'Hillside Chapel Online', sub: 'Sermons · worship · reflections',
  }),
  xh('xh4l-faith-ministry', 'l4WideFaith', 'paper', 'tiro-cormorant', 'Youth ministry X header', ['topic:religion', 'topic:kids', 'youth ministry', 'youth group', 'church'], {
    kicker: 'Hillside Youth', head: 'Faith, friends & Friday nights', sub: 'Ages 11–18 · Fridays 7 PM',
  }),
  li('li4l-faith-chaplain', 'l4WideFaith', 'stone', 'cormorant-vibes', 'Hospital chaplain LinkedIn banner', ['topic:religion', 'topic:health', 'chaplain', 'pastoral care', 'spiritual care'], {
    kicker: 'Spiritual care · Northgate Hospital', head: 'Rev. Samuel Adeyemi', sub: 'Listening, prayer and care for every faith and none',
  }),

  /* Memorial */
  fc('fc4l-mem-ruth', 'l4WideMemorial', 'stone', 'tiro-cormorant', 'In loving memory Facebook cover (olive branch)', ['topic:memorial', 'in loving memory', 'memorial page', 'tribute', 'remembrance'], {
    kicker: 'In loving memory', head: 'Ruth Alder', head2: '1941 – 2026', sub: 'Gardener, teacher, the best listener on Maple Street',
  }),
  fc('fc4l-mem-celebration', 'l4WideMemorial', 'ivory', 'cormorant-vibes', 'Celebration of life Facebook event cover', ['topic:memorial', 'celebration of life', 'memorial service', 'funeral'], {
    kicker: 'A celebration of life', head: 'Thomas Byrne', head2: 'Saturday 22 November · 2 PM', sub: 'Harbour Hall, Westmouth · all who knew him are welcome',
  }, 'fb-event'),
  xh('xh4l-mem-tribute', 'l4WideMemorial', 'midnight', 'tiro-cormorant', 'Memorial tribute X header (candle)', ['topic:memorial', 'tribute', 'remembrance', 'condolence'], {
    kicker: 'Forever in our hearts', head: 'Amara Osei', head2: '1958 – 2026', sub: 'Doctor, mentor and friend to so many',
  }),
  xh('xh4l-mem-remember', 'l4WideMemorial', 'paper', 'cinzel-garamond', 'Remembrance day X header', ['topic:memorial', 'remembrance day', 'memorial day', 'we remember'], {
    kicker: '11 November', head: 'We remember', head2: 'Two minutes of silence · 11 AM', sub: 'Riverton Memorial Garden',
  }),

  /* Film strip */
  li('li4l-film-photographer', 'l4WideFilm', 'paper', 'dmserif-dmsans', 'Photographer LinkedIn banner (duotone film strip)', ['topic:travel', 'photographer', 'photography', 'portfolio'], {
    kicker: 'Mira Holm · Photographer', head: 'Places, light & people', sub: 'Editorial & travel commissions', labels: { photos: 'city,mountain,beach', duo: '#1c1917|#f2e6d0' },
  }),
  li('li4l-film-filmmaker', 'l4WideFilm', 'midnight', 'grotesk-plex', 'Filmmaker LinkedIn banner (film strip)', ['topic:music', 'filmmaker', 'video producer', 'documentary'], {
    kicker: 'Documentary filmmaker', head: 'Kenji Morales', labels: { photos: 'night,city,nature', duo: '#0f172a|#ffd6a5' },
  }),
  xh('xh4l-film-travel', 'l4WideFilm', 'coral', 'dmserif-dmsans', 'Travel blogger X header (film strip)', ['topic:travel', 'travel blogger', 'wanderlust', 'film photography'], {
    kicker: 'Notes from the road', head: 'Saltwater Diaries', labels: { photos: 'beach,travel,mountain', duo: '#3b0d0c|#ffe2d6' },
  }),
  xh('xh4l-film-food', 'l4WideFilm', 'terracotta', 'playfair-lato', 'Food blogger X header (film strip)', ['topic:food', 'food blogger', 'recipes', 'food photography'], {
    kicker: 'Weeknight recipes', head: 'The Long Table', labels: { photos: 'food,bakery,coffee', duo: '#3d2314|#f8e6cf' },
  }),
  yb('yb4l-film-cinema', 'l4WideFilm', 'stone', 'playfair-lato', 'Film review YouTube channel art (film strip)', ['topic:music', 'film reviews', 'cinema', 'movie channel'], {
    kicker: 'Reviews every Friday', head: 'Second Reel', sub: 'Old films, new eyes', labels: { photos: 'night,city,festival,nature,music', duo: '#1c1917|#e7e5e4' },
  }),

  /* Ticker */
  xh('xh4l-ticker-local', 'l4WideTicker', 'mono', 'grotesk-plex', 'Local news X header (ticker)', ['topic:news', 'local news', 'breaking news', 'newsroom'], {
    kicker: 'Live', head: 'Riverton Today', sub: 'Local news, weather & traffic', labels: { ticker: 'Today' }, items: ['Bridge works end Friday', 'Market moves to Sundays'],
  }),
  xh('xh4l-ticker-science', 'l4WideTicker', 'sky', 'grotesk-plex', 'Science news X header (ticker)', ['topic:science', 'topic:news', 'science news', 'research updates'], {
    kicker: 'New', head: 'Curious Lab Weekly', sub: 'Space, climate & the human body', labels: { ticker: 'This week' }, items: ['Kestrel-2 passes Mars', 'Bees can count'],
  }),
  fc('fc4l-ticker-radio', 'l4WideTicker', 'crimson', 'grotesk-plex', 'Community radio Facebook cover (ticker)', ['topic:news', 'topic:music', 'community radio', 'on air'], {
    kicker: 'On air', head: 'Harbour FM 98.4', sub: 'Local voices, 24 hours a day', labels: { ticker: 'Next up' }, items: ['Breakfast Show 7 AM', 'Folk Hour 8 PM'],
  }),
  li('li4l-ticker-anchor', 'l4WideTicker', 'slate', 'grotesk-plex', 'News presenter LinkedIn banner (ticker)', ['topic:news', 'news anchor', 'presenter', 'broadcast journalist'], {
    kicker: 'On air', head: 'Hannah Lindqvist', sub: 'Evening news presenter · Lakeview TV', labels: { ticker: 'Weeknights' }, items: ['Live 6 PM', 'Weekend 8 PM'],
  }),
];
