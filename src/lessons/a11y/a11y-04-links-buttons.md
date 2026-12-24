---
number: 4
title: Clear Links and Buttons
tagline: Say where a link goes, and use links and buttons for the right jobs.
status: full
minutes: 30
---

Links and buttons are how people get around and get things done. Screen reader users often pull up a **list of all the links** on a page, so each link must make sense on its own.

## Say where the link goes

Imagine a list of links that says: "click here, click here, read more, here". Useless! Good link text says **where it goes** or **what it does**:

| Weak link text | Clear link text |
| --- | --- |
| `click here` | `Read the pancake recipe` |
| `here` | `Download the club rules (PDF)` |
| `read more` | `Read more about the robot race` |
| `https://www.example.com/abc?id=7` | `The robot race results` |

```html run
<p>Hungry? <a href="pancakes.html">Read the pancake recipe</a>.</p>
```

```try
--- lang
html
--- title
Say where it goes
--- steps
1. Change the link text from `here` to `Read the robot story`.
--- starter
<p>We wrote a story. Read it <a href="story.html">here</a>.</p>
--- tests
test("The link says Read the robot story", () => expect(textOf("a")).toBe("Read the robot story"));
--- hint
Only the words inside `<a>` change.
--- solution
<p>We wrote a story. <a href="story.html">Read the robot story</a>.</p>
```

```quiz
--- kind
choice
--- question
Which link text is best?
--- right
`Read the robot race results`
--- wrong
`Click here`
`More`
```

## Links go places, buttons do things

This is the golden rule:

| Use a link `<a href>` when… | Use a `<button>` when… |
| --- | --- |
| it goes to another page | it does something on this page |
| it jumps to a part of the page (`#about`) | it saves, sends, opens, closes, plays |
| the address changes | nothing about the address changes |

A screen reader says "link" or "button", so people know what will happen. Keyboards also treat them differently: links work with Enter, buttons with Enter **and** Space.

```try
--- lang
html
--- title
A button for an action
--- prompt
This "link" doesn't go anywhere: it saves. Actions are buttons.
--- steps
1. Change `<a href="#">Save</a>` into `<button>Save</button>`.
--- starter
<p>Your drawing is ready.</p>
<a href="#">Save</a>
--- tests
test("There is a Save button", () => expect(textOf("button")).toBe("Save"));
test("There is no fake link any more", () => check(!find('a[href="#"]'), "Remove the <a href=\"#\">"));
--- hint
Links go to places. Buttons do things.
--- solution
<p>Your drawing is ready.</p>
<button>Save</button>
```

```quiz
--- kind
choice
--- question
Which should be a `<button>`?
--- right
"Save my drawing"
--- wrong
"About us" (another page)
"Home"
```

## Opening new tabs

`target="_blank"` opens a link in a new tab. That can confuse people, especially screen reader users who suddenly can't go "back". Only do it when it's really needed, and **say so** in the link: `(opens in a new tab)`.

```try
--- lang
html
--- title
Warn about new tabs
--- prompt
This link opens a new tab. Tell people, so they are not surprised.
--- steps
1. Add ` (opens in a new tab)` to the end of the link text.
--- starter
<a href="https://kodelab.example" target="_blank">Kodelab</a>
--- tests
test("The link says it opens a new tab", () => check(/new tab/i.test(textOf("a")), "Add (opens in a new tab)"));
test("It still opens a new tab", () => expect(find("a").getAttribute("target")).toBe("_blank"));
--- hint
Inside the link text, after `Kodelab`.
--- solution
<a href="https://kodelab.example" target="_blank">Kodelab (opens in a new tab)</a>
```

```quiz
--- kind
choice
--- question
A link opens a new tab. What should you add?
--- right
Say so in the link text: "(opens in a new tab)"
--- wrong
Nothing
A red colour
```

## Make links look like links

People spot links by their colour **and** underline. If you remove the underline, people who can't see the colour difference won't find your links. Keep the underline for links in text.

```quiz
--- kind
choice
--- question
Why keep the underline on links in text?
--- right
People who can't see the colour difference can still find them
--- wrong
Underlines make links faster
Browsers require it
```

```quiz
--- kind
choice
--- question
Which is the risky style for links inside paragraphs?
--- right
`text-decoration: none`
--- wrong
`text-decoration: underline`
A darker colour
```

## Common mistakes

| Mistake | Fix |
| --- | --- |
| `click here`, `here`, `more` | Say where it goes |
| Several links called `Read more` | Make each one different |
| `<a href="#">` for an action | `<button>` |
| A button that goes to another page | `<a href="...">` |
| `text-decoration: none` on links in text | Keep the underline |

```quiz
--- kind
choice
--- question
Which is a mistake?
--- right
`<a href="#">Save</a>` for an action
--- wrong
`<button>Save</button>`
`<a href="about.html">About us</a>`
```

```quiz
--- kind
choice
--- question
Why is having five links all called "Read more" a problem?
--- right
In a list of links, they all sound the same
--- wrong
Five is too many links
"Read" is a reserved word
```

## What you learned

- Link text says where it goes; never "click here".
- Links go places; buttons do things.
- Warn about new tabs.
- Keep links underlined in text.

```exercise
--- lang
html
--- title
Not here
--- case
A link that says "here" means nothing in a list of links. Change the link text `here` to `See the club photos`.
--- steps
1. Change the link text `here` to `See the club photos`.
--- starter
<p>Our photos are <a href="photos.html">here</a>.</p>
--- tests
test("The link says See the club photos", () => expect(textOf("a")).toBe("See the club photos"));
--- hint
Change the words inside `<a>`.
--- solution
<p>Our photos: <a href="photos.html">See the club photos</a>.</p>
```

```exercise
--- lang
html
--- title
Three read mores
--- case
Three links all say "Read more", so in a list of links they sound the same. Make each one different: `Read more about cats`, `Read more about dogs` and `Read more about fish`.
--- prompt
Three links all say "Read more". In a list of links, they sound the same.
--- steps
1. Make each link different: `Read more about cats`, `Read more about dogs`, `Read more about fish`.
--- starter
<h2>Cats</h2><a href="cats.html">Read more</a>
<h2>Dogs</h2><a href="dogs.html">Read more</a>
<h2>Fish</h2><a href="fish.html">Read more</a>
--- tests
test("All three links have different text", () => { const t = findAll("a").map((a) => a.textContent.trim()); check(new Set(t).size === 3, "Make each link different"); });
test("Each link mentions its animal", () => check(/cat/i.test(textOf('a[href="cats.html"]')) && /dog/i.test(textOf('a[href="dogs.html"]')) && /fish/i.test(textOf('a[href="fish.html"]')), "Say what each link is about"));
--- hint
Add what each link is about.
--- solution
<h2>Cats</h2><a href="cats.html">Read more about cats</a>
<h2>Dogs</h2><a href="dogs.html">Read more about dogs</a>
<h2>Fish</h2><a href="fish.html">Read more about fish</a>
```

```exercise
--- lang
html
--- title
Play is a button
--- case
Links go somewhere; buttons do something. Playing the game is an action, so change `<a href="#">Play</a>` into a real button.
--- steps
1. Change `<a href="#">Play</a>` into a real button.
--- starter
<h1>Snake game</h1>
<a href="#">Play</a>
--- tests
test("There is a Play button", () => expect(textOf("button")).toBe("Play"));
test("The fake link is gone", () => check(!find("a"), "Remove the link"));
--- hint
Playing is an action: button.
--- solution
<h1>Snake game</h1>
<button>Play</button>
```

```exercise
--- lang
html
--- title
About is a link
--- case
This button goes to another page, which is a job for a link. Replace it with `<a href="about.html">About us</a>`.
--- prompt
This button goes to another page. That's a job for a link.
--- steps
1. Replace the button with `<a href="about.html">About us</a>`.
--- starter
<button onclick="location.href='about.html'">About us</button>
--- tests
test("There is a link to about.html that says About us", () => check(find('a[href="about.html"]') && textOf("a") === "About us", "<a href=\"about.html\">About us</a>"));
test("The button is gone", () => check(!find("button"), "Remove the button"));
--- hint
Going to a page = link.
--- solution
<a href="about.html">About us</a>
```

```exercise
--- lang
html
--- title
A new tab warning
--- case
A new tab surprises people, especially screen reader users. This link opens one, so add `(opens in a new tab)` to its text.
--- steps
1. This link opens a new tab. Add `(opens in a new tab)` to its text.
--- starter
<a href="rules.html" target="_blank">Game rules</a>
--- tests
test("The link says it opens a new tab", () => check(/new tab/i.test(textOf("a")), "Add (opens in a new tab)"));
--- hint
Add it after `Game rules`.
--- solution
<a href="rules.html" target="_blank">Game rules (opens in a new tab)</a>
```

```exercise
--- lang
html
--- title
No long addresses
--- case
Screen readers read every letter of a long address. Change the link text to the words `Robot race results`.
--- prompt
Screen readers read every letter of a long address. Use words instead.
--- steps
1. Change the link text to `Robot race results`.
--- starter
<p>Results: <a href="https://kodelab.example/races/2026/results?id=77">https://kodelab.example/races/2026/results?id=77</a></p>
--- tests
test("The link text is Robot race results", () => expect(textOf("a")).toBe("Robot race results"));
test("The link still goes to the results", () => check(find("a").getAttribute("href").includes("results"), "Keep the href"));
--- hint
Keep the `href`, change only the words.
--- solution
<p>Results: <a href="https://kodelab.example/races/2026/results?id=77">Robot race results</a></p>
```

```exercise
--- lang
html
--- title
Bring back the underline
--- case
Someone removed the underline, so this link only shows by its colour. In `<style>`, change `text-decoration: none` to `text-decoration: underline`.
--- prompt
Someone removed the underline, so the link only shows by colour.
--- steps
1. In `<style>`, change `text-decoration: none` to `text-decoration: underline`.
--- starter
<style>
  p a { color: #1b55b8; text-decoration: none; }
</style>
<p>Read the <a href="rules.html">club rules</a> before you join.</p>
--- tests
test("The link is underlined", () => check(getComputedStyle(find("a")).textDecorationLine.includes("underline"), "text-decoration: underline"));
--- hint
Underlines help people who can't see the colour.
--- solution
<style>
  p a { color: #1b55b8; text-decoration: underline; }
</style>
<p>Read the <a href="rules.html">club rules</a> before you join.</p>
```

```exercise
--- lang
html
--- title
Send is a button
--- case
This form uses a link to send, but forms send with buttons. Replace the link with `<button>Send</button>` inside the form.
--- prompt
The form uses a link to send. Forms send with buttons.
--- steps
1. Replace the link with `<button>Send</button>` inside the form.
--- starter
<form>
  <label>Name <input name="name"></label>
  <a href="#">Send</a>
</form>
--- tests
test("The form has a Send button", () => expect(textOf("form button")).toBe("Send"));
test("The fake link is gone", () => check(!find("form a"), "Remove the link"));
--- hint
Sending is an action.
--- solution
<form>
  <label>Name <input name="name"></label>
  <button>Send</button>
</form>
```

```exercise
--- lang
html
--- title
A clear menu
--- case
This menu uses vague words. Change `Page 1` to `Home`, `Page 2` to `Games` and `Stuff` to `Contact`.
--- prompt
This menu uses vague words.
--- steps
1. Change `Page 1` to `Home`, `Page 2` to `Games` and `Stuff` to `Contact`.
--- starter
<nav>
  <a href="index.html">Page 1</a>
  <a href="games.html">Page 2</a>
  <a href="contact.html">Stuff</a>
</nav>
--- tests
test("The menu says Home, Games and Contact", () => expect(findAll("nav a").map((a) => a.textContent.trim())).toEqual(["Home", "Games", "Contact"]));
--- hint
Each link names where it goes.
--- solution
<nav>
  <a href="index.html">Home</a>
  <a href="games.html">Games</a>
  <a href="contact.html">Contact</a>
</nav>
```

```exercise
--- lang
html
--- title
Challenge: fix the page
--- case
Fix all the links and buttons on this story page. `click here` should say `Read the robot story`. The `Like` link does an action, so make it a button. The new-tab link must say `(opens in a new tab)`. The `Home` button goes to a page, so make it a link to `index.html`.
--- prompt
Fix all the links and buttons on this page.
--- steps
1. `click here` should say `Read the robot story`.
2. The `Like` link does an action: make it a button.
3. The new-tab link must say `(opens in a new tab)`.
4. The `Home` button goes to a page: make it a link to `index.html`.
--- starter
<button onclick="location.href='index.html'">Home</button>
<p>New story! <a href="story.html">click here</a></p>
<a href="#">Like</a>
<a href="https://kodelab.example" target="_blank">Kodelab</a>
--- tests
test("The story link says where it goes", () => expect(textOf('a[href="story.html"]')).toBe("Read the robot story"));
test("Like is a button", () => check(findAll("button").some((b) => b.textContent.trim() === "Like"), "<button>Like</button>"));
test("The new-tab link warns about the new tab", () => check(/new tab/i.test(textOf('a[target="_blank"]')), "Add (opens in a new tab)"));
test("Home is a link to index.html", () => check(find('a[href="index.html"]') && textOf('a[href="index.html"]') === "Home" && !findAll("button").some((b) => b.textContent.trim() === "Home"), "<a href=\"index.html\">Home</a>"));
--- hint
Ask for each one: does it go somewhere (link) or do something (button)?
--- solution
<a href="index.html">Home</a>
<p>New story! <a href="story.html">Read the robot story</a></p>
<button>Like</button>
<a href="https://kodelab.example" target="_blank">Kodelab (opens in a new tab)</a>
```
