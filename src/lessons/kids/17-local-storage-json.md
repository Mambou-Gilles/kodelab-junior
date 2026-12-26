---
number: 17
title: Local Storage & JSON
tagline: Save things so they don't disappear!
status: full
minutes: 15
---

When you refresh a page, your variables are wiped. **localStorage** is a treasure chest in the browser: things you put in it **stay**!

In this sandbox, saved things stay between runs too.

## Save and load

| Code | Job |
| --- | --- |
| `localStorage.setItem("name", "Alex")` | put `"Alex"` in the chest, with the label `"name"` |
| `localStorage.getItem("name")` | take it out again |

```js run
localStorage.setItem("username", "Alex");
console.log(localStorage.getItem("username"));
```

```try
--- title
Remember my colour
--- steps
1. Type `localStorage.setItem("favColour", "purple");`
2. Show `localStorage.getItem("favColour")`.
--- starter

--- tests
test("The console shows purple", () => expect(logged()).toEqual(["purple"]));
--- hint
`console.log(localStorage.getItem("favColour"));`
--- solution
localStorage.setItem("favColour", "purple");
console.log(localStorage.getItem("favColour"));
```

```quiz
--- kind
choice
--- question
Which saves your name?
--- right
`localStorage.setItem("name", "Ana")`
--- wrong
`localStorage.getItem("Ana")`
`save("Ana")`
```

## Objects need JSON

```video
--- src
json-storage.mp4
--- title
localStorage only keeps text
--- length
1 min 38 s
```

The chest only holds **text**. To save an object, pack it into text first with **JSON**.

| Code | Job |
| --- | --- |
| `JSON.stringify(player)` | pack an object into text |
| `JSON.parse(text)` | unpack text into an object |

```js run
const player = { name: "Alex", score: 500 };
localStorage.setItem("saveData", JSON.stringify(player));

const loaded = JSON.parse(localStorage.getItem("saveData"));
console.log(loaded.score);
```

```try
--- title
Save a pet
--- steps
1. Type `const pet = { name: "Nugget" };`
2. Type `localStorage.setItem("pet", JSON.stringify(pet));`
3. Type `const loaded = JSON.parse(localStorage.getItem("pet"));`
4. Show `loaded.name`.
--- starter

--- tests
test("The console shows Nugget", () => expect(logged()).toEqual(["Nugget"]));
test("The pet is saved as JSON", () => expect(JSON.parse(localStorage.getItem("pet"))).toEqual({ name: "Nugget" }));
--- hint
`console.log(loaded.name);`
--- solution
const pet = { name: "Nugget" };
localStorage.setItem("pet", JSON.stringify(pet));
const loaded = JSON.parse(localStorage.getItem("pet"));
console.log(loaded.name);
```

```quiz
--- kind
choice
--- question
Which turns an object into text, so you can save it?
--- right
`JSON.stringify`
--- wrong
`JSON.parse`
`toUpperCase`
```

```quiz
--- kind
choice
--- question
Which turns saved text back into an object?
--- right
`JSON.parse`
--- wrong
`JSON.stringify`
`localStorage`
```

## What you learned

- `setItem` saves. `getItem` loads.
- The chest only holds text.
- `JSON.stringify` packs objects. `JSON.parse` unpacks them.
- Never save passwords in localStorage!

```exercise
--- title
Save your name
--- case
Make the game remember you! Save `"Kai"` with the label `"player"`, then load it and show it.
--- steps
1. Save `"Kai"` with the label `"player"`.
2. Show `localStorage.getItem("player")`.
--- starter

--- tests
test("The console shows Kai", () => expect(logged()).toEqual(["Kai"]));
--- hint
`localStorage.setItem("player", "Kai");`
--- solution
localStorage.setItem("player", "Kai");
console.log(localStorage.getItem("player"));
```

```exercise
--- title
Save a level
--- case
Remember your level. Save `"7"` with the label `"level"`, then load it and show it.
--- steps
1. Save `"7"` with the label `"level"`.
2. Load it and show it.
--- starter

--- tests
test("The console shows 7", () => expect(logged()).toEqual(["7"]));
test('"level" is saved', () => expect(localStorage.getItem("level")).toBe("7"));
--- hint
`localStorage.setItem("level", "7");`
--- solution
localStorage.setItem("level", "7");
console.log(localStorage.getItem("level"));
```

```exercise
--- title
Pack it
--- case
Pack a toy for saving! Make `toy` with `{ name: "kite" }`, and show it packed into text with `JSON.stringify`.
--- steps
1. Make `toy` with `{ name: "kite" }`.
2. Show `JSON.stringify(toy)`.
--- starter

--- tests
test("The console shows the JSON text", () => expect(logged()).toEqual(["{\"name\":\"kite\"}"]));
--- hint
`console.log(JSON.stringify(toy));`
--- solution
const toy = { name: "kite" };
console.log(JSON.stringify(toy));
```

```exercise
--- title
Unpack it
--- case
The text in `text` is a packed book. Unpack it into `book`, then show `book.title`.
--- steps
1. Type `const book = JSON.parse(text);`
2. Show `book.title`.
--- starter
const text = '{"title":"Wonder"}';

--- tests
test("The console shows Wonder", () => expect(logged()).toEqual(["Wonder"]));
--- hint
`console.log(book.title);`
--- solution
const text = '{"title":"Wonder"}';
const book = JSON.parse(text);
console.log(book.title);
```

```exercise
--- title
Fix the save
--- case
Saving the `hero` doesn't work: objects must be packed into text first. Fix the save so loading works.
--- steps
1. Wrap `hero` in `JSON.stringify(...)` when saving, so it works.
--- starter
const hero = { level: 4 };
localStorage.setItem("hero", hero);
const loaded = JSON.parse(localStorage.getItem("hero"));
console.log(loaded.level);
--- tests
test("The console shows 4", () => expect(logged()).toEqual(["4"]));
--- hint
`localStorage.setItem("hero", JSON.stringify(hero));`
--- solution
const hero = { level: 4 };
localStorage.setItem("hero", JSON.stringify(hero));
const loaded = JSON.parse(localStorage.getItem("hero"));
console.log(loaded.level);
```

```exercise
--- title
Challenge: save a list
--- case
Save your snacks! Put `"chips"`, `"apple"` and `"nuts"` in `snacks`, save them with the label `"snacks"` packed with JSON, load them back, and show how many there are.
--- steps
1. Make `snacks` with `"chips"`, `"apple"` and `"nuts"`.
2. Save it with the label `"snacks"`, packed with JSON.
3. Load it back with `JSON.parse` and show its `length`.
--- starter

--- tests
test("The console shows 3", () => expect(logged()).toEqual(["3"]));
test("The list is saved as JSON", () => expect(JSON.parse(localStorage.getItem("snacks"))).toEqual(["chips", "apple", "nuts"]));
--- hint
Lists are packed just like objects: `JSON.stringify(snacks)`.
--- solution
const snacks = ["chips", "apple", "nuts"];
localStorage.setItem("snacks", JSON.stringify(snacks));
const loaded = JSON.parse(localStorage.getItem("snacks"));
console.log(loaded.length);
```
