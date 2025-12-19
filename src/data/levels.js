/**
 * Level configurations for Say It Right
 * Each level has a theme, BPM, and word groups
 */

export const levels = [
  {
    id: 1,
    theme: "Objects",
    description: "Warm up with familiar objects",
    bpm: 140,
    rounds: 5,
    wordsPerRound: 8,
    wordGroupKey: "objects",
    color: "#0F766E", // primary teal
  },
  {
    id: 2,
    theme: "Everyday Items",
    description: "Things you see around you",
    bpm: 150,
    rounds: 5,
    wordsPerRound: 8,
    wordGroupKey: "everyday",
    color: "#F59E0B", // accent amber
  },
  {
    id: 3,
    theme: "Tricky Twins",
    description: "Words that sound alike",
    bpm: 160,
    rounds: 5,
    wordsPerRound: 8,
    wordGroupKey: "tricky",
    color: "#14B8A6", // primary light
  },
];

/**
 * Get level by ID
 * @param {number} levelId - Level ID
 * @returns {object|null} Level configuration or null
 */
export const getLevelById = (levelId) => {
  return levels.find(level => level.id === levelId) || null;
};

/**
 * Get next level
 * @param {number} currentLevelId - Current level ID
 * @returns {object|null} Next level or null if no more levels
 */
export const getNextLevel = (currentLevelId) => {
  const currentIndex = levels.findIndex(level => level.id === currentLevelId);
  if (currentIndex === -1 || currentIndex === levels.length - 1) {
    return null;
  }
  return levels[currentIndex + 1];
};
