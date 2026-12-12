# Kodelab Junior

A free web-development learning site for kids and beginners. It's not for profit: the goal is that anyone can come and learn real skills. Each topic starts with a picture card, then a lesson with worked examples, "Your turn" tasks the learner types and checks, and 10 exercises that unlock one by one.

## Commands

- `npm install`: install dependencies
- `npm run dev`: local dev server (http://localhost:5173)
- `npm run build`: build static files into `dist/`
- `npx vite preview --port 4173`: serve the built site
- `python3 tools/check_lessons.py <slug,slug>`: check lessons in a real browser (see the top of the file)

Deployment: every push to `main` builds and publishes to GitHub Pages (`.github/workflows/deploy.yml`).

## Git

All work happens on `main`. Do not create other branches.

## How the site is built

- Vite + React, no router library. Pages use hash addresses: `#08-functions`, `#08-functions-exercises`, `#exercises`, `#playground`.
- `src/lessons/*.md`: one Markdown file per lesson. The file name (without `.md`) is the lesson's address and must match its card image.
- `public/cards/` and `public/thumbs/`: the picture cards, named like the lessons.
- `public/sandbox.html`: the locked-down iframe that runs learner code. It captures the console, catches errors, fakes `localStorage` and answers the pretend addresses `api.example.com` / `api.game.com`.
- `src/lib/loopGuard.js`: stops loops that run more than a million times.
- `src/components/Task.jsx`: Your turn tasks and exercises, including focus (full screen) mode.
- `src/course.js`: loads lessons and defines the four stages on the home page.
- Saved progress uses localStorage keys starting `jsq.`. Never rename them, or learners lose their progress.
- There are no accounts and no personal data collection. Keep it that way: the audience includes children.

## Lesson file format

Header:

```
---
number: 8
title: Functions
tagline: One line under the title.
status: full        # "full" or "starter"
minutes: 45
---
```

Body is Markdown. Every `##` heading becomes an entry in the "On this page" menu. Special code blocks:

- ```` ```js run ````: a read-only example with a Run example button.
- ```` ```page ```` with `--- html` and `--- js` sections: an example with a live page preview.
- ```` ```try ````: a "Your turn" task, shown where it appears in the lesson.
- ```` ```exercise ````: an exercise. These are collected in order into the Exercises tab (aim for exactly 10) and never shown in the lesson text.

Tasks and exercises use these sections: `--- title`, `--- prompt` (optional), `--- steps` (numbered list), `--- starter`, `--- tests`, `--- hint`, `--- solution`, `--- html` (optional, adds a page preview).

Test helpers available inside `--- tests`:

- `test("what is checked, in plain words", () => ...)`; async functions are allowed
- `expect(x).toBe(y)`, `.toEqual(y)` (arrays/objects), `.toContain(y)`, `.toBeType("number")`
- `logged()`: array of every line the learner's code printed
- `source()`: the learner's code as typed, for checks like "used a comment"
- `check(condition, "friendly message if it fails")`

## Rules for writing lessons

- **Audience: kids about 10–14 and complete beginners.** Short sentences, plain words, one idea at a time, friendly tone. English is the learner's second language for many users.
- Explain the idea in plain English **before** showing code.
- Only use JavaScript features from earlier topics. The course order is in `src/course.js` and the lesson numbers.
- After each main example, add a `try` task that asks for something **similar but different**, not a copy of the example.
- Every task needs steps, a hint and a solution. Test names are full sentences a kid understands.
- **Every task must fail with its starter code and pass with its solution.** Run `tools/check_lessons.py` on any lesson you change.
- Every comment like `// 15` in an example must match what the code really prints.
- Use straight quotes in code, never curly quotes.

## Current state and plans

- Full lessons: Topics 1–4 and 8. The other topics are "starter" pages (card, example, one Type it yourself task) and need full lessons.
- Planned: simplify lessons for kids (shorter lessons, "Go deeper" sections for extra detail), then add HTML and CSS courses before JavaScript, so learners start from the bottom up. React, TypeScript and more come later.
