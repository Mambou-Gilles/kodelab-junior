import { COURSES, bySlug, courseById, inMode, lessonsOf } from '../course.js';
import { setMode, useMode } from '../lib/mode.js';
import { setCourse, useCourse } from '../lib/course-choice.js';
import { useProgress } from '../lib/progress.js';

export default function Home() {
  const progress = useProgress();
  const mode = useMode();
  const courseId = useCourse();
  const course = courseById[courseId];
  const lessons = lessonsOf(courseId).map((l) => inMode(l, mode));
  const doneIn = (id) => lessonsOf(id).filter((l) => progress.lessons[l.slug]).length;
  const next = lessons.find((l) => !progress.lessons[l.slug]) || lessons[0];
  const doneCount = doneIn(courseId);
  const fan = ['html-02-first-web-page', '08-functions', 'html-06-images'].map((s) => bySlug[s]).filter(Boolean);

  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <h1>Learn to build websites, one picture at a time</h1>
          <p className="lede">
            HTML, CSS and JavaScript in short lessons. Every lesson starts with a picture card, explains it in plain
            English, lets you write real code right on the page, and checks your practice.
          </p>
          <div className="who" role="group" aria-label="Choose your level">
            <span>I'm learning as a</span>
            <button className={mode === 'kids' ? 'on' : ''} aria-pressed={mode === 'kids'} onClick={() => setMode('kids')}>
              <strong>Kid</strong><small>Short, simple lessons</small>
            </button>
            <button className={mode === 'coder' ? 'on' : ''} aria-pressed={mode === 'coder'} onClick={() => setMode('coder')}>
              <strong>Coder</strong><small>Full detail, more practice</small>
            </button>
          </div>
          <div className="hero-cta">
            {next && (
              <a className="btn big run" href={'#' + next.slug}>
                {doneCount ? `Continue ${course.name}: Topic ${next.number}` : `Start ${course.name}`}
              </a>
            )}
            <a className="btn big ghost" href="#playground">Open the playground</a>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          {fan[1] && <img src={fan[1].thumb} alt="" className="fan f2" />}
          {fan[2] && <img src={fan[2].thumb} alt="" className="fan f3" />}
          {fan[0] && <img src={fan[0].thumb} alt="" className="fan f1" />}
        </div>
      </section>

      <section className="courses-band">
        <div className="wrap">
          <h2>Choose what to learn</h2>
          <p>Start anywhere. Most people begin with HTML, but you can jump between courses whenever you like.</p>
          <div className="course-picker" role="tablist" aria-label="Courses">
            {COURSES.map((c) => {
              const total = lessonsOf(c.id).length;
              const done = doneIn(c.id);
              return (
                <button
                  key={c.id}
                  role="tab"
                  aria-selected={c.id === courseId}
                  className={'course-card ' + c.id + (c.id === courseId ? ' on' : '') + (c.soon ? ' soon' : '')}
                  onClick={() => setCourse(c.id)}
                >
                  <span className="course-name">{c.name}</span>
                  <span className="course-blurb">{c.blurb}</span>
                  {c.soon ? (
                    <span className="course-meta">Coming soon</span>
                  ) : (
                    <span className="course-meta">
                      <span className="progress-track"><span className="progress-fill" style={{ width: (total ? (done / total) * 100 : 0) + '%' }} /></span>
                      {done} of {total} lessons done
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="course wrap" aria-label={course.name + ' lessons'}>
        {course.soon ? (
          <div className="soon-box">
            <h2>The {course.name} course is on its way</h2>
            <p>{course.blurb} For a taste of CSS right now, finish with HTML Topic 15: What Next: Meet CSS.</p>
            {bySlug['html-15-meet-css'] && (
              <a className="btn run big" href="#html-15-meet-css">Open HTML Topic 15</a>
            )}
          </div>
        ) : (
          course.stages.map((s) => (
            <div key={s.id} className="stage">
              <div className="stage-head">
                <h2>{course.name} Stage {s.id}: {s.name}</h2>
                <p>{s.blurb}</p>
              </div>
              <ol className="lesson-grid">
                {lessons.filter((l) => l.number >= s.from && l.number <= s.to).map((l) => (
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
          ))
        )}
      </section>

      <section className="how">
        <div className="wrap how-grid">
          {[
            ['Look', 'A picture card shows the big idea at a glance.'],
            ['Understand', 'Plain-English explanations go deeper than the card.'],
            ['Try', 'After each example, write your own version and check it.'],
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
    </>
  );
}
