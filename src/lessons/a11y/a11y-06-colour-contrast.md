---
number: 6
title: Colour and Contrast
tagline: Text that stands out from its background, and meaning that never hides in colour alone.
status: full
minutes: 30
---

**Contrast** is how much text stands out from its background. Low contrast (light grey on white, yellow on white) is hard to read for many people: people with weak eyes, older people, and everyone on a phone in the sun.

## Strong contrast

Contrast is measured as a **ratio**, from 1:1 (no difference at all) to 21:1 (black on white). The rules most websites follow:

| Text | Needs at least |
| --- | --- |
| Normal text | **4.5 : 1** |
| Big text (24px, or 19px bold) | **3 : 1** |
| Icons and borders of buttons and boxes | **3 : 1** |

| Example | Ratio | OK? |
| --- | --- | --- |
| Black `#000` on white | 21 : 1 | ✅ |
| Dark blue `#1d2433` on white | about 15 : 1 | ✅ |
| Grey `#767676` on white | 4.5 : 1 | ✅ just |
| Light grey `#bbbbbb` on white | about 1.9 : 1 | ❌ |
| Yellow `#ffd84d` on white | about 1.4 : 1 | ❌ |

```html run
<p style="color: #bbbbbb">Hard to read (1.9 : 1)</p>
<p style="color: #1d2433">Easy to read (15 : 1)</p>
```

```try
--- lang
html
--- title
Darker text
--- prompt
The light grey text is very hard to read.
--- steps
1. Change the paragraph colour to a dark colour, like `#1d2433`.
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
What contrast does normal text need, at least?
--- right
4.5 to 1
--- wrong
1 to 1
2 to 1
```

## Check it

You don't have to guess. In Chrome, right-click some text, choose **Inspect**, and click the colour square in the **Styles** panel: it shows the contrast ratio with a ✓ or ⚠. There are also free contrast checker websites where you type two colours.

```try
--- lang
html
--- title
A readable button
--- prompt
Yellow text on a white-ish button is almost invisible.
--- steps
1. Change the button so the text has strong contrast: for example `background: #1d2433;` and `color: white;`.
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
Where can you check contrast in Chrome?
--- right
DevTools: Inspect, then click the colour square in Styles
--- wrong
The address bar
The bookmarks bar
```

## Not colour alone

About 1 in 12 boys and 1 in 200 girls are colour-blind: red and green often look the same to them. So never use **only** colour to show something important. Add words, icons or patterns:

| Only colour | Colour + something else |
| --- | --- |
| Red box around a wrong field | Red box **and** "Please enter your email" |
| Green and red answers | "✅ Right" and "❌ Wrong" |
| Links that are only blue | Blue **and** underlined |

```try
--- lang
html
--- title
Not colour alone
--- prompt
Only the colour shows which answer is wrong. People who are colour-blind can't tell.
--- steps
1. Add the words `Wrong:` and `Right:` at the start of each result.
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
Which shows a wrong answer for everyone, including colour-blind people?
--- right
Red **and** the words "❌ Wrong"
--- wrong
Only red
Only a slightly different shade of green
```

## Common mistakes

| Mistake | Fix |
| --- | --- |
| Light grey text "because it looks modern" | Dark enough for 4.5:1 |
| Text over a busy photo | Put a dark see-through box behind the text |
| Placeholder text as the only hint (often very light) | A real label (Topic 8) |
| Red/green only | Add words or icons |

```quiz
--- kind
choice
--- question
Which is a contrast mistake?
--- right
Light grey text on a white background
--- wrong
Dark blue text on white
Black text on yellow
```

```quiz
--- kind
choice
--- question
Text sits on a busy photo. What helps?
--- right
A dark see-through box behind the text
--- wrong
Smaller text
A brighter photo
```

## What you learned

- Normal text needs a contrast of at least 4.5:1, big text 3:1.
- Check contrast with the browser's tools or a checker.
- Never use colour alone: add words or icons.

```exercise
--- lang
html
--- title
Dark enough
--- case
The light grey heading is very hard to read on white. Change its colour so it has a contrast of at least 4.5:1.
--- steps
1. Change the heading colour so it has a contrast of at least 4.5:1 on white.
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
White text on a yellow background is very hard to read. Change the text colour to a dark one, like `#1d2433`.
--- prompt
White text on a yellow background is very hard to read.
--- steps
1. Change the text colour to dark, like `#1d2433`.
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
The button's white text on light green is hard to read. Fix its colours so the text has at least 4.5:1 contrast.
--- steps
1. Fix the button colours so the text has at least 4.5:1 contrast.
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
The error is only shown by a red border, which colour-blind people may miss. Add the message `Please enter your email` in the `<p class="error">`.
--- prompt
The error is only shown by a red border.
--- steps
1. Add the message `Please enter your email` in the `<p class="error">`.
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
A green dot means online and a grey dot means offline, but colour-blind players can't tell them apart. Add the word `Online` after the green dot and `Offline` after the grey one.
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
Links stand out
--- case
These links only differ by a weak colour. Underline them (`text-decoration: underline`), and make their colour dark enough for 4.5:1, like `#1b55b8`.
--- prompt
These links only differ by colour, and the colour is weak.
--- steps
1. Underline the links (`text-decoration: underline`).
2. Make their colour dark enough: at least 4.5:1, like `#1b55b8`.
--- starter
<style>
  a { color: #8cc4ff; text-decoration: none; }
</style>
<p>Read the <a href="rules.html">rules</a> and the <a href="faq.html">questions</a>.</p>
--- tests
const lum = (c) => { const [r, g, b] = c.match(/\d+(\.\d+)?/g).slice(0, 3).map(Number).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const bgOf = (el) => { while (el) { const c = getComputedStyle(el).backgroundColor; if (c && c !== "rgba(0, 0, 0, 0)" && c !== "transparent") return c; el = el.parentElement; } return "rgb(255, 255, 255)"; };
const contrast = (el) => { const a = lum(getComputedStyle(el).color), b = lum(bgOf(el)); return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05); };
test("Links are underlined", () => check(getComputedStyle(find("a")).textDecorationLine.includes("underline"), "text-decoration: underline"));
test("Links have enough contrast", () => check(contrast(find("a")) >= 4.5, "Use a darker blue like #1b55b8"));
--- hint
Two changes in the `a` rule.
--- solution
<style>
  a { color: #1b55b8; text-decoration: underline; }
</style>
<p>Read the <a href="rules.html">rules</a> and the <a href="faq.html">questions</a>.</p>
```

```exercise
--- lang
html
--- title
Dark mode text
--- case
On this dark page, the dark grey text disappears. Change the text colour so it has at least 4.5:1 on the dark background (try `#eef3f1`).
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

```exercise
--- lang
html
--- title
Big text can be a bit lighter
--- case
Big headings only need 3:1 contrast, but this one has less than that. Change its colour so the big heading reaches at least 3:1.
--- prompt
Big headings only need 3:1. This one has less than that.
--- steps
1. Change the colour so the big heading has at least 3:1 contrast.
--- starter
<style>
  h1 { font-size: 40px; color: #b8d4f0; }
</style>
<h1>Summer Camp</h1>
--- tests
const lum = (c) => { const [r, g, b] = c.match(/\d+(\.\d+)?/g).slice(0, 3).map(Number).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const bgOf = (el) => { while (el) { const c = getComputedStyle(el).backgroundColor; if (c && c !== "rgba(0, 0, 0, 0)" && c !== "transparent") return c; el = el.parentElement; } return "rgb(255, 255, 255)"; };
const contrast = (el) => { const a = lum(getComputedStyle(el).color), b = lum(bgOf(el)); return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05); };
test("The big heading has at least 3 to 1", () => check(contrast(find("h1")) >= 3, "Use a darker blue, like #1b55b8"));
--- hint
Darker blue works well.
--- solution
<style>
  h1 { font-size: 40px; color: #1b55b8; }
</style>
<h1>Summer Camp</h1>
```

```exercise
--- lang
html
--- title
Required, not just red
--- case
Required fields are only shown with red labels. Add ` (required)` to the end of each required label's text.
--- prompt
Required fields are only shown with red labels.
--- steps
1. Add ` (required)` to the end of each required label's text.
--- starter
<style>
  .req { color: #b4361f; }
</style>
<label class="req">Name <input required></label>
<label class="req">Email <input required></label>
<label>Nickname <input></label>
--- tests
test("Both required labels say required", () => check(findAll("label.req").every((l) => /required/i.test(l.textContent)), "Add (required) to the red labels"));
test("The optional label doesn't say required", () => check(!/required/i.test(findAll("label")[2].textContent), "Only the required ones"));
--- hint
Type it after `Name` and after `Email`, before the `<input>`.
--- solution
<style>
  .req { color: #b4361f; }
</style>
<label class="req">Name (required) <input required></label>
<label class="req">Email (required) <input required></label>
<label>Nickname <input></label>
```

```exercise
--- lang
html
--- title
Challenge: fix the colours
--- case
Fix every colour problem on this page. The paragraph needs 4.5:1 contrast. The button text needs 4.5:1. The link needs 4.5:1 and an underline. And the status must say `Saved` in words, not only show a green dot.
--- prompt
Fix every colour problem on this page.
--- steps
1. The paragraph needs 4.5:1 contrast.
2. The button text needs 4.5:1 contrast.
3. The link needs 4.5:1 contrast and an underline.
4. The status must say `Saved` in words, not only show a green dot.
--- starter
<style>
  p { color: #aaaaaa; }
  button { background: #ffe27a; color: #ffffff; border: 0; padding: 8px; }
  a { color: #b8d4f0; text-decoration: none; }
  .dot { display: inline-block; width: 10px; height: 10px; border-radius: 50%; background: green; }
</style>
<p>Your drawing is ready. Read the <a href="help.html">help page</a>.</p>
<button>Save drawing</button>
<span class="status"><span class="dot"></span></span>
--- tests
const lum = (c) => { const [r, g, b] = c.match(/\d+(\.\d+)?/g).slice(0, 3).map(Number).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const bgOf = (el) => { while (el) { const c = getComputedStyle(el).backgroundColor; if (c && c !== "rgba(0, 0, 0, 0)" && c !== "transparent") return c; el = el.parentElement; } return "rgb(255, 255, 255)"; };
const contrast = (el) => { const a = lum(getComputedStyle(el).color), b = lum(bgOf(el)); return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05); };
test("The paragraph has enough contrast", () => check(contrast(find("p")) >= 4.5, "Darker text"));
test("The button text has enough contrast", () => check(contrast(find("button")) >= 4.5, "Dark text on yellow"));
test("The link has enough contrast and an underline", () => check(contrast(find("a")) >= 4.5 && getComputedStyle(find("a")).textDecorationLine.includes("underline"), "Darker blue and underline"));
test("The status says Saved", () => check(/saved/i.test(textOf(".status")), "Add the word Saved"));
--- hint
Four fixes: three colours and one word.
--- solution
<style>
  p { color: #1d2433; }
  button { background: #ffe27a; color: #1d2433; border: 0; padding: 8px; }
  a { color: #1b55b8; text-decoration: underline; }
  .dot { display: inline-block; width: 10px; height: 10px; border-radius: 50%; background: green; }
</style>
<p>Your drawing is ready. Read the <a href="help.html">help page</a>.</p>
<button>Save drawing</button>
<span class="status"><span class="dot"></span> Saved</span>
```
