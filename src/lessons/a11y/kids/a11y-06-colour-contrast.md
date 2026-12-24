---
number: 6
title: Colour and Contrast
tagline: Easy on the eyes!
status: full
minutes: 15
---

**Contrast** = how much text stands out from the background.

## Strong contrast

| Colours | To read |
| --- | --- |
| ✅ Dark text on light | Easy |
| ❌ Light grey on white | Hard |
| ❌ Yellow on white | Very hard |

```html run
<p style="color: #bbbbbb">Hard to read</p>
<p style="color: #1d2433">Easy to read</p>
```

```try
--- lang
html
--- title
Darker text
--- prompt
The light grey text is very hard to read.
--- steps
1. Change `#bbbbbb` to `#1d2433`.
--- starter
<style>
  p { color: #bbbbbb; }
</style>
<p>Welcome to my page!</p>
--- tests
const lum = (c) => { const [r, g, b] = c.match(/\d+(\.\d+)?/g).slice(0, 3).map(Number).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const bgOf = (el) => { while (el) { const c = getComputedStyle(el).backgroundColor; if (c && c !== "rgba(0, 0, 0, 0)" && c !== "transparent") return c; el = el.parentElement; } return "rgb(255, 255, 255)"; };
const contrast = (el) => { const a = lum(getComputedStyle(el).color), b = lum(bgOf(el)); return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05); };
test("The text has a contrast of at least 4.5 to 1", () => check(contrast(find("p")) >= 4.5, "Use a darker colour, like #1d2433"));
--- hint
Dark text on a light background is easiest to read.
--- solution
<style>
  p { color: #1d2433; }
</style>
<p>Welcome to my page!</p>
```

```quiz
--- kind
choice
--- question
Which is easiest to read?
--- right
Dark text on a light background
--- wrong
Light grey on white
Yellow on white
```

## Check it

Your browser can measure contrast. It should be at least **4.5 to 1**.

```try
--- lang
html
--- title
A readable button
--- prompt
Yellow text on a white-ish button is almost invisible.
--- steps
1. Change the button to `background: #1d2433; color: white;`
--- starter
<style>
  button { background: #fff6d1; color: #ffd84d; padding: 10px 20px; border: 0; }
</style>
<button>Buy now</button>
--- tests
const lum = (c) => { const [r, g, b] = c.match(/\d+(\.\d+)?/g).slice(0, 3).map(Number).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const bgOf = (el) => { while (el) { const c = getComputedStyle(el).backgroundColor; if (c && c !== "rgba(0, 0, 0, 0)" && c !== "transparent") return c; el = el.parentElement; } return "rgb(255, 255, 255)"; };
const contrast = (el) => { const a = lum(getComputedStyle(el).color), b = lum(bgOf(el)); return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05); };
test("The button text has a contrast of at least 4.5 to 1", () => check(contrast(find("button")) >= 4.5, "Dark background with white text, or the other way round"));
--- hint
Change both the background and the text colour.
--- solution
<style>
  button { background: #1d2433; color: white; padding: 10px 20px; border: 0; }
</style>
<button>Buy now</button>
```

```quiz
--- kind
choice
--- question
Contrast should be at least…
--- right
4.5 to 1
--- wrong
1 to 1
0 to 1
```

## Not colour alone

Some people can't tell red from green. Add **words or icons** too! ✅ ❌

```try
--- lang
html
--- title
Not colour alone
--- prompt
Only the colour shows which answer is wrong. People who are colour-blind can't tell.
--- steps
1. Change the first line to `Right: Paris` and the second to `Wrong: Rome`.
--- starter
<style>
  .right { color: green; } .wrong { color: red; }
</style>
<p class="right">Paris</p>
<p class="wrong">Rome</p>
--- tests
test("The right answer says Right", () => check(/right|correct|✓|✅/i.test(textOf(".right")), "Add Right: before Paris"));
test("The wrong answer says Wrong", () => check(/wrong|incorrect|✗|❌/i.test(textOf(".wrong")), "Add Wrong: before Rome"));
--- hint
Words (or icons like ✅ ❌) work for everyone.
--- solution
<style>
  .right { color: green; } .wrong { color: red; }
</style>
<p class="right">Right: Paris</p>
<p class="wrong">Wrong: Rome</p>
```

```quiz
--- kind
choice
--- question
How do you show a wrong answer to everyone?
--- right
Red and the word "Wrong"
--- wrong
Only red
Only green
```

## What you learned

- Dark text on a light background.
- At least 4.5 to 1.
- Not colour alone.

```exercise
--- lang
html
--- title
Dark enough
--- case
The light grey title is hard to read on white. Make it dark, like `#1d2433`.
--- steps
1. Change `#cccccc` to `#1d2433`.
--- starter
<style>
  h1 { color: #cccccc; }
</style>
<h1>My Games</h1>
--- tests
const lum = (c) => { const [r, g, b] = c.match(/\d+(\.\d+)?/g).slice(0, 3).map(Number).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const bgOf = (el) => { while (el) { const c = getComputedStyle(el).backgroundColor; if (c && c !== "rgba(0, 0, 0, 0)" && c !== "transparent") return c; el = el.parentElement; } return "rgb(255, 255, 255)"; };
const contrast = (el) => { const a = lum(getComputedStyle(el).color), b = lum(bgOf(el)); return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05); };
test("The heading has enough contrast", () => check(contrast(find("h1")) >= 4.5, "Use a dark colour"));
--- hint
Try `#1d2433` or `black`.
--- solution
<style>
  h1 { color: #1d2433; }
</style>
<h1>My Games</h1>
```

```exercise
--- lang
html
--- title
White on yellow
--- case
White on yellow is hard to read. Change the text to `#1d2433`.
--- prompt
White text on a yellow background is very hard to read.
--- steps
1. Change `color: white` to `color: #1d2433`.
--- starter
<style>
  .note { background: #ffe27a; color: white; padding: 12px; }
</style>
<p class="note">The club meets on Friday.</p>
--- tests
const lum = (c) => { const [r, g, b] = c.match(/\d+(\.\d+)?/g).slice(0, 3).map(Number).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const bgOf = (el) => { while (el) { const c = getComputedStyle(el).backgroundColor; if (c && c !== "rgba(0, 0, 0, 0)" && c !== "transparent") return c; el = el.parentElement; } return "rgb(255, 255, 255)"; };
const contrast = (el) => { const a = lum(getComputedStyle(el).color), b = lum(bgOf(el)); return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05); };
test("The note has enough contrast", () => check(contrast(find(".note")) >= 4.5, "Dark text on yellow"));
--- hint
On a light background, use dark text.
--- solution
<style>
  .note { background: #ffe27a; color: #1d2433; padding: 12px; }
</style>
<p class="note">The club meets on Friday.</p>
```

```exercise
--- lang
html
--- title
A readable button
--- case
The button's text is hard to read. Make the button dark (`#1d2433`) with white text.
--- steps
1. Change the button to `background: #1d2433; color: white;`
--- starter
<style>
  button { background: #8be9a8; color: white; padding: 10px; border: 0; }
</style>
<button>Join the club</button>
--- tests
const lum = (c) => { const [r, g, b] = c.match(/\d+(\.\d+)?/g).slice(0, 3).map(Number).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const bgOf = (el) => { while (el) { const c = getComputedStyle(el).backgroundColor; if (c && c !== "rgba(0, 0, 0, 0)" && c !== "transparent") return c; el = el.parentElement; } return "rgb(255, 255, 255)"; };
const contrast = (el) => { const a = lum(getComputedStyle(el).color), b = lum(bgOf(el)); return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05); };
test("The button text has enough contrast", () => check(contrast(find("button")) >= 4.5, "Darker background or darker text"));
--- hint
Light green with white text is too weak.
--- solution
<style>
  button { background: #1d2433; color: white; padding: 10px; border: 0; }
</style>
<button>Join the club</button>
```

```exercise
--- lang
html
--- title
Words, not just red
--- case
A red border alone isn't enough. Write `Please enter your email` in the error message.
--- prompt
The error is only shown by a red border.
--- steps
1. Type `Please enter your email` inside `<p class="error"></p>`.
--- starter
<style>
  .bad { border: 2px solid red; }
  .error { color: #b4361f; }
</style>
<label>Email <input class="bad"></label>
<p class="error"></p>
--- tests
test("The error has words", () => check(/email/i.test(textOf(".error")), "Write the message in the .error paragraph"));
--- hint
The red border can stay. Add words too.
--- solution
<style>
  .bad { border: 2px solid red; }
  .error { color: #b4361f; }
</style>
<label>Email <input class="bad"></label>
<p class="error">Please enter your email</p>
```

```exercise
--- lang
html
--- title
Online or offline
--- case
Colour-blind players can't tell the dots apart. Add the word `Online` after the green dot and `Offline` after the grey one.
--- prompt
A green dot means online and a grey dot means offline. Colour-blind players can't tell!
--- steps
1. Add the word `Online` after the green dot and `Offline` after the grey one.
--- starter
<style>
  .dot { display: inline-block; width: 10px; height: 10px; border-radius: 50%; }
  .on { background: green; } .off { background: gray; }
</style>
<p>Ana <span class="dot on"></span></p>
<p>Ben <span class="dot off"></span></p>
--- tests
test("Ana's line says Online", () => check(/online/i.test(findAll("p")[0].textContent), "Add Online"));
test("Ben's line says Offline", () => check(/offline/i.test(findAll("p")[1].textContent), "Add Offline"));
--- hint
Type the words after each `</span>`.
--- solution
<style>
  .dot { display: inline-block; width: 10px; height: 10px; border-radius: 50%; }
  .on { background: green; } .off { background: gray; }
</style>
<p>Ana <span class="dot on"></span> Online</p>
<p>Ben <span class="dot off"></span> Offline</p>
```

```exercise
--- lang
html
--- title
Dark mode text
--- case
On this dark page, the text disappears. Make it light, like `#eef3f1`.
--- prompt
On this dark page, the dark grey text disappears.
--- steps
1. Change the text colour so it has at least 4.5:1 on the dark background (try `#eef3f1`).
--- starter
<style>
  body { background: #0f1a1e; }
  p { color: #3c5652; }
</style>
<p>Night mode is on.</p>
--- tests
const lum = (c) => { const [r, g, b] = c.match(/\d+(\.\d+)?/g).slice(0, 3).map(Number).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const bgOf = (el) => { while (el) { const c = getComputedStyle(el).backgroundColor; if (c && c !== "rgba(0, 0, 0, 0)" && c !== "transparent") return c; el = el.parentElement; } return "rgb(255, 255, 255)"; };
const contrast = (el) => { const a = lum(getComputedStyle(el).color), b = lum(bgOf(el)); return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05); };
test("The text has enough contrast on the dark background", () => check(contrast(find("p")) >= 4.5, "Use a light colour"));
--- hint
On dark backgrounds, use light text.
--- solution
<style>
  body { background: #0f1a1e; }
  p { color: #eef3f1; }
</style>
<p>Night mode is on.</p>
```
