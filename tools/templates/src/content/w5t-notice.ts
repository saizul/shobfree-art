/** W5-T content: notices (A4 + square social). Fictional organisations, people, phones (+1 555 01xx) and sites. */
import type { Entry } from '../catalog.ts';
import { mk, F_NOTICE } from './w5t-tags.ts';

const nt = mk('notice', F_NOTICE, 'a4');
const ns = mk('notice', F_NOTICE, 'fb-post');

export const W5T_NOTICE: Entry[] = [
  // ---------- official ----------
  nt('nt5t-official-council', 't5NtOfficial', 'ivory', 'playfair-lato', 'Formal Public Notice with Stamp', ['politics', 'news'], ['public notice', 'official notice', 'town council', 'formal', 'civic', 'government style'], {
    brand: 'Riverton Town Council', place: 'Town Hall, 1 Market Square, Riverton', date: '4 March 2027', head: 'Temporary closure of Mill Street for bridge repairs',
    body: 'Residents are informed that Mill Street, between Station Road and the Old Bridge, will be closed to all vehicles from 15 March to 30 April 2027 while essential repairs are carried out.\nPedestrian access to homes and shops will be kept open at all times. Signed diversions will be in place via Elm Avenue.\nWe apologise for any inconvenience and thank residents for their patience.',
    name: 'Helen Okafor', role: 'Town Clerk', labels: { ref: 'RTC/2027/031', stamp: 'Riverton Council', icon: 'landmark' }, web: 'riverton.example',
  }),
  nt('nt5t-official-school', 't5NtOfficial', 'sky', 'cinzel-garamond', 'School Official Notice to Parents', ['education'], ['school notice', 'notice to parents', 'principal', 'formal letter', 'school closure', 'official'], {
    brand: 'Greywood Academy', place: '14 Chapel Road, Northgate', date: '18 January 2027', head: 'School closed on Friday 29 January for staff training',
    body: 'Dear parents and guardians, please note that the school will be closed to students on Friday 29 January 2027 for a staff training day.\nThe breakfast club and after-school clubs will not run that day. Classes resume as normal on Monday 1 February.\nThank you for your continued support.',
    name: 'Dr. Martin Hale', role: 'Principal', cta: 'Yours sincerely,', labels: { ref: 'GA/ADM/12', stamp: 'Greywood Academy', icon: 'graduation-cap' }, web: 'greywood.example',
  }),
  nt('nt5t-official-agm', 't5NtOfficial', 'slate', 'jakarta-jakarta', 'Annual General Meeting Notice', ['business'], ['agm notice', 'annual general meeting', 'members meeting', 'association', 'formal notice', 'company'], {
    brand: 'Lakeview Residents Association', place: 'Community Hall, 22 Lake Road, Lakeview', date: '2 May 2027', head: 'Notice of the Annual General Meeting',
    body: 'Notice is hereby given that the Annual General Meeting of the Lakeview Residents Association will be held on Thursday 27 May 2027 at 7:00 pm in the Community Hall.\nThe agenda includes the annual report, the accounts for 2026 and the election of committee members. Nominations must reach the secretary by 17 May.\nAll members are warmly invited to attend.',
    name: 'Grace Lin', role: 'Honorary Secretary', labels: { ref: 'LRA/AGM/27', stamp: 'Lakeview Residents', icon: 'users' }, web: 'lakeviewresidents.example',
  }),
  nt('nt5t-official-office', 't5NtOfficial', 'paper', 'dmserif-dmsans', 'Office Holiday Closure Notice', ['business'], ['office closure', 'holiday notice', 'business hours', 'company notice', 'formal', 'staff'], {
    brand: 'Harbor & Pine Accounting', place: '48 Quay Street, Port Ellery', date: '1 December 2027', head: 'Office closure over the holiday period',
    body: 'Please note that our office will be closed from 24 December 2027 to 2 January 2028 inclusive.\nUrgent matters during this time can be sent to help@harborpine.example and will be answered on our return.\nWe wish all our clients a peaceful holiday season.',
    name: 'Daniel Moreau', role: 'Managing Partner', cta: 'With best wishes,', labels: { ref: 'HP/OPS/88', stamp: 'Harbor & Pine', icon: 'building' }, web: 'harborpine.example',
  }),
  nt('nt5t-official-library', 't5NtOfficial', 'forest', 'notoserif-playfair', 'Library Notice of New Opening Hours', ['education'], ['library notice', 'opening hours', 'public notice', 'community', 'formal', 'announcement'], {
    brand: 'Riverton Public Library', place: '9 Book Lane, Riverton', date: '10 June 2027', head: 'New opening hours from 1 July 2027',
    body: 'From 1 July 2027 the library will open from 9:00 am to 8:00 pm on weekdays and from 10:00 am to 4:00 pm on Saturdays.\nThe library will remain closed on Sundays. Book returns can be made at any time through the drop box by the main door.\nWe look forward to welcoming you.',
    name: 'Amara Singh', role: 'Head Librarian', labels: { ref: 'RPL/27/06', stamp: 'Riverton Library', icon: 'library' }, web: 'rivertonlibrary.example',
  }),
  // ---------- caution ----------
  nt('nt5t-caution-floor', 't5NtCaution', 'paper', 'anton-roboto', 'Caution Wet Floor Sign', ['business'], ['caution sign', 'wet floor', 'safety sign', 'warning', 'cleaning', 'printable sign'], {
    kicker: 'Caution', head: 'Wet floor', sub: 'Floor cleaning in progress. Please walk carefully.', items: ['Use the side corridor while the floor dries|footprints', 'Cleaning finishes at 10:30 am|clock'],
    brand: 'Facilities Team', phone: '+1 555 0140',
  }),
  nt('nt5t-caution-works', 't5NtCaution', 'mono', 'oswald-sourcesans', 'Construction Work Ahead Notice', ['business'], ['construction notice', 'building work', 'hard hat area', 'site safety', 'warning sign', 'contractor'], {
    kicker: 'Site safety', head: 'Work in progress', sub: 'Authorised personnel only beyond this point.', items: ['Hard hats and boots must be worn|hard-hat', 'Visitors report to the site office|clipboard-list', 'Working hours 7 am – 6 pm|clock'],
    brand: 'Ironbridge Builders', phone: '+1 555 0161', labels: { icon: 'construction' },
  }),
  nt('nt5t-caution-power', 't5NtCaution', 'midnight', 'bebas-inter', 'Danger High Voltage Notice', ['business', 'technology'], ['high voltage', 'danger sign', 'electrical safety', 'warning', 'plant room', 'safety notice'], {
    kicker: 'Danger', head: 'High voltage', sub: 'Keep out. Only trained staff may enter.', items: ['Do not touch exposed cables|zap', 'Report faults immediately|phone'],
    brand: 'Lakeview Energy Co-op', phone: '+1 555 0177', labels: { icon: 'zap', triangle: '#f4c430' },
  }),
  nt('nt5t-caution-ice', 't5NtCaution', 'sky', 'montserrat-opensans', 'Slippery Ice Warning Notice', ['nature'], ['ice warning', 'winter safety', 'slippery path', 'caution', 'weather', 'outdoor sign'], {
    kicker: 'Winter warning', head: 'Icy paths', sub: 'Paths may be slippery after frost. Take extra care.', items: ['Use the gritted main entrance|snowflake', 'Hold the handrail on the steps|hand'],
    brand: 'Brookside Campus Services', phone: '+1 555 0118', labels: { icon: 'snowflake' },
  }),
  nt('nt5t-caution-pool', 't5NtCaution', 'ocean', 'anton-roboto', 'Pool Safety Rules Notice', ['fitness', 'kids'], ['pool rules', 'swimming pool', 'no lifeguard', 'safety sign', 'warning', 'leisure centre'], {
    kicker: 'Pool safety', head: 'No lifeguard on duty', sub: 'Swim at your own risk. Children must be supervised.', items: ['No running on the pool deck|footprints', 'No diving in the shallow end|waves-horizontal', 'Shower before entering the pool|shower-head'],
    brand: 'Bayview Leisure Centre', phone: '+1 555 0134', labels: { icon: 'waves-horizontal' },
  }),
  // ---------- change ----------
  nt('nt5t-change-bus', 't5NtChange', 'coral', 'poppins-dmsans', 'Bus Timetable Change Notice', ['news'], ['timetable change', 'bus schedule', 'transport notice', 'service update', 'route change', 'commuters'], {
    kicker: 'Service update', head: 'Route 12 times are changing', sub: 'New weekday times to match the school day.', date: 'Monday 6 September 2027',
    items: ['First bus|6:45 am|6:20 am', 'Every|20 minutes|15 minutes', 'Last bus|10:30 pm|11:15 pm'],
    body: 'We listened to passenger feedback and added more morning services. Weekend times stay the same.', brand: 'Northgate Transit', web: 'northgatetransit.example',
  }),
  nt('nt5t-change-hours', 't5NtChange', 'mint', 'dmserif-dmsans', 'New Opening Hours Notice', ['business', 'food'], ['opening hours', 'store hours', 'new hours', 'shop notice', 'cafe', 'change'], {
    kicker: 'Please note', head: 'Our new opening hours', sub: 'More time for your morning coffee.', date: '1 March 2027',
    items: ['Monday – Friday|8 am – 5 pm|7 am – 6 pm', 'Saturday|9 am – 3 pm|8 am – 4 pm', 'Sunday|Closed|9 am – 2 pm'],
    body: 'Thank you for being part of the Copper Kettle family. See you soon!', brand: 'Copper Kettle Coffee', web: 'copperkettle.example',
  }),
  nt('nt5t-change-venue', 't5NtChange', 'royal', 'montserrat-opensans', 'Venue Change Notice', ['business', 'education'], ['venue change', 'room change', 'event update', 'meeting moved', 'notice', 'location'], {
    kicker: 'Event update', head: 'The workshop has moved', sub: 'Same day, bigger room.', date: 'Thursday 14 October 2027',
    items: ['Room|Studio 2|Main Hall', 'Start|6:00 pm|6:30 pm', 'Floor|Ground floor|First floor'],
    body: 'So many of you signed up that we needed more space. Lifts are available next to reception.', brand: 'Pathway Academy', web: 'pathwayacademy.example',
  }),
  nt('nt5t-change-bins', 't5NtChange', 'forest', 'fredoka-nunito', 'Bin Collection Day Change Notice', ['nature', 'news'], ['bin collection', 'waste collection', 'recycling day', 'council notice', 'schedule change', 'residents'], {
    kicker: 'Residents notice', head: 'Bin day is changing', sub: 'New collection days for Lakeview North.', date: 'Week of 3 May 2027',
    items: ['General waste|Monday|Tuesday', 'Recycling|Thursday|Friday', 'Garden waste|Every 2 weeks|Every week'],
    body: 'Please put bins out by 7 am on your new collection day. Thank you for recycling!', brand: 'Port Ellery Green Streets', web: 'greenstreets.example',
  }),
  nt('nt5t-change-price', 't5NtChange', 'terracotta', 'oswald-sourcesans', 'Membership Price Change Notice', ['fitness', 'business'], ['price change', 'membership fees', 'gym notice', 'pricing update', 'members', 'notice'], {
    kicker: 'Member update', head: 'Membership fees from April', sub: 'A small change, plus new classes for everyone.', date: '1 April 2027',
    items: ['Monthly|$35|$38', 'Annual|$350|$380', 'Students|$25|$25'],
    body: 'Student prices stay the same, and every plan now includes unlimited group classes.', brand: 'Ironside Gym', web: 'ironside.example',
  }),
  // ---------- outage ----------
  nt('nt5t-outage-water', 't5NtOutage', 'ocean', 'jakarta-jakarta', 'Planned Water Outage Notice', ['news'], ['water outage', 'maintenance notice', 'service interruption', 'utility notice', 'residents', 'planned works'], {
    kicker: 'Planned maintenance', brand: 'Clearbrook Water Trust', head: 'Water supply will be off overnight', sub: 'We are replacing a main valve to improve water pressure.', date: 'Tuesday 9 March 2027', time: '10:00 pm – 6:00 am',
    items: ['Fill a jug of drinking water before 10 pm|glass-water', 'Turn off your boiler during the works|thermometer', 'Run the cold tap for a minute afterwards|droplets'],
    labels: { from: '22', to: '6', affected: 'Elm Avenue|Station Road|Mill Street|Old Bridge Lane', icon: 'droplets' }, web: 'clearbrook.example',
  }),
  nt('nt5t-outage-power', 't5NtOutage', 'sunshine', 'montserrat-opensans', 'Planned Power Cut Notice', ['news', 'technology'], ['power cut', 'electricity outage', 'maintenance', 'service notice', 'residents', 'planned works'], {
    kicker: 'Power maintenance', brand: 'Lakeview Energy Co-op', head: 'Short power cut on Sunday', sub: 'Upgrading the substation that feeds your street.', date: 'Sunday 16 May 2027', time: '9:00 am – 1:00 pm',
    items: ['Charge phones and laptops the night before|battery-charging', 'Keep fridge and freezer doors closed|refrigerator', 'Switch off sensitive devices|plug'],
    labels: { from: '9', to: '13', affected: 'Lake Road|Pine Close|Harbour View', icon: 'zap' }, web: 'lakeviewenergy.example',
  }),
  nt('nt5t-outage-wifi', 't5NtOutage', 'midnight', 'grotesk-plex', 'Network Maintenance Notice', ['technology', 'business'], ['it maintenance', 'network outage', 'wifi down', 'system update', 'office notice', 'downtime'], {
    kicker: 'IT notice', brand: 'Bytewise IT', head: 'Network upgrade this Friday night', sub: 'Wi-Fi, email and shared drives will be offline.', date: 'Friday 22 October 2027', time: '8:00 pm – 2:00 am',
    items: ['Save your work and log out before 8 pm|save', 'Leave your laptop plugged in for updates|laptop', 'Call the help desk if anything looks wrong on Monday|phone'],
    labels: { from: '20', to: '2', affected: 'Office Wi-Fi|Email|Shared drives|VPN', icon: 'wifi' }, web: 'bytewise.example',
  }),
  nt('nt5t-outage-lift', 't5NtOutage', 'stone', 'oswald-sourcesans', 'Lift Out of Service Notice', ['real-estate'], ['lift maintenance', 'elevator out of service', 'building notice', 'residents', 'apartment', 'maintenance'], {
    kicker: 'Building maintenance', brand: 'Harbourview Apartments', head: 'Lift B out of service', sub: 'Annual safety inspection and cable replacement.', date: 'Wednesday 2 June 2027', time: '8:00 am – 5:00 pm',
    items: ['Please use Lift A at the north entrance|arrow-right', 'Need help with shopping? Call the concierge|phone', 'Deliveries will be held at reception|package'],
    labels: { from: '8', to: '17', affected: 'Floors 1–12|Car park level', icon: 'wrench' }, phone: '+1 555 0152',
  }),
  nt('nt5t-outage-road', 't5NtOutage', 'crimson', 'anton-roboto', 'Road Closure Notice', ['news'], ['road closure', 'roadworks', 'traffic notice', 'diversion', 'council', 'planned works'], {
    kicker: 'Roadworks', brand: 'Riverton Town Council', head: 'High Street closed for resurfacing', sub: 'Diversions via Elm Avenue and Church Lane.', date: 'Saturday 24 April 2027', time: '6:00 am – 8:00 pm',
    items: ['Allow extra time for your journey|clock', 'Bus stops move to Church Lane|bus', 'Shops stay open: walk in from Market Square|store'],
    labels: { from: '6', to: '20', affected: 'High Street|Market Square entrance|Taxi rank', icon: 'traffic-cone' }, web: 'riverton.example',
  }),
  // ---------- square ----------
  ns('nt5t-square-closed', 't5NtSquare', 'coral', 'poppins-dmsans', 'Shop Closed Today Social Notice', ['business'], ['closed today', 'shop notice', 'social media notice', 'store update', 'announcement', 'facebook'], {
    head: 'We are closed today', body: 'Our team is at the spring trade fair. We will be back tomorrow at 9 am with new stock!', date: 'Monday 12 April', brand: 'Maple & Co.', web: 'mapleandco.example', labels: { icon: 'store' },
  }),
  ns('nt5t-square-delay', 't5NtSquare', 'midnight', 'grotesk-plex', 'Shipping Delay Notice Post', ['ecommerce'], ['shipping delay', 'delivery update', 'customer notice', 'online shop', 'announcement', 'social post'], {
    head: 'Orders may take a little longer', body: 'Due to heavy snow, deliveries this week may arrive one to two days late. Thank you for your patience!', date: 'Updated 8 Dec', brand: 'Orbit Supply', web: 'orbitsupply.example', labels: { icon: 'truck', style: 'frame' },
  }),
  ns('nt5t-square-meeting', 't5NtSquare', 'mint', 'dmserif-dmsans', 'Community Meeting Notice Post', ['nonprofit'], ['community meeting', 'neighbourhood', 'residents', 'social notice', 'town hall', 'announcement'], {
    head: 'Residents meeting this Thursday', body: 'Come and share your ideas for the new playground on Elm Avenue. Tea and biscuits provided.', date: 'Thu 7 pm · Community Hall', brand: 'Lakeview Residents', web: 'lakeviewresidents.example', labels: { icon: 'users' },
  }),
  ns('nt5t-square-lost', 't5NtSquare', 'sunshine', 'anton-roboto', 'Lost Property Notice Post', ['lifestyle'], ['lost and found', 'lost property', 'community notice', 'social post', 'help', 'announcement'], {
    head: 'Found: a set of keys', body: 'A blue key ring with three keys was found in the park car park. Collect it from the cafe counter.', date: 'Found Sat 3 July', brand: 'Pine Ridge Park Cafe', web: 'pineridgecafe.example', labels: { icon: 'key', style: 'frame' },
  }),
  ns('nt5t-square-update', 't5NtSquare', 'royal', 'montserrat-opensans', 'Important Update Social Notice', ['business', 'news'], ['important update', 'company notice', 'policy update', 'announcement', 'social media', 'customers'], {
    head: 'Important update for members', body: 'Our app is moving to a new sign-in system on 1 June. You will be asked to reset your password once.', date: 'From 1 June', brand: 'Penny Wise Club', web: 'pennywise.example', labels: { icon: 'bell-ring', title: 'Update' },
  }),
  // ---------- tiles ----------
  nt('nt5t-tiles-cleanup', 't5NtTiles', 'mint', 'poppins-dmsans', 'Community Clean-up Day Notice', ['nature', 'nonprofit'], ['community notice', 'clean up day', 'volunteers', 'neighbourhood', 'environment', 'bulletin'], {
    kicker: 'Community notice', head: 'Spring clean-up day', sub: 'Help us make Elm Park sparkle. Everyone welcome!',
    items: ['When|Sat 17 April, 10 am – 1 pm|calendar-days', 'Where|Elm Park main gate|map-pin', 'Bring|Gloves and a water bottle|hand'],
    body: 'Bags and litter pickers will be provided. Children are welcome with an adult.\nAfter the clean-up we will share a picnic lunch by the pond. Please tell us if you have any allergies.',
    phone: '+1 555 0123', email: 'hello@elmpark.example', brand: 'Friends of Elm Park', web: 'elmpark.example',
  }),
  nt('nt5t-tiles-firedrill', 't5NtTiles', 'sky', 'jakarta-jakarta', 'Building Fire Drill Notice', ['business'], ['fire drill', 'building notice', 'safety', 'office', 'evacuation', 'staff notice'], {
    kicker: 'Safety notice', head: 'Fire drill on Wednesday', sub: 'The alarm will sound for about two minutes.',
    items: ['When|Wed 9 June, 11:00 am|clock', 'Meet at|Car park B, assembly point 2|map-pin', 'Wardens|Wear your yellow vest|hard-hat'],
    body: 'Please leave by the nearest exit and do not use the lifts. Take your phone, leave everything else.\nWardens will check each floor and report to the assembly point.',
    phone: '+1 555 0109', email: 'facilities@northgatelabs.example', brand: 'Northgate Labs Facilities', web: 'northgatelabs.example', labels: { q: 'Need help evacuating?' },
  }),
  nt('nt5t-tiles-vaccine', 't5NtTiles', 'blush', 'dmserif-dmsans', 'Flu Clinic Notice', ['health'], ['flu clinic', 'health notice', 'clinic', 'walk in', 'community health', 'bulletin'], {
    kicker: 'Health notice', head: 'Walk-in flu clinic', sub: 'Free for adults over 65 and children aged 2 to 10.',
    items: ['When|Every Tuesday in October|calendar-days', 'Where|Calm Harbor Clinic, room 4|map-pin', 'Bring|Your health card|id-card'],
    body: 'No appointment needed. Please arrive ten minutes early and wear a short-sleeved top.\nIf you feel unwell on the day, please rebook for the following week.',
    phone: '+1 555 0182', email: 'clinic@calmharbor.example', brand: 'Calm Harbor Clinic', web: 'calmharbor.example',
  }),
  nt('nt5t-tiles-market', 't5NtTiles', 'terracotta', 'fredoka-nunito', 'Farmers Market Notice', ['food'], ['farmers market', 'market day', 'community notice', 'local food', 'bulletin board', 'weekend'], {
    kicker: 'Every Saturday', head: 'The farmers market is back', sub: 'Fresh bread, local honey and the first strawberries.',
    items: ['When|Saturdays, 8 am – 1 pm|calendar-days', 'Where|Market Square, Riverton|map-pin', 'Bring|A reusable bag|shopping-bag'],
    body: 'More than 30 local growers and makers will be there each week. Live music from 11 am.\nInterested in a stall? Get in touch with the market team.',
    phone: '+1 555 0147', email: 'stalls@rivertonmarket.example', brand: 'Riverton Market', web: 'rivertonmarket.example', labels: { q: 'Want a stall?' },
  }),
  nt('nt5t-tiles-parking', 't5NtTiles', 'slate', 'oswald-sourcesans', 'Car Park Resurfacing Notice', ['real-estate'], ['car park notice', 'parking', 'residents notice', 'maintenance', 'apartment building', 'bulletin'], {
    kicker: 'Residents notice', head: 'Car park resurfacing', sub: 'Please move your car before the works begin.',
    items: ['When|Mon 12 – Wed 14 July|calendar-days', 'Park at|Riverside Road, bays 1–40|map-pin', 'Permits|Show your blue resident permit|ticket'],
    body: 'The car park will be fully closed during the works. Cars left behind may be moved at the owner\'s cost.\nThe new surface will include marked bays and two electric car chargers.',
    phone: '+1 555 0152', email: 'concierge@harbourview.example', brand: 'Harbourview Apartments', web: 'harbourview.example',
  }),
];
