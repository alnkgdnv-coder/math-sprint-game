
export enum GameState {
  MainMenu,
  DifficultySelection,
  Playing,
  GameOver,
  Leaderboard,
}

export enum Difficulty {
  Easy = 'Easy',
  Medium = 'Medium',
  Hard = 'Hard',
}

export interface Problem {
  num1: number;
  num2: number;
  operator: '+' | '-';
  answer: number;
}

export interface ScoreEntry {
  name: string;
  score: number;
}