import { useEffect, useState } from 'react';
import Editor from '../components/Editor.jsx';
import Output from '../components/Output.jsx';
import { useRunner } from '../components/useRunner.js';
import { readJSON, writeJSON } from '../lib/storage.js';
import { clearSandboxStorage } from '../lib/sandbox.js';

const START_JS = `// Welcome to the playground! Write any JavaScript here and press Run (or Ctrl+Enter).
const name = "Coder";
let level = 1;

function levelUp() {
  level++;
  return \`\${name} reached level \${level}!\`;
}

console.log(levelUp());
console.log(levelUp());
`;

const START_HTML = `<h1 id="title">My page</h1>
<button id="btn">Click me</button>
<p id="out"></p>`;

const START_PAGE_JS = `const btn = document.querySelector("#btn");
const out = document.querySelector("#out");
let clicks = 0;

btn.addEventListener("click", () => {
  clicks++;
  out.innerText = "Clicked " + clicks + " times";
  console.log("click", clicks);
});
`;

export default function Playground() {
  const saved = readJSON('jsq.playground', null);
  const [mode, setMode] = useState(saved?.mode || 'js');
  const [js, setJs] = useState(saved?.js ?? START_JS);
  const [html, setHtml] = useState(saved?.html ?? START_HTML);
  const [resetKey, setResetKey] = useState(0);
  const [full, setFull] = useState(false);
  const runner = useRunner();
  const [hidden, setHidden] = useState(false);

  // Full screen: Esc closes it, and the page behind doesn't scroll.
  useEffect(() => {
    if (!full) return;
    const onKey = (e) => { if (e.key === 'Escape') setFull(false); };
    window.addEventListener('keydown', onKey);
    const old = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = old; };
  }, [full]);

  const persist = (next) => writeJSON('jsq.playground', { mode, js, html, ...next });
  const changeJs = (v) => { setJs(v); persist({ js: v }); };
  const changeHtml = (v) => { setHtml(v); persist({ html: v }); };
  const pick = (m) => {
    setMode(m);
    let nextJs = js;
    // Swap the sample code when it hasn't been edited, so each mode starts with code that fits it.
    if (m === 'page' && js === START_JS) nextJs = START_PAGE_JS;
    if (m === 'js' && js === START_PAGE_JS) nextJs = START_JS;
    if (nextJs !== js) { setJs(nextJs); setResetKey((k) => k + 1); }
    persist({ mode: m, js: nextJs });
    runner.reset();
  };
  const run = () => { setHidden(false); runner.run({ code: js, html: mode === 'page' ? html : '', visible: mode === 'page' }); };
  const startOver = () => {
    const nextJs = mode === 'page' ? START_PAGE_JS : START_JS;
    setJs(nextJs); setHtml(START_HTML); setResetKey((k) => k + 1);
    persist({ js: nextJs, html: START_HTML });
    clearSandboxStorage();
    runner.reset();
  };

  return (
    <section className={'playground' + (full ? ' pg-full' : ' wrap')} role={full ? 'dialog' : undefined} aria-modal={full || undefined} aria-label={full ? 'Playground, full screen' : undefined}>
      <div className="pg-head">
        <div>
          <h1>Playground</h1>
          {!full && <p className="lede">Free space to experiment. Your code is kept in this browser, so you can come back to it.</p>}
        </div>
        <div className="pg-tools">
          <div className="seg" role="group" aria-label="Playground mode">
            <button className={mode === 'js' ? 'on' : ''} onClick={() => pick('js')}>JavaScript only</button>
            <button className={mode === 'page' ? 'on' : ''} onClick={() => pick('page')}>Web page + JavaScript</button>
          </div>
          <button className="btn small" onClick={() => setFull((f) => !f)} title={full ? 'Minimise (Esc)' : 'Open full screen'}>
            {full ? 'Minimise ⤡' : 'Maximise ⤢'}
          </button>
        </div>
      </div>

      <div className={'pg-grid' + (mode === 'page' ? ' with-page' : '')}>
        <div className="pg-col">
          {mode === 'page' && (
            <>
              <h2 className="pane-label">HTML</h2>
              <Editor value={html} onChange={changeHtml} onRun={run} language="html" resetKey={'h' + resetKey + full} label="HTML editor" />
            </>
          )}
          <h2 className="pane-label">JavaScript</h2>
          <Editor value={js} onChange={changeJs} onRun={run} resetKey={mode + resetKey + full} label="JavaScript editor" />
          <div className="ex-actions">
            <button className="btn run" onClick={run}>▶ Run</button>
            {runner.status !== 'idle' && <button className="btn ghost" onClick={() => setHidden((h) => !h)} aria-expanded={!hidden}>{hidden ? 'Show result ▾' : 'Hide result ▴'}</button>}
            <button className="btn ghost" onClick={startOver}>Start over</button>
            <span className="kbd-tip">Tip: Ctrl+Enter runs your code</span>
          </div>
        </div>
        <div className="pg-col">
          {mode === 'page' && (
            <>
              <h2 className="pane-label">Your page</h2>
              {runner.status === 'idle' && <p className="preview-empty">Press Run to load your page here.</p>}
              <div className={'preview-host tall' + (hidden ? ' collapsed' : '')} ref={runner.hostRef} />
            </>
          )}
          {mode === 'js' && <div className="hidden-host" ref={runner.hostRef} />}
          {!hidden && <Output lines={runner.lines} status={runner.status} />}
        </div>
      </div>
    </section>
  );
}
