---
number: 5
title: Links
tagline: Connect pages together.
status: full
minutes: 15
---

Links let you click from one page to another. Here, links stay on the page: the console tells you where they **would** go.

## The `<a>` tag

A link uses `<a>`. The `href` says **where** it goes. The words in the middle are what you click.

```html run
<p>Visit <a href="https://www.wikipedia.org">Wikipedia</a>!</p>
```

| Part | Job |
| --- | --- |
| `href="..."` | Where the link goes (in quotes) |
| `Wikipedia` | The words you click |
| `</a>` | Ends the link |

```try
--- lang
html
--- title
Make a link
--- steps
1. Make a link with the words `Google` that goes to `https://www.google.com`
--- starter

--- tests
test('The link says "Google"', () => expect(textOf("a")).toBe("Google"));
test("It goes to https://www.google.com", () => expect(find("a")?.getAttribute("href")).toBe("https://www.google.com"));
--- hint
`<a href="https://www.google.com">Google</a>`
--- solution
<a href="https://www.google.com">Google</a>
```

```quiz
--- kind
fill
--- question
Fill in the gap.
--- code
<a ___="https://example.com">Visit</a>
--- right
`href`
--- wrong
`src`
`go`
```

## Links to your own pages

For pages on **your** website, just use the file name.

```html run
<p><a href="index.html">Home</a></p>
<p><a href="about.html">About me</a></p>
```

```try
--- lang
html
--- title
Link to a page
--- steps
1. Make a link with the words `My Games` that goes to `games.html`
--- starter

--- tests
test('The link says "My Games"', () => expect(textOf("a")).toBe("My Games"));
test("It goes to games.html", () => expect(find("a")?.getAttribute("href")).toBe("games.html"));
--- hint
`<a href="games.html">My Games</a>`
--- solution
<a href="games.html">My Games</a>
```

```quiz
--- kind
choice
--- question
Which link opens `games.html` from the same folder?
--- right
`<a href="games.html">Games</a>`
--- wrong
`<a src="games.html">Games</a>`
`<a href="https://games">Games</a>`
```

## Open a new tab

Add `target="_blank"` to open the link in a **new tab**.

```html run
<p><a href="https://space.com" target="_blank">Space News</a></p>
```

```try
--- lang
html
--- title
New tab
--- steps
1. Add `target="_blank"` to this link.
--- starter
<a href="https://www.nasa.gov">NASA</a>
--- tests
test("The link opens in a new tab", () => expect(find("a")?.getAttribute("target")).toBe("_blank"));
--- hint
`<a href="https://www.nasa.gov" target="_blank">NASA</a>`
--- solution
<a href="https://www.nasa.gov" target="_blank">NASA</a>
```

```quiz
--- kind
choice
--- question
Which opens a link in a new tab?
--- right
`target="_blank"`
--- wrong
`tab="new"`
`open="yes"`
```

## What you learned

- `<a href="...">words</a>` makes a link.
- Websites need `https://`. Your own pages just need the file name.
- `target="_blank"` opens a new tab.

```exercise
--- lang
html
--- title
Wikipedia link
--- case
Make a link with the word `Wikipedia` that goes to `https://www.wikipedia.org`
--- steps
1. Make a link with the words `Wikipedia` that goes to `https://www.wikipedia.org`
--- starter

--- tests
test('The link says "Wikipedia"', () => expect(textOf("a")).toBe("Wikipedia"));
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
Home link
--- case
Make a link back home: the word `Home` going to `index.html`
--- steps
1. Make a link with the word `Home` that goes to `index.html`
--- starter

--- tests
test('The link says "Home"', () => expect(textOf("a")).toBe("Home"));
test("It goes to index.html", () => expect(find("a")?.getAttribute("href")).toBe("index.html"));
--- hint
`<a href="index.html">Home</a>`
--- solution
<a href="index.html">Home</a>
```

```exercise
--- lang
html
--- title
Fix the link
--- case
The NASA link doesn't work. Its address is missing `https://`. Fix it!
--- steps
1. The address is missing `https://`. Add it.
--- starter
<a href="www.nasa.gov">NASA</a>
--- tests
test("It goes to https://www.nasa.gov", () => expect(find("a")?.getAttribute("href")).toBe("https://www.nasa.gov"));
--- hint
`href="https://www.nasa.gov"`
--- solution
<a href="https://www.nasa.gov">NASA</a>
```

```exercise
--- lang
html
--- title
Link in a sentence
--- case
Write a paragraph `I love animals.` and make the word `animals` a link to `animals.html`
--- steps
1. Write a paragraph: `I love animals.`
2. Make `animals` a link to `animals.html`
--- starter

--- tests
test('The link says "animals"', () => expect(textOf("p a")).toBe("animals"));
test("It goes to animals.html", () => expect(find("a")?.getAttribute("href")).toBe("animals.html"));
test("The sentence is right", () => expect(textOf("p")).toBe("I love animals."));
--- hint
`<p>I love <a href="animals.html">animals</a>.</p>`
--- solution
<p>I love <a href="animals.html">animals</a>.</p>
```

```exercise
--- lang
html
--- title
New tab
--- case
Make a link with the words `Space News` that goes to `https://space.com` and opens in a new tab.
--- steps
1. Make a link with the words `Space News` to `https://space.com`
2. It should open in a new tab.
--- starter

--- tests
test('The link says "Space News"', () => expect(textOf("a")).toBe("Space News"));
test("It goes to https://space.com", () => expect(find("a")?.getAttribute("href")).toBe("https://space.com"));
test("It opens in a new tab", () => expect(find("a")?.getAttribute("target")).toBe("_blank"));
--- hint
`<a href="https://space.com" target="_blank">Space News</a>`
--- solution
<a href="https://space.com" target="_blank">Space News</a>
```

```exercise
--- lang
html
--- title
Challenge: menu
--- case
Make a menu with three links, each in its own paragraph: `Home` to `index.html`, `Games` to `games.html`, `Contact` to `contact.html`.
--- steps
1. Make three links, each in its own paragraph:
2. `Home` to `index.html`, `Games` to `games.html`, `Contact` to `contact.html`.
--- starter

--- tests
test("The three links are right, in order", () => expect(findAll("a").map((a) => a.textContent.trim() + " > " + a.getAttribute("href"))).toEqual(["Home > index.html", "Games > games.html", "Contact > contact.html"]));
--- hint
Three lines like `<p><a href="index.html">Home</a></p>`.
--- solution
<p><a href="index.html">Home</a></p>
<p><a href="games.html">Games</a></p>
<p><a href="contact.html">Contact</a></p>
```
