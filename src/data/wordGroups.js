/**
 * Word groups organized by phonetic similarity
 * Each group contains words that sound similar or share phonetic patterns
 */

export const wordGroups = {
  objects: {
    theme: "Objects",
    description: "Common objects around us",
    groups: [
      ["rock", "clock", "sock", "lock"],
      ["bell", "bull", "ball", "bowl"],
      ["cat", "hat", "bat", "mat"],
      ["pen", "pan", "pin", "pun"],
      ["cup", "cap", "cop", "cub"],
      ["book", "hook", "look", "cook"],
    ]
  },
  
  everyday: {
    theme: "Everyday Items",
    description: "Things you see every day",
    groups: [
      ["door", "floor", "four", "pour"],
      ["chair", "hair", "bear", "pear"],
      ["spoon", "moon", "soon", "noon"],
      ["plate", "gate", "late", "mate"],
      ["glass", "grass", "class", "pass"],
      ["shoe", "blue", "glue", "true"],
    ]
  },
  
  tricky: {
    theme: "Tricky Twins",
    description: "Words that like to confuse",
    groups: [
      ["ship", "sheep", "shop", "sharp"],
      ["tree", "three", "free", "flee"],
      ["bed", "bad", "bid", "bud"],
      ["coat", "goat", "boat", "note"],
      ["rice", "race", "rise", "rose"],
      ["feet", "fit", "fat", "fate"],
    ]
  }
};

/**
 * Get a random selection of words from a word group
 * @param {string} groupKey - Key of the word group (e.g., 'objects')
 * @param {number} count - Number of words to select
 * @returns {string[]} Array of selected words
 */
export const getRandomWords = (groupKey, count = 8) => {
  const group = wordGroups[groupKey];
  if (!group) return [];

  const allWords = group.groups.flat();
  const shuffled = [...allWords].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
};

/**
 * Get words from specific groups within a theme
 * @param {string} groupKey - Key of the word group
 * @param {number[]} groupIndices - Indices of specific groups to use
 * @returns {string[]} Array of words from selected groups
 */
export const getWordsFromGroups = (groupKey, groupIndices = [0, 1]) => {
  const group = wordGroups[groupKey];
  if (!group) return [];

  const selectedWords = groupIndices
    .map(index => group.groups[index])
    .flat()
    .filter(Boolean);

  return selectedWords;
};
