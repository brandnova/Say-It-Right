import { gameContent } from '../data/gameContent';
import useGameStore from '../store/gameStore';

const LevelSelection = () => {
  const { startLevel } = useGameStore();

  const handleGameTypeClick = (gameType) => {
    // For now, automatically start Level 1 (index 0) of the selected game type
    // In the future, this could open a submenu to choose Level 1, 2, 3...
    const firstLevel = gameType.levels[0];
    if (firstLevel) {
      startLevel(gameType.id, 0, firstLevel);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-background-secondary flex flex-col items-center justify-center p-8">
      {/* Header */}
      <div className="mb-12 text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-primary mb-4">
          Choose Your Path
        </h1>
        <p className="text-xl text-gray-600">
          Pick a category to start your rhythm journey
        </p>
      </div>

      {/* Game Type Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl w-full">
        {gameContent.map((gameType) => (
          <button
            key={gameType.id}
            onClick={() => handleGameTypeClick(gameType)}
            className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 border-2 border-transparent hover:border-primary"
            style={{
              background: `linear-gradient(135deg, white 0%, ${gameType.color}15 100%)`
            }}
          >
            {/* Icon/Color Marker */}
            <div 
              className="absolute top-4 right-4 w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-xl"
              style={{ backgroundColor: gameType.color }}
            >
              {gameType.title[0]}
            </div>

            {/* Content */}
            <div className="text-left">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                {gameType.title}
              </h2>
              <p className="text-gray-600 mb-4">
                {gameType.description}
              </p>
              
              {/* Stats/Preview */}
              <div className="mt-4 flex flex-wrap gap-2">
                 {gameType.levels.map((lvl, idx) => (
                   <span key={lvl.id} className="px-3 py-1 bg-gray-100 rounded-full text-xs text-gray-600">
                     L{idx + 1}: {lvl.title}
                   </span>
                 ))}
              </div>
            </div>

            {/* Hover Effect */}
            <div 
              className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity duration-300"
              style={{ backgroundColor: gameType.color }}
            ></div>
          </button>
        ))}
      </div>
    </div>
  );
};


export default LevelSelection;
