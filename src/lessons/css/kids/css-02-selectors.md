---
number: 2
title: Selectors
tagline: Point at what you want to style.
status: full
minutes: 15
---

The **selector** is how CSS points at things on the page.

## Tag: every one

`p` styles **every** paragraph.

```html run
<style>
  p { color: teal; }
</style>
<p>Bananas are berries.</p>
<p>Strawberries are not!</p>
```

```try
--- lang
html
--- title
Every item
--- steps
1. Type `li { color: orange; }`
--- starter
<style>

</style>
<ul>
  <li>Mango</li>
  <li>Guava</li>
</ul>
--- tests
test("Every list item is orange", () => expect(findAll("li").map((li) => getComputedStyle(li).color)).toEqual(["rgb(255, 165, 0)", "rgb(255, 165, 0)"]));
--- hint
Type it inside `<style>`.
--- solution
<style>
  li { color: orange; }
</style>
<ul>
  <li>Mango</li>
  <li>Guava</li>
</ul>
```

```quiz
--- kind
choice
--- question
What does `p { color: red; }` make red?
--- right
Every paragraph
--- wrong
Only the first paragraph
Nothing
```

## Class: a dot

`.card` styles everything with `class="card"`.

```html run
<style>
  .card { background: lightyellow; }
</style>
<p class="card">I'm a card.</p>
<p>I'm normal.</p>
```

```try
--- lang
html
--- title
Gold specials
--- steps
1. Type `.special { background: gold; }`
--- starter
<style>

</style>
<p class="special">Pizza Friday!</p>
<p>Normal Monday</p>
--- tests
test("The special paragraph is gold", () => expect(getComputedStyle(find(".special")).backgroundColor).toBe("rgb(255, 215, 0)"));
--- hint
Don't forget the dot!
--- solution
<style>
  .special { background: gold; }
</style>
<p class="special">Pizza Friday!</p>
<p>Normal Monday</p>
```

```quiz
--- kind
choice
--- question
Which styles `class="star"`?
--- right
`.star`
--- wrong
`#star`
`star`
```

## Id: a hash

`#hero` styles the **one** thing with `id="hero"`.

| Selector | Symbol | Styles |
| --- | --- | --- |
| `p` | none | every `<p>` |
| `.card` | dot | everything with that class |
| `#hero` | hash | the one with that id |

```quiz
--- kind
choice
--- question
Which styles `id="top"`?
--- right
`#top`
--- wrong
`.top`
`top`
```

```quiz
--- kind
choice
--- question
How many things can have the same id?
--- right
Only one
--- wrong
Lots
Two
```

## Groups and insides

| Write | Means |
| --- | --- |
| `h1, h2` | every `h1` **and** every `h2` |
| `nav a` | links **inside** the `nav` |

```try
--- lang
html
--- title
Menu links
--- steps
1. Type `nav a { color: red; }`
--- starter
<style>

</style>
<nav>
  <a href="#">Home</a>
  <a href="#">Games</a>
</nav>
--- tests
test("The nav links are red", () => expect(findAll("nav a").map((a) => getComputedStyle(a).color)).toEqual(["rgb(255, 0, 0)", "rgb(255, 0, 0)"]));
--- hint
There's a space between `nav` and `a`.
--- solution
<style>
  nav a { color: red; }
</style>
<nav>
  <a href="#">Home</a>
  <a href="#">Games</a>
</nav>
```

```quiz
--- kind
choice
--- question
What does `nav a` style?
--- right
Links inside the nav
--- wrong
All navs and all links
Nothing
```

## What you learned

- `p` = every paragraph.
- `.card` = a class (dot).
- `#hero` = an id (hash).

```exercise
--- lang
html
--- title
Brown words
--- case
A café page: make every `p` brown.
--- steps
1. Make every `p` brown.
--- starter
<style>

</style>
<p>Coffee</p>
<p>Chocolate</p>
--- tests
test("Both paragraphs are brown", () => expect(findAll("p").map((p) => getComputedStyle(p).color)).toEqual(["rgb(165, 42, 42)", "rgb(165, 42, 42)"]));
--- hint
`p { color: brown; }`
--- solution
<style>
  p { color: brown; }
</style>
<p>Coffee</p>
<p>Chocolate</p>
```

```exercise
--- lang
html
--- title
Green prices
--- case
Prices should stand out: make the class `price` green.
--- steps
1. Make the class `price` green.
--- starter
<style>

</style>
<p>Apple <span class="price">R5</span></p>
--- tests
test("The price is green", () => expect(getComputedStyle(find(".price")).color).toBe("rgb(0, 128, 0)"));
--- hint
`.price { color: green; }`
--- solution
<style>
  .price { color: green; }
</style>
<p>Apple <span class="price">R5</span></p>
```

```exercise
--- lang
html
--- title
Red logo
--- case
The logo has an id. Make the id `logo` red.
--- steps
1. Make the id `logo` red.
--- starter
<style>

</style>
<h1 id="logo">Robo Shop</h1>
--- tests
test("The logo is red", () => expect(getComputedStyle(find("#logo")).color).toBe("rgb(255, 0, 0)"));
--- hint
`#logo { color: red; }`
--- solution
<style>
  #logo { color: red; }
</style>
<h1 id="logo">Robo Shop</h1>
```

```exercise
--- lang
html
--- title
Fix the dot
--- case
Nothing turns blue! A class needs a dot. Add a dot before `note`.
--- steps
1. Add a dot before `note` so it turns blue.
--- starter
<style>
  note { color: blue; }
</style>
<p class="note">Homework!</p>
--- tests
test("The note is blue", () => expect(getComputedStyle(find(".note")).color).toBe("rgb(0, 0, 255)"));
--- hint
`.note { color: blue; }`
--- solution
<style>
  .note { color: blue; }
</style>
<p class="note">Homework!</p>
```

```exercise
--- lang
html
--- title
Both headings
--- case
Make both headings purple with one rule: `h1, h2 { color: purple; }`
--- steps
1. Type `h1, h2 { color: purple; }`
--- starter
<style>

</style>
<h1>Title</h1>
<h2>Subtitle</h2>
--- tests
test("Both headings are purple", () => expect(findAll("h1, h2").map((h) => getComputedStyle(h).color)).toEqual(["rgb(128, 0, 128)", "rgb(128, 0, 128)"]));
--- hint
A comma joins them.
--- solution
<style>
  h1, h2 { color: purple; }
</style>
<h1>Title</h1>
<h2>Subtitle</h2>
```

```exercise
--- lang
html
--- title
Challenge: team page
--- case
Style the team page: the class `captain` gets a `gold` background, and the id `coach` is `crimson`.
--- steps
1. The class `captain`: background `gold`.
2. The id `coach`: colour `crimson`.
--- starter
<style>

</style>
<p class="captain">Lebo (captain)</p>
<p id="coach">Coach Mo</p>
--- tests
test("The captain is gold", () => expect(getComputedStyle(find(".captain")).backgroundColor).toBe("rgb(255, 215, 0)"));
test("The coach is crimson", () => expect(getComputedStyle(find("#coach")).color).toBe("rgb(220, 20, 60)"));
--- hint
`.captain { ... }` and `#coach { ... }`
--- solution
<style>
  .captain { background: gold; }
  #coach { color: crimson; }
</style>
<p class="captain">Lebo (captain)</p>
<p id="coach">Coach Mo</p>
```
