export const scrambleWords = [
  { word: 'offerings', hint: 'Traditional items placed for ritual purposes.', scrambled: 'FSOINEFGRS' },
  { word: 'newlywed', hint: 'A couple who has recently married.', scrambled: 'YWDNLUEE' },
  { word: 'mysterious', hint: 'Difficult or impossible to explain.', scrambled: 'REYSMTOUIS' },
  { word: 'watu', hint: 'Javanese word for stone.', scrambled: 'UAWT' },
  { word: 'eternal', hint: 'Existing without beginning or end.', scrambled: 'LANTEER' },
]

export const storyEvents = [
  { id: 'couple', text: 'A newlywed couple travels through Ngrayun, Ponorogo.', explanation: 'The journey begins in Ngrayun with the newlywed couple.' },
  { id: 'offerings', text: 'The wife eats traditional offerings under a tree and disappears mysteriously.', explanation: 'The offerings become the cause of the wife’s supernatural disappearance.' },
  { id: 'voice', text: 'The husband hears her voice calling, but cannot find her.', explanation: 'He can hear his wife, yet the voice leads nowhere.' },
  { id: 'wish', text: 'At Watu Semaur, the husband wishes to reunite with his wife.', explanation: 'His desperation brings him to Watu Semaur and he makes his wish.' },
  { id: 'kodok', text: 'The husband transforms into the frog-shaped stone Batu Kodok.', explanation: 'The mysterious voice accepts his wish and he becomes Batu Kodok.' },
  { id: 'semaur', text: 'The wife becomes Watu Semaur, and both symbolize eternal love.', explanation: 'Their transformations preserve their connection and symbolize eternal love.' },
]

export const sentences = [
  {
    id: 'couple',
    words: ['The', 'newlywed', 'couple', 'travels', 'through', 'Ngrayun'],
    answer: 'The newlywed couple travels through Ngrayun.',
    translation: 'Pasangan yang baru menikah itu melakukan perjalanan melalui Ngrayun.',
    explanation: 'The sentence is in present tense and correctly places the subject before the verb.',
  },
  {
    id: 'offerings',
    words: ['The', 'wife', 'eats', 'traditional', 'offerings', 'under', 'a', 'tree'],
    answer: 'The wife eats traditional offerings under a tree.',
    translation: 'Istri itu memakan sesajen tradisional di bawah pohon.',
    explanation: '“Traditional offerings” is a natural noun phrase, followed by the location “under a tree.”',
  },
  {
    id: 'wish',
    words: ['He', 'makes', 'a', 'wish', 'to', 'be', 'with', 'his', 'wife', 'at', 'the', 'stone'],
    answer: 'He makes a wish to be with his wife at the stone.',
    translation: 'Ia membuat permintaan untuk bersama istrinya di batu itu.',
    explanation: 'The phrase “make a wish” is followed by “to” plus the intended result.',
  },
  {
    id: 'love',
    words: ['Their', 'transformation', 'symbolizes', 'eternal', 'love'],
    answer: 'Their transformation symbolizes eternal love.',
    translation: 'Transformasi mereka melambangkan cinta abadi.',
    explanation: 'The subject “transformation” agrees with the verb “symbolizes.”',
  },
]
