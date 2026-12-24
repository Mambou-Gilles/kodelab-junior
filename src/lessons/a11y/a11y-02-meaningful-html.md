---
number: 2
title: Meaningful HTML
tagline: The right tag for the job: headings in order, landmarks and real buttons.
status: full
minutes: 35
---

A screen reader doesn't see your colours and fonts. It reads your **HTML tags**, and the tags tell it what each thing **is**. When you use the right tag, the page makes sense to everyone.

## Headings in order

Screen reader users often jump from heading to heading, like a table of contents. So headings must be in order:

| Rule | Example |
| --- | --- |
| One `<h1>` per page: the page's main title | `<h1>My Pets</h1>` |
| `<h2>` for sections, `<h3>` for parts of a section | `<h2>Cats</h2>` then `<h3>Food</h3>` |
| Don't skip levels going down | `<h1>` then `<h3>` ✗ |
| Choose headings for **meaning**, not size | Want it smaller? Use CSS |

```html run
<h1>My Pets</h1>
<h2>Cats</h2>
<h3>What they eat</h3>
<h2>Dogs</h2>
```

```try
--- lang
html
--- title
Fix the heading order
--- prompt
The page jumps from `<h1>` straight to `<h3>`.
--- steps
1. Change the `<h3>` headings to `<h2>`.
--- starter
<h1>My Pets</h1>
<h3>Cats</h3>
<p>Cats sleep a lot.</p>
<h3>Dogs</h3>
<p>Dogs love walks.</p>
--- tests
const levels = () => findAll("h1, h2, h3, h4, h5, h6").map((h) => Number(h.tagName[1]));
const noSkips = () => levels().every((n, i, a) => i === 0 || n <= a[i - 1] + 1);
test("The headings don't skip a level", () => check(noSkips(), "After h1 comes h2, not h3"));
test("There are two h2 headings", () => expect(findAll("h2").length).toBe(2));
--- hint
Remember to change the closing tags too.
--- solution
<h1>My Pets</h1>
<h2>Cats</h2>
<p>Cats sleep a lot.</p>
<h2>Dogs</h2>
<p>Dogs love walks.</p>
```

```quiz
--- kind
choice
--- question
Which heading order is correct?
--- in
html
--- right
`<h1>`, then `<h2>`, then `<h3>`
--- wrong
`<h1>`, then `<h3>`, then `<h2>`
`<h3>`, then `<h1>`
```

## Landmarks

Some tags mark the big **areas** of a page. Screen readers let people jump straight to them, like signs in a shopping centre:

| Tag | Area |
| --- | --- |
| `<header>` | The top: site name and logo |
| `<nav>` | The main menu |
| `<main>` | The main content (once per page) |
| `<footer>` | The bottom: extra links and notes |

```html run
<header>
  <h1>Robot Club</h1>
  <nav>
    <a href="index.html">Home</a>
    <a href="join.html">Join</a>
  </nav>
</header>
<main>
  <h2>Welcome!</h2>
</main>
<footer>Made by the Robot Club</footer>
```

```try
--- lang
html
--- title
Add the landmarks
--- steps
1. Wrap the links in `<nav>`.
2. Wrap the heading and paragraph in `<main>`.
--- starter
<a href="index.html">Home</a>
<a href="games.html">Games</a>
<h1>Welcome</h1>
<p>This is my site.</p>
--- tests
test("The links are inside nav", () => expect(findAll("nav a").length).toBe(2));
test("The h1 and the paragraph are inside main", () => check(find("main h1") && find("main p"), "Wrap them in <main>"));
--- hint
`<nav>` is for menus, `<main>` for the main content.
--- solution
<nav>
  <a href="index.html">Home</a>
  <a href="games.html">Games</a>
</nav>
<main>
  <h1>Welcome</h1>
  <p>This is my site.</p>
</main>
```

```quiz
--- kind
choice
--- question
Which landmark holds the main content (once per page)?
--- right
`<main>`
--- wrong
`<div class="main">`
`<section>` everywhere
```

## The right tag for the job

HTML tags come with free superpowers. A `<button>` can be reached with Tab, pressed with Enter or Space, and a screen reader says "button". A `<div>` with a click event has **none** of that.

| You want… | Use | Not |
| --- | --- | --- |
| Something to click that does an action | `<button>` | `<div onclick>` |
| Something that goes to another page | `<a href>` | `<span onclick>` |
| A list of things | `<ul>` / `<ol>` with `<li>` | lines with `<br>` |
| A heading | `<h1>`–`<h6>` | a big bold `<p>` |
| A table of data | `<table>` | lots of `<div>`s |

```try
--- lang
html
--- title
A real button
--- prompt
This `<div>` looks like a button, but a keyboard can't reach it and a screen reader doesn't call it a button.
--- steps
1. Change the `<div class="btn">` into a `<button class="btn">`.
--- starter
<style>.btn { background: tomato; color: white; padding: 10px; display: inline-block; }</style>
<div class="btn">Start the game</div>
--- tests
test("There is a real button that says Start the game", () => expect(textOf("button.btn")).toBe("Start the game"));
test("There is no fake div button any more", () => check(!find("div.btn"), "Replace the div with a button"));
--- hint
Keep the class, so it keeps its style.
--- solution
<style>.btn { background: tomato; color: white; padding: 10px; display: inline-block; }</style>
<button class="btn">Start the game</button>
```

```quiz
--- kind
choice
--- question
Which is best for something you click to do an action?
--- right
`<button>`
--- wrong
`<div onclick>`
`<span>`
```

## Screen readers listen

Here's roughly what a screen reader says for good HTML: "Robot Club, heading level 1. Navigation, 2 links. Home, link. Join, link. Main. Welcome, heading level 2." With only `<div>`s, it would just read the words with no idea what they are.

```quiz
--- kind
choice
--- question
What does a screen reader say for `<h2>Welcome</h2>`?
--- right
"Welcome, heading level 2"
--- wrong
Nothing
"Big bold text"
```

```quiz
--- kind
choice
--- question
Why do landmarks help screen reader users?
--- right
They can jump straight to areas like the menu or main content
--- wrong
They make the page louder
They change the colours
```

## Common mistakes

| Mistake | Fix |
| --- | --- |
| Two or more `<h1>` | One `<h1>`, then `<h2>`s |
| Picking `<h4>` because it looks nice | Pick by meaning; style with CSS |
| `<div>` or `<span>` as a button | `<button>` |
| No `<main>` | Wrap the main content in `<main>` |
| `<br><br>` to make a list | `<ul><li>` |

```quiz
--- kind
choice
--- question
Which is a common mistake?
--- right
Picking `<h4>` because "it looks the right size"
--- wrong
One `<h1>` per page
Using `<nav>` for the menu
```

```quiz
--- kind
choice
--- question
How should you make a list of things?
--- right
`<ul>` with `<li>`s
--- wrong
Lines with `<br><br>`
Lots of `<div>`s with dashes
```

## What you learned

- Headings in order: one `<h1>`, then `<h2>`, `<h3>`, no skipping.
- Landmarks: `<header>`, `<nav>`, `<main>`, `<footer>`.
- The right tag gives free keyboard and screen reader support: `<button>`, `<a>`, `<ul>`, `<table>`.

```exercise
--- lang
html
--- title
Only one h1
--- case
A page should have only one main title, but this one has two `<h1>`. Change the second one (`Games`) into an `<h2>`.
--- steps
1. There are two `<h1>`. Change the second one (`Games`) into an `<h2>`.
--- starter
<h1>My Site</h1>
<h1>Games</h1>
<p>Snake and Pong.</p>
--- tests
test("There is exactly one h1", () => expect(findAll("h1").length).toBe(1));
test("Games is an h2", () => expect(textOf("h2")).toBe("Games"));
--- hint
One `<h1>` per page.
--- solution
<h1>My Site</h1>
<h2>Games</h2>
<p>Snake and Pong.</p>
```

```exercise
--- lang
html
--- title
No skipping
--- case
Screen reader users jump through headings like a table of contents, and a skipped level confuses them. Fix the `<h4>` so the headings go h1, h2, h3 without skipping.
--- steps
1. Fix the `<h4>` so the headings go h1, h2, h3 without skipping.
--- starter
<h1>Recipes</h1>
<h2>Cakes</h2>
<h4>Chocolate cake</h4>
--- tests
const levels = () => findAll("h1, h2, h3, h4, h5, h6").map((h) => Number(h.tagName[1]));
const noSkips = () => levels().every((n, i, a) => i === 0 || n <= a[i - 1] + 1);
test("The headings don't skip a level", () => check(noSkips(), "After h2 comes h3"));
test("Chocolate cake is still a heading", () => expect(textOf("h3")).toBe("Chocolate cake"));
--- hint
`<h4>` → `<h3>`
--- solution
<h1>Recipes</h1>
<h2>Cakes</h2>
<h3>Chocolate cake</h3>
```

```exercise
--- lang
html
--- title
Add main
--- case
Screen readers can jump straight to the main content, but only if it's marked. Wrap the heading and the paragraphs in `<main>`.
--- steps
1. Wrap the heading and the paragraphs in `<main>`.
--- starter
<h1>About me</h1>
<p>I like robots.</p>
<p>I also like pizza.</p>
--- tests
test("The content is inside main", () => check(find("main h1") && findAll("main p").length === 2, "Wrap everything in <main>"));
--- hint
`<main>` ... `</main>`
--- solution
<main>
  <h1>About me</h1>
  <p>I like robots.</p>
  <p>I also like pizza.</p>
</main>
```

```exercise
--- lang
html
--- title
A menu in nav
--- case
These three links are the site's menu, but nothing says so. Put them inside a `<nav>`.
--- steps
1. Put the three links inside a `<nav>`.
--- starter
<a href="index.html">Home</a>
<a href="art.html">Art</a>
<a href="contact.html">Contact</a>
<h1>My Art</h1>
--- tests
test("All 3 links are inside nav", () => expect(findAll("nav a").length).toBe(3));
test("The h1 is not inside nav", () => check(!find("nav h1"), "Only the links go in <nav>"));
--- hint
`<nav>` before the first link, `</nav>` after the last.
--- solution
<nav>
  <a href="index.html">Home</a>
  <a href="art.html">Art</a>
  <a href="contact.html">Contact</a>
</nav>
<h1>My Art</h1>
```

```exercise
--- lang
html
--- title
Header and footer
--- case
Mark the top and bottom of the page: wrap the `<h1>` in a `<header>`, and wrap the last line in a `<footer>`.
--- steps
1. Wrap the `<h1>` in a `<header>`.
2. Wrap the last line in a `<footer>`.
--- starter
<h1>Robot Club</h1>
<main><p>Welcome to the club!</p></main>
<p>Made by Sam</p>
--- tests
test("The h1 is inside header", () => check(find("header h1"), "Wrap the h1 in <header>"));
test("Made by Sam is inside footer", () => check(textOf("footer").includes("Made by Sam"), "Wrap the last line in <footer>"));
--- hint
`<header>` for the top, `<footer>` for the bottom.
--- solution
<header>
  <h1>Robot Club</h1>
</header>
<main><p>Welcome to the club!</p></main>
<footer>
  <p>Made by Sam</p>
</footer>
```

```exercise
--- lang
html
--- title
A real button
--- case
A `<span>` styled as a button can't be reached with a keyboard. Change the `<span class="btn">` into a `<button class="btn">`.
--- steps
1. Change the `<span class="btn">` into a `<button class="btn">`.
--- starter
<style>.btn { background: navy; color: white; padding: 8px; }</style>
<span class="btn">Save</span>
--- tests
test("There is a button that says Save", () => expect(textOf("button")).toBe("Save"));
test("There is no span any more", () => check(!find("span.btn"), "Use <button>"));
--- hint
Keep the class.
--- solution
<style>.btn { background: navy; color: white; padding: 8px; }</style>
<button class="btn">Save</button>
```

```exercise
--- lang
html
--- title
A real list
--- case
This packing "list" is made of lines and `<br>`, so a screen reader can't tell it's a list of 3 things. Turn it into a `<ul>` with three `<li>`, and remove the `<br>` tags.
--- prompt
This "list" is made of lines and `<br>`. A screen reader can't tell it's a list of 3 things.
--- steps
1. Turn it into a `<ul>` with three `<li>`.
2. Remove the `<br>` tags.
--- starter
<h2>To pack</h2>
<p>- Torch<br>- Map<br>- Snacks</p>
--- tests
test("There is a list with 3 items", () => expect(findAll("ul li").length).toBe(3));
test("No <br> tags are left", () => check(!find("br"), "A list doesn't need <br>"));
test("The items are Torch, Map and Snacks", () => expect(findAll("li").map((li) => li.textContent.trim())).toEqual(["Torch", "Map", "Snacks"]));
--- hint
`<ul><li>Torch</li>...</ul>`
--- solution
<h2>To pack</h2>
<ul>
  <li>Torch</li>
  <li>Map</li>
  <li>Snacks</li>
</ul>
```

```exercise
--- lang
html
--- title
Real headings
--- case
These section titles are just bold text, so they don't show up in the screen reader's list of headings. Turn each `<p><b>...</b></p>` into an `<h2>`.
--- prompt
These section titles are just bold text.
--- steps
1. Turn each `<p><b>...</b></p>` into an `<h2>`.
--- starter
<h1>My Week</h1>
<p><b>Monday</b></p>
<p>Football.</p>
<p><b>Tuesday</b></p>
<p>Coding club.</p>
--- tests
test("Monday and Tuesday are h2 headings", () => expect(findAll("h2").map((h) => h.textContent.trim())).toEqual(["Monday", "Tuesday"]));
test("There is no bold text pretending to be a heading", () => check(!find("b"), "Remove the <b> tags"));
--- hint
`<h2>Monday</h2>`
--- solution
<h1>My Week</h1>
<h2>Monday</h2>
<p>Football.</p>
<h2>Tuesday</h2>
<p>Coding club.</p>
```

```exercise
--- lang
html
--- title
A real link
--- case
This `<span>` pretends to be a link, but keyboards can't reach it. Replace it with a real link: `<a href="games.html">My games</a>`.
--- prompt
This `<span>` pretends to be a link. Keyboards can't reach it.
--- steps
1. Replace it with a real link: `<a href="games.html">My games</a>`.
--- starter
<style>.link { color: blue; text-decoration: underline; cursor: pointer; }</style>
<p>See <span class="link">My games</span></p>
--- tests
test("There is a real link to games.html", () => check(find('a[href="games.html"]') && textOf("a") === "My games", "<a href=\"games.html\">My games</a>"));
test("The fake span link is gone", () => check(!find("span.link"), "Remove the span"));
--- hint
Links that go to a page are `<a href="...">`.
--- solution
<p>See <a href="games.html">My games</a></p>
```

```exercise
--- lang
html
--- title
Challenge: rebuild the page
--- case
This page is made only of `<div>`s; rebuild it with meaningful tags. The site name goes in a `<header>` as an `<h1>`, the links go in a `<nav>` inside the header, the welcome text goes in `<main>` with `Welcome!` as an `<h2>`, and the last line goes in a `<footer>`.
--- prompt
This page is made only of `<div>`s. Rebuild it with meaningful tags.
--- steps
1. The site name goes in a `<header>` as an `<h1>`.
2. The links go in a `<nav>` inside the header.
3. The welcome text goes in `<main>`, with `Welcome!` as an `<h2>`.
4. The last line goes in a `<footer>`.
--- starter
<div class="top">Robot Club</div>
<div class="menu"><a href="index.html">Home</a> <a href="join.html">Join</a></div>
<div class="title">Welcome!</div>
<div>We build robots every Friday.</div>
<div class="bottom">Made by Sam</div>
--- tests
const levels = () => findAll("h1, h2, h3, h4, h5, h6").map((h) => Number(h.tagName[1]));
const noSkips = () => levels().every((n, i, a) => i === 0 || n <= a[i - 1] + 1);
test("The header holds the h1 Robot Club", () => expect(textOf("header h1")).toBe("Robot Club"));
test("The links are in nav, inside the header", () => expect(findAll("header nav a").length).toBe(2));
test("main holds the h2 Welcome! and the text", () => check(textOf("main h2") === "Welcome!" && textOf("main").includes("Friday"), "Put the h2 and the text in <main>"));
test("The footer holds Made by Sam", () => check(textOf("footer").includes("Made by Sam"), "Use <footer>"));
test("The headings are in order", () => check(noSkips() && levels()[0] === 1, "h1 first, then h2"));
--- hint
Top to bottom: header (h1 + nav), main (h2 + p), footer.
--- solution
<header>
  <h1>Robot Club</h1>
  <nav>
    <a href="index.html">Home</a>
    <a href="join.html">Join</a>
  </nav>
</header>
<main>
  <h2>Welcome!</h2>
  <p>We build robots every Friday.</p>
</main>
<footer>
  <p>Made by Sam</p>
</footer>
```
