# Kodelab Junior

A JavaScript course website: 21 picture-card lessons, runnable examples, checked exercises and a playground.

## Run it on your computer

You need Node.js 18 or newer.

```bash
npm install
npm run dev
```

Then open the address it prints (usually http://localhost:5173).

The live site is published automatically to GitHub Pages whenever you push to `main`.

## Publish it

```bash
npm run build
```

This creates a `dist` folder of plain files. Upload that folder to any static host: Netlify (drag and drop the folder), Vercel, or GitHub Pages. No server is needed, because all paths are relative and pages use `#` addresses (for example `#08-functions`).

## How it's organised

| Where | What |
| --- | --- |
| `src/lessons/*.md` | One Markdown file per lesson. The file name is the lesson's address. |
| `public/cards/` | The full-size picture cards (same names as the lessons). |
| `public/thumbs/` | Small versions of the cards for the home page. |
| `public/sandbox.html` | The locked-down frame where learners' code runs. |
| `src/course.js` | Loads the lessons and defines the four stages on the home page. |
| `src/components/` | Editor, runnable example, exercise and console. |
| `src/pages/` | Home, lesson and playground pages. |

## Writing a lesson

A lesson file starts with a small header:

```
---
number: 8
title: Functions
tagline: One line shown under the title.
status: full        # "full" or "starter"
minutes: 35
---
```

The rest is normal Markdown. Every `##` heading becomes a jump button at the top of the lesson. Four special code blocks add interactive parts.

A worked example (read-only, with a **Run example** button):

````
```js run
console.log("Hello!");
```
````

A worked example with a page preview:

````
```page
--- html
<button id="btn">Click</button>
--- js
document.querySelector("#btn").addEventListener("click", () => console.log("hi"));
```
````

A **Your turn** task, shown right where it appears in the lesson. Learners type their code and press Check:

````
```try
--- title
Triple it
--- prompt
Optional short intro.
--- steps
1. Create a function called `triple`.
2. Return `n` times 3.
--- starter
function triple(n) {
}
--- tests
test("triple(2) gives 6", () => expect(triple(2)).toBe(6));
--- hint
Use return.
--- solution
function triple(n) { return n * 3; }
```
````

An **exercise** uses exactly the same sections, but with ```` ```exercise ```` instead of ```` ```try ````. Exercises don't appear in the lesson text: they're collected, in order, into the lesson's **Exercises** tab (aim for 10). Each one unlocks when the previous one passes, and solving all of them marks the lesson as done.

Any task can also have an `--- html` section, which gives it a live page preview.

For every task, the solution is hidden until the learner has failed **Check** 3 times (or solved it). Any task can be opened full screen with **Maximise**: the steps sit on the left, the editor and console on the right, and Esc closes it.

The checks can use `expect(x).toBe(y)` (exact match), `.toEqual(y)` (arrays and objects), `.toContain(y)` and `.toBeType("number")`. `logged()` returns everything the learner's code printed, so `expect(logged()).toContain("Hello Alex")` checks console output.

## What the sandbox does

- Runs code in an iframe with no access to the main page, so learners can't break the site.
- Stops any loop that runs more than a million times, and shows at most 500 console lines.
- Shows friendly hints under common errors, with the line number.
- Gives each run its own `localStorage` that survives between runs (the parent page keeps it), so the storage lessons work.
- Answers the cards' pretend addresses (`api.example.com`, `api.game.com`) with built-in sample data, so the async lessons work offline. Other addresses use the real `fetch`.

Progress, exercise drafts and playground code are saved in the visitor's browser only.
