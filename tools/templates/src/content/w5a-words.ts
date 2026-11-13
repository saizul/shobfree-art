/** W5-A reels: quotes, affirmations, motivation. All quotes are original lines written for ShobFree; people are fictional. */
import type { Entry } from '../catalog.ts';
import { reel as r } from './w5a-tags.ts';

export const W5A_WORDS: Entry[] = [
  /* ---------- marker swoosh quote ---------- */
  r('rl5a-qmark-monday', 'r5QuoteMark', 'paper', 'playfair-lato', 'Monday Motivation Quote Reel', ['motivation', 'lifestyle'], ['quote', 'monday motivation', 'inspirational quote', 'quote video', 'words'], {
    kicker: 'Monday note', quote: 'Small steps still move you forward. Take one today.', author: 'Nora Bell', labels: { role: 'Coach & writer' }, handle: '@quietprogress' }),
  r('rl5a-qmark-business', 'r5QuoteMark', 'slate', 'dmserif-dmsans', 'Business Mindset Quote Reel', ['business', 'motivation'], ['quote', 'entrepreneur', 'business quote', 'mindset', 'founder'], {
    kicker: 'Founder notes', quote: 'Build the thing you wish existed, then make it kind to use.', author: 'Daniel Okafor', labels: { role: 'Founder, Lumen Tools', hf: 'dmIt' }, handle: '@foundernotes' }),
  r('rl5a-qmark-creative', 'r5QuoteMark', 'blush', 'cormorant-vibes', 'Creative Quote Reel', ['lifestyle', 'motivation'], ['quote', 'creativity', 'artist quote', 'design inspiration', 'words'], {
    kicker: 'For makers', quote: 'Make it badly first. Beautiful comes on the third try.', author: 'Iris Moreau', labels: { role: 'Illustrator', hf: 'garIt' }, handle: '@studio.iris' }),
  r('rl5a-qmark-study', 'r5QuoteMark', 'sky', 'jakarta-jakarta', 'Study Motivation Quote Reel', ['education', 'motivation'], ['quote', 'study motivation', 'students', 'exam season', 'learning'], {
    kicker: 'Exam season', quote: 'You do not have to know it all tonight. You only have to begin.', author: 'Ms. Patel', labels: { role: 'Year 11 tutor', hf: 'jakarta' }, handle: '@studywithpriya' }),
  r('rl5a-qmark-fitness', 'r5QuoteMark', 'lime', 'bebas-inter', 'Fitness Mindset Quote Reel', ['fitness', 'motivation'], ['quote', 'gym motivation', 'workout quote', 'discipline', 'training'], {
    kicker: 'Training day', quote: 'Strong is built on the days you did not feel like it.', author: 'Coach Marcus', labels: { role: 'Ironleaf Fitness', hf: 'bebas' }, handle: '@ironleaf.fit' }),

  /* ---------- taped paper card ---------- */
  r('rl5a-qcard-kindness', 'r5QuoteCard', 'coral', 'dmserif-dmsans', 'Kindness Quote Card Reel', ['motivation', 'love'], ['quote', 'kindness', 'positive quote', 'paper note', 'wholesome'], {
    quote: 'Be the reason someone feels a little lighter today.', author: 'Lena Cho', sub: 'Send this to someone who needs it', handle: '@kindnotes.daily' }),
  r('rl5a-qcard-travel', 'r5QuoteCard', 'ocean', 'playfair-lato', 'Travel Quote Card Reel', ['travel', 'motivation'], ['quote', 'travel quote', 'wanderlust', 'adventure', 'paper note'], {
    quote: 'Go somewhere that makes your phone feel unnecessary.', author: 'Theo Hart', sub: 'Tag your travel buddy', handle: '@slowroads', labels: { hf: 'playIt' } }),
  r('rl5a-qcard-selfcare', 'r5QuoteCard', 'lavender', 'cormorant-vibes', 'Self Care Quote Card Reel', ['health', 'lifestyle'], ['quote', 'self care', 'mental health', 'gentle reminder', 'wellbeing'], {
    quote: 'Rest is not a reward. It is part of the work.', author: 'Dr. Amara Ade', sub: 'A gentle reminder for your week', handle: '@softhours', labels: { hf: 'garIt' } }),
  r('rl5a-qcard-love', 'r5QuoteCard', 'candy', 'fredoka-nunito', 'Love Note Quote Card Reel', ['love', 'lifestyle'], ['quote', 'love quote', 'relationship', 'romantic', 'note'], {
    quote: 'Home is the person who saves you the last slice.', author: 'Sam & Riley', sub: 'Tag your person', handle: '@littlelovenotes', labels: { hf: 'fredoka' } }),
  r('rl5a-qcard-work', 'r5QuoteCard', 'slate', 'grotesk-plex', 'Work Wisdom Quote Card Reel', ['business'], ['quote', 'work quote', 'career', 'productivity', 'office'], {
    quote: 'Done and shared beats perfect and hidden.', author: 'Priya Raman', sub: 'Save for your next deadline', handle: '@deskwisdom', labels: { hf: 'grotesk' } }),

  /* ---------- line by line ---------- */
  r('rl5a-qlines-morning', 'r5QuoteLines', 'paper', 'playfair-lato', 'Morning Mantra Line by Line Reel', ['motivation', 'lifestyle'], ['quote', 'morning routine', 'mantra', 'slideshow', 'multi scene'], {
    items: ['Wake up slowly.', 'Drink some water.', 'Choose one thing that matters.'], author: 'The Slow Morning Club', cta: 'Save this', handle: '@slowmorningclub' }),
  r('rl5a-qlines-grief', 'r5QuoteLines', 'stone', 'cormorant-vibes', 'Gentle Grief Words Reel', ['memorial', 'health'], ['quote', 'grief', 'comfort words', 'remembrance', 'condolence'], {
    items: ['Love does not end.', 'It changes rooms.', 'It stays in the way you remember.'], author: 'For anyone missing someone', cta: 'Share gently', handle: '@stillwithus', labels: { hf: 'garIt' } }),
  r('rl5a-qlines-hustle', 'r5QuoteLines', 'midnight', 'bebas-inter', 'Late Night Hustle Quote Reel', ['business', 'motivation'], ['quote', 'hustle', 'side project', 'entrepreneur', 'multi scene'], {
    items: ['Nobody sees the 1 AM drafts.', 'Keep making them anyway.', 'One day they become the work.'], author: 'Night Shift Makers', cta: 'Follow for more', handle: '@nightshiftmakers', labels: { hf: 'bebas' } }),
  r('rl5a-qlines-faith', 'r5QuoteLines', 'ivory', 'cinzel-garamond', 'Reflection Words Reel', ['religion', 'motivation'], ['quote', 'reflection', 'gratitude', 'peace', 'spiritual'], {
    items: ['Be grateful for today.', 'Be patient with tomorrow.', 'Be gentle with yourself.'], author: 'Words for a quiet heart', cta: 'Save this', handle: '@quietheart.notes', labels: { hf: 'cinzel' } }),
  r('rl5a-qlines-climate', 'r5QuoteLines', 'forest', 'dmserif-dmsans', 'Climate Action Words Reel', ['nature', 'nonprofit'], ['quote', 'climate', 'environment', 'sustainability', 'earth'], {
    items: ['The planet is not a backdrop.', 'It is the whole story.', 'Act like it, starting small.'], author: 'Green Hollow Trust', cta: 'Join us', handle: '@greenhollow.trust', labels: { hf: 'dm' } }),

  /* ---------- affirmations ---------- */
  r('rl5a-affirm-calm', 'r5Affirm', 'lavender', 'cormorant-vibes', 'Calm Affirmations Reel', ['health', 'motivation'], ['affirmations', 'mindfulness', 'calm', 'meditation', 'self love'], {
    head: 'Today I choose', items: ['I am allowed to slow down', 'I am doing better than I think', 'I am safe in this moment'], cta: 'Save for tomorrow', handle: '@softhours' }),
  r('rl5a-affirm-confidence', 'r5Affirm', 'coral', 'playfair-lato', 'Confidence Affirmations Reel', ['motivation', 'lifestyle'], ['affirmations', 'confidence', 'self belief', 'positive'], {
    kicker: 'Repeat after me', head: 'I am ready', items: ['I trust my own voice', 'I take up space kindly', 'I can learn anything'], cta: 'Share with a friend', handle: '@brightself', labels: { hf: 'playIt' } }),
  r('rl5a-affirm-money', 'r5Affirm', 'emerald', 'dmserif-dmsans', 'Money Mindset Affirmations Reel', ['finance', 'motivation'], ['affirmations', 'money mindset', 'saving', 'financial wellness'], {
    kicker: 'Money mindset', head: 'Calm with money', items: ['I spend with intention', 'I save a little every week', 'I ask for what my work is worth'], cta: 'Save this', handle: '@calmcents', labels: { hf: 'dmIt' } }),
  r('rl5a-affirm-mom', 'r5Affirm', 'blush', 'cormorant-vibes', 'New Mom Affirmations Reel', ['kids', 'health'], ['affirmations', 'new mom', 'parenting', 'motherhood', 'gentle'], {
    kicker: 'For new parents', head: 'You are enough', items: ['I am learning every day', 'Messy is still loving', 'Asking for help is strength'], cta: 'Send to a new mum', handle: '@littlenest' }),
  r('rl5a-affirm-student', 'r5Affirm', 'sky', 'poppins-dmsans', 'Student Affirmations Reel', ['education', 'motivation'], ['affirmations', 'students', 'exam stress', 'study motivation'], {
    kicker: 'Before the exam', head: 'I have got this', items: ['I prepared the best I could', 'My worth is not a grade', 'One question at a time'], cta: 'Save for exam day', handle: '@studywithpriya', labels: { hf: 'pacifico' } }),

  /* ---------- echo word ---------- */
  r('rl5a-echo-breathe', 'r5Echo', 'paper', 'anton-roboto', 'Breathe Echo Word Reel', ['health', 'minimal'], ['quote', 'breathe', 'mindfulness', 'typography', 'kinetic type'], {
    head: 'Breathe', sub: 'In for four, hold for four, out for four. Again.', author: '@softhours' }),
  r('rl5a-echo-focus', 'r5Echo', 'midnight', 'bebas-inter', 'Focus Echo Word Reel', ['motivation', 'bold'], ['typography', 'focus', 'productivity', 'kinetic type', 'deep work'], {
    head: 'Focus', sub: 'Phone in another room. One task. Twenty-five minutes.', author: '@deepworkdaily', labels: { hf: 'bebas' } }),
  r('rl5a-echo-vote', 'r5Echo', 'sky', 'oswald-sourcesans', 'Vote Reminder Echo Word Reel', ['politics', 'news'], ['vote reminder', 'civic', 'election day', 'typography', 'register'], {
    head: 'Vote', sub: 'Polls open 7 AM to 8 PM on Tuesday. Bring your ID.', author: 'Lakeview County Elections Office', labels: { hf: 'oswald' } }),
  r('rl5a-echo-rest', 'r5Echo', 'lavender', 'montserrat-opensans', 'Rest Echo Word Reel', ['health', 'lifestyle'], ['typography', 'rest', 'burnout', 'self care', 'kinetic type'], {
    head: 'Rest', sub: 'You will do more next week if you do less tonight.', author: '@softhours', labels: { hf: 'outfit' } }),
  r('rl5a-echo-create', 'r5Echo', 'sunshine', 'anton-roboto', 'Create Echo Word Reel', ['motivation', 'bold'], ['typography', 'creativity', 'kinetic type', 'design', 'makers'], {
    head: 'Create', sub: 'Ten minutes a day is enough to stay a maker.', author: '@makersdaily', labels: { hf: 'archivo' } }),
];
