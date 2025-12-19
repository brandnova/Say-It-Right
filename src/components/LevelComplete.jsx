import { useEffect, useState, useRef } from 'react';
import useGameStore from '../store/gameStore';
import { getNextLevel } from '../data/gameContent';

const LevelComplete = () => {
  const { currentLevel, startLevel, resetGame, selectedGameTypeId, selectedLevelIndex } = useGameStore();
  const [showConfetti, setShowConfetti] = useState(false);
  const [countdown, setCountdown] = useState(5);
  
  // Calculate next level immediately
  const nextLevelInfo = selectedGameTypeId ? getNextLevel(selectedGameTypeId, selectedLevelIndex) : null;

  const handleNextLevel = () => {
    if (nextLevelInfo) {
      startLevel(selectedGameTypeId, nextLevelInfo.index, nextLevelInfo.data);
    }
  };

  // Countdown effect
  useEffect(() => {
    if (!nextLevelInfo) return;

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleNextLevel();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [nextLevelInfo]); // Dependency on nextLevelInfo ensures it runs only if next level exists

  const handleReplay = () => {
    startLevel(currentLevel);
  };

  const handleStop = () => {
    resetGame();
  };

  return (
    <div 
      className="min-h-screen flex flex-col items-center justify-center p-8 relative overflow-hidden"
      style={{
        background: `linear-gradient(135deg, ${currentLevel.color}20 0%, ${currentLevel.color}05 100%)`
      }}
    >
      {/* Confetti Effect */}
      {showConfetti && (
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute w-3 h-3 rounded-full animate-pop-in"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                backgroundColor: i % 3 === 0 ? currentLevel.color : i % 3 === 1 ? '#F59E0B' : '#14B8A6',
                animationDelay: `${Math.random() * 0.5}s`,
                opacity: 0.6,
              }}
            />
          ))}
        </div>
      )}

      {/* Completion Message */}
      <div className="text-center mb-12 z-10">
        <h1 className="text-6xl md:text-7xl font-bold text-primary mb-4 animate-pop-in">
          Level Complete! 🎉
        </h1>
        <p className="text-2xl text-gray-700">
          You finished <span className="font-bold">{currentLevel.theme}</span>
        </p>
        <p className="text-xl text-gray-600 mt-2">
          {currentLevel.rounds.length} rounds at {currentLevel.bpm} BPM
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col md:flex-row gap-4 z-10">
        {nextLevelInfo && (
          <button
            onClick={handleNextLevel}
            className="px-8 py-4 bg-primary hover:bg-primary-dark text-white text-xl font-bold rounded-full shadow-lg transition-all duration-300 hover:scale-105"
          >
            Next Level ({countdown}s) →
          </button>
        )}
        
        <button
          onClick={handleReplay}
          className="px-8 py-4 bg-accent hover:bg-accent-dark text-white text-xl font-bold rounded-full shadow-lg transition-all duration-300 hover:scale-105"
        >
          Replay Level
        </button>
        
        <button
          onClick={handleStop}
          className="px-8 py-4 bg-gray-500 hover:bg-gray-600 text-white text-xl font-bold rounded-full shadow-lg transition-all duration-300 hover:scale-105"
        >
          Main Menu
        </button>
      </div>

      {/* Encouragement */}
      <div className="mt-12 text-center text-gray-600 z-10">
        <p className="text-lg">
          {nextLevelInfo 
            ? "Ready for the next challenge?" 
            : "You've completed all levels! 🌟"}
        </p>
      </div>
    </div>
  );
};

export default LevelComplete;
