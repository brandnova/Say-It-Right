import { useEffect, useState } from 'react';
import useGameStore from '../store/gameStore';

const IntroScreen = () => {
  const { setScreen } = useGameStore();
  const [logoScale, setLogoScale] = useState(0.8);
  const [pulseClass, setPulseClass] = useState('');

  // Animate logo on mount
  useEffect(() => {
    const timer = setTimeout(() => {
      setLogoScale(1);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  // Background pulse effect
  useEffect(() => {
    const interval = setInterval(() => {
      setPulseClass('bg-pulse');
      setTimeout(() => setPulseClass(''), 600);
    }, 600); // Pulse at ~100 BPM

    return () => clearInterval(interval);
  }, []);

  const handleStart = () => {
    setScreen('levelSelect');
  };

  return (
    <div className={`min-h-screen bg-gradient-to-br from-primary-dark via-primary to-primary-light flex flex-col items-center justify-center p-8 ${pulseClass}`}>
      {/* Logo */}
      <div 
        className="mb-12 transition-all duration-700 ease-out"
        style={{ 
          transform: `scale(${logoScale})`,
          opacity: logoScale 
        }}
      >
        <img 
          src="/Say it right.svg" 
          alt="Say It Right Logo" 
          className="w-64 h-64 md:w-80 md:h-80 drop-shadow-2xl"
        />
      </div>

      {/* Title */}
      <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 text-center animate-beat-pulse">
        Say It Right
      </h1>

      {/* Subtitle */}
      <p className="text-xl md:text-2xl text-white/90 mb-12 text-center max-w-2xl">
        A rhythm-based pronunciation game
      </p>

      {/* Start Button */}
      <button
        onClick={handleStart}
        className="group relative px-12 py-4 bg-accent hover:bg-accent-dark text-white text-2xl font-bold rounded-full shadow-2xl transition-all duration-300 hover:scale-105 hover:shadow-accent/50"
      >
        <span className="relative z-10">Start Game</span>
        <div className="absolute inset-0 rounded-full bg-accent-light opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
      </button>

      {/* Tap hint */}
      <div className="mt-16 text-white/70 text-sm animate-pulse">
        Tap to feel the beat
      </div>
    </div>
  );
};

export default IntroScreen;
