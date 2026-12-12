import { parseLesson } from './lib/lessonParser.js';

// Every lesson is a Markdown file in src/lessons. Its file name (without .md) is its slug.
// An optional kids version with the same file name lives in src/lessons/kids.
const files = import.meta.glob('./lessons/*.md', { query: '?raw', import: 'default', eager: true });
const kidsFiles = import.meta.glob('./lessons/kids/*.md', { query: '?raw', import: 'default', eager: true });
const kidsBySlug = Object.fromEntries(
  Object.entries(kidsFiles).map(([path, raw]) => [path.split('/').pop().replace(/\.md$/, ''), raw])
);

// The parts of a lesson that differ between the kids and coder versions.
// Progress ids for the kids version start with "kids/", so the two never mix.
function variant(raw, idPrefix) {
  const { meta, blocks, exercises } = parseLesson(raw);
  return {
    idPrefix,
    tagline: meta.tagline || '',
    status: meta.status || 'starter',
    minutes: meta.minutes || '',
    blocks,
    exercises: exercises.map((e) => ({ ...e, id: idPrefix + ':ex' + e.number })),
    exerciseIds: exercises.map((e) => idPrefix + ':ex' + e.number),
  };
}

export const STAGES = [
  { id: 1, name: 'The basics', blurb: 'Values, decisions and repeating things.', from: 1, to: 7 },
  { id: 2, name: 'Building blocks', blurb: 'Functions, lists and objects: how real programs are organised.', from: 8, to: 13 },
  { id: 3, name: 'Bring web pages to life', blurb: 'Buttons, clicks, timers and saving data.', from: 14, to: 17 },
  { id: 4, name: 'The internet and your first game', blurb: 'Fetch live data, then build a game.', from: 18, to: 21 },
];

export const LESSONS = Object.entries(files)
  .map(([path, raw]) => {
    const slug = path.split('/').pop().replace(/\.md$/, '');
    const { meta } = parseLesson(raw);
    return {
      slug,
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

export const bySlug = Object.fromEntries(LESSONS.map((l) => [l.slug, l]));

// The lesson as seen in the chosen mode. Lessons without a kids version show the coder one.
export function inMode(lesson, mode) {
  if (mode === 'kids' && lesson.kids) return { ...lesson, ...lesson.kids, mode: 'kids' };
  return lesson;
}
