---
number: 10
title: Flexbox Basics
tagline: Line up boxes easily in rows or columns.
status: full
minutes: 50
---

The card shows the robot flipping an ON switch on a parent box, and its three children jumping into a neat row. Then it chooses a row or a column, spreads the items out, and lines them up across the middle. That's **flexbox**: the most useful layout tool in CSS. Menus, toolbars, cards in a row, centring something perfectly: flexbox does it in a couple of lines.

## Switch it on: `display: flex`

```video
--- src
flexbox.mp4
--- title
Flexbox lines boxes up for you
--- length
1 min 43 s
```

Flexbox works on a **parent** and its **children**. You put `display: flex` on the **parent** (called the **flex container**), and its children (the **flex items**) line up in a row:

```html run
<style>
  .row { display: flex; background: #eee; }
  .item { background: mediumseagreen; color: white; padding: 20px; margin: 5px; }
</style>
<div class="row">
  <div class="item">1</div>
  <div class="item">2</div>
  <div class="item">3</div>
</div>
```

Without flexbox, those `div`s would stack, because they're blocks (Topic 9). With one line on the parent, they sit side by side. Notice the style goes on `.row`, **not** on the items.

```try
--- lang
html
--- title
Flex on
--- steps
1. Make `.toolbar` a flex container, so the buttons sit in a row.
--- starter
<style>
  .toolbar button { display: block; margin: 4px; }

</style>
<div class="toolbar">
  <button>Bold</button>
  <button>Italic</button>
  <button>Underline</button>
</div>
--- tests
test("The toolbar is a flex container", () => expect(getComputedStyle(find(".toolbar")).display).toBe("flex"));
test("The buttons sit in a row", () => { const t = findAll(".toolbar button").map((b) => b.getBoundingClientRect().top); check(t.every((v) => v === t[0]), "Put display: flex on .toolbar."); });
--- hint
`.toolbar { display: flex; }`
--- solution
<style>
  .toolbar button { display: block; margin: 4px; }
  .toolbar { display: flex; }
</style>
<div class="toolbar">
  <button>Bold</button>
  <button>Italic</button>
  <button>Underline</button>
</div>
```

```quiz
--- kind
choice
--- question
Where do you write `display: flex`?
--- right
On the parent box
--- wrong
On every child
On the `<html>` only
```

## `flex-direction`: row or column

Flexbox has a **main direction**. By default it's `row` (left to right). Change it with `flex-direction`:

| Value | Items go |
| --- | --- |
| `row` (default) | side by side, left to right |
| `column` | stacked, top to bottom |
| `row-reverse` | side by side, right to left |
| `column-reverse` | stacked, bottom to top |

```html run
<style>
  .stack { display: flex; flex-direction: column; background: #eee; width: 160px; }
  .item { background: tomato; color: white; padding: 10px; margin: 4px; }
</style>
<div class="stack">
  <div class="item">First</div>
  <div class="item">Second</div>
  <div class="item">Third</div>
</div>
```

The direction matters, because the next two properties depend on it.

```quiz
--- kind
choice
--- question
Which puts flex items in a column, top to bottom?
--- right
`flex-direction: column;`
--- wrong
`flex-direction: down;`
`flex: column;`
```

```quiz
--- kind
choice
--- question
What is the default direction of a flex box?
--- right
`row` (left to right)
--- wrong
`column`
`diagonal`
```

## `justify-content`: spread along the main direction

`justify-content` decides where the items go along the **main direction**, and how the leftover space is shared:

| Value | Does |
| --- | --- |
| `flex-start` | all at the start (default) |
| `center` | all in the middle |
| `flex-end` | all at the end |
| `space-between` | first at the start, last at the end, equal gaps between |
| `space-around` | equal space around each item |
| `space-evenly` | perfectly equal gaps everywhere |

This is the card's example:

```html run
<style>
  .row {
    display: flex;
    justify-content: space-between;
    background: #eee;
  }
  .item { background: royalblue; color: white; padding: 15px; }
</style>
<div class="row">
  <div class="item">Logo</div>
  <div class="item">Menu</div>
  <div class="item">Login</div>
</div>
```

`space-between` is perfect for a header: logo on the left, buttons on the right.

```try
--- lang
html
--- title
Spread the buttons
--- steps
1. Make `.controls` a flex container.
2. Spread the buttons out evenly with `justify-content: space-evenly;`.
--- starter
<style>
  .controls { background: #eee; padding: 10px; }

</style>
<div class="controls">
  <button>⏮</button>
  <button>▶️</button>
  <button>⏭</button>
</div>
--- tests
test("The controls use flexbox", () => expect(getComputedStyle(find(".controls")).display).toBe("flex"));
test("The buttons are spread evenly", () => expect(getComputedStyle(find(".controls")).justifyContent).toBe("space-evenly"));
--- hint
`display: flex; justify-content: space-evenly;`
--- solution
<style>
  .controls { background: #eee; padding: 10px; }
  .controls {
    display: flex;
    justify-content: space-evenly;
  }
</style>
<div class="controls">
  <button>⏮</button>
  <button>▶️</button>
  <button>⏭</button>
</div>
```

```quiz
--- kind
choice
--- question
Which spreads items out with equal space between them?
--- right
`justify-content: space-between;`
--- wrong
`align-items: stretch;`
`justify-content: start;`
```

## `align-items`: line up the other way

`align-items` lines items up **across** the main direction. For a row, that's up and down:

| Value | Items |
| --- | --- |
| `stretch` (default) | stretch to fill the height |
| `flex-start` | line up at the top |
| `center` | line up through the middle |
| `flex-end` | line up at the bottom |

```html run
<style>
  .row { display: flex; align-items: center; height: 140px; background: #eee; gap: 8px; }
  .a { background: mediumseagreen; padding: 10px; }
  .b { background: gold; padding: 40px 10px; }
  .c { background: tomato; padding: 20px 10px; }
</style>
<div class="row">
  <div class="a">Short</div>
  <div class="b">Tall</div>
  <div class="c">Medium</div>
</div>
```

Try changing `center` to `flex-start` or `flex-end` in your head: the items would line up along the top or bottom instead.

```quiz
--- kind
choice
--- question
In a row, which lines items up in the middle, top to bottom?
--- right
`align-items: center;`
--- wrong
`justify-content: center;`
`text-align: center;`
```

```quiz
--- kind
choice
--- question
In a row, `justify-content` works along the row. What does `align-items` work along?
--- right
Across: up and down
--- wrong
Also along the row
Nothing
```

## Perfect centring

For years, centring something both ways was famously hard in CSS. With flexbox, it's three lines:

```html run
<style>
  .stage {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 200px;
    background: midnightblue;
  }
  .star { font-size: 48px; }
</style>
<div class="stage"><div class="star">⭐</div></div>
```

`justify-content: center` centres along the row, `align-items: center` centres up and down. The container needs a height bigger than the item, or there's nothing to centre in.

```try
--- lang
html
--- title
Dead centre
--- steps
1. Centre the `.badge` in the middle of `.box`, both ways, using flexbox.
--- starter
<style>
  .box { height: 200px; background: lavender; }
  .badge { background: purple; color: white; padding: 10px 20px; }

</style>
<div class="box"><div class="badge">Winner!</div></div>
--- tests
test("The box is a flex container", () => expect(getComputedStyle(find(".box")).display).toBe("flex"));
test("The badge is centred left to right", () => { const b = find(".box").getBoundingClientRect(), i = find(".badge").getBoundingClientRect(); check(Math.abs((i.left - b.left) - (b.right - i.right)) < 2, "Use justify-content: center;"); });
test("The badge is centred top to bottom", () => { const b = find(".box").getBoundingClientRect(), i = find(".badge").getBoundingClientRect(); check(Math.abs((i.top - b.top) - (b.bottom - i.bottom)) < 2, "Use align-items: center;"); });
--- hint
On `.box`: `display: flex; justify-content: center; align-items: center;`
--- solution
<style>
  .box { height: 200px; background: lavender; }
  .badge { background: purple; color: white; padding: 10px 20px; }
  .box {
    display: flex;
    justify-content: center;
    align-items: center;
  }
</style>
<div class="box"><div class="badge">Winner!</div></div>
```

```quiz
--- kind
choice
--- question
Which three lines centre a child in its parent, both ways?
--- right
`display: flex; justify-content: center; align-items: center;`
--- wrong
`text-align: center; margin: auto; float: center;`
`display: block; center: both;`
```

## When the direction is a column

In a column, everything swaps: `justify-content` works **up and down**, and `align-items` works **left and right**:

```html run
<style>
  .col {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: center;
    height: 220px;
    background: #eee;
  }
  .col div { background: teal; color: white; padding: 8px 16px; }
</style>
<div class="col">
  <div>Top</div>
  <div>Middle</div>
  <div>Bottom</div>
</div>
```

Remember: `justify-content` = **along** the direction; `align-items` = **across** it.

```quiz
--- kind
choice
--- question
With `flex-direction: column`, what does `justify-content: center` do?
--- right
Centres items up and down
--- wrong
Centres items left and right
Nothing
```

```quiz
--- kind
choice
--- question
In a column, which centres items left to right?
--- right
`align-items: center`
--- wrong
`justify-content: center`
`text-align: middle`
```

## Flexbox only affects children

`display: flex` arranges the parent's **direct children**, not grandchildren. If you want the things *inside* a child to line up too, make that child a flex container as well. Flex containers inside flex containers are completely normal.

```quiz
--- kind
choice
--- question
You put `display: flex` on a `<nav>`. Which elements line up?
--- right
Only its direct children
--- wrong
Every element on the page
Only the grandchildren
```

```quiz
--- kind
choice
--- question
A flex item has its own children. Are they flex items too?
--- right
No, not unless you give that item `display: flex` too
--- wrong
Yes, always
Only the first one
```

## Common mistakes

**1. Putting `display: flex` on the items.** It goes on the **parent**.

**2. Mixing up the two properties.** `justify-content` = along the main direction; `align-items` = across.

**3. `align-items` with no height.** If the container is only as tall as its items, there's nowhere to move them.

**4. Spelling the values.** It's `space-between`, `flex-start` and `center` (not `middle` or `centre`).

**5. Forgetting the direction swap.** In a column, `justify-content` moves things up and down.

```quiz
--- kind
choice
--- question
Why don't the items line up?
--- code
.item { display: flex; }
--- right
`display: flex` should go on the parent, not the items
--- wrong
Flex only works on images
`.item` needs an id
```

## Recap

- `display: flex` on a parent lines up its children.
- `flex-direction`: `row` (default) or `column`.
- `justify-content` places items **along** the direction (`center`, `space-between`…).
- `align-items` lines them up **across** it (`center`, `flex-start`…).
- `justify-content: center` + `align-items: center` = perfect centring.

```exercise
--- lang
html
--- title
Make a row
--- case
The cards stack on top of each other, but they should sit in a row. Make `.cards` a flex container.
--- steps
1. Make `.cards` a flex container.
--- starter
<style>
  .card { background: pink; padding: 20px; margin: 5px; }

</style>
<div class="cards">
  <div class="card">A</div>
  <div class="card">B</div>
  <div class="card">C</div>
</div>
--- tests
test("The cards sit in a row", () => { expect(getComputedStyle(find(".cards")).display).toBe("flex"); const t = findAll(".card").map((c) => c.getBoundingClientRect().top); check(t.every((v) => v === t[0]), "Put display: flex on .cards."); });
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
  <div class="card">C</div>
</div>
```

```exercise
--- lang
html
--- title
Fix the flex
--- case
The items still stack, because `display: flex` is on the items instead of their parent. Move it so the three items sit in a row.
--- prompt
The items still stack. `display: flex` is in the wrong place.
--- steps
1. Move it so the three items sit in a row.
--- starter
<style>
  .item { display: flex; background: gold; padding: 10px; margin: 4px; }
</style>
<div class="row">
  <div class="item">1</div>
  <div class="item">2</div>
  <div class="item">3</div>
</div>
--- tests
test("The row is a flex container", () => expect(getComputedStyle(find(".row")).display).toBe("flex"));
test("The items sit in a row", () => { const t = findAll(".item").map((c) => c.getBoundingClientRect().top); check(t.every((v) => v === t[0]), "display: flex goes on the parent, .row."); });
--- hint
Write `.row { display: flex; }`, and take it out of `.item`.
--- solution
<style>
  .row { display: flex; }
  .item { background: gold; padding: 10px; margin: 4px; }
</style>
<div class="row">
  <div class="item">1</div>
  <div class="item">2</div>
  <div class="item">3</div>
</div>
```

```exercise
--- lang
html
--- title
Stack them
--- case
A side menu stacks its links top to bottom. Make `.menu` a flex container that goes in a **column**.
--- steps
1. Make `.menu` a flex container that goes in a **column**.
--- starter
<style>
  .menu a { background: lavender; padding: 8px; margin: 2px; }

</style>
<nav class="menu">
  <a href="#">Home</a>
  <a href="#">Games</a>
  <a href="#">Help</a>
</nav>
--- tests
test("The menu is a column", () => { const s = getComputedStyle(find(".menu")); expect([s.display, s.flexDirection]).toEqual(["flex", "column"]); });
test("The links are stacked", () => { const t = findAll(".menu a").map((a) => a.getBoundingClientRect().top); check(t[1] > t[0] && t[2] > t[1], "Use flex-direction: column;"); });
--- hint
`display: flex; flex-direction: column;`
--- solution
<style>
  .menu a { background: lavender; padding: 8px; margin: 2px; }
  .menu {
    display: flex;
    flex-direction: column;
  }
</style>
<nav class="menu">
  <a href="#">Home</a>
  <a href="#">Games</a>
  <a href="#">Help</a>
</nav>
```

```exercise
--- lang
html
--- title
Header layout
--- case
A shop header has the logo on the left and the login button on the right. Make `header` a flex container and push them apart with `space-between`.
--- steps
1. Make `header` a flex container.
2. Push the logo to the left and the button to the right with `space-between`.
--- starter
<style>
  header { background: navy; color: white; padding: 10px; }

</style>
<header>
  <div class="logo">🤖 RoboShop</div>
  <button>Log in</button>
</header>
--- tests
test("The header uses space-between", () => { const s = getComputedStyle(find("header")); expect([s.display, s.justifyContent]).toEqual(["flex", "space-between"]); });
test("The button is on the right", () => { const h = find("header").getBoundingClientRect(), b = find("header button").getBoundingClientRect(); check(h.right - b.right < 15, "The button should be pushed to the right."); });
--- hint
`header { display: flex; justify-content: space-between; }`
--- solution
<style>
  header { background: navy; color: white; padding: 10px; }
  header {
    display: flex;
    justify-content: space-between;
  }
</style>
<header>
  <div class="logo">🤖 RoboShop</div>
  <button>Log in</button>
</header>
```

```exercise
--- lang
html
--- title
Middle of the row
--- case
Slideshow dots sit in the middle under the picture. Put the dots in the middle of `.dots`, left to right, with flexbox.
--- steps
1. Put the dots in the middle of `.dots` (left to right) with flexbox.
--- starter
<style>
  .dot { width: 20px; height: 20px; border-radius: 50%; background: teal; margin: 4px; }

</style>
<div class="dots">
  <div class="dot"></div>
  <div class="dot"></div>
  <div class="dot"></div>
</div>
--- tests
test("The dots are centred", () => { const s = getComputedStyle(find(".dots")); expect([s.display, s.justifyContent]).toEqual(["flex", "center"]); });
--- hint
`display: flex; justify-content: center;`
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
  <div class="dot"></div>
</div>
```

```exercise
--- lang
html
--- title
Line up the middles
--- case
The bell icon and the text don't line up. Make `.bar` a flex container and line them up through the middle with `align-items`.
--- steps
1. Make `.bar` a flex container, and line up the icon and the text through the middle with `align-items`.
--- starter
<style>
  .bar { background: #eee; padding: 10px; }
  .icon { font-size: 48px; }

</style>
<div class="bar">
  <div class="icon">🔔</div>
  <div>You have 3 new messages</div>
</div>
--- tests
test("The bar lines things up through the middle", () => { const s = getComputedStyle(find(".bar")); expect([s.display, s.alignItems]).toEqual(["flex", "center"]); });
--- hint
`align-items: center;`
--- solution
<style>
  .bar { background: #eee; padding: 10px; }
  .icon { font-size: 48px; }
  .bar {
    display: flex;
    align-items: center;
  }
</style>
<div class="bar">
  <div class="icon">🔔</div>
  <div>You have 3 new messages</div>
</div>
```

```exercise
--- lang
html
--- title
Fix the spelling
--- case
These two values are misspelled, so nothing is centred. Fix them so the box is centred both ways.
--- prompt
These two values are misspelled, so nothing happens.
--- steps
1. Fix them so the box is centred both ways.
--- starter
<style>
  .stage {
    display: flex;
    justify-content: centre;
    align-items: middle;
    height: 150px;
    background: midnightblue;
  }
</style>
<div class="stage"><div>⭐</div></div>
--- tests
test("The stage centres both ways", () => { const s = getComputedStyle(find(".stage")); expect([s.justifyContent, s.alignItems]).toEqual(["center", "center"]); });
--- hint
Both should be `center`.
--- solution
<style>
  .stage {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 150px;
    background: midnightblue;
  }
</style>
<div class="stage"><div>⭐</div></div>
```

```exercise
--- lang
html
--- title
Bottom of the box
--- case
Books should stand on the shelf, not hang from the top. Make `.shelf` a flex container with `align-items: flex-end;`.
--- steps
1. Make `.shelf` a flex container with `align-items: flex-end;`, so the books stand on the bottom.
--- starter
<style>
  .shelf { height: 150px; background: wheat; border-bottom: 6px solid saddlebrown; }
  .book { width: 30px; margin: 0 2px; }
  .a { height: 90px; background: crimson; }
  .b { height: 120px; background: navy; }
  .c { height: 70px; background: seagreen; }

</style>
<div class="shelf">
  <div class="book a"></div>
  <div class="book b"></div>
  <div class="book c"></div>
</div>
--- tests
test("The shelf is a flex container", () => expect(getComputedStyle(find(".shelf")).display).toBe("flex"));
test("The books stand on the bottom of the shelf", () => { const shelf = find(".shelf").getBoundingClientRect(); const bottoms = findAll(".book").map((b) => b.getBoundingClientRect().bottom); check(bottoms.every((v) => Math.abs(v - (shelf.bottom - 6)) < 1), "Use align-items: flex-end; so every book lines up at the bottom."); });
--- hint
`.shelf { display: flex; align-items: flex-end; }`
--- solution
<style>
  .shelf { height: 150px; background: wheat; border-bottom: 6px solid saddlebrown; }
  .book { width: 30px; margin: 0 2px; }
  .a { height: 90px; background: crimson; }
  .b { height: 120px; background: navy; }
  .c { height: 70px; background: seagreen; }
  .shelf {
    display: flex;
    align-items: flex-end;
  }
</style>
<div class="shelf">
  <div class="book a"></div>
  <div class="book b"></div>
  <div class="book c"></div>
</div>
```

```exercise
--- lang
html
--- title
Centre the login box
--- case
A login box should sit in the very middle of the screen. Make the `body` a flex container that fills the screen (`min-height: 100vh;` and `margin: 0;`), and centre `.login` both ways.
--- steps
1. Make the `body` a flex container that fills the screen (`min-height: 100vh;`, `margin: 0;`).
2. Centre `.login` in the middle of the screen both ways.
--- starter
<style>
  .login { background: white; padding: 20px; border-radius: 12px; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2); }

</style>
<div class="login">
  <h3>Welcome back</h3>
  <button>Log in</button>
</div>
--- tests
test("The body is a centring flex container", () => { const s = getComputedStyle(document.body); expect([s.display, s.justifyContent, s.alignItems]).toEqual(["flex", "center", "center"]); });
test("The body fills the screen", () => check(document.body.getBoundingClientRect().height >= window.innerHeight - 1, "Use min-height: 100vh; and margin: 0;"));
--- hint
`body { display: flex; justify-content: center; align-items: center; min-height: 100vh; margin: 0; }`
--- solution
<style>
  .login { background: white; padding: 20px; border-radius: 12px; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2); }
  body {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
    margin: 0;
  }
</style>
<div class="login">
  <h3>Welcome back</h3>
  <button>Log in</button>
</div>
```

```exercise
--- lang
html
--- title
Challenge: a game header
--- case
Build a game header. `header` is a flex row with `space-between` and `align-items: center`, a `navy` background, `white` text and `10px 20px` padding. `.stats`, inside the header, is also a flex container with its items centred, and each `.stat` has `margin-left: 15px;`.
--- steps
1. `header`: a flex row with `space-between` and `align-items: center`, `navy` background, `white` text, `10px 20px` padding.
2. `.stats`: also a flex container (inside the header), with its items centred.
3. `.stat`: `margin-left: 15px;`.
--- starter
<style>

</style>
<header>
  <h2>🚀 Space Run</h2>
  <div class="stats">
    <span class="stat">❤️ 3</span>
    <span class="stat">⭐ 120</span>
    <button class="stat">Pause</button>
  </div>
</header>
--- tests
test("The header is a navy flex row", () => { const s = getComputedStyle(find("header")); expect([s.display, s.justifyContent, s.alignItems, s.backgroundColor, s.color]).toEqual(["flex", "space-between", "center", "rgb(0, 0, 128)", "rgb(255, 255, 255)"]); });
test("The header has 10px 20px padding", () => { const s = getComputedStyle(find("header")); expect([s.paddingTop, s.paddingLeft]).toEqual(["10px", "20px"]); });
test("The stats are a flex container, centred", () => { const s = getComputedStyle(find(".stats")); expect([s.display, s.alignItems]).toEqual(["flex", "center"]); });
test("Each stat has a 15px left margin", () => expect(getComputedStyle(find(".stat")).marginLeft).toBe("15px"));
--- hint
A flex container can sit inside another. Three rules: `header`, `.stats` and `.stat`.
--- solution
<style>
  header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: navy;
    color: white;
    padding: 10px 20px;
  }
  .stats {
    display: flex;
    align-items: center;
  }
  .stat { margin-left: 15px; }
</style>
<header>
  <h2>🚀 Space Run</h2>
  <div class="stats">
    <span class="stat">❤️ 3</span>
    <span class="stat">⭐ 120</span>
    <button class="stat">Pause</button>
  </div>
</header>
```
