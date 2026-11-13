/** W5-C animated quote cards (20). Every quote is an original line written for ShobFree; authors are fictional. */
import type { Entry } from '../catalog.ts';
import { aq } from './w5c-tags.ts';

const Q = ['inspirational quote', 'quote of the day', 'daily quote'];

export const W5C_QUOTE: Entry[] = [
  /* ---------- big mark ---------- */
  aq('qt5c-mark-begin', 'q5Mark', 'paper', 'dmserif-dmsans', 'Begin Before Ready Animated Quote', 'motivation', [...Q, 'motivation', 'start now', 'courage'], {
    quote: 'You will never feel completely ready. Begin anyway and let the road teach you.', author: 'Mara Ellison', handle: '@morningpages' }),
  aq('qt5c-mark-kind', 'q5Mark', 'blush', 'playfair-lato', 'Kindness Ripple Animated Quote', ['motivation', 'love'], [...Q, 'kindness', 'compassion', 'positive'], {
    quote: 'Kindness is the only thing that grows larger every time you give it away.', author: 'Theo Marsh', labels: { hf: 'playIt' }, handle: '@kindnotes' }, 'story'),
  aq('qt5c-mark-build', 'q5Mark', 'midnight', 'grotesk-plex', 'Build Quietly Business Animated Quote', ['business', 'motivation'], [...Q, 'entrepreneur', 'startup', 'hustle', 'founder'], {
    quote: 'Build quietly. Ship often. Let the work do the talking.', author: 'Ravi Kapoor, founder', labels: { hf: 'grotesk' }, handle: '@foundernotes' }),
  aq('qt5c-mark-learn', 'q5Mark', 'sky', 'jakarta-jakarta', 'Never Stop Learning Animated Quote', ['education', 'motivation'], [...Q, 'learning', 'students', 'growth mindset'], {
    quote: 'The day you stop learning is the day you start getting older.', author: 'Prof. Ada Lindqvist', labels: { hf: 'jakarta' }, handle: '@studywise' }, 'story'),

  /* ---------- arch photo ---------- */
  aq('qt5c-arch-nature', 'q5Arch', 'forest', 'playfair-lato', 'Slow Like Nature Animated Quote', ['nature', 'motivation'], [...Q, 'nature', 'patience', 'calm', 'arch photo'], {
    quote: 'Nature never rushes, yet everything gets done. Be a little more like the trees.', author: 'Iris Holloway', labels: { photo: 'nature' }, handle: '@slowseasons' }),
  aq('qt5c-arch-travel', 'q5Arch', 'ocean', 'cormorant-vibes', 'Travel Light Animated Quote', ['travel', 'motivation'], [...Q, 'travel', 'wanderlust', 'adventure', 'arch photo'], {
    quote: 'Pack light, stay curious, and say yes to the long way round.', author: 'Noah Prescott', labels: { photo: 'beach', hf: 'garIt' }, handle: '@longwayround' }, 'story'),
  aq('qt5c-arch-bloom', 'q5Arch', 'blush', 'playfair-lato', 'Bloom in Your Season Animated Quote', ['motivation', 'lifestyle'], [...Q, 'self love', 'growth', 'flowers', 'arch photo'], {
    quote: 'Flowers do not compare themselves to each other. They simply bloom.', author: 'Lila Moreno', labels: { photo: 'flowers' }, handle: '@softbloom' }),
  aq('qt5c-arch-mountain', 'q5Arch', 'stone', 'dmserif-dmsans', 'Climb Your Mountain Animated Quote', ['motivation', 'fitness'], [...Q, 'perseverance', 'mountains', 'goals', 'arch photo'], {
    quote: 'The view is earned one ordinary step at a time.', author: 'Erik Sandvik', labels: { photo: 'mountain', hf: 'dmIt' }, handle: '@summitdays' }, 'story'),

  /* ---------- highlighter ---------- */
  aq('qt5c-hl-rest', 'q5Highlight', 'paper', 'grotesk-plex', 'Rest Is Productive Highlight Animated Quote', ['health', 'motivation'], [...Q, 'rest', 'burnout', 'self care', 'highlighter'], {
    kicker: 'Reminder', items: ['Rest is not', 'the opposite', 'of progress.'], author: 'Dr. Naomi Reyes', handle: '@calmcareer' }),
  aq('qt5c-hl-small', 'q5Highlight', 'lime', 'grotesk-plex', 'Small Wins Count Highlight Animated Quote', 'motivation', [...Q, 'small wins', 'progress', 'habits', 'highlighter'], {
    kicker: 'Note to self', items: ['Small wins', 'are still wins.', 'Count them.'], author: 'Jules Carter', labels: { hl: '#d9f99d' }, handle: '@tinyhabits' }, 'story'),
  aq('qt5c-hl-voice', 'q5Highlight', 'royal', 'grotesk-plex', 'Use Your Voice Highlight Animated Quote', ['motivation', 'nonprofit'], [...Q, 'speak up', 'courage', 'change', 'highlighter'], {
    kicker: 'Speak up', items: ['Your voice', 'matters most', 'when it shakes.'], author: 'Amara Diallo', handle: '@risingvoices' }),
  aq('qt5c-hl-code', 'q5Highlight', 'midnight', 'grotesk-plex', 'Done Beats Perfect Highlight Animated Quote', ['technology', 'business'], [...Q, 'productivity', 'developer', 'shipping', 'highlighter'], {
    kicker: 'Dev wisdom', items: ['Done and shipped', 'beats perfect', 'and private.'], author: 'Kai Nakamura', labels: { hl: '#38bdf8' }, handle: '@shipitnotes' }, 'story'),

  /* ---------- taped note ---------- */
  aq('qt5c-note-today', 'q5Note', 'coral', 'fredoka-nunito', 'Today Is Enough Note Animated Quote', ['motivation', 'health'], [...Q, 'gentle reminder', 'mindfulness', 'handwritten', 'note'], {
    quote: 'You do not have to do it all today. Today, just do the next kind thing.', author: 'Sofia Brandt', handle: '@gentlenotes' }),
  aq('qt5c-note-friend', 'q5Note', 'candy', 'fredoka-nunito', 'Friendship Note Animated Quote', ['love', 'social'], [...Q, 'friendship', 'best friend', 'handwritten', 'note'], {
    quote: 'A good friend knows your story. A great friend helps you write the next page.', author: 'Ben & Ola', handle: '@pagesoffriendship' }, 'story'),
  aq('qt5c-note-teacher', 'q5Note', 'sunshine', 'fredoka-nunito', 'Teacher Wisdom Note Animated Quote', ['education', 'kids'], [...Q, 'teacher quote', 'classroom', 'handwritten', 'note'], {
    quote: 'Mistakes are proof that you are trying. Keep your eraser busy!', author: 'Mr. Okafor, Year 4', handle: '@classroomnotes' }),
  aq('qt5c-note-home', 'q5Note', 'terracotta', 'fredoka-nunito', 'Home Is People Note Animated Quote', ['love', 'lifestyle'], [...Q, 'home', 'family', 'handwritten', 'note'], {
    quote: 'Home is not a place on a map. It is the people who save you a seat.', author: 'Grace Whitfield', handle: '@kitchentablenotes' }, 'story'),

  /* ---------- frame ---------- */
  aq('qt5c-frame-grace', 'q5Frame', 'ivory', 'cinzel-garamond', 'Quiet Grace Framed Animated Quote', ['religion', 'motivation'], [...Q, 'reflection', 'gratitude', 'peace', 'elegant'], {
    kicker: 'Reflection', quote: 'Gratitude turns what we have into enough, and today into a gift.', author: 'Words for a quiet heart', handle: '@quietheart.notes' }),
  aq('qt5c-frame-love', 'q5Frame', 'blush', 'cormorant-vibes', 'Love Grows Framed Animated Quote', 'love', [...Q, 'love quote', 'romantic', 'anniversary', 'elegant'], {
    kicker: 'Love notes', quote: 'Love is not found once. It is chosen again every ordinary morning.', author: 'Elena & James', handle: '@lovenotes.daily' }, 'story'),
  aq('qt5c-frame-memory', 'q5Frame', 'stone', 'cormorant-vibes', 'Remembering Framed Animated Quote', ['memorial', 'love'], [...Q, 'remembrance', 'memorial quote', 'comfort', 'elegant'], {
    kicker: 'In loving memory', quote: 'Those we love never truly leave. They walk beside us in every story we tell.', author: 'For families who remember', handle: '@stillwithus' }),
  aq('qt5c-frame-lead', 'q5Frame', 'slate', 'cinzel-garamond', 'Leadership Framed Animated Quote', ['business', 'motivation'], [...Q, 'leadership', 'teamwork', 'management', 'elegant'], {
    kicker: 'On leadership', quote: 'Great leaders make room. They hand over the microphone and clap the loudest.', author: 'Helena Ward, CEO', handle: '@leadwell' }, 'story'),
];
