---
number: 17
title: "Mini Project: Style My Website"
tagline: Put all your CSS skills together, step by step.
status: full
minutes: 60
---

The card shows the robot planning a colour palette and a font, painting a header with links, lining up cards neatly, and checking that the site looks good on a laptop **and** a phone. This is the big one! You'll take a plain "About Me" website, like the one from HTML Topic 14, and style it from top to bottom, using everything from this course. It's how real web developers work: start with plain HTML, then style it one part at a time.

## The plain website

Here's the HTML we'll style. Press **Show result**: it works, but it looks like a page from 1995.

```html run
<header>
  <h1>Hi, I'm Alex! 🤖</h1>
  <nav>
    <a href="#">Home</a>
    <a href="#">Hobbies</a>
    <a href="#">Contact</a>
  </nav>
</header>
<main>
  <section class="intro">
    <h2>About me</h2>
    <p>I'm 12, I love building robots, drawing comics and playing football.</p>
  </section>
  <section>
    <h2>My hobbies</h2>
    <div class="cards">
      <div class="card"><h3>🤖 Robots</h3><p>I built a robot that waters plants.</p></div>
      <div class="card"><h3>🎨 Comics</h3><p>My comic is about a space cat.</p></div>
      <div class="card"><h3>⚽ Football</h3><p>I play left wing for my school.</p></div>
    </div>
  </section>
</main>
<footer>Made by Alex with HTML and CSS</footer>
```

```quiz
--- kind
choice
--- question
Why start with a plain HTML page?
--- right
Good HTML first, then CSS makes it look good
--- wrong
CSS can't work without plain text
It's faster to style twice
```

```quiz
--- kind
choice
--- question
Before styling, what should the HTML already have?
--- right
Meaningful tags like header, nav, main and footer
--- wrong
Inline styles everywhere
No headings
```

## Step 1: plan your colours and fonts

Before writing CSS, **plan**. Good websites use only **2 or 3 main colours** and **one or two fonts**, used everywhere. That's what makes a site look "designed" instead of random.

| Job | Our choice |
| --- | --- |
| Main colour (header, buttons) | `tomato` |
| Background | `#fdf6e3` (a soft cream) |
| Text | `#333` (dark grey, softer than black) |
| Font | `Arial, sans-serif` |

Then set the basics on the `body`, so everything inherits them (Topic 5):

```
* { box-sizing: border-box; }
body {
  margin: 0;
  font-family: Arial, sans-serif;
  background: #fdf6e3;
  color: #333;
  line-height: 1.6;
}
```

```try
--- lang
html
--- title
Step 1: the base
--- steps
1. Every element: `box-sizing: border-box`.
2. `body`: no margin, font `Arial, sans-serif`, background `#fdf6e3`, text colour `#333`, line height `1.6`.
--- starter
<style>

</style>
<h1>Hi, I'm Alex! 🤖</h1>
<p>I love building robots.</p>
--- tests
test("Everything uses border-box", () => expect(getComputedStyle(find("p")).boxSizing).toBe("border-box"));
test("The body has no margin and uses Arial", () => { const s = getComputedStyle(document.body); expect(s.margin).toBe("0px"); check(s.fontFamily.toLowerCase().includes("arial"), "font-family: Arial, sans-serif;"); });
test("The body is cream with dark grey text", () => { const s = getComputedStyle(document.body); expect([s.backgroundColor, s.color]).toEqual(["rgb(253, 246, 227)", "rgb(51, 51, 51)"]); });
test("The line height is 1.6", () => { const s = getComputedStyle(find("p")); expect(Math.round(parseFloat(s.lineHeight) / parseFloat(s.fontSize) * 10) / 10).toBe(1.6); });
--- hint
Copy the two rules from the lesson.
--- solution
<style>
  * { box-sizing: border-box; }
  body {
    margin: 0;
    font-family: Arial, sans-serif;
    background: #fdf6e3;
    color: #333;
    line-height: 1.6;
  }
</style>
<h1>Hi, I'm Alex! 🤖</h1>
<p>I love building robots.</p>
```

```quiz
--- kind
choice
--- question
How many main colours is a good start for a small site?
--- right
Two or three
--- wrong
Fifteen
None
```

## Step 2: style the header and nav

The header is the first thing people see. Give it the main colour, some padding, and turn the links into a flex row. This is the card's example:

```html run
<style>
  body { margin: 0; font-family: Arial, sans-serif; }
  header {
    background: tomato;
    color: white;
    padding: 20px;
  }
  nav {
    display: flex;
    gap: 15px;
  }
  nav a { color: white; text-decoration: none; font-weight: bold; }
  nav a:hover { text-decoration: underline; }
</style>
<header>
  <h1>Hi, I'm Alex! 🤖</h1>
  <nav>
    <a href="#">Home</a>
    <a href="#">Hobbies</a>
    <a href="#">Contact</a>
  </nav>
</header>
```

To put the title and the menu on the **same line**, make the header a flex row too, with `justify-content: space-between` (Topic 10).

```try
--- lang
html
--- title
Step 2: the header
--- steps
1. `header`: background `tomato`, white text, `20px` padding, and a flex row with `space-between` and `align-items: center`.
2. `nav`: flex with a `15px` gap.
3. `nav a`: white, no underline.
--- starter
<style>
  body { margin: 0; font-family: Arial, sans-serif; }

</style>
<header>
  <h1>Hi, I'm Alex! 🤖</h1>
  <nav>
    <a href="#">Home</a>
    <a href="#">Hobbies</a>
    <a href="#">Contact</a>
  </nav>
</header>
--- tests
test("The header is tomato with white text and 20px padding", () => { const s = getComputedStyle(find("header")); expect([s.backgroundColor, s.color, s.padding]).toEqual(["rgb(255, 99, 71)", "rgb(255, 255, 255)", "20px"]); });
test("The header is a flex row with space-between, centred", () => { const s = getComputedStyle(find("header")); expect([s.display, s.justifyContent, s.alignItems]).toEqual(["flex", "space-between", "center"]); });
test("The nav is flex with a 15px gap", () => { const s = getComputedStyle(find("nav")); expect([s.display, s.columnGap]).toEqual(["flex", "15px"]); });
test("Nav links are white with no underline", () => { const s = getComputedStyle(find("nav a")); expect([s.color, s.textDecorationLine]).toEqual(["rgb(255, 255, 255)", "none"]); });
--- hint
Three rules: `header`, `nav` and `nav a`.
--- solution
<style>
  body { margin: 0; font-family: Arial, sans-serif; }
  header {
    background: tomato;
    color: white;
    padding: 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  nav {
    display: flex;
    gap: 15px;
  }
  nav a {
    color: white;
    text-decoration: none;
  }
</style>
<header>
  <h1>Hi, I'm Alex! 🤖</h1>
  <nav>
    <a href="#">Home</a>
    <a href="#">Hobbies</a>
    <a href="#">Contact</a>
  </nav>
</header>
```

```quiz
--- kind
choice
--- question
Which makes the menu links sit in a row?
--- right
`nav { display: flex; gap: 16px; }`
--- wrong
`nav { display: none; }`
`nav { float: column; }`
```

## Step 3: a readable middle

Long lines are hard to read, and text squashed against the screen edge looks messy. Give `main` a maximum width, centre it, and add padding (Topics 6 and 7):

```
main {
  max-width: 900px;
  margin: 0 auto;
  padding: 20px;
}
```

```quiz
--- kind
choice
--- question
Which makes long text easier to read?
--- right
`max-width: 65ch` and `line-height: 1.6`
--- wrong
`font-size: 10px`
`text-align: justify` with tiny margins
```

```quiz
--- kind
choice
--- question
Which centres the main content on a big screen?
--- right
`margin: 0 auto` with a `max-width`
--- wrong
`text-align: center` on everything
`position: fixed`
```

## Step 4: cards with grid

The hobbies are a perfect job for **grid** (Topic 12). Each card gets the box styles from Topics 6 and 8, and a hover lift from Topics 15 and 16:

```html run
<style>
  body { font-family: Arial, sans-serif; background: #fdf6e3; }
  .cards {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 15px;
  }
  .card {
    background: white;
    padding: 15px;
    border-radius: 12px;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
    transition: transform 0.2s;
  }
  .card:hover { transform: translateY(-5px); }
  .card h3 { margin-top: 0; color: tomato; }
</style>
<div class="cards">
  <div class="card"><h3>🤖 Robots</h3><p>I built a robot that waters plants.</p></div>
  <div class="card"><h3>🎨 Comics</h3><p>My comic is about a space cat.</p></div>
  <div class="card"><h3>⚽ Football</h3><p>I play left wing for my school.</p></div>
</div>
```

```try
--- lang
html
--- title
Step 4: hobby cards
--- steps
1. `.cards`: a grid with `repeat(3, 1fr)` and a `15px` gap.
2. `.card`: white background, `15px` padding, `12px` round corners, and a shadow `0 4px 10px rgba(0, 0, 0, 0.1)`.
--- starter
<style>

</style>
<div class="cards">
  <div class="card"><h3>🤖 Robots</h3><p>Plant-watering robot.</p></div>
  <div class="card"><h3>🎨 Comics</h3><p>A space cat comic.</p></div>
  <div class="card"><h3>⚽ Football</h3><p>Left wing.</p></div>
</div>
--- tests
test("The cards are a 3-column grid with a 15px gap", () => { const s = getComputedStyle(find(".cards")); expect([s.display, s.gridTemplateColumns.split(" ").length, s.columnGap]).toEqual(["grid", 3, "15px"]); });
test("Each card is white, padded and rounded", () => { const s = getComputedStyle(find(".card")); expect([s.backgroundColor, s.padding, s.borderTopLeftRadius]).toEqual(["rgb(255, 255, 255)", "15px", "12px"]); });
test("Each card has a soft shadow", () => check(getComputedStyle(find(".card")).boxShadow.includes("0px 4px 10px"), "box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);"));
--- hint
Two rules: `.cards` (the grid) and `.card` (each box).
--- solution
<style>
  .cards {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 15px;
  }
  .card {
    background: white;
    padding: 15px;
    border-radius: 12px;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  }
</style>
<div class="cards">
  <div class="card"><h3>🤖 Robots</h3><p>Plant-watering robot.</p></div>
  <div class="card"><h3>🎨 Comics</h3><p>A space cat comic.</p></div>
  <div class="card"><h3>⚽ Football</h3><p>Left wing.</p></div>
</div>
```

```quiz
--- kind
choice
--- question
Which makes a set of cards that wraps on small screens?
--- right
`grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));`
--- wrong
`grid-template-columns: 220px;`
`display: inline;`
```

## Step 5: make it work on phones

Three cards side by side is too squashed on a phone, and the header is too crowded. One media query fixes both (Topic 14):

```
@media (max-width: 600px) {
  header { flex-direction: column; }
  .cards { grid-template-columns: 1fr; }
}
```

And remember the viewport tag in the `<head>` of the real page!

```quiz
--- kind
choice
--- question
What must the page's `<head>` have for phones?
--- right
The viewport meta tag
--- wrong
A `<script>`
A second `<title>`
```

```quiz
--- kind
choice
--- question
Which is a typical phone change?
--- right
The menu goes into a column
--- wrong
The text gets smaller
The pictures get wider than the screen
```

## Step 6: the finishing touches

Small details make the difference:

- A **footer** with a darker colour and centred, small text.
- **Hover effects** on links and cards.
- Headings in the **main colour**, so the page feels connected.
- **Spacing**: when in doubt, add more space. Crowded pages look messy.

```quiz
--- kind
choice
--- question
Which is a nice finishing touch?
--- right
A smooth hover effect on links and buttons
--- wrong
Removing all focus outlines
Flashing text
```

```quiz
--- kind
choice
--- question
What should you check last?
--- right
The page with the keyboard, on a phone size and zoomed in
--- wrong
Nothing
Only the colour of one link
```

## The whole thing

Here's the finished website, with every step together. Compare it with the plain one at the start!

```html run
<style>
  * { box-sizing: border-box; }
  body { margin: 0; font-family: Arial, sans-serif; background: #fdf6e3; color: #333; line-height: 1.6; }

  header { background: tomato; color: white; padding: 20px; display: flex; justify-content: space-between; align-items: center; }
  header h1 { margin: 0; font-size: 1.6rem; }
  nav { display: flex; gap: 15px; }
  nav a { color: white; text-decoration: none; font-weight: bold; }
  nav a:hover { text-decoration: underline; }

  main { max-width: 900px; margin: 0 auto; padding: 20px; }
  h2 { color: tomato; }

  .cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 15px; }
  .card { background: white; padding: 15px; border-radius: 12px; box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1); transition: transform 0.2s; }
  .card:hover { transform: translateY(-5px); }
  .card h3 { margin-top: 0; }

  footer { background: #333; color: white; text-align: center; padding: 15px; font-size: 0.9rem; }

  @media (max-width: 600px) {
    header { flex-direction: column; }
    .cards { grid-template-columns: 1fr; }
  }
</style>
<header>
  <h1>Hi, I'm Alex! 🤖</h1>
  <nav><a href="#">Home</a><a href="#">Hobbies</a><a href="#">Contact</a></nav>
</header>
<main>
  <section class="intro">
    <h2>About me</h2>
    <p>I'm 12, I love building robots, drawing comics and playing football.</p>
  </section>
  <section>
    <h2>My hobbies</h2>
    <div class="cards">
      <div class="card"><h3>🤖 Robots</h3><p>I built a robot that waters plants.</p></div>
      <div class="card"><h3>🎨 Comics</h3><p>My comic is about a space cat.</p></div>
      <div class="card"><h3>⚽ Football</h3><p>I play left wing for my school.</p></div>
    </div>
  </section>
</main>
<footer>Made by Alex with HTML and CSS</footer>
```

```quiz
--- kind
choice
--- question
Your CSS file is getting long. What helps?
--- right
Comments that label each part, like `/* Header */`
--- wrong
Writing everything on one line
Deleting old rules at random
```

```quiz
--- kind
choice
--- question
In what order should rules go in your CSS file?
--- right
General ones first (body, headings), then the parts of the page
--- wrong
Random order is best
Longest rules first
```

## Make it yours

Now change it so it's about **you**: your name, your hobbies, your favourite colours. Then build it in VS Code (see Getting ready) and share it with your family.

```quiz
--- kind
choice
--- question
What is a good way to make the site yours?
--- right
Choose your own colours, fonts and pictures
--- wrong
Copy another website exactly
Leave it plain
```

```quiz
--- kind
choice
--- question
Before big changes, what is a good idea?
--- right
Save a working version (for example with Git)
--- wrong
Delete the old file
Close the editor
```

## Common mistakes

**1. Too many colours and fonts.** Pick 2–3 colours and 1–2 fonts, and stick with them.

**2. Styling everything at once.** Do one section at a time, and look at the result after each step.

**3. Forgetting phones.** Check narrow screens before you call it finished.

**4. Fixed widths.** Use `max-width`, `%`, flex and grid, not `width: 900px`.

**5. No spacing.** Padding and gaps make everything look calmer and more professional.

```quiz
--- kind
choice
--- question
Your styles work on one page but not another. What is a likely cause?
--- right
The other page doesn't link the CSS file
--- wrong
CSS only works once
The pages have different colours
```

## Recap

- Plan first: a small colour palette and one font.
- Style the `body` first, so everything inherits the basics.
- Then style each part: header and nav (flexbox), the main area (`max-width` + `margin: 0 auto`), cards (grid), footer.
- Add hover effects and transitions for life.
- Finish with a media query for phones.

```exercise
--- lang
html
--- title
Base styles
--- case
Start styling Alex's website with the basics: the `body` has no margin, the font `Georgia, serif` and the background `#f4f9f4`.
--- steps
1. `body`: no margin, font `Georgia, serif`, background `#f4f9f4`.
--- starter
<style>

</style>
<h1>My Garden</h1>
<p>Tomatoes, beans and sunflowers.</p>
--- tests
test("The body has no margin", () => expect(getComputedStyle(document.body).margin).toBe("0px"));
test("The body uses Georgia", () => check(getComputedStyle(document.body).fontFamily.toLowerCase().includes("georgia"), "font-family: Georgia, serif;"));
test("The background is #f4f9f4", () => expect(getComputedStyle(document.body).backgroundColor).toBe("rgb(244, 249, 244)"));
--- hint
One `body` rule with three styles.
--- solution
<style>
  body {
    margin: 0;
    font-family: Georgia, serif;
    background: #f4f9f4;
  }
</style>
<h1>My Garden</h1>
<p>Tomatoes, beans and sunflowers.</p>
```

```exercise
--- lang
html
--- title
The card's header
--- case
Make the header like the card: `header` has a `tomato` background, `white` text and `20px` padding, and `nav` is flex with a `15px` gap.
--- steps
1. Style `header` exactly like the card: `tomato` background, `white` text, `20px` padding.
2. Style `nav` like the card: flex with a `15px` gap.
--- starter
<style>

</style>
<header>
  <h1>Alex's Site</h1>
  <nav><a href="#">Home</a><a href="#">About</a></nav>
</header>
--- tests
test("The header matches the card", () => { const s = getComputedStyle(find("header")); expect([s.backgroundColor, s.color, s.padding]).toEqual(["rgb(255, 99, 71)", "rgb(255, 255, 255)", "20px"]); });
test("The nav matches the card", () => { const s = getComputedStyle(find("nav")); expect([s.display, s.columnGap]).toEqual(["flex", "15px"]); });
--- hint
It's the card's quick code example.
--- solution
<style>
  header {
    background: tomato;
    color: white;
    padding: 20px;
  }
  nav {
    display: flex;
    gap: 15px;
  }
</style>
<header>
  <h1>Alex's Site</h1>
  <nav><a href="#">Home</a><a href="#">About</a></nav>
</header>
```

```exercise
--- lang
html
--- title
Readable main area
--- case
Long lines are hard to read on big screens. Give `main` `max-width: 700px`, centre it with `margin: 0 auto`, and add `20px` padding.
--- steps
1. `main`: `max-width: 700px`, centred with `margin: 0 auto`, and `20px` padding.
--- starter
<style>

</style>
<main>
  <h2>About me</h2>
  <p>A long paragraph is much easier to read when the lines aren't too long. That's why most websites keep their main text in a narrow, centred column.</p>
</main>
--- tests
test("main is at most 700px wide, centred and padded", () => { const s = getComputedStyle(find("main")); expect([s.maxWidth, s.padding]).toEqual(["700px", "20px"]); check(s.marginLeft === s.marginRight, "Use margin: 0 auto;"); check(/margin:\s*0\s+auto/.test(source()), "Use margin: 0 auto;"); });
--- hint
`main { max-width: 700px; margin: 0 auto; padding: 20px; }`
--- solution
<style>
  main {
    max-width: 700px;
    margin: 0 auto;
    padding: 20px;
  }
</style>
<main>
  <h2>About me</h2>
  <p>A long paragraph is much easier to read when the lines aren't too long. That's why most websites keep their main text in a narrow, centred column.</p>
</main>
```

```exercise
--- lang
html
--- title
Title and menu on one line
--- case
The title and the menu should share one line. Make `header` a flex row with `justify-content: space-between` and `align-items: center`.
--- steps
1. Make `header` a flex row with `justify-content: space-between` and `align-items: center`.
--- starter
<style>
  header { background: teal; color: white; padding: 10px 20px; }
  nav { display: flex; gap: 12px; }
  nav a { color: white; }

</style>
<header>
  <h1>Sam's Comics</h1>
  <nav><a href="#">Home</a><a href="#">Comics</a></nav>
</header>
--- tests
test("The header is a flex row with space-between, centred", () => { const s = getComputedStyle(find("header")); expect([s.display, s.justifyContent, s.alignItems]).toEqual(["flex", "space-between", "center"]); });
test("The title and menu are on one line", () => { const h = find("h1").getBoundingClientRect(), n = find("nav").getBoundingClientRect(); check(n.top < h.bottom && n.left > h.right - 1, "They should sit side by side."); });
--- hint
Three styles in a new `header` rule.
--- solution
<style>
  header { background: teal; color: white; padding: 10px 20px; }
  nav { display: flex; gap: 12px; }
  nav a { color: white; }
  header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
</style>
<header>
  <h1>Sam's Comics</h1>
  <nav><a href="#">Home</a><a href="#">Comics</a></nav>
</header>
```

```exercise
--- lang
html
--- title
Card grid
--- case
Show the hobbies as cards: `.cards` is a grid with `repeat(2, 1fr)` and a `12px` gap, and each `.card` is white with `15px` padding and `10px` round corners.
--- steps
1. `.cards`: a grid with `repeat(2, 1fr)` and a `12px` gap.
2. `.card`: white, `15px` padding, `10px` round corners.
--- starter
<style>
  body { background: #eef5f2; }

</style>
<div class="cards">
  <div class="card">🐶 Dogs</div>
  <div class="card">🐱 Cats</div>
  <div class="card">🐰 Rabbits</div>
  <div class="card">🐢 Turtles</div>
</div>
--- tests
test("The cards are a 2-column grid with a 12px gap", () => { const s = getComputedStyle(find(".cards")); expect([s.display, s.gridTemplateColumns.split(" ").length, s.columnGap]).toEqual(["grid", 2, "12px"]); });
test("Each card is white, padded and rounded", () => { const s = getComputedStyle(find(".card")); expect([s.backgroundColor, s.padding, s.borderTopLeftRadius]).toEqual(["rgb(255, 255, 255)", "15px", "10px"]); });
--- hint
`grid-template-columns: repeat(2, 1fr);`
--- solution
<style>
  body { background: #eef5f2; }
  .cards {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }
  .card {
    background: white;
    padding: 15px;
    border-radius: 10px;
  }
</style>
<div class="cards">
  <div class="card">🐶 Dogs</div>
  <div class="card">🐱 Cats</div>
  <div class="card">🐰 Rabbits</div>
  <div class="card">🐢 Turtles</div>
</div>
```

```exercise
--- lang
html
--- title
Card hover lift
--- case
Cards should lift when you point at them. Give `.card` `transition: transform 0.2s;`, and on `.card:hover` move it up `5px` with `translateY`.
--- steps
1. `.card`: `transition: transform 0.2s;`.
2. `.card:hover`: move up `5px` with `translateY`.
--- starter
<style>
  .card { display: inline-block; background: white; padding: 15px; margin: 10px; border: 1px solid #ddd; border-radius: 10px; }

</style>
<div class="card">🤖 Robots</div>
<div class="card">🎨 Comics</div>
--- tests
test("Cards have a 0.2s transform transition", () => { const s = getComputedStyle(find(".card")); expect([s.transitionProperty, s.transitionDuration]).toEqual(["transform", "0.2s"]); });
test("Hovered cards move up 5px", () => expect((cssRule(".card:hover") || {}).transform).toBe("translateY(-5px)"));
--- hint
`.card:hover { transform: translateY(-5px); }`
--- solution
<style>
  .card { display: inline-block; background: white; padding: 15px; margin: 10px; border: 1px solid #ddd; border-radius: 10px; }
  .card { transition: transform 0.2s; }
  .card:hover { transform: translateY(-5px); }
</style>
<div class="card">🤖 Robots</div>
<div class="card">🎨 Comics</div>
```

```exercise
--- lang
html
--- title
Footer
--- case
Finish with a footer: background `#333`, white text, centred, `15px` padding and a font size of `0.9rem`.
--- steps
1. `footer`: background `#333`, white text, centred, `15px` padding, font size `0.9rem`.
--- starter
<style>

</style>
<footer>Made by Alex with HTML and CSS</footer>
--- tests
test("The footer is dark with white, centred text", () => { const s = getComputedStyle(find("footer")); expect([s.backgroundColor, s.color, s.textAlign]).toEqual(["rgb(51, 51, 51)", "rgb(255, 255, 255)", "center"]); });
test("The footer has 15px padding and small text", () => { const s = getComputedStyle(find("footer")); expect([s.padding, s.fontSize]).toEqual(["15px", "14.4px"]); });
--- hint
`0.9rem` is 90% of 16px.
--- solution
<style>
  footer {
    background: #333;
    color: white;
    text-align: center;
    padding: 15px;
    font-size: 0.9rem;
  }
</style>
<footer>Made by Alex with HTML and CSS</footer>
```

```exercise
--- lang
html
--- title
Phone layout
--- case
Make the site work on phones. Add a media query for screens up to `600px` where the `header` stacks (`flex-direction: column`) and `.cards` becomes one column (`1fr`).
--- steps
1. Add a media query for screens up to `600px`.
2. Inside: `header` stacks (`flex-direction: column`) and `.cards` becomes one column (`1fr`).
--- starter
<style>
  header { display: flex; justify-content: space-between; }
  .cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }

</style>
<header><h1>Alex</h1><nav><a href="#">Home</a></nav></header>
<div class="cards"><div>1</div><div>2</div><div>3</div></div>
--- tests
test("On phones the header stacks", () => expect((mediaRule("max-width: 600px", "header") || {}).flexDirection).toBe("column"));
test("On phones the cards are one column", () => expect((mediaRule("max-width: 600px", ".cards") || {}).gridTemplateColumns).toBe("1fr"));
--- hint
Two rules inside one `@media (max-width: 600px) { }`.
--- solution
<style>
  header { display: flex; justify-content: space-between; }
  .cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
  @media (max-width: 600px) {
    header { flex-direction: column; }
    .cards { grid-template-columns: 1fr; }
  }
</style>
<header><h1>Alex</h1><nav><a href="#">Home</a></nav></header>
<div class="cards"><div>1</div><div>2</div><div>3</div></div>
```

```exercise
--- lang
html
--- title
Fix the broken site
--- case
Three mistakes are breaking this page: one in the header, one in the nav and one in the cards. Fix them so the header is tomato, the nav is a flex row with a gap, and the cards are a 3-column grid.
--- prompt
Three mistakes are breaking this page: one in the header, one in the nav, and one in the cards.
--- steps
1. Fix them so the header is tomato, the nav is a flex row with a gap, and the cards are a 3-column grid.
--- starter
<style>
  header { background-colour: tomato; color: white; padding: 20px; }
  nav { display: flex gap: 15px; }
  .cards { display: grid; grid-template-columns: 1fr, 1fr, 1fr; }
</style>
<header><h1>Alex</h1><nav><a href="#">Home</a><a href="#">About</a></nav></header>
<div class="cards"><div>1</div><div>2</div><div>3</div></div>
--- tests
test("The header is tomato", () => expect(getComputedStyle(find("header")).backgroundColor).toBe("rgb(255, 99, 71)"));
test("The nav is flex with a 15px gap", () => { const s = getComputedStyle(find("nav")); expect([s.display, s.columnGap]).toEqual(["flex", "15px"]); });
test("The cards are a 3-column grid", () => expect(getComputedStyle(find(".cards")).gridTemplateColumns.split(" ").length).toBe(3));
--- hint
Look for: British spelling, a missing semicolon, and commas that shouldn't be there.
--- solution
<style>
  header { background-color: tomato; color: white; padding: 20px; }
  nav { display: flex; gap: 15px; }
  .cards { display: grid; grid-template-columns: 1fr 1fr 1fr; }
</style>
<header><h1>Alex</h1><nav><a href="#">Home</a><a href="#">About</a></nav></header>
<div class="cards"><div>1</div><div>2</div><div>3</div></div>
```

```exercise
--- lang
html
--- title
Challenge: style the whole website
--- case
Style Alex's whole website. The `body` has no margin, the font `Arial, sans-serif` and the background `#fdf6e3`. The `header` has a `tomato` background, white text, `20px` padding, and is a flex row with `space-between` and `align-items: center`. The `nav` is flex with a `15px` gap, and `nav a` is white with no underline. `main` is `max-width: 900px` with `margin: 0 auto` and `20px` padding. `.cards` is a grid with `repeat(3, 1fr)` and a `15px` gap; each `.card` is white with `15px` padding and `12px` corners. The `footer` has a `#333` background, white centred text and `15px` padding. On screens up to `600px`, the `header` stacks and `.cards` becomes `1fr`.
--- prompt
Style Alex's whole website. Use the steps in the lesson to help you.
--- steps
1. `body`: no margin, `Arial, sans-serif`, background `#fdf6e3`.
2. `header`: `tomato` background, white text, `20px` padding, flex row with `space-between` and `align-items: center`.
3. `nav`: flex with a `15px` gap. `nav a`: white, no underline.
4. `main`: `max-width: 900px`, `margin: 0 auto`, `20px` padding.
5. `.cards`: grid, `repeat(3, 1fr)`, `15px` gap. `.card`: white, `15px` padding, `12px` corners.
6. `footer`: background `#333`, white, centred, `15px` padding.
7. On screens up to `600px`: `header` stacks, and `.cards` becomes `1fr`.
--- starter
<style>

</style>
<header>
  <h1>Hi, I'm Alex! 🤖</h1>
  <nav><a href="#">Home</a><a href="#">Hobbies</a><a href="#">Contact</a></nav>
</header>
<main>
  <h2>My hobbies</h2>
  <div class="cards">
    <div class="card"><h3>🤖 Robots</h3><p>Plant-watering robot.</p></div>
    <div class="card"><h3>🎨 Comics</h3><p>A space cat comic.</p></div>
    <div class="card"><h3>⚽ Football</h3><p>Left wing.</p></div>
  </div>
</main>
<footer>Made by Alex with HTML and CSS</footer>
--- tests
test("The body is set up", () => { const s = getComputedStyle(document.body); expect([s.margin, s.backgroundColor]).toEqual(["0px", "rgb(253, 246, 227)"]); check(s.fontFamily.toLowerCase().includes("arial"), "font-family: Arial, sans-serif;"); });
test("The header is a tomato flex row", () => { const s = getComputedStyle(find("header")); expect([s.backgroundColor, s.color, s.padding, s.display, s.justifyContent, s.alignItems]).toEqual(["rgb(255, 99, 71)", "rgb(255, 255, 255)", "20px", "flex", "space-between", "center"]); });
test("The nav and its links are styled", () => { const n = getComputedStyle(find("nav")), a = getComputedStyle(find("nav a")); expect([n.display, n.columnGap, a.color, a.textDecorationLine]).toEqual(["flex", "15px", "rgb(255, 255, 255)", "none"]); });
test("main is a centred column", () => { const s = getComputedStyle(find("main")); expect([s.maxWidth, s.padding]).toEqual(["900px", "20px"]); check(/margin:\s*0\s+auto/.test(source()), "main { margin: 0 auto; }"); });
test("The cards are a 3-column grid of white, rounded boxes", () => { const g = getComputedStyle(find(".cards")), c = getComputedStyle(find(".card")); expect([g.display, g.gridTemplateColumns.split(" ").length, g.columnGap, c.backgroundColor, c.padding, c.borderTopLeftRadius]).toEqual(["grid", 3, "15px", "rgb(255, 255, 255)", "15px", "12px"]); });
test("The footer is dark and centred", () => { const s = getComputedStyle(find("footer")); expect([s.backgroundColor, s.color, s.textAlign, s.padding]).toEqual(["rgb(51, 51, 51)", "rgb(255, 255, 255)", "center", "15px"]); });
test("On phones the header stacks and the cards are one column", () => expect([(mediaRule("max-width: 600px", "header") || {}).flexDirection, (mediaRule("max-width: 600px", ".cards") || {}).gridTemplateColumns]).toEqual(["column", "1fr"]));
--- hint
Look at "The whole thing" in the lesson. Write one rule at a time, and press **Show my page** after each.
--- solution
<style>
  body { margin: 0; font-family: Arial, sans-serif; background: #fdf6e3; }
  header { background: tomato; color: white; padding: 20px; display: flex; justify-content: space-between; align-items: center; }
  nav { display: flex; gap: 15px; }
  nav a { color: white; text-decoration: none; }
  main { max-width: 900px; margin: 0 auto; padding: 20px; }
  .cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 15px; }
  .card { background: white; padding: 15px; border-radius: 12px; }
  footer { background: #333; color: white; text-align: center; padding: 15px; }
  @media (max-width: 600px) {
    header { flex-direction: column; }
    .cards { grid-template-columns: 1fr; }
  }
</style>
<header>
  <h1>Hi, I'm Alex! 🤖</h1>
  <nav><a href="#">Home</a><a href="#">Hobbies</a><a href="#">Contact</a></nav>
</header>
<main>
  <h2>My hobbies</h2>
  <div class="cards">
    <div class="card"><h3>🤖 Robots</h3><p>Plant-watering robot.</p></div>
    <div class="card"><h3>🎨 Comics</h3><p>A space cat comic.</p></div>
    <div class="card"><h3>⚽ Football</h3><p>Left wing.</p></div>
  </div>
</main>
<footer>Made by Alex with HTML and CSS</footer>
```
