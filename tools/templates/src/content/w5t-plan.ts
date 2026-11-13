/** W5-T content: printable A4 planners. Fictional brands; sample entries only where they help the design read. */
import type { Entry } from '../catalog.ts';
import { mk, F_PLAN } from './w5t-tags.ts';

const pl = mk('planner', F_PLAN, 'a4');

export const W5T_PLAN: Entry[] = [
  // ---------- time blocking ----------
  pl('pl5t-block-sage', 't5PlTimeBlock', 'mint', 'dmserif-dmsans', 'Time Blocking Daily Planner Sage', ['lifestyle', 'business'], ['daily planner', 'time blocking', 'hourly schedule', 'productivity', 'to do list', 'water tracker'], {
    kicker: 'Daily planner', head: 'Time-blocked day', labels: { fields: 'Date|Day' }, brand: 'ShobFree Planners', web: 'planners.example',
  }),
  pl('pl5t-block-work', 't5PlTimeBlock', 'slate', 'grotesk-plex', 'Work Day Time Block Planner', ['business'], ['work planner', 'time blocking', 'deep work', 'schedule', 'office', 'productivity'], {
    kicker: 'Deep work', head: 'Today\'s blocks', items: ['9|11|Deep work: project proposal', '11|12|Team stand-up & emails', '13|15|Client calls', '16|17|Plan tomorrow'],
    labels: { fields: 'Date|Focus', from: '7', to: '19', h24: '1', b4: 'Wins today' }, brand: 'Northgate Labs', web: 'northgatelabs.example',
  }),
  pl('pl5t-block-student', 't5PlTimeBlock', 'lavender', 'fredoka-nunito', 'Student Daily Schedule Planner', ['education'], ['student planner', 'homework planner', 'daily schedule', 'study', 'school', 'time table'], {
    kicker: 'Student day', head: 'My school day', items: ['8|15|School', '16|17|Homework', '18|19|Football practice', '20|21|Reading'],
    labels: { fields: 'Date|Mood', b1: 'Must do today', b4: 'Something fun' }, brand: 'Brookside Middle School', web: 'brookside.example',
  }),
  pl('pl5t-block-mono', 't5PlTimeBlock', 'mono', 'jakarta-jakarta', 'Minimal Hourly Day Planner', ['minimal'], ['hourly planner', 'minimal planner', 'black and white', 'printer friendly', 'daily', 'schedule'], {
    kicker: 'Hour by hour', head: 'Day plan', labels: { fields: 'Date', from: '5', to: '23' }, brand: 'Studio Fernhill', web: 'fernhill.example',
  }),
  pl('pl5t-block-blush', 't5PlTimeBlock', 'blush', 'playfair-lato', 'Soft Pink Daily Planner', ['lifestyle'], ['daily planner', 'pink planner', 'self care', 'gratitude', 'hourly', 'feminine'], {
    kicker: 'Today', head: 'Gentle day planner', items: ['7|8|Morning walk', '10|12|Studio time', '15|16|Coffee with Mia'],
    labels: { fields: 'Date|Day', b3: 'Water' }, brand: 'Bloom Daily', web: 'bloomdaily.example',
  }),
  pl('pl5t-block-night', 't5PlTimeBlock', 'midnight', 'montserrat-opensans', 'Dark Daily Time Blocking Planner', ['technology', 'business'], ['dark planner', 'time blocking', 'daily planner', 'night owl', 'freelancer', 'schedule'], {
    kicker: 'Night owl', head: 'Daily blocks', labels: { fields: 'Date|Energy', from: '10', to: '24', h24: '1' }, brand: 'Orbit Notes', web: 'orbitnotes.example',
  }),
  // ---------- goal ----------
  pl('pl5t-goal-ladder', 't5PlGoal', 'sky', 'poppins-dmsans', 'Goal Setting Planner with Milestones', ['motivation', 'business'], ['goal planner', 'goal setting', 'milestones', 'action plan', 'progress tracker', 'smart goals'], {
    kicker: 'Goal planner', head: 'Make it happen', labels: { fields: 'Start|Deadline' }, brand: 'Steady Steps Coaching', web: 'steadysteps.example',
  }),
  pl('pl5t-goal-fitness', 't5PlGoal', 'lime', 'bebas-inter', 'Fitness Goal Planner', ['fitness'], ['fitness goal', 'workout planner', 'training plan', 'progress tracker', 'gym', 'milestones'], {
    kicker: 'Fitness goal', head: 'Train for it', sub: 'Run my first 10K in under one hour', items: ['Run 3 km without stopping', 'Run 5 km', 'Run 7 km at an easy pace', 'Run 10 km', 'Race day under 60 min'],
    labels: { fields: 'Start|Race day', b3: 'My reward' }, brand: 'Riverside Runners', web: 'riversiderunners.example',
  }),
  pl('pl5t-goal-reading', 't5PlGoal', 'paper', 'dmserif-dmsans', 'Reading Goal Planner', ['education', 'lifestyle'], ['reading goal', 'book challenge', 'reading tracker', 'books', 'goal planner', 'library'], {
    kicker: 'Reading challenge', head: 'My reading goal', sub: 'Read 24 books this year', items: ['6 books', '12 books', '18 books', '24 books'],
    labels: { fields: 'Year', b5: 'Books to read next' }, brand: 'Riverton Public Library', web: 'rivertonlibrary.example',
  }),
  pl('pl5t-goal-business', 't5PlGoal', 'royal', 'montserrat-opensans', 'Business Goal Planner', ['business'], ['business goals', 'okr', 'quarterly goal', 'small business', 'action plan', 'growth'], {
    kicker: 'Quarterly goal', head: 'Business goal', labels: { fields: 'Quarter|Owner', b2: 'Key result', b3: 'Celebrate with' }, brand: 'Harbor Founders Club', web: 'harborfounders.example',
  }),
  pl('pl5t-goal-savings', 't5PlGoal', 'emerald', 'cinzel-garamond', 'Financial Goal Planner', ['finance'], ['financial goal', 'savings goal', 'debt free', 'money planner', 'budget', 'milestones'], {
    kicker: 'Money goal', head: 'Financial goal', labels: { fields: 'Start|Target date', b2: 'Why it matters', b3: 'When I reach it' }, brand: 'Penny Wise Club', web: 'pennywise.example',
  }),
  pl('pl5t-goal-kids', 't5PlGoal', 'sunshine', 'fredoka-nunito', 'Kids Goal Chart Planner', ['kids', 'education'], ['kids goals', 'reward chart', 'goal chart', 'children', 'motivation', 'printable'], {
    kicker: 'Super goals', head: 'My big goal', items: ['Step one', 'Step two', 'Step three', 'I did it!'],
    labels: { fields: 'Name|Start', b2: 'Why I want this', b3: 'My prize', b5: 'Things I will do' }, brand: 'Little Shells Kindergarten', web: 'littleshells.example',
  }),
  // ---------- project ----------
  pl('pl5t-project-classic', 't5PlProject', 'ocean', 'jakarta-jakarta', 'Project Planner Task Tracker', ['business'], ['project planner', 'task tracker', 'project management', 'status', 'deadline', 'team'], {
    kicker: 'Project planner', head: 'Project tracker', labels: { fields: 'Week of|Page' }, brand: 'Northgate Labs', web: 'northgatelabs.example',
  }),
  pl('pl5t-project-website', 't5PlProject', 'midnight', 'grotesk-plex', 'Website Launch Project Planner', ['technology', 'business'], ['website project', 'launch plan', 'task list', 'web design', 'status tracker', 'agency'], {
    kicker: 'Website launch', head: 'Site relaunch', items: ['Write homepage copy|Ana|Mar 3|Done', 'Design product pages|Leo|Mar 8|In progress', 'Set up analytics|Sam|Mar 10|To do', 'Accessibility review|Ivy|Mar 12|Review', 'Speed test|Leo|Mar 14|To do'],
    labels: { fields: 'Sprint|Page' }, brand: 'Bytewise Studio', web: 'bytewise.example',
  }),
  pl('pl5t-project-home', 't5PlProject', 'terracotta', 'dmserif-dmsans', 'Home Renovation Project Planner', ['real-estate', 'lifestyle'], ['home renovation', 'diy project', 'house project', 'task list', 'contractor', 'budget'], {
    kicker: 'Home project', head: 'Kitchen makeover', items: ['Pick paint colours|Me|Apr 2|Done', 'Order tiles|Me|Apr 6|In progress', 'Book electrician|Sam|Apr 9|To do'],
    labels: { fields: 'Room|Budget', overview: 'Room|Who|Start|Finish', cols: 'Task|Who|When|Status' }, brand: 'Keystone Homes', web: 'keystonehomes.example',
  }),
  pl('pl5t-project-school', 't5PlProject', 'sunshine', 'fredoka-nunito', 'Group School Project Planner', ['education'], ['school project', 'group work', 'student planner', 'task list', 'science fair', 'teamwork'], {
    kicker: 'Group project', head: 'Science fair plan', labels: { fields: 'Team|Due', overview: 'Topic|Team leader|Start|Due date', status: 'Not started|Working|Check|Done' }, brand: 'Brookside Middle School', web: 'brookside.example',
  }),
  pl('pl5t-project-event', 't5PlProject', 'candy', 'poppins-dmsans', 'Marketing Campaign Project Planner', ['marketing'], ['campaign planner', 'marketing project', 'content tasks', 'status tracker', 'launch', 'team'], {
    kicker: 'Campaign', head: 'Spring campaign', items: ['Brief the designer|Mia|Feb 2|Done', 'Write email series|Raj|Feb 5|Review', 'Shoot product photos|Kim|Feb 7|In progress', 'Schedule social posts|Mia|Feb 9|To do'],
    labels: { fields: 'Launch|Page' }, brand: 'Brightside Media', web: 'brightside.example',
  }),
  pl('pl5t-project-mono', 't5PlProject', 'stone', 'oswald-sourcesans', 'Minimal Project Task Sheet', ['minimal', 'business'], ['task sheet', 'project tracker', 'printer friendly', 'minimal', 'to do', 'status'], {
    kicker: 'Task sheet', head: 'Project tasks', labels: { fields: 'Project|Date' }, brand: 'Ironbridge Manufacturing', web: 'ironbridge.example',
  }),
  // ---------- travel ----------
  pl('pl5t-trip-beach', 't5PlTravel', 'ocean', 'poppins-dmsans', 'Beach Holiday Trip Planner', ['travel'], ['trip planner', 'vacation planner', 'itinerary', 'packing list', 'travel budget', 'beach holiday'], {
    kicker: 'Trip planner', head: 'Beach escape', items: ['Arrive & swim', 'Snorkel trip', 'Old town market', 'Boat day', 'Pack & fly home'],
    labels: { photos: 'beach', days: '5' }, brand: 'Open Road Journal', web: 'openroad.example',
  }),
  pl('pl5t-trip-city', 't5PlTravel', 'mono', 'bebas-inter', 'City Break Travel Planner', ['travel'], ['city break', 'weekend trip', 'itinerary', 'travel planner', 'packing checklist', 'urban'], {
    kicker: 'City break', head: 'Weekend in the city', items: ['Museums & dinner', 'Food tour', 'Brunch & fly home'],
    labels: { photos: 'city', days: '3', pack: 'ID|Tickets|Charger|Walking shoes|Umbrella|Camera|Power bank|Snacks' }, brand: 'Wander Weekly', web: 'wanderweekly.example',
  }),
  pl('pl5t-trip-mountain', 't5PlTravel', 'forest', 'oswald-sourcesans', 'Hiking Trip Planner', ['travel', 'nature'], ['hiking planner', 'camping', 'outdoor trip', 'packing list', 'itinerary', 'adventure'], {
    kicker: 'Trail planner', head: 'Mountain trek', labels: { photos: 'mountain', days: '4', pack: 'Boots|Rain jacket|Map|Head torch|First aid kit|Water filter|Snacks|Sun cream|Warm layer|Phone charger', budget: 'Transport|Huts|Food|Gear|Total' }, brand: 'Pine Ridge Outdoors', web: 'pineridge.example',
  }),
  pl('pl5t-trip-family', 't5PlTravel', 'sunshine', 'fredoka-nunito', 'Family Vacation Planner', ['travel', 'kids'], ['family vacation', 'kids travel', 'road trip', 'packing list', 'itinerary', 'holiday'], {
    kicker: 'Family holiday', head: 'Our summer trip', labels: { photos: 'beach', days: '6', pack: 'Swimsuits|Sun hats|Snacks|Car games|Wipes|Medicines|Chargers|Teddy|Books|Water bottles' }, brand: 'Home Base Planners', web: 'homebase.example',
  }),
  pl('pl5t-trip-food', 't5PlTravel', 'coral', 'dmserif-dmsans', 'Food Lover Travel Planner', ['travel', 'food'], ['food travel', 'culinary trip', 'restaurant list', 'itinerary', 'travel planner', 'foodie'], {
    kicker: 'Taste the trip', head: 'Food lover\'s getaway', items: ['Market breakfast', 'Cooking class', 'Street food night', 'Vineyard lunch'],
    labels: { photos: 'food', days: '4', b1: 'Eat & see', budget: 'Restaurants|Classes|Stay|Travel|Total' }, brand: 'Fresh Plate Kitchen', web: 'freshplate.example',
  }),
  // ---------- study ----------
  pl('pl5t-study-exam', 't5PlStudy', 'sky', 'jakarta-jakarta', 'Exam Revision Planner', ['education'], ['revision planner', 'exam planner', 'study schedule', 'pomodoro', 'student', 'weekly'], {
    kicker: 'Revision', head: 'Exam revision week', labels: { fields: 'Week of', exams: 'May 12@Maths paper 1|May 14@English|May 18@Biology|May 20@History' }, brand: 'Brookside Middle School', web: 'brookside.example',
  }),
  pl('pl5t-study-uni', 't5PlStudy', 'slate', 'grotesk-plex', 'University Study Planner', ['education'], ['university planner', 'college', 'study tracker', 'coursework', 'deadlines', 'pomodoro'], {
    kicker: 'Semester', head: 'Study tracker', items: ['Statistics', 'Economics', 'Research methods', 'Marketing', 'Dissertation', 'Spanish'],
    labels: { fields: 'Week|Semester', b2: 'Deadlines', hs: 'tab' }, brand: 'Port Ellery University', web: 'portellery.example',
  }),
  pl('pl5t-study-language', 't5PlStudy', 'coral', 'poppins-dmsans', 'Language Learning Planner', ['education'], ['language learning', 'study habit', 'vocabulary', 'practice tracker', 'spanish', 'french'], {
    kicker: 'Language practice', head: 'Learn a language', items: ['Vocabulary', 'Listening', 'Speaking', 'Reading', 'Writing', 'Grammar'],
    labels: { fields: 'Week|Language', b2: 'New words', b3: 'Practice sessions · 15 min' }, brand: 'Pathway Academy', web: 'pathwayacademy.example',
  }),
  pl('pl5t-study-kids', 't5PlStudy', 'mint', 'fredoka-nunito', 'Kids Homework Tracker', ['kids', 'education'], ['homework tracker', 'kids planner', 'school week', 'reading log', 'chart', 'primary school'], {
    kicker: 'Homework', head: 'My homework week', items: ['Reading', 'Spelling', 'Maths', 'Times tables', 'Project', 'Music practice'],
    labels: { fields: 'Name|Week', days: 'Mon|Tue|Wed|Thu|Fri', b2: 'Tests coming up', b3: 'Gold stars' }, brand: 'Brookside Primary', web: 'brookside.example',
  }),
  pl('pl5t-study-dark', 't5PlStudy', 'royal', 'montserrat-opensans', 'Dark Navy Study Planner', ['education'], ['study planner', 'night study', 'exam prep', 'weekly study', 'navy', 'pomodoro'], {
    kicker: 'Focus mode', head: 'Weekly study plan', labels: { fields: 'Week of', hs: 'bar' }, brand: 'Pathway Academy', web: 'pathwayacademy.example',
  }),
  pl('pl5t-study-music', 't5PlStudy', 'dusk', 'dmserif-dmsans', 'Music Practice Planner', ['music', 'education'], ['music practice', 'instrument', 'piano practice', 'practice log', 'lessons', 'weekly'], {
    kicker: 'Practice log', head: 'Music practice week', items: ['Scales', 'Sight reading', 'Piece one', 'Piece two', 'Theory', 'Ear training'],
    labels: { fields: 'Week|Instrument', b2: 'Lessons & shows', b3: 'Practice sessions · 20 min' }, brand: 'Harmony Park Music School', web: 'harmonypark.example',
  }),
  // ---------- savings ----------
  pl('pl5t-save-100', 't5PlSavings', 'mint', 'poppins-dmsans', '100 Day Savings Challenge Tracker', ['finance'], ['savings challenge', 'money tracker', 'saving money', 'colour in', 'budget', 'goal'], {
    kicker: 'Savings challenge', head: '100-day challenge', labels: { fields: 'Name' }, brand: 'Penny Wise Club', web: 'pennywise.example',
  }),
  pl('pl5t-save-amounts', 't5PlSavings', 'emerald', 'montserrat-opensans', 'Savings Tracker with Amounts', ['finance'], ['savings tracker', 'money challenge', 'emergency fund', 'colour in tracker', 'budget', 'printable'], {
    kicker: 'Savings tracker', head: 'Save $1,000', labels: { fields: 'Start', cols: '8', amounts: '5,10,15,20,25,30,5,10,15,20,25,30,5,10,15,20,25,30,5,10,15,20,25,30,5,10,15,20,25,30,5,10,15,20,25,30,5,10,15,20,25,30,5,10,15,20,25,30,40,50,40,50,40,50,40,50' }, brand: 'Penny Wise Club', web: 'pennywise.example',
  }),
  pl('pl5t-save-holiday', 't5PlSavings', 'sunshine', 'fredoka-nunito', 'Holiday Fund Savings Tracker', ['finance', 'travel'], ['holiday fund', 'vacation savings', 'savings chart', 'travel fund', 'challenge', 'family'], {
    kicker: 'Holiday fund', head: 'Saving for the beach', labels: { cols: '8', hs: 'center', goalFields: 'Destination|Target|By' }, brand: 'Home Base Planners', web: 'homebase.example',
  }),
  pl('pl5t-save-kids', 't5PlSavings', 'candy', 'fredoka-nunito', 'Kids Piggy Bank Savings Chart', ['kids', 'finance'], ['kids savings', 'piggy bank', 'pocket money', 'money chart', 'children', 'colour in'], {
    kicker: 'Piggy bank', head: 'My savings chart', labels: { cols: '6', amounts: '1,2,1,2,1,2,1,2,1,2,1,2,1,2,1,2,1,2,1,2,1,2,1,2,1,2,1,2,1,2,5,5,5,5,5,5', goalFields: 'I want|It costs', hs: 'tab' }, brand: 'Little Shells Kindergarten', web: 'littleshells.example',
  }),
  pl('pl5t-save-mono', 't5PlSavings', 'mono', 'grotesk-plex', 'Minimal Savings Challenge Sheet', ['finance', 'minimal'], ['savings challenge', 'minimal', 'printer friendly', 'money tracker', 'black and white', 'debt payoff'], {
    kicker: 'Challenge', head: 'Savings grid', labels: { cols: '10', goalFields: 'Goal|Amount|Start' }, brand: 'Studio Fernhill', web: 'fernhill.example',
  }),
  // ---------- week rows ----------
  pl('pl5t-week-ribbon', 't5PlWeekRows', 'coral', 'poppins-dmsans', 'Weekly Planner with Habit Dots', ['lifestyle'], ['weekly planner', 'habit tracker', 'week at a glance', 'to do', 'printable', 'colourful'], {
    kicker: 'Weekly planner', head: 'This week', labels: { fields: 'Week of|Month' }, brand: 'ShobFree Planners', web: 'planners.example',
  }),
  pl('pl5t-week-work', 't5PlWeekRows', 'slate', 'jakarta-jakarta', 'Work Week Planner', ['business'], ['work week', 'weekly planner', 'office', 'meetings', 'tasks', 'productivity'], {
    kicker: 'Work week', head: 'Week plan', sub: 'Finish the Q2 report and onboard two new clients', labels: { fields: 'Week|Project', days: 'Monday|Tuesday|Wednesday|Thursday|Friday', habits: 'Inbox 0|Walk|Plan', hs: 'bar' }, brand: 'Lakeview Office Co.', web: 'lakeviewoffice.example',
  }),
  pl('pl5t-week-sage', 't5PlWeekRows', 'forest', 'dmserif-dmsans', 'Calm Green Weekly Planner', ['lifestyle', 'elegant'], ['weekly planner', 'green', 'mindful', 'habit tracker', 'week view', 'printable'], {
    kicker: 'Slow week', head: 'Weekly notes', labels: { fields: 'Week of', habits: 'Stretch|Read|Tea', hs: 'center' }, brand: 'Steady Steps Coaching', web: 'steadysteps.example',
  }),
  pl('pl5t-week-mom', 't5PlWeekRows', 'blush', 'playfair-lato', 'Family Weekly Planner', ['lifestyle', 'kids'], ['family planner', 'mom planner', 'weekly schedule', 'kids activities', 'meals', 'habits'], {
    kicker: 'Family week', head: 'Home & family', labels: { fields: 'Week of', habits: 'Meals|Chores|Fun' }, brand: 'Home Base Planners', web: 'homebase.example',
  }),
  pl('pl5t-week-bold', 't5PlWeekRows', 'sunshine', 'anton-roboto', 'Bold Yellow Weekly Planner', ['bold', 'lifestyle'], ['weekly planner', 'yellow', 'bold', 'student', 'week view', 'habits'], {
    kicker: 'Get it done', head: 'Week mode', labels: { fields: 'Week', habits: 'Gym|Water|Sleep' }, brand: 'Ironside Gym', web: 'ironside.example',
  }),
  pl('pl5t-week-lav', 't5PlWeekRows', 'lavender', 'fredoka-nunito', 'Pastel Student Weekly Planner', ['education'], ['student weekly planner', 'pastel', 'homework', 'school week', 'cute planner', 'habits'], {
    kicker: 'School week', head: 'My week', labels: { fields: 'Week of|Term', habits: 'Read|Study|Sleep', hs: 'center' }, brand: 'Brookside Middle School', web: 'brookside.example',
  }),
  // ---------- wellness ----------
  pl('pl5t-well-mint', 't5PlWellness', 'mint', 'poppins-dmsans', 'Wellness Weekly Tracker', ['health'], ['wellness tracker', 'mood tracker', 'sleep tracker', 'water tracker', 'self care', 'weekly'], {
    kicker: 'Wellness', head: 'Feel-good week', labels: { fields: 'Week of' }, brand: 'Lakeview Health Partners', web: 'lakeviewhealth.example',
  }),
  pl('pl5t-well-rose', 't5PlWellness', 'blush', 'dmserif-dmsans', 'Self Care Weekly Planner', ['health', 'lifestyle'], ['self care planner', 'mood tracker', 'journal', 'wellbeing', 'pink', 'weekly'], {
    kicker: 'Self care', head: 'Be kind to you', quote: 'Small moments count.', labels: { fields: 'Week of', rows: 'Mood|Sleep|Water|Gentle movement|Time outside' }, brand: 'Bloom Daily', web: 'bloomdaily.example',
  }),
  pl('pl5t-well-night', 't5PlWellness', 'royal', 'montserrat-opensans', 'Sleep and Mood Tracker', ['health'], ['sleep tracker', 'mood tracker', 'wellbeing', 'health journal', 'dark', 'weekly'], {
    kicker: 'Rest & recharge', head: 'Sleep & mood week', labels: { fields: 'Week of', rows: 'Mood|Sleep|Water|No screens after 9|Stretch', hs: 'bar' }, brand: 'Calm Harbor Clinic', web: 'calmharbor.example',
  }),
  pl('pl5t-well-fit', 't5PlWellness', 'lime', 'bebas-inter', 'Fitness and Health Weekly Tracker', ['fitness', 'health'], ['fitness tracker', 'workout log', 'water tracker', 'healthy habits', 'gym', 'weekly'], {
    kicker: 'Healthy habits', head: 'Strong week', labels: { fields: 'Week', rows: 'Energy|Sleep|Water|Workout|Protein' }, brand: 'Ironside Gym', web: 'ironside.example',
  }),
  pl('pl5t-well-earth', 't5PlWellness', 'terracotta', 'fredoka-nunito', 'Mindful Week Tracker', ['health', 'lifestyle'], ['mindfulness', 'mood tracker', 'journal prompt', 'meditation', 'wellbeing', 'weekly'], {
    kicker: 'Mindful', head: 'Mindful week', labels: { fields: 'Week of', rows: 'Mood|Sleep|Water|Meditate|Gratitude', hs: 'tab', b1: 'Three good things this week' }, brand: 'Steady Steps Coaching', web: 'steadysteps.example',
  }),
  // ---------- event ----------
  pl('pl5t-event-party', 't5PlEvent', 'candy', 'fredoka-nunito', 'Birthday Party Planner Checklist', ['celebration'], ['party planner', 'birthday party', 'checklist', 'event planning', 'guest list', 'countdown'], {
    kicker: 'Party planner', head: 'Birthday bash', items: ['4 weeks before::Pick a theme|Set the budget|Write guest list|Book venue', '2 weeks before::Send invitations|Order the cake|Plan games', '1 week before::Buy decorations|Confirm RSVPs|Make a playlist', 'On the day::Decorate|Pick up cake|Have fun!'],
    labels: { fields: 'Party date' }, brand: 'Confetti Lane Events', web: 'confettilane.example',
  }),
  pl('pl5t-event-wedding', 't5PlEvent', 'ivory', 'cormorant-vibes', 'Wedding Planning Checklist', ['love', 'celebration'], ['wedding planner', 'wedding checklist', 'bride', 'wedding timeline', 'guest list', 'elegant'], {
    kicker: 'Wedding planner', head: 'Our wedding', items: ['12 months::Set the budget|Choose a date|Book the venue|Start guest list', '6 months::Book photographer|Choose outfits|Send save the dates', '2 months::Send invitations|Plan the menu|Book hair & make-up', 'Final week::Confirm suppliers|Pack for honeymoon|Rest!'],
    labels: { fields: 'Wedding date', info: 'Couple|Date|Venue|Guests|Budget', b2: 'Suppliers' }, brand: 'Ashford & Lyle Weddings', web: 'ashfordlyle.example',
  }),
  pl('pl5t-event-conf', 't5PlEvent', 'sky', 'grotesk-plex', 'Conference Event Planner', ['business'], ['event planner', 'conference', 'corporate event', 'checklist', 'timeline', 'logistics'], {
    kicker: 'Event planner', head: 'Team summit', items: ['8 weeks::Book venue|Confirm speakers|Open registration', '4 weeks::Order badges|Plan catering|Brief AV team', '1 week::Print agenda|Send reminders|Test slides', 'Event day::Set up desk|Welcome guests|Collect feedback'],
    labels: { fields: 'Event date|Owner', b1: 'Speakers', b2: 'Suppliers & contacts' }, brand: 'Northgate Labs', web: 'northgatelabs.example',
  }),
  pl('pl5t-event-dinner', 't5PlEvent', 'terracotta', 'dmserif-dmsans', 'Dinner Party Planner', ['food', 'celebration'], ['dinner party', 'menu planner', 'hosting', 'checklist', 'guest list', 'shopping list'], {
    kicker: 'Hosting', head: 'Dinner party', items: ['1 week::Invite guests|Plan menu|Check dietary needs', '3 days::Shop dry goods|Choose music|Iron napkins', '1 day::Shop fresh food|Prep dessert|Set the table', 'Tonight::Light candles|Cook mains|Enjoy'],
    labels: { fields: 'Date', info: 'Occasion|Date|Time|Guests|Menu theme', b2: 'Shopping list' }, brand: 'Fresh Plate Kitchen', web: 'freshplate.example',
  }),
  pl('pl5t-event-baby', 't5PlEvent', 'mint', 'poppins-dmsans', 'Baby Shower Planner', ['celebration', 'kids'], ['baby shower planner', 'party checklist', 'shower games', 'guest list', 'event planning', 'pastel'], {
    kicker: 'Baby shower', head: 'Shower planner', items: ['6 weeks::Pick a date|Choose a theme|Make guest list', '4 weeks::Send invites|Plan games|Order cake', '1 week::Buy favours|Prep decorations|Confirm RSVPs', 'On the day::Decorate|Set up games|Take photos'],
    labels: { fields: 'Shower date', info: 'Parents-to-be|Date|Venue|Guests|Budget', b2: 'Gifts & thank-yous' }, brand: 'Confetti Lane Events', web: 'confettilane.example',
  }),
];
