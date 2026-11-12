/** W4-H certificates, ID & name badges, labels & stickers, bookmarks. Fictional people and organisations. */
import type { Entry } from '../catalog.ts';
import { hh } from './w4h-def.ts';

const ce = hh('certificate');
const id = hh('id-card');
const lb = hh('label');
const bm = hh('bookmark');

export const W4H_CERTS: Entry[] = [
  ce('ce4h-laurel-achievement', 'h4CertLaurel', 'ivory', 'cinzel-garamond', 'Certificate of achievement (laurel, classic)', ['topic:education', 'certificate of achievement', 'award certificate', 'school award', 'laurel', 'formal'], {
    brand: 'Riverside Academy', kicker: 'Certificate of', head: 'Achievement', sub: 'This certificate is proudly presented to', name: 'Amelia Brooks', body: 'for outstanding effort and excellent results in Mathematics during the 2026–27 school year.', date: '25 June 2027', labels: { sig1: 'Dr. Anita Shah', sig1r: 'Principal' },
  }),
  ce('ce4h-laurel-honor', 'h4CertLaurel', 'royal', 'cinzel-garamond', 'Honor roll certificate (navy and gold)', ['topic:education', 'honor roll', 'certificate', 'academic award', 'navy and gold', 'student award'], {
    brand: 'Westbrook High School', kicker: 'Principal’s', head: 'Honor Roll', sub: 'Awarded to', name: 'Daniel Kim', body: 'for achieving a grade average of A in every subject this semester.', date: 'January 2027', labels: { sig1: 'Mr. Robert Hale', sig1r: 'Principal', sig2: 'Ms. Clara Bennett', sig2r: 'Head of Year' },
  }),
  ce('ce4h-laurel-volunteer', 'h4CertLaurel', 'forest', 'playfair-lato', 'Volunteer appreciation certificate', ['topic:nonprofit', 'volunteer certificate', 'appreciation', 'thank you award', 'community', 'certificate'], {
    brand: 'Open Pages Literacy Trust', kicker: 'Certificate of', head: 'Appreciation', sub: 'With heartfelt thanks to', name: 'Grace Kim', body: 'for 120 hours of volunteering as a reading buddy and inspiring young readers every week.', date: 'December 2027', icon: 'lucide:heart-handshake', labels: { sig1: 'Rebecca Owusu', sig1r: 'Director' },
  }),
  ce('ce4h-laurel-employee', 'h4CertLaurel', 'paper', 'dmserif-dmsans', 'Employee of the month certificate', ['topic:business', 'employee of the month', 'staff award', 'recognition', 'certificate', 'workplace'], {
    brand: 'Harbor Logistics', kicker: 'Employee of the month', head: 'Excellence Award', sub: 'Presented to', name: 'Marcus Lee', body: 'for leading the warehouse team to 312 days without a lost-time injury.', date: 'March 2027', icon: 'lucide:trophy', labels: { sig1: 'Sandra Ortiz', sig1r: 'Site Manager', sig2: 'Ben Carter', sig2r: 'Safety Lead' },
  }),
  ce('ce4h-course-coding', 'h4CertCourse', 'midnight', 'grotesk-plex', 'Course completion certificate (coding)', ['topic:technology', 'topic:education', 'certificate of completion', 'online course', 'coding bootcamp', 'training certificate'], {
    brand: 'ByteSized Coding School', kicker: 'Certificate of completion', sub: 'This certifies that', name: 'Tara Nguyen', head: 'Python for Beginners', body: 'has completed all modules, exercises and the final project with distinction.', date: '14 May 2027', icon: 'lucide:code', labels: { hours: '24 hours', id: 'BSC-PY-2027-0418', seal: 'Certified', sig1: 'Leo Marsh', sig1r: 'Lead Instructor', sig2: 'Ana Rossi', sig2r: 'Director' },
  }),
  ce('ce4h-course-firstaid', 'h4CertCourse', 'crimson', 'poppins-dmsans', 'First aid training certificate', ['topic:health', 'first aid certificate', 'training certificate', 'cpr', 'course completion', 'workplace training'], {
    brand: 'Lifeline Training', kicker: 'Training certificate', sub: 'This is to certify that', name: 'Jordan Ellis', head: 'Basic First Aid & CPR', body: 'has successfully completed the half-day practical course and assessment.', date: '9 April 2027', icon: 'lucide:heart-pulse', labels: { hours: '4 hours', id: 'LT-FA-55021', seal: 'Valid 3 years', sig1: 'Sam Carter', sig1r: 'Instructor' },
  }),
  ce('ce4h-course-workshop', 'h4CertCourse', 'ocean', 'jakarta-jakarta', 'Workshop participation certificate', ['topic:education', 'workshop certificate', 'participation', 'professional development', 'training', 'certificate'], {
    brand: 'Northgate Learning Hub', kicker: 'Certificate of participation', sub: 'Presented to', name: 'Priya Raman', head: 'Time Management Masterclass', body: 'for taking part in all three workshop sessions and completing the weekly planning challenge.', date: 'February 2027', icon: 'lucide:clock', labels: { hours: '6 hours', id: 'NLH-TM-118', seal: 'Completed', sig1: 'Amara Lewis', sig1r: 'Coach' },
  }),
  ce('ce4h-course-teacher', 'h4CertCourse', 'emerald', 'montserrat-opensans', 'Teacher CPD certificate', ['topic:education', 'cpd certificate', 'teacher training', 'professional development', 'continuing education', 'certificate'], {
    brand: 'Lakeside School District', kicker: 'Professional development', sub: 'This certifies that', name: 'Mr. Daniel Reyes', head: 'Calm, Clear Classrooms', body: 'has completed the district training in classroom routines and positive behaviour support.', date: 'August 2027', icon: 'lucide:graduation-cap', labels: { hours: '5 CPD hours', id: 'LSD-CPD-2027-77', seal: 'CPD', sig1: 'Dr. Helen Park', sig1r: 'Trainer' },
  }),
  ce('ce4h-kids-reader', 'h4CertKids', 'sunshine', 'fredoka-nunito', 'Kids reading certificate (star reader)', ['topic:kids', 'reading certificate', 'kids award', 'star reader', 'classroom award', 'printable'], {
    kicker: 'Super reading award', head: 'Star Reader!', sub: 'Hooray for', name: 'Leo', body: 'for reading 50 books this year. Keep turning those pages!', date: 'June 2027', icon: 'noto:books', labels: { sig1: 'Ms. Bea', sig1r: 'Teacher' },
  }),
  ce('ce4h-kids-swim', 'h4CertKids', 'sky', 'fredoka-nunito', 'Kids swimming certificate', ['topic:kids', 'topic:fitness', 'swimming certificate', 'swim award', 'kids award', '25 metres'], {
    kicker: 'Blue Lane Swim School', head: '25 Metres!', sub: 'Well done', name: 'Zara', body: 'for swimming 25 metres all by yourself without stopping.', date: 'May 2027', icon: 'noto:person-swimming', labels: { sig1: 'Coach Tom', sig1r: 'Instructor' },
  }),
  ce('ce4h-kids-kindness', 'h4CertKids', 'candy', 'baloo-fredoka', 'Kindness award certificate for kids', ['topic:kids', 'kindness award', 'good behaviour', 'classroom award', 'kids certificate', 'printable'], {
    kicker: 'Kindness award', head: 'Kind Heart', sub: 'This award goes to', name: 'Mia', body: 'for always helping friends and sharing with everyone in Class 2.', date: 'March 2027', icon: 'noto:red-heart', labels: { sig1: 'Miss Hannah', sig1r: 'Class teacher' },
  }),
  ce('ce4h-kids-graduate', 'h4CertKids', 'lavender', 'fredoka-nunito', 'Preschool graduation certificate', ['topic:kids', 'topic:education', 'preschool graduation', 'kindergarten diploma', 'graduation certificate', 'kids'], {
    kicker: 'Little Oaks Nursery', head: 'I Graduated!', sub: 'Congratulations', name: 'Arjun', body: 'for finishing preschool. Big school, here you come!', date: 'July 2027', icon: 'noto:graduation-cap', labels: { sig1: 'Mrs. Patel', sig1r: 'Nursery Manager' },
  }),
];

export const W4H_IDS: Entry[] = [
  id('id4h-conf-tech', 'h4BadgeConf', 'midnight', 'grotesk-plex', 'Conference name badge (tech summit)', ['topic:technology', 'name badge', 'conference badge', 'event badge', 'lanyard', 'attendee'], {
    kicker: 'Builders Summit 2027', head: 'Portview · 14–15 Oct', name: 'Priya Raman', role: 'Product Designer', brand: 'Northwind Analytics', labels: { ribbon: 'Speaker' },
  }),
  id('id4h-conf-teach', 'h4BadgeConf', 'emerald', 'poppins-dmsans', 'Teacher conference name badge', ['topic:education', 'name badge', 'teacher conference', 'event badge', 'lanyard', 'delegate'], {
    kicker: 'Teach Forward 2027', head: 'Education Conference', name: 'Daniel Reyes', role: 'English Teacher', brand: 'Harbourview School', labels: { ribbon: 'Delegate' },
  }),
  id('id4h-conf-volunteer', 'h4BadgeConf', 'coral', 'fredoka-nunito', 'Volunteer name badge (event)', ['topic:nonprofit', 'volunteer badge', 'name tag', 'event staff', 'lanyard', 'festival'], {
    kicker: 'Riverside Summer Festival', head: 'Volunteer Team', name: 'Sam Okoro', role: 'Information desk', brand: 'Ask me anything!', labels: { ribbon: 'Volunteer' },
  }),
  id('id4h-conf-wedding', 'h4BadgeConf', 'blush', 'cormorant-vibes', 'Workshop name tag (elegant)', ['topic:business', 'name tag', 'workshop badge', 'elegant badge', 'networking', 'event'], {
    kicker: 'Spring Makers Retreat', head: 'Ashcombe House', name: 'Clara Hughes', role: 'Florist & stylist', brand: 'Rose & Ribbon Events', labels: { ribbon: 'Guest' },
  }),
  id('id4h-staff-office', 'h4IdStaff', 'ocean', 'jakarta-jakarta', 'Staff ID card (front and back)', ['topic:business', 'staff id card', 'employee badge', 'company id', 'photo id', 'two-sided'], {
    brand: 'Northwind Analytics', name: 'Laura Bennett', role: 'Operations Director', place: '18 Market Square, Portview', phone: '+1 555 0120', labels: { id: 'NW-00412', valid: 'Dec 2028' },
  }),
  id('id4h-staff-hospital', 'h4IdStaff', 'mint', 'poppins-dmsans', 'Clinic staff ID badge', ['topic:health', 'staff id', 'clinic badge', 'healthcare id', 'photo id', 'nurse badge'], {
    brand: 'Oak Avenue Family Clinic', icon: 'lucide:stethoscope', name: 'Nurse Clara James', role: 'Practice Nurse', place: '22 Oak Avenue, Lakeside', phone: '+1 555 0105', labels: { id: 'OAC-118', valid: 'Jun 2028' }, note: 'Staff must wear this badge at all times on clinic premises.',
  }),
  id('id4h-staff-warehouse', 'h4IdStaff', 'sunshine', 'oswald-sourcesans', 'Warehouse staff ID card', ['topic:business', 'staff id card', 'warehouse', 'security badge', 'access card', 'employee id'], {
    brand: 'Harbor Logistics', icon: 'lucide:truck', name: 'Marcus Lee', role: 'Team Leader · Night shift', place: 'Unit 4, Dockside', phone: '+1 555 0144', labels: { id: 'HL-2291', valid: 'Mar 2028' },
  }),
  id('id4h-staff-school', 'h4IdStaff', 'royal', 'playfair-lato', 'School staff ID card', ['topic:education', 'school staff id', 'teacher id', 'staff badge', 'photo id', 'school'], {
    brand: 'Riverside Academy', icon: 'lucide:graduation-cap', name: 'Ms. Helen Ward', role: 'Head of Science', place: '14 Meadow Lane, Riverside', phone: '+1 555 0101', labels: { id: 'RA-T-073', valid: 'Aug 2028' },
  }),
  id('id4h-student-high', 'h4IdStudent', 'sky', 'jakarta-jakarta', 'Student ID card (high school)', ['topic:education', 'student id card', 'school id', 'photo id', 'high school', 'student card'], {
    brand: 'Westbrook High School', name: 'Ava Thompson', labels: { grade: 'Grade 10', id: '2027-0418', valid: 'Jun 2028' },
  }),
  id('id4h-student-uni', 'h4IdStudent', 'crimson', 'dmserif-dmsans', 'University student card', ['topic:education', 'university id', 'student card', 'college id', 'photo id', 'campus card'], {
    brand: 'Kingsbridge University', kicker: 'Student card', name: 'Leo Fischer', labels: { grade: 'BSc Biology', id: 'K2027-55102', valid: 'Sep 2030' },
  }),
  id('id4h-student-kids', 'h4IdStudent', 'candy', 'fredoka-nunito', 'Primary school pupil ID card', ['topic:kids', 'pupil id', 'school id card', 'kids id', 'primary school', 'photo id'], {
    brand: 'Maple Grove Elementary', kicker: 'Pupil card', name: 'Mia Chen', labels: { grade: 'Class 2', id: 'MG-0219', valid: 'Jul 2028' },
  }),
  id('id4h-student-library', 'h4IdStudent', 'forest', 'poppins-dmsans', 'Library membership card', ['topic:education', 'library card', 'membership card', 'reader card', 'books', 'id card'], {
    brand: 'Lakeside Public Library', kicker: 'Library card', name: 'Grace Kim', labels: { grade: 'Adult member', id: 'LPL-88213', valid: 'Dec 2029' },
  }),
];

export const W4H_LABELS: Entry[] = [
  lb('lb4h-jar-honey', 'h4LabelJar', 'sunshine', 'alfa-worksans', 'Honey jar label (round)', ['topic:food', 'jar label', 'honey label', 'round sticker', 'product label', 'homemade'], {
    brand: 'Meadow Bees', head: 'Wildflower Honey', sub: 'Raw · local · unfiltered', icon: 'noto:honey-pot', labels: { weight: '340 g' },
  }),
  lb('lb4h-jar-jam', 'h4LabelJar', 'crimson', 'dmserif-dmsans', 'Jam jar label (round, homemade)', ['topic:food', 'jam label', 'jar sticker', 'homemade preserves', 'round label', 'gift'], {
    brand: 'Grandma Rosa’s Kitchen', head: 'Strawberry Jam', sub: 'Made with love, summer 2027', icon: 'noto:strawberry', labels: { weight: '250 g' },
  }),
  lb('lb4h-jar-spice', 'h4LabelJar', 'terracotta', 'oswald-sourcesans', 'Spice blend label', ['topic:food', 'spice label', 'pantry label', 'round sticker', 'product label', 'kitchen'], {
    brand: 'Copper Pot Spices', head: 'Smoky BBQ Rub', sub: 'Paprika, garlic, brown sugar, cumin', icon: 'noto:hot-pepper', labels: { weight: '80 g' },
  }),
  lb('lb4h-jar-coffee', 'h4LabelJar', 'midnight', 'grotesk-plex', 'Coffee bag sticker (round)', ['topic:food', 'coffee label', 'roastery sticker', 'round label', 'packaging', 'product label'], {
    brand: 'Copper Kettle Roasters', head: 'Morning Blend', sub: 'Chocolate · caramel · citrus', icon: 'noto:hot-beverage', labels: { weight: '250 g · whole bean' },
  }),
  lb('lb4h-names-school', 'h4LabelNames', 'sky', 'fredoka-nunito', 'School name labels for kids (sheet of 6)', ['topic:kids', 'topic:education', 'name labels', 'school labels', 'back to school', 'stickers'], {
    kicker: 'This belongs to', name: 'Oliver G.', icons: ['noto:pencil', 'noto:backpack', 'noto:books', 'noto:crayon', 'noto:straight-ruler', 'noto:red-apple'],
  }),
  lb('lb4h-names-animals', 'h4LabelNames', 'mint', 'baloo-fredoka', 'Animal name stickers for kids', ['topic:kids', 'name stickers', 'animal stickers', 'lunch box labels', 'nursery', 'printable'], {
    kicker: 'This belongs to', name: 'Zara', icons: ['noto:fox', 'noto:owl', 'noto:frog', 'noto:bear', 'noto:rabbit-face', 'noto:turtle'],
  }),
  lb('lb4h-names-space', 'h4LabelNames', 'royal', 'fredoka-nunito', 'Space name labels (sheet)', ['topic:kids', 'name labels', 'space stickers', 'rocket', 'school labels', 'printable'], {
    kicker: 'Property of', name: 'Leo K.', icons: ['noto:rocket', 'noto:ringed-planet', 'noto:star', 'noto:full-moon', 'noto:sun', 'noto:rocket'],
  }),
  lb('lb4h-names-pantry', 'h4LabelNames', 'paper', 'dmserif-dmsans', 'Pantry labels sheet', ['topic:lifestyle', 'pantry labels', 'kitchen organisation', 'jar labels', 'home organising', 'stickers'], {
    kicker: 'Pantry', name: 'Rice & grains', icons: ['noto:cooked-rice', 'noto:bread', 'noto:cookie', 'noto:hot-beverage', 'noto:green-salad', 'noto:red-apple'],
  }),
  lb('lb4h-candle-lavender', 'h4LabelCandle', 'lavender', 'cormorant-vibes', 'Candle label (lavender)', ['topic:lifestyle', 'candle label', 'product label', 'handmade', 'soy candle', 'packaging'], {
    brand: 'Hearth & Wick', head: 'Lavender Fields', sub: 'Lavender, chamomile and soft vanilla', labels: { burn: 'Burn time 40 hours', weight: '200 g · soy wax' },
  }),
  lb('lb4h-candle-cedar', 'h4LabelCandle', 'forest', 'cinzel-garamond', 'Candle label (cedar, dark green)', ['topic:lifestyle', 'candle label', 'luxury label', 'product packaging', 'woodland scent', 'handmade'], {
    brand: 'Hearth & Wick', head: 'Cedar & Smoke', sub: 'Cedarwood, black pepper, amber', labels: { burn: 'Burn time 45 hours', weight: '220 g · coconut wax', hf: 'cinzel' },
  }),
  lb('lb4h-candle-soap', 'h4LabelCandle', 'mint', 'playfair-lato', 'Handmade soap label', ['topic:beauty', 'soap label', 'skincare label', 'handmade soap', 'product label', 'natural'], {
    brand: 'Little Lather Co.', head: 'Mint & Oat', sub: 'Peppermint, oatmeal, shea butter', labels: { burn: 'Vegan · palm-oil free', weight: '100 g' },
  }),
  lb('lb4h-candle-tea', 'h4LabelCandle', 'terracotta', 'dmserif-dmsans', 'Loose tea tin label', ['topic:food', 'tea label', 'tin label', 'product packaging', 'loose leaf tea', 'gift'], {
    brand: 'The Green Teapot', head: 'Chai Spice', sub: 'Black tea, cinnamon, cardamom, ginger', labels: { burn: 'Steep 4 minutes at 95°C', weight: '100 g loose leaf' },
  }),
];

export const W4H_BOOKMARKS: Entry[] = [
  bm('bm4h-tracker-summer', 'h4BookmarkTracker', 'sunshine', 'fredoka-nunito', 'Summer reading tracker bookmark', ['topic:education', 'topic:kids', 'reading tracker', 'bookmark', 'summer reading', 'library challenge'], {
    kicker: 'Summer challenge', head: 'Read 30 Days!', brand: 'Lakeside Public Library', labels: { n: '30' },
  }),
  bm('bm4h-tracker-minutes', 'h4BookmarkTracker', 'ocean', 'poppins-dmsans', 'Reading log bookmark (minutes)', ['topic:education', 'reading log', 'bookmark', 'classroom', 'reading minutes', 'printable'], {
    kicker: 'Reading log', head: '20 Minutes a Day', brand: 'Maple Grove Elementary', labels: { n: '25', listHead: 'Books this month' },
  }),
  bm('bm4h-tracker-adult', 'h4BookmarkTracker', 'terracotta', 'dmserif-dmsans', 'Book club tracker bookmark', ['topic:lifestyle', 'book club', 'bookmark', 'reading goals', 'reading tracker', 'adult'], {
    kicker: 'Page Turners Book Club', head: '2027 Reading Goal', brand: 'pageturners.example', labels: { n: '20', listHead: 'My 2027 list' },
  }),
  bm('bm4h-quote-books', 'h4BookmarkQuote', 'paper', 'playfair-lato', 'Quote bookmark (reading)', ['topic:motivation', 'quote bookmark', 'reading quote', 'bookmark', 'book lover', 'gift'], {
    quote: 'A good book is a room you can step into whenever you like.', author: 'Lakeside Library', brand: 'lakesidelibrary.example',
  }),
  bm('bm4h-quote-calm', 'h4BookmarkQuote', 'mint', 'cormorant-vibes', 'Calm quote bookmark', ['topic:motivation', 'quote bookmark', 'mindful', 'bookmark', 'calm', 'gift'], {
    quote: 'Slow down. The best chapters are the ones you let yourself enjoy.', author: 'Stillpoint Studio', brand: 'stillpoint.example',
  }),
  bm('bm4h-quote-bold', 'h4BookmarkQuote', 'dusk', 'bebas-inter', 'Bold quote bookmark (purple)', ['topic:motivation', 'quote bookmark', 'bold bookmark', 'teen reader', 'bookmark', 'purple'], {
    quote: 'One more chapter. Then just one more.', author: 'Every reader ever', brand: 'Brookfield Book Fair',
  }),
  bm('bm4h-kids-fox', 'h4BookmarkKids', 'coral', 'fredoka-nunito', 'Kids bookmark (fox)', ['topic:kids', 'kids bookmark', 'animal bookmark', 'reading', 'fox', 'printable'], {
    head: 'Happy Reading!', icon: 'noto:fox', brand: 'Little Learners Printables',
  }),
  bm('bm4h-kids-owl', 'h4BookmarkKids', 'lavender', 'baloo-fredoka', 'Kids bookmark (owl)', ['topic:kids', 'kids bookmark', 'owl', 'library', 'reading', 'printable'], {
    head: 'Whooo Loves Books?', icon: 'noto:owl', brand: 'Willow Park School Library',
  }),
  bm('bm4h-kids-dino', 'h4BookmarkKids', 'mint', 'fredoka-nunito', 'Kids bookmark (dinosaur)', ['topic:kids', 'kids bookmark', 'dinosaur', 'reading', 'bookmark', 'printable'], {
    head: 'Roar-some Reader!', icon: 'noto:sauropod', brand: 'Little Learners Printables',
  }),
];
