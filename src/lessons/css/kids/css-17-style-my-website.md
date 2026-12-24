---
number: 17
title: "Mini Project: Style My Website"
tagline: Make a whole website look amazing!
status: full
minutes: 15
---

Time to use **everything** you learned! Let's style a whole website, one part at a time.

## Step 1: pick your colours

Choose **2 or 3** colours and **1** font. Use them everywhere!

| Job | Choice |
| --- | --- |
| Main colour | `tomato` |
| Background | `#fdf6e3` |
| Font | `Arial, sans-serif` |

```try
--- lang
html
--- title
The base
--- steps
1. Type `body { margin: 0; font-family: Arial, sans-serif; background: #fdf6e3; }`
--- starter
<style>

</style>
<h1>Hi, I'm Alex!</h1>
--- tests
test("The body is cream with no margin", () => { const s = getComputedStyle(document.body); expect([s.margin, s.backgroundColor]).toEqual(["0px", "rgb(253, 246, 227)"]); });
--- hint
Type it inside `<style>`.
--- solution
<style>
  body { margin: 0; font-family: Arial, sans-serif; background: #fdf6e3; }
</style>
<h1>Hi, I'm Alex!</h1>
```

```quiz
--- kind
choice
--- question
How many main colours should you start with?
--- right
2 or 3
--- wrong
20
None
```

## Step 2: the header

```html run
<style>
  body { margin: 0; font-family: Arial, sans-serif; }
  header { background: tomato; color: white; padding: 20px; }
  nav { display: flex; gap: 15px; }
  nav a { color: white; }
</style>
<header>
  <h1>Hi, I'm Alex! 🤖</h1>
  <nav><a href="#">Home</a><a href="#">Hobbies</a></nav>
</header>
```

```try
--- lang
html
--- title
Tomato header
--- steps
1. Type `header { background: tomato; color: white; padding: 20px; }`
2. Type `nav { display: flex; gap: 15px; }`
--- starter
<style>

</style>
<header>
  <h1>Alex</h1>
  <nav><a href="#">Home</a><a href="#">About</a></nav>
</header>
--- tests
test("The header is tomato with 20px padding", () => { const s = getComputedStyle(find("header")); expect([s.backgroundColor, s.padding]).toEqual(["rgb(255, 99, 71)", "20px"]); });
test("The nav is flex with a 15px gap", () => { const s = getComputedStyle(find("nav")); expect([s.display, s.columnGap]).toEqual(["flex", "15px"]); });
--- hint
Two rules: `header` and `nav`.
--- solution
<style>
  header { background: tomato; color: white; padding: 20px; }
  nav { display: flex; gap: 15px; }
</style>
<header>
  <h1>Alex</h1>
  <nav><a href="#">Home</a><a href="#">About</a></nav>
</header>
```

```quiz
--- kind
choice
--- question
Which makes the header links sit in a row?
--- right
`display: flex;`
--- wrong
`display: none;`
`float: up;`
```

## Step 3: hobby cards with grid

```html run
<style>
  .cards { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 15px; }
  .card { background: white; padding: 15px; border-radius: 12px; box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1); }
</style>
<div class="cards">
  <div class="card">🤖 Robots</div>
  <div class="card">🎨 Comics</div>
  <div class="card">⚽ Football</div>
</div>
```

```quiz
--- kind
choice
--- question
Which makes hobby cards in neat columns?
--- right
`display: grid;`
--- wrong
`display: inline;`
`position: fixed;`
```

```quiz
--- kind
choice
--- question
Which adds space between the cards?
--- right
`gap`
--- wrong
`border`
`padding-cards`
```

## Step 4: phones

One media query makes the cards stack on phones:

```
@media (max-width: 600px) {
  .cards { grid-template-columns: 1fr; }
}
```

```quiz
--- kind
choice
--- question
What helps your website on phones?
--- right
A media query that stacks the cards
--- wrong
Tiny text
Bigger pictures than the screen
```

```quiz
--- kind
choice
--- question
Which tag must be in the `<head>` for phones?
--- right
The viewport meta tag
--- wrong
`<phone>`
`<mobile>`
```

## What you learned

- Plan your colours and font first.
- Style one part at a time: body, header, cards, footer.
- Finish with a media query for phones.

```exercise
--- lang
html
--- title
Garden page
--- case
Start a garden website: the `body` background is `#f4f9f4`, with no margin.
--- steps
1. Make the `body` background `#f4f9f4` with no margin.
--- starter
<style>

</style>
<h1>My Garden</h1>
--- tests
test("The body is set up", () => { const s = getComputedStyle(document.body); expect([s.margin, s.backgroundColor]).toEqual(["0px", "rgb(244, 249, 244)"]); });
--- hint
`body { margin: 0; background: #f4f9f4; }`
--- solution
<style>
  body { margin: 0; background: #f4f9f4; }
</style>
<h1>My Garden</h1>
```

```exercise
--- lang
html
--- title
Teal header
--- case
Make the header: `header` is `teal`, with white text and `20px` padding.
--- steps
1. Make `header` `teal` with white text and `20px` padding.
--- starter
<style>

</style>
<header><h1>Sam's Comics</h1></header>
--- tests
test("The header is teal, white and padded", () => { const s = getComputedStyle(find("header")); expect([s.backgroundColor, s.color, s.padding]).toEqual(["rgb(0, 128, 128)", "rgb(255, 255, 255)", "20px"]); });
--- hint
`header { background: teal; color: white; padding: 20px; }`
--- solution
<style>
  header { background: teal; color: white; padding: 20px; }
</style>
<header><h1>Sam's Comics</h1></header>
```

```exercise
--- lang
html
--- title
Menu row
--- case
Put the menu in a row: `nav` is flex with a `15px` gap.
--- steps
1. Make `nav` flex with a `15px` gap.
--- starter
<style>

</style>
<nav><a href="#">Home</a><a href="#">Comics</a></nav>
--- tests
test("The nav is flex with a 15px gap", () => { const s = getComputedStyle(find("nav")); expect([s.display, s.columnGap]).toEqual(["flex", "15px"]); });
--- hint
`nav { display: flex; gap: 15px; }`
--- solution
<style>
  nav { display: flex; gap: 15px; }
</style>
<nav><a href="#">Home</a><a href="#">Comics</a></nav>
```

```exercise
--- lang
html
--- title
Card grid
--- case
Show the cards in a grid: `.cards` has `1fr 1fr` columns and a `10px` gap.
--- steps
1. Make `.cards` a grid with `1fr 1fr` and a `10px` gap.
--- starter
<style>
  .card { background: white; padding: 15px; }

</style>
<div class="cards"><div class="card">🐶</div><div class="card">🐱</div></div>
--- tests
test("The cards are a 2-column grid", () => { const s = getComputedStyle(find(".cards")); expect([s.display, s.gridTemplateColumns.split(" ").length, s.columnGap]).toEqual(["grid", 2, "10px"]); });
--- hint
`.cards { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }`
--- solution
<style>
  .card { background: white; padding: 15px; }
  .cards { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
</style>
<div class="cards"><div class="card">🐶</div><div class="card">🐱</div></div>
```

```exercise
--- lang
html
--- title
Dark footer
--- case
Make a dark footer: `footer` has a `#333` background, white text, and is centred.
--- steps
1. Make `footer` background `#333`, white text, centred.
--- starter
<style>

</style>
<footer>Made by me!</footer>
--- tests
test("The footer is dark and centred", () => { const s = getComputedStyle(find("footer")); expect([s.backgroundColor, s.color, s.textAlign]).toEqual(["rgb(51, 51, 51)", "rgb(255, 255, 255)", "center"]); });
--- hint
`footer { background: #333; color: white; text-align: center; }`
--- solution
<style>
  footer { background: #333; color: white; text-align: center; }
</style>
<footer>Made by me!</footer>
```

```exercise
--- lang
html
--- title
Challenge: phone layout
--- case
On phones, show the cards in one column: on screens up to `600px`, `.cards` is `1fr`.
--- steps
1. On screens up to `600px`, make `.cards` one column (`1fr`).
--- starter
<style>
  .cards { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 10px; }

</style>
<div class="cards"><div>🤖</div><div>🎨</div><div>⚽</div></div>
--- tests
test("On phones the cards are one column", () => expect((mediaRule("max-width: 600px", ".cards") || {}).gridTemplateColumns).toBe("1fr"));
--- hint
Copy the media query from Step 4.
--- solution
<style>
  .cards { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 10px; }
  @media (max-width: 600px) {
    .cards { grid-template-columns: 1fr; }
  }
</style>
<div class="cards"><div>🤖</div><div>🎨</div><div>⚽</div></div>
```
