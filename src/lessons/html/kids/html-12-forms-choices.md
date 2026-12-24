---
number: 12
title: "Forms: Buttons & Choices"
tagline: Tick boxes, pick one, and press the button!
status: full
minutes: 15
---

Sometimes it's easier to **pick** than to type. Let's add tick boxes, choices, dropdowns and buttons!

## Tick boxes and round buttons

| Type | You can pick |
| --- | --- |
| `checkbox` | As many as you like |
| `radio` | Only **one** |

Put the box **inside** the `<label>`, so clicking the words ticks it.

```html run
<form>
  <label><input type="checkbox"> Pizza</label>
  <label><input type="checkbox"> Ice cream</label>
  <p>Ready?</p>
  <label><input type="radio" name="ready"> Yes</label>
  <label><input type="radio" name="ready"> No</label>
</form>
```

Radio buttons in a group need the **same `name`**, so you can only pick one.

```try
--- lang
html
--- title
Yes or no
--- steps
1. Make a form with two radio buttons, both with `name="pet"`.
2. Label them `Yes` and `No`.
--- starter

--- tests
test('There are two radio buttons named "pet"', () => expect(findAll('input[type="radio"][name="pet"]').length).toBe(2));
test("They are labelled Yes and No", () => expect(findAll("label > input[type=radio]").map((i) => i.parentElement.textContent.trim())).toEqual(["Yes", "No"]));
--- hint
`<label><input type="radio" name="pet"> Yes</label>`
--- solution
<form>
  <label><input type="radio" name="pet"> Yes</label>
  <label><input type="radio" name="pet"> No</label>
</form>
```

```quiz
--- kind
choice
--- question
Which one lets you pick **only one**?
--- right
Radio buttons (round)
--- wrong
Checkboxes (square)
Both
```

## Dropdowns and big boxes

`<select>` makes a dropdown. Each choice is an `<option>`.

`<textarea>` is a big box for long messages. It **has** a closing tag.

```html run
<form>
  <select>
    <option>Easy</option>
    <option>Hard</option>
  </select>
  <br>
  <textarea rows="3">Hi!</textarea>
</form>
```

```quiz
--- kind
choice
--- question
Which tags make a dropdown?
--- right
`<select>` and `<option>`
--- wrong
`<ul>` and `<li>`
`<drop>`
```

```quiz
--- kind
choice
--- question
Which tag is a big box for a long message?
--- right
`<textarea>`
--- wrong
`<input>`
`<p>`
```

## The button

`<button>` makes a button that sends the form!

```html run
<form>
  <label><input type="checkbox" name="ready" value="yes"> Ready</label>
  <button type="submit">Play</button>
</form>
```

Tick the box and press **Play**: the console shows what it would send.

```try
--- lang
html
--- title
A dropdown
--- steps
1. Make a `<select>` with three options: `Red`, `Green`, `Blue`.
--- starter

--- tests
test("The dropdown has the three options", () => expect(findAll("select option").map((o) => o.textContent.trim())).toEqual(["Red", "Green", "Blue"]));
--- hint
`<select>`, three `<option>` lines, `</select>`.
--- solution
<select>
  <option>Red</option>
  <option>Green</option>
  <option>Blue</option>
</select>
```

```quiz
--- kind
choice
--- question
What does the button in a form do?
--- right
Sends the form
--- wrong
Deletes the page
Plays music
```

## What you learned

- `checkbox` = pick many. `radio` = pick one (same `name`).
- `<select>` + `<option>` = dropdown.
- `<textarea>` = big box. `<button>` = send!

```exercise
--- lang
html
--- title
Tick box
--- case
Make a tick box inside a label: `I agree`.
--- steps
1. Make a checkbox inside a label: `I agree`.
--- starter

--- tests
test('There is a checkbox inside a label "I agree"', () => expect(find("label > input[type=checkbox]")?.parentElement.textContent.trim()).toBe("I agree"));
--- hint
`<label><input type="checkbox"> I agree</label>`
--- solution
<label><input type="checkbox"> I agree</label>
```

```exercise
--- lang
html
--- title
Fix the group
--- case
You can pick both answers! Radio buttons in a group need the same name. Give both `name="answer"`.
--- steps
1. You can pick both answers! Give both radio buttons `name="answer"`.
--- starter
<label><input type="radio" name="a"> True</label>
<label><input type="radio" name="b"> False</label>
--- tests
test('Both have name="answer"', () => expect(findAll('input[type="radio"]').map((i) => i.name)).toEqual(["answer", "answer"]));
--- hint
Change both names to `answer`.
--- solution
<label><input type="radio" name="answer"> True</label>
<label><input type="radio" name="answer"> False</label>
```

```exercise
--- lang
html
--- title
Level dropdown
--- case
Pick a level! Make a `<select>` with `Easy`, `Medium` and `Hard`.
--- steps
1. Make a `<select>` with `Easy`, `Medium` and `Hard`.
--- starter

--- tests
test("The options are right", () => expect(findAll("select option").map((o) => o.textContent.trim())).toEqual(["Easy", "Medium", "Hard"]));
--- hint
Three `<option>` lines inside `<select>`.
--- solution
<select>
  <option>Easy</option>
  <option>Medium</option>
  <option>Hard</option>
</select>
```

```exercise
--- lang
html
--- title
Message box
--- case
Make a big box for a message: a `<textarea>` with `rows="4"`.
--- steps
1. Make a `<textarea>` with `rows="4"`.
--- starter

--- tests
test("There is a textarea with 4 rows", () => expect(find("textarea")?.getAttribute("rows")).toBe("4"));
test("It has a closing tag", () => check(/<\/textarea>/.test(source()), "Close it with </textarea>."));
--- hint
`<textarea rows="4"></textarea>`
--- solution
<textarea rows="4"></textarea>
```

```exercise
--- lang
html
--- title
Send button
--- case
Make a form with a text box and a submit button that says `Send`.
--- steps
1. Make a form with a text box and a submit button that says `Send`.
--- starter

--- tests
test("There is a text box in the form", () => expect(find("form input")?.getAttribute("type")).toBe("text"));
test('The submit button says "Send"', () => expect(find('form button[type="submit"]')?.textContent.trim()).toBe("Send"));
--- hint
`<button type="submit">Send</button>` inside the form.
--- solution
<form>
  <input type="text">
  <button type="submit">Send</button>
</form>
```

```exercise
--- lang
html
--- title
Challenge: game setup
--- case
Set up a game: a form with a checkbox inside a label `Sound on`, a `<select>` with `Easy` and `Hard`, and a submit button `Play`.
--- steps
1. A form with a checkbox inside a label: `Sound on`.
2. A `<select>` with `Easy` and `Hard`.
3. A submit button: `Play`.
--- starter

--- tests
test("The Sound on checkbox is there", () => expect(find("form label > input[type=checkbox]")?.parentElement.textContent.trim()).toBe("Sound on"));
test("The dropdown has Easy and Hard", () => expect(findAll("form select option").map((o) => o.textContent.trim())).toEqual(["Easy", "Hard"]));
test('The button says "Play"', () => expect(find('form button[type="submit"]')?.textContent.trim()).toBe("Play"));
--- hint
Three parts inside one `<form>`.
--- solution
<form>
  <label><input type="checkbox"> Sound on</label>
  <select>
    <option>Easy</option>
    <option>Hard</option>
  </select>
  <button type="submit">Play</button>
</form>
```
