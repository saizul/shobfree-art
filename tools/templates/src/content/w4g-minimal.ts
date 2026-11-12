/** W4-G minimal set: social templates on the w4g-minimal layouts. English, original copy, fictional names. */
import type { Entry } from '../catalog.ts';
import { gg } from './w4g-def.ts';

const ig = gg('instagram-post'), fb = gg('facebook-post'), st = gg('story'), pin = gg('pinterest-pin'), li = gg('linkedin-post'), xp = gg('x-post'), qu = gg('quote');

export const W4G_MINIMAL: Entry[] = [
  /* g4Gallery */
  ig('ig4g-gallery-plants', 'g4Gallery', 'paper', 'playfair-lato', 'Plant care tip post (gallery label)', ['topic:nature', 'topic:lifestyle', 'plants', 'houseplants', 'plant care', 'tip'], {
    kicker: 'Plant notes', head: 'Slow growth is still growth', sub: 'Water when the top 2 cm of soil is dry, turn the pot weekly and let it rest in winter.', brand: 'Fern & Field', handle: '@fernandfield.example', labels: { no: 'No. 07', photo: 'plants' },
  }, 'ig-portrait'),
  pin('pin4g-gallery-ridge', 'g4Gallery', 'stone', 'dmserif-dmsans', 'Hiking trail field notes pin', ['topic:travel', 'topic:nature', 'hiking', 'trail guide', 'mountains', 'field notes'], {
    kicker: 'Field notes · 11 km loop', head: 'The Alder Ridge loop, start to finish', sub: 'Park at the north gate before 8 AM, carry two litres of water and save the lookout for the last hour.', cta: 'Read the full guide →', brand: 'Trailbook', handle: 'trailbook.example', labels: { no: 'Route 03', photo: 'mountain' },
  }),
  fb('fb4g-gallery-sourdough', 'g4Gallery', 'terracotta', 'notoserif-playfair', 'Bakery journal post (sourdough)', ['topic:food', 'bakery', 'sourdough', 'bread', 'baking journal', 'artisan'], {
    kicker: 'Bakery journal', head: 'Sourdough, day three', sub: 'Our starter is named Gus. He is fed twice a day and has never missed a bake.', brand: 'Crumb & Co.', handle: '@crumbandco.example', labels: { no: 'Loaf 112', photo: 'bakery' },
  }),
  li('li4g-gallery-nook', 'g4Gallery', 'ivory', 'cinzel-garamond', 'Interior design case study post', ['topic:real-estate', 'topic:business', 'interior design', 'home staging', 'case study', 'portfolio'], {
    kicker: 'Project 04 · Home staging', head: 'A reading nook that sold the flat', sub: 'One chair, one lamp and a shelf of paperbacks. The listing went under offer in nine days.', brand: 'Lindqvist Interiors', handle: 'lindqvist.example', labels: { no: 'Room 04', photo: 'interior' },
  }),
  xp('xp4g-gallery-listening', 'g4Gallery', 'midnight', 'grotesk-plex', 'Listening session announcement (16:9)', ['topic:music', 'listening party', 'vinyl', 'album night', 'event'], {
    kicker: 'Listening room · Thursday 8 PM', head: 'Side A, side B, no phones', sub: 'One record, played start to finish on a proper system. Tea and quiet included.', brand: 'Low Hum Records', handle: '@lowhum.example', labels: { no: 'Session 18', photo: 'music' },
  }),
  st('st4g-gallery-memory', 'g4Gallery', 'stone', 'tiro-cormorant', 'In loving memory story (photo)', ['topic:memorial', 'in memory', 'tribute', 'remembrance', 'flowers', 'condolence'], {
    kicker: 'In loving memory', head: 'Ruth Alder', head2: '1941 – 2026', sub: 'Gardener, teacher and the best listener on Maple Street. Her roses will bloom again this spring.', labels: { no: 'Beloved', photo: 'flowers' },
  }),

  /* g4Columns */
  li('li4g-columns-meetings', 'g4Columns', 'mono', 'grotesk-plex', 'Three rules for better meetings', ['topic:business', 'meetings', 'productivity', 'workplace', 'team tips'], {
    kicker: 'Team handbook', head: 'Three rules for calmer meetings', items: ['Agenda first|No agenda, no meeting. Send it the day before.', 'Twenty-five minutes|Short by default. Leave time to walk to the next one.', 'One owner|Every action leaves the room with a name next to it.'], brand: 'Northline', handle: 'northline.example', labels: { no: '03' },
  }),
  ig('ig4g-columns-study', 'g4Columns', 'sky', 'jakarta-jakarta', 'Study system in three parts', ['topic:education', 'study tips', 'students', 'exam prep', 'learning'], {
    kicker: 'Study smarter', head: 'A study system in *three parts*', items: ['Plan|Pick one topic per session, not a whole chapter.', 'Recall|Close the book and write what you remember.', 'Review|Revisit after one day, three days and a week.'], brand: 'Brightdesk Tutors', handle: '@brightdesk.example', labels: { no: '3×' },
  }),
  xp('xp4g-columns-shipped', 'g4Columns', 'slate', 'grotesk-plex', 'Product update: what shipped (16:9)', ['topic:technology', 'product update', 'release notes', 'saas', 'changelog'], {
    kicker: 'Quarterly update', head: 'What we shipped this quarter', items: ['Offline mode|Edit anywhere. Changes sync when you are back online.', 'Shared folders|Invite a teammate to one folder, not your whole account.', 'Faster search|Results in under 100 ms for most libraries.'], brand: 'Tally Notes', handle: 'tallynotes.example', labels: { no: 'Q3' },
  }),
  st('st4g-columns-sleep', 'g4Columns', 'ocean', 'poppins-dmsans', 'Sleep basics health story', ['topic:health', 'sleep', 'wellbeing', 'health tips', 'routine'], {
    kicker: 'Health basics', head: 'Better sleep starts in the morning', items: ['Morning light|Ten minutes outside sets your body clock for the day.', 'Caffeine cut-off|Last coffee before 2 PM, even on busy days.', 'Same wake time|Weekends too. Your body likes a rhythm.'], brand: 'Harbour Health Clinic', handle: 'harbourhealth.example', labels: { no: '01' },
  }, 'story'),
  fb('fb4g-columns-donation', 'g4Columns', 'mint', 'montserrat-opensans', 'Where your donation goes (charity)', ['topic:nonprofit', 'donation', 'charity', 'fundraising', 'impact'], {
    kicker: 'Where your $25 goes', head: 'Small gift, three real things', items: ['Meals|Feeds a family of four for two days through our pantry.', 'Rides|Covers two trips to medical appointments for a senior.', 'Books|Puts five new picture books in a classroom library.'], brand: 'Open Door Network', handle: 'opendoor.example', labels: { no: '$25' },
  }, 'fb-portrait'),
  pin('pin4g-columns-budget', 'g4Columns', 'paper', 'dmserif-dmsans', '50/30/20 budget pin', ['topic:finance', 'budgeting', 'money tips', 'personal finance', 'savings plan'], {
    kicker: 'Simple budgeting', head: 'The 50/30/20 split, explained', items: ['50% needs|Rent, groceries, transport, insurance and minimum payments.', '30% wants|Eating out, hobbies, trips and the new pair of shoes.', '20% future|Savings, extra debt payments and your emergency fund.'], brand: 'Plain Money', handle: 'plainmoney.example', labels: { no: '50/30/20' },
  }),

  /* g4BigWord */
  ig('ig4g-bigword-begin', 'g4BigWord', 'paper', 'playfair-lato', 'Motivational big word post (begin)', ['topic:motivation', 'new start', 'inspiration', 'monday motivation', 'typography'], {
    kicker: 'Note to self', head: 'You do not need a perfect plan. You need a first step.', sub: 'Write the first line. Make the first call. Start badly and adjust.', brand: 'Daily Nudge', handle: '@dailynudge.example', labels: { word: 'Begin', no: '№ 041' },
  }),
  qu('qu4g-bigword-breathe', 'g4BigWord', 'mint', 'jakarta-jakarta', 'Breathe quote story (big word)', ['topic:motivation', 'topic:health', 'mindfulness', 'calm', 'breathing', 'self care'], {
    kicker: 'A reminder', head: 'In for four, hold for four, out for six.', sub: 'Repeat three times before you answer that email.', brand: 'Quiet Hour', handle: '@quiethour.example', labels: { word: 'Breathe', wf: 'josefin-sans' },
  }, 'story'),
  xp('xp4g-bigword-monday', 'g4BigWord', 'sunshine', 'anton-roboto', 'Funny Monday big word post (16:9)', ['topic:humor', 'monday', 'relatable', 'office humor', 'weekday'], {
    kicker: 'Weekly forecast', head: 'Heavy coffee in the morning, scattered emails by noon.', sub: 'Visibility improves around Thursday.', brand: 'Desk Weather', handle: '@deskweather.example', labels: { word: 'Monday' },
  }),
  fb('fb4g-bigword-grace', 'g4BigWord', 'ivory', 'cormorant-vibes', 'Faith community gathering post (grace)', ['topic:religion', 'church', 'sunday service', 'community', 'worship'], {
    kicker: 'Sunday gathering · 10 AM', head: 'All are welcome at the table', sub: 'Songs, a short reflection and a shared lunch afterwards. Children’s corner open.', brand: 'Hillside Chapel', handle: 'hillsidechapel.example', labels: { word: 'Grace', wf: 'cormorant-garamond' },
  }),
  li('li4g-bigword-focus', 'g4BigWord', 'slate', 'grotesk-plex', 'Focus productivity post', ['topic:business', 'topic:motivation', 'productivity', 'deep work', 'leadership'], {
    kicker: 'Leadership notes', head: 'Saying no to good ideas is how great ones get done.', sub: 'This quarter we are doing three things, and doing them well.', brand: 'Mara Okafor · COO', handle: 'northline.example', labels: { word: 'Focus', wf: 'archivo-black' },
  }),
  pin('pin4g-bigword-slow', 'g4BigWord', 'terracotta', 'dmserif-dmsans', 'Slow living pin', ['topic:lifestyle', 'slow living', 'weekend', 'simple life', 'wellbeing'], {
    kicker: 'Slow weekend ideas', head: 'Bake something. Walk without headphones. Call your grandmother.', sub: 'Twelve small ideas for a weekend that does not feel like a to-do list.', cta: 'Save for Saturday', brand: 'Homeward', handle: 'homeward.example', labels: { word: 'Slow', wf: 'abril-fatface' },
  }),

  /* g4Timeline */
  li('li4g-timeline-story', 'g4Timeline', 'sky', 'montserrat-opensans', 'Company history timeline post', ['topic:business', 'company history', 'milestones', 'anniversary', 'about us'], {
    kicker: 'Twelve years in four steps', head: 'How a two-person studio grew up', items: ['2014|Two founders, one borrowed desk', '2017|First 100 clients', '2021|Opened our second office', '2026|62 people, still one coffee machine'], brand: 'Northline', handle: 'northline.example',
  }),
  st('st4g-timeline-bedtime', 'g4Timeline', 'lavender', 'fredoka-nunito', 'Kids bedtime routine story', ['topic:kids', 'bedtime routine', 'parenting', 'family', 'sleep'], {
    kicker: 'Bedtime, made easy', head: 'Our calm bedtime routine', items: ['6:30 PM|Bath and pyjamas', '6:50 PM|Brush teeth together', '7:00 PM|Two books, one song', '7:20 PM|Lights low, cuddles', '7:30 PM|Goodnight!'], brand: 'Little Lantern', handle: '@littlelantern.example',
  }, 'story'),
  xp('xp4g-timeline-mission', 'g4Timeline', 'midnight', 'grotesk-plex', 'Space mission timeline (16:9)', ['topic:science', 'space', 'mission', 'astronomy', 'probe'], {
    kicker: 'Mission log · fictional probe', head: 'Kestrel-2: from launch to the outer moon', items: ['Day 0|Launch and solar panels open', 'Day 41|Gravity assist past Earth', 'Year 2|Asteroid belt crossing', 'Year 6|Orbit insertion and first images'], brand: 'Curious Lab', handle: '@curiouslab.example',
  }),
  ig('ig4g-timeline-buying', 'g4Timeline', 'paper', 'dmserif-dmsans', 'Home buying timeline post', ['topic:real-estate', 'first home', 'home buying', 'mortgage', 'realtor tips'], {
    kicker: 'First home?', head: 'Buying a home, step by step', items: ['Week 1|Get pre-approved', 'Weeks 2–6|View and shortlist', 'Week 7|Offer and survey', 'Week 12|Keys in your hand'], brand: 'Keystone Realty', handle: '@keystone.example',
  }, 'ig-portrait'),
  fb('fb4g-timeline-election', 'g4Timeline', 'slate', 'jakarta-jakarta', 'Local election calendar post (civic)', ['topic:politics', 'election calendar', 'vote', 'civic reminder', 'local election'], {
    kicker: 'Lakeview County · sample dates', head: 'Your local election calendar', items: ['1 Oct|Registration deadline', '14 Oct|Mail ballots go out', '21 Oct|Early voting opens', '4 Nov|Election day, 7 AM–8 PM'], brand: 'Lakeview Votes', handle: 'lakeviewvotes.example',
  }),
  pin('pin4g-timeline-day', 'g4Timeline', 'ocean', 'poppins-dmsans', 'One day in a seaside town pin', ['topic:travel', 'day trip', 'itinerary', 'seaside', 'travel guide'], {
    kicker: 'Port Ellery in one day', head: 'A slow day by the sea', items: ['8 AM|Harbour bakery breakfast', '10 AM|Cliff path to the lighthouse', '1 PM|Fish lunch on the pier', '4 PM|Swim at Gull Cove', '7 PM|Sunset from the old fort'], brand: 'Wayfarer Trips', handle: 'wayfarer.example',
  }),

  /* g4Index */
  ig('ig4g-index-briefing', 'g4Index', 'paper', 'notoserif-playfair', 'Morning news briefing contents', ['topic:news', 'news briefing', 'daily news', 'headlines', 'newsletter'], {
    kicker: 'Morning briefing · Tue', head: 'Five stories before your coffee', items: ['Bridge reopens after repairs|City', 'New bus routes from Monday|Transport', 'School lunch menu changes|Education', 'Local team wins the cup|Sport', 'Rain clears by noon|Weather'], brand: 'Harbor Herald', handle: '@harborherald.example',
  }),
  li('li4g-index-course', 'g4Index', 'slate', 'jakarta-jakarta', 'Online course outline post', ['topic:education', 'online course', 'curriculum', 'lessons', 'training'], {
    kicker: 'Free course · 6 lessons', head: 'Data basics for busy managers', items: ['Reading a chart honestly|12 min', 'Averages that lie|9 min', 'Asking better questions|15 min', 'Simple dashboards|18 min', 'Sharing results|10 min', 'Final project|30 min'], cta: 'Enrol at learnwell.example', brand: 'LearnWell', handle: 'learnwell.example',
  }),
  pin('pin4g-index-menu', 'g4Index', 'coral', 'playfair-lato', 'Weeknight dinner plan pin', ['topic:food', 'meal plan', 'weeknight dinners', 'recipes', 'meal prep'], {
    kicker: 'Weeknight meal plan', head: 'Five dinners, one shopping list', items: ['Lemon chickpea pasta|Mon', 'Sheet-pan fajitas|Tue', 'Miso salmon bowls|Wed', 'Spinach dal|Thu', 'Homemade pizza|Fri', 'Leftovers, proudly|Sat'], brand: 'Sunday Pantry', handle: 'sundaypantry.example',
  }),
  xp('xp4g-index-tournament', 'g4Index', 'lime', 'grotesk-plex', 'Gaming tournament schedule (16:9)', ['topic:gaming', 'tournament', 'esports', 'schedule', 'stream'], {
    kicker: 'Weekend cup · schedule', head: 'Bracket day', items: ['Group stage|10:00', 'Quarter-finals|13:30', 'Semi-finals|16:00', 'Grand final|19:00', 'Awards|21:00'], brand: 'Pixel Harbor League', handle: '@pixelharbor.example',
  }),
  st('st4g-index-setlist', 'g4Index', 'dusk', 'bebas-inter', 'Concert setlist story', ['topic:music', 'setlist', 'concert', 'live show', 'band'], {
    kicker: 'Tonight’s setlist', head: 'The Night Ferries live', items: ['Harbour Lights|Opener', 'Paper Planes|', 'Slow Tide|New', 'Northern Line|', 'Glass Houses|', 'Last Ferry Home|Encore', 'Goodnight Song|Encore'], brand: 'The Night Ferries', handle: '@nightferries.example',
  }, 'story'),
  fb('fb4g-index-money', 'g4Index', 'forest', 'dmserif-dmsans', 'New year money checklist', ['topic:finance', 'money checklist', 'new year', 'financial planning', 'savings'], {
    kicker: 'January money checklist', head: 'Six money jobs for a fresh year', items: ['Cancel unused subscriptions|20 min', 'Check your credit report|15 min', 'Raise your savings transfer|5 min', 'Review insurance renewals|30 min', 'Set a fun-money budget|10 min', 'Book a tax reminder|2 min'], brand: 'Plain Money', handle: 'plainmoney.example',
  }),

  /* g4Orb */
  ig('ig4g-orb-sun', 'g4Orb', 'sunshine', 'grotesk-plex', 'Science fact post (the Sun)', ['topic:science', 'space fact', 'astronomy', 'the sun', 'did you know'], {
    kicker: 'Fact of the day', head: 'The Sun is a medium-sized star', sub: 'About 1.3 million Earths could fit inside it, and it is only middle of the pack.', cta: 'More facts every Friday', brand: 'Curious Lab', handle: '@curiouslab.example',
  }),
  xp('xp4g-orb-dark', 'g4Orb', 'midnight', 'grotesk-plex', 'App feature launch (dark mode, 16:9)', ['topic:technology', 'app update', 'dark mode', 'feature launch', 'product'], {
    kicker: 'New in version 5', head: 'Dark mode is here', sub: 'Easier on the eyes at night and kinder to your battery. Turn it on in Settings › Display.', cta: 'Update today', brand: 'Tally Notes', handle: 'tallynotes.example',
  }),
  st('st4g-orb-spf', 'g4Orb', 'coral', 'poppins-dmsans', 'Daily sunscreen reminder story', ['topic:beauty', 'topic:health', 'spf', 'sunscreen', 'skincare tip'], {
    kicker: 'Skin tip', head: 'SPF every single day', sub: 'Clouds block light, not UV. Two finger-lengths for face and neck, reapply at lunch.', cta: 'Shop mineral SPF 50', brand: 'Dewpoint', handle: '@dewpoint.example',
  }, 'story'),
  fb('fb4g-orb-ten', 'g4Orb', 'royal', 'montserrat-opensans', 'Business 10th anniversary post', ['topic:celebration', 'topic:business', 'anniversary', 'milestone', 'thank you'], {
    kicker: 'Thank you', head: 'We turned 10', sub: 'Ten years, 8,000 customers and one very patient landlord. Cake at the shop all Saturday.', cta: 'See you Saturday', brand: 'Bramble Books', handle: '@bramblebooks.example',
  }),
  li('li4g-orb-refresh', 'g4Orb', 'lavender', 'jakarta-jakarta', 'Brand refresh announcement', ['topic:marketing', 'rebrand', 'brand identity', 'announcement', 'design'], {
    kicker: 'Same team, new look', head: 'Meet our new brand', sub: 'A softer palette, a clearer logo and a website that finally loads fast on phones.', cta: 'Take a look at clearpath.example', brand: 'Clearpath', handle: 'clearpath.example',
  }),
  qu('qu4g-orb-steps', 'g4Orb', 'mint', 'dmserif-dmsans', 'Small steps quote card', ['topic:motivation', 'quote', 'progress', 'encouragement', 'daily quote'], {
    kicker: 'Daily quote', head: 'Small steps still move you forward', sub: 'Progress you can repeat beats a sprint you cannot.', brand: 'Daily Nudge', handle: '@dailynudge.example',
  }),

  /* g4SideTab */
  li('li4g-side-savings', 'g4SideTab', 'forest', 'dmserif-dmsans', 'Savings rate tip post', ['topic:finance', 'savings', 'interest rate', 'personal finance', 'money tips'], {
    kicker: 'Sample rate', head: 'Is your emergency fund earning anything?', sub: 'Many easy-access accounts now pay over 4%. Compare before you leave cash idle.', items: ['Check the rate each quarter', 'Keep three months of costs', 'General education, not advice'], stats: [{ v: '4.1%', l: 'sample easy-access rate' }], brand: 'Plain Money', handle: 'plainmoney.example',
  }),
  ig('ig4g-side-water', 'g4SideTab', 'sky', 'poppins-dmsans', 'Hydration health tip post', ['topic:health', 'hydration', 'water', 'wellness tip', 'habits'], {
    kicker: 'Daily habit', head: 'Drink before you are thirsty', sub: 'Keep a bottle where you can see it and refill it at every meal.', items: ['A glass when you wake up', 'One with every meal', 'More on hot or active days'], stats: [{ v: '8', l: 'glasses a day, roughly' }], brand: 'Harbour Health Clinic', handle: '@harbourhealth.example',
  }),
  fb('fb4g-side-meals', 'g4SideTab', 'terracotta', 'montserrat-opensans', 'Charity impact number post', ['topic:nonprofit', 'food bank', 'impact report', 'volunteers', 'thank you'], {
    kicker: 'This month', head: 'You helped serve 1,240 hot meals', sub: 'Thank you to 86 volunteers and every neighbour who dropped off a tin.', items: ['Next shift: Saturday 9 AM', 'Most needed: rice and oil'], stats: [{ v: '1,240', l: 'meals served in October' }], cta: 'Volunteer with us', brand: 'Open Door', handle: 'opendoor.example',
  }),
  xp('xp4g-side-survey', 'g4SideTab', 'paper', 'notoserif-playfair', 'Local survey result (news, 16:9)', ['topic:news', 'survey', 'poll results', 'local news', 'data'], {
    kicker: 'Sample data', head: 'Most Riverton residents want more bike lanes', sub: 'Our reader survey of 1,900 people found strong support for safer routes to schools.', stats: [{ v: '72%', l: 'support new bike lanes' }], brand: 'Harbor Herald', handle: '@harborherald.example',
  }),
  st('st4g-side-steps', 'g4SideTab', 'lime', 'bebas-inter', 'Daily steps fitness story', ['topic:fitness', 'steps', 'walking', 'daily goal', 'activity'], {
    kicker: 'Daily goal', head: 'Walk the long way round', sub: 'Take calls on foot, use the far car park and add a ten-minute loop after dinner.', items: ['Morning walk · 3,000', 'Lunch loop · 2,500', 'Evening stroll · 4,500'], stats: [{ v: '10K', l: 'steps a day' }], brand: 'Pulse Coaching', handle: '@pulsecoach.example',
  }, 'story'),
  pin('pin4g-side-reading', 'g4SideTab', 'blush', 'playfair-lato', 'Reading habit pin', ['topic:education', 'topic:lifestyle', 'reading', 'books', 'habit'], {
    kicker: 'Reading habit', head: 'How to read 20 books this year', sub: 'Twenty pages a day is about a book every two weeks. Keep one by the bed and one in your bag.', items: ['Audiobooks count', 'Quit books you do not enjoy', 'Read before screens'], stats: [{ v: '20', l: 'pages a day' }], brand: 'Bramble Books', handle: 'bramblebooks.example',
  }),

  /* g4Memo */
  li('li4g-memo-closed', 'g4Memo', 'slate', 'jakarta-jakarta', 'Office closure memo post', ['topic:business', 'office notice', 'holiday closure', 'announcement', 'team'], {
    date: '14 Nov', head: 'Office closed Friday for our team day', sub: 'Support stays open by email and replies within four hours. Normal hours return Monday 9 AM.', items: ['To|All clients and partners', 'From|The Northline team', 'Re|Friday 21 November'], author: 'Mara Okafor', brand: 'Northline', handle: 'northline.example', labels: { memo: 'Notice' },
  }),
  ig('ig4g-memo-plants', 'g4Memo', 'mint', 'poppins-dmsans', 'Funny memo to houseplants', ['topic:humor', 'plants', 'funny memo', 'plant parent', 'relatable'], {
    date: 'Monday', head: 'Please stop dying the moment I go on holiday', sub: 'I left you a self-watering spike, a neighbour and a playlist. This is your final warning.', items: ['To|The fern, mostly', 'From|Your exhausted owner', 'Re|Behaviour'], author: 'Management', handle: '@plantparent.example', labels: { memo: 'Memo' },
  }),
  fb('fb4g-memo-picture', 'g4Memo', 'sky', 'fredoka-nunito', 'School picture day notice', ['topic:kids', 'topic:education', 'school notice', 'picture day', 'parents'], {
    date: 'Thu 20 Nov', head: 'Picture day is next Thursday', sub: 'Smiles required, uniforms optional for the second photo. Siblings can be photographed together at 3:15.', items: ['To|Families of Years 1–4', 'From|Maple Grove Primary', 'Bring|A comb and a smile'], author: 'Ms Patel', brand: 'Maple Grove Primary', handle: 'maplegrove.example', labels: { memo: 'Note home' },
  }),
  st('st4g-memo-partner', 'g4Memo', 'blush', 'cormorant-vibes', 'Sweet note to partner story', ['topic:love', 'love note', 'partner', 'romantic', 'sweet message'], {
    date: 'Today', head: 'Dinner is on me tonight', sub: 'Also the washing up. Also the bad movie of your choice. You have had a long week and I noticed.', items: ['To|My favourite person', 'From|Me', 'Re|Tonight'], author: 'Love, Sam', labels: { memo: 'A small note' },
  }, 'story'),
  xp('xp4g-memo-fooddrive', 'g4Memo', 'ivory', 'playfair-lato', 'Faith community food drive memo (16:9)', ['topic:religion', 'topic:nonprofit', 'food drive', 'volunteers', 'community'], {
    date: 'Sun 23 Nov', head: 'Volunteers needed for the food drive', sub: 'We are packing 300 boxes after the morning service. Every pair of hands helps.', items: ['Where|Hillside hall', 'When|12:30 – 3 PM', 'Bring|Tins, rice, a friend'], author: 'Pastor Ellen Ruiz', brand: 'Hillside Community Chapel', handle: 'hillsidechapel.example', labels: { memo: 'Notice' },
  }),
  pin('pin4g-memo-reset', 'g4Memo', 'paper', 'dmserif-dmsans', 'Weekend reset list pin', ['topic:lifestyle', 'sunday reset', 'cleaning', 'routine', 'planning'], {
    date: 'Sunday', head: 'The one-hour Sunday reset', sub: 'Clear surfaces, run a load of laundry, plan three dinners and set out Monday’s clothes. Done by lunch.', items: ['Kitchen|Clear and wipe', 'Laundry|One load, folded', 'Week|Three meals planned'], author: 'Future me says thanks', brand: 'Homeward', handle: 'homeward.example', labels: { memo: 'Reset list' },
  }),

  /* g4Define */
  ig('ig4g-define-procrastinate', 'g4Define', 'paper', 'notoserif-playfair', 'Funny dictionary definition (procrastinate)', ['topic:humor', 'definition', 'procrastination', 'relatable', 'dictionary'], {
    kicker: 'Word of the day', head: 'Procrastinate', sub: '“I will start the report right after I reorganise every drawer.”', items: ['To clean the entire kitchen instead of answering one email.', 'A deep sudden interest in the history of spoons.'], brand: 'Desk Weather', handle: '@deskweather.example', labels: { ph: '/proh·kras·tuh·nayt/', pos: 'verb' },
  }),
  qu('qu4g-define-resilience', 'g4Define', 'ocean', 'dmserif-dmsans', 'Resilience definition quote card', ['topic:motivation', 'definition', 'resilience', 'strength', 'mindset'], {
    kicker: 'Define it', head: 'Resilience', sub: 'Not never falling. Getting up a little faster each time.', items: ['The ability to bend without breaking.', 'Trying again on Tuesday after a rotten Monday.'], brand: 'Daily Nudge', handle: '@dailynudge.example', labels: { ph: '/rih·zil·yuhns/', pos: 'noun' },
  }),
  li('li4g-define-brand', 'g4Define', 'mono', 'grotesk-plex', 'What is a brand (definition post)', ['topic:marketing', 'branding', 'definition', 'brand strategy', 'marketing tips'], {
    kicker: 'Marketing glossary', head: 'Brand', sub: 'Your logo is a signature. Your brand is your reputation.', items: ['What people say about you when you are not in the room.', 'The promise customers trust you to keep, every time.'], brand: 'Clearpath', handle: 'clearpath.example', labels: { ph: '/brand/', pos: 'noun' },
  }),
  fb('fb4g-define-brunch', 'g4Define', 'coral', 'playfair-lato', 'Brunch definition cafe post', ['topic:food', 'brunch', 'cafe', 'weekend', 'definition'], {
    kicker: 'Café dictionary', head: 'Brunch', sub: 'Served 9 AM – 2 PM every Saturday and Sunday at Bloom Café.', items: ['A meal too late for breakfast and too fun for lunch.', 'An excuse for pancakes at noon.'], brand: 'Bloom Café', handle: '@bloomcafe.example', labels: { ph: '/bruhnch/', pos: 'noun' },
  }),
  xp('xp4g-define-speedrun', 'g4Define', 'lime', 'grotesk-plex', 'Gaming glossary: speedrun (16:9)', ['topic:gaming', 'gaming glossary', 'speedrun', 'gamer', 'definition'], {
    kicker: 'Gamer glossary', head: 'Speedrun', sub: 'Our community record: 41 min 07 s. Can you beat it this weekend?', items: ['Finishing a game as fast as possible, often with clever shortcuts.', 'Why someone in your house has played one level 600 times.'], brand: 'Pixel Harbor League', handle: '@pixelharbor.example', labels: { ph: '/speed·ruhn/', pos: 'noun · verb' },
  }),
  st('st4g-define-home', 'g4Define', 'blush', 'cormorant-vibes', 'Love definition story (home)', ['topic:love', 'definition', 'romantic', 'home', 'partner'], {
    kicker: 'Defined by us', head: 'Home', sub: 'Tag the person who feels like home.', items: ['Not a place, a person.', 'Where someone saves you the last slice.', 'Your hand in mine on the sofa.'], labels: { ph: '/hohm/', pos: 'noun' },
  }, 'story'),

  /* g4Swatch */
  ig('ig4g-swatch-autumn', 'g4Swatch', 'terracotta', 'dmserif-dmsans', 'Autumn fashion colour palette', ['topic:fashion', 'colour palette', 'autumn style', 'mood board', 'outfit ideas'], {
    kicker: 'Mood board', head: 'The autumn edit', sub: 'Four colours that go with everything you already own.', items: ['Rust|#A34A22', 'Olive|#5E6E42', 'Oat|#E6D2BB', 'Espresso|#3D2314'], brand: 'Atelier Juno', handle: '@atelierjuno.example', labels: { photo: 'fashion' },
  }),
  pin('pin4g-swatch-nails', 'g4Swatch', 'blush', 'playfair-lato', 'Nail colour trends pin', ['topic:beauty', 'nail colours', 'nail art', 'trends', 'manicure'], {
    kicker: 'Season shades', head: 'Four nail colours we love right now', sub: 'Soft, polished and right for every office.', items: ['Rose clay|Satin', 'Sand|Cream', 'Mulberry|Gloss', 'Cocoa|Gloss'], cta: 'Book a manicure', brand: 'Velour Lab', handle: 'velourlab.example', labels: { photo: 'beauty' },
  }),
  fb('fb4g-swatch-living', 'g4Swatch', 'ocean', 'poppins-dmsans', 'Living room paint palette', ['topic:real-estate', 'topic:lifestyle', 'interior colours', 'paint palette', 'home decor'], {
    kicker: 'Before you paint', head: 'A calm living room palette', sub: 'Tested on north-facing walls in three of our recent listings.', items: ['Sea glass|Walls', 'Driftwood|Trim', 'Linen|Ceiling', 'Ink|Accents'], brand: 'Keystone Realty', handle: 'keystone.example', labels: { photo: 'rooms' },
  }),
  li('li4g-swatch-brand', 'g4Swatch', 'lavender', 'jakarta-jakarta', 'Brand colour system post', ['topic:marketing', 'brand colours', 'design system', 'brand guidelines', 'identity'], {
    kicker: 'Brand system', head: 'Our new colour system', sub: 'Every colour passes contrast checks for text and buttons.', items: ['Violet|Primary', 'Orchid|Accent', 'Haze|Base', 'Night|Text'], brand: 'Clearpath', handle: 'clearpath.example', labels: { photo: 'workspace' },
  }),
  st('st4g-swatch-wedding', 'g4Swatch', 'ivory', 'cormorant-vibes', 'Wedding colour palette story', ['topic:love', 'topic:celebration', 'wedding palette', 'wedding planning', 'colours'], {
    kicker: 'Our wedding palette', head: 'Navy, champagne & sage', sub: 'Guests, feel free to wear any of these. Or anything that makes you happy.', items: ['Gold|Accents', 'Champagne|Florals', 'Sand|Linen', 'Navy|Suits'], labels: { photo: 'wedding' },
  }, 'story'),
  xp('xp4g-swatch-coast', 'g4Swatch', 'sky', 'dmserif-dmsans', 'Colours of the coast (nature, 16:9)', ['topic:nature', 'coast', 'colour palette', 'seaside', 'mood board'], {
    kicker: 'Field palette', head: 'Colours of the coast', sub: 'Picked on a walk from Gull Cove to the lighthouse.', items: ['Deep water|Blue', 'Foam|Pale', 'Sea grass|Soft', 'Storm|Ink'], brand: 'Wayfarer Trips', handle: '@wayfarer.example', labels: { photo: 'beach' },
  }),

  /* g4Offset */
  ig('ig4g-offset-linen', 'g4Offset', 'paper', 'cinzel-garamond', 'New season linen fashion post', ['topic:fashion', 'new collection', 'linen', 'clothing', 'new arrivals'], {
    kicker: 'New season', head: 'Linen, made to be lived in', sub: 'Washed for softness, cut a little loose. Five colours, from $68.', cta: 'Shop now →', brand: 'Atelier Juno', handle: '@atelierjuno.example', labels: { photo: 'fashion' },
  }),
  fb('fb4g-offset-pasta', 'g4Offset', 'coral', 'playfair-lato', 'Restaurant pasta night post', ['topic:food', 'pasta night', 'restaurant', 'weekly special', 'dinner'], {
    kicker: 'Every Tuesday', head: 'Pasta night is back', sub: 'Three fresh pastas, a glass of house wine and tiramisu to share. $22 per person.', cta: 'Book at saffrontable.example', brand: 'Saffron Table', handle: '@saffrontable.example', labels: { photo: 'food' },
  }, 'fb-portrait'),
  li('li4g-offset-studio', 'g4Offset', 'slate', 'grotesk-plex', 'New office studio announcement', ['topic:business', 'new office', 'workspace', 'company news', 'hiring'], {
    kicker: 'Company news', head: 'Our new studio is open', sub: 'More light, more desks and a proper kitchen. Come by for coffee next Friday.', cta: 'We are hiring', brand: 'Northline', handle: 'northline.example', labels: { photo: 'workspace' },
  }),
  pin('pin4g-offset-hills', 'g4Offset', 'forest', 'dmserif-dmsans', 'Weekend in the hills travel pin', ['topic:travel', 'weekend getaway', 'cabin', 'hills', 'travel ideas'], {
    kicker: 'Weekend getaway', head: 'Two quiet days in the hills', sub: 'A cabin with a wood stove, a ridge walk and the best breakfast in the valley.', cta: 'See the full plan', brand: 'Wayfarer Trips', handle: 'wayfarer.example', labels: { photo: 'mountain' },
  }),
  st('st4g-offset-night', 'g4Offset', 'lavender', 'poppins-dmsans', 'Night skincare routine story', ['topic:beauty', 'night routine', 'skincare', 'self care', 'beauty tips'], {
    kicker: 'Night routine', head: 'Cleanse, treat, seal', sub: 'Three steps, five minutes, better mornings. Start slow with any active.', cta: 'Shop the routine', brand: 'Dewpoint', handle: '@dewpoint.example', labels: { photo: 'cosmetics' },
  }, 'story'),
  xp('xp4g-offset-read', 'g4Offset', 'ivory', 'notoserif-playfair', 'Read more, scroll less (16:9)', ['topic:lifestyle', 'topic:education', 'reading', 'books', 'digital detox'], {
    kicker: 'November challenge', head: 'Read more, scroll less', sub: 'Swap twenty minutes of scrolling for twenty pages. Join 3,400 readers this month.', cta: 'Join at bramblebooks.example', brand: 'Bramble Books', handle: '@bramblebooks.example', labels: { photo: 'books' },
  }),

  /* g4Ruler */
  fb('fb4g-ruler-fund', 'g4Ruler', 'mint', 'montserrat-opensans', 'Fundraising progress post', ['topic:nonprofit', 'fundraiser', 'donation goal', 'progress', 'campaign'], {
    kicker: 'Playground appeal', head: 'We are *64%* of the way there', sub: 'Help us build an accessible playground for every child in Riverton.', stats: [{ v: '$32,000', l: 'raised so far' }, { v: '412', l: 'donors' }, { v: '18 days', l: 'to go' }], brand: 'Open Door Network', handle: 'opendoor.example', labels: { pct: '64', value: '64%' },
  }),
  ig('ig4g-ruler-marathon', 'g4Ruler', 'lime', 'bebas-inter', 'Marathon training progress post', ['topic:fitness', 'marathon', 'running', 'training plan', 'progress'], {
    kicker: 'Training block · week 11', head: 'Halfway is behind me', sub: 'Long run done, legs heavy, spirits high.', stats: [{ v: '412 km', l: 'run so far' }, { v: '28 km', l: 'longest run' }, { v: '7', l: 'weeks to race' }], brand: 'Pulse Coaching', handle: '@pulsecoach.example', labels: { pct: '58', value: '58%' },
  }, 'ig-portrait'),
  li('li4g-ruler-goal', 'g4Ruler', 'sky', 'jakarta-jakarta', 'Quarterly goal progress post', ['topic:business', 'okr', 'quarterly goal', 'team update', 'progress report'], {
    kicker: 'Q4 progress · sample data', head: 'New customers, eight weeks in', sub: 'Ahead of plan thanks to the referral programme.', stats: [{ v: '780', l: 'of 1,000 new customers' }, { v: '+31%', l: 'from referrals' }, { v: '5 wks', l: 'left in quarter' }], brand: 'Tally Notes', handle: 'tallynotes.example', labels: { pct: '78', value: '78%' },
  }),
  st('st4g-ruler-reading', 'g4Ruler', 'candy', 'fredoka-nunito', 'Kids reading challenge story', ['topic:education', 'topic:kids', 'reading challenge', 'library', 'school'], {
    kicker: 'Library reading challenge', head: 'Class 3B has read 41 books!', sub: 'Only 9 to go before our pizza party. Keep those reading logs coming.', stats: [{ v: '41', l: 'books read' }, { v: '50', l: 'goal' }], brand: 'Maple Grove Primary', handle: '@maplegrove.example', labels: { pct: '82', value: '41 / 50' },
  }, 'story'),
  xp('xp4g-ruler-register', 'g4Ruler', 'slate', 'grotesk-plex', 'Voter registration drive progress (16:9)', ['topic:politics', 'voter registration', 'civic', 'volunteers', 'community goal'], {
    kicker: 'Lakeview registration drive · sample data', head: 'Every eligible neighbour, registered', sub: 'Non-partisan volunteers at libraries and markets all month.', stats: [{ v: '2,150', l: 'of 3,000 sign-ups' }, { v: '64', l: 'volunteers' }], brand: 'Lakeview Votes', handle: 'lakeviewvotes.example', labels: { pct: '72', value: '72%' },
  }),
  pin('pin4g-ruler-emergency', 'g4Ruler', 'paper', 'dmserif-dmsans', 'Emergency fund tracker pin', ['topic:finance', 'emergency fund', 'savings tracker', 'money goal', 'budget'], {
    kicker: 'Savings tracker', head: 'Building a three-month emergency fund', sub: 'Automate a transfer on payday and round up every card purchase.', stats: [{ v: '$4,500', l: 'saved' }, { v: '$7,500', l: 'goal' }, { v: '6 mo', l: 'to finish' }], brand: 'Plain Money', handle: 'plainmoney.example', labels: { pct: '60', value: '60%' },
  }),
];
