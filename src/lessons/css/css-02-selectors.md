---
number: 2
title: Selectors
tagline: How CSS chooses which parts of a page to style.
status: full
minutes: 45
---

The card shows the robot pointing at different things on a page: every paragraph, a group of cards, one special hero. The first part of every CSS rule, the **selector**, is how you point. Choose the right selector and you can style exactly what you want, whether that's one button or every heading on the site.

## Tag selectors

A **tag selector** is just the tag's name, with no `<` `>`. It styles **every** element of that kind on the page:

```html run
<style>
  p { color: teal; }
</style>
<h2>Fruit facts</h2>
<p>Bananas are berries.</p>
<p>Strawberries are not!</p>
```

Both paragraphs turn teal. The heading doesn't, because it isn't a `<p>`.

```try
--- lang
html
--- title
Every list item
--- steps
1. Use a tag selector to make every `li` `darkorange`.
--- starter
<style>

</style>
<ul>
  <li>Mango</li>
  <li>Papaya</li>
  <li>Guava</li>
</ul>
--- tests
test("Every list item is dark orange", () => expect(findAll("li").map((li) => getComputedStyle(li).color)).toEqual(["rgb(255, 140, 0)", "rgb(255, 140, 0)", "rgb(255, 140, 0)"]));
--- hint
`li { color: darkorange; }`
--- solution
<style>
  li { color: darkorange; }
</style>
<ul>
  <li>Mango</li>
  <li>Papaya</li>
  <li>Guava</li>
</ul>
```

```quiz
--- kind
choice
--- question
What does `h2 { color: teal; }` style?
--- right
Every `<h2>` on the page
--- wrong
Only the first `<h2>`
Elements with class `h2`
```

## Class selectors

What if you only want to style **some** paragraphs? Give them a **class** in the HTML (HTML Topic 9), and select the class with a **dot** in front:

```html run
<style>
  .card { background: lightyellow; }
  .warning { color: crimson; }
</style>
<p class="card">I'm a card.</p>
<p>I'm a normal paragraph.</p>
<div class="card">I'm a card too, even though I'm a div!</div>
<p class="warning">Watch out!</p>
```

A class can be used on **many** elements, of any type. Classes are the selector you'll use most.

An element can have **several classes**, separated by spaces. It gets the styles of all of them:

```html run
<style>
  .card { background: lightyellow; }
  .big { font-size: 24px; }
</style>
<p class="card big">I'm a card AND I'm big.</p>
```

```try
--- lang
html
--- title
Highlight the specials
--- steps
1. Make a rule for the class `special` that sets `background: gold;`.
2. Only the paragraphs with `class="special"` should change.
--- starter
<style>

</style>
<p class="special">Pizza Friday!</p>
<p>Normal Monday</p>
<p class="special">Movie night!</p>
--- tests
test("The special paragraphs are gold", () => expect(findAll(".special").map((p) => getComputedStyle(p).backgroundColor)).toEqual(["rgb(255, 215, 0)", "rgb(255, 215, 0)"]));
test("The normal paragraph is not gold", () => check(getComputedStyle(findAll("p")[1]).backgroundColor !== "rgb(255, 215, 0)", "Only style the class, not every p."));
--- hint
Don't forget the dot: `.special { background: gold; }`
--- solution
<style>
  .special { background: gold; }
</style>
<p class="special">Pizza Friday!</p>
<p>Normal Monday</p>
<p class="special">Movie night!</p>
```

```quiz
--- kind
choice
--- question
Which selector styles `<p class="note">`?
--- right
`.note`
--- wrong
`#note`
`note`
```

## Id selectors

An **id** names **one** unique element on the page. Select it with a **hash** `#`:

```html run
<style>
  #hero {
    font-size: 36px;
    color: white;
    background: purple;
  }
</style>
<h1 id="hero">Welcome, Champion!</h1>
<h1>Just a normal heading</h1>
```

| Selector | Symbol | Styles | Use it for |
| --- | --- | --- | --- |
| Tag | none: `p` | every `<p>` | basic looks for the whole page |
| Class | dot: `.card` | every element with that class | most styling |
| Id | hash: `#hero` | the one element with that id | one special thing |

Each id should only be used **once** per page. If you think "I might want two of these", use a class.

```try
--- lang
html
--- title
The main title
--- steps
1. Style the element with the id `main-title`: colour `navy`, `40px`.
--- starter
<style>

</style>
<h1 id="main-title">Space Explorers</h1>
<h2>Mission log</h2>
--- tests
test("The main title is navy and 40px", () => { const s = getComputedStyle(find("#main-title")); expect([s.color, s.fontSize]).toEqual(["rgb(0, 0, 128)", "40px"]); });
test("You used an id selector", () => check(/#main-title\s*\{/.test(source()), "Write #main-title { ... }"));
--- hint
`#main-title { color: navy; font-size: 40px; }`
--- solution
<style>
  #main-title {
    color: navy;
    font-size: 40px;
  }
</style>
<h1 id="main-title">Space Explorers</h1>
<h2>Mission log</h2>
```

```quiz
--- kind
choice
--- question
Which selector styles `<div id="hero">`?
--- right
`#hero`
--- wrong
`.hero`
`hero`
```

## Grouping with commas

When several selectors need the **same** styles, list them with **commas**, instead of writing the rule again and again:

```html run
<style>
  h1, h2, h3 {
    font-family: Georgia, serif;
    color: darkslateblue;
  }
</style>
<h1>Big heading</h1>
<h2>Smaller heading</h2>
<h3>Even smaller</h3>
```

```quiz
--- kind
choice
--- question
What does `h1, h2 { color: navy; }` do?
--- right
Makes both `<h1>` and `<h2>` navy
--- wrong
Only styles an `<h2>` inside an `<h1>`
Nothing: commas are not allowed
```

```quiz
--- kind
choice
--- question
How do you give `.card` and `.box` the same padding in one rule?
--- right
`.card, .box { padding: 10px; }`
--- wrong
`.card .box { padding: 10px; }`
`.card + .box { padding: 10px; }`
```

## Inside other elements: the space

A **space** between two selectors means "inside". `nav a` means "every `<a>` that is inside a `<nav>`":

```html run
<style>
  nav a { color: white; background: teal; }
</style>
<nav>
  <a href="#">Home</a>
  <a href="#">Games</a>
</nav>
<p>This <a href="#">link</a> is not in the nav, so it stays normal.</p>
```

This is called a **descendant selector**. It's very useful: style the links in the menu differently from the links in your text.

| Selector | Means |
| --- | --- |
| `h1, h2` | every `h1` **and** every `h2` |
| `nav a` | every `a` **inside** a `nav` |
| `.card p` | every `p` inside an element with class `card` |

```try
--- lang
html
--- title
Footer links only
--- steps
1. Make only the links **inside** the `footer` `gray`.
2. The link in the paragraph above must not change.
--- starter
<style>

</style>
<p>Read my <a href="#">blog</a>.</p>
<footer>
  <a href="#">About</a>
  <a href="#">Contact</a>
</footer>
--- tests
test("The footer links are gray", () => expect(findAll("footer a").map((a) => getComputedStyle(a).color)).toEqual(["rgb(128, 128, 128)", "rgb(128, 128, 128)"]));
test("The link in the paragraph is not gray", () => check(getComputedStyle(find("p a")).color !== "rgb(128, 128, 128)", "Use footer a, so only links in the footer change."));
--- hint
`footer a { color: gray; }`
--- solution
<style>
  footer a { color: gray; }
</style>
<p>Read my <a href="#">blog</a>.</p>
<footer>
  <a href="#">About</a>
  <a href="#">Contact</a>
</footer>
```

```quiz
--- kind
choice
--- question
What does `nav a { color: white; }` style?
--- right
Links inside a `<nav>`
--- wrong
Every `<nav>` and every link
Only the first link on the page
```

## The universal selector

A star `*` selects **every element** on the page. It's sometimes used to reset things, but use it carefully:

```html run
<style>
  * { font-family: "Comic Sans MS", cursive; }
</style>
<h1>Everything</h1>
<p>gets this font.</p>
```

```quiz
--- kind
choice
--- question
What does `*` select?
--- right
Every element
--- wrong
Nothing
Only the `<body>`
```

```quiz
--- kind
choice
--- question
Why do people write `* { box-sizing: border-box; }`?
--- right
To give every element the same handy box sizing
--- wrong
To delete all styles
To make everything bold
```

## Common mistakes

**1. Forgetting the dot or hash.** `card { }` looks for a `<card>` tag. Use `.card` for a class, `#hero` for an id.

**2. A dot in the HTML.** It's `class="card"` in HTML, with no dot. The dot only goes in the CSS.

**3. Spaces in class names.** `class="big card"` is **two** classes: `big` and `card`. Use dashes for one long name: `main-title`.

**4. Mixing up comma and space.** `nav, a` means "every nav AND every link". `nav a` means "links inside the nav".

**5. Using the same id twice.** Ids are unique. Use a class instead.

```quiz
--- kind
choice
--- question
Why doesn't `.Card` style `<div class="card">`?
--- right
Class names care about capital letters
--- wrong
Classes need `#`
Divs can't have classes
```

## Recap

- Tag `p` styles every `<p>`. Class `.card` styles everything with that class. Id `#hero` styles one element.
- Commas group selectors: `h1, h2`.
- A space means inside: `nav a`.
- `*` selects everything.

```exercise
--- lang
html
--- title
All paragraphs
--- case
A café page wants every paragraph to look like coffee. Make every paragraph `brown`.
--- steps
1. Make every paragraph `brown`.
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
Style a class
--- case
A shop wants its prices to stand out. Make everything with the class `price` `green` and `20px`.
--- steps
1. Make the class `price` `green` and `20px`.
--- starter
<style>

</style>
<p>Apple <span class="price">R5</span></p>
<p>Bread <span class="price">R18</span></p>
--- tests
test("Prices are green and 20px", () => expect(findAll(".price").map((s) => getComputedStyle(s).color + " " + getComputedStyle(s).fontSize)).toEqual(["rgb(0, 128, 0) 20px", "rgb(0, 128, 0) 20px"]));
--- hint
`.price { color: green; font-size: 20px; }`
--- solution
<style>
  .price {
    color: green;
    font-size: 20px;
  }
</style>
<p>Apple <span class="price">R5</span></p>
<p>Bread <span class="price">R18</span></p>
```

```exercise
--- lang
html
--- title
Fix the dot
--- case
Nothing turns blue, because the selector is missing the symbol that means "class". Fix it so the elements with the class `note` turn blue.
--- prompt
Nothing turns blue. The selector is missing something.
--- steps
1. Fix the selector so the elements with the class `note` turn blue.
--- starter
<style>
  note { color: blue; }
</style>
<p class="note">Remember your homework!</p>
--- tests
test("The note is blue", () => expect(getComputedStyle(find(".note")).color).toBe("rgb(0, 0, 255)"));
--- hint
Class selectors start with a dot.
--- solution
<style>
  .note { color: blue; }
</style>
<p class="note">Remember your homework!</p>
```

```exercise
--- lang
html
--- title
Fix the hash
--- case
The logo's selector uses the wrong symbol: it has an id, not a class. Fix it so the element with `id="logo"` is `red`.
--- prompt
The id selector is written wrongly.
--- steps
1. Fix it so the element with `id="logo"` is `red`.
--- starter
<style>
  .logo { color: red; }
</style>
<h1 id="logo">Robo Shop</h1>
--- tests
test("The logo is red", () => expect(getComputedStyle(find("#logo")).color).toBe("rgb(255, 0, 0)"));
--- hint
Ids use `#`, not `.`.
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
Add the class in HTML
--- case
The CSS for stars is ready, but no element uses it. This time change the **HTML**: add `class="star"` to the second paragraph so it turns gold.
--- prompt
The CSS is ready. This time, change the **HTML**.
--- steps
1. Add `class="star"` to the second paragraph so it becomes gold.
--- starter
<style>
  .star { color: goldenrod; }
</style>
<p>Player one</p>
<p>Player two</p>
--- tests
test("The second paragraph is gold", () => expect(getComputedStyle(findAll("p")[1]).color).toBe("rgb(218, 165, 32)"));
test("The first paragraph is not gold", () => check(getComputedStyle(findAll("p")[0]).color !== "rgb(218, 165, 32)", "Only the second paragraph should get the class."));
--- hint
`<p class="star">Player two</p>`
--- solution
<style>
  .star { color: goldenrod; }
</style>
<p>Player one</p>
<p class="star">Player two</p>
```

```exercise
--- lang
html
--- title
Two classes at once
--- case
A button should be round **and** blue, using two small reusable classes. Make `.round` set `border-radius: 12px;` and `.blue` set `background: lightblue;`, then give the button **both** classes.
--- steps
1. Make `.round` set `border-radius: 12px;` and `.blue` set `background: lightblue;`.
2. Give the button **both** classes.
--- starter
<style>

</style>
<button>Click me</button>
--- tests
test("The button has rounded corners", () => expect(getComputedStyle(find("button")).borderTopLeftRadius).toBe("12px"));
test("The button is light blue", () => expect(getComputedStyle(find("button")).backgroundColor).toBe("rgb(173, 216, 230)"));
--- hint
`<button class="round blue">`
--- solution
<style>
  .round { border-radius: 12px; }
  .blue { background: lightblue; }
</style>
<button class="round blue">Click me</button>
```

```exercise
--- lang
html
--- title
Group the headings
--- case
All the headings on this page share one colour. In **one** rule, make `h1`, `h2` and `h3` all `darkslateblue`.
--- steps
1. In **one** rule, make `h1`, `h2` and `h3` all `darkslateblue`.
--- starter
<style>

</style>
<h1>Title</h1>
<h2>Subtitle</h2>
<h3>Small title</h3>
--- tests
test("All three headings are dark slate blue", () => expect(findAll("h1, h2, h3").map((h) => getComputedStyle(h).color)).toEqual(["rgb(72, 61, 139)", "rgb(72, 61, 139)", "rgb(72, 61, 139)"]));
test("You grouped them with commas", () => check(/h1\s*,\s*h2\s*,\s*h3/.test(source()), "Write h1, h2, h3 { ... }"));
--- hint
`h1, h2, h3 { color: darkslateblue; }`
--- solution
<style>
  h1, h2, h3 { color: darkslateblue; }
</style>
<h1>Title</h1>
<h2>Subtitle</h2>
<h3>Small title</h3>
```

```exercise
--- lang
html
--- title
Menu links
--- case
Only the menu links should look like buttons, not the link in the paragraph. Make just the links inside `nav` `white` with a `teal` background.
--- steps
1. Make only the links inside `nav` `white` with a `teal` background.
--- starter
<style>

</style>
<nav>
  <a href="#">Home</a>
  <a href="#">Shop</a>
</nav>
<p>See our <a href="#">offers</a>.</p>
--- tests
test("The nav links are white on teal", () => expect(findAll("nav a").map((a) => getComputedStyle(a).color + " " + getComputedStyle(a).backgroundColor)).toEqual(["rgb(255, 255, 255) rgb(0, 128, 128)", "rgb(255, 255, 255) rgb(0, 128, 128)"]));
test("The link in the paragraph is unchanged", () => check(getComputedStyle(find("p a")).backgroundColor !== "rgb(0, 128, 128)", "Use nav a, with a space."));
--- hint
`nav a { color: white; background: teal; }`
--- solution
<style>
  nav a {
    color: white;
    background: teal;
  }
</style>
<nav>
  <a href="#">Home</a>
  <a href="#">Shop</a>
</nav>
<p>See our <a href="#">offers</a>.</p>
```

```exercise
--- lang
html
--- title
Paragraphs in cards
--- case
Only the text inside cards should be grey. Make the paragraphs **inside** `.card` `gray`, and leave the one outside alone.
--- steps
1. Make only the paragraphs **inside** `.card` `gray`.
--- starter
<style>

</style>
<div class="card">
  <h3>Robot</h3>
  <p>Beep boop.</p>
</div>
<p>Outside the card.</p>
--- tests
test("The paragraph in the card is gray", () => expect(getComputedStyle(find(".card p")).color).toBe("rgb(128, 128, 128)"));
test("The paragraph outside is not gray", () => check(getComputedStyle(findAll("body > p")[0]).color !== "rgb(128, 128, 128)", "Use .card p, so only paragraphs inside the card change."));
--- hint
`.card p { color: gray; }`
--- solution
<style>
  .card p { color: gray; }
</style>
<div class="card">
  <h3>Robot</h3>
  <p>Beep boop.</p>
</div>
<p>Outside the card.</p>
```

```exercise
--- lang
html
--- title
Challenge: style the team page
--- case
Style the team page: every `h2` is `navy`, the class `captain` gets a `gold` background, the id `coach` is `crimson`, and links inside `footer` are `gray`.
--- steps
1. Every `h2`: `navy`.
2. The class `captain`: background `gold`.
3. The id `coach`: colour `crimson`.
4. Links inside `footer`: `gray`.
--- starter
<style>

</style>
<h2>Our team</h2>
<p class="captain">Lebo (captain)</p>
<p>Sam</p>
<p id="coach">Coach Mo</p>
<footer><a href="#">Team rules</a></footer>
--- tests
test("The heading is navy", () => expect(getComputedStyle(find("h2")).color).toBe("rgb(0, 0, 128)"));
test("The captain has a gold background", () => expect(getComputedStyle(find(".captain")).backgroundColor).toBe("rgb(255, 215, 0)"));
test("The coach is crimson", () => expect(getComputedStyle(find("#coach")).color).toBe("rgb(220, 20, 60)"));
test("The footer link is gray", () => expect(getComputedStyle(find("footer a")).color).toBe("rgb(128, 128, 128)"));
--- hint
Four rules: `h2`, `.captain`, `#coach` and `footer a`.
--- solution
<style>
  h2 { color: navy; }
  .captain { background: gold; }
  #coach { color: crimson; }
  footer a { color: gray; }
</style>
<h2>Our team</h2>
<p class="captain">Lebo (captain)</p>
<p>Sam</p>
<p id="coach">Coach Mo</p>
<footer><a href="#">Team rules</a></footer>
```
