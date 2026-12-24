---
number: 2
title: Your First Web Page
tagline: The skeleton every page needs.
status: full
minutes: 15
---

Every web page has the same **skeleton**. Learn it once, and you can start any page!

## The skeleton

```html run
<!DOCTYPE html>
<html lang="en">
  <head>
    <title>My Page</title>
  </head>
  <body>
    <h1>Welcome to my site!</h1>
  </body>
</html>
```

Only the heading shows on the page. The rest is for the browser.

| Part | Job |
| --- | --- |
| `<!DOCTYPE html>` | "This is a web page!" Always line 1. |
| `<html>` | Wraps everything. |
| `<head>` | Secret page info. |
| `<title>` | The name in the browser tab. |
| `<body>` | Everything you **see**. |

```quiz
--- kind
choice
--- question
Which part holds what people see?
--- right
`<body>`
--- wrong
`<head>`
`<title>`
```

```quiz
--- kind
choice
--- question
What is the first line of a web page?
--- right
`<!DOCTYPE html>`
--- wrong
`<body>`
`<p>`
```

## The tab title

The `<title>` goes in the `<head>`. It shows in the browser **tab**, not on the page. Here, we show it next to your result.

```try
--- lang
html
--- title
Name the tab
--- steps
1. Add a `<title>` that says `Space Club` inside the `<head>`.
--- starter
<!DOCTYPE html>
<html lang="en">
  <head>

  </head>
  <body>
    <h1>Hi, astronauts!</h1>
  </body>
</html>
--- tests
test('The tab title is "Space Club"', () => expect(document.title).toBe("Space Club"));
--- hint
On the empty line: `<title>Space Club</title>`
--- solution
<!DOCTYPE html>
<html lang="en">
  <head>
    <title>Space Club</title>
  </head>
  <body>
    <h1>Hi, astronauts!</h1>
  </body>
</html>
```

```quiz
--- kind
choice
--- question
Where does `<title>` text show?
--- right
In the browser tab
--- wrong
As a big heading
At the bottom
```

## The body

Everything people see goes in the `<body>`.

```try
--- lang
html
--- title
Fill the body
--- steps
1. Inside the `<body>`, add an `<h1>` that says `My Hobbies`.
--- starter
<!DOCTYPE html>
<html lang="en">
  <head>
    <title>Hobbies</title>
  </head>
  <body>

  </body>
</html>
--- tests
test('The heading says "My Hobbies"', () => expect(textOf("h1")).toBe("My Hobbies"));
--- hint
On the empty line: `<h1>My Hobbies</h1>`
--- solution
<!DOCTYPE html>
<html lang="en">
  <head>
    <title>Hobbies</title>
  </head>
  <body>
    <h1>My Hobbies</h1>
  </body>
</html>
```

```quiz
--- kind
choice
--- question
Where do you put your headings and paragraphs?
--- right
In `<body>`
--- wrong
In `<head>`
In `<title>`
```

## Boxes inside boxes

Tags go **inside** other tags, like boxes in boxes. Close the inside box first!

The spaces at the start of lines don't change the page. They just make code easier to read.

```quiz
--- kind
choice
--- question
Which one is right?
--- right
`<p><strong>Hi</strong></p>`
--- wrong
`<p><strong>Hi</p></strong>`
`<strong><p>Hi</strong></p>`
--- why
Close the inside box first.
```

```quiz
--- kind
choice
--- question
What does indenting (spaces at the start of a line) do?
--- right
Makes the code easy to read
--- wrong
Makes the text bigger
Hides the line
```

## What you learned

- Every page starts with `<!DOCTYPE html>`.
- `<head>` has the `<title>`, the name in the tab.
- `<body>` has everything you see.

```exercise
--- lang
html
--- title
Change the title
--- case
The browser tab says "Untitled". Change the page title to `Pizza Party`.
--- steps
1. Change the title to `Pizza Party`.
--- starter
<!DOCTYPE html>
<html lang="en">
  <head>
    <title>Untitled</title>
  </head>
  <body>
    <h1>Pizza!</h1>
  </body>
</html>
--- tests
test('The tab title is "Pizza Party"', () => expect(document.title).toBe("Pizza Party"));
--- hint
Change the words between `<title>` and `</title>`.
--- solution
<!DOCTYPE html>
<html lang="en">
  <head>
    <title>Pizza Party</title>
  </head>
  <body>
    <h1>Pizza!</h1>
  </body>
</html>
```

```exercise
--- lang
html
--- title
Add the first line
--- case
This page forgot its very first line, `<!DOCTYPE html>`. Add it at the top.
--- steps
1. This page is missing `<!DOCTYPE html>`. Add it as line 1.
--- starter
<html lang="en">
  <head>
    <title>Robots</title>
  </head>
  <body>
    <h1>Robots</h1>
  </body>
</html>
--- tests
test("The page starts with <!DOCTYPE html>", () => check(/^\s*<!DOCTYPE html>/i.test(source()), "Add <!DOCTYPE html> on line 1."));
--- hint
Type `<!DOCTYPE html>` above everything else.
--- solution
<!DOCTYPE html>
<html lang="en">
  <head>
    <title>Robots</title>
  </head>
  <body>
    <h1>Robots</h1>
  </body>
</html>
```

```exercise
--- lang
html
--- title
Add a paragraph
--- case
The dragon page needs some words! In the body, under the heading, add a paragraph: `Dragons breathe fire.`
--- steps
1. In the body, under the heading, add a paragraph: `Dragons breathe fire.`
--- starter
<!DOCTYPE html>
<html lang="en">
  <head>
    <title>Dragons</title>
  </head>
  <body>
    <h1>Dragons</h1>

  </body>
</html>
--- tests
test('The paragraph says "Dragons breathe fire."', () => expect(textOf("p")).toBe("Dragons breathe fire."));
--- hint
`<p>Dragons breathe fire.</p>` on the empty line.
--- solution
<!DOCTYPE html>
<html lang="en">
  <head>
    <title>Dragons</title>
  </head>
  <body>
    <h1>Dragons</h1>
    <p>Dragons breathe fire.</p>
  </body>
</html>
```

```exercise
--- lang
html
--- title
Wrong place!
--- case
The `<title>` is in the wrong place, in the body. Move it into the head, where page information goes.
--- steps
1. The `<title>` is in the body. Move it into the head.
--- starter
<!DOCTYPE html>
<html lang="en">
  <head>
  </head>
  <body>
    <title>Cats</title>
    <h1>Cats</h1>
  </body>
</html>
--- tests
test("The title is inside the head", () => check(/<head>[\s\S]*<title>Cats<\/title>[\s\S]*<\/head>/i.test(source()), "Move the <title> line between <head> and </head>."));
test("The title is not in the body", () => check(!/<body>[\s\S]*<title>/i.test(source()), "Take the <title> out of the body."));
--- hint
Cut the `<title>` line and paste it between `<head>` and `</head>`.
--- solution
<!DOCTYPE html>
<html lang="en">
  <head>
    <title>Cats</title>
  </head>
  <body>
    <h1>Cats</h1>
  </body>
</html>
```

```exercise
--- lang
html
--- title
Close it up
--- case
The page isn't finished: the last two closing tags are missing. Add them at the end in the right order.
--- steps
1. Add the two missing closing tags at the end: `</body>` then `</html>`.
--- starter
<!DOCTYPE html>
<html lang="en">
  <head>
    <title>Done</title>
  </head>
  <body>
    <h1>Almost done!</h1>
--- tests
test("It ends with </body> and then </html>", () => check(/<\/body>\s*<\/html>\s*$/i.test(source()), "Add </body>, then </html>."));
--- hint
Inside box first: `</body>`, then `</html>`.
--- solution
<!DOCTYPE html>
<html lang="en">
  <head>
    <title>Done</title>
  </head>
  <body>
    <h1>Almost done!</h1>
  </body>
</html>
```

```exercise
--- lang
html
--- title
Challenge: whole page
--- case
Write a whole web page from scratch! Its title is `Robot World`, and its body has an `<h1>` that says `Robot World`.
--- steps
1. Write a whole page from scratch.
2. The title is `Robot World`.
3. The body has an `<h1>` that says `Robot World`.
--- starter

--- tests
test("It starts with <!DOCTYPE html>", () => check(/^\s*<!DOCTYPE html>/i.test(source()), "Start with <!DOCTYPE html>."));
test("It has <html>, <head> and <body>", () => check(/<html[^>]*>/i.test(source()) && /<head>/i.test(source()) && /<body>/i.test(source()), "Use <html>, <head> and <body>."));
test('The tab title is "Robot World"', () => expect(document.title).toBe("Robot World"));
test('The heading says "Robot World"', () => expect(textOf("h1")).toBe("Robot World"));
--- hint
Copy the skeleton from the lesson, then change the title and the heading.
--- solution
<!DOCTYPE html>
<html lang="en">
  <head>
    <title>Robot World</title>
  </head>
  <body>
    <h1>Robot World</h1>
  </body>
</html>
```
