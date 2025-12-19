# Project Roadmap: Say It Right

## 🚀 Future Upgrades

### Content & Gameplay

- [ ] **Images for Words**: Integrate actual images/icons for each word to reinforce learning.
- [ ] **Real Music Tracks**: Replace the metronome click with dynamic, rhythm-matched music tracks (e.g., Lo-fi, Upbeat, Funk) that match the BPM.
- [ ] **More Levels & Categories**:
  - "Tricky Twins" (Homophones like _wait/weight_)
  - "Tongue Twisters" (Harder phonetic combinations)
  - "Silent Letters" (_Knight, Write, Gnat_)

### Features

- [ ] **Voice Recognition (Optional)**: Experimental mode where the app listens to check if the user spoke (using Web Speech API), though the core philosophy remains "Rhythm Check".
- [ ] **Progress Persistence**: Save unlocked levels and completion status to LocalStorage.
- [ ] **Custom Mode**: Allow users to input their own word lists.

### Tech Improvements

- [ ] **PWA Support**: Make it installable on mobile devices.
- [ ] **Sound Settings**: Volume controls for music vs. SFX.

## 🛠 How to Add Content

### Adding a New Level

1. Open `src/data/gameContent.js`.
2. Find the desired `GameType` (or create a new one like `{ id: 'tongue-twisters' ... }`).
3. Add a new object to the `levels` array:
   ```javascript
   {
     id: 'unique-id-L1',
     title: 'Level Title',
     bpm: 140,
     rounds: [
       ['word1', 'word2', ...], // Round 1 words
       ['word3', 'word4', ...]  // Round 2 words
     ]
   }
   ```

### Adjusting Difficulty

- **BPM**: Higher is harder.
- **Syllables**: Multi-syllable words are harder to fit in the beat.
- **Phonetic Similarity**: Words that sound very similar (rock/lock) are harder to distinguish quickly than distinct words.
