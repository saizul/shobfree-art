/** W4-F sports & fitness clubs + nonprofit & charity social templates (English). Clubs, charities and people are fictional. */
import type { Entry } from '../catalog.ts';
import { mk } from './w4f-def.ts';

const ig = mk('instagram-post'), fb = mk('facebook-post'), st = mk('story'), pin = mk('pinterest-pin'), xp = mk('x-post'), li = mk('linkedin-post');
const SP = (...t: string[]) => ['topic:fitness', 'sports', 'club', ...t];
const NP = (...t: string[]) => ['topic:nonprofit', 'charity', 'nonprofit', ...t];

export const W4F_CLUB_SOCIAL: Entry[] = [
  ig('ig4f-match-day', 'f4Match', 'forest', 'anton-roboto', 'Football match day post', SP('match day', 'football', 'soccer', 'fixture'), {
    kicker: 'League round 12', head: 'Match day', labels: { home: 'Riverton Rovers', away: 'Northgate United' }, date: 'Sat 9 Nov', time: 'Kick-off 3 PM', place: 'Riverside Ground',
  }),
  st('st4f-match-day', 'f4Match', 'midnight', 'oswald-sourcesans', 'Basketball game day story', SP('game day', 'basketball', 'fixture', 'story'), {
    kicker: 'Home opener', head: 'Game night', labels: { home: 'Harbour Hawks', away: 'Lakeview Lions', face: 'teko' }, date: 'Fri 15 Nov', time: 'Tip-off 7:30 PM', place: 'Harbour Sports Hall',
  }, 'story'),
  fb('fb4f-club-trials', 'f4Card', 'crimson', 'oswald-sourcesans', 'Youth football trials post', SP('trials', 'youth football', 'join the team', 'topic:kids'), {
    kicker: 'Open trials', head: 'Under-12s and Under-14s wanted', sub: 'All abilities welcome. Bring boots, shin pads and water.',
    items: ['Saturday 10 AM – 12 PM', 'Qualified, vetted coaches', 'Girls and boys squads', 'First month free'], icons: ['lucide:clock', 'lucide:shield-check', 'lucide:users', 'lucide:gift'], brand: 'Riverton Rovers FC', web: 'rivertonrovers.example', labels: { art: 'football' },
  }),
  ig('ig4f-club-schedule', 'f4Schedule', 'lime', 'oswald-sourcesans', 'Sports club training schedule post', SP('training schedule', 'timetable', 'athletics', 'running club'), {
    kicker: 'Harbour Athletics Club', head: 'Training this week', sub: 'Meet at the track 10 minutes before start.',
    items: ['Mon|Sprints ~ 6:30 PM', 'Tue|Juniors ~ 5:00 PM|Distance ~ 6:30 PM', 'Thu|Hills ~ 6:30 PM', 'Sat|Long run ~ 8:00 AM|Parkrun ~ 9:00 AM'], place: 'Harbour Track', phone: '+1 555 0131',
  }),
  st('st4f-results', 'f4Fact', 'crimson', 'anton-roboto', 'Season stats story', SP('season stats', 'results', 'win rate', 'story'), {
    kicker: 'Season so far', labels: { pct: '75', big: '9–3' }, head: 'wins for the Harbour Hawks', sub: 'Next up: the semi-final at home on Friday. Bring the noise!', note: 'League table as of 12 Nov', brand: 'Harbour Hawks',
  }, 'story'),
  ig('ig4f-cycling-club', 'f4Bold', 'sunshine', 'anton-roboto', 'Cycling club bold post', SP('cycling', 'bike club', 'weekend ride', 'topic:bold'), {
    labels: { lines: 'Ride / Together / Sundays' }, kicker: 'All paces', sub: 'No-drop group rides every Sunday at 8 AM from the town square.', brand: 'Spokes & Co Cycling Club', web: 'spokesco.example', cta: 'Join a ride',
  }),
  pin('pin4f-tennis-tips', 'f4Tips', 'forest', 'oswald-sourcesans', 'Tennis beginner tips pin', SP('tennis', 'tips', 'beginners', 'coaching'), {
    kicker: 'Court notes', head: 'Tennis tips for new players', icon: 'lucide:circle-dot',
    items: ['Split step|Light hop as they hit', 'Watch the ball|All the way onto the strings', 'Racket back early|Prepare before it bounces', 'Follow through|Finish over your shoulder', 'Aim high over the net|Depth beats power', 'Have fun|Rallies before points'],
    brand: 'Greenway Tennis Club', web: 'greenway.example',
  }, 'pinterest'),
  xp('xp4f-sports-day', 'f4Kids', 'sky', 'fredoka-nunito', 'School sports day post', SP('sports day', 'school event', 'races', 'topic:kids', 'topic:education'), {
    kicker: 'Families welcome', head: 'Sports day!', sub: 'Sack race, egg-and-spoon, relays and a parents’ sprint.', date: 'Wed 18 June', time: '1:30 PM', place: 'School field', brand: 'Maple Grove Primary', labels: { art: 'trophy' },
  }),
  li('li4f-corporate-run', 'f4Goal', 'ocean', 'jakarta-jakarta', 'Corporate fun run fundraiser post', SP('fun run', 'corporate challenge', 'fundraising', 'topic:nonprofit'), {
    kicker: 'Team challenge', head: 'Our 5K for the children’s ward', sub: '48 colleagues are running on 12 October.',
    labels: { raised: '$7,350', goal: '$10,000', pct: '73', art: 'icon:lucide:footprints' }, items: ['$25|Colouring kits', '$50|A night of parent stays', '$100|Play specialist hour'], cta: 'Sponsor the team', brand: 'Northline Studio', web: 'giving.example',
  }),

  // nonprofit
  fb('fb4f-food-bank', 'f4Goal', 'coral', 'montserrat-opensans', 'Food bank appeal post', NP('food bank', 'donation drive', 'community', 'winter appeal', 'topic:food'), {
    kicker: 'Winter appeal', head: 'Help us fill 2,000 food parcels', sub: 'Donations stay local and go to families referred by schools and clinics.',
    labels: { raised: '1,280', goal: '2,000 parcels', pct: '64', art: 'icon:lucide:shopping-basket' }, items: ['$10|Breakfast for a week', '$25|A family meal box', '$50|A full parcel'], cta: 'Donate a parcel', brand: 'Riverton Food Bank', web: 'riverfood.example',
  }),
  ig('ig4f-volunteers', 'f4Volunteer', 'emerald', 'montserrat-opensans', 'Volunteers wanted post', NP('volunteer', 'volunteers wanted', 'community', 'get involved'), {
    kicker: 'Get involved', head: 'Volunteers wanted', sub: 'Give two hours a week and make a real difference.', items: ['Warehouse sorting', 'Delivery drivers', 'Reading buddies', 'Event helpers', 'Social media'], date: 'Info evening · Thu 7 PM', place: 'Riverton Community Hall', cta: 'Sign up', labels: { face: 'anton' },
  }),
  st('st4f-volunteer-day', 'f4Volunteer', 'royal', 'jakarta-jakarta', 'Volunteer day story', NP('volunteer day', 'community', 'story', 'helping'), {
    kicker: 'Saturday 16 Nov', head: 'Lend a hand', sub: 'Help us paint the youth centre and plant the new garden.', items: ['Painters', 'Gardeners', 'Lunch crew', 'Photographers'], date: '9 AM – 3 PM', place: 'Eastside Youth Centre', cta: 'Count me in', labels: { art: 'hands' },
  }, 'story'),
  ig('ig4f-charity-fact', 'f4Fact', 'emerald', 'playfair-lato', 'Charity impact fact post', NP('impact', 'annual report', 'donors', 'thank you'), {
    kicker: 'Your impact this year', labels: { pct: '88', big: '88p' }, head: 'of every dollar went straight to our programmes', sub: 'Thank you for trusting us with your gifts.', note: 'Bright Futures Trust annual accounts (fictional example)', brand: 'Bright Futures Trust',
  }, 'ig-portrait'),
  pin('pin4f-ways-to-help', 'f4Tips', 'emerald', 'playfair-lato', 'Ways to help a charity pin', NP('ways to help', 'giving', 'volunteer', 'fundraising ideas'), {
    kicker: 'No gift too small', head: 'Six ways to help this season', icon: 'lucide:hand-heart',
    items: ['Give monthly|Small gifts add up', 'Volunteer an afternoon|Skills you already have', 'Host a bake sale|Cake for a cause', 'Donate unwanted items|To our charity shop', 'Share our posts|Spread the word', 'Ask your employer|Many match donations'],
    brand: 'Bright Futures Trust', web: 'brightfutures.example',
  }, 'pinterest'),
  xp('xp4f-gala-thanks', 'f4Gilded', 'midnight', 'cinzel-garamond', 'Charity gala thank-you post', NP('gala', 'thank you', 'fundraising dinner', 'topic:elegant'), {
    kicker: 'Thank you', head: '$84,000 raised', quote: 'for brighter futures', sub: 'Our winter gala guests, sponsors and volunteers made it possible.', brand: 'Bright Futures Trust',
  }),
  fb('fb4f-coat-drive', 'f4Card', 'sky', 'jakarta-jakarta', 'Winter coat drive post', NP('coat drive', 'donations', 'winter', 'clothing'), {
    kicker: 'Coat drive', head: 'One warm coat can change a winter', sub: 'Drop clean coats, hats and gloves at any of our three points.',
    items: ['Riverton Library', 'Elm Park Café', 'St. Anne’s Hall', 'Until 30 November'], icons: ['lucide:map-pin', 'lucide:map-pin', 'lucide:map-pin', 'lucide:calendar'], brand: 'Warm Hands Riverton', web: 'warmhands.example', labels: { art: 'icon:lucide:shirt' },
  }),
  ig('ig4f-animal-shelter', 'f4Bold', 'coral', 'anton-roboto', 'Animal shelter adoption post', NP('animal shelter', 'adopt', 'pets', 'rescue', 'topic:bold'), {
    labels: { lines: 'Adopt / Don’t / Shop' }, kicker: 'Open day Sat', sub: 'Thirty dogs and cats are waiting to meet you at Paws Haven this weekend.', brand: 'Paws Haven Rescue', web: 'pawshaven.example', cta: 'Meet them',
  }),
  st('st4f-donate-goal', 'f4Goal', 'midnight', 'grotesk-plex', 'Donation goal progress story', NP('donation goal', 'fundraiser', 'progress', 'story'), {
    kicker: 'Clean water appeal', head: 'Three wells for Lakeview villages', sub: 'We are close! Every gift brings safe water nearer.',
    labels: { raised: '$41,200', goal: '$60,000', pct: '69', art: 'icon:lucide:droplet' }, items: ['$30|Water filter', '$120|Hygiene training', '$500|Pump spare parts', '$1,000|Well cap and tap'], cta: 'Give now', brand: 'Clearwater Aid', web: 'clearwater.example',
  }, 'story'),
  li('li4f-nonprofit-hiring', 'f4Swiss', 'slate', 'grotesk-plex', 'Nonprofit job opening post', NP('hiring', 'jobs', 'charity careers', 'topic:minimal', 'topic:business'), {
    labels: { num: '03' }, kicker: 'We’re hiring', head: 'Programme Coordinator, Youth Mentoring', sub: 'Full time, hybrid. Help 300 young people find their path.', items: ['Location|Riverton + remote', 'Apply by|30 November'], brand: 'Bright Futures Trust', web: 'brightfutures.example',
  }),
];
