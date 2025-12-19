import { create } from 'zustand';

const useGameStore = create((set, get) => ({
  // Current screen state
  currentScreen: 'intro', // 'intro' | 'levelSelect' | 'levelIntro' | 'playing' | 'complete'
  
  // Level and round tracking
  selectedGameTypeId: null,
  selectedLevelIndex: 0,
  currentLevel: null, // Computed/Found object for convenience
  currentRound: 0,
  currentPhase: 'presentation', // 'presentation' | 'performance'
  
  // Beat tracking
  bpm: 100,
  currentBeat: 0,
  isPlaying: false,
  
  // Images for current round
  currentImages: [],
  
  // Actions
  setScreen: (screen) => set({ currentScreen: screen }),
  
  startLevel: (gameTypeId, levelIndex, levelData) => set({
    currentScreen: 'levelIntro',
    selectedGameTypeId: gameTypeId,
    selectedLevelIndex: levelIndex,
    currentLevel: levelData,
    currentRound: 0,
    currentPhase: 'presentation',
    bpm: levelData.bpm,
    currentBeat: 0,
    isPlaying: false,
  }),
  
  startPlaying: () => set({ 
    currentScreen: 'playing',
    isPlaying: true 
  }),
  
  setCurrentBeat: (beat) => set({ currentBeat: beat }),
  
  advancePhase: () => {
    const { currentPhase, currentRound, currentLevel } = get();
    
    if (currentPhase === 'presentation') {
      set({ currentPhase: 'performance' });
    } else if (currentPhase === 'performance') {
      // Move to next round
      const nextRound = currentRound + 1;
      
      // Check if we exceeded the number of defined rounds in this level
      // currentLevel.rounds is now an array of arrays
      if (nextRound >= currentLevel.rounds.length) {
        // Level complete
        set({ 
          currentScreen: 'complete',
          isPlaying: false 
        });
      } else {
        set({ 
          currentRound: nextRound,
          currentPhase: 'presentation',
          currentBeat: 0
        });
      }
    }
  },
  
  setCurrentImages: (images) => set({ currentImages: images }),
  
  completeLevel: () => set({ 
    currentScreen: 'complete',
    isPlaying: false 
  }),
  
  resetGame: () => set({
    currentScreen: 'intro',
    selectedGameTypeId: null,
    selectedLevelIndex: 0,
    currentLevel: null,
    currentRound: 0,
    currentPhase: 'presentation',
    currentBeat: 0,
    isPlaying: false,
    currentImages: [],
  }),
  
  goToLevelSelect: () => set({
    currentScreen: 'levelSelect',
    selectedGameTypeId: null,
    selectedLevelIndex: 0,
    currentLevel: null,
    currentRound: 0,
    isPlaying: false,
  }),
}));

export default useGameStore;
