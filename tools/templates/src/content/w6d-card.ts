/**
 * W6-D business cards (front + back). Fictional people and businesses; phones +1 555 01xx, sites *.example.
 * Row: name | role | brand | tagline | short domain | icon | topics | search words.
 */
import type { Entry } from '../catalog.ts';
import { TOWNS } from './w6d-data.ts';
import { entry, F_BC, type Tier } from './w6d-tags.ts';

const PEOPLE = `
Isla Moreau|Founder & Perfumer|Maison Isla|Small-batch fragrances|isla|lucide:flower-2|beauty,elegant|perfume,fragrance,beauty brand
Teodor Vance|Partner|Vance & Hale Law|Corporate and property law|vancehale|lucide:scale|business,elegant|lawyer,attorney,law firm
Celeste Amari|Jewellery Designer|Amari Atelier|Fine jewellery, made to order|amari|lucide:gem|fashion,elegant|jeweller,jewelry,luxury
Rowan Ashby|Private Wealth Advisor|Ashby Private|Long-term wealth planning|ashby|lucide:landmark|finance,elegant|wealth manager,financial advisor,banker
Mirela Costa|Wedding Planner|Costa Occasions|Weddings with calm and care|costa|lucide:heart|celebration,love|wedding planner,events,bridal
Henri Lacroix|Sommelier|Cellar Nine|Wine lists and tastings|cellarnine|lucide:wine|food,elegant|wine,sommelier,restaurant
Saoirse Lynch|Interior Architect|Lynch Studio|Homes with quiet warmth|lynch|lucide:sofa|real-estate,lifestyle|interior designer,architect,home decor
Akira Sato|Head Chef|Kaze Dining|Seasonal tasting menus|kaze|lucide:chef-hat|food|chef,restaurant,fine dining
Elodie Marsh|Florist|Marsh & Bloom|Flowers for every day|marshbloom|lucide:flower-2|lifestyle,nature|florist,flowers,flower shop
Felix Rooney|Architect|Rooney Architects|Low-energy homes|rooney|lucide:pencil-ruler|real-estate,business|architect,architecture,design
Bea Lindholm|Skin Therapist|Lumi Skin Studio|Facials and skin health|lumi|lucide:sparkles|beauty,health|esthetician,skincare,spa
Nikhil Rao|Cardiologist|Riverton Heart Clinic|Specialist heart care|rivheart|lucide:heart-pulse|health|doctor,cardiologist,medical
Ottilie Grey|Gallery Director|Grey Room Gallery|Contemporary art and prints|greyroom|lucide:frame|lifestyle,elegant|art gallery,curator,artist
Lorenzo Bassi|Tailor|Bassi Sartoria|Made-to-measure suits|bassi|lucide:scissors|fashion|tailor,menswear,bespoke
Ines Varga|Boutique Hotel Manager|Hotel Linden|Twelve rooms by the river|linden|lucide:building|travel|hotel,hospitality,boutique hotel
Marcus Bell|Real Estate Broker|Bell & Key Realty|Homes, sold honestly|bellkey|lucide:house|real-estate|realtor,real estate agent,property
Anouk Visser|Ceramic Artist|Visser Clay|Handmade stoneware|visser|lucide:flame|lifestyle|ceramics,pottery,artist
Damian Cole|Barber|Cole & Comb|Cuts, shaves and hot towels|colecomb|lucide:scissors|beauty,fashion|barber,barbershop,grooming
Priya Desai|Financial Planner|Desai Planning|Plain-English money plans|desai|lucide:piggy-bank|finance|financial planner,advisor,accountant
Owen Hart|Software Engineer|Northwind Labs|Reliable backend systems|northwind|lucide:code-xml|technology|developer,engineer,programmer
Lena Fischer|Product Designer|Pebble Product Co.|Calm, useful software|pebble|lucide:pen-tool|technology|ux designer,designer,product
Samuel Okoro|Accountant|Okoro & Partners|Tax, payroll and accounts|okoro|lucide:calculator|finance,business|accountant,bookkeeper,tax
Grace Liu|Marketing Consultant|Brightside Marketing|Campaigns that work|brightside|lucide:megaphone|marketing,business|marketing,consultant,agency
Jonah Price|Project Manager|Stackline Build|Projects delivered on time|stackline|lucide:hard-hat|business|construction,project manager,builder
Mei Chen|Dentist|Smile Lane Dental|Gentle family dentistry|smilelane|lucide:shield-check|health|dentist,dental clinic,medical
Tomasz Wolny|Electrician|Wolny Electrical|Solar, rewires and EV chargers|wolny|lucide:zap|business|electrician,trades,contractor
Hana Yoon|Physiotherapist|Motion Physio|Back to work and sport|motionphysio|lucide:activity|health,fitness|physio,physical therapist,rehab
Carlos Mendes|Logistics Manager|Swift Freight|Same-day regional delivery|swift|lucide:truck|business|logistics,shipping,freight
Ada Nwosu|HR Consultant|People First HR|Policies that feel human|peoplefirst|lucide:users|business|hr,human resources,consultant
Sophie Laurent|Veterinarian|Happy Paws Vets|Calm care for pets|happypaws|lucide:paw-print|health,nature|vet,veterinary,pet clinic
Rafael Ortiz|IT Consultant|Ortiz Tech|Networks, cloud and support|ortiztech|lucide:cpu|technology,business|it support,tech consultant,computer
Leah Brooks|Lawyer|Brooks Family Law|Family law, plainly explained|brookslaw|lucide:scale|business|lawyer,family law,attorney
Victor Hale|Insurance Broker|Hale Cover|Home, car and business cover|halecover|lucide:shield-check|finance,business|insurance,broker,agent
Nadia Farouk|Pharmacist|Corner Pharmacy|Health advice on your street|cornerpharm|lucide:pill|health|pharmacist,pharmacy,chemist
Eli Turner|Personal Trainer|Turner Strength|Stronger, safely|turnerfit|lucide:dumbbell|fitness|personal trainer,gym,coach
Kemi Adebayo|Translator|Kemi Languages|French, English and Yoruba|kemilang|lucide:languages|business,education|translator,interpreter,languages
Paul Brennan|Plumber|Brennan Plumbing|Leaks fixed, boilers fitted|brennanplumb|lucide:wrench|business|plumber,trades,home repair
Julia Novak|Tutor|Novak Tutoring|Maths and science, ages 11–18|novak|lucide:graduation-cap|education|tutor,teacher,education
Rory Byrne|Mortgage Advisor|Keystone Mortgages|Your first home, explained|keystone|lucide:house|finance,real-estate|mortgage,loan officer,advisor
Asha Patel|Event Manager|Gather & Co.|Conferences and launches|gather|lucide:calendar-check|celebration,business|event planner,events,conference
Kai Walker|Creative Director|Studio Kilo|Brands, film and type|kilo|lucide:palette|marketing,bold|creative director,designer,agency
Zara Malik|Content Creator|Zara Makes|Recipes and small rituals|zaramakes|lucide:camera|lifestyle,food|influencer,creator,blogger
Leo Park|Music Producer|Low Tide Sound|Mixing, mastering, scores|lowtide|lucide:headphones|music|music producer,audio,studio
Noor Haddad|Tattoo Artist|Ink & Iron|Fine-line and blackwork|inkiron|lucide:feather|fashion,bold|tattoo,artist,studio
Finn Larsen|Barista & Owner|Larsen Coffee|Roasted on Tuesdays|larsen|lucide:coffee|food|coffee shop,cafe,barista
Maya Rios|Illustrator|Maya Draws|Picture books and murals|mayadraws|lucide:brush|lifestyle,kids|illustrator,artist,freelancer
Theo Grant|Developer|Pixel & Pine|Websites that load fast|pixelpine|lucide:terminal|technology|web developer,freelancer,coder
Yasmin Aziz|Photographer|Aziz Photo|Portraits and weddings|azizphoto|lucide:camera|lifestyle,celebration|photographer,photography,weddings
Bruno Silva|Skate Shop Owner|Grind Supply|Boards, wheels, repairs|grind|lucide:zap|fashion,bold|skate shop,streetwear,retail
Ivy Chen|UX Researcher|Field Notes Research|Interviews that shape products|fieldnotes|lucide:lightbulb|technology|ux researcher,research,design
Dante Rossi|DJ|Rossi Nights|Weddings, clubs and launches|rossinights|lucide:headphones|music,celebration|dj,music,events
Lola Martin|Yoga Teacher|Still Hour Yoga|Small classes, all levels|stillhour|lucide:sun|fitness,health|yoga,wellness,instructor
Omar Said|Startup Founder|Loopwise|Software for small shops|loopwise|lucide:rocket|technology,business|founder,startup,ceo
Hugo Blanc|Copywriter|Blanc Words|Words for brave brands|blanc|lucide:quote|marketing|copywriter,writer,freelancer
Talia Ross|Social Media Manager|Feedline Social|Content that people share|feedline|lucide:sparkles|marketing|social media,manager,content
Ben Archer|Game Audio Designer|Archer Audio|Sound for screens|archeraudio|lucide:mic|music,technology|sound designer,audio,creative
Rhea Kapoor|Data Analyst|Clearline Data|Dashboards that answer questions|clearline|lucide:chart-line|technology,business|data analyst,analytics,consultant
Sven Holm|Bike Mechanic|Holm Cycles|Servicing and custom builds|holmcycles|lucide:bike|fitness,lifestyle|bike shop,mechanic,cycling
Nell Hughes|Life Coach|Nell Hughes Coaching|Clarity for your next step|nellhughes|lucide:compass|lifestyle,motivation|life coach,coach,mentor
Kira Ivanova|Fashion Stylist|Kira Styles|Wardrobes that work|kirastyles|lucide:scissors|fashion|stylist,fashion,personal shopper
Arlo Reed|Architect|Reed Lab|Small buildings, big ideas|reedlab|lucide:pencil-ruler|real-estate,bold|architect,design,studio
Mina Sato|Bakery Owner|Sato Bakehouse|Sourdough and cardamom buns|satobake|lucide:chef-hat|food|bakery,baker,cafe
Gus Wilder|Landscape Gardener|Wilder Gardens|Gardens that grow with you|wilder|lucide:sprout|nature,lifestyle|gardener,landscaping,garden design
Ruth Adeyemi|Nonprofit Director|Open Table Trust|Meals for every neighbour|opentable|lucide:hand-heart|nonprofit|charity,nonprofit,director
Calvin Moss|Real Estate Agent|Harbour Homes|Coastal homes and lets|harbour|lucide:house|real-estate|realtor,estate agent,property
Esme Clarke|Bookshop Owner|Chapter & Verse|New and secondhand books|chapterverse|lucide:book-open|lifestyle,education|bookshop,books,retail
Ilan Ben-David|Cybersecurity Consultant|Bastion Security|Practical security for teams|bastion|lucide:shield-check|technology|cybersecurity,consultant,it
Pia Lund|Midwife|Lund Birth Care|Calm, informed birth support|lundbirth|lucide:baby|health,kids|midwife,doula,healthcare
Tariq Bashir|Driving Instructor|Steady Drive|Patient lessons, first-time passes|steadydrive|lucide:car|education|driving instructor,lessons,teacher
Clara Weiss|Notary Public|Weiss Notary|Documents witnessed and certified|weiss|lucide:stamp|business|notary,legal,documents
`.trim().split('\n');

interface CRow { layout: string; tier: Tier; style: string; words: string[]; combos: string[]; n: number; anim?: number[]; eu?: number[] }
const C = (layout: string, tier: Tier, style: string, words: string, combos: string, n: number, more: Partial<CRow> = {}): CRow => ({ layout, tier, style, words: words.split(','), combos: combos.split(' '), n, ...more });
export const CARD_PLAN: CRow[] = [
  C('d6BcFoil', 'premium', 'Foil Monogram', 'monogram,foil,dark,gold,luxury card', 'noir/cormorant midnight/prata emerald/bodoni oxblood/cormorant', 4, { anim: [0], eu: [2] }),
  C('d6BcLetterpress', 'premium', 'Letterpress', 'letterpress,cream,classic,centered,corner marks', 'navy/cormorant espresso/eb bordeaux/prata forest/spectral', 4, { eu: [1] }),
  C('d6BcMarble', 'premium', 'Marble Vein', 'marble,stone texture,luxury,panel,veins', 'graphite/bodoni sage/cormorant blush/prata navy/dmserif', 4, { eu: [3] }),
  C('d6BcArch', 'premium', 'Arch Window', 'arch,arched,boho,minimal luxury,icon', 'clay/prata sage/dmserif plum/yeseva espresso/cormorant', 4, { eu: [0] }),
  C('d6BcEdge', 'premium', 'Painted Edge', 'edge painted,colour strip,minimal,bold strip,premium paper', 'bordeaux/bodoni forest/libre cobalt/prata navy/spectral', 4, { eu: [2] }),
  C('d6BcBotanic', 'premium', 'Botanical Line', 'botanical,leaf,line art,organic,natural', 'sage/cormorant forest/prata blush/spectral clay/eb', 4, { eu: [1] }),
  C('d6BcGuilloche', 'premium', 'Guilloche Seal', 'guilloche,security pattern,seal,banknote,finance', 'navy/libre emerald/cormorant midnight/prata forest/eb', 4, { eu: [3] }),
  C('d6BcGrid', 'professional', 'Ruled Grid', 'grid,ruled,columns,structured,corporate', 'slate/grotesk teal/sora graphite/urbanist cobalt/redhat', 4, { eu: [2] }),
  C('d6BcSidebar', 'professional', 'Brand Sidebar', 'sidebar,colour panel,logo,two tone,clean', 'navy/sora teal/urbanist plum/outfit forest/grotesk', 4, { eu: [1] }),
  C('d6BcCenter', 'professional', 'Centred Classic', 'centered,symmetrical,classic,simple,divider', 'graphite/libre slate/spectral harbor/vollkorn bordeaux/playfair', 4, { eu: [0] }),
  C('d6BcPhoto', 'professional', 'Portrait Card', 'photo,portrait,round photo,personal brand,headshot', 'teal/sora cobalt/urbanist sage/outfit slate/grotesk', 4, { eu: [3] }),
  C('d6BcDiagonal', 'professional', 'Diagonal Split', 'diagonal,angled,dynamic,two tone,corporate', 'cobalt/grotesk tangerine/sora harbor/redhat slate/urbanist', 4, { eu: [2] }),
  C('d6BcLabel', 'professional', 'Labelled Details', 'labelled,table,data,tidy,consultant', 'graphite/grotesk navy/sora teal/redhat forest/outfit', 4, { eu: [1] }),
  C('d6BcSwiss', 'modern', 'Swiss Initial', 'swiss,big letter,typographic,grid,bold', 'redline/grotesk cobalt/archivo graphite/archivo tangerine/redhat', 4, { anim: [0], eu: [3] }),
  C('d6BcMesh', 'modern', 'Gradient Mesh', 'gradient,mesh,glassmorphism,colorful,y2k', 'lilac/sora teal/outfit plum/urbanist tangerine/redhat', 4, { anim: [1], eu: [2] }),
  C('d6BcBrutal', 'modern', 'Brutal Sticker', 'neo brutalism,outline,hard shadow,sticker,playful', 'lime/archivo tangerine/outfit lilac/archivo blush/redhat', 4, { anim: [2], eu: [0] }),
  C('d6BcTypeWall', 'modern', 'Type Wall', 'repeated type,kinetic,wordmark,pattern,bold type', 'graphite/barlowc lime/archivo redline/abril cobalt/barlowc', 3, { eu: [1] }),
  C('d6BcHalftone', 'modern', 'Halftone Dots', 'halftone,dots,retro print,pop,gradient dots', 'tangerine/grotesk cobalt/outfit plum/redhat', 3, { eu: [2] }),
];

const CARDS: Entry[] = [];
let pi = 0;
for (const row of CARD_PLAN) {
  for (let j = 0; j < row.n; j++) {
    const [name, role, brand, tag, dom, icon, topics, words] = PEOPLE[pi % PEOPLE.length]!.split('|') as [string, string, string, string, string, string, string, string];
    const [tone, type] = row.combos[j % row.combos.length]!.split('/') as [string, string];
    const first = name.split(' ')[0]!.toLowerCase().replace(/[^a-z]/g, '');
    const id = `bc6d-${row.layout.replace('d6Bc', '').toLowerCase()}-${dom}`;
    CARDS.push(entry('business-card', row.eu?.includes(j) ? 'business-card-eu' : 'business-card', F_BC, id, row.layout, `${row.style} ${role} Business Card`,
      topics.split(','), { tier: row.tier, style: row.words, words: words.split(','), tone, type, anim: row.anim?.includes(j) },
      { name, role, brand, sub: tag, phone: `+1 555 01${String((pi * 13 + 7) % 100).padStart(2, '0')}`, email: `${first}@${dom}.example`, web: `${dom}.example`, place: TOWNS[pi % TOWNS.length]!, icon }));
    pi++;
  }
}
export const W6D_CARDS = CARDS;
