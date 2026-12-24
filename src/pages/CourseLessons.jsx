import { useEffect } from 'react';
import { Fragment } from 'react';
import { HACKS, courseById, inMode, lessonsOf } from '../course.js';
import { useMode } from '../lib/mode.js';
import { setCourse } from '../lib/course-choice.js';
import { topicState, useProgress } from '../lib/progress.js';
import HowStrip from '../components/HowStrip.jsx';

const fmtTime = (t) => `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;

// The list of lessons for one course (#learn-html, #learn-css, #learn-js).
export default function CourseLessons({ courseId }) {
  const progress = useProgress();
  const mode = useMode();
  const course = courseById[courseId];
  const unit = course.unit || 'Topic';
  const isProject = courseId === 'projects';
  useEffect(() => { setCourse(courseId); }, [courseId]);
  const lessons = lessonsOf(courseId).map((l) => inMode(l, mode));
  const done = lessons.filter((l) => progress.lessons[l.slug]).length;
  const next = lessons.find((l) => !progress.lessons[l.slug]) || lessons[0];

  return (
    <>
      <section className={'course-hero ' + courseId}>
        <div className="wrap course-hero-grid">
          <div>
            <p className="crumb"><a href="#">← Home</a></p>
            <h1>{course.name} course</h1>
            <p className="lede">{course.blurb}</p>
            {!course.soon && (
              <div className="progress-row">
                <span className="progress-track"><span className="progress-fill" style={{ width: (lessons.length ? (done / lessons.length) * 100 : 0) + '%' }} /></span>
                <span>{done} of {lessons.length} {isProject ? 'projects' : 'topics'} done</span>
              </div>
            )}
          </div>
          <div className="course-hero-cta">
            {!course.soon && next && (
              <a className="btn big run" href={'#' + next.slug}>{done ? `Continue: ${unit} ${next.number}` : `Start ${unit} 1`} →</a>
            )}
            <a className="btn ghost" href="#get-ready">New here? Getting ready</a>
          </div>
        </div>
      </section>

      <HowStrip projects={isProject} />

      <section className="course wrap" aria-label={course.name + ' lessons'}>
        {course.soon ? (
          <div className="soon-box">
            <h2>The {course.name} course is on its way</h2>
            <p>{course.blurb} While you wait, get ready by finishing the other courses: the projects use everything from them.</p>
            <a className="btn run big" href="#learn-js">Go to the JavaScript course</a>
          </div>
        ) : (
          course.stages.map((s) => (
            <div key={s.id} className="stage">
              <div className="stage-head">
                <h2>Stage {s.id}: {s.name}</h2>
                <p>{s.blurb}</p>
              </div>
              {isProject ? (
                <ol className="lesson-grid">
                  {lessons.filter((l) => l.number >= s.from && l.number <= s.to).map((l) => (
                    <li key={l.slug}>
                      <a className={'lesson-tile' + (progress.lessons[l.slug] ? ' done' : '')} href={'#' + l.slug}>
                        <img src={l.thumb} alt="" loading="lazy" />
                        <span className="tile-num">{progress.lessons[l.slug] ? '✓' : l.number}</span>
                        <span className="tile-body">
                          <strong>{l.title}</strong>
                          <span className={'tag ' + l.status}>{l.minutes ? 'About ' + l.minutes + ' min' : 'Project'}</span>
                          {l.exercises.length > 0 && <span className="tile-ex">{l.exerciseIds.filter((id) => progress.exercises[id]).length}/{l.exercises.length} milestones</span>}
                        </span>
                      </a>
                    </li>
                  ))}
                </ol>
              ) : (
                <ol className="topic-rows">
                  {lessons.filter((l) => l.number >= s.from && l.number <= s.to).map((l) => {
                    const st = topicState(progress, l);
                    const best = progress.challenges?.[l.exercises[l.exercises.length - 1]?.id]?.best;
                    const state = st.finished ? `Topic done${best != null ? ` · challenge time ${fmtTime(best)}` : ''}`
                      : st.allParts ? `Lessons done · Test knowledge ${st.exDone}/${st.exTotal}`
                      : st.started ? `Lesson ${st.current + 1} of ${l.parts.length}`
                      : `${l.parts.length} lessons · ${l.exercises.length} tests`;
                    const hacks = courseId === 'js' ? HACKS.filter((h) => h.after === l.number).map((h) => inMode(h, mode)) : [];
                    return (
                      <Fragment key={l.slug}>
                      <li className={'trow' + (st.finished ? ' done' : st.started ? ' started' : '')}>
                        {st.finished && <span className="trow-ribbon" aria-label="Done">✓</span>}
                        <span className="trow-num" aria-hidden="true">{String(l.number).padStart(2, '0')}</span>
                        <div className="trow-text">
                          <h3><a href={'#' + l.slug}>{l.title}</a></h3>
                          {l.tagline && <p>{l.tagline}</p>}
                          <span className="trow-state">{state}</span>
                          {st.started && !st.finished && !st.allParts && (
                            <span className="trow-bar" aria-hidden="true"><span style={{ width: (st.partsDone / l.parts.length) * 100 + '%' }} /></span>
                          )}
                        </div>
                        <div className="trow-actions">
                          {st.finished ? (
                            <>
                              <a className="btn" href={'#' + l.slug + '-l1'}>📖 Review lessons</a>
                              <a className="btn" href={'#' + l.slug + '-exercises'}>›_ Review exercises</a>
                            </>
                          ) : st.allParts ? (
                            <>
                              <a className="btn" href={'#' + l.slug + '-l1'}>📖 Review lessons</a>
                              <a className="btn run" href={'#' + l.slug + '-exercises'}>›_ Test knowledge</a>
                            </>
                          ) : (
                            <a className="btn run" href={'#' + l.slug}>📖 Learn &amp; Practice</a>
                          )}
                        </div>
                      </li>
                      {hacks.map((h) => {
                        const done = Boolean(progress.lessons[h.slug]);
                        return (
                          <li key={h.slug} className={'trow hack' + (done ? ' done' : '')}>
                            {done && <span className="trow-ribbon" aria-label="Done">✓</span>}
                            <span className="trow-num trow-icon" aria-hidden="true">
                              <svg viewBox="0 0 48 36" width="52" height="40" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"><rect x="7" y="3" width="34" height="23" rx="2.5" /><path d="M2 31h44l-3 3H5z" /><path d="M21 7h6" strokeLinecap="round" /></svg>
                            </span>
                            <div className="trow-text">
                              <h3><a href={'#' + h.slug}>Hacking Task #{h.number}: {h.title}</a></h3>
                              {h.tagline && <p>{h.tagline}</p>}
                              <span className="trow-state">{done ? 'Challenge done' : `A bigger challenge using Topics 1–${h.after}`}</span>
                            </div>
                            <div className="trow-actions">
                              {done
                                ? <a className="btn" href={'#' + h.slug}>›_ Review challenge</a>
                                : <a className="btn run" href={'#' + h.slug}>›_ Take challenge</a>}
                            </div>
                          </li>
                        );
                      })}
                      </Fragment>
                    );
                  })}
                </ol>
              )}
            </div>
          ))
        )}
      </section>
    </>
  );
}
