---
number: 2
title: Your First Web Page
tagline: The skeleton every web page needs.
status: full
minutes: 40
---

In Topic 1 you wrote headings and paragraphs. Real web pages wrap that content in a **skeleton**: a few tags that every HTML page needs, in the same order every time. The card shows the parts: `<!DOCTYPE html>`, `<html>`, `<head>` with a `<title>`, and `<body>`. Once you know this skeleton, you can start any web page from scratch.

## The full skeleton

Here is a complete, correct web page. Every page you ever build will start like this:

```html run
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>My Page</title>
  </head>
  <body>
    <h1>Welcome to my site!</h1>
    <p>This is my very first web page.</p>
  </body>
</html>
```

Press **Show result**. Only the heading and the paragraph appear on the page. Everything else is information **for the browser**. Look next to "Result in the browser": the page title is shown there, because the title appears in the **browser tab**, not on the page itself.

Here's what each part does:

| Part | What it does |
| --- | --- |
| `<!DOCTYPE html>` | Tells the browser "this is a modern HTML page". Always the very first line. |
| `<html lang="en">` ... `</html>` | Wraps the whole page. `lang="en"` says the page is in English. |
| `<head>` ... `</head>` | Information about the page that isn't shown on it. |
| `<meta charset="utf-8">` | Lets the page show every letter and emoji correctly. |
| `<title>` ... `</title>` | The name in the browser tab. |
| `<body>` ... `</body>` | Everything people actually see on the page. |

```quiz
--- kind
choice
--- question
Which part of the page holds what people actually see?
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
Which tag wraps **everything** on the page (after the doctype)?
--- right
`<html>`
--- wrong
`<body>`
`<main>`
```

## `<!DOCTYPE html>` and `<html>`

`<!DOCTYPE html>` isn't really a tag. It's a **declaration**: a note to the browser that says "use the modern rules for this page". It has no closing tag, and it always goes on the very first line.

Straight after it comes the `<html>` element, which wraps **everything else**. The `lang="en"` part is called an **attribute**: extra information written inside the opening tag. You'll meet lots of attributes in this course. `lang` helps search engines, translation tools and screen readers (programs that read pages aloud for people who can't see them) know which language the page is in.

```try
--- lang
html
--- title
Start the skeleton
--- steps
1. Write `<!DOCTYPE html>` on the first line.
2. Under it, open `<html lang="en">` and close it with `</html>` on the last line.
3. Leave the middle empty for now.
--- starter

--- tests
test("The first line is <!DOCTYPE html>", () => check(/^\s*<!DOCTYPE html>/i.test(source()), "Start with <!DOCTYPE html> on line 1."));
test('There is an <html lang="en"> opening tag', () => check(/<html\s+lang="en"\s*>/i.test(source()), 'Write <html lang="en">'));
test("The page ends with </html>", () => check(/<\/html>\s*$/i.test(source()), "Close it with </html> on the last line."));
--- hint
Three lines: `<!DOCTYPE html>`, `<html lang="en">`, `</html>`.
--- solution
<!DOCTYPE html>
<html lang="en">
</html>
```

```quiz
--- kind
choice
--- question
Why does a page start with `<!DOCTYPE html>`?
--- right
It tells the browser this is a modern HTML page
--- wrong
It makes the page bigger
It shows a title in the tab
```

## `<head>` and `<title>`: information about the page

The `<head>` holds information **about** the page. Nothing in the head appears in the page itself. The most important thing inside it is the `<title>`, which is:

- the name shown in the browser tab,
- the name used when someone bookmarks your page,
- the big blue link people click in search engine results.

The `<meta charset="utf-8">` line makes sure every character displays correctly, from `é` to `😀`. Notice that `<meta>` has **no closing tag**. A few tags are like this: they have nothing to wrap, so they stand alone. These are called **empty elements** (or "self-closing").

```try
--- lang
html
--- title
Name your tab
--- steps
1. Inside the `<head>`, add a `<title>` that says `Space Club`.
--- starter
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">

  </head>
  <body>
    <h1>Welcome, astronauts!</h1>
  </body>
</html>
--- tests
test('The tab title is "Space Club"', () => expect(document.title).toBe("Space Club"));
test("The title is inside the head", () => check(/<head>[\s\S]*<title>[\s\S]*<\/title>[\s\S]*<\/head>/i.test(source()), "Put the <title> between <head> and </head>."));
--- hint
On the empty line: `<title>Space Club</title>`
--- solution
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Space Club</title>
  </head>
  <body>
    <h1>Welcome, astronauts!</h1>
  </body>
</html>
```

```quiz
--- kind
choice
--- question
Where does the text in `<title>` appear?
--- right
In the browser tab
--- wrong
As a big heading on the page
At the bottom of the page
```

## `<body>`: what people see

Everything a visitor sees goes inside `<body>`: headings, paragraphs, pictures, links, buttons, all of it. A page has exactly **one** head and **one** body, and the body always comes **after** the head.

```html run
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Dragon Facts</title>
  </head>
  <body>
    <h1>Dragon Facts</h1>
    <p>Dragons are not real, but they are fun to draw.</p>
    <p>In stories, many dragons guard treasure.</p>
  </body>
</html>
```

```try
--- lang
html
--- title
Fill the body
--- steps
1. Inside the `<body>`, add an `<h1>` that says `My Hobbies`.
2. Under it, add a paragraph that says `I like drawing and football.`
--- starter
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>My Hobbies</title>
  </head>
  <body>

  </body>
</html>
--- tests
test('The heading says "My Hobbies"', () => expect(textOf("h1")).toBe("My Hobbies"));
test('The paragraph says "I like drawing and football."', () => expect(textOf("p")).toBe("I like drawing and football."));
test("Both are inside the body", () => check(/<body>[\s\S]*<h1>[\s\S]*<\/p>[\s\S]*<\/body>/i.test(source()), "Put the heading and paragraph between <body> and </body>."));
--- hint
Write the two lines on the empty line inside the body.
--- solution
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>My Hobbies</title>
  </head>
  <body>
    <h1>My Hobbies</h1>
    <p>I like drawing and football.</p>
  </body>
</html>
```

```quiz
--- kind
choice
--- question
You want a paragraph people can read. Where do you put it?
--- right
Inside `<body>`
--- wrong
Inside `<head>`
Before `<!DOCTYPE html>`
```

## Nesting and indentation

Look at how the skeleton is built: elements sit **inside** other elements, like boxes inside boxes. This is called **nesting**.

- `<html>` holds `<head>` and `<body>`.
- `<head>` holds `<meta>` and `<title>`.
- `<body>` holds everything you see.

The rule for nesting: **close the inner box before the outer one**. You must close `</title>` before `</head>`, and `</body>` before `</html>`.

The spaces at the start of each line are called **indentation**. The browser ignores them, but they make your code much easier for humans to read: each level inside another gets two more spaces. Professional developers always indent their HTML.

```quiz
--- kind
choice
--- question
Which is nested correctly?
--- right
`<p>I <strong>love</strong> pizza</p>`
--- wrong
`<p>I <strong>love</p> pizza</strong>`
`<strong><p>I love pizza</strong></p>`
--- why
The last tag opened is the first one closed, like boxes inside boxes.
```

```quiz
--- kind
choice
--- question
Why do we indent (add spaces before) nested lines?
--- right
It makes the structure easy for people to read
--- wrong
The browser needs it to work
It makes the text bigger
```

## Common mistakes

**1. Putting visible content in the head.** A heading inside `<head>` is in the wrong place. Visible content belongs in `<body>`.

**2. Putting the title in the body.** The `<title>` belongs in the `<head>`.

**3. Forgetting `<!DOCTYPE html>`.** Without it, browsers fall back to old, quirky rules, and pages can look different in different browsers.

**4. Closing tags in the wrong order.** `<head><title>Hi</head></title>` is wrong. Close the inner one first: `<title>Hi</title></head>`.

**5. Two bodies.** A page has one `<head>` and one `<body>`. Put all your visible content inside the same body.

```quiz
--- kind
choice
--- question
Your page shows nothing in the tab title. What is missing?
--- right
A `<title>` inside the `<head>`
--- wrong
A `<footer>`
A second `<body>`
```

## Recap

- Every page starts with `<!DOCTYPE html>`, then `<html lang="en">` wrapping everything.
- `<head>` holds information about the page, like `<meta charset="utf-8">` and the `<title>` shown in the tab.
- `<body>` holds everything people see.
- Elements nest like boxes: close the inner one before the outer one.
- Indent each level so your code is easy to read.

Next up is **Topic 3: Headings & Paragraphs**, where you'll organise text with six sizes of heading, line breaks and hidden comments.

```exercise
--- lang
html
--- title
The complete skeleton
--- case
A friend wants a proper, complete web page to start from. Write the whole skeleton: `<!DOCTYPE html>`, `<html lang="en">`, a `<head>` and a `<body>`. The tab title is `My Page`, and the body has a paragraph that says `Welcome to my site!`
--- steps
1. Write a complete page: `<!DOCTYPE html>`, `<html lang="en">`, `<head>` and `<body>`.
2. Give it the title `My Page`.
3. In the body, write a paragraph that says `Welcome to my site!`
--- starter

--- tests
test("It starts with <!DOCTYPE html>", () => check(/^\s*<!DOCTYPE html>/i.test(source()), "Start with <!DOCTYPE html>."));
test("It has <html>, <head> and <body> tags", () => check(/<html[^>]*>/i.test(source()) && /<head>/i.test(source()) && /<body>/i.test(source()), "Include <html>, <head> and <body>."));
test('The tab title is "My Page"', () => expect(document.title).toBe("My Page"));
test('The paragraph says "Welcome to my site!"', () => expect(textOf("p")).toBe("Welcome to my site!"));
--- hint
Copy the shape of the full skeleton from the lesson, then change the title and the body.
--- solution
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>My Page</title>
  </head>
  <body>
    <p>Welcome to my site!</p>
  </body>
</html>
```

```exercise
--- lang
html
--- title
Add the doctype
--- case
This robot page is missing its very first line, the one that tells the browser it's a modern HTML page. Add it.
--- steps
1. This page is missing its first line. Add it.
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
test("The page now starts with <!DOCTYPE html>", () => check(/^\s*<!DOCTYPE html>/i.test(source()), "Add <!DOCTYPE html> as the very first line."));
test("The rest of the page is still there", () => { expect(document.title).toBe("Robots"); expect(textOf("h1")).toBe("Robots"); });
--- hint
The very first line of every page is `<!DOCTYPE html>`.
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
Rename the tab
--- case
A party invitation page still says "Untitled" in the browser tab. Change the page title to `Pizza Party`.
--- steps
1. Change the page title to `Pizza Party`.
--- starter
<!DOCTYPE html>
<html lang="en">
  <head>
    <title>Untitled</title>
  </head>
  <body>
    <h1>Pizza Party</h1>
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
    <h1>Pizza Party</h1>
  </body>
</html>
```

```exercise
--- lang
html
--- title
Title in the wrong place
--- case
The tab title of this club page is in the wrong part of the page: the `<title>` is inside the body. Move it to where page information belongs.
--- steps
1. The `<title>` is inside the body. Move it into the head.
--- starter
<!DOCTYPE html>
<html lang="en">
  <head>
  </head>
  <body>
    <title>Animal Club</title>
    <h1>Animal Club</h1>
  </body>
</html>
--- tests
test("The title is inside the head", () => check(/<head>[\s\S]*<title>Animal Club<\/title>[\s\S]*<\/head>/i.test(source()), "Move the <title> line up between <head> and </head>."));
test("The title is not in the body any more", () => check(!/<body>[\s\S]*<title>/i.test(source()), "Remove the <title> from the body."));
test("The heading is still on the page", () => expect(textOf("h1")).toBe("Animal Club"));
--- hint
Cut the `<title>` line and paste it between `<head>` and `</head>`.
--- solution
<!DOCTYPE html>
<html lang="en">
  <head>
    <title>Animal Club</title>
  </head>
  <body>
    <h1>Animal Club</h1>
  </body>
</html>
```

```exercise
--- lang
html
--- title
Set the language
--- case
Screen readers need to know which language a page is in. Add the attribute `lang="en"` to the `<html>` opening tag.
--- steps
1. Add the attribute `lang="en"` to the `<html>` opening tag.
--- starter
<!DOCTYPE html>
<html>
  <head>
    <title>Hello</title>
  </head>
  <body>
    <p>Hello!</p>
  </body>
</html>
--- tests
test('The html tag has lang="en"', () => check(/<html\s+lang="en"\s*>/i.test(source()), 'The tag should read <html lang="en">'));
--- hint
Attributes go inside the opening tag, after the tag name and a space.
--- solution
<!DOCTYPE html>
<html lang="en">
  <head>
    <title>Hello</title>
  </head>
  <body>
    <p>Hello!</p>
  </body>
</html>
```

```exercise
--- lang
html
--- title
Every character
--- case
A café menu has the word "Café", and special letters like é need the right character set. Inside the head, above the title, add `<meta charset="utf-8">` (remember that `<meta>` has no closing tag).
--- steps
1. Inside the head, above the title, add `<meta charset="utf-8">`.
2. Remember: `<meta>` has no closing tag.
--- starter
<!DOCTYPE html>
<html lang="en">
  <head>
    <title>Café Menu</title>
  </head>
  <body>
    <h1>Café Menu</h1>
  </body>
</html>
--- tests
test('There is a <meta charset="utf-8"> in the head', () => check(/<head>[\s\S]*<meta\s+charset="utf-8"\s*\/?>[\s\S]*<\/head>/i.test(source()), 'Add <meta charset="utf-8"> inside the head.'));
test("There is no </meta> closing tag", () => check(!/<\/meta>/i.test(source()), "<meta> doesn't need a closing tag."));
--- hint
`<meta charset="utf-8">` on its own line, just after `<head>`.
--- solution
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Café Menu</title>
  </head>
  <body>
    <h1>Café Menu</h1>
  </body>
</html>
```

```exercise
--- lang
html
--- title
Fix the order
--- case
The `<body>` is inside the `<head>` on this page, which is wrong. Fix it so the head is closed **before** the body starts.
--- steps
1. The `<body>` is inside the `<head>`. That's wrong!
2. Close the head **before** the body starts.
--- starter
<!DOCTYPE html>
<html lang="en">
  <head>
    <title>Order</title>
  <body>
    <p>Hello!</p>
  </body>
  </head>
</html>
--- tests
test("</head> comes before <body>", () => check(/<\/head>[\s\S]*<body>/i.test(source()), "Move </head> up so it comes before <body>."));
test("The paragraph is still on the page", () => expect(textOf("p")).toBe("Hello!"));
--- hint
Move the `</head>` line up, so it sits just after the title.
--- solution
<!DOCTYPE html>
<html lang="en">
  <head>
    <title>Order</title>
  </head>
  <body>
    <p>Hello!</p>
  </body>
</html>
```

```exercise
--- lang
html
--- title
Finish the page
--- case
This page was left unfinished: its last two closing tags are missing. Add them in the right order.
--- steps
1. The page is missing its last two closing tags. Add them in the right order.
--- starter
<!DOCTYPE html>
<html lang="en">
  <head>
    <title>Almost Done</title>
  </head>
  <body>
    <h1>Almost Done</h1>
--- tests
test("The body is closed", () => check(/<\/body>/i.test(source()), "Add </body>."));
test("The html element is closed last", () => check(/<\/body>\s*<\/html>\s*$/i.test(source()), "Close </body> first, then </html> on the last line."));
--- hint
Inner box first: `</body>`, then `</html>`.
--- solution
<!DOCTYPE html>
<html lang="en">
  <head>
    <title>Almost Done</title>
  </head>
  <body>
    <h1>Almost Done</h1>
  </body>
</html>
```

```exercise
--- lang
html
--- title
Move the heading
--- case
A volcano page put its main heading in the head, so it isn't part of the visible page. Move it into the body, above the paragraph.
--- steps
1. The heading is in the head, so it's in the wrong place.
2. Move it into the body, above the paragraph.
--- starter
<!DOCTYPE html>
<html lang="en">
  <head>
    <title>Volcanoes</title>
    <h1>Volcanoes</h1>
  </head>
  <body>
    <p>Volcanoes can erupt with hot lava.</p>
  </body>
</html>
--- tests
test("The heading is inside the body, before the paragraph", () => check(/<body>\s*<h1>Volcanoes<\/h1>\s*<p>/i.test(source()), "Put the <h1> line straight after <body>."));
test("The head has no heading any more", () => check(!/<head>[\s\S]*<h1>[\s\S]*<\/head>/i.test(source()), "Remove the <h1> from the head."));
--- hint
Cut the `<h1>` line and paste it straight after `<body>`.
--- solution
<!DOCTYPE html>
<html lang="en">
  <head>
    <title>Volcanoes</title>
  </head>
  <body>
    <h1>Volcanoes</h1>
    <p>Volcanoes can erupt with hot lava.</p>
  </body>
</html>
```

```exercise
--- lang
html
--- title
Challenge: from scratch
--- case
Build a complete page from an empty editor for a robot fan site. It needs `<!DOCTYPE html>`, `<html lang="en">`, and a head with `<meta charset="utf-8">` and the title `Robot World`. The body has an `<h1>` that says `Robot World` and a paragraph that says `Robots are cool.` Indent each level so it's easy to read.
--- steps
1. Write a complete page from an empty editor.
2. It needs `<!DOCTYPE html>`, `<html lang="en">`, a head with `<meta charset="utf-8">` and the title `Robot World`.
3. In the body: an `<h1>` that says `Robot World` and a paragraph that says `Robots are cool.`
4. Indent each level.
--- starter

--- tests
test("It starts with <!DOCTYPE html>", () => check(/^\s*<!DOCTYPE html>/i.test(source()), "Start with <!DOCTYPE html>."));
test('It has <html lang="en">', () => check(/<html\s+lang="en"\s*>/i.test(source()), 'Write <html lang="en">.'));
test("The head has the charset and the title", () => { check(/<head>[\s\S]*<meta\s+charset="utf-8"\s*\/?>[\s\S]*<\/head>/i.test(source()), 'Add <meta charset="utf-8"> in the head.'); expect(document.title).toBe("Robot World"); });
test("The body has the heading and the paragraph", () => { expect(textOf("h1")).toBe("Robot World"); expect(textOf("p")).toBe("Robots are cool."); });
test("Everything is closed in the right order", () => check(/<\/head>\s*<body>[\s\S]*<\/body>\s*<\/html>\s*$/i.test(source()), "Close the head before the body, then close </body> and </html> at the end."));
--- hint
Start from the full skeleton in the lesson. Change the title and the body content.
--- solution
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Robot World</title>
  </head>
  <body>
    <h1>Robot World</h1>
    <p>Robots are cool.</p>
  </body>
</html>
```
