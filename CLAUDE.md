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

- Vite + React, no router library. Pages use hash addresses: `#` (welcome page), `#learn-html` / `#learn-css` / `#learn-js` (a course's lesson list), `#get-ready` (what you need, VS Code setup), `#08-functions`, `#08-functions-exercises`, `#exercises`, `#playground`.
- The top bar has a **Courses** dropdown (`src/components/CoursesMenu.jsx`) linking to each course and Getting ready. Every lesson has a "Back to … lessons" link to its course list.
- Courses: **HTML** (`src/lessons/html/`, slugs `html-NN-...`), **CSS** (`src/lessons/css/`, slugs `css-NN-...`) and **JavaScript** (`src/lessons/`). Learners pick any course in any order; the choice is saved in `jsq.course` (`src/lib/course-choice.js`). `COURSES` and each course's stages live in `src/course.js`.
- `src/lessons/*.md`: one Markdown file per JavaScript lesson (the **Coder** version). HTML lessons work the same way in `src/lessons/html/` and `src/lessons/html/kids/`. The file name (without `.md`) is the lesson's address and must match its card image.
- `src/lessons/kids/*.md` (and `src/lessons/html/kids/`): optional **Kids** version of a lesson, same file name and same format. Lessons without one show the Coder version in Kids mode.
- `src/lib/mode.js`: the Kids / Coder switch (`jsq.mode`, default `kids`). `inMode()` in `src/course.js` picks the version. Kids progress ids start with `kids/`, so the two modes keep separate progress.
- `public/cards/` and `public/thumbs/`: the picture cards, named like the lessons.
- `public/sandbox.html`: the locked-down iframe that runs learner code. It captures the console, catches errors, fakes `localStorage` and answers the pretend addresses `api.example.com` / `api.game.com` (`/joke`, `/player`, `/scores`, `/weather`, `/quote`, POST `/score`, `/broken` fails like no internet, anything else is a 404; each answer takes about 400 ms, so tests should wait about 900 ms). In HTML mode it shows the learner's page, sets the tab title, logs where links would go, and "sends" forms (checks `required`, then prints the form data).
- `public/` practice media for HTML lessons: `cat.jpg`, `dog.png`, `me.png`, `robot.png`, `boat.jpg`, `logo.png`, `song.mp3`, `win.mp3`, `clip.mp4`, `demo.mp4`.
- `src/lib/loopGuard.js`: stops loops that run more than a million times.
- `src/components/Task.jsx`: Your turn tasks and exercises, including focus (full screen) mode.
- `src/course.js`: loads lessons and defines the four stages on the home page.
- Focus timer and streak: `src/components/FocusCorner.jsx` (top bar 🔥/⭐ button, ⏱ Focus button, the panel, reward pop-ups). `src/lib/focus.js` is the pomodoro timer (`jsq.focus.v1`: focus 15/25/45 min, 5 min break, 15 min long break after 4 blocks; it saves the end time so it survives page changes and refreshes). `src/lib/rewards.js` keeps points per day, the streak and the daily goal (`jsq.rewards.v1`). Points are given once per thing in `src/lib/progress.js`: Your turn +5, exercise +10, topic done +25, focus block +15.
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
- ```` ```html run ````: a read-only HTML example with a Show result button (page preview).
- ```` ```page ```` with `--- html` and `--- js` sections: an example with a live page preview.
- ```` ```try ````: a "Your turn" task, shown where it appears in the lesson.
- ```` ```exercise ````: an exercise. These are collected in order into the Exercises tab (aim for exactly 10) and never shown in the lesson text.

Tasks and exercises use these sections: `--- title`, `--- prompt` (optional), `--- steps` (numbered list), `--- starter`, `--- tests`, `--- hint`, `--- solution`, `--- html` (optional, adds a page preview), `--- lang` (write `html` for an HTML task: the learner types HTML and sees their page).

Test helpers available inside `--- tests`:

- `test("what is checked, in plain words", () => ...)`; async functions are allowed
- `expect(x).toBe(y)`, `.toEqual(y)` (arrays/objects), `.toContain(y)`, `.toBeType("number")`
- `logged()`: array of every line the learner's code printed
- `source()`: the learner's code as typed, for checks like "used a comment"
- `check(condition, "friendly message if it fails")`
- HTML tasks also get: `find(sel)`, `findAll(sel)` (array), `textOf(sel)` (trimmed text), `page()` (the typed HTML parsed, including the head), `sendForm(form)` (send a form like a click on Send: runs its submit handlers, then logs the data unless a handler called `preventDefault()`), and `getComputedStyle` for CSS checks (colours come back as `rgb(...)`).
- CSS checks that computed styles can't see: `cssRule("button:hover")` (the style of the last rule with exactly that selector, outside `@media`, or `null`; values are as written, e.g. `"gold"`), `mediaRule("max-width: 600px", ".gallery")` (the style for a selector inside a matching `@media`), `keyframes("bounce")` (the `@keyframes` rule). `:hover`, `:focus` and `@media` can't be triggered from a check, so test them with these. Layout checks (`getBoundingClientRect`, `offsetWidth`) work because tasks run in a visible frame. Some browsers report `flex-end` as `flow-end`: check positions instead of that value.

## Kids vs Coder versions

- **Kids** (`src/lessons/kids/`): about 15 minutes. One idea per section, very short sentences, small tables instead of long paragraphs, 3–4 tiny Your turn tasks, and **6** easy exercises. Steps can tell the kid almost exactly what to type.
- **Coder** (`src/lessons/`): full detail, common mistakes, and **10** exercises.
- Both must cover the same topic in the same order of ideas, so switching mode mid-lesson isn't confusing.
- Check kids lessons with `python3 tools/check_lessons.py <slugs> --kids`.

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

- HTML: all 15 topics are full lessons (Kids and Coder versions).
- JavaScript: all 21 topics are full lessons (Kids and Coder versions).
- CSS: all 18 topics are full lessons (Kids and Coder versions). Tasks give learners the HTML and an empty `<style>` to fill.
- Planned: a Git & GitHub course. React, TypeScript and more come later.
