---
number: 6
title: The Box Model
tagline: Every element is a box!
status: full
minutes: 15
---

Here's a secret: **everything** on a web page is a box. Every box has 4 layers.

## The 4 layers

```video
--- src
box-model.mp4
--- title
Every element is a box with four layers
--- length
1 min 18 s
```

| Layer | What it is |
| --- | --- |
| Content | the words or picture |
| Padding | space **inside**, like a pillow |
| Border | the frame around it |
| Margin | space **outside**, keeps others away |

```html run
<style>
  .box {
    background: lightyellow;
    padding: 20px;
    border: 2px solid black;
    margin: 10px;
  }
</style>
<div class="box">Hello!</div>
<div class="box">Hi there!</div>
```

```quiz
--- kind
choice
--- question
Which layer is the space outside the border?
--- right
Margin
--- wrong
Padding
Content
```

```quiz
--- kind
choice
--- question
Which layer is the frame around the box?
--- right
Border
--- wrong
Margin
Padding
```

## Padding: space inside

```try
--- lang
html
--- title
Pillow space
--- steps
1. Type `.note { background: gold; padding: 20px; }`
--- starter
<style>

</style>
<p class="note">Library books due Friday!</p>
--- tests
test("The note has 20px padding", () => expect(getComputedStyle(find(".note")).padding).toBe("20px"));
--- hint
Type it inside `<style>`.
--- solution
<style>
  .note {
    background: gold;
    padding: 20px;
  }
</style>
<p class="note">Library books due Friday!</p>
```

```quiz
--- kind
choice
--- question
Which adds space **inside** the box?
--- right
`padding`
--- wrong
`margin`
`border`
```

## Border: the frame

A border needs 3 things: size, style and colour.

`border: 3px solid brown;`

```try
--- lang
html
--- title
Frame it
--- steps
1. Type `.photo { border: 3px solid brown; }`
--- starter
<style>

</style>
<div class="photo">🖼️ My holiday</div>
--- tests
test("The border is 3px solid brown", () => { const s = getComputedStyle(find(".photo")); expect([s.borderTopWidth, s.borderTopStyle, s.borderTopColor]).toEqual(["3px", "solid", "rgb(165, 42, 42)"]); });
--- hint
Type it inside `<style>`.
--- solution
<style>
  .photo { border: 3px solid brown; }
</style>
<div class="photo">🖼️ My holiday</div>
```

```quiz
--- kind
choice
--- question
Which is a working border?
--- right
`border: 3px solid red;`
--- wrong
`border: red;`
`border = 3px;`
```

## Margin: space outside

Margin pushes other boxes away.

```try
--- lang
html
--- title
Space the cards
--- steps
1. Type `.card { margin: 20px; background: lavender; }`
--- starter
<style>

</style>
<div class="card">Card one</div>
<div class="card">Card two</div>
--- tests
test("The cards have 20px margin", () => expect(findAll(".card").map((c) => getComputedStyle(c).margin)).toEqual(["20px", "20px"]));
--- hint
Type it inside `<style>`.
--- solution
<style>
  .card {
    margin: 20px;
    background: lavender;
  }
</style>
<div class="card">Card one</div>
<div class="card">Card two</div>
```

```quiz
--- kind
choice
--- question
Which pushes other boxes away?
--- right
`margin`
--- wrong
`padding`
`color`
```

## What you learned

- Every element is a box.
- Padding = inside. Margin = outside.
- A border needs size, style and colour.

```exercise
--- lang
html
--- title
Cosy box
--- case
Give the box room inside: `.box` gets `30px` of padding.
--- steps
1. Give `.box` `30px` of padding.
--- starter
<style>

</style>
<div class="box" style="background: skyblue;">Cosy!</div>
--- tests
test("The box has 30px padding", () => expect(getComputedStyle(find(".box")).padding).toBe("30px"));
--- hint
`.box { padding: 30px; }`
--- solution
<style>
  .box { padding: 30px; }
</style>
<div class="box" style="background: skyblue;">Cosy!</div>
```

```exercise
--- lang
html
--- title
Black frame
--- case
Frame the box: give `.box` a `2px solid black` border.
--- steps
1. Give `.box` a `2px solid black` border.
--- starter
<style>

</style>
<div class="box">Framed!</div>
--- tests
test("The border is 2px solid black", () => { const s = getComputedStyle(find(".box")); expect([s.borderTopWidth, s.borderTopStyle]).toEqual(["2px", "solid"]); });
--- hint
`.box { border: 2px solid black; }`
--- solution
<style>
  .box { border: 2px solid black; }
</style>
<div class="box">Framed!</div>
```

```exercise
--- lang
html
--- title
Fix the border
--- case
The border doesn't show, because it needs a style. Add `solid`: `border: 2px solid black;`
--- steps
1. Add `solid` so the border shows: `border: 2px solid black;`
--- starter
<style>
  .box { border: 2px black; }
</style>
<div class="box">Where's my border?</div>
--- tests
test("The border is solid", () => expect(getComputedStyle(find(".box")).borderTopStyle).toBe("solid"));
--- hint
Put `solid` between `2px` and `black`.
--- solution
<style>
  .box { border: 2px solid black; }
</style>
<div class="box">Where's my border?</div>
```

```exercise
--- lang
html
--- title
Push apart
--- case
The cards are too close. Push them apart: give `.card` `30px` of margin.
--- steps
1. Give `.card` `30px` of margin.
--- starter
<style>
  .card { background: pink; }

</style>
<div class="card">One</div>
<div class="card">Two</div>
--- tests
test("The cards have 30px margin", () => expect(getComputedStyle(find(".card")).margin).toBe("30px"));
--- hint
Write a new `.card { margin: 30px; }` rule.
--- solution
<style>
  .card { background: pink; }
  .card { margin: 30px; }
</style>
<div class="card">One</div>
<div class="card">Two</div>
```

```exercise
--- lang
html
--- title
Inside, not outside
--- case
The gold should fill the space around the words. Change `margin` to `padding`.
--- steps
1. Change `margin` to `padding` so the gold fills the space.
--- starter
<style>
  .badge { background: gold; margin: 20px; }
</style>
<div class="badge">⭐ Star</div>
--- tests
test("The badge has 20px padding", () => expect(getComputedStyle(find(".badge")).padding).toBe("20px"));
--- hint
`padding: 20px;`
--- solution
<style>
  .badge { background: gold; padding: 20px; }
</style>
<div class="badge">⭐ Star</div>
```

```exercise
--- lang
html
--- title
Challenge: full box
--- case
Make a full box: give `.box` `15px` padding, a `2px solid teal` border and `10px` margin.
--- steps
1. Give `.box` `15px` padding, a `2px solid teal` border and `10px` margin.
--- starter
<style>

</style>
<div class="box">All four layers!</div>
--- tests
test("The box has 15px padding and 10px margin", () => { const s = getComputedStyle(find(".box")); expect([s.padding, s.margin]).toEqual(["15px", "10px"]); });
test("The border is 2px solid teal", () => { const s = getComputedStyle(find(".box")); expect([s.borderTopWidth, s.borderTopStyle, s.borderTopColor]).toEqual(["2px", "solid", "rgb(0, 128, 128)"]); });
--- hint
Copy the card's example, with the new numbers.
--- solution
<style>
  .box {
    padding: 15px;
    border: 2px solid teal;
    margin: 10px;
  }
</style>
<div class="box">All four layers!</div>
```
