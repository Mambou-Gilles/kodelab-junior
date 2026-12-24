---
number: 5
title: Keyboard Friendly
tagline: Tab, Enter and Space: make every part of your page work without a mouse.
status: full
minutes: 35
---

Many people never use a mouse: people who are blind, people who can't move their hands easily, and plenty of fast typists. They use the **keyboard**. Your page must work with it.

## Tab moves around

| Key | What it does |
| --- | --- |
| **Tab** | Jumps to the next link, button or form box |
| **Shift + Tab** | Jumps back |
| **Enter** | Follows a link, presses a button |
| **Space** | Presses a button, ticks a checkbox |
| **Arrow keys** | Move inside a menu, radio buttons or a slider |

Only some elements get Tab focus on their own: `<a href>`, `<button>`, `<input>`, `<select>` and `<textarea>`. That's another reason to use real buttons and links (Topic 2).

> **Try it now:** click on this page's address bar, then press Tab again and again. Watch where the highlight goes.

```quiz
--- kind
choice
--- question
Which key moves to the next link or button?
--- right
Tab
--- wrong
Space
Escape
```

```quiz
--- kind
choice
--- question
Which elements get Tab focus on their own?
--- right
Links, buttons and form boxes
--- wrong
Every `<div>` and `<p>`
Only pictures
```

## See where you are

The thing that Tab has selected has **focus**. Browsers draw an **outline** around it. Make your focus style big and clear with `:focus-visible` (it shows for keyboard users, not after mouse clicks):

```html run
<style>
  button:focus-visible { outline: 3px solid orange; outline-offset: 2px; }
</style>
<button>Click me, then press Tab</button>
<button>Another button</button>
```

```try
--- lang
html
--- title
Show where you are
--- steps
1. In `<style>`, add a rule for `button:focus-visible` with `outline: 3px solid orange;`.
--- starter
<style>
  button { padding: 10px 20px; }

</style>
<button>Play</button>
<button>Pause</button>
--- tests
const hasOutline = (st) => st && ((st.outlineStyle && st.outlineStyle !== "none" && st.outlineWidth !== "0px") || /solid|dashed|dotted|double/.test(st.outline || "") || (st.boxShadow && st.boxShadow !== "none"));
test("Buttons get an outline when they have keyboard focus", () => check(hasOutline(cssRule("button:focus-visible")), "button:focus-visible { outline: 3px solid orange; }"));
--- hint
`:focus-visible` is the style for "selected with the keyboard".
--- solution
<style>
  button { padding: 10px 20px; }
  button:focus-visible { outline: 3px solid orange; }
</style>
<button>Play</button>
<button>Pause</button>
```

```quiz
--- kind
choice
--- question
Which CSS shows a clear outline for keyboard users?
--- right
`button:focus-visible { outline: 3px solid orange; }`
--- wrong
`button:hover { color: red; }`
`button { outline: none; }`
```

## Never hide the outline

Some designers write `outline: none` because they think the outline looks ugly. For keyboard users, that's like hiding the mouse pointer! If you don't like the default, **replace** it with a nicer one, never remove it.

```try
--- lang
html
--- title
Bring the outline back
--- prompt
Someone wrote `outline: none`, so keyboard users can't see where they are.
--- steps
1. Delete the `outline: none;` line.
2. Add `a:focus-visible { outline: 3px solid #1b55b8; }`.
--- starter
<style>
  a { outline: none; }
</style>
<nav><a href="index.html">Home</a> <a href="games.html">Games</a></nav>
--- tests
const hasOutline = (st) => st && ((st.outlineStyle && st.outlineStyle !== "none" && st.outlineWidth !== "0px") || /solid|dashed|dotted|double/.test(st.outline || "") || (st.boxShadow && st.boxShadow !== "none"));
test("Links no longer hide the outline", () => check(!(cssRule("a") && cssRule("a").outlineStyle === "none") && !/outline:\s*none/.test(page().querySelector("style").textContent), "Remove outline: none"));
test("Links get a clear outline with the keyboard", () => check(hasOutline(cssRule("a:focus-visible")), "a:focus-visible { outline: 3px solid ...; }"));
--- hint
Never use `outline: none` without a better focus style.
--- solution
<style>
  a:focus-visible { outline: 3px solid #1b55b8; }
</style>
<nav><a href="index.html">Home</a> <a href="games.html">Games</a></nav>
```

```quiz
--- kind
choice
--- question
Someone wrote `outline: none`. What should you do?
--- right
Replace it with a clear `:focus-visible` style
--- wrong
Leave it: outlines are ugly
Add `display: none`
```

## Keep the order natural

Tab follows the order of your HTML. Keep the HTML in the same order as the page looks. Avoid `tabindex` with numbers bigger than 0 (like `tabindex="5"`): it changes the order and confuses everyone. If you really must make a non-button focusable, use `tabindex="0"`, but a real `<button>` is better.

```quiz
--- kind
choice
--- question
What does Tab follow?
--- right
The order of your HTML
--- wrong
The order of colours
Alphabetical order
```

```quiz
--- kind
choice
--- question
Why avoid `tabindex="5"`?
--- right
It changes the natural order and confuses everyone
--- wrong
5 is too big a number for HTML
It hides the element
```

## Skip links

On every page, keyboard users must Tab through the whole menu before reaching the content. A **skip link** is a link at the very top that jumps straight to `<main>`. Often it's hidden until it gets focus.

```try
--- lang
html
--- title
A skip link
--- prompt
Keyboard users must Tab through the whole menu on every page. A **skip link** lets them jump straight to the content.
--- steps
1. As the very first thing in the page, add `<a href="#main" class="skip">Skip to content</a>`.
2. Give `<main>` the id `main`.
--- starter
<nav>
  <a href="index.html">Home</a>
  <a href="games.html">Games</a>
  <a href="art.html">Art</a>
</nav>
<main>
  <h1>Welcome</h1>
</main>
--- tests
test("The first link on the page is a skip link to #main", () => { const a = findAll("a")[0]; check(a && a.getAttribute("href") === "#main" && /skip/i.test(a.textContent), "Put <a href=\"#main\" class=\"skip\">Skip to content</a> first"); });
test("main has the id main", () => check(find("main#main"), "<main id=\"main\">"));
--- hint
The link's `#main` jumps to the element with `id="main"`.
--- solution
<a href="#main" class="skip">Skip to content</a>
<nav>
  <a href="index.html">Home</a>
  <a href="games.html">Games</a>
  <a href="art.html">Art</a>
</nav>
<main id="main">
  <h1>Welcome</h1>
</main>
```

```quiz
--- kind
choice
--- question
What does a skip link do?
--- right
Jumps past the menu straight to the main content
--- wrong
Skips the whole page
Skips the next video
```

## Common mistakes

| Mistake | Fix |
| --- | --- |
| `outline: none` | Replace it with a clear `:focus-visible` style |
| `<div onclick>` buttons | `<button>`, which gets Tab and Enter for free |
| `tabindex="3"` | Remove it; keep the HTML in order |
| Hover-only menus | Make them work with focus or a button too |
| No skip link on long menus | Add "Skip to content" |

```quiz
--- kind
choice
--- question
Which is a keyboard mistake?
--- right
A menu that only opens on mouse hover
--- wrong
A real `<button>`
A skip link
```

```quiz
--- kind
choice
--- question
A `<div onclick>` acts like a button. What's wrong with it?
--- right
It can't be reached with Tab or pressed with Enter
--- wrong
Nothing
It's too fast
```

## What you learned

- Tab, Shift+Tab, Enter and Space move around and press things.
- The focus outline shows where you are: style it with `:focus-visible`, never remove it.
- Keep the HTML order natural; no positive `tabindex`.
- A skip link jumps past the menu.

```exercise
--- lang
html
--- title
Focus for links
--- case
Keyboard users need to see where they are. Add an `a:focus-visible` rule with a `3px solid` outline.
--- steps
1. Add `a:focus-visible` with a 3px solid outline.
--- starter
<style>

</style>
<a href="index.html">Home</a>
--- tests
const hasOutline = (st) => st && ((st.outlineStyle && st.outlineStyle !== "none" && st.outlineWidth !== "0px") || /solid|dashed|dotted|double/.test(st.outline || "") || (st.boxShadow && st.boxShadow !== "none"));
test("Links get an outline with the keyboard", () => check(hasOutline(cssRule("a:focus-visible")), "a:focus-visible { outline: 3px solid orange; }"));
--- hint
`outline: 3px solid orange;`
--- solution
<style>
  a:focus-visible { outline: 3px solid orange; }
</style>
<a href="index.html">Home</a>
```

```exercise
--- lang
html
--- title
Remove outline: none
--- case
A rule hides the focus outline on buttons, so keyboard users get lost. Delete the rule that hides the outline.
--- steps
1. Delete the rule that hides the outline on buttons.
--- starter
<style>
  button { outline: none; }
</style>
<button>Send</button>
--- tests
test("Buttons don't hide their outline", () => check(!/outline:\s*none/.test(page().querySelector("style").textContent), "Delete outline: none"));
--- hint
Just delete it.
--- solution
<style>
</style>
<button>Send</button>
```

```exercise
--- lang
html
--- title
A thick outline
--- case
This focus outline is only 1px and very hard to see. Make the outline at least `3px`.
--- prompt
This focus outline is only 1px and very hard to see.
--- steps
1. Make the outline at least `3px`.
--- starter
<style>
  button:focus-visible { outline: 1px dotted lightgray; }
</style>
<button>Save</button>
--- tests
test("The focus outline is at least 3px", () => check(parseFloat(cssRule("button:focus-visible").outlineWidth) >= 3, "outline: 3px solid ..."));
test("The outline is not light grey", () => check(cssRule("button:focus-visible").outlineColor !== "lightgray", "Use a strong colour"));
--- hint
`outline: 3px solid orange;`
--- solution
<style>
  button:focus-visible { outline: 3px solid orange; }
</style>
<button>Save</button>
```

```exercise
--- lang
html
--- title
A div that should be a button
--- case
A clickable `<div>` can't be reached with the Tab key. Replace it with a `<button>` that says `Next`.
--- steps
1. Replace the clickable `<div>` with a `<button>` that says `Next`.
--- starter
<div class="next" onclick="alert('Next!')">Next</div>
--- tests
test("There is a Next button", () => expect(textOf("button")).toBe("Next"));
test("The div is gone", () => check(!find("div.next"), "Remove the div"));
--- hint
A `<button>` works with Tab and Enter by itself.
--- solution
<button class="next" onclick="alert('Next!')">Next</button>
```

```exercise
--- lang
html
--- title
No jumping order
--- case
`tabindex="3"` makes the Contact link jump the queue, so the Tab order no longer follows the page. Remove the `tabindex` from the link.
--- prompt
`tabindex="3"` makes this link jump the queue.
--- steps
1. Remove the `tabindex` from the link.
--- starter
<a href="index.html">Home</a>
<a href="games.html">Games</a>
<a href="contact.html" tabindex="3">Contact</a>
--- tests
test("No element has a tabindex bigger than 0", () => check(findAll("[tabindex]").every((e) => Number(e.getAttribute("tabindex")) <= 0), "Remove tabindex=\"3\""));
test("The three links are still there", () => expect(findAll("a").length).toBe(3));
--- hint
Delete ` tabindex="3"`.
--- solution
<a href="index.html">Home</a>
<a href="games.html">Games</a>
<a href="contact.html">Contact</a>
```

```exercise
--- lang
html
--- title
Skip to content
--- case
Keyboard users shouldn't have to Tab through the whole menu on every page. Add a skip link, `<a href="#main" class="skip">Skip to content</a>`, as the first thing, and give `<main>` the id `main`.
--- steps
1. Add a skip link `<a href="#main" class="skip">Skip to content</a>` as the first thing.
2. Give `<main>` the id `main`.
--- starter
<nav><a href="index.html">Home</a> <a href="shop.html">Shop</a></nav>
<main>
  <h1>Robot Shop</h1>
</main>
--- tests
test("The first link is a skip link to #main", () => { const a = findAll("a")[0]; check(a.getAttribute("href") === "#main", "Put the skip link first"); });
test("main has id main", () => check(find("main#main"), "<main id=\"main\">"));
--- hint
Two changes: the new link, and the id.
--- solution
<a href="#main" class="skip">Skip to content</a>
<nav><a href="index.html">Home</a> <a href="shop.html">Shop</a></nav>
<main id="main">
  <h1>Robot Shop</h1>
</main>
```

```exercise
--- lang
html
--- title
Show the skip link on focus
--- case
The skip link is hidden off the screen, and it should appear when it gets keyboard focus. Add a `.skip:focus` rule that sets `left: 8px;` so it slides into view.
--- prompt
The skip link is hidden off the screen. It should appear when it gets keyboard focus.
--- steps
1. Add a rule `.skip:focus` that sets `left: 8px;` so it slides into view.
--- starter
<style>
  .skip { position: absolute; left: -999px; top: 8px; background: white; padding: 8px; }

</style>
<a href="#main" class="skip">Skip to content</a>
<main id="main"><h1>Hello</h1></main>
--- tests
test(".skip:focus brings the link into view", () => check(cssRule(".skip:focus") && parseFloat(cssRule(".skip:focus").left) >= 0, ".skip:focus { left: 8px; }"));
--- hint
Only `left` needs to change on focus.
--- solution
<style>
  .skip { position: absolute; left: -999px; top: 8px; background: white; padding: 8px; }
  .skip:focus { left: 8px; }
</style>
<a href="#main" class="skip">Skip to content</a>
<main id="main"><h1>Hello</h1></main>
```

```exercise
--- lang
html
--- title
Focus for form boxes
--- case
People typing in a form need to see which box they're in. Give `input:focus-visible` an outline of `3px solid` in any strong colour.
--- steps
1. Give `input:focus-visible` an outline of `3px solid` and any strong colour.
--- starter
<style>
  input { padding: 8px; border: 1px solid #999; }

</style>
<label>Name <input></label>
--- tests
const hasOutline = (st) => st && ((st.outlineStyle && st.outlineStyle !== "none" && st.outlineWidth !== "0px") || /solid|dashed|dotted|double/.test(st.outline || "") || (st.boxShadow && st.boxShadow !== "none"));
test("Inputs get a clear outline with the keyboard", () => check(hasOutline(cssRule("input:focus-visible")), "input:focus-visible { outline: 3px solid ...; }"));
--- hint
Same as buttons and links.
--- solution
<style>
  input { padding: 8px; border: 1px solid #999; }
  input:focus-visible { outline: 3px solid #1b55b8; }
</style>
<label>Name <input></label>
```

```exercise
--- lang
html
--- title
Replace, don't remove
--- case
The designer wanted no default outline. That's OK if you add a better one: keep `button { outline: none; }` if you like, but add `button:focus-visible` with a `box-shadow` or `outline` that's easy to see.
--- prompt
The designer wanted no default outline. That's OK, if you add a better one.
--- steps
1. Keep `button { outline: none; }` if you like, but add `button:focus-visible` with a `box-shadow` or `outline` that is easy to see.
--- starter
<style>
  button { outline: none; border: 2px solid #333; padding: 8px 16px; }

</style>
<button>Start</button>
--- tests
const hasOutline = (st) => st && ((st.outlineStyle && st.outlineStyle !== "none" && st.outlineWidth !== "0px") || /solid|dashed|dotted|double/.test(st.outline || "") || (st.boxShadow && st.boxShadow !== "none"));
test("Buttons have a clear focus style", () => check(hasOutline(cssRule("button:focus-visible")), "Add button:focus-visible { outline: 3px solid orange; }"));
--- hint
`button:focus-visible { outline: 3px solid orange; }` or `box-shadow: 0 0 0 3px orange;`
--- solution
<style>
  button { outline: none; border: 2px solid #333; padding: 8px 16px; }
  button:focus-visible { outline: 3px solid orange; }
</style>
<button>Start</button>
```

```exercise
--- lang
html
--- title
Challenge: keyboard-proof page
--- case
Make this page keyboard-proof. Add a skip link to `#main` as the first thing, and give `<main>` the id `main`. Replace the clickable `<div>` with a `<button>`. Remove `outline: none` and add a focus style for links and buttons (one rule can do both: `a:focus-visible, button:focus-visible`). And remove the positive `tabindex`.
--- prompt
Make this page work well with a keyboard.
--- steps
1. Add a skip link to `#main` as the first thing, and give `<main>` the id `main`.
2. Replace the clickable `<div>` with a `<button>`.
3. Remove `outline: none` and add a `:focus-visible` style for `a` and `button` (you can use one rule: `a:focus-visible, button:focus-visible`).
4. Remove the positive `tabindex`.
--- starter
<style>
  * { outline: none; }
</style>
<nav><a href="index.html">Home</a> <a href="play.html" tabindex="2">Play</a></nav>
<main>
  <h1>Robot Race</h1>
  <div onclick="alert('Go!')">Start race</div>
</main>
--- tests
const hasOutline = (st) => st && ((st.outlineStyle && st.outlineStyle !== "none" && st.outlineWidth !== "0px") || /solid|dashed|dotted|double/.test(st.outline || "") || (st.boxShadow && st.boxShadow !== "none"));
test("The first link is a skip link to #main", () => check(findAll("a")[0].getAttribute("href") === "#main" && find("main#main"), "Skip link first, and <main id=\"main\">"));
test("Start race is a real button", () => check(findAll("button").some((b) => b.textContent.trim() === "Start race") && !findAll("div").some((d) => d.textContent.trim() === "Start race"), "<button>Start race</button>"));
test("Nothing hides the outline", () => check(!/outline:\s*none/.test(page().querySelector("style").textContent), "Remove outline: none"));
test("Links and buttons have a focus style", () => check(hasOutline(cssRule("a:focus-visible, button:focus-visible")) || (hasOutline(cssRule("a:focus-visible")) && hasOutline(cssRule("button:focus-visible"))), "a:focus-visible, button:focus-visible { outline: 3px solid orange; }"));
test("No positive tabindex", () => check(findAll("[tabindex]").every((e) => Number(e.getAttribute("tabindex")) <= 0), "Remove tabindex=\"2\""));
--- hint
Four fixes. The selector `a:focus-visible, button:focus-visible` styles both.
--- solution
<style>
  a:focus-visible, button:focus-visible { outline: 3px solid orange; }
</style>
<a href="#main" class="skip">Skip to content</a>
<nav><a href="index.html">Home</a> <a href="play.html">Play</a></nav>
<main id="main">
  <h1>Robot Race</h1>
  <button onclick="alert('Go!')">Start race</button>
</main>
```
