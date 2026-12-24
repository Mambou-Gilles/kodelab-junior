---
number: 4
title: Text & Fonts
tagline: Make your words look great.
status: full
minutes: 15
---

Most of a web page is words. Let's make them look great!

## Pick a font

`font-family` picks the lettering style. End with a backup like `sans-serif`.

```html run
<style>
  .a { font-family: Arial, sans-serif; }
  .b { font-family: Georgia, serif; }
  .c { font-family: "Comic Sans MS", cursive; }
</style>
<p class="a">Arial: clean</p>
<p class="b">Georgia: like a book</p>
<p class="c">Comic Sans: playful</p>
```

```try
--- lang
html
--- title
Book font
--- steps
1. Type `body { font-family: Georgia, serif; }`
--- starter
<style>

</style>
<p>Once upon a time...</p>
--- tests
test("The text uses Georgia", () => check(getComputedStyle(find("p")).fontFamily.toLowerCase().includes("georgia"), "Type font-family: Georgia, serif; inside body { }"));
--- hint
Type it inside `<style>`.
--- solution
<style>
  body { font-family: Georgia, serif; }
</style>
<p>Once upon a time...</p>
```

```quiz
--- kind
choice
--- question
Which property picks the lettering style?
--- right
`font-family`
--- wrong
`font-size`
`text-style`
```

## Big and bold

| Property | Example |
| --- | --- |
| `font-size` | `32px` |
| `font-weight` | `bold` |

```try
--- lang
html
--- title
Mega title
--- steps
1. Type `.title { font-size: 40px; font-weight: bold; }`
--- starter
<style>

</style>
<p class="title">Mega Sale</p>
--- tests
test("The title is 40px and bold", () => { const s = getComputedStyle(find(".title")); expect([s.fontSize, s.fontWeight]).toEqual(["40px", "700"]); });
--- hint
Don't forget the dot in `.title`.
--- solution
<style>
  .title {
    font-size: 40px;
    font-weight: bold;
  }
</style>
<p class="title">Mega Sale</p>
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
`bold: yes;`
```

## Line up and space out

| Property | Job |
| --- | --- |
| `text-align: center;` | put words in the middle |
| `line-height: 1.6;` | more space between lines |

```quiz
--- kind
choice
--- question
Which puts text in the middle?
--- right
`text-align: center;`
--- wrong
`middle: yes;`
`align: centre;`
```

```quiz
--- kind
choice
--- question
Which adds space between lines?
--- right
`line-height`
--- wrong
`line-space`
`gap-line`
```

## Underlines

`text-decoration: none;` takes the underline off links. `line-through` crosses words out.

```try
--- lang
html
--- title
No underline
--- steps
1. Type `nav a { text-decoration: none; }`
--- starter
<style>

</style>
<nav>
  <a href="#">Home</a>
  <a href="#">Games</a>
</nav>
--- tests
test("The links have no underline", () => expect(findAll("nav a").map((a) => getComputedStyle(a).textDecorationLine)).toEqual(["none", "none"]));
--- hint
Type it inside `<style>`.
--- solution
<style>
  nav a { text-decoration: none; }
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
Which takes away the underline?
--- right
`text-decoration: none;`
--- wrong
`underline: no;`
`line: off;`
```

## What you learned

- `font-family` picks the font.
- `font-size` and `font-weight` make it big and bold.
- `text-align` and `line-height` make it neat.
- `text-decoration` adds or removes lines.

```exercise
--- lang
html
--- title
Clean font
--- case
Make the page easy to read: give the `body` the font `Arial, sans-serif`.
--- steps
1. Give the `body` the font `Arial, sans-serif`.
--- starter
<style>

</style>
<p>Hello!</p>
--- tests
test("The text uses Arial", () => check(getComputedStyle(find("p")).fontFamily.toLowerCase().includes("arial"), "body { font-family: Arial, sans-serif; }"));
--- hint
`body { font-family: Arial, sans-serif; }`
--- solution
<style>
  body { font-family: Arial, sans-serif; }
</style>
<p>Hello!</p>
```

```exercise
--- lang
html
--- title
Bold names
--- case
The winners' names should stand out: make `.name` bold.
--- steps
1. Make `.name` bold.
--- starter
<style>

</style>
<p>Winner: <span class="name">Thandi</span></p>
--- tests
test("The name is bold", () => expect(getComputedStyle(find(".name")).fontWeight).toBe("700"));
--- hint
`.name { font-weight: bold; }`
--- solution
<style>
  .name { font-weight: bold; }
</style>
<p>Winner: <span class="name">Thandi</span></p>
```

```exercise
--- lang
html
--- title
Middle title
--- case
Put the title in the middle: centre the `h1` with `text-align: center;`.
--- steps
1. Centre the `h1` with `text-align: center;`.
--- starter
<style>

</style>
<h1>My Story</h1>
--- tests
test("The heading is centred", () => expect(getComputedStyle(find("h1")).textAlign).toBe("center"));
--- hint
`h1 { text-align: center; }`
--- solution
<style>
  h1 { text-align: center; }
</style>
<h1>My Story</h1>
```

```exercise
--- lang
html
--- title
Small print
--- case
Make the small print small: `.small` is `12px`.
--- steps
1. Make `.small` `12px`.
--- starter
<style>

</style>
<p class="small">Terms and conditions apply.</p>
--- tests
test("The small print is 12px", () => expect(getComputedStyle(find(".small")).fontSize).toBe("12px"));
--- hint
`.small { font-size: 12px; }`
--- solution
<style>
  .small { font-size: 12px; }
</style>
<p class="small">Terms and conditions apply.</p>
```

```exercise
--- lang
html
--- title
Cross it out
--- case
The old price is crossed out in shops. Cross out `.old` with `text-decoration: line-through;`.
--- steps
1. Cross out `.old` with `text-decoration: line-through;`.
--- starter
<style>

</style>
<p>Was <span class="old">R120</span>, now R80!</p>
--- tests
test("The old price is crossed out", () => expect(getComputedStyle(find(".old")).textDecorationLine).toBe("line-through"));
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
Challenge: poster title
--- case
Make a poster title: the `h1` is `48px`, `bold` and centred.
--- steps
1. Make the `h1` `48px`, `bold` and centred.
--- starter
<style>

</style>
<h1>Talent Show</h1>
--- tests
test("The heading is 48px, bold and centred", () => { const s = getComputedStyle(find("h1")); expect([s.fontSize, s.fontWeight, s.textAlign]).toEqual(["48px", "700", "center"]); });
--- hint
Three styles in one `h1 { }` rule.
--- solution
<style>
  h1 {
    font-size: 48px;
    font-weight: bold;
    text-align: center;
  }
</style>
<h1>Talent Show</h1>
```
