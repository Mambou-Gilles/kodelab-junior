---
number: 10
title: Flexbox Basics
tagline: Line up boxes in a row, like magic!
status: full
minutes: 15
---

**Flexbox** lines boxes up in a row or a column. You switch it on for the **parent** box.

## Switch it on

```video
--- src
flexbox.mp4
--- title
Flexbox lines boxes up for you
--- length
1 min 43 s
```

```html run
<style>
  .row { display: flex; }
  .item { background: mediumseagreen; color: white; padding: 20px; margin: 5px; }
</style>
<div class="row">
  <div class="item">1</div>
  <div class="item">2</div>
  <div class="item">3</div>
</div>
```

`display: flex;` goes on the **parent**: `.row`.

```try
--- lang
html
--- title
Row of buttons
--- steps
1. Type `.toolbar { display: flex; }`
--- starter
<style>
  .toolbar button { display: block; margin: 4px; }

</style>
<div class="toolbar">
  <button>Bold</button>
  <button>Italic</button>
</div>
--- tests
test("The toolbar is flex", () => expect(getComputedStyle(find(".toolbar")).display).toBe("flex"));
--- hint
Type it on the empty line.
--- solution
<style>
  .toolbar button { display: block; margin: 4px; }
  .toolbar { display: flex; }
</style>
<div class="toolbar">
  <button>Bold</button>
  <button>Italic</button>
</div>
```

```quiz
--- kind
choice
--- question
Where do you write `display: flex`?
--- right
On the big box (the parent)
--- wrong
On each small box
In the HTML
```

## Row or column

| Code | Boxes go |
| --- | --- |
| `flex-direction: row;` | side by side |
| `flex-direction: column;` | stacked |

```quiz
--- kind
choice
--- question
Which puts the boxes in a column?
--- right
`flex-direction: column;`
--- wrong
`flex-direction: row;`
`column: yes;`
```

```quiz
--- kind
choice
--- question
What is the normal direction of flex?
--- right
A row
--- wrong
A column
A circle
```

## Spread them out

`justify-content` spreads the boxes **along** the row.

| Value | Does |
| --- | --- |
| `center` | all in the middle |
| `space-between` | first left, last right |

```try
--- lang
html
--- title
Logo and button
--- steps
1. Type `header { display: flex; justify-content: space-between; }`
--- starter
<style>
  header { background: navy; color: white; padding: 10px; }

</style>
<header>
  <div>🤖 RoboShop</div>
  <button>Log in</button>
</header>
--- tests
test("The header uses space-between", () => { const s = getComputedStyle(find("header")); expect([s.display, s.justifyContent]).toEqual(["flex", "space-between"]); });
--- hint
Type it on the empty line.
--- solution
<style>
  header { background: navy; color: white; padding: 10px; }
  header { display: flex; justify-content: space-between; }
</style>
<header>
  <div>🤖 RoboShop</div>
  <button>Log in</button>
</header>
```

```quiz
--- kind
choice
--- question
Which puts space between the boxes?
--- right
`justify-content: space-between;`
--- wrong
`align-items: start;`
`text-align: space;`
```

## Centre it!

`align-items: center;` lines things up through the middle. Use both to centre perfectly:

```try
--- lang
html
--- title
Dead centre
--- steps
1. On `.box`, type `display: flex;`, `justify-content: center;` and `align-items: center;`.
--- starter
<style>
  .box { height: 150px; background: lavender; }

</style>
<div class="box"><div>⭐ Winner!</div></div>
--- tests
test("The box centres both ways", () => { const s = getComputedStyle(find(".box")); expect([s.display, s.justifyContent, s.alignItems]).toEqual(["flex", "center", "center"]); });
--- hint
Write a new `.box { }` rule with all three.
--- solution
<style>
  .box { height: 150px; background: lavender; }
  .box {
    display: flex;
    justify-content: center;
    align-items: center;
  }
</style>
<div class="box"><div>⭐ Winner!</div></div>
```

```quiz
--- kind
choice
--- question
Which two lines centre a box in the middle?
--- right
`justify-content: center;` and `align-items: center;`
--- wrong
`margin: middle;` and `float: center;`
`text-align: center;` and nothing else
```

## What you learned

- `display: flex;` on the parent makes a row.
- `justify-content` spreads along the row.
- `align-items` lines up across it.

```exercise
--- lang
html
--- title
Card row
--- case
Put the cards in a row: make `.cards` flex.
--- steps
1. Make `.cards` flex.
--- starter
<style>
  .card { background: pink; padding: 20px; margin: 5px; }

</style>
<div class="cards">
  <div class="card">A</div>
  <div class="card">B</div>
</div>
--- tests
test("The cards are in a row", () => expect(getComputedStyle(find(".cards")).display).toBe("flex"));
--- hint
`.cards { display: flex; }`
--- solution
<style>
  .card { background: pink; padding: 20px; margin: 5px; }
  .cards { display: flex; }
</style>
<div class="cards">
  <div class="card">A</div>
  <div class="card">B</div>
</div>
```

```exercise
--- lang
html
--- title
Stack it
--- case
Stack the menu top to bottom: make `.menu` flex with `flex-direction: column;`.
--- steps
1. Make `.menu` flex with `flex-direction: column;`.
--- starter
<style>

</style>
<nav class="menu">
  <a href="#">Home</a>
  <a href="#">Games</a>
</nav>
--- tests
test("The menu is a column", () => { const s = getComputedStyle(find(".menu")); expect([s.display, s.flexDirection]).toEqual(["flex", "column"]); });
--- hint
`.menu { display: flex; flex-direction: column; }`
--- solution
<style>
  .menu {
    display: flex;
    flex-direction: column;
  }
</style>
<nav class="menu">
  <a href="#">Home</a>
  <a href="#">Games</a>
</nav>
```

```exercise
--- lang
html
--- title
Middle dots
--- case
Put the dots in the middle: make `.dots` flex with `justify-content: center;`.
--- steps
1. Make `.dots` flex with `justify-content: center;`.
--- starter
<style>
  .dot { width: 20px; height: 20px; border-radius: 50%; background: teal; margin: 4px; }

</style>
<div class="dots">
  <div class="dot"></div>
  <div class="dot"></div>
</div>
--- tests
test("The dots are centred", () => { const s = getComputedStyle(find(".dots")); expect([s.display, s.justifyContent]).toEqual(["flex", "center"]); });
--- hint
Two styles in a `.dots` rule.
--- solution
<style>
  .dot { width: 20px; height: 20px; border-radius: 50%; background: teal; margin: 4px; }
  .dots {
    display: flex;
    justify-content: center;
  }
</style>
<div class="dots">
  <div class="dot"></div>
  <div class="dot"></div>
</div>
```

```exercise
--- lang
html
--- title
Fix the flex
--- case
`display: flex;` is on the items, but it belongs on their box. Move it from `.item` to a new `.row` rule.
--- steps
1. Move `display: flex;` from `.item` to a new `.row` rule.
--- starter
<style>
  .item { display: flex; background: gold; padding: 10px; margin: 4px; }
</style>
<div class="row">
  <div class="item">1</div>
  <div class="item">2</div>
</div>
--- tests
test("The row is flex", () => expect(getComputedStyle(find(".row")).display).toBe("flex"));
--- hint
`.row { display: flex; }`
--- solution
<style>
  .row { display: flex; }
  .item { background: gold; padding: 10px; margin: 4px; }
</style>
<div class="row">
  <div class="item">1</div>
  <div class="item">2</div>
</div>
```

```exercise
--- lang
html
--- title
Fix the spelling
--- case
Nothing is centred: CSS spells it `center`. Change `centre` to `center`.
--- steps
1. Change `centre` to `center`.
--- starter
<style>
  .row { display: flex; justify-content: centre; }
</style>
<div class="row"><div>⭐</div></div>
--- tests
test("The row is centred", () => expect(getComputedStyle(find(".row")).justifyContent).toBe("center"));
--- hint
American spelling: `center`.
--- solution
<style>
  .row { display: flex; justify-content: center; }
</style>
<div class="row"><div>⭐</div></div>
```

```exercise
--- lang
html
--- title
Challenge: centre the star
--- case
Put the star in the very middle of `.stage`, both ways, with flexbox.
--- steps
1. Centre the star in `.stage` both ways with flexbox.
--- starter
<style>
  .stage { height: 160px; background: midnightblue; font-size: 40px; }

</style>
<div class="stage"><div>⭐</div></div>
--- tests
test("The stage centres both ways", () => { const s = getComputedStyle(find(".stage")); expect([s.display, s.justifyContent, s.alignItems]).toEqual(["flex", "center", "center"]); });
--- hint
Three styles: `display`, `justify-content` and `align-items`.
--- solution
<style>
  .stage { height: 160px; background: midnightblue; font-size: 40px; }
  .stage {
    display: flex;
    justify-content: center;
    align-items: center;
  }
</style>
<div class="stage"><div>⭐</div></div>
```
