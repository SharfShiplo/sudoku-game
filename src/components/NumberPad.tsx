import React, { memo, useCallback } from 'react';
import { useGameStore } from '../store/gameStore';

const NumberPad = memo(() => {
  const selectedCell = useGameStore((state) => state.selectedCell);
  const setCell = useGameStore((state) => state.setCell);
  const clearCell = useGameStore((state) => state.clearCell);

  const handleNumberClick = useCallback(
    (num: number) => {
      if (selectedCell) {
        setCell(selectedCell.row, selectedCell.col, num);
      }
    },
    [selectedCell, setCell]
  );

  const handleClear = useCallback(() => {
    if (selectedCell) {
      clearCell(selectedCell.row, selectedCell.col);
    }
  }, [selectedCell, clearCell]);

  if (!selectedCell) {
    return (
      <div className="text-center text-gray-500 dark:text-gray-400 py-4 text-sm">
        Select a cell to enter a number
      </div>
    );
  }

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
          <button
            key={num}
            onClick={() => handleNumberClick(num)}
            className="aspect-square bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-lg shadow-md hover:shadow-lg active:scale-95 transition-all duration-150 text-xl font-semibold border-2 border-gray-200 dark:border-gray-700 hover:border-primary-500 dark:hover:border-primary-500 touch-manipulation"
          >
            {num}
          </button>
        ))}
        <button
          onClick={handleClear}
          className="aspect-square bg-red-500 hover:bg-red-600 text-white rounded-lg shadow-md hover:shadow-lg active:scale-95 transition-all duration-150 text-sm font-semibold col-span-3 touch-manipulation"
        >
          Clear
        </button>
      </div>
    </div>
  );
});

NumberPad.displayName = 'NumberPad';

export default NumberPad;
