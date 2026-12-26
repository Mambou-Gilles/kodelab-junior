---
number: 12
title: CSS Grid
tagline: Build 2D layouts with rows and columns.
status: full
minutes: 50
---

The card shows the robot pointing at a neat 3 × 3 board of coloured squares, setting up three columns, splitting a bar into equal `1fr` parts, and measuring the gaps with a ruler. Flexbox lines things up in **one** direction: a row **or** a column. **Grid** works in **two** directions at once: rows **and** columns, like a chessboard or a spreadsheet. Photo galleries, dashboards and whole page layouts are made with grid.

## `display: grid`

Like flexbox, grid goes on the **parent**. On its own, `display: grid` doesn't change much: you need to say what the columns are.

```html run
<style>
  .board { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 10px; }
  .board div { background: mediumaquamarine; padding: 20px; text-align: center; }
</style>
<div class="board">
  <div>1</div><div>2</div><div>3</div>
  <div>4</div><div>5</div><div>6</div>
  <div>7</div><div>8</div><div>9</div>
</div>
```

The children fill the grid **in order**, left to right, then onto the next row, like writing words on lined paper. You didn't need to say anything about rows: grid makes as many as it needs.

```quiz
--- kind
choice
--- question
Which turns a box into a grid?
--- right
`display: grid;`
--- wrong
`display: table;`
`grid: on;`
```

```quiz
--- kind
choice
--- question
Where do you write `display: grid`?
--- right
On the parent box
--- wrong
On every child
On the `<head>`
```

## `grid-template-columns`

```video
--- src
css-grid.mp4
--- title
Grid lays boxes out in rows and columns
--- length
1 min 24 s
```

`grid-template-columns` sets **how many** columns there are and **how wide** each one is. One value per column:

```html run
<style>
  .grid { display: grid; gap: 6px; margin-bottom: 12px; }
  .grid div { background: gold; padding: 10px; }
  .a { grid-template-columns: 100px 100px; }
  .b { grid-template-columns: 200px 80px 150px; }
</style>
<div class="grid a"><div>100</div><div>100</div><div>100</div><div>100</div></div>
<div class="grid b"><div>200</div><div>80</div><div>150</div></div>
```

Fixed sizes like `px` are fine, but they don't stretch. That's where the `fr` unit comes in.

```quiz
--- kind
choice
--- question
Which makes three equal columns?
--- right
`grid-template-columns: 1fr 1fr 1fr;`
--- wrong
`grid-columns: 3;`
`columns: equal;`
```

```quiz
--- kind
choice
--- question
What does `grid-template-columns: 200px 1fr;` make?
--- right
A 200px column, and one that takes the rest
--- wrong
Two columns of 200px
200 columns
```

## The `fr` unit

`fr` means a **fraction** of the free space. `1fr 1fr 1fr` splits the space into 3 equal columns. `2fr 1fr` gives the first column twice as much:

```html run
<style>
  .grid { display: grid; gap: 6px; margin-bottom: 12px; }
  .grid div { background: plum; padding: 10px; }
  .equal { grid-template-columns: 1fr 1fr 1fr; }
  .wide { grid-template-columns: 2fr 1fr; }
  .mix { grid-template-columns: 150px 1fr; }
</style>
<div class="grid equal"><div>1fr</div><div>1fr</div><div>1fr</div></div>
<div class="grid wide"><div>2fr</div><div>1fr</div></div>
<div class="grid mix"><div>150px</div><div>1fr: the rest</div></div>
```

You can mix units: `150px 1fr` is a fixed sidebar with a main area that takes everything else.

Writing `1fr` many times gets boring, so there's a shortcut: `repeat(4, 1fr)` means `1fr 1fr 1fr 1fr`.

```quiz
--- kind
choice
--- question
What does `fr` mean?
--- right
A fraction (share) of the free space
--- wrong
A French font
A fixed row
```

```quiz
--- kind
choice
--- question
`grid-template-columns: 2fr 1fr;` Which column is wider?
--- right
The first: it gets 2 shares
--- wrong
The second
They're the same
```

## `gap`

`gap` puts space between the rows **and** the columns. You can also set them separately with `row-gap` and `column-gap`.

This is the card's example: a gallery with three equal columns and a 10px gap:

```html run
<style>
  .gallery {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 10px;
  }
  .gallery img { width: 100%; height: 90px; object-fit: cover; border-radius: 8px; }
</style>
<div class="gallery">
  <img src="cat.jpg" alt="Cat">
  <img src="dog.png" alt="Dog">
  <img src="boat.jpg" alt="Boat">
  <img src="robot.png" alt="Robot">
  <img src="me.png" alt="Me">
  <img src="logo.png" alt="Logo">
</div>
```

`object-fit: cover` makes each picture fill its box neatly without stretching, cropping the edges if needed.

```try
--- lang
html
--- title
A 2-column grid
--- steps
1. Make `.grid` a grid with **two equal** columns and a `12px` gap.
--- starter
<style>
  .grid div { background: lightblue; padding: 15px; }

</style>
<div class="grid">
  <div>A</div><div>B</div><div>C</div><div>D</div>
</div>
--- tests
test("The grid has two equal columns", () => { const s = getComputedStyle(find(".grid")); expect(s.display).toBe("grid"); const cols = s.gridTemplateColumns.split(" "); expect(cols.length).toBe(2); check(cols[0] === cols[1], "Use 1fr 1fr for equal columns."); });
test("The gap is 12px", () => expect(getComputedStyle(find(".grid")).columnGap).toBe("12px"));
test("C starts a new row", () => { const [a, , c] = findAll(".grid div").map((d) => d.getBoundingClientRect()); check(c.top > a.top && Math.round(c.left) === Math.round(a.left), "With two columns, the third box goes under the first."); });
--- hint
`display: grid; grid-template-columns: 1fr 1fr; gap: 12px;`
--- solution
<style>
  .grid div { background: lightblue; padding: 15px; }
  .grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
  }
</style>
<div class="grid">
  <div>A</div><div>B</div><div>C</div><div>D</div>
</div>
```

```quiz
--- kind
choice
--- question
Which adds space between grid cells?
--- right
`gap`
--- wrong
`margin-grid`
`cell-space`
```

## Rows

You usually let grid make rows automatically. But you can set their heights too, with `grid-template-rows`:

```html run
<style>
  .grid { display: grid; grid-template-columns: 1fr 1fr; grid-template-rows: 60px 120px; gap: 6px; }
  .grid div { background: lightsalmon; padding: 6px; }
</style>
<div class="grid"><div>60px row</div><div>60px row</div><div>120px row</div><div>120px row</div></div>
```

```quiz
--- kind
choice
--- question
Which sets the heights of the rows?
--- right
`grid-template-rows`
--- wrong
`grid-template-columns`
`row-height`
```

```quiz
--- kind
choice
--- question
Do you have to set rows for a grid to work?
--- right
No: new rows are made automatically as needed
--- wrong
Yes, always
Only for pictures
```

## Spanning more than one cell

A child can stretch across several columns with `grid-column: span 2`, or several rows with `grid-row: span 2`. It's how you make a "featured" box that's bigger than the others:

```html run
<style>
  .news { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
  .news div { background: lightsteelblue; padding: 15px; }
  .news .big { grid-column: span 2; background: steelblue; color: white; }
</style>
<div class="news">
  <div class="big">Top story (2 columns wide)</div>
  <div>Story 2</div>
  <div>Story 3</div>
  <div>Story 4</div>
  <div>Story 5</div>
</div>
```

```try
--- lang
html
--- title
Featured photo
--- steps
1. Make `.wall` a grid with `repeat(3, 1fr)` columns and an `8px` gap.
2. Make `.featured` span **2** columns.
--- starter
<style>
  .wall div { background: wheat; padding: 20px; }
  .wall .featured { background: goldenrod; }

</style>
<div class="wall">
  <div class="featured">⭐ Featured</div>
  <div>2</div><div>3</div><div>4</div><div>5</div>
</div>
--- tests
test("The wall has 3 columns", () => { const s = getComputedStyle(find(".wall")); expect(s.display).toBe("grid"); expect(s.gridTemplateColumns.split(" ").length).toBe(3); });
test("The featured box spans 2 columns", () => { const f = find(".featured").getBoundingClientRect(), o = findAll(".wall div")[1].getBoundingClientRect(); check(f.width > o.width * 1.8, "Use grid-column: span 2;"); });
--- hint
`.featured { grid-column: span 2; }`
--- solution
<style>
  .wall div { background: wheat; padding: 20px; }
  .wall .featured { background: goldenrod; }
  .wall {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 8px;
  }
  .wall .featured { grid-column: span 2; }
</style>
<div class="wall">
  <div class="featured">⭐ Featured</div>
  <div>2</div><div>3</div><div>4</div><div>5</div>
</div>
```

```quiz
--- kind
fill
--- question
Fill in the gap so the box is 2 columns wide.
--- code
.big { grid-column: span ___; }
--- right
`2`
--- wrong
`two`
`2fr`
```

## A whole page layout

Grid is great for the shape of a whole page: a header across the top, a sidebar and main area, and a footer:

```html run
<style>
  .page {
    display: grid;
    grid-template-columns: 150px 1fr;
    gap: 8px;
  }
  .page > * { padding: 12px; }
  header, footer { grid-column: span 2; background: #1d2433; color: white; }
  aside { background: lavender; }
  main { background: #f4f4f4; min-height: 100px; }
</style>
<div class="page">
  <header>Header</header>
  <aside>Sidebar</aside>
  <main>Main content</main>
  <footer>Footer</footer>
</div>
```

```quiz
--- kind
choice
--- question
Which property lets you name areas like "header" and "sidebar"?
--- right
`grid-template-areas`
--- wrong
`grid-names`
`area-template`
```

```quiz
--- kind
choice
--- question
How does a child pick its named area?
--- right
`grid-area: header;`
--- wrong
`area: header;`
`name: header;`
```

## Grid or flexbox?

| Use | When |
| --- | --- |
| **Flexbox** | one line of things: a menu, a toolbar, buttons, items in a card |
| **Grid** | rows **and** columns: galleries, dashboards, whole page layouts |

They work great together: a grid for the page, and flexbox inside each part.

```quiz
--- kind
choice
--- question
Which is usually best for a row of buttons in a menu?
--- right
Flexbox
--- wrong
Grid
Tables
```

```quiz
--- kind
choice
--- question
Which is usually best for a photo gallery in rows **and** columns?
--- right
Grid
--- wrong
Flexbox
`display: inline`
```

## Responsive grids without media queries

Here's a famous trick. It fits as many columns as possible, each at least 120px wide, and wraps automatically on smaller screens:

```html run
<style>
  .auto {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
    gap: 10px;
  }
  .auto div { background: lightgreen; padding: 20px; }
</style>
<div class="auto">
  <div>1</div><div>2</div><div>3</div><div>4</div><div>5</div><div>6</div>
</div>
```

`minmax(120px, 1fr)` means "at least 120px, but share the extra space". Try making the window narrower: the columns drop from 6 to fewer, all by themselves.

```quiz
--- kind
choice
--- question
What does `repeat(auto-fill, minmax(200px, 1fr))` do?
--- right
Fits as many 200px+ columns as there is room for
--- wrong
Makes exactly 200 columns
Hides small columns
```

```quiz
--- kind
choice
--- question
Why is that pattern handy?
--- right
The grid adjusts to any screen without media queries
--- wrong
It makes the page load faster
It makes text bigger
```

## Common mistakes

**1. `grid-template-column` (no s).** It's `grid-template-columns`, plural.

**2. Commas between values.** `1fr, 1fr` is wrong. Use spaces: `1fr 1fr`.

**3. Putting `display: grid` on the children.** It goes on the **parent**.

**4. Forgetting `gap` exists.** Don't use margins for spacing grid cells.

**5. Using grid for a simple row.** Flexbox is often simpler for one line of items.

```quiz
--- kind
choice
--- question
Why is everything still in one column?
--- code
.gallery { grid-template-columns: 1fr 1fr; }
--- right
`display: grid` is missing
--- wrong
`1fr` is wrong
Galleries can't be grids
```

## Recap

- `display: grid` on a parent arranges its children in rows and columns.
- `grid-template-columns: 1fr 1fr 1fr;` sets the columns; `repeat(3, 1fr)` is a shortcut.
- `fr` is a fraction of the free space.
- `gap` spaces rows and columns.
- `grid-column: span 2` makes an item cover two columns.
- `repeat(auto-fit, minmax(120px, 1fr))` makes a grid that adjusts to the screen.

```exercise
--- lang
html
--- title
Turn on grid
--- case
A photo wall needs three equal columns. Make `.grid` a grid with `1fr 1fr 1fr` columns.
--- steps
1. Make `.grid` a grid with three equal columns: `1fr 1fr 1fr`.
--- starter
<style>
  .grid div { background: gold; padding: 15px; }

</style>
<div class="grid">
  <div>1</div><div>2</div><div>3</div>
</div>
--- tests
test("The grid has three equal columns", () => { const s = getComputedStyle(find(".grid")); expect(s.display).toBe("grid"); const cols = s.gridTemplateColumns.split(" "); expect(cols.length).toBe(3); check(cols[0] === cols[1] && cols[1] === cols[2], "Use 1fr 1fr 1fr."); });
--- hint
`display: grid; grid-template-columns: 1fr 1fr 1fr;`
--- solution
<style>
  .grid div { background: gold; padding: 15px; }
  .grid {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
  }
</style>
<div class="grid">
  <div>1</div><div>2</div><div>3</div>
</div>
```

```exercise
--- lang
html
--- title
Fix the columns
--- case
This grid should have 2 columns, but there's a typo and the wrong separator in its columns line. Fix it.
--- prompt
This grid should have 2 columns, but it has a typo and the wrong separator.
--- steps
1. Fix it.
--- starter
<style>
  .grid { display: grid; grid-template-column: 1fr, 1fr; gap: 10px; }
  .grid div { background: lightblue; padding: 10px; }
</style>
<div class="grid"><div>A</div><div>B</div><div>C</div><div>D</div></div>
--- tests
test("The grid has 2 columns", () => expect(getComputedStyle(find(".grid")).gridTemplateColumns.split(" ").length).toBe(2));
--- hint
`grid-template-columns: 1fr 1fr;` (with an s, and no comma)
--- solution
<style>
  .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
  .grid div { background: lightblue; padding: 10px; }
</style>
<div class="grid"><div>A</div><div>B</div><div>C</div><div>D</div></div>
```

```exercise
--- lang
html
--- title
Use repeat
--- case
An app shows icons in neat rows of 4. Make `.icons` a grid with **4** equal columns using `repeat()`, and a `5px` gap.
--- steps
1. Make `.icons` a grid with **4** equal columns, using `repeat()`.
2. Add a `5px` gap.
--- starter
<style>
  .icons div { background: lavender; padding: 10px; text-align: center; }

</style>
<div class="icons">
  <div>🎮</div><div>🎨</div><div>🎵</div><div>📚</div>
  <div>⚽</div><div>🚀</div><div>🧩</div><div>🍕</div>
</div>
--- tests
test("There are 4 columns", () => { const s = getComputedStyle(find(".icons")); expect(s.display).toBe("grid"); expect(s.gridTemplateColumns.split(" ").length).toBe(4); });
test("You used repeat()", () => check(/repeat\(\s*4\s*,\s*1fr\s*\)/.test(source()), "Write repeat(4, 1fr)"));
test("The gap is 5px", () => expect(getComputedStyle(find(".icons")).columnGap).toBe("5px"));
--- hint
`grid-template-columns: repeat(4, 1fr);`
--- solution
<style>
  .icons div { background: lavender; padding: 10px; text-align: center; }
  .icons {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 5px;
  }
</style>
<div class="icons">
  <div>🎮</div><div>🎨</div><div>🎵</div><div>📚</div>
  <div>⚽</div><div>🚀</div><div>🧩</div><div>🍕</div>
</div>
```

```exercise
--- lang
html
--- title
Wide and narrow
--- case
The first column should be **twice** as wide as the second. Make `.layout` a grid that does that.
--- steps
1. Make `.layout` a grid where the first column is **twice** as wide as the second.
--- starter
<style>
  .layout { width: 300px; }
  .layout div { background: skyblue; }

</style>
<div class="layout">
  <div>Main</div>
  <div>Side</div>
</div>
--- tests
test("The first column is twice as wide", () => { const [a, b] = findAll(".layout div").map((d) => Math.round(d.getBoundingClientRect().width)); expect([a, b]).toEqual([200, 100]); });
--- hint
`grid-template-columns: 2fr 1fr;`
--- solution
<style>
  .layout { width: 300px; }
  .layout div { background: skyblue; }
  .layout {
    display: grid;
    grid-template-columns: 2fr 1fr;
  }
</style>
<div class="layout">
  <div>Main</div>
  <div>Side</div>
</div>
```

```exercise
--- lang
html
--- title
Sidebar and main
--- case
A page has a narrow sidebar and a wide main part. Make `.page` a grid with a `120px` column and a `1fr` column, and a `10px` gap.
--- steps
1. Make `.page` a grid with a `120px` column and a `1fr` column, and a `10px` gap.
--- starter
<style>
  aside { background: lavender; }
  main { background: #f4f4f4; }

</style>
<div class="page">
  <aside>Menu</aside>
  <main>Content</main>
</div>
--- tests
test("The sidebar is 120px", () => expect(find("aside").getBoundingClientRect().width).toBe(120));
test("The main area fills the rest", () => { const p = find(".page").getBoundingClientRect(), m = find("main").getBoundingClientRect(); check(Math.round(m.right) === Math.round(p.right), "Use 1fr for the second column."); });
test("The gap is 10px", () => expect(getComputedStyle(find(".page")).columnGap).toBe("10px"));
--- hint
`grid-template-columns: 120px 1fr;`
--- solution
<style>
  aside { background: lavender; }
  main { background: #f4f4f4; }
  .page {
    display: grid;
    grid-template-columns: 120px 1fr;
    gap: 10px;
  }
</style>
<div class="page">
  <aside>Menu</aside>
  <main>Content</main>
</div>
```

```exercise
--- lang
html
--- title
Photo gallery
--- case
Build the gallery from the card: `.gallery` is a 3-column grid with a `10px` gap, and the images fill their cells with `width: 100%`, `height: 80px` and `object-fit: cover`.
--- steps
1. Make `.gallery` a 3-column grid with a `10px` gap (the card's example).
2. Make the images fill their cells: `width: 100%`, `height: 80px`, `object-fit: cover`.
--- starter
<style>

</style>
<div class="gallery">
  <img src="cat.jpg" alt="Cat">
  <img src="dog.png" alt="Dog">
  <img src="boat.jpg" alt="Boat">
</div>
--- tests
test("The gallery has 3 columns and a 10px gap", () => { const s = getComputedStyle(find(".gallery")); expect([s.display, s.gridTemplateColumns.split(" ").length, s.columnGap]).toEqual(["grid", 3, "10px"]); });
test("The images fill their cells", () => { const s = getComputedStyle(find(".gallery img")); expect([s.height, s.objectFit]).toEqual(["80px", "cover"]); check(cssRule(".gallery img") && cssRule(".gallery img").width === "100%", "Use width: 100%;"); });
--- hint
Two rules: `.gallery` and `.gallery img`.
--- solution
<style>
  .gallery {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 10px;
  }
  .gallery img {
    width: 100%;
    height: 80px;
    object-fit: cover;
  }
</style>
<div class="gallery">
  <img src="cat.jpg" alt="Cat">
  <img src="dog.png" alt="Dog">
  <img src="boat.jpg" alt="Boat">
</div>
```

```exercise
--- lang
html
--- title
Row heights
--- case
A grid needs a short top row and a taller second row. Give `.grid` two rows: `50px` and `100px` tall.
--- steps
1. Give `.grid` two rows: the first `50px` tall, the second `100px` tall.
--- starter
<style>
  .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 5px; }
  .grid div { background: lightsalmon; }

</style>
<div class="grid"><div>1</div><div>2</div><div>3</div><div>4</div></div>
--- tests
test("The rows are 50px and 100px", () => { const d = findAll(".grid div").map((e) => Math.round(e.getBoundingClientRect().height)); expect([d[0], d[2]]).toEqual([50, 100]); });
--- hint
`grid-template-rows: 50px 100px;`
--- solution
<style>
  .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 5px; }
  .grid div { background: lightsalmon; }
  .grid { grid-template-rows: 50px 100px; }
</style>
<div class="grid"><div>1</div><div>2</div><div>3</div><div>4</div></div>
```

```exercise
--- lang
html
--- title
Banner across the top
--- case
A banner should stretch across the top of the grid. Make `.banner` span all **3** columns.
--- steps
1. Make the `.banner` span all **3** columns of the grid.
--- starter
<style>
  .board { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; }
  .board div { background: lightgreen; padding: 10px; }
  .banner { background: seagreen; color: white; }

</style>
<div class="board">
  <div class="banner">🏆 Leaderboard</div>
  <div>Ana</div><div>Ben</div><div>Cleo</div>
</div>
--- tests
test("The banner is as wide as the whole board", () => expect(Math.round(find(".banner").getBoundingClientRect().width)).toBe(Math.round(find(".board").getBoundingClientRect().width)));
--- hint
`.banner { grid-column: span 3; }`
--- solution
<style>
  .board { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; }
  .board div { background: lightgreen; padding: 10px; }
  .banner { background: seagreen; color: white; }
  .banner { grid-column: span 3; }
</style>
<div class="board">
  <div class="banner">🏆 Leaderboard</div>
  <div>Ana</div><div>Ben</div><div>Cleo</div>
</div>
```

```exercise
--- lang
html
--- title
Auto-fit cards
--- case
Cards should fit as many in a row as there's room for. Make `.cards` a grid with `repeat(auto-fit, minmax(100px, 1fr))` columns and a `10px` gap.
--- steps
1. Make `.cards` a grid with `repeat(auto-fit, minmax(100px, 1fr))` columns and a `10px` gap.
--- starter
<style>
  .cards div { background: lightblue; padding: 20px; }

</style>
<div class="cards">
  <div>1</div><div>2</div><div>3</div><div>4</div><div>5</div>
</div>
--- tests
test("The cards are an auto-fit grid", () => { expect(getComputedStyle(find(".cards")).display).toBe("grid"); check(/repeat\(\s*auto-fit\s*,\s*minmax\(\s*100px\s*,\s*1fr\s*\)\s*\)/.test(source()), "Write repeat(auto-fit, minmax(100px, 1fr))"); });
test("Every card is at least 100px wide", () => check(findAll(".cards div").every((d) => d.getBoundingClientRect().width >= 100), "minmax(100px, 1fr) keeps them at least 100px."));
test("The gap is 10px", () => expect(getComputedStyle(find(".cards")).columnGap).toBe("10px"));
--- hint
Copy the auto-fit example, with `100px`.
--- solution
<style>
  .cards div { background: lightblue; padding: 20px; }
  .cards {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
    gap: 10px;
  }
</style>
<div class="cards">
  <div>1</div><div>2</div><div>3</div><div>4</div><div>5</div>
</div>
```

```exercise
--- lang
html
--- title
Challenge: page layout
--- case
Lay out a whole page with grid. `.page` has the columns `150px 1fr` and a `8px` gap, and `header` and `footer` each span **2** columns. Keep the colours that are already there.
--- steps
1. `.page`: a grid with columns `150px 1fr` and a `8px` gap.
2. `header` and `footer`: span **2** columns.
3. Keep the colours that are already there.
--- starter
<style>
  header, footer { background: #1d2433; color: white; padding: 10px; }
  aside { background: lavender; padding: 10px; }
  main { background: #f4f4f4; padding: 10px; min-height: 80px; }

</style>
<div class="page">
  <header>🤖 My Robot Blog</header>
  <aside>Posts</aside>
  <main>Today I built a robot arm!</main>
  <footer>Made with CSS Grid</footer>
</div>
--- tests
test("The page is a 150px + 1fr grid with an 8px gap", () => { const s = getComputedStyle(find(".page")); expect([s.display, s.columnGap]).toEqual(["grid", "8px"]); expect(find("aside").getBoundingClientRect().width).toBe(150); });
test("The header and footer cover the full width", () => { const w = Math.round(find(".page").getBoundingClientRect().width); expect([Math.round(find("header").getBoundingClientRect().width), Math.round(find("footer").getBoundingClientRect().width)]).toEqual([w, w]); });
test("The sidebar and main are side by side", () => check(Math.round(find("aside").getBoundingClientRect().top) === Math.round(find("main").getBoundingClientRect().top), "The aside and main should be on the same row."));
--- hint
`header, footer { grid-column: span 2; }`
--- solution
<style>
  header, footer { background: #1d2433; color: white; padding: 10px; }
  aside { background: lavender; padding: 10px; }
  main { background: #f4f4f4; padding: 10px; min-height: 80px; }
  * { box-sizing: border-box; }
  .page {
    display: grid;
    grid-template-columns: 150px 1fr;
    gap: 8px;
  }
  header, footer { grid-column: span 2; }
</style>
<div class="page">
  <header>🤖 My Robot Blog</header>
  <aside>Posts</aside>
  <main>Today I built a robot arm!</main>
  <footer>Made with CSS Grid</footer>
</div>
```
