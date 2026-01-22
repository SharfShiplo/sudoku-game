import React, { memo, useMemo } from 'react';
import { useGameStore } from '../store/gameStore';
import Cell from './Cell';

const Grid = memo(() => {
  const currentGrid = useGameStore((state) => state.currentGrid);
  const initialGrid = useGameStore((state) => state.initialGrid);
  const selectedCell = useGameStore((state) => state.selectedCell);
  const conflicts = useGameStore((state) => state.conflicts);

  const highlightedCells = useMemo(() => {
    if (!selectedCell) return new Set<string>();
    
    const highlighted = new Set<string>();
    const { row, col } = selectedCell;
    const value = currentGrid[row][col];

    if (value === 0) return highlighted;

    for (let i = 0; i < 9; i++) {
      if (currentGrid[row][i] === value) highlighted.add(`${row}-${i}`);
      if (currentGrid[i][col] === value) highlighted.add(`${i}-${col}`);
    }

    const boxRow = Math.floor(row / 3) * 3;
    const boxCol = Math.floor(col / 3) * 3;
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        if (currentGrid[boxRow + i][boxCol + j] === value) {
          highlighted.add(`${boxRow + i}-${boxCol + j}`);
        }
      }
    }

    return highlighted;
  }, [selectedCell, currentGrid]);

  const conflictSet = useMemo(
    () => new Set(conflicts.map((c) => `${c.row}-${c.col}`)),
    [conflicts]
  );

  return (
    <div className="w-full max-w-md mx-auto aspect-square p-2 sm:p-4">
      <div className="grid grid-cols-9 h-full w-full bg-gray-900 dark:bg-gray-100 rounded-lg p-1 shadow-lg">
        {currentGrid.map((row, rowIdx) =>
          row.map((value, colIdx) => {
            const key = `${rowIdx}-${colIdx}`;
            const isInitial = initialGrid[rowIdx][colIdx] !== 0;
            const isSelected =
              selectedCell?.row === rowIdx && selectedCell?.col === colIdx;
            const isConflict = conflictSet.has(key);
            const isHighlighted = highlightedCells.has(key);

            return (
              <Cell
                key={key}
                row={rowIdx}
                col={colIdx}
                value={value}
                isInitial={isInitial}
                isSelected={isSelected}
                isConflict={isConflict}
                isHighlighted={isHighlighted}
              />
            );
          })
        )}
      </div>
    </div>
  );
});

Grid.displayName = 'Grid';

export default Grid;
