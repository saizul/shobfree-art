/** W6-K certificates (A4 landscape). All people and organisations are fictional. */
import type { Entry } from '../catalog.ts';
import type { Copy } from '../copy.ts';
import { k6, type Tier, type Opt } from './w6k-tags.ts';

const ce = (slug: string, layout: string, th: string, ty: string, title: string, topics: string[], tier: Tier, extra: string[], copy: Copy, o: Opt = {}): Entry =>
  k6('certificate', slug, layout, th, ty, title, topics, tier, extra, copy, o);
const P = 'This certificate is proudly presented to';
const A = 'Awarded to';

export const W6K_CERT: Entry[] = [
  /* ---------- premium: gilt ---------- */
  ce('gilt-excellence', 'k6CertGilt', 'midnight', 'caslon', 'Midnight Gilt Certificate of Excellence', ['business', 'elegant'], 'premium', ['excellence award', 'employee award', 'gold', 'formal', 'filigree'], {
    brand: 'Halvorsen & Pike Advisory', head: 'Certificate of Excellence', sub: P, name: 'Eleanor Whitcombe', body: 'In recognition of outstanding leadership and the steady care she brought to every client this year.',
    date: '18 December 2027', items: ['Marcus Halvorsen|Managing Partner', 'Ines Pike|Head of People'], labels: { seal: 'Award;2027;Excellence', no: 'No. HP-2027-014', mono: 'HP' } }),
  ce('gilt-diploma', 'k6CertGilt', 'parchment', 'forum', 'Parchment Gilt Academy Diploma', ['education', 'elegant'], 'premium', ['diploma', 'graduation', 'school diploma', 'academic', 'classic'], {
    brand: 'Ashgrove Preparatory Academy', head: 'Diploma of Graduation', sub: 'Be it known that', name: 'Theodore Lindqvist', body: 'has completed the prescribed course of study and is awarded this diploma with all its honours and privileges.',
    date: '24 June 2027', items: ['Dr Miriam Okafor|Head of School', 'Paul Ventner|Chair of Governors'], labels: { seal: 'Ashgrove;1928;Academy', no: 'Reg. 4471', mono: 'AP' } }),
  ce('gilt-service', 'k6CertGilt', 'emerald', 'marcellus', 'Emerald Long Service Award Certificate', ['business', 'celebration'], 'premium', ['long service', 'years of service', 'anniversary', 'employee recognition', 'green and gold'], {
    brand: 'Greenhollow Water Cooperative', head: 'Twenty Years of Service', sub: 'With gratitude, presented to', name: 'Rosalind Achterberg', body: 'For two decades of dedication to the people and rivers of our valley.',
    date: '2 March 2027', items: ['Samuel Adeyemi|General Manager'], labels: { seal: 'Service;20;Years', mono: 'GW' } }),
  ce('gilt-honour', 'k6CertGilt', 'wine', 'bellefair', 'Burgundy Honour Roll Certificate', ['education', 'elegant'], 'premium', ['honor roll', 'honour roll', 'academic achievement', 'burgundy', 'gold'], {
    brand: 'Kingsmere Grammar School', head: 'Honour Roll', sub: A, name: 'Clementine Ashby', body: 'For achieving distinction in every subject across the autumn and spring terms.',
    date: '9 July 2027', items: ['Margaret Hale|Headteacher', 'Owen Pritchard|Head of Year'], labels: { seal: 'Honour;A+;Roll', mono: 'KG' } }),
  ce('gilt-membership', 'k6CertGilt', 'pearl', 'italiana', 'Pearl Honorary Membership Certificate', ['nonprofit', 'elegant'], 'premium', ['membership certificate', 'honorary member', 'society', 'white and gold', 'minimal luxury'], {
    brand: 'The Meridian Arts Society', head: 'Honorary Membership', sub: 'Conferred upon', name: 'Jonah Whitaker', body: 'For a lifetime of generosity to emerging painters, sculptors and musicians.',
    date: '15 May 2027', items: ['Clara Voss|President', 'Aldo Ferrante|Secretary'], labels: { seal: 'Meridian;Est;Society', mono: 'MS' } }),

  /* ---------- premium: laurel panel ---------- */
  ce('panel-scholar', 'k6CertPanel', 'navy', 'caslon', 'Navy Laurel Scholarship Certificate', ['education', 'elegant'], 'premium', ['scholarship', 'scholar award', 'laurel wreath', 'navy', 'editorial'], {
    brand: 'Northgate Foundation for Learning', head: 'Merit Scholarship', sub: 'Presented to', name: 'Amara Okonkwo', body: 'Selected from a strong field for academic merit, community service and a clear voice in her application essay.',
    date: '1 September 2027', items: ['Dr Henrik Sol|Foundation Director', 'Leah Moss|Selection Chair'], labels: { year: '2027', award: 'Scholar of the year', kicker: 'Northgate Foundation' } }),
  ce('panel-research', 'k6CertPanel', 'forest', 'fraunces', 'Forest Laurel Research Prize Certificate', ['science', 'education'], 'premium', ['research prize', 'science award', 'laurel', 'dark green', 'academic'], {
    brand: 'Fernbridge Institute of Ecology', head: 'Young Researcher Prize', sub: 'Awarded to', name: 'Dr Priya Raman', body: 'For a field study of wetland pollinators that changed how the reserve is managed.',
    date: '22 April 2027', items: ['Prof. Elise Marchetti|Institute Director'], labels: { year: '2027', award: 'Ecology prize', kicker: 'Fernbridge Institute' } }),
  ce('panel-volunteer', 'k6CertPanel', 'clay', 'young', 'Terracotta Volunteer of the Year Certificate', ['nonprofit', 'celebration'], 'premium', ['volunteer award', 'volunteer of the year', 'community', 'terracotta', 'thank you'], {
    brand: 'Riverton Food Share', head: 'Volunteer of the Year', sub: 'With heartfelt thanks to', name: 'Marcus Delgado', body: 'Four hundred hours of sorting, driving and cheerful early mornings for neighbours in need.',
    date: '30 November 2027', items: ['Hannah Brooks|Coordinator', 'Femi Adebayo|Board Chair'], labels: { year: '400', award: 'Hours given', kicker: 'Riverton Food Share' } }),
  ce('panel-sales', 'k6CertPanel', 'noir', 'bellefair', 'Black and Gold Top Performer Certificate', ['business', 'finance'], 'premium', ['sales award', 'top performer', 'employee of the year', 'black and gold', 'luxury'], {
    brand: 'Corvane Private Wealth', head: 'Top Performer', sub: 'Recognising', name: 'Isabella Moreau', body: 'For exceptional client care and the strongest year of growth in the firm’s history.',
    date: '12 January 2028', items: ['Victor Lang|Chief Executive', 'Nadia Farouk|Head of Advisory'], labels: { year: 'No.1', award: 'Advisor of the year', kicker: 'Annual awards' } }),
  ce('panel-music', 'k6CertPanel', 'plum', 'gilda', 'Plum Laurel Music Distinction Certificate', ['music', 'education'], 'premium', ['music certificate', 'recital', 'distinction', 'plum', 'conservatory'], {
    brand: 'Linden Conservatory of Music', head: 'Recital Distinction', sub: 'Awarded to', name: 'Felix Andersson', body: 'For a performance of rare warmth and control at the spring piano recital.',
    date: '18 May 2027', items: ['Maestra Ilse Brandt|Director of Studies'], labels: { year: 'Grade 8', award: 'Piano with distinction', kicker: 'Linden Conservatory' } }),

  /* ---------- premium: botanical arch ---------- */
  ce('arch-yoga', 'k6CertArch', 'sage', 'italiana', 'Sage Arch Yoga Teacher Training Certificate', ['health', 'fitness'], 'premium', ['yoga certificate', 'teacher training', '200 hour', 'botanical', 'sage green'], {
    brand: 'Stillwater Yoga School', head: 'Yoga Teacher Training', sub: 'This certifies that', name: 'Maya Fernandes', body: 'has completed 200 hours of training in asana, breath, anatomy and teaching practice.',
    date: '6 October 2027', items: ['Anouk Devries|Lead Trainer'], labels: {} }),
  ce('arch-floral', 'k6CertArch', 'rose', 'bellefair', 'Dusty Rose Floristry Course Certificate', ['lifestyle', 'nature'], 'premium', ['floristry', 'flower course', 'workshop certificate', 'pink', 'botanical'], {
    brand: 'Petal & Stem Studio', head: 'Certificate of Floristry', sub: 'Presented to', name: 'Olivia Brandt', body: 'for completing the eight-week seasonal floristry course with a final wedding arch design.',
    date: '14 August 2027', items: ['Rosa Linde|Studio Founder'], labels: {} }),
  ce('arch-wellness', 'k6CertArch', 'mint', 'gilda', 'Mint Arch Wellness Coach Certificate', ['health', 'lifestyle'], 'premium', ['wellness coach', 'health coaching', 'certification', 'mint green', 'calm'], {
    brand: 'Greenleaf Wellness Academy', head: 'Certified Wellness Coach', sub: 'Awarded to', name: 'Daniel Okoro', body: 'Having shown skill in habit coaching, nutrition basics and supportive conversation.',
    date: '3 March 2027', items: ['Dr Lena Hart|Programme Lead'], labels: {} }),
  ce('arch-garden', 'k6CertArch', 'butter', 'young', 'Butter Yellow Garden Club Certificate', ['nature', 'lifestyle'], 'premium', ['garden club', 'gardening award', 'allotment', 'yellow', 'botanical'], {
    brand: 'Willow Lane Garden Club', head: 'Best Kept Plot', sub: 'Awarded with pride to', name: 'Arthur Penhaligon', body: 'for the most cared-for allotment of the season, from first seedlings to the harvest table.',
    date: '20 September 2027', items: ['June Ashworth|Club Secretary'], labels: {} }),
  ce('arch-baby', 'k6CertArch', 'pastel', 'fraunces', 'Pastel Arch Baby Swim Certificate', ['kids', 'fitness'], 'premium', ['baby swimming', 'swim certificate', 'kids certificate', 'pastel', 'mint and pink'], {
    brand: 'Little Splashers Swim School', head: 'First Splash Award', sub: 'Well done', name: 'Poppy Henderson', body: 'for floating, kicking and smiling all the way through her first term of lessons.',
    date: '11 July 2027', items: ['Coach Sam Reyes|Swim Teacher'], labels: {} }),

  /* ---------- premium: texture mat ---------- */
  ce('mat-chef', 'k6CertMat', 'ivory', 'caslon', 'Ivory Mat Culinary Masterclass Certificate', ['food', 'education'], 'premium', ['cooking class', 'culinary certificate', 'chef', 'masterclass', 'texture'], {
    brand: 'Olive Grove Cookery School', head: 'Culinary Masterclass', sub: 'This certifies that', name: 'Rafael Moreno', body: 'has completed the advanced pasta and sauces masterclass with distinction.',
    date: '5 May 2027', items: ['Chef Lucia Bianchi|Head Instructor', 'Tom Ellery|School Director'], labels: { tex: 'stocktexture' } }),
  ce('mat-art', 'k6CertMat', 'stone', 'iserif', 'Stone Mat Art Exhibition Certificate', ['education', 'minimal'], 'premium', ['art certificate', 'exhibition', 'artist', 'gallery', 'neutral'], {
    brand: 'Saltmarsh Gallery', head: 'Selected Artist', sub: 'Presented to', name: 'Noor Haddad', body: 'whose work was selected for the open summer exhibition from more than a thousand entries.',
    date: '29 June 2027', items: ['Iris Calloway|Curator', 'Ben Thorne|Gallery Director'], labels: { tex: 'stocktexture' } }),
  ce('mat-coffee', 'k6CertMat', 'kraft', 'young', 'Kraft Mat Barista Course Certificate', ['food', 'business'], 'premium', ['barista certificate', 'coffee course', 'cafe training', 'kraft paper', 'brown'], {
    brand: 'Fernway Coffee Roasters', head: 'Barista Foundations', sub: 'Awarded to', name: 'Leo Martins', body: 'for mastering espresso extraction, milk texture and latte art fundamentals.',
    date: '17 February 2027', items: ['Ama Owusu|Head Roaster'], labels: { tex: 'stocktexture' } }),
  ce('mat-wedding', 'k6CertMat', 'pearl', 'forum', 'Pearl Mat Wedding Keepsake Certificate', ['love', 'celebration'], 'premium', ['wedding certificate', 'marriage keepsake', 'commemorative', 'white', 'keepsake'], {
    brand: 'A keepsake of the day', head: 'Our Wedding Day', sub: 'Joined in marriage at Ashcombe Barn', name: 'Ella & Noah Carter', body: 'Witnessed with love by family and friends on a golden afternoon in June. This keepsake is not a legal document.',
    date: '19 June 2027', items: ['Grace Carter|Witness', 'Daniel Reid|Witness'], labels: { tex: 'stocktexture' } }),
  ce('mat-photo', 'k6CertMat', 'slate', 'syne', 'Slate Mat Photography Award Certificate', ['education', 'travel'], 'premium', ['photography award', 'photo contest', 'winner', 'grey', 'gallery'], {
    brand: 'Coastline Camera Club', head: 'Landscape of the Year', sub: 'First place awarded to', name: 'Tomasz Nowak', body: 'for “Low Tide, First Light”, chosen by the judges for patience and quiet colour.',
    date: '8 November 2027', items: ['Freya Lund|Competition Judge', 'Raj Mehta|Club Chair'], labels: { tex: 'stocktexture' } }),

  /* ---------- premium: foil ---------- */
  ce('foil-gala', 'k6CertFoil', 'noir', 'italiana', 'Black Foil Gala Award Certificate', ['business', 'celebration'], 'premium', ['gala award', 'awards night', 'black and gold', 'foil', 'luxury'], {
    head: 'Innovator of the Year', sub: 'Presented at the Harbour Lights Gala to', name: 'Sienna Albright', body: 'For building the tools that let small makers sell to the world.',
    date: '4 December 2027', items: ['Harbour Lights Awards|Organising Committee', 'Omar Siddiq|Head Judge'], labels: { seal: 'Gala;2027;Winner' } }),
  ce('foil-dean', 'k6CertFoil', 'midnight', 'marcellus', 'Midnight Foil Dean’s List Certificate', ['education', 'elegant'], 'premium', ['deans list', 'university award', 'academic honours', 'navy and gold', 'college'], {
    brand: 'Lakeview University', head: 'Dean’s List', sub: 'In recognition of academic distinction', name: 'Hannah Lindgren', body: 'For placing in the top five per cent of the Faculty of Arts in the autumn semester.',
    date: '15 January 2028', items: ['Prof. David Amari|Dean of Arts'], labels: { seal: 'Dean;A;List' } }),
  ce('foil-sommelier', 'k6CertFoil', 'wine', 'gilda', 'Wine Foil Sommelier Certificate', ['food', 'elegant'], 'premium', ['sommelier', 'wine course', 'tasting', 'burgundy', 'gold foil'], {
    brand: 'The Cellar School', head: 'Certified Sommelier', sub: 'Level two awarded to', name: 'Julien Mercer', body: 'For blind tasting, service and food pairing examined to the highest standard.',
    date: '27 October 2027', items: ['Céline Dumas|Master Instructor', 'Mark Haines|Examiner'], labels: { seal: 'Level;II;Sommelier' } }),
  ce('foil-founder', 'k6CertFoil', 'emerald', 'caslon', 'Emerald Foil Founding Member Certificate', ['nonprofit', 'business'], 'premium', ['founding member', 'membership', 'club certificate', 'green and gold', 'commemorative'], {
    brand: 'The Linden Row Supper Club', head: 'Founding Member', sub: 'This certifies that', name: 'Beatrice Holloway', body: 'was among the first twelve members to gather at the long table on Linden Row.',
    date: '1 March 2027', items: ['Arjun Patel|Founder'], labels: { seal: 'Member;No.7;Founding' } }),
  ce('foil-retire', 'k6CertFoil', 'navy', 'bellefair', 'Navy Foil Retirement Tribute Certificate', ['business', 'celebration'], 'premium', ['retirement certificate', 'farewell', 'tribute', 'thank you', 'navy'], {
    brand: 'Bayport Harbour Authority', head: 'A Career Well Sailed', sub: 'With thanks and best wishes to', name: 'Captain Ruth Calder', body: 'Thirty-one years of safe passage, steady hands and good humour on the water.',
    date: '30 September 2027', items: ['Ian Mackay|Harbour Master'], labels: { seal: 'Thank;31;Years' } }),

  /* ---------- professional: verified course record ---------- */
  ce('corp-data', 'k6CertCorp', 'corp', 'itight', 'Blue Data Analytics Course Certificate', ['technology', 'education'], 'professional', ['course completion', 'online course', 'data analytics', 'verified', 'qr code', 'blue'], {
    brand: 'Northline Learning', head: 'Data Analytics Professional', sub: 'Successfully completed by', name: 'Hannah Lindgren', body: 'A 120-hour programme covering statistics, SQL, dashboards and a capstone project with real data.',
    date: '22 May 2027', items: ['Dr Amit Rao|Academic Director', 'Sara Bell|Head of Programmes'], stats: [{ v: '120 h', l: 'Duration' }, { v: 'Merit', l: 'Grade' }, { v: 'Level 5', l: 'Level' }, { v: 'Online', l: 'Mode' }],
    labels: { kicker: 'Certificate of completion', no: 'ID NL-27-55810', seal: 'Verified;A+;Capstone score', verify: 'Scan to verify' } }),
  ce('corp-safety', 'k6CertCorp', 'slate', 'schib', 'Slate Workplace Safety Training Certificate', ['business', 'health'], 'professional', ['safety training', 'health and safety', 'compliance', 'workplace', 'grey'], {
    brand: 'Ironbridge Safety Services', head: 'Workplace First Aid', sub: 'This confirms that', name: 'Daniel Okoro', body: 'has completed practical first aid and CPR training and is certified for three years.',
    date: '11 April 2027', items: ['Karen Doyle|Lead Instructor'], stats: [{ v: '16 h', l: 'Training' }, { v: 'Pass', l: 'Assessment' }, { v: '3 yrs', l: 'Valid for' }, { v: 'In person', l: 'Mode' }],
    labels: { kicker: 'Training certificate', no: 'Cert. IS-0947', seal: 'Certified;3;Years valid' } }),
  ce('corp-lang', 'k6CertCorp', 'leaf', 'funnel', 'Green Language Proficiency Certificate', ['education', 'travel'], 'professional', ['language certificate', 'spanish', 'proficiency', 'b2', 'green'], {
    brand: 'Eastside Language Lab', head: 'Spanish Proficiency B2', sub: 'Awarded to', name: 'Olivia Brandt', body: 'Demonstrated upper-intermediate reading, writing, listening and speaking in examined tasks.',
    date: '18 August 2027', items: ['Lucía Ortega|Course Director'], stats: [{ v: 'B2', l: 'Level' }, { v: '86%', l: 'Score' }, { v: '90 h', l: 'Tuition' }],
    labels: { kicker: 'Certificate of proficiency', no: 'ELL-B2-2271', seal: 'Level;B2;Upper intermediate' } }),
  ce('corp-cloud', 'k6CertCorp', 'graphite', 'micro', 'Graphite Cloud Engineering Certificate', ['technology', 'business'], 'professional', ['tech certificate', 'cloud', 'engineering', 'dark', 'it training'], {
    brand: 'Stacklane Academy', head: 'Cloud Infrastructure Engineer', sub: 'Certified', name: 'Ravi Menon', body: 'Passed the hands-on assessment in networking, containers, monitoring and cost control.',
    date: '9 March 2027', items: ['Elena Kowal|Chief Learning Officer'], stats: [{ v: '40', l: 'Labs' }, { v: '92%', l: 'Score' }, { v: 'Pro', l: 'Level' }, { v: '2 yrs', l: 'Valid' }],
    labels: { kicker: 'Professional certificate', no: 'SLA-CIE-88213', seal: 'Pro;92;Exam score' } }),
  ce('corp-pm', 'k6CertCorp', 'ice', 'manrope', 'Ice Blue Project Management Certificate', ['business'], 'professional', ['project management', 'course certificate', 'professional development', 'light blue', 'cpd'], {
    brand: 'Keystone Business School', head: 'Project Management Essentials', sub: 'Completed by', name: 'Grace Whitfield', body: 'Planning, risk, budgeting and stakeholder communication, assessed through a live team project.',
    date: '30 June 2027', items: ['Prof. Neil Sanders|Programme Director', 'Ayesha Khan|Registrar'], stats: [{ v: '24', l: 'CPD hours' }, { v: 'Distinction', l: 'Result' }, { v: '6 wks', l: 'Duration' }],
    labels: { kicker: 'Executive education', no: 'KBS-PM-3120', seal: 'CPD;24;Hours' } }),

  /* ---------- professional: colour band ---------- */
  ce('band-employee', 'k6CertBand', 'cobalt', 'jakarta', 'Cobalt Employee of the Month Certificate', ['business'], 'professional', ['employee of the month', 'staff award', 'recognition', 'cobalt blue', 'office'], {
    brand: 'Brightline Logistics', head: 'Employee of the Month', sub: 'Congratulations to', name: 'Marcus Lee', body: 'For keeping every delivery on time through the busiest month of the year.',
    date: '31 October 2027', items: ['Tanya Brooks|Operations Director'], labels: { seal: 'October;No.1;2027' } }),
  ce('band-sport', 'k6CertBand', 'teal', 'antonio', 'Teal Sports Day Winner Certificate', ['fitness', 'kids'], 'professional', ['sports day', 'race winner', 'school sports', 'teal', 'medal'], {
    brand: 'Pine Ridge Primary School', head: 'Sports Day Champion', sub: 'First place in the 200 m sprint', name: 'Zara Ahmed', body: 'Fast feet, a big smile and the best sportsmanship on the field.',
    date: '2 July 2027', items: ['Mr Leon Carter|PE Teacher'], labels: { seal: '1st;200m;Sprint' } }),
  ce('band-training', 'k6CertBand', 'coral', 'funnel', 'Coral Customer Service Training Certificate', ['business'], 'professional', ['customer service', 'staff training', 'completion', 'coral', 'retail'], {
    brand: 'Harbour Home Stores', head: 'Customer Care Training', sub: 'Successfully completed by', name: 'Priya Shah', body: 'Listening, problem solving and the store promise, practised on the shop floor.',
    date: '14 March 2027', items: ['Helen Ward|Training Manager', 'Chris Byrne|Store Manager'], labels: { seal: 'Care;A;Grade' } }),
  ce('band-hackathon', 'k6CertBand', 'electric', 'unbound', 'Electric Hackathon Winner Certificate', ['technology', 'celebration'], 'professional', ['hackathon', 'coding competition', 'winner', 'purple', 'tech event'], {
    brand: 'Build Weekend Riverton', head: 'Best Overall Project', sub: 'Awarded to team', name: 'Night Owls', body: 'For a working app that helps neighbours share tools, built in 48 hours.',
    date: '17 April 2027', items: ['Mina Cho|Head Judge'], labels: { seal: 'Winner;48h;Build' } }),
  ce('band-firstaid', 'k6CertBand', 'scarlet', 'atkin', 'Red First Aid Certificate', ['health', 'education'], 'professional', ['first aid', 'cpr', 'red cross style', 'health training', 'red'], {
    brand: 'Lifeline Training Centre', head: 'Emergency First Aid', sub: 'This certifies that', name: 'Jordan Ellis', body: 'is trained in emergency first aid at work, including CPR and the use of a defibrillator.',
    date: '5 May 2027', items: ['Sophie Grant|Instructor', 'Dr Kamal Ali|Medical Advisor'], labels: { seal: 'Valid;3;Years' } }),

  /* ---------- professional: Swiss grid ---------- */
  ce('grid-design', 'k6CertGrid', 'swiss', 'inter', 'Swiss Grid Design Course Certificate', ['education', 'minimal'], 'professional', ['design course', 'graphic design', 'swiss style', 'red and black', 'grid'], {
    brand: 'Atelier Nord School of Design', head: 'Typography & Grid Systems', sub: 'Completed by', name: 'Lukas Brenner', body: 'A twelve-week studio course in layout, hierarchy and type, finished with a printed booklet.',
    date: '28 May 2027', items: ['Anna Keller|Course Lead', 'Jan Ruegg|Studio Director'], labels: { big: '12', no: 'AN-TG-0412' } }),
  ce('grid-marathon', 'k6CertGrid', 'white', 'archivo', 'Monochrome Marathon Finisher Certificate', ['fitness', 'minimal'], 'professional', ['marathon', 'finisher certificate', 'running', 'race', 'black and white'], {
    brand: 'Riverton City Marathon', head: 'Official Finisher', sub: 'Congratulations', name: 'Jordan Ellis', body: '42.195 km completed in 3:41:07 on a cold, bright morning along the river.',
    date: '19 April 2027', items: ['Riverton Running Club|Race Director'], labels: { big: '42', no: 'Bib 2217' } }),
  ce('grid-code', 'k6CertGrid', 'acid', 'mono', 'Acid Green Coding Bootcamp Certificate', ['technology', 'education'], 'professional', ['coding bootcamp', 'web development', 'developer', 'black and lime', 'tech'], {
    brand: 'Forkline Coding School', head: 'Full-Stack Web Development', sub: 'Graduate', name: 'Ama Owusu', body: 'Sixteen weeks of JavaScript, databases and deployment, with three shipped projects.',
    date: '12 December 2027', items: ['Theo Grant|Lead Mentor'], labels: { big: '16', no: 'FCS-WD-1229' } }),
  ce('grid-arch', 'k6CertGrid', 'stone', 'schib', 'Stone Architecture Award Certificate', ['real-estate', 'minimal'], 'professional', ['architecture award', 'design award', 'neutral', 'grid layout', 'commendation'], {
    brand: 'Bayport Civic Design Review', head: 'Commendation for Design', sub: 'Awarded to', name: 'Studio Ashlar', body: 'For the Harbour Lane library: a quiet building that gives the street back to people.',
    date: '6 November 2027', items: ['Ruth Okafor|Panel Chair', 'Milo Grant|City Architect'], labels: { big: '07', no: 'BCD-2027-07' } }),
  ce('grid-finance', 'k6CertGrid', 'ice', 'itight', 'Ice Blue Financial Literacy Certificate', ['finance', 'education'], 'professional', ['financial literacy', 'money course', 'budgeting', 'blue', 'adult education'], {
    brand: 'Lakeview Community College', head: 'Personal Finance Foundations', sub: 'Completed by', name: 'Grace Whitfield', body: 'Budgeting, saving, credit and planning ahead. General education, not financial advice.',
    date: '10 October 2027', items: ['Mark Ellison|Course Tutor'], labels: { big: '08', no: 'LCC-PF-0881' } }),

  /* ---------- professional: credential column ---------- */
  ce('side-nursing', 'k6CertSide', 'ocean', 'atkin', 'Ocean Nursing CPD Certificate', ['health', 'education'], 'professional', ['nursing', 'cpd certificate', 'continuing education', 'healthcare', 'aqua'], {
    brand: 'Bayview Health Education', head: 'Wound Care Update', sub: 'Attended and completed by', name: 'Maria Santos RN', body: 'Evidence-based wound assessment and dressing selection, with practical skills stations.',
    date: '21 March 2027', items: ['Dr Helen Park|Clinical Educator'], stats: [{ v: '7.5', l: 'CPD hours' }, { v: 'Pass', l: 'Skills check' }, { v: 'Level 2', l: 'Course level' }], labels: { kicker: 'Continuing education' } }),
  ce('side-coach', 'k6CertSide', 'sky', 'jakarta', 'Sky Blue Football Coaching Certificate', ['fitness', 'kids'], 'professional', ['coaching certificate', 'football', 'soccer', 'youth sport', 'blue'], {
    brand: 'Northgate Youth Football League', head: 'Youth Coaching Licence', sub: 'This certifies that', name: 'Coach Sam Reyes', body: 'is licensed to coach under-12 teams, including safeguarding and first aid modules.',
    date: '1 August 2027', items: ['Diane Moss|League Secretary'], stats: [{ v: 'U12', l: 'Licence' }, { v: '30 h', l: 'Training' }, { v: '2029', l: 'Renew by' }], labels: { kicker: 'Coaching licence' } }),
  ce('side-barista', 'k6CertSide', 'mocha', 'young', 'Mocha Latte Art Competition Certificate', ['food', 'celebration'], 'professional', ['latte art', 'barista competition', 'coffee', 'brown', 'runner up'], {
    brand: 'Fernway Coffee Festival', head: 'Latte Art Throwdown', sub: 'Second place awarded to', name: 'Leo Martins', body: 'For a swan in three pours that drew a cheer from the whole room.',
    date: '9 September 2027', items: ['Ama Owusu|Head Judge'], stats: [{ v: '2nd', l: 'Place' }, { v: '9.1', l: 'Judges score' }, { v: '42', l: 'Baristas' }], labels: { kicker: 'Festival award' } }),
  ce('side-reading', 'k6CertSide', 'peach', 'grand', 'Peach Reading Challenge Certificate', ['kids', 'education'], 'professional', ['reading challenge', 'library', 'kids reading', 'peach', 'school'], {
    brand: 'Maple Street Library', head: 'Summer Reading Star', sub: 'Hooray for', name: 'Lily Hawthorne', body: 'who read her way through dragons, detectives and a very long book about bees.',
    date: '29 August 2027', items: ['Mrs Ada Kline|Children’s Librarian'], stats: [{ v: '24', l: 'Books read' }, { v: '3,180', l: 'Pages' }, { v: 'Gold', l: 'Badge' }], labels: { kicker: 'Summer reading' } }),
  ce('side-security', 'k6CertSide', 'steel', 'micro', 'Steel Cybersecurity Awareness Certificate', ['technology', 'business'], 'professional', ['cybersecurity', 'security awareness', 'it training', 'compliance', 'steel blue'], {
    brand: 'Securework Training', head: 'Security Awareness', sub: 'Completed by', name: 'Ines Duarte', body: 'Phishing, passwords, safe devices and how to report an incident quickly.',
    date: '2 February 2027', items: ['Owen Lake|Security Lead'], stats: [{ v: '100%', l: 'Quiz score' }, { v: '4', l: 'Modules' }, { v: '1 yr', l: 'Valid for' }], labels: { kicker: 'Annual training' } }),

  /* ---------- modern: glass on mesh ---------- */
  ce('mesh-webinar', 'k6CertMesh', 'chrome', 'syne', 'Chrome Mesh Webinar Attendance Certificate', ['technology', 'marketing'], 'modern', ['webinar certificate', 'attendance', 'online event', 'glassmorphism', 'lilac'], {
    head: 'Certificate of Attendance', sub: 'Attended the live session', name: 'Kai Nakamura', body: 'Growth Loops for Small Teams — a 90-minute workshop hosted by Pixelfield Studio.',
    date: '12 May 2027', items: ['Pixelfield Studio|Host'], labels: { chip: 'Live workshop' } }, { anim: true }),
  ce('mesh-design', 'k6CertMesh', 'lilac', 'unbound', 'Lilac Mesh UX Design Certificate', ['technology', 'education'], 'modern', ['ux design', 'design course', 'gradient', 'glass', 'purple'], {
    head: 'UX Design Sprint', sub: 'Completed by', name: 'Noor Haddad', body: 'Research, wireframes and a tested prototype in five focused days.',
    date: '25 June 2027', items: ['Lena Fischer|Lead Designer, Formhaus'], labels: { chip: 'Five-day sprint' } }),
  ce('mesh-creator', 'k6CertMesh', 'peach', 'funnel', 'Peach Mesh Creator Course Certificate', ['marketing', 'business'], 'modern', ['content creator', 'social media course', 'gradient', 'peach', 'creator economy'], {
    head: 'Creator Business Bootcamp', sub: 'Proudly completed by', name: 'Ava Thompson', body: 'Planning, filming and pricing your work — four weeks, one finished launch plan.',
    date: '3 April 2027', items: ['Jade Okoye|Course Host'], labels: { chip: 'Graduate' } }),
  ce('mesh-ai', 'k6CertMesh', 'graphite', 'brico', 'Graphite Mesh AI Literacy Certificate', ['technology', 'education'], 'modern', ['ai course', 'machine learning', 'tech certificate', 'dark gradient', 'future skills'], {
    head: 'AI Literacy for Teams', sub: 'Awarded to', name: 'Ravi Menon', body: 'Using assistants safely at work: prompts, privacy, checking answers and knowing the limits.',
    date: '20 November 2027', items: ['Stacklane Academy|Course Provider'], labels: { chip: 'Certified' } }),
  ce('mesh-summer', 'k6CertMesh', 'pastel', 'rounded', 'Pastel Mesh Summer Camp Certificate', ['kids', 'nature'], 'modern', ['summer camp', 'kids certificate', 'camp award', 'pastel', 'gradient'], {
    head: 'Summer Camp Explorer', sub: 'Big cheers for', name: 'Leo Fernandes', body: 'Canoes, campfire songs and the best bug hotel in the whole camp.',
    date: '15 August 2027', items: ['Camp Pinewood|Camp Director'], labels: { chip: 'Explorer badge' } }),

  /* ---------- modern: brutal stamp ---------- */
  ce('brutal-approved', 'k6CertBrutal', 'butter', 'archivo', 'Neo Brutalist Approved Certificate', ['business', 'bold'], 'modern', ['brutalist', 'stamp', 'approved', 'yellow and black', 'bold certificate'], {
    brand: 'Formhaus Studio', head: 'Certified Brand Designer', name: 'Ines Duarte', body: 'Completed the brand identity programme: research, logo, system and launch kit.',
    date: '3 July 2027', items: ['Lena Fischer|Creative Director'], labels: { word: 'CERTIFIED', seal: 'Formhaus;OK;Approved' } }),
  ce('brutal-zine', 'k6CertBrutal', 'tangerine', 'bigsh', 'Orange Brutalist Zine Fair Certificate', ['education', 'bold'], 'modern', ['zine fair', 'print', 'brutalist', 'orange', 'diy'], {
    brand: 'Riverton Zine Fair', head: 'Best Self-Published Zine', name: 'Marlow Quinn', body: 'For “Bus Stops of Riverton”, photocopied with love and folded by hand.',
    date: '11 October 2027', items: ['Zine Fair Collective|Judges'], labels: { word: 'WINNER', seal: 'Zine;No.1;Fair' } }),
  ce('brutal-skate', 'k6CertBrutal', 'acid', 'league', 'Lime Brutalist Skate Course Certificate', ['fitness', 'bold'], 'modern', ['skateboarding', 'skate school', 'youth', 'lime', 'street'], {
    brand: 'Concrete Wave Skate School', head: 'Level 2 Skater', name: 'Mo Akhtar', body: 'Ollies, kick turns and dropping in on the mini ramp — landed and logged.',
    date: '24 May 2027', items: ['Coach Dee Harper|Skate Coach'], labels: { word: 'LEVEL UP', seal: 'Skate;L2;Passed' } }),
  ce('brutal-hack', 'k6CertBrutal', 'white', 'grotesk', 'Mono Brutalist Product Sprint Certificate', ['technology', 'minimal'], 'modern', ['product sprint', 'black and white', 'brutalist', 'startup', 'shipped'], {
    brand: 'Shipyard Labs', head: 'Shipped It: Product Sprint', name: 'Theo Grant', body: 'From blank page to live beta in ten working days, with real users on day nine.',
    date: '6 March 2027', items: ['Mina Cho|Programme Lead'], labels: { word: 'SHIPPED', seal: 'Sprint;10d;Done', card: '#ffffff' } }),
  ce('brutal-bake', 'k6CertBrutal', 'bubble', 'syne', 'Pink Brutalist Bake Off Certificate', ['food', 'bold'], 'modern', ['bake off', 'baking contest', 'pink', 'fun certificate', 'brutalist'], {
    brand: 'Linden Row Street Fair', head: 'Bake Off Champion', name: 'Rosie Adler', body: 'For a rhubarb and custard tart that sold out before noon.',
    date: '13 June 2027', items: ['The Street Fair Team|Judges'], labels: { word: 'CHAMPION', seal: 'Bake;1st;Off' } }),

  /* ---------- modern: orbit ---------- */
  ce('orbit-space', 'k6CertOrbit', 'midnight', 'micro', 'Midnight Orbit Space Camp Certificate', ['science', 'kids'], 'modern', ['space camp', 'astronomy', 'science certificate', 'navy', 'stem'], {
    brand: 'Lakeview Planetarium', head: 'Space Camp Graduate', sub: 'Mission complete for', name: 'Leo Fernandes', body: 'Built a rocket, mapped the Moon and stayed up late to spot Saturn’s rings.',
    date: '9 August 2027', items: ['Dr Ada Kline|Planetarium Director'] }, { anim: true }),
  ce('orbit-science', 'k6CertOrbit', 'ice', 'unbound', 'Ice Orbit Science Fair Certificate', ['science', 'education'], 'modern', ['science fair', 'stem award', 'school science', 'blue', 'orbit'], {
    brand: 'Northgate Schools Science Fair', head: 'First Place, Earth Sciences', sub: 'Awarded to', name: 'Noah Kim', body: 'For a homemade seismograph that recorded every truck on Elm Street.',
    date: '8 March 2027', items: ['Mrs Joy Ade|Fair Coordinator'] }),
  ce('orbit-startup', 'k6CertOrbit', 'electric', 'syne', 'Electric Orbit Startup Accelerator Certificate', ['business', 'technology'], 'modern', ['accelerator', 'startup programme', 'demo day', 'purple', 'founder'], {
    brand: 'Launchpad Bayport', head: 'Accelerator Graduate', sub: 'Cohort 9 founder', name: 'Sienna Albright', body: 'Twelve weeks of mentoring, customer interviews and a confident Demo Day pitch.',
    date: '21 October 2027', items: ['Omar Siddiq|Programme Director'] }),
  ce('orbit-math', 'k6CertOrbit', 'sun', 'atkin', 'Sunny Orbit Maths Olympiad Certificate', ['education', 'kids'], 'modern', ['maths olympiad', 'math competition', 'school award', 'yellow and blue', 'merit'], {
    brand: 'Riverton Maths Circle', head: 'Maths Olympiad Merit', sub: 'Congratulations', name: 'Arjun Patel', body: 'For clever thinking on the hardest problem of the day.',
    date: '15 November 2027', items: ['Ms Rina Das|Maths Circle Lead'] }),
  ce('orbit-volunteer', 'k6CertOrbit', 'teal', 'brico', 'Teal Orbit Mentor Thank You Certificate', ['nonprofit', 'education'], 'modern', ['mentor', 'thank you certificate', 'volunteer', 'teal', 'appreciation'], {
    brand: 'Code Club Bayport', head: 'Mentor of the Term', sub: 'With thanks to', name: 'Fatima Noor', body: 'Every Thursday, patient answers and the best debugging jokes in the room.',
    date: '18 December 2027', items: ['Code Club Bayport|Organisers'] }),
];
