import { useEffect, useRef, useState } from 'react';
import { runInSandbox } from '../lib/sandbox.js';

// Shared run logic for examples, exercises and the playground.
export function useRunner() {
  const hostRef = useRef(null);
  const stopRef = useRef(null);
  const [lines, setLines] = useState([]);
  const [results, setResults] = useState(null);
  const [status, setStatus] = useState('idle'); // idle | running | done
  const [pageTitle, setPageTitle] = useState('');

  useEffect(() => () => stopRef.current?.(), []);

  function run({ code = '', html = '', css = '', tests = '', visible = false, mode = 'js', maxHeight }) {
    stopRef.current?.();
    setLines([]);
    setResults(null);
    setPageTitle('');
    setStatus('running');
    stopRef.current = runInSandbox({
      host: hostRef.current,
      code,
      html,
      css,
      tests,
      visible,
      mode,
      maxHeight,
      onEvent: (d) => {
        if (d.type === 'log') setLines((l) => [...l, { level: d.level, text: d.text }]);
        else if (d.type === 'error') setLines((l) => [...l, { level: 'error', text: d.text, line: d.line }]);
        else if (d.type === 'tests') setResults(d.results);
        else if (d.type === 'done') setStatus('done');
        else if (d.type === 'title') setPageTitle(d.title);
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

  return { hostRef, lines, results, status, pageTitle, run, reset };
}
