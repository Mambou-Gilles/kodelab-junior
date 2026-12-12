import { useEffect, useRef, useState } from 'react';
import { COURSES, lessonsOf } from '../course.js';

// "Courses" button in the top bar: a dropdown that goes straight to each course's lesson list.
export default function CoursesMenu({ route }) {
  const [open, setOpen] = useState(false);
  const box = useRef(null);
  const active = route.startsWith('learn-') || route === 'get-ready';

  useEffect(() => { setOpen(false); }, [route]);
  useEffect(() => {
    if (!open) return;
    const onDown = (e) => { if (box.current && !box.current.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('pointerdown', onDown); document.removeEventListener('keydown', onKey); };
  }, [open]);

  return (
    <div className="menu" ref={box}>
      <button className={'menu-btn' + (active ? ' on' : '')} aria-expanded={open} aria-haspopup="true" onClick={() => setOpen(!open)}>
        Courses <span aria-hidden="true" className="caret">▾</span>
      </button>
      {open && (
        <div className="menu-list" role="menu">
          {COURSES.map((c) => (
            <a key={c.id} role="menuitem" href={'#learn-' + c.id} className={'menu-item ' + c.id + (route === 'learn-' + c.id ? ' on' : '')}>
              <strong>{c.name}</strong>
              <small>{c.soon ? 'Coming soon' : `${lessonsOf(c.id).length} lessons`}</small>
            </a>
          ))}
          <a role="menuitem" href="#get-ready" className={'menu-item ready' + (route === 'get-ready' ? ' on' : '')}>
            <strong>Getting ready</strong>
            <small>What you need, and setting up VS Code</small>
          </a>
        </div>
      )}
    </div>
  );
}
