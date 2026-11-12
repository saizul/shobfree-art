/** W4-L editorial style sets on social + posters, weighted to the thinnest topics (memorial, religion, politics). */
import type { Entry } from '../catalog.ts';
import { ll } from './w4l-def.ts';

const cd = ll('condolence'), po = ll('poster'), st = ll('story'), ig = ll('instagram-post'), fb = ll('facebook-post');

export const W4L_SOCIAL: Entry[] = [
  /* ---------------- condolence (8) ---------------- */
  cd('cd4l-foil-dove', 'l4OccFoil', 'stone', 'cinzel-garamond', 'In loving memory post (silver dove)', ['topic:memorial', 'in loving memory', 'rest in peace', 'condolence post'], {
    kicker: 'In loving memory', head: 'Ruth Alder', head2: '1941 – 2026', sub: 'Gardener, teacher and the best listener on Maple Street.', labels: { motif: 'dove', tone: 'silver' },
  }),
  cd('cd4l-arch-lily', 'l4OccArch', 'stone', 'tiro-cormorant', 'Funeral announcement post (arch)', ['topic:memorial', 'funeral announcement', 'memorial service', 'obituary'], {
    kicker: 'With great sadness', head: 'Thomas Byrne, 1950 – 2026', sub: 'A celebration of his life will be held at Harbour Hall.', date: 'Saturday 22 November · 2 PM', labels: { motif: 'flower,star' },
  }),
  cd('cd4l-letter-family', 'l4OccLetter', 'paper', 'tiro-cormorant', 'Family thank-you for condolences post', ['topic:memorial', 'thank you for condolences', 'family message', 'grief'], {
    kicker: 'From the Osei family', head: 'Thank you', body: 'Your cards, meals and stories about Amara have carried us through these weeks. She would have been embarrassed by all the fuss, and secretly delighted.', labels: { sign: 'Kwame, Ama & family', motif: 'flower' },
  }),
  cd('cd4l-pattern-sympathy', 'l4OccPattern', 'stone', 'grotesk-plex', 'Business closure for bereavement post', ['topic:memorial', 'topic:business', 'closed for bereavement', 'notice'], {
    kicker: 'A note to our customers', head: 'Closed Friday in memory of our founder', sub: 'Walter Lee opened this shop in 1979. We will reopen Saturday at 9 AM.', brand: 'Lee & Sons Hardware', labels: { motif: 'leaf,flower' },
  }),
  cd('cd4l-swiss-dates', 'l4OccSwiss', 'mono', 'grotesk-plex', 'Minimal memorial post (Swiss dates)', ['topic:memorial', 'minimal memorial', 'rest in peace', 'tribute'], {
    kicker: 'In memory', head: 'Kenji Morales, our colleague and friend', sub: 'He made every room calmer. We will miss him every day.', date: '1979', place: '2026', labels: { num: '47', motif: 'candle' },
  }),
  cd('cd4l-menu-order', 'l4OccMenu', 'ivory', 'cinzel-garamond', 'Order of service post', ['topic:memorial', 'topic:religion', 'order of service', 'funeral programme'], {
    kicker: 'Hillside Chapel · 22 November', head: 'Order of service', items: ['2:00|Welcome', '2:10|Reading', '2:25|Hymn', '2:35|Tributes', '3:00|Prayer', '3:15|Tea in the hall'], labels: { motif: 'dove' },
  }),
  cd('cd4l-stamp-remember', 'l4OccStamp', 'stone', 'playfair-lato', 'Remembrance day post (stamp)', ['topic:memorial', 'remembrance day', 'we remember', 'veterans'], {
    kicker: '11 November', head: 'We remember them', sub: 'Two minutes of silence at 11 AM, Riverton Memorial Garden.', labels: { motif: 'flower', value: '11 Nov', pm: 'Remember', year: '2026' },
  }),
  cd('cd4l-polaroid-memories', 'l4OccPolaroids', 'paper', 'tiro-cormorant', 'Share a memory tribute post (polaroids)', ['topic:memorial', 'share a memory', 'tribute wall', 'celebration of life'], {
    kicker: 'Share your memories', head: 'Remembering Grandpa Joe', sub: 'Post a photo or a story in the comments. We are collecting them for the family.', labels: { caps: 'the allotment|sunday walks', photos: 'plants|nature' },
  }),

  /* ---------------- posters (7) ---------------- */
  po('po4l-menu-service', 'l4OccMenu', 'ivory', 'cinzel-garamond', 'Order of service poster (A4)', ['topic:memorial', 'order of service', 'funeral poster', 'memorial program'], {
    kicker: 'Celebrating the life of Thomas Byrne', head: 'Order of service', items: ['Welcome|Rev. S. Adeyemi', 'Reading|Psalm 23', 'Music|Abide with me', 'Tribute|His grandchildren', 'Prayer|All', 'Tea|Harbour Hall'], date: 'Saturday 22 November 2026 · 2 PM', labels: { motif: 'dove' },
  }, 'a4'),
  po('po4l-arch-notice', 'l4OccArch', 'stone', 'tiro-cormorant', 'Funeral notice poster (A4)', ['topic:memorial', 'funeral notice', 'obituary poster', 'memorial service'], {
    kicker: 'In loving memory', head: 'Ruth Alder', sub: 'Beloved mother, grandmother and gardener. Flowers welcome, or gifts to the library fund.', date: 'Friday 21 November · 11 AM · Hillside Chapel', labels: { motif: 'flower,star' },
  }, 'a4'),
  po('po4l-cover-tribute', 'l4OccCover', 'paper', 'playfair-lato', 'Tribute poster in magazine style (A4)', ['topic:memorial', 'tribute poster', 'life story', 'memorial display'], {
    kicker: 'A life well lived · 1941–2026', head: 'Ruth Alder: roses, books and kindness', sub: 'Sixty years of teaching, forty of gardening', labels: { mast: 'Ruth', photo: 'flowers', duo: '#1c1917|#efeae4' }, items: ['1965|First class at Brook School', '1982|Opened the library garden'],
  }, 'a4'),
  po('po4l-swiss-townhall', 'l4OccSwiss', 'sky', 'grotesk-plex', 'Town hall meeting poster (Swiss)', ['topic:politics', 'town hall poster', 'public meeting', 'community'], {
    kicker: 'Riverton Town Council', head: 'Public meeting: the new library', sub: 'See the plans, meet the architects and ask your questions.', date: 'Tue 18 Nov', time: '6 PM', place: 'Town Hall', labels: { num: '18', motif: 'house' },
  }),
  po('po4l-ticket-debate', 'l4OccTicket', 'slate', 'oswald-sourcesans', 'Candidate debate poster (ticket style)', ['topic:politics', 'candidate debate', 'election forum', 'civic event'], {
    kicker: 'Free entry · admit one', head: 'Ward 3 Candidates’ Forum', sub: 'Three candidates, one moderator, your questions.', date: 'Thu 23 Oct', time: '7 PM', place: 'College Hall', labels: { no: 'Seat free' },
  }),
  po('po4l-arch-concert', 'l4OccArch', 'royal', 'cinzel-garamond', 'Church choir concert poster', ['topic:religion', 'topic:music', 'choir concert', 'church event'], {
    kicker: 'Hillside Chapel Choir', head: 'An Evening of Song', sub: 'Hymns, spirituals and new music. Retiring collection for the food bank.', date: 'Saturday 7 March · 7 PM', labels: { motif: 'star,sparkle' },
  }),
  po('po4l-foil-interfaith', 'l4OccFoil', 'midnight', 'cinzel-garamond', 'Interfaith peace vigil poster (gold)', ['topic:religion', 'topic:nonprofit', 'peace vigil', 'interfaith', 'community'], {
    kicker: 'All faiths & none', head: 'A Vigil for Peace', head2: 'bring a candle', sub: 'Readings and silence together in the park.', date: 'Sunday 12 October · 7 PM · Riverside Park', labels: { motif: 'candle' },
  }),

  /* ---------------- stories (4) ---------------- */
  st('st4l-duo-memory', 'l4OccDuotone', 'stone', 'tiro-cormorant', 'In memory story (duotone flowers)', ['topic:memorial', 'in memory story', 'tribute', 'remembrance'], {
    kicker: 'Forever in our hearts', head: 'Amara Osei 1958 – 2026', sub: 'Doctor, mentor and friend to so many.', date: 'Service · Fri 14 Nov · 1 PM', labels: { photo: 'flowers', motif: 'leaf', duo: '#1c1917|#efeae4' },
  }, 'story'),
  st('st4l-foil-rip', 'l4OccFoil', 'midnight', 'cinzel-garamond', 'Rest in peace story (gold candle)', ['topic:memorial', 'rest in peace', 'rip', 'condolence story'], {
    kicker: 'Rest in peace', head: 'Walter Lee', head2: 'always in our hearts', sub: '1946 – 2026', labels: { motif: 'candle' },
  }, 'story'),
  st('st4l-letter-grief', 'l4OccLetter', 'paper', 'tiro-cormorant', 'Grief support message story', ['topic:memorial', 'topic:health', 'grief support', 'bereavement'], {
    kicker: 'If you are grieving', head: 'A gentle reminder', body: 'There is no right way to miss someone. Eat something warm, step outside for ten minutes, and let a friend sit with you. Our support group meets Tuesdays at 7.', labels: { sign: 'Still Here circle', motif: 'leaf' },
  }, 'story'),
  st('st4l-pattern-vote', 'l4OccPattern', 'sky', 'grotesk-plex', 'Polling day reminder story (pattern)', ['topic:politics', 'polling day', 'vote reminder', 'election day'], {
    kicker: 'Lakeview County · 3 November', head: 'Polls open 7 AM – 8 PM', sub: 'Bring ID. Find your polling place at lakeview.example/vote.', brand: 'Open Ballot Project', labels: { motif: 'star,house' },
  }, 'story'),

  /* ---------------- Instagram editorial set (12) ---------------- */
  ig('ig4l-cover-fashion', 'l4OccCover', 'blush', 'playfair-lato', 'Fashion magazine cover post', ['topic:fashion', 'magazine cover', 'lookbook', 'autumn collection'], {
    kicker: 'The autumn edit · Issue 09', head: 'Wool, linen & long walks', sub: 'Twelve pieces that last for years', labels: { mast: 'Folio', photo: 'fashion', flash: 'New in' }, items: ['Shop|The coat edit', 'Style|One scarf, 5 ways'],
  }),
  ig('ig4l-swiss-budget', 'l4OccSwiss', 'mint', 'grotesk-plex', 'Finance tip post (Swiss numeral)', ['topic:finance', 'saving tips', 'budgeting', 'money'], {
    kicker: 'Money basics', head: 'Save the first 10% of every pay', sub: 'Set it to move automatically on payday. General education, not advice.', labels: { num: '10%', motif: 'house' },
  }),
  ig('ig4l-duo-listing', 'l4OccDuotone', 'ocean', 'montserrat-opensans', 'Just listed real estate post (duotone)', ['topic:real-estate', 'just listed', 'open house', 'property listing'], {
    kicker: 'Just listed', head: '3-bed garden home, Juniper Close', sub: 'Light-filled kitchen, south garden, walk to school.', date: 'Open house Sat 11–1', labels: { photo: 'homes', motif: 'leaf', duo: '#06373a|#d7efe9' },
  }),
  ig('ig4l-doodle-monday', 'l4OccDoodle', 'sunshine', 'baloo-fredoka', 'Funny Monday doodle post', ['topic:humor', 'monday mood', 'relatable', 'funny post'], {
    kicker: 'Monday forecast', head: 'Coffee with a chance of meetings', sub: 'Visibility improves around Thursday.', labels: { motif: 'cup,sun,star,sparkle' },
  }),
  ig('ig4l-cover-news', 'l4OccCover', 'mono', 'playfair-lato', 'Local news weekly cover post', ['topic:news', 'weekly news', 'local paper', 'headline'], {
    kicker: 'Weekend edition · 15 Nov', head: 'The bridge reopens', sub: 'After 14 months, the Old Town crossing is back', labels: { mast: 'Courier', photo: 'city', duo: '#111111|#e4e4e7' }, items: ['Also|Market moves to Sundays', 'Sport|Rovers win the cup'],
  }),
  ig('ig4l-foil-serum', 'l4OccFoil', 'royal', 'cinzel-garamond', 'Luxury skincare launch post (gold)', ['topic:beauty', 'skincare launch', 'luxury beauty', 'serum'], {
    kicker: 'New in', head: 'The Night Serum', head2: 'wake up glowing', sub: 'Squalane, peptides and nothing you don’t need.', labels: { motif: 'sparkle' },
  }),
  ig('ig4l-pattern-donate', 'l4OccPattern', 'mint', 'grotesk-plex', 'Charity appeal post (pattern card)', ['topic:nonprofit', 'charity appeal', 'donate', 'winter coats'], {
    kicker: 'Winter appeal', head: '500 warm coats by December', sub: 'Drop clean coats at any library, or give at opendoor.example.', brand: 'Open Door Network', labels: { motif: 'heart,house' },
  }),
  ig('ig4l-ticket-gig', 'l4OccTicket', 'dusk', 'oswald-sourcesans', 'Gig ticket post', ['topic:music', 'gig', 'live music', 'concert ticket'], {
    kicker: 'Admit one', head: 'Low Hum Live', sub: 'Album launch with very special guests.', date: 'Fri 5 Dec', time: '8 PM', place: 'The Loft', labels: { no: 'GA 0218' },
  }),
  ig('ig4l-stamp-travel', 'l4OccStamp', 'ocean', 'playfair-lato', 'Travel postage stamp post', ['topic:travel', 'travel memories', 'vintage stamp', 'wanderlust'], {
    kicker: 'Greetings from the coast', head: 'Wish you were here', sub: 'Our autumn rail holidays are now open for booking.', labels: { motif: 'sun', value: 'Port Ellis', pm: 'Bluefin', year: '2026' },
  }),
  ig('ig4l-menu-tasting', 'l4OccMenu', 'terracotta', 'cinzel-garamond', 'Tasting menu post (editorial)', ['topic:food', 'tasting menu', 'chef menu', 'restaurant'], {
    kicker: 'Hearth & Vine · Thursday', head: 'Five-course tasting', items: ['One|Beetroot & goat curd', 'Two|Wild mushroom broth', 'Three|Hake, mussels, saffron', 'Four|Duck, plum, celeriac', 'Five|Pear, honey, thyme'], labels: { motif: 'leaf' },
  }),
  ig('ig4l-arch-ramadan', 'l4OccArch', 'royal', 'cinzel-garamond', 'Community iftar invitation post (English)', ['topic:religion', 'community iftar', 'ramadan', 'interfaith dinner'], {
    kicker: 'All neighbours welcome', head: 'Community Iftar', sub: 'Break the fast with us. Food provided, bring a friend.', date: 'Saturday 27 February · sunset', labels: { motif: 'candle,moon' },
  }),
  ig('ig4l-foil-vigil', 'l4OccFoil', 'midnight', 'cinzel-garamond', 'Candlelight memorial vigil post (gold)', ['topic:memorial', 'candlelight vigil', 'memorial gathering', 'remembrance'], {
    kicker: 'Candlelight vigil', head: 'Remembering together', head2: 'light a candle', sub: 'For everyone we lost this year. All are welcome.', date: 'Sunday 30 November · 6 PM · Riverside Park', labels: { motif: 'candle' },
  }),
  ig('ig4l-swiss-turnout', 'l4OccSwiss', 'boishakh', 'grotesk-plex', 'Voter turnout fact post (Swiss)', ['topic:politics', 'voter turnout', 'civic facts', 'local election'], {
    kicker: 'Sample data · local elections', head: 'Only 3 in 10 voted last time', sub: 'Local elections decide schools, roads and parks. Show up on 3 November.', labels: { num: '30%', motif: 'star' },
  }),

  /* ---------------- Facebook editorial set (6) ---------------- */
  fb('fb4l-pattern-ballot', 'l4OccPattern', 'coral', 'grotesk-plex', 'Ballot drop-off reminder post', ['topic:politics', 'ballot drop off', 'mail ballot', 'election reminder'], {
    kicker: 'Mail ballot?', head: 'Drop it off by 8 PM on 3 November', sub: 'Secure boxes at the library, town hall and college.', brand: 'Lakeview County Elections', labels: { motif: 'house,star' },
  }),
  fb('fb4l-letter-ceo', 'l4OccLetter', 'slate', 'dmserif-dmsans', 'Letter from the founder post', ['topic:finance', 'topic:business', 'letter to customers', 'annual update'], {
    kicker: 'A note from our founder', head: 'Ten years, one promise', body: 'When we opened, we promised fair fees and plain answers. Ten years and 40,000 members later, that promise has not changed. Thank you for trusting us with your savings.', labels: { sign: 'Hannah Lindqvist', motif: 'star' },
  }),
  fb('fb4l-cover-realty', 'l4OccCover', 'ivory', 'dmserif-dmsans', 'Real estate market report post (magazine)', ['topic:real-estate', 'market report', 'housing market', 'realtor update'], {
    kicker: 'Autumn market report · 2026', head: 'Prices steady, homes selling faster', sub: 'Sample figures for Lakeview, Q3', labels: { mast: 'Homefront', photo: 'homes' }, items: ['Days to sell|21 (was 34)', 'Listings|Up 8%'],
  }),
  fb('fb4l-polaroid-thrift', 'l4OccPolaroids', 'paper', 'fredoka-nunito', 'Thrift fashion finds post (polaroids)', ['topic:fashion', 'thrift finds', 'vintage clothing', 'second hand'], {
    kicker: 'This week’s finds', head: 'Vintage, fixed & ready', sub: 'All under $30 at the Open Door charity shop.', labels: { caps: 'wool coat $24|leather boots $18', photos: 'fashion|footwear' },
  }),
  fb('fb4l-ticket-tourney', 'l4OccTicket', 'lime', 'oswald-sourcesans', 'Gaming tournament entry post', ['topic:gaming', 'gaming tournament', 'esports night', 'entry ticket'], {
    kicker: 'Player entry', head: 'Friday Night Brawl #14', sub: 'Bring your controller. Prizes for top 3.', date: 'Fri 21 Nov', time: '7 PM', place: 'Level Up Lab', labels: { no: 'Seat B-07' },
  }),
  fb('fb4l-arch-advent', 'l4OccArch', 'forest', 'cinzel-garamond', 'Advent service series post', ['topic:religion', 'advent', 'church services', 'christmas season'], {
    kicker: 'Hillside Chapel', head: 'Four Sundays of Advent', sub: 'Candle-lighting, carols and a quiet space to prepare.', date: 'From Sunday 29 November · 10 AM', labels: { motif: 'fir,star' },
  }),
];
