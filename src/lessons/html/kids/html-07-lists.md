---
number: 7
title: Lists
tagline: Bullet points and numbered steps.
status: full
minutes: 15
---

Lists keep things neat: shopping lists, top-threes, steps in a recipe.

## Bullet lists

`<ul>` makes a bullet list. Each item goes in `<li>`.

```html run
<ul>
  <li>Snacks</li>
  <li>Water</li>
  <li>Games</li>
</ul>
```

```try
--- lang
html
--- title
Shopping list
--- steps
1. Make a bullet list: `Bread`, `Milk`, `Apples`.
--- starter

--- tests
test("It's a bullet list with the three items", () => expect(findAll("ul > li").map((li) => li.textContent.trim())).toEqual(["Bread", "Milk", "Apples"]));
--- hint
`<ul>`, then `<li>Bread</li>` and the others, then `</ul>`.
--- solution
<ul>
  <li>Bread</li>
  <li>Milk</li>
  <li>Apples</li>
</ul>
```

```quiz
--- kind
choice
--- question
Which tag makes a bullet list?
--- right
`<ul>`
--- wrong
`<ol>`
`<bl>`
```

## Numbered lists

`<ol>` makes a numbered list. The browser adds the numbers for you!

```html run
<ol>
  <li>Wake up</li>
  <li>Get dressed</li>
  <li>Eat breakfast</li>
</ol>
```

Use `<ol>` when the order matters.

```try
--- lang
html
--- title
Top three
--- steps
1. Make a numbered list: `Mango`, `Banana`, `Grapes`.
--- starter

--- tests
test("It's a numbered list with the three items", () => expect(findAll("ol > li").map((li) => li.textContent.trim())).toEqual(["Mango", "Banana", "Grapes"]));
--- hint
Like a bullet list, but with `<ol>` and `</ol>`.
--- solution
<ol>
  <li>Mango</li>
  <li>Banana</li>
  <li>Grapes</li>
</ol>
```

```quiz
--- kind
choice
--- question
Which tag makes a numbered list?
--- right
`<ol>`
--- wrong
`<ul>`
`<li>`
```

## A list inside a list

Put a new list **inside** an `<li>`, before its `</li>`.

```html run
<ul>
  <li>Games
    <ul>
      <li>Chess</li>
      <li>Cards</li>
    </ul>
  </li>
</ul>
```

```quiz
--- kind
choice
--- question
Where does a list inside a list go?
--- right
Inside an `<li>`
--- wrong
After the list
In the `<head>`
```

```quiz
--- kind
choice
--- question
Which tag is each item in a list?
--- right
`<li>`
--- wrong
`<item>`
`<p>`
```

## What you learned

- `<ul>` = bullets. `<ol>` = numbers.
- Each item is an `<li>`.
- Lists can go inside lists.

```exercise
--- lang
html
--- title
Pets
--- case
Make a bullet list of pets: `Cat`, `Dog`, `Fish`.
--- steps
1. Make a bullet list: `Cat`, `Dog`, `Fish`.
--- starter

--- tests
test("It's a bullet list with the three items", () => expect(findAll("ul > li").map((li) => li.textContent.trim())).toEqual(["Cat", "Dog", "Fish"]));
--- hint
`<ul>` with three `<li>` items.
--- solution
<ul>
  <li>Cat</li>
  <li>Dog</li>
  <li>Fish</li>
</ul>
```

```exercise
--- lang
html
--- title
Steps
--- case
These steps happen in order, so make a numbered list: `Open the box`, `Take out the toy`, `Play!`
--- steps
1. Make a numbered list: `Open the box`, `Take out the toy`, `Play!`
--- starter

--- tests
test("It's a numbered list in the right order", () => expect(findAll("ol > li").map((li) => li.textContent.trim())).toEqual(["Open the box", "Take out the toy", "Play!"]));
--- hint
`<ol>` with three `<li>` items.
--- solution
<ol>
  <li>Open the box</li>
  <li>Take out the toy</li>
  <li>Play!</li>
</ol>
```

```exercise
--- lang
html
--- title
Make it numbered
--- case
"Get ready, get set, go!" happens in order. Change this bullet list into a numbered list.
--- steps
1. Change this bullet list into a numbered list.
--- starter
<ul>
  <li>Get ready</li>
  <li>Get set</li>
  <li>Go!</li>
</ul>
--- tests
test("It's now a numbered list", () => { check(find("ol") !== null, "Change <ul> to <ol>."); expect(find("ul")).toBe(null); });
--- hint
Change `<ul>` to `<ol>` and `</ul>` to `</ol>`.
--- solution
<ol>
  <li>Get ready</li>
  <li>Get set</li>
  <li>Go!</li>
</ol>
```

```exercise
--- lang
html
--- title
Fix the list
--- case
The colours aren't real list items yet. Put each colour in its own `<li>`.
--- steps
1. Wrap each colour in `<li>` tags.
--- starter
<ul>
  Red
  Blue
</ul>
--- tests
test("The list has two proper items", () => expect(findAll("ul > li").map((li) => li.textContent.trim())).toEqual(["Red", "Blue"]));
--- hint
`<li>Red</li>` and `<li>Blue</li>`
--- solution
<ul>
  <li>Red</li>
  <li>Blue</li>
</ul>
```

```exercise
--- lang
html
--- title
Title and list
--- case
Make a toy list: an `<h2>` `My Toys` and a bullet list with `Ball` and `Robot`.
--- steps
1. An `<h2>`: `My Toys`.
2. A bullet list: `Ball`, `Robot`.
--- starter

--- tests
test('The h2 says "My Toys"', () => expect(textOf("h2")).toBe("My Toys"));
test("The list is right", () => expect(findAll("ul > li").map((li) => li.textContent.trim())).toEqual(["Ball", "Robot"]));
--- hint
`<h2>My Toys</h2>` then a `<ul>`.
--- solution
<h2>My Toys</h2>
<ul>
  <li>Ball</li>
  <li>Robot</li>
</ul>
```

```exercise
--- lang
html
--- title
Challenge: list in a list
--- case
Make a bullet list with `Snacks` and `Games`. Inside `Games`, add another list: `Chess`, `Cards`.
--- steps
1. Make a bullet list: `Snacks` and `Games`.
2. Inside `Games`, add a list: `Chess`, `Cards`.
--- starter

--- tests
test("The main list has two items", () => expect(findAll("body > ul > li").length).toBe(2));
test("Games holds Chess and Cards", () => expect(findAll("body > ul > li:nth-child(2) li").map((li) => li.textContent.trim())).toEqual(["Chess", "Cards"]));
--- hint
`<li>Games`, then a whole list, then `</li>`.
--- solution
<ul>
  <li>Snacks</li>
  <li>Games
    <ul>
      <li>Chess</li>
      <li>Cards</li>
    </ul>
  </li>
</ul>
```
