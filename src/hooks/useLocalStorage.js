import { useState, useEffect, useCallback } from 'react';
import { getItem, setItem } from '../utils/storage';

export function useLocalStorage(key, defaultValue) {
  const [value, setValue] = useState(() => getItem(key, defaultValue));

  const updateValue = useCallback((newValue) => {
    setValue((prev) => {
      const resolvedValue = typeof newValue === 'function' ? newValue(prev) : newValue;
      setItem(key, resolvedValue);
      return resolvedValue;
    });
  }, [key]);

  useEffect(() => {
    const storedValue = getItem(key, defaultValue);
    if (storedValue !== value) {
      setValue(storedValue);
    }
  }, [key, defaultValue]);

  return [value, updateValue];
}
