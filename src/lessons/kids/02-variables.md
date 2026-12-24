---
number: 2
title: Variables
tagline: Boxes with labels that remember things.
status: full
minutes: 15
---

Games need to remember things: your score, your name, your lives. Code remembers things with **variables**.

## A box with a name

A variable is like a **box with a label**. You put a value inside, and use the label to find it again.

```js run
let score = 100;
console.log(score);
```

Read it like this: "make a box called `score` and put `100` inside."

`console.log(score)` shows what is **inside** the box: `100`. No quotes around `score`!

```try
--- title
Make a box
--- steps
1. Make a variable called `lives` with the number `3` inside.
2. Show `lives` with `console.log`.
--- starter

--- tests
test("lives has 3 inside", () => expect(lives).toBe(3));
test("The console shows 3", () => expect(logged()).toEqual(["3"]));
--- hint
`let lives = 3;` then `console.log(lives);`
--- solution
let lives = 3;
console.log(lives);
```

```quiz
--- kind
output
--- question
What does this show?
--- code
let pet = "dog";
console.log(pet);
--- right
`dog`
--- wrong
`pet`
`"dog"`
```

## Words in a box

A box can hold words too. Words need **quotes**.

```js run
let hero = "Zara";
console.log(hero);
```

```try
--- title
Name your hero
--- steps
1. Make a variable called `pet` with the words `"Rex"` inside.
2. Show `pet`.
--- starter

--- tests
test('pet has "Rex" inside', () => expect(pet).toBe("Rex"));
test("The console shows Rex", () => expect(logged()).toEqual(["Rex"]));
--- hint
`let pet = "Rex";` then `console.log(pet);`
--- solution
let pet = "Rex";
console.log(pet);
```

```quiz
--- kind
choice
--- question
Which line puts the word cat in a box called `animal`?
--- right
`let animal = "cat";`
--- wrong
`let "cat" = animal;`
`animal let cat;`
```

## Change what's inside

With `let`, you can change what's in the box. Write the name, `=`, and the new value. Don't write `let` again!

```js run
let lives = 3;
console.log(lives);

lives = 2;
console.log(lives);
```

You can also add to what's already there:

```js run
let coins = 10;
coins = coins + 5;
console.log(coins);
```

```try
--- title
Level up
--- steps
1. Make `level` with `let`. Put `1` inside.
2. Change `level` to `2`.
3. Show `level`.
--- starter

--- tests
test("level ends up as 2", () => expect(level).toBe(2));
test("The console shows 2", () => expect(logged()).toEqual(["2"]));
--- hint
`let level = 1;` then `level = 2;` then `console.log(level);`
--- solution
let level = 1;
level = 2;
console.log(level);
```

```quiz
--- kind
output
--- question
What does this show?
--- code
let lives = 3;
lives = 1;
console.log(lives);
--- right
`1`
--- wrong
`3`
`4`
```

## Locked boxes: `const`

`const` makes a **locked** box. Once something is inside, it can't change. Use `const` for things that stay the same, like a name.

```js run
const name = "Mia";
console.log(name);

name = "Leo"; // Not allowed! The box is locked.
```

- `let`: the value **can** change (like a score)
- `const`: the value **stays** the same (like a name)

```try
--- title
Unlock the box
--- steps
1. This code breaks because `stars` is locked.
2. Change **one word** so `stars` can change.
--- starter
const stars = 1;
stars = 2;
console.log(stars);
--- tests
test("The console shows 2", () => expect(logged()).toEqual(["2"]));
--- hint
Change `const` to `let`.
--- solution
let stars = 1;
stars = 2;
console.log(stars);
```

```quiz
--- kind
choice
--- question
Which box can't change?
--- right
`const`
--- wrong
`let`
Both can change
```

## Good names

- No spaces: `highScore`, not `high score`.
- Start small, then a capital for each new word: `playerName`. This is called **camelCase** 🐫.
- Capitals matter: `score` and `Score` are different boxes.

```quiz
--- kind
choice
--- question
Which is a good name?
--- right
`myScore`
--- wrong
`my score`
`1score`
--- why
No spaces, and don't start with a number.
```

```quiz
--- kind
choice
--- question
Which name tells you what is inside?
--- right
`petName`
--- wrong
`x`
`thing`
```

## What you learned

- A **variable** is a box with a name.
- `let` boxes can change. `const` boxes are locked.
- Change a box with `name = newValue`.
- Use camelCase names.

```exercise
--- title
My pet
--- case
Your new puppy is called Rex, forever. Keep `"Rex"` in a box called `petName`, made with `const`, and show `petName`.
--- steps
1. Make `petName` with `const`. Put `"Rex"` inside.
2. Show `petName`.
--- starter

--- tests
test('petName has "Rex" inside', () => expect(petName).toBe("Rex"));
test("The console shows Rex", () => expect(logged()).toEqual(["Rex"]));
--- hint
`const petName = "Rex";`
--- solution
const petName = "Rex";
console.log(petName);
```

```exercise
--- title
Two boxes
--- case
Meet a new friend! Keep `"Ada"` in `firstName` and `12` in `age`, then show both in one `console.log`.
--- steps
1. Make `firstName` with `"Ada"` inside.
2. Make `age` with `12` inside.
3. Show both with one `console.log`: `console.log(firstName, age);`
--- starter

--- tests
test('firstName has "Ada" inside', () => expect(firstName).toBe("Ada"));
test("age has 12 inside", () => expect(age).toBe(12));
test('The console shows "Ada 12"', () => expect(logged()).toEqual(["Ada 12"]));
--- hint
`const firstName = "Ada";` and `const age = 12;`
--- solution
const firstName = "Ada";
const age = 12;
console.log(firstName, age);
```

```exercise
--- title
Lose a life
--- case
In your game, `lives` starts at `3` (use `let`). Then you bump into a monster, and `lives` becomes `2`. Show `lives`.
--- steps
1. Make `lives` with `let`. Put `3` inside.
2. Change it to `2`.
3. Show `lives`.
--- starter

--- tests
test("lives ends up as 2", () => expect(lives).toBe(2));
test("The console shows 2", () => expect(logged()).toEqual(["2"]));
--- hint
`let lives = 3;` then `lives = 2;`
--- solution
let lives = 3;
lives = 2;
console.log(lives);
```

```exercise
--- title
Fix the locked box
--- case
The `score` needs to change during the game, but its box is locked! Fix it so the console shows `0` then `10`.
--- steps
1. `score` needs to change, but it's locked.
2. Fix it so the console shows `0` then `10`.
--- starter
const score = 0;
console.log(score);
score = 10;
console.log(score);
--- tests
test("The console shows 0, then 10", () => expect(logged()).toEqual(["0", "10"]));
--- hint
A box that changes needs `let`.
--- solution
let score = 0;
console.log(score);
score = 10;
console.log(score);
```

```exercise
--- title
Collect coins
--- case
You have `coins`, starting at `20`. You find `5` more! Add them to the box, then show `coins`. It should be `25`.
--- steps
1. `coins` starts at `20`.
2. Add `5` with `coins = coins + 5;`
3. Show `coins`. It should be `25`.
--- starter
let coins = 20;

--- tests
test("coins ends up as 25", () => expect(coins).toBe(25));
test("You added with coins = coins + 5", () => check(/coins\s*=\s*coins\s*\+\s*5/.test(source()), "Write coins = coins + 5;"));
test("The console shows 25", () => expect(logged()).toEqual(["25"]));
--- hint
Line 2: `coins = coins + 5;` Line 3: `console.log(coins);`
--- solution
let coins = 20;
coins = coins + 5;
console.log(coins);
```

```exercise
--- title
Challenge: shop total
--- case
You buy `4` stickers at `5` each. Keep the `price` and the `quantity` in boxes, work out the `total` from them, and show it. It should be `20`.
--- steps
1. Make `price` with `5` inside.
2. Make `quantity` with `4` inside.
3. Make `total` with `price * quantity` inside.
4. Show `total`. It should be `20`.
--- starter

--- tests
test("total is 20", () => expect(total).toBe(20));
test("total uses the two boxes", () => check(/total\s*=\s*price\s*\*\s*quantity/.test(source()), "Write const total = price * quantity;"));
test("The console shows 20", () => expect(logged()).toEqual(["20"]));
--- hint
`const total = price * quantity;`
--- solution
const price = 5;
const quantity = 4;
const total = price * quantity;
console.log(total);
```
