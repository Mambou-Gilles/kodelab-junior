---
number: 15
title: Hover, Focus & Transitions
tagline: Make buttons react when you point at them!
status: full
minutes: 15
---

Buttons that light up when you point at them feel alive! Let's make some.

## `:hover`: when the mouse points

`button:hover` styles a button **only while the mouse is on it**.

```html run
<style>
  button { background: royalblue; color: white; border: none; padding: 10px 20px; }
  button:hover { background: gold; color: black; }
</style>
<button>Play</button>
```

Point at the button in the preview!

```try
--- lang
html
--- title
Gold button
--- steps
1. Type `button:hover { background: gold; }`
--- starter
<style>
  button { background: royalblue; color: white; border: none; padding: 10px 20px; }

</style>
<button>Play</button>
--- tests
test("Hovered buttons are gold", () => expect((cssRule("button:hover") || {}).backgroundColor).toBe("gold"));
--- hint
No space before `:hover`.
--- solution
<style>
  button { background: royalblue; color: white; border: none; padding: 10px 20px; }
  button:hover { background: gold; }
</style>
<button>Play</button>
```

```quiz
--- kind
choice
--- question
When does `button:hover` work?
--- right
When the mouse points at the button
--- wrong
When the page loads
Never
```

## `:focus`: where you're typing

`input:focus` styles a box when you click into it.

```quiz
--- kind
choice
--- question
When does `input:focus` work?
--- right
When you're typing in the box
--- wrong
When the mouse is far away
After you leave the page
```

```quiz
--- kind
choice
--- question
Who needs `:focus` styles most?
--- right
People who use the keyboard
--- wrong
People with a big screen
Nobody
```

## Stripes: `:nth-child`

| Code | Picks |
| --- | --- |
| `li:nth-child(even)` | 2nd, 4th, 6th… |
| `li:nth-child(odd)` | 1st, 3rd, 5th… |

```try
--- lang
html
--- title
Stripes
--- steps
1. Type `li:nth-child(even) { background: lemonchiffon; }`
--- starter
<style>

</style>
<ul>
  <li>One</li><li>Two</li><li>Three</li><li>Four</li>
</ul>
--- tests
test("Even items are striped", () => expect(findAll("li").map((l) => getComputedStyle(l).backgroundColor === "rgb(255, 250, 205)")).toEqual([false, true, false, true]));
--- hint
Type it inside `<style>`.
--- solution
<style>
  li:nth-child(even) { background: lemonchiffon; }
</style>
<ul>
  <li>One</li><li>Two</li><li>Three</li><li>Four</li>
</ul>
```

```quiz
--- kind
choice
--- question
Which colours every other row?
--- right
`tr:nth-child(even)`
--- wrong
`tr:every-other`
`tr:stripes`
```

## Smooth changes: `transition`

`transition: 0.3s;` makes changes **glide** instead of jumping. Put it on the normal rule.

```try
--- lang
html
--- title
Smooth button
--- steps
1. On the empty line, type `button { transition: 0.3s; }`
--- starter
<style>
  button { background: royalblue; color: white; border: none; padding: 10px 20px; }
  button:hover { background: gold; }

</style>
<button>Start</button>
--- tests
test("The button has a 0.3s transition", () => expect(getComputedStyle(find("button")).transitionDuration).toBe("0.3s"));
--- hint
Type it on the empty line.
--- solution
<style>
  button { background: royalblue; color: white; border: none; padding: 10px 20px; }
  button:hover { background: gold; }
  button { transition: 0.3s; }
</style>
<button>Start</button>
```

```quiz
--- kind
choice
--- question
Which makes a change happen slowly and smoothly?
--- right
`transition: 0.5s;`
--- wrong
`slow: yes;`
`animation: smooth;`
```

## What you learned

- `:hover` = the mouse is pointing at it.
- `:focus` = you're typing in it.
- `:nth-child(even)` = every second one.
- `transition: 0.3s;` = smooth changes.

```exercise
--- lang
html
--- title
Hover green
--- case
Buttons should react to the mouse: make hovered buttons `green`.
--- steps
1. Make hovered buttons `green`.
--- starter
<style>
  button { padding: 10px 20px; }

</style>
<button>Go</button>
--- tests
test("Hovered buttons are green", () => expect((cssRule("button:hover") || {}).backgroundColor).toBe("green"));
--- hint
`button:hover { background: green; }`
--- solution
<style>
  button { padding: 10px 20px; }
  button:hover { background: green; }
</style>
<button>Go</button>
```

```exercise
--- lang
html
--- title
Red link
--- case
Make links turn red when the mouse is on them: `a:hover { color: red; }`.
--- steps
1. Make hovered links `red`: `a:hover { color: red; }`.
--- starter
<style>

</style>
<a href="#">Hover me</a>
--- tests
test("Hovered links are red", () => expect((cssRule("a:hover") || {}).color).toBe("red"));
--- hint
Type it inside `<style>`.
--- solution
<style>
  a:hover { color: red; }
</style>
<a href="#">Hover me</a>
```

```exercise
--- lang
html
--- title
Fix the space
--- case
The hover doesn't work because of a space. Remove the space before `:hover`.
--- steps
1. Remove the space before `:hover`.
--- starter
<style>
  button :hover { background: gold; }
</style>
<button>Play</button>
--- tests
test("There's a button:hover rule", () => expect((cssRule("button:hover") || {}).backgroundColor).toBe("gold"));
--- hint
`button:hover`
--- solution
<style>
  button:hover { background: gold; }
</style>
<button>Play</button>
```

```exercise
--- lang
html
--- title
Odd stripes
--- case
Stripes! Make the odd `li`s `lavender`.
--- steps
1. Make the odd `li`s `lavender`.
--- starter
<style>

</style>
<ul><li>Mon</li><li>Tue</li><li>Wed</li></ul>
--- tests
test("Odd items are lavender", () => expect(findAll("li").map((l) => getComputedStyle(l).backgroundColor === "rgb(230, 230, 250)")).toEqual([true, false, true]));
--- hint
`li:nth-child(odd) { background: lavender; }`
--- solution
<style>
  li:nth-child(odd) { background: lavender; }
</style>
<ul><li>Mon</li><li>Tue</li><li>Wed</li></ul>
```

```exercise
--- lang
html
--- title
Blue box when typing
--- case
Show which box you're typing in: `input:focus { border: 2px solid dodgerblue; }`
--- steps
1. Type `input:focus { border: 2px solid dodgerblue; }`
--- starter
<style>
  input { padding: 8px; border: 2px solid #ccc; }

</style>
<input placeholder="Your name">
--- tests
test("Focused inputs get a blue border", () => expect((cssRule("input:focus") || {}).borderTopColor).toBe("dodgerblue"));
--- hint
Type it on the empty line.
--- solution
<style>
  input { padding: 8px; border: 2px solid #ccc; }
  input:focus { border: 2px solid dodgerblue; }
</style>
<input placeholder="Your name">
```

```exercise
--- lang
html
--- title
Challenge: smooth hover card
--- case
Make the card change smoothly: `.card` gets `transition: 0.3s;`, and `.card:hover` gets `background: gold;`.
--- steps
1. Give `.card` `transition: 0.3s;`.
2. Make `.card:hover` `background: gold;`.
--- starter
<style>
  .card { background: white; padding: 20px; border: 1px solid #ddd; }

</style>
<div class="card">Hover me!</div>
--- tests
test("The card has a 0.3s transition", () => expect(getComputedStyle(find(".card")).transitionDuration).toBe("0.3s"));
test("Hovered cards are gold", () => expect((cssRule(".card:hover") || {}).backgroundColor).toBe("gold"));
--- hint
Two rules: `.card { transition: 0.3s; }` and `.card:hover { ... }`.
--- solution
<style>
  .card { background: white; padding: 20px; border: 1px solid #ddd; }
  .card { transition: 0.3s; }
  .card:hover { background: gold; }
</style>
<div class="card">Hover me!</div>
```
