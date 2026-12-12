import { useEffect, useRef, useState } from 'react';
import { runInSandbox } from '../lib/sandbox.js';

// Shared run logic for examples, exercises and the playground.
export function useRunner() {
  const hostRef = useRef(null);
  const stopRef = useRef(null);
  const [lines, setLines] = useState([]);
  const [results, setResults] = useState(null);
  const [status, setStatus] = useState('idle'); // idle | running | done

  useEffect(() => () => stopRef.current?.(), []);

  function run({ code, html = '', tests = '', visible = false }) {
    stopRef.current?.();
    setLines([]);
    setResults(null);
    setStatus('running');
    stopRef.current = runInSandbox({
      host: hostRef.current,
      code,
      html,
      tests,
      visible,
      onEvent: (d) => {
        if (d.type === 'log') setLines((l) => [...l, { level: d.level, text: d.text }]);
        else if (d.type === 'error') setLines((l) => [...l, { level: 'error', text: d.text, line: d.line }]);
        else if (d.type === 'tests') setResults(d.results);
        else if (d.type === 'done') setStatus('done');
      },
    });
  }

  function reset() {
    stopRef.current?.();
    stopRef.current = null;
    setLines([]);
    setResults(null);
    setStatus('idle');
  }

  return { hostRef, lines, results, status, run, reset };
}
