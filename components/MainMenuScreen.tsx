
import React from 'react';

interface MainMenuScreenProps {
  onStartGame: () => void;
  onShowLeaderboard: () => void;
}

const MainMenuScreen: React.FC<MainMenuScreenProps> = ({ onStartGame, onShowLeaderboard }) => {
  return (
    <div className="flex flex-col items-center justify-center h-screen text-center">
      <h1 className="text-6xl font-bold text-cyan-400 mb-4">Math Sprint</h1>
      <p className="text-xl text-gray-300 mb-12">Solve math problems as fast as you can!</p>
      <div className="flex flex-col space-y-4 w-full max-w-xs">
        <button
          onClick={onStartGame}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-4 rounded-xl text-2xl transition-transform transform hover:scale-105"
        >
          Start Game
        </button>
        <button
          onClick={onShowLeaderboard}
          className="w-full bg-gray-700 hover:bg-gray-800 text-white font-bold py-3 px-4 rounded-xl text-lg transition-transform transform hover:scale-105"
        >
          Leaderboard
        </button>
      </div>
    </div>
  );
};

export default MainMenuScreen;
