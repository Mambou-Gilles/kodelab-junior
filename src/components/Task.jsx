import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Editor from './Editor.jsx';
import Output from './Output.jsx';
import Markdown from './Markdown.jsx';
import { useRunner } from './useRunner.js';
import { addAttempt, markExercise, useProgress } from '../lib/progress.js';
import { readJSON, writeJSON } from '../lib/storage.js';

// After 3 failed checks we point the learner back to the lesson; after 5 the solution unlocks.
const TRIES_BEFORE_REVISE = 3;
const TRIES_BEFORE_SOLUTION = 5;

// One coding task: a "Your turn" inside a lesson, or one of a lesson's exercises.
// The learner types code, presses Check, and hidden tests say what passed.
// Maximise opens the same task full screen: steps on the left, editor on the right.
export default function Task({
  id, label, title, prompt, steps, starter = '', tests, hint, solution, html = '', setup = '', lang = 'js',
  focus: focusProp, onFocusChange, nav, revise,
}) {
  const draftKey = 'jsq.draft.' + id;
  const [code, setCode] = useState(() => readJSON(draftKey, starter));
  const [resetKey, setResetKey] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [ownFocus, setOwnFocus] = useState(false);
  const focus = focusProp ?? ownFocus;
  const setFocus = onFocusChange ?? setOwnFocus;

  const runner = useRunner();
  const [hidden, setHidden] = useState(false);
  const progress = useProgress();
  const solved = Boolean(progress.exercises[id]);
  const attempts = progress.attempts?.[id] || 0;
  const canSeeSolution = solved || attempts >= TRIES_BEFORE_SOLUTION;
  const isHtml = lang === 'html';
  const isGit = lang === 'git';
  const hasPage = !isGit && (isHtml || Boolean(html));

  // Score each Check exactly once.
  const checking = useRef(false);
  const results = runner.results;
  const allPass = Boolean(results && results.length && results.every((r) => r.pass));
  useEffect(() => {
    if (!results || !checking.current) return;
    checking.current = false;
    if (allPass) markExercise(id);
    else addAttempt(id);
  }, [results, allPass, id]);

  // Reset per-task view state when the task changes (exercise menu reuses this component).
  useEffect(() => {
    setCode(readJSON(draftKey, starter));
    setResetKey((k) => k + 1);
    setShowHint(false);
    setShowSolution(false);
    runner.reset();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  // Focus mode: Esc closes it, and the page behind doesn't scroll.
  useEffect(() => {
    if (!focus) return;
    const onKey = (e) => { if (e.key === 'Escape') setFocus(false); };
    window.addEventListener('keydown', onKey);
    const old = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = old; };
  }, [focus, setFocus]);

  const change = (v) => { setCode(v); writeJSON(draftKey, v); };
  const go = (withTests) => {
    checking.current = withTests;
    setHidden(false);
    if (isGit) runner.run({ code, html: setup, mode: 'git', tests: withTests ? tests : '' });
    else if (isHtml) runner.run({ html: code, mode: 'html', tests: withTests ? tests : '', visible: true });
    else runner.run({ code, html, tests: withTests ? tests : '', visible: hasPage });
  };
  const check = () => go(true);
  const run = () => go(false);
  const startOver = () => { change(starter); setResetKey((k) => k + 1); runner.reset(); };

  const triesLeft = TRIES_BEFORE_SOLUTION - attempts;

  const instructions = (
    <>
      {prompt && <Markdown text={prompt} />}
      {steps && (
        <div className="steps">
          <h4>Steps</h4>
          <Markdown text={steps} />
        </div>
      )}
    </>
  );

  const resultsBox = results && (
    <ul className={'results' + (allPass ? ' pass' : '')} aria-live="polite">
      {allPass && <li className="celebrate">Correct! All checks passed.</li>}
      {results.map((r, i) => (
        <li key={i} className={r.pass ? 'ok' : 'bad'}>
          <span aria-hidden="true">{r.pass ? '✅' : '❌'}</span> {r.name}
          {!r.pass && r.msg && <div className="why">{r.msg}</div>}
        </li>
      ))}
      {!allPass && !canSeeSolution && attempts >= TRIES_BEFORE_REVISE && revise && (
        <li className="revise">
          <strong>Stuck? Go back over the lesson,</strong> then come back and try again.{' '}
          {revise.href
            ? <a className="btn ghost small" href={revise.href}>📖 {revise.text}</a>
            : <button className="btn ghost small" onClick={() => { setFocus(false); setTimeout(() => document.getElementById(revise.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50); }}>📖 {revise.text}</button>}
          <div className="tries">The solution unlocks after {triesLeft} more {triesLeft === 1 ? 'try' : 'tries'}.</div>
        </li>
      )}
      {!allPass && !canSeeSolution && !(attempts >= TRIES_BEFORE_REVISE && revise) && (
        <li className="tries">Keep going!{hint ? ' The Hint button can help.' : ''} The solution unlocks after {triesLeft} more {triesLeft === 1 ? 'try' : 'tries'}.</li>
      )}
    </ul>
  );

  const hintBox = showHint && hint && <div className="hint-box"><Markdown text={hint} /></div>;

  const solutionBox = canSeeSolution && solution && (
    <details className="solution" open={showSolution} onToggle={(e) => setShowSolution(e.currentTarget.open)}>
      <summary>{solved ? 'Compare with one possible solution' : 'Show one possible solution'}</summary>
      {showSolution && <pre><code>{solution.trim()}</code></pre>}
    </details>
  );

  const actions = (
    <div className="task-actions">
      <button className="btn run" onClick={check} title="Check (Ctrl+Enter)">✓ Check</button>
      <button className="btn ghost" onClick={run}>{isHtml ? '▶ Show my page' : isGit ? '▶ Run commands' : '▶ Run'}</button>
      {hint && <button className="btn ghost" onClick={() => setShowHint((s) => !s)}>{showHint ? 'Hide hint' : 'Hint'}</button>}
      {runner.status !== 'idle' && <button className="btn ghost" onClick={() => setHidden((h) => !h)} aria-expanded={!hidden}>{hidden ? 'Show result ▾' : 'Hide result ▴'}</button>}
      <button className="btn ghost" onClick={startOver}>Start over</button>
      {nav?.onNext && solved && <button className="btn next" onClick={nav.onNext}>{nav.nextLabel || 'Next'} →</button>}
    </div>
  );

  const workspace = (
    <>
      <Editor value={code} onChange={change} onRun={check} language={isHtml ? 'html' : isGit ? 'git' : 'js'} resetKey={resetKey + (focus ? 'f' : 'i')} label={'Your code for: ' + title} />
      {actions}
      {hasPage && runner.status === 'idle' && (
        <p className="preview-empty">{isHtml ? 'Press Show my page or Check to see your page here.' : 'Press Run or Check to load the page here.'}</p>
      )}
      {isHtml && runner.status !== 'idle' && !hidden && <p className="result-label">Your page{runner.pageTitle ? <> · tab title: <strong>{runner.pageTitle}</strong></> : null}</p>}
      <div className={(hasPage ? 'preview-host' : 'hidden-host') + (hidden ? ' collapsed' : '')} ref={runner.hostRef} />
      {!hidden && (!isHtml || runner.lines.length > 0) && (
        <Output lines={runner.lines} status={runner.status} terminal={isGit} emptyText={isGit ? 'Type your commands, one per line, then press Run commands or Check.' : 'Type your code, then press Check.'} />
      )}
    </>
  );

  const badge = <span className={'task-badge' + (solved ? ' done' : '')}>{solved ? '✓ Solved' : label}</span>;

  if (focus) {
    return (
      <>
        <div className="task-parked">
          {badge} <strong>{title}</strong> is open in focus mode.
          <button className="btn ghost small" onClick={() => setFocus(false)}>Bring it back</button>
        </div>
        {createPortal(
          <div className="focus" role="dialog" aria-modal="true" aria-label={title}>
            <header className="focus-bar">
              <div className="focus-title">{badge}<h2>{title}</h2></div>
              <div className="focus-nav">
                {nav?.onPrev && <button className="btn ghost small" onClick={nav.onPrev}>← Previous</button>}
                {nav?.onNext && (
                  <button className="btn ghost small" onClick={nav.onNext} disabled={!solved} title={solved ? '' : 'Pass this one to unlock the next'}>
                    {nav.nextLabel || 'Next'} →
                  </button>
                )}
                <button className="btn small" onClick={() => setFocus(false)} title="Minimise (Esc)">Minimise ⤡</button>
              </div>
            </header>
            <div className="focus-grid">
              <section className="focus-left" aria-label="Instructions">
                {instructions}
                {hintBox}
                {resultsBox}
                {solutionBox}
              </section>
              <section className="focus-right" aria-label="Code editor">{workspace}</section>
            </div>
          </div>,
          document.body
        )}
      </>
    );
  }

  return (
    <section className={'task' + (solved ? ' solved' : '')} aria-label={title}>
      <header className="task-head">
        {badge}
        <h3>{title}</h3>
        <button className="btn ghost small" onClick={() => setFocus(true)} title="Open full screen">Maximise ⤢</button>
      </header>
      <div className="task-body">{instructions}</div>
      {workspace}
      {hintBox}
      {resultsBox}
      {solutionBox}
    </section>
  );
}
