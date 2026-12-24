---
number: 18
title: "What Next: CSS Superpowers"
tagline: You finished CSS! Here are some superpowers.
status: full
minutes: 15
---

You finished the CSS course! 🎉 Here are some superpowers to keep growing.

## Superpower 1: CSS variables

Save a colour **once**, and use it **everywhere**!

```html run
<style>
  :root { --main: tomato; }
  h1 { color: var(--main); }
  button { background: var(--main); color: white; border: none; padding: 8px; }
</style>
<h1>My Site</h1>
<button>Click me</button>
```

| Code | Means |
| --- | --- |
| `--main: tomato;` | save `tomato` in a box called `--main` |
| `var(--main)` | use what's in the box |

Change `tomato` once, and everything changes!

```try
--- lang
html
--- title
My colour box
--- steps
1. Type `:root { --main: purple; }`
2. Type `h1 { color: var(--main); }`
--- starter
<style>

</style>
<h1>Superpowers!</h1>
--- tests
test("The heading is purple from the variable", () => { expect(getComputedStyle(find("h1")).color).toBe("rgb(128, 0, 128)"); check(/var\(\s*--main\s*\)/.test(source()), "Use var(--main)."); });
--- hint
Variable names start with **two** dashes.
--- solution
<style>
  :root { --main: purple; }
  h1 { color: var(--main); }
</style>
<h1>Superpowers!</h1>
```

```quiz
--- kind
fill
--- question
Fill in how you use the variable.
--- code
h1 { color: ___(--main); }
--- right
`var`
--- wrong
`get`
`use`
```

## Superpower 2: DevTools

Right-click any web page and choose **Inspect**. You can see its CSS, and even change it to experiment! (Don't worry: your changes go away when you refresh.)

```quiz
--- kind
choice
--- question
How do you open DevTools to look at CSS?
--- right
Right-click the page and choose Inspect
--- wrong
Turn the screen off
Press the space bar
```

```quiz
--- kind
choice
--- question
Do changes in DevTools stay after you refresh?
--- right
No, copy them into your file
--- wrong
Yes, forever
Only on phones
```

## Superpower 3: cool tools

When you're ready, try tools like **Tailwind** or **Sass**. They're built on the CSS you know!

```quiz
--- kind
choice
--- question
What should you learn before tools like Tailwind?
--- right
Plain CSS
--- wrong
Nothing
Only HTML
```

```quiz
--- kind
choice
--- question
What does Tailwind give you?
--- right
Ready-made CSS classes
--- wrong
Free pictures
A new keyboard
```

## Superpower 4: keep practising

- Make one small thing every day: a button, a card…
- Style your own website about **you**.
- Try the **JavaScript** course to make your pages move and react!

```quiz
--- kind
choice
--- question
What is the best way to get better at CSS?
--- right
Style small things often
--- wrong
Never practise
Read one page once
```

```quiz
--- kind
choice
--- question
Which game helps you learn flexbox?
--- right
Flexbox Froggy
--- wrong
Snakes and ladders
Chess
```

## What you learned

- `--name: value;` saves a value. `var(--name)` uses it.
- DevTools let you look inside any website.
- Practice makes you a CSS superhero! 🦸

```exercise
--- lang
html
--- title
Tomato box
--- case
Save a colour in a variable: type `:root { --main: tomato; }` and `h1 { color: var(--main); }`
--- steps
1. Type `:root { --main: tomato; }` and `h1 { color: var(--main); }`
--- starter
<style>

</style>
<h1>Hello!</h1>
--- tests
test("The heading is tomato from the variable", () => { expect(getComputedStyle(find("h1")).color).toBe("rgb(255, 99, 71)"); check(/var\(\s*--main\s*\)/.test(source()), "Use var(--main)."); });
--- hint
It's the card's example!
--- solution
<style>
  :root { --main: tomato; }
  h1 { color: var(--main); }
</style>
<h1>Hello!</h1>
```

```exercise
--- lang
html
--- title
Change one word
--- case
Change the whole page's colour with one word: change `tomato` to `green` in `:root`.
--- steps
1. Change `tomato` to `green` in `:root`.
--- starter
<style>
  :root { --main: tomato; }
  h1 { color: var(--main); }
  p { color: var(--main); }
</style>
<h1>Title</h1>
<p>Words</p>
--- tests
test("Everything is green", () => expect([getComputedStyle(find("h1")).color, getComputedStyle(find("p")).color]).toEqual(["rgb(0, 128, 0)", "rgb(0, 128, 0)"]));
--- hint
Only change the first line.
--- solution
<style>
  :root { --main: green; }
  h1 { color: var(--main); }
  p { color: var(--main); }
</style>
<h1>Title</h1>
<p>Words</p>
```

```exercise
--- lang
html
--- title
Button colour
--- case
Use the saved colour on the button: its background is `var(--main)`.
--- steps
1. Make the `button` background `var(--main)`.
--- starter
<style>
  :root { --main: royalblue; }
  button { color: white; border: none; padding: 8px; }

</style>
<button>Join</button>
--- tests
test("The button is royal blue", () => expect(getComputedStyle(find("button")).backgroundColor).toBe("rgb(65, 105, 225)"));
--- hint
`button { background: var(--main); }`
--- solution
<style>
  :root { --main: royalblue; }
  button { color: white; border: none; padding: 8px; }
  button { background: var(--main); }
</style>
<button>Join</button>
```

```exercise
--- lang
html
--- title
Fix the dashes
--- case
The variable doesn't work: variables start with two dashes. Make it `--accent`.
--- steps
1. Add a second dash: `--accent`.
--- starter
<style>
  :root { -accent: teal; }
  p { color: var(--accent); }
</style>
<p>Teal</p>
--- tests
test("The paragraph is teal", () => expect(getComputedStyle(find("p")).color).toBe("rgb(0, 128, 128)"));
--- hint
`:root { --accent: teal; }`
--- solution
<style>
  :root { --accent: teal; }
  p { color: var(--accent); }
</style>
<p>Teal</p>
```

```exercise
--- lang
html
--- title
Size box
--- case
Save a size: type `:root { --space: 20px; }` and `.card { padding: var(--space); }`
--- steps
1. Type `:root { --space: 20px; }` and `.card { padding: var(--space); }`
--- starter
<style>
  .card { background: lavender; }

</style>
<div class="card">Card</div>
--- tests
test("The card has 20px padding from the variable", () => { expect(getComputedStyle(find(".card")).padding).toBe("20px"); check(/var\(\s*--space\s*\)/.test(source()), "Use var(--space)."); });
--- hint
Two rules on the empty line.
--- solution
<style>
  .card { background: lavender; }
  :root { --space: 20px; }
  .card { padding: var(--space); }
</style>
<div class="card">Card</div>
```

```exercise
--- lang
html
--- title
Challenge: my theme
--- case
Make your own theme: in `:root`, save `--main: mediumseagreen;`, and use it for the `h1` colour **and** the `button` background.
--- steps
1. In `:root`, save `--main: mediumseagreen;`.
2. Use it for the `h1` colour **and** the `button` background.
--- starter
<style>
  button { color: white; border: none; padding: 8px 16px; }

</style>
<h1>My Club</h1>
<button>Join</button>
--- tests
test("The heading and button are sea green", () => expect([getComputedStyle(find("h1")).color, getComputedStyle(find("button")).backgroundColor]).toEqual(["rgb(60, 179, 113)", "rgb(60, 179, 113)"]));
test("You used the variable twice", () => check((source().match(/var\(\s*--main\s*\)/g) || []).length >= 2, "Use var(--main) in both rules."));
--- hint
`:root { --main: mediumseagreen; }`, then `var(--main)` twice.
--- solution
<style>
  button { color: white; border: none; padding: 8px 16px; }
  :root { --main: mediumseagreen; }
  h1 { color: var(--main); }
  button { background: var(--main); }
</style>
<h1>My Club</h1>
<button>Join</button>
```
