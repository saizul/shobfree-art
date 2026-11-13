/** W5-C animated memes (17) with our own faces + two extra topic posts. Wholesome, original jokes; no real people or meme images. */
import type { Entry } from '../catalog.ts';
import { ap } from './w5c-tags.ts';

const MEME = ['meme', 'funny', 'humor', 'relatable', 'joke', 'lol'];

export const W5C_MEME: Entry[] = [
  /* ---------- versus ---------- */
  ap('ap5c-mvs-monday', 'p5MemeVs', 'sunshine', 'montserrat-opensans', 'Monday Plan vs Reality Meme Animated Post', ['humor', 'business'], [...MEME, 'monday', 'expectation vs reality', 'office humor', 'work meme'], {
    head: 'My Monday plan vs my Monday', items: ['Inbox zero by 10 AM, gym at lunch', 'Answered one email. Ate a muffin.'], handle: '@deskjokes' }),
  ap('ap5c-mvs-diet', 'p5MemeVs', 'mint', 'montserrat-opensans', 'Healthy Eating Expectation Meme Animated Post', ['humor', 'food', 'health'], [...MEME, 'diet', 'healthy eating', 'expectation vs reality', 'food meme'], {
    head: 'Meal prep Sunday', items: ['Seven colourful lunch boxes', 'One sad salad and toast for dinner'], labels: { m1: 'starry', m2: 'meh', s2: 'mint' }, handle: '@snackjokes' }, 'ig-portrait'),
  ap('ap5c-mvs-code', 'p5MemeVs', 'midnight', 'grotesk-plex', 'Code Works vs Code Fails Meme Animated Post', ['humor', 'technology'], [...MEME, 'programmer meme', 'coding humor', 'developer', 'bugs'], {
    head: 'Coding at 4 PM vs coding at 4:05 PM', items: ['It works! Ship it!', 'Why does it work? Do not touch it.'], labels: { tags: 'It runs|It still runs?', m1: 'party', m2: 'wow', hf: 'grotesk' }, handle: '@commitjokes' }),
  ap('ap5c-mvs-study', 'p5MemeVs', 'lavender', 'montserrat-opensans', 'Study Plan vs Reality Meme Animated Post', ['humor', 'education'], [...MEME, 'student meme', 'study', 'exam', 'procrastination'], {
    head: 'Exam week, a true story', items: ['Study 8 hours with colour-coded notes', 'Made a beautiful timetable. Napped.'], labels: { tags: 'The plan|What happened', m1: 'cool', m2: 'sleepy', s2: 'lilac' }, handle: '@campuschuckles' }, 'fb-post'),

  /* ---------- nobody ---------- */
  ap('ap5c-nobody-2am', 'p5MemeNobody', 'royal', 'montserrat-opensans', 'Me at 2 AM Nobody Meme Animated Post', 'humor', [...MEME, 'nobody meme', 'late night', 'overthinking', 'relatable'], {
    items: ['Nobody:', 'Absolutely no one:', 'Me at 2 AM:'], sub: 'What if I reorganise my whole life tonight?', labels: { mood: 'starry' }, handle: '@nightowljokes' }),
  ap('ap5c-nobody-cat', 'p5MemeNobody', 'coral', 'montserrat-opensans', 'Pet Owner Nobody Meme Animated Post', ['humor', 'lifestyle'], [...MEME, 'pet meme', 'cat owner', 'dog owner', 'relatable'], {
    items: ['Nobody:', 'My pet at 5 AM:'], sub: 'Breakfast. Now. Or I knock the plant over.', labels: { mood: 'grumpy', skin: 'peach' }, handle: '@pawsandlaughs' }, 'ig-portrait'),
  ap('ap5c-nobody-gym', 'p5MemeNobody', 'lime', 'montserrat-opensans', 'Gym Newbie Nobody Meme Animated Post', ['humor', 'fitness'], [...MEME, 'gym meme', 'fitness humor', 'workout', 'relatable'], {
    items: ['Nobody:', 'Me after one workout:'], sub: 'Should I buy protein powder and a yacht?', labels: { mood: 'cool', skin: 'lime' }, handle: '@liftandlaugh' }),

  /* ---------- pie ---------- */
  ap('ap5c-pie-workday', 'p5MemePie', 'paper', 'montserrat-opensans', 'How My Workday Goes Pie Chart Meme Animated Post', ['humor', 'business'], [...MEME, 'pie chart meme', 'office humor', 'workday', 'chart joke'], {
    head: 'How my workday actually goes', items: ['Meetings about meetings|40', 'Looking for that one file|25', 'Coffee runs|20', 'Real work|15'], handle: '@deskjokes' }),
  ap('ap5c-pie-phone', 'p5MemePie', 'sky', 'montserrat-opensans', 'Phone Storage Pie Chart Meme Animated Post', ['humor', 'technology'], [...MEME, 'pie chart meme', 'phone storage', 'tech humor', 'chart joke'], {
    head: 'What is filling my phone storage', items: ['Screenshots I will never open|45', 'Blurry photos of my dinner|30', '27 copies of the same meme|20', 'Apps I need|5'], handle: '@techgiggles' }, 'ig-portrait'),
  ap('ap5c-pie-money', 'p5MemePie', 'emerald', 'montserrat-opensans', 'Where My Salary Goes Pie Chart Meme Animated Post', ['humor', 'finance'], [...MEME, 'money meme', 'salary', 'budget humor', 'chart joke'], {
    head: 'Where my salary goes', items: ['Rent|50', 'Food delivery|30', 'Subscriptions I forgot|15', 'Savings (in spirit)|5'], handle: '@centsibly' }),
  ap('ap5c-pie-parent', 'p5MemePie', 'blush', 'montserrat-opensans', 'Parenting Time Pie Chart Meme Animated Post', ['humor', 'kids'], [...MEME, 'parenting meme', 'mom life', 'dad life', 'chart joke'], {
    head: 'A parent\'s day, scientifically', items: ['Finding the other shoe|35', 'Saying "be careful"|30', 'Snack negotiations|25', 'Sitting down|10'], handle: '@tinyhumanshq' }, 'fb-post'),

  /* ---------- levels ---------- */
  ap('ap5c-levels-tired', 'p5MemeLevels', 'stone', 'montserrat-opensans', 'Levels of Tired Meme Animated Post', 'humor', [...MEME, 'levels meme', 'tired', 'relatable', 'sleep'], {
    head: 'Levels of tired', items: ['Yawning a little', 'Reread the same email four times', 'Put the cereal in the fridge', 'Said "you too" to the waiter'], handle: '@sleepyjokes' }),
  ap('ap5c-levels-coffee', 'p5MemeLevels', 'terracotta', 'montserrat-opensans', 'Levels of Coffee Meme Animated Post', ['humor', 'food'], [...MEME, 'coffee meme', 'levels meme', 'caffeine', 'morning'], {
    head: 'Coffee levels', items: ['Cup one: who am I', 'Cup two: I can talk', 'Cup three: I can do taxes', 'Cup four: I can hear colours'], labels: { moods: 'sleepy,meh,happy,starry' }, handle: '@beanjokes' }, 'ig-portrait'),
  ap('ap5c-levels-wifi', 'p5MemeLevels', 'sky', 'montserrat-opensans', 'Levels of Slow Wifi Meme Animated Post', ['humor', 'technology'], [...MEME, 'wifi meme', 'tech humor', 'levels meme', 'internet'], {
    head: 'Stages of slow wifi', items: ['Refresh the page', 'Turn wifi off and on', 'Walk around holding the phone up', 'Read an actual book'], labels: { moods: 'happy,think,nervous,tears' }, handle: '@techgiggles' }, 'fb-post'),

  /* ---------- chat ---------- */
  ap('ap5c-chat-mom', 'p5MemeChat', 'candy', 'montserrat-opensans', 'Mom Text Chat Meme Animated Post', ['humor', 'love'], [...MEME, 'chat meme', 'mom texts', 'family humor', 'texting'], {
    head: 'Texting with Mom', items: ['L|Are you eating well?', 'R|Yes mom', 'L|Send a photo of the food', 'R|...'], handle: '@familychuckles' }),
  ap('ap5c-chat-group', 'p5MemeChat', 'mint', 'montserrat-opensans', 'Group Chat Plans Meme Animated Post', ['humor', 'social'], [...MEME, 'group chat', 'friends', 'plans', 'texting'], {
    head: 'Every group chat ever', items: ['L|We should hang out soon!', 'R|Yes!! This weekend?', 'L|Maybe next month', 'R|Next year it is'], handle: '@friendjokes' }, 'ig-portrait'),
  ap('ap5c-chat-boss', 'p5MemeChat', 'slate', 'grotesk-plex', 'Quick Question Boss Chat Meme Animated Post', ['humor', 'business'], [...MEME, 'work meme', 'office chat', 'quick question', 'texting'], {
    head: 'The most dangerous message', items: ['L|Hey, quick question', 'R|Sure!', 'L|(three hour project)'], labels: { hf: 'grotesk' }, handle: '@deskjokes' }),

  /* ---------- extra topic posts ---------- */
  ap('ap5c-split-family', 'p5Split', 'coral', 'jakarta-jakarta', 'Family Budget Split Animated Post', ['finance', 'kids'], ['finance', 'money', 'family budget', 'household', 'donut chart', 'budgeting'], {
    kicker: 'Family money', head: 'A calm plan for the family budget', items: ['Home & bills|45', 'Food & school|30', 'Fun & trips|10', 'Savings|15'], note: 'General information, not financial advice.', labels: { center: 'Family', hf: 'jakarta' } }, 'ig-portrait'),
  ap('ap5c-grid-vintage', 'p5Grid', 'terracotta', 'playfair-lato', 'Vintage Finds Photo Grid Animated Post', 'fashion', ['fashion', 'vintage', 'thrift', 'second hand', 'photo grid', 'style'], {
    kicker: 'Vintage Fridays', head: 'Old soul finds', sub: 'Hand-picked pieces with a story, restocked every Friday.', labels: { photos: 'bags,fashion,footwear', hf: 'play' }, handle: '@oldsoulfinds' }, 'fb-post'),
];
