---
number: 1
title: What is CSS?
tagline: The language that gives web pages their colours, fonts and layout.
status: full
minutes: 40
---

Every website you've ever liked has two layers. **HTML** builds the structure: headings, paragraphs, pictures, buttons. **CSS** decides how it all looks: the colours, the fonts, the spacing and where things sit on the screen. In this course you'll learn to take a plain HTML page and turn it into something that looks great on a computer, a tablet and a phone.

**How lessons work:** each topic is split into short lessons. Read **Learn**, then open **Practice** to answer a few questions and do the **Your turn** tasks; passing them opens the next lesson. Most tasks give you some HTML that's already written. You add the CSS inside the `<style>` tag, then press **Show my page** to see the result and **Check** to test it.

## HTML is the structure, CSS is the style

Think of a house. HTML is the walls, rooms and doors. CSS is the paint, the wallpaper and the furniture. The same house can look completely different with different decorations, and the walls don't change at all.

Here's a plain HTML page:

```html run
<h1>My Pet Robot</h1>
<p>Bleep is my robot. He likes oil and dancing.</p>
```

And here's the **same HTML**, with a few lines of CSS added:

```html run
<style>
  body { background-color: lightyellow; font-family: Arial, sans-serif; }
  h1 { color: tomato; text-align: center; }
  p { color: navy; font-size: 20px; }
</style>
<h1>My Pet Robot</h1>
<p>Bleep is my robot. He likes oil and dancing.</p>
```

Not one word of the HTML changed. CSS only changes the **look**.

```quiz
--- kind
choice
--- question
Which job does CSS do?
--- right
Colours, fonts, spacing and layout
--- wrong
The headings and paragraphs themselves
Reacting to clicks
```

```quiz
--- kind
choice
--- question
Can the same HTML look completely different with different CSS?
--- right
Yes: CSS changes only the look
--- wrong
No, never
Only if you rewrite the HTML
```

## A CSS rule

CSS is a list of **rules**. Every rule has the same shape:

```
h1 {
  color: tomato;
  font-size: 40px;
}
```

| Part | Example | Job |
| --- | --- | --- |
| **Selector** | `h1` | **which** elements to style |
| **Curly braces** | `{ }` | hold all the styles for that selector |
| **Property** | `color` | **what** to change |
| **Value** | `tomato` | what to change it **to** |
| **Colon** `:` | `color: tomato` | goes between the property and the value |
| **Semicolon** `;` | `tomato;` | ends each style |

One property and value together, like `color: tomato;`, is called a **declaration**. A rule can hold as many declarations as you like.

```try
--- lang
html
--- title
Your first rule
--- steps
1. Inside the `<style>` tag, write a rule that makes every `h1` green.
--- starter
<style>

</style>
<h1>Hello, CSS!</h1>
--- tests
test("The heading is green", () => expect(getComputedStyle(find("h1")).color).toBe("rgb(0, 128, 0)"));
--- hint
`h1 { color: green; }`
--- solution
<style>
  h1 { color: green; }
</style>
<h1>Hello, CSS!</h1>
```

```quiz
--- kind
choice
--- question
In `p { color: blue; }`, what is `p`?
--- right
The selector: which elements to style
--- wrong
The property
The value
```

## Many styles in one rule

Put each declaration on its own line. It's easier to read, and easier to find mistakes:

```html run
<style>
  h2 {
    color: purple;
    font-size: 32px;
    text-align: center;
  }
</style>
<h2>Three styles, one rule</h2>
```

You can also have many rules, one after another. Each one styles different elements:

```html run
<style>
  h1 { color: darkgreen; }
  p { color: gray; }
  button { font-size: 20px; }
</style>
<h1>Plant Shop</h1>
<p>Fresh plants every day.</p>
<button>Buy now</button>
```

```try
--- lang
html
--- title
Style the paragraph
--- steps
1. Write one rule for `p` with three declarations: `color: navy;`, `font-size: 22px;` and `text-align: center;`.
--- starter
<style>

</style>
<p>Welcome to my page!</p>
--- tests
test("The paragraph is navy", () => expect(getComputedStyle(find("p")).color).toBe("rgb(0, 0, 128)"));
test("The paragraph is 22px", () => expect(getComputedStyle(find("p")).fontSize).toBe("22px"));
test("The paragraph is centred", () => expect(getComputedStyle(find("p")).textAlign).toBe("center"));
--- hint
`p { color: navy; font-size: 22px; text-align: center; }`
--- solution
<style>
  p {
    color: navy;
    font-size: 22px;
    text-align: center;
  }
</style>
<p>Welcome to my page!</p>
```

```quiz
--- kind
fill
--- question
Fill in what goes between two declarations.
--- code
h1 { color: navy___ font-size: 40px; }
--- right
`;`
--- wrong
`,`
`.`
```

## Three places to put CSS

### 1. Inline: the `style` attribute

You can put CSS straight onto one element with the `style` attribute. There's no selector and no braces: just declarations.

```html run
<p style="color: red; font-size: 24px;">Only this paragraph is red.</p>
<p>This one is normal.</p>
```

It's quick for testing, but avoid it for real pages: your styles end up scattered all over the HTML, and changing them means hunting through every tag.

### 2. A `<style>` tag

This is what you've been using. On a full page, the `<style>` tag belongs inside the `<head>`, because it's information *about* the page:

```html run
<!DOCTYPE html>
<html lang="en">
  <head>
    <title>Styled page</title>
    <style>
      h1 { color: teal; }
    </style>
  </head>
  <body>
    <h1>Styles live in the head</h1>
  </body>
</html>
```

### 3. A separate `.css` file (the best way)

Real websites keep their CSS in its own file, like `style.css`, and connect it in the `<head>` with a `<link>` tag:

```
<head>
  <link rel="stylesheet" href="style.css">
</head>
```

And `style.css` holds only CSS, with no `<style>` tag:

```
h1 { color: tomato; }
p { color: navy; }
```

Why is this best? One CSS file can style **every page** of a website. Change the colour once, and the whole site updates. In this course we'll use `<style>` tags so everything fits in one editor, but the CSS itself is exactly the same. (The Getting ready page shows how to make your own files with VS Code.)

```try
--- lang
html
--- title
Inline style
--- steps
1. Give the paragraph a `style` attribute that makes its text `orange`.
2. Don't add a `<style>` tag: use the attribute.
--- starter
<p>I'm a special paragraph.</p>
--- tests
test("The paragraph is orange", () => expect(getComputedStyle(find("p")).color).toBe("rgb(255, 165, 0)"));
test("You used the style attribute", () => check(find("p").hasAttribute("style"), "Add style=\"color: orange;\" to the <p> tag."));
--- hint
`<p style="color: orange;">`
--- solution
<p style="color: orange;">I'm a special paragraph.</p>
```

```quiz
--- kind
choice
--- question
Which way of adding CSS is best for a whole website?
--- right
A separate `.css` file linked with `<link>`
--- wrong
A `style` attribute on every tag
Writing it in the `<title>`
```

## Comments in CSS

A CSS comment looks like `/* this */`. The browser ignores it. Use comments to explain your code or to switch a style off for a moment:

```html run
<style>
  /* Main heading colour */
  h1 { color: crimson; }

  /* p { color: blue; }   switched off for now */
</style>
<h1>Comments are ignored</h1>
<p>I'm not blue, because my rule is inside a comment.</p>
```

HTML comments `<!-- -->` don't work inside CSS, and CSS comments `/* */` don't work in HTML. Each language has its own.

```quiz
--- kind
fill
--- question
Fill in how a CSS comment starts.
--- code
___ Colours for the header */
--- right
`/*`
--- wrong
`//`
`<!--`
```

```quiz
--- kind
choice
--- question
Does the browser use the text inside a CSS comment?
--- right
No, it skips it
--- wrong
Yes, as a style
Only on phones
```

## When CSS goes wrong

CSS doesn't show red error messages like JavaScript. A broken style is just **skipped**, and the rest carries on. So if something doesn't change, check:

```html run
<style>
  h1 { colour: red; }      /* British spelling: skipped */
  h2 { color: blue }       /* missing ; but it's the last one, so it works */
  p { color green; }       /* missing colon: skipped */
</style>
<h1>I stay black</h1>
<h2>I'm blue</h2>
<p>I stay black too</p>
```

```quiz
--- kind
choice
--- question
A broken line in your CSS. What does the browser do?
--- right
Skips that declaration and keeps going
--- wrong
Stops reading all CSS
Shows an error on the page
```

```quiz
--- kind
choice
--- question
Where can you see which CSS rules apply to an element?
--- right
In the browser's DevTools (right-click, Inspect)
--- wrong
In the address bar
In the tab title
```

## Common mistakes

**1. British spelling.** CSS uses American spelling: `color`, not `colour`; `center`, not `centre`.

**2. Forgetting the colon or semicolon.** It's `property: value;`. A missing `;` can break the **next** line too.

**3. Missing a closing brace.** Every `{` needs a `}`. Without it, the next rules get swallowed.

**4. Spaces in numbers.** `20 px` doesn't work. Write `20px`.

**5. A `<style>` tag inside a .css file.** The file holds only CSS rules.

```quiz
--- kind
choice
--- question
Which rule has a mistake?
--- right
`p color: red; }`
--- wrong
`p { color: red; }`
`p { color: red; font-size: 18px; }`
```

## Recap

- HTML is the structure; CSS is the style.
- A rule is `selector { property: value; }`.
- CSS can go inline (`style="..."`), in a `<style>` tag, or in a linked `.css` file (best for real sites).
- Comments look like `/* ... */`.
- Broken styles are skipped silently, so check your spelling and punctuation.

```exercise
--- lang
html
--- title
Make it blue
--- case
A space blog wants its title to match the sky. Add CSS in the `<style>` tag that makes the `h1` blue.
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
Big and centred
--- case
A newspaper headline should be big and in the middle. Style the `h1` so it is `48px` big and centred.
--- steps
1. Make the `h1` `48px` big and centred.
--- starter
<style>

</style>
<h1>Big News</h1>
--- tests
test("The heading is 48px", () => expect(getComputedStyle(find("h1")).fontSize).toBe("48px"));
test("The heading is centred", () => expect(getComputedStyle(find("h1")).textAlign).toBe("center"));
--- hint
`h1 { font-size: 48px; text-align: center; }`
--- solution
<style>
  h1 {
    font-size: 48px;
    text-align: center;
  }
</style>
<h1>Big News</h1>
```

```exercise
--- lang
html
--- title
Fix the spelling
--- case
Nothing changes colour on this page because of two spelling mistakes in the CSS (CSS uses American spelling). Fix the CSS so the heading is red and centred.
--- prompt
Nothing changes colour, because of two spelling mistakes.
--- steps
1. Fix the CSS so the heading is red and centred.
--- starter
<style>
  h1 {
    colour: red;
    text-align: centre;
  }
</style>
<h1>Oops</h1>
--- tests
test("The heading is red", () => expect(getComputedStyle(find("h1")).color).toBe("rgb(255, 0, 0)"));
test("The heading is centred", () => expect(getComputedStyle(find("h1")).textAlign).toBe("center"));
--- hint
CSS uses American spelling: `color` and `center`.
--- solution
<style>
  h1 {
    color: red;
    text-align: center;
  }
</style>
<h1>Oops</h1>
```

```exercise
--- lang
html
--- title
Fix the punctuation
--- case
Only part of this rule works, because a colon and a semicolon are missing. Fix it so the paragraph is purple **and** `24px`.
--- prompt
Only part of this rule works. A colon and a semicolon are missing.
--- steps
1. Fix it so the paragraph is purple **and** 24px.
--- starter
<style>
  p {
    color purple;
    font-size: 24px
  }
</style>
<p>Fix me!</p>
--- tests
test("The paragraph is purple", () => expect(getComputedStyle(find("p")).color).toBe("rgb(128, 0, 128)"));
test("The paragraph is 24px", () => expect(getComputedStyle(find("p")).fontSize).toBe("24px"));
--- hint
`color: purple;` needs a colon. Add a `;` after `24px` too, so the rule is tidy.
--- solution
<style>
  p {
    color: purple;
    font-size: 24px;
  }
</style>
<p>Fix me!</p>
```

```exercise
--- lang
html
--- title
Two rules
--- case
A plant shop wants a green title and calm grey text. Write one rule that makes the `h1` `darkgreen` and a second rule that makes the `p` `gray`.
--- steps
1. Make the `h1` `darkgreen`.
2. In a second rule, make the `p` `gray`.
--- starter
<style>

</style>
<h1>Plant Shop</h1>
<p>Fresh plants every day.</p>
--- tests
test("The heading is dark green", () => expect(getComputedStyle(find("h1")).color).toBe("rgb(0, 100, 0)"));
test("The paragraph is gray", () => expect(getComputedStyle(find("p")).color).toBe("rgb(128, 128, 128)"));
--- hint
`h1 { color: darkgreen; }` and `p { color: gray; }`
--- solution
<style>
  h1 { color: darkgreen; }
  p { color: gray; }
</style>
<h1>Plant Shop</h1>
<p>Fresh plants every day.</p>
```

```exercise
--- lang
html
--- title
Page background
--- case
A sky page should be blue all over. Style the `body` so the whole page has a `lightblue` background.
--- steps
1. Style the `body` so the whole page has a `lightblue` background.
--- starter
<style>

</style>
<h1>Sky Page</h1>
<p>Everything is blue up here.</p>
--- tests
test("The page background is light blue", () => expect(getComputedStyle(document.body).backgroundColor).toBe("rgb(173, 216, 230)"));
--- hint
`body { background-color: lightblue; }`
--- solution
<style>
  body { background-color: lightblue; }
</style>
<h1>Sky Page</h1>
<p>Everything is blue up here.</p>
```

```exercise
--- lang
html
--- title
Inline only
--- case
This time there's no `<style>` tag: style the button with a `style` attribute, so its text is `white` on a `green` background.
--- steps
1. Without a `<style>` tag, use a `style` attribute to make the button text `white` with a `green` background.
--- starter
<button>Go!</button>
--- tests
test("The button text is white", () => expect(getComputedStyle(find("button")).color).toBe("rgb(255, 255, 255)"));
test("The button background is green", () => expect(getComputedStyle(find("button")).backgroundColor).toBe("rgb(0, 128, 0)"));
test("You used the style attribute", () => check(find("button").hasAttribute("style") && !findAll("style").length, "Use style=\"...\" on the button, not a <style> tag."));
--- hint
`<button style="color: white; background-color: green;">`
--- solution
<button style="color: white; background-color: green;">Go!</button>
```

```exercise
--- lang
html
--- title
Switch it off
--- case
The paragraph should keep its normal colour, but a rule makes it red. Don't delete the rule: turn it into a CSS comment (`/* ... */`) so it's switched off.
--- prompt
The paragraph should stay its normal colour, but this rule makes it red.
--- steps
1. Don't delete the rule: turn it into a CSS comment, so it's switched off.
--- starter
<style>
  h1 { color: teal; }
  p { color: red; }
</style>
<h1>Teal title</h1>
<p>Normal paragraph</p>
--- tests
test("The heading is still teal", () => expect(getComputedStyle(find("h1")).color).toBe("rgb(0, 128, 128)"));
test("The paragraph is not red", () => check(getComputedStyle(find("p")).color !== "rgb(255, 0, 0)", "Put the p rule inside /* and */."));
test("You used a CSS comment", () => check(source().includes("/*") && source().includes("*/"), "Wrap the rule in /* ... */"));
--- hint
`/* p { color: red; } */`
--- solution
<style>
  h1 { color: teal; }
  /* p { color: red; } */
</style>
<h1>Teal title</h1>
<p>Normal paragraph</p>
```

```exercise
--- lang
html
--- title
Style in the head
--- case
This page has a head but no styles yet. Add a `<style>` tag inside the `<head>` that makes the `h1` `crimson`.
--- steps
1. Add a `<style>` tag inside the `<head>` that makes the `h1` `crimson`.
--- starter
<!DOCTYPE html>
<html lang="en">
  <head>
    <title>My Page</title>

  </head>
  <body>
    <h1>Styled from the head</h1>
  </body>
</html>
--- tests
test("The heading is crimson", () => expect(getComputedStyle(find("h1")).color).toBe("rgb(220, 20, 60)"));
test("The style tag is in the head", () => check(page().head.querySelector("style") !== null, "Put the <style> between <head> and </head>."));
--- hint
`<style> h1 { color: crimson; } </style>` goes under the `<title>`.
--- solution
<!DOCTYPE html>
<html lang="en">
  <head>
    <title>My Page</title>
    <style>
      h1 { color: crimson; }
    </style>
  </head>
  <body>
    <h1>Styled from the head</h1>
  </body>
</html>
```

```exercise
--- lang
html
--- title
Challenge: decorate the robot page
--- case
Decorate the robot page. The `body` gets a `lightyellow` background; the `h1` is `tomato`, centred and `40px`; the `p` is `navy` and `20px`; and the `button` text is `18px`.
--- steps
1. `body`: background `lightyellow`.
2. `h1`: colour `tomato`, centred, `40px`.
3. `p`: colour `navy`, `20px`.
4. `button`: `18px`.
--- starter
<style>

</style>
<h1>My Pet Robot</h1>
<p>Bleep is my robot. He likes oil and dancing.</p>
<button>Say hi to Bleep</button>
--- tests
test("The page is light yellow", () => expect(getComputedStyle(document.body).backgroundColor).toBe("rgb(255, 255, 224)"));
test("The heading is tomato, centred and 40px", () => { const s = getComputedStyle(find("h1")); expect([s.color, s.textAlign, s.fontSize]).toEqual(["rgb(255, 99, 71)", "center", "40px"]); });
test("The paragraph is navy and 20px", () => { const s = getComputedStyle(find("p")); expect([s.color, s.fontSize]).toEqual(["rgb(0, 0, 128)", "20px"]); });
test("The button text is 18px", () => expect(getComputedStyle(find("button")).fontSize).toBe("18px"));
--- hint
Four rules: `body`, `h1`, `p` and `button`.
--- solution
<style>
  body { background-color: lightyellow; }
  h1 {
    color: tomato;
    text-align: center;
    font-size: 40px;
  }
  p {
    color: navy;
    font-size: 20px;
  }
  button { font-size: 18px; }
</style>
<h1>My Pet Robot</h1>
<p>Bleep is my robot. He likes oil and dancing.</p>
<button>Say hi to Bleep</button>
```
