/** W5-T content: more infographics (1080 × 2700). Figures are illustrative sample data; all brands fictional. */
import type { Entry } from '../catalog.ts';
import { mk, F_IG } from './w5t-tags.ts';

const ig = mk('infographic', F_IG, 'infographic');

export const W5T_INFO2: Entry[] = [
  // ---------- waffle ----------
  ig('ig5t-waffle-recycle', 't5IgWaffle', 'mint', 'montserrat-opensans', 'Recycling Rate Waffle Infographic', ['nature'], ['recycling', 'waste', 'zero waste', 'environment', 'green', 'community'], {
    kicker: 'Green streets report', head: 'What happens to our rubbish', sub: 'Share of household waste collected in Port Ellery last year.',
    labels: { pct: '46', pctText: 'of all household waste was recycled or composted. Our goal for 2028 is 60%.', hs: 'block', hf: 'archivo-black' },
    stats: [{ v: '31%', l: 'Paper and cardboard' }, { v: '24%', l: 'Food and garden waste' }, { v: '18%', l: 'Glass bottles and jars' }, { v: '9%', l: 'Plastics' }],
    note: 'Sample figures for this template.', brand: 'Port Ellery Green Streets', web: 'greenstreets.example',
  }),
  ig('ig5t-waffle-volunteer', 't5IgWaffle', 'candy', 'fredoka-nunito', 'Volunteer Impact Waffle Infographic', ['nonprofit'], ['volunteering', 'charity', 'impact report', 'community', 'donations', 'annual report'], {
    kicker: 'Our year together', head: 'Volunteers made it happen', sub: 'Who gave their time to the Sunnyside Food Bank in 2027.',
    labels: { pct: '72', pctText: 'of our volunteers came back for a second shift within a month.', hs: 'framed' },
    stats: [{ v: '88%', l: 'Would recommend us to a friend' }, { v: '64%', l: 'Volunteer at weekends' }, { v: '41%', l: 'Joined with family' }],
    note: 'Sample data. Replace with your own numbers.', brand: 'Sunnyside Food Bank', web: 'sunnysidefood.example',
  }),
  ig('ig5t-waffle-energy', 't5IgWaffle', 'lime', 'grotesk-plex', 'Renewable Energy Waffle Infographic', ['science', 'technology'], ['renewable energy', 'solar', 'wind power', 'clean energy', 'electricity', 'climate'], {
    kicker: 'Energy mix 2027', head: 'How clean is our power?', sub: 'Where the electricity in Lakeview County came from this year.',
    labels: { pct: '58', pctText: 'came from renewable sources such as wind, solar and hydro.', hs: 'plain' },
    stats: [{ v: '27%', l: 'Wind farms' }, { v: '19%', l: 'Rooftop and field solar' }, { v: '12%', l: 'Hydro power' }, { v: '42%', l: 'Gas and other sources' }],
    note: 'Illustrative sample data.', brand: 'Lakeview Energy Co-op', web: 'lakeviewenergy.example',
  }),
  ig('ig5t-waffle-students', 't5IgWaffle', 'sunshine', 'alfa-worksans', 'Student Survey Waffle Infographic', ['education'], ['student survey', 'school', 'homework', 'classroom', 'statistics', 'teachers'], {
    kicker: 'Student voice 2027', head: 'What students told us', sub: 'Results from 600 pupils at Brookside Middle School.',
    labels: { pct: '83', pctText: 'say they feel safe and welcome at school every day.', hs: 'band' },
    stats: [{ v: '74%', l: 'Enjoy group projects' }, { v: '62%', l: 'Want more outdoor lessons' }, { v: '49%', l: 'Read for fun each week' }, { v: '35%', l: 'Play a school sport' }],
    note: 'Sample survey data.', brand: 'Brookside Middle School', web: 'brookside.example',
  }),
  // ---------- cycle ----------
  ig('ig5t-cycle-water', 't5IgCycle', 'sky', 'fredoka-nunito', 'Water Cycle Infographic for Kids', ['science', 'kids', 'education'], ['water cycle', 'science lesson', 'evaporation', 'kids science', 'classroom poster', 'nature'], {
    kicker: 'Science corner', head: 'The water cycle', sub: 'Water never disappears. It just keeps moving around our planet.',
    items: ['Evaporation|The sun warms seas and lakes and water rises as vapour.|sun', 'Condensation|Vapour cools high up and forms clouds.|cloud', 'Precipitation|Drops get heavy and fall as rain or snow.|cloud-rain', 'Collection|Water gathers in rivers, lakes and the ground.|droplets'],
    labels: { center: 'Round and round', centerSub: 'The same water for millions of years.', hs: 'plain' }, brand: 'Little Labs Science Club', web: 'littlelabs.example',
  }),
  ig('ig5t-cycle-content', 't5IgCycle', 'coral', 'poppins-dmsans', 'Content Marketing Cycle Infographic', ['marketing'], ['content marketing', 'social media strategy', 'blogging', 'marketing process', 'cycle', 'workflow'], {
    kicker: 'Marketing playbook', head: 'The content flywheel', sub: 'Six steps to plan, publish and improve every post.',
    items: ['Research|Find the questions your audience asks.|search', 'Plan|Map topics on a simple calendar.|calendar-days', 'Create|Write, design and edit with care.|pen-tool', 'Publish|Post at the times your fans are online.|send', 'Promote|Share it on two or three channels.|megaphone', 'Measure|See what worked and do more of it.|chart-line'],
    labels: { center: 'Keep it spinning', centerSub: 'Small weekly wins add up.' }, brand: 'Brightside Media', web: 'brightside.example',
  }),
  ig('ig5t-cycle-habit', 't5IgCycle', 'forest', 'dmserif-dmsans', 'Habit Loop Cycle Infographic', ['motivation', 'lifestyle'], ['habits', 'habit loop', 'self improvement', 'productivity', 'psychology', 'routine'], {
    kicker: 'Better habits', head: 'How a habit loop works', sub: 'Every habit follows the same four-step loop. Change one step to change the habit.',
    items: ['Cue|A time, place or feeling starts the loop.|bell', 'Craving|You want the feeling the habit brings.|heart', 'Response|You do the habit itself.|footprints', 'Reward|You feel good, so the loop repeats.|award'],
    labels: { center: 'Make it easy', centerSub: 'Put the cue where you will see it.', hs: 'framed' }, brand: 'Steady Steps Coaching', web: 'steadysteps.example',
  }),
  ig('ig5t-cycle-pdca', 't5IgCycle', 'stone', 'oswald-sourcesans', 'Plan Do Check Act Cycle Infographic', ['business'], ['pdca', 'quality management', 'continuous improvement', 'lean', 'process', 'operations'], {
    kicker: 'Quality basics', head: 'Plan · Do · Check · Act', sub: 'A simple loop for continuous improvement in any team.',
    items: ['Plan|Spot a problem and plan a small change.|clipboard-list', 'Do|Try the change on a small scale.|play', 'Check|Measure the result against the plan.|chart-column', 'Act|Adopt it, adjust it or start again.|refresh-cw'],
    labels: { center: 'Improve a little every week', hs: 'block' }, brand: 'Ironbridge Manufacturing', web: 'ironbridge.example',
  }),
  ig('ig5t-cycle-garden', 't5IgCycle', 'terracotta', 'fredoka-nunito', 'Compost Cycle Infographic', ['nature', 'lifestyle'], ['compost', 'gardening', 'zero waste', 'soil', 'eco tips', 'cycle'], {
    kicker: 'Garden guide', head: 'From scraps to soil', sub: 'How a compost bin turns kitchen waste into food for your garden.',
    items: ['Collect|Save fruit and vegetable peels and coffee grounds.|apple', 'Mix|Add dry leaves or card for balance.|leaf', 'Turn|Stir the pile every week or two.|refresh-cw', 'Wait|In a few months it turns dark and crumbly.|hourglass', 'Grow|Spread it on beds and pots.|sprout'],
    labels: { center: 'Nothing wasted' }, brand: 'Hilltop Allotment Society', web: 'hilltopgrow.example',
  }),
  // ---------- road ----------
  ig('ig5t-road-trip', 't5IgRoad', 'sunshine', 'anton-roboto', 'Road Trip Plan Infographic', ['travel'], ['road trip', 'travel itinerary', 'travel tips', 'adventure', 'car travel', 'route'], {
    kicker: 'Weekend adventure', head: 'The coast road trip', sub: 'Three days, five stops and one very good ice cream.',
    items: ['Day 1 · Bayport|Pick up snacks and hit the road by 9 am.', 'Gull Point|Short cliff walk with a view of the lighthouse.', 'Day 2 · Sandy Cove|Swim, picnic and a lazy afternoon.', 'Old Harbour|Fish and chips on the harbour wall.', 'Day 3 · Pine Ridge|Morning hike above the bay.'],
    labels: { finish: 'Home sweet home', hs: 'band' }, brand: 'Open Road Journal', web: 'openroad.example',
  }),
  ig('ig5t-road-career', 't5IgRoad', 'royal', 'poppins-dmsans', 'Career Path Road Infographic', ['business', 'education'], ['career path', 'career growth', 'job', 'promotion', 'professional development', 'roadmap'], {
    kicker: 'Career guide', head: 'Your path in product design', sub: 'A typical route from first portfolio to design lead.',
    items: ['Learn the basics|Courses, books and lots of practice projects.', 'Build a portfolio|Three strong case studies beat ten weak ones.', 'Junior designer|Ship small features with a mentor.', 'Mid-level|Own a product area end to end.', 'Senior|Shape strategy and coach others.', 'Design lead|Grow the team and the craft.'],
    labels: { finish: 'Keep learning' }, brand: 'Pathway Academy', web: 'pathwayacademy.example',
  }),
  ig('ig5t-road-move', 't5IgRoad', 'blush', 'dmserif-dmsans', 'Moving House Checklist Road Infographic', ['lifestyle', 'real-estate'], ['moving house', 'relocation', 'checklist', 'new home', 'real estate tips', 'timeline'], {
    kicker: 'Moving made easy', head: 'Your moving-day countdown', sub: 'What to do and when, so nothing gets left behind.',
    items: ['8 weeks out|Declutter and book a moving company.', '6 weeks out|Order boxes and start packing spare rooms.', '4 weeks out|Change your address with banks and doctors.', '2 weeks out|Confirm the movers and pack most rooms.', 'Moving day|Keep an essentials box with you.', 'First week|Unpack the kitchen and meet the neighbours.'],
    labels: { finish: 'Welcome home', hs: 'framed' }, brand: 'Keystone Homes', web: 'keystonehomes.example',
  }),
  ig('ig5t-road-fitness', 't5IgRoad', 'lime', 'bebas-inter', '5K Training Plan Road Infographic', ['fitness'], ['running', '5k', 'training plan', 'couch to 5k', 'beginner runner', 'workout'], {
    kicker: 'Couch to 5K', head: 'Six weeks to your first 5K', sub: 'Run three times a week. Walk breaks are allowed.',
    items: ['Week 1|Walk 5 min, then run 1 min and walk 2 min, six times.', 'Week 2|Run 2 min and walk 2 min, six times.', 'Week 3|Run 4 min and walk 2 min, four times.', 'Week 4|Run 6 min and walk 1 min, three times.', 'Week 5|Run 12 min, walk 2, run 12.', 'Week 6|Run 30 minutes without stopping.'],
    labels: { finish: 'Race day!' }, brand: 'Riverside Runners', web: 'riversiderunners.example',
  }),
  ig('ig5t-road-product', 't5IgRoad', 'slate', 'grotesk-plex', 'Product Launch Roadmap Road Infographic', ['technology', 'business'], ['product launch', 'roadmap', 'app launch', 'go to market', 'tech startup', 'milestones'], {
    kicker: 'Launch plan', head: 'App launch roadmap', sub: 'How the Orbit Notes team will ship version 1.0.',
    items: ['Private alpha|20 friendly testers, daily feedback.', 'Fix the basics|Speed, sync and sign-in polish.', 'Public beta|Open the waitlist in two waves.', 'Pricing test|Free plan plus one paid tier.', 'Launch week|Press kit, demo video and community event.'],
    labels: { finish: 'Version 1.0', hs: 'plain' }, brand: 'Orbit Notes', web: 'orbitnotes.example',
  }),
  // ---------- picto ----------
  ig('ig5t-picto-commute', 't5IgPicto', 'ocean', 'jakarta-jakarta', 'How We Commute Pictogram Infographic', ['lifestyle', 'nature'], ['commute', 'transport', 'cycling', 'public transport', 'city', 'survey'], {
    kicker: 'City travel survey', head: 'How Northgate gets to work', sub: 'Out of every ten commuters we asked:',
    items: ['4|take the bus or the tram', '3|drive, mostly alone', '2|cycle at least once a week', '1|walk the whole way'],
    note: 'Sample data for this template.', labels: { hs: 'band' }, brand: 'Northgate Transport Forum', web: 'northgatetransport.example',
  }),
  ig('ig5t-picto-health', 't5IgPicto', 'mint', 'poppins-dmsans', 'Healthy Habits Pictogram Infographic', ['health'], ['healthy habits', 'wellness', 'nutrition', 'exercise', 'health survey', 'pictogram'], {
    kicker: 'Wellness check', head: 'Our healthy habits', sub: 'What 800 adults in Lakeview said about their everyday health.',
    items: ['6|eat fruit or vegetables every day', '5|walk for 30 minutes most days', '7|drink water as their main drink', '4|sleep seven hours or more', '2|meditate or stretch daily'],
    note: 'Sample survey data.', labels: { hs: 'plain', hf: 'outfit' }, brand: 'Lakeview Health Partners', web: 'lakeviewhealth.example',
  }),
  ig('ig5t-picto-pets', 't5IgPicto', 'paper', 'fredoka-nunito', 'Pet Owners Pictogram Infographic', ['lifestyle'], ['pets', 'pet owners', 'dogs and cats', 'survey', 'animals', 'fun facts'], {
    kicker: 'Pet parent poll', head: 'Life with pets', sub: 'We asked 500 pet owners about their furry family members.',
    items: ['9|talk to their pet every day', '7|let their pet sleep on the bed', '5|have bought their pet a birthday treat', '3|own more than one pet'],
    note: 'Just for fun. Sample poll data.', labels: { hs: 'framed' }, brand: 'Pawprint Magazine', web: 'pawprint.example',
  }),
  ig('ig5t-picto-money', 't5IgPicto', 'emerald', 'dmserif-dmsans', 'Saving Money Habits Pictogram Infographic', ['finance'], ['saving money', 'personal finance', 'budgeting', 'money habits', 'financial wellness', 'survey'], {
    kicker: 'Money matters', head: 'How people save', sub: 'Savings habits from a sample of 1,000 young adults.',
    items: ['6|keep a monthly budget', '5|have an emergency fund', '3|save automatically every payday', '7|want to learn more about investing', '2|track every purchase'],
    note: 'Sample data. Not financial advice.', labels: { hs: 'block' }, brand: 'Penny Wise Club', web: 'pennywise.example',
  }),
  ig('ig5t-picto-shop', 't5IgPicto', 'crimson', 'montserrat-opensans', 'Online Shopping Pictogram Infographic', ['ecommerce', 'marketing'], ['online shopping', 'ecommerce stats', 'customer behaviour', 'retail', 'marketing data', 'pictogram'], {
    kicker: 'Shopper insights', head: 'How customers shop online', sub: 'Out of every ten shoppers at Maple & Co.:',
    items: ['8|read reviews before they buy', '6|shop on their phone', '4|abandon a cart because of shipping costs', '3|buy again within 30 days'],
    note: 'Sample data for this template.', labels: { hs: 'plain' }, brand: 'Maple & Co.', web: 'mapleandco.example',
  }),
  // ---------- rank ----------
  ig('ig5t-rank-cities', 't5IgRank', 'paper', 'playfair-lato', 'Most Walkable Towns Ranking Infographic', ['travel'], ['travel ranking', 'cities', 'walkable', 'city guide', 'top list', 'urban'], {
    kicker: 'Travel index', head: 'The most walkable towns', sub: 'Walk score out of 100 for our favourite fictional getaways.',
    items: ['Port Ellery|94|pts', 'Bayport|91|pts', 'Riverton|88|pts', 'Lakeview|84|pts', 'Northgate|79|pts', 'Pine Ridge|73|pts', 'Gull Point|66|pts'],
    quote: 'Towns with car-free centres scored 15 points higher on average.', labels: { hs: 'framed' }, brand: 'Wander Weekly', web: 'wanderweekly.example',
  }),
  ig('ig5t-rank-fruit', 't5IgRank', 'coral', 'fredoka-nunito', 'Vitamin C Fruit Ranking Infographic', ['food', 'health'], ['nutrition', 'vitamin c', 'fruit', 'healthy eating', 'food facts', 'ranking'], {
    kicker: 'Food facts', head: 'Fruit packed with vitamin C', sub: 'Approximate milligrams per 100 g serving.',
    items: ['Guava|228|mg', 'Blackcurrant|181|mg', 'Kiwi|93|mg', 'Strawberry|59|mg', 'Orange|53|mg', 'Lemon|53|mg', 'Pineapple|48|mg', 'Mango|36|mg'],
    quote: 'Kiwi has more vitamin C than an orange of the same weight.', labels: { hs: 'band' }, brand: 'Fresh Plate Kitchen', web: 'freshplate.example',
  }),
  ig('ig5t-rank-apps', 't5IgRank', 'lime', 'grotesk-plex', 'Most Used Apps Ranking Infographic', ['technology'], ['apps', 'app usage', 'mobile', 'smartphone', 'tech stats', 'ranking'], {
    kicker: 'Phone habits', head: 'Where our minutes go', sub: 'Minutes per day by app type in a sample of 1,000 phone users.',
    items: ['Messaging|62|min', 'Short video|58|min', 'Social feeds|47|min', 'Music|35|min', 'Maps|14|min', 'Banking|6|min'],
    quote: 'Messaging beat every other app type, even video.', labels: { hs: 'block' }, brand: 'Pocket Data Lab', web: 'pocketdata.example',
  }),
  ig('ig5t-rank-charity', 't5IgRank', 'ivory', 'cinzel-garamond', 'Where Donations Go Ranking Infographic', ['nonprofit'], ['donations', 'charity report', 'transparency', 'fundraising', 'annual report', 'nonprofit'], {
    kicker: 'Annual report 2027', head: 'Where every dollar goes', sub: 'How the Harbour Light Foundation spent each donated dollar.',
    items: ['Meals and shelter|46|¢', 'Youth programmes|22|¢', 'Health clinics|14|¢', 'Training|9|¢', 'Fundraising|6|¢', 'Admin|3|¢'],
    quote: '91 cents of every dollar goes straight to our programmes.', labels: { hs: 'plain' }, brand: 'Harbour Light Foundation', web: 'harbourlight.example',
  }),
  ig('ig5t-rank-pets', 't5IgRank', 'candy', 'poppins-dmsans', 'Most Popular Pet Names Ranking Infographic', ['lifestyle', 'humor'], ['pet names', 'dogs', 'cats', 'fun facts', 'top list', 'ranking'], {
    kicker: 'Shelter stats', head: 'Top pet names this year', sub: 'Names given to adopted pets at Bayport Animal Rescue.',
    items: ['Luna|48|pets', 'Milo|41|pets', 'Biscuit|36|pets', 'Pepper|31|pets', 'Olive|27|pets', 'Toast|22|pets', 'Pickle|19|pets'],
    quote: 'Food names are on the rise: Biscuit, Toast and Pickle all made the list.', labels: { hs: 'framed' }, brand: 'Bayport Animal Rescue', web: 'bayportrescue.example',
  }),
  // ---------- myth ----------
  ig('ig5t-myth-money', 't5IgMyth', 'emerald', 'montserrat-opensans', 'Money Myths and Facts Infographic', ['finance'], ['money myths', 'personal finance', 'budgeting', 'credit', 'financial literacy', 'myth vs fact'], {
    kicker: 'Money talk', head: 'Money myths to stop believing', sub: 'Common beliefs that cost people more than they think.',
    items: ['Budgets are only for people who are broke.|A budget is a plan that helps everyone spend on purpose.', 'You need a lot of money to start saving.|Saving a small amount every week builds the habit.', 'Checking your credit score lowers it.|Checking your own score has no effect on it.', 'Renting is always throwing money away.|Renting can make sense; it depends on your plans.'],
    labels: { hs: 'plain' }, brand: 'Penny Wise Club', web: 'pennywise.example',
  }),
  ig('ig5t-myth-plants', 't5IgMyth', 'forest', 'fredoka-nunito', 'Houseplant Care Myths Infographic', ['nature', 'lifestyle'], ['houseplants', 'plant care', 'gardening', 'indoor plants', 'myth vs fact', 'green living'], {
    kicker: 'Plant care', head: 'Houseplant myths, solved', sub: 'Keep your green friends happy with the real facts.',
    items: ['Water every plant once a week.|Water when the top few centimetres of soil feel dry.', 'Bigger pots help plants grow faster.|Go just one size up, or roots may rot.', 'All plants love bright sunshine.|Many prefer bright light without direct sun.', 'Yellow leaves mean the plant is dying.|It is often too much water. Let it dry out a little.'],
    labels: { hs: 'framed' }, brand: 'Leaf & Loam Plant Shop', web: 'leafandloam.example',
  }),
  ig('ig5t-myth-fitness', 't5IgMyth', 'midnight', 'bebas-inter', 'Fitness Myths vs Facts Infographic', ['fitness'], ['fitness myths', 'workout', 'gym', 'exercise', 'training', 'myth vs fact'], {
    kicker: 'Train smart', head: 'Gym myths that hold you back', sub: 'What really matters when you train.',
    items: ['No pain, no gain.|Mild soreness is fine. Sharp pain means stop.', 'Lifting weights makes you bulky.|Muscle builds slowly; most people get stronger and leaner.', 'You must train every day.|Rest days are when your body gets stronger.', 'Stretching before running prevents injury.|A short warm-up jog works better than long static stretches.'],
    labels: { hs: 'block' }, brand: 'Ironside Gym', web: 'ironside.example',
  }),
  ig('ig5t-myth-cyber', 't5IgMyth', 'sky', 'grotesk-plex', 'Online Safety Myths Infographic', ['technology'], ['cyber security', 'online safety', 'passwords', 'phishing', 'it security', 'myth vs fact'], {
    kicker: 'Stay safe online', head: 'Security myths at work', sub: 'Quick facts from the Bytewise IT team.',
    items: ['Only big companies get hacked.|Small teams are targeted too, often by automated attacks.', 'A strong password is enough.|Turn on two-step sign-in for every work account.', 'Phishing emails are easy to spot.|Many look real. Check the sender and links first.', 'Public Wi-Fi is fine for quick tasks.|Use a VPN or your phone hotspot for work.'],
    labels: { hs: 'band' }, brand: 'Bytewise IT', web: 'bytewise.example',
  }),
  ig('ig5t-myth-kids', 't5IgMyth', 'sunshine', 'fredoka-nunito', 'Fun Animal Myths Infographic for Kids', ['kids', 'science', 'education'], ['animal facts', 'kids science', 'fun facts', 'classroom', 'nature', 'myth vs fact'], {
    kicker: 'Wild facts', head: 'Animal myths for curious kids', sub: 'True or false? Here is what scientists know.',
    items: ['Goldfish only remember for three seconds.|Goldfish can remember things for months.', 'Bats are blind.|Bats can see, and many also use echoes to find food.', 'Camels store water in their humps.|Humps store fat, which gives them energy.', 'Bulls get angry at the colour red.|Bulls react to movement, not colour.'],
    labels: { hs: 'plain' }, brand: 'Little Labs Science Club', web: 'littlelabs.example',
  }),
  // ---------- hub ----------
  ig('ig5t-hub-plants', 't5IgHub', 'mint', 'dmserif-dmsans', 'Plant Care Essentials Hub Infographic', ['nature', 'lifestyle'], ['plant care', 'houseplants', 'gardening tips', 'indoor garden', 'care guide', 'green'], {
    kicker: 'Care guide', head: 'What every houseplant needs', sub: 'Six basics for healthy leaves all year round.',
    items: ['Light|Bright but gentle light suits most plants.|sun', 'Water|Water deeply, then let the soil dry.|droplets', 'Soil|Use a fresh mix that drains well.|shovel', 'Food|Feed lightly in spring and summer.|sprout', 'Humidity|Group plants or mist the air.|cloud', 'Space|Turn the pot so all sides get light.|refresh-cw'],
    note: 'Tip: most plants are killed by too much water, not too little.', labels: { photos: 'plants' }, brand: 'Leaf & Loam Plant Shop', web: 'leafandloam.example',
  }),
  ig('ig5t-hub-workspace', 't5IgHub', 'slate', 'jakarta-jakarta', 'Healthy Home Office Hub Infographic', ['business', 'health'], ['home office', 'ergonomics', 'remote work', 'desk setup', 'workspace', 'productivity'], {
    kicker: 'Work well', head: 'The healthy home office', sub: 'Small changes that save your back, eyes and focus.',
    items: ['Screen height|Top of the screen at eye level.|monitor', 'Chair|Feet flat, knees at 90 degrees.|armchair', 'Light|Daylight from the side, not behind.|lamp', 'Breaks|Stand up and stretch every hour.|timer', 'Water|Keep a full bottle on the desk.|glass-water', 'Quiet|Headphones for deep work blocks.|headphones'],
    note: 'Try the 20-20-20 rule: every 20 minutes, look 20 feet away for 20 seconds.', labels: { photos: 'workspace', hs: 'block' }, brand: 'Lakeview Office Co.', web: 'lakeviewoffice.example',
  }),
  ig('ig5t-hub-travel', 't5IgHub', 'ocean', 'poppins-dmsans', 'Smart Packing Hub Infographic', ['travel'], ['packing tips', 'travel hacks', 'carry on', 'luggage', 'travel checklist', 'vacation'], {
    kicker: 'Travel light', head: 'Pack smarter for any trip', sub: 'Six habits of people who never check a bag.',
    items: ['Roll clothes|Rolling saves space and stops creases.|shirt', 'Wear the bulk|Wear your heaviest shoes and coat.|footprints', 'Mini bottles|Decant toiletries into small bottles.|droplet', 'Cube it|Packing cubes keep outfits together.|package', 'One charger|A multi-port charger for every device.|plug', 'Leave space|Room for things you bring home.|luggage'],
    note: 'Lay everything out, then put back a third of it.', labels: { photos: 'beach', hs: 'band' }, brand: 'Open Road Journal', web: 'openroad.example',
  }),
  ig('ig5t-hub-baking', 't5IgHub', 'blush', 'playfair-lato', 'Baking Basics Hub Infographic', ['food'], ['baking tips', 'home baking', 'bread', 'cakes', 'kitchen guide', 'recipes'], {
    kicker: 'Bake better', head: 'Six rules of great baking', sub: 'The quiet details behind every good bake.',
    items: ['Weigh it|Scales beat cups for accuracy.|scale', 'Room temp|Soft butter and eggs mix better.|thermometer', 'Preheat|Give the oven a full 15 minutes.|flame', 'Don\'t overmix|Stop once the flour disappears.|cookie', 'Middle shelf|Even heat for even rising.|layers', 'Cool down|Let bakes rest before slicing.|timer'],
    note: 'An oven thermometer is the cheapest upgrade for any home baker.', labels: { photos: 'bakery', hs: 'framed' }, brand: 'Rise & Crumb Bakery', web: 'riseandcrumb.example',
  }),
  ig('ig5t-hub-study', 't5IgHub', 'lavender', 'fredoka-nunito', 'Study Smarter Hub Infographic', ['education'], ['study tips', 'exam revision', 'students', 'learning', 'school', 'productivity'], {
    kicker: 'Exam season', head: 'Study smarter, not longer', sub: 'Six science-backed ways to remember more.',
    items: ['Space it out|Short sessions over many days.|calendar-days', 'Test yourself|Quiz before you reread.|list-checks', 'Teach it|Explain the topic out loud.|mic', 'Mix topics|Switch subjects to stay sharp.|shuffle', 'Sleep|Memory sets while you sleep.|bed', 'Move|A walk helps the brain reset.|footprints'],
    note: 'Phones in another room can raise focus more than any app.', labels: { photos: 'books', hs: 'plain' }, brand: 'Brookside Middle School', web: 'brookside.example',
  }),
  // ---------- do / don't ----------
  ig('ig5t-dodont-interview', 't5IgDoDont', 'ivory', 'playfair-lato', 'Job Interview Do and Don\'t Infographic', ['business'], ['job interview', 'interview tips', 'career advice', 'hiring', 'dos and donts', 'job search'], {
    kicker: 'Career advice', head: 'Job interview do\'s and don\'ts', sub: 'Make a calm, confident first impression.',
    items: ['Research the company first|Ask what the company does', 'Arrive ten minutes early|Rush in late and flustered', 'Give examples with results|Answer only yes or no', 'Ask two thoughtful questions|Ask about holidays first', 'Send a thank-you note|Forget to follow up'],
    labels: { icon: 'briefcase' }, brand: 'Brightpath Careers', web: 'brightpath.example',
  }),
  ig('ig5t-dodont-sun', 't5IgDoDont', 'sunshine', 'montserrat-opensans', 'Sun Safety Do and Don\'t Infographic', ['health', 'travel'], ['sun safety', 'sunscreen', 'summer', 'skin care', 'beach', 'dos and donts'], {
    kicker: 'Summer safety', head: 'Sun smart all summer', sub: 'Enjoy the outdoors and protect your skin.',
    items: ['Use SPF 30 or higher|Skip sunscreen on cloudy days', 'Reapply every two hours|Apply once in the morning only', 'Seek shade at midday|Sunbathe from 11 am to 3 pm', 'Wear a hat and sunglasses|Forget your ears and neck', 'Drink plenty of water|Wait until you feel thirsty'],
    labels: { icon: 'sun' }, brand: 'Calm Harbor Clinic', web: 'calmharbor.example',
  }),
  ig('ig5t-dodont-social', 't5IgDoDont', 'candy', 'poppins-dmsans', 'Social Media Do and Don\'t Infographic', ['marketing'], ['social media tips', 'brand', 'marketing', 'small business', 'instagram tips', 'dos and donts'], {
    kicker: 'Small business tips', head: 'Social media do\'s and don\'ts', sub: 'Grow a friendly audience without burning out.',
    items: ['Post on a steady schedule|Post ten times, then vanish', 'Reply to comments quickly|Ignore questions and reviews', 'Show the people behind it|Only share sales posts', 'Use clear photos|Use blurry screenshots', 'Track what works|Copy every trend you see'],
    labels: { icon: 'megaphone' }, brand: 'Brightside Media', web: 'brightside.example',
  }),
  ig('ig5t-dodont-pets', 't5IgDoDont', 'terracotta', 'fredoka-nunito', 'New Puppy Do and Don\'t Infographic', ['lifestyle'], ['puppy', 'dog training', 'new pet', 'pet care', 'dogs', 'dos and donts'], {
    kicker: 'New puppy guide', head: 'Your first month with a puppy', sub: 'Gentle habits that build a happy dog.',
    items: ['Reward good behaviour fast|Shout when accidents happen', 'Keep a daily routine|Change meal times every day', 'Puppy-proof cables and shoes|Leave socks on the floor', 'Short, fun training sessions|Train for an hour at a time', 'Book a vet check-up|Skip vaccinations'],
    labels: { icon: 'paw-print' }, brand: 'Bayport Animal Rescue', web: 'bayportrescue.example',
  }),
  ig('ig5t-dodont-meeting', 't5IgDoDont', 'stone', 'grotesk-plex', 'Better Meetings Do and Don\'t Infographic', ['business'], ['meetings', 'productivity', 'teamwork', 'office tips', 'management', 'dos and donts'], {
    kicker: 'Team rules', head: 'Meetings people enjoy', sub: 'Shorter, clearer, kinder. Here is how.',
    items: ['Share an agenda beforehand|Start with no plan', 'Invite only who is needed|Invite the whole floor', 'End with clear next steps|Leave without owners', 'Keep it to 25 minutes|Fill the full hour', 'Write a short recap|Rely on memory'],
    labels: { icon: 'users' }, brand: 'Northgate Labs', web: 'northgatelabs.example',
  }),
  // ---------- decision ----------
  ig('ig5t-decision-buy', 't5IgDecision', 'paper', 'dmserif-dmsans', 'Should I Buy It Decision Infographic', ['finance', 'lifestyle'], ['mindful spending', 'shopping', 'budgeting', 'decision tree', 'money tips', 'flowchart'], {
    kicker: 'Mindful money', head: 'Should I buy it?', sub: 'A quick check before you tap pay.',
    items: ['Do you really need it?|Add it to a wish list and wait 30 days.', 'Can you afford it today?|Save for it first rather than borrow.', 'Will you use it every month?|Borrow or rent one instead.', 'Is this the best price?|Compare two other shops first.'],
    labels: { final: 'Go ahead and enjoy it!', finalSub: 'Thoughtful buys feel twice as good.' }, brand: 'Penny Wise Club', web: 'pennywise.example',
  }),
  ig('ig5t-decision-meeting', 't5IgDecision', 'midnight', 'grotesk-plex', 'Do We Need a Meeting Decision Infographic', ['business', 'humor'], ['meetings', 'productivity', 'flowchart', 'office humor', 'decision tree', 'teamwork'], {
    kicker: 'Before you book', head: 'Do we need a meeting?', sub: 'Save everyone an hour. Follow the arrows.',
    items: ['Is a decision needed today?|Share an update in the team chat instead.', 'Does it need a real discussion?|Send a short written proposal.', 'Do you know who must attend?|Work out the owner first.', 'Is there a clear agenda?|Write three bullet points, then book.'],
    labels: { final: 'Book it, keep it short', finalSub: '25 minutes, agenda attached.' }, brand: 'Northgate Labs', web: 'northgatelabs.example',
  }),
  ig('ig5t-decision-plant', 't5IgDecision', 'forest', 'fredoka-nunito', 'Is a Fern Right for You Decision Infographic', ['nature', 'lifestyle'], ['houseplants', 'plant guide', 'beginner plants', 'decision tree', 'indoor garden', 'flowchart'], {
    kicker: 'Plant matchmaker', head: 'Is a fern right for you?', sub: 'Answer four questions to find out.',
    items: ['Do you have bright, indirect light?|Try a snake plant. It copes with low light.', 'Can you water twice a week?|A succulent may suit a busy schedule.', 'Is your home humid?|Pick a pothos. It forgives dry air.', 'Are pets kept away from plants?|Choose a pet-safe calathea instead.'],
    labels: { final: 'A fern is perfect for you!', finalSub: 'Ask us for a care card in store.' }, brand: 'Leaf & Loam Plant Shop', web: 'leafandloam.example',
  }),
  ig('ig5t-decision-post', 't5IgDecision', 'coral', 'poppins-dmsans', 'Should We Post This Decision Infographic', ['marketing', 'technology'], ['social media', 'posting checklist', 'brand safety', 'flowchart', 'content tips', 'decision tree'], {
    kicker: 'Brand checklist', head: 'Should we post this?', sub: 'A two-minute check for every social post.',
    items: ['Is it useful or fun for our audience?|Rework the idea around their needs.', 'Is every fact correct?|Check it again with a reliable source.', 'Do we have rights to the image?|Use our own photo or a licensed one.', 'Is the tone kind and clear?|Ask a teammate to read it first.'],
    labels: { final: 'Hit publish!', finalSub: 'Then reply to the first comments.' }, brand: 'Brightside Media', web: 'brightside.example',
  }),
  ig('ig5t-decision-run', 't5IgDecision', 'lime', 'bebas-inter', 'Should I Run Today Decision Infographic', ['fitness'], ['running', 'training', 'rest day', 'workout', 'decision tree', 'fitness tips'], {
    kicker: 'Training check', head: 'Should I run today?', sub: 'Listen to your body before you lace up.',
    items: ['Did you sleep at least six hours?|Take an easy walk and rest.', 'Are your legs pain-free?|Swap the run for stretching or a swim.', 'Is the weather safe?|Try an indoor workout instead.', 'Have you eaten in the last few hours?|Grab a banana and wait 30 minutes.'],
    labels: { final: 'Go run, have fun!' }, brand: 'Riverside Runners', web: 'riversiderunners.example',
  }),
  // ---------- butterfly ----------
  ig('ig5t-fly-coffee', 't5IgButterfly', 'terracotta', 'dmserif-dmsans', 'Morning vs Afternoon Cafe Orders Infographic', ['food', 'business'], ['cafe', 'sales data', 'comparison chart', 'small business', 'coffee shop', 'report'], {
    kicker: 'Cafe report', head: 'Morning vs afternoon orders', sub: 'Average daily orders at Copper Kettle Coffee.',
    items: ['Latte|142|88', 'Espresso|96|41', 'Tea|38|72', 'Pastries|110|45', 'Sandwiches|24|96', 'Cakes|18|84', 'Smoothies|22|61'],
    labels: { a: 'Morning', b: 'Afternoon', sumTitle: 'Mornings bring the crowd' }, note: 'Sample data: coffee leads before noon, food and cakes after lunch.', brand: 'Copper Kettle Coffee', web: 'copperkettle.example',
  }),
  ig('ig5t-fly-city', 't5IgButterfly', 'sky', 'jakarta-jakarta', 'City vs Country Life Comparison Infographic', ['lifestyle', 'real-estate'], ['city vs country', 'lifestyle comparison', 'living costs', 'relocation', 'survey', 'butterfly chart'], {
    kicker: 'Where to live', head: 'City life vs country life', sub: 'Satisfaction scores out of 100 from a sample survey.',
    items: ['Jobs|86|54', 'Nature|38|92', 'Transport|81|46', 'Quiet|29|88', 'Culture|90|51', 'Housing costs|35|74', 'Community|57|83'],
    labels: { a: 'City', b: 'Country', sumTitle: 'A close call' }, note: 'Sample data. Country life wins on calm, the city on jobs and culture.', brand: 'Keystone Homes', web: 'keystonehomes.example',
  }),
  ig('ig5t-fly-course', 't5IgButterfly', 'royal', 'poppins-dmsans', 'Before vs After Training Results Infographic', ['education', 'business'], ['training results', 'before and after', 'course impact', 'learning', 'comparison', 'report'], {
    kicker: 'Course impact', head: 'Skills before vs after the course', sub: 'Average self-rated confidence (0–100) of 120 learners.',
    items: ['Spreadsheets|34|81', 'Presenting|41|77', 'Writing|52|74', 'Data charts|28|79', 'Teamwork|63|82', 'Planning|45|80'],
    labels: { a: 'Before', b: 'After', sumTitle: 'Confidence up across the board' }, note: 'Sample results from a fictional workplace course.', brand: 'Pathway Academy', web: 'pathwayacademy.example',
  }),
  ig('ig5t-fly-seasons', 't5IgButterfly', 'mint', 'fredoka-nunito', 'Summer vs Winter Energy Use Infographic', ['nature', 'science'], ['energy use', 'home energy', 'seasons', 'electricity', 'saving energy', 'comparison'], {
    kicker: 'Home energy', head: 'Summer vs winter energy use', sub: 'Kilowatt-hours per month in a typical sample home.',
    items: ['Heating|20|410', 'Cooling|160|5', 'Lighting|45|90', 'Hot water|120|180', 'Cooking|60|75', 'Laundry|50|65'],
    labels: { a: 'Summer', b: 'Winter', sumTitle: 'Winter costs more' }, note: 'Sample data. Heating is the single biggest seasonal change.', brand: 'Lakeview Energy Co-op', web: 'lakeviewenergy.example',
  }),
  ig('ig5t-fly-reading', 't5IgButterfly', 'blush', 'playfair-lato', 'Print vs Digital Reading Infographic', ['education', 'lifestyle'], ['reading', 'books vs ebooks', 'library', 'comparison', 'reading habits', 'survey'], {
    kicker: 'Reading survey', head: 'Print books vs e-books', sub: 'Books borrowed per 100 members, by genre.',
    items: ['Fiction|64|48', 'Mystery|38|52', 'Biography|27|14', 'Cookbooks|31|6', 'Science|18|22', 'Poetry|12|5', 'Comics|25|19'],
    labels: { a: 'Print', b: 'E-book', sumTitle: 'Print still leads' }, note: 'Sample data. Mysteries are the only genre where e-books win.', brand: 'Riverton Public Library', web: 'rivertonlibrary.example',
  }),
];
