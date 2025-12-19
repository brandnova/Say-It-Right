import { useEffect, useState } from 'react';
import useGameStore from '../store/gameStore';

const LevelIntro = () => {
  const { currentLevel, startPlaying } = useGameStore();
  const [beatCount, setBeatCount] = useState(0);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    if (!currentLevel) return;

    const beatDuration = (60 / currentLevel.bpm) * 1000; // ms per beat
    const totalBeats = 8; // 8 beats intro

    const interval = setInterval(() => {
      setBeatCount(prev => {
        const next = prev + 1;
        
        // Pulse animation
        setScale(1.2);
        setTimeout(() => setScale(1), beatDuration * 0.4);

        // After 8 beats, start the game
        if (next >= totalBeats) {
          clearInterval(interval);
          setTimeout(() => {
            startPlaying();
          }, beatDuration);
        }

        return next;
      });
    }, beatDuration);

    return () => clearInterval(interval);
  }, [currentLevel, startPlaying]);

  if (!currentLevel) return null;

  return (
    <div 
      className="min-h-screen flex flex-col items-center justify-center p-8"
      style={{
        background: `linear-gradient(135deg, ${currentLevel.color}20 0%, ${currentLevel.color}05 100%)`
      }}
    >
      {/* Level Info */}
      <div className="text-center mb-16">
        <h1 className="text-6xl font-bold text-primary mb-4">
          {currentLevel.theme}
        </h1>
        <p className="text-2xl text-gray-600">
          {currentLevel.bpm} BPM
        </p>
      </div>

      {/* Metronome Circle */}
      <div className="relative mb-16">
        <div 
          className="w-32 h-32 rounded-full border-8 transition-all duration-200 ease-out"
          style={{
            borderColor: currentLevel.color,
            transform: `scale(${scale})`,
            boxShadow: scale > 1 ? `0 0 40px ${currentLevel.color}80` : 'none'
          }}
        >
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-4xl font-bold" style={{ color: currentLevel.color }}>
              {beatCount}
            </span>
          </div>
        </div>
      </div>

      {/* Instruction */}
      <div className="text-center">
        <p className="text-3xl font-semibold text-gray-700">
          Get in the rhythm
        </p>
        <p className="text-lg text-gray-500 mt-2">
          Feel the beat before we begin
        </p>
      </div>
    </div>
  );
};

export default LevelIntro;
