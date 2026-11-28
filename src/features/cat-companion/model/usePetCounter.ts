import { useCallback, useEffect, useState } from 'react';
import { readStorage, writeStorage } from '@/shared/lib/storage';

const PETS_KEY = 'freshos.cat.pets';

export function usePetCounter(): [pets: number, addPet: () => void] {
  const [pets, setPets] = useState(() => Number(readStorage(PETS_KEY) ?? 0));
  const addPet = useCallback(() => setPets((n) => n + 1), []);
  useEffect(() => writeStorage(PETS_KEY, String(pets)), [pets]);
  return [pets, addPet];
}
