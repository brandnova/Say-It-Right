import useGameStore from './store/gameStore';
import IntroScreen from './components/IntroScreen';
import LevelSelection from './components/LevelSelection';
import LevelIntro from './components/LevelIntro';
import GameBoard from './components/GameBoard';
import LevelComplete from './components/LevelComplete';

function App() {
  const { currentScreen } = useGameStore();

  return (
    <div className="min-h-screen">
      {currentScreen === 'intro' && <IntroScreen />}
      {currentScreen === 'levelSelect' && <LevelSelection />}
      {currentScreen === 'levelIntro' && <LevelIntro />}
      {currentScreen === 'playing' && <GameBoard />}
      {currentScreen === 'complete' && <LevelComplete />}
    </div>
  );
}

export default App;

