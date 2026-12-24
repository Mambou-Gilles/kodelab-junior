---
number: 3
title: Alt Text for Pictures
tagline: Describe what matters!
status: full
minutes: 15
---

**Alt text** describes a picture. Screen readers read it out loud.

## Describe what matters

What does the picture **mean** on your page?

```html run
<img src="boat.jpg" alt="Our boat sailing on a calm blue sea">
```

```try
--- lang
html
--- title
Describe what matters
--- prompt
This picture is on a page about adopting pets.
--- steps
1. Add `alt="A happy dog waiting for a new home"` to the picture.
--- starter
<h1>Adopt a pet</h1>
<img src="dog.png">
--- tests
test("The alt text mentions the dog", () => check(/dog/i.test(find("img").getAttribute("alt") || ""), "Say it is a dog"));
test("The alt text doesn't start with 'image of' or 'picture of'", () => check(!/^(image|picture|photo) of/i.test((find("img").getAttribute("alt") || "").trim()), "Screen readers already say it's an image"));
test("The alt text is short (under 100 letters)", () => check((find("img").getAttribute("alt") || "").length < 100, "One short sentence is enough"));
--- hint
Screen readers already say "image", so don't start with "image of".
--- solution
<h1>Adopt a pet</h1>
<img src="dog.png" alt="A happy dog waiting for a new home">
```

```quiz
--- kind
choice
--- question
Which alt is best?
--- right
`A cat asleep on a sofa`
--- wrong
`cat.jpg`
`picture`
```

## Keep it short

- One short sentence.
- Don't write "image of". Screen readers already say "image".

```quiz
--- kind
choice
--- question
How long should alt text be?
--- right
One short sentence
--- wrong
A whole story
One letter
```

```quiz
--- kind
choice
--- question
Should alt start with "Image of"?
--- right
No, the screen reader already says it's an image
--- wrong
Yes, always
Only on Mondays
```

## Decoration gets alt=""

Pictures just for decoration: `alt=""`. The screen reader skips them.

| Code | Screen reader |
| --- | --- |
| `alt="A cat"` | "A cat, image" |
| `alt=""` | skips it |
| no alt | may read the file name 😬 |

```try
--- lang
html
--- title
Skip the decoration
--- prompt
The stars picture is only decoration. A screen reader should skip it.
--- steps
1. Add `alt=""` to the `<img src="logo.png" class="deco">`.
--- starter
<h1>Party time!</h1>
<img src="logo.png" class="deco">
<p>Come to my party on Friday.</p>
--- tests
test("The decoration has an empty alt", () => { const i = find("img.deco"); check(i.hasAttribute("alt") && i.getAttribute("alt") === "", "Add alt=\"\" (nothing between the quotes)"); });
--- hint
`alt=""` is not the same as no `alt` at all: no alt makes some screen readers read the file name!
--- solution
<h1>Party time!</h1>
<img src="logo.png" class="deco" alt="">
<p>Come to my party on Friday.</p>
```

```quiz
--- kind
choice
--- question
A picture is just decoration. What alt?
--- right
`alt=""`
--- wrong
No alt
`alt="pretty"`
```

## Pictures that are links

Say where the link **goes**: `alt="Kodelab home"`.

```try
--- lang
html
--- title
A picture that is a link
--- prompt
The logo is a link back to the home page. Its alt should say **where it goes**.
--- steps
1. Add `alt="Kodelab home"` to the logo.
--- starter
<a href="index.html"><img src="logo.png"></a>
--- tests
test("The logo link says where it goes", () => check(/home/i.test(find("a img").getAttribute("alt") || ""), "alt=\"Kodelab home\""));
--- hint
When a picture is the only thing in a link, its alt is the link's name.
--- solution
<a href="index.html"><img src="logo.png" alt="Kodelab home"></a>
```

```quiz
--- kind
choice
--- question
The logo links to the home page. What alt?
--- right
`Home`
--- wrong
`Logo`
`logo.png`
```

## What you learned

- Describe what matters, short.
- Decoration: `alt=""`.
- Links: say where they go.

```exercise
--- lang
html
--- title
Describe the boat
--- case
Describe the sailing club photo: give the boat picture a short alt, like `A boat at sea`.
--- steps
1. Add `alt="A boat at sea"`.
--- starter
<h1>Sailing club</h1>
<img src="boat.jpg">
--- tests
test("The alt text mentions the boat", () => check(/boat/i.test(find("img").getAttribute("alt") || ""), "Describe the boat"));
--- hint
`alt="..."` inside the img.
--- solution
<h1>Sailing club</h1>
<img src="boat.jpg" alt="A boat at sea">
```

```exercise
--- lang
html
--- title
No "image of"
--- case
Screen readers already say "image". Remove `Image of` from the alt, so it says `A grey cat`.
--- steps
1. Change the alt to `alt="A grey cat"`.
--- starter
<img src="cat.jpg" alt="Image of a grey cat">
--- tests
test("The alt doesn't start with Image of", () => check(!/^(image|picture|photo) of/i.test(find("img").getAttribute("alt")), "Start with A grey cat"));
test("It still describes the cat", () => check(/cat/i.test(find("img").getAttribute("alt")), "Keep the word cat"));
--- hint
Screen readers already say "image".
--- solution
<img src="cat.jpg" alt="A grey cat">
```

```exercise
--- lang
html
--- title
Just decoration
--- case
The swirl is just decoration. Give it an empty alt: `alt=""`.
--- steps
1. Add `alt=""` to the `<img class="swirl">`.
--- starter
<h1>Welcome</h1>
<img src="logo.png" class="swirl">
--- tests
test("The swirl has an empty alt", () => { const i = find("img.swirl"); check(i.hasAttribute("alt") && i.getAttribute("alt") === "", "alt=\"\""); });
--- hint
Nothing between the quotes.
--- solution
<h1>Welcome</h1>
<img src="logo.png" class="swirl" alt="">
```

```exercise
--- lang
html
--- title
A logo link
--- case
This logo takes you home. Give it the alt `Robot Club home`.
--- steps
1. The logo links to the home page. Give it the alt `Robot Club home`.
--- starter
<a href="index.html"><img src="logo.png"></a>
--- tests
test("The logo link says where it goes", () => check(/home/i.test(find("a img").getAttribute("alt") || ""), "alt=\"Robot Club home\""));
--- hint
Say where the link goes.
--- solution
<a href="index.html"><img src="logo.png" alt="Robot Club home"></a>
```

```exercise
--- lang
html
--- title
A picture button
--- case
The search button only has a picture inside. Give the picture the alt `Search`.
--- prompt
This search button only has a picture inside.
--- steps
1. Add `alt="Search"` to the picture in the button.
--- starter
<input type="text">
<button><img src="robot.png" width="20"></button>
--- tests
test("The button's picture says Search", () => expect(find("button img").getAttribute("alt")).toBe("Search"));
--- hint
Describe what the button does.
--- solution
<input type="text">
<button><img src="robot.png" width="20" alt="Search"></button>
```

```exercise
--- lang
html
--- title
One of each
--- case
One picture matters, one is decoration. Describe the robot photo, and give the stars an empty alt.
--- prompt
One picture matters, one is decoration.
--- steps
1. The robot photo: describe it.
2. The decoration stars: empty alt.
--- starter
<img src="logo.png" class="stars">
<h1>Meet Bleep</h1>
<img src="robot.png" class="photo">
--- tests
test("The stars have an empty alt", () => { const i = find("img.stars"); check(i.hasAttribute("alt") && i.getAttribute("alt") === "", "alt=\"\" on the stars"); });
test("The robot photo is described", () => check((find("img.photo").getAttribute("alt") || "").trim().length > 3, "Describe the robot"));
--- hint
Decoration → `alt=""`. Meaningful picture → a description.
--- solution
<img src="logo.png" class="stars" alt="">
<h1>Meet Bleep</h1>
<img src="robot.png" class="photo" alt="Bleep, a small blue robot">
```
