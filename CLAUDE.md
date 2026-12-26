# Kodelab Junior

A free web-development learning site for kids and beginners. It's not for profit: the goal is that anyone can come and learn real skills. Each topic starts with a picture card and is split into short lessons (one per `##` section). Each lesson has **Learn** (text and worked examples) and **Practice** (quiz questions, then "Your turn" tasks); passing the practice unlocks the next lesson. After the last lesson comes **Test knowledge**: the topic's coding tests (10 Coder, 6 Kids), unlocking one by one, the last one a timed bonus challenge.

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

- Vite + React, no router library. Pages use hash addresses: `#` (welcome page), `#learn-html` / `#learn-css` / `#learn-js` / `#learn-git` / `#learn-a11y` / `#learn-projects` (a course's lesson list), `#get-ready` (what you need, VS Code setup), `#exercises`, `#playground`. A topic: `#08-functions` (opens where the learner is), `#08-functions-l3` (Lesson 3, Learn), `#08-functions-l3-practice`, `#08-functions-exercises` (Test knowledge). `#08-functions-all` and `#08-functions-all-exercises` show the old one-page view (every task inline, the exercises menu); `tools/check_lessons.py` uses them. Projects keep their Brief/Build pages.
- Step-by-step topics: `src/pages/TopicLesson.jsx` (lesson menu, Learn/Practice tabs, gating, the bottom step bar), `src/components/Quiz.jsx` (one question: pick, Verify, "Good job!", explanation; after 2 wrong tries the explanation shows as a hint), `src/components/TestView.jsx` (Test knowledge: editor left, case and console right, Execute, Show hint panel with every check, "view our solution" side by side after a pass or 5 failed tries, Continue). The last test is a timed bonus challenge (Coder 7 min, Kids 5, or `--- time` in the exercise): a notice first, the clock starts on Start; a pass saves the best time, running out of time still finishes the topic. `src/pages/Lesson.jsx` is the old one-page view (projects and `-all`).
- Progress for the new layout (`src/lib/progress.js`, same `jsq.progress.v1` key): question ids are `<slug>:p<part>q<n>` (kids: `kids/<slug>:...`) in `exercises`; `read` (parts with nothing to practise), `challenges` ({best, timedOut}); `topicState()` works out which parts and tests are open. A topic finished before the change (`lessons[slug]`) keeps every part open. A right question gives +5 points.
- Look: day and night themes. Every colour in `src/styles.css` is `light-dark(day, night)`; `src/lib/theme.jsx` (the ☀️/🌙 button, saved in `jsq.theme`, otherwise the computer's setting) sets `data-theme` on `<html>`, and a tiny script in `index.html` sets it before the page draws. Flat pill buttons (`.btn.run` is the red accent), 1px borders, soft shadows (`--shadow`, `--shadow-lg`). The footer only shows on the home page.
- Course pages (`src/pages/CourseLessons.jsx`): one wide row per topic, no pictures (projects keep picture tiles). Buttons: **Learn & Practice** until every lesson's practice is done, then **Review lessons** + **Test knowledge**, then (topic done, red ✓ corner) **Review lessons** + **Review exercises**. Test knowledge is only reached from this list; the last lesson sends the learner back here.
- **Hacking Tasks** (JavaScript only): 8 bigger challenges that put several topics together, one running story (Robo Arena, an original robot battle game). Files in `src/lessons/hacks/` (Coder) and `src/lessons/hacks/kids/` (Kids), each with one ```exercise (with a `--- case`) and `after: N` in the header: the row shows in the JavaScript topic list right after topic N (after 6, 7, 8, 9, 10, 13, 15, 17). Always open; **Take challenge** → **Review challenge** with a ✓ once passed (saved as `lessons[slug]`). Page: `src/pages/HackView.jsx` at `#hack-NN-name` (uses `TestTask` from `TestView.jsx`, no timer). Loaded as `HACKS` in `src/course.js`; check them with `python3 tools/check_lessons.py hack-01-robo-duel,... [--kids]`. Use only features from topics up to `after`.
- The top bar has a **Courses** dropdown (`src/components/CoursesMenu.jsx`) linking to each course and Getting ready. Every lesson has a "Back to … lessons" link to its course list.
- Courses: **HTML** (`src/lessons/html/`, slugs `html-NN-...`), **CSS** (`src/lessons/css/`, slugs `css-NN-...`), **JavaScript** (`src/lessons/`), **Git & GitHub** (`src/lessons/git/`, slugs `git-NN-...`), **Accessibility** (`src/lessons/a11y/`, slugs `a11y-NN-...`) and **Build Real Projects** (`src/lessons/projects/`, slugs `proj-NN-...`; `unit: 'Project'` in `src/course.js`, so pages say Project, milestones and Brief/Build instead of Topic, exercises and Lesson/Exercises). Learners pick any course in any order; the choice is saved in `jsq.course` (`src/lib/course-choice.js`). `COURSES` and each course's stages live in `src/course.js`.
- `src/lessons/*.md`: one Markdown file per JavaScript lesson (the **Coder** version). HTML lessons work the same way in `src/lessons/html/` and `src/lessons/html/kids/`. The file name (without `.md`) is the lesson's address and must match its card image.
- `src/lessons/kids/*.md` (and `src/lessons/html/kids/`): optional **Kids** version of a lesson, same file name and same format. Lessons without one show the Coder version in Kids mode.
- `src/lib/mode.js`: the Kids / Coder switch (`jsq.mode`, default `kids`). `inMode()` in `src/course.js` picks the version. Kids progress ids start with `kids/`, so the two modes keep separate progress.
- `public/cards/` and `public/thumbs/`: the picture cards, named like the lessons.
- `public/sandbox.html`: the locked-down iframe that runs learner code. It captures the console, catches errors, fakes `localStorage` and answers the pretend addresses `api.example.com` / `api.game.com` (`/joke`, `/player`, `/scores`, `/weather` (or `/weather?city=Paris`: made-up but always the same for a city; `Atlantis` gives a 404), `/quote`, POST `/score`, `/broken` fails like no internet, anything else is a 404; each answer takes about 400 ms, so tests should wait about 900 ms). In HTML mode it shows the learner's page, sets the tab title, logs where links would go, and "sends" forms (checks `required`, then prints the form data).
- `public/` practice media for HTML lessons: `cat.jpg`, `dog.png`, `me.png`, `robot.png`, `boat.jpg`, `logo.png`, `song.mp3`, `win.mp3`, `clip.mp4`, `demo.mp4`.
- `public/gitsim.js`: the pretend terminal for the Git course (loaded by `sandbox.html`). A tiny file system (`mkdir`, `cd`, `ls [-a]`, `pwd`, `touch`, `echo "x" > file` / `>>`, `cat`, `rm`, `mv`), a pretend Git (init, status, add, commit [-a] -m, log [--oneline] [-N], diff [--staged], show, restore [--staged], rm --cached, revert, branch [-d/-D/-M], switch [-c], checkout, merge [--abort] with conflicts, remote, push [-u], pull, fetch, clone, config) and a pretend GitHub. Commit ids are worked out from the commits, so the same commands always give the same ids. Setup-only commands are listed at the top of the file.
- `src/lib/loopGuard.js` + `__loopCheck` in `public/sandbox.html`: every loop is checked every 1024 turns; one that keeps the page busy for **2 seconds**, or turns 5 million times in one go (memory), stops with `Infinite loop detected: ...`. The clock restarts when the page is free again (loops in click handlers and timers get their own 2 seconds), and once a loop is caught every loop stops, even if the learner's code catches the error. `src/lib/sandbox.js` also stops a run that hasn't finished after 3 seconds with the same message.
- `src/components/Task.jsx`: Your turn tasks and exercises, including focus (full screen) mode. After 3 failed checks it shows a "Stuck? Go back over the lesson" link (Your turn: scrolls to the section the task belongs to; exercises: the lesson page); the solution unlocks after 5 failed checks.
- `src/components/ProjectWorkspace.jsx`: the **Build** tab of a project (projects call the lesson tab **Brief**). Three files (`index.html`, `style.css`, `app.js`) in tabs, a live preview, and milestones down the side that unlock one by one. The code carries over from milestone to milestone (saved in `jsq.draft.<id>:project`). "Start this milestone over" puts back the files as they were after the previous milestone. **Download my project** makes a .zip in the browser (`src/lib/zip.js`). The sandbox runs projects in `project` mode: the HTML file's body becomes the page, `style.css` is added, then `app.js` runs.
- `src/components/Output.jsx`: the console / terminal panel. Learners can hide it (Hide ▴ / Show ▾); it opens again on the next run. Examples, tasks, projects and the playground also have a **Hide result** button that hides the page preview and the console together; running again shows them.
- Heading ids keep tag names (`` `<header>` and `<nav>` `` → `header-and-nav`) and are made unique per page (`src/lib/lessonParser.js`), so the "On this page" menu can follow every section.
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
- ```` ```git run ````: read-only terminal commands with a Run commands button (Git course). Optional `--- setup` (hidden commands run first) and `--- commands` sections.
- ```` ```try ````: a "Your turn" task. In the step-by-step view it goes into the Practice of the lesson part (section) it sits in.
- ```` ```quiz ````: a practice question for the part it sits in: `--- kind` (choice, output or fill), `--- question`, `--- code` (optional, `___` marks the gap in a fill question), `--- in` (code language if not the course's), `--- right`, `--- wrong` (one per line), `--- why`. **Don't write these by hand**: write them in `tools/quizzes/<course>_<coder|kids>*.txt` and run `python3 tools/add_quizzes.py` (format at the top of that file), then `node tools/check_quizzes.mjs`, which runs every JavaScript "output" question and compares the printed lines (several lines: `` `a` then `b` ``; arrays and objects as the site's console prints them), and lists lesson parts with nothing to practise. Every part should have at least one question. "What you learned"/"Recap" sections stay with the part before them.
- ```` ```video ````: a short narrated clip as a "Watch it" box (`src/components/Video.jsx`): `--- src` (file in `public/videos/`, with a `<name>.jpg` cover), `--- title`, `--- length`. Put it right under the section heading, in both the Coder and Kids files. The clips are made with Manim in `tools/videos/` (see its README); 8 so far (loops, functions, array methods, callbacks, timers/async, specificity, box model, flexbox).
- ```` ```files ```` (projects only): the starting files, with `--- html`, `--- css`, `--- js`. Not shown in the text.
- Test knowledge **cases**: each exercise (not project milestones) has a `--- case` (a short story with every name and value the tests need; the steps then only show in the hint panel). Write them in `tools/cases/<course>_<coder|kids>.txt` and run `python3 tools/add_cases.py [prefix] [--quiet]` (format at the top of that file); `!!` warnings mean a checked technique is missing from the case.
- ```` ```exercise ````: an exercise. In a project, each one is a **milestone**: `--- title`, `--- file` (html, css or js: the tab it opens on), `--- prompt`, `--- steps`, `--- tests`, `--- hint`, and the full files after this milestone in `--- solution_html` / `--- solution_css` / `--- solution_js` (only the files it changes; the others carry over). Project tests get the HTML-task helpers, `getComputedStyle`, `cssRule`…, plus `files()` ({html, css, js} as typed). Every milestone must fail with the previous milestone's solution and pass with its own; the checker tests exactly that. These are collected in order into the Exercises tab (aim for exactly 10) and never shown in the lesson text.

Tasks and exercises use these sections: `--- title`, `--- prompt` (optional), `--- steps` (numbered list), `--- starter`, `--- tests`, `--- hint`, `--- solution`, `--- html` (optional, adds a page preview), `--- lang` (write `html` for an HTML task: the learner types HTML and sees their page; write `git` for a terminal task), `--- setup` (Git tasks: hidden commands run before the learner's).

Test helpers available inside `--- tests`:

- `test("what is checked, in plain words", () => ...)`; async functions are allowed
- `expect(x).toBe(y)`, `.toEqual(y)` (arrays/objects), `.toContain(y)`, `.toBeType("number")`
- `logged()`: array of every line the learner's code printed
- `source()`: the learner's code as typed, for checks like "used a comment"
- `check(condition, "friendly message if it fails")`
- `rerun({ name: value }, { random: [0.1, 0.9] })`: runs the learner's code again quietly, with the starting line `let name = ...` set to another value and `Math.random()` giving these numbers in order; returns the printed lines. Use it to check logic for other inputs (Hacking Tasks before functions are taught).
- HTML tasks also get: `find(sel)`, `findAll(sel)` (array), `textOf(sel)` (trimmed text), `page()` (the typed HTML parsed, including the head), `sendForm(form)` (send a form like a click on Send: runs its submit handlers, then logs the data unless a handler called `preventDefault()`), and `getComputedStyle` for CSS checks (colours come back as `rgb(...)`).
- Git tasks (`--- lang` git) get: `repo(path?)` (the repository you're in: `.exists`, `.dir`, `.branch`, `.branches`, `.commits`, `.messages` newest first, `.messagesOf(branch)`, `.log` [{id, message, parents, files}], `.staged`, `.changed`, `.untracked`, `.clean`, `.files` (working folder), `.committed` (newest commit's files), `.remotes`, `.upstream`, `.merging`, `.conflicts`), `github("owner/name")` (`.exists`, `.branches`, `.messages`, `.messagesOf(b)`, `.files`, `.filesOf(b)`), `ran()` (commands typed), `typed("exact command")` or `typed(/regex/)`, `cwd()`, `config("user.name")`, `read(path)`, `exists(path)`, `isFolder(path)`, plus `logged()` (the terminal lines).
- Git setup-only commands (start with `@`): `@noconfig` (Git doesn't know your name; by default it's Sam, sam@example.com), `@github owner/name [empty]` (a repository on the pretend GitHub; not empty = a First commit with README.md and index.html), `@teammate owner/name file "content" "message"` (someone else pushes), `@fork owner/name you`, `@pages owner/name` (pushes print the site address).
- In Git solutions, write `@ID(Commit message)` where a commit id is needed, then run `node tools/fill_git_ids.cjs src/lessons/git/*.md src/lessons/git/kids/*.md` to write in the real ids. Re-run it (with `@ID(...)` again) if you change that task's setup.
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
- **Every task must fail with its starter code and pass with its solution.** Run `tools/check_lessons.py` on any lesson you change, and `node tools/check_quizzes.mjs` after changing questions.
- Every `##` section is a lesson on its own page: give each one at least one practice question (see `tools/quizzes/`), and keep a section about one idea.
- Every comment like `// 15` in an example must match what the code really prints.
- Use straight quotes in code, never curly quotes.

## Current state and plans

- HTML: all 15 topics are full lessons (Kids and Coder versions).
- JavaScript: all 21 topics are full lessons (Kids and Coder versions).
- CSS: all 18 topics are full lessons (Kids and Coder versions). Tasks give learners the HTML and an empty `<style>` to fill.
- Git & GitHub: all 16 topics are full lessons (Kids and Coder versions), using the pretend terminal. Learners under 13 are told to work with a grown-up on GitHub.
- Build Real Projects: all 8 projects are written (Kids and Coder share the same milestones, checks and solutions; Kids steps show the code to type): 1 Profile Page, 2 Landing Page, 3 Quiz App, 4 To-Do List, 5 Weather App, 6 Photo Gallery, 7 Catch the Star, 8 Portfolio. Learner code in projects must not use the names `test`, `check`, `find`, `findAll`, `page` or `files` (the briefs say so).
- Accessibility: all 12 topics are full lessons (Kids and Coder versions). Mostly HTML tasks; ARIA tasks that need clicks are JavaScript tasks with an `--- html` page, because scripts inside HTML tasks don't run.
- Planned, in this order: Node & npm basics, React, SQL, Node back-end, TypeScript, full-stack projects.
