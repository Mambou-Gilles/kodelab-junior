---
number: 11
title: "Forms: Inputs & Labels"
tagline: Let visitors type and send information.
status: full
minutes: 40
---

Forms are how websites **listen**: sign-up pages, search boxes, quizzes, comment boxes. The card shows the three building blocks: the `<form>` container, `<label>` titles that connect to boxes, and `<input>` boxes with different **types**.

**Practice note:** forms here don't really send anything. When you press a form's send button, the console shows what it **would** send.

## The `<form>` container

`<form>` wraps all the boxes that belong together, like an envelope. When the form is sent, everything inside it is sent together.

```html run
<form>
  <input type="text">
  <button>Send</button>
</form>
```

Type something and press **Send**. The console says "Nothing to send". That's because the box has no **name** yet. You'll fix that below.

On a real website, `<form>` has an `action` attribute saying **where** to send the information, usually a program on a server. Writing that program is backend work, a different skill. In HTML, your job is to build the form.

```quiz
--- kind
choice
--- question
What does the `<form>` element do?
--- right
Groups the boxes and the button that send information together
--- wrong
Makes a table
Shows a picture
```

```quiz
--- kind
choice
--- question
Which tag starts a form?
--- right
`<form>`
--- wrong
`<input>`
`<send>`
```

## `<input>`: a box to type in

`<input>` makes a box. Like `<img>`, it's an empty element with **no closing tag**. Its `type` attribute decides what kind of box it is:

```html run
<form>
  <p>Text: <input type="text"></p>
  <p>Password: <input type="password"></p>
  <p>Email: <input type="email"></p>
  <p>Number: <input type="number"></p>
</form>
```

Try typing in each one. Notice that the password box hides what you type, and the number box only accepts numbers. On phones, `type="email"` shows a keyboard with an `@` key.

There are more types: `date` for a calendar, `color` for a colour picker, `range` for a slider, `search` for a search box, and more. You'll meet checkboxes and radio buttons in Topic 12.

```html run
<form>
  <p>Birthday: <input type="date"></p>
  <p>Favourite colour: <input type="color"></p>
  <p>Volume: <input type="range"></p>
</form>
```

```quiz
--- kind
choice
--- question
Which input is best for an email address?
--- right
`<input type="email">`
--- wrong
`<input type="text-email">`
`<input email>`
```

```quiz
--- kind
choice
--- question
Which input hides what you type, with dots?
--- right
`<input type="password">`
--- wrong
`<input type="secret">`
`<input type="hidden-text">`
```

## `<label>`: a title for each box

A box on its own doesn't say what to type. `<label>` gives it a title. The **important** part is connecting them:

1. Give the input an `id`.
2. Give the label a `for` attribute with the **same** name.

```html run
<form>
  <label for="hero">Hero name:</label>
  <input id="hero" type="text">
</form>
```

Now click the words "Hero name:". The box lights up, ready to type! Connected labels make the clickable area bigger, which helps on phones, and screen readers read the label aloud when someone reaches the box. **Every input should have a label.**

```try
--- lang
html
--- title
Name box with a label
--- steps
1. Make a `<form>`.
2. Inside it, a `<label>` that says `Your name:` with `for="name"`.
3. Then a text `<input>` with `id="name"`.
--- starter

--- tests
test("There is a form", () => check(find("form") !== null, "Wrap everything in <form> ... </form>."));
test('The label says "Your name:"', () => expect(textOf("form label")).toBe("Your name:"));
test('The input is a text box with id="name"', () => { expect(find("form input")?.getAttribute("type")).toBe("text"); expect(find("form input")?.id).toBe("name"); });
test("The label is connected to the input", () => expect(find("label")?.getAttribute("for")).toBe("name"));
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
Why does every box need a `<label>`?
--- right
It says what to type, and clicking it puts the cursor in the box
--- wrong
It makes the box wider
Forms don't work without labels
```

## `name`: what gets sent

When a form is sent, each box's value is sent with its `name`, like a label on a parcel. A box without a `name` is **not sent at all**.

```html run
<form>
  <label for="hero">Hero name:</label>
  <input id="hero" name="hero" type="text">
  <label for="power">Power:</label>
  <input id="power" name="power" type="text">
  <button>Send</button>
</form>
```

Fill in both boxes and press **Send**: now the console shows `hero = ...` and `power = ...`.

`id` and `name` look similar but have different jobs: `id` connects the label (and lets CSS and JavaScript find the box), and `name` is the label on the data that gets sent. It's common to give them the same value.

```quiz
--- kind
choice
--- question
What does the `name` attribute do?
--- right
It names the data when the form is sent
--- wrong
It shows a name inside the box
It gives the box a colour
```

```quiz
--- kind
choice
--- question
A form sends `colour=blue`. What was the input's `name`?
--- right
`colour`
--- wrong
`blue`
`input`
```

## Helpful extras: `placeholder`, `value` and `required`

- `placeholder="..."` shows a faint example inside the empty box. It disappears when you type. It's a hint, **not** a replacement for a label.
- `value="..."` fills the box with starting text.
- `required` (no value needed) means the form won't send until the box is filled in. The browser shows a warning for you.

```html run
<form>
  <label for="email">Email:</label>
  <input id="email" name="email" type="email" placeholder="you@example.com" required>
  <label for="city">City:</label>
  <input id="city" name="city" type="text" value="Johannesburg">
  <button>Sign up</button>
</form>
```

Press **Sign up** with the email box empty: the browser stops you. Type something that isn't an email address: it stops you again. You get all that checking without writing any JavaScript.

```try
--- lang
html
--- title
Sign-up form
--- steps
1. Make a `<form>` with an email box: label `Email:` connected to an input with `id="email"`, `name="email"` and `type="email"`.
2. Make the email box `required`, with the placeholder `you@example.com`.
3. Add a `<button>` that says `Join`.
--- starter

--- tests
test("The label is connected to the email box", () => { expect(textOf("label")).toBe("Email:"); expect(find("label")?.getAttribute("for")).toBe("email"); });
test("The input is an email box with id and name email", () => { const i = find("input"); expect(i?.getAttribute("type")).toBe("email"); expect(i?.id).toBe("email"); expect(i?.getAttribute("name")).toBe("email"); });
test("It's required, with the right placeholder", () => { expect(find("input")?.hasAttribute("required")).toBe(true); expect(find("input")?.getAttribute("placeholder")).toBe("you@example.com"); });
test('There is a button that says "Join"', () => expect(textOf("form button")).toBe("Join"));
--- hint
`<input id="email" name="email" type="email" placeholder="you@example.com" required>`
--- solution
<form>
  <label for="email">Email:</label>
  <input id="email" name="email" type="email" placeholder="you@example.com" required>
  <button>Join</button>
</form>
```

```quiz
--- kind
choice
--- question
Which attribute stops the form from sending while the box is empty?
--- right
`required`
--- wrong
`placeholder`
`value`
```

## Layout inside a form

Labels and inputs are **inline**, so they sit side by side and wrap like words. To put each one on its own line, wrap each pair in a block element such as `<p>` or `<div>`, or use `<br>` like the card does:

```html run
<form>
  <p>
    <label for="name2">Hero name:</label>
    <input id="name2" name="hero" type="text">
  </p>
  <p>
    <label for="code">Secret pin:</label>
    <input id="code" name="pin" type="password">
  </p>
</form>
```

```quiz
--- kind
choice
--- question
What is a simple way to put each label and box on its own line?
--- right
Wrap each pair in its own `<p>` or `<div>`
--- wrong
Use five `<br>` tags
Put them in a `<table>`
```

```quiz
--- kind
choice
--- question
Which element is a good wrapper for each label and its box?
--- right
`<div>`
--- wrong
`<span>`
`<title>`
```

## Common mistakes

**1. A label that isn't connected.** The `for` must match the input's `id` exactly.

**2. Forgetting `name`.** Without it, the box's value is never sent.

**3. Using a placeholder instead of a label.** The placeholder vanishes as soon as you type, so people forget what the box was for.

**4. Writing `</input>`.** `<input>` has no closing tag.

**5. Two inputs with the same `id`.** Each id must be unique, or the labels connect to the wrong box.

```quiz
--- kind
choice
--- question
Why does this label not work?
--- code
<label for="email">Email</label>
<input id="mail">
--- right
`for` and `id` must be the same word
--- wrong
Labels can't say Email
The input needs a closing tag
```

## Recap

- `<form>` wraps the boxes that are sent together.
- `<input type="...">` makes a box: `text`, `password`, `email`, `number`, `date`, `color` and more.
- `<label for="x">` connects to `<input id="x">`. Every input needs a label.
- `name` is what the value is sent as.
- `placeholder` shows a hint, `value` fills in a start value, `required` makes a box compulsory.

Next up is **Topic 12: Forms: Buttons & Choices**, with checkboxes, radio buttons, dropdowns and big text boxes.

```exercise
--- lang
html
--- title
A text box
--- case
A website needs somewhere to type. Make a `<form>` with one text `<input>`.
--- steps
1. Make a `<form>` with one text `<input>`.
--- starter

--- tests
test("There is a text input inside a form", () => expect(find("form input")?.getAttribute("type")).toBe("text"));
test("There is no </input>", () => check(!/<\/input>/i.test(source()), "<input> has no closing tag."));
--- hint
`<form><input type="text"></form>`
--- solution
<form>
  <input type="text">
</form>
```

```exercise
--- lang
html
--- title
Connect the label
--- case
Clicking the label should put the cursor in the box, but the label isn't connected. Give the input the id `pet` so it matches the label's `for`.
--- steps
1. The label isn't connected. Give the input the id `pet` so it matches the label's `for`.
--- starter
<form>
  <label for="pet">Pet's name:</label>
  <input type="text">
</form>
--- tests
test('The input has id="pet"', () => expect(find("input")?.id).toBe("pet"));
test("Clicking the label would focus the box", () => expect(find("label")?.control).toBe(find("input")));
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
Secret password
--- case
A login form hides what you type. Make a form with a label `Password:` connected to a password input with `id="pass"`.
--- steps
1. Make a form with a label `Password:` connected to a password input with `id="pass"`.
--- starter

--- tests
test('The input is a password box with id="pass"', () => { expect(find("input")?.getAttribute("type")).toBe("password"); expect(find("input")?.id).toBe("pass"); });
test("The label is connected", () => { expect(textOf("label")).toBe("Password:"); expect(find("label")?.getAttribute("for")).toBe("pass"); });
--- hint
`type="password"`
--- solution
<form>
  <label for="pass">Password:</label>
  <input id="pass" type="password">
</form>
```

```exercise
--- lang
html
--- title
Fix the type
--- case
This box is for an age, but it lets people type letters. Change its type so it only takes numbers.
--- steps
1. This box is for an age, but it lets you type letters. Change its type so it only takes numbers.
--- starter
<form>
  <label for="age">Age:</label>
  <input id="age" type="text">
</form>
--- tests
test("The age box is a number box", () => expect(find("input")?.getAttribute("type")).toBe("number"));
--- hint
`type="number"`
--- solution
<form>
  <label for="age">Age:</label>
  <input id="age" type="number">
</form>
```

```exercise
--- lang
html
--- title
Make it send
--- case
Press the button: nothing is sent, because the box has no name. Give the input the name `city`, then press **Show my page**, type a city and press **Send** to see it in the console.
--- prompt
Press the button: nothing is sent, because the box has no name.
--- steps
1. Give the input the name `city`.
2. Press **Show my page**, type a city and press **Send** to see it in the console.
--- starter
<form>
  <label for="city">City:</label>
  <input id="city" type="text">
  <button>Send</button>
</form>
--- tests
test('The input has name="city"', () => expect(find("input")?.getAttribute("name")).toBe("city"));
test("Sending the form sends the city", () => { find("input").value = "Durban"; sendForm(find("form")); expect(logged().some((l) => l.includes("city = Durban"))).toBe(true); });
--- hint
`<input id="city" name="city" type="text">`
--- solution
<form>
  <label for="city">City:</label>
  <input id="city" name="city" type="text">
  <button>Send</button>
</form>
```

```exercise
--- lang
html
--- title
Add a hint
--- case
The search box should show a greyed example before anyone types. Give it the placeholder `Search games...`
--- steps
1. Give the search box the placeholder `Search games...`
--- starter
<form>
  <label for="q">Search:</label>
  <input id="q" name="q" type="search">
</form>
--- tests
test("The placeholder is right", () => expect(find("input")?.getAttribute("placeholder")).toBe("Search games..."));
--- hint
`placeholder="Search games..."`
--- solution
<form>
  <label for="q">Search:</label>
  <input id="q" name="q" type="search" placeholder="Search games...">
</form>
```

```exercise
--- lang
html
--- title
Must be filled in
--- case
A game shouldn't start without a username. Make the username box `required`, and give it the starting value `player1`.
--- steps
1. Make the username box `required`.
2. Give it the starting value `player1`.
--- starter
<form>
  <label for="user">Username:</label>
  <input id="user" name="user" type="text">
  <button>Play</button>
</form>
--- tests
test("The box is required", () => expect(find("input")?.hasAttribute("required")).toBe(true));
test('It starts with the value "player1"', () => expect(find("input")?.getAttribute("value")).toBe("player1"));
--- hint
`value="player1" required`
--- solution
<form>
  <label for="user">Username:</label>
  <input id="user" name="user" type="text" value="player1" required>
  <button>Play</button>
</form>
```

```exercise
--- lang
html
--- title
Colour and date
--- case
A profile form asks two fun questions, each pair in its own `<p>`. A label `Favourite colour:` connected to a `color` input (`id="fav"`, `name="fav"`), and a label `Birthday:` connected to a `date` input (`id="bday"`, `name="bday"`).
--- steps
1. A label `Favourite colour:` connected to a `color` input (`id="fav"`, `name="fav"`).
2. A label `Birthday:` connected to a `date` input (`id="bday"`, `name="bday"`).
3. Put each pair in its own `<p>`.
--- starter

--- tests
test("The colour picker is right", () => { const i = find("#fav"); expect(i?.getAttribute("type")).toBe("color"); expect(i?.getAttribute("name")).toBe("fav"); expect(i?.labels?.[0]?.textContent.trim()).toBe("Favourite colour:"); });
test("The date picker is right", () => { const i = find("#bday"); expect(i?.getAttribute("type")).toBe("date"); expect(i?.getAttribute("name")).toBe("bday"); expect(i?.labels?.[0]?.textContent.trim()).toBe("Birthday:"); });
test("Each pair is in its own paragraph", () => expect(findAll("p input").length).toBe(2));
--- hint
`<p><label for="fav">Favourite colour:</label> <input id="fav" name="fav" type="color"></p>`
--- solution
<form>
  <p>
    <label for="fav">Favourite colour:</label>
    <input id="fav" name="fav" type="color">
  </p>
  <p>
    <label for="bday">Birthday:</label>
    <input id="bday" name="bday" type="date">
  </p>
</form>
```

```exercise
--- lang
html
--- title
The card's form
--- case
Build the hero form from the card. A label `Hero Name:` connected to a text input with `id="name"`, then a `<br>`, then a label `Secret Pin:` connected to a password input with `id="code"`.
--- steps
1. A form with a label `Hero Name:` connected to a text input with `id="name"`.
2. A `<br>`.
3. A label `Secret Pin:` connected to a password input with `id="code"`.
--- starter

--- tests
test("Hero Name is connected to a text box", () => { expect(find("#name")?.getAttribute("type")).toBe("text"); expect(find("#name")?.labels?.[0]?.textContent.trim()).toBe("Hero Name:"); });
test("Secret Pin is connected to a password box", () => { expect(find("#code")?.getAttribute("type")).toBe("password"); expect(find("#code")?.labels?.[0]?.textContent.trim()).toBe("Secret Pin:"); });
test("There is a <br> between them", () => check(find("form br") !== null, "Add <br> between the two pairs."));
--- hint
This is the card's example.
--- solution
<form>
  <label for="name">Hero Name:</label>
  <input id="name" type="text">
  <br>
  <label for="code">Secret Pin:</label>
  <input id="code" type="password">
</form>
```

```exercise
--- lang
html
--- title
Challenge: club sign-up
--- case
Build a club sign-up form with three labelled boxes, each pair in its own `<p>`. `Name:` is text with the id and name `name`, and it's required. `Email:` is email with the id and name `email`, required, with the placeholder `you@example.com`. `Age:` is a number with the id and name `age`. End with a `<button>` that says `Sign up`.
--- steps
1. A form with three labelled boxes, each pair in its own `<p>`:
2. `Name:` (text, id and name `name`, required), `Email:` (email, id and name `email`, required, placeholder `you@example.com`), `Age:` (number, id and name `age`).
3. A `<button>` that says `Sign up`.
--- starter

--- tests
test("The three boxes have the right types", () => expect(["name", "email", "age"].map((id) => find("#" + id)?.getAttribute("type"))).toEqual(["text", "email", "number"]));
test("Each box has a matching name", () => expect(["name", "email", "age"].map((id) => find("#" + id)?.getAttribute("name"))).toEqual(["name", "email", "age"]));
test("Each box has a connected label", () => expect(["name", "email", "age"].map((id) => find("#" + id)?.labels?.[0]?.textContent.trim())).toEqual(["Name:", "Email:", "Age:"]));
test("Name and email are required, age is not", () => expect(["name", "email", "age"].map((id) => find("#" + id)?.hasAttribute("required"))).toEqual([true, true, false]));
test("The email box has the placeholder", () => expect(find("#email")?.getAttribute("placeholder")).toBe("you@example.com"));
test('The button says "Sign up"', () => expect(textOf("form button")).toBe("Sign up"));
--- hint
One `<p>` per label + input pair. Check each `for` matches its `id`.
--- solution
<form>
  <p>
    <label for="name">Name:</label>
    <input id="name" name="name" type="text" required>
  </p>
  <p>
    <label for="email">Email:</label>
    <input id="email" name="email" type="email" placeholder="you@example.com" required>
  </p>
  <p>
    <label for="age">Age:</label>
    <input id="age" name="age" type="number">
  </p>
  <button>Sign up</button>
</form>
```
