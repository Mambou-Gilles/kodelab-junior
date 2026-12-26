import { marked } from 'marked';

marked.setOptions({ gfm: true });

// Lesson files are Markdown with a small header and four special code blocks:
//   ```js run     -> a read-only example the learner can run
//   ```html run   -> a read-only HTML example; "Show result" draws the page
//   ```page       -> the same, with a page preview (sections: --- html, --- js)
//   ```try        -> a "Your turn" task inside the lesson
//   ```exercise   -> one of the lesson's exercises, listed in the Exercises tab, not in the lesson text
//                    (in a project: a milestone, with --- solution_html / --- solution_css / --- solution_js)
//   ```files      -> projects only: the starting files (--- html, --- css, --- js)
// Tasks and exercises use sections: --- title, --- prompt, --- steps, --- starter, --- tests, --- hint, --- solution, --- html
// A task with "--- lang" set to html is written in HTML: the learner's code is the page itself.
// A task with "--- lang" set to git is typed into a pretend terminal; "--- setup" holds hidden commands run first.
//   ```git run    -> a read-only list of terminal commands (optional sections: --- setup, --- commands)
//   ```video      -> a short narrated clip: --- src (file in public/videos/), --- title, --- length (e.g. 1 min 25 s)
//   ```quiz       -> a practice question for the lesson part it sits in (sections: --- kind (choice, output or fill),
//                    --- question, --- code, --- in (code language, if not the course's), --- right, --- wrong (one option per line), --- why)
// Each ## heading starts a new lesson part ("Lesson 2 of 5"). A part's Practice is its quizzes, then its Your turn tasks.
// Headings like "What you learned" or "Recap" stay with the part before them.

export function parseFrontMatter(raw) {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(raw);
  if (!m) return { meta: {}, body: raw };
  const meta = {};
  for (const line of m[1].split(/\r?\n/)) {
    const i = line.indexOf(':');
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^"(.*)"$/, '$1');
  }
  return { meta, body: raw.slice(m[0].length) };
}

export function splitSections(text) {
  const out = {};
  let name = null;
  for (const line of text.split(/\r?\n/)) {
    const h = /^---\s*(\w+)\s*$/.exec(line);
    if (h) { name = h[1]; out[name] = []; continue; }
    if (name) out[name].push(line);
  }
  for (const k in out) out[k] = out[k].join('\n').replace(/^\n+|\n+$/g, '');
  return out;
}

export function parseLesson(raw) {
  const { meta, body } = parseFrontMatter(raw);
  const tokens = marked.lexer(body);
  const blocks = [];
  const exercises = [];
  let start = null;
  let pending = [];
  let tryCount = 0;
  const usedIds = new Set();
  const flush = () => {
    if (!pending.length) return;
    pending.links = tokens.links;
    blocks.push({ type: 'html', html: marked.parser(pending) });
    pending = [];
  };
  for (const t of tokens) {
    const lang = t.type === 'code' ? (t.lang || '').trim() : '';
    if (lang === 'js run') {
      flush();
      blocks.push({ type: 'example', code: t.text });
    } else if (lang === 'html run') {
      flush();
      blocks.push({ type: 'example', code: t.text, lang: 'html' });
    } else if (lang === 'git run') {
      flush();
      const s = /^---\s*(setup|commands)\s*$/m.test(t.text) ? splitSections(t.text) : { commands: t.text };
      blocks.push({ type: 'example', code: s.commands || '', html: s.setup || '', lang: 'git' });
    } else if (lang === 'page') {
      flush();
      const s = splitSections(t.text);
      blocks.push({ type: 'example', code: s.js || '', html: s.html || '' });
    } else if (lang === 'video') {
      // A short narrated clip (public/videos/<src>), shown as a "Watch it" box.
      flush();
      const s = splitSections(t.text);
      blocks.push({ type: 'video', src: (s.src || '').trim(), title: (s.title || '').trim(), minutes: (s.length || '').trim() });
    } else if (lang === 'files') {
      // Projects: the files a learner starts milestone 1 with (--- html, --- css, --- js). Not shown in the text.
      flush();
      const s = splitSections(t.text);
      start = { html: s.html || '', css: s.css || '', js: s.js || '' };
    } else if (lang === 'try') {
      flush();
      tryCount += 1;
      blocks.push({ type: 'task', number: tryCount, ...splitSections(t.text) });
    } else if (lang === 'quiz') {
      flush();
      const q = splitSections(t.text);
      blocks.push({
        type: 'quiz', kind: q.kind || (/___/.test(q.code || '') ? 'fill' : 'choice'), question: q.question || '', code: q.code || '',
        codeLang: q.in || '', right: q.right || '', wrong: (q.wrong || '').split(/\r?\n/).filter((x) => x.trim()), why: q.why || '',
      });
    } else if (lang === 'exercise') {
      flush();
      exercises.push({ number: exercises.length + 1, ...splitSections(t.text) });
    } else {
      if (t.type === 'heading' && t.depth === 2) {
        flush();
        // Ids must be unique on the page, or the "On this page" menu can't tell sections apart.
        let id = slugify(t.text) || 'section';
        for (let n = 2; usedIds.has(id); n++) id = slugify(t.text) + '-' + n;
        usedIds.add(id);
        blocks.push({ type: 'heading', text: t.text, id });
        continue;
      }
      pending.push(t);
    }
  }
  flush();
  return { meta, blocks, exercises, start };
}

// Groups the blocks into lesson parts: each ## heading starts one; text before the first heading joins part 1.
const TAIL = /^(what you learned|recap|summary|you learned)/i;
export function splitParts(blocks) {
  const parts = [];
  let cur = null;
  for (const b of blocks) {
    if (b.type === 'heading' && !(TAIL.test(b.text.replace(/[`*]/g, '')) && cur)) {
      cur = { title: b.text, id: b.id, learn: [], quizzes: [], tasks: [] };
      parts.push(cur);
      continue;
    }
    if (!cur) { cur = { title: '', id: 'intro', learn: [], quizzes: [], tasks: [] }; parts.push(cur); }
    if (b.type === 'quiz') cur.quizzes.push(b);
    else if (b.type === 'task') cur.tasks.push(b);
    else cur.learn.push(b);
  }
  // Text before the first heading is the topic's introduction: it opens part 1.
  if (parts.length > 1 && parts[0].id === 'intro' && !parts[0].quizzes.length && !parts[0].tasks.length) {
    const intro = parts.shift();
    parts[0].learn = [...intro.learn, ...parts[0].learn];
    parts[0].intro = true;
  }
  return parts;
}

export function slugify(s) {
  // Keep tag names: "`<header>` and `<nav>`" -> "header-and-nav"
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export function renderMarkdown(text) {
  return marked.parse(text || '');
}
