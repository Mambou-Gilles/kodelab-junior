---
number: 6
title: Images
tagline: Add pictures to your web pages.
status: full
minutes: 40
---

Pictures make pages come alive. The card shows the three things every image needs: the `<img>` tag with `src` saying **where** the picture is, `alt` describing it in words, and `width` and `height` to set its size.

**Practice pictures:** this course has some ready-made pictures you can use in your code: `cat.jpg`, `dog.png`, `me.png`, `robot.png`, `boat.jpg` and `logo.png`.

## `<img>` and `src`

The `<img>` tag shows a picture. The `src` attribute (short for **source**) tells the browser where to find the picture file.

```html run
<img src="cat.jpg" alt="An orange cat">
```

Two things are different from the tags you've used so far:

- `<img>` has **no closing tag**. Like `<br>`, it's an empty element: the picture comes from the file, not from content between tags.
- It's an **inline** element, so it sits in a line, like a word in a sentence.

```try
--- lang
html
--- title
Show a picture
--- steps
1. Show the picture `dog.png`.
2. Give it the alt text `A happy brown dog`.
--- starter

--- tests
test("There is an image", () => check(find("img") !== null, "Add an <img> tag."));
test("It shows dog.png", () => expect(find("img")?.getAttribute("src")).toBe("dog.png"));
test('Its alt text is "A happy brown dog"', () => expect(find("img")?.getAttribute("alt")).toBe("A happy brown dog"));
test("There is no </img> closing tag", () => check(!/<\/img>/i.test(source()), "<img> doesn't need a closing tag."));
--- hint
`<img src="dog.png" alt="A happy brown dog">`
--- solution
<img src="dog.png" alt="A happy brown dog">
```

```quiz
--- kind
fill
--- question
Fill in the attribute that says which picture to show.
--- code
<img ___="cat.jpg" alt="A grey cat">
--- right
`src`
--- wrong
`href`
`pic`
```

## `alt`: describe the picture

The `alt` attribute (short for **alternative text**) describes the picture in words. It's used:

- by **screen readers**, which read pages aloud for people who can't see the picture,
- when the picture **fails to load**, so visitors still know what should be there,
- by **search engines**, which can't see pictures either.

Watch what happens when the file name is wrong:

```html run
<img src="kitten.jpg" alt="A sleepy kitten on a blanket">
```

There's no file called `kitten.jpg`, so the browser shows a broken-image icon and the alt text instead.

Good alt text says what's **in** the picture, briefly, as if you were describing it to a friend on the phone. Don't start with "Image of": screen readers already say it's an image. If a picture is only decoration, like a swirly border, use an empty `alt=""` so screen readers skip it.

```quiz
--- kind
choice
--- question
What is the `alt` text for?
--- right
It describes the picture for screen readers, and shows if the picture can't load
--- wrong
It makes the picture bigger
It is the file name
```

```quiz
--- kind
choice
--- question
Which is the best `alt` for a photo of a dog catching a ball?
--- right
`A dog jumping to catch a red ball`
--- wrong
`image`
`dog.jpg`
```

## `width` and `height`

`width` and `height` set the size of the picture in **pixels**, the tiny dots that make up a screen. Write just the number:

```html run
<img src="boat.jpg" alt="A sailing boat at sea" width="200">
<img src="boat.jpg" alt="A sailing boat at sea" width="100">
```

If you set only the width, the browser works out the height for you, so the picture keeps its shape. If you set both, choose numbers that keep the shape, or the picture gets squashed:

```html run
<img src="robot.png" alt="A smiling robot" width="150" height="150">
<img src="robot.png" alt="A squashed robot" width="250" height="80">
```

```try
--- lang
html
--- title
Make it smaller
--- steps
1. Show `robot.png` with the alt text `A smiling robot`.
2. Make it `120` pixels wide and `120` pixels high.
--- starter

--- tests
test("It shows robot.png", () => expect(find("img")?.getAttribute("src")).toBe("robot.png"));
test('The alt text is "A smiling robot"', () => expect(find("img")?.getAttribute("alt")).toBe("A smiling robot"));
test("It is 120 wide and 120 high", () => { expect(find("img")?.getAttribute("width")).toBe("120"); expect(find("img")?.getAttribute("height")).toBe("120"); });
--- hint
`<img src="robot.png" alt="A smiling robot" width="120" height="120">`
--- solution
<img src="robot.png" alt="A smiling robot" width="120" height="120">
```

```quiz
--- kind
choice
--- question
Which makes the picture 200 pixels wide?
--- right
`<img src="cat.jpg" alt="A cat" width="200">`
--- wrong
`<img src="cat.jpg" alt="A cat" size="200">`
`<img src="cat.jpg" alt="A cat" width="200px wide">`
```

## Where pictures live

`src` works like `href`:

- A **file name** like `cat.jpg` means "look next to this page".
- A **folder path** like `images/cat.jpg` means "look in the `images` folder". Real websites keep their pictures in a folder like this.
- A **full address** like `https://example.com/cat.jpg` loads a picture from another website. Only do this with pictures you're allowed to use!

File names must match **exactly**, including capital letters and the ending: `Cat.JPG` and `cat.jpg` are different files on most web servers.

Common picture types are `.jpg` (photos), `.png` (drawings and logos), `.gif` (simple animations) and `.svg` (drawings that stay sharp at any size).

```quiz
--- kind
choice
--- question
Your picture is in a folder called `images`. Which `src` works?
--- right
`src="images/cat.jpg"`
--- wrong
`src="cat.jpg/images"`
`src="images cat.jpg"`
```

```quiz
--- kind
choice
--- question
The picture shows a broken icon. What is the most likely reason?
--- right
The file name or folder in `src` is wrong
--- wrong
The `alt` text is too long
Pictures don't work in HTML
```

## Pictures with text

Because `<img>` is inline, you can put it with text, inside a paragraph or a heading:

```html run
<h1>Pet Photo</h1>
<img src="dog.png" alt="Happy brown dog" width="120" height="120">
<p>Meet <strong>Buddy</strong>!</p>
```

### Clickable pictures

Put an `<img>` inside a link, and the whole picture becomes clickable. Many websites make their logo link back to the home page:

```html run
<a href="index.html"><img src="logo.png" alt="Kodelab home page" width="80"></a>
```

When a picture is a link, its alt text should say where the link goes.

```quiz
--- kind
choice
--- question
Is `<img>` a block or an inline element?
--- right
Inline: it can sit inside a line of text
--- wrong
Block: always on its own line
Neither
```

```quiz
--- kind
choice
--- question
Does `<img>` need a closing tag?
--- right
No, it is an empty element
--- wrong
Yes, `</img>`
Only for big pictures
```

## Pictures with captions: `<figure>`

For a picture with a caption, wrap it in `<figure>` and add a `<figcaption>`:

```html run
<figure>
  <img src="boat.jpg" alt="A red sailing boat on blue water" width="220">
  <figcaption>Our boat trip last summer.</figcaption>
</figure>
```

```try
--- lang
html
--- title
Add a caption
--- steps
1. Make a `<figure>`.
2. Inside it, show `cat.jpg` with the alt text `An orange cat`, 150 pixels wide.
3. Add a `<figcaption>`: `My cat, Ginger.`
--- starter

--- tests
test("There is a figure with an image inside", () => check(find("figure img") !== null, "Put the <img> inside the <figure>."));
test("The image is cat.jpg, 150 wide, with the right alt text", () => { const img = find("figure img"); expect(img?.getAttribute("src")).toBe("cat.jpg"); expect(img?.getAttribute("width")).toBe("150"); expect(img?.getAttribute("alt")).toBe("An orange cat"); });
test('The caption says "My cat, Ginger."', () => expect(textOf("figure figcaption")).toBe("My cat, Ginger."));
--- hint
`<figure>`, then the `<img>`, then `<figcaption>My cat, Ginger.</figcaption>`, then `</figure>`.
--- solution
<figure>
  <img src="cat.jpg" alt="An orange cat" width="150">
  <figcaption>My cat, Ginger.</figcaption>
</figure>
```

```quiz
--- kind
choice
--- question
Which tags give a picture a caption underneath?
--- right
`<figure>` with `<figcaption>`
--- wrong
`<img>` with `<caption>`
`<p>` with `<alt>`
```

## Common mistakes

**1. Forgetting `alt`.** Every image needs one. Use `alt=""` only for pure decoration.

**2. Writing `</img>`.** `<img>` has no closing tag.

**3. Wrong file name.** `src="Cat.jpg"` won't find `cat.jpg`. Check the spelling, capitals and ending.

**4. Units in width.** Write `width="200"`, not `width="200px"`. (In CSS later you will write `px`.)

**5. Squashed pictures.** Setting both width and height to the wrong shape stretches the picture. Set only the width, or keep the same shape.

```quiz
--- kind
choice
--- question
Which line has a mistake?
--- right
`<img href="dog.png" alt="A dog">`
--- wrong
`<img src="dog.png" alt="A dog">`
`<img src="dog.png" alt="">`
--- why
Pictures use `src`. `href` is for links.
```

## Recap

- `<img src="file" alt="description">` shows a picture. It has no closing tag.
- `alt` describes the picture for screen readers, broken images and search engines.
- `width` and `height` set the size in pixels. Set only one to keep the shape.
- `src` can be a file name, a folder path or a full address.
- Wrap an image in `<a>` to make it a link, or in `<figure>` with `<figcaption>` for a caption.

Next up is **Topic 7: Lists**, for bullet points and numbered steps.

```exercise
--- lang
html
--- title
Show the cat
--- case
A pet page needs its first photo. Show `cat.jpg`, with the alt text `An orange cat` for people who can't see it.
--- steps
1. Show `cat.jpg` with the alt text `An orange cat`.
--- starter

--- tests
test("It shows cat.jpg", () => expect(find("img")?.getAttribute("src")).toBe("cat.jpg"));
test('The alt text is "An orange cat"', () => expect(find("img")?.getAttribute("alt")).toBe("An orange cat"));
--- hint
`<img src="cat.jpg" alt="An orange cat">`
--- solution
<img src="cat.jpg" alt="An orange cat">
```

```exercise
--- lang
html
--- title
Add the missing alt
--- case
This boat photo has no alt text, so screen reader users don't know what it shows. Add `alt="A sailing boat"`.
--- steps
1. This image has no alt text. Add `alt="A sailing boat"`.
--- starter
<img src="boat.jpg">
--- tests
test('The alt text is "A sailing boat"', () => expect(find("img")?.getAttribute("alt")).toBe("A sailing boat"));
test("The picture hasn't changed", () => expect(find("img")?.getAttribute("src")).toBe("boat.jpg"));
--- hint
`<img src="boat.jpg" alt="A sailing boat">`
--- solution
<img src="boat.jpg" alt="A sailing boat">
```

```exercise
--- lang
html
--- title
Fix the broken picture
--- case
Press **Show my page**: the dog picture is broken. The file is called `dog.png`, but the code asks for something slightly different. Fix the `src`.
--- prompt
Press **Show my page**: the picture is broken.
--- steps
1. The file is called `dog.png`, but the code says something else. Fix the `src`.
--- starter
<img src="Dog.PNG" alt="A happy dog">
--- tests
test("The src is exactly dog.png", () => expect(find("img")?.getAttribute("src")).toBe("dog.png"));
--- hint
File names must match exactly, including small letters.
--- solution
<img src="dog.png" alt="A happy dog">
```

```exercise
--- lang
html
--- title
Set the width
--- case
A holiday page shows `boat.jpg` with the alt text `A sailing boat`, `250` pixels wide. Don't set a height, so it keeps its shape.
--- steps
1. Show `boat.jpg` with the alt text `A sailing boat`, `250` pixels wide.
2. Don't set a height, so it keeps its shape.
--- starter

--- tests
test("It shows boat.jpg", () => expect(find("img")?.getAttribute("src")).toBe("boat.jpg"));
test("It is 250 wide", () => expect(find("img")?.getAttribute("width")).toBe("250"));
test("No height is set", () => expect(find("img")?.hasAttribute("height")).toBe(false));
test("It has alt text", () => expect(find("img")?.getAttribute("alt")).toBe("A sailing boat"));
--- hint
`<img src="boat.jpg" alt="A sailing boat" width="250">`
--- solution
<img src="boat.jpg" alt="A sailing boat" width="250">
```

```exercise
--- lang
html
--- title
Fix the squashed robot
--- case
The robot looks squashed because its height doesn't match its width. Make it `120` wide and `120` high.
--- steps
1. The robot is squashed. Change the height so it matches the width: `120` and `120`.
--- starter
<img src="robot.png" alt="A smiling robot" width="120" height="40">
--- tests
test("Width and height are both 120", () => { expect(find("img")?.getAttribute("width")).toBe("120"); expect(find("img")?.getAttribute("height")).toBe("120"); });
--- hint
Change `height="40"` to `height="120"`.
--- solution
<img src="robot.png" alt="A smiling robot" width="120" height="120">
```

```exercise
--- lang
html
--- title
No closing tag
--- case
Someone added a closing tag to this picture, but `<img>` never needs one. Remove it.
--- steps
1. Remove the closing tag: `<img>` doesn't need one.
--- starter
<img src="me.png" alt="A smiling person"></img>
--- tests
test("There is no </img>", () => check(!/<\/img>/i.test(source()), "Delete </img>."));
test("The image is still there", () => expect(find("img")?.getAttribute("src")).toBe("me.png"));
--- hint
Delete `</img>` at the end.
--- solution
<img src="me.png" alt="A smiling person">
```

```exercise
--- lang
html
--- title
Photo with a heading
--- case
A pet page introduces Buddy. It has an `<h1>` `Pet Photo`, then `dog.png` with the alt `Happy brown dog`, `120` wide and `120` high, then a paragraph `Meet Buddy!` with `Buddy` strong.
--- steps
1. An `<h1>`: `Pet Photo`.
2. Show `dog.png`, alt `Happy brown dog`, `120` wide and `120` high.
3. A paragraph: `Meet Buddy!` with `Buddy` strong.
--- starter

--- tests
test('The h1 says "Pet Photo"', () => expect(textOf("h1")).toBe("Pet Photo"));
test("The dog picture is right", () => { const img = find("img"); expect(img?.getAttribute("src")).toBe("dog.png"); expect(img?.getAttribute("alt")).toBe("Happy brown dog"); expect(img?.getAttribute("width")).toBe("120"); expect(img?.getAttribute("height")).toBe("120"); });
test('The paragraph says "Meet Buddy!" with Buddy strong', () => { expect(textOf("p")).toBe("Meet Buddy!"); expect(textOf("p strong")).toBe("Buddy"); });
--- hint
This is the card's example!
--- solution
<h1>Pet Photo</h1>
<img src="dog.png" alt="Happy brown dog" width="120" height="120">
<p>Meet <strong>Buddy</strong>!</p>
```

```exercise
--- lang
html
--- title
Clickable logo
--- case
Many sites have a clickable logo that goes home. Make a link to `index.html` with `logo.png` inside it, with the alt text `Home page`, `80` pixels wide.
--- steps
1. Make a link to `index.html`.
2. Inside the link, show `logo.png` with the alt text `Home page`, `80` pixels wide.
--- starter

--- tests
test("The image is inside a link", () => check(find("a img") !== null, "Put the <img> between <a ...> and </a>."));
test("The link goes to index.html", () => expect(find("a")?.getAttribute("href")).toBe("index.html"));
test("The image is logo.png, 80 wide, alt Home page", () => { const img = find("a img"); expect(img?.getAttribute("src")).toBe("logo.png"); expect(img?.getAttribute("width")).toBe("80"); expect(img?.getAttribute("alt")).toBe("Home page"); });
--- hint
`<a href="index.html"><img src="logo.png" alt="Home page" width="80"></a>`
--- solution
<a href="index.html"><img src="logo.png" alt="Home page" width="80"></a>
```

```exercise
--- lang
html
--- title
Caption it
--- case
A photo needs a caption under it. Make a `<figure>` with `boat.jpg` (alt `A red sailing boat`, `200` wide) and a `<figcaption>` that says `Sailing day!`
--- steps
1. Make a `<figure>` with `boat.jpg` inside (alt `A red sailing boat`, `200` wide).
2. Add a `<figcaption>`: `Sailing day!`
--- starter

--- tests
test("The figure has the boat image", () => { const img = find("figure img"); expect(img?.getAttribute("src")).toBe("boat.jpg"); expect(img?.getAttribute("alt")).toBe("A red sailing boat"); expect(img?.getAttribute("width")).toBe("200"); });
test('The caption says "Sailing day!"', () => expect(textOf("figure figcaption")).toBe("Sailing day!"));
--- hint
`<figure>`, `<img ...>`, `<figcaption>Sailing day!</figcaption>`, `</figure>`
--- solution
<figure>
  <img src="boat.jpg" alt="A red sailing boat" width="200">
  <figcaption>Sailing day!</figcaption>
</figure>
```

```exercise
--- lang
html
--- title
Challenge: my pets page
--- case
Make a page about your pets. An `<h1>` `My Pets`; an `<h2>` `Ginger the cat` with `cat.jpg` (alt `Ginger, an orange cat`, `150` wide); an `<h2>` `Buddy the dog` with `dog.png` (alt `Buddy, a brown dog`, `150` wide); and at the end a paragraph `See more on my photos page.` where `my photos page` links to `photos.html`.
--- steps
1. An `<h1>`: `My Pets`.
2. An `<h2>`: `Ginger the cat`, then `cat.jpg` (alt `Ginger, an orange cat`, `150` wide).
3. An `<h2>`: `Buddy the dog`, then `dog.png` (alt `Buddy, a brown dog`, `150` wide).
4. A paragraph at the end: `See more on my photos page.` with `my photos page` linking to `photos.html`.
--- starter

--- tests
test('The h1 says "My Pets"', () => expect(textOf("h1")).toBe("My Pets"));
test("The two h2 headings are right", () => expect(findAll("h2").map((h) => h.textContent.trim())).toEqual(["Ginger the cat", "Buddy the dog"]));
test("The cat picture is right", () => { const img = findAll("img")[0]; expect(img?.getAttribute("src")).toBe("cat.jpg"); expect(img?.getAttribute("alt")).toBe("Ginger, an orange cat"); expect(img?.getAttribute("width")).toBe("150"); });
test("The dog picture is right", () => { const img = findAll("img")[1]; expect(img?.getAttribute("src")).toBe("dog.png"); expect(img?.getAttribute("alt")).toBe("Buddy, a brown dog"); expect(img?.getAttribute("width")).toBe("150"); });
test("The link goes to photos.html", () => { expect(textOf("p a")).toBe("my photos page"); expect(find("p a")?.getAttribute("href")).toBe("photos.html"); });
--- hint
Work top to bottom: heading, sub-heading, picture, sub-heading, picture, paragraph with a link.
--- solution
<h1>My Pets</h1>
<h2>Ginger the cat</h2>
<img src="cat.jpg" alt="Ginger, an orange cat" width="150">
<h2>Buddy the dog</h2>
<img src="dog.png" alt="Buddy, a brown dog" width="150">
<p>See more on <a href="photos.html">my photos page</a>.</p>
```
