---
number: 10
title: ARIA Basics
tagline: Extra hints for screen readers!
status: full
minutes: 15
---

**ARIA** = extra words for screen readers. You can't see them, but screen readers hear them.

## Rule one: HTML first

A real `<button>` beats any ARIA. Only use ARIA when HTML can't help.

```quiz
--- kind
choice
--- question
What is ARIA's first rule?
--- right
Use normal HTML first
--- wrong
Use ARIA everywhere
Never use HTML
```

```quiz
--- kind
choice
--- question
Which is better?
--- right
`<button>`
--- wrong
`<div role="button">`
`<span>`
```

## aria-label

Name a button that only has an icon:

```html run
<button aria-label="Close">✖</button>
```

```try
--- lang
html
--- title
Name an icon button
--- prompt
This button only has an emoji. A screen reader might say "magnifying glass tilted left", or nothing useful.
--- steps
1. Change `<button>` to `<button aria-label="Search">`.
--- starter
<input type="search" aria-label="Search the site">
<button>🔍</button>
--- tests
test("The button is named Search", () => expect(find("button").getAttribute("aria-label")).toBe("Search"));
--- hint
`aria-label` gives a name that screen readers read instead of the content.
--- solution
<input type="search" aria-label="Search the site">
<button aria-label="Search">🔍</button>
```

```quiz
--- kind
choice
--- question
How do you name a ✖ button?
--- right
`aria-label="Close"`
--- wrong
`alt="Close"`
Nothing
```

## aria-hidden

Skip decoration: `<span aria-hidden="true">💾</span>`

```quiz
--- kind
choice
--- question
What does `aria-hidden="true"` do?
--- right
Hides decoration from screen readers
--- wrong
Hides it from everyone
Makes it big
```

```quiz
--- kind
choice
--- question
Where should `aria-hidden` go?
--- right
On decoration, like an emoji next to words
--- wrong
On a button
On a link
```

## aria-live

Read out changes, like a score:

```try
--- lang
html
--- title
Announce changes
--- prompt
When the score changes, a screen reader user won't know, unless the box is a **live region**.
--- steps
1. Change `<p id="score">` to `<p id="score" aria-live="polite">`.
--- starter
<button>Add a point</button>
<p id="score">Score: 0</p>
--- tests
test("The score is a polite live region", () => expect(find("#score").getAttribute("aria-live")).toBe("polite"));
--- hint
`polite` waits until the screen reader finishes talking.
--- solution
<button>Add a point</button>
<p id="score" aria-live="polite">Score: 0</p>
```

```quiz
--- kind
choice
--- question
What does `aria-live="polite"` do?
--- right
Reads out changes, like a new score
--- wrong
Makes text polite
Hides changes
```

## aria-current and aria-expanded

| | Means |
| --- | --- |
| `aria-current="page"` | "You are here" |
| `aria-expanded="true"` | "This is open" |

```try
--- title
Open and closed
--- prompt
The menu button should tell screen readers if the menu is open: `aria-expanded` is `"true"` or `"false"`.
--- steps
1. Inside the click function, after the `menu.hidden` line, type:

        button.setAttribute("aria-expanded", String(!menu.hidden));
--- html
<button id="menu-btn" aria-expanded="false">Menu</button>
<ul id="menu" hidden>
  <li><a href="#">Home</a></li>
  <li><a href="#">Games</a></li>
</ul>
--- starter
const button = document.querySelector("#menu-btn");
const menu = document.querySelector("#menu");

button.addEventListener("click", () => {
  menu.hidden = !menu.hidden;

});
--- tests
test("After one click, the menu is open and aria-expanded is true", () => { const b = document.querySelector("#menu-btn"); b.click(); expect(b.getAttribute("aria-expanded")).toBe("true"); });
test("After a second click, aria-expanded is false again", () => { const b = document.querySelector("#menu-btn"); b.click(); expect(b.getAttribute("aria-expanded")).toBe("false"); });
--- hint
`!menu.hidden` is `true` when the menu is showing. `String(...)` turns it into the text `"true"`.
--- solution
const button = document.querySelector("#menu-btn");
const menu = document.querySelector("#menu");

button.addEventListener("click", () => {
  menu.hidden = !menu.hidden;
  button.setAttribute("aria-expanded", String(!menu.hidden));
});
```

```quiz
--- kind
choice
--- question
What does `aria-current="page"` mean?
--- right
"You are here"
--- wrong
"This is new"
"This is broken"
```

## What you learned

- HTML first.
- `aria-label`, `aria-hidden`, `aria-live`.
- `aria-current`, `aria-expanded`.

```exercise
--- lang
html
--- title
A close button
--- case
A screen reader can't read "✖". Give the button the name `Close` with `aria-label`.
--- steps
1. Change `<button>` to `<button aria-label="Close">`.
--- starter
<div class="popup">
  <p>You won!</p>
  <button>✖</button>
</div>
--- tests
test("The button is named Close", () => expect(find("button").getAttribute("aria-label")).toBe("Close"));
--- hint
`aria-label="Close"`
--- solution
<div class="popup">
  <p>You won!</p>
  <button aria-label="Close">✖</button>
</div>
```

```exercise
--- lang
html
--- title
Play and pause
--- case
Name the symbol buttons `Play` and `Pause` with `aria-label`.
--- steps
1. Name the buttons `Play` and `Pause` with `aria-label`.
--- starter
<button>▶</button>
<button>⏸</button>
--- tests
test("The buttons are named Play and Pause", () => expect(findAll("button").map((b) => b.getAttribute("aria-label"))).toEqual(["Play", "Pause"]));
--- hint
One `aria-label` on each.
--- solution
<button aria-label="Play">▶</button>
<button aria-label="Pause">⏸</button>
```

```exercise
--- lang
html
--- title
Hide the decoration
--- case
The button already says "Save". Hide the emoji from screen readers with `<span aria-hidden="true">`.
--- prompt
The button says "Save" already. The emoji is just decoration.
--- steps
1. Change `💾` to `<span aria-hidden="true">💾</span>`.
--- starter
<button>💾 Save</button>
--- tests
test("The emoji is hidden from screen readers", () => check(find('button [aria-hidden="true"]') && textOf('button [aria-hidden="true"]') === "💾", "<span aria-hidden=\"true\">💾</span>"));
test("The button still says Save", () => check(textOf("button").includes("Save"), "Keep the word Save"));
--- hint
Only the emoji goes inside the span.
--- solution
<button><span aria-hidden="true">💾</span> Save</button>
```

```exercise
--- lang
html
--- title
Saved!
--- case
When "Saved!" appears, it should be read out. Add `aria-live="polite"` to the message box.
--- steps
1. Add `aria-live="polite"` to `<p id="msg">`.
--- starter
<button>Save</button>
<p id="msg"></p>
--- tests
test("The message is a polite live region", () => expect(find("#msg").getAttribute("aria-live")).toBe("polite"));
--- hint
`aria-live="polite"`
--- solution
<button>Save</button>
<p id="msg" aria-live="polite"></p>
```

```exercise
--- lang
html
--- title
You are here
--- case
We're on the Games page. Add `aria-current="page"` to the Games link.
--- steps
1. Change `<a href="games.html">` to `<a href="games.html" aria-current="page">`.
--- starter
<nav>
  <a href="index.html">Home</a>
  <a href="games.html">Games</a>
  <a href="art.html">Art</a>
</nav>
--- tests
test("Games is the current page", () => expect(find('a[aria-current="page"]')?.textContent).toBe("Games"));
test("Only one link is current", () => expect(findAll("[aria-current]").length).toBe(1));
--- hint
Only on one link.
--- solution
<nav>
  <a href="index.html">Home</a>
  <a href="games.html" aria-current="page">Games</a>
  <a href="art.html">Art</a>
</nav>
```

```exercise
--- lang
html
--- title
Don't hide buttons
--- case
A hidden button can't be found by screen readers! Remove `aria-hidden="true"` from it.
--- prompt
Someone put `aria-hidden="true"` on a button, so screen readers can't find it!
--- steps
1. Remove `aria-hidden="true"` from the button.
--- starter
<button aria-hidden="true">Next level</button>
--- tests
test("The button is not hidden from screen readers", () => check(!find("button").hasAttribute("aria-hidden"), "Remove aria-hidden"));
--- hint
Delete it.
--- solution
<button>Next level</button>
```
