import React, { memo } from 'react';
import { useGameStore } from '../store/gameStore';
import { CellPosition } from '../logic/sudoku';

interface CellProps {
  row: number;
  col: number;
  value: number;
  isInitial: boolean;
  isSelected: boolean;
  isConflict: boolean;
  isHighlighted: boolean;
}

const Cell = memo<CellProps>(
  ({ row, col, value, isInitial, isSelected, isConflict, isHighlighted }) => {
    const { selectCell, setCell } = useGameStore();

    const handleClick = () => {
      selectCell(row, col);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
      if (e.key >= '1' && e.key <= '9') {
        setCell(row, col, parseInt(e.key));
      } else if (e.key === 'Backspace' || e.key === 'Delete' || e.key === '0') {
        setCell(row, col, 0);
      }
    };

    const baseClasses =
      'w-full h-full flex items-center justify-center text-lg font-semibold transition-all duration-150 cursor-pointer select-none touch-manipulation';
    
    const borderClasses = getBorderClasses(row, col);
    
    const stateClasses = `
      ${isSelected ? 'bg-primary-500 text-white dark:bg-primary-600' : ''}
      ${isHighlighted && !isSelected ? 'bg-primary-100 dark:bg-primary-900/30' : ''}
      ${isConflict ? 'bg-red-200 dark:bg-red-900/40' : ''}
      ${!isInitial && !isSelected && !isConflict && !isHighlighted
        ? 'text-primary-600 dark:text-primary-400'
        : ''}
      ${isInitial ? 'font-bold text-gray-900 dark:text-gray-100' : ''}
      ${!isInitial && !isSelected && !isConflict && !isHighlighted
        ? 'bg-white dark:bg-gray-800'
        : ''}
    `;

    return (
      <div
        className={`${baseClasses} ${borderClasses} ${stateClasses}`}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        tabIndex={0}
        role="button"
        aria-label={`Cell ${row + 1}, ${col + 1}, ${value || 'empty'}`}
      >
        {value !== 0 ? value : ''}
      </div>
    );
  }
);

Cell.displayName = 'Cell';

function getBorderClasses(row: number, col: number): string {
  const classes: string[] = [];
  
  if (row % 3 === 0) classes.push('border-t-2 border-gray-900 dark:border-gray-100');
  else classes.push('border-t border-gray-300 dark:border-gray-700');
  
  if (col % 3 === 0) classes.push('border-l-2 border-gray-900 dark:border-gray-100');
  else classes.push('border-l border-gray-300 dark:border-gray-700');
  
  if (row === 8) classes.push('border-b-2 border-gray-900 dark:border-gray-100');
  if (col === 8) classes.push('border-r-2 border-gray-900 dark:border-gray-100');
  
  return classes.join(' ');
}

export default Cell;
