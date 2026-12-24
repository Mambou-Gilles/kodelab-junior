---
number: 3
title: Headings & Paragraphs
tagline: Big titles, text and secret notes.
status: full
minutes: 15
---

Let's make text tidy, with big titles, small titles and paragraphs. From now on, the examples only show what goes inside the `<body>`.

## Six sizes of heading

`<h1>` is the biggest. `<h6>` is the smallest.

```html run
<h1>Big Title</h1>
<h2>Medium Title</h2>
<h3>Smaller Title</h3>
<h6>Tiny Title</h6>
```

Use **one** `<h1>` for the main title. Use `<h2>` for sections.

```try
--- lang
html
--- title
Titles
--- steps
1. Write an `<h1>`: `My Pet Dragon`.
2. Write an `<h2>`: `About Sparky`.
--- starter

--- tests
test('The h1 says "My Pet Dragon"', () => expect(textOf("h1")).toBe("My Pet Dragon"));
test('The h2 says "About Sparky"', () => expect(textOf("h2")).toBe("About Sparky"));
--- hint
`<h1>My Pet Dragon</h1>` then `<h2>About Sparky</h2>`
--- solution
<h1>My Pet Dragon</h1>
<h2>About Sparky</h2>
```

```quiz
--- kind
choice
--- question
Which heading is the biggest?
--- right
`<h1>`
--- wrong
`<h6>`
`<h3>`
```

## New lines with `<br>`

Pressing Enter in your code does **not** make a new line on the page! Use `<br>` to start a new line. `<br>` has no closing tag.

```html run
<p>Roses are red,<br>
violets are blue.</p>
```

```try
--- lang
html
--- title
Two lines
--- steps
1. Write one paragraph: `I like cats,` then a `<br>`, then `I like dogs.`
--- starter

--- tests
test("The paragraph has a <br>", () => expect(findAll("p br").length).toBe(1));
test("The words are right", () => expect(textOf("p")).toBe("I like cats, I like dogs."));
--- hint
`<p>I like cats,<br>I like dogs.</p>`
--- solution
<p>I like cats,<br>
I like dogs.</p>
```

```quiz
--- kind
choice
--- question
Which tag starts a new line?
--- right
`<br>`
--- wrong
`<hr>`
`<nl>`
```

## Secret notes

A **comment** is a note the browser hides. It starts with `<!--` and ends with `-->`.

```html run
<!-- This note is hidden! -->
<p>You can see me.</p>
```

```try
--- lang
html
--- title
Hide a note
--- steps
1. Write a comment that says `My page`.
2. Write a paragraph: `Hello!`
--- starter

--- tests
test("There is a comment that says My page", () => check(/<!--\s*My page\s*-->/.test(source()), "Write <!-- My page -->"));
test('The paragraph says "Hello!"', () => expect(textOf("p")).toBe("Hello!"));
--- hint
`<!-- My page -->` then `<p>Hello!</p>`
--- solution
<!-- My page -->
<p>Hello!</p>
```

```quiz
--- kind
fill
--- question
How does a secret note start?
--- code
___ only I can see this -->
--- right
`<!--`
--- wrong
`//`
`**`
```

## What you learned

- `<h1>` to `<h6>` are headings. `<h1>` is the biggest.
- `<br>` makes a new line.
- `<!-- -->` hides a note.

```exercise
--- lang
html
--- title
Main title
--- case
An animal fact page needs its big title. Write an `<h1>`: `Animal Facts`.
--- steps
1. Write an `<h1>`: `Animal Facts`.
--- starter

--- tests
test('The h1 says "Animal Facts"', () => expect(textOf("h1")).toBe("Animal Facts"));
--- hint
`<h1>Animal Facts</h1>`
--- solution
<h1>Animal Facts</h1>
```

```exercise
--- lang
html
--- title
Title, section, text
--- case
Make a mini animal page: an `<h1>` `Animals`, an `<h2>` `Lions`, and a paragraph `Lions roar.`
--- steps
1. An `<h1>`: `Animals`.
2. An `<h2>`: `Lions`.
3. A paragraph: `Lions roar.`
--- starter

--- tests
test("The heading and paragraph are right, in order", () => expect(Array.from(document.body.children).map((e) => e.tagName + ":" + e.textContent.trim())).toEqual(["H1:Animals", "H2:Lions", "P:Lions roar."]));
--- hint
Three lines: `<h1>`, `<h2>`, `<p>`.
--- solution
<h1>Animals</h1>
<h2>Lions</h2>
<p>Lions roar.</p>
```

```exercise
--- lang
html
--- title
Three sizes
--- case
Show three sizes of heading: an `<h1>` that says `Big`, an `<h2>` that says `Medium`, and an `<h3>` that says `Small`.
--- steps
1. Write an `<h1>`, an `<h2>` and an `<h3>`.
2. They say `Big`, `Medium` and `Small`.
--- starter

--- tests
test("The three headings are right", () => expect(findAll("h1, h2, h3").map((h) => h.tagName + ":" + h.textContent.trim())).toEqual(["H1:Big", "H2:Medium", "H3:Small"]));
--- hint
`<h1>Big</h1>`, `<h2>Medium</h2>`, `<h3>Small</h3>`
--- solution
<h1>Big</h1>
<h2>Medium</h2>
<h3>Small</h3>
```

```exercise
--- lang
html
--- title
Fix the poem
--- case
The poem shows on one line! Add a `<br>` so it shows on two lines.
--- steps
1. The poem shows on one line. Add a `<br>` so it's on two lines.
--- starter
<p>Twinkle, twinkle, little star,
how I wonder what you are.</p>
--- tests
test("The paragraph has a <br>", () => expect(findAll("p br").length).toBe(1));
--- hint
Put `<br>` at the end of the first line.
--- solution
<p>Twinkle, twinkle, little star,<br>
how I wonder what you are.</p>
```

```exercise
--- lang
html
--- title
Hide it
--- case
The sale is a secret! Hide the second paragraph by turning it into a comment, so it doesn't show.
--- steps
1. Turn the second paragraph into a comment, so it doesn't show.
--- starter
<p>Shop open today.</p>
<p>Secret sale!</p>
--- tests
test("Only one paragraph shows", () => expect(findAll("p").length).toBe(1));
test('It says "Shop open today."', () => expect(textOf("p")).toBe("Shop open today."));
--- hint
Put `<!--` before the second line and `-->` after it.
--- solution
<p>Shop open today.</p>
<!-- <p>Secret sale!</p> -->
```

```exercise
--- lang
html
--- title
Challenge: my day
--- case
Tell people about your day: an `<h1>` `My Day`, and a paragraph with two lines (use `<br>`): `Morning: school` and `Evening: games`.
--- steps
1. An `<h1>`: `My Day`.
2. A paragraph with two lines, using `<br>`: `Morning: school` / `Evening: games`
--- starter

--- tests
test('The h1 says "My Day"', () => expect(textOf("h1")).toBe("My Day"));
test("The paragraph has one <br>", () => expect(findAll("p br").length).toBe(1));
test("The words are right", () => expect(textOf("p")).toBe("Morning: school Evening: games"));
--- hint
`<p>Morning: school<br>Evening: games</p>`
--- solution
<h1>My Day</h1>
<p>Morning: school<br>
Evening: games</p>
```
