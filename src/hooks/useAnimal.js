import { useCallback, useEffect, useState } from 'react';
import { getAnimalById } from '../services/animalService';

export function useAnimal(id) {
  const [reloadCount, setReloadCount] = useState(0);
  const [result, setResult] = useState({ requestId: null, animal: null, error: null });
  const requestId = `${id}-${reloadCount}`;

  useEffect(() => {
    let isActive = true;

    getAnimalById(id)
      .then((animal) => {
        if (isActive) setResult({ requestId, animal, error: null });
      })
      .catch((err) => {
        if (isActive) setResult({ requestId, animal: null, error: err.message });
      });

    return () => {
      isActive = false;
    };
  }, [id, requestId]);

  const reload = useCallback(() => setReloadCount((count) => count + 1), []);
  const isLoading = result.requestId !== requestId;

  return {
    animal: isLoading ? null : result.animal,
    error: isLoading ? null : result.error,
    isLoading,
    reload,
  };
}
