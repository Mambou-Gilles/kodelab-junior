import { useEffect, useRef, useState } from 'react';
import Editor from './Editor.jsx';
import Output from './Output.jsx';
import Markdown from './Markdown.jsx';
import { useRunner } from './useRunner.js';
import { addAttempt, markExercise, markLesson, saveChallenge, useProgress } from '../lib/progress.js';
import { readJSON, writeJSON } from '../lib/storage.js';

const TRIES_BEFORE_SOLUTION = 5;
const fmt = (s) => { const t = Math.ceil(s); return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`; };

// Test knowledge: the topic's coding tests, one at a time. Read the case, write the code, press Execute.
// A test unlocks when the one before passes. The last test is a timed bonus challenge: running out of time
// still finishes the topic, and a pass saves the learner's best time.
export default function TestView({ lesson, next, lang }) {
  const progress = useProgress();
  const list = lesson.exercises;
  const lastId = list[list.length - 1]?.id;
  const minutes = (e) => Number(e.time) || (lesson.mode === 'kids' ? 5 : 7);
  const cleared = (i) => Boolean(progress.exercises[list[i].id]) || (list[i].id === lastId && progress.challenges?.[lastId]?.timedOut);
  const isOpen = (i) => i === 0 || cleared(i - 1) || cleared(i);
  const firstOpen = list.findIndex((_, i) => !cleared(i));
  const [current, setCurrent] = useState(firstOpen === -1 ? 0 : firstOpen);
  const allCleared = list.length > 0 && list.every((_, i) => cleared(i));
  useEffect(() => { if (allCleared) markLesson(lesson.slug, true); }, [allCleared, lesson.slug]);

  if (!list.length) return <div className="wrap ex-empty"><h2>No tests for this topic yet</h2></div>;
  const goNext = () => (current < list.length - 1 ? setCurrent(current + 1) : setCurrent(-1));

  if (current === -1) {
    const best = progress.challenges?.[lastId]?.best;
    return (
      <div className="wrap practice-done">
        <p className="big-check" aria-hidden="true">🏆</p>
        <h2>Topic {lesson.number} complete!</h2>
        <p>You passed the tests for {lesson.title}.{best != null && ` Your best challenge time: ${fmt(best)}.`}</p>
        <div className="practice-done-actions">
          <button className="btn ghost" onClick={() => setCurrent(0)}>Review your tests</button>
          <a className="btn big" href={'#learn-' + lesson.course}>Back to the topic list</a>
          {next && <a className="btn run big" href={'#' + next.slug}>Start Topic {next.number}: {next.title} →</a>}
        </div>
      </div>
    );
  }

  const ex = list[current];
  const isChallenge = ex.id === lastId && list.length > 1;
  return (
    <div className="wrap tests">
      <ol className="practice-dots" aria-label="Tests">
        {list.map((e, i) => {
          const ok = Boolean(progress.exercises[e.id]);
          const timed = e.id === lastId && list.length > 1;
          return (
            <li key={e.id}>
              <button className={'pdot' + (ok ? ' done' : '') + (i === current ? ' on' : '') + (timed ? ' timed' : '')} disabled={!isOpen(i)} onClick={() => setCurrent(i)}
                aria-label={`Test ${i + 1}${timed ? ', timed challenge' : ''}${ok ? ', passed' : ''}`} title={e.title}>{ok ? '✓' : timed ? '⏱' : i + 1}</button>
            </li>
          );
        })}
      </ol>
      <TestTask key={ex.id} ex={ex} lang={lang} label={`Test ${current + 1} of ${list.length}`} onContinue={goNext}
        challenge={isChallenge ? { minutes: minutes(ex), result: progress.challenges?.[ex.id] } : null} />
    </div>
  );
}

export function TestTask({ ex, lang, label, onContinue, challenge }) {
  const { id, title, prompt, steps, starter = '', tests, hint, solution, html = '', setup = '' } = ex;
  // A test is a case to read: the story says what's needed. The numbered steps are help, shown in the hint panel.
  const story = ex.case;
  // A test is written in its own language: HTML tasks and Git tasks say so; everything else is JavaScript.
  const isGit = ex.lang === 'git';
  const taskIsHtml = ex.lang === 'html';
  void lang;
  const hasPage = !isGit && (taskIsHtml || Boolean(html));
  const draftKey = 'jsq.draft.' + id;
  const [code, setCode] = useState(() => readJSON(draftKey, starter));
  const [resetKey, setResetKey] = useState(0);
  const [panel, setPanel] = useState(null); // 'hint' | 'solution'
  const runner = useRunner();
  const progress = useProgress();
  const passed = Boolean(progress.exercises[id]);
  const attempts = progress.attempts?.[id] || 0;
  const canSeeSolution = passed || attempts >= TRIES_BEFORE_SOLUTION;
  const checking = useRef(false);
  const results = runner.results;
  const allPass = Boolean(results && results.length && results.every((r) => r.pass));
  const failed = Boolean(results && results.length && !allPass);

  // Timed challenge: shows a notice first; the clock starts when the learner presses Start.
  const [startedAt, setStartedAt] = useState(null);
  const [now, setNow] = useState(Date.now());
  const [timeUp, setTimeUp] = useState(false);
  const [passTime, setPassTime] = useState(null);
  const limit = challenge ? challenge.minutes * 60 : 0;
  const running = Boolean(challenge && startedAt && !timeUp && passTime == null);
  const elapsed = startedAt ? Math.min(limit, (now - startedAt) / 1000) : 0;
  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(t);
  }, [running]);
  useEffect(() => {
    if (running && elapsed >= limit) { setTimeUp(true); saveChallenge(id, { timedOut: true }); }
  }, [running, elapsed, limit, id]);

  useEffect(() => {
    if (!results || !checking.current) return;
    checking.current = false;
    if (allPass) {
      markExercise(id);
      if (running) { const s = Math.round((Date.now() - startedAt) / 1000); setPassTime(s); saveChallenge(id, { seconds: s }); }
    } else addAttempt(id);
  }, [results, allPass, id, running, startedAt]);

  // The case scrolls when it's long: show a "More" button while there's more to read below.
  const caseRef = useRef(null);
  const [more, setMore] = useState(false);
  const checkMore = () => { const el = caseRef.current; setMore(Boolean(el) && el.scrollHeight - el.scrollTop - el.clientHeight > 8); };
  useEffect(() => {
    checkMore();
    const el = caseRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(checkMore);
    ro.observe(el);
    for (const child of el.children) ro.observe(child);
    const t = setTimeout(checkMore, 300); // after fonts and the page view have settled
    window.addEventListener('resize', checkMore);
    return () => { ro.disconnect(); clearTimeout(t); window.removeEventListener('resize', checkMore); };
  }, [panel, id, runner.status]);
  // The page view can go full screen (Esc closes it).
  const [maxed, setMaxed] = useState(false);
  useEffect(() => {
    if (!maxed) return;
    const onKey = (e) => { if (e.key === 'Escape') setMaxed(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [maxed]);
  const change = (v) => { setCode(v); writeJSON(draftKey, v); };
  const go = (withTests) => {
    checking.current = withTests;
    setPanel(null);
    if (isGit) runner.run({ code, html: setup, mode: 'git', tests: withTests ? tests : '' });
    else if (taskIsHtml) runner.run({ html: code, mode: 'html', tests: withTests ? tests : '', visible: true, maxHeight: 5000 });
    else runner.run({ code, html, tests: withTests ? tests : '', visible: hasPage, maxHeight: 5000 });
  };
  const reset = () => { change(starter); setResetKey((k) => k + 1); runner.reset(); };

  if (challenge && !startedAt && !passed) {
    const r = challenge.result;
    return (
      <section className="challenge-intro" aria-label="Timed challenge">
        <p className="big-check" aria-hidden="true">⏱</p>
        <p className="quiz-kind">{label} · Timed challenge</p>
        <h2>{title}</h2>
        <p>You'll have <strong>{challenge.minutes} minutes</strong> to read the case and pass this test. The clock starts when you press Start.</p>
        <p className="muted">It's a bonus: if the time runs out, you still finish the topic. Pass it in time to save your best time.</p>
        {r?.timedOut && <p className="muted">Last time the clock ran out. Have another go!</p>}
        <button className="btn run big" onClick={() => { setStartedAt(Date.now()); setNow(Date.now()); }}>Start the challenge</button>
        {r?.timedOut && <button className="btn ghost" onClick={onContinue}>Skip it for now</button>}
      </section>
    );
  }

  return (
    <section className={'test' + (passed ? ' passed' : '')} aria-label={title}>
      {panel === 'solution' ? (
        <div className="test-compare">
          <div className="test-compare-bar">
            <button className="btn run small" onClick={() => setPanel(null)}>‹ Back to edit mode</button>
            <span>Your code vs our solution</span>
          </div>
          <div className="test-compare-grid">
            <div><p className="pane-label">Your code</p><Editor value={code} readOnly language={isGit ? 'git' : taskIsHtml ? 'html' : 'js'} label="Your code (read only)" /></div>
            <div><p className="pane-label">Our solution</p><Editor value={(solution || '').trim()} readOnly language={isGit ? 'git' : taskIsHtml ? 'html' : 'js'} label="Our solution (read only)" /></div>
          </div>
        </div>
      ) : (
        <div className="test-grid">
          <div className="test-code">
            <div className="test-code-head">
              <span className="pane-label">Your code</span>
              {canSeeSolution && solution && <button className="link-btn" onClick={() => setPanel('solution')}>view our solution</button>}
            </div>
            <Editor value={code} onChange={change} onRun={() => go(true)} language={isGit ? 'git' : taskIsHtml ? 'html' : 'js'} resetKey={resetKey} label={'Your code for: ' + title} />
          </div>
          <div className={'test-side' + (hasPage ? ' has-page' : '')}>
            <div className={"case-wrap" + (more ? " more" : "")}>
            <div className="test-case" ref={caseRef} onScroll={checkMore}>
              <p className="quiz-kind">{label}{challenge ? ' · Timed challenge' : ''}</p>
              <h2>{title}</h2>
              {story ? <div className="test-story"><Markdown text={story} /></div> : (
                <>
                  {prompt && <Markdown text={prompt} />}
                  {steps && <div className="steps"><Markdown text={steps} /></div>}
                </>
              )}
            </div>
            {more && <button className="case-more" onClick={() => caseRef.current.scrollBy({ top: caseRef.current.clientHeight * 0.7, behavior: 'smooth' })}>More ↓</button>}
            </div>
            <div className={'test-out' + (maxed ? ' maxed' : '')} role={maxed ? 'dialog' : undefined} aria-label={maxed ? 'Your page, full screen' : undefined}>
              {hasPage && (
                <div className="test-out-head">
                  <span className="pane-label">{taskIsHtml ? 'Your page' : 'The page'}</span>
                  <button className="btn small" onClick={() => setMaxed((m) => !m)} aria-pressed={maxed}>{maxed ? '✕ Close full screen' : '⤢ Full screen'}</button>
                </div>
              )}
              {hasPage && runner.status === 'idle' && <p className="preview-empty">{taskIsHtml ? 'Press Execute to see your page here.' : 'Press Execute to load the page here.'}</p>}
              <div className={hasPage ? 'preview-host' : 'hidden-host'} ref={runner.hostRef} />
              {(!taskIsHtml || runner.lines.length > 0) && <Output lines={runner.lines} status={runner.status} terminal={isGit} emptyText={isGit ? 'Type your commands, then press Execute.' : 'Your console output shows here.'} />}
            </div>
          </div>
        </div>
      )}

      {panel === 'hint' && (
        <div className="hint-modal" role="dialog" aria-modal="true" aria-label="Here's some guidance" onClick={(e) => e.target === e.currentTarget && setPanel(null)}>
          <div className="hint-card">
            <button className="hint-close" onClick={() => setPanel(null)} aria-label="Close">✕</button>
            <h3>💡 Here's some guidance</h3>
            <p>Here is what your last Execute checked:</p>
            <ul className="hint-checks">
              {(results || []).map((r, i) => (
                <li key={i} className={r.pass ? 'ok' : 'bad'}>
                  <span aria-hidden="true">{r.pass ? '☑' : '☒'}</span> <strong>{r.name}</strong>
                  {!r.pass && r.msg && <div className="why">{r.msg}</div>}
                </li>
              ))}
            </ul>
            {hint && <div className="hint-box"><Markdown text={hint} /></div>}
            {story && steps && (
              <details className="hint-steps">
                <summary>Still stuck? Show it step by step</summary>
                <Markdown text={steps} />
              </details>
            )}
            <div className="hint-actions">
              {canSeeSolution && solution
                ? <button className="btn ghost" onClick={() => setPanel('solution')}>View our solution</button>
                : <span className="muted">Our solution unlocks after {TRIES_BEFORE_SOLUTION - attempts} more {TRIES_BEFORE_SOLUTION - attempts === 1 ? 'try' : 'tries'}.</span>}
              <button className="btn run" onClick={() => setPanel(null)}>Let's try again</button>
            </div>
          </div>
        </div>
      )}

      <div className="step-bar test-bar">
        <span className="step-actions">
          <button className="btn ghost" onClick={reset}>Reset</button>
          {challenge && startedAt && (
            <span className={'timer' + (timeUp ? ' up' : running && limit - elapsed < 60 ? ' low' : '')} aria-live="off">
              ⏱ {passTime != null ? `Passed in ${fmt(passTime)}` : timeUp ? "Time's up" : fmt(limit - elapsed)}
            </span>
          )}
        </span>
        <span className="test-status" aria-live="polite">
          {allPass || (passed && !failed) ? <span className="good">✓ Good job!</span> : failed ? <span className="bad">✗ No, give it another go</span> : timeUp ? <span className="bad">Time's up! You can keep going without the clock.</span> : null}
        </span>
        <span className="step-actions">
          {failed && <button className="btn ghost" onClick={() => setPanel('hint')}>💡 Show hint</button>}
          <button className={'btn' + (passed ? ' ghost' : ' run')} onClick={() => go(true)} title="Execute (Ctrl+Enter)">▶ Execute</button>
          {(passed || timeUp) && <button className="btn run" onClick={onContinue}>Continue →</button>}
        </span>
      </div>
    </section>
  );
}
