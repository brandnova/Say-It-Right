/**
 * Comprehensive Game Content Structure
 * Organization: Game Type -> Level -> Round (Phonetic Set)
 */

export const gameContent = [
  {
    id: 'objects',
    title: 'Objects',
    description: 'Learn names of common things.',
    color: '#0F766E', // Teal
    levels: [
      {
        id: 'objects-L1',
        title: 'Level 1: Single Syllables',
        bpm: 140, // Faster start
        rounds: [
          // Round 1: -ock words
          ['rock', 'sock', 'lock', 'clock', 'dock', 'block'],
          // Round 2: -ell words
          ['bell', 'well', 'shell', 'smell', 'tell', 'fell'],
          // Round 3: -at words
          ['cat', 'hat', 'bat', 'mat', 'rat', 'flat'],
          // Round 4: -op words
          ['top', 'mop', 'hop', 'pop', 'shop', 'stop'],
          // Round 5: -ug words
          ['mug', 'rug', 'bug', 'hug', 'jug', 'plug']
        ]
      },
      {
        id: 'objects-L2',
        title: 'Level 2: Two Syllables',
        bpm: 150,
        rounds: [
          // Round 1: table rhymes
          ['table', 'cable', 'stable', 'fable'],
          // Round 2: paper rhymes
          ['paper', 'taper', 'vapor'],
          // Round 3: bottle rhymes
          ['bottle', 'throttle'],
          // Round 4: pocket rhymes
          ['rocket', 'pocket', 'socket', 'locket'],
          // Round 5: bubble rhymes
          ['bubble', 'trouble', 'double']
        ]
      }
    ]
  },
  {
    id: 'everyday',
    title: 'Everyday Items',
    description: 'Things you see every day.',
    color: '#F59E0B', // Amber
    levels: [
      {
        id: 'everyday-L1',
        title: 'Level 1: Around the House',
        bpm: 145,
        rounds: [
          ['spoon', 'moon', 'noon', 'soon'],
          ['chair', 'hair', 'stair', 'pair'],
          ['door', 'floor', 'more', 'store'],
          ['glass', 'grass', 'pass', 'class'],
          ['bed', 'red', 'sled', 'fed']
        ]
      }
    ]
  }
];

/**
 * Helper to get 8 words for a specific round, allowing repetitions
 */
export const getWordsForRound = (gameTypeId, levelIndex, roundIndex) => {
  const gameType = gameContent.find(g => g.id === gameTypeId);
  if (!gameType) return [];
  
  const level = gameType.levels[levelIndex];
  if (!level) return [];
  
  // Get the source words for this specific round (with fallback to Round 1 if index out of bounds)
  // We use modulo just in case, but code should control limits
  const safeRoundIndex = roundIndex % level.rounds.length;
  const sourceWords = level.rounds[safeRoundIndex];
  
  if (!sourceWords || sourceWords.length === 0) return Array(8).fill('?');
  
  // Fill 8 slots randomly from the source words
  const result = [];
  for (let i = 0; i < 8; i++) {
    const randomWord = sourceWords[Math.floor(Math.random() * sourceWords.length)];
    result.push(randomWord);
  }
  
  return result;
};

/**
 * Get next level information
 * @returns {object|null} Object containing { index, data } for next level, or null
 */
export const getNextLevel = (gameTypeId, currentLevelIndex) => {
  const gameType = gameContent.find(g => g.id === gameTypeId);
  if (!gameType) return null;
  
  const nextIndex = currentLevelIndex + 1;
  if (nextIndex < gameType.levels.length) {
    return {
      index: nextIndex,
      data: gameType.levels[nextIndex]
    };
  }
  
  return null;
};
