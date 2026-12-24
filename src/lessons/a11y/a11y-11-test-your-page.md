---
number: 11
title: Test Your Page
tagline: Keyboard, zoom, Lighthouse and a screen reader: four checks anyone can do.
status: full
minutes: 35
---

You've learned the rules. Now let's **check** a page like an accessibility tester does. You don't need special software for most of it: four checks catch most problems.

## 1. The keyboard test

Put your mouse away. Click the address bar, then press **Tab** again and again.

| Check | Problem if not |
| --- | --- |
| Can you reach every link, button and box? | Fake buttons (`<div>`, `<span>`) |
| Can you always **see** where you are? | `outline: none` |
| Does the order make sense? | Positive `tabindex`, HTML in a strange order |
| Can you press everything with Enter or Space? | Fake buttons again |
| Can you get **out** of every popup? | A "keyboard trap" |

```try
--- lang
html
--- title
Fix what the keyboard test found
--- prompt
Testing with Tab, you found that the "Buy" thing can't be reached, and you can't see where focus is.
--- steps
1. Change `<span class="buy">` into a `<button class="buy">`.
2. Remove `outline: none` from the CSS.
--- starter
<style>
  .buy { background: #0b7a8a; color: white; padding: 8px; outline: none; }
</style>
<h1>Robot kit</h1>
<span class="buy">Buy</span>
--- tests
test("Buy is a real button", () => check(find("button.buy") && !find("span.buy"), "<button class=\"buy\">Buy</button>"));
test("Nothing hides the outline", () => check(!/outline:\s*none/.test(page().querySelector("style").textContent), "Remove outline: none"));
--- hint
Two fixes.
--- solution
<style>
  .buy { background: #0b7a8a; color: white; padding: 8px; }
</style>
<h1>Robot kit</h1>
<button class="buy">Buy</button>
```

```quiz
--- kind
choice
--- question
What do you check in the keyboard test?
--- right
You can reach and use everything with Tab, Enter and Space, and see the focus
--- wrong
The page looks nice
The page loads fast
```

## 2. The zoom test

Press **Ctrl** and **+** (on a Mac: **Cmd** and **+**) until the page is at **200%**. Then check: can you still read everything? Does text overlap or get cut off? Do you have to scroll sideways to read a line? Also try your phone in landscape.

```quiz
--- kind
choice
--- question
How far should you zoom in to test?
--- right
200%
--- wrong
110%
1000%
```

```quiz
--- kind
choice
--- question
What are you looking for when zoomed in?
--- right
Text that overlaps, gets cut off or needs sideways scrolling
--- wrong
Bigger pictures
Brighter colours
```

## 3. The automatic test: Lighthouse

Chrome has a free checker built in:

1. Right-click your page and choose **Inspect**.
2. Open the **Lighthouse** tab (it may hide behind `»`).
3. Tick **Accessibility** and press **Analyze page load**.

You get a score out of 100 and a list of problems, like "Image elements do not have alt attributes" or "Background and foreground colors do not have a sufficient contrast ratio". Other free checkers are **WAVE** and **axe**.

**But:** automatic checkers only find about a third of problems. They can tell that an alt is missing, not whether it's a **good** alt. A score of 100 doesn't mean "done".

```try
--- lang
html
--- title
Fix what Lighthouse found
--- prompt
Lighthouse says: "Image elements do not have alt attributes" and "Form elements do not have associated labels".
--- steps
1. Give the picture an alt.
2. Give the input the label `Your name` (connect it with `for` and `id`).
--- starter
<img src="robot.png">
<input>
--- tests
const labelled = (el) => (el.labels && el.labels.length > 0 && Array.from(el.labels).some((l) => l.textContent.trim())) || (el.getAttribute("aria-label") || "").trim();
test("The picture has alt text", () => check((find("img").getAttribute("alt") || "").trim(), "Add alt"));
test("The box has a label", () => check(labelled(find("input")), "Connect a label"));
--- hint
Topics 3 and 8.
--- solution
<img src="robot.png" alt="A robot">
<label for="name">Your name</label>
<input id="name">
```

```quiz
--- kind
choice
--- question
Where is Lighthouse?
--- right
In Chrome's DevTools
--- wrong
In the Settings app
On GitHub
```

## 4. The screen reader test

Every computer and phone has a free screen reader:

| Device | Screen reader | Turn on |
| --- | --- | --- |
| Windows | **Narrator** (or the free **NVDA**) | Ctrl + Windows + Enter |
| Mac / iPhone | **VoiceOver** | Cmd + F5 / Settings → Accessibility |
| Android | **TalkBack** | Settings → Accessibility |
| Chromebook | **ChromeVox** | Ctrl + Alt + Z |

Close your eyes and listen to your page. Do the headings make sense? Do pictures and buttons have good names? Can you tell what each link does? It feels strange at first. That's normal: real screen reader users listen **very** fast!

```try
--- lang
html
--- title
Fix what the screen reader said
--- prompt
The screen reader read: "heading level 3, News... button... link, click here".
--- steps
1. The first heading should be an `<h1>`.
2. The empty button needs the name `Next`.
3. The link should say `Read the news`.
--- starter
<h3>News</h3>
<button>➡</button>
<a href="news.html">click here</a>
--- tests
const levels = () => findAll("h1, h2, h3, h4, h5, h6").map((h) => Number(h.tagName[1]));
const noSkips = () => levels().every((n, i, a) => i === 0 || n <= a[i - 1] + 1);
test("The first heading is h1", () => expect(levels()[0]).toBe(1));
test("The button is named Next", () => check(find("button").getAttribute("aria-label") === "Next" || textOf("button") === "Next", "aria-label=\"Next\""));
test("The link says Read the news", () => expect(textOf("a")).toBe("Read the news"));
--- hint
Three small fixes.
--- solution
<h1>News</h1>
<button aria-label="Next">➡</button>
<a href="news.html">Read the news</a>
```

```quiz
--- kind
choice
--- question
Which screen reader comes with Windows?
--- right
Narrator
--- wrong
VoiceOver
TalkBack
```

## Make a habit

Test early and often, not just at the end. Fixing one button while you build is quicker than fixing 50 later.

```quiz
--- kind
choice
--- question
When should you test accessibility?
--- right
Early and often, while you build
--- wrong
Only once, at the very end
Never
```

```quiz
--- kind
choice
--- question
Why test while you build?
--- right
Fixing one thing now is quicker than fixing 50 later
--- wrong
Tests make code longer
Browsers require it
```

## Common mistakes

| Mistake | Fix |
| --- | --- |
| Only running Lighthouse | Do the keyboard, zoom and screen reader tests too |
| Testing at the very end | Test while you build |
| "It works with my mouse" | Test without the mouse |
| Fixing the score, not the problem | Think about real people |

```quiz
--- kind
choice
--- question
Lighthouse gives you 100. Is your page done?
--- right
Not yet: automatic tools find only some problems
--- wrong
Yes, perfectly accessible
No, 100 is a bad score
```

```quiz
--- kind
choice
--- question
Which is a testing mistake?
--- right
Only testing with a mouse
--- wrong
Testing with the keyboard
Zooming to 200%
```

## What you learned

- Four checks: keyboard, zoom to 200%, Lighthouse, a screen reader.
- Automatic checkers find only some problems.
- Test early and often.

```exercise
--- lang
html
--- title
Keyboard: a fake button
--- case
Testing with the Tab key, you can't reach Start. Change the clickable `<div>` into a `<button>`.
--- steps
1. Change the clickable `<div>` into a `<button>`.
--- starter
<div class="start" onclick="alert('Go!')">Start</div>
--- tests
test("Start is a real button", () => check(find("button") && textOf("button") === "Start" && !find("div.start"), "<button class=\"start\">Start</button>"));
--- hint
Keep the class and the onclick.
--- solution
<button class="start" onclick="alert('Go!')">Start</button>
```

```exercise
--- lang
html
--- title
Keyboard: lost focus
--- case
Testing with the keyboard, you can't see where the focus is. Remove `outline: none`, and add `a:focus-visible { outline: 3px solid orange; }`.
--- steps
1. Remove `outline: none`.
2. Add `a:focus-visible { outline: 3px solid orange; }`.
--- starter
<style>
  a { outline: none; }
</style>
<a href="index.html">Home</a>
--- tests
test("No outline: none", () => check(!/outline:\s*none/.test(page().querySelector("style").textContent), "Remove outline: none"));
test("Links have a focus style", () => check(cssRule("a:focus-visible") && cssRule("a:focus-visible").outlineStyle === "solid", "a:focus-visible { outline: 3px solid orange; }"));
--- hint
Replace, don't remove.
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
Lighthouse: no alt
--- case
Lighthouse says "Image elements do not have alt attributes". Fix it: describe the cat.
--- steps
1. Fix "Image elements do not have alt attributes": describe the cat.
--- starter
<img src="cat.jpg">
--- tests
test("The cat picture has alt text", () => check(/cat/i.test(find("img").getAttribute("alt") || ""), "alt=\"A grey cat\""));
--- hint
`alt="..."`
--- solution
<img src="cat.jpg" alt="A grey cat">
```

```exercise
--- lang
html
--- title
Lighthouse: no lang
--- case
Lighthouse says "html element does not have a lang attribute". Fix it.
--- steps
1. Fix "html element does not have a lang attribute".
--- starter
<!DOCTYPE html>
<html>
<head><title>Robots</title></head>
<body><h1>Robots</h1></body>
</html>
--- tests
test("The page has lang en", () => expect(page().documentElement.getAttribute("lang")).toBe("en"));
--- hint
`<html lang="en">`
--- solution
<!DOCTYPE html>
<html lang="en">
<head><title>Robots</title></head>
<body><h1>Robots</h1></body>
</html>
```

```exercise
--- lang
html
--- title
Lighthouse: low contrast
--- case
Lighthouse says "Background and foreground colors do not have a sufficient contrast ratio" for the paragraph. Fix it.
--- steps
1. Fix "Background and foreground colors do not have a sufficient contrast ratio" for the paragraph.
--- starter
<style>
  p { color: #c8c8c8; }
</style>
<p>Club news</p>
--- tests
const lum = (c) => { const [r, g, b] = c.match(/\d+(\.\d+)?/g).slice(0, 3).map(Number).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const bgOf = (el) => { while (el) { const c = getComputedStyle(el).backgroundColor; if (c && c !== "rgba(0, 0, 0, 0)" && c !== "transparent") return c; el = el.parentElement; } return "rgb(255, 255, 255)"; };
const contrast = (el) => { const a = lum(getComputedStyle(el).color), b = lum(bgOf(el)); return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05); };
test("The text has at least 4.5 to 1", () => check(contrast(find("p")) >= 4.5, "Use a darker colour"));
--- hint
Try `#1d2433`.
--- solution
<style>
  p { color: #1d2433; }
</style>
<p>Club news</p>
```

```exercise
--- lang
html
--- title
Lighthouse: button with no name
--- case
Lighthouse says "Buttons do not have an accessible name". Fix it: name the ⚙ button `Settings`.
--- steps
1. Fix "Buttons do not have an accessible name": name the ⚙ button `Settings`.
--- starter
<button>⚙</button>
--- tests
test("The button is named Settings", () => expect(find("button").getAttribute("aria-label")).toBe("Settings"));
--- hint
`aria-label`
--- solution
<button aria-label="Settings">⚙</button>
```

```exercise
--- lang
html
--- title
Zoom: allow it
--- case
When you try to zoom in on a phone, nothing happens. Fix the viewport so people can zoom.
--- steps
1. Fix the viewport so people can zoom.
--- starter
<!DOCTYPE html>
<html lang="en">
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1, user-scalable=no">
  <title>Shop</title>
</head>
<body><p>Hi</p></body>
</html>
--- tests
test("Zoom is allowed", () => check(!page().querySelector('meta[name="viewport"]').getAttribute("content").includes("user-scalable=no"), "Remove user-scalable=no"));
--- hint
Remove one part of the content.
--- solution
<!DOCTYPE html>
<html lang="en">
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Shop</title>
</head>
<body><p>Hi</p></body>
</html>
```

```exercise
--- lang
html
--- title
Screen reader: heading jump
--- case
The screen reader said: "heading level 1, Recipes. heading level 4, Cakes." Fix the heading level so it doesn't skip.
--- prompt
The screen reader said: "heading level 1, Recipes. heading level 4, Cakes."
--- steps
1. Fix the heading level so it doesn't skip.
--- starter
<h1>Recipes</h1>
<h4>Cakes</h4>
--- tests
const levels = () => findAll("h1, h2, h3, h4, h5, h6").map((h) => Number(h.tagName[1]));
const noSkips = () => levels().every((n, i, a) => i === 0 || n <= a[i - 1] + 1);
test("Headings don't skip a level", () => check(noSkips(), "h1 then h2"));
--- hint
`<h2>`
--- solution
<h1>Recipes</h1>
<h2>Cakes</h2>
```

```exercise
--- lang
html
--- title
Screen reader: unlabelled box
--- case
The screen reader said: "edit text, blank". Give the box the label `Email`.
--- prompt
The screen reader said: "edit text, blank".
--- steps
1. Give the box the label `Email`.
--- starter
<input type="email">
--- tests
const labelled = (el) => (el.labels && el.labels.length > 0 && Array.from(el.labels).some((l) => l.textContent.trim())) || (el.getAttribute("aria-label") || "").trim();
test("The box has a label", () => check(labelled(find("input")) && /email/i.test(textOf("label") || find("input").getAttribute("aria-label") || ""), "<label for=\"email\">Email</label>"));
--- hint
`for` and `id`.
--- solution
<label for="email">Email</label>
<input type="email" id="email">
```

```exercise
--- lang
html
--- title
Challenge: the full test
--- case
This page fails every test; fix it all. It needs `lang="en"` and a viewport that allows zoom. The heading is an `<h1>`. The picture has an alt. The search box has the label `Search`. The fake div button becomes a `<button>` that says `Go`. The paragraph has at least 4.5:1 contrast.
--- prompt
This page fails every test. Fix it all.
--- steps
1. `lang="en"`, and allow zoom.
2. The heading is an `<h1>`.
3. The picture has an alt.
4. The search box has a label `Search`.
5. The fake div button becomes a `<button>` that says `Go`.
6. The paragraph has at least 4.5:1 contrast.
--- starter
<!DOCTYPE html>
<html>
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1, user-scalable=no">
  <title>Robot shop</title>
  <style>
    p { color: #bdbdbd; }
  </style>
</head>
<body>
  <h3>Robot shop</h3>
  <img src="robot.png">
  <input id="q">
  <div onclick="alert('Searching')">Go</div>
  <p>Free delivery on Fridays.</p>
</body>
</html>
--- tests
const levels = () => findAll("h1, h2, h3, h4, h5, h6").map((h) => Number(h.tagName[1]));
const noSkips = () => levels().every((n, i, a) => i === 0 || n <= a[i - 1] + 1);
const labelled = (el) => (el.labels && el.labels.length > 0 && Array.from(el.labels).some((l) => l.textContent.trim())) || (el.getAttribute("aria-label") || "").trim();
const lum = (c) => { const [r, g, b] = c.match(/\d+(\.\d+)?/g).slice(0, 3).map(Number).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const bgOf = (el) => { while (el) { const c = getComputedStyle(el).backgroundColor; if (c && c !== "rgba(0, 0, 0, 0)" && c !== "transparent") return c; el = el.parentElement; } return "rgb(255, 255, 255)"; };
const contrast = (el) => { const a = lum(getComputedStyle(el).color), b = lum(bgOf(el)); return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05); };
test("lang is en and zoom is allowed", () => check(page().documentElement.getAttribute("lang") === "en" && !page().querySelector('meta[name="viewport"]').getAttribute("content").includes("user-scalable=no"), "lang=\"en\" and remove user-scalable=no"));
test("The heading is an h1", () => expect(textOf("h1")).toBe("Robot shop"));
test("The picture has alt text", () => check((find("img").getAttribute("alt") || "").trim(), "Add alt"));
test("The search box has a label", () => check(labelled(find("#q")), "<label for=\"q\">Search</label>"));
test("Go is a real button", () => check(findAll("button").some((b) => b.textContent.trim() === "Go") && !findAll("div").some((d) => d.textContent.trim() === "Go"), "<button>Go</button>"));
test("The paragraph has enough contrast", () => check(contrast(find("p")) >= 4.5, "Darker text"));
--- hint
Work from the top of the file to the bottom.
--- solution
<!DOCTYPE html>
<html lang="en">
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Robot shop</title>
  <style>
    p { color: #1d2433; }
  </style>
</head>
<body>
  <h1>Robot shop</h1>
  <img src="robot.png" alt="A small blue robot">
  <label for="q">Search</label>
  <input id="q">
  <button onclick="alert('Searching')">Go</button>
  <p>Free delivery on Fridays.</p>
</body>
</html>
```
