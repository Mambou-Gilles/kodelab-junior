---
number: 5
title: The Cascade & Specificity
tagline: How CSS decides which rule wins when rules disagree.
status: full
minutes: 40
---

The card shows a style battle: two rules both trying to colour the same paragraph, a podium where `#id` beats `.class` beats `tag`, and styles flowing from the `body` down into the elements inside it. As your CSS grows, rules **will** disagree. Knowing who wins is the difference between "Why isn't my CSS working?!" and fixing it in seconds.

## When two rules match

Look at this. Both rules select the same paragraph, but they ask for different colours:

```html run
<style>
  p { color: blue; }
  p { color: green; }
</style>
<p>Am I blue or green?</p>
```

It's green. CSS stands for **Cascading** Style Sheets: rules flow down the page like a waterfall, and when two **equal** rules disagree, the **later one wins**.

Only the properties that clash are replaced. Everything else from both rules still applies:

```html run
<style>
  p { color: blue; font-size: 24px; }
  p { color: green; }
</style>
<p>Green (later rule) AND 24px (no clash)</p>
```

```try
--- lang
html
--- title
Last one wins
--- prompt
Without deleting anything, make the heading `purple`.
--- steps
1. Add a new rule **after** the existing one that sets the `h1` colour to `purple`.
--- starter
<style>
  h1 { color: orange; }

</style>
<h1>Who wins?</h1>
--- tests
test("The heading is purple", () => expect(getComputedStyle(find("h1")).color).toBe("rgb(128, 0, 128)"));
test("The orange rule is still there", () => check(source().includes("color: orange"), "Don't delete the orange rule: add a new one after it."));
--- hint
`h1 { color: purple; }` on the next line.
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
Two rules with the same selector set `color`. Which wins?
--- code
p { color: red; }
p { color: blue; }
--- right
The later one: blue
--- wrong
The first one: red
They mix into purple
```

## Specificity: more specific beats more general

The "later wins" rule only applies when both rules are **equally specific**. A more **specific** selector beats a more general one, wherever it is:

```html run
<style>
  .note { color: green; }
  p { color: blue; }
</style>
<p>Normal paragraph: blue</p>
<p class="note">Note paragraph: still green, even though the p rule comes later!</p>
```

This is the card's example. The `p` rule is later, but `.note` is more specific, so it wins.

Think of it as a podium:

| Place | Selector | Example | Why |
| --- | --- | --- | --- |
| 🥇 1st | id | `#hero` | there's only one on the page: very specific |
| 🥈 2nd | class | `.note` | a chosen group |
| 🥉 3rd | tag | `p` | every element of that kind: very general |

And above all three: an **inline** `style="..."` attribute beats any of them.

```html run
<style>
  #special { color: crimson; }
  .note { color: green; }
  p { color: blue; }
</style>
<p class="note" id="special">I have a tag, a class AND an id. The id wins: crimson.</p>
<p class="note" id="special" style="color: orange;">Inline beats everything: orange.</p>
```

```try
--- lang
html
--- title
Beat the tag
--- prompt
Every paragraph is gray. Make only the warning red, **without** moving or deleting the `p` rule.
--- steps
1. Write a rule for the class `warning` that makes it `red`.
--- starter
<style>

  p { color: gray; }
</style>
<p>Normal message</p>
<p class="warning">Danger!</p>
--- tests
test("The warning is red", () => expect(getComputedStyle(find(".warning")).color).toBe("rgb(255, 0, 0)"));
test("The normal message is still gray", () => expect(getComputedStyle(findAll("p")[0]).color).toBe("rgb(128, 128, 128)"));
--- hint
A class beats a tag, even if the class rule comes first: `.warning { color: red; }`
--- solution
<style>
  .warning { color: red; }
  p { color: gray; }
</style>
<p>Normal message</p>
<p class="warning">Danger!</p>
```

```quiz
--- kind
choice
--- question
`<p class="note">` has `p { color: red; }` and `.note { color: green; }`. What colour is it?
--- right
Green: a class is more specific than a tag
--- wrong
Red
Black
```

## Counting specificity

```video
--- src
css-specificity.mp4
--- title
When rules fight, which colour wins?
--- length
1 min 11 s
```

When selectors combine, you can count. Each selector gets a score of three numbers: **ids, classes, tags**. Compare from the left, like comparing medals: one gold beats any number of silvers.

| Selector | Ids | Classes | Tags | Score |
| --- | --- | --- | --- | --- |
| `p` | 0 | 0 | 1 | 0-0-1 |
| `nav a` | 0 | 0 | 2 | 0-0-2 |
| `.card` | 0 | 1 | 0 | 0-1-0 |
| `.card p` | 0 | 1 | 1 | 0-1-1 |
| `#hero` | 1 | 0 | 0 | 1-0-0 |

```html run
<style>
  .card p { color: purple; }  /* 0-1-1 */
  p { color: blue; }          /* 0-0-1 */
</style>
<div class="card"><p>Purple: .card p (0-1-1) beats p (0-0-1)</p></div>
```

You don't need to calculate this often. Just remember: **id > class > tag**, and more parts beat fewer.

```quiz
--- kind
choice
--- question
Which selector is the most specific?
--- right
`#main`
--- wrong
`.box`
`div`
--- why
Ids beat classes, and classes beat tags.
```

```quiz
--- kind
choice
--- question
Which wins: `.card p` or `p`?
--- right
`.card p`
--- wrong
`p`
Whichever is first
```

## Inheritance: children copy their parents

Some styles flow **down** from an element into everything inside it. This is called **inheritance**. Set the font and colour on the `body`, and every heading and paragraph inside gets them too:

```html run
<style>
  body {
    font-family: Arial, sans-serif;
    color: navy;
  }
</style>
<h1>I'm navy Arial</h1>
<p>So am I, and I didn't need my own rule!</p>
```

| Inherited (text styles) | Not inherited (box styles) |
| --- | --- |
| `color`, `font-family`, `font-size`, `font-weight`, `line-height`, `text-align` | `background-color`, `border`, `padding`, `margin`, `width` |

That makes sense: you want the text inside a box to match, but you wouldn't want every paragraph inside a box to get its own border too.

An inherited style is the **weakest** of all. Any rule that targets the element directly beats it:

```html run
<style>
  body { color: navy; }
  h1 { color: tomato; }
</style>
<h1>Tomato: my own rule beats what I inherited</h1>
<p>Navy: inherited from body</p>
```

```try
--- lang
html
--- title
Style everything at once
--- steps
1. With **one** rule on the `body`, make all the text `darkslategray` and `Georgia, serif`.
--- starter
<style>

</style>
<h1>Story time</h1>
<p>The robot found a key.</p>
<p>It opened a tiny door.</p>
--- tests
test("Every piece of text is dark slate gray", () => expect(findAll("h1, p").map((e) => getComputedStyle(e).color)).toEqual(["rgb(47, 79, 79)", "rgb(47, 79, 79)", "rgb(47, 79, 79)"]));
test("Every piece of text uses Georgia", () => check(findAll("h1, p").every((e) => getComputedStyle(e).fontFamily.toLowerCase().includes("georgia")), "Put font-family on the body."));
test("You only styled the body", () => check(/body\s*\{/.test(source()) && !/\b(h1|p)\s*\{/.test(source()), "Use one body rule, and let the others inherit."));
--- hint
`body { color: darkslategray; font-family: Georgia, serif; }`
--- solution
<style>
  body {
    color: darkslategray;
    font-family: Georgia, serif;
  }
</style>
<h1>Story time</h1>
<p>The robot found a key.</p>
<p>It opened a tiny door.</p>
```

```quiz
--- kind
choice
--- question
You set `color: navy` on `<body>`. What colour are its paragraphs?
--- right
Navy: children inherit text colour
--- wrong
Black, always
No colour
```

## `!important`: the emergency button

Adding `!important` after a value makes it beat almost everything:

```html run
<style>
  #title { color: blue; }
  h1 { color: red !important; }
</style>
<h1 id="title">Red, because of !important</h1>
```

It's tempting, but avoid it. If everything is important, nothing is, and your CSS becomes a fight. Use a more specific selector instead.

```quiz
--- kind
choice
--- question
When should you use `!important`?
--- right
Almost never: it makes CSS hard to fix later
--- wrong
On every rule
Whenever a colour looks wrong
```

```quiz
--- kind
choice
--- question
What does `!important` do?
--- right
Makes that declaration win over normal ones
--- wrong
Makes the text bigger
Deletes other rules
```

## Debugging "my CSS isn't working!"

When a style doesn't apply, check in this order:

1. **Spelling and punctuation.** Is the property right? Is there a `:` and `;`?
2. **The selector.** Does it actually match? Is the dot or hash there?
3. **Something more specific wins.** Is there an id or class rule for the same property?
4. **A later rule wins.** Is there another rule further down?

The browser's **DevTools** show you exactly which rule won. Right-click an element, choose **Inspect**, and look at the **Styles** panel: losing styles are crossed out.

```quiz
--- kind
choice
--- question
Your CSS isn't working. What is a good first check?
--- right
Inspect the element and see which rules are crossed out
--- wrong
Delete the whole file
Add `!important` everywhere
```

```quiz
--- kind
choice
--- question
A rule is crossed out in DevTools. What does it mean?
--- right
Another rule beat it
--- wrong
The browser is broken
The file didn't save
```

## Common mistakes

**1. Adding rules lower down and expecting them to win.** They only win against equally specific rules.

**2. Using ids for everything.** They're so strong that they're hard to override later. Prefer classes.

**3. Expecting backgrounds to inherit.** Box styles like `background-color` and `border` don't flow down.

**4. Reaching for `!important`.** Fix the selector instead.

```quiz
--- kind
choice
--- question
`.title { color: red; }` doesn't work on `<h1 id="title">`. Why?
--- right
It is an id, so the selector should be `#title`
--- wrong
Headings can't be red
Classes need capitals
```

## Recap

- When equal rules clash, the **later** one wins.
- More specific selectors win: **inline > id > class > tag**.
- Text styles (colour, font) are **inherited** from parents; box styles aren't.
- Inherited styles lose to any direct rule.
- Avoid `!important`. Use DevTools to see which rule won.

```exercise
--- lang
html
--- title
Which colour?
--- case
Two rules fight over the paragraph's colour. Run the page and see which one wins, then change the **second** rule (not the first) so the paragraph is `teal`.
--- prompt
Run the page and look at the paragraph's colour.
--- steps
1. Change the **second** rule (not the first) so the paragraph is `teal`.
--- starter
<style>
  p { color: blue; }
  p { color: green; }
</style>
<p>What colour am I?</p>
--- tests
test("The paragraph is teal", () => expect(getComputedStyle(find("p")).color).toBe("rgb(0, 128, 128)"));
test("The first rule is still blue", () => check(/p\s*\{\s*color:\s*blue;/.test(source()), "Leave the first rule as it is: the later rule wins."));
--- hint
The later rule wins, so change `green` to `teal`.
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
Fix the order
--- case
The special box should be gold, but it's white: two equally specific rules are in the wrong order, and the later one wins. Swap them so `.special` with gold comes last.
--- prompt
The special box should be gold, but it's white. Two equally specific rules are in the wrong order.
--- steps
1. Swap the two rules so `.special` (gold) comes last.
--- starter
<style>
  .special { background: gold; }
  .special { background: white; }
</style>
<div class="box special">Special offer</div>
--- tests
test("The special box is gold", () => expect(getComputedStyle(find(".special")).backgroundColor).toBe("rgb(255, 215, 0)"));
--- hint
Both selectors are the same, so the later one wins. Put the gold rule second.
--- solution
<style>
  .special { background: white; }
  .special { background: gold; }
</style>
<div class="box special">Special offer</div>
```

```exercise
--- lang
html
--- title
Class beats tag
--- case
Highlighted paragraphs should be orange, but you may not change the `p` rule. Add a rule for `.highlight` (placed **before** the `p` rule) that makes them `orange`, and let the more specific selector win.
--- steps
1. Without changing the `p` rule, make `.highlight` paragraphs `orange` with a new rule placed **before** it.
--- starter
<style>

  p { color: black; }
</style>
<p>Plain</p>
<p class="highlight">Highlighted</p>
--- tests
test("The highlighted paragraph is orange", () => expect(getComputedStyle(find(".highlight")).color).toBe("rgb(255, 165, 0)"));
test("The new rule comes before the p rule", () => check(source().indexOf(".highlight") > -1 && source().indexOf(".highlight") < source().indexOf("p {"), "Put .highlight { ... } on the empty line above."));
--- hint
`.highlight { color: orange; }` on the empty line.
--- solution
<style>
  .highlight { color: orange; }
  p { color: black; }
</style>
<p>Plain</p>
<p class="highlight">Highlighted</p>
```

```exercise
--- lang
html
--- title
Id beats class
--- case
The Buy button should be green, but the class makes every button grey. Add a rule for `#buy` that gives it a `green` background, so the id beats `.btn`.
--- prompt
The class makes the button gray. One button has an id.
--- steps
1. Add a rule for `#buy` that makes its background `green`, so it beats `.btn`.
--- starter
<style>
  .btn { background: lightgray; }

</style>
<button class="btn">Cancel</button>
<button class="btn" id="buy">Buy</button>
--- tests
test("The buy button is green", () => expect(getComputedStyle(find("#buy")).backgroundColor).toBe("rgb(0, 128, 0)"));
test("The cancel button is still light gray", () => expect(getComputedStyle(findAll(".btn")[0]).backgroundColor).toBe("rgb(211, 211, 211)"));
--- hint
`#buy { background: green; }`
--- solution
<style>
  .btn { background: lightgray; }
  #buy { background: green; }
</style>
<button class="btn">Cancel</button>
<button class="btn" id="buy">Buy</button>
```

```exercise
--- lang
html
--- title
Inherit the font
--- case
Only the card should use a friendly font, and everything inside it should follow. Set `font-family: Verdana, sans-serif;` on the `.card` only, and let its heading and paragraph inherit it.
--- steps
1. Set `font-family: Verdana, sans-serif;` on the `.card` only.
2. The heading and paragraph inside it should inherit it.
--- starter
<style>

</style>
<div class="card">
  <h2>Robot</h2>
  <p>Beep boop</p>
</div>
<p>Outside the card</p>
--- tests
test("The heading and paragraph in the card use Verdana", () => check(findAll(".card h2, .card p").every((e) => getComputedStyle(e).fontFamily.toLowerCase().includes("verdana")), "Set font-family on .card."));
test("The paragraph outside does not use Verdana", () => check(!getComputedStyle(findAll("body > p")[0]).fontFamily.toLowerCase().includes("verdana"), "Only style the .card."));
--- hint
`.card { font-family: Verdana, sans-serif; }`
--- solution
<style>
  .card { font-family: Verdana, sans-serif; }
</style>
<div class="card">
  <h2>Robot</h2>
  <p>Beep boop</p>
</div>
<p>Outside the card</p>
```

```exercise
--- lang
html
--- title
Override what you inherited
--- case
The page text should be navy, but the title should stand out. Make the `body` text `navy`, then give only the `h1` its own rule to make it `tomato`.
--- steps
1. Make the `body` text `navy`.
2. Make only the `h1` `tomato`, with its own rule.
--- starter
<style>

</style>
<h1>Title</h1>
<p>Body text</p>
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
<p>Body text</p>
```

```exercise
--- lang
html
--- title
More parts win
--- case
The menu links should be white, but the later `a` rule makes them blue. Change the first selector to `nav a`, so it's more specific and wins.
--- prompt
The links in the menu should be white, but `a` from further down makes them blue.
--- steps
1. Change the first selector to `nav a` so it's more specific and wins.
--- starter
<style>
  a { color: white; }
  a { color: blue; }
  nav { background: black; }
</style>
<nav><a href="#">Home</a></nav>
<p><a href="#">Normal link</a></p>
--- tests
test("The nav link is white", () => expect(getComputedStyle(find("nav a")).color).toBe("rgb(255, 255, 255)"));
test("The normal link is blue", () => expect(getComputedStyle(find("p a")).color).toBe("rgb(0, 0, 255)"));
--- hint
`nav a` (0-0-2) beats `a` (0-0-1).
--- solution
<style>
  nav a { color: white; }
  a { color: blue; }
  nav { background: black; }
</style>
<nav><a href="#">Home</a></nav>
<p><a href="#">Normal link</a></p>
```

```exercise
--- lang
html
--- title
Backgrounds don't inherit
--- case
The card has a coloured background, but the button inside should have its **own** white background, because backgrounds don't inherit. Give `.card` a `lightblue` background, and give the button inside it a `white` background with `.card button`.
--- prompt
The card has a background, but the button inside it should have its **own** white background.
--- steps
1. Give `.card` a `lightblue` background.
2. Give the button inside it a `white` background with `.card button`.
--- starter
<style>

</style>
<div class="card">
  <p>Join the club!</p>
  <button>Join</button>
</div>
--- tests
test("The card is light blue", () => expect(getComputedStyle(find(".card")).backgroundColor).toBe("rgb(173, 216, 230)"));
test("The button is white", () => expect(getComputedStyle(find(".card button")).backgroundColor).toBe("rgb(255, 255, 255)"));
--- hint
Two rules: `.card { ... }` and `.card button { ... }`.
--- solution
<style>
  .card { background: lightblue; }
  .card button { background: white; }
</style>
<div class="card">
  <p>Join the club!</p>
  <button>Join</button>
</div>
```

```exercise
--- lang
html
--- title
Remove the !important
--- case
Someone used `!important`, and now the sale price can't be made red. Fix it the clean way: remove `!important` from the first rule, so the `.sale` paragraph is red and the other one stays black.
--- prompt
Someone used `!important`, and now the sale price can't be made red. Fix it the clean way.
--- steps
1. Remove `!important` from the first rule.
2. The `.sale` paragraph should then be red, and the other one black.
--- starter
<style>
  p { color: black !important; }
  .sale { color: red; }
</style>
<p>Normal price</p>
<p class="sale">Sale price</p>
--- tests
test("The sale price is red", () => expect(getComputedStyle(find(".sale")).color).toBe("rgb(255, 0, 0)"));
test("The normal price is black", () => expect(getComputedStyle(findAll("p")[0]).color).toBe("rgb(0, 0, 0)"));
test("There's no !important left", () => check(!source().includes("!important"), "Delete !important."));
--- hint
`p { color: black; }`
--- solution
<style>
  p { color: black; }
  .sale { color: red; }
</style>
<p>Normal price</p>
<p class="sale">Sale price</p>
```

```exercise
--- lang
html
--- title
Challenge: win the style battle
--- case
Win the style battle by **only adding** new rules: you may not change or delete the existing ones, so `p { color: gray; }` and `.player { color: black; }` stay exactly as they are. Make the `#winner` paragraph `gold`, the `.runner-up` paragraph `silver`, and all the text `Arial, sans-serif` with one inherited rule.
--- prompt
Read the rules carefully. You may **only add** new rules (don't change or delete the existing ones).
--- steps
1. Make the `#winner` paragraph `gold`.
2. Make the `.runner-up` paragraph `silver`.
3. Make all text use `Arial, sans-serif` with one inherited rule.
--- starter
<style>
  p { color: gray; }
  .player { color: black; }

</style>
<p class="player" id="winner">Ana: 1st</p>
<p class="player runner-up">Ben: 2nd</p>
<p class="player">Cleo: 3rd</p>
--- tests
test("The winner is gold", () => expect(getComputedStyle(find("#winner")).color).toBe("rgb(255, 215, 0)"));
test("The runner-up is silver", () => expect(getComputedStyle(find(".runner-up")).color).toBe("rgb(192, 192, 192)"));
test("Third place is still black", () => expect(getComputedStyle(findAll("p")[2]).color).toBe("rgb(0, 0, 0)"));
test("Everything uses Arial", () => check(findAll("p").every((p) => getComputedStyle(p).fontFamily.toLowerCase().includes("arial")), "Put font-family on the body."));
test("You didn't change the first two rules", () => check(source().includes("p { color: gray; }") && source().includes(".player { color: black; }"), "Only add new rules."));
--- hint
An id rule beats the class. For the runner-up, a class rule placed **after** `.player` wins.
--- solution
<style>
  p { color: gray; }
  .player { color: black; }
  body { font-family: Arial, sans-serif; }
  #winner { color: gold; }
  .runner-up { color: silver; }
</style>
<p class="player" id="winner">Ana: 1st</p>
<p class="player runner-up">Ben: 2nd</p>
<p class="player">Cleo: 3rd</p>
```
