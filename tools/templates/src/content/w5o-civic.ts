/** W5-O news + neutral civic posts and stories. Fictional outlets, towns, officials and candidates; no real politicians, parties or flags; civic posts never endorse. */
import type { Entry } from '../catalog.ts';
import { o } from './w5o-tags.ts';

const N = ['news post', 'local news', 'breaking news', 'news update', 'journalism', 'press'];
const P = ['civic', 'election', 'vote', 'voting', 'community', 'local government', 'nonpartisan'];

export const W5O_NEWS: Entry[] = [
  /* ---------- wire ---------- */
  o('instagram-post', 'wire-bridge', 'o5Wire', 'paper', 'dmserif-dmsans', 'Developing Story News Instagram Post', 'news', [...N, 'developing story', 'traffic', 'city news', 'photo news'], {
    kicker: 'Developing', time: 'Updated 9:42 AM', head: 'Old Mill Bridge closes for urgent repairs', body: 'RIVERTON — Crews found worn bearings during a routine check. Detours via Elm Road until Friday.', brand: 'Riverton Daily', web: 'rivertondaily.example', labels: { credit: 'Photo: City press office' } }, 'ig-post', true),
  o('instagram-post', 'wire-library', 'o5Wire', 'ivory', 'playfair-lato', 'Local News Library Story Instagram Post', ['news', 'education'], [...N, 'library', 'community news', 'reopening'], {
    kicker: 'Local', time: 'Today, 8:00 AM', head: 'Central library reopens with a new reading garden', body: 'MAPLETON — After a year of work, the library adds a rooftop garden and longer weekend hours.', brand: 'Mapleton Courier', web: 'mapletoncourier.example', labels: { tag: '#1d4ed8', photo: 'books' } }, 'ig-portrait'),
  o('facebook-post', 'wire-storm', 'o5Wire', 'slate', 'oswald-sourcesans', 'Weather Update News Facebook Post', ['news', 'nature'], [...N, 'weather', 'storm', 'alert', 'public safety'], {
    kicker: 'Weather', time: 'Live, 6:15 PM', head: 'Strong winds expected overnight across the valley', body: 'Secure loose items outdoors and charge your phone. Updates every hour on our site.', brand: 'Valley News 7', web: 'valleynews7.example', labels: { photo: 'night' } }),
  o('facebook-post', 'wire-market', 'o5Wire', 'paper', 'alfa-worksans', 'Community Market News Facebook Post', ['news', 'food'], [...N, 'farmers market', 'business news', 'community'], {
    kicker: 'Business', time: 'Yesterday', head: 'Saturday market doubles in size this spring', body: 'Forty new stalls join the riverside market, from bakers to bike repair.', brand: 'Harbor Gazette', web: 'harborgazette.example', labels: { tag: '#0b6e6d', photo: 'produce' } }, 'fb-portrait'),
  o('story', 'wire-story', 'o5Wire', 'mono', 'dmserif-dmsans', 'Developing News Story Vertical Post', 'news', [...N, 'news story', 'swipe up', 'headline'], {
    kicker: 'Breaking', time: 'Just now', head: 'Power restored to most homes after morning outage', body: 'Crews are still working in the north district. Expect short interruptions until 3 PM.', brand: 'Riverton Daily', web: 'rivertondaily.example', labels: { photo: 'city' } }, 'story', true),

  /* ---------- explainer ---------- */
  o('instagram-post', 'explain-water', 'o5Explain', 'ocean', 'jakarta-jakarta', 'What We Know Explainer Instagram Post', 'news', [...N, 'explainer', 'what we know', 'faq', 'water notice'], {
    kicker: 'What we know', head: 'The boil-water notice, explained', items: ['Who is affected?|Homes north of Pine Street.', 'How long will it last?|At least 48 hours while tests run.', 'What should I do?|Boil tap water for one minute before drinking.'], handle: 'Riverton Daily' }),
  o('instagram-post', 'explain-budget', 'o5Explain', 'paper', 'grotesk-plex', 'City Budget Explainer Instagram Post', ['news', 'politics'], [...N, ...P, 'budget', 'explainer', 'city council'], {
    kicker: 'Explainer', head: 'Five things in the new city budget', items: ['Parks|Two new playgrounds and longer pool hours.', 'Roads|Repaving on 14 streets this summer.', 'Libraries|Open on Sundays from June.', 'Buses|Night route 9 runs every 20 minutes.'], handle: 'Mapleton Courier' }, 'ig-portrait'),
  o('facebook-post', 'explain-school', 'o5Explain', 'sky', 'poppins-dmsans', 'School Calendar Explainer Facebook Post', ['news', 'education'], [...N, 'school news', 'calendar', 'parents', 'faq'], {
    kicker: 'Q&A', head: 'The new school calendar: your questions', items: ['When does school start?|Tuesday, September 1.', 'Is there a fall break?|Yes, one week in late October.', 'Where can I see it?|On the district website.'], handle: 'District News Desk' }),
  o('facebook-post', 'explain-recycle', 'o5Explain', 'forest', 'jakarta-jakarta', 'Recycling Changes Explainer Facebook Post', ['news', 'nature'], [...N, 'recycling', 'environment', 'explainer', 'city services'], {
    kicker: 'What changes', head: 'Recycling pickup is changing', items: ['What day?|Pickup moves to Thursdays.', 'New bins?|Blue bins arrive the week of May 4.', 'What goes in?|Paper, cans, glass and hard plastics.'], handle: 'Harbor Gazette' }, 'fb-portrait', true),
  o('story', 'explain-story', 'o5Explain', 'lavender', 'grotesk-plex', 'News Explainer Story', 'news', [...N, 'explainer story', 'questions', 'swipe'], {
    kicker: 'Explainer', head: 'The new transit card, in 60 seconds', items: ['What is it?|One tap card for buses and trams.', 'How much?|Free card, fares stay the same.', 'Where to get it?|Any station kiosk or library.', 'Old tickets?|Valid until the end of the year.', 'Need help?|Call +1 555 0174.'], handle: 'Valley News 7' }, 'story'),

  /* ---------- pull quote ---------- */
  o('instagram-post', 'quote-chief', 'o5PullQuote', 'paper', 'dmserif-dmsans', 'News Pull Quote Instagram Post', 'news', [...N, 'quote', 'pull quote', 'interview', 'statement'], {
    kicker: 'On the new fire station', quote: 'Response times in the east side will drop by four minutes. That matters.', author: 'Dana Ruiz', role: 'Fire Chief, City of Riverton (fictional)', brand: 'Riverton Daily' }),
  o('instagram-post', 'quote-scientist', 'o5PullQuote', 'midnight', 'playfair-lato', 'Interview Quote Card Instagram Post', ['news', 'science'], [...N, 'interview', 'quote card', 'science news'], {
    kicker: 'Interview', quote: 'The river is cleaner today than at any point in the last forty years.', author: 'Dr. Lena Okafor', role: 'Water researcher, Valley Institute', brand: 'Valley News 7' }, 'ig-portrait', true),
  o('facebook-post', 'quote-coach', 'o5PullQuote', 'crimson', 'oswald-sourcesans', 'Sports News Quote Facebook Post', ['news', 'fitness'], [...N, 'sports news', 'quote', 'coach'], {
    kicker: 'After the final', quote: 'This team never stopped believing, even down by ten at half time.', author: 'Marcus Bell', role: 'Head coach, Riverton Rovers', brand: 'Harbor Gazette Sports' }),
  o('facebook-post', 'quote-teacher', 'o5PullQuote', 'blush', 'playfair-lato', 'Community Voice Quote Facebook Post', ['news', 'education'], [...N, 'community voices', 'teacher', 'quote'], {
    kicker: 'Community voices', quote: 'Every child deserves a library card and a quiet place to read.', author: 'Priya Nair', role: 'Teacher of the Year, Mapleton', brand: 'Mapleton Courier' }, 'fb-portrait'),
  o('story', 'quote-story', 'o5PullQuote', 'ivory', 'dmserif-dmsans', 'Pull Quote News Story', 'news', [...N, 'quote story', 'statement', 'headline'], {
    kicker: 'In their words', quote: 'We listened to residents, and the new park plan keeps every tree on the hill.', author: 'Sam Whitfield', role: 'Parks Director (fictional)', brand: 'Riverton Daily' }, 'story'),

  /* ---------- by the numbers ---------- */
  o('instagram-post', 'numbers-bikes', 'o5ByNumbers', 'paper', 'grotesk-plex', 'By the Numbers News Chart Instagram Post', 'news', [...N, 'data', 'chart', 'statistics', 'bike lanes'], {
    kicker: 'By the numbers', price: '42%', head: 'More people biked to work this year', sub: 'Since the new lanes opened downtown.', items: ['2022|31', '2023|38', '2024|46', '2025|52', '2026|74'], note: 'Source: City transport count (sample data)' }),
  o('instagram-post', 'numbers-trees', 'o5ByNumbers', 'forest', 'jakarta-jakarta', 'Trees Planted Data Instagram Post', ['news', 'nature'], [...N, 'data', 'trees', 'environment', 'infographic'], {
    kicker: 'Data check', price: '12,400', head: 'Trees planted across the city', items: ['Jan|900', 'Feb|1400', 'Mar|2100', 'Apr|3600', 'May|4400'], note: 'Source: Green Streets program (sample data)' }, 'ig-portrait', true),
  o('facebook-post', 'numbers-turnout', 'o5ByNumbers', 'sky', 'oswald-sourcesans', 'Voter Turnout Chart Facebook Post', ['news', 'politics'], [...N, ...P, 'turnout', 'data', 'chart'], {
    kicker: 'Turnout', price: '61%', head: 'Local election turnout hit a ten-year high', items: ['2014|38', '2018|44', '2020|52', '2022|49', '2026|61'], note: 'Source: County elections office (sample data)' }),
  o('facebook-post', 'numbers-rent', 'o5ByNumbers', 'stone', 'grotesk-plex', 'Housing Data News Facebook Post', ['news', 'real-estate'], [...N, 'housing', 'rent', 'data', 'economy'], {
    kicker: 'Housing', price: '+6%', head: 'Average rent rose again this year', sub: 'Slower than last year, but still above wages.', items: ['2022|9', '2023|8', '2024|7', '2025|7', '2026|6'], note: 'Source: Regional housing survey (sample data)' }, 'fb-portrait'),
  o('story', 'numbers-story', 'o5ByNumbers', 'midnight', 'grotesk-plex', 'News Data Chart Story', 'news', [...N, 'data story', 'statistics', 'chart'], {
    kicker: 'By the numbers', price: '3.2M', head: 'Riders on the new tram line in year one', items: ['Q1|500', 'Q2|700', 'Q3|900', 'Q4|1100', 'Q5|1300', 'Q6|1500'], note: 'Source: Transit authority (sample data)' }, 'story'),

  /* ---------- edition ---------- */
  o('instagram-post', 'edition-morning', 'o5Edition', 'stone', 'playfair-lato', 'Mini Front Page Morning Edition Post', 'news', [...N, 'newspaper', 'front page', 'morning edition', 'headlines'], {
    brand: 'The Riverton Ledger', date: 'Tuesday, May 12', price: '$1.50', head: 'City approves riverside park plan', sub: 'Work begins in autumn; trees on the hill stay.', body: 'The council voted 7 to 2 after a long public session. The plan adds paths, a playground and a small boat dock.', items: ['Schools add Sunday tutoring|A4', 'Market doubles in size|B2', 'Weekend weather|C1'], labels: { photo: 'nature' } }),
  o('facebook-post', 'edition-weekend', 'o5Edition', 'paper', 'notoserif-playfair', 'Weekend Edition Front Page Facebook Post', ['news', 'lifestyle'], [...N, 'newspaper', 'weekend edition', 'front page'], {
    brand: 'Harbor Weekend', date: 'Saturday, June 6', price: 'Free', head: 'Summer festival returns to the harbor', body: 'Food stalls, live music and a lantern walk fill the waterfront for three days.', items: ['Ten picnic spots|D3', 'Ferry timetable|E1', 'Crossword|F8'], labels: { photo: 'festival', edition: 'Weekend edition' } }),
  o('facebook-post', 'edition-school', 'o5Edition', 'sky', 'playfair-lato', 'School Newspaper Front Page Facebook Post', ['news', 'education'], [...N, 'school newspaper', 'student news', 'front page'], {
    brand: 'The Hillside Herald', date: 'Spring term, Issue 6', head: 'Robotics team heads to nationals', body: 'The six-student team built a sorting robot from recycled parts and won the regional final.', items: ['Spring play tickets|2', 'Cafeteria menu|5'], labels: { photo: 'school', edition: 'Student edition' } }, 'fb-portrait'),
  o('story', 'edition-story', 'o5Edition', 'ivory', 'playfair-lato', 'Front Page News Story', 'news', [...N, 'front page story', 'newspaper', 'daily'], {
    brand: 'The Mapleton Post', date: 'Friday, May 15', price: '$1', head: 'Night buses start running next week', body: 'Route 9 will run every 20 minutes until 2 AM, linking the station, hospital and campus.', items: ['Library garden opens|3', 'Farmers market guide|6', 'Weekend sports|9', 'Letters|11'], labels: { photo: 'city' } }, 'story', true),
  o('story', 'edition-sunday', 'o5Edition', 'stone', 'notoserif-playfair', 'Sunday Paper Front Page Story', ['news', 'lifestyle'], [...N, 'sunday paper', 'front page', 'weekly'], {
    brand: 'The Sunday Lantern', date: 'Sunday, June 14', price: '$2', head: 'Neighbors turn an empty lot into a garden', body: 'Forty families now grow vegetables on Birch Street, and the extra goes to the food bank.', items: ['Recipes from the garden|4', 'Travel: lake towns|8', 'Puzzles|14'], labels: { photo: 'plants', edition: 'Sunday edition' } }, 'story'),
];

export const W5O_CIVIC: Entry[] = [
  /* ---------- ballot ---------- */
  o('instagram-post', 'ballot-sample', 'o5Ballot', 'sky', 'jakarta-jakarta', 'How to Fill Your Ballot Instagram Post', 'politics', [...P, 'ballot', 'how to vote', 'voter guide', 'election day'], {
    head: 'How to mark your ballot', sub: 'Fill the oval completely with a dark pen.', kicker: 'City Council, Ward 3', items: ['Example choice', 'Candidate B', 'Candidate C', 'Write-in'], note: 'Ask a poll worker if you make a mistake.', cta: 'Polls open 7 AM to 8 PM' }, 'ig-post', true),
  o('instagram-post', 'ballot-measure', 'o5Ballot', 'paper', 'grotesk-plex', 'Ballot Measure Guide Instagram Post', 'politics', [...P, 'ballot measure', 'voter guide', 'local measure'], {
    head: 'Measure B is on your ballot', sub: 'Read both sides before you vote.', kicker: 'Measure B: Library hours', items: ['Example: Yes', 'No'], note: 'Full text at elections.example', cta: 'Read the voter guide', labels: { ballot: 'Sample ballot' } }, 'ig-portrait'),
  o('facebook-post', 'ballot-first', 'o5Ballot', 'lavender', 'poppins-dmsans', 'First Time Voter Ballot Facebook Post', ['politics', 'education'], [...P, 'first time voter', 'students', 'voter guide'], {
    head: 'First time voting? You have got this.', kicker: 'School Board, District 2', items: ['Example choice', 'Candidate B', 'Candidate C'], note: 'Bring a photo ID if your state asks for one.', cta: 'Find your polling place' }),
  o('facebook-post', 'ballot-mail', 'o5Ballot', 'mint', 'jakarta-jakarta', 'Mail-In Ballot Reminder Facebook Post', 'politics', [...P, 'mail in ballot', 'vote by mail', 'deadline'], {
    head: 'Mail your ballot by Oct 27', sub: 'Sign the envelope or it will not count.', kicker: 'County Measure A', items: ['Example: Yes', 'No'], note: 'Drop boxes are open 24 hours.', cta: 'Track your ballot', labels: { ballot: 'Mail ballot' } }, 'fb-portrait'),
  o('story', 'ballot-story', 'o5Ballot', 'sky', 'poppins-dmsans', 'Voter Guide Ballot Story', 'politics', [...P, 'voter guide story', 'ballot', 'how to vote'], {
    head: 'Three steps to a counted vote', sub: 'Mark. Check. Return.', kicker: 'Mayor, City of Riverton', items: ['Example choice', 'Candidate B', 'Candidate C', 'Candidate D', 'Write-in'], note: 'Check both sides of the ballot before returning it.', cta: 'Polls close at 8 PM' }, 'story'),

  /* ---------- town hall ---------- */
  o('instagram-post', 'townhall-parks', 'o5TownHall', 'ivory', 'cinzel-garamond', 'Town Hall Meeting Invitation Instagram Post', 'politics', [...P, 'town hall', 'public meeting', 'city hall', 'have your say'], {
    kicker: 'Open to all residents', head: 'Town hall meeting', sub: 'The future of Riverside Park', date: 'Thursday, May 21', time: '6:30 PM', place: 'City Hall, Room 2', cta: 'Have your say' }, 'ig-post', true),
  o('instagram-post', 'townhall-budget', 'o5TownHall', 'slate', 'playfair-lato', 'Budget Town Hall Instagram Post', 'politics', [...P, 'budget', 'town hall', 'public input'], {
    kicker: 'Public input', head: 'Budget listening session', date: 'Tuesday, June 2', time: '7 PM', place: 'Maple Community Center', cta: 'Submit a question' }, 'ig-portrait'),
  o('facebook-post', 'townhall-youth', 'o5TownHall', 'sky', 'cinzel-garamond', 'Youth Council Meeting Facebook Post', ['politics', 'education'], [...P, 'youth council', 'students', 'civic education'], {
    kicker: 'Ages 14 to 19', head: 'Youth council open meeting', sub: 'Bring your ideas for the city.', date: 'Saturday, May 30', time: '11 AM', place: 'Central Library Hall' }),
  o('facebook-post', 'townhall-transit', 'o5TownHall', 'paper', 'cinzel-garamond', 'Transit Public Hearing Facebook Post', 'politics', [...P, 'public hearing', 'transit', 'bus routes'], {
    kicker: 'Public hearing', head: 'New bus routes: tell us what you think', date: 'Wednesday, June 10', time: '5:30 PM', place: 'Riverton City Hall', cta: 'Register to speak' }, 'fb-portrait'),
  o('story', 'townhall-story', 'o5TownHall', 'emerald', 'cinzel-garamond', 'Town Hall Meeting Story', 'politics', [...P, 'town hall story', 'community meeting'], {
    kicker: 'Neighborhood meeting', head: 'Let us talk about Main Street', sub: 'Safer crossings, more trees, better lighting.', date: 'Monday, June 15', time: '6 PM', place: 'Old Fire Hall', cta: 'RSVP' }, 'story'),

  /* ---------- yard sign ---------- */
  o('instagram-post', 'sign-vote', 'o5YardSign', 'sky', 'jakarta-jakarta', 'Vote Yard Sign Reminder Instagram Post', 'politics', [...P, 'vote reminder', 'yard sign', 'election day'], {
    kicker: 'Election day is coming', head: 'VOTE', sub: 'Every local race is decided by people who show up.', date: 'Tuesday, Nov 3', place: 'Polls 7 AM to 8 PM', labels: { top: 'Your town, your voice', bottom: 'Nov 3' } }),
  o('instagram-post', 'sign-candidate', 'o5YardSign', 'royal', 'oswald-sourcesans', 'School Board Candidate Yard Sign Post', 'politics', [...P, 'campaign', 'candidate', 'school board', 'fictional candidate'], {
    kicker: 'Fictional candidate example', head: 'Maya Torres', sub: 'For School Board: smaller classes, safer walks to school.', date: 'District 2', place: 'Vote Nov 3', labels: { top: 'Elect', bottom: 'School Board', sign: '#ffffff' } }, 'ig-portrait', true),
  o('facebook-post', 'sign-register', 'o5YardSign', 'mint', 'jakarta-jakarta', 'Register to Vote Yard Sign Facebook Post', 'politics', [...P, 'register to vote', 'voter registration'], {
    kicker: 'Deadline Oct 12', head: 'Registered?', sub: 'It takes two minutes online.', date: 'Check your status today', labels: { top: 'Before you vote', bottom: 'vote.example' } }),
  o('story', 'sign-story', 'o5YardSign', 'crimson', 'oswald-sourcesans', 'Election Day Yard Sign Story', 'politics', [...P, 'election day story', 'vote reminder'], {
    kicker: 'Reminder', head: 'VOTE TODAY', sub: 'Polls are open until 8 PM. If you are in line, stay in line.', date: 'Tuesday, Nov 3', labels: { top: 'It is election day', bottom: 'Riverton County', sign: '#ffffff' } }, 'story', true),
  o('story', 'sign-mayor', 'o5YardSign', 'forest', 'oswald-sourcesans', 'Fictional Mayor Campaign Yard Sign Story', 'politics', [...P, 'campaign', 'mayor', 'fictional candidate'], {
    kicker: 'Fictional campaign example', head: 'Leo Hart', sub: 'For Mayor: fix the roads, open the river path.', place: 'Vote Nov 3', labels: { top: 'Elect', bottom: 'For Mayor' } }, 'story'),

  /* ---------- days left ---------- */
  o('instagram-post', 'days-election', 'o5DaysLeft', 'paper', 'jakarta-jakarta', 'Days Until Election Countdown Post', 'politics', [...P, 'countdown', 'election countdown', 'days left'], {
    kicker: 'Election countdown', price: '14', head: 'days until Election Day', items: ['Check your registration', 'Find your polling place', 'Make a plan to vote'], cta: 'vote.example', labels: { unit: 'Days left' } }, 'ig-post', true),
  o('instagram-post', 'days-register', 'o5DaysLeft', 'lavender', 'poppins-dmsans', 'Registration Deadline Countdown Post', 'politics', [...P, 'registration deadline', 'countdown'], {
    kicker: 'Do not miss it', price: '3', head: 'days left to register', items: ['Have your ID number ready', 'Register online in 2 minutes', 'Tell a friend'], cta: 'Register now' }, 'ig-portrait'),
  o('facebook-post', 'days-census', 'o5DaysLeft', 'ocean', 'jakarta-jakarta', 'Community Survey Countdown Facebook Post', ['politics', 'news'], [...P, 'community survey', 'public input', 'countdown'], {
    kicker: 'City survey', price: '10', head: 'days left to shape the park plan', items: ['Takes five minutes', 'Available in six languages', 'Results shared in July'], cta: 'Take the survey' }),
  o('story', 'days-story', 'o5DaysLeft', 'sky', 'poppins-dmsans', 'Election Countdown Story', 'politics', [...P, 'countdown story', 'days left'], {
    kicker: 'Mark your calendar', price: '7', head: 'days to Election Day', items: ['Confirm your registration', 'Look up your ballot', 'Pick a time to vote', 'Bring a friend'], cta: 'Make your plan' }, 'story'),
  o('story', 'days-early', 'o5DaysLeft', 'mint', 'jakarta-jakarta', 'Early Voting Countdown Story', 'politics', [...P, 'early voting', 'countdown'], {
    kicker: 'Early voting', price: '2', head: 'days until early voting opens', items: ['Open 9 AM to 6 PM daily', 'Any county library', 'Shorter lines'], cta: 'See locations', labels: { unit: 'Days to go' } }, 'story'),

  /* ---------- issues ---------- */
  o('instagram-post', 'issues-candidate', 'o5Issues', 'paper', 'jakarta-jakarta', 'Fictional Candidate Priorities Instagram Post', 'politics', [...P, 'campaign', 'priorities', 'platform', 'fictional candidate'], {
    kicker: 'Fictional candidate: Ana Brooks', head: 'Three priorities for Ward 3', items: ['Safer streets|Crosswalks near every school.', 'Green spaces|A park within a 10 minute walk.', 'Small business|Faster permits, lower fees.'], icons: ['lucide:footprints', 'lucide:trees', 'lucide:store'], handle: 'brooksforward3.example' }),
  o('instagram-post', 'issues-survey', 'o5Issues', 'mint', 'poppins-dmsans', 'Community Priorities Survey Results Post', ['politics', 'news'], [...P, 'survey results', 'community priorities', 'public input'], {
    kicker: 'You told us', head: 'Top community priorities', sub: 'From 2,300 survey answers.', items: ['Road repairs|Chosen by 61% of residents.', 'Youth programs|Chosen by 48%.', 'Public transit|Chosen by 44%.'], icons: ['lucide:construction', 'lucide:graduation-cap', 'lucide:bus'], handle: 'City of Mapleton (fictional)' }, 'ig-portrait'),
  o('facebook-post', 'issues-forum', 'o5Issues', 'sky', 'jakarta-jakarta', 'Candidate Forum Topics Facebook Post', 'politics', [...P, 'candidate forum', 'debate', 'nonpartisan'], {
    kicker: 'Nonpartisan forum', head: 'Topics for Thursday’s candidate forum', items: ['Housing|Rents and new homes.', 'Schools|Class sizes and safety.', 'Climate|Flood defenses and trees.'], icons: ['lucide:house', 'lucide:school', 'lucide:cloud-rain'], handle: 'League of Riverton Voters (fictional)' }),
  o('facebook-post', 'issues-council', 'o5Issues', 'stone', 'grotesk-plex', 'City Council Agenda Facebook Post', ['politics', 'news'], [...P, 'city council', 'agenda', 'public meeting'], {
    kicker: 'Council agenda, May 19', head: 'What the council will vote on', items: ['Bike lanes|Two new protected lanes.', 'Library hours|Sunday opening pilot.', 'Park budget|Riverside renovation.'], icons: ['lucide:bike', 'lucide:book-open', 'lucide:trees'], handle: 'Riverton City Council (fictional)' }, 'fb-portrait', true),
  o('story', 'issues-story', 'o5Issues', 'lavender', 'jakarta-jakarta', 'Fictional Campaign Priorities Story', 'politics', [...P, 'campaign story', 'platform', 'fictional candidate'], {
    kicker: 'Fictional candidate: Leo Hart', head: 'My plan for Riverton', items: ['Fix the roads|200 streets in four years.', 'Open the river path|Walk from the mill to the bay.', 'Youth jobs|Paid summer internships.', 'Listen first|Monthly open office hours.'], icons: ['lucide:construction', 'lucide:footprints', 'lucide:briefcase', 'lucide:message-circle'], handle: 'hartformayor.example' }, 'story'),
];
