import { useSyncExternalStore } from 'react';
import { readJSON, writeJSON } from './storage.js';

// Points and daily streak, kept in this browser only (no accounts).
//   points: total ever earned
//   days:   { "2026-12-12": 45, ... } points earned each day (local date)
//   given:  ids already rewarded, so nothing pays twice
//   goal:   daily points goal
//   best:   longest streak so far
const KEY = 'jsq.rewards.v1';
export const POINTS = { try: 5, exercise: 10, lesson: 25, focus: 15 };
export const GOALS = [20, 30, 50, 80];

let state = { points: 0, days: {}, given: {}, goal: 30, best: 0, ...readJSON(KEY, {}) };
const listeners = new Set();
let toastListener = null;

const pad = (n) => String(n).padStart(2, '0');
export const dayKey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const daysAgo = (n) => { const d = new Date(); d.setDate(d.getDate() - n); return dayKey(d); };

// Consecutive days with points, counting back from today.
// If nothing has been earned today yet, the streak from yesterday is still alive.
export function streakOf(days) {
  let start = days[dayKey()] > 0 ? 0 : 1;
  let n = 0;
  while (days[daysAgo(start + n)] > 0) n++;
  return n;
}

function save(next) {
  state = next;
  writeJSON(KEY, state);
  listeners.forEach((fn) => fn());
}

// Give points once for a thing (a task id, a lesson slug, a focus session).
export function award(id, amount, label) {
  if (!amount || (id && state.given[id])) return;
  const today = dayKey();
  const before = state.days[today] || 0;
  const days = { ...state.days, [today]: before + amount };
  const streak = streakOf(days);
  const next = {
    ...state,
    points: state.points + amount,
    days,
    given: id ? { ...state.given, [id]: true } : state.given,
    best: Math.max(state.best, streak),
  };
  save(next);
  const goalJustMet = before < state.goal && before + amount >= state.goal;
  const streakStarted = before === 0;
  if (toastListener) toastListener({ amount, label, goalJustMet, streakStarted, streak });
}

export function setGoal(goal) {
  save({ ...state, goal });
}

export function onReward(fn) {
  toastListener = fn;
  return () => { if (toastListener === fn) toastListener = null; };
}

export function useRewards() {
  return useSyncExternalStore(
    (fn) => { listeners.add(fn); return () => listeners.delete(fn); },
    () => state
  );
}

// The last 7 days, oldest first, for the little calendar.
export function lastWeek(days) {
  const names = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    return { key: dayKey(d), name: names[d.getDay()], points: days[dayKey(d)] || 0, today: i === 6 };
  });
}
