/**
 * W4-A: news & media + civic / politics templates (English). All outlets, places, people, parties and numbers are
 * fictional; civic templates are neutral (no real politicians or parties).
 */
import type { Entry } from '../catalog.ts';
import { def } from './def.ts';

const fb = def('facebook-post');
const ig = def('instagram-post');
const st = def('story');
const li = def('linkedin-post');
const xp = def('x-post');
const pin = def('pinterest-pin');
const N = ['topic:news', 'news', 'english'];
const P = ['topic:politics', 'civic', 'election', 'english'];

export const W4A_NEWS: Entry[] = [
  /* ---- breaking ---- */
  fb('fb4a-breaking-bridge', 'w4aBreaking', 'midnight', 'oswald-sourcesans', ['Breaking news post (city)', 'ব্রেকিং নিউজ পোস্ট (শহর)'], [...N, 'breaking', 'city'], 'en', {
    kicker: 'City desk', head: 'Harbour bridge opens *two months early*', sub: 'First cars crossed at 6 AM. The bridge is toll-free for its first week.', time: '07:42 AM',
    items: ['Ferry timetable unchanged', 'Cycle lane opens Friday', 'Dock Road diversions end tonight'], brand: 'Metro Pulse', handle: '@metropulse.example', labels: { photo: 'city' },
  }),
  ig('ig4a-breaking-storm', 'w4aBreaking', 'boishakh', 'bebas-inter', ['Breaking weather update', 'ব্রেকিং আবহাওয়া আপডেট'], [...N, 'breaking', 'weather'], 'en', {
    kicker: 'Weather alert', head: 'Coastal storm warning *lifted*', sub: 'Ferries resume at noon. Schools in Port Ellery reopen tomorrow.', time: '11:05 AM',
    items: ['Beaches stay closed until Sunday', 'Power restored to 94% of homes', 'Next update at 3 PM'], brand: 'Harbor Herald', handle: '@harborherald.example', labels: { photo: 'beach', flag: 'UPDATE' },
  }, 'ig-portrait'),
  st('st4a-breaking-transit', 'w4aBreaking', 'midnight', 'grotesk-plex', ['Breaking news story', 'ব্রেকিং নিউজ স্টোরি'], [...N, 'breaking', 'transport'], 'en', {
    kicker: 'Transport', head: 'Night trains return to the *Green Line*', sub: 'Services every 20 minutes from midnight to 5 AM, starting this Friday.', time: '09:15 PM',
    items: ['New late-night bus links', 'Fares unchanged', 'Station staff on every platform'], brand: 'Metro Pulse', handle: 'metropulse.example', labels: { photo: 'night' },
  }),
  xp('xp4a-breaking-library', 'w4aBreaking', 'boishakh', 'oswald-sourcesans', ['Breaking news X post', 'ব্রেকিং নিউজ এক্স পোস্ট'], [...N, 'breaking', 'community'], 'en', {
    kicker: 'Just in', head: 'Central library to stay open *24 hours* during exams', sub: 'The pilot runs for four weeks with extra study rooms and free coffee after 10 PM.', time: '02:30 PM',
    items: ['Student ID required after 10 PM', 'Quiet floors 3 and 4', 'Shuttle from campus every hour'], brand: 'Riverton Daily', handle: '@rivertondaily.example', labels: { photo: 'books' },
  }),
  li('li4a-breaking-merger', 'w4aBreaking', 'sky', 'jakarta-jakarta', ['Business news flash', 'বিজনেস নিউজ ফ্ল্যাশ'], [...N, 'breaking', 'business', 'topic:business'], 'en', {
    kicker: 'Markets', head: 'Northgate Savings and Lakeview Mutual agree to merge', sub: 'The combined lender will serve 1.2 million customers across the region.', time: '08:00 AM',
    items: ['No branch closures this year', 'Deal closes in Q3', 'Customers need to do nothing'], brand: 'Ledger Business', handle: 'ledgerbusiness.example', labels: { photo: 'city', flag: 'NEWS FLASH' },
  }),
  fb('fb4a-breaking-heat', 'w4aBreaking', 'crimson', 'anton-roboto', ['Heatwave alert post', 'তাপপ্রবাহ সতর্কতা পোস্ট'], [...N, 'breaking', 'weather', 'health'], 'en', {
    kicker: 'Heat advisory', head: 'Cooling centres open across the city *today*', sub: 'Temperatures will pass 38°C. Check on older neighbours and keep pets indoors.', time: '06:10 AM',
    items: ['12 cooling centres open 9 AM to 9 PM', 'Free water at all metro stations', 'Outdoor sports moved to evening'], brand: 'Civic Wire', handle: '@civicwire.example', labels: { photo: 'city', flag: 'ALERT' },
  }, 'fb-portrait'),

  /* ---- statement / quote ---- */
  fb('fb4a-statement-mayor', 'w4aStatement', 'paper', 'playfair-lato', ['Official statement quote card', 'অফিসিয়াল বিবৃতি কার্ড'], [...N, 'statement', 'quote'], 'en', {
    kicker: 'Statement', date: '12 March', quote: '“Every neighbourhood deserves a park within a ten-minute walk. This budget gets us there by 2030.”', author: 'Dana Whitfield', role: 'Parks Commissioner, City of Riverton (fictional)', brand: 'Riverton Daily',
  }),
  ig('ig4a-statement-scientist', 'w4aStatement', 'ivory', 'dmserif-dmsans', ['Interview pull-quote', 'সাক্ষাৎকারের উদ্ধৃতি'], [...N, 'interview', 'quote', 'topic:science'], 'en', {
    kicker: 'In conversation', date: 'Issue 41', quote: '“Good science is mostly patience. The exciting part takes a week; the checking takes a year.”', author: 'Dr. Mira Okafor', role: 'Marine biologist, Coral Bay Institute', brand: 'The Weekly Lens',
  }, 'ig-portrait'),
  li('li4a-statement-ceo', 'w4aStatement', 'slate', 'grotesk-plex', ['Press statement for LinkedIn', 'লিংকডইনের জন্য প্রেস বিবৃতি'], [...N, 'press', 'statement', 'topic:business'], 'en', {
    kicker: 'Press release', date: '04 June', quote: '“We are opening our first plant outside the capital and hiring 300 people from the town it is built in.”', author: 'Leah Montrose', role: 'CEO, Brightwell Foods (fictional)', brand: 'Brightwell Newsroom',
  }),
  xp('xp4a-statement-union', 'w4aStatement', 'paper', 'dmserif-dmsans', ['Quote of the day X post', 'আজকের উদ্ধৃতি এক্স পোস্ট'], [...N, 'quote', 'community'], 'en', {
    kicker: 'Quote of the day', date: 'Tuesday', quote: '“Small libraries are the only place in town where you can stay all day and nobody asks you to buy anything.”', author: 'Owen Castell', role: 'Librarian, Northgate Branch', brand: 'Civic Wire',
  }),
  st('st4a-statement-coach', 'w4aStatement', 'midnight', 'playfair-lato', ['Sports quote story', 'খেলার উক্তি স্টোরি'], [...N, 'sports', 'quote'], 'en', {
    kicker: 'After the final', date: 'Sunday night', quote: '“We were not the best team on paper. We were the best team for ninety minutes, and that was enough.”', author: 'Priya Lennox', role: 'Head coach, Riverton Rovers', brand: 'Matchday Wire',
  }),
  pin('pin4a-statement-author', 'w4aStatement', 'terracotta', 'cormorant-vibes', ['Author interview quote pin', 'লেখকের সাক্ষাৎকার পিন'], [...N, 'books', 'interview'], 'en', {
    kicker: 'Author interview', date: 'Books desk', quote: '“I wrote the first draft on the night bus. Twenty minutes each way, five days a week, for two years.”', author: 'Tomas Ivers', role: 'Author of “The Long Way Round”', brand: 'The Weekly Lens',
  }),

  /* ---- briefing ---- */
  fb('fb4a-brief-morning', 'w4aBriefing', 'paper', 'dmserif-dmsans', ['Morning news briefing', 'সকালের সংবাদ সংক্ষেপ'], [...N, 'briefing', 'daily'], 'en', {
    head: 'Your morning briefing', sub: 'Four stories to know before 9 AM', items: ['Harbour bridge opens two months early', 'Rain returns by the weekend, 18°C highs', 'Schools add free breakfast in three districts', 'Riverton Rovers sign a new goalkeeper'],
    brand: 'Riverton Daily', handle: 'rivertondaily.example', labels: { day: '14', month: 'MAR', week: 'Thursday', cats: 'City|Weather|Education|Sport' },
  }),
  ig('ig4a-brief-tech', 'w4aBriefing', 'midnight', 'grotesk-plex', ['Tech news roundup', 'টেক নিউজ রাউন্ডআপ'], [...N, 'briefing', 'topic:technology', 'tech'], 'en', {
    head: 'Tech this week', sub: 'The five-minute roundup', items: ['Open-source maps app passes 10 million users', 'New battery tech promises 15-minute charging', 'City pilots free public Wi-Fi on buses', 'Students build a weather satellite for $900'],
    brand: 'Byte Brief', handle: '@bytebrief.example', labels: { day: '22', month: 'APR', week: 'Friday', cats: 'Apps|Hardware|Cities|Space' },
  }, 'ig-portrait'),
  st('st4a-brief-evening', 'w4aBriefing', 'ivory', 'playfair-lato', ['Evening news briefing story', 'সন্ধ্যার সংবাদ সংক্ষেপ স্টোরি'], [...N, 'briefing', 'evening'], 'en', {
    head: 'The evening edition', sub: 'What happened today, in five lines', items: ['Council approves the riverside cycle path', 'Farmers’ market moves to Saturdays', 'New children’s ward opens at St. Anne’s', 'Museum entry free on the first Sunday', 'Tomorrow: clear skies, 21°C'],
    brand: 'Harbor Herald', handle: 'harborherald.example', labels: { day: '03', month: 'SEP', week: 'Monday', cats: 'Council|Food|Health|Culture|Weather' },
  }),
  li('li4a-brief-markets', 'w4aBriefing', 'sky', 'jakarta-jakarta', ['Weekly business briefing', 'সাপ্তাহিক বিজনেস ব্রিফিং'], [...N, 'briefing', 'topic:business', 'finance'], 'en', {
    head: 'The week in business', sub: 'Four things leaders are reading', items: ['Regional lenders agree a merger', 'Remote job postings up 12% since spring', 'Port volumes hit a five-year high', 'Small firms adopt four-day weeks in pilot'],
    brand: 'Ledger Business', handle: 'ledgerbusiness.example', labels: { day: '17', month: 'NOV', week: 'Friday', cats: 'Finance|Work|Trade|Workplace' },
  }),
  xp('xp4a-brief-sport', 'w4aBriefing', 'lime', 'oswald-sourcesans', ['Sports news roundup X post', 'খেলার খবর রাউন্ডআপ'], [...N, 'briefing', 'sports'], 'en', {
    head: 'Weekend sport in brief', sub: 'Scores, signings and what is next', items: ['Rovers win the derby 2–1 in stoppage time', 'City marathon sells out in 40 minutes', 'Women’s cricket final moves to the main stadium', 'Swim club opens free lessons for kids'],
    brand: 'Matchday Wire', handle: '@matchdaywire.example', labels: { day: '08', month: 'JUL', week: 'Monday', cats: 'Football|Running|Cricket|Community' },
  }),
  pin('pin4a-brief-culture', 'w4aBriefing', 'blush', 'dmserif-dmsans', ['Culture news pin', 'সংস্কৃতি সংবাদ পিন'], [...N, 'briefing', 'culture', 'arts'], 'en', {
    head: 'Culture picks', sub: 'This month on the arts desk', items: ['A folk music festival returns to the old mill', 'Photography show of 100 shopfronts', 'Late-night openings at the science museum', 'Poetry readings on the river ferry', 'Free outdoor cinema every Friday'],
    brand: 'The Weekly Lens', handle: 'weeklylens.example', labels: { day: '01', month: 'JUN', week: 'June guide', cats: 'Music|Photo|Museums|Poetry|Film' },
  }),

  /* ---- fact check ---- */
  fb('fb4a-factcheck-water', 'w4aFactCheck', 'ivory', 'grotesk-plex', ['Fact check post', 'ফ্যাক্ট চেক পোস্ট'], [...N, 'fact-check', 'media-literacy'], 'en', {
    kicker: 'Fact check', quote: '“Tap water in Riverton will be switched off for a week next month.”', sub: 'Only one street will see a four-hour pause on 9 May for pipe repairs. The rest of the city is not affected.',
    brand: 'Civic Wire', handle: 'civicwire.example', labels: { value: '0.88', verdict: 'FALSE' },
  }),
  ig('ig4a-factcheck-photo', 'w4aFactCheck', 'paper', 'grotesk-plex', ['Viral photo fact check', 'ভাইরাল ছবির ফ্যাক্ট চেক'], [...N, 'fact-check', 'viral'], 'en', {
    kicker: 'Viral photo check', quote: '“This photo shows yesterday’s flooding downtown.”', sub: 'The image is real but was taken six years ago during a different storm. Yesterday’s flooding was limited to two streets.',
    brand: 'Truth Desk', handle: '@truthdesk.example', labels: { value: '0.52', verdict: 'MISLEADING', claim: 'WHAT WAS SHARED' },
  }, 'ig-portrait'),
  st('st4a-factcheck-health', 'w4aFactCheck', 'mint', 'poppins-dmsans', ['Health claim fact check story', 'স্বাস্থ্য দাবির ফ্যাক্ট চেক'], [...N, 'fact-check', 'health', 'topic:health'], 'en', {
    kicker: 'Health check', quote: '“Drinking eight glasses of water is the only way to stay hydrated.”', sub: 'Fluid needs vary by body, weather and activity. Food and other drinks count too. Drink when thirsty and more in the heat.',
    brand: 'Truth Desk', handle: 'truthdesk.example', labels: { value: '0.5', verdict: 'HALF TRUE' },
  }),
  xp('xp4a-factcheck-stats', 'w4aFactCheck', 'sky', 'jakarta-jakarta', ['Statistic fact check X post', 'পরিসংখ্যান ফ্যাক্ট চেক'], [...N, 'fact-check', 'data'], 'en', {
    kicker: 'Numbers check', quote: '“Bus ridership doubled this year.”', sub: 'Ridership rose 18%, from 2.1 to 2.5 million trips a month. Strong growth, but not double.',
    brand: 'Civic Wire', handle: '@civicwire.example', labels: { value: '0.62', verdict: 'EXAGGERATED' },
  }),
  li('li4a-factcheck-ai', 'w4aFactCheck', 'midnight', 'grotesk-plex', ['Tech claim fact check', 'টেক দাবির ফ্যাক্ট চেক'], [...N, 'fact-check', 'topic:technology', 'ai'], 'en', {
    kicker: 'Tech claim check', quote: '“Turning your phone off every night makes the battery last twice as long.”', sub: 'Modern phones manage charging on their own. A weekly restart is fine; nightly shutdowns make little difference.',
    brand: 'Byte Brief', handle: 'bytebrief.example', labels: { value: '0.8', verdict: 'MOSTLY FALSE' },
  }),
  fb('fb4a-factcheck-true', 'w4aFactCheck', 'mint', 'jakarta-jakarta', ['Fact check: true claim', 'ফ্যাক্ট চেক: সত্য দাবি'], [...N, 'fact-check', 'community'], 'en', {
    kicker: 'Fact check', quote: '“The city pool is free for under-12s all summer.”', sub: 'Confirmed by the leisure department: free entry for children under 12 from 1 June to 31 August, with an adult.',
    brand: 'Civic Wire', handle: 'civicwire.example', labels: { value: '0.12', verdict: 'TRUE' },
  }, 'fb-portrait'),

  /* ---- live blog ---- */
  fb('fb4a-live-marathon', 'w4aLiveBlog', 'sky', 'oswald-sourcesans', ['Live updates post (event)', 'লাইভ আপডেট পোস্ট'], [...N, 'live', 'sports', 'event'], 'en', {
    head: 'City marathon: live', sub: '18,000 runners, one very long morning', items: ['06:30|Wheelchair race starts at the harbour', '07:00|Elite runners set off in cool, dry weather', '08:12|Course record pace at the halfway mark', '09:05|First finisher crosses in 2:09:41'],
    brand: 'Matchday Wire', handle: 'matchdaywire.example',
  }),
  ig('ig4a-live-launch', 'w4aLiveBlog', 'midnight', 'grotesk-plex', ['Live blog post (tech launch)', 'লাইভ ব্লগ (টেক লঞ্চ)'], [...N, 'live', 'topic:technology', 'launch'], 'en', {
    head: 'Launch day, as it happens', sub: 'Our team is in the room', items: ['10:00|Doors open, 2,000 people inside', '10:20|New foldable laptop shown on stage', '10:41|Battery: 22 hours claimed', '11:05|Price and dates: next month, from $899'],
    brand: 'Byte Brief', handle: '@bytebrief.example', labels: { live: 'LIVE BLOG' },
  }, 'ig-portrait'),
  st('st4a-live-council', 'w4aLiveBlog', 'paper', 'dmserif-dmsans', ['Council meeting live updates story', 'কাউন্সিল সভার লাইভ আপডেট'], [...N, 'live', 'topic:politics', 'council'], 'en', {
    head: 'Budget night at City Hall', sub: 'Follow every vote', items: ['18:00|Session opens, 31 of 32 members present', '18:45|Library hours extension approved', '19:30|Debate on the riverside cycle path', '20:10|Cycle path passes 22 to 9', '20:25|Final budget vote expected at 9 PM'],
    brand: 'Riverton Daily', handle: 'rivertondaily.example',
  }),
  xp('xp4a-live-election', 'w4aLiveBlog', 'royal', 'jakarta-jakarta', ['Election night live X post', 'নির্বাচনী রাতের লাইভ'], [...N, 'live', 'topic:politics', 'election'], 'en', {
    head: 'Election night: live results', sub: 'Lakeview County, unofficial count', items: ['20:00|Polls close across 48 precincts', '20:35|Turnout estimated at 64%', '21:10|First 12 precincts reported', '22:00|Measure 3 leads with 57% of counted votes'],
    brand: 'Civic Wire', handle: '@civicwire.example',
  }),
  li('li4a-live-summit', 'w4aLiveBlog', 'slate', 'grotesk-plex', ['Conference live updates', 'কনফারেন্সের লাইভ আপডেট'], [...N, 'live', 'conference', 'topic:business'], 'en', {
    head: 'Future of Work Summit: live', sub: 'Key moments from day one', items: ['09:00|Opening keynote on skills for 2030', '10:30|Panel: four-day weeks in practice', '13:15|Workshop on AI tools for small teams', '16:00|Startup pitches, winners at 6 PM'],
    brand: 'Ledger Business', handle: 'ledgerbusiness.example',
  }),
  pin('pin4a-live-festival', 'w4aLiveBlog', 'dusk', 'poppins-dmsans', ['Festival live updates pin', 'উৎসবের লাইভ আপডেট পিন'], [...N, 'live', 'music', 'festival'], 'en', {
    head: 'Riverside Folk Fest, live', sub: 'Day two updates', items: ['12:00|Gates open, sunny and 24°C', '14:30|Surprise acoustic set by the river stage', '17:00|Food court queues under 10 minutes', '19:45|Headliner moved to the main field', '22:00|Last ferries home at 23:30'],
    brand: 'The Weekly Lens', handle: 'weeklylens.example',
  }),

  /* ---- photo story ---- */
  fb('fb4a-story-market', 'w4aPhotoStory', 'paper', 'playfair-lato', ['Feature story post with photo', 'ছবিসহ ফিচার স্টোরি পোস্ট'], [...N, 'feature', 'food', 'community'], 'en', {
    kicker: 'Feature', head: 'The night market that feeds a whole neighbourhood', sub: 'Forty stalls, three generations of cooks and one rule: nothing over $5.', author: 'By Sam Arden · 6 min read', brand: 'The Weekly Lens', labels: { photo: 'food' },
  }),
  ig('ig4a-story-climb', 'w4aPhotoStory', 'ivory', 'dmserif-dmsans', ['Travel feature story post', 'ভ্রমণ ফিচার পোস্ট'], [...N, 'feature', 'travel', 'topic:travel'], 'en', {
    kicker: 'Long read', head: 'Above the clouds on the old shepherds’ trail', sub: 'Three days, two huts and the quietest place we have ever been.', author: 'By Nora Vale · 9 min read', brand: 'Wander Weekly', labels: { photo: 'mountain' },
  }, 'ig-portrait'),
  st('st4a-story-coffee', 'w4aPhotoStory', 'terracotta', 'playfair-lato', ['Feature story (story size)', 'ফিচার স্টোরি'], [...N, 'feature', 'coffee', 'business'], 'en', {
    kicker: 'Small business', head: 'How a corner café survived its toughest year', sub: 'Pay-what-you-can Mondays started as a joke. Now there is a queue.', author: 'By Lena Hart · 5 min read', brand: 'Metro Pulse', labels: { photo: 'coffee' },
  }),
  xp('xp4a-story-city', 'w4aPhotoStory', 'slate', 'dmserif-dmsans', ['Feature story X post', 'ফিচার স্টোরি এক্স পোস্ট'], [...N, 'feature', 'city', 'urban'], 'en', {
    kicker: 'Cities', head: 'The rooftops that cooled a district by two degrees', sub: 'White paint, plants and a lot of volunteers.', author: 'By Ravi Moss · 7 min read', brand: 'Metro Pulse', labels: { photo: 'city' },
  }),
  li('li4a-story-workspace', 'w4aPhotoStory', 'sky', 'jakarta-jakarta', ['Workplace feature for LinkedIn', 'কর্মক্ষেত্র ফিচার'], [...N, 'feature', 'workplace', 'topic:business'], 'en', {
    kicker: 'Workplace', head: 'What happened when a 40-person firm dropped meetings on Wednesdays', sub: 'Focus time doubled. Nobody missed the status calls.', author: 'By Ana Ruiz · 4 min read', brand: 'Ledger Business', labels: { photo: 'workspace' },
  }),
  pin('pin4a-story-books', 'w4aPhotoStory', 'blush', 'cormorant-vibes', ['Book feature pin', 'বই ফিচার পিন'], [...N, 'feature', 'books', 'reading'], 'en', {
    kicker: 'Books', head: 'Inside the tiny bookshop with a 3,000-name waiting list', sub: 'Hand-picked parcels, one handwritten note each.', author: 'By Iris Bell · 5 min read', brand: 'The Weekly Lens', labels: { photo: 'books' },
  }),
];

export const W4A_CIVIC: Entry[] = [
  /* ---- vote day ---- */
  fb('fb4a-vote-day', 'w4aVoteDay', 'sky', 'jakarta-jakarta', ['Election day reminder', 'নির্বাচনের দিনের রিমাইন্ডার'], [...P, 'vote', 'reminder'], 'en', {
    kicker: 'Election day', head: 'Your vote. *Your voice.*', date: 'Tuesday, 5 November', time: 'Polls open 7 AM – 8 PM', place: 'Bring a photo ID', cta: 'Find your polling place', brand: 'Riverton Votes', web: 'rivertonvotes.example',
  }),
  ig('ig4a-vote-early', 'w4aVoteDay', 'royal', 'poppins-dmsans', ['Early voting post', 'আগাম ভোটের পোস্ট'], [...P, 'early-voting'], 'en', {
    kicker: 'Early voting is open', head: 'Skip the line. *Vote early.*', date: '21 Oct – 2 Nov', time: 'Daily 9 AM – 6 PM', place: 'Any county library', cta: 'See locations', brand: 'Lakeview Votes', web: 'lakeviewvotes.example', labels: { box: 'VOTE' },
  }, 'ig-portrait'),
  st('st4a-vote-day', 'w4aVoteDay', 'ivory', 'dmserif-dmsans', ['Vote reminder story', 'ভোট রিমাইন্ডার স্টোরি'], [...P, 'vote', 'reminder'], 'en', {
    kicker: 'Tomorrow', head: 'Polls open at *7 AM*', sub: 'Make a plan: when you will go, how you will get there and who you will bring.', date: 'Tuesday, 5 November', place: 'Check your ward on the county site', cta: 'Make my plan', brand: 'Riverton Votes', web: 'rivertonvotes.example',
  }),
  xp('xp4a-vote-day', 'w4aVoteDay', 'mono', 'oswald-sourcesans', ['Election day X post', 'নির্বাচনের দিনের এক্স পোস্ট'], [...P, 'vote'], 'en', {
    kicker: 'Today is election day', head: 'Every vote is counted. *Make yours count.*', time: 'Polls close at 8 PM', place: 'In line by 8? You can still vote.', brand: 'Northgate Civic League', web: 'northgatecivic.example',
  }),
  li('li4a-vote-staff', 'w4aVoteDay', 'slate', 'grotesk-plex', ['Paid time off to vote (LinkedIn)', 'ভোট দিতে ছুটি (লিংকডইন)'], [...P, 'workplace', 'topic:business'], 'en', {
    kicker: 'For our team', head: 'Take two paid hours to vote', sub: 'No meetings between 10 and 12 on election day. Polling station tips in the team channel.', date: 'Tuesday, 5 November', brand: 'Brightwell Foods', web: 'brightwell.example',
  }),
  pin('pin4a-vote-checklist', 'w4aVoteDay', 'mint', 'poppins-dmsans', ['Voting day checklist pin', 'ভোটের দিনের চেকলিস্ট পিন'], [...P, 'checklist'], 'en', {
    kicker: 'Voting day checklist', head: 'Ready, set, *vote*', date: 'Check your registration', time: 'Pick a time slot', place: 'Know your polling place', cta: 'Save this pin', brand: 'Riverton Votes', web: 'rivertonvotes.example',
  }),

  /* ---- candidate (fictional) ---- */
  fb('fb4a-cand-council', 'w4aCandidate', 'ivory', 'playfair-lato', ['Candidate campaign card', 'প্রার্থীর প্রচার কার্ড'], [...P, 'campaign', 'candidate'], 'en', {
    kicker: 'City Council · Ward 7', name: 'Elena Marsh', role: 'Teacher, neighbour and your candidate for a safer, greener Ward 7', items: ['Safe crossings at every school', 'Late buses for shift workers', 'A park within 10 minutes of every home'], note: 'Paid for by Friends of Elena Marsh (sample template)', labels: { slogan: 'Neighbours first' },
  }, 'fb-portrait'),
  ig('ig4a-cand-school', 'w4aCandidate', 'sky', 'jakarta-jakarta', ['School board candidate post', 'স্কুল বোর্ড প্রার্থীর পোস্ট'], [...P, 'candidate', 'education', 'topic:education'], 'en', {
    kicker: 'School Board · District 2', name: 'Marcus Webb', role: 'Parent of three and former librarian', items: ['Smaller classes in early grades', 'Free breakfast for every child', 'Open board meetings online'], note: 'Sample template · fictional candidate', labels: { slogan: 'Every child, every day' },
  }, 'ig-portrait'),
  st('st4a-cand-mayor', 'w4aCandidate', 'royal', 'montserrat-opensans', ['Candidate story card', 'প্রার্থীর স্টোরি কার্ড'], [...P, 'candidate', 'mayor'], 'en', {
    kicker: 'For Mayor of Port Ellery', name: 'Ruth Calloway', role: 'Thirty years of fixing what others said could not be fixed', items: ['Repair every pothole within 72 hours', 'Free ferry for students', 'Monthly open-door town halls'], note: 'Sample template · fictional candidate', labels: { slogan: 'Ready on day one' },
  }),
  xp('xp4a-cand-council', 'w4aCandidate', 'paper', 'dmserif-dmsans', ['Candidate X post', 'প্রার্থীর এক্স পোস্ট'], [...P, 'candidate'], 'en', {
    kicker: 'County Commission · Seat 4', name: 'David Osei', role: 'Small-business owner running on clean streets and fair rents', items: ['Rent help for small shops', 'Clean streets, weekly', 'Budget online, line by line'], note: 'Sample template · fictional candidate', labels: { slogan: 'Main Street first' },
  }),
  li('li4a-cand-board', 'w4aCandidate', 'slate', 'grotesk-plex', ['Board election candidate (LinkedIn)', 'বোর্ড নির্বাচনের প্রার্থী'], ['topic:politics', 'topic:business', 'election', 'association', 'english'], 'en', {
    kicker: 'Association board election', name: 'Hannah Pierce', role: 'Candidate for Treasurer, Riverton Small Business Association', items: ['Quarterly open budget reviews', 'Mentoring for new members', 'Lower fees for one-person firms'], note: 'Voting closes 30 April · sample template', labels: { slogan: 'Members first' },
  }),
  fb('fb4a-cand-student', 'w4aCandidate', 'candy', 'fredoka-nunito', ['Student council campaign post', 'স্টুডেন্ট কাউন্সিল প্রচার পোস্ট'], [...P, 'student', 'school', 'topic:education'], 'en', {
    kicker: 'Student Council President', name: 'Maya Chen', role: 'Year 11 · debate club · library volunteer', items: ['Water fountains on every floor', 'A quiet room at lunch', 'Monthly student town hall'], note: 'Vote in the main hall · Friday', labels: { slogan: 'Vote Maya!' },
  }),

  /* ---- forum / debate ---- */
  fb('fb4a-forum-council', 'w4aForum', 'midnight', 'jakarta-jakarta', ["Candidates' forum event", 'প্রার্থীদের সংলাপ অনুষ্ঠান'], [...P, 'debate', 'event'], 'en', {
    kicker: 'Ward 7 candidates’ forum', head: 'Hear them. Ask them. *Decide.*', sub: 'Both candidates answer your questions. Live captions and childcare provided.', time: '6:30 PM – 8:00 PM', place: 'Northgate Community Hall', cta: 'Send a question', labels: { day: '09', month: 'OCT', week: 'Wednesday' },
  }),
  ig('ig4a-forum-school', 'w4aForum', 'ivory', 'playfair-lato', ['School board debate post', 'স্কুল বোর্ড বিতর্ক পোস্ট'], [...P, 'debate', 'education'], 'en', {
    kicker: 'School board debate', head: 'Two candidates, *one hour*', sub: 'Moderated by the Riverton Parents’ Network. Free entry.', time: '7:00 PM', place: 'Riverton High, Main Hall', cta: 'Reserve a seat', labels: { day: '14', month: 'OCT', week: 'Monday' },
  }, 'ig-portrait'),
  st('st4a-forum-townhall', 'w4aForum', 'royal', 'poppins-dmsans', ['Town hall story', 'টাউন হল স্টোরি'], [...P, 'town-hall', 'event'], 'en', {
    kicker: 'Open town hall', head: 'The budget, *explained*', sub: 'The finance team walks through next year’s budget, then takes every question.', time: '6:00 PM', place: 'City Hall, Room 1 + livestream', cta: 'Join in person or online', labels: { day: '21', month: 'NOV', week: 'Thursday', a: 'Q', b: 'A' },
  }),
  xp('xp4a-forum-debate', 'w4aForum', 'slate', 'oswald-sourcesans', ['Debate night X post', 'বিতর্কের রাতের এক্স পোস্ট'], [...P, 'debate'], 'en', {
    kicker: 'Mayoral debate', head: 'Debate night *tonight*', sub: 'Housing, transport and the harbour plan.', time: '8:00 PM, streamed live', place: 'Port Ellery Arts Centre', labels: { day: '30', month: 'SEP', week: 'Monday' },
  }),
  li('li4a-forum-panel', 'w4aForum', 'sky', 'grotesk-plex', ['Policy panel event (LinkedIn)', 'নীতিমালা প্যানেল ইভেন্ট'], [...P, 'panel', 'topic:business'], 'en', {
    kicker: 'Policy breakfast', head: 'Small business and the new city budget', sub: 'Two council members, one chamber of commerce, your questions.', time: '8:00 – 9:30 AM', place: 'Harbour Exchange, Level 2', cta: 'Register free', labels: { day: '12', month: 'MAR', week: 'Tuesday' },
  }),
  pin('pin4a-forum-youth', 'w4aForum', 'dusk', 'fredoka-nunito', ['Youth debate pin', 'যুব বিতর্ক পিন'], [...P, 'youth', 'debate'], 'en', {
    kicker: 'Youth parliament', head: 'Debate the *future*', sub: 'Ages 14–19. Pick a side on public transport and argue it on stage.', time: '2:00 PM', place: 'Central Library Auditorium', cta: 'Sign up by Friday', labels: { day: '18', month: 'MAY', week: 'Saturday' },
  }),

  /* ---- register ---- */
  fb('fb4a-register', 'w4aRegister', 'sky', 'jakarta-jakarta', ['Register to vote steps', 'ভোটার নিবন্ধনের ধাপ'], [...P, 'register', 'how-to'], 'en', {
    kicker: 'Not registered yet?', head: 'Register to vote in *3 steps*', items: ['Go to the county elections website', 'Fill in your name, address and ID number', 'Check your inbox for the confirmation'], note: 'Deadline: Friday, 4 October · rivertonvotes.example',
  }),
  ig('ig4a-register-students', 'w4aRegister', 'candy', 'poppins-dmsans', ['Student voter registration post', 'ছাত্র ভোটার নিবন্ধন পোস্ট'], [...P, 'register', 'students'], 'en', {
    kicker: 'First-time voters', head: 'Turning 18? *Get registered.*', sub: 'It takes five minutes and you only do it once.', items: ['Use your campus or home address', 'Have your student or state ID ready', 'Pick in-person or mail voting'], note: 'Register by 4 October to vote in November',
  }, 'ig-portrait'),
  st('st4a-register', 'w4aRegister', 'mint', 'jakarta-jakarta', ['Register to vote story', 'ভোটার নিবন্ধন স্টোরি'], [...P, 'register'], 'en', {
    kicker: 'Moved recently?', head: 'Update your voter address', sub: 'Your registration does not move with you.', items: ['Find the change-of-address form online', 'Enter your old and new address', 'Get a new polling place card by mail'], note: 'Last day to update: 4 October',
  }),
  xp('xp4a-register', 'w4aRegister', 'paper', 'grotesk-plex', ['Voter registration X post', 'ভোটার নিবন্ধন এক্স পোস্ট'], [...P, 'register'], 'en', {
    kicker: '10 days left', head: 'Check your registration *today*', items: ['Search your name on the county site', 'Confirm your address', 'Screenshot your polling place'], note: 'Registration closes Friday, 4 October',
  }),
  li('li4a-register', 'w4aRegister', 'slate', 'grotesk-plex', ['Civic reminder for teams', 'টিমের জন্য নাগরিক রিমাইন্ডার'], [...P, 'register', 'workplace'], 'en', {
    kicker: 'National voter registration day', head: 'Five minutes for your *voice*', items: ['Check you are registered', 'Update a changed name or address', 'Remind one colleague'], note: 'Our HR desk can help · Thursday 12–2 PM',
  }),
  pin('pin4a-register', 'w4aRegister', 'ivory', 'playfair-lato', ['How to vote by mail pin', 'ডাকযোগে ভোট দেওয়ার নিয়ম'], [...P, 'mail-voting', 'how-to'], 'en', {
    kicker: 'Voting by mail', head: 'Your mail ballot, *step by step*', items: ['Request your ballot by 22 October', 'Fill it in with black or blue ink', 'Sign the envelope and post or drop it off'], note: 'Must arrive by 8 PM on election day', icons: ['lucide:mail', 'lucide:pencil', 'lucide:send'],
  }),

  /* ---- results ---- */
  fb('fb4a-results-measure', 'w4aResults', 'paper', 'grotesk-plex', ['Election results card', 'নির্বাচনী ফলাফল কার্ড'], [...P, 'results', 'data'], 'en', {
    kicker: 'Unofficial results', head: 'Measure 3: library funding', sub: '48 of 48 precincts reporting', stats: [{ v: '57%', l: 'Yes' }, { v: '43%', l: 'No' }], note: 'Certified results expected on 19 November · sample data', labels: { turnout: '64' },
  }),
  ig('ig4a-results-council', 'w4aResults', 'midnight', 'jakarta-jakarta', ['Council race results post', 'কাউন্সিল নির্বাচনের ফলাফল'], [...P, 'results'], 'en', {
    kicker: 'Ward 7 · final count', head: 'City Council results', stats: [{ v: '46%', l: 'Elena Marsh' }, { v: '38%', l: 'Tom Hale' }, { v: '16%', l: 'Rita Gomez' }], note: 'Fictional candidates · sample template', labels: { turnout: '58' },
  }, 'ig-portrait'),
  st('st4a-results-student', 'w4aResults', 'candy', 'fredoka-nunito', ['Student election results story', 'ছাত্র নির্বাচনের ফলাফল'], [...P, 'results', 'school'], 'en', {
    kicker: 'Student council', head: 'And the winner is…', sub: '812 students voted', stats: [{ v: '52%', l: 'Maya Chen' }, { v: '31%', l: 'Leo Park' }, { v: '17%', l: 'Ava Brooks' }], note: 'Thank you to everyone who voted!', labels: { turnout: '81' },
  }),
  xp('xp4a-results-poll', 'w4aResults', 'sky', 'grotesk-plex', ['Survey results X post', 'জরিপের ফলাফল এক্স পোস্ট'], [...P, 'survey', 'data'], 'en', {
    kicker: 'Reader poll', head: 'What should the new park include?', sub: '3,240 readers answered', stats: [{ v: '41%', l: 'Playground' }, { v: '27%', l: 'Sports courts' }, { v: '20%', l: 'Community garden' }, { v: '12%', l: 'Dog run' }], note: 'Online poll, not scientific', labels: { turnout: 'none' },
  }),
  li('li4a-results-union', 'w4aResults', 'slate', 'grotesk-plex', ['Member vote results (LinkedIn)', 'সদস্যদের ভোটের ফলাফল'], ['topic:politics', 'topic:business', 'results', 'association', 'english'], 'en', {
    kicker: 'Member vote', head: 'Members approve the four-day week pilot', stats: [{ v: '73%', l: 'In favour' }, { v: '22%', l: 'Against' }, { v: '5%', l: 'Abstained' }], note: 'Riverton Small Business Association · sample data', labels: { turnout: '69' },
  }),
  pin('pin4a-results-budget', 'w4aResults', 'mint', 'poppins-dmsans', ['Participatory budget results pin', 'অংশগ্রহণমূলক বাজেটের ফলাফল'], [...P, 'budget', 'community'], 'en', {
    kicker: 'You voted, we listened', head: 'Your community budget', sub: 'How $500,000 will be spent next year', stats: [{ v: '38%', l: 'Street trees' }, { v: '30%', l: 'Safer crossings' }, { v: '20%', l: 'Library hours' }, { v: '12%', l: 'Public toilets' }], note: '5,610 residents voted · sample data', labels: { turnout: '23' },
  }),

  /* ---- megaphone (volunteer, town hall) ---- */
  fb('fb4a-volunteer-polls', 'w4aMegaphone', 'paper', 'anton-roboto', ['Poll worker volunteer call', 'ভোটকেন্দ্রের স্বেচ্ছাসেবক আহ্বান'], [...P, 'volunteer'], 'en', {
    kicker: 'Volunteers wanted', head: 'Be a poll worker this November', sub: 'Paid training, a long day and a lot of thank-yous.', date: 'Training 19 October', web: 'rivertonvotes.example', cta: 'Sign up', brand: 'Riverton Votes',
  }),
  ig('ig4a-townhall-call', 'w4aMegaphone', 'sunshine', 'alfa-worksans', ['Town hall announcement', 'টাউন হল ঘোষণা'], [...P, 'town-hall'], 'en', {
    kicker: 'Speak up', head: 'Town hall on bus routes', sub: 'Tell planners which stops you use and which ones you miss.', date: 'Thursday, 6 PM', place: 'Northgate Library', cta: 'RSVP', brand: 'Northgate Civic League',
  }, 'ig-portrait'),
  st('st4a-census-call', 'w4aMegaphone', 'coral', 'anton-roboto', ['Community survey call story', 'কমিউনিটি জরিপ আহ্বান'], [...P, 'survey', 'community'], 'en', {
    kicker: 'Be counted', head: 'Fill in the neighbourhood survey', sub: 'Ten questions, five minutes. Results decide where the new clinic goes.', date: 'Closes 30 June', web: 'portellery.example/survey', cta: 'Start the survey', brand: 'Port Ellery Council',
  }),
  xp('xp4a-volunteer-canvass', 'w4aMegaphone', 'mint', 'oswald-sourcesans', ['Volunteer drive X post', 'স্বেচ্ছাসেবক অভিযান'], [...P, 'volunteer', 'community'], 'en', {
    kicker: 'Saturday volunteer drive', head: 'Help neighbours register', sub: 'Clipboards, coffee and friendly doors. No experience needed.', time: '10 AM – 1 PM', place: 'Meet at Elm Street Park', brand: 'Northgate Civic League',
  }),
  li('li4a-civic-week', 'w4aMegaphone', 'sky', 'grotesk-plex', ['Civic engagement week (LinkedIn)', 'নাগরিক সম্পৃক্ততা সপ্তাহ'], [...P, 'workplace', 'volunteer'], 'en', {
    kicker: 'Civic week at Brightwell', head: 'One day off to *give back*', sub: 'Every employee gets a paid volunteer day this month: poll work, food banks or park clean-ups.', cta: 'Pick your day', brand: 'Brightwell Foods',
  }),
  pin('pin4a-civic-petition', 'w4aMegaphone', 'crimson', 'anton-roboto', ['Community petition pin', 'কমিউনিটি পিটিশন পিন'], [...P, 'petition', 'community'], 'en', {
    kicker: 'Sign the petition', head: 'Save the riverside trees', sub: 'We need 2,000 signatures before the council meets on 14 May.', date: '1,412 signed so far', cta: 'Add your name', brand: 'Friends of the River',
  }),
];
