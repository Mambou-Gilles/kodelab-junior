---
number: 1
title: What is Accessibility?
tagline: Pages that everyone can use, whatever way they use the web.
status: full
minutes: 30
---

**Accessibility** means building pages that **everyone** can use: people who see, hear, move or think in different ways. It's often written **a11y** (an "a", then 11 letters, then a "y").

## Everyone uses the web

About one person in six lives with a disability. And everyone has moments when things are harder:

| Some people… | For a while, anyone can… |
| --- | --- |
| can't see, or see very little | be in bright sunshine, with a glare on the screen |
| are colour-blind | have a cheap, dim screen |
| can't hear | be on a noisy bus, or in a quiet library with no headphones |
| can't use a mouse | have a broken arm, or hold a baby in one arm |
| find long, hard text difficult | be tired, or reading in their second language |

```quiz
--- kind
choice
--- question
What does accessibility (a11y) mean?
--- right
Building pages that everyone can use, however they use the web
--- wrong
Making pages load faster
Adding more colours
```

```quiz
--- kind
choice
--- question
Who can accessibility help, at least for a while?
--- right
Anyone: someone with a broken arm, on a noisy bus, or in bright sun
--- wrong
Only people over 80
Nobody
```

## Different ways to use a page

People use helpers called **assistive technology**:

| Helper | What it does |
| --- | --- |
| **Screen reader** | Reads the page out loud. Blind people "hear" the web |
| **Keyboard only** | Tab, Enter and the arrow keys instead of a mouse |
| **Zoom and magnifiers** | Make everything much bigger |
| **Captions** | Show the words that are spoken in a video |
| **Voice control** | "Click Send" said out loud |

A screen reader can only read what is in your HTML. If a picture has no description, it says "image". If a button is empty, it says "button". That's why **your code** matters.

```quiz
--- kind
choice
--- question
What does a screen reader do?
--- right
Reads the page out loud
--- wrong
Makes the screen brighter
Takes a screenshot
```

```quiz
--- kind
choice
--- question
A person can't use a mouse. How do they move around a page?
--- right
With the keyboard: Tab, Enter and Space
--- wrong
They can't use the web at all
By shaking the computer
```

## Good for everyone

Ramps on pavements were made for wheelchairs, but they also help people with prams, suitcases and bikes. Accessible pages are the same: clear headings, good contrast and readable text help **everyone**. They also help search engines understand your page, and in many countries public websites must be accessible by law.

```quiz
--- kind
choice
--- question
Ramps on pavements were made for wheelchairs. Who else do they help?
--- right
People with prams, suitcases and bikes
--- wrong
Nobody else
Only cars
```

```quiz
--- kind
choice
--- question
Which is a bonus of an accessible page?
--- right
Search engines understand it better too
--- wrong
It costs more to visit
It only works on phones
```

## Your first fixes

Three tiny things make a big difference.

**1. Describe pictures** with `alt`. A screen reader reads the `alt` text instead of the picture:

```html run
<img src="cat.jpg" alt="A cat asleep on a sofa">
```

```try
--- lang
html
--- title
Describe the picture
--- steps
1. Add an `alt` to the picture that says what it shows (it is a dog).
--- starter
<h1>My pet</h1>
<img src="dog.png">
--- tests
test("The picture has alt text", () => check((find("img").getAttribute("alt") || "").trim().length > 2, "Add alt=\"A happy dog\" inside the <img>"));
test("The alt text mentions the dog", () => check(/dog/i.test(find("img").getAttribute("alt") || ""), "Say what the picture shows: a dog"));
--- hint
`alt` goes inside the `<img>` tag, like `src`.
--- solution
<h1>My pet</h1>
<img src="dog.png" alt="A happy dog">
```


**2. Say which language** the page is in, with `lang` on the `<html>` tag. The screen reader then uses the right voice and pronunciation:

```html run
<!DOCTYPE html>
<html lang="en">
<head>
  <title>My robot</title>
</head>
<body>
  <h1>Hello!</h1>
</body>
</html>
```

```try
--- lang
html
--- title
Say which language
--- steps
1. Add `lang="en"` to the `<html>` tag, so screen readers use an English voice.
--- starter
<!DOCTYPE html>
<html>
<head>
  <title>My page</title>
</head>
<body>
  <h1>Hello!</h1>
</body>
</html>
--- tests
test("The page says it is in English", () => expect(page().documentElement.getAttribute("lang")).toBe("en"));
--- hint
It goes inside the opening `<html>` tag.
--- solution
<!DOCTYPE html>
<html lang="en">
<head>
  <title>My page</title>
</head>
<body>
  <h1>Hello!</h1>
</body>
</html>
```


**3. Name the page** with a clear `<title>`. It's the first thing a screen reader says, and it's the name in the browser tab.

```try
--- lang
html
--- title
Name the page
--- steps
1. Change the `<title>` so it says what this page is: `Pancake recipe`.
--- starter
<!DOCTYPE html>
<html lang="en">
<head>
  <title>My page</title>
</head>
<body>
  <h1>Pancakes</h1>
  <p>Flour, eggs, milk.</p>
</body>
</html>
--- tests
test("The tab title says Pancake recipe", () => expect(page().title).toBe("Pancake recipe"));
--- hint
The title is in the `<head>`.
--- solution
<!DOCTYPE html>
<html lang="en">
<head>
  <title>Pancake recipe</title>
</head>
<body>
  <h1>Pancakes</h1>
  <p>Flour, eggs, milk.</p>
</body>
</html>
```

```quiz
--- kind
choice
--- question
Which three first fixes make a big difference?
--- right
`alt` on pictures, `lang` on `<html>`, a clear `<title>`
--- wrong
More pictures, more colours, more fonts
Bigger buttons, smaller text, no headings
```

## Common mistakes

| Mistake | What the screen reader says | Fix |
| --- | --- | --- |
| `<img src="cat.jpg">` | "image" (or the file name!) | Add `alt="..."` |
| `<html>` with no `lang` | Words in the wrong accent | `<html lang="en">` |
| `<title>Untitled</title>` | "Untitled" | A real title |
| `<button></button>` with only a picture inside | "button" | Text or a label (Topic 10) |
| Thinking "nobody with a disability will visit" | | They will. And everyone benefits |

```quiz
--- kind
choice
--- question
A screen reader says "image" and nothing else. What is missing?
--- right
The picture's `alt` text
--- wrong
The picture's width
A border
```

```quiz
--- kind
choice
--- question
Which is a wrong idea about accessibility?
--- right
"Nobody with a disability will visit my site"
--- wrong
"Clear headings help everyone"
"Good contrast helps on sunny days"
```

## What you learned

- Accessibility (a11y) means everyone can use your page.
- People use screen readers, keyboards, zoom and captions.
- Accessible pages are better for everyone.
- First fixes: `alt` on pictures, `lang` on `<html>`, a clear `<title>`.

```exercise
--- lang
html
--- title
A picture for everyone
--- case
A blind visitor hears "image" and nothing else when the screen reader reaches your holiday photo. Give the boat picture an `alt` that says what it shows.
--- steps
1. Give the boat picture an `alt` that says what it shows.
--- starter
<h1>My holiday</h1>
<img src="boat.jpg">
--- tests
test("The boat picture has alt text that mentions the boat", () => check(/boat/i.test(find("img").getAttribute("alt") || ""), "alt=\"A boat at sea\""));
--- hint
`<img src="boat.jpg" alt="...">`
--- solution
<h1>My holiday</h1>
<img src="boat.jpg" alt="A boat at sea">
```

```exercise
--- lang
html
--- title
English, please
--- case
A screen reader needs to know which language to speak. Tell the browser this page is in English.
--- steps
1. Tell the browser this page is in English.
--- starter
<!DOCTYPE html>
<html>
<head>
  <title>My page</title>
</head>
<body>
  <h1>Welcome</h1>
</body>
</html>
--- tests
test("The page language is en", () => expect(page().documentElement.getAttribute("lang")).toBe("en"));
--- hint
`lang="en"` on the `<html>` tag.
--- solution
<!DOCTYPE html>
<html lang="en">
<head>
  <title>My page</title>
</head>
<body>
  <h1>Welcome</h1>
</body>
</html>
```

```exercise
--- lang
html
--- title
A useful title
--- case
People who use many tabs, or a screen reader, hear the page title first, and "Untitled" helps nobody. Change the title to `Robot Club: Home`.
--- steps
1. Change the title to `Robot Club: Home`.
--- starter
<!DOCTYPE html>
<html lang="en">
<head>
  <title>Untitled</title>
</head>
<body>
  <h1>Robot Club</h1>
</body>
</html>
--- tests
test("The title is Robot Club: Home", () => expect(page().title).toBe("Robot Club: Home"));
--- hint
Change the text inside `<title>`.
--- solution
<!DOCTYPE html>
<html lang="en">
<head>
  <title>Robot Club: Home</title>
</head>
<body>
  <h1>Robot Club</h1>
</body>
</html>
```

```exercise
--- lang
html
--- title
Two pictures
--- case
Your pets page has two pictures with no descriptions. Give **both** a short `alt` that describes them: a cat and a dog.
--- steps
1. Give **both** pictures a short `alt` that describes them (a cat and a dog).
--- starter
<h1>Our pets</h1>
<img src="cat.jpg">
<img src="dog.png">
--- tests
test("The cat picture has alt text about a cat", () => check(/cat/i.test(find('img[src="cat.jpg"]').getAttribute("alt") || ""), "Describe the cat"));
test("The dog picture has alt text about a dog", () => check(/dog/i.test(find('img[src="dog.png"]').getAttribute("alt") || ""), "Describe the dog"));
--- hint
Each `<img>` gets its own `alt`.
--- solution
<h1>Our pets</h1>
<img src="cat.jpg" alt="A grey cat">
<img src="dog.png" alt="A happy dog">
```

```exercise
--- lang
html
--- title
An empty button
--- case
A screen reader would only say "button" here, so nobody knows what it does. Put the word `Play` inside the button.
--- prompt
A screen reader would only say "button" here. Nobody knows what it does!
--- steps
1. Put the word `Play` inside the button.
--- starter
<h1>Music</h1>
<button></button>
--- tests
test("The button says Play", () => expect(textOf("button")).toBe("Play"));
--- hint
Text goes between the opening and closing tags.
--- solution
<h1>Music</h1>
<button>Play</button>
```

```exercise
--- lang
html
--- title
A real heading
--- case
This "heading" only looks big; a screen reader doesn't know it's a heading. Change the `<p class="big">` into an `<h1>`.
--- prompt
This "heading" only looks big. A screen reader doesn't know it's a heading.
--- steps
1. Change the `<p class="big">` into an `<h1>`.
--- starter
<style>.big { font-size: 32px; font-weight: bold; }</style>
<p class="big">My Games</p>
<p>Here are the games I made.</p>
--- tests
test("There is an h1 that says My Games", () => expect(textOf("h1")).toBe("My Games"));
test("The paragraph is still there", () => check(findAll("p").some((p) => p.textContent.includes("games I made")), "Keep the second paragraph"));
--- hint
Headings use `<h1>`, `<h2>`... not big paragraphs.
--- solution
<style>.big { font-size: 32px; font-weight: bold; }</style>
<h1>My Games</h1>
<p>Here are the games I made.</p>
```

```exercise
--- lang
html
--- title
En français
--- case
This page is written in French, but it says it's English, so a screen reader would read it with an English accent. Set the page language to French: `fr`.
--- prompt
This page is written in French. A screen reader needs to know, or it will read it with an English accent!
--- steps
1. Set the page language to French: `fr`.
--- starter
<!DOCTYPE html>
<html lang="en">
<head>
  <title>My page</title>
</head>
<body>
  <h1>Bonjour !</h1>
</body>
</html>
--- tests
test("The page language is fr", () => expect(page().documentElement.getAttribute("lang")).toBe("fr"));
--- hint
`lang="fr"`
--- solution
<!DOCTYPE html>
<html lang="fr">
<head>
  <title>My page</title>
</head>
<body>
  <h1>Bonjour !</h1>
</body>
</html>
```

```exercise
--- lang
html
--- title
Not "click here"
--- case
A screen reader can list all the links on a page, and "Click here" doesn't say where this one goes. Change the link text to `Read the pancake recipe`.
--- prompt
A screen reader can list all the links on a page. "click here" doesn't say where it goes.
--- steps
1. Change the link text to say where it goes: `Read the pancake recipe`.
--- starter
<p>Hungry? <a href="pancakes.html">Click here</a></p>
--- tests
test("The link says where it goes", () => expect(textOf("a")).toBe("Read the pancake recipe"));
--- hint
Only the words between `<a ...>` and `</a>` change.
--- solution
<p>Hungry? <a href="pancakes.html">Read the pancake recipe</a></p>
```

```exercise
--- lang
html
--- title
Three fixes
--- case
This robot page has three problems: no language, a useless title and a picture with no description. Add `lang="en"`, change the title to `My robot`, and give the picture an `alt`.
--- prompt
This page has three problems: no language, a useless title and a picture with no description.
--- steps
1. Add `lang="en"`.
2. Change the title to `My robot`.
3. Give the picture an `alt`.
--- starter
<!DOCTYPE html>
<html>
<head>
  <title>Untitled</title>
</head>
<body>
  <h1>Meet my robot</h1>
  <img src="robot.png">
</body>
</html>
--- tests
test("The page language is en", () => expect(page().documentElement.getAttribute("lang")).toBe("en"));
test("The title is My robot", () => expect(page().title).toBe("My robot"));
test("The picture has alt text", () => check((find("img").getAttribute("alt") || "").trim(), "Add alt to the img"));
--- hint
One fix in `<html>`, one in `<title>`, one in `<img>`.
--- solution
<!DOCTYPE html>
<html lang="en">
<head>
  <title>My robot</title>
</head>
<body>
  <h1>Meet my robot</h1>
  <img src="robot.png" alt="My robot">
</body>
</html>
```

```exercise
--- lang
html
--- title
Challenge: an accessible page
--- case
Write a whole accessible page about space. It has `lang="en"` and the title `Space facts`, an `<h1>` that says `Space facts`, the picture `robot.png` with an alt text, and a button that says `Show a fact`.
--- steps
Write a whole page with:
1. `lang="en"` and the title `Space facts`.
2. An `<h1>` that says `Space facts`.
3. The picture `robot.png`, with an alt text.
4. A button that says `Show a fact`.
--- starter
<!DOCTYPE html>
<html>
<head>
  <title></title>
</head>
<body>

</body>
</html>
--- tests
test("The page language is en", () => expect(page().documentElement.getAttribute("lang")).toBe("en"));
test("The title is Space facts", () => expect(page().title).toBe("Space facts"));
test("The h1 says Space facts", () => expect(textOf("h1")).toBe("Space facts"));
test("robot.png has alt text", () => check((find('img[src="robot.png"]')?.getAttribute("alt") || "").trim(), "Add <img src=\"robot.png\" alt=\"...\">"));
test("A button says Show a fact", () => expect(textOf("button")).toBe("Show a fact"));
--- hint
Start with `<html lang="en">` and fill in the title, then the body.
--- solution
<!DOCTYPE html>
<html lang="en">
<head>
  <title>Space facts</title>
</head>
<body>
  <h1>Space facts</h1>
  <img src="robot.png" alt="A robot astronaut">
  <button>Show a fact</button>
</body>
</html>
```
