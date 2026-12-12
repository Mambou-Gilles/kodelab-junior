---
number: 8
title: My Portfolio
tagline: One website that shows off everything you built, published with Git and GitHub Pages.
status: full
minutes: 120
---

The final project: a **portfolio**, a website that shows who you are and what you've built. Developers use their portfolio to show their skills to teachers, clubs and, one day, employers. When it's done, you'll put it on the internet with Git and GitHub Pages.

## What you'll build

| Part | What it shows |
| --- | --- |
| **Plan** | A header with a menu, and empty Home, Projects and Contact sections |
| **Home** | Your avatar, a hello, and a button to your projects |
| **Projects** | A card for each project you built in this course |
| **Contact** | A form that says thank you (a practice form: it sends nothing) |
| **Style** | One colour theme for the whole site, using CSS variables |
| **Publish** | The finishing touches, then online with GitHub Pages |

## How it works

Same as the other projects: open the **Build** tab, work through the milestones, and your code carries on from one to the next. The dot shows which file to work in. Press **Show my page** often, and check the **Console** under your page: errors from `app.js` show up there.

> **Names to avoid:** the checker uses the names `test`, `check`, `find`, `findAll`, `page` and `files`. Don't use them for your own variables or functions.

## Skills you'll use

Everything! In particular:

| Skill | Where you learned it |
| --- | --- |
| Page layout and links to `#sections` | [HTML Topics 5 and 10](#html-10-page-layout) |
| Forms | [HTML Topic 11](#html-11-forms-inputs) |
| Grid | [CSS Topic 12](#css-12-grid) |
| CSS variables (`--main`) | [CSS Topic 17](#css-17-style-my-website) |
| `submit` events | [JavaScript Topic 14](#14-dom-events) |
| Git, GitHub and Pages | [Git Topics 12 and 14](#git-14-github-pages) |

## Keep it safe

A portfolio is **public**. Use a nickname or your first name only. No address, school, phone number, email or real photos of you. The contact form in this project is a practice form: it doesn't send anything anywhere. Real contact forms need a server, and a grown-up's help.

## Publish it

When all milestones are done:

1. Press **Download my project** and unzip it into a folder.
2. Open the folder in VS Code (or a terminal) and save it with Git: `git init`, `git add .`, `git commit -m "Add portfolio"` ([Git Topics 3 and 4](#git-04-add-and-commit)).
3. Make an empty repository on GitHub, connect it and push: `git remote add origin ...`, `git push -u origin main` ([Git Topic 12](#git-12-push-to-github)). Under 13? Do this with a grown-up.
4. Switch on **GitHub Pages** in the repository's Settings ([Git Topic 14](#git-14-github-pages)).
5. Share your address: `https://your-name.github.io/portfolio/` 🎉

You can publish your other projects the same way, and link to them from your portfolio's project cards.

## Make it your own

- Add a "Skills" section with the languages you know.
- Add a dark mode button that changes the CSS variables.
- Add your newest projects as you build them: a portfolio is never finished!

```files
--- html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Sam's Portfolio</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>


  <script src="app.js"></script>
</body>
</html>
--- css
/* Your styles go here */
--- js
// Your JavaScript goes here
```

```exercise
--- title
Plan the pages
--- file
html
--- prompt
Big websites start with a plan. Make the **skeleton** of your site first: a menu and empty sections. You'll fill them in the next milestones.
--- steps
1. In **index.html**, add a `<header>` with an `<h1>` (your site's name) and a `<nav>` with three links: `#home`, `#projects` and `#contact`.
2. Under it, a `<main>` holding three sections: `<section id="home">`, `<section id="projects">` and `<section id="contact">`. Give each one an `<h2>`.
3. After `</main>`, add a `<footer>` with a short line, like `Made by Sam`.
--- tests
test("The header has a title and a menu", () => check(find("header h1") && find("header nav"), "Add <header> with <h1> and <nav>"));
test("The menu links to #home, #projects and #contact", () => { const h = findAll("nav a").map((a) => a.getAttribute("href")); check(["#home", "#projects", "#contact"].every((x) => h.includes(x)), "Add three links in <nav>"); });
test("There are three sections with those ids, each with an h2", () => check(["home", "projects", "contact"].every((id) => find("main section#" + id + " h2")), "Add <section id=\"home\">, \"projects\" and \"contact\" inside <main>, each with an <h2>"));
test("There is a footer", () => check(find("footer"), "Add <footer> after </main>"));
--- hint
A link to `#projects` jumps to the element with `id="projects"`.
--- solution_html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Sam's Portfolio</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header>
    <h1>Sam's Portfolio</h1>
    <nav>
      <a href="#home">Home</a>
      <a href="#projects">Projects</a>
      <a href="#contact">Contact</a>
    </nav>
  </header>

  <main>
    <section id="home">
      <h2>Home</h2>
    </section>
    <section id="projects">
      <h2>My projects</h2>
    </section>
    <section id="contact">
      <h2>Contact me</h2>
    </section>
  </main>

  <footer>
    <p>Made by Sam</p>
  </footer>

  <script src="app.js"></script>
</body>
</html>
```

```exercise
--- title
Home
--- file
html
--- steps
1. In the home section, add your avatar: `<img src="me.png" alt="..." class="avatar">`.
2. Change the `<h2>` to a hello, like `Hi, I'm Sam!`, and add a `<p>` about what you build.
3. Add a button link: `<a class="button" href="#projects">See my projects</a>`.
4. In **style.css**: centre the home section, make `.avatar` round and 120px wide, and style `.button` (background colour, white text, padding, round corners, no underline). Give every `section` some padding.
--- tests
test("Home has the avatar with alt text", () => { const i = find("#home img.avatar"); check(i && i.alt.trim(), "Add <img src=\"me.png\" alt=\"...\" class=\"avatar\">"); });
test("Home has a paragraph about you", () => check(find("#home p") && textOf("#home p").length > 10, "Add a <p> about what you build"));
test("A button links to the projects", () => check(find('#home a.button[href="#projects"]'), "Add <a class=\"button\" href=\"#projects\">"));
test("Home is centred and the avatar is round", () => check(getComputedStyle(find("#home")).textAlign === "center" && getComputedStyle(find(".avatar")).borderTopLeftRadius === "50%", "#home { text-align: center; } .avatar { border-radius: 50%; }"));
test("The button has no underline and a colour", () => { const s = getComputedStyle(find(".button")); check(s.textDecorationLine === "none" && s.backgroundColor !== "rgba(0, 0, 0, 0)", ".button { background-color: ...; text-decoration: none; }"); });
--- hint
The avatar picture is the robot `me.png`. Don't use a real photo of yourself.
--- solution_html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Sam's Portfolio</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header>
    <h1>Sam's Portfolio</h1>
    <nav>
      <a href="#home">Home</a>
      <a href="#projects">Projects</a>
      <a href="#contact">Contact</a>
    </nav>
  </header>

  <main>
    <section id="home">
      <img src="me.png" alt="My robot avatar" class="avatar">
      <h2>Hi, I'm Sam!</h2>
      <p>I build websites, apps and games. Here are some things I made while learning to code.</p>
      <a class="button" href="#projects">See my projects</a>
    </section>
    <section id="projects">
      <h2>My projects</h2>
    </section>
    <section id="contact">
      <h2>Contact me</h2>
    </section>
  </main>

  <footer>
    <p>Made by Sam</p>
  </footer>

  <script src="app.js"></script>
</body>
</html>
--- solution_css
body {
  font-family: Arial, sans-serif;
  margin: 0;
}

section {
  padding: 24px;
}

#home {
  text-align: center;
}

.avatar {
  width: 120px;
  border-radius: 50%;
}

.button {
  display: inline-block;
  background-color: tomato;
  color: white;
  padding: 10px 20px;
  border-radius: 8px;
  text-decoration: none;
}
```

```exercise
--- title
Project cards
--- file
html
--- steps
1. In the projects section, add `<div class="projects">`.
2. Inside, add **at least three** `<article class="project">` cards, one for each project you built (quiz, to-do list, game...). Each card gets an `<h3>`, a `<p>` and a link `<a href="...">`. (Once your projects are on GitHub Pages, put their real addresses here.)
3. In **style.css**, make `.projects` a grid: `grid-template-columns: repeat(auto-fit, minmax(200px, 1fr))` and a `gap`. That makes as many columns as fit. Give `.project` a border, padding and round corners.
--- tests
test("There are at least 3 project cards", () => check(findAll("#projects .projects article.project").length >= 3, "Add three <article class=\"project\"> inside <div class=\"projects\">"));
test("Every card has a title, a sentence and a link", () => check(findAll(".project").every((p) => p.querySelector("h3") && p.querySelector("p") && p.querySelector("a[href]") && p.querySelector("a").getAttribute("href").trim()), "Each card needs <h3>, <p> and <a href=\"...\">"));
test("The cards are in a grid", () => expect(getComputedStyle(find(".projects")).display).toBe("grid"));
test("The cards have a border and padding", () => { const s = getComputedStyle(find(".project")); check(parseFloat(s.borderTopWidth) > 0 && parseFloat(s.paddingTop) > 0, ".project { padding: 16px; border: 2px solid #1d2433; }"); });
--- hint
`auto-fit` with `minmax(200px, 1fr)` makes the grid fit phones and big screens without a media query.
--- solution_html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Sam's Portfolio</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header>
    <h1>Sam's Portfolio</h1>
    <nav>
      <a href="#home">Home</a>
      <a href="#projects">Projects</a>
      <a href="#contact">Contact</a>
    </nav>
  </header>

  <main>
    <section id="home">
      <img src="me.png" alt="My robot avatar" class="avatar">
      <h2>Hi, I'm Sam!</h2>
      <p>I build websites, apps and games. Here are some things I made while learning to code.</p>
      <a class="button" href="#projects">See my projects</a>
    </section>
    <section id="projects">
      <h2>My projects</h2>
      <div class="projects">
        <article class="project">
          <h3>❓ Quiz App</h3>
          <p>A quiz with scores and a results screen.</p>
          <a href="https://sam.github.io/quiz-app/">Play it</a>
        </article>
        <article class="project">
          <h3>✅ To-Do List</h3>
          <p>Tasks you can tick off, delete and keep for later.</p>
          <a href="https://sam.github.io/todo-list/">Try it</a>
        </article>
        <article class="project">
          <h3>⭐ Catch the Star</h3>
          <p>An arcade game with lives and a best score.</p>
          <a href="https://sam.github.io/catch-the-star/">Play it</a>
        </article>
      </div>
    </section>
    <section id="contact">
      <h2>Contact me</h2>
    </section>
  </main>

  <footer>
    <p>Made by Sam</p>
  </footer>

  <script src="app.js"></script>
</body>
</html>
--- solution_css
body {
  font-family: Arial, sans-serif;
  margin: 0;
}

section {
  padding: 24px;
}

#home {
  text-align: center;
}

.avatar {
  width: 120px;
  border-radius: 50%;
}

.button {
  display: inline-block;
  background-color: tomato;
  color: white;
  padding: 10px 20px;
  border-radius: 8px;
  text-decoration: none;
}

.projects {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
}

.project {
  padding: 16px;
  border: 2px solid #1d2433;
  border-radius: 12px;
}
```

```exercise
--- title
Contact form
--- file
js
--- prompt
A contact section with a form. It's a **practice** form: it shows a thank-you message, but sends nothing anywhere.
--- steps
1. In **index.html**, in the contact section, add `<form id="contact-form">` with a required name `<input id="name" name="name" required>`, a required `<textarea id="msg" name="message" required>`, and a `<button>Send</button>`. Put each field inside a `<label>`.
2. Under the form, add an empty `<p id="thanks"></p>`.
3. In **app.js**, listen for the form's `submit`: call `preventDefault()`, show `Thanks, NAME! ...` in `#thanks` using the name typed, then clear the form with `form.reset()`.
4. Optional: in **style.css**, make the labels `display: block` so each field is on its own line.
--- tests
test("The form has a required name box and a required message box", () => check(find('#contact-form input[name="name"][required]') && find('#contact-form textarea[name="message"][required]'), "Add the input and textarea with name and required"));
test("The form has a Send button and a place for the thank-you", () => check(find("#contact-form button") && find("#thanks"), "Add <button>Send</button> and <p id=\"thanks\"></p>"));
test("Sending shows a thank-you with the name", () => { find("#name").value = "Zara"; find("#msg").value = "Hello there!"; sendForm(find("#contact-form")); check(textOf("#thanks").includes("Zara"), "Show the name in #thanks"); });
test("The form is cleared after sending", () => { find("#name").value = "Leo"; find("#msg").value = "Hello there!"; sendForm(find("#contact-form")); check(find("#name").value === "" && find("#msg").value === "", "Call form.reset()"); });
test("Nothing is really sent (preventDefault)", () => { find("#name").value = "Kai"; find("#msg").value = "Hello there!"; sendForm(find("#contact-form")); check(!logged().some((l) => l.startsWith("Form sent")), "Call event.preventDefault()"); });
--- hint
`document.querySelector("#name").value` is the name the visitor typed.
--- solution_html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Sam's Portfolio</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header>
    <h1>Sam's Portfolio</h1>
    <nav>
      <a href="#home">Home</a>
      <a href="#projects">Projects</a>
      <a href="#contact">Contact</a>
    </nav>
  </header>

  <main>
    <section id="home">
      <img src="me.png" alt="My robot avatar" class="avatar">
      <h2>Hi, I'm Sam!</h2>
      <p>I build websites, apps and games. Here are some things I made while learning to code.</p>
      <a class="button" href="#projects">See my projects</a>
    </section>
    <section id="projects">
      <h2>My projects</h2>
      <div class="projects">
        <article class="project">
          <h3>❓ Quiz App</h3>
          <p>A quiz with scores and a results screen.</p>
          <a href="https://sam.github.io/quiz-app/">Play it</a>
        </article>
        <article class="project">
          <h3>✅ To-Do List</h3>
          <p>Tasks you can tick off, delete and keep for later.</p>
          <a href="https://sam.github.io/todo-list/">Try it</a>
        </article>
        <article class="project">
          <h3>⭐ Catch the Star</h3>
          <p>An arcade game with lives and a best score.</p>
          <a href="https://sam.github.io/catch-the-star/">Play it</a>
        </article>
      </div>
    </section>
    <section id="contact">
      <h2>Contact me</h2>
      <form id="contact-form">
        <label>Your name <input id="name" name="name" required></label>
        <label>Message <textarea id="msg" name="message" required></textarea></label>
        <button>Send</button>
      </form>
      <p id="thanks"></p>
    </section>
  </main>

  <footer>
    <p>Made by Sam</p>
  </footer>

  <script src="app.js"></script>
</body>
</html>
--- solution_css
body {
  font-family: Arial, sans-serif;
  margin: 0;
}

section {
  padding: 24px;
}

#home {
  text-align: center;
}

.avatar {
  width: 120px;
  border-radius: 50%;
}

.button {
  display: inline-block;
  background-color: tomato;
  color: white;
  padding: 10px 20px;
  border-radius: 8px;
  text-decoration: none;
}

.projects {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
}

.project {
  padding: 16px;
  border: 2px solid #1d2433;
  border-radius: 12px;
}

#contact-form label {
  display: block;
  margin-bottom: 12px;
}

#contact-form input,
#contact-form textarea {
  display: block;
  width: 100%;
  max-width: 400px;
  padding: 8px;
  font-size: 16px;
}
--- solution_js
const form = document.querySelector("#contact-form");
const thanks = document.querySelector("#thanks");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.querySelector("#name").value.trim();
  thanks.textContent = "Thanks, " + name + "! This is a practice form, so nothing was sent.";
  form.reset();
});
```

```exercise
--- title
One style everywhere
--- file
css
--- prompt
Real websites use the **same colours everywhere**. CSS variables make that easy: change one line, and the whole site changes.
--- steps
1. At the top of **style.css**, add `:root { --main: ...; --light: ...; }` with two colours you like.
2. Style the `header` as a flex row (title left, menu right) with `background-color: var(--main)` and white text. Make `nav a` white.
3. Change `.button` to use `var(--main)` too, so the header and the buttons always match.
4. Give the `footer` the `var(--light)` background. Try changing `--main`: the whole site changes!
--- tests
test("There is a --main colour variable", () => check(getComputedStyle(document.documentElement).getPropertyValue("--main").trim(), ":root { --main: #0f8a6a; }"));
test("var(--main) is used at least twice", () => check((files().css.match(/var\(--main\)/g) || []).length >= 2, "Use var(--main) for the header and the button"));
test("The header and the button have the same colour", () => expect(getComputedStyle(find("header")).backgroundColor).toBe(getComputedStyle(find(".button")).backgroundColor));
test("The header is a flex row", () => expect(getComputedStyle(find("header")).display).toBe("flex"));
--- hint
Variables start with two dashes: `--main`. You use them with `var(--main)`.
--- solution_css
:root {
  --main: #0f8a6a;
  --light: #e8f8f2;
}

body {
  font-family: Arial, sans-serif;
  margin: 0;
}

header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 24px;
  background-color: var(--main);
  color: white;
}

nav a {
  color: white;
  margin-left: 16px;
}

section {
  padding: 24px;
}

#home {
  text-align: center;
  background-color: var(--light);
}

.avatar {
  width: 120px;
  border-radius: 50%;
}

.button {
  display: inline-block;
  background-color: var(--main);
  color: white;
  padding: 10px 20px;
  border-radius: 8px;
  text-decoration: none;
}

.projects {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
}

.project {
  padding: 16px;
  border: 2px solid var(--main);
  border-radius: 12px;
}

#contact-form label {
  display: block;
  margin-bottom: 12px;
}

#contact-form input,
#contact-form textarea {
  display: block;
  width: 100%;
  max-width: 400px;
  padding: 8px;
  font-size: 16px;
}

footer {
  text-align: center;
  padding: 12px;
  background-color: var(--light);
}
```

```exercise
--- title
Ready to publish
--- file
html
--- prompt
Finishing touches before your site goes online. Then follow **Publish it** in the Brief to put it on GitHub Pages!
--- steps
1. In the `<head>`, add a description for search engines: `<meta name="description" content="...">` (one sentence about your site).
2. Change the footer: add `<span id="year"></span>` and a "Back to top" link to `#home`.
3. In **app.js**, put the current year in `#year` with `new Date().getFullYear()`, so it's always right.
4. Download your project and publish it (see **Publish it** in the Brief).
--- tests
test("The page has a description", () => { const m = page().querySelector('meta[name="description"]'); check(m && (m.getAttribute("content") || "").length >= 10, "Add <meta name=\"description\" content=\"...\"> in the head"); });
test("The footer shows this year", () => expect(textOf("#year")).toBe(String(new Date().getFullYear())));
test("The footer has a Back to top link", () => check(find('footer a[href="#home"]'), "Add <a href=\"#home\">Back to top</a> in the footer"));
test("The tab has a title", () => check(document.title.trim().length > 0, "Keep your <title>"));
--- hint
`new Date().getFullYear()` gives the year as a number, like 2026.
--- solution_html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="description" content="Sam's portfolio: websites, apps and games I built.">
  <title>Sam's Portfolio</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header>
    <h1>Sam's Portfolio</h1>
    <nav>
      <a href="#home">Home</a>
      <a href="#projects">Projects</a>
      <a href="#contact">Contact</a>
    </nav>
  </header>

  <main>
    <section id="home">
      <img src="me.png" alt="My robot avatar" class="avatar">
      <h2>Hi, I'm Sam!</h2>
      <p>I build websites, apps and games. Here are some things I made while learning to code.</p>
      <a class="button" href="#projects">See my projects</a>
    </section>
    <section id="projects">
      <h2>My projects</h2>
      <div class="projects">
        <article class="project">
          <h3>❓ Quiz App</h3>
          <p>A quiz with scores and a results screen.</p>
          <a href="https://sam.github.io/quiz-app/">Play it</a>
        </article>
        <article class="project">
          <h3>✅ To-Do List</h3>
          <p>Tasks you can tick off, delete and keep for later.</p>
          <a href="https://sam.github.io/todo-list/">Try it</a>
        </article>
        <article class="project">
          <h3>⭐ Catch the Star</h3>
          <p>An arcade game with lives and a best score.</p>
          <a href="https://sam.github.io/catch-the-star/">Play it</a>
        </article>
      </div>
    </section>
    <section id="contact">
      <h2>Contact me</h2>
      <form id="contact-form">
        <label>Your name <input id="name" name="name" required></label>
        <label>Message <textarea id="msg" name="message" required></textarea></label>
        <button>Send</button>
      </form>
      <p id="thanks"></p>
    </section>
  </main>

  <footer>
    <p>Made by Sam · <span id="year"></span> · <a href="#home">Back to top</a></p>
  </footer>

  <script src="app.js"></script>
</body>
</html>
--- solution_js
const form = document.querySelector("#contact-form");
const thanks = document.querySelector("#thanks");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.querySelector("#name").value.trim();
  thanks.textContent = "Thanks, " + name + "! This is a practice form, so nothing was sent.";
  form.reset();
});

document.querySelector("#year").textContent = new Date().getFullYear();
```
