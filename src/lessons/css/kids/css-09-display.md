---
number: 9
title: "Display: Block & Inline"
tagline: Do things stack, or sit side by side?
status: full
minutes: 15
---

Some things stack like bricks. Some sit inside a line of words. That's **display**!

## Block: stacks

A **block** starts a new line and fills the whole width. `div`, `p` and `h1` are blocks.

```html run
<style>
  div { background: sandybrown; margin: 4px; }
</style>
<div>Block 1</div>
<div>Block 2</div>
```

```quiz
--- kind
choice
--- question
What do block boxes like `<div>` do?
--- right
Stack on top of each other
--- wrong
Sit side by side in a line
Hide
```

```quiz
--- kind
choice
--- question
Which one is a block?
--- right
`<p>`
--- wrong
`<span>`
`<a>`
```

## Inline: in the line

**Inline** things sit inside a line of words. `span`, `a` and `strong` are inline.

| Type | New line? | Width works? |
| --- | --- | --- |
| block | yes | yes |
| inline | no | no |
| inline-block | no | yes! |

```try
--- lang
html
--- title
Own lines
--- steps
1. Type `span { display: block; }`
--- starter
<style>

</style>
<span>Line one</span>
<span>Line two</span>
--- tests
test("The spans are blocks", () => expect(findAll("span").map((s) => getComputedStyle(s).display)).toEqual(["block", "block"]));
--- hint
Type it inside `<style>`.
--- solution
<style>
  span { display: block; }
</style>
<span>Line one</span>
<span>Line two</span>
```

```quiz
--- kind
choice
--- question
Which one sits inside a line of text?
--- right
`<span>`
--- wrong
`<div>`
`<h1>`
```

## Inline-block: a row of boxes

```try
--- lang
html
--- title
Tile row
--- steps
1. Type `.tile { display: inline-block; width: 80px; height: 80px; }`
--- starter
<style>
  .tile { background: lightblue; margin: 4px; }

</style>
<div class="tile">🍎</div>
<div class="tile">🍌</div>
<div class="tile">🍇</div>
--- tests
test("The tiles are inline-block", () => expect(getComputedStyle(find(".tile")).display).toBe("inline-block"));
test("The tiles are 80 by 80", () => { const s = getComputedStyle(find(".tile")); expect([s.width, s.height]).toEqual(["80px", "80px"]); });
--- hint
Type it on the empty line.
--- solution
<style>
  .tile { background: lightblue; margin: 4px; }
  .tile { display: inline-block; width: 80px; height: 80px; }
</style>
<div class="tile">🍎</div>
<div class="tile">🍌</div>
<div class="tile">🍇</div>
```

```quiz
--- kind
choice
--- question
What does `inline-block` make?
--- right
Boxes in a row that can have a width
--- wrong
Hidden boxes
A list
```

## Hide it!

`display: none;` makes something vanish.

```try
--- lang
html
--- title
Hide the spoiler
--- steps
1. Type `.spoiler { display: none; }`
--- starter
<style>

</style>
<p>The movie was great.</p>
<p class="spoiler">The robot was the hero!</p>
--- tests
test("The spoiler is hidden", () => expect(getComputedStyle(find(".spoiler")).display).toBe("none"));
--- hint
Type it inside `<style>`.
--- solution
<style>
  .spoiler { display: none; }
</style>
<p>The movie was great.</p>
<p class="spoiler">The robot was the hero!</p>
```

```quiz
--- kind
choice
--- question
Which hides something?
--- right
`display: none;`
--- wrong
`display: hide;`
`hidden: yes;`
```

## What you learned

- Blocks stack. Inline sits in the line.
- `inline-block` makes a row of boxes.
- `display: none` hides things.

```exercise
--- lang
html
--- title
Hide the answer
--- case
Hide the riddle's answer: give `.answer` `display: none;`.
--- steps
1. Hide `.answer` with `display: none;`.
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
Menu row
--- case
Make the menu a row: every `li` gets `display: inline-block;`.
--- steps
1. Make every `li` `display: inline-block;`.
--- starter
<style>

</style>
<ul>
  <li>Home</li>
  <li>Shop</li>
</ul>
--- tests
test("The list items are inline-block", () => expect(findAll("li").map((l) => getComputedStyle(l).display)).toEqual(["inline-block", "inline-block"]));
--- hint
`li { display: inline-block; }`
--- solution
<style>
  li { display: inline-block; }
</style>
<ul>
  <li>Home</li>
  <li>Shop</li>
</ul>
```

```exercise
--- lang
html
--- title
Block links
--- case
Make each link its own row: the `a` links get `display: block;`.
--- steps
1. Make the `a` links `display: block;`.
--- starter
<style>

</style>
<a href="#">Chapter 1</a>
<a href="#">Chapter 2</a>
--- tests
test("The links are blocks", () => expect(findAll("a").map((a) => getComputedStyle(a).display)).toEqual(["block", "block"]));
--- hint
`a { display: block; }`
--- solution
<style>
  a { display: block; }
</style>
<a href="#">Chapter 1</a>
<a href="#">Chapter 2</a>
```

```exercise
--- lang
html
--- title
Fix the width
--- case
The badge ignores its width. Add `display: inline-block;` so the width works.
--- steps
1. Add `display: inline-block;` so the width works.
--- starter
<style>
  .badge { width: 120px; background: gold; }
</style>
<p>Status: <span class="badge">Champion</span></p>
--- tests
test("The badge is 120px wide", () => expect(find(".badge").getBoundingClientRect().width).toBe(120));
--- hint
Add it inside the `.badge` rule.
--- solution
<style>
  .badge { width: 120px; background: gold; display: inline-block; }
</style>
<p>Status: <span class="badge">Champion</span></p>
```

```exercise
--- lang
html
--- title
Headings side by side
--- case
Put the headings side by side: the `h3`s get `display: inline;`.
--- steps
1. Make the `h3`s `display: inline;`.
--- starter
<style>

</style>
<h3>Ready</h3>
<h3>Set</h3>
<h3>Go!</h3>
--- tests
test("The headings are inline", () => expect(findAll("h3").map((h) => getComputedStyle(h).display)).toEqual(["inline", "inline", "inline"]));
--- hint
`h3 { display: inline; }`
--- solution
<style>
  h3 { display: inline; }
</style>
<h3>Ready</h3>
<h3>Set</h3>
<h3>Go!</h3>
```

```exercise
--- lang
html
--- title
Challenge: photo row
--- case
Make a row of photos: each `.photo` is `inline-block`, `100px` wide and `100px` tall.
--- steps
1. Make each `.photo` `inline-block`, `100px` wide and `100px` tall.
--- starter
<style>
  .photo { background: lightgray; margin: 4px; }

</style>
<div class="photo">1</div>
<div class="photo">2</div>
<div class="photo">3</div>
--- tests
test("The photos are 100px inline-block boxes", () => { const s = getComputedStyle(find(".photo")); expect([s.display, s.width, s.height]).toEqual(["inline-block", "100px", "100px"]); });
--- hint
Three styles in a new `.photo` rule.
--- solution
<style>
  .photo { background: lightgray; margin: 4px; }
  .photo {
    display: inline-block;
    width: 100px;
    height: 100px;
  }
</style>
<div class="photo">1</div>
<div class="photo">2</div>
<div class="photo">3</div>
```
