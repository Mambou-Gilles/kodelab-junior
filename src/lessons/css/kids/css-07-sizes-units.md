---
number: 7
title: Sizes & Units
tagline: How big should it be?
status: full
minutes: 15
---

You can choose how wide and tall things are!

## Width and height

```html run
<style>
  .box { width: 200px; height: 100px; background: wheat; }
</style>
<div class="box">200 by 100</div>
```

```try
--- lang
html
--- title
A square
--- steps
1. Type `.square { width: 150px; height: 150px; }`
--- starter
<style>
  .square { background: mediumpurple; }

</style>
<div class="square"></div>
--- tests
test("The square is 150 by 150", () => { const s = getComputedStyle(find(".square")); expect([s.width, s.height]).toEqual(["150px", "150px"]); });
--- hint
Type it on the empty line.
--- solution
<style>
  .square { background: mediumpurple; }
  .square { width: 150px; height: 150px; }
</style>
<div class="square"></div>
```

```quiz
--- kind
choice
--- question
Which sets how wide a box is?
--- right
`width`
--- wrong
`wide`
`size`
```

## Units

| Unit | Means |
| --- | --- |
| `px` | a fixed size: always the same |
| `%` | part of the box it's inside: stretchy! |
| `rem` | matches the text size (1rem = 16px) |
| `vw` | part of the screen's width |

```html run
<style>
  .parent { width: 300px; background: lightgray; }
  .half { width: 50%; background: tomato; }
</style>
<div class="parent"><div class="half">50%</div></div>
```

```try
--- lang
html
--- title
Half
--- steps
1. Type `.left { width: 50%; }`
--- starter
<style>
  .wrap { width: 400px; background: #eee; }
  .left { background: skyblue; }

</style>
<div class="wrap"><div class="left">Half</div></div>
--- tests
test(".left is half of 400px", () => expect(find(".left").offsetWidth).toBe(200));
--- hint
Type it on the empty line.
--- solution
<style>
  .wrap { width: 400px; background: #eee; }
  .left { background: skyblue; }
  .left { width: 50%; }
</style>
<div class="wrap"><div class="left">Half</div></div>
```

```quiz
--- kind
choice
--- question
What does `50%` mean for a width?
--- right
Half as wide as the box it's in
--- wrong
50 pixels
Half a second
```

## Pictures that fit

`width: 100%; max-width: 400px;` makes a picture fit any screen, but never get too big.

```try
--- lang
html
--- title
Fit the picture
--- steps
1. Type `img { width: 100%; max-width: 300px; }`
--- starter
<style>

</style>
<img src="cat.jpg" alt="A cat">
--- tests
test("The image's max-width is 300px", () => expect(getComputedStyle(find("img")).maxWidth).toBe("300px"));
--- hint
Type it inside `<style>`.
--- solution
<style>
  img { width: 100%; max-width: 300px; }
</style>
<img src="cat.jpg" alt="A cat">
```

```quiz
--- kind
choice
--- question
Which stops a picture being wider than its box?
--- right
`max-width: 100%;`
--- wrong
`width: 9000px;`
`size: fit;`
```

## What you learned

- `width` and `height` set the size.
- `px` is fixed. `%` stretches.
- `max-width` stops things getting too big.

```exercise
--- lang
html
--- title
A banner
--- case
Make the banner wide: `.banner` is `400px` wide.
--- steps
1. Make `.banner` `400px` wide.
--- starter
<style>
  .banner { background: gold; }

</style>
<div class="banner">Welcome!</div>
--- tests
test("The banner is 400px wide", () => expect(getComputedStyle(find(".banner")).width).toBe("400px"));
--- hint
`.banner { width: 400px; }`
--- solution
<style>
  .banner { background: gold; }
  .banner { width: 400px; }
</style>
<div class="banner">Welcome!</div>
```

```exercise
--- lang
html
--- title
Tall box
--- case
Make the box tall: `.box` is `120px` tall.
--- steps
1. Make `.box` `120px` tall.
--- starter
<style>
  .box { background: coral; }

</style>
<div class="box"></div>
--- tests
test("The box is 120px tall", () => expect(getComputedStyle(find(".box")).height).toBe("120px"));
--- hint
`.box { height: 120px; }`
--- solution
<style>
  .box { background: coral; }
  .box { height: 120px; }
</style>
<div class="box"></div>
```

```exercise
--- lang
html
--- title
Fix the unit
--- case
The width doesn't work: a number needs a unit. Add `px` after `200`.
--- steps
1. Add `px` after `200` so it works.
--- starter
<style>
  .box { background: teal; width: 200; height: 50px; }
</style>
<div class="box"></div>
--- tests
test("The box is 200px wide", () => expect(getComputedStyle(find(".box")).width).toBe("200px"));
--- hint
`width: 200px;`
--- solution
<style>
  .box { background: teal; width: 200px; height: 50px; }
</style>
<div class="box"></div>
```

```exercise
--- lang
html
--- title
A quarter
--- case
Make the bar a quarter wide: `.part` is `25%` wide.
--- steps
1. Make `.part` `25%` wide.
--- starter
<style>
  .parent { width: 400px; background: #eee; }
  .part { background: tomato; }

</style>
<div class="parent"><div class="part">25%</div></div>
--- tests
test(".part is a quarter of 400px", () => expect(find(".part").offsetWidth).toBe(100));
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
Rem title
--- case
Make the title big with rem: the `h1` is `3rem`.
--- steps
1. Make the `h1` `3rem` big.
--- starter
<style>

</style>
<h1>Robots</h1>
--- tests
test("The heading is 3rem (48px)", () => expect(getComputedStyle(find("h1")).fontSize).toBe("48px"));
--- hint
`h1 { font-size: 3rem; }`
--- solution
<style>
  h1 { font-size: 3rem; }
</style>
<h1>Robots</h1>
```

```exercise
--- lang
html
--- title
Challenge: fit the dog
--- case
Make the dog fit any screen: the `img` is `100%` wide, but never more than `250px`.
--- steps
1. Make the `img` `100%` wide, but never more than `250px`.
--- starter
<style>

</style>
<img src="dog.png" alt="A dog">
--- tests
test("The image's max-width is 250px", () => expect(getComputedStyle(find("img")).maxWidth).toBe("250px"));
test("The image is 100% wide", () => check(cssRule("img") && cssRule("img").width === "100%", "Use width: 100%;"));
--- hint
Two styles in one `img { }` rule.
--- solution
<style>
  img {
    width: 100%;
    max-width: 250px;
  }
</style>
<img src="dog.png" alt="A dog">
```
