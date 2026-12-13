import { useSyncExternalStore } from 'react';
import { readJSON, writeJSON } from './storage.js';
import { award, POINTS, dayKey } from './rewards.js';

// Focus timer (pomodoro): a focus block, then a short break; every 4th break is a long one.
// The end time is saved, so the timer keeps going across pages and even after a refresh.
const KEY = 'jsq.focus.v1';
export const LENGTHS = { focus: [15, 25, 45], short: [5], long: [15] };
export const MODES = { focus: 'Focus', short: 'Short break', long: 'Long break' };

const defaults = {
  mode: 'focus',          // focus | short | long
  status: 'idle',         // idle | running | paused | done
  endsAt: 0,              // time (ms) the running block ends
  left: 25 * 60,          // seconds left when idle or paused
  focusMinutes: 25,
  round: 0,               // focus blocks finished in this cycle (0-3)
  today: { day: '', count: 0 },
};
let state = { ...defaults, ...readJSON(KEY, {}) };
const listeners = new Set();
let ticker = null;
let now = Date.now();

const minutesOf = (mode, s = state) => (mode === 'focus' ? s.focusMinutes : mode === 'short' ? 5 : 15);

function save(next) {
  state = next;
  writeJSON(KEY, state);
  listeners.forEach((fn) => fn());
}

function chime() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    [660, 880, 990].forEach((f, i) => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.frequency.value = f;
      o.type = 'sine';
      g.gain.setValueAtTime(0.0001, ctx.currentTime + i * 0.25);
      g.gain.exponentialRampToValueAtTime(0.25, ctx.currentTime + i * 0.25 + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + i * 0.25 + 0.6);
      o.connect(g).connect(ctx.destination);
      o.start(ctx.currentTime + i * 0.25);
      o.stop(ctx.currentTime + i * 0.25 + 0.7);
    });
  } catch (e) { /* no sound: that's fine */ }
}

function finish() {
  const wasFocus = state.mode === 'focus';
  chime();
  if (wasFocus) {
    const day = dayKey();
    const count = state.today.day === day ? state.today.count + 1 : 1;
    const round = state.round + 1;
    const nextMode = round >= 4 ? 'long' : 'short';
    save({ ...state, status: 'done', mode: nextMode, round: round >= 4 ? 0 : round, left: minutesOf(nextMode) * 60, endsAt: 0, today: { day, count } });
    award('focus:' + Date.now(), POINTS.focus, 'Focus session done');
  } else {
    save({ ...state, status: 'done', mode: 'focus', left: state.focusMinutes * 60, endsAt: 0 });
  }
}

function tick() {
  now = Date.now();
  if (state.status === 'running' && now >= state.endsAt) finish();
  listeners.forEach((fn) => fn());
  if (state.status !== 'running') stopTicker();
}
function startTicker() { if (!ticker) ticker = setInterval(tick, 500); }
function stopTicker() { clearInterval(ticker); ticker = null; }
if (state.status === 'running') startTicker();

export function secondsLeft(s = state) {
  if (s.status === 'running') return Math.max(0, Math.ceil((s.endsAt - now) / 1000));
  return s.left;
}

export function start() {
  now = Date.now();
  save({ ...state, status: 'running', endsAt: now + secondsLeft() * 1000 });
  startTicker();
}

export function pause() {
  save({ ...state, status: 'paused', left: secondsLeft(), endsAt: 0 });
  stopTicker();
}

export function reset() {
  save({ ...state, status: 'idle', left: minutesOf(state.mode) * 60, endsAt: 0 });
  stopTicker();
}

export function chooseMode(mode) {
  save({ ...state, mode, status: 'idle', left: minutesOf(mode) * 60, endsAt: 0 });
  stopTicker();
}

export function setFocusMinutes(m) {
  const next = { ...state, focusMinutes: m };
  if (state.mode === 'focus' && state.status !== 'running') next.left = m * 60;
  if (state.mode === 'focus' && state.status !== 'running') next.status = 'idle';
  save(next);
}

// The learner has seen the "block finished" message: stop opening the panel on every page load.
export function markSeen() {
  if (state.status === 'done') save({ ...state, status: 'idle' });
}

export function skip() {
  stopTicker();
  if (state.mode === 'focus') save({ ...state, mode: 'short', status: 'idle', left: 5 * 60, endsAt: 0 });
  else save({ ...state, mode: 'focus', status: 'idle', left: state.focusMinutes * 60, endsAt: 0 });
}

export function todayCount(s = state) {
  return s.today.day === dayKey() ? s.today.count : 0;
}

export const fmt = (secs) => `${String(Math.floor(secs / 60)).padStart(2, '0')}:${String(secs % 60).padStart(2, '0')}`;

let snapshot = { state, now };
export function useFocus() {
  return useSyncExternalStore(
    (fn) => { listeners.add(fn); return () => listeners.delete(fn); },
    () => {
      if (snapshot.state !== state || snapshot.now !== now) snapshot = { state, now };
      return snapshot;
    }
  ).state;
}
