---
number: 1
title: My Profile Page
tagline: A page all about you, built from scratch with HTML and CSS.
status: full
minutes: 60
---

Your first real project! You'll build a web page that introduces **you**: your name, a picture, a few words about yourself, your favourite things, and some links. By the end it will look like a neat little card in the middle of the page.

## What you'll build

| Part | What it shows |
| --- | --- |
| **Heading** | Your name, big and bold: "Hi, I'm Sam!" |
| **About me** | A round picture and a few sentences about you |
| **Favourites** | A list of three things you love |
| **Card** | Everything sits in a white card with rounded corners and a shadow |
| **Footer** | Links at the bottom of the page |

You can use your real first name or a nickname. **Don't** put your full name, address, school or a real photo of yourself on a page you share. The picture in this project is a friendly robot.

## How projects work

Projects are different from exercises: you build **one** thing, step by step.

1. Open the **Build** tab. Your project has three files, just like a real website: `index.html`, `style.css` and `app.js`. Click the file names to switch between them.
2. The project is split into **milestones**. Each one has steps and checks. Pass the checks to unlock the next milestone.
3. Your code **carries on** from one milestone to the next. You never start from nothing again.
4. Press **Show my page** any time to see your page.
5. When you finish, press **Download my project** to get the three files in a .zip. Open them in VS Code, or publish them with GitHub Pages.

The little dot next to a file name shows which file the milestone is mostly about.

## Skills you'll use

This project uses things you learned in the HTML and CSS courses. If you get stuck, go back for a quick look:

| Skill | Where you learned it |
| --- | --- |
| Page skeleton, `<title>` | [HTML Topic 2: Your First Web Page](#html-02-first-web-page) |
| Headings and paragraphs | [HTML Topic 3](#html-03-headings-paragraphs) |
| Links | [HTML Topic 5](#html-05-links) |
| Images and `alt` | [HTML Topic 6](#html-06-images) |
| Lists | [HTML Topic 7](#html-07-lists) |
| `class` and `id` | [HTML Topic 9](#html-09-div-span-class-id) |
| `<main>`, `<section>`, `<footer>` | [HTML Topic 10](#html-10-page-layout) |
| Colours and fonts | [CSS Topics 3 and 4](#css-03-colors-backgrounds) |
| Padding, margin, centring | [CSS Topics 6 and 7](#css-06-box-model) |
| Rounded corners and shadows | [CSS Topic 8](#css-08-borders-shadows) |

## Plan before you code

Real developers sketch before they type. Take a minute and decide:

- What will your heading say?
- Which three favourite things will you list?
- Which two colours will you use? One for the background, one for the heading. Pick colours that are easy to read together.

## Make it your own

When every milestone is done, the project is yours. Some ideas:

- Add a second list: "Things I want to learn".
- Change the colours and the font to match your style.
- Add a `:hover` effect to the links (CSS Topic 15).
- Add a table of your weekly timetable, or your top 3 games.

Ready? Open the **Build** tab!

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
// No JavaScript in this project. You'll use this file in Project 3!
```

```exercise
--- title
The skeleton
--- file
html
--- prompt
The page skeleton is already there in `index.html`. Give it a title and a first heading.
--- steps
1. Change the `<title>` to something with your name, like `Sam's page`.
2. Inside `<body>`, above the `<script>` line, add an `<h1>` that says hello, like `Hi, I'm Sam!`.
3. Under it, add a `<p>` with one sentence about what this page is.
--- tests
test("The tab title is not 'My page' any more", () => check(document.title.trim() && document.title !== "My page", "Change the text between <title> and </title>"));
test("The page has an h1 heading with text", () => check(find("h1") && textOf("h1").length > 0, "Add <h1>Hi, I'm ...!</h1> inside <body>"));
test("There is a paragraph with a sentence", () => check(find("p") && textOf("p").length > 5, "Add a <p> under the heading"));
--- hint
`<title>Sam's page</title>` in the head. Then in the body: `<h1>Hi, I'm Sam!</h1>` and `<p>Welcome to my page.</p>`.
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
--- prompt
Add a section that tells people a bit about you, with a picture.
--- steps
1. Under your paragraph, add `<section id="about">`.
2. Inside it, add an `<h2>About me</h2>`.
3. Add the picture `<img src="me.png" alt="..." class="avatar">`. Write a short `alt` text, like `My robot avatar`.
4. Add a `<p>` with two or three sentences about you (what you like doing, what you're learning).
5. Close the section with `</section>`.
--- tests
test("There is a section with id about", () => check(find("section#about"), "Add <section id=\"about\"> ... </section>"));
test("The section has an h2 heading", () => check(find("#about h2") && textOf("#about h2").length > 0, "Add <h2>About me</h2> inside the section"));
test("The picture me.png has alt text and the class avatar", () => { const img = find("#about img.avatar"); check(img && img.getAttribute("src") === "me.png" && (img.getAttribute("alt") || "").trim().length > 2, "Use <img src=\"me.png\" alt=\"My robot avatar\" class=\"avatar\">"); });
test("The section has a paragraph about you", () => check(find("#about p") && textOf("#about p").length > 20, "Write two or three sentences in a <p>"));
--- hint
Everything about you goes between `<section id="about">` and `</section>`.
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
    <img src="me.png" alt="My robot avatar" class="avatar">
    <p>I like drawing robots and playing football. I'm learning to build websites.</p>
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
--- prompt
Add a list of three things you love.
--- steps
1. Under the about section, add `<section id="favourites">`.
2. Inside it, add an `<h2>` like `My favourite things`.
3. Add a `<ul>` with **at least three** `<li>` items. Emoji are welcome: 🍕 🎮 ⚽
4. Close the section.
--- tests
test("There is a section with id favourites", () => check(find("section#favourites"), "Add <section id=\"favourites\"> ... </section>"));
test("It has an h2 heading", () => check(find("#favourites h2"), "Add an <h2> inside the section"));
test("It has a list with at least 3 items", () => check(findAll("#favourites ul li").length >= 3, "Put at least three <li> inside a <ul>"));
test("The about section is still there", () => check(find("section#about"), "Don't delete your about section"));
--- hint
`<ul>` holds the list; each thing goes in its own `<li>`.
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
    <img src="me.png" alt="My robot avatar" class="avatar">
    <p>I like drawing robots and playing football. I'm learning to build websites.</p>
  </section>

  <section id="favourites">
    <h2>My favourite things</h2>
    <ul>
      <li>🍕 Pizza</li>
      <li>🎮 Building games</li>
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
--- prompt
Time for `style.css`! Give the page its own look.
--- steps
1. Open **style.css**.
2. Add a rule for `body` that sets a `font-family` (for example `Arial, sans-serif`) and a `background-color` that isn't white.
3. Add a rule for `h1` that sets a `color`.
4. Press **Show my page** to see the change.
--- tests
test("The page uses a font you chose", () => check((cssRule("body")?.fontFamily || "").trim(), "In style.css: body { font-family: Arial, sans-serif; }"));
test("The page background is not white", () => { const bg = getComputedStyle(document.body).backgroundColor; check(bg !== "rgba(0, 0, 0, 0)" && bg !== "rgb(255, 255, 255)", "Give body a background-color that isn't white"); });
test("The h1 heading has a colour", () => check(getComputedStyle(find("h1")).color !== "rgb(0, 0, 0)", "Add h1 { color: ...; }"));
--- hint
In style.css: `body { font-family: Arial, sans-serif; background-color: #e8f8f2; }` and `h1 { color: tomato; }`
--- solution_css
body {
  font-family: Arial, sans-serif;
  background-color: #e8f8f2;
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
--- prompt
Put everything in a neat card in the middle of the page. This needs a small change in **index.html** and some CSS.
--- steps
1. In **index.html**, wrap your heading, paragraph and both sections in `<main class="card">` ... `</main>`. (Leave the `<script>` line outside.)
2. In **style.css**, style `.card`: a white `background-color`, `max-width: 600px`, `margin: 40px auto` (this centres it), `padding: 24px`, `border-radius: 16px` and a `box-shadow`.
3. Style `.avatar`: `width: 120px` and `border-radius: 50%` to make the picture round.
--- tests
test("Your content is inside <main class=\"card\">", () => check(find("main.card h1") && find("main.card #about") && find("main.card #favourites"), "Wrap the h1, p and both sections in <main class=\"card\">"));
test("The card has a max-width of 600px or less", () => { const m = parseFloat(getComputedStyle(find("main.card")).maxWidth); check(m > 0 && m <= 600, "Add max-width: 600px to .card"); });
test("The card is centred (margin with auto)", () => { const c = cssRule(".card"); check(c && c.marginLeft === "auto" && c.marginRight === "auto", "Use margin: 40px auto on .card to centre it"); });
test("The card has padding and rounded corners", () => { const s = getComputedStyle(find("main.card")); check(parseFloat(s.paddingTop) >= 12 && parseFloat(s.borderTopLeftRadius) >= 8, "Add padding: 24px and border-radius: 16px to .card"); });
test("The card has a shadow and its own background", () => { const s = getComputedStyle(find("main.card")); check(s.boxShadow !== "none" && s.backgroundColor !== getComputedStyle(document.body).backgroundColor, "Add a box-shadow and background-color: white to .card"); });
test("The avatar is round and not too big", () => { const s = getComputedStyle(find(".avatar")); check(s.borderTopLeftRadius === "50%" && parseFloat(s.width) <= 200, ".avatar { width: 120px; border-radius: 50%; }"); });
--- hint
`margin: 40px auto` means 40px at the top and bottom, and "share the space equally" left and right: that centres the card.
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
      <img src="me.png" alt="My robot avatar" class="avatar">
      <p>I like drawing robots and playing football. I'm learning to build websites.</p>
    </section>

    <section id="favourites">
      <h2>My favourite things</h2>
      <ul>
        <li>🍕 Pizza</li>
        <li>🎮 Building games</li>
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
  background-color: #e8f8f2;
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
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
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
--- prompt
Finish with a footer at the bottom of the page.
--- steps
1. In **index.html**, after `</main>` (and before the `<script>` line), add a `<footer>`.
2. Inside it, put **two** links (`<a href="...">`). For example, one to `https://kodelab.example` and one that jumps back to the top with `href="#about"`.
3. In **style.css**, centre the footer text with `footer { text-align: center; }`.
--- tests
test("There is a footer after the card", () => check(find("footer") && !find("main.card footer"), "Add <footer> after </main>"));
test("The footer has at least 2 links with an href", () => check(findAll("footer a[href]").filter((a) => a.getAttribute("href").trim()).length >= 2, "Put two <a href=\"...\">...</a> links in the footer"));
test("The footer text is centred", () => expect(getComputedStyle(find("footer")).textAlign).toBe("center"));
test("The card is still there", () => check(find("main.card #about"), "Keep your card"));
--- hint
`<footer><a href="#about">About me</a> · <a href="https://kodelab.example">Kodelab</a></footer>`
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
      <img src="me.png" alt="My robot avatar" class="avatar">
      <p>I like drawing robots and playing football. I'm learning to build websites.</p>
    </section>

    <section id="favourites">
      <h2>My favourite things</h2>
      <ul>
        <li>🍕 Pizza</li>
        <li>🎮 Building games</li>
        <li>⚽ Football</li>
      </ul>
    </section>
  </main>

  <footer>
    <a href="#about">About me</a> · <a href="https://kodelab.example">Made on Kodelab</a>
  </footer>

  <script src="app.js"></script>
</body>
</html>
--- solution_css
body {
  font-family: Arial, sans-serif;
  background-color: #e8f8f2;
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
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
}

.avatar {
  width: 120px;
  border-radius: 50%;
}

footer {
  text-align: center;
  margin-bottom: 40px;
}
```
