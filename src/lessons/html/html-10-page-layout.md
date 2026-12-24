---
number: 10
title: Page Layout Tags
tagline: Organise your website like a pro blueprint.
status: full
minutes: 40
---

Look at almost any website and you'll see the same parts: a **header** across the top, a **menu**, the **main** content in sections, and a **footer** at the bottom. HTML has a tag for each of these parts. The card shows them: `<header>`, `<nav>`, `<main>`, `<section>` and `<footer>`. They're called **semantic** tags, which means tags with meaning.

Two small slips on the card: the label above the house picture says `<heaar>`, and the first line of the code example says `<headev>`. Both should be `<header>`.

## Why not just use `<div>`?

You *could* build a whole page from `<div>` boxes, and lots of old websites did. But then nobody can tell which box is the menu and which is the main content:

```html run
<div>
  <div>My Site</div>
  <div><a href="#about">About</a></div>
</div>
<div>
  <div><p>Welcome!</p></div>
</div>
```

Semantic tags look exactly the same on the page, but they **describe** each part. That helps:

- **screen readers**, which let people jump straight to the menu or the main content,
- **search engines**, which can tell your main content from the menu and footer,
- **you and other developers**, because the code explains itself.

```quiz
--- kind
choice
--- question
Why use `<header>`, `<nav>` and `<main>` instead of plain `<div>`s?
--- right
They tell the browser and screen readers what each part is
--- wrong
They look prettier without CSS
Divs don't work any more
```

```quiz
--- kind
choice
--- question
What are tags like `<main>` and `<nav>` called?
--- right
Semantic (meaningful) tags
--- wrong
Inline tags
Empty tags
```

## `<header>` and `<nav>`

`<header>` holds the top part of the page: usually the site name or logo, and often the menu. `<nav>` (short for **navigation**) holds the main menu links.

```html run
<header>
  <h1>My Site</h1>
  <nav>
    <a href="#about">About</a>
    <a href="#games">Games</a>
  </nav>
</header>
```

`<nav>` is for the **main** groups of links that get around your site, not every link on the page. It's very common to put a `<ul>` list of links inside it (Topic 7).

```try
--- lang
html
--- title
Build a header
--- steps
1. Make a `<header>`.
2. Inside it, an `<h1>` that says `Robot Club`.
3. Under the `<h1>`, still inside the header, a `<nav>` with two links: `Home` to `index.html` and `Join` to `join.html`.
--- starter

--- tests
test('The header holds an h1 "Robot Club"', () => expect(textOf("header h1")).toBe("Robot Club"));
test("The nav is inside the header", () => check(find("header nav") !== null, "Put the <nav> inside the <header>."));
test("The nav has the two links", () => expect(findAll("header nav a").map((a) => a.textContent.trim() + " > " + a.getAttribute("href"))).toEqual(["Home > index.html", "Join > join.html"]));
--- hint
`<header>`, `<h1>`, then `<nav>` with two `<a>` links, `</nav>`, `</header>`.
--- solution
<header>
  <h1>Robot Club</h1>
  <nav>
    <a href="index.html">Home</a>
    <a href="join.html">Join</a>
  </nav>
</header>
```

```quiz
--- kind
choice
--- question
Which tag holds the main menu links?
--- right
`<nav>`
--- wrong
`<menu-links>`
`<footer>`
```

## `<main>` and `<section>`

`<main>` holds the **main content** of the page: the part that's different on every page. There should be only **one** `<main>` per page, and it doesn't include the header or footer.

`<section>` splits the main content into **themed parts**, each usually with its own heading.

```html run
<main>
  <section id="about">
    <h2>About</h2>
    <p>I build robots and games.</p>
  </section>
  <section id="games">
    <h2>Games</h2>
    <p>My best game is Space Dodge.</p>
  </section>
</main>
```

Giving sections an `id` means the menu links can jump to them, like in Topic 5.

### `<article>` and `<aside>`

Two more layout tags you'll see:

- `<article>` is a complete piece that would make sense on its own: a blog post, a news story, a product card.
- `<aside>` is for side content related to the page, like a "Did you know?" box or a list of related links.

```html run
<main>
  <article>
    <h2>My Trip to the Zoo</h2>
    <p>We saw lions, giraffes and a sleepy panda.</p>
  </article>
  <aside>
    <h3>Did you know?</h3>
    <p>Pandas eat bamboo for up to 14 hours a day.</p>
  </aside>
</main>
```

```try
--- lang
html
--- title
Main content
--- steps
1. Make a `<main>`.
2. Inside it, two `<section>` elements.
3. Section 1: an `<h2>` `Pets` and a paragraph `I have a cat.`
4. Section 2: an `<h2>` `Hobbies` and a paragraph `I like drawing.`
--- starter

--- tests
test("There is one main", () => expect(findAll("main").length).toBe(1));
test("It holds two sections", () => expect(findAll("main > section").length).toBe(2));
test("The section headings are right", () => expect(findAll("main section h2").map((h) => h.textContent.trim())).toEqual(["Pets", "Hobbies"]));
test("The paragraphs are right", () => expect(findAll("main section p").map((p) => p.textContent.trim())).toEqual(["I have a cat.", "I like drawing."]));
--- hint
`<main>`, then `<section>` + heading + paragraph + `</section>` twice, then `</main>`.
--- solution
<main>
  <section>
    <h2>Pets</h2>
    <p>I have a cat.</p>
  </section>
  <section>
    <h2>Hobbies</h2>
    <p>I like drawing.</p>
  </section>
</main>
```

```quiz
--- kind
choice
--- question
How many `<main>` elements should a page have?
--- right
One
--- wrong
One per section
As many as you like
```

## `<footer>`

`<footer>` sits at the bottom of the page: copyright notes, contact details and extra links.

```html run
<footer>
  <p><small>© 2026 My Site</small></p>
  <p><a href="contact.html">Contact me</a></p>
</footer>
```

`©` is the copyright symbol. You can also write it as the entity `&copy;`.

```quiz
--- kind
choice
--- question
What usually goes in the `<footer>`?
--- right
Small print like copyright, contact links and credits
--- wrong
The page title and main menu
The main content
```

```quiz
--- kind
choice
--- question
Where does the `<footer>` usually go?
--- right
At the bottom of the page
--- wrong
At the top
Inside the `<head>`
```

## The whole page

Here are all the parts together, inside a full page. This is the blueprint almost every website follows:

```html run
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>My Site</title>
  </head>
  <body>
    <header>
      <h1>My Site</h1>
      <nav>
        <a href="#about">About</a>
      </nav>
    </header>
    <main>
      <section id="about">
        <h2>About</h2>
        <p>Welcome!</p>
      </section>
    </main>
    <footer>
      <small>2026</small>
    </footer>
  </body>
</html>
```

Remember: `<header>` is a part of the **visible page**, inside `<body>`. It's not the same as `<head>`, which holds the title and other information about the page.

```try
--- lang
html
--- title
Add the footer
--- steps
1. Add a `<footer>` at the bottom, after `</main>`.
2. Inside it, a paragraph that says `Made by me`.
--- starter
<header>
  <h1>Cake Shop</h1>
</header>
<main>
  <p>The best cakes in town!</p>
</main>
--- tests
test('The footer says "Made by me"', () => expect(textOf("footer p")).toBe("Made by me"));
test("The footer comes after main", () => expect(find("main")?.nextElementSibling?.tagName).toBe("FOOTER"));
--- hint
`<footer>`, `<p>Made by me</p>`, `</footer>` at the end.
--- solution
<header>
  <h1>Cake Shop</h1>
</header>
<main>
  <p>The best cakes in town!</p>
</main>
<footer>
  <p>Made by me</p>
</footer>
```

```quiz
--- kind
choice
--- question
Which order fits most pages?
--- right
`<header>`, `<main>`, `<footer>`
--- wrong
`<footer>`, `<main>`, `<header>`
`<main>`, `<footer>`, `<header>`
```

## Common mistakes

**1. Mixing up `<head>` and `<header>`.** `<head>` holds page information and is never visible. `<header>` is the visible top of the page, inside `<body>`.

**2. More than one `<main>`.** A page has one main content area.

**3. Putting the header or footer inside `<main>`.** They usually sit beside it, not inside.

**4. A `<section>` with no heading.** Sections are themed parts, so each normally starts with a heading. If it doesn't need one, a `<div>` may fit better.

**5. Using `<nav>` for every link.** Keep it for the main menus.

```quiz
--- kind
choice
--- question
Which is a mistake?
--- right
Putting the page's main menu in a `<footer>` instead of `<nav>`
--- wrong
Using one `<main>`
Putting `<nav>` inside `<header>`
```

## Recap

- Semantic tags describe the parts of a page. They look like `<div>`, but they have meaning.
- `<header>` = the top, `<nav>` = the main menu, `<main>` = the main content (only one).
- `<section>` = a themed part, `<article>` = a stand-alone piece, `<aside>` = side content.
- `<footer>` = the bottom of the page.

Next up is **Topic 11: Forms: Inputs & Labels**, where visitors can type information into your page.

```exercise
--- lang
html
--- title
Header with a title
--- case
A gaming site needs its top part. Make a `<header>` with an `<h1>` that says `Game Zone`.
--- steps
1. Make a `<header>` containing an `<h1>` that says `Game Zone`.
--- starter

--- tests
test('The header holds an h1 "Game Zone"', () => expect(textOf("header h1")).toBe("Game Zone"));
--- hint
`<header><h1>Game Zone</h1></header>`
--- solution
<header>
  <h1>Game Zone</h1>
</header>
```

```exercise
--- lang
html
--- title
A menu
--- case
The site needs a main menu. Make a `<nav>` with three links: `Home` to `index.html`, `News` to `news.html` and `Shop` to `shop.html`.
--- steps
1. Make a `<nav>` with three links: `Home` to `index.html`, `News` to `news.html`, `Shop` to `shop.html`.
--- starter

--- tests
test("The nav has the three links", () => expect(findAll("nav a").map((a) => a.textContent.trim() + " > " + a.getAttribute("href"))).toEqual(["Home > index.html", "News > news.html", "Shop > shop.html"]));
--- hint
`<nav>` with three `<a>` tags inside.
--- solution
<nav>
  <a href="index.html">Home</a>
  <a href="news.html">News</a>
  <a href="shop.html">Shop</a>
</nav>
```

```exercise
--- lang
html
--- title
A section
--- case
A page section is about pets. Make a `<section>` with the id `pets`, holding an `<h2>` `My Pets` and a paragraph `I have two fish.`
--- steps
1. Make a `<section>` with the id `pets`.
2. Inside: an `<h2>` that says `My Pets` and a paragraph that says `I have two fish.`
--- starter

--- tests
test('The section has id="pets"', () => expect(find("section")?.id).toBe("pets"));
test("The heading and paragraph are inside it", () => { expect(textOf("#pets h2")).toBe("My Pets"); expect(textOf("#pets p")).toBe("I have two fish."); });
--- hint
`<section id="pets">` ... `</section>`
--- solution
<section id="pets">
  <h2>My Pets</h2>
  <p>I have two fish.</p>
</section>
```

```exercise
--- lang
html
--- title
A footer
--- case
Every site needs small print at the bottom. Make a `<footer>` with a paragraph `© 2026 Game Zone`, all inside `<small>`.
--- steps
1. Make a `<footer>` with a paragraph: `© 2026 Game Zone`, all inside `<small>`.
--- starter

--- tests
test("The footer has the small print", () => expect(textOf("footer small")).toBe("© 2026 Game Zone"));
--- hint
`<footer><p><small>© 2026 Game Zone</small></p></footer>`. You can type `&copy;` for ©.
--- solution
<footer>
  <p><small>&copy; 2026 Game Zone</small></p>
</footer>
```

```exercise
--- lang
html
--- title
Replace the divs
--- case
This page uses plain `<div>` boxes for everything, so screen readers can't tell the parts apart. Make the first box a `<header>`, the second a `<main>` and the third a `<footer>`, closing tags included.
--- prompt
This page uses plain `<div>` boxes for everything.
--- steps
1. Change the first `<div>` into a `<header>`, the second into a `<main>` and the third into a `<footer>`.
2. Remember to change the closing tags too.
--- starter
<div>
  <h1>Fish Facts</h1>
</div>
<div>
  <p>Sharks never stop swimming.</p>
</div>
<div>
  <small>2026</small>
</div>
--- tests
test("The page has a header, main and footer, in order", () => expect(Array.from(document.body.children).map((e) => e.tagName)).toEqual(["HEADER", "MAIN", "FOOTER"]));
test("There are no divs left", () => expect(findAll("div").length).toBe(0));
--- hint
`<div>` ... `</div>` becomes `<header>` ... `</header>`, and so on.
--- solution
<header>
  <h1>Fish Facts</h1>
</header>
<main>
  <p>Sharks never stop swimming.</p>
</main>
<footer>
  <small>2026</small>
</footer>
```

```exercise
--- lang
html
--- title
Fix head and header
--- case
Someone used `<head>` where they meant `<header>`, so the visible title is in the wrong kind of element. Fix the top part so it uses `<header>`.
--- prompt
Someone used `<head>` where they meant `<header>`, so the title isn't where it should be.
--- steps
1. Change the visible top part to use `<header>` and `</header>`.
--- starter
<head>
  <h1>Space Base</h1>
</head>
<main>
  <p>Welcome, astronauts.</p>
</main>
--- tests
test('The h1 "Space Base" is inside a header', () => expect(textOf("header h1")).toBe("Space Base"));
test("Your code uses <header>, not <head>", () => check(/<header>/.test(source()) && !/<head>/.test(source()), "Change <head> to <header> and </head> to </header>."));
--- hint
`<head>` is never visible. The top of the visible page is `<header>`.
--- solution
<header>
  <h1>Space Base</h1>
</header>
<main>
  <p>Welcome, astronauts.</p>
</main>
```

```exercise
--- lang
html
--- title
Article and aside
--- case
A travel blog has a main story and a side note. Make a `<main>` with an `<article>` (an `<h2>` `Volcano Trip` and a paragraph `The lava was glowing!`) and an `<aside>` with a paragraph `Fun fact: lava can be over 1000°C.`
--- steps
1. Make a `<main>` with an `<article>` and an `<aside>` inside.
2. Article: an `<h2>` `Volcano Trip` and a paragraph `The lava was glowing!`
3. Aside: a paragraph `Fun fact: lava can be over 1000°C.`
--- starter

--- tests
test("The article is inside main, with the right heading and text", () => { expect(textOf("main article h2")).toBe("Volcano Trip"); expect(textOf("main article p")).toBe("The lava was glowing!"); });
test("The aside is inside main, with the fun fact", () => expect(textOf("main aside p")).toBe("Fun fact: lava can be over 1000°C."));
--- hint
`<main>`, `<article>...</article>`, `<aside>...</aside>`, `</main>`
--- solution
<main>
  <article>
    <h2>Volcano Trip</h2>
    <p>The lava was glowing!</p>
  </article>
  <aside>
    <p>Fun fact: lava can be over 1000°C.</p>
  </aside>
</main>
```

```exercise
--- lang
html
--- title
Menu that jumps
--- case
The menu link should jump down to the About section. Make the `About` link in the `<nav>` go to the section with the id `about`, and give the section that id.
--- steps
1. In the `<nav>`, make the link `About` jump to the section with the id `about`.
2. Give the section the id `about`.
--- starter
<header>
  <nav>
    <a href="">About</a>
  </nav>
</header>
<main>
  <section>
    <h2>About</h2>
    <p>Welcome!</p>
  </section>
</main>
--- tests
test("The link goes to #about", () => expect(find("nav a")?.getAttribute("href")).toBe("#about"));
test('The section has id="about"', () => expect(find("section")?.id).toBe("about"));
--- hint
`href="#about"` and `<section id="about">`
--- solution
<header>
  <nav>
    <a href="#about">About</a>
  </nav>
</header>
<main>
  <section id="about">
    <h2>About</h2>
    <p>Welcome!</p>
  </section>
</main>
```

```exercise
--- lang
html
--- title
The card's page
--- case
Build the page from the card. A `<header>` with an `<h1>` `My Site` and a `<nav>` with a link `About` to `#about`; a `<main>` with a `<section>` (id `about`) holding a paragraph `Welcome!`; and a `<footer>` with `<small>2026</small>`.
--- steps
1. A `<header>` with an `<h1>` `My Site` and a `<nav>` with a link `About` to `#about`.
2. A `<main>` with a `<section>` (id `about`) holding a paragraph `Welcome!`
3. A `<footer>` with `<small>2026</small>`.
--- starter

--- tests
test("Header with title and menu link", () => { expect(textOf("header h1")).toBe("My Site"); expect(find("header nav a")?.getAttribute("href")).toBe("#about"); });
test("Main with the about section", () => { expect(find("main section")?.id).toBe("about"); expect(textOf("main section p")).toBe("Welcome!"); });
test("Footer with 2026 in small print", () => expect(textOf("footer small")).toBe("2026"));
test("Header, main and footer are in order", () => expect(Array.from(document.body.children).map((e) => e.tagName)).toEqual(["HEADER", "MAIN", "FOOTER"]));
--- hint
This is the card's example, with the `<header>` typo fixed.
--- solution
<header>
  <h1>My Site</h1>
  <nav><a href="#about">About</a></nav>
</header>
<main>
  <section id="about">
    <p>Welcome!</p>
  </section>
</main>
<footer>
  <small>2026</small>
</footer>
```

```exercise
--- lang
html
--- title
Challenge: full blueprint
--- case
Build a full page for a pet club. It has `<!DOCTYPE html>`, `<html lang="en">`, a head with the title `Pet Club`, and a body with a `<header>` (an `<h1>` `Pet Club` and a `<nav>` holding a `<ul>` of two links: `Cats` to `#cats`, `Dogs` to `#dogs`) and a `<main>` with two sections with the ids `cats` and `dogs`, each with an `<h2>` (`Cats`, `Dogs`) and a paragraph of your choice.
--- steps
1. Write a complete page with `<!DOCTYPE html>`, `<html lang="en">`, a head with the title `Pet Club`, and a body.
2. In the body: a `<header>` with an `<h1>` `Pet Club` and a `<nav>` holding a `<ul>` of two links: `Cats` to `#cats`, `Dogs` to `#dogs`.
3. A `<main>` with two sections, ids `cats` and `dogs`, each with an `<h2>` (`Cats`, `Dogs`) and a paragraph of your choice.
4. A `<footer>` with a paragraph `Thanks for visiting!`
--- starter

--- tests
test("It's a complete page", () => { check(/^\s*<!DOCTYPE html>/i.test(source()), "Start with <!DOCTYPE html>."); expect(document.title).toBe("Pet Club"); });
test("The header has the title and a nav list of two links", () => { expect(textOf("header h1")).toBe("Pet Club"); expect(findAll("header nav ul li a").map((a) => a.getAttribute("href"))).toEqual(["#cats", "#dogs"]); });
test("Main has the two sections with the right ids and headings", () => expect(findAll("main section").map((s) => s.id + ":" + s.querySelector("h2")?.textContent.trim())).toEqual(["cats:Cats", "dogs:Dogs"]));
test("Each section has a paragraph", () => expect(findAll("main section").every((s) => s.querySelector("p")?.textContent.trim().length > 0)).toBe(true));
test("The footer says thanks", () => expect(textOf("footer p")).toBe("Thanks for visiting!"));
--- hint
Start from the whole-page example in the lesson, then add the list in the nav and the second section.
--- solution
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Pet Club</title>
  </head>
  <body>
    <header>
      <h1>Pet Club</h1>
      <nav>
        <ul>
          <li><a href="#cats">Cats</a></li>
          <li><a href="#dogs">Dogs</a></li>
        </ul>
      </nav>
    </header>
    <main>
      <section id="cats">
        <h2>Cats</h2>
        <p>Cats love to nap in the sun.</p>
      </section>
      <section id="dogs">
        <h2>Dogs</h2>
        <p>Dogs love to play fetch.</p>
      </section>
    </main>
    <footer>
      <p>Thanks for visiting!</p>
    </footer>
  </body>
</html>
```
