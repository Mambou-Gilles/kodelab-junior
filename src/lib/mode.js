import { useSyncExternalStore } from 'react';
import { readJSON, writeJSON } from './storage.js';

// "kids" (short, simple lessons) or "coder" (full detail). Remembered in this browser.
const KEY = 'jsq.mode';
let mode = readJSON(KEY, 'kids') === 'coder' ? 'coder' : 'kids';
const listeners = new Set();

export function setMode(next) {
  mode = next === 'coder' ? 'coder' : 'kids';
  writeJSON(KEY, mode);
  listeners.forEach((fn) => fn());
}

export function useMode() {
  return useSyncExternalStore(
    (fn) => { listeners.add(fn); return () => listeners.delete(fn); },
    () => mode
  );
}
