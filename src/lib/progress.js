import { useSyncExternalStore } from 'react';
import { readJSON, writeJSON } from './storage.js';

// Progress lives in this browser only: finished lessons and passed exercises.
const KEY = 'jsq.progress.v1';
let state = { lessons: {}, exercises: {}, attempts: {}, ...readJSON(KEY, {}) };
const listeners = new Set();

function save(next) {
  state = next;
  writeJSON(KEY, state);
  listeners.forEach((fn) => fn());
}

export function markLesson(slug, done = true) {
  save({ ...state, lessons: { ...state.lessons, [slug]: done } });
}

export function markExercise(id) {
  if (state.exercises[id]) return;
  save({ ...state, exercises: { ...state.exercises, [id]: true } });
}

// Failed checks per task, used to offer the solution after 3 tries.
export function addAttempt(id) {
  save({ ...state, attempts: { ...state.attempts, [id]: (state.attempts[id] || 0) + 1 } });
}

export function resetProgress() {
  save({ lessons: {}, exercises: {}, attempts: {} });
}

export function useProgress() {
  return useSyncExternalStore(
    (fn) => { listeners.add(fn); return () => listeners.delete(fn); },
    () => state
  );
}
