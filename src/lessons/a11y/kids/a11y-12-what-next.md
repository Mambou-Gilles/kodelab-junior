---
number: 12
title: What Next?
tagline: Your checklist for every page!
status: full
minutes: 15
---

You finished the course! 🎉

## Your checklist

| Check |
| --- |
| `lang` and a good `<title>` |
| Headings in order, `<main>` |
| `alt` on pictures |
| Clear links and real buttons |
| Works with Tab, focus you can see |
| Strong contrast |
| Big text, zoom allowed |
| Labels on forms |
| Video controls, calm motion |
| ARIA only when needed |
| Test it! |

```try
--- lang
html
--- title
Checklist: the page basics
--- steps
1. `<html lang="en">`
2. `<title>My portfolio</title>`
3. `<main>` before the `<h1>`, `</main>` after the `<p>`.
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
When should you use your checklist?
--- right
On every page you build
--- wrong
Never
Once a year
```

## Fix your old projects

Check the pages you built before!

```try
--- lang
html
--- title
Checklist: a project card
--- prompt
A card from an old project. Use your checklist.
--- steps
1. `alt="The weather app"` on the picture.
2. Change `More` to `See the weather app`.
3. Change `#b0b0b0` to `#1d2433`.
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
What is great practice?
--- right
Fixing your old projects with the checklist
--- wrong
Deleting them
Forgetting them
```

## Learn more

- **MDN Web Docs**
- **The A11Y Project**
- **WebAIM**

```quiz
--- kind
choice
--- question
Which website has clear guides about accessibility?
--- right
MDN Web Docs
--- wrong
A cookbook
A game shop
```

```quiz
--- kind
choice
--- question
Why does accessibility matter?
--- right
Real people use pages in different ways
--- wrong
It doesn't
Only robots use pages
```

## What you learned

- Use the checklist on every page. 💪

```exercise
--- lang
html
--- title
Basics first
--- case
Start with the basics: add `lang="en"` and the title `Robot Club`.
--- steps
1. `<html lang="en">`
2. `<title>Robot Club</title>`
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
Make the menu clear: put the links in a `<nav>`, and mark Home as the current page.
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
Describe your profile picture: alt `Sam smiling`.
--- steps
1. Add `alt="Sam smiling"`.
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
The quiz answers are `<div>`s. Make each answer a `<button>`.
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
The to-do box only has a placeholder. Add the label `New task`.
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
Game button
--- case
The start button is just an icon. Name it `Start the game`.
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
