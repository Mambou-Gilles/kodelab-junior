---
number: 14
title: "Mini Project: My First Website"
tagline: Build an "About Me" page with everything you've learned.
status: full
minutes: 50
---

Time to build something real! In this project you'll make an **"About Me" page**, the classic first website of almost every web developer. The card shows the plan: a header with your title, a main part with a picture, your bio and your hobbies, a contact form, and a footer.

You'll use almost every topic from this course. The lesson builds the page step by step, and the **Test knowledge** tests then walk you through building your own version, piece by piece. By the end you'll have a complete web page you could put online. You can use the practice picture `me.png` for your photo, or any of the others.

## Step 1: plan your page

Professionals plan before they code. Sketch the parts of your page from top to bottom:

| Part | Tag | What goes in it |
| --- | --- | --- |
| Top | `<header>` | Your name as the `<h1>`, and a menu (`<nav>`) |
| About me | `<section>` in `<main>` | A photo (`<img>`) and a short bio (`<p>`) |
| Hobbies | `<section>` | A list (`<ul>`) |
| Favourites | `<section>` | A table (`<table>`) |
| Say hello | `<section>` | A contact form (`<form>`) |
| Bottom | `<footer>` | A copyright line |

Giving each section an `id` lets the menu jump straight to it.

```quiz
--- kind
choice
--- question
What is a good first step before writing a website?
--- right
Plan the parts on paper: header, sections, footer
--- wrong
Write every line of CSS first
Pick the font colour
```

```quiz
--- kind
choice
--- question
Why plan first?
--- right
You know what to build, so the HTML is quicker to write
--- wrong
Planning makes the page load faster
It's required by law
```

## Step 2: the skeleton and the header

Every page starts with the skeleton from Topic 2. Then the header goes at the top of the body, with your name and a menu that links to the sections you're about to build.

```html run
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Hi, I'm Alex!</title>
  </head>
  <body>
    <header>
      <h1>Hi, I'm Alex!</h1>
      <nav>
        <a href="#about">About</a>
        <a href="#hobbies">Hobbies</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  </body>
</html>
```

```quiz
--- kind
choice
--- question
What goes at the top of every page you write?
--- right
`<!DOCTYPE html>`, then `<html>`, `<head>` and `<body>`
--- wrong
A `<footer>`
A form
```

```quiz
--- kind
choice
--- question
What usually goes in the `<header>` of a personal page?
--- right
Your name and the menu
--- wrong
Your contact form
The copyright line
```

## Step 3: about me

Inside `<main>`, the first section introduces you: a photo with good alt text, and a paragraph with a few important words picked out.

```html run
<main>
  <section id="about">
    <h2>About me</h2>
    <img src="me.png" alt="Alex smiling" width="120">
    <p>I'm 12 and I love <strong>coding</strong> and <em>drawing robots</em>.</p>
  </section>
</main>
```

```try
--- lang
html
--- title
Your about section
--- steps
1. Make a `<section>` with `id="about"`.
2. Inside: an `<h2>` that says `About me`.
3. A picture `me.png`, `120` wide, with good alt text (any description you like).
4. A paragraph about you that has at least one `<strong>` word.
--- starter

--- tests
test('The section has id="about" and the heading "About me"', () => { expect(find("section")?.id).toBe("about"); expect(textOf("#about h2")).toBe("About me"); });
test("The picture is me.png, 120 wide", () => { expect(find("#about img")?.getAttribute("src")).toBe("me.png"); expect(find("#about img")?.getAttribute("width")).toBe("120"); });
test("The picture has alt text", () => check((find("#about img")?.getAttribute("alt") || "").trim().length > 2, "Describe the picture in the alt text."));
test("Your paragraph has a strong word", () => check(find("#about p strong") !== null, "Make at least one word <strong>."));
--- hint
Copy the shape of the example in Learn and change the words to be about you.
--- solution
<section id="about">
  <h2>About me</h2>
  <img src="me.png" alt="Me smiling at the camera" width="120">
  <p>I love <strong>football</strong> and making games.</p>
</section>
```

```quiz
--- kind
choice
--- question
Which tag is best for the title of the "About me" section?
--- right
`<h2>`
--- wrong
`<h1>` (a second one)
`<p>`
```

## Step 4: hobbies and favourites

A list is perfect for hobbies, and a table is perfect for favourites, because each favourite has a **type** and a **name**.

```html run
<section id="hobbies">
  <h2>My hobbies</h2>
  <ul>
    <li>Games</li>
    <li>Robots</li>
    <li>Football</li>
  </ul>
</section>
<section>
  <h2>My favourites</h2>
  <table>
    <tr>
      <th>Thing</th>
      <th>Favourite</th>
    </tr>
    <tr>
      <td>Food</td>
      <td>Pizza</td>
    </tr>
    <tr>
      <td>Colour</td>
      <td>Green</td>
    </tr>
  </table>
</section>
```

```quiz
--- kind
choice
--- question
Which element is best for a list of hobbies?
--- right
`<ul>` with `<li>`s
--- wrong
Several `<br>` tags
A `<table>`
```

```quiz
--- kind
choice
--- question
Which element shows a photo of your favourite place, with words under it?
--- right
`<figure>` with `<img>` and `<figcaption>`
--- wrong
`<a>` with `<br>`
`<p>` with `<small>`
```

## Step 5: a contact form

Visitors can say hello with a small form. Remember the label-and-id pairs, the `name` attributes and a submit button.

```html run
<section id="contact">
  <h2>Say hello</h2>
  <form>
    <label for="msg">Message:</label>
    <input id="msg" name="msg" type="text">
    <button type="submit">Send!</button>
  </form>
</section>
```

Type a message and press **Send!** to see what the form would send.

```try
--- lang
html
--- title
Your contact form
--- steps
1. Make a `<section>` with `id="contact"` and an `<h2>`: `Say hello`.
2. Inside, a `<form>` with a label `Message:` connected to a text input (`id` and `name` `msg`).
3. A submit button that says `Send!`
--- starter

--- tests
test('The contact section has the heading "Say hello"', () => { expect(find("section")?.id).toBe("contact"); expect(textOf("#contact h2")).toBe("Say hello"); });
test("The message box is labelled and named", () => { expect(find("#msg")?.labels?.[0]?.textContent.trim()).toBe("Message:"); expect(find("#msg")?.getAttribute("name")).toBe("msg"); });
test('The submit button says "Send!"', () => expect(find('#contact button[type="submit"]')?.textContent.trim()).toBe("Send!"));
test("Sending the form sends your message", () => { find("#msg").value = "Hi"; sendForm(find("form")); expect(logged().some((l) => l.includes("msg = Hi"))).toBe(true); });
--- hint
Copy the shape of the example in Learn.
--- solution
<section id="contact">
  <h2>Say hello</h2>
  <form>
    <label for="msg">Message:</label>
    <input id="msg" name="msg" type="text">
    <button type="submit">Send!</button>
  </form>
</section>
```

```quiz
--- kind
choice
--- question
What does every box in your contact form need?
--- right
A `<label>` and a `name`
--- wrong
A `<table>`
A video
```

## Step 6: the footer, and checking your work

The footer finishes the page:

```html run
<footer>
  <p><small>&copy; 2026 Alex. Made with HTML!</small></p>
</footer>
```

Before you call a page finished, professionals check it. Use this list:

- Does the page start with `<!DOCTYPE html>`, and does it have a `<title>`?
- Is there exactly one `<h1>`? Do the other headings go in order?
- Does every image have useful `alt` text?
- Does every form box have a connected label?
- Are all tags closed, in the right order?
- Is your code indented so it's easy to read?

There's also a free official checker, the **W3C Markup Validation Service** (validator.w3.org), which finds mistakes in any HTML you paste into it.

```quiz
--- kind
choice
--- question
Which is a good way to check your page?
--- right
Open it in the browser and click every link
--- wrong
Never open it
Only look at the code
```

```quiz
--- kind
choice
--- question
Which free tool checks your HTML for mistakes?
--- right
The W3C validator
--- wrong
A spell checker for emails
The calculator
```

## Putting it online

Your page is one file, which you'd save as `index.html`. To share it with the world, you put it on a **web host**. Some are free for simple pages, such as GitHub Pages, which is how this course is published! You'll also learn more about this later.

```quiz
--- kind
choice
--- question
What is a free way to put your website online?
--- right
GitHub Pages
--- wrong
Printing it
Saving it on a USB stick
```

```quiz
--- kind
choice
--- question
What should your main page's file be called so it opens first?
--- right
`index.html`
--- wrong
`main-page-final.html`
`start.txt`
```

## Recap

- Plan your page into parts before you code.
- Build it in layers: skeleton, header, main sections, footer.
- Use the right tag for each job: headings, paragraphs, images, lists, tables, forms.
- Check your work with a checklist or the W3C validator before you share it.

Next up is the last HTML topic, **Topic 15: What Next: Meet CSS**, where your page gets colours and style!

```exercise
--- lang
html
--- title
1. The skeleton
--- case
You're building your own About Me page, one step at a time; each step starts from the last. Start with the full skeleton: `<!DOCTYPE html>`, `<html lang="en">`, a head with `<meta charset="utf-8">` and the title `About Me`, and an empty body for now.
--- prompt
In these exercises you'll build your own About Me page, one step at a time. Each step starts with the work from the step before.
--- steps
1. Write the full skeleton: `<!DOCTYPE html>`, `<html lang="en">`, head and body.
2. In the head: `<meta charset="utf-8">` and the title `About Me`.
3. Leave the body empty for now.
--- starter

--- tests
test("It starts with <!DOCTYPE html>", () => check(/^\s*<!DOCTYPE html>/i.test(source()), "Start with <!DOCTYPE html>."));
test('It has <html lang="en">, a head and a body', () => check(/<html\s+lang="en"\s*>/i.test(source()) && /<head>/i.test(source()) && /<body>/i.test(source()), 'Include <html lang="en">, <head> and <body>.'));
test("The head has the charset and the title", () => { check(/<meta\s+charset="utf-8"\s*\/?>/i.test(source()), 'Add <meta charset="utf-8">.'); expect(document.title).toBe("About Me"); });
--- hint
The skeleton from Topic 2, with the title `About Me`.
--- solution
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>About Me</title>
  </head>
  <body>
  </body>
</html>
```

```exercise
--- lang
html
--- title
2. The header
--- case
Your page needs a top part. Inside the body, add a `<header>` with an `<h1>` that says `Hi, I'm` and your name (for example `Hi, I'm Alex!`), and under it a `<nav>` with three links: `About` to `#about`, `Hobbies` to `#hobbies` and `Contact` to `#contact`.
--- steps
1. Inside the body, add a `<header>`.
2. In it, an `<h1>` that says `Hi, I'm` and your name, for example `Hi, I'm Alex!`
3. Under the `<h1>`, a `<nav>` with three links: `About` to `#about`, `Hobbies` to `#hobbies`, `Contact` to `#contact`.
--- starter
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>About Me</title>
  </head>
  <body>

  </body>
</html>
--- tests
test("The header has an h1 that starts with Hi, I'm", () => check(/^Hi, I'm \S/.test(textOf("header h1") || ""), "Write an <h1> like: Hi, I'm Alex!"));
test("The nav has the three links", () => expect(findAll("header nav a").map((a) => a.textContent.trim() + " > " + a.getAttribute("href"))).toEqual(["About > #about", "Hobbies > #hobbies", "Contact > #contact"]));
--- hint
`<header>`, `<h1>Hi, I'm Alex!</h1>`, `<nav>` with three `<a>` links, `</nav>`, `</header>`.
--- solution
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>About Me</title>
  </head>
  <body>
    <header>
      <h1>Hi, I'm Alex!</h1>
      <nav>
        <a href="#about">About</a>
        <a href="#hobbies">Hobbies</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  </body>
</html>
```

```exercise
--- lang
html
--- title
3. About me
--- case
Now tell people about yourself. Under the header, add a `<main>` with a `<section id="about">`: an `<h2>` `About me`, the picture `me.png` (`120` wide, with alt text) and a paragraph about you, with at least one word in `<strong>` and one in `<em>`.
--- steps
1. Under the header, add a `<main>`.
2. In it, a `<section id="about">` with an `<h2>` `About me`, the picture `me.png` (120 wide, with alt text) and a paragraph about you.
3. Make at least one word in the paragraph `<strong>` and one `<em>`.
--- starter
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>About Me</title>
  </head>
  <body>
    <header>
      <h1>Hi, I'm Alex!</h1>
      <nav>
        <a href="#about">About</a>
        <a href="#hobbies">Hobbies</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>

  </body>
</html>
--- tests
test("There is a main with the about section", () => { expect(find("main section")?.id).toBe("about"); expect(textOf("#about h2")).toBe("About me"); });
test("The picture is me.png, 120 wide, with alt text", () => { const img = find("#about img"); expect(img?.getAttribute("src")).toBe("me.png"); expect(img?.getAttribute("width")).toBe("120"); check((img?.getAttribute("alt") || "").trim().length > 2, "Add useful alt text."); });
test("The paragraph has a strong word and an em word", () => check(find("#about p strong") !== null && find("#about p em") !== null, "Use <strong> and <em> in your paragraph."));
--- hint
`<main>`, then the section from the lesson, then `</main>`, all before `</body>`.
--- solution
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>About Me</title>
  </head>
  <body>
    <header>
      <h1>Hi, I'm Alex!</h1>
      <nav>
        <a href="#about">About</a>
        <a href="#hobbies">Hobbies</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
    <main>
      <section id="about">
        <h2>About me</h2>
        <img src="me.png" alt="Alex smiling" width="120">
        <p>I'm 12 and I love <strong>coding</strong> and <em>drawing robots</em>.</p>
      </section>
    </main>
  </body>
</html>
```

```exercise
--- lang
html
--- title
4. Hobbies
--- case
Share your hobbies. Inside `<main>`, after the about section, add `<section id="hobbies">` with an `<h2>` `My hobbies` and a bullet list of at least **three** hobbies.
--- steps
1. Inside `<main>`, after the about section, add `<section id="hobbies">`.
2. Give it an `<h2>` `My hobbies` and a bullet list with at least **three** hobbies.
--- starter
<main>
  <section id="about">
    <h2>About me</h2>
    <img src="me.png" alt="Alex smiling" width="120">
    <p>I'm 12 and I love <strong>coding</strong> and <em>drawing robots</em>.</p>
  </section>

</main>
--- tests
test('The hobbies section has the heading "My hobbies"', () => { expect(find("main #hobbies")?.tagName).toBe("SECTION"); expect(textOf("#hobbies h2")).toBe("My hobbies"); });
test("It has a bullet list of at least three hobbies", () => check(findAll("#hobbies ul > li").filter((li) => li.textContent.trim()).length >= 3, "Add a <ul> with at least three <li> items."));
test("It comes after the about section", () => expect(find("#about")?.nextElementSibling?.id).toBe("hobbies"));
--- hint
`<section id="hobbies">`, `<h2>My hobbies</h2>`, a `<ul>`, `</section>`.
--- solution
<main>
  <section id="about">
    <h2>About me</h2>
    <img src="me.png" alt="Alex smiling" width="120">
    <p>I'm 12 and I love <strong>coding</strong> and <em>drawing robots</em>.</p>
  </section>
  <section id="hobbies">
    <h2>My hobbies</h2>
    <ul>
      <li>Games</li>
      <li>Robots</li>
      <li>Football</li>
    </ul>
  </section>
</main>
```

```exercise
--- lang
html
--- title
5. Favourites table
--- case
Show your favourite things in a table. Add a `<section>` with an `<h2>` `My favourites` and a table with a header row `Thing` / `Favourite` and at least **two** rows below it (for example `Food` / `Pizza`).
--- steps
1. Add a `<section>` with an `<h2>` `My favourites`.
2. In it, a table with a header row `Thing` / `Favourite`, and at least **two** rows below it (for example `Food` / `Pizza`).
--- starter

--- tests
test('The section has the heading "My favourites"', () => expect(textOf("section h2")).toBe("My favourites"));
test("The header row is Thing, Favourite", () => expect(findAll("section table th").map((c) => c.textContent.trim())).toEqual(["Thing", "Favourite"]));
test("There are at least two rows of favourites, two cells each", () => { const rows = findAll("section table tr").filter((r) => r.querySelectorAll("td").length); check(rows.length >= 2, "Add at least two rows with <td> cells."); expect(rows.every((r) => r.querySelectorAll("td").length === 2)).toBe(true); });
--- hint
Look back at Topic 8, or at Step 4 of this lesson.
--- solution
<section>
  <h2>My favourites</h2>
  <table>
    <tr>
      <th>Thing</th>
      <th>Favourite</th>
    </tr>
    <tr>
      <td>Food</td>
      <td>Pizza</td>
    </tr>
    <tr>
      <td>Colour</td>
      <td>Green</td>
    </tr>
  </table>
</section>
```

```exercise
--- lang
html
--- title
6. Contact form
--- case
Let visitors say hello. Add `<section id="contact">` with an `<h2>` `Say hello` and a form: a labelled `Name:` text box (id and name `name`), a labelled `Message:` `<textarea>` (id and name `msg`, 3 rows), and a submit button `Send!`
--- steps
1. Add `<section id="contact">` with an `<h2>` `Say hello`.
2. A form with two labelled boxes: `Name:` (text, `id` and `name` `name`) and `Message:` (a `<textarea>`, `id` and `name` `msg`, 3 rows).
3. A submit button: `Send!`
--- starter

--- tests
test('The contact section has the heading "Say hello"', () => { expect(find("section")?.id).toBe("contact"); expect(textOf("#contact h2")).toBe("Say hello"); });
test("The name box is labelled", () => { expect(find("#contact input#name")?.getAttribute("type")).toBe("text"); expect(find("#name")?.labels?.[0]?.textContent.trim()).toBe("Name:"); expect(find("#name")?.getAttribute("name")).toBe("name"); });
test("The message box is a labelled textarea, 3 rows", () => { expect(find("#contact textarea#msg")?.getAttribute("rows")).toBe("3"); expect(find("#msg")?.labels?.[0]?.textContent.trim()).toBe("Message:"); expect(find("#msg")?.getAttribute("name")).toBe("msg"); });
test('The button says "Send!"', () => expect(find('#contact button[type="submit"]')?.textContent.trim()).toBe("Send!"));
--- hint
Put each label and box pair in its own `<p>` to keep them on separate lines.
--- solution
<section id="contact">
  <h2>Say hello</h2>
  <form>
    <p>
      <label for="name">Name:</label>
      <input id="name" name="name" type="text">
    </p>
    <p>
      <label for="msg">Message:</label>
      <textarea id="msg" name="msg" rows="3"></textarea>
    </p>
    <button type="submit">Send!</button>
  </form>
</section>
```

```exercise
--- lang
html
--- title
7. Footer
--- case
Finish with small print. Add a `<footer>` after `</main>`, with a paragraph of `<small>` text that includes `©` and the year `2026`.
--- steps
1. Add a `<footer>` after `</main>`.
2. In it, a paragraph with `<small>` text that includes `©` and the year `2026`.
--- starter
<main>
  <p>My page content.</p>
</main>

--- tests
test("The footer comes after main", () => expect(find("main")?.nextElementSibling?.tagName).toBe("FOOTER"));
test("The footer has small print with © and 2026", () => { const t = textOf("footer p small") || ""; check(t.includes("©") && t.includes("2026"), "Write something like: © 2026 Alex"); });
--- hint
`<footer><p><small>&copy; 2026 Alex</small></p></footer>`
--- solution
<main>
  <p>My page content.</p>
</main>
<footer>
  <p><small>&copy; 2026 Alex. Made with HTML!</small></p>
</footer>
```

```exercise
--- lang
html
--- title
8. Add a theme song
--- case
Add a theme song to your about section. Under the paragraph, add a paragraph `My theme song:` and below it an audio player for `song.mp3` with controls.
--- steps
1. In the about section, under the paragraph, add an audio player for `song.mp3` with controls.
2. Add a paragraph above it: `My theme song:`
--- starter
<section id="about">
  <h2>About me</h2>
  <img src="me.png" alt="Alex smiling" width="120">
  <p>I love <strong>coding</strong>.</p>

</section>
--- tests
test("There is an audio player for song.mp3 with controls in the about section", () => { const a = find("#about audio"); expect(a?.getAttribute("src")).toBe("song.mp3"); expect(a?.hasAttribute("controls")).toBe(true); });
test('A paragraph says "My theme song:" just above it', () => expect(find("#about audio")?.previousElementSibling?.textContent.trim()).toBe("My theme song:"));
--- hint
`<p>My theme song:</p>` then `<audio src="song.mp3" controls></audio>`
--- solution
<section id="about">
  <h2>About me</h2>
  <img src="me.png" alt="Alex smiling" width="120">
  <p>I love <strong>coding</strong>.</p>
  <p>My theme song:</p>
  <audio src="song.mp3" controls></audio>
</section>
```

```exercise
--- lang
html
--- title
9. Find the bugs
--- case
This page has **four** mistakes. Go through the checklist from the lesson: every picture has alt text (this one should be `alt="Sam waving"`), every label is connected to its box with matching ids (`Name:`), headings don't skip levels (no `<h1>` to `<h4>`: use `<h2>`), and every list item is closed (`Chess`).
--- prompt
This page has **four** mistakes. Use the checklist from the lesson to find them.
--- steps
1. The picture is missing its alt text: add `alt="Sam waving"`.
2. The `Name:` label isn't connected to its box: give the input the right `id`.
3. A heading jumps from `<h1>` to `<h4>`: make it an `<h2>`.
4. The list item `Chess` is missing its closing tag.
--- starter
<header>
  <h1>Hi, I'm Sam!</h1>
</header>
<main>
  <section id="about">
    <h4>About me</h4>
    <img src="me.png" width="120">
    <ul>
      <li>Chess
      <li>Music</li>
    </ul>
  </section>
  <form>
    <label for="name">Name:</label>
    <input type="text">
  </form>
</main>
--- tests
test("The picture has alt text", () => expect(find("img")?.getAttribute("alt")).toBe("Sam waving"));
test("The Name label is connected", () => expect(find("input")?.id).toBe("name"));
test('"About me" is an h2', () => { expect(textOf("#about h2")).toBe("About me"); expect(findAll("h4").length).toBe(0); });
test("Chess is closed with </li>", () => check(/<li>Chess<\/li>/.test(source()), "Write <li>Chess</li>."));
--- hint
Fix one thing at a time, and press **Check** after each fix to see which tests turn green.
--- solution
<header>
  <h1>Hi, I'm Sam!</h1>
</header>
<main>
  <section id="about">
    <h2>About me</h2>
    <img src="me.png" alt="Sam waving" width="120">
    <ul>
      <li>Chess</li>
      <li>Music</li>
    </ul>
  </section>
  <form>
    <label for="name">Name:</label>
    <input id="name" type="text">
  </form>
</main>
```

```exercise
--- lang
html
--- title
10. Challenge: the whole website
--- case
Now build the whole website from an empty editor, without looking back: your first website! The full skeleton with `lang="en"`, the charset and a title. A `<header>` with one `<h1>` and a `<nav>` linking to `#about`, `#hobbies` and `#contact`. A `<main>` with three sections: `about` (a picture with alt text and a paragraph), `hobbies` (a list of at least 3) and `contact` (a labelled text box and a submit button). And a `<footer>` with small print.
--- prompt
Now build the complete page from an empty editor, without looking back. This is your first website!
--- steps
1. The full skeleton, with `lang="en"`, the charset and a title.
2. A `<header>` with one `<h1>` and a `<nav>` linking to `#about`, `#hobbies` and `#contact`.
3. A `<main>` with three sections: `about` (picture with alt text and a paragraph), `hobbies` (a list of at least 3) and `contact` (a labelled text box and a submit button).
4. A `<footer>` with small print.
--- starter

--- tests
test("It's a complete page with a title", () => { check(/^\s*<!DOCTYPE html>/i.test(source()), "Start with <!DOCTYPE html>."); check(/<html\s+lang="en"\s*>/i.test(source()), 'Use <html lang="en">.'); check(document.title.trim().length > 0, "Give the page a <title>."); });
test("There is exactly one h1, inside the header", () => { expect(findAll("h1").length).toBe(1); check(find("header h1") !== null, "Put the <h1> in the <header>."); });
test("The nav links to the three sections", () => expect(findAll("header nav a").map((a) => a.getAttribute("href"))).toEqual(["#about", "#hobbies", "#contact"]));
test("The about section has a picture with alt text and a paragraph", () => { check((find("main #about img")?.getAttribute("alt") || "").trim().length > 2, "Give your picture alt text."); check(find("#about p") !== null, "Add a paragraph about you."); });
test("The hobbies section has a list of at least 3", () => check(findAll("main #hobbies li").length >= 3, "Add at least three hobbies in a list."));
test("The contact section has a labelled box and a submit button", () => { const i = find("main #contact input"); check(i && i.labels && i.labels.length === 1, "Connect a <label> to your input with for and id."); check(find('#contact button[type="submit"]') !== null, 'Add <button type="submit">.'); });
test("There is a footer with small print after main", () => { expect(find("main")?.nextElementSibling?.tagName).toBe("FOOTER"); check(find("footer small") !== null, "Add <small> text in the footer."); });
--- hint
Build it in the same order as exercises 1 to 7. If a test fails, the message says exactly what's missing.
--- solution
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>About Me</title>
  </head>
  <body>
    <header>
      <h1>Hi, I'm Alex!</h1>
      <nav>
        <a href="#about">About</a>
        <a href="#hobbies">Hobbies</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
    <main>
      <section id="about">
        <h2>About me</h2>
        <img src="me.png" alt="Alex smiling" width="120">
        <p>I'm 12 and I love <strong>coding</strong>.</p>
      </section>
      <section id="hobbies">
        <h2>My hobbies</h2>
        <ul>
          <li>Games</li>
          <li>Robots</li>
          <li>Football</li>
        </ul>
      </section>
      <section id="contact">
        <h2>Say hello</h2>
        <form>
          <label for="msg">Message:</label>
          <input id="msg" name="msg" type="text">
          <button type="submit">Send!</button>
        </form>
      </section>
    </main>
    <footer>
      <p><small>&copy; 2026 Alex</small></p>
    </footer>
  </body>
</html>
```
