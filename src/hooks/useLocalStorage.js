import { useEffect, useState } from 'react';
import { readJSON, writeJSON } from '../utils/storage';

/**
 * useLocalStorage(key, initialValue)
 *
 * State that hydrates from localStorage on mount (lazy initializer) and
 * syncs back on every change via useEffect. Storage errors fall back to
 * initialValue instead of crashing (see utils/storage.js).
 */
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    const fallback = typeof initialValue === 'function' ? initialValue() : initialValue;
    return readJSON(key, fallback);
  });

  useEffect(() => {
    writeJSON(key, value);
  }, [key, value]);

  return [value, setValue];
}
