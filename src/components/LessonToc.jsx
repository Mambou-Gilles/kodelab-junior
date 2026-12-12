import { useEffect, useState } from 'react';
import { marked } from 'marked';

// Sticky "On this page" menu beside the lesson, highlighting the section being read.
export default function LessonToc({ headings, onJump }) {
  const [active, setActive] = useState(headings[0]?.id);

  useEffect(() => {
    const spy = () => {
      let current = headings[0]?.id;
      for (const h of headings) {
        const el = document.getElementById(h.id);
        if (el && el.getBoundingClientRect().top < 140) current = h.id;
      }
      // At the very bottom of the page the last heading can't reach the top: mark it anyway.
      const last = headings[headings.length - 1];
      const lastEl = last && document.getElementById(last.id);
      if (lastEl && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4 && lastEl.getBoundingClientRect().top < window.innerHeight) current = last.id;
      setActive(current);
    };
    spy();
    window.addEventListener('scroll', spy, { passive: true });
    return () => window.removeEventListener('scroll', spy);
  }, [headings]);

  return (
    <aside className="lesson-toc" aria-label="On this page">
      <p className="toc-head">On this page</p>
      <ol>
        {headings.map((h) => (
          <li key={h.id}>
            <button
              className={h.id === active ? 'on' : ''}
              aria-current={h.id === active ? 'true' : undefined}
              onClick={() => onJump(h.id)}
              dangerouslySetInnerHTML={{ __html: marked.parseInline(h.text) }}
            />
          </li>
        ))}
      </ol>
    </aside>
  );
}
