---
number: 13
title: Position
tagline: Put things exactly where you want!
status: full
minutes: 15
---

`position` lets you place things anywhere, like stickers on a page!

## The 4 positions

| Position | Does |
| --- | --- |
| `relative` | nudges it a little |
| `absolute` | puts it in a corner of its parent |
| `fixed` | sticks to the screen, even when you scroll |
| `sticky` | sticks when you scroll past it |

Then use `top`, `left`, `right` or `bottom` to say where.

```quiz
--- kind
choice
--- question
Which position sticks to the screen when you scroll?
--- right
`fixed`
--- wrong
`static`
`relative`
```

```quiz
--- kind
choice
--- question
What is the normal position of everything?
--- right
`static`
--- wrong
`fixed`
`absolute`
```

## Nudge it: relative

```try
--- lang
html
--- title
Nudge
--- steps
1. Type `.special { position: relative; left: 20px; }`
--- starter
<style>
  .card { background: lightblue; padding: 10px; margin: 5px; width: 150px; }

</style>
<div class="card">One</div>
<div class="card special">Two</div>
--- tests
test("The special card moved 20px right", () => { const s = getComputedStyle(find(".special")); expect([s.position, s.left]).toEqual(["relative", "20px"]); });
--- hint
Type it on the empty line.
--- solution
<style>
  .card { background: lightblue; padding: 10px; margin: 5px; width: 150px; }
  .special { position: relative; left: 20px; }
</style>
<div class="card">One</div>
<div class="card special">Two</div>
```

```quiz
--- kind
choice
--- question
What does `position: relative; left: 10px;` do?
--- right
Nudges it 10px to the right
--- wrong
Moves it to the left edge
Hides it
```

## A corner badge: absolute

```video
--- src
css-position.mp4
--- title
Where does my box go?
--- length
1 min 36 s
```

The parent gets `position: relative;`. The badge gets `position: absolute;`.

```html run
<style>
  .card { position: relative; width: 200px; padding: 20px; background: lightyellow; }
  .badge { position: absolute; top: 0; right: 0; background: crimson; color: white; padding: 4px; }
</style>
<div class="card">
  <span class="badge">NEW</span>
  <h3>Robot Kit</h3>
</div>
```

```try
--- lang
html
--- title
Sale sticker
--- steps
1. Type `.product { position: relative; }`
2. Type `.sticker { position: absolute; top: 0; left: 0; }`
--- starter
<style>
  .product { width: 200px; height: 120px; background: #eee; }
  .sticker { background: gold; padding: 4px; }

</style>
<div class="product">
  <span class="sticker">-50%</span>
</div>
--- tests
test("The sticker is in the top-left corner", () => { const p = find(".product").getBoundingClientRect(), s = find(".sticker").getBoundingClientRect(); expect(getComputedStyle(find(".sticker")).position).toBe("absolute"); expect([Math.round(s.top - p.top), Math.round(s.left - p.left)]).toEqual([0, 0]); });
--- hint
Two new rules on the empty line.
--- solution
<style>
  .product { width: 200px; height: 120px; background: #eee; }
  .sticker { background: gold; padding: 4px; }
  .product { position: relative; }
  .sticker { position: absolute; top: 0; left: 0; }
</style>
<div class="product">
  <span class="sticker">-50%</span>
</div>
```

```quiz
--- kind
choice
--- question
An `absolute` badge needs its card to have…
--- right
`position: relative`
--- wrong
`display: none`
A red colour
```

## Who's on top?

`z-index` decides. The **bigger** number is in front!

```quiz
--- kind
choice
--- question
Which box is on top?
--- right
The one with the bigger `z-index`
--- wrong
The one with the smaller `z-index`
The yellow one
```

```quiz
--- kind
choice
--- question
Which property chooses who is on top?
--- right
`z-index`
--- wrong
`top`
`layer`
```

## What you learned

- `relative` nudges. `absolute` goes in a corner.
- `fixed` stays on the screen.
- Bigger `z-index` = in front.

```exercise
--- lang
html
--- title
Drop down
--- case
Move the sticker down a bit: `.drop` gets `position: relative;` with `top: 15px;`.
--- steps
1. Make `.drop` `position: relative;` with `top: 15px;`.
--- starter
<style>
  .drop { background: plum; padding: 10px; width: 120px; }

</style>
<div class="drop">Drop!</div>
--- tests
test("The box is relative, 15px down", () => { const s = getComputedStyle(find(".drop")); expect([s.position, s.top]).toEqual(["relative", "15px"]); });
--- hint
`.drop { position: relative; top: 15px; }`
--- solution
<style>
  .drop { background: plum; padding: 10px; width: 120px; }
  .drop { position: relative; top: 15px; }
</style>
<div class="drop">Drop!</div>
```

```exercise
--- lang
html
--- title
Corner badge
--- case
Put a badge in the corner: `.card` gets `position: relative;`, and `.badge` gets `position: absolute; top: 0; right: 0;`.
--- steps
1. Make `.card` `position: relative;`.
2. Make `.badge` `position: absolute; top: 0; right: 0;`.
--- starter
<style>
  .card { width: 180px; padding: 20px; background: lightyellow; }
  .badge { background: crimson; color: white; padding: 4px; }

</style>
<div class="card"><span class="badge">NEW</span><h3>Kit</h3></div>
--- tests
test("The badge is in the top-right corner", () => { const c = find(".card").getBoundingClientRect(), b = find(".badge").getBoundingClientRect(); expect([Math.round(b.top - c.top), Math.round(c.right - b.right)]).toEqual([0, 0]); });
--- hint
Two rules: one for `.card`, one for `.badge`.
--- solution
<style>
  .card { width: 180px; padding: 20px; background: lightyellow; }
  .badge { background: crimson; color: white; padding: 4px; }
  .card { position: relative; }
  .badge { position: absolute; top: 0; right: 0; }
</style>
<div class="card"><span class="badge">NEW</span><h3>Kit</h3></div>
```

```exercise
--- lang
html
--- title
Fix the heart
--- case
The heart flies off the photo! Add `position: relative;` to `.photo` so it stays inside.
--- steps
1. Add `position: relative;` to `.photo` so the heart stays inside it.
--- starter
<style>
  .photo { width: 200px; height: 120px; background: lightblue; }
  .heart { position: absolute; bottom: 5px; right: 5px; }
</style>
<div class="photo"><span class="heart">❤️</span></div>
<p>Text below.</p>
--- tests
test("The heart is inside the photo's corner", () => { const p = find(".photo").getBoundingClientRect(), h = find(".heart").getBoundingClientRect(); expect([Math.round(p.bottom - h.bottom), Math.round(p.right - h.right)]).toEqual([5, 5]); });
--- hint
Put it inside the `.photo` rule.
--- solution
<style>
  .photo { width: 200px; height: 120px; background: lightblue; position: relative; }
  .heart { position: absolute; bottom: 5px; right: 5px; }
</style>
<div class="photo"><span class="heart">❤️</span></div>
<p>Text below.</p>
```

```exercise
--- lang
html
--- title
Stuck button
--- case
Keep the help button on the screen: `.help` gets `position: fixed; bottom: 20px; right: 20px;`.
--- steps
1. Make `.help` `position: fixed; bottom: 20px; right: 20px;`.
--- starter
<style>
  body { height: 900px; }
  .help { background: royalblue; color: white; padding: 8px; }

</style>
<button class="help">💬 Help</button>
--- tests
test("The button is fixed", () => expect(getComputedStyle(find(".help")).position).toBe("fixed"));
--- hint
Write a new `.help` rule.
--- solution
<style>
  body { height: 900px; }
  .help { background: royalblue; color: white; padding: 8px; }
  .help { position: fixed; bottom: 20px; right: 20px; }
</style>
<button class="help">💬 Help</button>
```

```exercise
--- lang
html
--- title
Sticky menu
--- case
Keep the menu at the top when you scroll: `nav` gets `position: sticky; top: 0;`.
--- steps
1. Make `nav` `position: sticky; top: 0;`.
--- starter
<style>
  nav { background: navy; color: white; padding: 10px; }
  section { height: 300px; }

</style>
<nav>🏠 Home</nav>
<section>Content</section>
--- tests
test("The nav is sticky", () => expect(getComputedStyle(find("nav")).position).toBe("sticky"));
--- hint
Write a new `nav` rule.
--- solution
<style>
  nav { background: navy; color: white; padding: 10px; }
  section { height: 300px; }
  nav { position: sticky; top: 0; }
</style>
<nav>🏠 Home</nav>
<section>Content</section>
```

```exercise
--- lang
html
--- title
Challenge: green on top
--- case
The green card is hidden. Give `.green` `z-index: 3;` so it's in front of the red card.
--- steps
1. Give `.green` `z-index: 3;` so it's in front of the red card.
--- starter
<style>
  .stage { position: relative; height: 140px; }
  .card { position: absolute; width: 120px; height: 90px; }
  .green { background: seagreen; top: 10px; left: 10px; }
  .red { background: crimson; top: 30px; left: 40px; z-index: 2; }

</style>
<div class="stage">
  <div class="card green"></div>
  <div class="card red"></div>
</div>
--- tests
test("The green card is in front", () => { const g = find(".green").getBoundingClientRect(); expect(document.elementFromPoint(g.left + 60, g.top + 50)).toBe(find(".green")); });
--- hint
`.green { z-index: 3; }`
--- solution
<style>
  .stage { position: relative; height: 140px; }
  .card { position: absolute; width: 120px; height: 90px; }
  .green { background: seagreen; top: 10px; left: 10px; }
  .red { background: crimson; top: 30px; left: 40px; z-index: 2; }
  .green { z-index: 3; }
</style>
<div class="stage">
  <div class="card green"></div>
  <div class="card red"></div>
</div>
```
