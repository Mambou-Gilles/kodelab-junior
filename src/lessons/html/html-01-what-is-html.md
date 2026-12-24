---
number: 1
title: What is HTML?
tagline: The building blocks and skeleton of every website.
status: full
minutes: 35
---

Every website you have ever visited, from games to video sites to online shops, is built with **HTML**. The card shows the three big ideas: HTML is made of **tags**, most tags come in **opening and closing pairs**, and the **browser** reads your tags and draws the page. By the end of this lesson you'll have written real HTML that a browser understands.

**How lessons work:** each topic is split into short lessons. In **Learn**, read each **Example** and press **Show result** to see what the browser draws. Then open **Practice**: answer a few quick questions and write your own in the **Your turn** box, then press **Check**. Passing the practice opens the next lesson. Press **Maximise** on any task to work full screen.

## What HTML is

HTML stands for **HyperText Markup Language**. That's a big name for a simple idea:

- **Markup** means putting labels around your content to say what each part *is*. "This is a heading." "This is a paragraph." "This is a link."
- **HyperText** means text with links that jump to other pages.

HTML isn't a programming language like JavaScript. It doesn't do maths or make decisions. It **describes** the content of a page, and the browser uses that description to draw it.

| Language | Its job | In a house |
| --- | --- | --- |
| **HTML** | The structure: what's on the page | The walls and rooms |
| **CSS** | The style: how it looks | The paint and furniture |
| **JavaScript** | The behaviour: what it does | The electricity |

HTML always comes first. You can't paint walls that don't exist yet!

```quiz
--- kind
choice
--- question
What does HTML do on a web page?
--- right
It gives the page its structure: headings, paragraphs, pictures, links
--- wrong
It makes the page react to clicks
It picks the colours and fonts
--- why
HTML is the skeleton. CSS is the look, JavaScript is the behaviour.
```

```quiz
--- kind
choice
--- question
What does HTML stand for?
--- right
HyperText Markup Language
--- wrong
Home Tool Making Language
Hyper Typing Machine Language
```

## Tags and elements

HTML uses **tags** to label content. A tag is a word inside angle brackets: `<p>`. Most tags come in pairs:

- an **opening tag**, like `<p>`
- the **content**, like `Hello!`
- a **closing tag**, with a slash `/`, like `</p>`

Together, the opening tag, the content and the closing tag make an **element**. `<p>` means **paragraph**, a block of text.

```html run
<p>Hello, World!</p>
<p>I love coding!</p>
```

Press **Show result**. The tags themselves don't appear on the page: the browser reads them, then shows only the content, laid out the way the tags describe. Each paragraph starts on its own line.

```try
--- lang
html
--- title
Your first paragraphs
--- steps
1. Write a paragraph that says `My name is Kodi.`
2. Under it, write a second paragraph that says `I am learning HTML.`
--- starter

--- tests
test("There are two paragraphs", () => expect(findAll("p").length).toBe(2));
test('The first paragraph says "My name is Kodi."', () => expect(findAll("p")[0].textContent.trim()).toBe("My name is Kodi."));
test('The second paragraph says "I am learning HTML."', () => expect(findAll("p")[1]?.textContent.trim()).toBe("I am learning HTML."));
test("Both paragraphs have closing tags", () => check((source().match(/<\/p>/g) || []).length === 2, "Close each paragraph with </p>."));
--- hint
Each paragraph needs its own opening and closing tag: `<p>My name is Kodi.</p>`
--- solution
<p>My name is Kodi.</p>
<p>I am learning HTML.</p>
```

```quiz
--- kind
choice
--- question
In `<p>Hello</p>`, what is the **element**?
--- right
The whole thing: opening tag, content and closing tag
--- wrong
Only `<p>`
Only the word Hello
```

## Different tags, different jobs

Each tag tells the browser what kind of content it holds. `<h1>` means **heading level 1**, the biggest, most important title on the page. Compare it with a paragraph:

```html run
<h1>My Robot</h1>
<p>My robot is called Bolt.</p>
<p>Bolt can dance and tell jokes.</p>
```

The browser draws the heading big and bold, because it knows a heading is more important than a paragraph. You'll learn all six heading sizes in Topic 3.

```try
--- lang
html
--- title
A heading and a paragraph
--- steps
1. Write an `<h1>` heading that says `Space Facts`.
2. Under it, write a paragraph that says `The Moon goes around the Earth.`
--- starter

--- tests
test('The heading says "Space Facts"', () => expect(textOf("h1")).toBe("Space Facts"));
test('The paragraph says "The Moon goes around the Earth."', () => expect(textOf("p")).toBe("The Moon goes around the Earth."));
test("The heading comes first", () => expect(document.body.firstElementChild?.tagName).toBe("H1"));
--- hint
`<h1>Space Facts</h1>` on one line, then `<p>The Moon goes around the Earth.</p>`
--- solution
<h1>Space Facts</h1>
<p>The Moon goes around the Earth.</p>
```

```quiz
--- kind
choice
--- question
Which tag is for a main heading?
--- right
`<h1>`
--- wrong
`<p>`
`<head>`
```

## Why closing tags matter

The closing tag tells the browser where an element **ends**. If you forget it, the browser has to guess, and its guess is often not what you meant. Here the `</h1>` is missing, so the browser thinks the paragraph is part of the heading:

```html run
<h1>My Robot
<p>This paragraph was meant to be small!</p>
```

Everything becomes huge. Always check that each opening tag has its closing partner, with the slash `/` in the right place.

```try
--- lang
html
--- title
Fix the missing slash
--- prompt
Press **Show my page** first: something is wrong.
--- steps
1. One closing tag is missing its slash `/`. Find it and fix it.
2. The heading and the paragraph should be separate.
--- starter
<h1>Pet Shop<h1>
<p>We sell fish and hamsters.</p>
--- tests
test('The heading says "Pet Shop"', () => expect(textOf("h1")).toBe("Pet Shop"));
test("There is only one heading", () => expect(findAll("h1").length).toBe(1));
test("The heading has a proper closing tag", () => check(/<h1>Pet Shop<\/h1>/.test(source()), "The closing tag needs a slash: </h1>"));
--- hint
The end of the first line should be `</h1>`, not `<h1>`.
--- solution
<h1>Pet Shop</h1>
<p>We sell fish and hamsters.</p>
```

```quiz
--- kind
fill
--- question
Fill in the closing tag.
--- code
<p>My first paragraph___
--- right
`</p>`
--- wrong
`<p>`
`<p/>`
--- why
A closing tag has a `/` before the tag name.
```

## How the browser reads your HTML

The browser reads your HTML from **top to bottom** and draws each element in that order. That's why the first thing in your code appears first on the page.

You can peek at the HTML of any website: in Chrome or Edge on a computer, right-click a page and choose **View page source** (or press `Ctrl + U`). Every site you visit is made of tags just like the ones you're writing.

A few good habits that professional developers follow:

- Write tags in **lowercase**: `<p>`, not `<P>`. Capitals work, but lowercase is the standard.
- No spaces inside the brackets: `<p>`, not `< p >`.
- Put each block element, like a paragraph, on its own line, so your code is easy to read.

```quiz
--- kind
choice
--- question
How does the browser read your HTML file?
--- right
From top to bottom, building the page as it goes
--- wrong
From bottom to top
In a random order
```

```quiz
--- kind
choice
--- question
You change your HTML file. How do you see the change in the browser?
--- right
Save the file, then refresh the page
--- wrong
Close the computer
Nothing: it updates by itself without saving
```

## Common mistakes

**1. Forgetting the slash in the closing tag.** `<p>Hi<p>` opens two paragraphs instead of closing one. It should be `<p>Hi</p>`.

**2. Missing an angle bracket.** `<p>Hi</p` or `p>Hi</p>` confuses the browser, and part of your tag can appear on the page as text.

**3. Mismatched tags.** `<h1>Title</p>` opens a heading but closes a paragraph. The opening and closing names must match.

**4. Forgetting the closing tag completely.** As you saw, the browser then guesses where the element ends.

```html run
<p>Hi there!/p>
<p>The first line is missing a bracket, so "/p>" shows up as text!</p>
```

```quiz
--- kind
choice
--- question
Which line has a mistake?
--- right
`<h1>Welcome<h1>`
--- wrong
`<h1>Welcome</h1>`
`<p>Hi</p>`
--- why
The second tag needs a `/` to close the heading.
```

```quiz
--- kind
choice
--- question
Which is the right way to write a tag?
--- right
`<p>`
--- wrong
`(p)`
`[p]`
```

## Recap

- **HTML** describes the structure of a web page. The browser reads it and draws the page.
- **Tags** are words in angle brackets. Most come in pairs: `<p>` opens, `</p>` closes.
- An **element** is the opening tag, the content and the closing tag together.
- `<p>` makes a paragraph and `<h1>` makes a main heading.
- The browser reads from top to bottom, and always needs proper closing tags.

Next up is **Topic 2: Your First Web Page**, where you'll build the full skeleton that every real web page needs.

```exercise
--- lang
html
--- title
Hello, world!
--- case
Your first web page should greet visitors. Write a paragraph that says `Hello, world!`, with its opening `<p>` and closing `</p>` tags.
--- steps
1. Write a paragraph that says `Hello, world!`
--- starter

--- tests
test('There is a paragraph that says "Hello, world!"', () => expect(textOf("p")).toBe("Hello, world!"));
test("The paragraph is closed with </p>", () => check(source().includes("</p>"), "Close the paragraph with </p>."));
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
A food blogger wants two short paragraphs on her page: one that says `I like pizza.` and, under it, one that says `I like ice cream too.`
--- steps
1. Write a paragraph that says `I like pizza.`
2. Write a second paragraph that says `I like ice cream too.`
--- starter

--- tests
test("There are two paragraphs", () => expect(findAll("p").length).toBe(2));
test('Paragraph 1 says "I like pizza."', () => expect(findAll("p")[0].textContent.trim()).toBe("I like pizza."));
test('Paragraph 2 says "I like ice cream too."', () => expect(findAll("p")[1]?.textContent.trim()).toBe("I like ice cream too."));
--- hint
Two separate `<p>...</p>` elements, one on each line.
--- solution
<p>I like pizza.</p>
<p>I like ice cream too.</p>
```

```exercise
--- lang
html
--- title
A big heading
--- case
Every website needs a big main title. Write an `<h1>` heading that says `My Website`, closed with `</h1>`.
--- steps
1. Write an `<h1>` heading that says `My Website`.
--- starter

--- tests
test('There is an h1 that says "My Website"', () => expect(textOf("h1")).toBe("My Website"));
test("The heading is closed with </h1>", () => check(source().includes("</h1>"), "Close the heading with </h1>."));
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
A marine club is starting a page. It needs an `<h1>` title `Ocean Life`, with a paragraph under it that says `Dolphins are very clever.`
--- steps
1. Write an `<h1>` that says `Ocean Life`.
2. Under it, write a paragraph that says `Dolphins are very clever.`
--- starter

--- tests
test('The heading says "Ocean Life"', () => expect(textOf("h1")).toBe("Ocean Life"));
test('The paragraph says "Dolphins are very clever."', () => expect(textOf("p")).toBe("Dolphins are very clever."));
test("The heading comes first", () => expect(document.body.firstElementChild?.tagName).toBe("H1"));
--- hint
Heading first, then paragraph, each with its own opening and closing tags.
--- solution
<h1>Ocean Life</h1>
<p>Dolphins are very clever.</p>
```

```exercise
--- lang
html
--- title
Fix the bracket
--- case
Press **Show my page**: part of a tag is showing as text, because the closing tag is broken. Fix it so only `Hi there!` appears on the page, closed properly with `</p>`.
--- steps
1. Press **Show my page**: part of a tag shows up as text.
2. Fix the closing tag so only `Hi there!` appears.
--- starter
<p>Hi there!/p>
--- tests
test('The paragraph says exactly "Hi there!"', () => expect(textOf("p")).toBe("Hi there!"));
test("The closing tag is </p>", () => check(source().includes("</p>"), "The closing tag needs both brackets: </p>"));
--- hint
A closing tag looks like `</p>`: it starts with `<` and then the slash.
--- solution
<p>Hi there!</p>
```

```exercise
--- lang
html
--- title
Matching tags
--- case
The heading is opened with `<h1>` but closed with a different tag, so the browser gets confused. Fix it so the heading opens and closes with the same tag.
--- steps
1. The heading is opened with `<h1>` but closed with the wrong tag.
2. Fix it so the heading is closed properly.
--- starter
<h1>Games I Like</p>
<p>Chess, football and puzzles.</p>
--- tests
test('The heading says "Games I Like"', () => expect(textOf("h1")).toBe("Games I Like"));
test("The heading is closed with </h1>", () => check(/<h1>Games I Like<\/h1>/.test(source()), "An <h1> must be closed with </h1>."));
test("The paragraph is not inside the heading", () => expect(find("h1 p")).toBe(null));
--- hint
Change `</p>` at the end of the first line to `</h1>`.
--- solution
<h1>Games I Like</h1>
<p>Chess, football and puzzles.</p>
```

```exercise
--- lang
html
--- title
Morning routine
--- case
A school app shows a morning routine as three paragraphs, in this order: `Wake up`, `Eat breakfast`, `Go to school`.
--- steps
1. Write three paragraphs, in this order: `Wake up`, `Eat breakfast`, `Go to school`.
--- starter

--- tests
test("There are three paragraphs in the right order", () => expect(findAll("p").map((p) => p.textContent.trim())).toEqual(["Wake up", "Eat breakfast", "Go to school"]));
--- hint
Three `<p>` elements, one per line. The browser shows them in the same order you write them.
--- solution
<p>Wake up</p>
<p>Eat breakfast</p>
<p>Go to school</p>
```

```exercise
--- lang
html
--- title
Lowercase please
--- case
These tags work, but they're written in capitals, which professionals avoid. Rewrite them in lowercase, keeping the same text.
--- steps
1. These tags work, but they're written in capitals.
2. Rewrite them in lowercase, the way professionals do.
--- starter
<H1>Shout</H1>
<P>Quiet please.</P>
--- tests
test("No tags are written in capitals", () => check(!/<\/?[A-Z]/.test(source()), "Write every tag in small letters, like <h1> and </p>."));
test('The heading still says "Shout"', () => expect(textOf("h1")).toBe("Shout"));
test('The paragraph still says "Quiet please."', () => expect(textOf("p")).toBe("Quiet please."));
--- hint
`<H1>` becomes `<h1>`, `</P>` becomes `</p>`, and so on.
--- solution
<h1>Shout</h1>
<p>Quiet please.</p>
```

```exercise
--- lang
html
--- title
Heading first
--- case
On this animal page, the paragraph appears above its heading. Move the lines so the heading comes first, as a title should.
--- steps
1. The paragraph appears above the heading. Move the lines so the heading comes first.
--- starter
<p>Lions live in groups called prides.</p>
<h1>Lions</h1>
--- tests
test("The heading is the first thing on the page", () => expect(document.body.firstElementChild?.tagName).toBe("H1"));
test("The paragraph comes after it", () => expect(document.body.firstElementChild?.nextElementSibling?.tagName).toBe("P"));
--- hint
The browser draws from top to bottom. Put the `<h1>` line first.
--- solution
<h1>Lions</h1>
<p>Lions live in groups called prides.</p>
```

```exercise
--- lang
html
--- title
Challenge: robot profile
--- case
Make a profile page for your robot. It needs an `<h1>` that says `My Robot`, then three paragraphs under it: `Name: Bolt`, `Colour: Blue` and `Power: Lasers`. Every tag must be in lowercase and properly closed.
--- steps
1. Write an `<h1>` that says `My Robot`.
2. Under it, write three paragraphs: `Name: Bolt`, `Colour: Blue`, `Power: Lasers`.
3. Every tag must be in lowercase and properly closed.
--- starter

--- tests
test('The heading says "My Robot"', () => expect(textOf("h1")).toBe("My Robot"));
test("The three paragraphs are right, in order", () => expect(findAll("p").map((p) => p.textContent.trim())).toEqual(["Name: Bolt", "Colour: Blue", "Power: Lasers"]));
test("Every paragraph is closed", () => check((source().match(/<\/p>/g) || []).length === 3, "Close all three paragraphs with </p>."));
test("Everything is lowercase", () => check(!/<\/?[A-Z]/.test(source()), "Write tags in small letters."));
--- hint
One heading line, then three paragraph lines like `<p>Name: Bolt</p>`.
--- solution
<h1>My Robot</h1>
<p>Name: Bolt</p>
<p>Colour: Blue</p>
<p>Power: Lasers</p>
```
