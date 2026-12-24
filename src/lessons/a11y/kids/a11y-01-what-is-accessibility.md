---
number: 1
title: What is Accessibility?
tagline: Pages everyone can use!
status: full
minutes: 15
---

**Accessibility** means **everyone** can use your page! It's often written **a11y**.

## Everyone uses the web

| Some people… | Anyone can… |
| --- | --- |
| can't see well | be in bright sun |
| can't hear | be on a noisy bus |
| can't use a mouse | have a broken arm |

```quiz
--- kind
choice
--- question
What does a11y mean?
--- right
Pages that everyone can use
--- wrong
Pages with 11 pictures
Very fast pages
```

```quiz
--- kind
choice
--- question
Who can it help?
--- right
Everyone, like someone with a broken arm or on a noisy bus
--- wrong
Nobody
Only robots
```

## Different ways to use a page

| Helper | Does |
| --- | --- |
| Screen reader | Reads the page out loud |
| Keyboard | Tab and Enter, no mouse |
| Zoom | Makes things big |
| Captions | Words for videos |

A screen reader reads your **HTML**. So your code matters!

```quiz
--- kind
choice
--- question
What does a screen reader do?
--- right
Reads the page out loud
--- wrong
Cleans the screen
Takes photos
```

```quiz
--- kind
choice
--- question
How do people use a page without a mouse?
--- right
With the keyboard: Tab and Enter
--- wrong
They can't
With a spoon
```

## Good for everyone

Clear pages help **all** of us. 😊

```quiz
--- kind
choice
--- question
Clear pages help…
--- right
Everyone
--- wrong
Nobody
Only teachers
```

## Your first fixes

**1.** Describe pictures with `alt`:

```html run
<img src="cat.jpg" alt="A cat asleep on a sofa">
```

```try
--- lang
html
--- title
Describe the picture
--- steps
1. Inside `<img ...>`, add `alt="A happy dog"`.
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


**2.** Say the language: `<html lang="en">`

```try
--- lang
html
--- title
Say which language
--- steps
1. Change `<html>` to `<html lang="en">`.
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


**3.** Give the page a clear `<title>`.

```try
--- lang
html
--- title
Name the page
--- steps
1. Change `My page` to `Pancake recipe` inside `<title>`.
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
Which is a first fix?
--- right
Add `alt` to pictures
--- wrong
Add more pictures
Make text tiny
```

## What you learned

- a11y = everyone can use it.
- `alt` on pictures, `lang` on `<html>`, a good `<title>`.

```exercise
--- lang
html
--- title
A picture for everyone
--- case
A blind friend hears only "image" for your holiday photo. Give the boat picture an `alt` that says what it shows, like `A boat at sea`.
--- steps
1. Add `alt="A boat at sea"` inside the `<img>`.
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
A screen reader needs to know the page's language. Tell the browser this page is in English with `lang="en"`.
--- steps
1. Change `<html>` to `<html lang="en">`.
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
"Untitled" tells nobody what the page is. Change the title to `Robot Club: Home`.
--- steps
1. Write `Robot Club: Home` between `<title>` and `</title>`.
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
An empty button
--- case
A screen reader would only say "button" here. Nobody knows what it does! Put the word `Play` inside the button.
--- prompt
A screen reader would only say "button" here. Nobody knows what it does!
--- steps
1. Type `Play` between `<button>` and `</button>`.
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
This "heading" only looks big, so a screen reader doesn't know it's a heading. Make it an `<h1>`.
--- prompt
This "heading" only looks big. A screen reader doesn't know it's a heading.
--- steps
1. Change `<p class="big">` to `<h1>` and `</p>` to `</h1>`.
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
Three fixes
--- case
This robot page has three problems. Add `lang="en"`, change the title to `My robot`, and give the picture an alt.
--- prompt
This page has three problems: no language, a useless title and a picture with no description.
--- steps
1. `<html lang="en">`
2. `<title>My robot</title>`
3. `alt="My robot"` on the picture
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
