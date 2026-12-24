import { useEffect, useState } from 'react';
import { TestTask } from '../components/TestView.jsx';
import { lessonsOf } from '../course.js';
import { markLesson, useProgress } from '../lib/progress.js';

// A Hacking Task: one bigger challenge in the JavaScript course that puts several topics together.
// Always open. Passing it marks it done in the topic list (progress.lessons[slug]).
export default function HackView({ hack }) {
  const progress = useProgress();
  const ex = hack.exercises[0];
  const passed = Boolean(ex && progress.exercises[ex.id]);
  const [finished, setFinished] = useState(false);
  useEffect(() => { if (passed) markLesson(hack.slug, true); }, [passed, hack.slug]);
  const next = lessonsOf('js').find((l) => l.number === hack.after + 1);

  return (
    <article className="lesson topic hack-page">
      <header className="topic-bar">
        <div className="wrap topic-bar-grid">
          <div className="topic-pick">
            <a className="topic-home" href="#learn-js" aria-label="Back to JavaScript lessons">←</a>
            <span className="topic-btn static"><span className="topic-num">💻 Hacking Task #{hack.number}</span> {hack.title}</span>
          </div>
          <nav className="topic-tabs" aria-label="Views"><span className="on">Hacking Task</span></nav>
          <span className="topic-meta">{hack.mode === 'kids' && <span className="kids-badge">Kids</span>}{passed ? '✓ Done' : `Uses Topics 1–${hack.after}`}</span>
        </div>
      </header>
      {!ex ? (
        <div className="wrap ex-empty"><h2>This Hacking Task isn't ready yet</h2></div>
      ) : finished ? (
        <div className="wrap practice-done">
          <p className="big-check" aria-hidden="true">🏆</p>
          <h2>Hacking Task #{hack.number} complete!</h2>
          <p>You put Topics 1 to {hack.after} together to build part of Robo Arena.</p>
          <div className="practice-done-actions">
            <button className="btn ghost" onClick={() => setFinished(false)}>Look at it again</button>
            <a className="btn big" href="#learn-js">Back to the topic list</a>
            {next && <a className="btn run big" href={'#' + next.slug}>Start Topic {next.number}: {next.title} →</a>}
          </div>
        </div>
      ) : (
        <div className="wrap tests">
          <TestTask key={ex.id} ex={ex} lang="js" label={`Hacking Task #${hack.number} · Robo Arena`} onContinue={() => setFinished(true)} challenge={null} />
        </div>
      )}
    </article>
  );
}
