import { useEffect, useState } from 'react';

// The console panel under each editor. It can be hidden, so long outputs don't stretch the page;
// it opens again by itself on the next run.
const HINTS = [
  [/is not defined/, 'JavaScript can\'t find that name. Check the spelling and capital letters, and make sure it was created before you use it.'],
  [/is not a function/, 'You tried to call something with () that isn\'t a function. Check the name, or whether it holds a function at all.'],
  [/unexpected token|unexpected end of input|missing \) after|unexpected identifier|unexpected number|unexpected string/i, 'Something is missing or extra: often a bracket ( ) { } [ ], a quote, or a comma. Curly quotes “ ” also cause this: use straight quotes " ".'],
  [/Assignment to constant variable/, 'A const can\'t be changed after it is created. Use let if the value needs to change.'],
  [/Cannot read properties of (undefined|null)/, 'You used a dot on something that is empty (undefined or null). Check what that value really is with console.log.'],
  [/has already been declared/, 'You created the same name twice with let or const. Give one of them a different name, or drop the second let/const.'],
];

function hintFor(text) {
  const hit = HINTS.find(([re]) => re.test(text));
  return hit ? hit[1] : null;
}

export default function Output({ lines, status, emptyText, doneText, terminal = false }) {
  const [hidden, setHidden] = useState(false);
  useEffect(() => { if (status === 'running') setHidden(false); }, [status]);
  const name = terminal ? 'Terminal' : 'Console';
  if (hidden) {
    return (
      <div className={'output hidden-output' + (terminal ? ' terminal' : '')}>
        <div className="output-head">
          <span>{name} hidden{lines.length ? ` · ${lines.length} line${lines.length === 1 ? '' : 's'}` : ''}</span>
          <button className="output-toggle" onClick={() => setHidden(false)} aria-expanded="false">Show ▾</button>
        </div>
      </div>
    );
  }
  return (
    <div className={'output' + (terminal ? ' terminal' : '')} role="log" aria-live="polite">
      <div className="output-head">
        <span>{name}</span>
        <span className="output-head-right">
          {status === 'running' && <span className="pill">Running…</span>}
          <button className="output-toggle" onClick={() => setHidden(true)} aria-expanded="true" title={'Hide the ' + name.toLowerCase()}>Hide ▴</button>
        </span>
      </div>
      {lines.length === 0 ? (
        <p className="output-empty">
          {status === 'done' ? (doneText ? doneText : terminal ? 'No commands to run yet. Type one command per line.' : 'Your code ran, but nothing was printed. Use console.log() to show values here.') : emptyText || 'Press Run to see what your code prints.'}
        </p>
      ) : (
        <ol className="output-lines">
          {lines.map((l, i) => (
            <li key={i} className={'line ' + l.level}>
              <code>{l.text}</code>
              {l.level === 'error' && (
                <>
                  {l.line ? <span className="where">line {l.line}</span> : null}
                  {hintFor(l.text) && <span className="hint">{hintFor(l.text)}</span>}
                </>
              )}
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
