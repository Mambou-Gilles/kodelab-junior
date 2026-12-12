import { useEffect, useState } from 'react';
import Home from './pages/Home.jsx';
import Lesson from './pages/Lesson.jsx';
import Playground from './pages/Playground.jsx';
import ExercisesHub from './pages/ExercisesHub.jsx';
import CourseLessons from './pages/CourseLessons.jsx';
import GetReady from './pages/GetReady.jsx';
import CoursesMenu from './components/CoursesMenu.jsx';
import FocusCorner from './components/FocusCorner.jsx';
import MobileMenu, { ModeSwitch } from './components/MobileMenu.jsx';
import { bySlug, courseById, inMode } from './course.js';
import { useMode } from './lib/mode.js';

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
  let page;
  if (route === 'playground') page = <Playground />;
  else if (route === 'exercises') page = <ExercisesHub />;
  else if (route === 'get-ready') page = <GetReady />;
  else if (route.startsWith('learn-') && courseById[route.slice(6)]) page = <CourseLessons key={route} courseId={route.slice(6)} />;
  else if (bySlug[route]) page = <Lesson key={route + mode} lesson={inMode(bySlug[route], mode)} />;
  else if (route.endsWith('-exercises') && bySlug[route.slice(0, -10)])
    page = <Lesson key={route + mode} lesson={inMode(bySlug[route.slice(0, -10)], mode)} tab="exercises" />;
  else page = <Home />;

  useEffect(() => {
    const l = bySlug[route] || bySlug[route.replace(/-exercises$/, '')];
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
          <FocusCorner />
          <MobileMenu route={route} mode={mode} />
        </div>
      </header>
      <main>{page}</main>
      <footer className="footer">
        <p>Kodelab Junior: free picture lessons for HTML, CSS and JavaScript, with code you write and practice you can check.</p>
        <p>Your progress is saved in this browser only.</p>
      </footer>
    </>
  );
}
