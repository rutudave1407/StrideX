import { create } from 'zustand';

interface FitnessState {
  steps: number;
  goal: number;
  calories: number;
  distance: number;
  activeMinutes: number;
  streak: number;

  setSteps: (steps: number) => void;
}

export const useFitnessStore =
  create<FitnessState>((set) => ({
    steps: 0,
    goal: 10000,
    calories: 0,
    distance: 0,
    activeMinutes: 0,
    streak: 6,

    setSteps: (steps) =>
      set({
        steps,

        calories: Math.floor(steps * 0.04),

        distance: Number(
          (steps * 0.0008).toFixed(2)
        ),

        activeMinutes: Math.floor(steps / 100),
      }),
  }));