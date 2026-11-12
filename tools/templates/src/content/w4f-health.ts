/** W4-F health & wellness (English). Clinics, pharmacies, wellness tips. No medical claims; all names fictional. */
import type { Entry } from '../catalog.ts';
import { mk } from './w4f-def.ts';

const ig = mk('instagram-post'), fb = mk('facebook-post'), st = mk('story'), pin = mk('pinterest-pin'), xp = mk('x-post'), li = mk('linkedin-post');
const T = (...t: string[]) => ['topic:health', 'health', ...t];

export const W4F_HEALTH_SOCIAL: Entry[] = [
  ig('ig4f-clinic-open', 'f4Card', 'ocean', 'jakarta-jakarta', 'Family clinic opening post', T('clinic', 'doctor', 'opening', 'family care', 'medical'), {
    kicker: 'Now open', head: 'Care for the whole family, close to home', sub: 'Walk-ins welcome six days a week at Riverside Family Clinic.',
    items: ['General check-ups', 'Child health visits', 'Vaccination appointments', 'Same-day bookings'], icons: ['lucide:stethoscope', 'lucide:baby', 'lucide:syringe', 'lucide:calendar-check'],
    brand: 'Riverside Family Clinic', web: 'riversideclinic.example', labels: { art: 'plus' },
  }),
  ig('ig4f-dental-reminder', 'f4Card', 'sky', 'poppins-dmsans', 'Dental check-up reminder post', T('dentist', 'dental', 'reminder', 'smile', 'check-up'), {
    kicker: 'Friendly reminder', head: 'Time for your six-month check-up', sub: 'A quick visit keeps small things small. Book a slot that suits you.',
    items: ['Check-up and clean', 'Gentle care for nervous patients', 'Evening appointments', 'Kids see the dentist free'], icons: ['tabler:mood-happy', 'lucide:heart', 'lucide:moon', 'lucide:baby'],
    brand: 'Brightside Dental', web: 'brightsidedental.example', labels: { art: 'tooth' },
  }, 'ig-portrait'),
  fb('fb4f-pharmacy-hours', 'f4Schedule', 'mint', 'jakarta-jakarta', 'Pharmacy opening hours post', T('pharmacy', 'opening hours', 'chemist', 'schedule'), {
    kicker: 'Corner Street Pharmacy', head: 'Our opening hours', sub: 'Prescriptions ready in 20 minutes on weekdays.',
    items: ['Mon–Fri|Counter ~ 8:00 AM – 8:00 PM|Pharmacist ~ 9:00 AM – 6:00 PM', 'Sat|Counter ~ 9:00 AM – 5:00 PM|Pharmacist ~ 10:00 AM – 2:00 PM', 'Sun|Counter ~ 10:00 AM – 2:00 PM', 'Holidays|Counter ~ 10:00 AM – 1:00 PM'],
    place: '14 Corner Street, Millbrook', phone: '+1 555 0142',
  }),
  fb('fb4f-wellness-tips', 'f4Tips', 'mint', 'poppins-dmsans', 'Daily wellness tips post', T('wellness', 'tips', 'healthy habits', 'self care'), {
    kicker: 'Small habits', head: 'Five easy wellness habits', sub: 'General tips, not medical advice.', icon: 'lucide:leaf',
    items: ['Drink water first thing|Keep a glass by the bed', 'Take a ten-minute walk|After lunch works well', 'Screens off before bed|Give your eyes a rest', 'Stretch every hour|Stand, reach, roll the shoulders', 'Eat a rainbow|Add one more vegetable today'],
    brand: 'Well Week', handle: '@wellweek.example',
  }, 'fb-portrait'),
  ig('ig4f-sleep-tips', 'f4Tips', 'royal', 'jakarta-jakarta', 'Better sleep tips post', T('sleep', 'tips', 'wellness', 'night routine'), {
    kicker: 'Rest well', head: 'A calmer bedtime routine', icon: 'lucide:moon',
    items: ['Same time, every night|Even on weekends', 'Dim the lights|An hour before bed', 'Keep it cool|A slightly cool room helps', 'Write tomorrow down|Then let it go'],
    brand: 'Quiet Hours', handle: '@quiethours.example',
  }),
  st('st4f-pharmacy-services', 'f4Card', 'mint', 'jakarta-jakarta', 'Pharmacy services story', T('pharmacy', 'services', 'story', 'chemist'), {
    kicker: 'At your pharmacy', head: 'More than prescriptions', sub: 'Ask at the counter, no appointment needed for most services.',
    items: ['Blood pressure checks', 'Repeat prescription reminders', 'Travel health advice', 'Free home delivery nearby', 'Private consultation room'], icons: ['lucide:heart-pulse', 'lucide:bell', 'lucide:plane', 'lucide:truck', 'lucide:door-closed'],
    cta: 'Visit us today', brand: 'Corner Street Pharmacy', web: 'cornerstreet.example', labels: { art: 'capsule' },
  }, 'story'),
  st('st4f-hydration', 'f4Tips', 'sky', 'fredoka-nunito', 'Hydration reminder story', T('water', 'hydration', 'tips', 'story', 'wellness'), {
    kicker: 'Sip, sip', head: 'Easy ways to drink more water', icon: 'lucide:glass-water',
    items: ['Carry a bottle|Refill it at lunch', 'Add fruit|Lemon, mint or cucumber', 'Set a nudge|A reminder every two hours', 'Start with a glass|Before your morning coffee', 'Eat water-rich food|Melon, oranges, soups'],
    brand: 'Well Week', handle: '@wellweek.example',
  }, 'story'),
  pin('pin4f-self-care', 'f4Notebook', 'blush', 'poppins-dmsans', 'Weekly self-care checklist pin', T('self care', 'checklist', 'wellness', 'routine', 'printable'), {
    kicker: 'This week', head: 'Self-care checklist', items: ['Call a friend', 'Go to bed 30 minutes earlier', 'Cook one fresh meal', 'Walk somewhere green', 'Read a few pages', 'Clear one small task'],
    sub: 'Tick off what feels good. Skip what doesn’t.', brand: 'Soft Sunday', labels: { done: '2' },
  }, 'pinterest'),
  fb('fb4f-blood-drive', 'f4Goal', 'crimson', 'montserrat-opensans', 'Blood donation drive post', T('blood donation', 'donor drive', 'community', 'topic:nonprofit'), {
    kicker: 'Community blood drive', head: 'Help us reach 200 donors', sub: 'Every donation is checked and handled by trained staff. Bring photo ID.',
    labels: { raised: '124', goal: '200 donors', pct: '62', art: 'heart' }, items: ['45 min|Average visit time', '1 pint|One standard donation', 'Free|Snacks and juice after'],
    cta: 'Book a donor slot', brand: 'Millbrook Community Hall', web: 'donate.example',
  }),
  xp('xp4f-telehealth', 'f4Card', 'slate', 'grotesk-plex', 'Online doctor visit post', T('telehealth', 'online consultation', 'video call', 'clinic'), {
    kicker: 'New service', head: 'See a doctor from your sofa', sub: 'Video appointments for routine questions and follow-ups.',
    items: ['Book online in two minutes', 'Evening slots until 9 PM', 'Notes sent to your inbox'], icons: ['lucide:calendar', 'lucide:clock', 'lucide:mail'],
    brand: 'Riverside Family Clinic', web: 'riversideclinic.example', labels: { art: 'icon:lucide:video' },
  }),
  li('li4f-mental-health', 'f4Tips', 'lavender', 'jakarta-jakarta', 'Workplace mental health post', T('mental health', 'workplace', 'wellbeing', 'tips'), {
    kicker: 'Wellbeing at work', head: 'Four ways teams can check in', icon: 'lucide:messages-square',
    items: ['Ask twice|“How are you, really?”', 'Protect focus time|Fewer meetings on Fridays', 'Share resources|Make support easy to find', 'Lead by example|Take your own breaks'],
    brand: 'Northline Studio', handle: 'northline.example',
  }),
  ig('ig4f-eye-camp', 'f4Card', 'paper', 'dmserif-dmsans', 'Free eye check day post', T('eye test', 'optician', 'free check', 'community'), {
    kicker: 'Saturday 9 AM – 3 PM', head: 'Free eye checks at the library', sub: 'Quick vision screening by qualified optometrists. No booking required.',
    items: ['Vision screening', 'Glasses fitting advice', 'Children welcome', 'Reading glasses donated'], icons: ['lucide:eye', 'lucide:glasses', 'lucide:baby', 'lucide:gift'],
    brand: 'ClearView Opticians', web: 'clearview.example', labels: { art: 'icon:lucide:eye' },
  }),
  st('st4f-first-aid', 'f4Schedule', 'coral', 'montserrat-opensans', 'First aid course schedule story', T('first aid', 'course', 'training', 'cpr', 'topic:education'), {
    kicker: 'Lifesaver Training', head: 'First aid course dates', sub: 'Certificate on completion. Small groups of ten.',
    items: ['Mon|Basics ~ 6–8 PM', 'Wed|CPR practice ~ 6–8 PM', 'Sat|Kids first aid ~ 10 AM–12 PM|Full course ~ 1–5 PM', 'Sun|Refresher ~ 10 AM–12 PM'],
    place: 'Millbrook Community Hall', phone: '+1 555 0167',
  }, 'story'),
  pin('pin4f-healthy-plate', 'f4Tips', 'forest', 'playfair-lato', 'Balanced plate guide pin', T('nutrition', 'healthy eating', 'guide', 'topic:food'), {
    kicker: 'Simple guide', head: 'Build a balanced plate', sub: 'General guidance, adjust for your own needs.', icon: 'lucide:salad',
    items: ['Half vegetables & fruit|Colour and crunch', 'A quarter whole grains|Brown rice, oats, wholemeal', 'A quarter protein|Beans, eggs, fish, chicken', 'Healthy fats|A drizzle of oil, a few nuts', 'Water to drink|Keep sugary drinks for treats', 'Eat slowly|Enjoy every bite'],
    brand: 'Green Fork Kitchen', web: 'greenfork.example',
  }, 'pinterest'),
];
