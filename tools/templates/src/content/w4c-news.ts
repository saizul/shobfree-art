/**
 * W4-C newspaper front pages and magazine covers (English). Every story, place, person and figure is FICTIONAL
 * (Riverton, Port Ellery, Northgate, Lakeview County) and written for ShobFree Art templates.
 */
import type { Entry } from '../catalog.ts';
import { mk } from './w4c-tags.ts';

const np = mk('newspaper', ['newspaper', 'front-page', 'print', 'fictional-news', 'editorial']);
const mg = mk('newspaper', ['magazine', 'magazine-cover', 'cover', 'print', 'a4']);

export const W4C_NEWSPAPERS: Entry[] = [
  /* ================= broadsheet ================= */
  np('np4c-broad-courier', 'w4cNpBroadsheet', 'paper', 'playfair-lato', 'Classic newspaper front page', ['news'], ['broadsheet', 'daily-newspaper', 'headline', 'classic'], {
    brand: 'The Riverton Courier', kicker: 'Vol. 128 · No. 41 822', date: 'Tuesday, 14 September 2027', price: '$2.00',
    head: 'New bridge opens, cutting city commute by a quarter', sub: 'Thousands walk the Mill Street crossing on its first morning as buses switch to the faster route',
    labels: { photo: 'city', caption: 'Commuters cross the new Mill Street bridge at sunrise on Monday. (Sample photo)' },
    body: 'Riverton’s first new river crossing in forty years opened to traffic on Monday morning, and by eight o’clock more than three thousand people had walked, cycled or driven across it.\n\nThe Mill Street bridge links the old market district with the growing neighbourhoods on the east bank. City planners expect it to cut average commute times by about a quarter once all bus routes have been moved.\n\n“It used to take me forty minutes to reach the hospital,” said one nurse on her way to an early shift. “Today it took twenty-five.”\n\nThe project finished three weeks ahead of schedule and slightly under its budget, according to the council’s transport committee. Work on new cycle lanes at both ends of the bridge will continue until December.\n\nShops on Market Street reported busier mornings than usual, and two cafés stayed open late to welcome visitors who came simply to see the river from the new viewing platform.',
    items: ['City|Library renewal on schedule for October|The city library will reopen on 18 October after a year of repairs, with a new children’s floor, longer opening hours and space for 80,000 books.', 'Weather|Warm week ahead before autumn rain|Temperatures will stay above average until Friday, when the first autumn storm is expected to bring heavy rain to the coast.', 'Business|Harbor Supply opens third warehouse|The Lakeview hub brings 22 new jobs and next-day delivery to the central region.', 'Sport|Rovers reach cup semi-final|A late goal sent Northgate Rovers through in front of a sold-out home crowd.', 'Arts|Open studios weekend draws record crowds|Twenty local artists welcomed more than 4,000 visitors over two days.'],
    note: 'Opinion  6\nBusiness  12\nWorld  16\nArts  22\nPuzzles  28\nWeather  30\nSport  32',
  }),
  np('np4c-broad-herald', 'w4cNpBroadsheet', 'midnight', 'cinzel-garamond', 'Morning herald newspaper front page', ['news', 'politics'], ['daily-newspaper', 'city-council', 'local-government', 'civic'], {
    brand: 'Port Ellery Herald', kicker: 'Established 1884 · No. 37 211', date: 'Thursday, 3 June 2027', price: '$1.80',
    head: 'Council votes to make harbour front car-free on weekends', sub: 'Trial will run from July to September, with markets and music on the waterfront',
    labels: { photo: 'beach', caption: 'The harbour front, where cars will give way to stalls and benches on summer weekends. (Sample photo)' },
    body: 'Port Ellery’s harbour front will close to cars every Saturday and Sunday this summer after the town council approved a three-month trial by nine votes to four on Wednesday night.\n\nFrom July, the road between the fish market and the lighthouse will be filled with stalls, benches and a small stage for local musicians. Delivery vans will still be allowed before ten in the morning.\n\nSupporters said the plan would bring more visitors to small shops. Some residents worried about parking, and the council promised two extra park-and-ride buses from the station.\n\nThe trial will be reviewed in October using visitor counts, shop takings and a residents’ survey. If it works, the council could make the change permanent next year.',
    items: ['Coast|Lifeboat crew trains new volunteers|Eight new volunteers joined the Port Ellery lifeboat this spring after a twelve-week course.', 'Schools|Harbour Primary wins reading prize|Pupils read more than 6,000 books between them in the national challenge.', 'Business|Fish market sales rise for a third year|Fresh catches and a new Saturday opening brought more shoppers to the quay.', 'Environment|Seagrass meadow is growing again|Divers report the meadow off North Point has doubled in five years.', 'Letters|Readers on the harbour plan|Your views on the car-free weekends, from both sides of the debate.'],
    note: 'Letters  8\nCoast  10\nBusiness  14\nWhat’s on  20\nTV  26\nSport  30',
  }),
  np('np4c-broad-chronicle', 'w4cNpBroadsheet', 'ivory', 'dmserif-dmsans', 'Weekend newspaper front page', ['news', 'lifestyle'], ['weekend-newspaper', 'saturday-edition', 'features'], {
    brand: 'The Lakeview Chronicle', kicker: 'Weekend edition · No. 9 402', date: 'Saturday, 23 October 2027', price: '$3.00',
    head: 'The orchard that feeds a town', sub: 'How one hillside of old apple trees became the busiest place in Lakeview County',
    labels: { photo: 'nature', caption: 'Volunteers harvest apples at the community orchard on Willow Lane. (Sample photo)' },
    body: 'Ten years ago the hillside above Willow Lane was a tangle of brambles and forgotten apple trees. This autumn it produced more than eleven tonnes of fruit, shared free between schools, food banks and anyone who turned up with a basket.\n\nThe community orchard began when three neighbours asked the landowner if they could prune a few trees. Today 140 volunteers look after 300 trees, a beehive and a small cider press.\n\n“Nobody owns the apples,” said one of the founders. “That is the whole point. You pick some, you share some.”\n\nThe orchard now runs pruning classes in winter and a harvest festival every October. Next year the group hopes to plant a second orchard beside the primary school.',
    items: ['Food|Ten recipes for a glut of apples|From crumble to chutney, our readers share their favourites.', 'Travel|A slow weekend on the coast|Cliff walks, harbour cafés and a lighthouse that welcomes visitors.', 'Money|How to cut your heating bill this winter|Simple, cheap steps that make a real difference.', 'Books|Five novels to read by the fire|Our critics pick the season’s best new fiction.', 'Gardens|Plant bulbs now for spring colour|Tulips, daffodils and crocuses: what to plant and where.'],
    note: 'Magazine  inside\nFood  14\nTravel  20\nMoney  26\nBooks  30\nPuzzles  38',
  }),
  np('np4c-broad-times', 'w4cNpBroadsheet', 'stone', 'notoserif-playfair', 'Science news front page', ['news', 'science'], ['science-news', 'research', 'daily-newspaper'], {
    brand: 'The Northgate Times', kicker: 'Vol. 61 · No. 18 990', date: 'Wednesday, 10 March 2027', price: '$2.20',
    head: 'Students find rare beetle in city park', sub: 'University survey records species not seen in the region for thirty years',
    labels: { photo: 'plants', caption: 'The meadow in Linden Park where the beetle was found. (Sample photo)' },
    body: 'A group of biology students counting insects in Linden Park has found a small green beetle that had not been recorded in the region for more than thirty years.\n\nThe students were part of a university survey of pollinators in city green spaces. They spotted the beetle on wild carrot flowers in a corner of the park that has been left unmown since 2023.\n\nTheir lecturer said the find shows how quickly wildlife can return when small areas are left to grow. “Ten square metres of long grass is a home for hundreds of creatures,” she said.\n\nThe park team plans to leave two more meadows unmown this year and to add signs explaining why.',
    items: ['Health|Clinic opens Saturday flu sessions|Free vaccinations for over-65s, children and carers throughout the autumn.', 'Technology|Library loans out laptops|Residents can now borrow a laptop for up to two weeks with a library card.', 'Education|New science labs at Northgate High|Four new labs and a greenhouse open after the spring break.', 'Space|Night sky watch on Friday|Astronomy club invites families to view Jupiter from the park.', 'Weather|Frost possible early next week|Gardeners advised to protect tender plants overnight.'],
    note: 'Science  4\nHealth  9\nTechnology  12\nEducation  15\nWeather  27\nSport  29',
  }),
  np('np4c-broad-gazette', 'w4cNpBroadsheet', 'forest', 'cinzel-garamond', 'Election day newspaper front page (neutral)', ['news', 'politics'], ['election', 'voting', 'civic', 'neutral'], {
    brand: 'Riverton Gazette', kicker: 'Special edition · Election day', date: 'Thursday, 4 November 2027', price: '$1.50',
    head: 'Polls open at 7 AM: everything you need to vote today', sub: 'Where to go, what to bring and how to check your polling station',
    labels: { photo: 'city', caption: 'Volunteers prepare a polling station at Riverton Community Hall. (Sample photo)' },
    body: 'Polling stations across Riverton open at seven this morning and close at ten tonight. Anyone in the queue at ten will still be able to vote.\n\nVoters do not need their polling card, but they should bring a photo ID. Your polling station is printed on your card and listed on the council website.\n\nThis year there are 42 polling stations, including two new ones on the east bank. All are step-free, and staff can help anyone who needs assistance.\n\nResults are expected after midnight. The Gazette will publish full results online and a special edition on Friday morning. This newspaper does not endorse any candidate or party.',
    items: ['Guide|How to fill in your ballot|Mark one box with a cross. If you make a mistake, ask for a new paper.', 'Access|Help at the polling station|Large-print ballots and helpers are available everywhere.', 'Postal votes|Last chance to hand in your postal vote|Drop it at any polling station before 10 PM.', 'Count|Where the count takes place|Counting begins at the sports centre after polls close.', 'Explainer|Who is on the ballot|Candidate statements in their own words, page 4.'],
    note: 'Candidates  4\nHow to vote  6\nYour area  8\nLetters  12\nWhat’s on  16',
  }),

  /* ================= tabloid ================= */
  np('np4c-tab-daily', 'w4cNpTabloid', 'coral', 'anton-roboto', 'Tabloid newspaper front page', ['news', 'bold'], ['tabloid', 'big-headline', 'red-top', 'daily-news'], {
    brand: 'THE DAILY BEACON', kicker: 'Riverton’s favourite paper', date: 'Friday 12 March 2027', price: '$1',
    head: 'Cat rescued from crane after three days', sub: 'Firefighters climb 40 metres to bring Biscuit home',
    labels: { photo: 'city', caption: 'The crane at the Dock Road building site where Biscuit spent three nights. (Sample photo)' },
    body: 'A ginger cat called Biscuit is home safe after spending three days at the top of a building-site crane in Riverton. Builders spotted the cat on Tuesday morning and called the fire service when it would not come down. Firefighters climbed the crane on Thursday evening and carried Biscuit down in a backpack. Her owner said she would not be allowed out for a while.',
    items: ['Sport|Rovers in the semi-final!', 'Money|Win a year of free groceries', 'TV|Your weekend guide inside'],
  }),
  np('np4c-tab-sport', 'w4cNpTabloid', 'lime', 'bebas-inter', 'Sports newspaper front page', ['news', 'fitness'], ['sports-newspaper', 'football', 'match-report', 'back-page'], {
    brand: 'MATCHDAY', kicker: 'Sports daily · Northgate', date: 'Monday 17 May 2027', price: '$1.20',
    head: 'Rovers are going up!', sub: 'Last-minute header seals promotion in front of 18,000 fans',
    labels: { photo: 'sports', caption: 'Fans celebrate at Northgate Park after the final whistle. (Sample photo)' },
    body: 'Northgate Rovers will play in the top division next season after a dramatic 2–1 win over Port Ellery on Saturday. With the score level and the clock showing ninety minutes, the captain rose to head home a corner and send the home crowd wild. The manager praised his young squad, eight of whom came through the club’s own academy.',
    items: ['Player ratings|Who starred on the big day', 'Cricket|Riverton win by six wickets', 'Running|City 10 km breaks records'],
  }),
  np('np4c-tab-weekend', 'w4cNpTabloid', 'royal', 'anton-roboto', 'Weekend tabloid front page', ['news', 'lifestyle'], ['tabloid', 'weekend', 'entertainment', 'celebration'], {
    brand: 'SUNDAY STAR', kicker: 'Port Ellery & the coast', date: 'Sunday 22 August 2027', price: '$1.50',
    head: 'Festival magic by the river', sub: '40,000 dance the night away at Riverlight',
    labels: { photo: 'festival', caption: 'Lanterns over the water on the last night of the festival. (Sample photo)' },
    body: 'Three nights of music, food and lights ended on Saturday with a lantern parade along the riverfront. Organisers said it was the busiest Riverlight yet, with forty-two acts on three stages and a food court of local traders. Volunteers collected two tonnes of recycling, and next year’s dates have already been announced.',
    items: ['Food|The best festival bites', 'Pictures|Our 20-page photo special', 'Music|Next year’s first acts'],
  }),
  np('np4c-tab-weather', 'w4cNpTabloid', 'sky', 'oswald-sourcesans', 'Weather news tabloid front page', ['news', 'nature'], ['weather', 'storm', 'snow', 'local-news'], {
    brand: 'THE EVENING POST', kicker: 'Lakeview County edition', date: 'Tuesday 18 January 2027', price: '$1',
    head: 'Snow day!', sub: 'Schools close as 20 cm of snow blankets the county',
    labels: { photo: 'mountain', caption: 'Snow on the hills above Lakeview on Tuesday morning. (Sample photo)' },
    body: 'Heavy snow overnight closed 34 schools across Lakeview County on Tuesday and turned parks into sledging hills. Gritters worked through the night to keep main roads open, and buses ran a reduced timetable. Forecasters expect more snow on Wednesday before milder air arrives at the weekend. Residents are asked to check on elderly neighbours.',
    items: ['Travel|Which roads are open', 'Schools|Full closures list', 'Help|How to keep pipes from freezing'],
  }),

  /* ================= vintage ================= */
  np('np4c-vint-1920', 'w4cNpVintage', 'paper', 'cinzel-garamond', 'Vintage newspaper front page', ['news', 'retro'], ['vintage-newspaper', 'old-newspaper', 'antique', 'history', 'sepia'], {
    brand: 'The Riverton Observer', kicker: 'Vol. XII · No. 214', date: 'Saturday, May 15, 1926', price: 'Two Cents',
    head: 'Electric light comes to Market Street', sub: 'Crowds gather as the new lamps glow for the first time',
    labels: { photo: 'night', caption: 'Market Street by night under the new electric lamps. (Sample photo)' },
    quote: 'It is as bright as noon, and twice as cheerful.', author: 'A shopkeeper on Market Street',
    body: 'At half past seven on Friday evening the Mayor threw a brass switch, and forty electric lamps lit up the length of Market Street. A great cheer rose from the crowd. Shopkeepers stayed open late, and a brass band played until ten.',
    items: ['Railway|New timetable brings city within the hour|The Riverton line will run six trains daily from Monday next, cutting the journey to the capital to fifty-eight minutes. Third-class fares remain unchanged. The station master reports that new carriages, with electric light and heated seats, will be added by the summer, and a refreshment room is to open on the eastern platform.', 'Harbour|Steamer brings record catch|The fishing fleet landed four hundred barrels of herring on Thursday.', 'Society|Grand dance at the Town Hall|Tickets for the summer ball are now on sale at the post office.', 'Weather|Fair skies expected|Light winds and sunshine are forecast for the holiday.', 'Market|Wheat prices steady|Farmers report a promising harvest across the county.', 'Notices|Lost: brown umbrella|Left at the bandstand on Sunday. Reward offered.', 'Sport|Cricket club wins by an innings|A fine bowling display at the meadow.'],
  }),
  np('np4c-vint-gold', 'w4cNpVintage', 'terracotta', 'playfair-lato', 'Old-fashioned newspaper for invitations and gifts', ['news', 'retro', 'celebration'], ['vintage-newspaper', 'birthday-newspaper', 'personalised', 'keepsake'], {
    brand: 'The Family Times', kicker: 'Special keepsake edition', date: 'June 12, 1957', price: 'Priceless',
    head: 'Happy 70th birthday, Grandma Rose!', sub: 'Family gathers from three continents to celebrate a remarkable woman',
    labels: { photo: 'flowers', caption: 'Rose in her beloved garden. (Replace with your own photo)' },
    quote: 'Keep a garden, keep a diary and keep your friends close.', author: 'Rose’s three rules for life',
    body: 'Born on a June morning in 1957, Rose has spent seventy years filling every room with laughter, flowers and the smell of fresh bread. Family and friends are invited to celebrate on Saturday at the old farmhouse.',
    items: ['Life story|From the farm to the classroom and back again|Rose grew up on a farm by the river, trained as a teacher and taught three generations of children to read. After forty years in the classroom she returned to the farm, where she grows the best tomatoes in the county and still bakes bread every Sunday morning.', 'Family|Four children, nine grandchildren|And one very spoiled dog called Pickles.', 'Hobbies|Champion of the village show|Twelve first prizes for roses and jam.', 'Then|The year she was born|Fifty cents bought a loaf of bread and a newspaper.', 'Party|Saturday at four o’clock|Bring your favourite story about Rose.', 'Gifts|Rose asks for no presents|Donations to the village library instead.', 'Menu|Tea, cake and lemonade|Baked by the grandchildren.'],
  }),
  np('np4c-vint-history', 'w4cNpVintage', 'stone', 'cinzel-garamond', 'History class newspaper project', ['education', 'retro'], ['history-project', 'school-project', 'vintage-newspaper', 'classroom'], {
    brand: 'The Valley Courant', kicker: 'History class project · Grade 8', date: 'March 3, 1869', price: 'Five Cents',
    head: 'The railway reaches the valley', sub: 'First steam train arrives as townsfolk line the tracks',
    labels: { photo: 'mountain', caption: 'The valley the new line now crosses. (Sample photo)' },
    quote: 'What took a week by wagon now takes a single day.', author: 'A farmer from the valley',
    body: 'At noon on Tuesday the first steam locomotive rolled into the valley station, its whistle echoing off the hills. Hundreds came on foot and by cart to see it, and the band played as the engine stopped.',
    items: ['Trade|Farmers look to new markets|With the railway open, valley farmers expect to send butter, cheese and wool to the coast in a single day instead of a week by wagon. Merchants in town are already ordering goods from the city that were never before available here, and a new warehouse is being built beside the station.', 'Town|Telegraph office to open|Messages to the capital in minutes, not days.', 'School|New schoolhouse completed|Forty pupils begin lessons next month.', 'Weather|A late frost|Farmers advised to protect young crops.', 'Notices|Teacher wanted|Apply to the school board by letter.', 'Prices|Flour, salt and coffee|Current prices at the general store.', 'Class note|About this project|Written by Grade 8 history students as a classroom exercise.'],
  }),

  /* ================= school / community ================= */
  np('np4c-school-high', 'w4cNpSchool', 'sky', 'jakarta-jakarta', 'High school student newspaper', ['education', 'news'], ['student-newspaper', 'school-paper', 'journalism-class'], {
    brand: 'The Northgate Owl', kicker: 'Student newspaper · Issue 7', date: 'November 2027', price: 'Free', icon: 'lucide:feather',
    head: 'Science fair winners build a bridge from 400 lolly sticks', labels: { photo: 'school', caption: 'Year 9 students test their bridge in the sports hall.' },
    body: 'It held 18 kilograms before it finally cracked. The lolly-stick bridge built by three Year 9 students won first prize at this year’s science fair, beating sixty other projects. The team spent four weeks testing triangle and arch designs before choosing a truss that spread the weight evenly. Judges from Northgate University praised their careful notes and clear explanation. “We broke six bridges before this one,” said one of the team. Second prize went to a study of which classroom plants clean the air best, and third to a solar-powered phone charger made from old parts.',
    items: ['Sport|Under-16s reach county semi-final|A 3–1 win sends the team to the semi-finals in December.', 'Clubs|Coding club builds a lunch app|Students can now see the canteen menu on their phones.', 'Interview|Meet the new head of music|Mr Clarke wants a school band in every year group.', 'Opinion|Should homework be banned?|Two students make the case for and against.', 'Puzzles|Crossword and riddles|Answers in the next issue.', 'Events|Winter concert tickets on sale|Thursday 21 November, 6:30 PM in the hall.'],
  }),
  np('np4c-school-primary', 'w4cNpSchool', 'sunshine', 'fredoka-nunito', 'Primary school class newspaper', ['education', 'kids'], ['class-newspaper', 'kids-news', 'primary-school'], {
    brand: 'Class 4 News', kicker: 'Written by Class 4 · Riverside Primary', date: 'Spring term 2027', price: 'Free', icon: 'lucide:pencil',
    head: 'Our tadpoles have legs!', labels: { photo: 'plants', caption: 'The classroom pond tank, home to 30 tadpoles.' },
    body: 'Three weeks ago our class tank had thirty tiny black tadpoles. Now some of them have back legs and one even has front legs! We check them every morning and write what we see in our nature diary. We feed them fish flakes and lettuce and change the water every Friday. When they turn into froglets we will take them back to the pond at the city farm. Our teacher says frogs eat slugs, so gardeners like them a lot.',
    items: ['Sport|Sports day is coming|Practise your egg-and-spoon race at home!', 'Reading|Book of the month|We all loved a story about a lighthouse cat.', 'Jokes|Why did the frog take the bus?|His car got toad away!', 'Art|Our spring paintings|See them in the hall until Easter.', 'Pets|Meet Biscuit the class hamster|She loves sunflower seeds and naps.', 'Diary|Dates to remember|Trip to the farm on 12 May.'],
  }),
  np('np4c-school-uni', 'w4cNpSchool', 'royal', 'grotesk-plex', 'University campus newspaper', ['education', 'news'], ['campus-newspaper', 'university', 'student-press'], {
    brand: 'Campus Voice', kicker: 'Northgate University student press', date: 'Week 6 · Spring 2027', price: 'Free', icon: 'lucide:megaphone',
    head: 'Library to open 24 hours during exams', labels: { photo: 'books', caption: 'The main reading room, which will stay open overnight from May.' },
    body: 'After a petition signed by more than 3,000 students, the university library will open around the clock for the four weeks of the exam season. The student union welcomed the decision and said quiet study space was the most common request in its annual survey. Security staff will be on duty overnight and the café will serve hot drinks until two in the morning. A free shuttle bus will run between the library and the halls of residence every thirty minutes after midnight.',
    items: ['Union|Election results announced|New officers take up their roles in June.', 'Sport|Rowing club wins regatta|First win on the river for twelve years.', 'Food|Best cheap lunches on campus|Our reviewers try ten meals under $6.', 'Careers|Summer internships fair|Forty employers on 14 March.', 'Wellbeing|New drop-in support hours|Tuesdays and Thursdays in the union.', 'Culture|Film society spring season|Free screenings every Wednesday.'],
  }),
  np('np4c-school-local', 'w4cNpSchool', 'mint', 'poppins-dmsans', 'Community weekly newspaper', ['news', 'nonprofit'], ['community-paper', 'weekly-news', 'local-paper'], {
    brand: 'Willow Lane Weekly', kicker: 'Your neighbourhood paper', date: '12 June 2027', price: 'Free', icon: 'lucide:house',
    head: 'Repair café fixes 120 broken things in one day', labels: { photo: 'workspace', caption: 'Volunteers repair a lamp at the church hall repair café.' },
    body: 'Toasters, bikes, lamps and one very old radio were among the 120 items brought back to life at Saturday’s repair café in the church hall. Volunteer fixers worked from ten until four, teaching owners how to make simple repairs themselves. Organisers estimate that more than 300 kilograms of electrical goods were kept out of the bin. The next repair café takes place on the second Saturday of July, and anyone with a broken item is welcome to come along.',
    items: ['Gardens|Allotments open day|Taste fresh strawberries on Sunday.', 'Safety|New crossing on Elm Road|Lights to be installed by September.', 'Clubs|Walking group turns one|Join every Wednesday at 9 AM.', 'Events|Street party on 14 June|Bring a dish to share.', 'Lost & found|Blue scooter by the park|Ask at the corner shop.', 'Help|Volunteers wanted|The food bank needs drivers on Fridays.'],
  }),

  /* ================= business ================= */
  np('np4c-biz-markets', 'w4cNpBusiness', 'sky', 'notoserif-playfair', 'Business and finance newspaper', ['news', 'finance', 'business'], ['financial-newspaper', 'markets', 'economy', 'stocks'], {
    brand: 'The Harbour Ledger', date: 'Wednesday 6 October 2027', price: '$3.50',
    labels: { photo: 'city', caption: 'Office towers in Riverton’s new business district. (Sample photo)', markets: 'Riverton 100|4,812|+1.2%;Harbour Tech|1,206|+2.4%;Coastal Bonds|3.1%|−0.1%;Gold|2,210|+0.4%;Oil|78.40|−1.3%', chartTitle: 'Small business confidence' },
    head: 'Small firms lead the region’s hiring for a second year', sub: 'Shops, cafés and workshops added 4,800 jobs as larger employers held steady',
    body: 'Businesses with fewer than fifty staff created most new jobs in the region for the second year running, according to the chamber of commerce’s autumn survey.\n\nCafés, repair workshops and online shops reported the strongest growth. Many owners said lower rents outside the city centre had helped them expand.\n\nLarger employers were more cautious, keeping staff numbers flat while they invest in new equipment.\n\nThe chamber warned that finding skilled workers remains the biggest challenge, and called for more apprenticeships in electrical and building trades.',
    stats: [{ v: '68', l: 'Retail' }, { v: '74', l: 'Hospitality' }, { v: '81', l: 'Technology' }, { v: '59', l: 'Construction' }, { v: '71', l: 'Services' }],
    items: ['Companies|Harbor Supply opens Lakeview hub|The logistics firm expects next-day delivery across the region.', 'Tech|Local start-up raises seed round|Lumen Analytics plans to hire twelve engineers.', 'Property|Office rents ease in the old town|Landlords offer longer leases to attract tenants.', 'Energy|Solar installations double|More businesses fit panels to cut costs.'],
    quote: 'Small firms are the backbone of this region’s economy.', author: 'Chamber of commerce report (fictional)',
  }),
  np('np4c-biz-tech', 'w4cNpBusiness', 'midnight', 'grotesk-plex', 'Technology business newspaper', ['news', 'technology'], ['tech-news', 'startups', 'innovation', 'business-newspaper'], {
    brand: 'Tech Ledger', date: 'Monday 15 February 2027', price: '$3.00',
    labels: { photo: 'tech', caption: 'Engineers at the Riverton Innovation Hub. (Sample photo)', markets: 'Tech index|2,431|+1.8%;Chips|918|+3.1%;Cloud|1,544|+0.9%;Games|402|−0.7%;Robotics|611|+0.5%', chartTitle: 'Start-ups founded per year' },
    head: 'Riverton’s innovation hub fills its last empty desk', sub: 'Eighty young companies now share the converted dockside warehouse',
    body: 'Five years after it opened in a disused warehouse on Dock Road, the Riverton Innovation Hub has no empty desks left. Eighty companies, from analytics start-ups to a robot lawnmower maker, now work under one roof.\n\nThe hub offers cheap space, shared equipment and weekly talks from experienced founders. Its managers say the mix of companies is its biggest strength.\n\nA second building is planned across the road, with labs for hardware and food-tech companies.',
    stats: [{ v: '9', l: '2023' }, { v: '14', l: '2024' }, { v: '21', l: '2025' }, { v: '26', l: '2026' }],
    items: ['Funding|Notewell passes 200,000 users|The note-taking app plans a team version.', 'Hardware|Robot mower trial in city parks|Quiet, electric and slow, say park staff.', 'Skills|Free coding classes for adults|Library runs evening courses from March.', 'Security|Phishing reports rise|Experts urge two-step sign-in for all accounts.'],
    quote: 'Put eighty curious teams in one building and ideas start to collide.', author: 'Hub manager (fictional)',
  }),
  np('np4c-biz-farm', 'w4cNpBusiness', 'emerald', 'dmserif-dmsans', 'Farming and agriculture newspaper', ['news', 'nature', 'food'], ['farming-news', 'agriculture', 'rural', 'markets'], {
    brand: 'The Farm Gazette', date: 'Thursday 9 September 2027', price: '$2.50',
    labels: { photo: 'nature', caption: 'Harvest under way in the valley fields. (Sample photo)', markets: 'Wheat /t|212|+0.8%;Barley /t|188|−0.4%;Milk /l|0.41|+1.0%;Apples /kg|1.10|+2.2%;Wool /kg|3.20|−1.5%', chartTitle: 'Harvest by crop (thousand t)' },
    head: 'Dry summer brings an early, smaller but better harvest', sub: 'Grain quality is high across the county, though yields are down about a tenth',
    body: 'Combines were working in the valley fields a fortnight earlier than usual this year after a long, dry summer. Farmers say yields are about ten per cent lower than last year, but the grain is of very high quality.\n\nFruit growers had a better season, with apples and plums both above average. Many farm shops report record sales of local produce.\n\nThe farmers’ union urged members to plan for drier summers by storing winter rain and choosing hardier crop varieties.',
    stats: [{ v: '84', l: 'Wheat' }, { v: '52', l: 'Barley' }, { v: '31', l: 'Oats' }, { v: '18', l: 'Apples' }],
    items: ['Livestock|Autumn sheep sales begin|Prices steady at the first market of the season.', 'Water|Farmers build winter ponds|Storing rain for dry summers ahead.', 'Machinery|Electric tractor on show|Visitors try it at the county fair.', 'Shops|Farm shops have record summer|Customers buy local and seasonal.'],
    quote: 'We do not control the weather, but we can prepare for it.', author: 'Farmers’ union chair (fictional)',
  }),
];

export const W4C_MAGAZINES: Entry[] = [
  /* ================= full-bleed covers ================= */
  mg('mg4c-cover-travel', 'w4cMagCover', 'ocean', 'bebas-inter', 'Travel magazine cover', ['travel', 'lifestyle'], ['travel-magazine', 'holiday', 'destinations'], {
    brand: 'WANDER', kicker: 'Issue 42', date: 'Summer 2027', price: '$7.99', labels: { photo: 'beach' },
    sub: 'Special: islands', head: '25 beaches you can still have to yourself', body: 'Quiet coves, clear water and where to stay nearby',
    items: ['Slow trains|Six scenic routes worth the extra hour', 'Pack light|One bag, two weeks: our editor’s list', 'Street food|What to eat in harbour towns', 'Budget|A great week by the sea for under $900'],
  }, 'a4'),
  mg('mg4c-cover-food', 'w4cMagCover', 'terracotta', 'playfair-lato', 'Food magazine cover', ['food', 'lifestyle'], ['food-magazine', 'recipes', 'cooking'], {
    brand: 'Pantry', kicker: 'No. 88', date: 'Autumn 2027', price: '$6.50', labels: { photo: 'food' },
    sub: '60 new recipes', head: 'Slow food for busy weeknights', body: 'One-pot dinners, ready in the time it takes to lay the table',
    items: ['Bread at home|A no-knead loaf anyone can bake', 'Spice guide|Ten jars every kitchen needs', 'Apples|Sweet and savoury ideas for the glut', 'Lunchboxes|Five days, zero boredom'],
  }, 'a4'),
  mg('mg4c-cover-tech', 'w4cMagCover', 'midnight', 'grotesk-plex', 'Technology magazine cover', ['technology'], ['tech-magazine', 'gadgets', 'innovation'], {
    brand: 'CIRCUIT', kicker: 'Vol. 9', date: 'March 2027', price: '$8.99', labels: { photo: 'tech' },
    sub: 'The big issue', head: 'The quiet return of offline apps', body: 'Why the best software of 2027 works without a signal',
    items: ['Tested|12 budget laptops that feel premium', 'Security|Passwords are dying. What next?', 'Repair|Fix your own phone screen', 'Startups|Inside the Riverton Innovation Hub'],
  }, 'a4'),
  mg('mg4c-cover-nature', 'w4cMagCover', 'forest', 'dmserif-dmsans', 'Nature and outdoors magazine cover', ['nature', 'travel'], ['outdoor-magazine', 'hiking', 'wildlife'], {
    brand: 'Wildside', kicker: 'Issue 17', date: 'Spring 2027', price: '$7.50', labels: { photo: 'mountain' },
    sub: 'Walks special', head: 'Ten mountain trails for your first summit', body: 'Routes, maps and what to pack for every level',
    items: ['Birdsong|Learn five calls in a week', 'Gear|Waterproofs tested in real rain', 'Camping|Wild camping, done respectfully', 'Kids|Getting families outdoors'],
  }, 'a4'),
  mg('mg4c-cover-home', 'w4cMagCover', 'paper', 'cormorant-vibes', 'Home and interiors magazine cover', ['lifestyle', 'real-estate'], ['interior-magazine', 'home-decor', 'design'], {
    brand: 'Hearth', kicker: 'Issue 31', date: 'Winter 2027', price: '$8.50', labels: { photo: 'interior' },
    sub: 'Homes we love', head: 'Small rooms, big calm', body: 'How three families made tiny flats feel generous',
    items: ['Colour|Warm whites for dark winters', 'Storage|Twelve clever ideas under $50', 'Plants|Greenery that survives the radiator', 'Makeover|A hallway in one weekend'],
  }, 'a4'),
  mg('mg4c-cover-city', 'w4cMagCover', 'royal', 'anton-roboto', 'City culture magazine cover', ['music', 'lifestyle', 'news'], ['city-magazine', 'culture', 'events-guide'], {
    brand: 'METRO', kicker: 'Riverton', date: 'October 2027', price: 'Free', labels: { photo: 'night' },
    sub: 'After dark', head: 'The city’s best late nights', body: 'Jazz bars, night markets and midnight bakeries',
    items: ['Music|Ten gigs this month', 'Food|Night market guide', 'Art|Open studios weekend', 'Walks|A river path by lamplight'],
  }, 'a4'),

  /* ================= minimal covers ================= */
  mg('mg4c-min-design', 'w4cMagMinimal', 'stone', 'dmserif-dmsans', 'Design magazine cover, minimal', ['minimal', 'lifestyle'], ['design-magazine', 'architecture', 'editorial-cover'], {
    brand: 'Form', kicker: 'Issue 06', date: 'Spring 2027', price: '$12', labels: { photo: 'interior' },
    sub: 'The light issue', head: 'Rooms that follow the sun',
    items: ['Architecture|A school built for daylight', 'Objects|Lamps that age well', 'Interview|A potter on slow work'],
  }, 'a4'),
  mg('mg4c-min-coffee', 'w4cMagMinimal', 'terracotta', 'playfair-lato', 'Coffee culture magazine cover', ['food', 'minimal'], ['coffee-magazine', 'cafe-culture', 'editorial-cover'], {
    brand: 'Crema', kicker: 'No. 14', date: 'Autumn 2027', price: '$9', labels: { photo: 'coffee' },
    sub: 'From bean to cup', head: 'The perfect morning ritual',
    items: ['Brew guide|Pour-over in five steps', 'Visit|Ten cafés worth a detour', 'Bake|The coffee walnut loaf'],
  }, 'a4'),
  mg('mg4c-min-books', 'w4cMagMinimal', 'ivory', 'cormorant-vibes', 'Literary magazine cover', ['education', 'minimal'], ['literary-magazine', 'books', 'reading'], {
    brand: 'Margins', kicker: 'Quarterly · 21', date: 'Winter 2027', price: '$10', labels: { photo: 'books' },
    sub: 'New fiction', head: 'Stories for long evenings',
    items: ['Fiction|Five new short stories', 'Essay|Why we reread', 'Poetry|Winter poems by new voices'],
  }, 'a4'),
  mg('mg4c-min-garden', 'w4cMagMinimal', 'mint', 'dmserif-dmsans', 'Gardening magazine cover', ['nature', 'lifestyle'], ['gardening-magazine', 'plants', 'flowers'], {
    brand: 'Bloom', kicker: 'Issue 48', date: 'May 2027', price: '$6', labels: { photo: 'flowers' },
    sub: 'Spring special', head: 'A cutting garden in one bed',
    items: ['Grow|Sweet peas from seed', 'Design|Pots for a sunny step', 'Wildlife|Meadows for bees'],
  }, 'a4'),
  mg('mg4c-min-fitness', 'w4cMagMinimal', 'lime', 'bebas-inter', 'Fitness magazine cover', ['fitness', 'health'], ['fitness-magazine', 'workout', 'wellness'], {
    brand: 'STRIDE', kicker: 'Issue 33', date: 'January 2027', price: '$7', labels: { photo: 'fitness' },
    sub: 'New year, new plan', head: 'Strong in 12 weeks',
    items: ['Train|Three sessions a week', 'Eat|Simple protein breakfasts', 'Rest|Sleep like an athlete'],
  }, 'a4'),
];
