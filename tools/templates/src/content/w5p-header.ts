/** W5-P LinkedIn banners, X headers and podcast covers. People, companies, shows and contacts are fictional. */
import type { Entry } from '../catalog.ts';
import { mk } from './w5p-tags.ts';

const l = mk('linkedin-banner', ['personal brand', 'profile background']);
const x = mk('x-header', ['profile header', 'personal brand']);
const p = mk('podcast-cover', ['podcast logo', 'episode art', 'square']);

export const W5P_HEADER: Entry[] = [
  // ---- p5LiSkills
  l('li5p-skills-designer', 'p5LiSkills', 'paper', 'grotesk-plex', 'Product Designer Skills LinkedIn Banner', ['business', 'technology'], ['designer', 'ux designer', 'skills', 'portfolio'], { kicker: 'Product designer', head: 'Making *complex* things feel simple', items: ['UX research', 'Design systems', 'Prototyping'] }),
  l('li5p-skills-dev', 'p5LiSkills', 'midnight', 'grotesk-plex', 'Software Developer Skills LinkedIn Banner', 'technology', ['developer', 'software engineer', 'skills'], { kicker: 'Full-stack developer', head: 'I build *fast*, friendly web apps', items: ['TypeScript', 'APIs', 'Accessibility'] }),
  l('li5p-skills-nurse', 'p5LiSkills', 'ocean', 'grotesk-plex', 'Nurse Professional LinkedIn Banner', 'health', ['nurse', 'healthcare', 'skills'], { kicker: 'Registered nurse', head: 'Calm care on *busy* wards', items: ['Paediatrics', 'Triage', 'Mentoring'] }),
  l('li5p-skills-marketer', 'p5LiSkills', 'coral', 'grotesk-plex', 'Marketing Manager Skills LinkedIn Banner', 'marketing', ['marketing manager', 'growth', 'skills'], { kicker: 'Marketing lead', head: 'Stories that *move* numbers', items: ['Content', 'Email', 'Analytics'] }),
  l('li5p-skills-teacher', 'p5LiSkills', 'sunshine', 'grotesk-plex', 'Teacher Profile LinkedIn Banner', 'education', ['teacher', 'educator', 'skills'], { kicker: 'Science teacher', head: 'Curious classrooms, *every* day', items: ['STEM', 'Curriculum', 'EdTech'] }),
  l('li5p-skills-data', 'p5LiSkills', 'lavender', 'grotesk-plex', 'Data Analyst Skills LinkedIn Banner', ['technology', 'business'], ['data analyst', 'analytics', 'skills'], { kicker: 'Data analyst', head: 'Clear *answers* from messy data', items: ['SQL', 'Dashboards', 'Forecasting'] }),

  // ---- p5LiStats
  l('li5p-stats-consult', 'p5LiStats', 'slate', 'jakarta-jakarta', 'Consultant Results LinkedIn Banner', 'business', ['consultant', 'results', 'numbers'], { kicker: 'Operations consultant', head: 'Leaner teams, *happier* customers', stats: [{ v: '12', l: 'Years' }, { v: '80+', l: 'Clients' }, { v: '30%', l: 'Avg. savings' }] }),
  l('li5p-stats-realtor', 'p5LiStats', 'stone', 'jakarta-jakarta', 'Realtor Numbers LinkedIn Banner', 'real-estate', ['realtor', 'real estate agent', 'numbers'], { kicker: 'Lakeview realtor', head: 'Helping families find *home*', stats: [{ v: '600+', l: 'Homes sold' }, { v: '14', l: 'Years' }, { v: '4.9', l: 'Rating' }] }),
  l('li5p-stats-coach', 'p5LiStats', 'forest', 'jakarta-jakarta', 'Career Coach Numbers LinkedIn Banner', 'business', ['career coach', 'mentor', 'numbers'], { kicker: 'Career coach', head: 'Your next role, on *purpose*', stats: [{ v: '400', l: 'Coached' }, { v: '9', l: 'Years' }, { v: '92%', l: 'Hired' }] }),
  l('li5p-stats-trainer', 'p5LiStats', 'lime', 'jakarta-jakarta', 'Personal Trainer Stats LinkedIn Banner', 'fitness', ['personal trainer', 'coach', 'numbers'], { kicker: 'Strength coach', head: 'Strong habits for *busy* people', stats: [{ v: '1,200', l: 'Sessions' }, { v: '7', l: 'Years' }, { v: '150', l: 'Clients' }] }),
  l('li5p-stats-founder', 'p5LiStats', 'royal', 'jakarta-jakarta', 'Startup Founder Stats LinkedIn Banner', ['business', 'technology'], ['founder', 'startup', 'numbers'], { kicker: 'Founder, Tidepool Apps', head: 'Small tools, *big* time savings', stats: [{ v: '3', l: 'Products' }, { v: '40K', l: 'Users' }, { v: '25', l: 'Team' }] }),
  l('li5p-stats-writer', 'p5LiStats', 'ivory', 'jakarta-jakarta', 'Writer Portfolio Stats LinkedIn Banner', ['business', 'news'], ['writer', 'journalist', 'numbers'], { kicker: 'Freelance writer', head: 'Words that *earn* attention', stats: [{ v: '300+', l: 'Articles' }, { v: '2', l: 'Books' }, { v: '10', l: 'Years' }] }),

  // ---- p5LiPhoto
  l('li5p-photo-architect', 'p5LiPhoto', 'paper', 'dmserif-dmsans', 'Architect Photo LinkedIn Banner', 'real-estate', ['architect', 'architecture', 'photo banner'], { kicker: 'Architect', head: 'Buildings that age *well*', sub: 'Housing, schools and libraries', web: 'halden.example', labels: { photo: 'city' } }),
  l('li5p-photo-chef', 'p5LiPhoto', 'terracotta', 'dmserif-dmsans', 'Chef Photo LinkedIn Banner', 'food', ['chef', 'restaurant', 'photo banner'], { kicker: 'Head chef', head: 'Seasonal food, *done* simply', sub: 'Menus, private dining and classes', web: 'tomaskitchen.example', labels: { photo: 'food' } }),
  l('li5p-photo-photog', 'p5LiPhoto', 'mono', 'dmserif-dmsans', 'Photographer Photo LinkedIn Banner', 'lifestyle', ['photographer', 'portfolio', 'photo banner'], { kicker: 'Photographer', head: 'Places, light and *people*', sub: 'Editorial and brand commissions', web: 'lenafoto.example', labels: { photo: 'mountain' } }),
  l('li5p-photo-agent', 'p5LiPhoto', 'ocean', 'dmserif-dmsans', 'Travel Advisor Photo LinkedIn Banner', 'travel', ['travel advisor', 'tourism', 'photo banner'], { kicker: 'Travel advisor', head: 'Trips planned *around* you', sub: 'Families, honeymoons and groups', phone: '+1 555 0139', labels: { photo: 'beach' } }),
  l('li5p-photo-tech', 'p5LiPhoto', 'midnight', 'dmserif-dmsans', 'Tech Lead Photo LinkedIn Banner', 'technology', ['engineering manager', 'tech lead', 'photo banner'], { kicker: 'Engineering manager', head: 'Healthy teams ship *better*', sub: 'Platform, reliability, mentoring', labels: { photo: 'tech' } }),
  l('li5p-photo-florist', 'p5LiPhoto', 'blush', 'dmserif-dmsans', 'Florist Owner Photo LinkedIn Banner', ['business', 'nature'], ['florist', 'small business owner', 'photo banner'], { kicker: 'Owner, Petal & Stem', head: 'Flowers for every *chapter*', sub: 'Weddings, events and subscriptions', web: 'petalandstem.example', labels: { photo: 'flowers' } }),

  // ---- p5LiHiring
  l('li5p-hire-tech', 'p5LiHiring', 'royal', 'anton-roboto', 'We Are Hiring Tech LinkedIn Banner', ['business', 'technology'], ['hiring', 'we are hiring', 'recruitment', 'jobs'], { head: 'We\'re *hiring*', items: ['Frontend', 'Design', 'Support'], web: 'tidepool.example/jobs' }),
  l('li5p-hire-retail', 'p5LiHiring', 'coral', 'anton-roboto', 'Retail Hiring LinkedIn Banner', 'business', ['hiring', 'retail jobs', 'recruitment'], { head: 'Join our *team*', items: ['Store lead', 'Sales', 'Stock'], web: 'linenandclay.example/careers' }),
  l('li5p-hire-health', 'p5LiHiring', 'ocean', 'anton-roboto', 'Clinic Hiring LinkedIn Banner', ['health', 'business'], ['hiring', 'healthcare jobs', 'recruitment'], { head: 'Now *hiring*', items: ['Nurses', 'Reception', 'Vet techs'], web: 'willowvet.example/jobs' }),
  l('li5p-hire-cafe', 'p5LiHiring', 'terracotta', 'anton-roboto', 'Cafe Hiring LinkedIn Banner', ['food', 'business'], ['hiring', 'hospitality jobs', 'recruitment'], { head: 'Baristas *wanted*', items: ['Full time', 'Weekends'], web: 'morningritual.example' }),
  l('li5p-hire-agency', 'p5LiHiring', 'midnight', 'anton-roboto', 'Agency Hiring LinkedIn Banner', ['marketing', 'business'], ['hiring', 'agency jobs', 'creative jobs'], { head: 'Come *build* with us', items: ['Copywriter', 'Motion', 'PM'], web: 'grid-theory.example' }),
  l('li5p-hire-school', 'p5LiHiring', 'forest', 'anton-roboto', 'School Hiring LinkedIn Banner', ['education', 'business'], ['hiring', 'teaching jobs', 'school'], { head: 'Teach with *us*', items: ['Maths', 'Science', 'Assistants'], web: 'maple.example/jobs' }),

  // ---- p5LiPath
  l('li5p-path-designer', 'p5LiPath', 'paper', 'grotesk-plex', 'Career Timeline Designer LinkedIn Banner', 'business', ['career timeline', 'designer', 'experience'], { kicker: 'Senior designer', head: 'Ten years of *useful* design', items: ['2016:Junior designer', '2019:UI designer', '2022:Lead designer', 'Now:Design manager'] }),
  l('li5p-path-engineer', 'p5LiPath', 'midnight', 'grotesk-plex', 'Career Timeline Engineer LinkedIn Banner', 'technology', ['career timeline', 'engineer', 'experience'], { kicker: 'Staff engineer', head: 'From *intern* to staff', items: ['2015:Intern', '2018:Engineer', '2021:Senior', 'Now:Staff'] }),
  l('li5p-path-nurse', 'p5LiPath', 'mint', 'grotesk-plex', 'Career Timeline Nurse LinkedIn Banner', 'health', ['career timeline', 'nursing', 'experience'], { kicker: 'Nurse practitioner', head: 'A career in *care*', items: ['2012:Student nurse', '2015:Staff nurse', '2020:Charge nurse', 'Now:Practitioner'] }),
  l('li5p-path-chef', 'p5LiPath', 'terracotta', 'grotesk-plex', 'Career Timeline Chef LinkedIn Banner', 'food', ['career timeline', 'chef', 'experience'], { kicker: 'Chef and owner', head: 'Every kitchen taught *me*', items: ['2010:Prep cook', '2014:Sous chef', '2019:Head chef', 'Now:Owner'] }),
  l('li5p-path-teacher', 'p5LiPath', 'sky', 'grotesk-plex', 'Career Timeline Teacher LinkedIn Banner', 'education', ['career timeline', 'teacher', 'experience'], { kicker: 'Head of science', head: 'Teaching, *learning*, leading', items: ['2013:Trainee', '2016:Teacher', '2021:Head of year', 'Now:Head of science'] }),
  l('li5p-path-finance', 'p5LiPath', 'slate', 'grotesk-plex', 'Career Timeline Finance LinkedIn Banner', 'finance', ['career timeline', 'finance', 'experience'], { kicker: 'Finance director', head: 'Numbers with a *story*', items: ['2011:Analyst', '2015:Accountant', '2019:Controller', 'Now:Director'] }),

  // ================= X headers =================
  // ---- p5XTicker
  x('xh5p-ticker-designer', 'p5XTicker', 'sunshine', 'anton-roboto', 'Kinetic Type Designer X Header', ['business', 'bold'], ['designer', 'kinetic type', 'typography'], { kicker: 'Graphic designer', head: 'Bold ideas, *clean* execution', handle: '@maya.designs', web: 'maya.example', labels: { word: 'DESIGN' } }),
  x('xh5p-ticker-coder', 'p5XTicker', 'midnight', 'grotesk-plex', 'Kinetic Type Developer X Header', 'technology', ['developer', 'kinetic type', 'coding'], { kicker: 'Open-source dev', head: 'Shipping small tools *daily*', handle: '@commitdaily', labels: { word: 'BUILD' } }),
  x('xh5p-ticker-writer', 'p5XTicker', 'coral', 'anton-roboto', 'Kinetic Type Writer X Header', ['news', 'bold'], ['writer', 'newsletter', 'kinetic type'], { kicker: 'Writer', head: 'Essays on cities and *slow* life', handle: '@slowcity', labels: { word: 'WRITE' } }),
  x('xh5p-ticker-coach', 'p5XTicker', 'lime', 'anton-roboto', 'Kinetic Type Fitness Coach X Header', 'fitness', ['fitness coach', 'kinetic type', 'motivation'], { kicker: 'Strength coach', head: 'Lift, rest, *repeat*', handle: '@ironyard', labels: { word: 'MOVE' } }),
  x('xh5p-ticker-music', 'p5XTicker', 'dusk', 'anton-roboto', 'Kinetic Type Musician X Header', 'music', ['musician', 'band', 'kinetic type'], { kicker: 'New single out now', head: 'Low Tide', sub: 'Acoustic sessions, one take', handle: '@lowtide', labels: { word: 'LISTEN' } }),
  x('xh5p-ticker-news', 'p5XTicker', 'crimson', 'anton-roboto', 'Kinetic Type News X Header', 'news', ['news account', 'local news', 'kinetic type'], { kicker: 'Local news, daily', head: 'Riverton *Today*', handle: '@rivertontoday', labels: { word: 'NEWS' } }),

  // ---- p5XOrbs
  x('xh5p-orbs-ai', 'p5XOrbs', 'midnight', 'jakarta-jakarta', 'Gradient Orbs Tech X Header', 'technology', ['gradient', 'tech founder', 'glass'], { kicker: 'Founder, Tidepool', head: 'Calm software for *busy* teams', handle: '@tidepool', web: 'tidepool.example' }),
  x('xh5p-orbs-creator', 'p5XOrbs', 'lavender', 'jakarta-jakarta', 'Gradient Orbs Creator X Header', 'lifestyle', ['gradient', 'content creator', 'glass'], { kicker: 'Creator', head: 'Soft mornings and *slow* living', handle: '@softmornings' }),
  x('xh5p-orbs-design', 'p5XOrbs', 'paper', 'jakarta-jakarta', 'Gradient Orbs Designer X Header', ['business', 'minimal'], ['gradient', 'brand designer', 'glass'], { kicker: 'Brand designer', head: 'Identity systems with *warmth*', handle: '@studiokiln', web: 'kiln.example' }),
  x('xh5p-orbs-music', 'p5XOrbs', 'dusk', 'jakarta-jakarta', 'Gradient Orbs Music Producer X Header', 'music', ['gradient', 'music producer', 'glass'], { kicker: 'Producer', head: 'Late-night *beats*', handle: '@neoncoast' }),
  x('xh5p-orbs-health', 'p5XOrbs', 'mint', 'jakarta-jakarta', 'Gradient Orbs Wellness X Header', 'health', ['gradient', 'wellness coach', 'glass'], { kicker: 'Wellness coach', head: 'Tiny habits, *real* change', handle: '@stillpoint' }),
  x('xh5p-orbs-finance', 'p5XOrbs', 'emerald', 'jakarta-jakarta', 'Gradient Orbs Finance X Header', 'finance', ['gradient', 'finance educator', 'glass'], { kicker: 'Money educator', head: 'Plain-English *money* tips', sub: 'General information, not advice', handle: '@plainmoney' }),

  // ---- p5XLetter
  x('xh5p-letter-weekly', 'p5XLetter', 'paper', 'playfair-lato', 'Newsletter Subscribe X Header', ['news', 'business'], ['newsletter', 'subscribe', 'email list'], { kicker: 'Weekly letter', head: 'Sunday *Margins*', sub: 'Books, cities and small joys', cta: 'Subscribe free' }),
  x('xh5p-letter-tech', 'p5XLetter', 'sky', 'playfair-lato', 'Tech Newsletter X Header', 'technology', ['newsletter', 'tech digest', 'subscribe'], { kicker: 'Every Tuesday', head: 'The Byte *Brief*', sub: 'Five tech stories in five minutes', cta: 'Join 20,000 readers' }),
  x('xh5p-letter-food', 'p5XLetter', 'coral', 'playfair-lato', 'Recipe Newsletter X Header', 'food', ['newsletter', 'recipes', 'subscribe'], { kicker: 'Recipe letter', head: 'Supper *Club*', sub: 'One easy dinner every Friday', cta: 'Get the recipes' }),
  x('xh5p-letter-money', 'p5XLetter', 'mint', 'playfair-lato', 'Money Newsletter X Header', 'finance', ['newsletter', 'personal finance', 'subscribe'], { kicker: 'Monthly money notes', head: 'Plain *Money*', sub: 'General information, not advice', cta: 'Subscribe' }),
  x('xh5p-letter-design', 'p5XLetter', 'lavender', 'playfair-lato', 'Design Newsletter X Header', 'business', ['newsletter', 'design inspiration', 'subscribe'], { kicker: 'For designers', head: 'Grid *Notes*', sub: 'Layouts, type and tools each week', cta: 'Read the latest' }),
  x('xh5p-letter-local', 'p5XLetter', 'terracotta', 'playfair-lato', 'Local Events Newsletter X Header', ['news', 'lifestyle'], ['newsletter', 'local events', 'subscribe'], { kicker: 'What\'s on', head: 'Riverton *Weekend*', sub: 'Markets, gigs and free things to do', cta: 'Sign up' }),

  // ---- p5XBlueprint
  x('xh5p-bp-engineer', 'p5XBlueprint', 'midnight', 'grotesk-plex', 'Blueprint Engineer X Header', ['technology', 'science'], ['engineer', 'blueprint', 'technical drawing'], { kicker: 'Mechanical engineer', head: 'Making things *that* work', handle: '@tolerance', labels: { dim: 'Ø 300 mm' } }),
  x('xh5p-bp-architect', 'p5XBlueprint', 'slate', 'grotesk-plex', 'Blueprint Architect X Header', 'real-estate', ['architect', 'blueprint', 'technical drawing'], { kicker: 'Architect', head: 'Plans for *better* homes', handle: '@haldenbook', labels: { dim: '12.4 m', bg: '#0f3554' } }),
  x('xh5p-bp-maker', 'p5XBlueprint', 'ocean', 'grotesk-plex', 'Blueprint Maker X Header', ['technology', 'lifestyle'], ['maker', 'woodworking', 'blueprint'], { kicker: 'Maker & woodworker', head: 'Measure twice, *build* once', handle: '@sawdustsundays', labels: { dim: '600 × 400', bg: '#1d3f5e' } }),
  x('xh5p-bp-robotics', 'p5XBlueprint', 'royal', 'grotesk-plex', 'Blueprint Robotics X Header', ['technology', 'education'], ['robotics', 'stem club', 'blueprint'], { kicker: 'School robotics club', head: 'Team *Gearbox*', handle: '@teamgearbox', labels: { dim: 'Ø 80', bg: '#1a2a6c' } }),
  x('xh5p-bp-science', 'p5XBlueprint', 'sky', 'grotesk-plex', 'Blueprint Science Communicator X Header', 'science', ['science communicator', 'physics', 'blueprint'], { kicker: 'Physics explained', head: 'How things *really* move', handle: '@whyitworks', labels: { dim: 'r = 1.5 m', bg: '#133a63' } }),
  x('xh5p-bp-cars', 'p5XBlueprint', 'crimson', 'grotesk-plex', 'Blueprint Car Restoration X Header', ['technology', 'retro'], ['car restoration', 'garage', 'blueprint'], { kicker: 'Classic car restorer', head: 'Rust to *road*', handle: '@rusttoroad', labels: { dim: 'Ø 15 in', bg: '#22314f', line: '#ffd9c2' } }),

  // ---- p5XStripes
  x('xh5p-stripes-artist', 'p5XStripes', 'paper', 'poppins-dmsans', 'Colour Stripes Artist X Header', ['lifestyle', 'bold'], ['artist', 'illustrator', 'colour stripes'], { kicker: 'Illustrator', head: 'Colour, shape and *joy*', handle: '@kenjimorales', labels: { sticker: 'Commissions open' } }),
  x('xh5p-stripes-podcast', 'p5XStripes', 'royal', 'poppins-dmsans', 'Colour Stripes Podcast X Header', 'music', ['podcast', 'host', 'colour stripes'], { kicker: 'Podcast host', head: 'Kitchen Table *Talks*', handle: '@kitchentable', labels: { sticker: 'New ep Mon' } }),
  x('xh5p-stripes-teacher', 'p5XStripes', 'sunshine', 'poppins-dmsans', 'Colour Stripes Teacher X Header', 'education', ['teacher', 'education', 'colour stripes'], { kicker: 'Year 3 teacher', head: 'Reading, maths and *messy* science', handle: '@msholm', labels: { sticker: 'Say hi', bars: '#c81e4a|#1a1a1a|#2563eb|#ffffff|#c81e4a' } }),
  x('xh5p-stripes-shop', 'p5XStripes', 'coral', 'poppins-dmsans', 'Colour Stripes Small Shop X Header', 'ecommerce', ['small shop', 'handmade', 'colour stripes'], { kicker: 'Handmade ceramics', head: 'Mugs with *character*', web: 'kiln.example', labels: { sticker: 'Shop open' } }),
  x('xh5p-stripes-gamer', 'p5XStripes', 'lime', 'poppins-dmsans', 'Colour Stripes Gamer X Header', 'gaming', ['gamer', 'streamer', 'colour stripes'], { kicker: 'Variety streamer', head: 'Cozy games, *loud* laughs', handle: '@pixelpath', labels: { sticker: 'Live Tue', bars: '#a3e635|#22d3ee|#f472b6|#facc15|#a3e635' } }),
  x('xh5p-stripes-retro', 'p5XStripes', 'terracotta', 'poppins-dmsans', 'Seventies Stripes Retro X Header', 'retro', ['retro', 'vintage', '70s stripes'], { kicker: 'Vintage finds', head: 'Second *Stitch*', handle: '@secondstitch', labels: { sticker: 'Far out', bars: '#9a3412|#ea580c|#f59e0b|#fcd34d|#9a3412' } }),

  // ================= Podcast covers =================
  // ---- p5PodVinyl
  p('pod5p-vinyl-music', 'p5PodVinyl', 'dusk', 'playfair-lato', 'Vinyl Record Music Podcast Cover', 'music', ['music podcast', 'vinyl', 'album stories'], { kicker: 'A music podcast', head: 'B-Side Stories', sub: 'The songs *behind* the hits', name: 'with Juno Park' }),
  p('pod5p-vinyl-history', 'p5PodVinyl', 'paper', 'playfair-lato', 'Vinyl Record History Podcast Cover', ['education', 'retro'], ['history podcast', 'vinyl', 'storytelling'], { kicker: 'Weekly history', head: 'Long Ago Gazette', sub: 'History, *one* object at a time', name: 'with Dr. Ada Moss' }),
  p('pod5p-vinyl-jazz', 'p5PodVinyl', 'midnight', 'playfair-lato', 'Vinyl Jazz Podcast Cover', ['music', 'elegant'], ['jazz podcast', 'vinyl', 'music history'], { kicker: 'Late-night jazz', head: 'Blue Hour Sessions', sub: 'Records worth *staying* up for', name: 'with Theo Banks' }),
  p('pod5p-vinyl-film', 'p5PodVinyl', 'crimson', 'playfair-lato', 'Vinyl Soundtrack Film Podcast Cover', ['music', 'retro'], ['film podcast', 'soundtracks', 'vinyl'], { kicker: 'Film music', head: 'Score & Screen', sub: 'Great soundtracks, *decoded*', name: 'with Mira Cole' }),

  // ---- p5PodType
  p('pod5p-type-business', 'p5PodType', 'sunshine', 'anton-roboto', 'Big Type Business Podcast Cover', 'business', ['business podcast', 'big type', 'entrepreneur'], { kicker: 'Weekly podcast', head: 'Small|Shop|*Big* Wins', name: 'Hosted by Priya Castell' }),
  p('pod5p-type-true', 'p5PodType', 'mono', 'anton-roboto', 'Big Type Mystery Podcast Cover', ['news', 'bold'], ['mystery podcast', 'investigation', 'big type'], { kicker: 'Fiction series', head: 'The|Quiet|*Case*', name: 'An audio drama in 8 parts' }),
  p('pod5p-type-health', 'p5PodType', 'mint', 'anton-roboto', 'Big Type Health Podcast Cover', 'health', ['health podcast', 'wellbeing', 'big type'], { kicker: 'Health, simply', head: 'Body|Notes|*Daily*', name: 'with Dr. Lena Brooks', labels: { icon: 'lucide:heart' } }),
  p('pod5p-type-comedy', 'p5PodType', 'candy', 'anton-roboto', 'Big Type Comedy Podcast Cover', 'humor', ['comedy podcast', 'funny', 'big type'], { kicker: 'Comedy chat', head: 'Mostly|*Nonsense*|Hour', name: 'Sam & Jo' }),

  // ---- p5PodSignal
  p('pod5p-signal-tech', 'p5PodSignal', 'midnight', 'grotesk-plex', 'Broadcast Signal Tech Podcast Cover', 'technology', ['tech podcast', 'broadcast', 'signal'], { kicker: 'Tech talk', head: 'Signal *Boost*', name: 'Weekly with Ash Tanaka' }),
  p('pod5p-signal-news', 'p5PodSignal', 'crimson', 'grotesk-plex', 'Broadcast Signal News Podcast Cover', 'news', ['news podcast', 'daily briefing', 'signal'], { kicker: 'Daily briefing', head: 'On The *Hour*', name: 'Ten minutes, every morning' }),
  p('pod5p-signal-science', 'p5PodSignal', 'royal', 'grotesk-plex', 'Broadcast Signal Science Podcast Cover', 'science', ['science podcast', 'space', 'signal'], { kicker: 'Science stories', head: 'Deep *Field*', name: 'with Kestrel Lab', labels: { icon: 'lucide:radio' } }),
  p('pod5p-signal-sports', 'p5PodSignal', 'forest', 'grotesk-plex', 'Broadcast Signal Sports Podcast Cover', 'fitness', ['sports podcast', 'match talk', 'signal'], { kicker: 'Sports talk', head: 'Full *Time*', name: 'After every match day' }),

  // ---- p5PodDuo
  p('pod5p-duo-friends', 'p5PodDuo', 'coral', 'fredoka-nunito', 'Two Hosts Friends Podcast Cover', ['lifestyle', 'humor'], ['co-hosts', 'chat podcast', 'photo frame'], { kicker: 'New every Monday', head: 'Two *Coffees* In', name: 'with Ana & Rui' }),
  p('pod5p-duo-parenting', 'p5PodDuo', 'sky', 'fredoka-nunito', 'Two Hosts Parenting Podcast Cover', 'kids', ['parenting podcast', 'co-hosts', 'photo frame'], { kicker: 'Parenting, honestly', head: 'Nap Time *Notes*', name: 'with Kim & Dee' }),
  p('pod5p-duo-money', 'p5PodDuo', 'emerald', 'fredoka-nunito', 'Two Hosts Money Podcast Cover', 'finance', ['money podcast', 'couples', 'photo frame'], { kicker: 'Money for couples', head: 'Splitting *The* Bill', name: 'General info, not advice' }),
  p('pod5p-duo-film', 'p5PodDuo', 'dusk', 'fredoka-nunito', 'Two Hosts Movie Podcast Cover', 'music', ['movie podcast', 'film reviews', 'photo frame'], { kicker: 'Film reviews', head: 'Popcorn *Debate*', name: 'with Max & Leo' }),

  // ---- p5PodCassette
  p('pod5p-tape-mixtape', 'p5PodCassette', 'sunshine', 'fredoka-nunito', 'Cassette Mixtape Music Podcast Cover', ['music', 'retro'], ['mixtape', 'cassette', '90s music'], { kicker: 'Side A', head: 'Mixtape Memories', sub: 'Songs from the tapes we kept', name: 'with DJ Rosa' }),
  p('pod5p-tape-stories', 'p5PodCassette', 'blush', 'fredoka-nunito', 'Cassette Storytelling Podcast Cover', ['lifestyle', 'retro'], ['storytelling', 'cassette', 'oral history'], { kicker: 'Side B', head: 'Grandma Tapes', sub: 'Family stories, recorded at the kitchen table' }),
  p('pod5p-tape-skate', 'p5PodCassette', 'lime', 'fredoka-nunito', 'Cassette Skate Culture Podcast Cover', ['fitness', 'retro'], ['skate podcast', 'cassette', 'street culture'], { kicker: 'Vol. 2', head: 'Kickflip Radio', sub: 'Skate culture, music and stories', name: 'Hosted by Nico' }),
  p('pod5p-tape-learn', 'p5PodCassette', 'ocean', 'fredoka-nunito', 'Cassette Language Learning Podcast Cover', ['education', 'retro'], ['language podcast', 'cassette', 'learn english'], { kicker: 'Lesson tapes', head: 'Say It Slowly', sub: 'Easy English for everyday life' }),
];
