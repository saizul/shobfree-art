/** W5-I content: lesson plans, unit plans, teacher planners, class timetables and term overviews. Original copy, fictional schools. */
import type { Entry } from '../catalog.ts';
import { mk, F_LP, F_TT } from './w5i-tags.ts';

const lp = mk('lesson-plan', F_LP, 'a4');
const lpL = mk('lesson-plan', F_LP, 'a4-landscape');
const tt = mk('lesson-plan', [...F_TT, 'lesson plan'], 'a4-landscape');
const ttP = mk('lesson-plan', [...F_TT, 'lesson plan'], 'a4');

/** Classic plan helper. */
const classic = (id: string, pal: string, fonts: string, title: string, topics: string[], extra: string[], o: {
  head: string, sub: string, info: string, obj: string[], mat: string, vocab?: string, proc: string, assess: string, diff: string, hw: string, brand?: string;
}) => lp(id, 'i5LpClassic', pal, fonts, title, topics, ['lesson plan template', 'objectives', 'procedure', ...extra], {
  head: o.head, sub: o.sub, items: o.obj, brand: o.brand,
  labels: { info: o.info, mat: o.mat, ...(o.vocab ? { vocab: o.vocab } : {}), proc: o.proc, assess: o.assess, diff: o.diff, hw: o.hw },
});

const WEEK5 = 'Monday|Tuesday|Wednesday|Thursday|Friday';

export const W5I_PLAN: Entry[] = [
  // ---------- classic lesson plans (A4) ----------
  classic('lp5i-classic-fractions', 'sky', 'poppins-dmsans', 'Fractions Lesson Plan', ['education'], ['math lesson plan', 'fractions', 'grade 3'], {
    head: 'Introducing Fractions', sub: 'Maths · Grade 3 · Unit 6, Lesson 1', info: 'Teacher: Ms. Lena Park|Class: 3B|Date: ____________|Duration: 50 minutes',
    obj: ['Explain that a fraction names equal parts of a whole', 'Read and write unit fractions such as 1/2, 1/3 and 1/4', 'Shade shapes to show a given fraction'],
    mat: 'Paper circles and strips|Coloured pencils|Fraction wall poster|Exit-ticket slips', vocab: 'fraction|whole|equal parts|numerator|denominator',
    proc: 'Warm-up: sharing a pizza|5|Pupils discuss fair ways to share one pizza between two, three and four friends.;Teach: equal parts|15|Model folding paper circles into halves and quarters, introduce numerator and denominator.;Guided practice|15|In pairs, fold and label paper strips, then build a class fraction wall.;Independent task|10|Shade shapes on the worksheet to match the fractions shown.;Exit ticket|5|Draw a shape and shade one third of it.',
    assess: 'Exit ticket, listen for correct use of numerator and denominator during pair work.', diff: 'Support: pre-folded strips. Stretch: find two fractions that are equal.', hw: 'Find three things at home cut into equal parts and draw them.', brand: 'Brookside Primary',
  }),
  classic('lp5i-classic-persuasive', 'terracotta', 'dmserif-dmsans', 'Persuasive Writing Lesson Plan', ['education'], ['english lesson plan', 'persuasive writing', 'grade 5', 'literacy'], {
    head: 'Writing to Persuade', sub: 'English · Grade 5 · Opinion writing', info: 'Teacher: Mr. Omar Reyes|Class: 5R|Date: ____________|Duration: 60 minutes',
    obj: ['Identify persuasive techniques in a short text', 'Plan an argument with a clear opinion and three reasons', 'Write a persuasive paragraph using linking words'],
    mat: 'Sample letter to the head teacher|Highlighters|Planning frame|Linking words mat', vocab: 'opinion|evidence|counter-argument|rhetorical question',
    proc: 'Hook: the great debate|8|Should homework be banned? Pupils move to agree or disagree corners and give one reason.;Read and spot|12|Highlight persuasive devices in the sample letter and share findings.;Model planning|10|Teacher thinks aloud while filling the planning frame.;Plan and write|25|Pupils plan and draft their own persuasive paragraph.;Share|5|Two volunteers read aloud, class gives a star and a wish.',
    assess: 'Check paragraphs for opinion, reasons and at least two linking words.', diff: 'Sentence starters for support, stretch pupils add a counter-argument.', hw: 'Finish your paragraph and read it to someone at home.', brand: 'Hillcrest School',
  }),
  classic('lp5i-classic-photosynthesis', 'forest', 'grotesk-plex', 'Photosynthesis Science Lesson Plan', ['education', 'science'], ['science lesson plan', 'photosynthesis', 'grade 7', 'biology'], {
    head: 'How Plants Make Food', sub: 'Science · Grade 7 · Biology', info: 'Teacher: Dr. Asha Menon|Class: 7 Sci 2|Date: ____________|Duration: 55 minutes',
    obj: ['Describe photosynthesis as a word equation', 'Name the inputs and outputs of photosynthesis', 'Explain why leaves are adapted to capture light'],
    mat: 'Pondweed and test tube|Lamp|Leaf samples and hand lenses|Equation card sort', vocab: 'chlorophyll|glucose|carbon dioxide|oxygen|stomata',
    proc: 'Starter: mystery mass|7|Where does a tree’s mass come from? Pupils vote and justify.;Demonstration|13|Pondweed under a lamp releases bubbles, pupils count bubbles at two distances.;Card sort|12|Groups build the word equation from cards.;Leaf study|15|Examine leaves with hand lenses and label adaptations.;Plenary|8|Quick quiz on inputs and outputs.',
    assess: 'Mini quiz, group equation checked before moving on.', diff: 'Support: partly completed equation. Stretch: write the balanced symbol equation.', hw: 'Explain photosynthesis to a younger student in five sentences.', brand: 'Riverton Middle School',
  }),
  classic('lp5i-classic-mapskills', 'ocean', 'jakarta-jakarta', 'Map Skills Geography Lesson Plan', ['education', 'travel'], ['geography lesson plan', 'map skills', 'compass', 'grade 4'], {
    head: 'Finding Our Way: Map Skills', sub: 'Geography · Grade 4', info: 'Teacher: Mrs. Ruth Adeyemi|Class: 4A|Date: ____________|Duration: 45 minutes',
    obj: ['Use the four compass points to give directions', 'Read simple map symbols using a key', 'Locate places on a grid map'],
    mat: 'School grounds map|Compasses|Map symbol cards|Treasure hunt clues',
    proc: 'Warm-up: Simon says compass|5|Pupils turn to face north, south, east and west on command.;Teach: keys and symbols|10|Match symbols to features on a local map.;Grid references|10|Find squares like B3 on the board map.;Treasure hunt|15|Teams follow compass clues around the playground.;Reflect|5|What made the clues easy or hard to follow?',
    assess: 'Teams record each found location, teacher checks accuracy.', diff: 'Picture clues for support, eight-point compass for stretch.', hw: 'Draw a map of your bedroom with a key.', brand: 'Compass Rose Primary',
  }),
  classic('lp5i-classic-music-rhythm', 'dusk', 'poppins-dmsans', 'Rhythm and Beat Music Lesson Plan', ['education', 'music'], ['music lesson plan', 'rhythm', 'beat', 'grade 2'], {
    head: 'Feel the Beat', sub: 'Music · Grade 2 · Rhythm', info: 'Teacher: Mr. Theo Lindqvist|Class: 2C|Date: ____________|Duration: 40 minutes',
    obj: ['Keep a steady beat with body percussion', 'Tell the difference between beat and rhythm', 'Clap simple rhythm patterns from cards'],
    mat: 'Hand drums and shakers|Rhythm cards|Recorded marching song', vocab: 'beat|rhythm|tempo|pattern',
    proc: 'Warm-up march|5|March in place to the song, changing tempo with the music.;Beat vs rhythm|10|Pat the beat on knees while saying the words of a rhyme.;Echo clapping|10|Teacher claps a pattern, class echoes.;Card patterns|10|Small groups perform rhythm cards on instruments.;Cool down|5|Pass the beat around the circle quietly.',
    assess: 'Observe each group keeping time with their card.', diff: 'Simpler two-beat cards, leaders create their own pattern.', hw: 'Find the beat in your favourite song by tapping along.', brand: 'Melody Lane School',
  }),
  classic('lp5i-classic-coding', 'lime', 'grotesk-plex', 'Introduction to Algorithms Lesson Plan', ['education', 'technology'], ['computing lesson plan', 'coding', 'algorithms', 'grade 3', 'unplugged'], {
    head: 'Algorithms Unplugged', sub: 'Computing · Grade 3', info: 'Teacher: Ms. Priya Nair|Class: 3 Owls|Date: ____________|Duration: 45 minutes',
    obj: ['Explain that an algorithm is a set of clear steps', 'Write an algorithm for an everyday task', 'Find and fix a bug in a set of instructions'],
    mat: 'Floor grid mat|Arrow cards|Robot hat|Sandwich-making props', vocab: 'algorithm|sequence|bug|debug',
    proc: 'Hook: robot teacher|7|Teacher follows pupils’ instructions to make a sandwich exactly as said.;Teach: clear steps|8|Discuss why instructions need to be precise and in order.;Grid game|15|Pupils use arrow cards to guide a classmate robot across the grid.;Debug challenge|10|Find the mistake in three printed algorithms.;Share|5|What is one bug you fixed today?',
    assess: 'Pairs show a working algorithm on the grid.', diff: 'Fewer squares for support, loops for stretch.', hw: 'Write the algorithm for brushing your teeth.', brand: 'Circuit Park Primary',
  }),
  classic('lp5i-classic-history-castles', 'ivory', 'playfair-lato', 'Medieval Castles History Lesson Plan', ['education', 'retro'], ['history lesson plan', 'castles', 'middle ages', 'grade 4'], {
    head: 'Life in a Medieval Castle', sub: 'History · Grade 4', info: 'Teacher: Mr. Hugo Bennett|Class: 4K|Date: ____________|Duration: 50 minutes',
    obj: ['Name the main parts of a castle and their purpose', 'Describe the jobs of people who lived in a castle', 'Use a picture source to ask historical questions'],
    mat: 'Castle cross-section poster|Job role cards|Picture sources|Sticky notes', vocab: 'keep|moat|drawbridge|portcullis',
    proc: 'Starter: what do you see?|8|Study a castle picture and write questions on sticky notes.;Castle tour|12|Label the parts of a castle on the cross-section.;Who lived here?|15|Groups read job cards and act out a day in the castle.;Defend it!|10|Design one new defence and explain how it works.;Plenary|5|Answer one of the starter questions.',
    assess: 'Labelled diagram and group explanation.', diff: 'Word bank for labels, extra source for stretch.', hw: 'Design a family coat of arms.', brand: 'Kingsbridge School',
  }),
  classic('lp5i-classic-pe-balance', 'mint', 'jakarta-jakarta', 'Balance and Coordination PE Lesson Plan', ['education', 'fitness'], ['pe lesson plan', 'physical education', 'balance', 'grade 1'], {
    head: 'Balance Champions', sub: 'Physical Education · Grade 1', info: 'Teacher: Coach Dana Wells|Class: 1 Robins|Date: ____________|Duration: 40 minutes',
    obj: ['Hold a balance on one foot for five seconds', 'Move along a low beam with control', 'Work safely with a partner'],
    mat: 'Low beams and mats|Bean bags|Cones|Music player',
    proc: 'Warm-up: animal moves|6|Move like a flamingo, frog and crab around the hall.;Statue balances|8|Freeze in a balance when the music stops.;Beam walk|12|Walk forwards and sideways along the beam carrying a bean bag.;Partner mirror|9|Copy your partner’s balance shapes.;Cool down|5|Slow stretches and deep breaths.',
    assess: 'Observe control and safe landing during beam walk.', diff: 'Hand support for some, eyes-closed balances for stretch.', hw: 'Show your family your best balance.', brand: 'Sunrise Primary',
  }),
  classic('lp5i-classic-spanish', 'coral', 'fredoka-nunito', 'Spanish Greetings Language Lesson Plan', ['education'], ['language lesson plan', 'spanish', 'greetings', 'grade 3', 'world languages'], {
    head: 'Hola! Greetings in Spanish', sub: 'World Languages · Grade 3', info: 'Teacher: Sra. Carmen Ortiz|Class: 3 Sun|Date: ____________|Duration: 35 minutes',
    obj: ['Greet someone and say goodbye in Spanish', 'Ask and answer “¿Cómo te llamas?”', 'Use the correct greeting for the time of day'],
    mat: 'Greeting flashcards|Puppets|Clock picture cards|Name badges', vocab: 'hola|adiós|buenos días|buenas noches|me llamo',
    proc: 'Song|5|Sing a greetings song with actions.;Teach phrases|8|Introduce phrases with flashcards and puppets.;Circle practice|8|Pass the puppet and greet the next person.;Time of day game|9|Show a clock card, pupils choose the right greeting.;Goodbye|5|Each pupil says goodbye and their name.',
    assess: 'Listen to each pupil during circle practice.', diff: 'Picture prompts, stretch pupils ask how someone feels.', hw: 'Greet your family in Spanish at breakfast.', brand: 'Mosaic Elementary',
  }),
  // ---------- six-card plans (A4 landscape) ----------
  lpL('lp5i-cards-volcanoes', 'i5LpCards', 'crimson', 'oswald-sourcesans', 'Volcanoes Six-Step Lesson Plan', ['education', 'science'], ['lesson plan template', 'science', 'volcanoes', 'grade 4', 'one-page lesson plan'], {
    head: 'Volcanoes: Six-Step Lesson', sub: 'Science · Grade 4 · 60 minutes', brand: 'Ridgeview School', items: ['Explain why volcanoes erupt', 'Label the parts of a volcano'],
    labels: { info: 'Teacher: Mr. Felix Grant|Class: 4G|Date: ________', cards: 'Hook|5|Play the sound of an eruption with eyes closed. What could it be?|lucide:ear;Explore|10|Groups handle pumice and basalt and describe what they notice.|lucide:search;Teach|15|Model the layers inside a volcano with a cut-away diagram.|lucide:presentation;Practise|15|Label the volcano worksheet and add arrows to show magma moving.|lucide:pencil;Check|10|Thumbs up or down quiz: true or false volcano facts.|lucide:circle-check;Reflect|5|Write one question you still have on a sticky note.|lucide:message-circle' },
  }),
  lpL('lp5i-cards-poetry', 'i5LpCards', 'lavender', 'playfair-lato', 'Poetry Writing Lesson Plan', ['education'], ['lesson plan template', 'poetry', 'creative writing', 'grade 5', 'english'], {
    head: 'Writing Senses Poems', sub: 'English · Grade 5 · 50 minutes', brand: 'Willow Bend School', items: ['Use the five senses to write vivid imagery'],
    labels: { info: 'Teacher: Ms. Ivy Thornton|Class: 5W|Date: ________', cards: 'Hook|5|Pass round a mystery bag, describe the object without looking.|lucide:hand;Read|8|Read a short senses poem aloud twice and underline sense words.|lucide:book-open;Collect|10|Brainstorm words for each sense about a rainy day.|lucide:list;Draft|15|Write a five-line poem, one line per sense.|lucide:pen-line;Polish|7|Swap with a partner and replace one plain word.|lucide:sparkles;Perform|5|Volunteers read their poems with expression.|lucide:mic' },
  }),
  lpL('lp5i-cards-money', 'i5LpCards', 'mint', 'jakarta-jakarta', 'Counting Money Lesson Plan', ['education', 'finance'], ['lesson plan template', 'math', 'money', 'grade 2', 'coins'], {
    head: 'Counting Coins at the Class Shop', sub: 'Maths · Grade 2 · 45 minutes', brand: 'Penny Lane Primary', items: ['Count mixed coins up to one dollar'],
    labels: { info: 'Teacher: Mr. Sam Okafor|Class: 2M|Date: ________', cards: 'Warm-up|5|Count in fives and tens as a class.|lucide:hash;Show|8|Display coins and sort them by value.|lucide:coins;Model|8|Count a handful of coins, starting with the largest.|lucide:presentation;Shop|15|Pupils buy items at the class shop using play money.|lucide:shopping-basket;Check|6|Each pair records two purchases and their totals.|lucide:clipboard-check;Wrap up|3|Share the trickiest total of the day.|lucide:party-popper' },
  }),
  lpL('lp5i-cards-kindness', 'i5LpCards', 'blush', 'fredoka-nunito', 'Kindness Wellbeing Lesson Plan', ['education', 'health', 'kids'], ['lesson plan template', 'wellbeing', 'kindness', 'sel', 'grade 1'], {
    head: 'The Kindness Ripple', sub: 'Wellbeing · Grade 1 · 30 minutes', brand: 'Bluebell Primary', items: ['Recognise how kind acts make others feel'],
    labels: { info: 'Teacher: Mrs. Hana Sato|Class: 1 Bees|Date: ________', cards: 'Circle time|5|Drop a pebble into water and watch the ripples spread.|lucide:droplets;Story|6|Read a short story about a kind classmate.|lucide:book-heart;Talk|5|How did each character feel? Show it with faces.|lucide:party-popper;Plan|6|Choose one kind act to do today.|lucide:heart-handshake;Make|5|Decorate a kindness paper heart for the wall.|lucide:scissors;Reflect|3|Clap for one kind thing someone did.|lucide:hand-heart' },
  }),
  lpL('lp5i-cards-electricity', 'i5LpCards', 'midnight', 'grotesk-plex', 'Simple Circuits Lesson Plan', ['education', 'science', 'technology'], ['lesson plan template', 'electricity', 'circuits', 'grade 6', 'science'], {
    head: 'Build a Simple Circuit', sub: 'Science · Grade 6 · 60 minutes', brand: 'Voltaire Middle School', items: ['Build a working series circuit', 'Explain why a circuit must be complete'],
    labels: { info: 'Teacher: Mr. Jonah Price|Class: 6 Sci|Date: ________', cards: 'Safety|5|Review the rules for batteries and wires.|lucide:shield-check;Predict|8|Which drawings show a bulb that will light?|lucide:lightbulb;Build|15|Pairs connect a battery, switch and bulb.|lucide:plug;Test|12|Swap materials into the gap to find conductors.|lucide:flask-conical;Explain|12|Draw the circuit with standard symbols.|lucide:pen-tool;Exit|8|One sentence: why did the bulb turn off?|lucide:door-open' },
  }),
  lpL('lp5i-cards-art-colour', 'i5LpCards', 'sunshine', 'alfa-worksans', 'Colour Mixing Art Lesson Plan', ['education', 'lifestyle'], ['lesson plan template', 'art lesson', 'colour mixing', 'primary colours', 'grade 2'], {
    head: 'Mix It Up: Colour Mixing', sub: 'Art · Grade 2 · 45 minutes', brand: 'Rainbow Row Primary', items: ['Mix secondary colours from primary colours'],
    labels: { info: 'Teacher: Ms. Bea Morales|Class: 2 Art|Date: ________', cards: 'Look|5|Study a colourful painting. Which colours can you see?|lucide:eye;Learn|7|Introduce primary and secondary colours on the colour wheel.|lucide:palette;Mix|12|Mix red, yellow and blue to make orange, green and purple.|lucide:paintbrush;Create|12|Paint a colour wheel flower with six petals.|lucide:flower;Tidy|5|Wash brushes and palettes together.|lucide:droplet;Gallery|4|Walk the gallery and name a favourite mix.|lucide:image' },
  }),
  lpL('lp5i-cards-measure', 'i5LpCards', 'paper', 'montserrat-opensans', 'Measuring Length Lesson Plan', ['education'], ['lesson plan template', 'math', 'measurement', 'length', 'grade 2'], {
    head: 'Measure the Classroom', sub: 'Maths · Grade 2 · 50 minutes', brand: 'Oakridge Primary', items: ['Measure lengths in centimetres and metres'],
    labels: { info: 'Teacher: Mrs. Grace Lin|Class: 2O|Date: ________', cards: 'Guess|5|Estimate how many hand spans long the table is.|lucide:hand;Discuss|6|Why do hand spans give different answers?|lucide:messages-square;Model|8|Show how to line up a ruler from zero.|lucide:ruler;Hunt|15|Measure five objects and record them in a table.|lucide:search;Compare|10|Order the objects from shortest to longest.|lucide:arrow-up-down;Exit|6|Measure your pencil and write it in cm.|lucide:pencil' },
  }),
  // ---------- weekly planners (A4 landscape) ----------
  lpL('lp5i-week-grade2', 'i5LpWeek', 'sky', 'poppins-dmsans', 'Grade 2 Weekly Lesson Planner', ['education', 'kids'], ['weekly lesson plan', 'weekly planner', 'teacher planner', 'grade 2'], {
    kicker: 'Week 14 · Spring term', head: 'Weekly Lesson Planner', brand: 'Maple Grove School · Class 2B', note: 'Tuesday: library visit. Thursday: bring wellies for pond dipping.',
    labels: { days: WEEK5, grid: 'Reading|Phonics: ai, ay|Guided reading group 1|Phonics: ee, ea|Guided reading group 2|Book review;Maths|Number bonds to 20|Adding tens|Word problems|Measuring length|Maths quiz;Science|Parts of a plant|Seed planting|Pond dipping prep|Pond dipping trip|Write up findings;Art|Leaf rubbings|Colour mixing|—|Collage leaves|Gallery walk' },
  }),
  lpL('lp5i-week-secondary', 'i5LpWeek', 'slate', 'grotesk-plex', 'Secondary Teacher Weekly Planner', ['education'], ['weekly lesson plan', 'secondary school', 'teacher planner', 'high school'], {
    kicker: 'Week 6 · Autumn', head: 'Weekly Teaching Plan', brand: 'Northgate High · Science Dept.', note: 'Year 9 test on Friday. Lab booked Wed P3–4. Parents evening Thursday 5 pm.',
    labels: { days: WEEK5, grid: 'Year 7|Cells intro|Microscopes|Plant vs animal cells|Cell models|Quiz;Year 8|Forces recap|Friction lab|Graphs of results|Air resistance|Review;Year 9|Acids and alkalis|pH scale|Neutralisation lab|Revision|Test;Year 10|Energy stores|Work done|Power practical|Efficiency|Exam questions' },
  }),
  lpL('lp5i-week-kinder', 'i5LpWeek', 'candy', 'fredoka-nunito', 'Kindergarten Weekly Lesson Plan', ['education', 'kids'], ['weekly lesson plan', 'kindergarten', 'preschool', 'teacher planner'], {
    kicker: 'Theme: Under the Sea', head: 'Our Week in Kindergarten', brand: 'Little Shells Kindergarten', note: 'Show and tell on Friday: bring a shell or sea picture.',
    labels: { days: WEEK5, grid: 'Circle time|Ocean animals|Sea sounds song|Feelings fish|Weather check|Show and tell;Letters|Letter O|Letter W|Letter S|Letter F|Letter review;Numbers|Count fish to 5|Shell sorting|Count to 10|Bigger and smaller|Number hunt;Play|Water table|Sand shapes|Puppet theatre|Paint jellyfish|Free choice' },
  }),
  lpL('lp5i-week-homeschool', 'i5LpWeek', 'terracotta', 'dmserif-dmsans', 'Homeschool Weekly Lesson Plan', ['education', 'lifestyle'], ['weekly lesson plan', 'homeschool', 'home education', 'family learning', 'planner'], {
    kicker: 'Home learning · Week 3', head: 'Our Homeschool Week', brand: 'The Rivera Family Classroom', note: 'Field trip to the science museum on Thursday afternoon.',
    labels: { days: WEEK5, grid: 'Maths|Times tables 6|Fractions game|Times tables 7|Museum maths trail|Weekly review;Reading|Chapter 4|Chapter 5|Poetry morning|Audiobook on the bus|Book talk;Science|Kitchen chemistry|Plant diary|Weather station|Museum trip|Lab notebook;History|Ancient Egypt map|Make a cartouche|Pyramids|—|Timeline' },
  }),
  lpL('lp5i-week-music-teacher', 'i5LpWeek', 'dusk', 'poppins-dmsans', 'Music Teacher Weekly Planner', ['education', 'music'], ['weekly lesson plan', 'music teacher', 'teacher planner', 'specialist teacher'], {
    kicker: 'Music department', head: 'Music Lessons This Week', brand: 'Harmony Park School', note: 'Choir rehearsal Wednesday lunchtime. Tune the ukuleles before Thursday.',
    labels: { days: WEEK5, grid: 'Grade 1|Beat games|Animal sounds|—|Shakers|Sing-along;Grade 3|Recorders: B A G|Rhythm cards|Recorders: E|Composing|Perform;Grade 5|Ukulele chords C|Chord G|Strumming|Song: verse|Song: chorus;Choir|—|Warm-ups|Rehearsal|—|Concert prep' },
  }),
  lpL('lp5i-week-blank', 'i5LpWeek', 'mono', 'jakarta-jakarta', 'Minimal Blank Weekly Lesson Planner', ['education', 'business'], ['weekly lesson plan', 'blank planner', 'printable planner', 'minimal', 'teacher planner'], {
    kicker: 'Week of ____________', head: 'Weekly Lesson Planner', brand: 'Class: ________',
    labels: { days: WEEK5, grid: 'Period 1;Period 2;Period 3;Period 4;Period 5;Period 6' },
  }),
  // ---------- class timetables (A4 landscape) ----------
  tt('lp5i-tt-grade3', 'i5LpTimetable', 'sky', 'poppins-dmsans', 'Grade 3 Class Timetable', ['education', 'kids'], ['class timetable', 'colour coded', 'primary school', 'grade 3'], {
    kicker: 'Spring term', head: 'Class Timetable', name: 'Class 3B', role: 'Ms. Lena Park', note: 'PE kit needed on Tuesdays and Thursdays. Library books due every Friday.',
    labels: { times: '8:45|9:45|10:45|11:00|12:00|13:00|14:00', grid: 'Reading|Reading|Writing|Reading|Assembly;Maths|Maths|Maths|Maths|Maths;Break;Science|Spanish|Science|History|Art;Lunch;PE|Music|Computing|PE|Library;Art|Geography|Drama|Health|Golden time' },
  }),
  tt('lp5i-tt-middle', 'i5LpTimetable', 'midnight', 'grotesk-plex', 'Middle School Dark Class Timetable', ['education'], ['class timetable', 'middle school', 'school schedule', 'dark theme', 'grade 7'], {
    kicker: 'Autumn term · Week A', head: 'My Timetable', name: '7 North', role: 'Tutor: Mr. Jonah Price',
    labels: { times: '8:30|9:30|10:30|10:50|11:50|12:50|13:40|14:40', grid: 'English|Maths|Science|History|Maths;Maths|Science|English|Spanish|Geography;Break;Science|Art|Maths|English|Computing;History|PE|Music|Maths|English;Lunch;Spanish|Drama|Geography|Science|PE;Computing|English|Health|Art|Assembly' },
  }),
  tt('lp5i-tt-kinder', 'i5LpTimetable', 'candy', 'fredoka-nunito', 'Kindergarten Daily Routine Timetable', ['education', 'kids'], ['class timetable', 'kindergarten', 'daily routine', 'visual schedule', 'preschool'], {
    kicker: 'Our week', head: 'Kindergarten Timetable', name: 'Starfish Room', role: 'Mrs. Hana Sato',
    labels: { times: '9:00|9:30|10:15|10:30|11:15|12:00|13:00', grid: 'Assembly|Reading|Reading|Reading|Assembly;Maths|Art|Maths|Music|Maths;Break;Reading|Science|Drama|Science|Art;Lunch;Music|PE|Art|PE|Library;Library|Reading|Health|Drama|Golden time' },
  }),
  tt('lp5i-tt-high', 'i5LpTimetable', 'slate', 'jakarta-jakarta', 'High School Six Period Timetable', ['education'], ['class timetable', 'high school', 'six periods', 'school schedule', 'grade 10'], {
    kicker: 'Grade 10 · Semester 1', head: 'Weekly Timetable', name: '10 Science', role: 'Advisor: Dr. Asha Menon', note: 'Lab coats required for Science periods.',
    labels: { times: 'P1 8:00|P2 9:00|10:00|P3 10:20|P4 11:20|12:20|P5 13:10|P6 14:10', grid: 'Maths|English|Science|History|Maths;Science|Maths|English|Science|Computing;Break;English|Science|Maths|English|Spanish;History|Spanish|Computing|Maths|Science;Lunch;PE|Art|PE|Music|English;Spanish|Health|History|Geography|Assembly' },
  }),
  tt('lp5i-tt-pastel', 'i5LpTimetable', 'lavender', 'poppins-dmsans', 'Pastel Primary School Timetable', ['education', 'kids'], ['class timetable', 'pastel', 'primary school', 'grade 1', 'school schedule'], {
    kicker: 'This term', head: 'Our School Week', name: 'Class 1 Bees', role: 'Mrs. Hana Sato',
    labels: { times: '9:00|10:00|10:45|11:00|12:00|13:00|14:00', grid: 'Reading|Writing|Reading|Writing|Reading;Maths|Maths|Maths|Maths|Maths;Break;Art|Science|Music|Science|PE;Lunch;PE|Health|Computing|Drama|Library;Golden time|Geography|Art|History|Assembly' },
  }),
  tt('lp5i-tt-forest', 'i5LpTimetable', 'forest', 'dmserif-dmsans', 'Forest Green Class Timetable', ['education', 'nature'], ['class timetable', 'green', 'school schedule', 'grade 5', 'forest school'], {
    kicker: 'Summer term', head: 'Class Timetable', name: 'Oak Class', role: 'Mr. Hugo Bennett', note: 'Forest school every Wednesday afternoon: wear old clothes.',
    labels: { times: '8:50|9:50|10:50|11:05|12:05|13:05|14:05', grid: 'English|English|English|English|English;Maths|Maths|Maths|Maths|Maths;Break;Science|History|Geography|Science|French;Lunch;Art|PE|Forest school|Music|PE;Computing|Drama|Forest school|Health|Assembly' },
  }),
  ttP('lp5i-tt-portrait', 'i5LpTimetable', 'coral', 'montserrat-opensans', 'Portrait Weekly School Timetable', ['education'], ['class timetable', 'portrait', 'a4 timetable', 'school schedule', 'grade 4'], {
    kicker: 'Grade 4', head: 'Timetable', name: '4 Coral', role: 'Mrs. Ruth Adeyemi',
    labels: { times: '8:45|9:45|10:45|11:00|12:00|13:00|14:00', grid: 'Reading|Writing|Reading|Writing|Assembly;Maths|Maths|Maths|Maths|Maths;Break;Science|Geography|Science|History|Spanish;Lunch;PE|Art|Music|PE|Computing;Library|Drama|Health|Art|Golden time' },
  }),
  ttP('lp5i-tt-exam', 'i5LpTimetable', 'crimson', 'oswald-sourcesans', 'Exam Week Revision Timetable', ['education'], ['revision timetable', 'exam timetable', 'study schedule', 'high school', 'revision plan'], {
    kicker: 'Revision plan', head: 'Exam Week Timetable', name: 'Year 11', role: 'Mock exams',
    labels: { days: 'Mon|Tue|Wed|Thu|Fri', times: '9:00|10:30|11:00|12:30|13:30|15:00', grid: 'Maths|English|Science|History|Spanish;Science|History|Maths|Spanish|English;Break;English|Maths|Geography|Science|Maths;Lunch;History|Science|English|Maths|Geography' },
  }),
  tt('lp5i-tt-sunshine', 'i5LpTimetable', 'sunshine', 'alfa-worksans', 'Bright Yellow Class Timetable', ['education', 'kids'], ['class timetable', 'yellow', 'bright', 'primary school', 'grade 2'], {
    kicker: 'Class 2 Suns', head: 'Our Timetable', name: '2 Suns', role: 'Mr. Sam Okafor',
    labels: { times: '9:00|10:00|10:45|11:00|12:00|13:00|14:00', grid: 'Reading|Reading|Writing|Reading|Writing;Maths|Maths|Maths|Maths|Maths;Break;Science|History|Art|Geography|Music;Lunch;PE|Computing|PE|Drama|Library;Health|Art|Science|Music|Golden time' },
  }),
  // ---------- daily planners (A4) ----------
  lp('lp5i-daily-teacher', 'i5LpDaily', 'sky', 'poppins-dmsans', 'Daily Teacher Planner', ['education', 'business'], ['daily planner', 'teacher planner', 'day plan', 'to-do list', 'printable'], {
    head: 'Teacher Day Planner', sub: 'Plan each period, then tick off your to-do list.', brand: 'Day: ________', note: 'Staff meeting 3:30 pm. Photocopy Friday quiz.',
    items: ['Mark Year 8 homework', 'Email parents about the trip', 'Set up lab for P4'],
    labels: { periods: '8:30–9:20|Year 7 Science|Lab 2|Cells under the microscope;9:25–10:15|Year 9 Science|Room 14|pH scale practical;10:35–11:25|Free period|Staff room|Planning and marking;11:30–12:20|Year 8 Science|Lab 2|Friction investigation;13:10–14:00|Year 10 Physics|Room 12|Energy stores;14:05–14:55|Tutor time|Room 12|Reading and notices' },
  }),
  lp('lp5i-daily-primary', 'i5LpDaily', 'mint', 'fredoka-nunito', 'Primary Teacher Daily Plan', ['education', 'kids'], ['daily planner', 'primary teacher', 'day plan', 'teacher planner'], {
    head: 'Today in Class 2B', sub: 'A calm, organised day.', brand: 'Tuesday', note: 'Leo has a dentist appointment at 1 pm. Library visit after lunch.',
    items: ['Hear guided reading group 3', 'Change the class display', 'Order more glue sticks'],
    labels: { periods: '9:00|Phonics|Classroom|Sounds ai and ay;9:30|Maths|Classroom|Adding tens with base ten blocks;10:30|Break duty|Playground|;11:00|Writing|Classroom|Instructions for planting a seed;13:00|Library|Library|Choose and swap books;14:00|Art|Art room|Leaf rubbings' },
  }),
  lp('lp5i-daily-minimal', 'i5LpDaily', 'mono', 'grotesk-plex', 'Minimal Daily Lesson Planner', ['education', 'business'], ['daily planner', 'minimal', 'black and white', 'printable', 'teacher planner'], {
    head: 'Daily Lesson Planner', sub: 'Date: ______________', brand: 'Week ___',
    labels: { periods: 'Period 1||;Period 2||;Period 3||;Period 4||;Period 5||;Period 6||' },
  }),
  lp('lp5i-daily-tutor', 'i5LpDaily', 'lavender', 'playfair-lato', 'Private Tutor Daily Schedule', ['education', 'business'], ['daily planner', 'tutor schedule', 'tutoring', 'lesson schedule', 'private tutor'], {
    head: 'Tutoring Schedule', sub: 'Sessions, focus and follow-up notes.', brand: 'Saturday', note: 'Send progress notes to families by Sunday evening.',
    items: ['Prepare fraction cards', 'Print reading passages', 'Invoice March sessions'],
    labels: { periods: '9:00–10:00|Maya, Grade 4|Online|Fractions and decimals;10:15–11:15|Theo, Grade 7|Library|Essay structure;11:30–12:30|Ana, Grade 10|Online|Quadratic equations;14:00–15:00|Kai, Grade 3|Home visit|Reading fluency;15:15–16:15|Priya, Grade 9|Online|Chemistry revision' },
  }),
  lp('lp5i-daily-substitute', 'i5LpDaily', 'coral', 'montserrat-opensans', 'Substitute Teacher Day Plan', ['education'], ['substitute plan', 'cover lesson', 'daily planner', 'supply teacher', 'sub plans'], {
    head: 'Substitute Teacher Plan', sub: 'Thank you for covering my class today!', brand: 'Class 4A · Room 9', note: 'Helpful students: Ana and Kai. Fire exit is to the left of the door.',
    items: ['Take the register at 8:45', 'Collect reading logs', 'Leave a short note for me'],
    labels: { periods: '8:45|Morning work|Room 9|Puzzle sheet on desks;9:00|Maths|Room 9|Worksheet page 42, answers in the blue folder;10:00|Reading|Room 9|Silent reading, then reading log;11:00|Science|Room 9|Watch the plant video, label diagram;13:00|PE|Hall|Ball games with Coach Wells;14:00|Art|Room 9|Finish colour wheels' },
  }),
  // ---------- unit plans (A4) ----------
  lp('lp5i-unit-ecosystems', 'i5LpUnit', 'forest', 'grotesk-plex', 'Ecosystems Unit Plan', ['education', 'science', 'nature'], ['unit plan', 'curriculum plan', 'science unit', 'ecosystems', 'grade 6'], {
    kicker: 'Science · Grade 6', head: 'Unit Plan: Ecosystems', brand: 'Lakeview Middle School', quote: 'Every living thing depends on other living things and on its environment.',
    items: ['How do energy and matter move through an ecosystem?', 'What happens when one part of a food web changes?', 'How can people protect local habitats?'],
    labels: { skills: 'Construct food chains and food webs|Interpret population graphs|Plan a fair investigation|Communicate findings to an audience', weeks: '1|Living and non-living|Schoolyard survey, classification sort|Survey sheet;2|Food chains|Build chains from cards, producer/consumer roles|Quiz;3|Food webs|Yarn web game, what-if scenarios|Exit ticket;4|Decomposers|Compost bottle investigation|Lab notes;5|Human impact|Case study of a local river|Discussion;6|Project week|Design a habitat rescue poster|Presentation' },
    cta: 'Teams create a habitat rescue poster and present it to Grade 4.',
  }),
  lp('lp5i-unit-ancient-egypt', 'i5LpUnit', 'terracotta', 'playfair-lato', 'Ancient Egypt History Unit Plan', ['education', 'retro'], ['unit plan', 'history unit', 'ancient egypt', 'grade 4', 'curriculum plan'], {
    kicker: 'History · Grade 4', head: 'Unit Plan: Ancient Egypt', brand: 'Forum Hill School', quote: 'The River Nile shaped where Egyptians lived, what they ate and what they believed.',
    items: ['Why was the Nile so important to ancient Egyptians?', 'What can objects tell us about people from the past?', 'How were the pyramids built?'],
    labels: { skills: 'Place events on a timeline|Use artefacts as evidence|Compare daily life then and now|Write an information text', weeks: '1|Where and when|Map the Nile, timeline of dynasties|Timeline check;2|Life by the river|Farming seasons, a day in the life|Diary entry;3|Writing in pictures|Hieroglyph names, papyrus making|Cartouche;4|Pyramids|Build models, how were they made?|Group model;5|Artefacts|Museum box investigation|Source notes;6|Showcase|Information leaflet and museum walk|Leaflet' },
    cta: 'Create an illustrated information leaflet for a class museum.',
  }),
  lp('lp5i-unit-geometry', 'i5LpUnit', 'royal', 'montserrat-opensans', 'Geometry Unit Plan', ['education'], ['unit plan', 'math unit', 'geometry', 'shapes and angles', 'grade 5'], {
    kicker: 'Maths · Grade 5', head: 'Unit Plan: Shapes & Angles', brand: 'Brookside Academy', quote: 'Shapes and angles are everywhere: in buildings, bridges and even snowflakes.',
    items: ['How can we describe and classify shapes?', 'Why are right angles so useful?', 'Where do we see symmetry in the world?'],
    labels: { skills: 'Measure angles with a protractor|Classify triangles and quadrilaterals|Identify lines of symmetry|Calculate perimeter and area', weeks: '1|Angles|Angle hunt, protractor practice|Quiz;2|Triangles|Sort and classify, angle sum|Exit ticket;3|Quadrilaterals|Property cards, Venn sort|Sort check;4|Symmetry|Mirror art, symmetry in nature|Gallery;5|Perimeter and area|Design a dream bedroom|Floor plan;6|Review|Shape escape room|Unit test' },
    cta: 'Design a dream bedroom floor plan with measured angles and areas.',
  }),
  lp('lp5i-unit-reading', 'i5LpUnit', 'blush', 'dmserif-dmsans', 'Novel Study Reading Unit Plan', ['education'], ['unit plan', 'novel study', 'reading unit', 'literature', 'grade 6'], {
    kicker: 'English · Grade 6', head: 'Unit Plan: Novel Study', brand: 'Storybrook School', quote: 'Great stories help us understand other people and ourselves.',
    items: ['How do authors make characters feel real?', 'How does setting affect what happens?', 'What message does the author want us to remember?'],
    labels: { skills: 'Infer character feelings from evidence|Track plot with a story map|Discuss themes respectfully|Write a book review', weeks: '1|Opening chapters|Predictions, setting sketch|Prediction log;2|Characters|Character profiles, hot-seating|Profile;3|Rising action|Plot mountain, discussion circles|Story map;4|Turning point|Debate the main choice|Debate notes;5|Ending|Alternative endings|Draft;6|Review|Write and share book reviews|Review' },
    cta: 'Write a book review and record a one-minute book trailer.',
  }),
  lp('lp5i-unit-coding', 'i5LpUnit', 'lime', 'grotesk-plex', 'Coding Games Unit Plan', ['education', 'technology'], ['unit plan', 'computing unit', 'coding', 'block coding', 'grade 5'], {
    kicker: 'Computing · Grade 5', head: 'Unit Plan: Code a Quiz App', brand: 'Circuit Park Primary', quote: 'Programmers break big problems into small, testable steps.',
    items: ['How do computers make decisions?', 'Why do programs need testing?', 'How can we make an app easy to use?'],
    labels: { skills: 'Use sequence, selection and loops|Create and use variables|Test and debug code|Give helpful feedback', weeks: '1|Sequences|Animate a character in block code|Demo;2|Loops|Repeat patterns and dances|Exit ticket;3|Decisions|If–then questions in a quiz|Code check;4|Variables|Keep score in the quiz|Peer test;5|Polish|Add sounds, colours and instructions|Feedback;6|Launch|Quiz app showcase|Showcase' },
    cta: 'Publish a five-question quiz app for another class to try.',
  }),
  // ---------- student week (A4) ----------
  lp('lp5i-student-week-1', 'i5LpStudent', 'sky', 'fredoka-nunito', 'My School Week Student Timetable', ['education', 'kids'], ['student timetable', 'my school week', 'kids schedule', 'class schedule', 'grade 2'], {
    head: 'My School Week', name: 'Class 2B', icon: 'noto:backpack', note: 'Remember: PE kit on Tuesday and Thursday, library book on Friday!',
    labels: { week: 'Mon|Reading|Maths|Science|Art;Tue|Writing|Maths|PE|Music;Wed|Reading|Maths|Computing|Drama;Thu|Writing|Maths|PE|History;Fri|Reading|Maths|Library|Golden time' },
  }),
  lp('lp5i-student-week-2', 'i5LpStudent', 'coral', 'jakarta-jakarta', 'Colourful Student Weekly Schedule', ['education', 'kids'], ['student timetable', 'weekly schedule', 'kids schedule', 'class schedule', 'grade 4'], {
    head: 'My Timetable', name: 'Grade 4 · Room 9', icon: 'noto:pencil', note: 'Spelling test every Friday. Homework due on Mondays.',
    labels: { paper: 'tint', week: 'Monday|English|Maths|Spanish|Science|PE;Tuesday|English|Maths|Geography|Art|Music;Wednesday|English|Maths|Science|Computing|Health;Thursday|English|Maths|History|PE|Drama;Friday|English|Maths|Library|Art|Assembly' },
  }),
  lp('lp5i-student-week-3', 'i5LpStudent', 'lavender', 'poppins-dmsans', 'Pastel Kids Weekly Timetable', ['education', 'kids'], ['student timetable', 'pastel', 'kids schedule', 'visual timetable', 'grade 1'], {
    head: 'This Week at School', name: 'Class 1 Bees', icon: 'noto:school', note: 'Show and tell on Friday: bring something that starts with the letter B!',
    labels: { week: 'Mon|Reading|Maths|Art;Tue|Writing|Maths|Music;Wed|Reading|Science|PE;Thu|Writing|Maths|Drama;Fri|Reading|Library|Golden time' },
  }),
  lp('lp5i-student-week-4', 'i5LpStudent', 'mint', 'grotesk-plex', 'Middle School Student Week Planner', ['education'], ['student timetable', 'middle school', 'weekly schedule', 'student planner', 'grade 7'], {
    head: 'My Week', name: '7 North', icon: 'noto:books', note: 'Science project due Thursday. Football club after school on Wednesday.',
    labels: { paper: 'tint', week: 'Monday|English|Maths|Science|History|Spanish|PE;Tuesday|Maths|Science|English|Art|Geography|Music;Wednesday|Science|English|Maths|Computing|Drama|Health;Thursday|History|Spanish|Maths|English|Science|PE;Friday|Maths|English|Geography|Art|Computing|Assembly' },
  }),
  lp('lp5i-student-week-5', 'i5LpStudent', 'sunshine', 'alfa-worksans', 'Sunny Student Class Schedule', ['education', 'kids'], ['student timetable', 'class schedule', 'yellow', 'kids schedule', 'grade 3'], {
    head: 'My School Days', name: 'Class 3 Owls', icon: 'noto:owl', note: 'Water bottle and sun hat every day this term.',
    labels: { week: 'Mon|Reading|Maths|Science|PE;Tue|Writing|Maths|Spanish|Art;Wed|Reading|Maths|Computing|Music;Thu|Writing|Maths|Geography|PE;Fri|Reading|Maths|Health|Golden time' },
  }),
  // ---------- term overviews (A4 landscape) ----------
  lpL('lp5i-term-grade4', 'i5LpTerm', 'ocean', 'jakarta-jakarta', 'Grade 4 Term Overview Planner', ['education'], ['term overview', 'curriculum map', 'long-term plan', 'scheme of work', 'grade 4'], {
    head: 'Spring Term Overview', sub: 'Grade 4 · Topics by week', brand: 'Harbourview Primary', note: 'Key dates: Book Week (wk 3) · Science fair (wk 7) · Parent conferences (wk 9) · Term ends (wk 10)',
    labels: { info: 'Teacher: Ms. Ivy Thornton|Class: 4T|Term: Spring|Year: 2027', weeks: '10', grid: 'Maths|Place value@2|Multiplication@3|Fractions@3|Review@2;English|Myths and legends@3|Poetry@2|Persuasive writing@3|Book reviews@2;Science|Sound@4|Electricity@4|Science fair@2;History|Ancient Egypt@5|Local history@5;Art & DT|Pattern@3|Clay pots@4|Exhibition@3;PE|Gymnastics@5|Ball skills@5' },
  }),
  lpL('lp5i-term-secondary', 'i5LpTerm', 'slate', 'grotesk-plex', 'Science Department Scheme of Work', ['education', 'science'], ['term overview', 'scheme of work', 'curriculum map', 'secondary school', 'science department'], {
    head: 'Science Scheme of Work', sub: 'Autumn term · Years 7–10', brand: 'Northgate High', note: 'Assessment weeks: 6 and 12 · Lab technician requests due one week ahead',
    labels: { info: 'Head of Science: Dr. Asha Menon|Term: Autumn|Weeks: 12', weeks: '12', grid: 'Year 7|Lab safety@1|Cells@4|Particles@4|Forces@3;Year 8|Food and digestion@4|Atoms@4|Light@4;Year 9|Ecology@3|Acids@4|Energy@3|Revision@2;Year 10|Cell biology@4|Atomic structure@4|Energy@4' },
  }),
  lpL('lp5i-term-early-years', 'i5LpTerm', 'candy', 'fredoka-nunito', 'Early Years Term Topic Planner', ['education', 'kids'], ['term overview', 'topic planner', 'early years', 'kindergarten', 'long-term plan'], {
    head: 'Our Term of Topics', sub: 'Kindergarten · Summer term', brand: 'Little Shells Kindergarten', note: 'Trips: farm visit (wk 4) · beach day (wk 8) · Sports day (wk 9)',
    labels: { info: 'Room: Starfish|Lead: Mrs. Hana Sato|Term: Summer', weeks: '10', grid: 'Theme|Growing@3|Farm animals@3|Under the sea@4;Letters|s a t p@2|i n m d@2|g o c k@3|Review@3;Numbers|To 10@3|Shapes@2|To 20@3|Money@2;Outdoors|Planting@3|Mini-beasts@3|Water play@4' },
  }),
  lpL('lp5i-term-music', 'i5LpTerm', 'dusk', 'poppins-dmsans', 'Music Curriculum Year Overview', ['education', 'music'], ['term overview', 'curriculum map', 'music curriculum', 'year plan', 'scheme of work'], {
    head: 'Music Curriculum Map', sub: 'Autumn term · Grades 1–5', brand: 'Harmony Park School', note: 'Winter concert in week 11 · Instrument loans return week 12',
    labels: { info: 'Teacher: Mr. Theo Lindqvist|Term: Autumn|Weeks: 12', weeks: '12', grid: 'Grade 1|Beat@3|Loud and quiet@3|Animal songs@3|Concert songs@3;Grade 2|Rhythm@4|Pitch@4|Concert songs@4;Grade 3|Recorders@6|Composing@3|Concert@3;Grade 4|Ukulele@6|Song writing@3|Concert@3;Grade 5|Music history@4|Band skills@5|Concert@3' },
  }),
];
