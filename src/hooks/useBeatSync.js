import { useEffect, useRef } from 'react';
import { getCurrentBeat } from '../utils/timing';
import useGameStore from '../store/gameStore';

/**
 * Hook to synchronize game state with audio beats
 * Automatically updates beat index and triggers phase transitions
 */
const useBeatSync = (currentTime, bpm, isPlaying) => {
  const { currentBeat, setCurrentBeat, currentPhase, advancePhase } = useGameStore();
  const lastBeatRef = useRef(-1);
  // Store the absolute beat number when the current phase started
  const phaseStartBeatRef = useRef(0);
  
  // Track phase changes to reset start beat
  const lastPhaseRef = useRef(currentPhase);

  useEffect(() => {
    if (currentPhase !== lastPhaseRef.current) {
      // Phase changed! Set the anchor for the new phase.
      // We assume the phase changed exactly on the beat boundary.
      // The 'beat' variable in the loop below will determine the relative beat.
      // However, we need to be careful: if this effect runs AFTER the beat updated,
      // we might capture the wrong start beat.
      // Better strategy: update phaseStartBeatRef inside the beat loop when transition happens.
      // But for external resets, we need this:
      lastPhaseRef.current = currentPhase;
      // Note: We don't update phaseStartBeatRef here because we update it 
      // deterministically in the beat loop below to match the exact transition beat.
    }
  }, [currentPhase]);

  useEffect(() => {
    if (!isPlaying) {
      lastBeatRef.current = -1;
      phaseStartBeatRef.current = 0;
      return;
    }

    if (!currentTime) return;

    const beat = getCurrentBeat(currentTime, bpm);

    // Only update when beat changes (integer change)
    if (beat !== lastBeatRef.current) {
      lastBeatRef.current = beat;
      setCurrentBeat(beat);

      const beatInCurrentPhase = beat - phaseStartBeatRef.current;
      
      // Phase transition logic
      if (currentPhase === 'presentation') {
        // Presentation phase: 8 beats (0-7)
        if (beatInCurrentPhase >= 8) {
          // Time to switch!
          // The start beat of the NEXT phase is the current beat (8 relative to start)
          // Actually, if we are at beat 8 relative to start, that is beat 0 of next phase.
          phaseStartBeatRef.current = beat;
          advancePhase();
        }
      } else if (currentPhase === 'performance') {
        // Performance phase: 8 beats
        if (beatInCurrentPhase >= 8) {
          phaseStartBeatRef.current = beat;
          advancePhase();
        }
      }
    }
  }, [currentTime, bpm, isPlaying, currentPhase, setCurrentBeat, advancePhase]);

  // Calculate generic beatInPhase for rendering
  // We use the absolute beat from audio engine to ensure it's always correct independent of render lag
  const beat = currentTime && isPlaying ? getCurrentBeat(currentTime, bpm) : 0;
  const calculatedBeatInPhase = Math.max(0, beat - phaseStartBeatRef.current);

  return {
    currentBeat: beat,
    beatInPhase: calculatedBeatInPhase,
  };
};

export default useBeatSync;
