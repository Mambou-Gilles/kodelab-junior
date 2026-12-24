---
number: 5
title: Keyboard Friendly
tagline: No mouse? No problem!
status: full
minutes: 15
---

Some people use **only the keyboard**. Your page must work for them!

## Tab moves around

| Key | Does |
| --- | --- |
| Tab | Next link or button |
| Shift + Tab | Go back |
| Enter | Press it |
| Space | Press a button |

```quiz
--- kind
choice
--- question
Which key goes to the next button?
--- right
Tab
--- wrong
Shift only
Delete
```

```quiz
--- kind
choice
--- question
Which key presses a button?
--- right
Enter or Space
--- wrong
Escape
Tab
```

## See where you are

The selected thing has **focus**. Make it easy to see:

```html run
<style>
  button:focus-visible { outline: 3px solid orange; }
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
1. In `<style>`, type `button:focus-visible { outline: 3px solid orange; }`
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
What shows where you are with the keyboard?
--- right
The focus outline
--- wrong
A sound
Nothing
```

## Never hide it

`outline: none` hides where you are. Don't do it!

```try
--- lang
html
--- title
Bring the outline back
--- prompt
Someone wrote `outline: none`, so keyboard users can't see where they are.
--- steps
1. Delete `outline: none;`
2. Type `a:focus-visible { outline: 3px solid blue; }`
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
Is `outline: none` OK?
--- right
No, it hides where you are
--- wrong
Yes, always
Only on buttons
```

## Skip links

A link at the top that jumps past the menu.

```try
--- lang
html
--- title
A skip link
--- prompt
Keyboard users must Tab through the whole menu on every page. A **skip link** lets them jump straight to the content.
--- steps
1. At the very top, type `<a href="#main" class="skip">Skip to content</a>`
2. Change `<main>` to `<main id="main">`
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
Jumps past the menu
--- wrong
Skips a song
Closes the page
```

## What you learned

- Tab and Enter.
- `:focus-visible` shows where you are.
- Never `outline: none`.

```exercise
--- lang
html
--- title
Focus for links
--- case
Keyboard users need to see where they are. Give links a focus outline: `a:focus-visible { outline: 3px solid orange; }`
--- steps
1. Type `a:focus-visible { outline: 3px solid orange; }` in `<style>`.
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
A rule hides the outline, so keyboard users get lost. Delete `button { outline: none; }`.
--- steps
1. Delete `button { outline: none; }`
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
The focus outline is only 1px, which is too thin to see. Make it at least `3px`.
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
A `<div>` can't be reached with the Tab key. Make it a `<button>` that says `Next`.
--- steps
1. Replace the div with `<button>Next</button>`.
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
`tabindex="3"` makes the Contact link jump the queue. Remove the `tabindex`.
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
Let keyboard users skip the menu: add `<a href="#main" class="skip">Skip to content</a>` first, and give `<main>` the id `main`.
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
