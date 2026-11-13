/** W5-I content: worksheets (A4) — reading, vocabulary, grammar, maths, science, social studies. Original copy. */
import type { Entry } from '../catalog.ts';
import { mk, F_WS } from './w5i-tags.ts';
import { W5I_WS_B } from './w5i-ws2.ts';

const w = mk('worksheet', F_WS, 'a4');

export const W5I_WS_A: Entry[] = [
  // ---------- reading comprehension ----------
  w('ws5i-read-lighthouse', 'i5WsReading', 'ocean', 'poppins-dmsans', 'The Lighthouse Keeper Reading Worksheet', ['education', 'kids'], ['reading comprehension', 'reading passage', 'grade 3', 'grade 4', 'literacy', 'english language arts', 'questions'], {
    kicker: 'Reading · Grade 4', head: 'The Lighthouse Keeper', sub: 'Read the passage carefully, then answer the questions below in full sentences.', head2: 'A Light for the Boats',
    body: 'Mira lived with her grandfather in a white lighthouse at the edge of Gull Point. Every evening, just before sunset, they climbed one hundred and twelve steps to the lamp room at the very top.\nGrandpa wiped the big glass lens until it sparkled. Then Mira pressed the brass switch, and a beam of light swept slowly across the dark water. Out at sea, the fishing boats saw the light and knew where the rocks were hidden.\nOne stormy night the power went out. Mira remembered the old oil lamp in the cupboard. Together they carried it up the stairs and kept it burning until morning. When the boats came home safely, the whole village cheered for the keepers of Gull Point.',
    items: ['Where did Mira and her grandfather live?', 'Why was the light important to the fishing boats?', 'What happened on the stormy night? || The boats got lost | The power went out | The lamp broke', 'How do you think Mira felt when the village cheered? Explain.'],
    brand: 'Harbourview Primary', labels: { grade: 'English Language Arts', hs: 'tab' }, icon: 'noto:lighthouse',
  }),
  w('ws5i-match-weather', 'i5WsMatch', 'sky', 'jakarta-jakarta', 'Weather Words Vocabulary Matching Worksheet', ['education', 'science'], ['vocabulary', 'matching', 'match the words', 'weather', 'science vocabulary', 'grade 3', 'definitions'], {
    kicker: 'Science Vocabulary', head: 'Weather Words', sub: 'Draw a line from each word to its meaning. The first one is done for you.',
    items: ['forecast|A guess about what the weather will be like soon', 'humidity|The amount of water vapour in the air', 'drizzle|Very light rain made of tiny drops', 'thermometer|A tool that measures temperature', 'breeze|A gentle, light wind', 'hail|Small balls of ice that fall from storm clouds', 'climate|The usual weather of a place over many years'],
    labels: { extra: 'Write two sentences about today’s weather using words from the list.', grade: 'Grade 3 · Unit 5', hs: 'band', xlines: '3' }, brand: 'Maple Grove School', icon: 'noto:sun-behind-rain-cloud',
  }),
  w('ws5i-blank-plants', 'i5WsBlanks', 'mint', 'fredoka-nunito', 'How Plants Grow Fill in the Blanks Worksheet', ['education', 'science', 'nature'], ['fill in the blanks', 'cloze', 'plants', 'life cycle', 'word bank', 'grade 2', 'science'], {
    kicker: 'Science · Plants', head: 'How Plants Grow', sub: 'Use the words in the word bank to complete each sentence.',
    items: ['A plant begins its life as a small ___.', 'The ___ grow down into the soil and drink up water.', 'Green ___ use sunlight to make food for the plant.', 'Plants need air, water and ___ to grow.', 'Bees carry ___ from one flower to another.', 'The ___ holds the plant up and carries water to the leaves.'],
    labels: { bank: 'seed|roots|leaves|sunlight|pollen|stem', grade: 'Grade 2 · Living things', hs: 'frame' }, note: 'Bonus: Name one plant that grows in your neighbourhood.', brand: 'Sunnyfield Elementary', icon: 'noto:seedling',
  }),
  w('ws5i-drill-add2', 'i5WsDrill', 'coral', 'montserrat-opensans', 'Two-Digit Addition Drill Worksheet', ['education', 'kids'], ['math', 'maths', 'addition', 'two-digit addition', 'math drill', 'arithmetic', 'grade 2', 'practice'], {
    kicker: 'Maths · Addition', head: 'Two-Digit Addition Sprint', sub: 'Add the numbers. Remember to start with the ones column!', note: 'Tip: if the ones add up to 10 or more, carry the ten to the tens column.',
    labels: { op: '+', a: '11-89', b: '10-49', n: '24', cols: '4', grade: 'Grade 2 · Number', hs: 'spine' }, brand: 'Oakridge Primary',
  }),
  w('ws5i-frac-intro', 'i5WsFractions', 'lavender', 'poppins-dmsans', 'Fractions Practice Worksheet', ['education', 'kids'], ['fractions', 'math', 'maths', 'shading fractions', 'comparing fractions', 'grade 3', 'pie chart'], {
    kicker: 'Maths · Fractions', head: 'Fraction Fun', sub: 'Look at each shape. Count the equal parts and the shaded parts.',
    labels: { max: '8', grade: 'Grade 3 · Fractions', hs: 'tab' }, brand: 'Westbrook Academy',
  }),
  w('ws5i-clock-half', 'i5WsClock', 'sunshine', 'fredoka-nunito', 'Telling Time to the Half Hour Worksheet', ['education', 'kids'], ['telling time', 'clock', 'analog clock', 'half past', 'o’clock', 'grade 1', 'math'], {
    kicker: 'Maths · Time', head: 'O’clock and Half Past', sub: 'Look at the hands. The short hand shows the hour, the long hand shows the minutes.',
    labels: { step: '30', grade: 'Grade 1 · Measurement', hs: 'band' }, brand: 'Little Oaks School',
  }),
  w('ws5i-spell-silent', 'i5WsSpelling', 'terracotta', 'dmserif-dmsans', 'Silent Letters Spelling Practice Worksheet', ['education'], ['spelling', 'spelling list', 'look say cover write check', 'phonics', 'silent letters', 'grade 3', 'literacy'], {
    kicker: 'Spelling · Week 12', head: 'Silent Letters', sub: 'Look at each word, say it aloud, cover it, write it, then check your spelling.',
    items: ['knock', 'write', 'lamb', 'honest', 'gnome', 'island', 'listen', 'wrist', 'thumb', 'knight'],
    labels: { grade: 'Grade 3 · Spelling', hs: 'frame' }, brand: 'Riverside Elementary',
  }),
];

export const W5I_WS: Entry[] = [...W5I_WS_A, ...W5I_WS_B];
