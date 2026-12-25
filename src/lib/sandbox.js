import { addLoopGuards } from './loopGuard.js';
import { readJSON, writeJSON } from './storage.js';

const STORE_KEY = 'jsq.sandboxStorage';

// Runs learner code inside a fresh, locked-down iframe (sandbox.html).
// Returns a stop() function. Each run gets a brand-new iframe, so old timers die with it.
export function runInSandbox({ host, code, html = '', css = '', tests = '', visible = false, mode = 'js', maxHeight = 640, onEvent }) {
  const frame = document.createElement('iframe');
  frame.setAttribute('sandbox', 'allow-scripts');
  frame.setAttribute('title', visible ? 'Page preview' : 'Code runner');
  frame.className = visible ? 'preview-frame' : 'hidden-frame';
  frame.src = (import.meta.env.BASE_URL || './') + 'sandbox.html';

  let finished = false;
  let watchdog = null;

  function onMessage(e) {
    if (e.source !== frame.contentWindow || !e.data || !e.data.__jsq) return;
    const d = e.data;
    if (d.type === 'ready') {
      frame.contentWindow.postMessage(
        { type: 'run', mode, code: mode === 'html' ? '' : mode === 'git' ? code : addLoopGuards(code), source: mode === 'html' ? html : code, html, css, tests, storage: readJSON(STORE_KEY, {}) },
        '*'
      );
      watchdog = setTimeout(() => {
        if (!finished) {
          onEvent({ type: 'error', text: 'Infinite loop detected: your code took too long to finish, so it was stopped. Look for a loop that never ends.' });
          stop();
        }
      }, 3000);
      return;
    }
    if (d.type === 'done') { finished = true; clearTimeout(watchdog); }
    if (d.type === 'storage') { writeJSON(STORE_KEY, d.data); return; }
    if (d.type === 'title') { onEvent(d); return; }
    if (d.type === 'height') {
      if (visible) frame.style.height = Math.min(Math.max(d.h + 6, 90), maxHeight) + 'px';
      return;
    }
    if (d.type === 'escape') { window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' })); return; }
    onEvent(d);
  }

  function stop() {
    clearTimeout(watchdog);
    window.removeEventListener('message', onMessage);
    frame.remove();
  }

  window.addEventListener('message', onMessage);
  host.replaceChildren(frame);
  return stop;
}

export function clearSandboxStorage() {
  writeJSON(STORE_KEY, {});
}
