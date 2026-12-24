---
number: 15
title: "What Next: Meet CSS"
tagline: Add colours and style!
status: full
minutes: 15
---

HTML builds the page. **CSS** makes it look awesome, with colours, sizes and fonts!

## A CSS rule

CSS goes inside a `<style>` tag.

```html run
<style>
  h1 { color: blue; }
  .fun { color: green; }
</style>
<h1>My Styled Page</h1>
<p class="fun">CSS is magic!</p>
```

| Part | Example | Job |
| --- | --- | --- |
| Selector | `h1` | **Which** thing to style |
| Property | `color` | **What** to change |
| Value | `blue` | What to change it **to** |

Don't forget the `{ }`, the `:` and the `;`!

```try
--- lang
html
--- title
Make it red
--- steps
1. Add a `<style>` that makes every `h1` red.
2. Write an `<h1>`: `Red Alert`.
--- starter

--- tests
test("The h1 is red", () => expect(getComputedStyle(find("h1")).color).toBe("rgb(255, 0, 0)"));
test('The h1 says "Red Alert"', () => expect(textOf("h1")).toBe("Red Alert"));
--- hint
`<style> h1 { color: red; } </style>` then `<h1>Red Alert</h1>`
--- solution
<style>
  h1 { color: red; }
</style>
<h1>Red Alert</h1>
```

```quiz
--- kind
fill
--- question
Fill in the gap in this CSS rule.
--- code
h1 { color___ red; }
--- in
css
--- right
`:`
--- wrong
`=`
`;`
```

## Style a class

Put a **dot** before a class name: `.fun`.

```try
--- lang
html
--- title
Green fun
--- steps
1. Make the class `fun` green: `.fun { color: green; }`
2. Write a paragraph with `class="fun"`: `Yay!`
--- starter

--- tests
test("The fun paragraph is green", () => expect(getComputedStyle(find("p.fun")).color).toBe("rgb(0, 128, 0)"));
--- hint
`<p class="fun">Yay!</p>`
--- solution
<style>
  .fun { color: green; }
</style>
<p class="fun">Yay!</p>
```

```quiz
--- kind
choice
--- question
Which selector styles everything with `class="star"`?
--- right
`.star`
--- wrong
`#star`
`star`
```

## More styles to try

| Property | Example |
| --- | --- |
| `color` | `color: tomato;` |
| `background-color` | `background-color: yellow;` |
| `font-size` | `font-size: 30px;` |
| `text-align` | `text-align: center;` |

CSS uses American spelling: `color`, not `colour`!

```quiz
--- kind
choice
--- question
Which property makes text bigger?
--- right
`font-size`
--- wrong
`big`
`text-big`
```

```quiz
--- kind
choice
--- question
Which property changes the background colour?
--- right
`background-color`
--- wrong
`back-colour`
`colour-back`
```

## What you learned

- CSS makes pages look nice.
- Rules look like `h1 { color: blue; }`.
- `.name` styles a class.

You finished HTML! 🎉 Next, try the **CSS** or **JavaScript** course.

```exercise
--- lang
html
--- title
Blue title
--- case
Colour your title! Make every `h1` blue, and write an `<h1>`: `Hello`.
--- steps
1. Make every `h1` blue.
2. Write an `<h1>`: `Hello`.
--- starter

--- tests
test("The h1 is blue", () => expect(getComputedStyle(find("h1")).color).toBe("rgb(0, 0, 255)"));
--- hint
`<style> h1 { color: blue; } </style>`
--- solution
<style>
  h1 { color: blue; }
</style>
<h1>Hello</h1>
```

```exercise
--- lang
html
--- title
Purple text
--- case
Make every paragraph purple, and write a paragraph: `I'm purple!`
--- steps
1. Make every paragraph purple.
2. Write a paragraph: `I'm purple!`
--- starter

--- tests
test("The paragraph is purple", () => expect(getComputedStyle(find("p")).color).toBe("rgb(128, 0, 128)"));
--- hint
`p { color: purple; }`
--- solution
<style>
  p { color: purple; }
</style>
<p>I'm purple!</p>
```

```exercise
--- lang
html
--- title
Fix the spelling
--- case
The heading should be red, but CSS uses American spelling: `colour` doesn't work. Fix it!
--- steps
1. CSS uses American spelling. Fix `colour` so the heading turns red.
--- starter
<style>
  h2 { colour: red; }
</style>
<h2>Oops</h2>
--- tests
test("The h2 is red", () => expect(getComputedStyle(find("h2")).color).toBe("rgb(255, 0, 0)"));
--- hint
`colour` becomes `color`.
--- solution
<style>
  h2 { color: red; }
</style>
<h2>Oops</h2>
```

```exercise
--- lang
html
--- title
Yellow background
--- case
Give the class `card` a yellow background, and write a paragraph with `class="card"`: `Card!`
--- steps
1. Give the class `card` a yellow background.
2. Write a paragraph with `class="card"`: `Card!`
--- starter

--- tests
test("The card is yellow", () => expect(getComputedStyle(find(".card")).backgroundColor).toBe("rgb(255, 255, 0)"));
--- hint
`.card { background-color: yellow; }`
--- solution
<style>
  .card { background-color: yellow; }
</style>
<p class="card">Card!</p>
```

```exercise
--- lang
html
--- title
Big text
--- case
Make every `h1` `50px` big, and write an `<h1>`: `Huge!`
--- steps
1. Make every `h1` `50px` big.
2. Write an `<h1>`: `Huge!`
--- starter

--- tests
test("The h1 is 50px", () => expect(getComputedStyle(find("h1")).fontSize).toBe("50px"));
--- hint
`h1 { font-size: 50px; }`
--- solution
<style>
  h1 { font-size: 50px; }
</style>
<h1>Huge!</h1>
```

```exercise
--- lang
html
--- title
Challenge: styled page
--- case
Style a page: make the `h1` `tomato` coloured and centred, and the class `fun` green. Then write an `<h1>` `My Page` and a paragraph with `class="fun"`: `So cool!`
--- steps
1. Make the `h1` `tomato` coloured and centred.
2. Make the class `fun` green.
3. Write an `<h1>` `My Page` and a paragraph with `class="fun"`: `So cool!`
--- starter

--- tests
test("The h1 is tomato and centred", () => { const s = getComputedStyle(find("h1")); expect(s.color).toBe("rgb(255, 99, 71)"); expect(s.textAlign).toBe("center"); });
test("The fun paragraph is green", () => expect(getComputedStyle(find("p.fun")).color).toBe("rgb(0, 128, 0)"));
--- hint
`h1 { color: tomato; text-align: center; }` and `.fun { color: green; }`
--- solution
<style>
  h1 { color: tomato; text-align: center; }
  .fun { color: green; }
</style>
<h1>My Page</h1>
<p class="fun">So cool!</p>
```
