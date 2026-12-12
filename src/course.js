import { parseLesson } from './lib/lessonParser.js';

// Every lesson is a Markdown file in src/lessons. Its file name (without .md) is its slug.
const files = import.meta.glob('./lessons/*.md', { query: '?raw', import: 'default', eager: true });

export const STAGES = [
  { id: 1, name: 'The basics', blurb: 'Values, decisions and repeating things.', from: 1, to: 7 },
  { id: 2, name: 'Building blocks', blurb: 'Functions, lists and objects: how real programs are organised.', from: 8, to: 13 },
  { id: 3, name: 'Bring web pages to life', blurb: 'Buttons, clicks, timers and saving data.', from: 14, to: 17 },
  { id: 4, name: 'The internet and your first game', blurb: 'Fetch live data, then build a game.', from: 18, to: 21 },
];

export const LESSONS = Object.entries(files)
  .map(([path, raw]) => {
    const slug = path.split('/').pop().replace(/\.md$/, '');
    const { meta, blocks, exercises } = parseLesson(raw);
    return {
      slug,
      number: Number(meta.number),
      title: meta.title,
      tagline: meta.tagline || '',
      status: meta.status || 'starter',
      minutes: meta.minutes || '',
      card: 'cards/' + slug + '.jpg',
      thumb: 'thumbs/' + slug + '.jpg',
      blocks,
      exercises: exercises.map((e) => ({ ...e, id: slug + ':ex' + e.number })),
      exerciseIds: exercises.map((e) => slug + ':ex' + e.number),
    };
  })
  .sort((a, b) => a.number - b.number);

export const bySlug = Object.fromEntries(LESSONS.map((l) => [l.slug, l]));
