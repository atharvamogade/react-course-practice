import { useState, useEffect } from "react";

export function useLocalStorage(initialState, key) {
  // const [watched, setWatched] = useState([]);
  const [value, setValue] = useState(() => {
    const storedValue = localStorage.getItem(key);
    return initialState ? JSON.parse(storedValue) : initialState;
  });

  useEffect(
    function () {
      localStorage.setItem(key, JSON.stringify(value));
    },
    [value, key]
  );

  return [value, setValue];
}
