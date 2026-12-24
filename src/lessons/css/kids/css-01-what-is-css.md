---
number: 1
title: What is CSS?
tagline: Make your pages colourful and fun!
status: full
minutes: 15
---

**HTML** builds the page. **CSS** makes it look great: colours, sizes, fonts and more!

Each lesson has **Learn** (read it) and **Practice** (questions and tasks). In the tasks, the HTML is already written for you. You add the CSS inside the `<style>` tag.

## HTML builds, CSS paints

Same HTML, two looks:

```html run
<h1>My Pet Robot</h1>
<p>Bleep likes oil and dancing.</p>
```

```html run
<style>
  h1 { color: tomato; text-align: center; }
  p { color: navy; font-size: 20px; }
</style>
<h1>My Pet Robot</h1>
<p>Bleep likes oil and dancing.</p>
```

```quiz
--- kind
choice
--- question
What does CSS do?
--- right
Makes the page look nice: colours, fonts, space
--- wrong
Makes the headings
Makes buttons work
```

```quiz
--- kind
choice
--- question
HTML is the house. What is CSS?
--- right
The paint and decoration
--- wrong
The walls
The door
```

## A CSS rule

| Part | Example | Job |
| --- | --- | --- |
| Selector | `h1` | **which** thing to style |
| Property | `color` | **what** to change |
| Value | `tomato` | change it **to** this |

`h1 { color: tomato; }`

Don't forget the `{ }`, the `:` and the `;`!

```try
--- lang
html
--- title
Make it green
--- steps
1. Inside `<style>`, type `h1 { color: green; }`
--- starter
<style>

</style>
<h1>Hello, CSS!</h1>
--- tests
test("The heading is green", () => expect(getComputedStyle(find("h1")).color).toBe("rgb(0, 128, 0)"));
--- hint
Type it between `<style>` and `</style>`.
--- solution
<style>
  h1 { color: green; }
</style>
<h1>Hello, CSS!</h1>
```

```quiz
--- kind
fill
--- question
Fill in the gap.
--- code
p { color___ blue; }
--- right
`:`
--- wrong
`=`
`,`
```

## More than one style

A rule can hold many styles. Put each one on its own line.

```try
--- title
Big and blue
--- lang
html
--- steps
1. Inside `<style>`, type `p {`
2. Then `color: blue;` and `font-size: 30px;`
3. Close with `}`.
--- starter
<style>

</style>
<p>Look at me!</p>
--- tests
test("The paragraph is blue", () => expect(getComputedStyle(find("p")).color).toBe("rgb(0, 0, 255)"));
test("The paragraph is 30px", () => expect(getComputedStyle(find("p")).fontSize).toBe("30px"));
--- hint
`p { color: blue; font-size: 30px; }`
--- solution
<style>
  p {
    color: blue;
    font-size: 30px;
  }
</style>
<p>Look at me!</p>
```

```quiz
--- kind
choice
--- question
What goes at the end of each style?
--- right
A semicolon `;`
--- wrong
A full stop `.`
Nothing
```

## Three places for CSS

| Where | Looks like |
| --- | --- |
| Inline | `<h1 style="color: red;">` |
| A `<style>` tag | what we use here |
| A `.css` file | best for big websites |

CSS uses American spelling: `color`, not `colour`!

```quiz
--- kind
choice
--- question
Where does the `<style>` tag go?
--- right
In the `<head>`
--- wrong
In a `<p>`
After the page
```

```quiz
--- kind
choice
--- question
Which is best for a big website?
--- right
A separate `.css` file
--- wrong
A `style` on every tag
No CSS
```

## What you learned

- HTML builds, CSS styles.
- A rule: `h1 { color: tomato; }`
- Use `:` and `;` in every style.

```exercise
--- lang
html
--- title
Blue title
--- case
A space page wants a blue title. Make the `h1` blue.
--- steps
1. Make the `h1` blue.
--- starter
<style>

</style>
<h1>Blue Planet</h1>
--- tests
test("The heading is blue", () => expect(getComputedStyle(find("h1")).color).toBe("rgb(0, 0, 255)"));
--- hint
`h1 { color: blue; }`
--- solution
<style>
  h1 { color: blue; }
</style>
<h1>Blue Planet</h1>
```

```exercise
--- lang
html
--- title
Purple words
--- case
Make the words in the paragraph purple: style the `p`.
--- steps
1. Make the `p` purple.
--- starter
<style>

</style>
<p>I love purple!</p>
--- tests
test("The paragraph is purple", () => expect(getComputedStyle(find("p")).color).toBe("rgb(128, 0, 128)"));
--- hint
`p { color: purple; }`
--- solution
<style>
  p { color: purple; }
</style>
<p>I love purple!</p>
```

```exercise
--- lang
html
--- title
Fix the spelling
--- case
The heading should be red, but CSS uses American spelling. Change `colour` to `color`.
--- steps
1. Change `colour` to `color` so the heading turns red.
--- starter
<style>
  h1 { colour: red; }
</style>
<h1>Oops</h1>
--- tests
test("The heading is red", () => expect(getComputedStyle(find("h1")).color).toBe("rgb(255, 0, 0)"));
--- hint
`h1 { color: red; }`
--- solution
<style>
  h1 { color: red; }
</style>
<h1>Oops</h1>
```

```exercise
--- lang
html
--- title
Big text
--- case
Make the title really big: give the `h1` `font-size: 50px;`.
--- steps
1. Make the `h1` `50px` big with `font-size: 50px;`.
--- starter
<style>

</style>
<h1>Huge!</h1>
--- tests
test("The heading is 50px", () => expect(getComputedStyle(find("h1")).fontSize).toBe("50px"));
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
Yellow page
--- case
Make the whole page yellow: give the `body` `background-color: yellow;`.
--- steps
1. Make the whole page yellow: `body { background-color: yellow; }`
--- starter
<style>

</style>
<h1>Sunny day</h1>
--- tests
test("The page is yellow", () => expect(getComputedStyle(document.body).backgroundColor).toBe("rgb(255, 255, 0)"));
--- hint
Type it inside `<style>`.
--- solution
<style>
  body { background-color: yellow; }
</style>
<h1>Sunny day</h1>
```

```exercise
--- lang
html
--- title
Challenge: robot page
--- case
Decorate the robot page: make the `h1` `tomato` and centred (`text-align: center;`), and the `p` `navy`.
--- steps
1. Make the `h1` `tomato` and centred (`text-align: center;`).
2. Make the `p` `navy`.
--- starter
<style>

</style>
<h1>My Pet Robot</h1>
<p>Bleep likes oil and dancing.</p>
--- tests
test("The heading is tomato and centred", () => { const s = getComputedStyle(find("h1")); expect([s.color, s.textAlign]).toEqual(["rgb(255, 99, 71)", "center"]); });
test("The paragraph is navy", () => expect(getComputedStyle(find("p")).color).toBe("rgb(0, 0, 128)"));
--- hint
Two rules: one for `h1`, one for `p`.
--- solution
<style>
  h1 {
    color: tomato;
    text-align: center;
  }
  p { color: navy; }
</style>
<h1>My Pet Robot</h1>
<p>Bleep likes oil and dancing.</p>
```
