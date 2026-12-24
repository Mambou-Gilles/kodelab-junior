---
number: 9
title: "Display: Block & Inline"
tagline: How elements sit and stack on your page.
status: full
minutes: 40
---

The card shows two blocks stacked like bricks, a link and a "pill" sitting inside a sentence, a row of cards standing side by side, and the robot making a box vanish with a magic wand. Every element has a **display** type that decides how it behaves on the page: does it start a new line, or sit inside one? Understanding this explains a lot of "why won't my box do that?!" moments, and it's the first step towards layouts.

## Block elements

A **block** element:

- starts on a **new line**,
- stretches to the **full width** available,
- respects `width`, `height`, `margin` and `padding`.

`div`, `p`, `h1`–`h6`, `ul`, `li`, `section`, `header` and `footer` are block elements.

```html run
<style>
  div { background: sandybrown; margin: 5px; padding: 8px; }
  .narrow { width: 150px; }
</style>
<div>Block 1</div>
<div>Block 2</div>
<div class="narrow">Even when it's narrow, the next block starts on a new line</div>
<div>Block 4</div>
```

```quiz
--- kind
choice
--- question
Which element is a block by default?
--- right
`<div>`
--- wrong
`<span>`
`<a>`
```

```quiz
--- kind
choice
--- question
What does a block element do?
--- right
Starts on a new line and takes the full width
--- wrong
Sits inside a sentence
Hides itself
```

## Inline elements

An **inline** element:

- sits **inside a line** of text, next to other things,
- is only as wide as its content,
- **ignores** `width` and `height` (and top/bottom margins).

`span`, `a`, `strong`, `em` and `img` are inline elements.

```html run
<style>
  .pill { background: lightgreen; padding: 2px 10px; border-radius: 999px; width: 300px; }
</style>
<p>Look at this <a href="#">link</a>, some <strong>bold</strong> text and a <span class="pill">pill</span> inside a line. The pill ignores its width!</p>
```

| | Block | Inline |
| --- | --- | --- |
| New line? | yes | no, stays in the line |
| Width | full width | only as wide as its content |
| `width` / `height` work? | yes | no |
| Examples | `div`, `p`, `h1`, `li` | `span`, `a`, `strong`, `img` |

```quiz
--- kind
choice
--- question
What happens when you set `width` on an inline `<span>`?
--- right
Nothing: inline elements ignore width and height
--- wrong
It gets that width
It becomes a block
```

```quiz
--- kind
choice
--- question
Which element is inline by default?
--- right
`<strong>`
--- wrong
`<p>`
`<section>`
```

## Changing the display

The `display` property can change how any element behaves:

```html run
<style>
  .row a { display: block; background: lavender; padding: 8px; margin: 4px 0; }
  .inline-heads h3 { display: inline; color: teal; }
</style>
<div class="row">
  <a href="#">Links turned into blocks</a>
  <a href="#">Each one gets its own line</a>
</div>
<div class="inline-heads">
  <h3>Headings</h3> <h3>side</h3> <h3>by side</h3>
</div>
```

Turning links into `block` makes the **whole row** clickable, which is handy in menus.

```try
--- lang
html
--- title
Big clickable links
--- steps
1. Make the links in `.menu` `display: block`.
2. Give them `10px` padding and a `lavender` background.
--- starter
<style>

</style>
<div class="menu">
  <a href="#">Home</a>
  <a href="#">Games</a>
  <a href="#">About</a>
</div>
--- tests
test("The menu links are blocks", () => expect(findAll(".menu a").map((a) => getComputedStyle(a).display)).toEqual(["block", "block", "block"]));
test("They have 10px padding and a lavender background", () => { const s = getComputedStyle(find(".menu a")); expect([s.padding, s.backgroundColor]).toEqual(["10px", "rgb(230, 230, 250)"]); });
--- hint
`.menu a { display: block; padding: 10px; background: lavender; }`
--- solution
<style>
  .menu a {
    display: block;
    padding: 10px;
    background: lavender;
  }
</style>
<div class="menu">
  <a href="#">Home</a>
  <a href="#">Games</a>
  <a href="#">About</a>
</div>
```

```quiz
--- kind
choice
--- question
Which makes links sit on their own lines?
--- right
`a { display: block; }`
--- wrong
`a { display: inline; }`
`a { block: yes; }`
```

## `inline-block`: the best of both

What if you want boxes that sit **side by side** in a row, but still have a width and height? That's `inline-block`:

```html run
<style>
  .card {
    display: inline-block;
    width: 100px;
    height: 80px;
    background: pink;
    margin: 5px;
    text-align: center;
  }
</style>
<div class="card">One</div>
<div class="card">Two</div>
<div class="card">Three</div>
```

They stay in a row like inline elements, but `width`, `height` and all the margins work like a block. When the row runs out of space, the next one wraps onto a new line.

This is the card's example, turning a list into a row:

```html run
<style>
  li {
    display: inline-block;
    background: gold;
    padding: 6px 14px;
    margin: 4px;
  }
</style>
<ul>
  <li>Home</li>
  <li>Shop</li>
  <li>Contact</li>
</ul>
```

In Topic 10 you'll learn **flexbox**, which is even better for rows. But `inline-block` is simple and you'll see it everywhere.

```try
--- lang
html
--- title
A row of tiles
--- steps
1. Make each `.tile` `inline-block`, `90px` wide and `90px` tall.
--- starter
<style>
  .tile { background: lightblue; margin: 4px; }

</style>
<div class="tile">🍎</div>
<div class="tile">🍌</div>
<div class="tile">🍇</div>
--- tests
test("The tiles are inline-block", () => expect(findAll(".tile").map((t) => getComputedStyle(t).display)).toEqual(["inline-block", "inline-block", "inline-block"]));
test("The tiles are 90 by 90", () => { const s = getComputedStyle(find(".tile")); expect([s.width, s.height]).toEqual(["90px", "90px"]); });
test("The tiles sit in one row", () => { const t = findAll(".tile").map((e) => e.getBoundingClientRect().top); check(t[0] === t[1] && t[1] === t[2], "They should all be on the same line."); });
--- hint
`.tile { display: inline-block; width: 90px; height: 90px; }`
--- solution
<style>
  .tile { background: lightblue; margin: 4px; }
  .tile {
    display: inline-block;
    width: 90px;
    height: 90px;
  }
</style>
<div class="tile">🍎</div>
<div class="tile">🍌</div>
<div class="tile">🍇</div>
```

```quiz
--- kind
choice
--- question
What does `inline-block` give you?
--- right
Boxes in a row that can still have width and padding
--- wrong
A hidden box
A table
```

## `display: none`: hide it

`display: none` removes an element from the page completely. It takes up no space, as if it wasn't there:

```html run
<style>
  .secret { display: none; }
</style>
<p>You can see me.</p>
<p class="secret">You can't see me!</p>
<p>The gap closed up, as if the secret wasn't there.</p>
```

That sounds strange, but it's very useful: menus that open and close, pop-ups, and tabs all hide and show elements. With JavaScript (JavaScript Topic 15) you can switch a class that has `display: none` on and off.

`visibility: hidden` is different: the element becomes invisible, but **keeps its space**:

```html run
<style>
  .ghost { visibility: hidden; }
</style>
<p>Before</p>
<p class="ghost">I'm invisible, but my space is still here</p>
<p>After (notice the gap)</p>
```

```try
--- lang
html
--- title
Hide the spoiler
--- steps
1. Hide `.spoiler` completely, so it takes no space.
--- starter
<style>

</style>
<p>The movie was amazing.</p>
<p class="spoiler">The robot was the hero all along!</p>
--- tests
test("The spoiler is hidden", () => expect(getComputedStyle(find(".spoiler")).display).toBe("none"));
--- hint
`.spoiler { display: none; }`
--- solution
<style>
  .spoiler { display: none; }
</style>
<p>The movie was amazing.</p>
<p class="spoiler">The robot was the hero all along!</p>
```

```quiz
--- kind
choice
--- question
What does `display: none` do?
--- right
Hides the element, and it takes up no space
--- wrong
Makes it see-through but still there
Deletes it from the HTML file
```

## Common mistakes

**1. Setting `width` on an inline element.** A `span` or `a` ignores it. Use `inline-block` or `block`.

**2. Expecting `div`s to sit side by side.** Blocks always stack. Use `inline-block` (or flexbox, next topic).

**3. Gaps between inline-blocks.** The spaces and new lines between them in your HTML show up as a small gap. Flexbox doesn't have this problem.

**4. `display: none` vs `visibility: hidden`.** `none` removes the space; `hidden` keeps it.

```quiz
--- kind
choice
--- question
You set `display: none` and the space is gone. How do you hide it but keep its space?
--- right
`visibility: hidden;`
--- wrong
`display: gone;`
`opacity: 2;`
```

## Recap

- **Block**: new line, full width, sizes work (`div`, `p`, `h1`).
- **Inline**: stays in the line, sizes ignored (`span`, `a`, `strong`).
- **Inline-block**: stays in a row, and sizes work.
- `display: none` hides an element completely; `visibility: hidden` keeps its space.

```exercise
--- lang
html
--- title
Block or inline?
--- case
Each line of text should get its own line, but `span`s sit side by side. Make the `span`s `display: block`.
--- prompt
Each `span` should get its own line.
--- steps
1. Make the `span`s `display: block`.
--- starter
<style>

</style>
<span>Line one</span>
<span>Line two</span>
--- tests
test("The spans are blocks", () => expect(findAll("span").map((s) => getComputedStyle(s).display)).toEqual(["block", "block"]));
test("They're on different lines", () => { const [a, b] = findAll("span").map((e) => e.getBoundingClientRect().top); check(b > a, "The second span should be below the first."); });
--- hint
`span { display: block; }`
--- solution
<style>
  span { display: block; }
</style>
<span>Line one</span>
<span>Line two</span>
```

```exercise
--- lang
html
--- title
Headings in a row
--- case
"Ready, set, go!" should sit in one row. Make the `h3`s inside `.row` sit side by side with `display: inline`.
--- steps
1. Make the `h3`s inside `.row` sit side by side with `display: inline`.
--- starter
<style>

</style>
<div class="row">
  <h3>Ready</h3>
  <h3>Set</h3>
  <h3>Go!</h3>
</div>
--- tests
test("The headings are inline", () => expect(findAll(".row h3").map((h) => getComputedStyle(h).display)).toEqual(["inline", "inline", "inline"]));
--- hint
`.row h3 { display: inline; }`
--- solution
<style>
  .row h3 { display: inline; }
</style>
<div class="row">
  <h3>Ready</h3>
  <h3>Set</h3>
  <h3>Go!</h3>
</div>
```

```exercise
--- lang
html
--- title
Fix the width
--- case
The `.badge` should be `120px` wide, but it ignores its width because a `span` is inline. Add one line so the width works while it stays in the line with the text.
--- prompt
The `.badge` should be `120px` wide, but it ignores its width because it's a `span` (inline).
--- steps
1. Add one line so the width works, while it stays in the line with the text.
--- starter
<style>
  .badge { width: 120px; background: gold; text-align: center; }
</style>
<p>Status: <span class="badge">Champion</span></p>
--- tests
test("The badge is 120px wide", () => expect(find(".badge").getBoundingClientRect().width).toBe(120));
test("The badge is inline-block", () => expect(getComputedStyle(find(".badge")).display).toBe("inline-block"));
--- hint
`display: inline-block;`
--- solution
<style>
  .badge { width: 120px; background: gold; text-align: center; display: inline-block; }
</style>
<p>Status: <span class="badge">Champion</span></p>
```

```exercise
--- lang
html
--- title
Menu in a row
--- case
Turn this list into a menu bar: make the `li`s in the `ul` sit in a row with `inline-block`, with `8px 16px` padding and a `gold` background.
--- steps
1. Make the `li`s in the `ul` sit in a row with `inline-block`.
2. Give them `8px 16px` padding and a `gold` background.
--- starter
<style>

</style>
<ul>
  <li>Home</li>
  <li>Shop</li>
  <li>Contact</li>
</ul>
--- tests
test("The list items are inline-block", () => expect(findAll("li").map((l) => getComputedStyle(l).display)).toEqual(["inline-block", "inline-block", "inline-block"]));
test("They have padding and a gold background", () => { const s = getComputedStyle(find("li")); expect([s.paddingTop, s.paddingLeft, s.backgroundColor]).toEqual(["8px", "16px", "rgb(255, 215, 0)"]); });
--- hint
`li { display: inline-block; padding: 8px 16px; background: gold; }`
--- solution
<style>
  li {
    display: inline-block;
    padding: 8px 16px;
    background: gold;
  }
</style>
<ul>
  <li>Home</li>
  <li>Shop</li>
  <li>Contact</li>
</ul>
```

```exercise
--- lang
html
--- title
Photo row
--- case
Make a row of photo boxes: each `.photo` is `inline-block`, `120px` wide and `100px` tall, with a `5px` margin.
--- steps
1. Make each `.photo` `inline-block`, `120px` wide and `100px` tall, with a `5px` margin.
--- starter
<style>
  .photo { background: lightgray; }

</style>
<div class="photo">Photo 1</div>
<div class="photo">Photo 2</div>
<div class="photo">Photo 3</div>
--- tests
test("The photos are inline-block and 120 by 100", () => { const s = getComputedStyle(find(".photo")); expect([s.display, s.width, s.height, s.margin]).toEqual(["inline-block", "120px", "100px", "5px"]); });
test("The photos sit in one row", () => { const t = findAll(".photo").map((e) => e.getBoundingClientRect().top); check(t.every((v) => v === t[0]), "They should be on the same line."); });
--- hint
Four styles in a new `.photo` rule.
--- solution
<style>
  .photo { background: lightgray; }
  .photo {
    display: inline-block;
    width: 120px;
    height: 100px;
    margin: 5px;
  }
</style>
<div class="photo">Photo 1</div>
<div class="photo">Photo 2</div>
<div class="photo">Photo 3</div>
```

```exercise
--- lang
html
--- title
Hide the answer
--- case
A riddle page hides the answer. Hide `.answer` completely, so it takes up no space.
--- steps
1. Hide `.answer` completely.
--- starter
<style>

</style>
<p>What has keys but can't open locks?</p>
<p class="answer">A piano!</p>
--- tests
test("The answer is hidden", () => expect(getComputedStyle(find(".answer")).display).toBe("none"));
--- hint
`.answer { display: none; }`
--- solution
<style>
  .answer { display: none; }
</style>
<p>What has keys but can't open locks?</p>
<p class="answer">A piano!</p>
```

```exercise
--- lang
html
--- title
Invisible, but keep the space
--- case
This space is saved for something later. Make `.placeholder` invisible, but keep its space on the page.
--- steps
1. Make `.placeholder` invisible, but keep its space on the page.
--- starter
<style>

</style>
<p>Top</p>
<p class="placeholder">I'm saving this space</p>
<p>Bottom</p>
--- tests
test("The placeholder is invisible", () => expect(getComputedStyle(find(".placeholder")).visibility).toBe("hidden"));
test("It still takes up space", () => check(find(".placeholder").getBoundingClientRect().height > 0, "Use visibility: hidden, not display: none."));
--- hint
`visibility: hidden;`
--- solution
<style>
  .placeholder { visibility: hidden; }
</style>
<p>Top</p>
<p class="placeholder">I'm saving this space</p>
<p>Bottom</p>
```

```exercise
--- lang
html
--- title
Show the hidden one
--- case
A class hides the big news, and you can't delete the rule `.hidden { display: none; }`. Add a rule for `#news` that sets `display: block;`, so the id beats the class and the message shows.
--- prompt
A class hides the new message. Bring it back, without deleting the `.hidden` rule.
--- steps
1. Add a rule for `#news` that sets `display: block;` (an id beats a class, from Topic 5).
--- starter
<style>
  .hidden { display: none; }

</style>
<p class="hidden" id="news">📰 Big news: school trip on Friday!</p>
--- tests
test("The news is showing", () => expect(getComputedStyle(find("#news")).display).toBe("block"));
test("The .hidden rule is still there", () => check(source().includes(".hidden { display: none; }"), "Don't delete the .hidden rule."));
--- hint
`#news { display: block; }`
--- solution
<style>
  .hidden { display: none; }
  #news { display: block; }
</style>
<p class="hidden" id="news">📰 Big news: school trip on Friday!</p>
```

```exercise
--- lang
html
--- title
Clickable rows
--- case
Make each chapter link a big, easy-to-click row: the links in `.list` are `display: block` with `12px` padding and a `1px solid lightgray` bottom border.
--- steps
1. Make the links in `.list` `display: block` with `12px` padding.
2. Give them a `1px solid lightgray` bottom border.
--- starter
<style>

</style>
<div class="list">
  <a href="#">Chapter 1: The Robot</a>
  <a href="#">Chapter 2: The Key</a>
</div>
--- tests
test("The links are blocks with 12px padding", () => { const s = getComputedStyle(find(".list a")); expect([s.display, s.padding]).toEqual(["block", "12px"]); });
test("The links have a light gray bottom border", () => { const s = getComputedStyle(find(".list a")); expect([s.borderBottomWidth, s.borderBottomStyle, s.borderBottomColor]).toEqual(["1px", "solid", "rgb(211, 211, 211)"]); });
--- hint
`border-bottom: 1px solid lightgray;`
--- solution
<style>
  .list a {
    display: block;
    padding: 12px;
    border-bottom: 1px solid lightgray;
  }
</style>
<div class="list">
  <a href="#">Chapter 1: The Robot</a>
  <a href="#">Chapter 2: The Key</a>
</div>
```

```exercise
--- lang
html
--- title
Challenge: a sticker sheet
--- case
Build a sticker sheet. `.sticker` is `inline-block`, `80px` by `80px`, with a `10px` margin, round (`50%`), a `gold` background and centred text. `.sold-out` is hidden completely. `.label` is a `block` with `bold` text.
--- steps
1. `.sticker`: `inline-block`, `80px` by `80px`, `10px` margin, a circle (`50%`), `gold` background, centred text.
2. `.sold-out`: hidden completely.
3. `.label`: a `block` with `bold` text.
--- starter
<style>

</style>
<span class="label">My stickers</span>
<div class="sticker">⭐</div>
<div class="sticker">🚀</div>
<div class="sticker sold-out">🦄</div>
<div class="sticker">🐱</div>
--- tests
test("Stickers are 80px inline-block circles", () => { const s = getComputedStyle(find(".sticker")); expect([s.display, s.width, s.height, s.margin, s.borderTopLeftRadius]).toEqual(["inline-block", "80px", "80px", "10px", "50%"]); });
test("Stickers are gold with centred text", () => { const s = getComputedStyle(find(".sticker")); expect([s.backgroundColor, s.textAlign]).toEqual(["rgb(255, 215, 0)", "center"]); });
test("The sold-out sticker is hidden", () => expect(getComputedStyle(find(".sold-out")).display).toBe("none"));
test("The label is a bold block", () => { const s = getComputedStyle(find(".label")); expect([s.display, s.fontWeight]).toEqual(["block", "700"]); });
--- hint
Put the `.sold-out` rule **after** the `.sticker` rule, so it wins (Topic 5).
--- solution
<style>
  .sticker {
    display: inline-block;
    width: 80px;
    height: 80px;
    margin: 10px;
    border-radius: 50%;
    background: gold;
    text-align: center;
  }
  .sold-out { display: none; }
  .label {
    display: block;
    font-weight: bold;
  }
</style>
<span class="label">My stickers</span>
<div class="sticker">⭐</div>
<div class="sticker">🚀</div>
<div class="sticker sold-out">🦄</div>
<div class="sticker">🐱</div>
```
