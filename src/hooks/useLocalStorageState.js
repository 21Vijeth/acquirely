import { useState, useEffect } from 'react';

function useLocalStorageState(key, defaultValue) {
  // 1. Initialize state by reading from localStorage
  const [state, setState] = useState(() => {
    let value;
    try {
      // Try to get the value from localStorage using the provided key
      value = JSON.parse(window.localStorage.getItem(key) || JSON.stringify(defaultValue));
    } catch (e) {
      // If there's an error (e.g., corrupted data), use the default value
      console.warn(`Error reading localStorage key “${key}”:`, e);
      value = defaultValue;
    }
    // If we found a value, use it. Otherwise, use the default.
    return value;
  });

  // 2. Use useEffect to update localStorage whenever the state changes
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(state));
    } catch (e) {
        console.warn(`Error setting localStorage key “${key}”:`, e);
    }
  }, [key, state]); // This effect runs only when 'key' or 'state' changes

  return [state, setState];
}

export default useLocalStorageState;