import { useSyncExternalStore } from 'react';
import { readJSON, writeJSON } from './storage.js';
import { award, POINTS } from './rewards.js';

// Progress lives in this browser only: finished lessons and passed exercises.
const KEY = 'jsq.progress.v1';
let state = { lessons: {}, exercises: {}, attempts: {}, read: {}, challenges: {}, ...readJSON(KEY, {}) };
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
  const isQuiz = /:p\d+q\d+$/.test(id);
  award(id, isTry || isQuiz ? POINTS.try : POINTS.exercise, isQuiz ? 'Practice question right' : isTry ? 'Your turn solved' : 'Test passed');
}

// Failed checks per task, used to offer the solution after 3 tries.
export function addAttempt(id) {
  save({ ...state, attempts: { ...state.attempts, [id]: (state.attempts[id] || 0) + 1 } });
}

// A lesson part with nothing to practise counts as done once the learner moves on from it.
export function markRead(id) {
  if (state.read?.[id]) return;
  save({ ...state, read: { ...(state.read || {}), [id]: true } });
}

// Timed challenge: the best time in seconds when passed, or timedOut when the time ran out first.
export function saveChallenge(id, result) {
  const old = state.challenges?.[id] || {};
  const best = result.seconds != null ? Math.min(result.seconds, old.best ?? Infinity) : old.best;
  save({ ...state, challenges: { ...(state.challenges || {}), [id]: { ...old, ...(best != null ? { best } : {}), ...(result.timedOut ? { timedOut: true } : {}) } } });
}

// Where a learner is in a topic. Parts unlock one by one; the tests unlock when every part is done.
export function partDone(p, part) {
  return part.items.length ? part.items.every((it) => p.exercises[it.id]) : Boolean(p.read?.[part.id]);
}
export function topicState(p, lesson) {
  const legacy = Boolean(p.lessons[lesson.slug]); // finished before lessons were split: everything stays open
  const parts = lesson.parts || [];
  const done = parts.map((part) => legacy || partDone(p, part));
  const open = parts.map((_, i) => i === 0 || done[i - 1] || legacy);
  const partsDone = done.filter(Boolean).length;
  const ex = lesson.exercises || [];
  const exDone = ex.filter((e) => p.exercises[e.id]).length;
  return {
    done, open, partsDone, allParts: partsDone === parts.length,
    current: Math.max(0, done.findIndex((d) => !d) === -1 ? parts.length - 1 : done.findIndex((d) => !d)),
    exDone, exTotal: ex.length, finished: Boolean(p.lessons[lesson.slug]), started: partsDone > 0 || exDone > 0 || legacy,
  };
}

export function resetProgress() {
  save({ lessons: {}, exercises: {}, attempts: {}, read: {}, challenges: {} });
}

export function useProgress() {
  return useSyncExternalStore(
    (fn) => { listeners.add(fn); return () => listeners.delete(fn); },
    () => state
  );
}
