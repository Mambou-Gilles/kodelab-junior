---
number: 8
title: Borders, Corners & Shadows
tagline: Cool edges, round corners and shadows!
status: full
minutes: 15
---

Make boxes look like buttons, cards and round pictures!

## Border styles

| Style | Looks like |
| --- | --- |
| `solid` | a normal line |
| `dashed` | – – – – |
| `dotted` | • • • • |

```html run
<style>
  .a { border: 3px solid royalblue; }
  .b { border: 3px dashed tomato; }
  .c { border: 3px dotted orange; }
</style>
<p class="a">solid</p>
<p class="b">dashed</p>
<p class="c">dotted</p>
```

```try
--- lang
html
--- title
Dashed coupon
--- steps
1. Type `.coupon { border: 3px dashed tomato; }`
--- starter
<style>

</style>
<div class="coupon">✂️ 20% off pizza</div>
--- tests
test("The coupon has a dashed border", () => expect(getComputedStyle(find(".coupon")).borderTopStyle).toBe("dashed"));
--- hint
Type it inside `<style>`.
--- solution
<style>
  .coupon { border: 3px dashed tomato; }
</style>
<div class="coupon">✂️ 20% off pizza</div>
```

```quiz
--- kind
choice
--- question
Which border is made of dashes?
--- right
`dashed`
--- wrong
`dotted`
`solid`
```

## Round corners

`border-radius` rounds the corners. `50%` makes a circle!

```try
--- lang
html
--- title
Make a circle
--- steps
1. Type `.dot { border-radius: 50%; }`
--- starter
<style>
  .dot { width: 80px; height: 80px; background: crimson; }

</style>
<div class="dot"></div>
--- tests
test("The dot is a circle", () => expect(getComputedStyle(find(".dot")).borderTopLeftRadius).toBe("50%"));
--- hint
Type it on the empty line.
--- solution
<style>
  .dot { width: 80px; height: 80px; background: crimson; }
  .dot { border-radius: 50%; }
</style>
<div class="dot"></div>
```

```quiz
--- kind
choice
--- question
Which makes round corners?
--- right
`border-radius`
--- wrong
`corner: round`
`round: yes`
```

## Shadows

`box-shadow: 0 4px 10px gray;` makes a box float!

| Number | Means |
| --- | --- |
| `0` | move right |
| `4px` | move down |
| `10px` | how soft |

```try
--- lang
html
--- title
Floating card
--- steps
1. Type `.card { box-shadow: 0 4px 10px gray; }`
--- starter
<style>
  .card { background: white; padding: 20px; margin: 20px; }

</style>
<div class="card">I'm floating!</div>
--- tests
test("The card has a shadow", () => check(getComputedStyle(find(".card")).boxShadow.includes("0px 4px 10px"), "Type box-shadow: 0 4px 10px gray;"));
--- hint
Type it on the empty line.
--- solution
<style>
  .card { background: white; padding: 20px; margin: 20px; }
  .card { box-shadow: 0 4px 10px gray; }
</style>
<div class="card">I'm floating!</div>
```

```quiz
--- kind
choice
--- question
Which adds a shadow under a box?
--- right
`box-shadow`
--- wrong
`shadow-box`
`dark`
```

## What you learned

- Borders can be `solid`, `dashed` or `dotted`.
- `border-radius` rounds corners. `50%` = circle.
- `box-shadow` makes things float.

```exercise
--- lang
html
--- title
Dotted frame
--- case
A fun photo frame: give `.frame` a `4px dotted orange` border.
--- steps
1. Give `.frame` a `4px dotted orange` border.
--- starter
<style>

</style>
<div class="frame">Photo</div>
--- tests
test("The frame is dotted", () => expect(getComputedStyle(find(".frame")).borderTopStyle).toBe("dotted"));
--- hint
`.frame { border: 4px dotted orange; }`
--- solution
<style>
  .frame { border: 4px dotted orange; }
</style>
<div class="frame">Photo</div>
```

```exercise
--- lang
html
--- title
Soft button
--- case
Soften the button's corners: give it `border-radius: 10px;`.
--- steps
1. Give the `button` `border-radius: 10px;`.
--- starter
<style>

</style>
<button>Play</button>
--- tests
test("The button has 10px corners", () => expect(getComputedStyle(find("button")).borderTopLeftRadius).toBe("10px"));
--- hint
`button { border-radius: 10px; }`
--- solution
<style>
  button { border-radius: 10px; }
</style>
<button>Play</button>
```

```exercise
--- lang
html
--- title
Round picture
--- case
Make the avatar round: give `.avatar` `border-radius: 50%;`.
--- steps
1. Make `.avatar` a circle with `border-radius: 50%;`.
--- starter
<style>
  .avatar { width: 100px; height: 100px; }

</style>
<img class="avatar" src="robot.png" alt="Robot">
--- tests
test("The picture is a circle", () => expect(getComputedStyle(find(".avatar")).borderTopLeftRadius).toBe("50%"));
--- hint
Write a new `.avatar` rule.
--- solution
<style>
  .avatar { width: 100px; height: 100px; }
  .avatar { border-radius: 50%; }
</style>
<img class="avatar" src="robot.png" alt="Robot">
```

```exercise
--- lang
html
--- title
Fix the border
--- case
The border doesn't show. Add `solid` to it.
--- steps
1. Add `solid` to the border so it shows.
--- starter
<style>
  .box { border: 2px navy; }
</style>
<div class="box">Hello</div>
--- tests
test("The border is solid", () => expect(getComputedStyle(find(".box")).borderTopStyle).toBe("solid"));
--- hint
`border: 2px solid navy;`
--- solution
<style>
  .box { border: 2px solid navy; }
</style>
<div class="box">Hello</div>
```

```exercise
--- lang
html
--- title
Shadow box
--- case
Make the box float: give `.box` `box-shadow: 0 6px 12px gray;`.
--- steps
1. Give `.box` `box-shadow: 0 6px 12px gray;`.
--- starter
<style>
  .box { background: white; padding: 20px; margin: 20px; }

</style>
<div class="box">Float!</div>
--- tests
test("The box has a shadow", () => check(getComputedStyle(find(".box")).boxShadow.includes("0px 6px 12px"), "box-shadow: 0 6px 12px gray;"));
--- hint
Write a new `.box` rule.
--- solution
<style>
  .box { background: white; padding: 20px; margin: 20px; }
  .box { box-shadow: 0 6px 12px gray; }
</style>
<div class="box">Float!</div>
```

```exercise
--- lang
html
--- title
Challenge: shiny card
--- case
Make a shiny card: `.card` gets `16px` round corners **and** a `0 4px 10px gray` shadow.
--- steps
1. Give `.card` `16px` round corners **and** a `0 4px 10px gray` shadow.
--- starter
<style>
  .card { background: white; padding: 20px; margin: 20px; }

</style>
<div class="card">Shiny card</div>
--- tests
test("The card has 16px corners", () => expect(getComputedStyle(find(".card")).borderTopLeftRadius).toBe("16px"));
test("The card has a shadow", () => check(getComputedStyle(find(".card")).boxShadow.includes("0px 4px 10px"), "box-shadow: 0 4px 10px gray;"));
--- hint
It's the card's example!
--- solution
<style>
  .card { background: white; padding: 20px; margin: 20px; }
  .card {
    border-radius: 16px;
    box-shadow: 0 4px 10px gray;
  }
</style>
<div class="card">Shiny card</div>
```
