
import React, { useState, useEffect, useCallback } from 'react';
import { GameState, ScoreEntry, Difficulty } from './types';
import MainMenuScreen from './components/MainMenuScreen';
import GameScreen from './components/GameScreen';
import GameOverScreen from './components/GameOverScreen';
import LeaderboardScreen from './components/LeaderboardScreen';
import DifficultyScreen from './components/DifficultyScreen';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.MainMenu);
  const [difficulty, setDifficulty] = useState<Difficulty>(Difficulty.Easy);
  const [leaderboard, setLeaderboard] = useState<ScoreEntry[]>([]);
  const [lastScore, setLastScore] = useState<number>(0);

  const LEADERBOARD_KEY = 'mathSprintLeaderboard';

  useEffect(() => {
    try {
      const savedLeaderboard = localStorage.getItem(LEADERBOARD_KEY);
      if (savedLeaderboard) {
        setLeaderboard(JSON.parse(savedLeaderboard));
      }
    } catch (error) {
      console.error("Failed to load leaderboard from localStorage:", error);
    }
  }, []);

  const handleShowDifficultySelect = useCallback(() => {
    setGameState(GameState.DifficultySelection);
  }, []);

  const handleDifficultySelect = useCallback((selectedDifficulty: Difficulty) => {
    setDifficulty(selectedDifficulty);
    setGameState(GameState.Playing);
  }, []);

  const handleShowLeaderboard = useCallback(() => {
    setGameState(GameState.Leaderboard);
  }, []);
  
  const handleBackToMenu = useCallback(() => {
    setGameState(GameState.MainMenu);
  }, []);

  const handleGameOver = useCallback((score: number) => {
    setLastScore(score);
    setGameState(GameState.GameOver);
  }, []);

  const handleSaveScore = useCallback((name: string) => {
    const newEntry: ScoreEntry = { name, score: lastScore };
    const updatedLeaderboard = [...leaderboard, newEntry]
      .sort((a, b) => b.score - a.score)
      .slice(0, 10); // Keep top 10
    
    setLeaderboard(updatedLeaderboard);

    try {
      localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(updatedLeaderboard));
    } catch (error) {
      console.error("Failed to save leaderboard to localStorage:", error);
    }

    setGameState(GameState.Leaderboard);
  }, [lastScore, leaderboard]);

  const renderScreen = () => {
    switch (gameState) {
      case GameState.DifficultySelection:
        return <DifficultyScreen onSelectDifficulty={handleDifficultySelect} onBackToMenu={handleBackToMenu} />;
      case GameState.Playing:
        return <GameScreen onGameOver={handleGameOver} difficulty={difficulty} />;
      case GameState.GameOver:
        return <GameOverScreen score={lastScore} onSaveScore={handleSaveScore} onPlayAgain={handleShowDifficultySelect} />;
      case GameState.Leaderboard:
        return <LeaderboardScreen scores={leaderboard} onBackToMenu={handleBackToMenu} />;
      case GameState.MainMenu:
      default:
        return <MainMenuScreen onStartGame={handleShowDifficultySelect} onShowLeaderboard={handleShowLeaderboard} />;
    }
  };

  return (
    <div className="w-full min-h-screen bg-gray-900 flex flex-col items-center p-4">
      <div className="w-full max-w-md mx-auto">
        {renderScreen()}
      </div>
    </div>
  );
};

export default App;