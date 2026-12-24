---
number: 11
title: "Forms: Inputs & Labels"
tagline: Boxes visitors can type in.
status: full
minutes: 15
---

Forms let visitors type things, like a name or an email. Here, forms don't really send anything: the console shows what they **would** send.

## Boxes to type in

`<input>` makes a box. `type` says what kind. It has **no closing tag**.

| Type | Box for |
| --- | --- |
| `text` | Words |
| `password` | Secret words (shows dots) |
| `email` | Email addresses |
| `number` | Numbers only |

```html run
<form>
  <p>Name: <input type="text"></p>
  <p>Password: <input type="password"></p>
</form>
```

Try typing in the boxes!

```try
--- lang
html
--- title
A text box
--- steps
1. Make a `<form>` with a text `<input>` inside.
--- starter

--- tests
test("There is a text input inside a form", () => expect(find("form input")?.getAttribute("type")).toBe("text"));
--- hint
`<form><input type="text"></form>`
--- solution
<form>
  <input type="text">
</form>
```

```quiz
--- kind
choice
--- question
Which tag makes a box to type in?
--- right
`<input>`
--- wrong
`<type>`
`<box>`
```

## Labels

A `<label>` tells people what to type. Connect it to the box: the label's `for` must match the box's `id`.

```html run
<form>
  <label for="hero">Hero name:</label>
  <input id="hero" type="text">
</form>
```

Click the words "Hero name:": the box lights up!

```try
--- lang
html
--- title
Label it
--- steps
1. Make a form with a label `Your name:` and a text box.
2. Connect them: `for="name"` on the label, `id="name"` on the box.
--- starter

--- tests
test('The label says "Your name:"', () => expect(textOf("label")).toBe("Your name:"));
test("The label is connected to the box", () => { expect(find("label")?.getAttribute("for")).toBe("name"); expect(find("input")?.id).toBe("name"); });
--- hint
`<label for="name">Your name:</label>` and `<input id="name" type="text">`
--- solution
<form>
  <label for="name">Your name:</label>
  <input id="name" type="text">
</form>
```

```quiz
--- kind
choice
--- question
What does a `<label>` do?
--- right
Says what to type in the box
--- wrong
Makes the box bigger
Sends the form
```

## What you learned

- `<form>` holds the boxes.
- `<input type="...">` makes a box.
- `<label>` says what to type. `for` matches the box's `id`.

```exercise
--- lang
html
--- title
Password box
--- case
Make a form with a box for a secret password: a `password` input.
--- steps
1. Make a form with a `password` input.
--- starter

--- tests
test("There is a password box", () => expect(find("form input")?.getAttribute("type")).toBe("password"));
--- hint
`<input type="password">`
--- solution
<form>
  <input type="password">
</form>
```

```exercise
--- lang
html
--- title
Email box
--- case
Make a form with a box for an email address: an `email` input.
--- steps
1. Make a form with an `email` input.
--- starter

--- tests
test("There is an email box", () => expect(find("form input")?.getAttribute("type")).toBe("email"));
--- hint
`<input type="email">`
--- solution
<form>
  <input type="email">
</form>
```

```exercise
--- lang
html
--- title
Numbers only
--- case
This age box lets you type letters! Change its type to `number`.
--- steps
1. This age box lets you type letters. Change its type to `number`.
--- starter
<form>
  <input type="text">
</form>
--- tests
test("It's a number box", () => expect(find("input")?.getAttribute("type")).toBe("number"));
--- hint
`type="number"`
--- solution
<form>
  <input type="number">
</form>
```

```exercise
--- lang
html
--- title
Connect it
--- case
The label isn't connected to its box. Give the input the id `pet`.
--- steps
1. Give the input the id `pet`, so the label connects to it.
--- starter
<form>
  <label for="pet">Pet's name:</label>
  <input type="text">
</form>
--- tests
test('The input has id="pet"', () => expect(find("input")?.id).toBe("pet"));
--- hint
`<input id="pet" type="text">`
--- solution
<form>
  <label for="pet">Pet's name:</label>
  <input id="pet" type="text">
</form>
```

```exercise
--- lang
html
--- title
A hint inside
--- case
Help people know what to type: give the box `placeholder="Type here"`.
--- steps
1. Add `placeholder="Type here"` to the box.
--- starter
<form>
  <input type="text">
</form>
--- tests
test('The placeholder is "Type here"', () => expect(find("input")?.getAttribute("placeholder")).toBe("Type here"));
--- hint
`<input type="text" placeholder="Type here">`
--- solution
<form>
  <input type="text" placeholder="Type here">
</form>
```

```exercise
--- lang
html
--- title
Challenge: hero form
--- case
Make a hero form: a label `Hero:` connected to a text box with `id="hero"`, and a label `Pin:` connected to a password box with `id="pin"`.
--- steps
1. A label `Hero:` connected to a text box with `id="hero"`.
2. A label `Pin:` connected to a password box with `id="pin"`.
--- starter

--- tests
test("Hero is connected to a text box", () => { expect(find("#hero")?.getAttribute("type")).toBe("text"); expect(find("#hero")?.labels?.[0]?.textContent.trim()).toBe("Hero:"); });
test("Pin is connected to a password box", () => { expect(find("#pin")?.getAttribute("type")).toBe("password"); expect(find("#pin")?.labels?.[0]?.textContent.trim()).toBe("Pin:"); });
--- hint
Two label + input pairs. Each `for` matches an `id`.
--- solution
<form>
  <label for="hero">Hero:</label>
  <input id="hero" type="text">
  <label for="pin">Pin:</label>
  <input id="pin" type="password">
</form>
```
