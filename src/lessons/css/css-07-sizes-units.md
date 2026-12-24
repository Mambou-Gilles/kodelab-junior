---
number: 7
title: Sizes & Units
tagline: Measure how big or small your elements should be.
status: full
minutes: 45
---

The card shows the robot measuring a box with a ruler, comparing a locked 200px box with a stretchy 50% one, matching text size and screen width, and keeping padding inside a chosen width. To lay out a page, you need to say **how big** things are. CSS has several **units** for that. Some are fixed, and some stretch to fit the screen. Picking the right one is the secret to pages that look good on a phone **and** a big computer.

## `width` and `height`

`width` sets how wide a box is; `height` sets how tall:

```html run
<style>
  .box {
    width: 200px;
    height: 100px;
    background: wheat;
  }
</style>
<div class="box">200 by 100</div>
```

Normally, a `div` or `p` is as wide as the space it's in, and as tall as its content. Usually that's what you want, so only set a size when you need one. Setting a fixed `height` on text is risky: if the text grows, it can spill out of the box.

```try
--- lang
html
--- title
A square
--- steps
1. Make `.square` `150px` wide and `150px` tall.
--- starter
<style>
  .square { background: mediumpurple; }

</style>
<div class="square"></div>
--- tests
test("The square is 150 by 150", () => { const s = getComputedStyle(find(".square")); expect([s.width, s.height]).toEqual(["150px", "150px"]); });
--- hint
`.square { width: 150px; height: 150px; }`
--- solution
<style>
  .square { background: mediumpurple; }
  .square {
    width: 150px;
    height: 150px;
  }
</style>
<div class="square"></div>
```

```quiz
--- kind
choice
--- question
Which property sets how wide a box is?
--- right
`width`
--- wrong
`size`
`wide`
```

## Fixed: `px`

A **pixel** (`px`) is one tiny dot on the screen. `200px` is always 200px, whatever the screen size. It's like a box that's locked at one size.

Pixels are great for small, exact things: borders, little icons, gaps. But a `600px` box on a `360px`-wide phone sticks out of the screen.

```quiz
--- kind
choice
--- question
What is the problem with `width: 1200px` for a page?
--- right
It's too wide for phones
--- wrong
Pixels don't exist
It makes the text blue
```

```quiz
--- kind
choice
--- question
Which unit is a fixed size?
--- right
`px`
--- wrong
`%`
`vw`
```

## Stretchy: `%`

A **percentage** is a part of the **parent** box's width. `50%` means "half as wide as the box I'm inside":

```html run
<style>
  .parent { width: 300px; background: lightgray; padding: 5px; }
  .half { width: 50%; background: tomato; }
  .full { width: 100%; background: gold; }
</style>
<div class="parent">
  <div class="half">50% = 150px</div>
  <div class="full">100% = 300px</div>
</div>
```

Change the parent's width, and the children follow. Percentages are perfect for layouts that must fit any screen.

```try
--- lang
html
--- title
Half and half
--- steps
1. Make `.left` `50%` wide.
2. Make `.bar` `75%` wide.
--- starter
<style>
  .wrap { width: 400px; background: #eee; }
  .left { background: skyblue; }
  .bar { background: mediumseagreen; }

</style>
<div class="wrap">
  <div class="left">Half</div>
  <div class="bar">Three quarters</div>
</div>
--- tests
test(".left is half of 400px", () => expect(find(".left").offsetWidth).toBe(200));
test(".bar is 75% of 400px", () => expect(find(".bar").offsetWidth).toBe(300));
test("You used percentages", () => check(/50%/.test(source()) && /75%/.test(source()), "Write the widths as 50% and 75%."));
--- hint
`.left { width: 50%; }`
--- solution
<style>
  .wrap { width: 400px; background: #eee; }
  .left { background: skyblue; }
  .bar { background: mediumseagreen; }
  .left { width: 50%; }
  .bar { width: 75%; }
</style>
<div class="wrap">
  <div class="left">Half</div>
  <div class="bar">Three quarters</div>
</div>
```

```quiz
--- kind
choice
--- question
What does `width: 50%` mean?
--- right
Half as wide as the parent
--- wrong
Half the screen's height
50 pixels
```

## `max-width`: stretchy, but not too big

`max-width` sets a **limit**: "grow if you like, but never bigger than this". Together with `width: 100%`, it's the classic way to make pictures fit any screen:

```html run
<style>
  img {
    width: 100%;
    max-width: 400px;
  }
</style>
<img src="cat.jpg" alt="A cat">
```

This is the card's example. On a phone, the picture shrinks to fit the screen (100%). On a big screen, it stops at 400px instead of getting huge and blurry. There's also `min-width`, `max-height` and `min-height`.

```try
--- lang
html
--- title
Readable column
--- steps
1. Give `.article` a `max-width` of `500px`.
2. Centre it with `margin: 0 auto;` (from Topic 6).
--- starter
<style>

</style>
<div class="article">
  <h1>Space</h1>
  <p>Long lines of text are hard to read. Most news websites keep their articles narrow, with a max-width, so your eyes don't get lost moving from the end of one line to the start of the next.</p>
</div>
--- tests
test("The article's max-width is 500px", () => expect(getComputedStyle(find(".article")).maxWidth).toBe("500px"));
test("The article is centred", () => { const s = getComputedStyle(find(".article")); check(s.marginLeft === s.marginRight, "Add margin: 0 auto;"); check(/margin:\s*0\s+auto|margin-left:\s*auto/.test(source()), "Add margin: 0 auto;"); });
--- hint
`.article { max-width: 500px; margin: 0 auto; }`
--- solution
<style>
  .article {
    max-width: 500px;
    margin: 0 auto;
  }
</style>
<div class="article">
  <h1>Space</h1>
  <p>Long lines of text are hard to read. Most news websites keep their articles narrow, with a max-width, so your eyes don't get lost moving from the end of one line to the start of the next.</p>
</div>
```

```quiz
--- kind
choice
--- question
Which makes a box stretchy, but never wider than 700px?
--- right
`width: 100%; max-width: 700px;`
--- wrong
`width: 700px;`
`min-width: 700px;`
```

## `rem`: sizes that match the text

`1rem` equals the page's normal text size, which is `16px` in most browsers. So `2rem` is `32px`, and `0.5rem` is `8px`.

```html run
<style>
  h1 { font-size: 2.5rem; }   /* 40px */
  p { font-size: 1rem; }      /* 16px */
  .box { padding: 1rem; background: lavender; }
</style>
<h1>Big title</h1>
<p>Normal text</p>
<div class="box">1rem of padding</div>
```

Why not just use `px`? Some people set their browser's text bigger, so it's easier for them to read. Sizes in `rem` grow with that setting; sizes in `px` don't. Many developers use `rem` for font sizes and spacing.

```quiz
--- kind
choice
--- question
What is `1rem` usually?
--- right
The page's normal text size, often 16px
--- wrong
1 pixel
1% of the screen
```

```quiz
--- kind
choice
--- question
Why use `rem` for font sizes?
--- right
They grow when people choose bigger text in their browser
--- wrong
They are always tiny
They work only on phones
```

## `vw` and `vh`: the screen

`vw` is a part of the **screen's width**: `100vw` is the whole width, `50vw` is half. `vh` is the same for the screen's **height**:

```html run
<style>
  .banner {
    height: 30vh;
    background: linear-gradient(teal, mediumseagreen);
    color: white;
    font-size: 6vw;
  }
</style>
<div class="banner">Resize me!</div>
```

`100vh` is a popular way to make a "hero" section fill the whole screen.

| Unit | Relative to | Good for |
| --- | --- | --- |
| `px` | nothing: fixed | borders, small details |
| `%` | the parent's width | layouts, images |
| `rem` | the normal text size (16px) | font sizes, spacing |
| `vw` / `vh` | the screen's width / height | full-screen sections |

```try
--- lang
html
--- title
Text-sized spacing
--- steps
1. Make the `h2` `2rem` big.
2. Give `.panel` `1.5rem` of padding.
--- starter
<style>
  .panel { background: lavender; }

</style>
<h2>Settings</h2>
<div class="panel">Sound: on</div>
--- tests
test("The heading is 2rem (32px)", () => expect(getComputedStyle(find("h2")).fontSize).toBe("32px"));
test("The panel has 1.5rem (24px) padding", () => expect(getComputedStyle(find(".panel")).padding).toBe("24px"));
test("You used rem", () => check(/2rem/.test(source()) && /1\.5rem/.test(source()), "Write the sizes in rem."));
--- hint
`h2 { font-size: 2rem; }` and `.panel { padding: 1.5rem; }`
--- solution
<style>
  .panel { background: lavender; }
  h2 { font-size: 2rem; }
  .panel { padding: 1.5rem; }
</style>
<h2>Settings</h2>
<div class="panel">Sound: on</div>
```

```quiz
--- kind
choice
--- question
What is `100vh`?
--- right
The full height of the screen
--- wrong
100 pixels
Half the screen
```

## `box-sizing: border-box`

Here's a surprise. Give a box `width: 200px`, then add padding and a border. How wide is it?

```html run
<style>
  .a { width: 200px; padding: 20px; border: 5px solid black; background: pink; }
  .b { width: 200px; padding: 20px; border: 5px solid black; background: pink; box-sizing: border-box; }
</style>
<div class="a">Normal: really 250px wide!</div>
<div class="b">border-box: exactly 200px</div>
```

Normally, `width` is only the **content**. Padding and border are added **on top**: 200 + 20 + 20 + 5 + 5 = **250px**. That makes layouts hard to plan.

`box-sizing: border-box` changes the rule: the padding and border go **inside** the width. Now 200px means 200px. It's so useful that most websites switch it on for every element:

```
* {
  box-sizing: border-box;
}
```

```try
--- lang
html
--- title
Exactly 300px
--- steps
1. Use `box-sizing: border-box;` so `.card` is exactly `300px` wide, including its padding and border.
--- starter
<style>
  .card {
    width: 300px;
    padding: 20px;
    border: 4px solid teal;
  }

</style>
<div class="card">I should be 300px wide</div>
--- tests
test("The card is exactly 300px wide, padding and border included", () => expect(find(".card").offsetWidth).toBe(300));
--- hint
Add `box-sizing: border-box;` (inside `.card`, or for `*`).
--- solution
<style>
  .card {
    width: 300px;
    padding: 20px;
    border: 4px solid teal;
  }
  * { box-sizing: border-box; }
</style>
<div class="card">I should be 300px wide</div>
```

```quiz
--- kind
choice
--- question
With `box-sizing: border-box`, what does `width: 200px` include?
--- right
Content, padding and border together
--- wrong
Only the content
Margin too
```

## Common mistakes

**1. No unit.** `width: 200;` is ignored. Write `200px` (only `0` needs no unit).

**2. A space before the unit.** `200 px` doesn't work.

**3. Fixed widths that are too big for phones.** Use `width: 100%; max-width: …px;` instead.

**4. Fixed heights on text.** The text can overflow when the screen is narrow. Let the height grow by itself.

**5. Forgetting padding adds to the width.** Use `box-sizing: border-box`.

```quiz
--- kind
choice
--- question
Which is written wrong?
--- right
`width: 100 px;` (space before the unit)
--- wrong
`width: 100px;`
`width: 50%;`
```

## Recap

- `width` and `height` set the size; `max-width` and `min-width` set limits.
- `px` is fixed; `%` is part of the parent; `rem` follows text size; `vw`/`vh` follow the screen.
- `width: 100%; max-width: 400px;` makes images fit any screen.
- `* { box-sizing: border-box; }` makes widths include padding and border.

```exercise
--- lang
html
--- title
A banner size
--- case
A welcome banner has a fixed size. Make `.banner` `400px` wide and `80px` tall.
--- steps
1. Make `.banner` `400px` wide and `80px` tall.
--- starter
<style>
  .banner { background: gold; }

</style>
<div class="banner">Welcome!</div>
--- tests
test("The banner is 400 by 80", () => { const s = getComputedStyle(find(".banner")); expect([s.width, s.height]).toEqual(["400px", "80px"]); });
--- hint
`width: 400px; height: 80px;`
--- solution
<style>
  .banner { background: gold; }
  .banner {
    width: 400px;
    height: 80px;
  }
</style>
<div class="banner">Welcome!</div>
```

```exercise
--- lang
html
--- title
Fix the units
--- case
Neither size works on this box: one number has no unit and one has a space before it. Fix both so the box is `120px` by `60px`.
--- prompt
Neither size works.
--- steps
1. Fix both so the box is `120px` by `60px`.
--- starter
<style>
  .box { background: coral; width: 120; height: 60 px; }
</style>
<div class="box"></div>
--- tests
test("The box is 120 by 60", () => { const s = getComputedStyle(find(".box")); expect([s.width, s.height]).toEqual(["120px", "60px"]); });
--- hint
`120px` and `60px`: a unit, with no space.
--- solution
<style>
  .box { background: coral; width: 120px; height: 60px; }
</style>
<div class="box"></div>
```

```exercise
--- lang
html
--- title
A third
--- case
A progress bar shows a quarter. Make `.part` `25%` wide, so it's a quarter of its parent.
--- steps
1. Make `.part` `25%` wide, so it's a quarter of its parent.
--- starter
<style>
  .parent { width: 400px; background: #eee; }
  .part { background: tomato; }

</style>
<div class="parent"><div class="part">25%</div></div>
--- tests
test(".part is 100px (a quarter of 400px)", () => expect(find(".part").offsetWidth).toBe(100));
test("You used a percentage", () => check(/25%/.test(source()), "Write width: 25%;"));
--- hint
`.part { width: 25%; }`
--- solution
<style>
  .parent { width: 400px; background: #eee; }
  .part { background: tomato; }
  .part { width: 25%; }
</style>
<div class="parent"><div class="part">25%</div></div>
```

```exercise
--- lang
html
--- title
Fit any screen
--- case
A photo should fit any screen. Make the image `100%` wide, but never bigger than `300px`.
--- steps
1. Make the image `100%` wide, but never bigger than `300px`.
--- starter
<style>

</style>
<img src="dog.png" alt="A dog">
--- tests
test("The image is 100% wide", () => check(cssRule("img") && cssRule("img").width === "100%", "Use width: 100%;"));
test("The image's max-width is 300px", () => expect(getComputedStyle(find("img")).maxWidth).toBe("300px"));
--- hint
`img { width: 100%; max-width: 300px; }`
--- solution
<style>
  img {
    width: 100%;
    max-width: 300px;
  }
</style>
<img src="dog.png" alt="A dog">
```

```exercise
--- lang
html
--- title
Rem headings
--- case
Text sizes should follow the reader's settings. Make the `h1` `3rem` and the `p` `1.25rem`.
--- steps
1. Make the `h1` `3rem` and the `p` `1.25rem`.
--- starter
<style>

</style>
<h1>Robots</h1>
<p>They beep and boop.</p>
--- tests
test("The heading is 3rem (48px)", () => expect(getComputedStyle(find("h1")).fontSize).toBe("48px"));
test("The paragraph is 1.25rem (20px)", () => expect(getComputedStyle(find("p")).fontSize).toBe("20px"));
test("You used rem", () => check(/3rem/.test(source()) && /1\.25rem/.test(source()), "Write the sizes in rem."));
--- hint
`h1 { font-size: 3rem; }`
--- solution
<style>
  h1 { font-size: 3rem; }
  p { font-size: 1.25rem; }
</style>
<h1>Robots</h1>
<p>They beep and boop.</p>
```

```exercise
--- lang
html
--- title
Half the screen
--- case
A side panel takes half the screen. Make `.panel` `50vw` wide.
--- steps
1. Make `.panel` `50vw` wide.
--- starter
<style>
  .panel { background: teal; color: white; }

</style>
<div class="panel">Half the screen wide</div>
--- tests
test("You used vw", () => check(/50vw/.test(source()), "Write width: 50vw;"));
test("The panel really is half the window", () => expect(Math.round(find(".panel").getBoundingClientRect().width)).toBe(Math.round(window.innerWidth / 2)));
--- hint
`.panel { width: 50vw; }`
--- solution
<style>
  .panel { background: teal; color: white; }
  .panel { width: 50vw; }
</style>
<div class="panel">Half the screen wide</div>
```

```exercise
--- lang
html
--- title
Not too narrow
--- case
Short button labels make tiny buttons. Give the button a `min-width` of `150px`.
--- steps
1. Give the button a `min-width` of `150px`, so short labels still get a big button.
--- starter
<style>

</style>
<button>OK</button>
--- tests
test("The button is at least 150px wide", () => check(find("button").offsetWidth >= 150, "Use min-width: 150px;"));
test("You used min-width", () => expect(getComputedStyle(find("button")).minWidth).toBe("150px"));
--- hint
`button { min-width: 150px; }`
--- solution
<style>
  button { min-width: 150px; }
</style>
<button>OK</button>
```

```exercise
--- lang
html
--- title
Fix the width
--- case
These two boxes should fit side by side in 400px, but their padding and border make them too wide. Add `box-sizing: border-box;` for every element, so each box is exactly 200px wide.
--- prompt
These two boxes should fit side by side in 400px, but they're too wide because of their padding.
--- steps
1. Add `box-sizing: border-box;` for every element, so each box is exactly 200px wide.
--- starter
<style>
  .row { width: 400px; }
  .half { width: 200px; padding: 10px; border: 2px solid black; display: inline-block; }

</style>
<div class="row"><div class="half">A</div><div class="half">B</div></div>
--- tests
test("Each box is exactly 200px wide", () => expect(findAll(".half").map((h) => h.offsetWidth)).toEqual([200, 200]));
test("You set box-sizing for every element", () => check(/\*\s*\{[^}]*box-sizing:\s*border-box/.test(source()), "Write * { box-sizing: border-box; }"));
--- hint
`* { box-sizing: border-box; }`
--- solution
<style>
  .row { width: 400px; }
  .half { width: 200px; padding: 10px; border: 2px solid black; display: inline-block; }
  * { box-sizing: border-box; }
</style>
<div class="row"><div class="half">A</div><div class="half">B</div></div>
```

```exercise
--- lang
html
--- title
Full-screen hero
--- case
A website's welcome screen should fill the screen exactly. Make `.hero` as tall as the screen using `vh`, and remove the body's margin.
--- steps
1. Make `.hero` exactly as tall as the screen, using `vh`.
2. Remove the body's margin.
--- starter
<style>
  .hero { background: navy; color: white; }

</style>
<div class="hero">Welcome to my site</div>
--- tests
test("The hero fills the screen's height", () => expect(Math.round(find(".hero").getBoundingClientRect().height)).toBe(window.innerHeight));
test("You used vh", () => check(/100vh/.test(source()), "Write height: 100vh;"));
test("The body has no margin", () => expect(getComputedStyle(document.body).margin).toBe("0px"));
--- hint
`.hero { height: 100vh; }` and `body { margin: 0; }`
--- solution
<style>
  .hero { background: navy; color: white; }
  body { margin: 0; }
  .hero { height: 100vh; }
</style>
<div class="hero">Welcome to my site</div>
```

```exercise
--- lang
html
--- title
Challenge: a flexible card
--- case
Build a card that fits any screen. Every element gets `box-sizing: border-box`. `.card` is `width: 100%` but at most `max-width: 320px`, with `padding: 1rem`, a `2px solid teal` border, and centred with `margin: 0 auto`. `.card img` is `width: 100%`, and `.card h3` is `1.5rem`.
--- steps
1. Every element: `box-sizing: border-box`.
2. `.card`: `width: 100%`, `max-width: 320px`, `padding: 1rem`, a `2px solid teal` border, centred with `margin: 0 auto`.
3. `.card img`: `width: 100%`.
4. `.card h3`: `1.5rem`.
--- starter
<style>

</style>
<div class="card">
  <img src="robot.png" alt="A robot">
  <h3>Bleep</h3>
  <p>A friendly helper robot.</p>
</div>
--- tests
test("Every element uses border-box", () => expect(getComputedStyle(find(".card")).boxSizing).toBe("border-box"));
test("The card is at most 320px wide, padding included", () => { check(find(".card").offsetWidth <= 320, "Use max-width: 320px with border-box."); expect(getComputedStyle(find(".card")).maxWidth).toBe("320px"); });
test("The card has 1rem padding, a teal border and is centred", () => { const s = getComputedStyle(find(".card")); expect([s.padding, s.borderTopStyle, s.borderTopColor]).toEqual(["16px", "solid", "rgb(0, 128, 128)"]); check(s.marginLeft === s.marginRight, "Centre it with margin: 0 auto;"); });
test("The image fills the card", () => check(cssRule(".card img") && cssRule(".card img").width === "100%", "Use .card img { width: 100%; }"));
test("The heading is 1.5rem (24px)", () => expect(getComputedStyle(find(".card h3")).fontSize).toBe("24px"));
--- hint
Four rules: `*`, `.card`, `.card img` and `.card h3`.
--- solution
<style>
  * { box-sizing: border-box; }
  .card {
    width: 100%;
    max-width: 320px;
    padding: 1rem;
    border: 2px solid teal;
    margin: 0 auto;
  }
  .card img { width: 100%; }
  .card h3 { font-size: 1.5rem; }
</style>
<div class="card">
  <img src="robot.png" alt="A robot">
  <h3>Bleep</h3>
  <p>A friendly helper robot.</p>
</div>
```
