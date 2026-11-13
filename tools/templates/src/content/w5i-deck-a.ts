/** W5-I decks A: Chalkboard, Lab blueprint, Museum exhibit, Textbook chapter systems. Original lesson copy; fictional teachers and schools. */
import type { Entry } from '../catalog.ts';
import { deck, O, C, V, S, Y, P, Q, N, L, A, R, Z } from './w5i-deck-h.ts';

export const W5I_DECK_A: Entry[] = [
  // ---------------- Chalkboard ----------------
  deck('pr5i-chalk-fractions', 'i5DeckChalk', 'forest', 'poppins-dmsans', 'Chalkboard Fractions Lesson Slides', ['education', 'kids'], ['math', 'maths', 'fractions', 'grade 3', 'chalkboard', 'elementary'], {
    kicker: 'Maths · Grade 3', head: 'Fractions Are Fair Shares', sub: 'Halves, thirds and quarters with pizza, paper and number lines', name: 'Ms. Adeyemi', brand: 'Brookside Primary', web: 'brookside.example',
  }, [
    O('Today we will…', ['Explain what a fraction means', 'Name halves, thirds and quarters', 'Compare fractions with the same denominator', 'Place simple fractions on a number line'], 'lucide:pizza'),
    C('What is a fraction?', 'A fraction is one or more equal parts of a whole. The bottom number says how many equal parts there are; the top number says how many parts we are talking about.', ['Equal parts matter!', '3/4 means 3 of 4 equal parts'], { ic: 'lucide:chart-pie' }),
    V('Fraction words', ['Numerator|The top number: how many parts we have', 'Denominator|The bottom number: how many equal parts in the whole', 'Whole|The full shape, set or object before it is shared']),
    S('Folding a paper strip', ['Fold in half|Crease a strip of paper so both sides match', 'Fold again|Now you have four equal parts called quarters', 'Shade|Colour three parts and write 3/4', 'Compare|Hold it next to a friend’s strip']),
    P('Which is bigger?', 'Same denominator|Compare the numerators;3/8 is less than 5/8;More parts = more of the whole', 'Same numerator|Compare the denominators;1/3 is more than 1/6;Fewer parts = bigger pieces'),
    Q('Quick check', 'A pizza is cut into 8 equal slices. You eat 3. What fraction did you eat?', ['3/5', '3/8', '5/8', '8/3'], 'B'),
    A('Fraction hunt', 'Work with your table group to find fractions around the classroom.', '15 min', ['Find a set of objects and count them', 'Write a fraction for one colour or shape', 'Draw it on your mini whiteboard', 'Share one example with the class']),
    R('Remember', ['Fractions are equal parts of a whole', 'Numerator on top, denominator below', 'Same denominator: compare the tops', 'Number lines show fractions between 0 and 1']),
    Z('Great work, fraction experts!', 'Homework: draw a pizza, a chocolate bar and a garden and shade a different fraction of each.'),
  ], true),
  // ---------------- Lab blueprint ----------------
  deck('pr5i-lab-states-matter', 'i5DeckLab', 'sky', 'grotesk-plex', 'States of Matter Science Lab Slides', ['education', 'science'], ['science', 'states of matter', 'solid liquid gas', 'chemistry', 'grade 5', 'physical science'], {
    kicker: 'Science · Grade 5', head: 'Solids, Liquids and Gases', sub: 'How particles move and what happens when we heat or cool them', name: 'Mr. Lindqvist', brand: 'Northgate Middle School', web: 'northgate-science.example',
  }, [
    O('Learning goals', ['Describe solids, liquids and gases', 'Explain particle movement in each state', 'Name the changes of state', 'Predict what heating and cooling will do'], 'lucide:flask-conical'),
    P('Solid vs liquid', 'Solid|Keeps its own shape;Particles packed tightly;Particles only vibrate', 'Liquid|Takes the shape of its container;Particles close but sliding;Can be poured'),
    C('Gases fill any space', 'Gas particles are far apart and move quickly in every direction. A gas spreads out to fill whatever container it is in, which is why we can smell cooking from another room.', ['Easy to squash', 'No fixed shape or volume'], { ic: 'lucide:wind' }),
    Y('Changes of state', 'Adding or removing heat moves matter from one state to another.', ['Melting|solid to liquid', 'Boiling|liquid to gas', 'Condensing|gas to liquid', 'Freezing|liquid to solid'], 'lucide:thermometer'),
    V('Key vocabulary', ['Particle|A tiny piece of matter, too small to see', 'Evaporation|A liquid slowly turning into a gas at its surface', 'Melting point|The temperature where a solid becomes a liquid', 'Volume|How much space something takes up']),
    N('Water by the numbers', ['0 °C|Water freezes and ice melts', '100 °C|Water boils at sea level', '3|States of water we see every day'], 'Measured at normal air pressure'),
    Q('Check your thinking', 'Which change of state happens when a puddle dries up on a sunny day?', ['Melting', 'Freezing', 'Evaporation', 'Condensing'], 'C'),
    A('Ice cube race', 'Predict, test and record how fast ice melts in different places.', '20 min', ['Place one ice cube in each cup', 'Put cups in sun, shade and a bowl of salt', 'Time each cube until fully melted', 'Record results in your lab table']),
    R('Lab summary', ['Solids keep their shape', 'Liquids flow and take the container’s shape', 'Gases spread to fill any space', 'Heating and cooling change states']),
    Z('Questions for the lab?', 'Next lesson: mixtures and how to separate them. Bring an empty clear jar.'),
  ]),
  // ---------------- Museum ----------------
  deck('pr5i-museum-ancient-rome', 'i5DeckMuseum', 'terracotta', 'dmserif-dmsans', 'Daily Life in Ancient Rome History Slides', ['education', 'retro'], ['history', 'ancient rome', 'romans', 'social studies', 'grade 6', 'ancient history'], {
    kicker: 'History · Year 6', head: 'Daily Life in Ancient Rome', sub: 'Homes, food, school and work two thousand years ago', name: 'Mrs. Castellano', brand: 'Hillcrest Academy', web: 'hillcrest-history.example', labels: { photo: 'city', tag: 'Gallery guide' },
  }, [
    O('In this gallery', ['Describe a Roman home and family', 'Compare rich and poor Romans', 'Explain what Roman children learned', 'Use sources to ask good questions'], 'lucide:landmark'),
    C('A city of a million people', 'At its height, Rome was one of the largest cities in the world. Most people lived in crowded apartment blocks, while wealthy families owned a house with a courtyard and garden.', ['Busy streets and markets', 'Public baths for everyone'], { p: 'city' }),
    P('Rich and poor', 'Wealthy Romans|Large house called a domus;Slaves and servants;Feasts lying on couches', 'Ordinary Romans|Small flat in an insula;Cooked on simple stoves;Bought hot food in the street'),
    L('A Roman day', ['Dawn|Families wake and eat bread', 'Morning|Work, school and market', 'Afternoon|Visit the public baths', 'Evening|Main meal with family']),
    V('Words from the past', ['Forum|The main public square for markets and meetings', 'Insula|An apartment block for city families', 'Toga|A long wrapped garment worn by citizens']),
    N('Rome in numbers', ['11|Aqueducts bringing fresh water', '1 million|People living in the city', '50,000|Seats in the great arena'], 'Approximate figures for discussion'),
    Q('Gallery question', 'Where would a wealthy Roman family most likely live?', ['An insula', 'A domus', 'A forum', 'An aqueduct'], 'B'),
    R('What we discovered', ['Rome was huge and crowded', 'Homes showed who was rich or poor', 'Baths and forums brought people together', 'Children learned reading, writing and maths']),
    Z('Thank you for visiting', 'Exit task: write a diary entry for one day as a Roman child.'),
  ]),
  // ---------------- Textbook ----------------
  deck('pr5i-text-photosynthesis', 'i5DeckText', 'mint', 'notoserif-playfair', 'Photosynthesis Textbook Chapter Slides', ['education', 'science', 'nature'], ['biology', 'photosynthesis', 'plants', 'science', 'grade 7', 'life science'], {
    kicker: 'Biology · Grade 7', head: 'How Plants Make Food', sub: 'Photosynthesis: sunlight, water and carbon dioxide become sugar and oxygen', name: 'Dr. Osei', brand: 'Lakeview Secondary', web: 'lakeview-bio.example', labels: { ch: '4' },
  }, [
    O('By the end of this chapter', ['State the word equation for photosynthesis', 'Name the parts of a leaf involved', 'Explain why plants need light', 'Describe how oxygen is released'], 'lucide:leaf', 'Plants are producers: they make their own food.'),
    C('Sunlight becomes food', 'In the chloroplasts of leaf cells, the green pigment chlorophyll captures light energy. The plant uses it to join water and carbon dioxide into glucose, a sugar it can store or use.', ['Happens mostly in leaves', 'Releases oxygen as a by-product'], { p: 'plants', m: 'Chlorophyll is what makes leaves look green.' }),
    S('The process step by step', ['Water in|Roots take up water from the soil', 'Gas in|Leaves take in carbon dioxide through stomata', 'Light captured|Chlorophyll absorbs sunlight', 'Sugar made|Glucose is made and oxygen leaves the leaf'], 'Stomata open and close like tiny doors.'),
    V('Key terms', ['Chlorophyll|Green pigment that absorbs light', 'Stomata|Tiny pores on the underside of leaves', 'Glucose|A simple sugar the plant uses for energy', 'Producer|A living thing that makes its own food']),
    Y('Gas exchange', 'Plants and animals swap gases in a constant loop.', ['Plants|take in CO₂', 'Oxygen|released to the air', 'Animals|breathe in oxygen', 'CO₂|breathed back out'], 'lucide:refresh-cw', 'Respiration and photosynthesis balance each other.'),
    Q('Check your understanding', 'Which gas do plants release during photosynthesis?', ['Carbon dioxide', 'Nitrogen', 'Oxygen', 'Hydrogen'], 'C'),
    A('Leaf investigation', 'Test whether a leaf kept in the dark still makes starch.', '25 min', ['Cover part of a leaf with foil for two days', 'Remove the leaf and soften it in warm water', 'Add iodine solution with your teacher', 'Compare covered and uncovered areas']),
    R('Chapter summary', ['Light + water + CO₂ make glucose', 'Chlorophyll captures light energy', 'Oxygen is released through stomata', 'Plants feed almost every food chain'], 'Revise the word equation before the quiz.'),
    Z('Ready for the chapter quiz?', 'Review questions 1–8 on page 64 and sketch a labelled leaf cross-section.'),
  ], true),
];
