import { useEffect, useState } from 'react';
import Home from './pages/Home.jsx';
import Lesson from './pages/Lesson.jsx';
import TopicLesson from './pages/TopicLesson.jsx';
import Playground from './pages/Playground.jsx';
import ExercisesHub from './pages/ExercisesHub.jsx';
import CourseLessons from './pages/CourseLessons.jsx';
import GetReady from './pages/GetReady.jsx';
import CoursesMenu from './components/CoursesMenu.jsx';
import FocusCorner from './components/FocusCorner.jsx';
import MobileMenu, { ModeSwitch } from './components/MobileMenu.jsx';
import { bySlug, courseById, hackBySlug, inMode } from './course.js';
import HackView from './pages/HackView.jsx';
import { useMode } from './lib/mode.js';
import { ThemeToggle } from './lib/theme.jsx';

// Hash routing (#08-functions, #playground) works on any static host with no server setup.
function useRoute() {
  const read = () => decodeURIComponent(window.location.hash.replace(/^#/, ''));
  const [route, setRoute] = useState(read);
  useEffect(() => {
    const on = () => { setRoute(read()); window.scrollTo(0, 0); };
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return route;
}

export default function App() {
  const route = useRoute();
  const mode = useMode();
  let page = null;
  if (route === 'playground') page = <Playground />;
  else if (route === 'exercises') page = <ExercisesHub />;
  else if (route === 'get-ready') page = <GetReady />;
  else if (route.startsWith('learn-') && courseById[route.slice(6)]) page = <CourseLessons key={route} courseId={route.slice(6)} />;
  else {
    // Topics: #slug (where the learner is), #slug-l3 (Lesson 3, Learn), #slug-l3-practice, #slug-exercises (Test knowledge).
    // Projects keep their Brief/Build pages. #slug-all and #slug-all-exercises show the whole topic on one page (used by tools/check_lessons.py).
    const m = /^(.+?)(?:-l(\d+)(-practice)?|-(exercises)|-all(-exercises)?)?$/.exec(route);
    const h = m && hackBySlug[m[1]];
    const l = m && (bySlug[m[1]] || (h && route.startsWith(m[1] + '-all') ? h : null));
    if (l && (l.course === 'projects' || route.startsWith(m[1] + '-all')))
      page = <Lesson key={route + mode} lesson={inMode(l, mode)} tab={m[4] || m[5] ? 'exercises' : 'lesson'} />;
    else if (h && route === m[1]) page = <HackView key={route + mode} hack={inMode(h, mode)} />;
    else if (l) page = <TopicLesson key={route + mode} lesson={inMode(l, mode)} part={m[2] ? Number(m[2]) : 0} view={m[4] ? 'test' : m[3] ? 'practice' : 'learn'} />;
  }
  if (!page) page = <Home />;

  useEffect(() => {
    const l = bySlug[route.replace(/-(l\d+(-practice)?|exercises|all(-exercises)?)$/, '')];
    const hk = hackBySlug[route];
    if (hk) { document.title = `Hacking Task #${hk.number}: ${hk.title} · Kodelab Junior`; return; }
    document.title = l ? `${l.course === 'html' ? 'HTML: ' : ''}${l.title}${route.endsWith('-exercises') ? ' exercises' : ''} · Kodelab Junior` : route === 'playground' ? 'Playground · Kodelab Junior' : route === 'exercises' ? 'Exercises · Kodelab Junior' : route === 'get-ready' ? 'Getting ready · Kodelab Junior' : courseById[route.replace(/^learn-/, '')] ? `${courseById[route.slice(6)].name} lessons · Kodelab Junior` : 'Kodelab Junior';
  }, [route]);

  return (
    <>
      <header className="topbar">
        <a className="brand" href="#">
          <span className="logo" aria-hidden="true">{'{ }'}</span> Kodelab Junior
        </a>
        <nav className="main-nav" aria-label="Main">
          <a href="#" className={route === '' || route === 'home' ? 'on' : ''}>Home</a>
          <CoursesMenu route={route} />
          <a href="#exercises" className={route === 'exercises' || (route.endsWith('-exercises') && !route.startsWith('proj-')) ? 'on' : ''}>Exercises</a>
          <a href="#playground" className={route === 'playground' ? 'on' : ''}>Playground</a>
        </nav>
        <div className="topbar-tools">
          <ModeSwitch mode={mode} />
          <ThemeToggle className="hide-sm" />
          <FocusCorner />
          <MobileMenu route={route} mode={mode} />
        </div>
      </header>
      <main>{page}</main>
      {(route === '' || route === 'home') && (
        <footer className="footer">
          <p>Kodelab Junior: free picture lessons for HTML, CSS, JavaScript, Git and more, with code you write and practice you can check.</p>
          <p>Your progress is saved in this browser only.</p>
        </footer>
      )}
    </>
  );
}
