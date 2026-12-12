import { LESSONS as ALL, STAGES, inMode } from '../course.js';
import { setMode, useMode } from '../lib/mode.js';
import { useProgress } from '../lib/progress.js';

export default function Home() {
  const progress = useProgress();
  const mode = useMode();
  const LESSONS = ALL.map((l) => inMode(l, mode));
  const doneCount = LESSONS.filter((l) => progress.lessons[l.slug]).length;
  const next = LESSONS.find((l) => !progress.lessons[l.slug]) || LESSONS[0];
  const pct = Math.round((doneCount / LESSONS.length) * 100);
  const started = doneCount > 0;

  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <h1>Learn JavaScript one picture at a time</h1>
          <p className="lede">
            21 short lessons, from your first line of code to your own game. Every lesson starts with a
            picture card, then explains it properly, lets you run the code right on the page, and checks your practice.
          </p>
          <div className="hero-cta">
            <a className="btn big run" href={'#' + next.slug}>
              {started ? `Continue: Topic ${next.number}` : 'Start Topic 1'}
            </a>
            <a className="btn big ghost" href="#playground">Open the playground</a>
          </div>
          <div className="who" role="group" aria-label="Choose your level">
            <span>I'm learning as a</span>
            <button className={mode === 'kids' ? 'on' : ''} aria-pressed={mode === 'kids'} onClick={() => setMode('kids')}>
              <strong>Kid</strong><small>Short, simple lessons</small>
            </button>
            <button className={mode === 'coder' ? 'on' : ''} aria-pressed={mode === 'coder'} onClick={() => setMode('coder')}>
              <strong>Coder</strong><small>Full detail, more practice</small>
            </button>
          </div>
          <div className="progress" aria-label={`Progress: ${doneCount} of ${LESSONS.length} lessons done`}>
            <div className="progress-track"><div className="progress-fill" style={{ width: pct + '%' }} /></div>
            <span>{doneCount} of {LESSONS.length} lessons done</span>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <img src={LESSONS[7]?.thumb} alt="" className="fan f1" />
          <img src={LESSONS[1]?.thumb} alt="" className="fan f2" />
          <img src={LESSONS[19]?.thumb} alt="" className="fan f3" />
        </div>
      </section>

      <section className="how">
        <div className="wrap how-grid">
          {[
            ['Look', 'A picture card shows the big idea at a glance.'],
            ['Understand', 'Plain-English explanations go deeper than the card.'],
            ['Try', 'After each example, type your own version and check it.'],
            ['Practise', 'Exercises for every topic, checked instantly, unlocking one by one.'],
          ].map(([h, p], i) => (
            <div key={h} className="how-item">
              <span className="how-step">{i + 1}</span>
              <h2>{h}</h2>
              <p>{p}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="course wrap">
        {STAGES.map((s) => (
          <div key={s.id} className="stage">
            <div className="stage-head">
              <h2>Stage {s.id}: {s.name}</h2>
              <p>{s.blurb}</p>
            </div>
            <ol className="lesson-grid">
              {LESSONS.filter((l) => l.number >= s.from && l.number <= s.to).map((l) => (
                <li key={l.slug}>
                  <a className={'lesson-tile' + (progress.lessons[l.slug] ? ' done' : '')} href={'#' + l.slug}>
                    <img src={l.thumb} alt="" loading="lazy" />
                    <span className="tile-num">{progress.lessons[l.slug] ? '✓' : l.number}</span>
                    <span className="tile-body">
                      <strong>{l.title}</strong>
                      <span className={'tag ' + l.status}>{l.status === 'full' ? 'Full lesson' : 'Card + example'}</span>
                      {l.exercises.length > 0 && (
                        <span className="tile-ex">
                          {l.exerciseIds.filter((id) => progress.exercises[id]).length}/{l.exercises.length} exercises
                        </span>
                      )}
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </section>
    </>
  );
}
