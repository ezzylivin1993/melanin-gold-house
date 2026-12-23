import { useEffect, useState } from "react";

export function readJson(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch { return fallback; }
}

export function writeJson(key, value) {
  try { window.localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage unavailable */ }
}

export function usePersistentState(key, initial) {
  const [value, setValue] = useState(() => readJson(key, initial));
  useEffect(() => { writeJson(key, value); }, [key, value]);
  return [value, setValue];
}
