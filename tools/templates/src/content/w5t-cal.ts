/** W5-T content: 2027 calendars (wall, desk, year, single month, quarterly, column planner) and undated monthly planners. */
import type { Entry } from '../catalog.ts';
import { mk, F_CAL } from './w5t-tags.ts';

const cal = mk('calendar', F_CAL, 'calendar-a4');
const calP = mk('calendar', F_CAL, 'a4');
const Y27 = ['2027 calendar', '2027', 'year 2027'];
const UND = ['undated calendar', 'blank calendar', 'perpetual', 'reusable', 'any year', 'monthly planner'];

const MONTH_TOPIC: [string, string, string, string, string[]][] = [
  // month, palette, font pair, photo theme / topic, extra tags
  ['January', 'sky', 'jakarta-jakarta', 'mountain', ['new year', 'winter', 'goals', 'fresh start']],
  ['February', 'blush', 'playfair-lato', 'flowers', ['valentine', 'love', 'winter', 'romantic']],
  ['March', 'mint', 'poppins-dmsans', 'plants', ['spring', 'gardening', 'fresh', 'green']],
  ['April', 'lavender', 'fredoka-nunito', 'flowers', ['spring', 'easter', 'blossom', 'pastel']],
  ['May', 'coral', 'dmserif-dmsans', 'food', ['spring', 'picnic', 'mother', 'outdoor']],
  ['June', 'sunshine', 'montserrat-opensans', 'beach', ['summer', 'holiday', 'beach', 'sunny']],
  ['July', 'ocean', 'anton-roboto', 'beach', ['summer', 'vacation', 'travel', 'ocean']],
  ['August', 'terracotta', 'oswald-sourcesans', 'travel', ['summer', 'road trip', 'adventure', 'late summer']],
  ['September', 'paper', 'playfair-lato', 'school', ['autumn', 'back to school', 'fall', 'study']],
  ['October', 'crimson', 'alfa-worksans', 'nature', ['autumn', 'fall', 'harvest', 'cosy']],
  ['November', 'stone', 'cinzel-garamond', 'coffee', ['autumn', 'thanksgiving', 'cosy', 'warm']],
  ['December', 'emerald', 'cormorant-vibes', 'festival', ['winter', 'holidays', 'festive', 'christmas']],
];
const GOALS: string[][] = [
  ['Set three goals for the year', 'Start a reading list', 'Plan a winter walk', 'Declutter one room'],
  ['Write a letter to a friend', 'Try a new recipe', 'Book a date night', 'Review the budget'],
  ['Plant seeds indoors', 'Spring clean the desk', 'Walk 8,000 steps a day', 'Call grandma'],
  ['Visit a local market', 'Learn one new skill', 'Fix the bike', 'Plan the summer trip'],
  ['Picnic in the park', 'Run a 5K', 'Repot the plants', 'Read two books'],
  ['Swim every weekend', 'Camp under the stars', 'Back up photos', 'Visit the coast'],
  ['Take a real holiday', 'Try paddleboarding', 'Host a barbecue', 'Drink more water'],
  ['Road trip with friends', 'Watch a sunrise', 'Clear the inbox', 'Prep for autumn'],
  ['New school routine', 'Join a club', 'Organise the bookshelf', 'Bake bread'],
  ['Pick apples', 'Plan cosy nights in', 'Volunteer one day', 'Update the CV'],
  ['Write a gratitude list', 'Knit a scarf', 'Plan holiday gifts', 'Call old friends'],
  ['Wrap gifts early', 'Watch the lights', 'Reflect on the year', 'Rest and recharge'],
];
const QUOTES = ['Small steps every day.', 'Be kind to yourself.', 'Grow at your own pace.', 'Make room for joy.', 'Slow down and look around.', 'Let the sun in.', 'Rest is productive too.', 'Say yes to adventure.', 'Learn something new.', 'Gather the good moments.', 'Gratitude makes it enough.', 'End the year with light.'];

const months: Entry[] = MONTH_TOPIC.map(([mName, pal, fp, , extra], i) =>
  cal(`cl5t-month-${mName.toLowerCase()}`, 't5CalMonth', pal, fp, `${mName} 2027 Monthly Calendar Planner`, ['lifestyle'], [...Y27, `${mName.toLowerCase()} 2027`, `${mName.toLowerCase()} calendar`, 'monthly calendar', 'month planner', 'goals', 'notes', ...extra], {
    kicker: `${mName} 2027`, head: `${mName} 2027`, items: GOALS[i], quote: QUOTES[i],
    labels: { month: String(i + 1), start: i % 3 === 1 ? '1' : '0', hstyle: i % 2 ? 'band' : 'stack', cells: i % 4 === 3 ? 'lines' : 'boxes', ...(i % 3 === 2 ? { goals: 'This month' } : {}) },
    brand: 'ShobFree Planners', web: 'planners.example',
  }));

export const W5T_CAL: Entry[] = [
  ...months,
  // ---------- wall 13 pages ----------
  calP('cl5t-wall-nature', 't5CalWall13', 'forest', 'dmserif-dmsans', '2027 Nature Photo Wall Calendar', ['nature'], [...Y27, 'photo calendar', 'wall calendar', 'landscape photos', '13 pages', 'monthly', 'nature'], {
    head: 'Wild places', sub: 'Twelve months of calm landscapes', items: ['Frosty peaks', 'Quiet lake', 'First green', 'Wild blooms', 'Long trails', 'Golden coast', 'High summer', 'Open roads', 'Misty mornings', 'Autumn woods', 'Still waters', 'Winter light'],
    labels: { photos: 'mountain,nature,plants,flowers,mountain,beach,beach,travel,nature,nature,mountain,mountain' }, brand: 'Northgate Prints', web: 'northgateprints.example',
  }),
  calP('cl5t-wall-kitchen', 't5CalWall13', 'coral', 'playfair-lato', '2027 Kitchen and Food Wall Calendar', ['food'], [...Y27, 'kitchen calendar', 'food photos', 'family calendar', '13 pages', 'recipes', 'monthly'], {
    head: 'The seasonal kitchen', sub: 'Cook with what is fresh each month', items: ['Warm soups', 'Citrus bakes', 'Spring greens', 'Easter breads', 'Market salads', 'Berry season', 'Grill nights', 'Tomato glut', 'Harvest pies', 'Squash and spice', 'Slow roasts', 'Festive cookies'],
    labels: { photos: 'food,bakery,produce,bakery,produce,food,food,produce,bakery,food,food,bakery', shape: 'round' }, brand: 'Copper Kettle Kitchen', web: 'copperkettle.example',
  }),
  calP('cl5t-wall-travel', 't5CalWall13', 'ocean', 'montserrat-opensans', '2027 Travel Photo Wall Calendar', ['travel'], [...Y27, 'travel calendar', 'wanderlust', 'photo calendar', '13 pages', 'adventure', 'monthly'], {
    head: 'Wander 2027', sub: 'A year of places to dream about', items: ['City lights', 'Mountain cabin', 'Old town walks', 'Island hopping', 'Coastal drive', 'Beach days', 'Sail away', 'Hidden coves', 'Rooftop views', 'Forest trails', 'Cafe corners', 'Winter cities'],
    labels: { photos: 'city,mountain,city,beach,travel,beach,beach,beach,city,nature,coffee,city', start: '1' }, brand: 'Open Road Journal', web: 'openroad.example',
  }),
  calP('cl5t-wall-botanical', 't5CalWall13', 'blush', 'cormorant-vibes', '2027 Botanical Flower Wall Calendar', ['nature', 'elegant'], [...Y27, 'flower calendar', 'botanical', 'floral', '13 pages', 'garden', 'monthly'], {
    head: 'A year in bloom', sub: 'Flowers and plants for every month', items: ['Snowdrops', 'Camellias', 'Daffodils', 'Tulips', 'Peonies', 'Roses', 'Sunflowers', 'Lavender', 'Dahlias', 'Asters', 'Ferns', 'Winter greens'],
    labels: { photos: 'flowers,flowers,flowers,flowers,flowers,flowers,flowers,plants,flowers,flowers,plants,plants', shape: 'arch' }, brand: 'Leaf & Loam', web: 'leafandloam.example',
  }),
  calP('cl5t-wall-coffee', 't5CalWall13', 'terracotta', 'grotesk-plex', '2027 Coffee Lover Wall Calendar', ['food', 'lifestyle'], [...Y27, 'coffee calendar', 'cafe', 'gift calendar', '13 pages', 'coffee lover', 'monthly'], {
    head: 'Coffee every day', sub: 'Twelve cups, twelve months', items: ['Flat white', 'Mocha', 'Pour-over', 'Cold brew', 'Cortado', 'Iced latte', 'Affogato', 'Espresso tonic', 'Chai latte', 'Spiced latte', 'Cappuccino', 'Hot chocolate'],
    labels: { photos: 'coffee', start: '1' }, brand: 'Copper Kettle Coffee', web: 'copperkettle.example',
  }),
  calP('cl5t-wall-city', 't5CalWall13', 'mono', 'bebas-inter', '2027 Urban City Wall Calendar', ['travel', 'minimal'], [...Y27, 'city calendar', 'architecture', 'black and white', '13 pages', 'urban', 'monthly'], {
    head: 'City 2027', sub: 'Streets, towers and quiet corners', items: ['Morning commute', 'Night lights', 'Old facades', 'Glass towers', 'Rooftops', 'Corner cafes', 'Bridges', 'Market day', 'Rainy streets', 'Library steps', 'Late trains', 'Snowy squares'],
    labels: { photos: 'city' }, brand: 'Northgate Prints', web: 'northgateprints.example',
  }),
  // ---------- desk ----------
  cal('cl5t-desk-business', 't5CalDesk', 'slate', 'jakarta-jakarta', '2027 Business Desk Calendar with Notes', ['business'], [...Y27, 'desk calendar', 'office calendar', 'monthly planner', 'notes', '13 pages', 'corporate'], {
    kicker: 'Desk calendar', head: 'Plan the year with intention', sub: 'Monthly pages with notes and a look ahead.', labels: { photos: 'workspace', start: '1' }, brand: 'Lakeview Office Co.', web: 'lakeviewoffice.example',
  }),
  cal('cl5t-desk-family', 't5CalDesk', 'sunshine', 'fredoka-nunito', '2027 Family Desk Calendar', ['lifestyle', 'kids'], [...Y27, 'family calendar', 'desk calendar', 'kids activities', 'school', '13 pages', 'colourful'], {
    kicker: 'Family planner', head: 'Our busy, happy year', sub: 'Clubs, birthdays, trips and lazy Sundays.', labels: { photos: 'beach' }, brand: 'Home Base Planners', web: 'homebase.example',
  }),
  cal('cl5t-desk-minimal', 't5CalDesk', 'stone', 'grotesk-plex', '2027 Minimal Desk Calendar', ['minimal', 'business'], [...Y27, 'minimal calendar', 'desk calendar', 'clean', 'neutral', '13 pages', 'monthly'], {
    kicker: 'Monthly', head: 'Less, but better', sub: 'A calm calendar for focused work.', labels: { photos: 'interior', start: '1' }, brand: 'Studio Fernhill', web: 'fernhill.example',
  }),
  cal('cl5t-desk-garden', 't5CalDesk', 'mint', 'dmserif-dmsans', '2027 Garden Desk Calendar', ['nature'], [...Y27, 'garden calendar', 'gardening', 'desk calendar', 'plants', '13 pages', 'green'], {
    kicker: 'Grow with the seasons', head: 'The garden year', sub: 'Sow, tend and harvest month by month.', labels: { photos: 'plants' }, brand: 'Hilltop Allotment Society', web: 'hilltopgrow.example',
  }),
  cal('cl5t-desk-midnight', 't5CalDesk', 'midnight', 'montserrat-opensans', '2027 Dark Mode Desk Calendar', ['technology'], [...Y27, 'dark calendar', 'desk calendar', 'tech', 'modern', '13 pages', 'navy'], {
    kicker: 'Desk calendar', head: 'Ship it in 2027', sub: 'Sprints, launches and well-earned breaks.', labels: { photos: 'tech', start: '1' }, brand: 'Orbit Notes', web: 'orbitnotes.example',
  }),
  cal('cl5t-desk-ivory', 't5CalDesk', 'ivory', 'cinzel-garamond', '2027 Classic Ivory Desk Calendar', ['elegant', 'business'], [...Y27, 'classic calendar', 'elegant', 'desk calendar', 'gift', '13 pages', 'gold'], {
    kicker: 'Anno 2027', head: 'A year well kept', sub: 'Timeless pages for the considered planner.', labels: { photos: 'books' }, brand: 'Ashford & Lyle', web: 'ashfordlyle.example',
  }),
  // ---------- year tiles ----------
  cal('cl5t-tiles-coral', 't5CalYearTiles', 'coral', 'poppins-dmsans', '2027 Year at a Glance Calendar Coral', ['lifestyle'], [...Y27, 'year at a glance', 'one page calendar', 'yearly calendar', 'printable', 'wall planner', 'colourful'], {
    head: 'Year at a glance', sub: 'Twelve months on one page: pin it up, plan it out.', brand: 'ShobFree Planners', web: 'planners.example',
  }),
  cal('cl5t-tiles-navy', 't5CalYearTiles', 'royal', 'montserrat-opensans', '2027 Yearly Calendar Navy and Gold', ['business'], [...Y27, 'yearly calendar', 'office wall planner', 'year at a glance', 'printable', 'navy', 'corporate'], {
    head: 'Twenty twenty-seven', sub: 'Monday start · one-page yearly overview', labels: { start: '1' }, brand: 'Harbor & Pine Accounting', web: 'harborpine.example',
  }),
  cal('cl5t-tiles-mint', 't5CalYearTiles', 'mint', 'fredoka-nunito', '2027 School Year at a Glance Calendar', ['education', 'kids'], [...Y27, 'school calendar', 'classroom calendar', 'year at a glance', 'teacher', 'printable', 'kids'], {
    head: 'Our class calendar', sub: 'Mark trips, birthdays and holidays together.', brand: 'Brookside Primary', web: 'brookside.example',
  }),
  cal('cl5t-tiles-mono', 't5CalYearTiles', 'mono', 'grotesk-plex', '2027 Minimal Black and White Year Calendar', ['minimal'], [...Y27, 'minimal calendar', 'black and white', 'printer friendly', 'one page', 'year at a glance', 'clean'], {
    head: 'Calendar', sub: 'Printer-friendly one-page year.', labels: { mono: '1', start: '1' }, brand: 'Studio Fernhill', web: 'fernhill.example',
  }),
  cal('cl5t-tiles-dusk', 't5CalYearTiles', 'dusk', 'jakarta-jakarta', '2027 Purple Sunset Year Calendar', ['lifestyle', 'bold'], [...Y27, 'year calendar', 'purple', 'orange', 'one page', 'year at a glance', 'modern'], {
    head: 'Make it a good one', sub: 'One page, twelve months, endless plans.', brand: 'Brightside Media', web: 'brightside.example',
  }),
  cal('cl5t-tiles-terracotta', 't5CalYearTiles', 'terracotta', 'dmserif-dmsans', '2027 Earthy Terracotta Year Calendar', ['lifestyle'], [...Y27, 'boho calendar', 'earthy', 'terracotta', 'year at a glance', 'one page', 'warm'], {
    head: 'A slow, steady year', sub: 'Warm tones for a calm wall.', brand: 'Clay & Co. Studio', web: 'clayco.example',
  }),
  // ---------- year poster ----------
  calP('cl5t-poster-hills', 't5CalYearPoster', 'sky', 'poppins-dmsans', '2027 Rolling Hills Year Poster Calendar', ['nature'], [...Y27, 'poster calendar', 'year planner', 'illustrated', 'portrait', 'wall calendar', 'landscape art'], {
    head: 'One year, twelve adventures', brand: 'Northgate Prints', web: 'northgateprints.example',
  }),
  calP('cl5t-poster-sunset', 't5CalYearPoster', 'dusk', 'montserrat-opensans', '2027 Sunset Hills Year Poster Calendar', ['nature', 'bold'], [...Y27, 'poster calendar', 'sunset', 'illustrated', 'year at a glance', 'portrait', 'purple'], {
    head: 'Chase the light', labels: { start: '1' }, brand: 'Northgate Prints', web: 'northgateprints.example',
  }),
  calP('cl5t-poster-meadow', 't5CalYearPoster', 'mint', 'fredoka-nunito', '2027 Green Meadow Kids Year Calendar', ['kids', 'nature'], [...Y27, 'kids calendar', 'nursery', 'illustrated', 'year planner', 'portrait', 'green'], {
    head: 'My big year', brand: 'Little Shells Kindergarten', web: 'littleshells.example',
  }),
  calP('cl5t-poster-desert', 't5CalYearPoster', 'terracotta', 'dmserif-dmsans', '2027 Desert Dunes Year Poster Calendar', ['travel', 'nature'], [...Y27, 'boho calendar', 'desert', 'illustrated', 'poster', 'portrait', 'earthy'], {
    head: 'Slow days, warm light', brand: 'Clay & Co. Studio', web: 'clayco.example',
  }),
  calP('cl5t-poster-forest', 't5CalYearPoster', 'forest', 'cinzel-garamond', '2027 Forest Night Year Poster Calendar', ['nature', 'elegant'], [...Y27, 'forest', 'dark green', 'gold', 'poster calendar', 'portrait', 'illustrated'], {
    head: 'Deep roots, tall dreams', labels: { start: '1' }, brand: 'Hilltop Allotment Society', web: 'hilltopgrow.example',
  }),
  calP('cl5t-poster-coast', 't5CalYearPoster', 'ocean', 'jakarta-jakarta', '2027 Coastal Waves Year Poster Calendar', ['travel', 'nature'], [...Y27, 'coastal', 'beach house', 'poster calendar', 'portrait', 'teal', 'illustrated'], {
    head: 'Salt air all year', brand: 'Gull Point Beach House', web: 'gullpoint.example',
  }),
  // ---------- undated ----------
  calP('cl5t-undated-classic', 't5CalUndated', 'paper', 'playfair-lato', 'Undated Monthly Planner Classic', ['lifestyle'], [...UND, 'printable planner', 'month at a glance', 'to do list', 'notes', 'classic'], {
    kicker: 'Monthly planner', head: 'This month', brand: 'ShobFree Planners', web: 'planners.example',
  }),
  calP('cl5t-undated-boxes', 't5CalUndated', 'lavender', 'fredoka-nunito', 'Undated Monthly Calendar Pastel Boxes', ['lifestyle'], [...UND, 'pastel', 'student planner', 'month view', 'fill in dates', 'cute'], {
    kicker: 'Plan it out', head: 'My month', labels: { cells: 'boxes', start: '1', b1: 'Don\'t forget', b2: 'Doodles & notes' }, brand: 'ShobFree Planners', web: 'planners.example',
  }),
  calP('cl5t-undated-work', 't5CalUndated', 'slate', 'grotesk-plex', 'Undated Work Month Planner', ['business'], [...UND, 'work planner', 'office', 'deadlines', 'project planning', 'minimal'], {
    kicker: 'Work month', head: 'Deadlines', labels: { start: '1', b1: 'Key deliverables', b2: 'Meeting notes' }, brand: 'Lakeview Office Co.', web: 'lakeviewoffice.example',
  }),
  calP('cl5t-undated-fitness', 't5CalUndated', 'lime', 'bebas-inter', 'Undated Monthly Workout Calendar', ['fitness'], [...UND, 'workout calendar', 'training log', 'gym planner', 'fitness tracker', 'dark'], {
    kicker: 'Training month', head: 'Workout plan', labels: { cells: 'boxes', start: '1', b1: 'Goals', b2: 'Personal bests' }, brand: 'Ironside Gym', web: 'ironside.example',
  }),
  calP('cl5t-undated-family', 't5CalUndated', 'candy', 'poppins-dmsans', 'Undated Family Monthly Calendar', ['lifestyle', 'kids'], [...UND, 'family calendar', 'fridge calendar', 'kids', 'chores', 'colourful'], {
    kicker: 'Family calendar', head: 'Family month', labels: { b1: 'Family to-dos', b2: 'Meals & notes' }, brand: 'Home Base Planners', web: 'homebase.example',
  }),
  calP('cl5t-undated-sage', 't5CalUndated', 'forest', 'dmserif-dmsans', 'Undated Monthly Planner Dark Green', ['lifestyle', 'elegant'], [...UND, 'dark green', 'elegant planner', 'monthly overview', 'habit', 'reusable'], {
    kicker: 'Monthly overview', head: 'Focus', labels: { cells: 'boxes', b1: 'Priorities', b2: 'Reflections' }, brand: 'Steady Steps Coaching', web: 'steadysteps.example',
  }),
  // ---------- quarterly ----------
  cal('cl5t-quarter-business', 't5CalQuarter', 'sky', 'jakarta-jakarta', '2027 Quarterly Business Calendar', ['business'], [...Y27, 'quarterly calendar', 'q1 q2 q3 q4', 'business planning', 'okr', '4 pages', 'office'], {
    head: 'Quarterly planning calendar', labels: { start: '1', notes: 'Quarter focus' }, brand: 'Harbor & Pine Accounting', web: 'harborpine.example',
  }),
  cal('cl5t-quarter-school', 't5CalQuarter', 'sunshine', 'fredoka-nunito', '2027 Quarterly School Calendar', ['education'], [...Y27, 'school term calendar', 'quarterly', 'teacher planner', 'classroom', '4 pages', 'bright'], {
    head: 'Term planner for busy classrooms', labels: { notes: 'Big events' }, brand: 'Brookside Primary', web: 'brookside.example',
  }),
  cal('cl5t-quarter-content', 't5CalQuarter', 'candy', 'poppins-dmsans', '2027 Quarterly Content Calendar', ['marketing'], [...Y27, 'content calendar', 'social media planner', 'marketing calendar', 'quarterly', '4 pages', 'pink'], {
    head: 'Social content calendar', labels: { start: '1', notes: 'Campaigns' }, brand: 'Brightside Media', web: 'brightside.example',
  }),
  cal('cl5t-quarter-earthy', 't5CalQuarter', 'terracotta', 'dmserif-dmsans', '2027 Quarterly Seasonal Calendar', ['lifestyle'], [...Y27, 'seasonal calendar', 'quarterly', 'home planner', 'earthy', '4 pages', 'printable'], {
    head: 'Season by season', labels: { notes: 'Season plans' }, brand: 'Clay & Co. Studio', web: 'clayco.example',
  }),
  // ---------- columns ----------
  calP('cl5t-columns-teal', 't5CalColumns', 'ocean', 'grotesk-plex', '2027 Month Column Year Planner', ['business'], [...Y27, 'year planner', 'vertical year planner', 'column calendar', 'holiday planner', 'leave planner', 'printable'], {
    head: 'Year planner', sub: 'Every day of 2027 in twelve columns.', brand: 'Lakeview Office Co.', web: 'lakeviewoffice.example',
  }),
  calP('cl5t-columns-rose', 't5CalColumns', 'blush', 'playfair-lato', '2027 Vertical Year Planner Rose', ['lifestyle'], [...Y27, 'year planner', 'vertical calendar', 'birthday tracker', 'column calendar', 'pink', 'printable'], {
    head: 'Birthdays & big days', sub: 'Note every celebration of the year.', brand: 'ShobFree Planners', web: 'planners.example',
  }),
  calP('cl5t-columns-mono', 't5CalColumns', 'mono', 'oswald-sourcesans', '2027 Black and White Year Planner Columns', ['minimal', 'business'], [...Y27, 'year planner', 'black and white', 'printer friendly', 'column calendar', 'minimal', 'office'], {
    head: 'Annual planner', sub: 'Shade holidays, trips and deadlines.', brand: 'Studio Fernhill', web: 'fernhill.example',
  }),
  calP('cl5t-columns-forest', 't5CalColumns', 'emerald', 'cinzel-garamond', '2027 Emerald Year Planner Columns', ['elegant'], [...Y27, 'year planner', 'emerald', 'gold', 'column calendar', 'elegant', 'printable'], {
    head: 'The year ahead', sub: 'A full year, day by day.', brand: 'Ashford & Lyle', web: 'ashfordlyle.example',
  }),
];
