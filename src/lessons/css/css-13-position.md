---
number: 13
title: Position
tagline: Place elements exactly where you want them.
status: full
minutes: 45
---

The card shows the robot nudging a box from its normal spot, sticking a star badge on the corner of a card, pinning a button that stays put while the page scrolls, and stacking windows on top of each other. Normally, elements flow down the page one after another. The `position` property lets you **break out of that flow**: put a "NEW" badge on a corner, keep a menu bar at the top of the screen, or float a chat button in the corner.

> Two notes about the card: in box 4, the front window is labelled `z: 1` and the back one `z: 2`, but it's the other way round: the **higher** z-index sits on top. And the badge in the quick code example needs its parent card to have `position: relative`. You'll see why below.

## The normal flow: `static`

Every element starts with `position: static`. That just means "sit where you'd normally go". `top`, `left`, `right` and `bottom` do nothing to static elements.

There are four other values:

| Value | Moves relative to… | Leaves a gap? |
| --- | --- | --- |
| `relative` | its own normal spot | yes, its old space stays |
| `absolute` | its nearest positioned parent | no, others close the gap |
| `fixed` | the screen (window) | no |
| `sticky` | normal, until you scroll past it, then it sticks | yes |

```quiz
--- kind
choice
--- question
What is the default position of every element?
--- right
`static`
--- wrong
`relative`
`fixed`
```

```quiz
--- kind
choice
--- question
With `position: static`, does `top: 20px` move the element?
--- right
No
--- wrong
Yes, down 20px
Yes, up 20px
```

## `relative`: nudge it

`position: relative` lets you **nudge** an element from where it would normally be, with `top`, `left`, `right` or `bottom`. Its original space stays reserved, so nothing else moves:

```html run
<style>
  .box { background: sandybrown; padding: 10px; margin: 6px; width: 140px; }
  .nudged { position: relative; top: 10px; left: 40px; background: orange; }
</style>
<div class="box">Normal</div>
<div class="box nudged">Nudged right and down</div>
<div class="box">Normal</div>
```

`left: 40px` means "push **from** the left by 40px", so it moves **right**. That trips everyone up at first.

```try
--- lang
html
--- title
Nudge it
--- steps
1. Make `.special` `position: relative`, and nudge it `20px` from the left.
--- starter
<style>
  .card { background: lightblue; padding: 10px; margin: 5px; width: 160px; }

</style>
<div class="card">One</div>
<div class="card special">Two (special)</div>
<div class="card">Three</div>
--- tests
test("The special card is relative, 20px from the left", () => { const s = getComputedStyle(find(".special")); expect([s.position, s.left]).toEqual(["relative", "20px"]); });
test("It really moved 20px right", () => { const [a, b] = findAll(".card").map((c) => c.getBoundingClientRect().left); expect(Math.round(b - a)).toBe(20); });
--- hint
`.special { position: relative; left: 20px; }`
--- solution
<style>
  .card { background: lightblue; padding: 10px; margin: 5px; width: 160px; }
  .special {
    position: relative;
    left: 20px;
  }
</style>
<div class="card">One</div>
<div class="card special">Two (special)</div>
<div class="card">Three</div>
```

```quiz
--- kind
choice
--- question
What does `position: relative; top: 10px;` do?
--- right
Moves it down 10px from where it would be, and leaves its old space
--- wrong
Moves it to the top of the page
Sticks it to the screen
```

## `absolute`: place it inside its parent

```video
--- src
css-position.mp4
--- title
Where does my box go?
--- length
1 min 36 s
```

`position: absolute` takes an element **out of the flow** (other elements act as if it isn't there) and places it exactly, measured from the edges of its nearest **positioned** parent.

"Positioned parent" means a parent with any position except `static`. That's why the usual pattern is:

- the **parent** gets `position: relative` (without moving it),
- the **child** gets `position: absolute` and `top` / `right` / `bottom` / `left`.

This is the card's example, with the parent added:

```html run
<style>
  .card {
    position: relative;
    width: 200px;
    padding: 20px;
    background: lightyellow;
    border: 2px solid goldenrod;
  }
  .badge {
    position: absolute;
    top: 0;
    right: 0;
    background: crimson;
    color: white;
    padding: 4px 8px;
  }
</style>
<div class="card">
  <span class="badge">NEW</span>
  <h3>Robot Kit</h3>
  <p>Build your own robot!</p>
</div>
```

Without `position: relative` on the card, the badge would fly off to the corner of the **whole page** instead.

```try
--- lang
html
--- title
Sale sticker
--- steps
1. Make `.product` the positioned parent with `position: relative`.
2. Make `.sticker` `absolute`, `10px` from the top and `10px` from the left.
--- starter
<style>
  .product { width: 220px; height: 140px; background: #f4f4f4; border: 2px solid #ccc; }
  .sticker { background: gold; padding: 4px 10px; border-radius: 999px; }

</style>
<div class="product">
  <span class="sticker">-50%</span>
  <p style="margin-top: 60px;">Space Helmet</p>
</div>
--- tests
test("The product is the positioned parent", () => expect(getComputedStyle(find(".product")).position).toBe("relative"));
test("The sticker is 10px from the product's top-left corner", () => { const p = find(".product").getBoundingClientRect(), s = find(".sticker").getBoundingClientRect(); expect(getComputedStyle(find(".sticker")).position).toBe("absolute"); expect([Math.round(s.top - p.top - 2), Math.round(s.left - p.left - 2)]).toEqual([10, 10]); });
--- hint
`.sticker { position: absolute; top: 10px; left: 10px; }`
--- solution
<style>
  .product { width: 220px; height: 140px; background: #f4f4f4; border: 2px solid #ccc; }
  .sticker { background: gold; padding: 4px 10px; border-radius: 999px; }
  .product { position: relative; }
  .sticker {
    position: absolute;
    top: 10px;
    left: 10px;
  }
</style>
<div class="product">
  <span class="sticker">-50%</span>
  <p style="margin-top: 60px;">Space Helmet</p>
</div>
```

```quiz
--- kind
choice
--- question
An `absolute` element is placed relative to what?
--- right
Its nearest parent that has a position (like `relative`)
--- wrong
Always the whole screen
The next element
```

## `fixed`: stuck to the screen

`position: fixed` pins an element to the **window**. It stays in the same place even when you scroll. It's used for "back to top" buttons, chat bubbles and menu bars:

```html run
<style>
  body { height: 900px; }
  .help {
    position: fixed;
    bottom: 15px;
    right: 15px;
    background: royalblue;
    color: white;
    padding: 10px 16px;
    border-radius: 999px;
  }
</style>
<p>Scroll down inside this preview: the button stays in the corner.</p>
<button class="help">💬 Help</button>
```

Fixed elements can cover your content, so leave room for them (for example, `padding-top` on the `body` if you fix a menu at the top).

```quiz
--- kind
choice
--- question
Which stays in the same place on the screen when you scroll?
--- right
`position: fixed;`
--- wrong
`position: relative;`
`position: static;`
```

```quiz
--- kind
choice
--- question
What is a common use for `position: fixed`?
--- right
A "back to top" button in the corner
--- wrong
A paragraph of text
A list item
```

## `sticky`: sticks when you scroll past

`position: sticky` behaves normally **until** you scroll it to a certain point, then it sticks there. It needs a `top` value to know where to stick:

```html run
<style>
  .bar { position: sticky; top: 0; background: teal; color: white; padding: 10px; }
  p { height: 200px; margin: 0; padding: 10px; }
</style>
<p>Some text above.</p>
<div class="bar">📌 I stick to the top when you scroll past me</div>
<p>Keep scrolling inside the preview...</p>
<p>...and the bar stays at the top.</p>
```

Sticky headers are everywhere: tables, menus, the "On this page" list in these lessons.

```try
--- lang
html
--- title
Sticky menu
--- steps
1. Make `nav` sticky at the very top (`top: 0`).
--- starter
<style>
  nav { background: navy; color: white; padding: 10px; }
  section { height: 300px; }

</style>
<nav>🏠 Home · 🎮 Games</nav>
<section>Lots of content...</section>
<section>More content...</section>
--- tests
test("The nav is sticky at the top", () => { const s = getComputedStyle(find("nav")); expect([s.position, s.top]).toEqual(["sticky", "0px"]); });
--- hint
`nav { position: sticky; top: 0; }`
--- solution
<style>
  nav { background: navy; color: white; padding: 10px; }
  section { height: 300px; }
  nav {
    position: sticky;
    top: 0;
  }
</style>
<nav>🏠 Home · 🎮 Games</nav>
<section>Lots of content...</section>
<section>More content...</section>
```

```quiz
--- kind
choice
--- question
What does `position: sticky; top: 0;` do?
--- right
Scrolls normally, then sticks at the top when it reaches it
--- wrong
Never moves at all
Hides the element
```

## `z-index`: who's on top?

When positioned elements overlap, `z-index` decides which is in front. The **higher** number wins:

```html run
<style>
  .layer { position: absolute; width: 120px; height: 80px; padding: 8px; color: white; }
  .a { background: crimson; top: 10px; left: 10px; z-index: 1; }
  .b { background: royalblue; top: 40px; left: 60px; z-index: 3; }
  .c { background: seagreen; top: 70px; left: 110px; z-index: 2; }
  .stage { position: relative; height: 170px; }
</style>
<div class="stage">
  <div class="layer a">z-index: 1</div>
  <div class="layer b">z-index: 3 (on top)</div>
  <div class="layer c">z-index: 2</div>
</div>
```

`z-index` only works on positioned elements (not `static`). Without it, later elements sit on top of earlier ones.

```quiz
--- kind
choice
--- question
Two positioned boxes overlap. Which is on top?
--- right
The one with the bigger `z-index`
--- wrong
The one with the smaller `z-index`
The one with more text
```

```quiz
--- kind
choice
--- question
Does `z-index` work on `position: static` elements?
--- right
No: give them a position first
--- wrong
Yes, always
Only on images
```

## Centring with absolute

A useful pattern: put something in the exact middle of its parent with `top: 50%`, `left: 50%`, then pull it back by half its own size with `transform` (Topic 16 explains `transform`):

```html run
<style>
  .screen { position: relative; height: 150px; background: midnightblue; }
  .logo { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); font-size: 40px; }
</style>
<div class="screen"><div class="logo">🚀</div></div>
```

(Flexbox centring from Topic 10 is usually simpler, but you'll see this everywhere.)

```quiz
--- kind
choice
--- question
Which centres an absolute box in its parent?
--- right
`top: 50%; left: 50%; transform: translate(-50%, -50%);`
--- wrong
`center: true;`
`top: center; left: center;`
```

```quiz
--- kind
choice
--- question
Why is `translate(-50%, -50%)` needed?
--- right
To move it back by half its own size
--- wrong
To make it bigger
To spin it
```

## Common mistakes

**1. Absolute flies off to the page corner.** The parent needs `position: relative`.

**2. Expecting `top` to work on static elements.** Set a `position` first.

**3. `left` moves things right.** It's the distance **from** the left edge.

**4. `z-index` with no position.** It only works on positioned elements.

**5. Fixed elements hiding content.** Leave space for them with padding.

**6. Sticky with no `top`.** It needs to know where to stick.

```quiz
--- kind
choice
--- question
Your absolute badge flies to the corner of the page. What did you forget?
--- right
`position: relative` on the parent card
--- wrong
A border
`display: flex`
```

## Recap

- `static` is normal. `relative` nudges, keeping its space.
- `absolute` places an element inside its nearest positioned parent (give the parent `position: relative`).
- `fixed` sticks to the screen; `sticky` sticks once you scroll past it.
- `top`, `right`, `bottom`, `left` set the distances.
- `z-index`: a higher number is in front.

```exercise
--- lang
html
--- title
Move it down
--- case
A sticker should sit a little lower than normal. Make `.drop` `position: relative` and move it `15px` down with `top`.
--- steps
1. Make `.drop` `position: relative` and move it `15px` down with `top`.
--- starter
<style>
  .drop { background: plum; padding: 10px; width: 120px; }

</style>
<div class="drop">Dropping!</div>
--- tests
test("The box is relative, 15px from the top", () => { const s = getComputedStyle(find(".drop")); expect([s.position, s.top]).toEqual(["relative", "15px"]); });
--- hint
`.drop { position: relative; top: 15px; }`
--- solution
<style>
  .drop { background: plum; padding: 10px; width: 120px; }
  .drop {
    position: relative;
    top: 15px;
  }
</style>
<div class="drop">Dropping!</div>
```

```exercise
--- lang
html
--- title
Corner badge
--- case
A shop card shows a "NEW" badge in its corner. Make `.card` `relative`, and put `.badge` in the **top right** corner with `absolute`, `top: 0` and `right: 0`.
--- steps
1. Make `.card` `relative`.
2. Put `.badge` in the **top right** corner with `absolute`, `top: 0` and `right: 0` (the card's example).
--- starter
<style>
  .card { width: 200px; padding: 20px; background: lightyellow; }
  .badge { background: crimson; color: white; padding: 4px 8px; }

</style>
<div class="card">
  <span class="badge">NEW</span>
  <h3>Robot Kit</h3>
</div>
--- tests
test("The badge is in the card's top right corner", () => { const c = find(".card").getBoundingClientRect(), b = find(".badge").getBoundingClientRect(); expect([Math.round(b.top - c.top), Math.round(c.right - b.right)]).toEqual([0, 0]); });
test("The card is relative and the badge is absolute", () => expect([getComputedStyle(find(".card")).position, getComputedStyle(find(".badge")).position]).toEqual(["relative", "absolute"]));
--- hint
Don't forget `position: relative` on the card.
--- solution
<style>
  .card { width: 200px; padding: 20px; background: lightyellow; }
  .badge { background: crimson; color: white; padding: 4px 8px; }
  .card { position: relative; }
  .badge {
    position: absolute;
    top: 0;
    right: 0;
  }
</style>
<div class="card">
  <span class="badge">NEW</span>
  <h3>Robot Kit</h3>
</div>
```

```exercise
--- lang
html
--- title
Fix the flying badge
--- case
The heart should sit in the photo's bottom-right corner, but it flies to the corner of the whole page. Add one line so the heart stays inside `.photo`.
--- prompt
The heart should be in the photo's bottom-right corner, but it flies off to the corner of the whole page.
--- steps
1. Add one line so the heart stays inside `.photo`.
--- starter
<style>
  .photo { width: 200px; height: 140px; background: url("cat.jpg"); background-size: cover; }
  .heart { position: absolute; bottom: 5px; right: 5px; font-size: 24px; }
</style>
<div class="photo"><span class="heart">❤️</span></div>
<p>Lots of text below the photo.</p>
--- tests
test("The heart is inside the photo's bottom-right corner", () => { const p = find(".photo").getBoundingClientRect(), h = find(".heart").getBoundingClientRect(); expect([Math.round(p.bottom - h.bottom), Math.round(p.right - h.right)]).toEqual([5, 5]); });
--- hint
The parent needs `position: relative;`.
--- solution
<style>
  .photo { width: 200px; height: 140px; background: url("cat.jpg"); background-size: cover; position: relative; }
  .heart { position: absolute; bottom: 5px; right: 5px; font-size: 24px; }
</style>
<div class="photo"><span class="heart">❤️</span></div>
<p>Lots of text below the photo.</p>
```

```exercise
--- lang
html
--- title
Back to top button
--- case
A "back to top" button stays on screen while you scroll. Fix `.top-btn` to the screen, `20px` from the bottom and `20px` from the right.
--- steps
1. Fix `.top-btn` to the screen, `20px` from the bottom and `20px` from the right.
--- starter
<style>
  body { height: 1000px; }
  .top-btn { background: teal; color: white; padding: 8px 12px; }

</style>
<p>A long page...</p>
<a class="top-btn" href="#">⬆ Top</a>
--- tests
test("The button is fixed", () => expect(getComputedStyle(find(".top-btn")).position).toBe("fixed"));
test("It's 20px from the bottom and right of the screen", () => { const r = find(".top-btn").getBoundingClientRect(); expect([Math.round(window.innerHeight - r.bottom), Math.round(document.documentElement.clientWidth - r.right)]).toEqual([20, 20]); });
--- hint
`position: fixed; bottom: 20px; right: 20px;`
--- solution
<style>
  body { height: 1000px; }
  .top-btn { background: teal; color: white; padding: 8px 12px; }
  .top-btn {
    position: fixed;
    bottom: 20px;
    right: 20px;
  }
</style>
<p>A long page...</p>
<a class="top-btn" href="#">⬆ Top</a>
```

```exercise
--- lang
html
--- title
Sticky table header
--- case
In a long table, the headings should stay visible while you scroll. Make the `th` cells sticky at `top: 0`.
--- steps
1. Make the `th` cells sticky at `top: 0`.
--- starter
<style>
  th { background: navy; color: white; padding: 6px; }
  td { padding: 20px 6px; }

</style>
<table>
  <tr><th>Player</th><th>Score</th></tr>
  <tr><td>Ana</td><td>120</td></tr>
  <tr><td>Ben</td><td>95</td></tr>
  <tr><td>Cleo</td><td>140</td></tr>
</table>
--- tests
test("The headings are sticky at the top", () => { const s = getComputedStyle(find("th")); expect([s.position, s.top]).toEqual(["sticky", "0px"]); });
--- hint
`th { position: sticky; top: 0; }`
--- solution
<style>
  th { background: navy; color: white; padding: 6px; }
  td { padding: 20px 6px; }
  th {
    position: sticky;
    top: 0;
  }
</style>
<table>
  <tr><th>Player</th><th>Score</th></tr>
  <tr><td>Ana</td><td>120</td></tr>
  <tr><td>Ben</td><td>95</td></tr>
  <tr><td>Cleo</td><td>140</td></tr>
</table>
```

```exercise
--- lang
html
--- title
Bring it to the front
--- case
The green card is hidden behind the red one. Give `.green` a `z-index` higher than `.red`'s, so it's in front.
--- prompt
The green card is hidden behind the red one.
--- steps
1. Give `.green` a `z-index` higher than `.red`'s, so it's in front.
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
test("The green card is in front", () => check(Number(getComputedStyle(find(".green")).zIndex) > 2, "Give .green a z-index bigger than 2."));
test("The top element in the overlap is green", () => { const g = find(".green").getBoundingClientRect(); expect(document.elementFromPoint(g.left + 60, g.top + 50)).toBe(find(".green")); });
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

```exercise
--- lang
html
--- title
Fix the z-index
--- case
The pop-up has a big z-index, but it's still behind the box, because z-index only works on positioned elements. Add one line to `.popup` so its z-index works.
--- prompt
The pop-up has a big z-index, but it's still behind the box. Something is missing.
--- steps
1. Add one line to `.popup` so its z-index works.
--- starter
<style>
  .box { position: relative; z-index: 1; background: lightgray; height: 80px; }
  .popup { z-index: 10; background: gold; padding: 10px; margin-top: -40px; width: 150px; }
</style>
<div class="box">Box</div>
<div class="popup">⭐ Pop-up</div>
--- tests
test("The pop-up is positioned", () => check(getComputedStyle(find(".popup")).position !== "static", "z-index only works with a position, like relative."));
test("The pop-up is in front of the box", () => { const p = find(".popup").getBoundingClientRect(); expect(document.elementFromPoint(p.left + 20, p.top + 5)).toBe(find(".popup")); });
--- hint
`position: relative;`
--- solution
<style>
  .box { position: relative; z-index: 1; background: lightgray; height: 80px; }
  .popup { position: relative; z-index: 10; background: gold; padding: 10px; margin-top: -40px; width: 150px; }
</style>
<div class="box">Box</div>
<div class="popup">⭐ Pop-up</div>
```

```exercise
--- lang
html
--- title
Caption on a picture
--- case
A caption should sit across the bottom of a picture. Make `.pic` `relative`, and `.caption` `absolute` along the bottom with `bottom: 0`, `left: 0` and `right: 0`.
--- steps
1. Make `.pic` `relative`.
2. Make `.caption` `absolute` along the bottom: `bottom: 0`, `left: 0`, `right: 0`.
--- starter
<style>
  .pic { width: 240px; }
  .pic img { width: 100%; display: block; }
  .caption { background: rgba(0, 0, 0, 0.6); color: white; padding: 6px; }

</style>
<div class="pic">
  <img src="boat.jpg" alt="Boat">
  <div class="caption">Sailing at sunset</div>
</div>
--- tests
test("The caption sits along the bottom of the picture", () => { const p = find(".pic").getBoundingClientRect(), c = find(".caption").getBoundingClientRect(); expect([Math.round(p.bottom - c.bottom), Math.round(c.left - p.left), Math.round(p.right - c.right)]).toEqual([0, 0, 0]); });
test("The caption is on top of the picture", () => check(find(".caption").getBoundingClientRect().top < find("img").getBoundingClientRect().bottom, "Use position: absolute; so it sits over the picture."));
--- hint
`.caption { position: absolute; bottom: 0; left: 0; right: 0; }`
--- solution
<style>
  .pic { width: 240px; }
  .pic img { width: 100%; display: block; }
  .caption { background: rgba(0, 0, 0, 0.6); color: white; padding: 6px; }
  .pic { position: relative; }
  .caption {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
  }
</style>
<div class="pic">
  <img src="boat.jpg" alt="Boat">
  <div class="caption">Sailing at sunset</div>
</div>
```

```exercise
--- lang
html
--- title
Notification dot
--- case
A notification dot sits on the corner of a bell. Make `.bell` `relative` and `inline-block`, and put `.dot` at `top: -5px; right: -5px;` with `absolute`.
--- steps
1. Make `.bell` `relative` and `inline-block`.
2. Put `.dot` at `top: -5px; right: -5px;` with `absolute`.
--- starter
<style>
  .bell { font-size: 32px; }
  .dot { width: 14px; height: 14px; border-radius: 50%; background: red; }

</style>
<span class="bell">🔔<span class="dot"></span></span>
--- tests
test("The bell is a relative inline-block", () => { const s = getComputedStyle(find(".bell")); expect([s.position, s.display]).toEqual(["relative", "inline-block"]); });
test("The dot pokes out of the top-right corner", () => { const b = find(".bell").getBoundingClientRect(), d = find(".dot").getBoundingClientRect(); expect([Math.round(d.top - b.top), Math.round(b.right - d.right)]).toEqual([-5, -5]); });
--- hint
Negative numbers move it **outside** the corner.
--- solution
<style>
  .bell { font-size: 32px; }
  .dot { width: 14px; height: 14px; border-radius: 50%; background: red; }
  .bell {
    position: relative;
    display: inline-block;
  }
  .dot {
    position: absolute;
    top: -5px;
    right: -5px;
  }
</style>
<span class="bell">🔔<span class="dot"></span></span>
```

```exercise
--- lang
html
--- title
Challenge: game screen
--- case
Lay out a game screen. `.screen` is `relative`. `.score` is `absolute`, `10px` from the top and left. `.lives` is `absolute`, `10px` from the top and right. `.pause` is `absolute`, `10px` from the bottom and right, with `z-index: 5`.
--- steps
1. `.screen`: `relative`.
2. `.score`: `absolute`, `10px` from the top and left.
3. `.lives`: `absolute`, `10px` from the top and right.
4. `.pause`: `absolute`, `10px` from the bottom and right, with `z-index: 5`.
--- starter
<style>
  .screen { height: 200px; background: midnightblue; color: white; }
  .pause { background: gold; color: black; border: none; padding: 6px 10px; }

</style>
<div class="screen">
  <div class="score">⭐ 120</div>
  <div class="lives">❤️❤️❤️</div>
  <button class="pause">⏸ Pause</button>
</div>
--- tests
test("The score is in the top-left corner", () => { const s = find(".screen").getBoundingClientRect(), e = find(".score").getBoundingClientRect(); expect([Math.round(e.top - s.top), Math.round(e.left - s.left)]).toEqual([10, 10]); });
test("The lives are in the top-right corner", () => { const s = find(".screen").getBoundingClientRect(), e = find(".lives").getBoundingClientRect(); expect([Math.round(e.top - s.top), Math.round(s.right - e.right)]).toEqual([10, 10]); });
test("Pause is in the bottom-right corner, on top", () => { const s = find(".screen").getBoundingClientRect(), e = find(".pause").getBoundingClientRect(); expect([Math.round(s.bottom - e.bottom), Math.round(s.right - e.right)]).toEqual([10, 10]); expect(getComputedStyle(find(".pause")).zIndex).toBe("5"); });
--- hint
One `position: relative` on the screen, and `position: absolute` on each of the three corners.
--- solution
<style>
  .screen { height: 200px; background: midnightblue; color: white; }
  .pause { background: gold; color: black; border: none; padding: 6px 10px; }
  .screen { position: relative; }
  .score { position: absolute; top: 10px; left: 10px; }
  .lives { position: absolute; top: 10px; right: 10px; }
  .pause { position: absolute; bottom: 10px; right: 10px; z-index: 5; }
</style>
<div class="screen">
  <div class="score">⭐ 120</div>
  <div class="lives">❤️❤️❤️</div>
  <button class="pause">⏸ Pause</button>
</div>
```
