import { useSyncExternalStore } from 'react';
import { readJSON, writeJSON } from './storage.js';

// The course the learner last looked at on the home and exercises pages. Remembered in this browser.
const KEY = 'jsq.course';
const VALID = ['html', 'css', 'js', 'git', 'a11y', 'projects'];
let course = VALID.includes(readJSON(KEY, 'html')) ? readJSON(KEY, 'html') : 'html';
const listeners = new Set();

export function setCourse(next) {
  if (!VALID.includes(next)) return;
  course = next;
  writeJSON(KEY, course);
  listeners.forEach((fn) => fn());
}

export function useCourse() {
  return useSyncExternalStore(
    (fn) => { listeners.add(fn); return () => listeners.delete(fn); },
    () => course
  );
}
