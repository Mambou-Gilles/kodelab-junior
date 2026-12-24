import { parseLesson, splitParts } from './lib/lessonParser.js';

// Courses and their lessons.
// Each lesson is a Markdown file; its file name (without .md) is its slug and its address (#slug).
//   JavaScript: src/lessons/*.md            kids versions: src/lessons/kids/*.md
//   HTML:       src/lessons/html/*.md       kids versions: src/lessons/html/kids/*.md
//   CSS:        src/lessons/css/*.md        kids versions: src/lessons/css/kids/*.md
//   Git:        src/lessons/git/*.md        kids versions: src/lessons/git/kids/*.md
// A kids version is optional: lessons without one show the Coder version in Kids mode.
const sources = {
  js: {
    coder: import.meta.glob('./lessons/*.md', { query: '?raw', import: 'default', eager: true }),
    kids: import.meta.glob('./lessons/kids/*.md', { query: '?raw', import: 'default', eager: true }),
  },
  html: {
    coder: import.meta.glob('./lessons/html/*.md', { query: '?raw', import: 'default', eager: true }),
    kids: import.meta.glob('./lessons/html/kids/*.md', { query: '?raw', import: 'default', eager: true }),
  },
  css: {
    coder: import.meta.glob('./lessons/css/*.md', { query: '?raw', import: 'default', eager: true }),
    kids: import.meta.glob('./lessons/css/kids/*.md', { query: '?raw', import: 'default', eager: true }),
  },
  git: {
    coder: import.meta.glob('./lessons/git/*.md', { query: '?raw', import: 'default', eager: true }),
    kids: import.meta.glob('./lessons/git/kids/*.md', { query: '?raw', import: 'default', eager: true }),
  },
  a11y: {
    coder: import.meta.glob('./lessons/a11y/*.md', { query: '?raw', import: 'default', eager: true }),
    kids: import.meta.glob('./lessons/a11y/kids/*.md', { query: '?raw', import: 'default', eager: true }),
  },
  projects: {
    coder: import.meta.glob('./lessons/projects/*.md', { query: '?raw', import: 'default', eager: true }),
    kids: import.meta.glob('./lessons/projects/kids/*.md', { query: '?raw', import: 'default', eager: true }),
  },
};

export const COURSES = [
  {
    id: 'html',
    name: 'HTML',
    blurb: 'Build the structure of a web page: headings, pictures, links, lists, tables and forms.',
    stages: [
      { id: 1, name: 'Your first page', blurb: 'Tags, page structure and text.', from: 1, to: 4 },
      { id: 2, name: 'Links, pictures and lists', blurb: 'Connect pages and organise information.', from: 5, to: 8 },
      { id: 3, name: 'Building real pages', blurb: 'Group things, lay out a page and add forms.', from: 9, to: 12 },
      { id: 4, name: 'Media and your first website', blurb: 'Sound, video, a full project and a peek at CSS.', from: 13, to: 15 },
    ],
  },
  {
    id: 'css',
    name: 'CSS',
    blurb: 'Make pages beautiful: colours, fonts, spacing and layouts.',
    stages: [
      { id: 1, name: 'Getting started', blurb: 'Rules, selectors, colours and text.', from: 1, to: 5 },
      { id: 2, name: 'Boxes and space', blurb: 'Padding, margins, sizes and shadows.', from: 6, to: 9 },
      { id: 3, name: 'Layout', blurb: 'Flexbox, grid, position and pages that fit phones.', from: 10, to: 14 },
      { id: 4, name: 'Polish and your styled website', blurb: 'Hover effects, animations and a full project.', from: 15, to: 18 },
    ],
  },
  {
    id: 'js',
    name: 'JavaScript',
    blurb: 'Make pages think and react: from your first line of code to your own game.',
    stages: [
      { id: 1, name: 'The basics', blurb: 'Values, decisions and repeating things.', from: 1, to: 7 },
      { id: 2, name: 'Building blocks', blurb: 'Functions, lists and objects: how real programs are organised.', from: 8, to: 13 },
      { id: 3, name: 'Bring web pages to life', blurb: 'Buttons, clicks, timers and saving data.', from: 14, to: 17 },
      { id: 4, name: 'The internet and your first game', blurb: 'Fetch live data, then build a game.', from: 18, to: 21 },
    ],
  },
  {
    id: 'git',
    name: 'Git & GitHub',
    blurb: 'Save every version of your projects, try ideas safely, and share your work online.',
    stages: [
      { id: 1, name: 'Your first repository', blurb: 'What Git is, setting it up, and your first save points.', from: 1, to: 4 },
      { id: 2, name: 'History and undo', blurb: 'Good messages, looking back, fixing mistakes, skipping files.', from: 5, to: 8 },
      { id: 3, name: 'Branches and GitHub', blurb: 'Try ideas on branches, merge them, and send code online.', from: 9, to: 12 },
      { id: 4, name: 'Share and publish', blurb: 'Clone, pull, publish a website and work in a team.', from: 13, to: 16 },
    ],
  },
  {
    id: 'a11y',
    name: 'Accessibility',
    blurb: 'Build pages that everyone can use: with a keyboard, a screen reader, big text or no sound.',
    stages: [
      { id: 1, name: 'Why it matters', blurb: 'What accessibility is, and HTML that means something.', from: 1, to: 2 },
      { id: 2, name: 'Pictures, links and keys', blurb: 'Alt text, clear links and buttons, and the keyboard.', from: 3, to: 5 },
      { id: 3, name: 'Easy to see and use', blurb: 'Contrast, readable text, forms, media and motion.', from: 6, to: 9 },
      { id: 4, name: 'Extra help and testing', blurb: 'ARIA basics, testing your pages, and your checklist.', from: 10, to: 12 },
    ],
  },
  {
    id: 'projects',
    name: 'Build Real Projects',
    unit: 'Project',
    blurb: 'Put it all together: build 8 real websites and apps with HTML, CSS and JavaScript, step by step.',
    stages: [
      { id: 1, name: 'Pages that look great', blurb: 'HTML and CSS: a profile page and a landing page.', from: 1, to: 2 },
      { id: 2, name: 'Apps that think', blurb: 'JavaScript: a quiz, a to-do list and a weather app.', from: 3, to: 5 },
      { id: 3, name: 'Fun and games', blurb: 'A photo gallery and your own game.', from: 6, to: 7 },
      { id: 4, name: 'Your portfolio', blurb: 'Show off everything, and publish it with Git & GitHub Pages.', from: 8, to: 8 },
    ],
  },
];

export const courseById = Object.fromEntries(COURSES.map((c) => [c.id, c]));

const slugOf = (path) => path.split('/').pop().replace(/\.md$/, '');

// The parts of a lesson that differ between the kids and coder versions.
// Progress ids for the kids version start with "kids/", so the two never mix.
function variant(raw, idPrefix) {
  const { meta, blocks, exercises, start } = parseLesson(raw);
  return {
    idPrefix,
    start,
    tagline: meta.tagline || '',
    status: meta.status || 'starter',
    minutes: meta.minutes || '',
    blocks,
    // Lesson parts: Learn (text and examples) and Practice (quizzes, then Your turn tasks).
    parts: splitParts(blocks).map((p, k) => ({
      ...p,
      number: k + 1,
      id: idPrefix + ':p' + (k + 1),
      items: [
        ...p.quizzes.map((q, j) => ({ ...q, id: idPrefix + ':p' + (k + 1) + 'q' + (j + 1) })),
        ...p.tasks.map((t) => ({ ...t, id: idPrefix + ':try' + t.number })),
      ],
    })),
    exercises: exercises.map((e) => ({ ...e, id: idPrefix + ':ex' + e.number })),
    exerciseIds: exercises.map((e) => idPrefix + ':ex' + e.number),
  };
}

export const LESSONS = Object.entries(sources).flatMap(([course, { coder, kids }]) => {
  const kidsBySlug = Object.fromEntries(Object.entries(kids).map(([p, raw]) => [slugOf(p), raw]));
  return Object.entries(coder)
    .map(([path, raw]) => {
      const slug = slugOf(path);
      const { meta } = parseLesson(raw);
      return {
        slug,
        course,
        number: Number(meta.number),
        title: meta.title,
        card: 'cards/' + slug + '.jpg',
        thumb: 'thumbs/' + slug + '.jpg',
        ...variant(raw, slug),
        kids: kidsBySlug[slug] ? variant(kidsBySlug[slug], 'kids/' + slug) : null,
        mode: 'coder',
      };
    })
    .sort((a, b) => a.number - b.number);
});

export const bySlug = Object.fromEntries(LESSONS.map((l) => [l.slug, l]));

// Hacking Tasks: one bigger challenge that puts several JavaScript topics together, shown in the
// JavaScript topic list right after topic `after`. Always open. Coder in lessons/hacks/, Kids in lessons/hacks/kids/.
const hackSources = {
  coder: import.meta.glob('./lessons/hacks/*.md', { query: '?raw', import: 'default', eager: true }),
  kids: import.meta.glob('./lessons/hacks/kids/*.md', { query: '?raw', import: 'default', eager: true }),
};
const hackKids = Object.fromEntries(Object.entries(hackSources.kids).map(([p, raw]) => [slugOf(p), raw]));
export const HACKS = Object.entries(hackSources.coder)
  .map(([path, raw]) => {
    const slug = slugOf(path);
    const { meta } = parseLesson(raw);
    return {
      slug,
      course: 'js',
      hack: true,
      number: Number(meta.number),
      after: Number(meta.after),
      title: meta.title,
      ...variant(raw, slug),
      kids: hackKids[slug] ? variant(hackKids[slug], 'kids/' + slug) : null,
      mode: 'coder',
    };
  })
  .sort((a, b) => a.number - b.number);
export const hackBySlug = Object.fromEntries(HACKS.map((h) => [h.slug, h]));

export function lessonsOf(courseId) {
  return LESSONS.filter((l) => l.course === courseId);
}

// Kept for older imports: the JavaScript stages.
export const STAGES = courseById.js.stages;

// The lesson as seen in the chosen mode. Lessons without a kids version show the coder one.
export function inMode(lesson, mode) {
  if (mode === 'kids' && lesson.kids) return { ...lesson, ...lesson.kids, mode: 'kids' };
  return lesson;
}
