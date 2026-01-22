import React, { memo } from 'react';
import { useGameStore } from '../store/gameStore';
import { formatTime } from '../utils/time';

const GameStats = memo(() => {
  const time = useGameStore((state) => state.time);
  const mistakes = useGameStore((state) => state.mistakes);
  const difficulty = useGameStore((state) => state.difficulty);

  return (
    <div className="flex justify-around items-center w-full max-w-md mx-auto mb-4">
      <div className="flex flex-col items-center">
        <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Time</div>
        <div className="text-lg font-bold text-gray-900 dark:text-gray-100">
          {formatTime(time)}
        </div>
      </div>
      <div className="flex flex-col items-center">
        <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Mistakes</div>
        <div className="text-lg font-bold text-red-600 dark:text-red-400">
          {mistakes}
        </div>
      </div>
      <div className="flex flex-col items-center">
        <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Difficulty</div>
        <div className="text-lg font-bold text-primary-600 dark:text-primary-400 capitalize">
          {difficulty}
        </div>
      </div>
    </div>
  );
});

GameStats.displayName = 'GameStats';

export default GameStats;
