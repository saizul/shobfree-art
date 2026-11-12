/** W4-F print templates: flyers, posters, worksheets, notices, planners (English). All names and details fictional. */
import type { Entry } from '../catalog.ts';
import { mk } from './w4f-def.ts';

const fl = mk('flyer'), po = mk('poster'), ws = mk('worksheet'), no = mk('notice'), pl = mk('planner');
const t = (topic: string, ...x: string[]) => [`topic:${topic}`, ...x];

export const W4F_FLYERS: Entry[] = [
  fl('fl4f-school-fair', 'f4FlyerEvent', 'sky', 'fredoka-nunito', 'School summer fair flyer', t('education', 'school fair', 'summer fair', 'pta', 'topic:kids', 'fundraiser'), {
    kicker: 'Maple Grove PTA presents', head: 'Summer Fair', sub: 'Games, cake stall, tombola and a teachers’ tug-of-war. Every penny goes to the new playground.', labels: { day: '21', month: 'June', week: 'Saturday', art: 'abc' },
    items: ['12:00|Gates open and bouncy castle', '12:30|Cake stall and tombola', '1:30|Year 6 choir performance', '2:15|Teachers’ tug-of-war', '3:00|Raffle draw', '3:30|Close'], place: 'Maple Grove Primary field', web: 'maplegrovepta.example', phone: '+1 555 0102',
  }),
  fl('fl4f-open-evening', 'f4FlyerEvent', 'ivory', 'playfair-lato', 'School open evening flyer', t('education', 'open evening', 'admissions', 'secondary school', 'parents'), {
    kicker: 'Hillcrest Academy', head: 'Open Evening', sub: 'Meet our teachers, explore the campus and see student work from every subject.', labels: { day: '09', month: 'Oct', week: 'Thursday', art: 'cap' },
    items: ['5:30 PM|Welcome in the Great Hall', '6:00 PM|Subject fair and tours', '6:45 PM|Head teacher talk', '7:15 PM|Questions and admissions desk'], place: '1 Hill Road, Riverton', web: 'hillcrest.example', phone: '+1 555 0110',
  }, 'a4'),
  fl('fl4f-church-fete', 'f4FlyerEvent', 'blush', 'playfair-lato', 'Church autumn fete flyer', t('religion', 'church fete', 'parish', 'community fair', 'christian community'), {
    kicker: 'St. Anne’s Church', head: 'Autumn Fete', sub: 'Homemade jams, book stall, children’s games and afternoon tea in the garden.', labels: { day: '04', month: 'Oct', week: 'Saturday', art: 'church' },
    items: ['11:00|Fete opens', '12:00|Ploughman’s lunch', '1:30|Dog show', '2:30|Choir in the garden', '3:30|Raffle'], place: 'St. Anne’s Church, Elm Road', web: 'stannes.example',
  }),
  fl('fl4f-eid-bazaar', 'f4FlyerEvent', 'emerald', 'playfair-lato', 'Community Eid bazaar flyer', t('religion', 'eid bazaar', 'community market', 'muslim community', 'topic:celebration'), {
    kicker: 'Riverton Central Mosque', head: 'Eid Bazaar', sub: 'Food stalls, henna, gifts, kids’ crafts and a warm welcome to every neighbour.', labels: { day: '22', month: 'Mar', week: 'Sunday', art: 'mosque' },
    items: ['10:00|Stalls open', '11:00|Kids’ crafts corner', '1:00|Community lunch', '3:00|Nasheed group', '5:00|Close'], place: 'Riverton Central Mosque hall', web: 'rivertonmosque.example',
  }),
  fl('fl4f-music-workshop', 'f4FlyerEvent', 'dusk', 'poppins-dmsans', 'Youth music workshop flyer', t('music', 'workshop', 'youth', 'songwriting', 'topic:education'), {
    kicker: 'Free for ages 13–18', head: 'Songwriting Day', sub: 'Write, record and perform your own song with working musicians.', labels: { day: '15', month: 'Feb', week: 'Saturday', art: 'notes' },
    items: ['10:00|Warm-up jam', '11:00|Lyrics and melody', '1:00|Lunch', '2:00|Studio recording', '4:00|Showcase'], place: 'Eastside Youth Centre', web: 'eastsideyouth.example',
  }),
  fl('fl4f-health-camp', 'f4FlyerServices', 'ocean', 'jakarta-jakarta', 'Free health check camp flyer', t('health', 'health camp', 'free check-up', 'community health', 'clinic'), {
    kicker: 'Community health day', head: 'Free health checks for all', sub: 'Quick checks by qualified nurses and doctors. No appointment needed.',
    items: ['Blood pressure|Results in two minutes', 'Blood sugar|Simple finger-prick test', 'Eye screening|Vision and eye pressure', 'BMI & weight|With healthy-living tips', 'Dental check|Children and adults', 'Advice desk|Ask a pharmacist'],
    icons: ['lucide:heart-pulse', 'lucide:droplet', 'lucide:eye', 'lucide:scale', 'tabler:dental', 'lucide:messages-square'], labels: { seal: 'Free', seal2: 'for everyone', hoursTitle: 'When' }, note: 'Sunday 16 March, 9 AM – 3 PM', body: 'Screening only, not a diagnosis. Please follow up with your own doctor.', place: 'Riverton Community Hall', phone: '+1 555 0144', web: 'riverhealth.example',
  }, 'a4'),
  fl('fl4f-pharmacy', 'f4FlyerServices', 'mint', 'jakarta-jakarta', 'Pharmacy services flyer', t('health', 'pharmacy', 'chemist', 'services', 'prescriptions'), {
    kicker: 'Corner Street Pharmacy', head: 'Your local health stop', sub: 'Friendly advice and everyday health services, right on your street.',
    items: ['Prescriptions|Ready in 20 minutes', 'Repeat reminders|By text or email', 'Flu jabs|Seasonal clinic', 'Travel health|Advice before you fly', 'Home delivery|Free within 3 miles', 'Private room|Talk in confidence'],
    icons: ['lucide:pill', 'lucide:bell', 'lucide:syringe', 'lucide:plane', 'lucide:truck', 'lucide:door-closed'], labels: { seal: 'Open', seal2: '7 days a week', hoursTitle: 'Opening hours' }, note: 'Mon–Fri 8 AM – 8 PM · Sat 9–5 · Sun 10–2', place: '14 Corner Street, Millbrook', phone: '+1 555 0142', web: 'cornerstreet.example',
  }),
  fl('fl4f-dental', 'f4FlyerServices', 'sky', 'poppins-dmsans', 'Dental clinic services flyer', t('health', 'dentist', 'dental clinic', 'family dentist', 'smile'), {
    kicker: 'Brightside Dental', head: 'Gentle dental care for every age', sub: 'New patients welcome. Evening and Saturday appointments.',
    items: ['Check-ups|Every six months', 'Hygienist|Cleaning and advice', 'Kids’ dentistry|Calm and friendly', 'Whitening|Ask about options', 'Emergency slots|Same-day where possible', 'Nervous patients|Take it at your pace'],
    icons: ['tabler:dental', 'lucide:sparkles', 'lucide:baby', 'lucide:sun', 'lucide:siren', 'lucide:heart'], labels: { seal: 'New', seal2: 'patients welcome', hoursTitle: 'Opening hours' }, note: 'Mon–Fri 8 AM – 7 PM · Sat 9 AM – 1 PM', place: '7 Bridge Street, Riverton', phone: '+1 555 0136', web: 'brightsidedental.example',
  }),
  fl('fl4f-youth-centre', 'f4FlyerServices', 'royal', 'jakarta-jakarta', 'Youth centre programmes flyer', t('nonprofit', 'youth centre', 'after school', 'programmes', 'topic:kids'), {
    kicker: 'Eastside Youth Centre', head: 'Something for everyone, every evening', sub: 'Free programmes for 11–18 year olds, run by trained youth workers.',
    items: ['Homework help|Mon & Wed', 'Music studio|Tue & Thu', 'Sports hall|Every evening', 'Cooking club|Fridays', 'Mentoring|One-to-one', 'Careers advice|Drop in'],
    icons: ['lucide:book-open', 'lucide:headphones', 'lucide:volleyball', 'lucide:chef-hat', 'lucide:handshake', 'lucide:briefcase'], labels: { seal: 'Free', seal2: 'ages 11–18', hoursTitle: 'Open' }, note: 'Monday to Friday, 4 PM – 9 PM', place: '30 Canal Street, Riverton', phone: '+1 555 0108', web: 'eastsideyouth.example',
  }, 'a4'),
  fl('fl4f-recycling-centre', 'f4FlyerServices', 'forest', 'jakarta-jakarta', 'Recycling drop-off flyer', t('nature', 'recycling centre', 'waste', 'sustainability', 'drop-off'), {
    kicker: 'Riverton Recycling Point', head: 'What you can drop off', sub: 'Sorted items help us recycle more and send less to landfill.',
    items: ['Paper & card|Flattened, dry', 'Glass|Bottles and jars', 'Metals|Cans, tins, foil', 'Electricals|Small appliances', 'Textiles|Clean clothes, shoes', 'Batteries|Household sizes'],
    icons: ['lucide:newspaper', 'lucide:wine', 'lucide:cylinder', 'lucide:plug', 'lucide:shirt', 'lucide:battery'], labels: { seal: 'Free', seal2: 'for residents', hoursTitle: 'Open', pattern: 'leaf' }, note: 'Tue–Sun 8 AM – 5 PM', place: 'Mill Lane Depot', web: 'rivertonrecycles.example',
  }),
  fl('fl4f-charity-run', 'f4FlyerRun', 'coral', 'montserrat-opensans', 'Charity fun run flyer', t('nonprofit', 'fun run', 'charity run', '5k', 'topic:fitness', 'fundraiser'), {
    kicker: 'Sunday 13 April · Riverside Park', head: 'Run for Bright Futures', sub: 'Walk, jog or run the riverside loop and help young people find their path.', labels: { dist1: '5K', dist2: '10K', pct: '58', raised: '$17,400', goal: 'raised of our $30,000 goal' },
    items: ['Medal and T-shirt for finishers', 'Family and buggy friendly', 'Chip timing and photos'], cta: 'Register $15', place: 'Riverside Park bandstand', web: 'brightfutures.example', phone: '+1 555 0150',
  }, 'a4'),
  fl('fl4f-colour-walk', 'f4FlyerRun', 'candy', 'fredoka-nunito', 'Colour fun walk flyer', t('nonprofit', 'colour run', 'fun walk', 'family event', 'topic:kids'), {
    kicker: 'Saturday 10 May · Elm Park', head: 'Colour Splash Walk', sub: 'Three kilometres of colour stations, music and smiles for the children’s ward.', labels: { dist1: '3K', pct: '41', raised: '$6,150', goal: 'raised of $15,000' },
    items: ['White T-shirt and glasses included', 'Kids under 5 walk free', 'Bubble and foam zones'], cta: 'Sign up', place: 'Elm Park main gate', web: 'colourwalk.example',
  }),
  fl('fl4f-cycle-a-thon', 'f4FlyerRun', 'lime', 'grotesk-plex', 'Charity cycle ride flyer', t('fitness', 'cycling', 'sportive', 'charity ride', 'topic:nonprofit'), {
    kicker: 'Sunday 1 June · Harbour Square', head: 'Coast to Coast Ride', sub: 'Two scenic routes along the coast road in aid of Clean Coast Crew.', labels: { dist1: '40K', dist2: '100K', pct: '35', raised: '$8,900', goal: 'raised of $25,000' },
    items: ['Feed stations every 20 km', 'Mechanic support on route', 'Finish-line barbecue'], cta: 'Enter now', place: 'Harbour Square', web: 'spokesco.example',
  }, 'a4'),
  fl('fl4f-kids-art', 'f4FlyerKids', 'candy', 'fredoka-nunito', 'Kids art class flyer', t('kids', 'art class', 'painting', 'creative kids', 'topic:education'), {
    kicker: 'Saturday mornings', head: 'Little Artists Club', sub: 'Painting, clay, collage and a mini exhibition at the end of term.', labels: { ages: '5–10', art: 'abc' },
    items: ['All materials included', 'Aprons provided', 'Small groups of eight', 'End-of-term show'], icons: ['lucide:palette', 'lucide:shirt', 'lucide:users', 'lucide:image'],
    stats: [{ v: '$12', l: 'Drop-in class' }, { v: '$95', l: 'Ten-week term' }], place: 'Paintpot Studio, 3 Mill Lane', phone: '+1 555 0125', web: 'paintpot.example',
  }),
  fl('fl4f-kids-coding', 'f4FlyerKids', 'sky', 'fredoka-nunito', 'Kids coding club flyer', t('kids', 'coding club', 'stem', 'robots', 'topic:education', 'topic:technology'), {
    kicker: 'After school', head: 'Code & Robots Club', sub: 'Build games, program robots and solve puzzles with friendly mentors.', labels: { ages: '8–12', art: 'icon:lucide:bot', art2: 'icon:lucide:laptop' },
    items: ['Laptops provided', 'Scratch and Python', 'Robot challenges', 'Showcase night'], icons: ['lucide:laptop', 'lucide:code', 'lucide:bot', 'lucide:trophy'],
    stats: [{ v: '$10', l: 'Per session' }, { v: '$80', l: 'Half term' }, { v: 'Free', l: 'Taster session' }], place: 'Oakfield Library, Room 2', web: 'codeyardkids.example',
  }),
  fl('fl4f-kids-dance', 'f4FlyerKids', 'lavender', 'fredoka-nunito', 'Kids dance class flyer', t('kids', 'dance class', 'ballet', 'street dance', 'topic:fitness'), {
    kicker: 'New term starts 6 January', head: 'Dance with us!', sub: 'Ballet, street and musical theatre classes for every little mover.', labels: { ages: '3–11', art: 'notes', art2: 'icon:lucide:star' },
    items: ['Ballet basics', 'Street dance', 'Musical theatre', 'Summer show'], icons: ['lucide:sparkles', 'tabler:music', 'lucide:drama', 'lucide:star'],
    stats: [{ v: '$8', l: 'Single class' }, { v: '$70', l: 'Termly pass' }], place: 'Riverton Dance Studio', phone: '+1 555 0161', web: 'rivertondance.example',
  }, 'a4'),
  fl('fl4f-toddler-music', 'f4FlyerKids', 'sunshine', 'baloo-fredoka', 'Toddler music class flyer', t('kids', 'toddler music', 'baby class', 'sing along', 'topic:music'), {
    kicker: 'Wednesdays 10 AM', head: 'Tiny Tunes', sub: 'Songs, shakers and bubbles for babies and toddlers with their grown-ups.', labels: { ages: '0–4', art: 'notes', art2: 'rainbow' },
    items: ['Instruments to share', 'Bubbles and parachute', 'Tea for grown-ups', 'Siblings welcome'], icons: ['lucide:drum', 'lucide:sparkles', 'lucide:coffee', 'lucide:baby'],
    stats: [{ v: '$6', l: 'Per family' }, { v: '$50', l: '10-class card' }], place: 'Oakfield Community Centre', web: 'tinytunes.example',
  }),
  fl('fl4f-summer-camp', 'f4FlyerKids', 'mint', 'fredoka-nunito', 'Summer day camp flyer', t('kids', 'summer camp', 'holiday club', 'outdoor', 'activities'), {
    kicker: '7 July – 15 August', head: 'Sunny Days Camp', sub: 'Six weeks of sport, crafts, nature and friendship in Riverside Park.', labels: { ages: '5–12', art: 'icon:lucide:tent', art2: 'icon:lucide:sun' },
    items: ['Football and games', 'Arts and crafts', 'Nature trails', 'Friday talent show', 'Healthy lunches', 'Qualified staff'], icons: ['lucide:volleyball', 'lucide:palette', 'lucide:trees', 'lucide:mic-vocal', 'lucide:apple', 'lucide:shield-check'],
    stats: [{ v: '$35', l: 'Per day' }, { v: '$160', l: 'Per week' }], place: 'Riverside Park pavilion', phone: '+1 555 0119', web: 'sunnydays.example',
  }, 'a4'),
];

export const W4F_POSTERS: Entry[] = [
  po('po4f-gig-lowtides', 'f4PosterGig', 'midnight', 'bebas-inter', 'Indie band concert poster', t('music', 'concert', 'gig poster', 'live music', 'band'), {
    kicker: 'Live in concert', head: 'The Low Tides', items: ['Wren & Wolf', 'Basil Moon'], date: 'Fri 5 Dec', time: 'Doors 7 PM', place: 'The Harbour Room, Port Ellery', price: '$22', cta: 'Tickets', labels: { art: 'vinyl', face: 'bebas' },
  }),
  po('po4f-gig-jazz', 'f4PosterGig', 'terracotta', 'dmserif-dmsans', 'Jazz trio poster', t('music', 'jazz', 'concert', 'live band', 'topic:retro'), {
    kicker: 'An evening of jazz', head: 'Mira Vale Trio', items: ['Late set with guests'], date: 'Sat 17 Jan', time: '8 PM', place: 'Skyline Terrace, Riverton', price: '$18', cta: 'Book', labels: { art: 'notes', face: 'abril' },
  }, 'a4'),
  po('po4f-gig-dj', 'f4PosterGig', 'lime', 'grotesk-plex', 'DJ club night poster', t('music', 'dj night', 'club', 'techno', 'nightlife', 'topic:bold'), {
    kicker: 'Saturday sessions', head: 'Night Shift', items: ['Kofi B', 'Lux', 'Marlo'], date: 'Sat 30 Nov', time: '10 PM – 4 AM', place: 'The Foundry, Canal Street', price: '$15', cta: 'Guest list', labels: { art: 'eq', face: 'monoton' },
  }),
  po('po4f-gig-choir', 'f4PosterGig', 'royal', 'cormorant-vibes', 'Choir winter concert poster', t('music', 'choir', 'winter concert', 'community', 'topic:religion'), {
    kicker: 'Winter concert', head: 'Voices of Riverton', items: ['Children’s choir', 'Brass quartet'], date: 'Sun 15 Dec', time: '4 PM', place: 'St. Anne’s Hall', price: 'Free', cta: 'Donations welcome', labels: { art: 'notes', face: 'cormorant' },
  }, 'a4'),
  po('po4f-fest-sundown', 'f4PosterFest', 'dusk', 'bebas-inter', 'Three-day music festival poster', t('music', 'festival', 'lineup', 'summer festival'), {
    date: '14–16 August · Lakeside Park', head: 'Sundown Fest', sub: 'Three days, two stages, one lake', items: ['Friday|The Paper Lanterns, Velvet Static, Juniper Road, Ola Mendes', 'Saturday|Mira Vale, Kid Arcadia, Glass Harbour, Tomi Reyes', 'Sunday|Northbound Choir, Sola & the Tides, Wren & Wolf, Basil Moon'], place: 'Lakeside Park, Riverton', web: 'sundownfest.example', cta: 'Weekend $89', labels: { face: 'bebas' },
  }),
  po('po4f-fest-folk', 'f4PosterFest', 'terracotta', 'playfair-lato', 'Folk festival poster', t('music', 'folk festival', 'acoustic', 'countryside', 'topic:retro'), {
    date: '6–7 September · Willow Farm', head: 'Willow Folk', sub: 'Songs, ceilidh and campfire sessions', items: ['Saturday|The Hedgerows, Anna Brook, Fiddle & Fern, Open session', 'Sunday|Old Mill Band, Rosa Quinn, Kids’ ceilidh, Campfire choir'], place: 'Willow Farm, Lakeview', web: 'willowfolk.example', cta: 'Tickets $45', labels: { face: 'abril' },
  }, 'a4'),
  po('po4f-fest-gaming', 'f4PosterFest', 'midnight', 'grotesk-plex', 'Gaming expo weekend poster', t('gaming', 'gaming expo', 'esports', 'convention', 'tournament'), {
    date: '18–19 January · Riverton Tech Hub', head: 'Level Up Expo', sub: 'Indie games, tournaments and creator talks', items: ['Saturday|Arena Cup finals, Indie showcase, Speedrun relay, Cosplay parade', 'Sunday|Creator panel, Retro arcade, Family game zone, Awards'], place: 'Riverton Tech Hub', web: 'levelupexpo.example', cta: 'Day pass $12', labels: { face: 'orbitron' },
  }),
  po('po4f-water-cycle', 'f4PosterCycle', 'sky', 'fredoka-nunito', 'Water cycle classroom poster', t('education', 'water cycle', 'science lesson', 'classroom poster', 'topic:science', 'topic:nature'), {
    kicker: 'Science corner', head: 'The water cycle', sub: 'Water keeps moving between the sea, the sky and the land.', items: ['Evaporation|The sun warms water and it rises as vapour', 'Condensation|Vapour cools and forms clouds', 'Precipitation|Water falls as rain, hail or snow', 'Collection|Water gathers in rivers, lakes and seas'], note: 'Draw an arrow for each stage in your notebook.', brand: 'Maple Grove Primary · Year 4', labels: { art: 'icon:lucide:cloud-rain' },
  }),
  po('po4f-plant-cycle', 'f4PosterCycle', 'mint', 'fredoka-nunito', 'Plant life cycle poster', t('education', 'plant life cycle', 'biology', 'classroom poster', 'topic:nature', 'topic:kids'), {
    kicker: 'Nature lab', head: 'How a plant grows', sub: 'From a tiny seed to a plant with seeds of its own.', items: ['Seed|Planted in soil with water', 'Sprout|Roots go down, a shoot comes up', 'Plant|Leaves make food from sunlight', 'Flower|Bees carry pollen between flowers', 'Fruit & seeds|New seeds are ready to grow'], note: 'Plant a bean in a jar and watch each stage!', brand: 'Oakfield Library science club', labels: { art: 'icon:lucide:sprout' },
  }, 'a4'),
  po('po4f-recycle-loop', 'f4PosterCycle', 'forest', 'jakarta-jakarta', 'Recycling loop poster', t('nature', 'recycling', 'circular economy', 'classroom poster', 'topic:education'), {
    kicker: 'Close the loop', head: 'Where your bottle goes', sub: 'Recycling turns old things into new things, again and again.', items: ['Sort|Rinse and put it in the right bin', 'Collect|Trucks take it to the plant', 'Process|Cleaned, shredded and melted', 'Make|Turned into new bottles or fibres'], note: 'Rules differ by area. Check your local guide.', brand: 'Green Street Collective', labels: { art: 'icon:lucide:recycle' },
  }),
  po('po4f-scientific-method', 'f4PosterCycle', 'lavender', 'grotesk-plex', 'Scientific method poster', t('education', 'scientific method', 'science lesson', 'stem', 'topic:science'), {
    kicker: 'Think like a scientist', head: 'The scientific method', sub: 'A loop for asking good questions and testing ideas fairly.', items: ['Question|What do you want to find out?', 'Hypothesis|Make a prediction', 'Experiment|Test it fairly, change one thing', 'Analyse|Look at the results', 'Share|Tell others and ask the next question'], note: 'Repeat your test to check your results.', brand: 'Hillcrest Academy science department', labels: { art: 'icon:lucide:flask-conical' },
  }, 'a4'),
  po('po4f-butterfly', 'f4PosterCycle', 'sunshine', 'fredoka-nunito', 'Butterfly life cycle poster', t('kids', 'butterfly', 'life cycle', 'nature study', 'topic:education', 'topic:nature'), {
    kicker: 'Minibeast week', head: 'A butterfly’s life', sub: 'Four amazing stages, one beautiful change.', items: ['Egg|Laid on a leaf', 'Caterpillar|Eats and grows', 'Chrysalis|Changes inside a case', 'Butterfly|Flies off to start again'], note: 'Look for caterpillars on nettles and cabbage leaves.', brand: 'Little Acorns Nursery', labels: { art: 'icon:lucide:leaf' },
  }),
  po('po4f-type-min', 'f4PosterType', 'mono', 'grotesk-plex', 'Minimal typographic event poster', t('minimal', 'typography', 'design talk', 'swiss poster', 'topic:business'), {
    labels: { word: 'Less', shape: 'circle', face: 'inter' }, kicker: 'Design talk', sub: 'Why simple work takes the longest: a talk by Hana Ito.', items: ['When|Thu 20 March, 7 PM', 'Where|Lantern Gallery', 'Entry|Free, book online'], brand: 'Form & Field',
  }),
  po('po4f-type-bold', 'f4PosterType', 'sunshine', 'anton-roboto', 'Bold typographic market poster', t('bold', 'night market', 'street food', 'typography', 'topic:food'), {
    labels: { word: 'Eat!', shape: 'stripes', face: 'anton', upper: '1' }, kicker: 'Night market', sub: 'Forty street-food stalls, live DJs and late-night desserts.', items: ['When|Fridays, 5–11 PM', 'Where|Mill Street car park', 'Entry|Free'], brand: 'Northside Night Market',
  }, 'a4'),
  po('po4f-type-retro', 'f4PosterType', 'terracotta', 'alfa-worksans', 'Retro typographic film night poster', t('retro', 'film night', 'cinema club', 'typography', 'topic:lifestyle'), {
    labels: { word: 'Cinema', shape: 'sun', face: 'shrikhand' }, kicker: 'Film club', sub: 'Classic double bills on the big screen, with popcorn and an interval.', items: ['When|Every second Sunday', 'Where|Old Tram Depot', 'Tickets|$8'], brand: 'Depot Film Club',
  }),
  po('po4f-type-elegant', 'f4PosterType', 'ivory', 'cormorant-vibes', 'Elegant typographic exhibition poster', t('elegant', 'exhibition', 'gallery', 'typography', 'art show'), {
    labels: { word: 'Aurelia', shape: 'circle', face: 'bodoni' }, kicker: 'Exhibition', sub: 'Gold, glass and light: new work by Atelier Solenne.', items: ['Dates|7 March – 20 April', 'Gallery|North Wing', 'Hours|Tue–Sun, 10–6'], brand: 'Lantern Gallery',
  }, 'a4'),
  po('po4f-type-music', 'f4PosterType', 'crimson', 'anton-roboto', 'Bold typographic gig poster', t('music', 'gig poster', 'rock band', 'typography', 'topic:bold'), {
    labels: { word: 'LOUD', shape: 'stripes', face: 'bebas' }, kicker: 'Live tonight', sub: 'Velvet Static with support from Kid Arcadia.', items: ['Date|Fri 7 Feb', 'Venue|The Foundry', 'Tickets|$16'], brand: 'Foundry Live',
  }),
  po('po4f-type-game', 'f4PosterType', 'lime', 'grotesk-plex', 'Pixel typographic game night poster', t('gaming', 'game night', 'pixel', 'typography', 'topic:retro'), {
    labels: { word: 'PLAY', shape: 'stripes', face: 'pixel' }, kicker: 'Retro game night', sub: 'Classic-style consoles, couch co-op and a high-score board.', items: ['When|Fri 29 Nov, 7 PM', 'Where|The Coin Room', 'Entry|$5'], brand: 'The Coin Room',
  }, 'a4'),
  po('po4f-eco-earth', 'f4PosterEco', 'mint', 'playfair-lato', 'Earth day pledge poster', t('nature', 'earth day', 'pledge', 'sustainability', 'climate'), {
    kicker: 'Earth day · 22 April', head: 'Small changes, shared planet', sub: 'Make one pledge this week and tell a friend.', items: ['Walk or cycle|Short trips without the car', 'Waste less food|Plan meals, love leftovers', 'Save energy|Lights and plugs off'], icons: ['lucide:bike', 'lucide:salad', 'lucide:lightbulb'], brand: 'Green Street Collective', web: 'greenstreet.example', labels: { art: 'globe' },
  }),
  po('po4f-eco-water', 'f4PosterEco', 'sky', 'jakarta-jakarta', 'Save water poster', t('nature', 'save water', 'water saving', 'poster', 'topic:education'), {
    kicker: 'Every drop counts', head: 'Be water-wise at home', sub: 'Three easy habits that save water every day.', items: ['Shorter showers|Four minutes is plenty', 'Fix drips|A leaky tap adds up', 'Full loads only|Washing machine and dishwasher'], icons: ['lucide:shower-head', 'lucide:wrench', 'lucide:washing-machine'], brand: 'Riverton Water Watch', labels: { art: 'icon:lucide:droplets' },
  }, 'a4'),
  po('po4f-eco-trees', 'f4PosterEco', 'forest', 'playfair-lato', 'Tree planting poster', t('nature', 'tree planting', 'community', 'volunteer', 'topic:nonprofit'), {
    kicker: 'Sunday 1 December · 9 AM', head: 'Plant 500 trees with us', sub: 'Native saplings along the Willow Brook trail. Tools and gloves provided.', items: ['Bring boots|It can get muddy', 'Bring friends|Teams of four', 'Stay for soup|Warm lunch after'], icons: ['lucide:footprints', 'lucide:users', 'lucide:soup'], brand: 'Green Street Collective', web: 'greenstreet.example', labels: { art: 'tree' },
  }),
  po('po4f-eco-plastic', 'f4PosterEco', 'ocean', 'jakarta-jakarta', 'Plastic-free month poster', t('nature', 'plastic free', 'zero waste', 'ocean', 'challenge'), {
    kicker: 'Plastic-free July', head: 'Refuse, reuse, refill', sub: 'Join the challenge and see how much you can skip.', items: ['Carry a bottle|Refill on the go', 'Bring a bag|Keep one by the door', 'Shop loose|Fruit and veg without wrap'], icons: ['lucide:cup-soda', 'lucide:shopping-bag', 'lucide:apple'], brand: 'Clean Coast Crew', web: 'cleancoast.example', labels: { art: 'icon:mdi:waves' },
  }, 'a4'),
];

export const W4F_DOCS: Entry[] = [
  ws('ws4f-maths', 'f4Worksheet', 'sky', 'fredoka-nunito', 'Maths word problems worksheet', t('education', 'maths', 'word problems', 'primary school', 'topic:kids'), {
    kicker: 'Year 3 · Maths', head: 'Shopping word problems', sub: 'Read each problem carefully. Show your working in the space below.',
    items: ['Mia buys 3 apples at 20c each. How much does she spend?|2', 'A pencil costs 45c. How much do 4 pencils cost?|2', 'Leo has $2. He buys a 75c drink. How much change does he get?|2', 'Write your own shopping problem for a friend to solve.|3'], note: 'Challenge: try them without a calculator!', brand: 'Maple Grove Primary', labels: { art: 'icon:lucide:calculator' },
  }),
  ws('ws4f-reading', 'f4Worksheet', 'lavender', 'playfair-lato', 'Reading comprehension worksheet', t('education', 'reading', 'comprehension', 'english lesson'), {
    kicker: 'English · Reading', head: 'The Lighthouse Keeper’s Cat', sub: 'Read the story on page 12, then answer in full sentences.',
    items: ['Who is the main character of the story?|2', 'Why did the cat climb the lighthouse stairs?|3', 'How do you think the keeper felt at the end? Why?|3', 'Find two adjectives that describe the storm.|2'], note: 'Remember capital letters and full stops.', brand: 'Hillcrest Academy', labels: { art: 'book' },
  }),
  ws('ws4f-science', 'f4Worksheet', 'mint', 'grotesk-plex', 'Plant science worksheet', t('education', 'science', 'plants', 'biology', 'topic:science', 'topic:nature'), {
    kicker: 'Science · Plants', head: 'What do plants need?', sub: 'Use the classroom poster to help you answer these questions.',
    items: ['Name three things a plant needs to grow.|2', 'What happens to a plant kept in the dark? Predict.|3', 'Label: roots, stem, leaf, flower (draw a plant on the back).|1', 'Why are bees important to flowers?|2'], note: 'Bonus: plant a seed and keep a growth diary.', brand: 'Oakfield science club', labels: { art: 'icon:lucide:sprout' },
  }),
  ws('ws4f-spelling', 'f4Worksheet', 'candy', 'fredoka-nunito', 'Weekly spelling practice worksheet', t('education', 'spelling', 'phonics', 'english', 'topic:kids'), {
    kicker: 'Spelling · Week 6', head: 'Words ending in -tion', sub: 'Look, say, cover, write, check. Then use each word in a sentence.',
    items: ['station · nation · motion — write each word twice.|2', 'action · fraction · question — write each word twice.|2', 'Use “station” in a sentence.|1', 'Use “question” in a sentence.|1', 'Find another -tion word in your reading book.|1'], note: 'Spelling test on Friday!', brand: 'Maple Grove Primary', labels: { art: 'abc' },
  }),
  ws('ws4f-geography', 'f4Worksheet', 'paper', 'dmserif-dmsans', 'Map skills geography worksheet', t('education', 'geography', 'map skills', 'compass', 'secondary school'), {
    kicker: 'Geography · Map skills', head: 'Find your way', sub: 'Use the Riverton town map handout to answer these questions.',
    items: ['Which direction is the station from the library?|1', 'Give the four-figure grid reference for Elm Park.|1', 'Describe the quickest walking route from school to the river.|3', 'Name two symbols on the key and what they mean.|2'], note: 'Use a ruler for straight-line distances.', brand: 'Hillcrest Academy', labels: { art: 'icon:lucide:compass' },
  }),
  ws('ws4f-feelings', 'f4Worksheet', 'blush', 'fredoka-nunito', 'Feelings check-in worksheet', t('kids', 'feelings', 'wellbeing', 'social emotional learning', 'topic:health', 'topic:education'), {
    kicker: 'Wellbeing', head: 'My feelings check-in', sub: 'There are no wrong answers. Draw or write how you feel.',
    items: ['Today I feel… (draw a face)|2', 'Something that made me smile this week:|2', 'Something I found tricky:|2', 'Who can I talk to when I feel worried?|2'], note: 'Share with a grown-up if you want to.', brand: 'Little Acorns Nursery', labels: { art: 'heart' },
  }),
  ws('ws4f-music-theory', 'f4Worksheet', 'ivory', 'playfair-lato', 'Music theory worksheet', t('music', 'music theory', 'notes', 'rhythm', 'topic:education'), {
    kicker: 'Music · Grade 1 theory', head: 'Note values and rhythm', sub: 'Count the beats carefully. Clap each rhythm before you write.',
    items: ['How many beats is a minim worth?|1', 'Write four crotchets that make one bar of 4/4.|2', 'Draw a semibreve and say how long it lasts.|2', 'Compose a two-bar rhythm using any notes you know.|3'], note: 'Bring this sheet to your next lesson.', brand: 'Allegro Music School', labels: { art: 'notes' },
  }),
  ws('ws4f-eco-audit', 'f4Worksheet', 'mint', 'jakarta-jakarta', 'Home eco audit worksheet', t('nature', 'eco audit', 'sustainability', 'classroom activity', 'topic:education'), {
    kicker: 'Eco club', head: 'My home eco audit', sub: 'Walk around your home with a grown-up and note what you find.',
    items: ['How many lights were on in empty rooms?|1', 'Which items are left on standby?|2', 'What goes in your recycling bin?|2', 'One change your family could make this week:|2'], note: 'Bring your audit to eco club on Thursday.', brand: 'Green Street Collective', labels: { art: 'icon:lucide:house' },
  }),
  no('no4f-school-closure', 'f4Notice', 'sky', 'jakarta-jakarta', 'School closure notice', t('education', 'school notice', 'closure', 'parents', 'announcement'), {
    brand: 'Maple Grove Primary School', place: '12 Maple Road, Riverton', phone: '+1 555 0102', web: 'maplegrove.example', labels: { ref: 'Ref: MGP/2027/014' }, date: '3 March 2027', kicker: 'Notice',
    head: 'School closed on Friday 7 March for staff training', body: 'Dear parents and carers, the school will be closed to pupils on Friday 7 March so that staff can take part in first aid and safeguarding training.', items: ['Breakfast club and after-school club will not run.', 'Homework set this week is due on Monday 10 March.', 'School reopens as normal on Monday at 8:45 AM.'], note: 'Thank you for your support.', name: 'Ms. Laura Bennett', role: 'Head Teacher', icon: 'lucide:school',
  }),
  no('no4f-exam', 'f4Notice', 'slate', 'grotesk-plex', 'Exam rules notice', t('education', 'exam notice', 'exam rules', 'students', 'secondary school'), {
    brand: 'Hillcrest Academy', place: '1 Hill Road, Riverton', web: 'hillcrest.example', labels: { ref: 'Exams office' }, date: '1 May 2027', kicker: 'Exam notice',
    head: 'Rules for the summer examination period', body: 'All students sitting exams in the Main Hall must follow the rules below. Please read them carefully.', items: ['Arrive 15 minutes before the start time.', 'Bring two black pens, a pencil and a clear pencil case.', 'Phones and smart watches must be handed in.', 'No talking once you enter the exam room.'], note: 'Questions? Visit the exams office before 3 May.', name: 'Mr. Daniel Okafor', role: 'Exams Officer', icon: 'lucide:file-pen',
  }),
  no('no4f-clinic-hours', 'f4Notice', 'ocean', 'jakarta-jakarta', 'Clinic holiday hours notice', t('health', 'clinic notice', 'holiday hours', 'patients', 'announcement'), {
    brand: 'Riverside Family Clinic', place: '40 River Walk, Riverton', phone: '+1 555 0140', web: 'riversideclinic.example', labels: { ref: 'Patient notice' }, date: '15 December 2027', kicker: 'Notice to patients',
    head: 'Holiday opening hours', body: 'Please plan ahead for repeat prescriptions. Our reception team is happy to help you book before the holiday.', items: ['24 December: 8 AM – 1 PM', '25–26 December: closed', '27–30 December: 9 AM – 5 PM', '31 December: 8 AM – 1 PM', '1 January: closed'], note: 'For urgent help when we are closed, call your local out-of-hours service.', name: 'Practice Manager', role: 'Riverside Family Clinic', icon: 'lucide:stethoscope',
  }),
  no('no4f-agm', 'f4Notice', 'emerald', 'playfair-lato', 'Charity AGM notice', t('nonprofit', 'agm', 'annual meeting', 'members', 'announcement'), {
    brand: 'Bright Futures Trust', place: '8 Station Road, Riverton', web: 'brightfutures.example', labels: { ref: 'Registered charity (fictional)' }, date: '10 September 2027', kicker: 'Notice of AGM',
    head: 'Annual General Meeting, Thursday 9 October, 7 PM', body: 'All members are warmly invited to our Annual General Meeting at Riverton Community Hall.', items: ['Chair’s report and review of the year', 'Presentation of the annual accounts', 'Election of trustees', 'Questions from members'], note: 'Refreshments from 6:30 PM. Please RSVP by 1 October.', name: 'Grace Mensah', role: 'Secretary to the Trustees', icon: 'lucide:hand-heart',
  }),
  no('no4f-community-hall', 'f4Notice', 'paper', 'dmserif-dmsans', 'Mosque parking notice', t('religion', 'mosque notice', 'parking', 'community', 'friday prayer'), {
    brand: 'Riverton Central Mosque', place: '22 Unity Road, Riverton', web: 'rivertonmosque.example', labels: { ref: 'Community notice' }, date: '2 February 2027', kicker: 'Community notice',
    head: 'Considerate parking on Fridays', body: 'Thank you to everyone who joins us. Please help us stay good neighbours during busy times.', items: ['Use the overflow car park at Mill Lane.', 'Do not block driveways on Unity Road.', 'Walk or cycle if you can, racks at the side gate.', 'Volunteers in yellow vests will guide you.'], note: 'JazakAllah khair for your cooperation.', name: 'Management Committee', role: 'Riverton Central Mosque', icon: 'lucide:car',
  }),
  no('no4f-club-agm', 'f4Notice', 'crimson', 'oswald-sourcesans', 'Sports club fixtures notice', t('fitness', 'club notice', 'fixtures', 'members', 'football club'), {
    brand: 'Riverton Rovers FC', place: 'Riverside Ground, Riverton', web: 'rivertonrovers.example', labels: { ref: 'Club notice' }, date: '20 August 2027', kicker: 'Club notice',
    head: 'New season kit collection and fixtures', body: 'Welcome back, Rovers! Here is what you need to know before the first match of the season.', items: ['Kit collection: Saturday 30 August, 10 AM – 12 PM.', 'First home fixture: Saturday 6 September, 3 PM.', 'Subs are due by 15 September.', 'Volunteers needed for the tea hut.'], note: 'Up the Rovers!', name: 'Sam Patel', role: 'Club Secretary', icon: 'lucide:shield',
  }),
  pl('pl4f-study', 'f4Planner', 'lavender', 'jakarta-jakarta', 'Weekly study planner', t('education', 'study planner', 'homework', 'students', 'printable'), {
    kicker: 'Stay on track', head: 'Study planner', labels: { b1: 'Top 3 priorities', b2: 'Homework due', b3: 'Notes & reminders' },
  }),
  pl('pl4f-wellness', 'f4Planner', 'mint', 'poppins-dmsans', 'Weekly wellness planner', t('health', 'wellness planner', 'habits', 'self care', 'printable'), {
    kicker: 'One week at a time', head: 'Wellness week', labels: { b1: 'Habits to keep', b2: 'Movement goals', b3: 'Gratitude notes' },
  }),
  pl('pl4f-family', 'f4Planner', 'sunshine', 'fredoka-nunito', 'Family weekly planner', t('kids', 'family planner', 'schedule', 'parents', 'printable'), {
    kicker: 'Who’s doing what', head: 'Family planner', labels: { b1: 'This week’s must-dos', b2: 'Shopping list', b3: 'Meals & ideas' },
  }),
  pl('pl4f-practice', 'f4Planner', 'dusk', 'poppins-dmsans', 'Music practice planner', t('music', 'practice planner', 'musicians', 'routine', 'printable'), {
    kicker: 'Little and often', head: 'Practice log', labels: { b1: 'This week’s pieces', b2: 'Scales to learn', b3: 'Teacher notes' },
  }),
];
