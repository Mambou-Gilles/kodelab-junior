---
number: 18
title: "What Next: CSS Superpowers"
tagline: Next-level tools to keep growing your skills.
status: full
minutes: 40
---

The card shows the robot pouring paint from a jar labelled `--main-color` all over a page, inspecting a website with a magnifying glass, opening a toolbox of popular CSS tools, and flying off like a superhero to practise. You've finished the CSS course! This last lesson gives you a few **superpowers** that professionals use every day, and shows you where to go next.

## You did it!

Look how much you can do now:

| Stage | You learned |
| --- | --- |
| Getting started | rules, selectors, colours, fonts, the cascade |
| Boxes and space | the box model, sizes and units, borders and shadows, display |
| Layout | flexbox, grid, position, responsive design |
| Polish | hover effects, transitions, animations, a full website |

That's the same CSS that real websites are built with.

```quiz
--- kind
choice
--- question
Which of these did you learn in the CSS course?
--- right
Selectors, the box model, flexbox, grid and animations
--- wrong
Only colour names
How to write HTML tags
```

```quiz
--- kind
choice
--- question
What is the best way to keep your CSS skills?
--- right
Style small projects of your own
--- wrong
Read about CSS once
Only copy code
```

## Superpower 1: CSS variables

Imagine your website uses `tomato` in 20 places, and you want to change it to purple. You'd have to find all 20. **CSS variables** (also called *custom properties*) let you store a value **once** and use it everywhere.

This is the card's example:

```html run
<style>
  :root { --main: tomato; }
  h1 { color: var(--main); }
  button { background: var(--main); color: white; border: none; padding: 8px 16px; }
  .box { border: 3px solid var(--main); padding: 10px; }
</style>
<h1>My Site</h1>
<button>Click me</button>
<div class="box">A box with a border</div>
```

Now change `tomato` to `purple` in the first line in your head: **everything** changes at once.

| Part | Means |
| --- | --- |
| `:root` | the very top of the page (the `<html>` element), so every element can see the variable |
| `--main` | the variable's name: it must start with **two dashes** |
| `var(--main)` | "use the value of `--main` here" |

You can store any value: colours, sizes, fonts, shadows…

```html run
<style>
  :root {
    --main-color: mediumseagreen;
    --radius: 12px;
    --space: 16px;
    --font: Georgia, serif;
  }
  body { font-family: var(--font); }
  .card { background: var(--main-color); color: white; padding: var(--space); border-radius: var(--radius); margin-bottom: var(--space); }
</style>
<div class="card">Same look...</div>
<div class="card">...everywhere, from one place</div>
```

```try
--- lang
html
--- title
Your colour variable
--- steps
1. In `:root`, make a variable `--brand` set to `royalblue`.
2. Use it for the `h1` colour and the `button` background.
--- starter
<style>
  button { color: white; border: none; padding: 8px 16px; }

</style>
<h1>Robot Club</h1>
<button>Join</button>
--- tests
test("There's a --brand variable set to royalblue", () => expect(getComputedStyle(document.documentElement).getPropertyValue("--brand").trim()).toBe("royalblue"));
test("The heading and button use it", () => { expect(getComputedStyle(find("h1")).color).toBe("rgb(65, 105, 225)"); expect(getComputedStyle(find("button")).backgroundColor).toBe("rgb(65, 105, 225)"); });
test("You used var(--brand)", () => check((source().match(/var\(\s*--brand\s*\)/g) || []).length >= 2, "Use var(--brand) in both rules."));
--- hint
`:root { --brand: royalblue; }` then `h1 { color: var(--brand); }`
--- solution
<style>
  button { color: white; border: none; padding: 8px 16px; }
  :root { --brand: royalblue; }
  h1 { color: var(--brand); }
  button { background: var(--brand); }
</style>
<h1>Robot Club</h1>
<button>Join</button>
```

```quiz
--- kind
fill
--- question
Fill in how you use the variable.
--- code
:root { --brand: tomato; }
h1 { color: ___(--brand); }
--- right
`var`
--- wrong
`use`
`get`
```

## Dark mode with variables

Variables can be **changed** for part of a page. Change them inside a class, and everything using them updates. That's how many websites make a "dark mode":

```html run
<style>
  :root { --bg: white; --text: #222; --card: #f2f2f2; }
  .dark { --bg: #1d2433; --text: #f2f2f2; --card: #2e3a50; }
  .page { background: var(--bg); color: var(--text); padding: 15px; margin-bottom: 10px; }
  .card { background: var(--card); padding: 10px; border-radius: 8px; }
</style>
<div class="page"><div class="card">☀️ Light mode</div></div>
<div class="page dark"><div class="card">🌙 Dark mode: same CSS, different variables</div></div>
```

With JavaScript (JavaScript Topic 15), a button can switch the `dark` class on and off.

```quiz
--- kind
choice
--- question
How do variables help with dark mode?
--- right
Change a few variables, and every colour that uses them changes
--- wrong
Variables make pages dark by themselves
You must rewrite every rule
```

```quiz
--- kind
choice
--- question
Which media query notices that someone uses dark mode?
--- right
`@media (prefers-color-scheme: dark)`
--- wrong
`@media (dark: yes)`
`@media (night)`
```

## A bonus: `calc()`

`calc()` does maths in CSS, and it can mix different units:

```html run
<style>
  .bar { width: calc(100% - 40px); background: gold; padding: 10px; }
  :root { --gap: 10px; }
  .double { margin-top: calc(var(--gap) * 2); background: lightblue; padding: 10px; }
</style>
<div class="bar">100% wide, minus 40px</div>
<div class="double">Margin = the gap × 2</div>
```

Spaces around `+` and `-` are required: `calc(100% - 40px)`, not `calc(100%-40px)`.

```quiz
--- kind
choice
--- question
What does `width: calc(100% - 40px);` mean?
--- right
The full width minus 40 pixels
--- wrong
60 pixels
100 pixels then 40 pixels
```

```quiz
--- kind
choice
--- question
Can `calc()` mix units, like `%` and `px`?
--- right
Yes
--- wrong
No
Only `px` with `px`
```

## Superpower 2: DevTools for CSS

Every browser has **Developer Tools** built in. They're a CSS superpower:

1. Right-click anything on a web page and choose **Inspect** (or press F12).
2. The **Elements** panel shows the HTML. Click an element.
3. The **Styles** panel shows every CSS rule for it. Crossed-out styles **lost** the cascade (Topic 5).
4. Click a value and **change it live**: colours, sizes, anything. Tick boxes switch styles on and off.
5. The **box model** diagram shows the content, padding, border and margin (Topic 6).

Changes in DevTools are only temporary: they disappear when you refresh. That makes it the perfect place to experiment safely, even on big websites. When you like a change, copy it into your own CSS.

```quiz
--- kind
choice
--- question
What can you do in DevTools' Styles panel?
--- right
Try CSS changes live, before putting them in your file
--- wrong
Save files to the internet
Change other people's websites for good
```

```quiz
--- kind
choice
--- question
Do changes you make in DevTools stay after a refresh?
--- right
No: copy them into your CSS file to keep them
--- wrong
Yes, forever
Only on Fridays
```

## Superpower 3: tools that build on CSS

When websites get big, developers often use tools that make writing CSS faster:

| Tool | What it is |
| --- | --- |
| **Sass** | CSS with extra features, like nesting rules inside each other. It turns into normal CSS. |
| **Tailwind CSS** | lots of tiny ready-made classes, like `p-4` or `text-center`, that you add right in your HTML |
| **Bootstrap** | ready-made styled buttons, menus and grids |

All of them are built on the CSS you now know. If you understand CSS, you'll pick any of them up quickly. Without CSS, they're confusing. Learn the basics first (you just did!), then try one if you're curious.

```quiz
--- kind
choice
--- question
What is Tailwind?
--- right
A CSS tool that gives you ready-made classes
--- wrong
A new browser
A kind of HTML tag
```

```quiz
--- kind
choice
--- question
Should you learn plain CSS before tools like Tailwind or Sass?
--- right
Yes: the tools are built on CSS
--- wrong
No, plain CSS is useless
It doesn't matter at all
```

## Superpower 4: keep practising

The best way to get better is to **build things**:

- **Copy a design you like.** Pick a simple page from a website you use, and try to rebuild its look.
- **Make one small thing a day:** a button, a card, a menu.
- **Style your HTML Topic 14 website** and keep improving it.
- **Try CSS challenges:** search for "CSS daily challenge" ideas, and draw shapes or icons with only CSS.
- **Mix with JavaScript** (our JavaScript course) to make your pages interactive.

```quiz
--- kind
choice
--- question
Which is a fun way to practise CSS?
--- right
Copy the layout of a site you like, using your own code
--- wrong
Never open the editor
Only read the course again
```

```quiz
--- kind
choice
--- question
Which game helps you practise flexbox?
--- right
Flexbox Froggy
--- wrong
Chess
Tetris
```

## Common mistakes

**1. One dash.** Variable names need **two**: `--main`, not `-main`.

**2. Forgetting `var()`.** `color: --main;` doesn't work. Write `color: var(--main);`.

**3. Defining variables in the wrong place.** Put shared ones on `:root` so every element can use them.

**4. No spaces in `calc()`.** `calc(100%-20px)` is ignored. Write `calc(100% - 20px)`.

**5. Jumping to frameworks too soon.** They're easier when you know plain CSS well.

```quiz
--- kind
choice
--- question
Why doesn't `color: var(brand);` work?
--- right
The variable name needs its two dashes: `var(--brand)`
--- wrong
`var` is not CSS
Colours can't use variables
```

## Recap

- CSS variables: define with `--name: value;` (usually on `:root`), use with `var(--name)`.
- Change variables in a class for themes like dark mode.
- `calc()` does maths with mixed units.
- DevTools let you inspect and test CSS live on any page.
- Sass, Tailwind and Bootstrap build on CSS; learn CSS first.
- Keep building things!

```exercise
--- lang
html
--- title
The card's variable
--- case
Try CSS variables like on the card: write `:root { --main: tomato; }` and `h1 { color: var(--main); }`.
--- steps
1. Copy the card's example: `:root { --main: tomato; }` and `h1 { color: var(--main); }`.
--- starter
<style>

</style>
<h1>Superpowers!</h1>
--- tests
test("--main is tomato", () => expect(getComputedStyle(document.documentElement).getPropertyValue("--main").trim()).toBe("tomato"));
test("The heading uses it", () => { expect(getComputedStyle(find("h1")).color).toBe("rgb(255, 99, 71)"); check(/var\(\s*--main\s*\)/.test(source()), "Use var(--main)."); });
--- hint
It's the card's quick code example.
--- solution
<style>
  :root { --main: tomato; }
  h1 { color: var(--main); }
</style>
<h1>Superpowers!</h1>
```

```exercise
--- lang
html
--- title
Change one, change all
--- case
Everything on this page uses `--main`. Make the whole page purple by changing **one** word: the variable's value, to `purple`.
--- prompt
Everything uses `--main`. Make the whole page purple by changing **one** word.
--- steps
1. Change the variable's value to `purple`.
--- starter
<style>
  :root { --main: tomato; }
  h1 { color: var(--main); }
  button { background: var(--main); color: white; border: none; padding: 8px; }
  .box { border: 3px solid var(--main); }
</style>
<h1>Title</h1>
<button>Button</button>
<div class="box">Box</div>
--- tests
test("Everything is purple", () => expect([getComputedStyle(find("h1")).color, getComputedStyle(find("button")).backgroundColor, getComputedStyle(find(".box")).borderTopColor]).toEqual(["rgb(128, 0, 128)", "rgb(128, 0, 128)", "rgb(128, 0, 128)"]));
test("You only changed the variable", () => check((source().match(/purple/g) || []).length === 1, "Only change the value in :root."));
--- hint
`:root { --main: purple; }`
--- solution
<style>
  :root { --main: purple; }
  h1 { color: var(--main); }
  button { background: var(--main); color: white; border: none; padding: 8px; }
  .box { border: 3px solid var(--main); }
</style>
<h1>Title</h1>
<button>Button</button>
<div class="box">Box</div>
```

```exercise
--- lang
html
--- title
Fix the variable
--- case
The variable isn't working because of two mistakes in how it's written or used. Fix them so the paragraph is `teal`.
--- prompt
The variable isn't working. There are two mistakes.
--- steps
1. Fix them so the paragraph is `teal`.
--- starter
<style>
  :root { -accent: teal; }
  p { color: --accent; }
</style>
<p>Teal text</p>
--- tests
test("The paragraph is teal", () => expect(getComputedStyle(find("p")).color).toBe("rgb(0, 128, 128)"));
test("You used a variable", () => check(/var\(\s*--accent\s*\)/.test(source()), "Use var(--accent)."));
--- hint
Variable names need two dashes, and you use them with `var()`.
--- solution
<style>
  :root { --accent: teal; }
  p { color: var(--accent); }
</style>
<p>Teal text</p>
```

```exercise
--- lang
html
--- title
Spacing variable
--- case
Keep spacing the same everywhere with a variable. In `:root`, set `--space` to `20px`, and use it for both the `padding` **and** the `margin-bottom` of `.card`.
--- steps
1. In `:root`, make `--space` set to `20px`.
2. Use it for the `padding` **and** `margin-bottom` of `.card`.
--- starter
<style>
  .card { background: lavender; }

</style>
<div class="card">One</div>
<div class="card">Two</div>
--- tests
test("--space is 20px", () => expect(getComputedStyle(document.documentElement).getPropertyValue("--space").trim()).toBe("20px"));
test("Cards use it for padding and margin", () => { const s = getComputedStyle(find(".card")); expect([s.padding, s.marginBottom]).toEqual(["20px", "20px"]); check((source().match(/var\(\s*--space\s*\)/g) || []).length >= 2, "Use var(--space) twice."); });
--- hint
`padding: var(--space); margin-bottom: var(--space);`
--- solution
<style>
  .card { background: lavender; }
  :root { --space: 20px; }
  .card {
    padding: var(--space);
    margin-bottom: var(--space);
  }
</style>
<div class="card">One</div>
<div class="card">Two</div>
```

```exercise
--- lang
html
--- title
Dark mode
--- case
Add dark mode. The light colours are set on `:root`; add a `.dark` rule that changes `--bg` to `#1d2433` and `--text` to `white`.
--- steps
1. The light colours are set on `:root`. Add a `.dark` rule that changes `--bg` to `#1d2433` and `--text` to `white`.
--- starter
<style>
  :root { --bg: white; --text: #222; }
  .page { background: var(--bg); color: var(--text); padding: 15px; }

</style>
<div class="page">Light</div>
<div class="page dark">Dark</div>
--- tests
test("The dark page has a dark background and white text", () => { const s = getComputedStyle(find(".dark")); expect([s.backgroundColor, s.color]).toEqual(["rgb(29, 36, 51)", "rgb(255, 255, 255)"]); });
test("The light page is still light", () => expect(getComputedStyle(find(".page")).backgroundColor).toBe("rgb(255, 255, 255)"));
--- hint
`.dark { --bg: #1d2433; --text: white; }`
--- solution
<style>
  :root { --bg: white; --text: #222; }
  .page { background: var(--bg); color: var(--text); padding: 15px; }
  .dark {
    --bg: #1d2433;
    --text: white;
  }
</style>
<div class="page">Light</div>
<div class="page dark">Dark</div>
```

```exercise
--- lang
html
--- title
Calc width
--- case
A progress bar should leave room for a 50px label. Make `.bar` `calc(100% - 50px)` wide.
--- steps
1. Make `.bar` `calc(100% - 50px)` wide.
--- starter
<style>
  .box { width: 400px; }
  .bar { background: gold; }

</style>
<div class="box"><div class="bar">Almost full</div></div>
--- tests
test("The bar is 350px (400px minus 50px)", () => expect(find(".bar").getBoundingClientRect().width).toBe(350));
test("You used calc()", () => check(/calc\(\s*100%\s+-\s+50px\s*\)/.test(source()), "Write width: calc(100% - 50px);"));
--- hint
Spaces around the minus: `calc(100% - 50px)`.
--- solution
<style>
  .box { width: 400px; }
  .bar { background: gold; }
  .bar { width: calc(100% - 50px); }
</style>
<div class="box"><div class="bar">Almost full</div></div>
```

```exercise
--- lang
html
--- title
Fix the calc
--- case
This width is ignored, because `calc()` needs spaces around the minus sign. Fix it so the box is `100% - 20px` wide.
--- prompt
This width is ignored.
--- steps
1. Fix the `calc()` so the box is `100% - 20px` wide.
--- starter
<style>
  .wrap { width: 300px; }
  .inner { width: calc(100%-20px); background: lightgreen; }
</style>
<div class="wrap"><div class="inner">Inner</div></div>
--- tests
test("The inner box is 280px", () => expect(find(".inner").getBoundingClientRect().width).toBe(280));
--- hint
`calc()` needs spaces around `-`.
--- solution
<style>
  .wrap { width: 300px; }
  .inner { width: calc(100% - 20px); background: lightgreen; }
</style>
<div class="wrap"><div class="inner">Inner</div></div>
```

```exercise
--- lang
html
--- title
Theme kit
--- case
Make a theme kit. In `:root`, define `--main: mediumseagreen;`, `--radius: 10px;` and `--font: Verdana, sans-serif;`. The `body` uses `var(--font)`, and `.btn` uses `var(--main)` for its background and `var(--radius)` for its corners.
--- steps
1. In `:root`, define `--main: mediumseagreen;`, `--radius: 10px;` and `--font: Verdana, sans-serif;`.
2. `body`: font `var(--font)`.
3. `.btn`: background `var(--main)` and corners `var(--radius)`.
--- starter
<style>
  .btn { color: white; border: none; padding: 10px 18px; }

</style>
<button class="btn">Save</button>
--- tests
test("The variables are defined", () => { const r = getComputedStyle(document.documentElement); expect([r.getPropertyValue("--main").trim(), r.getPropertyValue("--radius").trim()]).toEqual(["mediumseagreen", "10px"]); check(r.getPropertyValue("--font").toLowerCase().includes("verdana"), "--font: Verdana, sans-serif;"); });
test("The button uses them", () => { const s = getComputedStyle(find(".btn")); expect([s.backgroundColor, s.borderTopLeftRadius]).toEqual(["rgb(60, 179, 113)", "10px"]); });
test("The page uses the font variable", () => check(getComputedStyle(document.body).fontFamily.toLowerCase().includes("verdana") && /var\(\s*--font\s*\)/.test(source()), "body { font-family: var(--font); }"));
--- hint
Three variables in `:root`, then use each one with `var()`.
--- solution
<style>
  .btn { color: white; border: none; padding: 10px 18px; }
  :root {
    --main: mediumseagreen;
    --radius: 10px;
    --font: Verdana, sans-serif;
  }
  body { font-family: var(--font); }
  .btn {
    background: var(--main);
    border-radius: var(--radius);
  }
</style>
<button class="btn">Save</button>
```

```exercise
--- lang
html
--- title
Review: fix everything
--- case
This card has one mistake from each part of the course. Fix the spelling so the text is `navy`, fix the border so it shows (`2px solid`), and fix the selector so the button sits in the card's top-right corner.
--- prompt
This card has one mistake from each part of the course.
--- steps
1. Fix the spelling so the text is `navy`.
2. Fix the border so it shows (`2px solid`).
3. Fix the selector so the button is in the card's top-right corner.
--- starter
<style>
  .card { position: relative; width: 220px; padding: 20px; colour: navy; border: 2px navy; }
  close { position: absolute; top: 5px; right: 5px; }
</style>
<div class="card">
  <button class="close">✖</button>
  <p>Almost done!</p>
</div>
--- tests
test("The text is navy", () => expect(getComputedStyle(find(".card")).color).toBe("rgb(0, 0, 128)"));
test("The border is 2px solid", () => { const s = getComputedStyle(find(".card")); expect([s.borderTopWidth, s.borderTopStyle]).toEqual(["2px", "solid"]); });
test("The close button is in the top-right corner", () => { const c = find(".card").getBoundingClientRect(), b = find(".close").getBoundingClientRect(); expect([Math.round(b.top - c.top), Math.round(c.right - b.right)]).toEqual([7, 7]); });
--- hint
`color`, `border: 2px solid navy;` and `.close` (with a dot).
--- solution
<style>
  .card { position: relative; width: 220px; padding: 20px; color: navy; border: 2px solid navy; }
  .close { position: absolute; top: 5px; right: 5px; }
</style>
<div class="card">
  <button class="close">✖</button>
  <p>Almost done!</p>
</div>
```

```exercise
--- lang
html
--- title
Final challenge: a themed profile card
--- case
Build a themed profile card. `:root` has `--main: tomato;`, `--bg: #fdf6e3;` and `--radius: 16px;`. The `body` uses `var(--bg)` and the font `Arial, sans-serif`. `.profile` is white with `20px` padding, `var(--radius)` corners, the shadow `0 4px 12px rgba(0, 0, 0, 0.15)`, and is flex with `align-items: center` and a `15px` gap. `.profile img` is an `80px` circle with a `3px solid` border in `var(--main)`. `.profile h2` is `var(--main)` with no margin. `.profile` has `transition: transform 0.2s`, and on `.profile:hover` it uses `transform: translateY(-4px)`.
--- steps
1. `:root`: `--main: tomato;`, `--bg: #fdf6e3;`, `--radius: 16px;`.
2. `body`: background `var(--bg)`, font `Arial, sans-serif`.
3. `.profile`: white, `20px` padding, corners `var(--radius)`, a shadow `0 4px 12px rgba(0, 0, 0, 0.15)`, flex with `align-items: center` and a `15px` gap.
4. `.profile img`: `80px` circle with a `3px solid` border in `var(--main)`.
5. `.profile h2`: colour `var(--main)`, no margin.
6. `.profile:hover`: `transform: translateY(-4px)`, and `.profile` has `transition: transform 0.2s`.
--- starter
<style>

</style>
<div class="profile">
  <img src="me.png" alt="Me">
  <div>
    <h2>Alex</h2>
    <p>HTML ✅ CSS ✅ JavaScript next!</p>
  </div>
</div>
--- tests
test("The theme variables are on :root", () => { const r = getComputedStyle(document.documentElement); expect([r.getPropertyValue("--main").trim(), r.getPropertyValue("--bg").trim(), r.getPropertyValue("--radius").trim()]).toEqual(["tomato", "#fdf6e3", "16px"]); });
test("The page uses the background and Arial", () => { const s = getComputedStyle(document.body); expect(s.backgroundColor).toBe("rgb(253, 246, 227)"); check(s.fontFamily.toLowerCase().includes("arial"), "font-family: Arial, sans-serif;"); });
test("The profile is a white, rounded, shadowed flex row", () => { const s = getComputedStyle(find(".profile")); expect([s.backgroundColor, s.padding, s.borderTopLeftRadius, s.display, s.alignItems, s.columnGap]).toEqual(["rgb(255, 255, 255)", "20px", "16px", "flex", "center", "15px"]); check(s.boxShadow.includes("0px 4px 12px"), "box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);"); });
test("The picture is an 80px tomato-bordered circle", () => { const s = getComputedStyle(find(".profile img")); expect([s.width, s.height, s.borderTopLeftRadius, s.borderTopStyle, s.borderTopColor]).toEqual(["80px", "80px", "50%", "solid", "rgb(255, 99, 71)"]); });
test("The name is tomato with no margin", () => { const s = getComputedStyle(find(".profile h2")); expect([s.color, s.marginTop, s.marginBottom]).toEqual(["rgb(255, 99, 71)", "0px", "0px"]); });
test("The card lifts smoothly on hover", () => { expect(getComputedStyle(find(".profile")).transitionDuration).toBe("0.2s"); expect((cssRule(".profile:hover") || {}).transform).toBe("translateY(-4px)"); });
test("You used the variables", () => check((source().match(/var\(\s*--main\s*\)/g) || []).length >= 2 && /var\(\s*--bg\s*\)/.test(source()) && /var\(\s*--radius\s*\)/.test(source()), "Use var(--main), var(--bg) and var(--radius)."));
--- hint
Build it one rule at a time: `:root`, `body`, `.profile`, `.profile img`, `.profile h2`, `.profile:hover`.
--- solution
<style>
  :root {
    --main: tomato;
    --bg: #fdf6e3;
    --radius: 16px;
  }
  body {
    background: var(--bg);
    font-family: Arial, sans-serif;
  }
  .profile {
    background: white;
    padding: 20px;
    border-radius: var(--radius);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    display: flex;
    align-items: center;
    gap: 15px;
    transition: transform 0.2s;
  }
  .profile img {
    width: 80px;
    height: 80px;
    border-radius: 50%;
    border: 3px solid var(--main);
  }
  .profile h2 {
    color: var(--main);
    margin: 0;
  }
  .profile:hover { transform: translateY(-4px); }
</style>
<div class="profile">
  <img src="me.png" alt="Me">
  <div>
    <h2>Alex</h2>
    <p>HTML ✅ CSS ✅ JavaScript next!</p>
  </div>
</div>
```
