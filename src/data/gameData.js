export const scrambleWords = [
  { word: 'MAP', hint: 'It shows places and directions.', scrambled: 'PAM' },
  { word: 'TREE', hint: 'It has a trunk and leaves.', scrambled: 'EERT' },
  { word: 'WIFE', hint: 'A married woman.', scrambled: 'FIWE' },
  { word: 'STONE', hint: 'A hard, natural rock.', scrambled: 'NOSTE' },
  { word: 'FROG', hint: 'A small amphibian that jumps.', scrambled: 'GFRO' },
]

export const storyQuestions = [
  {
    id: 'missing-wife',
    title: 'The Missing Wife (Watu Semaur)',
    events: [
      { id: 'wife-disappears', text: 'The wife disappears.' },
      { id: 'visits-ngrayun', text: 'The couple visits Ngrayun.' },
      { id: 'wife-eats', text: 'The wife eats the food.' },
      { id: 'looks-for-wife', text: 'The husband looks for his wife.' },
      { id: 'leaves-near-tree', text: 'The husband leaves his wife near a tree.' },
    ],
    answer: ['visits-ngrayun', 'leaves-near-tree', 'wife-eats', 'wife-disappears', 'looks-for-wife'],
  },
  {
    id: 'forest-trip',
    title: 'A Trip to the Forest',
    events: [
      { id: 'take-pictures', text: 'They take pictures of the trees.' },
      { id: 'arrive-forest', text: 'They arrive at the forest.' },
      { id: 'go-home', text: 'They go home happily.' },
      { id: 'walk-forest', text: 'They walk around the forest.' },
    ],
    answer: ['arrive-forest', 'walk-forest', 'take-pictures', 'go-home'],
  },
  {
    id: 'big-stone',
    title: 'The Big Stone (Watu Semaur)',
    events: [
      { id: 'says-yes', text: 'He says, "Yes!"' },
      { id: 'sees-stone', text: 'He sees a big stone.' },
      { id: 'find-wife', text: 'He wants to find his wife.' },
      { id: 'strange-voice', text: 'A strange voice asks him a question.' },
    ],
    answer: ['sees-stone', 'find-wife', 'strange-voice', 'says-yes'],
  },
  {
    id: 'fun-day',
    title: 'A Fun Day',
    events: [
      { id: 'eat-lunch', text: 'They eat their lunch.' },
      { id: 'beautiful-place', text: 'They go to a beautiful place.' },
      { id: 'play-together', text: 'They play together.' },
      { id: 'go-home-day', text: 'They go home.' },
    ],
    answer: ['beautiful-place', 'play-together', 'eat-lunch', 'go-home-day'],
  },
  {
    id: 'legend',
    title: 'The Legend of Watu Semaur',
    events: [
      { id: 'husband-batu-kodok', text: 'The husband becomes Batu Kodok.' },
      { id: 'wife-watu-semaur', text: 'The wife becomes Watu Semaur.' },
      { id: 'become-stones', text: 'They become stones.' },
      { id: 'stay-forever', text: 'They stay together forever.' },
    ],
    answer: ['husband-batu-kodok', 'wife-watu-semaur', 'become-stones', 'stay-forever'],
  },
]

export const sentences = [
  {
    id: 'visits-ngrayun',
    words: ['visits', 'couple', 'Ngrayun', 'the'],
    answer: 'The couple visits Ngrayun.',
  },
  {
    id: 'wife-waits',
    words: ['under', 'wife', 'the', 'tree', 'waits', 'the'],
    answer: 'The wife waits under the tree.',
  },
  {
    id: 'looks-for-wife',
    words: ['husband', 'his', 'looks', 'wife', 'for', 'the'],
    answer: 'The husband looks for his wife.',
  },
  {
    id: 'stone-big',
    words: ['big', 'is', 'stone', 'the'],
    answer: 'The stone is big.',
  },
  {
    id: 'stay-together',
    words: ['together', 'forever', 'stay', 'they'],
    answer: 'They stay together forever.',
  },
]
