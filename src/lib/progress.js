import { useSyncExternalStore } from 'react';
import { readJSON, writeJSON } from './storage.js';
import { award, POINTS } from './rewards.js';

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
  if (done) award('lesson:' + slug, POINTS.lesson, 'Topic finished');
}

// Your turn task ids contain ":try", exercise ids ":ex". Points are only given the first time.
export function markExercise(id) {
  if (state.exercises[id]) return;
  save({ ...state, exercises: { ...state.exercises, [id]: true } });
  const isTry = id.includes(':try');
  award(id, isTry ? POINTS.try : POINTS.exercise, isTry ? 'Your turn solved' : 'Exercise solved');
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
