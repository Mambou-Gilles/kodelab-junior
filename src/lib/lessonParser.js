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
    } else if (lang === 'files') {
      // Projects: the files a learner starts milestone 1 with (--- html, --- css, --- js). Not shown in the text.
      flush();
      const s = splitSections(t.text);
      start = { html: s.html || '', css: s.css || '', js: s.js || '' };
    } else if (lang === 'try') {
      flush();
      tryCount += 1;
      blocks.push({ type: 'task', number: tryCount, ...splitSections(t.text) });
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

export function slugify(s) {
  // Keep tag names: "`<header>` and `<nav>`" -> "header-and-nav"
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export function renderMarkdown(text) {
  return marked.parse(text || '');
}
