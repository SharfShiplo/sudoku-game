import React, { memo } from 'react';
import { useGameStore } from '../store/gameStore';
import { formatTime } from '../utils/time';

interface CompletionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CompletionModal = memo<CompletionModalProps>(({ isOpen, onClose }) => {
  const time = useGameStore((state) => state.time);
  const mistakes = useGameStore((state) => state.mistakes);
  const difficulty = useGameStore((state) => state.difficulty);
  const newGame = useGameStore((state) => state.newGame);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 dark:bg-black/70 z-50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl max-w-sm w-full p-6 text-center">
        <div className="text-6xl mb-4">🎉</div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
          Congratulations!
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          You completed the puzzle!
        </p>
        <div className="space-y-2 mb-6">
          <div className="flex justify-between items-center">
            <span className="text-gray-600 dark:text-gray-400">Time:</span>
            <span className="font-semibold text-gray-900 dark:text-gray-100">
              {formatTime(time)}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-600 dark:text-gray-400">Mistakes:</span>
            <span className="font-semibold text-gray-900 dark:text-gray-100">
              {mistakes}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-600 dark:text-gray-400">Difficulty:</span>
            <span className="font-semibold text-gray-900 dark:text-gray-100 capitalize">
              {difficulty}
            </span>
          </div>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => {
              newGame(difficulty);
              onClose();
            }}
            className="flex-1 py-2 px-4 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-semibold transition-all duration-150"
          >
            Play Again
          </button>
          <button
            onClick={onClose}
            className="flex-1 py-2 px-4 bg-gray-500 hover:bg-gray-600 text-white rounded-lg font-semibold transition-all duration-150"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
});

CompletionModal.displayName = 'CompletionModal';

export default CompletionModal;
