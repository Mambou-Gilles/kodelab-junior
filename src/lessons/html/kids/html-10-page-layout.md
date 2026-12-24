---
number: 10
title: Page Layout Tags
tagline: The parts of every website.
status: full
minutes: 15
---

Most websites have the same parts, like rooms in a house. HTML has a tag for each part! (The card's code has a typo: `<headev>` should be `<header>`.)

## The parts of a page

| Tag | Part of the page |
| --- | --- |
| `<header>` | The top, with the site name |
| `<nav>` | The menu of links |
| `<main>` | The main stuff |
| `<section>` | One part of the main stuff |
| `<footer>` | The bottom |

```html run
<header>
  <h1>My Site</h1>
  <nav><a href="#about">About</a></nav>
</header>
<main>
  <section id="about">
    <p>Welcome!</p>
  </section>
</main>
<footer>
  <small>2026</small>
</footer>
```

```quiz
--- kind
choice
--- question
Which part is at the top of a page?
--- right
`<header>`
--- wrong
`<footer>`
`<main>`
```

```quiz
--- kind
choice
--- question
Which part is at the bottom?
--- right
`<footer>`
--- wrong
`<header>`
`<nav>`
```

## The top: header and nav

```try
--- lang
html
--- title
Make a header
--- steps
1. Make a `<header>` with an `<h1>` that says `Robot Club`.
--- starter

--- tests
test('The header holds an h1 "Robot Club"', () => expect(textOf("header h1")).toBe("Robot Club"));
--- hint
`<header><h1>Robot Club</h1></header>`
--- solution
<header>
  <h1>Robot Club</h1>
</header>
```

```quiz
--- kind
choice
--- question
Which tag holds the menu links?
--- right
`<nav>`
--- wrong
`<menu>`
`<links>`
```

## The middle and bottom

```try
--- lang
html
--- title
Main and footer
--- steps
1. Make a `<main>` with a paragraph: `Welcome!`
2. Under it, a `<footer>` with a paragraph: `Made by me`
--- starter

--- tests
test('Main says "Welcome!"', () => expect(textOf("main p")).toBe("Welcome!"));
test('Footer says "Made by me"', () => expect(textOf("footer p")).toBe("Made by me"));
--- hint
`<main><p>Welcome!</p></main>` then `<footer><p>Made by me</p></footer>`
--- solution
<main>
  <p>Welcome!</p>
</main>
<footer>
  <p>Made by me</p>
</footer>
```

**Careful:** `<head>` and `<header>` are different! `<head>` is the hidden page info. `<header>` is the top part you can see.

```quiz
--- kind
choice
--- question
Which tag holds the main stuff of the page?
--- right
`<main>`
--- wrong
`<middle>`
`<body2>`
```

## What you learned

- `<header>` = top, `<nav>` = menu, `<main>` = main stuff.
- `<section>` = one part, `<footer>` = bottom.

```exercise
--- lang
html
--- title
Header
--- case
Make the top of a game website: a `<header>` with an `<h1>` that says `Game Zone`.
--- steps
1. Make a `<header>` with an `<h1>`: `Game Zone`.
--- starter

--- tests
test('The header holds an h1 "Game Zone"', () => expect(textOf("header h1")).toBe("Game Zone"));
--- hint
`<header><h1>Game Zone</h1></header>`
--- solution
<header>
  <h1>Game Zone</h1>
</header>
```

```exercise
--- lang
html
--- title
Menu
--- case
Make a menu: a `<nav>` with two links, `Home` to `index.html` and `Shop` to `shop.html`.
--- steps
1. Make a `<nav>` with two links: `Home` to `index.html` and `Shop` to `shop.html`.
--- starter

--- tests
test("The nav has the two links", () => expect(findAll("nav a").map((a) => a.textContent.trim() + " > " + a.getAttribute("href"))).toEqual(["Home > index.html", "Shop > shop.html"]));
--- hint
`<nav>` with two `<a>` tags inside.
--- solution
<nav>
  <a href="index.html">Home</a>
  <a href="shop.html">Shop</a>
</nav>
```

```exercise
--- lang
html
--- title
Section
--- case
Make a part of the page about pets: a `<section>` with an `<h2>` `My Pets`.
--- steps
1. Make a `<section>` with an `<h2>`: `My Pets`.
--- starter

--- tests
test('The section holds an h2 "My Pets"', () => expect(textOf("section h2")).toBe("My Pets"));
--- hint
`<section><h2>My Pets</h2></section>`
--- solution
<section>
  <h2>My Pets</h2>
</section>
```

```exercise
--- lang
html
--- title
Footer
--- case
Make the bottom of the page: a `<footer>` with a paragraph `Thanks for visiting!`
--- steps
1. Make a `<footer>` with a paragraph: `Thanks for visiting!`
--- starter

--- tests
test('The footer says "Thanks for visiting!"', () => expect(textOf("footer p")).toBe("Thanks for visiting!"));
--- hint
`<footer><p>Thanks for visiting!</p></footer>`
--- solution
<footer>
  <p>Thanks for visiting!</p>
</footer>
```

```exercise
--- lang
html
--- title
Fix the head
--- case
This should be the visible top of the page, but it uses `<head>`. Change it to `<header>` (closing tag too).
--- steps
1. This should be the visible top of the page. Change `<head>` to `<header>` (and the closing tag too).
--- starter
<head>
  <h1>Space Base</h1>
</head>
--- tests
test('The h1 is inside a header', () => expect(textOf("header h1")).toBe("Space Base"));
test("You used <header>", () => check(/<header>/.test(source()) && !/<head>/.test(source()), "Change <head> to <header>."));
--- hint
`<header>` ... `</header>`
--- solution
<header>
  <h1>Space Base</h1>
</header>
```

```exercise
--- lang
html
--- title
Challenge: whole page
--- case
Make a whole pet club page: a `<header>` with an `<h1>` `Pet Club`, a `<main>` with a paragraph `We love pets.`, and a `<footer>` with a paragraph `2026`.
--- steps
1. A `<header>` with an `<h1>`: `Pet Club`.
2. A `<main>` with a paragraph: `We love pets.`
3. A `<footer>` with a paragraph: `2026`.
--- starter

--- tests
test("Header, main and footer are in order", () => expect(Array.from(document.body.children).map((e) => e.tagName)).toEqual(["HEADER", "MAIN", "FOOTER"]));
test("The words are right", () => { expect(textOf("header h1")).toBe("Pet Club"); expect(textOf("main p")).toBe("We love pets."); expect(textOf("footer p")).toBe("2026"); });
--- hint
Three parts, top to bottom: header, main, footer.
--- solution
<header>
  <h1>Pet Club</h1>
</header>
<main>
  <p>We love pets.</p>
</main>
<footer>
  <p>2026</p>
</footer>
```
