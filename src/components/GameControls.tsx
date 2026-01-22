import React, { memo } from 'react';
import { useGameStore } from '../store/gameStore';
import { Difficulty } from '../logic/sudoku';

const GameControls = memo(() => {
  const newGame = useGameStore((state) => state.newGame);
  const restart = useGameStore((state) => state.restart);
  const difficulty = useGameStore((state) => state.difficulty);

  const difficulties: Difficulty[] = ['easy', 'medium', 'hard'];

  return (
    <div className="w-full max-w-md mx-auto space-y-3">
      <div className="flex gap-2">
        {difficulties.map((diff) => (
          <button
            key={diff}
            onClick={() => newGame(diff)}
            className={`flex-1 py-2 px-4 rounded-lg font-semibold text-sm transition-all duration-150 touch-manipulation ${
              difficulty === diff
                ? 'bg-primary-600 text-white shadow-md'
                : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
            }`}
          >
            {diff.charAt(0).toUpperCase() + diff.slice(1)}
          </button>
        ))}
      </div>
      <div className="flex gap-2">
        <button
          onClick={() => newGame(difficulty)}
          className="flex-1 py-2 px-4 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-semibold text-sm shadow-md hover:shadow-lg active:scale-95 transition-all duration-150 touch-manipulation"
        >
          New Game
        </button>
        <button
          onClick={restart}
          className="flex-1 py-2 px-4 bg-gray-500 hover:bg-gray-600 text-white rounded-lg font-semibold text-sm shadow-md hover:shadow-lg active:scale-95 transition-all duration-150 touch-manipulation"
        >
          Restart
        </button>
      </div>
    </div>
  );
});

GameControls.displayName = 'GameControls';

export default GameControls;
