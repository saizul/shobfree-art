/** W6-K notices (A4 + square posts). All organisations, people and places are fictional. */
import type { Entry } from '../catalog.ts';
import type { Copy } from '../copy.ts';
import { k6, type Tier, type Opt } from './w6k-tags.ts';

const nt = (slug: string, layout: string, th: string, ty: string, title: string, topics: string[], tier: Tier, extra: string[], copy: Copy, o: Opt = {}): Entry =>
  k6('notice', slug, layout, th, ty, title, topics, tier, extra, copy, o);
const SQ = (anim = false): Opt => ({ preset: 'fb-post', ...(anim ? { anim: true } : {}) });

export const W6K_NOTICE: Entry[] = [
  /* ---------- professional: memo (A4) ---------- */
  nt('memo-office', 'k6NtMemo', 'corp', 'itight', 'Office Move Memo Notice', ['business'], 'professional', ['memo', 'office notice', 'staff notice', 'internal memo', 'blue'], {
    brand: 'Brightline Logistics', head: 'Second floor moves to the new wing on 14 April', date: '2 April 2027', labels: { ref: 'Ref. FAC-027', to: 'All second-floor staff', from: 'Facilities team', word: 'Memo', signer: 'Tanya Brooks', signrole: 'Operations Director' },
    body: 'The second floor will move to the new east wing over the weekend of 12–13 April.\n\nPlease label personal items and clear your desk of food and drinks by Friday at three.',
    items: ['Pack crates are available from reception from Wednesday.', 'Your new desk number will be emailed on Thursday.', 'Parking at the east entrance is free during the move week.'], phone: '+1 555 0144', email: 'facilities@brightline.example' }),
  nt('memo-policy', 'k6NtMemo', 'slate', 'schib', 'Policy Update Memo Notice', ['business'], 'professional', ['policy update', 'hr memo', 'workplace notice', 'grey', 'staff'], {
    brand: 'Northline Learning', head: 'Updated hybrid working guidance from 1 May', date: '15 April 2027', labels: { ref: 'HR-2027-08', to: 'All staff', from: 'People team', word: 'Notice', signer: 'Ayesha Khan', signrole: 'People Director' },
    body: 'From 1 May, teams agree their own two office days each week. Tuesdays stay as the shared office day for everyone. Managers will confirm team days by 26 April.',
    items: ['Book desks through the usual app.', 'Equipment for home working can be requested until 30 June.', 'Questions: drop-in sessions every Thursday at noon.'], email: 'people@northline.example', web: 'intranet.northline.example' }),
  nt('memo-it', 'k6NtMemo', 'graphite', 'micro', 'IT Maintenance Memo Notice', ['technology', 'business'], 'professional', ['it notice', 'maintenance', 'system update', 'dark', 'downtime'], {
    brand: 'Stacklane Systems', head: 'Planned email maintenance on Saturday night', date: '8 May 2027', labels: { ref: 'CHG-4471', to: 'Everyone', from: 'IT service desk', word: 'Notice', signer: 'Owen Lake', signrole: 'Service Desk Lead' },
    body: 'Email and calendar will be unavailable from 10 pm Saturday until 2 am Sunday while we move to new servers. Phones and chat are not affected.',
    items: ['Restart your laptop on Monday morning.', 'Mobile mail may ask you to sign in again.', 'Report problems to the service desk.'], phone: '+1 555 0155', email: 'help@stacklane.example' }),
  nt('memo-school', 'k6NtMemo', 'leaf', 'atkin', 'School Parents Memo Notice', ['education'], 'professional', ['school notice', 'parents letter', 'memo', 'green', 'school'], {
    brand: 'Pine Ridge Primary', head: 'Early finish on Friday 23 May', date: '12 May 2027', labels: { ref: 'PRP-NL-31', to: 'Parents and carers', from: 'The school office', word: 'Notice', signer: 'Mrs Helen Ward', signrole: 'Headteacher' },
    body: 'School will close at 1.30 pm on Friday 23 May for staff training. After-school club will run as usual for children who are booked.',
    items: ['Lunch will be served at 12 noon.', 'Please let us know if you need a club place.', 'School reopens on Monday 2 June.'], phone: '+1 555 0118', email: 'office@pineridge.example' }),
  nt('memo-building', 'k6NtMemo', 'stone', 'brico', 'Building Residents Memo Notice', ['real-estate'], 'professional', ['residents notice', 'building management', 'memo', 'neutral', 'apartment'], {
    brand: 'Harbour View Apartments', head: 'Lift servicing on Tuesday 10 June', date: '1 June 2027', labels: { ref: 'HV-0612', to: 'All residents', from: 'Building management', word: 'Notice', signer: 'Marco Ruiz', signrole: 'Building Manager' },
    body: 'The main lift will be out of service from 9 am to 3 pm for its annual safety check. The service lift at the rear will be available for anyone who needs it.',
    items: ['Large deliveries should be rescheduled.', 'Call the concierge for help with shopping.', 'Thank you for your patience.'], phone: '+1 555 0177', email: 'manager@harbourview.example' }),

  /* ---------- modern: tear-off (A4) ---------- */
  nt('tear-tutor', 'k6NtTearoff', 'butter', 'young', 'Tutoring Tear-Off Notice', ['education'], 'premium', ['tear off flyer', 'tutor', 'notice board', 'bulletin board', 'yellow'], {
    kicker: 'Maths tutor', head: 'Friendly maths tutoring', sub: 'Ages 8–16 · exam prep · after school', body: 'Patient, qualified tutor with ten years of classroom experience. One-to-one or small groups at the library study room or online.', date: 'Mon–Thu', time: '4–7 pm', place: 'Maple Street Library', phone: '+1 555 0123', labels: { person: 'Ms Rina Das', tab: 'Maths tutor' } }),
  nt('tear-lost', 'k6NtTearoff', 'coral', 'grand', 'Lost Cat Tear-Off Notice', ['lifestyle'], 'premium', ['lost cat', 'lost pet', 'tear off', 'community notice', 'coral'], {
    kicker: 'Lost cat', head: 'Have you seen Biscuit?', sub: 'Ginger and white · very friendly · blue collar', body: 'Biscuit slipped out on Sunday evening near Elm Street. He is shy with strangers but loves treats. Please check sheds and garages.', date: 'Since Sunday', place: 'Elm Street area', phone: '+1 555 0167', labels: { person: 'Ana', tab: 'Biscuit' } }),
  nt('tear-choir', 'k6NtTearoff', 'lilac', 'fraunces', 'Community Choir Tear-Off Notice', ['music', 'nonprofit'], 'premium', ['choir', 'singers wanted', 'community', 'tear off', 'purple'], {
    kicker: 'Singers wanted', head: 'Join the Lakeview Choir', sub: 'No auditions · all voices welcome', body: 'We sing everything from folk to pop, rehearse once a week and perform twice a year. Tea and biscuits at half time!', date: 'Thursdays', time: '7.30 pm', place: 'St Anne’s Hall', phone: '+1 555 0139', labels: { person: 'June', tab: 'Choir' } }),
  nt('tear-garden', 'k6NtTearoff', 'sage', 'aleo', 'Garden Help Tear-Off Notice', ['nature', 'lifestyle'], 'premium', ['garden help', 'odd jobs', 'tear off', 'green', 'local service'], {
    kicker: 'Garden help', head: 'Hedges, lawns and tidy-ups', sub: 'Reliable local help · fair prices', body: 'Mowing, hedge trimming, weeding and green-waste removal. Regular visits or one-off tidy-ups before you sell or move.', date: 'Any weekday', place: 'Riverton & nearby', phone: '+1 555 0183', labels: { person: 'Sam', tab: 'Garden help' } }),
  nt('tear-swap', 'k6NtTearoff', 'mint', 'rounded', 'Toy Swap Tear-Off Notice', ['kids', 'nonprofit'], 'premium', ['toy swap', 'community event', 'tear off', 'mint', 'families'], {
    kicker: 'Toy swap', head: 'Bring one, take one', sub: 'Free toy and book swap for families', body: 'Bring clean toys, games and books your children have outgrown and swap them for something new to them. Leftovers go to the family centre.', date: 'Saturday 14 June', time: '10 am–12 noon', place: 'Willow Lane Hall', phone: '+1 555 0109', labels: { person: 'Priya', tab: 'Toy swap' } }),

  /* ---------- professional: public notice (A4) ---------- */
  nt('public-road', 'k6NtPublic', 'parchment', 'forum', 'Road Closure Public Notice', ['news', 'business'], 'professional', ['public notice', 'road closure', 'council notice', 'official', 'formal'], {
    brand: 'Riverton Town Council', head: 'Temporary closure of Mill Street for bridge repairs', date: '3 March 2027', labels: { ref: 'Ref. RTC/HW/2027/014', signer: 'Helen Okafor', signrole: 'Head of Highways', crest: 'RTC' },
    body: 'Notice is hereby given that Mill Street, between Station Road and the Old Bridge, will be closed to all vehicles for essential repairs.',
    items: ['The closure applies from 15 March to 30 April 2027, at all hours.', 'Pedestrian access to homes and shops will be kept open at all times.', 'A signed diversion will run via Station Road and Queen’s Way.', 'Emergency vehicles will be given access throughout the works.'], phone: '+1 555 0100', web: 'riverton-council.example' }),
  nt('public-agm', 'k6NtPublic', 'ivory', 'caslon', 'Annual General Meeting Public Notice', ['nonprofit', 'business'], 'professional', ['agm notice', 'annual general meeting', 'members', 'formal', 'ivory'], {
    brand: 'Lakeview Residents Association', head: 'Notice of the Annual General Meeting', date: '1 September 2027', labels: { ref: 'LRA/AGM/27', signer: 'Femi Adebayo', signrole: 'Secretary', crest: 'LRA', word: 'Notice' },
    body: 'Notice is hereby given that the Annual General Meeting will be held at the Lakeview Community Hall on Thursday 25 September 2027 at 7 pm.',
    items: ['To receive the annual report and accounts.', 'To elect officers and committee members for the coming year.', 'To consider any motions received by 11 September.', 'Any other business.'], email: 'secretary@lakeviewra.example' }),
  nt('public-water', 'k6NtPublic', 'ice', 'newsr', 'Water Supply Interruption Public Notice', ['news'], 'professional', ['water notice', 'utility', 'supply interruption', 'public notice', 'blue'], {
    brand: 'Greenhollow Water Cooperative', head: 'Planned interruption to water supply', date: '10 June 2027', labels: { ref: 'GWC/OPS/2027/22', signer: 'Samuel Adeyemi', signrole: 'General Manager', crest: 'GWC' },
    body: 'To connect a new main, the water supply to the streets listed below will be interrupted on Tuesday 17 June 2027 from 9 am to 3 pm.',
    items: ['Affected: Elm Road, Fern Close, Hill Rise and Orchard Way.', 'Please store drinking water before 9 am on the day.', 'Water may look cloudy briefly afterwards; run the cold tap until clear.'], phone: '+1 555 0188', web: 'greenhollowwater.example' }),
  nt('public-planning', 'k6NtPublic', 'pearl', 'marcellus', 'Planning Application Public Notice', ['real-estate', 'news'], 'professional', ['planning notice', 'application', 'consultation', 'public notice', 'white'], {
    brand: 'Bayport Planning Office', head: 'Proposed community garden at Harbour Lane', date: '20 May 2027', labels: { ref: 'App. BPO/2027/0318', signer: 'Milo Grant', signrole: 'Planning Officer', crest: 'BPO', word: 'Planning Notice' },
    body: 'An application has been received to turn the vacant lot at 12 Harbour Lane into a community garden with raised beds, a tool shed and seating.',
    items: ['Plans can be viewed at the town library or online.', 'Comments must be received by 17 June 2027.', 'Please quote the application number in all comments.'], email: 'planning@bayport.example', web: 'bayport-planning.example' }),
  nt('public-hall', 'k6NtPublic', 'emerald', 'gilda', 'Hall Hire Rules Public Notice', ['nonprofit'], 'professional', ['rules notice', 'hall hire', 'terms', 'green and gold', 'formal'], {
    brand: 'Willow Lane Village Hall', head: 'Conditions of hire for all users', date: '1 January 2027', labels: { ref: 'WLVH/2027/01', signer: 'June Ashworth', signrole: 'Hall Secretary', crest: 'WLH', word: 'Notice to Hirers' },
    body: 'All hirers agree to the following conditions when booking the hall. Thank you for helping us keep the hall safe and welcoming for everyone.',
    items: ['Leave the hall clean and tidy, with tables and chairs stacked.', 'Music must end by 11 pm on all days.', 'Fire exits must be kept clear at all times.', 'Report any damage to the secretary the next day.'], phone: '+1 555 0102' }),

  /* ---------- premium: event notice (A4) ---------- */
  nt('event-cleanup', 'k6NtEvent', 'leaf', 'fraunces', 'Park Clean-Up Event Notice', ['nature', 'nonprofit'], 'premium', ['community event', 'clean up day', 'volunteers', 'green', 'park'], {
    kicker: 'Community notice', head: 'Spring clean-up in Elm Park', sub: 'Gloves, bags and coffee provided. Everyone is welcome.', body: 'Join neighbours for a morning of litter picking, path sweeping and bulb planting. Children are welcome with a grown-up. Stay for a picnic lunch afterwards.', time: '10 am – 1 pm', place: 'Elm Park, main gate', phone: '+1 555 0145', labels: { month: 'April', day: '17', extra: 'Gloves and a water bottle', extraL: 'Bring' } }, { ph: 'stocknature' }),
  nt('event-blood', 'k6NtEvent', 'scarlet', 'newsr', 'Blood Donation Session Notice', ['health', 'nonprofit'], 'premium', ['blood donation', 'health notice', 'donor session', 'red', 'community'], {
    kicker: 'Health notice', head: 'Give blood this Thursday', sub: 'One hour of your time can help three people.', body: 'The mobile donor team visits the community hall. Book a slot or simply walk in. Please eat well and drink plenty of water before you come.', time: '9 am – 4 pm', place: 'Lakeview Community Hall', phone: '+1 555 0157', labels: { month: 'May', day: '22', extra: 'Photo ID', extraL: 'Bring' } }, { ph: 'flowers' }),
  nt('event-fire', 'k6NtEvent', 'ink', 'antonio', 'Fire Drill Event Notice', ['business', 'education'], 'premium', ['fire drill', 'safety notice', 'evacuation', 'yellow and black', 'workplace'], {
    kicker: 'Safety notice', head: 'Fire drill on Wednesday morning', sub: 'Please leave by the nearest exit when the alarm sounds.', body: 'The alarm will sound for about two minutes. Do not use the lifts. Wardens in yellow vests will guide you to the assembly point and take a roll call.', time: '11 am', place: 'Assembly point: car park B', email: 'safety@brightline.example', labels: { month: 'June', day: '04', extra: 'Nothing — just walk calmly', extraL: 'Bring' } }, { ph: 'stockbusiness' }),
  nt('event-market', 'k6NtEvent', 'peach', 'young', 'Farmers Market Event Notice', ['food', 'lifestyle'], 'premium', ['farmers market', 'market day', 'local food', 'peach', 'community'], {
    kicker: 'Every first Saturday', head: 'The farmers’ market is back', sub: 'Thirty local stalls, live music and a kids’ corner.', body: 'Fresh bread, vegetables, honey, cheese and flowers from growers within thirty miles. Bring your own bags and come hungry — the soup stall sells out fast.', time: '8 am – 1 pm', place: 'Market Square, Riverton', phone: '+1 555 0193', labels: { month: 'June', day: '07', extra: 'Your own shopping bags', extraL: 'Bring' } }, { ph: 'stockfood' }),
  nt('event-vaccine', 'k6NtEvent', 'ocean', 'atkin', 'Walk-In Clinic Event Notice', ['health'], 'premium', ['clinic notice', 'walk in clinic', 'flu jab', 'health', 'aqua'], {
    kicker: 'Health notice', head: 'Walk-in flu clinic', sub: 'For adults over 65 and children aged 2 to 12.', body: 'No appointment needed. If you feel unwell on the day, please stay at home and come to a later clinic. General information only; ask your doctor about your own health.', time: '9 am – 4 pm', place: 'Bayview Health Centre, room 4', phone: '+1 555 0124', labels: { month: 'Oct', day: '14', extra: 'Your health card', extraL: 'Bring' } }, { ph: 'stockhealth' }),

  /* ---------- premium: closure / hours (A4) ---------- */
  nt('closed-holiday', 'k6NtClosure', 'ivory', 'caslon', 'Holiday Closure Notice', ['business', 'celebration'], 'premium', ['holiday hours', 'closed notice', 'shop notice', 'seasonal', 'ivory'], {
    brand: 'Fernway Coffee', head: 'Closed for the holidays', sub: 'Thank you for a wonderful year. We are taking a short rest.', items: ['24 December|8 am – 2 pm', '25 – 27 December|Closed', '28 – 30 December|9 am – 4 pm', '31 December|8 am – 2 pm', '1 January|Closed'], note: 'Back to normal hours on 2 January', phone: '+1 555 0161', web: 'fernwaycoffee.example', labels: { hoursL: 'Holiday hours' } }),
  nt('closed-new-hours', 'k6NtClosure', 'sage', 'italiana', 'New Opening Hours Notice', ['business', 'beauty'], 'premium', ['opening hours', 'new hours', 'salon notice', 'sage green', 'elegant'], {
    brand: 'Stillwater Spa', head: 'Our new opening hours', sub: 'Later evenings for after-work treatments.', items: ['Monday|Closed', 'Tue – Thu|10 am – 8 pm', 'Friday|10 am – 6 pm', 'Saturday|9 am – 5 pm', 'Sunday|11 am – 4 pm'], note: 'From Tuesday 4 March', phone: '+1 555 0129', web: 'stillwaterspa.example' }),
  nt('closed-refit', 'k6NtClosure', 'rose', 'bellefair', 'Closed for Refurbishment Notice', ['business', 'fashion'], 'premium', ['closed for refurbishment', 'shop refit', 'boutique notice', 'pink', 'reopening'], {
    brand: 'Atelier Rosé', head: 'Closed for a little refresh', sub: 'We are giving the shop a new look and will reopen soon.', items: ['Online shop|Open as usual', 'Collections|From our studio', 'Alterations|Paused until reopening'], note: 'Reopening Saturday 12 April — come and see!', phone: '+1 555 0172', web: 'atelierrose.example', labels: { hoursL: 'Meanwhile' } }),
  nt('closed-bank-holiday', 'k6NtClosure', 'navy', 'marcellus', 'Public Holiday Office Hours Notice', ['business', 'finance'], 'premium', ['bank holiday', 'office hours', 'closure notice', 'navy', 'professional'], {
    brand: 'Summit Advisory LLP', head: 'Public holiday hours', sub: 'Our office will be closed on Monday. Urgent matters only by phone.', items: ['Friday|9 am – 5 pm', 'Saturday|Closed', 'Sunday|Closed', 'Monday|Closed', 'Tuesday|9 am – 5 pm'], note: 'For urgent help call our duty line', phone: '+1 555 0177', web: 'summitadvisory.example' }),
  nt('closed-library', 'k6NtClosure', 'forest', 'fraunces', 'Library Summer Hours Notice', ['education', 'nature'], 'premium', ['library hours', 'summer hours', 'library notice', 'dark green', 'opening times'], {
    brand: 'Maple Street Library', head: 'Summer opening hours', sub: 'Longer Thursdays and a Saturday story time all summer.', items: ['Mon – Wed|10 am – 6 pm', 'Thursday|10 am – 8 pm', 'Friday|10 am – 5 pm', 'Saturday|9 am – 1 pm', 'Sunday|Closed'], note: 'From 1 July to 31 August', phone: '+1 555 0136', web: 'maplestreetlibrary.example' }),

  /* ---------- modern: square alert ---------- */
  nt('sq-alert-closed', 'k6NtSqAlert', 'scarlet', 'itight', 'Closed Today Alert Notice Post', ['business'], 'modern', ['closed today', 'social notice', 'shop update', 'red', 'alert'], {
    kicker: 'Notice', head: 'We are closed today', sub: 'Our team is at the spring trade fair. We will be back tomorrow at 9 am with new stock.', date: 'Monday 12 April', brand: 'Maple & Co.', icon: 'lucide:store' }, SQ(true)),
  nt('sq-alert-delay', 'k6NtSqAlert', 'ink', 'antonio', 'Delivery Delay Alert Notice Post', ['ecommerce', 'business'], 'modern', ['delivery delay', 'shipping update', 'online shop', 'yellow and black', 'alert'], {
    kicker: 'Delivery update', head: 'Orders may take a little longer', sub: 'Heavy snow has slowed couriers this week. Every order will still arrive — thank you for your patience.', date: 'Updated 8 Dec', brand: 'Orbit Supply', icon: 'lucide:truck' }, SQ(true)),
  nt('sq-alert-lost', 'k6NtSqAlert', 'citrus', 'grand', 'Found Keys Alert Notice Post', ['lifestyle'], 'modern', ['lost and found', 'found keys', 'community post', 'yellow', 'notice'], {
    kicker: 'Lost & found', head: 'Found: a set of keys', sub: 'A blue key ring with three keys was found in the park café. Collect it from the counter.', date: 'Found Sat 5 July', brand: 'Pine Ridge Park Café', icon: 'lucide:key-round' }, SQ(true)),
  nt('sq-alert-weather', 'k6NtSqAlert', 'sky', 'jakarta', 'Weather Closure Alert Notice Post', ['education', 'news'], 'modern', ['weather alert', 'school closed', 'snow day', 'blue', 'update'], {
    kicker: 'Weather update', head: 'School closed: snow day', sub: 'Roads around the school are unsafe this morning. Learning packs are on the parent app.', date: 'Thursday 15 Jan', brand: 'Pine Ridge Primary', icon: 'lucide:snowflake' }, SQ()),

  /* ---------- modern: square ticker ---------- */
  nt('sq-ticker-update', 'k6NtSqTicker', 'cobalt', 'archivo', 'Important Update Ticker Notice Post', ['business'], 'modern', ['important update', 'announcement post', 'ticker', 'cobalt', 'bold'], {
    kicker: 'For all members', head: 'New sign-in system from 1 June', sub: 'You will be asked to set a new password the first time you log in.', labels: { word: 'Important update' } }, SQ(true)),
  nt('sq-ticker-price', 'k6NtSqTicker', 'tangerine', 'bigsh', 'Price Change Ticker Notice Post', ['business', 'fitness'], 'modern', ['price change', 'membership fees', 'notice post', 'orange', 'bold'], {
    kicker: 'Members', head: 'Membership fees change in April', sub: 'A small change to cover energy costs. Students and over-65s keep their current price.', labels: { word: 'Please note' } }, SQ(true)),
  nt('sq-ticker-meeting', 'k6NtSqTicker', 'acid', 'grotesk', 'Residents Meeting Ticker Notice Post', ['real-estate', 'nonprofit'], 'modern', ['residents meeting', 'community meeting', 'notice post', 'black and lime', 'ticker'], {
    kicker: 'Thursday · 7 pm · Community hall', head: 'Residents’ meeting this Thursday', sub: 'Share your ideas for the new playground. Tea and biscuits provided.', labels: { word: 'Residents' } }, SQ(true)),
  nt('sq-ticker-recall', 'k6NtSqTicker', 'white', 'inter', 'Product Notice Ticker Post', ['ecommerce'], 'modern', ['product notice', 'customer notice', 'black and white', 'ticker', 'safety'], {
    kicker: 'Customer notice', head: 'Please check your water bottle lid', sub: 'Some lids from batch 2407 may crack. Return it to any store for a free replacement.', labels: { word: 'Customer notice' } }, SQ()),

  /* ---------- modern: square split ---------- */
  nt('sq-split-venue', 'k6NtSqSplit', 'teal', 'league', 'Venue Change Split Notice Post', ['music', 'celebration'], 'modern', ['venue change', 'event update', 'split layout', 'teal', 'notice'], {
    brand: 'Riverside Arts Centre', head: 'The workshop has moved', sub: 'So many of you signed up that we need more space.', items: ['Before|Studio 2', 'Now|Main Hall', 'Time|6.30 pm, as planned'], labels: { word: 'Update' } }, SQ(true)),
  nt('sq-split-hours', 'k6NtSqSplit', 'plum', 'syne', 'New Hours Split Notice Post', ['business', 'food'], 'modern', ['opening hours', 'cafe notice', 'split', 'plum', 'post'], {
    brand: 'Corner Café', head: 'Earlier mornings from Monday', sub: 'Coffee from seven for the early birds.', items: ['Mon–Fri|7 am – 5 pm', 'Saturday|8 am – 4 pm', 'Sunday|9 am – 2 pm'], labels: { word: 'Notice' } }, SQ(true)),
  nt('sq-split-bins', 'k6NtSqSplit', 'leaf', 'funnel', 'Bin Day Change Split Notice Post', ['nature', 'news'], 'modern', ['bin collection', 'recycling day', 'council post', 'green', 'split'], {
    brand: 'Lakeview Council', head: 'Bin day is changing', sub: 'New collection days start next month.', items: ['Rubbish|Tuesday', 'Recycling|Thursday', 'Garden|Every 2nd Friday'], labels: { word: 'Bins' } }, SQ()),
  nt('sq-split-parking', 'k6NtSqSplit', 'stone', 'antonio', 'Car Park Works Split Notice Post', ['real-estate'], 'modern', ['car park closed', 'resurfacing', 'residents', 'grey', 'split'], {
    brand: 'Harbour View Apartments', head: 'Car park resurfacing', sub: 'Please move cars to the street for two days.', items: ['When|12–13 May', 'Move by|8 am on 12 May', 'Permits|Valid on Riverside Road'], labels: { word: 'Parking' } }, SQ()),

  /* ---------- modern: square glass ---------- */
  nt('sq-glass-webinar', 'k6NtSqGlass', 'electric', 'unbound', 'Glass Rescheduled Webinar Notice Post', ['technology', 'marketing'], 'modern', ['rescheduled', 'webinar notice', 'glassmorphism', 'purple', 'online event'], {
    kicker: 'Rescheduled', head: 'The webinar moves to next Tuesday', sub: 'Same link, same speakers — just one week later.', date: 'Tuesday 18 June', time: '6 pm', place: 'Online · link in your inbox' }, SQ(true)),
  nt('sq-glass-outage', 'k6NtSqGlass', 'graphite', 'brico', 'Glass Service Outage Notice Post', ['technology'], 'modern', ['service outage', 'maintenance', 'app update', 'dark glass', 'status'], {
    kicker: 'Maintenance', head: 'Short outage on Sunday night', sub: 'The app will be offline while we upgrade our servers.', date: 'Sunday 9 Nov', time: '1 – 3 am', place: 'App and website' }, SQ(true)),
  nt('sq-glass-class', 'k6NtSqGlass', 'pastel', 'rounded', 'Glass Class Change Notice Post', ['fitness', 'health'], 'modern', ['class change', 'studio notice', 'pastel', 'glass', 'yoga'], {
    kicker: 'Timetable change', head: 'Sunday yoga moves to 10 am', sub: 'A gentler start to the weekend. See you on the mat!', date: 'From 2 March', time: '10 – 11 am', place: 'Studio 1' }, SQ()),
];
