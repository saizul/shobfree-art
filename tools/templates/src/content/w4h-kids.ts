/** W4-H kids' worksheets (A4). Original activities; pictures are Noto emoji icons (Apache-2.0). */
import type { Entry } from '../catalog.ts';
import { hh } from './w4h-def.ts';

const ws = hh('worksheet');
const site = 'Little Learners Printables · littlelearners.example';

export const letter = (L: string, pal: string, fonts: string, pics: string[], opts: string[], extra: string[] = []) =>
  ws(`ws4h-letter-${L.toLowerCase()}`, 'h4WsLetter', pal, fonts, `Letter ${L} tracing worksheet`, ['topic:kids', 'topic:education', 'alphabet', 'letter tracing', 'handwriting', 'phonics', 'preschool', `letter ${L.toLowerCase()}`, ...extra], {
    kicker: 'Alphabet · Pre-K & Kindergarten', head: `Letter ${L} is for…`, sub: `Say each word out loud. Listen for the /${L.toLowerCase()}/ sound at the start.`, brand: site, icon: pics[0]!.split('|')[0], items: pics, icons: opts, labels: { letter: L },
  });
export const number = (n: number, word: string, pal: string, fonts: string, icon: string) =>
  ws(`ws4h-number-${n}`, 'h4WsNumber', pal, fonts, `Number ${n} worksheet (${word})`, ['topic:kids', 'topic:education', 'numbers', 'counting', 'math worksheet', 'kindergarten', `number ${n}`, 'ten frame'], {
    kicker: 'Numbers · Kindergarten', head: `Number of the day: ${n}`, sub: `Trace the number ${n} and the word “${word}”. Then try the activities below.`, brand: site, icon, labels: { n: String(n), word },
  });

export const W4H_KIDS: Entry[] = [
  letter('A', 'sky', 'fredoka-nunito', ['noto:red-apple|apple', 'noto:ant|ant', 'noto:airplane|airplane'], ['noto:ant', 'noto:sun', 'noto:red-apple', 'noto:dog-face', 'noto:airplane', 'noto:fish']),
  letter('B', 'candy', 'baloo-fredoka', ['noto:banana|banana', 'noto:butterfly|butterfly', 'noto:bus|bus'], ['noto:cat-face', 'noto:banana', 'noto:bus', 'noto:egg', 'noto:butterfly', 'noto:sun']),
  letter('C', 'mint', 'fredoka-nunito', ['noto:cat-face|cat', 'noto:carrot|carrot', 'noto:cupcake|cupcake'], ['noto:carrot', 'noto:frog', 'noto:cupcake', 'noto:cat-face', 'noto:pear', 'noto:owl']),
  letter('D', 'sunshine', 'fredoka-nunito', ['noto:dog-face|dog', 'noto:duck|duck', 'noto:dolphin|dolphin'], ['noto:duck', 'noto:lion', 'noto:dolphin', 'noto:bus', 'noto:dog-face', 'noto:kite']),
  letter('E', 'lavender', 'baloo-fredoka', ['noto:egg|egg', 'noto:elephant|elephant', 'noto:eagle|eagle'], ['noto:elephant', 'noto:sun', 'noto:egg', 'noto:zebra', 'noto:eagle', 'noto:carrot']),
  letter('M', 'coral', 'fredoka-nunito', ['noto:monkey-face|monkey', 'noto:mushroom|mushroom', 'noto:mouse-face|mouse'], ['noto:mouse-face', 'noto:tomato', 'noto:mushroom', 'noto:bear', 'noto:monkey-face', 'noto:kite']),
  letter('S', 'ocean', 'fredoka-nunito', ['noto:sun|sun', 'noto:snail|snail', 'noto:strawberry|strawberry'], ['noto:snail', 'noto:ant', 'noto:sun', 'noto:pig-face', 'noto:strawberry', 'noto:owl']),
  letter('T', 'terracotta', 'baloo-fredoka', ['noto:tiger-face|tiger', 'noto:turtle|turtle', 'noto:tomato|tomato'], ['noto:turtle', 'noto:duck', 'noto:tomato', 'noto:egg', 'noto:tiger-face', 'noto:fox']),
  letter('R', 'blush', 'fredoka-nunito', ['noto:rabbit-face|rabbit', 'noto:rocket|rocket', 'noto:rainbow|rainbow'], ['noto:rocket', 'noto:sun', 'noto:rainbow', 'noto:lion', 'noto:rabbit-face', 'noto:cow-face']),
  letter('W', 'emerald', 'fredoka-nunito', ['noto:watermelon|watermelon', 'noto:whale|whale', 'noto:waving-hand|wave'], ['noto:whale', 'noto:bear', 'noto:watermelon', 'noto:kite', 'noto:waving-hand', 'noto:fox']),
  number(1, 'one', 'sky', 'fredoka-nunito', 'noto:sun'),
  number(2, 'two', 'mint', 'baloo-fredoka', 'noto:butterfly'),
  number(3, 'three', 'coral', 'fredoka-nunito', 'noto:strawberry'),
  number(5, 'five', 'lavender', 'fredoka-nunito', 'noto:star'),
  number(7, 'seven', 'sunshine', 'baloo-fredoka', 'noto:soccer-ball'),
  number(10, 'ten', 'ocean', 'fredoka-nunito', 'noto:balloon'),
  ws('ws4h-maze-bee', 'h4WsMaze', 'sunshine', 'fredoka-nunito', 'Bee to flower maze worksheet', ['topic:kids', 'maze', 'puzzle', 'activity sheet', 'fine motor', 'bee', 'spring'], {
    kicker: 'Puzzle time · Ages 4–6', head: 'Help the bee find the flower', sub: 'Draw a line from the bee to the sunflower without crossing any walls.', brand: site, icon: 'noto:honeybee', labels: { from: 'noto:honeybee', to: 'noto:sunflower', cols: '8', rows: '10' },
  }),
  ws('ws4h-maze-rocket', 'h4WsMaze', 'royal', 'baloo-fredoka', 'Rocket to the moon maze worksheet', ['topic:kids', 'topic:science', 'maze', 'puzzle', 'space', 'activity sheet', 'rocket'], {
    kicker: 'Space puzzles · Ages 6–8', head: 'Fly the rocket to the moon', sub: 'Find the only path through the asteroid field.', brand: site, icon: 'noto:rocket', labels: { from: 'noto:rocket', to: 'noto:crescent-moon', cols: '12', rows: '14' },
  }),
  ws('ws4h-maze-dog', 'h4WsMaze', 'mint', 'fredoka-nunito', 'Dog to bone maze worksheet', ['topic:kids', 'maze', 'puzzle', 'pets', 'activity sheet', 'dog'], {
    kicker: 'Puzzle time · Ages 5–7', head: 'Lead the puppy to the bone', sub: 'Start at the puppy. Trace the path to its tasty bone.', brand: site, icon: 'noto:dog-face', labels: { from: 'noto:dog-face', to: 'noto:bone', cols: '10', rows: '12' },
  }),
  ws('ws4h-maze-fish', 'h4WsMaze', 'ocean', 'baloo-fredoka', 'Under the sea maze worksheet', ['topic:kids', 'topic:nature', 'maze', 'puzzle', 'ocean', 'activity sheet', 'fish'], {
    kicker: 'Ocean puzzles · Ages 7–9', head: 'Swim home to the shell', sub: 'Guide the little fish through the coral to its shell. Use a pencil first!', brand: site, icon: 'noto:tropical-fish', labels: { from: 'noto:tropical-fish', to: 'noto:spiral-shell', cols: '14', rows: '16' },
  }),
  ws('ws4h-wordsearch-animals', 'h4WsWordSearch', 'forest', 'fredoka-nunito', 'Animals word search worksheet', ['topic:kids', 'topic:nature', 'word search', 'puzzle', 'animals', 'spelling', 'vocabulary'], {
    kicker: 'Word puzzles · Grade 1–2', head: 'Animal word search', sub: 'Find each animal word. Words go across, down or diagonally.', brand: site, icon: 'noto:lion', labels: { n: '10' },
    items: ['noto:lion|LION', 'noto:zebra|ZEBRA', 'noto:frog|FROG', 'noto:owl|OWL', 'noto:bear|BEAR', 'noto:duck|DUCK', 'noto:fox|FOX', 'noto:snail|SNAIL'],
  }),
  ws('ws4h-wordsearch-fruit', 'h4WsWordSearch', 'coral', 'baloo-fredoka', 'Fruit word search worksheet', ['topic:kids', 'topic:food', 'word search', 'puzzle', 'fruit', 'spelling', 'healthy eating'], {
    kicker: 'Word puzzles · Grade 1–2', head: 'Fruity word search', sub: 'Find and circle the fruit names hiding in the grid.', brand: site, icon: 'noto:grapes', labels: { n: '10', diag: '0' },
    items: ['noto:red-apple|APPLE', 'noto:banana|BANANA', 'noto:grapes|GRAPES', 'noto:pear|PEAR', 'noto:lemon|LEMON', 'noto:mango|MANGO', 'noto:cherries|CHERRY', 'noto:kiwi-fruit|KIWI'],
  }),
  ws('ws4h-wordsearch-weather', 'h4WsWordSearch', 'sky', 'fredoka-nunito', 'Weather word search worksheet', ['topic:kids', 'topic:science', 'word search', 'weather', 'puzzle', 'vocabulary', 'seasons'], {
    kicker: 'Science words · Grade 2–3', head: 'Weather word search', sub: 'Find the weather words. Tick each one when you find it.', brand: site, icon: 'noto:sun', labels: { n: '11' },
    items: ['noto:sun|SUNNY', 'noto:cloud|CLOUDY', 'noto:cloud-with-rain|RAIN', 'noto:snowflake|SNOW', 'noto:high-voltage|STORM', 'noto:tornado|WINDY', 'noto:rainbow|RAINBOW', 'noto:umbrella|UMBRELLA'],
  }),
  ws('ws4h-wordsearch-school', 'h4WsWordSearch', 'lavender', 'baloo-fredoka', 'Back to school word search worksheet', ['topic:kids', 'topic:education', 'word search', 'back to school', 'puzzle', 'classroom', 'spelling'], {
    kicker: 'Back to school', head: 'School supplies word search', sub: 'Find the things you might pack in your school bag.', brand: site, icon: 'noto:backpack', labels: { n: '11' },
    items: ['noto:pencil|PENCIL', 'noto:books|BOOK', 'noto:straight-ruler|RULER', 'noto:scissors|SCISSORS', 'noto:backpack|BAG', 'noto:crayon|CRAYON', 'noto:paintbrush|BRUSH', 'noto:abacus|ABACUS'],
  }),
  ws('ws4h-dots-star', 'h4WsDots', 'royal', 'fredoka-nunito', 'Star dot-to-dot worksheet (1–10)', ['topic:kids', 'dot to dot', 'connect the dots', 'counting', 'numbers', 'activity sheet', 'star'], {
    kicker: 'Connect the dots · 1 to 10', head: 'Join the dots: twinkle star', sub: 'Start at 1 and join the dots in order to finish the picture.', brand: site, icon: 'noto:star', labels: { shape: 'star', after: 'Now colour your star bright yellow!' },
  }),
  ws('ws4h-dots-house', 'h4WsDots', 'terracotta', 'baloo-fredoka', 'House dot-to-dot worksheet', ['topic:kids', 'dot to dot', 'connect the dots', 'counting', 'activity sheet', 'house'], {
    kicker: 'Connect the dots · 1 to 11', head: 'Join the dots: a cosy house', sub: 'Count as you join each dot. Then add windows and a garden.', brand: site, icon: 'noto:house', labels: { shape: 'house', after: 'Draw windows, a sun and a garden!' },
  }),
  ws('ws4h-dots-fish', 'h4WsDots', 'ocean', 'fredoka-nunito', 'Fish dot-to-dot worksheet', ['topic:kids', 'dot to dot', 'connect the dots', 'ocean', 'counting', 'activity sheet', 'fish'], {
    kicker: 'Connect the dots · 1 to 12', head: 'Join the dots: who is swimming?', sub: 'Join 1 to 12 and find out who lives in the sea.', brand: site, icon: 'noto:tropical-fish', labels: { shape: 'fish', after: 'Give your fish stripes and bubbles!' },
  }),
  ws('ws4h-dots-rocket', 'h4WsDots', 'dusk', 'baloo-fredoka', 'Rocket dot-to-dot worksheet', ['topic:kids', 'topic:science', 'dot to dot', 'connect the dots', 'space', 'counting', 'rocket'], {
    kicker: 'Connect the dots · 1 to 11', head: 'Join the dots: blast off!', sub: 'Count carefully and join the dots to build your rocket.', brand: site, icon: 'noto:rocket', labels: { shape: 'rocket', after: 'Add flames, stars and planets!' },
  }),
  ws('ws4h-colornum-heart', 'h4WsColorNumber', 'candy', 'fredoka-nunito', 'Colour-by-number heart worksheet', ['topic:kids', 'colour by number', 'color by number', 'coloring page', 'numbers', 'heart', 'art activity'], {
    kicker: 'Colour by number · Ages 4+', head: 'Colour by number: a happy heart', sub: 'Colour each square using the key. What picture appears?', brand: site, icon: 'noto:red-heart', labels: { pic: 'heart' },
    items: ['1|Dark red|#9d1c2b', '2|Pink|#f48fb1'],
  }),
  ws('ws4h-colornum-house', 'h4WsColorNumber', 'sky', 'baloo-fredoka', 'Colour-by-number house worksheet', ['topic:kids', 'colour by number', 'color by number', 'coloring page', 'house', 'numbers', 'art activity'], {
    kicker: 'Colour by number · Ages 5+', head: 'Colour by number: home sweet home', sub: 'Match each number to its colour. Finish the whole house!', brand: site, icon: 'noto:house', labels: { pic: 'house' },
    items: ['1|Yellow|#f6c945', '2|Light blue|#8ecae6', '3|Red|#d62828', '4|Orange|#f4a261', '5|Brown|#8d5524', '6|Green|#52b788'],
  }),
  ws('ws4h-colornum-fish', 'h4WsColorNumber', 'ocean', 'fredoka-nunito', 'Colour-by-number fish worksheet', ['topic:kids', 'colour by number', 'color by number', 'coloring page', 'fish', 'ocean', 'numbers'], {
    kicker: 'Colour by number · Ages 4+', head: 'Colour by number: little fish', sub: 'Use the colour key to bring the fish to life.', brand: site, icon: 'noto:tropical-fish', labels: { pic: 'fish' },
    items: ['1|Blue|#1d70b8', '2|Orange|#f28c28', '3|Yellow|#ffd23f'],
  }),
  ws('ws4h-colornum-tree', 'h4WsColorNumber', 'emerald', 'baloo-fredoka', 'Colour-by-number tree worksheet', ['topic:kids', 'topic:nature', 'colour by number', 'color by number', 'coloring page', 'tree', 'numbers'], {
    kicker: 'Colour by number · Ages 5+', head: 'Colour by number: a tall tree', sub: 'Colour each numbered square. Leave the zero squares white.', brand: site, icon: 'noto:deciduous-tree', labels: { pic: 'tree' },
    items: ['2|Dark green|#2d6a4f', '3|Light green|#74c69d', '4|Brown|#7f5539', '5|Grass green|#95d5b2'],
  }),
  ws('ws4h-shapes-basic', 'h4WsShapes', 'sunshine', 'fredoka-nunito', 'Trace the shapes worksheet', ['topic:kids', 'shapes', 'tracing', 'pre-writing', 'geometry', 'preschool', 'fine motor'], {
    kicker: 'Shapes · Pre-K', head: 'Trace the shapes', sub: 'Colour the first shape in each row, then trace the dotted ones.', brand: site, icon: 'noto:pencil', items: ['circle', 'square', 'triangle', 'star', 'heart'],
  }),
  ws('ws4h-shapes-more', 'h4WsShapes', 'mint', 'baloo-fredoka', 'More shapes tracing worksheet', ['topic:kids', 'shapes', 'tracing', 'geometry', 'kindergarten', 'fine motor', 'oval and diamond'], {
    kicker: 'Shapes · Kindergarten', head: 'More shapes to trace', sub: 'Say the name of each shape as you trace it.', brand: site, icon: 'noto:crayon', items: ['oval', 'rectangle', 'diamond', 'circle', 'triangle'],
  }),
  ws('ws4h-pattern-fruit', 'h4WsPattern', 'coral', 'fredoka-nunito', 'What comes next? Pattern worksheet (fruit)', ['topic:kids', 'patterns', 'what comes next', 'logic', 'math worksheet', 'preschool', 'cut and paste'], {
    kicker: 'Patterns · Pre-K & K', head: 'What comes next?', sub: 'Look at each pattern. Cut out the pictures and glue the next two in the boxes.', brand: site, icon: 'noto:red-apple',
    items: ['noto:red-apple,noto:banana,noto:red-apple,noto:banana', 'noto:grapes,noto:grapes,noto:pear,noto:grapes,noto:grapes', 'noto:strawberry,noto:lemon,noto:cherries,noto:strawberry', 'noto:mango,noto:mango,noto:kiwi-fruit,noto:mango'],
  }),
  ws('ws4h-pattern-animals', 'h4WsPattern', 'forest', 'baloo-fredoka', 'Animal patterns worksheet', ['topic:kids', 'patterns', 'what comes next', 'animals', 'logic', 'cut and paste', 'kindergarten'], {
    kicker: 'Patterns · Kindergarten', head: 'Finish the animal parade', sub: 'Which animals come next? Cut and glue, or draw them.', brand: site, icon: 'noto:lion',
    items: ['noto:cat-face,noto:dog-face,noto:cat-face,noto:dog-face', 'noto:frog,noto:frog,noto:duck,noto:frog,noto:frog', 'noto:lion,noto:zebra,noto:giraffe,noto:lion', 'noto:owl,noto:bear,noto:bear,noto:owl'],
  }),
  ws('ws4h-pattern-transport', 'h4WsPattern', 'sky', 'fredoka-nunito', 'Transport patterns worksheet', ['topic:kids', 'patterns', 'what comes next', 'transport', 'vehicles', 'logic', 'cut and paste'], {
    kicker: 'Patterns · Ages 4–6', head: 'Beep beep! What comes next?', sub: 'Continue each vehicle pattern with the cut-outs below.', brand: site, icon: 'noto:bus',
    items: ['noto:bus,noto:automobile,noto:bus,noto:automobile', 'noto:bicycle,noto:bicycle,noto:train,noto:bicycle,noto:bicycle', 'noto:airplane,noto:sailboat,noto:helicopter,noto:airplane', 'noto:tractor,noto:fire-engine,noto:fire-engine,noto:tractor'],
  }),
  ws('ws4h-sums-apples', 'h4WsSums', 'mint', 'fredoka-nunito', 'Picture addition worksheet (to 10)', ['topic:kids', 'topic:education', 'addition', 'math worksheet', 'adding to 10', 'kindergarten', 'number line'], {
    kicker: 'Maths · Kindergarten', head: 'Add the pictures', sub: 'Count the pictures in each group, add them together and write the answer.', brand: site, icon: 'noto:abacus',
    items: ['2+3', '4+1', '3+3', '5+2', '1+6', '4+4'], icons: ['noto:red-apple', 'noto:strawberry', 'noto:cupcake', 'noto:soccer-ball', 'noto:balloon', 'noto:star'],
  }),
  ws('ws4h-sums-take-away', 'h4WsSums', 'lavender', 'baloo-fredoka', 'Picture subtraction worksheet (take away)', ['topic:kids', 'topic:education', 'subtraction', 'take away', 'math worksheet', 'grade 1', 'number line'], {
    kicker: 'Maths · Grade 1', head: 'Take away', sub: 'Count the first group, take away the second, and write how many are left.', brand: site, icon: 'noto:cookie',
    items: ['5-2', '6-3', '4-1', '6-4', '3-2', '6-1'], icons: ['noto:cookie', 'noto:doughnut', 'noto:ice-cream', 'noto:lemon', 'noto:egg', 'noto:fish'],
  }),
  ws('ws4h-sums-garden', 'h4WsSums', 'sunshine', 'fredoka-nunito', 'Garden addition worksheet', ['topic:kids', 'topic:nature', 'addition', 'math worksheet', 'garden', 'counting', 'kindergarten'], {
    kicker: 'Maths · Ages 5–6', head: 'Garden sums', sub: 'Add the garden friends. Use the number line to help you.', brand: site, icon: 'noto:sunflower',
    items: ['1+2', '3+2', '2+2', '4+3', '5+1'], icons: ['noto:sunflower', 'noto:honeybee', 'noto:snail', 'noto:butterfly', 'noto:mushroom'],
  }),
  ws('ws4h-count-pets', 'h4WsCount', 'coral', 'fredoka-nunito', 'Count and graph worksheet (pets)', ['topic:kids', 'topic:education', 'counting', 'graphing', 'tally marks', 'data', 'math worksheet'], {
    kicker: 'Maths · Grade 1', head: 'Count, tally and graph', sub: 'Count each pet. Draw tally marks, write the number, then colour the graph.', brand: site, icon: 'noto:dog-face',
    items: ['noto:dog-face|5', 'noto:cat-face|4', 'noto:rabbit-face|3', 'noto:fish|6'],
  }),
  ws('ws4h-count-weather', 'h4WsCount', 'sky', 'baloo-fredoka', 'Weather count and graph worksheet', ['topic:kids', 'topic:science', 'counting', 'graphing', 'weather', 'tally marks', 'data'], {
    kicker: 'Science & maths · Grade 1–2', head: 'Our weather month', sub: 'Count the weather symbols, make tallies and colour the bar graph.', brand: site, icon: 'noto:sun',
    items: ['noto:sun|7', 'noto:cloud|5', 'noto:cloud-with-rain|4', 'noto:snowflake|2'],
  }),
  ws('ws4h-count-fruit', 'h4WsCount', 'mint', 'fredoka-nunito', 'Fruit count and graph worksheet', ['topic:kids', 'topic:food', 'counting', 'graphing', 'fruit', 'tally marks', 'kindergarten'], {
    kicker: 'Maths · Kindergarten', head: 'Fruit bowl count', sub: 'How many of each fruit? Count, write and colour the graph.', brand: site, icon: 'noto:grapes',
    items: ['noto:red-apple|4', 'noto:banana|6', 'noto:pear|3', 'noto:cherries|5'],
  }),
];
