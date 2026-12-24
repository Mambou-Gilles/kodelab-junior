---
number: 3
title: Colours & Backgrounds
tagline: Paint your page with colours and pictures.
status: full
minutes: 15
---

Let's paint! In CSS code it's always spelled `color` (no "u").

| Property | Colours… |
| --- | --- |
| `color` | the **words** |
| `background-color` | **behind** the words |

## Colour names

CSS knows lots of colour words: `tomato`, `gold`, `skyblue`…

```html run
<style>
  p { background-color: gold; color: navy; }
</style>
<p>Navy words on gold!</p>
```

```try
--- lang
html
--- title
Sky colours
--- steps
1. Type `p { background-color: skyblue; }`
--- starter
<style>

</style>
<p>Blue sky!</p>
--- tests
test("The background is sky blue", () => expect(getComputedStyle(find("p")).backgroundColor).toBe("rgb(135, 206, 235)"));
--- hint
Type it inside `<style>`.
--- solution
<style>
  p { background-color: skyblue; }
</style>
<p>Blue sky!</p>
```

```quiz
--- kind
choice
--- question
Which is a real colour name?
--- right
`gold`
--- wrong
`shinyyellow`
`goldish`
```

## Hex codes

A `#` and 6 letters or numbers make **any** colour. `#ff6347` is tomato!

```try
--- lang
html
--- title
Hex heading
--- steps
1. Type `h1 { color: #ff6347; }`
--- starter
<style>

</style>
<h1>Hex power</h1>
--- tests
test("The heading is #ff6347", () => expect(getComputedStyle(find("h1")).color).toBe("rgb(255, 99, 71)"));
--- hint
Don't forget the `#`.
--- solution
<style>
  h1 { color: #ff6347; }
</style>
<h1>Hex power</h1>
```

```quiz
--- kind
choice
--- question
Which hex code is black?
--- right
`#000000`
--- wrong
`#ffffff`
`#ff0000`
```

## Mix red, green and blue

`rgb(255, 0, 0)` means: all red, no green, no blue.

| Code | Colour |
| --- | --- |
| `rgb(255, 0, 0)` | red |
| `rgb(0, 0, 255)` | blue |
| `rgb(0, 0, 0)` | black |

Add a 4th number to make it see-through: `rgba(0, 0, 0, 0.5)`.

```quiz
--- kind
choice
--- question
What colour is `rgb(0, 0, 255)`?
--- right
Blue
--- wrong
Red
Green
```

```quiz
--- kind
choice
--- question
What colour is `rgb(255, 255, 255)`?
--- right
White
--- wrong
Black
Red
```

## A picture background

```html run
<style>
  div { background-image: url("boat.jpg"); background-size: cover; height: 120px; color: white; }
</style>
<div>Sail away!</div>
```

```quiz
--- kind
fill
--- question
Fill in the gap.
--- code
body { background-image: ___("stars.png"); }
--- right
`url`
--- wrong
`pic`
`src`
```

```quiz
--- kind
choice
--- question
Which makes the picture fill the whole box?
--- right
`background-size: cover;`
--- wrong
`background-size: tiny;`
`size: all;`
```

## What you learned

- `color` = words. `background-color` = behind.
- Colours can be words, `#ff6347` or `rgb(255, 99, 71)`.
- `background-image: url("…")` adds a picture.

```exercise
--- lang
html
--- title
Night mode
--- case
Night mode! Make the `body` background black and its text white: `body { background-color: black; color: white; }`
--- steps
1. Type `body { background-color: black; color: white; }`
--- starter
<style>

</style>
<p>Good night!</p>
--- tests
test("The page is black", () => expect(getComputedStyle(document.body).backgroundColor).toBe("rgb(0, 0, 0)"));
test("The words are white", () => expect(getComputedStyle(find("p")).color).toBe("rgb(255, 255, 255)"));
--- hint
Type the whole line inside `<style>`.
--- solution
<style>
  body {
    background-color: black;
    color: white;
  }
</style>
<p>Good night!</p>
```

```exercise
--- lang
html
--- title
Gold box
--- case
Make the treasure box shiny: give `.box` a `gold` background.
--- steps
1. Give `.box` a `gold` background.
--- starter
<style>

</style>
<p class="box">Shiny!</p>
--- tests
test("The box is gold", () => expect(getComputedStyle(find(".box")).backgroundColor).toBe("rgb(255, 215, 0)"));
--- hint
`.box { background-color: gold; }`
--- solution
<style>
  .box { background-color: gold; }
</style>
<p class="box">Shiny!</p>
```

```exercise
--- lang
html
--- title
Fix the spelling
--- case
The box isn't gold, because of the spelling. Change `background-colour` to `background-color`.
--- steps
1. Change `background-colour` to `background-color`.
--- starter
<style>
  p { background-colour: pink; }
</style>
<p>Pink!</p>
--- tests
test("The paragraph is pink", () => expect(getComputedStyle(find("p")).backgroundColor).toBe("rgb(255, 192, 203)"));
--- hint
No "u" in `color`.
--- solution
<style>
  p { background-color: pink; }
</style>
<p>Pink!</p>
```

```exercise
--- lang
html
--- title
Hex green
--- case
Colours can be codes. Make the `h1` `#2e8b57`.
--- steps
1. Make the `h1` `#2e8b57`.
--- starter
<style>

</style>
<h1>Sea green</h1>
--- tests
test("The heading is sea green", () => expect(getComputedStyle(find("h1")).color).toBe("rgb(46, 139, 87)"));
--- hint
`h1 { color: #2e8b57; }`
--- solution
<style>
  h1 { color: #2e8b57; }
</style>
<h1>Sea green</h1>
```

```exercise
--- lang
html
--- title
Pure blue
--- case
Mix a colour: make the `p` blue with `rgb(0, 0, 255)`.
--- steps
1. Make the `p` blue with `rgb(0, 0, 255)`.
--- starter
<style>

</style>
<p>Deep blue</p>
--- tests
test("The text is blue", () => expect(getComputedStyle(find("p")).color).toBe("rgb(0, 0, 255)"));
test("You used rgb()", () => check(/rgb\(/.test(source()), "Use rgb(0, 0, 255)"));
--- hint
`p { color: rgb(0, 0, 255); }`
--- solution
<style>
  p { color: rgb(0, 0, 255); }
</style>
<p>Deep blue</p>
```

```exercise
--- lang
html
--- title
Challenge: boat picture
--- case
Put a boat picture behind the title: give `.hero` `background-image: url("boat.jpg");` and `background-size: cover;`.
--- steps
1. Give `.hero` the picture: `background-image: url("boat.jpg");`
2. Add `background-size: cover;`
--- starter
<style>
  .hero { height: 120px; color: white; }

</style>
<div class="hero">Ahoy!</div>
--- tests
test("The hero has the boat picture", () => check(getComputedStyle(find(".hero")).backgroundImage.includes("boat.jpg"), "Use background-image: url(\"boat.jpg\");"));
test("The picture covers the box", () => expect(getComputedStyle(find(".hero")).backgroundSize).toBe("cover"));
--- hint
Write a new `.hero { }` rule with both lines.
--- solution
<style>
  .hero { height: 120px; color: white; }
  .hero {
    background-image: url("boat.jpg");
    background-size: cover;
  }
</style>
<div class="hero">Ahoy!</div>
```
