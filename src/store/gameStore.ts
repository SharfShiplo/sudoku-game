import { create } from 'zustand';
import { Difficulty, Grid, CellPosition } from '../logic/sudoku';
import { SudokuGenerator, SudokuValidator } from '../logic/sudoku';
import { recordScore } from '../utils/leaderboard';

interface GameState {
  puzzle: Grid;
  solution: Grid;
  currentGrid: Grid;
  initialGrid: Grid;
  difficulty: Difficulty;
  selectedCell: CellPosition | null;
  conflicts: CellPosition[];
  mistakes: number;
  time: number;
  isPlaying: boolean;
  isComplete: boolean;
  darkMode: boolean;

  setCell: (row: number, col: number, value: number) => void;
  selectCell: (row: number, col: number) => void;
  clearCell: (row: number, col: number) => void;
  newGame: (difficulty: Difficulty) => void;
  restart: () => void;
  tick: () => void;
  toggleDarkMode: () => void;
  checkCompletion: () => void;
}

const createEmptyGrid = (): Grid =>
  Array(9)
    .fill(null)
    .map(() => Array(9).fill(0));

export const useGameStore = create<GameState>((set, get) => {
  const generator = new SudokuGenerator();

  return {
    puzzle: createEmptyGrid(),
    solution: createEmptyGrid(),
    currentGrid: createEmptyGrid(),
    initialGrid: createEmptyGrid(),
    difficulty: 'medium',
    selectedCell: null,
    conflicts: [],
    mistakes: 0,
    time: 0,
    isPlaying: false,
    isComplete: false,
    darkMode: false,

    setCell: (row: number, col: number, value: number) => {
      const state = get();
      if (state.initialGrid[row][col] !== 0) return;
      if (state.isComplete) return;

      const previousValue = state.currentGrid[row][col];
      const wasValid = previousValue === 0 || SudokuValidator.validateCell(state.currentGrid, row, col, previousValue);

      const newGrid = state.currentGrid.map((r) => [...r]);
      newGrid[row][col] = value;

      const isValid = value === 0 || SudokuValidator.validateCell(newGrid, row, col, value);
      const conflicts = SudokuValidator.findConflicts(newGrid);

      let newMistakes = state.mistakes;
      if (!isValid && wasValid && value !== 0) {
        newMistakes = state.mistakes + 1;
      }

      set({
        currentGrid: newGrid,
        conflicts,
        mistakes: newMistakes,
        isPlaying: true,
      });

      if (value !== 0 && SudokuValidator.isComplete(newGrid)) {
        get().checkCompletion();
      }
    },

    selectCell: (row: number, col: number) => {
      set({ selectedCell: { row, col } });
    },

    clearCell: (row: number, col: number) => {
      const state = get();
      if (state.initialGrid[row][col] !== 0) return;

      const newGrid = state.currentGrid.map((r) => [...r]);
      newGrid[row][col] = 0;

      const conflicts = SudokuValidator.findConflicts(newGrid);

      set({
        currentGrid: newGrid,
        conflicts,
      });
    },

    newGame: (difficulty: Difficulty) => {
      const { puzzle, solution } = generator.generate(difficulty);

      set({
        puzzle,
        solution,
        currentGrid: puzzle.map((row) => [...row]),
        initialGrid: puzzle.map((row) => [...row]),
        difficulty,
        selectedCell: null,
        conflicts: [],
        mistakes: 0,
        time: 0,
        isPlaying: false,
        isComplete: false,
      });
    },

    restart: () => {
      const state = get();
      set({
        currentGrid: state.initialGrid.map((row) => [...row]),
        selectedCell: null,
        conflicts: [],
        mistakes: 0,
        time: 0,
        isPlaying: false,
        isComplete: false,
      });
    },

    tick: () => {
      const state = get();
      if (state.isPlaying && !state.isComplete) {
        set({ time: state.time + 1 });
      }
    },

    toggleDarkMode: () => {
      const state = get();
      const newDarkMode = !state.darkMode;
      set({ darkMode: newDarkMode });
      document.documentElement.classList.toggle('dark', newDarkMode);
    },

    checkCompletion: () => {
      const state = get();
      if (SudokuValidator.isComplete(state.currentGrid)) {
        set({ isComplete: true, isPlaying: false });
        recordScore({
          time: state.time,
          difficulty: state.difficulty,
          mistakes: state.mistakes,
        });
      }
    },
  };
});
