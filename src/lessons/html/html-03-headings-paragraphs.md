---
number: 3
title: Headings & Paragraphs
tagline: Organise titles, text and secret notes.
status: full
minutes: 40
---

Good pages are easy to scan: big titles, smaller section titles, then tidy blocks of text. The card shows the tools: six levels of heading from `<h1>` to `<h6>`, paragraphs and line breaks, and comments that the browser ignores. To keep things short, the examples from now on show only what goes **inside** the `<body>`. On a real page, they always sit inside the full skeleton from Topic 2.

## Six levels of heading

HTML has six heading tags, from `<h1>` (most important) to `<h6>` (least important):

```html run
<h1>Heading 1: the page title</h1>
<h2>Heading 2: a section</h2>
<h3>Heading 3: a part of a section</h3>
<h4>Heading 4</h4>
<h5>Heading 5</h5>
<h6>Heading 6</h6>
```

Think of headings like the outline of a book:

- `<h1>` is the **book title**. A page should have just **one** `<h1>`.
- `<h2>` are the **chapters**.
- `<h3>` are the **sections inside a chapter**, and so on.

Pick a heading by its **importance**, not its size. If you want a heading to look smaller or bigger, you'll change that with CSS later. Search engines and screen readers use your heading levels to understand the page, so the order matters: don't jump from `<h1>` straight to `<h4>`.

```try
--- lang
html
--- title
A page outline
--- steps
1. Write an `<h1>` that says `My Pet Dragon`.
2. Under it, an `<h2>` that says `About Sparky`.
3. Under that, an `<h2>` that says `What Sparky Eats`.
--- starter

--- tests
test('The h1 says "My Pet Dragon"', () => expect(textOf("h1")).toBe("My Pet Dragon"));
test("There are two h2 headings with the right words", () => expect(findAll("h2").map((h) => h.textContent.trim())).toEqual(["About Sparky", "What Sparky Eats"]));
test("There is only one h1", () => expect(findAll("h1").length).toBe(1));
--- hint
`<h1>My Pet Dragon</h1>`, then two lines that each start with `<h2>`.
--- solution
<h1>My Pet Dragon</h1>
<h2>About Sparky</h2>
<h2>What Sparky Eats</h2>
```

```quiz
--- kind
choice
--- question
Which heading is the smallest?
--- right
`<h6>`
--- wrong
`<h1>`
`<h0>`
```

## Paragraphs

`<p>` wraps a block of text. The browser puts a little space above and below each paragraph, so the text is easy to read.

```html run
<h2>About Sparky</h2>
<p>Sparky is a small green dragon who lives in a cave.</p>
<p>He is friendly, but he sneezes fire when he is surprised.</p>
```

```quiz
--- kind
choice
--- question
Which tag makes a paragraph?
--- right
`<p>`
--- wrong
`<para>`
`<text>`
```

```quiz
--- kind
choice
--- question
What does the browser put between two paragraphs?
--- right
Some space, so they look separate
--- wrong
Nothing at all
A line
```

## The browser ignores extra spaces and new lines

This surprises everyone at first. Press **Show result**:

```html run
<p>Roses are red,
   violets are blue,
   HTML is      fun,
   and so are you!</p>
```

All four lines end up on **one line**, and the extra spaces shrink to one. In HTML, pressing Enter in your code does **not** make a new line on the page. The browser squeezes every run of spaces and new lines into a single space. This is called **whitespace collapsing**.

So how do you make a new line inside a paragraph?

```quiz
--- kind
choice
--- question
You type five spaces between two words in a paragraph. What does the browser show?
--- right
Just one space
--- wrong
Five spaces
No space at all
```

```quiz
--- kind
choice
--- question
You press Enter in the middle of a paragraph in your code. What happens on the page?
--- right
Nothing special: it still shows as one paragraph
--- wrong
A new paragraph starts
The page breaks
```

## Line breaks: `<br>`

`<br>` means **break**: start a new line right here. Like `<meta>`, it's an empty element: it has no content, so it has no closing tag.

```html run
<p>Roses are red,<br>
   violets are blue,<br>
   HTML is fun,<br>
   and so are you!</p>
```

Use `<br>` for things where line breaks are part of the content, like poems, song lines or addresses. For separate ideas, use separate paragraphs instead.

```try
--- lang
html
--- title
A tiny poem
--- steps
1. Write one paragraph with these three lines, using `<br>` to break them:
2. `The cat sat down,` / `the cat looked round,` / `the cat fell asleep.`
--- starter

--- tests
test("There is one paragraph", () => expect(findAll("p").length).toBe(1));
test("It has two line breaks", () => expect(findAll("p br").length).toBe(2));
test("The words are right", () => expect(textOf("p")).toBe("The cat sat down, the cat looked round, the cat fell asleep."));
--- hint
`<p>The cat sat down,<br>the cat looked round,<br>the cat fell asleep.</p>`
--- solution
<p>The cat sat down,<br>
the cat looked round,<br>
the cat fell asleep.</p>
```

```quiz
--- kind
fill
--- question
Fill in the tag that starts a new line inside the address.
--- code
<p>12 Oak Road___Cape Town</p>
--- right
`<br>`
--- wrong
`<hr>`
`<p>`
```

## A dividing line: `<hr>`

`<hr>` draws a horizontal line across the page, to show a change of topic. It's also an empty element.

```html run
<h2>Breakfast</h2>
<p>Pancakes with honey.</p>
<hr>
<h2>Lunch</h2>
<p>Cheese sandwich.</p>
```

```quiz
--- kind
choice
--- question
Which tag draws a line across the page?
--- right
`<hr>`
--- wrong
`<br>`
`<line>`
```

```quiz
--- kind
choice
--- question
Does `<hr>` need a closing tag?
--- right
No, it is an empty element
--- wrong
Yes, `</hr>`
Only on Mondays
```

## Comments: notes the browser ignores

A **comment** is a note for humans. It starts with `<!--` and ends with `-->`. Anything in between is completely ignored by the browser, so it never appears on the page.

```html run
<h1>My Pet Dragon</h1>
<!-- TODO: add a photo of Sparky here -->
<p>Sparky loves snacks.</p>
<!-- <p>This paragraph is switched off for now.</p> -->
```

Developers use comments to explain their code, leave reminders, and switch parts of a page off without deleting them. Be careful though: anyone can read your comments with **View page source**, so never put secrets in them.

```try
--- lang
html
--- title
Leave a note
--- steps
1. Write a comment that says `Main title`.
2. Under it, write an `<h1>` that says `Camping Trip`.
3. Under that, turn this paragraph into a comment so it doesn't show: `<p>Packing list coming soon</p>`
--- starter

--- tests
test("You wrote a comment that says Main title", () => check(/<!--\s*Main title\s*-->/.test(source()), "Write <!-- Main title -->"));
test('The h1 says "Camping Trip"', () => expect(textOf("h1")).toBe("Camping Trip"));
test("The packing list paragraph is in a comment, so it doesn't show", () => { check(/<!--\s*<p>Packing list coming soon<\/p>\s*-->/.test(source()), "Wrap the paragraph in <!-- and -->."); expect(find("p")).toBe(null); });
--- hint
A comment looks like `<!-- your note -->`. To hide the paragraph, put `<!--` before it and `-->` after it.
--- solution
<!-- Main title -->
<h1>Camping Trip</h1>
<!-- <p>Packing list coming soon</p> -->
```

```quiz
--- kind
fill
--- question
Fill in how a comment starts.
--- code
___ This is a note for me -->
--- right
`<!--`
--- wrong
`//`
`<#`
```

## Common mistakes

**1. Choosing headings for their size.** Don't use `<h3>` just because it looks the right size. Choose the level that matches its importance, and change the size with CSS later.

**2. Using more than one `<h1>`.** Keep one main title per page.

**3. Pressing Enter to make new lines.** New lines in your code don't show on the page. Use `<br>` or separate paragraphs.

**4. Using lots of `<br>` to add space.** `<br><br><br>` to push things down is a messy habit. Spacing is CSS's job.

**5. Writing `</br>`.** `<br>` has no closing tag. Just write `<br>`.

**6. A comment that never ends.** If you forget `-->`, everything after `<!--` disappears from the page!

```quiz
--- kind
choice
--- question
Why is choosing `<h3>` just because it "looks the right size" a mistake?
--- right
Headings show the page's structure. Use CSS to change their size
--- wrong
`<h3>` doesn't exist
Headings can't have words in them
```

## Recap

- `<h1>` to `<h6>` are headings, from most to least important. Use one `<h1>` per page.
- `<p>` is a paragraph.
- The browser collapses extra spaces and new lines into one space.
- `<br>` makes a new line, and `<hr>` draws a dividing line. Neither has a closing tag.
- `<!-- comments -->` are notes the browser ignores.

Next up is **Topic 4: Bold, Italic & Special Text**, where you'll make important words stand out.

```exercise
--- lang
html
--- title
Main title
--- case
An animal fact sheet needs its main title. Write an `<h1>` that says `Animal Facts`.
--- steps
1. Write an `<h1>` that says `Animal Facts`.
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
Title and chapter
--- case
The animal fact sheet grows. Under the `<h1>` `Animal Facts`, add an `<h2>` chapter called `Elephants`, and under that a paragraph: `Elephants never forget.`
--- steps
1. Write an `<h1>` that says `Animal Facts`.
2. Under it, an `<h2>` that says `Elephants`.
3. Under that, a paragraph: `Elephants never forget.`
--- starter

--- tests
test('The h1 says "Animal Facts"', () => expect(textOf("h1")).toBe("Animal Facts"));
test('The h2 says "Elephants"', () => expect(textOf("h2")).toBe("Elephants"));
test('The paragraph says "Elephants never forget."', () => expect(textOf("p")).toBe("Elephants never forget."));
test("They are in the right order", () => expect(Array.from(document.body.children).map((e) => e.tagName)).toEqual(["H1", "H2", "P"]));
--- hint
Three lines: `<h1>`, then `<h2>`, then `<p>`.
--- solution
<h1>Animal Facts</h1>
<h2>Elephants</h2>
<p>Elephants never forget.</p>
```

```exercise
--- lang
html
--- title
All six sizes
--- case
Show a friend all the heading sizes. Write all six headings, `<h1>` to `<h6>`, in order, each saying `Level` and its number: `Level 1`, `Level 2` and so on.
--- steps
1. Write all six headings, `<h1>` to `<h6>`, in order.
2. Each one says `Level` and its number, like `Level 1`, `Level 2`...
--- starter

--- tests
test("There are six headings, h1 to h6, in order", () => expect(Array.from(document.body.children).map((e) => e.tagName)).toEqual(["H1", "H2", "H3", "H4", "H5", "H6"]));
test("Each one says the right level", () => expect(findAll("h1, h2, h3, h4, h5, h6").map((h) => h.textContent.trim())).toEqual(["Level 1", "Level 2", "Level 3", "Level 4", "Level 5", "Level 6"]));
--- hint
`<h1>Level 1</h1>`, `<h2>Level 2</h2>` and so on, down to `<h6>`.
--- solution
<h1>Level 1</h1>
<h2>Level 2</h2>
<h3>Level 3</h3>
<h4>Level 4</h4>
<h5>Level 5</h5>
<h6>Level 6</h6>
```

```exercise
--- lang
html
--- title
Fix the poem
--- case
The poem is meant to be on three lines, but it all shows on one, because the browser ignores new lines in your code. Use `<br>` so each line of the poem starts on a new line.
--- prompt
The poem is meant to be on three lines, but it all shows on one line.
--- steps
1. Add `<br>` tags so each line of the poem starts on a new line.
--- starter
<p>I love my code,
it makes me smile,
I'll write some more in just a while.</p>
--- tests
test("The paragraph has two line breaks", () => expect(findAll("p br").length).toBe(2));
test("The words haven't changed", () => expect(textOf("p")).toBe("I love my code, it makes me smile, I'll write some more in just a while."));
--- hint
Add `<br>` at the end of the first and second lines.
--- solution
<p>I love my code,<br>
it makes me smile,<br>
I'll write some more in just a while.</p>
```

```exercise
--- lang
html
--- title
An address
--- case
A school's contact page shows its address in one paragraph, each part on its own line using `<br>`: `Kodelab School`, `12 Coding Road`, `Johannesburg`.
--- steps
1. Write one paragraph with this address, each part on its own line using `<br>`:
2. `Kodelab School` / `12 Coding Road` / `Johannesburg`
--- starter

--- tests
test("There is one paragraph with two line breaks", () => { expect(findAll("p").length).toBe(1); expect(findAll("p br").length).toBe(2); });
test("The address is right", () => expect(textOf("p")).toBe("Kodelab School 12 Coding Road Johannesburg"));
--- hint
`<p>Kodelab School<br>12 Coding Road<br>Johannesburg</p>`
--- solution
<p>Kodelab School<br>
12 Coding Road<br>
Johannesburg</p>
```

```exercise
--- lang
html
--- title
Secret note
--- case
Sign your page secretly: write an HTML comment that says `Made by me`, which visitors won't see, then a paragraph that visitors will see: `Hello, visitor!`
--- steps
1. Write a comment that says `Made by me`.
2. Under it, write a paragraph that says `Hello, visitor!`
--- starter

--- tests
test('There is a comment that says "Made by me"', () => check(/<!--\s*Made by me\s*-->/.test(source()), "Write <!-- Made by me -->"));
test('The paragraph says "Hello, visitor!"', () => expect(textOf("p")).toBe("Hello, visitor!"));
test("The comment doesn't show on the page", () => check(!document.body.textContent.includes("Made by me"), "The note should be inside <!-- and -->, so it doesn't show."));
--- hint
`<!-- Made by me -->` on line 1.
--- solution
<!-- Made by me -->
<p>Hello, visitor!</p>
```

```exercise
--- lang
html
--- title
Switch it off
--- case
The sale has been cancelled, but the shop may run it again later. Hide the second paragraph by turning it into a comment, so only the first one shows. Don't delete it.
--- steps
1. Turn the second paragraph into a comment, so only the first one shows.
2. Don't delete it: keep it in your code.
--- starter
<p>Shop open today.</p>
<p>Sale ends Friday!</p>
--- tests
test("Only one paragraph shows", () => expect(findAll("p").length).toBe(1));
test('The paragraph that shows is "Shop open today."', () => expect(textOf("p")).toBe("Shop open today."));
test("The sale paragraph is still in your code, inside a comment", () => check(/<!--\s*<p>Sale ends Friday!<\/p>\s*-->/.test(source()), "Wrap the second line in <!-- and -->."));
--- hint
`<!-- <p>Sale ends Friday!</p> -->`
--- solution
<p>Shop open today.</p>
<!-- <p>Sale ends Friday!</p> -->
```

```exercise
--- lang
html
--- title
Fix the heading order
--- case
This football club page jumps from `<h1>` straight to `<h4>`, which makes the outline confusing for screen readers. Make both of those section headings `<h2>` headings (closing tags too).
--- prompt
This page jumps from `<h1>` straight to `<h4>`. That makes the outline confusing.
--- steps
1. Change both `<h4>` headings into `<h2>` headings. Remember the closing tags too.
--- starter
<h1>Football Club</h1>
<h4>Training Times</h4>
<p>Tuesdays at 4pm.</p>
<h4>Next Match</h4>
<p>Saturday at 10am.</p>
--- tests
test("There are no h4 headings any more", () => expect(findAll("h4").length).toBe(0));
test("There are two h2 headings with the right words", () => expect(findAll("h2").map((h) => h.textContent.trim())).toEqual(["Training Times", "Next Match"]));
test("The paragraphs are still separate", () => expect(findAll("p").length).toBe(2));
--- hint
Change `<h4>` to `<h2>` and `</h4>` to `</h2>`, on both lines.
--- solution
<h1>Football Club</h1>
<h2>Training Times</h2>
<p>Tuesdays at 4pm.</p>
<h2>Next Match</h2>
<p>Saturday at 10am.</p>
```

```exercise
--- lang
html
--- title
Divide the sections
--- case
Two seasons are described on this page. Draw a dividing line with `<hr>` between the two sections, after the first paragraph.
--- steps
1. Add an `<hr>` line between the two sections (after the first paragraph).
--- starter
<h2>Summer</h2>
<p>Hot days and swimming.</p>
<h2>Winter</h2>
<p>Cold days and hot chocolate.</p>
--- tests
test("There is one <hr>", () => expect(findAll("hr").length).toBe(1));
test("The <hr> sits between the two sections", () => expect(find("hr")?.previousElementSibling?.textContent.trim()).toBe("Hot days and swimming."));
test("There is no </hr> closing tag", () => check(!/<\/hr>/i.test(source()), "<hr> doesn't need a closing tag."));
--- hint
Put `<hr>` on its own line between the first `</p>` and the second `<h2>`.
--- solution
<h2>Summer</h2>
<p>Hot days and swimming.</p>
<hr>
<h2>Winter</h2>
<p>Cold days and hot chocolate.</p>
```

```exercise
--- lang
html
--- title
Challenge: recipe page
--- case
Gran's pancake recipe needs a page. It has an `<h1>` `Pancakes`, a hidden comment `Recipe from Gran`, an `<h2>` `You need` with one paragraph listing `2 eggs`, `1 cup of milk` and `1 cup of flour` on separate lines with `<br>`, then an `<hr>`, then an `<h2>` `Steps` with a paragraph: `Mix, then fry in a pan.`
--- steps
1. An `<h1>`: `Pancakes`.
2. A comment: `Recipe from Gran`.
3. An `<h2>`: `You need` and a paragraph with three lines using `<br>`: `2 eggs` / `1 cup of milk` / `1 cup of flour`.
4. An `<hr>`.
5. An `<h2>`: `Steps` and a paragraph: `Mix, then fry in a pan.`
--- starter

--- tests
test('The h1 says "Pancakes"', () => expect(textOf("h1")).toBe("Pancakes"));
test("There is a comment that says Recipe from Gran", () => check(/<!--\s*Recipe from Gran\s*-->/.test(source()), "Add <!-- Recipe from Gran -->"));
test("The two h2 headings are right", () => expect(findAll("h2").map((h) => h.textContent.trim())).toEqual(["You need", "Steps"]));
test("The ingredients paragraph has two line breaks", () => { expect(findAll("p")[0]?.querySelectorAll("br").length).toBe(2); expect(findAll("p")[0]?.textContent.replace(/\s+/g, " ").trim()).toBe("2 eggs 1 cup of milk 1 cup of flour"); });
test("There is an <hr> before the Steps heading", () => expect(find("hr")?.nextElementSibling?.textContent.trim()).toBe("Steps"));
test('The last paragraph says "Mix, then fry in a pan."', () => expect(findAll("p")[1]?.textContent.trim()).toBe("Mix, then fry in a pan."));
--- hint
Build it top to bottom, one line at a time, in the order of the steps.
--- solution
<h1>Pancakes</h1>
<!-- Recipe from Gran -->
<h2>You need</h2>
<p>2 eggs<br>
1 cup of milk<br>
1 cup of flour</p>
<hr>
<h2>Steps</h2>
<p>Mix, then fry in a pan.</p>
```
