/**
 * Timing utilities for beat-accurate synchronization
 */

/**
 * Convert beat number to seconds
 * @param {number} beat - Beat number (0-indexed)
 * @param {number} bpm - Beats per minute
 * @returns {number} Time in seconds
 */
export const beatToSeconds = (beat, bpm) => {
  return (beat * 60) / bpm;
};

/**
 * Convert seconds to beat number
 * @param {number} seconds - Time in seconds
 * @param {number} bpm - Beats per minute
 * @returns {number} Beat number (can be fractional)
 */
export const secondsToBeat = (seconds, bpm) => {
  return (seconds * bpm) / 60;
};

/**
 * Get fractional beat progress for smooth animations
 * @param {number} audioTime - Current audio context time
 * @param {number} bpm - Beats per minute
 * @returns {number} Fractional beat (e.g., 2.5 means halfway through beat 2)
 */
export const getBeatProgress = (audioTime, bpm) => {
  return secondsToBeat(audioTime, bpm);
};

/**
 * Get the current beat index (integer)
 * @param {number} audioTime - Current audio context time
 * @param {number} bpm - Beats per minute
 * @returns {number} Current beat index
 */
export const getCurrentBeat = (audioTime, bpm) => {
  return Math.floor(getBeatProgress(audioTime, bpm));
};

/**
 * Calculate when a specific beat will occur
 * @param {number} beatNumber - Target beat number
 * @param {number} bpm - Beats per minute
 * @returns {number} Time in seconds when beat occurs
 */
export const getBeatTime = (beatNumber, bpm) => {
  return beatToSeconds(beatNumber, bpm);
};

/**
 * Get beat duration in milliseconds
 * @param {number} bpm - Beats per minute
 * @returns {number} Duration of one beat in milliseconds
 */
export const getBeatDuration = (bpm) => {
  return (60 / bpm) * 1000;
};
