/**
 * WP13-C: documents & education (resume, presentation, report cover, newsletter, worksheet, notice, calendar,
 * planner, book cover). Original copy; all people, organisations, phones (0170000…) and sites (*.example) are
 * fictional. Calendars are computed for 2027 (1 January 2027 = Friday).
 */
import type { Entry } from '../catalog.ts';
import type { Job } from '../copy.ts';
import { def } from './def.ts';

const cv = def('resume');
const pr = def('presentation');
const rc = def('report-cover');
const nl = def('newsletter');

const BN_L = { profile: 'পরিচিতি', exp: 'কর্মঅভিজ্ঞতা', edu: 'শিক্ষা', skills: 'দক্ষতা', langs: 'ভাষা', awards: 'উল্লেখযোগ্য অর্জন', contact: 'যোগাযোগ', interests: 'আগ্রহ' };

/* ---------------- resumes ---------------- */
const jobsAcc: Job[] = [
  { role: 'Senior accountant', org: 'Karnaphuli Shipping Ltd.', when: '2022 – now', text: 'Close monthly books for three companies in 5 working days • Led the move from spreadsheets to an ERP ledger • Prepare VAT and tax returns with zero penalties since 2022' },
  { role: 'Accounts officer', org: 'Green Valley Foods', when: '2019 – 2022', text: 'Managed payables for 300+ suppliers • Built a cash-flow forecast used by the board every week' },
  { role: 'Audit trainee', org: 'Rahman Haque & Co., Chartered Accountants', when: '2017 – 2019', text: 'Statutory audits for garments, pharma and NGO clients' },
];

export const RESUME3: Entry[] = [
  cv('cv3-photo-accountant', 'c3CvPhoto', 'ocean', 'poppins-dmsans', ['Accountant resume with photo', 'হিসাবরক্ষকের ছবিসহ সিভি'], ['resume', 'cv', 'accountant', 'photo'], 'en', {
    name: 'Mahmudul Hasan', role: 'Senior accountant · ACCA part-qualified', sub: 'Detail-minded accountant with eight years in shipping, food and audit. I like clean ledgers, clear reports and closing the month on time.', phone: '+880 1700 000000', email: 'mahmud@example.com', web: 'linkedin.example/mahmud', place: 'Chattogram', jobs: jobsAcc,
    edu: [{ role: 'MBA, Accounting', org: 'Port City University', when: '2017' }, { role: 'BBA, Accounting', org: 'Chattogram College', when: '2015' }],
    skills: ['IFRS reporting', 'VAT & income tax', 'Tally & SAP B1', 'Excel modelling', 'Internal control', 'Budgeting'], langs: ['Bangla|5', 'English|4'], items: ['ACCA: 11 of 13 papers passed', 'Employee of the year 2024', 'Cut month-end close from 12 to 5 days'],
  }),
  cv('cv3-photo-teacher-bn', 'c3CvPhoto', 'forest', 'hind-poppins', ['Teacher resume with photo (Bangla)', 'শিক্ষকের ছবিসহ সিভি'], ['resume', 'cv', 'teacher', 'bangla'], 'bn', {
    name: 'নুসরাত জাহান', role: 'সহকারী শিক্ষক (ইংরেজি)', sub: 'সাত বছর ধরে মাধ্যমিক পর্যায়ে ইংরেজি পড়াচ্ছি। গল্প, খেলা আর আলোচনার মাধ্যমে শিক্ষার্থীদের কথা বলার আত্মবিশ্বাস বাড়াতে ভালোবাসি।', phone: '০১৭০০-০০০০০০', email: 'nusrat@example.com', place: 'রাজশাহী', labels: BN_L,
    jobs: [
      { role: 'সহকারী শিক্ষক (ইংরেজি)', org: 'পদ্মা আইডিয়াল স্কুল', when: '২০২১ – বর্তমান', text: 'ষষ্ঠ থেকে দশম শ্রেণিতে ইংরেজি পাঠদান • স্কুলে প্রথম ইংলিশ ক্লাব চালু করেছি • এসএসসিতে ইংরেজিতে জিপিএ-৫ এর হার ৬২% থেকে ৮১%' },
      { role: 'খণ্ডকালীন শিক্ষক', org: 'আলোকিত কোচিং সেন্টার', when: '২০১৮ – ২০২১', text: 'এইচএসসি শিক্ষার্থীদের গ্রামার ও রাইটিং ক্লাস নিয়েছি' },
    ],
    edu: [{ role: 'এমএ (ইংরেজি)', org: 'রাজশাহী বিশ্ববিদ্যালয়', when: '২০১৮' }, { role: 'বিএড', org: 'সরকারি টিচার্স ট্রেনিং কলেজ', when: '২০১৯' }],
    skills: ['শ্রেণি ব্যবস্থাপনা', 'সৃজনশীল প্রশ্ন প্রণয়ন', 'মাল্টিমিডিয়া ক্লাস', 'কাউন্সেলিং', 'এমএস অফিস'], langs: ['বাংলা|5', 'ইংরেজি|5'], items: ['জেলা পর্যায়ে শ্রেষ্ঠ শ্রেণি শিক্ষক ২০২৫', 'ব্রিটিশ কাউন্সিলের শিক্ষক প্রশিক্ষণ সম্পন্ন'],
  }),
  cv('cv3-photo-nurse', 'c3CvPhoto', 'mint', 'jakarta-jakarta', ['Nurse resume with photo', 'নার্সের ছবিসহ সিভি'], ['resume', 'cv', 'nurse', 'healthcare'], 'en', {
    name: 'Shirin Akter', role: 'Registered nurse · ICU', sub: 'Registered nurse with six years in intensive care. Calm under pressure, careful with records and kind to families in hard moments.', phone: '+880 1800 000000', email: 'shirin@example.com', place: 'Dhaka', web: 'BNMC reg. 00-0000',
    jobs: [
      { role: 'Senior staff nurse, ICU', org: 'Lakeside General Hospital', when: '2022 – now', text: 'Care for 8 ventilated patients per shift with two juniors • Trained 40 nurses on the new infusion pumps • Infection control champion for the ward' },
      { role: 'Staff nurse, medicine ward', org: 'City Care Hospital', when: '2019 – 2022', text: 'Worked through two dengue seasons on a 60-bed ward • Introduced a handover checklist adopted by the hospital' },
    ],
    edu: [{ role: 'BSc in Nursing', org: 'College of Nursing, Mohakhali', when: '2019' }, { role: 'Basic Life Support (BLS)', org: 'Certified', when: '2025' }],
    skills: ['Critical care', 'Ventilator care', 'Medication safety', 'Patient education', 'Electronic records'], langs: ['Bangla|5', 'English|4'], items: ['Best nurse award, Lakeside 2024', 'Volunteer, flood medical camps 2024'],
  }),
  cv('cv3-bio-bn', 'c3CvBiodata', 'royal', 'notoserif-hind', ['Bangla biodata CV', 'বাংলা জীবনবৃত্তান্ত (বায়োডাটা)'], ['resume', 'cv', 'biodata', 'bangla', 'job application'], 'bn', {
    head: 'জীবনবৃত্তান্ত', name: 'মোঃ রাকিবুল ইসলাম', phone: '০১৭০০-০০০০০০', email: 'rakib@example.com', place: 'গ্রাম: চরপাড়া, ডাকঘর: মধুপুর, জেলা: টাঙ্গাইল', labels: { ...BN_L, edu: 'শিক্ষাগত যোগ্যতা' },
    sub: 'একটি সুনামধন্য প্রতিষ্ঠানে নিষ্ঠা ও সততার সাথে কাজ করে নিজের দক্ষতা বৃদ্ধি এবং প্রতিষ্ঠানের উন্নয়নে অবদান রাখতে চাই।',
    jobs: [{ role: 'অফিস সহকারী', org: 'মধুপুর উপজেলা কৃষি অফিস (চুক্তিভিত্তিক)', when: '২০২৪ – বর্তমান', text: 'নথিপত্র সংরক্ষণ • কম্পিউটারে চিঠি ও প্রতিবেদন টাইপ • কৃষকদের তথ্য হালনাগাদ' }],
    edu: [{ role: 'স্নাতক (বিবিএস)', org: 'মধুপুর সরকারি কলেজ', when: '২০২৩', text: 'দ্বিতীয় শ্রেণি' }, { role: 'এইচএসসি', org: 'মধুপুর কলেজ, ঢাকা বোর্ড', when: '২০১৯', text: 'জিপিএ ৪.৫০' }, { role: 'এসএসসি', org: 'চরপাড়া উচ্চ বিদ্যালয়, ঢাকা বোর্ড', when: '২০১৭', text: 'জিপিএ ৫.০০' }],
    skills: ['কম্পিউটার|এমএস ওয়ার্ড, এক্সেল, বাংলা ও ইংরেজি টাইপিং (৩৫ শব্দ/মিনিট)', 'প্রশিক্ষণ|অফিস ব্যবস্থাপনা (যুব উন্নয়ন অধিদপ্তর, ৩ মাস)'],
    items: ['পিতার নাম|মোঃ আব্দুর রহিম', 'মাতার নাম|মোছাঃ রহিমা খাতুন', 'জন্ম তারিখ|১২ মার্চ ১৯৯৯', 'ধর্ম|ইসলাম', 'জাতীয়তা|বাংলাদেশি', 'জাতীয় পরিচয়পত্র|০০০ ০০০ ০০০০', 'রক্তের গ্রুপ|বি+'],
    note: 'আমি এই মর্মে অঙ্গীকার করছি যে, উপরে প্রদত্ত সকল তথ্য সত্য ও সঠিক।',
  }),
  cv('cv3-bio-en', 'c3CvBiodata', 'slate', 'notoserif-playfair', ['Job application CV (biodata style)', 'চাকরির আবেদনের সিভি (বায়োডাটা)'], ['resume', 'cv', 'biodata', 'job application'], 'en', {
    head: 'Curriculum Vitae', name: 'Sumaiya Rahman', phone: '+880 1700 000000', email: 'sumaiya@example.com', place: 'House 14, Road 3, Sector 7, Uttara, Dhaka 1230',
    sub: 'To join a bank as a probationary officer and grow into credit analysis, using my training in finance and my patience with customers.',
    jobs: [{ role: 'Intern, SME banking', org: 'Northbank PLC, Uttara branch', when: 'Jan – Apr 2026', text: 'Prepared loan files for 25 small businesses • Helped run a financial literacy session for women entrepreneurs' }],
    edu: [{ role: 'BBA (Finance)', org: 'Northbank University', when: '2025', text: 'CGPA 3.71' }, { role: 'HSC (Business)', org: 'Uttara Girls College, Dhaka', when: '2020', text: 'GPA 5.00' }, { role: 'SSC (Business)', org: 'Uttara High School, Dhaka', when: '2018', text: 'GPA 5.00' }],
    skills: ['Computer|MS Excel (advanced), Word, PowerPoint', 'Languages|Bangla (native), English (fluent)', 'Certificate|Credit risk basics, online course, 2025'],
    items: ['Father’s name|Md. Habibur Rahman', 'Mother’s name|Nasrin Akter', 'Date of birth|5 June 2002', 'Nationality|Bangladeshi', 'Marital status|Single', 'NID|000 000 0000'],
    note: 'I declare that the information above is true to the best of my knowledge.',
  }),
  cv('cv3-bio-driver-bn', 'c3CvBiodata', 'terracotta', 'mina-noto', ['Driver biodata (Bangla)', 'গাড়িচালকের বায়োডাটা'], ['resume', 'cv', 'biodata', 'driver', 'bangla'], 'bn', {
    head: 'জীবনবৃত্তান্ত', name: 'মোঃ সোহেল রানা', phone: '০১৮০০-০০০০০০', place: 'বাসা ৫, রোড ২, মিরপুর ১০, ঢাকা', labels: { ...BN_L, edu: 'শিক্ষাগত যোগ্যতা', skills: 'লাইসেন্স ও দক্ষতা' },
    sub: 'দশ বছরের অভিজ্ঞ, দুর্ঘটনামুক্ত রেকর্ডধারী গাড়িচালক হিসেবে একটি প্রতিষ্ঠান বা পরিবারে বিশ্বস্ততার সাথে কাজ করতে চাই।',
    jobs: [
      { role: 'গাড়িচালক', org: 'মেঘনা লজিস্টিকস (মাইক্রোবাস)', when: '২০২০ – বর্তমান', text: 'কর্মকর্তাদের ঢাকা ও ঢাকার বাইরে নিরাপদ যাতায়াত • গাড়ির নিয়মিত রক্ষণাবেক্ষণের হিসাব রাখা' },
      { role: 'ব্যক্তিগত গাড়িচালক', org: 'একটি পরিবারে, গুলশান', when: '২০১৬ – ২০২০', text: 'বাচ্চাদের স্কুলে আনা-নেওয়া ও পারিবারিক ভ্রমণ' },
    ],
    edu: [{ role: 'এসএসসি', org: 'কালিয়াকৈর পাইলট উচ্চ বিদ্যালয়', when: '২০১৪', text: 'জিপিএ ৩.৮৯' }],
    skills: ['ড্রাইভিং লাইসেন্স|পেশাদার (হালকা ও মধ্যম যান), মেয়াদ ২০৩০', 'অভিজ্ঞতা|প্রাইভেট কার, মাইক্রোবাস, পিকআপ', 'অন্যান্য|ঢাকার রাস্তা ভালো চেনা, সাধারণ মেরামত'],
    items: ['পিতার নাম|মোঃ জালাল উদ্দিন', 'জন্ম তারিখ|২০ আগস্ট ১৯৯৭', 'ধর্ম|ইসলাম', 'জাতীয়তা|বাংলাদেশি', 'জাতীয় পরিচয়পত্র|০০০ ০০০ ০০০০'],
    note: 'আমি অঙ্গীকার করছি যে উপরের সকল তথ্য সত্য। প্রয়োজনে রেফারেন্স দিতে পারব।',
  }),
  cv('cv3-cards-pm', 'c3CvCards', 'paper', 'grotesk-plex', ['Project manager resume (stat cards)', 'প্রজেক্ট ম্যানেজারের সিভি'], ['resume', 'cv', 'project manager', 'modern'], 'en', {
    name: 'Farzana Haque', role: 'Project manager · PMP', sub: 'I keep big, messy projects calm: clear plans, honest status updates and teams that know what to do on Monday morning.', phone: '+880 1700 000000', email: 'farzana@example.com', web: 'farzana.example', place: 'Dhaka',
    stats: [{ v: '9 yrs', l: 'managing delivery' }, { v: '42', l: 'projects shipped' }, { v: '৳60 Cr', l: 'budgets handled' }],
    jobs: [
      { role: 'Senior project manager', org: 'Bridgeline Infrastructure', when: '2022 – now', text: 'Lead a 30-person team building rural water systems in 6 districts • Delivered phase one two months early and 8% under budget' },
      { role: 'Project manager', org: 'Pixelbay Digital', when: '2018 – 2022', text: 'Ran 25+ web and app projects for banks and NGOs • Introduced fortnightly demos that cut late changes by half' },
      { role: 'Project coordinator', org: 'Uttaran Foundation', when: '2016 – 2018', text: 'Coordinated donor reports and field visits for a youth skills programme' },
    ],
    edu: [{ role: 'MBA', org: 'Lakeside Business School', when: '2016' }, { role: 'BSc, Civil Engineering', org: 'Eastern Institute of Technology', when: '2014' }],
    skills: ['Planning & scheduling|95', 'Stakeholder management|90', 'Risk management|85', 'Agile & Scrum|80', 'MS Project & Jira|85'], langs: ['Bangla|5', 'English|5'], items: ['PMP certified (2021)', 'Speaker, PM Summit Dhaka 2025'],
  }),
  cv('cv3-cards-sales-bn', 'c3CvCards', 'coral', 'anek-montserrat', ['Sales executive resume (Bangla)', 'বিক্রয় কর্মকর্তার সিভি'], ['resume', 'cv', 'sales', 'bangla'], 'bn', {
    name: 'তানভীর আহমেদ', role: 'এরিয়া সেলস ম্যানেজার', sub: 'এফএমসিজি খাতে সাত বছরের মাঠপর্যায়ের অভিজ্ঞতা। ডিলার নেটওয়ার্ক গড়ে তোলা আর বিক্রয় দলকে লক্ষ্যে পৌঁছাতে সাহায্য করাই আমার শক্তি।', phone: '০১৭০০-০০০০০০', email: 'tanvir@example.com', place: 'বগুড়া', labels: BN_L,
    stats: [{ v: '১৪০%', l: 'লক্ষ্য অর্জন (২০২৫)' }, { v: '৮৫', l: 'সক্রিয় ডিলার' }, { v: '১২', l: 'জনের বিক্রয় দল' }],
    jobs: [
      { role: 'এরিয়া সেলস ম্যানেজার', org: 'মিশ্টি ফুডস লিমিটেড', when: '২০২২ – বর্তমান', text: 'বগুড়া ও জয়পুরহাট অঞ্চলের বিক্রয় তত্ত্বাবধান • নতুন ২৫টি ডিলার যুক্ত করেছি • মাসিক বিক্রয় দ্বিগুণ' },
      { role: 'টেরিটরি অফিসার', org: 'সবুজ কনজ্যুমার প্রোডাক্টস', when: '২০১৮ – ২০২২', text: 'দোকানভিত্তিক বিক্রয় ও বাজার জরিপ • টানা তিন বছর সেরা টেরিটরি অফিসার' },
    ],
    edu: [{ role: 'এমবিএ (মার্কেটিং)', org: 'রাজশাহী বিশ্ববিদ্যালয়', when: '২০১৭' }, { role: 'বিবিএ', org: 'সরকারি আজিজুল হক কলেজ', when: '২০১৫' }],
    skills: ['ডিলার ব্যবস্থাপনা|95', 'দল পরিচালনা|85', 'বাজার বিশ্লেষণ|80', 'আলোচনা ও দরকষাকষি|90'], langs: ['বাংলা|5', 'ইংরেজি|3'], items: ['বর্ষসেরা সেলস ম্যানেজার ২০২৫', 'মোটরসাইকেল ড্রাইভিং লাইসেন্স'],
  }),
  cv('cv3-cards-dev', 'c3CvCards', 'midnight', 'jakarta-jakarta', ['Mobile developer resume (stat cards)', 'মোবাইল ডেভেলপারের সিভি'], ['resume', 'cv', 'developer', 'modern'], 'en', {
    name: 'Arif Chowdhury', role: 'Mobile developer · Flutter & Kotlin', sub: 'I build fast, offline-friendly apps for people on cheap phones and patchy networks. Shipped apps used by over a million people.', phone: '+880 1900 000000', email: 'arif@example.com', web: 'github.example/arif', place: 'Sylhet (remote)',
    stats: [{ v: '6 yrs', l: 'building mobile apps' }, { v: '1.2M', l: 'installs' }, { v: '4.8★', l: 'average rating' }],
    jobs: [
      { role: 'Lead mobile developer', org: 'Krishi Bondhu', when: '2023 – now', text: 'Built an offline-first farm advisory app in Flutter • App size cut from 48 MB to 19 MB • Bangla voice search for low-literacy users' },
      { role: 'Android developer', org: 'Taka Wallet', when: '2020 – 2023', text: 'Owned the payments flow in Kotlin • Crash-free sessions up from 97% to 99.7%' },
    ],
    edu: [{ role: 'BSc, Software Engineering', org: 'Sylhet Tech University', when: '2020' }],
    skills: ['Flutter & Dart|95', 'Kotlin & Android|90', 'Offline sync|85', 'CI/CD for mobile|75', 'UI performance|85'], langs: ['Bangla|5', 'English|4'], items: ['Google Developer Expert nominee 2025', 'Mentor, women in mobile dev bootcamp'],
  }),
  cv('cv3-twocol-civil', 'p2ResumeTwoCol', 'slate', 'oswald-sourcesans', ['Civil engineer resume (two-column)', 'সিভিল ইঞ্জিনিয়ারের সিভি'], ['resume', 'cv', 'engineer', 'two-column'], 'en', {
    name: 'Kamrul Islam', role: 'Civil engineer (structural)', sub: 'Structural engineer with seven years on high-rise residential and bridge projects. Careful with codes, practical on site.', phone: '+880 1700 000000', email: 'kamrul@example.com', place: 'Dhaka',
    jobs: [
      { role: 'Structural engineer', org: 'Concord Builders (example)', when: '2021 – now', text: 'Designed 14-storey residential towers to BNBC 2020 • Site QA for piling and slab casting' },
      { role: 'Site engineer', org: 'Delta Bridges Ltd.', when: '2018 – 2021', text: 'Supervised a 240 m PC girder bridge in Narail • Managed daily reports and subcontractors' },
    ],
    edu: [{ role: 'BSc in Civil Engineering', org: 'Eastern Institute of Technology', when: '2018' }],
    skills: ['ETABS & SAFE|90', 'AutoCAD|95', 'BNBC 2020|85', 'Site supervision|90', 'Quantity estimation|80'], langs: ['Bangla|5', 'English|4'], items: ['Member, Institution of Engineers (example)', 'First aid and site safety trained'],
  }),
  cv('cv3-timeline-chef', 'p2ResumeTimeline', 'terracotta', 'dmserif-dmsans', ['Chef resume (timeline)', 'শেফের সিভি'], ['resume', 'cv', 'chef', 'timeline'], 'en', {
    name: 'Rafiq Mia', role: 'Sous chef · Bengali & Mughlai', sub: 'Sous chef who grew up in his mother’s kitchen in Old Dhaka. Twelve years cooking for hotels, weddings and a busy kacchi house.', phone: '+880 1700 000000', email: 'rafiq@example.com', place: 'Dhaka',
    jobs: [
      { role: 'Sous chef', org: 'Riverside Hotel (example)', when: '2021 – now', text: 'Run a 14-person kitchen for 400 covers a night • Designed the Bengali heritage tasting menu' },
      { role: 'Chef de partie', org: 'Nawabi Kacchi House', when: '2016 – 2021', text: 'In charge of the dum and grill sections; trained six cooks' },
      { role: 'Commis cook', org: 'Lakeview Banquets', when: '2013 – 2016', text: 'Wedding catering for up to 1,500 guests' },
    ],
    edu: [{ role: 'Diploma in Culinary Arts', org: 'National Hotel & Tourism Training Institute', when: '2013' }],
    skills: ['Bengali & Mughlai cuisine|95', 'Kitchen management|85', 'Food safety (HACCP)|90', 'Menu costing|80'], langs: ['Bangla|5', 'English|3'], items: ['Gold medal, national culinary competition 2024'],
  }),
  cv('cv3-exec-banker-bn', 'p2ResumeExecutive', 'emerald', 'notoserif-hind', ['Banker resume (Bangla, executive)', 'ব্যাংকারের সিভি (এক্সিকিউটিভ)'], ['resume', 'cv', 'banker', 'bangla'], 'bn', {
    name: 'শামীম আহসান', role: 'সিনিয়র প্রিন্সিপাল অফিসার', sub: 'শাখা ব্যবস্থাপনা ও ঋণ বিভাগে পনেরো বছরের অভিজ্ঞ ব্যাংকার। গ্রাহকসেবা, ঝুঁকি ব্যবস্থাপনা ও দল গঠনে দক্ষ।', phone: '০১৭০০-০০০০০০', email: 'shamim@example.com', place: 'খুলনা', labels: BN_L,
    jobs: [
      { role: 'শাখা ব্যবস্থাপক', org: 'নর্থব্যাংক পিএলসি, খুলনা শাখা', when: '২০২১ – বর্তমান', text: 'আমানত ৩৫০ কোটি থেকে ৫২০ কোটি টাকায় উন্নীত • খেলাপি ঋণ ৪% এর নিচে রাখা' },
      { role: 'ঋণ কর্মকর্তা', org: 'নর্থব্যাংক পিএলসি, যশোর শাখা', when: '২০১৪ – ২০২১', text: 'এসএমই ও কৃষি ঋণ বিতরণ ও আদায় তত্ত্বাবধান' },
    ],
    edu: [{ role: 'এমবিএ (ফিন্যান্স)', org: 'খুলনা বিশ্ববিদ্যালয়', when: '২০১০' }, { role: 'ডিপ্লোমা ইন ব্যাংকিং', org: 'ব্যাংকিং ইনস্টিটিউট (উদাহরণ)', when: '২০১৫' }],
    skills: ['ঋণ বিশ্লেষণ|90', 'শাখা ব্যবস্থাপনা|90', 'মানি লন্ডারিং প্রতিরোধ|85', 'গ্রাহকসেবা|95'], langs: ['বাংলা|5', 'ইংরেজি|4'], items: ['সেরা শাখা পুরস্কার ২০২৪', 'এসএমই ঋণে বিভাগীয় শীর্ষ ২০২৩'],
  }),
  cv('cv3-sidebar-writer', 'resumeSidebar', 'lavender', 'playfair-lato', ['Content writer resume', 'কনটেন্ট রাইটারের সিভি'], ['resume', 'cv', 'writer', 'content'], 'en', {
    name: 'Tasnim Ahmed', role: 'Content writer & editor', sub: 'Bilingual writer who turns complex topics into clear, warm stories. Six years writing for brands, NGOs and a national daily.', phone: '+880 1700 000000', email: 'tasnim@example.com', web: 'tasnim.example', place: 'Dhaka',
    jobs: [
      { role: 'Senior content writer', org: 'Pixelbay Studio', when: '2022 – now', text: 'Write web, app and campaign copy in Bangla and English for 20+ clients.' },
      { role: 'Sub-editor', org: 'The Daily Example', when: '2019 – 2022', text: 'Edited the weekend lifestyle pages; wrote 150+ features.' },
    ],
    edu: [{ role: 'BA, English Literature', org: 'Northbank University', when: '2019' }], skills: ['Copywriting', 'Editing', 'SEO writing', 'Translation', 'Storytelling'], langs: ['Bangla', 'English'], items: ['Shortlisted, young writers award 2024', 'Translated two children’s books'],
  }),
  cv('cv3-band-graphic-bn', 'resumeBand', 'crimson', 'anek-montserrat', ['Graphic designer resume (Bangla)', 'গ্রাফিক ডিজাইনারের সিভি'], ['resume', 'cv', 'designer', 'bangla'], 'bn', {
    name: 'সাবরিনা হক', role: 'গ্রাফিক ডিজাইনার', sub: 'ব্র্যান্ডিং, প্যাকেজিং আর সোশ্যাল মিডিয়া ডিজাইনে পাঁচ বছরের অভিজ্ঞতা। বাংলা টাইপোগ্রাফি নিয়ে কাজ করতে সবচেয়ে ভালোবাসি।', phone: '০১৭০০-০০০০০০', email: 'sabrina@example.com', web: 'sabrina.example', labels: BN_L,
    jobs: [
      { role: 'সিনিয়র গ্রাফিক ডিজাইনার', org: 'রঙধনু অ্যাডস', when: '২০২৩ – বর্তমান', text: 'ঈদ ও পূজার ক্যাম্পেইন, প্যাকেজিং ও বিলবোর্ড ডিজাইন।' },
      { role: 'জুনিয়র ডিজাইনার', org: 'পিক্সেলবে স্টুডিও', when: '২০২১ – ২০২৩', text: 'সোশ্যাল মিডিয়া পোস্ট ও লোগো ডিজাইন।' },
    ],
    edu: [{ role: 'বিএফএ (গ্রাফিক ডিজাইন)', org: 'চারুকলা অনুষদ (উদাহরণ)', when: '২০২১' }], skills: ['ইলাস্ট্রেটর', 'ফটোশপ', 'ফিগমা', 'বাংলা টাইপোগ্রাফি', 'প্যাকেজিং'], langs: ['বাংলা', 'ইংরেজি'], items: ['জাতীয় পোস্টার প্রতিযোগিতায় প্রথম ২০২৪'],
  }),
  cv('cv3-minimal-fresher', 'resumeMinimal', 'sky', 'poppins-dmsans', ['Fresh graduate resume', 'সদ্য স্নাতকের সিভি'], ['resume', 'cv', 'fresher', 'graduate'], 'en', {
    name: 'Nabila Sultana', role: 'Fresh graduate · Economics', sub: 'Economics graduate who loves data and field work. Looking for a first role in research or development programmes.', phone: '+880 1700 000000', email: 'nabila@example.com', place: 'Dhaka',
    jobs: [
      { role: 'Research intern', org: 'Policy Lab Bangladesh (example)', when: 'Jun – Dec 2026', text: 'Cleaned survey data for 3,000 households; drafted two policy briefs.' },
      { role: 'Volunteer enumerator', org: 'Youth for Census (example)', when: '2025', text: 'Ran 120 household interviews in Gazipur.' },
    ],
    edu: [{ role: 'BSS in Economics', org: 'Northbank University', when: '2026' }], skills: ['Stata', 'Excel', 'Survey design', 'Report writing', 'Presentation'], langs: ['Bangla', 'English'], items: ['Dean’s list, four semesters', 'Debate club secretary'],
  }),
];

/* ---------------- presentations ---------------- */
export const PRESENTATION3: Entry[] = [
  pr('pr3-photo-travel', 'c3DeckPhoto', 'ocean', 'jakarta-jakarta', ['Travel agency deck (photo)', 'ট্রাভেল এজেন্সির প্রেজেন্টেশন'], ['presentation', 'travel', 'tour', 'photo'], 'en', {
    kicker: 'Winter tours 2027', labels: { photo: 'beach' }, slides: [
      { kind: 'title', head: 'Seven Days, Three Coasts', sub: 'Cox’s Bazar, Saint Martin and Kuakata with Nodi Travels' },
      { kind: 'bullets', head: 'What is included', items: ['AC coach and launch|From Dhaka and back', 'Sea-view hotels|Twin sharing, breakfast included', 'Local guides|Bangla and English', 'Island day trip|Snorkelling and fresh seafood'] },
      { kind: 'agenda', head: 'The route', items: ['Day 1–2|Cox’s Bazar beach and Himchari', 'Day 3–4|Saint Martin island', 'Day 5–7|Kuakata sunrise and sunset'] },
      { kind: 'stats', head: 'Last season', stats: [{ v: '1,800', l: 'happy travellers' }, { v: '4.9', l: 'average rating' }, { v: '0', l: 'cancelled trips' }] },
      { kind: 'quote', head: 'Mitu, Dhaka', sub: 'Everything was arranged, we only had to enjoy the sea.' },
      { kind: 'end', head: 'Book by 15 December', sub: 'hello@noditravels.example · +880 1700 000000' },
    ],
  }),
  pr('pr3-photo-cafe-bn', 'c3DeckPhoto', 'terracotta', 'anek-montserrat', ['Café business plan deck (Bangla)', 'ক্যাফে ব্যবসা পরিকল্পনা'], ['presentation', 'business plan', 'cafe', 'bangla'], 'bn', {
    kicker: 'ব্যবসা পরিকল্পনা ২০২৭', labels: { photo: 'coffee' }, slides: [
      { kind: 'title', head: 'চা-কফির আড্ডাঘর', sub: 'রাজশাহী শহরে তরুণদের জন্য একটি সাশ্রয়ী ক্যাফে' },
      { kind: 'bullets', head: 'কেন এই ক্যাফে', items: ['শিক্ষার্থী|বিশ্ববিদ্যালয়ের পাশেই ২০ হাজার শিক্ষার্থী', 'দাম|৳৪০ থেকে শুরু চা ও কফি', 'পরিবেশ|পড়াশোনা ও আড্ডার জায়গা', 'স্থানীয় স্বাদ|রাজশাহীর আম দিয়ে বিশেষ পানীয়'] },
      { kind: 'stats', head: 'আর্থিক হিসাব', stats: [{ v: '৳১৮ লাখ', l: 'প্রাথমিক বিনিয়োগ' }, { v: '১৪ মাস', l: 'বিনিয়োগ ফেরত' }, { v: '১২', l: 'জনের কর্মসংস্থান' }], sub: 'আনুমানিক হিসাব; বাস্তব খরচ অনুযায়ী বদলাবে।' },
      { kind: 'split', head: 'প্রতিযোগীদের সাথে তুলনা', items: ['অন্যান্য ক্যাফে', 'দাম বেশি', 'বসার জায়গা কম', 'ওয়াইফাই দুর্বল', 'আমাদের ক্যাফে', 'শিক্ষার্থীবান্ধব দাম', '৬০ আসন', 'দ্রুত ইন্টারনেট'] },
      { kind: 'end', head: 'ধন্যবাদ', sub: 'যোগাযোগ: adda@example.com' },
    ],
  }),
  pr('pr3-photo-realestate', 'c3DeckPhoto', 'paper', 'dmserif-dmsans', ['Real estate project deck', 'রিয়েল এস্টেট প্রকল্প উপস্থাপনা'], ['presentation', 'real estate', 'property', 'photo'], 'en', {
    kicker: 'Project brief', labels: { photo: 'interior' }, slides: [
      { kind: 'title', head: 'Lakeview Residence', sub: '42 apartments beside the lake in Bashundhara · handover 2029' },
      { kind: 'bullets', head: 'Why Lakeview', items: ['Location|Five minutes to schools and the hospital', 'Light|Every flat faces the lake or the park', 'Safety|Earthquake-resistant design to BNBC 2020', 'Community|Rooftop garden, gym and prayer room'] },
      { kind: 'stats', head: 'At a glance', stats: [{ v: '42', l: 'apartments' }, { v: '1,650', l: 'sq ft average' }, { v: '14', l: 'floors' }] },
      { kind: 'agenda', head: 'Payment plan', items: ['Booking|10% with the application', 'Instalments|36 easy monthly payments', 'Handover|Final 10% at key handover'] },
      { kind: 'end', head: 'Visit the site office', sub: 'Open daily 10 AM – 6 PM · +880 1700 000000' },
    ],
  }),
  pr('pr3-lesson-science-bn', 'c3DeckLesson', 'mint', 'hind-poppins', ['Science lesson deck (Bangla)', 'বিজ্ঞান পাঠের প্রেজেন্টেশন'], ['presentation', 'lesson', 'science', 'school', 'bangla'], 'bn', {
    kicker: 'ষষ্ঠ শ্রেণি · বিজ্ঞান', icon: 'lucide:sprout', icons: ['lucide:sun', 'lucide:droplet', 'lucide:wind', 'lucide:leaf'], slides: [
      { kind: 'title', head: 'উদ্ভিদ কীভাবে খাদ্য তৈরি করে?', sub: 'সালোকসংশ্লেষণ: আলো থেকে খাবার' },
      { kind: 'agenda', head: 'আজ আমরা শিখব', items: ['সালোকসংশ্লেষণ কী', 'এর জন্য কী কী লাগে', 'পাতা কেন সবুজ', 'আমাদের জীবনে এর গুরুত্ব'] },
      { kind: 'bullets', head: 'খাদ্য তৈরির উপকরণ', items: ['সূর্যের আলো|শক্তির উৎস', 'পানি|মূল দিয়ে শোষণ করে', 'কার্বন ডাই-অক্সাইড|বাতাস থেকে পাতায় ঢোকে', 'ক্লোরোফিল|পাতার সবুজ রং'] },
      { kind: 'quote', head: 'মনে রাখো', sub: 'আলো + পানি + কার্বন ডাই-অক্সাইড → খাদ্য + অক্সিজেন' },
      { kind: 'split', head: 'নিজে যাচাই করো', items: ['সালোকসংশ্লেষণে কোন গ্যাস বের হয়?', 'পাতার সবুজ রঙের নাম কী?', 'রাতে কি গাছ খাদ্য তৈরি করে?', 'একটি পরীক্ষা করে দেখাও'] },
      { kind: 'end', head: 'বাড়ির কাজ', sub: 'একটি টবের গাছ দুই দিন অন্ধকারে রেখে পাতার রং খেয়াল করো এবং খাতায় লেখো।' },
    ],
  }),
  pr('pr3-lesson-english', 'c3DeckLesson', 'sunshine', 'fredoka-nunito', ['English grammar lesson deck', 'ইংরেজি ব্যাকরণ পাঠ'], ['presentation', 'lesson', 'english', 'school'], 'en', {
    kicker: 'Class 5 · English', icon: 'lucide:languages', icons: ['lucide:clock', 'lucide:repeat', 'lucide:calendar', 'lucide:message-circle'], slides: [
      { kind: 'title', head: 'The Simple Present Tense', sub: 'Talking about habits, facts and routines' },
      { kind: 'agenda', head: 'Learning goals', items: ['Say what the simple present is', 'Add -s or -es correctly', 'Write five sentences about your day'] },
      { kind: 'bullets', head: 'When do we use it?', items: ['Habits|I drink milk every morning.', 'Facts|The sun rises in the east.', 'Routines|School starts at 8 AM.', 'Likes|My sister loves mangoes.'] },
      { kind: 'stats', head: 'Spot the rule', stats: [{ v: 'I play', l: 'I / you / we / they' }, { v: 'She plays', l: 'he / she / it + s' }, { v: 'He goes', l: 'o, ch, sh, s, x + es' }] },
      { kind: 'split', head: 'Quick quiz', items: ['Rina (go) to school by bus.', 'Birds (fly) in the sky.', 'My father (watch) the news.', 'We (eat) rice for lunch.'] },
      { kind: 'end', head: 'Homework', sub: 'Write six sentences about what your family does every Friday.' },
    ],
  }),
  pr('pr3-lesson-math-bn', 'c3DeckLesson', 'sky', 'baloo-hind', ['Maths lesson deck (Bangla)', 'গণিত পাঠের প্রেজেন্টেশন'], ['presentation', 'lesson', 'math', 'school', 'bangla'], 'bn', {
    kicker: 'চতুর্থ শ্রেণি · গণিত', icon: 'lucide:calculator', icons: ['lucide:pizza', 'lucide:cookie', 'lucide:apple', 'lucide:candy'], slides: [
      { kind: 'title', head: 'ভগ্নাংশের সহজ পাঠ', sub: 'একটি পুরো জিনিসকে সমান ভাগে ভাগ করা' },
      { kind: 'agenda', head: 'আজকের লক্ষ্য', items: ['ভগ্নাংশ চিনতে পারা', 'লব ও হর বোঝা', 'ছবি দেখে ভগ্নাংশ লেখা'] },
      { kind: 'bullets', head: 'চারপাশে ভগ্নাংশ', items: ['পিঠা|৪ ভাগের ১ ভাগ = ১/৪', 'রুটি|২ ভাগের ১ ভাগ = ১/২', 'আপেল|৩ ভাগের ২ ভাগ = ২/৩', 'চকলেট|৮ ভাগের ৩ ভাগ = ৩/৮'] },
      { kind: 'stats', head: 'ভগ্নাংশের অংশ', stats: [{ v: '৩', l: 'লব: কত ভাগ নিলাম' }, { v: '—', l: 'ভাগ রেখা' }, { v: '৪', l: 'হর: মোট কত ভাগ' }] },
      { kind: 'split', head: 'অনুশীলন', items: ['৬ ভাগের ১ ভাগ লেখো', '১/২ আর ২/৪ কি সমান?', '৫/৮ এর লব কত?', 'একটি ছবি এঁকে ৩/৫ দেখাও'] },
      { kind: 'end', head: 'শাবাশ!', sub: 'বাড়ির কাজ: পাঠ্যবইয়ের অনুশীলনী ৫.১ এর ১ থেকে ৬ নম্বর।' },
    ],
  }),
  pr('pr3-grid-ngo-report', 'p2DeckGrid', 'lime', 'grotesk-plex', ['NGO impact report deck', 'এনজিও প্রভাব প্রতিবেদন'], ['presentation', 'ngo', 'impact', 'report'], 'en', {
    kicker: 'Impact report 2026', slides: [
      { kind: 'title', head: 'Clean Water, Fewer Sick Days', sub: 'Uttaran Foundation · tube wells and hygiene in Satkhira' },
      { kind: 'stats', head: 'The year in numbers', stats: [{ v: '312', l: 'arsenic-safe tube wells' }, { v: '48k', l: 'people with safe water' }, { v: '−37%', l: 'diarrhoea cases in children' }] },
      { kind: 'bullets', head: 'What worked', items: ['Women’s committees|Look after every well', 'Hygiene clubs|In 64 primary schools', 'Water tests|Every quarter', 'Local mechanics|Paid by the village'] },
      { kind: 'agenda', head: '2027 plan', items: ['Q1|Expand to Khulna', 'Q2|Solar pumps pilot', 'Q3|Rainwater tanks', 'Q4|Independent evaluation'] },
      { kind: 'end', head: 'Thank you to our donors', sub: 'uttaran.example/report' },
    ],
  }),
  pr('pr3-ed-wedding-bn', 'p2DeckEditorial', 'blush', 'tiro-cormorant', ['Wedding slideshow deck (Bangla)', 'বিয়ের অনুষ্ঠানের স্লাইড'], ['presentation', 'wedding', 'family', 'bangla'], 'bn', {
    kicker: 'শুভ বিবাহ', icon: 'lucide:heart', icons: ['lucide:flower-2', 'lucide:utensils', 'lucide:mic', 'lucide:camera'], slides: [
      { kind: 'title', head: 'তাসনিম ও ফাহিম', sub: 'আমাদের গল্প, আমাদের আনন্দ · ২৯ জানুয়ারি ২০২৭' },
      { kind: 'agenda', head: 'আমাদের পথচলা', items: ['২০১৯|বিশ্ববিদ্যালয়ে প্রথম দেখা', '২০২২|প্রথম একসাথে ভ্রমণ, সিলেট', '২০২৬|পারিবারিক সম্মতি', '২০২৭|শুভ বিবাহ'] },
      { kind: 'bullets', head: 'আজকের আয়োজন', items: ['আকদ|বাদ আসর', 'প্রীতিভোজ|সন্ধ্যা ৭টা', 'গান|পরিবারের শিল্পীরা', 'ছবি|ফটো বুথে আসুন'] },
      { kind: 'quote', head: 'বর-কনের পক্ষ থেকে', sub: 'আপনাদের দোয়া আর ভালোবাসাই আমাদের সবচেয়ে বড় উপহার।' },
      { kind: 'end', head: 'ধন্যবাদ', sub: 'আলম ও হক পরিবার' },
    ],
  }),
  pr('pr3-clean-training', 'deckClean', 'slate', 'poppins-dmsans', ['Staff training deck', 'কর্মী প্রশিক্ষণ প্রেজেন্টেশন'], ['presentation', 'training', 'office', 'safety'], 'en', {
    kicker: 'Staff training', slides: [
      { kind: 'title', head: 'Fire Safety at Work', sub: 'Twenty minutes that could save a life' },
      { kind: 'agenda', head: 'Today', items: ['How fires start', 'Using an extinguisher', 'Evacuation routes', 'Drill on Thursday'] },
      { kind: 'bullets', head: 'Remember P.A.S.S.', items: ['Pull the pin', 'Aim at the base of the fire', 'Squeeze the handle', 'Sweep side to side'] },
      { kind: 'stats', head: 'Our building', stats: [{ v: '24', l: 'extinguishers' }, { v: '3', l: 'fire exits' }, { v: '2 min', l: 'target evacuation' }] },
      { kind: 'end', head: 'Questions?', sub: 'Safety desk · extension 110' },
    ],
  }),
  pr('pr3-bold-launch-bn', 'deckBold', 'royal', 'anek-montserrat', ['Product launch deck (Bangla)', 'পণ্য উদ্বোধন প্রেজেন্টেশন'], ['presentation', 'launch', 'product', 'bangla'], 'bn', {
    kicker: 'নতুন পণ্য', slides: [
      { kind: 'title', head: 'কৃষিবন্ধু অ্যাপ ২.০', sub: 'কৃষকের হাতে আবহাওয়া, বাজারদর আর পরামর্শ' },
      { kind: 'agenda', head: 'আলোচ্য বিষয়', items: ['সমস্যা', 'আমাদের সমাধান', 'নতুন ফিচার', 'পরিকল্পনা'] },
      { kind: 'bullets', head: 'নতুন যা আছে', items: ['বাংলায় কণ্ঠস্বরে প্রশ্ন', 'ইন্টারনেট ছাড়াও কাজ করে', 'স্থানীয় বাজারদর প্রতিদিন', 'ছবি তুলে রোগ শনাক্ত'] },
      { kind: 'stats', head: 'এক বছরে', stats: [{ v: '৩ লাখ', l: 'কৃষক ব্যবহারকারী' }, { v: '৬৪', l: 'জেলায় সেবা' }, { v: '২৫%', l: 'ফলন বৃদ্ধি (জরিপ)' }] },
      { kind: 'end', head: 'ধন্যবাদ', sub: 'krishibondhu.example' },
    ],
  }),
  pr('pr3-grid-portfolio', 'p2DeckGrid', 'sunshine', 'bebas-inter', ['Photography portfolio deck', 'ফটোগ্রাফি পোর্টফোলিও'], ['presentation', 'portfolio', 'photography'], 'en', {
    kicker: 'Portfolio 2027', slides: [
      { kind: 'title', head: 'Rivers and the People Who Live on Them', sub: 'Documentary photography by Sajid Hasan' },
      { kind: 'bullets', head: 'Series', items: ['Char Life|Families on shifting river islands', 'The Last Ferrymen|Boats before the bridges', 'Monsoon Markets|Floating trade in Barishal', 'Salt|Women of the coastal salt fields'] },
      { kind: 'stats', head: 'Exhibited', stats: [{ v: '6', l: 'solo shows' }, { v: '11', l: 'countries' }, { v: '3', l: 'awards' }] },
      { kind: 'agenda', head: 'Clients', items: ['2024|International NGO annual report', '2025|Travel magazine cover story', '2026|Museum river exhibition'] },
      { kind: 'end', head: 'Let’s work together', sub: 'sajid.example · +880 1700 000000' },
    ],
  }),
];

/* ---------------- report covers ---------------- */
export const REPORTCOVER3: Entry[] = [
  rc('rc3-photo-annual', 'c3RepPhoto', 'forest', 'playfair-lato', ['Annual report cover (photo)', 'বার্ষিক প্রতিবেদনের প্রচ্ছদ'], ['report cover', 'annual report', 'ngo', 'photo'], 'en', {
    kicker: 'Annual report 2026', head: 'Growing Together on the Char Islands', sub: 'Farming, schooling and savings with 12,000 families in Kurigram and Gaibandha', brand: 'Chorer Alo Foundation', date: 'January 2027', labels: { photo: 'bangladesh' },
  }),
  rc('rc3-photo-tea-bn', 'c3RepPhoto', 'emerald', 'notoserif-hind', ['Research report cover (Bangla)', 'গবেষণা প্রতিবেদনের প্রচ্ছদ'], ['report cover', 'research', 'tea', 'bangla'], 'bn', {
    kicker: 'গবেষণা প্রতিবেদন', head: 'চা-শ্রমিকদের মজুরি ও জীবনমান', sub: 'মৌলভীবাজার ও হবিগঞ্জের ২০টি বাগানের জরিপভিত্তিক বিশ্লেষণ', brand: 'উন্নয়ন গবেষণা কেন্দ্র (উদাহরণ)', date: 'ফেব্রুয়ারি ২০২৭', labels: { photo: 'tea' },
  }),
  rc('rc3-photo-city', 'c3RepPhoto', 'midnight', 'grotesk-plex', ['Urban study report cover', 'নগর সমীক্ষা প্রতিবেদন'], ['report cover', 'city', 'study', 'photo'], 'en', {
    kicker: 'Policy study', head: 'Walkable Dhaka: Footpaths, Heat and Safety', sub: 'Findings from 40 km of street audits in six wards', brand: 'Urban Futures Lab', date: 'March 2027', labels: { photo: 'city' },
  }),
  rc('rc3-geo-business', 'c3RepGeo', 'coral', 'montserrat-opensans', ['Business report cover (geometric)', 'ব্যবসায়িক প্রতিবেদনের প্রচ্ছদ'], ['report cover', 'business', 'geometric'], 'en', {
    note: '2026', kicker: 'Business review', head: 'Annual Sales & Market Report', sub: 'Performance by region, product line and channel, with priorities for 2027.', brand: 'Mishti Foods Ltd.', date: 'Board meeting · January 2027',
  }),
  rc('rc3-geo-bn', 'c3RepGeo', 'sky', 'anek-montserrat', ['Project report cover (Bangla)', 'প্রকল্প প্রতিবেদনের প্রচ্ছদ'], ['report cover', 'project', 'bangla', 'geometric'], 'bn', {
    note: '২০২৭', kicker: 'প্রকল্প সমাপনী প্রতিবেদন', head: 'ডিজিটাল ক্লাসরুম প্রকল্প', sub: 'রংপুর বিভাগের ৫০টি মাধ্যমিক বিদ্যালয়ে মাল্টিমিডিয়া শ্রেণিকক্ষ স্থাপন ও শিক্ষক প্রশিক্ষণ।', brand: 'আলোর পথে শিক্ষা ট্রাস্ট', date: 'জানুয়ারি ২০২৭',
  }),
  rc('rc3-geo-thesis', 'c3RepGeo', 'lavender', 'dmserif-dmsans', ['Thesis cover', 'থিসিসের প্রচ্ছদ'], ['report cover', 'thesis', 'university'], 'en', {
    note: '2027', kicker: 'Undergraduate thesis', head: 'Machine Translation for Low-Resource Bangla Dialects', sub: 'Submitted in partial fulfilment of the requirements for the degree of BSc in Computer Science and Engineering', brand: 'Northbank University · Department of CSE', date: 'Supervisor: Dr. Farhana Kabir',
  }),
  rc('rc3-assign-bn', 'c3RepAssignment', 'royal', 'notoserif-hind', ['Assignment cover page (Bangla)', 'অ্যাসাইনমেন্টের কভার পেজ'], ['report cover', 'assignment', 'university', 'bangla'], 'bn', {
    brand: 'জাতীয় বিশ্ববিদ্যালয় (উদাহরণ কলেজ)', place: 'ব্যবস্থাপনা বিভাগ', kicker: 'অ্যাসাইনমেন্ট', head: 'বাংলাদেশের ক্ষুদ্র ও মাঝারি শিল্পে অর্থায়নের সমস্যা', labels: { course: 'কোর্স: উদ্যোক্তা উন্নয়ন · কোর্স কোড: ২২২৪', panels: 'জমাদান করা হলো|জমাদানকারী' },
    items: ['নাম|ড. মাহমুদা আক্তার', 'পদবি|সহযোগী অধ্যাপক', 'বিভাগ|ব্যবস্থাপনা বিভাগ'], skills: ['নাম|সাদিয়া ইসলাম', 'রোল|২১৪৫', 'রেজি. নং|০০০০০০০০', 'বর্ষ|তৃতীয়'], date: 'জমাদানের তারিখ: ১৮ জানুয়ারি ২০২৭', icon: 'lucide:book-open',
  }),
  rc('rc3-assign-lab', 'c3RepAssignment', 'ocean', 'jakarta-jakarta', ['Lab report cover page', 'ল্যাব রিপোর্টের কভার পেজ'], ['report cover', 'lab report', 'university'], 'en', {
    brand: 'Eastern Institute of Technology', place: 'Department of Electrical and Electronic Engineering', kicker: 'Lab report', head: 'Experiment 4: Characteristics of a Full-Wave Bridge Rectifier', labels: { course: 'Course: EEE 2104 · Electronics I Lab', panels: 'Submitted to|Submitted by' },
    items: ['Name|Engr. Rafiqul Islam', 'Designation|Lecturer', 'Department|EEE'], skills: ['Name|Tahmid Hasan', 'Student ID|2104031', 'Section|B', 'Group|03'], date: 'Date of submission: 21 January 2027', icon: 'lucide:zap',
  }),
  rc('rc3-assign-school', 'c3RepAssignment', 'forest', 'baloo-hind', ['School project cover page', 'স্কুল প্রজেক্টের কভার পেজ'], ['report cover', 'assignment', 'school', 'bangla'], 'bn', {
    brand: 'শাপলা উচ্চ বিদ্যালয়', place: 'কলেজ রোড, ময়মনসিংহ', kicker: 'প্রজেক্ট', head: 'আমাদের এলাকার জলবায়ু পরিবর্তনের প্রভাব', labels: { course: 'বিষয়: বিজ্ঞান · অষ্টম শ্রেণি', panels: 'শিক্ষক|শিক্ষার্থী' },
    items: ['নাম|মোঃ কামাল হোসেন', 'পদবি|সহকারী শিক্ষক (বিজ্ঞান)'], skills: ['নাম|আরিফা সুলতানা', 'রোল|০৭', 'শাখা|ক'], date: 'জমার তারিখ: ২৮ জানুয়ারি ২০২৭', icon: 'lucide:globe',
  }),
  rc('rc3-band-strategy', 'c3RepBand', 'crimson', 'oswald-sourcesans', ['Strategy document cover', 'কৌশলপত্রের প্রচ্ছদ'], ['report cover', 'strategy', 'business'], 'en', {
    note: '2027', brand: 'Padma Logistics', head: 'Five-Year Growth Strategy', sub: 'How we reach every district within 24 hours by 2031: network, people, technology and partners.', labels: { contents: 'Inside' }, items: ['Where we are today|04', 'Customers and markets|09', 'Network plan|15', 'People and culture|22', 'Technology roadmap|28', 'Financial outlook|34'], date: 'Confidential · Board edition · February 2027',
  }),
];

/* ---------------- newsletters ---------------- */
export const NEWSLETTER3: Entry[] = [
  nl('nl3-classic-community', 'c3NewsClassic', 'forest', 'notoserif-playfair', ['Community newsletter (classic)', 'কমিউনিটি নিউজলেটার (ক্লাসিক)'], ['newsletter', 'community', 'neighbourhood'], 'en', {
    brand: 'The Lake Road Times', kicker: 'Issue 14 · Neighbourhood news', date: 'January 2027', labels: { lead: 'Cover story', tag1: 'Green corner', tag2: 'Our people', events: 'Coming up', photo: 'plants' },
    quote: 'I walk here every evening. This is the first winter I can see the water again.', author: 'Shahana Begum, resident since 1994',
    head: 'Our Lake Gets a Second Life', sub: 'After six Saturdays of clean-up, 180 volunteers removed four tonnes of plastic from the lake. The ward office has agreed to install two new bins and lights on the walking path. Fish are back, and so are the evening walkers.',
    items: ['Rooftop gardens are spreading|Thirty-two homes now grow chillies, spinach and tomatoes on their roofs. The garden club meets every second Friday to swap seeds and tips.', 'Meet Rahim chacha, our night guard|For 22 years he has known every car, every cat and every late-coming student on Lake Road. This month we say thank you.'],
    jobs: [{ role: 'Winter clothes drive', org: 'Community hall, 10 AM', when: 'Sat 9 Jan' }, { role: 'Children’s art day', org: 'Lake Park', when: 'Fri 22 Jan' }, { role: 'Free eye camp', org: 'Ward office', when: 'Sat 6 Feb' }],
    web: 'lakeroad.example · Send news to news@lakeroad.example',
  }),
  nl('nl3-classic-bn', 'c3NewsClassic', 'crimson', 'notoserif-hind', ['Club newsletter (Bangla)', 'ক্লাবের নিউজলেটার'], ['newsletter', 'club', 'bangla'], 'bn', {
    brand: 'পাঠচক্র বার্তা', kicker: 'সংখ্যা ৭ · মাসিক পত্রিকা', date: 'ফেব্রুয়ারি ২০২৭', labels: { lead: 'প্রধান খবর', tag1: 'বই আলোচনা', tag2: 'সদস্য কথা', events: 'আসছে', photo: 'books' },
    quote: 'একটি ভালো বই মানে একজন বিশ্বস্ত বন্ধু, যে কখনো ছেড়ে যায় না।', author: 'পাঠচক্রের সভাপতি',
    head: 'বইমেলায় পাঠচক্রের নিজস্ব স্টল', sub: 'এবারের একুশে বইমেলায় প্রথমবারের মতো আমাদের পাঠচক্রের একটি ছোট স্টল থাকছে। সদস্যদের লেখা গল্পসংকলন "নদীর ধারে" প্রকাশিত হবে মেলার দ্বিতীয় সপ্তাহে।',
    items: ['এ মাসের বই: পদ্মা নদীর মাঝি|মানিক বন্দ্যোপাধ্যায়ের এই উপন্যাস নিয়ে আলোচনায় উঠে এসেছে জেলেজীবনের সংগ্রাম আর মানুষের স্বপ্ন। পরের আড্ডায় আমরা আলোচনা করব হুমায়ূন আহমেদের একটি বই নিয়ে।', 'নতুন সদস্য ১২ জন|এ মাসে আমাদের পরিবারে যোগ দিয়েছেন বারো জন নতুন পাঠক, যাঁদের মধ্যে পাঁচ জন স্কুলের শিক্ষার্থী। সবাইকে স্বাগতম।'],
    jobs: [{ role: 'মাসিক পাঠ আড্ডা', org: 'গণগ্রন্থাগার, বিকাল ৪টা', when: '৫ ফেব্রুয়ারি' }, { role: 'বইমেলা ভ্রমণ', org: 'টিএসসি থেকে যাত্রা', when: '১২ ফেব্রুয়ারি' }, { role: 'কবিতা পাঠের সন্ধ্যা', org: 'ছাদবাগান, সন্ধ্যা ৬টা', when: '২১ ফেব্রুয়ারি' }],
    web: 'pathchakra.example · লেখা পাঠান: lekha@pathchakra.example',
  }),
  nl('nl3-classic-company', 'c3NewsClassic', 'slate', 'grotesk-plex', ['Company newsletter', 'প্রতিষ্ঠানের নিউজলেটার'], ['newsletter', 'company', 'office'], 'en', {
    brand: 'Inside Padma', kicker: 'Staff newsletter · Q1', date: 'March 2027', labels: { lead: 'Big news', tag1: 'Team spotlight', tag2: 'Wellbeing', events: 'Diary', photo: 'workspace' },
    quote: 'The hub was built by people who believed next-day delivery to the hills was possible.', author: 'Operations director',
    head: 'The Chattogram Hub Opens Its Doors', sub: 'Our new 60,000 sq ft sorting hub went live on 1 March. It doubles our capacity in the south-east and brings next-day delivery to Cox’s Bazar and Rangamati for the first time.',
    items: ['Meet the night shift|Thirty-eight colleagues keep parcels moving between 10 PM and 6 AM. We spent a night with them, with tea.', 'Your health, our priority|Free health check-ups every Thursday this month at all hubs, plus a new counselling helpline for staff and families.'],
    jobs: [{ role: 'Town hall with the CEO', org: 'Head office + online', when: 'Thu 18 Mar' }, { role: 'Independence Day holiday', org: 'All offices closed', when: 'Fri 26 Mar' }, { role: 'Cricket tournament final', org: 'Tongi ground', when: 'Sat 3 Apr' }],
    web: 'Got a story? Write to inside@padma.example',
  }),
  nl('nl3-modern-startup', 'c3NewsModern', 'midnight', 'jakarta-jakarta', ['Startup newsletter (modern)', 'স্টার্টআপ নিউজলেটার'], ['newsletter', 'startup', 'modern'], 'en', {
    brand: 'Lipi Monthly', kicker: 'Product & company update', date: 'January 2027', labels: { inside: 'In this issue', photo: 'tech' },
    quote: 'My grandmother sent her first Bangla message by voice. She called me right after to check I got it.', author: 'Lipi user, Rajshahi',
    head: 'Voice Typing Arrives in Lipi', sub: 'You can now speak Bangla and watch it appear, even offline. In tests with 400 users, voice typing was three times faster than tapping, and it works in Sylheti and Chatgaiya accents too.',
    stats: [{ v: '210k', l: 'monthly users' }, { v: '3×', l: 'faster with voice' }, { v: '4.8★', l: 'store rating' }],
    items: ['We are hiring|Two Android engineers and a linguist to join our Dhaka team. Remote friendly.', 'Community meetup|Fifty users joined our first meetup. Top request: a dark theme. It is coming.'],
    phone: '+880 1700 000000', email: 'hello@lipi.example', web: 'lipi.example',
  }),
  nl('nl3-modern-ngo-bn', 'c3NewsModern', 'emerald', 'hind-poppins', ['NGO newsletter (Bangla)', 'এনজিও নিউজলেটার'], ['newsletter', 'ngo', 'bangla'], 'bn', {
    brand: 'উত্তরণ বার্তা', kicker: 'ত্রৈমাসিক বার্তা', date: 'জানুয়ারি – মার্চ ২০২৭', labels: { inside: 'এই সংখ্যায়', photo: 'bangladesh' },
    quote: 'আগে বর্ষায় মেয়েকে স্কুলে পাঠাতে পারতাম না, এখন নৌকা এসে নিয়ে যায়।', author: 'আমেনা খাতুন, অভিভাবক',
    head: 'চরের স্কুলে নৌকায় যায় শিশুরা', sub: 'বর্ষায় যখন রাস্তা ডুবে যায়, তখন আমাদের তিনটি স্কুল-নৌকা প্রতিদিন ৩২০ জন শিশুকে স্কুলে পৌঁছে দেয়। এই বছর ঝরে পড়ার হার ১৮% থেকে নেমে এসেছে ৬%-এ।',
    stats: [{ v: '৩২০', l: 'শিশু প্রতিদিন' }, { v: '৬%', l: 'ঝরে পড়ার হার' }, { v: '১২', l: 'জন নারী মাঝি' }],
    items: ['শীতবস্ত্র বিতরণ|কুড়িগ্রামের ১,৫০০ পরিবারে কম্বল ও গরম কাপড় পৌঁছে দিয়েছেন আমাদের স্বেচ্ছাসেবকেরা।', 'নারী উদ্যোক্তা মেলা|৪০ জন নারী উদ্যোক্তা তাঁদের হাতের কাজ বিক্রি করেছেন দুই দিনের মেলায়।'],
    phone: '০১৭০০-০০০০০০', email: 'info@uttoron.example', web: 'uttoron.example',
  }),
  nl('nl3-modern-clinic', 'c3NewsModern', 'mint', 'poppins-dmsans', ['Clinic health newsletter', 'ক্লিনিকের স্বাস্থ্য নিউজলেটার'], ['newsletter', 'health', 'clinic'], 'en', {
    brand: 'Healthy Homes', kicker: 'Shanti Clinic health letter', date: 'Winter 2027', labels: { inside: 'Inside', photo: 'fitness' },
    quote: 'Most winter illnesses are prevented at home, with warm water, clean hands and rest.', author: 'Dr. Nasrin Sultana, paediatrician',
    head: 'Stay Well This Winter', sub: 'Cold mornings bring coughs, dry skin and joint pain. Our doctors share simple habits that help: warm water, morning sun, a daily walk and getting the flu shot early.',
    stats: [{ v: '30 min', l: 'daily walk' }, { v: '8', l: 'glasses of water' }, { v: '1', l: 'flu shot a year' }],
    items: ['Ask the doctor|Is it safe to bathe a baby in winter? Yes, in warm water, quickly, and in a closed room.', 'New: evening clinic|Our paediatric clinic is now open until 9 PM on weekdays.'],
    phone: '+880 1700 000000', email: 'care@shanti.example', web: 'shanticlinic.example',
  }),
  nl('nl3-school-bn', 'c3NewsSchool', 'sky', 'baloo-hind', ['School newsletter (Bangla)', 'স্কুলের নিউজলেটার'], ['newsletter', 'school', 'bangla', 'kids'], 'bn', {
    brand: 'কিশলয় বার্তা', kicker: 'কিশলয় কিন্ডারগার্টেন', date: 'জানুয়ারি ২০২৭', labels: { wins: 'আমাদের অর্জন', events: 'মনে রাখার দিন', photo: 'kids' },
    head: 'প্রধান শিক্ষিকার কথা', sub: 'প্রিয় অভিভাবক, নতুন বছরে নতুন বই হাতে পেয়ে শিশুদের মুখের হাসি আমাদের সবচেয়ে বড় আনন্দ। এ বছর আমরা প্রতিদিন পনেরো মিনিট "গল্পের সময়" চালু করছি। ঘরেও শিশুর সাথে একটি গল্প পড়ুন।', name: 'ফারজানা ইয়াসমিন, প্রধান শিক্ষিকা',
    items: ['জেলা শিশু চিত্রাঙ্কন প্রতিযোগিতায় আমাদের তিন জন পুরস্কার পেয়েছে', 'বার্ষিক ক্রীড়ায় নতুন রেকর্ড: ১২৫ জন শিশুর অংশগ্রহণ', 'পাঠাগারে ৩০০টি নতুন ছবির বই'], icons: ['lucide:palette', 'lucide:trophy', 'lucide:book-open'],
    jobs: [{ role: 'অভিভাবক সভা', org: 'সকাল ১০টা, হলরুম', when: '১৬|জানু' }, { role: 'বিজ্ঞান মেলা', org: 'সব শ্রেণি অংশ নেবে', when: '১১|ফেব্রু' }, { role: 'শহীদ দিবস', org: 'প্রভাতফেরি, সকাল ৭টা', when: '২১|ফেব্রু' }, { role: 'স্বাধীনতা দিবস', org: 'ছুটি', when: '২৬|মার্চ' }],
    web: 'kishaloy.example · ০১৭০০-০০০০০০',
  }),
  nl('nl3-school-en', 'c3NewsSchool', 'sunshine', 'fredoka-nunito', ['School newsletter', 'স্কুল নিউজলেটার (ইংরেজি)'], ['newsletter', 'school', 'kids'], 'en', {
    brand: 'Little Lights News', kicker: 'Term 2 newsletter', date: 'February 2027', labels: { wins: 'Our stars', events: 'Dates to remember', photo: 'school' },
    head: 'A Note from the Principal', sub: 'Dear families, what a busy start to the term! Our Class 4 students planted a vegetable patch, Class 2 wrote their first letters to pen pals in Sylhet, and the whole school sang at the Ekushey programme.', name: 'Ms. Rumana Haque, Principal',
    items: ['Class 5 won the inter-school spelling bee', 'Our football team reached the district semi-final', 'Ten students joined the new coding club'], icons: ['lucide:spell-check', 'lucide:volleyball', 'lucide:code'],
    jobs: [{ role: 'Language Day assembly', org: 'Parents welcome, 8 AM', when: '21|Feb' }, { role: 'Science fair', org: 'School hall', when: '4|Mar' }, { role: 'Mid-term tests begin', org: 'Timetable in the diary', when: '15|Mar' }, { role: 'Holiday', org: 'Independence Day', when: '26|Mar' }],
    web: 'littlelights.example · office@littlelights.example',
  }),
  nl('nl3-school-madrasa-bn', 'c3NewsSchool', 'forest', 'notoserif-hind', ['Madrasa newsletter (Bangla)', 'মাদ্রাসার নিউজলেটার'], ['newsletter', 'madrasa', 'school', 'bangla'], 'bn', {
    brand: 'নূরানী বার্তা', kicker: 'দারুল উলুম নূরানী মাদ্রাসা', date: 'রমজান ১৪৪৮ সংখ্যা', labels: { wins: 'শিক্ষার্থীদের সাফল্য', events: 'গুরুত্বপূর্ণ তারিখ', photo: 'books' },
    head: 'মুহতামিম সাহেবের বাণী', sub: 'সম্মানিত অভিভাবকবৃন্দ, এ বছর আমাদের শিক্ষার্থীরা হিফজ ও সাধারণ শিক্ষা দুই ক্ষেত্রেই চমৎকার ফল করেছে। রমজানে শিশুদের নিয়মিত পড়াশোনা ও স্বাস্থ্যের দিকে খেয়াল রাখার অনুরোধ রইল।', name: 'মাওলানা আব্দুল হালিম, মুহতামিম',
    items: ['জাতীয় হিফজ প্রতিযোগিতায় দ্বিতীয় স্থান', 'দাখিল পরীক্ষায় ১০০% পাস', 'নতুন কম্পিউটার ল্যাবে ২০টি কম্পিউটার'], icons: ['lucide:book-open', 'lucide:graduation-cap', 'lucide:monitor'],
    jobs: [{ role: 'ইফতার মাহফিল', org: 'মাদ্রাসা প্রাঙ্গণ', when: '১৮|রমজান' }, { role: 'ঈদের ছুটি শুরু', org: 'সকল শ্রেণি', when: '২৫|রমজান' }, { role: 'নতুন ভর্তি', org: 'অফিস কক্ষ', when: '১০|শাওয়াল' }],
    web: 'nurani.example · ০১৭০০-০০০০০০',
  }),
  nl('nl3-modern-realestate', 'c3NewsModern', 'ivory', 'dmserif-dmsans', ['Property newsletter', 'প্রপার্টি নিউজলেটার'], ['newsletter', 'real estate', 'property'], 'en', {
    brand: 'Homefront', kicker: 'Lakeview Builders · residents’ letter', date: 'Spring 2027', labels: { inside: 'This issue', photo: 'interior' },
    quote: 'We watched our flat go up floor by floor. Getting the keys feels unreal.', author: 'Future resident, Tower B',
    head: 'Tower B Is Ready for Handover', sub: 'Keys for all 42 flats in Tower B will be handed over from 1 April. Our team will walk you through every room, meter and fire exit before you sign.',
    stats: [{ v: '42', l: 'flats in Tower B' }, { v: '1 Apr', l: 'handover starts' }, { v: '24/7', l: 'security desk' }],
    items: ['Rooftop garden opens|Residents can now book the rooftop garden for family events. Book at the management office.', 'Tower C update|Piling is complete and the ground floor slab is cast. On track for 2029.'],
    phone: '+880 1700 000000', email: 'care@lakeview.example', web: 'lakeview.example',
  }),
];

const ws = def('worksheet');
const nt = def('notice');
const cl = def('calendar');
const pl = def('planner');
const bk = def('book-cover');

/* ---------------- worksheets ---------------- */
export const WORKSHEET3: Entry[] = [
  ws('ws3-trace-vowels-bn', 'c3WsTrace', 'coral', 'baloo-hind', ['Bangla vowels tracing worksheet', 'স্বরবর্ণ লেখা অনুশীলন'], ['worksheet', 'tracing', 'bangla alphabet', 'kids', 'preschool'], 'bn', {
    head: 'স্বরবর্ণ লিখি', kicker: 'বাংলা · প্রাক-প্রাথমিক', sub: 'প্রথম অক্ষরটি দেখে ফোঁটা ফোঁটা দাগের ওপর পেনসিল বুলিয়ে অক্ষরগুলো লেখো।', icon: 'noto:pencil',
    items: ['অ|অজগর', 'আ|আনারস', 'ই|ইঁদুর', 'ঈ|ঈগল', 'উ|উট', 'ঊ|ঊষা'], icons: ['noto:snake', 'noto:pineapple', 'noto:mouse-face', 'noto:eagle', 'noto:camel', 'noto:sunrise'], note: 'শাবাশ! প্রতিদিন একটু একটু করে লিখলে হাতের লেখা সুন্দর হয়।',
  }),
  ws('ws3-trace-consonants-bn', 'c3WsTrace', 'mint', 'baloo-hind', ['Bangla consonants tracing worksheet', 'ব্যঞ্জনবর্ণ লেখা অনুশীলন'], ['worksheet', 'tracing', 'bangla alphabet', 'kids'], 'bn', {
    head: 'ব্যঞ্জনবর্ণ লিখি', kicker: 'বাংলা · প্রথম শ্রেণি', sub: 'ছবির নাম বলো, তারপর অক্ষরগুলোর ওপর হাত ঘুরিয়ে লেখো।', icon: 'noto:crayon',
    items: ['ক|কলা', 'খ|খরগোশ', 'গ|গরু', 'ঘ|ঘড়ি', 'ঙ|ব্যাঙ', 'চ|চশমা'], icons: ['noto:banana', 'noto:rabbit-face', 'noto:cow-face', 'noto:watch', 'noto:frog', 'noto:glasses'], note: 'ঙ শব্দের শেষে বসে, যেমন ব্যাঙ, রং।',
  }),
  ws('ws3-trace-abc', 'c3WsTrace', 'sky', 'fredoka-nunito', ['ABC tracing worksheet', 'ইংরেজি বর্ণ লেখা অনুশীলন'], ['worksheet', 'tracing', 'english alphabet', 'kids'], 'en', {
    head: 'Trace the Letters', kicker: 'English · Nursery', sub: 'Say the picture name, then trace each letter from top to bottom.', icon: 'noto:pencil',
    items: ['A|Apple', 'B|Ball', 'C|Cat', 'D|Dog', 'E|Elephant', 'F|Fish'], icons: ['noto:red-apple', 'noto:soccer-ball', 'noto:cat-face', 'noto:dog-face', 'noto:elephant', 'noto:fish'], note: 'Great job! Colour a star when you finish each row.',
  }),
  ws('ws3-math-add-bn', 'c3WsMath', 'sunshine', 'baloo-hind', ['Addition worksheet (Bangla)', 'যোগ অনুশীলনী'], ['worksheet', 'math', 'addition', 'kids', 'bangla'], 'bn', {
    head: 'গুনি ও যোগ করি', kicker: 'গণিত · প্রথম শ্রেণি', sub: 'ছবি গুনে বাক্সে সংখ্যা লেখো। তারপর যোগফল বের করো।', icon: 'noto:abacus',
    labels: { counts: 'noto:red-apple|4,noto:banana|3,noto:tangerine|5' }, items: ['3 + 2', '4 + 4', '6 + 1', '5 + 3', '2 + 7', '8 + 1', '9 + 0', '4 + 5', '7 + 2', '6 + 3'], note: 'কতগুলো তারা পেলে?',
  }),
  ws('ws3-math-sub', 'c3WsMath', 'lavender', 'fredoka-nunito', ['Subtraction worksheet', 'বিয়োগ অনুশীলনী'], ['worksheet', 'math', 'subtraction', 'kids'], 'en', {
    head: 'Take Away Fun', kicker: 'Maths · Class 1', sub: 'Count the pictures and write the number. Then solve the take-away sums.', icon: 'noto:abacus',
    labels: { counts: 'noto:bird|6,noto:glowing-star|4,noto:cherries|5' }, items: ['9 − 4', '7 − 2', '8 − 5', '6 − 6', '10 − 3', '5 − 1', '9 − 7', '8 − 0', '7 − 4', '10 − 8'], note: 'Colour your stars',
  }),
  ws('ws3-math-twodigit-bn', 'c3WsMath', 'ocean', 'hind-poppins', ['Two-digit addition worksheet (Bangla)', 'দুই অঙ্কের যোগ'], ['worksheet', 'math', 'addition', 'class 2', 'bangla'], 'bn', {
    head: 'দুই অঙ্কের যোগ', kicker: 'গণিত · দ্বিতীয় শ্রেণি', sub: 'হাতে না রেখে যোগ করো। উত্তর বাক্সে লেখো।', icon: 'noto:memo',
    items: ['12 + 15', '23 + 14', '31 + 26', '40 + 35', '52 + 17', '64 + 21', '15 + 33', '27 + 42', '36 + 51', '18 + 61', '45 + 44', '70 + 19'], note: 'সময়: ১৫ মিনিট',
  }),
  ws('ws3-color-hilsa-bn', 'c3WsColor', 'ocean', 'baloo-hind', ['Colouring page: hilsa fish', 'রং করি: ইলিশ মাছ'], ['worksheet', 'colouring', 'kids', 'fish', 'bangla'], 'bn', {
    head: 'রং করি', kicker: 'আর্ট · শিশু শ্রেণি', sub: 'আমাদের জাতীয় মাছ ইলিশ। পছন্দের রং দিয়ে ছবিটি রং করো।', head2: 'ইলিশ', labels: { art: 'lucide:fish' }, icon: 'noto:artist-palette', note: 'নিচের অক্ষরগুলোও রং করতে ভুলো না!',
  }),
  ws('ws3-color-boat-bn', 'c3WsColor', 'coral', 'atma-anek', ['Colouring page: boat', 'রং করি: নৌকা'], ['worksheet', 'colouring', 'kids', 'boat', 'bangla'], 'bn', {
    head: 'নৌকা রং করি', kicker: 'আর্ট · প্রাক-প্রাথমিক', sub: 'নদীতে পাল তোলা নৌকা চলছে। নৌকা আর পাল রং করো।', head2: 'নৌকা', labels: { art: 'lucide:sailboat' }, icon: 'noto:crayon', note: 'চাইলে পানিতে ঢেউও আঁকতে পারো।',
  }),
  ws('ws3-color-flower', 'c3WsColor', 'blush', 'fredoka-nunito', ['Colouring page: flower', 'রং করি: ফুল'], ['worksheet', 'colouring', 'kids', 'flower'], 'en', {
    head: 'Colour the Flower', kicker: 'Art · Nursery', sub: 'Use at least three colours. Can you add a butterfly too?', head2: 'FLOWER', labels: { art: 'lucide:flower-2' }, icon: 'noto:artist-palette', note: 'Stay inside the lines, take your time.',
  }),
  ws('ws3-match-animals-bn', 'c3WsMatch', 'paper', 'baloo-hind', ['Match the animals (Bangla)', 'ছবির সাথে নাম মেলাও: প্রাণী'], ['worksheet', 'matching', 'animals', 'kids', 'bangla'], 'bn', {
    head: 'ছবির সাথে নাম মেলাও', kicker: 'বাংলা · প্রথম শ্রেণি', sub: 'বাম পাশের ছবির সাথে ডান পাশের সঠিক নামটি দাগ টেনে মেলাও।', icon: 'noto:pencil',
    icons: ['noto:cow-face', 'noto:cat-face', 'noto:elephant', 'noto:tiger-face', 'noto:duck', 'noto:rabbit-face'], items: ['বিড়াল', 'হাতি', 'গরু', 'খরগোশ', 'বাঘ', 'হাঁস'], note: 'বাঘ আমাদের জাতীয় পশু।',
  }),
  ws('ws3-match-fruits', 'c3WsMatch', 'sunshine', 'fredoka-nunito', ['Match the fruits', 'ছবির সাথে নাম মেলাও: ফল'], ['worksheet', 'matching', 'fruits', 'kids'], 'en', {
    head: 'Match the Fruits', kicker: 'English · Class 1', sub: 'Draw a line from each fruit to its name. One is done for you.', icon: 'noto:pencil',
    icons: ['noto:red-apple', 'noto:banana', 'noto:grapes', 'noto:watermelon', 'noto:strawberry', 'noto:pineapple'], items: ['Apple', 'Grapes', 'Banana', 'Pineapple', 'Watermelon', 'Strawberry'], note: 'Which fruit is your favourite? Circle it!',
  }),
  ws('ws3-match-transport-bn', 'c3WsMatch', 'sky', 'hind-poppins', ['Match the transport (Bangla)', 'যানবাহন মেলাও'], ['worksheet', 'matching', 'transport', 'kids', 'bangla'], 'bn', {
    head: 'যানবাহন চিনি', kicker: 'পরিবেশ পরিচিতি · প্রথম শ্রেণি', sub: 'ছবির সাথে যানবাহনের নাম দাগ টেনে মেলাও।', icon: 'noto:pencil',
    icons: ['noto:bus', 'noto:bicycle', 'noto:airplane', 'noto:sailboat', 'noto:automobile', 'noto:locomotive'], items: ['সাইকেল', 'নৌকা', 'বাস', 'রেলগাড়ি', 'উড়োজাহাজ', 'গাড়ি'], note: 'তুমি স্কুলে কীভাবে যাও?',
  }),
];

/* ---------------- notices ---------------- */
export const NOTICE3: Entry[] = [
  nt('nt3-board-water-bn', 'c3NoticeBoard', 'ocean', 'notoserif-hind', ['Water supply notice (Bangla)', 'পানি সরবরাহ বন্ধের নোটিশ'], ['notice', 'apartment', 'water', 'bangla'], 'bn', {
    kicker: 'নোটিশ', head: 'আগামীকাল পানি সরবরাহ বন্ধ থাকবে', sub: 'পানির ট্যাংক পরিষ্কারের জন্য শনিবার সকাল ৯টা থেকে দুপুর ২টা পর্যন্ত পানি সরবরাহ বন্ধ থাকবে। প্রয়োজনীয় পানি আগেই সংরক্ষণ করে রাখার অনুরোধ রইল।', date: 'তারিখ: ৮ জানুয়ারি ২০২৭', brand: 'ব্যবস্থাপনা কমিটি, নীলাচল অ্যাপার্টমেন্ট',
  }, 'fb-post'),
  nt('nt3-board-meeting', 'c3NoticeBoard', 'paper', 'dmserif-dmsans', ['Meeting notice', 'সভার নোটিশ'], ['notice', 'meeting', 'society'], 'en', {
    kicker: 'NOTICE', head: 'Annual General Meeting', sub: 'All flat owners are requested to attend the AGM on Friday, 15 January at 4 PM in the community hall. Agenda: accounts, security and the new generator.', date: 'Posted 6 January 2027', brand: 'Secretary, Green View Owners’ Association',
  }, 'fb-post'),
  nt('nt3-board-class-bn', 'c3NoticeBoard', 'sunshine', 'baloo-hind', ['Class notice (Bangla)', 'ক্লাসের নোটিশ'], ['notice', 'coaching', 'class', 'bangla'], 'bn', {
    kicker: 'জরুরি নোটিশ', head: 'শুক্রবারের ক্লাস শনিবারে', sub: 'বিশেষ কারণে শুক্রবারের গণিত ও পদার্থবিজ্ঞান ক্লাস শনিবার বিকাল ৩টায় নেওয়া হবে। সকল শিক্ষার্থীকে সময়মতো উপস্থিত থাকতে বলা হলো।', date: '১৪ জানুয়ারি ২০২৭', brand: 'আলোকবর্তিকা একাডেমি',
  }, 'fb-post'),
  nt('nt3-routine-exam-bn', 'c3NoticeRoutine', 'royal', 'notoserif-hind', ['Exam routine notice (Bangla)', 'পরীক্ষার রুটিন'], ['notice', 'exam routine', 'school', 'bangla'], 'bn', {
    brand: 'নবারুণ উচ্চ বিদ্যালয়', place: 'কলেজ রোড, ময়মনসিংহ · স্থাপিত ১৯৭২', note: 'স্মারক নং: নউবি/২০২৭/০৮৮', date: 'তারিখ: ১৬ মে ২০২৭', kicker: 'বিজ্ঞপ্তি', head: 'অর্ধবার্ষিক পরীক্ষা ২০২৭-এর সময়সূচি (ষষ্ঠ–নবম শ্রেণি)', sub: 'সংশ্লিষ্ট সকলের অবগতির জন্য জানানো যাচ্ছে যে অর্ধবার্ষিক পরীক্ষা নিম্নোক্ত সময়সূচি অনুযায়ী অনুষ্ঠিত হবে।', labels: { cols: 'তারিখ|বার|বিষয়|সময়', notes: 'বিশেষ নির্দেশনা' },
    items: ['১ জুন|মঙ্গলবার|বাংলা ১ম পত্র|সকাল ১০টা – ১টা', '২ জুন|বুধবার|বাংলা ২য় পত্র|সকাল ১০টা – ১টা', '৩ জুন|বৃহস্পতিবার|ইংরেজি ১ম পত্র|সকাল ১০টা – ১টা', '৫ জুন|শনিবার|ইংরেজি ২য় পত্র|সকাল ১০টা – ১টা', '৬ জুন|রবিবার|গণিত|সকাল ১০টা – ১টা', '৭ জুন|সোমবার|বিজ্ঞান|সকাল ১০টা – ১টা', '৮ জুন|মঙ্গলবার|বাংলাদেশ ও বিশ্বপরিচয়|সকাল ১০টা – ১টা', '৯ জুন|বুধবার|ধর্ম ও নৈতিক শিক্ষা|সকাল ১০টা – ১২টা', '১০ জুন|বৃহস্পতিবার|তথ্য ও যোগাযোগ প্রযুক্তি|সকাল ১০টা – ১২টা'],
    body: 'পরীক্ষা শুরুর ৩০ মিনিট আগে হলে উপস্থিত হতে হবে। প্রবেশপত্র ছাড়া কাউকে পরীক্ষা দিতে দেওয়া হবে না। মোবাইল ফোন সম্পূর্ণ নিষিদ্ধ।', name: 'মোঃ আব্দুল করিম', role: 'প্রধান শিক্ষক',
  }, 'a4'),
  nt('nt3-routine-class', 'c3NoticeRoutine', 'forest', 'grotesk-plex', ['Class schedule notice', 'ক্লাস রুটিন নোটিশ'], ['notice', 'class routine', 'university'], 'en', {
    brand: 'Northbank University', place: 'Department of Computer Science and Engineering', note: 'Ref: CSE/ACAD/2027/14', date: 'Date: 24 January 2027', kicker: 'NOTICE', head: 'Spring 2027: make-up class schedule for Section B', sub: 'Classes missed during the January break will be held as follows. Attendance will be counted.', labels: { cols: 'Date|Day|Course|Time · Room', notes: 'Please note' },
    items: ['31 Jan|Sunday|CSE 2201 Algorithms|9:00 AM · 402', '1 Feb|Monday|CSE 2203 Databases|11:00 AM · Lab 3', '2 Feb|Tuesday|MAT 2205 Statistics|2:00 PM · 305', '3 Feb|Wednesday|CSE 2201 Algorithms|9:00 AM · 402', '4 Feb|Thursday|CSE 2207 Networks|11:00 AM · Lab 1'],
    body: 'Bring your ID card to lab sessions. Contact the course coordinator for any clash with other classes.', name: 'Dr. Farhana Kabir', role: 'Head, Department of CSE',
  }, 'a4'),
  nt('nt3-routine-iftar-bn', 'c3NoticeRoutine', 'emerald', 'hind-poppins', ['Office hours notice in Ramadan (Bangla)', 'রমজানে অফিস সময়সূচি'], ['notice', 'office hours', 'ramadan', 'bangla'], 'bn', {
    brand: 'মেঘনা টেক্সটাইলস লিমিটেড', place: 'প্লট ২২, বিসিক শিল্প এলাকা, নারায়ণগঞ্জ', note: 'সূত্র: মাস/প্রশাসন/২০২৭/১২', date: 'তারিখ: ১ ফেব্রুয়ারি ২০২৭', kicker: 'অফিস আদেশ', head: 'পবিত্র রমজান মাসে অফিস ও কারখানার সময়সূচি', sub: 'পবিত্র রমজান উপলক্ষে সকল বিভাগের কর্মঘণ্টা নিম্নরূপ নির্ধারণ করা হলো।', labels: { cols: 'বিভাগ|দিন|সময়|বিরতি', notes: 'অন্যান্য' },
    items: ['প্রধান কার্যালয়|শনি–বৃহস্পতি|সকাল ৯টা – বিকাল ৩টা|জোহরের নামাজ', 'উৎপাদন (শিফট এ)|শনি–বৃহস্পতি|সকাল ৭টা – দুপুর ২টা|৩০ মিনিট', 'উৎপাদন (শিফট বি)|শনি–বৃহস্পতি|দুপুর ২টা – রাত ৯টা|ইফতার বিরতি', 'স্টোর ও ডেলিভারি|শনি–বৃহস্পতি|সকাল ৮টা – বিকাল ৪টা|৩০ মিনিট'],
    body: 'কারখানার ক্যান্টিনে প্রতিদিন ইফতারের ব্যবস্থা থাকবে। ঈদের ছুটির তারিখ পরে জানানো হবে।', name: 'ফারহানা ইয়াসমিন', role: 'প্রধান, মানবসম্পদ বিভাগ',
  }, 'a4'),
  nt('nt3-holiday-independence-bn', 'c3NoticeHoliday', 'flag', 'anek-montserrat', ['Holiday notice: Independence Day (Bangla)', 'ছুটির নোটিশ: স্বাধীনতা দিবস'], ['notice', 'holiday', 'independence day', 'bangla'], 'bn', {
    labels: { month: 'মার্চ', day: '২৬', weekday: 'শুক্রবার' }, kicker: 'ছুটির নোটিশ', head: 'মহান স্বাধীনতা দিবসে দোকান বন্ধ থাকবে', sub: 'মহান স্বাধীনতা ও জাতীয় দিবস উপলক্ষে ২৬ মার্চ শুক্রবার আমাদের সকল শাখা বন্ধ থাকবে। অনলাইন অর্ডার নেওয়া চলবে।', note: '২৭ মার্চ শনিবার থেকে যথারীতি খোলা।', brand: 'রঙধনু বস্ত্রালয়',
  }, 'fb-post'),
  nt('nt3-holiday-office', 'c3NoticeHoliday', 'midnight', 'grotesk-plex', ['Office holiday notice', 'অফিস ছুটির নোটিশ'], ['notice', 'holiday', 'office'], 'en', {
    labels: { month: 'APRIL', day: '14', weekday: 'Wednesday' }, kicker: 'Holiday notice', head: 'Closed for Pohela Boishakh', sub: 'Our office and support desk will be closed on Wednesday, 14 April for Bangla New Year. Urgent issues: email support and we will reply within the day.', note: 'Shubho Noboborsho from all of us!', brand: 'Pixelbay Studio', icon: 'lucide:sun',
  }, 'fb-post'),
  nt('nt3-holiday-victory-bn', 'c3NoticeHoliday', 'forest', 'notoserif-hind', ['School holiday notice: Victory Day (Bangla)', 'বিজয় দিবসের ছুটি'], ['notice', 'holiday', 'victory day', 'school', 'bangla'], 'bn', {
    labels: { month: 'ডিসেম্বর', day: '১৬', weekday: 'বৃহস্পতিবার' }, kicker: 'বিদ্যালয় বন্ধ', head: 'মহান বিজয় দিবস', sub: 'বিজয় দিবস উপলক্ষে ১৬ ডিসেম্বর বিদ্যালয় বন্ধ থাকবে। সকাল ৮টায় বিদ্যালয় প্রাঙ্গণে জাতীয় পতাকা উত্তোলন ও শ্রদ্ধা নিবেদনে সকল শিক্ষার্থীকে উপস্থিত থাকতে বলা হলো।', note: 'পরদিন থেকে যথারীতি ক্লাস চলবে।', brand: 'শাপলা উচ্চ বিদ্যালয়', icon: 'lucide:flag',
  }, 'fb-post'),
  nt('nt3-alert-dengue-bn', 'c3NoticeAlert', 'crimson', 'hind-poppins', ['Dengue alert notice (Bangla)', 'ডেঙ্গু সতর্কতা নোটিশ'], ['notice', 'alert', 'dengue', 'health', 'bangla'], 'bn', {
    kicker: 'জনস্বার্থে সতর্কবার্তা', head: 'ডেঙ্গু থেকে বাঁচতে এখনই ব্যবস্থা নিন', sub: 'আমাদের এলাকায় ডেঙ্গু রোগীর সংখ্যা বাড়ছে। নিচের নিয়মগুলো মেনে চলুন:', items: ['বাড়ির আশপাশে জমে থাকা পানি তিন দিন পরপর ফেলে দিন।', 'ফুলের টব, টায়ার ও ডাবের খোসায় পানি জমতে দেবেন না।', 'দিনের বেলাও মশারি ব্যবহার করুন।', 'জ্বর হলে দেরি না করে ডাক্তারের পরামর্শ নিন।'], brand: 'ওয়ার্ড কাউন্সিলর কার্যালয়, ওয়ার্ড ১২', phone: 'হেল্পলাইন ০১৭০০-০০০০০০', icon: 'lucide:bug',
  }, 'fb-post'),
  nt('nt3-alert-lift', 'c3NoticeAlert', 'sunshine', 'oswald-sourcesans', ['Maintenance alert notice', 'রক্ষণাবেক্ষণ সতর্কতা'], ['notice', 'alert', 'maintenance', 'building'], 'en', {
    kicker: 'Attention residents', head: 'Lift Out of Service', sub: 'Lift 2 will be closed for safety inspection and repairs.', items: ['Closed from Sunday 7 AM to Tuesday 6 PM.', 'Lift 1 will run for all floors during this time.', 'Elderly residents may call the desk for help with shopping.', 'Please do not remove the safety barriers.'], brand: 'Building management', phone: 'Desk: +880 1700 000000', icon: 'lucide:wrench',
  }, 'a4'),
  nt('nt3-alert-fire-bn', 'c3NoticeAlert', 'coral', 'anek-montserrat', ['Fire drill notice (Bangla)', 'অগ্নি মহড়ার নোটিশ'], ['notice', 'alert', 'fire drill', 'factory', 'bangla'], 'bn', {
    kicker: 'সকল কর্মীর জন্য', head: 'বৃহস্পতিবার অগ্নি নির্বাপণ মহড়া', sub: 'আপনার ও সহকর্মীদের নিরাপত্তার জন্য মহড়ায় অংশ নেওয়া বাধ্যতামূলক।', items: ['সকাল ১১টায় সাইরেন বাজলে কাজ বন্ধ করুন।', 'লিফট নয়, সবুজ চিহ্নিত সিঁড়ি দিয়ে নামুন।', 'মাঠের নির্ধারিত স্থানে লাইনে দাঁড়ান।', 'সুপারভাইজার উপস্থিতি গণনা করবেন।'], brand: 'নিরাপত্তা কমিটি, পদ্মা নিট গার্মেন্টস', phone: 'জরুরি: ০১৮০০-০০০০০০', icon: 'lucide:flame',
  }, 'fb-post'),
  nt('nt3-p2-admission-bn', 'p2Notice', 'mint', 'tiro-noto', ['Admission notice (Bangla)', 'ভর্তি বিজ্ঞপ্তি'], ['notice', 'admission', 'school', 'bangla'], 'bn', {
    brand: 'সোনামণি প্রাক-প্রাথমিক বিদ্যালয়', place: 'স্টেশন রোড, রংপুর', phone: '০১৭০০-০০০০০০', email: 'info@sonamoni.example', kicker: 'ভর্তি বিজ্ঞপ্তি', note: 'স্মারক: সোপ্রাবি/২০২৭/০৩', date: 'তারিখ: ২ জানুয়ারি ২০২৭', head: 'বিষয়: শিশু শ্রেণি ও প্রথম শ্রেণিতে ভর্তি ২০২৭', sub: 'এতদ্বারা জানানো যাচ্ছে যে ২০২৭ শিক্ষাবর্ষে নিম্নলিখিত নিয়মে ভর্তি কার্যক্রম চলবে:', items: ['ভর্তি ফরম পাওয়া যাবে ৩ থেকে ১৫ জানুয়ারি, অফিস চলাকালীন।', 'শিশু শ্রেণিতে ভর্তির জন্য বয়স অন্তত ৫ বছর হতে হবে।', 'জন্ম নিবন্ধনের কপি ও দুই কপি ছবি জমা দিতে হবে।', 'ভর্তি পরীক্ষা নেই; মৌখিক পরিচিতি সভা ১৮ জানুয়ারি।'], body: 'আসন সীমিত। আগে আসলে আগে ভর্তির ভিত্তিতে ভর্তি নেওয়া হবে।', name: 'রুবিনা আক্তার', role: 'প্রধান শিক্ষিকা', icon: 'lucide:school',
  }, 'a4'),
  nt('nt3-p2-tender', 'p2Notice', 'slate', 'notoserif-playfair', ['Quotation notice', 'দরপত্র বিজ্ঞপ্তি'], ['notice', 'tender', 'quotation', 'office'], 'en', {
    brand: 'Coastal Green Initiative', place: 'House 9, Road 2, Khulna', phone: '+880 1700 000000', web: 'coastalgreen.example', kicker: 'REQUEST FOR QUOTATION', note: 'Ref: CGI/PROC/2027/06', date: 'Date: 10 January 2027', head: 'Subject: Supply of 500 solar lanterns', sub: 'Sealed quotations are invited from registered suppliers for the following:', items: ['500 solar lanterns, minimum 8 hours light, one-year warranty.', 'Delivery to the Satkhira field office within 30 days of the order.', 'Quotations must include VAT, tax and transport.', 'Last date of submission: 24 January 2027, 3:00 PM.'], body: 'The organisation reserves the right to accept or reject any quotation without giving reasons.', name: 'Shamima Nasrin', role: 'Programme Director', icon: 'lucide:sun',
  }, 'a4'),
  nt('nt3-p2-society-bn', 'p2Notice', 'paper', 'notoserif-hind', ['Society notice (Bangla)', 'সমিতির বিজ্ঞপ্তি'], ['notice', 'society', 'meeting', 'bangla'], 'bn', {
    brand: 'মোহাম্মদপুর কল্যাণ সমিতি', place: 'ব্লক সি, মোহাম্মদপুর, ঢাকা', phone: '০১৭০০-০০০০০০', email: 'somiti@example.com', kicker: 'সভার বিজ্ঞপ্তি', note: 'স্মারক: মোকস/২০২৭/০২', date: 'তারিখ: ১০ জানুয়ারি ২০২৭', head: 'বিষয়: বার্ষিক সাধারণ সভা ও নির্বাচন', sub: 'সমিতির সকল সদস্যকে জানানো যাচ্ছে যে বার্ষিক সাধারণ সভা নিম্নরূপ অনুষ্ঠিত হবে:', items: ['তারিখ: শুক্রবার, ২৯ জানুয়ারি ২০২৭, বিকাল ৩টা।', 'স্থান: কমিউনিটি সেন্টার, ব্লক সি।', 'আলোচ্য: আয়-ব্যয়ের হিসাব, নিরাপত্তা ও নতুন কমিটি নির্বাচন।', 'বকেয়া চাঁদা সভার আগে পরিশোধ করতে হবে।'], body: 'সকল সদস্যের উপস্থিতি একান্ত কাম্য।', name: 'মোঃ সাইফুল ইসলাম', role: 'সাধারণ সম্পাদক', icon: 'lucide:users',
  }, 'a4'),
];

/* ---------------- calendars (2027) ---------------- */
export const CALENDAR3: Entry[] = [
  cl('cl3-year-en', 'c3CalYear', 'paper', 'grotesk-plex', ['2027 year calendar', '২০২৭ সালের বার্ষিক ক্যালেন্ডার'], ['calendar', '2027', 'year planner'], 'en', {
    head: 'Year at a glance', sub: 'Weeks start on Sunday · Fridays and national days highlighted', labels: { year: '2027', start: '0' }, note: 'Marked: 21 Feb Language Day · 26 Mar Independence Day · 14 Apr Pohela Boishakh · 1 May May Day · 16 Dec Victory Day · 25 Dec Christmas. Lunar holidays (Eid, Puja) not shown: add yours.',
  }),
  cl('cl3-year-bn', 'c3CalYear', 'forest', 'hind-poppins', ['2027 Bangla calendar', '২০২৭ সালের বাংলা ক্যালেন্ডার'], ['calendar', '2027', 'bangla', 'bongabdo'], 'bn', {
    head: 'বার্ষিক ক্যালেন্ডার', sub: 'সপ্তাহ শুরু শনিবার · বঙ্গাব্দ ১৪৩৩–১৪৩৪ সহ', labels: { year: '2027', start: '6', lang: 'bn', bongabdo: '1' }, note: 'চিহ্নিত দিবস: ২১ ফেব্রুয়ারি, ২৬ মার্চ, ১৪ এপ্রিল (পহেলা বৈশাখ ১৪৩৪), ১ মে, ১৬ ডিসেম্বর, ২৫ ডিসেম্বর। চাঁদ দেখার ওপর নির্ভরশীল ছুটি নিজে যোগ করুন।',
  }),
  cl('cl3-year-mono', 'c3CalYear', 'mono', 'jakarta-jakarta', ['Minimal 2027 calendar', 'মিনিমাল ২০২৭ ক্যালেন্ডার'], ['calendar', '2027', 'minimal', 'office'], 'en', {
    head: 'Pixelbay Studio · 2027', sub: 'Weeks start on Saturday, as in our office', labels: { year: '2027', start: '6' }, note: 'Highlighted: national days of Bangladesh with fixed dates. Weekends: Friday.',
  }),
  cl('cl3-yearphoto-bd', 'c3CalYearPhoto', 'ocean', 'poppins-dmsans', ['2027 photo year planner', '২০২৭ ছবিসহ বার্ষিক পরিকল্পনা'], ['calendar', '2027', 'photo', 'bangladesh'], 'en', {
    kicker: 'Beautiful Bangladesh', head: 'Rivers, boats and green fields', brand: 'Nodi Travels · noditravels.example', labels: { year: '2027', start: '0', photo: 'bangladesh' },
  }),
  cl('cl3-yearphoto-bn', 'c3CalYearPhoto', 'terracotta', 'anek-montserrat', ['2027 photo calendar (Bangla)', '২০২৭ ছবিসহ ক্যালেন্ডার (বাংলা)'], ['calendar', '2027', 'photo', 'bangla'], 'bn', {
    kicker: 'শুভ নববর্ষ', head: 'নতুন বছরের শুভেচ্ছা', brand: 'মিশ্টি ফুডস লিমিটেড', labels: { year: '2027', start: '6', lang: 'bn', photo: 'tea' },
  }),
  cl('cl3-monthly-nature', 'c3CalMonthly', 'forest', 'playfair-lato', ['2027 monthly wall calendar (nature)', '২০২৭ মাসিক দেয়াল ক্যালেন্ডার'], ['calendar', '2027', 'monthly', 'wall', 'photo'], 'both', {
    head: 'Seasons of Bangladesh', sub: 'A month-by-month wall calendar with Bangla months', brand: 'Green Earth Society', labels: { year: '2027', start: '0', photo: 'nature' }, note: 'Write your plans in the boxes',
  }, 'a4'),
  cl('cl3-monthly-bn', 'c3CalMonthly', 'crimson', 'notoserif-hind', ['2027 monthly calendar (Bangla)', '২০২৭ মাসিক ক্যালেন্ডার (বাংলা)'], ['calendar', '2027', 'monthly', 'bangla'], 'bn', {
    head: 'বাংলার বারো মাস', sub: 'ইংরেজি ও বাংলা মাসসহ মাসিক ক্যালেন্ডার', brand: 'পাঠচক্র প্রকাশনী', labels: { year: '2027', start: '6', lang: 'bn', photo: 'bangladesh' }, note: 'আপনার পরিকল্পনা লিখুন',
  }, 'a4'),
  cl('cl3-monthly-cafe', 'c3CalMonthly', 'terracotta', 'dmserif-dmsans', ['2027 café calendar', '২০২৭ ক্যাফে ক্যালেন্ডার'], ['calendar', '2027', 'monthly', 'cafe', 'promo'], 'both', {
    head: 'A Year of Good Coffee', sub: 'With love from Bean & Leaf Café', brand: 'beanandleaf.example', labels: { year: '2027', start: '6', photo: 'coffee' }, note: 'Show this calendar for 10% off any month',
  }, 'a4'),
  cl('cl3-desk-office', 'c3CalDesk', 'royal', 'jakarta-jakarta', ['2027 desk calendar', '২০২৭ ডেস্ক ক্যালেন্ডার'], ['calendar', '2027', 'desk', 'office'], 'both', {
    brand: 'Padma Logistics', labels: { year: '2027', start: '6', notes: 'Notes' },
  }),
  cl('cl3-desk-bn', 'c3CalDesk', 'emerald', 'mina-noto', ['2027 desk calendar (Bangla)', '২০২৭ ডেস্ক ক্যালেন্ডার (বাংলা)'], ['calendar', '2027', 'desk', 'bangla'], 'bn', {
    brand: 'নর্থব্যাংক পিএলসি', labels: { year: '2027', start: '6', lang: 'bn', notes: 'নোট' },
  }),
];

/* ---------------- planners ---------------- */
export const PLANNER3: Entry[] = [
  pl('pl3-weekly-en', 'c3PlanWeekly', 'sky', 'poppins-dmsans', ['Weekly planner', 'সাপ্তাহিক পরিকল্পনা'], ['planner', 'weekly', 'productivity'], 'en', {
    kicker: 'Plan your week', head: 'Weekly Planner', labels: { fields: 'Week of|Focus', prio: 'Top priorities' }, note: 'Small steps every day add up.',
  }),
  pl('pl3-weekly-bn', 'c3PlanWeekly', 'coral', 'hind-poppins', ['Weekly planner (Bangla)', 'সাপ্তাহিক পরিকল্পনা (বাংলা)'], ['planner', 'weekly', 'bangla'], 'bn', {
    kicker: 'সপ্তাহের পরিকল্পনা', head: 'সাপ্তাহিক প্ল্যানার', labels: { fields: 'সপ্তাহ|লক্ষ্য', days: 'শনিবার|রবিবার|সোমবার|মঙ্গলবার|বুধবার|বৃহস্পতিবার|শুক্রবার', prio: 'জরুরি কাজ' }, note: 'প্রতিদিন একটু একটু এগোলেই লক্ষ্য পূরণ হয়।',
  }),
  pl('pl3-weekly-study-bn', 'c3PlanWeekly', 'lavender', 'baloo-hind', ['Weekly study planner (Bangla)', 'সাপ্তাহিক পড়ার রুটিন'], ['planner', 'study', 'students', 'bangla'], 'bn', {
    kicker: 'এসএসসি প্রস্তুতি', head: 'আমার পড়ার রুটিন', labels: { fields: 'সপ্তাহ|বিষয়', days: 'শনিবার|রবিবার|সোমবার|মঙ্গলবার|বুধবার|বৃহস্পতিবার|শুক্রবার', prio: 'এই সপ্তাহের লক্ষ্য' }, note: 'নিয়মিত রিভিশন + পর্যাপ্ত ঘুম = ভালো ফল',
  }),
  pl('pl3-daily-en', 'c3PlanDaily', 'mint', 'jakarta-jakarta', ['Daily planner', 'দৈনিক পরিকল্পনা'], ['planner', 'daily', 'productivity'], 'en', {
    kicker: 'Today', head: 'Daily Planner', labels: { fields: 'Date|Mood' },
  }),
  pl('pl3-daily-bn', 'c3PlanDaily', 'sunshine', 'anek-montserrat', ['Daily planner (Bangla)', 'দৈনিক পরিকল্পনা (বাংলা)'], ['planner', 'daily', 'bangla'], 'bn', {
    kicker: 'আজকের দিন', head: 'দৈনিক প্ল্যানার', labels: { fields: 'তারিখ|বার', schedule: 'সময়সূচি', prio: 'সবচেয়ে জরুরি ৩টি', todo: 'করণীয়', water: 'পানি পান', notes: 'নোট', hours: 'ভোর ৬টা|৭টা|৮টা|৯টা|১০টা|১১টা|দুপুর ১২টা|১টা|২টা|৩টা|৪টা|৫টা|সন্ধ্যা ৬টা|৭টা|৮টা|৯টা|রাত ১০টা' },
  }),
  pl('pl3-daily-ramadan-bn', 'c3PlanDaily', 'emerald', 'notoserif-hind', ['Ramadan daily planner (Bangla)', 'রমজানের দৈনিক পরিকল্পনা'], ['planner', 'daily', 'ramadan', 'bangla'], 'bn', {
    kicker: 'রমজান ১৪৪৮', head: 'রমজান প্ল্যানার', labels: { fields: 'রোজা নং|তারিখ', schedule: 'দিনের সময়সূচি', prio: 'আজকের নিয়ত', todo: 'আমল ও কাজ', water: 'ইফতার থেকে সেহরি: পানি', notes: 'দোয়া ও নোট', hours: 'সেহরি|ফজর|সকাল|৯টা|১০টা|১১টা|জোহর|২টা|৩টা|আসর|৫টা|ইফতার|মাগরিব|এশা|তারাবি|রাত|ঘুম' },
  }),
  pl('pl3-habit-en', 'c3PlanHabit', 'blush', 'poppins-dmsans', ['Monthly habit tracker', 'মাসিক অভ্যাস ট্র্যাকার'], ['planner', 'habit tracker', 'wellbeing'], 'en', {
    kicker: 'One month, small wins', head: 'Habit Tracker', labels: { fields: 'Month|Goal', goal: 'My goal this month', reflect: 'What I learned' }, items: ['Wake up by 6:30', 'Drink 8 glasses', '20 min walk', 'Read 10 pages', 'No phone after 11', 'Pray / meditate', 'Eat vegetables', 'Save ৳100'],
  }),
  pl('pl3-habit-bn', 'c3PlanHabit', 'mint', 'hind-poppins', ['Habit tracker (Bangla)', 'অভ্যাস ট্র্যাকার (বাংলা)'], ['planner', 'habit tracker', 'bangla'], 'bn', {
    kicker: 'ভালো অভ্যাস গড়ি', head: 'অভ্যাস ট্র্যাকার', labels: { fields: 'মাস|লক্ষ্য', goal: 'এ মাসের লক্ষ্য', reflect: 'মাস শেষে ভাবনা' }, items: ['ভোরে ওঠা', '৮ গ্লাস পানি', '৩০ মিনিট হাঁটা', '১০ পৃষ্ঠা পড়া', 'নামাজ / ধ্যান', 'সবজি খাওয়া', 'রাত ১১টায় ঘুম', 'ডায়েরি লেখা'],
  }),
  pl('pl3-budget-en', 'c3PlanBudget', 'ocean', 'grotesk-plex', ['Monthly budget planner', 'মাসিক বাজেট পরিকল্পনা'], ['planner', 'budget', 'finance', 'family'], 'en', {
    kicker: 'Family budget', head: 'Monthly Budget', labels: { fields: 'Month|Year', goal: 'Savings goal: emergency fund' }, price: '৳1,00,000',
    stats: [{ v: '৳', l: 'Income' }, { v: '৳', l: 'Expenses' }, { v: '৳', l: 'Saved' }],
    items: ['House rent|৳18,000', 'Groceries & bazaar|৳12,000', 'Electricity, gas, water|৳3,500', 'Internet & mobile|৳1,500', 'School fees|৳6,000', 'Transport|৳3,000', 'Medicine & health|৳2,000', 'Eating out|৳2,000', 'Gifts & family|৳2,500', 'Savings (DPS)|৳5,000'],
  }),
  pl('pl3-budget-bn', 'c3PlanBudget', 'forest', 'anek-montserrat', ['Monthly budget planner (Bangla)', 'মাসিক বাজেট (বাংলা)'], ['planner', 'budget', 'finance', 'bangla'], 'bn', {
    kicker: 'সংসারের হিসাব', head: 'মাসিক বাজেট', labels: { fields: 'মাস|বছর', cols: 'খাত|বাজেট|প্রকৃত খরচ|পার্থক্য', goal: 'সঞ্চয়ের লক্ষ্য: ঈদের কেনাকাটা', notes: 'নোট' }, price: '৳২৫,০০০',
    stats: [{ v: '৳', l: 'মোট আয়' }, { v: '৳', l: 'মোট খরচ' }, { v: '৳', l: 'সঞ্চয়' }],
    items: ['বাসা ভাড়া|৳১৫,০০০', 'বাজার|৳১০,০০০', 'বিদ্যুৎ, গ্যাস, পানি|৳৩,০০০', 'মোবাইল ও ইন্টারনেট|৳১,২০০', 'বাচ্চাদের পড়াশোনা|৳৫,০০০', 'যাতায়াত|৳২,৫০০', 'চিকিৎসা|৳১,৫০০', 'আত্মীয়স্বজন|৳২,০০০', 'সঞ্চয় (ডিপিএস)|৳৩,০০০'],
  }),
];

/* ---------------- book covers ---------------- */
export const BOOKCOVER3: Entry[] = [
  bk('bk3-photo-novel-bn', 'c3BookPhoto', 'crimson', 'notoserif-hind', ['Novel cover with photo (Bangla)', 'উপন্যাসের প্রচ্ছদ (ছবিসহ)'], ['book cover', 'novel', 'bangla', 'photo'], 'bn', {
    name: 'তাহসিন আহমেদ', head: 'নদী মনে রাখে', sub: 'একটি চরের তিন প্রজন্মের গল্প', brand: 'নদী প্রকাশন', labels: { photo: 'bangladesh' },
  }),
  bk('bk3-photo-travel', 'c3BookPhoto', 'ocean', 'bebas-inter', ['Travel book cover', 'ভ্রমণ বইয়ের প্রচ্ছদ'], ['book cover', 'travel', 'photo'], 'en', {
    name: 'Farzana Mitu', head: 'Sixty-Four Districts', sub: 'One year, one backpack, every corner of Bangladesh', brand: 'Boighor Books', labels: { photo: 'travel' },
  }),
  bk('bk3-photo-thriller', 'c3BookPhoto', 'midnight', 'oswald-sourcesans', ['Thriller cover', 'থ্রিলার বইয়ের প্রচ্ছদ'], ['book cover', 'thriller', 'photo'], 'en', {
    name: 'Rafiq Hasan', head: 'The Night Ferry', sub: 'Eleven passengers. One storm. No way back to shore.', brand: 'Darkroom Press', labels: { photo: 'night' },
  }),
  bk('bk3-typo-business', 'c3BookTypo', 'sunshine', 'anton-roboto', ['Business book cover (typographic)', 'ব্যবসায়িক বইয়ের প্রচ্ছদ'], ['book cover', 'business', 'typography'], 'en', {
    name: 'Nabila Karim', head: 'Start Small Grow Steady', sub: 'A practical guide for first-time shop owners in Bangladesh', brand: 'Pathshala Books',
  }),
  bk('bk3-typo-poetry-bn', 'c3BookTypo', 'boishakh', 'galada-hind', ['Poetry book cover (Bangla, typographic)', 'কবিতার বইয়ের প্রচ্ছদ'], ['book cover', 'poetry', 'bangla', 'typography'], 'bn', {
    name: 'সুমাইয়া ইসলাম', head: 'বৃষ্টি জানে আমার নাম', sub: 'কবিতা সংকলন', brand: 'অক্ষর প্রকাশনী',
  }),
  bk('bk3-typo-self', 'c3BookTypo', 'lavender', 'alfa-worksans', ['Self-help book cover', 'আত্মোন্নয়ন বইয়ের প্রচ্ছদ'], ['book cover', 'self-help', 'typography'], 'en', {
    name: 'Arif Chowdhury', head: 'Do Less Better', sub: 'How to focus when everything feels urgent', brand: 'Clearwater Press',
  }),
  bk('bk3-pattern-poetry-bn', 'c3BookPattern', 'crimson', 'tiro-noto', ['Poetry collection cover (alpana)', 'কাব্যগ্রন্থের প্রচ্ছদ (আলপনা)'], ['book cover', 'poetry', 'alpana', 'bangla'], 'bn', {
    kicker: 'কাব্যগ্রন্থ', head: 'মাটির গান', name: 'নুসরাত জাহান', brand: 'অক্ষর প্রকাশনী',
  }),
  bk('bk3-pattern-stories', 'c3BookPattern', 'emerald', 'cinzel-garamond', ['Folk tales cover', 'লোককাহিনির প্রচ্ছদ'], ['book cover', 'folk tales', 'pattern'], 'en', {
    kicker: 'Retold for young readers', head: 'Tales from the Delta', name: 'Rumana Haque', brand: 'Little Lights Press',
  }),
  bk('bk3-pattern-recipes-bn', 'c3BookPattern', 'terracotta', 'notoserif-hind', ['Recipe book cover (Bangla)', 'রান্নার বইয়ের প্রচ্ছদ'], ['book cover', 'recipes', 'cooking', 'bangla'], 'bn', {
    kicker: 'নানুর হেঁশেল থেকে', head: 'ঘরোয়া রান্না', name: 'রাশিদা বেগম', brand: 'স্বাদ প্রকাশনী',
  }),
  bk('bk3-text-math-bn', 'c3BookTextbook', 'sky', 'baloo-hind', ['Maths guide book cover (Bangla)', 'গণিত গাইড বইয়ের প্রচ্ছদ'], ['book cover', 'textbook', 'math', 'school', 'bangla'], 'bn', {
    kicker: 'অষ্টম শ্রেণি', head: 'গণিত সহায়িকা', sub: 'অধ্যায়ভিত্তিক সমাধান, সৃজনশীল প্রশ্ন ও মডেল টেস্ট', note: 'সংশোধিত সংস্করণ ২০২৭', icon: 'lucide:calculator', icons: ['lucide:ruler', 'lucide:pi', 'lucide:sigma', 'lucide:shapes'], name: 'সম্পাদনা: মোঃ কামাল হোসেন ও শিরিন আক্তার', brand: 'আলোকবর্তিকা প্রকাশনী',
  }),
  bk('bk3-text-science', 'c3BookTextbook', 'mint', 'fredoka-nunito', ['Science workbook cover', 'বিজ্ঞান ওয়ার্কবুকের প্রচ্ছদ'], ['book cover', 'textbook', 'science', 'school'], 'en', {
    kicker: 'Class 5', head: 'My Science Workbook', sub: 'Experiments, activities and quizzes for curious minds', note: 'New 2027 edition', icon: 'lucide:flask-conical', icons: ['lucide:atom', 'lucide:leaf', 'lucide:magnet', 'lucide:sun'], name: 'Written by Dr. Tahmina Sultana', brand: 'Little Lights Press',
  }),
  bk('bk3-text-english-bn', 'c3BookTextbook', 'coral', 'hind-poppins', ['English grammar book cover', 'ইংরেজি গ্রামার বইয়ের প্রচ্ছদ'], ['book cover', 'textbook', 'english', 'school', 'bangla'], 'both', {
    kicker: 'নবম–দশম শ্রেণি', head: 'English Grammar Made Easy', sub: 'সহজ বাংলায় ব্যাখ্যা, প্রচুর উদাহরণ ও অনুশীলনী', note: 'বোর্ড প্রশ্নসহ', icon: 'lucide:languages', icons: ['lucide:spell-check', 'lucide:pen-line', 'lucide:book-a', 'lucide:message-circle'], name: 'Nusrat Jahan, MA (English)', brand: 'পাঠশালা প্রকাশনী',
  }),
];

export const DOCS3_PACKS: Entry[][] = [RESUME3, PRESENTATION3, REPORTCOVER3, NEWSLETTER3, WORKSHEET3, NOTICE3, CALENDAR3, PLANNER3, BOOKCOVER3];
