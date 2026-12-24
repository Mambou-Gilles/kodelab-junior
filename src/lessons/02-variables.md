---
number: 2
title: Variables
tagline: Labelled storage boxes for your data.
status: full
minutes: 40
---

The card shows a robot putting a coin into a box labelled `score`. That's exactly what a variable is: a **labelled box** that holds a value, so your program can remember it and use it later. The card also shows the two ways to make a box, `let` and `const`, and the naming style programmers use, camelCase.

## What is a variable?

Imagine a game that needs to remember your score, your name and how many lives you have left. Programs need to remember things too, and they do it with **variables**.

A variable has two parts:

- a **name**, like the label on the box: `score`
- a **value**, the thing inside the box: `100`

```js run
let score = 100;
console.log(score);
```

Read the first line as: "make a box called `score`, and put `100` in it." The `=` sign doesn't mean "equals" like in maths. In JavaScript it means **"put this value into the box."**

When you write the variable's name, JavaScript looks inside the box and uses the value. That's why `console.log(score)` prints `100`, not the word "score". Notice there are no quotes around `score`: with quotes it would just be the text "score".

```try
--- title
Your first variable
--- steps
1. Create a variable called `lives` with `let`, and put the number `3` in it.
2. Print `lives` with `console.log`.
--- starter

--- tests
test("A variable called lives holds 3", () => expect(lives).toBe(3));
test("Your console prints 3", () => expect(logged()).toEqual(["3"]));
test("You printed the variable, not the number", () => check(/console\.log\(\s*lives\s*\)/.test(source()), "Use console.log(lives) so JavaScript reads the value from the box."));
--- hint
Two lines: `let lives = 3;` and `console.log(lives);`
--- solution
let lives = 3;
console.log(lives);
```

```quiz
--- kind
output
--- question
What does this print?
--- code
let pet = "cat";
console.log(pet);
--- right
`cat`
--- wrong
`pet`
`"cat"`
--- why
`pet` is the box's name. Printing it shows what is inside.
```

## Variables can hold all kinds of values

A box can hold a number, text, or other kinds of values you'll meet in Topic 3. Text needs quotes, just like in `console.log`.

```js run
let playerName = "Alex";
let coins = 50;
let level = 1;

console.log(playerName);
console.log("Coins:", coins);
console.log("Level:", level);
```

Once a value is in a variable, you can use the name anywhere you would have used the value, including in maths:

```js run
let applesPerBag = 6;
let bags = 4;

console.log(applesPerBag * bags);
```

```try
--- title
A player profile
--- steps
1. Create a variable `heroName` that holds the text `"Zara"`.
2. Create a variable `gems` that holds the number `12`.
3. Print the label `"Hero:"` and `heroName` on one line.
4. Print the label `"Gems:"` and `gems` on the next line.
--- starter

--- tests
test('heroName holds "Zara"', () => expect(heroName).toBe("Zara"));
test("gems holds 12", () => expect(gems).toBe(12));
test('The console prints "Hero: Zara" and "Gems: 12"', () => expect(logged()).toEqual(["Hero: Zara", "Gems: 12"]));
--- hint
`let heroName = "Zara";` and `let gems = 12;`, then `console.log("Hero:", heroName);`
--- solution
let heroName = "Zara";
let gems = 12;

console.log("Hero:", heroName);
console.log("Gems:", gems);
```

```quiz
--- kind
choice
--- question
Which of these makes a variable holding a number?
--- right
`let age = 11;`
--- wrong
`let age = "eleven;`
`age let = 11;`
--- why
First `let`, then the name, then `=`, then the value.
```

## Changing a value with `let`

Variables made with `let` can **change**. To put a new value in the box, use the name and `=` again, but **without** `let`. You only write `let` once, when the box is first created.

```js run
let lives = 3;
console.log("Start:", lives);

lives = 2;
console.log("Ouch! Lives left:", lives);

lives = 1;
console.log("Careful! Lives left:", lives);
```

The old value is thrown away and replaced. A box only ever holds one value at a time.

```try
--- title
Level up
--- steps
1. Create a variable `level` with `let`, starting at `1`. Print it.
2. Change `level` to `2` (no `let` this time). Print it again.
--- starter

--- tests
test("The console prints 1 then 2", () => expect(logged()).toEqual(["1", "2"]));
test("level ends up as 2", () => expect(level).toBe(2));
test("You only used let once", () => check((source().match(/\blet\b/g) || []).length === 1, "Write let only the first time. To change the value, just write level = 2;"));
--- hint
`let level = 1;` then `console.log(level);` then `level = 2;` then `console.log(level);`
--- solution
let level = 1;
console.log(level);

level = 2;
console.log(level);
```

```quiz
--- kind
output
--- question
What does this print?
--- code
let lives = 3;
lives = 2;
console.log(lives);
--- right
`2`
--- wrong
`3`
`5`
--- why
The second line puts a new value in the box. The old 3 is gone.
```

## Using a variable's own value

Very often the new value depends on the old one, like adding 10 points to a score. You can use the variable on **both sides** of the `=`:

```js run
let score = 50;
score = score + 10;
console.log(score);
```

JavaScript works out the right side first (`50 + 10` is `60`), then puts the answer back into `score`. You'll learn shortcuts for this, like `score += 10`, in Topic 4.

```try
--- title
Collect some coins
--- steps
1. Create `coins` with `let`, starting at `20`.
2. Add `5` to it using `coins = coins + 5`.
3. Add `5` more the same way.
4. Print `coins`. It should be `30`.
--- starter
let coins = 20;

--- tests
test("coins ends up as 30", () => expect(coins).toBe(30));
test("The console prints 30", () => expect(logged()).toEqual(["30"]));
test("You added to coins using its own value", () => check(/coins\s*=\s*coins\s*\+\s*5/.test(source()), "Use coins = coins + 5 to add to the value that's already in the box."));
--- hint
Write `coins = coins + 5;` twice, then `console.log(coins);`
--- solution
let coins = 20;
coins = coins + 5;
coins = coins + 5;
console.log(coins);
```

```quiz
--- kind
output
--- question
What does this print?
--- code
let coins = 5;
coins = coins + 10;
console.log(coins);
--- right
`15`
--- wrong
`10`
`5`
--- why
The right side runs first: 5 + 10 is 15, and that goes back into `coins`.
```

## `const`: a value that stays locked

Some values should never change, like a player's name once it's chosen, or the number of days in a week. For those, use `const` (short for *constant*). It works like `let`, except the box is **locked**: once a value is in, it can't be replaced.

```js run
const daysInWeek = 7;
console.log(daysInWeek);

daysInWeek = 8; // Not allowed!
console.log("This never runs");
```

Trying to change a `const` causes an error. That's a good thing: it protects you from changing something by accident.

### `let` or `const`?

| Use | When | Example |
| --- | --- | --- |
| `const` | The value will never change | `const playerName = "Alex";` |
| `let` | The value needs to change | `let score = 0;` |

Professional programmers use `const` by default and only switch to `let` when they know the value will change. It makes code easier to trust.

You might also see `var` in older code. It's the old way of making variables and behaves in some surprising ways, so modern code uses `let` and `const` instead.

```try
--- title
Fix the locked box
--- prompt
This code crashes because it tries to change a `const`. Run it and read the error.
--- steps
1. Change **one word** so `stars` is allowed to change.
2. The code should print `1` then `2`.
--- starter
const stars = 1;
console.log(stars);

stars = 2;
console.log(stars);
--- tests
test("The console prints 1 then 2", () => expect(logged()).toEqual(["1", "2"]));
test("stars ends up as 2", () => expect(stars).toBe(2));
--- hint
A value that changes needs `let`, not `const`.
--- solution
let stars = 1;
console.log(stars);

stars = 2;
console.log(stars);
```

```quiz
--- kind
choice
--- question
What happens here?
--- code
const name = "Sam";
name = "Ana";
--- right
An error: a `const` can't be changed
--- wrong
`name` becomes "Ana"
`name` becomes "SamAna"
--- why
`const` locks the value. Use `let` if it needs to change.
```

## Naming your variables

Good names make code easy to read. `score` tells you what's inside; `x` doesn't. JavaScript has a few rules for names, and programmers follow one style.

**The rules** (break these and you get an error):

- Names can use letters, numbers, `_` and `$`.
- They **can't start with a number**: `1player` isn't allowed, `player1` is.
- **No spaces**: `high score` isn't allowed.
- You can't use words JavaScript already uses, like `let`, `const` or `function`.
- Capital letters matter: `score` and `Score` are two different variables.

**The style:** for names made of several words, use **camelCase**. Start with a small letter, then give every new word a capital letter, like the humps of a camel: `highScore`, `playerName`, `numberOfLives`.

```js run
const highScore = 9500;
const playerName = "Mia";
const numberOfLives = 3;

console.log(playerName, "has", numberOfLives, "lives and a high score of", highScore);
```

```try
--- title
Fix the names
--- prompt
These variable names break the rules, so the code doesn't run at all.
--- steps
1. Rename `high score` to `highScore` (on both lines where it appears).
2. Rename `1stPlace` to `firstPlace` (on both lines).
3. The code should print `500` then `Mia`.
--- starter
const high score = 500;
const 1stPlace = "Mia";

console.log(high score);
console.log(1stPlace);
--- tests
test("highScore holds 500", () => expect(highScore).toBe(500));
test('firstPlace holds "Mia"', () => expect(firstPlace).toBe("Mia"));
test("The console prints 500 then Mia", () => expect(logged()).toEqual(["500", "Mia"]));
--- hint
Every place you see `high score`, write `highScore`. Every place you see `1stPlace`, write `firstPlace`.
--- solution
const highScore = 500;
const firstPlace = "Mia";

console.log(highScore);
console.log(firstPlace);
```

```quiz
--- kind
choice
--- question
Which is a good, working variable name?
--- right
`highScore`
--- wrong
`high score`
`2score`
--- why
Names can't have spaces or start with a number. `camelCase` is the usual style.
```

## A box with nothing in it

If you create a variable with `let` but don't put anything in it, its value is `undefined`, which means "nothing has been put here yet."

```js run
let prize;
console.log(prize);

prize = "Gold medal";
console.log(prize);
```

`const` always needs a value straight away, because you can never put one in later.

```quiz
--- kind
output
--- question
What does this print?
--- code
let prize;
console.log(prize);
--- right
`undefined`
--- wrong
`0`
`prize`
--- why
The box was made but nothing was put in it yet, so it is `undefined`.
```

```quiz
--- kind
choice
--- question
Which line makes an empty box that you'll fill later?
--- right
`let answer;`
--- wrong
`const answer;`
`answer;`
--- why
A `let` can start empty. A `const` must get its value straight away.
```

## Common mistakes

**1. Using `let` twice for the same name.** `let score = 0;` and later `let score = 10;` gives an error: the box already exists. To change it, write `score = 10;` without `let`.

```js run
let score = 0;
let score = 10;
```

**2. Putting quotes around the name.** `console.log("score")` prints the word *score*. `console.log(score)` prints what's inside the box.

**3. Changing a `const`.** If a value needs to change, make it with `let`.

**4. Using a variable before creating it.** JavaScript reads top to bottom, so the box must be created before you use it.

```js run
console.log(petName);
const petName = "Rex";
```

**5. Different capital letters.** `playerName` and `playername` are two different names. If you get a "not defined" error, check the capitals.

```quiz
--- kind
choice
--- question
Why does this give an error?
--- code
console.log(score);
let score = 10;
--- right
`score` is used before it is made
--- wrong
`let` can't hold numbers
`console.log` only prints text
--- why
Code runs top to bottom, so make the variable first.
```

## Recap

- A **variable** is a labelled box: a name that holds a value.
- `=` means "put this value into the box".
- `let` makes a box whose value can change. `const` makes a locked box.
- Change a `let` variable with `name = newValue` (no `let` the second time).
- A variable can use its own value: `score = score + 10`.
- Use camelCase names that describe what's inside: `highScore`, `playerName`.

Next up is **Topic 3: Data Types**, where you'll meet the different kinds of values a box can hold.

```exercise
--- title
Name your pet
--- case
You just got a puppy called Rex, and his name will never change. Store his name, `"Rex"`, in a variable called `petName` made with `const`, then show `petName` in the console.
--- steps
1. Create a variable called `petName` with `const`, holding the text `"Rex"`.
2. Print `petName`.
--- starter

--- tests
test('petName holds "Rex"', () => expect(petName).toBe("Rex"));
test("The console prints Rex", () => expect(logged()).toEqual(["Rex"]));
test("You used const", () => check(/const\s+petName/.test(source()), "Create it with const petName = ..."));
--- hint
`const petName = "Rex";` then `console.log(petName);`
--- solution
const petName = "Rex";
console.log(petName);
```

```exercise
--- title
Two facts
--- case
A new student is joining the class. Store her first name, `"Ada"`, in `firstName`, and her age, the number `12`, in `age`. Then print both on one line, separated by a comma, so the console shows `Ada 12`.
--- steps
1. Create `firstName` holding `"Ada"`.
2. Create `age` holding the number `12`.
3. Print `firstName` and `age` on one line, separated by a comma, so it prints `Ada 12`.
--- starter

--- tests
test('firstName holds "Ada"', () => expect(firstName).toBe("Ada"));
test("age holds the number 12", () => expect(age).toBe(12));
test('The console prints "Ada 12"', () => expect(logged()).toEqual(["Ada 12"]));
--- hint
`console.log(firstName, age);`
--- solution
const firstName = "Ada";
const age = 12;
console.log(firstName, age);
```

```exercise
--- title
Lose a life
--- case
In your game, the player starts with `3` lives in a variable called `lives`, made so it can change. Then they hit a spike and drop to `2`. Show how many `lives` are left.
--- steps
1. Create `lives` with `let`, starting at `3`.
2. Change it to `2`.
3. Print `lives`.
--- starter

--- tests
test("lives ends up as 2", () => expect(lives).toBe(2));
test("The console prints 2", () => expect(logged()).toEqual(["2"]));
test("You created lives with let", () => check(/let\s+lives/.test(source()), "Use let, because the value changes."));
--- hint
`let lives = 3;` then `lives = 2;` then `console.log(lives);`
--- solution
let lives = 3;
lives = 2;
console.log(lives);
```

```exercise
--- title
let or const?
--- case
The game code in the editor crashes. The player's name, `playerName`, never changes, but their `score` goes up during the game. Fix it so the console shows `Kai 0` and then `Kai 15`.
--- prompt
This code crashes. Decide which variable needs to be able to change, and fix it.
--- steps
1. `playerName` never changes. `score` does.
2. Fix the code so it prints `Kai 0` then `Kai 15`.
--- starter
const playerName = "Kai";
const score = 0;
console.log(playerName, score);

score = 15;
console.log(playerName, score);
--- tests
test('The console prints "Kai 0" then "Kai 15"', () => expect(logged()).toEqual(["Kai 0", "Kai 15"]));
test("playerName is still a const", () => check(/const\s+playerName/.test(source()), "Keep playerName as const: it never changes."));
--- hint
Only `score` changes, so only `score` needs `let`.
--- solution
const playerName = "Kai";
let score = 0;
console.log(playerName, score);

score = 15;
console.log(playerName, score);
```

```exercise
--- title
camelCase names
--- case
A game needs three settings, named in camelCase: `highScore` holding `500`, `favouriteColour` holding `"green"`, and `isGameOver` holding `false` (no quotes around `false`).
--- steps
1. Create a variable `highScore` holding `500`.
2. Create a variable `favouriteColour` holding `"green"`.
3. Create a variable `isGameOver` holding `false` (no quotes: you'll learn about `true` and `false` in Topic 3).
--- starter

--- tests
test("highScore holds 500", () => expect(highScore).toBe(500));
test('favouriteColour holds "green"', () => expect(favouriteColour).toBe("green"));
test("isGameOver holds false", () => expect(isGameOver).toBe(false));
--- hint
Start each name with a small letter and capitalise each new word: `const favouriteColour = "green";`
--- solution
const highScore = 500;
const favouriteColour = "green";
const isGameOver = false;
```

```exercise
--- title
Add to the piggy bank
--- case
Your piggy bank, `savings`, starts at `10` (make it with `let`). Grandma gives you `15` more. Add it to the money already there, using the variable's own value rather than typing 25, then print `savings`. It should show `25`.
--- steps
1. Create `savings` with `let`, starting at `10`.
2. Add `15` to it using its own value: `savings = savings + 15`.
3. Print `savings`. It should be `25`.
--- starter

--- tests
test("savings ends up as 25", () => expect(savings).toBe(25));
test("The console prints 25", () => expect(logged()).toEqual(["25"]));
test("You used savings = savings + 15", () => check(/savings\s*=\s*savings\s*\+\s*15/.test(source()), "Add to the value in the box with savings = savings + 15"));
--- hint
`let savings = 10;` then `savings = savings + 15;`
--- solution
let savings = 10;
savings = savings + 15;
console.log(savings);
```

```exercise
--- title
Level up three times
--- case
A player starts at `level` 1 and levels up three times. Add 1 to `level` three times, using its own value each time, then print the label `"Level:"` next to it, so the console shows `Level: 4`.
--- steps
1. Create `level` with `let`, starting at `1`.
2. Add `1` to it three times, using `level = level + 1`.
3. Print the label `"Level:"` and `level`. It should print `Level: 4`.
--- starter
let level = 1;

--- tests
test("level ends up as 4", () => expect(level).toBe(4));
test('The console prints "Level: 4"', () => expect(logged()).toEqual(["Level: 4"]));
test("You added 1 three times", () => check((source().match(/level\s*=\s*level\s*\+\s*1/g) || []).length === 3, "Write level = level + 1; three times."));
--- hint
Three lines of `level = level + 1;` and then `console.log("Level:", level);`
--- solution
let level = 1;
level = level + 1;
level = level + 1;
level = level + 1;
console.log("Level:", level);
```

```exercise
--- title
Use variables in maths
--- case
A customer buys `3` cinema tickets at `25` each. Store the `price` and the `quantity`, then work out the `total` from those two variables (not from the numbers), and print `total`.
--- steps
1. Create `price` holding `25`.
2. Create `quantity` holding `3`.
3. Create `total` holding `price * quantity`. Use the variables, not the numbers.
4. Print `total`.
--- starter

--- tests
test("total is 75", () => expect(total).toBe(75));
test("The console prints 75", () => expect(logged()).toEqual(["75"]));
test("total is worked out from the variables", () => check(/total\s*=\s*price\s*\*\s*quantity/.test(source()), "Write const total = price * quantity;"));
--- hint
`const total = price * quantity;`
--- solution
const price = 25;
const quantity = 3;
const total = price * quantity;
console.log(total);
```

```exercise
--- title
Swap two boxes
--- case
The two boxes in the editor have the wrong fruit: `a` should hold `"apple"` and `b` should hold `"banana"`. Swap them. Careful: if you just copy one into the other, you lose a value. A third box called `temp` can hold one value for a moment.
--- prompt
A classic programming puzzle. You can't just write `a = b` and `b = a`: the first line would wipe out `a`'s value before you could save it.
--- steps
1. Swap the values so `a` ends up as `"apple"` and `b` ends up as `"banana"`.
2. Use a third variable called `temp` to hold one value for a moment.
--- starter
let a = "banana";
let b = "apple";

// swap them here

console.log(a, b);
--- tests
test('a is now "apple"', () => expect(a).toBe("apple"));
test('b is now "banana"', () => expect(b).toBe("banana"));
test("You used a temp variable", () => check(/temp/.test(source()), "Save one value in a variable called temp first."));
--- hint
Three lines: `const temp = a;` then `a = b;` then `b = temp;`
--- solution
let a = "banana";
let b = "apple";

const temp = a;
a = b;
b = temp;

console.log(a, b);
```

```exercise
--- title
Challenge: the shopping basket
--- case
An online shop shows the basket total as it changes. The `price` is `25` and never changes; the `quantity` starts at `3` and can change; and the `total` is worked out from those two and printed. Then the customer adds one more item: `quantity` becomes `4`, and you work out `total` again and print it. The console should show `75` then `100`.
--- prompt
A shop wants to show the total as a customer changes their basket.
--- steps
1. Create `price` with `const`, holding `25`.
2. Create `quantity` with `let`, holding `3`.
3. Create `total` with `let`, holding `price * quantity`. Print `total`.
4. The customer adds one more: change `quantity` to `4`.
5. Work `total` out again from the variables, and print it.
6. The console should print `75` then `100`.
--- starter

--- tests
test("The console prints 75 then 100", () => expect(logged()).toEqual(["75", "100"]));
test("price is a const of 25", () => { expect(price).toBe(25); check(/const\s+price/.test(source()), "price never changes, so use const."); });
test("quantity ends up as 4", () => expect(quantity).toBe(4));
test("total ends up as 100", () => expect(total).toBe(100));
test("total is worked out twice from the variables", () => check((source().match(/total\s*=\s*price\s*\*\s*quantity/g) || []).length === 2, "Write total = price * quantity both times, so it updates when quantity changes."));
--- hint
After `quantity = 4;` the total doesn't update by itself. You need to write `total = price * quantity;` again.
--- solution
const price = 25;
let quantity = 3;
let total = price * quantity;
console.log(total);

quantity = 4;
total = price * quantity;
console.log(total);
```
