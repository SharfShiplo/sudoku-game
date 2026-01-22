import { useEffect } from 'react';
import { useGameStore } from '../store/gameStore';

export const useTimer = () => {
  const tick = useGameStore((state) => state.tick);
  const isPlaying = useGameStore((state) => state.isPlaying);
  const isComplete = useGameStore((state) => state.isComplete);

  useEffect(() => {
    if (!isPlaying || isComplete) return;

    const interval = setInterval(() => {
      tick();
    }, 1000);

    return () => clearInterval(interval);
  }, [isPlaying, isComplete, tick]);
};
