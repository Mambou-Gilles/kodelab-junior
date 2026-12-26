---
number: 17
title: Local Storage & JSON
tagline: Save data so it's still there after a refresh.
status: full
minutes: 45
---

The card shows a robot putting a save file into a treasure chest, and finding it again later. Normally, when you refresh a page, every variable is wiped. **localStorage** is a small storage space in the browser that keeps your data, even after the page is closed. And **JSON** is the way to pack objects and arrays into text, so they fit in that chest. Together they let you save game progress, settings and notes.

**In this sandbox, saved data is kept between runs**, just like a real browser. (This site itself uses localStorage to remember which lessons you've done!)

## Saving and loading text

localStorage stores **pairs**: a **key** (a name) and a **value**. Both are strings.

| Method | Does |
| --- | --- |
| `localStorage.setItem("key", "value")` | saves a value under a key |
| `localStorage.getItem("key")` | gives the saved value back |
| `localStorage.removeItem("key")` | deletes one key |
| `localStorage.clear()` | deletes everything |

```js run
localStorage.setItem("username", "Alex");

const name = localStorage.getItem("username");
console.log(name); // Alex
```

Now remove the `setItem` line and run it again in your head: the name is **still** there, because it was saved.

```quiz
--- kind
choice
--- question
Which line saves the name "Ana" in the browser?
--- right
`localStorage.setItem("name", "Ana")`
--- wrong
`localStorage.save("Ana")`
`localStorage.name("Ana")`
```

```quiz
--- kind
choice
--- question
How long does `localStorage` keep its data?
--- right
Until it is deleted, even after closing the browser
--- wrong
Only until the page reloads
Exactly one hour
```

## When nothing is saved: `null`

If you ask for a key that was never saved, `getItem` gives back `null` (Topic 3):

```js run
console.log(localStorage.getItem("neverSaved")); // null
```

So when you load, always have a backup plan. The `??` operator from Topic 11 is perfect:

```js run
const theme = localStorage.getItem("theme") ?? "light";
console.log(theme); // light, unless you've saved a theme
```

```try
--- title
Remember my colour
--- steps
1. Save `"purple"` under the key `"favColour"`.
2. Load it back into a variable `colour`.
3. Print `colour`.
--- starter

--- tests
test("The console prints purple", () => expect(logged()).toEqual(["purple"]));
test('"favColour" is saved as purple', () => expect(localStorage.getItem("favColour")).toBe("purple"));
--- hint
`localStorage.setItem("favColour", "purple");` then `localStorage.getItem("favColour")`.
--- solution
localStorage.setItem("favColour", "purple");
const colour = localStorage.getItem("favColour");
console.log(colour);
```

```quiz
--- kind
choice
--- question
What does `localStorage.getItem("best")` give if nothing was saved yet?
--- right
`null`
--- wrong
`0`
An error
```

## Everything becomes a string

```video
--- src
json-storage.mp4
--- title
localStorage only keeps text
--- length
1 min 38 s
```

localStorage can **only** store text. Look what happens with a number:

```js run
localStorage.setItem("score", 50);
const score = localStorage.getItem("score");
console.log(score + 10);   // 5010, oops! "50" + 10
console.log(typeof score); // string
console.log(Number(score) + 10); // 60
```

For numbers, convert back with `Number()`. For objects and arrays, there's a better tool: JSON.

```quiz
--- kind
choice
--- question
You save the number 7, then load it. What do you get back?
--- right
The string `"7"`
--- wrong
The number `7`
`undefined`
--- why
localStorage only stores text.
```

```quiz
--- kind
choice
--- question
How do you add 1 to a loaded score correctly?
--- right
`Number(localStorage.getItem("score")) + 1`
--- wrong
`localStorage.getItem("score") + 1`
`localStorage + 1`
```

## What is JSON?

**JSON** (JavaScript Object Notation) is a way of writing data as text. It looks almost exactly like JavaScript objects and arrays, with a few strict rules:

```
{"name": "Alex", "score": 500, "items": ["sword", "map"]}
```

| JSON rule | Example |
| --- | --- |
| Keys **must** be in double quotes | `"name"`, not `name` |
| Strings use **double** quotes only | `"Alex"`, not `'Alex'` |
| No trailing commas | `[1, 2]`, not `[1, 2,]` |
| No functions or `undefined` | they're simply left out |

JSON is used everywhere, not just in localStorage: most websites send data to each other as JSON (Topic 18).

```quiz
--- kind
choice
--- question
What is JSON?
--- right
A way to write data (like arrays and objects) as text
--- wrong
A new programming language for games
A type of image
```

```quiz
--- kind
choice
--- question
Which is valid JSON?
--- right
`{"name": "Ana", "age": 9}`
--- wrong
`{name: 'Ana', age: 9}`
`<name>Ana</name>`
--- why
In JSON, keys and strings use double quotes.
```

## `JSON.stringify` and `JSON.parse`

| Method | Turns | Into |
| --- | --- | --- |
| `JSON.stringify(value)` | an object or array | a JSON string (pack it) |
| `JSON.parse(text)` | a JSON string | an object or array (unpack it) |

```js run
const player = { name: "Alex", score: 500 };

const packed = JSON.stringify(player);
console.log(packed);        // {"name":"Alex","score":500}
console.log(typeof packed); // string

const unpacked = JSON.parse(packed);
console.log(unpacked.score); // 500
```

Put them together with localStorage, and you can save whole objects. This is the card's example:

```js run
const player = { name: "Alex", score: 500 };
localStorage.setItem("saveData", JSON.stringify(player));

const loaded = JSON.parse(localStorage.getItem("saveData"));
console.log(loaded.score); // 500
```

```try
--- title
Save a pet
--- steps
1. Create `pet` with `name` `"Nugget"` and `age` `2`.
2. Save it under the key `"pet"` using `JSON.stringify`.
3. Load it back with `JSON.parse` into `loaded`, and print `loaded.name`.
--- starter

--- tests
test("The console prints Nugget", () => expect(logged()).toEqual(["Nugget"]));
test('"pet" is saved as JSON', () => expect(JSON.parse(localStorage.getItem("pet"))).toEqual({ name: "Nugget", age: 2 }));
--- hint
`localStorage.setItem("pet", JSON.stringify(pet));` and `JSON.parse(localStorage.getItem("pet"))`.
--- solution
const pet = { name: "Nugget", age: 2 };
localStorage.setItem("pet", JSON.stringify(pet));
const loaded = JSON.parse(localStorage.getItem("pet"));
console.log(loaded.name);
```

```quiz
--- kind
output
--- question
What does this print?
--- code
let text = JSON.stringify({ a: 1 });
console.log(typeof text, JSON.parse(text).a);
--- right
`string 1`
--- wrong
`object 1`
`string undefined`
--- why
`stringify` turns the object into text. `parse` turns it back.
```

## Saving a list

Arrays work the same way. A common pattern is **load, change, save**:

```js run
// 1. Load (or start with an empty list)
const scores = JSON.parse(localStorage.getItem("scores")) ?? [];

// 2. Change
scores.push(Math.floor(Math.random() * 100));

// 3. Save
localStorage.setItem("scores", JSON.stringify(scores));

console.log(scores); // run it a few times: the list keeps growing!
```

`JSON.parse(null)` gives `null`, so `?? []` starts a new list the first time.

```quiz
--- kind
choice
--- question
Which line saves the array `todos`?
--- right
`localStorage.setItem("todos", JSON.stringify(todos))`
--- wrong
`localStorage.setItem("todos", todos)`
`localStorage.todos = todos.length`
```

```quiz
--- kind
choice
--- question
When nothing is saved yet, what is a safe way to load the list?
--- right
`JSON.parse(localStorage.getItem("todos")) || []`
--- wrong
`JSON.parse("todos")`
`localStorage.getItem([])`
```

## A page that remembers

With the DOM (Topic 14), you can build things that remember. Type a note, run the example again, and it's still there:

```page
--- html
<textarea id="note" rows="4" cols="30" placeholder="Write a note..."></textarea>
<p id="saved"></p>
--- js
const note = document.getElementById("note");
const saved = document.getElementById("saved");

note.value = localStorage.getItem("myNote") ?? "";

note.addEventListener("input", () => {
  localStorage.setItem("myNote", note.value);
  saved.innerText = "Saved ✓";
});
```

```quiz
--- kind
choice
--- question
When should a page load its saved data?
--- right
When the page starts, so it can show it straight away
--- wrong
Only after the user clicks Save
Never: it loads by itself
```

```quiz
--- kind
choice
--- question
When should a to-do page save its list?
--- right
Every time the list changes
--- wrong
Only once, the first time the page opens
Every millisecond with `setInterval`
```

## Is it safe?

localStorage is great for game saves, settings and notes. But it's **not** a safe place for passwords or private information: anyone using that browser can read it, and so can any code running on the page. Real websites keep private data on their servers.

```quiz
--- kind
choice
--- question
What should you **never** store in `localStorage`?
--- right
Passwords or private information
--- wrong
A game's high score
A colour theme choice
```

```quiz
--- kind
choice
--- question
Who can see what a page saves in `localStorage`?
--- right
Anyone using that browser, in the developer tools
--- wrong
Nobody, ever
Only the website's owner
```

## Common mistakes

**1. Saving an object without `stringify`.** `setItem("p", player)` saves the text `"[object Object]"`. Always `JSON.stringify` first.

**2. Forgetting to `parse`.** `getItem` gives back a string. `loaded.score` on a string is `undefined`. Use `JSON.parse`.

**3. Not handling `null`.** The first time, nothing is saved. Use `?? defaultValue`.

**4. Number maths on strings.** `"50" + 10` is `"5010"`. Use `Number()`.

**5. Different key names.** `setItem("score", …)` and `getItem("Score")` are different keys.

```quiz
--- kind
choice
--- question
Why does this list come back as one long string?
--- code
localStorage.setItem("list", ["a", "b"]);
--- right
The array wasn't turned into JSON with `JSON.stringify`
--- wrong
Arrays can't be in localStorage at all
The key should be a number
```

## Recap

- `localStorage.setItem(key, value)` saves; `getItem(key)` loads (or gives `null`).
- localStorage stores **strings** only.
- `JSON.stringify` packs objects and arrays into text; `JSON.parse` unpacks them.
- Pattern: load (with a default), change, save.
- Don't store passwords or private data in localStorage.

```exercise
--- title
Save your name
--- case
A game should remember who's playing. Save `"Kai"` under the key `"player"`, then load it back and print it.
--- steps
1. Save `"Kai"` under the key `"player"`.
2. Load it and print it.
--- starter

--- tests
test("The console prints Kai", () => expect(logged()).toEqual(["Kai"]));
test('"player" is saved', () => expect(localStorage.getItem("player")).toBe("Kai"));
--- hint
`localStorage.setItem("player", "Kai");`
--- solution
localStorage.setItem("player", "Kai");
console.log(localStorage.getItem("player"));
```

```exercise
--- title
Default value
--- case
A music app remembers the volume, but this player has never set one. Load the key `"volume"`, and if nothing is saved, use `"50"` instead with `??`. Print the result.
--- steps
1. Load the key `"volume"` (it was never saved).
2. If nothing is saved, use `"50"` instead, using `??`.
3. Print the result.
--- starter
localStorage.removeItem("volume");

--- tests
test("The console prints 50", () => expect(logged()).toEqual(["50"]));
test("You used ??", () => check(source().includes("??"), "Use localStorage.getItem(\"volume\") ?? \"50\""));
--- hint
`const volume = localStorage.getItem("volume") ?? "50";`
--- solution
localStorage.removeItem("volume");
const volume = localStorage.getItem("volume") ?? "50";
console.log(volume);
```

```exercise
--- title
Fix the sum
--- case
A game should print `60` coins, but it prints `5010`: the saved value comes back as text, so `+` glues instead of adding. Fix the last line so the saved value is treated as a number.
--- prompt
This should print `60`, but it prints `5010`.
--- steps
1. Fix the last line so the saved value is treated as a number.
--- starter
localStorage.setItem("coins", 50);
const coins = localStorage.getItem("coins");
console.log(coins + 10);
--- tests
test("The console prints 60", () => expect(logged()).toEqual(["60"]));
--- hint
`Number(coins) + 10`
--- solution
localStorage.setItem("coins", 50);
const coins = localStorage.getItem("coins");
console.log(Number(coins) + 10);
```

```exercise
--- title
Pack it
--- case
A game wants to save its `settings`: `sound` is `true` and `level` is `"hard"`. Show what they look like packed as text by printing `JSON.stringify(settings)`.
--- steps
1. Create `settings` with `sound` `true` and `level` `"hard"`.
2. Print `JSON.stringify(settings)`.
--- starter

--- tests
test("The console prints the JSON text", () => expect(logged()).toEqual(["{\"sound\":true,\"level\":\"hard\"}"]));
--- hint
`console.log(JSON.stringify(settings));`
--- solution
const settings = { sound: true, level: "hard" };
console.log(JSON.stringify(settings));
```

```exercise
--- title
Unpack it
--- case
A library's server sent a book as JSON text in `text`. Turn it into an object called `book` with `JSON.parse`, and print `book.title`.
--- steps
1. `text` holds some JSON. Turn it into an object called `book` with `JSON.parse`.
2. Print `book.title`.
--- starter
const text = '{"title":"Wonder","pages":310}';

--- tests
test("The console prints Wonder", () => expect(logged()).toEqual(["Wonder"]));
test("book is an object", () => expect(book).toEqual({ title: "Wonder", pages: 310 }));
--- hint
`const book = JSON.parse(text);`
--- solution
const text = '{"title":"Wonder","pages":310}';
const book = JSON.parse(text);
console.log(book.title);
```

```exercise
--- title
Fix the save
--- case
This game saves `[object Object]` instead of the hero, so loading it crashes. Objects must be packed as text before saving: fix the save so the hero is stored as JSON.
--- prompt
This saves `[object Object]` instead of the hero, so loading it crashes.
--- steps
1. Fix the save so the hero is stored as JSON.
--- starter
const hero = { name: "Zed", level: 4 };
localStorage.setItem("hero", hero);
const loaded = JSON.parse(localStorage.getItem("hero"));
console.log(loaded.level);
--- tests
test("The console prints 4", () => expect(logged()).toEqual(["4"]));
test("The hero is saved as JSON", () => expect(JSON.parse(localStorage.getItem("hero"))).toEqual({ name: "Zed", level: 4 }));
--- hint
`localStorage.setItem("hero", JSON.stringify(hero));`
--- solution
const hero = { name: "Zed", level: 4 };
localStorage.setItem("hero", JSON.stringify(hero));
const loaded = JSON.parse(localStorage.getItem("hero"));
console.log(loaded.level);
```

```exercise
--- title
Save a list
--- case
A drawing app remembers your favourite `colours`: `"red"`, `"blue"` and `"gold"`. Save the list under `"colours"` as JSON, load it back, and print its `length`.
--- steps
1. Create `colours` holding `"red"`, `"blue"` and `"gold"`.
2. Save it under `"colours"` as JSON.
3. Load it back and print its `length`.
--- starter

--- tests
test("The console prints 3", () => expect(logged()).toEqual(["3"]));
test('"colours" is saved as a JSON list', () => expect(JSON.parse(localStorage.getItem("colours"))).toEqual(["red", "blue", "gold"]));
--- hint
`JSON.parse(localStorage.getItem("colours")).length`
--- solution
const colours = ["red", "blue", "gold"];
localStorage.setItem("colours", JSON.stringify(colours));
const loaded = JSON.parse(localStorage.getItem("colours"));
console.log(loaded.length);
```

```exercise
--- title
Visit counter
--- case
A website counts your visits. Load `"visits"` as a number (starting from `0` if nothing is saved), add 1, save it again, and print `"Visit number " + visits`. Press **Run** a few times and watch it go up!
--- steps
1. Load `"visits"` as a number. If nothing is saved, start from `0`.
2. Add 1 and save it again.
3. Print `"Visit number " + visits`.
4. Press **Run** a few times and watch it go up!
--- starter

--- tests
test("Running once more adds 1 to the saved number", () => { const now = Number(localStorage.getItem("visits")); check(now >= 1, "Save the new number under \"visits\"."); expect(logged()).toEqual(["Visit number " + now]); });
test("You used ?? 0 for the first visit", () => check(/\?\?\s*0/.test(source()), "Use Number(localStorage.getItem(\"visits\") ?? 0)"));
--- hint
`let visits = Number(localStorage.getItem("visits") ?? 0);`
--- solution
let visits = Number(localStorage.getItem("visits") ?? 0);
visits++;
localStorage.setItem("visits", visits);
console.log("Visit number " + visits);
```

```exercise
--- title
Clean up
--- case
A game stored something under `"temp"` and now wants it gone. Save `"x"` under `"temp"`, remove it with `removeItem`, then print `localStorage.getItem("temp")`. It should be `null`.
--- steps
1. Save `"x"` under `"temp"`.
2. Remove it with `removeItem`.
3. Print `localStorage.getItem("temp")`. It should be `null`.
--- starter

--- tests
test("The console prints null", () => expect(logged()).toEqual(["null"]));
test("You used removeItem", () => check(source().includes("removeItem"), "Use localStorage.removeItem(\"temp\")"));
--- hint
`localStorage.removeItem("temp");`
--- solution
localStorage.setItem("temp", "x");
localStorage.removeItem("temp");
console.log(localStorage.getItem("temp"));
```

```exercise
--- title
Challenge: high-score table
--- case
Build a high-score table that survives refreshes. Write `addScore(score)`: it loads the array under `"highScores"` (or `[]` if nothing is saved), adds `score`, sorts from biggest to smallest, keeps only the top 3 (`.slice(0, 3)`), saves it, and returns it. Clear old scores with `localStorage.removeItem("highScores")`, call `addScore` with `50`, `90`, `20` and `70`, and print the final list.
--- steps
1. Write a function `addScore(score)` that loads the array under `"highScores"` (or `[]` if nothing is saved), pushes `score`, sorts it from biggest to smallest, keeps only the top 3 (`.slice(0, 3)`), saves it, and returns it.
2. Clear old scores with `localStorage.removeItem("highScores")`, then call `addScore` with `50`, `90`, `20` and `70`.
3. Print the final list.
--- starter
localStorage.removeItem("highScores");

--- tests
test("The final list is 90, 70, 50", () => expect(logged()).toEqual(["[90, 70, 50]"]));
test("The top 3 are saved", () => expect(JSON.parse(localStorage.getItem("highScores"))).toEqual([90, 70, 50]));
test("addScore keeps only 3", () => { localStorage.removeItem("highScores"); addScore(1); addScore(2); addScore(3); expect(addScore(4)).toEqual([4, 3, 2]); });
--- hint
Load with `JSON.parse(localStorage.getItem("highScores")) ?? []`. Sort with `(a, b) => b - a`.
--- solution
localStorage.removeItem("highScores");

function addScore(score) {
  const scores = JSON.parse(localStorage.getItem("highScores")) ?? [];
  scores.push(score);
  scores.sort((a, b) => b - a);
  const top = scores.slice(0, 3);
  localStorage.setItem("highScores", JSON.stringify(top));
  return top;
}

addScore(50);
addScore(90);
addScore(20);
const final = addScore(70);
console.log(final);
```
