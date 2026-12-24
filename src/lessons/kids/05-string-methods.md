---
number: 5
title: String Methods
tagline: Magic tools for your text.
status: full
minutes: 15
---

Text has built-in tools called **methods**. You use them with a **dot**: `text.toUpperCase()`.

## What is a method?

A method is a tool that belongs to your text. The `()` means "do it now!"

```js run
const hero = "Super Alex";
console.log(hero.toUpperCase());
console.log(hero.includes("Super"));
console.log(hero.replace("Alex", "Max"));
console.log(hero.slice(0, 5));
```

```quiz
--- kind
choice
--- question
What is a method?
--- right
An action a value can do, like `.toUpperCase()`
--- wrong
A kind of box
A mistake
```

```quiz
--- kind
choice
--- question
What do you need at the end of a method?
--- right
Brackets `()`
--- wrong
A comma
Nothing
```

## Length and letters

`.length` counts the letters. No brackets!

`word[0]` gets the **first** letter. Counting starts at **0**.

| Letter | A | l | e | x |
| --- | --- | --- | --- | --- |
| Number | 0 | 1 | 2 | 3 |

```try
--- title
Count the letters
--- steps
1. Make `word` with `"Robot"` inside.
2. Show `word.length`.
3. Show `word[0]`.
--- starter

--- tests
test("The console shows 5, then R", () => expect(logged()).toEqual(["5", "R"]));
--- hint
`console.log(word.length);` then `console.log(word[0]);`
--- solution
const word = "Robot";
console.log(word.length);
console.log(word[0]);
```

```quiz
--- kind
output
--- question
What does this show?
--- code
console.log("cat".length);
--- right
`3`
--- wrong
`2`
`cat`
```

## Big and small letters

| Tool | `"Hello"` becomes |
| --- | --- |
| `.toUpperCase()` | `"HELLO"` |
| `.toLowerCase()` | `"hello"` |

```try
--- title
Shout it
--- steps
1. Make `message` with `"we won"` inside.
2. Show `message.toUpperCase()`.
--- starter

--- tests
test('The console shows "WE WON"', () => expect(logged()).toEqual(["WE WON"]));
--- hint
`console.log(message.toUpperCase());`
--- solution
const message = "we won";
console.log(message.toUpperCase());
```

```quiz
--- kind
output
--- question
What does this show?
--- code
console.log("hi".toUpperCase());
--- right
`HI`
--- wrong
`hi`
`Hi`
```

## Find, cut and swap

| Tool | Job |
| --- | --- |
| `.includes("cat")` | Is "cat" inside? `true` or `false` |
| `.slice(0, 4)` | Cut out letters 0 to 3 |
| `.replace("a", "b")` | Swap a word |
| `.trim()` | Remove extra spaces at the ends |

```try
--- title
Secret word
--- steps
1. Make `note` with `"Meet at the secret base"` inside.
2. Show `note.includes("secret")`.
--- starter

--- tests
test("The console shows true", () => expect(logged()).toEqual(["true"]));
test("You used includes", () => check(source().includes(".includes("), "Use note.includes(\"secret\")"));
--- hint
`console.log(note.includes("secret"));`
--- solution
const note = "Meet at the secret base";
console.log(note.includes("secret"));
```

```quiz
--- kind
output
--- question
What does this show?
--- code
console.log("I like pizza".includes("pizza"));
--- right
`true`
--- wrong
`false`
`pizza`
```

## What you learned

- Methods are tools: `text.toUpperCase()`.
- `.length` counts letters. `text[0]` is the first letter.
- Tools give you **new** text. The old text stays the same.

```exercise
--- title
How long?
--- case
Space quiz! Keep `"Mars"` in `planet`, and show how many letters it has.
--- steps
1. Make `planet` with `"Mars"` inside.
2. Show `planet.length`.
--- starter

--- tests
test("The console shows 4", () => expect(logged()).toEqual(["4"]));
--- hint
`console.log(planet.length);`
--- solution
const planet = "Mars";
console.log(planet.length);
```

```exercise
--- title
First letter
--- case
Badge time. Keep `"Zara"` in `name`, and show just the first letter.
--- steps
1. Make `name` with `"Zara"` inside.
2. Show the first letter with `name[0]`.
--- starter

--- tests
test("The console shows Z", () => expect(logged()).toEqual(["Z"]));
--- hint
`console.log(name[0]);`
--- solution
const name = "Zara";
console.log(name[0]);
```

```exercise
--- title
Quiet please
--- case
Shh, no shouting! Keep `"STOP"` in `loud`, and show it in small letters.
--- steps
1. Make `loud` with `"STOP"` inside.
2. Show it in small letters.
--- starter

--- tests
test("The console shows stop", () => expect(logged()).toEqual(["stop"]));
--- hint
`console.log(loud.toLowerCase());`
--- solution
const loud = "STOP";
console.log(loud.toLowerCase());
```

```exercise
--- title
Swap the pet
--- case
Your friend has a dog, not a cat. Keep `"I love cats"` in `pet`, and show it with `"cats"` swapped for `"dogs"`.
--- steps
1. Make `pet` with `"I love cats"` inside.
2. Show it with `"cats"` swapped for `"dogs"`.
--- starter

--- tests
test('The console shows "I love dogs"', () => expect(logged()).toEqual(["I love dogs"]));
--- hint
`console.log(pet.replace("cats", "dogs"));`
--- solution
const pet = "I love cats";
console.log(pet.replace("cats", "dogs"));
```

```exercise
--- title
Cut it out
--- case
Cut a word in half! Keep `"Rainbow"` in `word`, and show just `Rain` using `slice`.
--- steps
1. Make `word` with `"Rainbow"` inside.
2. Show `word.slice(0, 4)`. It should show `Rain`.
--- starter

--- tests
test("The console shows Rain", () => expect(logged()).toEqual(["Rain"]));
--- hint
`console.log(word.slice(0, 4));`
--- solution
const word = "Rainbow";
console.log(word.slice(0, 4));
```

```exercise
--- title
Challenge: tidy name
--- case
Someone typed their name with extra spaces and in capitals: `"  SAM  "`. Keep it in `typed`, and show it tidy: no spaces at the ends **and** in small letters.
--- steps
1. Make `typed` with `"  SAM  "` inside (with spaces).
2. Show it with the spaces trimmed **and** in small letters.
--- starter

--- tests
test("The console shows sam", () => expect(logged()).toEqual(["sam"]));
--- hint
Use two tools in a row: `typed.trim().toLowerCase()`
--- solution
const typed = "  SAM  ";
console.log(typed.trim().toLowerCase());
```
