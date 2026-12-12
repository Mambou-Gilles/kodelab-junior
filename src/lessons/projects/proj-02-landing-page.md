---
number: 2
title: Landing Page
tagline: A shop website that makes people say wow, and works on phones too.
status: full
minutes: 75
---

A **landing page** is the first page people see for a product: big, bold and clear. You'll build one for a pretend shop, **Robot Pet Shop**, using everything from the CSS course: flexbox, grid, a phone layout and hover effects.

## What you'll build

| Part | What it shows |
| --- | --- |
| **Header** | The shop name on the left, a menu on the right |
| **Hero** | A big, bright section with a headline and a "Get yours!" button |
| **Features** | Three boxes side by side (flexbox) |
| **Reviews** | Customer reviews in a grid |
| **Phone layout** | On small screens, everything stacks in one column |
| **Hover** | Buttons and boxes react to the mouse |

## How it works

Same as Project 1: open the **Build** tab, work through the milestones, and your code carries on from one to the next. The dot shows which file to work in. Remember: press **Show my page** often.

## Skills you'll use

| Skill | Where you learned it |
| --- | --- |
| `<header>`, `<nav>`, `<section>` | [HTML Topic 10](#html-10-page-layout) |
| `class` and `id` | [HTML Topic 9](#html-09-div-span-class-id) |
| Padding and margin | [CSS Topic 6](#css-06-box-model) |
| Flexbox | [CSS Topics 10 and 11](#css-10-flexbox-basics) |
| Grid | [CSS Topic 12](#css-12-grid) |
| `@media` for phones | [CSS Topic 14](#css-14-responsive) |
| `:hover` and `transition` | [CSS Topic 15](#css-15-hover-transitions) |

## Plan before you code

Big pages are easier when you build them **top to bottom, one section at a time**: header, hero, features, reviews. Style each section right after you write its HTML, then check it with **Show my page**.

## Make it your own

- Sell something else: a space hotel, a magic pencil, your own app.
- Add a "Prices" section with three price boxes.
- Add a CSS animation to the hero heading (CSS Topic 16).

```files
--- html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Robot Pet Shop</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>


  <script src="app.js"></script>
</body>
</html>
--- css
/* Your styles go here */
--- js
// No JavaScript in this project.
```

```exercise
--- title
Header and menu
--- file
html
--- steps
1. In **index.html**, inside `<body>`, add a `<header>`.
2. Inside it: an `<h1 class="logo">` with the shop name, and a `<nav>` with **three** links: `#features`, `#reviews` and `#buy`.
3. In **style.css**, make the `header` a flex container: `display: flex`, `justify-content: space-between` and `align-items: center`. Give it a dark `background-color` and white text.
4. Style `nav a` so the links are white, with some `margin-left`.
--- tests
test("There is a header with the shop name in an h1 with class logo", () => check(find("header h1.logo") && textOf("header h1.logo").length > 0, "Add <h1 class=\"logo\">...</h1> inside <header>"));
test("The menu has links to #features, #reviews and #buy", () => { const h = findAll("header nav a").map((a) => a.getAttribute("href")); check(["#features", "#reviews", "#buy"].every((x) => h.includes(x)), "Add three links in <nav>: #features, #reviews and #buy"); });
test("The header is a flex container with space between", () => { const s = getComputedStyle(find("header")); check(s.display === "flex" && s.justifyContent === "space-between", "header { display: flex; justify-content: space-between; }"); });
test("The logo and the menu are on the same row", () => { const a = find(".logo").getBoundingClientRect(), b = find("header nav").getBoundingClientRect(); check(b.left >= a.right - 1 && Math.abs((a.top + a.bottom) / 2 - (b.top + b.bottom) / 2) < 30, "Use display: flex on the header so they sit side by side"); });
--- hint
`justify-content: space-between` pushes the logo to the left and the menu to the right.
--- solution_html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Robot Pet Shop</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header>
    <h1 class="logo">🤖 Robot Pet Shop</h1>
    <nav>
      <a href="#features">Features</a>
      <a href="#reviews">Reviews</a>
      <a href="#buy">Buy</a>
    </nav>
  </header>

  <script src="app.js"></script>
</body>
</html>
--- solution_css
body {
  font-family: Arial, sans-serif;
  margin: 0;
}

header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 24px;
  background-color: #1d2433;
  color: white;
}

nav a {
  color: white;
  margin-left: 16px;
  text-decoration: none;
}
```

```exercise
--- title
The hero section
--- file
html
--- steps
1. Under the header, add `<section class="hero" id="buy">`.
2. Inside: an `<h2>` headline, a `<p>` that sells the product, and a link styled as a button: `<a class="button" href="#features">Get yours!</a>`.
3. In **style.css**, give `.hero` `text-align: center`, a bright `background-color` and lots of padding (at least `40px` at the top).
4. Style `.button`: a `background-color`, white text, padding, `border-radius` and `text-decoration: none`.
--- tests
test("There is a hero section with an h2, a paragraph and a button link", () => check(find("section.hero h2") && find("section.hero p") && find("section.hero a.button"), "Add <section class=\"hero\"> with <h2>, <p> and <a class=\"button\">"));
test("The hero text is centred", () => expect(getComputedStyle(find(".hero")).textAlign).toBe("center"));
test("The hero has big padding (40px or more at the top)", () => check(parseFloat(getComputedStyle(find(".hero")).paddingTop) >= 40, ".hero { padding: 60px 24px; }"));
test("The button has a colour, round corners and no underline", () => { const s = getComputedStyle(find(".button")); check(s.backgroundColor !== "rgba(0, 0, 0, 0)" && parseFloat(s.borderTopLeftRadius) > 0 && s.textDecorationLine === "none", "Give .button a background-color, border-radius and text-decoration: none"); });
--- hint
A link becomes a "button" just with CSS: background colour, padding, round corners, no underline.
--- solution_html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Robot Pet Shop</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header>
    <h1 class="logo">🤖 Robot Pet Shop</h1>
    <nav>
      <a href="#features">Features</a>
      <a href="#reviews">Reviews</a>
      <a href="#buy">Buy</a>
    </nav>
  </header>

  <section class="hero" id="buy">
    <h2>A robot pet that never needs a walk!</h2>
    <p>Friendly, smart and always charged. Meet your new best friend.</p>
    <a class="button" href="#features">Get yours!</a>
  </section>

  <script src="app.js"></script>
</body>
</html>
--- solution_css
body {
  font-family: Arial, sans-serif;
  margin: 0;
}

header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 24px;
  background-color: #1d2433;
  color: white;
}

nav a {
  color: white;
  margin-left: 16px;
  text-decoration: none;
}

.hero {
  text-align: center;
  padding: 60px 24px;
  background-color: #ffe27a;
}

.button {
  display: inline-block;
  background-color: tomato;
  color: white;
  padding: 12px 24px;
  border-radius: 8px;
  text-decoration: none;
}
```

```exercise
--- title
Three feature boxes
--- file
html
--- steps
1. Under the hero, add `<section id="features">` with an `<h2>`.
2. Inside it, a `<div class="features">` holding **three** `<div class="feature">` boxes. Each box gets an `<h3>` and a `<p>`.
3. In **style.css**, make `.features` a flex container with a `gap`.
4. Give each `.feature` `flex: 1` (so they share the space equally), padding, round corners and a background colour.
--- tests
test("There are 3 feature boxes inside .features", () => expect(findAll(".features .feature").length).toBe(3));
test("Each feature has an h3 and a paragraph", () => check(findAll(".feature").every((f) => f.querySelector("h3") && f.querySelector("p")), "Give every .feature an <h3> and a <p>"));
test(".features is a flex container with a gap", () => { const s = getComputedStyle(find(".features")); check(s.display === "flex" && parseFloat(s.columnGap) > 0, ".features { display: flex; gap: 16px; }"); });
test("The three boxes sit side by side", () => { const t = findAll(".feature").map((f) => Math.round(f.getBoundingClientRect().top)); check(t.length === 3 && t[0] === t[1] && t[1] === t[2], "Use display: flex on .features"); });
test("The boxes have padding and round corners", () => { const s = getComputedStyle(find(".feature")); check(parseFloat(s.paddingTop) > 0 && parseFloat(s.borderTopLeftRadius) > 0, "Add padding and border-radius to .feature"); });
--- hint
`display: flex` goes on the **parent** (`.features`), not on each box.
--- solution_html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Robot Pet Shop</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header>
    <h1 class="logo">🤖 Robot Pet Shop</h1>
    <nav>
      <a href="#features">Features</a>
      <a href="#reviews">Reviews</a>
      <a href="#buy">Buy</a>
    </nav>
  </header>

  <section class="hero" id="buy">
    <h2>A robot pet that never needs a walk!</h2>
    <p>Friendly, smart and always charged. Meet your new best friend.</p>
    <a class="button" href="#features">Get yours!</a>
  </section>

  <section id="features">
    <h2>Why you'll love it</h2>
    <div class="features">
      <div class="feature">
        <h3>🧠 Smart</h3>
        <p>Learns 100 tricks and remembers your name.</p>
      </div>
      <div class="feature">
        <h3>😊 Friendly</h3>
        <p>Wags its metal tail when you come home.</p>
      </div>
      <div class="feature">
        <h3>✨ No mess</h3>
        <p>No fur, no food, no muddy paws.</p>
      </div>
    </div>
  </section>

  <script src="app.js"></script>
</body>
</html>
--- solution_css
body {
  font-family: Arial, sans-serif;
  margin: 0;
}

header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 24px;
  background-color: #1d2433;
  color: white;
}

nav a {
  color: white;
  margin-left: 16px;
  text-decoration: none;
}

.hero {
  text-align: center;
  padding: 60px 24px;
  background-color: #ffe27a;
}

.button {
  display: inline-block;
  background-color: tomato;
  color: white;
  padding: 12px 24px;
  border-radius: 8px;
  text-decoration: none;
}

#features, #reviews {
  padding: 24px;
  text-align: center;
}

.features {
  display: flex;
  gap: 16px;
}

.feature {
  flex: 1;
  padding: 16px;
  border-radius: 12px;
  background-color: #e8f8f2;
}
```

```exercise
--- title
Reviews in a grid
--- file
html
--- steps
1. Under the features, add `<section id="reviews">` with an `<h2>`.
2. Inside it, a `<div class="reviews">` with **three** `<div class="review">` boxes. Each one has a quote and a name.
3. In **style.css**, make `.reviews` a grid with **three columns** (`grid-template-columns: repeat(3, 1fr)`) and a `gap`.
4. Give `.review` a border, padding and round corners.
--- tests
test("There are at least 3 reviews inside .reviews", () => check(findAll(".reviews .review").length >= 3, "Add three <div class=\"review\"> inside <div class=\"reviews\">"));
test(".reviews is a grid", () => expect(getComputedStyle(find(".reviews")).display).toBe("grid"));
test("The grid has 3 columns", () => expect(getComputedStyle(find(".reviews")).gridTemplateColumns.split(" ").length).toBe(3));
test("Each review has a border", () => check(parseFloat(getComputedStyle(find(".review")).borderTopWidth) > 0, ".review { border: 2px solid #1d2433; }"));
--- hint
`repeat(3, 1fr)` means "three columns of equal width".
--- solution_html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Robot Pet Shop</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header>
    <h1 class="logo">🤖 Robot Pet Shop</h1>
    <nav>
      <a href="#features">Features</a>
      <a href="#reviews">Reviews</a>
      <a href="#buy">Buy</a>
    </nav>
  </header>

  <section class="hero" id="buy">
    <h2>A robot pet that never needs a walk!</h2>
    <p>Friendly, smart and always charged. Meet your new best friend.</p>
    <a class="button" href="#features">Get yours!</a>
  </section>

  <section id="features">
    <h2>Why you'll love it</h2>
    <div class="features">
      <div class="feature">
        <h3>🧠 Smart</h3>
        <p>Learns 100 tricks and remembers your name.</p>
      </div>
      <div class="feature">
        <h3>😊 Friendly</h3>
        <p>Wags its metal tail when you come home.</p>
      </div>
      <div class="feature">
        <h3>✨ No mess</h3>
        <p>No fur, no food, no muddy paws.</p>
      </div>
    </div>
  </section>

  <section id="reviews">
    <h2>What owners say</h2>
    <div class="reviews">
      <div class="review"><p>"Best pet ever!"</p><p>⭐⭐⭐⭐⭐ Ana</p></div>
      <div class="review"><p>"My robot dog plays football."</p><p>⭐⭐⭐⭐⭐ Ben</p></div>
      <div class="review"><p>"Quiet, until it sings."</p><p>⭐⭐⭐⭐ Cleo</p></div>
    </div>
  </section>

  <script src="app.js"></script>
</body>
</html>
--- solution_css
body {
  font-family: Arial, sans-serif;
  margin: 0;
}

header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 24px;
  background-color: #1d2433;
  color: white;
}

nav a {
  color: white;
  margin-left: 16px;
  text-decoration: none;
}

.hero {
  text-align: center;
  padding: 60px 24px;
  background-color: #ffe27a;
}

.button {
  display: inline-block;
  background-color: tomato;
  color: white;
  padding: 12px 24px;
  border-radius: 8px;
  text-decoration: none;
}

#features, #reviews {
  padding: 24px;
  text-align: center;
}

.features {
  display: flex;
  gap: 16px;
}

.feature {
  flex: 1;
  padding: 16px;
  border-radius: 12px;
  background-color: #e8f8f2;
}

.reviews {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.review {
  padding: 16px;
  border: 2px solid #1d2433;
  border-radius: 12px;
}
```

```exercise
--- title
Phone layout
--- file
css
--- prompt
On a phone there isn't room for three boxes side by side. Add a **media query** that stacks everything when the screen is narrow.
--- steps
1. At the end of **style.css**, add `@media (max-width: 600px) { ... }`.
2. Inside it, set `header` to `flex-direction: column`.
3. Set `.features` to `flex-direction: column`.
4. Set `.reviews` to `grid-template-columns: 1fr` (one column).
--- tests
test("On small screens, the header stacks in a column", () => expect(mediaRule("max-width: 600px", "header")?.flexDirection).toBe("column"));
test("On small screens, the features stack in a column", () => expect(mediaRule("max-width: 600px", ".features")?.flexDirection).toBe("column"));
test("On small screens, the reviews use one column", () => expect(mediaRule("max-width: 600px", ".reviews")?.gridTemplateColumns).toBe("1fr"));
--- hint
Everything for small screens goes **inside** the `@media (max-width: 600px) { }` braces.
--- solution_css
body {
  font-family: Arial, sans-serif;
  margin: 0;
}

header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 24px;
  background-color: #1d2433;
  color: white;
}

nav a {
  color: white;
  margin-left: 16px;
  text-decoration: none;
}

.hero {
  text-align: center;
  padding: 60px 24px;
  background-color: #ffe27a;
}

.button {
  display: inline-block;
  background-color: tomato;
  color: white;
  padding: 12px 24px;
  border-radius: 8px;
  text-decoration: none;
}

#features, #reviews {
  padding: 24px;
  text-align: center;
}

.features {
  display: flex;
  gap: 16px;
}

.feature {
  flex: 1;
  padding: 16px;
  border-radius: 12px;
  background-color: #e8f8f2;
}

.reviews {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.review {
  padding: 16px;
  border: 2px solid #1d2433;
  border-radius: 12px;
}

@media (max-width: 600px) {
  header {
    flex-direction: column;
  }
  .features {
    flex-direction: column;
  }
  .reviews {
    grid-template-columns: 1fr;
  }
}
```

```exercise
--- title
Hover effects
--- file
css
--- prompt
Finishing touch: make the page react when the mouse moves over things.
--- steps
1. Give `.button` a `transition` for `background-color` (for example `transition: background-color 0.3s;`).
2. Add a `.button:hover` rule that changes the `background-color`.
3. Add a `.feature:hover` rule with `transform: translateY(-4px)`, so the boxes lift up a little.
--- tests
test("The button changes colour on hover", () => check(cssRule(".button:hover")?.backgroundColor, "Add .button:hover { background-color: darkred; }"));
test("The button has a smooth transition", () => check(getComputedStyle(find(".button")).transitionDuration !== "0s", "Add transition: background-color 0.3s; to .button"));
test("The feature boxes lift up on hover", () => check(cssRule(".feature:hover")?.transform, "Add .feature:hover { transform: translateY(-4px); }"));
--- hint
`:hover` rules only show when the mouse is on the element, so move your mouse over the button to test it.
--- solution_css
body {
  font-family: Arial, sans-serif;
  margin: 0;
}

header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 24px;
  background-color: #1d2433;
  color: white;
}

nav a {
  color: white;
  margin-left: 16px;
  text-decoration: none;
}

.hero {
  text-align: center;
  padding: 60px 24px;
  background-color: #ffe27a;
}

.button {
  display: inline-block;
  background-color: tomato;
  color: white;
  padding: 12px 24px;
  border-radius: 8px;
  text-decoration: none;
}

#features, #reviews {
  padding: 24px;
  text-align: center;
}

.features {
  display: flex;
  gap: 16px;
}

.feature {
  flex: 1;
  padding: 16px;
  border-radius: 12px;
  background-color: #e8f8f2;
}

.reviews {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.review {
  padding: 16px;
  border: 2px solid #1d2433;
  border-radius: 12px;
}

@media (max-width: 600px) {
  header {
    flex-direction: column;
  }
  .features {
    flex-direction: column;
  }
  .reviews {
    grid-template-columns: 1fr;
  }
}

.button {
  transition: background-color 0.3s;
}

.button:hover {
  background-color: darkred;
}

.feature:hover {
  transform: translateY(-4px);
}
```
