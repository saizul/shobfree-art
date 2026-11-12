/** W4-M simple printable A4 documents people print daily (blank write-on fields; fictional names, phones +1 555 01xx). */
import type { Entry } from '../catalog.ts';
import { mk, F_PLANNER, F_NOTICE, F_POSTER, F_FLYER } from './w4m-tags.ts';

const pl = mk('planner', F_PLANNER, 'a4', ['blank template', 'fillable']);
const nt = mk('notice', F_NOTICE, 'a4', ['printable', 'blank template']);
const po = mk('poster', F_POSTER, 'a4', ['printable sign']);
const po3 = mk('poster', F_POSTER, 'a3', ['printable sign']);
const fl = mk('flyer', F_FLYER, 'a4', ['printable']);
const fl5 = mk('flyer', F_FLYER, 'a5', ['printable']);
const rc = mk('invoice', ['receipt', 'receipt template', 'payment receipt', 'cash receipt', 'receipt book'], 'a4', ['printable', 'blank template']);
const inv = mk('invitation', ['program', 'event program', 'order of service', 'running order'], 'invitation-5x7', ['printable']);

export const W4M_DOCS: Entry[] = [
  // sign-up sheets
  nt('nt4m-signup-volunteer', 'm4SignUp', 'forest', 'poppins-dmsans', 'Volunteer sign-up sheet', ['nonprofit'], ['sign up sheet', 'volunteer sign up', 'sign in sheet', 'clipboard'], {
    kicker: 'Volunteers wanted', head: 'Park Clean-Up Sign-Up', date: 'Saturday 12 April', time: '9 am – 12 pm', place: 'Willow Park gates', sub: 'Gloves, bags and snacks provided. Please add your name and how to reach you.', note: 'Questions? Call Dana on +1 555 0142', labels: { icon: 'lucide:leaf' } }),
  nt('nt4m-signup-potluck', 'm4SignUp', 'coral', 'fredoka-nunito', 'Potluck sign-up sheet', ['food', 'celebration'], ['sign up sheet', 'potluck', 'bring a dish', 'party planning'], {
    kicker: 'Neighbourhood potluck', head: 'What Are You Bringing?', date: 'Sunday 7 September', time: '1 pm', place: 'Maple Court garden', labels: { cols: 'No.|Name|Dish|Serves|Allergens', cw: '0.07,0.28,0.35,0.12,0.18', icon: 'lucide:utensils' } }),
  nt('nt4m-signup-class', 'm4SignUp', 'sky', 'jakarta-jakarta', 'Class sign-in sheet', ['education'], ['sign in sheet', 'attendance sheet', 'class register', 'workshop'], {
    kicker: 'Attendance', head: 'Workshop Sign-In Sheet', date: 'Date: ____________', place: 'Room: ______', labels: { cols: 'No.|Full name|Email|Time in|Signature', cw: '0.07,0.3,0.3,0.13,0.2', rows: '22', icon: 'lucide:graduation-cap' } }),
  nt('nt4m-signup-visitor', 'm4SignUp', 'slate', 'grotesk-plex', 'Visitor log sign-in sheet', ['business'], ['visitor log', 'sign in sheet', 'reception', 'guest book'], {
    kicker: 'Reception', head: 'Visitor Sign-In', sub: 'All visitors please sign in and out. Thank you.', labels: { cols: 'Date|Name|Company|Visiting|In|Out', cw: '0.13,0.24,0.2,0.2,0.11,0.12', rows: '24', icon: 'lucide:user' } }),
  nt('nt4m-signup-bake', 'm4SignUp', 'blush', 'playfair-lato', 'Bake sale volunteer sign-up', ['food', 'education'], ['sign up sheet', 'bake sale', 'school fundraiser', 'pta'], {
    kicker: 'School fundraiser', head: 'Bake Sale Helpers', date: 'Friday 3 October', place: 'School hall', labels: { cols: 'No.|Name|Bringing|Shift|Phone', cw: '0.07,0.27,0.3,0.14,0.22', icon: 'lucide:cake' } }),
  // to-do
  pl('pl4m-todo-daily', 'm4Todo', 'paper', 'playfair-lato', 'Daily to-do list', ['lifestyle', 'minimal'], ['to do list', 'daily planner', 'checklist', 'tasks'], {
    head: 'To do', sub: 'One thing at a time.' }),
  pl('pl4m-todo-mint', 'm4Todo', 'mint', 'poppins-dmsans', 'Mint to-do list printable', ['lifestyle'], ['to do list', 'task list', 'productivity'], {
    head: 'Today', sub: 'Small steps still move you forward.', labels: { top: 'Must do', notes: 'Remember' } }),
  pl('pl4m-todo-work', 'm4Todo', 'slate', 'grotesk-plex', 'Work to-do list', ['business', 'minimal'], ['to do list', 'work tasks', 'office', 'productivity'], {
    head: 'Work list', sub: 'Priorities first, inbox later.', labels: { top: 'Priorities', notes: 'Calls & follow-ups' } }),
  pl('pl4m-todo-weekend', 'm4Todo', 'coral', 'fredoka-nunito', 'Weekend to-do list', ['lifestyle'], ['to do list', 'weekend', 'chores', 'errands'], {
    head: 'Weekend', items: ['Laundry', 'Groceries', 'Call Grandma', 'Water the plants', 'Fix the bike'], labels: { top: 'Fun stuff', date: 'Weekend of' } }),
  pl('pl4m-todo-lavender', 'm4Todo', 'lavender', 'cormorant-vibes', 'Pretty to-do list', ['lifestyle', 'elegant'], ['to do list', 'planner page', 'feminine', 'cute'], {
    head: 'To do', sub: 'Be gentle with yourself today.' }),
  // checklists
  pl('pl4m-check-moving', 'm4Checklist', 'sky', 'jakarta-jakarta', 'Moving checklist', ['real-estate', 'lifestyle'], ['checklist', 'moving checklist', 'moving house', 'relocation'], {
    kicker: 'Printable checklist', head: 'Moving House Checklist', sub: 'Tick things off as you go — you\'ve got this.', labels: { icon: 'lucide:truck' }, items: ['# 4 weeks before', 'Book movers or van', 'Declutter each room', 'Order boxes and tape', 'Notify landlord', '# 2 weeks before', 'Change address with bank', 'Redirect post', 'Pack rarely used items', 'Arrange childcare', '# Moving day', 'Read the meters', 'Check every cupboard', 'Hand over keys', 'Pack a first-night box', '# First week', 'Unpack kitchen', 'Register with doctor', 'Meet the neighbours', 'Update driving licence'] }),
  pl('pl4m-check-packing', 'm4Checklist', 'ocean', 'poppins-dmsans', 'Holiday packing list', ['travel'], ['checklist', 'packing list', 'travel checklist', 'vacation'], {
    kicker: 'Before you go', head: 'Holiday Packing List', labels: { icon: 'lucide:luggage' }, items: ['# Documents', 'Passport', 'Tickets', 'Travel insurance', 'Cards & cash', '# Clothes', 'T-shirts', 'Swimwear', 'Light jacket', 'Sandals', 'Pyjamas', '# Toiletries', 'Toothbrush', 'Sunscreen', 'Medicines', 'Shampoo', '# Tech', 'Phone charger', 'Adapter', 'Headphones', 'Power bank'] }),
  pl('pl4m-check-cleaning', 'm4Checklist', 'mint', 'fredoka-nunito', 'Weekly cleaning checklist', ['lifestyle'], ['checklist', 'cleaning checklist', 'cleaning schedule', 'chores'], {
    kicker: 'Clean home, clear mind', head: 'Weekly Cleaning Checklist', labels: { icon: 'lucide:sparkles' }, items: ['# Kitchen', 'Wipe counters', 'Clean hob', 'Empty fridge', 'Mop floor', '# Bathroom', 'Scrub sink', 'Clean toilet', 'Wash towels', 'Shine mirror', '# Living room', 'Dust shelves', 'Vacuum', 'Plump cushions', '# Bedroom', 'Change sheets', 'Tidy wardrobe', 'Open windows'] }),
  pl('pl4m-check-baby', 'm4Checklist', 'blush', 'playfair-lato', 'Hospital bag checklist', ['kids', 'health'], ['checklist', 'hospital bag', 'new baby', 'maternity'], {
    kicker: 'Ready for baby', head: 'Hospital Bag Checklist', labels: { icon: 'lucide:baby' }, items: ['# For mum', 'Nightgown', 'Slippers', 'Toiletries', 'Phone charger', 'Snacks', '# For baby', 'Bodysuits', 'Nappies', 'Blanket', 'Hat & socks', 'Car seat', '# Documents', 'Birth plan', 'ID', 'Medical notes'] }),
  pl('pl4m-check-party', 'm4Checklist', 'candy', 'fredoka-nunito', 'Party planning checklist', ['celebration'], ['checklist', 'party planning', 'birthday party', 'event checklist'], {
    kicker: 'Party planner', head: 'Party Checklist', labels: { icon: 'lucide:party-popper' }, items: ['# 3 weeks before', 'Pick a date', 'Guest list', 'Send invites', '# 1 week before', 'Order cake', 'Buy decorations', 'Plan games', 'Playlist', '# Day before', 'Shop for food', 'Charge speaker', 'Set up tables', '# On the day', 'Balloons up', 'Candles & matches', 'Take photos'] }),
  // weekly schedule
  pl('pl4m-week-classic', 'm4Week', 'paper', 'dmserif-dmsans', 'Weekly schedule planner', ['education', 'business'], ['weekly schedule', 'timetable', 'weekly planner', 'calendar'], {
    head: 'Weekly schedule' }),
  pl('pl4m-week-school', 'm4Week', 'sky', 'fredoka-nunito', 'School timetable', ['education', 'kids'], ['class timetable', 'school schedule', 'weekly schedule'], {
    head: 'My timetable', sub: 'Lessons, clubs and homework time.', labels: { days: 'Mon|Tue|Wed|Thu|Fri', times: 'Period 1,Period 2,Break,Period 3,Period 4,Lunch,Period 5,Period 6,After school', week: 'Term' } }),
  pl('pl4m-week-shift', 'm4Week', 'slate', 'oswald-sourcesans', 'Staff shift rota', ['business'], ['shift schedule', 'rota', 'staff schedule', 'roster'], {
    head: 'Shift rota', sub: 'Write staff names in each shift.', labels: { times: 'Opening 7–11,Midday 11–15,Afternoon 15–19,Evening 19–23', week: 'Week starting' } }),
  pl('pl4m-week-workout', 'm4Week', 'lime', 'anton-roboto', 'Weekly workout plan', ['fitness'], ['workout plan', 'fitness schedule', 'training plan', 'weekly schedule'], {
    head: 'Workout plan', labels: { times: 'Warm-up,Strength,Cardio,Core,Stretch,Notes' } }),
  pl('pl4m-week-family', 'm4Week', 'coral', 'poppins-dmsans', 'Family weekly planner', ['kids', 'lifestyle'], ['family planner', 'weekly schedule', 'family calendar'], {
    head: 'Family week', sub: 'Who is where, and when.', labels: { times: 'Morning,School / work,Afternoon,Clubs,Dinner,Evening' } }),
  // chores
  pl('pl4m-chores-kids', 'm4Chores', 'sky', 'fredoka-nunito', 'Kids chore chart', ['kids'], ['chore chart', 'reward chart', 'kids chores', 'responsibility chart'], {
    head: 'My Chore Chart', items: ['lucide:bed|Make my bed', 'lucide:shirt|Clothes in the basket', 'lucide:utensils|Set the table', 'lucide:book-open|Read for 20 minutes', 'lucide:dog|Feed the dog', 'lucide:sparkles|Tidy my toys'], sub: 'Fill every star by Sunday for a family movie night!' }),
  pl('pl4m-chores-family', 'm4Chores', 'mint', 'poppins-dmsans', 'Family chore chart', ['kids', 'lifestyle'], ['chore chart', 'family chores', 'household chores'], {
    head: 'Family Chores', labels: { name: 'Family' }, items: ['lucide:trash|Take out the bins', 'lucide:droplets|Water the plants', 'lucide:utensils|Wash the dishes', 'lucide:shirt|Fold laundry', 'lucide:car|Tidy the car', 'lucide:sparkles|Vacuum'], sub: 'Teamwork makes the house work.' }),
  pl('pl4m-chores-teen', 'm4Chores', 'midnight', 'grotesk-plex', 'Teen responsibility chart', ['kids'], ['chore chart', 'teen chores', 'pocket money'], {
    head: 'Weekly Jobs', items: ['lucide:bed|Room tidy', 'lucide:trash|Bins out', 'lucide:dog|Walk the dog', 'lucide:book-open|Homework done', 'lucide:shopping-bag|Help with shopping'], labels: { reward: 'Pocket money' }, sub: 'All stars = full pocket money on Saturday.' }),
  pl('pl4m-chores-little', 'm4Chores', 'candy', 'fredoka-nunito', 'Toddler routine chart', ['kids'], ['routine chart', 'toddler', 'morning routine', 'reward chart'], {
    head: 'My Morning Routine', items: ['lucide:sun|Wake up', 'lucide:shirt|Get dressed', 'lucide:utensils|Eat breakfast', 'lucide:heart-handshake|Brush teeth', 'lucide:backpack|Shoes & bag'], labels: { reward: 'Sticker prize' }, sub: 'Every star earns a sticker!' }),
  pl('pl4m-chores-pets', 'm4Chores', 'terracotta', 'dmserif-dmsans', 'Pet care chart', ['kids', 'lifestyle'], ['pet care chart', 'chore chart', 'pet schedule'], {
    head: 'Pet Care Chart', labels: { name: 'Pet' }, items: ['lucide:utensils|Morning food', 'lucide:droplets|Fresh water', 'lucide:footprints|Walk', 'lucide:utensils|Evening food', 'lucide:heart|Cuddles & brush'], sub: 'Happy pet, happy home.' }),
  // receipts
  rc('rc4m-receipt-plain', 'm4Receipt', 'slate', 'grotesk-plex', 'Blank receipt template (2 per page)', ['business', 'finance'], ['receipt', 'cash receipt', 'small business'], {
    head: 'Receipt' }),
  rc('rc4m-receipt-rent', 'm4Receipt', 'forest', 'dmserif-dmsans', 'Rent receipt template', ['real-estate', 'finance'], ['rent receipt', 'landlord', 'tenant', 'receipt'], {
    head: 'Rent Receipt', labels: { fields: 'Received from (tenant)|Property address|Rent period' }, note: 'Keep this receipt for your records.' }),
  rc('rc4m-receipt-shop', 'm4Receipt', 'coral', 'poppins-dmsans', 'Small shop receipt', ['business', 'ecommerce'], ['sales receipt', 'shop receipt', 'craft fair', 'receipt'], {
    head: 'Sales Receipt', brand: 'Fern & Thread Handmade', place: 'Market stall 14', phone: '+1 555 0163', labels: { fields: 'Customer|Items|Notes' }, note: 'Thank you for shopping small!' }),
  rc('rc4m-receipt-donation', 'm4Receipt', 'sky', 'jakarta-jakarta', 'Donation receipt', ['nonprofit', 'finance'], ['donation receipt', 'charity', 'fundraising', 'receipt'], {
    head: 'Donation Receipt', brand: 'Riverside Food Share', phone: '+1 555 0119', labels: { fields: 'Received from|Donation for|Campaign', pay: 'Cash|Card|Online|Goods' }, note: 'Thank you for your generosity.' }),
  rc('rc4m-receipt-tuition', 'm4Receipt', 'royal', 'playfair-lato', 'Tuition fee receipt', ['education', 'finance'], ['fee receipt', 'tuition', 'lessons', 'receipt'], {
    head: 'Fee Receipt', brand: 'Bright Keys Piano Lessons', phone: '+1 555 0177', labels: { fields: 'Student name|Lessons covered|Term' } }),
  // big sale signs
  po('po4m-sign-yard', 'm4BigSign', 'sunshine', 'anton-roboto', 'Yard sale sign', ['ecommerce', 'bold'], ['yard sale', 'garage sale', 'sale sign', 'printable sign'], {
    kicker: 'Huge', head: 'Yard Sale', date: 'Saturday 14 June', time: '8 am – 2 pm', place: '42 Elm Street', items: ['Furniture', 'Toys', 'Books', 'Kitchenware', 'Clothes', 'Tools'], note: 'Early birds welcome · cash only' }),
  po('po4m-sign-garage', 'm4BigSign', 'crimson', 'oswald-sourcesans', 'Garage sale sign', ['ecommerce', 'bold'], ['garage sale', 'moving sale', 'sale sign'], {
    kicker: 'Moving sale', head: 'Everything Must Go', date: 'Sat & Sun', time: '9 am – 4 pm', place: '7 Birch Lane', items: ['Sofa', 'Bikes', 'Plants', 'Lamps', 'Records', 'Baby gear'] }),
  po3('po4m-sign-bake', 'm4BigSign', 'blush', 'fredoka-nunito', 'Bake sale sign', ['food', 'education'], ['bake sale', 'fundraiser', 'sale sign', 'school'], {
    kicker: 'Today', head: 'Bake Sale', sub: 'All proceeds go to the school library', date: 'Friday 3 October', time: '3:15 pm', place: 'School gates', items: ['Cupcakes', 'Cookies', 'Brownies', 'Lemonade'], labels: { hf: 'titan-one' } }),
  po('po4m-sign-plant', 'm4BigSign', 'forest', 'dmserif-dmsans', 'Plant sale sign', ['nature', 'ecommerce'], ['plant sale', 'seedlings', 'sale sign', 'garden'], {
    kicker: 'Community', head: 'Plant Sale', date: 'Sunday 4 May', time: '10 am – 1 pm', place: 'Allotments, Gate B', items: ['Tomatoes', 'Herbs', 'Succulents', 'Houseplants', 'Pots'], note: 'Bring your own bags' }),
  po('po4m-sign-book', 'm4BigSign', 'paper', 'alfa-worksans', 'Book sale sign', ['education', 'ecommerce'], ['book sale', 'library sale', 'sale sign'], {
    kicker: 'Library', head: 'Book Sale', sub: 'Fill a bag for $5', date: 'All week', time: 'Opening hours', place: 'Elm Street Library', items: ['Fiction', 'Kids', 'Cookbooks', 'History', 'DVDs'] }),
  // tear-off
  fl('fl4m-tear-rent', 'm4TearOff', 'ocean', 'poppins-dmsans', 'Room for rent tear-off flyer', ['real-estate'], ['for rent', 'room for rent', 'tear off flyer', 'apartment'], {
    head: 'For Rent', sub: 'Bright double room in a quiet shared house', price: '$650 / month', items: ['lucide:bed|Furnished room', 'lucide:wifi|Fast Wi-Fi included', 'lucide:bus|5 min to bus stop', 'lucide:sofa|Shared lounge', 'lucide:calendar|Available 1 May', 'lucide:ban|No smoking'], cta: 'Call or text', phone: '+1 555 0148', labels: { photo: 'rooms', tab: 'Room' } }),
  fl('fl4m-tear-sale', 'm4TearOff', 'crimson', 'oswald-sourcesans', 'Car for sale tear-off flyer', ['ecommerce'], ['for sale', 'car for sale', 'tear off flyer', 'used car'], {
    head: 'For Sale', sub: 'Reliable small hatchback, one careful owner', price: '$4,200', items: ['lucide:car|2016, manual', 'lucide:gauge|68,000 miles', 'lucide:fuel|Very economical', 'lucide:wrench|Full service history'], cta: 'Call', phone: '+1 555 0182', labels: { photo: 'none', tab: 'Car' } }),
  fl('fl4m-tear-tutor', 'm4TearOff', 'royal', 'jakarta-jakarta', 'Tutoring tear-off flyer', ['education'], ['tutor', 'lessons', 'tear off flyer', 'math tutor'], {
    head: 'Maths Tutor', sub: 'Friendly help for ages 11–16, at home or online', price: '$25 / hour', items: ['lucide:graduation-cap|Qualified teacher', 'lucide:calendar|Evenings & weekends', 'lucide:monitor|Online available', 'lucide:star|First lesson free'], cta: 'Call Ms Reed', phone: '+1 555 0127', labels: { photo: 'school', tab: 'Tutor' } }),
  fl5('fl4m-tear-petsit', 'm4TearOff', 'mint', 'fredoka-nunito', 'Pet sitter tear-off flyer', ['lifestyle'], ['pet sitter', 'dog walker', 'tear off flyer', 'local services'], {
    head: 'Dog Walker', sub: 'Local, reliable and dog-crazy', price: 'From $12', items: ['lucide:footprints|Daily walks', 'lucide:house|Home visits', 'lucide:heart|Lots of love'], cta: 'Text Jamie', phone: '+1 555 0136', labels: { photo: 'none', tab: 'Dogs', tabs: '6' } }),
  fl('fl4m-tear-bike', 'm4TearOff', 'sunshine', 'anton-roboto', 'Bike for sale tear-off flyer', ['ecommerce', 'fitness'], ['for sale', 'bike for sale', 'tear off flyer'], {
    head: 'Bike for Sale', sub: 'Adult road bike, medium frame, barely used', price: '$180', items: ['lucide:bike|21 gears', 'lucide:check|New tyres', 'lucide:shield|Lock included', 'lucide:map-pin|Collect from Oak Rd'], cta: 'Call', phone: '+1 555 0159', labels: { photo: 'sports', tab: 'Bike' } }),
  // lost & found
  po('po4m-lost-dog', 'm4Lost', 'crimson', 'anton-roboto', 'Lost dog poster', ['kids', 'lifestyle'], ['lost dog', 'lost pet', 'missing dog', 'lost and found'], {
    head: 'Lost Dog', sub: 'Please help us find Pepper', price: '$100', items: ['Breed|Small brown terrier mix', 'Last seen|Elm Park, Tuesday 6 pm', 'Collar|Red with a bell', 'Friendly|Yes, but may be scared'], cta: 'Please call any time', phone: '+1 555 0144', note: 'Please check sheds and garages. Do not chase.', labels: { photo: 'none' } }),
  po('po4m-lost-cat', 'm4Lost', 'midnight', 'oswald-sourcesans', 'Missing cat poster', ['kids', 'lifestyle'], ['missing cat', 'lost cat', 'lost pet', 'lost and found'], {
    head: 'Missing', sub: 'Grey tabby cat called Smudge', price: '$50', items: ['Age|4 years', 'Last seen|Birch Lane, Sunday', 'Markings|White paws, green eyes', 'Microchipped|Yes'], cta: 'Call or text', phone: '+1 555 0133', labels: { photo: 'none' } }),
  po('po4m-found-keys', 'm4Lost', 'forest', 'poppins-dmsans', 'Found keys notice', ['lifestyle'], ['found', 'lost and found', 'found keys', 'notice'], {
    head: 'Found', sub: 'Set of keys with a blue key ring', items: ['Where|Bench by the duck pond', 'When|Monday morning', 'Ask for|Sam at the café counter'], cta: 'Describe them to claim', phone: '+1 555 0121', labels: { photo: 'none' } }),
  po('po4m-lost-phone', 'm4Lost', 'slate', 'grotesk-plex', 'Lost phone poster', ['technology'], ['lost phone', 'lost and found', 'reward', 'missing'], {
    head: 'Lost Phone', sub: 'Black phone in a green case', price: 'Reward', items: ['Where|Bus 12 or Market Square', 'When|Friday afternoon', 'Lock screen|Photo of a beach'], cta: 'Please call', phone: '+1 555 0170', labels: { photo: 'none', reward: 'Thank-you' } }),
  po('po4m-found-dog', 'm4Lost', 'sunshine', 'anton-roboto', 'Found dog poster', ['kids', 'lifestyle'], ['found dog', 'found pet', 'lost and found'], {
    head: 'Found Dog', sub: 'Is this your dog?', items: ['Found|Corner of Pine & 3rd', 'Description|Black lab, blue collar', 'Safe with|The Gomez family'], cta: 'Call to identify', phone: '+1 555 0115', labels: { photo: 'none' } }),
  // programs
  inv('inv4m-prog-wedding', 'm4Program', 'ivory', 'cormorant-vibes', 'Wedding ceremony program', ['love', 'elegant'], ['wedding program', 'order of service', 'ceremony'], {
    kicker: 'The wedding of', head: 'Clara & Theo', date: '14 September 2026', place: 'Orchard House', items: ['2:00 pm|Guests arrive', '2:30 pm|Processional', '2:40 pm|Welcome|Officiant Rev. Lane', '2:50 pm|Readings|Ella Hart & Sam Price', '3:05 pm|Vows & rings', '3:20 pm|Recessional', '4:00 pm|Drinks in the garden'], sub: 'Thank you for sharing this day with us.' }),
  inv('inv4m-prog-memorial', 'm4Program', 'stone', 'cinzel-garamond', 'Memorial service program', ['memorial', 'elegant'], ['memorial program', 'funeral program', 'celebration of life', 'order of service'], {
    kicker: 'In loving memory', head: 'Margaret Ellis', date: '1941 – 2026', place: 'St Anne\'s Hall', items: ['11:00|Welcome', '11:10|Hymn|Abide With Me', '11:20|Tribute|Her grandchildren', '11:40|Reading|Psalm 23', '11:50|Reflection', '12:00|Closing music'], sub: 'Please join the family for tea afterwards.' }),
  fl('fl4m-prog-recital', 'm4Program', 'royal', 'playfair-lato', 'School recital program', ['music', 'education'], ['recital program', 'concert program', 'school concert'], {
    kicker: 'Spring recital', head: 'An Evening of Music', date: 'Thursday 22 May, 6 pm', place: 'School hall', items: ['6:00|Welcome|Head teacher', '6:10|Piano|Moonlight Prelude — Ava, Year 4', '6:20|Choir|Three songs of spring', '6:35|Violin duet|Leo & Mia', '6:50|Interval', '7:05|Brass band|Marching tunes', '7:25|Finale|Whole school'], sub: 'Please silence phones. Photos welcome at the end.' }),
  fl('fl4m-prog-graduation', 'm4Program', 'midnight', 'cinzel-garamond', 'Graduation ceremony program', ['education', 'celebration'], ['graduation program', 'ceremony', 'commencement'], {
    kicker: 'Class of 2026', head: 'Graduation Ceremony', date: 'Friday 27 June, 10 am', place: 'Main auditorium', items: ['10:00|Processional', '10:10|Welcome|Principal Dr. Chen', '10:20|Student address|Head girl Amara Okoye', '10:35|Awards', '10:55|Presentation of diplomas', '11:40|Closing & photos'], sub: 'Congratulations, graduates!' }),
  inv('inv4m-prog-party', 'm4Program', 'blush', 'cormorant-vibes', 'Birthday party running order', ['celebration'], ['party program', 'running order', 'birthday party', 'schedule'], {
    kicker: 'Ruby turns 60', head: 'Party Programme', date: 'Saturday 9 August', place: 'The Garden Room', items: ['6:00|Drinks & nibbles', '7:00|Dinner', '8:00|Speeches|Ruby\'s children', '8:20|Cake', '8:30|Dancing'], sub: 'Thank you for being here.' }),
  // logs
  nt('nt4m-log-cleaning', 'm4Log', 'sky', 'jakarta-jakarta', 'Cleaning log sheet', ['business', 'health'], ['cleaning log', 'cleaning record', 'restroom checklist', 'log sheet'], {
    head: 'Cleaning Log', sub: 'Please initial after each check.', labels: { cols: 'Date|Time|Area|Cleaned by|Checked', cw: '0.15,0.12,0.33,0.22,0.18', icon: 'lucide:sparkles' } }),
  nt('nt4m-log-mileage', 'm4Log', 'slate', 'grotesk-plex', 'Mileage log', ['business', 'finance'], ['mileage log', 'vehicle log', 'travel expenses', 'log sheet'], {
    head: 'Mileage Log', sub: 'For expense claims.', labels: { cols: 'Date|From|To|Purpose|Start|End|Miles', cw: '0.12,0.16,0.16,0.2,0.12,0.12,0.12', info: 'Name|Vehicle|Month', icon: 'lucide:car' } }),
  nt('nt4m-log-temp', 'm4Log', 'crimson', 'oswald-sourcesans', 'Fridge temperature log', ['food', 'business'], ['temperature log', 'fridge log', 'food safety', 'kitchen'], {
    head: 'Fridge Temperature Log', sub: 'Keep between 1 °C and 5 °C. Record twice daily.', labels: { cols: 'Date|AM °C|PM °C|Initials|Action taken', cw: '0.16,0.13,0.13,0.15,0.43', info: 'Unit|Month', icon: 'lucide:thermometer' } }),
  nt('nt4m-log-reading', 'm4Log', 'forest', 'dmserif-dmsans', 'Reading log', ['education', 'kids'], ['reading log', 'book log', 'reading record', 'school'], {
    head: 'Reading Log', sub: 'Write down every book you read this term.', labels: { cols: 'Date|Title|Author|Pages|Rating', cw: '0.14,0.34,0.24,0.12,0.16', info: 'Name|Class|Term', icon: 'lucide:book-open', rows: '20' } }),
  nt('nt4m-log-medicine', 'm4Log', 'mint', 'poppins-dmsans', 'Medication log', ['health'], ['medication log', 'medicine tracker', 'health record', 'log sheet'], {
    head: 'Medication Log', sub: 'Record each dose given.', labels: { cols: 'Date|Time|Medicine|Dose|Given by', cw: '0.14,0.12,0.34,0.16,0.24', info: 'Name|Doctor|Allergies', icon: 'lucide:pill' } }),
  // meals
  pl('pl4m-meals-week', 'm4Meals', 'paper', 'playfair-lato', 'Weekly meal planner', ['food', 'lifestyle'], ['meal planner', 'menu planner', 'grocery list', 'weekly planner'], {
    head: 'Meal planner' }),
  pl('pl4m-meals-mint', 'm4Meals', 'mint', 'poppins-dmsans', 'Healthy meal plan with grocery list', ['food', 'health'], ['meal plan', 'healthy eating', 'grocery list', 'meal prep'], {
    head: 'Eat well this week', labels: { meals: 'Breakfast|Lunch|Dinner|Snack' } }),
  pl('pl4m-meals-family', 'm4Meals', 'coral', 'fredoka-nunito', 'Family dinner planner', ['food', 'kids'], ['dinner planner', 'family meals', 'shopping list'], {
    head: 'What\'s for dinner?', labels: { meals: 'Dinner|Who cooks|Leftovers?', list: 'Shopping list' }, items: ['Milk', 'Eggs', 'Bread', 'Rice', 'Apples'] }),
  pl('pl4m-meals-prep', 'm4Meals', 'slate', 'grotesk-plex', 'Meal prep planner', ['food', 'fitness'], ['meal prep', 'macro planner', 'grocery list'], {
    head: 'Meal prep', labels: { meals: 'Meal 1|Meal 2|Meal 3', list: 'Prep list' } }),
  pl('pl4m-meals-lavender', 'm4Meals', 'lavender', 'cormorant-vibes', 'Pretty meal planner', ['food', 'elegant'], ['meal planner', 'menu', 'weekly'], {
    head: 'Weekly menu' }),
  // contacts
  nt('nt4m-contacts-home', 'm4Contacts', 'crimson', 'poppins-dmsans', 'Emergency contacts list', ['health', 'kids'], ['emergency contacts', 'babysitter info', 'fridge list', 'important numbers'], {
    kicker: 'Keep on the fridge', head: 'Emergency Contacts', items: ['lucide:siren|Emergency services', 'lucide:stethoscope|Family doctor', 'lucide:hospital|Hospital', 'lucide:user|Parent 1', 'lucide:user|Parent 2', 'lucide:house|Neighbour', 'lucide:key|Spare key holder', 'lucide:dog|Vet'] }),
  nt('nt4m-contacts-sitter', 'm4Contacts', 'sky', 'fredoka-nunito', 'Babysitter information sheet', ['kids'], ['babysitter info', 'emergency contacts', 'childcare'], {
    kicker: 'For our babysitter', head: 'Important Info', labels: { info: 'Address|Wi-Fi password|Bedtime', icon: 'lucide:baby' }, items: ['lucide:user|Mum', 'lucide:user|Dad', 'lucide:stethoscope|Doctor', 'lucide:siren|Emergency', 'lucide:house|Grandparents', 'lucide:heart-pulse|Allergies & meds'] }),
  nt('nt4m-contacts-office', 'm4Contacts', 'slate', 'grotesk-plex', 'Office emergency contacts', ['business', 'health'], ['emergency contacts', 'office', 'first aid', 'fire warden'], {
    kicker: 'Workplace', head: 'Who To Call', labels: { info: 'Assembly point|First aid kit location', fields: 'Name|Ext / phone', icon: 'lucide:shield' }, items: ['lucide:siren|Emergency services', 'lucide:heart-pulse|First aider', 'lucide:flame|Fire warden', 'lucide:wrench|Facilities', 'lucide:shield|Security', 'lucide:user|Manager'] }),
  nt('nt4m-contacts-pet', 'm4Contacts', 'terracotta', 'dmserif-dmsans', 'Pet sitter info sheet', ['lifestyle'], ['pet sitter info', 'pet care', 'emergency contacts'], {
    kicker: 'For our pet sitter', head: 'Pet Care Info', labels: { info: 'Pet name|Food & amount|Walk times', icon: 'lucide:paw-print' }, items: ['lucide:user|Owner', 'lucide:dog|Vet', 'lucide:hospital|24 h animal hospital', 'lucide:house|Neighbour'] }),
  nt('nt4m-contacts-senior', 'm4Contacts', 'forest', 'playfair-lato', 'Large-print phone list', ['health'], ['phone list', 'large print', 'elderly', 'important numbers'], {
    kicker: 'Important numbers', head: 'My Phone List', labels: { fields: 'Name|Phone' }, items: ['lucide:user|Family', 'lucide:stethoscope|Doctor', 'lucide:pill|Pharmacy', 'lucide:car|Taxi'] }),
  // habit
  pl('pl4m-habit-month', 'm4Habit', 'paper', 'dmserif-dmsans', 'Monthly habit tracker', ['lifestyle', 'motivation'], ['habit tracker', 'monthly tracker', 'goals', 'self improvement'], {
    head: 'Habit tracker', items: ['Drink water', 'Read 10 pages', 'Walk 30 min', 'No phone in bed', 'Stretch', 'Journal'] }),
  pl('pl4m-habit-fit', 'm4Habit', 'lime', 'anton-roboto', 'Fitness habit tracker', ['fitness', 'motivation'], ['habit tracker', 'workout tracker', 'fitness goals'], {
    head: 'Fitness tracker', items: ['Workout', '10k steps', 'Protein', '8 h sleep', 'Stretch', 'No sugar'] }),
  pl('pl4m-habit-blank', 'm4Habit', 'lavender', 'cormorant-vibes', 'Blank habit tracker', ['lifestyle', 'minimal'], ['habit tracker', 'blank tracker', 'bullet journal'], {
    head: 'Habits', sub: 'Write your habits, colour a circle each day you do them.' }),
  pl('pl4m-habit-kids', 'm4Habit', 'sky', 'fredoka-nunito', 'Kids good habits tracker', ['kids'], ['habit tracker', 'kids', 'routine'], {
    head: 'My good habits', items: ['Brush teeth AM', 'Brush teeth PM', 'Read', 'Tidy up', 'Be kind'] }),
  pl('pl4m-habit-study', 'm4Habit', 'slate', 'grotesk-plex', 'Study habit tracker', ['education'], ['habit tracker', 'study tracker', 'exam prep'], {
    head: 'Study tracker', items: ['Maths', 'Science', 'English', 'Languages', 'Revision cards', 'Past papers', 'Sleep by 11'] }),
  // budget
  pl('pl4m-budget-month', 'm4Budget', 'forest', 'jakarta-jakarta', 'Monthly budget planner', ['finance'], ['budget planner', 'monthly budget', 'expense tracker', 'money'], {
    head: 'Monthly budget', items: ['Rent / mortgage', 'Utilities', 'Groceries', 'Transport', 'Phone & internet', 'Insurance', 'Eating out', 'Subscriptions', 'Clothing', 'Gifts', 'Savings', 'Other'] }),
  pl('pl4m-budget-student', 'm4Budget', 'sky', 'poppins-dmsans', 'Student budget sheet', ['finance', 'education'], ['student budget', 'budget planner', 'money tracker'], {
    head: 'Student budget', labels: { cards: 'Loan / income|Savings goal|Weekly limit' }, items: ['Rent', 'Food', 'Books', 'Travel', 'Phone', 'Going out', 'Other'] }),
  pl('pl4m-budget-wedding', 'm4Budget', 'blush', 'cormorant-vibes', 'Wedding budget planner', ['love', 'finance'], ['wedding budget', 'budget planner', 'wedding planning'], {
    head: 'Wedding budget', labels: { cards: 'Total budget|Spent so far|Remaining', goal: 'Payments made' }, items: ['Venue', 'Catering', 'Dress & suit', 'Photography', 'Flowers', 'Music', 'Rings', 'Invitations', 'Cake', 'Transport'] }),
  pl('pl4m-budget-trip', 'm4Budget', 'ocean', 'jakarta-jakarta', 'Trip budget planner', ['travel', 'finance'], ['travel budget', 'trip planner', 'vacation budget'], {
    head: 'Trip budget', labels: { cards: 'Trip budget|Saved|Per day' }, items: ['Flights', 'Hotel', 'Food', 'Activities', 'Local transport', 'Souvenirs', 'Insurance'] }),
  pl('pl4m-budget-family', 'm4Budget', 'terracotta', 'dmserif-dmsans', 'Household budget planner', ['finance', 'kids'], ['household budget', 'family budget', 'bills'], {
    head: 'Household budget', items: ['Mortgage', 'Council tax', 'Energy', 'Water', 'Groceries', 'School costs', 'Childcare', 'Car', 'Kids activities', 'Savings'] }),
  // rules
  nt('nt4m-rules-house', 'm4Rules', 'paper', 'playfair-lato', 'House rules sign', ['lifestyle'], ['house rules', 'family rules', 'printable sign', 'wall art'], {
    kicker: 'In this house', head: 'House Rules', items: ['lucide:heart|Be kind to each other', 'lucide:footprints|Shoes off at the door', 'lucide:utensils|Eat dinner together', 'lucide:sparkles|Tidy up after yourself', 'lucide:heart-handshake|Say please and thank you', 'lucide:moon|Screens off by 9 pm'], sub: 'Love you all!' }),
  nt('nt4m-rules-guest', 'm4Rules', 'ocean', 'jakarta-jakarta', 'Guest house rules', ['travel', 'real-estate'], ['guest rules', 'holiday rental', 'airbnb style rules', 'welcome sign'], {
    kicker: 'Welcome, guests', head: 'Staying With Us', items: ['lucide:clock|Check-out by 11 am', 'lucide:volume-x|Quiet hours 10 pm – 8 am', 'lucide:cigarette-off|No smoking indoors', 'lucide:recycle|Recycling under the sink', 'lucide:key|Leave keys on the hook', 'lucide:wifi|Wi-Fi code on the fridge'], sub: 'Enjoy your stay!', note: 'Questions? Text +1 555 0108' }),
  nt('nt4m-rules-class', 'm4Rules', 'sunshine', 'fredoka-nunito', 'Classroom rules poster', ['education', 'kids'], ['classroom rules', 'school', 'teacher printable'], {
    kicker: 'Our classroom', head: 'Class Rules', items: ['lucide:hand|Raise your hand to speak', 'lucide:ear|Listen when others talk', 'lucide:heart|Be kind and include everyone', 'lucide:sparkles|Keep our room tidy', 'lucide:star|Always try your best'], sub: 'We are a team!' }),
  nt('nt4m-rules-pool', 'm4Rules', 'sky', 'oswald-sourcesans', 'Pool rules sign', ['fitness', 'health'], ['pool rules', 'safety sign', 'swimming'], {
    kicker: 'Safety first', head: 'Pool Rules', items: ['lucide:footprints|No running', 'lucide:shower-head|Shower before swimming', 'lucide:ban|No diving in the shallow end', 'lucide:baby|Children must be supervised', 'lucide:utensils|No food in the water'], sub: 'Have fun & stay safe' }),
  nt('nt4m-rules-kitchen', 'm4Rules', 'mint', 'poppins-dmsans', 'Shared kitchen rules', ['business', 'food'], ['kitchen rules', 'office kitchen', 'shared kitchen', 'notice'], {
    kicker: 'Shared kitchen', head: 'Kitchen Etiquette', items: ['lucide:utensils|Wash your dishes right away', 'lucide:tag|Label your food', 'lucide:trash|Empty the fridge on Fridays', 'lucide:recycle|Recycle properly', 'lucide:sparkles|Wipe the counter after use'], sub: 'Thank you!' }),
];
