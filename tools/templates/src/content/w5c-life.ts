/** W5-C animated posts: health (17) + finance (17). General wellbeing and money tips (not medical or financial advice); fictional brands. */
import type { Entry } from '../catalog.ts';
import { ap } from './w5c-tags.ts';

const HEALTH = ['health', 'wellness', 'wellbeing', 'healthy habits'];
const MONEY = ['finance', 'money', 'personal finance', 'money tips'];
const NA = 'General information, not medical advice.';
const NF = 'General information, not financial advice.';

export const W5C_LIFE: Entry[] = [
  /* ---------- heartbeat ---------- */
  ap('ap5c-ecg-numbers', 'p5Ecg', 'paper', 'jakarta-jakarta', 'Know Your Numbers Heartbeat Animated Post', 'health', [...HEALTH, 'heart health', 'check up', 'blood pressure', 'clinic'], {
    kicker: 'Heart month', head: 'Know your numbers, protect your heart', items: ['Blood pressure check|Yearly', 'Resting heart rate|60-100', 'Daily movement|30 min'], note: NA, handle: 'Brookside Family Clinic' }),
  ap('ap5c-ecg-clinic', 'p5Ecg', 'sky', 'poppins-dmsans', 'Free Heart Screening Animated Post', 'health', [...HEALTH, 'free screening', 'community health', 'heart check', 'event'], {
    kicker: 'Free screening day', head: 'Ten minutes could change your year', items: ['Saturday|May 16', 'Walk-ins|9 AM - 1 PM', 'Cost|Free'], icon: 'lucide:stethoscope', handle: 'Riverton Health Centre' }, 'ig-portrait'),
  ap('ap5c-ecg-cardio', 'p5Ecg', 'crimson', 'bebas-inter', 'Cardio Class Heartbeat Animated Post', ['health', 'fitness'], [...HEALTH, 'cardio', 'fitness class', 'gym', 'workout'], {
    kicker: 'New class', head: 'Pulse 45: cardio that gets results', items: ['Mon / Wed / Fri|6:30 AM', 'Burn|Up to 500 kcal', 'Level|All levels'], icon: 'lucide:activity', handle: '@pulse.studio', labels: { hf: 'bebas', vf: 'bebas' } }),
  ap('ap5c-ecg-sleep', 'p5Ecg', 'midnight', 'jakarta-jakarta', 'Sleep and Heart Health Animated Post', 'health', [...HEALTH, 'sleep', 'rest', 'heart health', 'night routine'], {
    kicker: 'Rest is health', head: 'Good sleep gives your heart a break', items: ['Adults need|7-9 hrs', 'Screens off|1 hr before', 'Same bedtime|Daily'], icon: 'lucide:moon', note: NA, handle: '@restwell.daily' }, 'fb-post'),

  /* ---------- water ---------- */
  ap('ap5c-water-8', 'p5Water', 'sky', 'fredoka-nunito', 'Hydration Reminder Water Glasses Animated Post', 'health', [...HEALTH, 'hydration', 'drink water', 'water reminder', 'self care'], {
    kicker: 'Daily reminder', head: 'Did you drink water today?', stats: [{ v: '8 glasses', l: 'A simple goal for most days' }], handle: '@sipmore' }),
  ap('ap5c-water-tracker', 'p5Water', 'mint', 'fredoka-nunito', 'Water Tracker Challenge Animated Post', ['health', 'fitness'], [...HEALTH, 'water challenge', 'tracker', 'hydration', 'habit'], {
    kicker: '30 day challenge', head: 'Fill your glasses, fill your energy', stats: [{ v: '5 of 8', l: 'Halfway there. Keep sipping!' }], labels: { filled: '5' }, handle: '@hydrohabit' }, 'ig-portrait'),
  ap('ap5c-water-summer', 'p5Water', 'ocean', 'poppins-dmsans', 'Summer Heat Hydration Animated Post', ['health', 'lifestyle'], [...HEALTH, 'summer', 'heat wave', 'stay cool', 'hydration'], {
    kicker: 'Heat wave tips', head: 'Hot day? Drink before you feel thirsty', stats: [{ v: 'Every hour', l: 'Small sips beat one big bottle' }], handle: 'Lakeview County Health', labels: { hf: 'poppins', vf: 'poppins' } }),

  /* ---------- breath ---------- */
  ap('ap5c-breath-box', 'p5Breath', 'lavender', 'cormorant-vibes', 'Box Breathing Calm Animated Post', 'health', [...HEALTH, 'breathing exercise', 'mindfulness', 'anxiety relief', 'calm', 'mental health'], {
    kicker: 'One minute reset', head: 'Breathe with the circle', items: ['Inhale 4', 'Hold 4', 'Exhale 4'], sub: 'Repeat four times whenever your day feels loud.', handle: '@quietminute' }),
  ap('ap5c-breath-sleep', 'p5Breath', 'midnight', 'cormorant-vibes', 'Breathing for Sleep Animated Post', 'health', [...HEALTH, 'sleep', 'breathing', 'relaxation', 'bedtime'], {
    kicker: 'Before bed', head: 'Slow breaths, slow mind', items: ['In 4', 'Hold 7', 'Out 8'], sub: 'A gentle pattern to help you unwind.', handle: '@softnights', labels: { word: 'relax' } }, 'ig-portrait'),
  ap('ap5c-breath-desk', 'p5Breath', 'mint', 'poppins-dmsans', 'Desk Break Breathing Animated Post', ['health', 'business'], [...HEALTH, 'desk break', 'workplace wellness', 'stress', 'office'], {
    kicker: 'Desk break', head: 'Three breaths between meetings', items: ['In 3', 'Pause', 'Out 5'], sub: 'Your next call will thank you.', handle: 'Wellbeing at Fernwood', labels: { hf: 'poppins', wf: 'poppins', word: 'pause' } }),
  ap('ap5c-breath-exam', 'p5Breath', 'blush', 'playfair-lato', 'Exam Stress Breathing Animated Post', ['health', 'education'], [...HEALTH, 'exam stress', 'students', 'study break', 'calm'], {
    kicker: 'Exam week', head: 'Nervous? Breathe first, answer second', items: ['In 4', 'Hold 2', 'Out 6'], sub: 'Student wellbeing team, Room 12.', handle: 'Oakridge College', labels: { hf: 'playIt' } }, 'fb-post'),

  /* ---------- plate ---------- */
  ap('ap5c-plate-balance', 'p5Plate', 'paper', 'dmserif-dmsans', 'Balanced Plate Nutrition Animated Post', ['health', 'food'], [...HEALTH, 'nutrition', 'balanced diet', 'healthy eating', 'meal guide'], {
    kicker: 'Nutrition 101', head: 'Build a balanced plate', handle: '@platesmart' }),
  ap('ap5c-plate-kids', 'p5Plate', 'sunshine', 'fredoka-nunito', 'Kids Lunchbox Plate Animated Post', ['health', 'food', 'kids'], [...HEALTH, 'kids nutrition', 'lunchbox', 'school lunch', 'parents'], {
    kicker: 'Lunchbox guide', head: 'A happy lunch for growing kids', items: ['Fruit and veg|45', 'Whole grains|25', 'Protein|20', 'Dairy|10'], handle: 'Sunny Days', labels: { hf: 'fredoka', c4: '#3d8bd9' } }, 'ig-portrait'),
  ap('ap5c-plate-athlete', 'p5Plate', 'lime', 'bebas-inter', 'Athlete Plate Nutrition Animated Post', ['health', 'fitness', 'food'], [...HEALTH, 'sports nutrition', 'athlete', 'training diet', 'meal plan'], {
    kicker: 'Training day', head: 'Fuel like an athlete', items: ['Carbs|40', 'Vegetables|30', 'Protein|25', 'Healthy fats|5'], handle: '@fuelcoach.sam', labels: { hf: 'bebas' } }),

  /* ---------- steps ---------- */
  ap('ap5c-steps-10k', 'p5Steps', 'coral', 'jakarta-jakarta', 'Ten Thousand Steps Challenge Animated Post', ['health', 'fitness'], [...HEALTH, 'steps challenge', 'walking', 'fitness challenge', '10000 steps'], {
    kicker: 'June challenge', stats: [{ v: '10,000', l: 'steps a day for 30 days' }], head: 'Walk with us all month', sub: 'Log your steps, win weekly prizes.', cta: 'Join free', handle: '@stridetogether' }),
  ap('ap5c-steps-office', 'p5Steps', 'slate', 'grotesk-plex', 'Office Walking Challenge Animated Post', ['health', 'business'], [...HEALTH, 'workplace challenge', 'team wellness', 'walking', 'office'], {
    kicker: 'Team challenge', stats: [{ v: '1M', l: 'steps as a company in May' }], head: 'Take the stairs. Take the call on foot.', cta: 'Sign up', handle: 'Fernwood People Team', labels: { hf: 'grotesk' } }, 'ig-portrait'),
  ap('ap5c-steps-walk', 'p5Steps', 'forest', 'playfair-lato', 'Charity Walk Steps Animated Post', ['health', 'nonprofit'], [...HEALTH, 'charity walk', 'fundraiser', 'community walk', 'walkathon'], {
    kicker: 'Sunday Sept 6', stats: [{ v: '5 km', l: 'family walk around Mill Lake' }], head: 'Every step funds a free clinic', cta: 'Register', handle: 'Hope Steps Trust', labels: { hf: 'play' } }, 'fb-post'),

  /* ---------- coins ---------- */
  ap('ap5c-coins-save', 'p5Coins', 'paper', 'dmserif-dmsans', 'Pay Yourself First Savings Animated Post', 'finance', [...MONEY, 'saving', 'savings tips', 'budget', 'coins'], {
    kicker: 'Money habit #1', head: 'Pay yourself first', sub: 'Move savings out on payday, before you spend a cent.', handle: '@smallmoneywins' }),
  ap('ap5c-coins-kids', 'p5Coins', 'sunshine', 'fredoka-nunito', 'Kids Piggy Bank Savings Animated Post', ['finance', 'kids'], [...MONEY, 'kids money', 'pocket money', 'saving for kids', 'coins'], {
    kicker: 'For young savers', head: 'Little coins grow into big plans', sub: 'Save a part of every allowance and watch the stacks rise.', handle: 'Maple Credit Union', labels: { hf: 'fredoka' } }, 'ig-portrait'),
  ap('ap5c-coins-emergency', 'p5Coins', 'forest', 'jakarta-jakarta', 'Emergency Fund Savings Animated Post', 'finance', [...MONEY, 'emergency fund', 'saving goal', 'financial safety', 'coins'], {
    kicker: 'Start small', head: 'Build a 3-month emergency fund', sub: 'Even $20 a week adds up to over $1,000 in a year.', handle: '@steadysavings', labels: { tag: NF } }),
  ap('ap5c-coins-round', 'p5Coins', 'mint', 'poppins-dmsans', 'Round Up Savings App Animated Post', ['finance', 'technology'], [...MONEY, 'round up', 'savings app', 'fintech', 'coins'], {
    kicker: 'Coinly round-ups', head: 'Spare change, saved automatically', sub: 'Every purchase rounds up to the next dollar.', handle: 'coinly.example', labels: { hf: 'poppins' } }, 'fb-post'),

  /* ---------- split ---------- */
  ap('ap5c-split-503020', 'p5Split', 'paper', 'grotesk-plex', 'Fifty Thirty Twenty Budget Rule Animated Post', 'finance', [...MONEY, 'budget rule', '50 30 20', 'budgeting', 'donut chart'], {
    kicker: 'Budget basics', head: 'The 50/30/20 rule in one look', note: NF, labels: { center: '50/30/20' } }),
  ap('ap5c-split-student', 'p5Split', 'sky', 'jakarta-jakarta', 'Student Budget Split Animated Post', ['finance', 'education'], [...MONEY, 'student budget', 'college', 'budgeting', 'donut chart'], {
    kicker: 'Student life', head: 'Where a student budget really goes', items: ['Rent|45|shared flat', 'Food|25|groceries + cafe', 'Books & travel|15', 'Fun & savings|15'], note: NF, labels: { center: '$1,200' } }, 'ig-portrait'),
  ap('ap5c-split-business', 'p5Split', 'slate', 'grotesk-plex', 'Small Business Profit Split Animated Post', ['finance', 'business'], [...MONEY, 'small business', 'profit first', 'cash flow', 'donut chart'], {
    kicker: 'For shop owners', head: 'Split every sale before you spend it', items: ['Operating|60|stock, rent', 'Owner pay|20', 'Tax|15', 'Profit|5'], note: NF, labels: { center: '100%' } }),

  /* ---------- card ---------- */
  ap('ap5c-card-launch', 'p5Card', 'midnight', 'jakarta-jakarta', 'New Debit Card Launch Animated Post', ['finance', 'technology'], [...MONEY, 'debit card', 'fintech', 'bank card', 'launch'], {
    kicker: 'Meet Nimbus', head: 'A card that tells you before you overspend', items: ['No monthly fee', 'Instant alerts', 'Freeze in one tap'], handle: 'nimbus.example' }),
  ap('ap5c-card-travel', 'p5Card', 'ocean', 'poppins-dmsans', 'Travel Card No Fees Animated Post', ['finance', 'travel'], [...MONEY, 'travel card', 'no foreign fees', 'currency', 'bank card'], {
    kicker: 'Wander card', head: 'Spend abroad without the surprise fees', items: ['40+ currencies', 'Free ATM abroad', 'Live rates'], brand: 'Wander', name: 'JAMIE CHEN', labels: { card: '#0e7490', hf: 'poppins' }, handle: 'wandercard.example' }, 'ig-portrait'),
  ap('ap5c-card-teen', 'p5Card', 'candy', 'fredoka-nunito', 'Teen Money Card Animated Post', ['finance', 'kids'], [...MONEY, 'teen card', 'pocket money', 'parents', 'bank card'], {
    kicker: 'For teens 13+', head: 'Their first card, with you in the loop', items: ['Spending limits', 'Savings goals', 'Parent app'], brand: 'Sprout', name: 'MAYA PATEL', labels: { card: '#db2777', hf: 'fredoka' }, handle: 'sprout.example' }),

  /* ---------- growth ---------- */
  ap('ap5c-growth-compound', 'p5Growth', 'paper', 'playfair-lato', 'Compound Interest Explained Animated Post', 'finance', [...MONEY, 'compound interest', 'investing basics', 'long term', 'line chart'], {
    kicker: 'Money lesson', head: 'Time is the secret ingredient', sub: 'Small amounts left alone keep growing on their own.', note: NF, labels: { val: 'Year 30' } }),
  ap('ap5c-growth-business', 'p5Growth', 'emerald', 'grotesk-plex', 'Business Revenue Growth Animated Post', ['finance', 'business'], [...MONEY, 'revenue growth', 'business update', 'milestone', 'line chart'], {
    kicker: 'Year in review', head: 'Leafline grew every quarter of 2026', sub: 'Thank you to our 4,000 customers.', labels: { val: '+46%', pts: '12,15,14,19,22,26,31,35,41', hf: 'grotesk' } }, 'ig-portrait'),
  ap('ap5c-growth-debt', 'p5Growth', 'sky', 'jakarta-jakarta', 'Debt Free Journey Chart Animated Post', 'finance', [...MONEY, 'debt free', 'paying off debt', 'progress', 'line chart'], {
    kicker: 'Debt-free diary', head: 'Month 18: paid off more than half', sub: 'Snowball method, one card at a time.', note: NF, labels: { val: '62% paid', pts: '0,4,9,15,22,30,39,50,62', hf: 'jakarta' } }, 'fb-post'),

  /* ---------- receipt ---------- */
  ap('ap5c-receipt-month', 'p5Receipt', 'stone', 'dmserif-dmsans', 'Monthly Spending Receipt Animated Post', 'finance', [...MONEY, 'spending', 'budget review', 'expenses', 'receipt'], {
    kicker: 'Money check-in', head: 'Where did my money go this month?', items: ['Rent|$1,150', 'Groceries|$320', 'Transport|$95', 'Coffee|$64', 'Streaming|$38', 'Savings|$300'], price: '$1,967', cta: 'Track yours', handle: '@centsibly' }),
  ap('ap5c-receipt-coffee', 'p5Receipt', 'terracotta', 'playfair-lato', 'Latte Factor Receipt Animated Post', 'finance', [...MONEY, 'latte factor', 'small expenses', 'saving tips', 'receipt'], {
    kicker: 'Small spends add up', head: 'One daily latte for a year', labels: { title: 'YEAR OF LATTES', hf: 'play' }, items: ['Latte x 365|$1,642', 'Pastry x 52|$208', 'Tips|$110'], price: '$1,960', sub: 'Not saying stop. Just know the number.', handle: '@centsibly' }, 'ig-portrait'),
  ap('ap5c-receipt-wedding', 'p5Receipt', 'blush', 'cormorant-vibes', 'Wedding Budget Receipt Animated Post', ['finance', 'love'], [...MONEY, 'wedding budget', 'planning', 'event budget', 'receipt'], {
    kicker: 'On a budget', head: 'Our $9k wedding, line by line', labels: { title: 'WEDDING BUDGET', hf: 'garIt' }, items: ['Venue|$2,800', 'Food|$3,100', 'Dress & suit|$900', 'Flowers|$450', 'Photos|$1,200', 'Music|$550'], price: '$9,000', handle: '@littlewedding' }, 'fb-post'),
];
