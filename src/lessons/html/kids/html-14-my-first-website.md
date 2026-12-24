---
number: 14
title: "Mini Project: My First Website"
tagline: Build your own "About Me" page!
status: full
minutes: 20
---

Let's build a real web page all about **you**! You'll use lots of what you've learned. You can use `me.png` as your picture.

## The plan

| Part | What goes in it |
| --- | --- |
| `<header>` | Your name, big |
| `<main>` | Your picture, some words about you, your hobbies |
| A form | A box for messages |
| `<footer>` | A small note at the bottom |

```quiz
--- kind
choice
--- question
What should you do before writing your website?
--- right
Draw a quick plan of the parts
--- wrong
Nothing
Write the CSS first
```

```quiz
--- kind
choice
--- question
What is a good name for your main page file?
--- right
`index.html`
--- wrong
`page 1 final.txt`
`main`
```

## Here's one finished page

```html run
<header>
  <h1>Hi, I'm Alex!</h1>
</header>
<main>
  <img src="me.png" alt="Alex smiling" width="100">
  <p>I love <strong>coding</strong>!</p>
  <ul>
    <li>Games</li>
    <li>Robots</li>
  </ul>
  <form>
    <input type="text">
    <button type="submit">Hi!</button>
  </form>
</main>
<footer>
  <small>Made by Alex</small>
</footer>
```

Now build yours, one step at a time in **Test knowledge**!

```try
--- lang
html
--- title
Your title
--- steps
1. Make a `<header>` with an `<h1>` that says `Hi, I'm` and your name. For example: `Hi, I'm Zara!`
--- starter

--- tests
test("The header has an h1 that starts with Hi, I'm", () => check(/^Hi, I'm \S/.test(textOf("header h1") || ""), "Write an <h1> like: Hi, I'm Zara!"));
--- hint
`<header><h1>Hi, I'm Zara!</h1></header>`
--- solution
<header>
  <h1>Hi, I'm Zara!</h1>
</header>
```

```quiz
--- kind
choice
--- question
Which three parts does a page usually have?
--- right
Header, main and footer
--- wrong
Head, shoulders and knees
Title, title and title
```

## What you learned

You can build a whole web page with: `<header>`, `<h1>`, `<img>`, `<p>`, `<ul>`, `<form>` and `<footer>`!

```exercise
--- lang
html
--- title
1. Your name
--- case
Start your own page! Make a `<header>` with an `<h1>` that says `Hi, I'm` and your name.
--- steps
1. Make a `<header>` with an `<h1>`: `Hi, I'm` and your name.
--- starter

--- tests
test("The header has your h1", () => check(/^Hi, I'm \S/.test(textOf("header h1") || ""), "Write an <h1> like: Hi, I'm Zara!"));
--- hint
`<header><h1>Hi, I'm Zara!</h1></header>`
--- solution
<header>
  <h1>Hi, I'm Zara!</h1>
</header>
```

```exercise
--- lang
html
--- title
2. Your picture
--- case
Add your picture: show `me.png`, `100` wide, with alt text that describes you.
--- steps
1. Show `me.png`, `100` wide, with alt text that describes you.
--- starter

--- tests
test("It shows me.png at 100 wide", () => { expect(find("img")?.getAttribute("src")).toBe("me.png"); expect(find("img")?.getAttribute("width")).toBe("100"); });
test("It has alt text", () => check((find("img")?.getAttribute("alt") || "").trim().length > 2, "Describe the picture in the alt text."));
--- hint
`<img src="me.png" alt="Me smiling" width="100">`
--- solution
<img src="me.png" alt="Me smiling" width="100">
```

```exercise
--- lang
html
--- title
3. About you
--- case
Tell people about you: write a paragraph about yourself, with one word in `<strong>`.
--- steps
1. Write a paragraph about you.
2. Make one word `<strong>`.
--- starter

--- tests
test("There is a paragraph with a strong word", () => check(find("p strong") !== null, "Make one word <strong> inside a <p>."));
--- hint
`<p>I love <strong>football</strong>!</p>`
--- solution
<p>I love <strong>football</strong>!</p>
```

```exercise
--- lang
html
--- title
4. Your hobbies
--- case
What do you like? Make a bullet list of **three** things.
--- steps
1. Make a bullet list of **three** things you like.
--- starter

--- tests
test("There is a bullet list with three items", () => expect(findAll("ul > li").filter((li) => li.textContent.trim()).length).toBe(3));
--- hint
`<ul>` with three `<li>` items.
--- solution
<ul>
  <li>Games</li>
  <li>Drawing</li>
  <li>Swimming</li>
</ul>
```

```exercise
--- lang
html
--- title
5. Say hello box
--- case
Let visitors say hello: make a `<form>` with a text box and a submit button that says `Hi!`
--- steps
1. Make a `<form>` with a text box and a submit button that says `Hi!`
--- starter

--- tests
test("The form has a text box", () => expect(find("form input")?.getAttribute("type")).toBe("text"));
test('The button says "Hi!"', () => expect(find('form button[type="submit"]')?.textContent.trim()).toBe("Hi!"));
--- hint
`<form><input type="text"><button type="submit">Hi!</button></form>`
--- solution
<form>
  <input type="text">
  <button type="submit">Hi!</button>
</form>
```

```exercise
--- lang
html
--- title
6. Challenge: the whole page
--- case
Build your whole page: a `<header>` with your `<h1>`, a `<main>` with your picture (with alt text), a paragraph and a list, and a `<footer>` with `<small>` text.
--- steps
1. A `<header>` with your `<h1>`.
2. A `<main>` with your picture (with alt text), a paragraph and a list.
3. A `<footer>` with `<small>` text.
--- starter

--- tests
test("The header has an h1", () => check(find("header h1") !== null, "Put an <h1> in a <header>."));
test("Main has a picture with alt text, a paragraph and a list", () => { check((find("main img")?.getAttribute("alt") || "").trim().length > 2, "Add a picture with alt text in <main>."); check(find("main p") !== null, "Add a paragraph in <main>."); check(find("main ul li") !== null, "Add a list in <main>."); });
test("The footer has small text", () => check(find("footer small") !== null, "Add <small> text in a <footer>."));
test("Header, main and footer are in order", () => expect(Array.from(document.body.children).map((e) => e.tagName)).toEqual(["HEADER", "MAIN", "FOOTER"]));
--- hint
Look at the finished page at the top of the lesson, then make it about you.
--- solution
<header>
  <h1>Hi, I'm Zara!</h1>
</header>
<main>
  <img src="me.png" alt="Zara smiling" width="100">
  <p>I love <strong>drawing</strong>!</p>
  <ul>
    <li>Art</li>
    <li>Cats</li>
  </ul>
</main>
<footer>
  <small>Made by Zara</small>
</footer>
```
