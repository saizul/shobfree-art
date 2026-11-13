/**
 * W5-I content: comics — original strips with our own recurring cast (Mira, Theo, Sam, Ana, Bolt the robot, Pixel the
 * cat, Professor Hoot the owl). Wholesome school / science / everyday humour and short science explainers.
 */
import type { Entry } from '../catalog.ts';
import { mk, F_COMIC } from './w5i-tags.ts';

const cm = mk('comic', F_COMIC);
const IG = 'ig-post', A4 = 'a4';
// cast specs: skin,hair,shirt,style[,kind]
const MIRA = '0,2,#e11d48,2', THEO = '3,3,#16a34a,4', SAM = '1,0,#2563eb,1', ANA = '2,4,#7c3aed,5', BOLT = '0,0,#f97316,0,robot', PIXEL = '0,5,#f59e0b,0,cat', HOOT = '0,1,#8b5a2b,0,owl', KAI = '4,0,#0891b2,3', PRIYA = '2,3,#db2777,2';
const L = (a: string, b: string, o: Record<string, string> = {}) => ({ hf: 'bangers', hw: '400', bf: 'patrick-hand', a, b, ...o });
const T = ['comic book', 'graphic story', 'speech bubbles', 'original characters', 'funny comic', 'english'];

export const W5I_COMIC: Entry[] = [
  // ---------- 2×2 square strips ----------
  cm('cm5i-homework-robot', 'i5ComicGrid', 'sky', 'fredoka-nunito', 'Homework Helper Robot Comic Strip', ['humor', 'education', 'technology'], ['four panel comic', '2x2 comic', 'robot', 'homework', 'math joke', 'school comic', ...T], {
    head: 'Bolt Helps With Homework', sub: 'A four-panel strip',
    items: ['home; A:happy; B:calm; A>Bolt, can you help me with maths?; B>Of course. Show me.', 'home; A:think; B:wow; A>What is seven times eight?; B?Hmm…', 'plain; B:grin:up; B!FIFTY-SIX!', 'home; A:smirk; B:sad; A>Great! Now explain how.; B>…Can I phone a friend?'],
    labels: L(SAM, BOLT), brand: 'Comics by Room 12',
  }, IG),
  cm('cm5i-gravity-cat', 'i5ComicGrid', 'sunshine', 'fredoka-nunito', 'Pixel the Cat Tests Gravity Comic', ['humor', 'science', 'kids'], ['four panel comic', 'cat comic', 'gravity', 'physics joke', 'science humour', 'pet comic', ...T], {
    head: 'Pixel Tests Gravity', sub: 'Science, one cup at a time',
    items: ['home; A:think; B:smirk; A>Why do things always fall down?; B?Let me check…', 'home; B:grin:point; #Pixel runs an experiment.; B>Test number one: the pencil.', 'home; A:wow; B:happy; A>It fell! Again!; B>Gravity confirmed. Forty times.', 'home; A:cross; B:calm; A>Pixel, that was my cup!; B>Science needs sacrifices.'],
    labels: L(ANA, PIXEL, { page: '#fff8e1' }), brand: 'Pixel & Friends',
  }, IG),
  cm('cm5i-library-owl', 'i5ComicGrid', 'forest', 'dmserif-dmsans', 'Professor Hoot at the Library Comic', ['humor', 'education', 'kids'], ['four panel comic', 'library', 'reading', 'owl comic', 'books', 'school comic', ...T], {
    head: 'Quiet, Please!', sub: 'Professor Hoot runs the library',
    items: ['class; A:happy; B:calm; A>Do you have books about owls?; B>Shelf three. Top row.', 'class; A:grin; B:happy; A>And books about night time?; B>Shelf three again.', 'class; A:think; B:smirk; A>Why is everything on shelf three?; B>That is my favourite shelf.', 'night; B:grin:up; B!Who-o-o reads at night? I do!'],
    labels: L(THEO, HOOT, { page: '#f3efe4' }), brand: 'Northgate School Comics Club',
  }, IG),
  cm('cm5i-patient-seed', 'i5ComicGrid', 'mint', 'poppins-dmsans', 'The Patient Seed Gardening Comic', ['humor', 'nature', 'kids'], ['four panel comic', 'gardening', 'plants', 'patience', 'growing seeds', 'nature comic', ...T], {
    head: 'Grow, Little Seed!', sub: 'A lesson in patience',
    items: ['park; A:happy; A>I planted a sunflower seed!', 'park; A:think; A?Is it growing yet?', 'night; A:sad; #Three hours later…; A>Still nothing.', 'sky; A:wow:up; B:calm; #Three weeks later…; A!IT GREW!; B>Water and time!'],
    labels: L(MIRA, HOOT), brand: 'Sunnyfield Garden Club',
  }, IG),
  cm('cm5i-pizza-fractions', 'i5ComicGrid', 'coral', 'fredoka-nunito', 'Pizza Fractions Maths Comic Strip', ['humor', 'education', 'food'], ['four panel comic', 'fractions', 'pizza', 'math comic', 'maths humour', 'sharing', ...T], {
    head: 'Fair Share Pizza', sub: 'Fractions are delicious',
    items: ['home; A:happy; B:grin; A>Let’s share the pizza in half.; B>Deal!', 'home; A:think; B:wow; A>Wait, Theo is coming too.; B>Then we cut it in thirds.', 'home; A:wow; B:sad; #Ding dong!; A>Five friends now!; B>Fifths, then.', 'home; A:smirk; B:calm; A>So who gets the biggest slice?; B>The person who knows fractions.'],
    labels: L(KAI, PRIYA), brand: 'Maths Comics · Room 4',
  }, IG),
  // ---------- 3 tall panels ----------
  cm('cm5i-monday-alarm', 'i5ComicRow', 'dusk', 'poppins-dmsans', 'Monday Morning Alarm Comic Strip', ['humor', 'lifestyle', 'kids'], ['three panel comic', 'monday', 'alarm clock', 'morning', 'school morning', 'relatable', ...T], {
    head: 'Monday Again', sub: 'A three-panel strip',
    items: ['night; A:calm; A?Five more minutes…', 'home; A:wow; B:grin; B!BEEP BEEP BEEP!', 'home; A:smirk; B:sad; A>Bolt, you are not an alarm clock.; B>I am today.'],
    labels: L(THEO, BOLT), brand: 'Bolt & Theo',
  }, IG),
  cm('cm5i-recycle-sort', 'i5ComicRow', 'emerald', 'jakarta-jakarta', 'Sorting the Recycling Comic Strip', ['humor', 'nature', 'education'], ['three panel comic', 'recycling', 'environment', 'eco', 'earth day', 'sorting waste', ...T], {
    head: 'Sort It Out', sub: 'Recycling with Bolt',
    items: ['park; A:happy; B:calm; A>Paper goes in the blue bin.; B>Noted.', 'park; A:think; B:wow; A>Plastic goes in the yellow one.; B>Noted.', 'park; A:wow; B:grin; A>Bolt, don’t sort yourself!; B>I am metal. Recycle me later.'],
    labels: L(ANA, BOLT), brand: 'Green Team Comics',
  }, IG),
  cm('cm5i-cloud-rain', 'i5ComicRow', 'sky', 'fredoka-nunito', 'Where Does Rain Come From Comic', ['humor', 'science', 'kids'], ['three panel comic', 'rain', 'weather', 'water cycle', 'science joke', 'clouds', ...T], {
    head: 'Rainy Day Question', sub: 'Professor Hoot explains',
    items: ['sky; A:think; B:calm; A>Where does rain come from?; B>From clouds full of water drops.', 'sky; A:wow; B:happy; A>So clouds are sky puddles?; B>Floating puddles, yes.', 'sky; A:grin:up; B:smirk; A!I want to jump in one!; B>Bring an umbrella.'],
    labels: L(SAM, HOOT), brand: 'Weather Watch Club',
  }, IG),
  cm('cm5i-spelling-bee', 'i5ComicRow', 'royal', 'poppins-dmsans', 'Spelling Bee Stage Fright Comic', ['humor', 'education', 'kids'], ['three panel comic', 'spelling bee', 'stage fright', 'competition', 'confidence', 'school event', ...T], {
    head: 'The Big Spelling Bee', sub: 'Deep breaths, Mira',
    items: ['stage; A:wow; A?Everyone is watching…', 'stage; A:think; #Your word is: BRAVE.; A>B… R… A… V… E.', 'stage; A:grin:up; A!BRAVE! I did it!'],
    labels: L(MIRA, THEO), brand: 'Harbourview Primary Comics',
  }, IG),
  // ---------- single-panel gags ----------
  cm('cm5i-gag-night-class', 'i5ComicGag', 'royal', 'playfair-lato', 'Owl Night School Cartoon', ['humor', 'education'], ['single panel comic', 'gag cartoon', 'owl', 'night school', 'one panel', 'cartoon caption', ...T], {
    items: ['night; A:calm; A>Class begins at midnight. Don’t be early.'], quote: 'Professor Hoot never had a problem with late students.',
    labels: L(HOOT, SAM, { cf: 'architects-daughter' }), brand: '— Hoot Comics',
  }, IG),
  cm('cm5i-gag-robot-charge', 'i5ComicGag', 'midnight', 'grotesk-plex', 'Robot Needs a Recharge Cartoon', ['humor', 'technology'], ['single panel comic', 'gag cartoon', 'robot', 'battery', 'tired', 'tech humour', ...T], {
    items: ['home; A:calm; A?Battery at 3 %. Must… find… socket.'], quote: '“I’m not lazy. I’m in low-power mode.”',
    labels: L(BOLT, SAM, { cf: 'patrick-hand' }), brand: '— Bolt the Robot',
  }, IG),
  cm('cm5i-gag-cat-keyboard', 'i5ComicGag', 'paper', 'dmserif-dmsans', 'Cat on the Keyboard Cartoon', ['humor', 'lifestyle'], ['single panel comic', 'gag cartoon', 'cat', 'working from home', 'keyboard', 'pet humour', ...T], {
    items: ['home; A:smirk; A>I sent your email. It said jjjjjjjjkkkk.'], quote: 'Pixel has started helping with the office work.',
    labels: L(PIXEL, MIRA, { cf: 'architects-daughter' }), brand: '— Pixel & Friends',
  }, IG),
  cm('cm5i-gag-board', 'i5ComicGag', 'forest', 'fredoka-nunito', 'Show Your Working Maths Cartoon', ['humor', 'education'], ['single panel comic', 'gag cartoon', 'maths', 'teacher', 'show your working', 'classroom humour', ...T], {
    items: ['class; A:grin:point; A>I showed my working. It’s working very hard.'], quote: 'Sam takes instructions very literally.',
    labels: L(SAM, HOOT, { cf: 'patrick-hand' }), brand: '— Room 12 Comics',
  }, IG),
  // ---------- A4 six-panel pages ----------
  cm('cm5i-page-volcano', 'i5ComicPage', 'crimson', 'fredoka-nunito', 'Science Fair Volcano Comic Page', ['humor', 'science', 'education'], ['comic page', 'six panel comic', 'science fair', 'volcano', 'experiment', 'a4 comic', ...T], {
    head: 'The Science Fair Volcano', sub: 'Starring Mira, Theo and Bolt',
    items: ['lab; A:happy; B:grin; A>Our volcano is ready!; B>Baking soda: check.', 'lab; A:think; B:wow; A>How much vinegar?; B>The recipe says one cup.', 'lab; A:smirk; B:happy; A>Let’s add two. For science.; B>For science!', 'plain; A:wow; B:wow; A!WHOOSH!', 'lab; A:sad; B:calm; A>The judges are covered in foam.; B>But they look impressed.', 'stage; A:grin:up; B:grin; #First prize: Most Exciting Project!; A>Next year: three cups!'],
    labels: L(MIRA, THEO), brand: 'Westbrook Academy Comics Club',
  }, A4),
  cm('cm5i-page-robot-school', 'i5ComicPage', 'sky', 'jakarta-jakarta', 'First Day at School Robot Comic Page', ['humor', 'education', 'technology'], ['comic page', 'six panel comic', 'first day of school', 'robot', 'new student', 'friendship', ...T], {
    head: 'Bolt’s First Day', sub: 'A new student joins Room 12',
    items: ['class; A:happy; B:calm; A>Class, meet our new student.; B>Hello. I am Bolt.', 'class; A:wow; B:happy; A>Can you do maths?; B>Very fast.', 'class; A:think; B:grin; A>Can you draw?; B>Only straight lines.', 'park; A:grin; B:sad; A>Can you play tag?; B>I am… very slow.', 'park; A:calm; B:happy; A>That’s okay. You can be the referee.; B>Beep! Fair play!', 'class; A:happy; B:grin:up; #At home time…; B!Best. Day. Ever.'],
    labels: L(ANA, BOLT), brand: 'Room 12 Comics',
  }, A4),
  cm('cm5i-page-space-camp', 'i5ComicPage', 'midnight', 'grotesk-plex', 'Space Camp Adventure Comic Page', ['humor', 'science', 'kids'], ['comic page', 'six panel comic', 'space', 'astronaut', 'planets', 'space camp', ...T], {
    head: 'Space Camp', sub: 'Mission: find the snacks',
    items: ['space; A:wow; B:calm; A>We’re really in space!; B>Pretend space. But still.', 'space; A:think; B:happy; A>Which planet is that?; B>Saturn. Look at the rings.', 'space; A:grin; B:smirk; A>Can we land there?; B>No ground. It’s mostly gas.', 'space; A:sad; B:calm; A>Where do astronauts eat?; B>Very carefully.', 'plain; A:wow; B:grin; A!My sandwich is floating!', 'space; A:happy; B:happy; #Mission complete.; A>Best camp in the galaxy!'],
    labels: L(KAI, HOOT), brand: 'Lakeview Space Club',
  }, A4),
  cm('cm5i-page-library-book', 'i5ComicPage', 'terracotta', 'dmserif-dmsans', 'The Lost Library Book Comic Page', ['humor', 'education', 'kids'], ['comic page', 'six panel comic', 'library book', 'lost and found', 'reading', 'mystery', ...T], {
    head: 'The Case of the Lost Book', sub: 'A mystery in six panels',
    items: ['home; A:wow; B:calm; A>My library book is gone!; B>When did you last see it?', 'home; A:think; B:smirk; A>In my bag. Or my bed?; B?Suspicious.', 'class; A:sad; B:happy; A>Not in class either.; B>Check the reading corner.', 'park; A:think; B:calm; A>Not under the bench…; B>Hmm.', 'home; A:cross; B:grin; A>PIXEL!; B>I was reading it. Chapter nine.', 'home; A:happy; B:calm; #Mystery solved.; A>Fine. But no spoilers!'],
    labels: L(PRIYA, PIXEL), brand: 'Riverside Elementary Readers',
  }, A4),
  // ---------- splash pages ----------
  cm('cm5i-splash-moon', 'i5ComicSplash', 'royal', 'poppins-dmsans', 'Moon Mission Splash Page Comic', ['humor', 'science', 'kids'], ['comic page', 'splash page', 'moon', 'space mission', 'astronaut', 'adventure comic', ...T], {
    head: 'Mission to the Moon', items: ['space; A:grin:up; B:happy; A!Three… two… one… LIFT OFF!; B>Seat belts on!', 'space; A:wow; A>The Earth looks tiny!', 'night; A:think; A?Is the Moon made of cheese?', 'space; A:grin; B:calm; B>Rock. Mostly rock.'],
    labels: L(MIRA, BOLT), brand: 'Moonbase Comics · Issue 1',
  }, A4),
  cm('cm5i-splash-bake', 'i5ComicSplash', 'candy', 'fredoka-nunito', 'The Great Bake Experiment Splash Comic', ['humor', 'food', 'science'], ['comic page', 'splash page', 'baking', 'kitchen science', 'cake', 'recipe', ...T], {
    head: 'The Great Bake Experiment', items: ['home; A:grin; B:wow; A>Baking is just chemistry you can eat!; B>Is the oven on?', 'home; A:think; A>Flour, eggs, sugar…', 'home; A:wow; A!It rose!', 'home; A:happy; B:grin; B>Ten out of ten. More please.'],
    labels: L(ANA, THEO), brand: 'Kitchen Lab Comics',
  }, A4),
  cm('cm5i-splash-sports', 'i5ComicSplash', 'lime', 'grotesk-plex', 'Sports Day Relay Race Splash Comic', ['humor', 'fitness', 'kids'], ['comic page', 'splash page', 'sports day', 'relay race', 'teamwork', 'school sports', ...T], {
    head: 'Sports Day Showdown', items: ['park; A:grin:up; B:happy; A!Pass the baton!; B>Go, go, go!', 'park; A:wow; A>Faster than ever!', 'park; A:sad; A>Oops… dropped it.', 'park; A:happy; B:grin; B>We still finished together!'],
    labels: L(SAM, KAI), brand: 'Oakridge Sports Comics',
  }, A4),
  cm('cm5i-splash-museum', 'i5ComicSplash', 'ivory', 'cinzel-garamond', 'Night at the School Museum Comic', ['humor', 'education', 'kids'], ['comic page', 'splash page', 'museum', 'history', 'school trip', 'mystery', ...T], {
    head: 'Night at the School Museum', items: ['night; A:wow; B:calm; A>Did that statue just move?; B>Statues don’t move, Theo.', 'night; A:think; A?It’s holding a torch now…', 'stage; A:wow; A!AAAH!', 'class; A:smirk; B:grin; B>Surprise! It’s the history club play!'],
    labels: L(THEO, HOOT), brand: 'History Club Comics',
  }, A4),
  // ---------- explainers ----------
  cm('cm5i-explain-water-cycle', 'i5ComicExplain', 'ocean', 'poppins-dmsans', 'Water Cycle Explained Science Comic', ['science', 'education', 'kids'], ['educational comic', 'science comic', 'water cycle', 'evaporation', 'condensation', 'precipitation', ...T], {
    kicker: 'Science explained', head: 'The Water Cycle with Professor Hoot',
    items: ['sky; A:calm; B:think; A>The sun warms the sea.; B>Then what?', 'sky; A:happy; B:wow; A>Water rises as vapour.; B>Invisible water!', 'sky; A:calm; B:happy; A>High up, it cools into clouds.; B>Cloud puddles!', 'park; A:grin; B:grin:up; A>Then it rains, and starts again.; B!Round and round!'],
    labels: L(HOOT, SAM, { facts: 'Evaporation: heat from the sun turns liquid water into water vapour.|The vapour rises. Warm air carries it high into the sky.|Condensation: cold air turns vapour into tiny drops that form clouds.|Precipitation: heavy drops fall as rain, snow or hail and flow back to rivers and seas.' }), brand: 'Science Comics · Grade 3',
  }, A4),
  cm('cm5i-explain-photosynthesis', 'i5ComicExplain', 'mint', 'jakarta-jakarta', 'How Plants Make Food Science Comic', ['science', 'nature', 'education'], ['educational comic', 'science comic', 'photosynthesis', 'plants', 'biology', 'leaves', ...T], {
    kicker: 'Biology in pictures', head: 'How Do Plants Eat?',
    items: ['park; A:think; B:calm; A>Plants don’t have mouths.; B>They make their own food.', 'sky; A:wow; B:happy; A>From sunshine?; B>Sunlight is the energy.', 'park; A:think; B:calm; A>What else?; B>Water and air.', 'park; A:grin; B:grin; A>And they give us oxygen!; B>Exactly.'],
    labels: L(MIRA, HOOT, { facts: 'Plants make sugar for energy in their leaves. This is called photosynthesis.|Leaves contain chlorophyll, a green substance that captures sunlight.|Roots take in water, and leaves take in carbon dioxide from the air.|Plants release oxygen, the gas people and animals need to breathe.' }), brand: 'Science Comics · Grade 4',
  }, A4),
  cm('cm5i-explain-magnets', 'i5ComicExplain', 'sunshine', 'grotesk-plex', 'How Magnets Work Science Comic', ['science', 'education', 'technology'], ['educational comic', 'science comic', 'magnets', 'magnetism', 'physics', 'forces', ...T], {
    kicker: 'Physics explained', head: 'The Mystery of Magnets',
    items: ['lab; A:wow; B:calm; A>The paper clip jumped!; B>Magnets pull iron.', 'lab; A:think; B:happy; A>What about this coin?; B>Not every metal sticks.', 'lab; A:cross; B:smirk; A>These two push apart!; B>Same poles repel.', 'lab; A:grin; B:grin; A>And opposites attract!; B>Like us.'],
    labels: L(ANA, BOLT, { facts: 'A magnet pulls on objects made of iron, nickel or cobalt.|Many metals, such as copper and aluminium, are not magnetic.|Every magnet has a north and a south pole. Two like poles push apart.|A north pole and a south pole pull together. Earth itself is a giant magnet.' }), brand: 'Science Comics · Grade 5',
  }, A4),
  cm('cm5i-explain-seasons', 'i5ComicExplain', 'dusk', 'poppins-dmsans', 'Why We Have Seasons Science Comic', ['science', 'education', 'nature'], ['educational comic', 'science comic', 'seasons', 'earth tilt', 'astronomy', 'summer and winter', ...T], {
    kicker: 'Astronomy explained', head: 'Why Do We Have Seasons?',
    items: ['space; A:think; B:calm; A>Is summer when Earth is closer to the sun?; B>Good guess, but no.', 'space; A:wow; B:happy; A>Then why?; B>Earth is tilted.', 'space; A:think; B:calm; A>Tilted toward the sun…; B>…means more direct light.', 'sky; A:grin; B:grin; A>So that’s summer!; B>Correct!'],
    labels: L(KAI, HOOT, { facts: 'Earth travels around the sun once a year, on a path called its orbit.|Earth’s axis is tilted, so it leans about 23 degrees to one side.|When your half of Earth tilts toward the sun, sunlight is stronger and days are longer.|When your half tilts away, sunlight is weaker. That is winter.' }), brand: 'Science Comics · Grade 5',
  }, A4),
];
