---
number: 7
title: Text That's Easy to Read
tagline: Big enough text, space between lines, short lines, zoom, and plain words.
status: full
minutes: 30
---

Good contrast isn't enough if the text is tiny, crammed together or full of hard words. Readable text helps people with dyslexia, low vision, people reading in a second language, and everyone who's tired.

## Big enough

- Body text: at least **16px**; 18px is even nicer.
- Use **`rem`** for font sizes. `1rem` is the size the person chose in their browser (16px by default). If someone sets bigger text, `rem` sizes grow; `px` sizes don't always.

| `rem` | Usually |
| --- | --- |
| `1rem` | 16px |
| `1.125rem` | 18px |
| `1.5rem` | 24px |
| `2rem` | 32px |

```quiz
--- kind
choice
--- question
What is a good smallest size for body text?
--- right
16px
--- wrong
10px
6px
```

```quiz
--- kind
choice
--- question
Why use `rem` for font sizes?
--- right
They grow if people choose bigger text in their browser
--- wrong
They are always tiny
They make text bold
```

## Room to breathe

Space between lines makes text much easier to follow. Use a `line-height` of about **1.5 to 1.7** for paragraphs (no unit: it means "1.6 × the font size").

```html run
<p style="line-height: 1; font-size: 16px">Crammed: these lines sit very close together, which makes long paragraphs harder to read and easy to lose your place in.</p>
<p style="line-height: 1.6; font-size: 1.125rem">Room to breathe: these lines have space between them, so your eyes can follow them easily from one line to the next.</p>
```

```try
--- lang
html
--- title
Big enough, with space
--- steps
1. Give `body` a `font-size` of `1.125rem` (that's 18px).
2. Give it a `line-height` of `1.6`.
--- starter
<style>
  body { font-size: 12px; }
</style>
<p>Robots are machines that can do jobs by themselves. Some robots clean floors, some build cars, and some explore other planets.</p>
--- tests
const lineRatio = (el) => { const s = getComputedStyle(el); return s.lineHeight === "normal" ? 1.2 : parseFloat(s.lineHeight) / parseFloat(s.fontSize); };
test("The text is at least 16px", () => check(parseFloat(getComputedStyle(find("p")).fontSize) >= 16, "font-size: 1.125rem"));
test("Lines have space between them (line-height 1.5 or more)", () => check(lineRatio(find("p")) >= 1.5, "line-height: 1.6"));
--- hint
`rem` sizes grow when people make their browser text bigger.
--- solution
<style>
  body { font-size: 1.125rem; line-height: 1.6; }
</style>
<p>Robots are machines that can do jobs by themselves. Some robots clean floors, some build cars, and some explore other planets.</p>
```

```quiz
--- kind
choice
--- question
Which `line-height` is good for paragraphs?
--- right
`1.6`
--- wrong
`1`
`0.5`
```

## Not too wide

Lines that run across a whole big screen are tiring. Aim for about **50 to 75 letters per line**: `max-width: 65ch` does that.

```try
--- lang
html
--- title
Not too wide
--- prompt
Very long lines are tiring: your eyes get lost going back to the start of the next line.
--- steps
1. Give `p` a `max-width` of `65ch` (about 65 letters).
--- starter
<style>
  body { font-size: 18px; line-height: 1.6; }

</style>
<p>Long ago, people wrote letters by hand and sent them by post. Today we send messages in a second. But a good letter, written slowly and carefully, is still one of the nicest presents you can give someone you care about.</p>
--- tests
test("Paragraphs are at most about 80 letters wide", () => { const m = cssRule("p")?.maxWidth || ""; check(/ch$|em$|px$/.test(m) && (m.endsWith("ch") ? parseFloat(m) <= 80 : m.endsWith("em") ? parseFloat(m) <= 45 : parseFloat(m) <= 760), "p { max-width: 65ch; }"); });
--- hint
`ch` is the width of the "0" letter, so `65ch` is about 65 letters.
--- solution
<style>
  body { font-size: 18px; line-height: 1.6; }
  p { max-width: 65ch; }
</style>
<p>Long ago, people wrote letters by hand and sent them by post. Today we send messages in a second. But a good letter, written slowly and carefully, is still one of the nicest presents you can give someone you care about.</p>
```

```quiz
--- kind
choice
--- question
Which keeps lines about 65 letters long?
--- right
`max-width: 65ch;`
--- wrong
`width: 100vw;`
`font-size: 65px;`
```

## Let people zoom

People with low vision zoom in, often to 200% or more. Two rules:

- Never stop zooming with `user-scalable=no` or `maximum-scale=1` in the viewport tag.
- Use flexible layouts (Topic 14 of the CSS course), so the page still works when it's zoomed.

```try
--- lang
html
--- title
Let people zoom
--- prompt
This page stops people from zooming on phones!
--- steps
1. In the `<meta name="viewport">` tag, remove `, maximum-scale=1, user-scalable=no` so the content is just `width=device-width, initial-scale=1`.
--- starter
<!DOCTYPE html>
<html lang="en">
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no">
  <title>Tiny text</title>
</head>
<body>
  <p>Pinch to zoom!</p>
</body>
</html>
--- tests
test("The page lets people zoom", () => { const c = (page().querySelector('meta[name="viewport"]')?.getAttribute("content") || "").replace(/\s/g, ""); check(c.includes("width=device-width") && !c.includes("user-scalable=no") && !c.includes("maximum-scale=1"), "Remove maximum-scale=1 and user-scalable=no"); });
--- hint
Keep `width=device-width, initial-scale=1`.
--- solution
<!DOCTYPE html>
<html lang="en">
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Tiny text</title>
</head>
<body>
  <p>Pinch to zoom!</p>
</body>
</html>
```

```quiz
--- kind
choice
--- question
Which viewport setting is a problem?
--- right
`user-scalable=no`
--- wrong
`width=device-width`
`initial-scale=1`
```

## Plain words

How you write matters as much as how it looks:

| Harder | Easier |
| --- | --- |
| "Utilise the navigation to proceed" | "Use the menu to go on" |
| Very long sentences with lots of commas, extra ideas and side notes | Short sentences. One idea each. |
| ALL CAPITALS FOR LONG TEXT | Normal capitals |
| `text-align: justify` (gaps between words) | Left-aligned text |
| Walls of text | Headings, short paragraphs and lists |

```quiz
--- kind
choice
--- question
Which is easier to read?
--- right
"Use the menu to go on"
--- wrong
"Utilise the navigational apparatus to proceed"
"PROCEED VIA NAVIGATION NOW"
```

```quiz
--- kind
choice
--- question
Which is harder to read for people with dyslexia?
--- right
`text-align: justify` (gaps between words)
--- wrong
Left-aligned text
Short paragraphs
```

## Common mistakes

| Mistake | Fix |
| --- | --- |
| `font-size: 12px` body text | At least 16px; use `rem` |
| `line-height: 1` on paragraphs | 1.5 to 1.7 |
| Text across the whole screen | `max-width: 65ch` |
| `user-scalable=no` | Let people zoom |
| `text-transform: uppercase` on paragraphs | Only for short labels, if at all |

```quiz
--- kind
choice
--- question
Which is a readable-text mistake?
--- right
Long paragraphs in ALL CAPITALS
--- wrong
Headings and short paragraphs
A line height of 1.6
```

```quiz
--- kind
choice
--- question
Which is a better font size for body text?
--- right
`1.125rem`
--- wrong
`11px`
`0.6rem`
```

## What you learned

- Text of at least 16px, sized in `rem`.
- `line-height` around 1.6, lines about 65 letters wide.
- Never block zoom.
- Plain words, short sentences, left-aligned.

```exercise
--- lang
html
--- title
Bigger text
--- case
11px text is too small for many readers. Change the `body` font size to `1rem` or bigger.
--- steps
1. Change the `body` font size to `1rem` or bigger.
--- starter
<style>
  body { font-size: 11px; }
</style>
<p>Welcome to the robot club!</p>
--- tests
test("The text is at least 16px", () => check(parseFloat(getComputedStyle(find("p")).fontSize) >= 16, "font-size: 1.125rem"));
--- hint
`1.125rem` is 18px.
--- solution
<style>
  body { font-size: 1.125rem; }
</style>
<p>Welcome to the robot club!</p>
```

```exercise
--- lang
html
--- title
Space between lines
--- case
Lines packed close together are hard to follow. Give `p` a `line-height` of `1.6`.
--- steps
1. Give `p` a `line-height` of `1.6`.
--- starter
<style>
  body { font-size: 18px; }

</style>
<p>Robots can help doctors, farmers and builders. Some can even help you learn to code.</p>
--- tests
const lineRatio = (el) => { const s = getComputedStyle(el); return s.lineHeight === "normal" ? 1.2 : parseFloat(s.lineHeight) / parseFloat(s.fontSize); };
test("line-height is 1.5 or more", () => check(lineRatio(find("p")) >= 1.5, "p { line-height: 1.6; }"));
--- hint
No unit needed: `1.6`.
--- solution
<style>
  body { font-size: 18px; }
  p { line-height: 1.6; }
</style>
<p>Robots can help doctors, farmers and builders. Some can even help you learn to code.</p>
```

```exercise
--- lang
html
--- title
Use rem
--- case
Sizes in `px` may not grow when people choose bigger text in their browser. Change the `h1` to `2rem` and the paragraph to `1.125rem`.
--- prompt
Sizes in `px` may not grow when people choose bigger text in their browser.
--- steps
1. Change the h1 to `2rem` and the paragraph to `1.125rem`.
--- starter
<style>
  h1 { font-size: 32px; }
  p { font-size: 18px; }
</style>
<h1>News</h1>
<p>The club has a new robot.</p>
--- tests
test("The h1 size uses rem", () => check(/rem$/.test(cssRule("h1").fontSize), "h1 { font-size: 2rem; }"));
test("The paragraph size uses rem", () => check(/rem$/.test(cssRule("p").fontSize) && parseFloat(getComputedStyle(find("p")).fontSize) >= 16, "p { font-size: 1.125rem; }"));
--- hint
32px = 2rem, 18px = 1.125rem.
--- solution
<style>
  h1 { font-size: 2rem; }
  p { font-size: 1.125rem; }
</style>
<h1>News</h1>
<p>The club has a new robot.</p>
```

```exercise
--- lang
html
--- title
Shorter lines
--- case
Very long lines are tiring to read. Give `.story` a `max-width` of `65ch`.
--- steps
1. Give `.story` a `max-width` of `65ch`.
--- starter
<style>

</style>
<p class="story">Once upon a time there was a small robot called Bleep who wanted to see the sea. Every day Bleep rolled a little further from the factory, until one morning the sound of waves came over the hill.</p>
--- tests
test("The story is at most 80 letters wide", () => { const m = cssRule(".story")?.maxWidth || ""; check(m.endsWith("ch") && parseFloat(m) <= 80, ".story { max-width: 65ch; }"); });
--- hint
`ch` means letters.
--- solution
<style>
  .story { max-width: 65ch; }
</style>
<p class="story">Once upon a time there was a small robot called Bleep who wanted to see the sea. Every day Bleep rolled a little further from the factory, until one morning the sound of waves came over the hill.</p>
```

```exercise
--- lang
html
--- title
Allow zoom
--- case
This page stops people from zooming in, which people with low vision need. Remove `user-scalable=no` from the viewport meta tag.
--- steps
1. Remove `user-scalable=no` from the viewport meta tag.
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
test("Zoom is allowed", () => check(!(page().querySelector('meta[name="viewport"]').getAttribute("content")).includes("user-scalable=no"), "Remove user-scalable=no"));
--- hint
Delete `, user-scalable=no`.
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
No justify
--- case
`text-align: justify` makes uneven gaps between words, which is hard for people with dyslexia. Change the text to `text-align: left`.
--- prompt
`text-align: justify` makes uneven gaps between words, which is hard for people with dyslexia.
--- steps
1. Change the text to `text-align: left`.
--- starter
<style>
  p { text-align: justify; max-width: 30ch; }
</style>
<p>Reading should be easy and pleasant for everybody, including people who find reading hard.</p>
--- tests
test("The text is left-aligned", () => check(["left", "start"].includes(getComputedStyle(find("p")).textAlign), "text-align: left"));
--- hint
`left` instead of `justify`.
--- solution
<style>
  p { text-align: left; max-width: 30ch; }
</style>
<p>Reading should be easy and pleasant for everybody, including people who find reading hard.</p>
```

```exercise
--- lang
html
--- title
No shouting
--- case
Long text in capitals is hard to read. Remove `text-transform: uppercase` from the paragraph.
--- prompt
Long text in capitals is hard to read.
--- steps
1. Remove `text-transform: uppercase` from the paragraph.
--- starter
<style>
  p { text-transform: uppercase; }
</style>
<p>Please bring a packed lunch, a hat and a water bottle on Saturday.</p>
--- tests
test("The paragraph is not in capitals", () => check(getComputedStyle(find("p")).textTransform !== "uppercase", "Remove text-transform: uppercase"));
--- hint
Delete that line.
--- solution
<style>
</style>
<p>Please bring a packed lunch, a hat and a water bottle on Saturday.</p>
```

```exercise
--- lang
html
--- title
Plain words
--- case
This sentence uses long, difficult words. Rewrite the paragraph in plain words: `Use the menu to find our games.`
--- prompt
Rewrite this sentence in plain words.
--- steps
1. Change the paragraph to: `Use the menu to find our games.`
--- starter
<p>Kindly utilise the navigational apparatus to locate our interactive entertainment offerings.</p>
--- tests
test("The sentence is short and plain", () => expect(textOf("p")).toBe("Use the menu to find our games."));
--- hint
Copy the sentence exactly, with the full stop.
--- solution
<p>Use the menu to find our games.</p>
```

```exercise
--- lang
html
--- title
Headings for a wall of text
--- case
One paragraph about two pets is hard to scan. Split it into two parts, each with an `<h2>` (`Cats` and `Dogs`) and its own `<p>`.
--- prompt
One huge paragraph is hard to scan.
--- steps
1. Split it into two parts, each with an `<h2>`: `Cats` and `Dogs`.
2. Each part has its own `<p>`.
--- starter
<h1>Pets</h1>
<p>Cats sleep a lot and like to climb. Dogs love walks and playing fetch.</p>
--- tests
test("There are h2 headings Cats and Dogs", () => expect(findAll("h2").map((h) => h.textContent.trim())).toEqual(["Cats", "Dogs"]));
test("There are two paragraphs", () => expect(findAll("p").length).toBe(2));
--- hint
`<h2>Cats</h2><p>Cats sleep...</p><h2>Dogs</h2><p>Dogs love...</p>`
--- solution
<h1>Pets</h1>
<h2>Cats</h2>
<p>Cats sleep a lot and like to climb.</p>
<h2>Dogs</h2>
<p>Dogs love walks and playing fetch.</p>
```

```exercise
--- lang
html
--- title
Challenge: easy reading
--- case
Make this camp page easy to read: body text of at least 16px, in `rem`; a `line-height` of 1.5 or more; paragraphs at most `65ch` wide; text left-aligned and not in capitals; and a viewport tag that allows zoom.
--- prompt
Make this page easy to read.
--- steps
1. Body text of at least 16px, in `rem`.
2. `line-height` of 1.5 or more.
3. Paragraphs at most `65ch` wide.
4. Left-aligned, not in capitals.
5. Allow zoom in the viewport tag.
--- starter
<!DOCTYPE html>
<html lang="en">
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1">
  <title>Camp</title>
  <style>
    body { font-size: 12px; line-height: 1; }
    p { text-align: justify; text-transform: uppercase; }
  </style>
</head>
<body>
  <h1>Summer camp</h1>
  <p>Camp starts on Monday at nine. Bring a hat, a drink and good shoes. We will build a robot, go for a walk and have a picnic by the lake.</p>
</body>
</html>
--- tests
const lineRatio = (el) => { const s = getComputedStyle(el); return s.lineHeight === "normal" ? 1.2 : parseFloat(s.lineHeight) / parseFloat(s.fontSize); };
test("Text is at least 16px, set in rem", () => check(parseFloat(getComputedStyle(find("p")).fontSize) >= 16 && /rem$/.test(cssRule("body").fontSize), "body { font-size: 1.125rem; }"));
test("line-height is 1.5 or more", () => check(lineRatio(find("p")) >= 1.5, "line-height: 1.6"));
test("Paragraphs are at most 65ch wide", () => check(/ch$/.test(cssRule("p")?.maxWidth || "") && parseFloat(cssRule("p").maxWidth) <= 65, "p { max-width: 65ch; }"));
test("Text is left-aligned and not in capitals", () => { const s = getComputedStyle(find("p")); check(["left", "start"].includes(s.textAlign) && s.textTransform !== "uppercase", "Remove justify and uppercase"); });
test("Zoom is allowed", () => check(!(page().querySelector('meta[name="viewport"]').getAttribute("content")).replace(/\s/g, "").includes("maximum-scale=1"), "Remove maximum-scale=1"));
--- hint
Fix the meta tag, then the two CSS rules.
--- solution
<!DOCTYPE html>
<html lang="en">
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Camp</title>
  <style>
    body { font-size: 1.125rem; line-height: 1.6; }
    p { max-width: 65ch; }
  </style>
</head>
<body>
  <h1>Summer camp</h1>
  <p>Camp starts on Monday at nine. Bring a hat, a drink and good shoes. We will build a robot, go for a walk and have a picnic by the lake.</p>
</body>
</html>
```
