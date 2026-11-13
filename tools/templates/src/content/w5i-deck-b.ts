/** W5-I decks B: Paper-cut hills, Atlas explorer, Lecture sidebar, Corkboard systems. Original lesson copy; fictional teachers and schools. */
import type { Entry } from '../catalog.ts';
import { deck, O, C, V, S, Y, P, Q, N, L, A, R, Z } from './w5i-deck-h.ts';

export const W5I_DECK_B: Entry[] = [
  // ---------------- Paper-cut ----------------
  deck('pr5i-paper-seasons', 'i5DeckPaper', 'sky', 'fredoka-nunito', 'Four Seasons Kids Lesson Slides', ['education', 'kids', 'nature'], ['seasons', 'weather', 'kindergarten', 'grade 1', 'science for kids', 'spring summer autumn winter'], {
    kicker: 'Science · Grade 1', head: 'The Four Seasons', sub: 'Spring, summer, autumn and winter all around us', name: 'Miss Rivera', brand: 'Sunnyfield Elementary', web: 'sunnyfield.example',
  }, [
    O('We will learn to…', ['Name the four seasons in order', 'Describe the weather in each season', 'Spot how trees change', 'Choose clothes for each season'], 'noto:deciduous-tree'),
    Y('The year goes round', 'The seasons come back again every year.', ['Spring', 'Summer', 'Autumn', 'Winter'], 'noto:sun-behind-cloud'),
    C('Spring wakes up', 'In spring the days get longer and warmer. Flowers open, birds build nests and baby animals are born.', ['Rain helps plants grow', 'Look for buds on trees'], { p: 'flowers' }),
    P('Summer or winter?', 'Summer|Hot sunny days;Long evenings;Shorts and sun hats', 'Winter|Cold frosty days;Dark early evenings;Coats, scarves and gloves'),
    V('Season words', ['Blossom|Flowers on a tree in spring', 'Harvest|Picking crops in autumn', 'Frost|Thin ice that sparkles on cold mornings']),
    Q('Can you guess?', 'In which season do leaves turn orange and fall from the trees?', ['Spring', 'Summer', 'Autumn', 'Winter'], 'C'),
    A('Season wheel', 'Make your own season wheel to take home.', '15 min', ['Cut out the paper circle', 'Draw one season in each quarter', 'Add a weather symbol to each', 'Tell a partner your favourite season']),
    R('What we learned', ['There are four seasons', 'The weather changes each season', 'Trees look different all year', 'We dress for the weather']),
    Z('Well done, weather watchers!', 'At home: look out of the window and draw today’s weather.'),
  ]),
  // ---------------- Atlas ----------------
  deck('pr5i-atlas-rivers', 'i5DeckAtlas', 'ocean', 'jakarta-jakarta', 'Rivers and Their Journey Geography Slides', ['education', 'travel', 'nature'], ['geography', 'rivers', 'water', 'landforms', 'grade 5', 'physical geography'], {
    kicker: 'Geography · Grade 5', head: 'A River’s Journey', sub: 'From mountain spring to the open sea', name: 'Mr. Haddad', brand: 'Westbrook Academy', web: 'westbrook-geo.example',
  }, [
    O('Expedition goals', ['Name the parts of a river', 'Explain how rivers shape land', 'Describe life along a river', 'Read a simple river map'], 'lucide:map'),
    L('Source to sea', ['Source|Rain and springs high in the hills', 'Upper course|Fast, narrow and steep', 'Middle course|Wider bends called meanders', 'Mouth|The river meets the sea']),
    C('Rivers carve the land', 'Moving water carries sand and stones. Over thousands of years this wears away rock, making valleys, waterfalls and gorges, and drops soil to build flat, fertile land.', ['Erosion wears land away', 'Deposition builds it up'], { p: 'mountain' }),
    V('Map key words', ['Tributary|A smaller stream that joins a river', 'Meander|A wide bend in a river', 'Delta|Fan of land where a river drops its soil', 'Estuary|Where fresh river water meets the salty sea']),
    Y('The water cycle', 'Rivers are one part of a never-ending loop.', ['Evaporation', 'Condensation', 'Precipitation', 'Collection'], 'lucide:droplets'),
    N('River facts', ['6,650 km|Length of the world’s longest river', '1 in 3|People live near a large river', '20%|Of fresh river water flows in one basin'], 'Rounded figures for class discussion'),
    Q('Navigator’s quiz', 'What do we call a smaller stream that flows into a bigger river?', ['Delta', 'Tributary', 'Estuary', 'Meander'], 'B'),
    A('Map your river', 'Draw the journey of a river from source to sea.', '20 min', ['Sketch hills, valley and coastline', 'Draw the river with two tributaries', 'Label source, meander and mouth', 'Add a town where people use the river']),
    R('Expedition notes', ['Rivers flow from source to mouth', 'Water erodes and deposits land', 'Tributaries join the main river', 'Rivers support towns and wildlife']),
    Z('Journey complete!', 'Next time: how people use and protect rivers. Bring a photo of water near you.'),
  ], true),
  // ---------------- Lecture ----------------
  deck('pr5i-lecture-digital-citizen', 'i5DeckLecture', 'midnight', 'grotesk-plex', 'Digital Citizenship Lecture Slides', ['education', 'technology'], ['digital citizenship', 'online safety', 'internet safety', 'computing', 'middle school', 'media literacy'], {
    kicker: 'Computing · Grade 8', head: 'Be a Smart Digital Citizen', sub: 'Privacy, kindness and checking facts online', name: 'Ms. Okonkwo', brand: 'Riverton Middle School', web: 'riverton-computing.example', labels: { photo: 'tech' },
  }, [
    O('Session goals', ['Protect personal information online', 'Recognise and respond to unkind behaviour', 'Check whether a source is reliable', 'Build a positive digital footprint'], 'lucide:shield-check'),
    C('Your digital footprint', 'Everything you post, like or share leaves a trace. Future schools, employers and friends may see it, so think before you share and keep private details private.', ['Posts can last forever', 'Check your privacy settings'], { p: 'tech' }),
    S('Before you post: THINK', ['True|Is it accurate?', 'Helpful|Does it help someone?', 'Inspiring|Will it lift people up?', 'Necessary|Does it need to be said?', 'Kind|Would you say it face to face?']),
    P('Strong or weak password?', 'Weak|Your pet’s name;123456 or password;Same on every site', 'Strong|Three random words;Mix of symbols and numbers;Different for each account'),
    N('Online life today', ['9 in 10|Teens go online every day', '3|Quick checks before sharing news', '1|Password per account, never reused'], 'Illustrative figures for discussion'),
    Q('Quick poll', 'A stranger in a game asks for your home address. What should you do?', ['Share it if they seem nice', 'Ignore and block, then tell an adult', 'Give a nearby street instead', 'Ask for their address first'], 'B'),
    A('Fact or fake?', 'In pairs, check three headlines your teacher shares.', '15 min', ['Who wrote it and when?', 'Can you find the story on two other trusted sites?', 'Is the photo real or edited?', 'Vote: fact, fake or unsure']),
    R('Key takeaways', ['Keep personal details private', 'THINK before you post', 'Use strong, unique passwords', 'Check facts before sharing']),
    Z('Questions?', 'Homework: review your privacy settings with a family member and list three changes.'),
  ]),
  // ---------------- Corkboard ----------------
  deck('pr5i-cork-story-writing', 'i5DeckCork', 'coral', 'fredoka-nunito', 'Story Writing Workshop Slides', ['education'], ['creative writing', 'story writing', 'english', 'literacy', 'grade 4', 'narrative writing'], {
    kicker: 'English · Grade 4', head: 'Write a Story That Grabs Readers', sub: 'Characters, setting, problem and a great ending', name: 'Mr. Nakamura', brand: 'Maple Grove School', web: 'maplegrove.example', labels: { photo: 'books' },
  }, [
    O('Our writing goals', ['Plan a story with a beginning, middle and end', 'Create a character readers care about', 'Describe a setting with the five senses', 'Write a hook for the first line'], 'lucide:pencil-line'),
    S('Story mountain', ['Opening|Meet the character and setting', 'Build-up|Something starts to happen', 'Problem|The big challenge appears', 'Resolution|The problem is solved', 'Ending|How has the character changed?']),
    V('Writer’s toolbox', ['Hook|A first line that makes readers want more', 'Setting|Where and when the story happens', 'Dialogue|Words characters say, in speech marks', 'Simile|Comparing with like or as']),
    P('Tell or show?', 'Telling|Sam was scared.;The room was messy.;It was cold.', 'Showing|Sam’s knees shook.;Socks covered every chair.;Our breath made clouds.'),
    C('Hook your reader', 'The best stories start in the middle of the action or with a surprising thought. Try a question, a sound or a single strange sentence.', ['“Nobody believed me about the door.”', '“CRASH! The lights went out.”'], { ic: 'lucide:book-open' }),
    Q('Spot the hook', 'Which opening line is the strongest hook?', ['Once there was a boy.', 'It was a normal day.', 'The map was moving on its own.', 'I will tell you a story.'], 'C'),
    A('Plan your story', 'Use sticky notes to plan each part of your story mountain.', '20 min', ['Write your character on a yellow note', 'Add the setting on a blue note', 'Write the problem on a pink note', 'Stick them in order and swap with a partner']),
    R('Remember', ['Plan before you write', 'Show, don’t just tell', 'Start with a strong hook', 'End with change or a twist']),
    Z('Happy writing!', 'Finish your first draft by Friday and bring it to our author’s circle.'),
  ], true),
];
