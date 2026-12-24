---
number: 14
title: Responsive Design
tagline: Look great on phones AND computers!
status: full
minutes: 15
---

People visit websites on phones, tablets and computers. A **responsive** website changes its shape to fit every screen!

## The phone tag

Put this in the `<head>` of every page. It tells phones to use their real size:

```
<meta name="viewport" content="width=device-width, initial-scale=1">
```

```quiz
--- kind
choice
--- question
Which tag helps your page fit phones?
--- right
The viewport `<meta>` tag
--- wrong
`<phone>`
`<small>`
```

```quiz
--- kind
choice
--- question
Where does that tag go?
--- right
In the `<head>`
--- wrong
In the `<footer>`
In the CSS
```

## Media queries: CSS with an "if"

`@media` means: **if** the screen is this small, use these rules.

```html run
<style>
  .gallery { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 10px; }
  .gallery div { background: lightblue; padding: 20px; }

  @media (max-width: 600px) {
    .gallery { grid-template-columns: 1fr; }
  }
</style>
<div class="gallery"><div>1</div><div>2</div><div>3</div></div>
```

On a big screen: 3 columns. On a phone: 1 column!

| Code | Means |
| --- | --- |
| `max-width: 600px` | screens 600px **or smaller** |
| `min-width: 600px` | screens 600px **or bigger** |

```try
--- lang
html
--- title
Small title on phones
--- steps
1. On the empty line, type `@media (max-width: 600px) {`
2. Then `h1 { font-size: 24px; }`
3. Then `}` to close it.
--- starter
<style>
  h1 { font-size: 48px; }

</style>
<h1>My Blog</h1>
--- tests
test("On phones the h1 is 24px", () => expect((mediaRule("max-width: 600px", "h1") || {}).fontSize).toBe("24px"));
--- hint
Watch your braces: the media query has its own `{ }`.
--- solution
<style>
  h1 { font-size: 48px; }
  @media (max-width: 600px) {
    h1 { font-size: 24px; }
  }
</style>
<h1>My Blog</h1>
```

```quiz
--- kind
choice
--- question
What is a media query?
--- right
CSS that only works on some screen sizes
--- wrong
A question to the user
A video
```

## Phones first

Start with the phone version. Then add more for bigger screens with `min-width`.

```try
--- lang
html
--- title
Two columns on big screens
--- steps
1. Type `@media (min-width: 700px) {`
2. Then `.grid { grid-template-columns: 1fr 1fr; }`
3. Then `}`
--- starter
<style>
  .grid { display: grid; grid-template-columns: 1fr; gap: 8px; }
  .grid div { background: lightgreen; padding: 15px; }

</style>
<div class="grid"><div>1</div><div>2</div></div>
--- tests
test("On big screens there are 2 columns", () => expect((mediaRule("min-width: 700px", ".grid") || {}).gridTemplateColumns).toBe("1fr 1fr"));
--- hint
Type it on the empty line.
--- solution
<style>
  .grid { display: grid; grid-template-columns: 1fr; gap: 8px; }
  .grid div { background: lightgreen; padding: 15px; }
  @media (min-width: 700px) {
    .grid { grid-template-columns: 1fr 1fr; }
  }
</style>
<div class="grid"><div>1</div><div>2</div></div>
```

```quiz
--- kind
choice
--- question
"Phones first" means you write CSS for…
--- right
Phones first, then add rules for big screens
--- wrong
Only phones, never computers
Computers only
```

## What you learned

- Responsive = fits every screen.
- Add the viewport tag to every page.
- `@media (max-width: 600px) { }` = rules just for small screens.

```exercise
--- lang
html
--- title
One column on phones
--- case
Phones need one column. Add `@media (max-width: 600px) { .gallery { grid-template-columns: 1fr; } }`
--- steps
1. Add `@media (max-width: 600px) { .gallery { grid-template-columns: 1fr; } }`
--- starter
<style>
  .gallery { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
  .gallery div { background: lightblue; padding: 20px; }

</style>
<div class="gallery"><div>1</div><div>2</div></div>
--- tests
test("On phones the gallery is one column", () => expect((mediaRule("max-width: 600px", ".gallery") || {}).gridTemplateColumns).toBe("1fr"));
--- hint
It's like the card's example.
--- solution
<style>
  .gallery { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
  .gallery div { background: lightblue; padding: 20px; }
  @media (max-width: 600px) {
    .gallery { grid-template-columns: 1fr; }
  }
</style>
<div class="gallery"><div>1</div><div>2</div></div>
```

```exercise
--- lang
html
--- title
Hide on phones
--- case
Phones have no room for extras: on screens up to `500px`, hide `.extra` with `display: none;`.
--- steps
1. On screens up to `500px`, hide `.extra` with `display: none;`.
--- starter
<style>
  .extra { background: lavender; }

</style>
<p class="extra">Only on big screens</p>
--- tests
test("On phones .extra is hidden", () => expect((mediaRule("max-width: 500px", ".extra") || {}).display).toBe("none"));
--- hint
`@media (max-width: 500px) { .extra { display: none; } }`
--- solution
<style>
  .extra { background: lavender; }
  @media (max-width: 500px) {
    .extra { display: none; }
  }
</style>
<p class="extra">Only on big screens</p>
```

```exercise
--- lang
html
--- title
Stack on phones
--- case
Stack the row on phones: on screens up to `600px`, `.row` gets `flex-direction: column;`.
--- steps
1. On screens up to `600px`, make `.row` `flex-direction: column;`.
--- starter
<style>
  .row { display: flex; gap: 10px; }
  .row div { background: wheat; padding: 10px; }

</style>
<div class="row"><div>A</div><div>B</div></div>
--- tests
test("On phones the row stacks", () => expect((mediaRule("max-width: 600px", ".row") || {}).flexDirection).toBe("column"));
--- hint
`@media (max-width: 600px) { .row { flex-direction: column; } }`
--- solution
<style>
  .row { display: flex; gap: 10px; }
  .row div { background: wheat; padding: 10px; }
  @media (max-width: 600px) {
    .row { flex-direction: column; }
  }
</style>
<div class="row"><div>A</div><div>B</div></div>
```

```exercise
--- lang
html
--- title
Fix the brace
--- case
A `}` is missing, so the paragraph isn't green. Add it after the `h1` rule.
--- steps
1. Add the missing `}` after the `h1` rule, so the paragraph turns green.
--- starter
<style>
  @media (max-width: 600px) {
    h1 { font-size: 24px; }

  p { color: green; }
</style>
<h1>Title</h1>
<p>Green!</p>
--- tests
test("The paragraph is green", () => expect(getComputedStyle(find("p")).color).toBe("rgb(0, 128, 0)"));
--- hint
The media query needs its own closing `}`.
--- solution
<style>
  @media (max-width: 600px) {
    h1 { font-size: 24px; }
  }
  p { color: green; }
</style>
<h1>Title</h1>
<p>Green!</p>
```

```exercise
--- lang
html
--- title
Phone tag
--- case
Tell phones to show the page at the right size: add `<meta name="viewport" content="width=device-width, initial-scale=1">` inside the `<head>`.
--- steps
1. Add `<meta name="viewport" content="width=device-width, initial-scale=1">` inside the `<head>`.
--- starter
<!DOCTYPE html>
<html lang="en">
  <head>
    <title>My site</title>

  </head>
  <body>
    <h1>Hello!</h1>
  </body>
</html>
--- tests
test("The viewport tag is in the head", () => { const m = page().head.querySelector('meta[name="viewport"]'); check(m && m.getAttribute("content").replace(/\s/g, "").includes("width=device-width"), "Copy the whole tag from the steps."); });
--- hint
Type it on the empty line in the head.
--- solution
<!DOCTYPE html>
<html lang="en">
  <head>
    <title>My site</title>
    <meta name="viewport" content="width=device-width, initial-scale=1">
  </head>
  <body>
    <h1>Hello!</h1>
  </body>
</html>
```

```exercise
--- lang
html
--- title
Challenge: big screens
--- case
Big screens get more cards: on screens at least `900px` wide, `.cards` has `1fr 1fr 1fr` columns.
--- steps
1. On screens at least `900px` wide, make `.cards` `1fr 1fr 1fr`.
--- starter
<style>
  .cards { display: grid; grid-template-columns: 1fr; gap: 10px; }
  .cards div { background: plum; padding: 20px; }

</style>
<div class="cards"><div>1</div><div>2</div><div>3</div></div>
--- tests
test("On big screens there are 3 columns", () => expect((mediaRule("min-width: 900px", ".cards") || {}).gridTemplateColumns).toBe("1fr 1fr 1fr"));
--- hint
`@media (min-width: 900px) { .cards { grid-template-columns: 1fr 1fr 1fr; } }`
--- solution
<style>
  .cards { display: grid; grid-template-columns: 1fr; gap: 10px; }
  .cards div { background: plum; padding: 20px; }
  @media (min-width: 900px) {
    .cards { grid-template-columns: 1fr 1fr 1fr; }
  }
</style>
<div class="cards"><div>1</div><div>2</div><div>3</div></div>
```
