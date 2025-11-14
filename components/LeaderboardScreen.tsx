
import React from 'react';
import { ScoreEntry } from '../types';
import CoinIcon from './icons/CoinIcon';

interface LeaderboardScreenProps {
  scores: ScoreEntry[];
  onBackToMenu: () => void;
}

const LeaderboardScreen: React.FC<LeaderboardScreenProps> = ({ scores, onBackToMenu }) => {
  const rankColors = [
    'text-yellow-400', // 1st
    'text-gray-300',   // 2nd
    'text-yellow-600',   // 3rd
  ];

  return (
    <div className="flex flex-col items-center p-4 min-h-screen">
      <h1 className="text-5xl font-bold text-cyan-400 my-8">Leaderboard</h1>
      
      <div className="w-full max-w-md bg-gray-800 rounded-xl p-4 shadow-lg">
        {scores.length > 0 ? (
          <ul className="space-y-3">
            {scores.map((entry, index) => (
              <li key={index} className="flex items-center justify-between bg-gray-700 p-3 rounded-lg">
                <div className="flex items-center">
                  <span className={`text-2xl font-bold w-10 ${rankColors[index] || 'text-gray-400'}`}>#{index + 1}</span>
                  <span className="text-xl font-medium">{entry.name}</span>
                </div>
                <div className="flex items-center space-x-2 text-xl font-bold text-yellow-400">
                  <CoinIcon className="w-6 h-6" />
                  <span>{entry.score}</span>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-center text-gray-400 py-8">No scores yet. Be the first!</p>
        )}
      </div>

      <button
        onClick={onBackToMenu}
        className="mt-8 w-full max-w-md bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-xl text-xl transition-transform transform hover:scale-105"
      >
        Main Menu
      </button>
    </div>
  );
};

export default LeaderboardScreen;
