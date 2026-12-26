---
number: 5
title: The Cascade & Specificity
tagline: Which rule wins the style battle?
status: full
minutes: 15
---

Sometimes two rules try to style the same thing. Who wins? Here are the 3 rules of the battle!

## 1. The later rule wins

When two rules are the same, the **lower** one wins.

```html run
<style>
  p { color: blue; }
  p { color: green; }
</style>
<p>I'm green!</p>
```

```try
--- lang
html
--- title
Last one wins
--- steps
1. Under the orange rule, type `h1 { color: purple; }`
--- starter
<style>
  h1 { color: orange; }

</style>
<h1>Who wins?</h1>
--- tests
test("The heading is purple", () => expect(getComputedStyle(find("h1")).color).toBe("rgb(128, 0, 128)"));
--- hint
Type it on the empty line.
--- solution
<style>
  h1 { color: orange; }
  h1 { color: purple; }
</style>
<h1>Who wins?</h1>
```

```quiz
--- kind
choice
--- question
Which colour wins?
--- code
h1 { color: red; }
h1 { color: green; }
--- right
Green
--- wrong
Red
Brown
```

## 2. The more exact selector wins

```video
--- src
css-specificity.mp4
--- title
When rules fight, which colour wins?
--- length
1 min 11 s
```

| Place | Selector |
| --- | --- |
| 🥇 | `#id` |
| 🥈 | `.class` |
| 🥉 | `tag` |

```html run
<style>
  .note { color: green; }
  p { color: blue; }
</style>
<p>Blue</p>
<p class="note">Green: the class beats the tag!</p>
```

```try
--- lang
html
--- title
Beat the tag
--- steps
1. On the empty line, type `.warning { color: red; }`
--- starter
<style>

  p { color: gray; }
</style>
<p>Normal</p>
<p class="warning">Danger!</p>
--- tests
test("The warning is red", () => expect(getComputedStyle(find(".warning")).color).toBe("rgb(255, 0, 0)"));
--- hint
The class wins, even though it's higher up.
--- solution
<style>
  .warning { color: red; }
  p { color: gray; }
</style>
<p>Normal</p>
<p class="warning">Danger!</p>
```

```quiz
--- kind
choice
--- question
Which wins: a class `.big` or the tag `p`?
--- right
The class `.big`
--- wrong
The tag `p`
Neither
```

## 3. Children copy their parents

Set the colour on `body`, and everything inside gets it too!

```try
--- lang
html
--- title
One rule for all
--- steps
1. Type `body { color: navy; }`
--- starter
<style>

</style>
<h1>Title</h1>
<p>Words</p>
--- tests
test("Everything is navy", () => expect(findAll("h1, p").map((e) => getComputedStyle(e).color)).toEqual(["rgb(0, 0, 128)", "rgb(0, 0, 128)"]));
--- hint
Type it inside `<style>`.
--- solution
<style>
  body { color: navy; }
</style>
<h1>Title</h1>
<p>Words</p>
```

```quiz
--- kind
choice
--- question
The `<body>` is purple. What colour is its text inside?
--- right
Purple
--- wrong
Black
No colour
```

## What you learned

- Same rules: the **later** one wins.
- `#id` beats `.class` beats `tag`.
- Text styles flow down from parents to children.

```exercise
--- lang
html
--- title
Change the winner
--- case
Two rules fight, and the last one wins. Change `green` in the **second** rule to `teal`.
--- steps
1. Change `green` in the **second** rule to `teal`.
--- starter
<style>
  p { color: blue; }
  p { color: green; }
</style>
<p>What colour am I?</p>
--- tests
test("The paragraph is teal", () => expect(getComputedStyle(find("p")).color).toBe("rgb(0, 128, 128)"));
--- hint
The second rule wins, so change that one.
--- solution
<style>
  p { color: blue; }
  p { color: teal; }
</style>
<p>What colour am I?</p>
```

```exercise
--- lang
html
--- title
Orange highlight
--- case
Highlighted words should be orange. On the empty line, type `.highlight { color: orange; }`
--- steps
1. On the empty line, type `.highlight { color: orange; }`
--- starter
<style>

  p { color: black; }
</style>
<p class="highlight">Highlighted</p>
--- tests
test("The highlight is orange", () => expect(getComputedStyle(find(".highlight")).color).toBe("rgb(255, 165, 0)"));
--- hint
The class beats the tag.
--- solution
<style>
  .highlight { color: orange; }
  p { color: black; }
</style>
<p class="highlight">Highlighted</p>
```

```exercise
--- lang
html
--- title
Green buy button
--- case
The Buy button should be green. An id beats a class: add `#buy { background: green; }` under the `.btn` rule.
--- steps
1. Add `#buy { background: green; }` under the `.btn` rule.
--- starter
<style>
  .btn { background: lightgray; }

</style>
<button class="btn" id="buy">Buy</button>
--- tests
test("The buy button is green", () => expect(getComputedStyle(find("#buy")).backgroundColor).toBe("rgb(0, 128, 0)"));
--- hint
The id beats the class.
--- solution
<style>
  .btn { background: lightgray; }
  #buy { background: green; }
</style>
<button class="btn" id="buy">Buy</button>
```

```exercise
--- lang
html
--- title
One font for all
--- case
Give the `body` the font `Arial, sans-serif`, and everything inside will use it too.
--- steps
1. Give the `body` the font `Arial, sans-serif`.
--- starter
<style>

</style>
<h1>Title</h1>
<p>Words</p>
--- tests
test("Everything uses Arial", () => check(findAll("h1, p").every((e) => getComputedStyle(e).fontFamily.toLowerCase().includes("arial")), "body { font-family: Arial, sans-serif; }"));
--- hint
`body { font-family: Arial, sans-serif; }`
--- solution
<style>
  body { font-family: Arial, sans-serif; }
</style>
<h1>Title</h1>
<p>Words</p>
```

```exercise
--- lang
html
--- title
My own colour
--- case
Make the `body` text `navy`, and give the `h1` its own colour: `tomato`.
--- steps
1. Make the `body` `navy`.
2. Make the `h1` `tomato`.
--- starter
<style>

</style>
<h1>Title</h1>
<p>Words</p>
--- tests
test("The heading is tomato", () => expect(getComputedStyle(find("h1")).color).toBe("rgb(255, 99, 71)"));
test("The paragraph is navy", () => expect(getComputedStyle(find("p")).color).toBe("rgb(0, 0, 128)"));
--- hint
`body { color: navy; }` and `h1 { color: tomato; }`
--- solution
<style>
  body { color: navy; }
  h1 { color: tomato; }
</style>
<h1>Title</h1>
<p>Words</p>
```

```exercise
--- lang
html
--- title
Challenge: gold winner
--- case
Make the `#winner` paragraph `gold` with a new rule. Don't change the other rule.
--- steps
1. Add a rule so `#winner` is `gold`. Don't change the other rule.
--- starter
<style>
  .player { color: black; }

</style>
<p class="player" id="winner">Ana: 1st</p>
<p class="player">Ben: 2nd</p>
--- tests
test("The winner is gold", () => expect(getComputedStyle(find("#winner")).color).toBe("rgb(255, 215, 0)"));
test("Ben is still black", () => expect(getComputedStyle(findAll("p")[1]).color).toBe("rgb(0, 0, 0)"));
--- hint
`#winner { color: gold; }`
--- solution
<style>
  .player { color: black; }
  #winner { color: gold; }
</style>
<p class="player" id="winner">Ana: 1st</p>
<p class="player">Ben: 2nd</p>
```
