---
number: 2
title: Meaningful HTML
tagline: The right tag for the job!
status: full
minutes: 15
---

Screen readers read your **tags**. The right tag tells them what each thing **is**.

## Headings in order

| Rule | |
| --- | --- |
| One `<h1>` | The page title |
| Then `<h2>` | Sections |
| Then `<h3>` | Smaller parts |
| No skipping! | Not `<h1>` then `<h3>` |

```try
--- lang
html
--- title
Fix the heading order
--- prompt
The page jumps from `<h1>` straight to `<h3>`.
--- steps
1. Change both `<h3>` to `<h2>` (and `</h3>` to `</h2>`).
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
Which order is right?
--- right
`<h1>`, then `<h2>`
--- wrong
`<h1>`, then `<h4>`
`<h3>`, then `<h1>`
```

## Landmarks

| Tag | Area |
| --- | --- |
| `<header>` | Top |
| `<nav>` | Menu |
| `<main>` | Main content |
| `<footer>` | Bottom |

```try
--- lang
html
--- title
Add the landmarks
--- steps
1. Put `<nav>` before the links and `</nav>` after them.
2. Put `<main>` before the `<h1>` and `</main>` after the `<p>`.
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
Which tag is for the menu?
--- right
`<nav>`
--- wrong
`<main>`
`<footer>`
```

## The right tag

| Want | Use |
| --- | --- |
| Click to do something | `<button>` |
| Go to a page | `<a href>` |
| A list | `<ul>` + `<li>` |

```try
--- lang
html
--- title
A real button
--- prompt
This `<div>` looks like a button, but a keyboard can't reach it and a screen reader doesn't call it a button.
--- steps
1. Change `<div class="btn">` to `<button class="btn">` and `</div>` to `</button>`.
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
Which is best for a click-to-do-something thing?
--- right
`<button>`
--- wrong
`<div>`
`<p>`
```

## What you learned

- Headings in order.
- `<header>`, `<nav>`, `<main>`, `<footer>`.
- Real `<button>`s, not `<div>`s.

```exercise
--- lang
html
--- title
Only one h1
--- case
A page has only one big title. Change the second `<h1>` (`Games`) into an `<h2>`.
--- steps
1. Change `<h1>Games</h1>` to `<h2>Games</h2>`.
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
Headings shouldn't skip a level. Fix the `<h4>` so the headings go h1, h2, h3.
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
Show where the main part of the page is: wrap everything in `<main>`.
--- steps
1. Type `<main>` above the `<h1>` and `</main>` at the end.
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
These links are the menu. Put them inside a `<nav>`.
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
A real button
--- case
A `<span>` can't be pressed with a keyboard. Make it a `<button class="btn">`.
--- steps
1. Change `<span class="btn">` to `<button class="btn">` and `</span>` to `</button>`.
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
This list is made with `<br>`, so a screen reader can't tell it's a list. Make it a `<ul>` with three `<li>`, and remove the `<br>` tags.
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
