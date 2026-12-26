---
number: 12
title: CSS Grid
tagline: Rows and columns, like a game board!
status: full
minutes: 15
---

**Grid** puts boxes in rows **and** columns, like a game board.

## Make a grid

```video
--- src
css-grid.mp4
--- title
Grid lays boxes out in rows and columns
--- length
1 min 24 s
```

```html run
<style>
  .board { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 10px; }
  .board div { background: mediumaquamarine; padding: 20px; text-align: center; }
</style>
<div class="board">
  <div>1</div><div>2</div><div>3</div>
  <div>4</div><div>5</div><div>6</div>
</div>
```

| Code | Job |
| --- | --- |
| `display: grid;` | turn on grid (on the parent) |
| `grid-template-columns: 1fr 1fr 1fr;` | 3 equal columns |
| `gap: 10px;` | space between boxes |

`1fr` means "one equal part".

```try
--- lang
html
--- title
Two columns
--- steps
1. Type `.grid { display: grid; grid-template-columns: 1fr 1fr; }`
--- starter
<style>
  .grid div { background: lightblue; padding: 15px; }

</style>
<div class="grid">
  <div>A</div><div>B</div><div>C</div><div>D</div>
</div>
--- tests
test("The grid has 2 columns", () => { const s = getComputedStyle(find(".grid")); expect(s.display).toBe("grid"); expect(s.gridTemplateColumns.split(" ").length).toBe(2); });
--- hint
Type it on the empty line.
--- solution
<style>
  .grid div { background: lightblue; padding: 15px; }
  .grid { display: grid; grid-template-columns: 1fr 1fr; }
</style>
<div class="grid">
  <div>A</div><div>B</div><div>C</div><div>D</div>
</div>
```

```quiz
--- kind
choice
--- question
Which makes 3 equal columns?
--- right
`grid-template-columns: 1fr 1fr 1fr;`
--- wrong
`columns: 3 please;`
`grid: 3;`
```

## Add a gap

```try
--- lang
html
--- title
Spaced grid
--- steps
1. Type `.grid { gap: 15px; }`
--- starter
<style>
  .grid { display: grid; grid-template-columns: 1fr 1fr 1fr; }
  .grid div { background: gold; padding: 15px; }

</style>
<div class="grid">
  <div>1</div><div>2</div><div>3</div>
  <div>4</div><div>5</div><div>6</div>
</div>
--- tests
test("The gap is 15px", () => expect(getComputedStyle(find(".grid")).columnGap).toBe("15px"));
--- hint
Type it on the empty line.
--- solution
<style>
  .grid { display: grid; grid-template-columns: 1fr 1fr 1fr; }
  .grid div { background: gold; padding: 15px; }
  .grid { gap: 15px; }
</style>
<div class="grid">
  <div>1</div><div>2</div><div>3</div>
  <div>4</div><div>5</div><div>6</div>
</div>
```

```quiz
--- kind
choice
--- question
Which adds space between the grid boxes?
--- right
`gap`
--- wrong
`margin-box`
`space`
```

## A big box

`grid-column: span 2;` makes a box 2 columns wide!

```html run
<style>
  .news { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 8px; }
  .news div { background: lightsteelblue; padding: 15px; }
  .big { grid-column: span 2; }
</style>
<div class="news">
  <div class="big">Big story!</div>
  <div>2</div><div>3</div><div>4</div><div>5</div>
</div>
```

```quiz
--- kind
choice
--- question
Which makes a box 2 columns wide?
--- right
`grid-column: span 2;`
--- wrong
`width: 2 boxes;`
`big: 2;`
```

```quiz
--- kind
choice
--- question
Does `span 2` make the box wider or taller?
--- right
Wider (with `grid-column`)
--- wrong
Taller
Smaller
```

## What you learned

- `display: grid;` makes a grid.
- `grid-template-columns` sets the columns.
- `1fr` = one equal part. `gap` = space.

```exercise
--- lang
html
--- title
Three columns
--- case
Make a photo wall with three columns: `.grid` is a grid with `1fr 1fr 1fr` columns.
--- steps
1. Make `.grid` a grid with `1fr 1fr 1fr` columns.
--- starter
<style>
  .grid div { background: gold; padding: 15px; }

</style>
<div class="grid"><div>1</div><div>2</div><div>3</div></div>
--- tests
test("The grid has 3 columns", () => { const s = getComputedStyle(find(".grid")); expect(s.display).toBe("grid"); expect(s.gridTemplateColumns.split(" ").length).toBe(3); });
--- hint
`.grid { display: grid; grid-template-columns: 1fr 1fr 1fr; }`
--- solution
<style>
  .grid div { background: gold; padding: 15px; }
  .grid {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
  }
</style>
<div class="grid"><div>1</div><div>2</div><div>3</div></div>
```

```exercise
--- lang
html
--- title
Fix the comma
--- case
The grid doesn't work: columns are split by spaces, not commas. Make it `1fr 1fr`.
--- steps
1. Remove the comma: `1fr 1fr`.
--- starter
<style>
  .grid { display: grid; grid-template-columns: 1fr, 1fr; }
  .grid div { background: lightblue; padding: 10px; }
</style>
<div class="grid"><div>A</div><div>B</div></div>
--- tests
test("The grid has 2 columns", () => expect(getComputedStyle(find(".grid")).gridTemplateColumns.split(" ").length).toBe(2));
--- hint
Use a space, not a comma.
--- solution
<style>
  .grid { display: grid; grid-template-columns: 1fr 1fr; }
  .grid div { background: lightblue; padding: 10px; }
</style>
<div class="grid"><div>A</div><div>B</div></div>
```

```exercise
--- lang
html
--- title
Add space
--- case
Add space between the boxes: give `.grid` a `10px` gap.
--- steps
1. Give `.grid` a `10px` gap.
--- starter
<style>
  .grid { display: grid; grid-template-columns: 1fr 1fr; }
  .grid div { background: pink; padding: 10px; }

</style>
<div class="grid"><div>1</div><div>2</div><div>3</div><div>4</div></div>
--- tests
test("The gap is 10px", () => expect(getComputedStyle(find(".grid")).columnGap).toBe("10px"));
--- hint
`.grid { gap: 10px; }`
--- solution
<style>
  .grid { display: grid; grid-template-columns: 1fr 1fr; }
  .grid div { background: pink; padding: 10px; }
  .grid { gap: 10px; }
</style>
<div class="grid"><div>1</div><div>2</div><div>3</div><div>4</div></div>
```

```exercise
--- lang
html
--- title
Four columns
--- case
Show icons four in a row: `.icons` is a grid with `1fr 1fr 1fr 1fr` columns.
--- steps
1. Make `.icons` a grid with `1fr 1fr 1fr 1fr` columns.
--- starter
<style>
  .icons div { background: lavender; padding: 10px; text-align: center; }

</style>
<div class="icons"><div>🎮</div><div>🎨</div><div>🎵</div><div>📚</div></div>
--- tests
test("There are 4 columns", () => { const s = getComputedStyle(find(".icons")); expect(s.display).toBe("grid"); expect(s.gridTemplateColumns.split(" ").length).toBe(4); });
--- hint
Four `1fr`s with spaces between them.
--- solution
<style>
  .icons div { background: lavender; padding: 10px; text-align: center; }
  .icons {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr 1fr;
  }
</style>
<div class="icons"><div>🎮</div><div>🎨</div><div>🎵</div><div>📚</div></div>
```

```exercise
--- lang
html
--- title
Big banner
--- case
Stretch the banner across the top: give `.banner` `grid-column: span 3;`.
--- steps
1. Make `.banner` span 3 columns: `grid-column: span 3;`.
--- starter
<style>
  .board { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 6px; }
  .board div { background: lightgreen; padding: 10px; }

</style>
<div class="board">
  <div class="banner">🏆 Leaderboard</div>
  <div>Ana</div><div>Ben</div><div>Cleo</div>
</div>
--- tests
test("The banner is as wide as the board", () => expect(Math.round(find(".banner").getBoundingClientRect().width)).toBe(Math.round(find(".board").getBoundingClientRect().width)));
--- hint
`.banner { grid-column: span 3; }`
--- solution
<style>
  .board { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 6px; }
  .board div { background: lightgreen; padding: 10px; }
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
Challenge: photo gallery
--- case
Build a photo gallery: `.gallery` is a grid with `1fr 1fr 1fr` columns and a `10px` gap, and the images are `width: 100%;`.
--- steps
1. Make `.gallery` a grid with `1fr 1fr 1fr` columns and a `10px` gap.
2. Make the images `width: 100%;`.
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
test("The images are 100% wide", () => check(cssRule(".gallery img") && cssRule(".gallery img").width === "100%", "Use .gallery img { width: 100%; }"));
--- hint
It's the card's example, plus a rule for `.gallery img`.
--- solution
<style>
  .gallery {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 10px;
  }
  .gallery img { width: 100%; }
</style>
<div class="gallery">
  <img src="cat.jpg" alt="Cat">
  <img src="dog.png" alt="Dog">
  <img src="boat.jpg" alt="Boat">
</div>
```
