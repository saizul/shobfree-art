/** W4-H planners, lesson plans, school notices, timetables and 2027 calendars. Fictional schools and people. */
import type { Entry } from '../catalog.ts';
import { hh } from './w4h-def.ts';

const pl = hh('planner');
const nt = hh('notice');
const cl = hh('calendar');

export const W4H_PLANNERS: Entry[] = [
  /* daily */
  pl('pl4h-daily-sky', 'h4PlanDaily', 'sky', 'poppins-dmsans', 'Daily planner with hourly schedule', ['topic:lifestyle', 'daily planner', 'to do list', 'schedule', 'productivity', 'printable'], {
    kicker: 'Daily planner', head: 'Plan the day, then enjoy it.', labels: { day: 'Monday', date: '12', month: 'April 2027', start: '6', end: '21', prio: 'Finish the project proposal|30-minute walk at lunch|Call Grandma' }, items: ['Reply to client emails', 'Book dentist appointment', 'Pick up dry cleaning', 'Prep tomorrow’s slides'], quote: 'Small steps every day add up to big results.',
  }),
  pl('pl4h-daily-blush', 'h4PlanDaily', 'blush', 'dmserif-dmsans', 'Daily planner (blush, blank)', ['topic:lifestyle', 'daily planner', 'blank planner', 'self care', 'journal', 'feminine'], {
    kicker: 'Today', head: 'Make today count.', labels: { day: 'Day ________', date: '__', month: 'Date', start: '7', end: '22' },
  }),
  pl('pl4h-daily-study', 'h4PlanDaily', 'lavender', 'jakarta-jakarta', 'Student study day planner', ['topic:education', 'study planner', 'student planner', 'exam revision', 'homework', 'school'], {
    kicker: 'Study planner', head: 'Revision day — one topic at a time.', labels: { day: 'Saturday', date: '15', month: 'May 2027', start: '8', end: '21', prio: 'Biology: cell structure past paper|Maths: quadratics practice set|History essay plan' }, items: ['Flashcards: 20 minutes', 'Email Mr. Kim about lab report', 'Pack bag for Monday', 'Break: walk the dog'], quote: 'Focus on progress, not perfection.',
  }),
  pl('pl4h-daily-work', 'h4PlanDaily', 'slate', 'grotesk-plex', 'Work day planner (minimal)', ['topic:business', 'work planner', 'daily schedule', 'office', 'productivity', 'minimal'], {
    kicker: 'Work day', head: 'Deep work first, meetings later.', labels: { day: 'Wednesday', date: '3', month: 'March 2027', start: '7', end: '19', prio: 'Q2 budget review|Hiring panel at 2 pm|Write weekly update' }, items: ['1:1 with Priya', 'Approve design changes', 'Expense report', 'Plan Thursday workshop'],
  }),
  /* weekly */
  pl('pl4h-weekly-mint', 'h4PlanWeekly', 'mint', 'poppins-dmsans', 'Weekly planner with goals and habits', ['topic:lifestyle', 'weekly planner', 'week at a glance', 'goals', 'habit tracker', 'printable'], {
    kicker: 'Weekly planner', head: 'This Week', labels: { week: 'Week of 5 April 2027', habits: 'Read|Move|Water|Sleep 8h' }, items: ['Finish chapter 4', 'Three gym sessions', 'Meal prep Sunday'], quote: 'One week, many small wins.',
  }),
  pl('pl4h-weekly-coral', 'h4PlanWeekly', 'coral', 'dmserif-dmsans', 'Weekly planner (coral, blank)', ['topic:lifestyle', 'weekly planner', 'blank planner', 'organizer', 'family planner', 'warm'], {
    kicker: 'Plan your week', head: 'Week Ahead', labels: { habits: 'Stretch|Journal|No phone in bed|Veggies' },
  }),
  pl('pl4h-weekly-teacher', 'h4PlanWeekly', 'ocean', 'jakarta-jakarta', 'Teacher weekly planner', ['topic:education', 'teacher planner', 'weekly planner', 'school week', 'classroom', 'organizer'], {
    kicker: 'Teacher planner', head: 'School Week', labels: { week: 'Week 6 · Term 2', days: 'Monday|Tuesday|Wednesday|Thursday|Friday|Weekend', habits: 'Marking|Planning|Parents|Rest' }, items: ['Mark Year 7 essays', 'Plan science fair groups', 'Book the hall for Friday'],
  }),
  pl('pl4h-weekly-night', 'h4PlanWeekly', 'midnight', 'grotesk-plex', 'Weekly planner (dark accent, modern)', ['topic:business', 'weekly planner', 'productivity', 'modern', 'work week', 'goals'], {
    kicker: 'Week planner', head: 'Sprint Week', labels: { week: 'Sprint 14 · 8–14 March', habits: 'Deep work|Inbox zero|Exercise|Learn' }, items: ['Ship onboarding flow', 'Run 3 user interviews', 'Update roadmap'],
  }),
  /* meal */
  pl('pl4h-meal-family', 'h4PlanMeal', 'terracotta', 'dmserif-dmsans', 'Weekly meal planner with grocery list', ['topic:food', 'meal planner', 'grocery list', 'meal prep', 'family dinner', 'shopping list'], {
    kicker: 'Family kitchen', head: 'Weekly Meal Plan', labels: { week: 'Week of 12 April', groceries: 'Produce: spinach, tomatoes, lemons, bananas, onions;Dairy & eggs: Greek yogurt, eggs, cheddar;Pantry: rice, lentils, pasta, olive oil;Other: chicken thighs, salmon, tortillas', photo: 'food' },
    items: ['Mon|Oats & berries|Chicken wraps|Lentil curry & rice|Apple slices', 'Tue|Yogurt & granola|Leftover curry|Salmon, greens & potatoes|Hummus & carrots', 'Wed|Scrambled eggs|Tuna salad|Pasta primavera|Popcorn', 'Thu|Smoothie|Veggie soup|Chicken fajitas|Banana bread', 'Fri|Toast & avocado|Fajita bowl|Homemade pizza night|Fruit', 'Sat|Pancakes|Picnic lunch|Grilled veg & halloumi|—', 'Sun|Brunch eggs|Roast lunch|Soup & bread|Prep for week'],
  }),
  pl('pl4h-meal-blank', 'h4PlanMeal', 'mint', 'poppins-dmsans', 'Meal planner (blank, printable)', ['topic:food', 'meal planner', 'blank planner', 'grocery list', 'healthy eating', 'weekly menu'], {
    kicker: 'Eat well', head: 'Meal Planner', labels: { photo: 'produce' },
  }),
  pl('pl4h-meal-bakery', 'h4PlanMeal', 'blush', 'cormorant-vibes', 'Meal planner with baking day', ['topic:food', 'meal planner', 'baking', 'weekly menu', 'kitchen', 'grocery list'], {
    kicker: 'Kitchen notebook', head: 'Menu of the Week', labels: { cols: 'Breakfast|Lunch|Dinner|Bake', photo: 'bakery', groceries: 'Bakery: flour, butter, yeast, sugar;Fresh: berries, herbs, lemons;Fridge: milk, cream, eggs;Other: dark chocolate, vanilla' },
  }),
  /* budget */
  pl('pl4h-budget-monthly', 'h4PlanBudget', 'emerald', 'montserrat-opensans', 'Monthly budget planner with totals', ['topic:finance', 'budget planner', 'monthly budget', 'expense tracker', 'savings', 'personal finance'], {
    kicker: 'Money planner', head: 'Monthly Budget', labels: { month: 'Month: May 2027', cur: '$', income: 'Salary|3200;Freelance design|450;Other|80', goal: 'Holiday fund|1200|480' },
    items: ['Rent|1100|1100', 'Groceries|420|386', 'Utilities|180|171', 'Transport|120|138', 'Phone & internet|70|70', 'Eating out|150|192', 'Fun & hobbies|100|64', 'Savings|400|400'],
  }),
  pl('pl4h-budget-student', 'h4PlanBudget', 'sky', 'poppins-dmsans', 'Student budget planner', ['topic:finance', 'topic:education', 'student budget', 'budget planner', 'college', 'money management'], {
    kicker: 'Student money', head: 'Term Budget', labels: { month: 'Autumn term', cur: '£', income: 'Student loan|1650;Part-time job|540', goal: 'New laptop|800|260' },
    items: ['Rent|900|900', 'Food|280|301', 'Books & supplies|90|72', 'Travel|60|48', 'Phone|20|20', 'Going out|120|155', 'Gym|25|25'],
  }),
  pl('pl4h-budget-family', 'h4PlanBudget', 'paper', 'dmserif-dmsans', 'Family budget planner', ['topic:finance', 'family budget', 'household budget', 'bills tracker', 'savings goal', 'printable'], {
    kicker: 'Household', head: 'Family Budget', labels: { month: 'Month: ____________', cur: '$', income: 'Income 1|4100;Income 2|2650;Child benefit|210', goal: 'Emergency fund|6000|3150' },
    items: ['Mortgage|1650|1650', 'Groceries|820|795', 'Childcare|640|640', 'Energy & water|260|244', 'Car & fuel|310|336', 'Insurance|180|180', 'Kids’ activities|140|165', 'Savings|900|900'],
  }),
  /* habit */
  pl('pl4h-habit-month', 'h4PlanHabit', 'lavender', 'poppins-dmsans', 'Monthly habit tracker', ['topic:lifestyle', 'habit tracker', 'monthly tracker', 'self improvement', 'routine', 'bullet journal'], {
    kicker: 'Habit tracker', head: 'Little habits, big change', labels: { month: 'March 2027', days: '31' }, items: ['Drink 8 glasses of water', 'Read 20 pages', 'Walk 8,000 steps', 'No phone after 10 pm', 'Stretch 10 minutes', 'Journal'], quote: 'Don’t break the chain.',
  }),
  pl('pl4h-habit-fitness', 'h4PlanHabit', 'lime', 'bebas-inter', 'Fitness habit tracker', ['topic:fitness', 'habit tracker', 'workout tracker', 'fitness goals', '30 day challenge', 'health'], {
    kicker: '30-day challenge', head: 'Move every day', labels: { month: 'June', days: '30' }, items: ['Workout', '10,000 steps', 'Protein with every meal', 'Sleep 7+ hours', 'Mobility'], quote: 'Consistency beats intensity.',
  }),
  pl('pl4h-habit-kids', 'h4PlanHabit', 'sunshine', 'fredoka-nunito', 'Kids routine chart (habit tracker)', ['topic:kids', 'habit tracker', 'routine chart', 'chore chart', 'reward chart', 'kids'], {
    kicker: 'My routine', head: 'Super star habits!', labels: { month: 'October', days: '31' }, items: ['Brush teeth (morning)', 'Make my bed', 'Read a book', 'Tidy my toys', 'Brush teeth (night)'], quote: 'Fill 25 circles = a family movie night!',
  }),
  /* lesson plans */
  pl('pl4h-lesson-science', 'h4LessonPlan', 'forest', 'poppins-dmsans', 'Science lesson plan template', ['topic:education', 'topic:science', 'lesson plan', 'teacher', 'science lesson', 'classroom planning'], {
    kicker: 'Lesson plan', head: 'States of Matter: Solids, Liquids and Gases', name: 'Ms. R. Alvarez', date: '9 March 2027', labels: { subject: 'Science', grade: 'Grade 4', duration: '50 minutes', unit: 'Materials & matter', assess: 'Exit ticket: sort 6 picture cards into solid, liquid or gas, and explain one choice.', diff: 'Word bank and picture cards for support; extension: explain evaporation using particle drawings.', home: 'Find 3 solids, 3 liquids and 1 gas at home. Draw and label them.' },
    skills: ['Name the three states of matter', 'Describe properties of each state', 'Explain melting and freezing'], langs: ['Ice cubes, water, balloons', 'Clear cups and a tray', 'Picture sorting cards', 'Particle diagram sheet'],
    items: ['5 min|Hook|Show a melting ice cube. Ask: where does the solid go?', '10 min|Teach|Particle model: tight, loose and free-moving particles', '15 min|Explore|Stations: ice, water, balloon. Record observations.', '10 min|Share|Groups report one discovery each', '10 min|Check|Exit ticket and reflection'],
  }),
  pl('pl4h-lesson-english', 'h4LessonPlan', 'coral', 'dmserif-dmsans', 'English lesson plan template (persuasive writing)', ['topic:education', 'lesson plan', 'english lesson', 'writing', 'teacher', 'literacy'], {
    kicker: 'Lesson plan', head: 'Persuasive Writing: Hooking Your Reader', name: 'Mr. T. Okoro', date: '21 April 2027', labels: { subject: 'English', grade: 'Year 6', duration: '60 minutes', unit: 'Speak up!', assess: 'Peer-mark openings with the success criteria checklist; teacher reviews five books.', diff: 'Sentence starters sheet; challenge group writes a counter-argument paragraph.', home: 'Write a persuasive paragraph: should homework be banned?' },
    skills: ['Identify persuasive techniques', 'Write a strong opening sentence', 'Use emotive language and a rhetorical question'], langs: ['Two short adverts to compare', 'Technique cards', 'Success criteria checklist'],
    items: ['5 min|Starter|Which advert would you believe? Vote and explain.', '15 min|Model|Teacher annotates a persuasive letter', '25 min|Write|Draft an opening paragraph in pairs', '10 min|Review|Peer feedback with checklist', '5 min|Plenary|Share the strongest hooks'],
  }),
  pl('pl4h-lesson-maths', 'h4LessonPlan', 'sky', 'jakarta-jakarta', 'Maths lesson plan template', ['topic:education', 'lesson plan', 'maths lesson', 'teacher', 'fractions', 'planning template'], {
    kicker: 'Lesson plan', head: 'Equivalent Fractions with Fraction Walls', name: 'Mrs. L. Chen', date: '14 January 2027', labels: { subject: 'Mathematics', grade: 'Grade 5', duration: '45 minutes', unit: 'Fractions', assess: 'Mini whiteboards: show three fractions equal to 1/2.', diff: 'Concrete fraction strips for support; extension: simplify 12/18 and explain.', home: 'Fraction wall puzzle sheet.' },
    skills: ['Recognise equivalent fractions', 'Use a fraction wall', 'Explain why 2/4 = 1/2'], langs: ['Fraction wall printouts', 'Coloured strips', 'Mini whiteboards'],
    items: ['5 min|Warm-up|Fraction of the day', '10 min|Explore|Fold paper strips into halves, quarters, eighths', '15 min|Practise|Fraction wall matching game', '10 min|Apply|Word problems in pairs', '5 min|Close|Whiteboard check'],
  }),
  pl('pl4h-lesson-blank', 'h4LessonPlan', 'slate', 'poppins-dmsans', 'Lesson plan template (blank)', ['topic:education', 'lesson plan', 'blank template', 'teacher planning', 'printable', 'school'], {
    kicker: 'Lesson plan', head: 'Lesson title: ______________________________', labels: { reflect: 'Reflection: what went well, what will I change?' }, skills: [' ', ' ', ' '], langs: [' ', ' ', ' '],
    items: ['__ min|Starter|', '__ min|Main teaching|', '__ min|Activity|', '__ min|Review|', '__ min|Plenary|'],
  }),
  pl('pl4h-lessonweek-primary', 'h4LessonWeek', 'mint', 'poppins-dmsans', 'Teacher weekly lesson planner (primary)', ['topic:education', 'lesson planner', 'teacher planner', 'weekly plan', 'timetable', 'primary school'], {
    kicker: 'Weekly lesson planner', head: 'Class 3 Lesson Plans', name: 'Ms. Harper', labels: { week: 'Week of 7 June 2027' },
    items: ['P1 8:45|Maths|Maths|Maths|Maths|Maths', 'P2 9:45|English|English|English|English|Spelling', 'B 10:45|*Break|*Break|*Break|*Break|*Break', 'P3 11:00|Science|History|Science|Geography|Art', 'P4 1:15|PE|Music|Computing|PE|Class meeting'],
  }),
  pl('pl4h-lessonweek-secondary', 'h4LessonWeek', 'royal', 'jakarta-jakarta', 'Teacher weekly lesson planner (secondary)', ['topic:education', 'lesson planner', 'teacher planner', 'secondary school', 'high school', 'weekly plan'], {
    kicker: 'Weekly lesson planner', head: 'Science Department Planner', name: 'Mr. D. Mensah', labels: { week: 'Week B · Term 3' },
    items: ['P1 8:30|Y9 Biology|Y10 Chemistry|Free|Y9 Biology|Y11 Physics', 'P2 9:30|Y11 Physics|Free|Y10 Chemistry|Y8 Science|Y10 Chemistry', 'B 10:30|*Break|*Break|*Break|*Break|*Break', 'P3 10:50|Y8 Science|Y9 Biology|Y11 Physics|Free|Y8 Science', 'P4 12:50|Free|Y11 Physics|Y8 Science|Y10 Chemistry|Club'],
  }),
];

export const W4H_NOTICES: Entry[] = [
  nt('nt4h-timetable-4b', 'h4ClassTimetable', 'sky', 'fredoka-nunito', 'Class timetable (weekly class schedule)', ['topic:education', 'class schedule', 'timetable', 'school timetable', 'weekly schedule', 'classroom'], {
    kicker: 'Class timetable · 2027', head: 'Our Weekly Timetable', brand: 'Maple Grove Elementary', labels: { cls: '4B' }, note: 'PE kit on Tuesdays and Thursdays · Library books due Fridays',
    items: ['8:30–9:15|Maths|Maths|Maths|Maths|Maths', '9:15–10:00|English|English|Reading|English|Spelling', '10:00–10:20|*Morning break', '10:20–11:05|Science|History|Science|Geography|Art', '11:05–11:50|Reading|PE|Music|PE|Art', '11:50–12:40|*Lunch', '12:40–1:25|Computing|Art|French|Science|Class meeting', '1:25–2:10|Library|Drama|PE|Music|Golden time'],
  }),
  nt('nt4h-timetable-high', 'h4ClassTimetable', 'midnight', 'grotesk-plex', 'High school class schedule', ['topic:education', 'class schedule', 'timetable', 'high school', 'student schedule', 'periods'], {
    kicker: 'Student schedule · Semester 2', head: 'My Class Schedule', brand: 'Westbrook High School', labels: { cls: '10C' }, note: 'Room changes are posted in the student portal.',
    items: ['8:00|Algebra II|Biology|Algebra II|Biology|Algebra II', '8:55|English 10|English 10|Spanish|English 10|Spanish', '9:50|*Advisory', '10:10|World History|Chemistry lab|World History|Chemistry|Free study', '11:05|PE|Art|PE|Art|PE', '12:00|*Lunch', '12:45|Computer Sci|Spanish|Computer Sci|World History|Biology', '1:40|Band|Study hall|Band|Study hall|Clubs'],
  }),
  nt('nt4h-timetable-kinder', 'h4ClassTimetable', 'candy', 'baloo-fredoka', 'Kindergarten daily routine timetable', ['topic:kids', 'topic:education', 'kindergarten schedule', 'timetable', 'preschool routine', 'class schedule'], {
    kicker: 'Our week', head: 'Busy Bees Routine', brand: 'Little Oaks Kindergarten', labels: { cls: 'Bees' }, note: 'Please send a named water bottle every day.',
    items: ['8:30|Hello circle|Hello circle|Hello circle|Hello circle|Hello circle', '9:00|Phonics|Numbers|Phonics|Numbers|Show & tell', '9:45|*Snack & outdoor play', '10:30|Art|Music|Messy play|Garden|Baking', '11:15|Story time|Story time|Library|Story time|Movie', '12:00|*Lunch & home time'],
  }),
  nt('nt4h-timetable-tuition', 'h4ClassTimetable', 'emerald', 'montserrat-opensans', 'Tuition centre class schedule', ['topic:education', 'tutoring', 'class schedule', 'tuition centre', 'after school classes', 'timetable'], {
    kicker: 'After-school classes · Term 1', head: 'Class Schedule', brand: 'BrightPath Tutoring Centre', labels: { cls: 'T1', days: 'Mon|Tue|Wed|Thu|Sat' }, note: 'Call +1 555 0142 to book a free trial class.',
    items: ['3:30|Maths G5|English G6|Maths G7|Science G6|Maths G8', '4:30|English G5|Maths G6|Science G7|English G7|SAT Prep', '5:30|*Snack break', '5:45|Science G8|Coding|English G8|Maths G6|Essay club', '6:45|SAT Prep|Physics|Chemistry|Biology|Mock exams'],
  }),
  nt('nt4h-notice-ptm', 'h4SchoolNotice', 'royal', 'playfair-lato', 'School notice: parent-teacher meeting', ['topic:education', 'school notice', 'parent teacher meeting', 'parents letter', 'official notice', 'announcement'], {
    kicker: 'NOTICE', brand: 'Riverside Academy', icon: 'lucide:graduation-cap', head: 'Parent–Teacher Meetings for Grades 6 to 8', date: '2 March 2027',
    body: 'Dear Parents and Guardians,\nWe warmly invite you to our spring parent–teacher meetings. This is a chance to discuss your child’s progress, celebrate their strengths and agree on next steps together. Each meeting lasts ten minutes. Please book a slot through the parent portal by Friday 12 March.\nInterpreters are available on request. We look forward to seeing you.',
    items: ['Date|Thursday 18 March 2027', 'Time|3:30 pm – 7:00 pm', 'Venue|Main hall and classrooms', 'Booking|parents.riverside.example'], labels: { addr: '14 Meadow Lane, Riverside · Tel +1 555 0101', ref: 'RA/2027/041', sig: 'Dr. Anita Shah', sigr: 'Principal' }, web: 'riverside.example',
  }),
  nt('nt4h-notice-closure', 'h4SchoolNotice', 'crimson', 'cinzel-garamond', 'School closure notice (weather)', ['topic:education', 'school notice', 'school closed', 'snow day', 'official notice', 'parents'], {
    kicker: 'IMPORTANT NOTICE', brand: 'Hillcrest Grammar School', icon: 'lucide:snowflake', head: 'School Closed on Monday Due to Severe Weather', date: '14 January 2027',
    body: 'Dear Families,\nFollowing the heavy snowfall forecast and advice from the local authority, the school will be closed to all students on Monday 18 January. Remote learning tasks will be posted on the class pages by 9:00 am. Staff will be available by email during school hours.\nWe will confirm arrangements for Tuesday by 6:00 pm on Monday. Please stay safe and warm.',
    items: ['Closed|Monday 18 January 2027', 'Learning|Class pages from 9:00 am', 'Updates|Text alerts and website', 'Questions|office@hillcrest.example'], labels: { addr: 'Hillcrest Road, Northfield', ref: 'HGS/OPS/07', sig: 'Mr. James Turner', sigr: 'Headteacher' },
  }),
  nt('nt4h-notice-trip', 'h4SchoolNotice', 'forest', 'dmserif-dmsans', 'School trip notice and consent', ['topic:education', 'school trip', 'field trip', 'consent letter', 'school notice', 'parents'], {
    kicker: 'NOTICE · SCHOOL TRIP', brand: 'Pinecrest Middle School', icon: 'lucide:bus', head: 'Grade 7 Field Trip to the Coastal Science Centre', date: '20 April 2027',
    body: 'Dear Parents,\nAs part of our ecosystems unit, Grade 7 will visit the Coastal Science Centre for a guided rock-pool study and workshop. Students should wear school uniform with sturdy shoes and bring a packed lunch, a water bottle and a waterproof jacket.\nPlease return the signed consent slip and the trip contribution by Friday 30 April.',
    items: ['Date|Wednesday 12 May 2027', 'Depart|8:15 am from the school gate', 'Return|3:30 pm (approx.)', 'Cost|$18 per student'], labels: { addr: '220 Pine Avenue, Lakeside', ref: 'PMS/TRIP/12', sig: 'Ms. Helen Ward', sigr: 'Head of Science' },
  }),
  nt('nt4h-notice-holiday', 'h4SchoolNotice', 'ocean', 'poppins-dmsans', 'Holiday homework and term dates notice', ['topic:education', 'school notice', 'term dates', 'holiday notice', 'parents letter', 'school calendar'], {
    kicker: 'NOTICE', brand: 'Bayview International School', icon: 'lucide:sun', head: 'Summer Break and Term Dates 2027', date: '10 June 2027',
    body: 'Dear Parents and Students,\nThe last day of the academic year is Friday 25 June. School closes at 12:30 pm. Summer reading lists and optional holiday projects are available on the school website.\nThe new academic year begins on Wednesday 1 September. We wish all our families a restful and happy summer.',
    items: ['Last day|Friday 25 June, 12:30 pm', 'Office open|Mon–Thu, 9 am – 1 pm', 'New term|Wednesday 1 September', 'Uniform shop|Open 26–31 August'], labels: { addr: 'Harbour Road, Bayview', ref: 'BIS/ADM/2027-19', sig: 'Ms. Clara Duval', sigr: 'Head of School' },
  }),
  nt('nt4h-board-sports', 'h4NoticeBoard', 'emerald', 'montserrat-opensans', 'Sports day notice poster', ['topic:education', 'topic:fitness', 'sports day', 'school event', 'notice board', 'poster'], {
    kicker: 'Whole school event', head: 'Sports Day 2027', labels: { month: 'JUN', day: '18', listHead: 'Please bring' }, sub: 'Races, relays and the famous teachers’ tug of war! Families are welcome to cheer from the field.', time: 'Friday, 9:30 am – 2:30 pm', place: 'Main school field', items: ['House-colour T-shirt', 'Water bottle', 'Sun hat and sunscreen', 'Packed lunch'], cta: 'Volunteers: sign up at the office', brand: 'Riverside Academy PTA',
  }),
  nt('nt4h-board-bookfair', 'h4NoticeBoard', 'lavender', 'dmserif-dmsans', 'Book fair notice poster', ['topic:education', 'book fair', 'reading', 'school event', 'library', 'notice board'], {
    kicker: 'Library news', head: 'Spring Book Fair', labels: { month: 'MAR', day: '22', listHead: 'What’s on' }, sub: 'New stories, comics and non-fiction for every age. Every purchase helps our library buy new books.', time: '22–26 March · 8:15 am – 4:00 pm', place: 'School library', items: ['Author visit on Wednesday', 'Reading corner and bookmarks', 'Card and cash accepted', 'Wish-list cards for families'], cta: 'Visit with your class!', brand: 'Brookfield Primary Library',
  }),
  nt('nt4h-board-ptm-post', 'h4NoticeBoard', 'royal', 'poppins-dmsans', 'Parent meeting reminder (square post)', ['topic:education', 'parent teacher meeting', 'reminder', 'school social media', 'notice', 'announcement'], {
    kicker: 'Reminder for parents', head: 'Parent–Teacher Evening', labels: { month: 'MAR', day: '18' }, sub: 'Book your ten-minute slot on the parent portal by Friday.', time: 'Thursday, 3:30 – 7:00 pm', place: 'Main hall', brand: 'Riverside Academy',
  }, 'fb-post'),
  nt('nt4h-board-club', 'h4NoticeBoard', 'sunshine', 'fredoka-nunito', 'After-school club notice (coding club)', ['topic:education', 'topic:technology', 'after school club', 'coding club', 'notice board', 'kids'], {
    kicker: 'New club!', head: 'Coding Club Starts', labels: { month: 'SEP', day: '9', listHead: 'You will' }, sub: 'Build games, animations and robots. No experience needed — just curiosity!', time: 'Thursdays, 3:15 – 4:30 pm', place: 'Computer lab, room 12', items: ['Make your own game', 'Program a micro robot', 'Show off at the spring fair'], cta: 'Sign up with Mr. Lee', brand: 'Starbright Primary',
  }),
  nt('nt4h-board-lost', 'h4NoticeBoard', 'coral', 'fredoka-nunito', 'Lost property notice (square post)', ['topic:education', 'lost property', 'school notice', 'reminder', 'parents', 'social media post'], {
    kicker: 'Lost property', head: 'Is this yours?', labels: { month: 'FRI', day: '28' }, sub: 'Unclaimed jumpers, bottles and lunch boxes will go to charity after Friday. Please label everything!', time: 'Collect daily, 3:00 – 3:30 pm', place: 'Reception desk', brand: 'Willow Park School',
  }, 'fb-post'),
  nt('nt4h-board-vaccination', 'h4NoticeBoard', 'mint', 'jakarta-jakarta', 'School health check notice', ['topic:health', 'topic:education', 'health check', 'school nurse', 'notice board', 'parents'], {
    kicker: 'From the school nurse', head: 'Free Eye & Hearing Checks', labels: { month: 'OCT', day: '6', listHead: 'Please note' }, sub: 'A visiting health team will offer quick, free checks for all Reception and Year 1 children.', time: 'Wednesday, during school hours', place: 'Medical room', items: ['Consent forms due by 1 October', 'Results sent home in a sealed letter', 'Questions: nurse@willowpark.example'], brand: 'Willow Park School',
  }),
  nt('nt4h-exams-midterm', 'h4ExamSchedule', 'sky', 'jakarta-jakarta', 'Exam timetable (mid-term)', ['topic:education', 'exam schedule', 'exam timetable', 'test dates', 'students', 'school notice'], {
    kicker: 'Grade 9 · Mid-term', head: 'Exam Timetable', sub: 'Arrive 15 minutes early with a black pen, pencil, ruler and calculator. Phones stay in lockers.', brand: 'Westbrook High School',
    items: ['Mon 15 Mar|Mathematics|9:00 – 10:30|Hall A', 'Tue 16 Mar|English Language|9:00 – 10:45|Hall A', 'Wed 17 Mar|Biology|9:00 – 10:00|Room 14', 'Thu 18 Mar|History|9:00 – 10:15|Hall B', 'Fri 19 Mar|Chemistry|9:00 – 10:00|Room 14', 'Mon 22 Mar|Spanish (oral)|By appointment|Room 6'], note: 'Students with extra time should check the access list in the office.',
  }),
  nt('nt4h-exams-finals', 'h4ExamSchedule', 'crimson', 'oswald-sourcesans', 'Final exams schedule', ['topic:education', 'final exams', 'exam schedule', 'university', 'test timetable', 'revision'], {
    kicker: 'Spring 2027 finals', head: 'Final Exam Schedule', sub: 'Bring your student ID card to every exam. Bags must be left at the front of the room.', brand: 'Kingsbridge University · Faculty of Science',
    items: ['Mon 10 May|BIO 201 Cell Biology|9:30 – 12:00|Lecture Hall 2', 'Wed 12 May|CHEM 210 Organic Chemistry|13:30 – 16:00|Sports Hall', 'Fri 14 May|STAT 150 Data Analysis|9:30 – 11:30|Lab Block C', 'Tue 18 May|PHYS 220 Mechanics|9:30 – 12:00|Sports Hall'], note: 'Exam clashes must be reported to the registry by 23 April.',
  }),
  nt('nt4h-exams-music', 'h4ExamSchedule', 'dusk', 'dmserif-dmsans', 'Music exam and recital schedule', ['topic:music', 'topic:education', 'recital schedule', 'music exams', 'music school', 'event schedule'], {
    kicker: 'Summer term', head: 'Recitals & Grade Exams', sub: 'Students should arrive 20 minutes before their slot to warm up. Families are welcome at recitals.', brand: 'Allegro Music School', icon: 'noto:musical-notes',
    items: ['Sat 5 Jun|Piano recital (Grades 1–3)|10:00 am|Studio Hall', 'Sat 5 Jun|Strings ensemble|2:00 pm|Studio Hall', 'Wed 9 Jun|Grade exams: piano|From 3:30 pm|Room 2', 'Sat 12 Jun|Summer concert|6:00 pm|Town Hall'],
  }),
  nt('nt4h-timetable-gym', 'h4ClassTimetable', 'lime', 'bebas-inter', 'Gym class timetable', ['topic:fitness', 'class schedule', 'gym timetable', 'fitness classes', 'weekly schedule', 'studio'], {
    kicker: 'Group classes', head: 'Weekly Class Timetable', brand: 'Pulse Fitness Studio', labels: { cls: 'GO', days: 'Mon|Tue|Wed|Thu|Fri|Sat' }, note: 'Book in the app · Arrive 5 minutes early · Bring a towel',
    items: ['6:30 am|HIIT|Spin|HIIT|Spin|Yoga|Bootcamp', '9:30 am|Pilates|Yoga|Stretch|Pilates|Barre|Family yoga', '12:15 pm|Express core|Boxfit|Express core|Boxfit|Spin|—', '6:00 pm|Spin|Strength|Zumba|Strength|HIIT|—', '7:15 pm|Yoga flow|Pilates|Yoga flow|Meditation|—|—'],
  }),
];

export const W4H_CALENDARS: Entry[] = [
  cl('cl4h-linear-teal', 'h4CalYearLinear', 'ocean', 'jakarta-jakarta', '2027 linear year planner (one page)', ['topic:business', 'year planner', 'wall planner', 'linear calendar', 'year at a glance', 'office'], {
    kicker: 'Year planner', head: '2027', sub: 'Weekends shaded · plan holidays, deadlines and events at a glance', brand: 'Northwind Analytics · northwind.example',
  }, 'calendar-a4'),
  cl('cl4h-linear-mono', 'h4CalYearLinear', 'mono', 'grotesk-plex', '2027 minimal linear calendar (black and white)', ['topic:minimal', 'year planner', 'linear calendar', 'minimal calendar', 'printable', 'black and white'], {
    kicker: 'One year, one page', head: '2027', sub: 'Print, pin and plan.',
  }, 'calendar-a4'),
  cl('cl4h-linear-school', 'h4CalYearLinear', 'sunshine', 'fredoka-nunito', '2027 school year wall planner', ['topic:education', 'school calendar', 'wall planner', 'year planner', 'teacher', 'classroom'], {
    kicker: 'Classroom wall planner', head: '2027', sub: 'Mark term dates, trips, tests and birthdays', brand: 'Maple Grove Elementary',
  }, 'calendar-a4'),
  cl('cl4h-portrait-coral', 'h4CalYearPortrait', 'coral', 'dmserif-dmsans', '2027 calendar on one page (A4 portrait)', ['topic:lifestyle', 'year calendar', 'one page calendar', 'printable', 'monday start', 'fridge calendar'], {
    kicker: 'Printable calendar', head: '2027', sub: 'Year at a glance', labels: { start: '1' },
  }, 'a4'),
  cl('cl4h-portrait-navy', 'h4CalYearPortrait', 'midnight', 'poppins-dmsans', '2027 yearly calendar (Sunday start)', ['topic:business', 'year calendar', 'sunday start', 'office calendar', 'printable', 'navy'], {
    kicker: 'Calendar', head: '2027', sub: 'Twelve months, one page', labels: { start: '0' },
  }, 'a4'),
  cl('cl4h-portrait-sage', 'h4CalYearPortrait', 'forest', 'cormorant-vibes', '2027 elegant year calendar', ['topic:elegant', 'year calendar', 'elegant calendar', 'green and gold', 'printable', 'home'], {
    kicker: 'The year ahead', head: '2027', sub: 'A calm year at a glance', labels: { start: '1' },
  }, 'a4'),
  cl('cl4h-portrait-kids', 'h4CalYearPortrait', 'candy', 'fredoka-nunito', '2027 kids’ calendar (playful)', ['topic:kids', 'kids calendar', 'year calendar', 'playful', 'printable', 'family'], {
    kicker: 'My big year', head: '2027', sub: 'Circle the birthdays and holidays!', labels: { start: '0' },
  }, 'a4'),
  cl('cl4h-monthly-lavender', 'h4CalMonthPlanner', 'lavender', 'poppins-dmsans', '2027 monthly planner calendar (13 pages)', ['topic:lifestyle', 'monthly calendar', 'monthly planner', 'goals', '13 pages', 'desk planner'], {
    kicker: 'Monthly planner', head: '2027', sub: 'Goals, notes and every day in view', brand: 'Plan well, live well',
  }, 'calendar-a4'),
  cl('cl4h-monthly-emerald', 'h4CalMonthPlanner', 'emerald', 'montserrat-opensans', '2027 business monthly calendar planner', ['topic:business', 'monthly calendar', 'office planner', 'business calendar', '13 pages', 'monday start'], {
    kicker: 'Business planner', head: '2027', sub: 'Monthly goals and schedule', brand: 'Greenleaf Consulting · greenleaf.example', labels: { start: '1' },
  }, 'calendar-a4'),
  cl('cl4h-monthly-sunday', 'h4CalMonthPlanner', 'sky', 'jakarta-jakarta', '2027 family monthly calendar (Sunday start)', ['topic:kids', 'family calendar', 'monthly calendar', 'sunday start', '13 pages', 'printable'], {
    kicker: 'Family calendar', head: '2027', sub: 'Who’s doing what, every month', labels: { start: '0' },
  }, 'calendar-a4'),
  cl('cl4h-monthly-terracotta', 'h4CalMonthPlanner', 'terracotta', 'dmserif-dmsans', '2027 monthly calendar (earthy tones)', ['topic:lifestyle', 'monthly calendar', 'earthy', 'boho', 'planner', '13 pages'], {
    kicker: 'Monthly calendar', head: '2027', sub: 'Slow living, well planned',
  }, 'calendar-a4'),
  cl('cl4h-half-nature', 'h4CalHalfYear', 'forest', 'poppins-dmsans', '2027 photo calendar (two half-year pages)', ['topic:nature', 'photo calendar', 'half year calendar', 'nature', 'printable', 'two pages'], {
    head: '2027', brand: 'Printable calendar · 2 pages', labels: { photos: 'mountain|nature', start: '1' },
  }, 'a4'),
  cl('cl4h-half-beach', 'h4CalHalfYear', 'ocean', 'jakarta-jakarta', '2027 travel photo calendar (half-year)', ['topic:travel', 'photo calendar', 'travel', 'beach', 'half year calendar', 'printable'], {
    head: '2027', brand: 'Wander more in 2027', labels: { photos: 'beach|travel', start: '0' },
  }, 'a4'),
  cl('cl4h-half-flowers', 'h4CalHalfYear', 'blush', 'cormorant-vibes', '2027 floral photo calendar', ['topic:lifestyle', 'photo calendar', 'flowers', 'floral calendar', 'half year calendar', 'feminine'], {
    head: '2027', brand: 'Bloom where you are planted', labels: { photos: 'flowers|plants', start: '1' },
  }, 'a4'),
  cl('cl4h-half-coffee', 'h4CalHalfYear', 'terracotta', 'dmserif-dmsans', '2027 café photo calendar', ['topic:food', 'photo calendar', 'coffee', 'cafe calendar', 'half year calendar', 'promotional calendar'], {
    head: '2027', brand: 'The Daily Grind Café · dailygrind.example', labels: { photos: 'coffee|bakery', start: '1' },
  }, 'a4'),
];
