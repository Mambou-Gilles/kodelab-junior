---
number: 12
title: "Forms: Buttons & Choices"
tagline: Checkboxes, radio buttons, dropdowns and buttons.
status: full
minutes: 40
---

Typing isn't the only way to answer. Often it's easier to **pick**: tick some boxes, choose one option, pick from a list. The card shows these choices, `checkbox`, `radio`, `<select>` and `<textarea>`, plus the `<button>` that sends the form.

## Checkboxes: pick any

`<input type="checkbox">` makes a tick box. Visitors can tick **as many** as they like, or none. Put the input **inside** the label: that connects them without needing `for` and `id`, and clicking the words ticks the box.

```html run
<form>
  <p>Toppings:</p>
  <label><input type="checkbox" name="topping" value="cheese"> Cheese</label>
  <label><input type="checkbox" name="topping" value="mushroom"> Mushroom</label>
  <label><input type="checkbox" name="topping" value="pineapple"> Pineapple</label>
  <button>Order</button>
</form>
```

Tick some and press **Order**. Each ticked box sends its `value`. Unticked boxes send nothing. Add `checked` to tick a box from the start.

```try
--- lang
html
--- title
Pick your sports
--- steps
1. Make a form with three checkboxes, all with `name="sport"`.
2. Values and labels: `football` / `Football`, `tennis` / `Tennis`, `swimming` / `Swimming`.
3. Wrap each checkbox in its label, with the word after the box.
4. Make `Football` ticked from the start.
--- starter

--- tests
test("There are three checkboxes named sport", () => expect(findAll('input[type="checkbox"][name="sport"]').length).toBe(3));
test("The values are right", () => expect(findAll('input[type="checkbox"]').map((i) => i.value)).toEqual(["football", "tennis", "swimming"]));
test("Each box is inside its label", () => expect(findAll("label > input[type=checkbox]").map((i) => i.parentElement.textContent.trim())).toEqual(["Football", "Tennis", "Swimming"]));
test("Only Football starts ticked", () => expect(findAll('input[type="checkbox"]').map((i) => i.checked)).toEqual([true, false, false]));
--- hint
`<label><input type="checkbox" name="sport" value="football" checked> Football</label>`
--- solution
<form>
  <label><input type="checkbox" name="sport" value="football" checked> Football</label>
  <label><input type="checkbox" name="sport" value="tennis"> Tennis</label>
  <label><input type="checkbox" name="sport" value="swimming"> Swimming</label>
</form>
```

```quiz
--- kind
choice
--- question
Which input lets people tick **several** choices?
--- right
`<input type="checkbox">`
--- wrong
`<input type="radio">`
`<select>`
```

## Radio buttons: pick one

`<input type="radio">` makes round buttons where you can pick **only one**, like the buttons on an old radio. The trick is the `name`: all the choices in a group share the **same** name, so choosing one un-chooses the others.

```html run
<form>
  <p>Are you ready?</p>
  <label><input type="radio" name="ready" value="yes"> Yes</label>
  <label><input type="radio" name="ready" value="no"> No</label>
  <p>Size:</p>
  <label><input type="radio" name="size" value="small"> Small</label>
  <label><input type="radio" name="size" value="large" checked> Large</label>
</form>
```

There are two groups here, `ready` and `size`, so you can pick one answer in each.

| | Checkbox | Radio |
| --- | --- | --- |
| How many can be picked? | Any number | Exactly one per group |
| Good for | "Choose your toppings" | "Choose your size" |

```try
--- lang
html
--- title
Yes or no
--- steps
1. Make a form with two radio buttons, both with `name="pet"`.
2. One with value `yes` and label `Yes`, one with value `no` and label `No`.
--- starter

--- tests
test("There are two radio buttons named pet", () => expect(findAll('input[type="radio"][name="pet"]').length).toBe(2));
test("Their values are yes and no", () => expect(findAll('input[type="radio"]').map((i) => i.value)).toEqual(["yes", "no"]));
test("Each is inside its label", () => expect(findAll("label > input[type=radio]").map((i) => i.parentElement.textContent.trim())).toEqual(["Yes", "No"]));
--- hint
`<label><input type="radio" name="pet" value="yes"> Yes</label>`
--- solution
<form>
  <label><input type="radio" name="pet" value="yes"> Yes</label>
  <label><input type="radio" name="pet" value="no"> No</label>
</form>
```

```quiz
--- kind
choice
--- question
What makes radio buttons work as a group, so only one can be picked?
--- right
They all have the same `name`
--- wrong
They all have the same `id`
They are inside a `<table>`
```

## Dropdowns: `<select>` and `<option>`

`<select>` makes a dropdown list, and each choice is an `<option>`. A dropdown is great when there are lots of choices, because it takes up less space than lots of radio buttons. Like other inputs, it gets a label, an `id` and a `name`.

```html run
<form>
  <label for="level">Level:</label>
  <select id="level" name="level">
    <option value="easy">Easy</option>
    <option value="medium" selected>Medium</option>
    <option value="hard">Hard</option>
  </select>
</form>
```

The words between the tags are what people **see**. The `value` is what gets **sent**. `selected` chooses an option from the start.

```try
--- lang
html
--- title
Pick a planet
--- steps
1. A label `Planet:` connected to a `<select>` with `id="planet"` and `name="planet"`.
2. Three options: `Mercury`, `Venus`, `Mars`, with values `mercury`, `venus`, `mars`.
--- starter

--- tests
test("The select is labelled Planet:", () => expect(find("select#planet")?.labels?.[0]?.textContent.trim()).toBe("Planet:"));
test('It has name="planet"', () => expect(find("select")?.getAttribute("name")).toBe("planet"));
test("The options are right", () => expect(findAll("select option").map((o) => o.value + ":" + o.textContent.trim())).toEqual(["mercury:Mercury", "venus:Venus", "mars:Mars"]));
--- hint
`<select id="planet" name="planet">`, three `<option value="...">` lines, `</select>`.
--- solution
<form>
  <label for="planet">Planet:</label>
  <select id="planet" name="planet">
    <option value="mercury">Mercury</option>
    <option value="venus">Venus</option>
    <option value="mars">Mars</option>
  </select>
</form>
```

```quiz
--- kind
choice
--- question
Which tags make a dropdown list?
--- right
`<select>` with `<option>`s
--- wrong
`<ul>` with `<li>`s
`<input type="list">`
```

## Big text boxes: `<textarea>`

`<input type="text">` is one line. For longer answers, like a message or a story, use `<textarea>`. Unlike `<input>`, it **has** a closing tag, and any text between the tags is the starting text. `rows` sets how many lines tall it is.

```html run
<form>
  <label for="msg">Message:</label><br>
  <textarea id="msg" name="msg" rows="4">Hi!</textarea>
</form>
```

```quiz
--- kind
choice
--- question
Which element is for a long message, over several lines?
--- right
`<textarea>`
--- wrong
`<input type="long">`
`<p>`
```

```quiz
--- kind
choice
--- question
Does `<textarea>` need a closing tag?
--- right
Yes: `</textarea>`
--- wrong
No, it is empty
Only if it has text
```

## Buttons

`<button>` makes a clickable button. Inside a form, a button **sends** the form. You can make that clear with `type="submit"`:

```html run
<form>
  <label for="nick">Nickname:</label>
  <input id="nick" name="nick" type="text">
  <button type="submit">Send!</button>
  <button type="reset">Clear</button>
</form>
```

- `type="submit"` sends the form (this is what a button in a form does by default).
- `type="reset"` clears every box back to its starting value.
- `type="button"` does nothing on its own. You'd use JavaScript to make it do something, like the clicker game in the JavaScript course.

```quiz
--- kind
choice
--- question
What does a `<button>` inside a form do by default?
--- right
Sends the form
--- wrong
Clears the page
Nothing at all
```

```quiz
--- kind
choice
--- question
Which text is best for a sign-up form's button?
--- right
`Join the club`
--- wrong
`Submit`
`OK`
```

## Grouping: `<fieldset>` and `<legend>`

`<fieldset>` draws a box around related choices, and `<legend>` gives that box a title. This is especially useful for a group of radio buttons, because screen readers read the legend as the question:

```html run
<form>
  <fieldset>
    <legend>Favourite season</legend>
    <label><input type="radio" name="season" value="summer"> Summer</label>
    <label><input type="radio" name="season" value="winter"> Winter</label>
  </fieldset>
</form>
```

```quiz
--- kind
choice
--- question
Which tags group related choices, with a title?
--- right
`<fieldset>` with `<legend>`
--- wrong
`<div>` with `<title>`
`<group>` with `<name>`
```

```quiz
--- kind
choice
--- question
Where does the `<legend>` go?
--- right
First thing inside the `<fieldset>`
--- wrong
After the form
Inside each `<option>`
```

## Common mistakes

**1. Radio buttons with different names.** Then you can pick all of them! A group must share one `name`.

**2. Forgetting `value` on checkboxes and radios.** Without it, the form just sends `on`.

**3. Writing `<textarea>` like `<input>`.** It needs a closing `</textarea>`.

**4. Using a checkbox for one-answer questions.** If only one answer makes sense, use radio buttons.

**5. A button outside the form.** A submit button only sends the form it's inside.

```quiz
--- kind
choice
--- question
People can pick both "Cat" and "Dog" radio buttons at once. Why?
--- right
The two radio buttons have different `name`s
--- wrong
Radio buttons always allow two
They are missing `<br>` tags
```

## Recap

- `type="checkbox"`: pick any number. `type="radio"`: pick one per group (same `name`).
- `value` is what gets sent. `checked` and `selected` pick a choice from the start.
- `<select>` with `<option>` makes a dropdown.
- `<textarea>` is a big text box, with a closing tag.
- `<button type="submit">` sends the form, `type="reset"` clears it.
- `<fieldset>` and `<legend>` group related choices.

Next up is **Topic 13: Audio & Video**.

```exercise
--- lang
html
--- title
One checkbox
--- case
A form asks people to agree to the rules. Make a form with a checkbox inside a label `I agree`, with `name="agree"` and `value="yes"`.
--- steps
1. Make a form with a checkbox inside a label: `I agree`.
2. Give the checkbox `name="agree"` and `value="yes"`.
--- starter

--- tests
test("There is a checkbox named agree with value yes", () => { const i = find('input[type="checkbox"]'); expect(i?.name).toBe("agree"); expect(i?.value).toBe("yes"); });
test('It is inside a label that says "I agree"', () => expect(find("label > input[type=checkbox]")?.parentElement.textContent.trim()).toBe("I agree"));
--- hint
`<label><input type="checkbox" name="agree" value="yes"> I agree</label>`
--- solution
<form>
  <label><input type="checkbox" name="agree" value="yes"> I agree</label>
</form>
```

```exercise
--- lang
html
--- title
Fix the radio group
--- case
Try it: you can pick both answers, because the radio buttons don't share a name. Give both radio buttons `name="answer"` so only one can be chosen.
--- prompt
Try it: you can pick both answers. The radio buttons don't share a name.
--- steps
1. Give both radio buttons `name="answer"`.
--- starter
<form>
  <label><input type="radio" name="a" value="true"> True</label>
  <label><input type="radio" name="b" value="false"> False</label>
</form>
--- tests
test('Both radio buttons have name="answer"', () => expect(findAll('input[type="radio"]').map((i) => i.name)).toEqual(["answer", "answer"]));
--- hint
Change both `name` attributes to `answer`.
--- solution
<form>
  <label><input type="radio" name="answer" value="true"> True</label>
  <label><input type="radio" name="answer" value="false"> False</label>
</form>
```

```exercise
--- lang
html
--- title
Pizza size
--- case
A pizza shop asks for one size. Make three radio buttons with `name="size"` and the values `small`, `medium` and `large`, labelled `Small`, `Medium` and `Large`, with `Medium` chosen from the start.
--- steps
1. Three radio buttons with `name="size"`: `small`, `medium`, `large`, labelled `Small`, `Medium`, `Large`.
2. Make `Medium` chosen from the start.
--- starter

--- tests
test("The three sizes are right", () => expect(findAll('input[type="radio"][name="size"]').map((i) => i.value)).toEqual(["small", "medium", "large"]));
test("Medium is chosen from the start", () => expect(find('input[type="radio"]:checked')?.value).toBe("medium"));
test("Each is inside its label", () => expect(findAll("label > input[type=radio]").map((i) => i.parentElement.textContent.trim())).toEqual(["Small", "Medium", "Large"]));
--- hint
Add `checked` to the medium one.
--- solution
<form>
  <label><input type="radio" name="size" value="small"> Small</label>
  <label><input type="radio" name="size" value="medium" checked> Medium</label>
  <label><input type="radio" name="size" value="large"> Large</label>
</form>
```

```exercise
--- lang
html
--- title
Game level dropdown
--- case
A game asks for a difficulty. Make a label `Level:` connected to a `<select>` with `id="level"` and `name="level"`, with the options `Easy` (`easy`) and `Hard` (`hard`).
--- steps
1. A label `Level:` connected to a `<select>` with `id="level"` and `name="level"`.
2. Options: `Easy` (`easy`) and `Hard` (`hard`).
--- starter

--- tests
test("The select is labelled", () => expect(find("select#level")?.labels?.[0]?.textContent.trim()).toBe("Level:"));
test("The options are right", () => expect(findAll("select option").map((o) => o.value + ":" + o.textContent.trim())).toEqual(["easy:Easy", "hard:Hard"]));
test('The select has name="level"', () => expect(find("select")?.name).toBe("level"));
--- hint
`<select id="level" name="level">` with two `<option>` lines.
--- solution
<form>
  <label for="level">Level:</label>
  <select id="level" name="level">
    <option value="easy">Easy</option>
    <option value="hard">Hard</option>
  </select>
</form>
```

```exercise
--- lang
html
--- title
Start on Hard
--- case
Most players of this game want a challenge. Make the `Hard` option chosen from the start.
--- steps
1. Make the `Hard` option chosen from the start.
--- starter
<form>
  <select name="level">
    <option value="easy">Easy</option>
    <option value="hard">Hard</option>
  </select>
</form>
--- tests
test("Hard is selected", () => expect(find("select")?.value).toBe("hard"));
test("You used the selected attribute", () => expect(findAll("option")[1]?.hasAttribute("selected")).toBe(true));
--- hint
`<option value="hard" selected>Hard</option>`
--- solution
<form>
  <select name="level">
    <option value="easy">Easy</option>
    <option value="hard" selected>Hard</option>
  </select>
</form>
```

```exercise
--- lang
html
--- title
Message box
--- case
A story competition needs a big writing box. Make a label `Your story:` connected to a `<textarea>` with `id="story"`, `name="story"` and `rows="5"`.
--- steps
1. A label `Your story:` connected to a `<textarea>` with `id="story"`, `name="story"` and `rows="5"`.
--- starter

--- tests
test("The textarea is labelled", () => expect(find("textarea#story")?.labels?.[0]?.textContent.trim()).toBe("Your story:"));
test("It has 5 rows and the name story", () => { expect(find("textarea")?.getAttribute("rows")).toBe("5"); expect(find("textarea")?.name).toBe("story"); });
test("It has a closing tag", () => check(/<\/textarea>/.test(source()), "Close it with </textarea>."));
--- hint
`<textarea id="story" name="story" rows="5"></textarea>`
--- solution
<form>
  <label for="story">Your story:</label>
  <textarea id="story" name="story" rows="5"></textarea>
</form>
```

```exercise
--- lang
html
--- title
Send and clear
--- case
The nickname form needs two buttons: a submit button that says `Send` and a reset button that says `Clear`.
--- steps
1. Add two buttons to the form: a submit button `Send` and a reset button `Clear`.
--- starter
<form>
  <label for="nick">Nickname:</label>
  <input id="nick" name="nick" type="text">
</form>
--- tests
test('There is a submit button that says "Send"', () => expect(find('form button[type="submit"]')?.textContent.trim()).toBe("Send"));
test('There is a reset button that says "Clear"', () => expect(find('form button[type="reset"]')?.textContent.trim()).toBe("Clear"));
--- hint
`<button type="submit">Send</button>` and `<button type="reset">Clear</button>`, inside the form.
--- solution
<form>
  <label for="nick">Nickname:</label>
  <input id="nick" name="nick" type="text">
  <button type="submit">Send</button>
  <button type="reset">Clear</button>
</form>
```

```exercise
--- lang
html
--- title
A titled group
--- case
The pet question needs a title that groups its answers. Wrap the two radio buttons in a `<fieldset>`, with a `<legend>` saying `Favourite pet` as the first thing inside it.
--- steps
1. Wrap the two radio buttons in a `<fieldset>`.
2. Add a `<legend>` that says `Favourite pet` as the first thing inside it.
--- starter
<form>
  <label><input type="radio" name="pet" value="cat"> Cat</label>
  <label><input type="radio" name="pet" value="dog"> Dog</label>
</form>
--- tests
test('The legend says "Favourite pet"', () => expect(textOf("fieldset legend")).toBe("Favourite pet"));
test("Both radio buttons are inside the fieldset", () => expect(findAll("fieldset input[type=radio]").length).toBe(2));
test("The legend comes first", () => expect(find("fieldset")?.firstElementChild?.tagName).toBe("LEGEND"));
--- hint
`<fieldset>`, `<legend>Favourite pet</legend>`, the two labels, `</fieldset>`.
--- solution
<form>
  <fieldset>
    <legend>Favourite pet</legend>
    <label><input type="radio" name="pet" value="cat"> Cat</label>
    <label><input type="radio" name="pet" value="dog"> Dog</label>
  </fieldset>
</form>
```

```exercise
--- lang
html
--- title
The card's form
--- case
Build the game form from the card. A ticked checkbox inside a label `Ready`, a `<select>` with options `Easy` and `Hard`, a `<textarea>` with 2 rows that already contains `Hi!`, and a submit button `Play`.
--- steps
1. A form with a ticked checkbox inside a label: `Ready`.
2. A `<select>` with options `Easy` and `Hard`.
3. A `<textarea>` with 2 rows containing `Hi!`.
4. A submit button: `Play`.
--- starter

--- tests
test("The Ready checkbox is ticked", () => { expect(find("label > input[type=checkbox]")?.parentElement.textContent.trim()).toBe("Ready"); expect(find("input[type=checkbox]")?.checked).toBe(true); });
test("The select has Easy and Hard", () => expect(findAll("select option").map((o) => o.textContent.trim())).toEqual(["Easy", "Hard"]));
test('The textarea has 2 rows and says "Hi!"', () => { expect(find("textarea")?.getAttribute("rows")).toBe("2"); expect(find("textarea")?.value).toBe("Hi!"); });
test('The submit button says "Play"', () => expect(find('button[type="submit"]')?.textContent.trim()).toBe("Play"));
--- hint
This is the card's example.
--- solution
<form>
  <label>
    <input type="checkbox" checked>
    Ready
  </label>
  <select>
    <option>Easy</option>
    <option>Hard</option>
  </select>
  <textarea rows="2">Hi!</textarea>
  <button type="submit">Play</button>
</form>
```

```exercise
--- lang
html
--- title
Challenge: pizza order
--- case
Build a pizza order form. A `<fieldset>` with the legend `Size` and three radios (`name="size"`): `small`, `medium`, `large`. A `<fieldset>` with the legend `Toppings` and three checkboxes (`name="topping"`): `cheese`, `ham`, `olives`. A labelled `<select>` (id and name `crust`) with the options `thin` and `thick`. A labelled `<textarea>` (id and name `notes`, 3 rows) with the label `Notes:`. And a submit button: `Order`.
--- steps
1. A `<fieldset>` with legend `Size` and three radios (`name="size"`): `small`, `medium`, `large`.
2. A `<fieldset>` with legend `Toppings` and three checkboxes (`name="topping"`): `cheese`, `ham`, `olives`.
3. A labelled `<select>` (`id` and `name` `crust`) with options `thin` and `thick`.
4. A labelled `<textarea>` (`id` and `name` `notes`, 3 rows), label `Notes:`.
5. A submit button: `Order`.
--- starter

--- tests
test("The size group is right", () => { expect(findAll("fieldset")[0]?.querySelector("legend")?.textContent.trim()).toBe("Size"); expect(Array.from(findAll("fieldset")[0]?.querySelectorAll('input[type=radio][name=size]') || []).map((i) => i.value)).toEqual(["small", "medium", "large"]); });
test("The toppings group is right", () => { expect(findAll("fieldset")[1]?.querySelector("legend")?.textContent.trim()).toBe("Toppings"); expect(Array.from(findAll("fieldset")[1]?.querySelectorAll('input[type=checkbox][name=topping]') || []).map((i) => i.value)).toEqual(["cheese", "ham", "olives"]); });
test("The crust dropdown is labelled and has two options", () => { expect(find("select#crust")?.labels?.length).toBe(1); expect(find("select")?.name).toBe("crust"); expect(findAll("select option").map((o) => o.value)).toEqual(["thin", "thick"]); });
test("The notes box is labelled, 3 rows", () => { expect(find("textarea#notes")?.labels?.[0]?.textContent.trim()).toBe("Notes:"); expect(find("textarea")?.getAttribute("rows")).toBe("3"); expect(find("textarea")?.name).toBe("notes"); });
test('The submit button says "Order"', () => expect(find('button[type="submit"]')?.textContent.trim()).toBe("Order"));
test("Ordering sends the choices", () => { find("input[value=large]").checked = true; find("input[value=cheese]").checked = true; sendForm(find("form")); expect(logged().some((l) => l.includes("size = large") && l.includes("topping = cheese"))).toBe(true); });
--- hint
Build one part at a time. Every choice needs a `name` and a `value`, or it won't be sent.
--- solution
<form>
  <fieldset>
    <legend>Size</legend>
    <label><input type="radio" name="size" value="small"> Small</label>
    <label><input type="radio" name="size" value="medium"> Medium</label>
    <label><input type="radio" name="size" value="large"> Large</label>
  </fieldset>
  <fieldset>
    <legend>Toppings</legend>
    <label><input type="checkbox" name="topping" value="cheese"> Cheese</label>
    <label><input type="checkbox" name="topping" value="ham"> Ham</label>
    <label><input type="checkbox" name="topping" value="olives"> Olives</label>
  </fieldset>
  <p>
    <label for="crust">Crust:</label>
    <select id="crust" name="crust">
      <option value="thin">Thin</option>
      <option value="thick">Thick</option>
    </select>
  </p>
  <p>
    <label for="notes">Notes:</label>
    <textarea id="notes" name="notes" rows="3"></textarea>
  </p>
  <button type="submit">Order</button>
</form>
```
