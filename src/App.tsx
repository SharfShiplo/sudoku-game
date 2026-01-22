import React, { useEffect, useState } from 'react';
import { useGameStore } from './store/gameStore';
import { useTimer } from './hooks/useTimer';
import Grid from './components/Grid';
import NumberPad from './components/NumberPad';
import GameStats from './components/GameStats';
import GameControls from './components/GameControls';
import Scoreboard from './components/Scoreboard';
import CompletionModal from './components/CompletionModal';

function App() {
  const { newGame, darkMode, toggleDarkMode, isComplete } = useGameStore();
  const [showScoreboard, setShowScoreboard] = useState(false);
  const [showCompletion, setShowCompletion] = useState(false);

  useTimer();

  useEffect(() => {
    newGame('medium');
  }, [newGame]);

  useEffect(() => {
    if (isComplete) {
      setShowCompletion(true);
    }
  }, [isComplete]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 transition-colors duration-200">
      <div className="container mx-auto px-4 py-6 sm:py-8 max-w-2xl">
        <header className="flex justify-between items-center mb-6">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-gray-100">
            Sudoku
          </h1>
          <div className="flex gap-2">
            <button
              onClick={() => setShowScoreboard(true)}
              className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-semibold text-sm hover:bg-gray-300 dark:hover:bg-gray-600 transition-all duration-150 touch-manipulation"
            >
              Scores
            </button>
            <button
              onClick={toggleDarkMode}
              className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-semibold text-sm hover:bg-gray-300 dark:hover:bg-gray-600 transition-all duration-150 touch-manipulation"
              aria-label="Toggle dark mode"
            >
              {darkMode ? '☀️' : '🌙'}
            </button>
          </div>
        </header>

        <GameStats />

        <div className="mb-6">
          <Grid />
        </div>

        <div className="mb-6">
          <NumberPad />
        </div>

        <GameControls />

        <Scoreboard
          isOpen={showScoreboard}
          onClose={() => setShowScoreboard(false)}
        />

        <CompletionModal
          isOpen={showCompletion}
          onClose={() => setShowCompletion(false)}
        />
      </div>
    </div>
  );
}

export default App;
