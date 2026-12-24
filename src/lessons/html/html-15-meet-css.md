---
number: 15
title: "What Next: Meet CSS"
tagline: Give your HTML skeleton colours, fonts and style.
status: full
minutes: 40
---

You can now build the structure of any web page. But so far every page has looked plain: black text on a white background. That's because making things look good is a different language's job: **CSS** (Cascading Style Sheets). The card shows the big ideas: HTML is the structure, CSS is the style, CSS **targets** your tags, classes and ids, and you can write it in a `<style>` element. This lesson is your first taste of CSS, and the start of the CSS course.

## HTML builds, CSS decorates

Think of the house again. HTML built the walls and rooms. CSS is the paint, the wallpaper and the furniture. The same HTML can look completely different with different CSS, and the HTML doesn't change at all.

```html run
<style>
  h1 { color: blue; }
  .fun { color: green; }
</style>
<h1>My Styled Page</h1>
<p class="fun">CSS is magic!</p>
```

This is the card's example. Two lines of CSS, and the page has colour.

```quiz
--- kind
choice
--- question
Which language changes colours, fonts and spacing?
--- right
CSS
--- wrong
HTML
A browser
```

```quiz
--- kind
choice
--- question
What does CSS stand for?
--- right
Cascading Style Sheets
--- wrong
Computer Style System
Colourful Site Styles
```

## Where CSS goes: the `<style>` element

CSS rules go inside a `<style>` element. On a full page, the `<style>` belongs in the `<head>`, because it's information about how the page should look:

```html run
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Purple Page</title>
    <style>
      p { color: purple; }
    </style>
  </head>
  <body>
    <p>Everything in a paragraph is purple.</p>
    <p>Me too!</p>
  </body>
</html>
```

(The card's text has a couple of stray quote marks: it simply means "write CSS rules inside `<style>` tags, inside your `<head>`".)

```quiz
--- kind
choice
--- question
Where does the `<style>` element go?
--- right
Inside the `<head>`
--- wrong
Inside a `<p>`
After `</html>`
```

```quiz
--- kind
choice
--- question
What goes inside `<style>`?
--- right
CSS rules
--- wrong
HTML tags
Pictures
```

## How a CSS rule works

Every CSS rule has the same shape:

```
h1 {
  color: blue;
  font-size: 40px;
}
```

| Part | Example | Job |
| --- | --- | --- |
| **Selector** | `h1` | **Which** elements to style |
| **Curly braces** | `{ }` | Hold the styles |
| **Property** | `color` | **What** to change |
| **Value** | `blue` | What to change it **to** |
| **Colon and semicolon** | `: ;` | A colon after the property, a semicolon after the value |

One rule can hold many property and value pairs, each ending with a semicolon.

```try
--- lang
html
--- title
Your first CSS rule
--- steps
1. Add a `<style>` element with a rule that makes every `h1` red.
2. Under it, write an `<h1>` that says `Red Alert`.
--- starter

--- tests
test('There is an h1 that says "Red Alert"', () => expect(textOf("h1")).toBe("Red Alert"));
test("The h1 is red", () => expect(getComputedStyle(find("h1")).color).toBe("rgb(255, 0, 0)"));
test("You used a <style> element", () => check(/<style>[\s\S]*h1\s*\{[\s\S]*\}[\s\S]*<\/style>/.test(source()), "Write <style> h1 { color: red; } </style>"));
--- hint
`<style> h1 { color: red; } </style>` then `<h1>Red Alert</h1>`.
--- solution
<style>
  h1 { color: red; }
</style>
<h1>Red Alert</h1>
```

```quiz
--- kind
fill
--- question
Fill in the gap.
--- code
h1 ___ color: tomato; }
--- in
css
--- right
`{`
--- wrong
`(`
`[`
```

## Targeting: tags, classes and ids

This is where Topic 9 pays off. CSS can target elements three main ways:

| Selector | Looks like | Styles |
| --- | --- | --- |
| Tag | `p` | **every** `<p>` on the page |
| Class | `.card` (with a dot) | every element with `class="card"` |
| Id | `#hero` (with a hash) | the **one** element with `id="hero"` |

```html run
<style>
  p { color: gray; }
  .card { background-color: yellow; }
  #hero { font-size: 30px; }
</style>
<p>A normal grey paragraph.</p>
<p class="card">A paragraph with the card class.</p>
<p id="hero">The hero paragraph!</p>
```

Notice the middle paragraph is grey **and** yellow: it gets the `p` rule **and** the `.card` rule. Styles from different rules add together.

```try
--- lang
html
--- title
Style a class
--- steps
1. Write a CSS rule for the class `fun` that sets `color: green;`.
2. Write two paragraphs: `Boring` (no class) and `Fun!` with `class="fun"`.
--- starter

--- tests
test('The "Fun!" paragraph is green', () => expect(getComputedStyle(find("p.fun")).color).toBe("rgb(0, 128, 0)"));
test('The "Boring" paragraph is not green', () => check(getComputedStyle(findAll("p").find((p) => p.textContent.trim() === "Boring")).color !== "rgb(0, 128, 0)", "Only the paragraph with class=\"fun\" should be green."));
test("You used a class selector with a dot", () => check(/\.fun\s*\{/.test(source()), "Write .fun { color: green; }"));
--- hint
`.fun { color: green; }` in the style, and `<p class="fun">Fun!</p>`.
--- solution
<style>
  .fun { color: green; }
</style>
<p>Boring</p>
<p class="fun">Fun!</p>
```

```quiz
--- kind
choice
--- question
Which selector styles every element with `class="card"`?
--- right
`.card`
--- wrong
`#card`
`card`
```

## Some properties to start with

| Property | Example | What it does |
| --- | --- | --- |
| `color` | `color: navy;` | Text colour |
| `background-color` | `background-color: pink;` | Background colour |
| `font-size` | `font-size: 24px;` | Text size, in pixels |
| `font-family` | `font-family: Arial, sans-serif;` | The font |
| `text-align` | `text-align: center;` | Left, right or centre |
| `border` | `border: 2px solid black;` | A line around the element |

Colours can be names like `red`, `tomato` or `skyblue` (there are about 140 names), or codes like `#ff6347` that mix red, green and blue.

```html run
<style>
  body { background-color: lightyellow; font-family: Arial, sans-serif; }
  h1 { color: tomato; text-align: center; }
  .box { border: 3px solid skyblue; font-size: 20px; }
</style>
<h1>Welcome!</h1>
<p class="box">A paragraph with a blue border and bigger text.</p>
```

`text-align: center` is spelled the American way, without a "re". CSS always uses American spelling: `color`, not `colour`!

```try
--- lang
html
--- title
Make it bigger
--- steps
1. Write a CSS rule for the id `title` that sets `font-size: 40px;` and `text-align: center;`.
2. Write an `<h1>` with `id="title"` that says `Big News`.
--- starter

--- tests
test("The title is 40px", () => expect(getComputedStyle(find("#title")).fontSize).toBe("40px"));
test("The title is centred", () => expect(getComputedStyle(find("#title")).textAlign).toBe("center"));
test("You used an id selector with a hash", () => check(/#title\s*\{/.test(source()), "Write #title { ... }"));
--- hint
`#title { font-size: 40px; text-align: center; }`
--- solution
<style>
  #title { font-size: 40px; text-align: center; }
</style>
<h1 id="title">Big News</h1>
```

```quiz
--- kind
choice
--- question
Which property changes the text colour?
--- right
`color`
--- wrong
`text-colour`
`font-color`
```

## Other ways to add CSS

**A separate file.** Real websites usually keep their CSS in its own file, like `style.css`, and connect it in the `<head>` with a `<link>` element. One CSS file can then style every page on the site:

```
<link rel="stylesheet" href="style.css">
```

**The `style` attribute.** You can also put CSS straight on one element: `<p style="color: red;">`. It's handy for a quick test, but avoid it for real pages: the styles get scattered all over your HTML and are hard to change later.

**CSS comments** look like this: `/* a note */`. They're different from HTML's `<!-- -->`.

```quiz
--- kind
choice
--- question
What is the most common way to add CSS to a big website?
--- right
A separate `.css` file, linked with `<link>`
--- wrong
A `style` attribute on every tag
Inside the `<title>`
```

```quiz
--- kind
choice
--- question
Which tag links a CSS file to the page?
--- right
`<link rel="stylesheet" href="style.css">`
--- wrong
`<css src="style.css">`
`<a href="style.css">`
```

## What's next

You've finished the HTML course! Here's where you can go from here:

- **CSS:** colours, fonts, spacing, layouts that work on phones, and animations. Your pages will start to look like real websites.
- **JavaScript:** make pages react: buttons that do things, games, quizzes and live data. The JavaScript course on this site is ready for you.

Most web developers learn them in this order: HTML, then CSS, then JavaScript. But you can switch between courses whenever you like.

```quiz
--- kind
choice
--- question
Which course teaches you to make pages look great?
--- right
The CSS course
--- wrong
The Git course
None
```

```quiz
--- kind
choice
--- question
Which language comes after CSS, to make pages interactive?
--- right
JavaScript
--- wrong
HTML
English
```

## Common mistakes

**1. Forgetting the semicolon.** `color: red font-size: 20px;` breaks both. Each value ends with `;`.

**2. Forgetting the dot or hash.** `fun { }` looks for a `<fun>` tag! A class needs `.fun`, an id needs `#title`.

**3. British spelling.** `colour: red;` doesn't work. CSS only understands `color`.

**4. Spaces in values.** `font-size: 20 px;` doesn't work. Write `20px`, with no space.

**5. CSS outside `<style>`.** Written straight into the HTML body, CSS just shows up as text on the page.

```quiz
--- kind
choice
--- question
Which CSS rule has a mistake?
--- right
`p { color = red; }`
--- wrong
`p { color: red; }`
`h1 { font-size: 40px; }`
--- why
CSS uses a colon, not `=`.
```

## Recap

- **CSS** styles the HTML: colours, sizes, fonts and layout.
- Rules look like `selector { property: value; }`.
- Selectors: `p` for tags, `.name` for classes, `#name` for ids.
- Put CSS in a `<style>` element in the `<head>`, or in a separate file linked with `<link>`.
- Start with `color`, `background-color`, `font-size`, `font-family`, `text-align` and `border`.

Congratulations on finishing HTML! 🎉

```exercise
--- lang
html
--- title
Blue heading
--- case
Your page could use some colour. Add a `<style>` element that makes every `h1` blue, and write an `<h1>` that says `My Styled Page`.
--- steps
1. Add a `<style>` element that makes every `h1` blue.
2. Write an `<h1>` that says `My Styled Page`.
--- starter

--- tests
test("The h1 is blue", () => expect(getComputedStyle(find("h1")).color).toBe("rgb(0, 0, 255)"));
test('The h1 says "My Styled Page"', () => expect(textOf("h1")).toBe("My Styled Page"));
--- hint
`<style> h1 { color: blue; } </style>`
--- solution
<style>
  h1 { color: blue; }
</style>
<h1>My Styled Page</h1>
```

```exercise
--- lang
html
--- title
Purple paragraphs
--- case
A poem page uses purple text. Make every paragraph purple, and write two paragraphs: `One` and `Two`.
--- steps
1. Make every paragraph purple.
2. Write two paragraphs: `One` and `Two`.
--- starter

--- tests
test("Both paragraphs are purple", () => expect(findAll("p").map((p) => getComputedStyle(p).color)).toEqual(["rgb(128, 0, 128)", "rgb(128, 0, 128)"]));
test("They say One and Two", () => expect(findAll("p").map((p) => p.textContent.trim())).toEqual(["One", "Two"]));
--- hint
One rule with the selector `p` styles every paragraph.
--- solution
<style>
  p { color: purple; }
</style>
<p>One</p>
<p>Two</p>
```

```exercise
--- lang
html
--- title
Fix the rule
--- case
This warning should be red, but the CSS rule has two mistakes: the property is misspelled and a semicolon is missing. Fix both.
--- prompt
This rule has two mistakes, so nothing turns red.
--- steps
1. Fix the spelling of the property.
2. Add the missing semicolon.
--- starter
<style>
  h2 { colour: red }
</style>
<h2>Warning</h2>
--- tests
test("The h2 is red", () => expect(getComputedStyle(find("h2")).color).toBe("rgb(255, 0, 0)"));
test("The rule is written correctly", () => check(/color:\s*red;/.test(source()), "Write color: red; (American spelling, with a semicolon)."));
--- hint
CSS uses American spelling: `color`. Every value ends with `;`.
--- solution
<style>
  h2 { color: red; }
</style>
<h2>Warning</h2>
```

```exercise
--- lang
html
--- title
Yellow card
--- case
A player card needs a yellow background. Make a CSS rule for the class `card` with `background-color: yellow;`, and write a `<div class="card">` with a paragraph inside: `Player: Alex`.
--- steps
1. Make a CSS rule for the class `card` with `background-color: yellow;`.
2. Write a `<div class="card">` with a paragraph inside: `Player: Alex`.
--- starter

--- tests
test("The card has a yellow background", () => expect(getComputedStyle(find(".card")).backgroundColor).toBe("rgb(255, 255, 0)"));
test("The card holds the paragraph", () => expect(textOf(".card p")).toBe("Player: Alex"));
--- hint
`.card { background-color: yellow; }`
--- solution
<style>
  .card { background-color: yellow; }
</style>
<div class="card">
  <p>Player: Alex</p>
</div>
```

```exercise
--- lang
html
--- title
Fix the dot
--- case
The text should be green, but the rule is missing the symbol that means "class". Fix the selector so it targets the class `fun`.
--- prompt
The class rule is missing something, so the text isn't green.
--- steps
1. Fix the selector so it targets the class `fun`.
--- starter
<style>
  fun { color: green; }
</style>
<p class="fun">CSS is magic!</p>
--- tests
test("The paragraph is green", () => expect(getComputedStyle(find("p.fun")).color).toBe("rgb(0, 128, 0)"));
--- hint
A class selector starts with a dot.
--- solution
<style>
  .fun { color: green; }
</style>
<p class="fun">CSS is magic!</p>
```

```exercise
--- lang
html
--- title
The hero
--- case
The hero's line should be big. Make a rule for the id `hero` with `font-size: 32px;`, and write a paragraph with `id="hero"` that says `I'm the hero!`
--- steps
1. Make a rule for the id `hero` with `font-size: 32px;`.
2. Write a paragraph with `id="hero"`: `I'm the hero!`
--- starter

--- tests
test("The hero is 32px", () => expect(getComputedStyle(find("#hero")).fontSize).toBe("32px"));
test("You used an id selector", () => check(/#hero\s*\{/.test(source()), "Write #hero { font-size: 32px; }"));
--- hint
`#hero { font-size: 32px; }`
--- solution
<style>
  #hero { font-size: 32px; }
</style>
<p id="hero">I'm the hero!</p>
```

```exercise
--- lang
html
--- title
Centre and border
--- case
A title should stand out on stage. Make every `h1` centred, with a `3px solid black` border, and write an `<h1>`: `Centre Stage`.
--- steps
1. Make every `h1` centred, with a `3px solid black` border.
2. Write an `<h1>`: `Centre Stage`.
--- starter

--- tests
test("The h1 is centred", () => expect(getComputedStyle(find("h1")).textAlign).toBe("center"));
test("The h1 has a 3px solid black border", () => { const s = getComputedStyle(find("h1")); expect(s.borderTopWidth + " " + s.borderTopStyle + " " + s.borderTopColor).toBe("3px solid rgb(0, 0, 0)"); });
--- hint
Two properties in one rule: `h1 { text-align: center; border: 3px solid black; }`
--- solution
<style>
  h1 { text-align: center; border: 3px solid black; }
</style>
<h1>Centre Stage</h1>
```

```exercise
--- lang
html
--- title
Style in the head
--- case
A sky page needs a blue background. In the `<head>`, add a `<style>` that makes the `body` background `lightblue`.
--- steps
1. In the `<head>`, add a `<style>` that makes the `body` background `lightblue`.
--- starter
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Sky</title>

  </head>
  <body>
    <h1>Blue sky</h1>
  </body>
</html>
--- tests
test("The page background is light blue", () => expect(getComputedStyle(document.body).backgroundColor).toBe("rgb(173, 216, 230)"));
test("The style is in the head", () => check(/<head>[\s\S]*<style>[\s\S]*<\/style>[\s\S]*<\/head>/.test(source()), "Put the <style> between <head> and </head>."));
--- hint
`<style> body { background-color: lightblue; } </style>`
--- solution
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Sky</title>
    <style>
      body { background-color: lightblue; }
    </style>
  </head>
  <body>
    <h1>Blue sky</h1>
  </body>
</html>
```

```exercise
--- lang
html
--- title
The card's page
--- case
Build the full page from the card. A `<style>` in the head makes `h1` blue and the class `fun` green; the body has an `<h1>` `My Styled Page` and a paragraph with `class="fun"`: `CSS is magic!`; and the page's title is `My Styled Page`.
--- steps
1. Write the full page from the card: a `<style>` in the head that makes `h1` blue and the class `fun` green.
2. In the body: an `<h1>` `My Styled Page` and a paragraph with `class="fun"`: `CSS is magic!`
3. Give the page the title `My Styled Page`.
--- starter

--- tests
test("It's a full page with the right title", () => { check(/^\s*<!DOCTYPE html>/i.test(source()), "Start with <!DOCTYPE html>."); expect(document.title).toBe("My Styled Page"); });
test("The h1 is blue", () => expect(getComputedStyle(find("h1")).color).toBe("rgb(0, 0, 255)"));
test("The fun paragraph is green", () => { expect(textOf("p.fun")).toBe("CSS is magic!"); expect(getComputedStyle(find("p.fun")).color).toBe("rgb(0, 128, 0)"); });
test("The style is in the head", () => check(/<head>[\s\S]*<style>[\s\S]*<\/style>[\s\S]*<\/head>/.test(source()), "Put the <style> in the head."));
--- hint
This is the card's example. Remember to add the title too.
--- solution
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>My Styled Page</title>
    <style>
      h1 { color: blue; }
      .fun { color: green; }
    </style>
  </head>
  <body>
    <h1>My Styled Page</h1>
    <p class="fun">CSS is magic!</p>
  </body>
</html>
```

```exercise
--- lang
html
--- title
Challenge: style your About Me page
--- case
Style your About Me page with one `<style>` element. The `body` gets the background `lightyellow` and the font `Arial, sans-serif`. The `h1` is `tomato` and centred. The class `card` gets a `2px solid gray` border. The id `hobbies` gets the background `lavender`.
--- steps
1. Style this page with one `<style>` element:
2. `body`: background `lightyellow` and font `Arial, sans-serif`.
3. `h1`: colour `tomato`, centred.
4. The class `card`: a `2px solid gray` border.
5. The id `hobbies`: background `lavender`.
--- starter
<header>
  <h1>Hi, I'm Alex!</h1>
</header>
<main>
  <section class="card">
    <h2>About me</h2>
    <p>I love coding.</p>
  </section>
  <section class="card" id="hobbies">
    <h2>Hobbies</h2>
    <ul>
      <li>Games</li>
      <li>Robots</li>
    </ul>
  </section>
</main>
--- tests
test("The body is light yellow, in Arial", () => { const s = getComputedStyle(document.body); expect(s.backgroundColor).toBe("rgb(255, 255, 224)"); check(/arial/i.test(s.fontFamily), "Set font-family: Arial, sans-serif; on body."); });
test("The h1 is tomato and centred", () => { const s = getComputedStyle(find("h1")); expect(s.color).toBe("rgb(255, 99, 71)"); expect(s.textAlign).toBe("center"); });
test("Both cards have a 2px solid gray border", () => expect(findAll(".card").map((c) => { const s = getComputedStyle(c); return s.borderTopWidth + " " + s.borderTopStyle + " " + s.borderTopColor; })).toEqual(["2px solid rgb(128, 128, 128)", "2px solid rgb(128, 128, 128)"]));
test("The hobbies section is lavender", () => expect(getComputedStyle(find("#hobbies")).backgroundColor).toBe("rgb(230, 230, 250)"));
--- hint
Four rules: `body { }`, `h1 { }`, `.card { }` and `#hobbies { }`. Put the `<style>` at the very top.
--- solution
<style>
  body { background-color: lightyellow; font-family: Arial, sans-serif; }
  h1 { color: tomato; text-align: center; }
  .card { border: 2px solid gray; }
  #hobbies { background-color: lavender; }
</style>
<header>
  <h1>Hi, I'm Alex!</h1>
</header>
<main>
  <section class="card">
    <h2>About me</h2>
    <p>I love coding.</p>
  </section>
  <section class="card" id="hobbies">
    <h2>Hobbies</h2>
    <ul>
      <li>Games</li>
      <li>Robots</li>
    </ul>
  </section>
</main>
```
