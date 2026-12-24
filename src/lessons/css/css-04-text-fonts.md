---
number: 4
title: Text & Fonts
tagline: Make your words clear, bold and easy to read.
status: full
minutes: 45
---

The card shows the robot comparing a fancy serif "Aa" with a clean sans-serif one, shouting in BIG BOLD letters, lining up text on a clipboard, and pointing at an underlined link. Most of a web page is **text**, so text styles matter more than almost anything else. Good fonts and spacing make a page feel friendly and easy to read; bad ones make people leave.

## `font-family`: the lettering style

`font-family` chooses the font. You give a **list**, separated by commas. The browser uses the first one it has, and moves along the list if it doesn't:

```html run
<style>
  .a { font-family: Arial, sans-serif; }
  .b { font-family: Georgia, serif; }
  .c { font-family: "Courier New", monospace; }
  .d { font-family: "Comic Sans MS", cursive; }
</style>
<p class="a">Arial: clean and simple</p>
<p class="b">Georgia: like a book</p>
<p class="c">Courier New: like a typewriter</p>
<p class="d">Comic Sans: playful</p>
```

| Family | Looks like | Good for |
| --- | --- | --- |
| `sans-serif` | clean, no little feet | most websites, screens |
| `serif` | little "feet" on the letters | books, newspapers |
| `monospace` | every letter the same width | code |
| `cursive` | handwritten | fun titles (use sparingly) |

Always **end the list** with one of these general families. If someone's computer doesn't have Arial, they still get *a* sans-serif font. Font names with spaces need quotes: `"Courier New"`.

```try
--- lang
html
--- title
Choose a font
--- steps
1. Give the `body` the font list `Verdana, sans-serif`.
--- starter
<style>

</style>
<h1>Readable</h1>
<p>Verdana is very easy to read on screens.</p>
--- tests
test("The page uses Verdana", () => check(getComputedStyle(find("p")).fontFamily.toLowerCase().includes("verdana"), "Set font-family on the body."));
test("The list ends with sans-serif", () => check(getComputedStyle(find("p")).fontFamily.toLowerCase().includes("sans-serif"), "End the list with sans-serif."));
--- hint
`body { font-family: Verdana, sans-serif; }`
--- solution
<style>
  body { font-family: Verdana, sans-serif; }
</style>
<h1>Readable</h1>
<p>Verdana is very easy to read on screens.</p>
```

Notice that the `h1` changed too, even though you only styled the `body`. That's called **inheritance**: text styles flow down into everything inside. Topic 5 explains it.

```quiz
--- kind
choice
--- question
Why add a backup like `sans-serif` at the end of `font-family`?
--- right
If the first font is missing, the browser uses the backup
--- wrong
It makes the text bigger
It is required by law
```

## `font-size` and `font-weight`

`font-size` sets how big the text is. `font-weight` sets how thick (bold) it is:

```html run
<style>
  .small { font-size: 12px; }
  .big { font-size: 32px; }
  .light { font-weight: 300; }
  .bold { font-weight: bold; }
</style>
<p class="small">Small print (12px)</p>
<p class="big">Big text (32px)</p>
<p class="light">Light weight</p>
<p class="bold">Bold weight</p>
```

| `font-weight` | Means |
| --- | --- |
| `normal` (or `400`) | regular text |
| `bold` (or `700`) | thick |
| `100` to `900` | from very thin to very thick (if the font has them) |

Normal text on most sites is `16px`. In Topic 7 you'll meet other units, like `rem`.

```try
--- lang
html
--- title
Big and bold
--- steps
1. Make `.title` `36px` and `bold`.
2. Make `.fine-print` `12px` and `normal` weight.
--- starter
<style>

</style>
<p class="title">Mega Sale</p>
<p class="fine-print">Ends Sunday. While stocks last.</p>
--- tests
test("The title is 36px and bold", () => { const s = getComputedStyle(find(".title")); expect([s.fontSize, s.fontWeight]).toEqual(["36px", "700"]); });
test("The fine print is 12px", () => expect(getComputedStyle(find(".fine-print")).fontSize).toBe("12px"));
--- hint
`.title { font-size: 36px; font-weight: bold; }`
--- solution
<style>
  .title {
    font-size: 36px;
    font-weight: bold;
  }
  .fine-print {
    font-size: 12px;
    font-weight: normal;
  }
</style>
<p class="title">Mega Sale</p>
<p class="fine-print">Ends Sunday. While stocks last.</p>
```

```quiz
--- kind
choice
--- question
Which makes text bold?
--- right
`font-weight: bold;`
--- wrong
`font-size: bold;`
`text-weight: 700px;`
```

## `text-align` and `line-height`

`text-align` lines text up: `left` (the usual), `center`, `right` or `justify` (straight edges on both sides).

`line-height` sets the space **between lines**. A number like `1.6` means "1.6 times the font size". Most text is much easier to read with a bit of space:

```html run
<style>
  .tight { line-height: 1; }
  .comfy { line-height: 1.6; }
</style>
<p class="tight">Tight lines: this paragraph has no extra space between its lines, so on a narrow screen the words crowd together and get harder to read.</p>
<p class="comfy">Comfy lines: this paragraph uses line-height 1.6, so there's room to breathe between the lines, and your eyes don't get lost.</p>
```

The card's example puts these together:

```html run
<style>
  p {
    font-family: Arial, sans-serif;
    line-height: 1.6;
  }
</style>
<p>Arial with comfortable line spacing. This is a great starting point for almost any website's text.</p>
```

```try
--- lang
html
--- title
A readable article
--- steps
1. Centre the `h1`.
2. Give every `p` a `line-height` of `1.6`.
--- starter
<style>

</style>
<h1>Why cats purr</h1>
<p>Cats purr when they are happy, but also when they are nervous or hurt. Scientists think purring may even help bones heal.</p>
--- tests
test("The heading is centred", () => expect(getComputedStyle(find("h1")).textAlign).toBe("center"));
test("The paragraph's line height is 1.6", () => { const s = getComputedStyle(find("p")); expect(Math.round(parseFloat(s.lineHeight) / parseFloat(s.fontSize) * 10) / 10).toBe(1.6); });
--- hint
`h1 { text-align: center; }` and `p { line-height: 1.6; }`
--- solution
<style>
  h1 { text-align: center; }
  p { line-height: 1.6; }
</style>
<h1>Why cats purr</h1>
<p>Cats purr when they are happy, but also when they are nervous or hurt. Scientists think purring may even help bones heal.</p>
```

```quiz
--- kind
choice
--- question
Which centres text?
--- right
`text-align: center;`
--- wrong
`align: middle;`
`text-center: yes;`
```

## `text-decoration`: underlines

`text-decoration` adds or removes lines: `underline`, `line-through`, `overline` or `none`. Links are underlined by default; menus often remove it:

```html run
<style>
  nav a { text-decoration: none; }
  .old-price { text-decoration: line-through; }
  .important { text-decoration: underline; }
</style>
<nav><a href="#">Home</a> <a href="#">Shop</a></nav>
<p>Was <span class="old-price">R99</span>, now R49!</p>
<p class="important">Read this first.</p>
```

Be careful about removing underlines from links **inside your text**: the underline is how people know they can click. Menus are fine, because they clearly look like buttons.

```quiz
--- kind
choice
--- question
Which removes the underline from links?
--- right
`text-decoration: none;`
--- wrong
`underline: off;`
`text-style: plain;`
```

```quiz
--- kind
choice
--- question
Why should links in text usually keep their underline?
--- right
So people who can't see colours well can still spot them
--- wrong
Underlines make links faster
Browsers require it
```

## More text tools

| Property | Example | Does |
| --- | --- | --- |
| `text-transform` | `uppercase` | SHOUTS without retyping |
| `letter-spacing` | `2px` | spreads letters apart |
| `font-style` | `italic` | slanted text |
| `text-shadow` | `2px 2px gray` | a shadow behind letters |

```html run
<style>
  .label { text-transform: uppercase; letter-spacing: 3px; }
  .quote { font-style: italic; }
  .glow { text-shadow: 2px 2px 4px gold; font-size: 28px; }
</style>
<p class="label">new arrivals</p>
<p class="quote">"Code is like magic."</p>
<p class="glow">Shiny title</p>
```

```quiz
--- kind
choice
--- question
Which makes all letters capitals with CSS?
--- right
`text-transform: uppercase;`
--- wrong
`font-caps: all;`
`text-size: big;`
```

```quiz
--- kind
choice
--- question
Which adds space between letters?
--- right
`letter-spacing`
--- wrong
`line-height`
`word-gap`
```

## Common mistakes

**1. Forgetting a backup font.** `font-family: Roboto;` could fall back to Times New Roman. End with `sans-serif`.

**2. No quotes around names with spaces.** Write `"Times New Roman"`.

**3. Tiny text.** Below `14px`, body text gets hard to read, especially on phones.

**4. `text-align` on the wrong thing.** It lines up the **text inside** an element. To move a whole box, you'll use other tools (Topics 6 and 10).

**5. Removing underlines from text links.** People won't know they can click.

```quiz
--- kind
choice
--- question
Why doesn't `font-family: Comic Sans MS;` work reliably?
--- right
Font names with spaces should be in quotes: `"Comic Sans MS"`
--- wrong
Comic Sans is banned
`font-family` only takes one word
```

## Recap

- `font-family` chooses the font: give a list that ends with a general family.
- `font-size` sets size; `font-weight` sets boldness.
- `text-align` lines text up; `line-height` (about `1.5`–`1.6`) makes it comfy to read.
- `text-decoration` adds or removes underlines.
- `text-transform`, `letter-spacing`, `font-style` and `text-shadow` add finishing touches.

```exercise
--- lang
html
--- title
Book font
--- case
A storybook site wants a bookish look. Give the `body` the font list `Georgia, serif`.
--- steps
1. Give the `body` the font list `Georgia, serif`.
--- starter
<style>

</style>
<p>Once upon a time...</p>
--- tests
test("The text uses Georgia", () => check(getComputedStyle(find("p")).fontFamily.toLowerCase().includes("georgia"), "Set font-family: Georgia, serif; on the body."));
--- hint
`body { font-family: Georgia, serif; }`
--- solution
<style>
  body { font-family: Georgia, serif; }
</style>
<p>Once upon a time...</p>
```

```exercise
--- lang
html
--- title
Fix the font name
--- case
This font name has a space in it but no quotes, so the browser ignores it. Fix it so `.code-box` uses `"Courier New", monospace`.
--- prompt
This font has a space in its name, but no quotes, so it's ignored.
--- steps
1. Fix it so the `code-box` uses `"Courier New", monospace`.
--- starter
<style>
  .code-box { font-family: Courier New monospace; }
</style>
<p class="code-box">let x = 5;</p>
--- tests
test("The box uses Courier New", () => check(getComputedStyle(find(".code-box")).fontFamily.toLowerCase().includes("courier new"), "Write \"Courier New\" in quotes, then a comma, then monospace."));
test("monospace is a separate backup font, after a comma", () => check(/courier new"?\s*,\s*monospace/.test(getComputedStyle(find(".code-box")).fontFamily.toLowerCase()), "Put a comma between \"Courier New\" and monospace."));
--- hint
`font-family: "Courier New", monospace;`
--- solution
<style>
  .code-box { font-family: "Courier New", monospace; }
</style>
<p class="code-box">let x = 5;</p>
```

```exercise
--- lang
html
--- title
Bold it
--- case
The winners' names should stand out. Make the `.name` spans `bold`.
--- steps
1. Make the `.name` spans `bold`.
--- starter
<style>

</style>
<p>Winner: <span class="name">Thandi</span></p>
<p>Runner-up: <span class="name">Kofi</span></p>
--- tests
test("The names are bold", () => expect(findAll(".name").map((s) => getComputedStyle(s).fontWeight)).toEqual(["700", "700"]));
--- hint
`.name { font-weight: bold; }`
--- solution
<style>
  .name { font-weight: bold; }
</style>
<p>Winner: <span class="name">Thandi</span></p>
<p>Runner-up: <span class="name">Kofi</span></p>
```

```exercise
--- lang
html
--- title
Right-aligned date
--- case
Diaries put the date on the right. Align the `.date` paragraph to the `right`.
--- steps
1. Align the `.date` paragraph to the `right`.
--- starter
<style>

</style>
<p class="date">12 December</p>
<p>Dear Diary, today I learned CSS!</p>
--- tests
test("The date is on the right", () => expect(getComputedStyle(find(".date")).textAlign).toBe("right"));
--- hint
`.date { text-align: right; }`
--- solution
<style>
  .date { text-align: right; }
</style>
<p class="date">12 December</p>
<p>Dear Diary, today I learned CSS!</p>
```

```exercise
--- lang
html
--- title
Comfy lines
--- case
The story is hard to read because the lines are too close. Give the `.story` paragraph a `line-height` of `1.8`.
--- steps
1. Give the `.story` paragraph a `line-height` of `1.8`.
--- starter
<style>

</style>
<p class="story">The dragon opened one eye. Something small was climbing up its tail, carrying a very large sandwich.</p>
--- tests
test("The line height is 1.8", () => { const s = getComputedStyle(find(".story")); expect(Math.round(parseFloat(s.lineHeight) / parseFloat(s.fontSize) * 10) / 10).toBe(1.8); });
--- hint
`.story { line-height: 1.8; }`
--- solution
<style>
  .story { line-height: 1.8; }
</style>
<p class="story">The dragon opened one eye. Something small was climbing up its tail, carrying a very large sandwich.</p>
```

```exercise
--- lang
html
--- title
Menu without underlines
--- case
Menu links look cleaner without underlines. Remove the underline from the links inside `nav`.
--- steps
1. Remove the underline from the links inside `nav`.
--- starter
<style>

</style>
<nav>
  <a href="#">Home</a>
  <a href="#">Games</a>
</nav>
--- tests
test("The nav links have no underline", () => expect(findAll("nav a").map((a) => getComputedStyle(a).textDecorationLine)).toEqual(["none", "none"]));
--- hint
`nav a { text-decoration: none; }`
--- solution
<style>
  nav a { text-decoration: none; }
</style>
<nav>
  <a href="#">Home</a>
  <a href="#">Games</a>
</nav>
```

```exercise
--- lang
html
--- title
Old price
--- case
A sale shows the old price crossed out. Draw a line through `.old` with `text-decoration`.
--- steps
1. Draw a line through `.old` with `text-decoration`.
--- starter
<style>

</style>
<p>Was <span class="old">R120</span>, now R80!</p>
--- tests
test("The old price has a line through it", () => expect(getComputedStyle(find(".old")).textDecorationLine).toBe("line-through"));
--- hint
`.old { text-decoration: line-through; }`
--- solution
<style>
  .old { text-decoration: line-through; }
</style>
<p>Was <span class="old">R120</span>, now R80!</p>
```

```exercise
--- lang
html
--- title
Shout without typing
--- case
The label should show in capitals without anyone retyping the HTML. Use `text-transform` on `.label`, and add `letter-spacing: 2px;`.
--- steps
1. Make `.label` show in capitals using `text-transform`, without changing the HTML.
2. Add `letter-spacing: 2px;`.
--- starter
<style>

</style>
<p class="label">new games</p>
--- tests
test("The label is uppercase", () => expect(getComputedStyle(find(".label")).textTransform).toBe("uppercase"));
test("The letters are 2px apart", () => expect(getComputedStyle(find(".label")).letterSpacing).toBe("2px"));
test("The HTML still says new games", () => expect(textOf(".label")).toBe("new games"));
--- hint
`text-transform: uppercase;`
--- solution
<style>
  .label {
    text-transform: uppercase;
    letter-spacing: 2px;
  }
</style>
<p class="label">new games</p>
```

```exercise
--- lang
html
--- title
Italic quote
--- case
Quotes often look softer in italics. Make `.quote` italic and `gray`.
--- steps
1. Make `.quote` italic and `gray`.
--- starter
<style>

</style>
<p class="quote">"Every expert was once a beginner."</p>
--- tests
test("The quote is italic and gray", () => { const s = getComputedStyle(find(".quote")); expect([s.fontStyle, s.color]).toEqual(["italic", "rgb(128, 128, 128)"]); });
--- hint
`font-style: italic;`
--- solution
<style>
  .quote {
    font-style: italic;
    color: gray;
  }
</style>
<p class="quote">"Every expert was once a beginner."</p>
```

```exercise
--- lang
html
--- title
Challenge: style the blog post
--- case
Style a science blog post: the `body` font is `Arial, sans-serif`; the `h1` is `40px` and centred; paragraphs (`p`) have a line height of `1.6`; `.tag` is uppercase, bold and `12px`; and links inside `.post` have no underline.
--- steps
1. `body`: font `Arial, sans-serif`.
2. `h1`: `40px`, centred.
3. `p`: line height `1.6`.
4. `.tag`: uppercase, bold, `12px`.
5. Links inside `.post`: no underline.
--- starter
<style>

</style>
<div class="post">
  <p class="tag">science</p>
  <h1>Octopuses have three hearts</h1>
  <p>Two hearts pump blood to the gills, and one pumps it around the body. <a href="#">Read more</a></p>
</div>
--- tests
test("The page uses Arial", () => check(getComputedStyle(find("h1")).fontFamily.toLowerCase().includes("arial"), "Set font-family on the body."));
test("The heading is 40px and centred", () => { const s = getComputedStyle(find("h1")); expect([s.fontSize, s.textAlign]).toEqual(["40px", "center"]); });
test("Paragraphs have a line height of 1.6", () => { const s = getComputedStyle(findAll("p")[1]); expect(Math.round(parseFloat(s.lineHeight) / parseFloat(s.fontSize) * 10) / 10).toBe(1.6); });
test("The tag is uppercase, bold and 12px", () => { const s = getComputedStyle(find(".tag")); expect([s.textTransform, s.fontWeight, s.fontSize]).toEqual(["uppercase", "700", "12px"]); });
test("The link has no underline", () => expect(getComputedStyle(find(".post a")).textDecorationLine).toBe("none"));
--- hint
Five rules. Watch out: `.tag` is a `p` too, so put the `.tag` rule **after** the `p` rule (Topic 5 explains why).
--- solution
<style>
  body { font-family: Arial, sans-serif; }
  h1 {
    font-size: 40px;
    text-align: center;
  }
  p { line-height: 1.6; }
  .tag {
    text-transform: uppercase;
    font-weight: bold;
    font-size: 12px;
  }
  .post a { text-decoration: none; }
</style>
<div class="post">
  <p class="tag">science</p>
  <h1>Octopuses have three hearts</h1>
  <p>Two hearts pump blood to the gills, and one pumps it around the body. <a href="#">Read more</a></p>
</div>
```
