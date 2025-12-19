import { useEffect, useState } from 'react';
import useGameStore from '../store/gameStore';
import useAudioEngine from '../hooks/useAudioEngine';
import useBeatSync from '../hooks/useBeatSync';
import { getWordsForRound } from '../data/gameContent';

const GameBoard = () => {
  const { 
    currentLevel, 
    currentRound, 
    currentPhase,
    setCurrentImages,
    currentImages,
    selectedGameTypeId,
    selectedLevelIndex,
  } = useGameStore();
  
  const { play, stop, isPlaying, currentTime } = useAudioEngine(currentLevel?.bpm || 100);
  const { currentBeat, beatInPhase } = useBeatSync(currentTime, currentLevel?.bpm || 100, isPlaying);
  


  // Initialize round with new words
  useEffect(() => {
    if (!currentLevel || !selectedGameTypeId) return;

    const words = getWordsForRound(selectedGameTypeId, selectedLevelIndex, currentRound);
    setCurrentImages(words);
  }, [currentLevel, currentRound, selectedGameTypeId, selectedLevelIndex, setCurrentImages]);

  // Start audio when component mounts
  useEffect(() => {
    play();
    return () => stop();
  }, []);

  // Calculate displayed images based on current phase and beat
  const getDisplayedImages = () => {
    if (currentPhase === 'performance') {
      return currentImages;
    }
    
    // Presentation phase: show images up to current beat
    return currentImages.map((word, index) => {
      // In presentation, we show images one by one
      // beatInPhase 0 -> show index 0
      // beatInPhase 1 -> show index 0, 1
      if (index <= beatInPhase) return word;
      return null;
    });
  };

  const displayedImages = getDisplayedImages();

  if (!currentLevel) return null;

  const activeImageIndex = currentPhase === 'performance' ? beatInPhase : -1;

  return (
    <div 
      className="min-h-screen flex flex-col items-center justify-center p-8"
      style={{
        background: `linear-gradient(135deg, ${currentLevel.color}10 0%, ${currentLevel.color}05 100%)`
      }}
    >
      {/* Header Info */}
      <div className="mb-8 text-center">
        <h2 className="text-3xl font-bold text-primary mb-2">
          {currentLevel.theme}
        </h2>
        <div className="flex items-center gap-6 justify-center text-gray-600">
          <span className="text-lg">
            Round <span className="font-bold text-2xl">{currentRound + 1}</span> / {currentLevel.rounds.length}
          </span>
          <span className="text-lg capitalize">
            {currentPhase === 'presentation' ? '📸 Watch' : '🎤 Speak'}
          </span>
        </div>
      </div>

      {/* Image Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl w-full mb-8">
        {displayedImages.map((word, index) => (
          <div
            key={index}
            className={`
              aspect-square rounded-2xl flex items-center justify-center text-4xl font-bold
              transition-all duration-200 ease-out
              ${word ? 'bg-white shadow-lg' : 'bg-gray-200'}
              ${activeImageIndex === index ? 'beat-active' : 'beat-inactive'}
              ${!word ? 'opacity-30' : ''}
            `}
            style={{
              borderColor: activeImageIndex === index ? currentLevel.color : 'transparent',
              borderWidth: '4px',
            }}
          >
            {word ? (
              <span className="text-gray-800">{word}</span>
            ) : (
              <span className="text-gray-400">?</span>
            )}
          </div>
        ))}
      </div>

      {/* Beat Indicator */}
      <div className="flex items-center gap-2">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className={`
              w-3 h-3 rounded-full transition-all duration-150
              ${i === beatInPhase % 8 ? 'scale-150' : 'scale-100'}
            `}
            style={{
              backgroundColor: i === beatInPhase % 8 ? currentLevel.color : '#D1D5DB'
            }}
          />
        ))}
      </div>

      {/* Phase Instruction */}
      <div className="mt-8 text-center">
        {currentPhase === 'presentation' && (
          <p className="text-xl text-gray-600">
            Watch the words appear on each beat
          </p>
        )}
        {currentPhase === 'performance' && (
          <p className="text-xl text-gray-600">
            Say each word as it lights up
          </p>
        )}
      </div>
    </div>
  );
};

export default GameBoard;
