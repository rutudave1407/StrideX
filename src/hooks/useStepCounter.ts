import { useEffect } from 'react';
import { Pedometer } from 'expo-sensors';
import { useFitnessStore } from '../store/useFitnessStore';

export const useStepCounter = () => {
  const setSteps = useFitnessStore((state) => state.setSteps);

  useEffect(() => {
    let subscription: any;

    async function start() {
      const available = await Pedometer.isAvailableAsync();

      console.log('Pedometer available:', available);

      if (!available) {
        return;
      }

      const permission =
        await Pedometer.requestPermissionsAsync();

      console.log(permission);

      if (permission.status !== 'granted') {
        return;
      }

      subscription = Pedometer.watchStepCount(result => {
        console.log('Steps:', result.steps);

        setSteps(result.steps);
      });
    }

    start();

    return () => {
      subscription?.remove();
    };
  }, []);
};