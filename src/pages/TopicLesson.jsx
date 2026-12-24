import { useEffect, useRef, useState } from 'react';
import { marked } from 'marked';
import { courseById, lessonsOf } from '../course.js';
import { setCourse } from '../lib/course-choice.js';
import Example from '../components/Example.jsx';
import Task from '../components/Task.jsx';
import Markdown from '../components/Markdown.jsx';
import Quiz from '../components/Quiz.jsx';
import TestView from '../components/TestView.jsx';
import { markRead, topicState, useProgress } from '../lib/progress.js';
import { setMode } from '../lib/mode.js';

export const QUIZ_LANG = { js: 'js', html: 'html', css: 'css', git: 'git', a11y: 'html' };
const plain = (s) => s.replace(/[`*]/g, '');

// A topic, one lesson part at a time. Each part has Learn (text and examples) and Practice (questions and
// Your turn tasks). The next part unlocks when the practice is done; Test knowledge unlocks after the last part.
// view: 'learn', 'practice' or 'test'.
export default function TopicLesson({ lesson, part: partNo, view = 'learn' }) {
  const progress = useProgress();
  const st = topicState(progress, lesson);
  const LESSONS = lessonsOf(lesson.course);
  const course = courseById[lesson.course];
  const i = LESSONS.findIndex((l) => l.slug === lesson.slug);
  const next = LESSONS[i + 1];
  const parts = lesson.parts;
  const n = Math.min(Math.max(1, partNo || st.current + 1), parts.length);
  const part = parts[n - 1];
  const locked = !st.open[n - 1];
  const base = '#' + lesson.slug;
  const href = (k, v = 'learn') => base + '-l' + k + (v === 'practice' ? '-practice' : '');
  const testsOpen = st.allParts || st.finished;
  const [menu, setMenu] = useState(false);
  const [zoom, setZoom] = useState(false);
  const [noCard, setNoCard] = useState(false);
  const menuBox = useRef(null);
  useEffect(() => { setCourse(lesson.course); }, [lesson.course]);
  useEffect(() => {
    if (!menu) return;
    const close = (e) => { if (!menuBox.current?.contains(e.target)) setMenu(false); };
    const key = (e) => e.key === 'Escape' && setMenu(false);
    document.addEventListener('pointerdown', close); document.addEventListener('keydown', key);
    return () => { document.removeEventListener('pointerdown', close); document.removeEventListener('keydown', key); };
  }, [menu]);

  const header = (
    <header className="topic-bar">
      <div className="wrap topic-bar-grid">
        <div className="topic-pick" ref={menuBox}>
          <a className="topic-home" href={'#learn-' + lesson.course} aria-label={'Back to ' + course.name + ' lessons'}>←</a>
          <button className="topic-btn" aria-expanded={menu} aria-haspopup="true" onClick={() => setMenu(!menu)}>
            <span className="topic-num">{course.name} {lesson.number}</span> {lesson.title} <span aria-hidden="true" className="caret">▾</span>
          </button>
          {menu && (
            <div className="topic-menu" role="menu">
              {parts.map((p, k) => (
                st.open[k]
                  ? <a key={p.id} role="menuitem" href={href(k + 1)} className={'tm-item' + (view !== 'test' && k + 1 === n ? ' on' : '') + (st.done[k] ? ' done' : '')} onClick={() => setMenu(false)}>
                      <span className="tm-dot">{st.done[k] ? '✓' : k + 1}</span><span dangerouslySetInnerHTML={{ __html: marked.parseInline(p.title || lesson.title) }} />
                    </a>
                  : <span key={p.id} className="tm-item locked" role="menuitem" aria-disabled="true"><span className="tm-dot">🔒</span><span dangerouslySetInnerHTML={{ __html: marked.parseInline(p.title || lesson.title) }} /></span>
              ))}
              {st.exTotal > 0 && (testsOpen
                ? <a role="menuitem" href={base + '-exercises'} className={'tm-item test' + (view === 'test' ? ' on' : '') + (st.finished ? ' done' : '')} onClick={() => setMenu(false)}><span className="tm-dot">{st.finished ? '✓' : '★'}</span>Test knowledge</a>
                : <span className="tm-item test locked" aria-disabled="true"><span className="tm-dot">🔒</span>Test knowledge</span>)}
            </div>
          )}
        </div>
        <nav className="topic-tabs" aria-label="Lesson views">
          {view === 'test' ? <span className="on">Test knowledge</span> : (
            <>
              <a href={href(n)} className={view === 'learn' ? 'on' : ''} aria-current={view === 'learn' ? 'page' : undefined}>Learn</a>
              {part.items.length > 0 && <a href={href(n, 'practice')} className={view === 'practice' ? 'on' : ''} aria-current={view === 'practice' ? 'page' : undefined}>Practice</a>}
            </>
          )}
        </nav>
        <span className="topic-meta">{lesson.mode === 'kids' && <span className="kids-badge">Kids</span>}{view === 'test' ? `${st.exDone}/${st.exTotal} passed` : `Lesson ${n} of ${parts.length}`}</span>
      </div>
      <div className="topic-progress" aria-hidden="true"><span style={{ width: ((st.partsDone + st.exDone) / Math.max(1, parts.length + st.exTotal)) * 100 + '%' }} /></div>
    </header>
  );

  if (view === 'test') {
    return (
      <article className="lesson topic">
        {header}
        {testsOpen ? <TestView lesson={lesson} next={next} lang={QUIZ_LANG[lesson.course]} />
          : <Locked text="Test knowledge opens when you finish the practice in every lesson of this topic." to={href(st.current + 1)} label={`Go to Lesson ${st.current + 1}`} />}
      </article>
    );
  }

  if (locked) {
    return (
      <article className="lesson topic">
        {header}
        <Locked text={`Lesson ${n} opens when you finish the practice for Lesson ${n - 1}.`} to={href(st.current + 1, 'practice')} label={`Go to Lesson ${st.current + 1}`} />
      </article>
    );
  }

  // What comes after this part: its practice, the next part, or Test knowledge.
  const after = n < parts.length ? { href: href(n + 1), text: `Next: Lesson ${n + 1}` } : st.exTotal ? { href: base + '-exercises', text: 'Test knowledge' } : null;
  const finishRead = () => { if (!part.items.length) markRead(part.id); };

  return (
    <article className="lesson topic">
      {header}
      {view === 'learn' ? (
        <div className="wrap topic-learn">
          {n === 1 && (
            <div className="topic-intro">
              <div>
                <p className="crumb"><span>{course.name} · Topic {lesson.number} of {LESSONS.length}</span></p>
                <h1>{lesson.title}</h1>
                {lesson.tagline && <p className="lede">{lesson.tagline}</p>}
                <p className="meta">{parts.length} short lessons, each with practice{st.exTotal ? `, then ${st.exTotal} coding tests` : ''}{lesson.minutes && ` · about ${lesson.minutes} minutes`}</p>
              </div>
              {!noCard && <button className="card-btn" onClick={() => setZoom(true)} aria-label={`Enlarge the Topic ${lesson.number} card`}>
                <img src={lesson.card} alt={`Picture card for Topic ${lesson.number}: ${lesson.title}`} onError={() => setNoCard(true)} />
                <span>Tap to enlarge</span>
              </button>}
            </div>
          )}
          <div className="topic-text">
            <p className="part-label">Lesson {n} of {parts.length}</p>
            {part.title && <h2 id={part.id.split(':').pop()} dangerouslySetInnerHTML={{ __html: marked.parseInline(part.title) }} />}
            {part.learn.map((b, k) => {
              if (b.type === 'heading') return <h2 key={k} dangerouslySetInnerHTML={{ __html: marked.parseInline(b.text) }} />;
              if (b.type === 'html') return <Markdown key={k} html={b.html} />;
              if (b.type === 'example') return <Example key={k} code={b.code} html={b.html} lang={b.lang} />;
              return null;
            })}
            {n === parts.length && lesson.mode === 'kids' && lesson.kids && (
              <div className="go-deeper">
                <div><h2>Want more?</h2><p>The Coder version explains everything in more detail, with extra examples and more tests.</p></div>
                <button className="btn ghost big" onClick={() => setMode('coder')}>Switch to Coder</button>
              </div>
            )}
          </div>
          <div className="step-bar">
            <span>Lesson {n}/{parts.length}{st.done[n - 1] && <span className="step-done"> · ✓ practice done</span>}</span>
            <span className="step-actions">
              {n > 1 && <a className="btn ghost" href={href(n - 1)}>← Lesson {n - 1}</a>}
              {part.items.length > 0
                ? <a className="btn run" href={href(n, 'practice')}>{st.done[n - 1] ? 'Review practice' : 'Practise this lesson'} →</a>
                : after && <a className="btn run" href={after.href} onClick={finishRead}>{after.text} →</a>}
              {part.items.length > 0 && st.done[n - 1] && after && <a className="btn" href={after.href}>{after.text} →</a>}
            </span>
          </div>
        </div>
      ) : (
        <Practice key={part.id} part={part} n={n} total={parts.length} lang={QUIZ_LANG[lesson.course]} learnHref={href(n)} after={after} done={st.done[n - 1]} />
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

function Locked({ text, to, label }) {
  return (
    <div className="wrap topic-locked">
      <p className="lock-icon" aria-hidden="true">🔒</p>
      <h2>Not yet!</h2>
      <p>{text}</p>
      <a className="btn run big" href={to}>{label} →</a>
    </div>
  );
}

// The practice for one lesson part: one question or task at a time, like a short quiz.
function Practice({ part, n, total, lang, learnHref, after, done }) {
  const progress = useProgress();
  const items = part.items;
  const first = items.findIndex((it) => !progress.exercises[it.id]);
  const [k, setK] = useState(first === -1 ? 0 : first);
  const [finished, setFinished] = useState(false);
  const item = items[k];
  const solved = Boolean(progress.exercises[item.id]);
  const goNext = () => { if (k < items.length - 1) setK(k + 1); else setFinished(true); };

  if (finished) {
    return (
      <div className="wrap practice-done">
        <p className="big-check" aria-hidden="true">🎉</p>
        <h2>Lesson {n} practice done!</h2>
        <p>{n < total ? 'The next lesson is open.' : 'You finished every lesson. Time to test what you know!'}</p>
        <div className="practice-done-actions">
          <button className="btn ghost" onClick={() => { setFinished(false); setK(0); }}>Review the questions</button>
          {after && <a className="btn run big" href={after.href}>{after.text} →</a>}
        </div>
      </div>
    );
  }

  return (
    <div className="wrap practice">
      <ol className="practice-dots" aria-label="Questions">
        {items.map((it, j) => {
          const ok = Boolean(progress.exercises[it.id]);
          const canGo = ok || j === 0 || progress.exercises[items[j - 1].id];
          return (
            <li key={it.id}>
              <button className={'pdot' + (ok ? ' done' : '') + (j === k ? ' on' : '')} disabled={!canGo} onClick={() => setK(j)} aria-label={`Question ${j + 1}${ok ? ', done' : ''}`}>{ok ? '✓' : j + 1}</button>
            </li>
          );
        })}
      </ol>
      {item.type === 'quiz'
        ? <Quiz key={item.id} item={item} lang={lang} onContinue={goNext} continueLabel={k < items.length - 1 ? 'Continue' : 'Finish'} />
        : (
          <>
            <Task key={item.id} {...item} label="Your turn" revise={{ href: learnHref, text: `Read Lesson ${n} again` }} />
            {solved && <div className="quiz-bar standalone"><p className="quiz-msg good">✓ Good job!</p><button className="btn run" onClick={goNext}>{k < items.length - 1 ? 'Continue' : 'Finish'} →</button></div>}
          </>
        )}
      <div className="step-bar">
        <span>Exercise {k + 1}/{items.length} · Lesson {n}/{total}</span>
        <span className="step-actions">
          <a className="btn ghost" href={learnHref}>← Back to Learn</a>
          {done && after && <a className="btn" href={after.href}>{after.text} →</a>}
        </span>
      </div>
    </div>
  );
}
