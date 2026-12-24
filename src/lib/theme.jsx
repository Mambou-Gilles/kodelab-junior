import { useSyncExternalStore } from 'react';
import { readJSON, writeJSON } from './storage.js';

// Day or night look. Saved in this browser ('jsq.theme'); until the learner picks one, it follows the computer's setting.
// index.html sets data-theme before the page draws, so there's no flash.
const KEY = 'jsq.theme';
const system = () => (window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
let theme = readJSON(KEY, null) || system();
const listeners = new Set();
document.documentElement.dataset.theme = theme;

export function setTheme(next) {
  theme = next === 'dark' ? 'dark' : 'light';
  writeJSON(KEY, theme);
  document.documentElement.dataset.theme = theme;
  listeners.forEach((fn) => fn());
}

export function useTheme() {
  return useSyncExternalStore((fn) => { listeners.add(fn); return () => listeners.delete(fn); }, () => theme);
}

export function ThemeToggle({ className = '' }) {
  const t = useTheme();
  const next = t === 'dark' ? 'light' : 'dark';
  return (
    <button className={'theme-btn ' + className} onClick={() => setTheme(next)} aria-label={`Switch to ${next === 'dark' ? 'night' : 'day'} mode`} title={next === 'dark' ? 'Night mode' : 'Day mode'}>
      <span aria-hidden="true">{t === 'dark' ? '☀️' : '🌙'}</span>
    </button>
  );
}
