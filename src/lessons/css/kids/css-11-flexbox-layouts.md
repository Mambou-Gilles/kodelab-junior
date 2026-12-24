---
number: 11
title: Flexbox Layouts
tagline: Gaps, wrapping and menu bars!
status: full
minutes: 15
---

Let's build real things with flexbox: menus and card rows!

## `gap`: space between

`gap` puts the same space **between** every box.

```html run
<style>
  nav { display: flex; gap: 20px; background: teal; padding: 12px; }
  nav a { color: white; }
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
1. Type `.tags { display: flex; gap: 10px; }`
--- starter
<style>
  .tag { background: gold; padding: 4px 12px; }

</style>
<div class="tags">
  <span class="tag">Robots</span>
  <span class="tag">Space</span>
</div>
--- tests
test("The tags have a 10px gap", () => { const s = getComputedStyle(find(".tags")); expect([s.display, s.columnGap]).toEqual(["flex", "10px"]); });
--- hint
Type it on the empty line.
--- solution
<style>
  .tag { background: gold; padding: 4px 12px; }
  .tags { display: flex; gap: 10px; }
</style>
<div class="tags">
  <span class="tag">Robots</span>
  <span class="tag">Space</span>
</div>
```

```quiz
--- kind
choice
--- question
Which puts space between flex boxes?
--- right
`gap: 10px;`
--- wrong
`space: 10px;`
`between: 10px;`
```

## `flex-wrap`: new lines

`flex-wrap: wrap;` lets boxes jump to a new line when there's no room.

```quiz
--- kind
choice
--- question
Which lets boxes go onto a new line?
--- right
`flex-wrap: wrap;`
--- wrong
`new-line: yes;`
`flex: break;`
```

```quiz
--- kind
choice
--- question
Why use `flex-wrap: wrap`?
--- right
So boxes don't get squashed on small screens
--- wrong
To make them bigger
To hide them
```

## `flex: 1`: share the space

Put `flex: 1;` on the **boxes**, and they share the row equally!

```try
--- lang
html
--- title
Equal buttons
--- steps
1. Type `.choices button { flex: 1; }`
--- starter
<style>
  .choices { display: flex; gap: 10px; }

</style>
<div class="choices">
  <button>Yes</button>
  <button>No</button>
</div>
--- tests
test("Each button has flex: 1", () => expect(findAll(".choices button").map((b) => getComputedStyle(b).flexGrow)).toEqual(["1", "1"]));
--- hint
Type it on the empty line.
--- solution
<style>
  .choices { display: flex; gap: 10px; }
  .choices button { flex: 1; }
</style>
<div class="choices">
  <button>Yes</button>
  <button>No</button>
</div>
```

```quiz
--- kind
choice
--- question
Two boxes have `flex: 1`. How do they share?
--- right
Half each
--- wrong
One gets it all
They don't
```

## A menu bar

| Part | Code |
| --- | --- |
| Make a row | `display: flex;` |
| Space the links | `gap: 20px;` |
| Line up | `align-items: center;` |

```try
--- lang
html
--- title
My menu bar
--- steps
1. Type `nav { display: flex; gap: 20px; }`
--- starter
<style>
  nav { background: navy; padding: 10px; }
  nav a { color: white; }

</style>
<nav>
  <a href="#">Home</a>
  <a href="#">Games</a>
  <a href="#">Help</a>
</nav>
--- tests
test("The nav is flex with a 20px gap", () => { const s = getComputedStyle(find("nav")); expect([s.display, s.columnGap]).toEqual(["flex", "20px"]); });
--- hint
Type it on the empty line.
--- solution
<style>
  nav { background: navy; padding: 10px; }
  nav a { color: white; }
  nav { display: flex; gap: 20px; }
</style>
<nav>
  <a href="#">Home</a>
  <a href="#">Games</a>
  <a href="#">Help</a>
</nav>
```

```quiz
--- kind
choice
--- question
Which makes menu links sit in a row?
--- right
`nav { display: flex; }`
--- wrong
`nav { display: none; }`
`nav { color: row; }`
```

## What you learned

- `gap` = space between boxes.
- `flex-wrap: wrap` = new lines when it's full.
- `flex: 1` on boxes = share the space.

```exercise
--- lang
html
--- title
Gap it
--- case
Put space between the items: make `.row` flex with a `15px` gap.
--- steps
1. Make `.row` flex with a `15px` gap.
--- starter
<style>
  .card { background: pink; padding: 15px; }

</style>
<div class="row">
  <div class="card">A</div>
  <div class="card">B</div>
</div>
--- tests
test("The row has a 15px gap", () => { const s = getComputedStyle(find(".row")); expect([s.display, s.columnGap]).toEqual(["flex", "15px"]); });
--- hint
`.row { display: flex; gap: 15px; }`
--- solution
<style>
  .card { background: pink; padding: 15px; }
  .row { display: flex; gap: 15px; }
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
Wrap it
--- case
The photos are squashed. Let them wrap: add `flex-wrap: wrap;` to `.gallery`.
--- steps
1. Add `flex-wrap: wrap;` to `.gallery`.
--- starter
<style>
  .gallery { display: flex; width: 250px; }
  .photo { width: 100px; height: 60px; background: lightblue; flex-shrink: 0; }
</style>
<div class="gallery">
  <div class="photo"></div><div class="photo"></div><div class="photo"></div>
</div>
--- tests
test("The gallery wraps", () => expect(getComputedStyle(find(".gallery")).flexWrap).toBe("wrap"));
--- hint
Put it inside the `.gallery` rule.
--- solution
<style>
  .gallery { display: flex; width: 250px; flex-wrap: wrap; }
  .photo { width: 100px; height: 60px; background: lightblue; flex-shrink: 0; }
</style>
<div class="gallery">
  <div class="photo"></div><div class="photo"></div><div class="photo"></div>
</div>
```

```exercise
--- lang
html
--- title
Big search box
--- case
Make the search box big: give the `input` `flex: 1;` so it fills the space.
--- steps
1. Give the `input` `flex: 1;` so it fills the space.
--- starter
<style>
  .search { display: flex; gap: 8px; }

</style>
<div class="search">
  <input placeholder="Search">
  <button>Go</button>
</div>
--- tests
test("The input grows", () => expect(getComputedStyle(find("input")).flexGrow).toBe("1"));
--- hint
`.search input { flex: 1; }`
--- solution
<style>
  .search { display: flex; gap: 8px; }
  .search input { flex: 1; }
</style>
<div class="search">
  <input placeholder="Search">
  <button>Go</button>
</div>
```

```exercise
--- lang
html
--- title
Equal columns
--- case
Make the columns the same size: give every `.col` `flex: 1;`.
--- steps
1. Give every `.col` `flex: 1;`.
--- starter
<style>
  .cols { display: flex; gap: 10px; }
  .col { background: lightblue; padding: 10px; }

</style>
<div class="cols">
  <div class="col">One</div>
  <div class="col">Two</div>
  <div class="col">Three</div>
</div>
--- tests
test("Every column has flex: 1", () => expect(findAll(".col").map((c) => getComputedStyle(c).flexGrow)).toEqual(["1", "1", "1"]));
--- hint
`.col { flex: 1; }`
--- solution
<style>
  .cols { display: flex; gap: 10px; }
  .col { background: lightblue; padding: 10px; }
  .col { flex: 1; }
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
Fix the gap
--- case
The gap doesn't work because the row isn't flex. Add `display: flex;`.
--- steps
1. The gap doesn't work because the row isn't flex. Add `display: flex;`.
--- starter
<style>
  .row { gap: 20px; }
  .item { background: orange; padding: 10px; }
</style>
<div class="row">
  <div class="item">1</div>
  <div class="item">2</div>
</div>
--- tests
test("The row is flex", () => expect(getComputedStyle(find(".row")).display).toBe("flex"));
--- hint
`.row { display: flex; gap: 20px; }`
--- solution
<style>
  .row { display: flex; gap: 20px; }
  .item { background: orange; padding: 10px; }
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
Challenge: menu bar
--- case
Make a menu bar: `nav` is flex, with a `16px` gap and `align-items: center;`.
--- steps
1. Make `nav` flex, with a `16px` gap and `align-items: center;`.
--- starter
<style>
  nav { background: teal; padding: 10px; }
  nav a { color: white; }

</style>
<nav>
  <strong>🤖 Robo</strong>
  <a href="#">Home</a>
  <a href="#">Shop</a>
</nav>
--- tests
test("The nav is a centred flex row with a 16px gap", () => { const s = getComputedStyle(find("nav")); expect([s.display, s.columnGap, s.alignItems]).toEqual(["flex", "16px", "center"]); });
--- hint
Three styles in a new `nav` rule.
--- solution
<style>
  nav { background: teal; padding: 10px; }
  nav a { color: white; }
  nav {
    display: flex;
    gap: 16px;
    align-items: center;
  }
</style>
<nav>
  <strong>🤖 Robo</strong>
  <a href="#">Home</a>
  <a href="#">Shop</a>
</nav>
```
