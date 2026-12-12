import { useEffect, useState } from 'react';
import Home from './pages/Home.jsx';
import Lesson from './pages/Lesson.jsx';
import Playground from './pages/Playground.jsx';
import ExercisesHub from './pages/ExercisesHub.jsx';
import { bySlug } from './course.js';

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
  let page;
  if (route === 'playground') page = <Playground />;
  else if (route === 'exercises') page = <ExercisesHub />;
  else if (bySlug[route]) page = <Lesson key={route} lesson={bySlug[route]} />;
  else if (route.endsWith('-exercises') && bySlug[route.slice(0, -10)])
    page = <Lesson key={route} lesson={bySlug[route.slice(0, -10)]} tab="exercises" />;
  else page = <Home />;

  useEffect(() => {
    const l = bySlug[route] || bySlug[route.replace(/-exercises$/, '')];
    document.title = l ? `${l.title}${route.endsWith('-exercises') ? ' exercises' : ''} · Kodelab Junior` : route === 'playground' ? 'Playground · Kodelab Junior' : route === 'exercises' ? 'Exercises · Kodelab Junior' : 'Kodelab Junior';
  }, [route]);

  return (
    <>
      <header className="topbar">
        <a className="brand" href="#">
          <span className="logo" aria-hidden="true">{'{ }'}</span> Kodelab Junior
        </a>
        <nav>
          <a href="#" className={route === '' || route === 'home' || bySlug[route] ? 'on' : ''}>Lessons</a>
          <a href="#exercises" className={route === 'exercises' || route.endsWith('-exercises') ? 'on' : ''}>Exercises</a>
          <a href="#playground" className={route === 'playground' ? 'on' : ''}>Playground</a>
        </nav>
      </header>
      <main>{page}</main>
      <footer className="footer">
        <p>Kodelab Junior: 21 picture lessons, each with code you can run and practice you can check.</p>
        <p>Your progress is saved in this browser only.</p>
      </footer>
    </>
  );
}
