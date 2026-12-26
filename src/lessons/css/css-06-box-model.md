---
number: 6
title: The Box Model
tagline: Every element is a box with layers of space around it.
status: full
minutes: 50
---

The card shows "Hello!" in the middle of a box, cushioned by pillows, wrapped in a painted frame, with empty space keeping it away from its neighbours. Here's a secret that changes how you see web pages: **every element is a rectangle**. Headings, paragraphs, images, buttons: all boxes. The **box model** describes the four layers of every box, and controlling them is how you make pages feel spacious, tidy and easy to read.

## The four layers

```video
--- src
box-model.mp4
--- title
Every element is a box with four layers
--- length
1 min 18 s
```

From the inside out:

| Layer | What it is | Property |
| --- | --- | --- |
| 1. **Content** | the text or picture itself | `width`, `height` |
| 2. **Padding** | space **inside** the box, around the content | `padding` |
| 3. **Border** | the line around the padding | `border` |
| 4. **Margin** | space **outside** the box, pushing others away | `margin` |

Think of a framed photo: the photo is the content, the white card around it is the padding, the frame is the border, and the gap between it and the next photo on the wall is the margin.

```html run
<style>
  .box {
    background: lightyellow;
    padding: 20px;
    border: 2px solid black;
    margin: 10px;
  }
</style>
<div class="box">Hello!</div>
<div class="box">Hi there!</div>
```

This is the card's example. Notice how the padding gives the words breathing room, and the margins keep the two boxes apart.

**Tip:** to see the boxes on any website, open DevTools (F12), click an element, and look for the coloured box diagram: content in blue, padding in green, border in yellow, margin in orange.

```quiz
--- kind
choice
--- question
What are the four layers of the box model, from inside to outside?
--- right
Content, padding, border, margin
--- wrong
Margin, content, border, padding
Border, padding, margin, content
```

```quiz
--- kind
choice
--- question
Which layer is the space **outside** the border?
--- right
Margin
--- wrong
Padding
Content
```

## Padding: space inside

Padding pushes the content away from the edges. The background colour fills the padding too:

```html run
<style>
  .tight { background: skyblue; }
  .roomy { background: skyblue; padding: 24px; }
</style>
<p class="tight">No padding: the words touch the edges.</p>
<p class="roomy">24px padding: much more comfortable!</p>
```

```try
--- lang
html
--- title
Give it room
--- steps
1. Give `.note` a `gold` background and `15px` of padding.
--- starter
<style>

</style>
<p class="note">Remember: library books are due Friday.</p>
--- tests
test("The note has 15px padding", () => expect(getComputedStyle(find(".note")).padding).toBe("15px"));
test("The note is gold", () => expect(getComputedStyle(find(".note")).backgroundColor).toBe("rgb(255, 215, 0)"));
--- hint
`.note { background: gold; padding: 15px; }`
--- solution
<style>
  .note {
    background: gold;
    padding: 15px;
  }
</style>
<p class="note">Remember: library books are due Friday.</p>
```

```quiz
--- kind
choice
--- question
Which adds space inside the box, between the text and the border?
--- right
`padding`
--- wrong
`margin`
`spacing`
```

## Different sides

`padding: 20px` sets all four sides. You can also set sides one at a time, or use a shortcut:

| Write | Means |
| --- | --- |
| `padding: 20px;` | all four sides 20px |
| `padding: 10px 30px;` | top & bottom 10px, left & right 30px |
| `padding: 5px 10px 15px 20px;` | top, right, bottom, left (clockwise, starting at the top) |
| `padding-top: 40px;` | only the top |

The same works for `margin`: `margin-top`, `margin-left`, `margin: 10px 30px;` and so on.

```html run
<style>
  button { padding: 10px 30px; font-size: 18px; }
  .shout { padding-left: 40px; border-left: 6px solid tomato; }
</style>
<button>Wide button</button>
<p class="shout">Extra space on the left only.</p>
```

To remember the 4-value order, think of a clock: **top, right, bottom, left**. Some people remember "TRouBLe".

```try
--- lang
html
--- title
A comfy button
--- steps
1. Give the button `12px` padding on the top and bottom, and `24px` on the left and right, using the 2-value shortcut.
--- starter
<style>

</style>
<button>Play</button>
--- tests
test("Top and bottom padding are 12px", () => { const s = getComputedStyle(find("button")); expect([s.paddingTop, s.paddingBottom]).toEqual(["12px", "12px"]); });
test("Left and right padding are 24px", () => { const s = getComputedStyle(find("button")); expect([s.paddingLeft, s.paddingRight]).toEqual(["24px", "24px"]); });
--- hint
`padding: 12px 24px;`
--- solution
<style>
  button { padding: 12px 24px; }
</style>
<button>Play</button>
```

```quiz
--- kind
choice
--- question
What does `padding: 10px 20px;` mean?
--- right
10px top and bottom, 20px left and right
--- wrong
10px left, 20px right
10px everywhere, then 20px more
```

## Border

A border needs three things: a **width**, a **style** and a **colour**, usually written together:

```html run
<style>
  .a { border: 2px solid black; }
  .b { border: 4px dashed tomato; }
  .c { border: 3px dotted teal; }
  .d { border-bottom: 3px solid gold; }
</style>
<p class="a">2px solid black</p>
<p class="b">4px dashed tomato</p>
<p class="c">3px dotted teal</p>
<p class="d">Only a bottom border</p>
```

Without a style (like `solid`), there's no border at all. Topic 8 has many more border tricks.

```quiz
--- kind
choice
--- question
Which is a correct border?
--- right
`border: 2px solid black;`
--- wrong
`border: black 2px line;`
`border: solid;2px;black`
```

```quiz
--- kind
choice
--- question
Which three things does the `border` shorthand set?
--- right
Width, style and colour
--- wrong
Top, middle and bottom
Font, size and colour
```

## Margin: space outside

Margin pushes **other** elements away. It's always see-through: the background doesn't fill it.

```html run
<style>
  .card { background: lavender; padding: 10px; }
  .spaced { margin-bottom: 40px; }
</style>
<div class="card spaced">I have 40px of margin underneath</div>
<div class="card">So I'm pushed down</div>
```

Browsers give some elements margins automatically: headings and paragraphs have space above and below, and the `body` has `8px` around the edge. That's why many websites start with:

```
body { margin: 0; }
```

```try
--- lang
html
--- title
Space the cards
--- steps
1. Give every `.card` `20px` of margin on all sides.
2. Give them a `lavender` background and `10px` padding, so you can see them.
--- starter
<style>

</style>
<div class="card">Card one</div>
<div class="card">Card two</div>
--- tests
test("The cards have 20px margin", () => expect(findAll(".card").map((c) => getComputedStyle(c).margin)).toEqual(["20px", "20px"]));
test("The cards have 10px padding", () => expect(getComputedStyle(find(".card")).padding).toBe("10px"));
--- hint
`.card { margin: 20px; padding: 10px; background: lavender; }`
--- solution
<style>
  .card {
    margin: 20px;
    padding: 10px;
    background: lavender;
  }
</style>
<div class="card">Card one</div>
<div class="card">Card two</div>
```

```quiz
--- kind
choice
--- question
Which property pushes other boxes away?
--- right
`margin`
--- wrong
`padding`
`border`
```

## Centring a box with `margin: auto`

A box with a `width` can be centred by setting its left and right margins to `auto`. The browser splits the leftover space equally:

```html run
<style>
  .middle {
    width: 250px;
    margin: 20px auto;
    padding: 15px;
    background: mintcream;
    border: 2px solid mediumseagreen;
  }
</style>
<div class="middle">I'm in the middle of the page!</div>
```

`margin: 20px auto` means 20px on the top and bottom, `auto` on the left and right. This is one of the most-used tricks in CSS. It needs a `width`, or the box is already full width and there's nothing to split.

`text-align: center` centres the **text inside** a box. `margin: auto` centres the **box itself**.

```quiz
--- kind
fill
--- question
Fill in the gap to centre a box with a width.
--- code
.card { width: 300px; margin: 0 ___; }
--- right
`auto`
--- wrong
`center`
`middle`
```

```quiz
--- kind
choice
--- question
What does `margin: 0 auto` need to work?
--- right
The box needs a width (smaller than its parent)
--- wrong
A border
A background colour
```

## Margins between two boxes collapse

One surprise: when two boxes are stacked, their top and bottom margins **don't add up**. The bigger one wins:

```html run
<style>
  p { background: pink; margin: 0; }
  .a { margin-bottom: 30px; }
  .b { margin-top: 20px; }
</style>
<p class="a">30px margin below me</p>
<p class="b">20px margin above me: the gap is 30px, not 50px</p>
```

This is called **margin collapsing**. It only happens with top and bottom margins, and it's why spacing sometimes looks smaller than you expected.

```quiz
--- kind
choice
--- question
Box A has `margin-bottom: 20px`, box B below it has `margin-top: 30px`. How big is the gap?
--- right
30px (the bigger one wins)
--- wrong
50px
20px
```

```quiz
--- kind
choice
--- question
What is this called?
--- right
Margin collapsing
--- wrong
Padding folding
Border melting
```

## Common mistakes

**1. Mixing up padding and margin.** Padding is **inside** (the background fills it). Margin is **outside** (always see-through).

**2. A border without a style.** `border: 2px black;` shows nothing. Add `solid`.

**3. `margin: auto` without a width.** A full-width box can't move to the middle.

**4. Forgetting the units.** `padding: 20;` is ignored. Write `20px`. (Only `0` needs no unit.)

**5. The 4-value order.** It's top, right, bottom, left: clockwise.

```quiz
--- kind
choice
--- question
You want space between the text and the edge of a card. Which do you use?
--- right
`padding`
--- wrong
`margin`
`border`
```

## Recap

- Every element is a box: **content**, **padding**, **border**, **margin**.
- Padding is space inside; margin is space outside.
- One value sets all sides; two values set top-bottom and left-right; four go clockwise.
- A border needs width, style and colour.
- `margin: 0 auto` (with a width) centres a box.

```exercise
--- lang
html
--- title
Padding all round
--- case
A box feels cramped. Give `.box` `30px` of padding and a `skyblue` background.
--- steps
1. Give `.box` `30px` of padding and a `skyblue` background.
--- starter
<style>

</style>
<div class="box">Cosy!</div>
--- tests
test("The box has 30px padding", () => expect(getComputedStyle(find(".box")).padding).toBe("30px"));
test("The box is sky blue", () => expect(getComputedStyle(find(".box")).backgroundColor).toBe("rgb(135, 206, 235)"));
--- hint
`.box { padding: 30px; background: skyblue; }`
--- solution
<style>
  .box {
    padding: 30px;
    background: skyblue;
  }
</style>
<div class="box">Cosy!</div>
```

```exercise
--- lang
html
--- title
Frame it
--- case
A holiday photo needs a frame. Give `.photo` a `3px solid brown` border and `10px` padding.
--- steps
1. Give `.photo` a `3px solid brown` border and `10px` padding.
--- starter
<style>

</style>
<div class="photo">🖼️ My holiday</div>
--- tests
test("The border is 3px solid brown", () => { const s = getComputedStyle(find(".photo")); expect([s.borderTopWidth, s.borderTopStyle, s.borderTopColor]).toEqual(["3px", "solid", "rgb(165, 42, 42)"]); });
test("The padding is 10px", () => expect(getComputedStyle(find(".photo")).padding).toBe("10px"));
--- hint
`border: 3px solid brown;`
--- solution
<style>
  .photo {
    border: 3px solid brown;
    padding: 10px;
  }
</style>
<div class="photo">🖼️ My holiday</div>
```

```exercise
--- lang
html
--- title
Fix the border
--- case
No border shows up, because the border is missing its style. Fix it so `.box` has a `2px solid` black line.
--- prompt
No border shows up. Something is missing.
--- steps
1. Fix the border so it's a `2px solid` black line.
--- starter
<style>
  .box { border: 2px black; }
</style>
<div class="box">Where's my border?</div>
--- tests
test("The border is 2px solid black", () => { const s = getComputedStyle(find(".box")); expect([s.borderTopWidth, s.borderTopStyle, s.borderTopColor]).toEqual(["2px", "solid", "rgb(0, 0, 0)"]); });
--- hint
A border needs a style: `solid`.
--- solution
<style>
  .box { border: 2px solid black; }
</style>
<div class="box">Where's my border?</div>
```

```exercise
--- lang
html
--- title
Fix the units
--- case
The padding doesn't work, because the number has no unit. Fix it so `.tag` has `8px` of padding.
--- prompt
The padding doesn't work.
--- steps
1. Fix it so `.tag` has `8px` of padding.
--- starter
<style>
  .tag { background: gold; padding: 8; }
</style>
<span class="tag">NEW</span>
--- tests
test("The tag has 8px padding", () => expect(getComputedStyle(find(".tag")).padding).toBe("8px"));
--- hint
Numbers need a unit: `8px`.
--- solution
<style>
  .tag { background: gold; padding: 8px; }
</style>
<span class="tag">NEW</span>
```

```exercise
--- lang
html
--- title
One side only
--- case
A quote needs a stripe down one side. Give `.quote` a `5px solid tomato` border on the **left** only, and `20px` of padding on the **left** only.
--- steps
1. Give `.quote` a `5px solid tomato` border on the **left** only.
2. Give it `20px` of padding on the **left** only.
--- starter
<style>

</style>
<p class="quote">"Practice makes progress."</p>
--- tests
test("The left border is 5px solid tomato", () => { const s = getComputedStyle(find(".quote")); expect([s.borderLeftWidth, s.borderLeftStyle, s.borderLeftColor]).toEqual(["5px", "solid", "rgb(255, 99, 71)"]); });
test("There's no top border", () => expect(getComputedStyle(find(".quote")).borderTopStyle).toBe("none"));
test("The left padding is 20px", () => expect(getComputedStyle(find(".quote")).paddingLeft).toBe("20px"));
--- hint
`border-left: 5px solid tomato; padding-left: 20px;`
--- solution
<style>
  .quote {
    border-left: 5px solid tomato;
    padding-left: 20px;
  }
</style>
<p class="quote">"Practice makes progress."</p>
```

```exercise
--- lang
html
--- title
Four values
--- case
Set four different paddings in **one** line, clockwise from the top: `.box` gets `5px` top, `10px` right, `15px` bottom and `20px` left.
--- steps
1. Give `.box` padding of `5px` top, `10px` right, `15px` bottom and `20px` left, in **one** line.
--- starter
<style>

</style>
<div class="box">Clockwise!</div>
--- tests
test("The padding is 5, 10, 15, 20", () => { const s = getComputedStyle(find(".box")); expect([s.paddingTop, s.paddingRight, s.paddingBottom, s.paddingLeft]).toEqual(["5px", "10px", "15px", "20px"]); });
test("You used one padding line", () => check(/padding:\s*5px\s+10px\s+15px\s+20px/.test(source()), "Write padding: 5px 10px 15px 20px;"));
--- hint
Top, right, bottom, left: clockwise.
--- solution
<style>
  .box { padding: 5px 10px 15px 20px; }
</style>
<div class="box">Clockwise!</div>
```

```exercise
--- lang
html
--- title
No more edge gap
--- case
The browser adds a gap around the page, so the navy bar doesn't touch the edges. Remove the browser's automatic margin around the page.
--- steps
1. Remove the browser's automatic margin around the page.
--- starter
<style>

</style>
<div style="background: navy; color: white;">Touching the edges</div>
--- tests
test("The body has no margin", () => expect(getComputedStyle(document.body).margin).toBe("0px"));
--- hint
`body { margin: 0; }`
--- solution
<style>
  body { margin: 0; }
</style>
<div style="background: navy; color: white;">Touching the edges</div>
```

```exercise
--- lang
html
--- title
Centre the card
--- case
The card should sit in the middle of the page. Give `.card` a width of `300px`, and centre it with `margin: 0 auto;`.
--- steps
1. Give `.card` a width of `300px`.
2. Centre it with `margin: 0 auto;`.
--- starter
<style>
  .card { background: mintcream; padding: 10px; }

</style>
<div class="card">I want to be in the middle!</div>
--- tests
test("The card is 300px wide", () => expect(getComputedStyle(find(".card")).width).toBe("300px"));
test("The card is centred", () => { const s = getComputedStyle(find(".card")); check(parseFloat(s.marginLeft) > 0 && s.marginLeft === s.marginRight, "Use margin: 0 auto; so the left and right margins are equal."); });
--- hint
`.card { width: 300px; margin: 0 auto; }`
--- solution
<style>
  .card { background: mintcream; padding: 10px; }
  .card {
    width: 300px;
    margin: 0 auto;
  }
</style>
<div class="card">I want to be in the middle!</div>
```

```exercise
--- lang
html
--- title
Padding or margin?
--- case
The gold badge should fill the space around its words, but the space is outside it. Change `margin` to the property that puts the space **inside**.
--- prompt
The background should fill the space around the words, but it doesn't: the space is on the outside.
--- steps
1. Change `margin` to the property that puts the space **inside**.
--- starter
<style>
  .badge { background: gold; margin: 20px; }
</style>
<div class="badge">⭐ Star student</div>
--- tests
test("The badge has 20px padding", () => expect(getComputedStyle(find(".badge")).padding).toBe("20px"));
--- hint
Space inside is `padding`.
--- solution
<style>
  .badge { background: gold; padding: 20px; }
</style>
<div class="badge">⭐ Star student</div>
```

```exercise
--- lang
html
--- title
Challenge: profile card
--- case
Build Zara's profile card. The `body` has margin `0`. `.profile` is `280px` wide, centred with `margin: 30px auto`, with `20px` padding, a `2px solid mediumseagreen` border and a `mintcream` background. `.profile h2` has margin-top `0`.
--- steps
1. `body`: margin `0`.
2. `.profile`: width `280px`, centred with `margin: 30px auto`, padding `20px`, border `2px solid mediumseagreen`, background `mintcream`.
3. `.profile h2`: margin-top `0`.
--- starter
<style>

</style>
<div class="profile">
  <h2>Zara</h2>
  <p>Loves robots, drawing and pizza.</p>
</div>
--- tests
test("The body has no margin", () => expect(getComputedStyle(document.body).margin).toBe("0px"));
test("The profile is 280px wide and centred", () => { const s = getComputedStyle(find(".profile")); expect(s.width).toBe("280px"); check(parseFloat(s.marginLeft) > 0 && s.marginLeft === s.marginRight, "Use margin: 30px auto;"); expect(s.marginTop).toBe("30px"); });
test("The profile has 20px padding and a green border", () => { const s = getComputedStyle(find(".profile")); expect([s.padding, s.borderTopWidth, s.borderTopStyle, s.borderTopColor]).toEqual(["20px", "2px", "solid", "rgb(60, 179, 113)"]); });
test("The heading has no top margin", () => expect(getComputedStyle(find(".profile h2")).marginTop).toBe("0px"));
--- hint
Three rules: `body`, `.profile` and `.profile h2`.
--- solution
<style>
  body { margin: 0; }
  .profile {
    width: 280px;
    margin: 30px auto;
    padding: 20px;
    border: 2px solid mediumseagreen;
    background: mintcream;
  }
  .profile h2 { margin-top: 0; }
</style>
<div class="profile">
  <h2>Zara</h2>
  <p>Loves robots, drawing and pizza.</p>
</div>
```
