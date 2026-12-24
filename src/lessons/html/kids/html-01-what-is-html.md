---
number: 1
title: What is HTML?
tagline: The building blocks of every website.
status: full
minutes: 15
---

Hi, web builder! 👋 Every website is made with **HTML**. Today you'll write your first HTML.

Here's how it works: in **Learn**, read the **Example** and press **Show result**. Then go to **Practice**: answer the questions and make your own in the **Your turn** box. Press **Check** to see if it's right.

## Tags are labels

HTML uses **tags** to say what each part of a page is. A tag is a word inside `< >`.

Most tags come in pairs:

| Part | Example | Job |
| --- | --- | --- |
| Opening tag | `<p>` | Starts it |
| Content | `Hello!` | What you see |
| Closing tag | `</p>` | Ends it (see the `/`) |

`<p>` means **paragraph**: a block of text.

```html run
<p>Hello, World!</p>
<p>I love coding!</p>
```

The tags don't show on the page. The browser reads them and shows only the words.

```try
--- lang
html
--- title
Say hello
--- steps
1. Write a paragraph that says `Hello, Kodelab!`
--- starter

--- tests
test('There is a paragraph that says "Hello, Kodelab!"', () => expect(textOf("p")).toBe("Hello, Kodelab!"));
test("The paragraph is closed with </p>", () => check(source().includes("</p>"), "End it with </p>."));
--- hint
`<p>Hello, Kodelab!</p>`
--- solution
<p>Hello, Kodelab!</p>
```

```quiz
--- kind
choice
--- question
What is a tag?
--- right
A label in angle brackets, like `<p>`
--- wrong
A picture
A colour
```

## A big title

`<h1>` makes a big **heading**, the main title of a page.

```html run
<h1>My Robot</h1>
<p>My robot is called Bolt.</p>
```

```try
--- lang
html
--- title
Title and text
--- steps
1. Write an `<h1>` that says `My Pet`.
2. Under it, write a paragraph that says `I have a cat.`
--- starter

--- tests
test('The heading says "My Pet"', () => expect(textOf("h1")).toBe("My Pet"));
test('The paragraph says "I have a cat."', () => expect(textOf("p")).toBe("I have a cat."));
--- hint
`<h1>My Pet</h1>` then `<p>I have a cat.</p>`
--- solution
<h1>My Pet</h1>
<p>I have a cat.</p>
```

```quiz
--- kind
choice
--- question
Which tag makes a big title?
--- right
`<h1>`
--- wrong
`<p>`
`<big>`
```

## Don't forget the `/`

The closing tag needs a slash `/`. Without it, the browser gets confused!

```html run
<h1>Oops, no closing tag
<p>Now this text is huge too!</p>
```

```try
--- lang
html
--- title
Fix it
--- steps
1. The heading is missing its `/`. Fix it.
--- starter
<h1>Pet Shop<h1>
<p>We sell fish.</p>
--- tests
test("There is only one heading", () => expect(findAll("h1").length).toBe(1));
test('The heading says "Pet Shop"', () => expect(textOf("h1")).toBe("Pet Shop"));
--- hint
The end of line 1 should be `</h1>`.
--- solution
<h1>Pet Shop</h1>
<p>We sell fish.</p>
```

```quiz
--- kind
fill
--- question
Fill in the end tag.
--- code
<p>Hello!___
--- right
`</p>`
--- wrong
`<p>`
`<\p>`
```

## What you learned

- **HTML** builds web pages.
- **Tags** are words in `< >`. Most come in pairs.
- `<p>` is a paragraph. `<h1>` is a big heading.
- Closing tags need a `/`.

```exercise
--- lang
html
--- title
Hello, world!
--- case
Make your page say hi! Write a paragraph that says `Hello, world!`
--- steps
1. Write a paragraph that says `Hello, world!`
--- starter

--- tests
test('There is a paragraph that says "Hello, world!"', () => expect(textOf("p")).toBe("Hello, world!"));
--- hint
`<p>Hello, world!</p>`
--- solution
<p>Hello, world!</p>
```

```exercise
--- lang
html
--- title
Two paragraphs
--- case
Tell people two things you like: a paragraph that says `I like pizza.` and another that says `I like games.`
--- steps
1. Write a paragraph: `I like pizza.`
2. Write another paragraph: `I like games.`
--- starter

--- tests
test("There are two paragraphs", () => expect(findAll("p").length).toBe(2));
test("They say the right words", () => expect(findAll("p").map((p) => p.textContent.trim())).toEqual(["I like pizza.", "I like games."]));
--- hint
Two lines, each like `<p>...</p>`.
--- solution
<p>I like pizza.</p>
<p>I like games.</p>
```

```exercise
--- lang
html
--- title
A big heading
--- case
Every website needs a big title. Write an `<h1>` that says `My Website`.
--- steps
1. Write an `<h1>` that says `My Website`.
--- starter

--- tests
test('The heading says "My Website"', () => expect(textOf("h1")).toBe("My Website"));
--- hint
`<h1>My Website</h1>`
--- solution
<h1>My Website</h1>
```

```exercise
--- lang
html
--- title
Heading and paragraph
--- case
Make a sea page: a big `<h1>` title `Ocean`, and a paragraph under it: `Fish live here.`
--- steps
1. Write an `<h1>`: `Ocean`.
2. Write a paragraph: `Fish live here.`
--- starter

--- tests
test('The heading says "Ocean"', () => expect(textOf("h1")).toBe("Ocean"));
test('The paragraph says "Fish live here."', () => expect(textOf("p")).toBe("Fish live here."));
--- hint
`<h1>Ocean</h1>` then `<p>Fish live here.</p>`
--- solution
<h1>Ocean</h1>
<p>Fish live here.</p>
```

```exercise
--- lang
html
--- title
Bug hunt
--- case
Oops! The closing tag is broken, so part of it shows on the page. Fix it so only `Hi there!` shows.
--- steps
1. The closing tag is broken. Part of it shows on the page!
2. Fix it so only `Hi there!` shows.
--- starter
<p>Hi there!/p>
--- tests
test('The paragraph says only "Hi there!"', () => expect(textOf("p")).toBe("Hi there!"));
--- hint
A closing tag looks like `</p>`.
--- solution
<p>Hi there!</p>
```

```exercise
--- lang
html
--- title
Challenge: my robot
--- case
Make a page for your robot: an `<h1>` that says `My Robot`, and two paragraphs: `Name: Bolt` and `Colour: Blue`.
--- steps
1. Write an `<h1>`: `My Robot`.
2. Write two paragraphs: `Name: Bolt` and `Colour: Blue`.
--- starter

--- tests
test('The heading says "My Robot"', () => expect(textOf("h1")).toBe("My Robot"));
test("The two paragraphs are right", () => expect(findAll("p").map((p) => p.textContent.trim())).toEqual(["Name: Bolt", "Colour: Blue"]));
--- hint
One heading, then two paragraphs, each on its own line.
--- solution
<h1>My Robot</h1>
<p>Name: Bolt</p>
<p>Colour: Blue</p>
```
