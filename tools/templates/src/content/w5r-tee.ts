/** W5-R t-shirt prints (12x16 in, transparent background): 30 static templates. All slogans and names are original. */
import type { Entry } from '../catalog.ts';
import { mk } from './w5r-tags.ts';

const t = mk('tshirt', ['t-shirt design', 'tshirt design', 'tee print', 'shirt graphic', 'merch design', 'apparel print', 'print design'], 'tshirt');

export const W5R_TEE: Entry[] = [
  // ---- r5TeeStamp
  t('ts5r-stamp-goods', 'r5TeeStamp', 'paper', 'alfa-worksans', 'Quality Goods Crate Stamp Tee', ['retro', 'business'], ['crate stamp', 'vintage tee', 'workwear'], { kicker: 'Small batch', head: 'Quality Goods', sub: 'Made by hand · built to last', date: 'Est. 2019' }),
  t('ts5r-stamp-coffee', 'r5TeeStamp', 'terracotta', 'alfa-worksans', 'Coffee Roasters Stamp T-Shirt Print', ['food', 'retro'], ['coffee tee', 'roastery merch', 'stamp'], { kicker: 'Fresh roasted', head: 'Kettle & Co', sub: 'Coffee for slow mornings', date: 'Est. 2016' }),
  t('ts5r-stamp-garden', 'r5TeeStamp', 'forest', 'alfa-worksans', 'Garden Club Stamp Tee Design', ['nature', 'retro'], ['garden tee', 'plant lover', 'stamp'], { kicker: 'Grow your own', head: 'Garden Club', sub: 'Dirt under the nails since day one', date: 'Plot 27' }),
  t('ts5r-stamp-bakery', 'r5TeeStamp', 'coral', 'alfa-worksans', 'Bakery Crew Stamp T-Shirt', ['food', 'business'], ['bakery merch', 'staff shirt', 'stamp'], { kicker: 'Baked at dawn', head: 'Crumb Crew', sub: 'Flour power · daily bread', date: 'Est. 2021' }),
  t('ts5r-stamp-adventure', 'r5TeeStamp', 'slate', 'alfa-worksans', 'Adventure Supply Stamp Tee', ['travel', 'retro'], ['adventure tee', 'outdoor', 'stamp'], { kicker: 'Supply co.', head: 'Go Outside', sub: 'Trails · lakes · campfires', date: 'Since 2015', labels: { hf: 'ultra', hw: '400' } }),
  // ---- r5TeeScene
  t('ts5r-scene-mountains', 'r5TeeScene', 'dusk', 'cormorant-vibes', 'Sunset Mountains Circle Tee', ['travel', 'nature'], ['mountain tee', 'sunset graphic', 'outdoor', 'illustrative'], { head: 'Wild & Free', sub: 'Elevation 2,400 m', labels: { scene: 'mountains' } }),
  t('ts5r-scene-waves', 'r5TeeScene', 'ocean', 'cormorant-vibes', 'Ocean Waves Sunset T-Shirt Design', ['travel', 'nature'], ['surf tee', 'beach graphic', 'illustrative'], { head: 'Salt & Sun', sub: 'Ride the next one', labels: { scene: 'waves' } }),
  t('ts5r-scene-desert', 'r5TeeScene', 'terracotta', 'cormorant-vibes', 'Desert Cactus Sunset Tee', ['travel', 'retro'], ['desert tee', 'cactus graphic', 'illustrative'], { head: 'Stay Sharp', sub: 'Desert road club', labels: { scene: 'cactus' } }),
  t('ts5r-scene-lake', 'r5TeeScene', 'mint', 'cormorant-vibes', 'Lake Camp Sunset Circle Tee', ['nature', 'kids'], ['summer camp tee', 'camp shirt', 'illustrative'], { head: 'Camp Pinecrest', sub: 'Summer 2027 · cabin 4', labels: { scene: 'mountains', hf: 'pacifico', hw: '400' } }),
  t('ts5r-scene-surf', 'r5TeeScene', 'coral', 'cormorant-vibes', 'Retro Surf Club Sunset Tee', ['fitness', 'retro'], ['surf club', 'retro sunset', 'illustrative'], { head: 'Surf Club', sub: 'Dawn patrol members', labels: { scene: 'waves', hf: 'yellowtail', hw: '400' } }),
  // ---- r5TeeList
  t('ts5r-list-things', 'r5TeeList', 'mono', 'grotesk-plex', 'Things I Like Checklist Tee', ['humor', 'minimal'], ['funny tee', 'checklist shirt', 'typographic'], { head: 'Things I like:', sub: 'Introvert club', labels: { items: 'Coffee|My dog|Naps|Small talk' } }),
  t('ts5r-list-weekend', 'r5TeeList', 'sky', 'grotesk-plex', 'Weekend To-Do Checklist T-Shirt', ['humor', 'lifestyle'], ['funny tee', 'weekend shirt', 'typographic'], { head: 'Weekend plans:', sub: 'Do not disturb', labels: { items: 'Sleep in|Pancakes|Read a book|Laundry' } }),
  t('ts5r-list-runner', 'r5TeeList', 'lime', 'grotesk-plex', 'Runner Checklist Tee Design', ['fitness', 'humor'], ['running tee', 'race shirt', 'typographic'], { head: 'Race day:', sub: 'Run club', labels: { items: 'Stretch|Hydrate|Finish|Walk it off' } }),
  t('ts5r-list-teacher', 'r5TeeList', 'candy', 'grotesk-plex', 'Teacher Checklist T-Shirt', ['education', 'humor'], ['teacher tee', 'school shirt', 'typographic'], { head: 'Today I will:', sub: 'Room 12', labels: { items: 'Teach|Inspire|Snack|Sit down' } }),
  t('ts5r-list-chef', 'r5TeeList', 'crimson', 'grotesk-plex', 'Home Chef Checklist Tee', ['food', 'humor'], ['cooking tee', 'chef shirt', 'typographic'], { head: 'Kitchen rules:', sub: 'Home cook', labels: { items: 'Taste it|Season it|Plate it|Wash up' } }),
  // ---- r5TeeDept
  t('ts5r-dept-naps', 'r5TeeDept', 'lavender', 'oswald-sourcesans', 'Department of Naps Seal Tee', ['humor', 'retro'], ['funny tee', 'official seal', 'badge'], { kicker: 'Department of', head: 'Naps', sub: 'Est. after lunch', icon: 'lucide:moon', note: 'Rest is productive' }),
  t('ts5r-dept-coffee', 'r5TeeDept', 'terracotta', 'oswald-sourcesans', 'Coffee Bureau Official Seal T-Shirt', ['food', 'humor'], ['coffee tee', 'official seal', 'badge'], { kicker: 'Bureau of', head: 'Caffeine', sub: 'Open early', icon: 'lucide:coffee', note: 'Second cup approved' }),
  t('ts5r-dept-plants', 'r5TeeDept', 'forest', 'oswald-sourcesans', 'Plant Parent Seal Tee Design', ['nature', 'humor'], ['plant tee', 'official seal', 'badge'], { kicker: 'Society of', head: 'Plant Parents', sub: 'Water weekly', icon: 'lucide:sprout', note: 'Leaf it to us' }),
  t('ts5r-dept-books', 'r5TeeDept', 'sky', 'oswald-sourcesans', 'Book Club Official Seal Tee', ['education', 'retro'], ['book club tee', 'reading shirt', 'badge'], { kicker: 'Ministry of', head: 'Reading', sub: 'One more chapter', icon: 'lucide:book-open', note: 'Late returns forgiven' }),
  t('ts5r-dept-dogs', 'r5TeeDept', 'coral', 'oswald-sourcesans', 'Dog Walkers Union Seal T-Shirt', ['lifestyle', 'humor'], ['dog tee', 'pet lover', 'badge'], { kicker: 'Union of', head: 'Dog Walkers', sub: 'Rain or shine', icon: 'lucide:dog', note: 'Treats in pocket' }),
  // ---- r5TeeChecker
  t('ts5r-check-racing', 'r5TeeChecker', 'crimson', 'anton-roboto', 'Racing Checker Flag Tee', ['fitness', 'retro'], ['racing tee', 'checker flag', 'motorsport style'], { kicker: 'Speedway club', head: 'Full Throttle', sub: 'Lap after lap', date: '2027' }),
  t('ts5r-check-skate', 'r5TeeChecker', 'sunshine', 'anton-roboto', 'Skate Park Checker T-Shirt', ['fitness', 'bold'], ['skate tee', 'checkerboard', 'streetwear'], { kicker: 'Eastside skate park', head: 'Roll With It', sub: 'Since the first ollie', date: 'Est. 2012' }),
  t('ts5r-check-bike', 'r5TeeChecker', 'ocean', 'bebas-inter', 'Bike Race Checker Tee Design', ['fitness', 'travel'], ['cycling tee', 'race shirt', 'checkerboard'], { kicker: 'Hill climb series', head: 'Climb Club', sub: 'Pedal · climb · repeat', date: 'Season 2027' }),
  t('ts5r-check-diner', 'r5TeeChecker', 'coral', 'anton-roboto', 'Retro Diner Checker T-Shirt', ['food', 'retro'], ['diner tee', 'retro', 'checkerboard'], { kicker: 'Route 9 diner', head: 'Fries Club', sub: 'Open late, always', date: 'Since 1987' }),
  t('ts5r-check-kart', 'r5TeeChecker', 'lavender', 'anton-roboto', 'Go-Kart Party Checker Tee', ['kids', 'celebration'], ['kids birthday tee', 'kart party', 'checkerboard'], { kicker: 'Leo’s birthday grand prix', head: 'Pit Crew', sub: 'Lap of honour', date: 'Age 8' }),
  // ---- r5TeeWave
  t('ts5r-wave-hello', 'r5TeeWave', 'candy', 'fredoka-nunito', 'Hello Wavy Echo Text Tee', ['bold', 'retro'], ['retro type', 'echo text', 'typographic'], { head: 'Hello', sub: 'Good vibes only' }),
  t('ts5r-wave-groovy', 'r5TeeWave', 'sunshine', 'fredoka-nunito', 'Groovy Echo Type T-Shirt', ['music', 'retro'], ['70s tee', 'groovy', 'typographic'], { head: 'Groovy', sub: 'Turn it up', labels: { hf: 'shrikhand', hw: '400' } }),
  t('ts5r-wave-calm', 'r5TeeWave', 'mint', 'fredoka-nunito', 'Stay Calm Wavy Echo Tee', ['motivation', 'minimal'], ['calm tee', 'echo text', 'typographic'], { head: 'Breathe', sub: 'In · hold · out' }),
  t('ts5r-wave-summer', 'r5TeeWave', 'coral', 'fredoka-nunito', 'Summer Echo Type Tee Design', ['travel', 'bold'], ['summer tee', 'echo text', 'beach'], { head: 'Summer', sub: 'Long days club', labels: { hf: 'righteous', hw: '400' } }),
  t('ts5r-wave-love', 'r5TeeWave', 'blush', 'fredoka-nunito', 'Love Echo Text T-Shirt', ['love', 'retro'], ['love tee', 'valentine shirt', 'typographic'], { head: 'Love', sub: 'More of it, please', labels: { hf: 'abril-fatface', hw: '400' } }),
];
