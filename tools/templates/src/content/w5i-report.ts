/** W5-I content: report cards (A4). Fictional students and schools; sample grades. */
import type { Entry } from '../catalog.ts';
import { mk, F_RC } from './w5i-tags.ts';

const rc = mk('report-card', F_RC, 'a4');
const SUB5 = ['English|91|Reads widely and writes with growing confidence.', 'Mathematics|88|Accurate with calculations; keep explaining reasoning.', 'Science|94|Asks excellent questions during investigations.', 'History|85|Uses sources well to support ideas.', 'Geography|82|Good map work; revise key vocabulary.', 'Art|96|Creative, careful and imaginative work.', 'Music|89|Keeps a steady beat and sings with expression.', 'Physical Education|90|Shows great teamwork and effort.'];

export const W5I_REPORT: Entry[] = [
  // ---------- formal ----------
  rc('rc5i-formal-navy', 'i5RcFormal', 'ivory', 'playfair-lato', 'Classic Formal School Report Card', ['education'], ['term report', 'end of term report', 'school report card', 'grades', 'formal', 'primary school'], {
    brand: 'St. Aldric Primary School', place: '14 Chapel Road, Riverton · office@staldric.example', head: 'End of Term Report · Autumn 2027',
    items: SUB5, labels: { info: 'Student:Maya Thompson|Class:Year 5 Oak|Student ID:SA-20417|Teacher:Mrs. Ruth Adeyemi|Term:Autumn|Date:12 December 2027' },
    note: 'Maya has had an outstanding term. She contributes thoughtfully to discussions and supports her classmates. Next term, she should aim to show more working in maths.',
  }),
  rc('rc5i-formal-green', 'i5RcFormal', 'forest', 'cinzel-garamond', 'Traditional Academy Report Card', ['education', 'elegant'], ['term report', 'academy report', 'grades', 'traditional', 'secondary school', 'report card template'], {
    brand: 'Greywood Academy', place: 'Founded 1902 · Northgate · greywood.example', head: 'Academic Report · Spring Term',
    items: ['English Literature|86|Insightful essays with strong evidence.', 'Mathematics|92|Excellent problem solving.', 'Biology|89|Careful practical work.', 'Chemistry|84|Revise balancing equations.', 'Physics|87|Confident with calculations.', 'History|90|Mature, well-argued answers.', 'French|81|Speaking is improving steadily.', 'Computing|95|Elegant, well-tested code.'],
    labels: { info: 'Student:Theo Okonkwo|Form:9 Hawthorn|Student ID:GA-9312|Tutor:Mr. Hugo Bennett|Term:Spring|Year:2027', att: 'Days present: 58|Days absent: 1|Times late: 0' },
    note: 'Theo is a diligent and curious student who sets high standards. He should keep building confidence when speaking French in class.',
  }),
  rc('rc5i-formal-maroon', 'i5RcFormal', 'crimson', 'notoserif-playfair', 'Maroon High School Report Card', ['education'], ['high school report card', 'semester report', 'grades', 'gpa', 'report card template', 'maroon'], {
    brand: 'Westfield High School', place: '200 College Avenue, Port Ellery', head: 'Semester 1 Report Card',
    items: ['Algebra II|84|Steady progress; attend review sessions.', 'English 10|90|Strong analytical writing.', 'Chemistry|88|Excellent lab reports.', 'World History|93|Outstanding research project.', 'Spanish II|86|Good vocabulary growth.', 'Physical Education|95|Leader in team activities.', 'Visual Arts|91|Bold and original portfolio.'],
    labels: { cols: 'Course|Q1|Q2|Final|Grade|Teacher comment', info: 'Student:Ana Ruiz|Grade:10|Student ID:WH-55023|Counselor:Ms. Ivy Thornton|Semester:Fall|Year:2027-28', sign: 'Counselor|Principal|Parent / guardian' },
    note: 'Ana continues to be an engaged, hardworking student. She is encouraged to join the science club to stretch her interest in chemistry.',
  }),
  rc('rc5i-formal-blue', 'i5RcFormal', 'sky', 'jakarta-jakarta', 'Clean Blue Primary Report Card', ['education', 'kids'], ['primary report card', 'term report', 'grades', 'elementary school', 'report card template', 'blue'], {
    brand: 'Brookside Primary School', place: 'Lakeview County · hello@brookside.example', head: 'Pupil Progress Report · Summer Term',
    items: SUB5.slice(0, 7), labels: { info: 'Pupil:Leo Martins|Class:3B|Pupil no.:BP-3108|Teacher:Ms. Lena Park|Term:Summer|Date:18 July 2027' },
    note: 'Leo has grown into a confident reader this term. His enthusiasm in science lessons is infectious. Keep practising times tables over the holiday!',
  }),
  // ---------- skills ----------
  rc('rc5i-skills-grade1', 'i5RcSkills', 'mint', 'fredoka-nunito', 'Grade 1 Skills Progress Report', ['education', 'kids'], ['progress report', 'standards based report card', 'skills report', 'grade 1', 'elementary'], {
    brand: 'Sunnyfield Elementary', head: 'Progress Report', sub: 'Grade 1 · Term 2',
    labels: { info: 'Student:Kai Brennan|Teacher:Mrs. Hana Sato|Grade:1|Term:2', groups: 'Reading|Knows letter sounds@4|Reads simple words@3|Retells a story@3;Writing|Forms letters correctly@2|Writes a sentence@3|Uses capital letters@2;Maths|Counts to 100@4|Adds within 10@3|Names 2D shapes@4;Social skills|Shares and takes turns@3|Follows class routines@4' },
    note: 'Kai is a cheerful member of our class who loves stories. We are working on careful handwriting and remembering capital letters.',
  }),
  rc('rc5i-skills-kinder', 'i5RcSkills', 'candy', 'fredoka-nunito', 'Kindergarten Development Report', ['education', 'kids'], ['kindergarten report card', 'development report', 'skills report', 'preschool', 'early years'], {
    brand: 'Little Shells Kindergarten', head: 'My Learning Journey', sub: 'Kindergarten · Spring',
    labels: { scale: 'Emerging|Growing|Confident|Shining', info: 'Child:Priya Shah|Teacher:Ms. Bea Morales|Room:Starfish|Season:Spring', groups: 'Communication|Listens to stories@4|Speaks in sentences@3;Physical|Uses scissors safely@2|Runs, hops and jumps@4;Early maths|Counts objects to 10@3|Sorts by colour and size@4;Feelings & friends|Names feelings@3|Plays well with others@4;Creativity|Enjoys painting and music@4' },
    note: 'Priya brings so much joy to the Starfish room. She is becoming more independent every week.',
  }),
  rc('rc5i-skills-grade3', 'i5RcSkills', 'ocean', 'poppins-dmsans', 'Grade 3 Standards Based Report Card', ['education'], ['standards based report card', 'grade 3', 'progress report', 'skills', 'elementary'], {
    brand: 'Harbourview Primary', head: 'Standards Report', sub: 'Grade 3 · Quarter 3',
    labels: { info: 'Student:Mira Alvarez|Teacher:Mr. Omar Reyes|Grade:3|Quarter:3', groups: 'Reading|Reads fluently with expression|Finds the main idea|Uses context clues;Writing|Organises ideas in paragraphs|Uses correct punctuation|Revises and edits;Mathematics|Multiplies within 100|Understands fractions|Solves word problems;Science|Plans simple investigations|Records observations;Learning habits|Completes work on time|Works well in groups' },
    note: 'Mira is a thoughtful learner. She has made great progress with multiplication and is ready for more challenging books.',
  }),
  rc('rc5i-skills-music', 'i5RcSkills', 'dusk', 'grotesk-plex', 'Music Lesson Progress Report', ['education', 'music'], ['music progress report', 'instrument lessons', 'skills report', 'music teacher', 'student report'], {
    brand: 'Harmony Park Music School', head: 'Piano Progress Report', sub: 'Grade 2 Piano · Spring term',
    labels: { info: 'Student:Sam Oduya|Teacher:Mr. Theo Lindqvist|Level:Grade 2|Lessons:12', groups: 'Technique|Hand position@3|Scales C, G, F@3|Dynamics@2;Reading|Reads treble clef@4|Reads bass clef@2|Counts rhythms@3;Performance|Plays from memory@3|Performs with confidence@3;Practice|Practises regularly@4' },
    note: 'Sam has worked hard on his pieces for the spring recital. Daily ten-minute bass clef practice will make a big difference.',
  }),
  // ---------- bars ----------
  rc('rc5i-bars-violet', 'i5RcBars', 'royal', 'montserrat-opensans', 'Modern Report Card with Grade Bars', ['education'], ['modern report card', 'grade report', 'percentage', 'progress chart', 'middle school', 'report card template'], {
    brand: 'Lakeview Middle School', head: 'Student Report', sub: 'Term 2 · 2027',
    items: ['English|88', 'Mathematics|93', 'Science|90', 'History|84', 'Spanish|79', 'Computing|96', 'Art|87'],
    labels: { info: 'Student:Theo Okafor|Grade:7|Homeroom:7 North', strengths: 'Excellent problem solver in maths and computing. Helps others debug their code.', next: 'Practise Spanish vocabulary for ten minutes a day and read aloud at home.' },
    note: 'A fantastic term, Theo. Your curiosity and kindness make our classroom a better place.',
  }),
  rc('rc5i-bars-teal', 'i5RcBars', 'ocean', 'jakarta-jakarta', 'Teal Student Progress Report Card', ['education'], ['progress report', 'grade bars', 'report card', 'primary school', 'teal', 'student report'], {
    brand: 'Seaside Primary', head: 'Progress Report', sub: 'Grade 5 · Spring term',
    items: ['Reading|92', 'Writing|85', 'Maths|89', 'Science|94', 'Geography|83', 'PE|91'],
    labels: { info: 'Pupil:Ana Costa|Class:5 Coral|Teacher:Mrs. Grace Lin', strengths: 'Thoughtful reader who makes clever connections between books and real life.', next: 'Plan writing before drafting and check punctuation carefully.' },
    note: 'Ana is a delight to teach and always gives her best effort.',
  }),
  rc('rc5i-bars-coral', 'i5RcBars', 'coral', 'poppins-dmsans', 'Coral Modern Grade Report', ['education'], ['grade report', 'modern report card', 'percentage bars', 'student report', 'high school'], {
    brand: 'Westbrook High', head: 'Quarter Report', sub: 'Grade 9 · Quarter 1',
    items: ['English 9|87', 'Geometry|81', 'Biology|90', 'World History|88', 'French I|92', 'Health|95', 'Design|89'],
    labels: { info: 'Student:Kai Morgan|Grade:9|Advisor:Dr. Asha Menon', strengths: 'Strong communicator; excellent oral presentations in French and history.', next: 'Attend geometry help sessions on Tuesdays to build proof skills.' },
    note: 'Kai has settled into high school well and is a positive presence in every class.',
  }),
  rc('rc5i-bars-dark', 'i5RcBars', 'midnight', 'grotesk-plex', 'Dark Header Tech School Report Card', ['education', 'technology'], ['report card', 'tech school', 'grade report', 'stem', 'modern report card'], {
    brand: 'Orbit STEM Academy', head: 'Learning Report', sub: 'Grade 8 · Semester 1',
    items: ['Mathematics|95', 'Physics|91', 'Engineering|97', 'English|84', 'Robotics|98', 'Data Science|89'],
    labels: { info: 'Student:Priya Raman|Grade:8|Mentor:Mr. Jonah Price', strengths: 'Exceptional engineering design work; led the robotics team to the regional final.', next: 'Develop longer written explanations in English and lab reports.' },
    note: 'Priya’s creativity and persistence are inspiring. Keep reading widely!',
  }),
  // ---------- kids stars ----------
  rc('rc5i-kids-stars', 'i5RcKids', 'sunshine', 'fredoka-nunito', 'Preschool Star Report Card', ['education', 'kids'], ['preschool report card', 'star chart', 'early years report', 'kindergarten', 'kids report'], {
    head: 'My Super Star Report', sub: 'Sunny Days Preschool · Summer term', author: '— Miss Bea, Sunflower Room',
    items: ['Talking & listening|3|Shares news at circle time and loves new words.|noto:speech-balloon', 'Counting|2|Counts to 10 and is learning to count to 20.|noto:abacus', 'Drawing & making|3|Makes colourful, detailed pictures.|noto:artist-palette', 'Moving|3|Runs, climbs and balances with confidence.|noto:person-running', 'Friends|2|Is learning to take turns in games.|noto:handshake', 'Looking after myself|3|Puts on coat and shoes all by himself.|noto:t-shirt'],
    labels: { info: 'Name:Noah Bell|Age:4|Room:Sunflower' },
    note: 'Noah, you are a kind and curious friend. I love how you help tidy up!',
  }),
  rc('rc5i-kids-rainbow', 'i5RcKids', 'lavender', 'fredoka-nunito', 'Rainbow Kindergarten Report Card', ['education', 'kids'], ['kindergarten report card', 'early years report', 'star rating', 'kids report', 'pastel'], {
    head: 'Look How I’ve Grown!', sub: 'Rainbow Kindergarten · End of year', author: '— Mrs. Hana Sato',
    items: ['Letters & sounds|3|Knows all letter sounds and writes her name.|noto:input-latin-lowercase', 'Numbers|3|Adds small groups of objects.|noto:input-numbers', 'Science & nature|2|Loves our garden and asks great questions.|noto:seedling', 'Music & dance|3|Sings every song with gusto.|noto:musical-notes', 'Kindness|3|Always notices when a friend is sad.|noto:red-heart', 'Independence|2|Getting better at asking for help.|noto:star'],
    labels: { info: 'Name:Lily Chen|Age:5|Class:Rainbow' },
    note: 'Lily, you are ready for big school! Keep shining.',
  }),
  rc('rc5i-kids-ocean', 'i5RcKids', 'sky', 'fredoka-nunito', 'Ocean Theme Kids Report Card', ['education', 'kids', 'nature'], ['kids report card', 'early years report', 'ocean theme', 'star rating', 'preschool'], {
    head: 'My Ocean of Learning', sub: 'Little Shells Kindergarten · Spring', author: '— Ms. Bea Morales, Starfish Room',
    items: ['Speaking|2|Growing more confident speaking in a group.|noto:speech-balloon', 'Early maths|3|Sorts shells by size and colour.|noto:spiral-shell', 'Reading|3|Recognises lots of sight words.|noto:open-book', 'Making|3|Builds amazing block boats.|noto:sailboat', 'Moving|3|Loves dancing and swimming games.|noto:water-wave', 'Friends|3|Plays happily with everyone.|noto:tropical-fish'],
    labels: { info: 'Name:Omar Haddad|Age:4|Room:Starfish', noteHead: 'Teacher’s note' },
    note: 'Omar, your smile lights up the Starfish room every morning!',
  }),
  rc('rc5i-kids-garden', 'i5RcKids', 'mint', 'fredoka-nunito', 'Garden Theme Preschool Progress Report', ['education', 'kids', 'nature'], ['preschool progress report', 'early years report', 'garden theme', 'kids report card'], {
    head: 'Growing Every Day', sub: 'Seedlings Preschool · Autumn term', author: '— Mr. Sam Okafor',
    items: ['Communication|3|Tells long, imaginative stories.|noto:speech-balloon', 'Counting|2|Counts to 10 with growing confidence.|noto:lady-beetle', 'Creativity|3|Loves painting flowers.|noto:sunflower', 'Physical|2|Practising pencil grip and cutting.|noto:scissors', 'Sharing|3|Shares toys kindly.|noto:handshake', 'Curiosity|3|Asks how and why about everything!|noto:magnifying-glass-tilted-left'],
    labels: { info: 'Name:Ella Rossi|Age:3|Group:Seedlings' },
    note: 'Ella, it has been wonderful watching you grow this term.',
  }),
  // ---------- sidebar cards ----------
  rc('rc5i-cards-navy', 'i5RcCards', 'midnight', 'poppins-dmsans', 'Sidebar Profile Student Report Card', ['education'], ['student report card', 'profile report', 'grade cards', 'modern', 'middle school'], {
    brand: 'Northgate Middle School', head: 'Term Report Card', sub: 'Spring term · 2027', name: 'Daniel Osei', role: 'Grade 6 · 6 West',
    items: ['English|89|Vivid, well-structured stories.', 'Mathematics|93|Quick and accurate mental maths.', 'Science|87|Great teamwork in practicals.', 'Social Studies|91|Excellent debate contributions.', 'Spanish|82|Keep practising verb endings.', 'Art|95|Inventive mixed-media work.'],
    labels: { info: 'Student ID:NM-6672|Teacher:Ms. Priya Nair|Term:Spring', stats: '98%|Attendance;0|Late arrivals' },
    note: 'Daniel is focused, helpful and a natural leader. Next term he should aim to read one new book each fortnight.',
  }),
  rc('rc5i-cards-green', 'i5RcCards', 'emerald', 'jakarta-jakarta', 'Green Sidebar Report Card', ['education'], ['report card', 'student profile', 'grade cards', 'green', 'primary school'], {
    brand: 'Pinecrest Elementary', head: 'Student Report', sub: 'Grade 4 · Term 3', name: 'Sofia Lindgren', role: 'Grade 4 · Pine',
    items: ['Reading|94|Reads with fluency and expression.', 'Writing|88|Wonderful descriptive language.', 'Maths|85|Practise long multiplication.', 'Science|92|Curious and careful observer.', 'Music|90|Lovely singing voice.', 'PE|87|Great effort in every lesson.'],
    labels: { info: 'Student ID:PE-4410|Teacher:Mrs. Grace Lin|Term:3', stats: '95%|Attendance;12|Books read' },
    note: 'Sofia is an enthusiastic learner and a caring friend to all.',
  }),
  rc('rc5i-cards-terracotta', 'i5RcCards', 'terracotta', 'dmserif-dmsans', 'Warm Terracotta Report Card', ['education'], ['report card', 'grade cards', 'warm', 'student report', 'homeschool report'], {
    brand: 'The Rivera Family Classroom', head: 'Homeschool Report', sub: 'Year 2027 · Semester 1', name: 'Lucas Rivera', role: 'Grade 5 equivalent',
    items: ['Mathematics|90|Mastered fractions and decimals.', 'Language Arts|92|Keeps a beautiful reading journal.', 'Science|95|Excellent kitchen chemistry notes.', 'History|88|Loved the Ancient Egypt unit.', 'Art|93|Detailed nature sketches.', 'Physical Ed.|89|Swimming and cycling twice weekly.'],
    labels: { info: 'Educator:Elena Rivera|Days of study:86|Semester:1', stats: '24|Books read;6|Field trips', sign: 'Educator|Evaluator|Student' },
    note: 'Lucas has grown in independence and now plans his own weekly science experiments.',
  }),
  rc('rc5i-cards-mono', 'i5RcCards', 'mono', 'grotesk-plex', 'Minimal Black and White Report Card', ['education', 'minimal'], ['report card', 'minimal', 'black and white', 'grade cards', 'printable report card'], {
    brand: 'Kingsbridge School', head: 'Report Card', sub: 'Autumn term · 2027', name: 'Isla Fraser', role: 'Year 8 · Form 8K',
    items: ['English|87|Perceptive reader.', 'Maths|91|Excellent reasoning.', 'Science|89|Careful, precise lab work.', 'History|93|Superb essays.', 'Geography|84|Good fieldwork.', 'French|86|Confident speaker.'],
    labels: { info: 'Student ID:KS-8031|Tutor:Mr. Hugo Bennett|Term:Autumn', stats: '96%|Attendance;1|Late arrivals' },
  }),
];
