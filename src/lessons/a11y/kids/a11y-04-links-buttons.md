---
number: 4
title: Clear Links and Buttons
tagline: Say where it goes!
status: full
minutes: 15
---

Links and buttons must say **what they do**.

## Say where it goes

| Bad | Good |
| --- | --- |
| `click here` | `Read the pancake recipe` |
| `read more` | `Read more about the robot race` |

```try
--- lang
html
--- title
Say where it goes
--- steps
1. Change `here` to `Read the robot story`.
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
`See my drawings`
--- wrong
`Click here`
`Here`
```

## Links or buttons?

| Link `<a href>` | Button `<button>` |
| --- | --- |
| goes to a page | does something |
| Home, About | Save, Play, Send |

```try
--- lang
html
--- title
A button for an action
--- prompt
This "link" doesn't go anywhere: it saves. Actions are buttons.
--- steps
1. Replace the whole link with `<button>Save</button>`.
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
Which one should be a button?
--- right
Play
--- wrong
About me (another page)
Home
```

## New tabs

If a link opens a new tab, say so: `(opens in a new tab)`.

```try
--- lang
html
--- title
Warn about new tabs
--- prompt
This link opens a new tab. Tell people, so they are not surprised.
--- steps
1. Change the link text to `Kodelab (opens in a new tab)`.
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
A link opens a new tab. What do you add?
--- right
"(opens in a new tab)"
--- wrong
Nothing
A sound
```

## What you learned

- Clear link words, never "click here".
- Links go places. Buttons do things.

```exercise
--- lang
html
--- title
Not here
--- case
"here" doesn't say where a link goes. Change it to `See the club photos`.
--- steps
1. Change `here` to `See the club photos`.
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
Play is a button
--- case
Playing is an action, so it needs a button. Make `Play` a `<button>`.
--- steps
1. Replace it with `<button>Play</button>`.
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
This button goes to another page, which is a link's job. Replace it with `<a href="about.html">About us</a>`.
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
This link opens a new tab. Warn people: add `(opens in a new tab)` to its text.
--- steps
1. Change the text to `Game rules (opens in a new tab)`.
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
Send is a button
--- case
Forms send with buttons, not links. Replace the link with `<button>Send</button>`.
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
Make the menu words clear: `Page 1` becomes `Home`, `Page 2` becomes `Games`, and `Stuff` becomes `Contact`.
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
