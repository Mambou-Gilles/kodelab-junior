---
number: 3
title: Colours & Backgrounds
tagline: Paint your pages with any colour, or a picture.
status: full
minutes: 45
---

The card shows the robot painting with tomato, gold and sky blue, mixing red, green and blue drops, and rolling a picture onto a wall. Colour is the quickest way to give a page a mood: calm blues, sunny yellows, bold reds. CSS gives you several ways to choose **exactly** the colour you want, for text and for backgrounds.

> One spelling note: the card says "colours" (British spelling), but in CSS code it's always `color`, the American way.

## Text colour and background colour

Two properties do most of the work:

| Property | Colours… |
| --- | --- |
| `color` | the **text** |
| `background-color` | the **background** behind it |

```html run
<style>
  body { background-color: #fdf6e3; color: rgb(40, 40, 60); }
  .badge { background-color: tomato; color: white; }
</style>
<h2>Colour test</h2>
<p>The page is cream, and the text is dark blue-grey.</p>
<p class="badge">White text on a tomato background.</p>
```

The first rule is the card's example. It uses two colour formats: a **hex code** and **rgb**. Let's look at all four ways to write a colour.

```quiz
--- kind
choice
--- question
Which property changes the text colour?
--- right
`color`
--- wrong
`background-color`
`text-color`
```

```quiz
--- kind
choice
--- question
Which property changes the colour **behind** the text?
--- right
`background-color`
--- wrong
`color`
`back-color`
```

## 1. Colour names

CSS knows about **140 colour names**: easy words like `red`, `gold` and `skyblue`, and fun ones like `tomato`, `papayawhip` and `rebeccapurple`.

```html run
<style>
  .a { background-color: tomato; }
  .b { background-color: gold; }
  .c { background-color: skyblue; }
  .d { background-color: mediumseagreen; }
</style>
<p class="a">tomato</p>
<p class="b">gold</p>
<p class="c">skyblue</p>
<p class="d">mediumseagreen</p>
```

Names are great for learning and quick tests. But 140 isn't many, so for exact shades designers use the other formats.

```try
--- lang
html
--- title
Name a colour
--- steps
1. Give the paragraph a `skyblue` background and `navy` text, using colour names.
--- starter
<style>

</style>
<p>Blue sky, deep sea.</p>
--- tests
test("The background is sky blue", () => expect(getComputedStyle(find("p")).backgroundColor).toBe("rgb(135, 206, 235)"));
test("The text is navy", () => expect(getComputedStyle(find("p")).color).toBe("rgb(0, 0, 128)"));
--- hint
`p { background-color: skyblue; color: navy; }`
--- solution
<style>
  p {
    background-color: skyblue;
    color: navy;
  }
</style>
<p>Blue sky, deep sea.</p>
```

```quiz
--- kind
choice
--- question
Which is a real CSS colour name?
--- right
`tomato`
--- wrong
`banana-yellow`
`blueish`
```

## 2. Hex codes

A **hex code** is a `#` followed by 6 characters, like `#ff6347`. It describes how much **red**, **green** and **blue** light to mix:

| `#` | `ff` | `63` | `47` |
| --- | --- | --- | --- |
| hex sign | red | green | blue |

Each pair goes from `00` (none) to `ff` (full). It uses the digits 0–9 and the letters a–f, so `ff` is the biggest. `#000000` is black (no light), `#ffffff` is white (all the light), and `#ff0000` is pure red.

You don't need to work hex codes out in your head. Designers copy them from colour pickers. Search "colour picker" online, or use the browser's DevTools.

```html run
<style>
  .tomato { background-color: #ff6347; }
  .mint { background-color: #98ff98; }
  .night { background-color: #1d2433; color: #ffffff; }
</style>
<p class="tomato">#ff6347 is the same as tomato</p>
<p class="mint">#98ff98 is mint</p>
<p class="night">#1d2433 is a deep night blue</p>
```

```try
--- lang
html
--- title
Use a hex code
--- steps
1. Make the heading's colour `#ff6347`.
2. Make the page's background `#fdf6e3`.
--- starter
<style>

</style>
<h1>Hex power</h1>
--- tests
test("The heading is #ff6347", () => expect(getComputedStyle(find("h1")).color).toBe("rgb(255, 99, 71)"));
test("The page is #fdf6e3", () => expect(getComputedStyle(document.body).backgroundColor).toBe("rgb(253, 246, 227)"));
test("You used hex codes", () => check(/#ff6347/i.test(source()) && /#fdf6e3/i.test(source()), "Write the colours as hex codes, starting with #."));
--- hint
`h1 { color: #ff6347; }` and `body { background-color: #fdf6e3; }`
--- solution
<style>
  body { background-color: #fdf6e3; }
  h1 { color: #ff6347; }
</style>
<h1>Hex power</h1>
```

```quiz
--- kind
choice
--- question
Which hex code is white?
--- right
`#ffffff`
--- wrong
`#000000`
`#ff0000`
```

## 3. `rgb()`

`rgb(red, green, blue)` mixes the same three lights, but with normal numbers from **0 to 255**:

```html run
<style>
  .r { background-color: rgb(255, 0, 0); }
  .p { background-color: rgb(128, 0, 128); color: white; }
  .g { background-color: rgb(200, 200, 200); }
</style>
<p class="r">rgb(255, 0, 0): all red</p>
<p class="p">rgb(128, 0, 128): half red, half blue = purple</p>
<p class="g">rgb(200, 200, 200): equal amounts = grey</p>
```

When all three numbers are equal, you get a grey: low numbers are dark, high numbers are light.

```quiz
--- kind
choice
--- question
What colour is `rgb(255, 0, 0)`?
--- right
Red
--- wrong
Green
Blue
```

```quiz
--- kind
choice
--- question
What colour is `rgb(0, 0, 0)`?
--- right
Black
--- wrong
White
Grey
```

## See-through colours

Add a **fourth number** for **opacity**: how see-through the colour is, from `0` (invisible) to `1` (solid). `rgba` is the classic way to write it; modern CSS also accepts the fourth number inside `rgb()`.

```html run
<style>
  body { background-color: gold; }
  .glass { background-color: rgba(255, 255, 255, 0.5); }
  .ghost { color: rgba(0, 0, 0, 0.3); }
</style>
<p class="glass">Half see-through white: you can see the gold behind.</p>
<p class="ghost">Faint, see-through text.</p>
```

There's also the `opacity` property, which makes a **whole element** see-through, text and all:

```html run
<style>
  .faded { opacity: 0.4; }
</style>
<p>Normal paragraph.</p>
<p class="faded">This whole paragraph is faded.</p>
```

```try
--- lang
html
--- title
Glass card
--- steps
1. Give `.card` a background of `rgba(255, 255, 255, 0.6)`.
2. Give the `body` a `purple` background, so you can see through the card.
--- starter
<style>

</style>
<p class="card">I'm a glass card.</p>
--- tests
test("The card is see-through white", () => expect(getComputedStyle(find(".card")).backgroundColor).toBe("rgba(255, 255, 255, 0.6)"));
test("The page is purple", () => expect(getComputedStyle(document.body).backgroundColor).toBe("rgb(128, 0, 128)"));
--- hint
`.card { background-color: rgba(255, 255, 255, 0.6); }`
--- solution
<style>
  body { background-color: purple; }
  .card { background-color: rgba(255, 255, 255, 0.6); }
</style>
<p class="card">I'm a glass card.</p>
```

```quiz
--- kind
choice
--- question
What does the 4th number in `rgba(0, 0, 0, 0.5)` do?
--- right
Makes the colour half see-through
--- wrong
Makes it brighter
Sets the font size
```

## Background images

`background-image` puts a picture behind an element. The picture's address goes inside `url()`:

```html run
<style>
  .banner {
    background-image: url("boat.jpg");
    background-size: cover;
    background-position: center;
    height: 160px;
    color: white;
    font-size: 28px;
  }
</style>
<div class="banner">Sail away!</div>
```

| Property | Does |
| --- | --- |
| `background-image: url("boat.jpg")` | sets the picture |
| `background-size: cover` | stretches it to fill the whole box, keeping its shape |
| `background-position: center` | keeps the middle of the picture in view |
| `background-repeat: no-repeat` | stops a small picture tiling over and over |

Always pick text colours that are easy to read on top of the picture.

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
`src`
`img`
```

```quiz
--- kind
choice
--- question
Which makes a background picture cover the whole box?
--- right
`background-size: cover;`
--- wrong
`background-size: big;`
`background: full;`
```

## Gradients

A **gradient** smoothly blends two or more colours. It counts as a background image:

```html run
<style>
  .sunset {
    background-image: linear-gradient(orange, purple);
    color: white;
    padding: 30px;
  }
  .sideways {
    background-image: linear-gradient(to right, skyblue, mediumseagreen);
    padding: 30px;
  }
</style>
<div class="sunset">Top to bottom: orange to purple</div>
<div class="sideways">Left to right</div>
```

```quiz
--- kind
choice
--- question
Which makes a background that fades from yellow to orange?
--- right
`background: linear-gradient(yellow, orange);`
--- wrong
`background: yellow-orange;`
`color: gradient(yellow, orange);`
```

```quiz
--- kind
choice
--- question
Which property do you use for a gradient?
--- right
`background` (or `background-image`)
--- wrong
`color`
`font`
```

## Make it readable

Colour is fun, but people must be able to read your text. Dark text on a light background (or light on dark) is easy to read. Yellow on white, or red on green, is very hard, especially for people who are colour-blind. When in doubt, choose **more contrast**.

```quiz
--- kind
choice
--- question
Which is easiest to read?
--- right
Dark text on a light background
--- wrong
Light grey text on white
Yellow text on white
```

```quiz
--- kind
choice
--- question
Text over a busy photo is hard to read. What helps?
--- right
A dark, see-through box behind the text
--- wrong
Smaller text
A brighter photo
```

## Common mistakes

**1. `colour` or `background-colour`.** CSS only understands `color`.

**2. Forgetting the `#`.** `color: ff6347;` is ignored. Write `#ff6347`.

**3. Wrong number of hex digits.** Use 6 (or the 3-digit shortcut like `#f00`). `#ff634` doesn't work.

**4. Numbers above 255 in rgb.** `rgb(300, 0, 0)` gets cut down to 255.

**5. Forgetting `url()`.** `background-image: "boat.jpg";` is ignored. Write `url("boat.jpg")`.

```quiz
--- kind
choice
--- question
Which colour is written wrong?
--- right
`#ff00` (too few digits)
--- wrong
`#ff0000`
`rgb(255, 0, 0)`
```

## Recap

- `color` is the text; `background-color` is behind it.
- Colours can be names (`tomato`), hex (`#ff6347`), `rgb(255, 99, 71)` or see-through `rgba(…, 0.5)`.
- `opacity` fades a whole element.
- `background-image: url("…")` adds a picture; `linear-gradient(…)` adds a blend.
- Keep text easy to read: high contrast.

```exercise
--- lang
html
--- title
Night mode
--- case
Switch this page to night mode: make the page background `black` and its text `white`.
--- steps
1. Make the page background `black` and its text `white`.
--- starter
<style>

</style>
<h1>Good night</h1>
<p>Sleep tight!</p>
--- tests
test("The page background is black", () => expect(getComputedStyle(document.body).backgroundColor).toBe("rgb(0, 0, 0)"));
test("The text is white", () => expect(getComputedStyle(find("p")).color).toBe("rgb(255, 255, 255)"));
--- hint
Style the `body`: both `background-color` and `color`.
--- solution
<style>
  body {
    background-color: black;
    color: white;
  }
</style>
<h1>Good night</h1>
<p>Sleep tight!</p>
```

```exercise
--- lang
html
--- title
Fix the colour spelling
--- case
The box should be gold, but the property name is spelled the British way, which CSS doesn't understand. Fix it so the box is `gold`.
--- prompt
The background doesn't change.
--- steps
1. Fix the property name so the box is `gold`.
--- starter
<style>
  .box { background-colour: gold; }
</style>
<p class="box">Shiny!</p>
--- tests
test("The box is gold", () => expect(getComputedStyle(find(".box")).backgroundColor).toBe("rgb(255, 215, 0)"));
--- hint
American spelling: `background-color`.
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
Fix the hex
--- case
This hex code is missing its first symbol, so the heading stays black. Fix it so the heading is `#2e8b57` (sea green).
--- prompt
This hex code is missing something, so the heading stays black.
--- steps
1. Fix it so the heading is `#2e8b57` (sea green).
--- starter
<style>
  h1 { color: 2e8b57; }
</style>
<h1>Sea green</h1>
--- tests
test("The heading is sea green", () => expect(getComputedStyle(find("h1")).color).toBe("rgb(46, 139, 87)"));
--- hint
Hex codes start with `#`.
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
Mix with rgb
--- case
Mix your own colour with `rgb()`: make the paragraph's text pure blue, with no red, no green and full blue.
--- steps
1. Use `rgb()` to make the paragraph's text pure blue: no red, no green, full blue.
--- starter
<style>

</style>
<p>Deep blue</p>
--- tests
test("The text is pure blue", () => expect(getComputedStyle(find("p")).color).toBe("rgb(0, 0, 255)"));
test("You used rgb()", () => check(/rgb\(/.test(source()), "Write the colour as rgb(red, green, blue)."));
--- hint
`rgb(0, 0, 255)`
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
Make a grey
--- case
Equal amounts of red, green and blue make grey. Give `.box` a light grey background with `rgb(220, 220, 220)`.
--- steps
1. Use `rgb()` with three **equal** numbers to give `.box` a light grey background: `rgb(220, 220, 220)`.
--- starter
<style>

</style>
<div class="box">Grey box</div>
--- tests
test("The box is light grey", () => expect(getComputedStyle(find(".box")).backgroundColor).toBe("rgb(220, 220, 220)"));
--- hint
`.box { background-color: rgb(220, 220, 220); }`
--- solution
<style>
  .box { background-color: rgb(220, 220, 220); }
</style>
<div class="box">Grey box</div>
```

```exercise
--- lang
html
--- title
See-through banner
--- case
A banner on a tomato page should let the colour show through. Give `.banner` a black background at `0.5` opacity using `rgba`, with `white` text.
--- steps
1. Give `.banner` a background of black at `0.5` opacity, using `rgba`.
2. Make its text `white`.
--- starter
<style>
  body { background-color: tomato; }

</style>
<p class="banner">Half see-through</p>
--- tests
test("The banner is half see-through black", () => expect(getComputedStyle(find(".banner")).backgroundColor).toBe("rgba(0, 0, 0, 0.5)"));
test("The banner text is white", () => expect(getComputedStyle(find(".banner")).color).toBe("rgb(255, 255, 255)"));
--- hint
`rgba(0, 0, 0, 0.5)`
--- solution
<style>
  body { background-color: tomato; }
  .banner {
    background-color: rgba(0, 0, 0, 0.5);
    color: white;
  }
</style>
<p class="banner">Half see-through</p>
```

```exercise
--- lang
html
--- title
Fade it
--- case
Old messages should look faded. Make the paragraph with the class `old` see-through with `opacity: 0.5;`.
--- steps
1. Make the paragraph with class `old` see-through, using `opacity: 0.5;`.
--- starter
<style>

</style>
<p>New message</p>
<p class="old">Old message</p>
--- tests
test("The old message is at half opacity", () => expect(getComputedStyle(find(".old")).opacity).toBe("0.5"));
--- hint
`.old { opacity: 0.5; }`
--- solution
<style>
  .old { opacity: 0.5; }
</style>
<p>New message</p>
<p class="old">Old message</p>
```

```exercise
--- lang
html
--- title
Picture background
--- case
A sailing page wants a photo behind its title. Give `.hero` the background image `boat.jpg` with `url()`, and make it `cover` the box.
--- steps
1. Give `.hero` the background image `boat.jpg` with `url()`.
2. Make it `cover` the box.
--- starter
<style>
  .hero { height: 150px; color: white; }

</style>
<div class="hero">Ahoy!</div>
--- tests
test("The hero has the boat picture", () => check(getComputedStyle(find(".hero")).backgroundImage.includes("boat.jpg"), "Use background-image: url(\"boat.jpg\");"));
test("The picture covers the box", () => expect(getComputedStyle(find(".hero")).backgroundSize).toBe("cover"));
--- hint
`background-image: url("boat.jpg"); background-size: cover;`
--- solution
<style>
  .hero { height: 150px; color: white; }
  .hero {
    background-image: url("boat.jpg");
    background-size: cover;
  }
</style>
<div class="hero">Ahoy!</div>
```

```exercise
--- lang
html
--- title
Rainbow gradient
--- case
A weather page wants a sky that fades. Give `.sky` a `linear-gradient` from `skyblue` to `white`.
--- steps
1. Give `.sky` a `linear-gradient` from `skyblue` to `white`.
--- starter
<style>
  .sky { padding: 40px; }

</style>
<div class="sky">Clouds ahead</div>
--- tests
test("The sky has a gradient from sky blue to white", () => { const bg = getComputedStyle(find(".sky")).backgroundImage; check(bg.startsWith("linear-gradient") && bg.includes("rgb(135, 206, 235)") && bg.includes("rgb(255, 255, 255)"), "Use background-image: linear-gradient(skyblue, white);"); });
--- hint
`background-image: linear-gradient(skyblue, white);`
--- solution
<style>
  .sky { padding: 40px; }
  .sky { background-image: linear-gradient(skyblue, white); }
</style>
<div class="sky">Clouds ahead</div>
```

```exercise
--- lang
html
--- title
Challenge: colour the poster
--- case
Colour the summer fair poster: the `body` background is `#fdf6e3`, the `h1` is `#ff6347`, `.tag` has white text on an `rgb(46, 139, 87)` background, and `.footer-note` is faded with `opacity: 0.6`.
--- steps
1. `body`: background `#fdf6e3`.
2. `h1`: colour `#ff6347`.
3. `.tag`: white text on a `rgb(46, 139, 87)` background.
4. `.footer-note`: `opacity: 0.6`.
--- starter
<style>

</style>
<h1>Summer Fair</h1>
<p class="tag">Free entry!</p>
<p class="footer-note">Saturday 10am at the school hall</p>
--- tests
test("The page is cream", () => expect(getComputedStyle(document.body).backgroundColor).toBe("rgb(253, 246, 227)"));
test("The heading is tomato", () => expect(getComputedStyle(find("h1")).color).toBe("rgb(255, 99, 71)"));
test("The tag is white on sea green", () => { const s = getComputedStyle(find(".tag")); expect([s.color, s.backgroundColor]).toEqual(["rgb(255, 255, 255)", "rgb(46, 139, 87)"]); });
test("The footer note is faded", () => expect(getComputedStyle(find(".footer-note")).opacity).toBe("0.6"));
--- hint
Four rules: `body`, `h1`, `.tag` and `.footer-note`.
--- solution
<style>
  body { background-color: #fdf6e3; }
  h1 { color: #ff6347; }
  .tag {
    color: white;
    background-color: rgb(46, 139, 87);
  }
  .footer-note { opacity: 0.6; }
</style>
<h1>Summer Fair</h1>
<p class="tag">Free entry!</p>
<p class="footer-note">Saturday 10am at the school hall</p>
```
