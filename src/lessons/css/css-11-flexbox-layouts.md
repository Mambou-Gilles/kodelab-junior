---
number: 11
title: Flexbox Layouts
tagline: Spacing, wrapping and building neat page layouts.
status: full
minutes: 50
---

The card shows the robot adding equal gaps between boxes, letting a crowded row wrap onto a new line, stretching boxes to share the space, and building a tidy menu bar. In Topic 10 you learned to line things up. Now you'll use flexbox to build **real layouts**: navigation bars, card grids that wrap on small screens, and pages with a sidebar.

## `gap`: space between items

`gap` puts equal space **between** flex items, but not around the outside edges. It's much tidier than giving every item a margin:

```html run
<style>
  .row { display: flex; gap: 20px; background: #eee; padding: 10px; }
  .item { background: orange; padding: 15px; }
</style>
<div class="row">
  <div class="item">1</div>
  <div class="item">2</div>
  <div class="item">3</div>
</div>
```

This is the idea in the card's example: `display: flex` plus `gap` makes a tidy menu bar.

```html run
<style>
  nav {
    display: flex;
    gap: 20px;
    background: teal;
    padding: 12px;
  }
  nav a { color: white; text-decoration: none; }
</style>
<nav>
  <a href="#">Home</a>
  <a href="#">About</a>
  <a href="#">Games</a>
</nav>
```

```try
--- lang
html
--- title
Spaced tags
--- steps
1. Make `.tags` a flex container with a `10px` gap.
--- starter
<style>
  .tag { background: gold; padding: 4px 12px; border-radius: 999px; }

</style>
<div class="tags">
  <span class="tag">Robots</span>
  <span class="tag">Space</span>
  <span class="tag">Music</span>
</div>
--- tests
test("The tags are a flex row with a 10px gap", () => { const s = getComputedStyle(find(".tags")); expect([s.display, s.columnGap]).toEqual(["flex", "10px"]); });
--- hint
`.tags { display: flex; gap: 10px; }`
--- solution
<style>
  .tag { background: gold; padding: 4px 12px; border-radius: 999px; }
  .tags {
    display: flex;
    gap: 10px;
  }
</style>
<div class="tags">
  <span class="tag">Robots</span>
  <span class="tag">Space</span>
  <span class="tag">Music</span>
</div>
```

```quiz
--- kind
choice
--- question
Which puts 16px between flex items, without margins?
--- right
`gap: 16px;`
--- wrong
`space: 16px;`
`padding-between: 16px;`
```

## `flex-wrap`: wrap onto new lines

By default, flexbox squeezes **every** item onto one line, even if they get really squashed. `flex-wrap: wrap` lets them move onto a new line when there isn't enough room:

```html run
<style>
  .squashed, .wrapped { display: flex; gap: 8px; width: 320px; background: #eee; padding: 8px; margin-bottom: 10px; }
  .wrapped { flex-wrap: wrap; }
  .card { width: 120px; flex-shrink: 1; background: pink; padding: 10px; }
</style>
<div class="squashed">
  <div class="card">1</div><div class="card">2</div><div class="card">3</div><div class="card">4</div>
</div>
<div class="wrapped">
  <div class="card">1</div><div class="card">2</div><div class="card">3</div><div class="card">4</div>
</div>
```

The first row squashes four 120px cards into 320px. The second wraps them into neat rows. This is how card galleries work on phones: fewer cards per row on a narrow screen, more on a wide one.

```try
--- lang
html
--- title
Wrapping gallery
--- steps
1. Make `.gallery` a flex container that wraps, with a `10px` gap.
--- starter
<style>
  .gallery { width: 330px; background: #eee; }
  .photo { width: 100px; height: 80px; background: lightblue; }

</style>
<div class="gallery">
  <div class="photo"></div><div class="photo"></div><div class="photo"></div>
  <div class="photo"></div><div class="photo"></div>
</div>
--- tests
test("The gallery wraps with a 10px gap", () => { const s = getComputedStyle(find(".gallery")); expect([s.display, s.flexWrap, s.columnGap]).toEqual(["flex", "wrap", "10px"]); });
test("The photos keep their 100px width", () => expect(findAll(".photo").map((p) => p.getBoundingClientRect().width)).toEqual([100, 100, 100, 100, 100]));
--- hint
`display: flex; flex-wrap: wrap; gap: 10px;`
--- solution
<style>
  .gallery { width: 330px; background: #eee; }
  .photo { width: 100px; height: 80px; background: lightblue; }
  .gallery {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
  }
</style>
<div class="gallery">
  <div class="photo"></div><div class="photo"></div><div class="photo"></div>
  <div class="photo"></div><div class="photo"></div>
</div>
```

```quiz
--- kind
choice
--- question
Items squash together on a small screen. What lets them move onto a new line?
--- right
`flex-wrap: wrap;`
--- wrong
`flex-direction: wrap;`
`overflow: newline;`
```

## `flex: 1`: share the space

So far, items have been only as big as their content. `flex: 1` on an **item** tells it to **grow** and share the leftover space. If every item has `flex: 1`, they get equal widths:

```html run
<style>
  .row { display: flex; gap: 8px; }
  .row div { flex: 1; background: mediumseagreen; color: white; padding: 10px; text-align: center; }
</style>
<div class="row">
  <div>Short</div>
  <div>A bit longer</div>
  <div>Mid</div>
</div>
```

The number is a **share**. An item with `flex: 2` gets twice as much space as one with `flex: 1`:

```html run
<style>
  .row { display: flex; gap: 8px; }
  .side { flex: 1; background: gold; padding: 10px; }
  .main { flex: 3; background: skyblue; padding: 10px; }
</style>
<div class="row">
  <div class="side">1 share</div>
  <div class="main">3 shares</div>
</div>
```

Notice: `flex: 1` goes on the **items**, not the container.

```try
--- lang
html
--- title
Equal buttons
--- steps
1. Make the buttons inside `.choices` each take an equal share of the row with `flex: 1`.
--- starter
<style>
  .choices { display: flex; gap: 10px; width: 360px; }

</style>
<div class="choices">
  <button>Yes</button>
  <button>No</button>
  <button>Maybe later</button>
</div>
--- tests
test("Each button has flex: 1", () => expect(findAll(".choices button").map((b) => getComputedStyle(b).flexGrow)).toEqual(["1", "1", "1"]));
test("The buttons are the same width", () => { const w = findAll(".choices button").map((b) => Math.round(b.getBoundingClientRect().width)); check(w[0] === w[1] && w[1] === w[2], "Give every button flex: 1."); });
--- hint
`.choices button { flex: 1; }`
--- solution
<style>
  .choices { display: flex; gap: 10px; width: 360px; }
  .choices button { flex: 1; }
</style>
<div class="choices">
  <button>Yes</button>
  <button>No</button>
  <button>Maybe later</button>
</div>
```

```quiz
--- kind
choice
--- question
Three items all have `flex: 1`. How do they share the row?
--- right
Equally
--- wrong
The first gets everything
They don't share
```

## A real navigation bar

Put it together: a logo on the left, links on the right. The trick is `margin-left: auto` on the links: an `auto` margin soaks up all the spare space, pushing the links to the far right.

```html run
<style>
  .navbar {
    display: flex;
    align-items: center;
    gap: 20px;
    background: #1d2433;
    padding: 12px 20px;
  }
  .navbar .logo { color: gold; font-weight: bold; font-size: 20px; }
  .navbar .links { display: flex; gap: 16px; margin-left: auto; }
  .navbar a { color: white; text-decoration: none; }
</style>
<nav class="navbar">
  <div class="logo">🤖 RoboShop</div>
  <div class="links">
    <a href="#">Home</a>
    <a href="#">Shop</a>
    <a href="#">Contact</a>
  </div>
</nav>
```

Notice the **nested** flexbox: `.navbar` arranges the logo and the links group, and `.links` arranges the three links.

```quiz
--- kind
choice
--- question
A logo on the left and links on the right. Which helps?
--- right
`display: flex; justify-content: space-between;`
--- wrong
`display: block; text-align: right;`
`float: middle;`
```

```quiz
--- kind
choice
--- question
Which HTML is best for the bar?
--- right
`<nav>` with links inside
--- wrong
A `<table>`
A `<form>`
```

## A page with a sidebar

Flexbox can lay out a whole page: a fixed-width sidebar, and a main area that takes everything else:

```html run
<style>
  .page { display: flex; gap: 10px; min-height: 180px; }
  .sidebar { width: 140px; background: lavender; padding: 10px; }
  .content { flex: 1; background: #f4f4f4; padding: 10px; }
</style>
<div class="page">
  <aside class="sidebar">📁 Menu</aside>
  <main class="content">The main content stretches to fill the rest of the space.</main>
</div>
```

```try
--- lang
html
--- title
Sidebar layout
--- steps
1. Make `.page` a flex container with a `10px` gap.
2. Give `.sidebar` a width of `150px`.
3. Make `.content` take all the rest with `flex: 1`.
--- starter
<style>
  .sidebar { background: lavender; }
  .content { background: #f4f4f4; }

</style>
<div class="page">
  <aside class="sidebar">Menu</aside>
  <main class="content">Main content</main>
</div>
--- tests
test("The page is a flex row with a 10px gap", () => { const s = getComputedStyle(find(".page")); expect([s.display, s.columnGap]).toEqual(["flex", "10px"]); });
test("The sidebar is 150px wide", () => expect(find(".sidebar").getBoundingClientRect().width).toBe(150));
test("The content fills the rest", () => { const p = find(".page").getBoundingClientRect(), c = find(".content").getBoundingClientRect(); check(Math.round(c.right) === Math.round(p.right), "Give .content flex: 1;"); });
--- hint
Three rules: `.page`, `.sidebar` and `.content`.
--- solution
<style>
  .sidebar { background: lavender; }
  .content { background: #f4f4f4; }
  .page {
    display: flex;
    gap: 10px;
  }
  .sidebar { width: 150px; }
  .content { flex: 1; }
</style>
<div class="page">
  <aside class="sidebar">Menu</aside>
  <main class="content">Main content</main>
</div>
```

```quiz
--- kind
choice
--- question
The sidebar should stay 200px and the main part take the rest. What does the main part need?
--- right
`flex: 1;`
--- wrong
`width: 200px;`
`display: none;`
```

## One item, its own way: `align-self`

`align-items` lines up **all** the items. `align-self` on **one** item overrides it, just for that item:

```html run
<style>
  .row { display: flex; align-items: flex-start; height: 120px; gap: 8px; background: #eee; }
  .row div { background: plum; padding: 10px; }
  .row .low { align-self: flex-end; }
</style>
<div class="row">
  <div>Top</div>
  <div class="low">I'm at the bottom</div>
  <div>Top</div>
</div>
```

```quiz
--- kind
choice
--- question
Which lets just one item line up differently from the others?
--- right
`align-self`
--- wrong
`align-items`
`justify-content`
```

```quiz
--- kind
choice
--- question
Where do you write `align-self`?
--- right
On the one child
--- wrong
On the parent
On the `<body>`
```

## Common mistakes

**1. `flex: 1` on the container.** It goes on the **items** you want to grow.

**2. Margins instead of `gap`.** Margins add space on the outside edges too. `gap` only goes between items.

**3. Squashed items.** Without `flex-wrap: wrap`, flexbox squeezes everything onto one line.

**4. Forgetting nested flex.** A flex item's own children aren't affected. Make it `display: flex` too.

**5. Expecting `margin-left: auto` to work without flex.** The "push to the side" trick works inside a flex container.

```quiz
--- kind
choice
--- question
Why is there no space between the items?
--- code
.row { display: flex; }
.row .item { gap: 10px; }
--- right
`gap` goes on the flex parent, not on the items
--- wrong
`gap` doesn't exist
10px is too small
```

## Recap

- `gap` adds even space between items.
- `flex-wrap: wrap` lets items wrap onto new lines.
- `flex: 1` on items makes them grow and share space; bigger numbers get bigger shares.
- `margin-left: auto` pushes an item to the far side.
- Flex containers can sit inside flex containers: that's how real layouts are built.

```exercise
--- lang
html
--- title
Menu with a gap
--- case
The menu links are squashed together. Make `nav` a flex container with a `24px` gap.
--- steps
1. Make `nav` a flex container with a `24px` gap.
--- starter
<style>
  nav { background: teal; padding: 10px; }
  nav a { color: white; }

</style>
<nav>
  <a href="#">Home</a>
  <a href="#">News</a>
  <a href="#">Help</a>
</nav>
--- tests
test("The nav is a flex row with a 24px gap", () => { const s = getComputedStyle(find("nav")); expect([s.display, s.columnGap]).toEqual(["flex", "24px"]); });
--- hint
`nav { display: flex; gap: 24px; }`
--- solution
<style>
  nav { background: teal; padding: 10px; }
  nav a { color: white; }
  nav {
    display: flex;
    gap: 24px;
  }
</style>
<nav>
  <a href="#">Home</a>
  <a href="#">News</a>
  <a href="#">Help</a>
</nav>
```

```exercise
--- lang
html
--- title
Margins to gap
--- case
These cards use margins, so there's extra space at the edges too. Remove the margin from `.card`, and use a `15px` gap on `.row` instead.
--- prompt
These cards use margins, so there's extra space at the edges too.
--- steps
1. Remove the margin from `.card`.
2. Use a `15px` gap on `.row` instead.
--- starter
<style>
  .row { display: flex; background: #eee; }
  .card { background: pink; padding: 20px; margin: 15px; }
</style>
<div class="row">
  <div class="card">A</div>
  <div class="card">B</div>
</div>
--- tests
test("The cards have no margin", () => expect(getComputedStyle(find(".card")).margin).toBe("0px"));
test("The row has a 15px gap", () => expect(getComputedStyle(find(".row")).columnGap).toBe("15px"));
--- hint
Delete `margin: 15px;` and add `gap: 15px;` to `.row`.
--- solution
<style>
  .row { display: flex; background: #eee; gap: 15px; }
  .card { background: pink; padding: 20px; }
</style>
<div class="row">
  <div class="card">A</div>
  <div class="card">B</div>
</div>
```

```exercise
--- lang
html
--- title
Let them wrap
--- case
The badges are squashed onto one line. Let them wrap onto new lines.
--- prompt
The badges are squashed onto one line.
--- steps
1. Let them wrap onto new lines.
--- starter
<style>
  .badges { display: flex; gap: 8px; width: 250px; background: #eee; }
  .badge { width: 100px; flex-shrink: 1; background: gold; padding: 6px; }
</style>
<div class="badges">
  <div class="badge">Reader</div><div class="badge">Coder</div><div class="badge">Artist</div><div class="badge">Gamer</div>
</div>
--- tests
test("The badges wrap", () => expect(getComputedStyle(find(".badges")).flexWrap).toBe("wrap"));
test("Each badge keeps its full width", () => check(findAll(".badge").every((b) => Math.round(b.getBoundingClientRect().width) === 112), "With wrapping, every badge keeps its size."));
--- hint
`flex-wrap: wrap;`
--- solution
<style>
  .badges { display: flex; gap: 8px; width: 250px; background: #eee; flex-wrap: wrap; }
  .badge { width: 100px; flex-shrink: 1; background: gold; padding: 6px; }
</style>
<div class="badges">
  <div class="badge">Reader</div><div class="badge">Coder</div><div class="badge">Artist</div><div class="badge">Gamer</div>
</div>
```

```exercise
--- lang
html
--- title
Fill the row
--- case
A search bar should have a wide box and a small button. Make the search box grow to fill all the space next to the button, with `flex: 1`.
--- steps
1. Make the search box grow to fill all the space next to the button, with `flex: 1`.
--- starter
<style>
  .search { display: flex; gap: 8px; width: 400px; }

</style>
<div class="search">
  <input placeholder="Search games">
  <button>Go</button>
</div>
--- tests
test("The input grows to fill the space", () => { expect(getComputedStyle(find(".search input")).flexGrow).toBe("1"); const s = find(".search").getBoundingClientRect(), b = find(".search button").getBoundingClientRect(); check(Math.round(b.right) === Math.round(s.right), "The button should be pushed to the far right."); });
--- hint
`.search input { flex: 1; }`
--- solution
<style>
  .search { display: flex; gap: 8px; width: 400px; }
  .search input { flex: 1; }
</style>
<div class="search">
  <input placeholder="Search games">
  <button>Go</button>
</div>
```

```exercise
--- lang
html
--- title
Fix the flex: 1
--- case
The three columns should share the row equally, but `flex: 1` is on the container instead of the columns. Move it onto the columns.
--- prompt
The three columns should share the row equally, but `flex: 1` is on the wrong element.
--- steps
1. Move `flex: 1` so it's on the columns.
--- starter
<style>
  .cols { display: flex; gap: 10px; flex: 1; }
  .col { background: lightblue; padding: 10px; }
</style>
<div class="cols">
  <div class="col">One</div>
  <div class="col">Two</div>
  <div class="col">Three</div>
</div>
--- tests
test("Each column has flex: 1", () => expect(findAll(".col").map((c) => getComputedStyle(c).flexGrow)).toEqual(["1", "1", "1"]));
--- hint
`flex: 1` goes on `.col`, the items.
--- solution
<style>
  .cols { display: flex; gap: 10px; }
  .col { background: lightblue; padding: 10px; flex: 1; }
</style>
<div class="cols">
  <div class="col">One</div>
  <div class="col">Two</div>
  <div class="col">Three</div>
</div>
```

```exercise
--- lang
html
--- title
Two shares
--- case
The main part of a page should be twice as wide as the side. Give `.main` `flex: 2` and `.side` `flex: 1`.
--- steps
1. Give `.main` `flex: 2` and `.side` `flex: 1`, so the main part is twice as wide.
--- starter
<style>
  .layout { display: flex; width: 300px; }
  .main { background: skyblue; }
  .side { background: gold; }

</style>
<div class="layout">
  <div class="main">Main</div>
  <div class="side">Side</div>
</div>
--- tests
test("main is twice as wide as side", () => expect([Math.round(find(".main").getBoundingClientRect().width), Math.round(find(".side").getBoundingClientRect().width)]).toEqual([200, 100]));
--- hint
`.main { flex: 2; }` and `.side { flex: 1; }`
--- solution
<style>
  .layout { display: flex; width: 300px; }
  .main { background: skyblue; }
  .side { background: gold; }
  .main { flex: 2; }
  .side { flex: 1; }
</style>
<div class="layout">
  <div class="main">Main</div>
  <div class="side">Side</div>
</div>
```

```exercise
--- lang
html
--- title
Push it right
--- case
The cart button belongs at the far right of the header. Push `.cart` there with `margin-left: auto;`.
--- steps
1. Push the `.cart` button to the far right of the `header` with `margin-left: auto;`.
--- starter
<style>
  header { display: flex; gap: 10px; background: #eee; padding: 10px; }

</style>
<header>
  <strong>🍕 Pizza Place</strong>
  <a href="#">Menu</a>
  <button class="cart">🛒 Cart</button>
</header>
--- tests
test("The cart is at the far right", () => { const h = find("header").getBoundingClientRect(), c = find(".cart").getBoundingClientRect(); check(Math.abs(h.right - 10 - c.right) < 2, "Use margin-left: auto on .cart."); });
--- hint
`.cart { margin-left: auto; }`
--- solution
<style>
  header { display: flex; gap: 10px; background: #eee; padding: 10px; }
  .cart { margin-left: auto; }
</style>
<header>
  <strong>🍕 Pizza Place</strong>
  <a href="#">Menu</a>
  <button class="cart">🛒 Cart</button>
</header>
```

```exercise
--- lang
html
--- title
Card row that wraps
--- case
Cards should share the row, but wrap when there's no room. Make `.cards` a wrapping flex container with a `12px` gap, and give each `.card` `flex: 1` and `min-width: 120px`.
--- steps
1. Make `.cards` a wrapping flex container with a `12px` gap.
2. Give each `.card` `flex: 1` and `min-width: 120px`, so they share the row but wrap when there's no room.
--- starter
<style>
  .card { background: white; border: 2px solid teal; padding: 10px; }

</style>
<div class="cards">
  <div class="card">🐶 Dogs</div>
  <div class="card">🐱 Cats</div>
  <div class="card">🐰 Rabbits</div>
  <div class="card">🐢 Turtles</div>
</div>
--- tests
test("The cards wrap with a 12px gap", () => { const s = getComputedStyle(find(".cards")); expect([s.display, s.flexWrap, s.columnGap]).toEqual(["flex", "wrap", "12px"]); });
test("Each card grows, with a 120px minimum", () => { const s = getComputedStyle(find(".card")); expect([s.flexGrow, s.minWidth]).toEqual(["1", "120px"]); });
--- hint
Two rules: `.cards` (the container) and `.card` (the items).
--- solution
<style>
  .card { background: white; border: 2px solid teal; padding: 10px; }
  .cards {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
  }
  .card {
    flex: 1;
    min-width: 120px;
  }
</style>
<div class="cards">
  <div class="card">🐶 Dogs</div>
  <div class="card">🐱 Cats</div>
  <div class="card">🐰 Rabbits</div>
  <div class="card">🐢 Turtles</div>
</div>
```

```exercise
--- lang
html
--- title
Footer columns
--- case
A website footer has columns of links. Make `footer` a flex container with `space-around`, and make each `.col` a flex **column** with a `6px` gap.
--- steps
1. Make `footer` a flex container with `space-around`.
2. Make each `.col` a flex **column** with a `6px` gap.
--- starter
<style>
  footer { background: #1d2433; color: white; padding: 15px; }
  footer a { color: lightgray; }

</style>
<footer>
  <div class="col"><strong>Shop</strong><a href="#">Toys</a><a href="#">Games</a></div>
  <div class="col"><strong>Help</strong><a href="#">FAQ</a><a href="#">Contact</a></div>
</footer>
--- tests
test("The footer spreads its columns out", () => { const s = getComputedStyle(find("footer")); expect([s.display, s.justifyContent]).toEqual(["flex", "space-around"]); });
test("Each column is a flex column with a 6px gap", () => { const s = getComputedStyle(find(".col")); expect([s.display, s.flexDirection, s.rowGap]).toEqual(["flex", "column", "6px"]); });
--- hint
Nested flex: `footer` is a row; each `.col` is a column.
--- solution
<style>
  footer { background: #1d2433; color: white; padding: 15px; }
  footer a { color: lightgray; }
  footer {
    display: flex;
    justify-content: space-around;
  }
  .col {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
</style>
<footer>
  <div class="col"><strong>Shop</strong><a href="#">Toys</a><a href="#">Games</a></div>
  <div class="col"><strong>Help</strong><a href="#">FAQ</a><a href="#">Contact</a></div>
</footer>
```

```exercise
--- lang
html
--- title
Challenge: website navigation bar
--- case
Build a navigation bar. `.navbar` is flex with `align-items: center`, a `16px` gap, a `#1d2433` background and `12px 20px` padding. `.logo` is `gold` and bold. `.links` is flex with a `16px` gap, pushed right with `margin-left: auto`. `.links a` are `white` with no underline.
--- steps
1. `.navbar`: flex, `align-items: center`, `16px` gap, background `#1d2433`, padding `12px 20px`.
2. `.logo`: `gold`, bold.
3. `.links`: flex with a `16px` gap, pushed right with `margin-left: auto`.
4. `.links a`: `white`, no underline.
--- starter
<style>

</style>
<nav class="navbar">
  <div class="logo">🤖 RoboShop</div>
  <div class="links">
    <a href="#">Home</a>
    <a href="#">Shop</a>
    <a href="#">Contact</a>
  </div>
</nav>
--- tests
test("The navbar is a dark flex row", () => { const s = getComputedStyle(find(".navbar")); expect([s.display, s.alignItems, s.columnGap, s.backgroundColor]).toEqual(["flex", "center", "16px", "rgb(29, 36, 51)"]); });
test("The logo is gold and bold", () => { const s = getComputedStyle(find(".logo")); expect([s.color, s.fontWeight]).toEqual(["rgb(255, 215, 0)", "700"]); });
test("The links are a flex group pushed to the right", () => { const s = getComputedStyle(find(".links")); expect([s.display, s.columnGap]).toEqual(["flex", "16px"]); const n = find(".navbar").getBoundingClientRect(), l = find(".links").getBoundingClientRect(); check(Math.abs(n.right - 20 - l.right) < 2, "Use margin-left: auto on .links."); });
test("The links are white with no underline", () => { const s = getComputedStyle(find(".links a")); expect([s.color, s.textDecorationLine]).toEqual(["rgb(255, 255, 255)", "none"]); });
--- hint
It's like the navigation bar example in the lesson.
--- solution
<style>
  .navbar {
    display: flex;
    align-items: center;
    gap: 16px;
    background: #1d2433;
    padding: 12px 20px;
  }
  .logo {
    color: gold;
    font-weight: bold;
  }
  .links {
    display: flex;
    gap: 16px;
    margin-left: auto;
  }
  .links a {
    color: white;
    text-decoration: none;
  }
</style>
<nav class="navbar">
  <div class="logo">🤖 RoboShop</div>
  <div class="links">
    <a href="#">Home</a>
    <a href="#">Shop</a>
    <a href="#">Contact</a>
  </div>
</nav>
```
