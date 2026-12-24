---
number: 9
title: Div, Span, Class & ID
tagline: Group parts of the page and give them names.
status: full
minutes: 40
---

As pages grow, you need ways to **group** things together and to **name** them, so CSS can style them and JavaScript can find them. The card shows the tools: `<div>` groups blocks, `<span>` wraps a few words, and the `class` and `id` attributes work like name tags.

One thing to know about the card: its preview shows "Alex" highlighted in gold. HTML alone doesn't do that. `class="gold"` only gives the words a **name**. Making that name gold is the job of **CSS**, which you'll meet in Topic 15. In this lesson, the examples include a tiny `<style>` line now and then, just to show what names make possible.

## `<div>`: a box for grouping

`<div>` (short for **division**) is an invisible box that groups other elements together. On its own it changes nothing you can see: it's a **block** element, so it starts on a new line, but it has no size, colour or border of its own.

```html run
<div>
  <h2>Player: Alex</h2>
  <p>Level 5</p>
</div>
<div>
  <h2>Player: Mia</h2>
  <p>Level 8</p>
</div>
```

The result looks the same as without the `<div>` tags. So why use them? Because now each player's information is **one unit**. With CSS, you can give each box a border, a background or a position on the page. With JavaScript, you can hide, move or copy the whole box at once.

```try
--- lang
html
--- title
Group a card
--- steps
1. Make a `<div>`.
2. Inside it, put an `<h2>` that says `Pikachu` and a paragraph that says `Type: Electric`.
--- starter

--- tests
test("There is a div", () => check(find("div") !== null, "Add a <div> ... </div>."));
test('The h2 "Pikachu" is inside the div', () => expect(textOf("div h2")).toBe("Pikachu"));
test('The paragraph "Type: Electric" is inside the div', () => expect(textOf("div p")).toBe("Type: Electric"));
--- hint
`<div>`, then the two lines, then `</div>`.
--- solution
<div>
  <h2>Pikachu</h2>
  <p>Type: Electric</p>
</div>
```

```quiz
--- kind
choice
--- question
What is a `<div>` for?
--- right
Grouping things into a box (a block)
--- wrong
Making text bold
Linking to another page
```

## `<span>`: a wrapper for a few words

`<span>` is the **inline** version of `<div>`: it wraps a few words **inside** a line without breaking it. Like `<div>`, it does nothing you can see on its own.

```html run
<p>My favourite colour is <span>green</span>.</p>
```

Unlike `<strong>` or `<em>`, `<span>` has **no meaning**. Use `<span>` when you just need a handle on some words, for example to colour them with CSS, and no other tag fits.

| | Block (new line, full width) | Inline (inside a line) |
| --- | --- | --- |
| With meaning | `<h1>`, `<p>`, `<ul>`, `<table>` | `<strong>`, `<em>`, `<a>`, `<img>` |
| No meaning, just a box | `<div>` | `<span>` |

```quiz
--- kind
choice
--- question
What is a `<span>` for?
--- right
Wrapping a few words inside a line, so you can style them
--- wrong
Making a new paragraph
Grouping a whole page section
```

```quiz
--- kind
choice
--- question
Is `<span>` block or inline?
--- right
Inline
--- wrong
Block
It depends on the colour
```

## `class`: a name for a group

The `class` attribute gives an element a name. **Many** elements can share the same class, like a team wearing the same shirt. Here every player card has `class="card"`:

```html run
<style>.card { border: 2px solid #1d2433; border-radius: 10px; padding: 4px 12px; margin: 8px 0; } .gold { background: gold; }</style>
<div class="card">
  <h2>Player: <span class="gold">Alex</span></h2>
  <p>Level 5</p>
</div>
<div class="card">
  <h2>Player: <span class="gold">Mia</span></h2>
  <p>Level 8</p>
</div>
```

That single `<style>` line styles **every** element named `card` and `gold` at once. Write the CSS once, and it works for as many cards as you like. That's the power of a class.

An element can have **several classes**, separated by spaces: `class="card winner"`.

```try
--- lang
html
--- title
Name the cards
--- steps
1. Give both `<div>` elements the class `card`.
2. Give the `<span>` around `Mia` the class `gold`.
--- starter
<div>
  <h2>Alex</h2>
</div>
<div>
  <h2><span>Mia</span></h2>
</div>
--- tests
test('Both divs have class="card"', () => expect(findAll("div.card").length).toBe(2));
test('The span has class="gold"', () => expect(find("span")?.getAttribute("class")).toBe("gold"));
test("The span still wraps Mia", () => expect(textOf("span.gold")).toBe("Mia"));
--- hint
`<div class="card">` and `<span class="gold">`
--- solution
<div class="card">
  <h2>Alex</h2>
</div>
<div class="card">
  <h2><span class="gold">Mia</span></h2>
</div>
```

```quiz
--- kind
choice
--- question
How many elements can share the same class?
--- right
As many as you like
--- wrong
Only one
Only two
```

## `id`: a unique name

The `id` attribute gives an element a name that is **unique**: no other element on the page may use the same id. Think of a class as a team shirt and an id as a passport number.

```html run
<div id="profile">
  <h2>Player: Alex</h2>
  <p class="badge">Level 5</p>
</div>
```

An id is used to point at **one** specific element:

- **Links** can jump to it, as you saw in Topic 5: `<a href="#profile">`.
- **CSS** can style just that one element.
- **JavaScript** can find it with `document.getElementById("profile")`, like you did in the JavaScript course!

| | `class` | `id` |
| --- | --- | --- |
| How many elements can share it? | As many as you like | Only one per page |
| How many can one element have? | Several | One |
| Used for | Styling groups | Pointing at one thing |

```quiz
--- kind
choice
--- question
How many elements can have `id="main-title"` on one page?
--- right
Only one
--- wrong
As many as you like
Exactly two
```

```quiz
--- kind
choice
--- question
Which is a good use for an `id`?
--- right
A section you link to with `#`
--- wrong
Ten cards that all look the same
Every paragraph on the page
```

## Naming rules

Class and id names should:

- describe **what** the thing is, not how it looks: `warning` is better than `red-text`, because you might change the colour later;
- have **no spaces** (a space separates two class names): use dashes, like `top-score`;
- start with a letter.

```try
--- lang
html
--- title
Profile box
--- steps
1. Make a `<div>` with the id `profile`.
2. Inside it, an `<h2>` that says `Player: Alex`.
3. Under it, a paragraph with the class `badge` that says `Level 5`.
--- starter

--- tests
test('There is a div with id="profile"', () => expect(find("div")?.id).toBe("profile"));
test('The h2 says "Player: Alex"', () => expect(textOf("#profile h2")).toBe("Player: Alex"));
test('The paragraph has class="badge" and says "Level 5"', () => expect(textOf("#profile p.badge")).toBe("Level 5"));
--- hint
`<div id="profile">`, `<h2>Player: Alex</h2>`, `<p class="badge">Level 5</p>`, `</div>`
--- solution
<div id="profile">
  <h2>Player: Alex</h2>
  <p class="badge">Level 5</p>
</div>
```

```quiz
--- kind
choice
--- question
Which is a good class name?
--- right
`card-title`
--- wrong
`card title`
`1card`
```

## Common mistakes

**1. Using the same id twice.** Ids must be unique. If two things need the same name, use a class.

**2. Spaces in names.** `class="top score"` gives **two** classes, `top` and `score`. Use `top-score`.

**3. A `<div>` for everything.** Prefer a tag with meaning when one fits: `<p>` for paragraphs, `<ul>` for lists, and the layout tags you'll meet in Topic 10. Use `<div>` only when nothing else fits.

**4. Putting a block inside an inline element.** Don't put a `<div>` or `<p>` inside a `<span>`. Inline elements hold text and other inline elements.

**5. Expecting a class to change the look by itself.** A class is just a name. CSS decides what the name looks like.

```quiz
--- kind
choice
--- question
Why is this a mistake?
--- code
<div id="card">...</div>
<div id="card">...</div>
--- right
An id must be unique: use a class for things that repeat
--- wrong
`div` can't have an id
The id is too short
```

## Recap

- `<div>` groups blocks together, `<span>` wraps words inside a line. Neither changes the look on its own.
- `class` names a group: many elements can share it, and one element can have several.
- `id` names one unique element, for links, CSS and JavaScript.
- Choose names that describe what something is, with no spaces.

Next up is **Topic 10: Page Layout Tags**, the meaningful boxes that organise a whole page.

```exercise
--- lang
html
--- title
A div box
--- case
A page groups some content in a box. Make a `<div>` with a paragraph inside that says `Inside the box`.
--- steps
1. Make a `<div>` containing a paragraph that says `Inside the box`.
--- starter

--- tests
test('The paragraph "Inside the box" is inside a div', () => expect(textOf("div p")).toBe("Inside the box"));
--- hint
`<div><p>Inside the box</p></div>`
--- solution
<div>
  <p>Inside the box</p>
</div>
```

```exercise
--- lang
html
--- title
Wrap a word
--- case
A designer wants to style one word later. Write a paragraph `I love the colour blue.` with the word `blue` wrapped in a `<span>`.
--- steps
1. Write a paragraph: `I love the colour blue.`
2. Wrap the word `blue` in a `<span>`.
--- starter

--- tests
test('"blue" is inside a span', () => expect(textOf("p span")).toBe("blue"));
test("The sentence is right", () => expect(textOf("p")).toBe("I love the colour blue."));
--- hint
`<span>blue</span>` inside the paragraph.
--- solution
<p>I love the colour <span>blue</span>.</p>
```

```exercise
--- lang
html
--- title
Add a class
--- case
A safety message needs a name so CSS can style it. Give the paragraph the class `warning`.
--- steps
1. Give the paragraph the class `warning`.
--- starter
<p>Mind the gap!</p>
--- tests
test('The paragraph has class="warning"', () => expect(find("p")?.getAttribute("class")).toBe("warning"));
--- hint
`<p class="warning">`
--- solution
<p class="warning">Mind the gap!</p>
```

```exercise
--- lang
html
--- title
Add an id
--- case
A "back to top" link needs a target. Give the heading the id `top`.
--- steps
1. Give the heading the id `top`.
--- starter
<h1>Welcome</h1>
--- tests
test('The heading has id="top"', () => expect(find("h1")?.id).toBe("top"));
--- hint
`<h1 id="top">`
--- solution
<h1 id="top">Welcome</h1>
```

```exercise
--- lang
html
--- title
Same team
--- case
All the fruits should share one style. Give all three list items the class `fruit`.
--- steps
1. Give all three list items the class `fruit`.
--- starter
<ul>
  <li>Apple</li>
  <li>Mango</li>
  <li>Kiwi</li>
</ul>
--- tests
test('All three items have class="fruit"', () => expect(findAll("li.fruit").length).toBe(3));
--- hint
`<li class="fruit">` on every item.
--- solution
<ul>
  <li class="fruit">Apple</li>
  <li class="fruit">Mango</li>
  <li class="fruit">Kiwi</li>
</ul>
```

```exercise
--- lang
html
--- title
Two classes
--- case
The winner's card should get two styles. Give the div two classes: `card` and `winner`.
--- steps
1. Give the div two classes: `card` and `winner`.
--- starter
<div>
  <p>Mia wins!</p>
</div>
--- tests
test('The div has the class "card"', () => expect(find("div")?.classList.contains("card")).toBe(true));
test('The div has the class "winner"', () => expect(find("div")?.classList.contains("winner")).toBe(true));
--- hint
Separate the two names with a space: `class="card winner"`
--- solution
<div class="card winner">
  <p>Mia wins!</p>
</div>
```

```exercise
--- lang
html
--- title
Fix the duplicate id
--- case
Two elements share the id `title`, but an id must be unique on a page. Change the second one to `subtitle`.
--- prompt
Two elements share the id `title`. Ids must be unique.
--- steps
1. Change the second one to `subtitle`.
--- starter
<h1 id="title">Space Club</h1>
<h2 id="title">Meeting times</h2>
--- tests
test('The h1 keeps id="title"', () => expect(find("h1")?.id).toBe("title"));
test('The h2 now has id="subtitle"', () => expect(find("h2")?.id).toBe("subtitle"));
test("No two elements share an id", () => expect(findAll("[id]").length).toBe(new Set(findAll("[id]").map((e) => e.id)).size));
--- hint
Change the `id` on the `<h2>` only.
--- solution
<h1 id="title">Space Club</h1>
<h2 id="subtitle">Meeting times</h2>
```

```exercise
--- lang
html
--- title
Fix the space
--- case
The class should be one name, `top-score`, but the space splits it into two classes. Fix the class name.
--- prompt
The class should be one name, `top-score`, but the space turns it into two.
--- steps
1. Fix the class name.
--- starter
<p class="top score">9500</p>
--- tests
test('The paragraph has exactly one class: "top-score"', () => expect(find("p")?.getAttribute("class")).toBe("top-score"));
--- hint
Use a dash instead of a space.
--- solution
<p class="top-score">9500</p>
```

```exercise
--- lang
html
--- title
Player profile
--- case
A game shows a player profile. Make a `<div>` with the id `profile`. Inside, an `<h2>` says `Player: Alex`, with `Alex` in a `<span>` with the class `gold`, followed by a paragraph with the class `badge` that says `Level 5`.
--- steps
1. A `<div>` with the id `profile`.
2. Inside: an `<h2>` that says `Player: Alex`, with `Alex` in a `<span>` with the class `gold`.
3. Then a paragraph with the class `badge`: `Level 5`.
--- starter

--- tests
test('The div has id="profile"', () => expect(find("div")?.id).toBe("profile"));
test('The h2 says "Player: Alex", with Alex in span.gold', () => { expect(textOf("#profile h2")).toBe("Player: Alex"); expect(textOf("#profile h2 span.gold")).toBe("Alex"); });
test('The badge paragraph says "Level 5"', () => expect(textOf("#profile p.badge")).toBe("Level 5"));
--- hint
This is the card's example.
--- solution
<div id="profile">
  <h2>Player: <span class="gold">Alex</span></h2>
  <p class="badge">Level 5</p>
</div>
```

```exercise
--- lang
html
--- title
Challenge: team cards
--- case
Make team cards: three `<div>`s with the class `card`. Each has an `<h2>` with a name (`Alex`, `Mia`, `Sam`) and a paragraph with the class `level` (`Level 5`, `Level 8`, `Level 3`). Mia won, so her card also has the class `winner`, and Sam is new, so his card has the id `newest`.
--- steps
1. Make three `<div>` cards, each with the class `card`.
2. Each card has an `<h2>` with a name, `Alex`, `Mia` and `Sam`, and a paragraph with the class `level`: `Level 5`, `Level 8`, `Level 3`.
3. Give Mia's card a second class: `winner`.
4. Give Sam's card the id `newest`.
--- starter

--- tests
test("There are three cards", () => expect(findAll("div.card").length).toBe(3));
test("The names are right, in order", () => expect(findAll("div.card h2").map((h) => h.textContent.trim())).toEqual(["Alex", "Mia", "Sam"]));
test("The levels are right", () => expect(findAll("div.card p.level").map((p) => p.textContent.trim())).toEqual(["Level 5", "Level 8", "Level 3"]));
test("Only Mia's card is a winner", () => expect(findAll("div.card.winner").map((d) => d.querySelector("h2")?.textContent.trim())).toEqual(["Mia"]));
test('Sam\'s card has id="newest"', () => expect(find("#newest h2")?.textContent.trim()).toBe("Sam"));
--- hint
Mia's card: `<div class="card winner">`. Sam's card: `<div class="card" id="newest">`.
--- solution
<div class="card">
  <h2>Alex</h2>
  <p class="level">Level 5</p>
</div>
<div class="card winner">
  <h2>Mia</h2>
  <p class="level">Level 8</p>
</div>
<div class="card" id="newest">
  <h2>Sam</h2>
  <p class="level">Level 3</p>
</div>
```
