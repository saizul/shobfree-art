/** W6-K newsletters (A4). All organisations, people, places and figures are fictional (sample data). */
import type { Entry } from '../catalog.ts';
import type { Copy } from '../copy.ts';
import { k6, type Tier, type Opt } from './w6k-tags.ts';

const nl = (slug: string, layout: string, th: string, ty: string, title: string, topics: string[], tier: Tier, extra: string[], copy: Copy, o: Opt = {}): Entry =>
  k6('newsletter', slug, layout, th, ty, title, topics, tier, extra, copy, o);

export const W6K_NEWS: Entry[] = [
  /* ---------- premium: editorial ---------- */
  nl('ed-harbour', 'k6NlEditorial', 'ivory', 'caslon', 'Harbour Gazette Editorial Newsletter', ['news', 'nonprofit'], 'premium', ['community newsletter', 'town newsletter', 'editorial', 'masthead', 'serif'], {
    brand: 'The Harbour Gazette', labels: { issue: 'Issue 42 · Autumn 2027', date: 'Port Ellery, October', caption: 'The new boardwalk at first light, two days before opening.', inside: 'Inside this issue', events: 'Dates for the diary' },
    kicker: 'Waterfront', head: 'The boardwalk is finished — and it is wider than anyone expected',
    body: 'After two winters of work and one very patient fishing fleet, the harbour boardwalk opens to everyone on Saturday. The final stretch runs past the old net lofts and ends at a small square with benches facing the lighthouse.\n\nThe design team kept the timber from the original jetty and set it into the new deck, so the oldest planks now sit right under your feet. Lighting is low and warm, and there are ramps at both ends.\n\nThe opening walk starts at ten from the lifeboat station. Bring a scarf; it is always colder by the water.',
    items: ['Market moves indoors|From November the Saturday market runs in the old sail hall.', 'A new home for the choir|Rehearsals move to St Anne’s hall on Thursday evenings.', 'Lifeboat crew needed|Two weekend volunteer places are open after the spring recruits.', 'Letters page|Your thoughts on the parking trial, printed in full.'],
    quote: 'We kept every plank we could save. The harbour remembers.', author: 'Ruth Calder, Harbour Master',
    skills: ['12 Oct|Boardwalk opening walk', '19 Oct|Harvest supper, sail hall', '2 Nov|Indoor market begins', '16 Nov|Lantern parade'],
    web: 'harbourgazette.example', email: 'news@harbourgazette.example' }, { ph: 'beach' }),
  nl('ed-gallery', 'k6NlEditorial', 'pearl', 'bellefair', 'Museum Members Editorial Newsletter', ['education', 'elegant'], 'premium', ['museum newsletter', 'members newsletter', 'gallery', 'arts', 'culture'], {
    brand: 'Saltmarsh Gallery Members', labels: { issue: 'Members’ edition · Winter 2027', date: 'December', caption: 'Light studies hung in the north room, ready for the preview.', inside: 'This season' },
    kicker: 'Exhibition', head: 'Northern Light: a winter of quiet paintings',
    body: 'This winter the north room fills with small paintings of big skies. Thirty artists from the coast and the hills show work made in the shortest days of the year.\n\nMembers are invited to a private preview with the curator on the first Thursday of December, with warm cider in the courtyard and late opening until nine.\n\nAs always, members enter free and may bring one guest to every exhibition.',
    items: ['Curator’s tour|Iris Calloway walks you through the hang on Thursdays.', 'Print room reopens|Ask to see the drawings collection by appointment.', 'Family Sundays|Paint-along mornings for ages five and up.', 'Shop|Members save ten per cent on cards and books.'],
    quote: 'Winter light is short, so painters learn to look quickly.', author: 'Iris Calloway, Curator',
    skills: ['4 Dec|Members’ preview', '11 Dec|Late opening and talk', '7 Jan|Drawing club returns', '22 Jan|Family Sunday'],
    web: 'saltmarshgallery.example', email: 'members@saltmarshgallery.example' }, { ph: 'interior' }),
  nl('ed-farm', 'k6NlEditorial', 'parchment', 'young', 'Farm Shop Seasonal Editorial Newsletter', ['food', 'nature'], 'premium', ['farm newsletter', 'farm shop', 'seasonal', 'local food', 'harvest'], {
    brand: 'Harvest Home Farm Letter', labels: { issue: 'No. 18 · Late summer 2027', date: 'Lakeview Valley', caption: 'Early apples sorted by hand in the barn.', inside: 'In the barn' },
    kicker: 'From the orchard', head: 'Pick-your-own is open, and the plums came early',
    body: 'A warm spring and a wet June gave us the heaviest plum crop in years. The orchard is open every weekend from nine until the trees are picked clean.\n\nBaskets are by the gate, and our scales are in the little red hut. Children pick free when they come with a grown-up who picks too.\n\nThe café now bakes plum tart every morning, while the fruit lasts.',
    items: ['Honey is back|Our bees made a light, floral summer honey.', 'Egg box returns|Please bring boxes back; we reuse every one.', 'Hedge planting|Help us plant 200 metres of native hedge in November.', 'New: apple juice|Pressed on the farm from three varieties.'],
    quote: 'Pick the plum that comes away in your hand. That one is ready.', author: 'Tom Ashby, Grower',
    skills: ['6 Sep|Plum weekend', '20 Sep|Apple tasting day', '4 Oct|Pumpkin field opens', '15 Nov|Hedge planting'],
    web: 'harvesthomefarm.example', email: 'hello@harvesthomefarm.example' }, { ph: 'food' }),
  nl('ed-alumni', 'k6NlEditorial', 'wine', 'forum', 'Alumni Review Editorial Newsletter', ['education', 'elegant'], 'premium', ['alumni newsletter', 'university', 'reunion', 'burgundy', 'classic'], {
    brand: 'The Northgate Review', labels: { issue: 'Alumni magazine · Spring 2027', date: 'Northgate University', caption: 'The restored reading room, open again to alumni.', inside: 'Inside' },
    kicker: 'Campus', head: 'The old reading room opens its doors again',
    body: 'Closed for three years of careful repair, the domed reading room is open once more. The oak desks are back, the lamps are rewired and the ceiling glows the way many of you will remember.\n\nAlumni can visit on weekday afternoons with their card, and the room is booked for the reunion dinner on the last Saturday of June.\n\nThank you to the 640 graduates who gave to the restoration fund.',
    items: ['Class of 2007|Twenty years on: plans for the reunion weekend.', 'Mentoring scheme|Give one hour a month to a final-year student.', 'New scholarships|Three awards for students from the valley towns.', 'Obituaries|We remember friends of the university.'],
    quote: 'I wrote my thesis under that dome. Walking back in felt like coming home.', author: 'Dr Priya Raman, class of 2011',
    skills: ['14 Mar|Spring lecture', '9 May|Alumni garden party', '27 Jun|Reunion dinner', '12 Sep|Mentor welcome'],
    web: 'northgatereview.example', email: 'alumni@northgate.example' }, { ph: 'books' }),
  nl('ed-wine', 'k6NlEditorial', 'emerald', 'gilda', 'Wine Club Cellar Editorial Newsletter', ['food', 'elegant'], 'premium', ['wine newsletter', 'wine club', 'tasting notes', 'green and gold', 'luxury'], {
    brand: 'The Cellar Letter', labels: { issue: 'Members’ case · No. 31', date: 'Autumn 2027', caption: 'Barrel room at the Linden Hill estate.', inside: 'In this case' },
    kicker: 'Harvest report', head: 'Three small vineyards, one remarkable season',
    body: 'This quarter’s case comes from three family vineyards that each farm fewer than ten hectares. A dry summer and cool nights gave wines with bright acidity and real depth.\n\nYou will find tasting notes for every bottle inside the lid, along with a simple supper menu from our kitchen to pair with the red.\n\nCollection days are the second Friday and Saturday of the month.',
    items: ['The white|Crisp and floral; serve cold with grilled fish.', 'The red|Soft cherry fruit and a hint of spice.', 'The sparkling|Our first English sparkling in the case.', 'Members’ dinner|Six courses, six wines, one long table.'],
    quote: 'Small vineyards make decisions by hand. You can taste that care.', author: 'Céline Dumas, Head Buyer',
    skills: ['10 Oct|Collection weekend', '24 Oct|Tasting evening', '14 Nov|Members’ dinner', '5 Dec|Festive case orders close'],
    web: 'cellarletter.example', email: 'members@cellarletter.example' }, { ph: 'food' }),

  /* ---------- premium: journal ---------- */
  nl('jr-founder', 'k6NlJournal', 'sand', 'fraunces', 'Founder’s Letter Journal Newsletter', ['business', 'lifestyle'], 'premium', ['founder letter', 'brand newsletter', 'letter from the founder', 'journal', 'drop cap'], {
    brand: 'Notes from Linen & Loom', labels: { issue: 'A letter for our customers · Spring 2027', dek: 'On slower making, fewer collections and the new weaving room.', role: 'Founder, Linen & Loom' },
    kicker: 'From the studio', head: 'Why we are making less this year',
    body: 'This spring we are doing something unusual for a small brand: we are making fewer things. Two collections a year instead of four, and every piece woven in our own room above the shop.\n\nIt means you will wait a little longer for some colours. It also means we can pay our weavers properly, keep our prices steady and spend more time on the details you write to us about.\n\nThank you for growing with us. Come and see the looms on any Saturday morning; the kettle is always on.',
    quote: 'A good blanket should outlive the person who bought it.', author: 'Hanna Okafor',
    items: ['New colours|Sage, oat and a deep river blue.', 'Repairs service|Send any piece back and we will mend it free.', 'Studio days|Open looms every Saturday, nine to one.'],
    web: 'linenandloom.example', email: 'hello@linenandloom.example' }, { ph: 'interior' }),
  nl('jr-church', 'k6NlJournal', 'parchment', 'marcellus', 'Parish Letter Journal Newsletter', ['religion', 'nonprofit'], 'premium', ['church newsletter', 'parish letter', 'community', 'faith', 'classic'], {
    brand: 'St Brendan’s Parish Letter', labels: { issue: 'Advent and Christmas 2027', dek: 'A warm welcome to everyone this season, whoever you are.', role: 'Parish Priest' },
    kicker: 'From the vicarage', head: 'A season of light, and room at the table',
    body: 'As the evenings draw in, our doors stay open a little longer. The church will be warm and lit every afternoon in Advent for anyone who wants a quiet place to sit.\n\nOur community lunch moves to Wednesdays and Fridays through the winter. Everyone is welcome, and there is always enough soup.\n\nIf you would like to help with the Christmas Eve service, the flower rota or the toy appeal, please speak to me after any service.',
    quote: 'There is always room for one more chair.', author: 'Fr Daniel Hughes',
    items: ['Carols by candlelight|Sunday 19 December at six.', 'Toy appeal|New gifts for the family centre, by 12 December.', 'Community lunch|Wednesdays and Fridays at noon.'],
    web: 'stbrendans.example', phone: '+1 555 0142' }, { ph: 'festival' }),
  nl('jr-studio', 'k6NlJournal', 'rose', 'bellefair', 'Ceramics Studio Journal Newsletter', ['lifestyle', 'education'], 'premium', ['studio newsletter', 'ceramics', 'pottery', 'workshop', 'pink'], {
    brand: 'Clay & Kiln Journal', labels: { issue: 'Studio notes · Summer 2027', dek: 'New glazes, summer classes and a kiln named Agnes.', role: 'Studio Potter' },
    kicker: 'Studio notes', head: 'The summer of blue glaze',
    body: 'We spent the spring testing a cobalt glaze that breaks to pale grey on the rims. After forty test tiles and one cracked shelf, it is finally ready, and it is on every mug in the window.\n\nSummer classes start in July: six Tuesday evenings on the wheel, all clay and firings included. Places are small, so the wheel is yours for the whole session.\n\nOur new kiln arrived in May. The students named her Agnes, and she has not let us down yet.',
    quote: 'Clay keeps a record of every hand that touched it.', author: 'Mira Solberg',
    items: ['Wheel evenings|Six Tuesdays from 8 July.', 'Seconds sale|Last Sunday of the month, ten until two.', 'Open studio|Visit during the Lakeview art trail.'],
    web: 'clayandkiln.example', email: 'studio@clayandkiln.example' }, { ph: 'interior' }),
  nl('jr-library', 'k6NlJournal', 'ivory', 'caslon', 'Library Friends Journal Newsletter', ['education', 'nonprofit'], 'premium', ['library newsletter', 'friends of the library', 'books', 'reading', 'ivory'], {
    brand: 'Friends of Maple Street Library', labels: { issue: 'Newsletter · Autumn 2027', dek: 'Late opening, a new reading garden and our biggest book sale yet.', role: 'Chair, Friends of the Library' },
    kicker: 'From the chair', head: 'Thursday evenings, the library stays open late',
    body: 'From September the library will stay open until eight on Thursdays. The extra hours are paid for by your book sale purchases and staffed by volunteers from the Friends.\n\nThe reading garden behind the children’s room is also finished, with two benches, raised beds and a little free library box for swaps.\n\nOur autumn book sale fills the hall on the first weekend of October. Donations are welcome until the Wednesday before.',
    quote: 'A library is a promise that every question has a place to go.', author: 'Eleanor Brandt',
    items: ['Book sale|4 and 5 October in the main hall.', 'Reading garden|Open whenever the library is.', 'Volunteer evenings|Help shelve and greet on Thursdays.'],
    web: 'maplestreetlibrary.example', email: 'friends@maplestreetlibrary.example' }, { ph: 'books' }),
  nl('jr-travel', 'k6NlJournal', 'kraft', 'iserif', 'Travel Journal Letter Newsletter', ['travel', 'lifestyle'], 'premium', ['travel newsletter', 'travel journal', 'trip notes', 'kraft', 'wanderlust'], {
    brand: 'Postcards from Wander', labels: { issue: 'Letter 9 · From the coast road', dek: 'Ten days, one small car and the best soup of the year.', role: 'Editor, Wander Notes' },
    kicker: 'Field notes', head: 'Ten days on the coast road',
    body: 'We drove the coast road slowly this time: no motorways, no plans after lunch. Most nights we stopped in guesthouses with four rooms or fewer, and every one had a story.\n\nThe highlight was a fish soup in a harbour café that seats twelve. The owner wrote the recipe on a napkin, and it is printed for you on the back page.\n\nNext month we head inland to the lakes. Write and tell us where we should not miss.',
    quote: 'The best road is the one that makes you late for dinner.', author: 'Tess Navarro',
    items: ['Where we slept|Four guesthouses we would happily return to.', 'Packing list|What we used every day, and what we never touched.', 'Reader tip|A cliff path with no signpost, just a gate.'],
    web: 'wandernotes.example', email: 'letters@wandernotes.example' }, { ph: 'travel' }),

  /* ---------- premium: collage ---------- */
  nl('co-travel', 'k6NlCollage', 'ice', 'dm', 'Travel Club Photo Collage Newsletter', ['travel', 'nature'], 'premium', ['travel club', 'photo newsletter', 'collage', 'adventure', 'blue'], {
    brand: 'Tidepool Travel Club', labels: { issue: 'Members’ newsletter · Summer 2027' },
    kicker: 'Trip report', head: 'Five quiet islands for late summer',
    body: 'Our members spent June hopping between five small islands, none with more than one shop. Ferries ran twice a day, which turned out to be exactly the right pace.\n\nThis issue collects their favourite beaches, the cheapest good lunch and a guesthouse that serves breakfast on the harbour wall. Next year’s trip opens for booking in September.',
    items: ['Island guide|Where to stay, swim and eat on each island.', 'Packing list|Light layers, a dry bag and cash for the ferry.', 'Local voices|The ferry captain who has crossed 9,000 times.', 'Group trips|Autumn walking week in the hills.'],
    web: 'tidepooltravel.example', email: 'club@tidepooltravel.example' }, { ph: 'beach,stocktravel,travel' }),
  nl('co-food', 'k6NlCollage', 'peach', 'young', 'Supper Club Photo Collage Newsletter', ['food', 'lifestyle'], 'premium', ['food newsletter', 'supper club', 'recipes', 'collage', 'peach'], {
    brand: 'Greenleaf Supper Club', labels: { issue: 'Monthly menu · September 2027' },
    kicker: 'This month', head: 'A long table under the apple trees',
    body: 'September’s supper moves outdoors for one last warm evening. Expect bread from the wood oven, tomatoes from the allotments and a plum cake big enough for everyone to have seconds.\n\nTickets include every course and a welcome drink. Vegetarian and gluten-free menus are on request, and children under ten eat free.',
    items: ['Meet the grower|The allotment that grows our tomatoes.', 'Recipe|Slow-roast tomatoes with thyme and honey.', 'Kitchen helpers|Join the prep team on Saturday morning.', 'Coming soon|Soup nights return in October.'],
    web: 'greenleafsupper.example', email: 'table@greenleafsupper.example' }, { ph: 'food,stockfood,food' }),
  nl('co-garden', 'k6NlCollage', 'sage', 'fraunces', 'Garden Club Photo Collage Newsletter', ['nature', 'lifestyle'], 'premium', ['garden club', 'gardening newsletter', 'plants', 'sage', 'collage'], {
    brand: 'The Potting Shed', labels: { issue: 'Willow Lane Garden Club · Spring 2027' },
    kicker: 'Seed swap', head: 'Two hundred varieties swapped at Willow Lane',
    body: 'Our spring seed swap filled the village hall from ten until the last packet was gone. Tomatoes went first, as always, but the surprise favourite was a striped bean grown on the same plot since 1960.\n\nThank you to everyone who brought labelled envelopes. The leftover seeds have gone to the school garden.',
    items: ['Plot of the month|A tiny courtyard that grows food all year.', 'Pruning tips|What to cut back now and what to leave.', 'Ask the gardener|Why do my peppers drop their flowers?', 'Plant sale|Seedlings by the gate every Saturday.'],
    web: 'willowlanegardens.example', email: 'shed@willowlanegardens.example' }, { ph: 'plants,flowers,stocknature' }),
  nl('co-photo', 'k6NlCollage', 'noir', 'syne', 'Photo Club Collage Newsletter', ['education', 'travel'], 'premium', ['photography club', 'photo walk', 'collage', 'black', 'creative'], {
    brand: 'Frame by Frame', labels: { issue: 'Coastline Camera Club · Issue 12' },
    kicker: 'Photo walk', head: 'Street photography month starts on the river path',
    body: 'This month we swap tripods for small cameras and phones and walk the river path from the old mill to the bridge. The brief is simple: one roll, or thirty-six frames, and no deleting.\n\nThe best twelve pictures go up in the library foyer in November, with a short note from each photographer.',
    items: ['Exhibition|Our members’ show opens on 3 November.', 'Critique night|Bring five prints for friendly feedback.', 'Kit swap|Lenses, bags and film by the coffee urn.', 'Beginners|A night class on light and shadow.'],
    web: 'framebyframe.example', email: 'club@framebyframe.example' }, { ph: 'city,stocktravel,night' }),
  nl('co-fashion', 'k6NlCollage', 'rose', 'italiana', 'Boutique Lookbook Collage Newsletter', ['fashion', 'ecommerce'], 'premium', ['fashion newsletter', 'boutique', 'lookbook', 'new arrivals', 'pink'], {
    brand: 'Atelier Rosé Letter', labels: { issue: 'New season · Autumn 2027' },
    kicker: 'Lookbook', head: 'Soft tailoring for the first cold mornings',
    body: 'Our autumn edit is built around three pieces: a wool coat in oat, a knit you will wear every day, and wide trousers that work from desk to dinner.\n\nEverything is made in small runs by two workshops we visit every season.',
    items: ['The coat|Oat wool, deep pockets, made to last.', 'Styling evening|Book a 30-minute fitting with Ana.', 'Care guide|How to keep wool soft for years.', 'Repair service|Buttons, hems and patches, free for members.'],
    web: 'atelierrose.example', email: 'hello@atelierrose.example' }, { ph: 'stockfashion,fashion,stockfashion' }),

  /* ---------- premium: cover card ---------- */
  nl('cv-hotel', 'k6NlCover', 'sand', 'gilda', 'Boutique Hotel Guest Cover Newsletter', ['travel', 'business'], 'premium', ['hotel newsletter', 'guest newsletter', 'hospitality', 'beige', 'cover photo'], {
    brand: 'Meridian Notes', labels: { issue: 'For our guests · Winter 2027' },
    kicker: 'Hotel news', head: 'A slower winter in the city',
    body: 'This winter the hotel turns down the pace: later breakfasts, a fire in the library every evening and a new spa menu built around warm stones and long baths.',
    items: ['New cocktail menu|Six drinks inspired by the old city gates.', 'Meet the chef|Lucia Bianchi on her winter menu.', 'Spa evenings|Book a late bath and a light supper.'],
    skills: ['6 Dec|Winter market walk', '20 Dec|Carol supper', '31 Dec|New Year dinner', '14 Feb|Valentine’s tasting'],
    web: 'meridianhotel.example', email: 'stay@meridianhotel.example' }, { ph: 'interior' }),
  nl('cv-estate', 'k6NlCover', 'navy', 'newsr', 'Real Estate Market Cover Newsletter', ['real-estate', 'finance'], 'premium', ['real estate newsletter', 'property market', 'homes', 'navy', 'market report'], {
    brand: 'Keystone Quarterly', labels: { issue: 'Market report · Q3 2027' },
    kicker: 'Market', head: 'Riverton prices rise gently as new homes arrive',
    body: 'Sample data: average prices rose two per cent this quarter while the number of homes for sale grew for the first time in two years. Buyers have more choice, and sellers are pricing more carefully.',
    items: ['Market snapshot|What sold, how fast and for how much.', 'First-time buyers|Five questions to ask at every viewing.', 'Selling in autumn|Light, warmth and a tidy front door.'],
    skills: ['9 Oct|Open house weekend', '23 Oct|Buyer seminar', '6 Nov|Valuation day', '20 Nov|New homes launch'],
    web: 'keystonehomes.example', phone: '+1 555 0168' }, { ph: 'city' }),
  nl('cv-school', 'k6NlCover', 'sun', 'funnel', 'School Term Cover Newsletter', ['education', 'kids'], 'premium', ['school newsletter', 'parents newsletter', 'term news', 'yellow and blue', 'primary school'], {
    brand: 'Pine Ridge Primary', labels: { issue: 'Parents’ newsletter · Autumn term' },
    kicker: 'Headteacher', head: 'A great start to the year, and a new reading garden',
    body: 'Welcome back to all our families, and a special hello to our new reception children. The reading garden is open at lunchtimes, and the library bus visits every Friday.',
    items: ['Science week|Bridges, rockets and a visit from the planetarium.', 'Healthy snacks|Fruit and water only in the classrooms, please.', 'Uniform swap|Free pre-loved uniform at the gate on Fridays.'],
    skills: ['14 Sep|Meet the teacher', '6 Oct|School photos', '23 Oct|Half term begins', '12 Nov|Parents’ evening'],
    web: 'pineridgeprimary.example', email: 'office@pineridgeprimary.example' }, { ph: 'school' }),
  nl('cv-coffee', 'k6NlCover', 'mocha', 'young', 'Coffee Roaster Cover Newsletter', ['food', 'business'], 'premium', ['coffee newsletter', 'roastery', 'subscription', 'brown', 'cafe'], {
    brand: 'Fernway Brew Notes', labels: { issue: 'Subscribers’ letter · November' },
    kicker: 'This month’s roast', head: 'A honey-processed coffee from the hills',
    body: 'November’s subscription coffee is a honey-processed lot from a small farm cooperative. Expect caramel, red apple and a long, sweet finish — lovely as a filter.',
    items: ['Brew guide|Our favourite pour-over recipe, step by step.', 'Farm visit|What we learned at the drying beds.', 'Cupping night|Taste six coffees side by side with us.'],
    skills: ['7 Nov|Cupping night', '14 Nov|Latte art class', '28 Nov|Gift boxes ready', '5 Dec|Late opening'],
    web: 'fernwaycoffee.example', email: 'brew@fernwaycoffee.example' }, { ph: 'coffee' }),
  nl('cv-fitness', 'k6NlCover', 'graphite', 'antonio', 'Fitness Studio Members Cover Newsletter', ['fitness', 'health'], 'premium', ['gym newsletter', 'fitness studio', 'members', 'dark', 'training'], {
    brand: 'Pulse Weekly', labels: { issue: 'Members’ news · January 2027' },
    kicker: 'New programme', head: 'Twelve weeks to your strongest year',
    body: 'Our new strength programme starts on 13 January. Three sessions a week, small groups and a coach who knows your name — whatever level you start from.',
    items: ['Coach spotlight|Meet Dee, who trains our early birds.', 'Recovery room|New mobility classes on Sunday mornings.', 'Nutrition basics|Simple meals that fuel training.'],
    skills: ['13 Jan|Strength programme starts', '20 Jan|Bring a friend week', '3 Feb|Rowing challenge', '24 Feb|Members’ social'],
    web: 'pulsestudio.example', email: 'team@pulsestudio.example' }, { ph: 'fitness' }),

  /* ---------- professional: monthly brief ---------- */
  nl('br-company', 'k6NlBrief', 'corp', 'itight', 'Corporate Monthly Brief Newsletter', ['business'], 'professional', ['company newsletter', 'internal newsletter', 'staff update', 'kpi', 'blue'], {
    brand: 'Brightline Monthly', labels: { issue: 'Staff brief · March 2027', events: 'Upcoming' },
    stats: [{ v: '98%', l: 'On-time deliveries' }, { v: '1,240', l: 'Orders a day (sample)' }, { v: '4.8', l: 'Customer rating' }],
    kicker: 'From the leadership team', head: 'A record quarter, and what comes next',
    body: 'Thank you, everyone. The first quarter closed with our best on-time rate yet, even through the February storms.\n\nNext quarter we open the north depot and move the planning team onto one shared schedule. Expect a short training session from your manager in April.',
    items: ['North depot|Opening in May with 40 new roles.', 'Ideas box|Your best suggestions, and what we did with them.', 'Wellbeing days|Two extra days off across the summer.'],
    icons: ['lucide:truck', 'lucide:lightbulb', 'lucide:heart'],
    skills: ['4 Apr|Quarterly town hall', '12 Apr|Planning tool training', '2 May|North depot opening', '16 May|Summer social'],
    web: 'brightline.example', email: 'comms@brightline.example' }, { ph: 'stockbusiness' }),
  nl('br-saas', 'k6NlBrief', 'graphite', 'grotesk', 'Product Updates Brief Newsletter', ['technology', 'business'], 'professional', ['product newsletter', 'saas', 'changelog', 'release notes', 'dark'], {
    brand: 'Orbitly Product Brief', labels: { issue: 'Release notes · June 2027', events: 'Webinars' },
    stats: [{ v: '12', l: 'Features shipped' }, { v: '40%', l: 'Faster dashboards' }, { v: '0', l: 'Planned downtime' }],
    kicker: 'What’s new', head: 'Answers in plain English, now in every dashboard',
    body: 'Ask a question about your data in everyday words and get a chart back in seconds. It is switched on for every workspace today.\n\nWe also rebuilt the dashboard engine, so large reports load in about half the time.',
    items: ['Ask a question|Type “sales by week” and see the chart.', 'Faster exports|PDF and CSV in one click.', 'Team spaces|Share dashboards with guests safely.'],
    icons: ['lucide:message-circle', 'lucide:zap', 'lucide:users'],
    skills: ['11 Jun|Live demo: asking questions', '18 Jun|Admin office hours', '25 Jun|Exports deep dive', '2 Jul|Roadmap preview'],
    web: 'orbitly.example', email: 'product@orbitly.example' }, { ph: 'stocktech' }),
  nl('br-clinic', 'k6NlBrief', 'ocean', 'atkin', 'Health Clinic Patient Brief Newsletter', ['health'], 'professional', ['clinic newsletter', 'patient newsletter', 'healthcare', 'aqua', 'wellness'], {
    brand: 'Healthy Lakeview', labels: { issue: 'Patient newsletter · Autumn 2027', events: 'Clinics this season' },
    stats: [{ v: '7 days', l: 'Open a week' }, { v: '15 min', l: 'Average wait (sample)' }, { v: '3', l: 'New nurses' }],
    kicker: 'Flu season', head: 'Protect yourself and others this winter',
    body: 'Walk-in flu clinics run every Tuesday from October. No appointment needed for adults over 65 and children aged two to twelve.\n\nThis newsletter is general information only. Please speak to your doctor about your own health.',
    items: ['Flu clinics|Tuesdays, 9 am to 4 pm, no booking.', 'New online booking|Choose your time from your phone.', 'Healthy walks|Free group walks every Saturday morning.'],
    icons: ['lucide:shield-check', 'lucide:smartphone', 'lucide:footprints'],
    skills: ['Tue 7 Oct|Flu clinic opens', 'Sat 11 Oct|Healthy walk', 'Thu 23 Oct|Diabetes talk', 'Tue 4 Nov|Child health day'],
    web: 'healthylakeview.example', phone: '+1 555 0123' }, { ph: 'stockhealth' }),
  nl('br-nonprofit', 'k6NlBrief', 'leaf', 'funnel', 'Charity Impact Brief Newsletter', ['nonprofit'], 'professional', ['charity newsletter', 'impact report', 'donors', 'green', 'nonprofit update'], {
    brand: 'Impact Monthly', labels: { issue: 'Riverton Food Share · July 2027', events: 'Get involved' },
    stats: [{ v: '3,200', l: 'Meals shared (sample)' }, { v: '180', l: 'Volunteers' }, { v: '12', l: 'Partner shops' }],
    kicker: 'Thank you', head: 'More children outdoors than ever this summer',
    body: 'Your gifts paid for summer lunch clubs in four parks this year. Every weekday in August, children ate together, played together and took a bag of fruit home.\n\nThe clubs were run by volunteers, many of them teenagers who came to the clubs themselves when they were young.',
    items: ['Lunch clubs|Four parks, every weekday in August.', 'School packs|Pencils, books and a water bottle for every child.', 'New partner|The corner shop that gives us its bread.'],
    icons: ['lucide:sun', 'lucide:book-open', 'lucide:store'],
    skills: ['2 Aug|Lunch clubs start', '16 Aug|Volunteer barbecue', '30 Aug|School pack day', '13 Sep|Annual meeting'],
    web: 'rivertonfoodshare.example', email: 'hello@rivertonfoodshare.example' }, { ph: 'stocknature' }),
  nl('br-finance', 'k6NlBrief', 'navy', 'schib', 'Financial Advisory Client Brief Newsletter', ['finance', 'business'], 'professional', ['finance newsletter', 'client update', 'investing', 'navy', 'market update'], {
    brand: 'Ledger Monthly', labels: { issue: 'Client letter · October 2027', events: 'Client events' },
    stats: [{ v: '3', l: 'Steps to a steady budget' }, { v: '6 mo', l: 'Emergency fund goal' }, { v: '1', l: 'Annual review' }],
    kicker: 'Planning', head: 'Five ways to steady your cash flow this winter',
    body: 'Winter brings heating bills, holidays and the occasional surprise. A few simple habits make the season calmer: a separate bills account, a small buffer and a monthly check-in.\n\nGeneral information only, not personal financial advice. Speak to your adviser about your situation.',
    items: ['Bills account|Move fixed costs to one place on payday.', 'Buffer first|Aim for a month of essentials, then more.', 'Review day|Book your free annual review online.'],
    icons: ['lucide:wallet', 'lucide:piggy-bank', 'lucide:calendar'],
    skills: ['15 Oct|Budgeting webinar', '29 Oct|Retirement talk', '12 Nov|Review week', '3 Dec|Year-end checklist'],
    web: 'ledgeradvice.example', email: 'clients@ledgeradvice.example' }, { ph: 'stockbusiness' }),

  /* ---------- professional: digest rail ---------- */
  nl('dg-law', 'k6NlDigest', 'midnight', 'newsr', 'Law Firm Client Digest Newsletter', ['business', 'finance'], 'professional', ['law firm newsletter', 'legal update', 'client briefing', 'navy', 'digest'], {
    brand: 'Client Briefing', labels: { issue: 'Summit Advisory LLP · Spring 2027', inside: 'In this issue' },
    kicker: 'Property', head: 'What the new lease rules mean for small landlords',
    body: 'New rules on notice periods and deposits come into force in June. Most small landlords will need to update their tenancy templates, but very few will need to change how they work day to day.\n\nThis briefing is general information, not legal advice.',
    items: ['Employment|Holiday pay for part-time staff, explained.', 'Family|A calmer way to agree arrangements.', 'Business|Three clauses every supplier contract needs.'],
    quote: 'Good advice is mostly about asking the right question early.', author: 'Laura Simmons, Managing Partner',
    web: 'summitadvisory.example', email: 'briefing@summitadvisory.example', phone: '+1 555 0177' }, { ph: 'stockbusiness,workspace,books,city' }),
  nl('dg-hoa', 'k6NlDigest', 'tangerine', 'jakarta', 'Residents Association Digest Newsletter', ['real-estate', 'nonprofit'], 'professional', ['residents newsletter', 'hoa newsletter', 'neighbourhood', 'orange', 'community'], {
    brand: 'Linden Row Residents', labels: { issue: 'Residents’ digest · June 2027', inside: 'This month' },
    kicker: 'Street party', head: 'The street party returns on 14 June',
    body: 'Tables, bunting and a long lunch down the middle of the road. The street will be closed from ten until six, with a bouncy castle at the park end and music by the café.\n\nPlease bring a dish to share and your own chairs.',
    items: ['Bins|Collection moves to Tuesday from July.', 'Garden swap|Cuttings and pots on the green.', 'Parking|Permit renewals open on 1 June.'],
    quote: 'It is the one day a year everyone actually meets.', author: 'Femi Adebayo, Chair',
    web: 'lindenrow.example', email: 'residents@lindenrow.example' }, { ph: 'city,plants,food,interior' }),
  nl('dg-tech', 'k6NlDigest', 'steel', 'micro', 'Developer Meetup Digest Newsletter', ['technology'], 'professional', ['developer newsletter', 'tech meetup', 'engineering', 'steel blue', 'digest'], {
    brand: 'dev.riverton', labels: { issue: 'Community digest · Issue 23', inside: 'This issue' },
    kicker: 'Meetup recap', head: 'Building fast web apps without the fuss',
    body: 'Sixty developers packed the library hall for our June meetup. The headline talk showed how much speed you can win by sending less code and caching what you can.\n\nSlides and recordings are on the community site.',
    items: ['Talk|Smaller bundles, happier users.', 'Workshop|Testing basics for busy teams.', 'Jobs board|Six local roles this month.'],
    quote: 'The fastest code is the code you never ship.', author: 'Mina Cho, Organiser',
    web: 'devriverton.example', email: 'hello@devriverton.example' }, { ph: 'stocktech,workspace,stocktech,tech' }),
  nl('dg-hr', 'k6NlDigest', 'sage', 'manrope', 'HR People Digest Newsletter', ['business', 'health'], 'professional', ['hr newsletter', 'people team', 'employee newsletter', 'sage green', 'wellbeing'], {
    brand: 'People Matters', labels: { issue: 'Northline · Staff digest · May', inside: 'Inside' },
    kicker: 'Wellbeing', head: 'Mental Health Awareness Week: small habits, big difference',
    body: 'This week we are running short sessions on sleep, movement and switching off after work. Every session is twenty minutes and recorded for anyone who cannot join live.\n\nOur confidential support line is open around the clock.',
    items: ['New starters|Please welcome nine new colleagues.', 'Learning|Free courses on the learning portal.', 'Benefits|The cycle scheme opens again in June.'],
    quote: 'Taking a break is part of doing good work.', author: 'Ayesha Khan, People Director',
    web: 'northline.example', email: 'people@northline.example' }, { ph: 'workspace,stockbusiness,plants,stockhealth' }),
  nl('dg-church', 'k6NlDigest', 'plum', 'marcellus', 'Community Centre Digest Newsletter', ['nonprofit', 'religion'], 'professional', ['community centre', 'church digest', 'weekly news', 'plum', 'notices'], {
    brand: 'The Gathering Place', labels: { issue: 'Weekly digest · Week 38', inside: 'This week' },
    kicker: 'Welcome', head: 'Warm space opens every weekday afternoon',
    body: 'From October the hall is open as a warm space every weekday from one until five. Tea, toast, newspapers and good company — everyone is welcome and there is nothing to pay.\n\nVolunteers are always appreciated.',
    items: ['Choir|New singers welcome on Thursdays.', 'Toddler group|Mondays and Wednesdays, ten until twelve.', 'Repair café|Bring broken things on the last Saturday.'],
    quote: 'Nobody should have to spend the winter alone.', author: 'Grace Mensah, Centre Manager',
    web: 'gatheringplace.example', phone: '+1 555 0131' }, { ph: 'interior,coffee,books,plants' }),

  /* ---------- professional: team update ---------- */
  nl('up-project', 'k6NlUpdate', 'white', 'inter', 'Project Team Update Newsletter', ['business', 'technology'], 'professional', ['project update', 'team newsletter', 'status report', 'milestones', 'timeline'], {
    brand: 'Project Lighthouse', labels: { issue: 'Week 14 update', person: 'Ama Owusu', prole: 'Lead engineer, payments', hl: 'This week', spot: 'Team spotlight', tl: 'Milestones', done: '3' },
    head: 'Team update: beta is live', body: 'Our beta went live to 200 customers on Tuesday. Feedback so far is kind and specific, and we already shipped two fixes.',
    items: ['Beta launched|200 customers invited, 81 active on day one.', 'Payments rebuilt|Checkout now takes three steps instead of six.', 'Docs refreshed|New guides for admins and new users.', 'Hiring|Two designers joining in May.'],
    quote: 'Shipping small and often keeps everyone honest — including me.', skills: ['Jan|Discovery', 'Feb|Design', 'Mar|Build', 'Apr|Beta', 'Jun|Launch'],
    stats: [{ v: '81', l: 'Active beta users' }, { v: '2', l: 'Fixes shipped' }, { v: '9 days', l: 'To launch review' }], web: 'lighthouse.example' }, { ph: 'none' }),
  nl('up-school', 'k6NlUpdate', 'sky', 'funnel', 'School Department Update Newsletter', ['education'], 'professional', ['department newsletter', 'school update', 'teachers', 'blue', 'term plan'], {
    brand: 'Biology Department', labels: { issue: 'Lakeview High · Term 1', person: 'Mr Leon Carter', prole: 'New head of science', hl: 'Highlights', spot: 'Meet', tl: 'This term', done: '2' },
    head: 'Welcome back, biologists', body: 'A new greenhouse, a pond survey and a trip to the coast — this term is full of fieldwork.',
    items: ['Greenhouse built|Year 9 will grow seedlings for the school garden.', 'Pond survey|Count frogs, snails and dragonflies in October.', 'Lab safety|New goggles and gloves in every room.', 'Revision club|Thursdays after school in Lab 3.'],
    quote: 'Science starts when you go outside and look closely.', skills: ['Sep|Greenhouse', 'Oct|Pond survey', 'Nov|Coast trip', 'Dec|Mock exams', 'Jan|Results'],
    stats: [{ v: '6', l: 'Field trips' }, { v: '3', l: 'New teachers' }, { v: '120', l: 'Seedlings planted' }], web: 'lakeviewhigh.example' }, { ph: 'none' }),
  nl('up-sales', 'k6NlUpdate', 'teal', 'sora', 'Sales Team Update Newsletter', ['business', 'marketing'], 'professional', ['sales newsletter', 'team update', 'targets', 'teal', 'quarterly'], {
    brand: 'Sales Pulse', labels: { issue: 'Q2 · Week 6', person: 'Priya Shah', prole: 'Account manager, north region', hl: 'Wins this week', spot: 'Rep of the month', tl: 'Quarter plan', done: '2' },
    head: 'Halfway there, and ahead of plan', body: 'Six weeks in, the team is at 54 per cent of the quarterly target (sample data). Here is what is working.',
    items: ['Two new partners|Both signed after a single demo day.', 'Shorter proposals|One page beats ten, every time.', 'Follow-up rule|Every call gets a note within an hour.', 'Pipeline review|Fridays at ten, 30 minutes, cameras on.'],
    quote: 'Listen first. The customer usually tells you how to win.', skills: ['Apr|Kick-off', 'May|Partner push', 'Jun|Demo days', 'Jul|Review', 'Aug|Close'],
    stats: [{ v: '54%', l: 'Of target (sample)' }, { v: '18', l: 'Demos booked' }, { v: '4.9', l: 'Client rating' }], web: 'salespulse.example' }, { ph: 'none' }),
  nl('up-volunteer', 'k6NlUpdate', 'butter', 'young', 'Volunteer Team Update Newsletter', ['nonprofit'], 'professional', ['volunteer newsletter', 'team update', 'charity', 'yellow', 'thank you'], {
    brand: 'Park Friends', labels: { issue: 'Volunteer update · Spring', person: 'June Ashworth', prole: 'Volunteer of the season', hl: 'What we did', spot: 'Thank you', tl: 'Season plan', done: '2' },
    head: 'Spring in the park: what you made happen', body: 'Thirty-two volunteers gave 410 hours this spring. The pond is clearer, the paths are safer and the meadow is starting to bloom.',
    items: ['Pond cleared|Three tonnes of silt lifted by hand and bucket.', 'Paths mended|New edging along the river walk.', 'Meadow sown|Wildflowers on the old football pitch.', 'Bird boxes|Twenty boxes built by the school club.'],
    quote: 'I came for one Saturday. That was four years ago.', skills: ['Mar|Pond', 'Apr|Paths', 'May|Meadow', 'Jun|Picnic', 'Sep|Planting'],
    stats: [{ v: '410', l: 'Hours given' }, { v: '32', l: 'Volunteers' }, { v: '20', l: 'Bird boxes' }], web: 'parkfriends.example' }, { ph: 'none' }),
  nl('up-it', 'k6NlUpdate', 'graphite', 'micro', 'IT Service Update Newsletter', ['technology', 'business'], 'professional', ['it newsletter', 'service update', 'security', 'dark', 'systems'], {
    brand: 'Service Desk', labels: { issue: 'IT update · November', person: 'Owen Lake', prole: 'Security lead', hl: 'Done this month', spot: 'Ask the expert', tl: 'Upgrade plan', done: '3' },
    head: 'Faster laptops and safer sign-in', body: 'This month we finished the laptop refresh for the finance team and switched everyone to app-based sign-in.',
    items: ['Laptop refresh|Finance team done, sales next.', 'Sign-in app|Approve sign-ins with one tap.', 'Wi-Fi upgrade|Second floor now covered end to end.', 'Phishing test|92 per cent spotted the fake email.'],
    quote: 'If an email makes you hurry, slow down and check it.', skills: ['Sep|Audit', 'Oct|Sign-in', 'Nov|Laptops', 'Jan|Wi-Fi', 'Mar|Backups'],
    stats: [{ v: '92%', l: 'Spotted the test' }, { v: '64', l: 'Laptops replaced' }, { v: '2 h', l: 'Avg. fix time' }], web: 'servicedesk.example' }, { ph: 'none' }),

  /* ---------- modern: bento ---------- */
  nl('bn-startup', 'k6NlBento', 'lilac', 'syne', 'Startup Investor Bento Newsletter', ['business', 'technology'], 'modern', ['startup newsletter', 'investor update', 'bento grid', 'lilac', 'monthly update'], {
    brand: 'Lumora Monthly', labels: { issue: 'Investor update · August 2027', events: 'Coming up' },
    kicker: 'Highlights', head: 'Our best month yet: 640 homes powered',
    body: 'Sample data: we connected 640 homes to shared solar this month, signed our first housing association and hired a head of operations.',
    stats: [{ v: '640', l: 'Homes powered (sample)' }], quote: 'The demand is real. Now we scale carefully.', author: 'Sienna Albright, CEO',
    items: ['New partner|Our first housing association signed.', 'Team|Head of operations joins from the grid.'],
    skills: ['3 Sep|Board meeting', '17 Sep|Site launch', '1 Oct|Hiring day', '15 Oct|Investor call'] }, { ph: 'stocknature', anim: true }),
  nl('bn-cafe', 'k6NlBento', 'peach', 'funnel', 'Café Bento Newsletter', ['food', 'business'], 'modern', ['cafe newsletter', 'coffee shop', 'bento', 'peach', 'menu news'], {
    brand: 'Corner Café News', labels: { issue: 'September 2027', events: 'This month' },
    kicker: 'New menu', head: 'Autumn toast, pumpkin soup and the return of chai',
    body: 'Our autumn menu lands on Monday with three new toasts, a velvety pumpkin soup and the chai everyone asked about all summer.',
    stats: [{ v: '7 am', l: 'New opening time' }], quote: 'Best chai in town, and I have tried them all.', author: 'A regular, every Tuesday',
    items: ['Loyalty card|Tenth drink on us, always.', 'Study corner|Quiet tables and plugs from two till five.'],
    skills: ['Mon|Autumn menu', 'Thu|Live acoustic', 'Sat|Kids bake', 'Sun|Brunch'] }, { ph: 'coffee' }),
  nl('bn-beauty', 'k6NlBento', 'bubble', 'brico', 'Beauty Brand Bento Newsletter', ['beauty', 'ecommerce'], 'modern', ['beauty newsletter', 'skincare', 'bento', 'pink', 'brand news'], {
    brand: 'The Glow Edit', labels: { issue: 'Members’ edit · October', events: 'Dates' },
    kicker: 'Skincare', head: 'Your skin in cooler weather',
    body: 'As the air turns cold, swap foaming cleansers for a gentle balm and add a richer cream at night. Our edit picks five simple swaps.',
    stats: [{ v: '5', l: 'Easy swaps' }], quote: 'Less, but better — that is my whole routine.', author: 'Noor, our formulator',
    items: ['Refill days|Bring your jars and save on every refill.', 'Behind the formula|Why we left out fragrance.'],
    skills: ['8 Oct|Refill day', '15 Oct|Skin clinic', '22 Oct|Gift sets', '29 Oct|Members’ sale'] }, { ph: 'beauty' }),
  nl('bn-tech', 'k6NlBento', 'acid', 'grotesk', 'Tech Community Bento Newsletter', ['technology'], 'modern', ['tech newsletter', 'community', 'bento', 'black and lime', 'digital'], {
    brand: 'Build Weekend', labels: { issue: 'Issue 07 · Riverton', events: 'Next up' },
    kicker: 'Recap', head: '48 hours, 31 teams, one great weekend',
    body: 'Thank you to everyone who built, mentored and made coffee. Here are the winners, the funniest demo and the dates for next time.',
    stats: [{ v: '31', l: 'Teams' }], quote: 'We met on Friday and shipped on Sunday.', author: 'Team Night Owls',
    items: ['Winners|A tool library app for neighbours.', 'Mentors|Twenty-two volunteers on call.'],
    skills: ['Apr 17|Build weekend', 'May 3|Demo night', 'Jun 9|Workshop', 'Jul 1|Summer jam'] }, { ph: 'stocktech', anim: true }),
  nl('bn-wellness', 'k6NlBento', 'mint', 'rounded', 'Wellness Studio Bento Newsletter', ['health', 'fitness'], 'modern', ['wellness newsletter', 'yoga studio', 'bento', 'mint', 'calm'], {
    brand: 'Stillwater Notes', labels: { issue: 'Monthly · March 2027', events: 'Timetable' },
    kicker: 'New classes', head: 'Slow flow, breathwork and a Sunday sound bath',
    body: 'Three new classes join the timetable in March, each designed to help you slow down after a long winter.',
    stats: [{ v: '12', l: 'Classes a week' }], quote: 'I leave lighter every single time.', author: 'Maya, member since 2024',
    items: ['Intro offer|Two weeks unlimited for new members.', 'Teacher training|Applications open in April.'],
    skills: ['Mon|Slow flow', 'Wed|Breathwork', 'Fri|Yin', 'Sun|Sound bath'] }, { ph: 'stockhealth' }),

  /* ---------- modern: bold ---------- */
  nl('bd-music', 'k6NlBold', 'tangerine', 'league', 'Music Venue Bold Newsletter', ['music'], 'modern', ['music newsletter', 'gig listings', 'venue', 'orange', 'condensed type'], {
    brand: 'The Loft Live', labels: { issue: 'Listings · November 2027', date: 'Riverton', ticker: 'Live · Local · Loud · Late' },
    kicker: 'This month', head: 'Twelve nights of new bands',
    body: 'From jazz trios to two-piece punk, November is our busiest month ever. Doors at seven, first band at eight, and every Tuesday is pay-what-you-can.\n\nMembers get early entry and one free drink on their birthday.',
    stats: [{ v: '12', l: 'Nights of live music' }],
    items: ['Tuesday jazz|Pay what you can, every week.', 'Open mic|Sign up from six on Thursdays.', 'Record fair|Crates in the bar on the last Sunday.'] }, { ph: 'music' }),
  nl('bd-sport', 'k6NlBold', 'cobalt', 'bigsh', 'Sports Club Bold Newsletter', ['fitness'], 'modern', ['sports newsletter', 'club newsletter', 'match report', 'cobalt', 'bold type'], {
    brand: 'Rovers Weekly', labels: { issue: 'Northgate Rovers FC · Week 9', date: 'Season 2027', ticker: 'Train · Play · Win · Repeat' },
    kicker: 'Match report', head: 'Rovers win the derby in the rain',
    body: 'A late header from Zara Ahmed sealed a 2–1 win on Saturday, in front of the biggest home crowd of the season.\n\nTraining moves to the indoor hall from next week while the pitch rests.',
    stats: [{ v: '2–1', l: 'Derby result' }],
    items: ['Juniors|Under-10s unbeaten in six.', 'Kit sale|Last season’s shirts half price.', 'Volunteers|Help on the gate at home games.'] }, { ph: 'sports' }),
  nl('bd-zine', 'k6NlBold', 'butter', 'archivo', 'Creative Studio Bold Newsletter', ['marketing', 'bold'], 'modern', ['creative newsletter', 'design studio', 'brutalist', 'yellow', 'agency news'], {
    brand: 'Formhaus Dispatch', labels: { issue: 'Studio dispatch · No. 4', date: 'Spring 2027', ticker: 'Design · Print · Type · Motion' },
    kicker: 'Studio news', head: 'We moved, we printed, we hired',
    body: 'New studio, new risograph printer and two new designers. Come and see the space at our open evening — there will be posters to take home.\n\nWe also launched a type foundry side project. More soon.',
    stats: [{ v: '3', l: 'New faces in the studio' }],
    items: ['Open evening|Posters, drinks and a print demo.', 'Riso club|Learn to print in two colours.', 'Internships|Summer places open now.'] }, { ph: 'workspace' }),
  nl('bd-market', 'k6NlBold', 'scarlet', 'antonio', 'Street Market Bold Newsletter', ['food', 'business'], 'modern', ['market newsletter', 'street food', 'traders', 'red', 'bold'], {
    brand: 'Market Street', labels: { issue: 'Traders’ news · Week 22', date: 'Bayport', ticker: 'Eat · Shop · Meet · Repeat' },
    kicker: 'Saturday', head: 'Night market returns for summer',
    body: 'From June the market stays open until ten on Saturdays, with lights, music and twenty food stalls.\n\nNew traders can apply until the end of May.',
    stats: [{ v: '20', l: 'Food stalls' }],
    items: ['New traders|Apply by 31 May.', 'Reusable cups|Bring one, save a little.', 'Parking|Free after six on Saturdays.'] }, { ph: 'food' }),
  nl('bd-run', 'k6NlBold', 'acid', 'bigsh', 'Running Club Bold Newsletter', ['fitness', 'health'], 'modern', ['running club', 'run newsletter', 'race news', 'lime and black', 'sport'], {
    brand: 'Stride', labels: { issue: 'Lakeview Run Club · Issue 15', date: 'Summer 2027', ticker: 'Run · Rest · Repeat · Together' },
    kicker: 'Couch to 5K', head: 'Forty new runners, one finish line',
    body: 'Our beginners’ course finished with forty new runners crossing the line together in the park. Next course starts in September.',
    stats: [{ v: '40', l: 'New runners' }],
    items: ['Races|Club places for the autumn 10K.', 'Kit|Shoes first; the rest can wait.', 'Social|Pizza after the Sunday run.'] }, { ph: 'fitness' }),

  /* ---------- modern: glow ---------- */
  nl('gl-product', 'k6NlGlow', 'electric', 'unbound', 'Glow Product Launch Email Newsletter', ['technology', 'marketing'], 'modern', ['email newsletter', 'product launch', 'gradient', 'purple', 'glass'], {
    brand: 'Orbitly', labels: { issue: 'Launch week · June 2027' }, kicker: 'Introducing', head: 'Ask your data anything',
    body: 'Type a question in plain words and get a chart, a summary and the numbers behind it. Available in every workspace from today.',
    items: ['Ask in plain words|No formulas, no filters to learn.', 'Share in one click|Send a live chart to your team.', 'Private by default|Your data stays in your workspace.'],
    cta: 'Try it today', web: 'orbitly.example', email: 'hello@orbitly.example' }, { ph: 'stocktech', anim: true }),
  nl('gl-event', 'k6NlGlow', 'berry', 'syne', 'Glow Event Recap Email Newsletter', ['celebration', 'music'], 'modern', ['event newsletter', 'festival recap', 'gradient', 'plum', 'email'], {
    brand: 'Riverlight Festival', labels: { issue: 'Recap · Summer 2027' }, kicker: 'Thank you', head: 'Three days, ten thousand smiles',
    body: 'Thank you to every visitor, volunteer and performer who made this year’s festival the warmest yet. Photos, a highlights film and next year’s dates are inside.',
    items: ['Photo gallery|Find yourself in the crowd shots.', 'Volunteer thanks|Two hundred people in yellow shirts.', 'Save the date|Early tickets open in March.'],
    cta: 'See the photos', web: 'riverlight.example' }, { ph: 'festival', anim: true }),
  nl('gl-course', 'k6NlGlow', 'midnight', 'sora', 'Glow Online Course Email Newsletter', ['education', 'technology'], 'modern', ['course newsletter', 'online learning', 'email', 'navy', 'gradient'], {
    brand: 'Northline Learning', labels: { issue: 'Learner update · Week 3' }, kicker: 'Keep going', head: 'You are one third of the way there',
    body: 'This week you will build your first dashboard. It takes about ninety minutes, and you can pause any time — your progress is saved.',
    items: ['This week|Dashboards and charts.', 'Live help|Office hours on Thursday at six.', 'Community|Share your chart in the forum.'],
    cta: 'Continue learning', web: 'northline.example' }, { ph: 'stockeducation' }),
  nl('gl-budget', 'k6NlGlow', 'teal', 'brico', 'Glow Budget App Email Newsletter', ['finance', 'technology'], 'modern', ['app newsletter', 'budget app', 'fintech', 'teal', 'email'], {
    brand: 'Pennywise', labels: { issue: 'Monthly tips · May' }, kicker: 'Money tips', head: 'Small habits that add up',
    body: 'Round-ups, a weekly check-in and one no-spend day a month. Three small habits our users love. General tips only, not financial advice.',
    items: ['Round-ups|Spare change into your savings pot.', 'Weekly check-in|Five minutes every Sunday.', 'No-spend day|Pick one day a month to pause.'],
    cta: 'Open the app', web: 'pennywise.example' }, { ph: 'stockbusiness' }),
  nl('gl-studio', 'k6NlGlow', 'acid', 'bigsh', 'Glow Creative Studio Email Newsletter', ['marketing', 'bold'], 'modern', ['studio newsletter', 'creative agency', 'email', 'black and lime', 'neon'], {
    brand: 'Shipyard Labs', labels: { issue: 'Studio drop · No. 11' }, kicker: 'New work', head: 'Three launches in one month',
    body: 'We helped a bakery, a bike shop and a music school launch new websites this month. Here is what we made and what we learned.',
    items: ['The bakery|Order-ahead in three taps.', 'The bike shop|Repairs booked online.', 'The music school|Lessons, timetables and a blog.'],
    cta: 'See the work', web: 'shipyardlabs.example' }, { ph: 'workspace' }),
];
