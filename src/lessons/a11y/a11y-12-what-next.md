---
number: 12
title: What Next?
tagline: Your accessibility checklist, fixing your old projects, and where to learn more.
status: full
minutes: 30
---

You've finished the Accessibility course! 🎉 You now know more about accessibility than many professional web developers. Here's how to keep using it.

## Your checklist

Use this for **every** page you build:

| ✔ | Check | Topic |
| --- | --- | --- |
| ☐ | `<html lang="...">` and a clear `<title>` | 1 |
| ☐ | One `<h1>`, headings in order, landmarks (`header`, `nav`, `main`, `footer`) | 2 |
| ☐ | Every picture has a good `alt` (or `alt=""` for decoration) | 3 |
| ☐ | Links say where they go; buttons for actions, links for places | 4 |
| ☐ | Everything works with Tab, Enter and Space; focus is always visible | 5 |
| ☐ | Text contrast at least 4.5:1; never colour alone | 6 |
| ☐ | Text 16px or more, `line-height` 1.5+, zoom allowed | 7 |
| ☐ | Every form box has a label; clear errors | 8 |
| ☐ | Media has controls and captions; motion respects `prefers-reduced-motion` | 9 |
| ☐ | ARIA only where HTML can't do it | 10 |
| ☐ | Tested with keyboard, zoom, Lighthouse and a screen reader | 11 |

```try
--- lang
html
--- title
Checklist: the page basics
--- steps
1. Add `lang="en"`.
2. Give the page the title `My portfolio`.
3. Wrap the content in `<main>`.
--- starter
<!DOCTYPE html>
<html>
<head>
  <title></title>
</head>
<body>
  <h1>Hi, I'm Sam</h1>
  <p>I build websites.</p>
</body>
</html>
--- tests
test("lang is en", () => expect(page().documentElement.getAttribute("lang")).toBe("en"));
test("The title is My portfolio", () => expect(page().title).toBe("My portfolio"));
test("The content is in main", () => check(find("main h1") && find("main p"), "Wrap it in <main>"));
--- hint
Three fixes from Topics 1 and 2.
--- solution
<!DOCTYPE html>
<html lang="en">
<head>
  <title>My portfolio</title>
</head>
<body>
  <main>
    <h1>Hi, I'm Sam</h1>
    <p>I build websites.</p>
  </main>
</body>
</html>
```

```quiz
--- kind
choice
--- question
Which belongs on your accessibility checklist?
--- right
Good alt text, labels, contrast and keyboard access
--- wrong
More animations
Tiny text
```

## Fix your old projects

Go back to what you built in the other courses (your profile page, your quiz app, your portfolio) and run the checklist on each one. It's the best practice there is, and accessible projects impress people who look at your portfolio.

```try
--- lang
html
--- title
Checklist: a project card
--- prompt
A card from an old project. Use your checklist.
--- steps
1. Give the picture an alt.
2. Change `More` to `See the weather app`.
3. Make the grey text dark enough (4.5:1).
--- starter
<style>
  .card p { color: #b0b0b0; }
</style>
<div class="card">
  <img src="me.png">
  <h2>Weather app</h2>
  <p>Shows the weather in any city.</p>
  <a href="weather.html">More</a>
</div>
--- tests
const lum = (c) => { const [r, g, b] = c.match(/\d+(\.\d+)?/g).slice(0, 3).map(Number).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const bgOf = (el) => { while (el) { const c = getComputedStyle(el).backgroundColor; if (c && c !== "rgba(0, 0, 0, 0)" && c !== "transparent") return c; el = el.parentElement; } return "rgb(255, 255, 255)"; };
const contrast = (el) => { const a = lum(getComputedStyle(el).color), b = lum(bgOf(el)); return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05); };
test("The picture has alt text", () => check((find("img").getAttribute("alt") || "").trim(), "Add alt"));
test("The link says See the weather app", () => expect(textOf("a")).toBe("See the weather app"));
test("The text has enough contrast", () => check(contrast(find(".card p")) >= 4.5, "Darker text"));
--- hint
Topics 3, 4 and 6.
--- solution
<style>
  .card p { color: #1d2433; }
</style>
<div class="card">
  <img src="me.png" alt="The weather app">
  <h2>Weather app</h2>
  <p>Shows the weather in any city.</p>
  <a href="weather.html">See the weather app</a>
</div>
```

```quiz
--- kind
choice
--- question
What is great practice after this course?
--- right
Run the checklist on your old projects and fix them
--- wrong
Delete your old projects
Never look at them again
```

## Where to learn more

| Resource | What it is |
| --- | --- |
| **MDN Web Docs: Accessibility** | Clear guides for every topic, free |
| **WCAG** (Web Content Accessibility Guidelines) | The official rules most countries use. Levels A, AA and AAA; most sites aim for **AA** |
| **The A11Y Project** | A friendly checklist and articles |
| **WebAIM** | Contrast checker, the WAVE tool and lots of articles |

```quiz
--- kind
choice
--- question
What are WCAG?
--- right
The official accessibility guidelines most countries use
--- wrong
A kind of CSS
A screen reader
```

```quiz
--- kind
choice
--- question
Which level do most websites aim for?
--- right
AA
--- wrong
Z
None
```

## Keep it in your head

Accessibility isn't an extra you add at the end. It's part of building **well**, like spelling in writing. The more you do it, the more natural it gets. And remember why: real people, using your pages in lots of different ways.

```quiz
--- kind
choice
--- question
When should you think about accessibility?
--- right
All the time, as part of building well
--- wrong
Only at the end
Only if someone complains
```

```quiz
--- kind
choice
--- question
Why does accessibility matter?
--- right
Real people use pages in lots of different ways
--- wrong
It makes pages heavier
It's only for big companies
```

## What you learned

- A checklist for every page.
- Practise by fixing your old projects.
- MDN, WCAG, The A11Y Project and WebAIM help you go further.

```exercise
--- lang
html
--- title
Basics first
--- case
Start the Robot Club page with the basics: add `lang="en"` and the title `Robot Club`.
--- steps
1. Add `lang="en"` and the title `Robot Club`.
--- starter
<!DOCTYPE html>
<html>
<head>
  <title>Untitled</title>
</head>
<body><h1>Robot Club</h1></body>
</html>
--- tests
test("lang is en", () => expect(page().documentElement.getAttribute("lang")).toBe("en"));
test("The title is Robot Club", () => expect(page().title).toBe("Robot Club"));
--- hint
Topic 1.
--- solution
<!DOCTYPE html>
<html lang="en">
<head>
  <title>Robot Club</title>
</head>
<body><h1>Robot Club</h1></body>
</html>
```

```exercise
--- lang
html
--- title
The menu
--- case
Make the menu clear: put the links in a `<nav>`, and mark the Home link as the current page.
--- steps
1. Put the links in a `<nav>`.
2. Mark the Home link as the current page.
--- starter
<a href="index.html">Home</a>
<a href="about.html">About</a>
--- tests
test("The links are in nav", () => expect(findAll("nav a").length).toBe(2));
test("Home is the current page", () => expect(find('a[aria-current="page"]')?.textContent).toBe("Home"));
--- hint
Topics 2 and 10.
--- solution
<nav>
  <a href="index.html" aria-current="page">Home</a>
  <a href="about.html">About</a>
</nav>
```

```exercise
--- lang
html
--- title
Profile picture
--- case
Your profile picture needs a description. Give it the alt `Sam smiling`.
--- steps
1. Give your profile picture the alt `Sam smiling`.
--- starter
<img src="me.png" class="avatar">
--- tests
test("The alt is Sam smiling", () => expect(find("img").getAttribute("alt")).toBe("Sam smiling"));
--- hint
Topic 3.
--- solution
<img src="me.png" class="avatar" alt="Sam smiling">
```

```exercise
--- lang
html
--- title
Quiz buttons
--- case
In the Quiz App project, the answers are `<div>`s that keyboards can't reach. Make each answer a `<button>`.
--- prompt
From the Quiz App project: the answers are `<div>`s.
--- steps
1. Make each answer a `<button>`.
--- starter
<p>What is 2 + 2?</p>
<div class="answer">3</div>
<div class="answer">4</div>
--- tests
test("Both answers are buttons", () => expect(findAll("button.answer").map((b) => b.textContent.trim())).toEqual(["3", "4"]));
test("No div answers are left", () => check(!find("div.answer"), "Use <button>"));
--- hint
Keep the class.
--- solution
<p>What is 2 + 2?</p>
<button class="answer">3</button>
<button class="answer">4</button>
```

```exercise
--- lang
html
--- title
To-do box
--- case
In the To-Do List project, the box has only a placeholder. Add the label `New task`.
--- prompt
From the To-Do List project: the box has only a placeholder.
--- steps
1. Add the label `New task`.
--- starter
<input id="task" placeholder="New task">
<button>Add</button>
--- tests
test("The box has the label New task", () => check(find("#task").labels.length && /new task/i.test(find("#task").labels[0].textContent), "<label for=\"task\">New task</label>"));
--- hint
Topic 8.
--- solution
<label for="task">New task</label>
<input id="task" placeholder="New task">
<button>Add</button>
```

```exercise
--- lang
html
--- title
Weather result
--- case
In the Weather App project, the result changes after a search, and screen reader users should hear it. Make `#result` a polite live region.
--- prompt
From the Weather App project: the result changes after a search.
--- steps
1. Make `#result` a polite live region.
--- starter
<label for="city">City</label>
<input id="city">
<button>Search</button>
<p id="result"></p>
--- tests
test("The result is a polite live region", () => expect(find("#result").getAttribute("aria-live")).toBe("polite"));
--- hint
Topic 10.
--- solution
<label for="city">City</label>
<input id="city">
<button>Search</button>
<p id="result" aria-live="polite"></p>
```

```exercise
--- lang
html
--- title
Gallery motion
--- case
In the Photo Gallery project, pictures zoom on hover. Turn off the `transition` of `.photo` for people who want less motion.
--- prompt
From the Photo Gallery project: pictures zoom on hover.
--- steps
1. Turn off the `transition` of `.photo` for people who want less motion.
--- starter
<style>
  .photo { transition: transform 0.5s; }
  .photo:hover { transform: scale(1.2); }

</style>
<img src="cat.jpg" alt="A grey cat" class="photo" width="150">
--- tests
test("With reduced motion, the photo has no transition", () => { const r = mediaRule("prefers-reduced-motion: reduce", ".photo"); check(r && /none|^0s/.test(r.transition || r.transitionDuration || ""), "@media (prefers-reduced-motion: reduce) { .photo { transition: none; } }"); });
--- hint
Topic 9.
--- solution
<style>
  .photo { transition: transform 0.5s; }
  .photo:hover { transform: scale(1.2); }
  @media (prefers-reduced-motion: reduce) {
    .photo { transition: none; }
  }
</style>
<img src="cat.jpg" alt="A grey cat" class="photo" width="150">
```

```exercise
--- lang
html
--- title
Game button
--- case
In Catch the Star, the start button is only an icon. Name the button `Start the game`.
--- prompt
From Catch the Star: the start button is an icon.
--- steps
1. Name the button `Start the game`.
--- starter
<button id="start">▶</button>
--- tests
test("The button is named Start the game", () => expect(find("button").getAttribute("aria-label")).toBe("Start the game"));
--- hint
Topic 10.
--- solution
<button id="start" aria-label="Start the game">▶</button>
```

```exercise
--- lang
html
--- title
Readable about text
--- case
The about text is small and cramped. Make it at least 16px, with a `line-height` of 1.5 or more.
--- steps
1. Make the about text at least 16px, with a `line-height` of 1.5 or more.
--- starter
<style>
  .about { font-size: 13px; line-height: 1.1; }
</style>
<p class="about">I love building games and helping friends learn to code.</p>
--- tests
test("The text is at least 16px", () => check(parseFloat(getComputedStyle(find(".about")).fontSize) >= 16, "font-size: 1.125rem"));
test("line-height is 1.5 or more", () => { const s = getComputedStyle(find(".about")); check(parseFloat(s.lineHeight) / parseFloat(s.fontSize) >= 1.5, "line-height: 1.6"); });
--- hint
Topic 7.
--- solution
<style>
  .about { font-size: 1.125rem; line-height: 1.6; }
</style>
<p class="about">I love building games and helping friends learn to code.</p>
```

```exercise
--- lang
html
--- title
Challenge: the portfolio
--- case
Run the whole checklist on Sam's portfolio. It needs `lang="en"` and the title `Sam's portfolio`; a skip link to `#main` first, and `<main id="main">`; the menu links in a `<nav>`; an alt on the picture; the project link saying `See my quiz app`; the contact box labelled `Email`; and a `:focus-visible` outline on buttons and links (no `outline: none`).
--- prompt
Run the whole checklist on this portfolio page.
--- steps
1. `lang="en"` and the title `Sam's portfolio`.
2. A skip link to `#main` first, and `<main id="main">`.
3. The menu links in a `<nav>`.
4. The picture has an alt.
5. The project link says `See my quiz app`.
6. The contact box has the label `Email`.
7. Buttons and links have a `:focus-visible` outline (no `outline: none`).
--- starter
<!DOCTYPE html>
<html>
<head>
  <title>Home</title>
  <style>
    a, button { outline: none; }
  </style>
</head>
<body>
  <a href="index.html">Home</a>
  <a href="contact.html">Contact</a>
  <main>
    <h1>Sam's portfolio</h1>
    <img src="me.png">
    <a href="quiz.html">Click here</a>
    <input id="email" type="email" placeholder="Email">
    <button>Send</button>
  </main>
</body>
</html>
--- tests
test("lang is en and the title is Sam's portfolio", () => check(page().documentElement.getAttribute("lang") === "en" && page().title === "Sam's portfolio", "lang=\"en\" and the title"));
test("A skip link to #main comes first, and main has the id main", () => check(findAll("a")[0].getAttribute("href") === "#main" && find("main#main"), "Skip link first, <main id=\"main\">"));
test("The menu links are in nav", () => check(find('nav a[href="index.html"]') && find('nav a[href="contact.html"]'), "Wrap the menu in <nav>"));
test("The picture has alt text", () => check((find("img").getAttribute("alt") || "").trim(), "Add alt"));
test("The project link says See my quiz app", () => expect(textOf('a[href="quiz.html"]')).toBe("See my quiz app"));
test("The email box has the label Email", () => check(find("#email").labels.length && /email/i.test(find("#email").labels[0].textContent), "<label for=\"email\">Email</label>"));
test("Links and buttons have a visible focus style", () => { const css = page().querySelector("style").textContent; const r = cssRule("a:focus-visible, button:focus-visible") || cssRule("a:focus-visible"); check(!/outline:\s*none/.test(css) && r && r.outlineStyle === "solid", "a:focus-visible, button:focus-visible { outline: 3px solid orange; }"); });
--- hint
Go through the checklist one line at a time.
--- solution
<!DOCTYPE html>
<html lang="en">
<head>
  <title>Sam's portfolio</title>
  <style>
    a:focus-visible, button:focus-visible { outline: 3px solid orange; }
  </style>
</head>
<body>
  <a href="#main" class="skip">Skip to content</a>
  <nav>
    <a href="index.html">Home</a>
    <a href="contact.html">Contact</a>
  </nav>
  <main id="main">
    <h1>Sam's portfolio</h1>
    <img src="me.png" alt="Sam smiling">
    <a href="quiz.html">See my quiz app</a>
    <label for="email">Email</label>
    <input id="email" type="email" placeholder="Email">
    <button>Send</button>
  </main>
</body>
</html>
```
