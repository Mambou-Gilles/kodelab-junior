---
number: 5
title: Links
tagline: Connect web pages together.
status: full
minutes: 40
---

Links are what make the web a **web**: millions of pages connected to each other. The card shows the three ideas: the `<a>` tag with its `href`, the clickable link text, and `target="_blank"` to open a new tab. You'll also learn the difference between links to other websites and links to your own pages, and how to jump to a spot on the same page.

**Practice note:** links in this course don't really leave the page. When you click one, the console tells you where it **would** go.

## The `<a>` tag and `href`

A link is made with the `<a>` tag (`a` stands for **anchor**). It needs an **attribute** called `href` (short for "hypertext reference"), which holds the address to go to.

```html run
<p>Visit <a href="https://www.wikipedia.org">Wikipedia</a> to learn about anything.</p>
```

Press **Show result**, then click the link. Notice the parts:

| Part | Example | Job |
| --- | --- | --- |
| Opening tag with `href` | `<a href="https://www.wikipedia.org">` | Where the link goes |
| Link text | `Wikipedia` | The words people click |
| Closing tag | `</a>` | Ends the link |

The address always goes inside **quotes** in the `href`. Links are **inline** elements, so they can sit inside a sentence.

```try
--- lang
html
--- title
Your first link
--- steps
1. Write a paragraph: `Search on Google.`
2. Turn the word `Google` into a link to `https://www.google.com`
--- starter

--- tests
test('There is a link with the text "Google"', () => expect(textOf("a")).toBe("Google"));
test("The link goes to https://www.google.com", () => expect(find("a")?.getAttribute("href")).toBe("https://www.google.com"));
test("The link is inside the paragraph", () => expect(textOf("p")).toBe("Search on Google."));
--- hint
`<p>Search on <a href="https://www.google.com">Google</a>.</p>`
--- solution
<p>Search on <a href="https://www.google.com">Google</a>.</p>
```

```quiz
--- kind
fill
--- question
Fill in the attribute that says where the link goes.
--- code
<a ___="https://kodelab.example">Kodelab</a>
--- right
`href`
--- wrong
`src`
`link`
```

## Good link text

The words between `<a>` and `</a>` are what people click, so make them say **where the link goes**. Many people scan a page just by reading the links, and screen readers can list all the links on a page by their text.

```html run
<p>Bad: To read about tigers, <a href="https://www.example.com/tigers">click here</a>.</p>
<p>Good: Read all about <a href="https://www.example.com/tigers">tigers and where they live</a>.</p>
```

"Click here" tells you nothing when it's read on its own. "Tigers and where they live" tells you exactly what you'll get.

```quiz
--- kind
choice
--- question
Which is the best link text?
--- right
`Read the pancake recipe`
--- wrong
`Click here`
`here`
--- why
Good link text says where the link goes.
```

```quiz
--- kind
choice
--- question
Why is "click here" bad link text?
--- right
It doesn't say where the link goes
--- wrong
It is too short to click
Links can't use the word "click"
```

## Full addresses and short addresses

There are two kinds of addresses:

- An **absolute** address is the full web address, starting with `https://`. Use it to link to **another website**: `https://www.nasa.gov`
- A **relative** address is just a file name, like `about.html`. Use it to link to **another page on your own website**. The browser looks for that file next to the current page.

```html run
<h2>My Website</h2>
<p><a href="index.html">Home</a></p>
<p><a href="about.html">About me</a></p>
<p><a href="https://www.nasa.gov">NASA (another website)</a></p>
```

Most websites are made of many `.html` files that link to each other like this. The main page is usually called `index.html`.

```try
--- lang
html
--- title
Link your pages
--- steps
1. Write a link with the text `Home` that goes to `index.html`.
2. Write a link with the text `My Games` that goes to `games.html`.
3. Put each link in its own paragraph.
--- starter

--- tests
test("There are two links", () => expect(findAll("a").length).toBe(2));
test('"Home" goes to index.html', () => expect(findAll("a").find((a) => a.textContent.trim() === "Home")?.getAttribute("href")).toBe("index.html"));
test('"My Games" goes to games.html', () => expect(findAll("a").find((a) => a.textContent.trim() === "My Games")?.getAttribute("href")).toBe("games.html"));
test("Each link is in its own paragraph", () => expect(findAll("p a").length).toBe(2));
--- hint
`<p><a href="index.html">Home</a></p>` and the same shape for the games page.
--- solution
<p><a href="index.html">Home</a></p>
<p><a href="games.html">My Games</a></p>
```

```quiz
--- kind
choice
--- question
You link to `about.html` in the same folder. Which `href` works?
--- right
`href="about.html"`
--- wrong
`href="https://about"`
`href="#about.html"`
```

## Opening a new tab: `target="_blank"`

Normally a link opens in the **same** tab, replacing your page. To open it in a **new** tab, add `target="_blank"`:

```html run
<p>Visit <a href="https://space.com" target="_blank">Space News</a>!</p>
```

Use new tabs for links to **other websites**, so visitors don't lose your page. Links between your own pages usually open in the same tab.

An element can have several attributes. Separate them with a **space**, and put each value in quotes.

```try
--- lang
html
--- title
Open in a new tab
--- steps
1. Write a paragraph: `Learn more at NASA.`
2. Make `NASA` a link to `https://www.nasa.gov` that opens in a new tab.
--- starter

--- tests
test('There is a link with the text "NASA"', () => expect(textOf("a")).toBe("NASA"));
test("It goes to https://www.nasa.gov", () => expect(find("a")?.getAttribute("href")).toBe("https://www.nasa.gov"));
test("It opens in a new tab", () => expect(find("a")?.getAttribute("target")).toBe("_blank"));
--- hint
Two attributes in the same opening tag: `<a href="https://www.nasa.gov" target="_blank">`
--- solution
<p>Learn more at <a href="https://www.nasa.gov" target="_blank">NASA</a>.</p>
```

```quiz
--- kind
choice
--- question
Which attribute opens a link in a new tab?
--- right
`target="_blank"`
--- wrong
`new="tab"`
`href="_blank"`
```

## Jumping to part of the same page

A link can also jump to a spot **on the same page**. Give the target element an `id` (a unique name), then link to it with `#` and that name:

```html run
<p><a href="#snacks">Jump to snacks</a></p>
<h2>Games</h2>
<p>Chess, cards and football.</p>
<h2 id="snacks">Snacks</h2>
<p>Popcorn and apples.</p>
```

Long pages use this for a menu at the top. You'll learn more about `id` in Topic 9.

```quiz
--- kind
choice
--- question
Which link jumps to `<h2 id="faq">` on the same page?
--- right
`<a href="#faq">FAQ</a>`
--- wrong
`<a href="faq">FAQ</a>`
`<a id="faq">FAQ</a>`
```

```quiz
--- kind
choice
--- question
What must the section you jump to have?
--- right
An `id` with the same name
--- wrong
A class called `jump`
A `<link>` tag
```

## Email links

`href` can also start an email, using `mailto:` and an address:

```html run
<p>Questions? <a href="mailto:hello@example.com">Email us</a>.</p>
```

On a real website, clicking it opens the visitor's email app.

```quiz
--- kind
fill
--- question
Fill in the gap to make an email link.
--- code
<a href="___sam@example.com">Email me</a>
--- right
`mailto:`
--- wrong
`email:`
`https://`
```

```quiz
--- kind
choice
--- question
What happens when someone clicks a `mailto:` link?
--- right
Their email app opens with the address filled in
--- wrong
The email is sent straight away
Nothing
```

## Common mistakes

**1. Forgetting `https://`.** `href="www.nasa.gov"` is treated as a file on *your* site and won't work. Websites need the full address: `href="https://www.nasa.gov"`.

**2. Forgetting the quotes.** Always write `href="..."` with quotes.

**3. Forgetting `</a>`.** Without it, everything after the link becomes part of the link!

**4. "Click here" link text.** Say where the link goes instead.

**5. Spaces in file names.** `my page.html` causes problems. Use `my-page.html`.

```quiz
--- kind
choice
--- question
Which link is broken?
--- right
`<a href="https//kodelab.example">Kodelab</a>`
--- wrong
`<a href="https://kodelab.example">Kodelab</a>`
`<a href="about.html">About</a>`
--- why
The address is missing the colon after `https`.
```

## Recap

- `<a href="address">link text</a>` makes a link.
- Full addresses (`https://...`) go to other websites. File names (`about.html`) go to your own pages.
- `target="_blank"` opens the link in a new tab.
- `href="#name"` jumps to the element with `id="name"` on the same page.
- Good link text says where the link goes.

Next up is **Topic 6: Images**, where you'll add pictures to your pages.

```exercise
--- lang
html
--- title
Link to Wikipedia
--- case
A school wants a link to an encyclopedia. Write a link with the text `Wikipedia` that goes to `https://www.wikipedia.org`
--- steps
1. Write a link with the text `Wikipedia` that goes to `https://www.wikipedia.org`
--- starter

--- tests
test('The link text is "Wikipedia"', () => expect(textOf("a")).toBe("Wikipedia"));
test("It goes to https://www.wikipedia.org", () => expect(find("a")?.getAttribute("href")).toBe("https://www.wikipedia.org"));
--- hint
`<a href="https://www.wikipedia.org">Wikipedia</a>`
--- solution
<a href="https://www.wikipedia.org">Wikipedia</a>
```

```exercise
--- lang
html
--- title
Link in a sentence
--- case
A book club writes `I like to read about animals.` in a paragraph. Make just the word `animals` a link to `https://www.example.com/animals`
--- steps
1. Write a paragraph: `I like to read about animals.`
2. Make `animals` a link to `https://www.example.com/animals`
--- starter

--- tests
test('The link text is "animals"', () => expect(textOf("p a")).toBe("animals"));
test("It goes to the right address", () => expect(find("a")?.getAttribute("href")).toBe("https://www.example.com/animals"));
test("The sentence is right", () => expect(textOf("p")).toBe("I like to read about animals."));
--- hint
Put the `<a>` tag around just the word `animals`.
--- solution
<p>I like to read about <a href="https://www.example.com/animals">animals</a>.</p>
```

```exercise
--- lang
html
--- title
Fix the address
--- case
This NASA link doesn't work, because the address is missing `https://`. Fix it so it goes to `https://www.nasa.gov`
--- steps
1. This link won't work: the address is missing `https://`
2. Fix it so it goes to `https://www.nasa.gov`
--- starter
<a href="www.nasa.gov">NASA</a>
--- tests
test("The link goes to https://www.nasa.gov", () => expect(find("a")?.getAttribute("href")).toBe("https://www.nasa.gov"));
--- hint
Add `https://` at the start of the address.
--- solution
<a href="https://www.nasa.gov">NASA</a>
```

```exercise
--- lang
html
--- title
Fix the missing closing tag
--- case
Press **Show my page**: the whole second paragraph has become part of the link, because the link is never closed. Close it right after the word `Games`.
--- prompt
Press **Show my page**: the whole second paragraph is part of the link!
--- steps
1. Close the link after the word `Games`.
--- starter
<p><a href="games.html">Games</p>
<p>Come and play with us.</p>
--- tests
test('The link text is just "Games"', () => expect(findAll("a").map((a) => a.textContent.trim()).filter(Boolean)).toEqual(["Games"]));
test("The link is closed with </a>", () => check(/<a href="games.html">Games<\/a>/.test(source()), "Add </a> straight after the word Games."));
--- hint
`<a href="games.html">Games</a>`
--- solution
<p><a href="games.html">Games</a></p>
<p>Come and play with us.</p>
```

```exercise
--- lang
html
--- title
A site menu
--- case
A small website needs a menu. Write three links, each in its own paragraph: `Home` to `index.html`, `About` to `about.html` and `Contact` to `contact.html`.
--- steps
1. Write three links, each in its own paragraph:
2. `Home` to `index.html`, `About` to `about.html`, `Contact` to `contact.html`.
--- starter

--- tests
test("There are three links in order", () => expect(findAll("a").map((a) => a.textContent.trim() + " > " + a.getAttribute("href"))).toEqual(["Home > index.html", "About > about.html", "Contact > contact.html"]));
test("Each link is in its own paragraph", () => expect(findAll("p a").length).toBe(3));
--- hint
Three lines like `<p><a href="index.html">Home</a></p>`.
--- solution
<p><a href="index.html">Home</a></p>
<p><a href="about.html">About</a></p>
<p><a href="contact.html">Contact</a></p>
```

```exercise
--- lang
html
--- title
New tab please
--- case
Visitors should keep this page open while they watch the rocket launch. Make the link open in a new tab with `target="_blank"`.
--- steps
1. Add `target="_blank"` so this link opens in a new tab.
--- starter
<p>Watch the <a href="https://www.example.com/rockets">rocket launch</a>.</p>
--- tests
test("The link opens in a new tab", () => expect(find("a")?.getAttribute("target")).toBe("_blank"));
test("The address hasn't changed", () => expect(find("a")?.getAttribute("href")).toBe("https://www.example.com/rockets"));
--- hint
Add it inside the opening tag, after the `href`, with a space in between.
--- solution
<p>Watch the <a href="https://www.example.com/rockets" target="_blank">rocket launch</a>.</p>
```

```exercise
--- lang
html
--- title
Better link text
--- case
"Click here" doesn't tell anyone where a link goes, which is hard for screen reader users. Rewrite the paragraph so it reads `Visit the dinosaur museum.` and only `the dinosaur museum` is the link.
--- prompt
"Click here" doesn't say where the link goes.
--- steps
1. Change the sentence so the link text is `the dinosaur museum` and nothing else.
2. The full paragraph should read: `Visit the dinosaur museum.`
--- starter
<p>To visit the dinosaur museum, <a href="https://www.example.com/dinos">click here</a>.</p>
--- tests
test('The link text is "the dinosaur museum"', () => expect(textOf("a")).toBe("the dinosaur museum"));
test("The sentence reads: Visit the dinosaur museum.", () => expect(textOf("p")).toBe("Visit the dinosaur museum."));
test("The address hasn't changed", () => expect(find("a")?.getAttribute("href")).toBe("https://www.example.com/dinos"));
--- hint
`<p>Visit <a href="https://www.example.com/dinos">the dinosaur museum</a>.</p>`
--- solution
<p>Visit <a href="https://www.example.com/dinos">the dinosaur museum</a>.</p>
```

```exercise
--- lang
html
--- title
Jump down the page
--- case
A long page needs a shortcut to its rules. Give the second heading the id `rules`, and make the first link jump to it with `href="#rules"`.
--- steps
1. Give the second heading the id `rules`.
2. Make the first link jump to it with `href="#rules"`.
--- starter
<p><a href="">Read the rules</a></p>
<h2>Welcome</h2>
<p>Have fun!</p>
<h2>Rules</h2>
<p>Be kind to everyone.</p>
--- tests
test('The Rules heading has id="rules"', () => expect(findAll("h2").find((h) => h.textContent.trim() === "Rules")?.id).toBe("rules"));
test("The link goes to #rules", () => expect(find("a")?.getAttribute("href")).toBe("#rules"));
--- hint
`<h2 id="rules">Rules</h2>` and `<a href="#rules">`
--- solution
<p><a href="#rules">Read the rules</a></p>
<h2>Welcome</h2>
<p>Have fun!</p>
<h2 id="rules">Rules</h2>
<p>Be kind to everyone.</p>
```

```exercise
--- lang
html
--- title
Email link
--- case
A club wants to be emailed easily. Write a paragraph `Email the club.` where `Email the club` is a link to `mailto:club@example.com`
--- steps
1. Write a paragraph: `Email the club.`
2. Make `Email the club` a link to `mailto:club@example.com`
--- starter

--- tests
test('The link text is "Email the club"', () => expect(textOf("a")).toBe("Email the club"));
test("It's an email link to club@example.com", () => expect(find("a")?.getAttribute("href")).toBe("mailto:club@example.com"));
--- hint
`<a href="mailto:club@example.com">Email the club</a>`
--- solution
<p><a href="mailto:club@example.com">Email the club</a>.</p>
```

```exercise
--- lang
html
--- title
Challenge: my links page
--- case
Make a page of your favourite links. An `<h1>` `My Links`; a paragraph `Visit Space News!` where `Space News` links to `https://space.com` and opens in a **new tab**; and a paragraph `Back to my home page.` where `my home page` links to `index.html` in the same tab.
--- steps
1. An `<h1>`: `My Links`.
2. A paragraph: `Visit Space News!` with `Space News` linking to `https://space.com` in a **new tab**.
3. A paragraph: `Back to my home page.` with `my home page` linking to `index.html` in the same tab.
--- starter

--- tests
test('The h1 says "My Links"', () => expect(textOf("h1")).toBe("My Links"));
test("Space News goes to https://space.com in a new tab", () => { const a = findAll("a").find((x) => x.textContent.trim() === "Space News"); expect(a?.getAttribute("href")).toBe("https://space.com"); expect(a?.getAttribute("target")).toBe("_blank"); });
test("my home page goes to index.html in the same tab", () => { const a = findAll("a").find((x) => x.textContent.trim() === "my home page"); expect(a?.getAttribute("href")).toBe("index.html"); expect(a?.getAttribute("target")).toBe(null); });
test("The sentences are right", () => expect(findAll("p").map((p) => p.textContent.trim())).toEqual(["Visit Space News!", "Back to my home page."]));
--- hint
Only the Space News link gets `target="_blank"`.
--- solution
<h1>My Links</h1>
<p>Visit <a href="https://space.com" target="_blank">Space News</a>!</p>
<p>Back to <a href="index.html">my home page</a>.</p>
```
