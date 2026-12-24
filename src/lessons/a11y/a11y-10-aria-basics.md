---
number: 10
title: ARIA Basics
tagline: Extra labels and hints for screen readers, when HTML alone isn't enough.
status: full
minutes: 35
---

**ARIA** is a set of extra attributes, all starting with `aria-`, that give screen readers information HTML can't give by itself. They change nothing you can see: they only change what assistive technology hears.

## Rule one: HTML first

The most important ARIA rule is: **don't use ARIA if a normal HTML tag can do the job.** A `<button>` is always better than `<div role="button">`. ARIA only adds words for the screen reader; it doesn't add keyboard support or behaviour. Bad ARIA is worse than no ARIA.

| Instead of… | Use |
| --- | --- |
| `<div role="button">` | `<button>` |
| `<span role="link">` | `<a href>` |
| `<div role="navigation">` | `<nav>` |
| `aria-label` on a box that has a `<label>` | Just the `<label>` |

```quiz
--- kind
choice
--- question
What is the first rule of ARIA?
--- right
Don't use ARIA if a normal HTML tag can do the job
--- wrong
Use ARIA on every element
ARIA replaces HTML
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
`<span role="button">`
```

## aria-label: a name for icon buttons

A button with only an icon or emoji has no clear name. `aria-label` gives it one:

```html run
<button aria-label="Close">✖</button>
<button aria-label="Play">▶</button>
```

```try
--- lang
html
--- title
Name an icon button
--- prompt
This button only has an emoji. A screen reader might say "magnifying glass tilted left", or nothing useful.
--- steps
1. Add `aria-label="Search"` to the button.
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
An icon button only has ✖. How do you name it?
--- right
`aria-label="Close"`
--- wrong
`alt="Close"` on the button
`title="✖"`
```

## aria-hidden: skip decoration

`aria-hidden="true"` hides something from screen readers, but not from eyes. Use it for decorative icons next to text that already says everything:

```html run
<button><span aria-hidden="true">💾</span> Save</button>
```

Never put `aria-hidden` on something people can click or focus.

```quiz
--- kind
choice
--- question
What does `aria-hidden="true"` do?
--- right
Hides something from screen readers, but not from eyes
--- wrong
Hides it from everyone
Makes it bigger
```

```quiz
--- kind
choice
--- question
Where should `aria-hidden` never go?
--- right
On something people can click or focus
--- wrong
On a decorative emoji next to text
On a decorative icon
```

## aria-live: announce changes

When part of the page changes by itself (a score, a "Saved!" message, a timer), screen reader users don't notice. A **live region** reads the change out loud:

| Value | When |
| --- | --- |
| `aria-live="polite"` | Most of the time: waits until the screen reader finishes |
| `aria-live="assertive"` | Only for urgent things: interrupts right away |

```try
--- lang
html
--- title
Announce changes
--- prompt
When the score changes, a screen reader user won't know, unless the box is a **live region**.
--- steps
1. Add `aria-live="polite"` to the score paragraph.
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
Which live region waits until the screen reader finishes talking?
--- right
`aria-live="polite"`
--- wrong
`aria-live="assertive"`
`aria-live="loud"`
```

## aria-current: where am I?

In a menu, mark the link for the page you're on with `aria-current="page"`. The screen reader says "current page":

```html run
<nav>
  <a href="index.html" aria-current="page">Home</a>
  <a href="games.html">Games</a>
</nav>
```

```quiz
--- kind
choice
--- question
What does `aria-current="page"` tell screen reader users?
--- right
This menu link is the page they're on
--- wrong
This page is new
This link is broken
```

```quiz
--- kind
choice
--- question
How many links in a menu should have `aria-current="page"`?
--- right
One
--- wrong
All of them
None
```

## aria-expanded: open or closed?

Buttons that open and close something (a menu, a dropdown) say whether it's open with `aria-expanded="true"` or `"false"`. JavaScript updates it on every click:

```js
button.setAttribute("aria-expanded", "true");
```

```try
--- title
Open and closed
--- prompt
The menu button should tell screen readers if the menu is open: `aria-expanded` is `"true"` or `"false"`.
--- steps
1. When the button is clicked, show or hide the menu (the starter does this).
2. Also set `aria-expanded` on the button: `"true"` when the menu is shown, `"false"` when it's hidden. Use `button.setAttribute("aria-expanded", ...)`.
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
What does `aria-expanded="true"` on a menu button mean?
--- right
The menu it controls is open
--- wrong
The button is big
The button is broken
```

## Common mistakes

| Mistake | Fix |
| --- | --- |
| `<div role="button" onclick>` | `<button>` |
| Icon button with no name | `aria-label` |
| `aria-hidden="true"` on a button | Only on decoration |
| `aria-live="assertive"` everywhere | Use `polite` |
| `aria-expanded` that never changes | Update it in JavaScript |

```quiz
--- kind
choice
--- question
Which is an ARIA mistake?
--- right
`aria-expanded` that never changes when the menu opens
--- wrong
`aria-label` on an icon button
`aria-live="polite"` on a score
```

```quiz
--- kind
choice
--- question
Which should you use most of the time?
--- right
`aria-live="polite"`
--- wrong
`aria-live="assertive"` everywhere
No live regions ever
```

## What you learned

- HTML first; ARIA only when HTML can't do it.
- `aria-label` names icon buttons; `aria-hidden` skips decoration.
- `aria-live="polite"` announces changes.
- `aria-current="page"` and `aria-expanded` describe state.

```exercise
--- lang
html
--- title
A close button
--- case
A screen reader can't read "✖" as a word. Give the ✖ button the name `Close` with `aria-label`.
--- steps
1. Give the ✖ button the name `Close` with `aria-label`.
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
The media buttons only show symbols. Name them `Play` and `Pause` with `aria-label`.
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
The button already says "Save", and the emoji is just decoration that a screen reader would read aloud. Wrap the emoji in `<span aria-hidden="true">`.
--- prompt
The button says "Save" already. The emoji is just decoration.
--- steps
1. Wrap the emoji in `<span aria-hidden="true">`.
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
When "Saved!" appears, a screen reader user should hear it. Make the message box a polite live region.
--- steps
1. Make the message box a polite live region, so "Saved!" will be read out.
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
Help screen reader users know where they are: we're on the Games page, so add `aria-current="page"` to the Games link.
--- steps
1. We're on the Games page. Add `aria-current="page"` to the Games link.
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
HTML first
--- case
The first rule of ARIA is to use real HTML when you can. Replace the `<div role="button" tabindex="0">` with a `<button>`.
--- prompt
This is a fake button made with ARIA. A real button is better.
--- steps
1. Replace the `<div role="button" tabindex="0">` with a `<button>`.
--- starter
<div role="button" tabindex="0">Start</div>
--- tests
test("There is a real Start button", () => expect(textOf("button")).toBe("Start"));
test("There is no role=button any more", () => check(!find('[role="button"]'), "Use <button>"));
--- hint
`<button>Start</button>`
--- solution
<button>Start</button>
```

```exercise
--- lang
html
--- title
Don't hide buttons
--- case
Someone put `aria-hidden="true"` on a button, so screen readers can't find it. Remove `aria-hidden="true"` from the button.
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

```exercise
--- title
Announce the score
--- case
The score box is already a live region, so changes to it are read out. Make a `let points = 0`; when `#add` is clicked, add 1 to `points` and set the score's `innerText` to `"Score: " + points`.
--- prompt
The score box is already a live region. Now update it when the button is clicked.
--- steps
1. Make a `let points = 0`.
2. When `#add` is clicked, add 1 to `points` and set the score's `innerText` to `"Score: " + points`.
--- html
<button id="add">Add a point</button>
<p id="score" aria-live="polite">Score: 0</p>
--- starter
const add = document.querySelector("#add");
const score = document.querySelector("#score");
--- tests
test("After 2 clicks the score says Score: 2", () => { const b = document.querySelector("#add"); b.click(); b.click(); expect(document.querySelector("#score").innerText).toBe("Score: 2"); });
test("The score is still a live region", () => expect(document.querySelector("#score").getAttribute("aria-live")).toBe("polite"));
--- hint
`add.addEventListener("click", () => { points = points + 1; score.innerText = "Score: " + points; });`
--- solution
const add = document.querySelector("#add");
const score = document.querySelector("#score");
let points = 0;

add.addEventListener("click", () => {
  points = points + 1;
  score.innerText = "Score: " + points;
});
```

```exercise
--- title
Open the answer
--- case
A "Show answer" button opens a hidden answer, and `aria-expanded` must stay up to date. When `#show` is clicked, flip `answer.hidden`, and set `aria-expanded` to `"true"` or `"false"` to match.
--- prompt
A "Show answer" button opens a hidden answer. Keep `aria-expanded` up to date.
--- steps
1. When `#show` is clicked, flip `answer.hidden`.
2. Set `aria-expanded` to `"true"` or `"false"` to match.
--- html
<button id="show" aria-expanded="false">Show answer</button>
<p id="answer" hidden>Paris</p>
--- starter
const show = document.querySelector("#show");
const answer = document.querySelector("#answer");
--- tests
test("One click shows the answer and sets aria-expanded to true", () => { const b = document.querySelector("#show"); b.click(); check(!document.querySelector("#answer").hidden, "Show the answer"); expect(b.getAttribute("aria-expanded")).toBe("true"); });
test("A second click hides it and sets aria-expanded to false", () => { const b = document.querySelector("#show"); b.click(); check(document.querySelector("#answer").hidden, "Hide it again"); expect(b.getAttribute("aria-expanded")).toBe("false"); });
--- hint
Same as the menu in the lesson.
--- solution
const show = document.querySelector("#show");
const answer = document.querySelector("#answer");

show.addEventListener("click", () => {
  answer.hidden = !answer.hidden;
  show.setAttribute("aria-expanded", String(!answer.hidden));
});
```

```exercise
--- lang
html
--- title
Challenge: the game toolbar
--- case
Fix this game toolbar. The icon buttons get the names `Restart`, `Sound on` and `Help`. The fake `<div role="button">` becomes a real `<button>` with the text `Pause`. The emoji in the Save button is hidden from screen readers. The `#status` box becomes a polite live region.
--- prompt
Fix this toolbar.
--- steps
1. The icon buttons get the names `Restart`, `Sound on` and `Help`.
2. The fake `<div role="button">` becomes a real `<button>` with the text `Pause`.
3. The emoji in the Save button is hidden from screen readers.
4. The `#status` box becomes a polite live region.
--- starter
<div class="toolbar">
  <button>🔄</button>
  <button>🔊</button>
  <button>❓</button>
  <div role="button" tabindex="0">Pause</div>
  <button>💾 Save</button>
</div>
<p id="status"></p>
--- tests
const nameOf = (el) => ((el.getAttribute("aria-label") || "").trim() || el.textContent.trim() || Array.from(el.querySelectorAll("img")).map((i) => i.getAttribute("alt") || "").join("").trim());
test("The icon buttons are named Restart, Sound on and Help", () => expect(findAll("button").slice(0, 3).map((b) => b.getAttribute("aria-label"))).toEqual(["Restart", "Sound on", "Help"]));
test("Pause is a real button", () => check(findAll("button").some((b) => b.textContent.trim() === "Pause") && !find('[role="button"]'), "<button>Pause</button>"));
test("The Save emoji is hidden from screen readers", () => check(findAll("button").some((b) => b.textContent.includes("Save") && b.querySelector('[aria-hidden="true"]')), "<span aria-hidden=\"true\">💾</span>"));
test("The status is a polite live region", () => expect(find("#status").getAttribute("aria-live")).toBe("polite"));
--- hint
Four fixes, top to bottom.
--- solution
<div class="toolbar">
  <button aria-label="Restart">🔄</button>
  <button aria-label="Sound on">🔊</button>
  <button aria-label="Help">❓</button>
  <button>Pause</button>
  <button><span aria-hidden="true">💾</span> Save</button>
</div>
<p id="status" aria-live="polite"></p>
```
