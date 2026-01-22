export type Difficulty = 'easy' | 'medium' | 'hard';

export type Grid = number[][];
export type CellPosition = { row: number; col: number };

const GRID_SIZE = 9;
const BOX_SIZE = 3;

const DIFFICULTY_CELLS: Record<Difficulty, number> = {
  easy: 35,
  medium: 28,
  hard: 22,
};

export class SudokuGenerator {
  private grid: Grid;

  constructor() {
    this.grid = Array(GRID_SIZE)
      .fill(null)
      .map(() => Array(GRID_SIZE).fill(0));
  }

  generate(difficulty: Difficulty): { puzzle: Grid; solution: Grid } {
    this.fillGrid();
    const solution = this.grid.map((row) => [...row]);
    this.removeCells(difficulty);
    const puzzle = this.grid.map((row) => [...row]);
    return { puzzle, solution };
  }

  private fillGrid(): boolean {
    for (let row = 0; row < GRID_SIZE; row++) {
      for (let col = 0; col < GRID_SIZE; col++) {
        if (this.grid[row][col] === 0) {
          const numbers = this.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]);
          for (const num of numbers) {
            if (this.isValid(row, col, num)) {
              this.grid[row][col] = num;
              if (this.fillGrid()) {
                return true;
              }
              this.grid[row][col] = 0;
            }
          }
          return false;
        }
      }
    }
    return true;
  }

  private isValid(row: number, col: number, num: number): boolean {
    for (let i = 0; i < GRID_SIZE; i++) {
      if (this.grid[row][i] === num) return false;
      if (this.grid[i][col] === num) return false;
    }

    const boxRow = Math.floor(row / BOX_SIZE) * BOX_SIZE;
    const boxCol = Math.floor(col / BOX_SIZE) * BOX_SIZE;

    for (let i = 0; i < BOX_SIZE; i++) {
      for (let j = 0; j < BOX_SIZE; j++) {
        if (this.grid[boxRow + i][boxCol + j] === num) return false;
      }
    }

    return true;
  }

  private removeCells(difficulty: Difficulty): void {
    const cellsToRemove = DIFFICULTY_CELLS[difficulty];
    let removed = 0;

    while (removed < cellsToRemove) {
      const row = Math.floor(Math.random() * GRID_SIZE);
      const col = Math.floor(Math.random() * GRID_SIZE);

      if (this.grid[row][col] !== 0) {
        this.grid[row][col] = 0;
        removed++;
      }
    }
  }

  private shuffle<T>(array: T[]): T[] {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }
}

export class SudokuValidator {
  static validateCell(
    grid: Grid,
    row: number,
    col: number,
    value: number
  ): boolean {
    if (value === 0) return true;

    for (let i = 0; i < GRID_SIZE; i++) {
      if (i !== col && grid[row][i] === value) return false;
      if (i !== row && grid[i][col] === value) return false;
    }

    const boxRow = Math.floor(row / BOX_SIZE) * BOX_SIZE;
    const boxCol = Math.floor(col / BOX_SIZE) * BOX_SIZE;

    for (let i = 0; i < BOX_SIZE; i++) {
      for (let j = 0; j < BOX_SIZE; j++) {
        const r = boxRow + i;
        const c = boxCol + j;
        if (r !== row && c !== col && grid[r][c] === value) return false;
      }
    }

    return true;
  }

  static findConflicts(grid: Grid): CellPosition[] {
    const conflicts: CellPosition[] = [];

    for (let row = 0; row < GRID_SIZE; row++) {
      for (let col = 0; col < GRID_SIZE; col++) {
        const value = grid[row][col];
        if (value !== 0 && !this.validateCell(grid, row, col, value)) {
          conflicts.push({ row, col });
        }
      }
    }

    return conflicts;
  }

  static isComplete(grid: Grid): boolean {
    for (let row = 0; row < GRID_SIZE; row++) {
      for (let col = 0; col < GRID_SIZE; col++) {
        if (grid[row][col] === 0) return false;
        if (!this.validateCell(grid, row, col, grid[row][col])) return false;
      }
    }
    return true;
  }
}
