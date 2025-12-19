import { useEffect, useRef, useState } from 'react';

/**
 * Custom hook for managing Web Audio API and beat timing
 * Provides beat-accurate timing using AudioContext
 */
const useAudioEngine = (bpm = 100) => {
  const audioContextRef = useRef(null);
  const oscillatorRef = useRef(null);
  const gainNodeRef = useRef(null);
  const startTimeRef = useRef(0);
  const animationFrameRef = useRef(null);
  
  const [isPlaying, setIsPlaying] = useState(false);
  const isPlayingRef = useRef(false);
  const [currentTime, setCurrentTime] = useState(0);

  // Initialize Audio Context
  useEffect(() => {
    // Create AudioContext on mount
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
    }

    return () => {
      // Cleanup on unmount
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      stop();
    };
  }, []);

  // Update loop to track current time
  const updateTime = () => {
    if (audioContextRef.current && isPlayingRef.current) {
      const elapsed = audioContextRef.current.currentTime - startTimeRef.current;
      setCurrentTime(elapsed);
      animationFrameRef.current = requestAnimationFrame(updateTime);
    }
  };

  const play = () => {
    if (!audioContextRef.current) return;

    // Resume audio context if suspended (browser autoplay policy)
    if (audioContextRef.current.state === 'suspended') {
      audioContextRef.current.resume();
    }

    // Create a simple metronome click using oscillator
    // This will be replaced with actual music tracks later
    const beatInterval = 60 / bpm;
    
    // Create gain node for volume control
    gainNodeRef.current = audioContextRef.current.createGain();
    gainNodeRef.current.gain.value = 0.1; // Low volume for metronome
    gainNodeRef.current.connect(audioContextRef.current.destination);

    // Create oscillator for click sound
    oscillatorRef.current = audioContextRef.current.createOscillator();
    oscillatorRef.current.type = 'sine';
    oscillatorRef.current.frequency.value = 800; // Click frequency
    
    // Schedule clicks on each beat
    const scheduleClicks = (startTime) => {
      for (let i = 0; i < 100; i++) { // Schedule 100 beats ahead
        const clickTime = startTime + (i * beatInterval);
        
        // Create a short click
        const clickOsc = audioContextRef.current.createOscillator();
        const clickGain = audioContextRef.current.createGain();
        
        clickOsc.connect(clickGain);
        clickGain.connect(audioContextRef.current.destination);
        
        clickOsc.frequency.value = i % 4 === 0 ? 1000 : 800; // Accent every 4 beats
        clickGain.gain.setValueAtTime(0.15, clickTime);
        clickGain.gain.exponentialRampToValueAtTime(0.01, clickTime + 0.05);
        
        clickOsc.start(clickTime);
        clickOsc.stop(clickTime + 0.05);
      }
    };

    startTimeRef.current = audioContextRef.current.currentTime;
    scheduleClicks(startTimeRef.current);
    
    setIsPlaying(true);
    isPlayingRef.current = true;
    animationFrameRef.current = requestAnimationFrame(updateTime);
  };

  const stop = () => {
    if (oscillatorRef.current) {
      try {
        oscillatorRef.current.stop();
      } catch (e) {
        // Oscillator might already be stopped
      }
      oscillatorRef.current = null;
    }
    
    if (gainNodeRef.current) {
      gainNodeRef.current.disconnect();
      gainNodeRef.current = null;
    }

    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }

    setIsPlaying(false);
    isPlayingRef.current = false;
    setCurrentTime(0);
    startTimeRef.current = 0;
  };

  const pause = () => {
    if (audioContextRef.current) {
      audioContextRef.current.suspend();
      setIsPlaying(false);
      isPlayingRef.current = false;
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    }
  };

  const resume = () => {
    if (audioContextRef.current && audioContextRef.current.state === 'suspended') {
      audioContextRef.current.resume();
      setIsPlaying(true);
      isPlayingRef.current = true;
      animationFrameRef.current = requestAnimationFrame(updateTime);
    }
  };

  return {
    play,
    stop,
    pause,
    resume,
    isPlaying,
    currentTime,
    audioContext: audioContextRef.current,
  };
};

export default useAudioEngine;
