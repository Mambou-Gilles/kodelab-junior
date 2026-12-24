---
number: 7
title: Text That's Easy to Read
tagline: Big, clear and simple!
status: full
minutes: 15
---

Text should be **easy to read** for everyone.

## Big enough

At least **16px**. Use `rem`: `1rem` = 16px, and it grows if people choose bigger text.

```quiz
--- kind
choice
--- question
How big should text be?
--- right
At least 16px
--- wrong
8px
2px
```

```quiz
--- kind
choice
--- question
What is `1rem` usually?
--- right
16px
--- wrong
1px
100px
```

## Room to breathe

`line-height: 1.6` puts space between lines.

```html run
<p style="line-height: 1">Crammed lines are hard to read when the text is long.</p>
<p style="line-height: 1.6; font-size: 1.125rem">Lines with space are easy to read.</p>
```

```try
--- lang
html
--- title
Big enough, with space
--- steps
1. In `<style>`, type `body { font-size: 1.125rem; line-height: 1.6; }`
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
Which line height is nice to read?
--- right
`1.6`
--- wrong
`1`
`0.2`
```

## Not too wide

`max-width: 65ch` = about 65 letters per line.

```try
--- lang
html
--- title
Not too wide
--- prompt
Very long lines are tiring: your eyes get lost going back to the start of the next line.
--- steps
1. Type `p { max-width: 65ch; }` in `<style>`.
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
Which keeps lines a good length?
--- right
`max-width: 65ch;`
--- wrong
`width: 9000px;`
`font-size: 65px;`
```

## Let people zoom

Never stop people zooming!

```try
--- lang
html
--- title
Let people zoom
--- prompt
This page stops people from zooming on phones!
--- steps
1. Change the meta tag's content to `width=device-width, initial-scale=1`.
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
Should you stop people zooming?
--- right
No, never
--- wrong
Yes
Only on phones
```

## Plain words

Short sentences. Easy words. No ALL CAPITALS.

```quiz
--- kind
choice
--- question
Which is easier to read?
--- right
"Use the menu"
--- wrong
"Utilise the navigational apparatus"
"USE THE MENU NOW!!!"
```

```quiz
--- kind
choice
--- question
What makes text easier?
--- right
Short sentences
--- wrong
Very long sentences
All capitals
```

## What you learned

- 16px or more, `line-height: 1.6`.
- Lines not too wide.
- Let people zoom.

```exercise
--- lang
html
--- title
Bigger text
--- case
The text is too small. Make the `body` text bigger, like `1.125rem`.
--- steps
1. Change `11px` to `1.125rem`.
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
Give the lines some room: `p` gets a `line-height` of `1.6`.
--- steps
1. Type `p { line-height: 1.6; }`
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
Shorter lines
--- case
Long lines are tiring to read. Give `.story` a `max-width` of `65ch`.
--- steps
1. Type `.story { max-width: 65ch; }`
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
People need to zoom in! Remove `user-scalable=no` from the viewport tag.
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
No shouting
--- case
Lots of capitals look like shouting and are hard to read. Remove `text-transform: uppercase`.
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
Use plain words: change the paragraph to `Use the menu to find our games.`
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
