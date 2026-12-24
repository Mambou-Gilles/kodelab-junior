---
number: 6
title: Images
tagline: Add pictures to your pages.
status: full
minutes: 15
---

Let's add pictures! You can use these practice pictures: `cat.jpg`, `dog.png`, `me.png`, `robot.png`, `boat.jpg` and `logo.png`.

## The `<img>` tag

```html run
<img src="cat.jpg" alt="An orange cat">
```

| Part | Job |
| --- | --- |
| `src` | Which picture to show |
| `alt` | Words that describe the picture |

`<img>` has **no closing tag**!

```try
--- lang
html
--- title
Show the dog
--- steps
1. Show `dog.png` with the alt text `A happy dog`.
--- starter

--- tests
test("It shows dog.png", () => expect(find("img")?.getAttribute("src")).toBe("dog.png"));
test('The alt text is "A happy dog"', () => expect(find("img")?.getAttribute("alt")).toBe("A happy dog"));
--- hint
`<img src="dog.png" alt="A happy dog">`
--- solution
<img src="dog.png" alt="A happy dog">
```

```quiz
--- kind
fill
--- question
Fill in the gap.
--- code
<img ___="cat.jpg" alt="A cat">
--- right
`src`
--- wrong
`href`
`img`
```

## Why `alt` matters

`alt` helps people who can't see the picture, and it shows up if the picture breaks:

```html run
<img src="kitten.jpg" alt="A sleepy kitten">
```

There's no `kitten.jpg` file, so you see the alt words instead. **Always** add `alt`.

```quiz
--- kind
choice
--- question
Who reads the `alt` text out loud?
--- right
A screen reader, for people who can't see the picture
--- wrong
Nobody
The printer
```

```quiz
--- kind
choice
--- question
Which is a good `alt`?
--- right
`A brown dog in the park`
--- wrong
`picture`
`IMG_123.jpg`
```

## Make it bigger or smaller

`width` sets how wide the picture is, in pixels.

```html run
<img src="boat.jpg" alt="A boat" width="200">
<img src="boat.jpg" alt="A boat" width="100">
```

```try
--- lang
html
--- title
Small robot
--- steps
1. Show `robot.png` with the alt text `A robot`.
2. Make it `100` pixels wide.
--- starter

--- tests
test("It shows robot.png", () => expect(find("img")?.getAttribute("src")).toBe("robot.png"));
test("It has alt text", () => expect(find("img")?.getAttribute("alt")).toBe("A robot"));
test("It is 100 wide", () => expect(find("img")?.getAttribute("width")).toBe("100"));
--- hint
`<img src="robot.png" alt="A robot" width="100">`
--- solution
<img src="robot.png" alt="A robot" width="100">
```

```quiz
--- kind
choice
--- question
Which makes a picture 100 pixels wide?
--- right
`width="100"`
--- wrong
`size="100"`
`big="100"`
```

## What you learned

- `<img src="..." alt="...">` shows a picture.
- `alt` describes it in words.
- `width` changes its size.

```exercise
--- lang
html
--- title
Show the cat
--- case
Show the picture `cat.jpg`, with the alt text `An orange cat`.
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
Add the alt
--- case
This boat picture has no words for people who can't see it. Add `alt="A sailing boat"`.
--- steps
1. Add `alt="A sailing boat"` to this picture.
--- starter
<img src="boat.jpg">
--- tests
test('The alt text is "A sailing boat"', () => expect(find("img")?.getAttribute("alt")).toBe("A sailing boat"));
--- hint
`<img src="boat.jpg" alt="A sailing boat">`
--- solution
<img src="boat.jpg" alt="A sailing boat">
```

```exercise
--- lang
html
--- title
Fix the picture
--- case
The dog picture is broken! The file is really called `dog.png`. Fix the `src`.
--- steps
1. The picture is broken. The file is called `dog.png`. Fix the `src`.
--- starter
<img src="dogg.png" alt="A dog">
--- tests
test("The src is dog.png", () => expect(find("img")?.getAttribute("src")).toBe("dog.png"));
--- hint
`src="dog.png"`
--- solution
<img src="dog.png" alt="A dog">
```

```exercise
--- lang
html
--- title
Make it small
--- case
Show `me.png` with the alt text `Me smiling`, `80` pixels wide.
--- steps
1. Show `me.png` with the alt text `Me smiling`.
2. Make it `80` pixels wide.
--- starter

--- tests
test("It shows me.png", () => expect(find("img")?.getAttribute("src")).toBe("me.png"));
test("It has alt text", () => expect(find("img")?.getAttribute("alt")).toBe("Me smiling"));
test("It is 80 wide", () => expect(find("img")?.getAttribute("width")).toBe("80"));
--- hint
`<img src="me.png" alt="Me smiling" width="80">`
--- solution
<img src="me.png" alt="Me smiling" width="80">
```

```exercise
--- lang
html
--- title
Title and photo
--- case
Make a robot page: an `<h1>` `My Robot`, then the picture `robot.png` with the alt text `My robot`.
--- steps
1. An `<h1>`: `My Robot`.
2. Show `robot.png` with the alt text `My robot`.
--- starter

--- tests
test('The h1 says "My Robot"', () => expect(textOf("h1")).toBe("My Robot"));
test("It shows robot.png with alt text", () => { expect(find("img")?.getAttribute("src")).toBe("robot.png"); expect(find("img")?.getAttribute("alt")).toBe("My robot"); });
--- hint
`<h1>My Robot</h1>` then `<img src="robot.png" alt="My robot">`
--- solution
<h1>My Robot</h1>
<img src="robot.png" alt="My robot">
```

```exercise
--- lang
html
--- title
Challenge: two pets
--- case
Show both pets: `cat.jpg` (alt `My cat`) and `dog.png` (alt `My dog`), each `120` pixels wide.
--- steps
1. Show `cat.jpg` (alt `My cat`) and `dog.png` (alt `My dog`).
2. Make both `120` pixels wide.
--- starter

--- tests
test("There are two pictures", () => expect(findAll("img").length).toBe(2));
test("The cat picture is right", () => { const img = findAll("img")[0]; expect(img?.getAttribute("src")).toBe("cat.jpg"); expect(img?.getAttribute("alt")).toBe("My cat"); expect(img?.getAttribute("width")).toBe("120"); });
test("The dog picture is right", () => { const img = findAll("img")[1]; expect(img?.getAttribute("src")).toBe("dog.png"); expect(img?.getAttribute("alt")).toBe("My dog"); expect(img?.getAttribute("width")).toBe("120"); });
--- hint
Two `<img>` tags, each with `src`, `alt` and `width="120"`.
--- solution
<img src="cat.jpg" alt="My cat" width="120">
<img src="dog.png" alt="My dog" width="120">
```
