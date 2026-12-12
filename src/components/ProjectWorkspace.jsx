import { useEffect, useMemo, useRef, useState } from 'react';
import Editor from './Editor.jsx';
import Output from './Output.jsx';
import Markdown from './Markdown.jsx';
import { useRunner } from './useRunner.js';
import { addAttempt, markExercise, markLesson, useProgress } from '../lib/progress.js';
import { readJSON, writeJSON } from '../lib/storage.js';
import { downloadBlob, makeZip } from '../lib/zip.js';

const TRIES_BEFORE_REVISE = 3;
const TRIES_BEFORE_SOLUTION = 5;
const FILES = [
  { key: 'html', name: 'index.html', label: 'HTML' },
  { key: 'css', name: 'style.css', label: 'CSS' },
  { key: 'js', name: 'app.js', label: 'JS' },
];

// The Build tab of a project: one growing project in three files (HTML, CSS, JS), built milestone by milestone.
// The code carries over from one milestone to the next. Each milestone has its own checks.
export default function ProjectWorkspace({ lesson, next }) {
  const progress = useProgress();
  const list = lesson.exercises;
  const start = lesson.start || { html: '', css: '', js: '' };

  // The full files after each milestone. A milestone only lists the files it changes.
  const solutions = useMemo(() => {
    const out = [];
    let prev = start;
    for (const m of list) {
      prev = {
        html: m.solution_html !== undefined ? m.solution_html + '\n' : prev.html,
        css: m.solution_css !== undefined ? m.solution_css + '\n' : prev.css,
        js: m.solution_js !== undefined ? m.solution_js + '\n' : prev.js,
      };
      out.push(prev);
    }
    return out;
  }, [list, start]);

  const draftKey = 'jsq.draft.' + lesson.idPrefix + ':project';
  const [code, setCode] = useState(() => ({ ...start, ...readJSON(draftKey, {}) }));
  const isSolved = (i) => Boolean(progress.exercises[list[i]?.id]);
  const isOpen = (i) => i === 0 || isSolved(i) || isSolved(i - 1);
  const solvedCount = list.filter((_, i) => isSolved(i)).length;
  const allDone = list.length > 0 && solvedCount === list.length;
  const firstUnsolved = list.findIndex((_, i) => !isSolved(i));
  const [current, setCurrent] = useState(firstUnsolved === -1 ? 0 : firstUnsolved);
  const ms = list[current];
  const [tab, setTab] = useState(ms?.file || 'html');
  const [resetKey, setResetKey] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const runner = useRunner();
  const [hidden, setHidden] = useState(false);
  const checking = useRef(false);

  useEffect(() => { if (allDone) markLesson(lesson.slug, true); }, [allDone, lesson.slug]);

  const results = runner.results;
  const allPass = Boolean(results && results.length && results.every((r) => r.pass));
  useEffect(() => {
    if (!results || !checking.current || !ms) return;
    checking.current = false;
    if (allPass) markExercise(ms.id);
    else addAttempt(ms.id);
  }, [results, allPass, ms]);

  // A new milestone: open the file it's about, hide old results, show the page as it is now.
  useEffect(() => {
    if (!ms) return;
    setTab(ms.file || 'html');
    setShowHint(false);
    setShowSolution(false);
    setConfirmReset(false);
    run(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current]);

  if (!list.length) {
    return (
      <div className="wrap ex-empty">
        <h2>Milestones are on the way</h2>
        <p>This project is still being written.</p>
      </div>
    );
  }

  const save = (next) => { setCode(next); writeJSON(draftKey, next); };
  const change = (value) => save({ ...code, [tab]: value });
  function run(withTests) {
    checking.current = withTests;
    setHidden(false);
    runner.run({ mode: 'project', html: code.html, css: code.css, code: code.js, tests: withTests ? ms.tests : '', visible: true });
  }
  const go = (i) => { if (i >= 0 && i < list.length && isOpen(i)) setCurrent(i); };
  const resetMilestone = () => {
    if (!confirmReset) { setConfirmReset(true); return; }
    save({ ...(current === 0 ? start : solutions[current - 1]) });
    setResetKey((k) => k + 1);
    setConfirmReset(false);
    runner.reset();
    setTimeout(() => run(false), 0);
  };
  const download = () => {
    const name = lesson.slug.replace(/^proj-\d+-/, '');
    downloadBlob(makeZip([
      { name: name + '/index.html', text: code.html },
      { name: name + '/style.css', text: code.css },
      { name: name + '/app.js', text: code.js },
      { name: name + '/README.md', text: '# ' + lesson.title + '\n\nMade on Kodelab Junior.\n\nOpen index.html in your browser to see it.\n' },
    ]), name + '.zip');
  };

  const solved = isSolved(current);
  const attempts = progress.attempts?.[ms.id] || 0;
  const canSeeSolution = solved || attempts >= TRIES_BEFORE_SOLUTION;
  const triesLeft = TRIES_BEFORE_SOLUTION - attempts;
  const sol = solutions[current];

  return (
    <div className="wrap ex-layout proj-layout">
      <aside className="ex-menu" aria-label="Milestones">
        <div className="ex-menu-head">
          <h2>Milestones</h2>
          <p>{solvedCount} of {list.length} done</p>
          <div className="progress-track"><div className="progress-fill" style={{ width: (solvedCount / list.length) * 100 + '%' }} /></div>
        </div>
        <ol>
          {list.map((m, i) => {
            const state = isSolved(i) ? 'done' : isOpen(i) ? 'open' : 'locked';
            return (
              <li key={m.id}>
                <button className={'ex-item ' + state + (i === current ? ' current' : '')} onClick={() => go(i)} disabled={state === 'locked'} aria-current={i === current ? 'step' : undefined}>
                  <span className="ex-dot">{state === 'done' ? '✓' : state === 'locked' ? '🔒' : i + 1}</span>
                  <span className="ex-name">{m.title}</span>
                </button>
              </li>
            );
          })}
        </ol>
        <div className="proj-download">
          <button className="btn ghost small" onClick={download}>⬇ Download my project</button>
          <p>A .zip with index.html, style.css and app.js, made right here in your browser. Open it in VS Code, or put it on GitHub Pages.</p>
        </div>
      </aside>

      <div className="ex-main">
        {allDone && (
          <div className="all-done">
            <strong>You built the whole project! 🎉</strong> Download it, make it your own, and share it.
            {next && <a className="btn run" href={'#' + next.slug}>Next: {next.title} →</a>}
          </div>
        )}
        <section className={'task proj-task' + (solved ? ' solved' : '')} aria-label={ms.title}>
          <header className="task-head">
            <span className={'task-badge' + (solved ? ' done' : '')}>{solved ? '✓ Done' : `Milestone ${current + 1} of ${list.length}`}</span>
            <h3>{ms.title}</h3>
          </header>
          <div className="task-body">
            {ms.prompt && <Markdown text={ms.prompt} />}
            {ms.steps && <div className="steps"><h4>Steps</h4><Markdown text={ms.steps} /></div>}
          </div>

          <div className="file-tabs" role="tablist" aria-label="Project files">
            {FILES.map((f) => (
              <button key={f.key} role="tab" aria-selected={tab === f.key} className={'file-tab ' + f.key + (tab === f.key ? ' on' : '')} onClick={() => setTab(f.key)}>
                {f.name}{(ms.file || 'html') === f.key && <span className="file-dot" title="This milestone is about this file" />}
              </button>
            ))}
          </div>
          <Editor key={tab + resetKey} value={code[tab]} onChange={change} onRun={() => run(true)} language={tab} resetKey={tab + resetKey} label={'Your ' + FILES.find((f) => f.key === tab).name} />

          <div className="task-actions">
            <button className="btn run" onClick={() => run(true)} title="Check (Ctrl+Enter)">✓ Check</button>
            <button className="btn ghost" onClick={() => run(false)}>▶ Show my page</button>
            {ms.hint && <button className="btn ghost" onClick={() => setShowHint((s) => !s)}>{showHint ? 'Hide hint' : 'Hint'}</button>}
            {runner.status !== 'idle' && <button className="btn ghost" onClick={() => setHidden((h) => !h)} aria-expanded={!hidden}>{hidden ? 'Show result ▾' : 'Hide result ▴'}</button>}
            <button className="btn ghost" onClick={resetMilestone}>{confirmReset ? 'Sure? Click again to reset' : 'Start this milestone over'}</button>
            {solved && current < list.length - 1 && <button className="btn next" onClick={() => go(current + 1)}>Next milestone →</button>}
          </div>
          {showHint && <div className="hint-box"><Markdown text={ms.hint} /></div>}

          {results && (
            <ul className={'results' + (allPass ? ' pass' : '')} aria-live="polite">
              {allPass && <li className="celebrate">Milestone done! All checks passed.</li>}
              {results.map((r, i) => (
                <li key={i} className={r.pass ? 'ok' : 'bad'}>
                  <span aria-hidden="true">{r.pass ? '✅' : '❌'}</span> {r.name}
                  {!r.pass && r.msg && <div className="why">{r.msg}</div>}
                </li>
              ))}
              {!allPass && !canSeeSolution && attempts >= TRIES_BEFORE_REVISE && (
                <li className="revise">
                  <strong>Stuck? Go back over the project brief and the lessons it uses,</strong> then come back and try again.{' '}
                  <a className="btn ghost small" href={'#' + lesson.slug}>📖 Read the brief again</a>
                  <div className="tries">The solution unlocks after {triesLeft} more {triesLeft === 1 ? 'try' : 'tries'}.</div>
                </li>
              )}
              {!allPass && !canSeeSolution && attempts < TRIES_BEFORE_REVISE && (
                <li className="tries">Keep going!{ms.hint ? ' The Hint button can help.' : ''} The solution unlocks after {triesLeft} more {triesLeft === 1 ? 'try' : 'tries'}.</li>
              )}
            </ul>
          )}

          {canSeeSolution && (
            <details className="solution" open={showSolution} onToggle={(e) => setShowSolution(e.currentTarget.open)}>
              <summary>{solved ? 'Compare with one possible solution' : 'Show one possible solution'}</summary>
              {showSolution && FILES.map((f) => (
                <div key={f.key} className="sol-file">
                  <p className="sol-name">{f.name}</p>
                  <pre data-file={f.key}><code>{sol[f.key].trim()}</code></pre>
                </div>
              ))}
            </details>
          )}

          {!hidden && <p className="result-label">Your page{runner.pageTitle ? <> · tab title: <strong>{runner.pageTitle}</strong></> : null}</p>}
          <div className={'preview-host' + (hidden ? ' collapsed' : '')} ref={runner.hostRef} />
          {!hidden && <Output lines={runner.lines} status={runner.status} emptyText="Messages from your JavaScript (console.log and errors) appear here." doneText="No messages from app.js. (console.log and errors from your JavaScript appear here.)" />}
        </section>
      </div>
    </div>
  );
}
