---
number: 15
title: Hover, Focus & Transitions
tagline: Make buttons and elements react smoothly.
status: full
minutes: 45
---

The card shows a button lighting up when the mouse points at it, a text box glowing when you click into it, every second row of a list highlighted, and a button gliding smoothly from blue to gold. These little reactions make a website feel **alive** and easy to use: people can tell what's clickable, where they're typing, and what just changed.

## Pseudo-classes: styles for a state

A **pseudo-class** is a word after a colon that selects an element **only when it's in a certain state**. `button:hover` means "a button, but only while the mouse is over it":

```html run
<style>
  button { background: royalblue; color: white; border: none; padding: 10px 20px; border-radius: 999px; font-size: 18px; }
  button:hover { background: gold; color: black; }
</style>
<button>Play</button>
```

Move your mouse over the button in the preview. The `:hover` rule only applies while you're pointing at it.

| Pseudo-class | Applies when… |
| --- | --- |
| `:hover` | the mouse is over the element |
| `:focus` | the element is selected for typing or keyboard (clicked or reached with Tab) |
| `:active` | it's being pressed down |
| `:first-child` / `:last-child` | it's the first / last inside its parent |
| `:nth-child(…)` | it's at a certain position |

On touch screens there's no mouse pointer, so `:hover` is a bonus, not something people **need** to use your page.

```try
--- lang
html
--- title
Hover links
--- steps
1. When the mouse is over a link in `nav`, make it `tomato` and underlined.
--- starter
<style>
  nav a { color: navy; text-decoration: none; margin-right: 12px; }

</style>
<nav>
  <a href="#">Home</a>
  <a href="#">Games</a>
</nav>
--- tests
test("There's a nav a:hover rule", () => check(cssRule("nav a:hover") !== null, "Write nav a:hover { ... }"));
test("Hovered links are tomato and underlined", () => { const r = cssRule("nav a:hover"); expect([r.color, r.textDecoration.split(" ")[0] || r.textDecorationLine]).toEqual(["tomato", "underline"]); });
--- hint
`nav a:hover { color: tomato; text-decoration: underline; }`
--- solution
<style>
  nav a { color: navy; text-decoration: none; margin-right: 12px; }
  nav a:hover {
    color: tomato;
    text-decoration: underline;
  }
</style>
<nav>
  <a href="#">Home</a>
  <a href="#">Games</a>
</nav>
```

```quiz
--- kind
choice
--- question
Which style runs while the mouse is over a button?
--- right
`button:hover`
--- wrong
`button:mouse`
`button.hover`
```

## `:focus`: where am I typing?

`:focus` styles the element that's **selected** right now: the text box you clicked into, or the button you reached with the Tab key. Good focus styles help everyone, and they're essential for people who use a keyboard instead of a mouse:

```html run
<style>
  input { padding: 8px; border: 2px solid #ccc; border-radius: 6px; font-size: 16px; }
  input:focus { border-color: dodgerblue; outline: none; box-shadow: 0 0 6px dodgerblue; }
</style>
<input placeholder="Click here to type">
<input placeholder="Then press Tab">
```

Remember Topic 8: never remove the focus outline **without** replacing it with something else that's easy to see, like the glow above.

```quiz
--- kind
choice
--- question
When does `input:focus` apply?
--- right
While you're typing in the box (it has focus)
--- wrong
When the mouse is over it
After the form is sent
```

```quiz
--- kind
choice
--- question
Why style `:focus` as well as `:hover`?
--- right
Keyboard users never hover, but they do focus
--- wrong
Because `:hover` is old
It isn't needed
```

## `:nth-child`: pick by position

`:nth-child()` selects children by their **position** in their parent. Counting starts at **1** (not 0 like JavaScript):

| Selector | Picks |
| --- | --- |
| `li:nth-child(2)` | the 2nd item |
| `li:nth-child(odd)` | 1st, 3rd, 5th… |
| `li:nth-child(even)` | 2nd, 4th, 6th… |
| `li:first-child` | the first item |
| `li:last-child` | the last item |

"Zebra stripes" (every other row a different colour) make long lists and tables much easier to read:

```html run
<style>
  li { padding: 6px; list-style: none; }
  li:nth-child(even) { background: lemonchiffon; }
  li:first-child { font-weight: bold; }
</style>
<ul>
  <li>Item 1 (first)</li>
  <li>Item 2</li>
  <li>Item 3</li>
  <li>Item 4</li>
</ul>
```

```try
--- lang
html
--- title
Zebra table
--- steps
1. Give every **even** `tr` a `#f0f0f0` background.
--- starter
<style>
  td { padding: 6px 12px; }

</style>
<table>
  <tr><td>Ana</td><td>120</td></tr>
  <tr><td>Ben</td><td>95</td></tr>
  <tr><td>Cleo</td><td>140</td></tr>
  <tr><td>Dan</td><td>60</td></tr>
</table>
--- tests
test("Even rows are light grey, odd rows are not", () => expect(findAll("tr").map((r) => getComputedStyle(r).backgroundColor === "rgb(240, 240, 240)")).toEqual([false, true, false, true]));
--- hint
`tr:nth-child(even) { background: #f0f0f0; }`
--- solution
<style>
  td { padding: 6px 12px; }
  tr:nth-child(even) { background: #f0f0f0; }
</style>
<table>
  <tr><td>Ana</td><td>120</td></tr>
  <tr><td>Ben</td><td>95</td></tr>
  <tr><td>Cleo</td><td>140</td></tr>
  <tr><td>Dan</td><td>60</td></tr>
</table>
```

```quiz
--- kind
choice
--- question
Which colours every second row?
--- right
`tr:nth-child(even)`
--- wrong
`tr:second`
`tr:nth(2)`
```

## `transition`: smooth changes

Without a transition, a hover change happens **instantly**. With `transition`, the browser **glides** from the old style to the new one:

```
transition: 0.3s;
```

That means "whenever a style changes, take 0.3 seconds to get there". This is the card's example:

```html run
<style>
  button { background: royalblue; color: white; border: none; padding: 10px 20px; font-size: 18px; border-radius: 8px; }
  button:hover {
    background: gold;
    transition: 0.3s;
  }
</style>
<button>Start</button>
```

Hover over it, then move away. Notice it glides **to** gold, but snaps **back** instantly. That's because the `transition` is only in the `:hover` rule, so it only applies while hovering. The better way is to put `transition` on the **normal** rule, so it works in both directions:

```html run
<style>
  button {
    background: royalblue; color: white; border: none; padding: 10px 20px; font-size: 18px; border-radius: 8px;
    transition: 0.3s;
  }
  button:hover { background: gold; color: black; }
</style>
<button>Smooth both ways</button>
```

You can say **which** property to animate, and how: `transition: background-color 0.3s ease;`. Between `0.2s` and `0.4s` feels snappy; slower can feel sluggish.

```try
--- lang
html
--- title
Smooth card
--- steps
1. Give `.card` `transition: 0.3s;` (on the normal rule).
2. When hovered, give it a `box-shadow` of `0 8px 20px rgba(0, 0, 0, 0.3)`.
--- starter
<style>
  .card { background: white; padding: 20px; border-radius: 12px; border: 1px solid #ddd; width: 200px; }

</style>
<div class="card">Hover me!</div>
--- tests
test("The card has a 0.3s transition", () => expect(getComputedStyle(find(".card")).transitionDuration).toBe("0.3s"));
test("Hovered cards get a shadow", () => check(cssRule(".card:hover") && cssRule(".card:hover").boxShadow.includes("20px"), "Write .card:hover { box-shadow: 0 8px 20px rgba(0, 0, 0, 0.3); }"));
--- hint
Add `transition: 0.3s;` to `.card`, and write a `.card:hover` rule.
--- solution
<style>
  .card { background: white; padding: 20px; border-radius: 12px; border: 1px solid #ddd; width: 200px; }
  .card { transition: 0.3s; }
  .card:hover { box-shadow: 0 8px 20px rgba(0, 0, 0, 0.3); }
</style>
<div class="card">Hover me!</div>
```

```quiz
--- kind
choice
--- question
What does `transition: background 0.3s;` do?
--- right
Changes the background smoothly over 0.3 seconds
--- wrong
Waits 0.3 seconds, then changes it
Changes it 3 times
```

## Hover effects people love

```html run
<style>
  .grow, .lift, .glow { display: inline-block; padding: 12px 18px; margin: 8px; border-radius: 8px; background: mediumseagreen; color: white; transition: 0.25s; }
  .grow:hover { transform: scale(1.1); }
  .lift:hover { transform: translateY(-6px); box-shadow: 0 6px 12px rgba(0, 0, 0, 0.3); }
  .glow:hover { box-shadow: 0 0 15px gold; }
</style>
<span class="grow">Grow</span>
<span class="lift">Lift</span>
<span class="glow">Glow</span>
```

`transform: scale(1.1)` makes something 10% bigger, and `translateY(-6px)` moves it up. Topic 16 covers `transform` properly.

```quiz
--- kind
choice
--- question
Which hover effect lifts a card up a little?
--- right
`.card:hover { transform: translateY(-4px); }`
--- wrong
`.card:hover { display: none; }`
`.card:hover { width: 0; }`
```

```quiz
--- kind
choice
--- question
Where do you put the `transition` for a smooth hover?
--- right
On the normal state (like `.card`), not only on `:hover`
--- wrong
Only on `:hover`
On the `<html>`
```

## Common mistakes

**1. A space before the colon.** `button :hover` means "anything hovered **inside** a button". Write `button:hover`, with no space.

**2. Transition only on `:hover`.** It glides in but snaps back. Put it on the normal rule.

**3. Removing focus outlines.** Keyboard users can't see where they are. Replace, don't remove.

**4. Important things only on hover.** Phones can't hover. Make sure everything works without it.

**5. Counting from 0.** `:nth-child(1)` is the first item.

```quiz
--- kind
choice
--- question
Why is `button: hover` broken?
--- right
There must be no space before `:hover`
--- wrong
`hover` needs capitals
Buttons can't hover
```

## Recap

- Pseudo-classes style a **state**: `:hover`, `:focus`, `:active`.
- `:nth-child(even)`, `:first-child` and `:last-child` pick by position.
- `transition: 0.3s;` makes changes glide. Put it on the normal rule.
- Make sure keyboard users can see `:focus`, and that nothing important needs hover.

```exercise
--- lang
html
--- title
Hover colour
--- case
Buttons should react when the mouse is over them. When hovered, the button's background should be `gold`.
--- steps
1. When hovered, the button's background should be `gold`.
--- starter
<style>
  button { background: royalblue; color: white; border: none; padding: 10px 20px; }

</style>
<button>Play</button>
--- tests
test("Hovered buttons are gold", () => expect((cssRule("button:hover") || {}).backgroundColor).toBe("gold"));
--- hint
`button:hover { background: gold; }`
--- solution
<style>
  button { background: royalblue; color: white; border: none; padding: 10px 20px; }
  button:hover { background: gold; }
</style>
<button>Play</button>
```

```exercise
--- lang
html
--- title
Fix the space
--- case
This hover effect never works, because there's a space before `:hover`. Fix the selector so hovering the link makes it red.
--- prompt
This hover effect never works. There's a space where there shouldn't be one.
--- steps
1. Fix the selector so hovering the link makes it red.
--- starter
<style>
  a :hover { color: red; }
</style>
<a href="#">Hover me</a>
--- tests
test("There's an a:hover rule that makes it red", () => expect((cssRule("a:hover") || {}).color).toBe("red"));
--- hint
No space between `a` and `:hover`.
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
Glowing input
--- case
People should see which box they're typing in. When the input has focus, give it a `2px solid dodgerblue` border.
--- steps
1. When the input has focus, give it a `2px solid dodgerblue` border.
--- starter
<style>
  input { padding: 8px; border: 2px solid #ccc; }

</style>
<input placeholder="Your name">
--- tests
test("Focused inputs get a blue border", () => { const r = cssRule("input:focus"); check(r && r.borderTopColor === "dodgerblue" && r.borderTopStyle === "solid", "Write input:focus { border: 2px solid dodgerblue; }"); });
--- hint
`input:focus { border: 2px solid dodgerblue; }`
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
Odd stripes
--- case
Stripes make long lists easier to read. Give the **odd** list items a `lavender` background.
--- steps
1. Give the **odd** list items a `lavender` background.
--- starter
<style>

</style>
<ul>
  <li>Mon</li><li>Tue</li><li>Wed</li><li>Thu</li><li>Fri</li>
</ul>
--- tests
test("Odd items are lavender", () => expect(findAll("li").map((l) => getComputedStyle(l).backgroundColor === "rgb(230, 230, 250)")).toEqual([true, false, true, false, true]));
--- hint
`li:nth-child(odd) { background: lavender; }`
--- solution
<style>
  li:nth-child(odd) { background: lavender; }
</style>
<ul>
  <li>Mon</li><li>Tue</li><li>Wed</li><li>Thu</li><li>Fri</li>
</ul>
```

```exercise
--- lang
html
--- title
First and last
--- case
Make the **first** `li` bold, and remove the bottom border from the **last** `li`.
--- steps
1. Make the **first** `li` bold.
2. Remove the bottom border from the **last** `li`.
--- starter
<style>
  li { list-style: none; padding: 8px; border-bottom: 1px solid #ccc; }

</style>
<ul>
  <li>Title</li><li>Two</li><li>Three</li>
</ul>
--- tests
test("The first item is bold", () => expect(getComputedStyle(findAll("li")[0]).fontWeight).toBe("700"));
test("The last item has no bottom border", () => expect(getComputedStyle(findAll("li")[2]).borderBottomStyle).toBe("none"));
test("The middle item keeps its border", () => expect(getComputedStyle(findAll("li")[1]).borderBottomStyle).toBe("solid"));
--- hint
`li:first-child { ... }` and `li:last-child { border-bottom: none; }`
--- solution
<style>
  li { list-style: none; padding: 8px; border-bottom: 1px solid #ccc; }
  li:first-child { font-weight: bold; }
  li:last-child { border-bottom: none; }
</style>
<ul>
  <li>Title</li><li>Two</li><li>Three</li>
</ul>
```

```exercise
--- lang
html
--- title
The third one
--- case
Only the third box is special. Make the **3rd** `.box` `gold` using `:nth-child(3)`.
--- steps
1. Make only the **3rd** `.box` `gold`, using `:nth-child(3)`.
--- starter
<style>
  .box { display: inline-block; width: 50px; height: 50px; background: lightgray; margin: 4px; }

</style>
<div class="row"><div class="box"></div><div class="box"></div><div class="box"></div><div class="box"></div></div>
--- tests
test("Only the third box is gold", () => expect(findAll(".box").map((b) => getComputedStyle(b).backgroundColor === "rgb(255, 215, 0)")).toEqual([false, false, true, false]));
--- hint
`.box:nth-child(3) { background: gold; }`
--- solution
<style>
  .box { display: inline-block; width: 50px; height: 50px; background: lightgray; margin: 4px; }
  .box:nth-child(3) { background: gold; }
</style>
<div class="row"><div class="box"></div><div class="box"></div><div class="box"></div><div class="box"></div></div>
```

```exercise
--- lang
html
--- title
Smooth both ways
--- case
This button glides to gold but snaps back, because the transition is only on the hover rule. Move `transition: 0.3s;` from `:hover` to the normal `button` rule so it's smooth both ways.
--- prompt
This button glides to gold, but snaps back. Move the transition so it's smooth both ways.
--- steps
1. Move `transition: 0.3s;` from the `:hover` rule to the normal `button` rule.
--- starter
<style>
  button { background: royalblue; color: white; border: none; padding: 10px 20px; }
  button:hover { background: gold; transition: 0.3s; }
</style>
<button>Start</button>
--- tests
test("The normal button has the 0.3s transition", () => expect(getComputedStyle(find("button")).transitionDuration).toBe("0.3s"));
test("The hover rule still makes it gold", () => expect((cssRule("button:hover") || {}).backgroundColor).toBe("gold"));
--- hint
Cut `transition: 0.3s;` and paste it into the first rule.
--- solution
<style>
  button { background: royalblue; color: white; border: none; padding: 10px 20px; transition: 0.3s; }
  button:hover { background: gold; }
</style>
<button>Start</button>
```

```exercise
--- lang
html
--- title
Grow on hover
--- case
Icons should grow a little when you point at them. Give `.icon` `transition: 0.2s;`, and on hover make it bigger with `transform: scale(1.2);`.
--- steps
1. Give `.icon` `transition: 0.2s;`.
2. On hover, make it bigger with `transform: scale(1.2);`.
--- starter
<style>
  .icon { display: inline-block; font-size: 40px; }

</style>
<span class="icon">🚀</span>
--- tests
test("The icon has a 0.2s transition", () => expect(getComputedStyle(find(".icon")).transitionDuration).toBe("0.2s"));
test("Hovered icons grow by 1.2", () => expect((cssRule(".icon:hover") || {}).transform).toBe("scale(1.2)"));
--- hint
`.icon:hover { transform: scale(1.2); }`
--- solution
<style>
  .icon { display: inline-block; font-size: 40px; }
  .icon { transition: 0.2s; }
  .icon:hover { transform: scale(1.2); }
</style>
<span class="icon">🚀</span>
```

```exercise
--- lang
html
--- title
Pressed button
--- case
A button should feel pressed when you click it. While it's being pressed (`:active`), move it down with `transform: translateY(2px);`.
--- steps
1. While the button is being pressed (`:active`), move it down with `transform: translateY(2px);`.
--- starter
<style>
  button { background: tomato; color: white; border: none; padding: 10px 20px; }

</style>
<button>Press me</button>
--- tests
test("Pressed buttons move down 2px", () => expect((cssRule("button:active") || {}).transform).toBe("translateY(2px)"));
--- hint
`button:active { transform: translateY(2px); }`
--- solution
<style>
  button { background: tomato; color: white; border: none; padding: 10px 20px; }
  button:active { transform: translateY(2px); }
</style>
<button>Press me</button>
```

```exercise
--- lang
html
--- title
Challenge: a lively menu
--- case
Make a lively menu. `.menu a` has `transition: 0.3s;`, padding `8px 14px` and no underline. `.menu a:hover` gets a `gold` background. `.menu a:focus` gets a `2px solid navy` outline. `.menu a:first-child` is bold.
--- steps
1. `.menu a`: `transition: 0.3s;`, padding `8px 14px`, no underline.
2. `.menu a:hover`: `gold` background.
3. `.menu a:focus`: a `2px solid navy` outline.
4. `.menu a:first-child`: bold.
--- starter
<style>
  .menu { display: flex; gap: 6px; }

</style>
<nav class="menu">
  <a href="#">Home</a>
  <a href="#">Games</a>
  <a href="#">Help</a>
</nav>
--- tests
test("Menu links have a 0.3s transition, padding and no underline", () => { const s = getComputedStyle(find(".menu a")); expect([s.transitionDuration, s.paddingTop, s.paddingLeft, s.textDecorationLine]).toEqual(["0.3s", "8px", "14px", "none"]); });
test("Hovered links are gold", () => expect((cssRule(".menu a:hover") || {}).backgroundColor).toBe("gold"));
test("Focused links get a navy outline", () => { const r = cssRule(".menu a:focus"); check(r && r.outlineStyle === "solid" && r.outlineColor === "navy", "Write .menu a:focus { outline: 2px solid navy; }"); });
test("The first link is bold", () => expect(getComputedStyle(findAll(".menu a")[0]).fontWeight).toBe("700"));
--- hint
Four rules, all starting with `.menu a`.
--- solution
<style>
  .menu { display: flex; gap: 6px; }
  .menu a {
    transition: 0.3s;
    padding: 8px 14px;
    text-decoration: none;
  }
  .menu a:hover { background: gold; }
  .menu a:focus { outline: 2px solid navy; }
  .menu a:first-child { font-weight: bold; }
</style>
<nav class="menu">
  <a href="#">Home</a>
  <a href="#">Games</a>
  <a href="#">Help</a>
</nav>
```
