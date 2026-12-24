import { COURSES, bySlug, lessonsOf } from '../course.js';
import { setMode, useMode } from '../lib/mode.js';
import { useCourse } from '../lib/course-choice.js';
import { useProgress } from '../lib/progress.js';
import HowStrip from '../components/HowStrip.jsx';

const MAKES = {
  html: ['A page about you', 'Picture galleries and tables', 'Sign-up forms', 'Your first website'],
  css: ['Colours and fonts', 'Spacing and borders', 'Layouts that fit phones', 'Animations'],
  js: ['Buttons that do things', 'Quizzes and to-do lists', 'Live data from the internet', 'Your own clicker game'],
  git: ['Save points for your projects', 'Branches to try ideas', 'Your code on GitHub', 'Your website online'],
  a11y: ['Pages that work with a keyboard', 'Good alt text and labels', 'Colours everyone can read', 'Your accessibility checklist'],
  projects: ['A profile page', 'A quiz and a to-do app', 'A weather app with live data', 'Your own game and portfolio'],
};

// The welcome page: what Kodelab Junior is, what you'll learn, and what you need.
export default function Home() {
  const progress = useProgress();
  const mode = useMode();
  const courseId = useCourse();
  const doneIn = (id) => lessonsOf(id).filter((l) => progress.lessons[l.slug]).length;
  const started = COURSES.some((c) => doneIn(c.id) > 0);
  const fan = ['html-02-first-web-page', '08-functions', 'html-06-images'].map((s) => bySlug[s]).filter(Boolean);

  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <h1>Learn to build websites, one picture at a time</h1>
          <p className="lede">
            Kodelab Junior is a free place to learn how websites are made, using HTML, CSS and JavaScript. Every lesson
            starts with a picture card, explains it in plain English, lets you write real code right on the page, and
            checks your practice. No account, no cost, just learning.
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
            <a className="btn big run" href={'#learn-' + (started ? courseId : 'html')}>{started ? 'Continue learning' : 'Start learning'} →</a>
            <a className="btn big ghost" href="#get-ready">Getting ready</a>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          {fan[1] && <img src={fan[1].thumb} alt="" className="fan f2" />}
          {fan[2] && <img src={fan[2].thumb} alt="" className="fan f3" />}
          {fan[0] && <img src={fan[0].thumb} alt="" className="fan f1" />}
        </div>
      </section>

      <HowStrip />

      <section className="wrap home-section">
        <h2>What you'll learn</h2>
        <p className="section-lede">
          A website is made of three languages that work together: HTML, CSS and JavaScript. Git &amp; GitHub help you save
          your work and put it online. You can take the courses in any order, but most people start with HTML, then CSS,
          then JavaScript, then Git &amp; GitHub. Then put it all together in Build Real Projects.
        </p>
        <div className="course-overview">
          {COURSES.map((c) => {
            const total = lessonsOf(c.id).length;
            const done = doneIn(c.id);
            return (
              <a key={c.id} href={'#learn-' + c.id} className={'overview-card ' + c.id + (c.soon ? ' soon' : '')}>
                <span className="overview-top">
                  <strong className="course-name">{c.name}</strong>
                  <span className="overview-role">{c.id === 'html' ? 'The structure' : c.id === 'css' ? 'The style' : c.id === 'git' ? 'Save and share' : c.id === 'projects' ? 'Put it all together' : c.id === 'a11y' ? 'For everyone' : 'The behaviour'}</span>
                </span>
                <span className="course-blurb">{c.blurb}</span>
                <span className="overview-makes">
                  You'll make: {MAKES[c.id].join(' · ')}
                </span>
                <span className="course-meta">
                  {c.soon ? 'Coming soon' : done ? `${done} of ${total} ${c.unit ? 'projects' : 'topics'} done →` : `${total} ${c.unit ? 'projects' : 'topics'} →`}
                </span>
              </a>
            );
          })}
        </div>
      </section>

      <section className="wrap home-section">
        <h2>Stay focused, keep your streak</h2>
        <p className="section-lede">
          Your brain learns best in short, focused bursts with small rests in between. The focus timer and your daily streak help you do that, and help you come back every day.
        </p>
        <div className="habit-grid">
          <div className="habit timer-card">
            <span className="habit-icon" aria-hidden="true">⏱</span>
            <h3>Focus timer</h3>
            <p>Press <strong>Focus</strong> at the top. Learn for 25 minutes (or 15, or 45), then rest for 5. After 4 focus blocks, take a longer 15‑minute break.</p>
            <ol className="habit-steps" aria-label="One round">
              <li className="f">Focus<small>25 min</small></li>
              <li className="b">Break<small>5 min</small></li>
              <li className="f">Focus<small>25 min</small></li>
              <li className="b">Break<small>5 min</small></li>
            </ol>
          </div>
          <div className="habit">
            <span className="habit-icon" aria-hidden="true">⭐</span>
            <h3>Earn points</h3>
            <p>You get points the first time you finish something:</p>
            <table className="habit-points">
              <tbody>
                <tr><td>Your turn task</td><td>+5</td></tr>
                <tr><td>Exercise</td><td>+10</td></tr>
                <tr><td>Focus block</td><td>+15</td></tr>
                <tr><td>Topic finished</td><td>+25</td></tr>
              </tbody>
            </table>
          </div>
          <div className="habit">
            <span className="habit-icon" aria-hidden="true">🔥</span>
            <h3>Keep your streak</h3>
            <p>Earn some points every day and your streak grows by one. Miss a day and it starts again. Pick a daily goal: 20, 30, 50 or 80 points.</p>
            <ol className="habit-week" aria-label="Example: a 4-day streak">
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((d, i) => (
                <li key={d} className={i > 0 ? 'on' : ''}><span>{i > 0 ? '🔥' : ''}</span>{d}</li>
              ))}
            </ol>
          </div>
        </div>
        <button className="btn run" onClick={() => window.dispatchEvent(new Event('jsq:open-focus'))}>⏱ Try the focus timer</button>
      </section>

      <section className="home-band">
        <div className="wrap home-cols">
          <div>
            <h2>What you need</h2>
            <ul className="needs">
              <li><strong>A computer, laptop or tablet</strong> with a web browser like Chrome, Edge, Firefox or Safari. That's all you need to start: every lesson runs right here on the page.</li>
              <li><strong>Optional: VS Code</strong>, a free code editor, if you'd like to build projects in folders on your own computer.</li>
              <li><strong>Optional: GitHub</strong>, a free website for saving and sharing your code (with a grown-up's help if you're under 13).</li>
            </ul>
            <a className="btn run" href="#get-ready">Read the Getting ready guide →</a>
          </div>
          <div>
            <h2>Learn your way</h2>
            <ul className="needs">
              <li><strong>Kids or Coder.</strong> Kids lessons are short and simple. Coder lessons go deeper, with more practice. Switch any time at the top of the page (in the ☰ menu on a phone).</li>
              <li><strong>Any course, any order.</strong> Jump between HTML, CSS and JavaScript whenever you like.</li>
              <li><strong>Your progress stays with you</strong> in this browser. There are no accounts, and we never ask for your name or email.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="wrap home-section">
        <h2>Coming later</h2>
        <div className="later">
          <div><strong>React, TypeScript and more</strong><span>The next steps once you know the basics.</span></div>
        </div>
      </section>
    </>
  );
}
