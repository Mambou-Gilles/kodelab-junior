import { COURSES, courseById, inMode, lessonsOf } from '../course.js';
import { useMode } from '../lib/mode.js';
import { setCourse, useCourse } from '../lib/course-choice.js';
import { useProgress } from '../lib/progress.js';

// All Test knowledge tests in one place: progress per topic and a shortcut to the next unsolved one.
export default function ExercisesHub() {
  const progress = useProgress();
  const mode = useMode();
  const courseId = useCourse();
  const course = courseById[courseId];
  const LESSONS = lessonsOf(courseId).map((l) => inMode(l, mode));
  const STAGES = course.stages;
  const ready = LESSONS.filter((l) => l.exercises.length > 0);
  const solved = (l) => l.exerciseIds.filter((id) => progress.exercises[id]).length;
  const total = ready.reduce((n, l) => n + l.exercises.length, 0);
  const done = ready.reduce((n, l) => n + solved(l), 0);
  const nextLesson = ready.find((l) => solved(l) < l.exercises.length);

  return (
    <section className="hub wrap">
      <div className="hub-head">
        <div>
          <h1>Exercises</h1>
          <p className="lede">
            Every topic ends with <strong>Test knowledge</strong>: {mode === 'kids' ? 'short coding tests' : 'coding tests, from warm-up to a timed challenge'}. They open when you finish the topic's lessons, and each test unlocks when you pass the one before.
            {' '}You're in <strong>{mode === 'kids' ? 'Kids' : 'Coder'}</strong> mode, and each mode keeps its own progress.
          </p>
          <div className="progress">
            <div className="progress-track"><div className="progress-fill" style={{ width: (total ? (done / total) * 100 : 0) + '%' }} /></div>
            <span>{done} of {total} tests passed</span>
          </div>
        </div>
        {nextLesson && (
          <a className="btn big run" href={'#' + nextLesson.slug + '-exercises'}>
            {done ? 'Continue' : 'Start'}: {course.name} Topic {nextLesson.number} →
          </a>
        )}
      </div>

      <div className="course-tabs" role="tablist" aria-label="Courses">
        {COURSES.map((c) => (
          <button key={c.id} role="tab" aria-selected={c.id === courseId} className={c.id === courseId ? 'on' : ''} onClick={() => setCourse(c.id)}>
            {c.name}{c.soon ? ' (soon)' : ''}
          </button>
        ))}
      </div>

      {course.soon && <p className="soon-line">Exercises for {course.name} will appear here when the course is ready.</p>}

      {STAGES.map((s) => (
        <div key={s.id} className="hub-stage">
          <h2>{course.name} Stage {s.id}: {s.name}</h2>
          <ol className="hub-list">
            {LESSONS.filter((l) => l.number >= s.from && l.number <= s.to).map((l) => {
              const n = solved(l);
              const count = l.exercises.length;
              const state = !count ? 'soon' : n === count ? 'done' : n ? 'going' : 'new';
              const inner = (
                <>
                  <span className="hub-num">{state === 'done' ? '✓' : l.number}</span>
                  <span className="hub-title">{l.title}</span>
                  {count ? (
                    <span className="hub-meter">
                      <span className="progress-track"><span className="progress-fill" style={{ width: (n / count) * 100 + '%' }} /></span>
                      <span>{n}/{count}</span>
                    </span>
                  ) : (
                    <span className="hub-soon">Coming soon</span>
                  )}
                </>
              );
              return (
                <li key={l.slug}>
                  {count ? <a className={'hub-row ' + state} href={'#' + l.slug + '-exercises'}>{inner}</a> : <div className={'hub-row ' + state}>{inner}</div>}
                </li>
              );
            })}
          </ol>
        </div>
      ))}
    </section>
  );
}
