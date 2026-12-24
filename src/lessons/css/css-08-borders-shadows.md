---
number: 8
title: Borders, Corners & Shadows
tagline: Cool edges, smooth curves and a little 3D pop.
status: full
minutes: 40
---

The card shows the robot painting solid, dashed and dotted frames, rounding a sharp square into a circle, and shining a torch so a card casts a soft shadow. These three tools are what make a plain box look like a **button**, a **card** or a **profile picture**. Almost every modern website uses them.

## Border styles

In Topic 6 you met `border: 2px solid black;`. That's a shortcut for three properties:

| Property | Example | Sets |
| --- | --- | --- |
| `border-width` | `3px` | how thick |
| `border-style` | `dashed` | what kind of line |
| `border-color` | `tomato` | what colour |

The style is the one you can't leave out. Here are the most useful ones:

```html run
<style>
  p { padding: 10px; }
  .a { border: 3px solid royalblue; }
  .b { border: 3px dashed tomato; }
  .c { border: 3px dotted orange; }
  .d { border: 5px double mediumseagreen; }
</style>
<p class="a">solid</p>
<p class="b">dashed</p>
<p class="c">dotted</p>
<p class="d">double</p>
```

You can also style one side at a time with `border-top`, `border-right`, `border-bottom` and `border-left`. A bottom border makes a nice underline for headings:

```html run
<style>
  h2 { border-bottom: 4px solid gold; padding-bottom: 6px; }
</style>
<h2>Chapter One</h2>
```

```try
--- lang
html
--- title
A dashed coupon
--- steps
1. Give `.coupon` a `3px dashed tomato` border and `15px` padding.
--- starter
<style>

</style>
<div class="coupon">✂️ 20% off your next pizza</div>
--- tests
test("The coupon has a 3px dashed tomato border", () => { const s = getComputedStyle(find(".coupon")); expect([s.borderTopWidth, s.borderTopStyle, s.borderTopColor]).toEqual(["3px", "dashed", "rgb(255, 99, 71)"]); });
test("The coupon has 15px padding", () => expect(getComputedStyle(find(".coupon")).padding).toBe("15px"));
--- hint
`border: 3px dashed tomato;`
--- solution
<style>
  .coupon {
    border: 3px dashed tomato;
    padding: 15px;
  }
</style>
<div class="coupon">✂️ 20% off your next pizza</div>
```

```quiz
--- kind
choice
--- question
Which border style is made of little dots?
--- right
`dotted`
--- wrong
`dashed`
`double`
```

## `border-radius`: round corners

`border-radius` rounds off the corners. The bigger the number, the rounder they get. It works even without a border, on the background:

```html run
<style>
  .box { width: 100px; height: 100px; background: plum; display: inline-block; margin: 5px; }
  .sharp { border-radius: 0; }
  .soft { border-radius: 8px; }
  .round { border-radius: 24px; }
</style>
<div class="box sharp"></div>
<div class="box soft"></div>
<div class="box round"></div>
```

```quiz
--- kind
choice
--- question
Which property rounds the corners?
--- right
`border-radius`
--- wrong
`corner-round`
`border-curve`
```

```quiz
--- kind
choice
--- question
Which gives the biggest rounding?
--- right
`border-radius: 30px;`
--- wrong
`border-radius: 3px;`
`border-radius: 0;`
```

## Circles and pills

`border-radius: 50%` turns a **square** into a **circle**. It's how most websites make round profile pictures:

```html run
<style>
  .avatar {
    width: 120px;
    height: 120px;
    border-radius: 50%;
    object-fit: cover;
    border: 4px solid gold;
  }
</style>
<img class="avatar" src="me.png" alt="Me">
```

On a rectangle, `50%` makes an oval. For a **pill** shape (like a tag or a button), use a very large radius, like `999px`:

```html run
<style>
  .pill { background: mediumseagreen; color: white; padding: 6px 16px; border-radius: 999px; }
</style>
<span class="pill">New</span> <span class="pill">Popular</span>
```

```try
--- lang
html
--- title
Round profile picture
--- steps
1. Make `.avatar` `100px` wide and `100px` tall.
2. Make it a circle with `border-radius`.
--- starter
<style>

</style>
<img class="avatar" src="robot.png" alt="My robot">
--- tests
test("The avatar is 100 by 100", () => { const s = getComputedStyle(find(".avatar")); expect([s.width, s.height]).toEqual(["100px", "100px"]); });
test("The avatar is a circle", () => expect(getComputedStyle(find(".avatar")).borderTopLeftRadius).toBe("50%"));
--- hint
`border-radius: 50%;`
--- solution
<style>
  .avatar {
    width: 100px;
    height: 100px;
    border-radius: 50%;
  }
</style>
<img class="avatar" src="robot.png" alt="My robot">
```

```quiz
--- kind
choice
--- question
How do you make a square picture into a circle?
--- right
`border-radius: 50%;`
--- wrong
`border-radius: circle;`
`shape: round;`
```

## `box-shadow`: a soft shadow

`box-shadow` adds a shadow behind a box, so it looks like it's floating above the page. The values are:

```
box-shadow: 0 4px 10px gray;
```

| Value | Example | Means |
| --- | --- | --- |
| 1st | `0` | move the shadow **right** (negative = left) |
| 2nd | `4px` | move it **down** (negative = up) |
| 3rd | `10px` | **blur**: how soft the edge is |
| 4th | `gray` | the colour |

This is the card's example, with rounded corners and a shadow together:

```html run
<style>
  .card {
    border-radius: 16px;
    box-shadow: 0 4px 10px gray;
    padding: 20px;
    margin: 20px;
    background: white;
  }
</style>
<div class="card">I'm floating!</div>
```

Real designers usually use a **see-through** shadow, so it looks softer and works on any background:

```html run
<style>
  .card { padding: 20px; margin: 20px; border-radius: 12px; background: white; }
  .soft { box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15); }
  .strong { box-shadow: 0 10px 25px rgba(0, 0, 0, 0.35); }
  .glow { box-shadow: 0 0 20px gold; }
</style>
<div class="card soft">Soft shadow</div>
<div class="card strong">Strong shadow</div>
<div class="card glow">Glow (no movement, just blur)</div>
```

```try
--- lang
html
--- title
Floating card
--- steps
1. Give `.card` `border-radius: 12px;`.
2. Give it `box-shadow: 0 4px 10px gray;`.
--- starter
<style>
  .card { background: white; padding: 20px; margin: 20px; }

</style>
<div class="card">Pick me up!</div>
--- tests
test("The card has 12px corners", () => expect(getComputedStyle(find(".card")).borderTopLeftRadius).toBe("12px"));
test("The card has a gray shadow 4px down with 10px blur", () => { const sh = getComputedStyle(find(".card")).boxShadow; check(sh.includes("rgb(128, 128, 128)") && sh.includes("0px 4px 10px"), "Use box-shadow: 0 4px 10px gray;"); });
--- hint
Copy the card's example.
--- solution
<style>
  .card { background: white; padding: 20px; margin: 20px; }
  .card {
    border-radius: 12px;
    box-shadow: 0 4px 10px gray;
  }
</style>
<div class="card">Pick me up!</div>
```

```quiz
--- kind
choice
--- question
Which adds a shadow to a box?
--- right
`box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);`
--- wrong
`shadow: yes;`
`text-shadow: box;`
```

## Outlines

There's also `outline`: a line drawn **outside** the border that takes up no space. Browsers use it to show which button or input you're on when you use the keyboard (pressing Tab). Never remove it with `outline: none` unless you give something else instead: keyboard users need it to see where they are.

```quiz
--- kind
choice
--- question
What is different about an outline compared to a border?
--- right
An outline takes up no space, so nothing moves
--- wrong
An outline is always red
An outline is inside the padding
```

```quiz
--- kind
choice
--- question
Why should you never just remove the focus outline?
--- right
Keyboard users need it to see where they are
--- wrong
It makes pages slower
Outlines are required by CSS
```

## Common mistakes

**1. A border with no style.** `border: 2px tomato;` shows nothing. Add `solid`, `dashed`…

**2. Circles from rectangles.** `border-radius: 50%` only makes a circle if the width and height are equal.

**3. Too many shadows.** One soft shadow looks modern; heavy black shadows everywhere look messy.

**4. Shadow value order.** It's right, down, blur, colour. `box-shadow: gray 10px;` won't do what you expect.

**5. `outline: none` on buttons.** It hides where keyboard users are on the page.

```quiz
--- kind
choice
--- question
Why does `border: 2px black;` show no border?
--- right
The style (like `solid`) is missing
--- wrong
Black borders are not allowed
2px is too thin to see
```

## Recap

- A border needs a width, a **style** (`solid`, `dashed`, `dotted`, `double`) and a colour.
- `border-radius` rounds corners; `50%` on a square makes a circle; `999px` makes a pill.
- `box-shadow: right down blur colour;` makes a box float.
- See-through `rgba` shadows look softest.

```exercise
--- lang
html
--- title
Dotted frame
--- case
A photo spot needs a fun frame. Give `.frame` a `4px dotted orange` border.
--- steps
1. Give `.frame` a `4px dotted orange` border.
--- starter
<style>

</style>
<div class="frame">Photo goes here</div>
--- tests
test("The frame is 4px dotted orange", () => { const s = getComputedStyle(find(".frame")); expect([s.borderTopWidth, s.borderTopStyle, s.borderTopColor]).toEqual(["4px", "dotted", "rgb(255, 165, 0)"]); });
--- hint
`border: 4px dotted orange;`
--- solution
<style>
  .frame { border: 4px dotted orange; }
</style>
<div class="frame">Photo goes here</div>
```

```exercise
--- lang
html
--- title
Heading underline
--- case
A section heading needs an underline that's bolder than a text underline. Give the `h2` a `3px solid gold` border on the **bottom** only.
--- steps
1. Give the `h2` a `3px solid gold` border on the **bottom** only.
--- starter
<style>

</style>
<h2>My Hobbies</h2>
--- tests
test("The bottom border is 3px solid gold", () => { const s = getComputedStyle(find("h2")); expect([s.borderBottomWidth, s.borderBottomStyle, s.borderBottomColor]).toEqual(["3px", "solid", "rgb(255, 215, 0)"]); });
test("There's no top border", () => expect(getComputedStyle(find("h2")).borderTopStyle).toBe("none"));
--- hint
`border-bottom: 3px solid gold;`
--- solution
<style>
  h2 { border-bottom: 3px solid gold; }
</style>
<h2>My Hobbies</h2>
```

```exercise
--- lang
html
--- title
Fix the frame
--- case
There's no border, because the border is missing its style. Fix it so `.box` has a `2px solid navy` border.
--- prompt
There's no border, because the style is missing.
--- steps
1. Fix it so `.box` has a `2px solid navy` border.
--- starter
<style>
  .box { border: 2px navy; padding: 10px; }
</style>
<div class="box">Hello</div>
--- tests
test("The border is 2px solid navy", () => { const s = getComputedStyle(find(".box")); expect([s.borderTopWidth, s.borderTopStyle, s.borderTopColor]).toEqual(["2px", "solid", "rgb(0, 0, 128)"]); });
--- hint
Add `solid`.
--- solution
<style>
  .box { border: 2px solid navy; padding: 10px; }
</style>
<div class="box">Hello</div>
```

```exercise
--- lang
html
--- title
Soft button
--- case
Sharp corners look harsh on a sign-up button. Give the button `border-radius: 8px;`.
--- steps
1. Give the button `border-radius: 8px;`.
--- starter
<style>
  button { padding: 10px 20px; background: royalblue; color: white; border: none; }

</style>
<button>Sign up</button>
--- tests
test("The button has 8px corners", () => expect(getComputedStyle(find("button")).borderTopLeftRadius).toBe("8px"));
--- hint
Add a new `button { border-radius: 8px; }` rule.
--- solution
<style>
  button { padding: 10px 20px; background: royalblue; color: white; border: none; }
  button { border-radius: 8px; }
</style>
<button>Sign up</button>
```

```exercise
--- lang
html
--- title
Make a circle
--- case
A traffic light needs round lights. Turn `.dot` into a circle.
--- steps
1. Turn `.dot` into a circle.
--- starter
<style>
  .dot { width: 80px; height: 80px; background: crimson; }

</style>
<div class="dot"></div>
--- tests
test("The dot is a circle", () => expect(getComputedStyle(find(".dot")).borderTopLeftRadius).toBe("50%"));
--- hint
`.dot { border-radius: 50%; }`
--- solution
<style>
  .dot { width: 80px; height: 80px; background: crimson; }
  .dot { border-radius: 50%; }
</style>
<div class="dot"></div>
```

```exercise
--- lang
html
--- title
Fix the oval
--- case
This ball should be a circle, but it's an oval: its width and height are different. Change the height so it's a perfect circle.
--- prompt
This should be a circle, but it's an oval: the width and height are different.
--- steps
1. Change the height so it's a perfect circle.
--- starter
<style>
  .ball { width: 100px; height: 60px; background: orange; border-radius: 50%; }
</style>
<div class="ball"></div>
--- tests
test("The ball is 100 by 100", () => { const s = getComputedStyle(find(".ball")); expect([s.width, s.height]).toEqual(["100px", "100px"]); });
--- hint
Make the height the same as the width.
--- solution
<style>
  .ball { width: 100px; height: 100px; background: orange; border-radius: 50%; }
</style>
<div class="ball"></div>
```

```exercise
--- lang
html
--- title
Pill tags
--- case
Make tags that look like pills: `.tag` gets `border-radius: 999px;`, `background: mediumseagreen;`, `color: white;` and `padding: 4px 12px;`.
--- steps
1. Make `.tag` a pill: `border-radius: 999px;`, `background: mediumseagreen;`, `color: white;` and `padding: 4px 12px;`.
--- starter
<style>

</style>
<span class="tag">Games</span>
<span class="tag">Music</span>
--- tests
test("The tags are pill-shaped", () => expect(getComputedStyle(find(".tag")).borderTopLeftRadius).toBe("999px"));
test("The tags are white on sea green", () => { const s = getComputedStyle(find(".tag")); expect([s.color, s.backgroundColor]).toEqual(["rgb(255, 255, 255)", "rgb(60, 179, 113)"]); });
test("The tags have 4px 12px padding", () => { const s = getComputedStyle(find(".tag")); expect([s.paddingTop, s.paddingLeft]).toEqual(["4px", "12px"]); });
--- hint
Four styles in one `.tag` rule.
--- solution
<style>
  .tag {
    border-radius: 999px;
    background: mediumseagreen;
    color: white;
    padding: 4px 12px;
  }
</style>
<span class="tag">Games</span>
<span class="tag">Music</span>
```

```exercise
--- lang
html
--- title
Add a shadow
--- case
Make the box look like it floats above the page: give `.box` `box-shadow: 0 6px 15px rgba(0, 0, 0, 0.3);`.
--- steps
1. Give `.box` `box-shadow: 0 6px 15px rgba(0, 0, 0, 0.3);`.
--- starter
<style>
  .box { background: white; padding: 20px; margin: 20px; }

</style>
<div class="box">Floating box</div>
--- tests
test("The box has a see-through shadow 6px down with 15px blur", () => { const sh = getComputedStyle(find(".box")).boxShadow; check(sh.includes("rgba(0, 0, 0, 0.3)") && sh.includes("0px 6px 15px"), "Use box-shadow: 0 6px 15px rgba(0, 0, 0, 0.3);"); });
--- hint
Write a new `.box` rule with the `box-shadow`.
--- solution
<style>
  .box { background: white; padding: 20px; margin: 20px; }
  .box { box-shadow: 0 6px 15px rgba(0, 0, 0, 0.3); }
</style>
<div class="box">Floating box</div>
```

```exercise
--- lang
html
--- title
Golden glow
--- case
A star should glow all around. Give `.star` a shadow that doesn't move (`0 0`), with a `20px` blur, in `gold`.
--- steps
1. Give `.star` a glow: a shadow that doesn't move (`0 0`), with `20px` blur, in `gold`.
--- starter
<style>
  .star { width: 60px; height: 60px; background: gold; border-radius: 50%; margin: 30px; }

</style>
<div class="star"></div>
--- tests
test("The star glows gold", () => { const sh = getComputedStyle(find(".star")).boxShadow; check(sh.includes("rgb(255, 215, 0)") && sh.includes("0px 0px 20px"), "Use box-shadow: 0 0 20px gold;"); });
--- hint
`box-shadow: 0 0 20px gold;`
--- solution
<style>
  .star { width: 60px; height: 60px; background: gold; border-radius: 50%; margin: 30px; }
  .star { box-shadow: 0 0 20px gold; }
</style>
<div class="star"></div>
```

```exercise
--- lang
html
--- title
Challenge: a profile card
--- case
Build a profile card. `.card` is white with `20px` padding, `16px` corners and `box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);`. `.card img` is `90px` by `90px`, a circle, with a `3px solid gold` border. `.badge` is a pill (`999px` corners) with a `royalblue` background and `white` text.
--- steps
1. `.card`: white background, `20px` padding, `16px` corners, and `box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);`.
2. `.card img`: `90px` by `90px`, a circle, with a `3px solid gold` border.
3. `.badge`: a pill (`999px` corners) with a `royalblue` background and `white` text.
--- starter
<style>
  body { background: #eef5f2; }

</style>
<div class="card">
  <img src="me.png" alt="Me">
  <h3>Kai</h3>
  <span class="badge">Level 5</span>
</div>
--- tests
test("The card is white with 20px padding and 16px corners", () => { const s = getComputedStyle(find(".card")); expect([s.backgroundColor, s.padding, s.borderTopLeftRadius]).toEqual(["rgb(255, 255, 255)", "20px", "16px"]); });
test("The card has a soft shadow", () => { const sh = getComputedStyle(find(".card")).boxShadow; check(sh.includes("rgba(0, 0, 0, 0.15)") && sh.includes("0px 4px 12px"), "Use box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);"); });
test("The picture is a 90px circle with a gold border", () => { const s = getComputedStyle(find(".card img")); expect([s.width, s.height, s.borderTopLeftRadius, s.borderTopStyle, s.borderTopColor]).toEqual(["90px", "90px", "50%", "solid", "rgb(255, 215, 0)"]); });
test("The badge is a white-on-blue pill", () => { const s = getComputedStyle(find(".badge")); expect([s.borderTopLeftRadius, s.backgroundColor, s.color]).toEqual(["999px", "rgb(65, 105, 225)", "rgb(255, 255, 255)"]); });
--- hint
Three rules: `.card`, `.card img` and `.badge`.
--- solution
<style>
  body { background: #eef5f2; }
  .card {
    background: white;
    padding: 20px;
    border-radius: 16px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  }
  .card img {
    width: 90px;
    height: 90px;
    border-radius: 50%;
    border: 3px solid gold;
  }
  .badge {
    border-radius: 999px;
    background: royalblue;
    color: white;
    padding: 4px 12px;
  }
</style>
<div class="card">
  <img src="me.png" alt="Me">
  <h3>Kai</h3>
  <span class="badge">Level 5</span>
</div>
```
