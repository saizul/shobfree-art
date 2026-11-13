/** W5-I content: worksheets part 2 (A4). Original copy; fictional schools. */
import type { Entry } from '../catalog.ts';
import { mk, F_WS } from './w5i-tags.ts';

const w = mk('worksheet', F_WS, 'a4');

export const W5I_WS_B: Entry[] = [
  // ---------- reading ----------
  w('ws5i-read-bees', 'i5WsReading', 'sunshine', 'jakarta-jakarta', 'Busy Bees Nonfiction Reading Worksheet', ['education', 'nature'], ['reading comprehension', 'nonfiction', 'bees', 'insects', 'grade 3', 'informational text', 'multiple choice'], {
    kicker: 'Reading · Nonfiction', head: 'Busy Bees', sub: 'Read the article. Underline two facts that surprised you, then answer the questions.', head2: 'Life Inside the Hive',
    body: 'A honeybee hive can be home to more than twenty thousand bees. Each bee has a job. The queen lays the eggs, the drones help start new colonies, and the worker bees do almost everything else.\nWorker bees clean the hive, feed the young bees and build wax cells shaped like hexagons. When they are older, they fly out to collect nectar and pollen from flowers. A single bee may visit hundreds of flowers in one trip.\nBees tell each other where to find food by dancing. A round dance means the flowers are close by. A waggle dance shows both the direction and the distance to a field of flowers.',
    items: ['Name the three kinds of bees in a hive.', 'What shape are the wax cells? || Circles | Squares | Hexagons', 'How do bees share where food can be found?', 'Why are bees important to flowers and farms?'],
    brand: 'Cedar Hill Elementary', labels: { grade: 'Grade 3 · Science reading', hs: 'band' }, icon: 'noto:honeybee',
  }),
  w('ws5i-read-fox-fable', 'i5WsReading', 'terracotta', 'playfair-lato', 'The Fox and the Ferry Fable Reading Worksheet', ['education'], ['reading comprehension', 'fable', 'moral of the story', 'short story', 'grade 4', 'literacy', 'questions'], {
    kicker: 'Reading · Fables', head: 'The Fox and the Ferry', sub: 'Read the fable, then think about its lesson as you answer.', head2: 'An Original Fable',
    body: 'A clever fox wanted to cross the wide river, but the ferry cost three shiny pebbles. The fox had only one. “Carry me for free,” he told the old tortoise who ran the ferry, “and I will tell everyone your boat is the fastest in the valley.”\nThe tortoise smiled. “My boat is slow and steady,” she said, “and I would rather have one honest pebble than a hundred untrue words.”\nThe fox thought about this all afternoon. At sunset he returned with his one pebble and offered to help row. By the time they reached the far bank, they had become good friends.',
    items: ['What did the fox want at the start of the story?', 'Why did the tortoise refuse his offer?', 'What is the lesson of the fable? || Be fast | Be honest | Be quiet', 'Write about a time when honesty helped you.'],
    brand: 'Willow Bend School', labels: { grade: 'Grade 4 · Literature', hs: 'frame' }, icon: 'noto:fox',
  }),
  w('ws5i-read-recycling', 'i5WsReading', 'forest', 'grotesk-plex', 'Where Does Recycling Go Reading Worksheet', ['education', 'nature'], ['reading comprehension', 'recycling', 'environment', 'nonfiction', 'grade 5', 'sustainability', 'questions'], {
    kicker: 'Reading · Our Planet', head: 'Where Does Recycling Go?', sub: 'Read the text and answer each question using evidence from the passage.', head2: 'From Bin to Brand New',
    body: 'When you drop a plastic bottle into a recycling bin, its journey is only beginning. A truck carries it to a sorting centre, where machines and workers separate paper, metal, glass and plastic.\nPlastic bottles are washed, shredded into flakes and melted into small pellets. Factories can turn those pellets into new bottles, fleece jackets, or even park benches.\nRecycling saves energy and keeps rubbish out of the ocean, but it works best when items are clean and sorted correctly. Reducing what we use and reusing what we can are even better first steps.',
    items: ['List the four materials that are separated at the sorting centre.', 'What happens to plastic after it is shredded?', 'Which step does the author say is even better than recycling? || Burning | Reducing and reusing | Burying', 'Suggest one way your class could make less waste.'],
    brand: 'Greenway Middle School', labels: { grade: 'Grade 5 · Environmental science', hs: 'spine' }, icon: 'noto:recycling-symbol',
  }),
  w('ws5i-read-moon', 'i5WsReading', 'midnight', 'poppins-dmsans', 'Phases of the Moon Reading Worksheet', ['education', 'science'], ['reading comprehension', 'moon phases', 'space', 'astronomy', 'grade 5', 'science reading'], {
    kicker: 'Reading · Space', head: 'Our Changing Moon', sub: 'Read about the Moon, then answer the questions below.', head2: 'Why the Moon Seems to Change Shape',
    body: 'The Moon does not make its own light. We see it because sunlight bounces off its surface. As the Moon travels around Earth, we see different amounts of its sunlit side.\nWhen the Moon is between Earth and the Sun, its bright side faces away from us, and we call it a new moon. A week later, we see half of the lit side: the first quarter. After about two weeks, the whole face shines as a full moon.\nThe complete cycle takes about twenty-nine and a half days. Long ago, people used these phases as a calendar to plan planting and harvests.',
    items: ['Where does the Moon’s light come from?', 'What do we call the phase when the whole face is lit? || New moon | First quarter | Full moon', 'How long does one full cycle of phases take?', 'Why do you think people once used the Moon as a calendar?'],
    brand: 'Starfield Academy', labels: { grade: 'Grade 5 · Earth and space', hs: 'tab' }, icon: 'noto:first-quarter-moon',
  }),
  w('ws5i-read-market', 'i5WsReading', 'coral', 'fredoka-nunito', 'Saturday at the Market Reading Worksheet', ['education', 'kids'], ['reading comprehension', 'short story', 'grade 2', 'early reader', 'questions', 'literacy'], {
    kicker: 'Reading · Grade 2', head: 'Saturday at the Market', sub: 'Read the story with a grown-up, then answer the questions.', head2: 'Leo Helps Out',
    body: 'Every Saturday, Leo goes to the market with his aunt Rosa. She sells bright red tomatoes, crunchy carrots and sweet strawberries.\nLeo’s job is to stack the baskets and say hello to each customer. Today a little girl dropped her coins under the table. Leo crawled under and found every single one.\nAt the end of the day, Aunt Rosa gave Leo the biggest strawberry. “Thank you for being such a kind helper,” she said.',
    items: ['Who does Leo go to the market with?', 'What does Aunt Rosa sell? || Bread and cake | Fruit and vegetables | Toys', 'How did Leo help the little girl?', 'What would you like to sell at a market? Why?'],
    brand: 'Meadowlark Primary', labels: { grade: 'Grade 2 · Reading', hs: 'band', lines: '2' }, icon: 'noto:basket',
  }),
  // ---------- matching ----------
  w('ws5i-match-shapes3d', 'i5WsMatch', 'lavender', 'montserrat-opensans', '3D Shapes Vocabulary Matching Worksheet', ['education', 'kids'], ['vocabulary', 'matching', '3d shapes', 'geometry', 'math vocabulary', 'grade 2', 'solid shapes'], {
    kicker: 'Maths Vocabulary', head: 'Solid Shapes', sub: 'Match each 3D shape to its description.',
    items: ['cube|Six square faces that are all the same size', 'sphere|Perfectly round, like a ball', 'cylinder|Two circle faces and one curved surface', 'cone|One circle face and a point at the top', 'pyramid|A flat base with triangle sides that meet at a point', 'prism|Two matching ends joined by flat rectangle faces'],
    labels: { extra: 'Find two objects in your classroom that are shaped like a cylinder.', grade: 'Grade 2 · Geometry', hs: 'tab' }, brand: 'Hilltop Primary', icon: 'noto:package',
  }),
  w('ws5i-match-habitats', 'i5WsMatch', 'emerald', 'jakarta-jakarta', 'Animal Habitats Matching Worksheet', ['education', 'nature'], ['matching', 'habitats', 'animals', 'science', 'ecosystems', 'grade 3', 'vocabulary'], {
    kicker: 'Science · Habitats', head: 'Who Lives Where?', sub: 'Join each habitat to the sentence that describes it.',
    items: ['desert|Very dry, with little rain and hot days', 'rainforest|Warm and wet, with very tall trees', 'arctic|Freezing cold, covered in ice and snow', 'ocean|Huge areas of salty water', 'grassland|Wide open land covered in grasses', 'wetland|Land that is soaked with water, like a marsh', 'mountain|High rocky land that gets colder near the top'],
    labels: { extra: 'Choose one habitat and name an animal that lives there.', grade: 'Grade 3 · Living things', hs: 'spine', xlines: '2' }, brand: 'Pinecrest Elementary', icon: 'noto:desert',
  }),
  w('ws5i-match-history', 'i5WsMatch', 'ivory', 'playfair-lato', 'Ancient Inventions Matching Worksheet', ['education', 'retro'], ['matching', 'history', 'inventions', 'ancient history', 'social studies', 'grade 5', 'vocabulary'], {
    kicker: 'History · Inventions', head: 'Ancient Inventions', sub: 'Match each invention to the way it changed daily life.',
    items: ['wheel|Made it easier to move heavy loads on carts', 'calendar|Helped people track seasons for farming', 'paper|Gave a light, cheap surface for writing', 'compass|Helped sailors find direction at sea', 'aqueduct|Carried fresh water into growing cities', 'plough|Turned soil quickly to plant more crops'],
    labels: { extra: 'Which invention do you think was most important? Explain your choice.', grade: 'Grade 5 · Social studies', hs: 'frame' }, brand: 'Kingsbridge School', icon: 'noto:scroll',
  }),
  w('ws5i-match-feelings', 'i5WsMatch', 'candy', 'fredoka-nunito', 'Feelings Words Matching Worksheet', ['education', 'kids', 'health'], ['matching', 'feelings', 'emotions', 'social emotional learning', 'sel', 'grade 1', 'vocabulary'], {
    kicker: 'Wellbeing · Feelings', head: 'Name That Feeling', sub: 'Draw a line from each feeling to a time you might feel it.',
    items: ['proud|When you finish a hard puzzle by yourself', 'nervous|Before you speak in front of the class', 'excited|The night before a school trip', 'calm|Lying in the grass watching clouds', 'frustrated|When your tower keeps falling down', 'grateful|When a friend shares their crayons'],
    labels: { extra: 'Draw or write about something that made you feel proud.', grade: 'Grade 1 · Wellbeing', hs: 'band', xlines: '2' }, brand: 'Bluebell Primary', icon: 'noto:smiling-face-with-smiling-eyes',
  }),
  // ---------- fill in the blanks ----------
  w('ws5i-blank-verbs', 'i5WsBlanks', 'sky', 'poppins-dmsans', 'Past Tense Verbs Fill in the Blanks Worksheet', ['education'], ['grammar', 'verbs', 'past tense', 'fill in the blanks', 'english grammar', 'grade 3', 'word bank'], {
    kicker: 'Grammar · Verbs', head: 'Yesterday I…', sub: 'Choose the past tense verb from the word bank that fits each sentence.',
    items: ['Yesterday we ___ to the science museum.', 'Maya ___ a picture of a giant whale.', 'The bus driver ___ us a funny story.', 'I ___ my lunch under a big oak tree.', 'Our teacher ___ a song about the planets.', 'We ___ home tired but happy.'],
    labels: { bank: 'went|drew|told|ate|sang|came', grade: 'Grade 3 · Grammar', hs: 'tab' }, note: 'Write a sentence about something you did last weekend.', brand: 'Lakeside Primary', icon: 'noto:pencil',
  }),
  w('ws5i-blank-solar', 'i5WsBlanks', 'royal', 'grotesk-plex', 'Solar System Fill in the Blanks Worksheet', ['education', 'science'], ['fill in the blanks', 'solar system', 'planets', 'space', 'science', 'grade 4', 'cloze'], {
    kicker: 'Science · Space', head: 'Our Solar System', sub: 'Complete the sentences with words from the word bank.',
    items: ['The ___ is the star at the centre of our solar system.', '___ is the planet closest to the Sun.', 'Earth takes one ___ to travel around the Sun.', '___ is the largest planet and has a giant red spot.', 'Saturn is famous for its beautiful ___.', 'The ___ is Earth’s only natural satellite.'],
    labels: { bank: 'Sun|Mercury|year|Jupiter|rings|Moon', grade: 'Grade 4 · Earth and space', hs: 'band' }, note: 'Which planet would you most like to visit, and why?', brand: 'Orbit Lane School', icon: 'noto:ringed-planet',
  }),
  w('ws5i-blank-community', 'i5WsBlanks', 'paper', 'dmserif-dmsans', 'Community Helpers Fill in the Blanks Worksheet', ['education', 'kids'], ['fill in the blanks', 'community helpers', 'jobs', 'social studies', 'grade 1', 'word bank'], {
    kicker: 'Social Studies', head: 'Community Helpers', sub: 'Read each clue and write the helper’s name in the blank.',
    items: ['A ___ puts out fires and keeps us safe.', 'A ___ helps us when we are sick.', 'A ___ delivers letters and parcels.', 'A ___ grows the food we eat.', 'A ___ helps us find books to read.', 'A ___ teaches us new things at school.'],
    labels: { bank: 'firefighter|doctor|mail carrier|farmer|librarian|teacher', grade: 'Grade 1 · Social studies', hs: 'frame' }, brand: 'Town Square Primary', icon: 'noto:fire-engine',
  }),
  w('ws5i-blank-water', 'i5WsBlanks', 'ocean', 'jakarta-jakarta', 'Water Cycle Fill in the Blanks Worksheet', ['education', 'science', 'nature'], ['fill in the blanks', 'water cycle', 'evaporation', 'condensation', 'science', 'grade 4'], {
    kicker: 'Science · Earth', head: 'The Water Cycle', sub: 'Use the science words to complete the explanation.',
    items: ['The Sun heats water in lakes and oceans, and it rises as vapour. This is called ___.', 'High in the sky, the vapour cools and forms clouds. This is ___.', 'When the drops get heavy, they fall as rain, snow or hail. This is ___.', 'Water gathers in rivers, lakes and oceans. This is called ___.', 'Water that soaks into the ground becomes ___.'],
    labels: { bank: 'evaporation|condensation|precipitation|collection|groundwater', grade: 'Grade 4 · Earth science', hs: 'spine' }, note: 'Draw an arrow diagram of the water cycle on the back.', brand: 'Rainford School', icon: 'noto:droplet',
  }),
  // ---------- drills ----------
  w('ws5i-drill-sub', 'i5WsDrill', 'mint', 'grotesk-plex', 'Subtraction with Regrouping Drill Worksheet', ['education', 'kids'], ['math', 'subtraction', 'regrouping', 'borrowing', 'math drill', 'grade 2', 'arithmetic'], {
    kicker: 'Maths · Subtraction', head: 'Subtraction Workout', sub: 'Subtract. Regroup a ten when the top ones digit is smaller.',
    labels: { op: '−', a: '30-99', b: '11-59', n: '24', cols: '4', grade: 'Grade 2 · Number', hs: 'tab' }, brand: 'Northfield Primary',
  }),
  w('ws5i-drill-mult', 'i5WsDrill', 'royal', 'montserrat-opensans', 'Multiplication Facts Drill Worksheet', ['education'], ['math', 'multiplication', 'times tables', 'math facts', 'grade 3', 'timed test', 'arithmetic'], {
    kicker: 'Maths · Multiplication', head: 'Times Table Challenge', sub: 'Set a timer for three minutes. How many can you answer?', note: 'Stuck? Skip it and come back at the end.',
    labels: { op: '×', a: '2-12', b: '2-12', n: '30', cols: '5', grade: 'Grade 3 · Multiplication', hs: 'band', score: 'Time: ______   Score: ____ / 30' }, brand: 'Brookside Academy',
  }),
  w('ws5i-drill-div', 'i5WsDrill', 'slate', 'jakarta-jakarta', 'Division Facts Practice Worksheet', ['education'], ['math', 'division', 'division facts', 'math drill', 'grade 4', 'arithmetic', 'practice'], {
    kicker: 'Maths · Division', head: 'Division Facts', sub: 'Divide. Use the multiplication facts you know to help.',
    labels: { op: '÷', a: '2-10', b: '2-10', n: '24', cols: '4', grade: 'Grade 4 · Division', hs: 'frame' }, brand: 'Summit Elementary',
  }),
  w('ws5i-drill-add3', 'i5WsDrill', 'blush', 'poppins-dmsans', 'Three-Digit Addition Worksheet', ['education'], ['math', 'addition', 'three-digit addition', 'carrying', 'grade 3', 'arithmetic', 'math drill'], {
    kicker: 'Maths · Addition', head: 'Big Number Addition', sub: 'Add the hundreds, tens and ones. Carry when you need to.', note: 'Check each answer by estimating first: round both numbers to the nearest hundred.',
    labels: { op: '+', a: '120-689', b: '105-299', n: '20', cols: '4', grade: 'Grade 3 · Number', hs: 'spine', score: 'Time: ______   Score: ____ / 20' }, brand: 'Elmwood School',
  }),
  // ---------- fractions / time ----------
  w('ws5i-frac-halves', 'i5WsFractions', 'sky', 'fredoka-nunito', 'Halves Thirds and Quarters Worksheet', ['education', 'kids'], ['fractions', 'halves', 'quarters', 'thirds', 'math', 'grade 2', 'shading'], {
    kicker: 'Maths · Fractions', head: 'Halves, Thirds & Quarters', sub: 'Count the equal parts. Write how many are shaded over how many in all.',
    labels: { max: '4', grade: 'Grade 2 · Fractions', hs: 'band' }, brand: 'Puddle Lane Primary',
  }),
  w('ws5i-frac-compare', 'i5WsFractions', 'terracotta', 'grotesk-plex', 'Comparing Fractions Worksheet', ['education'], ['fractions', 'comparing fractions', 'greater than less than', 'math', 'grade 4', 'number sense'], {
    kicker: 'Maths · Fractions', head: 'Fraction Detective', sub: 'Name, shade and compare fractions with denominators up to 10.',
    labels: { max: '10', grade: 'Grade 4 · Fractions', hs: 'frame' }, brand: 'Harbor Point School',
  }),
  w('ws5i-clock-quarter', 'i5WsClock', 'ocean', 'poppins-dmsans', 'Quarter Past and Quarter To Clock Worksheet', ['education', 'kids'], ['telling time', 'clock', 'quarter past', 'quarter to', 'analog clock', 'grade 2', 'math'], {
    kicker: 'Maths · Time', head: 'Quarter Past, Quarter To', sub: 'Each number on the clock stands for five minutes. Count around to read the minutes.',
    labels: { step: '15', grade: 'Grade 2 · Measurement', hs: 'tab' }, brand: 'Clockwork Primary',
  }),
  w('ws5i-clock-five', 'i5WsClock', 'lime', 'grotesk-plex', 'Telling Time to Five Minutes Worksheet', ['education'], ['telling time', 'clock', 'five minutes', 'analog clock', 'grade 3', 'math', 'time worksheet'], {
    kicker: 'Maths · Time', head: 'Five-Minute Time', sub: 'Read each clock to the nearest five minutes, then draw the hands on the blank clocks.',
    labels: { step: '5', grade: 'Grade 3 · Measurement', hs: 'spine' }, brand: 'Tidewater School',
  }),
  // ---------- spelling ----------
  w('ws5i-spell-oo', 'i5WsSpelling', 'mint', 'fredoka-nunito', 'Long OO Sound Spelling Worksheet', ['education', 'kids'], ['spelling', 'phonics', 'oo sound', 'spelling list', 'grade 1', 'look say cover write check'], {
    kicker: 'Spelling · Week 4', head: 'The “oo” Sound', sub: 'Say each word slowly and listen for the long “oo” sound.',
    items: ['moon', 'food', 'room', 'spoon', 'pool', 'boot', 'zoo', 'tooth'],
    labels: { grade: 'Grade 1 · Phonics', hs: 'band', extra: 'Write a silly sentence with three “oo” words.', xlines: '2' }, brand: 'Kite Hill Primary',
  }),
  w('ws5i-spell-science', 'i5WsSpelling', 'midnight', 'grotesk-plex', 'Science Words Spelling List Worksheet', ['education', 'science'], ['spelling', 'science vocabulary', 'spelling list', 'grade 5', 'key words', 'literacy'], {
    kicker: 'Spelling · Science', head: 'Science Spelling Words', sub: 'Learn these key words from our forces and motion topic.',
    items: ['gravity', 'friction', 'magnet', 'balance', 'motion', 'energy', 'surface', 'experiment', 'measure', 'predict', 'resistance', 'force'],
    labels: { grade: 'Grade 5 · Forces', hs: 'tab' }, brand: 'Newton Park School',
  }),
  w('ws5i-spell-tion', 'i5WsSpelling', 'lavender', 'playfair-lato', 'Words Ending in -tion Spelling Worksheet', ['education'], ['spelling', 'suffix', 'tion words', 'spelling list', 'grade 4', 'word study'], {
    kicker: 'Spelling · Suffixes', head: 'Words Ending in -tion', sub: 'The ending -tion sounds like “shun”. Practise each word.',
    items: ['action', 'station', 'fiction', 'nation', 'motion', 'question', 'section', 'mention', 'lotion', 'caution'],
    labels: { grade: 'Grade 4 · Word study', hs: 'spine' }, brand: 'Ashford Elementary',
  }),
  // ---------- label the diagram ----------
  w('ws5i-label-plant', 'i5WsLabel', 'mint', 'jakarta-jakarta', 'Parts of a Plant Labelling Worksheet', ['education', 'science', 'nature'], ['label the diagram', 'parts of a plant', 'botany', 'science diagram', 'grade 2', 'labelling'], {
    kicker: 'Science · Plants', head: 'Parts of a Plant', sub: 'Write the correct label in each box.',
    items: ['What job do the roots do?', 'Why do leaves need sunlight?'],
    labels: { art: 'plant', bank: 'flower|petal|leaf|stem|roots|soil', grade: 'Grade 2 · Plants', hs: 'tab' }, brand: 'Bloomfield Primary',
  }),
  w('ws5i-label-volcano', 'i5WsLabel', 'crimson', 'oswald-sourcesans', 'Parts of a Volcano Labelling Worksheet', ['education', 'science'], ['label the diagram', 'volcano', 'earth science', 'geology', 'grade 4', 'science diagram'], {
    kicker: 'Science · Earth', head: 'Inside a Volcano', sub: 'Label the parts of the volcano using the word list.',
    items: ['Where is magma stored before an eruption?', 'What is the difference between magma and lava?'],
    labels: { art: 'volcano', bank: 'ash cloud|crater|lava flow|vent|magma chamber|crust', grade: 'Grade 4 · Earth science', hs: 'band' }, brand: 'Ridgeview School',
  }),
  w('ws5i-label-cell', 'i5WsLabel', 'lavender', 'grotesk-plex', 'Animal Cell Labelling Worksheet', ['education', 'science'], ['label the diagram', 'animal cell', 'biology', 'cell parts', 'grade 6', 'science diagram'], {
    kicker: 'Biology · Cells', head: 'Label the Animal Cell', sub: 'Use the word list to label each part of the cell.',
    items: ['Which part controls the activities of the cell?', 'What do mitochondria provide for the cell?'],
    labels: { art: 'cell', bank: 'cell membrane|nucleus|mitochondrion|vacuole|ribosome|cytoplasm', grade: 'Grade 6 · Life science', hs: 'frame' }, brand: 'Lakeview Middle School',
  }),
  w('ws5i-label-earth', 'i5WsLabel', 'sunshine', 'montserrat-opensans', 'Layers of the Earth Labelling Worksheet', ['education', 'science'], ['label the diagram', 'layers of the earth', 'crust mantle core', 'geology', 'grade 5'], {
    kicker: 'Science · Earth', head: 'Layers of the Earth', sub: 'Label each layer, from the outside in.',
    items: ['Which layer do we live on?', 'Which layer is the hottest? Why do you think so?'],
    labels: { art: 'earth', bank: 'crust|mantle|outer core|inner core|land', grade: 'Grade 5 · Earth science', hs: 'spine' }, brand: 'Granite Falls School',
  }),
  w('ws5i-label-insect', 'i5WsLabel', 'forest', 'fredoka-nunito', 'Parts of an Insect Labelling Worksheet', ['education', 'science', 'nature'], ['label the diagram', 'insect', 'body parts', 'minibeasts', 'grade 3', 'science'], {
    kicker: 'Science · Minibeasts', head: 'Parts of an Insect', sub: 'Every insect has three body parts and six legs. Label them!',
    items: ['How many legs does an insect have?', 'What do insects use their antennae for?'],
    labels: { art: 'insect', bank: 'head|thorax|abdomen|antenna|wing|leg', grade: 'Grade 3 · Living things', hs: 'tab' }, brand: 'Fernwood Primary',
  }),
  w('ws5i-label-water', 'i5WsLabel', 'sky', 'poppins-dmsans', 'Water Cycle Diagram Labelling Worksheet', ['education', 'science', 'nature'], ['label the diagram', 'water cycle', 'evaporation', 'precipitation', 'grade 4', 'science diagram'], {
    kicker: 'Science · Weather', head: 'Label the Water Cycle', sub: 'Write the name of each stage in the boxes.',
    items: ['What makes water evaporate?', 'Name two kinds of precipitation.'],
    labels: { art: 'water', bank: 'evaporation|condensation|precipitation|collection|sun|run-off', grade: 'Grade 4 · Earth science', hs: 'band' }, brand: 'Cloudbank Elementary',
  }),
  // ---------- graphing ----------
  w('ws5i-graph-fruit', 'i5WsGraph', 'coral', 'fredoka-nunito', 'Favourite Fruit Bar Graph Worksheet', ['education', 'kids', 'food'], ['bar graph', 'graphing', 'data handling', 'tally', 'math', 'grade 2', 'statistics'], {
    kicker: 'Maths · Data', head: 'Our Favourite Fruit', sub: 'Class 2B voted for their favourite fruit. Colour the bar graph to show the results.',
    items: ['Apple|7', 'Banana|5', 'Mango|9', 'Grapes|4', 'Orange|6'],
    labels: { max: '10', qs: 'Which fruit was the most popular?;How many more votes did mango get than grapes?;How many children voted in total?', grade: 'Grade 2 · Data', hs: 'tab' }, brand: 'Orchard Road Primary', icon: 'noto:red-apple',
  }),
  w('ws5i-graph-weather', 'i5WsGraph', 'sky', 'grotesk-plex', 'Rainy Days Bar Graph Worksheet', ['education', 'science'], ['bar graph', 'graphing', 'weather data', 'data handling', 'grade 3', 'math', 'science'], {
    kicker: 'Maths · Data', head: 'Rainy Days in Spring', sub: 'The table shows how many days it rained each month. Draw the bars.',
    items: ['Mar|12', 'Apr|16', 'May|10', 'Jun|6'],
    labels: { max: '10', step: '2', th: 'Month|Rainy days', qs: 'Which month had the most rainy days?;What is the difference between April and June?;Predict July. Explain your thinking.', grade: 'Grade 3 · Statistics', hs: 'band' }, brand: 'Misty Vale School', icon: 'noto:umbrella-with-rain-drops',
  }),
  w('ws5i-graph-plane', 'i5WsGraph', 'slate', 'jakarta-jakarta', 'Plotting Coordinates Worksheet', ['education'], ['coordinates', 'coordinate grid', 'plotting points', 'graphing', 'math', 'grade 5', 'geometry'], {
    kicker: 'Maths · Geometry', head: 'Plot the Points', sub: 'Plot each point on the grid. Join them in order to reveal a shape.',
    items: ['A|(2, 2)', 'B|(8, 2)', 'C|(8, 6)', 'D|(5, 9)', 'E|(2, 6)'],
    labels: { kind: 'plane', max: '10', qs: 'What shape did you draw?;Which two points have the same y-coordinate?', grade: 'Grade 5 · Geometry', hs: 'frame' }, brand: 'Grid Hill Academy', icon: 'lucide:grid-3x3',
  }),
  w('ws5i-graph-pets', 'i5WsGraph', 'paper', 'poppins-dmsans', 'Class Pets Survey Graph Worksheet', ['education', 'kids'], ['bar graph', 'survey', 'data handling', 'pets', 'grade 1', 'math', 'graphing'], {
    kicker: 'Maths · Data', head: 'Pets in Our Class', sub: 'Count the pets in the table, then colour one box for each pet.',
    items: ['Dog|6', 'Cat|5', 'Fish|3', 'Bird|2', 'Rabbit|4'],
    labels: { max: '8', th: 'Pet|How many', qs: 'Which pet do most children have?;How many cats and dogs are there altogether?', grade: 'Grade 1 · Data', hs: 'spine' }, brand: 'Puppy Lane Primary', icon: 'noto:dog-face',
  }),
  // ---------- organizer charts ----------
  w('ws5i-chart-kwl-oceans', 'i5WsChart', 'ocean', 'jakarta-jakarta', 'Oceans KWL Chart Worksheet', ['education', 'nature'], ['kwl chart', 'graphic organizer', 'know want learned', 'oceans', 'research', 'grade 3'], {
    kicker: 'Graphic Organizer', head: 'KWL Chart', head2: 'Topic: Life in the Ocean', sub: 'Before, during and after our topic, fill in each column.',
    labels: { kind: 'kwl', prompts: 'Facts I already know…;Questions I have…;New things I found out…', grade: 'Grade 3 · Science', hs: 'band', score: '-' }, brand: 'Seaside Primary',
  }),
  w('ws5i-chart-kwl-romans', 'i5WsChart', 'terracotta', 'playfair-lato', 'Ancient Rome KWL Chart Worksheet', ['education', 'retro'], ['kwl chart', 'graphic organizer', 'history', 'ancient rome', 'research', 'grade 5'], {
    kicker: 'History · Graphic Organizer', head: 'What Do We Know About Rome?', head2: 'Topic: Daily Life in Ancient Rome',
    labels: { kind: 'kwl', prompts: 'Think about food, homes, schools…;What would you ask a Roman child?;Use your notes from the lesson.', grade: 'Grade 5 · History', hs: 'frame', score: '-' }, brand: 'Forum Hill School',
  }),
  w('ws5i-chart-cause', 'i5WsChart', 'crimson', 'oswald-sourcesans', 'Cause and Effect Organizer Worksheet', ['education'], ['cause and effect', 'graphic organizer', 'reading skills', 'comprehension', 'grade 4', 'literacy'], {
    kicker: 'Reading Skills', head: 'Cause and Effect', sub: 'Read each cause. Write what happened because of it.',
    labels: { kind: 'cause', prompts: 'It rained all night long.;Sam forgot to water his bean plant.;The class practised the play every day.;A strong wind blew across the park.', grade: 'Grade 4 · Reading', hs: 'tab', score: '-' }, brand: 'Maplewood Elementary',
  }),
  w('ws5i-chart-compare', 'i5WsChart', 'emerald', 'grotesk-plex', 'Frogs and Toads Compare Chart Worksheet', ['education', 'nature', 'science'], ['compare and contrast', 'comparison chart', 'graphic organizer', 'frogs and toads', 'amphibians', 'grade 3'], {
    kicker: 'Science · Compare', head: 'Frogs vs Toads', sub: 'Research both animals and fill in the comparison chart.',
    labels: { kind: 'compare', heads: 'Feature|Frog|Toad', prompts: 'Skin;Legs;Where it lives;Eggs;Fun fact', grade: 'Grade 3 · Living things', hs: 'spine', score: '-' }, brand: 'Lilypad Primary',
  }),
  w('ws5i-chart-compare-planets', 'i5WsChart', 'midnight', 'montserrat-opensans', 'Earth and Mars Comparison Worksheet', ['education', 'science'], ['compare and contrast', 'comparison chart', 'planets', 'earth and mars', 'space', 'grade 5'], {
    kicker: 'Science · Space', head: 'Earth and Mars', sub: 'Use books or trusted websites to compare the two planets.',
    labels: { kind: 'compare', heads: 'Question|Earth|Mars', prompts: 'Colour from space;Size;Length of a day;Water;Could people live there?', grade: 'Grade 5 · Space', hs: 'band', score: '-' }, brand: 'Redstone Academy',
  }),
  // ---------- organizer maps ----------
  w('ws5i-map-venn-seasons', 'i5WsMap', 'sunshine', 'fredoka-nunito', 'Summer and Winter Venn Diagram Worksheet', ['education', 'kids'], ['venn diagram', 'compare and contrast', 'graphic organizer', 'seasons', 'grade 2'], {
    kicker: 'Graphic Organizer', head: 'Summer and Winter', sub: 'Write what is different in each circle and what is the same in the middle.',
    labels: { kind: 'venn', heads: 'Summer|Winter|Both', grade: 'Grade 2 · Seasons', hs: 'tab', score: '-' }, brand: 'Four Seasons Primary',
  }),
  w('ws5i-map-venn-books', 'i5WsMap', 'blush', 'playfair-lato', 'Book and Movie Venn Diagram Worksheet', ['education'], ['venn diagram', 'compare book and film', 'graphic organizer', 'literacy', 'grade 5', 'book report'], {
    kicker: 'Literature · Compare', head: 'The Book vs the Film', sub: 'Compare a story you have read with its film version.',
    labels: { kind: 'venn', heads: 'The book|The film|Both', extra: 'Which did you prefer, and why?', grade: 'Grade 5 · Literature', hs: 'frame', score: '-' }, brand: 'Storybrook School',
  }),
  w('ws5i-map-story', 'i5WsMap', 'lavender', 'jakarta-jakarta', 'Story Map Graphic Organizer Worksheet', ['education'], ['story map', 'graphic organizer', 'story elements', 'reading', 'writing', 'grade 3'], {
    kicker: 'Reading · Story Elements', head: 'Story Map', sub: 'Fill in the parts of the story you have just read.',
    labels: { kind: 'story', grade: 'Grade 3 · Reading', hs: 'band', score: '-' }, brand: 'Bookworm Primary',
  }),
  w('ws5i-map-story-plan', 'i5WsMap', 'paper', 'dmserif-dmsans', 'Plan Your Own Story Worksheet', ['education'], ['story planner', 'creative writing', 'graphic organizer', 'story map', 'grade 4', 'writing'], {
    kicker: 'Writing · Plan', head: 'Plan Your Own Story', sub: 'Use the boxes to plan a story before you write it.',
    labels: { kind: 'story', heads: 'Working title|Main characters|Where and when|The big problem|Opening|Rising action|Climax|How it ends', grade: 'Grade 4 · Writing', hs: 'spine', score: '-' }, brand: 'Inkwell School',
  }),
  w('ws5i-map-web', 'i5WsMap', 'mint', 'poppins-dmsans', 'Main Idea and Details Web Worksheet', ['education'], ['main idea and details', 'idea web', 'graphic organizer', 'reading comprehension', 'grade 4', 'mind map'], {
    kicker: 'Reading Skills', head: 'Main Idea Web', sub: 'Write the main idea in the centre and a supporting detail in each box.',
    labels: { kind: 'web', heads: 'Main idea|Detail 1|Detail 2|Detail 3|Detail 4|Detail 5', grade: 'Grade 4 · Reading', hs: 'tab', score: '-' }, brand: 'Clearwater Elementary',
  }),
  // ---------- lab sheets ----------
  w('ws5i-lab-sink', 'i5WsLab', 'ocean', 'fredoka-nunito', 'Sink or Float Science Experiment Worksheet', ['education', 'science', 'kids'], ['science experiment', 'lab sheet', 'sink or float', 'hypothesis', 'grade 2', 'investigation'], {
    kicker: 'Science · Investigation', head: 'Sink or Float?', head2: 'Which objects will float in water?', sub: 'Work with a partner and record what you see.',
    items: ['a large bowl of water', 'a cork', 'a coin', 'an apple', 'a plastic spoon', 'a crayon'],
    labels: { steps: 'Fill the bowl with water.|Predict whether each object will sink or float.|Gently place one object in the water.|Watch closely and record what happens.|Dry the object and try the next one.', cols: 'Object|I predict|What happened', grade: 'Grade 2 · Materials', hs: 'band' }, brand: 'Splash Valley Primary',
  }),
  w('ws5i-lab-plants', 'i5WsLab', 'forest', 'grotesk-plex', 'Plant Growth Experiment Lab Sheet', ['education', 'science', 'nature'], ['science experiment', 'lab report', 'plant growth', 'fair test', 'grade 4', 'investigation'], {
    kicker: 'Science · Fair Test', head: 'Do Plants Need Light?', head2: 'How does sunlight affect how tall a bean plant grows?',
    items: ['2 bean seedlings in pots', 'water and a measuring cup', 'a ruler', 'a dark cupboard', 'a sunny windowsill'],
    labels: { steps: 'Measure both seedlings and record their height.|Place one pot on the windowsill and one in the cupboard.|Give each pot the same amount of water every day.|Measure both plants every two days for two weeks.', cols: 'Day|Plant in sunlight (cm)|Plant in the dark (cm)', hyp: 'I think the plant in ___ will grow taller because…', grade: 'Grade 4 · Plants', hs: 'tab' }, brand: 'Greenleaf Academy',
  }),
  w('ws5i-lab-magnets', 'i5WsLab', 'crimson', 'jakarta-jakarta', 'Magnet Investigation Lab Sheet', ['education', 'science'], ['science experiment', 'magnets', 'magnetic materials', 'lab sheet', 'grade 3', 'forces'], {
    kicker: 'Science · Forces', head: 'What Sticks to a Magnet?', head2: 'Which materials are magnetic?',
    items: ['a bar magnet', 'a paper clip', 'a wooden block', 'an aluminium can', 'a steel spoon', 'a rubber eraser'],
    labels: { steps: 'Sort the objects into two groups: magnetic and not magnetic.|Hold the magnet close to each object.|Record whether the object is pulled towards the magnet.|Compare your results with your predictions.', cols: 'Object|Prediction|Magnetic?', grade: 'Grade 3 · Forces', hs: 'frame' }, brand: 'North Pole Elementary',
  }),
  // ---------- times tables ----------
  w('ws5i-times-grid', 'i5WsTimes', 'sky', 'montserrat-opensans', 'Fill the Multiplication Grid Worksheet', ['education'], ['multiplication chart', 'times table grid', '12x12', 'math', 'grade 3', 'multiplication'], {
    kicker: 'Maths · Multiplication', head: 'Fill the Multiplication Grid', sub: 'Some answers are done. Fill in every empty square.',
    labels: { mode: 'grid', grade: 'Grade 3 · Multiplication', hs: 'band', score: '-' }, brand: 'Abacus Academy',
  }),
  w('ws5i-times-seven', 'i5WsTimes', 'coral', 'fredoka-nunito', 'Seven Times Table Practice Worksheet', ['education', 'kids'], ['times tables', '7 times table', 'multiplication', 'skip counting', 'grade 3', 'math'], {
    kicker: 'Maths · Times Tables', head: 'The 7 Times Table', sub: 'Fill in the answers, then skip count by sevens.',
    labels: { mode: 'focus', n: '7', grade: 'Grade 3 · Times tables', hs: 'tab', score: 'Score:   ____ / 12' }, brand: 'Lucky Seven Primary',
  }),
  w('ws5i-times-four', 'i5WsTimes', 'lavender', 'poppins-dmsans', 'Four Times Table Practice Worksheet', ['education', 'kids'], ['times tables', '4 times table', 'multiplication', 'skip counting', 'grade 2', 'math'], {
    kicker: 'Maths · Times Tables', head: 'The 4 Times Table', sub: 'Double, then double again! Fill in each answer.',
    labels: { mode: 'focus', n: '4', grade: 'Grade 2 · Times tables', hs: 'spine', score: 'Score:   ____ / 12' }, brand: 'Clover Field School',
  }),
  // ---------- word problems ----------
  w('ws5i-word-shop', 'i5WsWord', 'mint', 'jakarta-jakarta', 'School Fair Money Word Problems Worksheet', ['education'], ['word problems', 'money', 'math', 'problem solving', 'grade 3', 'story problems'], {
    kicker: 'Maths · Problem Solving', head: 'At the School Fair', sub: 'Read each problem carefully. Show how you worked out the answer.',
    items: ['Ava buys a lemonade for $2 and a cupcake for $3. How much does she spend?|noto:cupcake|dollars', 'Cookies cost $1 each. Ben has $10. How many cookies can he buy and still have $4 left?|noto:cookie|cookies', 'The class sold 36 raffle tickets on Monday and 48 on Tuesday. How many tickets did they sell?|noto:ticket|tickets', 'A balloon costs 75 cents. How much do four balloons cost?|noto:balloon|cents'],
    labels: { grade: 'Grade 3 · Money', hs: 'tab' }, brand: 'Fairview Primary',
  }),
  w('ws5i-word-garden', 'i5WsWord', 'forest', 'fredoka-nunito', 'Garden Word Problems Worksheet', ['education', 'kids', 'nature'], ['word problems', 'addition and subtraction', 'math', 'problem solving', 'grade 2', 'garden'], {
    kicker: 'Maths · Problem Solving', head: 'Garden Maths', sub: 'Draw a picture or use a number line to help you.',
    items: ['There are 14 sunflowers. 6 more grow. How many sunflowers now?|noto:sunflower|flowers', 'A bee visits 9 flowers, then 8 more. How many flowers did it visit?|noto:honeybee|flowers', 'Mia picks 20 tomatoes and gives 7 to her neighbour. How many are left?|noto:tomato|tomatoes', 'Each row has 5 carrots. There are 3 rows. How many carrots?|noto:carrot|carrots'],
    labels: { grade: 'Grade 2 · Number', hs: 'band' }, brand: 'Sprout Hill Primary',
  }),
  w('ws5i-word-trip', 'i5WsWord', 'slate', 'grotesk-plex', 'Field Trip Multi-Step Word Problems Worksheet', ['education'], ['word problems', 'multi-step problems', 'multiplication', 'division', 'grade 5', 'problem solving'], {
    kicker: 'Maths · Multi-Step', head: 'Planning the Field Trip', sub: 'Each problem needs more than one step. Plan, solve, then check.',
    items: ['A bus holds 42 students. 156 students are going. How many buses are needed?|noto:bus|buses', 'Tickets cost $8 for students and $12 for adults. What is the cost for 25 students and 5 adults?|noto:admission-tickets|dollars', 'The trip leaves at 8:45 and takes 1 hour 35 minutes. What time does it arrive?|noto:alarm-clock|time', 'Lunch packs come in boxes of 12. How many boxes are needed for 156 students?|noto:sandwich|boxes'],
    labels: { grade: 'Grade 5 · Problem solving', hs: 'frame' }, brand: 'Summit Ridge School',
  }),
];
