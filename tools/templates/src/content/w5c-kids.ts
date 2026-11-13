/** W5-C animated posts: kids (16) + nonprofit (16). Fictional schools, clubs and charities; numbers are examples to edit. */
import type { Entry } from '../catalog.ts';
import { ap } from './w5c-tags.ts';

const KIDS = ['kids', 'children', 'family', 'parents'];
const NGO = ['nonprofit', 'charity', 'community', 'fundraising', 'cause'];

export const W5C_KIDS: Entry[] = [
  /* ---------- blocks ---------- */
  ap('ap5c-blocks-preschool', 'p5Blocks', 'sunshine', 'fredoka-nunito', 'Preschool Enrolment Toy Blocks Animated Post', ['kids', 'education'], [...KIDS, 'preschool', 'enrolment', 'nursery', 'toy blocks'], {
    kicker: 'Now enrolling', head: 'Little Learners Preschool', sub: 'Play-based learning for ages 3 to 5.', date: 'Open day Sat', time: '10 AM', cta: 'Book a visit', labels: { letters: 'ABC' } }),
  ap('ap5c-blocks-reading', 'p5Blocks', 'sky', 'fredoka-nunito', 'Phonics Class Toy Blocks Animated Post', ['kids', 'education'], [...KIDS, 'phonics', 'reading class', 'early literacy', 'toy blocks'], {
    kicker: 'Phonics fun', head: 'Sounds, letters, first words', date: 'Tuesdays', time: '4 PM', place: 'Library room 2', cta: 'Join free', labels: { letters: 'CAT' } }, 'ig-portrait'),
  ap('ap5c-blocks-math', 'p5Blocks', 'mint', 'baloo-fredoka', 'Math Club Number Blocks Animated Post', ['kids', 'education'], [...KIDS, 'math club', 'numbers', 'after school', 'toy blocks'], {
    kicker: 'Math club', head: 'Counting is more fun together', sub: 'Games and puzzles for ages 6 to 8.', date: 'Thursdays', time: '3:30 PM', cta: 'Sign up', labels: { letters: '123' } }),
  ap('ap5c-blocks-birthday', 'p5Blocks', 'candy', 'fredoka-nunito', 'First Birthday Blocks Animated Post', ['kids', 'celebration'], [...KIDS, 'first birthday', 'baby', 'party', 'toy blocks'], {
    kicker: 'Party time', head: 'Leo turns ONE!', date: 'Sun June 7', time: '2 PM', place: 'Maple Park', cta: 'RSVP', labels: { letters: 'ONE' } }, 'fb-post'),

  /* ---------- crayon ---------- */
  ap('ap5c-crayon-art', 'p5Crayon', 'paper', 'fredoka-nunito', 'Kids Art Class Crayon Animated Post', ['kids', 'education'], [...KIDS, 'art class', 'drawing', 'creative kids', 'crayons'], {
    kicker: 'Ages 5 to 9', head: 'Messy art club', sub: 'Paint, crayons, clay and a lot of giggles.', date: 'Saturdays', time: '10 AM', cta: 'Book a spot', handle: 'Little Easel Studio' }),
  ap('ap5c-crayon-camp', 'p5Crayon', 'sunshine', 'fredoka-nunito', 'Summer Art Camp Crayon Animated Post', ['kids', 'education'], [...KIDS, 'summer camp', 'art camp', 'holiday club', 'crayons'], {
    kicker: 'Summer camp', head: 'Five days of colour', sub: 'July 6 to 10, 9 AM to 3 PM. Lunch included.', place: 'Cedar Hall', cta: 'Register', handle: 'colourcamp.example' }, 'ig-portrait'),
  ap('ap5c-crayon-contest', 'p5Crayon', 'sky', 'baloo-fredoka', 'Kids Drawing Contest Crayon Animated Post', ['kids', 'celebration'], [...KIDS, 'drawing contest', 'competition', 'school', 'crayons'], {
    kicker: 'Drawing contest', head: 'Draw your dream city', sub: 'Send in your picture by May 20. Winners get a giant crayon box.', cta: 'Enter now', handle: 'Riverton Library' }),
  ap('ap5c-crayon-welcome', 'p5Crayon', 'lavender', 'fredoka-nunito', 'Welcome Back Class Crayon Animated Post', ['kids', 'education'], [...KIDS, 'back to school', 'welcome back', 'classroom', 'teacher'], {
    kicker: 'Class 2B', head: 'Welcome back, superstars!', sub: 'A new year of stories, science and friends.', date: 'Sept 2', cta: 'Meet the teacher', handle: 'Ms. Garcia' }, 'fb-post'),

  /* ---------- rocket ---------- */
  ap('ap5c-rocket-camp', 'p5Rocket', 'midnight', 'fredoka-nunito', 'Kids Space Camp Rocket Animated Post', ['kids', 'science', 'education'], [...KIDS, 'space camp', 'stem', 'science camp', 'rocket'], {
    kicker: 'Space camp', head: 'Blast off this summer', sub: 'Build rockets, meet the stars. Ages 8 to 12.', cta: 'Save a seat' }),
  ap('ap5c-rocket-goals', 'p5Rocket', 'royal', 'baloo-fredoka', 'Reach for the Stars Rocket Animated Post', ['kids', 'motivation'], [...KIDS, 'motivation', 'growth mindset', 'classroom poster', 'rocket'], {
    kicker: 'Classroom motto', head: 'Try, learn, try again, fly!', sub: 'Every mistake is fuel for your rocket.', cta: 'Share it' }, 'ig-portrait'),
  ap('ap5c-rocket-reading', 'p5Rocket', 'midnight', 'fredoka-nunito', 'Summer Reading Rocket Animated Post', ['kids', 'education'], [...KIDS, 'summer reading', 'reading challenge', 'library', 'rocket'], {
    kicker: 'Reading challenge', head: 'Read 10 books, launch to the moon', sub: 'Collect a sticker for every book you finish.', cta: 'Join now' }),
  ap('ap5c-rocket-robot', 'p5Rocket', 'slate', 'grotesk-plex', 'Kids Robotics Club Rocket Animated Post', ['kids', 'technology'], [...KIDS, 'robotics', 'coding', 'stem club', 'rocket'], {
    kicker: 'Robotics club', head: 'Little engineers wanted', sub: 'Build and code real robots every Wednesday.', cta: 'Apply', labels: { hf: 'grotesk' } }, 'fb-post'),

  /* ---------- book ---------- */
  ap('ap5c-book-storytime', 'p5Book', 'lavender', 'baloo-fredoka', 'Story Time Saturday Book Animated Post', ['kids', 'education'], [...KIDS, 'story time', 'library', 'reading', 'storybook'], {
    kicker: 'Riverton Library', head: 'Story Time Saturday', sub: 'Songs, puppets and picture books.', date: 'Every Sat', time: '11 AM', place: 'Kids corner' }),
  ap('ap5c-book-bedtime', 'p5Book', 'midnight', 'cormorant-vibes', 'Bedtime Stories Book Animated Post', ['kids', 'love'], [...KIDS, 'bedtime story', 'good night', 'parenting', 'storybook'], {
    kicker: 'Night night', head: 'One more story, then sleep', sub: 'Our favourite bedtime books this month.', date: 'New list', place: 'link in bio', labels: { hf: 'garIt' } }, 'ig-portrait'),
  ap('ap5c-book-fair', 'p5Book', 'coral', 'fredoka-nunito', 'School Book Fair Animated Post', ['kids', 'education'], [...KIDS, 'book fair', 'school event', 'books', 'storybook'], {
    kicker: 'Book fair', head: 'Find your next adventure', sub: 'New books from $3. Every sale buys books for our library.', date: 'Mar 9-13', place: 'School hall', labels: { hf: 'fredoka' } }),
  ap('ap5c-book-club', 'p5Book', 'forest', 'playfair-lato', 'Kids Book Club Animated Post', ['kids', 'education'], [...KIDS, 'book club', 'young readers', 'reading club', 'storybook'], {
    kicker: 'Young readers', head: 'Book club for ages 9 to 12', date: 'First Friday', time: '4 PM', place: 'Oak Room', labels: { hf: 'play' } }, 'fb-post'),

  /* ---------- goal ---------- */
  ap('ap5c-goal-shelter', 'p5Goal', 'paper', 'dmserif-dmsans', 'Animal Shelter Fundraiser Goal Animated Post', 'nonprofit', [...NGO, 'animal shelter', 'donate', 'progress bar', 'fundraiser'], {
    kicker: 'Paws Haven appeal', head: 'Help us build a new dog wing', cta: 'Donate', labels: { pct: '72', raised: '$36,000 raised', goal: 'Goal $50,000' }, handle: 'pawshaven.example' }),
  ap('ap5c-goal-school', 'p5Goal', 'sky', 'jakarta-jakarta', 'School Library Fundraiser Goal Animated Post', ['nonprofit', 'education'], [...NGO, 'school fundraiser', 'library', 'books', 'progress bar'], {
    kicker: 'Books for Brookside', head: '1,000 new books for our library', sub: 'Every $10 puts a new book on a shelf.', cta: 'Give now', labels: { pct: '58', raised: '$5,800 raised', goal: 'Goal $10,000', hf: 'jakarta' }, handle: 'Brookside PTA' }, 'ig-portrait'),
  ap('ap5c-goal-food', 'p5Goal', 'terracotta', 'dmserif-dmsans', 'Food Bank Drive Goal Animated Post', 'nonprofit', [...NGO, 'food bank', 'food drive', 'hunger', 'progress bar'], {
    kicker: 'Winter food drive', head: '10,000 meals before December', cta: 'Donate meals', labels: { pct: '84', raised: '8,400 meals', goal: 'Goal 10,000', of: 'of meals' }, handle: 'Riverton Food Bank' }),
  ap('ap5c-goal-trees', 'p5Goal', 'forest', 'jakarta-jakarta', 'Tree Planting Goal Animated Post', ['nonprofit', 'nature'], [...NGO, 'tree planting', 'environment', 'climate action', 'progress bar'], {
    kicker: 'Green Hollow Trust', head: 'Plant 5,000 trees this spring', cta: 'Plant a tree', labels: { pct: '41', raised: '2,050 planted', goal: 'Goal 5,000', of: 'planted', hf: 'jakarta' }, handle: 'greenhollow.example' }, 'fb-post'),

  /* ---------- ring ---------- */
  ap('ap5c-ring-volunteer', 'p5Ring', 'coral', 'jakarta-jakarta', 'Volunteers Needed People Ring Animated Post', 'nonprofit', [...NGO, 'volunteers', 'volunteer call', 'community service', 'join us'], {
    stats: [{ v: '120', l: 'volunteers this year' }], head: 'Could you be number 121?', sub: 'Two hours a month makes a real difference.', cta: 'Volunteer' }),
  ap('ap5c-ring-cleanup', 'p5Ring', 'ocean', 'poppins-dmsans', 'Beach Cleanup People Ring Animated Post', ['nonprofit', 'nature'], [...NGO, 'beach cleanup', 'environment', 'volunteers', 'event'], {
    stats: [{ v: 'Sat 9 AM', l: 'North Beach car park' }], head: 'Beach cleanup: bring a friend', sub: 'Gloves, bags and snacks provided.', cta: 'Count me in', labels: { hf: 'poppins' } }, 'ig-portrait'),
  ap('ap5c-ring-mentor', 'p5Ring', 'royal', 'dmserif-dmsans', 'Youth Mentor Program Ring Animated Post', ['nonprofit', 'education'], [...NGO, 'mentoring', 'youth program', 'volunteers', 'teens'], {
    stats: [{ v: '1 hour', l: 'a week can change a path' }], head: 'Become a youth mentor', cta: 'Apply', labels: { hf: 'dm' } }),
  ap('ap5c-ring-blood', 'p5Ring', 'crimson', 'jakarta-jakarta', 'Blood Donation Drive Ring Animated Post', ['nonprofit', 'health'], [...NGO, 'blood drive', 'donate blood', 'health', 'community'], {
    stats: [{ v: '3 lives', l: 'one donation can help' }], head: 'Community blood drive, June 14', sub: 'Lakeview Community Centre, 10 AM to 4 PM.', cta: 'Book a slot' }, 'fb-post'),

  /* ---------- impact ---------- */
  ap('ap5c-impact-year', 'p5Impact', 'paper', 'playfair-lato', 'Year in Impact Charity Animated Post', 'nonprofit', [...NGO, 'impact report', 'annual report', 'thank you donors', 'results'], {
    kicker: '2026 in numbers', head: 'Your gifts did this', stats: [{ v: '12,400', l: 'hot meals served to neighbours' }, { v: '860', l: 'children in after-school clubs' }, { v: '48', l: 'families helped into new homes' }], icons: ['lucide:utensils', 'lucide:backpack', 'lucide:house'], handle: 'Open Door Trust' }),
  ap('ap5c-impact-water', 'p5Impact', 'sky', 'jakarta-jakarta', 'Clean Water Impact Animated Post', ['nonprofit', 'health'], [...NGO, 'clean water', 'impact', 'wells', 'results'], {
    kicker: 'Thanks to you', head: 'Clean water, closer to home', stats: [{ v: '32', l: 'new village wells' }, { v: '9,000', l: 'people with safe water' }, { v: '4 hrs', l: 'saved each day on water trips' }], icons: ['lucide:droplets', 'lucide:users', 'lucide:clock'], labels: { hf: 'jakarta' }, handle: 'Wellspring Aid' }, 'ig-portrait'),
  ap('ap5c-impact-animals', 'p5Impact', 'mint', 'poppins-dmsans', 'Animal Rescue Impact Animated Post', ['nonprofit', 'nature'], [...NGO, 'animal rescue', 'adoption', 'impact', 'pets'], {
    kicker: 'Paws Haven year', head: 'Tails that found home', stats: [{ v: '540', l: 'pets adopted' }, { v: '1,200', l: 'vet checks' }, { v: '90', l: 'foster families' }], icons: ['lucide:paw-print', 'lucide:stethoscope', 'lucide:heart'], labels: { hf: 'poppins' }, handle: 'pawshaven.example' }),
  ap('ap5c-impact-school', 'p5Impact', 'midnight', 'dmserif-dmsans', 'Scholarship Fund Impact Animated Post', ['nonprofit', 'education'], [...NGO, 'scholarship', 'education fund', 'students', 'impact'], {
    kicker: 'Bright Futures Fund', head: 'Ten years of open doors', stats: [{ v: '310', l: 'scholarships awarded' }, { v: '94%', l: 'graduated on time' }, { v: '$1.2M', l: 'raised by our community' }], icons: ['lucide:graduation-cap', 'lucide:award', 'lucide:hand-coins'], labels: { hf: 'dm' }, handle: 'brightfutures.example' }, 'fb-post'),

  /* ---------- drop ---------- */
  ap('ap5c-drop-water', 'p5Drop', 'paper', 'dmserif-dmsans', 'Clean Water Appeal Drop Animated Post', ['nonprofit', 'health'], [...NGO, 'clean water', 'appeal', 'donate', 'water drop'], {
    kicker: 'Wellspring Aid', head: 'Every drop counts', sub: 'Your gift brings safe water to families in rural villages.', stats: [{ v: '$25', l: 'gives one person clean water for a year' }], cta: 'Give water', handle: 'wellspring.example' }),
  ap('ap5c-drop-save', 'p5Drop', 'sky', 'jakarta-jakarta', 'Save Water at Home Drop Animated Post', ['nonprofit', 'nature'], [...NGO, 'save water', 'water saving tips', 'environment', 'water drop'], {
    kicker: 'Water week', head: 'Turn off the tap while you brush', stats: [{ v: '6 L', l: 'saved every minute the tap is off' }], cta: 'More tips', labels: { hf: 'jakarta' }, handle: 'Lakeview Water Board' }, 'ig-portrait'),
  ap('ap5c-drop-blood', 'p5Drop', 'blush', 'dmserif-dmsans', 'Give Blood Drop Animated Post', ['nonprofit', 'health'], [...NGO, 'give blood', 'blood donor', 'health', 'drop'], {
    kicker: 'Be a donor', head: 'Fifteen minutes, three lives', sub: 'Walk-in blood donation at Brookside Clinic.', stats: [{ v: 'Jun 14', l: '10 AM to 4 PM' }], cta: 'Book now', labels: { water: '#d62839' }, handle: 'Riverton Blood Service' }),
  ap('ap5c-drop-rain', 'p5Drop', 'forest', 'jakarta-jakarta', 'Rain Garden Project Drop Animated Post', ['nonprofit', 'nature'], [...NGO, 'rain garden', 'environment', 'community garden', 'water drop'], {
    kicker: 'Community project', head: 'Help us plant a rain garden', stats: [{ v: '40%', l: 'less street flooding on Elm Road' }], cta: 'Join a dig day', labels: { water: '#4fb3d9', hf: 'jakarta' }, handle: 'Elm Road Neighbours' }, 'fb-post'),
];
