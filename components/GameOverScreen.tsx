
import React, { useState, useEffect } from 'react';

interface GameOverScreenProps {
  score: number;
  onSaveScore: (name: string) => void;
  onPlayAgain: () => void;
}

const GameOverScreen: React.FC<GameOverScreenProps> = ({ score, onSaveScore, onPlayAgain }) => {
  const [name, setName] = useState('');
  const inputRef = React.useRef<HTMLInputElement>(null);
  
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onSaveScore(name.trim());
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen text-center">
      <h1 className="text-6xl font-bold text-red-500 mb-4">Game Over</h1>
      <p className="text-2xl text-gray-300 mb-6">Your final score is:</p>
      <p className="text-8xl font-bold text-yellow-400 mb-10">{score}</p>
      
      <form onSubmit={handleSubmit} className="w-full max-w-xs flex flex-col space-y-4 mb-6">
        <input
          ref={inputRef}
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
          maxLength={15}
          className="bg-gray-800 text-white text-center text-xl w-full px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-lg text-xl transition-transform transform hover:scale-105"
        >
          Save to Leaderboard
        </button>
      </form>

      <button
        onClick={onPlayAgain}
        className="w-full max-w-xs bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg text-xl transition-transform transform hover:scale-105"
      >
        Play Again
      </button>
    </div>
  );
};

export default GameOverScreen;
