---
number: 9
title: Div, Span, Class & ID
tagline: Boxes and name tags.
status: full
minutes: 15
---

Big pages need **boxes** to group things, and **name tags** so CSS and JavaScript can find them.

## Boxes: `<div>` and `<span>`

| Tag | What it is |
| --- | --- |
| `<div>` | A big box that holds other things |
| `<span>` | A tiny wrapper for a few words |

They're **invisible**! They don't change the look by themselves.

```html run
<div>
  <h2>Player: Alex</h2>
  <p>Level <span>5</span></p>
</div>
```

```try
--- lang
html
--- title
Make a box
--- steps
1. Make a `<div>`.
2. Inside it, put an `<h2>` that says `Pikachu`.
--- starter

--- tests
test('The h2 "Pikachu" is inside a div', () => expect(textOf("div h2")).toBe("Pikachu"));
--- hint
`<div>`, then `<h2>Pikachu</h2>`, then `</div>`.
--- solution
<div>
  <h2>Pikachu</h2>
</div>
```

```quiz
--- kind
choice
--- question
Which one is a big box for grouping things?
--- right
`<div>`
--- wrong
`<span>`
`<br>`
```

## Name tags: `class` and `id`

| Name tag | Rule |
| --- | --- |
| `class` | Many things can share it (like a team shirt) |
| `id` | Only **one** thing can have it (like your own name) |

```html run
<style>.card { border: 2px solid black; padding: 4px 10px; margin: 6px 0; }</style>
<div class="card" id="alex">
  <h2>Alex</h2>
</div>
<div class="card">
  <h2>Mia</h2>
</div>
```

The `<style>` line is CSS. It makes everything with `class="card"` get a border. You'll learn CSS later!

```try
--- lang
html
--- title
Name tags
--- steps
1. Give both divs the class `card`.
--- starter
<div>
  <h2>Alex</h2>
</div>
<div>
  <h2>Mia</h2>
</div>
--- tests
test('Both divs have class="card"', () => expect(findAll("div.card").length).toBe(2));
--- hint
`<div class="card">`
--- solution
<div class="card">
  <h2>Alex</h2>
</div>
<div class="card">
  <h2>Mia</h2>
</div>
```

```quiz
--- kind
choice
--- question
Which name can be used only **once** on a page?
--- right
`id`
--- wrong
`class`
Both can be used lots of times
```

## What you learned

- `<div>` is a big invisible box. `<span>` wraps a few words.
- `class` = a name many things share.
- `id` = a name only one thing has.

```exercise
--- lang
html
--- title
Box it
--- case
Put something in a box! Make a `<div>` with a paragraph inside: `In the box`.
--- steps
1. Make a `<div>` with a paragraph inside: `In the box`.
--- starter

--- tests
test('The paragraph is inside a div', () => expect(textOf("div p")).toBe("In the box"));
--- hint
`<div><p>In the box</p></div>`
--- solution
<div>
  <p>In the box</p>
</div>
```

```exercise
--- lang
html
--- title
Wrap a word
--- case
Write `I like green.` and wrap the word `green` in a `<span>`.
--- steps
1. Write a paragraph: `I like green.`
2. Put `green` in a `<span>`.
--- starter

--- tests
test('"green" is in a span', () => expect(textOf("p span")).toBe("green"));
test("The sentence is right", () => expect(textOf("p")).toBe("I like green."));
--- hint
`<p>I like <span>green</span>.</p>`
--- solution
<p>I like <span>green</span>.</p>
```

```exercise
--- lang
html
--- title
Add a class
--- case
Give the paragraph the class `warning`.
--- steps
1. Give the paragraph the class `warning`.
--- starter
<p>Watch out!</p>
--- tests
test('The paragraph has class="warning"', () => expect(find("p")?.getAttribute("class")).toBe("warning"));
--- hint
`<p class="warning">`
--- solution
<p class="warning">Watch out!</p>
```

```exercise
--- lang
html
--- title
Add an id
--- case
Give the heading the id `top`.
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
All the fruits are on the same team: give all three list items the class `fruit`.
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
Add `class="fruit"` to every `<li>`.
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
Challenge: profile
--- case
Make a player profile: a `<div>` with the id `profile`. Inside, an `<h2>` that says `Alex`, and a paragraph with the class `badge` that says `Level 5`.
--- steps
1. Make a `<div>` with the id `profile`.
2. Inside: an `<h2>` that says `Alex` and a paragraph with the class `badge` that says `Level 5`.
--- starter

--- tests
test('The div has id="profile"', () => expect(find("div")?.id).toBe("profile"));
test('The h2 says "Alex"', () => expect(textOf("#profile h2")).toBe("Alex"));
test('The badge says "Level 5"', () => expect(textOf("#profile p.badge")).toBe("Level 5"));
--- hint
`<div id="profile">`, `<h2>Alex</h2>`, `<p class="badge">Level 5</p>`, `</div>`
--- solution
<div id="profile">
  <h2>Alex</h2>
  <p class="badge">Level 5</p>
</div>
```
