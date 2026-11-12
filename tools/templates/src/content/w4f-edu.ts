/** W4-F education & school + kids & family social templates (English). Schools, people and sites are fictional. */
import type { Entry } from '../catalog.ts';
import { mk } from './w4f-def.ts';

const ig = mk('instagram-post'), fb = mk('facebook-post'), st = mk('story'), pin = mk('pinterest-pin'), xp = mk('x-post'), li = mk('linkedin-post'), qu = mk('quote');
const E = (...t: string[]) => ['topic:education', 'education', ...t];
const KD = (...t: string[]) => ['topic:kids', 'kids', 'family', ...t];

export const W4F_EDU_SOCIAL: Entry[] = [
  ig('ig4f-back-to-school', 'f4Notebook', 'sky', 'fredoka-nunito', 'Back to school checklist post', E('back to school', 'checklist', 'school supplies', 'students', 'topic:kids'), {
    kicker: 'First week ready?', head: 'Back to school checklist', items: ['Labels on every water bottle', 'Pencils sharpened, erasers packed', 'Uniform tried on', 'Library books returned', 'Lunch plan for Monday'], sub: 'Doors open 8:15 AM on Monday. See you there!', brand: 'Maple Grove Primary', labels: { done: '2' },
  }),
  ig('ig4f-open-day', 'f4Card', 'ivory', 'playfair-lato', 'School open day post', E('open day', 'school tour', 'admissions', 'campus'), {
    kicker: 'Open day · Sat 12 Oct', head: 'Come and see a school day for yourself', sub: 'Tour the classrooms, meet our teachers and ask anything.',
    items: ['Guided campus tours', 'Science lab demos', 'Meet the head teacher', 'Admissions advice'], icons: ['lucide:map', 'lucide:flask-conical', 'lucide:users', 'lucide:file-text'],
    brand: 'Hillcrest Academy', web: 'hillcrest.example', labels: { art: 'cap' },
  }, 'ig-portrait'),
  fb('fb4f-study-tips', 'f4Tips', 'lavender', 'jakarta-jakarta', 'Exam study tips post', E('study tips', 'exams', 'revision', 'students'), {
    kicker: 'Exam season', head: 'Study smarter, not longer', icon: 'lucide:book-open',
    items: ['Work in 25-minute blocks|Then take a five-minute break', 'Teach it to someone|Explaining shows what you know', 'Practise old papers|Time yourself honestly', 'Sleep before the exam|Late nights cost more than they give', 'Phone in another room|Out of sight, out of mind'],
    brand: 'Brightpath Tutors', handle: '@brightpath.example',
  }),
  ig('ig4f-science-quiz', 'f4Quiz', 'midnight', 'grotesk-plex', 'Science quiz question post', E('quiz', 'science', 'trivia', 'classroom', 'topic:science'), {
    kicker: 'Friday science quiz', head: 'Which planet is closest to the Sun?', items: ['Venus', 'Mercury', 'Mars', 'Earth'], note: 'Answer in the comments', handle: '@hillcrestscience.example', icon: 'lucide:orbit',
  }),
  fb('fb4f-library-stat', 'f4Fact', 'paper', 'dmserif-dmsans', 'Library year in numbers post', E('library', 'reading', 'school library', 'books'), {
    kicker: 'Our library this year', labels: { pct: '82', big: '12,400' }, head: 'books borrowed by 640 readers', sub: 'Thank you to every student, parent and volunteer who kept the shelves busy.', note: 'Maple Grove Primary library records, last school year', brand: 'Maple Grove Primary',
  }),
  st('st4f-exam-timetable', 'f4Schedule', 'slate', 'jakarta-jakarta', 'Exam timetable story', E('exam timetable', 'schedule', 'school', 'story'), {
    kicker: 'Year 9 · Summer exams', head: 'Exam timetable', sub: 'Arrive 15 minutes early with two pens and your ID card.',
    items: ['Mon 3|Maths ~ 9:00 AM|English ~ 1:30 PM', 'Tue 4|Science ~ 9:00 AM', 'Wed 5|History ~ 9:00 AM|Art ~ 1:30 PM', 'Thu 6|Geography ~ 9:00 AM', 'Fri 7|French ~ 9:00 AM|Music ~ 1:30 PM'], place: 'Main Hall, Hillcrest Academy',
  }, 'story'),
  ig('ig4f-graduation', 'f4Gilded', 'royal', 'cinzel-garamond', 'Graduation congratulations post', E('graduation', 'class of', 'congratulations', 'ceremony', 'topic:celebration'), {
    kicker: 'Hillcrest Academy', head: 'Class of 2027', quote: 'Congratulations, graduates', sub: 'We are so proud of everything you have achieved.', date: 'Ceremony · 28 June', place: 'Great Hall', brand: 'With love from your teachers',
  }),
  xp('xp4f-online-course', 'f4Card', 'lime', 'grotesk-plex', 'Online coding course launch post', E('online course', 'coding', 'e-learning', 'launch', 'topic:technology'), {
    kicker: 'Enrolment open', head: 'Learn to code in eight weeks', sub: 'Live evening classes, small groups, real projects.',
    items: ['Beginner friendly', 'Two classes a week', 'Certificate on completion'], icons: ['lucide:sparkles', 'lucide:calendar', 'lucide:award'], brand: 'Codeyard School', web: 'codeyard.example', labels: { art: 'icon:lucide:laptop' },
  }),
  li('li4f-teacher-training', 'f4Fact', 'sky', 'jakarta-jakarta', 'Teacher training results post', E('teacher training', 'professional development', 'workshop', 'school'), {
    kicker: 'Professional development', labels: { pct: '94' }, head: 'of teachers would recommend our summer workshop', sub: '120 teachers, six schools, three days of hands-on sessions.', note: 'Post-workshop survey, sample of 112 responses', brand: 'Northfield Teaching Hub', web: 'northfieldhub.example',
  }),
  pin('pin4f-study-planner', 'f4Notebook', 'mint', 'poppins-dmsans', 'Weekly study plan pin', E('study plan', 'planner', 'checklist', 'students', 'printable'), {
    kicker: 'Weekly plan', head: 'Revision week', items: ['Mon · Algebra practice set', 'Tue · Biology flashcards', 'Wed · Essay outline', 'Thu · Past paper, timed', 'Fri · Review mistakes', 'Sat · Rest and reset'], sub: 'Little and often beats one long cram.', brand: 'Brightpath Tutors', labels: { done: '3' },
  }, 'pinterest'),
  ig('ig4f-spelling-bee', 'f4Bracket', 'sunshine', 'fredoka-nunito', 'Spelling bee bracket post', E('spelling bee', 'competition', 'school event', 'bracket', 'topic:kids'), {
    kicker: 'Spelling bee', head: 'Who will take the trophy?', sub: 'Quarter-finals this Thursday in the hall.', items: ['Room 4A', 'Room 4B', 'Room 5A', 'Room 5B'], date: 'Final · Friday 2 PM',
  }),
  st('st4f-language-course', 'f4Swiss', 'mono', 'grotesk-plex', 'Language course minimal story', E('language course', 'spanish', 'evening class', 'adult learning', 'topic:minimal'), {
    labels: { num: 'ES' }, kicker: 'Evening classes', head: 'Spanish for beginners', sub: 'Ten weeks, Tuesdays 7–9 PM. No experience needed.', items: ['Starts|7 October', 'Fee|$180 for 10 weeks'], brand: 'Eastside Language Lab', web: 'eastside.example',
  }, 'story'),
  qu('qu4f-teacher-thanks', 'f4Verse', 'blush', 'playfair-lato', 'Teacher appreciation quote card', E('teacher appreciation', 'thank you', 'quote', 'teachers day'), {
    quote: 'A good teacher opens a door. You walked through it with every one of us.', author: 'Class 6B, to Ms. Rivera', brand: 'Teacher appreciation week', labels: { art: 'book' },
  }),
  fb('fb4f-tutoring', 'f4Card', 'coral', 'montserrat-opensans', 'After-school tutoring post', E('tutoring', 'homework club', 'after school', 'maths help'), {
    kicker: 'After-school help', head: 'Homework club is back', sub: 'Free tutoring for Years 5–9, Monday to Thursday after school.',
    items: ['Maths and science support', 'Reading buddies', 'Quiet study room', 'Healthy snacks'], icons: ['lucide:calculator', 'lucide:book-open', 'lucide:lamp', 'lucide:apple'], brand: 'Maple Grove Primary', web: 'maplegrove.example', labels: { art: 'book' },
  }),
  pin('pin4f-science-fair', 'f4Sunset', 'dusk', 'poppins-dmsans', 'Science fair night pin', E('science fair', 'school event', 'projects', 'stem', 'topic:retro', 'topic:science'), {
    kicker: 'Hillcrest presents', head: 'Science fair night', sub: 'Forty student projects, live experiments and a robot race.', date: 'Thu 14 Nov', time: '6 PM', place: 'Main Hall',
  }, 'pinterest'),

  // kids & family
  ig('ig4f-kids-art-class', 'f4Kids', 'candy', 'fredoka-nunito', 'Kids art class post', KD('art class', 'painting', 'creative', 'after school', 'topic:education'), {
    kicker: 'Ages 5–10', head: 'Little artists club', sub: 'Paint, glue, glitter and lots of mess. Aprons provided!', date: 'Saturdays', time: '10–11:30 AM', place: 'Studio 3', brand: 'Paintpot Studio', labels: { art: 'abc' },
  }),
  fb('fb4f-summer-camp', 'f4Kids', 'sky', 'fredoka-nunito', 'Kids summer camp post', KD('summer camp', 'holiday club', 'outdoor', 'activities'), {
    kicker: 'Summer camp 2027', head: 'Six weeks of sunshine fun', sub: 'Sports, crafts, nature walks and a big end-of-camp show.', date: '7 July – 15 Aug', time: '9 AM – 3 PM', place: 'Riverside Park', brand: 'Sunny Days Camp',
  }, 'fb-portrait'),
  st('st4f-storytime', 'f4Card', 'lavender', 'fredoka-nunito', 'Library storytime story', KD('storytime', 'reading', 'library', 'toddlers', 'topic:education'), {
    kicker: 'Every Wednesday', head: 'Storytime at the library', sub: 'Songs, rhymes and picture books for little ones aged 0–5.',
    items: ['10:30 AM, children’s corner', 'Free, no booking needed', 'Grown-ups stay and play', 'Borrow a book to take home'], icons: ['lucide:clock', 'lucide:ticket', 'lucide:users', 'lucide:book-open'],
    cta: 'See you there', brand: 'Oakfield Library', web: 'oakfieldlibrary.example', labels: { art: 'book' },
  }, 'story'),
  ig('ig4f-family-fun-day', 'f4Kids', 'sunshine', 'baloo-fredoka', 'Family fun day post', KD('fun day', 'community event', 'fair', 'weekend', 'topic:celebration'), {
    kicker: 'Free entry', head: 'Family fun day', sub: 'Face painting, bouncy castle, food trucks and a dog show.', date: 'Sun 21 Sept', time: '11 AM – 4 PM', place: 'Elm Park', brand: 'Elm Park Friends', labels: { art: 'rainbow' },
  }, 'ig-portrait'),
  fb('fb4f-kids-timetable', 'f4Schedule', 'candy', 'fredoka-nunito', 'Kids activity timetable post', KD('timetable', 'kids classes', 'after school', 'schedule'), {
    kicker: 'Autumn term', head: 'Kids club timetable', sub: 'Drop-in sessions $6, or $50 for the whole term.',
    items: ['Mon|Lego club ~ 3:30 PM|Chess ~ 4:30 PM', 'Tue|Dance ~ 3:30 PM', 'Wed|Art ~ 3:30 PM|Coding ~ 4:30 PM', 'Thu|Football ~ 3:30 PM', 'Fri|Movie club ~ 3:30 PM'], place: 'Oakfield Community Centre', phone: '+1 555 0123',
  }),
  pin('pin4f-nursery-bag', 'f4Notebook', 'candy', 'fredoka-nunito', 'Nursery bag packing list pin', KD('nursery', 'checklist', 'parents', 'packing list', 'toddler'), {
    kicker: 'For parents', head: 'Nursery bag checklist', items: ['Two spare outfits', 'Nappies and wipes', 'Named water bottle', 'Sun hat or warm hat', 'Comfort toy', 'Healthy snack'], sub: 'Label everything! Little socks love to wander.', brand: 'Little Acorns Nursery', labels: { done: '1' },
  }, 'pinterest'),
  ig('ig4f-screen-time', 'f4Tips', 'mint', 'fredoka-nunito', 'Family screen time tips post', KD('screen time', 'parenting', 'tips', 'digital wellbeing', 'topic:health'), {
    kicker: 'For families', head: 'Screen time that works for everyone', icon: 'lucide:tablet-smartphone',
    items: ['Make a family plan|Agree the rules together', 'Screen-free meals|Talk about your day', 'Charge devices outside bedrooms|Better sleep for all', 'Watch together|Ask what they enjoy'],
    brand: 'Happy Home Hub', handle: '@happyhome.example',
  }),
  st('st4f-family-quiz', 'f4Quiz', 'sunshine', 'fredoka-nunito', 'Family quiz night story', KD('quiz', 'family game', 'trivia', 'story'), {
    kicker: 'Family quiz · round 1', head: 'How many legs does a spider have?', items: ['Six', 'Eight', 'Ten', 'Twelve'], note: 'Shout your answer!', handle: '@happyhome.example', icon: 'lucide:bug',
  }, 'story'),
  fb('fb4f-daycare', 'f4Card', 'blush', 'fredoka-nunito', 'Daycare enrolment post', KD('daycare', 'nursery', 'enrolment', 'early years', 'topic:education'), {
    kicker: 'Spaces available', head: 'A warm, playful start for little ones', sub: 'Small groups, qualified carers and a garden to explore.',
    items: ['Ages 6 months – 5 years', 'Open 7:30 AM – 6 PM', 'Fresh meals cooked daily', 'Settling-in sessions'], icons: ['lucide:baby', 'lucide:clock', 'lucide:utensils', 'lucide:heart'],
    brand: 'Little Acorns Nursery', web: 'littleacorns.example', labels: { art: 'abc' },
  }),
  ig('ig4f-reading-challenge', 'f4Goal', 'forest', 'fredoka-nunito', 'Kids reading challenge post', KD('reading challenge', 'books', 'library', 'progress', 'topic:education'), {
    kicker: 'Summer reading challenge', head: 'Can we read 1,000 books together?', sub: 'Every book counts. Log yours at the library desk.',
    labels: { raised: '640', goal: '1,000 books', pct: '64', art: 'book' }, items: ['5 books|Bronze badge', '10 books|Silver badge', '20 books|Gold badge'], brand: 'Oakfield Library', web: 'oakfieldlibrary.example',
  }),
  st('st4f-kids-yoga', 'f4Breathe', 'lavender', 'fredoka-nunito', 'Kids yoga breathing story', KD('kids yoga', 'breathing', 'calm', 'mindfulness', 'topic:health'), {
    kicker: 'Calm corner', head: 'Balloon breathing', items: ['Breathe in|4 counts', 'Hold|2 counts', 'Breathe out|6 counts', 'Repeat|3 times'], sub: 'Imagine your tummy is a balloon. Fill it up slowly, then let it float away.', brand: 'Tiny Lotus Yoga',
  }, 'story'),
  qu('qu4f-parenting', 'f4Verse', 'sky', 'playfair-lato', 'Parenting quote card', KD('parenting', 'quote', 'family love', 'motivation'), {
    quote: 'They won’t remember the tidy kitchen. They’ll remember that you sat on the floor and played.', author: 'Happy Home Hub', brand: '@happyhome.example', labels: { art: 'icon:lucide:heart-handshake' },
  }),
  xp('xp4f-swim-lessons', 'f4Schedule', 'ocean', 'jakarta-jakarta', 'Kids swim lesson times post', KD('swimming lessons', 'kids sports', 'pool', 'schedule', 'topic:fitness'), {
    kicker: 'Harbour Swim School', head: 'Kids swim lessons', sub: 'Small groups by ability. First lesson free.',
    items: ['Mon|Splashers ~ 4:00 PM|Dolphins ~ 5:00 PM', 'Wed|Starfish ~ 4:00 PM|Sharks ~ 5:00 PM', 'Sat|Parent & baby ~ 9:00 AM|All levels ~ 10:00 AM'], place: 'Harbour Leisure Pool', phone: '+1 555 0118',
  }),
];
