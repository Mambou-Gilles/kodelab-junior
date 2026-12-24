---
number: 8
title: Accessible Forms
tagline: Labels for every box, clear required fields, helpful errors and grouped choices.
status: full
minutes: 35
---

Forms are where people **do** things: sign up, search, send a message. If a form isn't accessible, some people simply can't do them.

## Every box has a label

A **label** tells everyone what to type. It also makes the box easier to hit: clicking the label puts the cursor in the box. There are two ways to connect a label:

```html run
<!-- 1. for + id (the same word) -->
<label for="nickname">Nickname</label>
<input id="nickname">

<!-- 2. Wrap the input inside the label -->
<label>Favourite colour <input name="colour"></label>
```

```try
--- lang
html
--- title
Give it a label
--- prompt
A screen reader only says "edit text" here. What should you type?
--- steps
1. Add `<label for="email">Email</label>` before the input.
2. Give the input `id="email"`, so the label belongs to it.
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
Which connects a label to its box?
--- right
`<label for="email">` with `<input id="email">`
--- wrong
`<label name="email">` with `<input>`
Putting the label after the form
```

## Placeholders are not labels

`placeholder` text disappears as soon as you type, it's usually very light grey, and some screen readers skip it. Use it only for an extra **example** (like `e.g. sam@example.com`), never instead of a label.

```quiz
--- kind
choice
--- question
Why is a placeholder not enough?
--- right
It disappears when you type, and is often very light
--- wrong
Placeholders are not allowed
They make the box smaller
```

```quiz
--- kind
choice
--- question
What is a placeholder good for?
--- right
A short example, like `e.g. sam@example.com`
--- wrong
Replacing the label
Hiding the box
```

## Required fields

Mark required fields in two ways: the `required` attribute (the browser checks it and screen readers say "required"), **and** words people can see, like "(required)". A red star alone isn't enough (Topic 6).

```try
--- lang
html
--- title
Show it's required
--- steps
1. Add `required` to the name box.
2. Add ` (required)` to its label text.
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
How should a required field be marked?
--- right
`required` **and** the word "(required)"
--- wrong
Only a red star
Only a red border
```

## Helpful errors

When something is wrong, say:

1. **What** is wrong: "The email is missing an @".
2. **How** to fix it: "Type an email like sam@example.com".
3. **Where**: next to the box. In the Coder world, connect the message to the box with `aria-describedby="id-of-message"`, so screen readers read it when the box gets focus.

```html run
<label for="mail">Email (required)</label>
<input id="mail" type="email" aria-describedby="mail-error" value="sam.example.com">
<p id="mail-error">The email is missing an @. Example: sam@example.com</p>
```

```quiz
--- kind
choice
--- question
Which error message is best?
--- right
"The email is missing an @. Example: sam@example.com"
--- wrong
"Error!"
"Wrong."
```

```quiz
--- kind
choice
--- question
What connects an error message to its box for screen readers?
--- right
`aria-describedby`
--- wrong
`aria-hidden`
`alt`
```

## Group choices

Radio buttons and checkboxes that answer one question belong in a `<fieldset>`, with the question in a `<legend>`. A screen reader then says "Favourite pet, Cat, radio button", not just "Cat".

```try
--- lang
html
--- title
Group the choices
--- prompt
These radio buttons need a question that ties them together.
--- steps
1. Wrap the three choices in `<fieldset>`.
2. Add `<legend>Favourite pet</legend>` as the first thing inside it.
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
Radio buttons answer one question. What groups them?
--- right
`<fieldset>` with a `<legend>`
--- wrong
A `<table>`
Nothing
```

## Buttons say what they do

"Send message", "Join the club", "Search" are better than "Submit" or "OK".

```quiz
--- kind
choice
--- question
Which button text is best?
--- right
`Send message`
--- wrong
`Submit`
`OK`
```

```quiz
--- kind
choice
--- question
Why is "Join the club" better than "Submit"?
--- right
It says what will happen
--- wrong
It is longer
Submit is not English
```

## Common mistakes

| Mistake | Fix |
| --- | --- |
| No label, only a placeholder | A real `<label>` |
| `for` and `id` don't match | Use exactly the same word |
| Red star only for required | `required` + "(required)" |
| "Error!" with no details | Say what's wrong and how to fix it |
| Loose radio buttons | `<fieldset>` + `<legend>` |
| Button says "Submit" | Say what it does |

```quiz
--- kind
choice
--- question
Why doesn't this label connect?
--- code
<label for="mail">Email</label>
<input id="email">
--- in
html
--- right
`for` and `id` are different words
--- wrong
Labels can't say Email
The input needs `alt`
```

```quiz
--- kind
choice
--- question
Which is a form mistake?
--- right
Loose radio buttons with no fieldset and legend
--- wrong
A label for every box
A clear error message
```

## What you learned

- Every box needs a `<label>`; placeholders are not labels.
- Required: `required` plus the word.
- Errors say what, how and where.
- Group choices with `<fieldset>` and `<legend>`.

```exercise
--- lang
html
--- title
Label the name box
--- case
A box with no label is just "edit text" to a screen reader. Add a label `Name` connected to the input with `for` and `id`.
--- steps
1. Add a label `Name` connected to the input with `for` and `id`.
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
You can also connect a label by putting the box inside it. Wrap the input inside a `<label>` with the text `Favourite food`.
--- steps
1. Wrap the input inside a `<label>` with the text `Favourite food`.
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
This box only has a placeholder, which disappears when you type and isn't a real label. Add a real label `Email` (keep the placeholder as an example if you like).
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
The label doesn't connect to its box, because `for` and `id` are different. Make them match by changing the input's id to `city`.
--- prompt
The label doesn't connect: `for` and `id` are different.
--- steps
1. Make them match: change the input's id to `city`.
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
Make the email box `required`, and say so in words: add ` (required)` to its label.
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
A screen reader should know these checkboxes belong to one question. Group them in a `<fieldset>` with the legend `Clubs I like`.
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

```exercise
--- lang
html
--- title
Label the dropdown and the message box
--- case
Dropdowns and message boxes need labels too. Give the `<select>` the label `Topic` and the `<textarea>` the label `Message`.
--- steps
1. Give the `<select>` the label `Topic`.
2. Give the `<textarea>` the label `Message`.
--- starter
<select id="topic"><option>Games</option><option>Art</option></select>
<textarea id="msg"></textarea>
--- tests
const labelled = (el) => (el.labels && el.labels.length > 0 && Array.from(el.labels).some((l) => l.textContent.trim())) || (el.getAttribute("aria-label") || "").trim();
test("The dropdown has a label", () => check(labelled(find("select")), "<label for=\"topic\">Topic</label>"));
test("The message box has a label", () => check(labelled(find("textarea")), "<label for=\"msg\">Message</label>"));
--- hint
Use `for="topic"` and `for="msg"`.
--- solution
<label for="topic">Topic</label>
<select id="topic"><option>Games</option><option>Art</option></select>
<label for="msg">Message</label>
<textarea id="msg"></textarea>
```

```exercise
--- lang
html
--- title
A helpful error
--- case
The error just says "Error!", which doesn't help anyone fix it. Change it to `The email needs an @, like sam@example.com`, and connect it to the box with `aria-describedby="mail-error"` on the input.
--- prompt
The error just says "Error!".
--- steps
1. Change it to say what's wrong and how to fix it: `The email needs an @, like sam@example.com`.
2. Connect it to the box: add `aria-describedby="mail-error"` to the input.
--- starter
<label for="mail">Email</label>
<input id="mail" type="email" value="sam.example.com">
<p id="mail-error">Error!</p>
--- tests
test("The error says what is wrong", () => check(textOf("#mail-error").includes("@") && textOf("#mail-error").length > 15, "Explain: the email needs an @"));
test("The box is connected to the error", () => expect(find("#mail").getAttribute("aria-describedby")).toBe("mail-error"));
--- hint
`aria-describedby` points to the id of the message.
--- solution
<label for="mail">Email</label>
<input id="mail" type="email" value="sam.example.com" aria-describedby="mail-error">
<p id="mail-error">The email needs an @, like sam@example.com</p>
```

```exercise
--- lang
html
--- title
Not "Submit"
--- case
"Submit" doesn't say what happens. Change the button text to `Join the club`.
--- steps
1. Change the button text to say what it does: `Join the club`.
--- starter
<form>
  <label>Name <input name="name"></label>
  <button>Submit</button>
</form>
--- tests
test("The button says Join the club", () => expect(textOf("button")).toBe("Join the club"));
--- hint
Say what happens when you press it.
--- solution
<form>
  <label>Name <input name="name"></label>
  <button>Join the club</button>
</form>
```

```exercise
--- lang
html
--- title
Challenge: the sign-up form
--- case
Make the sign-up form accessible. Every box gets a connected label: `Name`, `Email` and `Age`. Name and email are `required`, and their labels say `(required)`. The size choices go in a `<fieldset>` with the legend `T-shirt size`. The button says `Sign up`.
--- prompt
Make this form accessible.
--- steps
1. Every box gets a connected label: `Name`, `Email`, `Age`.
2. Name and email are `required`, and their labels say `(required)`.
3. The size choices go in a `<fieldset>` with the legend `T-shirt size`.
4. The button says `Sign up`.
--- starter
<form>
  <input id="name" placeholder="Name">
  <input id="email" type="email" placeholder="Email">
  <input id="age" type="number" placeholder="Age">
  <label><input type="radio" name="size" value="s"> Small</label>
  <label><input type="radio" name="size" value="m"> Medium</label>
  <button>OK</button>
</form>
--- tests
const labelled = (el) => (el.labels && el.labels.length > 0 && Array.from(el.labels).some((l) => l.textContent.trim())) || (el.getAttribute("aria-label") || "").trim();
test("Name, email and age all have labels", () => check(["#name", "#email", "#age"].every((s) => labelled(find(s))), "Add <label for=\"...\"> for each box"));
test("Name and email are required, and their labels say so", () => check(find("#name").required && find("#email").required && /required/i.test(find("#name").labels[0].textContent) && /required/i.test(find("#email").labels[0].textContent), "required + (required)"));
test("The sizes are in a fieldset with the legend T-shirt size", () => check(findAll("fieldset input[type=radio]").length === 2 && textOf("fieldset legend") === "T-shirt size", "<fieldset><legend>T-shirt size</legend>..."));
test("The button says Sign up", () => expect(textOf("button")).toBe("Sign up"));
--- hint
Work box by box, then the fieldset, then the button.
--- solution
<form>
  <label for="name">Name (required)</label>
  <input id="name" required>
  <label for="email">Email (required)</label>
  <input id="email" type="email" required>
  <label for="age">Age</label>
  <input id="age" type="number">
  <fieldset>
    <legend>T-shirt size</legend>
    <label><input type="radio" name="size" value="s"> Small</label>
    <label><input type="radio" name="size" value="m"> Medium</label>
  </fieldset>
  <button>Sign up</button>
</form>
```
