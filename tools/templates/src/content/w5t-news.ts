/** W5-T content: newspapers (11 × 17 in) and magazine covers (A4). All news is fictional; places and people invented. */
import type { Entry } from '../catalog.ts';
import { mk, F_NEWS, F_MAG } from './w5t-tags.ts';

const np = mk('newspaper', F_NEWS, 'newspaper');
const mg = mk('newspaper', F_MAG, 'a4');

const LONG = (a: string, b: string, c: string) =>
  `${a} ${b} ${c} Local residents said the change had been a long time coming. "We have waited years for this," said one shop owner on the high street, who asked for her stall to be named instead of herself. Council officers will publish a full timetable next week, and a public meeting is planned at the community hall for anyone who wants to ask questions. Volunteers are already signing up to help on the opening weekend, when the first guided walks, a family picnic and a small concert by the town band will take place. Organisers say they expect several thousand visitors over the two days, with extra buses running from the station every fifteen minutes. Parking will be limited, so people are encouraged to walk, cycle or use public transport where they can. More details, including maps and accessibility information, will be printed in next week's edition and posted on the town noticeboards.`;

export const W5T_NEWS: Entry[] = [
  // ---------- modern ----------
  np('np5t-modern-riverton', 't5NpModern', 'paper', 'notoserif-playfair', 'Modern Photo Front Page Newspaper', ['news'], ['front page', 'newspaper template', 'daily paper', 'photo headline', 'local news', 'editorial'], {
    brand: 'The Riverton Courier', date: 'Saturday, 12 June 2027', price: '$2.00', kicker: 'Town & country', head: 'Riverside park opens after five-year makeover',
    sub: 'New wetlands, a boardwalk and a free outdoor stage welcome visitors this weekend.', note: 'The new boardwalk loops through restored wetland at the edge of town.',
    body: LONG('Riverton\'s long-awaited riverside park opens to the public on Saturday after five years of planning and building.', 'The project turned an old freight yard into fourteen acres of wetland, meadow and play space, with a raised boardwalk that follows the water for almost a mile.', 'Ecologists say birds have already returned to the reed beds planted two summers ago.'),
    items: ['Library extends opening hours|The main library will stay open until 8 pm on weekdays from July.', 'Bridge repairs ahead of schedule|Mill Street could reopen two weeks early, engineers say.', 'Under-12s win county final|A late goal sealed a 2–1 victory for the Riverton Robins.', 'Farmers market returns|More than 30 stalls are back in Market Square every Saturday.'],
    labels: { mf: 'playfair-display', mw: '900', byline: 'By our town reporter', photos: 'nature,food,books,sports', teasers: 'Food@The bakery that sells out by nine|Culture@Book club picks for summer|Sport@Robins take the county title' },
  }),
  np('np5t-modern-tech', 't5NpModern', 'mono', 'grotesk-plex', 'Technology News Front Page', ['news', 'technology'], ['tech news', 'front page', 'technology newspaper', 'innovation', 'science', 'headline'], {
    brand: 'The Circuit Daily', date: 'Monday, 4 October 2027', price: '$3.00', kicker: 'Technology', head: 'Solar roof tiles power a whole street for the first time',
    sub: 'A pilot in Northgate shows what neighbourhood energy could look like.', note: 'Panels on twelve homes feed a shared battery at the end of Linden Row.',
    body: LONG('For one week in September, every home on Linden Row in Northgate ran entirely on power from its own rooftops.', 'Twelve households joined the pilot, which links solar roof tiles to a shared battery the size of a garden shed.', 'Engineers from the local energy co-op said the street produced more power than it used on six of the seven days.'),
    items: ['Robot lawn mowers banned at night|Neighbours complained about the hum after 10 pm.', 'City app adds bike parking map|Riders can now find a free rack in seconds.', 'School coding club wins award|Students built a weather station from spare parts.', 'Fibre broadband reaches the hills|Pine Ridge homes finally get fast internet.'],
    labels: { mf: 'space-grotesk', mw: '700', byline: 'By the science desk', photos: 'tech,city,workspace,tech', nav: 'Tech|Science|Gadgets|Energy|Space|Apps|Opinion', teasers: 'Gadgets@The quiet keyboard test|Energy@How shared batteries work|Space@A meteor shower to watch' },
  }),
  np('np5t-modern-coast', 't5NpModern', 'sky', 'dmserif-dmsans', 'Coastal Town Newspaper Front Page', ['news', 'travel'], ['coastal news', 'local newspaper', 'front page', 'summer edition', 'beach town', 'community'], {
    brand: 'Bayport Tide', date: 'Friday, 23 July 2027', price: '$1.50', kicker: 'Summer edition', head: 'Record crowds as the harbour festival returns',
    sub: 'Tall ships, sandcastles and fireworks draw visitors from across the region.', note: 'Visitors gather on the harbour wall for the opening parade of boats.',
    body: LONG('The Bayport Harbour Festival returned on Thursday with its biggest opening day in a decade.', 'Six tall ships moored along the quay, and the sandcastle contest attracted more than two hundred entries.', 'Lifeguards reported a busy but safe day on the beach, with no serious incidents.'),
    items: ['Ferry adds evening sailings|Extra boats to Gull Point run until 10 pm.', 'Ice cream shop turns 50|Free cones for anyone born in 1977.', 'Beach clean collects 300 kg|Volunteers filled 80 bags on Sunday.', 'New lifeguard tower opens|The south beach is now patrolled daily.'],
    labels: { mf: 'abril-fatface', byline: 'By the harbour desk', photos: 'beach,food,beach,city', teasers: 'Food@Best fish and chips on the front|Outdoors@Three coastal walks|Events@Fireworks on Saturday' },
  }),
  np('np5t-modern-business', 't5NpModern', 'ivory', 'playfair-lato', 'Business Weekly Newspaper Front Page', ['news', 'business'], ['business news', 'financial newspaper', 'front page', 'economy', 'markets', 'weekly'], {
    brand: 'Harbor Business Weekly', date: 'Week of 15 March 2027', price: '$4.00', kicker: 'Small business', head: 'Main Street shops report best spring in years',
    sub: 'Footfall is up as local makers move into empty units.', note: 'A row of new independent shops opened on Quay Street this month.',
    body: LONG('Independent shops in Port Ellery say this spring has been their busiest since the town centre was pedestrianised.', 'A scheme that offers empty units to local makers at reduced rent has filled nine shopfronts in six months.', 'Café owners report queues out the door on weekends.'),
    items: ['Co-working space doubles in size|The Loft adds 40 desks and a podcast room.', 'Harbour cranes to be restored|The old cranes will light up at night.', 'Apprenticeship fair next Tuesday|Twenty local firms are hiring.', 'Bakery wins regional award|Rise & Crumb takes gold for its sourdough.'],
    labels: { mf: 'bodoni-moda', mw: '700', byline: 'By the business desk', photos: 'city,workspace,coffee,bakery', nav: 'Business|Markets|Property|Jobs|Tech|Money|Opinion', teasers: 'Property@Offices turned into homes|Jobs@Who is hiring this month|Money@Saving on energy bills' },
  }),
  np('np5t-modern-green', 't5NpModern', 'forest', 'notoserif-playfair', 'Environmental News Front Page', ['news', 'nature'], ['environment news', 'green newspaper', 'climate', 'nature', 'front page', 'conservation'], {
    brand: 'The Green Gazette', date: 'Sunday, 22 April 2027', price: 'Free', kicker: 'Earth Day special', head: 'Ten thousand trees planted along the old railway',
    sub: 'Volunteers turn a disused line into a green corridor for wildlife.', note: 'Young oaks and hawthorns line the path of the old Lakeview branch line.',
    body: LONG('Volunteers have planted ten thousand native trees along the disused railway between Lakeview and Pine Ridge.', 'The new green corridor will link two nature reserves and give wildlife a safe route across the valley.', 'Schools along the route have each adopted a stretch to look after.'),
    items: ['Hedgehog crossings installed|Small tunnels now run under three busy roads.', 'Repair café opens monthly|Bring broken toasters, lamps and bikes.', 'River water quality improves|Tests show the best results in 20 years.', 'Seed library launches|Borrow seeds, grow them, return some.'],
    labels: { mf: 'cinzel', mw: '700', byline: 'By our nature correspondent', photos: 'plants,nature,flowers,plants', nav: 'Nature|Climate|Gardens|Food|Energy|Travel|Letters', teasers: 'Gardens@Grow a bee-friendly border|Food@Seasonal soups|Travel@Car-free weekends' },
  }),
  // ---------- grid ----------
  np('np5t-grid-community', 't5NpGrid', 'paper', 'playfair-lato', 'Community Weekly Newspaper Grid', ['news'], ['community newspaper', 'local weekly', 'neighbourhood news', 'front page', 'village paper', 'newsletter'], {
    brand: 'The Lakeview Weekly', date: 'Thursday, 9 September 2027', price: '75¢', head: 'Village hall saved by a summer of fundraising', sub: 'Bake sales, a fun run and one very long quiz night raised the last $40,000.',
    items: ['Community|Hall roof fixed in time for autumn|Builders finished the new roof on Monday, a week early.|The hall will host its first event, a harvest supper, on 25 September. Tickets are on sale at the post office and the library.', 'Schools|New crossing outside Brookside|A lollipop warden starts next week.|Parents had campaigned for two years for a safe crossing on Lake Road. The warden will work at both ends of the school day.', 'Nature|Otters spotted in the mill pond|Wildlife group confirms first sighting in decades.|Members filmed two otters at dawn last Thursday. They ask walkers to keep dogs on leads near the water.', 'Sport|Cricket club celebrates 120 years|A vintage match will mark the anniversary.|Players will wear old-style whites and use a scoreboard painted in 1907. All are welcome to watch with a picnic.', 'Diary|Book swap every Saturday|Library foyer, 10 am to noon.', 'Notice|Road sweeping Monday|Please move cars from Elm Avenue.', 'Wanted|Choir needs tenors|Rehearsals Tuesdays at 7 pm.'],
    labels: { mf: 'playfair-display', mw: '900', weather: 'Sunny spells · 19°', photos: 'interior,school,nature,sports' },
  }),
  np('np5t-grid-campus', 't5NpGrid', 'sky', 'jakarta-jakarta', 'University Campus Newspaper', ['news', 'education'], ['student newspaper', 'campus news', 'university paper', 'college', 'front page', 'student media'], {
    brand: 'The Campus Echo', date: 'Week 3 · Autumn term 2027', price: 'Free', head: 'New library opens 24 hours during exams', sub: 'Students welcome late-night study space and a café that never closes.',
    items: ['Campus|Library goes round the clock|Doors stay open all night from November.|A student petition signed by 3,000 people asked for longer hours. The library will add extra security and a free night bus.', 'Clubs|Robotics team heads to nationals|Their rover climbed a 30-degree slope.|The team of eight built the rover from recycled parts over the summer and will compete in March.', 'Food|Plant-based menu a hit|Canteen sells out of lentil curry daily.|Catering staff say plant-based dishes now make up half of all lunches sold on campus.', 'Sport|Rowing crew wins first regatta|The novice eight beat five other universities.|Coaches say early morning training on the lake made the difference.', 'Events|Freshers fair Friday|Main hall, 11 am – 4 pm.', 'Help|Study skills drop-in|Tuesdays in room B12.', 'Jobs|Library assistants wanted|Flexible evening shifts.'],
    labels: { mf: 'outfit', mw: '900', weather: 'Cloudy · 14°', edition: 'Student news', photos: 'books,food,school,sports' },
  }),
  np('np5t-grid-garden', 't5NpGrid', 'mint', 'dmserif-dmsans', 'Garden Club Newspaper', ['news', 'nature'], ['garden newsletter', 'club newspaper', 'gardening news', 'allotment', 'community', 'front page'], {
    brand: 'The Allotment Times', date: 'Spring issue · April 2027', price: '50¢', head: 'Giant pumpkin contest gets an early start', sub: 'Seeds handed out this week. Weigh-in day is 9 October.',
    items: ['Growing|Seed swap breaks records|Over 400 packets changed hands.|Members brought heritage beans, tomatoes and sunflowers. The leftover seeds will go to the school garden.', 'Tips|Slugs? Try copper tape|Members share their best gentle tricks.|Beer traps, wool pellets and evening torch patrols were also popular in our survey.', 'Wildlife|Bee hotel built by Year 4|Pupils used bamboo and old bricks.|The hotel stands by the orchard. Children will check it each week to see who has moved in.', 'Events|Plant sale on Bank Holiday|Seedlings from 50 cents each.|All money raised goes to the new greenhouse fund.', 'Notice|Water butts back in stock|Ask at the shed.', 'Lost|Blue trowel near plot 12|Return to the shed.', 'Thanks|To everyone at the dig day|We cleared the pond!'],
    labels: { mf: 'abril-fatface', weather: 'Showers · 12°', edition: 'Hilltop Allotment Society', photos: 'plants,flowers,plants,produce' },
  }),
  np('np5t-grid-city', 't5NpGrid', 'stone', 'oswald-sourcesans', 'City Weekend Newspaper', ['news', 'travel'], ['city newspaper', 'weekend paper', 'what\'s on', 'events', 'front page', 'urban news'], {
    brand: 'Northgate Weekender', date: 'Saturday 16 October 2027', price: '$1.80', head: 'Night market lights up the old docks', sub: 'Food stalls, live music and a riverside light trail every Friday this autumn.',
    items: ['Food|Thirty stalls, one riverside|From dumplings to churros.|Traders say the market has already doubled weekend visits to the docks. Bring a reusable cup for discounts on drinks.', 'Arts|Light trail by local students|Twelve glowing works along the river.|The trail starts at the old pump house and ends at the swing bridge. Allow about forty minutes.', 'Transport|Late trams on Fridays|Services run until 1 am.|Tram operators added four extra late services to help visitors get home safely.', 'Music|Jazz on the swing bridge|Free sets every hour from 7 pm.|The bridge will be closed to traffic during performances.', 'Market|Fridays, 5 – 11 pm|Old Docks, Pier Road.', 'Kids|Lantern workshop|Saturdays 2 pm, free.', 'Tip|Arrive early|The busiest time is 8 pm.'],
    labels: { mf: 'bebas-neue', weather: 'Clear night · 11°', edition: 'Weekend edition', photos: 'night,food,city,music' },
  }),
  // ---------- extra ----------
  np('np5t-extra-space', 't5NpExtra', 'paper', 'notoserif-playfair', 'Special Edition Extra Newspaper', ['news', 'science'], ['special edition', 'extra', 'breaking news', 'front page', 'science news', 'historic'], {
    brand: 'The Northgate Herald', date: 'Wednesday, 3 November 2027', head: 'Students talk to space station live from school hall', sub: 'Radio link lasts nine minutes as 600 pupils ask their questions.',
    body: LONG('For nine minutes on Tuesday afternoon, the hall at Northgate High fell silent as a voice crackled in from orbit.', 'Pupils had spent a year preparing for the radio contact, building antennas with help from a local amateur radio club.', 'Twenty students each asked one question, from how astronauts sleep to what Earth looks like at night.'),
    quote: 'The whole school held its breath. Then we heard her say hello.', author: 'Mia, Year 9', labels: { mf: 'abril-fatface', photos: 'school', upper: '0' },
  }),
  np('np5t-extra-snow', 't5NpExtra', 'sky', 'anton-roboto', 'Snow Day Extra Edition Newspaper', ['news'], ['snow day', 'extra edition', 'weather news', 'breaking', 'front page', 'winter'], {
    brand: 'Pine Ridge Post', date: 'Friday, 14 January 2027', head: 'Snowed in! Town wakes to 60 cm of snow', sub: 'Schools closed, sledges out: here is everything you need to know.',
    body: LONG('Pine Ridge woke on Friday to the deepest snowfall since records began at the weather station on Summit Road.', 'All schools are closed and buses are not running on the hill roads, although main routes have been gritted.', 'Neighbours have been clearing paths for older residents, and the sports centre has opened as a warm space.'),
    quote: 'Check on your neighbours, take it slow, and enjoy the view.', author: 'Town emergency team', labels: { mf: 'bebas-neue', photos: 'mountain', upper: '1', badge: 'Snow day' },
  }),
  np('np5t-extra-win', 't5NpExtra', 'crimson', 'alfa-worksans', 'Championship Win Extra Edition', ['news', 'celebration'], ['sports news', 'championship', 'extra edition', 'victory', 'front page', 'celebration'], {
    brand: 'The Riverton Courier', date: 'Sunday, 30 May 2027', head: 'Champions! Robins lift the trophy at last', sub: 'A last-minute goal ends a 40-year wait for the town team.',
    body: LONG('Riverton Robins are league champions for the first time in forty years after a dramatic 2–1 win on Saturday.', 'Captain Leah Moss scored the winner with the last kick of the game, sending three thousand fans onto the pitch.', 'An open-top bus parade will travel from the ground to Market Square on Monday evening.'),
    quote: 'I just closed my eyes and hit it. This is for the whole town.', author: 'Leah Moss, captain', labels: { mf: 'alfa-slab-one', photos: 'sports', upper: '1', badge: 'Champions' },
  }),
  np('np5t-extra-museum', 't5NpExtra', 'ivory', 'cinzel-garamond', 'Museum Discovery Special Edition', ['news', 'education'], ['discovery', 'museum news', 'history', 'special edition', 'front page', 'archaeology'], {
    brand: 'The Lakeview Chronicle', date: 'Tuesday, 8 June 2027', head: 'Hidden mosaic found under museum floor', sub: 'Builders fixing pipes uncover a tiled floor more than 1,500 years old.',
    body: LONG('A colourful mosaic floor has been found beneath the Lakeview Museum during routine repairs to old water pipes.', 'Experts believe the floor belonged to a large house and shows sea creatures in red, blue and gold tiles.', 'The museum will build a glass walkway so visitors can see the mosaic from above.'),
    quote: 'We lifted one floorboard and saw an octopus looking back at us.', author: 'Museum conservator', labels: { mf: 'cinzel', mw: '900', photos: 'interior', badge: 'Discovery' },
  }),
  // ---------- kids ----------
  np('np5t-kids-class', 't5NpKids', 'sunshine', 'fredoka-nunito', 'Kids Class Newspaper Template', ['news', 'kids', 'education'], ['class newspaper', 'kids newspaper', 'school project', 'student journalism', 'classroom', 'fun'], {
    brand: 'Class 4 Times', date: 'Spring term 2027', kicker: 'Top story', head: 'Our class hatched six ducklings!',
    body: 'After 28 days of waiting, our eggs finally hatched on Tuesday morning. First we heard tiny tapping, then a little beak poked through the shell. By lunchtime there were six fluffy yellow ducklings in the box. We took turns to check the heat lamp and write in our duck diary. Mr. Patel says they will go to a farm next week where they can swim in a big pond. We have named them Pip, Puddle, Nugget, Sunny, Waddles and Pancake. We will miss them very much!',
    items: ['Fun fact|Ducklings can swim on the day they hatch, but they get cold quickly without their mum.|lightbulb', 'Joke corner|Why did the duck cross the road? To prove it was not chicken!|face-grinning', 'Star reader|Well done to Amira, who read twelve books this month!|star'],
    labels: { mf: 'luckiest-guy', photos: 'kids', words: 'DUCK|EGG|POND|FARM|BEAK', classNews: 'Swimming lessons start on Monday. Bring a towel!|Our class assembly is on 21 March. Parents welcome.|The reading tent is open at every lunchtime.|Science week: build a paper bridge at home.', icon: 'newspaper' },
  }),
  np('np5t-kids-space', 't5NpKids', 'royal', 'fredoka-nunito', 'Kids Space Newspaper', ['news', 'kids', 'science'], ['kids science', 'space newspaper', 'school newspaper', 'planets', 'classroom', 'project'], {
    brand: 'Space Kids News', date: 'Issue 2 · Autumn', kicker: 'Big news', head: 'Our rocket flew higher than the school roof!',
    body: 'On Friday, Year 5 launched water rockets on the school field. We made them from old bottles, card fins and a little bit of water. Our best rocket, Comet, flew higher than the school roof and landed next to the football goal! We learned that the amount of water changes how high the rocket goes. Too much water makes it heavy, too little and it has no push. Next term we are going to build a model of the solar system for the hall.',
    items: ['Fun fact|A day on Venus is longer than a year on Venus.|orbit', 'Planet of the week|Mars has the tallest volcano we know about.|telescope', 'Ask a scientist|Send your space questions to Ms. Rivera!|rocket'],
    labels: { mf: 'luckiest-guy', photos: 'night', words: 'MARS|MOON|STAR|COMET|ORBIT', classNews: 'Star gazing night on 12 November at 6 pm.|Library has new space books.|Bring a bottle for the next rocket launch.', icon: 'rocket' },
  }),
  np('np5t-kids-nature', 't5NpKids', 'mint', 'fredoka-nunito', 'Kids Nature Club Newspaper', ['news', 'kids', 'nature'], ['nature club', 'kids newspaper', 'eco club', 'school garden', 'wildlife', 'classroom'], {
    brand: 'The Bug Bulletin', date: 'Summer term', kicker: 'Garden news', head: 'Sunflower race: who grew the tallest?',
    body: 'In April every child in Eco Club planted one sunflower seed. We watered them every day and measured them each Friday. Some grew slowly and some shot up like rockets! The winner was Leo\'s sunflower, which grew taller than our teacher. It was 2 metres and 10 centimetres tall. We will save the seeds for the birds in winter and plant new ones next spring.',
    items: ['Bug of the month|Ladybirds eat greenfly and help keep plants healthy.|bug', 'Nature tip|Leave a small pile of logs for hedgehogs and beetles.|leaf', 'We need|Old jam jars for our bug hotel project.|recycle'],
    labels: { mf: 'luckiest-guy', photos: 'flowers', words: 'SEED|LEAF|ROOT|BEE|SOIL', classNews: 'Pond dipping on Thursday. Wear wellies!|Watering rota is on the classroom door.|Thank you to the parents who built the new planters.', icon: 'sprout' },
  }),
  np('np5t-kids-sports', 't5NpKids', 'coral', 'fredoka-nunito', 'Kids Sports Day Newspaper', ['news', 'kids', 'fitness'], ['sports day', 'kids newspaper', 'school sports', 'classroom', 'student news', 'fun'], {
    brand: 'Sports Day Daily', date: 'June 2027', kicker: 'Match report', head: 'Blue team wins a muddy sports day',
    body: 'Rain did not stop the fun at our sports day! The field was very muddy, but everyone ran, jumped and laughed. The egg and spoon race was the funniest, because three eggs rolled into a puddle. Blue team won with 86 points, just ahead of Green with 81. The teachers\' race was won by Mrs. Kowalski, who said she had been training all year. Well done everybody!',
    items: ['Star of the day|Theo ran the 60 metres in record time.|trophy', 'Best cheer|Green team sang loudest all afternoon!|megaphone', 'Top tip|Always warm up before you run.|footprints'],
    labels: { mf: 'luckiest-guy', photos: 'sports', words: 'RUN|JUMP|RACE|TEAM|WIN', classNews: 'Medals will be given out in Friday assembly.|Lost property: one blue sock, very muddy.|Football club restarts in September.', icon: 'trophy' },
  }),
  // ---------- magazine: bold ----------
  mg('mg5t-bold-travel', 't5MgBold', 'midnight', 'montserrat-opensans', 'Travel Magazine Cover with Photo', ['travel'], ['travel magazine', 'magazine cover', 'adventure', 'wanderlust', 'photo cover', 'destinations'], {
    brand: 'WANDER', date: 'Summer 2027', price: '$8.99', kicker: 'The coast issue', head: 'Fifty beaches worth the journey', sub: 'Hidden coves, quiet islands and the best seaside towns for every budget.',
    items: ['50|Beaches you can reach by train', '7|Days on the island trail', '12|Seaside cafés we love'],
    labels: { mf: 'bebas-neue', photos: 'beach', edition: 'Issue 24' },
  }),
  mg('mg5t-bold-food', 't5MgBold', 'terracotta', 'dmserif-dmsans', 'Food Magazine Cover with Photo', ['food'], ['food magazine', 'cooking magazine', 'recipes', 'magazine cover', 'kitchen', 'seasonal'], {
    brand: 'Simmer', date: 'Autumn 2027', price: '$6.50', kicker: 'Cosy kitchen', head: 'Slow food for chilly nights', sub: 'One-pot stews, warm breads and the easiest apple cake you will ever bake.',
    items: ['30|Recipes for autumn evenings', '5|Soups from one pot', '1|Perfect loaf, step by step'],
    labels: { mf: 'abril-fatface', photos: 'food', edition: 'Issue 41', malign: 'left' },
  }),
  mg('mg5t-bold-city', 't5MgBold', 'mono', 'bebas-inter', 'City Lifestyle Magazine Cover', ['lifestyle', 'travel'], ['lifestyle magazine', 'city guide', 'urban', 'magazine cover', 'culture', 'weekend'], {
    brand: 'METRO', date: 'October 2027', price: '$5.00', kicker: 'City guide', head: 'The perfect weekend in town', sub: 'Galleries, rooftop gardens and the late-night spots locals keep to themselves.',
    items: ['48|Hours of things to do', '9|Rooftops with a view', '15|Shops run by makers'],
    labels: { mf: 'anton', photos: 'city', edition: 'Vol. 6' },
  }),
  mg('mg5t-bold-garden', 't5MgBold', 'forest', 'cormorant-vibes', 'Garden Magazine Cover', ['nature', 'lifestyle'], ['garden magazine', 'gardening', 'flowers', 'magazine cover', 'home and garden', 'spring'], {
    brand: 'Bloom & Bough', date: 'Spring 2027', price: '$7.25', kicker: 'The spring issue', head: 'A garden full of colour', sub: 'Easy bulbs, cottage borders and pots that bloom from March to May.',
    items: ['20|Plants for small spaces', '6|Weekend garden projects', '3|Ponds for wildlife'],
    labels: { mf: 'cormorant-garamond', mw: '700', photos: 'flowers', edition: 'Issue 18' },
  }),
  mg('mg5t-bold-fitness', 't5MgBold', 'lime', 'anton-roboto', 'Fitness Magazine Cover', ['fitness'], ['fitness magazine', 'workout', 'health magazine', 'magazine cover', 'training', 'sport'], {
    brand: 'STRIDE', date: 'January 2027', price: '$6.00', kicker: 'New year, new pace', head: 'Run your best year yet', sub: 'Training plans for every level, from your first 5K to a spring half marathon.',
    items: ['12|Week half-marathon plan', '10|Minute core routine', '4|Recovery rules'],
    labels: { mf: 'bebas-neue', photos: 'fitness', edition: 'Issue 7', malign: 'left' },
  }),
  // ---------- magazine: geo ----------
  mg('mg5t-geo-design', 't5MgGeo', 'paper', 'grotesk-plex', 'Design Magazine Cover Illustrated', ['business', 'technology'], ['design magazine', 'illustrated cover', 'geometric', 'magazine cover', 'creative', 'art'], {
    brand: 'FORM', date: 'Spring 2027', price: '$12', kicker: 'The colour issue', head: 'Why bold colour is back', sub: 'Inside the studios bringing brightness to brands, books and buildings.',
    items: ['01|A short history of orange', '02|Twelve palettes to steal', '03|Interview: the poster maker'],
    labels: { mf: 'space-grotesk', mw: '700', art: 'rings', edition: 'Issue 14' },
  }),
  mg('mg5t-geo-science', 't5MgGeo', 'midnight', 'jakarta-jakarta', 'Science Magazine Cover Geometric', ['science'], ['science magazine', 'magazine cover', 'geometric art', 'physics', 'research', 'illustrated'], {
    brand: 'QUANTA', date: 'November 2027', price: '$9', kicker: 'Big questions', head: 'What is the universe made of?', sub: 'Dark matter, tiny particles and the experiments trying to find out.',
    items: ['01|Inside the deepest lab', '02|How to weigh a galaxy', '03|Ten minutes of maths'],
    labels: { mf: 'orbitron', mw: '700', art: 'petals', edition: 'Vol. 3' },
  }),
  mg('mg5t-geo-arch', 't5MgGeo', 'stone', 'oswald-sourcesans', 'Architecture Magazine Cover', ['business', 'real-estate'], ['architecture magazine', 'magazine cover', 'geometric', 'interiors', 'buildings', 'minimal'], {
    brand: 'PLAN', date: 'Summer 2027', price: '$14', kicker: 'Small homes', head: 'Big ideas for tiny houses', sub: 'Clever plans that make forty square metres feel like a palace.',
    items: ['01|Five homes under 40 m²', '02|Folding furniture tested', '03|Light without windows'],
    labels: { mf: 'bebas-neue', art: 'blocks', edition: 'Issue 9' },
  }),
  mg('mg5t-geo-music', 't5MgGeo', 'dusk', 'montserrat-opensans', 'Music Magazine Cover Abstract', ['music'], ['music magazine', 'magazine cover', 'abstract', 'concerts', 'albums', 'illustrated'], {
    brand: 'TEMPO', date: 'August 2027', price: '$7', kicker: 'Festival season', head: 'The summer of live music', sub: 'Small stages, big sounds: the festivals worth the muddy boots.',
    items: ['01|Twenty acts to catch', '02|How to pack for a festival', '03|Vinyl is still growing'],
    labels: { mf: 'monoton', art: 'rings', edition: 'Issue 52' },
  }),
  // ---------- magazine: circle ----------
  mg('mg5t-circle-home', 't5MgCircle', 'blush', 'playfair-lato', 'Home Interiors Magazine Cover', ['lifestyle'], ['interiors magazine', 'home decor', 'magazine cover', 'lifestyle', 'living room', 'circle photo'], {
    brand: 'Nest', date: 'Winter 2027', price: '$8.50', kicker: 'Cosy season', head: 'Soft, warm and simple', items: ['Layered lighting|Lamps, candles and the glow of a good shade.', 'Reading nooks|Six corners made for slow afternoons.', 'Textile guide|Wool, linen and velvet explained.', 'Paint picks|Warm whites that never feel cold.'],
    labels: { mf: 'playfair-display', mw: '900', photos: 'interior', edition: 'Issue 33' },
  }),
  mg('mg5t-circle-coffee', 't5MgCircle', 'paper', 'dmserif-dmsans', 'Coffee Culture Magazine Cover', ['food', 'lifestyle'], ['coffee magazine', 'cafe culture', 'magazine cover', 'barista', 'food and drink', 'circle photo'], {
    brand: 'Crema', date: 'Issue 5 · 2027', price: '$6', kicker: 'The brew issue', head: 'Better coffee at home', items: ['Grinders|Burr or blade? We tested ten.', 'Pour-over|The slow way to a sweet cup.', 'Origins|Meet the growers behind the beans.', 'Latte art|Hearts, tulips and rosettas.'],
    labels: { mf: 'dm-serif-display', photos: 'coffee', edition: 'Issue 5' },
  }),
  mg('mg5t-circle-books', 't5MgCircle', 'ocean', 'cinzel-garamond', 'Book Review Magazine Cover', ['education', 'lifestyle'], ['book magazine', 'literary', 'reading', 'magazine cover', 'reviews', 'circle photo'], {
    brand: 'Margins', date: 'Autumn 2027', price: '$9', kicker: 'Reading list', head: 'Books for long evenings', items: ['New fiction|Twelve novels to curl up with.', 'Poetry|Short poems for busy days.', 'Interview|A librarian on her desert-island books.', 'Book clubs|How to start one that lasts.'],
    labels: { mf: 'cinzel', mw: '900', photos: 'books', edition: 'Issue 21' },
  }),
  mg('mg5t-circle-beauty', 't5MgCircle', 'lavender', 'cormorant-vibes', 'Beauty Magazine Cover Elegant', ['beauty'], ['beauty magazine', 'skincare', 'magazine cover', 'elegant', 'self care', 'circle photo'], {
    brand: 'Lumière', date: 'Spring 2027', price: '$7.50', kicker: 'Fresh start', head: 'Simple skincare, real glow', items: ['Routines|Three steps that really matter.', 'Ingredients|What to look for on the label.', 'Sun care|The SPF guide for every day.', 'Sleep|Why rest is the best serum.'],
    labels: { mf: 'bodoni-moda', mw: '700', photos: 'beauty', edition: 'Issue 11' },
  }),
];
