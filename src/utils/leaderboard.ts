export interface Score {
  id: string;
  time: number;
  difficulty: string;
  date: string;
  mistakes: number;
}

const STORAGE_KEY = 'sudoku_scores';

export const recordScore = (score: Omit<Score, 'id' | 'date'>): void => {
  const scores = getLocalScores();
  const newScore: Score = {
    ...score,
    id: Date.now().toString(),
    date: new Date().toISOString(),
  };

  scores.push(newScore);
  scores.sort((a, b) => {
    if (a.difficulty !== b.difficulty) {
      const diffOrder = { easy: 1, medium: 2, hard: 3 };
      return diffOrder[a.difficulty as keyof typeof diffOrder] - diffOrder[b.difficulty as keyof typeof diffOrder];
    }
    return a.time - b.time;
  });

  localStorage.setItem(STORAGE_KEY, JSON.stringify(scores.slice(0, 50)));
};

export const getLocalScores = (): Score[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

export const getBestTime = (difficulty: string): number | null => {
  const scores = getLocalScores();
  const best = scores.find((s) => s.difficulty === difficulty);
  return best ? best.time : null;
};

export const clearScores = (): void => {
  localStorage.removeItem(STORAGE_KEY);
};
