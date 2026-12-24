---
number: 11
title: Test Your Page
tagline: Check it like a pro!
status: full
minutes: 15
---

Let's **test** a page like a pro! Four checks:

## 1. Keyboard

No mouse! Press **Tab**. Can you reach and see everything?

```try
--- lang
html
--- title
Fix what the keyboard test found
--- prompt
Testing with Tab, you found that the "Buy" thing can't be reached, and you can't see where focus is.
--- steps
1. Change `<span class="buy">Buy</span>` to `<button class="buy">Buy</button>`.
2. Delete `outline: none;`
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
What do you use in the keyboard test?
--- right
Only the keyboard, no mouse
--- wrong
Only the mouse
A joystick
```

## 2. Zoom

Press **Ctrl +** until 200%. Can you still read it all?

```quiz
--- kind
choice
--- question
How far do you zoom to test?
--- right
200%
--- wrong
50%
105%
```

```quiz
--- kind
choice
--- question
Which keys zoom in?
--- right
Ctrl and +
--- wrong
Ctrl and Z
Space
```

## 3. Lighthouse

Right-click → **Inspect** → **Lighthouse** → tick Accessibility → Analyze. You get a score and a list of problems.

```try
--- lang
html
--- title
Fix what Lighthouse found
--- prompt
Lighthouse says: "Image elements do not have alt attributes" and "Form elements do not have associated labels".
--- steps
1. Add `alt="A robot"` to the picture.
2. Add `<label for="name">Your name</label>` and `id="name"` on the input.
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
What does Lighthouse give you?
--- right
A score and a list of problems
--- wrong
A boat
Music
```

## 4. Screen reader

| Device | Screen reader |
| --- | --- |
| Windows | Narrator |
| Mac / iPhone | VoiceOver |
| Android | TalkBack |

Close your eyes and listen!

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
Which screen reader is on Mac and iPhone?
--- right
VoiceOver
--- wrong
Narrator
TalkBack
```

## What you learned

- Keyboard, zoom, Lighthouse, screen reader.
- Test while you build.

```exercise
--- lang
html
--- title
Keyboard: a fake button
--- case
You can't reach Start with the Tab key. Make the `<div>` a `<button>`.
--- steps
1. Change `<div class="start">` to `<button class="start">` and `</div>` to `</button>`.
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
Lighthouse: no alt
--- case
Lighthouse found a picture with no alt. Describe the cat.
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
Lighthouse found a page with no language. Add `lang="en"`.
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
Lighthouse: button with no name
--- case
Lighthouse found a button with no name. Name the ⚙ button `Settings`.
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
Screen reader: heading jump
--- case
The screen reader jumped from heading level 1 to level 4. Fix the heading so it doesn't skip.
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
The screen reader said "edit text, blank". Give the box the label `Email`.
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
