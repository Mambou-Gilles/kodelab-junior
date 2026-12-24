---
number: 14
title: Responsive Design
tagline: Make your website look awesome on every screen.
status: full
minutes: 50
---

The card shows the same website on a phone, a tablet and a laptop, a magnifying glass on the viewport tag, a switch that changes the layout at certain screen sizes, and a robot starting with the smallest screen and scaling up. More than half of all web visits happen on phones. A **responsive** website rearranges itself to fit any screen: three columns on a laptop, one column on a phone, and nothing sticking out of the edge.

> The card's box 2 shows a short version of the viewport tag. The full tag needs its `content` part too: you'll see it below.

## One website, many screens

Screens come in very different widths:

| Device | Typical width |
| --- | --- |
| Phone | 360px – 430px |
| Tablet | 768px – 1024px |
| Laptop / computer | 1280px and wider |

You don't make three websites. You make **one**, with CSS that adapts. You already know some responsive tools:

- `width: 100%; max-width: …` (Topic 7) for pictures that shrink,
- `flex-wrap: wrap` (Topic 11) for rows that wrap,
- `repeat(auto-fit, minmax(…))` (Topic 12) for grids that adjust themselves.

This lesson adds the most powerful tool: **media queries**.

```quiz
--- kind
choice
--- question
What is a responsive website?
--- right
One that adapts to fit phones, tablets and computers
--- wrong
A website that answers questions
A website that only works on phones
```

```quiz
--- kind
choice
--- question
Why does it matter?
--- right
Most people visit websites on phones
--- wrong
It doesn't matter
Phones can't show colours
```

## Step 1: the viewport meta tag

Phones have a strange habit. Without being told otherwise, they pretend to be a wide computer screen (about 980px), then shrink the whole page down to fit, so the text becomes tiny. This tag in the `<head>` tells them to use their **real** width:

```
<meta name="viewport" content="width=device-width, initial-scale=1">
```

| Part | Means |
| --- | --- |
| `width=device-width` | use the phone's real width |
| `initial-scale=1` | start at normal zoom |

Put it in **every** page you make. Without it, your media queries won't work properly on phones.

```try
--- lang
html
--- title
Add the viewport tag
--- steps
1. Add the full viewport meta tag inside the `<head>`.
--- starter
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">

    <title>My site</title>
  </head>
  <body>
    <h1>Hello, phones!</h1>
  </body>
</html>
--- tests
test("The head has a viewport meta tag", () => check(page().head.querySelector('meta[name="viewport"]') !== null, "Add <meta name=\"viewport\" ...> inside the head."));
test("It uses the device width and normal zoom", () => { const c = (page().head.querySelector('meta[name="viewport"]') || { getAttribute: () => "" }).getAttribute("content").replace(/\s/g, ""); check(c.includes("width=device-width") && c.includes("initial-scale=1"), "content=\"width=device-width, initial-scale=1\""); });
--- hint
`<meta name="viewport" content="width=device-width, initial-scale=1">`
--- solution
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>My site</title>
  </head>
  <body>
    <h1>Hello, phones!</h1>
  </body>
</html>
```

```quiz
--- kind
choice
--- question
What does `<meta name="viewport" content="width=device-width, initial-scale=1">` do?
--- right
Tells phones to use their real width instead of zooming out
--- wrong
Makes the page dark
Adds a title
```

## Step 2: media queries

A **media query** is like an `if` for CSS (remember JavaScript Topic 6?): "**if** the screen is this size, use these rules". The rules inside only apply when the condition is true:

```
@media (max-width: 600px) {
  /* these rules only apply on screens 600px wide or less */
}
```

This is the card's example. A three-column gallery becomes one column on small screens:

```html run
<style>
  .gallery { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 10px; }
  .gallery div { background: lightblue; padding: 20px; text-align: center; }

  @media (max-width: 600px) {
    .gallery {
      grid-template-columns: 1fr;
    }
  }
</style>
<div class="gallery">
  <div>1</div><div>2</div><div>3</div>
</div>
```

To see it change, make your browser window narrow, or open the page on a phone. On a wide screen you'll see three columns; below 600px, one.

Notice the shape: the media query has its own `{ }`, and **inside** it are normal rules with their own `{ }`. Count your braces!

| Query | Applies when the screen is… |
| --- | --- |
| `@media (max-width: 600px)` | 600px wide **or less** (phones) |
| `@media (min-width: 768px)` | 768px wide **or more** (tablets and up) |
| `@media (min-width: 600px) and (max-width: 900px)` | between the two |

```try
--- lang
html
--- title
Smaller title on phones
--- steps
1. Add a media query for screens up to `600px` wide.
2. Inside it, make the `h1` `24px`.
--- starter
<style>
  h1 { font-size: 48px; }

</style>
<h1>Welcome to my blog</h1>
--- tests
test("There's a max-width: 600px media query for h1", () => check(mediaRule("max-width: 600px", "h1") !== null, "Write @media (max-width: 600px) { h1 { ... } }"));
test("Inside it, the h1 is 24px", () => expect((mediaRule("max-width: 600px", "h1") || {}).fontSize).toBe("24px"));
test("The normal h1 is still 48px", () => expect(cssRule("h1").fontSize).toBe("48px"));
--- hint
`@media (max-width: 600px) { h1 { font-size: 24px; } }`
--- solution
<style>
  h1 { font-size: 48px; }

  @media (max-width: 600px) {
    h1 { font-size: 24px; }
  }
</style>
<h1>Welcome to my blog</h1>
```

```quiz
--- kind
fill
--- question
Fill in the gap so the rule only works on screens 600px wide or less.
--- code
@media (___: 600px) {
  .menu { flex-direction: column; }
}
--- right
`max-width`
--- wrong
`min-width`
`width-max`
```

## Common changes for small screens

Here are the things websites change most often on phones:

```html run
<style>
  .row { display: flex; gap: 10px; }
  .row div { flex: 1; background: wheat; padding: 15px; }
  nav { display: flex; gap: 15px; }

  @media (max-width: 600px) {
    .row { flex-direction: column; }   /* stack the boxes */
    nav { flex-direction: column; }    /* stack the menu */
    body { padding: 10px; }            /* smaller edges */
    .desktop-only { display: none; }   /* hide extras */
  }
</style>
<nav><a href="#">Home</a><a href="#">Games</a><a href="#">Help</a></nav>
<div class="row"><div>A</div><div>B</div><div>C</div></div>
<p class="desktop-only">This tip only shows on big screens.</p>
```

```quiz
--- kind
choice
--- question
Which is a common change for phones?
--- right
Stack columns on top of each other
--- wrong
Make the text tiny
Hide all the content
```

```quiz
--- kind
choice
--- question
Which is a common change for phones?
--- right
Make the menu a column, or a smaller menu button
--- wrong
Add more columns
Remove the viewport tag
```

## Mobile first

There are two ways to write responsive CSS:

| Approach | Normal rules are for… | Media queries use |
| --- | --- | --- |
| Desktop first | big screens | `max-width` to shrink things |
| **Mobile first** | **phones** | `min-width` to add things for bigger screens |

**Mobile first** is what most developers recommend: start with the simple, one-column phone version, then **add** columns and extras as the screen gets bigger. Phones get less CSS to work through, and it's easier to add things than to take them away.

```html run
<style>
  /* Phones: one column */
  .cards { display: grid; grid-template-columns: 1fr; gap: 10px; }
  .cards div { background: plum; padding: 20px; }

  /* Tablets and up: two columns */
  @media (min-width: 600px) {
    .cards { grid-template-columns: 1fr 1fr; }
  }

  /* Computers: four columns */
  @media (min-width: 1000px) {
    .cards { grid-template-columns: repeat(4, 1fr); }
  }
</style>
<div class="cards"><div>1</div><div>2</div><div>3</div><div>4</div></div>
```

The points where the layout changes (600px, 1000px) are called **breakpoints**. Choose them where your design starts to look squashed, not for a specific phone.

```try
--- lang
html
--- title
Mobile first grid
--- steps
1. The normal rule already makes one column (for phones).
2. Add a media query for screens at least `700px` wide that makes `.grid` **three** equal columns.
--- starter
<style>
  .grid { display: grid; grid-template-columns: 1fr; gap: 8px; }
  .grid div { background: lightgreen; padding: 15px; }

</style>
<div class="grid"><div>1</div><div>2</div><div>3</div></div>
--- tests
test("There's a min-width: 700px media query for .grid", () => check(mediaRule("min-width: 700px", ".grid") !== null, "Write @media (min-width: 700px) { .grid { ... } }"));
test("Inside it, the grid has 3 equal columns", () => { const r = mediaRule("min-width: 700px", ".grid"); check(r && /^(1fr ){2}1fr$|repeat\(3,\s*1fr\)/.test(r.gridTemplateColumns.trim()), "Use grid-template-columns: 1fr 1fr 1fr; inside the media query."); });
--- hint
`@media (min-width: 700px) { .grid { grid-template-columns: 1fr 1fr 1fr; } }`
--- solution
<style>
  .grid { display: grid; grid-template-columns: 1fr; gap: 8px; }
  .grid div { background: lightgreen; padding: 15px; }

  @media (min-width: 700px) {
    .grid { grid-template-columns: 1fr 1fr 1fr; }
  }
</style>
<div class="grid"><div>1</div><div>2</div><div>3</div></div>
```

```quiz
--- kind
choice
--- question
What does "mobile first" mean?
--- right
Write the phone styles first, then add `min-width` media queries for bigger screens
--- wrong
Build only for phones
Test on a phone once at the end
```

## Testing on different screens

You don't need ten phones to test. In the browser, open **DevTools** (F12) and click the little phone-and-tablet icon (the "device toolbar"). You can pick a phone, or drag the edge of the page to any width, and watch your media queries switch on and off.

```quiz
--- kind
choice
--- question
How can you test your page at phone size on a computer?
--- right
DevTools' device toolbar
--- wrong
Make the font bigger
Print it
```

```quiz
--- kind
choice
--- question
What else should you test besides width?
--- right
Zooming in to 200%
--- wrong
Changing the computer's clock
Turning the sound off
```

## Common mistakes

**1. No viewport meta tag.** Phones shrink the whole page, and media queries don't seem to work.

**2. Missing braces.** A media query needs its own `{ }` around the rules inside.

**3. Wrong direction.** `max-width: 600px` means "600px **or less**"; `min-width` means "or more".

**4. Media queries at the top.** Put them **after** the normal rules, so they win (Topic 5: later rules win).

**5. Fixed widths.** A `width: 900px` box can't fit on a phone. Use `%`, `max-width`, flex or grid.

```quiz
--- kind
choice
--- question
Your media query works on the computer but not on a real phone. What is likely missing?
--- right
The viewport meta tag
--- wrong
A `<footer>`
A border
```

## Recap

- Responsive design = one website that adapts to every screen.
- Always add `<meta name="viewport" content="width=device-width, initial-scale=1">`.
- `@media (max-width: 600px) { … }` applies rules on small screens; `min-width` on big ones.
- Mobile first: phone styles first, then `min-width` queries to add more.
- Test with DevTools' device toolbar.

```exercise
--- lang
html
--- title
One column on phones
--- case
On phones, the gallery should be one column. Add the card's media query: on screens up to `600px`, make `.gallery` one column (`1fr`).
--- steps
1. Add the card's media query: on screens up to `600px`, make `.gallery` one column (`1fr`).
--- starter
<style>
  .gallery { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 10px; }
  .gallery div { background: lightblue; padding: 20px; }

</style>
<div class="gallery"><div>1</div><div>2</div><div>3</div></div>
--- tests
test("On small screens the gallery is one column", () => { const r = mediaRule("max-width: 600px", ".gallery"); check(r !== null, "Write @media (max-width: 600px) { .gallery { ... } }"); expect(r.gridTemplateColumns).toBe("1fr"); });
--- hint
It's the card's quick code example.
--- solution
<style>
  .gallery { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 10px; }
  .gallery div { background: lightblue; padding: 20px; }

  @media (max-width: 600px) {
    .gallery {
      grid-template-columns: 1fr;
    }
  }
</style>
<div class="gallery"><div>1</div><div>2</div><div>3</div></div>
```

```exercise
--- lang
html
--- title
Fix the braces
--- case
This media query is missing its closing brace, so the rules after it get swallowed and the paragraph isn't green any more. Add the missing `}`.
--- prompt
This media query is missing a closing brace, so the rules after it get swallowed and the paragraph is no longer green.
--- steps
1. Add the missing `}`.
--- starter
<style>
  @media (max-width: 600px) {
    h1 { font-size: 24px; }

  p { color: green; }
</style>
<h1>Title</h1>
<p>I should be green on every screen.</p>
--- tests
test("The paragraph is green", () => expect(getComputedStyle(find("p")).color).toBe("rgb(0, 128, 0)"));
test("The media query still shrinks the h1", () => expect((mediaRule("max-width: 600px", "h1") || {}).fontSize).toBe("24px"));
--- hint
Close the media query with `}` after the `h1` rule.
--- solution
<style>
  @media (max-width: 600px) {
    h1 { font-size: 24px; }
  }
  p { color: green; }
</style>
<h1>Title</h1>
<p>I should be green on every screen.</p>
```

```exercise
--- lang
html
--- title
Stack the row
--- case
On phones, the row should stack. On screens up to `600px`, make `.row` a column with `flex-direction: column`.
--- steps
1. On screens up to `600px`, make `.row` stack in a column with `flex-direction: column`.
--- starter
<style>
  .row { display: flex; gap: 10px; }
  .row div { flex: 1; background: wheat; padding: 15px; }

</style>
<div class="row"><div>A</div><div>B</div><div>C</div></div>
--- tests
test("On small screens the row is a column", () => expect((mediaRule("max-width: 600px", ".row") || {}).flexDirection).toBe("column"));
--- hint
`@media (max-width: 600px) { .row { flex-direction: column; } }`
--- solution
<style>
  .row { display: flex; gap: 10px; }
  .row div { flex: 1; background: wheat; padding: 15px; }

  @media (max-width: 600px) {
    .row { flex-direction: column; }
  }
</style>
<div class="row"><div>A</div><div>B</div><div>C</div></div>
```

```exercise
--- lang
html
--- title
Hide on phones
--- case
Phones have no room for the sidebar. On screens up to `500px`, hide `.sidebar` completely.
--- steps
1. On screens up to `500px`, hide `.sidebar` completely.
--- starter
<style>
  .sidebar { background: lavender; padding: 10px; }

</style>
<aside class="sidebar">📌 Extra links</aside>
<main>Main content</main>
--- tests
test("On small screens the sidebar is hidden", () => expect((mediaRule("max-width: 500px", ".sidebar") || {}).display).toBe("none"));
test("On big screens it still shows", () => check(cssRule(".sidebar") && cssRule(".sidebar").display !== "none", "Only hide it inside the media query."));
--- hint
`display: none;` inside `@media (max-width: 500px) { ... }`
--- solution
<style>
  .sidebar { background: lavender; padding: 10px; }

  @media (max-width: 500px) {
    .sidebar { display: none; }
  }
</style>
<aside class="sidebar">📌 Extra links</aside>
<main>Main content</main>
```

```exercise
--- lang
html
--- title
Bigger on big screens
--- case
Build mobile first: on screens at least `900px` wide, make the `body` text `20px`.
--- steps
1. Mobile first: on screens at least `900px` wide, make `body` text `20px`.
--- starter
<style>
  body { font-size: 16px; }

</style>
<p>Easy to read on any screen.</p>
--- tests
test("On big screens the text is 20px", () => expect((mediaRule("min-width: 900px", "body") || {}).fontSize).toBe("20px"));
--- hint
`@media (min-width: 900px) { body { font-size: 20px; } }`
--- solution
<style>
  body { font-size: 16px; }

  @media (min-width: 900px) {
    body { font-size: 20px; }
  }
</style>
<p>Easy to read on any screen.</p>
```

```exercise
--- lang
html
--- title
Fix the order
--- case
The menu never stacks, because the media query comes **before** the normal `nav` rule, and the later rule wins. Move the media query to **after** the `nav` rule.
--- prompt
The media query is **before** the normal rule, so the normal rule always wins and the menu never stacks.
--- steps
1. Move the media query to **after** the `nav` rule.
--- starter
<style>
  @media (max-width: 600px) {
    nav { flex-direction: column; }
  }
  nav { display: flex; flex-direction: row; gap: 10px; }
</style>
<nav><a href="#">Home</a><a href="#">Games</a></nav>
--- tests
test("The media query comes after the nav rule", () => check(source().indexOf("@media") > source().indexOf("nav { display"), "Put the @media block at the end."));
--- hint
Later rules win, so the media query goes last.
--- solution
<style>
  nav { display: flex; flex-direction: row; gap: 10px; }
  @media (max-width: 600px) {
    nav { flex-direction: column; }
  }
</style>
<nav><a href="#">Home</a><a href="#">Games</a></nav>
```

```exercise
--- lang
html
--- title
Two breakpoints
--- case
The cards should adapt to three screen sizes. Phones have one column (already done); at `min-width: 600px` there are two columns (`1fr 1fr`); and at `min-width: 1000px` there are four columns (`repeat(4, 1fr)`).
--- steps
1. Phones: `.cards` has one column (already done).
2. At `min-width: 600px`: two columns (`1fr 1fr`).
3. At `min-width: 1000px`: four columns (`repeat(4, 1fr)`).
--- starter
<style>
  .cards { display: grid; grid-template-columns: 1fr; gap: 10px; }
  .cards div { background: plum; padding: 20px; }

</style>
<div class="cards"><div>1</div><div>2</div><div>3</div><div>4</div></div>
--- tests
test("At 600px and up there are 2 columns", () => expect((mediaRule("min-width: 600px", ".cards") || {}).gridTemplateColumns).toBe("1fr 1fr"));
test("At 1000px and up there are 4 columns", () => { const r = mediaRule("min-width: 1000px", ".cards"); check(r && /repeat\(4,\s*1fr\)|^(1fr ){3}1fr$/.test(r.gridTemplateColumns), "Use repeat(4, 1fr) in the 1000px media query."); });
--- hint
Two media queries, the smaller breakpoint first.
--- solution
<style>
  .cards { display: grid; grid-template-columns: 1fr; gap: 10px; }
  .cards div { background: plum; padding: 20px; }

  @media (min-width: 600px) {
    .cards { grid-template-columns: 1fr 1fr; }
  }

  @media (min-width: 1000px) {
    .cards { grid-template-columns: repeat(4, 1fr); }
  }
</style>
<div class="cards"><div>1</div><div>2</div><div>3</div><div>4</div></div>
```

```exercise
--- lang
html
--- title
Pictures that shrink
--- case
This 600px picture sticks out of a phone screen. Without a media query, make it shrink on small screens but never grow past `600px`.
--- prompt
This picture is 600px wide, so it sticks out of a phone screen.
--- steps
1. Without a media query, make it shrink on small screens but never grow past `600px`.
--- starter
<style>
  img { width: 600px; }
</style>
<img src="boat.jpg" alt="Boat">
--- tests
test("The image is 100% wide with a 600px max", () => { const r = cssRule("img"); check(r && r.width === "100%" && r.maxWidth === "600px", "Use width: 100%; max-width: 600px;"); });
--- hint
`img { width: 100%; max-width: 600px; }`
--- solution
<style>
  img {
    width: 100%;
    max-width: 600px;
  }
</style>
<img src="boat.jpg" alt="Boat">
```

```exercise
--- lang
html
--- title
Smaller edges on phones
--- case
Big edges waste space on phones. Give `.page` `40px` padding normally, and change it to `10px` on screens up to `600px`.
--- steps
1. Give `.page` `40px` padding normally.
2. On screens up to `600px`, change it to `10px`.
--- starter
<style>

</style>
<div class="page">
  <h1>My Site</h1>
  <p>Lots of room on big screens, but not wasted space on phones.</p>
</div>
--- tests
test("Normally the page has 40px padding", () => expect((cssRule(".page") || {}).padding).toBe("40px"));
test("On small screens it has 10px padding", () => expect((mediaRule("max-width: 600px", ".page") || {}).padding).toBe("10px"));
--- hint
A normal `.page` rule, then a media query with another `.page` rule.
--- solution
<style>
  .page { padding: 40px; }

  @media (max-width: 600px) {
    .page { padding: 10px; }
  }
</style>
<div class="page">
  <h1>My Site</h1>
  <p>Lots of room on big screens, but not wasted space on phones.</p>
</div>
```

```exercise
--- lang
html
--- title
Challenge: a responsive page
--- case
Make a responsive page. Add the full viewport meta tag to the `<head>`. Phone first, `.layout` is a grid with **one** column and a `10px` gap; at `min-width: 700px` it becomes `200px 1fr`; and at `max-width: 699px` the `nav` stacks with `flex-direction: column`.
--- steps
1. Add the full viewport meta tag to the `<head>`.
2. Phone first: `.layout` is a grid with **one** column and a `10px` gap.
3. At `min-width: 700px`: `.layout` becomes `200px 1fr`.
4. At `max-width: 699px`: `nav` stacks with `flex-direction: column`.
--- starter
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Robot Club</title>
    <style>
      nav { display: flex; gap: 10px; }

    </style>
  </head>
  <body>
    <nav><a href="#">Home</a><a href="#">Robots</a><a href="#">Join</a></nav>
    <div class="layout">
      <aside>Menu</aside>
      <main>Welcome to the Robot Club!</main>
    </div>
  </body>
</html>
--- tests
test("The page has the viewport meta tag", () => { const m = page().head.querySelector('meta[name="viewport"]'); check(m && m.getAttribute("content").replace(/\s/g, "").includes("width=device-width"), "Add <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">"); });
test("Phones get one column with a 10px gap", () => { const r = cssRule(".layout"); check(r && r.display === "grid" && r.gridTemplateColumns === "1fr" && r.gap === "10px", ".layout { display: grid; grid-template-columns: 1fr; gap: 10px; }"); });
test("At 700px and up, it's 200px 1fr", () => expect((mediaRule("min-width: 700px", ".layout") || {}).gridTemplateColumns).toBe("200px 1fr"));
test("Below 700px, the nav stacks", () => expect((mediaRule("max-width: 699px", "nav") || {}).flexDirection).toBe("column"));
--- hint
Write the normal `.layout` rule first, then the two media queries.
--- solution
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Robot Club</title>
    <style>
      nav { display: flex; gap: 10px; }
      .layout {
        display: grid;
        grid-template-columns: 1fr;
        gap: 10px;
      }
      @media (min-width: 700px) {
        .layout { grid-template-columns: 200px 1fr; }
      }
      @media (max-width: 699px) {
        nav { flex-direction: column; }
      }
    </style>
  </head>
  <body>
    <nav><a href="#">Home</a><a href="#">Robots</a><a href="#">Join</a></nav>
    <div class="layout">
      <aside>Menu</aside>
      <main>Welcome to the Robot Club!</main>
    </div>
  </body>
</html>
```
