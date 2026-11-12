/** W4-C resumes (English). Every person, employer, school, phone (+1 555 01xx) and domain (*.example) is fictional. */
import type { Entry } from '../catalog.ts';
import type { Copy, Job } from '../copy.ts';
import { mk } from './w4c-tags.ts';

const rv = mk('resume', ['resume', 'cv', 'curriculum-vitae', 'job-application', 'a4']);
const J = (role: string, org: string, when: string, text: string): Job => ({ role, org, when, text });
const E = (role: string, org: string, when: string, text?: string): Job => ({ role, org, when, ...(text ? { text } : {}) });
const person = (name: string, role: string, slug: string, place: string, phone: string, extra: Partial<Copy>): Copy => ({
  name, role, place, phone, email: `${slug}@mail.example`, web: `${slug}.example`, ...extra,
});

export const W4C_RESUMES: Entry[] = [
  /* ---------- sidebar ---------- */
  rv('cv4c-side-marketing', 'w4cCvSidebar', 'midnight', 'poppins-dmsans', 'Marketing manager resume with sidebar', ['marketing', 'business'], ['marketing-manager', 'professional', 'modern-resume', 'two-column'], person('Olivia Bennett', 'Marketing Manager', 'oliviabennett', 'Riverton', '+1 555 0131', {
    sub: 'Marketing manager with nine years of experience growing consumer brands through content, email and paid social. I like clear goals, honest data and teams that test ideas quickly.',
    jobs: [J('Marketing Manager', 'Copper Kettle Coffee', '2022 – now', 'Grew loyalty members from 8k to 31k in two years • Led a team of four across social, email and in-store • Cut cost per new customer by 28%'), J('Senior Marketing Executive', 'Glow Theory', '2019 – 2022', 'Launched three product lines with influencer programmes • Built the email programme from zero to 60k subscribers'), J('Marketing Assistant', 'Brightwell Foods', '2016 – 2019', 'Coordinated trade shows and retail promotions • Wrote weekly social posts and newsletters')],
    edu: [E('BA Marketing and Communication', 'Northgate University', '2012 – 2016'), E('Digital Marketing Certificate', 'Open Skills Institute', '2020')],
    skills: ['Brand strategy|90', 'Email marketing|85', 'Paid social|80', 'Analytics|75', 'Team leadership|85'], langs: ['English|5', 'Spanish|3'], items: ['Riverton Marketing Award 2025', 'Speaker, Small Brands Summit'],
  })),
  rv('cv4c-side-nurse', 'w4cCvSidebar', 'ocean', 'jakarta-jakarta', 'Registered nurse resume', ['health'], ['nurse', 'healthcare', 'medical', 'hospital'], person('Laura Simmons', 'Registered Nurse, BSN', 'laurasimmons', 'Lakeview County', '+1 555 0161', {
    sub: 'Caring registered nurse with seven years in emergency and home care. Calm under pressure, careful with records and patient with families.',
    jobs: [J('Home Care Nurse', 'Gentle Hands Care', '2023 – now', 'Visit 25 patients a week in their homes • Train family carers in medication and wound care'), J('Emergency Department Nurse', 'Lakeview General Hospital', '2018 – 2023', 'Triage in a 40-bed emergency department • Mentored six new graduate nurses • Helped cut average waiting time by 15 minutes'), J('Nursing Assistant', 'Oakfield Care Home', '2016 – 2018', 'Daily care for 20 residents • Kept clear handover notes')],
    edu: [E('Bachelor of Science in Nursing', 'Harbour Institute of Health', '2014 – 2018'), E('Advanced Life Support', 'Regional Nursing Board', '2024')],
    skills: ['Patient assessment|95', 'Wound care|90', 'Emergency care|85', 'Medical records|85', 'Family education|80'], langs: ['English|5', 'French|2'], items: ['Nurse of the Year, Lakeview 2022', 'CPR instructor'],
  })),
  rv('cv4c-side-dev', 'w4cCvSidebar', 'lime', 'grotesk-plex', 'Software engineer resume (dark sidebar)', ['technology'], ['software-engineer', 'developer', 'it', 'programmer'], person('Arjun Mehta', 'Senior Software Engineer', 'arjunmehta', 'Port Ellery', '+1 555 0177', {
    sub: 'Full-stack engineer who enjoys turning slow, fragile systems into fast, boring ones. Ten years with TypeScript, Python and cloud databases.',
    jobs: [J('Senior Software Engineer', 'Northwind Labs', '2021 – now', 'Led the rewrite of the billing service, cutting errors by 70% • Mentor four engineers • Introduced weekly design reviews'), J('Software Engineer', 'Paylane', '2017 – 2021', 'Built the payments dashboard used by 9,000 shops • Reduced page load from 4 s to 1.2 s'), J('Junior Developer', 'Bytefix', '2015 – 2017', 'Built internal tools for the support team • Wrote automated tests for legacy code')],
    edu: [E('BSc Computer Science', 'Riverton Technical University', '2011 – 2015', 'First class honours')],
    skills: ['TypeScript|95', 'Python|85', 'PostgreSQL|85', 'Cloud infrastructure|80', 'System design|85', 'Testing|90'], langs: ['English|5', 'Hindi|5', 'German|2'], items: ['Open-source maintainer, 2 libraries', 'Cloud architect certificate'],
  })),
  rv('cv4c-side-teacher', 'w4cCvSidebar', 'forest', 'dmserif-dmsans', 'Teacher resume with sidebar', ['education'], ['teacher', 'school', 'educator', 'primary-school'], person('Grace Okafor', 'Secondary Science Teacher', 'graceokafor', 'Northgate', '+1 555 0125', {
    sub: 'Science teacher who makes physics and chemistry hands-on. Eight years teaching ages 11–18, with a strong record in exam results and after-school clubs.',
    jobs: [J('Head of Science', 'Northgate High School', '2022 – now', 'Lead a department of seven teachers • Raised top grades in physics by 18% • Started the girls-in-STEM club'), J('Science Teacher', 'Riverside Academy', '2017 – 2022', 'Taught biology, chemistry and physics to 180 students a year • Organised the annual science fair'), J('Private Tutor', 'Clear Steps Tutoring', '2015 – 2017', 'One-to-one maths and physics tutoring')],
    edu: [E('MEd Science Education', 'Northgate University', '2016 – 2017'), E('BSc Physics', 'Harbour Institute', '2012 – 2015')],
    skills: ['Lesson planning|95', 'Lab safety|90', 'Classroom management|90', 'Exam preparation|85', 'Mentoring|80'], langs: ['English|5', 'Yoruba|4'], items: ['Teaching Excellence Award 2024'],
  })),
  rv('cv4c-side-accountant', 'w4cCvSidebar', 'slate', 'oswald-sourcesans', 'Accountant resume', ['finance', 'business'], ['accountant', 'finance', 'cpa', 'bookkeeping'], person('Daniel Whitford', 'Chartered Accountant', 'danielwhitford', 'Harbor Street, Riverton', '+1 555 0181', {
    sub: 'Accountant with twelve years in audit and small-business advisory. I help owners understand their numbers and plan with confidence.',
    jobs: [J('Founder & Consultant', 'Whitford Advisory', '2020 – now', 'Advise 60 small businesses on tax, payroll and cash flow • Built a monthly reporting pack clients actually read'), J('Audit Manager', 'Calder & Price', '2014 – 2020', 'Managed audits for 25 clients in retail and logistics • Trained 10 junior auditors'), J('Audit Associate', 'Calder & Price', '2011 – 2014', 'Testing, reconciliations and reporting')],
    edu: [E('Chartered Accountant (CPA)', 'Institute of Accountants', '2014'), E('BCom Accounting', 'Riverton University', '2007 – 2011')],
    skills: ['Financial reporting|95', 'Tax planning|90', 'Audit|90', 'Spreadsheets|95', 'Client advisory|85'], langs: ['English|5'], items: ['Small Business Advisor of the Year 2023'],
  })),
  rv('cv4c-side-designer', 'w4cCvSidebar', 'candy', 'montserrat-opensans', 'Graphic designer resume', ['marketing', 'bold'], ['graphic-designer', 'creative', 'design', 'branding'], person('Nora Ellis', 'Brand & Graphic Designer', 'noraellis', 'Riverton', '+1 555 0111', {
    sub: 'Designer with a love for clear type and bold colour. I create brand identities, packaging and campaigns for independent businesses.',
    jobs: [J('Freelance Brand Designer', 'Nora Ellis Design', '2021 – now', 'Delivered 40+ brand identities for cafés, shops and studios • Designed packaging for two award-winning product launches'), J('Senior Designer', 'Loudhouse Agency', '2017 – 2021', 'Led design on campaigns for 12 retail clients • Built the agency’s design system'), J('Junior Designer', 'Inkwell Print Co.', '2015 – 2017', 'Print layouts, signs and menus')],
    edu: [E('BA Graphic Design', 'Riverton School of Art', '2011 – 2015')],
    skills: ['Brand identity|95', 'Typography|90', 'Packaging|85', 'Illustration|75', 'Motion basics|65'], langs: ['English|5', 'Italian|3'], items: ['Shortlisted, Packaging Design Awards 2024', 'Guest lecturer, School of Art'],
  })),

  /* ---------- headline ---------- */
  rv('cv4c-head-pm', 'w4cCvHeadline', 'paper', 'dmserif-dmsans', 'Product manager resume, bold name', ['technology', 'business'], ['product-manager', 'tech', 'professional', 'two-column'], person('Hannah Pierce', 'Senior Product Manager', 'hannahpierce', 'Riverton', '+1 555 0146', {
    sub: 'Product manager who ships small, steady improvements that add up. Eight years in SaaS, from early-stage start-ups to teams of 200.',
    jobs: [J('Senior Product Manager', 'Notewell', '2022 – now', 'Own search and organisation for 210k monthly users • Shipped smart folders, raising weekly retention by 9% • Run monthly customer interviews'), J('Product Manager', 'Paylane', '2019 – 2022', 'Launched invoices and recurring billing • Worked with 3 engineering squads'), J('Business Analyst', 'Harbor Supply Co.', '2016 – 2019', 'Mapped warehouse processes and wrote requirements for new tools')],
    edu: [E('MBA', 'Northgate Business School', '2018 – 2019'), E('BSc Economics', 'Riverton University', '2012 – 2016')],
    skills: ['Product discovery|90', 'Roadmapping|90', 'Data analysis|80', 'User research|85', 'Stakeholder communication|90'], langs: ['English|5', 'Japanese|2'], items: ['Product Leaders 30 under 35'],
  })),
  rv('cv4c-head-chef', 'w4cCvHeadline', 'terracotta', 'playfair-lato', 'Chef resume', ['food'], ['chef', 'cook', 'restaurant', 'hospitality'], person('Marco Bellini', 'Head Chef', 'marcobellini', 'Port Ellery', '+1 555 0123', {
    sub: 'Chef with fifteen years in busy city kitchens. I cook seasonal food, run calm kitchens and keep food costs under control.',
    jobs: [J('Head Chef', 'Table & Ember', '2021 – now', 'Created a seasonal menu changed four times a year • Lead a team of 11 • Kept food cost at 29%'), J('Sous Chef', 'The Linden House', '2016 – 2021', 'Ran service for 120 covers a night • Trained apprentices in butchery and pastry'), J('Chef de Partie', 'Harbour Grill', '2011 – 2016', 'Grill and fish sections')],
    edu: [E('Diploma in Culinary Arts', 'Coastal Cooking School', '2009 – 2011'), E('Food Safety Level 3', 'Regional Health Board', '2023')],
    skills: ['Menu development|95', 'Kitchen leadership|90', 'Food costing|85', 'Butchery|80', 'Pastry|70'], langs: ['Italian|5', 'English|5'], items: ['Best New Restaurant, Port Ellery 2022'],
  })),
  rv('cv4c-head-architect', 'w4cCvHeadline', 'mono', 'grotesk-plex', 'Architect resume, minimal black and white', ['real-estate', 'minimal'], ['architect', 'architecture', 'design', 'monochrome'], person('Henrik Dahl', 'Principal Architect', 'henrikdahl', 'Riverton', '+1 555 0109', {
    sub: 'Architect focused on bright, low-energy homes and schools. Licensed for 14 years, with projects from small extensions to a 600-pupil school.',
    jobs: [J('Principal Architect', 'Dahl Studio', '2018 – now', 'Lead a studio of six • Designed 30 homes and 2 schools • Riverbank School won a regional design award'), J('Project Architect', 'Brightline Architects', '2012 – 2018', 'Delivered a library and two housing projects • Managed budgets up to $12M'), J('Architectural Assistant', 'Calder Partnership', '2009 – 2012', 'Drawings, models and planning applications')],
    edu: [E('Master of Architecture', 'Northgate University', '2007 – 2009'), E('BA Architecture', 'Northgate University', '2004 – 2007')],
    skills: ['Concept design|95', 'Passive house|90', 'Project delivery|85', '3D modelling|85', 'Client relations|90'], langs: ['Danish|5', 'English|5'], items: ['Regional Design Award 2025', 'Passive House certified designer'],
  })),
  rv('cv4c-head-sales', 'w4cCvHeadline', 'coral', 'montserrat-opensans', 'Sales executive resume', ['business', 'marketing'], ['sales', 'account-manager', 'b2b', 'business-development'], person('Sofia Marquez', 'Account Director', 'sofiamarquez', 'Northgate', '+1 555 0151', {
    sub: 'Sales leader who wins long-term clients by listening first. Consistently above target for six years in B2B services.',
    jobs: [J('Account Director', 'Loudhouse Agency', '2021 – now', 'Grew client revenue from $1.8M to $3.4M • Kept 95% of clients year on year'), J('Senior Account Manager', 'Bluefin Freight', '2017 – 2021', 'Managed 40 logistics accounts • 128% of target in 2020'), J('Sales Representative', 'Harbor Supply Co.', '2014 – 2017', 'Opened 60 new retail accounts')],
    edu: [E('BA Business Administration', 'Lakeview College', '2010 – 2014')],
    skills: ['Negotiation|90', 'Account planning|90', 'CRM tools|85', 'Presentations|90', 'Coaching|80'], langs: ['English|5', 'Spanish|5', 'Portuguese|3'], items: ['President’s Club 2019, 2020, 2023'],
  })),
  rv('cv4c-head-writer', 'w4cCvHeadline', 'ivory', 'cormorant-vibes', 'Writer and editor resume', ['education', 'elegant'], ['writer', 'editor', 'journalist', 'content'], person('James Corwin', 'Writer & Editor', 'jamescorwin', 'Riverton', '+1 555 0184', {
    sub: 'Editor and writer with a decade in magazines and books. I make long, complicated stories easy and pleasant to read.',
    jobs: [J('Freelance Editor', 'Corwin Editorial', '2020 – now', 'Edited 14 non-fiction books for independent publishers • Ghost-wrote two business memoirs'), J('Features Editor', 'Coastline Magazine', '2015 – 2020', 'Commissioned and edited 10 features a month • Grew online readership by 60%'), J('Staff Writer', 'Riverton Weekly', '2012 – 2015', 'Local news, culture and food reviews')],
    edu: [E('MA Creative Writing', 'Harbour University', '2011 – 2012'), E('BA English Literature', 'Harbour University', '2008 – 2011')],
    skills: ['Structural editing|95', 'Copywriting|90', 'Interviewing|85', 'Fact-checking|85', 'Style guides|90'], langs: ['English|5', 'French|3'], items: ['Regional Feature Writer of the Year 2018'],
  })),

  /* ---------- timeline ---------- */
  rv('cv4c-time-data', 'w4cCvTimeline', 'sky', 'jakarta-jakarta', 'Data analyst resume with timeline', ['technology', 'business'], ['data-analyst', 'analytics', 'sql', 'business-intelligence'], person('Ken Ito', 'Data Analyst', 'kenito', 'Riverton', '+1 555 0119', {
    sub: 'Data analyst who turns questions into clear charts and short written answers. Five years with SQL, Python and dashboards for retail and SaaS.',
    jobs: [J('Data Analyst', 'Lumen Analytics', '2023 – now', 'Built 20 customer dashboards used weekly • Automated a report that took 6 hours a week'), J('Junior Data Analyst', 'Harbor Supply Co.', '2020 – 2023', 'Forecast stock levels for 3 warehouses • Reduced stock-outs by 22%'), J('Analytics Intern', 'Paylane', '2019 – 2020', 'Cleaned and documented the sales data warehouse')],
    edu: [E('BSc Statistics', 'Riverton University', '2016 – 2020', 'Dissertation: forecasting retail demand')],
    skills: ['SQL|95', 'Python|85', 'Dashboards|90', 'Statistics|85', 'Data storytelling|80'], langs: ['English|5', 'Japanese|5'], items: ['Certified Data Analyst', 'Cloud Data Engineer (Associate)'],
  })),
  rv('cv4c-time-hr', 'w4cCvTimeline', 'blush', 'poppins-dmsans', 'HR manager resume', ['business'], ['human-resources', 'hr-manager', 'recruitment', 'people'], person('Hana Sato', 'Head of People', 'hanasato', 'Riverton', '+1 555 0108', {
    sub: 'People leader who builds fair, friendly workplaces. Eleven years in HR across tech and retail, from hiring to culture and policy.',
    jobs: [J('Head of People', 'Greenleaf Studio', '2021 – now', 'Grew the team from 30 to 85 people • Launched onboarding that new starters rate 4.8/5'), J('HR Business Partner', 'Brightwell Foods', '2016 – 2021', 'Supported 400 staff across 5 sites • Led a fair-pay review'), J('Recruiter', 'Bluefin Freight', '2013 – 2016', 'Hired 150 drivers and warehouse staff')],
    edu: [E('MSc Human Resource Management', 'Northgate University', '2012 – 2013'), E('BA Psychology', 'Northgate University', '2009 – 2012')],
    skills: ['Recruitment|90', 'Employee relations|90', 'HR policy|85', 'Coaching|85', 'Payroll systems|75'], langs: ['English|5', 'Japanese|4'], items: ['Chartered HR professional', 'Mental health first aider'],
  })),
  rv('cv4c-time-civil', 'w4cCvTimeline', 'mint', 'oswald-sourcesans', 'Civil engineer resume', ['business', 'science'], ['civil-engineer', 'engineering', 'construction', 'infrastructure'], person('Frank Delgado', 'Civil Engineer, PE', 'frankdelgado', 'Lakeview County', '+1 555 0195', {
    sub: 'Licensed civil engineer with 10 years in roads, bridges and drainage. Known for safe sites and projects delivered on time.',
    jobs: [J('Senior Civil Engineer', 'Lakeview County Works', '2020 – now', 'Managed the $18M River Road bridge replacement • Led flood-drainage upgrades for 3 towns'), J('Site Engineer', 'Delgado Build', '2016 – 2020', 'Supervised residential and road projects • Zero lost-time incidents in four years'), J('Graduate Engineer', 'Calder Consulting', '2014 – 2016', 'Design calculations and site surveys')],
    edu: [E('BEng Civil Engineering', 'Riverton Technical University', '2010 – 2014')],
    skills: ['Structural design|85', 'Site management|90', 'CAD|85', 'Cost control|80', 'Health & safety|95'], langs: ['English|5', 'Spanish|4'], items: ['Professional Engineer licence', 'Site safety certificate'],
  })),
  rv('cv4c-time-graduate', 'w4cCvTimeline', 'lavender', 'fredoka-nunito', 'Fresh graduate resume', ['education'], ['graduate', 'entry-level', 'student', 'first-job'], person('Mia Chen', 'Biology Graduate', 'miachen', 'Northgate', '+1 555 0152', {
    sub: 'Recent biology graduate looking for a first role in a laboratory or environmental team. Careful, curious and quick to learn new methods.',
    jobs: [J('Research Intern', 'Harbour Institute of Ecology', 'Summer 2026', 'Counted pollinators in 30 city gardens • Entered and checked 4,000 records'), J('Lab Assistant (part-time)', 'Northgate University', '2024 – 2026', 'Prepared lab sessions for 120 first-year students'), J('Café Team Member', 'Morning Ritual', '2022 – 2024', 'Weekend shifts while studying')],
    edu: [E('BSc Biology', 'Northgate University', '2023 – 2026', 'Upper second-class honours'), E('High school diploma', 'Riverside Academy', '2023')],
    skills: ['Lab techniques|80', 'Field surveys|85', 'Data entry|90', 'R basics|65', 'Teamwork|90'], langs: ['English|5', 'Mandarin|4'], items: ['Dean’s list 2025', 'Volunteer, river clean-up'],
  })),
  rv('cv4c-time-logistics', 'w4cCvTimeline', 'crimson', 'montserrat-opensans', 'Operations manager resume', ['business'], ['operations-manager', 'logistics', 'supply-chain', 'management'], person('Samuel Ortiz', 'Operations Manager', 'samuelortiz', 'Port Ellery', '+1 555 0193', {
    sub: 'Operations manager who makes warehouses calmer and faster. Twelve years in logistics, lean processes and team leadership.',
    jobs: [J('Operations Manager', 'Bluefin Freight', '2020 – now', 'Run 2 warehouses and 60 staff • Cut average delivery time from 3.1 to 1.8 days'), J('Warehouse Supervisor', 'Harbor Supply Co.', '2015 – 2020', 'Introduced barcode picking • Halved picking errors'), J('Team Leader', 'Coastline Distribution', '2012 – 2015', 'Led a night shift of 15')],
    edu: [E('BSc Supply Chain Management', 'Lakeview College', '2008 – 2012'), E('Lean Six Sigma Green Belt', 'Quality Institute', '2018')],
    skills: ['Lean processes|90', 'People leadership|90', 'Inventory systems|85', 'Budgeting|80', 'Health & safety|85'], langs: ['English|5', 'Spanish|5'], items: ['Logistics Team of the Year 2024'],
  })),

  /* ---------- minimal ---------- */
  rv('cv4c-min-lawyer', 'w4cCvMinimal', 'ivory', 'cinzel-garamond', 'Lawyer resume, classic', ['business', 'elegant'], ['lawyer', 'attorney', 'legal', 'ats-friendly'], person('Eleanor Vance', 'Attorney at Law', 'eleanorvance', 'Riverton', '+1 555 0142', {
    sub: 'Family and property lawyer with 20 years of practice. I explain the law plainly and settle most disputes without going to court.',
    jobs: [J('Senior Partner', 'Vance & Holloway', '2010 – now', 'Lead the family law team of 8 • Resolved 300+ cases through mediation'), J('Associate', 'Ashby Legal', '2003 – 2010', 'Property transactions and landlord disputes'), J('Trainee Solicitor', 'Ashby Legal', '2001 – 2003', 'Rotations in family, property and employment law')],
    edu: [E('Juris Doctor', 'Northgate Law School', '1998 – 2001'), E('BA History', 'Harbour University', '1994 – 1998')],
    skills: ['Family law', 'Property law', 'Mediation', 'Contract drafting', 'Client care'], langs: ['English|5', 'French|3'], items: ['Accredited mediator', 'Pro bono award 2019'],
  })),
  rv('cv4c-min-it', 'w4cCvMinimal', 'slate', 'grotesk-plex', 'IT support resume (ATS friendly)', ['technology'], ['it-support', 'helpdesk', 'ats-friendly', 'technician'], person('Kevin Nakamura', 'IT Support Specialist', 'kevinnakamura', 'Riverton', '+1 555 0102', {
    sub: 'IT support specialist with six years of keeping offices running. Patient with users, organised with tickets and careful with security.',
    jobs: [J('IT Support Specialist', 'Bytefix', '2021 – now', 'Support 35 small offices • Resolve 92% of tickets on first contact • Rolled out two-step sign-in for 400 users'), J('Helpdesk Technician', 'Riverton City Council', '2018 – 2021', 'Laptop builds, printers and phone systems'), J('Retail Tech Advisor', 'Gadget Corner', '2016 – 2018', 'Repairs and customer advice')],
    edu: [E('Associate Degree in IT', 'Riverton Community College', '2014 – 2016'), E('Network Fundamentals Certificate', 'Open Skills Institute', '2019')],
    skills: ['Windows & macOS', 'Networking', 'Microsoft 365', 'Security basics', 'Hardware repair', 'Ticketing systems'], langs: ['English|5', 'Japanese|3'],
  })),
  rv('cv4c-min-finance', 'w4cCvMinimal', 'mono', 'playfair-lato', 'Financial analyst resume, minimal', ['finance', 'minimal'], ['financial-analyst', 'finance', 'banking', 'ats-friendly'], person('Priya Nair', 'Financial Analyst', 'priyanair', 'Northgate', '+1 555 0140', {
    sub: 'Financial analyst with five years in budgeting and forecasting. I build clear models and explain them in plain language.',
    jobs: [J('Financial Analyst', 'Harbor Insurance Group', '2023 – now', 'Own the monthly forecast for a $90M budget • Built a cost model that saved $1.1M'), J('Junior Analyst', 'Northgate Savings', '2020 – 2023', 'Loan portfolio reporting and variance analysis'), J('Finance Intern', 'Calder & Price', '2019', 'Supported year-end audits')],
    edu: [E('BSc Finance', 'Northgate University', '2016 – 2020', 'First class honours')],
    skills: ['Financial modelling', 'Forecasting', 'Excel & SQL', 'Variance analysis', 'Presentation'], langs: ['English|5', 'Malayalam|5', 'Hindi|4'], items: ['CFA Level II candidate'],
  })),
  rv('cv4c-min-research', 'w4cCvMinimal', 'paper', 'notoserif-playfair', 'Academic CV for researchers', ['science', 'education'], ['academic-cv', 'researcher', 'scientist', 'phd'], person('Dr. Amara Leclerc', 'Postdoctoral Researcher, Ecology', 'amaraleclerc', 'Harbour Institute', '+1 555 0115', {
    sub: 'Ecologist studying how cities can support wild pollinators. Author of six peer-reviewed papers and lead on two funded field projects.',
    jobs: [J('Postdoctoral Researcher', 'Harbour Institute of Ecology', '2024 – now', 'Lead a two-year study of 30 urban gardens • Supervise 3 student researchers'), J('PhD Researcher', 'Northgate University', '2019 – 2024', 'Thesis on bee diversity in farmland edges • Taught undergraduate field courses'), J('Field Assistant', 'Coastal Wildlife Trust', '2018 – 2019', 'Bird and insect surveys')],
    edu: [E('PhD Ecology', 'Northgate University', '2019 – 2024'), E('MSc Conservation Biology', 'Harbour University', '2017 – 2018')],
    skills: ['Field ecology', 'Statistics in R', 'Grant writing', 'Teaching', 'Science communication'], langs: ['French|5', 'English|5'], items: ['6 peer-reviewed papers', 'Early Career Grant 2025'],
  })),
  rv('cv4c-min-admin', 'w4cCvMinimal', 'sky', 'jakarta-jakarta', 'Office administrator resume', ['business'], ['administrator', 'office-manager', 'receptionist', 'ats-friendly'], person('Mei Chen', 'Office Manager', 'meichenoffice', 'Riverton', '+1 555 0136', {
    sub: 'Organised office manager who keeps teams supplied, scheduled and happy. Seven years running offices of 20 to 90 people.',
    jobs: [J('Office Manager', 'Greenleaf Studio', '2021 – now', 'Run a 90-person office and two events a month • Cut supplies spend by 18%'), J('Executive Assistant', 'Whitford Advisory', '2018 – 2021', 'Diaries, travel and board papers for two directors'), J('Receptionist', 'The Linden House', '2016 – 2018', 'Front desk for a 12-room hotel')],
    edu: [E('Diploma in Business Administration', 'Riverton Community College', '2014 – 2016')],
    skills: ['Scheduling', 'Event planning', 'Budget tracking', 'Microsoft 365', 'Supplier management'], langs: ['English|5', 'Mandarin|5'],
  })),

  /* ---------- cards ---------- */
  rv('cv4c-card-ux', 'w4cCvCards', 'lavender', 'jakarta-jakarta', 'UX designer resume with cards', ['technology', 'marketing'], ['ux-designer', 'ui-design', 'product-design', 'creative'], person('Ana Duarte', 'Senior UX Designer', 'anaduarte', 'Riverton', '+1 555 0172', {
    sub: 'Product designer who makes complex tools feel simple. Eight years designing web and mobile apps, from research to polished UI.',
    jobs: [J('Senior UX Designer', 'Lumen Analytics', '2022 – now', 'Redesigned onboarding, raising activation by 31% • Built the design system used by 4 squads'), J('UX Designer', 'Notewell', '2019 – 2022', 'Designed the mobile app used by 210k people • Ran 60+ usability sessions'), J('UI Designer', 'Loudhouse Agency', '2017 – 2019', 'Websites and apps for retail clients')],
    edu: [E('BA Interaction Design', 'Riverton School of Art', '2013 – 2017')],
    skills: ['User research|90', 'Interaction design|95', 'Prototyping|90', 'Design systems|85', 'Accessibility|85'], items: ['Speaker, Design Week 2025', 'Mentor at Design Juniors'],
  })),
  rv('cv4c-card-pharma', 'w4cCvCards', 'mint', 'poppins-dmsans', 'Pharmacist resume', ['health', 'science'], ['pharmacist', 'pharmacy', 'healthcare', 'medical'], person('Dr. Priya Raman', 'Community Pharmacist', 'priyaraman', 'Lakeview County', '+1 555 0121', {
    sub: 'Pharmacist with eight years in community pharmacy. I give clear advice, run health clinics and keep dispensing safe and quick.',
    jobs: [J('Pharmacist Manager', 'Lakeview Pharmacy', '2021 – now', 'Lead a team of 9 • Set up flu and blood-pressure clinics serving 3,000 people a year'), J('Pharmacist', 'Riverton Health Store', '2017 – 2021', 'Dispensing, medicine reviews and patient advice'), J('Pre-registration Pharmacist', 'Lakeview General Hospital', '2016 – 2017', 'Hospital rotations')],
    edu: [E('Master of Pharmacy', 'Harbour University', '2012 – 2016')],
    skills: ['Dispensing|95', 'Medicine reviews|90', 'Vaccinations|90', 'Team leadership|80', 'Patient advice|95'], items: ['Independent prescriber', 'Health Champion Award 2024'],
  })),
  rv('cv4c-card-event', 'w4cCvCards', 'dusk', 'montserrat-opensans', 'Event planner resume', ['celebration', 'business'], ['event-planner', 'events', 'hospitality', 'coordinator'], person('Chloe Martin', 'Event Planner', 'chloemartin', 'Port Ellery', '+1 555 0158', {
    sub: 'Event planner who has delivered 200+ weddings, launches and festivals. I love a good spreadsheet and a calm event day.',
    jobs: [J('Founder & Lead Planner', 'Confetti Lane', '2020 – now', 'Plan 40 events a year for up to 800 guests • Built a network of 60 trusted suppliers'), J('Events Coordinator', 'Riverlight Festival', '2016 – 2020', 'Ran artist logistics for 42 acts • Managed 120 volunteers'), J('Banquet Supervisor', 'The Linden House', '2014 – 2016', 'Weddings and corporate dinners')],
    edu: [E('BA Events Management', 'Coastal University', '2010 – 2014')],
    skills: ['Event logistics|95', 'Budgeting|85', 'Supplier management|90', 'Client care|95', 'Risk planning|80'], items: ['Wedding Planner of the Year 2023'],
  })),
  rv('cv4c-card-mechanic', 'w4cCvCards', 'sunshine', 'oswald-sourcesans', 'Mechanic technician resume', ['business'], ['mechanic', 'technician', 'automotive', 'skilled-trade'], person('Victor Hayes', 'Master Automotive Technician', 'victorhayes', 'Northgate', '+1 555 0174', {
    sub: 'Master technician with 15 years on cars, vans and hybrids. Honest diagnosis, tidy work and clear explanations for customers.',
    jobs: [J('Workshop Owner', 'Hayes Auto Works', '2019 – now', 'Run a 4-bay workshop with 5 technicians • 4.9-star rating from 700 reviews'), J('Senior Technician', 'Northgate Motors', '2012 – 2019', 'Diagnostics and hybrid systems • Trained apprentices'), J('Apprentice Mechanic', 'Northgate Motors', '2009 – 2012', 'Servicing and repairs')],
    edu: [E('Automotive Technology Diploma', 'Northgate Trade College', '2007 – 2009'), E('Hybrid & EV Safety Certificate', 'Motor Trade Institute', '2021')],
    skills: ['Diagnostics|95', 'Hybrid & EV|85', 'Engine repair|90', 'Customer service|90', 'Workshop management|80'], items: ['Master Technician certificate'],
  })),
  rv('cv4c-card-social', 'w4cCvCards', 'coral', 'fredoka-nunito', 'Social media manager resume', ['marketing'], ['social-media-manager', 'content-creator', 'digital-marketing', 'creative'], person('Bella Santos', 'Social Media Manager', 'bellasantos', 'Riverton', '+1 555 0127', {
    sub: 'Social media manager who writes like a person, not a brand. Five years growing communities for food, beauty and lifestyle brands.',
    jobs: [J('Social Media Manager', 'Glow Theory', '2023 – now', 'Grew Instagram from 12k to 96k • Launched a creator programme with 200 members'), J('Content Creator', 'Copper Kettle Coffee', '2021 – 2023', 'Reels and stories three times a week • Doubled engagement'), J('Marketing Intern', 'Petal Post', '2020', 'Photography and captions')],
    edu: [E('BA Media & Communication', 'Riverton University', '2017 – 2020')],
    skills: ['Content planning|90', 'Short video|90', 'Copywriting|85', 'Community|95', 'Analytics|75'], items: ['Best Brand Account, Social Awards 2025'],
  })),

  /* ---------- creative ---------- */
  rv('cv4c-cre-photo', 'w4cCvCreative', 'sunshine', 'bebas-inter', 'Photographer resume, creative', ['lifestyle', 'bold'], ['photographer', 'creative-resume', 'portfolio', 'freelancer'], person('Leo Fontaine', 'Photographer', 'leofontaine', 'Riverton', '+1 555 0166', {
    sub: 'Photographer of buildings, products and people at work. Twelve years shooting for architects, shops and magazines.',
    jobs: [J('Freelance Photographer', 'Fontaine Frames', '2016 – now', '120+ commissions for 40 clients • Three solo exhibitions'), J('Staff Photographer', 'Coastline Magazine', '2012 – 2016', 'Covers, features and travel stories'), J('Photo Assistant', 'Studio North', '2010 – 2012', 'Lighting, sets and retouching')],
    edu: [E('BA Photography', 'Riverton School of Art', '2006 – 2010')],
    skills: ['Architecture|95', 'Product|90', 'Lighting|90', 'Retouching|80', 'Drone|70', 'Video|65'], langs: ['English|5', 'French|5'], items: ['Shortlisted, City Photo Prize 2024'],
  })),
  rv('cv4c-cre-music', 'w4cCvCreative', 'royal', 'poppins-dmsans', 'Music teacher resume', ['music', 'education'], ['musician', 'music-teacher', 'creative-resume', 'performer'], person('Ethan Clarke', 'Musician & Music Teacher', 'ethanclarke', 'Lakeview County', '+1 555 0105', {
    sub: 'Pianist and guitarist who has taught 300+ students of all ages. I make practice fun and help students perform with confidence.',
    jobs: [J('Founder & Teacher', 'Clarke Music Lessons', '2018 – now', 'Teach 45 weekly students • 98% exam pass rate'), J('Music Teacher', 'Riverside Academy', '2013 – 2018', 'Ran the school band and two concerts a year'), J('Session Musician', 'Various studios', '2010 – 2013', 'Piano and guitar for 30+ recordings')],
    edu: [E('BMus Performance', 'Lakeview Conservatory', '2006 – 2010')],
    skills: ['Piano|95', 'Guitar|90', 'Music theory|90', 'Ear training|85', 'Composition|75', 'Recording|70'], langs: ['English|5'], items: ['Grade 8 examiner', 'Lakeview Jazz Prize 2012'],
  })),
  rv('cv4c-cre-stylist', 'w4cCvCreative', 'candy', 'playfair-lato', 'Hair stylist resume', ['beauty', 'fashion'], ['hair-stylist', 'beauty', 'salon', 'creative-resume'], person('Rosa Alvarez', 'Senior Hair Stylist', 'rosaalvarez', 'Riverton', '+1 555 0129', {
    sub: 'Stylist and colourist with ten years in busy salons. I listen carefully and create looks that are easy to wear every day.',
    jobs: [J('Senior Stylist', 'Studio Bella', '2020 – now', 'Loyal client list of 300 • Train two junior stylists'), J('Stylist', 'Shear Joy Salon', '2016 – 2020', 'Colour, cuts and bridal styling'), J('Junior Stylist', 'Shear Joy Salon', '2014 – 2016', 'Blow-dries and treatments')],
    edu: [E('Diploma in Hairdressing', 'Riverton Beauty Academy', '2012 – 2014'), E('Advanced Colour Course', 'Colour Lab', '2019')],
    skills: ['Colour|95', 'Precision cuts|90', 'Bridal|85', 'Consultation|95', 'Training|80', 'Retail|70'], langs: ['Spanish|5', 'English|5'], items: ['Regional Colour Award 2023'],
  })),
  rv('cv4c-cre-fitness', 'w4cCvCreative', 'lime', 'anton-roboto', 'Personal trainer resume', ['fitness', 'health'], ['personal-trainer', 'fitness-coach', 'gym', 'sports'], person('Marcus Hale', 'Personal Trainer', 'marcushale', 'Northgate', '+1 555 0190', {
    sub: 'Strength coach who helps beginners lift safely and enjoy it. Eight years coaching 1-to-1 and small groups.',
    jobs: [J('Head Coach', 'Iron Hour Gym', '2021 – now', 'Created the 12-week beginner programme • Coach 30 clients a week'), J('Personal Trainer', 'City Fitness', '2017 – 2021', 'Built a client base of 60 • Ran bootcamps'), J('Lifeguard & Swim Coach', 'Northgate Pool', '2015 – 2017', 'Swim lessons for children')],
    edu: [E('BSc Sport Science', 'Northgate University', '2012 – 2015'), E('Level 3 Personal Trainer', 'Fitness Standards Board', '2016')],
    skills: ['Strength|95', 'Nutrition|80', 'Mobility|85', 'Group classes|90', 'Motivation|95', 'First aid|85'], langs: ['English|5'], items: ['Coach of the Year 2024'],
  })),
  rv('cv4c-cre-architect', 'w4cCvCreative', 'emerald', 'dmserif-dmsans', 'Landscape designer resume', ['nature', 'real-estate'], ['landscape-designer', 'gardener', 'creative-resume', 'design'], person('Tomas Reyes', 'Landscape Designer', 'tomasreyes', 'Port Ellery', '+1 555 0163', {
    sub: 'Garden designer creating low-water gardens that look good in every season. Nine years designing for homes, schools and parks.',
    jobs: [J('Founder & Designer', 'Fern & Stone', '2020 – now', 'Designed 70 private gardens and 3 school grounds • Team of 6'), J('Landscape Designer', 'Green Corner Studio', '2016 – 2020', 'Park and housing projects'), J('Gardener', 'Calder Hill Estate', '2014 – 2016', 'Vineyard and estate gardens')],
    edu: [E('BSc Landscape Architecture', 'Harbour University', '2010 – 2014')],
    skills: ['Planting design|95', 'Drawing|85', 'Irrigation|80', '3D visuals|75', 'Site survey|85', 'Ecology|85'], langs: ['English|5', 'Spanish|5'], items: ['Gold, Port Ellery Garden Show 2025'],
  })),
];
