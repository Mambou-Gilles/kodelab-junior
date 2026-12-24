---
number: 8
title: Accessible Forms
tagline: Every box gets a label!
status: full
minutes: 15
---

Forms must work for everyone.

## Every box has a label

```html run
<label for="nickname">Nickname</label>
<input id="nickname">
```

`for` and `id` must match!

```try
--- lang
html
--- title
Give it a label
--- prompt
A screen reader only says "edit text" here. What should you type?
--- steps
1. Before the input, type `<label for="email">Email</label>`
2. Add `id="email"` to the input.
--- starter
<form>
  <input type="email">
  <button>Join</button>
</form>
--- tests
const labelled = (el) => (el.labels && el.labels.length > 0 && Array.from(el.labels).some((l) => l.textContent.trim())) || (el.getAttribute("aria-label") || "").trim();
test("The email box has a label", () => check(labelled(find('input[type="email"]')), "<label for=\"email\">Email</label> and id=\"email\" on the input"));
test("The label says Email", () => check(/email/i.test(textOf("label") || ""), "The label text is Email"));
--- hint
`for` and `id` must be the same word.
--- solution
<form>
  <label for="email">Email</label>
  <input type="email" id="email">
  <button>Join</button>
</form>
```

```quiz
--- kind
choice
--- question
What does every box need?
--- right
A label
--- wrong
A picture
A sound
```

## Placeholders are not labels

Placeholder text disappears when you type. Always use a label.

```quiz
--- kind
choice
--- question
Why isn't a placeholder enough?
--- right
It disappears when you type
--- wrong
It's too loud
It's blue
```

```quiz
--- kind
choice
--- question
What is a placeholder good for?
--- right
A small example
--- wrong
Replacing the label
Nothing
```

## Required

Use `required` **and** write "(required)".

```try
--- lang
html
--- title
Show it's required
--- steps
1. Add `required` inside the `<input ...>`.
2. Change the label to `Name (required)`.
--- starter
<form>
  <label for="name">Name</label>
  <input id="name">
</form>
--- tests
test("The name box is required", () => check(find("#name").required, "Add required to the input"));
test("The label says required", () => check(/required/i.test(textOf("label")), "Name (required)"));
--- hint
Tell people with words, not just a red star.
--- solution
<form>
  <label for="name">Name (required)</label>
  <input id="name" required>
</form>
```

```quiz
--- kind
choice
--- question
How do you show a box is required?
--- right
`required` and the word "(required)"
--- wrong
Only a red star
Nothing
```

## Helpful errors

Say what's wrong and how to fix it: "The email needs an @".

```quiz
--- kind
choice
--- question
Which error is best?
--- right
"The email needs an @"
--- wrong
"Error!"
"No."
```

```quiz
--- kind
choice
--- question
What should a good error say?
--- right
What's wrong and how to fix it
--- wrong
Only "Wrong"
Nothing
```

## Group choices

Radio buttons go in a `<fieldset>` with a `<legend>` (the question).

```try
--- lang
html
--- title
Group the choices
--- prompt
These radio buttons need a question that ties them together.
--- steps
1. Type `<fieldset>` and `<legend>Favourite pet</legend>` before the choices.
2. Type `</fieldset>` after them.
--- starter
<form>
  <label><input type="radio" name="pet" value="cat"> Cat</label>
  <label><input type="radio" name="pet" value="dog"> Dog</label>
  <label><input type="radio" name="pet" value="fish"> Fish</label>
</form>
--- tests
test("The choices are in a fieldset", () => expect(findAll("fieldset input[type=radio]").length).toBe(3));
test("The fieldset has the legend Favourite pet", () => expect(textOf("fieldset legend")).toBe("Favourite pet"));
--- hint
`<legend>` must be the first child of `<fieldset>`.
--- solution
<form>
  <fieldset>
    <legend>Favourite pet</legend>
    <label><input type="radio" name="pet" value="cat"> Cat</label>
    <label><input type="radio" name="pet" value="dog"> Dog</label>
    <label><input type="radio" name="pet" value="fish"> Fish</label>
  </fieldset>
</form>
```

```quiz
--- kind
choice
--- question
What groups radio buttons with a question?
--- right
`<fieldset>` and `<legend>`
--- wrong
`<table>`
`<br>`
```

## What you learned

- Labels for every box.
- `required` + "(required)".
- `<fieldset>` and `<legend>`.

```exercise
--- lang
html
--- title
Label the name box
--- case
A box needs a name. Add a label `Name` connected to the box with `for` and `id`.
--- steps
1. Type `<label for="name">Name</label>` before the input.
2. Add `id="name"` to the input.
--- starter
<input>
--- tests
const labelled = (el) => (el.labels && el.labels.length > 0 && Array.from(el.labels).some((l) => l.textContent.trim())) || (el.getAttribute("aria-label") || "").trim();
test("The box has a label that says Name", () => check(labelled(find("input")) && /name/i.test(textOf("label") || ""), "<label for=\"name\">Name</label> <input id=\"name\">"));
--- hint
Same word in `for` and `id`.
--- solution
<label for="name">Name</label>
<input id="name">
```

```exercise
--- lang
html
--- title
Wrap it
--- case
Put the box inside its label: `<label>Favourite food <input name="food"></label>`.
--- steps
1. Change it to `<label>Favourite food <input name="food"></label>`
--- starter
<input name="food">
--- tests
const labelled = (el) => (el.labels && el.labels.length > 0 && Array.from(el.labels).some((l) => l.textContent.trim())) || (el.getAttribute("aria-label") || "").trim();
test("The box is labelled Favourite food", () => check(labelled(find("input")) && /favourite food/i.test(textOf("label") || ""), "<label>Favourite food <input name=\"food\"></label>"));
--- hint
No `for`/`id` needed when the input is inside the label.
--- solution
<label>Favourite food <input name="food"></label>
```

```exercise
--- lang
html
--- title
Placeholder is not a label
--- case
A placeholder isn't a label: it disappears when you type. Add a real label `Email`.
--- prompt
This box only has a placeholder.
--- steps
1. Add a real label `Email`.
2. Keep the placeholder as an example if you like.
--- starter
<input type="email" placeholder="Email">
--- tests
const labelled = (el) => (el.labels && el.labels.length > 0 && Array.from(el.labels).some((l) => l.textContent.trim())) || (el.getAttribute("aria-label") || "").trim();
test("The email box has a real label", () => check(labelled(find("input")) && /email/i.test(textOf("label") || ""), "Add <label for=\"email\">Email</label>"));
--- hint
`<label for="email">Email</label>` and `id="email"`.
--- solution
<label for="email">Email</label>
<input type="email" id="email" placeholder="e.g. sam@example.com">
```

```exercise
--- lang
html
--- title
Matching for and id
--- case
The label and the box don't match. Change the box's id to `city`.
--- prompt
The label doesn't connect: `for` and `id` are different.
--- steps
1. Change `id="town"` to `id="city"`.
--- starter
<label for="city">City</label>
<input id="town">
--- tests
const labelled = (el) => (el.labels && el.labels.length > 0 && Array.from(el.labels).some((l) => l.textContent.trim())) || (el.getAttribute("aria-label") || "").trim();
test("The label is connected to the box", () => check(labelled(find("input")), "for and id must be the same"));
--- hint
Same word in both.
--- solution
<label for="city">City</label>
<input id="city">
```

```exercise
--- lang
html
--- title
Required in words
--- case
Make the email box `required`, and add ` (required)` to its label.
--- steps
1. Make the email box `required`.
2. Add ` (required)` to its label.
--- starter
<label for="mail">Email</label>
<input id="mail" type="email">
--- tests
test("The box is required", () => check(find("#mail").required, "Add required"));
test("The label says required", () => check(/required/i.test(textOf("label")), "Email (required)"));
--- hint
Two small changes.
--- solution
<label for="mail">Email (required)</label>
<input id="mail" type="email" required>
```

```exercise
--- lang
html
--- title
Fieldset for checkboxes
--- case
These checkboxes answer one question. Group them in a `<fieldset>` with the legend `Clubs I like`.
--- steps
1. Group the checkboxes in a `<fieldset>`.
2. Add the legend `Clubs I like`.
--- starter
<label><input type="checkbox" name="club" value="robots"> Robots</label>
<label><input type="checkbox" name="club" value="art"> Art</label>
--- tests
test("The checkboxes are in a fieldset", () => expect(findAll("fieldset input[type=checkbox]").length).toBe(2));
test("The legend says Clubs I like", () => expect(textOf("fieldset legend")).toBe("Clubs I like"));
--- hint
`<fieldset><legend>...</legend> ... </fieldset>`
--- solution
<fieldset>
  <legend>Clubs I like</legend>
  <label><input type="checkbox" name="club" value="robots"> Robots</label>
  <label><input type="checkbox" name="club" value="art"> Art</label>
</fieldset>
```
