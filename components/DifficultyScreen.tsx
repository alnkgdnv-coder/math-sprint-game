
import React from 'react';
import { Difficulty } from '../types';

interface DifficultyScreenProps {
  onSelectDifficulty: (difficulty: Difficulty) => void;
  onBackToMenu: () => void;
}

const DifficultyScreen: React.FC<DifficultyScreenProps> = ({ onSelectDifficulty, onBackToMenu }) => {
  return (
    <div className="flex flex-col items-center justify-center h-screen text-center">
      <h1 className="text-5xl font-bold text-cyan-400 mb-12">Select Difficulty</h1>
      <div className="flex flex-col space-y-4 w-full max-w-xs">
        <button
          onClick={() => onSelectDifficulty(Difficulty.Easy)}
          className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-4 rounded-xl text-2xl transition-transform transform hover:scale-105"
        >
          Easy
          <p className="text-sm font-normal">(+10 Coins)</p>
        </button>
        <button
          onClick={() => onSelectDifficulty(Difficulty.Medium)}
          className="w-full bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-4 px-4 rounded-xl text-2xl transition-transform transform hover:scale-105"
        >
          Medium
          <p className="text-sm font-normal">(+25 Coins)</p>
        </button>
        <button
          onClick={() => onSelectDifficulty(Difficulty.Hard)}
          className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-4 rounded-xl text-2xl transition-transform transform hover:scale-105"
        >
          Hard
          <p className="text-sm font-normal">(+50 Coins)</p>
        </button>
      </div>
      <button
        onClick={onBackToMenu}
        className="mt-8 w-full max-w-xs bg-gray-700 hover:bg-gray-800 text-white font-bold py-3 px-4 rounded-xl text-lg transition-transform transform hover:scale-105"
      >
        Back to Menu
      </button>
    </div>
  );
};

export default DifficultyScreen;