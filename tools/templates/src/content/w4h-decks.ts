/**
 * W4-H education & training slide decks (9–11 slides each). Original lesson and workshop content; schools,
 * companies, teachers and trainers are fictional. Photos only from the CC0 set (labels.photo theme).
 */
import type { Entry } from '../catalog.ts';
import { hh, S } from './w4h-def.ts';

const pr = hh('presentation');

export const W4H_DECKS: Entry[] = [
  /* ---------- Notebook ---------- */
  pr('pr4h-fractions', 'h4DeckNotebook', 'sky', 'fredoka-nunito', 'Fractions lesson slides (grade 4 maths)', ['topic:education', 'maths lesson', 'fractions', 'elementary school', 'teacher slides', 'classroom'], {
    kicker: 'Maths · Grade 4', brand: 'Maple Grove Elementary', name: 'Ms. Ortega', date: 'Week 6', labels: { big: '½', note: 'Bring coloured pencils!' },
    slides: [
      S('title', 'Fractions Made Simple', 'Parts of a whole, one slice at a time'),
      S('agenda', 'Today we will', undefined, ['Name the parts of a fraction', 'Show fractions with shapes', 'Compare halves, thirds and quarters', 'Solve a pizza challenge']),
      S('vocab', 'Key words', 'Use these words when you explain your thinking.', ['Numerator|How many parts we have', 'Denominator|How many equal parts in the whole', 'Equal parts|Pieces that are exactly the same size', 'Whole|The full shape or group']),
      S('steps', 'How to read a fraction', undefined, ['Count the parts|How many equal parts is the shape cut into?', 'Count the shaded|How many of those parts are coloured?', 'Write it|Shaded on top, total on the bottom']),
      S('bullets', 'Fractions are everywhere', 'Look around the classroom and at home.', ['Half a sandwich at lunch', 'A quarter of an hour is 15 minutes', 'Three slices of an eight-slice pizza', 'Two of the five pencils are red']),
      S('quiz', 'Quick check', 'A pizza is cut into 8 equal slices. You eat 3. What fraction did you eat?', ['8/3', '*3/8', '3/5', '5/8']),
      S('quote', 'Remember', 'The bigger the denominator, the smaller each piece.'),
      S('bullets', 'Your turn', 'Work with your table partner.', ['Fold a paper strip into quarters', 'Shade three quarters', 'Write the fraction under it', 'Share one real-life example']),
      S('end', 'Great work, mathematicians!', 'Homework: worksheet page 12'),
    ],
  }),
  pr('pr4h-story-writing', 'h4DeckNotebook', 'coral', 'poppins-dmsans', 'Creative writing lesson slides (story structure)', ['topic:education', 'creative writing', 'english lesson', 'story structure', 'middle school', 'teacher slides'], {
    kicker: 'English · Year 7', brand: 'Harbourview School', name: 'Mr. Daniel Reyes', date: 'Unit 3, Lesson 2', labels: { big: 'Aa', note: 'Every story needs a problem.' },
    slides: [
      S('title', 'Building a Great Story', 'Beginning, middle and end — with a twist'),
      S('agenda', 'Lesson goals', undefined, ['Know the five parts of a plot', 'Spot them in a short story', 'Plan your own story map', 'Write a gripping opening line']),
      S('timeline', 'The story mountain', 'Every plot climbs and falls.', ['1|Opening: meet the hero', '2|Build-up: something changes', '3|Problem: it all goes wrong', '4|Resolution: the fix', '5|Ending: what was learned']),
      S('vocab', 'Writer’s toolbox', undefined, ['Setting|Where and when the story happens', 'Character|Who the story is about', 'Conflict|The problem the hero must solve', 'Climax|The most exciting moment', 'Resolution|How the problem is solved', 'Theme|The big idea behind the story']),
      S('bullets', 'Strong openings', 'Hook the reader in the first sentence.', ['Start with action: “The door slammed shut.”', 'Ask a question the reader wants answered', 'Drop the reader into a strange place', 'Use a line of surprising dialogue']),
      S('quiz', 'Which part is it?', '“Suddenly, the bridge began to crack beneath her feet.”', ['Opening', 'Setting', '*Problem / climax', 'Ending']),
      S('steps', 'Plan your story', undefined, ['Pick a hero|Give them one wish', 'Add a problem|Something blocks the wish', 'Find the fix|How do they solve it?', 'Close it|What changed?']),
      S('quote', 'Writer’s tip', 'Show, don’t tell: let the reader feel it.'),
      S('end', 'Time to write!', 'Draft your opening paragraph by Friday.'),
    ],
  }),
  pr('pr4h-online-safety', 'h4DeckNotebook', 'mint', 'jakarta-jakarta', 'Digital citizenship lesson slides (online safety)', ['topic:education', 'topic:technology', 'online safety', 'digital citizenship', 'internet safety', 'computing lesson'], {
    kicker: 'Computing · Year 6', brand: 'Brookfield Primary', name: 'Mrs. Patel', date: 'Safer Internet Week', labels: { big: '@', note: 'Think before you click.' },
    slides: [
      S('title', 'Be Smart Online', 'Staying safe, kind and private on the internet'),
      S('agenda', 'What we will learn', undefined, ['What personal information is', 'How to make a strong password', 'Spotting tricks and fake messages', 'Being kind in comments and chats']),
      S('vocab', 'Words to know', undefined, ['Password|A secret key to your account', 'Privacy|Keeping your details to yourself', 'Phishing|A fake message trying to trick you', 'Footprint|Everything you leave online']),
      S('steps', 'Make a super password', undefined, ['Three words|Pick three random words', 'Mix it up|Add a number and a symbol', 'Keep it secret|Never share it, even with friends']),
      S('bullets', 'Never share online', undefined, ['Your home address', 'Your school name and uniform photos', 'Your phone number', 'Your passwords']),
      S('quiz', 'Real or trick?', 'A message says you won a free tablet. Just click the link and type your password. What do you do?', ['Click quickly before it ends', 'Send it to friends', '*Tell a trusted adult and delete it', 'Reply asking for more']),
      S('quote', 'Golden rule', 'If you would not say it face to face, do not type it.'),
      S('bullets', 'If something feels wrong', undefined, ['Stop and do not reply', 'Take a screenshot', 'Tell a trusted adult', 'Block and report']),
      S('end', 'You are a digital champion!', 'Make a safety poster for the corridor.'),
    ],
  }),
  pr('pr4h-angles', 'h4DeckNotebook', 'lavender', 'grotesk-plex', 'Geometry lesson slides (angles)', ['topic:education', 'maths lesson', 'geometry', 'angles', 'middle school', 'teacher slides'], {
    kicker: 'Maths · Grade 6', brand: 'Westbrook Middle School', name: 'Mr. Kim', date: 'Geometry unit', labels: { big: '90°', note: 'Protractors out!' },
    slides: [
      S('title', 'All About Angles', 'Measure, name and draw them like a pro'),
      S('agenda', 'Learning goals', undefined, ['Name four types of angle', 'Measure with a protractor', 'Estimate before you measure', 'Find missing angles on a line']),
      S('vocab', 'Angle families', undefined, ['Acute|Less than 90°', 'Right|Exactly 90°', 'Obtuse|Between 90° and 180°', 'Straight|Exactly 180°', 'Reflex|More than 180°', 'Full turn|Exactly 360°']),
      S('steps', 'Using a protractor', undefined, ['Centre it|Put the middle on the corner', 'Line up|Zero line along one arm', 'Read|Follow the other arm to the scale', 'Check|Does it match your estimate?']),
      S('stats', 'Numbers to remember', 'These facts unlock most angle puzzles.', [], [{ v: '90°', l: 'a right angle, like the corner of a page' }, { v: '180°', l: 'angles on a straight line' }, { v: '360°', l: 'angles around a point' }]),
      S('quiz', 'Quick check', 'Two angles sit on a straight line. One is 130°. What is the other?', ['40°', '*50°', '130°', '230°']),
      S('bullets', 'Angle hunt', 'Find one of each in the classroom.', ['A right angle', 'An acute angle', 'An obtuse angle', 'Sketch and label them']),
      S('quote', 'Pro tip', 'Always estimate first, then measure.'),
      S('end', 'Angles: unlocked', 'Practice set B, questions 1–10'),
    ],
  }),
  pr('pr4h-time-management', 'h4DeckNotebook', 'sunshine', 'montserrat-opensans', 'Time management workshop slides', ['topic:education', 'topic:business', 'time management', 'productivity', 'study skills', 'workshop'], {
    kicker: 'Skills workshop', brand: 'Northgate Learning Hub', name: 'Coach Amara Lewis', date: 'Session 1 of 3', labels: { big: '25', note: 'Minutes of focus, then a break.' },
    slides: [
      S('title', 'Own Your Week', 'Simple habits to plan, focus and finish'),
      S('agenda', 'Today', undefined, ['Where does your time go?', 'The urgent vs important grid', 'Focus sprints that work', 'Building a weekly plan']),
      S('stats', 'Where time goes', 'A typical student day, measured.', [], [{ v: '3 h', l: 'on phones and screens' }, { v: '45 min', l: 'switching between tasks' }, { v: '20 min', l: 'to refocus after a ping' }]),
      S('vocab', 'The priority grid', undefined, ['Do now|Urgent and important', 'Plan it|Important, not urgent', 'Share it|Urgent, not important', 'Drop it|Neither urgent nor important']),
      S('steps', 'A focus sprint', undefined, ['Pick one task|Write it down', 'Set a timer|25 minutes, phone away', 'Break|5 minutes to stretch', 'Repeat|Four rounds, then a long break']),
      S('bullets', 'Plan on Sunday', 'Ten minutes saves hours.', ['List deadlines for the week', 'Block time for big tasks', 'Add rest and sport', 'Leave one free evening']),
      S('quiz', 'Which goes first?', 'Your essay is due Friday and a friend asks you to edit a video now. What is it?', ['*Important, plan it', 'Urgent, do it now', 'Drop it', 'Nothing to decide']),
      S('quote', 'Remember', 'You do not find time. You make it.'),
      S('end', 'Try it this week', 'Bring your plan to session 2.'),
    ],
  }),
];
