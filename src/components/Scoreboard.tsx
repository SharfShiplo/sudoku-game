import React, { memo, useState, useEffect } from 'react';
import { getLocalScores, clearScores, Score } from '../utils/leaderboard';
import { formatTime } from '../utils/time';

interface ScoreboardProps {
  isOpen: boolean;
  onClose: () => void;
}

const Scoreboard = memo<ScoreboardProps>(({ isOpen, onClose }) => {
  const [scores, setScores] = useState<Score[]>(getLocalScores());

  useEffect(() => {
    if (isOpen) {
      setScores(getLocalScores());
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const groupedScores = scores.reduce(
    (acc, score) => {
      if (!acc[score.difficulty]) {
        acc[score.difficulty] = [];
      }
      acc[score.difficulty].push(score);
      return acc;
    },
    {} as Record<string, Score[]>
  );

  return (
    <div className="fixed inset-0 bg-black/50 dark:bg-black/70 z-50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-hidden flex flex-col">
        <div className="flex justify-between items-center p-4 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">
            Best Times
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 text-2xl leading-none"
          >
            ×
          </button>
        </div>
        <div className="overflow-y-auto flex-1 p-4">
          {Object.keys(groupedScores).length === 0 ? (
            <div className="text-center text-gray-500 dark:text-gray-400 py-8">
              No scores yet. Complete a puzzle to see your best times!
            </div>
          ) : (
            <div className="space-y-6">
              {(['easy', 'medium', 'hard'] as const).map((difficulty) => {
                const diffScores = groupedScores[difficulty] || [];
                if (diffScores.length === 0) return null;

                return (
                  <div key={difficulty}>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2 capitalize">
                      {difficulty}
                    </h3>
                    <div className="space-y-2">
                      {diffScores.slice(0, 5).map((score) => (
                        <div
                          key={score.id}
                          className="flex justify-between items-center p-2 bg-gray-50 dark:bg-gray-700/50 rounded-lg"
                        >
                          <div className="flex items-center gap-3">
                            <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                              {formatTime(score.time)}
                            </span>
                            {score.mistakes > 0 && (
                              <span className="text-xs text-red-600 dark:text-red-400">
                                {score.mistakes} mistake{score.mistakes !== 1 ? 's' : ''}
                              </span>
                            )}
                          </div>
                          <span className="text-xs text-gray-500 dark:text-gray-400">
                            {new Date(score.date).toLocaleDateString()}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
        {scores.length > 0 && (
          <div className="p-4 border-t border-gray-200 dark:border-gray-700">
            <button
              onClick={() => {
                clearScores();
                setScores([]);
              }}
              className="w-full py-2 px-4 bg-red-500 hover:bg-red-600 text-white rounded-lg font-semibold text-sm transition-all duration-150"
            >
              Clear All Scores
            </button>
          </div>
        )}
      </div>
    </div>
  );
});

Scoreboard.displayName = 'Scoreboard';

export default Scoreboard;
