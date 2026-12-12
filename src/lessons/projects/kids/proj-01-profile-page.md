---
number: 1
title: My Profile Page
tagline: A page all about you!
status: full
minutes: 30
---

Let's build a real web page about **you**! 🎉

## What you'll build

| Part | Shows |
| --- | --- |
| Heading | "Hi, I'm Sam!" |
| About me | A round robot picture and a few words |
| Favourites | 3 things you love |
| Card | A white box in the middle |
| Footer | Links at the bottom |

Use your first name or a nickname. **Never** put your address, school or a real photo.

## How projects work

- Open the **Build** tab.
- There are **3 files**: `index.html`, `style.css`, `app.js`. Click a name to open it.
- Do one **milestone** at a time. Pass the checks to unlock the next one.
- Your code **stays** from one milestone to the next.
- **Show my page** = see your page.
- At the end: **Download my project**!

The orange dot shows which file to work in.

## Need a reminder?

| Skill | Lesson |
| --- | --- |
| Headings and paragraphs | [HTML Topic 3](#html-03-headings-paragraphs) |
| Pictures | [HTML Topic 6](#html-06-images) |
| Lists | [HTML Topic 7](#html-07-lists) |
| Colours | [CSS Topic 3](#css-03-colors-backgrounds) |

## Make it your own

When you're done: change the colours, add more favourites, or add a list of things you want to learn!

```files
--- html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>My page</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>

  <script src="app.js"></script>
</body>
</html>
--- css
/* Your styles go here */
--- js
// No JavaScript in this project!
```

```exercise
--- title
The skeleton
--- file
html
--- steps
1. Change `<title>My page</title>` to `<title>Sam's page</title>` (use your name).
2. In the empty line inside `<body>`, type `<h1>Hi, I'm Sam!</h1>`
3. Under it, type `<p>Welcome to my page.</p>`
--- tests
test("The tab title changed", () => check(document.title.trim() && document.title !== "My page", "Change the words between <title> and </title>"));
test("There is an h1 heading", () => check(find("h1") && textOf("h1").length > 0, "Type <h1>Hi, I'm Sam!</h1>"));
test("There is a paragraph", () => check(find("p") && textOf("p").length > 3, "Type <p>Welcome to my page.</p>"));
--- hint
The `<h1>` and `<p>` go **above** the `<script>` line.
--- solution_html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Sam's page</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Hi, I'm Sam!</h1>
  <p>Welcome to my page.</p>

  <script src="app.js"></script>
</body>
</html>
```

```exercise
--- title
About me
--- file
html
--- steps
1. Under your paragraph, type `<section id="about">`
2. Then `<h2>About me</h2>`
3. Then `<img src="me.png" alt="My robot" class="avatar">`
4. Then a `<p>` with something about you, like `<p>I like robots and pizza.</p>`
5. Then `</section>`
--- tests
test("There is a section with id about", () => check(find("section#about"), "Type <section id=\"about\"> and </section>"));
test("It has an About me heading", () => check(find("#about h2"), "Type <h2>About me</h2>"));
test("It has the robot picture with alt text", () => { const img = find("#about img.avatar"); check(img && img.getAttribute("src") === "me.png" && (img.getAttribute("alt") || "").trim(), "Type <img src=\"me.png\" alt=\"My robot\" class=\"avatar\">"); });
test("It has a paragraph about you", () => check(find("#about p") && textOf("#about p").length > 5, "Add a <p> about you"));
--- hint
Everything goes between `<section id="about">` and `</section>`.
--- solution_html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Sam's page</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Hi, I'm Sam!</h1>
  <p>Welcome to my page.</p>

  <section id="about">
    <h2>About me</h2>
    <img src="me.png" alt="My robot" class="avatar">
    <p>I like robots and pizza.</p>
  </section>

  <script src="app.js"></script>
</body>
</html>
```

```exercise
--- title
My favourite things
--- file
html
--- steps
1. Under `</section>`, type `<section id="favourites">`
2. Then `<h2>My favourite things</h2>`
3. Then `<ul>` with three `<li>` inside, like `<li>🍕 Pizza</li>`
4. Close with `</ul>` and `</section>`
--- tests
test("There is a section with id favourites", () => check(find("section#favourites"), "Type <section id=\"favourites\">"));
test("It has a list with 3 things", () => check(findAll("#favourites li").length >= 3, "Add three <li> inside <ul>"));
--- hint
`<ul>` then three `<li>...</li>` then `</ul>`.
--- solution_html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Sam's page</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Hi, I'm Sam!</h1>
  <p>Welcome to my page.</p>

  <section id="about">
    <h2>About me</h2>
    <img src="me.png" alt="My robot" class="avatar">
    <p>I like robots and pizza.</p>
  </section>

  <section id="favourites">
    <h2>My favourite things</h2>
    <ul>
      <li>🍕 Pizza</li>
      <li>🎮 Games</li>
      <li>⚽ Football</li>
    </ul>
  </section>

  <script src="app.js"></script>
</body>
</html>
```

```exercise
--- title
Colours and fonts
--- file
css
--- steps
1. Click **style.css**.
2. Type `body { font-family: Arial, sans-serif; background-color: lightyellow; }`
3. Type `h1 { color: tomato; }`
4. Press **Show my page**!
--- tests
test("The page has a font", () => check((cssRule("body")?.fontFamily || "").trim(), "Add font-family to body"));
test("The background is not white", () => { const bg = getComputedStyle(document.body).backgroundColor; check(bg !== "rgba(0, 0, 0, 0)" && bg !== "rgb(255, 255, 255)", "Add background-color to body"); });
test("The heading has a colour", () => check(getComputedStyle(find("h1")).color !== "rgb(0, 0, 0)", "Add h1 { color: tomato; }"));
--- hint
Type it in **style.css**, not index.html.
--- solution_css
body {
  font-family: Arial, sans-serif;
  background-color: lightyellow;
}

h1 {
  color: tomato;
}
```

```exercise
--- title
Make it a card
--- file
css
--- steps
1. In **index.html**: type `<main class="card">` just after `<body>`.
2. Type `</main>` just before the `<script>` line.
3. In **style.css**, type: `.card { background-color: white; max-width: 600px; margin: 40px auto; padding: 24px; border-radius: 16px; box-shadow: 0 4px 16px gray; }`
4. And: `.avatar { width: 120px; border-radius: 50%; }`
--- tests
test("Your content is inside the card", () => check(find("main.card h1") && find("main.card #favourites"), "Put <main class=\"card\"> after <body> and </main> before <script>"));
test("The card is white with round corners", () => { const s = getComputedStyle(find("main.card")); check(s.backgroundColor === "rgb(255, 255, 255)" && parseFloat(s.borderTopLeftRadius) >= 8, "Add background-color: white and border-radius: 16px"); });
test("The card is in the middle", () => { const c = cssRule(".card"); check(c && c.marginLeft === "auto" && parseFloat(getComputedStyle(find("main.card")).maxWidth) <= 600, "Add max-width: 600px and margin: 40px auto"); });
test("The picture is round", () => expect(getComputedStyle(find(".avatar")).borderTopLeftRadius).toBe("50%"));
--- hint
`.card` and `.avatar` start with a dot, because they are classes.
--- solution_html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Sam's page</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <main class="card">
    <h1>Hi, I'm Sam!</h1>
    <p>Welcome to my page.</p>

    <section id="about">
      <h2>About me</h2>
      <img src="me.png" alt="My robot" class="avatar">
      <p>I like robots and pizza.</p>
    </section>

    <section id="favourites">
      <h2>My favourite things</h2>
      <ul>
        <li>🍕 Pizza</li>
        <li>🎮 Games</li>
        <li>⚽ Football</li>
      </ul>
    </section>
  </main>

  <script src="app.js"></script>
</body>
</html>
--- solution_css
body {
  font-family: Arial, sans-serif;
  background-color: lightyellow;
}

h1 {
  color: tomato;
}

.card {
  background-color: white;
  max-width: 600px;
  margin: 40px auto;
  padding: 24px;
  border-radius: 16px;
  box-shadow: 0 4px 16px gray;
}

.avatar {
  width: 120px;
  border-radius: 50%;
}
```

```exercise
--- title
Footer with links
--- file
html
--- steps
1. In **index.html**, after `</main>`, type `<footer>`
2. Inside, type `<a href="#about">About me</a> <a href="#favourites">Favourites</a>`
3. Then `</footer>`
4. In **style.css**, type `footer { text-align: center; }`
--- tests
test("There is a footer", () => check(find("footer"), "Type <footer> ... </footer> after </main>"));
test("The footer has 2 links", () => check(findAll("footer a[href]").length >= 2, "Add two <a href=\"...\"> links"));
test("The footer is centred", () => expect(getComputedStyle(find("footer")).textAlign).toBe("center"));
--- hint
The footer goes **after** `</main>`, but before the `<script>` line.
--- solution_html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Sam's page</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <main class="card">
    <h1>Hi, I'm Sam!</h1>
    <p>Welcome to my page.</p>

    <section id="about">
      <h2>About me</h2>
      <img src="me.png" alt="My robot" class="avatar">
      <p>I like robots and pizza.</p>
    </section>

    <section id="favourites">
      <h2>My favourite things</h2>
      <ul>
        <li>🍕 Pizza</li>
        <li>🎮 Games</li>
        <li>⚽ Football</li>
      </ul>
    </section>
  </main>

  <footer>
    <a href="#about">About me</a> <a href="#favourites">Favourites</a>
  </footer>

  <script src="app.js"></script>
</body>
</html>
--- solution_css
body {
  font-family: Arial, sans-serif;
  background-color: lightyellow;
}

h1 {
  color: tomato;
}

.card {
  background-color: white;
  max-width: 600px;
  margin: 40px auto;
  padding: 24px;
  border-radius: 16px;
  box-shadow: 0 4px 16px gray;
}

.avatar {
  width: 120px;
  border-radius: 50%;
}

footer {
  text-align: center;
}
```
