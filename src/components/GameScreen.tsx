import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Problem, Difficulty } from '../types';
import CoinIcon from './icons/CoinIcon';
import HeartIcon from './icons/HeartIcon';

interface GameScreenProps {
  onGameOver: (score: number) => void;
  difficulty: Difficulty;
}

const GameScreen: React.FC<GameScreenProps> = ({ onGameOver, difficulty }) => {
  const [problem, setProblem] = useState<Problem | null>(null);
  const [userAnswer, setUserAnswer] = useState('');
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [timeLeft, setTimeLeft] = useState(15);
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);

  // FIX: Replaced `NodeJS.Timeout` with `ReturnType<typeof setInterval>` for browser compatibility.
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const generateProblem = useCallback(() => {
    let maxNumber;
    switch(difficulty) {
      case Difficulty.Medium:
        maxNumber = 500;
        break;
      case Difficulty.Hard:
        maxNumber = 1000;
        break;
      case Difficulty.Easy:
      default:
        maxNumber = 100;
        break;
    }

    const operator = Math.random() < 0.5 ? '+' : '-';
    let num1 = Math.floor(Math.random() * maxNumber) + 1;
    let num2 = Math.floor(Math.random() * maxNumber) + 1;

    if (operator === '-' && num1 < num2) {
      [num1, num2] = [num2, num1]; // Ensure result is not negative
    }

    const answer = operator === '+' ? num1 + num2 : num1 - num2;
    setProblem({ num1, num2, operator, answer });
  }, [difficulty]);
  
  const resetTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    setTimeLeft(15);
    timerRef.current = setInterval(() => {
        setTimeLeft(prev => prev - 1);
    }, 1000);
  }, []);
  
  const handleGameOver = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    onGameOver(score);
  }, [onGameOver, score]);

  const nextTurn = useCallback((isCorrect: boolean) => {
    setFeedback(isCorrect ? 'correct' : 'incorrect');
    setTimeout(() => {
        setFeedback(null);
        generateProblem();
        setUserAnswer('');
        resetTimer();
        inputRef.current?.focus();
    }, 500);
  }, [generateProblem, resetTimer]);
  
  const handleIncorrectAnswer = useCallback(() => {
    setLives(prevLives => {
        const newLives = prevLives - 1;
        if (newLives <= 0) {
            handleGameOver();
        } else {
            nextTurn(false);
        }
        return newLives;
    });
  }, [handleGameOver, nextTurn]);

  useEffect(() => {
      generateProblem();
      resetTimer();
      inputRef.current?.focus();
      // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (timeLeft <= 0) {
      handleIncorrectAnswer();
    }
  }, [timeLeft, handleIncorrectAnswer]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userAnswer || !problem) return;

    const pointsPerCorrect = {
        [Difficulty.Easy]: 10,
        [Difficulty.Medium]: 25,
        [Difficulty.Hard]: 50,
    };

    if (parseInt(userAnswer, 10) === problem.answer) {
      setScore(s => s + pointsPerCorrect[difficulty]);
      nextTurn(true);
    } else {
      handleIncorrectAnswer();
    }
  };

  const getTimerColor = () => {
    if (timeLeft > 10) return 'bg-green-500';
    if (timeLeft > 5) return 'bg-yellow-500';
    return 'bg-red-500';
  }

  const getFeedbackBg = () => {
      if(feedback === 'correct') return 'border-green-500';
      if(feedback === 'incorrect') return 'border-red-500';
      return 'border-gray-600';
  }

  return (
    <div className="flex flex-col h-screen p-4">
      <header className="flex justify-between items-center mb-6">
        <div className="flex items-center space-x-2 bg-gray-800 px-4 py-2 rounded-full">
          <CoinIcon className="w-6 h-6 text-yellow-400" />
          <span className="text-2xl font-bold">{score}</span>
        </div>
        <div className="flex items-center space-x-2">
            {Array.from({ length: 3 }).map((_, i) => (
                <HeartIcon key={i} className={`w-8 h-8 ${i < lives ? 'text-red-500' : 'text-gray-600'}`} />
            ))}
        </div>
      </header>

      <div className="flex-grow flex flex-col items-center justify-center">
        {problem && (
          <div className="text-center">
            <div className={`transition-colors duration-300 mb-8 p-4 rounded-lg`}>
              <p className="text-7xl font-bold tracking-widest text-cyan-300">
                {problem.num1} {problem.operator} {problem.num2}
              </p>
            </div>
            
            <form onSubmit={handleSubmit}>
              <input
                ref={inputRef}
                type="number"
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                className={`bg-gray-800 text-white text-center text-5xl font-bold w-48 h-24 rounded-lg focus:outline-none focus:ring-4 focus:ring-blue-500 border-4 transition-colors duration-300 ${getFeedbackBg()}`}
                autoFocus
              />
            </form>
          </div>
        )}
      </div>

      <footer className="w-full">
          <div className="text-center text-xl mb-2 font-mono">{timeLeft}s</div>
          <div className="w-full bg-gray-700 rounded-full h-4">
              <div className={`h-4 rounded-full transition-all duration-300 ease-linear ${getTimerColor()}`} style={{ width: `${(timeLeft / 15) * 100}%` }}></div>
          </div>
      </footer>
    </div>
  );
};

export default GameScreen;
