---
number: 8
title: My Portfolio
tagline: Show the world what you built!
status: full
minutes: 50
---

Your last project: a website that shows off **everything you built**! 🚀

## What you'll build

| Part | Shows |
| --- | --- |
| Plan | Menu: Home, Projects, Contact |
| Home | Your robot avatar and a hello |
| Projects | Cards for your projects |
| Contact | A practice form |
| Style | One colour for the whole site |
| Publish | Put it online! |

## How it works

Like before: open **Build**, one milestone at a time. Press **Show my page** a lot! Red messages in the **Console** tell you what went wrong.

## Keep it safe

Your portfolio is **public**. First name or nickname only. No address, school, phone or real photos. The contact form is just for practice: it sends nothing.

## Publish it

1. Press **Download my project** and unzip it.
2. Save it with Git and push it to GitHub ([Git Topic 12](#git-12-push-to-github)). Under 13? Ask a grown-up.
3. Turn on **GitHub Pages** ([Git Topic 14](#git-14-github-pages)).
4. Share your link! 🎉

## Make it your own

Add a "Skills" section with HTML, CSS, JavaScript and Git!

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
1. In **index.html**: `<header>`, `<h1>Sam's Portfolio</h1>`, then `<nav>` with `<a href="#home">Home</a>`, `<a href="#projects">Projects</a>`, `<a href="#contact">Contact</a>`, `</nav>`, `</header>`
2. Then `<main>` with 3 sections: `<section id="home"><h2>Home</h2></section>`, the same with `projects` and `contact`, then `</main>`
3. Then `<footer><p>Made by Sam</p></footer>`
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
1. In `<section id="home">`, add `<img src="me.png" alt="My robot avatar" class="avatar">`
2. Change the h2 to `<h2>Hi, I'm Sam!</h2>` and add `<p>I build websites, apps and games.</p>`
3. Add `<a class="button" href="#projects">See my projects</a>`
4. In **style.css**: `#home { text-align: center; }` and `.avatar { width: 120px; border-radius: 50%; }`
5. And: `.button { background-color: tomato; color: white; padding: 10px 20px; border-radius: 8px; text-decoration: none; }`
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
1. In `<section id="projects">`, under the h2, add `<div class="projects">`
2. Add 3 cards like: `<article class="project"><h3>❓ Quiz App</h3><p>A quiz with scores.</p><a href="https://sam.github.io/quiz-app/">Play it</a></article>`
3. Close `</div>`.
4. In **style.css**: `.projects { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; }`
5. And: `.project { padding: 16px; border: 2px solid #1d2433; border-radius: 12px; }`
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
1) In `<section id="contact">`, under the h2, add:

    <form id="contact-form">
      <label>Your name <input id="name" name="name" required></label>
      <label>Message <textarea id="msg" name="message" required></textarea></label>
      <button>Send</button>
    </form>
    <p id="thanks"></p>

2) Type this in **app.js**:

    const form = document.querySelector("#contact-form");
    const thanks = document.querySelector("#thanks");

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = document.querySelector("#name").value.trim();
      thanks.textContent = "Thanks, " + name + "! This is a practice form, so nothing was sent.";
      form.reset();
    });
--- steps
1. Do the 2 parts above.
2. Fill in the form and press **Send**!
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
At the top of **style.css**, add:

    :root {
      --main: #0f8a6a;
      --light: #e8f8f2;
    }

Then use the colour with `var(--main)`, like this:

    header { display: flex; justify-content: space-between; align-items: center; padding: 12px 24px; background-color: var(--main); color: white; }
    nav a { color: white; margin-left: 16px; }
    footer { text-align: center; padding: 12px; background-color: var(--light); }

And change the `.button` background to `var(--main)`.
--- steps
1. Do the parts above.
2. Change `--main` to another colour and press **Show my page**!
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
1) In the `<head>` of **index.html**, under `<meta charset="utf-8">`, add:

    <meta name="description" content="Sam's portfolio: websites, apps and games I built.">

2) Change the footer to:

      <footer>
        <p>Made by Sam · <span id="year"></span> · <a href="#home">Back to top</a></p>
      </footer>

3) At the end of **app.js**, add:

    document.querySelector("#year").textContent = new Date().getFullYear();
--- steps
1. Do the 3 parts above.
2. Then press **Download my project** and follow **Publish it** in the Brief!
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
