import { useCallback, useEffect, useState } from 'react';
import { getAnimals } from '../services/animalService';

export function useAnimals() {
  const [reloadCount, setReloadCount] = useState(0);
  const [result, setResult] = useState({ requestId: null, animals: [], error: null });

  useEffect(() => {
    let isActive = true;

    getAnimals()
      .then((animals) => {
        if (isActive) setResult({ requestId: reloadCount, animals, error: null });
      })
      .catch((err) => {
        if (isActive) setResult({ requestId: reloadCount, animals: [], error: err.message });
      });

    return () => {
      isActive = false;
    };
  }, [reloadCount]);

  const reload = useCallback(() => setReloadCount((count) => count + 1), []);
  const isLoading = result.requestId !== reloadCount;

  return {
    animals: isLoading ? [] : result.animals,
    error: isLoading ? null : result.error,
    isLoading,
    reload,
  };
}
