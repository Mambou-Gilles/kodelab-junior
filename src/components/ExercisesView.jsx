import { useEffect, useState } from 'react';
import Task from './Task.jsx';
import { markLesson, useProgress } from '../lib/progress.js';

const Lock = () => (
  <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
    <rect x="3" y="7" width="10" height="7" rx="1.5" fill="currentColor" />
    <path d="M5 7V5a3 3 0 0 1 6 0v2" fill="none" stroke="currentColor" strokeWidth="1.8" />
  </svg>
);

// The Exercises tab: a menu of the lesson's exercises on the left, the open one on the right.
// Each exercise unlocks when the one before it passes.
export default function ExercisesView({ lesson, next }) {
  const progress = useProgress();
  const list = lesson.exercises;
  const isSolved = (i) => Boolean(progress.exercises[list[i]?.id]);
  const isOpen = (i) => i === 0 || isSolved(i) || isSolved(i - 1);
  const solvedCount = list.filter((_, i) => isSolved(i)).length;
  const allDone = list.length > 0 && solvedCount === list.length;

  const firstUnsolved = list.findIndex((_, i) => !isSolved(i));
  const [current, setCurrent] = useState(firstUnsolved === -1 ? 0 : firstUnsolved);
  const [focus, setFocus] = useState(false);

  useEffect(() => { if (allDone) markLesson(lesson.slug, true); }, [allDone, lesson.slug]);

  if (!list.length) {
    return (
      <div className="wrap ex-empty">
        <h2>Exercises are on the way</h2>
        <p>The 10 exercises for this topic are still being written. Until then, practise in the <a href="#playground">playground</a>.</p>
      </div>
    );
  }

  const ex = list[current];
  const go = (i) => { if (i >= 0 && i < list.length && isOpen(i)) setCurrent(i); };

  return (
    <div className="wrap ex-layout">
      <aside className="ex-menu" aria-label="Exercises">
        <div className="ex-menu-head">
          <h2>Exercises</h2>
          <p>{solvedCount} of {list.length} solved</p>
          <div className="progress-track"><div className="progress-fill" style={{ width: (solvedCount / list.length) * 100 + '%' }} /></div>
        </div>
        <ol>
          {list.map((e, i) => {
            const state = isSolved(i) ? 'done' : isOpen(i) ? 'open' : 'locked';
            return (
              <li key={e.id}>
                <button
                  className={'ex-item ' + state + (i === current ? ' current' : '')}
                  onClick={() => go(i)}
                  disabled={state === 'locked'}
                  aria-current={i === current ? 'step' : undefined}
                >
                  <span className="ex-dot">{state === 'done' ? '✓' : state === 'locked' ? <Lock /> : i + 1}</span>
                  <span className="ex-name">{e.title}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </aside>

      <div className="ex-main">
        {allDone && (
          <div className="all-done">
            <strong>You solved all {list.length} exercises for Topic {lesson.number}.</strong>
            {next ? <a className="btn run" href={'#' + next.slug}>Start Topic {next.number}: {next.title} →</a> : <span>That's the whole course!</span>}
          </div>
        )}
        <Task
          key={ex.id}
          {...ex}
          label={`Exercise ${current + 1} of ${list.length}`}
          revise={{ href: '#' + lesson.slug, text: `Revise Topic ${lesson.number}: ${lesson.title}` }}
          focus={focus}
          onFocusChange={setFocus}
          nav={{
            onPrev: current > 0 ? () => go(current - 1) : null,
            onNext: current < list.length - 1 ? () => go(current + 1) : null,
            nextLabel: 'Next exercise',
          }}
        />
      </div>
    </div>
  );
}
