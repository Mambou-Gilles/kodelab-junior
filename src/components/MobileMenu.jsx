import { ThemeToggle } from '../lib/theme.jsx';
import { useEffect, useRef, useState } from 'react';
import { COURSES, lessonsOf } from '../course.js';
import { setMode } from '../lib/mode.js';

export function ModeSwitch({ mode, className = '' }) {
  return (
    <div className={'mode-switch ' + className} role="group" aria-label="Choose your level">
      <button className={mode === 'kids' ? 'on' : ''} aria-pressed={mode === 'kids'} onClick={() => setMode('kids')}>Kids</button>
      <button className={mode === 'coder' ? 'on' : ''} aria-pressed={mode === 'coder'} onClick={() => setMode('coder')}>Coder</button>
    </div>
  );
}

// Hamburger menu for small screens: all the top-bar links in one panel.
export default function MobileMenu({ route, mode }) {
  const [open, setOpen] = useState(false);
  const box = useRef(null);
  useEffect(() => { setOpen(false); }, [route]);
  useEffect(() => {
    if (!open) return;
    const onDown = (e) => { if (box.current && !box.current.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('pointerdown', onDown); document.removeEventListener('keydown', onKey); };
  }, [open]);

  const on = (r) => (route === r ? ' on' : '');
  return (
    <div className="burger-wrap" ref={box}>
      <button className={'burger' + (open ? ' open' : '')} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
        <span /><span /><span />
      </button>
      {open && (
        <nav id="mobile-menu" className="mobile-menu" aria-label="Main">
          <a href="#" className={'mm-link' + (route === '' || route === 'home' ? ' on' : '')}>🏠 Home</a>
          <p className="mm-label">Courses</p>
          <div className="mm-courses">
            {COURSES.map((c) => (
              <a key={c.id} href={'#learn-' + c.id} className={'mm-course ' + c.id + on('learn-' + c.id)}>
                <strong>{c.name}</strong><small>{lessonsOf(c.id).length} lessons</small>
              </a>
            ))}
          </div>
          <a href="#get-ready" className={'mm-link' + on('get-ready')}>🧰 Getting ready</a>
          <a href="#exercises" className={'mm-link' + (route === 'exercises' || route.endsWith('-exercises') ? ' on' : '')}>✏️ Exercises</a>
          <a href="#playground" className={'mm-link' + on('playground')}>🧪 Playground</a>
          <div className="mm-mode">
            <span>I'm learning as a</span>
            <ModeSwitch mode={mode} />
            <ThemeToggle />
          </div>
        </nav>
      )}
    </div>
  );
}
