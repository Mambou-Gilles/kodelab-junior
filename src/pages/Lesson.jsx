import { useEffect, useState } from 'react';
import LessonToc from '../components/LessonToc.jsx';
import { marked } from 'marked';
import { courseById, lessonsOf } from '../course.js';
import { setCourse } from '../lib/course-choice.js';
import Example from '../components/Example.jsx';
import Video from '../components/Video.jsx';
import Task from '../components/Task.jsx';
import Markdown from '../components/Markdown.jsx';
import ExercisesView from '../components/ExercisesView.jsx';
import ProjectWorkspace from '../components/ProjectWorkspace.jsx';
import { markLesson, useProgress } from '../lib/progress.js';
import { setMode } from '../lib/mode.js';

export default function Lesson({ lesson, tab = 'lesson' }) {
  const progress = useProgress();
  const [zoom, setZoom] = useState(false);
  const [noCard, setNoCard] = useState(false);
  const LESSONS = lessonsOf(lesson.course);
  const courseName = courseById[lesson.course].name;
  const isProject = lesson.course === 'projects';
  const unit = courseById[lesson.course].unit || 'Topic';
  const i = LESSONS.findIndex((l) => l.slug === lesson.slug);
  useEffect(() => { setCourse(lesson.course); }, [lesson.course]);
  const prev = LESSONS[i - 1];
  const next = LESSONS[i + 1];
  const done = Boolean(progress.lessons[lesson.slug]);
  const headings = lesson.blocks.filter((b) => b.type === 'heading');
  const exTotal = lesson.exercises.length;
  const exDone = lesson.exerciseIds.filter((id) => progress.exercises[id]).length;

  useEffect(() => {
    if (!zoom) return;
    const onKey = (e) => e.key === 'Escape' && setZoom(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [zoom]);

  const jump = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <article className="lesson">
      <header className={'lesson-hero' + (tab === 'exercises' ? ' compact' : '')}>
        <div className="wrap lesson-hero-grid">
          <div>
            <p className="crumb"><a className="back-link" href={'#learn-' + lesson.course}>← Back to {courseName} lessons</a><span>{isProject ? `Project ${lesson.number} of ${LESSONS.length}` : `${courseName} Topic ${lesson.number} of ${LESSONS.length}`}</span></p>
            <h1>{lesson.title}</h1>
            {lesson.tagline && tab !== 'exercises' && <p className="lede">{lesson.tagline}</p>}
            <p className="meta">
              {lesson.mode === 'kids' && <span className="kids-badge">Kids version</span>}
              {lesson.status === 'full' ? 'Full lesson' : 'Card and example (full lesson coming soon)'}
              {lesson.minutes && ` · about ${lesson.minutes} minutes`}
            </p>
            <nav className="tabs" aria-label="Lesson sections">
              <a href={'#' + lesson.slug} className={tab === 'lesson' ? 'on' : ''} aria-current={tab === 'lesson' ? 'page' : undefined}>{isProject ? 'Brief' : 'Lesson'}</a>
              <a href={'#' + lesson.slug + '-exercises'} className={tab === 'exercises' ? 'on' : ''} aria-current={tab === 'exercises' ? 'page' : undefined}>
                {isProject ? 'Build' : 'Exercises'} {exTotal > 0 && <span className="count">{exDone}/{exTotal}</span>}
              </a>
            </nav>
          </div>
          {tab !== 'exercises' && !noCard && <button className="card-btn" onClick={() => setZoom(true)} aria-label={`Enlarge the ${unit} ${lesson.number} card`}>
            <img src={lesson.card} alt={`Picture card for ${unit} ${lesson.number}: ${lesson.title}`} onError={() => setNoCard(true)} />
            <span>Tap to enlarge</span>
          </button>}
        </div>
      </header>

      {tab === 'exercises' ? (
        isProject ? <ProjectWorkspace lesson={lesson} next={next} /> : <ExercisesView lesson={lesson} next={next} />
      ) : (
        <div className={'wrap lesson-layout' + (headings.length > 0 ? '' : ' no-toc')}>
        {headings.length > 0 && <LessonToc headings={headings} onJump={jump} />}
        <div className="lesson-body">
          {headings.length > 0 && (
            <nav className="toc" aria-label="On this page">
              {headings.map((h) => (
                <button key={h.id} onClick={() => jump(h.id)} dangerouslySetInnerHTML={{ __html: marked.parseInline(h.text) }} />
              ))}
            </nav>
          )}
          {lesson.blocks.map((b, k) => {
            if (b.type === 'task') {
              const section = lesson.blocks.slice(0, k).reverse().find((x) => x.type === 'heading');
              return <Task key={k} {...b} id={lesson.idPrefix + ':try' + b.number} label="Your turn"
                revise={section ? { id: section.id, text: 'Read "' + section.text.replace(/[`*]/g, '') + '" again' } : null} />;
            }
            if (b.type === 'heading') return <h2 key={k} id={b.id} dangerouslySetInnerHTML={{ __html: marked.parseInline(b.text) }} />;
            if (b.type === 'html') return <Markdown key={k} html={b.html} />;
            if (b.type === 'example') return <Example key={k} code={b.code} html={b.html} lang={b.lang} />;
            if (b.type === 'video') return <Video key={k} src={b.src} title={b.title} minutes={b.minutes} />;
            return null;
          })}

          {lesson.mode === 'kids' && lesson.kids && (
            <div className="go-deeper">
              <div>
                <h2>Want more?</h2>
                <p>The Coder version of this lesson explains everything in more detail, with extra examples and 10 exercises.</p>
              </div>
              <button className="btn ghost big" onClick={() => setMode('coder')}>Switch to Coder</button>
            </div>
          )}
          {exTotal > 0 ? (
            <div className="practice-cta">
              <div>
                <h2>{isProject ? 'Ready to build?' : 'Ready to practise?'}</h2>
                <p>{isProject ? `${exTotal} milestones. Each one adds to your project and unlocks the next.` : `${exTotal} exercises, from warm-up to challenge. Each one unlocks when you pass the one before.`} {exDone > 0 && `You've done ${exDone} so far.`}</p>
              </div>
              <a className="btn run big" href={'#' + lesson.slug + '-exercises'}>{isProject ? (exDone ? 'Continue building' : 'Start building') : (exDone ? 'Continue the exercises' : 'Start the exercises')} →</a>
            </div>
          ) : (
            <div className={'finish' + (done ? ' is-done' : '')}>
              {done ? (
                <>
                  <p><strong>You finished Topic {lesson.number}.</strong> {next ? `Next up: ${next.title}.` : 'That was the last topic!'}</p>
                  <button className="btn ghost" onClick={() => markLesson(lesson.slug, false)}>Mark as not done</button>
                </>
              ) : (
                <>
                  <p>Finished reading and trying things out?</p>
                  <button className="btn run" onClick={() => markLesson(lesson.slug, true)}>Mark Topic {lesson.number} as done</button>
                </>
              )}
            </div>
          )}

          <nav className="pager" aria-label="Lesson navigation">
            {prev ? <a href={'#' + prev.slug} className="pg prev"><span>← {unit} {prev.number}</span>{prev.title}</a> : <span />}
            {next ? <a href={'#' + next.slug} className="pg next"><span>{unit} {next.number} →</span>{next.title}</a> : <span />}
          </nav>
          <p className="back-bottom"><a className="back-link" href={'#learn-' + lesson.course}>← Back to all {courseName} lessons</a></p>
        </div>
        </div>
      )}

      {zoom && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Card" onClick={() => setZoom(false)}>
          <img src={lesson.card} alt={`Picture card for Topic ${lesson.number}: ${lesson.title}`} />
          <button className="btn ghost close" onClick={() => setZoom(false)}>Close</button>
        </div>
      )}
    </article>
  );
}
