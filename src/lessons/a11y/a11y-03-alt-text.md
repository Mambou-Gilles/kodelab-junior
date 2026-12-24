---
number: 3
title: Alt Text for Pictures
tagline: Describe what matters, keep it short, and skip pictures that are only decoration.
status: full
minutes: 30
---

**Alt text** ("alternative text") is a short description of a picture, written in the `alt` attribute. Screen readers read it out loud. It also appears if the picture doesn't load, and search engines read it too.

## Describe what matters

Good alt text says what the picture **means on this page**, not every detail. The same photo needs different alt text in different places:

| Page about… | Alt text for the same dog photo |
| --- | --- |
| Adopting pets | `A happy dog waiting for a new home` |
| Dog food | `A dog eating from a red bowl` |
| My holiday | `Our dog Max on the beach` |

```html run
<h2>Our trip</h2>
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
1. Write an `alt` that says what matters here: it's a happy dog waiting for a home.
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
Which alt text is best for a photo on a pet adoption page?
--- right
`A happy dog waiting for a new home`
--- wrong
`dog.png`
`Image of an image`
```

## Keep it short

- One short sentence is usually enough (under about 125 characters).
- Don't start with "image of" or "picture of": screen readers already say "image".
- Don't stuff it with keywords.
- If the picture has words in it (like a sign or a logo), put those words in the alt.

```quiz
--- kind
choice
--- question
How long should alt text usually be?
--- right
One short sentence
--- wrong
Several paragraphs
One letter
```

```quiz
--- kind
choice
--- question
Why not start alt text with "Image of"?
--- right
Screen readers already say it's an image
--- wrong
It's too short
Pictures don't like it
```

## Decoration gets alt=""

Some pictures are only there to look nice: stars, swirls, dividers. Describing them wastes the listener's time. Give them an **empty** alt: `alt=""`. The screen reader then skips them.

| Code | What happens |
| --- | --- |
| `alt="A cat"` | Reads "A cat, image" |
| `alt=""` | Skips the picture |
| no `alt` at all | Often reads the **file name**: "I M G underscore 4 0 3 1 dot J P G" 😬 |

```try
--- lang
html
--- title
Skip the decoration
--- prompt
The stars picture is only decoration. A screen reader should skip it.
--- steps
1. Give the decoration `alt=""` (empty, with nothing between the quotes).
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
A swirly line is only decoration. What alt does it get?
--- right
`alt=""`
--- wrong
No alt at all
`alt="decoration"`
```

## Pictures that are links or buttons

When a picture is the only thing inside a link or button, its alt becomes the **name** of that link or button. Describe what it **does**, not what it looks like:

| Picture | Bad alt | Good alt |
| --- | --- | --- |
| Logo linking to the home page | `Logo` | `Kodelab home` |
| Magnifying glass search button | `Magnifying glass` | `Search` |
| Printer icon | `Printer` | `Print this page` |

```try
--- lang
html
--- title
A picture that is a link
--- prompt
The logo is a link back to the home page. Its alt should say **where it goes**.
--- steps
1. Give the logo the alt text `Kodelab home`.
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
A magnifying glass picture is the only thing in a search button. What alt?
--- right
`Search`
--- wrong
`Magnifying glass`
`icon.png`
```

## Pictures with captions

If a `<figcaption>` already describes the picture, the alt can be shorter, but it still needs one. The alt describes what you see; the caption can add extra information.

```quiz
--- kind
choice
--- question
A picture has a `<figcaption>`. Does it still need an alt?
--- right
Yes, a short one
--- wrong
No, never
Only if it's big
```

```quiz
--- kind
choice
--- question
What is the difference between the alt and the caption?
--- right
The alt describes what you see; the caption can add extra information
--- wrong
They are the same thing
The caption is hidden
```

## Common mistakes

| Mistake | Fix |
| --- | --- |
| No `alt` | Always add `alt`, even if it's empty |
| `alt="image"` or `alt="photo.jpg"` | Describe what matters |
| `alt="Image of a cat"` | `alt="A cat"` |
| A long paragraph in the alt | One short sentence |
| Describing a decoration | `alt=""` |

```quiz
--- kind
choice
--- question
Which alt is a mistake?
--- right
`alt="IMG_4031.jpg"`
--- wrong
`alt="A grey cat on a sofa"`
`alt=""` on a decoration
```

```quiz
--- kind
choice
--- question
What happens with no `alt` at all?
--- right
Some screen readers read the file name out loud
--- wrong
Nothing at all
The picture gets bigger
```

## What you learned

- Alt text describes what a picture means on this page.
- Keep it short; no "image of".
- Decoration gets `alt=""`.
- For pictures in links or buttons, say what they do.

```exercise
--- lang
html
--- title
Describe the boat
--- case
The sailing club's photo has no description for screen reader users. Give the boat picture a short alt text.
--- steps
1. Give the boat picture a short alt text.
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
Screen readers already say "image", so `Image of` is said twice. Remove `Image of` from the start of the alt text.
--- steps
1. Remove `Image of` from the start of the alt text.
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
The swirl is only decoration, so a screen reader should skip it. Give it an empty alt.
--- steps
1. The swirl is only decoration. Give it an empty alt.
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
Words in the picture
--- case
The logo picture shows the words "Robot Club", but its alt just says "logo". Give it an alt that has the words `Robot Club` in it.
--- prompt
The logo picture shows the words "Robot Club".
--- steps
1. Give it an alt that has the words `Robot Club` in it.
--- starter
<header>
  <img src="logo.png" alt="logo">
</header>
--- tests
test("The alt has the words from the logo", () => check(/robot club/i.test(find("img").getAttribute("alt")), "alt=\"Robot Club\""));
--- hint
Text in a picture belongs in the alt.
--- solution
<header>
  <img src="logo.png" alt="Robot Club">
</header>
```

```exercise
--- lang
html
--- title
A logo link
--- case
When a picture is the only thing in a link, its alt is the link's name. This logo links to the home page: give it the alt `Robot Club home`.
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
This search button only has a picture inside, so it has no name. Give the picture the alt `Search`.
--- prompt
This search button only has a picture inside.
--- steps
1. Give the picture the alt `Search`, so the button has a name.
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
Too long
--- case
This alt text is far too long for a screen reader user to listen to. Shorten it to under 60 characters, but keep that it's a dog on a beach.
--- prompt
This alt text is far too long for a screen reader user to listen to.
--- steps
1. Shorten it to under 60 characters, but keep that it's a dog on a beach.
--- starter
<img src="dog.png" alt="This is a photo that I took last summer of my lovely dog Max who was running very fast along the sandy beach near our house while the sun was shining">
--- tests
test("The alt is under 60 characters", () => check(find("img").getAttribute("alt").length < 60, "Make it shorter"));
test("It still says dog and beach", () => { const a = find("img").getAttribute("alt"); check(/dog|max/i.test(a) && /beach/i.test(a), "Keep the dog and the beach"); });
--- hint
Something like `Max the dog running on the beach`.
--- solution
<img src="dog.png" alt="Max the dog running on the beach">
```

```exercise
--- lang
html
--- title
One of each
--- case
One picture matters and one is decoration. Describe the robot photo, and give the decoration stars an empty alt.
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

```exercise
--- lang
html
--- title
A captioned picture
--- case
The figure already has a caption, but the picture has no alt. Add a short alt (it doesn't have to repeat the caption).
--- steps
1. The figure already has a caption, but the picture has no alt. Add a short alt.
--- starter
<figure>
  <img src="cat.jpg">
  <figcaption>Luna, the winner of our cat show</figcaption>
</figure>
--- tests
test("The picture has an alt", () => check((find("figure img").getAttribute("alt") || "").trim(), "Add a short alt"));
test("The caption is still there", () => check(textOf("figcaption").includes("Luna"), "Keep the figcaption"));
--- hint
Even with a caption, the img needs an alt.
--- solution
<figure>
  <img src="cat.jpg" alt="A grey cat with a blue ribbon">
  <figcaption>Luna, the winner of our cat show</figcaption>
</figure>
```

```exercise
--- lang
html
--- title
Challenge: fix the gallery
--- case
Fix every picture in this gallery. The divider line is decoration, so its alt should be empty. Describe the cat, the dog and the boat. The logo link goes to the home page, so its alt should say that.
--- prompt
Fix every picture on this page.
--- steps
1. The divider line is decoration.
2. Describe the cat, the dog and the boat.
3. The logo link goes to the home page.
--- starter
<a href="index.html"><img src="logo.png" class="logo"></a>
<h1>My photos</h1>
<img src="logo.png" class="divider" alt="divider">
<img src="cat.jpg" alt="cat.jpg">
<img src="dog.png">
<img src="boat.jpg" alt="Image of a boat">
--- tests
test("The logo link says it goes home", () => check(/home/i.test(find("img.logo").getAttribute("alt") || ""), "alt=\"... home\" on the logo"));
test("The divider has an empty alt", () => expect(find("img.divider").getAttribute("alt")).toBe(""));
test("The cat is described, not with the file name", () => { const a = find('img[src="cat.jpg"]').getAttribute("alt") || ""; check(/cat/i.test(a) && !/\.jpg/i.test(a), "Describe the cat"); });
test("The dog is described", () => check(/dog/i.test(find('img[src="dog.png"]').getAttribute("alt") || ""), "Describe the dog"));
test("The boat alt doesn't start with Image of", () => { const a = find('img[src="boat.jpg"]').getAttribute("alt") || ""; check(/boat/i.test(a) && !/^image of/i.test(a), "A boat ..."); });
--- hint
Five pictures, five fixes.
--- solution
<a href="index.html"><img src="logo.png" class="logo" alt="My photos home"></a>
<h1>My photos</h1>
<img src="logo.png" class="divider" alt="">
<img src="cat.jpg" alt="A grey cat on a sofa">
<img src="dog.png" alt="A happy dog">
<img src="boat.jpg" alt="A boat at sea">
```
